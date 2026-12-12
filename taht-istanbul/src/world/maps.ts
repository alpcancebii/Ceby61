import { Mat, WORLD_W } from '../core/constants';
import { Terrain } from './terrain';
import { Props } from './props';
import { MapData, MovingPlatform } from './entities';
import { makeKit, Kit, FH, SLAB, ZB, GY } from './kit';
import { buildGalata } from './galata';
import type { SkyName } from './background';

/**
 * The twelve districts. Each builder returns hand-placed destructible terrain,
 * props, ladders, pads, moving platforms and crate spots, using the shared kit.
 * All layouts are original, loosely inspired by the character of each district.
 */
export interface MapDef {
  id: string;
  name: string;
  desc: string;
  sky: SkyName;
  /** Ground plane behind the playfield: [street y, x0, x1], or null for open water. */
  backdrop: [number, number, number] | null;
  build: (t: Terrain, p: Props) => MapData;
}

const W = WORLD_W;

// ---------------------------------------------------------------- shared pieces
function base(k: Kit, gy = GY, x0 = 6, x1 = W - 6, top = Mat.Asphalt) {
  const { t } = k;
  t.fillRect(0, 0, W, 2.5, Mat.Bedrock);
  t.fillRect(x0, 2.5, x1, gy - 0.5, Mat.Rock);
  t.fillRect(x0, gy - 0.5, x1, gy, top);
  t.fillRect(x0 - 2, 2.5, x0 + 3, gy, Mat.Stone);
  t.fillRect(x1 - 3, 2.5, x1 + 2, gy, Mat.Stone);
}
function tunnel(k: Kit, x0: number, x1: number, y0: number, y1: number, bg = 8) {
  k.t.clearRect(x0, y0, x1, y1); k.t.bgRect(x0, y0, x1, y1, bg);
}
function shaft(k: Kit, x0: number, x1: number, yb: number, yt: number) {
  tunnel(k, x0, x1, yb, yt);
  k.ladder(x0 + 0.3, x1 - 0.3, yb, yt + 1.2);
}
function pad(k: Kit, x: number, y: number, power = 24) {
  k.data.pads.push({ x, y, power, anchor: [x, y - 0.2], alive: true, cooldown: 0 });
}
function plat(k: Kit, kind: MovingPlatform['kind'], ax: number, ay: number, bx: number, by: number, period: number, w: number, phase = 0) {
  k.data.platforms.push({ kind, ax, ay, bx, by, period, phase, w, h: kind === 'barge' ? 0.6 : 0.4, x: 0, y: 0, vx: 0, vy: 0 });
}
const crate = (k: Kit, x: number, y: number) => k.data.crates.push({ x, y });
function lamps(k: Kit, xs: number[], y: number) { for (const x of xs) k.streetLamp(x, y); }
function deco(k: Kit, name: string, x: number, y: number, z = -0.9, s?: number | [number, number, number], ry?: number) {
  k.p.add(name, x, y, z, { anchor: [x, y - 0.2], s, ry });
}
/** Stone (or other) block standing on the ground, e.g. a terrace / retaining wall. */
function terrace(k: Kit, x0: number, x1: number, gy: number, top = Mat.Stone) {
  k.t.fillRect(x0, 2.5, x1, gy - 0.5, Mat.Rock);
  k.t.fillRect(x0, gy - 0.5, x1, gy, top);
  k.t.fillRect(x0, 2.5, x0 + 0.8, gy, Mat.Stone); k.t.fillRect(x1 - 0.8, 2.5, x1, gy, Mat.Stone);
}
/** Unfinished concrete frame with gapped slabs, ladders, rebar and lamps. */
function site(k: Kit, x0: number, x1: number, floors: number, gy = GY) {
  const { t, p } = k;
  const span = x1 - x0;
  for (let i = 0; i < floors; i++) {
    const yb = gy + i * FH;
    for (const px of [x0, x0 + span / 2 - 0.4, x1 - 0.8]) t.fillRect(px, yb, px + 0.8, yb + FH, Mat.Concrete);
    const gapAt = i % 2 ? x0 + 2 : x1 - 5;
    t.fillRect(x0, yb + FH - SLAB, gapAt, yb + FH, Mat.Concrete);
    t.fillRect(gapAt + 3, yb + FH - SLAB, x1, yb + FH, Mat.Concrete);
    k.ladder(gapAt + 0.4, gapAt + 2.6, yb, yb + FH + 1.1);
    t.fillRect(x0 + 0.8, yb + FH - SLAB - 0.25, x1 - 0.8, yb + FH - SLAB, Mat.Metal);
    if (i % 3 === 1) t.bgRect(x0 + 0.8, yb, x0 + span / 2, yb + FH, 8);
    if (i % 2 === 0) p.add('crate', x0 + 4 + (i % 3) * 3, yb, -0.9, { anchor: [x0 + 4 + (i % 3) * 3, yb - 0.2] });
    if (i % 3 === 0) p.add('cone', x0 + span * 0.6, yb, -0.4, { anchor: [x0 + span * 0.6, yb - 0.2] });
    k.lamp(x0 + span * 0.5 + 2, yb + FH - SLAB);
  }
  return gy + floors * FH;
}
/** Tower crane: lattice mast with a ladder, a jib, and a swinging load platform. */
function mastCrane(k: Kit, mastX: number, top: number, jib0: number, jib1: number, gy = GY, period = 18) {
  const { t, p } = k;
  t.fillRect(mastX - 0.75, gy, mastX + 0.75, top, Mat.Metal);
  t.fillRect(jib0, top, jib1, top + 0.8, Mat.Metal);
  for (let y = gy + 1; y < top; y += 2) p.add('craneSeg', mastX, y, -0.9, { anchor: null, s: [1.4, 1, 1] });
  for (let x = jib0 + 1; x < jib1; x += 2) p.add('craneSeg', x, top + 0.4, -0.9, { anchor: null, rz: Math.PI / 2 });
  k.ladder(mastX + 0.78, mastX + 1.9, gy, top + 1.2, false);
  plat(k, 'crane', jib0 + 3, top - 12, jib1 - 3, top - 12, period, 4.2, 0.3);
  crate(k, jib1 - 2, top + 0.9);
}
/** Stack of steel shipping containers (solid terrain, tinted). */
function containers(k: Kit, x: number, gy: number, stack: number[], tints = [3, 6, 1, 4]) {
  stack.forEach((h, i) => {
    for (let j = 0; j < h; j++) {
      const x0 = x + i * 6.2, y0 = gy + j * 2.6;
      k.t.fillRect(x0, y0, x0 + 6, y0 + 2.5, Mat.Metal, tints[(i + j) % tints.length]);
      k.t.bgRect(x0 + 0.3, y0 + 0.3, x0 + 5.7, y0 + 2.2, 8);
    }
  });
}
/** Plateau island rising from the sea bed with sloped shores. */
function island(k: Kit, x0: number, x1: number, gy: number) {
  k.t.fillPoly([[x0, 2.5], [x1, 2.5], [x1 - 3, gy - 3], [x1 - 7, gy], [x0 + 7, gy], [x0 + 3, gy - 3]], Mat.Rock);
  k.t.fillRect(x0 + 7, gy - 0.5, x1 - 7, gy, Mat.Stone);
}
function stalls(k: Kit, x0: number, x1: number, y: number, step = 3.4) {
  for (let x = x0; x < x1; x += step) deco(k, 'stall', x, y, -0.9);
}
function neon(k: Kit, x0: number, x1: number, y: number, alt = false) {
  k.p.add(alt ? 'neonBarB' : 'neonBar', (x0 + x1) / 2, y, ZB + 0.15, { anchor: [(x0 + x1) / 2, y], s: [(x1 - x0) / 3, 1, 1] });
}
function sign(k: Kit, name: string, x: number, y: number) {
  k.p.add(name, x, y, ZB + 0.12, { anchor: [x, y + 0.6] });
}
function hangers(k: Kit, x0: number, x1: number, yCeil: number) {
  for (let x = x0; x < x1; x += 2.6) k.p.add('lanternHang', x, yCeil - 0.7, -0.4, { anchor: [x, yCeil + 0.1] });
}

