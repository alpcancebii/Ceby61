import { CHARACTERS, charById, FAMILIES } from '../game/characters';
import { ITEMS, CAT_NAMES, ItemCat } from '../game/items';
import { itemIcon, UI_SVG } from './icons';
import { settings, saveSettings, QUALITY_NAMES, Quality } from '../core/settings';
import { audio } from '../audio/audio';
import { MatchConfig, DEFAULT_CONFIG, TeamConfig, RULES, RuleId } from '../game/game';
import { mapPicker, pickMap } from './mapPicker';
import type { OnlineView } from './online';
import { myCostume, myTomb, myTitle, wallet, saveWallet, OUTFITS, TOMBS, TITLES, PASS, SEASON, owns, buy, claimTier, passTier, itemName } from '../game/cosmetics';

const passClaimable = () => PASS.some((_, i) => i < passTier() && !wallet.claimed.includes(i));
const el = (tag: string, cls = '', html = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };

export interface MenuCallbacks {
  start(cfg: MatchConfig): void;
  charChanged(id: string, costume: number): void;
  applySettings(): void;
  online(view: OnlineView): void;
  onlineName(): string | null;
  inRoom(): boolean;
}

function playerId(): string {
  let id = localStorage.getItem('taht-player-id');
  if (!id) { id = 'TI-' + Math.random().toString(36).slice(2, 6).toUpperCase() + '-' + Math.floor(1000 + Math.random() * 9000); localStorage.setItem('taht-player-id', id); }
  return id;
}

/** Main menu DOM: premium layout, working sub-screens, clearly marked future features. */
export class Menu {
  readonly root = el('div', '');
  private screen: HTMLElement | null = null;
  constructor(private cb: MenuCallbacks) {
    this.root.id = 'menu';
    this.build();
  }
  show() { this.root.classList.remove('hidden'); }
  hide() { this.root.classList.add('hidden'); this.closeScreen(); }
  /** Rebuild (e.g. after signing in online). */
  refresh() { this.build(); }

  private btn(label: string, cls: string, fn?: () => void, badge?: string) {
    const b = el('button', 'btn ui ' + cls, label);
    if (badge) { b.append(el('span', 'badge', badge)); }
    if (fn) b.addEventListener('click', () => { audio.unlock(); audio.play('ui'); fn(); });
    else { b.classList.add('disabled'); b.setAttribute('aria-disabled', 'true'); b.title = 'Bu özellik henüz geliştirilmedi'; }
    return b;
  }

