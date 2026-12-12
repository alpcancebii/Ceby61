import { CELL, GRID_W, GRID_H, CHUNK, Mat, MAT_HARDNESS } from '../core/constants';

export interface CarveResult {
  removed: number;
  byMat: number[];
  /** Cells that became disconnected and were removed (x,y,mat triplets) -> fall as debris. */
  falling: number[];
}

/**
 * Destructible terrain: a dense material grid (cell = 0.25u).
 * Physics samples this grid directly and the renderer builds chunked
 * marching-squares meshes from the very same data, so visual damage and
 * collision always match.
 */
export class Terrain {
  readonly w = GRID_W;
  readonly h = GRID_H;
  readonly mat = new Uint8Array(GRID_W * GRID_H);
  readonly tint = new Uint8Array(GRID_W * GRID_H);
  /** Background (interior/back wall) layer: 0 none, else palette index + 1. Not collidable. */
  readonly bg = new Uint8Array(GRID_W * GRID_H);
  readonly chunksX = Math.ceil(GRID_W / CHUNK);
  readonly chunksY = Math.ceil(GRID_H / CHUNK);
  readonly dirty = new Set<number>();
  /** Bumped on every modification; lets AI caches invalidate. */
  version = 0;
  private listeners: ((x0: number, y0: number, x1: number, y1: number) => void)[] = [];

  onChange(fn: (x0: number, y0: number, x1: number, y1: number) => void) { this.listeners.push(fn); }

  idx(cx: number, cy: number) { return cy * GRID_W + cx; }
  inside(cx: number, cy: number) { return cx >= 0 && cy >= 0 && cx < GRID_W && cy < GRID_H; }

  getCell(cx: number, cy: number): number {
    if (cx < 0 || cx >= GRID_W) return Mat.Empty; // open sides (fall off into the sea)
    if (cy < 0) return Mat.Bedrock;
    if (cy >= GRID_H) return Mat.Empty;
    return this.mat[cy * GRID_W + cx];
  }
  solidCell(cx: number, cy: number) { return this.getCell(cx, cy) !== Mat.Empty; }
  solidAt(x: number, y: number) { return this.solidCell(Math.floor(x / CELL), Math.floor(y / CELL)); }

  /** True when any cell overlapping the axis-aligned box is solid. */
  boxSolid(x0: number, y0: number, x1: number, y1: number): boolean {
    const cx0 = Math.floor(x0 / CELL), cx1 = Math.floor((x1 - 1e-6) / CELL);
    const cy0 = Math.floor(y0 / CELL), cy1 = Math.floor((y1 - 1e-6) / CELL);
    for (let cy = cy0; cy <= cy1; cy++) for (let cx = cx0; cx <= cx1; cx++) if (this.solidCell(cx, cy)) return true;
    return false;
  }

  /** Character collision: one-way Stair cells only count when their top is at or below `owTop` (the feet). */
  boxSolidChar(x0: number, y0: number, x1: number, y1: number, owTop: number): boolean {
    const cx0 = Math.floor(x0 / CELL), cx1 = Math.floor((x1 - 1e-6) / CELL);
    const cy0 = Math.floor(y0 / CELL), cy1 = Math.floor((y1 - 1e-6) / CELL);
    for (let cy = cy0; cy <= cy1; cy++) for (let cx = cx0; cx <= cx1; cx++) {
      const m = this.getCell(cx, cy);
      if (m === Mat.Empty) continue;
      if (m === Mat.Stair && (cy + 1) * CELL > owTop + 1e-4) continue;
      return true;
    }
    return false;
  }

  circleSolid(x: number, y: number, r: number): boolean {
    const cx0 = Math.floor((x - r) / CELL), cx1 = Math.floor((x + r) / CELL);
    const cy0 = Math.floor((y - r) / CELL), cy1 = Math.floor((y + r) / CELL);
    const r2 = r * r;
    for (let cy = cy0; cy <= cy1; cy++) for (let cx = cx0; cx <= cx1; cx++) {
      if (!this.solidCell(cx, cy)) continue;
      // closest point of cell to circle centre
      const px = Math.max(cx * CELL, Math.min(x, (cx + 1) * CELL));
      const py = Math.max(cy * CELL, Math.min(y, (cy + 1) * CELL));
      if ((px - x) ** 2 + (py - y) ** 2 < r2) return true;
    }
    return false;
  }