// ---------------------------------------------------------------- 2 · Kadıköy Çarşısı
function buildKadikoy(t: Terrain, p: Props): MapData {
  const k = makeKit(t, p, 1606, 'Kadıköy Çarşısı');
  base(k);
  // underground metro line + three stairwells
  tunnel(k, 14, 286, 8, 13.4, 6);
  t.fillRect(14, 7.5, 286, 8, Mat.Concrete);
  for (let x = 15; x < 286; x += 1) p.add('rail', x, 8, -0.2, { anchor: [x, 7.8] });
  for (const px of [60, 110, 190, 240]) { t.fillRect(px - 0.8, 8, px + 0.8, 13.4, Mat.Stone); p.add('pillarCap', px, 12.4, ZB + 0.8, { anchor: [px, 13] }); }
  p.add('train', 140, 8, -0.1, { anchor: [140, 7.8] }); p.add('trainWin', 140, 10.6, 1.06, { anchor: [140, 7.8] });
  for (const x of [30, 85, 165, 215, 265]) k.lamp(x, 13.3);
  shaft(k, 27, 30, 8, GY); shaft(k, 148, 151, 8, GY); shaft(k, 262, 265, 8, GY);
  // sealed maintenance room
  tunnel(k, 92, 100, 2.6, 6.8, 3); crate(k, 96, 2.6);

  k.building({ x0: 8, x1: 25, floors: 4, tint: 7, shop: 'lokanta', balconyR: [1, 2], doorL: false });
  // covered market hall (tile roof on stone pillars) with stalls
  for (const px of [32, 40, 48, 56, 63.2]) t.fillRect(px, GY, px + 0.8, GY + 7.5, Mat.Stone);
  t.fillPoly([[31, GY + 7.5], [65, GY + 7.5], [65, GY + 8.1], [48, GY + 12.5], [31, GY + 8.1]], Mat.Tile);
  stalls(k, 34, 62, GY); sign(k, 'signPazar', 48, GY + 6.2); hangers(k, 33, 63, GY + 7.5);
  k.building({ x0: 67, x1: 85, floors: 6, tint: 2, shop: 'kahve', stairs: true, balconyL: [2, 4], roof: 'tile' });
  k.building({ x0: 87, x1: 99, floors: 5, tint: 4, roof: 'flat', balconyR: [1, 3] });
  for (const x of [101.5, 105.5]) deco(k, 'tree', x, GY);
  pad(k, 103.5, GY, 24);
  const tC = k.building({ x0: 108, x1: 132, floors: 9, tint: 6, stairs: true, tank: true, flag: true, balconyL: [2, 5, 7], balconyR: [1, 4, 6] });
  k.building({ x0: 134, x1: 146, floors: 4, tint: 1, roof: 'tile' });
  t.fillRect(146, GY + FH * 3 - 0.4, 152, GY + FH * 3, Mat.Wood);
  k.building({ x0: 152, x1: 170, floors: 7, tint: 5, stairs: true, hidden: 6, balconyR: [2, 4] });
  stalls(k, 173, 190, GY); k.stringLights(170, GY + FH * 1.6, 192, GY + FH * 1.6);
  const tO = k.building({ x0: 192, x1: 214, floors: 10, tint: 3, stairs: true, tank: true, balconyL: [3, 6, 8], balconyR: [2, 5] });
  sign(k, 'signOtel', 203, GY + FH * 9 + 1.6);
  k.building({ x0: 216, x1: 228, floors: 5, tint: 7, roof: 'flat' });
  k.building({ x0: 230, x1: 250, floors: 6, tint: 2, shop: 'lokanta', stairs: true, balconyR: [1, 3] });
  k.building({ x0: 252, x1: 268, floors: 3, tint: 4, roof: 'flat' });
  sign(k, 'signBalik', 260, GY + 2.2); stalls(k, 254, 267, GY + FH * 3);
  k.building({ x0: 271, x1: 291, floors: 5, tint: 1, roof: 'tile', balconyL: [2], doorR: false });
  t.fillRect(118, tC + 14, 126, tC + 14.6, Mat.Metal); crate(k, 122, tC + 14.7);
  t.fillRect(196, tO + 8, 204, tO + 8.6, Mat.Metal); crate(k, 200, tO + 8.7);
  pad(k, 215, GY + FH * 5, 22);
  lamps(k, [27, 66, 100, 133, 171, 191, 229, 251, 269], GY);
  k.stringLights(85, GY + FH * 3.2, 87, GY + FH * 3.2); k.stringLights(132, GY + FH * 2.6, 134, GY + FH * 2.6);
  p.add('laundry', 149, GY + FH * 3.6, -1.1, { anchor: [146.3, GY + FH * 3.6] });
  return k.finish();
}

