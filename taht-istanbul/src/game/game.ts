import * as THREE from 'three';
import { CELL, GRAVITY, Mat, SEA_LEVEL, WATER_MAX, WORLD_W, FIXED_DT, TINTS } from '../core/constants';
import { RNG, clamp, lerp } from '../core/rng';
import { settings } from '../core/settings';
import { audio } from '../audio/audio';
import { World } from '../world/world';
import { Particles } from '../render/particles';
import { SceneLights } from '../render/renderer';
import { TOMBS } from './cosmetics';
import { CameraRig } from './camera';
import { Fighter } from './fighter';
import { charById, FAMILIES } from './characters';
import { Controls, DamageInfo, GameCtx, NO_INPUT } from './types';
import { ITEM, ITEMS, ItemDef, PLAYABLE_ITEMS, UseParams, simulateShot } from './items';
import { Projectile, Effect } from './projectiles';
import { makeFx, TrajectoryDots } from './fx';
import { Bot } from './bot';
import { MovingPlatform } from '../world/entities';
import { Portal, updatePortals, tickPortalTurns, meltCocoon, standInDied } from './extraItems';

export interface TeamConfig { charIds: string[]; bot: boolean; difficulty: number; name?: string; costume?: number; tomb?: number }
export interface MatchConfig {
  teams: TeamConfig[];
  turnTime: number; matchTime: number; waterTime: number; hp: number; gravity: number; wind: boolean; items: boolean; unlimitedJet: boolean;
  mode: 'bot' | 'local' | 'training' | 'online';
  /** Same seed on every client of an online match → identical spawn layout, first team and winds. */
  seed?: number;
  /** Map id from MAPS (default 'galata'). */
  map?: string;
  /** Rule set (see RULES). */
  rules?: RuleId;
}
function tintTomb(o: THREE.Object3D, style: number) {
  const st = TOMBS[style] ?? TOMBS[0];
  o.traverse((m) => { const mm = (m as THREE.Mesh).material as THREE.MeshStandardMaterial | undefined; if (mm?.color) { mm.color.setRGB(...st.color); if (st.glow) { mm.emissive?.setRGB(st.color[0] * st.glow * 0.3, st.color[1] * st.glow * 0.3, st.color[2] * st.glow * 0.3); } } });
}
export type RuleId = 'classic' | 'sudden' | 'chaos' | 'moon' | 'onehit';
export const RULES: { id: RuleId; name: string; desc: string; apply: (c: MatchConfig) => void }[] = [
  { id: 'classic', name: 'Klasik', desc: 'Ayarladığın kurallar.', apply: () => {} },
  { id: 'sudden', name: 'Ani Ölüm', desc: 'Su ilk saniyeden yükselir, can 60.', apply: (c) => { c.matchTime = 1; c.waterTime = Math.min(c.waterTime, 180); c.hp = 60; } },
  { id: 'chaos', name: 'Kaos Sandığı', desc: 'Her tur sandık düşer, efsanevi şansı yüksek.', apply: (c) => { c.items = true; } },
  { id: 'moon', name: 'Ay Modu', desc: 'Az yer çekimi, sınırsız jetpack.', apply: (c) => { c.gravity = 0.5; c.unlimitedJet = true; } },
  { id: 'onehit', name: 'Tek Darbe', desc: 'Can 25: her isabet ölümcül olabilir.', apply: (c) => { c.hp = 25; } },
];
/** Returns a copy of the config with its rule set applied. */
export function withRules(c: MatchConfig): MatchConfig {
  const out = { ...c };
  (RULES.find((r) => r.id === c.rules) ?? RULES[0]).apply(out);
  return out;
}
/** How this client takes part: 'local' (offline), 'host' (runs the simulation online), 'client' (mirrors the host). */
export type NetRole = 'local' | 'host' | 'client';
export interface NetForward { forward(op: string, args: unknown[]): void }
export const DEFAULT_CONFIG: MatchConfig = { teams: [], turnTime: 30, matchTime: 600, waterTime: 300, hp: 100, gravity: 1, wind: true, items: true, unlimitedJet: false, mode: 'bot' };

export interface Team {
  index: number; name: string; color: string; colorHex: number;
  fighters: Fighter[]; bot: Bot | null; difficulty: number;
  ammo: Map<string, number>; next: number; hpSnapshot: number;
  /** Seconds taken off this team's next turn (Zaman Durdurma). */
  penalty: number;
  /** This team loses its next turn (Zaman Kırılması). */
  skipNext: boolean;
  /** Last action item this team used (Yetenek Kopyalama). */
  lastItem: string | null;
}
export type Phase = 'intro' | 'turn' | 'retreat' | 'resolve' | 'over';
export interface GameResult { winner: number | null; draw: boolean; reason: string }

interface Crate { x: number; y: number; vy: number; kind: 'health' | 'item'; obj: THREE.Object3D; chute: THREE.Object3D; landed: boolean; dead: boolean }
interface TempWall { x0: number; y0: number; x1: number; y1: number; turns: number }

export interface GameEvents {
  toast(text: string): void;
  banner(title: string, sub?: string, color?: string): void;
  say(f: Fighter, text: string): void;
  damage(x: number, y: number, z: number, text: string, color: string): void;
  over(r: GameResult): void;
  suddenDeath(): void;
}

/** One match: turn system, timers, rising water, projectiles, effects and win logic. */
export class Game implements GameCtx {
  readonly scene = new THREE.Scene();
  readonly world: World;
  readonly particles: Particles;
  readonly lights: SceneLights;
  readonly rig: CameraRig;
  readonly fighters: Fighter[] = [];
  readonly teams: Team[] = [];
  readonly projectiles: Projectile[] = [];
  readonly effects: Effect[] = [];
  readonly crates: Crate[] = [];
  private tempWalls: TempWall[] = [];
  private padObjs: { pad: any; obj: THREE.Object3D }[] = [];
  private platObjs: { p: MovingPlatform; obj: THREE.Object3D }[] = [];
  private tombs: THREE.Object3D[] = [];
  readonly rng: RNG;
  readonly traj = new TrajectoryDots(60);
  private ropeLine: THREE.Mesh;
  private targetMarker: THREE.Group;
  private aimArrow: THREE.Mesh;

  get terrain() { return this.world.terrain; }
  get map() { return this.world.data; }
  waterLevel = SEA_LEVEL;
  wind = 0;
  gravityMul = 1;
  time = 0;
  unlimitedJet = false;

  phase: Phase = 'intro';
  phaseT = 0;
  turnLeft = 30;
  retreatLeft = 0;
  elapsed = 0;          // match clock (seconds)
  suddenDeath = false;
  timeScale = 1;
  private slowT = 0;
  paused = false;
  activeTeam = 0;
  active: Fighter | null = null;
  actionUsed = false;
  turnNo = 0;
  result: GameResult | null = null;
  // aiming / item selection for the active fighter
  selected: ItemDef = ITEM('energy');
  aimAngle = 0.35;
  power = 0;
  charging = false;
  target: [number, number] | null = null;
  input: Controls = { ...NO_INPUT };
  private lastDeathThisTurn: Fighter[] = [];
  private accum = 0;
  private devScale = 1;
  // ---- online
  role: NetRole = 'local';
  /** Teams this device controls (null: every non-bot team, i.e. offline hot-seat). */
  controlTeams: Set<number> | null = null;
  /** Host: latest input of each remotely-controlled team. */
  readonly netInputs = new Map<number, Controls>();
  /** Host: team on whose behalf a remote command is executing. */
  private cmdTeam: number | null = null;
  net: NetForward | null = null;
  /** Damage each team dealt to other teams (results screen / online stats). */
  teamDamage: number[] = [];
  /** Enemy fighters each team eliminated. */
  kills(team: number) { return this.fighters.filter((f) => !f.alive && !f.decoy && f.team !== team && f.lastDamageBy === team).length; }
  portals: Portal[] = [];
  /** Çift Hamle: the next action of this turn does not end the turn. */
  doubleArmed = false;

