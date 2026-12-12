import * as THREE from 'three';
import { CELL, GRID_W, GRID_H, Mat } from '../core/constants';
import { audio } from '../audio/audio';
import type { Game, MatchConfig, GameResult } from '../game/game';
import type { Fighter, FState } from '../game/fighter';
import { Bot } from '../game/bot';
import { ITEM } from '../game/items';
import { makeFx } from '../game/fx';
import { spawnStandIn } from '../game/extraItems';
import { Controls, NO_INPUT } from '../game/types';
import type { NetChannel } from './channel';

/**
 * Online match synchronisation — host-authoritative.
 *
 * The room leader's device ("host") runs the only real simulation (physics, bots,
 * damage, terrain destruction). Every other device ("client") builds the same map
 * from the shared seed, sends its player's input and commands to the host, and
 * mirrors what the host broadcasts ~15 times a second: fighters, projectiles,
 * effects, crates, clocks, water, terrain patches, sounds, particles and HUD events.
 * Terrain is checked with a hash at every turn start and re-sent in full if a
 * client ever drifts.
 */

export interface Seat { uid: string; name: string; team: number }
export interface MatchPlan {
  roomId: string; matchNo: number; seed: number; hostUid: string;
  seats: Seat[]; config: MatchConfig;
}

const SNAP_DT = 1 / 15;
const r3 = (v: number) => Math.round(v * 1000) / 1000;
const r2 = (v: number) => Math.round(v * 100) / 100;
const STATES: FState[] = ['normal', 'climb', 'hang', 'rope', 'tumble', 'down', 'getup', 'slide', 'dead', 'drowned', 'victory', 'defeat'];

// ------------------------------------------------------------------ terrain encoding
function b64(u8: Uint8Array) { let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, Array.from(u8.subarray(i, i + 0x8000))); return btoa(s); }
function unb64(s: string) { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
/** Run-length encode one rect of the three terrain layers as (value, count) byte pairs. */
function encodeRect(g: Game, x0: number, y0: number, x1: number, y1: number): string {
  const t = g.terrain, out: number[] = [];
  for (const arr of [t.mat, t.tint, t.bg]) {
    let cur = -1, n = 0;
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const v = arr[y * GRID_W + x];
      if (v === cur && n < 255) n++;
      else { if (n) out.push(cur, n); cur = v; n = 1; }
    }
    if (n) out.push(cur, n);
  }
  return b64(Uint8Array.from(out));
}
function decodeRect(g: Game, x0: number, y0: number, x1: number, y1: number, data: string) {
  const t = g.terrain, src = unb64(data);
  let k = 0;
  for (const arr of [t.mat, t.tint, t.bg]) {
    let v = 0, n = 0;
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      if (!n) { v = src[k++]; n = src[k++]; }
      arr[y * GRID_W + x] = v; n--;
    }
  }
  t.markDirty(x0, y0, x1, y1);
}
const BAND = 48;
const BANDS = Math.ceil(GRID_H / BAND);
/** One FNV hash per horizontal band of the terrain: a drifted client re-requests only the bands that differ. */
export function bandHashes(g: Game) {
  const m = g.terrain.mat, ti = g.terrain.tint, out: number[] = [];
  for (let b = 0; b < BANDS; b++) {
    let h = 0x811c9dc5;
    const i0 = b * BAND * GRID_W, i1 = Math.min(GRID_H, (b + 1) * BAND) * GRID_W;
    for (let i = i0; i < i1; i++) { h ^= m[i] | (ti[i] << 8); h = Math.imul(h, 16777619); }
    out.push(h >>> 0);
  }
  return out;
}

type Rect = [number, number, number, number];
function mergeRects(rs: Rect[]): Rect[] {
  const out: Rect[] = [];
  for (const r of rs) {
    let merged = false;
    for (const o of out) {
      if (r[0] <= o[2] + 2 && r[2] >= o[0] - 2 && r[1] <= o[3] + 2 && r[3] >= o[1] - 2) {
        o[0] = Math.min(o[0], r[0]); o[1] = Math.min(o[1], r[1]); o[2] = Math.max(o[2], r[2]); o[3] = Math.max(o[3], r[3]); merged = true; break;
      }
    }
    if (!merged) out.push([...r] as Rect);
  }
  return out.length < rs.length ? mergeRects(out) : out;
}
const clampRect = (r: Rect): Rect => [Math.max(0, r[0]), Math.max(0, r[1]), Math.min(GRID_W - 1, r[2]), Math.min(GRID_H - 1, r[3])];

