import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { CELL } from '../core/constants';
import { Terrain } from './terrain';

/** Build a vertex-coloured geometry from coloured parts (one draw call for a multi-colour prop). */
export function parts(list: [THREE.BufferGeometry, number | string, [number, number, number]?, [number, number, number]?][]): THREE.BufferGeometry {
  const geos: THREE.BufferGeometry[] = [];
  const c = new THREE.Color();
  for (const [g0, col, pos, rot] of list) {
    let g = g0.index ? g0.toNonIndexed() : g0.clone();
    if (rot) g.rotateX(rot[0]).rotateY(rot[1]).rotateZ(rot[2]);
    if (pos) g.translate(pos[0], pos[1], pos[2]);
    c.set(col as any);
    const n = g.attributes.position.count;
    const arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { arr[i * 3] = c.r; arr[i * 3 + 1] = c.g; arr[i * 3 + 2] = c.b; }
    g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'color', 'uv'].includes(k)) g.deleteAttribute(k);
    if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
    geos.push(g);
  }
  return mergeGeometries(geos)!;
}
export const box = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);
export const cyl = (rt: number, rb: number, h: number, s = 10) => new THREE.CylinderGeometry(rt, rb, h, s);
export const sph = (r: number, s = 10) => new THREE.SphereGeometry(r, s, Math.max(6, s - 2));

interface Proto { geo: THREE.BufferGeometry; mat: THREE.Material; shadow: boolean; items: { m: THREE.Matrix4; a: number }[]; mesh?: THREE.InstancedMesh }
interface LightAnchor { x: number; y: number; z: number; color: number; intensity: number; dist: number; a: number; alive: boolean }

/**
 * Instanced decoration bank. Every prop is anchored to a terrain cell;
 * when explosions remove that cell the prop disappears (with a callback for debris FX).
 */
export class Props {
  readonly group = new THREE.Group();
  private protos = new Map<string, Proto>();
  private byAnchor = new Map<number, { p: Proto; i: number }[]>();
  readonly lights: LightAnchor[] = [];
  onBreak?: (x: number, y: number) => void;
  private tmp = new THREE.Matrix4();
  private zero = new THREE.Matrix4().makeScale(0, 0, 0);

  constructor(private terrain: Terrain) {
    terrain.onChange((x0, y0, x1, y1) => this.check(x0 - 1, y0 - 1, x1 + 1, y1 + 1));
  }

  define(name: string, geo: THREE.BufferGeometry, mat: THREE.Material, shadow = true) {
    this.protos.set(name, { geo, mat, shadow, items: [] });
  }
  has(name: string) { return this.protos.has(name); }

  /** anchor: world position of the supporting cell (or null for unanchored). */
  add(name: string, x: number, y: number, z: number, opts: { ry?: number; rz?: number; s?: number | [number, number, number]; anchor?: [number, number] | null } = {}) {
    const p = this.protos.get(name); if (!p) throw new Error('prop ' + name);
    const s = opts.s ?? 1;
    const sv = typeof s === 'number' ? new THREE.Vector3(s, s, s) : new THREE.Vector3(...s);
    const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, opts.ry ?? 0, opts.rz ?? 0));
    const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), q, sv);
    let a = -1;
    const anc = opts.anchor === undefined ? [x, y - 0.2] as [number, number] : opts.anchor;
    if (anc) {
      a = this.terrain.idx(Math.floor(anc[0] / CELL), Math.floor(anc[1] / CELL));
      const l = this.byAnchor.get(a) || []; l.push({ p, i: p.items.length }); this.byAnchor.set(a, l);
    }
    p.items.push({ m, a });
  }

  light(x: number, y: number, z: number, color: number, intensity: number, dist: number, anchor: [number, number]) {
    const a = this.terrain.idx(Math.floor(anchor[0] / CELL), Math.floor(anchor[1] / CELL));
    this.lights.push({ x, y, z, color, intensity, dist, a, alive: true });
  }

  finalize() {
    for (const p of this.protos.values()) {
      if (!p.items.length) continue;
      const mesh = new THREE.InstancedMesh(p.geo, p.mat, p.items.length);
      p.items.forEach((it, i) => mesh.setMatrixAt(i, it.m));
      mesh.castShadow = p.shadow; mesh.receiveShadow = true;
      mesh.instanceMatrix.needsUpdate = true;
      mesh.computeBoundingSphere();
      mesh.frustumCulled = false; // instances spread across the whole map
      p.mesh = mesh;
      this.group.add(mesh);
    }
  }

  private check(x0: number, y0: number, x1: number, y1: number) {
    const t = this.terrain;
    for (let cy = Math.max(0, y0); cy <= Math.min(t.h - 1, y1); cy++) for (let cx = Math.max(0, x0); cx <= Math.min(t.w - 1, x1); cx++) {
      const a = t.idx(cx, cy);
      if (t.mat[a] !== 0) continue;
      const l = this.byAnchor.get(a);
      if (l) {
        for (const { p, i } of l) {
          if (!p.mesh) continue;
          p.mesh.getMatrixAt(i, this.tmp);
          const e = this.tmp.elements;
          if (this.onBreak && (e[0] !== 0 || e[5] !== 0)) this.onBreak(e[12], e[13]);
          p.mesh.setMatrixAt(i, this.zero); p.mesh.instanceMatrix.needsUpdate = true;
        }
        this.byAnchor.delete(a);
      }
    }
    for (const L of this.lights) if (L.alive && t.mat[L.a] === 0) {
      const cx = L.a % t.w, cy = Math.floor(L.a / t.w);
      if (cx >= x0 && cx <= x1 && cy >= y0 && cy <= y1) L.alive = false;
    }
  }

  dispose() {
    for (const p of this.protos.values()) { p.geo.dispose(); p.mesh?.dispose(); }
  }
}

/** Pool of real point lights assigned to the light anchors closest to the camera focus. */
export class LightPool {
  private pool: THREE.PointLight[] = [];
  private timer = 0;
  constructor(scene: THREE.Scene, private props: Props, count: number) {
    for (let i = 0; i < count; i++) {
      const l = new THREE.PointLight(0xffc070, 0, 8, 1.6);
      l.castShadow = false;
      scene.add(l); this.pool.push(l);
    }
  }
  update(dt: number, fx: number, fy: number) {
    this.timer -= dt;
    if (this.timer > 0) return;
    this.timer = 0.3;
    const cand = this.props.lights.filter((l) => l.alive)
      .map((l) => ({ l, d: (l.x - fx) ** 2 + (l.y - fy) ** 2 }))
      .sort((a, b) => a.d - b.d);
    this.pool.forEach((pl, i) => {
      const c = cand[i];
      if (!c || c.d > 50 * 50) { pl.intensity = 0; return; }
      pl.position.set(c.l.x, c.l.y, c.l.z);
      pl.color.setHex(c.l.color);
      pl.intensity = c.l.intensity;
      pl.distance = c.l.dist;
    });
  }
}