// ---------------------------------------------------------------- 3 · Balat Yokuşu
function buildBalat(t: Terrain, p: Props): MapData {
  const k = makeKit(t, p, 1700, 'Balat Yokuşu');
  base(k, GY, 6, W - 6, Mat.Stone);
  const steps: [number, number, number][] = [[58, 112, 22], [112, 164, 28.5], [164, 214, 35], [214, 254, 28.5], [254, 294, 21.5]];
  for (const [a, b, gy] of steps) terrace(k, a, b, gy);
  // ladders up each retaining wall (beside it, in the open) + stairs on the way down
  k.ladder(55.8, 57.6, GY, 22 + 1.1); k.ladder(109.8, 111.6, 22, 28.5 + 1.1); k.ladder(161.8, 163.6, 28.5, 35 + 1.1);
  k.ladder(214.4, 216.2, 28.5, 35 + 1.1); k.ladder(254.4, 256.2, 21.5, 28.5 + 1.1); k.ladder(294.2, 296, GY, 21.5 + 1.1, false);
  pad(k, 52, GY, 21); pad(k, 158, 28.5, 22);
  // cistern under the hill (old vaults half in water)
  for (let x = 66; x < 206; x += 12) {
    k.arch(x, x + 10, 7.5, 7.5, 8);
    t.clearRect(x + 9.5, 7.5, x + 12.5, 9.8);
    p.add('pillarCap', x + 11, 7.5 + 7.5 - 4.6, ZB + 0.8, { anchor: [x + 11, 7.5 + 5] });
    k.lamp(x + 5, 15);
  }
  t.fillRect(64, 7, 208, 7.5, Mat.Stone);
  shaft(k, 62, 65, 7.5, 22); shaft(k, 203, 206, 7.5, 35);
  tunnel(k, 230, 240, 12, 16, 3); crate(k, 235, 12);
  // narrow colourful houses up the slope
  k.building({ x0: 8, x1: 20, floors: 4, tint: 3, roof: 'tile', balconyR: [1, 2], doorL: false });
  k.building({ x0: 22, x1: 33, floors: 5, tint: 1, roof: 'tile', balconyR: [3] });
  k.building({ x0: 35, x1: 53, floors: 4, tint: 6, shop: 'kahve', stairs: true });
  k.building({ x0: 61, x1: 72, floors: 5, tint: 2, roof: 'tile', gy: 22, balconyL: [2] });
  k.building({ x0: 74, x1: 85, floors: 6, tint: 4, roof: 'flat', gy: 22, tank: true });
  k.building({ x0: 87, x1: 107, floors: 4, tint: 5, roof: 'tile', gy: 22, stairs: true, balconyR: [1, 3] });
  k.building({ x0: 115, x1: 126, floors: 4, tint: 7, roof: 'tile', gy: 28.5, mat: Mat.Wood });
  k.building({ x0: 128, x1: 146, floors: 6, tint: 3, gy: 28.5, stairs: true, flag: true, balconyL: [2, 4] });
  k.building({ x0: 148, x1: 159, floors: 3, tint: 1, roof: 'flat', gy: 28.5, hidden: 2 });
  k.building({ x0: 167, x1: 178, floors: 5, tint: 6, roof: 'tile', gy: 35, mat: Mat.Wood, balconyR: [2] });
  k.building({ x0: 180, x1: 198, floors: 7, tint: 2, gy: 35, stairs: true, tank: true, balconyL: [3, 5] });
  k.building({ x0: 200, x1: 211, floors: 3, tint: 4, roof: 'tile', gy: 35 });
  k.building({ x0: 218, x1: 236, floors: 5, tint: 5, gy: 28.5, stairs: true, shop: 'lokanta', balconyR: [1, 3] });
  k.building({ x0: 238, x1: 250, floors: 4, tint: 7, roof: 'tile', gy: 28.5, mat: Mat.Wood });
  k.building({ x0: 258, x1: 270, floors: 4, tint: 3, roof: 'tile', gy: 21.5 });
  k.building({ x0: 272, x1: 290, floors: 6, tint: 1, gy: 21.5, stairs: true, balconyL: [2, 4], roof: 'flat', tank: true });
  sign(k, 'signMahalle', 44, GY + 2.2);
  for (const [x, y] of [[57, GY], [111, 22], [163.5, 28.5], [213, 35], [253, 28.5]] as [number, number][]) k.streetLamp(x - 2.5, y);
  for (const [a, b, y] of [[33, 35, GY + FH * 2.4], [72, 74, 22 + FH * 2.6], [126, 128, 28.5 + FH * 2.2], [178, 180, 35 + FH * 2.5], [236, 238, 28.5 + FH * 2.5]] as [number, number, number][]) k.stringLights(a, y, b, y);
  p.add('laundry', 34, GY + FH * 3.4, -1.1, { anchor: [33.3, GY + FH * 3.4] });
  p.add('laundry', 179, 35 + FH * 3.4, -1.1, { anchor: [178.3, 35 + FH * 3.4] });
  t.fillRect(140, 70, 147, 70.6, Mat.Metal); crate(k, 143.5, 70.7);
  return k.finish();
}

// ---------------------------------------------------------------- 4 · Karaköy Limanı
function buildKarakoy(t: Terrain, p: Props): MapData {
  const k = makeKit(t, p, 1895, 'Karaköy Limanı');
  base(k, GY, 6, W - 6, Mat.Concrete);
  // harbour basin in the middle (real water), quay walls
  t.clearRect(118, 2.5, 194, GY); t.bgRect(118, 2.5, 194, GY, 8);
  t.fillRect(116, 2.5, 118, GY, Mat.Stone); t.fillRect(194, 2.5, 196, GY, Mat.Stone);
  k.ladder(118.2, 119.6, 6, GY + 1.1); k.ladder(192.4, 193.8, 6, GY + 1.1);
  // docked freighter: steel hull with a hold, deck house
  t.fillPoly([[132, 3.5], [176, 3.5], [180, 14], [180, 15], [128, 15], [128, 14]], Mat.Metal, 3);
  tunnel(k, 136, 168, 6.5, 12.5, 8);
  t.fillRect(128, 14.6, 180, 15, Mat.Wood);
  k.ladder(150, 151.6, 6.5, 15 + 1.1);
  k.building({ x0: 162, x1: 176, floors: 3, tint: 7, roof: 'flat', gy: 15, doorR: false, vines: false });
  t.fillRect(172, 15 + FH * 3, 173, 15 + FH * 3 + 6, Mat.Metal);
  crate(k, 152, 6.5);
  plat(k, 'barge', 121, 7, 126, 7, 9, 5);
  plat(k, 'barge', 184, 7, 190, 7, 11, 5, 0.5);
  for (const x of [114, 198]) deco(k, 'bollard', x, GY);
  // gantry crane over the basin
  t.fillRect(112, GY, 113.5, 52, Mat.Metal); t.fillRect(198.5, GY, 200, 52, Mat.Metal);
  t.fillRect(110, 52, 202, 53.2, Mat.Metal);
  for (let y = GY + 1; y < 52; y += 2) { p.add('craneSeg', 112.75, y, -0.9, { anchor: null }); p.add('craneSeg', 199.25, y, -0.9, { anchor: null }); }
  k.ladder(113.6, 114.9, GY, 53.2 + 1.1, false); k.ladder(197.1, 198.4, GY, 53.2 + 1.1, false);
  plat(k, 'crane', 124, 44, 188, 44, 20, 4.4);
  crate(k, 156, 53.3);
  // warehouses + offices on the left quay
  k.building({ x0: 8, x1: 28, floors: 4, tint: 8, roof: 'flat', mat: Mat.Brick, stairs: true, doorL: false, vines: false });
  sign(k, 'signDepo', 18, GY + FH * 4 - 1.6);
  containers(k, 32, GY, [3, 2, 4, 1]);
  k.building({ x0: 58, x1: 76, floors: 8, tint: 6, stairs: true, tank: true, balconyR: [2, 5] });
  containers(k, 80, GY, [1, 2]);
  k.building({ x0: 94, x1: 110, floors: 5, tint: 3, roof: 'tile', shop: 'lokanta', balconyL: [2, 3] });
  // right quay: container yard, crane, customs house
  containers(k, 203, GY, [2, 4, 3, 1, 2], [6, 1, 3, 4]);
  mastCrane(k, 240, 78, 206, 248);
  k.building({ x0: 246, x1: 266, floors: 6, tint: 1, stairs: true, flag: true, balconyL: [2, 4], roof: 'tile' });
  containers(k, 268, GY, [2, 3, 1]);
  sign(k, 'signIskele', 287, GY + 3); deco(k, 'bollard', 290, GY);
  pad(k, 30, GY, 22); pad(k, 91, GY, 23);
  lamps(k, [29.5, 56, 78, 111, 201, 245, 267], GY);
  for (const x of [125, 186]) deco(k, 'boat', x, 5.6, 1.2, 1, 0);
  return k.finish();
}