// ------------------------------------------------------------------ shared helpers
function seatOf(plan: MatchPlan, uid: string) { return plan.seats.find((s) => s.uid === uid) || null; }
const colorArr = (c: any) => (c && c.isColor ? [r3(c.r), r3(c.g), r3(c.b)] : c);

type Ev = any[];

// ================================================================== HOST
export class NetHost {
  private t = 0;
  private sendT = 0;
  private events: Ev[] = [];
  private dirty: Rect[] = [];
  private ids = new WeakMap<object, number>();
  private nextId = 1;
  private restore: (() => void)[] = [];
  private depth = 0;
  private lastSeen = new Map<string, number>();
  private lostTeams = new Set<number>();
  private lastAmmo = '';
  private lastPads = '';
  private hashT = 0;
  private seq = 0;
  private jetWas = false;
  closed = false;

  constructor(readonly game: Game, readonly ch: NetChannel, readonly plan: MatchPlan) {
    const g = game;
    g.role = 'host';
    const mine = plan.seats.filter((s) => s.uid === plan.hostUid).map((s) => s.team);
    g.controlTeams = new Set(mine);
    for (const s of plan.seats) if (s.uid !== plan.hostUid) { g.netInputs.set(s.team, { ...NO_INPUT }); this.lastSeen.set(s.uid, performance.now()); }

    // ---- record everything the simulation shows or plays
    const rec = (ev: Ev) => { if (!this.closed) this.events.push(ev); };
    const wrap = <T extends object>(obj: T, key: keyof T & string, mk: (orig: any) => any) => {
      const orig = (obj as any)[key];
      (obj as any)[key] = mk(orig.bind ? orig.bind(obj) : orig);
      this.restore.push(() => { (obj as any)[key] = orig; });
    };
    const outer = (fn: () => void, inner: () => any) => { const top = this.depth === 0; this.depth++; try { if (top) fn(); return inner(); } finally { this.depth--; } };
    wrap(audio, 'play', (o) => (name: string, vol = 1, pitch = 1) => { if (name !== 'ui' && name !== 'click') rec(['snd', name, r2(vol), r2(pitch)]); return o(name, vol, pitch); });
    wrap(audio, 'speak', (o) => (text: string, pitch: number) => { rec(['spk', text, pitch]); return o(text, pitch); });
    wrap(audio, 'jetpack', (o) => (on: boolean, k = 1) => { if (on !== this.jetWas) { this.jetWas = on; rec(['jet', on ? 1 : 0]); } return o(on, k); });
    const P = g.particles as any;
    for (const k of ['explosion', 'puff', 'sparks', 'splash', 'bubbles', 'addDebris']) {
      wrap(P, k, (o) => (...a: any[]) => outer(() => rec(['px', k, ...a.map((v) => (typeof v === 'number' ? r2(v) : v && typeof v === 'object' ? (v.isColor ? colorArr(v) : { ...v }) : v))]), () => o(...a)));
    }
    wrap(g as any, 'shake', (o) => (a: number) => { rec(['shk', r2(a)]); return o(a); });
    wrap(g as any, 'slowmo', (o) => (s: number) => { rec(['slo', r2(s)]); return o(s); });
    wrap(g as any, 'boltVisual', (o) => (x0: number, y0: number, x1: number, y1: number) => { rec(['bolt', r2(x0), r2(y0), r2(x1), r2(y1)]); return o(x0, y0, x1, y1); });
    const E = g.events as any;
    wrap(E, 'toast', (o) => (t: string) => { rec(['toast', t]); return o(t); });
    wrap(E, 'banner', (o) => (a: string, b?: string, c?: string) => { rec(['ban', a, b ?? '', c ?? '']); return o(a, b, c); });
    wrap(E, 'say', (o) => (f: Fighter, text: string) => { rec(['say', g.fighters.indexOf(f), text]); return o(f, text); });
    wrap(E, 'damage', (o) => (x: number, y: number, z: number, text: string, col: string) => { rec(['dmg', r2(x), r2(y), text, col]); return o(x, y, z, text, col); });
    wrap(E, 'suddenDeath', (o) => () => { rec(['sd']); return o(); });
    wrap(E, 'over', (o) => (r: GameResult) => { rec(['over', r]); this.flush(); return o(r); });
    const onT = (x0: number, y0: number, x1: number, y1: number) => { if (!this.closed) this.dirty.push(clampRect([x0, y0, x1, y1])); };
    g.terrain.onChange(onT);

    ch.on((e, p) => this.onMsg(e, p));
  }

