import * as THREE from 'three';
import { Terrain } from '../world/terrain';
import { GRAVITY } from '../core/constants';

interface P { x: number; y: number; z: number; vx: number; vy: number; vz: number; life: number; max: number; size: number; grow: number; r: number; g: number; b: number; a: number; drag: number; grav: number; rot: number; vr: number; alive: boolean }

class Pool {
  readonly mesh: THREE.Mesh;
  private ps: P[] = [];
  private free: number[] = [];
  private aOff: THREE.InstancedBufferAttribute;
  private aCol: THREE.InstancedBufferAttribute;
  private aSz: THREE.InstancedBufferAttribute;
  private geo: THREE.InstancedBufferGeometry;
  constructor(readonly max: number, additive: boolean, soft: boolean) {
    const base = new THREE.PlaneGeometry(1, 1);
    const geo = (this.geo = new THREE.InstancedBufferGeometry());
    geo.index = base.index; geo.setAttribute('position', base.attributes.position); geo.setAttribute('uv', base.attributes.uv);
    this.aOff = new THREE.InstancedBufferAttribute(new Float32Array(max * 3), 3);
    this.aCol = new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4);
    this.aSz = new THREE.InstancedBufferAttribute(new Float32Array(max * 2), 2);
    this.aOff.setUsage(THREE.DynamicDrawUsage); this.aCol.setUsage(THREE.DynamicDrawUsage); this.aSz.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute('iOff', this.aOff); geo.setAttribute('iCol', this.aCol); geo.setAttribute('iSz', this.aSz);
    geo.instanceCount = 0;
    const mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
      vertexShader: `
        attribute vec3 iOff; attribute vec4 iCol; attribute vec2 iSz; varying vec2 vUv; varying vec4 vCol;
        void main(){
          vUv = uv; vCol = iCol;
          float c = cos(iSz.y), s = sin(iSz.y);
          vec2 p = mat2(c, -s, s, c) * position.xy * iSz.x;
          vec4 mv = modelViewMatrix * vec4(iOff, 1.0);
          mv.xy += p;
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: soft ? `
        varying vec2 vUv; varying vec4 vCol;
        void main(){ vec2 d = vUv - 0.5; float r = dot(d,d)*4.0; float a = smoothstep(1.0, 0.0, r);
          float n = fract(sin(dot(floor(vUv*6.0), vec2(12.9,78.2)))*437.5);
          gl_FragColor = vec4(vCol.rgb * (0.85 + n*0.15), vCol.a * a); }` : `
        varying vec2 vUv; varying vec4 vCol;
        void main(){ vec2 d = vUv - 0.5; float r = length(d)*2.0; float a = pow(max(0.0, 1.0 - r), 1.6);
          gl_FragColor = vec4(vCol.rgb, vCol.a * a); }`,
    });
    (mat as any).toneMapped = false;
    this.mesh = new THREE.Mesh(geo, mat);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = additive ? 9 : 8;
    for (let i = max - 1; i >= 0; i--) { this.free.push(i); this.ps.push({ alive: false } as P); }
  }
  spawn(p: Omit<P, 'alive' | 'life'>) {
    const i = this.free.pop();
    if (i === undefined) return;
    Object.assign(this.ps[i], p, { alive: true, life: p.max });
  }
  update(dt: number, wind: number) {
    let n = 0;
    for (let i = 0; i < this.max; i++) {
      const p = this.ps[i];
      if (!p.alive) continue;
      p.life -= dt;
      if (p.life <= 0) { p.alive = false; this.free.push(i); continue; }
      p.vy -= GRAVITY * p.grav * dt;
      p.vx += wind * 0.6 * dt * (p.grav < 0.1 ? 1 : 0.2);
      const dr = Math.exp(-p.drag * dt);
      p.vx *= dr; p.vy *= dr; p.vz *= dr;
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      p.size += p.grow * dt; p.rot += p.vr * dt;
      const k = p.life / p.max;
      this.aOff.setXYZ(n, p.x, p.y, p.z);
      this.aCol.setXYZW(n, p.r, p.g, p.b, p.a * Math.min(1, k * 2.2) * Math.min(1, (1 - k) * 12 + 0.2));
      this.aSz.setXY(n, Math.max(0.01, p.size), p.rot);
      n++;
    }
    this.geo.instanceCount = n;
    this.aOff.needsUpdate = true; this.aCol.needsUpdate = true; this.aSz.needsUpdate = true;
  }
}

interface Debris { x: number; y: number; z: number; vx: number; vy: number; vz: number; rx: number; ry: number; rz: number; vr: number; s: number; life: number; color: THREE.Color; alive: boolean; rest: number }

/** GPU-instanced particle pools (smoke/dust + additive fire/sparks) and physical debris chunks. */
export class Particles {
  readonly group = new THREE.Group();
  readonly smoke: Pool;
  readonly fire: Pool;
  private debris: Debris[] = [];
  private debrisMesh: THREE.InstancedMesh;
  private maxDebris: number;
  private m = new THREE.Matrix4(); private q = new THREE.Quaternion(); private e = new THREE.Euler(); private v = new THREE.Vector3(); private sc = new THREE.Vector3();
  wind = 0;

  constructor(private terrain: Terrain | null, quality: number) {
    const k = [0.4, 0.7, 1, 1.3][quality];
    this.smoke = new Pool(Math.floor(1400 * k), false, true);
    this.fire = new Pool(Math.floor(1000 * k), true, false);
    this.group.add(this.smoke.mesh, this.fire.mesh);
    this.maxDebris = Math.floor(260 * k);
    this.debrisMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ roughness: 0.9 }), this.maxDebris);
    this.debrisMesh.castShadow = quality >= 2;
    this.debrisMesh.frustumCulled = false;
    this.debrisMesh.count = 0;
    this.debrisMesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(this.maxDebris * 3), 3);
    this.group.add(this.debrisMesh);
  }

  puff(x: number, y: number, n: number, opts: { color?: [number, number, number]; size?: number; speed?: number; life?: number; z?: number; up?: number; a?: number; grav?: number } = {}) {
    const c = opts.color ?? [0.55, 0.5, 0.52];
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, s = (opts.speed ?? 3) * (0.3 + Math.random());
      const sh = 0.8 + Math.random() * 0.4;
      this.smoke.spawn({ x: x + (Math.random() - 0.5) * 0.4, y: y + (Math.random() - 0.5) * 0.4, z: (opts.z ?? 0.6) + (Math.random() - 0.5) * 1.2,
        vx: Math.cos(a) * s, vy: Math.sin(a) * s + (opts.up ?? 1), vz: (Math.random() - 0.5) * s * 0.5,
        max: (opts.life ?? 1.6) * (0.6 + Math.random() * 0.8), size: (opts.size ?? 1) * (0.6 + Math.random() * 0.6), grow: (opts.size ?? 1) * 1.2,
        r: c[0] * sh, g: c[1] * sh, b: c[2] * sh, a: opts.a ?? 0.75, drag: 2.2, grav: opts.grav ?? -0.04, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 2 });
    }
  }
  sparks(x: number, y: number, n: number, opts: { color?: [number, number, number]; speed?: number; life?: number; size?: number; grav?: number; z?: number } = {}) {
    const c = opts.color ?? [3, 1.6, 0.5];
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, s = (opts.speed ?? 10) * (0.3 + Math.random());
      this.fire.spawn({ x, y, z: (opts.z ?? 0.8) + (Math.random() - 0.5), vx: Math.cos(a) * s, vy: Math.sin(a) * s, vz: (Math.random() - 0.5) * 3,
        max: (opts.life ?? 0.6) * (0.5 + Math.random()), size: (opts.size ?? 0.25) * (0.5 + Math.random()), grow: -0.1,
        r: c[0], g: c[1], b: c[2], a: 1, drag: 1.5, grav: opts.grav ?? 0.6, rot: 0, vr: 0 });
    }
  }
  flame(x: number, y: number, vx: number, vy: number, size = 0.5) {
    this.fire.spawn({ x: x + (Math.random() - 0.5) * 0.1, y, z: 0.1 + (Math.random() - 0.5) * 0.2, vx: vx + (Math.random() - 0.5), vy, vz: 0, max: 0.25 + Math.random() * 0.15, size, grow: -size * 1.5,
      r: 3, g: 1.4 + Math.random() * 0.6, b: 0.4, a: 1, drag: 3, grav: 0, rot: 0, vr: 0 });
  }
  glow(x: number, y: number, size: number, color: [number, number, number], life = 0.25, z = 0.9) {
    this.fire.spawn({ x, y, z, vx: 0, vy: 0, vz: 0, max: life, size, grow: size * 2, r: color[0], g: color[1], b: color[2], a: 1, drag: 0, grav: 0, rot: 0, vr: 0 });
  }
  explosion(x: number, y: number, r: number) {
    this.glow(x, y, r * 3.2, [3, 1.8, 0.8], 0.22);
    this.glow(x, y, r * 1.6, [4, 3.4, 2.4], 0.12);
    for (let i = 0; i < 14 + r * 6; i++) {
      const a = Math.random() * Math.PI * 2, s = r * (2 + Math.random() * 5);
      this.fire.spawn({ x, y, z: 0.8 + (Math.random() - 0.5) * 1.5, vx: Math.cos(a) * s, vy: Math.sin(a) * s + 2, vz: (Math.random() - 0.5) * 2, max: 0.35 + Math.random() * 0.35,
        size: r * (0.5 + Math.random() * 0.6), grow: r * 0.8, r: 3, g: 1.2 + Math.random(), b: 0.3, a: 1, drag: 4, grav: -0.1, rot: 0, vr: 0 });
    }
    this.sparks(x, y, 10 + r * 6, { speed: r * 9 });
    this.puff(x, y, 10 + r * 6, { size: r * 0.9, speed: r * 2.5, life: 2.4, color: [0.32, 0.28, 0.3], up: 1.5 });
    this.puff(x, y, 6 + r * 3, { size: r * 0.6, speed: r * 4, life: 1.2, color: [0.7, 0.62, 0.55], up: 0.5, grav: 0.2 });
  }
  splash(x: number, y: number, n = 24, power = 1) {
    for (let i = 0; i < n; i++) {
      const a = Math.PI * (0.2 + Math.random() * 0.6), s = (6 + Math.random() * 8) * power;
      this.smoke.spawn({ x: x + (Math.random() - 0.5) * 0.8, y, z: 1 + (Math.random() - 0.5) * 2, vx: Math.cos(a) * s * 0.5, vy: Math.sin(a) * s, vz: (Math.random() - 0.5) * 2,
        max: 0.8 + Math.random() * 0.5, size: 0.25 + Math.random() * 0.35, grow: 0.2, r: 0.85, g: 0.97, b: 1, a: 0.95, drag: 0.6, grav: 1, rot: 0, vr: 0 });
    }
  }
  bubbles(x: number, y: number, n = 6) {
    for (let i = 0; i < n; i++) this.smoke.spawn({ x: x + (Math.random() - 0.5), y, z: 1.5, vx: 0, vy: 2 + Math.random() * 2, vz: 0, max: 1.2, size: 0.15 + Math.random() * 0.2, grow: 0, r: 0.8, g: 1, b: 1, a: 0.7, drag: 1, grav: -0.05, rot: 0, vr: 0 });
  }

  addDebris(x: number, y: number, color: THREE.Color, vx: number, vy: number, size = 0.22) {
    let d = this.debris.find((k) => !k.alive);
    if (!d) {
      if (this.debris.length >= this.maxDebris) { d = this.debris.reduce((a, b) => (a.life < b.life ? a : b)); }
      else { d = {} as Debris; this.debris.push(d); }
    }
    Object.assign(d, { x, y, z: (Math.random() - 0.5) * 2.4, vx, vy, vz: (Math.random() - 0.5) * 2, rx: Math.random() * 6, ry: Math.random() * 6, rz: Math.random() * 6, vr: (Math.random() - 0.5) * 14,
      s: size * (0.6 + Math.random() * 0.9), life: 4 + Math.random() * 3, color, alive: true, rest: 0 });
  }

  update(dt: number) {
    this.smoke.update(dt, this.wind);
    this.fire.update(dt, this.wind);
    let n = 0;
    for (const d of this.debris) {
      if (!d.alive) continue;
      d.life -= dt;
      if (d.life <= 0) { d.alive = false; continue; }
      if (d.rest < 1) {
        d.vy -= GRAVITY * dt;
        const nx = d.x + d.vx * dt, ny = d.y + d.vy * dt;
        if (this.terrain && this.terrain.solidAt(nx, ny)) {
          if (!this.terrain.solidAt(nx, d.y)) { d.x = nx; d.vy *= -0.3; d.vx *= 0.6; }
          else if (!this.terrain.solidAt(d.x, ny)) { d.y = ny; d.vx *= -0.4; }
          else { d.vx *= -0.3; d.vy *= -0.3; }
          d.vr *= 0.6;
          if (Math.abs(d.vy) < 1 && Math.abs(d.vx) < 1) d.rest += dt * 4;
        } else { d.x = nx; d.y = ny; }
        d.z += d.vz * dt; d.rx += d.vr * dt; d.rz += d.vr * 0.7 * dt;
      }
      const fade = Math.min(1, d.life);
      this.e.set(d.rx, d.ry, d.rz); this.q.setFromEuler(this.e);
      this.v.set(d.x, d.y, d.z); this.sc.setScalar(d.s * fade);
      this.m.compose(this.v, this.q, this.sc);
      this.debrisMesh.setMatrixAt(n, this.m);
      this.debrisMesh.setColorAt(n, d.color);
      n++;
    }
    this.debrisMesh.count = n;
    this.debrisMesh.instanceMatrix.needsUpdate = true;
    if (this.debrisMesh.instanceColor) this.debrisMesh.instanceColor.needsUpdate = true;
  }
}
