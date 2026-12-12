import * as THREE from 'three';
import { RNG } from '../core/rng';

/** Procedurally painted textures (no image assets needed, works offline). */
type Painter = (g: CanvasRenderingContext2D, s: number, r: RNG) => void;

function make(size: number, paint: Painter, seed = 1): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d')!;
  paint(g, size, new RNG(seed));
  return c;
}

function noise(g: CanvasRenderingContext2D, s: number, r: RNG, amount: number, count = s * s * 0.25, size = 2) {
  for (let i = 0; i < count; i++) {
    const v = r.next();
    g.fillStyle = v > 0.5 ? `rgba(255,255,255,${amount * r.next()})` : `rgba(0,0,0,${amount * r.next()})`;
    g.fillRect(r.next() * s, r.next() * s, size * r.next() + 0.5, size * r.next() + 0.5);
  }
}

const brick: Painter = (g, s, r) => {
  g.fillStyle = '#8a7260'; g.fillRect(0, 0, s, s);
  const rows = 8, bh = s / rows, bw = s / 4;
  for (let y = 0; y < rows; y++) for (let x = -1; x < 5; x++) {
    const ox = (y % 2) * bw * 0.5;
    const h = 8 + r.next() * 14, l = 38 + r.next() * 14;
    g.fillStyle = `hsl(${h},${45 + r.next() * 20}%,${l}%)`;
    g.fillRect(x * bw + ox + 2, y * bh + 2, bw - 4, bh - 4);
    g.fillStyle = 'rgba(255,255,255,0.08)';
    g.fillRect(x * bw + ox + 2, y * bh + 2, bw - 4, 3);
  }
  noise(g, s, r, 0.15);
};
const plaster: Painter = (g, s, r) => {
  g.fillStyle = '#e8e2d6'; g.fillRect(0, 0, s, s);
  for (let i = 0; i < 60; i++) { // mottling
    const x = r.next() * s, y = r.next() * s, rad = 10 + r.next() * 40;
    const gr = g.createRadialGradient(x, y, 0, x, y, rad);
    const d = r.next() > 0.5;
    gr.addColorStop(0, d ? 'rgba(120,100,80,0.10)' : 'rgba(255,255,255,0.12)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }
  // exposed bricks patch
  for (let p = 0; p < 2; p++) {
    const px = r.next() * s * 0.7, py = r.next() * s * 0.7;
    for (let y = 0; y < 3; y++) for (let x = 0; x < 3 - y; x++) {
      g.fillStyle = `hsl(${10 + r.next() * 10},50%,${40 + r.next() * 10}%)`;
      g.fillRect(px + x * 18 + (y % 2) * 9, py + y * 9, 16, 7);
    }
  }
  g.strokeStyle = 'rgba(60,45,35,0.35)'; g.lineWidth = 1; // cracks
  for (let i = 0; i < 5; i++) {
    let x = r.next() * s, y = r.next() * s; g.beginPath(); g.moveTo(x, y);
    for (let k = 0; k < 6; k++) { x += (r.next() - 0.5) * 22; y += r.next() * 14; g.lineTo(x, y); }
    g.stroke();
  }
  noise(g, s, r, 0.1);
};
const stone: Painter = (g, s, r) => {
  g.fillStyle = '#6d655b'; g.fillRect(0, 0, s, s);
  const rows = 5; const bh = s / rows;
  for (let y = 0; y < rows; y++) {
    let x = -r.next() * 40;
    while (x < s) {
      const w = 40 + r.next() * 50, l = 52 + r.next() * 16;
      g.fillStyle = `hsl(${30 + r.next() * 12},${14 + r.next() * 10}%,${l}%)`;
      g.fillRect(x + 2, y * bh + 2, w - 4, bh - 4);
      g.fillStyle = 'rgba(0,0,0,0.15)'; g.fillRect(x + 2, y * bh + bh - 7, w - 4, 5);
      x += w;
    }
  }
  noise(g, s, r, 0.18);
};
const concrete: Painter = (g, s, r) => {
  g.fillStyle = '#9a9894'; g.fillRect(0, 0, s, s);
  noise(g, s, r, 0.12, s * s * 0.6, 2);
  g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 2;
  g.strokeRect(1, 1, s - 2, s - 2);
  g.fillStyle = 'rgba(0,0,0,0.25)';
  for (const [x, y] of [[20, 20], [s - 20, 20], [20, s - 20], [s - 20, s - 20]]) { g.beginPath(); g.arc(x, y, 4, 0, 7); g.fill(); }
};
const wood: Painter = (g, s, r) => {
  const n = 6, ph = s / n;
  for (let i = 0; i < n; i++) {
    g.fillStyle = `hsl(${24 + r.next() * 8},${45 + r.next() * 15}%,${30 + r.next() * 12}%)`;
    g.fillRect(0, i * ph, s, ph);
    g.strokeStyle = 'rgba(0,0,0,0.18)';
    for (let k = 0; k < 6; k++) { g.beginPath(); const y = i * ph + r.next() * ph; g.moveTo(0, y); g.bezierCurveTo(s * 0.3, y + 4, s * 0.6, y - 4, s, y + 2); g.stroke(); }
    g.fillStyle = 'rgba(0,0,0,0.45)'; g.fillRect(0, i * ph, s, 2);
    g.fillStyle = '#222'; g.fillRect(10, i * ph + ph / 2 - 2, 4, 4); g.fillRect(s - 14, i * ph + ph / 2 - 2, 4, 4);
  }
};
const metal: Painter = (g, s, r) => {
  const gr = g.createLinearGradient(0, 0, s, s); gr.addColorStop(0, '#5f6a73'); gr.addColorStop(1, '#3f474e');
  g.fillStyle = gr; g.fillRect(0, 0, s, s);
  for (let i = 0; i < 40; i++) { // rust
    const x = r.next() * s, y = r.next() * s, rad = 4 + r.next() * 18;
    const rg = g.createRadialGradient(x, y, 0, x, y, rad); rg.addColorStop(0, 'rgba(150,70,30,0.5)'); rg.addColorStop(1, 'rgba(150,70,30,0)');
    g.fillStyle = rg; g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }
  g.strokeStyle = 'rgba(0,0,0,0.5)'; g.lineWidth = 3; g.strokeRect(2, 2, s / 2 - 4, s - 4); g.strokeRect(s / 2 + 2, 2, s / 2 - 4, s - 4);
  g.fillStyle = 'rgba(220,220,220,0.6)';
  for (let y = 12; y < s; y += 32) { g.fillRect(8, y, 4, 4); g.fillRect(s / 2 - 12, y, 4, 4); g.fillRect(s / 2 + 8, y, 4, 4); g.fillRect(s - 12, y, 4, 4); }
};
const tile: Painter = (g, s, r) => {
  g.fillStyle = '#7a2e1c'; g.fillRect(0, 0, s, s);
  const rows = 6, rh = s / rows, cols = 6, cw = s / cols;
  for (let y = 0; y < rows; y++) for (let x = -1; x < cols + 1; x++) {
    const ox = (y % 2) * cw / 2;
    const gr = g.createLinearGradient(0, y * rh, 0, y * rh + rh);
    const l = 40 + r.next() * 12;
    gr.addColorStop(0, `hsl(${12 + r.next() * 8},62%,${l + 10}%)`); gr.addColorStop(1, `hsl(12,62%,${l - 12}%)`);
    g.fillStyle = gr;
    g.beginPath(); g.ellipse(x * cw + ox + cw / 2, y * rh + rh / 2, cw / 2 - 1, rh / 2 + 2, 0, 0, Math.PI * 2); g.fill();
  }
  noise(g, s, r, 0.12);
};
const asphalt: Painter = (g, s, r) => { // cobblestones (Arnavut kaldırımı)
  g.fillStyle = '#3c3a38'; g.fillRect(0, 0, s, s);
  for (let i = 0; i < 90; i++) {
    const x = r.next() * s, y = r.next() * s, w = 14 + r.next() * 14;
    g.fillStyle = `hsl(30,6%,${30 + r.next() * 22}%)`;
    g.beginPath(); g.ellipse(x, y, w / 2, w / 2.6, r.next() * 3, 0, Math.PI * 2); g.fill();
  }
  noise(g, s, r, 0.15);
};
const rock: Painter = (g, s, r) => {
  g.fillStyle = '#4a3a2e'; g.fillRect(0, 0, s, s);
  for (let i = 0; i < 70; i++) {
    const x = r.next() * s, y = r.next() * s, w = 6 + r.next() * 30;
    g.fillStyle = `hsl(${22 + r.next() * 14},${18 + r.next() * 14}%,${20 + r.next() * 20}%)`;
    g.beginPath(); g.ellipse(x, y, w, w * 0.6, r.next() * 3, 0, Math.PI * 2); g.fill();
  }
  noise(g, s, r, 0.2);
};
const bedrock: Painter = (g, s, r) => {
  g.fillStyle = '#26222a'; g.fillRect(0, 0, s, s);
  for (let i = 0; i < 50; i++) {
    const x = r.next() * s, y = r.next() * s, w = 10 + r.next() * 40;
    g.fillStyle = `hsl(260,8%,${10 + r.next() * 14}%)`;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + w, y + w * 0.3); g.lineTo(x + w * 0.4, y + w * 0.8); g.fill();
  }
  noise(g, s, r, 0.2);
};
const ice: Painter = (g, s, r) => {
  const gr = g.createLinearGradient(0, 0, s, s); gr.addColorStop(0, '#bfefff'); gr.addColorStop(1, '#6ac3e8');
  g.fillStyle = gr; g.fillRect(0, 0, s, s);
  g.strokeStyle = 'rgba(255,255,255,0.7)';
  for (let i = 0; i < 14; i++) { g.beginPath(); g.moveTo(r.next() * s, r.next() * s); g.lineTo(r.next() * s, r.next() * s); g.stroke(); }
};
const wallpaper: Painter = (g, s, r) => {
  g.fillStyle = '#d9cdb8'; g.fillRect(0, 0, s, s);
  for (let x = 0; x < s; x += 32) { g.fillStyle = 'rgba(120,80,50,0.10)'; g.fillRect(x, 0, 12, s); }
  g.fillStyle = 'rgba(130,70,40,0.16)';
  for (let y = 16; y < s; y += 48) for (let x = 22; x < s; x += 32) {
    g.beginPath(); g.moveTo(x, y - 8); g.lineTo(x + 6, y); g.lineTo(x, y + 8); g.lineTo(x - 6, y); g.fill();
  }
  // wainscot
  g.fillStyle = 'rgba(90,50,30,0.35)'; g.fillRect(0, s * 0.82, s, s * 0.18);
  g.fillStyle = 'rgba(255,230,180,0.3)'; g.fillRect(0, s * 0.82, s, 3);
  noise(g, s, r, 0.06);
};

export const TEX_PAINTERS: Record<string, Painter> = { brick, plaster, stone, concrete, wood, metal, tile, asphalt, rock, bedrock, ice, wallpaper };

const cache = new Map<string, THREE.CanvasTexture>();
export function getTexture(name: string, size = 256, aniso = 4): THREE.CanvasTexture {
  const key = name + size;
  let t = cache.get(key);
  if (!t) {
    t = new THREE.CanvasTexture(make(size, TEX_PAINTERS[name], name.length * 97 + 7));
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = aniso;
    t.generateMipmaps = true;
    t.minFilter = THREE.LinearMipmapLinearFilter;
    cache.set(key, t);
  }
  return t;
}

/** Generic canvas texture helper for signs / labels. */
export function canvasTexture(w: number, h: number, paint: (g: CanvasRenderingContext2D) => void): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  paint(c.getContext('2d')!);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