  private onMsg(e: string, p: any) {
    if (this.closed || !p || p.m !== this.plan.matchNo) return;
    const seat = seatOf(this.plan, p.u);
    if (!seat || seat.uid === this.plan.hostUid) return;
    this.lastSeen.set(seat.uid, performance.now());
    if (this.lostTeams.has(seat.team)) this.reclaim(seat);
    const g = this.game;
    if (e === 'in') {
      const c = g.netInputs.get(seat.team); if (!c) return;
      const i = p.c as Controls;
      c.mx = Math.max(-1, Math.min(1, +i.mx || 0)); c.my = Math.max(-1, Math.min(1, +i.my || 0)); c.run = !!i.run; c.jet = !!i.jet;
      if (i.jump) c.jump = true; if (i.flip) c.flip = true;
    } else if (e === 'cmd') {
      if (typeof p.op === 'string' && Array.isArray(p.a)) g.remoteCommand(seat.team, p.op, p.a.slice(0, 3));
    } else if (e === 'hello') {
      this.sendFull();
    } else if (e === 'need' && Array.isArray(p.b)) {
      this.sendBands(p.b.filter((b: any) => Number.isInteger(b) && b >= 0 && b < BANDS));
    }
  }

  /** A player who stopped answering is replaced by a bot (shown as BOT) until they return. */
  private dropSeat(s: Seat) {
    const g = this.game, team = g.teams[s.team];
    if (!team || this.lostTeams.has(s.team)) return;
    this.lostTeams.add(s.team);
    team.bot = new Bot(g, team, 1);
    g.netInputs.delete(s.team);
    if (g.activeTeam === s.team && g.active) team.bot.startTurn(g.active);
    g.events.toast(`${s.name} bağlantısı koptu — yerine BOT oynuyor`);
  }
  private reclaim(s: Seat) {
    const g = this.game, team = g.teams[s.team];
    this.lostTeams.delete(s.team);
    team.bot = null;
    g.netInputs.set(s.team, { ...NO_INPUT });
    g.events.toast(`${s.name} geri döndü`);
  }

  tick(dt: number) {
    if (this.closed) return;
    this.t += dt;
    const now = performance.now();
    for (const s of this.plan.seats) if (s.uid !== this.plan.hostUid && now - (this.lastSeen.get(s.uid) ?? now) > 12000) this.dropSeat(s);
    this.sendT -= dt; this.hashT -= dt;
    if (this.sendT <= 0) { this.sendT = SNAP_DT; this.flush(); }
  }

  private flush() {
    const g = this.game;
    // terrain patches first (they may be split over several messages)
    const rects = mergeRects(this.dirty); this.dirty = [];
    const tp: any[] = [];
    let size = 0;
    for (const r of rects) {
      const d = encodeRect(g, r[0], r[1], r[2], r[3]);
      tp.push([r[0], r[1], r[2], r[3], d]); size += d.length;
      if (size > 60000) { this.ch.send('tp', { m: this.plan.matchNo, q: this.seq++, p: tp.splice(0) }); size = 0; }
    }
    const snap = this.snapshot();
    snap.tp = tp;
    snap.ev = this.events; this.events = [];
    this.ch.send('s', snap);
  }

