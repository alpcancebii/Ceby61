import { CELL, DEPTH, Mat, SEA_LEVEL, WATER_MAX, WORLD_W } from '../core/constants';
import { RNG } from '../core/rng';
import { Terrain } from './terrain';
import { Props } from './props';
import { MapData } from './entities';

/**
 * GALATA ÇATILARI — hand-authored layout following the art reference:
 * pastel cut-away apartment blocks with lit rooms, balconies and stairs,
 * a rope bridge and string lights between roofs, an arcade of vaults, a
 * metro station and sewers underground, and a construction site with a crane.
 * The map is ~7.5 camera-widths wide and ~4 camera-heights tall.
 */
const GY = 16;        // street level
const FH = 3.6;       // floor height
const SLAB = 0.5;
const WALL = 0.75;
const ZB = -DEPTH / 2; // back wall plane
const ZF = DEPTH / 2;

interface BOpts {
  x0: number; x1: number; floors: number; tint: number; roof?: 'tile' | 'flat';
  stairs?: boolean; balconyL?: number[]; balconyR?: number[]; doorL?: boolean; doorR?: boolean;
  tank?: boolean; shop?: 'kahve' | 'lokanta'; hidden?: number; flag?: boolean; gy?: number;
}

export function buildGalata(t: Terrain, p: Props): MapData {
  const r = new RNG(1453);
  const data: MapData = {
    name: 'Galata Çatıları', ladders: [], pads: [], platforms: [], crates: [], spawns: [],
    waterKeys: [[0, SEA_LEVEL], [60, 17.5], [120, 24.5], [180, 36], [240, 52], [300, WATER_MAX]],
  };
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

  // ---------------------------------------------------------------- ground & underground
  t.fillRect(0, 0, WORLD_W, 2.5, Mat.Bedrock);
  t.fillRect(6, 2.5, WORLD_W - 6, GY - 0.5, Mat.Rock);
  t.fillRect(6, GY - 0.5, WORLD_W - 6, GY, Mat.Asphalt);
  // quay walls at both shores (stone)
  t.fillRect(4, 2.5, 9, GY, Mat.Stone);
  t.fillRect(WORLD_W - 9, 2.5, WORLD_W - 4, GY, Mat.Stone);
  // arcade vaults under the left half (reference: arches with grates and benches)
  const arch = (x0: number, x1: number, y0: number, h: number, bgT = 8) => {
    const w = x1 - x0;
    t.clearRect(x0, y0, x1, y0 + h - w / 2);
    t.fillCircle((x0 + x1) / 2, y0 + h - w / 2, w / 2, Mat.Empty);
    t.bgRect(x0, y0, x1, y0 + h, bgT);
  };
  for (let x = 11; x < 104; x += 12) {
    arch(x, x + 10, 6, 7.5, 8);
    t.clearRect(x + 9.5, 6, x + 12.5, 8.6); // doorway between vaults
    p.add('pillarCap', x + 11, 6 + 7.5 - 4.6, ZB + 0.8, { anchor: [x + 11, 6 + 5] });
    if (r.chance(0.5)) p.add('bench', x + 5, 6, -1.0, { anchor: [x + 5, 5.8] });
    else p.add('barrel', x + 3, 6, -0.8, { anchor: [x + 3, 5.8] });
    lamp(x + 5, 6 + 7.5 - 0.1);
  }
  p.add('clock', 41, 10.5, ZB + 0.12, { anchor: [41, 14] });
  // sewer outfall to the sea (left)
  t.clearRect(4, 6, 12, 9.5); t.bgRect(4, 6, 12, 9.5, 8);
  p.add('grate', 6.2, 7.8, 0.6, { anchor: [6.2, 10] });
  p.add('waterfall', 4.6, 4.5, 1.2, { anchor: [5, 10] });
  // metro station (Karaköy)
  arch(108, 204, 6, 8.5, 6);
  for (const px of [130, 156, 182]) {
    t.fillRect(px - 1, 6, px + 1, 14.5, Mat.Stone);
    p.add('pillarCap', px, 10.8, ZB + 0.8, { anchor: [px, 12] });
  }
  t.fillRect(108, 6, 204, 6.5, Mat.Concrete);
  for (let x = 109; x < 204; x += 1) p.add('rail', x, 6.5, -0.2, { anchor: [x, 6.3] });
  p.add('train', 143, 6.5, -0.1, { anchor: [143, 6.3] }); p.add('trainWin', 143, 9.1, 1.06, { anchor: [143, 6.3] });
  p.add('train', 168.6, 6.5, -0.1, { anchor: [168.6, 6.3] }); p.add('trainWin', 168.6, 9.1, 1.06, { anchor: [168.6, 6.3] });
  p.add('signMetro', 118, 12, ZB + 0.1, { anchor: [118, 15] });
  p.add('signMetro', 194, 12, ZB + 0.1, { anchor: [194, 15] });
  for (const x of [116, 122, 190, 198]) p.add('bench', x, 6.5, -1.0, { anchor: [x, 6.3] });
  for (const x of [118, 143, 169, 194]) lamp(x, 14.4);
  // right sewer tunnel + outfall
  arch(206, WORLD_W - 4, 6, 4.5, 8);
  t.clearRect(WORLD_W - 9, 6, WORLD_W - 4, 9.5);
  p.add('grate', WORLD_W - 6.2, 7.8, 0.6, { anchor: [WORLD_W - 6.2, 10] });
  p.add('waterfall', WORLD_W - 4.6, 4.5, 1.2, { anchor: [WORLD_W - 5, 10] });
  for (let x = 214; x < WORLD_W - 12; x += 14) { p.add('pipe', x, 9.5, ZB + 0.6, { anchor: [x, 10.7] }); lamp(x + 7, 10.4); }
  // hidden vault (sealed, crate inside)
  t.clearRect(206, 11.5, 214, 14.5); t.bgRect(206, 11.5, 214, 14.5, 3);
  data.crates.push({ x: 210, y: 11.6 });
  // access shafts street -> underground
  const shaft = (x0: number, x1: number, yBottom: number) => {
    t.clearRect(x0, yBottom, x1, GY); t.bgRect(x0, yBottom, x1, GY, 8);
    ladder(x0 + 0.3, x1 - 0.3, yBottom, GY + 1.2);
  };
  shaft(62, 65, 9);          // chasm between B3/B4 into vaults
  t.fillRect(62, 8.5, 65, 9, Mat.Stone); // landing at the bottom of the chasm ladder
  shaft(105, 108, 6);        // stairs to metro
  shaft(204, 207, 6);        // to right sewer
  t.clearRect(103, 6, 109, 8.6);

  // ---------------------------------------------------------------- buildings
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
    const top = gy + floors * FH;
    const bgTints = [7, 1, 2, 6, 7, 5, 4, 7];
    for (let k = 0; k < floors; k++) {
      const yb = gy + k * FH;
      t.bgRect(x0 + WALL, yb, x1 - WALL, yb + FH, bgTints[(k + tint) % bgTints.length]);
      t.fillRect(x0, yb, x0 + WALL, yb + FH, Mat.Plaster, tint);
      t.fillRect(x1 - WALL, yb, x1, yb + FH, Mat.Plaster, tint);
      t.fillRect(x0, yb + FH - SLAB, x1, yb + FH, Mat.Plaster, tint);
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
            t.fillRect(Math.min(a, b), Math.max(yb, top - 0.6), Math.max(a, b), top, s === 11 ? Mat.Plaster : Mat.Stair, s === 11 ? tint : 0);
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
      t.fillRect(hx1, yb, hx1 + WALL, yb + FH, Mat.Plaster, tint);
      t.fillRect(hx0, yb + FH - SLAB, hx1 + WALL, yb + FH, Mat.Plaster, tint);
      data.crates.push({ x: (hx0 + hx1) / 2 + 0.4, y: yb + 0.05 });
    }
    if (o.flag) {
      p.add('flag', x0 + (x1 - x0) * 0.62, top - FH * 1.6, ZB + 0.3, { anchor: [x0 + (x1 - x0) * 0.62, top - 0.2] });
      p.add('flagMark', x0 + (x1 - x0) * 0.62, top - FH * 1.6, ZB + 0.33, { anchor: [x0 + (x1 - x0) * 0.62, top - 0.2] });
    }
    // vines on outer walls
    for (let i = 0; i < 2; i++) {
      const vx = i ? x1 + 0.1 : x0 - 0.1, vy = gy + FH * (1 + r.next() * (floors - 1));
      p.add('vine', vx, vy, ZF - 0.2, { anchor: [i ? x1 - 0.3 : x0 + 0.3, vy] });
    }
    return top;
  };

  const tB1 = building({ x0: 9, x1: 29, floors: 7, tint: 1, tank: true, stairs: true, balconyR: [1, 3, 5], doorL: false });
  // outer wooden stair/scaffold balconies between B1 and B2 (reference left)
  t.fillRect(29, GY + FH * 2 - 0.4, 33.5, GY + FH * 2, Mat.Wood);
  t.fillRect(29, GY + FH * 4 - 0.4, 33.5, GY + FH * 4, Mat.Wood);
  ladder(30, 31.5, GY, GY + FH * 4 + 1.1);
  const tB2 = building({ x0: 34, x1: 51, floors: 5, tint: 2, shop: 'lokanta', balconyL: [2, 4], roof: 'tile' });
  const tB3 = building({ x0: 52, x1: 61, floors: 9, tint: 6, roof: 'flat', balconyR: [3, 6] });
  // wooden plank bridge across the chasm (breakable)
  t.fillRect(61, GY + FH * 3 - 0.4, 68, GY + FH * 3, Mat.Wood);
  const tB4 = building({ x0: 68, x1: 93, floors: 12, tint: 3, shop: 'kahve', stairs: true, flag: true, tank: true, balconyL: [3, 5, 9], balconyR: [2, 6, 10] });
  const tB5 = building({ x0: 95, x1: 112, floors: 8, tint: 4, tank: false, roof: 'flat', balconyR: [2, 4, 6], hidden: 7 });
  // rope bridge B5 roof -> B6 roof (planks are wood cells: they break)
  const rb0 = 112, rb1 = 122, ry0 = GY + 8 * FH, ry1 = GY + 7 * FH;
  for (let x = rb0; x < rb1; x += 0.5) {
    const tt = (x - rb0) / (rb1 - rb0);
    const y = ry0 + (ry1 - ry0) * tt - Math.sin(tt * Math.PI) * 1.2;
    t.fillRect(x, y - 0.25, x + 0.5, y + 0.0, Mat.Wood);
  }
  p.add('ropePost', rb0 + 0.3, ry0, -1.3, { anchor: [rb0 - 0.5, ry0 - 0.2] }); p.add('ropePost', rb1 + 0.3, ry1, -1.3, { anchor: [rb1 + 1, ry1 - 0.2] });
  for (let i = 0; i < 10; i++) {
    const tt = (i + 0.5) / 10, x = rb0 + (rb1 - rb0) * tt, y = ry0 + (ry1 - ry0) * tt - Math.sin(tt * Math.PI) * 1.2 + 1.2;
    p.add('rope', x, y, -1.3, { rz: Math.PI / 2 + (ry1 - ry0) / (rb1 - rb0), s: [1, 1.05, 1], anchor: [x, y - 1.35] });
  }
  const tB6 = building({ x0: 122, x1: 149, floors: 7, tint: 5, stairs: true, tank: true, balconyR: [1, 3, 5] });
  // plaza with jump pad and lamps
  data.pads.push({ x: 153.5, y: GY, power: 25, anchor: [153.5, GY - 0.2], alive: true, cooldown: 0 });
  data.pads.push({ x: 114.5, y: GY, power: 23, anchor: [114.5, GY - 0.2], alive: true, cooldown: 0 });
  for (const x of [151, 157]) { p.add('table', x, GY, -0.9, { anchor: [x, GY - 0.2] }); p.add('chair', x + 0.8, GY, -0.9, { ry: -1, anchor: [x, GY - 0.2] }); }
  const tB7 = building({ x0: 159, x1: 178, floors: 10, tint: 7, roof: 'tile', balconyL: [2, 4, 7], hidden: 9, tank: false });
  // ---------------------------------------------------------------- construction site
  const cx0 = 184, cx1 = 212, cf = 13;
  t.fillRect(cx0 - 1, GY - 0.5, cx1 + 10, GY + 0.5, Mat.Concrete);
  for (let k = 0; k < cf; k++) {
    const yb = GY + k * FH;
    for (const px of [cx0, cx0 + 9, cx0 + 18, cx1 - 0.8]) t.fillRect(px, yb, px + 0.8, yb + FH, Mat.Concrete);
    if (k < cf - 1 || true) {
      // slabs with gaps (unfinished)
      const gapAt = k % 2 ? cx0 + 2 : cx1 - 5;
      t.fillRect(cx0, yb + FH - SLAB, gapAt, yb + FH, Mat.Concrete);
      t.fillRect(gapAt + 3, yb + FH - SLAB, cx1 + 0.4, yb + FH, Mat.Concrete);
      ladder(gapAt + 0.4, gapAt + 2.6, yb, yb + FH + 1.1);
      t.fillRect(cx0 + 0.8, yb + FH - SLAB - 0.25, cx1 - 0.8, yb + FH - SLAB, Mat.Metal); // rebar beams anchor slabs
    }
    if (k % 3 === 1) t.bgRect(cx0 + 0.8, yb, cx0 + 9, yb + FH, 8);
    if (k % 2 === 0) p.add('crate', cx0 + 5 + (k % 3) * 4, yb, -0.9, { anchor: [cx0 + 5 + (k % 3) * 4, yb - 0.2] });
    if (k % 3 === 0) p.add('cone', cx0 + 12, yb, -0.4, { anchor: [cx0 + 12, yb - 0.2] });
    lamp(cx0 + 14, yb + FH - SLAB);
  }
  p.add('signInsaat', cx0 + 5, GY + 2, ZB + 0.12, { anchor: null });
  // scaffolding tower (wood planks on metal poles)
  for (let k = 1; k < 10; k++) {
    const y = GY + k * FH;
    t.fillRect(cx1 + 0.4, y - 0.3, cx1 + 6, y, Mat.Wood);
    p.add('scaffold', cx1 + 3.2, y - FH, -0.3, { anchor: [cx1 + 3.2, y - 0.1] });
  }
  // elevator (moving platform) next to scaffolding
  data.platforms.push({ kind: 'elevator', ax: cx1 + 8, ay: GY + 0.5, bx: cx1 + 8, by: GY + 9 * FH, period: 16, phase: 0, w: 3.2, h: 0.4, x: 0, y: 0, vx: 0, vy: 0 });
  // crane mast + jib
  const mastX = cx1 + 12.5, mastTop = 84;
  t.fillRect(mastX - 0.75, GY, mastX + 0.75, mastTop, Mat.Metal);
  t.fillRect(cx0 + 2, mastTop, mastX + 8, mastTop + 0.8, Mat.Metal);
  for (let y = GY + 1; y < mastTop; y += 2) p.add('craneSeg', mastX, y, -0.9, { anchor: null, s: [1.4, 1, 1] });
  for (let x = cx0 + 3; x < mastX + 8; x += 2) p.add('craneSeg', x, mastTop + 0.4, -0.9, { anchor: null, rz: Math.PI / 2, s: [1, 1, 1] });
  ladder(mastX + 0.78, mastX + 1.9, GY, mastTop + 1.2, false);
  data.platforms.push({ kind: 'crane', ax: cx0 + 4, ay: 70, bx: mastX - 4, by: 70, period: 18, phase: 0.3, w: 4.2, h: 0.6, x: 0, y: 0, vx: 0, vy: 0 });
  data.crates.push({ x: mastX + 6, y: mastTop + 0.9 });

  const tB8 = building({ x0: 238, x1: 260, floors: 9, tint: 2, stairs: true, tank: true, balconyL: [2, 6], balconyR: [1, 4, 7] });
  const tB9 = building({ x0: 263, x1: 281, floors: 4, tint: 4, roof: 'flat', shop: 'kahve' });
  // tall water depot (su deposu) on legs
  t.fillRect(266, tB9, 267, tB9 + 9, Mat.Metal); t.fillRect(277, tB9, 278, tB9 + 9, Mat.Metal);
  t.fillRect(264.5, tB9 + 9, 279.5, tB9 + 9.6, Mat.Metal);
  t.fillRect(265.5, tB9 + 9.6, 278.5, tB9 + 15, Mat.Metal);
  p.add('tankDecor', 272, tB9 + 9.6 - 2.4, ZB + 1.4, { anchor: null, s: [4.6, 2.2, 1] });
  ladder(279.55, 280.45, tB9, tB9 + 9.6 + 1.1); // beside the platform, step off onto its walkway
  data.crates.push({ x: 272, y: tB9 + 15.1 });

  // ---------------------------------------------------------------- street furniture & string lights
  for (const x of [32, 58.5, 94, 117, 151, 158, 181, 236, 262, 285]) streetLamp(x, GY);
  const stringLights = (x0: number, y0: number, x1: number, y1: number) => {
    const n = Math.floor(Math.hypot(x1 - x0, y1 - y0) / 0.9);
    for (let i = 1; i < n; i++) {
      const tt = i / n, x = x0 + (x1 - x0) * tt, y = y0 + (y1 - y0) * tt - Math.sin(tt * Math.PI) * 1.4;
      p.add('stringBulb', x, y, -1.25, { anchor: [i < n / 2 ? x0 - 0.6 : x1 + 0.6, (i < n / 2 ? y0 : y1) - 0.3] });
    }
  };
  stringLights(29, GY + FH * 3 - 0.2, 34, GY + FH * 3 - 0.2);
  stringLights(51, GY + FH * 2.6, 52, GY + FH * 2.6);
  stringLights(61, GY + FH * 4.5, 68, GY + FH * 4.5);
  stringLights(149, GY + FH * 2.5, 159, GY + FH * 2.5);
  stringLights(93, GY + FH * 3.3, 95, GY + FH * 3.3);
  stringLights(260, GY + FH * 2.5, 263, GY + FH * 2.5);
  p.add('laundry', 31.5, GY + FH * 3.5, -1.1, { anchor: [29.3, GY + FH * 3.5] });
  p.add('laundry', 64.5, GY + FH * 5.3, -1.1, { anchor: [61.3, GY + FH * 5.3] });
  // floating pier/platform over the left sea gap and sky platform reachable by jetpack
  t.fillRect(140, 64, 147, 64.6, Mat.Metal);
  data.crates.push({ x: 143.5, y: 64.7 });
  void tB1; void tB2; void tB3; void tB4; void tB5; void tB6; void tB7; void tB8;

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
}
