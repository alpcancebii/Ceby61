import * as THREE from 'three';
import { parts, box, cyl, sph } from '../world/props';

/** Small factory for projectile / effect meshes. */
const glowMat = (c: [number, number, number]) => new THREE.MeshBasicMaterial({ color: new THREE.Color(...c), toneMapped: false });
const std = (o: THREE.MeshStandardMaterialParameters = {}) => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, ...o });

export function makeFx(kind: string): THREE.Object3D {
  const g = new THREE.Group();
  g.userData.fx = kind; // lets online clients rebuild the same visual
  switch (kind) {
    case 'energy': {
      g.add(new THREE.Mesh(new THREE.SphereGeometry(0.28, 14, 10), glowMat([1.5, 3.2, 3.6])));
      const halo = new THREE.Mesh(new THREE.SphereGeometry(0.45, 14, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.3, 1.4, 1.8), transparent: true, opacity: 0.35, toneMapped: false, depthWrite: false, blending: THREE.AdditiveBlending }));
      g.add(halo);
      break;
    }
    case 'ball': {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.42, 18, 12), new THREE.MeshStandardMaterial({ color: 0xe8402a, roughness: 0.35 }));
      m.castShadow = true; g.add(m);
      const band = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.06, 6, 20), new THREE.MeshStandardMaterial({ color: 0xffe060, roughness: 0.4 }));
      g.add(band);
      break;
    }
    case 'meteor': {
      const m = new THREE.Mesh(new THREE.IcosahedronGeometry(0.6, 1), new THREE.MeshStandardMaterial({ color: 0x4a3020, roughness: 0.9, emissive: 0xff4010, emissiveIntensity: 0.6 }));
      m.castShadow = true; g.add(m);
      break;
    }
    case 'blackhole': {
      g.add(new THREE.Mesh(new THREE.SphereGeometry(0.35, 16, 12), new THREE.MeshBasicMaterial({ color: 0x000000 })));
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.1, 8, 28), glowMat([2.2, 0.6, 3]));
      ring.name = 'ring'; g.add(ring);
      break;
    }
    case 'bag': {
      g.add(new THREE.Mesh(parts([[sph(0.38, 10), '#c8a050', [0, 0, 0]], [cyl(0.12, 0.18, 0.2, 8), '#a08030', [0, 0.38, 0]], [box(0.26, 0.04, 0.02), '#2a8a3a', [0, 0, 0.38]]]), std()));
      break;
    }
    case 'cash': {
      const m = new THREE.Mesh(parts([[box(0.5, 0.25, 0.25), '#3aa04a'], [box(0.14, 0.27, 0.27), '#e8e0a0']]), std());
      m.castShadow = true; g.add(m);
      break;
    }
    case 'gull': {
      const body = parts([
        [box(0.9, 0.3, 0.3), '#f4f4f4'], [sph(0.2, 8), '#f4f4f4', [0.5, 0.08, 0]], [box(0.22, 0.07, 0.07), '#f0a020', [0.72, 0.05, 0]],
        [box(0.4, 0.05, 1.5), '#e0e0e8', [0, 0.15, 0]], [box(0.2, 0.06, 0.3), '#333', [-0.05, 0.16, 0.78]], [box(0.2, 0.06, 0.3), '#333', [-0.05, 0.16, -0.78]],
        [sph(0.12, 6), '#222', [-0.2, -0.25, 0]],
      ]);
      const m = new THREE.Mesh(body, std()); m.castShadow = true; g.add(m);
      break;
    }
    case 'minibus': {
      const body = parts([
        [box(2.2, 1.0, 1.2), '#111216', [0, 0.75, 0]], [box(1.5, 0.5, 1.15), '#14161c', [-0.2, 1.45, 0]],
        [box(1.4, 0.38, 1.22), '#5a7090', [-0.2, 1.45, 0]], [box(0.05, 0.3, 0.9), '#ffe080', [1.11, 0.85, 0]],
        [cyl(0.25, 0.25, 0.2, 10), '#222', [-0.7, 0.25, 0.55], [Math.PI / 2, 0, 0]], [cyl(0.25, 0.25, 0.2, 10), '#222', [0.7, 0.25, 0.55], [Math.PI / 2, 0, 0]],
        [cyl(0.25, 0.25, 0.2, 10), '#222', [-0.7, 0.25, -0.55], [Math.PI / 2, 0, 0]], [cyl(0.25, 0.25, 0.2, 10), '#222', [0.7, 0.25, -0.55], [Math.PI / 2, 0, 0]],
        [box(2.25, 0.08, 1.25), '#d4a83a', [0, 1.0, 0]],
      ]);
      const m = new THREE.Mesh(body, std({ metalness: 0.4, roughness: 0.35 })); m.castShadow = true; g.add(m);
      break;
    }
    case 'glove': {
      const m = new THREE.Mesh(parts([[sph(0.42, 12), '#d01818', [0, 0, 0]], [sph(0.2, 8), '#d01818', [0.1, 0.25, 0.25]], [cyl(0.2, 0.22, 0.3, 10), '#f4f0e8', [-0.4, 0, 0], [0, 0, Math.PI / 2]]]), std({ roughness: 0.3 }));
      m.castShadow = true; g.add(m);
      break;
    }
    case 'hand': {
      const m = new THREE.Mesh(parts([[box(0.7, 0.9, 0.2), '#e0a882'], [box(0.18, 0.5, 0.18), '#e0a882', [0.45, 0.1, 0]], [box(0.7, 0.25, 0.25), '#1d2233', [-0.1, -0.55, 0]]]), std());
      m.castShadow = true; g.add(m);
      break;
    }
    case 'crate': {
      const m = new THREE.Mesh(parts([
        [box(1, 1, 1), '#2a1a12', [0, 0.5, 0]], [box(1.04, 0.14, 1.04), '#d4a83a', [0, 0.95, 0]], [box(1.04, 0.14, 1.04), '#d4a83a', [0, 0.05, 0]],
        [box(0.14, 1.0, 1.04), '#d4a83a', [0.45, 0.5, 0]], [box(0.14, 1.0, 1.04), '#d4a83a', [-0.45, 0.5, 0]], [box(0.4, 0.4, 0.02), '#e0e0e0', [0, 0.5, 0.52]],
      ]), std({ metalness: 0.3, roughness: 0.4 }));
      m.castShadow = true; g.add(m);
      break;
    }
    case 'healthCrate': {
      const m = new THREE.Mesh(parts([[box(1, 0.9, 0.8), '#f4f4f4', [0, 0.45, 0]], [box(0.6, 0.18, 0.02), '#e02020', [0, 0.45, 0.41]], [box(0.18, 0.6, 0.02), '#e02020', [0, 0.45, 0.41]], [box(0.5, 0.1, 0.1), '#888', [0, 0.95, 0]]]), std());
      m.castShadow = true; g.add(m);
      break;
    }
    case 'chute': {
      const c = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 5, 0, Math.PI * 2, 0, Math.PI / 2.5), new THREE.MeshStandardMaterial({ color: 0xf0e8d8, side: THREE.DoubleSide }));
      c.scale.y = 0.6; c.position.y = 2.2; g.add(c);
      break;
    }
    case 'tombstone': {
      const m = new THREE.Mesh(parts([[box(0.7, 0.9, 0.25), '#8a8a90', [0, 0.45, 0]], [cyl(0.35, 0.35, 0.25, 12, ), '#8a8a90', [0, 0.9, 0], [Math.PI / 2, 0, 0]], [box(0.3, 0.06, 0.02), '#333', [0, 0.7, 0.13]], [box(0.06, 0.35, 0.02), '#333', [0, 0.72, 0.13]]]), std());
      m.castShadow = true; g.add(m);
      break;
    }
    case 'pad': {
      g.add(new THREE.Mesh(parts([[cyl(0.9, 1.0, 0.25, 16), '#2a2a32', [0, 0.12, 0]], [cyl(0.75, 0.75, 0.08, 16), '#30e0d8', [0, 0.28, 0]]]), std({ emissive: 0x106060 })));
      break;
    }
    case 'tornado': {
      for (let i = 0; i < 6; i++) {
        const r = 0.3 + i * 0.35;
        const m = new THREE.Mesh(new THREE.TorusGeometry(r, 0.12 + i * 0.03, 6, 18), new THREE.MeshBasicMaterial({ color: 0xc8c0b8, transparent: true, opacity: 0.45, depthWrite: false }));
        m.rotation.x = Math.PI / 2; m.position.y = i * 0.9; g.add(m);
      }
      break;
    }
    case 'magnet': {
      const m = new THREE.Mesh(parts([[box(0.5, 1.6, 0.5), '#d02020', [-0.75, 0, 0]], [box(0.5, 1.6, 0.5), '#d02020', [0.75, 0, 0]], [box(2, 0.5, 0.5), '#d02020', [0, 0.8, 0]], [box(0.52, 0.4, 0.52), '#e0e0e0', [-0.75, -0.8, 0]], [box(0.52, 0.4, 0.52), '#e0e0e0', [0.75, -0.8, 0]]]), std({ metalness: 0.5 }));
      m.rotation.z = Math.PI; g.add(m);
      break;
    }
    case 'icicle': {
      const m = new THREE.Mesh(new THREE.ConeGeometry(0.22, 1.1, 6), new THREE.MeshStandardMaterial({ color: 0xbfeaff, roughness: 0.1, metalness: 0.2, transparent: true, opacity: 0.85, emissive: 0x2a6080 }));
      m.rotation.z = Math.PI; g.add(m);
      break;
    }
    case 'babacar': {
      const body = parts([
        [box(2.3, 0.6, 1.15), '#0c0c10', [0, 0.55, 0]], [box(1.2, 0.5, 1.05), '#101016', [-0.15, 1.05, 0]],
        [box(1.1, 0.36, 1.08), '#3a4a60', [-0.15, 1.05, 0]], [box(0.05, 0.2, 0.8), '#fff2b0', [1.16, 0.6, 0]],
        [box(2.32, 0.06, 1.17), '#e0b040', [0, 0.82, 0]], [box(0.3, 0.12, 0.9), '#c0c0c0', [1.15, 0.38, 0]],
        [cyl(0.24, 0.24, 0.2, 10), '#1a1a1a', [-0.75, 0.24, 0.55], [Math.PI / 2, 0, 0]], [cyl(0.24, 0.24, 0.2, 10), '#1a1a1a', [0.75, 0.24, 0.55], [Math.PI / 2, 0, 0]],
        [cyl(0.24, 0.24, 0.2, 10), '#1a1a1a', [-0.75, 0.24, -0.55], [Math.PI / 2, 0, 0]], [cyl(0.24, 0.24, 0.2, 10), '#1a1a1a', [0.75, 0.24, -0.55], [Math.PI / 2, 0, 0]],
      ]);
      const m = new THREE.Mesh(body, std({ metalness: 0.6, roughness: 0.25 })); m.castShadow = true; g.add(m);
      break;
    }
    case 'stamp': {
      const m = new THREE.Mesh(parts([[box(1.4, 0.35, 0.9), '#7a1424', [0, 0, 0]], [cyl(0.18, 0.22, 0.9, 10), '#5a3a1a', [0, 0.6, 0]], [sph(0.3, 10), '#5a3a1a', [0, 1.15, 0]]]), std({ roughness: 0.5 }));
      g.add(m);
      break;
    }
    case 'portal': {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.12, 8, 32), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.5, 0.6, 3), toneMapped: false }));
      const disc = new THREE.Mesh(new THREE.CircleGeometry(0.8, 28), new THREE.MeshBasicMaterial({ color: 0x2a0a4a, transparent: true, opacity: 0.75, depthWrite: false }));
      ring.scale.y = 1.25; disc.scale.y = 1.25;
      g.add(ring, disc);
      break;
    }
    case 'foot': {
      const m = new THREE.Mesh(parts([[box(3.4, 1.0, 1.6), '#1a1210', [0.5, 0, 0]], [box(1.6, 3.2, 1.5), '#24242c', [-0.3, 2.0, 0]], [box(3.5, 0.25, 1.65), '#3a2a20', [0.5, -0.55, 0]], [box(1.7, 0.5, 1.55), '#e8e0d0', [-0.3, 0.7, 0]]]), std({ roughness: 0.4, metalness: 0.2 }));
      m.castShadow = true; g.add(m);
      break;
    }
  }
  return g;
}

/** Dotted trajectory preview using instanced dots. */
export class TrajectoryDots {
  readonly mesh: THREE.InstancedMesh;
  private m = new THREE.Matrix4();
  constructor(n = 48) {
    this.mesh = new THREE.InstancedMesh(new THREE.SphereGeometry(0.09, 6, 4), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.4, 0.8), toneMapped: false, transparent: true, opacity: 0.85 }), n);
    this.mesh.count = 0; this.mesh.frustumCulled = false;
  }
  set(pts: number[]) {
    const n = Math.min(this.mesh.instanceMatrix.count, pts.length / 2);
    for (let i = 0; i < n; i++) { const s = 1 - (i / n) * 0.6; this.m.makeScale(s, s, s).setPosition(pts[i * 2], pts[i * 2 + 1], 0.2); this.mesh.setMatrixAt(i, this.m); }
    this.mesh.count = n; this.mesh.instanceMatrix.needsUpdate = true;
  }
}