  private idOf(o: object) { let i = this.ids.get(o); if (!i) { i = this.nextId++; this.ids.set(o, i); } return i; }

  private snapshot(): any {
    const g = this.game;
    const s: any = { m: this.plan.matchNo, q: this.seq++ };
    s.g = [g.phase, r2(g.turnLeft), r2(g.retreatLeft), r2(g.elapsed), g.suddenDeath ? 1 : 0, r3(g.waterLevel), r2(g.wind), g.activeTeam,
      g.active ? g.fighters.indexOf(g.active) : -1, g.turnNo, g.actionUsed ? 1 : 0, r3(g.aimAngle), r2(g.power), g.charging ? 1 : 0, g.selected.key, g.target ? [r2(g.target[0]), r2(g.target[1])] : 0, r2(g.time)];
    s.f = g.fighters.map((f) => {
      const a = f as any;
      const fl = (f.alive ? 1 : 0) | (f.onGround ? 2 : 0) | (f.jetOn ? 4 : 0) | (f.thrusting ? 8 : 0) | (f.chute ? 16 : 0) | (f.aiming ? 32 : 0) | (f.crouch ? 64 : 0) | (a.inWater ? 128 : 0) | (f.model.root.parent ? 256 : 0) | (f.wallClimb ? 512 : 0) | (f.umbrella ? 1024 : 0);
      return [r3(f.x), r3(f.y), r2(f.vx), r2(f.vy), f.facing, STATES.indexOf(f.state), f.hp, fl, r2(f.fuel), f.shield, f.invisible, r2(a.flipT || 0), r2(a.hurtT || 0), r3(f.model.aimAngle || 0),
        f.rope ? [r2(f.rope.ax), r2(f.rope.ay)] : 0, f.lastDamageBy, r2(Math.max(0, f.hover)), f.reflect, f.absorb > 0 ? 1 : 0, f.cocoon, f.ghost];
    });
    // projectiles and effect visuals
    const vis: any[] = [];
    const addObj = (o: THREE.Object3D | undefined, trail?: string) => {
      if (!o || !o.userData.fx || !o.parent) return;
      vis.push([this.idOf(o), o.userData.fx, r3(o.position.x), r3(o.position.y), r2(o.position.z), r2(o.rotation.z), r2(o.rotation.y), r2(o.scale.x), r2(o.scale.y), o.visible ? 1 : 0, trail || 0]);
    };
    for (const p of g.projectiles) if (!p.dead) addObj(p.obj, p.trail);
    for (const e of g.effects) addObj(e.obj);
    s.v = vis;
    // stand-ins (decoys, clones, guards) appended after the real fighters
    const base = g.config.teams.reduce((n, t) => n + t.charIds.length, 0);
    if (g.fighters.length > base) s.xf = g.fighters.slice(base).map((f) => [f.def.id, f.team, f.costume, f.decoy]);
    s.cr = g.crates.filter((c) => !c.dead).map((c) => [this.idOf(c), c.kind === 'health' ? 1 : 0, r3(c.x), r3(c.y), c.chute.visible ? 1 : 0]);
    s.pl = g.map.platforms.map((p) => r3(p.phase));
    s.cam = g.focusPoint().map(r2);
    const pads = g.map.pads.map((p) => `${r2(p.x)},${r2(p.y)},${p.alive ? 1 : 0}`).join(';');
    if (pads !== this.lastPads) { this.lastPads = pads; s.pd = pads; }
    const ammo = g.teams.map((t) => [...t.ammo.entries()].map(([k, v]) => `${k}:${isFinite(v) ? v : -1}`).join(',')).join('|');
    if (ammo !== this.lastAmmo || this.seq % 30 === 0) { this.lastAmmo = ammo; s.am = ammo; }
    s.bt = g.teams.map((t) => (t.bot ? 1 : 0));
    s.dd = g.teams.map((_, i) => Math.round(g.teamDamage[i] || 0));
    if (this.hashT <= 0) { this.hashT = 3; s.th = bandHashes(g); }
    if (g.result) s.res = g.result;
    return s;
  }

