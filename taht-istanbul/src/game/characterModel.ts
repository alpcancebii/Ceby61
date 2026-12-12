import { OUTFITS } from './cosmetics';
import * as THREE from 'three';
import { CharDef } from './characters';
import { canvasTexture } from '../render/textures';

export type Anim = 'idle' | 'walk' | 'run' | 'jump' | 'flip' | 'fall' | 'fly' | 'chute' | 'hang' | 'climb' | 'crouch' | 'slide'
  | 'tumble' | 'down' | 'getup' | 'aim' | 'swing' | 'victory' | 'defeat' | 'drown' | 'dead' | 'hurt' | 'swim';
export type Face = 'idle' | 'happy' | 'angry' | 'scared' | 'surprised' | 'hurt' | 'dizzy' | 'smug' | 'focus' | 'sad';

const matCache = new Map<string, THREE.MeshStandardMaterial>();
function mat(color: string, rough = 0.7, metal = 0, extra: Partial<THREE.MeshStandardMaterialParameters> = {}): THREE.MeshStandardMaterial {
  const key = color + rough + metal + (extra.map ? (extra.map as any).uuid : '') + (extra.emissive ?? '');
  let m = matCache.get(key);
  if (!m) { m = new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...extra }); matCache.set(key, m); }
  return m;
}
const stripeTexCache = new Map<string, THREE.Texture>();
function stripes(base: string, line: string) {
  const k = base + line;
  let t = stripeTexCache.get(k);
  if (!t) {
    t = canvasTexture(64, 64, (g) => { g.fillStyle = base; g.fillRect(0, 0, 64, 64); g.fillStyle = line; for (let x = 4; x < 64; x += 12) g.fillRect(x, 0, 2, 64); });
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 1);
    stripeTexCache.set(k, t);
  }
  return t;
}
function trackTex(base: string, line: string) {
  const k = 'tr' + base + line;
  let t = stripeTexCache.get(k);
  if (!t) {
    t = canvasTexture(64, 64, (g) => { g.fillStyle = base; g.fillRect(0, 0, 64, 64); g.fillStyle = line; g.fillRect(0, 0, 6, 64); g.fillRect(12, 0, 6, 64); });
    stripeTexCache.set(k, t);
  }
  return t;
}

const G = {
  sph: new THREE.SphereGeometry(1, 20, 16),
  sphLo: new THREE.SphereGeometry(1, 10, 8),
  cyl: new THREE.CylinderGeometry(1, 1, 1, 12),
  cap: new THREE.CapsuleGeometry(1, 1, 6, 12),
  box: new THREE.BoxGeometry(1, 1, 1),
  torus: new THREE.TorusGeometry(1, 0.28, 8, 16, Math.PI),
  cone: new THREE.ConeGeometry(1, 1, 12),
};

function mesh(geo: THREE.BufferGeometry, m: THREE.Material, s: [number, number, number], p: [number, number, number] = [0, 0, 0], parent?: THREE.Object3D) {
  const o = new THREE.Mesh(geo, m);
  o.scale.set(...s); o.position.set(...p);
  o.castShadow = true;
  parent?.add(o);
  return o;
}

/**
 * Procedurally built stylised character: big head, small body, unique proportions,
 * hair, facial hair, outfit and accessories per definition. Fully procedural
 * skeleton animation (walk, run, flips, flying, flailing, victory/defeat dances) and
 * facial expressions (eyelids, brows, mouth shapes).
 */
export class CharacterModel {
  readonly root = new THREE.Group();     // positioned at feet
  readonly body = new THREE.Group();     // rotates for flips / tumbling (pivot at hips)
  private hips = new THREE.Group();
  private torso = new THREE.Group();
  private head = new THREE.Group();
  private armL = new THREE.Group(); private armR = new THREE.Group();
  private foreL = new THREE.Group(); private foreR = new THREE.Group();
  private legL = new THREE.Group(); private legR = new THREE.Group();
  private shinL = new THREE.Group(); private shinR = new THREE.Group();
  private lidL!: THREE.Mesh; private lidR!: THREE.Mesh;
  private pupilL!: THREE.Mesh; private pupilR!: THREE.Mesh;
  private browL!: THREE.Mesh; private browR!: THREE.Mesh;
  private mouthSmile!: THREE.Mesh; private mouthO!: THREE.Mesh; private mouthFlat!: THREE.Mesh; private mouthFrown!: THREE.Mesh;
  readonly hand = new THREE.Group();     // right hand attachment (held items)
  readonly jetpack = new THREE.Group();
  readonly chute = new THREE.Group();
  private flames: THREE.Mesh[] = [];
  private t = Math.random() * 10;
  private blink = 2;
  anim: Anim = 'idle';
  face: Face = 'idle';
  facing = 1;
  private facingSmooth = 1;
  aimAngle = 0;
  private hipH: number;
  private animT = 0;
  thrusting = false;
  opacity = 1;
  private allMats: THREE.Material[] = [];

