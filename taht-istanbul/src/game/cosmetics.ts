/**
 * Cosmetic economy. Everything here is earned by playing (Akçe + season XP);
 * there are no real-money purchases. The wallet is stored on this device.
 */
export interface Outfit { id: string; name: string; price: number; pass?: boolean; c: Record<string, string | boolean> }
export interface TombStyle { id: string; name: string; price: number; pass?: boolean; color: [number, number, number]; glow?: number }
export interface Title { id: string; name: string; price: number; pass?: boolean }

export const OUTFITS: Outfit[] = [
  { id: 'gold', name: 'Altın Takım', price: 600, c: { jacket: '#b8892a', pants: '#8a6418', shirt: '#1a1a1a', tie: '#1a1a1a', accent: '#ffe08a', stripes: false } },
  { id: 'navy', name: 'Gece Mavisi', price: 250, c: { jacket: '#14204a', pants: '#0e1634', shirt: '#dfe6ff', tie: '#5a8aff', accent: '#9ab8ff' } },
  { id: 'white', name: 'Beyaz Smokin', price: 400, c: { jacket: '#f0ece4', pants: '#1a1a1a', shirt: '#ffffff', tie: '#111111', accent: '#c0a050', stripes: false } },
  { id: 'red', name: 'Kırmızı Eşofman', price: 200, c: { jacket: '#c0202a', pants: '#8a1018', shirt: '#ffffff', accent: '#ffffff', track: true } },
  { id: 'camo', name: 'Mahalle Kamuflajı', price: 300, c: { jacket: '#4a5a32', pants: '#3a4628', shirt: '#2a3020', accent: '#8a9a5a', stripes: false } },
  { id: 'teal', name: 'Boğaz Turkuazı', price: 300, c: { jacket: '#1a8a8a', pants: '#0e5a5a', shirt: '#f4f0e8', tie: '#ffd76a', accent: '#ffd76a' } },
  { id: 'leather', name: 'Siyah Deri', price: 450, c: { jacket: '#151515', pants: '#202024', shirt: '#3a3a40', accent: '#9a9aa0', leather: true } },
  { id: 'pink', name: 'Pembe Gece', price: 350, c: { jacket: '#d04a8a', pants: '#5a1a3a', shirt: '#ffe0f0', tie: '#ffffff', accent: '#ffffff' } },
  { id: 'season', name: 'Sezon 1 Kostümü', price: 0, pass: true, c: { jacket: '#3a1a5a', pants: '#24103a', shirt: '#ffd76a', tie: '#ffd76a', accent: '#ffd76a', stripes: true } },
  { id: 'king', name: 'Taht Sahibi', price: 0, pass: true, c: { jacket: '#6a0e18', pants: '#2a0a10', shirt: '#ffe08a', tie: '#ffe08a', accent: '#ffcf40', stripes: false } },
];
export const TOMBS: TombStyle[] = [
  { id: 'classic', name: 'Klasik Taş', price: 0, color: [1, 1, 1] },
  { id: 'marble', name: 'Mermer', price: 150, color: [1.6, 1.6, 1.55] },
  { id: 'cini', name: 'Çini Mavisi', price: 250, color: [0.5, 0.9, 1.7] },
  { id: 'gold', name: 'Altın', price: 500, color: [1.8, 1.35, 0.45] },
  { id: 'neon', name: 'Neon', price: 0, pass: true, color: [1.6, 0.5, 1.5], glow: 0.6 },
  { id: 'obsidian', name: 'Obsidyen', price: 0, pass: true, color: [0.3, 0.28, 0.4] },
];
export const TITLES: Title[] = [
  { id: 'none', name: '—', price: 0 },
  { id: 'cirak', name: 'Mahalle Çırağı', price: 100 },
  { id: 'kabadayi', name: 'Kabadayı', price: 250 },
  { id: 'reis', name: 'Reis', price: 400 },
  { id: 'nisanci', name: 'Keskin Nişancı', price: 300 },
  { id: 'cati', name: 'Çatıların Hâkimi', price: 0, pass: true },
  { id: 'sezon1', name: 'Sezon 1 Gazisi', price: 0, pass: true },
  { id: 'sultan', name: 'Şehrin Sultanı', price: 0, pass: true },
];