  /** Whole terrain + state for a client that joined late or drifted. */
  private sendFull() {
    this.sendBands(Array.from({ length: BANDS }, (_, i) => i));
    this.lastAmmo = ''; this.lastPads = ''; this.hashT = 0;
    this.flush();
  }
  private sendBands(list: number[]) {
    const g = this.game;
    for (const b of list.slice(0, BANDS)) {
      const y0 = b * BAND, y1 = Math.min(GRID_H - 1, y0 + BAND - 1);
      this.ch.send('tp', { m: this.plan.matchNo, q: this.seq++, p: [[0, y0, GRID_W - 1, y1, encodeRect(g, 0, y0, GRID_W - 1, y1)]] });
    }
  }

  close() {
    if (this.closed) return;
    this.closed = true;
    for (const r of this.restore.reverse()) r();
    this.restore = [];
  }
}

// ================================================================== CLIENT
interface Tgt { x: number; y: number; vx: number; vy: number }
export class NetClient {
  private targets: Tgt[] = [];
  private snapAt = 0;
  private visObjs = new Map<number, { o: THREE.Object3D; t: Tgt; trail: string }>();
  private crateObjs = new Map<number, { o: THREE.Object3D; chute: THREE.Object3D; t: Tgt }>();
  private lastHeard = performance.now();
  private pingT = 0;
  private inT = 0;
  private lastIn = '';
  private edge = { jump: false, flip: false };
  private wasAlive: boolean[] = [];
  private sdWas = false;
  private overDone = false;
  private needSent = 0;
  /** How many times the terrain had to be repaired (diagnostics). */
  drift = 0;
  private lastSeq = -1;
  closed = false;
  hostLost = false;
  onHostLost?: () => void;

  constructor(readonly game: Game, readonly ch: NetChannel, readonly plan: MatchPlan, readonly uid: string) {
    const g = game;
    g.role = 'client';
    g.controlTeams = new Set(plan.seats.filter((s) => s.uid === uid).map((s) => s.team));
    g.net = { forward: (op, args) => this.send('cmd', { op, a: args }) };
    g.world.props.onBreak = () => { /* host sends its debris */ };
    this.targets = g.fighters.map((f) => ({ x: f.x, y: f.y, vx: 0, vy: 0 }));
    this.wasAlive = g.fighters.map(() => true);
    // latch one-frame edges from the HUD so they reach the host
    const orig = g.setInput.bind(g);
    g.setInput = (c: Controls) => { if (c.jump) this.edge.jump = true; if (c.flip) this.edge.flip = true; orig(c); };
    ch.on((e, p) => this.onMsg(e, p));
    this.send('hello', {});
  }

  private send(e: string, p: any) { if (!this.closed) this.ch.send(e, { ...p, u: this.uid, m: this.plan.matchNo }); }

  private onMsg(e: string, p: any) {
    if (this.closed || !p || p.m !== this.plan.matchNo) return;
    this.lastHeard = performance.now();
    if (this.hostLost) this.hostLost = false;
    if (e === 'tp') { for (const r of p.p) decodeRect(this.game, r[0], r[1], r[2], r[3], r[4]); return; }
    if (e === 's') this.apply(p);
  }

