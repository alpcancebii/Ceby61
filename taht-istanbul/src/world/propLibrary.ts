import * as THREE from 'three';
import { Props, parts, box, cyl, sph } from './props';
import { canvasTexture } from '../render/textures';

const std = (o: THREE.MeshStandardMaterialParameters = {}) => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75, ...o });
const glow = (color: number, k = 3) => new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k), toneMapped: false });

function signTex(text: string, bg: string, fg: string, w = 512, h = 128) {
  return canvasTexture(w, h, (g) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, bg); gr.addColorStop(1, '#000');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#d9a640'; g.lineWidth = 8; g.strokeRect(6, 6, w - 12, h - 12);
    g.fillStyle = fg; g.font = `900 ${h * 0.5}px Georgia, serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.shadowColor = fg; g.shadowBlur = 12;
    g.fillText(text, w / 2, h / 2 + 4);
  });
}

/** Registers all prop prototypes used by the maps. */
export function defineProps(p: Props) {
  // Windows on back walls: wooden frame + glowing dusk glass (shutters)
  p.define('windowFrame', parts([
    [box(1.3, 1.9, 0.12), '#f1e6d0'], [box(0.08, 1.7, 0.16), '#7a5a3a', [0, 0, 0.04]], [box(1.15, 0.08, 0.16), '#7a5a3a', [0, 0.1, 0.04]],
    [box(0.45, 1.8, 0.08), '#3d6b4a', [-0.9, 0, 0.02]], [box(0.45, 1.8, 0.08), '#3d6b4a', [0.9, 0, 0.02]],
    [box(1.5, 0.14, 0.3), '#e8dcc6', [0, -1.0, 0.1]],
  ]), std());
  p.define('windowGlass', new THREE.PlaneGeometry(1.1, 1.65), new THREE.MeshBasicMaterial({
    map: canvasTexture(64, 128, (g) => {
      const gr = g.createLinearGradient(0, 0, 0, 128);
      gr.addColorStop(0, '#5a3d8a'); gr.addColorStop(0.55, '#e0708a'); gr.addColorStop(1, '#ffb070');
      g.fillStyle = gr; g.fillRect(0, 0, 64, 128);
    }), toneMapped: false,
  }), false);
  // Hanging ceiling lamp
  p.define('lampCord', cyl(0.02, 0.02, 0.8, 4), std({ color: 0x222222 }));
  p.define('lampShade', parts([[cyl(0.12, 0.35, 0.3, 12), '#c9822e']]), std({ metalness: 0.5, roughness: 0.4 }));
  p.define('bulb', sph(0.13, 8), glow(0xffc070, 4), false);
  // Street lamp (Istanbul style, dark green iron)
  p.define('streetLamp', parts([
    [cyl(0.07, 0.11, 4, 8), '#1f2d26', [0, 2, 0]], [cyl(0.18, 0.22, 0.25, 8), '#1f2d26', [0, 0.12, 0]],
    [box(0.9, 0.06, 0.06), '#1f2d26', [0.35, 3.9, 0]], [cyl(0.14, 0.24, 0.35, 6), '#1f2d26', [0.75, 3.75, 0]],
  ]), std({ metalness: 0.6, roughness: 0.4 }));
  // Furniture
  p.define('table', parts([[box(1.4, 0.08, 0.8), '#7a4a2a', [0, 0.78, 0]], [cyl(0.05, 0.05, 0.78, 6), '#4a2c18', [0, 0.39, 0]], [cyl(0.3, 0.3, 0.04, 10), '#4a2c18', [0, 0.02, 0]],
    [cyl(0.05, 0.04, 0.12, 8), '#c0392b', [-0.3, 0.88, 0.1]], [cyl(0.05, 0.04, 0.12, 8), '#c0392b', [0.35, 0.88, -0.1]]]), std());
  p.define('chair', parts([[box(0.45, 0.06, 0.45), '#5a3418', [0, 0.45, 0]], [box(0.45, 0.6, 0.06), '#5a3418', [0, 0.75, -0.2]],
    [box(0.05, 0.45, 0.05), '#3a2010', [-0.18, 0.22, 0.18]], [box(0.05, 0.45, 0.05), '#3a2010', [0.18, 0.22, 0.18]], [box(0.05, 0.45, 0.05), '#3a2010', [-0.18, 0.22, -0.18]], [box(0.05, 0.45, 0.05), '#3a2010', [0.18, 0.22, -0.18]]]), std());
  p.define('shelf', parts([[box(1.6, 2.2, 0.4), '#5a3820', [0, 1.1, 0]], [box(1.45, 0.05, 0.42), '#3a2410', [0, 0.6, 0.02]], [box(1.45, 0.05, 0.42), '#3a2410', [0, 1.2, 0.02]], [box(1.45, 0.05, 0.42), '#3a2410', [0, 1.8, 0.02]],
    [box(0.2, 0.4, 0.3), '#8e2a2a', [-0.5, 0.85, 0.05]], [box(0.18, 0.35, 0.3), '#2a5a8e', [-0.25, 0.83, 0.05]], [box(0.3, 0.3, 0.3), '#d4a24a', [0.3, 1.4, 0.05]], [box(0.22, 0.42, 0.3), '#2e7a3a', [0.5, 2.0, 0.05]]]), std());
  p.define('sofa', parts([[box(2, 0.45, 0.8), '#7a1f2b', [0, 0.35, 0]], [box(2, 0.6, 0.2), '#6a1a24', [0, 0.8, -0.32]], [box(0.2, 0.45, 0.8), '#6a1a24', [-1, 0.6, 0]], [box(0.2, 0.45, 0.8), '#6a1a24', [1, 0.6, 0]]]), std());
  p.define('frame', parts([[box(0.9, 0.7, 0.06), '#c9a040'], [box(0.75, 0.55, 0.07), '#4a6a8a', [0, 0, 0.01]]]), std({ metalness: 0.3 }));
  p.define('carpet', parts([[box(2.2, 1.5, 0.05), '#9a2030'], [box(1.9, 1.2, 0.06), '#c8a050', [0, 0, 0.005]], [box(1.6, 0.9, 0.07), '#7a1828', [0, 0, 0.01]]]), std());
  p.define('plant', parts([[cyl(0.25, 0.18, 0.4, 8), '#a0522d', [0, 0.2, 0]], [sph(0.38, 7), '#3d8a3a', [0, 0.7, 0]], [sph(0.25, 6), '#4fa04a', [0.2, 0.9, 0.05]]]), std());
  p.define('flowerBox', parts([[box(1.2, 0.25, 0.3), '#8a4a2a', [0, 0.12, 0]], [sph(0.16, 6), '#e0303a', [-0.35, 0.35, 0]], [sph(0.16, 6), '#ff5060', [0, 0.38, 0.05]], [sph(0.16, 6), '#e0303a', [0.35, 0.35, 0]],
    [sph(0.13, 5), '#3a8a3a', [-0.18, 0.3, 0.08]], [sph(0.13, 5), '#3a8a3a', [0.18, 0.3, 0.08]]]), std());
  p.define('railing', parts([[box(2.2, 0.06, 0.06), '#1d1d22', [0, 0.95, 0]], ...[-1, -0.6, -0.2, 0.2, 0.6, 1].map((x) => [box(0.04, 0.95, 0.04), '#1d1d22', [x, 0.47, 0]] as [THREE.BufferGeometry, string, [number, number, number]])]), std({ metalness: 0.6, roughness: 0.4 }));
  p.define('awning', parts([...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => [box(0.5, 0.06, 1.6), i % 2 ? '#f4efe6' : '#c0222e', [-1.75 + i * 0.5, 0, 0], [0.35, 0, 0]] as any)]), std({ side: THREE.DoubleSide }));
  p.define('chimney', parts([[box(0.7, 1.4, 0.7), '#8a4a3a', [0, 0.7, 0]], [box(0.85, 0.15, 0.85), '#5a3a30', [0, 1.45, 0]]]), std());
  p.define('tankDecor', parts([[cyl(1.3, 1.3, 2.2, 14), '#7a8590', [0, 2.6, 0]], [cyl(1.35, 1.35, 0.12, 14), '#4a5058', [0, 3.7, 0]], [cyl(0.1, 0.1, 1.5, 5), '#3a3f45', [-0.9, 0.75, 0.6]], [cyl(0.1, 0.1, 1.5, 5), '#3a3f45', [0.9, 0.75, 0.6]], [cyl(0.1, 0.1, 1.5, 5), '#3a3f45', [-0.9, 0.75, -0.6]], [cyl(0.1, 0.1, 1.5, 5), '#3a3f45', [0.9, 0.75, -0.6]]]), std({ metalness: 0.5, roughness: 0.5 }));
  p.define('antenna', parts([[cyl(0.03, 0.03, 2, 4), '#555', [0, 1, 0]], [box(1.2, 0.03, 0.03), '#555', [0, 1.7, 0]], [box(0.8, 0.03, 0.03), '#555', [0, 1.4, 0]], [sph(0.4, 10), '#ddd', [0.6, 0.8, 0.2]]]), std({ metalness: 0.5 }));
  p.define('dish', parts([[cyl(0.5, 0.1, 0.18, 14), '#e6e6e6', [0, 0, 0], [Math.PI / 2, 0, 0]], [cyl(0.03, 0.03, 0.6, 4), '#888', [0, -0.4, 0]]]), std({ metalness: 0.3 }));
  p.define('crate', parts([[box(1, 1, 1), '#9a6a3a', [0, 0.5, 0]], [box(1.02, 0.1, 1.02), '#6a4424', [0, 0.95, 0]], [box(1.02, 0.1, 1.02), '#6a4424', [0, 0.05, 0]]]), std());
  p.define('barrel', parts([[cyl(0.4, 0.4, 1, 10), '#6a3a1a', [0, 0.5, 0]], [cyl(0.42, 0.42, 0.06, 10), '#333', [0, 0.2, 0]], [cyl(0.42, 0.42, 0.06, 10), '#333', [0, 0.8, 0]]]), std());
  p.define('bench', parts([[box(2, 0.08, 0.5), '#6a4020', [0, 0.5, 0]], [box(2, 0.4, 0.06), '#6a4020', [0, 0.8, -0.22]], [box(0.08, 0.5, 0.45), '#222', [-0.85, 0.25, 0]], [box(0.08, 0.5, 0.45), '#222', [0.85, 0.25, 0]]]), std());
  p.define('rail', parts([[box(1, 0.12, 0.12), '#777', [0, 0.06, 0.4]], [box(1, 0.12, 0.12), '#777', [0, 0.06, -0.4]], [box(0.25, 0.08, 1.2), '#4a3424', [0, 0.02, 0]]]), std({ metalness: 0.7, roughness: 0.3 }));
  p.define('clock', parts([[cyl(0.5, 0.5, 0.1, 18), '#2a2a2a', [0, 0, 0], [Math.PI / 2, 0, 0]], [cyl(0.42, 0.42, 0.12, 18), '#f4f0e0', [0, 0, 0.01], [Math.PI / 2, 0, 0]], [box(0.04, 0.3, 0.02), '#111', [0, 0.12, 0.08]], [box(0.22, 0.04, 0.02), '#111', [0.1, 0, 0.08]]]), std());
  p.define('grate', parts([...[-0.9, -0.6, -0.3, 0, 0.3, 0.6, 0.9].map((x) => [box(0.06, 3, 0.06), '#2a2a2a', [x, 0, 0]] as any)]), std({ metalness: 0.7 }));
  p.define('pillarCap', parts([[box(2.4, 0.3, 1.2), '#c8b898'], [box(2.0, 0.2, 1.0), '#b8a888', [0, -0.25, 0]]]), std());
  p.define('scaffold', parts([[cyl(0.06, 0.06, 3.6, 5), '#c0c4c8', [-1.4, 1.8, 0.8]], [cyl(0.06, 0.06, 3.6, 5), '#c0c4c8', [1.4, 1.8, 0.8]], [cyl(0.06, 0.06, 3.6, 5), '#c0c4c8', [-1.4, 1.8, -0.8]], [cyl(0.06, 0.06, 3.6, 5), '#c0c4c8', [1.4, 1.8, -0.8]],
    [cyl(0.04, 0.04, 4.0, 4), '#a0a4a8', [0, 1.8, -0.8], [0, 0, 0.9]], [cyl(0.04, 0.04, 4.0, 4), '#a0a4a8', [0, 1.8, 0.8], [0, 0, -0.9]]]), std({ metalness: 0.7, roughness: 0.4 }));
  p.define('ladder', parts([[box(0.07, 1, 0.07), '#8a6a40', [-0.4, 0.5, 0]], [box(0.07, 1, 0.07), '#8a6a40', [0.4, 0.5, 0]], [box(0.8, 0.06, 0.06), '#8a6a40', [0, 0.25, 0]], [box(0.8, 0.06, 0.06), '#8a6a40', [0, 0.75, 0]]]), std());
  p.define('ropePost', parts([[cyl(0.08, 0.1, 1.4, 6), '#5a3a20', [0, 0.7, 0]]]), std());
  p.define('rope', cyl(0.035, 0.035, 1, 4), std({ color: 0xc8a878 }));
  p.define('stringBulb', sph(0.09, 6), glow(0xffd080, 5), false);
  p.define('flag', parts([[box(2.2, 3.2, 0.04), '#e30a17']]), std({ side: THREE.DoubleSide, roughness: 0.9 }));
  p.define('flagMark', new THREE.PlaneGeometry(2.0, 3.0), new THREE.MeshStandardMaterial({
    transparent: true, roughness: 0.9,
    map: canvasTexture(128, 192, (g) => {
      g.fillStyle = '#fff';
      g.beginPath(); g.arc(64, 82, 34, 0, 7); g.fill();
      g.fillStyle = '#e30a17'; g.beginPath(); g.arc(73, 82, 27, 0, 7); g.fill();
      g.fillStyle = '#fff'; g.save(); g.translate(98, 82); g.beginPath();
      for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 6 : 15; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
      g.fill(); g.restore();
    }),
  }), false);
  p.define('signKahve', new THREE.PlaneGeometry(4, 1), new THREE.MeshBasicMaterial({ map: signTex('KAHVEHANE', '#3a1410', '#ffcf6a'), toneMapped: false }), false);
  p.define('signLokanta', new THREE.PlaneGeometry(4, 1), new THREE.MeshBasicMaterial({ map: signTex('LOKANTA', '#102a2a', '#7ff5e8'), toneMapped: false }), false);
  p.define('signMetro', new THREE.PlaneGeometry(5, 1), new THREE.MeshBasicMaterial({ map: signTex('M  KARAKÖY', '#0a2a5a', '#ffffff'), toneMapped: false }), false);
  p.define('signInsaat', new THREE.PlaneGeometry(4, 1), new THREE.MeshBasicMaterial({ map: signTex('İNŞAAT ALANI', '#5a4a0a', '#ffe060'), toneMapped: false }), false);
  p.define('teaGlass', parts([[cyl(0.06, 0.045, 0.14, 8), '#c0392b', [0, 0.07, 0]], [cyl(0.08, 0.08, 0.015, 8), '#ddd', [0, 0, 0]]]), std({ roughness: 0.2 }));
  p.define('laundry', parts([[box(0.6, 0.8, 0.02), '#e8e8f0', [-0.8, -0.4, 0]], [box(0.5, 0.6, 0.02), '#d04050', [0, -0.3, 0]], [box(0.55, 0.9, 0.02), '#4060c0', [0.8, -0.45, 0]]]), std({ side: THREE.DoubleSide }));
  p.define('vine', parts([[sph(0.35, 5), '#2f6e2a', [0, 0, 0]], [sph(0.3, 5), '#3d8a35', [0.25, -0.4, 0.05]], [sph(0.28, 5), '#2a6025', [-0.15, -0.8, 0]], [sph(0.25, 5), '#3d8a35', [0.1, -1.2, 0.05]], [sph(0.08, 4), '#e04060', [0.2, -0.2, 0.3]]]), std());
  // Metro train car
  p.define('train', parts([
    [box(10, 3, 2.2), '#d8dde4', [0, 1.9, 0]], [box(10, 0.6, 2.25), '#2a4a8a', [0, 1.0, 0]], [box(10.05, 0.25, 2.25), '#c0392b', [0, 2.2, 0]],
    [box(9.6, 0.9, 2.3), '#1a2230', [0, 2.65, 0]], [box(10, 0.3, 2), '#333', [0, 0.35, 0]],
    [cyl(0.35, 0.35, 0.3, 10), '#222', [-3.5, 0.35, 0.9], [Math.PI / 2, 0, 0]], [cyl(0.35, 0.35, 0.3, 10), '#222', [3.5, 0.35, 0.9], [Math.PI / 2, 0, 0]],
  ]), std({ metalness: 0.4, roughness: 0.45 }));
  p.define('trainWin', new THREE.PlaneGeometry(9.4, 0.8), glow(0xffe0a0, 1.6), false);
  // Crane lattice segment (yellow)
  p.define('craneSeg', parts([
    [box(0.12, 2, 0.12), '#e8b020', [-0.6, 0, -0.6]], [box(0.12, 2, 0.12), '#e8b020', [0.6, 0, -0.6]], [box(0.12, 2, 0.12), '#e8b020', [-0.6, 0, 0.6]], [box(0.12, 2, 0.12), '#e8b020', [0.6, 0, 0.6]],
    [box(0.08, 1.75, 0.08), '#d8a018', [0, 0, -0.6], [0, 0, 0.6]], [box(0.08, 1.75, 0.08), '#d8a018', [0, 0, 0.6], [0, 0, -0.6]],
    [box(1.3, 0.08, 0.08), '#d8a018', [0, 0.95, -0.6]], [box(1.3, 0.08, 0.08), '#d8a018', [0, 0.95, 0.6]],
  ]), std({ metalness: 0.5, roughness: 0.5 }));
  p.define('cable', cyl(0.03, 0.03, 1, 4), std({ color: 0x222222 }));
  p.define('lantern', parts([[box(0.3, 0.45, 0.3), '#2a2a2a', [0, 0, 0]]]), std());
  p.define('cone', parts([[cyl(0.04, 0.25, 0.6, 8), '#ff6a10', [0, 0.3, 0]], [cyl(0.2, 0.2, 0.08, 8), '#eee', [0, 0.32, 0]], [box(0.55, 0.05, 0.55), '#222', [0, 0.025, 0]]]), std());
  p.define('pipe', parts([[cyl(0.5, 0.5, 2.5, 12), '#5a5a5a', [0, 0, 0], [0, 0, Math.PI / 2]]]), std({ metalness: 0.4 }));
  p.define('waterfall', new THREE.PlaneGeometry(2.2, 6), new THREE.MeshBasicMaterial({ color: 0x8fe8f0, transparent: true, opacity: 0.55, toneMapped: false }), false);

  // ---- props for the other districts
  const sign = (key: string, text: string, bg: string, fg: string, w = 4) =>
    p.define(key, new THREE.PlaneGeometry(w, 1), new THREE.MeshBasicMaterial({ map: signTex(text, bg, fg), toneMapped: false }), false);
  sign('signCarsi', 'ÇARŞI', '#3a2a08', '#ffd76a');
  sign('signIskele', 'İSKELE', '#0a2a4a', '#8fe0ff');
  sign('signBalik', 'BALIKÇI', '#0a3a3a', '#a0fff0');
  sign('signHan', 'ESKİ HAN', '#3a1020', '#ffb0c0');
  sign('signOtel', 'OTEL', '#2a0a3a', '#ff7ae0', 3);
  sign('signPazar', 'SEMT PAZARI', '#1a3a0a', '#d0ff7a', 5);
  sign('signAda', 'ADA İSKELESİ', '#0a2a4a', '#ffffff', 5);
  sign('signDepo', 'DEPO 7', '#2a2a2a', '#ffcf40', 3);
  sign('signMahalle', 'MAHALLE', '#3a1410', '#ffe0a0', 4);
  sign('signNeon', 'GECE', '#14002a', '#ff5ad0', 3);
  p.define('stall', parts([
    [box(2.6, 0.9, 1.0), '#8a5a30', [0, 0.45, 0]], [box(0.08, 2.4, 0.08), '#5a3a1a', [-1.25, 1.2, 0.45]], [box(0.08, 2.4, 0.08), '#5a3a1a', [1.25, 1.2, 0.45]],
    [box(2.9, 0.12, 1.4), '#d04040', [0, 2.4, 0.1]], [box(2.9, 0.3, 0.05), '#f0f0e0', [0, 2.25, 0.8]],
    [sph(0.18, 6), '#ff8a20', [-0.8, 1.05, 0.1]], [sph(0.18, 6), '#ffd020', [-0.4, 1.05, 0.2]], [sph(0.18, 6), '#60c040', [0.1, 1.05, 0.1]], [sph(0.18, 6), '#d02030', [0.6, 1.05, 0.2]],
  ]), std());
  p.define('container', parts([[box(6, 2.6, 2.4), '#c04030', [0, 1.3, 0]], ...[-2.4, -1.2, 0, 1.2, 2.4].map((x) => [box(0.1, 2.5, 2.42), '#902a20', [x, 1.3, 0]] as any)]), std({ metalness: 0.3 }));
  p.define('containerB', parts([[box(6, 2.6, 2.4), '#2a6aa0', [0, 1.3, 0]], ...[-2.4, -1.2, 0, 1.2, 2.4].map((x) => [box(0.1, 2.5, 2.42), '#1a4a78', [x, 1.3, 0]] as any)]), std({ metalness: 0.3 }));
  p.define('bollard', parts([[cyl(0.22, 0.28, 0.6, 8), '#2a2a2a', [0, 0.3, 0]], [cyl(0.3, 0.3, 0.1, 8), '#2a2a2a', [0, 0.62, 0]]]), std({ metalness: 0.5 }));
  p.define('boat', parts([
    [box(5, 0.9, 1.6), '#f0ece0', [0, 0.45, 0]], [box(5.2, 0.2, 1.7), '#2a5aa0', [0, 0.1, 0]], [box(2, 1, 1.2), '#e8e0d0', [-0.4, 1.4, 0]], [box(0.1, 2.4, 0.1), '#555', [1.2, 2, 0]], [box(1.8, 0.3, 0.05), '#d03030', [-0.4, 1.95, 0.62]],
  ]), std());
  p.define('tree', parts([[cyl(0.18, 0.25, 2.4, 6), '#5a3a20', [0, 1.2, 0]], [sph(1.2, 7), '#3d7a35', [0, 2.9, 0]], [sph(0.9, 6), '#2f6a2a', [0.7, 2.5, 0.2]], [sph(0.85, 6), '#4a8a3a', [-0.6, 3.3, -0.1]]]), std());
  p.define('cypress', parts([[cyl(0.12, 0.15, 1, 5), '#4a3020', [0, 0.5, 0]], [cyl(0.05, 0.7, 5.5, 7), '#1f4a25', [0, 3.6, 0]]]), std());
  p.define('domeDecor', parts([[sph(2.2, 14), '#8a9aa8', [0, 0, 0]], [cyl(0.06, 0.06, 1.2, 4), '#d9a640', [0, 2.6, 0]], [sph(0.15, 6), '#d9a640', [0, 3.2, 0]]]), std({ metalness: 0.4, roughness: 0.4 }));
  p.define('carpetHang', parts([[box(1.6, 2.4, 0.04), '#9a2030', [0, 0, 0]], [box(1.3, 2.0, 0.05), '#d9a640', [0, 0, 0.01]], [box(1.0, 1.6, 0.06), '#5a1a40', [0, 0, 0.02]]]), std());
  p.define('lanternHang', parts([[cyl(0.02, 0.02, 0.6, 4), '#222', [0, 0.3, 0]], [sph(0.28, 8), '#e05a20', [0, -0.1, 0]], [sph(0.2, 8), '#30a0c0', [0.5, -0.05, 0]], [sph(0.2, 8), '#d0c020', [-0.5, -0.05, 0]]]), new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }));
  p.define('neonBar', new THREE.PlaneGeometry(3, 0.18), glow(0xff40c0, 2.2), false);
  p.define('neonBarB', new THREE.PlaneGeometry(3, 0.18), glow(0x40e0ff, 2.2), false);
  p.define('buoy', parts([[cyl(0.35, 0.45, 0.8, 10), '#e04020', [0, 0.4, 0]], [box(0.8, 0.15, 0.8), '#f0f0f0', [0, 0.5, 0]]]), std());
  p.define('rock', parts([[sph(1, 6), '#6a6070', [0, 0.4, 0]], [sph(0.7, 5), '#5a5060', [0.8, 0.2, 0.3]]]), std({ roughness: 1 }));
}
