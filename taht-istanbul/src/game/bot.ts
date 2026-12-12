import { CELL, WORLD_W, WORLD_H } from '../core/constants';
import { RNG, clamp } from '../core/rng';
import type { Game, Team } from './game';
import type { Fighter } from './fighter';
import { Controls, NO_INPUT } from './types';
import { ITEM, simulateShot } from './items';

interface Plan {
  kind: 'shot' | 'melee' | 'target' | 'self' | 'none';
  item: string; angle: number; power: number; tx: number; ty: number; score: number; facing: number;
}
type Stage = 'think' | 'move' | 'aim' | 'charge' | 'retreat' | 'done';

const DIFF = [
  { samplesA: 9, samplesP: 5, noiseA: 0.14, noiseP: 0.14, spots: 2, items: 0.15, think: 1.4 },
  { samplesA: 14, samplesP: 7, noiseA: 0.06, noiseP: 0.07, spots: 5, items: 0.45, think: 1.0 },
  { samplesA: 20, samplesP: 9, noiseA: 0.025, noiseP: 0.03, spots: 8, items: 0.8, think: 0.8 },
  { samplesA: 28, samplesP: 12, noiseA: 0.004, noiseP: 0.008, spots: 12, items: 1, think: 0.6 },
];

/**
 * Bot brain: analyses the map (A* over free space for jetpack flight), escapes
 * rising water, evaluates shots with the real ballistic simulation (incl. wind,
 * team-mates and self-damage), uses items/shields/heals, collects crates, and
 * retreats after acting without throwing itself into the void.
 */
export class Bot {
  private f!: Fighter;
  private stage: Stage = 'done';
  private t = 0;
  private plan: Plan | null = null;
  private path: [number, number][] = [];
  private wp = 0;
  private moveT = 0;
  private rng = new RNG(Math.random() * 1e9);
  aiming = false;
  private retreatDir = 0;
  private stuckT = 0; private lastX = 0; private lastY = 0;
  private replanned = false;
  private readonly d: typeof DIFF[number];

  constructor(private g: Game, private team: Team, difficulty: number) { this.d = DIFF[clamp(difficulty, 0, 3)]; }

  startTurn(f: Fighter) { this.f = f; this.stage = 'think'; this.t = 0; this.plan = null; this.path = []; this.wp = 0; this.aiming = false; this.replanned = false; }

  update(dt: number): Controls {
    const g = this.g, f = this.f;
    if (!f || !f.alive) return NO_INPUT;
    this.t += dt;
    const c: Controls = { mx: 0, my: 0, run: false, jump: false, flip: false, jet: false };
    switch (this.stage) {
      case 'think': {
        if (this.t < this.d.think) return c;
        if (f.state === 'climb' || f.state === 'hang' || f.state === 'rope') { c.my = 1; return c; }
        this.decide();
        this.t = 0;
        return c;
      }
      case 'move': return this.followPath(dt, c);
      case 'aim': {
        const p = this.plan!;
        this.aiming = p.kind === 'shot' || p.kind === 'melee';
        if (f.facing !== p.facing) c.mx = p.facing * 0.2; // turn around in place
        const k = Math.min(1, this.t / 0.7);
        g.aimAngle += (p.angle - g.aimAngle) * Math.min(1, dt * 6);
        if (p.kind === 'target') g.target = [p.tx, p.ty];
        if (k >= 1 && f.onGround !== undefined) {
          if (p.kind === 'shot') { g.selected = ITEM(p.item); g.charging = false; g.power = 0; this.stage = 'charge'; this.t = 0; }
          else {
            g.selected = ITEM(p.item);
            const ok = g.useItem(p.item, { angle: p.angle, power: p.power, tx: p.tx, ty: p.ty });
            if (!ok) g.useItem('energy', { angle: 0.6, power: 0.6 });
            this.afterAction();
          }
        }
        return c;
      }
      case 'charge': {
        const p = this.plan!;
        g.power = Math.min(1, this.t / 1.5);
        g.charging = false;
        if (g.power >= p.power - 0.005) {
          g.useItem(p.item, { angle: p.angle, power: p.power });
          this.afterAction();
        }
        return c;
      }
      case 'retreat': {
        if (g.phase !== 'retreat') { this.stage = 'done'; return c; }
        if (this.retreatDir !== 0 && f.onGround && this.safeStep(this.retreatDir)) c.mx = this.retreatDir;
        return c;
      }
      default: return c;
    }
  }

