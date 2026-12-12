import * as THREE from 'three';
import { RNG } from '../core/rng';
import { WORLD_W } from '../core/constants';
import { parts, box, cyl, sph } from './props';

/**
 * Layered, animated Istanbul backdrop: sunset sky with clouds, the historic
 * peninsula skyline with domes & minarets, Galata Tower, city lights, ferries
 * crossing the Bosphorus and flocks of seagulls. Fog keeps it visually
 * separate from the playable foreground.
 */
export type SkyName = 'sunset' | 'day' | 'night' | 'dawn' | 'storm';
/** Sky palettes (linear-ish rgb as hex) per time of day. */
const SKIES: Record<SkyName, { top: number; mid: number; low: number; hor: number; sun: number; stars: number; tint: [number, number, number] }> = {
  sunset: { top: 0x1a1242, mid: 0x5c2970, low: 0xeb5c7a, hor: 0xff9e66, sun: 0.36, stars: 1, tint: [1, 1, 1] },
  day: { top: 0x2a5aa8, mid: 0x4a8ad0, low: 0x9ccbec, hor: 0xe8e4d0, sun: 0.75, stars: 0, tint: [1.5, 1.85, 2.1] },
  night: { top: 0x04061a, mid: 0x0c1438, low: 0x1e2a5a, hor: 0x5a4a7a, sun: 0.12, stars: 1.6, tint: [0.45, 0.5, 0.75] },
  dawn: { top: 0x26386a, mid: 0x6a6aa0, low: 0xe0a0a0, hor: 0xffd0a0, sun: 0.28, stars: 0.4, tint: [1.25, 1.2, 1.35] },
  storm: { top: 0x1a1e26, mid: 0x30363f, low: 0x5a606a, hor: 0x8a8a8a, sun: 0.5, stars: 0, tint: [0.9, 0.95, 1] },
};

const hex3 = (h: number) => new THREE.Vector3(((h >> 16) & 255) / 255, ((h >> 8) & 255) / 255, (h & 255) / 255);

export class Background {
  readonly group = new THREE.Group();
  private sky: THREE.Mesh;
  private ferries: { g: THREE.Group; speed: number; x0: number; x1: number }[] = [];
  private gulls: THREE.InstancedMesh;
  private gullData: { x: number; y: number; z: number; vx: number; ph: number; s: number }[] = [];
  private tmpM = new THREE.Matrix4();
  private time = 0;
  readonly centerX: number;

