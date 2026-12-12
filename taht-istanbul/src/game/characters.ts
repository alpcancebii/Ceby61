/** The 12 original characters of TAHT İSTANBUL. Each has its own proportions, face, outfit, gait and lines. */
export type Hair = 'none' | 'slick' | 'bald' | 'bob' | 'spiky' | 'short' | 'hood' | 'sides' | 'pony' | 'long' | 'curly';
export type Hat = 'none' | 'fedora' | 'flatcap' | 'cap' | 'capBack';
export type Victory = 'laugh' | 'fingerGuns' | 'flex' | 'hairFlip' | 'spin' | 'rubHands' | 'dance' | 'vanish' | 'tesbih' | 'money' | 'wave' | 'thumbs';
export type Defeat = 'cry' | 'facepalm' | 'kneel' | 'collapse' | 'tantrum';

export interface CharDef {
  id: string; name: string; title: string;
  // proportions
  head: number; bodyW: number; bodyH: number; belly: number; leg: number; arm: number; shoulder: number;
  skin: string; hair: Hair; hairColor: string; hat: Hat; hatColor?: string;
  mustache?: 'thick' | 'thin' | 'white' | 'none'; beard?: 'stubble' | 'full' | 'none';
  brows: number; // thickness
  eyes: 'normal' | 'squint' | 'glow' | 'big';
  glasses?: 'dark' | 'color' | 'gold' | 'none';
  female?: boolean; lips?: string;
  costumes: { jacket: string; shirt: string; pants: string; tie?: string; stripes?: boolean; shoes: string; accent: string; track?: boolean; hoodie?: boolean; vest?: boolean; leather?: boolean }[];
  acc: ('chain' | 'cigar' | 'earpiece' | 'earrings' | 'goldTooth' | 'tesbih' | 'watch' | 'rings' | 'gloves')[];
  gait: { speed: number; bounce: number; swing: number; sway: number; lean: number; jitter: number };
  victory: Victory; defeat: Defeat; voice: number;
  lines: { start: string[]; hit: string[]; kill: string[]; water: string[]; win: string[]; lose: string[]; friendly: string[] };
}

const L = (o: Partial<CharDef['lines']>): CharDef['lines'] => ({
  start: ['Mahalle bizim kardeşim!'], hit: ['Ahh!'], kill: ['Bu iş burada bitmez!'], water: ['Dayı, su geliyor!'],
  win: ['Yanlış mahalleye geldiniz!'], lose: ['Ben sana güvenmiştim!'], friendly: ['Ulan bizimkini düşürdün!'], ...o,
});