  private afterAction() {
    this.aiming = false;
    this.stage = 'retreat'; this.t = 0;
    const p = this.plan!;
    this.retreatDir = p.kind === 'self' ? 0 : -Math.sign(p.tx - this.f.x || this.f.facing);
  }

  /** Would walking one step in dir keep us on safe ground? */
  private safeStep(dir: number) {
    const f = this.f, t = this.g.terrain;
    const nx = f.x + dir * 1.2;
    if (t.boxSolid(nx - 0.35, f.y + 0.6, nx + 0.35, f.y + 1.5)) return false;
    const gy = t.groundBelow(nx, f.y + 0.5, 4);
    return isFinite(gy) && gy > this.g.waterLevel + 3;
  }

  private enemies() { return this.g.fighters.filter((x) => x.alive && x.team !== this.f.team && x.invisible <= 0); }

  // ------------------------------------------------------------------ decision
  private decide() {
    const g = this.g, f = this.f;
    // 1) escape the rising water
    const waterDanger = g.suddenDeath && f.y < g.waterLevel + 9;
    if (waterDanger) {
      const spot = this.findSpot((s) => s.y > g.waterLevel + 14, (s) => -Math.abs(s.x - f.x) * 0.5 + s.y);
      if (spot && this.planPath(spot.x, spot.y)) { this.stage = 'move'; return; }
    }
    // 2) heal / shield when hurt
    if (f.hp < 35 && g.ammoOf('heal') > 0 && this.rng.chance(this.d.items)) { this.plan = { kind: 'self', item: 'heal', angle: 0, power: 0, tx: f.x, ty: f.y, score: 1, facing: f.facing }; this.stage = 'aim'; this.t = 0; return; }
    if (f.hp < 30 && g.ammoOf('tea') > 0 && this.team.fighters.filter((x) => x.alive).length >= 2 && this.rng.chance(this.d.items)) { this.plan = { kind: 'self', item: 'tea', angle: 0, power: 0, tx: f.x, ty: f.y, score: 1, facing: f.facing }; this.stage = 'aim'; this.t = 0; return; }
    // 3) best attack from here
    const here = this.bestAttack(f.x, f.y, true);
    if (here.score >= 18 || this.replanned) {
      if (here.score < 6 && f.hp < 60 && g.ammoOf('shield') > 0 && f.shield <= 0) { this.plan = { kind: 'self', item: 'shield', angle: 0, power: 0, tx: f.x, ty: f.y, score: 1, facing: f.facing }; }
      else this.plan = here.score > 0 ? here : this.fallbackShot();
      this.stage = 'aim'; this.t = 0;
      return;
    }
    // 4) reposition: crates or better firing spots (bounded by fuel)
    const crate = g.crates.find((c) => !c.dead && c.landed && Math.hypot(c.x - f.x, c.y - f.y) < 20);
    if (crate && this.rng.chance(this.d.items) && this.planPath(crate.x, crate.y)) { this.stage = 'move'; this.replanned = true; return; }
    let best = here, bestSpot: { x: number; y: number } | null = null;
    const cands = g.map.spawns.filter((s) => Math.hypot(s.x - f.x, s.y - f.y) < 26 && s.y > g.waterLevel + (g.suddenDeath ? 12 : 3) && Math.hypot(s.x - f.x, s.y - f.y) > 3);
    for (let i = 0; i < this.d.spots && cands.length; i++) {
      const s = cands.splice(this.rng.int(0, cands.length - 1), 1)[0];
      const a = this.bestAttack(s.x, s.y, false);
      const sc = a.score - Math.hypot(s.x - f.x, s.y - f.y) * 0.2 + (s.y > f.y ? 2 : 0);
      if (sc > best.score + 4) { best = a; bestSpot = s; }
    }
    if (bestSpot && this.planPath(bestSpot.x, bestSpot.y)) { this.stage = 'move'; this.replanned = true; return; }
    this.plan = here.score > 0 ? here : this.fallbackShot();
    this.stage = 'aim'; this.t = 0;
  }

