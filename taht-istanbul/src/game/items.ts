import * as THREE from 'three';
import { CELL, GRAVITY, Mat } from '../core/constants';
import { clamp } from '../core/rng';
import { audio } from '../audio/audio';
import { makeFx } from './fx';
import type { Fighter } from './fighter';
import type { Game } from './game';
import type { Projectile } from './projectiles';
import { useCocoon, useDecoy, useClone, useGuards, iceStorm, antiGravity, babaCar, bailiff, swapPlaces, makePortals, tidalWave, neighbourhoodKing, darkDimension, giantFoot, timeFracture, ghostFamily, skyIsland, infinitePortal, doomClock, lastOrder } from './extraItems';

export type ItemCat = 'move' | 'defense' | 'fantastic' | 'mafia' | 'strategy' | 'legend';
export type UseMode = 'aimPower' | 'aim' | 'melee' | 'target' | 'instant' | 'toggle';
export interface UseParams { angle: number; power: number; tx: number; ty: number }

export interface ItemDef {
  no: number; key: string; name: string; cat: ItemCat; desc: string;
  ammo: number;            // per family per match (Infinity = unlimited)
  action: boolean;         // consumes the turn's main action
  mode: UseMode;
  implemented: boolean;
  /** For aimPower items: launch speed at full power, wind & gravity factors (trajectory preview + bots). */
  ballistic?: { speed: number; windK: number; gravK: number; r: number; bounce?: number; fuse?: number; dmg: number; blast: number };
  range?: number;
  use?: (g: Game, f: Fighter, p: UseParams) => boolean | void;
}

export const CAT_NAMES: Record<ItemCat, string> = {
  move: 'Hareket', defense: 'Savunma', fantastic: 'Fantastik Saldırı', mafia: 'Mafya', strategy: 'Strateji', legend: 'Efsanevi',
};

const aimVec = (f: Fighter, angle: number): [number, number] => [Math.cos(angle) * f.facing, Math.sin(angle)];

function launch(g: Game, f: Fighter, kind: string, p: UseParams, b: NonNullable<ItemDef['ballistic']>, extra: Partial<Projectile> = {}): Projectile {
  const [dx, dy] = aimVec(f, p.angle);
  const sp = b.speed * clamp(p.power, 0.08, 1);
  const pr: Projectile = {
    kind, x: f.x + dx * 0.9, y: f.y + 1.0 + dy * 0.9, vx: dx * sp, vy: dy * sp, r: b.r, owner: f, age: 0,
    fuse: b.fuse ?? -1, bounce: b.bounce ?? 0, windK: b.windK, gravK: b.gravK, hitFighters: !b.bounce, obj: makeFx(kind), dead: false,
    onExplode: (q) => g.explode(q.x, q.y, b.blast, b.dmg, f),
    ...extra,
  };
  g.addProjectile(pr);
  return pr;
}

