import { ITEMS, ItemCat } from '../game/items';
import { EXTRA_SYM } from './icons2';

/** Hand-drawn (canvas path) item icons: category badge + unique symbol. */
const CAT_COL: Record<ItemCat, [string, string]> = {
  move: ['#1fb5b0', '#0a4a5a'], defense: ['#3a7ad8', '#0c2050'], fantastic: ['#9a4ae0', '#2a0c50'],
  mafia: ['#b0202e', '#3a0810'], strategy: ['#3aa04a', '#0c3a14'], legend: ['#e0b040', '#5a3a08'],
};
type Sym = (g: CanvasRenderingContext2D) => void;
const P = (g: CanvasRenderingContext2D, fill: string, stroke = '#1a1010', lw = 3) => { g.fillStyle = fill; g.fill(); g.strokeStyle = stroke; g.lineWidth = lw; g.stroke(); };
const circ = (g: CanvasRenderingContext2D, x: number, y: number, r: number) => { g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); };
const rr = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => { g.beginPath(); g.roundRect(x, y, w, h, r); };

const SYM: Record<string, Sym> = {
  jetpack: (g) => {
    rr(g, 30, 26, 18, 44, 8); P(g, '#e0b040'); rr(g, 52, 26, 18, 44, 8); P(g, '#e0b040');
    g.beginPath(); g.moveTo(32, 72); g.lineTo(39, 92); g.lineTo(46, 72); P(g, '#ff8a20', '#ffd060', 2);
    g.beginPath(); g.moveTo(54, 72); g.lineTo(61, 92); g.lineTo(68, 72); P(g, '#ff8a20', '#ffd060', 2);
    rr(g, 44, 34, 12, 10, 3); P(g, '#555');
  },
  chute: (g) => {
    g.beginPath(); g.moveTo(16, 50); g.quadraticCurveTo(50, 4, 84, 50); g.closePath(); P(g, '#f4f0e6');
    for (const x of [33, 50, 67]) { g.beginPath(); g.moveTo(x, 50); g.quadraticCurveTo(x, 30, x - 2, 22); g.strokeStyle = '#c0392b'; g.lineWidth = 4; g.stroke(); }
    g.strokeStyle = '#ddd'; g.lineWidth = 2; for (const x of [16, 40, 60, 84]) { g.beginPath(); g.moveTo(x, 50); g.lineTo(50, 78); g.stroke(); }
    rr(g, 42, 74, 16, 16, 4); P(g, '#7a4a2a');
  },
  hook: (g) => {
    g.strokeStyle = '#c8a878'; g.lineWidth = 5; g.beginPath(); g.moveTo(18, 88); g.bezierCurveTo(30, 60, 40, 50, 55, 38); g.stroke();
    g.beginPath(); g.moveTo(55, 38); g.lineTo(72, 20); g.strokeStyle = '#ccc'; g.lineWidth = 7; g.stroke();
    g.beginPath(); g.arc(66, 34, 13, -2.2, 1.2); g.strokeStyle = '#ddd'; g.lineWidth = 6; g.stroke();
    g.beginPath(); g.arc(78, 22, 10, 1.6, 4.4); g.stroke();
  },
  teleport: (g) => {
    for (let i = 0; i < 3; i++) { g.beginPath(); g.ellipse(50, 50, 34 - i * 10, 14 - i * 4, 0, 0, Math.PI * 2); g.strokeStyle = ['#c070ff', '#e0a0ff', '#fff'][i]; g.lineWidth = 5; g.stroke(); }
    for (let i = 0; i < 6; i++) { const a = i * 1.05; circ(g, 50 + Math.cos(a) * 30, 50 + Math.sin(a) * 30 - 10, 3); P(g, '#fff', '#fff', 1); }
  },
  boots: (g) => {
    g.beginPath(); g.moveTo(30, 20); g.lineTo(52, 20); g.lineTo(54, 56); g.lineTo(80, 64); g.lineTo(80, 76); g.lineTo(26, 76); g.closePath(); P(g, '#e04040');
    rr(g, 24, 76, 58, 8, 3); P(g, '#fff');
    g.strokeStyle = '#ffe060'; g.lineWidth = 4; for (const x of [32, 50, 68]) { g.beginPath(); g.moveTo(x, 88); g.lineTo(x - 4, 96); g.stroke(); }
    g.beginPath(); g.moveTo(34, 34); g.lineTo(48, 30); g.moveTo(34, 44); g.lineTo(48, 40); g.strokeStyle = '#fff'; g.lineWidth = 3; g.stroke();
  },
  pad: (g) => {
    g.beginPath(); g.ellipse(50, 74, 34, 10, 0, 0, Math.PI * 2); P(g, '#2a2a32');
    g.beginPath(); g.ellipse(50, 70, 26, 7, 0, 0, Math.PI * 2); P(g, '#30e0d8', '#fff', 2);
    for (const [y, s] of [[52, 1], [36, 0.8], [20, 0.6]] as const) { g.beginPath(); g.moveTo(50 - 16 * s, y + 8); g.lineTo(50, y - 4); g.lineTo(50 + 16 * s, y + 8); g.strokeStyle = '#7ff5e8'; g.lineWidth = 6; g.stroke(); }
  },
  shield: (g) => {
    g.beginPath(); g.moveTo(50, 12); g.lineTo(82, 24); g.quadraticCurveTo(82, 70, 50, 90); g.quadraticCurveTo(18, 70, 18, 24); g.closePath(); P(g, '#3aa0ff', '#d0f0ff', 4);
    g.beginPath(); g.moveTo(50, 22); g.lineTo(72, 30); g.quadraticCurveTo(72, 64, 50, 80); g.closePath(); g.fillStyle = 'rgba(255,255,255,0.3)'; g.fill();
  },
  invis: (g) => {
    g.globalAlpha = 0.55; circ(g, 50, 32, 16); P(g, '#ddd', '#fff', 3); rr(g, 30, 48, 40, 38, 14); P(g, '#ddd', '#fff', 3); g.globalAlpha = 1;
    g.setLineDash([6, 5]); circ(g, 50, 50, 40); g.strokeStyle = '#fff'; g.lineWidth = 3; g.stroke(); g.setLineDash([]);
  },
  wall: (g) => {
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { rr(g, 18 + c * 22 + (r % 2) * 11 - 6, 20 + r * 16, 20, 14, 2); P(g, '#a0a0a0', '#444', 2); }
  },
  heal: (g) => { rr(g, 40, 16, 20, 68, 4); P(g, '#ff4a4a', '#fff', 4); rr(g, 16, 40, 68, 20, 4); P(g, '#ff4a4a', '#fff', 4); rr(g, 41, 41, 18, 18, 0); g.fillStyle = '#ff4a4a'; g.fill(); },
  fallguard: (g) => {
    g.beginPath(); g.moveTo(50, 14); g.lineTo(50, 60); g.strokeStyle = '#fff'; g.lineWidth = 8; g.stroke();
    g.beginPath(); g.moveTo(36, 48); g.lineTo(50, 64); g.lineTo(64, 48); g.stroke();
    g.beginPath(); g.ellipse(50, 80, 32, 9, 0, 0, Math.PI * 2); P(g, '#ffa040', '#fff', 3);
  },
  blackhole: (g) => {
    const gr = g.createRadialGradient(50, 50, 4, 50, 50, 40); gr.addColorStop(0, '#000'); gr.addColorStop(0.45, '#000'); gr.addColorStop(0.55, '#c060ff'); gr.addColorStop(1, 'rgba(80,0,140,0)');
    g.fillStyle = gr; circ(g, 50, 50, 40); g.fill();
    g.strokeStyle = '#f0c0ff'; g.lineWidth = 3; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(50, 50, 22 + i * 7, i, i + 2.4); g.stroke(); }
  },
  glove: (g) => {
    g.strokeStyle = '#aaa'; g.lineWidth = 4; g.beginPath(); for (let i = 0; i < 6; i++) { g.lineTo(14 + i * 5, i % 2 ? 60 : 44); } g.stroke();
    circ(g, 60, 50, 24); P(g, '#e02020', '#fff', 3); circ(g, 50, 36, 9); P(g, '#e02020', '#fff', 2);
    rr(g, 34, 42, 10, 18, 3); P(g, '#f4f0e8');
  },
  meteor: (g) => {
    for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(80 - i * 10, 14 + i * 4); g.lineTo(46 - i * 6, 50 + i * 6); g.strokeStyle = ['#ffd060', '#ff8a20', '#ff4010'][i]; g.lineWidth = 10 - i * 2; g.lineCap = 'round'; g.stroke(); }
    circ(g, 38, 64, 18); P(g, '#5a3a2a', '#ff6020', 4);
  },
  storm: (g) => {
    g.beginPath(); g.ellipse(50, 30, 32, 16, 0, 0, Math.PI * 2); P(g, '#5a6070', '#aab', 3);
    g.beginPath(); g.moveTo(52, 40); g.lineTo(38, 64); g.lineTo(52, 62); g.lineTo(42, 92); g.lineTo(66, 56); g.lineTo(52, 58); g.lineTo(62, 40); g.closePath(); P(g, '#ffe060', '#fff', 2);
  },
  magnet: (g) => {
    g.beginPath(); g.arc(50, 46, 26, Math.PI, 0); g.lineTo(76, 76); g.lineTo(62, 76); g.lineTo(62, 46); g.arc(50, 46, 12, 0, Math.PI, true); g.lineTo(38, 76); g.lineTo(24, 76); g.closePath(); P(g, '#e02020', '#fff', 3);
    rr(g, 24, 70, 14, 12, 2); P(g, '#ddd'); rr(g, 62, 70, 14, 12, 2); P(g, '#ddd');
  },
  tornado: (g) => { for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(50 + Math.sin(i) * 4, 18 + i * 13, 34 - i * 5, 6, 0, 0, Math.PI * 2); g.strokeStyle = '#e0e0f0'; g.lineWidth = 5; g.stroke(); } },
  energy: (g) => {
    const gr = g.createRadialGradient(56, 50, 2, 56, 50, 26); gr.addColorStop(0, '#fff'); gr.addColorStop(0.5, '#60f0ff'); gr.addColorStop(1, 'rgba(0,160,255,0)');
    g.fillStyle = gr; circ(g, 56, 50, 26); g.fill();
    g.strokeStyle = '#a0f8ff'; g.lineWidth = 4; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(10, 36 + i * 14); g.lineTo(34, 40 + i * 10); g.stroke(); }
  },
  ball: (g) => { circ(g, 50, 52, 30); P(g, '#e8402a', '#fff', 3); g.beginPath(); g.ellipse(50, 52, 30, 9, -0.4, 0, Math.PI * 2); g.strokeStyle = '#ffe060'; g.lineWidth = 6; g.stroke(); g.beginPath(); g.arc(40, 40, 8, 3.5, 5); g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 4; g.stroke(); },
  slap: (g) => {
    g.beginPath(); g.moveTo(30, 84); g.lineTo(28, 46); g.quadraticCurveTo(26, 36, 34, 36); g.lineTo(36, 22); g.quadraticCurveTo(42, 14, 46, 22); g.lineTo(48, 16); g.quadraticCurveTo(54, 10, 58, 18); g.lineTo(60, 20); g.quadraticCurveTo(66, 16, 68, 24); g.lineTo(68, 50); g.lineTo(80, 40); g.quadraticCurveTo(88, 42, 82, 52); g.lineTo(66, 84); g.closePath(); P(g, '#f0b088', '#5a2a10', 3);
    g.strokeStyle = '#ffe060'; g.lineWidth = 4; for (const a of [-0.6, 0, 0.6]) { g.beginPath(); g.moveTo(88 + Math.cos(a) * 2, 20 + Math.sin(a) * 2); g.lineTo(88 + Math.cos(a) * 10, 20 + Math.sin(a) * 10); g.stroke(); }
    circ(g, 54, 64, 6); P(g, '#e0b040', '#8a6010', 2);
  },
  minibus: (g) => {
    rr(g, 12, 34, 76, 38, 8); P(g, '#15161a', '#e0b040', 3); rr(g, 18, 40, 46, 14, 3); P(g, '#5a7090', '#333', 2);
    circ(g, 28, 74, 9); P(g, '#333', '#999', 3); circ(g, 72, 74, 9); P(g, '#333', '#999', 3);
    rr(g, 80, 50, 8, 8, 2); P(g, '#ffe080');
  },
  money: (g) => {
    g.beginPath(); g.moveTo(30, 40); g.quadraticCurveTo(18, 88, 50, 88); g.quadraticCurveTo(82, 88, 70, 40); g.closePath(); P(g, '#c8a050', '#5a3a10', 3);
    rr(g, 38, 28, 24, 12, 4); P(g, '#a08030', '#5a3a10', 3);
    g.fillStyle = '#2a7a2a'; g.font = '900 32px Georgia'; g.textAlign = 'center'; g.fillText('₺', 50, 76);
    for (const [x, y, a] of [[18, 22, -0.4], [80, 18, 0.5], [86, 50, 0.2]] as const) { g.save(); g.translate(x, y); g.rotate(a); rr(g, -10, -5, 20, 10, 1); P(g, '#5ac05a', '#1a5a1a', 2); g.restore(); }
  },
  gulls: (g) => {
    for (const [x, y, s] of [[34, 40, 1], [64, 30, 0.8], [62, 64, 0.9]] as const) {
      g.save(); g.translate(x, y); g.scale(s, s);
      g.beginPath(); g.moveTo(-22, -4); g.quadraticCurveTo(-10, -16, 0, 0); g.quadraticCurveTo(10, -16, 22, -4); g.strokeStyle = '#fff'; g.lineWidth = 6; g.lineCap = 'round'; g.stroke();
      circ(g, 0, 2, 4); P(g, '#fff', '#fff', 1); g.restore();
    }
  },
  tea: (g) => {
    g.beginPath(); g.moveTo(36, 26); g.quadraticCurveTo(30, 50, 40, 60); g.quadraticCurveTo(30, 70, 36, 84); g.lineTo(64, 84); g.quadraticCurveTo(70, 70, 60, 60); g.quadraticCurveTo(70, 50, 64, 26); g.closePath(); P(g, 'rgba(255,255,255,0.35)', '#fff', 3);
    g.beginPath(); g.moveTo(34, 40); g.quadraticCurveTo(32, 52, 40, 60); g.quadraticCurveTo(32, 70, 37, 82); g.lineTo(63, 82); g.quadraticCurveTo(68, 70, 60, 60); g.quadraticCurveTo(68, 52, 66, 40); g.closePath(); g.fillStyle = '#c0301a'; g.fill();
    g.beginPath(); g.ellipse(50, 88, 26, 6, 0, 0, Math.PI * 2); P(g, '#ddd', '#888', 2);
    g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 3; for (const x of [44, 56]) { g.beginPath(); g.moveTo(x, 20); g.quadraticCurveTo(x + 6, 12, x, 6); g.stroke(); }
  },
  builder: (g) => {
    g.beginPath(); g.moveTo(18, 56); g.quadraticCurveTo(50, 10, 82, 56); g.closePath(); P(g, '#ffd020', '#5a4a0a', 3);
    rr(g, 12, 54, 76, 10, 3); P(g, '#ffd020', '#5a4a0a', 3); rr(g, 44, 22, 12, 30, 3); P(g, '#ffe060', '#5a4a0a', 2);
    rr(g, 22, 70, 56, 14, 2); P(g, '#a0a0a0', '#444', 2);
  },
  urban: (g) => {
    rr(g, 22, 30, 24, 56, 2); P(g, '#c8a080', '#333', 3); rr(g, 54, 46, 24, 40, 2); P(g, '#a0a0b0', '#333', 3);
    for (let i = 0; i < 3; i++) { rr(g, 27, 36 + i * 15, 6, 8, 1); P(g, '#ffe080', '#333', 1); rr(g, 35, 36 + i * 15, 6, 8, 1); P(g, '#ffe080', '#333', 1); }
    g.beginPath(); g.moveTo(10, 20); g.lineTo(90, 90); g.moveTo(90, 20); g.lineTo(10, 90); g.strokeStyle = '#ff3030'; g.lineWidth = 8; g.stroke();
  },
  wind: (g) => {
    g.strokeStyle = '#fff'; g.lineWidth = 6; g.lineCap = 'round';
    g.beginPath(); g.moveTo(14, 36); g.lineTo(62, 36); g.arc(62, 26, 10, Math.PI / 2, -Math.PI * 0.9, true); g.stroke();
    g.beginPath(); g.moveTo(14, 56); g.lineTo(76, 56); g.arc(76, 66, 10, -Math.PI / 2, Math.PI * 0.9); g.stroke();
    g.beginPath(); g.moveTo(14, 76); g.lineTo(50, 76); g.stroke();
    g.beginPath(); g.moveTo(84, 80); g.lineTo(70, 88); g.lineTo(84, 96); g.strokeStyle = '#ffe060'; g.stroke();
  },
  freeze: (g) => {
    g.strokeStyle = '#d0f4ff'; g.lineWidth = 6; g.lineCap = 'round';
    for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3; g.beginPath(); g.moveTo(50 - Math.cos(a) * 34, 50 - Math.sin(a) * 34); g.lineTo(50 + Math.cos(a) * 34, 50 + Math.sin(a) * 34); g.stroke(); }
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; const x = 50 + Math.cos(a) * 22, y = 50 + Math.sin(a) * 22; g.beginPath(); g.moveTo(x + Math.cos(a + 0.8) * 8, y + Math.sin(a + 0.8) * 8); g.lineTo(x, y); g.lineTo(x + Math.cos(a - 0.8) * 8, y + Math.sin(a - 0.8) * 8); g.lineWidth = 4; g.stroke(); }
  },
  bridge: (g) => {
    for (let i = 0; i < 6; i++) { rr(g, 12 + i * 13, 52 - i * 4, 12, 10, 2); P(g, '#a0703a', '#4a2a10', 2); }
    g.strokeStyle = '#c8a878'; g.lineWidth = 3; g.beginPath(); g.moveTo(12, 40); g.quadraticCurveTo(50, 46, 88, 18); g.stroke();
    rr(g, 8, 56, 8, 34, 2); P(g, '#7a4a2a'); rr(g, 84, 34, 8, 54, 2); P(g, '#7a4a2a');
  },
};
const lockSym: Sym = (g) => {
  g.globalAlpha = 0.6;
  rr(g, 30, 46, 40, 34, 6); P(g, '#888', '#222', 3);
  g.beginPath(); g.arc(50, 46, 13, Math.PI, 0); g.strokeStyle = '#888'; g.lineWidth = 7; g.stroke();
  g.globalAlpha = 1;
};