// ---------------------------------------------------------------- 5 · Boğaz Köprüsü
function buildBogaz(t: Terrain, p: Props): MapData {
  const k = makeKit(t, p, 1973, 'Boğaz Köprüsü');
  t.fillRect(0, 0, W, 2.5, Mat.Bedrock);
  // shores
  t.fillPoly([[0, 2.5], [52, 2.5], [44, 14], [36, 20], [0, 22]], Mat.Rock);
  t.fillPoly([[W, 2.5], [W - 52, 2.5], [W - 44, 14], [W - 36, 20], [W, 22]], Mat.Rock);
  t.fillRect(6, 21.5, 36, 22, Mat.Stone); t.fillRect(W - 36, 21.5, W - 6, 22, Mat.Stone);
  k.building({ x0: 8, x1: 22, floors: 3, tint: 7, gy: 22, mat: Mat.Wood, roof: 'tile', balconyR: [1], doorL: false });
  k.building({ x0: W - 22, x1: W - 8, floors: 3, tint: 2, gy: 22, mat: Mat.Wood, roof: 'tile', balconyL: [1], doorR: false });
  deco(k, 'cypress', 27, 22); deco(k, 'cypress', W - 27, 22); deco(k, 'tree', 32, 22); deco(k, 'tree', W - 31, 22);
  // deck (road + steel underside) with approach piers
  const DY = 40;
  t.fillRect(26, DY - 0.9, W - 26, DY - 0.4, Mat.Metal);
  t.fillRect(26, DY - 0.4, W - 26, DY, Mat.Asphalt);
  for (const px of [30, W - 31]) t.fillRect(px, 20, px + 1.2, DY - 0.9, Mat.Concrete);
  k.ladder(33, 34.6, 22, DY + 1.1); k.ladder(W - 34.6, W - 33, 22, DY + 1.1);
  // maintenance walkway under the deck
  t.fillRect(80, 31.6, 220, 32, Mat.Metal);
  for (const x of [100, 150, 200]) k.ladder(x, x + 1.4, 32, DY + 1.1, false);
  // towers with hollow ladder shafts and cross beams
  for (const tx of [70, 224]) {
    for (const lx of [tx, tx + 5]) t.fillRect(lx, 2.5, lx + 1.6, 80, Mat.Concrete);
    t.fillRect(tx, DY + 14, tx + 6.6, DY + 15.2, Mat.Concrete);
    t.fillRect(tx, 76, tx + 6.6, 80, Mat.Concrete);
    t.fillRect(tx, 24, tx + 6.6, 25.2, Mat.Concrete);
    k.ladder(tx + 1.7, tx + 4.9, 25.2, 80 + 1.1);
    crate(k, tx + 3.3, 80.1);
    k.lamp(tx + 3.3, 76);
  }
  // decorative suspension cables
  const cable = (x0: number, y0: number, x1: number, y1: number, sag: number) => {
    const n = Math.floor((x1 - x0) / 2);
    for (let i = 0; i <= n; i++) {
      const tt = i / n, x = x0 + (x1 - x0) * tt, y = y0 + (y1 - y0) * tt - Math.sin(tt * Math.PI) * sag;
      p.add('stringBulb', x, y, -1.3, { anchor: null });
      if (i % 2 === 0 && y > DY + 1) p.add('cable', x, (y + DY) / 2, -1.3, { anchor: [x, DY - 0.2], s: [1, y - DY, 1] });
    }
  };
  cable(77, 79, 224, 79, 37); cable(26, DY + 1, 70, 79, -6); cable(230.6, 79, W - 26, DY + 1, -6);
  // traffic stuck on the bridge (decor) + floating buoys and a boat taxi
  for (const [x, n] of [[96, 0], [128, 1], [176, 0], [205, 1]] as [number, number][]) deco(k, n ? 'containerB' : 'container', x, DY, -0.6, [1, 0.85, 0.6]);
  plat(k, 'barge', 60, 7, 240, 7, 34, 6);
  for (const x of [110, 160, 190]) deco(k, 'buoy', x, 5.2, 0.4);
  pad(k, 150, DY, 23); pad(k, 45, 22, 24); pad(k, W - 45, 22, 24);
  for (const x of [55, 115, 185, 245]) k.streetLamp(x, DY);
  t.fillRect(146, 70, 154, 70.6, Mat.Metal); crate(k, 150, 70.7);
  return k.finish();
}

// ---------------------------------------------------------------- 6 · Kapalı Çarşı
function buildCarsi(t: Terrain, p: Props): MapData {
  const k = makeKit(t, p, 1461, 'Kapalı Çarşı');
  base(k, GY, 6, W - 6, Mat.Stone);
  const X0 = 22, X1 = 278, LV = 12, N = 3;
  // cistern below
  for (let x = 30; x < 270; x += 10) { k.arch(x, x + 9, 7.5, 7, 8); t.clearRect(x + 8.5, 7.5, x + 10.5, 9.6); }
  t.fillRect(28, 7, 272, 7.5, Mat.Stone);
  for (let x = 35; x < 270; x += 30) k.lamp(x, 14.4);
  shaft(k, 24, 27, 7.5, GY); shaft(k, 273, 276, 7.5, GY);
  // vaulted galleries: solid stone mass carved into bays, three levels
  t.fillRect(X0, GY, X1, GY + LV * N, Mat.Stone, 7);
  for (let lv = 0; lv < N; lv++) {
    const y0 = GY + lv * LV;
    for (let x = X0 + 1.2, b = 0; x + 11 <= X1 - 1.2; x += 12, b++) {
      k.arch(x, x + 11, y0, 10, (lv + b) % 2 ? 7 : 1);
      t.clearRect(x + 10.5, y0, x + 12.5, y0 + 2.7);
      if ((b + lv) % 3 === 0 && lv < N - 1) {
        t.clearRect(x + 1, y0 + 10, x + 3, y0 + LV);
        k.ladder(x + 1.2, x + 2.8, y0, y0 + LV + 1.1);
      }
      if (b % 2 === 0) stalls(k, x + 2.5, x + 9, y0, 3.3);
      else { p.add('carpetHang', x + 5.5, y0 + 3, ZB + 0.15, { anchor: [x + 5.5, y0 + 4] }); p.add('bench', x + 5.5, y0, -1, { anchor: [x + 5.5, y0 - 0.2] }); }
      p.add('lanternHang', x + 5.5, y0 + 9, -0.4, { anchor: [x + 5.5, y0 + 9.8] });
      if (b % 3 === 1) k.lamp(x + 5.5, y0 + 9.9);
      if (lv === 1 && b === 9) crate(k, x + 5.5, y0);
    }
  }
  t.clearRect(X0, GY, X0 + 1.3, GY + 2.7); t.clearRect(X1 - 1.3, GY, X1, GY + 2.7);
  sign(k, 'signCarsi', X0 + 7, GY + 7.6); sign(k, 'signHan', X1 - 7, GY + 7.6);
  // domes on the roof
  const top = GY + LV * N;
  for (let x = X0 + 7; x < X1 - 4; x += 12) t.fillCircle(x, top, 3.4, Mat.Tile, 8);
  for (const x of [X0 + 67, X0 + 163]) { t.fillCircle(x, top, 7, Mat.Stone, 8); t.fillRect(x - 0.4, top + 7, x + 0.4, top + 9, Mat.Metal); }
  k.ladder(X0 - 2.2, X0 - 0.4, GY, top + 1.1, true); k.ladder(X1 + 0.4, X1 + 2.2, GY, top + 1.1, true);
  crate(k, X0 + 67, top + 9.1);
  // outskirts
  k.building({ x0: 7, x1: 19, floors: 3, tint: 2, roof: 'tile', doorL: false });
  k.building({ x0: 281, x1: 293, floors: 3, tint: 6, roof: 'tile', doorR: false });
  pad(k, 20.5, GY, 25); pad(k, 279.5, GY, 25);
  t.fillRect(146, 76, 154, 76.6, Mat.Metal); crate(k, 150, 76.7);
  return k.finish();
}

