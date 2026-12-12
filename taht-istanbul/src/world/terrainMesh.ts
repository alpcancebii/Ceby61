import * as THREE from 'three';
import { CELL, CHUNK, DEPTH, Mat, MAT_COUNT, TINTS } from '../core/constants';
import { Terrain } from './terrain';
import { getTexture } from '../render/textures';

// Marching-squares polygons, CCW, using corner ids 0..3 (bl,br,tr,tl) and edge ids 4..7 (b,r,t,l)
const P: [number, number][] = [[0, 0], [1, 0], [1, 1], [0, 1], [0.5, 0], [1, 0.5], [0.5, 1], [0, 0.5]];
const CASES: number[][] = [
  [], [0, 4, 7], [4, 1, 5], [0, 1, 5, 7], [5, 2, 6], [0, 4, 5, 2, 6, 7], [4, 1, 2, 6], [0, 1, 2, 6, 7],
  [7, 6, 3], [0, 4, 6, 3], [4, 1, 5, 6, 3, 7], [0, 1, 5, 6, 3], [7, 5, 2, 3], [0, 4, 5, 2, 3], [4, 1, 2, 3, 7], [0, 1, 2, 3],
];

interface MatDef { tex: string; scale: number; rough: number; metal: number; side?: string }
const MATS: Record<number, MatDef> = {
  [Mat.Rock]: { tex: 'rock', scale: 0.25, rough: 0.95, metal: 0 },
  [Mat.Bedrock]: { tex: 'bedrock', scale: 0.25, rough: 0.9, metal: 0 },
  [Mat.Brick]: { tex: 'brick', scale: 0.4, rough: 0.85, metal: 0 },
  [Mat.Plaster]: { tex: 'plaster', scale: 0.18, rough: 0.9, metal: 0 },
  [Mat.Stone]: { tex: 'stone', scale: 0.3, rough: 0.85, metal: 0 },
  [Mat.Concrete]: { tex: 'concrete', scale: 0.35, rough: 0.9, metal: 0 },
  [Mat.Wood]: { tex: 'wood', scale: 0.5, rough: 0.8, metal: 0 },
  [Mat.Metal]: { tex: 'metal', scale: 0.4, rough: 0.5, metal: 0.6 },
  [Mat.Tile]: { tex: 'tile', scale: 0.5, rough: 0.7, metal: 0 },
  [Mat.Asphalt]: { tex: 'asphalt', scale: 0.4, rough: 0.9, metal: 0 },
  [Mat.Stair]: { tex: 'wood', scale: 0.5, rough: 0.8, metal: 0 },
  [Mat.Ice]: { tex: 'ice', scale: 0.3, rough: 0.15, metal: 0.1 },
};

class Buf {
  pos: number[] = []; nor: number[] = []; uv: number[] = []; col: number[] = [];
  push(x: number, y: number, z: number, nx: number, ny: number, nz: number, u: number, v: number, r: number, g: number, b: number) {
    this.pos.push(x, y, z); this.nor.push(nx, ny, nz); this.uv.push(u, v); this.col.push(r, g, b);
  }
  geometry(): THREE.BufferGeometry | null {
    if (!this.pos.length) return null;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.nor, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3));
    g.computeBoundingSphere();
    return g;
  }
}

/** Renders the destructible grid as chunked, extruded marching-squares meshes (front face + side walls) and a back-wall layer. */
export class TerrainRenderer {
  readonly group = new THREE.Group();
  private chunkMeshes: (THREE.Mesh[] | undefined)[] = [];
  private materials: (THREE.Material | undefined)[] = [];
  private bgMaterial: THREE.MeshStandardMaterial;

  constructor(private terrain: Terrain, quality: number) {
    const size = quality >= 2 ? 512 : 256;
    for (let m = 1; m < MAT_COUNT; m++) {
      const d = MATS[m]; if (!d) continue;
      const map = getTexture(d.tex, size);
      this.materials[m] = new THREE.MeshStandardMaterial({
        map, vertexColors: true, roughness: d.rough, metalness: d.metal,
        bumpMap: quality >= 2 ? map : null, bumpScale: 1.6,
      });
    }
    const wp = getTexture('wallpaper', size);
    this.bgMaterial = new THREE.MeshStandardMaterial({ map: wp, vertexColors: true, roughness: 0.95, emissiveMap: wp, emissive: new THREE.Color(0.42, 0.26, 0.13) });
    for (let i = 0; i < terrain.chunksX * terrain.chunksY; i++) terrain.dirty.add(i);
  }

  /** Rebuild up to `budget` dirty chunks (all if budget<0). */
  update(budget = 12) {
    let n = 0;
    for (const id of this.terrain.dirty) {
      this.build(id);
      this.terrain.dirty.delete(id);
      if (budget >= 0 && ++n >= budget) break;
    }
  }