  constructor(opts: { centerX?: number; width?: number; quality: number; menu?: boolean; sky?: SkyName } = { quality: 2 }) {
    const pal = SKIES[opts.sky ?? 'sunset'];
    const cx = (this.centerX = opts.centerX ?? WORLD_W / 2);
    const width = opts.width ?? WORLD_W + 600;
    const r = new RNG(7);
    // ---------------- sky
    const skyMat = new THREE.ShaderMaterial({
      depthWrite: false,
      uniforms: { uTime: { value: 0 }, uSun: { value: new THREE.Vector2(0.62, pal.sun) }, uTop: { value: hex3(pal.top) }, uMid: { value: hex3(pal.mid) }, uLow: { value: hex3(pal.low) }, uHor: { value: hex3(pal.hor) }, uStars: { value: pal.stars } },
      vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);} `,
      fragmentShader: `
        varying vec2 vUv; uniform float uTime; uniform vec2 uSun; uniform vec3 uTop, uMid, uLow, uHor; uniform float uStars;
        float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
        float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
          return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
        float fbm(vec2 p){ float s=0.0,a=0.5; for(int i=0;i<5;i++){ s+=a*n(p); p*=2.03; a*=0.5;} return s; }
        void main(){
          float y = vUv.y;
          vec3 top = uTop, mid = uMid, low = uLow, hor = uHor;
          vec3 c = mix(hor, low, smoothstep(0.0,0.18,y));
          c = mix(c, mid, smoothstep(0.15,0.45,y));
          c = mix(c, top, smoothstep(0.45,0.95,y));
          vec2 d = (vUv - uSun) * vec2(2.4, 1.0);
          float sd = length(d);
          c += vec3(1.0,0.6,0.3) * exp(-sd*7.0) * 0.9 + vec3(1.0,0.85,0.6)*smoothstep(0.035,0.02,sd);
          // clouds: streaky, lit from below by the sunset
          vec2 cp = vec2(vUv.x*7.0 + uTime*0.004, vUv.y*22.0);
          float cl = fbm(cp + fbm(cp*0.5)*1.5);
          float band = smoothstep(0.12,0.3,y)*smoothstep(0.85,0.45,y);
          float cm = smoothstep(0.52,0.78,cl)*band;
          vec3 cc = mix(vec3(1.0,0.55,0.55), vec3(0.42,0.22,0.5), smoothstep(0.2,0.7,y));
          cc = mix(cc, vec3(1.0,0.75,0.55), exp(-sd*3.0));
          c = mix(c, cc, cm*0.75);
          // stars high up
          float st = step(0.9975, h(floor(vUv*vec2(900.0,300.0))));
          c += st * smoothstep(0.6,0.95,y) * 0.8 * uStars;
          gl_FragColor = vec4(c,1.0);
        }`,
    });
    this.sky = new THREE.Mesh(new THREE.PlaneGeometry(width * 3.2, 1400), skyMat);
    this.sky.position.set(cx, 380, -900);
    this.sky.renderOrder = -10;
    this.group.add(this.sky);

    // ---------------- far skyline (historic peninsula) with domes & minarets
    const far = this.skyline(r, width * 1.8, 0x3a2a5c, 0x5a3a70, 2.4, 1.0);
    far.position.set(cx, 0, -520);
    this.group.add(far);
    const mid = this.skyline(r, width * 1.3, 0x4b3466, 0x6a4a80, 1.6, 0.7);
    mid.position.set(cx + 60, 0, -330);
    this.group.add(mid);
    for (const m of [far, mid]) (m.material as THREE.MeshBasicMaterial).color.setRGB(...pal.tint);

    // ---------------- Galata Tower (background landmark like the reference)
    const tower = this.galataTower();
    tower.position.set(cx + 30, 18, -330);
    tower.scale.setScalar(2.4);
    this.group.add(tower);

    // ---------------- city lights (instanced glowing dots on the skylines)
    const lightGeo = new THREE.PlaneGeometry(0.9, 0.9);
    const lightMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.0, 0.75, 0.4).multiplyScalar(2.2), toneMapped: false, fog: true });
    const nL = opts.quality >= 2 ? 1400 : 600;
    const lights = new THREE.InstancedMesh(lightGeo, lightMat, nL);
    for (let i = 0; i < nL; i++) {
      const z = r.chance(0.5) ? -515 : -325;
      const x = cx + (r.next() - 0.5) * width * (z < -400 ? 1.7 : 1.25);
      const y = 6 + Math.pow(r.next(), 1.6) * (z < -400 ? 34 : 22);
      const s = 0.6 + r.next() * 1.4;
      this.tmpM.makeScale(s, s, s).setPosition(x, y, z);
      lights.setMatrixAt(i, this.tmpM);
    }
    lights.frustumCulled = false;
    lights.visible = pal.stars > 0;
    this.group.add(lights);

    // ---------------- ferries (vapur)
    for (let i = 0; i < 4; i++) {
      const f = this.ferry();
      const z = -60 - i * 45;
      const x0 = cx - width * 0.6, x1 = cx + width * 0.6;
      f.position.set(x0 + r.next() * (x1 - x0), 4.6, z);
      const speed = (3 + r.next() * 3) * (i % 2 ? -1 : 1);
      if (speed < 0) f.rotation.y = Math.PI;
      f.scale.setScalar(1.6 + i * 0.25);
      this.group.add(f);
      this.ferries.push({ g: f, speed, x0, x1 });
    }

    // ---------------- seagulls
    const gullGeo = parts([
      [box(0.5, 0.12, 0.16), '#f4f4f4'],
      [box(0.9, 0.04, 0.3), '#e8e8ee', [-0.55, 0.12, 0], [0, 0, 0.45]],
      [box(0.9, 0.04, 0.3), '#e8e8ee', [0.55, 0.12, 0], [0, 0, -0.45]],
      [box(0.2, 0.05, 0.31), '#333', [-0.98, 0.33, 0], [0, 0, 0.45]],
      [box(0.2, 0.05, 0.31), '#333', [0.98, 0.33, 0], [0, 0, -0.45]],
    ]);
    const nG = 26;
    this.gulls = new THREE.InstancedMesh(gullGeo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8 }), nG);
    for (let i = 0; i < nG; i++) {
      this.gullData.push({ x: cx + (r.next() - 0.5) * width, y: 40 + r.next() * 50, z: -10 - r.next() * 60, vx: (4 + r.next() * 4) * (r.chance(0.5) ? 1 : -1), ph: r.next() * 6, s: 0.9 + r.next() * 0.6 });
    }
    this.gulls.frustumCulled = false;
    this.group.add(this.gulls);
  }

  private skyline(r: RNG, width: number, colA: number, colB: number, scale: number, mosqueChance: number): THREE.Mesh {
    const list: [THREE.BufferGeometry, number | string, [number, number, number]?][] = [];
    const ca = new THREE.Color(colA), cb = new THREE.Color(colB);
    // hill base
    let x = -width / 2;
    while (x < width / 2) {
      const w = (6 + r.next() * 12) * scale, h = (4 + r.next() * 10) * scale;
      const c = ca.clone().lerp(cb, r.next());
      list.push([box(w, h, 4), '#' + c.getHexString(), [x + w / 2, 4 + h / 2 + Math.sin(x * 0.004) * 6 * scale + 6, 0]]);
      if (r.next() < 0.12 * mosqueChance) {
        // mosque: central dome, half domes, 2-4 minarets
        const mx = x + w / 2, by = 4 + h + Math.sin(x * 0.004) * 6 * scale + 6;
        const dr = (5 + r.next() * 3) * scale;
        list.push([box(dr * 3, dr * 1.2, 6), '#' + c.getHexString(), [mx, by + dr * 0.6, 0]]);
        list.push([sph(dr, 14), '#' + c.clone().multiplyScalar(1.1).getHexString(), [mx, by + dr * 1.2, 0]]);
        list.push([sph(dr * 0.55, 10), '#' + c.getHexString(), [mx - dr * 1.2, by + dr * 1.0, 0]]);
        list.push([sph(dr * 0.55, 10), '#' + c.getHexString(), [mx + dr * 1.2, by + dr * 1.0, 0]]);
        const nm = r.chance(0.5) ? 4 : 2;
        for (let k = 0; k < nm; k++) {
          const off = (k < 2 ? 1 : 1.6) * (k % 2 ? 1 : -1) * dr * 1.9;
          const mh = dr * (2.4 + (k < 2 ? 0.3 : 0));
          list.push([cyl(0.35 * scale, 0.45 * scale, mh, 6), '#' + c.clone().multiplyScalar(1.15).getHexString(), [mx + off, by + mh / 2, 0]]);
          list.push([new THREE.ConeGeometry(0.6 * scale, 2.6 * scale, 6), '#' + c.getHexString(), [mx + off, by + mh + 1.3 * scale, 0]]);
        }
      }
      x += w * (0.6 + r.next() * 0.5);
    }
    const g = parts(list as any);
    const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, fog: true }));
    return m;
  }

  private galataTower(): THREE.Group {
    const g = new THREE.Group();
    const stone = new THREE.MeshStandardMaterial({ color: 0x9a8a9a, roughness: 0.9 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x4a3a5a, roughness: 0.9 });
    const roof = new THREE.MeshStandardMaterial({ color: 0x3a3050, roughness: 0.6, metalness: 0.3 });
    const body = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.8, 22, 20), stone); body.position.y = 11; g.add(body);
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.2, 0.6, 20), dark); ring.position.y = 22.3; g.add(ring);
    const top = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.3, 3.6, 20), stone); top.position.y = 24.2; g.add(top);
    const cone = new THREE.Mesh(new THREE.ConeGeometry(3.6, 7.5, 20), roof); cone.position.y = 29.8; g.add(cone);
    const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.12, 2.2, 6), roof); spire.position.y = 34.6; g.add(spire);
    const winMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1, 0.75, 0.45).multiplyScalar(2.5), toneMapped: false });
    for (let i = 0; i < 9; i++) {
      const a = -Math.PI / 2 + (i - 4) * 0.33;
      const w = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 1.3), winMat);
      w.position.set(Math.cos(a) * 3.25, 24.2, -Math.sin(a) * 3.25);
      w.lookAt(Math.cos(a) * 10, 24.2, -Math.sin(a) * 10);
      g.add(w);
      if (i % 2 === 0) for (const yy of [8, 15]) { const w2 = w.clone(); w2.position.y = yy; w2.position.multiplyScalar(1); w2.position.set(Math.cos(a) * 3.65, yy, -Math.sin(a) * 3.65); g.add(w2); }
    }
    // spotlight glow at the base
    const glowMat = new THREE.MeshBasicMaterial({ color: 0xffb070, transparent: true, opacity: 0.25, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending });
    void glowMat;
    // hill under the tower
    const hill = new THREE.Mesh(new THREE.SphereGeometry(30, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x40305a, fog: true }));
    void hill;
    return g;
  }

  private ferry(): THREE.Group {
    const g = new THREE.Group();
    const hull = parts([
      [box(14, 1.6, 3.2), '#f2f2f2', [0, 0.8, 0]], [box(14.2, 0.5, 3.3), '#2a2a2a', [0, 0.1, 0]],
      [box(11, 1.3, 2.9), '#f6f6f6', [0, 2.25, 0]], [box(8, 1.1, 2.6), '#ececec', [0, 3.45, 0]],
      [cyl(0.55, 0.6, 2.0, 10), '#e8e8e8', [0.5, 5.0, 0]], [cyl(0.58, 0.58, 0.5, 10), '#222', [0.5, 6.0, 0]],
      [box(14.3, 0.18, 3.32), '#c0392b', [0, 1.55, 0]],
    ]);
    g.add(new THREE.Mesh(hull, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5 })));
    const wm = new THREE.MeshBasicMaterial({ color: new THREE.Color(1, 0.85, 0.55).multiplyScalar(2.4), toneMapped: false });
    const w1 = new THREE.Mesh(new THREE.PlaneGeometry(10.4, 0.5), wm); w1.position.set(0, 2.3, 1.47); g.add(w1);
    const w2 = new THREE.Mesh(new THREE.PlaneGeometry(7.4, 0.45), wm); w2.position.set(0, 3.5, 1.32); g.add(w2);
    // reflection streak
    const rm = new THREE.MeshBasicMaterial({ color: 0xffc070, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
    const refl = new THREE.Mesh(new THREE.PlaneGeometry(11, 5), rm); refl.rotation.x = -Math.PI / 2; refl.position.set(0, 0.05, 3.5); g.add(refl);
    return g;
  }

  update(dt: number) {
    this.time += dt;
    (this.sky.material as THREE.ShaderMaterial).uniforms.uTime.value = this.time;
    for (const f of this.ferries) {
      f.g.position.x += f.speed * dt;
      if (f.speed > 0 && f.g.position.x > f.x1) f.g.position.x = f.x0;
      if (f.speed < 0 && f.g.position.x < f.x0) f.g.position.x = f.x1;
      f.g.position.y = 4.6 + Math.sin(this.time * 0.8 + f.x0) * 0.08;
    }
    const q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3(), p = new THREE.Vector3();
    this.gullData.forEach((gd, i) => {
      gd.x += gd.vx * dt;
      if (gd.x > this.centerX + 400) gd.x = this.centerX - 400;
      if (gd.x < this.centerX - 400) gd.x = this.centerX + 400;
      const flap = Math.sin(this.time * 9 + gd.ph);
      e.set(0, gd.vx > 0 ? 0 : Math.PI, Math.sin(this.time * 0.7 + gd.ph) * 0.15);
      q.setFromEuler(e);
      s.set(gd.s, gd.s * (0.6 + flap * 0.5), gd.s);
      p.set(gd.x, gd.y + Math.sin(this.time * 0.9 + gd.ph) * 1.5, gd.z);
      this.tmpM.compose(p, q, s);
      this.gulls.setMatrixAt(i, this.tmpM);
    });
    this.gulls.instanceMatrix.needsUpdate = true;
  }
}