// ---------------------------------------------------------------- 7 · Sultanahmet Meydanı
function buildSultanahmet(t: Terrain, p: Props): MapData {
  const k = makeKit(t, p, 1616, 'Sultanahmet Meydanı');
  base(k, GY, 6, W - 6, Mat.Stone);
  // cistern under the square
  for (let x = 88; x < 212; x += 8) { k.arch(x, x + 7, 7.5, 6.5, 8); t.clearRect(x + 6.5, 7.5, x + 8.5, 9.6); k.lamp(x + 3.5, 13.9); }
  t.fillRect(86, 7, 214, 7.5, Mat.Stone);
  shaft(k, 84, 87, 7.5, GY); shaft(k, 213, 216, 7.5, GY);
  // old bath-house complex with a great hollow dome
  const hx0 = 12, hx1 = 78, hTop = GY + 3 * FH;
  // domes first (circles), then re-solidify the block below the roof line, then carve the rooms
  t.fillCircle(45, hTop, 15, Mat.Stone, 7);
  t.fillCircle(45, hTop, 13.2, Mat.Empty); t.bgRect(31, hTop, 59, hTop + 13, 6);
  for (const x of [20, 70]) t.fillCircle(x, hTop, 5, Mat.Tile, 8);
  t.fillRect(44.6, hTop + 15, 45.4, hTop + 17, Mat.Metal);
  t.fillRect(hx0, GY - 5, hx1, hTop, Mat.Stone, 7);
  t.fillRect(hx0, GY - 5, hx1, GY - 0.5, Mat.Rock);
  for (let lv = 0; lv < 3; lv++) {
    const y0 = GY + lv * FH;
    for (let x = hx0 + 1, b = 0; x + 7 <= hx1 - 1; x += 8, b++) {
      t.clearRect(x, y0, x + 7, y0 + FH - 0.6); t.bgRect(x, y0, x + 7, y0 + FH, b % 2 ? 7 : 2);
      t.clearRect(x + 6.9, y0, x + 8.1, y0 + 2.4);
      if ((b + lv) % 3 === 1) k.ladder(x + 0.5, x + 2, y0, y0 + FH + 1.1);
      if (b % 2) k.lamp(x + 3.5, y0 + FH - 0.6);
    }
  }
  tunnel(k, 40, 50, 9, 13, 3); crate(k, 45, 9);
  k.ladder(32, 33.6, hTop, hTop + 9, false);
  crate(k, 45, hTop);
  // clock towers
  for (const cx of [9.5, 81]) {
    t.fillRect(cx - 1.5, GY, cx + 1.5, 62, Mat.Stone, 7);
    t.fillRect(cx - 2.6, 54, cx + 2.6, 54.6, Mat.Stone, 7);
    t.fillPoly([[cx - 1.8, 62], [cx + 1.8, 62], [cx, 67]], Mat.Tile);
    p.add('clock', cx, 58, 1.7, { anchor: [cx, 58] });
    k.ladder(cx + 1.6, cx + 2.6, GY, 54.6 + 1.1, false);
  }
  // park, obelisk, fountain, trees
  t.fillRect(118, GY, 120, 46, Mat.Stone, 8); t.fillPoly([[117.6, 46], [120.4, 46], [119, 49]], Mat.Stone, 8);
  t.fillRect(146, GY, 154, GY + 2.2, Mat.Stone, 7); t.fillCircle(150, GY + 2.2, 3, Mat.Tile, 6);
  for (const x of [96, 103, 110, 127, 134, 141, 160, 168]) deco(k, x % 2 ? 'tree' : 'cypress', x, GY);
  for (const x of [100, 138, 164]) deco(k, 'bench', x, GY);
  pad(k, 124, GY, 26); pad(k, 175, GY, 22);
  // wooden konaks and a hotel
  k.building({ x0: 180, x1: 194, floors: 4, tint: 3, mat: Mat.Wood, roof: 'tile', balconyR: [1, 2] });
  k.building({ x0: 196, x1: 214, floors: 5, tint: 7, mat: Mat.Wood, roof: 'tile', stairs: true, balconyL: [2, 3] });
  const tH = k.building({ x0: 217, x1: 240, floors: 11, tint: 7, stairs: true, tank: true, roof: 'flat', balconyR: [3, 6, 9], shop: 'kahve' });
  sign(k, 'signOtel', 228.5, tH - 1.6);
  k.building({ x0: 243, x1: 256, floors: 4, tint: 1, mat: Mat.Wood, roof: 'tile', hidden: 3 });
  k.building({ x0: 259, x1: 277, floors: 6, tint: 2, shop: 'lokanta', stairs: true, balconyL: [2, 4], roof: 'tile' });
  k.building({ x0: 279, x1: 292, floors: 3, tint: 4, mat: Mat.Wood, roof: 'tile', doorR: false });
  for (const [a, b] of [[240, 243], [256, 259]] as [number, number][]) k.stringLights(a, GY + FH * 2.5, b, GY + FH * 2.5);
  lamps(k, [90, 115, 145, 178, 215, 257], GY);
  t.fillRect(146, 66, 154, 66.6, Mat.Metal); crate(k, 150, 66.7);
  return k.finish();
}