export const CHARACTERS: CharDef[] = [
  {
    id: 'riza', name: 'Baba Rıza', title: 'Ailenin Babası',
    head: 0.46, bodyW: 0.42, bodyH: 0.5, belly: 0.36, leg: 0.36, arm: 0.42, shoulder: 0.4,
    skin: '#e0a882', hair: 'sides', hairColor: '#3a3030', hat: 'fedora', hatColor: '#1c1c24', mustache: 'thick', beard: 'none', brows: 1.4, eyes: 'normal',
    costumes: [
      { jacket: '#1d2233', shirt: '#f2efe8', pants: '#1d2233', tie: '#8a1a22', stripes: true, shoes: '#111', accent: '#d4a83a' },
      { jacket: '#3a1a1e', shirt: '#111', pants: '#2a1416', tie: '#d4a83a', stripes: true, shoes: '#2a1a10', accent: '#d4a83a' },
    ],
    acc: ['chain', 'cigar', 'rings'], gait: { speed: 0.85, bounce: 0.6, swing: 0.6, sway: 0.12, lean: -0.08, jitter: 0 },
    victory: 'laugh', defeat: 'facepalm', voice: 0.7,
    lines: L({ start: ['Sen benim kim olduğumu biliyor musun?', 'Çocuklar, iş başına!'], kill: ['Saygısızlığın bedeli bu!'], win: ['Taht benim, şehir benim!'], lose: ['Bu iş burada bitmez!'] }),
  },
  {
    id: 'cemal', name: 'Jilet Cemal', title: 'Karizma Abidesi',
    head: 0.42, bodyW: 0.32, bodyH: 0.5, belly: 0, leg: 0.48, arm: 0.44, shoulder: 0.36,
    skin: '#d9a07a', hair: 'slick', hairColor: '#101014', hat: 'none', mustache: 'none', beard: 'stubble', brows: 1.1, eyes: 'normal', glasses: 'none',
    costumes: [
      { jacket: '#151518', shirt: '#7a1a20', pants: '#22252c', shoes: '#0a0a0a', accent: '#c0c0c0', leather: true },
      { jacket: '#5a3420', shirt: '#eee', pants: '#1a1a1a', shoes: '#3a2010', accent: '#d4a83a', leather: true },
    ],
    acc: ['chain', 'rings'], gait: { speed: 1.05, bounce: 0.4, swing: 0.9, sway: 0.18, lean: 0.05, jitter: 0 },
    victory: 'fingerGuns', defeat: 'kneel', voice: 1.0,
    lines: L({ start: ['Saçım bozulmasın yeter.', 'Jilet gibi keserim!'], kill: ['Karizmayı çizdirmem.'], win: ['Stil sonsuzdur, kardeşim.'] }),
  },
  {
    id: 'vedat', name: 'Ayı Vedat', title: 'Koruma',
    head: 0.4, bodyW: 0.55, bodyH: 0.58, belly: 0.1, leg: 0.4, arm: 0.52, shoulder: 0.58,
    skin: '#c98d6a', hair: 'bald', hairColor: '#222', hat: 'none', mustache: 'none', beard: 'full', brows: 1.8, eyes: 'normal', glasses: 'dark',
    costumes: [
      { jacket: '#101012', shirt: '#fff', pants: '#101012', tie: '#101012', shoes: '#000', accent: '#888' },
      { jacket: '#2a2f38', shirt: '#000', pants: '#2a2f38', tie: '#c0392b', shoes: '#000', accent: '#888' },
    ],
    acc: ['earpiece'], gait: { speed: 0.8, bounce: 0.9, swing: 0.5, sway: 0.2, lean: 0.12, jitter: 0 },
    victory: 'flex', defeat: 'collapse', voice: 0.55,
    lines: L({ start: ['Patron emretti.', 'Ezerim!'], kill: ['Sıradaki!'], win: ['Kimse geçemez.'] }),
  },
  {
    id: 'asya', name: 'Kraliçe Asya', title: 'Soğukkanlı Lider', female: true, lips: '#b0102a',
    head: 0.42, bodyW: 0.3, bodyH: 0.5, belly: 0, leg: 0.5, arm: 0.42, shoulder: 0.33,
    skin: '#f0c4a4', hair: 'bob', hairColor: '#2a0e10', hat: 'none', mustache: 'none', beard: 'none', brows: 0.8, eyes: 'big',
    costumes: [
      { jacket: '#b3121f', shirt: '#111', pants: '#b3121f', shoes: '#111', accent: '#e0b84a' },
      { jacket: '#f2f2f2', shirt: '#b3121f', pants: '#f2f2f2', shoes: '#b3121f', accent: '#e0b84a' },
    ],
    acc: ['earrings', 'rings'], gait: { speed: 1.0, bounce: 0.3, swing: 0.6, sway: 0.3, lean: 0, jitter: 0 },
    victory: 'hairFlip', defeat: 'tantrum', voice: 1.5,
    lines: L({ start: ['Taht benimdir.', 'Bekletmeyi sevmem.'], kill: ['Elveda tatlım.'], win: ['Kraliçe her zaman kazanır.'], friendly: ['Kimin tarafındasın sen?'] }),
  },
  {
    id: 'sahin', name: 'Deli Şahin', title: 'Kontrolsüz Güç',
    head: 0.44, bodyW: 0.33, bodyH: 0.48, belly: 0, leg: 0.44, arm: 0.45, shoulder: 0.36,
    skin: '#e3a985', hair: 'spiky', hairColor: '#3a2416', hat: 'none', mustache: 'thin', beard: 'stubble', brows: 1.6, eyes: 'big',
    costumes: [
      { jacket: '#c46a1a', shirt: '#f0e6c8', pants: '#3a3a42', shoes: '#5a3a1a', accent: '#d4a83a' },
      { jacket: '#2a6a3a', shirt: '#111', pants: '#2a2a2a', shoes: '#111', accent: '#c0392b' },
    ],
    acc: ['chain'], gait: { speed: 1.15, bounce: 1.0, swing: 1.2, sway: 0.1, lean: 0.15, jitter: 1 },
    victory: 'spin', defeat: 'tantrum', voice: 1.25,
    lines: L({ start: ['Kim lan o?!', 'Deli derler bana!'], kill: ['HAHAHA! Sıradaki!'], win: ['Delilik kazandı!'], lose: ['Bu oyun hileli!'] }),
  },
  {
    id: 'sefa', name: 'Çakal Sefa', title: 'Kurnaz Tilki',
    head: 0.4, bodyW: 0.26, bodyH: 0.54, belly: 0, leg: 0.52, arm: 0.46, shoulder: 0.3,
    skin: '#d6a47c', hair: 'short', hairColor: '#2a2018', hat: 'flatcap', hatColor: '#5a4a3a', mustache: 'thin', beard: 'none', brows: 0.9, eyes: 'squint',
    costumes: [
      { jacket: '#6a4a2a', shirt: '#e8dcc0', pants: '#3a3028', shoes: '#2a1a10', accent: '#e0b84a' },
      { jacket: '#3a3a52', shirt: '#c0392b', pants: '#2a2a3a', shoes: '#111', accent: '#e0b84a' },
    ],
    acc: ['goldTooth', 'rings'], gait: { speed: 1.05, bounce: 0.3, swing: 0.5, sway: 0.25, lean: 0.2, jitter: 0 },
    victory: 'rubHands', defeat: 'kneel', voice: 1.15,
    lines: L({ start: ['Hehe, plan hazır.', 'Arkandan dolaşırım.'], kill: ['Çakal hiç uyumaz!'], win: ['Akıl her zaman kazanır.'] }),
  },
  {
    id: 'bilo', name: 'Keko Bilo', title: 'Mahallenin Neşesi',
    head: 0.45, bodyW: 0.34, bodyH: 0.46, belly: 0.08, leg: 0.42, arm: 0.42, shoulder: 0.35,
    skin: '#e6b08a', hair: 'short', hairColor: '#111', hat: 'capBack', hatColor: '#e0e0e0', mustache: 'thin', beard: 'none', brows: 1.0, eyes: 'normal', glasses: 'color',
    costumes: [
      { jacket: '#1fb5b0', shirt: '#fff', pants: '#1fb5b0', shoes: '#fff', accent: '#fff', track: true },
      { jacket: '#8a1ab0', shirt: '#ffe03a', pants: '#8a1ab0', shoes: '#ffe03a', accent: '#ffe03a', track: true },
    ],
    acc: ['chain'], gait: { speed: 1.1, bounce: 1.3, swing: 1.1, sway: 0.35, lean: -0.05, jitter: 0 },
    victory: 'dance', defeat: 'cry', voice: 1.3,
    lines: L({ start: ['Naber kanka!', 'Bu iş bende moruk!'], kill: ['Oha! Gitti!'], win: ['Mahalle bizim kardeşim!'], lose: ['Kanka niye böyle oldu?'] }),
  },
  {
    id: 'hayalet', name: 'Hayalet', title: 'Gölgelerin Adamı',
    head: 0.42, bodyW: 0.3, bodyH: 0.52, belly: 0, leg: 0.48, arm: 0.44, shoulder: 0.33,
    skin: '#b08870', hair: 'hood', hairColor: '#0c0c10', hat: 'none', mustache: 'none', beard: 'none', brows: 1, eyes: 'glow',
    costumes: [
      { jacket: '#121218', shirt: '#121218', pants: '#18181e', shoes: '#0a0a0a', accent: '#40e0ff', hoodie: true },
      { jacket: '#2a1240', shirt: '#2a1240', pants: '#18101e', shoes: '#0a0a0a', accent: '#ff40a0', hoodie: true },
    ],
    acc: ['gloves'], gait: { speed: 1.0, bounce: 0.1, swing: 0.3, sway: 0.05, lean: 0.1, jitter: 0 },
    victory: 'vanish', defeat: 'collapse', voice: 0.85,
    lines: L({ start: ['...', 'Beni göremezsin.'], kill: ['Sessizce.'], win: ['Gölgeler kazandı.'], hit: ['Hıh.'] }),
  },
  {
    id: 'kemal', name: 'Dayı Kemal', title: 'Mahalle Büyüğü',
    head: 0.44, bodyW: 0.36, bodyH: 0.48, belly: 0.2, leg: 0.38, arm: 0.42, shoulder: 0.36,
    skin: '#d8a888', hair: 'sides', hairColor: '#e8e8e8', hat: 'none', mustache: 'white', beard: 'none', brows: 1.5, eyes: 'squint',
    costumes: [
      { jacket: '#4a4a40', shirt: '#e8e0d0', pants: '#3a3a34', shoes: '#2a1a10', accent: '#8a6a3a', vest: true },
      { jacket: '#3a2a1a', shirt: '#fff', pants: '#2a2a2a', shoes: '#111', accent: '#8a6a3a', vest: true },
    ],
    acc: ['tesbih'], gait: { speed: 0.8, bounce: 0.3, swing: 0.3, sway: 0.15, lean: 0.12, jitter: 0 },
    victory: 'tesbih', defeat: 'facepalm', voice: 0.75,
    lines: L({ start: ['Çayı koy, geliyorum!', 'Gençler, sakin olun.'], kill: ['Büyüğe saygı!'], win: ['Mahallenin büyüğü belli.'], water: ['Evlat, su geliyor!'] }),
  },
  {
    id: 'baron', name: 'Baron', title: 'Para Babası',
    head: 0.43, bodyW: 0.38, bodyH: 0.5, belly: 0.18, leg: 0.42, arm: 0.43, shoulder: 0.38,
    skin: '#e4b090', hair: 'slick', hairColor: '#c8c0b0', hat: 'none', mustache: 'thin', beard: 'none', brows: 1.0, eyes: 'normal', glasses: 'gold',
    costumes: [
      { jacket: '#f4f2ec', shirt: '#1a1a1a', pants: '#f4f2ec', tie: '#d4a83a', shoes: '#f4f2ec', accent: '#e0b84a' },
      { jacket: '#d4a83a', shirt: '#111', pants: '#111', tie: '#111', shoes: '#111', accent: '#fff' },
    ],
    acc: ['watch', 'rings', 'chain'], gait: { speed: 0.9, bounce: 0.4, swing: 0.4, sway: 0.2, lean: -0.12, jitter: 0 },
    victory: 'money', defeat: 'cry', voice: 0.9,
    lines: L({ start: ['Para her kapıyı açar.', 'Fiyatını söyle.'], kill: ['Bahşişini aldın.'], win: ['Şehir satılıktı, ben aldım.'] }),
  },
  {
    id: 'zumrut', name: 'Zümrüt', title: 'Yeşil Tehlike', female: true, lips: '#a0204a',
    head: 0.42, bodyW: 0.3, bodyH: 0.5, belly: 0, leg: 0.5, arm: 0.42, shoulder: 0.33,
    skin: '#e8b898', hair: 'pony', hairColor: '#4a2a14', hat: 'none', mustache: 'none', beard: 'none', brows: 0.8, eyes: 'big',
    costumes: [
      { jacket: '#127a4a', shirt: '#0a2a1a', pants: '#0e5a38', shoes: '#0a2a1a', accent: '#40e090' },
      { jacket: '#0a2a1a', shirt: '#40e090', pants: '#0a2a1a', shoes: '#40e090', accent: '#d4a83a' },
    ],
    acc: ['earrings', 'watch'], gait: { speed: 1.05, bounce: 0.4, swing: 0.7, sway: 0.25, lean: 0.05, jitter: 0 },
    victory: 'hairFlip', defeat: 'kneel', voice: 1.4,
    lines: L({ start: ['Hazırım.', 'Yeşil ışık yandı.'], kill: ['Zümrüt parlar, sen sönersin.'], win: ['Kazanmak yakışıyor bana.'] }),
  },
  {
    id: 'ali', name: 'Turbo Ali', title: 'Modifiye Kralı',
    head: 0.44, bodyW: 0.33, bodyH: 0.47, belly: 0, leg: 0.45, arm: 0.44, shoulder: 0.36,
    skin: '#dca07a', hair: 'short', hairColor: '#1a1a1a', hat: 'cap', hatColor: '#c0392b', mustache: 'none', beard: 'stubble', brows: 1.1, eyes: 'big',
    costumes: [
      { jacket: '#c0182a', shirt: '#111', pants: '#1a1a1a', shoes: '#fff', accent: '#ffe03a' },
      { jacket: '#1a3aaa', shirt: '#fff', pants: '#1a1a1a', shoes: '#fff', accent: '#ffe03a' },
    ],
    acc: ['gloves', 'watch'], gait: { speed: 1.25, bounce: 0.8, swing: 1.0, sway: 0.1, lean: 0.2, jitter: 0 },
    victory: 'thumbs', defeat: 'tantrum', voice: 1.2,
    lines: L({ start: ['Gaza basıyorum!', 'Vınnn!'], kill: ['Sollayıp geçtim!'], win: ['Turbo devrede!'] }),
  },
];

export const charById = (id: string) => CHARACTERS.find((c) => c.id === id) || CHARACTERS[0];

export interface FamilyDef { name: string; color: string; colorHex: number; emblem: string }
export const FAMILIES: FamilyDef[] = [
  { name: 'Turkuaz Aile', color: '#2fd0c8', colorHex: 0x2fd0c8, emblem: 'T' },
  { name: 'Bordo Aile', color: '#e0304a', colorHex: 0xe0304a, emblem: 'B' },
  { name: 'Altın Aile', color: '#f0c040', colorHex: 0xf0c040, emblem: 'A' },
  { name: 'Mor Aile', color: '#a070ff', colorHex: 0xa070ff, emblem: 'M' },
];