  private build() {
    const r = this.root;
    r.innerHTML = '';
    r.append(el('div', 'logo', `<h1 class="goldtext">TAHT<br>İSTANBUL</h1><p>AİLE SAVAŞLARI</p>`));
    const prof = el('div', 'profile panel ui');
    const on = this.cb.onlineName();
    prof.innerHTML = `<div><div style="font-weight:900">${on ?? (settings.username || 'Misafir')}</div><div style="font-size:10px;opacity:.7">${myTitle() ? `<span style="color:#ffd76a">${myTitle()}</span> · ` : ''}${on ? 'Online hesap · LAST SOUL ile ortak' : 'ID: ' + playerId()}</div><div class="akce">◈ ${wallet.akce} Akçe</div></div>`;
    const acc = this.btn(on ? 'Hesap' : 'Giriş', 'turq', () => this.cb.online('account'));
    acc.style.padding = '6px 10px'; acc.style.fontSize = '11px';
    prof.append(acc);
    const edit = this.btn('Ad', 'bordo', () => {
      const body = el('div');
      const inp = document.createElement('input');
      inp.maxLength = 16; inp.value = settings.username || ''; inp.placeholder = '3-16 karakter';
      inp.style.cssText = 'width:100%;font-size:16px;padding:10px 12px;border-radius:10px;border:2px solid #e8c060;background:#0c0a24;color:#fff';
      body.append(el('p', '', 'Kullanıcı adın (3-16 karakter):'), inp);
      const ok = this.btn('Kaydet', 'primary', () => {
        const n = inp.value.trim();
        if (n.length < 3) { inp.style.borderColor = '#e0304a'; return; }
        settings.username = n.slice(0, 16); saveSettings(); this.closeScreen(); this.build();
      });
      this.openScreen('Profil', body, [ok]);
      setTimeout(() => inp.focus(), 50);
    });
    edit.style.padding = '6px 10px'; edit.style.fontSize = '11px';
    prof.append(edit);
    r.append(prof);
    const mb = el('div', 'mainbtns');
    mb.append(
      this.btn('▶  Hemen Oyna', 'primary', () => this.quickPlay()),
      this.btn('Arkadaşlarla Oyna (Aynı Cihaz)', '', () => this.setupScreen('local')),
      this.btn('Botlara Karşı / Özel Maç', 'turq', () => this.setupScreen('bot')),
    );
    const sub = el('div', 'subgrid');
    sub.append(
      this.btn(this.cb.inRoom() ? 'Odama Dön' : 'Oda Kur', 'online', () => this.cb.online('create'), 'Online'), this.btn('Odaya Katıl', 'online', () => this.cb.online('join'), 'Online'),
      this.btn('Karakterler', '', () => this.charScreen()), this.btn('Ekipmanlar', '', () => this.itemScreen()),
      this.btn('Antrenman', '', () => this.training()), this.btn('Ayarlar', '', () => this.settingsScreen()),
      this.btn('Ailem', 'online', () => this.cb.online('clan'), 'Online'), this.btn('Bölge Savaşları', 'online', () => this.cb.online('districts'), 'Online'),
      this.btn('Mağaza', '', () => this.shopScreen()), this.btn('Sezon Bileti', '', () => this.passScreen(), passClaimable() ? '!' : undefined),
      this.btn('Liderlik Tablosu', '', () => this.cb.online('leaderboard'), 'Online'), this.btn('Nasıl Oynanır', '', () => this.helpScreen()),
    );
    mb.append(sub);
    r.append(mb);
    // character card
    const cc = el('div', 'charcard panel ui');
    const d = charById(settings.selectedChar);
    cc.innerHTML = `<h3 class="goldtext">${d.name}</h3><p>${d.title} — “${d.lines.start[0]}”</p>`;
    const row = el('div', 'row');
    const idx = CHARACTERS.findIndex((c) => c.id === d.id);
    const go = (k: number) => { settings.selectedChar = CHARACTERS[(idx + k + CHARACTERS.length) % CHARACTERS.length].id; saveSettings(); this.cb.charChanged(settings.selectedChar, settings.costume); this.build(); };
    row.append(this.btn('◀', '', () => go(-1)), this.btn(wallet.outfit && owns('outfit:' + wallet.outfit) ? OUTFITS.find((o) => o.id === wallet.outfit)!.name : 'Kostüm ' + (settings.costume + 1), 'bordo', () => this.cycleCostume()), this.btn('▶', '', () => go(1)));
    cc.append(row);
    r.append(cc);
  }

  private closeScreen() { this.screen?.remove(); this.screen = null; }
  /** Kostüm 1 → Kostüm 2 → owned shop outfits → Kostüm 1. */
  private cycleCostume() {
    const seq: [number, string][] = [[0, ''], [1, ''], ...OUTFITS.filter((o) => owns('outfit:' + o.id)).map((o) => [0, o.id] as [number, string])];
    const cur = seq.findIndex(([c, o]) => (wallet.outfit && owns('outfit:' + wallet.outfit) ? o === wallet.outfit : !o && c === settings.costume));
    const [c, o] = seq[(cur + 1) % seq.length];
    settings.costume = c; wallet.outfit = o; saveSettings(); saveWallet();
    this.cb.charChanged(settings.selectedChar, settings.costume); this.build();
  }