export type PassReward = { akce: number } | { item: string };
/** Season 1: 20 free tiers, 100 season XP each. Items are pass-exclusive. */
export const SEASON = { name: 'Sezon 1 · Galata Kışı', perTier: 100 };
export const PASS: PassReward[] = [
  { akce: 50 }, { item: 'title:cati' }, { akce: 75 }, { item: 'tomb:obsidian' }, { akce: 100 },
  { akce: 100 }, { item: 'outfit:season' }, { akce: 125 }, { akce: 125 }, { item: 'tomb:neon' },
  { akce: 150 }, { akce: 150 }, { item: 'title:sezon1' }, { akce: 175 }, { akce: 200 },
  { akce: 200 }, { item: 'outfit:king' }, { akce: 250 }, { akce: 300 }, { item: 'title:sultan' },
];

export interface Wallet { akce: number; sxp: number; owned: string[]; claimed: number[]; outfit: string; tomb: string; title: string; games: number }
const KEY = 'taht_wallet_v1';
function load(): Wallet {
  const def: Wallet = { akce: 100, sxp: 0, owned: ['tomb:classic', 'title:none'], claimed: [], outfit: '', tomb: 'classic', title: 'none', games: 0 };
  try { const v = JSON.parse(localStorage.getItem(KEY) || 'null'); return v ? { ...def, ...v } : def; } catch { return def; }
}
export const wallet: Wallet = load();
export function saveWallet() { try { localStorage.setItem(KEY, JSON.stringify(wallet)); } catch { /* private mode */ } }
export const owns = (key: string) => wallet.owned.includes(key);

export function itemName(key: string): string {
  const [kind, id] = key.split(':');
  const list = kind === 'outfit' ? OUTFITS : kind === 'tomb' ? TOMBS : TITLES;
  const kn = kind === 'outfit' ? 'Kıyafet' : kind === 'tomb' ? 'Mezar taşı' : 'Unvan';
  return `${kn}: ${list.find((x) => x.id === id)?.name ?? id}`;
}
export function buy(key: string): string | null {
  const [kind, id] = key.split(':');
  const list: { id: string; price: number; pass?: boolean }[] = kind === 'outfit' ? OUTFITS : kind === 'tomb' ? TOMBS : TITLES;
  const it = list.find((x) => x.id === id);
  if (!it) return 'Bulunamadı';
  if (it.pass) return 'Bu ödül yalnızca Sezon Bileti’nden açılır';
  if (owns(key)) return 'Zaten sende';
  if (wallet.akce < it.price) return 'Yeterli Akçe yok — maç oynayarak kazan';
  wallet.akce -= it.price; wallet.owned.push(key); saveWallet();
  return null;
}
export const passTier = () => Math.min(PASS.length, Math.floor(wallet.sxp / SEASON.perTier));
export function claimTier(i: number): string | null {
  if (i >= passTier()) return 'Bu kademe henüz açılmadı';
  if (wallet.claimed.includes(i)) return 'Zaten alındı';
  const r = PASS[i];
  if ('akce' in r) wallet.akce += r.akce; else if (!owns(r.item)) wallet.owned.push(r.item);
  wallet.claimed.push(i); saveWallet();
  return null;
}
/** Match reward (same formula as the online XP, smaller against bots; nothing in training). */
export function rewardMatch(r: { mode: string; win: boolean; kills: number }): { akce: number; sxp: number } {
  if (r.mode === 'training') return { akce: 0, sxp: 0 };
  const k = r.mode === 'online' ? 1 : r.mode === 'local' ? 0.3 : 0.5;
  const base = 20 + r.kills * 10 + (r.win ? 50 : 0);
  const akce = Math.round(base * k), sxp = Math.round(base * k);
  wallet.akce += akce; wallet.sxp += sxp; wallet.games++; saveWallet();
  return { akce, sxp };
}
/** Costume index for the character model: 100+ selects a shop outfit. */
export function myCostume(fallback: number): number {
  const i = OUTFITS.findIndex((o) => o.id === wallet.outfit);
  return i >= 0 && owns('outfit:' + wallet.outfit) ? 100 + i : fallback;
}
export function myTomb(): number { const i = TOMBS.findIndex((t) => t.id === wallet.tomb); return i >= 0 && owns('tomb:' + wallet.tomb) ? i : 0; }
export function myTitle(): string { const t = TITLES.find((x) => x.id === wallet.title); return t && t.id !== 'none' && owns('title:' + t.id) ? t.name : ''; }
export const titleName = (id: string) => { const t = TITLES.find((x) => x.id === id); return t && t.id !== 'none' ? t.name : ''; };
