import { CELL, DEPTH, Mat, SEA_LEVEL, WATER_MAX, WORLD_W } from '../core/constants';
import { RNG } from '../core/rng';
import { Terrain } from './terrain';
import { Props } from './props';
import { MapData } from './entities';

/** Shared map-building toolkit: apartment blocks, ladders, lamps, arches, string lights, spawn scan. */
export const GY = 16;        // street level
export const FH = 3.6;       // floor height
export const SLAB = 0.5;
export const WALL = 0.75;
export const ZB = -DEPTH / 2; // back wall plane
export const ZF = DEPTH / 2;

export interface BOpts {
  x0: number; x1: number; floors: number; tint: number; roof?: 'tile' | 'flat';
  stairs?: boolean; balconyL?: number[]; balconyR?: number[]; doorL?: boolean; doorR?: boolean;
  tank?: boolean; shop?: 'kahve' | 'lokanta'; hidden?: number; flag?: boolean; gy?: number; mat?: Mat; vines?: boolean;
}

export type Kit = ReturnType<typeof makeKit>;
export const DEFAULT_WATER: [number, number][] = [[0, SEA_LEVEL], [60, 17.5], [120, 24.5], [180, 36], [240, 52], [300, WATER_MAX]];

export function makeKit(t: Terrain, p: Props, seed: number, name: string, waterKeys = DEFAULT_WATER) {
  const r = new RNG(seed);
  const data: MapData = { name, ladders: [], pads: [], platforms: [], crates: [], spawns: [], waterKeys };
  const pendingHatches: number[][] = [];
  const ladder = (x0: number, x1: number, y0: number, y1: number, decor = true) => {
    data.ladders.push({ x0, x1, y0, y1 });
    pendingHatches.push([x0, x1, y0, y1]);
    if (decor) for (let y = y0; y < y1 - 0.2; y += 1) p.add('ladder', (x0 + x1) / 2, y, ZB + 0.35, { anchor: null });
  };
  const lamp = (x: number, yCeil: number) => {
    p.add('lampCord', x, yCeil - 0.4, -0.6, { anchor: [x, yCeil + 0.1] });
    p.add('lampShade', x, yCeil - 0.9, -0.6, { anchor: [x, yCeil + 0.1] });
    p.add('bulb', x, yCeil - 1.05, -0.6, { anchor: [x, yCeil + 0.1] });
    p.light(x, yCeil - 1.2, 0.2, 0xffb860, 5, 9, [x, yCeil + 0.1]);
  };
  const streetLamp = (x: number, y: number) => {
    p.add('streetLamp', x, y, -0.9, { anchor: [x, y - 0.2] });
    p.add('bulb', x + 0.75, y + 3.55, -0.9, { anchor: [x, y - 0.2], s: 1.3 });
    p.light(x + 0.75, y + 3.3, 0.3, 0xffc070, 7, 12, [x, y - 0.2]);
  };
  const arch = (x0: number, x1: number, y0: number, h: number, bgT = 8) => {
    const w = x1 - x0;
    t.clearRect(x0, y0, x1, y0 + h - w / 2);
    t.fillCircle((x0 + x1) / 2, y0 + h - w / 2, w / 2, Mat.Empty);
    t.bgRect(x0, y0, x1, y0 + h, bgT);
  };
  const roomDecor = (x0: number, x1: number, yb: number, k: number, wide: boolean) => {
    const w = x1 - x0;
    const nWin = Math.max(1, Math.floor(w / 5));
    for (let i = 0; i < nWin; i++) {
      const wx = x0 + (w / nWin) * (i + 0.5);
      p.add('windowFrame', wx, yb + 1.75, ZB + 0.1, { anchor: [wx, yb + 1.75] });
      p.add('windowGlass', wx, yb + 1.85, ZB + 0.11, { anchor: [wx, yb + 1.75] });
    }
    lamp(x0 + w * (0.3 + r.next() * 0.4), yb + FH - SLAB);
    const z = -1.05;
    const roll = r.next();
    if (roll < 0.25) { p.add('sofa', x0 + w * 0.3, yb, z, { anchor: [x0 + w * 0.3, yb - 0.2] }); p.add('frame', x0 + w * 0.3, yb + 2.0, ZB + 0.1, { anchor: [x0 + w * 0.3, yb + 2] }); }
    else if (roll < 0.5) { p.add('shelf', x0 + w * 0.75, yb, ZB + 0.35, { anchor: [x0 + w * 0.75, yb - 0.2] }); p.add('table', x0 + w * 0.35, yb, z, { anchor: [x0 + w * 0.35, yb - 0.2] }); }
    else if (roll < 0.75) { p.add('carpet', x0 + w * 0.5, yb + 1.9, ZB + 0.08, { anchor: [x0 + w * 0.5, yb + 2] }); p.add('plant', x0 + w * 0.2, yb, z, { anchor: [x0 + w * 0.2, yb - 0.2] }); }
    else { p.add('crate', x0 + w * 0.7, yb, z, { anchor: [x0 + w * 0.7, yb - 0.2] }); p.add('barrel', x0 + w * 0.6, yb, z, { anchor: [x0 + w * 0.6, yb - 0.2] }); }
  };

  const building = (o: BOpts) => {
    const gy = o.gy ?? GY;
    const { x0, x1, floors, tint } = o;
    const wm = o.mat ?? Mat.Plaster;
    const top = gy + floors * FH;
    const bgTints = [7, 1, 2, 6, 7, 5, 4, 7];
    for (let k = 0; k < floors; k++) {
      const yb = gy + k * FH;
      t.bgRect(x0 + WALL, yb, x1 - WALL, yb + FH, bgTints[(k + tint) % bgTints.length]);
      t.fillRect(x0, yb, x0 + WALL, yb + FH, wm, tint);
      t.fillRect(x1 - WALL, yb, x1, yb + FH, wm, tint);
      t.fillRect(x0, yb + FH - SLAB, x1, yb + FH, wm, tint);
      // cornice band (brick) under each slab for the reference look
      t.fillRect(x0 - 0.25, yb + FH - SLAB, x0, yb + FH, Mat.Brick); t.fillRect(x1, yb + FH - SLAB, x1 + 0.25, yb + FH, Mat.Brick);
      if (k < floors - 1) {
        const left = k % 2 === 0;
        if (o.stairs && x1 - x0 > 17) {
          // real staircase (one-way steps: walk under it, climb from either end, hold down to drop)
          // 12 steps of 0.3 rise x 0.55 run, rising from the wall toward the room centre; hole above upper steps
          const dir = left ? 1 : -1;
          const sx = left ? x0 + WALL + 0.9 : x1 - WALL - 0.9;
          const h0 = sx + dir * 0.8, h1 = sx + dir * 6.05;
          t.clearRect(Math.min(h0, h1), yb + FH - SLAB, Math.max(h0, h1), yb + FH);
          for (let s = 0; s < 12; s++) {
            const a = sx + dir * s * 0.55, b = a + dir * 0.55;
            const top = yb + (s + 1) * 0.3;
            t.fillRect(Math.min(a, b), Math.max(yb, top - 0.6), Math.max(a, b), top, s === 11 ? wm : Mat.Stair, s === 11 ? tint : 0);
          }
        } else {
          const hx = left ? x0 + WALL + 0.6 : x1 - WALL - 2.6;
          t.clearRect(hx, yb + FH - SLAB, hx + 2, yb + FH);
          ladder(hx + 0.2, hx + 1.8, yb, yb + FH + 1.1);
        }
      }
      roomDecor(x0 + WALL, x1 - WALL, yb, k, x1 - x0 > 17);
      // balconies + balcony doors
      for (const side of [-1, 1]) {
        const list = side < 0 ? o.balconyL : o.balconyR;
        if (!list || !list.includes(k)) continue;
        const wx = side < 0 ? x0 : x1 - WALL;
        t.clearRect(wx, yb, wx + WALL, yb + 2.5);
        const bx0 = side < 0 ? x0 - 2.4 : x1, bx1 = side < 0 ? x0 : x1 + 2.4;
        t.fillRect(bx0, yb - 0.4, bx1, yb, Mat.Concrete);
        const cx = (bx0 + bx1) / 2;
        p.add('railing', cx, yb, -1.2, { anchor: [cx, yb - 0.2] });
        p.add('flowerBox', cx, yb + 0.95, -1.2, { anchor: [cx, yb - 0.2] });
      }
    }
    if (o.doorL !== false) t.clearRect(x0, gy, x0 + WALL, gy + 2.6);
    if (o.doorR !== false) t.clearRect(x1 - WALL, gy, x1, gy + 2.6);
    // roof
    if (o.roof === 'flat') {
      t.fillRect(x0, top, x0 + 0.5, top + 1, Mat.Concrete); t.fillRect(x1 - 0.5, top, x1, top + 1, Mat.Concrete);
    } else {
      const ov = 0.9, hgt = Math.min(3, (x1 - x0) * 0.14);
      t.fillPoly([[x0 - ov, top], [x1 + ov, top], [x1 + ov, top + 0.5], [(x0 + x1) / 2, top + hgt], [x0 - ov, top + 0.5]], Mat.Tile);
      p.add('chimney', x0 + (x1 - x0) * 0.25, top + hgt * 0.45, -0.6, { anchor: [x0 + (x1 - x0) * 0.25, top + 0.3] });
    }
    if (o.tank) {
      const tx = x0 + (x1 - x0) * 0.72;
      const ty = top + (o.roof === 'flat' ? 0 : Math.min(3, (x1 - x0) * 0.14) * 0.45);
      p.add('tankDecor', tx, ty - 0.2, ZB + 1.4, { anchor: [tx, top - 0.2] });
      t.fillRect(tx - 1.3, ty + 1.5, tx + 1.3, ty + 3.8, Mat.Metal);
      data.crates.push({ x: tx, y: ty + 3.9 });
    } else if (o.roof === 'flat') {
      p.add('antenna', x0 + 3, top, -0.8, { anchor: [x0 + 3, top - 0.2] });
    }
    if (o.shop === 'kahve') {
      p.add('signKahve', (x0 + x1) / 2, gy + FH - SLAB - 0.7, ZB + 0.12, { anchor: [(x0 + x1) / 2, gy + FH - 0.2] });
      for (let x = x0 + 3; x < x1 - 3; x += 3.5) {
        p.add('table', x, gy, -0.9, { anchor: [x, gy - 0.2] }); p.add('chair', x - 0.8, gy, -0.9, { ry: 1.2, anchor: [x, gy - 0.2] }); p.add('chair', x + 0.8, gy, -0.9, { ry: -1.2, anchor: [x, gy - 0.2] });
        p.add('teaGlass', x + 0.1, gy + 0.82, -0.7, { anchor: [x, gy - 0.2] });
      }
    }
    if (o.shop === 'lokanta') {
      p.add('signLokanta', (x0 + x1) / 2, gy + FH - SLAB - 0.7, ZB + 0.12, { anchor: [(x0 + x1) / 2, gy + FH - 0.2] });
      p.add('awning', x0 - 1.4, gy + 2.9, 0.2, { ry: Math.PI / 2, anchor: [x0, gy + FH - 0.2] });
      for (let x = x0 + 2.5; x < x1 - 2; x += 3.2) { p.add('table', x, gy, -0.9, { anchor: [x, gy - 0.2] }); p.add('chair', x + 0.8, gy, -0.9, { ry: -1.2, anchor: [x, gy - 0.2] }); }
    }
    if (o.hidden !== undefined) {
      // sealed room: replace a floor's interior with a closed wall ring, keep crate inside
      const k = o.hidden, yb = gy + k * FH;
      const hx0 = x1 - WALL - 6, hx1 = x1 - WALL;
      t.fillRect(hx0, yb, hx0 + WALL, yb + FH, Mat.Brick);
      t.fillRect(hx1, yb, hx1 + WALL, yb + FH, wm, tint);
      t.fillRect(hx0, yb + FH - SLAB, hx1 + WALL, yb + FH, wm, tint);
      data.crates.push({ x: (hx0 + hx1) / 2 + 0.4, y: yb + 0.05 });
    }
    if (o.flag) {
      p.add('flag', x0 + (x1 - x0) * 0.62, top - FH * 1.6, ZB + 0.3, { anchor: [x0 + (x1 - x0) * 0.62, top - 0.2] });
      p.add('flagMark', x0 + (x1 - x0) * 0.62, top - FH * 1.6, ZB + 0.33, { anchor: [x0 + (x1 - x0) * 0.62, top - 0.2] });
    }
    // vines on outer walls
    for (let i = 0; i < (o.vines === false ? 0 : 2); i++) {
      const vx = i ? x1 + 0.1 : x0 - 0.1, vy = gy + FH * (1 + r.next() * (floors - 1));
      p.add('vine', vx, vy, ZF - 0.2, { anchor: [i ? x1 - 0.3 : x0 + 0.3, vy] });
    }
    return top;
  };
  const stringLights = (x0: number, y0: number, x1: number, y1: number) => {
    const n = Math.floor(Math.hypot(x1 - x0, y1 - y0) / 0.9);
    for (let i = 1; i < n; i++) {
      const tt = i / n, x = x0 + (x1 - x0) * tt, y = y0 + (y1 - y0) * tt - Math.sin(tt * Math.PI) * 1.4;
      p.add('stringBulb', x, y, -1.25, { anchor: [i < n / 2 ? x0 - 0.6 : x1 + 0.6, (i < n / 2 ? y0 : y1) - 0.3] });
    }
  };
  const finish = (): MapData => {
  // ---------------------------------------------------------------- spawn spots: every standable spot with headroom, above the sea
  for (let x = 10; x < WORLD_W - 10; x += 1.5) {
    for (let cy = t.h - 2; cy > 2; cy--) {
      const cx = Math.floor(x / CELL);
      if (!t.solidCell(cx, cy) || t.solidCell(cx, cy + 1)) continue;
      const y = (cy + 1) * CELL;
      if (y < SEA_LEVEL + 2) continue;
      if (t.boxSolid(x - 0.4, y + 0.05, x + 0.4, y + 2.1)) continue;
      if (!t.solidAt(x - 0.4, y - 0.1) || !t.solidAt(x + 0.4, y - 0.1)) continue;
      data.spawns.push({ x, y, zone: Math.floor(x / 50) });
    }
  }
  // cut hatches wherever a ladder runs through a thin floor / plank so climbers can pass
  for (const [lx0, lx1, ly0, ly1] of pendingHatches) {
    const c0 = Math.floor(lx0 / CELL), c1 = Math.ceil(lx1 / CELL);
    for (let cx = c0; cx < c1; cx++) {
      let cy = Math.floor((ly0 + 0.3) / CELL);
      const cyEnd = Math.floor((ly1 - 0.9) / CELL);
      while (cy <= cyEnd) {
        if (!t.solidCell(cx, cy)) { cy++; continue; }
        let top = cy; while (top < cy + 6 && t.solidCell(cx, top)) top++;
        if (!t.solidCell(cx, top) && (top - cy) * CELL <= 1.05) t.clearRect(cx * CELL, cy * CELL, (cx + 1) * CELL, top * CELL);
        cy = top + 1;
      }
    }
  }
    return data;
  };
  return { r, data, t, p, ladder, lamp, streetLamp, arch, roomDecor, building, stringLights, finish };
}
