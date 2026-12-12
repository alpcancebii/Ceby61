import * as THREE from 'three';
import { DEPTH, WORLD_W } from '../core/constants';
import { RNG } from '../core/rng';
import { getTexture, canvasTexture } from '../render/textures';

/**
 * Non-interactive land behind the playfield: the street continues back into the city
 * with a low row of houses, so the cut-away buildings stand on ground instead of floating over the sea.
 */
export function buildBackdrop(gy: number, x0 = 4, x1 = WORLD_W - 4): THREE.Group {
  const g = new THREE.Group();
  const r = new RNG(77);
  const zFront = -DEPTH / 2 - 0.02, zBack = -46;

  // ground block (top = street, front hidden behind terrain)
  const groundTex = getTexture('asphalt', 256).clone();
  groundTex.needsUpdate = true;
  groundTex.wrapS = groundTex.wrapT = THREE.RepeatWrapping;
  groundTex.repeat.set((x1 - x0) / 4, (zFront - zBack) / 4);
  const top = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, zFront - zBack), new THREE.MeshStandardMaterial({ map: groundTex, color: 0x9a8a9a, roughness: 0.95 }));
  top.rotation.x = -Math.PI / 2;
  top.position.set((x0 + x1) / 2, gy - 0.01, (zFront + zBack) / 2);
  top.receiveShadow = true;
  g.add(top);
  // quay walls at both shores, facing the sea
  const stoneTex = getTexture('stone', 256).clone(); stoneTex.needsUpdate = true;
  stoneTex.wrapS = stoneTex.wrapT = THREE.RepeatWrapping; stoneTex.repeat.set(10, 4);
  const stoneMat = new THREE.MeshStandardMaterial({ map: stoneTex, color: 0x8a7a80, roughness: 0.9 });
  for (const sx of [x0, x1]) {
    const w = new THREE.Mesh(new THREE.PlaneGeometry(zFront - zBack, gy + 20), stoneMat);
    w.rotation.y = sx === x0 ? -Math.PI / 2 : Math.PI / 2;
    w.position.set(sx, gy - (gy + 20) / 2, (zFront + zBack) / 2);
    g.add(w);
  }

  // window texture for the back houses
  const winTex = canvasTexture(128, 256, (c) => {
    c.fillStyle = '#000'; c.fillRect(0, 0, 128, 256);
    for (let y = 10; y < 256; y += 32) for (let x = 12; x < 128; x += 32) {
      const lit = Math.random() < 0.45;
      c.fillStyle = lit ? (Math.random() < 0.5 ? '#ffc070' : '#ffe0a0') : '#120c18';
      c.fillRect(x, y, 14, 18);
    }
  });
  winTex.wrapS = winTex.wrapT = THREE.RepeatWrapping;
  const tints = [0x8a6a7a, 0x7a6a8a, 0x9a7a6a, 0x6a6a86, 0x8a7a70, 0x7a5a6a];
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x6a2a2a, roughness: 0.8 });
  // two rows of simple houses, darker in the back row
  for (const row of [{ z: -9, hMin: 4, hMax: 13, dim: 0.85 }, { z: -24, hMin: 8, hMax: 22, dim: 0.6 }]) {
    let x = x0 + 1;
    while (x < x1 - 4) {
      const w = 5 + r.next() * 9, h = row.hMin + r.next() * (row.hMax - row.hMin), d = 5 + r.next() * 4;
      if (x + w > x1 - 1) break;
      const col = new THREE.Color(tints[r.int(0, tints.length - 1)]).multiplyScalar(row.dim);
      const map = winTex.clone(); map.needsUpdate = true; map.repeat.set(w / 4, h / 8); map.offset.set(r.next(), r.next());
      const mat = new THREE.MeshStandardMaterial({ color: col, roughness: 0.9, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: 0.55 * row.dim });
      const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      b.position.set(x + w / 2, gy + h / 2, row.z - d / 2 + r.range(-1.5, 1.5));
      g.add(b);
      if (r.chance(0.6)) {
        const roof = new THREE.Mesh(new THREE.CylinderGeometry(0.01, w * 0.62, Math.min(3, w * 0.3), 4, 1), roofMat);
        roof.rotation.y = Math.PI / 4; roof.scale.set(1, 1, d / w);
        roof.position.set(b.position.x, gy + h + Math.min(3, w * 0.3) / 2, b.position.z);
        g.add(roof);
      }
      x += w + r.range(0.3, 2.5);
    }
  }
  return g;
}