// ---------------------------------------------------------------- 8 · Eminönü İskelesi
function buildEminonu(t: Terrain, p: Props): MapData {
  const k = makeKit(t, p, 1660, 'Eminönü İskelesi');
  t.fillRect(0, 0, W, 2.5, Mat.Bedrock);
  base(k, GY, 6, 122, Mat.Stone);
  // underpass + sealed store
  tunnel(k, 14, 112, 8, 12.8, 6); t.fillRect(14, 7.5, 112, 8, Mat.Stone);
  for (const x of [30, 60, 90]) k.lamp(x, 12.7);
  shaft(k, 22, 25, 8, GY); shaft(k, 104, 107, 8, GY);
  tunnel(k, 64, 72, 2.6, 6.6, 3); crate(k, 68, 2.6);
  // great han (brick) with a courtyard
  const hTop = k.building({ x0: 8, x1: 34, floors: 5, tint: 3, mat: Mat.Brick, stairs: true, tank: true, roof: 'flat', doorL: false, balconyR: [2, 4] });
  sign(k, 'signHan', 21, GY + FH - SLAB - 0.7);
  k.building({ x0: 36, x1: 52, floors: 4, tint: 1, roof: 'tile', balconyR: [1, 3] });
  // spice arcade with stalls
  for (const px of [55, 63, 71, 79, 87]) t.fillRect(px, GY, px + 0.8, GY + 6.5, Mat.Stone);
  t.fillRect(54, GY + 6.5, 89, GY + 7.3, Mat.Stone, 7);
  for (let x = 58; x < 88; x += 8) t.fillCircle(x + 1, GY + 7.3, 2.4, Mat.Tile, 8);
  stalls(k, 57, 87, GY); hangers(k, 56, 88, GY + 6.5); sign(k, 'signPazar', 71, GY + 5.4);
  k.building({ x0: 91, x1: 113, floors: 8, tint: 6, stairs: true, flag: true, balconyL: [2, 5], roof: 'tile' });
  // clock tower on the quay
  t.fillRect(115.5, GY, 118.5, 44, Mat.Stone, 7); t.fillPoly([[115, 44], [119, 44], [117, 48]], Mat.Tile);
  p.add('clock', 117, 40, 1.7, { anchor: [117, 40] }); k.ladder(118.6, 119.8, GY, 44 + 1.1, false); crate(k, 117, 48.1);
  // piers on wooden stilts over the water
  const PY = 10;
  const pier = (x0: number, x1: number) => {
    t.fillRect(x0, PY - 0.5, x1, PY, Mat.Wood);
    for (let x = x0 + 1; x < x1; x += 6) t.fillRect(x, 2.5, x + 0.5, PY - 0.5, Mat.Wood);
  };
  pier(122, 200); pier(245, 296);
  k.ladder(120.2, 121.8, PY, GY + 1.1);
  // ferry shuttle between the piers + a fishing boat
  plat(k, 'barge', 205, PY - 0.3, 240, PY - 0.3, 14, 8);
  deco(k, 'boat', 215, 5.6, 1.2); deco(k, 'boat', 160, 5.6, 1.6);
  // terminal buildings on the piers
  k.building({ x0: 132, x1: 154, floors: 4, tint: 6, gy: PY, stairs: true, roof: 'tile', balconyR: [1, 2] });
  sign(k, 'signIskele', 143, PY + FH * 4 + 1.2);
  k.building({ x0: 160, x1: 172, floors: 3, tint: 7, gy: PY, roof: 'flat', mat: Mat.Wood });
  stalls(k, 176, 196, PY); sign(k, 'signBalik', 186, PY + 3.4);
  k.building({ x0: 250, x1: 270, floors: 7, tint: 5, gy: PY, stairs: true, tank: true, balconyL: [2, 4] });
  k.building({ x0: 274, x1: 292, floors: 4, tint: 2, gy: PY, roof: 'tile', shop: 'lokanta', doorR: false });
  for (const x of [125, 198, 247]) deco(k, 'bollard', x, PY);
  pad(k, 128, PY, 25); pad(k, 198, PY, 24);
  lamps(k, [35, 53, 89, 114], GY); lamps(k, [157, 174, 272], PY);
  k.stringLights(154, PY + FH * 2.2, 160, PY + FH * 2.2);
  t.fillRect(220, 40, 228, 40.6, Mat.Metal); crate(k, 224, 40.7);
  void hTop;
  return k.finish();
}

// ---------------------------------------------------------------- 9 · Beyoğlu Gecesi
function buildBeyoglu(t: Terrain, p: Props): MapData {
  const k = makeKit(t, p, 1875, 'Beyoğlu Gecesi');
  base(k);
  // funicular tunnel rising under the street, with a moving car
  t.fillPoly([[20, 5.5], [24, 5.5], [124, 12.5], [124, 15], [120, 15], [20, 8.8]], Mat.Empty);
  t.bgRect(20, 5.5, 124, 15, 6);
  for (let x = 22; x < 122; x += 2.4) t.fillRect(x, 5.5 + (x - 20) * 0.07 - 0.3, x + 2.4, 5.5 + (x - 20) * 0.07, Mat.Stair);
  plat(k, 'elevator', 26, 6.4, 118, 12.8, 22, 4);
  shaft(k, 120, 124, 12.5, GY);
  tunnel(k, 150, 290, 8, 12.8, 8); t.fillRect(150, 7.5, 290, 8, Mat.Concrete);
  for (let x = 151; x < 290; x += 1) p.add('rail', x, 8, -0.2, { anchor: [x, 7.8] });
  p.add('train', 200, 8, -0.1, { anchor: [200, 7.8] }); p.add('trainWin', 200, 10.6, 1.06, { anchor: [200, 7.8] });
  for (const x of [170, 230, 270]) k.lamp(x, 12.7);
  shaft(k, 152, 155, 8, GY); shaft(k, 284, 287, 8, GY);
  tunnel(k, 60, 68, 11.5, 14.8, 3); crate(k, 64, 11.5);
  // dense tall blocks with neon
  const blocks: [number, number, number, number][] = [
    [8, 22, 9, 5], [24, 36, 12, 3], [38.5, 56, 10, 6], [58, 70, 14, 2], [72.5, 92, 8, 7], [94, 106, 13, 1],
    [108.5, 128, 11, 4], [131, 143, 15, 5], [145.5, 162, 9, 2], [164, 176, 12, 6], [178.5, 198, 10, 3],
    [200, 212, 16, 7], [214.5, 232, 11, 1], [234, 246, 13, 4], [248.5, 268, 9, 2], [270, 292, 12, 5],
  ];
  blocks.forEach(([x0, x1, fl, tint], i) => {
    const top = k.building({ x0, x1, floors: fl, tint, stairs: x1 - x0 > 17, tank: i % 3 === 0, roof: i % 2 ? 'flat' : 'tile', balconyL: i % 2 ? [3, 7] : [2, 5, 9], balconyR: i % 2 ? [2, 6, 10] : [4, 8], hidden: i === 7 ? 10 : undefined, doorL: i !== 0, doorR: i !== blocks.length - 1, shop: i === 4 ? 'kahve' : i === 10 ? 'lokanta' : undefined });
    for (let f = 2; f < fl; f += 3) neon(k, x0 + 1, x1 - 1, GY + f * FH + 0.4, (i + f) % 2 === 0);
    if (i % 4 === 1) sign(k, i % 8 === 1 ? 'signNeon' : 'signOtel', (x0 + x1) / 2, top - FH + 1.4);
    void top;
  });
  for (let i = 0; i < blocks.length - 1; i++) {
    const [, a] = blocks[i], [b] = blocks[i + 1];
    const y = GY + FH * (2 + (i % 4)) + 0.6;
    k.stringLights(a, y, b, y);
  }
  pad(k, 37.2, GY, 22); pad(k, 129.7, GY, 24); pad(k, 213.2, GY, 24); pad(k, 247.2, GY, 22);
  lamps(k, [23, 57, 107, 144, 177, 233, 269], GY);
  t.fillRect(196, 84, 204, 84.6, Mat.Metal); crate(k, 200, 84.7);
  return k.finish();
}