  shopScreen(tab: 'outfit' | 'tomb' | 'title' = 'outfit') {
    const body = el('div', 'shop');
    body.append(el('div', 'shophead', `<b class="goldtext">◈ ${wallet.akce} Akçe</b><small>Akçe sadece maç oynayarak kazanılır (bot maçı yarım, online tam). Gerçek parayla satış yok; her şey kozmetik ve bu cihazda saklanır.</small>`));
    const tabs = el('div', 'seg');
    for (const [k, lab] of [['outfit', 'Kıyafet'], ['tomb', 'Mezar Taşı'], ['title', 'Unvan']] as const) { const b = el('button', tab === k ? 'on' : '', lab); b.onclick = () => this.shopScreen(k); tabs.append(b); }
    body.append(tabs);
    const grid = el('div', 'shopgrid');
    const msg = el('div', 'netmsg');
    const list: { id: string; name: string; price: number; pass?: boolean }[] = tab === 'outfit' ? OUTFITS : tab === 'tomb' ? TOMBS : TITLES.filter((t) => t.id !== 'none');
    const equipped = (id: string) => (tab === 'outfit' ? wallet.outfit === id : tab === 'tomb' ? wallet.tomb === id : wallet.title === id);
    for (const it of list) {
      const key = `${tab}:${it.id}`;
      const card = el('div', 'shopcard' + (equipped(it.id) && owns(key) ? ' on' : ''));
      let sw = '';
      if (tab === 'outfit') { const c = (it as typeof OUTFITS[number]).c; sw = `<div class="sw">${['jacket', 'pants', 'shirt', 'accent'].map((k) => `<i style="background:${c[k] ?? '#444'}"></i>`).join('')}</div>`; }
      if (tab === 'tomb') { const c = (it as typeof TOMBS[number]).color; sw = `<div class="sw"><i style="background:rgb(${c.map((v) => Math.min(255, Math.round(v * 138))).join(',')});width:28px;border-radius:8px 8px 2px 2px"></i></div>`; }
      card.innerHTML = `${sw}<b>${it.name}</b><small>${it.pass ? 'Sezon Bileti ödülü' : it.price ? `◈ ${it.price}` : 'Ücretsiz'}</small>`;
      let act: HTMLElement;
      if (owns(key)) act = this.btn(equipped(it.id) ? (tab === 'title' ? 'Takılı' : 'Kuşanıldı') : (tab === 'title' ? 'Tak' : 'Kuşan'), equipped(it.id) ? 'mini' : 'mini primary', () => {
        if (tab === 'outfit') wallet.outfit = equipped(it.id) ? '' : it.id; else if (tab === 'tomb') wallet.tomb = it.id; else wallet.title = equipped(it.id) ? 'none' : it.id;
        saveWallet(); this.cb.charChanged(settings.selectedChar, settings.costume); this.build(); this.shopScreen(tab);
      });
      else if (it.pass) act = this.btn('Bilette', 'mini', () => this.passScreen());
      else act = this.btn('Satın Al', 'mini turq', () => { const e = buy(key); if (e) { msg.textContent = e; msg.className = 'netmsg bad'; } else { audio.play('pickup'); this.build(); this.shopScreen(tab); } });
      card.append(act); grid.append(card);
    }
    body.append(grid, msg);
    this.openScreen('Mağaza', body);
  }

  passScreen() {
    const body = el('div', 'shop');
    const tier = passTier(), into = wallet.sxp % SEASON.perTier;
    body.append(el('div', 'shophead', `<b class="goldtext">${SEASON.name}</b><small>Kademe ${tier}/${PASS.length} · ${tier >= PASS.length ? 'tamamlandı' : `sonraki kademeye ${SEASON.perTier - into} Sezon XP`}. Bütün kademeler ücretsiz — ücretli bilet yok. Sezon XP maç oynayarak kazanılır.</small><div class="pbar"><i style="width:${tier >= PASS.length ? 100 : into}%"></i></div>`));
    const grid = el('div', 'passgrid');
    PASS.forEach((r, i) => {
      const open = i < tier, got = wallet.claimed.includes(i);
      const c = el('div', 'tier' + (open ? ' open' : '') + (got ? ' got' : ''), `<span>${i + 1}</span><b>${'akce' in r ? `◈ ${r.akce} Akçe` : itemName(r.item)}</b>`);
      if (open && !got) c.append(this.btn('Al', 'mini primary', () => { claimTier(i); audio.play('pickup'); this.build(); this.passScreen(); }));
      else c.append(el('small', '', got ? '✓ alındı' : 'kilitli'));
      grid.append(c);
    });
    body.append(grid);
    this.openScreen('Sezon Bileti', body);
  }