  constructor(readonly config: MatchConfig, readonly events: GameEvents) {
    this.config = config = withRules(config);
    this.rng = new RNG(config.seed !== undefined ? config.seed >>> 0 : (Math.random() * 1e9) | 0);
    this.scene.fog = new THREE.Fog(0x5a3a7a, 80, 900);
    this.lights = new SceneLights(this.scene);
    this.world = new World(this.scene, settings.quality, config.map);
    this.lights.setSky(this.world.def.sky);
    (this.scene.fog as THREE.Fog).color.setHex(({ day: 0x9ab8d8, night: 0x0c1030, dawn: 0x7a6a9a, storm: 0x4a4e58 } as Record<string, number>)[this.world.def.sky] ?? 0x5a3a7a);
    this.particles = new Particles(this.world.terrain, settings.quality);
    this.scene.add(this.particles.group);
    this.rig = new CameraRig(window.innerWidth / window.innerHeight);
    this.gravityMul = config.gravity;
    this.unlimitedJet = config.unlimitedJet;
    this.scene.add(this.traj.mesh);
    this.ropeLine = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1, 5), new THREE.MeshStandardMaterial({ color: 0xc8a878 }));
    this.ropeLine.visible = false; this.scene.add(this.ropeLine);
    this.targetMarker = new THREE.Group();
    const ringMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.5, 0.5, 0.4), toneMapped: false, transparent: true, opacity: 0.9, depthTest: false });
    this.targetMarker.add(new THREE.Mesh(new THREE.TorusGeometry(0.8, 0.07, 6, 28), ringMat));
    for (let i = 0; i < 4; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.08, 0.08), ringMat); b.position.set(Math.cos(i * Math.PI / 2) * 1.1, Math.sin(i * Math.PI / 2) * 1.1, 0); b.rotation.z = i * Math.PI / 2; this.targetMarker.add(b); }
    this.targetMarker.renderOrder = 20; this.targetMarker.visible = false; this.scene.add(this.targetMarker);
    this.aimArrow = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.45, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(2, 1.7, 0.6), toneMapped: false }));
    this.aimArrow.visible = false; this.scene.add(this.aimArrow);
    if (settings.devMode) this.devScale = 1;

    // platforms & pads visuals
    for (const p of this.map.platforms) {
      const o = new THREE.Group();
      const deck = new THREE.Mesh(new THREE.BoxGeometry(p.w, p.h, 2.4), new THREE.MeshStandardMaterial({ color: p.kind === 'crane' ? 0x8a6a3a : p.kind === 'barge' ? 0x6a4a2a : 0xe8b020, roughness: 0.6, metalness: 0.3 }));
      deck.castShadow = true; deck.receiveShadow = true; o.add(deck);
      if (p.kind === 'crane') {
        const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1, 4), new THREE.MeshStandardMaterial({ color: 0x222222 }));
        cable.name = 'cable'; o.add(cable);
        for (let i = 0; i < 3; i++) { const plank = new THREE.Mesh(new THREE.BoxGeometry(p.w * 0.9, 0.18, 0.5), new THREE.MeshStandardMaterial({ color: 0xa07a48 })); plank.position.set(0, 0.35, -0.6 + i * 0.6); plank.castShadow = true; o.add(plank); }
      } else {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(p.w, 0.08, 0.08), new THREE.MeshStandardMaterial({ color: 0x333333 })); rail.position.set(0, 1.0, -1.1); o.add(rail);
      }
      this.scene.add(o); this.platObjs.push({ p, obj: o });
    }
    for (const pad of this.map.pads) this.addPadVisual(pad);

    // teams & fighters
    const cfgTeams = config.teams;
    cfgTeams.forEach((tc, ti) => {
      const fam = FAMILIES[ti % FAMILIES.length];
      const team: Team = { index: ti, name: tc.name || fam.name, color: fam.color, colorHex: fam.colorHex, fighters: [], bot: null, difficulty: tc.difficulty, ammo: new Map(), next: 0, hpSnapshot: 0, penalty: 0, skipNext: false, lastItem: null };
      for (const it of PLAYABLE_ITEMS) if (config.items || it.key === 'energy' || it.key === 'jetpack') team.ammo.set(it.key, it.ammo);
      for (const id of tc.charIds) {
        const f = new Fighter(charById(id), ti, fam.color, tc.costume ?? (ti % 2));
        f.hp = config.hp;
        this.fighters.push(f); team.fighters.push(f);
        this.scene.add(f.model.root);
      }
      if (tc.bot) team.bot = new Bot(this, team, tc.difficulty);
      this.teams.push(team);
    });
    this.placeFighters();
    this.activeTeam = this.rng.int(0, this.teams.length - 1);
    this.turnLeft = config.turnTime;
    this.newWind();
    this.world.props.onBreak = (x, y) => this.particles.puff(x, y, 3, { size: 0.4, speed: 1.5, color: [0.6, 0.55, 0.5] });
    this.startTurn(true);
  }

  // ======================================================================= setup
  private placeFighters() {
    // balanced: sort candidate spots by x, split into N*3 regions, assign families round-robin so each family has spread
    const spots = this.map.spawns.filter((s) => s.y > SEA_LEVEL + 9);
    const n = this.fighters.length;
    const chosen: { x: number; y: number }[] = [];
    const sorted = [...spots].sort((a, b) => a.x - b.x);
    for (let i = 0; i < n; i++) {
      const lo = Math.floor((i / n) * sorted.length), hi = Math.floor(((i + 1) / n) * sorted.length);
      const seg = sorted.slice(lo, Math.max(lo + 1, hi));
      let best = seg[0], bestD = -1;
      for (let k = 0; k < 24; k++) {
        const c = seg[this.rng.int(0, seg.length - 1)];
        const d = Math.min(99, ...chosen.map((o) => Math.hypot(o.x - c.x, (o.y - c.y) * 1.5)));
        if (d > bestD) { bestD = d; best = c; }
      }
      chosen.push(best);
    }
    // interleave families across regions: region i gets family (i % teams) with a rotation per round
    const T = this.teams.length;
    const order: Fighter[] = [];
    const per = this.teams.map((t) => [...t.fighters]);
    for (let round = 0; order.length < n; round++) for (let k = 0; k < T; k++) { const t = (k + round) % T; const f = per[t].shift(); if (f) order.push(f); }
    order.forEach((f, i) => { f.x = chosen[i].x; f.y = chosen[i].y + 0.05; f.facing = f.x < WORLD_W / 2 ? 1 : -1; });
  }

  // ======================================================================= turn flow
  private newWind() {
    if (!this.config.wind) { this.wind = 0; return; }
    if (this.turnNo === 0 || this.rng.chance(0.7)) this.setWind((this.rng.next() * 2 - 1) * 10 * Math.pow(this.rng.next(), 0.6));
  }
  setWind(w: number) { this.wind = clamp(w, -14, 14); this.particles.wind = this.wind; audio.wind(this.wind / 10); }

  aliveTeams() { return this.teams.filter((t) => t.fighters.some((f) => f.alive)); }

  private startTurn(first = false) {
    if (!first) {
      // advance to next team with living fighters
      for (let k = 0; k < this.teams.length * 2; k++) {
        this.activeTeam = (this.activeTeam + 1) % this.teams.length;
        const t = this.teams[this.activeTeam];
        if (!t.fighters.some((f) => f.alive)) continue;
        if (t.skipNext && this.aliveTeams().length > 1) { t.skipNext = false; this.events.toast(`${t.name}: zaman kırıldı, tur atlandı!`); continue; }
        break;
      }
    }
    const team = this.teams[this.activeTeam];
    let f: Fighter | null = null;
    for (let k = 0; k < team.fighters.length; k++) {
      const c = team.fighters[(team.next + k) % team.fighters.length];
      if (c.alive) { f = c; team.next = (team.next + k + 1) % team.fighters.length; break; }
    }
    this.active = f;
    this.turnNo++;
    for (const t of this.teams) t.hpSnapshot = t.fighters.reduce((s, x) => s + (x.alive ? x.hp : 0), 0);
    for (const x of team.fighters) {
      if (x.shield > 0) x.shield--; x.fallProtect = false; if (x.invisible > 0) x.invisible--;
      if (x.reflect > 0) x.reflect--; if (x.ghost > 0) x.ghost--; x.absorb = 0;
      if (x.cocoon > 0 && --x.cocoon <= 0 && x.alive) meltCocoon(this, x);
    }
    // stand-ins of this team lose their temporary shields too
    for (const x of this.fighters) if (x.decoy && x.team === this.activeTeam && x.shield > 0) x.shield--;
    for (const x of this.fighters) { x.turnDamage = 0; x.hpPrev = x.hpNow; x.hpNow = x.hp; }
    if (!first) tickPortalTurns(this);
    this.doubleArmed = false;
    // temporary walls expire
    for (const w of this.tempWalls) if (--w.turns <= 0) this.removeWall(w);
    this.tempWalls = this.tempWalls.filter((w) => w.turns > 0);
    if (!first) this.newWind();
    this.actionUsed = false;
    this.turnLeft = Math.max(8, this.config.turnTime - team.penalty);
    if (team.penalty > 0) { this.events.toast(`${team.name}: zaman durduruldu, ${team.penalty} sn eksik!`); team.penalty = 0; }
    this.selected = ITEM('energy'); this.aimAngle = 0.35; this.power = 0; this.charging = false; this.target = null;
    this.lastDeathThisTurn = [];
    if (f) { f.resetTurn(this.unlimitedJet); f.aiming = false; }
    this.phase = 'intro'; this.phaseT = 0;
    this.rig.recenter();
    if (f) {
      this.events.banner(`${f.def.name}`, `${team.name}${team.bot ? ' · BOT' : ''}`, team.color);
      audio.play('turn', 0.7);
      if (this.rng.chance(0.55)) this.say(f, 'start');
    }
    // supply crate drop
    if (!first && this.config.items && this.rng.chance(this.config.rules === 'chaos' ? 1 : 0.4)) this.dropCrate();
    team.bot?.startTurn(f!);
  }

  private endTurnNow() {
    if (this.phase === 'turn' || this.phase === 'retreat' || this.phase === 'intro') { this.phase = 'resolve'; this.phaseT = 0; }
    if (this.active) { this.active.jetOn = false; this.active.aiming = false; this.active.thrusting = false; }
    this.charging = false; this.traj.set([]);
    audio.jetpack(false);
  }

  /** Called when an item consumes the main action. */
  private actionDone() {
    if (this.doubleArmed) {
      // Çift Hamle: one more action this turn
      this.doubleArmed = false;
      this.charging = false; this.power = 0; this.target = null;
      this.turnLeft = Math.max(this.turnLeft, 12);
      this.events.toast('Çift hamle: bir aksiyon daha!');
      return;
    }
    this.actionUsed = true;
    this.phase = 'retreat'; this.phaseT = 0;
    this.retreatLeft = 3;
    this.charging = false; this.power = 0; this.target = null;
    if (this.active) this.active.aiming = false;
  }

  skipTurn() { if (this.fwd('skip')) return; if (!this.controlsTeam(this.activeTeam)) return; if (this.phase === 'turn' || this.phase === 'retreat') this.endTurnNow(); }

  // ======================================================================= item use
  canAct() { return (this.phase === 'turn') && !!this.active && this.active.alive && !this.active.busy && !this.isBotTurn() && this.controlsTeam(this.activeTeam); }
  /** Whether input on this device may drive the given team right now. */
  controlsTeam(team: number) { return this.cmdTeam !== null ? this.cmdTeam === team : (this.controlTeams === null || this.controlTeams.has(team)); }
  /** Online client: send a command to the host instead of executing it. */
  private fwd(op: string, args: unknown[] = []) {
    if (this.role !== 'client') return false;
    if (this.controlsTeam(this.activeTeam) && !this.isBotTurn()) this.net?.forward(op, args);
    return true;
  }
  /** Host: run a command that a remote player sent for their team. */
  remoteCommand(team: number, op: string, args: any[]) {
    if (team !== this.activeTeam || this.isBotTurn()) return;
    this.cmdTeam = team;
    try {
      switch (op) {
        case 'select': this.selectItem(String(args[0])); break;
        case 'use': this.useItem(String(args[0]), args[1]); break;
        case 'press': if (typeof args[0] === 'number') this.aimAngle = clamp(args[0], -Math.PI / 2 + 0.05, Math.PI / 2 - 0.05); this.pressAction(); break;
        case 'release': if (typeof args[0] === 'number') this.aimAngle = clamp(args[0], -Math.PI / 2 + 0.05, Math.PI / 2 - 0.05); this.releaseAction(); break;
        case 'aim': if (typeof args[0] === 'number') this.aimAngle = clamp(args[0], -Math.PI / 2 + 0.05, Math.PI / 2 - 0.05); if (this.active && (args[1] === 1 || args[1] === -1)) this.active.facing = args[1]; break;
        case 'target': this.setTarget(+args[0], +args[1]); break;
        case 'jet': this.toggleJet(); break;
        case 'skip': this.skipTurn(); break;
      }
    } finally { this.cmdTeam = null; }
  }
  isBotTurn() { return !!this.teams[this.activeTeam]?.bot; }
  ammoOf(key: string, team = this.activeTeam) { return this.teams[team]?.ammo.get(key) ?? 0; }

  selectItem(key: string) {
    const it = ITEM(key);
    if (this.role === 'client') { if (!this.canAct() || !it.implemented || this.ammoOf(key) <= 0) return false; this.fwd('select', [key]); return true; }
    if (!it.implemented || this.ammoOf(key) <= 0) return false;
    if (it.mode === 'toggle' || (it.mode === 'instant' && !it.action)) { return this.useItem(key); }
    this.selected = it; this.target = null; this.power = 0; this.charging = false;
    audio.play('ui');
    return true;
  }

  /** Execute the selected (or given) item. Returns true on success. */
  useItem(key = this.selected.key, params?: Partial<UseParams>): boolean {
    if (this.role === 'client') { this.fwd('use', [key, params ?? null]); return true; }
    const f = this.active; if (!f || !f.alive) return false;
    if (!this.controlsTeam(this.activeTeam) && !this.isBotTurn()) return false;
    if (this.phase !== 'turn' && !(this.phase === 'retreat' && !ITEM(key).action)) return false;
    const it = ITEM(key);
    if (!it.use || this.ammoOf(key) <= 0) return false;
    if (it.action && this.actionUsed) return false;
    if (it.mode === 'target' && !this.target && !params?.tx) { this.events.toast('Haritada bir hedef seç'); return false; }
    const p: UseParams = { angle: params?.angle ?? this.aimAngle, power: params?.power ?? this.power, tx: params?.tx ?? this.target?.[0] ?? 0, ty: params?.ty ?? this.target?.[1] ?? 0 };
    const ok = it.use(this, f, p);
    if (ok === false) return false;
    const team = this.teams[this.activeTeam];
    if (isFinite(team.ammo.get(key) ?? 0)) team.ammo.set(key, this.ammoOf(key) - 1);
    if (it.action && key !== 'copy') team.lastItem = key;
    if (it.action) this.actionDone();
    if (it.key !== 'jetpack') { this.selected = ITEM('energy'); this.target = null; }
    return true;
  }

  // ======================================================================= GameCtx services
  damage(f: Fighter, info: DamageInfo) {
    if (!f.alive || info.amount <= 0) return;
    let amt = info.amount;
    if (f.cocoon > 0 && info.kind !== 'water') { this.events.damage(f.x, f.y + f.h + 0.6, 0, 'BUZ!', '#a0e0ff'); return; }
    if (f.shield > 0 && info.kind !== 'water') amt *= 0.3;
    if (f.ghost > 0 && info.kind !== 'water') amt *= 0.5;
    if (f.absorb > 0 && info.kind !== 'water') {
      const a = Math.min(f.absorb, amt); f.absorb -= a; amt -= a;
      if (amt < 0.5) { this.events.damage(f.x, f.y + f.h + 0.6, 0, 'EMİLDİ', '#d080ff'); return; }
    }
    amt = Math.max(1, Math.round(amt));
    f.hp -= amt; f.turnDamage += amt; f.lastHitTime = this.time; f.hurtFlash();
    f.lastDamageBy = info.source ? info.source.team : -1;
    if (info.source && info.source.team !== f.team) this.teamDamage[info.source.team] = (this.teamDamage[info.source.team] || 0) + amt;
    this.events.damage(f.x, f.y + f.h + 0.6, 0, `-${amt}`, info.kind === 'fall' ? '#ffd0a0' : '#ff4a4a');
    audio.play('hurt', 0.8, f.def.voice);
    if (f.hp <= 0) {
      f.hp = 0; f.alive = false; f.state = 'dead'; f.jetOn = false; f.rope = null;
      this.lastDeathThisTurn.push(f);
      this.particles.puff(f.x, f.y + 0.8, 14, { color: [0.4, 0.4, 0.45], size: 0.7 });
      if (f.decoy) { standInDied(this, f); this.events.damage(f.x, f.y + f.h + 1, 0, f.decoy === 'decoy' ? 'SAHTEYMİŞ!' : f.decoy === 'clone' ? 'KLON PATLADI' : 'KORUMA DÜŞTÜ', '#ffe060'); }
      else {
        this.slowmo(0.7);
        if (info.source && info.source !== f) this.say(info.source, info.source.team === f.team ? 'friendly' : 'kill', true);
        else this.say(f, 'lose', true);
      }
      setTimeout(() => this.placeTomb(f), 1200);
    } else if (amt >= 10 && this.rng.chance(0.5)) {
      const src = info.source;
      if (src && src.team === f.team && src !== f) this.say(f, 'friendly'); else this.say(f, 'hit');
    }
  }
  onDrown(f: Fighter) {
    this.lastDeathThisTurn.push(f);
    this.events.damage(f.x, this.waterLevel + 1, 0, 'BOĞULDU!', '#7ff5e8');
    if (this.rng.chance(0.8)) this.say(f, 'water', true);
    this.slowmo(0.5);
  }
  shake(a: number) { if (settings.shake) this.rig.shake(a); }
  private lastSay = 0;
  say(f: Fighter, kind: keyof Fighter['def']['lines'], force = false) {
    if (!force && this.time - this.lastSay < 4) return;
    this.lastSay = this.time;
    const lines = f.def.lines[kind];
    const text = lines[this.rng.int(0, lines.length - 1)];
    this.events.say(f, text);
    audio.speak(text, f.def.voice);
  }
  toast(t: string) { this.events.toast(t); }
  slowmo(s: number) { this.slowT = Math.max(this.slowT, s); }
  heal(f: Fighter, n: number) {
    const before = f.hp; f.hp = Math.min(Math.max(100, this.config.hp), f.hp + n);
    this.events.damage(f.x, f.y + f.h + 0.6, 0, `+${f.hp - before}`, '#5aff8a');
    this.particles.sparks(f.x, f.y + 0.8, 20, { color: [0.5, 2.5, 0.8], speed: 3, grav: -0.3 });
    audio.play('heal');
  }
  unstickAll() { for (const f of this.fighters) if (f.alive && this.terrain.boxSolid(f.x - 0.35, f.y, f.x + 0.35, f.y + f.h)) { for (let k = 1; k < 40; k++) if (!this.terrain.boxSolid(f.x - 0.35, f.y + k * CELL, f.x + 0.35, f.y + k * CELL + f.h)) { f.y += k * CELL; break; } } }

  addProjectile(p: Projectile) { this.projectiles.push(p); p.obj.position.set(p.x, p.y, 0); this.scene.add(p.obj); }
  addEffect(e: Effect) { this.effects.push(e); if (e.obj) this.scene.add(e.obj); }

  /** Explosion: carves terrain (persistently), spawns debris, damages and knocks back everyone in range (team-mates too). */
  explode(x: number, y: number, r: number, maxDmg: number, owner: Fighter | null, opts: { knock?: number; carve?: number; silent?: boolean } = {}) {
    const carve = opts.carve ?? r;
    const res = this.terrain.carveCircle(x, y, carve);
    // debris from removed cells
    const n = Math.min(26, Math.floor(res.removed / 6));
    const col = new THREE.Color();
    const MC: Record<number, number> = { 1: 0x5a4434, 2: 0x2a2630, 3: 0x9a4a32, 4: 0xe0d0b8, 5: 0x9a8a74, 6: 0x9a9894, 7: 0x7a4a2a, 8: 0x5a646c, 9: 0xa0422a, 10: 0x4a4644, 11: 0xa0e0ff };
    const mats = res.byMat.map((c, m) => [m, c]).filter((a) => a[1] > 0).map((a) => a[0]);
    for (let i = 0; i < n && mats.length; i++) {
      const m = mats[i % mats.length];
      col.setHex(MC[m] ?? 0x888888);
      const a = Math.random() * Math.PI * 2, s = 4 + Math.random() * 8;
      this.particles.addDebris(x + Math.cos(a) * r * 0.6, y + Math.sin(a) * r * 0.6, col.clone(), Math.cos(a) * s, Math.sin(a) * s + 4);
    }
    this.spawnFalling(res.falling);
    if (!opts.silent) {
      this.particles.explosion(x, y, r);
      audio.play(r > 3.5 ? 'bigExplosion' : 'explosion', Math.min(1, 0.5 + r / 5), 1);
      this.shake(Math.min(1.4, r * 0.28));
    }
    const R = r * 1.65;
    for (const f of this.fighters) {
      if (!f.alive) continue;
      const px = clamp(x, f.x - f.w / 2, f.x + f.w / 2), py = clamp(y, f.y, f.y + f.h);
      const d = Math.hypot(px - x, py - y);
      if (d > R) continue;
      const k = 1 - d / R;
      const dx = f.cx - x, dy = f.cy - y + 0.6;
      const l = Math.hypot(dx, dy) || 1;
      const kn = (opts.knock ?? 1) * (6 + r * 4.5) * k;
      f.knock((dx / l) * kn, (dy / l) * kn + 3 * k);
      if (maxDmg > 0) this.damage(f, { amount: maxDmg * (0.35 + 0.65 * k), source: owner, kind: 'explosion' });
    }
    // crates caught in the blast are destroyed
    for (const c of this.crates) if (!c.dead && Math.hypot(c.x - x, c.y + 0.5 - y) < r + 0.6) { c.dead = true; this.scene.remove(c.obj, c.chute); this.particles.puff(c.x, c.y, 8); }
    // pads anchored to removed ground
    for (const po of this.padObjs) if (po.pad.alive && !this.terrain.solidAt(po.pad.x, po.pad.y - 0.15)) { po.pad.alive = false; this.scene.remove(po.obj); }
  }

  /** Disconnected chunks: big ones become falling debris clusters that crush on impact. */
  private spawnFalling(cells: number[]) {
    if (!cells.length) return;
    const col = new THREE.Color();
    const count = cells.length / 3;
    const stride = Math.max(1, Math.floor(count / 70));
    let sx = 0, sy = 0;
    for (let i = 0; i < count; i += stride) {
      const cx = cells[i * 3], cy = cells[i * 3 + 1], m = cells[i * 3 + 2];
      const tint = TINTS[0];
      col.setRGB(0.55 * tint[0], 0.5 * tint[1], 0.45 * tint[2]);
      if (m === Mat.Wood) col.setHex(0x7a4a2a); else if (m === Mat.Brick) col.setHex(0x9a4a32); else if (m === Mat.Plaster) col.setHex(0xd0b8a0); else if (m === Mat.Tile) col.setHex(0xa0422a);
      this.particles.addDebris((cx + 0.5) * CELL, (cy + 0.5) * CELL, col.clone(), (Math.random() - 0.5) * 2, -Math.random() * 2, CELL * Math.sqrt(stride) * 1.6);
      sx += cx; sy += cy;
    }
    const k = Math.ceil(count / stride);
    this.particles.puff((sx / k + 0.5) * CELL, (sy / k) * CELL, Math.min(30, 6 + count / 40), { size: 1.2, color: [0.7, 0.64, 0.58], speed: 1.5, life: 2.5 });
    if (count > 40) { audio.play('crate', 0.8); this.shake(Math.min(0.8, count / 400)); }
    // falling chunk crushes fighters directly below it
    if (count > 30) {
      const cxm = (sx / k + 0.5) * CELL, cym = (sy / k) * CELL;
      for (const f of this.fighters) if (f.alive && Math.abs(f.x - cxm) < 2.5 && f.y < cym && cym - f.y < 12) this.damage(f, { amount: Math.min(25, count / 12), kind: 'other' });
    }
  }

  melee(f: Fighter, angle: number, range: number, dmg: number, power: number, kind: 'glove' | 'slap') {
    const dx = Math.cos(angle) * f.facing, dy = Math.sin(angle);
    const hx = f.x + dx * range * 0.6, hy = f.y + 0.9 + dy * range * 0.6;
    const fx = makeFx(kind === 'slap' ? 'hand' : 'glove');
    fx.position.set(f.x + dx * 0.5, f.y + 0.95, 0.4);
    fx.scale.set(f.facing, 1, 1);
    this.addEffect({ t: 0, dur: 0.35, obj: fx, blocking: true, update: (e) => {
      const k = Math.sin(Math.min(1, e.t / e.dur) * Math.PI);
      fx.position.set(f.x + dx * (0.5 + k * range), f.y + 0.95 + dy * k * range, 0.4);
    }, end: () => this.scene.remove(fx) });
    audio.play(kind === 'slap' ? 'slap' : 'punch');
    let hit = false;
    for (const o of this.fighters) {
      if (o === f || !o.alive) continue;
      if (Math.abs(o.cx - hx) < range * 0.75 + 0.3 && Math.abs(o.cy - hy) < 1.3) {
        hit = true;
        o.facing = -f.facing;
        o.knock(dx * power, dy * power * 0.5 + power * 0.42);
        this.damage(o, { amount: dmg, source: f, kind: 'melee' });
        this.particles.sparks(o.cx, o.cy, 18, { color: [3, 2.5, 1], speed: 8 });
        this.events.damage(o.x, o.y + 2.6, 0, kind === 'slap' ? 'ŞAAAK!' : 'GÜM!', '#ffe060');
        this.shake(0.7);
        this.slowmo(0.45);
      }
    }
    if (!hit) this.terrain.carveCircle(hx, hy, 0.6);
  }

  meteorShower(tx: number, owner: Fighter) {
    for (let i = 0; i < 5; i++) {
      const delay = i * 0.35;
      const x0 = tx + (this.rng.next() - 0.5) * 7 - this.wind * 1.3;
      const p: Projectile = { kind: 'meteor', x: x0, y: 98 + i * 3, vx: this.rng.range(-1, 1), vy: -22, r: 0.5, owner, age: -delay, fuse: -1, bounce: 0, windK: 0.35, gravK: 0.6, hitFighters: true,
        obj: makeFx('meteor'), dead: false, trail: 'fire', spin: 4, onExplode: (q) => this.explode(q.x, q.y, 2.3, 24, owner) };
      this.addProjectile(p);
    }
    audio.play('tornado', 0.5);
  }

  lightningStorm(tx: number, owner: Fighter) {
    let n = 0;
    const strike = () => {
      const x = tx + (n - 1) * 2.6 + this.rng.range(-0.6, 0.6);
      n++;
      // find first solid or fighter going down from the sky
      let y = 95;
      let victim: Fighter | null = null;
      for (; y > 0; y -= 0.25) {
        if (this.terrain.solidAt(x, y)) break;
        victim = this.fighters.find((f) => f.alive && Math.abs(f.x - x) < 0.6 && y > f.y && y < f.y + f.h) || null;
        if (victim) break;
      }
      this.boltVisual(x, 96, x, y);
      audio.play('lightning');
      this.particles.sparks(x, y, 30, { color: [1.5, 2, 3.5], speed: 10 });
      this.terrain.carveCircle(x, y, 1.0);
      this.shake(0.6);
      const hitList = this.fighters.filter((f) => f.alive && Math.hypot(f.cx - x, f.cy - y) < 2.6);
      for (const f of hitList) { this.damage(f, { amount: 22, source: owner, kind: 'lightning' }); f.knock((f.x - x) * 3, 5); }
      // chain to nearest other fighter within 6
      const src = hitList[0];
      if (src) {
        const ch = this.fighters.filter((f) => f.alive && !hitList.includes(f) && Math.hypot(f.cx - src.cx, f.cy - src.cy) < 6).sort((a, b) => Math.hypot(a.cx - src.cx, a.cy - src.cy) - Math.hypot(b.cx - src.cx, b.cy - src.cy))[0];
        if (ch) { this.boltVisual(src.cx, src.cy, ch.cx, ch.cy); this.damage(ch, { amount: 12, source: owner, kind: 'lightning' }); }
      }
    };
    this.addEffect({ t: 0, dur: 1.4, blocking: true, focus: () => [tx, this.terrain.groundBelow(tx, 90) + 2], data: { k: 0 },
      update: (e) => { if (e.t > e.data.k * 0.45 && e.data.k < 3) { e.data.k++; strike(); } } });
  }
  boltVisual(x0: number, y0: number, x1: number, y1: number) {
    const pts: THREE.Vector3[] = [];
    const segs = 14;
    for (let i = 0; i <= segs; i++) { const t = i / segs; pts.push(new THREE.Vector3(lerp(x0, x1, t) + (i && i < segs ? (Math.random() - 0.5) * 1.6 : 0), lerp(y0, y1, t), 0.6)); }
    const geo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.1), 40, 0.09, 4);
    const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: new THREE.Color(2.5, 3, 4), toneMapped: false, transparent: true }));
    this.addEffect({ t: 0, dur: 0.35, obj: m, update: (e) => { (m.material as THREE.MeshBasicMaterial).opacity = 1 - e.t / e.dur; }, end: () => { this.scene.remove(m); geo.dispose(); } });
  }

  magnet(tx: number, ty: number, owner: Fighter) {
    const obj = makeFx('magnet'); obj.position.set(tx, ty + 1, 0.5);
    audio.play('magnet');
    this.addEffect({ t: 0, dur: 2.5, obj, blocking: true, focus: () => [tx, ty],
      update: (e, dt) => {
        obj.rotation.z = Math.sin(e.t * 30) * 0.05;
        for (const f of this.fighters) {
          if (!f.alive || f === owner) continue;
          const dx = tx - f.cx, dy = ty - f.cy, d = Math.hypot(dx, dy);
          if (d > 20 || d < 0.6) continue;
          const k = (1 - d / 20) * 32 * dt;
          f.vx += (dx / d) * k; f.vy += (dy / d) * k + GRAVITY * 0.35 * dt;
          if (f.state === 'normal' && Math.hypot(f.vx, f.vy) > 4) { f.state = 'tumble'; f.stateT = 0; }
        }
        if (Math.random() < 0.4) this.particles.sparks(tx + (Math.random() - 0.5) * 8, ty + (Math.random() - 0.5) * 6, 1, { color: [2.5, 0.5, 0.5], speed: 2, grav: 0 });
      }, end: () => this.scene.remove(obj) });
  }

  tornado(owner: Fighter) {
    const obj = makeFx('tornado');
    const st = { x: owner.x + owner.facing * 2.5, dir: owner.facing };
    audio.play('tornado');
    const hitSet = new Set<Fighter>();
    this.addEffect({ t: 0, dur: 4.2, obj, blocking: true, focus: () => [st.x, owner.y + 3],
      update: (e, dt) => {
        st.x += st.dir * 6 * dt;
        const gy = this.terrain.groundBelow(st.x, owner.y + 6, 12);
        const baseY = isFinite(gy) ? gy : owner.y;
        obj.position.set(st.x, baseY, 0.3);
        obj.children.forEach((c, i) => { c.rotation.z = e.t * (6 + i); c.position.x = Math.sin(e.t * 5 + i) * 0.3 * i * 0.3; });
        if (Math.random() < 0.6) this.particles.puff(st.x, baseY + 0.4, 1, { size: 0.6, speed: 2, color: [0.75, 0.7, 0.65], up: 3 });
        if (Math.floor(e.t * 5) !== Math.floor((e.t - dt) * 5)) this.terrain.carveCircle(st.x, baseY + 0.4, 0.7, 0.2);
        for (const f of this.fighters) {
          if (!f.alive || f === owner) continue;
          if (Math.abs(f.x - st.x) < 1.6 && f.y > baseY - 1 && f.y < baseY + 6) {
            f.vy = Math.max(f.vy, 13); f.vx = st.dir * 8 + Math.sin(e.t * 12) * 3;
            if (f.state === 'normal') { f.state = 'tumble'; f.stateT = 0; }
            if (!hitSet.has(f)) { hitSet.add(f); this.damage(f, { amount: 12, source: owner, kind: 'other' }); }
          }
        }
      }, end: () => this.scene.remove(obj) });
  }

  minibus(owner: Fighter) {
    const obj = makeFx('minibus');
    const dir = owner.facing;
    const bus: Projectile = { kind: 'minibus', x: owner.x + dir * 1.4, y: owner.y + 0.1, vx: dir * 5, vy: 0, r: 0.6, owner, age: 0, fuse: 6, bounce: 0, windK: 0, gravK: 1, hitFighters: false, obj, dead: false,
      onExplode: (q) => this.explode(q.x, q.y + 0.6, 3.2, 55, owner),
      data: { dir, stuck: 0 },
      onTick: (q, dt) => {
        const t = this.terrain;
        q.vy -= GRAVITY * this.gravityMul * dt;
        const nx = q.x + q.data.dir * 5 * dt;
        const blocked = t.boxSolid(nx - 1.0, q.y + 0.05, nx + 1.0, q.y + 1.5);
        if (blocked) {
          let climbed = false;
          for (const up of [0.25, 0.5, 0.75, 1.0]) if (!t.boxSolid(nx - 1.0, q.y + up, nx + 1.0, q.y + up + 1.45)) { q.x = nx; q.y += up; climbed = true; break; }
          if (!climbed) { q.data.stuck += dt; if (q.data.stuck > 0.4 && q.vy <= 0 && t.boxSolid(q.x - 1, q.y - 0.1, q.x + 1, q.y)) { q.vy = 10; q.data.stuck = 0; audio.play('horn', 0.4); } }
        } else q.x = nx;
        const ny = q.y + q.vy * dt;
        if (t.boxSolid(q.x - 0.9, ny, q.x + 0.9, ny + 1.4)) { if (q.vy < 0) { q.y = Math.ceil(ny / CELL) * CELL; } q.vy = 0; } else q.y = ny;
        q.obj.position.set(q.x, q.y, 0);
        q.obj.rotation.y = q.data.dir > 0 ? 0 : Math.PI;
        q.obj.rotation.z = Math.sin(q.age * 20) * 0.03;
        if (Math.random() < 0.3) this.particles.puff(q.x - q.data.dir * 1.1, q.y + 0.3, 1, { size: 0.3, speed: 0.5, color: [0.3, 0.3, 0.32] });
        // hits a fighter -> boom
        for (const f of this.fighters) if (f.alive && f !== owner && Math.abs(f.x - q.x) < 1.2 && Math.abs(f.y - q.y) < 1.4) { q.fuse = 0; }
        if (q.y < this.waterLevel) q.fuse = 0;
        return true;
      } };
    this.addProjectile(bus);
    audio.play('horn');
    (this as any)._detonatable = bus;
  }
  detonate() { const b = (this as any)._detonatable as Projectile | undefined; if (b && !b.dead) b.fuse = 0; }

  moneyRain(x: number, y: number, owner: Fighter) {
    this.explode(x, y, 1.7, 20, owner);
    audio.play('money');
    for (let i = 0; i < 6; i++) {
      const a = Math.PI * (0.15 + 0.7 * (i / 5)), s = 7 + this.rng.next() * 5;
      this.addProjectile({ kind: 'cash', x, y: y + 0.4, vx: Math.cos(a) * s, vy: Math.sin(a) * s, r: 0.22, owner, age: 0, fuse: 1.6 + this.rng.next() * 1.2, bounce: 0.45, windK: 0.4, gravK: 1, hitFighters: false,
        obj: makeFx('cash'), dead: false, trail: 'cash', spin: 8, onExplode: (q) => this.explode(q.x, q.y, 1.4, 16, owner) });
    }
  }

  gulls(tx: number, ty: number, owner: Fighter) {
    audio.play('gull');
    for (let i = 0; i < 3; i++) {
      const side = owner.x < tx ? -1 : 1;
      const sx = tx + side * (26 + i * 4), sy = ty + 18 + i * 2;
      this.addProjectile({ kind: 'gull', x: sx, y: sy, vx: -side * 9, vy: 0, r: 0.4, owner, age: -i * 0.4, fuse: 7, bounce: 0, windK: 0, gravK: 0, hitFighters: true,
        obj: makeFx('gull'), dead: false, data: { tx: tx + (i - 1) * 1.8, ty, dive: false },
        onExplode: (q) => this.explode(q.x, q.y, 1.9, 25, owner),
        onTick: (q, dt) => {
          if (q.age < 0) { q.obj.visible = false; return true; }
          q.obj.visible = true;
          const dx = q.data.tx - q.x, dy = q.data.ty - q.y;
          const d = Math.hypot(dx, dy);
          if (!q.data.dive && Math.abs(dx) < 6) { q.data.dive = true; audio.play('gull', 0.7); }
          const sp = q.data.dive ? 18 : 10;
          const tvx = q.data.dive ? (dx / d) * sp : Math.sign(dx) * sp, tvy = q.data.dive ? (dy / d) * sp : (q.data.ty + 10 - q.y) * 0.8;
          q.vx += (tvx - q.vx) * Math.min(1, dt * 4); q.vy += (tvy - q.vy) * Math.min(1, dt * 4);
          q.x += q.vx * dt; q.y += q.vy * dt;
          q.obj.position.set(q.x, q.y, 0.3);
          q.obj.rotation.z = Math.atan2(q.vy, Math.abs(q.vx)) * (q.vx < 0 ? -1 : 1);
          q.obj.rotation.y = q.vx < 0 ? Math.PI : 0;
          q.obj.scale.y = 1 + Math.sin(q.age * 20) * 0.25;
          if (this.terrain.circleSolid(q.x, q.y, q.r)) q.fuse = 0;
          for (const f of this.fighters) if (f.alive && f !== owner && Math.abs(f.x - q.x) < 0.7 && q.y > f.y && q.y < f.y + f.h) q.fuse = 0;
          return true;
        } });
    }
  }

  urbanRenewal(tx: number, ty: number, owner: Fighter) {
    const ring = new THREE.Mesh(new THREE.RingGeometry(5.2, 5.6, 40), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 2, 0.3), toneMapped: false, transparent: true, side: THREE.DoubleSide }));
    ring.position.set(tx, ty, 1.7);
    audio.play('siren', 0.4);
    this.addEffect({ t: 0, dur: 1.1, obj: ring, blocking: true, focus: () => [tx, ty],
      update: (e) => { ring.scale.setScalar(1 + Math.sin(e.t * 20) * 0.04); (ring.material as THREE.MeshBasicMaterial).opacity = 0.5 + 0.5 * Math.sin(e.t * 25); },
      end: () => { this.scene.remove(ring); this.explode(tx, ty, 5.5, 20, owner, { knock: 0.6 }); this.slowmo(0.6); } });
  }

  blackHole(x: number, y: number, owner: Fighter) {
    const obj = makeFx('blackhole'); obj.position.set(x, y, 0.5);
    audio.play('blackhole');
    const hurt = new Map<Fighter, number>();
    this.addEffect({ t: 0, dur: 2.6, obj, blocking: true, focus: () => [x, y],
      update: (e, dt) => {
        const k = Math.min(1, e.t / 0.6);
        obj.scale.setScalar(1 + k * 2.2 + Math.sin(e.t * 30) * 0.1);
        const ring = obj.getObjectByName('ring'); if (ring) ring.rotation.z += dt * 8;
        if (Math.floor(e.t * 6) !== Math.floor((e.t - dt) * 6)) this.terrain.carveCircle(x, y, 0.8 + k * 2.4, 0.9);
        for (let i = 0; i < 3; i++) { const a = Math.random() * 6.28, r = 3 + Math.random() * 4; this.particles.fire.spawn({ x: x + Math.cos(a) * r, y: y + Math.sin(a) * r, z: 0.6, vx: -Math.cos(a) * r * 1.5, vy: -Math.sin(a) * r * 1.5, vz: 0, max: 0.6, size: 0.25, grow: -0.3, r: 1.6, g: 0.4, b: 2.5, a: 1, drag: 0, grav: 0, rot: 0, vr: 0 }); }
        for (const f of this.fighters) {
          if (!f.alive) continue;
          const dx = x - f.cx, dy = y - f.cy, d = Math.hypot(dx, dy);
          if (d > 10) continue;
          const pull = (1 - d / 10) * 40 * dt;
          f.vx += (dx / (d || 1)) * pull; f.vy += (dy / (d || 1)) * pull + GRAVITY * 0.5 * dt * (1 - d / 10);
          if (f.state === 'normal' && d < 7) { f.state = 'tumble'; f.stateT = 0; }
          if (d < 2.5) { const h = (hurt.get(f) ?? 0) + dt; hurt.set(f, h); if (h > 0.4) { hurt.set(f, 0); this.damage(f, { amount: 7, source: owner, kind: 'other' }); } }
        }
      }, end: () => { this.scene.remove(obj); this.explode(x, y, 2.2, 15, owner, { knock: 1.6 }); } });
  }

  addPad(x: number, y: number) {
    const pad = { x, y, power: 24, anchor: [x, y - 0.2] as [number, number], alive: true, cooldown: 0 };
    this.map.pads.push(pad); this.addPadVisual(pad);
    audio.play('build');
  }
  private addPadVisual(pad: any) { const o = makeFx('pad'); o.position.set(pad.x, pad.y, -0.2); this.scene.add(o); this.padObjs.push({ pad, obj: o }); }
  addTempWall(x0: number, y0: number, x1: number, y1: number) {
    this.terrain.addRect(x0, y0, x1, y1, Mat.Concrete, 8);
    this.tempWalls.push({ x0, y0, x1, y1, turns: this.teams.length * 3 });
    this.particles.puff((x0 + x1) / 2, y0, 12, { size: 0.7, color: [0.7, 0.68, 0.62] });
    audio.play('build');
  }
  private removeWall(w: TempWall) {
    const t = this.terrain;
    const cx0 = Math.floor(w.x0 / CELL), cx1 = Math.ceil(w.x1 / CELL), cy0 = Math.floor(w.y0 / CELL), cy1 = Math.ceil(w.y1 / CELL);
    for (let cy = cy0; cy < cy1; cy++) for (let cx = cx0; cx < cx1; cx++) if (t.inside(cx, cy)) { const i = t.idx(cx, cy); if (t.mat[i] === Mat.Concrete && t.tint[i] === 8) t.mat[i] = 0; }
    t.markDirty(cx0, cy0, cx1, cy1);
    this.particles.puff((w.x0 + w.x1) / 2, (w.y0 + w.y1) / 2, 14, { size: 0.8, color: [0.7, 0.68, 0.62] });
  }

  private dropCrate() {
    const spot = this.map.crates.length && this.rng.chance(0.5) ? this.map.crates[this.rng.int(0, this.map.crates.length - 1)] : null;
    const x = spot ? spot.x : this.rng.range(20, WORLD_W - 20);
    if (spot && this.terrain.boxSolid(spot.x - 0.5, spot.y + 0.05, spot.x + 0.5, spot.y + 1)) return;
    const kind = this.rng.chance(0.45) ? 'health' : 'item';
    const obj = makeFx(kind === 'health' ? 'healthCrate' : 'crate');
    const chute = makeFx('chute');
    const y0 = spot && spot.y < 70 && this.rng.chance(0.5) ? spot.y + 0.05 : 92;
    const c: Crate = { x, y: y0, vy: 0, kind, obj, chute, landed: y0 < 90, dead: false };
    obj.position.set(x, c.y, -0.4); chute.position.set(x, c.y, -0.4); chute.visible = !c.landed;
    this.scene.add(obj, chute);
    this.crates.push(c);
    this.events.toast(kind === 'health' ? 'Sağlık kutusu düştü!' : 'Ekipman kutusu düştü!');
  }
  private updateCrates(dt: number) {
    for (const c of this.crates) {
      if (c.dead) continue;
      if (!this.terrain.boxSolid(c.x - 0.45, c.y - 0.05, c.x + 0.45, c.y)) {
        c.landed = false;
        c.vy = Math.max(c.vy - GRAVITY * dt, c.chute.visible ? -3 : -30);
        c.y += c.vy * dt;
        if (this.terrain.boxSolid(c.x - 0.45, c.y, c.x + 0.45, c.y + 0.9)) { c.y = (Math.floor(c.y / CELL) + 1) * CELL; c.vy = 0; c.landed = true; c.chute.visible = false; }
        c.x += this.wind * 0.08 * dt * (c.chute.visible ? 1 : 0);
      } else { c.vy = 0; c.landed = true; c.chute.visible = false; }
      c.obj.position.set(c.x, c.y, -0.4); c.chute.position.set(c.x, c.y, -0.4);
      if (c.y < this.waterLevel - 0.6) { c.dead = true; this.scene.remove(c.obj, c.chute); continue; }
      for (const f of this.fighters) {
        if (!f.alive || Math.abs(f.x - c.x) > 0.9 || f.y > c.y + 1 || f.y + f.h < c.y) continue;
        c.dead = true; this.scene.remove(c.obj, c.chute);
        audio.play('pickup');
        if (c.kind === 'health') this.heal(f, 25);
        else {
          // legendary abilities only come from crates, and rarely (8%)
          const legend = this.rng.chance(this.config.rules === 'chaos' ? 0.3 : 0.08);
          const pool = PLAYABLE_ITEMS.filter((i) => isFinite(i.ammo) && i.key !== 'chute' && (legend ? i.cat === 'legend' : i.cat !== 'legend'));
          const it = pool[this.rng.int(0, pool.length - 1)];
          if (legend) this.events.banner('EFSANEVİ!', it.name, '#f0c040');
          const team = this.teams[f.team];
          team.ammo.set(it.key, (team.ammo.get(it.key) ?? 0) + 1);
          this.events.damage(f.x, f.y + f.h + 0.8, 0, `+1 ${it.name}`, '#ffe060');
        }
        break;
      }
    }
  }

  private placeTomb(f: Fighter) {
    if (f.state === 'drowned') { this.scene.remove(f.model.root); return; }
    this.scene.remove(f.model.root);
    const t = makeFx('tombstone'); tintTomb(t, this.config.teams[f.team]?.tomb ?? 0); t.position.set(f.x, f.y, -0.3); this.scene.add(t); this.tombs.push(t);
    (t as any)._f = f;
  }

  // ======================================================================= input from UI
  setInput(c: Controls) { this.input = c; }
  pressAction() {
    if (this.fwd('press', [this.aimAngle])) return;
    if (!this.canAct()) {
      if (this.phase === 'retreat' || this.phase === 'turn') { if ((this as any)._detonatable && !(this as any)._detonatable.dead) this.detonate(); }
      return;
    }
    const it = this.selected;
    if (it.mode === 'aimPower') { if (!this.actionUsed && this.ammoOf(it.key) > 0) { this.charging = true; this.power = 0; } }
    else this.useItem();
  }
  releaseAction() {
    if (this.fwd('release', [this.aimAngle])) return;
    if (this.charging) { this.charging = false; if (this.canAct()) this.useItem(); }
  }
  aimBy(d: number) { this.aimAngle = clamp(this.aimAngle + d, -Math.PI / 2 + 0.05, Math.PI / 2 - 0.05); this.aimTouched = this.time; this.fwd('aim', [this.aimAngle, this.active?.facing ?? 0]); }
  /** Client: time the local player last moved the aim (snapshots don't override it for a moment). */
  aimTouched = -10;
  /** Point aim toward a world position (touch-drag / mouse). */
  aimAt(wx: number, wy: number) {
    const f = this.active; if (!f) return;
    const dx = wx - f.x, dy = wy - (f.y + 1.0);
    if (Math.abs(dx) > 0.15) f.facing = dx > 0 ? 1 : -1;
    this.aimAngle = clamp(Math.atan2(dy, Math.abs(dx)), -Math.PI / 2 + 0.05, Math.PI / 2 - 0.05);
    this.aimTouched = this.time;
    this.fwd('aim', [this.aimAngle, f.facing]);
  }
  setTarget(wx: number, wy: number) { if (this.fwd('target', [wx, wy])) { this.target = [wx, wy]; audio.play('click'); return; } this.target = [wx, wy]; audio.play('click'); }
  toggleJet() { if (this.fwd('jet')) return; if (this.canAct() || (this.phase === 'retreat' && this.controlsTeam(this.activeTeam))) this.useItem('jetpack'); }

  // ======================================================================= main update
  update(realDt: number) {
    if (this.paused) return;
    if (this.role === 'client') { this.timeScale = this.slowT > 0 ? 0.35 : 1; this.slowT -= realDt; this.time += Math.min(0.1, realDt); this.input.jump = false; this.input.flip = false; return; }
    if (this.slowT > 0) { this.slowT -= realDt; this.timeScale = 0.35; } else this.timeScale = 1;
    this.accum += Math.min(0.1, realDt) * this.timeScale;
    let steps = 0;
    while (this.accum >= FIXED_DT && steps < 5) { this.step(FIXED_DT); this.accum -= FIXED_DT; steps++; }
    if (steps >= 5) this.accum = 0;
  }

  /** Dev mode: run the match clock faster (matches spec: speed-up for testing). */
  setDevScale(s: number) { this.devScale = s; }
  jumpToSuddenDeath() { this.elapsed = Math.max(this.elapsed, this.config.matchTime); }

  private step(dt: number) {
    this.time += dt;
    // ---------------- clocks (independent from turns)
    if (this.phase !== 'over') {
      this.elapsed += dt * this.devScale;
      if (!this.suddenDeath && this.elapsed >= this.config.matchTime) {
        this.suddenDeath = true;
        audio.play('siren'); audio.setMusic('tense'); audio.setSuddenDeathAmbience(true);
        this.world.water.setTense(1);
        this.events.suddenDeath();
        for (const f of this.fighters) if (f.alive && this.rng.chance(0.4)) { this.say(f, 'water', true); break; }
      }
      if (this.suddenDeath) this.waterLevel = this.waterAt(this.elapsed - this.config.matchTime);
      this.world.water.level = this.waterLevel;
    }
    // ---------------- phase machine
    this.phaseT += dt;
    const f = this.active;
    const bot = this.teams[this.activeTeam]?.bot;
    let ctrl: Controls = NO_INPUT;
    switch (this.phase) {
      case 'intro':
        if (this.phaseT > 1.1) { this.phase = 'turn'; this.phaseT = 0; }
        break;
      case 'turn':
        this.turnLeft -= dt;
        if (this.turnLeft <= 0) { this.events.toast('Süre doldu!'); this.endTurnNow(); break; }
        ctrl = bot ? bot.update(dt) : this.inputOf(this.activeTeam);
        if (this.charging) { this.power = Math.min(1, this.power + dt / 1.5); if (this.power >= 1) this.releaseAction(); }
        break;
      case 'retreat':
        this.retreatLeft -= dt;
        ctrl = bot ? bot.update(dt) : this.inputOf(this.activeTeam);
        if (this.retreatLeft <= 0) this.endTurnNow();
        break;
      case 'resolve': {
        const busy = this.projectiles.length > 0 || this.effects.some((e) => e.blocking) || this.fighters.some((x) => x.alive && (x.busy || (!x.onGround && x.state !== 'climb' && x.state !== 'hang' && x.state !== 'rope' && Math.abs(x.vy) > 0.5)));
        if ((!busy && this.phaseT > 0.8) || this.phaseT > 9) this.finishTurn();
        break;
      }
      case 'over': break;
    }
    if (f && f.alive && (this.phase === 'turn' || this.phase === 'retreat')) {
      if (f.jetOn && ctrl.jet && f.fuel > 0) audio.jetpack(true, 1); else audio.jetpack(false);
      f.aiming = this.phase === 'turn' && !this.actionUsed && ['aimPower', 'aim', 'melee'].includes(this.selected.mode);
      f.model.aimAngle = this.aimAngle;
      if (this.phase === 'turn' && (ctrl.mx !== 0) && !this.charging) { /* facing handled by fighter */ }
    } else if (f && !f.alive && (this.phase === 'turn' || this.phase === 'retreat')) this.endTurnNow();

    // ---------------- simulation
    const ctxDt = dt;
    for (const p of this.map.platforms) this.updatePlatform(p, ctxDt);
    for (const x of this.fighters) {
      const isActive = x === f && (this.phase === 'turn' || this.phase === 'retreat');
      const c = isActive ? (this.charging ? { ...ctrl, mx: 0, jump: false, flip: false } : ctrl) : NO_INPUT;
      x.update(ctxDt, c, this);
    }
    this.pushApart();
    this.updateProjectiles(ctxDt);
    if (this.portals.length) updatePortals(this, ctxDt);
    for (const e of this.effects) { e.t += ctxDt; e.update(e, ctxDt); }
    for (let i = this.effects.length - 1; i >= 0; i--) { const e = this.effects[i]; if (e.t >= e.dur) { e.end?.(e); this.effects.splice(i, 1); } }
    this.updateCrates(ctxDt);
    // tombs follow terrain (fall when ground is removed)
    for (const t of this.tombs) { const gy = this.terrain.groundBelow(t.position.x, t.position.y + 0.3, 100); if (isFinite(gy) && gy < t.position.y - 0.01) t.position.y = Math.max(gy, t.position.y - 15 * dt); if (t.position.y < this.waterLevel - 1) t.visible = false; }
    // last team standing check (water can eliminate anyone at any time)
    if (this.phase !== 'over' && this.phase !== 'resolve' && this.aliveTeams().length <= 1) this.endTurnNow();
    this.input.jump = false; this.input.flip = false;
    for (const c of this.netInputs.values()) { c.jump = false; c.flip = false; }
  }
  private inputOf(team: number): Controls {
    const n = this.netInputs.get(team);
    if (n) return n;
    return this.controlsTeam(team) ? this.input : NO_INPUT;
  }

  private waterAt(t: number): number {
    const scale = 300 / Math.max(10, this.config.waterTime);
    const tt = t * scale;
    const keys = this.map.waterKeys;
    if (tt >= keys[keys.length - 1][0]) return WATER_MAX;
    for (let i = 1; i < keys.length; i++) {
      if (tt <= keys[i][0]) { const [t0, v0] = keys[i - 1], [t1, v1] = keys[i]; return lerp(v0, v1, (tt - t0) / (t1 - t0)); }
    }
    return WATER_MAX;
  }

  private updatePlatform(p: MovingPlatform, dt: number) {
    p.phase = (p.phase + dt / p.period) % 1;
    const k = 0.5 - 0.5 * Math.cos(p.phase * Math.PI * 2);
    const nx = lerp(p.ax, p.bx, k), ny = lerp(p.ay, p.by, k);
    if (p.x === 0 && p.y === 0) { p.x = nx; p.y = ny; }
    p.vx = (nx - p.x) / dt; p.vy = (ny - p.y) / dt;
    p.x = nx; p.y = ny;
    const o = this.platObjs.find((q) => q.p === p);
    if (o) {
      o.obj.position.set(p.x, p.y, -0.3);
      const cable = o.obj.getObjectByName('cable');
      if (cable) { const top = 84; cable.scale.y = top - p.y; cable.position.y = (top - p.y) / 2; }
    }
  }

  private pushApart() {
    const fs = this.fighters;
    for (let i = 0; i < fs.length; i++) for (let j = i + 1; j < fs.length; j++) {
      const a = fs[i], b = fs[j];
      if (!a.alive || !b.alive) continue;
      const dx = b.x - a.x, dy = (b.y + b.h / 2) - (a.y + a.h / 2);
      if (Math.abs(dx) < 0.62 && Math.abs(dy) < 1.4) {
        const push = (0.62 - Math.abs(dx)) * 0.5 * (dx >= 0 ? 1 : -1);
        a.moveX(this, -push); b.moveX(this, push);
        // momentum transfer: fast-moving bodies shove others (chain reactions)
        const rel = a.vx - b.vx;
        if (Math.abs(rel) > 6) { const t = rel * 0.45; b.vx += t; a.vx -= t; if (Math.abs(t) > 4) { b.knock(0, 2); this.damage(b, { amount: Math.round(Math.abs(t)), kind: 'other', source: a }); } }
      }
    }
  }

  private updateProjectiles(dt: number) {
    const G = GRAVITY * this.gravityMul;
    for (const p of this.projectiles) {
      if (p.dead) continue;
      p.age += dt;
      if (p.age < 0) { p.obj.visible = false; continue; }
      p.obj.visible = true;
      if (p.fuse >= 0 && p.age >= p.fuse) { this.detonateProj(p); continue; }
      if (p.onTick && p.onTick(p, dt)) { if (p.fuse >= 0 && p.age >= p.fuse) this.detonateProj(p); continue; }
      p.vy -= G * p.gravK * dt; p.vx += this.wind * p.windK * dt;
      const sp = Math.hypot(p.vx, p.vy);
      const steps = Math.max(1, Math.ceil((sp * dt) / 0.12));
      for (let s = 0; s < steps && !p.dead; s++) {
        const nx = p.x + (p.vx * dt) / steps, ny = p.y + (p.vy * dt) / steps;
        if (this.terrain.circleSolid(nx, ny, p.r)) {
          if (p.bounce > 0) {
            const [nnx, nny] = this.terrain.normalAt(nx, ny);
            const d = p.vx * nnx + p.vy * nny;
            if (d < 0) { p.vx -= (1 + p.bounce) * d * nnx; p.vy -= (1 + p.bounce) * d * nny; p.vx *= 0.92; if (Math.abs(d) > 2) audio.play('bounce', Math.min(1, Math.abs(d) / 12)); }
            if (this.terrain.circleSolid(p.x, p.y, p.r)) p.y += 0.1;
            break;
          } else { p.x = nx; p.y = ny; this.detonateProj(p); break; }
        }
        p.x = nx; p.y = ny;
        if (p.hitFighters) {
          for (const f of this.fighters) {
            if (!f.alive || (f === p.owner && p.age < 0.35)) continue;
            if (Math.abs(f.x - p.x) < 0.45 + p.r && p.y > f.y - p.r && p.y < f.y + f.h + p.r) {
              if (f.reflect > 0 && p.owner !== f) {
                // Yansıtıcı Kalkan: send it back
                f.reflect = 0; p.vx = -p.vx * 0.95; p.vy = Math.abs(p.vy) * 0.5 + 3; p.owner = f; p.age = 0; p.x += Math.sign(p.vx) * 0.8;
                this.particles.sparks(p.x, p.y, 24, { color: [3, 2.2, 0.6], speed: 7 }); audio.play('bounce', 1); this.events.damage(f.x, f.y + f.h + 0.6, 0, 'YANSIDI!', '#ffd060');
                break;
              }
              this.detonateProj(p); break;
            }
          }
        }
      }
      if (p.dead) continue;
      if (p.y < this.waterLevel) { this.particles.splash(p.x, this.waterLevel, 14, 0.7); audio.play('splash', 0.5); this.removeProj(p); continue; }
      if (p.y < -10 || p.x < -60 || p.x > WORLD_W + 60) { this.removeProj(p); continue; }
      p.obj.position.set(p.x, p.y, 0);
      if (p.spin) p.obj.rotation.z -= p.spin * dt * Math.sign(p.vx || 1);
      if (p.trail === 'energy') { this.particles.glow(p.x, p.y, 0.7, [0.4, 1.6, 2.0], 0.25, 0); }
      if (p.trail === 'fire') { this.particles.flame(p.x, p.y, -p.vx * 0.1, -p.vy * 0.1, 0.9); if (Math.random() < 0.5) this.particles.puff(p.x, p.y, 1, { size: 0.6, color: [0.3, 0.25, 0.25], speed: 0.5 }); }
      if (p.trail === 'cash' && Math.random() < 0.3) this.particles.puff(p.x, p.y, 1, { size: 0.2, color: [0.3, 0.75, 0.35], speed: 1, grav: 0.3, life: 1 });
    }
    for (let i = this.projectiles.length - 1; i >= 0; i--) if (this.projectiles[i].dead) this.projectiles.splice(i, 1);
  }
  private detonateProj(p: Projectile) { if (p.dead) return; p.dead = true; this.scene.remove(p.obj); p.onExplode(p); }
  private removeProj(p: Projectile) { p.dead = true; this.scene.remove(p.obj); }

  private finishTurn() {
    // winner check
    const alive = this.aliveTeams();
    if (alive.length <= 1) {
      let r: GameResult;
      if (alive.length === 1) r = { winner: alive[0].index, draw: false, reason: 'Son hayatta kalan aile' };
      else {
        // everyone eliminated at once: compare HP before this turn
        const best = Math.max(...this.teams.map((t) => t.hpSnapshot));
        const top = this.teams.filter((t) => t.hpSnapshot === best);
        r = top.length === 1 ? { winner: top[0].index, draw: false, reason: 'Aynı anda elendiler — önceki toplam can üstünlüğü' } : { winner: null, draw: true, reason: 'Aynı anda elendiler, canlar eşit' };
      }
      this.gameOver(r);
      return;
    }
    this.startTurn();
  }

  private gameOver(r: GameResult) {
    this.phase = 'over'; this.result = r;
    audio.jetpack(false);
    for (const f of this.fighters) {
      if (!f.alive) continue;
      f.state = r.winner === f.team ? 'victory' : 'defeat';
      f.jetOn = false; f.rope = null; f.chute = false;
    }
    const winTeam = r.winner !== null ? this.teams[r.winner] : null;
    const human = this.teams.filter((t) => !t.bot);
    const humanWon = winTeam ? !winTeam.bot : false;
    audio.setSuddenDeathAmbience(false);
    audio.setMusic(human.length === 1 ? (humanWon ? 'victory' : 'defeat') : 'victory');
    if (winTeam) { const s = winTeam.fighters.find((f) => f.alive); if (s) { this.say(s, 'win', true); this.active = s; } }
    this.events.over(r);
  }

  // ======================================================================= per-frame visuals
  /** Online client: camera point the host is following. */
  netCam: number[] | null = null;
  /** Where the camera should look: the active fighter, a flying projectile or a running effect. */
  focusPoint(): [number, number] {
    const f = this.active;
    if (this.role === 'client' && this.netCam) {
      const proj = this.projectiles.find((p) => !p.dead);
      if (proj) return [proj.obj.position.x, proj.obj.position.y];
      if (f && (this.phase === 'turn' || this.phase === 'retreat' || this.phase === 'intro')) return [f.x, f.y + 1];
      return [this.netCam[0], this.netCam[1]];
    }
    let fx = f ? f.x : WORLD_W / 2, fy = f ? f.y + 1 : 30;
    const proj = this.projectiles.find((p) => !p.dead && p.age >= 0);
    const eff = this.effects.find((e) => e.focus);
    if (proj) { fx = proj.x; fy = proj.y; }
    else if (eff && eff.focus) [fx, fy] = eff.focus();
    else if (this.phase === 'resolve') {
      const mover = this.fighters.find((x) => x.alive && (x.busy || Math.abs(x.vy) > 4));
      if (mover) { fx = mover.x; fy = mover.y + 1; }
    }
    return [fx, fy];
  }

  frame(dt: number) {
    const f = this.active;
    const [fx, fy] = this.focusPoint();
    this.rig.follow(fx, fy);
    this.rig.update(dt);
    const [hw, hh] = this.rig.halfExtents();
    this.lights.follow(this.rig.x, this.rig.y, hw, hh);
    const fog = this.scene.fog as THREE.Fog; fog.near = this.rig.dist + 60; fog.far = this.rig.dist + 900;
    this.world.update(dt * this.timeScale, this.rig.cam, this.rig.x, this.rig.y);
    this.particles.update(dt * this.timeScale);
    for (const x of this.fighters) if (x.model.root.parent) x.syncModel(dt * this.timeScale, this.time);
    // rope visual
    if (f && f.rope && f.state === 'rope') {
      const ax = f.rope.ax, ay = f.rope.ay, bx = f.x, by = f.y + 1.0;
      const len = Math.hypot(bx - ax, by - ay);
      this.ropeLine.visible = true; this.ropeLine.scale.set(1, len, 1);
      this.ropeLine.position.set((ax + bx) / 2, (ay + by) / 2, 0.1);
      this.ropeLine.rotation.z = Math.atan2(by - ay, bx - ax) - Math.PI / 2;
    } else this.ropeLine.visible = false;
    // aiming helpers
    const human = !this.isBotTurn() && this.controlsTeam(this.activeTeam);
    const showAim = !!f && f.alive && this.phase === 'turn' && !this.actionUsed && (this.selected.mode === 'aimPower' || this.selected.mode === 'aim' || this.selected.mode === 'melee');
    const showAimBot = !!f && f.alive && this.phase === 'turn' && this.isBotTurn() && this.teams[this.activeTeam].bot!.aiming;
    if ((showAim && human) || showAimBot) {
      const ang = this.aimAngle;
      const dx = Math.cos(ang) * f!.facing, dy = Math.sin(ang);
      this.aimArrow.visible = true;
      this.aimArrow.position.set(f!.x + dx * 2.2, f!.y + 1.0 + dy * 2.2, 0.4);
      this.aimArrow.rotation.z = Math.atan2(dy, dx) - Math.PI / 2;
      const b = this.selected.ballistic;
      if (b && human) {
        const pts: number[] = [];
        const sp = b.speed * Math.max(0.15, this.charging ? this.power : 0.55);
        simulateShot(this, f!.x + dx * 0.9, f!.y + 1.0 + dy * 0.9, dx * sp, dy * sp, b, this.wind, 1.1, 1 / 60, f, pts);
        this.traj.set(pts);
      } else this.traj.set([]);
    } else { this.aimArrow.visible = false; this.traj.set([]); }
    // target marker
    if (this.target && this.phase === 'turn' && this.selected.mode === 'target') {
      this.targetMarker.visible = true;
      this.targetMarker.position.set(this.target[0], this.target[1], 1.8);
      this.targetMarker.rotation.z += dt * 2;
    } else this.targetMarker.visible = false;
  }

  dispose() {
    audio.jetpack(false);
    this.world.dispose();
    for (const f of this.fighters) f.model.dispose();
    this.scene.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh) { m.geometry?.dispose(); } });
  }
}