  private fallbackShot(): Plan {
    // lob roughly toward nearest enemy
    const e = this.enemies().sort((a, b) => Math.abs(a.x - this.f.x) - Math.abs(b.x - this.f.x))[0];
    const facing = e ? Math.sign(e.x - this.f.x) || 1 : this.f.facing;
    return { kind: 'shot', item: 'energy', angle: 0.75, power: 0.7, tx: e?.x ?? this.f.x, ty: e?.y ?? this.f.y, score: 0, facing };
  }

  private findSpot(filter: (s: { x: number; y: number }) => boolean, score: (s: { x: number; y: number }) => number) {
    let best: { x: number; y: number } | null = null, bs = -Infinity;
    for (const s of this.g.map.spawns) {
      if (!filter(s)) continue;
      if (Math.hypot(s.x - this.f.x, s.y - this.f.y) > 34) continue;
      if (this.g.terrain.boxSolid(s.x - 0.4, s.y + 0.05, s.x + 0.4, s.y + 1.6)) continue;
      const v = score(s);
      if (v > bs) { bs = v; best = s; }
    }
    return best;
  }

  /** Estimated value of an explosion at (x,y). */
  private scoreBlast(x: number, y: number, r: number, dmg: number, selfX: number, selfY: number) {
    let s = 0;
    const R = r * 1.65;
    for (const o of this.g.fighters) {
      if (!o.alive) continue;
      const ox = o === this.f ? selfX : o.x, oy = o === this.f ? selfY : o.y;
      const d = Math.hypot(ox - x, oy + 0.8 - y);
      if (d > R) continue;
      const k = 1 - d / R;
      let v = dmg * (0.35 + 0.65 * k);
      if (o.team !== this.f.team) {
        if (o.invisible > 0) continue;
        if (o.shield > 0) v *= 0.3;
        if (v >= o.hp) v += 40; // kill bonus
        // pushing toward water / map edge bonus
        if (oy < this.g.waterLevel + 6 || ox < 12 || ox > WORLD_W - 12) v += 10 * k;
        s += v;
      } else s -= v * (o === this.f ? 2.5 : 1.6);
    }
    return s;
  }