  private openScreen(title: string, body: HTMLElement, footer: HTMLElement[] = []) {
    this.closeScreen();
    const s = el('div', 'screen');
    const p = el('div', 'panel');
    p.append(el('h2', 'goldtext', title));
    const sc = el('div', 'scroll'); sc.append(body); p.append(sc);
    const f = el('div', 'footer'); f.append(...footer, this.btn('Kapat', 'bordo', () => this.closeScreen())); p.append(f);
    s.append(p);
    s.addEventListener('pointerdown', (e) => { if (e.target === s) this.closeScreen(); });
    document.body.append(s);
    this.screen = s;
  }

  private randomChars(n: number, exclude: string[] = []) {
    const pool = CHARACTERS.map((c) => c.id).filter((id) => !exclude.includes(id));
    const out: string[] = [];
    while (out.length < n && pool.length) out.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
    return out;
  }

  private quickPlay() {
    const mine = [settings.selectedChar, ...this.randomChars(2, [settings.selectedChar])];
    const theirs = this.randomChars(3, mine);
    this.cb.start({ ...DEFAULT_CONFIG, ...this.devTimes(), map: pickMap('random'), mode: 'bot', teams: [{ charIds: mine, bot: false, difficulty: 1, costume: myCostume(settings.costume), tomb: myTomb() }, { charIds: theirs, bot: true, difficulty: 1 }] });
  }
  private training() {
    const mine = [settings.selectedChar, ...this.randomChars(2, [settings.selectedChar])];
    this.cb.start({ ...DEFAULT_CONFIG, ...this.devTimes(), map: pickMap('random'), unlimitedJet: true, mode: 'training', teams: [{ charIds: mine, bot: false, difficulty: 1, costume: myCostume(settings.costume), tomb: myTomb() }, { charIds: this.randomChars(3, mine), bot: true, difficulty: 0 }] });
  }
  private devTimes(): Partial<MatchConfig> { return settings.devMode ? { matchTime: 60, waterTime: 60 } : {}; }