  /** Approximate outward surface normal at a point (gradient of solid density). */
  normalAt(x: number, y: number, r = 0.75): [number, number] {
    let nx = 0, ny = 0;
    const cx0 = Math.floor((x - r) / CELL), cx1 = Math.floor((x + r) / CELL);
    const cy0 = Math.floor((y - r) / CELL), cy1 = Math.floor((y + r) / CELL);
    for (let cy = cy0; cy <= cy1; cy++) for (let cx = cx0; cx <= cx1; cx++) {
      if (!this.solidCell(cx, cy)) continue;
      const dx = (cx + 0.5) * CELL - x, dy = (cy + 0.5) * CELL - y;
      const d = Math.hypot(dx, dy);
      if (d > r || d < 1e-5) continue;
      nx -= dx / d; ny -= dy / d;
    }
    const l = Math.hypot(nx, ny);
    return l < 1e-5 ? [0, 1] : [nx / l, ny / l];
  }

  /** Ray march; returns distance to first solid or -1. */
  raycast(x: number, y: number, dx: number, dy: number, maxDist: number, step = CELL * 0.5): number {
    const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l;
    for (let t = 0; t <= maxDist; t += step) if (this.solidAt(x + dx * t, y + dy * t)) return t;
    return -1;
  }

  /** Height of first empty-above-solid surface scanning down from y. */
  groundBelow(x: number, y: number, maxDrop = 200): number {
    const cx = Math.floor(x / CELL);
    let cy = Math.floor(y / CELL);
    const stop = Math.max(-1, cy - Math.ceil(maxDrop / CELL));
    for (; cy > stop; cy--) if (this.solidCell(cx, cy)) return (cy + 1) * CELL;
    return -Infinity;
  }

  markDirty(cx0: number, cy0: number, cx1: number, cy1: number) {
    // a cell influences marching squares in neighbouring chunk edges too
    const a = Math.max(0, Math.floor((cx0 - 1) / CHUNK)), b = Math.min(this.chunksX - 1, Math.floor((cx1 + 1) / CHUNK));
    const c = Math.max(0, Math.floor((cy0 - 1) / CHUNK)), d = Math.min(this.chunksY - 1, Math.floor((cy1 + 1) / CHUNK));
    for (let y = c; y <= d; y++) for (let x = a; x <= b; x++) this.dirty.add(y * this.chunksX + x);
    this.version++;
    for (const l of this.listeners) l(cx0, cy0, cx1, cy1);
  }

