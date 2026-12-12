import { MAPS } from '../world/maps';

const SKY_BG: Record<string, string> = {
  sunset: 'linear-gradient(180deg,#2a1850,#c04870 70%,#ff9a60)',
  day: 'linear-gradient(180deg,#2a5aa8,#7ab0e0 70%,#e8e4d0)',
  night: 'linear-gradient(180deg,#04061a,#1a2450 70%,#4a3a6a)',
  dawn: 'linear-gradient(180deg,#26386a,#8a7ab0 70%,#ffd0a0)',
  storm: 'linear-gradient(180deg,#1a1e26,#4a505a)',
};

/** Picks a concrete map id ('random' → any of the twelve). */
export function pickMap(id: string): string {
  return id === 'random' || !MAPS.some((m) => m.id === id) ? MAPS[Math.floor(Math.random() * MAPS.length)].id : id;
}
export const mapName = (id: string) => (id === 'random' ? 'Rastgele' : MAPS.find((m) => m.id === id)?.name ?? MAPS[0].name);

/** Grid of map cards (plus "Rastgele"). */
export function mapPicker(get: () => string, set: (id: string) => void, allowRandom = true): HTMLElement {
  const wrap = document.createElement('div');
  wrap.className = 'mapgrid';
  const list = [...(allowRandom ? [{ id: 'random', name: 'Rastgele', desc: '12 haritadan biri', sky: 'storm' }] : []), ...MAPS];
  for (const m of list) {
    const c = document.createElement('button');
    c.className = 'mapcard' + (get() === m.id ? ' on' : '');
    c.style.background = SKY_BG[m.sky] ?? SKY_BG.sunset;
    c.innerHTML = `<b>${m.name}</b><small>${m.desc}</small>`;
    c.onclick = () => set(m.id);
    wrap.append(c);
  }
  return wrap;
}