export const ITEMS: ItemDef[] = [
  // ------------------------------------------------------------------ MOVEMENT
  { no: 1, key: 'jetpack', name: 'Jetpack', cat: 'move', desc: 'Basılı tut: yüksel. Yön ver, yakıtı idareli kullan. Ana aksiyonu harcamaz.', ammo: Infinity, action: false, mode: 'toggle', implemented: true,
    use: (g, f) => { f.jetOn = !f.jetOn; if (f.jetOn) { f.chute = false; f.rope = null; if (f.state === 'rope' || f.state === 'climb' || f.state === 'hang') f.state = 'normal'; } audio.play('ui'); return true; } },
  { no: 2, key: 'chute', name: 'Paraşüt', cat: 'move', desc: 'Havada açılır, rüzgârla süzülürsün. Yerdeyken kurulur ve düşerken kendiliğinden açılır.', ammo: 3, action: false, mode: 'instant', implemented: true,
    use: (g, f) => { if (!f.onGround) { f.chute = true; f.jetOn = false; } else f.chuteArmed = true; audio.play('flip'); return true; } },
  { no: 3, key: 'hook', name: 'Kanca', cat: 'move', desc: 'Nişan al ve fırlat. Tutunduğunda sallan (←/→), ipi kısalt/uzat (↑/↓), zıplayarak bırak.', ammo: 5, action: false, mode: 'aim', implemented: true, range: 24,
    use: (g, f, p) => {
      const [dx, dy] = aimVec(f, p.angle);
      const ox = f.x, oy = f.y + 1.2;
      const d = g.terrain.raycast(ox, oy, dx, dy, 24, CELL * 0.5);
      audio.play('hook');
      if (d < 0) { g.toast('Kanca tutunamadı'); return true; }
      f.rope = { ax: ox + dx * d, ay: oy + dy * d, len: Math.max(1.5, d * 0.92) };
      f.state = 'rope'; f.jetOn = false; f.chute = false; f.stateT = 0;
      g.particles.sparks(f.rope.ax, f.rope.ay, 8, { speed: 5 });
      return true;
    } },
  { no: 4, key: 'teleport', name: 'Işınlanma', cat: 'move', desc: 'Haritada boş bir noktaya dokun ve ışınlan. Ana aksiyonu harcar.', ammo: 2, action: true, mode: 'target', implemented: true,
    use: (g, f, p) => {
      if (g.terrain.boxSolid(p.tx - 0.35, p.ty, p.tx + 0.35, p.ty + 1.6) || p.ty < g.waterLevel + 0.5) { g.toast('Oraya ışınlanamazsın'); return false; }
      g.particles.sparks(f.x, f.y + 0.8, 30, { color: [1.5, 0.6, 3], speed: 6 });
      f.x = p.tx; f.y = p.ty; f.vx = f.vy = 0; f.state = 'normal'; f.rope = null; f.ride = null;
      g.particles.sparks(f.x, f.y + 0.8, 30, { color: [1.5, 0.6, 3], speed: 6 });
      audio.play('teleport');
      return true;
    } },
  { no: 5, key: 'hoverboard', name: 'Uçan Kaykay', cat: 'move', desc: '5 saniye alçak uçuş: joystick ile yön ver, yukarı/aşağı ile yüksel-alçal. Aksiyonu harcamaz.', ammo: 2, action: false, mode: 'instant', implemented: true,
    use: (g, f) => { f.hover = 5; f.jetOn = false; f.chute = false; f.rope = null; if (f.state !== 'normal') f.state = 'normal'; f.vy = Math.max(f.vy, 3); audio.play('boing', 0.7, 1.4); return true; } },
  { no: 6, key: 'boots', name: 'Süper Zıplama Botları', cat: 'move', desc: 'Bu tur zıplamaların çok daha yüksek olur.', ammo: 2, action: false, mode: 'instant', implemented: true,
    use: (g, f) => { f.superJump = true; audio.play('boing'); g.particles.sparks(f.x, f.y, 14, { color: [0.4, 2.5, 1], speed: 4 }); return true; } },
  { no: 7, key: 'gloves', name: 'Tırmanma Eldiveni', cat: 'move', desc: 'Bu tur duvarlara yapışıp tırmanırsın: duvara doğru it + yukarı.', ammo: 2, action: false, mode: 'instant', implemented: true,
    use: (g, f) => { f.gloves = true; audio.play('build', 0.4, 1.6); g.particles.sparks(f.x, f.y + 0.6, 10, { color: [2.5, 1.6, 0.4], speed: 3 }); return true; } },
  { no: 8, key: 'gravbelt', name: 'Yer Çekimi Kemeri', cat: 'move', desc: 'Bu tur yer çekimi %60 azalır: uzun ve yüksek zıplarsın.', ammo: 2, action: false, mode: 'instant', implemented: true,
    use: (g, f) => { f.gravLow = true; f.fallProtect = true; audio.play('boing', 0.6, 0.7); g.particles.glow(f.x, f.y + 0.6, 1.6, [1.4, 0.6, 2.6], 0.5); return true; } },
  { no: 9, key: 'pad', name: 'Zıplama Platformu', cat: 'move', desc: 'Yakındaki bir zemine zıplama platformu kur (en fazla 8 birim).', ammo: 2, action: false, mode: 'target', implemented: true, range: 8,
    use: (g, f, p) => {
      if (Math.hypot(p.tx - f.x, p.ty - f.y) > 8.5) { g.toast('Çok uzak'); return false; }
      const gy = g.terrain.groundBelow(p.tx, p.ty + 0.5, 6);
      if (!isFinite(gy)) { g.toast('Zemin bulunamadı'); return false; }
      g.addPad(p.tx, gy);
      return true;
    } },
  { no: 10, key: 'umbrella', name: 'Uçan Şemsiye', cat: 'move', desc: 'Havada açılır: paraşütten yavaş süzülür, rüzgârda uzağa gider ve yön verilebilir.', ammo: 2, action: false, mode: 'instant', implemented: true,
    use: (g, f) => { if (f.onGround) { f.vy = 9; f.onGround = false; } f.chute = true; f.umbrella = true; f.jetOn = false; f.rope = null; audio.play('flip'); return true; } },
  // ------------------------------------------------------------------ DEFENSE
  { no: 11, key: 'shield', name: 'Enerji Kalkanı', cat: 'defense', desc: 'Bir sonraki turuna kadar hasarın %70\'ini emer ve savrulmayı azaltır.', ammo: 2, action: true, mode: 'instant', implemented: true,
    use: (g, f) => { f.shield = 1; audio.play('shield'); g.particles.sparks(f.x, f.y + 0.8, 20, { color: [0.4, 1.8, 2.5], speed: 4 }); return true; } },
  { no: 12, key: 'reflect', name: 'Yansıtıcı Kalkan', cat: 'defense', desc: 'Bir sonraki turuna kadar sana çarpan ilk mermiyi geri yollar.', ammo: 1, action: true, mode: 'instant', implemented: true,
    use: (g, f) => { f.reflect = 1; audio.play('shield', 1, 1.3); g.particles.sparks(f.x, f.y + 0.8, 20, { color: [3, 2.2, 0.5], speed: 4 }); return true; } },
  { no: 13, key: 'dome', name: 'Takım Koruma Kubbesi', cat: 'defense', desc: 'Bütün ailene bir sonraki turuna kadar kalkan (%70 daha az hasar).', ammo: 1, action: true, mode: 'instant', implemented: true,
    use: (g, f) => { for (const o of g.teams[f.team].fighters) if (o.alive) { o.shield = Math.max(o.shield, 1); g.particles.sparks(o.x, o.y + 0.8, 16, { color: [0.4, 1.8, 2.5], speed: 4 }); } audio.play('shield'); return true; } },
  { no: 14, key: 'invis', name: 'Görünmezlik', cat: 'defense', desc: 'İki tur boyunca botlar seni hedef alamaz. Aksiyonu harcamaz.', ammo: 1, action: false, mode: 'instant', implemented: true,
    use: (g, f) => { f.invisible = 2; audio.play('teleport', 0.6); g.particles.puff(f.x, f.y + 0.8, 10, { color: [0.4, 0.3, 0.6], size: 0.6 }); return true; } },
  { no: 15, key: 'cocoon', name: 'Buz Kozası', cat: 'defense', desc: 'Buzun içine kapanırsın: bir sonraki turuna kadar hiç hasar almazsın ama hareket edemezsin.', ammo: 1, action: true, mode: 'instant', implemented: true,
    use: (g, f) => { useCocoon(g, f); return true; } },
  { no: 16, key: 'wall', name: 'Geçici Duvar', cat: 'defense', desc: 'Dokunduğun yere 3 tur dayanan beton bir duvar ör. Aksiyonu harcamaz.', ammo: 2, action: false, mode: 'target', implemented: true, range: 14,
    use: (g, f, p) => {
      if (Math.hypot(p.tx - f.x, p.ty - f.y) > 14) { g.toast('Çok uzak'); return false; }
      for (const o of g.fighters) if (o.alive && Math.abs(o.x - p.tx) < 0.9 && o.y < p.ty + 3.2 && o.y + o.h > p.ty - 0.2) { g.toast('Birinin üstüne duvar örülmez'); return false; }
      g.addTempWall(p.tx - 0.5, p.ty, p.tx + 0.5, p.ty + 3.2);
      return true;
    } },
  { no: 17, key: 'aura', name: 'Hasar Emici Aura', cat: 'defense', desc: 'Bir sonraki turuna kadar gelen ilk 40 hasarı tamamen emer.', ammo: 1, action: true, mode: 'instant', implemented: true,
    use: (g, f) => { f.absorb = 40; audio.play('shield', 0.8, 0.7); g.particles.glow(f.x, f.y + 0.8, 2.2, [1.8, 0.5, 2.2], 0.5); return true; } },
  { no: 18, key: 'heal', name: 'Can Yenileme', cat: 'defense', desc: '+35 can (en fazla 100).', ammo: 1, action: true, mode: 'instant', implemented: true,
    use: (g, f) => { g.heal(f, 35); return true; } },
  { no: 19, key: 'fallguard', name: 'Düşme Koruması', cat: 'defense', desc: 'Bir sonraki turuna kadar düşme hasarı almazsın. Aksiyonu harcamaz.', ammo: 2, action: false, mode: 'instant', implemented: true,
    use: (g, f) => { f.fallProtect = true; audio.play('shield', 0.5); return true; } },
  { no: 20, key: 'decoy', name: 'Sahte Karakter', cat: 'defense', desc: 'Yanına seninle aynı görünen bir maket koyar; sen bir tur görünmez olursun. Botlar maketi hedefler.', ammo: 1, action: true, mode: 'instant', implemented: true,
    use: (g, f) => { useDecoy(g, f); return true; } },
  // ------------------------------------------------------------------ FANTASTIC ATTACKS
  { no: 21, key: 'blackhole', name: 'Kara Delik', cat: 'fantastic', desc: 'Fırlat: durduğu yerde kara delik açılır, karakterleri çeker ve araziyi yutar.', ammo: 1, action: true, mode: 'aimPower', implemented: true,
    ballistic: { speed: 22, windK: 0.6, gravK: 1, r: 0.35, dmg: 30, blast: 2.2, bounce: 0.3, fuse: 1.6 },
    use: (g, f, p) => {
      launch(g, f, 'blackhole', p, ITEM('blackhole').ballistic!, { onExplode: (q) => g.blackHole(q.x, q.y, f) });
      audio.play('energy', 1, 0.5); return true;
    } },
  { no: 22, key: 'glove', name: 'Dev Boks Eldiveni', cat: 'fantastic', desc: 'Yakın mesafe: yaylı eldiven rakibi uçurur.', ammo: 2, action: true, mode: 'melee', implemented: true, range: 2.2,
    use: (g, f, p) => { g.melee(f, p.angle, 2.2, 16, 22, 'glove'); return true; } },
  { no: 23, key: 'meteor', name: 'Meteor Yağmuru', cat: 'fantastic', desc: 'Hedefe gökten 5 meteor düşer. Rüzgârdan etkilenir.', ammo: 1, action: true, mode: 'target', implemented: true,
    use: (g, f, p) => { g.meteorShower(p.tx, f); return true; } },
  { no: 24, key: 'storm', name: 'Elektrik Fırtınası', cat: 'fantastic', desc: 'Hedef bölgeye 3 yıldırım düşer, yakındakilere zincirlenir.', ammo: 1, action: true, mode: 'target', implemented: true,
    use: (g, f, p) => { g.lightningStorm(p.tx, f); return true; } },
  { no: 25, key: 'icestorm', name: 'Buz Fırtınası', cat: 'fantastic', desc: 'Hedefe 6 buz sarkıtı yağar; düştükleri yerin zemini buza döner.', ammo: 1, action: true, mode: 'target', implemented: true,
    use: (g, f, p) => { iceStorm(g, p.tx, f); return true; } },
  { no: 26, key: 'magnet', name: 'Dev Mıknatıs', cat: 'fantastic', desc: 'Hedef noktaya 2.5 sn boyunca diğer herkesi çeker.', ammo: 1, action: true, mode: 'target', implemented: true,
    use: (g, f, p) => { g.magnet(p.tx, p.ty, f); return true; } },
  { no: 27, key: 'tornado', name: 'Hortum', cat: 'fantastic', desc: 'Baktığın yöne ilerleyen hortum, yoluna çıkanı havaya savurur.', ammo: 1, action: true, mode: 'instant', implemented: true,
    use: (g, f) => { g.tornado(f); return true; } },
  { no: 28, key: 'antigrav', name: 'Ters Yer Çekimi', cat: 'fantastic', desc: 'Rakipler 2 saniye boyunca göğe düşer… sonra geri iner.', ammo: 1, action: true, mode: 'instant', implemented: true,
    use: (g, f) => { antiGravity(g, f); return true; } },
  { no: 29, key: 'energy', name: 'Enerji Dalgası', cat: 'fantastic', desc: 'Temel saldırı. Nişan al, basılı tutarak güç topla. Rüzgârdan etkilenir.', ammo: Infinity, action: true, mode: 'aimPower', implemented: true,
    ballistic: { speed: 30, windK: 1, gravK: 1, r: 0.25, dmg: 45, blast: 2.5 },
    use: (g, f, p) => { launch(g, f, 'energy', p, ITEM('energy').ballistic!, { trail: 'energy' }); audio.play('energy'); return true; } },
  { no: 30, key: 'ball', name: 'Dev Lastik Top', cat: 'fantastic', desc: 'Seker seker gider, 3.5 saniye sonra patlar.', ammo: 3, action: true, mode: 'aimPower', implemented: true,
    ballistic: { speed: 24, windK: 0.25, gravK: 1, r: 0.42, dmg: 50, blast: 2.8, bounce: 0.62, fuse: 3.5 },
    use: (g, f, p) => { launch(g, f, 'ball', p, ITEM('ball').ballistic!, { spin: 6 }); audio.play('shoot'); return true; } },
  // ------------------------------------------------------------------ MAFIA
  { no: 31, key: 'slap', name: 'Baba\'nın Tokadı', cat: 'mafia', desc: 'Efsanevi tokat: yakındaki rakibi binanın öbür ucuna gönderir.', ammo: 3, action: true, mode: 'melee', implemented: true, range: 1.8,
    use: (g, f, p) => { g.melee(f, p.angle * 0.4 + 0.25, 1.9, 25, 26, 'slap'); return true; } },
  { no: 32, key: 'minibus', name: 'Kara Minibüs', cat: 'mafia', desc: 'Önündeki engelleri tırmanarak ilerler. 6 sn sonra ya da tekrar basınca patlar.', ammo: 1, action: true, mode: 'instant', implemented: true,
    use: (g, f) => { g.minibus(f); return true; } },
  { no: 33, key: 'money', name: 'Para Yağmuru', cat: 'mafia', desc: 'Para çantası patlar ve etrafa patlayan deste deste para saçar.', ammo: 1, action: true, mode: 'aimPower', implemented: true,
    ballistic: { speed: 22, windK: 0.7, gravK: 1, r: 0.38, dmg: 20, blast: 1.7 },
    use: (g, f, p) => { launch(g, f, 'bag', p, ITEM('money').ballistic!, { onExplode: (q) => g.moneyRain(q.x, q.y, f), trail: 'cash' }); audio.play('shoot'); return true; } },
  { no: 34, key: 'guards', name: 'Korumalar', cat: 'mafia', desc: 'İki iri koruma yanında belirir; mermilerin ve botların önüne geçerler.', ammo: 1, action: true, mode: 'instant', implemented: true,
    use: (g, f) => useGuards(g, f) },
  { no: 35, key: 'gulls', name: 'Martı Ordusu', cat: 'mafia', desc: 'Üç martı hedefe dalış yapar. Simit kokusu alırlarsa durdurulamazlar.', ammo: 1, action: true, mode: 'target', implemented: true,
    use: (g, f, p) => { g.gulls(p.tx, p.ty, f); return true; } },
  { no: 36, key: 'tea', name: 'Çay Molası', cat: 'mafia', desc: 'Bütün aile çay içer: yaşayan herkes +15 can.', ammo: 1, action: true, mode: 'instant', implemented: true,
    use: (g, f) => { for (const o of g.fighters) if (o.alive && o.team === f.team) g.heal(o, 15); audio.play('tea'); return true; } },
  { no: 37, key: 'bailiff', name: 'İcra Memuru', cat: 'mafia', desc: 'Dokunduğun rakibin ailesinden 2 eşyaya el koyar, sana verir.', ammo: 1, action: true, mode: 'target', implemented: true,
    use: (g, f, p) => bailiff(g, f, p.tx, p.ty) },
  { no: 38, key: 'builder', name: 'Müteahhit', cat: 'mafia', desc: 'Hedefe bir gecede kaçak kat çıkar: beton döşeme + korkuluk duvarı.', ammo: 1, action: true, mode: 'target', implemented: true,
    use: (g, f, p) => {
      g.terrain.addRect(p.tx - 3, p.ty - 0.5, p.tx + 3, p.ty, Mat.Concrete, 0);
      g.terrain.addRect(p.tx - 3, p.ty, p.tx - 2.5, p.ty + 1.2, Mat.Concrete, 0);
      g.terrain.addRect(p.tx + 2.5, p.ty, p.tx + 3, p.ty + 1.2, Mat.Concrete, 0);
      g.particles.puff(p.tx, p.ty, 20, { size: 0.8, color: [0.7, 0.68, 0.62] }); audio.play('build'); g.unstickAll();
      return true;
    } },
  { no: 39, key: 'urban', name: 'Kentsel Dönüşüm', cat: 'mafia', desc: 'Hedefteki bölge 1 sn sonra yerle bir edilir. Büyük yıkım, az hasar.', ammo: 1, action: true, mode: 'target', implemented: true,
    use: (g, f, p) => { g.urbanRenewal(p.tx, p.ty, f); return true; } },
  { no: 40, key: 'babacar', name: 'Baba Arabası', cat: 'mafia', desc: 'Hızlı siyah makam arabası: yolundakileri biçer, 5 sn sonra ya da sıkışınca patlar.', ammo: 1, action: true, mode: 'instant', implemented: true,
    use: (g, f) => { babaCar(g, f); return true; } },
  // ------------------------------------------------------------------ STRATEGY
  { no: 41, key: 'timestop', name: 'Zaman Durdurma', cat: 'strategy', desc: 'Rakip ailelerin bir sonraki turu 12 saniye kısa olur. Aksiyonu harcamaz.', ammo: 1, action: false, mode: 'instant', implemented: true,
    use: (g, f) => { for (const t of g.teams) if (t.index !== f.team) t.penalty = 12; audio.play('freeze', 0.8, 0.6); g.toast('Rakiplerin saati 12 sn geri alındı'); return true; } },
  { no: 42, key: 'undo', name: 'Son Hamleyi Geri Alma', cat: 'strategy', desc: 'Ailenin son rakip turunda kaybettiği canı geri verir (ölenler dönmez). Aksiyonu harcamaz.', ammo: 1, action: false, mode: 'instant', implemented: true,
    use: (g, f) => { let n = 0; for (const o of g.teams[f.team].fighters) if (o.alive && o.hpPrev > o.hp) { const d = o.hpPrev - o.hp; g.heal(o, d); n += d; } if (!n) { g.toast('Geri alınacak hasar yok'); return false; } return true; } },
  { no: 43, key: 'swap', name: 'Yer Değiştirme', cat: 'strategy', desc: 'Dokunduğun karakterle yer değiştirirsin (dost ya da rakip).', ammo: 2, action: true, mode: 'target', implemented: true,
    use: (g, f, p) => swapPlaces(g, f, p.tx, p.ty) },
  { no: 44, key: 'clone', name: 'Klon Oluşturma', cat: 'strategy', desc: 'Yanında 45 canlı bir klonun belirir; yok edilirse patlar.', ammo: 1, action: true, mode: 'instant', implemented: true,
    use: (g, f) => useClone(g, f) },
  { no: 45, key: 'double', name: 'Çift Hamle', cat: 'strategy', desc: 'Bu tur iki aksiyon yapabilirsin. Aksiyonu harcamaz.', ammo: 1, action: false, mode: 'instant', implemented: true,
    use: (g) => { if (g.actionUsed) { g.toast('Aksiyonunu zaten kullandın'); return false; } g.doubleArmed = true; audio.play('turn', 0.6, 1.3); g.toast('Çift hamle hazır'); return true; } },
  { no: 46, key: 'portal', name: 'Portal Oluşturma', cat: 'strategy', desc: 'Yanına ve dokunduğun yere 3 tur açık kalan bir portal çifti açar. Karakterler ve mermiler geçer.', ammo: 1, action: true, mode: 'target', implemented: true,
    use: (g, f, p) => makePortals(g, f, p.tx, p.ty) },
  { no: 47, key: 'wind', name: 'Rüzgâr Değiştirme', cat: 'strategy', desc: 'Rüzgârın yönünü tersine çevirir ve güçlendirir. Aksiyonu harcamaz.', ammo: 1, action: false, mode: 'instant', implemented: true,
    use: (g) => { g.setWind(-g.wind * 1.3 || 6); audio.play('tornado', 0.4); return true; } },
  { no: 48, key: 'freeze', name: 'Zemini Dondurma', cat: 'strategy', desc: 'Hedef bölgedeki zemini buza çevirir: herkes kayar.', ammo: 1, action: true, mode: 'target', implemented: true,
    use: (g, f, p) => { g.terrain.convertCircle(p.tx, p.ty, 4, Mat.Ice); g.particles.sparks(p.tx, p.ty, 40, { color: [1.5, 2.5, 3], speed: 6 }); audio.play('freeze'); return true; } },
  { no: 49, key: 'bridge', name: 'Köprü Oluşturma', cat: 'strategy', desc: 'Nişan aldığın yöne 8 birimlik ahşap köprü kurar. Aksiyonu harcamaz.', ammo: 2, action: false, mode: 'aim', implemented: true, range: 8,
    use: (g, f, p) => {
      const [dx, dy] = aimVec(f, p.angle);
      const x0 = f.x + dx * 0.8, y0 = f.y - 0.15;
      g.terrain.addLine(x0, y0, x0 + dx * 8, y0 + dy * 8, 0.5, Mat.Wood);
      audio.play('build'); g.unstickAll();
      return true;
    } },
  { no: 50, key: 'copy', name: 'Yetenek Kopyalama', cat: 'strategy', desc: 'Bir rakibin en son kullandığı eşyadan sana 1 tane verir. Aksiyonu harcamaz.', ammo: 1, action: false, mode: 'instant', implemented: true,
    use: (g, f) => {
      const keys = g.teams.filter((t) => t.index !== f.team && t.lastItem).map((t) => t.lastItem!);
      if (!keys.length) { g.toast('Rakipler henüz eşya kullanmadı'); return false; }
      const k = keys[0]; const team = g.teams[f.team];
      team.ammo.set(k, (isFinite(team.ammo.get(k) ?? 0) ? (team.ammo.get(k) ?? 0) : 0) + 1);
      g.toast(`Kopyalandı: ${ITEM(k).name}`); audio.play('pickup'); return true;
    } },
  // ------------------------------------------------------------------ LEGENDARY
  { no: 51, key: 'legend51', name: 'Boğaz\'ın Gazabı', cat: 'legend', desc: 'Efsanevi (kasalardan çıkar): dev dalga haritayı süpürür, rakipleri savurur, su bir an yükselir.', ammo: 0, action: true, mode: 'instant', implemented: true, use: (g, f) => { tidalWave(g, f); return true; } },
  { no: 52, key: 'legend52', name: 'Mahallenin Kralı', cat: 'legend', desc: 'Efsanevi: bütün ailen +30 can ve kalkan kazanır.', ammo: 0, action: true, mode: 'instant', implemented: true, use: (g, f) => { neighbourhoodKing(g, f); return true; } },
  { no: 53, key: 'legend53', name: 'Karanlık Boyut', cat: 'legend', desc: 'Efsanevi: hedefin 10 birim çevresindeki rakipler rastgele yerlere savrulur ve hasar alır.', ammo: 0, action: true, mode: 'target', implemented: true, use: (g, f, p) => darkDimension(g, f, p.tx, p.ty) },
  { no: 54, key: 'legend54', name: 'Dev Mafya Babası', cat: 'legend', desc: 'Efsanevi: gökten dev bir ayakkabı iner, her şeyi ezer.', ammo: 0, action: true, mode: 'target', implemented: true, use: (g, f, p) => { giantFoot(g, f, p.tx); return true; } },
  { no: 55, key: 'legend55', name: 'Zaman Kırılması', cat: 'legend', desc: 'Efsanevi: bütün rakipler bir sonraki turlarını kaybeder.', ammo: 0, action: true, mode: 'instant', implemented: true, use: (g, f) => { timeFracture(g, f); return true; } },
  { no: 56, key: 'legend56', name: 'Hayalet Aile', cat: 'legend', desc: 'Efsanevi: ailen 2 tur yarı hasar alır, botlar göremez.', ammo: 0, action: true, mode: 'instant', implemented: true, use: (g, f) => { ghostFamily(g, f); return true; } },
  { no: 57, key: 'legend57', name: 'Gökyüzü Adası', cat: 'legend', desc: 'Efsanevi: dokunduğun yere havada bir ada kurulur ve üstüne ışınlanırsın.', ammo: 0, action: true, mode: 'target', implemented: true, use: (g, f, p) => skyIsland(g, f, p.tx, p.ty) },
  { no: 58, key: 'legend58', name: 'Sonsuz Portal', cat: 'legend', desc: 'Efsanevi: dokunduğun rakip gökyüzüne fırlatılır ve 30 hasar alır.', ammo: 0, action: true, mode: 'target', implemented: true, use: (g, f, p) => infinitePortal(g, f, p.tx, p.ty) },
  { no: 59, key: 'legend59', name: 'Kıyamet Saati', cat: 'legend', desc: 'Efsanevi: ani ölüm hemen başlar (su yükselir); ailen +20 can alır.', ammo: 0, action: true, mode: 'instant', implemented: true, use: (g, f) => { doomClock(g, f); return true; } },
  { no: 60, key: 'legend60', name: 'Son Emir', cat: 'legend', desc: 'Efsanevi: ailenin yaşayan herkesi en yakın rakibe aynı anda ateş eder.', ammo: 0, action: true, mode: 'instant', implemented: true, use: (g, f) => lastOrder(g, f) },
];