const cache = new Map<string, string>();
export function itemIcon(key: string, size = 96): string {
  const k = key + size;
  const c0 = cache.get(k); if (c0) return c0;
  const it = ITEMS.find((i) => i.key === key);
  const c = document.createElement('canvas'); c.width = c.height = size;
  const g = c.getContext('2d')!;
  g.scale(size / 100, size / 100);
  const [a, b] = CAT_COL[it?.cat ?? 'move'];
  const gr = g.createLinearGradient(0, 0, 0, 100); gr.addColorStop(0, a); gr.addColorStop(1, b);
  rr(g, 3, 3, 94, 94, 20); g.fillStyle = gr; g.fill();
  const gl = g.createLinearGradient(0, 0, 0, 50); gl.addColorStop(0, 'rgba(255,255,255,0.35)'); gl.addColorStop(1, 'rgba(255,255,255,0)');
  rr(g, 6, 6, 88, 44, 16); g.fillStyle = gl; g.fill();
  g.save(); g.translate(5, 5); g.scale(0.9, 0.9);
  g.lineJoin = 'round'; g.lineCap = 'round';
  (it && it.implemented ? SYM[key] ?? EXTRA_SYM[key] ?? lockSym : lockSym)(g);
  g.restore();
  rr(g, 3, 3, 94, 94, 20); g.strokeStyle = '#e8c060'; g.lineWidth = 5; g.stroke();
  rr(g, 8, 8, 84, 84, 16); g.strokeStyle = 'rgba(0,0,0,0.35)'; g.lineWidth = 2; g.stroke();
  const url = c.toDataURL();
  cache.set(k, url);
  return url;
}

