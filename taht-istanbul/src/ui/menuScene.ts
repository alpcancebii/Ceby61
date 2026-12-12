import { myCostume } from '../game/cosmetics';
import * as THREE from 'three';
import { Background } from '../world/background';
import { Water } from '../world/water';
import { CharacterModel } from '../game/characterModel';
import { charById, FAMILIES } from '../game/characters';
import { parts, box, cyl, sph } from '../world/props';
import { getTexture } from '../render/textures';
import { settings } from '../core/settings';

/** Animated 3D main-menu backdrop: Istanbul sunset, Bosphorus with ferries, gulls, and the selected character on a rooftop. */
export class MenuScene {
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(34, innerWidth / innerHeight, 0.3, 3000);
  private bg: Background;
  private water: Water;
  private model: CharacterModel | null = null;
  private t = 0;
  private bulbs: THREE.Mesh[] = [];

  constructor() {
    this.scene.fog = new THREE.Fog(0x5a3a7a, 120, 1100);
    this.bg = new Background({ centerX: 0, width: 900, quality: settings.quality, menu: true });
    this.bg.group.position.y = -9.6;
    this.scene.add(this.bg.group);
    this.water = new Water(-5, 30);
    this.water.group.position.x = -150;
    this.scene.add(this.water.group);
    const hemi = new THREE.HemisphereLight(0x8a78d0, 0x3a2838, 1.2); this.scene.add(hemi);
    const sun = new THREE.DirectionalLight(0xffb890, 2.2); sun.position.set(-6, 10, 8); sun.castShadow = settings.quality >= 1;
    sun.shadow.mapSize.set(1024, 1024); const sc = sun.shadow.camera; sc.left = -6; sc.right = 6; sc.top = 6; sc.bottom = -6;
    this.scene.add(sun);
    const rim = new THREE.DirectionalLight(0xff70a0, 1.4); rim.position.set(6, 4, -6); this.scene.add(rim);
    const warm = new THREE.PointLight(0xffb060, 6, 9); warm.position.set(2.5, 2.6, 2); this.scene.add(warm);
    // rooftop podium
    const roofMat = new THREE.MeshStandardMaterial({ map: getTexture('tile'), roughness: 0.7 });
    (roofMat.map as THREE.Texture).repeat.set(3, 1);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(9, 0.6, 5), new THREE.MeshStandardMaterial({ map: getTexture('concrete'), roughness: 0.9 }));
    roof.position.set(1.8, -0.3, 0); roof.receiveShadow = true; this.scene.add(roof);
    const wall = new THREE.Mesh(new THREE.BoxGeometry(9, 4, 4.6), new THREE.MeshStandardMaterial({ map: getTexture('plaster'), color: 0xee8f99, roughness: 0.9 }));
    wall.position.set(1.8, -2.6, 0); this.scene.add(wall);
    const tiles = new THREE.Mesh(new THREE.BoxGeometry(9.4, 0.3, 1), roofMat); tiles.position.set(1.8, -0.1, -2.6); tiles.rotation.x = 0.5; this.scene.add(tiles);
    const deco = new THREE.Mesh(parts([
      [cyl(0.9, 0.9, 1.6, 14), '#7a8590', [4.6, 1.6, -1.4]], [cyl(0.95, 0.95, 0.1, 14), '#4a5058', [4.6, 2.45, -1.4]],
      [cyl(0.07, 0.07, 1, 5), '#333', [4.0, 0.5, -1.0]], [cyl(0.07, 0.07, 1, 5), '#333', [5.2, 0.5, -1.0]],
      [box(0.7, 1.3, 0.7), '#8a4a3a', [-1.6, 0.65, -1.6]], [box(0.85, 0.15, 0.85), '#5a3a30', [-1.6, 1.35, -1.6]],
      [box(1.2, 0.25, 0.3), '#8a4a2a', [-1.4, 0.12, 1.6]], [sph(0.18, 6), '#e0303a', [-1.75, 0.35, 1.6]], [sph(0.18, 6), '#ff5060', [-1.4, 0.4, 1.65]], [sph(0.18, 6), '#e0303a', [-1.05, 0.35, 1.6]],
      [cyl(0.03, 0.03, 2.2, 4), '#555', [3, 1.1, -2]], [sph(0.4, 10), '#ddd', [3.3, 1.9, -1.8]],
    ]), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6 }));
    deco.castShadow = true; this.scene.add(deco);
    // string lights
    const bm = new THREE.MeshBasicMaterial({ color: new THREE.Color(1, 0.8, 0.45).multiplyScalar(4), toneMapped: false });
    for (let i = 0; i < 18; i++) {
      const tt = i / 17, x = -2.6 + tt * 9, y = 3.2 - Math.sin(tt * Math.PI) * 0.8;
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.07, 6, 4), bm); b.position.set(x, y, -1.8); this.scene.add(b); this.bulbs.push(b);
    }
    this.camera.position.set(2.2, 1.7, 7.6);
    this.camera.lookAt(1.2, 1.1, 0);
  }

  setCharacter(id: string, costume: number) {
    if (this.model) { this.scene.remove(this.model.root); this.model.dispose(); }
    this.model = new CharacterModel(charById(id), myCostume(costume), FAMILIES[0].color);
    this.model.root.position.set(1.2, 0, 0.6);
    this.model.root.scale.setScalar(1.55);
    this.model.root.traverse((o) => { (o as THREE.Mesh).castShadow = true; });
    this.scene.add(this.model.root);
    this.model.setAnim('victory');
  }

  update(dt: number) {
    this.frameT -= dt;
    if (this.frameT <= 0) { this.frameT = 0.5; this.frameCharacter(); }
    this.t += dt;
    this.bg.update(dt);
    this.water.update(dt, this.camera);
    if (this.model) {
      const m = this.model;
      const phase = Math.floor(this.t / 5) % 3;
      m.setAnim(phase === 1 ? 'victory' : phase === 2 ? 'walk' : 'idle');
      m.setFace(phase === 1 ? 'happy' : phase === 2 ? 'smug' : 'idle');
      m.facing = Math.sin(this.t * 0.35) > 0 ? 0.25 : -0.25;
      m.update(dt, phase === 2 ? 2 : 0, 0);
      if (phase !== 1) m.root.rotation.y = Math.sin(this.t * 0.4) * 0.5;
    }
    this.camera.position.x = 2.2 + Math.sin(this.t * 0.12) * 0.5;
    this.camera.position.y = 1.7 + Math.sin(this.t * 0.17) * 0.12;
    this.camera.lookAt(1.2, 1.15, 0);
    this.bulbs.forEach((b, i) => b.scale.setScalar(0.8 + 0.3 * Math.sin(this.t * 3 + i)));
  }
  private frameT = 0;
  /** Shift the projection so the character sits in the free space right of the menu buttons. */
  private frameCharacter() {
    const w = innerWidth, h = innerHeight;
    const mb = document.querySelector('.mainbtns') as HTMLElement | null;
    const visible = mb && !mb.closest('.hidden') && mb.offsetParent !== null;
    const left = visible ? mb!.getBoundingClientRect().right : 0;
    const shift = Math.max(0, (left + w) / 2 - w / 2);
    this.camera.aspect = w / h;
    // narrow / short screens: pull back a bit so the whole figure fits above the character card
    this.camera.zoom = h < 500 ? 0.86 : 1;
    const up = h < 500 ? h * 0.07 : 0;
    if (shift > 1 || up > 0) this.camera.setViewOffset(w, h, -shift, up, w, h); else this.camera.clearViewOffset();
    this.camera.updateProjectionMatrix();
  }
  resize() { this.frameCharacter(); }
}