  private bestAttack(x: number, y: number, full: boolean): Plan {
    const g = this.g;
    let best: Plan = { kind: 'none', item: 'energy', angle: 0, power: 0, tx: x, ty: y, score: -Infinity, facing: 1 };
    const enemies = this.enemies();
    if (!enemies.length) return { ...best, score: 0 };
    const weapons = ['energy'];
    if (g.ammoOf('ball') > 0) weapons.push('ball');
    if (full && g.ammoOf('money') > 0 && this.rng.chance(this.d.items)) weapons.push('money');
    for (const key of weapons) {
      const it = ITEM(key), b = it.ballistic!;
      for (const facing of [-1, 1]) {
        if (!enemies.some((e) => Math.sign(e.x - x) === facing || Math.abs(e.x - x) < 3)) continue;
        for (let ia = 0; ia < this.d.samplesA; ia++) {
          const ang = -0.9 + (ia / (this.d.samplesA - 1)) * 2.25;
          for (let ip = 0; ip < this.d.samplesP; ip++) {
            const pw = 0.3 + (ip / (this.d.samplesP - 1)) * 0.7;
            const dx = Math.cos(ang) * facing, dy = Math.sin(ang);
            const ox = x + dx * 0.9, oy = y + 1.0 + dy * 0.9;
            if (g.terrain.circleSolid(ox, oy, b.r)) continue;
            const r = simulateShot(g, ox, oy, dx * b.speed * pw, dy * b.speed * pw, b, g.wind, 4, 1 / 30, this.f);
            if (r.hit === 'water' || r.hit === 'out') continue;
            let sc = this.scoreBlast(r.x, r.y, b.blast, b.dmg, x, y);
            if (key === 'money') sc *= 1.25;
            if (key !== 'energy') sc -= 3; // keep limited ammo for good moments
            if (sc > best.score) best = { kind: 'shot', item: key, angle: ang, power: pw, tx: r.x, ty: r.y, score: sc, facing };
          }
        }
      }
    }
    if (full) {
      // melee when adjacent
      for (const e of enemies) {
        if (Math.abs(e.x - x) < 1.7 && Math.abs(e.y - y) < 1.2) {
          const key = g.ammoOf('slap') > 0 ? 'slap' : g.ammoOf('glove') > 0 ? 'glove' : '';
          if (key) {
            const pushOut = e.y < g.waterLevel + 8 || e.x < 15 || e.x > WORLD_W - 15 ? 25 : 0;
            const sc = 25 + pushOut + (e.hp <= 25 ? 40 : 0);
            if (sc > best.score) best = { kind: 'melee', item: key, angle: 0.2, power: 1, tx: e.x, ty: e.y, score: sc, facing: Math.sign(e.x - x) || 1 };
          }
        }
      }
      // airstrikes on exposed enemies
      if (this.rng.chance(this.d.items)) {
        for (const key of ['meteor', 'storm', 'gulls', 'urban']) {
          if (g.ammoOf(key) <= 0) continue;
          for (const e of enemies) {
            const open = g.terrain.raycast(e.x, e.y + e.h + 0.2, 0, 1, 40) < 0;
            if ((key === 'meteor' || key === 'storm') && !open) continue;
            const sc = key === 'urban' ? this.scoreBlast(e.x, e.y + 0.5, 5.5, 20, x, y) * 0.9 : (key === 'gulls' ? 50 : key === 'meteor' ? 55 : 48) * (e.hp < 40 ? 1.3 : 1) - (Math.hypot(e.x - x, e.y - y) < 6 ? 60 : 0);
            if (sc > best.score) best = { kind: 'target', item: key, angle: 0, power: 0, tx: e.x, ty: e.y + 0.6, score: sc, facing: Math.sign(e.x - x) || 1 };
          }
        }
      }
    }
    // human-like imprecision
    if (best.kind === 'shot') {
      best.angle += (this.rng.next() * 2 - 1) * this.d.noiseA;
      best.power = clamp(best.power + (this.rng.next() * 2 - 1) * this.d.noiseP, 0.15, 1);
    }
    return best;
  }

  // ------------------------------------------------------------------ navigation (A* over free space, 1-unit grid)
  private freeCache: Uint8Array | null = null;
  private freeVer = -1;
  private free(i: number, j: number) {
    const W = Math.ceil(WORLD_W), H = Math.ceil(WORLD_H);
    if (i < 1 || j < 1 || i >= W - 1 || j >= H - 1) return false;
    const t = this.g.terrain;
    if (!this.freeCache || this.freeVer !== t.version) { this.freeCache = new Uint8Array(W * H); this.freeVer = t.version; }
    const k = j * W + i;
    let v = this.freeCache[k];
    if (v === 0) { v = t.boxSolid(i + 0.5 - 0.42, j + 0.05, i + 0.5 + 0.42, j + 1.75) ? 2 : 1; this.freeCache[k] = v; }
    return v === 1;
  }