// ---------------------------------------------------------------- 10 · Üsküdar Sahili
function buildUskudar(t: Terrain, p: Props): MapData {
  const k = makeKit(t, p, 1550, 'Üsküdar Sahili');
  base(k, GY, 6, W - 6, Mat.Stone);
  // bay with a rocky islet and its small lighthouse
  t.clearRect(146, 2.5, 222, GY); t.bgRect(146, 2.5, 222, GY, 8);
  t.fillRect(144, 2.5, 146, GY, Mat.Stone); t.fillRect(222, 2.5, 224, GY, Mat.Stone);
  k.ladder(146.2, 147.6, 6, GY + 1.1); k.ladder(220.4, 221.8, 6, GY + 1.1);
  t.fillPoly([[172, 2.5], [196, 2.5], [192, 11], [176, 11]], Mat.Rock);
  t.fillRect(177, 10.5, 191, 11, Mat.Stone);
  t.fillRect(181.5, 11, 186.5, 30, Mat.Stone, 7); tunnel(k, 182.5, 185.5, 11, 28.6, 7);
  k.ladder(182.7, 185.3, 11, 30 + 1.1); t.clearRect(181.5, 11, 182.5, 13.4);
  t.fillRect(180.5, 30, 187.5, 30.6, Mat.Metal); t.fillPoly([[181.5, 34], [186.5, 34], [184, 37]], Mat.Tile, 3);
  p.light(184, 32, 0.5, 0xfff0b0, 8, 20, [184, 30.8]); p.add('bulb', 184, 32, 0.4, { anchor: [184, 30.8], s: 3 });
  for (const x of [178.2, 189.8]) t.fillRect(x, 30.6, x + 0.3, 34, Mat.Metal);
  crate(k, 184, 30.7);
  plat(k, 'barge', 150, 7, 170, 7, 12, 5); plat(k, 'barge', 198, 7, 218, 7, 13, 5, 0.4);
  for (const x of [160, 208]) deco(k, 'buoy', x, 5.2, 0.6);
  // underground passage on the left
  tunnel(k, 14, 136, 8, 12.8, 6); t.fillRect(14, 7.5, 136, 8, Mat.Stone);
  shaft(k, 18, 21, 8, GY); shaft(k, 132, 135, 8, GY);
  for (const x of [40, 75, 110]) k.lamp(x, 12.7);
  tunnel(k, 240, 250, 9, 13, 3); crate(k, 245, 9);
  // town: market, mansions on the shore (wood)
  k.building({ x0: 8, x1: 22, floors: 4, tint: 2, roof: 'tile', doorL: false, balconyR: [1, 2] });
  stalls(k, 25, 42, GY); sign(k, 'signPazar', 33, GY + 3.6);
  k.building({ x0: 45, x1: 66, floors: 7, tint: 7, stairs: true, tank: true, balconyL: [2, 4], balconyR: [3, 5] });
  for (const x of [69, 73]) deco(k, 'cypress', x, GY);
  k.building({ x0: 76, x1: 90, floors: 5, tint: 4, roof: 'flat', shop: 'kahve' });
  k.building({ x0: 92, x1: 104, floors: 3, tint: 1, roof: 'tile', hidden: 2 });
  k.building({ x0: 107, x1: 124, floors: 3, tint: 3, mat: Mat.Wood, roof: 'tile', balconyR: [1, 2] });
  k.building({ x0: 126, x1: 142, floors: 4, tint: 7, mat: Mat.Wood, roof: 'tile', balconyR: [1, 2, 3] });
  k.building({ x0: 226, x1: 242, floors: 3, tint: 6, mat: Mat.Wood, roof: 'tile', balconyL: [1, 2] });
  sign(k, 'signIskele', 234, GY + 3);
  // terraced hillside on the right
  terrace(k, 256, 294, 25);
  k.ladder(254.2, 256, GY, 25 + 1.1);
  k.building({ x0: 244, x1: 254, floors: 4, tint: 2, roof: 'tile' });
  k.building({ x0: 258, x1: 276, floors: 6, tint: 5, gy: 25, stairs: true, tank: true, balconyL: [2, 4] });
  k.building({ x0: 279, x1: 292, floors: 4, tint: 1, gy: 25, roof: 'tile', doorR: false });
  pad(k, 143, GY, 26); pad(k, 225, GY, 26); pad(k, 105.5, GY, 22);
  lamps(k, [24, 44, 67, 91, 125, 243], GY);
  for (const x of [154, 214]) deco(k, 'boat', x, 5.6, 1.4);
  k.stringLights(142, GY + 5.5, 146, GY + 5.5); k.stringLights(222, GY + 5.5, 226, GY + 5.5);
  t.fillRect(100, 56, 108, 56.6, Mat.Metal); crate(k, 104, 56.7);
  return k.finish();
}

// ---------------------------------------------------------------- 11 · Ataşehir Şantiyesi
function buildAtasehir(t: Terrain, p: Props): MapData {
  const k = makeKit(t, p, 2024, 'Ataşehir Şantiyesi');
  base(k, GY, 6, W - 6, Mat.Concrete);
  // excavation pit with ramps
  t.fillPoly([[96, GY], [104, 8], [142, 8], [150, GY]], Mat.Empty); t.bgRect(96, 8, 150, GY, 8);
  t.fillRect(104, 7.5, 142, 8, Mat.Concrete);
  for (let x = 106; x < 140; x += 7) deco(k, 'crate', x, 8);
  crate(k, 123, 8); pad(k, 112, 8, 24); pad(k, 134, 8, 24);
  tunnel(k, 20, 60, 8, 12, 6); t.fillRect(20, 7.5, 60, 8, Mat.Concrete); shaft(k, 22, 25, 8, GY); k.lamp(40, 11.9);
  // two unfinished towers + scaffolds + elevators + cranes
  const t1 = site(k, 36, 76, 18);
  const t2 = site(k, 170, 204, 14);
  for (const [x0, top] of [[76, t1], [204, t2]] as [number, number][]) {
    for (let y = GY + FH; y < top - 1; y += FH) { t.fillRect(x0, y - 0.3, x0 + 5, y, Mat.Wood); p.add('scaffold', x0 + 2.6, y - FH, -0.3, { anchor: [x0 + 2.6, y - 0.1] }); }
  }
  plat(k, 'elevator', 84, GY + 0.5, 84, t1 - 2, 22, 3.2);
  plat(k, 'elevator', 212, GY + 0.5, 212, t2 - 2, 18, 3.2, 0.5);
  mastCrane(k, 92, 90, 60, 116, GY, 20);
  mastCrane(k, 160, 82, 136, 186, GY, 17);
  p.add('signInsaat', 56, GY + 2, ZB + 0.12, { anchor: null });
  // site offices (containers) and a finished glass tower
  containers(k, 8, GY, [2, 1, 2, 1], [8, 6, 8, 1]);
  containers(k, 152, GY, [1], [3]);
  const tg = k.building({ x0: 226, x1: 252, floors: 13, tint: 6, stairs: true, tank: true, roof: 'flat', balconyL: [3, 7, 11], balconyR: [2, 5, 9], vines: false });
  k.building({ x0: 256, x1: 274, floors: 6, tint: 8, roof: 'flat', shop: 'kahve', stairs: true });
  k.building({ x0: 277, x1: 292, floors: 4, tint: 7, roof: 'flat', doorR: false });
  for (const x of [88, 218, 254, 275]) deco(k, 'cone', x, GY, -0.4);
  pad(k, 165, GY, 22); pad(k, 219, GY, 24);
  lamps(k, [32, 94, 152, 214, 255, 276], GY);
  t.fillRect(235, tg + 6, 243, tg + 6.6, Mat.Metal); crate(k, 239, tg + 6.7);
  return k.finish();
}

