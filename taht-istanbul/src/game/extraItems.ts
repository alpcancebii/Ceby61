import * as THREE from 'three';
import { CELL, GRAVITY, Mat, WORLD_W, SEA_LEVEL } from '../core/constants';
import { audio } from '../audio/audio';
import { makeFx } from './fx';
import { Fighter } from './fighter';
import { charById, FAMILIES, CharDef } from './characters';
import type { Game } from './game';
import type { Projectile } from './projectiles';

/** Behaviour of the items added in phase 3 (strategy, defence extras, legendaries). */

const nearestFighter = (g: Game, x: number, y: number, maxD: number, filter: (f: Fighter) => boolean) => {
  let best: Fighter | null = null, bd = maxD;
  for (const f of g.fighters) { if (!f.alive || !filter(f)) continue; const d = Math.hypot(f.x - x, f.cy - y); if (d < bd) { bd = d; best = f; } }
  return best;
};
const enemyOf = (owner: Fighter) => (f: Fighter) => f.team !== owner.team;

// ------------------------------------------------------------------ stand-ins (decoy / clone / guards)
const GUARD_DEF = (): CharDef => ({ ...charById('vedat'), name: 'Koruma' });
/** Adds a non-playing fighter. Used on the host and (from snapshots) on online clients. */
export function spawnStandIn(g: Game, kind: 'decoy' | 'clone' | 'guard', defId: string, team: number, x: number, y: number, hp: number, costume = 0): Fighter {
  const def = kind === 'guard' ? GUARD_DEF() : kind === 'decoy' ? { ...charById(defId), name: charById(defId).name } : { ...charById(defId), name: charById(defId).name + ' (Klon)' };
  const fam = FAMILIES[team % FAMILIES.length];
  const f = new Fighter(def, team, fam.color, costume);
  f.decoy = kind; f.hp = hp; f.x = x; f.y = y; f.facing = x < WORLD_W / 2 ? 1 : -1;
  f.hpPrev = f.hpNow = hp;
  g.fighters.push(f);
  g.scene.add(f.model.root);
  g.unstickAll();
  return f;
}
export function useDecoy(g: Game, f: Fighter) {
  const side = f.facing;
  const d = spawnStandIn(g, 'decoy', f.def.id, f.team, f.x + side * 1.4, f.y + 0.2, 25, f.costume);
  d.facing = f.facing;
  f.invisible = Math.max(f.invisible, 1);
  g.particles.puff(d.x, d.y + 0.8, 14, { size: 0.6, color: [0.8, 0.75, 0.7] });
  audio.play('teleport', 0.6);
  g.toast('Sahte karakter yerleştirildi — botlar ona saldırır');
}
export function useClone(g: Game, f: Fighter) {
  for (const s of [f.facing, -f.facing]) {
    const x = f.x + s * 1.5;
    if (!g.terrain.boxSolid(x - 0.35, f.y + 0.1, x + 0.35, f.y + 1.6)) {
      spawnStandIn(g, 'clone', f.def.id, f.team, x, f.y + 0.1, 45, f.costume);
      g.particles.sparks(x, f.y + 0.8, 26, { color: [1.2, 2.2, 3], speed: 5 });
      audio.play('teleport');
      return true;
    }
  }
  g.toast('Klon için yer yok'); return false;
}
export function useGuards(g: Game, f: Fighter) {
  let n = 0;
  for (const s of [1, -1]) {
    const x = f.x + s * 1.3;
    if (g.terrain.boxSolid(x - 0.35, f.y + 0.1, x + 0.35, f.y + 1.6)) continue;
    const gd = spawnStandIn(g, 'guard', 'vedat', f.team, x, f.y + 0.1, 40, 1);
    gd.facing = -s as 1 | -1; gd.shield = 2; n++;
  }
  if (!n) { g.toast('Korumalar için yer yok'); return false; }
  audio.play('build', 0.6); g.toast('Korumalar geldi: önüne geçeni karşılarlar');
  return true;
}
/** A clone explodes when it is destroyed. */
export function standInDied(g: Game, f: Fighter) {
  if (f.decoy !== 'clone') return;
  g.addEffect({ t: 0, dur: 0.35, update: () => { /* fuse */ }, end: () => g.explode(f.x, f.y + 0.6, 2.2, 22, null) });
}