  constructor(readonly def: CharDef, costume = 0, readonly familyColor = '#ffffff') {
    const d = def, c = costume >= 100 ? { ...d.costumes[0], ...OUTFITS[(costume - 100) % OUTFITS.length].c } as CharDef['costumes'][number] : d.costumes[costume % d.costumes.length];
    this.hipH = d.leg + 0.08;
    this.root.add(this.body);
    this.body.position.y = this.hipH;
    this.body.add(this.hips);
    const skin = mat(d.skin, 0.6);
    const jacketMat = c.stripes ? mat('#ffffff', 0.75, 0, { map: stripes(c.jacket, 'rgba(255,255,255,0.28)') })
      : c.track ? mat('#ffffff', 0.6, 0, { map: trackTex(c.jacket, c.accent) })
      : mat(c.jacket, c.leather ? 0.35 : 0.75, c.leather ? 0.15 : 0);
    const pantsMat = c.stripes ? mat('#ffffff', 0.75, 0, { map: stripes(c.pants, 'rgba(255,255,255,0.22)') }) : c.track ? mat('#ffffff', 0.6, 0, { map: trackTex(c.pants, c.accent) }) : mat(c.pants, 0.8);
    const shirtMat = mat(c.shirt, 0.7);
    const shoeMat = mat(c.shoes, 0.35, 0.1);
    const gold = mat('#e8b84a', 0.25, 0.9);

    // ---------- legs
    for (const [leg, shin, sx] of [[this.legL, this.shinL, -1], [this.legR, this.shinR, 1]] as const) {
      leg.position.set(sx * d.bodyW * 0.45, 0, 0);
      this.hips.add(leg);
      const lt = d.leg * 0.5;
      mesh(G.cap, pantsMat, [0.1 + d.bodyW * 0.12, lt * 0.5, 0.1 + d.bodyW * 0.12], [0, -lt * 0.5, 0], leg);
      shin.position.y = -lt; leg.add(shin);
      mesh(G.cap, pantsMat, [0.09 + d.bodyW * 0.1, lt * 0.45, 0.09 + d.bodyW * 0.1], [0, -lt * 0.5, 0], shin);
      mesh(G.sph, shoeMat, [0.12, 0.08, 0.2], [0, -lt - 0.02, 0.06], shin);
    }
    // ---------- torso
    this.hips.add(this.torso);
    const bw = d.bodyW, bh = d.bodyH;
    mesh(G.cap, jacketMat, [bw * 0.62, bh * 0.38, bw * 0.5], [0, bh * 0.45, 0], this.torso);
    if (d.belly > 0) mesh(G.sph, c.vest ? mat(c.jacket, 0.8) : shirtMat, [bw * 0.55 + d.belly * 0.35, bh * 0.4 + d.belly * 0.2, bw * 0.45 + d.belly * 0.55], [0, bh * 0.32, 0.05 + d.belly * 0.1], this.torso);
    // shirt V / tie
    mesh(G.box, shirtMat, [bw * 0.38, bh * 0.45, 0.02], [0, bh * 0.68, bw * 0.48 + d.belly * 0.15], this.torso).rotation.x = -0.15;
    if (c.tie) mesh(G.box, mat(c.tie, 0.5), [0.06, bh * 0.5, 0.025], [0, bh * 0.6, bw * 0.5 + d.belly * 0.18], this.torso).rotation.x = -0.18;
    if (c.vest) mesh(G.cap, mat(c.jacket, 0.85), [bw * 0.64, bh * 0.3, bw * 0.52], [0, bh * 0.5, 0], this.torso);
    if (c.hoodie) mesh(G.box, mat(c.accent, 0.5, 0, { emissive: c.accent, emissiveIntensity: 0.8 }), [bw * 0.5, 0.04, 0.02], [0, bh * 0.4, bw * 0.52], this.torso);
    // family sash / armband colour
    mesh(G.cyl, mat(this.familyColor, 0.4, 0, { emissive: this.familyColor, emissiveIntensity: 0.25 }), [bw * 0.66, 0.05, bw * 0.54], [0, bh * 0.08, 0], this.torso);
    if (d.acc.includes('chain')) mesh(G.torus, gold, [bw * 0.38, bw * 0.38, bw * 0.3], [0, bh * 0.8, bw * 0.42 + d.belly * 0.1], this.torso).rotation.set(Math.PI, 0, 0);
    // ---------- arms
    const shoulderY = bh * 0.82;
    for (const [arm, fore, sx] of [[this.armL, this.foreL, -1], [this.armR, this.foreR, 1]] as const) {
      arm.position.set(sx * (d.shoulder * 0.62 + 0.04), shoulderY, 0);
      this.torso.add(arm);
      const at = d.arm * 0.5;
      mesh(G.sph, jacketMat, [0.11 + bw * 0.08, 0.12, 0.11 + bw * 0.08], [0, 0, 0], arm);
      mesh(G.cap, jacketMat, [0.07 + bw * 0.08, at * 0.42, 0.07 + bw * 0.08], [0, -at * 0.5, 0], arm);
      fore.position.y = -at; arm.add(fore);
      mesh(G.cap, jacketMat, [0.065 + bw * 0.07, at * 0.4, 0.065 + bw * 0.07], [0, -at * 0.45, 0], fore);
      const handMat = d.acc.includes('gloves') ? mat('#1a1a1a', 0.5) : skin;
      mesh(G.sph, handMat, [0.085, 0.09, 0.085], [0, -at - 0.02, 0], fore);
      if (sx > 0) { this.hand.position.set(0, -at - 0.05, 0.05); fore.add(this.hand); }
      if (sx < 0 && d.acc.includes('watch')) mesh(G.cyl, gold, [0.08, 0.04, 0.08], [0, -at + 0.06, 0], fore);
      if (sx > 0 && d.acc.includes('rings')) mesh(G.cyl, gold, [0.05, 0.03, 0.05], [0.04, -at - 0.04, 0.05], fore);
      if (sx < 0 && d.acc.includes('tesbih')) {
        for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; mesh(G.sphLo, mat('#7a1a1a', 0.3), [0.025, 0.025, 0.025], [Math.cos(a) * 0.07, -at - 0.12 + Math.sin(a) * 0.07, 0.05], fore); }
      }
    }
    // ---------- head
    const hr = d.head;
    this.head.position.y = bh + hr * 0.82;
    this.torso.add(this.head);
    mesh(G.cyl, skin, [0.1, 0.12, 0.1], [0, -hr * 0.85, 0], this.head);
    const skull = mesh(G.sph, skin, [hr, hr * (d.female ? 1.02 : 0.98), hr * 0.95], [0, 0, 0], this.head);
    skull.castShadow = true;
    // ears
    for (const sx of [-1, 1]) mesh(G.sph, skin, [hr * 0.16, hr * 0.22, hr * 0.1], [sx * hr * 0.95, -hr * 0.02, 0], this.head);
    // eyes
    const eyeY = hr * 0.1, eyeX = hr * 0.36, eyeZ = hr * 0.8;
    const eyeS = d.eyes === 'big' ? 0.26 : d.eyes === 'squint' ? 0.19 : 0.22;
    const white = d.eyes === 'glow' ? mat('#000', 1, 0, { emissive: c.accent, emissiveIntensity: 3 }) : mat('#ffffff', 0.25);
    const pupilM = d.eyes === 'glow' ? mat('#fff', 1, 0, { emissive: '#ffffff', emissiveIntensity: 4 }) : mat('#1a1410', 0.2);
    for (const sx of [-1, 1]) {
      mesh(G.sph, white, [hr * eyeS, hr * eyeS * (d.eyes === 'squint' ? 0.75 : 1.1), hr * eyeS * 0.6], [sx * eyeX, eyeY, eyeZ], this.head);
      const pupil = mesh(G.sph, pupilM, [hr * eyeS * 0.48, hr * eyeS * 0.55, hr * eyeS * 0.3], [sx * eyeX, eyeY, eyeZ + hr * eyeS * 0.5], this.head);
      const lid = mesh(G.sph, skin, [hr * eyeS * 1.12, hr * eyeS * 1.2, hr * eyeS * 0.7], [sx * eyeX, eyeY + hr * eyeS * 1.1, eyeZ + 0.005], this.head);
      const brow = mesh(G.box, mat(d.hairColor === '#e8e8e8' ? '#d8d8d8' : d.hair === 'bald' ? '#2a2020' : d.hairColor, 0.8), [hr * 0.36, hr * 0.06 * d.brows, hr * 0.08], [sx * eyeX, eyeY + hr * 0.34, eyeZ + 0.02], this.head);
      if (sx < 0) { this.pupilL = pupil; this.lidL = lid; this.browL = brow; } else { this.pupilR = pupil; this.lidR = lid; this.browR = brow; }
    }
    if (d.eyes === 'glow') { // hood shadow over face
      mesh(G.sph, mat('#050508', 1), [hr * 0.86, hr * 0.7, hr * 0.5], [0, 0, hr * 0.5], this.head).renderOrder = -1;
      for (const m of [this.pupilL, this.pupilR, this.lidL, this.lidR, this.browL, this.browR]) m.visible = m === this.pupilL || m === this.pupilR ? true : false;
      this.pupilL.position.z += hr * 0.15; this.pupilR.position.z += hr * 0.15;
    }
    // nose
    mesh(G.sph, mat(d.skin, 0.55), [hr * 0.16, hr * 0.15, hr * 0.18], [0, -hr * 0.08, hr * 0.95], this.head);
    // mouth variants
    const mouthMat = mat(d.lips ?? '#5a1a1a', 0.5);
    const mouthY = -hr * 0.4, mouthZ = hr * 0.85;
    this.mouthSmile = mesh(G.torus, mouthMat, [hr * 0.2, hr * 0.15, hr * 0.15], [0, mouthY + hr * 0.08, mouthZ], this.head);
    this.mouthSmile.rotation.z = Math.PI;
    this.mouthFrown = mesh(G.torus, mouthMat, [hr * 0.18, hr * 0.12, hr * 0.15], [0, mouthY - hr * 0.06, mouthZ], this.head);
    this.mouthO = mesh(G.sph, mat('#3a0a0a', 0.6), [hr * 0.14, hr * 0.17, hr * 0.08], [0, mouthY, mouthZ + 0.01], this.head);
    this.mouthFlat = mesh(G.box, mouthMat, [hr * 0.3, hr * 0.05, hr * 0.06], [0, mouthY, mouthZ + 0.02], this.head);
    if (d.acc.includes('goldTooth')) mesh(G.box, gold, [hr * 0.06, hr * 0.06, hr * 0.03], [hr * 0.06, mouthY + hr * 0.02, mouthZ + 0.03], this.head);
    // facial hair
    const hairMat = mat(d.hairColor, 0.85);
    if (d.mustache === 'thick' || d.mustache === 'white') {
      const mm = d.mustache === 'white' ? mat('#f0f0f0', 0.9) : mat('#2a1a14', 0.9);
      for (const sx of [-1, 1]) {
        const ms = mesh(G.cap, mm, [hr * 0.09, hr * 0.17, hr * 0.09], [sx * hr * 0.17, -hr * 0.24, hr * 0.92], this.head);
        ms.rotation.z = sx * 1.25; ms.rotation.x = 0.2;
      }
    } else if (d.mustache === 'thin') {
      for (const sx of [-1, 1]) { const ms = mesh(G.box, mat('#2a1a14', 0.9), [hr * 0.22, hr * 0.04, hr * 0.05], [sx * hr * 0.12, -hr * 0.26, hr * 0.94], this.head); ms.rotation.z = sx * 0.2; }
    }
    if (d.beard === 'full') mesh(G.sph, mat('#1a1414', 0.95), [hr * 0.62, hr * 0.42, hr * 0.5], [0, -hr * 0.52, hr * 0.38], this.head);
    if (d.beard === 'stubble') mesh(G.sph, mat('#3a2e28', 1, 0, { transparent: true, opacity: 0.35 }), [hr * 0.86, hr * 0.55, hr * 0.85], [0, -hr * 0.38, hr * 0.08], this.head);
    // hair styles
    switch (d.hair) {
      case 'slick': mesh(G.sph, mat(d.hairColor, 0.25, 0.2), [hr * 1.03, hr * 0.7, hr * 1.02], [0, hr * 0.32, -hr * 0.08], this.head); break;
      case 'bald': mesh(G.sph, mat(d.skin, 0.25, 0.1), [hr * 1.005, hr * 0.98, hr * 0.955], [0, 0.002, 0], this.head); break;
      case 'sides': for (const sx of [-1, 1]) mesh(G.sph, hairMat, [hr * 0.3, hr * 0.45, hr * 0.6], [sx * hr * 0.82, hr * 0.05, -hr * 0.15], this.head); mesh(G.sph, hairMat, [hr * 0.85, hr * 0.5, hr * 0.4], [0, hr * 0.0, -hr * 0.6], this.head); break;
      case 'short': mesh(G.sph, hairMat, [hr * 1.03, hr * 0.62, hr * 1.0], [0, hr * 0.42, -hr * 0.05], this.head); break;
      case 'spiky':
        mesh(G.sph, hairMat, [hr * 1.02, hr * 0.6, hr * 1.0], [0, hr * 0.42, -hr * 0.05], this.head);
        for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2; const sp = mesh(G.cone, hairMat, [hr * 0.18, hr * 0.5, hr * 0.18], [Math.cos(a) * hr * 0.5, hr * 0.85, Math.sin(a) * hr * 0.45 - hr * 0.05], this.head); sp.rotation.set(Math.sin(a) * 0.6, 0, -Math.cos(a) * 0.6); }
        break;
      case 'bob':
        mesh(G.sph, hairMat, [hr * 1.1, hr * 1.0, hr * 1.05], [0, hr * 0.12, -hr * 0.1], this.head);
        mesh(G.box, hairMat, [hr * 1.6, hr * 0.3, hr * 0.4], [0, hr * 0.62, hr * 0.62], this.head).rotation.x = 0.4;
        break;
      case 'pony':
        mesh(G.sph, hairMat, [hr * 1.05, hr * 0.8, hr * 1.02], [0, hr * 0.25, -hr * 0.08], this.head);
        mesh(G.cap, hairMat, [hr * 0.2, hr * 0.5, hr * 0.2], [0, -hr * 0.1, -hr * 1.1], this.head).rotation.x = 0.5;
        break;
      case 'hood': {
        const hm = mat(c.jacket, 0.85);
        mesh(G.sph, hm, [hr * 1.18, hr * 1.18, hr * 1.12], [0, hr * 0.06, -hr * 0.12], this.head);
        mesh(G.torus, hm, [hr * 0.95, hr * 1.05, hr * 0.6], [0, -hr * 0.05, hr * 0.62], this.head).rotation.z = 0;
        break;
      }
      default: break;
    }
    if (d.acc.includes('earrings')) for (const sx of [-1, 1]) mesh(G.sph, gold, [0.03, 0.05, 0.03], [sx * hr * 0.96, -hr * 0.25, 0.02], this.head);
    if (d.acc.includes('earpiece')) mesh(G.sph, mat('#111', 0.3), [0.04, 0.05, 0.04], [hr * 0.98, -hr * 0.02, 0.02], this.head);
    if (d.acc.includes('cigar')) { mesh(G.cyl, mat('#5a3418', 0.8), [0.025, 0.2, 0.025], [hr * 0.25, -hr * 0.42, hr * 0.98], this.head).rotation.set(1.3, 0, 0.5); mesh(G.sph, mat('#ff6020', 1, 0, { emissive: '#ff4010', emissiveIntensity: 3 }), [0.03, 0.03, 0.03], [hr * 0.36, -hr * 0.44, hr * 1.12], this.head); }
    // glasses
    if (d.glasses && d.glasses !== 'none') {
      const lens = d.glasses === 'dark' ? mat('#050505', 0.1, 0.5) : d.glasses === 'gold' ? mat('#3a2a10', 0.1, 0.6) : mat('#ff3aa0', 0.15, 0.3, { emissive: '#ff3aa0', emissiveIntensity: 0.4 });
      const frame = d.glasses === 'color' ? mat('#30e0ff', 0.3) : gold;
      for (const sx of [-1, 1]) mesh(G.sph, lens, [hr * 0.27, hr * 0.2, hr * 0.08], [sx * eyeX, eyeY, eyeZ + hr * 0.14], this.head);
      mesh(G.box, frame, [hr * 1.5, hr * 0.04, hr * 0.04], [0, eyeY + hr * 0.12, eyeZ + hr * 0.12], this.head);
    }
    // hats
    if (d.hat !== 'none') {
      const hm = mat(d.hatColor || '#222', 0.7);
      if (d.hat === 'fedora') {
        mesh(G.cyl, hm, [hr * 1.45, hr * 0.06, hr * 1.35], [0, hr * 0.62, 0], this.head);
        mesh(G.cyl, hm, [hr * 0.78, hr * 0.55, hr * 0.74], [0, hr * 0.9, 0], this.head);
        mesh(G.cyl, mat('#8a1a22', 0.6), [hr * 0.8, hr * 0.12, hr * 0.76], [0, hr * 0.72, 0], this.head);
      } else if (d.hat === 'flatcap') {
        mesh(G.sph, hm, [hr * 1.05, hr * 0.4, hr * 1.05], [0, hr * 0.6, 0], this.head);
        mesh(G.box, hm, [hr * 0.9, hr * 0.06, hr * 0.5], [0, hr * 0.56, hr * 0.9], this.head).rotation.x = 0.15;
      } else {
        mesh(G.sph, hm, [hr * 1.04, hr * 0.55, hr * 1.04], [0, hr * 0.48, 0], this.head);
        const visor = mesh(G.box, hm, [hr * 0.95, hr * 0.06, hr * 0.7], [0, hr * 0.5, d.hat === 'capBack' ? -hr * 1.1 : hr * 1.1], this.head);
        visor.rotation.x = d.hat === 'capBack' ? -0.15 : 0.15;
      }
    }

    // ---------- jetpack (hidden until used)
    const jp = this.jetpack;
    const tank = mat('#c8a040', 0.3, 0.8), dark = mat('#2a2a30', 0.5, 0.6);
    mesh(G.cap, tank, [0.11, 0.18, 0.11], [-0.12, 0, 0], jp); mesh(G.cap, tank, [0.11, 0.18, 0.11], [0.12, 0, 0], jp);
    mesh(G.box, dark, [0.36, 0.2, 0.08], [0, 0.05, 0.08], jp);
    mesh(G.cone, dark, [0.09, 0.12, 0.09], [-0.12, -0.28, 0], jp).rotation.x = Math.PI;
    mesh(G.cone, dark, [0.09, 0.12, 0.09], [0.12, -0.28, 0], jp).rotation.x = Math.PI;
    const flameMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.0, 0.6, 0.2).multiplyScalar(3), transparent: true, opacity: 0.9, toneMapped: false, depthWrite: false, blending: THREE.AdditiveBlending });
    for (const sx of [-0.12, 0.12]) {
      const f = mesh(G.cone, flameMat, [0.08, 0.5, 0.08], [sx, -0.58, 0], jp); f.rotation.x = Math.PI; f.castShadow = false; this.flames.push(f);
    }
    jp.position.set(0, bh * 0.55, -bw * 0.5 - 0.12);
    jp.visible = false;
    this.torso.add(jp);
    // ---------- parachute (hidden)
    const canopy = new THREE.Mesh(new THREE.SphereGeometry(1.2, 16, 6, 0, Math.PI * 2, 0, Math.PI / 2.4), new THREE.MeshStandardMaterial({
      side: THREE.DoubleSide, roughness: 0.8,
      map: canvasTexture(128, 32, (g) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#f4f0e6' : this.familyColor; g.fillRect(i * 16, 0, 16, 32); } }),
    }));
    canopy.position.y = 2.4; canopy.scale.y = 0.6; canopy.castShadow = true;
    this.chute.add(canopy);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const l = mesh(G.cyl, mat('#ddd', 0.8), [0.008, 1.3, 0.008], [sx * 0.55, 1.75, sz * 0.3], this.chute);
      l.rotation.z = -sx * 0.4; l.castShadow = false;
    }
    this.chute.visible = false;
    this.root.add(this.chute);

    // per-character material instances (so invisibility/fades never leak to other characters)
    const clones = new Map<THREE.Material, THREE.Material>();
    this.root.traverse((o) => {
      const me = o as THREE.Mesh; if (!me.isMesh) return;
      const m = me.material as THREE.Material;
      let c2 = clones.get(m);
      if (!c2) { c2 = m.clone(); (c2 as any)._wasTransparent = m.transparent; (c2 as any)._baseOp = m.opacity; clones.set(m, c2); this.allMats.push(c2); }
      me.material = c2;
    });
    this.setFace('idle');
  }

  setFace(f: Face) {
    this.face = f;
    const show = (m: THREE.Mesh) => { for (const k of [this.mouthSmile, this.mouthO, this.mouthFlat, this.mouthFrown]) k.visible = k === m; };
    const hr = this.def.head;
    let brow = 0, browY = 0, lid = 0, pupil = 1;
    switch (f) {
      case 'happy': show(this.mouthSmile); brow = -0.1; browY = 0.03; break;
      case 'smug': show(this.mouthSmile); brow = 0.15; lid = 0.45; break;
      case 'angry': show(this.mouthFrown); brow = 0.45; browY = -0.04; lid = 0.25; break;
      case 'focus': show(this.mouthFlat); brow = 0.2; lid = 0.3; break;
      case 'scared': show(this.mouthO); brow = -0.4; browY = 0.06; pupil = 0.6; break;
      case 'surprised': show(this.mouthO); brow = -0.2; browY = 0.08; pupil = 0.8; break;
      case 'hurt': show(this.mouthFrown); brow = -0.35; lid = 0.6; break;
      case 'dizzy': show(this.mouthO); lid = 0.4; pupil = 0.5; break;
      case 'sad': show(this.mouthFrown); brow = -0.45; lid = 0.3; break;
      default: show(this.def.female ? this.mouthSmile : this.mouthFlat); break;
    }
    this.browL.rotation.z = -brow; this.browR.rotation.z = brow;
    const by = hr * 0.1 + hr * 0.34 + browY * hr * 2;
    this.browL.position.y = by; this.browR.position.y = by;
    (this as any)._lid = lid;
    this.pupilL.scale.setScalar(1); this.pupilR.scale.setScalar(1);
    const eyeS = this.def.eyes === 'big' ? 0.26 : this.def.eyes === 'squint' ? 0.19 : 0.22;
    for (const p of [this.pupilL, this.pupilR]) p.scale.set(hr * eyeS * 0.48 * pupil, hr * eyeS * 0.55 * pupil, hr * eyeS * 0.3);
  }

  setAnim(a: Anim) {
    if (a !== this.anim) { this.anim = a; this.animT = 0; }
  }

  setOpacity(o: number) {
    if (Math.abs(o - this.opacity) < 0.01) return;
    this.opacity = o;
    for (const m of this.allMats) { const was = m.transparent; m.transparent = o < 1 || (m as any)._wasTransparent; m.opacity = (m as any)._baseOp * o; if (was !== m.transparent) m.needsUpdate = true; }
  }

  /** speed: horizontal speed for gait; vy for air poses. */
  update(dt: number, speed: number, vy: number) {
    const d = this.def, gt = d.gait;
    this.t += dt; this.animT += dt;
    const t = this.t, at = this.animT;
    // facing: 3/4 view so the face stays readable in 2.5D
    this.facingSmooth += (this.facing - this.facingSmooth) * Math.min(1, dt * 12);
    let yaw = this.facingSmooth * 0.95;
    // reset pose
    const P = { hipY: this.hipH, bodyRotZ: 0, bodyRotX: 0, torsoX: gt.lean * 0.5, torsoZ: 0, headX: 0, headZ: 0, headY: 0,
      aL: 0.08, aR: -0.08, aLx: 0, aRx: 0, fL: 0, fR: 0, lL: 0, lR: 0, sL: 0, sR: 0, legSpread: 0 };
    const ph = t * (this.anim === 'run' ? 13 : 8.5) * gt.speed;
    switch (this.anim) {
      case 'idle': {
        const br = Math.sin(t * 2.2);
        P.hipY += br * 0.008; P.torsoX += br * 0.02; P.aL = 0.12 + br * 0.03; P.aR = -0.12 - br * 0.03; P.headX = Math.sin(t * 0.7) * 0.05; P.headZ = Math.sin(t * 0.5) * 0.06;
        if (gt.jitter) { P.headZ += Math.sin(t * 17) * 0.05; P.torsoZ = Math.sin(t * 13) * 0.04; }
        if (d.id === 'riza') { P.aLx = -0.4; P.fL = -1.2; P.aRx = -0.4; P.fR = -1.2; } // hands on belly
        if (d.id === 'kemal') { P.aLx = 0.6; P.fL = -0.8; P.fR = -0.5; P.aRx = -0.3; }
        break;
      }
      case 'walk': case 'run': {
        const run = this.anim === 'run';
        const amp = (run ? 0.95 : 0.6) * (0.6 + gt.swing * 0.4);
        const s = Math.sin(ph), cphase = Math.cos(ph);
        P.lL = s * amp; P.lR = -s * amp;
        P.sL = Math.max(0, -cphase) * amp * 1.2; P.sR = Math.max(0, cphase) * amp * 1.2;
        P.aLx = -s * amp * 0.9 * gt.swing; P.aRx = s * amp * 0.9 * gt.swing;
        P.fL = -0.3 - (run ? 0.9 : 0.2); P.fR = -0.3 - (run ? 0.9 : 0.2);
        P.hipY += Math.abs(Math.sin(ph)) * 0.05 * gt.bounce * (run ? 1.6 : 1);
        P.torsoZ = Math.sin(ph) * gt.sway * 0.4; P.torsoX = gt.lean + (run ? 0.25 : 0.05);
        P.headZ = -P.torsoZ * 0.6;
        if (gt.jitter) P.headZ += Math.sin(t * 23) * 0.08;
        break;
      }
      case 'crouch': P.hipY = this.hipH * 0.6; P.lL = -1.1; P.lR = -0.9; P.sL = 2.0; P.sR = 1.8; P.torsoX = 0.4; P.aLx = -0.6; P.aRx = -0.6; P.fL = -1.2; P.fR = -1.2; break;
      case 'slide': P.hipY = this.hipH * 0.45; P.lL = -1.4; P.lR = -1.2; P.sL = 0.2; P.sR = 0.3; P.torsoX = -0.7; P.aL = 1.2; P.aR = -1.2; break;
      case 'jump': P.lL = -0.9; P.lR = -0.4; P.sL = 1.4; P.sR = 0.8; P.aL = 1.8; P.aR = -1.8; P.torsoX = -0.1; break;
      case 'flip': {
        P.lL = -1.3; P.lR = -1.3; P.sL = 2.1; P.sR = 2.1; P.aLx = -1.2; P.aRx = -1.2; P.fL = -1.5; P.fR = -1.5;
        P.bodyRotX = -Math.min(1, at / 0.55) * Math.PI * 2 * (this.flipDir || 1);
        break;
      }
      case 'fall': {
        P.aL = 2.4 + Math.sin(t * 22) * 0.6; P.aR = -2.4 - Math.sin(t * 22 + 1) * 0.6; P.lL = Math.sin(t * 18) * 0.8; P.lR = -Math.sin(t * 18) * 0.8; P.sL = 0.6; P.sR = 0.6;
        P.headX = -0.2; break;
      }
      case 'fly': P.lL = 0.2 + Math.sin(t * 6) * 0.15; P.lR = 0.1 - Math.sin(t * 6) * 0.15; P.sL = 0.5; P.sR = 0.6; P.aLx = -0.9; P.aRx = -0.9; P.fL = -0.4; P.fR = -0.4; P.torsoX = 0.25; P.headX = -0.15; break;
      case 'chute': P.aL = 2.6; P.aR = -2.6; P.fL = 0.3; P.fR = -0.3; P.lL = Math.sin(t * 2) * 0.3; P.lR = -Math.sin(t * 2) * 0.3; P.sL = 0.3; P.sR = 0.3; break;
      case 'hang': P.aL = 2.9; P.aR = -2.9; P.lL = Math.sin(t * 3) * 0.2; P.lR = -Math.sin(t * 3) * 0.2; P.torsoX = -0.1; P.headX = 0.2; yaw = this.facingSmooth * 1.4; break;
      case 'climb': { const c = Math.sin(t * 7 * Math.max(0.2, Math.min(1, Math.abs(vy) / 3 + (speed > 0.1 ? 0.5 : 0)))); P.aL = 2.6 + c * 0.4; P.aR = -2.6 + c * 0.4; P.lL = -0.6 - c * 0.5; P.lR = -0.6 + c * 0.5; P.sL = 1.0; P.sR = 1.0; yaw = 3.14; break; }
      case 'swing': P.aL = 2.8; P.aR = -2.8; P.lL = -0.3; P.lR = 0.3; P.sL = 0.8; P.sR = 0.4; break;
      case 'tumble': P.bodyRotX = t * 14 * (this.flipDir || 1); P.aL = 1.5; P.aR = -1.5; P.lL = 0.6; P.lR = -0.6; break;
      case 'down': P.hipY = 0.25; P.bodyRotX = -1.45; P.aL = 1.4; P.aR = -1.4; P.lL = 0.2; P.lR = -0.2; P.headX = -0.2; break;
      case 'getup': { const k = Math.min(1, at / 0.5); P.hipY = 0.25 + (this.hipH - 0.25) * k; P.bodyRotX = -1.45 * (1 - k); P.lL = -0.9 * (1 - k); P.sL = 1.5 * (1 - k); break; }
      case 'hurt': P.torsoX = -0.3; P.headX = -0.3; P.aL = 0.9; P.aR = -0.9; break;
      case 'aim': {
        P.aRx = -Math.PI / 2 - this.aimAngle; P.fR = 0; P.aR = -0.1;
        P.aLx = -1.1; P.fL = -0.9; P.headX = -this.aimAngle * 0.4; P.torsoX = 0.05;
        P.hipY += Math.sin(t * 2.2) * 0.006;
        yaw = this.facingSmooth * Math.PI / 2 * 0.85;
        break;
      }
      case 'swim': P.aL = 2 + Math.sin(t * 5) * 0.8; P.aR = -2 - Math.sin(t * 5 + 1.5) * 0.8; P.lL = Math.sin(t * 6) * 0.5; P.lR = -Math.sin(t * 6) * 0.5; break;
      case 'drown': P.aL = 2.8 + Math.sin(t * 15) * 0.4; P.aR = -2.8 - Math.sin(t * 15) * 0.4; P.headX = -0.4; break;
      case 'dead': P.hipY = 0.2; P.bodyRotX = -1.5; P.aL = 1.6; P.aR = -1.6; break;
      case 'victory': this.victoryPose(P, t, at); yaw = Math.sin(t * 0.8) * 0.3; break;
      case 'defeat': this.defeatPose(P, t, at); yaw = 0.2; break;
    }
    this.root.rotation.y = yaw;
    this.body.position.y = P.hipY;
    this.body.rotation.x = P.bodyRotX; this.body.rotation.z = P.bodyRotZ;
    this.torso.rotation.x = P.torsoX; this.torso.rotation.z = P.torsoZ;
    this.head.rotation.x = P.headX; this.head.rotation.z = P.headZ; this.head.rotation.y = P.headY;
    this.armL.rotation.set(P.aLx, 0, -P.aL); this.armR.rotation.set(P.aRx, 0, -P.aR);
    this.foreL.rotation.x = P.fL; this.foreR.rotation.x = P.fR;
    this.legL.rotation.x = -P.lL; this.legR.rotation.x = -P.lR;
    this.legL.rotation.z = -P.legSpread; this.legR.rotation.z = P.legSpread;
    this.shinL.rotation.x = P.sL; this.shinR.rotation.x = P.sR;
    // blinking + expression lids
    this.blink -= dt;
    const lidBase = (this as any)._lid || 0;
    let lid = lidBase;
    if (this.blink < 0) { lid = 1; if (this.blink < -0.12) this.blink = 2 + Math.random() * 3; }
    const hr = d.head, eyeS = d.eyes === 'big' ? 0.26 : d.eyes === 'squint' ? 0.19 : 0.22;
    for (const l of [this.lidL, this.lidR]) l.position.y = hr * 0.1 + hr * eyeS * (1.25 - lid * 1.05);
    // jetpack flames
    for (const f of this.flames) { f.visible = this.jetpack.visible && this.thrusting; f.scale.y = 0.4 + Math.random() * 0.35; }
  }
  flipDir = 1;

  private victoryPose(P: any, t: number, at: number) {
    const v = this.def.victory;
    switch (v) {
      case 'laugh': P.aLx = -0.5; P.fL = -1.3; P.aRx = -0.5; P.fR = -1.3; P.torsoX = -0.2 + Math.abs(Math.sin(t * 9)) * 0.15; P.headX = -0.3; P.hipY += Math.abs(Math.sin(t * 9)) * 0.03; break;
      case 'fingerGuns': P.aRx = -1.5; P.aLx = -1.5; P.aL = 0.3; P.aR = -0.3; P.torsoZ = Math.sin(t * 4) * 0.1; P.hipY += Math.sin(t * 8) * 0.02; break;
      case 'flex': P.aL = 1.5; P.aR = -1.5; P.fL = -1.9 - Math.sin(t * 5) * 0.2; P.fR = -1.9 - Math.sin(t * 5) * 0.2; P.aLx = -0.3; P.aRx = -0.3; P.legSpread = 0.2; break;
      case 'hairFlip': P.aR = -2.6; P.fR = -1.6; P.headZ = Math.sin(t * 3) * 0.3; P.torsoZ = 0.15; P.aLx = 0.4; break;
      case 'spin': this.root.rotation.y = t * 9; P.aL = 1.6; P.aR = -1.6; P.hipY += Math.abs(Math.sin(t * 9)) * 0.1; break;
      case 'rubHands': P.aLx = -1.2; P.aRx = -1.2; P.fL = -1.0 + Math.sin(t * 16) * 0.2; P.fR = -1.0 - Math.sin(t * 16) * 0.2; P.aL = -0.35; P.aR = 0.35; P.torsoX = 0.2; break;
      case 'dance': P.aL = 1.4 + Math.sin(t * 8) * 0.8; P.aR = -1.4 + Math.sin(t * 8) * 0.8; P.lL = Math.sin(t * 8) * 0.6; P.lR = -Math.sin(t * 8) * 0.6; P.torsoZ = Math.sin(t * 8) * 0.25; P.hipY += Math.abs(Math.sin(t * 8)) * 0.08; break;
      case 'vanish': P.aL = 0.3; P.aR = -0.3; this.setOpacity(0.35 + 0.65 * Math.abs(Math.cos(t * 2))); break;
      case 'tesbih': P.aLx = -1.3; P.fL = -0.6 + Math.sin(t * 10) * 0.6; P.aRx = 0.5; P.fR = -0.6; P.headX = -0.15; break;
      case 'money': P.aR = -2.4 + Math.sin(t * 10) * 0.5; P.aL = 2.4 - Math.sin(t * 10 + 1) * 0.5; P.headX = -0.2; break;
      case 'thumbs': P.aRx = -1.4; P.aLx = -1.4; P.fR = -0.2; P.fL = -0.2; P.hipY += Math.abs(Math.sin(t * 6)) * 0.12; break;
      default: P.aL = 2.6; P.aR = -2.6; break;
    }
  }
  private defeatPose(P: any, t: number, at: number) {
    switch (this.def.defeat) {
      case 'cry': P.aLx = -2.2; P.aRx = -2.2; P.fL = -1.4; P.fR = -1.4; P.headX = 0.4; P.torsoX = 0.3 + Math.sin(t * 12) * 0.04; break;
      case 'facepalm': P.aRx = -2.4; P.fR = -1.9; P.headX = 0.45; P.torsoX = 0.2; break;
      case 'kneel': P.hipY = this.hipH * 0.55; P.lL = -1.5; P.sL = 1.6; P.lR = 0.3; P.sR = 1.6; P.torsoX = 0.5; P.headX = 0.5; P.aL = 0.2; P.aR = -0.2; break;
      case 'collapse': P.hipY = 0.22; P.bodyRotX = 1.45; P.aL = 2.6; P.aR = -2.6; break;
      case 'tantrum': P.aL = 2.2 + Math.sin(t * 20) * 0.5; P.aR = -2.2 - Math.sin(t * 20) * 0.5; P.hipY += Math.abs(Math.sin(t * 10)) * 0.08; P.lL = Math.sin(t * 10) * 0.4; break;
    }
  }

  dispose() {
    for (const m of this.allMats) m.dispose();
    this.root.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh && m.geometry && !Object.values(G).includes(m.geometry as any)) m.geometry.dispose(); });
  }
}