  private apply(s: any) {
    const g = this.game as any as Game & Record<string, any>;
    if (typeof s.q === 'number') { if (s.q < this.lastSeq) return; this.lastSeq = s.q; }
    for (const r of s.tp || []) decodeRect(g, r[0], r[1], r[2], r[3], r[4]);
    this.snapAt = performance.now();
    const G = s.g;
    g.phase = G[0]; g.turnLeft = G[1]; g.retreatLeft = G[2]; g.elapsed = G[3];
    const sd = !!G[4];
    g.waterLevel = G[5]; g.world.water.level = G[5];
    if (g.wind !== G[6]) g.setWind(G[6]);
    g.activeTeam = G[7];
    g.active = G[8] >= 0 ? g.fighters[G[8]] : null;
    g.turnNo = G[9]; g.actionUsed = !!G[10];
    const myTurn = g.controlsTeam(g.activeTeam) && !g.isBotTurn();
    if (!myTurn || g.time - g.aimTouched > 0.6) g.aimAngle = G[11];
    g.power = G[12]; g.charging = !!G[13];
    if (g.selected.key !== G[14]) g.selected = ITEM(G[14]);
    g.target = G[15] ? [G[15][0], G[15][1]] : null;
    if (sd && !this.sdWas) { audio.setMusic('tense'); audio.setSuddenDeathAmbience(true); g.world.water.setTense(1); }
    this.sdWas = sd; g.suddenDeath = sd;
    // stand-ins created on the host
    if (s.xf) {
      const base = g.config.teams.reduce((n: number, t: any) => n + t.charIds.length, 0);
      while (g.fighters.length < base + s.xf.length) {
        const k = g.fighters.length - base, [id, team, costume, kind] = s.xf[k], a = s.f[g.fighters.length];
        spawnStandIn(g, kind || 'decoy', id, team, a ? a[0] : 0, a ? a[1] : 0, a ? a[6] : 30, costume);
        this.targets.push({ x: a ? a[0] : 0, y: a ? a[1] : 0, vx: 0, vy: 0 }); this.wasAlive.push(true);
      }
    }
    // fighters
    s.f.forEach((a: any[], i: number) => {
      const f = g.fighters[i] as any; if (!f) return;
      const t = this.targets[i];
      t.x = a[0]; t.y = a[1]; t.vx = a[2]; t.vy = a[3];
      if (Math.hypot(f.x - t.x, f.y - t.y) > 4) { f.x = t.x; f.y = t.y; }
      f.vx = a[2]; f.vy = a[3]; f.facing = a[4]; f.state = STATES[a[5]] ?? 'normal'; f.hp = a[6];
      const fl = a[7];
      f.alive = !!(fl & 1); f.onGround = !!(fl & 2); f.jetOn = !!(fl & 4); f.thrusting = !!(fl & 8); f.chute = !!(fl & 16); f.aiming = !!(fl & 32); f.crouch = !!(fl & 64); f.inWater = !!(fl & 128);
      f.fuel = a[8]; f.shield = a[9]; f.invisible = a[10]; f.flipT = a[11]; f.hurtT = a[12]; f.model.aimAngle = a[13];
      f.rope = a[14] ? { ax: a[14][0], ay: a[14][1], len: 0 } : null;
      f.lastDamageBy = a[15] ?? -1;
      f.hover = a[16] || 0; f.reflect = a[17] || 0; f.absorb = a[18] ? 1 : 0; f.cocoon = a[19] || 0; f.ghost = a[20] || 0;
      f.wallClimb = !!(fl & 512); f.umbrella = !!(fl & 1024);
      if (this.wasAlive[i] && !f.alive) { const ff = f; setTimeout(() => { if (!this.closed && ff.model.root.parent) (g as any).placeTomb(ff); }, ff.state === 'drowned' ? 600 : 1200); }
      if (!(fl & 256) && f.model.root.parent && !f.alive) { /* host already removed the body */ }
      this.wasAlive[i] = f.alive;
    });
    // projectile / effect visuals
    const seen = new Set<number>();
    const proj: any[] = [];
    for (const v of s.v) {
      const [id, kind, x, y, z, rz, ry, sx, sy, vis, trail] = v;
      seen.add(id);
      let m = this.visObjs.get(id);
      if (!m) { const o = makeFx(kind); o.position.set(x, y, z); g.scene.add(o); m = { o, t: { x, y, vx: 0, vy: 0 }, trail }; this.visObjs.set(id, m); }
      else { const dtS = Math.max(1 / 60, SNAP_DT); m.t.vx = (x - m.t.x) / dtS; m.t.vy = (y - m.t.y) / dtS; m.t.x = x; m.t.y = y; }
      m.o.position.z = z; m.o.rotation.z = rz; m.o.rotation.y = ry; m.o.scale.x = sx; m.o.scale.y = sy; m.o.visible = !!vis;
      m.trail = trail;
      if (trail) proj.push({ x: m.o.position.x, y: m.o.position.y, dead: false, age: 1, obj: m.o });
    }
    for (const [id, m] of this.visObjs) if (!seen.has(id)) { g.scene.remove(m.o); this.visObjs.delete(id); }
    (g.projectiles as any[]).length = 0; (g.projectiles as any[]).push(...proj);
    // crates
    const cs = new Set<number>();
    for (const [id, kind, x, y, chute] of s.cr) {
      cs.add(id);
      let c = this.crateObjs.get(id);
      if (!c) { const o = makeFx(kind ? 'healthCrate' : 'crate'), ch = makeFx('chute'); o.position.set(x, y, -0.4); ch.position.set(x, y, -0.4); g.scene.add(o, ch); c = { o, chute: ch, t: { x, y, vx: 0, vy: 0 } }; this.crateObjs.set(id, c); }
      c.t.x = x; c.t.y = y; c.chute.visible = !!chute;
    }
    for (const [id, c] of this.crateObjs) if (!cs.has(id)) { g.scene.remove(c.o, c.chute); this.crateObjs.delete(id); }
    (g.crates as any[]).length = 0;
    for (const c of this.crateObjs.values()) (g.crates as any[]).push({ x: c.t.x, y: c.t.y, dead: false });
    // platforms, pads, ammo, bots
    s.pl.forEach((ph: number, i: number) => { const p = g.map.platforms[i]; if (p) p.phase = ph; });
    this.placePlatforms();
    if (s.pd !== undefined) this.applyPads(s.pd);
    if (s.am) s.am.split('|').forEach((t: string, ti: number) => { const team = g.teams[ti]; if (!team) return; team.ammo.clear(); if (t) for (const kv of t.split(',')) { const [k, v] = kv.split(':'); team.ammo.set(k, +v < 0 ? Infinity : +v); } });
    if (s.bt) s.bt.forEach((b: number, ti: number) => { const team = g.teams[ti]; if (!team) return; if (b && !team.bot) team.bot = new Bot(g, team, 1); if (!b && team.bot) team.bot = null; });
    g.netCam = s.cam;
    if (s.dd) g.teamDamage = s.dd;
    for (const ev of s.ev || []) this.event(ev);
    if (Array.isArray(s.th)) {
      const mine = bandHashes(g);
      const bad = mine.map((h, i) => (h !== s.th[i] ? i : -1)).filter((i) => i >= 0);
      if (bad.length) { this.needSent = performance.now(); this.send('need', { b: bad }); this.drift++; }
    }
    if (s.res && !this.overDone) this.finish(s.res);
  }