// ------------------------------------------------------------------ defence
export function useCocoon(g: Game, f: Fighter) {
  f.cocoon = 1; f.jetOn = false; f.rope = null; f.chute = false; f.vx = 0;
  const cx = f.x, cy = f.y + 0.8;
  g.terrain.addCircle(cx, cy, 1.55, Mat.Ice);
  // hollow it out around the fighter
  const t = g.terrain;
  const r = 1.05, x0 = Math.floor((cx - r) / CELL), x1 = Math.ceil((cx + r) / CELL), y0 = Math.floor((cy - r) / CELL), y1 = Math.ceil((cy + r) / CELL);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (t.inside(x, y) && ((x + 0.5) * CELL - cx) ** 2 + ((y + 0.5) * CELL - cy) ** 2 <= r * r) { const i = t.idx(x, y); if (t.mat[i] === Mat.Ice) t.mat[i] = 0; }
  t.markDirty(x0, y0, x1, y1);
  g.particles.sparks(cx, cy, 40, { color: [1.5, 2.5, 3], speed: 5 });
  audio.play('freeze');
}
export function meltCocoon(g: Game, f: Fighter) {
  const t = g.terrain, cx = f.x, cy = f.y + 0.8, r = 1.7;
  const x0 = Math.floor((cx - r) / CELL), x1 = Math.ceil((cx + r) / CELL), y0 = Math.floor((cy - r) / CELL), y1 = Math.ceil((cy + r) / CELL);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (t.inside(x, y)) { const i = t.idx(x, y); if (t.mat[i] === Mat.Ice && ((x + 0.5) * CELL - cx) ** 2 + ((y + 0.5) * CELL - cy) ** 2 <= r * r) t.mat[i] = 0; }
  t.markDirty(x0, y0, x1, y1);
  g.particles.puff(cx, cy, 12, { color: [0.8, 0.95, 1], size: 0.5 });
}