export const ITEM = (key: string) => ITEMS.find((i) => i.key === key)!;
export const PLAYABLE_ITEMS = ITEMS.filter((i) => i.implemented);

/** Ballistic simulation shared by trajectory preview and bots. */
export function simulateShot(g: Game, x: number, y: number, vx: number, vy: number, b: NonNullable<ItemDef['ballistic']>, wind: number, maxT = 4, step = 1 / 60, owner?: Fighter | null, out?: number[]): { x: number; y: number; t: number; hit: 'terrain' | 'fighter' | 'water' | 'out' | 'time'; fighter?: Fighter } {
  let t = 0;
  const G = GRAVITY * g.gravityMul;
  let bounces = 0;
  while (t < maxT) {
    vy -= G * b.gravK * step; vx += wind * b.windK * step;
    const nx = x + vx * step, ny = y + vy * step;
    if (g.terrain.circleSolid(nx, ny, b.r)) {
      if (b.bounce && bounces < 6) {
        const [nnx, nny] = g.terrain.normalAt(nx, ny);
        const d = vx * nnx + vy * nny;
        if (d < 0) { vx -= (1 + b.bounce) * d * nnx; vy -= (1 + b.bounce) * d * nny; vx *= 0.92; }
        bounces++;
        if (out) out.push(x, y);
      } else return { x: nx, y: ny, t, hit: 'terrain' };
    } else { x = nx; y = ny; }
    if (!b.bounce) for (const f of g.fighters) {
      if (!f.alive || (f === owner && t < 0.35)) continue;
      if (Math.abs(f.x - x) < 0.45 + b.r && y > f.y - b.r && y < f.y + f.h + b.r) return { x, y, t, hit: 'fighter', fighter: f };
    }
    if (y < g.waterLevel) return { x, y, t, hit: 'water' };
    if (y < -5 || x < -40 || x > 340) return { x, y, t, hit: 'out' };
    if (out && Math.round(t / step) % 3 === 0) out.push(x, y);
    t += step;
    if (b.fuse && t >= b.fuse) return { x, y, t, hit: 'time' };
  }
  return { x, y, t, hit: 'time' };
}

export function tmpVec() { return new THREE.Vector3(); }
