export type Quality = 0 | 1 | 2 | 3; // düşük, orta, yüksek, ultra
export interface Settings {
  quality: Quality; fps: 30 | 60; dynamicRes: boolean; music: number; sfx: number; voices: boolean;
  devMode: boolean; shake: boolean; username: string; selectedChar: string; costume: number;
}
const KEY = 'taht-istanbul-settings-v1';
function defaultQuality(): Quality {
  const mobile = /iPhone|iPad|Android|Mobile/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && window.innerWidth < 1400);
  return mobile ? 1 : 2;
}
export const settings: Settings = {
  quality: defaultQuality(), fps: 60, dynamicRes: true, music: 0.55, sfx: 0.8, voices: true,
  devMode: new URLSearchParams(location.search).has('dev'), shake: true, username: '', selectedChar: 'riza', costume: 0,
};
try { Object.assign(settings, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch { /* ignore */ }
if (new URLSearchParams(location.search).has('dev')) settings.devMode = true;
const q = new URLSearchParams(location.search).get('q');
if (q !== null) settings.quality = Math.max(0, Math.min(3, +q)) as Quality;
export function saveSettings() { try { localStorage.setItem(KEY, JSON.stringify(settings)); } catch { /* ignore */ } }
export const QUALITY_NAMES = ['Düşük', 'Orta', 'Yüksek', 'Ultra'];
export const isTouch = () => 'ontouchstart' in window || navigator.maxTouchPoints > 0;