// ------------------------------------------------------------------ attacks
export function iceStorm(g: Game, tx: number, owner: Fighter) {
  for (let i = 0; i < 6; i++) {
    const x0 = tx + (g.rng.next() - 0.5) * 9 - g.wind * 1.1;
    const p: Projectile = { kind: 'icicle', x: x0, y: 96 + i * 2.5, vx: g.rng.range(-0.5, 0.5), vy: -24, r: 0.3, owner, age: -i * 0.25, fuse: -1, bounce: 0, windK: 0.3, gravK: 0.7, hitFighters: true,
      obj: makeFx('icicle'), dead: false, onExplode: (q) => { g.explode(q.x, q.y, 1.3, 13, owner, { carve: 0.9 }); g.terrain.convertCircle(q.x, q.y, 2.4, Mat.Ice); g.particles.sparks(q.x, q.y, 16, { color: [1.4, 2.4, 3], speed: 5 }); } };
    g.addProjectile(p);
  }
  audio.play('freeze');
}
export function antiGravity(g: Game, owner: Fighter) {
  audio.play('blackhole', 0.6, 1.6);
  g.toast('Ters yer çekimi! Rakipler havalanıyor');
  g.addEffect({ t: 0, dur: 2.2, blocking: true, focus: () => [owner.x, owner.y + 6],
    update: (e, dt) => {
      for (const f of g.fighters) {
        if (!f.alive || f.team === owner.team) continue;
        f.vy += GRAVITY * 1.75 * dt; f.vy = Math.min(f.vy, 9); f.onGround = false;
        if (f.state === 'normal' || f.state === 'climb' || f.state === 'hang') { f.state = 'tumble'; f.stateT = 0; f.rope = null; }
        if (Math.random() < 0.15) g.particles.glow(f.x, f.y, 0.5, [1.6, 0.6, 2.4], 0.4, 0.4);
      }
    } });
}
export function babaCar(g: Game, owner: Fighter) {
  const dir = owner.facing;
  const hit = new Set<Fighter>();
  const car: Projectile = { kind: 'babacar', x: owner.x + dir * 1.5, y: owner.y + 0.1, vx: dir * 9, vy: 0, r: 0.6, owner, age: 0, fuse: 5, bounce: 0, windK: 0, gravK: 1, hitFighters: false, obj: makeFx('babacar'), dead: false,
    data: { dir, stuck: 0 },
    onExplode: (q) => g.explode(q.x, q.y + 0.5, 2.6, 30, owner),
    onTick: (q, dt) => {
      const t = g.terrain;
      q.vy -= GRAVITY * g.gravityMul * dt;
      const nx = q.x + q.data.dir * 9 * dt;
      if (t.boxSolid(nx - 1.0, q.y + 0.05, nx + 1.0, q.y + 1.2)) {
        let climbed = false;
        for (const up of [0.25, 0.5, 0.75]) if (!t.boxSolid(nx - 1.0, q.y + up, nx + 1.0, q.y + up + 1.15)) { q.x = nx; q.y += up; climbed = true; break; }
        if (!climbed) { q.data.stuck += dt; if (q.data.stuck > 0.5) q.fuse = 0; }
      } else { q.x = nx; q.data.stuck = 0; }
      const ny = q.y + q.vy * dt;
      if (t.boxSolid(q.x - 0.9, ny, q.x + 0.9, ny + 1.1)) { if (q.vy < 0) q.y = Math.ceil(ny / CELL) * CELL; q.vy = 0; } else q.y = ny;
      q.obj.position.set(q.x, q.y, 0); q.obj.rotation.y = q.data.dir > 0 ? 0 : Math.PI;
      for (const f of g.fighters) if (f.alive && f !== owner && !hit.has(f) && Math.abs(f.x - q.x) < 1.3 && Math.abs(f.y - q.y) < 1.3) {
        hit.add(f); f.knock(q.data.dir * 15, 9); g.damage(f, { amount: 25, source: owner, kind: 'other' }); audio.play('horn', 0.8); g.shake(0.6);
      }
      if (q.y < g.waterLevel) q.fuse = 0;
      return true;
    } };
  g.addProjectile(car);
  audio.play('horn');
}
export function bailiff(g: Game, owner: Fighter, tx: number, ty: number) {
  const v = nearestFighter(g, tx, ty, 4, enemyOf(owner));
  if (!v || v.decoy) { g.toast('İcra için bir rakibe dokun'); return false; }
  const from = g.teams[v.team], to = g.teams[owner.team];
  const pool = [...from.ammo.entries()].filter(([k, n]) => n > 0 && isFinite(n) && k !== 'jetpack');
  const taken: string[] = [];
  for (let i = 0; i < 2 && pool.length; i++) {
    const [k] = pool.splice(g.rng.int(0, pool.length - 1), 1)[0];
    from.ammo.set(k, (from.ammo.get(k) ?? 1) - 1); to.ammo.set(k, (to.ammo.get(k) ?? 0) + 1); taken.push(k);
  }
  const stamp = makeFx('stamp'); stamp.position.set(v.x, v.y + 4, 1);
  g.addEffect({ t: 0, dur: 0.9, obj: stamp, blocking: true, focus: () => [v.x, v.y + 1],
    update: (e) => { const k = Math.min(1, e.t / 0.35); stamp.position.y = v.y + 4 - k * 2.2; stamp.rotation.z = Math.sin(e.t * 20) * 0.08 * (1 - k); },
    end: () => g.scene.remove(stamp) });
  g.damage(v, { amount: 10, source: owner, kind: 'other' });
  audio.play('punch');
  g.events.damage(v.x, v.y + 2.8, 0, 'HACİZ!', '#ffe060');
  g.toast(taken.length ? `İcra: ${taken.length} eşyaya el konuldu` : 'İcra: haczedilecek eşya bulunamadı');
  return true;
}
export function swapPlaces(g: Game, owner: Fighter, tx: number, ty: number) {
  const v = nearestFighter(g, tx, ty, 3, (f) => f !== owner);
  if (!v) { g.toast('Yer değiştirmek için bir karaktere dokun'); return false; }
  const [x, y] = [owner.x, owner.y];
  g.particles.sparks(owner.x, owner.y + 0.8, 24, { color: [1.5, 0.6, 3], speed: 6 }); g.particles.sparks(v.x, v.y + 0.8, 24, { color: [1.5, 0.6, 3], speed: 6 });
  owner.x = v.x; owner.y = v.y; v.x = x; v.y = y;
  for (const f of [owner, v]) { f.vx = f.vy = 0; f.rope = null; f.ride = null; if (f.state === 'climb' || f.state === 'hang' || f.state === 'rope') f.state = 'normal'; }
  audio.play('teleport');
  return true;
}