  private placePlatforms() {
    const g = this.game as any;
    for (const { p, obj } of g.platObjs as { p: any; obj: THREE.Object3D }[]) {
      const k = 0.5 - 0.5 * Math.cos(p.phase * Math.PI * 2);
      p.x = p.ax + (p.bx - p.ax) * k; p.y = p.ay + (p.by - p.ay) * k;
      obj.position.set(p.x, p.y, -0.3);
      const cable = obj.getObjectByName('cable');
      if (cable) { const top = 84; cable.scale.y = top - p.y; cable.position.y = (top - p.y) / 2; }
    }
  }
  private applyPads(pd: string) {
    const g = this.game as any;
    const list = pd ? pd.split(';').map((s: string) => s.split(',').map(Number)) : [];
    while (g.map.pads.length < list.length) { const [x, y] = list[g.map.pads.length]; const pad = { x, y, power: 24, anchor: [x, y - 0.2], alive: true, cooldown: 0 }; g.map.pads.push(pad); g.addPadVisual(pad); }
    list.forEach((a: number[], i: number) => {
      const pad = g.map.pads[i]; if (!pad) return;
      if (pad.alive && !a[2]) { pad.alive = false; const po = g.padObjs.find((q: any) => q.pad === pad); if (po) g.scene.remove(po.obj); }
    });
  }