  private setupScreen(mode: 'local' | 'bot') {
    const st = {
      n: 2,
      teams: [0, 1, 2, 3].map((i) => ({ bot: mode === 'bot' ? i > 0 : false, diff: 1, chars: [] as string[] })),
      map: 'random', rules: 'classic' as RuleId, turn: 30, match: settings.devMode ? 1 : 10, water: settings.devMode ? 1 : 5, hp: 100, grav: 1, wind: true, items: true, jet: false,
    };
    const used = new Set<string>();
    st.teams.forEach((t, i) => { t.chars = i === 0 ? [settings.selectedChar, ...this.randomChars(2, [settings.selectedChar, ...used])] : this.randomChars(3, [...used]); t.chars.forEach((c) => used.add(c)); });
    const body = el('div');
    const render = () => {
      body.innerHTML = '';
      const top = el('div', 'opt');
      top.append(el('b', '', 'Aile sayısı'));
      const seg = el('div', 'seg');
      for (const n of [2, 3, 4]) { const b = el('button', n === st.n ? 'on' : '', String(n)); b.onclick = () => { st.n = n; render(); }; seg.append(b); }
      top.append(seg); body.append(top);
      const grid = el('div', 'setup'); grid.style.marginTop = '10px';
      for (let i = 0; i < st.n; i++) {
        const t = st.teams[i], fam = FAMILIES[i];
        const box = el('div', 'fam'); box.style.borderColor = fam.color;
        const h = el('h4', '', `<span style="color:${fam.color}">${fam.name}</span>`);
        const s2 = el('div', 'seg');
        for (const [lab, v] of [['Oyuncu', false], ['Bot', true]] as const) { const b = el('button', t.bot === v ? 'on' : '', lab); b.onclick = () => { t.bot = v; render(); }; s2.append(b); }
        h.append(s2); box.append(h);
        if (t.bot) {
          const s3 = el('div', 'seg');
          ['Kolay', 'Normal', 'Zor', 'Efsanevi'].forEach((lab, k) => { const b = el('button', t.diff === k ? 'on' : '', lab); b.onclick = () => { t.diff = k; render(); }; s3.append(b); });
          box.append(s3);
        }
        const chips = el('div', 'chips');
        for (const c of CHARACTERS) {
          const on = t.chars.includes(c.id);
          const ch = el('div', 'chip' + (on ? ' on' : ''), c.name);
          ch.onclick = () => {
            if (on) { if (t.chars.length > 1) t.chars = t.chars.filter((x) => x !== c.id); }
            else { if (t.chars.length >= 3) t.chars.shift(); t.chars.push(c.id); }
            render();
          };
          chips.append(ch);
        }
        box.append(el('div', '', `<small style="opacity:.7">Karakterler (${t.chars.length}/3)</small>`), chips);
        grid.append(box);
      }
      body.append(grid);
      const opts = el('div', 'opts');
      const sel = (label: string, values: [string, number][], get: () => number, set: (v: number) => void) => {
        const o = el('div', 'opt'); o.append(el('span', '', label));
        const s = el('div', 'seg');
        for (const [lab, v] of values) { const b = el('button', get() === v ? 'on' : '', lab); b.onclick = () => { set(v); render(); }; s.append(b); }
        o.append(s); return o;
      };
      const tog = (label: string, get: () => boolean, set: (v: boolean) => void) => sel(label, [['Açık', 1], ['Kapalı', 0]], () => (get() ? 1 : 0), (v) => set(!!v));
      opts.append(
        sel('Hamle süresi', [['15', 15], ['30', 30], ['45', 45], ['60', 60]], () => st.turn, (v) => (st.turn = v)),
        sel('Maç süresi (dk)', [['1', 1], ['5', 5], ['10', 10], ['15', 15]], () => st.match, (v) => (st.match = v)),
        sel('Su yükselme (dk)', [['1', 1], ['3', 3], ['5', 5]], () => st.water, (v) => (st.water = v)),
        sel('Başlangıç canı', [['50', 50], ['100', 100], ['150', 150], ['200', 200]], () => st.hp, (v) => (st.hp = v)),
        sel('Yer çekimi', [['Az', 0.65], ['Normal', 1], ['Ağır', 1.35]], () => st.grav, (v) => (st.grav = v)),
        tog('Rüzgâr', () => st.wind, (v) => (st.wind = v)),
        tog('Ekipmanlar', () => st.items, (v) => (st.items = v)),
        tog('Sınırsız jetpack', () => st.jet, (v) => (st.jet = v)),
      );
      body.append(mapPicker(() => st.map, (v) => { st.map = v; render(); }));
      const rs = el('div', 'opt'); rs.append(el('span', '', 'Mod'));
      const rseg = el('div', 'seg');
      for (const r of RULES) { const b = el('button', st.rules === r.id ? 'on' : '', r.name); b.title = r.desc; b.onclick = () => { st.rules = r.id; render(); }; rseg.append(b); }
      rs.append(rseg);
      body.append(rs, el('div', '', `<small style="opacity:.7">${RULES.find((r) => r.id === st.rules)!.desc}</small>`), opts);
    };
    render();
    this.openScreen(mode === 'local' ? 'Aynı Cihazda Maç' : 'Özel Maç', body, [this.btn('Başlat', 'primary', () => {
      const teams: TeamConfig[] = st.teams.slice(0, st.n).map((t, i) => ({ charIds: t.chars, bot: t.bot, difficulty: t.diff, costume: i === 0 ? myCostume(settings.costume) : i % 2, tomb: i === 0 ? myTomb() : 0 }));
      if (!teams.some((t) => !t.bot)) teams[0].bot = false;
      this.closeScreen();
      this.cb.start({ ...DEFAULT_CONFIG, mode: mode === 'local' ? 'local' : 'bot', teams, map: pickMap(st.map), rules: st.rules, turnTime: st.turn, matchTime: st.match * 60, waterTime: st.water * 60, hp: st.hp, gravity: st.grav, wind: st.wind, items: st.items, unlimitedJet: st.jet });
    })]);
  }