/** UI glyphs as inline SVG (custom drawn, no emoji). */
export const UI_SVG: Record<string, string> = {
  pause: '<svg viewBox="0 0 24 24"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>',
  zoomIn: '<svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="6.5" fill="none" stroke-width="2.5"/><path d="M15 15l5.5 5.5" stroke-width="3" stroke-linecap="round"/><path d="M7 10h6M10 7v6" stroke-width="2.2"/></svg>',
  zoomOut: '<svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="6.5" fill="none" stroke-width="2.5"/><path d="M15 15l5.5 5.5" stroke-width="3" stroke-linecap="round"/><path d="M7 10h6" stroke-width="2.2"/></svg>',
  map: '<svg viewBox="0 0 24 24"><path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z" fill="none" stroke-width="2" stroke-linejoin="round"/><path d="M9 4v14M15 6v14" stroke-width="1.6"/></svg>',
  center: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7" fill="none" stroke-width="2"/><circle cx="12" cy="12" r="2.5"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4" stroke-width="2"/></svg>',
  bag: '<svg viewBox="0 0 24 24"><path d="M5 8h14l-1.2 12H6.2z" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 8V6a3 3 0 016 0v2" fill="none" stroke-width="2"/><path d="M8 12h8" stroke-width="1.6"/></svg>',
  jump: '<svg viewBox="0 0 24 24"><path d="M12 3l7 8h-4v9H9v-9H5z" stroke-linejoin="round" stroke-width="1.5"/></svg>',
  flip: '<svg viewBox="0 0 24 24"><path d="M19 15a7 7 0 11-2-8" fill="none" stroke-width="2.8" stroke-linecap="round"/><path d="M19 2v6h-6" fill="none" stroke-width="2.8" stroke-linejoin="round"/></svg>',
  fire: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="none" stroke-width="2.2"/><circle cx="12" cy="12" r="3"/><path d="M12 0v6M12 18v6M0 12h6M18 12h6" stroke-width="2.2"/></svg>',
  jet: '<svg viewBox="0 0 24 24"><rect x="6" y="3" width="5" height="12" rx="2.5"/><rect x="13" y="3" width="5" height="12" rx="2.5"/><path d="M7 16l1.5 5 1.5-5M14 16l1.5 5 1.5-5" stroke-width="1.4" fill="#ffb040" stroke="#ffd070"/></svg>',
  close: '<svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19" stroke-width="3" stroke-linecap="round"/></svg>',
  skip: '<svg viewBox="0 0 24 24"><path d="M5 5l9 7-9 7zM15 5h3v14h-3z"/></svg>',
  water: '<svg viewBox="0 0 24 24"><path d="M2 9c3-3 5 3 8 0s5 3 8 0 3 0 4 0M2 15c3-3 5 3 8 0s5 3 8 0 3 0 4 0" fill="none" stroke-width="2.4" stroke-linecap="round"/></svg>',
};