// ------------------------------------------------------------------ portals
export interface Portal { ax: number; ay: number; bx: number; by: number; turns: number; effA: any; effB: any; cd: WeakMap<object, number> }
export function makePortals(g: Game, owner: Fighter, tx: number, ty: number) {
  if (g.terrain.boxSolid(tx - 0.5, ty, tx + 0.5, ty + 1.8)) { g.toast('Portal boş bir yere açılmalı'); return false; }
  if (ty < g.waterLevel + 0.5) { g.toast('Portal suya açılamaz'); return false; }
  const ax = owner.x + owner.facing * 1.2, ay = owner.y + 0.05;
  const mk = (x: number, y: number, hue: number) => {
    const obj = makeFx('portal'); obj.position.set(x, y + 0.9, 0.4);
    (obj.children[0] as THREE.Mesh | undefined)?.material && ((obj.children[0] as THREE.Mesh).material as THREE.MeshBasicMaterial).color.setRGB(hue ? 2.6 : 0.4, hue ? 1.2 : 1.8, hue ? 0.3 : 3);
    const e = { t: 0, dur: 1e9, obj, update: (q: any, dt: number) => { obj.rotation.z += dt * 2; } };
    g.addEffect(e);
    return e;
  };
  const p: Portal = { ax, ay, bx: tx, by: ty, turns: g.teams.length * 3, effA: mk(ax, ay, 0), effB: mk(tx, ty, 1), cd: new WeakMap() };
  g.portals.push(p);
  audio.play('teleport');
  g.toast('Portallar açıldı (3 tur): giren öbüründen çıkar');
  return true;
}
export function updatePortals(g: Game, dt: number) {
  for (const p of g.portals) {
    const pass = (o: { x: number; y: number }, key: object, isF: boolean) => {
      const c = p.cd.get(key) ?? 0;
      if (c > g.time) return;
      const oy = isF ? o.y + 0.8 : o.y;
      for (const [x0, y0, x1, y1] of [[p.ax, p.ay, p.bx, p.by], [p.bx, p.by, p.ax, p.ay]]) {
        if (Math.hypot(o.x - x0, oy - (y0 + 0.9)) < 0.85) {
          o.x = x1; o.y = isF ? y1 : y1 + 0.9;
          p.cd.set(key, g.time + 1.2);
          g.particles.sparks(x1, y1 + 0.9, 18, { color: [1.5, 0.6, 3], speed: 5 });
          audio.play('teleport', 0.5);
          return;
        }
      }
    };
    for (const f of g.fighters) if (f.alive) pass(f, f, true);
    for (const q of g.projectiles) if (!q.dead && q.age > 0) pass(q, q, false);
  }
}
export function tickPortalTurns(g: Game) {
  for (const p of g.portals) if (--p.turns <= 0) { p.effA.t = p.effA.dur; p.effB.t = p.effB.dur; }
  g.portals = g.portals.filter((p) => p.turns > 0);
}