// ---------------------------------------------------------------- 12 · Adalar
function buildAdalar(t: Terrain, p: Props): MapData {
  const k = makeKit(t, p, 1846, 'Adalar');
  t.fillRect(0, 0, W, 2.5, Mat.Bedrock);
  const isl: [number, number, number][] = [[2, 72, 20], [88, 146, 26], [164, 228, 18], [244, 298, 24]];
  for (const [a, b, gy] of isl) island(k, a, b, gy);
  // ferries between the islands + piers
  plat(k, 'barge', 70, 7, 90, 7, 11, 5);
  plat(k, 'barge', 144, 7, 166, 7, 12, 5, 0.3);
  plat(k, 'barge', 226, 7, 246, 7, 11, 5, 0.6);
  for (const [x0, x1] of [[62, 72], [88, 98], [136, 146], [164, 174], [218, 228], [244, 254]] as [number, number][]) {
    t.fillRect(x0, 9.5, x1, 10, Mat.Wood); for (let x = x0 + 1; x < x1; x += 4) t.fillRect(x, 2.5, x + 0.4, 9.5, Mat.Wood);
  }
  for (const [x, gy] of [[66, 20], [93, 26], [141, 26], [169, 18], [222, 18], [249, 24]] as [number, number][]) k.ladder(x - 0.8, x + 0.8, 10, gy + 1.1);
  sign(k, 'signAda', 30, 20 + 3);
  // island 1: mansions + pines
  k.building({ x0: 10, x1: 26, floors: 3, tint: 7, gy: 20, mat: Mat.Wood, roof: 'tile', balconyR: [1, 2] });
  k.building({ x0: 36, x1: 56, floors: 4, tint: 3, gy: 20, mat: Mat.Wood, roof: 'tile', stairs: true, balconyL: [1, 3], shop: 'kahve' });
  for (const x of [29, 32, 59, 62]) deco(k, x % 3 ? 'cypress' : 'tree', x, 20);
  // island 2: hilltop monastery tower
  k.building({ x0: 96, x1: 110, floors: 3, tint: 2, gy: 26, mat: Mat.Wood, roof: 'tile' });
  t.fillRect(114, 26, 122, 62, Mat.Stone, 7);
  for (let y = 26; y < 58; y += FH * 2) { tunnel(k, 115, 121, y, y + FH * 2 - 0.6, 7); k.lamp(118, y + FH * 2 - 0.6); }
  k.ladder(115.4, 117, 26, 62 + 1.1); t.clearRect(114, 26, 115, 28.6); t.clearRect(121, 26, 122, 28.6);
  t.fillPoly([[113, 62], [123, 62], [118, 67]], Mat.Tile, 3);
  crate(k, 119.5, 26);
  k.building({ x0: 125, x1: 138, floors: 4, tint: 5, gy: 26, roof: 'tile', mat: Mat.Wood, balconyL: [2], hidden: 3 });
  for (const x of [112, 124]) deco(k, 'cypress', x, 26);
  // island 3: square with a clock and a hotel
  k.building({ x0: 172, x1: 194, floors: 7, tint: 7, gy: 18, stairs: true, tank: true, roof: 'tile', balconyL: [2, 4], balconyR: [3, 5] });
  sign(k, 'signOtel', 183, 18 + FH * 7 - 1.6);
  k.building({ x0: 198, x1: 212, floors: 3, tint: 4, gy: 18, roof: 'flat', mat: Mat.Wood, shop: 'lokanta' });
  for (const x of [196, 214, 217]) deco(k, 'tree', x, 18);
  // island 4: villa on the hill
  k.building({ x0: 252, x1: 270, floors: 5, tint: 1, gy: 24, stairs: true, mat: Mat.Wood, roof: 'tile', balconyR: [1, 3] });
  k.building({ x0: 274, x1: 288, floors: 3, tint: 6, gy: 24, roof: 'tile' });
  for (const x of [271.5, 290]) deco(k, 'cypress', x, 24);
  for (const x of [78, 154, 236]) deco(k, 'buoy', x, 5.2, 0.4);
  for (const [x, y] of [[33, 20], [92, 26], [196, 18], [272.5, 24]] as [number, number][]) k.streetLamp(x, y);
  pad(k, 60, 20, 26); pad(k, 142, 26, 25); pad(k, 216, 18, 26); pad(k, 250, 24, 25);
  for (const [x, y] of [[80, 34], [156, 36], [236, 34]] as [number, number][]) { t.fillRect(x - 3, y, x + 3, y + 0.6, Mat.Wood); crate(k, x, y + 0.7); }
  return k.finish();
}

export const MAPS: MapDef[] = [
  { id: 'galata', name: 'Galata Çatıları', desc: 'Çatılar, ip köprü, metro ve inşaat vinci.', sky: 'sunset', backdrop: [GY, 4, W - 4], build: buildGalata },
  { id: 'kadikoy', name: 'Kadıköy Çarşısı', desc: 'Pazar tezgâhları, kapalı hal ve metro hattı.', sky: 'day', backdrop: [GY, 4, W - 4], build: buildKadikoy },
  { id: 'balat', name: 'Balat Yokuşu', desc: 'Basamaklı yokuş, renkli evler, sarnıç kemerleri.', sky: 'dawn', backdrop: [GY, 4, W - 4], build: buildBalat },
  { id: 'karakoy', name: 'Karaköy Limanı', desc: 'Konteynerler, yük gemisi, portal vinç ve liman havuzu.', sky: 'sunset', backdrop: [GY, 4, W - 4], build: buildKarakoy },
  { id: 'bogaz', name: 'Boğaz Köprüsü', desc: 'Denizin üstünde asma köprü; düşen suya düşer.', sky: 'night', backdrop: null, build: buildBogaz },
  { id: 'carsi', name: 'Kapalı Çarşı', desc: 'Üç katlı kemerli galeriler, kubbeli çatı.', sky: 'dawn', backdrop: [GY, 4, W - 4], build: buildCarsi },
  { id: 'sultanahmet', name: 'Sultanahmet Meydanı', desc: 'Kubbeli eski hamam, saat kuleleri, sarnıç.', sky: 'dawn', backdrop: [GY, 4, W - 4], build: buildSultanahmet },
  { id: 'eminonu', name: 'Eminönü İskelesi', desc: 'Kazıklı iskeleler, vapur mekiği, baharat çarşısı.', sky: 'sunset', backdrop: [GY, 4, 122], build: buildEminonu },
  { id: 'beyoglu', name: 'Beyoğlu Gecesi', desc: 'Neon ışıklı sık bloklar, füniküler tüneli.', sky: 'night', backdrop: [GY, 4, W - 4], build: buildBeyoglu },
  { id: 'uskudar', name: 'Üsküdar Sahili', desc: 'Ahşap yalılar, koy, kayalıkta küçük fener.', sky: 'dawn', backdrop: [GY, 4, W - 4], build: buildUskudar },
  { id: 'atasehir', name: 'Ataşehir Şantiyesi', desc: 'Yarım kalmış kuleler, iki vinç, asansörler.', sky: 'day', backdrop: [GY, 4, W - 4], build: buildAtasehir },
  { id: 'adalar', name: 'Adalar', desc: 'Dört ada, vapurlar ve iskeleler arasında savaş.', sky: 'day', backdrop: null, build: buildAdalar },
];
export const mapById = (id: string | undefined) => MAPS.find((m) => m.id === id) ?? MAPS[0];