  private build(id: number) {
    const t = this.terrain;
    const old = this.chunkMeshes[id];
    if (old) for (const m of old) { this.group.remove(m); m.geometry.dispose(); }
    const ccx = id % t.chunksX, ccy = Math.floor(id / t.chunksX);
    const bufs: Buf[] = [];
    const bgBuf = new Buf();
    const zf = DEPTH / 2, zb = -DEPTH / 2;
    const i0 = ccx * CHUNK - (ccx === 0 ? 1 : 0), i1 = (ccx + 1) * CHUNK;
    const j0 = ccy * CHUNK - (ccy === 0 ? 1 : 0), j1 = (ccy + 1) * CHUNK;
    const cornerOff = [[0, 0], [1, 0], [1, 1], [0, 1]];
    const xs: number[] = [], ys: number[] = [];
    for (let j = j0; j < j1; j++) for (let i = i0; i < i1; i++) {
      // ---- solid layer
      let cs = 0;
      const mats = [0, 0, 0, 0];
      for (let k = 0; k < 4; k++) {
        const m = t.getCell(i + cornerOff[k][0], j + cornerOff[k][1]);
        mats[k] = m;
        if (m) cs |= 1 << k;
      }
      if (cs) {
        // choose material: prefer upper corners so surface layers (asphalt, tile) win
        const order = [3, 2, 0, 1];
        let k = 0; while (!mats[order[k]]) k++;
        const ck = order[k];
        const m = mats[ck];
        const cxCell = i + cornerOff[ck][0], cyCell = j + cornerOff[ck][1];
        const tintIdx = t.inside(cxCell, cyCell) ? t.tint[t.idx(cxCell, cyCell)] : 0;
        const tc = TINTS[tintIdx] || TINTS[0];
        const def = MATS[m] || MATS[Mat.Rock];
        const b = bufs[m] || (bufs[m] = new Buf());
        const poly = CASES[cs];
        xs.length = 0; ys.length = 0;
        for (const p of poly) { xs.push((i + 0.5 + P[p][0]) * CELL); ys.push((j + 0.5 + P[p][1]) * CELL); }
        const sc = def.scale;
        const shade = 0.92 + (((i * 73856093) ^ (j * 19349663)) & 7) / 70;
        // front face fan
        for (let v = 1; v < poly.length - 1; v++) {
          for (const q of [0, v, v + 1]) b.push(xs[q], ys[q], zf, 0, 0, 1, xs[q] * sc, ys[q] * sc, tc[0] * shade, tc[1] * shade, tc[2] * shade);
        }
        // side walls along contour edges
        for (let v = 0; v < poly.length; v++) {
          const a = poly[v], c = poly[(v + 1) % poly.length];
          if (a < 4 || c < 4) continue;
          const ax = xs[v], ay = ys[v], cx = xs[(v + 1) % poly.length], cy = ys[(v + 1) % poly.length];
          let nx = cy - ay, ny = -(cx - ax); const l = Math.hypot(nx, ny); nx /= l; ny /= l;
          const ua = (ax + ay) * sc, uc = (cx + cy) * sc;
          // upward-facing surfaces get a slightly brighter, worn look; undersides darker
          const k2 = ny > 0.5 ? 1.05 : ny < -0.5 ? 0.7 : 0.88;
          const r = tc[0] * k2, g = tc[1] * k2, bl = tc[2] * k2;
          b.push(ax, ay, zf, nx, ny, 0, ua, zf * sc, r, g, bl); b.push(cx, cy, zf, nx, ny, 0, uc, zf * sc, r, g, bl); b.push(cx, cy, zb, nx, ny, 0, uc, zb * sc, r, g, bl);
          b.push(ax, ay, zf, nx, ny, 0, ua, zf * sc, r, g, bl); b.push(cx, cy, zb, nx, ny, 0, uc, zb * sc, r, g, bl); b.push(ax, ay, zb, nx, ny, 0, ua, zb * sc, r, g, bl);
        }
      }
      // ---- background (back wall) layer, only where not fully covered by solid
      if (cs === 15) continue;
      let bs = 0; let tintB = 0;
      for (let k = 0; k < 4; k++) {
        const cx = i + cornerOff[k][0], cy = j + cornerOff[k][1];
        const v = t.inside(cx, cy) ? t.bg[t.idx(cx, cy)] : 0;
        if (v) { bs |= 1 << k; tintB = v - 1; }
      }
      if (!bs) continue;
      const poly = CASES[bs];
      const tc = TINTS[tintB] || TINTS[0];
      for (let v = 1; v < poly.length - 1; v++) {
        for (const q of [0, v, v + 1]) {
          const x = (i + 0.5 + P[poly[q]][0]) * CELL, y = (j + 0.5 + P[poly[q]][1]) * CELL;
          const ao = this.ao(x, y);
          const k = 0.9 * ao;
          bgBuf.push(x, y, zb + 0.04, 0, 0, 1, x * 0.33, y * 0.33, (tc[0] * 0.7 + 0.3) * k, (tc[1] * 0.7 + 0.3) * k, (tc[2] * 0.7 + 0.3) * k);
        }
      }
    }
    const meshes: THREE.Mesh[] = [];
    for (let m = 1; m < bufs.length; m++) {
      const b = bufs[m]; if (!b) continue;
      const g = b.geometry(); if (!g) continue;
      const mesh = new THREE.Mesh(g, this.materials[m]);
      mesh.castShadow = true; mesh.receiveShadow = true;
      mesh.matrixAutoUpdate = false;
      this.group.add(mesh); meshes.push(mesh);
    }
    const bg = bgBuf.geometry();
    if (bg) {
      const mesh = new THREE.Mesh(bg, this.bgMaterial);
      mesh.receiveShadow = true; mesh.matrixAutoUpdate = false;
      this.group.add(mesh); meshes.push(mesh);
    }
    this.chunkMeshes[id] = meshes;
  }

  /** Cheap ambient occlusion for the back wall: darker near solid geometry (room corners). */
  private ao(x: number, y: number): number {
    const t = this.terrain;
    const cx = Math.floor(x / CELL), cy = Math.floor(y / CELL);
    let s = 0, n = 0;
    for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++) {
      const w = 1 / (1 + dx * dx + dy * dy);
      if (t.solidCell(cx + dx, cy + dy)) s += w; n += w;
    }
    return 1 - Math.min(0.75, (s / n) * 1.1);
  }

  dispose() {
    for (const arr of this.chunkMeshes) if (arr) for (const m of arr) m.geometry.dispose();
    for (const m of this.materials) m?.dispose();
    this.bgMaterial.dispose();
  }
}