// ------------------------------------------------------------------ legendary
export function tidalWave(g: Game, owner: Fighter) {
  const dir = owner.x < WORLD_W / 2 ? 1 : -1;
  const base = g.waterLevel;
  audio.play('splash', 1, 0.6); audio.play('siren', 0.4);
  g.events.banner('BOĞAZ\'IN GAZABI', 'Dev dalga geliyor!', '#7ff5e8');
  const hit = new Set<Fighter>();
  const data = { x: dir > 0 ? -10 : WORLD_W + 10 };
  g.addEffect({ t: 0, dur: 4.5, blocking: true, focus: () => [data.x, base + 8], data,
    update: (e, dt) => {
      e.data.x += dir * 75 * dt;
      const k = Math.sin(Math.min(1, e.t / e.dur) * Math.PI);
      g.waterLevel = Math.max(g.waterLevel, base + 5 * k);
      g.world.water.level = g.waterLevel;
      for (let i = 0; i < 3; i++) g.particles.splash(e.data.x + (Math.random() - 0.5) * 6, g.waterLevel + 2, 2, 1.4);
      for (const f of g.fighters) if (f.alive && f.team !== owner.team && !hit.has(f) && Math.abs(f.x - e.data.x) < 4 && f.y < g.waterLevel + 9) {
        hit.add(f); f.knock(dir * 16, 8); g.damage(f, { amount: 18, source: owner, kind: 'other' });
      }
    }, end: () => { if (!g.suddenDeath) { g.waterLevel = base; g.world.water.level = base; } } });
}
export function neighbourhoodKing(g: Game, owner: Fighter) {
  g.events.banner('MAHALLENİN KRALI', g.teams[owner.team].name, g.teams[owner.team].color);
  for (const f of g.teams[owner.team].fighters) if (f.alive) { g.heal(f, 30); f.shield = Math.max(f.shield, 1); }
  audio.play('money');
}
export function darkDimension(g: Game, owner: Fighter, tx: number, ty: number) {
  const vs = g.fighters.filter((f) => f.alive && f.team !== owner.team && Math.hypot(f.x - tx, f.cy - ty) < 10);
  if (!vs.length) { g.toast('Bölgede rakip yok'); return false; }
  const spots = g.map.spawns.filter((s) => s.y > g.waterLevel + 6);
  for (const v of vs) {
    g.particles.puff(v.x, v.y + 0.8, 16, { color: [0.2, 0.05, 0.3], size: 0.9 });
    const s = spots[g.rng.int(0, spots.length - 1)];
    if (s) { v.x = s.x; v.y = s.y + 0.1; v.vx = v.vy = 0; v.rope = null; v.state = 'normal'; }
    g.damage(v, { amount: 15, source: owner, kind: 'other' });
  }
  audio.play('blackhole');
  g.events.banner('KARANLIK BOYUT', `${vs.length} rakip kayboldu`, '#a070ff');
  return true;
}
export function giantFoot(g: Game, owner: Fighter, tx: number) {
  const p: Projectile = { kind: 'foot', x: tx, y: 100, vx: 0, vy: -30, r: 1.4, owner, age: -0.4, fuse: -1, bounce: 0, windK: 0, gravK: 0.8, hitFighters: true,
    obj: makeFx('foot'), dead: false, onExplode: (q) => { g.explode(q.x, q.y, 5.2, 50, owner, { knock: 1.4 }); g.slowmo(0.8); } };
  g.addProjectile(p);
  audio.play('siren', 0.5, 0.6);
  g.events.banner('DEV MAFYA BABASI', 'Yukarı bak!', '#f0c040');
}
export function timeFracture(g: Game, owner: Fighter) {
  for (const t of g.teams) if (t.index !== owner.team) t.skipNext = true;
  g.events.banner('ZAMAN KIRILMASI', 'Rakipler bir sonraki turlarını kaybeder', '#7fb0ff');
  audio.play('freeze', 1, 0.5);
}
export function ghostFamily(g: Game, owner: Fighter) {
  for (const f of g.teams[owner.team].fighters) if (f.alive) { f.ghost = 2; f.invisible = Math.max(f.invisible, 2); g.particles.puff(f.x, f.y + 0.8, 10, { color: [0.6, 0.6, 0.9], size: 0.6 }); }
  g.events.banner('HAYALET AİLE', '2 tur boyunca yarı hasar, botlar göremez', '#c0c8ff');
  audio.play('teleport', 0.8, 0.6);
}
export function skyIsland(g: Game, owner: Fighter, tx: number, ty: number) {
  ty = Math.max(ty, g.waterLevel + 8);
  const pts: [number, number][] = [];
  for (let i = 0; i <= 16; i++) { const a = Math.PI + (i / 16) * Math.PI; pts.push([tx + Math.cos(a) * 6, ty + Math.sin(a) * 3.2]); }
  g.terrain.fillPoly(pts, Mat.Rock, 0);
  g.terrain.fillRect(tx - 6, ty - 0.01, tx + 6, ty + 0.5, Mat.Stone, 0);
  g.terrain.markDirty(Math.floor((tx - 7) / CELL), Math.floor((ty - 4) / CELL), Math.ceil((tx + 7) / CELL), Math.ceil((ty + 1) / CELL));
  owner.x = tx; owner.y = ty + 0.55; owner.vx = owner.vy = 0; owner.rope = null; owner.state = 'normal';
  g.unstickAll();
  g.particles.puff(tx, ty, 30, { size: 1, color: [0.75, 0.7, 0.62] });
  audio.play('build');
  g.events.banner('GÖKYÜZÜ ADASI', '', '#9ad870');
  return true;
}
export function infinitePortal(g: Game, owner: Fighter, tx: number, ty: number) {
  const v = nearestFighter(g, tx, ty, 4, enemyOf(owner));
  if (!v) { g.toast('Bir rakibe dokun'); return false; }
  g.particles.sparks(v.x, v.y + 0.8, 40, { color: [1.5, 0.6, 3], speed: 7 });
  const x = g.rng.chance(0.5) ? g.rng.range(15, 60) : g.rng.range(WORLD_W - 60, WORLD_W - 15);
  v.x = x; v.y = 92; v.vx = 0; v.vy = 0; v.rope = null; v.state = 'tumble'; v.stateT = 0; v.chute = false;
  g.damage(v, { amount: 30, source: owner, kind: 'other' });
  audio.play('teleport', 1, 0.6);
  g.events.banner('SONSUZ PORTAL', `${v.def.name} gökyüzüne fırlatıldı`, '#c070ff');
  return true;
}
export function doomClock(g: Game, owner: Fighter) {
  g.jumpToSuddenDeath();
  for (const f of g.teams[owner.team].fighters) if (f.alive) g.heal(f, 20);
  g.events.banner('KIYAMET SAATİ', 'Sular şimdi yükseliyor!', '#ff6a4a');
  audio.play('siren', 0.8, 0.7);
}
export function lastOrder(g: Game, owner: Fighter) {
  let n = 0;
  for (const f of g.teams[owner.team].fighters) {
    if (!f.alive) continue;
    const e = nearestFighter(g, f.x, f.cy, 200, (o) => o.team !== owner.team && !o.decoy) || nearestFighter(g, f.x, f.cy, 200, enemyOf(owner));
    if (!e) continue;
    const dx = e.x - f.x, dy = e.cy - (f.y + 1);
    const d = Math.hypot(dx, dy) || 1;
    const sp = 34;
    const p: Projectile = { kind: 'energy', x: f.x + (dx / d) * 0.9, y: f.y + 1 + (dy / d) * 0.9, vx: (dx / d) * sp, vy: (dy / d) * sp, r: 0.25, owner: f, age: -n * 0.25, fuse: -1, bounce: 0, windK: 0, gravK: 0, hitFighters: true,
      obj: makeFx('energy'), dead: false, trail: 'energy', onExplode: (q) => g.explode(q.x, q.y, 2.2, 30, f) };
    g.addProjectile(p); n++;
    f.facing = dx > 0 ? 1 : -1;
  }
  g.events.banner('SON EMİR', 'Bütün aile ateş!', '#e0304a');
  audio.play('energy');
  return n > 0;
}

export { SEA_LEVEL };