  // ---------- authoring helpers (map generation) ----------
  setCell(cx: number, cy: number, m: Mat, tint = 0) {
    if (!this.inside(cx, cy)) return;
    const i = cy * GRID_W + cx;
    this.mat[i] = m; this.tint[i] = tint;
  }
  fillRect(x0: number, y0: number, x1: number, y1: number, m: Mat, tint = 0) {
    const cx0 = Math.round(x0 / CELL), cx1 = Math.round(x1 / CELL), cy0 = Math.round(y0 / CELL), cy1 = Math.round(y1 / CELL);
    for (let cy = cy0; cy < cy1; cy++) for (let cx = cx0; cx < cx1; cx++) this.setCell(cx, cy, m, tint);
  }
  fillCircle(x: number, y: number, r: number, m: Mat, tint = 0) {
    const cx0 = Math.floor((x - r) / CELL), cx1 = Math.ceil((x + r) / CELL), cy0 = Math.floor((y - r) / CELL), cy1 = Math.ceil((y + r) / CELL);
    for (let cy = cy0; cy <= cy1; cy++) for (let cx = cx0; cx <= cx1; cx++) {
      if (((cx + 0.5) * CELL - x) ** 2 + ((cy + 0.5) * CELL - y) ** 2 <= r * r) this.setCell(cx, cy, m, tint);
    }
  }
  fillPoly(pts: [number, number][], m: Mat, tint = 0) {
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const [x, y] of pts) { minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y); }
    for (let cy = Math.floor(minY / CELL); cy <= Math.ceil(maxY / CELL); cy++) for (let cx = Math.floor(minX / CELL); cx <= Math.ceil(maxX / CELL); cx++) {
      const px = (cx + 0.5) * CELL, py = (cy + 0.5) * CELL;
      let inside = false;
      for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
        const [xi, yi] = pts[i], [xj, yj] = pts[j];
        if ((yi > py) !== (yj > py) && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi) inside = !inside;
      }
      if (inside) this.setCell(cx, cy, m, tint);
    }
  }
  clearRect(x0: number, y0: number, x1: number, y1: number) { this.fillRect(x0, y0, x1, y1, Mat.Empty); }
  bgRect(x0: number, y0: number, x1: number, y1: number, tint: number) {
    const cx0 = Math.round(x0 / CELL), cx1 = Math.round(x1 / CELL), cy0 = Math.round(y0 / CELL), cy1 = Math.round(y1 / CELL);
    for (let cy = cy0; cy < cy1; cy++) for (let cx = cx0; cx < cx1; cx++) if (this.inside(cx, cy)) this.bg[cy * GRID_W + cx] = tint + 1;
  }

  // ---------- runtime modification ----------
  /**
   * Carve an explosion crater. Hard materials resist (smaller effective radius),
   * bedrock is indestructible. Also damages the back-wall layer and detaches
   * unsupported fragments, which are returned for the debris system.
   */
  carveCircle(x: number, y: number, r: number, bgFactor = 0.55): CarveResult {
    const res: CarveResult = { removed: 0, byMat: new Array(16).fill(0), falling: [] };
    if (r <= 0) return res;
    const cx0 = Math.max(0, Math.floor((x - r) / CELL)), cx1 = Math.min(GRID_W - 1, Math.ceil((x + r) / CELL));
    const cy0 = Math.max(0, Math.floor((y - r) / CELL)), cy1 = Math.min(GRID_H - 1, Math.ceil((y + r) / CELL));
    const bgr = r * bgFactor;
    for (let cy = cy0; cy <= cy1; cy++) for (let cx = cx0; cx <= cx1; cx++) {
      const i = cy * GRID_W + cx;
      const d = Math.hypot((cx + 0.5) * CELL - x, (cy + 0.5) * CELL - y);
      const m = this.mat[i];
      if (m !== Mat.Empty) {
        const h = MAT_HARDNESS[m];
        if (h < 1 && d <= r * (1 - h * 0.6)) { this.mat[i] = 0; res.removed++; res.byMat[m]++; }
      }
      if (d <= bgr && this.bg[i]) this.bg[i] = 0;
    }
    if (res.removed > 0) {
      this.detachFloating(x, y, r, res);
      this.markDirty(cx0, cy0, cx1, cy1);
    } else if (bgr > 0) this.markDirty(cx0, cy0, cx1, cy1);
    return res;
  }

  /** Flood fill solids in a window around the blast; components not touching the window edge and not anchored by metal/bedrock fall. */
  private detachFloating(x: number, y: number, r: number, res: CarveResult) {
    const margin = Math.ceil((r * 2.5) / CELL) + 14;
    const wx0 = Math.max(0, Math.floor(x / CELL) - margin), wx1 = Math.min(GRID_W - 1, Math.floor(x / CELL) + margin);
    const wy0 = Math.max(0, Math.floor(y / CELL) - margin), wy1 = Math.min(GRID_H - 1, Math.floor(y / CELL) + margin);
    const W = wx1 - wx0 + 1, H = wy1 - wy0 + 1;
    const label = new Int32Array(W * H);
    const stack: number[] = [];
    let next = 1;
    let fx0 = GRID_W, fy0 = GRID_H, fx1 = 0, fy1 = 0;
    for (let ly = 0; ly < H; ly++) for (let lx = 0; lx < W; lx++) {
      const li = ly * W + lx;
      if (label[li] || this.mat[(ly + wy0) * GRID_W + lx + wx0] === 0) continue;
      const id = next++;
      label[li] = id;
      stack.length = 0; stack.push(li);
      const comp: number[] = [];
      let anchored = false;
      while (stack.length) {
        const c = stack.pop()!;
        comp.push(c);
        const cx = c % W, cy = (c / W) | 0;
        if (cx === 0 || cy === 0 || cx === W - 1 || cy === H - 1) anchored = true;
        const m = this.mat[(cy + wy0) * GRID_W + cx + wx0];
        if (m === Mat.Bedrock || m === Mat.Metal) anchored = true;
        if (comp.length > 5000) anchored = true;
        if (cx > 0) { const n = c - 1; if (!label[n] && this.mat[(cy + wy0) * GRID_W + cx - 1 + wx0]) { label[n] = id; stack.push(n); } }
        if (cx < W - 1) { const n = c + 1; if (!label[n] && this.mat[(cy + wy0) * GRID_W + cx + 1 + wx0]) { label[n] = id; stack.push(n); } }
        if (cy > 0) { const n = c - W; if (!label[n] && this.mat[(cy - 1 + wy0) * GRID_W + cx + wx0]) { label[n] = id; stack.push(n); } }
        if (cy < H - 1) { const n = c + W; if (!label[n] && this.mat[(cy + 1 + wy0) * GRID_W + cx + wx0]) { label[n] = id; stack.push(n); } }
      }
      if (anchored) continue;
      for (const c of comp) {
        const cx = (c % W) + wx0, cy = ((c / W) | 0) + wy0;
        const gi = cy * GRID_W + cx;
        res.falling.push(cx, cy, this.mat[gi]);
        this.mat[gi] = 0;
        fx0 = Math.min(fx0, cx); fx1 = Math.max(fx1, cx); fy0 = Math.min(fy0, cy); fy1 = Math.max(fy1, cy);
      }
    }
    if (res.falling.length) this.markDirty(fx0, fy0, fx1, fy1);
  }

  /** Add material at runtime (walls, bridges, ice). Never overwrites existing cells. */
  addCircle(x: number, y: number, r: number, m: Mat, tint = 0) {
    const cx0 = Math.floor((x - r) / CELL), cx1 = Math.ceil((x + r) / CELL), cy0 = Math.floor((y - r) / CELL), cy1 = Math.ceil((y + r) / CELL);
    for (let cy = cy0; cy <= cy1; cy++) for (let cx = cx0; cx <= cx1; cx++) {
      if (!this.inside(cx, cy)) continue;
      if (((cx + 0.5) * CELL - x) ** 2 + ((cy + 0.5) * CELL - y) ** 2 > r * r) continue;
      const i = cy * GRID_W + cx;
      if (this.mat[i] === 0) { this.mat[i] = m; this.tint[i] = tint; }
    }
    this.markDirty(cx0, cy0, cx1, cy1);
  }
  addRect(x0: number, y0: number, x1: number, y1: number, m: Mat, tint = 0) {
    const cx0 = Math.floor(x0 / CELL), cx1 = Math.ceil(x1 / CELL), cy0 = Math.floor(y0 / CELL), cy1 = Math.ceil(y1 / CELL);
    for (let cy = cy0; cy < cy1; cy++) for (let cx = cx0; cx < cx1; cx++) {
      if (!this.inside(cx, cy)) continue;
      const i = cy * GRID_W + cx;
      if (this.mat[i] === 0) { this.mat[i] = m; this.tint[i] = tint; }
    }
    this.markDirty(cx0, cy0, cx1, cy1);
  }
  /** Thick line of material (bridge builder). */
  addLine(x0: number, y0: number, x1: number, y1: number, thick: number, m: Mat) {
    const len = Math.hypot(x1 - x0, y1 - y0);
    const steps = Math.max(1, Math.ceil(len / (CELL * 0.5)));
    let bx0 = Infinity, by0 = Infinity, bx1 = -Infinity, by1 = -Infinity;
    for (let s = 0; s <= steps; s++) {
      const t = s / steps, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t;
      const r = thick / 2;
      for (let cy = Math.floor((y - r) / CELL); cy <= Math.floor((y + r) / CELL); cy++) for (let cx = Math.floor((x - r) / CELL); cx <= Math.floor((x + r) / CELL); cx++) {
        if (!this.inside(cx, cy)) continue;
        const i = cy * GRID_W + cx;
        if (this.mat[i] === 0) { this.mat[i] = m; this.tint[i] = 0; }
        bx0 = Math.min(bx0, cx); bx1 = Math.max(bx1, cx); by0 = Math.min(by0, cy); by1 = Math.max(by1, cy);
      }
    }
    if (bx0 <= bx1) this.markDirty(bx0, by0, bx1, by1);
  }
  /** Replace surface cells within radius by another material (freeze). */
  convertCircle(x: number, y: number, r: number, m: Mat) {
    const cx0 = Math.floor((x - r) / CELL), cx1 = Math.ceil((x + r) / CELL), cy0 = Math.floor((y - r) / CELL), cy1 = Math.ceil((y + r) / CELL);
    for (let cy = cy0; cy <= cy1; cy++) for (let cx = cx0; cx <= cx1; cx++) {
      if (!this.inside(cx, cy)) continue;
      if (((cx + 0.5) * CELL - x) ** 2 + ((cy + 0.5) * CELL - y) ** 2 > r * r) continue;
      const i = cy * GRID_W + cx;
      if (this.mat[i] !== 0 && this.mat[i] !== Mat.Bedrock) this.mat[i] = m;
    }
    this.markDirty(cx0, cy0, cx1, cy1);
  }
}