  private event(ev: any[]) {
    const g = this.game as any;
    switch (ev[0]) {
      case 'snd': audio.play(ev[1], ev[2], ev[3]); break;
      case 'spk': audio.speak(ev[1], ev[2]); break;
      case 'jet': audio.jetpack(!!ev[1], 1); break;
      case 'px': {
        const [, k, ...a] = ev;
        if (k === 'addDebris') a[2] = new THREE.Color(a[2][0], a[2][1], a[2][2]);
        const fn = g.particles[k]; if (typeof fn === 'function') fn.apply(g.particles, a);
        break;
      }
      case 'shk': g.rig.shake(ev[1]); break;
      case 'slo': g.slowmo(ev[1]); break;
      case 'bolt': g.boltVisual(ev[1], ev[2], ev[3], ev[4]); break;
      case 'toast': g.events.toast(ev[1]); break;
      case 'ban': g.events.banner(ev[1], ev[2] || undefined, ev[3] || undefined); break;
      case 'say': { const f = g.fighters[ev[1]]; if (f) g.events.say(f, ev[2]); break; }
      case 'dmg': g.events.damage(ev[1], ev[2], 0, ev[3], ev[4]); break;
      case 'sd': g.events.suddenDeath(); break;
      case 'over': this.finish(ev[1]); break;
    }
  }

  private finish(r: GameResult) {
    if (this.overDone) return;
    this.overDone = true;
    const g = this.game as any;
    g.phase = 'over'; g.result = r;
    audio.jetpack(false); audio.setSuddenDeathAmbience(false);
    const mine = g.controlTeams as Set<number>;
    audio.setMusic(r.winner !== null && mine.has(r.winner) ? 'victory' : r.draw ? 'victory' : 'defeat');
    g.events.over(r);
  }

  /** Call every frame before game.frame(): smooth motion between snapshots, send input. */
  tick(dt: number) {
    if (this.closed) return;
    const g = this.game;
    const age = Math.min(0.15, (performance.now() - this.snapAt) / 1000);
    const k = Math.min(1, dt * 16);
    g.fighters.forEach((f, i) => {
      const t = this.targets[i]; if (!t) return;
      const px = t.x + t.vx * age * 0.8, py = t.y + t.vy * age * 0.8;
      f.x += (px - f.x) * k; f.y += (py - f.y) * k;
    });
    for (const m of this.visObjs.values()) {
      const px = m.t.x + m.t.vx * age, py = m.t.y + m.t.vy * age;
      m.o.position.x += (px - m.o.position.x) * Math.min(1, dt * 20); m.o.position.y += (py - m.o.position.y) * Math.min(1, dt * 20);
      if (m.trail === 'energy') g.particles.glow(m.o.position.x, m.o.position.y, 0.7, [0.4, 1.6, 2.0], 0.25, 0);
      else if (m.trail === 'fire') g.particles.flame(m.o.position.x, m.o.position.y, -m.t.vx * 0.1, -m.t.vy * 0.1, 0.9);
    }
    for (const c of this.crateObjs.values()) { c.o.position.set(c.t.x, c.t.y, -0.4); c.chute.position.set(c.t.x, c.t.y, -0.4); }
    // input for my turn
    this.inT -= dt;
    const mine = g.controlsTeam(g.activeTeam) && !g.isBotTurn() && (g.phase === 'turn' || g.phase === 'retreat');
    if (mine && this.inT <= 0) {
      const c = g.input;
      const msg = { mx: Math.round(c.mx * 100) / 100, my: Math.round(c.my * 100) / 100, run: c.run, jet: c.jet, jump: this.edge.jump, flip: this.edge.flip };
      const key = JSON.stringify(msg);
      if (key !== this.lastIn || msg.jump || msg.flip || this.inT < -0.5) { this.send('in', { c: msg }); this.lastIn = key; this.inT = 0.05; this.edge.jump = false; this.edge.flip = false; }
    }
    this.pingT -= dt;
    if (this.pingT <= 0) { this.pingT = 1; this.send('ping', {}); }
    if (!this.hostLost && !this.overDone && performance.now() - this.lastHeard > 10000) { this.hostLost = true; this.onHostLost?.(); }
  }

  close() { this.closed = true; this.game.net = null; }
}

export { Mat, CELL };