  private planPath(tx: number, ty: number): boolean {
    const f = this.f;
    const si = Math.floor(f.x), sj = Math.max(1, Math.round(f.y));
    const ti = Math.floor(tx), tj = Math.max(1, Math.round(ty));
    const W = Math.ceil(WORLD_W);
    const key = (i: number, j: number) => j * W + i;
    const open: [number, number, number][] = [[si, sj, 0]];
    const gScore = new Map<number, number>([[key(si, sj), 0]]);
    const came = new Map<number, number>();
    let found = false, iter = 0;
    while (open.length && iter++ < 9000) {
      // pop min f (small open lists, linear scan is fine)
      let bi = 0;
      for (let k = 1; k < open.length; k++) if (open[k][2] < open[bi][2]) bi = k;
      const [ci, cj] = open.splice(bi, 1)[0];
      if (Math.abs(ci - ti) <= 1 && Math.abs(cj - tj) <= 1) { came.set(key(ti, tj), key(ci, cj)); found = true; break; }
      const cg = gScore.get(key(ci, cj))!;
      for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]]) {
        const ni = ci + di, nj = cj + dj;
        if (!this.free(ni, nj)) continue;
        if (di && dj && (!this.free(ci + di, cj) || !this.free(ci, cj + dj))) continue;
        if (nj < this.g.waterLevel + 1) continue;
        const ng = cg + (di && dj ? 1.414 : 1);
        const nk = key(ni, nj);
        if (ng < (gScore.get(nk) ?? Infinity)) {
          gScore.set(nk, ng); came.set(nk, key(ci, cj));
          open.push([ni, nj, ng + Math.hypot(ti - ni, tj - nj) * 1.2]);
        }
      }
    }
    if (!found) return false;
    const pts: [number, number][] = [];
    let k = key(ti, tj);
    let guard = 0;
    while (k !== key(si, sj) && guard++ < 2000) { pts.push([(k % W) + 0.5, Math.floor(k / W)]); const p = came.get(k); if (p === undefined) break; k = p; }
    pts.reverse();
    // simplify: keep every 3rd point + last
    this.path = pts.filter((_, i) => i % 3 === 2 || i === pts.length - 1);
    this.path.push([tx, ty]);
    const len = pts.length;
    const needJet = Math.abs(ty - f.y) > 1.2 || len > 12;
    if (needJet && len * 0.16 > f.fuel * 0.95 && !this.g.unlimitedJet) { this.path = []; return false; }
    this.wp = 0; this.moveT = 0; this.stuckT = 0;
    if (needJet && !f.jetOn) this.g.useItem('jetpack');
    return true;
  }

  private followPath(dt: number, c: Controls): Controls {
    const f = this.f, g = this.g;
    this.moveT += dt;
    if (this.wp >= this.path.length || this.moveT > 11 || (g.phase === 'turn' && g.turnLeft < 9)) return this.arrive(c);
    const [px, py] = this.path[this.wp];
    const dx = px - f.x, dy = py - f.y;
    const last = this.wp === this.path.length - 1;
    if (Math.abs(dx) < (last ? 0.4 : 0.9) && Math.abs(dy) < (last ? 0.6 : 1.1)) { this.wp++; return c; }
    if (f.jetOn) {
      c.jet = dy > -0.3 || f.vy < (last ? -2.5 : -5);
      if (f.fuel <= 0) c.jet = false;
      c.mx = Math.abs(dx) > 0.25 ? Math.sign(dx) : 0;
      if (Math.abs(dx) < 1.5 && Math.abs(f.vx) > 2.5) c.mx = -Math.sign(f.vx);
    } else {
      c.mx = Math.sign(dx);
      if (f.onGround && (dy > 0.7 || g.terrain.boxSolid(f.x + Math.sign(dx) * 0.6 - 0.3, f.y + 0.7, f.x + Math.sign(dx) * 0.6 + 0.3, f.y + 1.4))) c.jump = true;
      if (g.terrain.groundBelow(f.x + Math.sign(dx) * 1.0, f.y + 0.3, 3) === -Infinity && f.onGround && !f.jetOn) { g.useItem('jetpack'); }
    }
    // stuck detection
    if (Math.hypot(f.x - this.lastX, f.y - this.lastY) < 0.02) this.stuckT += dt; else this.stuckT = 0;
    this.lastX = f.x; this.lastY = f.y;
    if (this.stuckT > 1.2) { this.wp++; this.stuckT = 0; if (!f.jetOn) c.flip = true; }
    return c;
  }

  private arrive(c: Controls): Controls {
    const f = this.f;
    if (f.jetOn) {
      if (!f.onGround) { c.jet = f.vy < -4 && f.fuel > 0; return c; }
      this.g.useItem('jetpack');
    }
    if (!f.onGround) return c;
    // re-evaluate from the new spot
    this.stage = 'think'; this.t = this.d.think - 0.2; this.replanned = true;
    return c;
  }
}
export const _cellRef = CELL;