  private charScreen() {
    const body = el('div', 'gallery');
    for (const c of CHARACTERS) {
      const g = el('div', 'gcard' + (c.id === settings.selectedChar ? ' on' : ''), `<b>${c.name}</b><small>${c.title}</small><div style="font-size:10px;margin-top:4px;opacity:.85;font-style:italic">“${c.lines.start[0]}”</div>`);
      g.onclick = () => { settings.selectedChar = c.id; saveSettings(); this.cb.charChanged(c.id, settings.costume); this.build(); this.charScreen(); };
      body.append(g);
    }
    this.openScreen('Karakterler', body);
  }

  private itemScreen() {
    const body = el('div');
    const cats: ItemCat[] = ['move', 'defense', 'fantastic', 'mafia', 'strategy', 'legend'];
    const impl = ITEMS.filter((i) => i.implemented).length;
    body.append(el('p', '', `<small>${impl} / 60 ekipman oynanabilir durumda. Gri olanlar sonraki aşamada eklenecek.</small>`));
    for (const c of cats) {
      body.append(el('h3', 'goldtext', CAT_NAMES[c]));
      const grid = el('div', 'grid'); grid.style.overflow = 'visible';
      for (const it of ITEMS.filter((i) => i.cat === c)) {
        const card = el('div', 'card' + (it.implemented ? '' : ' off'));
        const img = document.createElement('img'); img.src = itemIcon(it.key, 104);
        const t = el('div'); t.append(el('div', 't', `${String(it.no).padStart(2, '0')}. ${it.name}`), el('div', 'd', it.implemented ? it.desc : 'Henüz geliştirilmedi.'));
        card.append(img, t, el('div', 'q', it.implemented ? (isFinite(it.ammo) ? '×' + it.ammo : '∞') : ''));
        grid.append(card);
      }
      body.append(grid);
    }
    this.openScreen('Ekipmanlar', body);
  }

  settingsScreen(onClose?: () => void) {
    const body = el('div', 'opts');
    const row = (label: string, ctrl: HTMLElement) => { const o = el('div', 'opt'); o.append(el('span', '', label), ctrl); body.append(o); };
    const seg = (vals: [string, number][], get: () => number, set: (v: number) => void) => {
      const s = el('div', 'seg');
      const draw = () => { s.innerHTML = ''; for (const [l, v] of vals) { const b = el('button', get() === v ? 'on' : '', l); b.onclick = () => { set(v); saveSettings(); this.cb.applySettings(); draw(); }; s.append(b); } };
      draw(); return s;
    };
    const slider = (get: () => number, set: (v: number) => void) => {
      const w = el('div', 'vol'); const i = document.createElement('input'); const lab = el('b', '', '');
      i.type = 'range'; i.min = '0'; i.max = '1'; i.step = '0.05'; i.value = String(get());
      const show = () => { lab.textContent = `%${Math.round(+i.value * 100)}`; };
      i.oninput = () => { set(+i.value); saveSettings(); audio.applyVolumes(); show(); };
      show(); w.append(i, lab); return w;
    };
    row('Grafik kalitesi', seg(QUALITY_NAMES.map((n, i) => [n, i] as [string, number]), () => settings.quality, (v) => (settings.quality = v as Quality)));
    row('FPS hedefi', seg([['30', 30], ['60', 60]], () => settings.fps, (v) => (settings.fps = v as 30 | 60)));
    row('Dinamik çözünürlük', seg([['Açık', 1], ['Kapalı', 0]], () => (settings.dynamicRes ? 1 : 0), (v) => (settings.dynamicRes = !!v)));
    row('Kamera sarsıntısı', seg([['Açık', 1], ['Kapalı', 0]], () => (settings.shake ? 1 : 0), (v) => (settings.shake = !!v)));
    // music from the player's own device (kept in this browser, plays every visit)
    const musicPick = (key: 'menu' | 'match') => {
      const w = el('div', 'pick');
      const input = document.createElement('input'); input.type = 'file'; input.accept = 'audio/*,.mp3,.m4a,.aac,.wav,.ogg'; input.style.display = 'none';
      const name = el('small', '', '');
      const choose = this.btn('Dosya seç', '', () => input.click());
      const reset = this.btn('Varsayılan', 'bordo', async () => { await audio.resetCustomTrack(key); draw(); });
      const draw = () => {
        const inf = audio.trackInfo(key);
        name.textContent = inf.custom ? inf.custom : 'Oyunun müziği';
        reset.style.display = inf.custom ? '' : 'none';
      };
      input.onchange = async () => {
        const f = input.files && input.files[0]; if (!f) return;
        name.textContent = 'Yükleniyor…';
        const ok = await audio.setCustomTrack(key, f);
        if (!ok) name.textContent = 'Bu dosya çalınamadı';
        else draw();
        input.value = '';
      };
      draw(); w.append(name, choose, reset, input); return w;
    };
    row('Menü müziği', musicPick('menu'));
    row('Maç müziği', musicPick('match'));
    row('Arka plan müziği', slider(() => settings.music, (v) => (settings.music = v)));
    row('Saat sesi', slider(() => settings.clock, (v) => (settings.clock = v)));
    row('Kalp atışı', slider(() => settings.heart, (v) => (settings.heart = v)));
    row('Karakter konuşmaları', slider(() => settings.voiceVol, (v) => (settings.voiceVol = v)));
    row('Oyun efektleri', slider(() => settings.sfx, (v) => (settings.sfx = v)));
    row('Karakter sesleri (cihaz TTS)', seg([['Açık', 1], ['Kapalı', 0]], () => (settings.voices ? 1 : 0), (v) => (settings.voices = !!v)));
    row('Geliştirici modu', seg([['Açık', 1], ['Kapalı', 0]], () => (settings.devMode ? 1 : 0), (v) => (settings.devMode = !!v)));
    const note = el('p', '', '<small style="opacity:.75">Geliştirici modu: Hemen Oyna maç süresini 1 dk, su yükselmesini 1 dk yapar; duraklatma menüsüne test düğmeleri ekler. Grafik kalitesi değişikliği bir sonraki maçta tam uygulanır.</small>');
    body.append(note);
    this.openScreen('Ayarlar', body);
    if (onClose) { const s = this.screen!; const obs = new MutationObserver(() => { if (!document.body.contains(s)) { obs.disconnect(); onClose(); } }); obs.observe(document.body, { childList: true }); }
  }

  private helpScreen() {
    const body = el('div', 'keys');
    body.innerHTML = `
      <p><b style="border:0">Amaç:</b> Ailenin son hayatta kalan üyeleri olmak. Her tur 30 sn; bir ana aksiyon yaptıktan sonra 3 sn kaçış süren var. 10. dakikada BOĞAZ TAŞAR: su 5 dakika boyunca yükselir.</p>
      <p><b>A</b><b>D</b> / <b>←</b><b>→</b> yürü · <b>Shift</b> koş · <b>Enter</b> zıpla (havadayken tekrar: yüksek zıplama, koşarken: öne takla) · <b>Backspace</b> geri takla · <b>S</b> eğil / koşarken kay</p>
      <p><b>W</b><b>S</b> nişan veya merdiven · <b>Space</b> basılı tut: güç topla, bırak: ateş · Fareyle karakterin yanından sürükle: nişan</p>
      <p><b>J</b> jetpack (basılı tut: yüksel) · <b>G</b> paraşüt · <b>H</b> kanca · <b>B</b> çanta · <b>1-9</b> hızlı ekipman · <b>T</b> turu bitir</p>
      <p>Fare tekerleği / iki parmak: zoom · Boş alanı sürükle: kamera · <b>M</b> tüm harita · <b>C</b> karaktere dön · <b>P</b> duraklat</p>
      <p>Hedefli ekipmanlarda (meteor, ışınlanma…) haritaya dokun/sağ tıkla, sonra aksiyona bas.</p>`;
    this.openScreen('Nasıl Oynanır', body);
  }
}
export { UI_SVG };
