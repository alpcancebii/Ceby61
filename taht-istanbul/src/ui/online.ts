import { sb, rt, SbError } from '../net/supa';
import { NetChannel, RealtimeChannel } from '../net/channel';
import type { MatchPlan, Seat } from '../net/sync';
import { CHARACTERS, FAMILIES, charById } from '../game/characters';
import { DEFAULT_CONFIG, TeamConfig, RULES, RuleId } from '../game/game';
import { MAPS } from '../world/maps';
import { mapPicker, mapName } from './mapPicker';
import { OUTFITS, TOMBS, wallet, owns, titleName } from '../game/cosmetics';

/** Equipped cosmetics travel with the member's character list, so everyone sees them. */
function cosmeticTokens(): string[] {
  const t: string[] = [];
  if (wallet.outfit && owns('outfit:' + wallet.outfit)) t.push('outfit_' + wallet.outfit);
  if (wallet.tomb !== 'classic' && owns('tomb:' + wallet.tomb)) t.push('tomb_' + wallet.tomb);
  if (wallet.title !== 'none' && owns('title:' + wallet.title)) t.push('title_' + wallet.title);
  return t;
}
import { RNG } from '../core/rng';
import { settings } from '../core/settings';
import { audio } from '../audio/audio';

const el = (tag: string, cls = '', html = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };
const esc = (s: unknown) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));

export type OnlineView = 'create' | 'join' | 'browse' | 'leaderboard' | 'account' | 'clan' | 'districts';
export interface RoomMember { id: string; username: string; code: string; ready: boolean; family: number; chars: string; joined_at: string; stale: boolean }
export interface Room {
  id: string; code: string; name: string; leader_id: string; max_players: number; map: string; rules?: RuleId; turn_time: number; team_size: number;
  visibility: 'public' | 'private' | 'friends'; status: 'lobby' | 'playing' | 'closed'; seed: number; match_no: number; members: RoomMember[];
}
interface ChatMsg { id?: number; user_id: string; kind: string; body: string; u: string }

export interface OnlineHost {
  /** Start an online match; isHost = this device runs the simulation. */
  startNet(plan: MatchPlan, ch: NetChannel, uid: string): void;
  inMatch(): boolean;
  onProfile(): void;
}

const QUICK = ['Selam!', 'İyi oyunlar', 'Hazır mısınız?', 'Bekle biraz', 'Harika atış!', 'Rövanş?'];

/** Everything online: account, rooms (code / public / friends), lobby with chat, start, results, leaderboard. */
export class Online {
  room: Room | null = null;
  private ch: RealtimeChannel | null = null;
  private hb: number | undefined;
  private chat: ChatMsg[] = [];
  private screen: HTMLElement | null = null;
  private lobbyEl: HTMLElement | null = null;
  private startedMatch = 0;
  private plan: MatchPlan | null = null;
  private askT = 0;
  private myChars = '';
  lastResultSent = 0;

  constructor(private host: OnlineHost) {
    sb.onAuth(() => this.host.onProfile());
    // restore the session / a room we were in (e.g. after a reload)
    if (sb.signedIn) sb.loadProfile().then(() => this.resume()).catch(() => { /* offline */ });
    const code = new URLSearchParams(location.search).get('oda');
    if (code) setTimeout(() => this.open('join', code), 300);
  }

  get me() { return sb.me; }
  get uid() { return sb.uid; }

  // ------------------------------------------------------------------ screens
  private close() { this.screen?.remove(); this.screen = null; }
  private btn(label: string, cls: string, fn: () => void) {
    const b = el('button', 'btn ui ' + cls, label);
    b.addEventListener('click', () => { audio.unlock(); audio.play('ui'); fn(); });
    return b;
  }
  private open_(title: string, body: HTMLElement, footer: HTMLElement[] = [], closable = true) {
    this.close();
    const s = el('div', 'screen online');
    const p = el('div', 'panel');
    p.append(el('h2', 'goldtext', title));
    const sc = el('div', 'scroll'); sc.append(body); p.append(sc);
    const f = el('div', 'footer'); f.append(...footer);
    if (closable) f.append(this.btn('Kapat', 'bordo', () => this.close()));
    p.append(f);
    s.append(p);
    document.body.append(s);
    this.screen = s;
    return p;
  }
  private msg(box: HTMLElement, text: string, ok = false) { box.textContent = text; box.className = 'netmsg ' + (ok ? 'ok' : 'bad'); }
  private input(ph: string, type = 'text', val = '') {
    const i = document.createElement('input'); i.type = type; i.placeholder = ph; i.value = val; i.className = 'netin';
    i.autocomplete = type === 'password' ? 'current-password' : type === 'email' ? 'email' : 'off';
    return i;
  }

  /** Entry point from the menu. */
  async open(view: OnlineView, code?: string) {
    if (this.room && (view === 'create' || view === 'join' || view === 'browse')) { this.showLobby(); return; }
    if (!sb.signedIn) return this.accountScreen(() => this.open(view, code));
    if (!this.me) {
      try { await sb.loadProfile(); } catch (e: any) { return this.errorScreen(e.message); }
      if (!this.me) return this.usernameScreen(() => this.open(view, code));
    }
    if (view === 'create') this.createScreen();
    else if (view === 'join') this.joinScreen(code);
    else if (view === 'browse') this.browseScreen();
    else if (view === 'leaderboard') this.leaderboardScreen();
    else if (view === 'clan') this.clanScreen();
    else if (view === 'districts') this.districtScreen();
    else this.accountScreen();
  }

  // ------------------------------------------------------------------ families (Ailem)
  private async clanScreen() {
    const body = el('div', 'netlist', '<p><small>Yükleniyor…</small></p>');
    this.open_('Ailem', body);
    let clan: any;
    try { clan = await sb.rpc<any>('taht_my_clan'); } catch (e: any) { body.innerHTML = `<p class="netmsg bad">${esc(e.message)}</p>`; return; }
    body.innerHTML = '';
    const box = el('div', 'netmsg');
    if (clan) {
      const lead = clan.leader_id === this.me?.id;
      body.append(el('div', 'clanhead', `<h3 class="goldtext">[${esc(clan.tag)}] ${esc(clan.name)}</h3><small>${esc(clan.motto || '—')}</small><div>Bu hafta <b>${clan.week_points}</b> bölge puanı · toplam ${clan.total_points} · ${clan.members.length}/20 üye · ${clan.open ? 'yeni üyeye açık' : 'kapalı'}</div>`));
      for (const m of clan.members) {
        const row = el('div', 'netrow', `<div><b>${m.leader ? '♛ ' : ''}@${esc(m.username)}</b><small>${m.leader ? 'Reis · ' : ''}${m.xp} XP</small></div>`);
        if (lead && !m.leader) row.append(this.btn('At', 'mini', async () => { try { await sb.rpc('taht_clan_kick', { p_user: m.id }); this.clanScreen(); } catch (e: any) { this.msg(box, e.message); } }));
        body.append(row);
      }
      body.append(box, el('p', '', '<small>Ailen, üyelerinin online maçlarında oynanan haritanın bölgesine puan kazanır. Bölge Savaşları’na bak.</small>'));
      const foot = [this.btn('Bölge Savaşları', 'primary', () => this.districtScreen())];
      if (lead) {
        foot.push(this.btn(clan.open ? 'Alımı Kapat' : 'Alımı Aç', '', async () => { try { await sb.rpc('taht_clan_update', { p: { open: !clan.open } }); this.clanScreen(); } catch (e: any) { this.msg(box, e.message); } }));
        foot.push(this.btn('Sloganı Değiştir', '', () => {
          const b2 = el('div', 'netform'); const inp = this.input('Slogan (en fazla 60)', 'text', clan.motto || ''); inp.maxLength = 60; const bx = el('div', 'netmsg'); b2.append(inp, bx);
          this.open_('Aile Sloganı', b2, [this.btn('Kaydet', 'primary', async () => { try { await sb.rpc('taht_clan_update', { p: { motto: inp.value } }); this.clanScreen(); } catch (e: any) { this.msg(bx, e.message); } })]);
        }));
      }
      foot.push(this.btn('Aileden Ayrıl', '', async () => {
        if (!confirm(lead && clan.members.length > 1 ? 'Ayrılırsan reislik en eski üyeye geçer. Emin misin?' : 'Aileden ayrılmak istediğine emin misin?')) return;
        try { await sb.rpc('taht_clan_leave'); this.clanScreen(); } catch (e: any) { this.msg(box, e.message); }
      }));
      this.open_('Ailem', body, foot);
      return;
    }
    // not in a family: browse + create
    const q = this.input('Aile ara (ad veya etiket)');
    const list = el('div', 'netlist');
    const load = async () => {
      list.innerHTML = '<p><small>Yükleniyor…</small></p>';
      try {
        const rows = await sb.rpc<any[]>('taht_clan_list', { p_q: q.value.trim() });
        list.innerHTML = rows.length ? '' : '<p><small>Aile bulunamadı. İlk aileyi sen kur!</small></p>';
        for (const r of rows) {
          const row = el('div', 'netrow', `<div><b>[${esc(r.tag)}] ${esc(r.name)}</b><small>${esc(r.motto || '')} · ${r.n}/20 üye · bu hafta ${r.week_points} puan${r.open ? '' : ' · kapalı'}</small></div>`);
          if (r.open && r.n < 20) row.append(this.btn('Katıl', 'mini primary', async () => { try { await sb.rpc('taht_clan_join', { p_clan: r.id }); this.clanScreen(); } catch (e: any) { this.msg(box, e.message); } }));
          list.append(row);
        }
      } catch (e: any) { list.innerHTML = `<p class="netmsg bad">${esc(e.message)}</p>`; }
    };
    let t: any; q.addEventListener('input', () => { clearTimeout(t); t = setTimeout(load, 350); });
    body.append(el('p', '', '<small>Henüz bir ailen yok. Bir aileye katıl ya da kendi aileni kur (en fazla 20 kişi).</small>'), q, list, box);
    load();
    this.open_('Ailem', body, [this.btn('Aile Kur', 'primary', () => {
      const f = el('div', 'netform');
      const n = this.input('Aile adı (3-20)'); n.maxLength = 20;
      const tg = this.input('Etiket (2-4 harf, ör. KRT)'); tg.maxLength = 4; tg.style.textTransform = 'uppercase';
      const mo = this.input('Slogan (isteğe bağlı)'); mo.maxLength = 60;
      const bx = el('div', 'netmsg'); f.append(n, tg, mo, bx);
      this.open_('Aile Kur', f, [this.btn('Kur', 'primary', async () => {
        try { await sb.rpc('taht_clan_create', { p_name: n.value, p_tag: tg.value, p_motto: mo.value }); this.clanScreen(); } catch (e: any) { this.msg(bx, e.message); }
      })]);
    })]);
  }

  // ------------------------------------------------------------------ district wars (Bölge Savaşları)
  private async districtScreen() {
    const body = el('div', '', '<p><small>Yükleniyor…</small></p>');
    this.open_('Bölge Savaşları', body);
    try {
      const [rows, clan] = await Promise.all([sb.rpc<any[]>('taht_districts'), sb.rpc<any>('taht_my_clan')]);
      body.innerHTML = '';
      body.append(el('p', '', `<small>12 harita = 12 bölge. Online maç bitince, oynanan haritanın bölgesine her ailenin üyeleri puan kazandırır: oynamak 1, her eleme 1, galibiyet +3. Puan için maçta en az iki farklı taraf olmalı. Haftanın birincisi bölgeyi <b>gelecek hafta</b> elinde tutar (her pazartesi yeni hafta).${clan ? ` Ailen: <b>[${esc(clan.tag)}] ${esc(clan.name)}</b>` : ' <b>Puan kazanmak için bir aileye katıl.</b>'}</small>`));
      const grid = el('div', 'distgrid');
      for (const d of rows) {
        const m = MAPS.find((x) => x.id === d.id);
        const c = el('div', 'dist', `<b>${esc(m?.name ?? d.id)}</b>
          <small>Bölge sahibi: ${d.owner ? `<span class="gold">[${esc(d.owner.tag)}] ${esc(d.owner.name)}</span>` : 'yok'}</small>
          <small>Bu hafta önde: ${d.leader ? `[${esc(d.leader.tag)}] ${esc(d.leader.name)} · ${d.leader.points}` : '—'}</small>
          ${clan ? `<small>Ailen: ${d.mine} puan</small>` : ''}`);
        grid.append(c);
      }
      body.append(grid);
      this.open_('Bölge Savaşları', body, [this.btn('Ailem', '', () => this.clanScreen()), this.btn('Oda Kur', 'primary', () => this.open('create'))]);
    } catch (e: any) { body.innerHTML = `<p class="netmsg bad">${esc(e.message)}</p>`; }
  }

  private errorScreen(m: string) {
    const b = el('div', '', `<p>${esc(m)}</p><p><small>Online özellikler için oyunun internette yayınlanmış olması ve <b>server/taht.sql</b> dosyasının Supabase’de çalıştırılmış olması gerekir.</small></p>`);
    this.open_('Bağlantı sorunu', b);
  }

  accountScreen(next?: () => void) {
    const body = el('div', 'netform');
    if (sb.signedIn && this.me) {
      body.append(el('p', '', `Giriş yapıldı: <b class="goldtext">@${esc(this.me.username)}</b><br><small>Oyuncu kodu: ${esc(this.me.code)} · LAST SOUL hesabınla aynı hesap.</small>`));
      this.open_('Hesap', body, [this.btn('Çıkış yap', '', async () => { await this.leave(); await sb.signOut(); this.close(); })]);
      return;
    }
    let mode: 'in' | 'up' = 'in';
    const tabs = el('div', 'nettabs');
    const tIn = this.btn('Giriş Yap', 'primary', () => { mode = 'in'; draw(); }), tUp = this.btn('Kayıt Ol', '', () => { mode = 'up'; draw(); });
    tabs.append(tIn, tUp);
    const email = this.input('E-posta', 'email'), pass = this.input('Şifre (en az 6 karakter)', 'password'), user = this.input('Kullanıcı adı (3-20 harf/rakam)');
    user.maxLength = 20;
    const box = el('div', 'netmsg');
    const go = el('button', 'btn primary', 'Devam');
    const forgot = el('button', 'btn ui', 'Şifremi unuttum'); forgot.style.fontSize = '12px';
    const fields = el('div', 'netfields');
    const draw = () => {
      tIn.className = 'btn ui ' + (mode === 'in' ? 'primary' : ''); tUp.className = 'btn ui ' + (mode === 'up' ? 'primary' : '');
      fields.innerHTML = ''; fields.append(email, pass); if (mode === 'up') fields.append(user);
      go.textContent = mode === 'in' ? 'Giriş Yap' : 'Hesap Oluştur';
      forgot.style.display = mode === 'in' ? '' : 'none';
    };
    go.onclick = async () => {
      audio.unlock();
      const m = email.value.trim(), p = pass.value;
      if (!/^\S+@\S+\.\S+$/.test(m)) return this.msg(box, 'Geçerli bir e-posta yaz');
      if (p.length < 6) return this.msg(box, 'Şifre en az 6 karakter olmalı');
      go.setAttribute('disabled', '');
      try {
        if (mode === 'in') { await sb.signIn(m, p); }
        else {
          const u = user.value.trim();
          if (!/^[A-Za-z0-9]{3,20}$/.test(u)) { go.removeAttribute('disabled'); return this.msg(box, 'Kullanıcı adı 3-20 karakter, sadece harf ve rakam'); }
          const r = await sb.signUp(m, p, u);
          if (r === 'confirm') { go.removeAttribute('disabled'); return this.msg(box, 'Kayıt alındı. E-postana gelen bağlantıyla hesabını onayla, sonra giriş yap.', true); }
        }
        this.close();
        if (!this.me) return this.usernameScreen(next);
        await this.resume();
        next?.();
      } catch (e: any) { this.msg(box, e.message || 'Hata'); }
      go.removeAttribute('disabled');
    };
    forgot.onclick = async () => {
      const m = email.value.trim();
      if (!/^\S+@\S+\.\S+$/.test(m)) return this.msg(box, 'Önce e-postanı yaz');
      try { await sb.recover(m); this.msg(box, 'Şifre sıfırlama bağlantısı gönderildi', true); } catch (e: any) { this.msg(box, e.message); }
    };
    body.append(el('p', '', '<small>Online oynamak için hesap gerekir. LAST SOUL hesabın varsa aynı e-posta ve şifreyle giriş yapabilirsin.</small>'), tabs, fields, box, forgot);
    draw();
    this.open_('Online Hesap', body, [go]);
  }

  private usernameScreen(next?: () => void) {
    const body = el('div', 'netform');
    const user = this.input('Kullanıcı adı (3-20 harf/rakam)', 'text', (settings.username || '').replace(/[^A-Za-z0-9]/g, '').slice(0, 20));
    const box = el('div', 'netmsg');
    body.append(el('p', '', 'Diğer oyuncuların göreceği kullanıcı adını seç:'), user, box);
    const ok = this.btn('Kaydet', 'primary', async () => {
      try { await sb.claimUsername(user.value.trim()); this.close(); next?.(); } catch (e: any) { this.msg(box, e.message); }
    });
    this.open_('Kullanıcı Adı', body, [ok]);
  }

  private createScreen() {
    const body = el('div', 'netform');
    const st = { max: 2, vis: 'private' as Room['visibility'], turn: 30, team: 3, map: 'random', rules: 'classic' as RuleId };
    const name = this.input('Oda adı', 'text', `${this.me?.username ?? ''} odası`); name.maxLength = 24;
    const opt = (label: string, vals: [string, any][], get: () => any, set: (v: any) => void) => {
      const row = el('div', 'netopt'); row.append(el('span', '', label));
      const g = el('div', 'seg');
      const draw = () => { g.innerHTML = ''; for (const [t, v] of vals) { const b = el('button', 'btn ui' + (get() === v ? ' primary' : ''), t); b.onclick = () => { set(v); draw(); }; g.append(b); } };
      draw(); row.append(g); return row;
    };
    body.append(name,
      opt('Oyuncu', [['2', 2], ['3', 3], ['4', 4]], () => st.max, (v) => (st.max = v)),
      opt('Görünürlük', [['Kodla', 'private'], ['Arkadaşlar', 'friends'], ['Herkese açık', 'public']], () => st.vis, (v) => (st.vis = v)),
      opt('Hamle süresi', [['20 sn', 20], ['30 sn', 30], ['45 sn', 45]], () => st.turn, (v) => (st.turn = v)),
      opt('Aile başına', [['1', 1], ['2', 2], ['3', 3]], () => st.team, (v) => (st.team = v)),
      opt('Mod', RULES.map((r) => [r.name, r.id] as [string, any]), () => st.rules, (v) => (st.rules = v)));
    const mp = el('div'); const drawMap = () => { mp.innerHTML = ''; mp.append(mapPicker(() => st.map, (v) => { st.map = v; drawMap(); })); }; drawMap();
    body.append(mp, el('p', '', '<small>Odayı kuran kişinin cihazı maçı yönetir (ev sahibi); bağlantısı iyi olan kurmalı.</small>'));
    const box = el('div', 'netmsg'); body.append(box);
    this.open_('Oda Kur', body, [this.btn('Odayı Kur', 'primary', async () => {
      try {
        let r = await sb.rpc<Room>('taht_create_room', { p_name: name.value, p_max: st.max, p_visibility: st.vis, p_turn: st.turn, p_team: st.team });
        if (st.map !== 'galata' || st.rules !== 'classic') r = await sb.rpc<Room>('taht_update_room', { p_room: r.id, p: { map: st.map, rules: st.rules } }).catch(() => r);
        this.enter(r);
      }
      catch (e: any) { this.msg(box, e.message); }
    })]);
  }

  private joinScreen(code?: string) {
    const body = el('div', 'netform');
    const inp = this.input('Oda kodu (6 karakter)', 'text', code || ''); inp.maxLength = 6; inp.style.textTransform = 'uppercase'; inp.style.letterSpacing = '4px';
    const box = el('div', 'netmsg');
    body.append(el('p', '', 'Arkadaşının paylaştığı oda kodunu yaz:'), inp, box);
    const join = async () => {
      const c = inp.value.trim().toUpperCase();
      if (!/^[A-Z0-9]{6}$/.test(c)) return this.msg(box, 'Kod 6 karakter olmalı');
      try { const r = await sb.rpc<Room>('taht_join_room', { p_room: null, p_code: c }); this.enter(r); } catch (e: any) { this.msg(box, e.message); }
    };
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') join(); });
    this.open_('Odaya Katıl', body, [this.btn('Katıl', 'primary', join), this.btn('Açık Odalar', '', () => this.browseScreen())]);
    if (code) join();
    else setTimeout(() => inp.focus(), 60);
  }

  private async browseScreen() {
    const body = el('div', 'netlist', '<p><small>Yükleniyor…</small></p>');
    this.open_('Açık Odalar', body, [this.btn('Yenile', '', () => this.browseScreen()), this.btn('Oda Kur', 'primary', () => this.createScreen())]);
    try {
      const list = await sb.rpc<any[]>('taht_list_rooms');
      body.innerHTML = '';
      if (!list.length) body.append(el('p', '', 'Şu an katılabileceğin açık oda yok. Bir oda kurup kodunu arkadaşlarınla paylaşabilirsin.'));
      for (const r of list) {
        const row = el('div', 'netrow', `<div><b>${esc(r.name)}</b><small>@${esc(r.leader)} · ${r.n}/${r.max} oyuncu · ${esc(mapName(r.map || 'galata'))} · ${r.turn} sn · aile başına ${r.team}${r.vis === 'friends' ? ' · arkadaş odası' : ''}</small></div>`);
        row.append(this.btn('Katıl', 'primary', async () => { try { this.enter(await sb.rpc<Room>('taht_join_room', { p_room: r.id })); } catch (e: any) { this.errorScreen(e.message); } }));
        body.append(row);
      }
    } catch (e: any) { body.innerHTML = `<p class="netmsg bad">${esc(e.message)}</p>`; }
  }

  private async leaderboardScreen() {
    const body = el('div', 'netlist', '<p><small>Yükleniyor…</small></p>');
    this.open_('Liderlik Tablosu', body);
    try {
      const [list, mine] = await Promise.all([sb.rpc<any[]>('taht_leaderboard'), sb.rpc<any>('taht_my_stats')]);
      body.innerHTML = '';
      body.append(el('p', '', `<small>Sadece online maçlar sayılır (bot maçları sayılmaz). Senin: ${mine.games} maç · ${mine.wins} galibiyet · ${mine.kills} eleme · ${mine.xp} XP</small>`));
      if (!list.length) body.append(el('p', '', 'Henüz kimse online maç bitirmedi. İlk sen ol!'));
      const t = el('table', 'lb');
      t.innerHTML = '<tr><th>#</th><th>Oyuncu</th><th>Maç</th><th>Galibiyet</th><th>Eleme</th><th>XP</th></tr>' +
        list.map((r, i) => `<tr${r.username === this.me?.username ? ' class="me"' : ''}><td>${i + 1}</td><td>@${esc(r.username)}</td><td>${r.games}</td><td>${r.wins}</td><td>${r.kills}</td><td>${r.xp}</td></tr>`).join('');
      body.append(t);
    } catch (e: any) { body.innerHTML = `<p class="netmsg bad">${esc(e.message)}</p>`; }
  }

  // ------------------------------------------------------------------ room / lobby
  private async resume() {
    if (this.room) return;
    try { const r = await sb.rpc<Room | null>('taht_my_room'); if (r) this.enter(r, true); } catch { /* ignore */ }
  }

  private enter(r: Room, quiet = false) {
    const changed = !this.room || this.room.id !== r.id;
    if (changed) {
      this.ch?.close();
      this.chat = [];
      this.ch = new RealtimeChannel('taht-room-' + r.id, this.uid);
      this.ch.on((e, p) => this.onBroadcast(e, p));
      this.ch.onState = () => this.renderLobby();
      clearInterval(this.hb);
      this.hb = window.setInterval(() => this.heartbeat(), 6000);
      sb.rpc<ChatMsg[]>('taht_room_chat', { p_room: r.id }).then((c) => { this.chat = c || []; this.renderLobby(); }).catch(() => { /* */ });
      this.myChars = this.pickChars(r.team_size);
    }
    this.room = r;
    if (changed) this.pushReady(false);
    if (!quiet || !this.host.inMatch()) { this.close(); this.showLobby(); }
    this.checkStart();
  }

  private pickChars(n: number) {
    const mine = [settings.selectedChar];
    const pool = CHARACTERS.map((c) => c.id).filter((id) => id !== settings.selectedChar);
    while (mine.length < 4 && pool.length) mine.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
    return mine.slice(0, Math.max(1, Math.max(n, 3))).join(',');
  }

  private async heartbeat() {
    if (!this.room) return;
    try {
      const r = await sb.rpc<Room | null>('taht_heartbeat', { p_room: this.room.id });
      if (!r) { this.leftRoom('Odadan çıkarıldın'); return; }
      this.room = r; this.renderLobby(); this.checkStart();
    } catch { /* keep trying */ }
  }
  private async refresh() {
    if (!this.room) return;
    try { const r = await sb.rpc<Room | null>('taht_get_room', { p_room: this.room.id }); if (!r) { this.leftRoom('Odadan çıkarıldın'); return; } this.room = r; this.renderLobby(); this.checkStart(); } catch { /* */ }
  }
  private poke() { this.ch?.send('lobby', { u: this.uid }); }

  private onBroadcast(e: string, p: any) {
    if (!this.room || !p) return;
    if (e === 'lobby') this.refresh();
    else if (e === 'chat' && p.msg && this.room.members.some((m) => m.id === p.msg.user_id)) { this.chat.push(p.msg); this.chat = this.chat.slice(-40); this.renderLobby(); audio.play('ui', 0.5); }
    else if (e === 'start' && p.plan && p.plan.roomId === this.room.id) this.begin(p.plan);
    else if (e === 'plan?' && this.plan && this.plan.matchNo === this.room.match_no && this.room.leader_id === this.uid) this.ch?.send('start', { plan: this.plan });
  }

  private async pushReady(ready: boolean) {
    if (!this.room) return;
    try { await sb.rpc('taht_set_ready', { p_room: this.room.id, p_ready: ready, p_family: -1, p_chars: [this.myChars, ...cosmeticTokens()].filter(Boolean).join(',') }); this.poke(); await this.refresh(); } catch (e: any) { this.toastLobby(e.message); }
  }

  private toastLobby(t: string) { const m = this.lobbyEl?.querySelector('.lobbymsg'); if (m) { m.textContent = t; m.classList.add('show'); setTimeout(() => m.classList.remove('show'), 3500); } }

  showLobby() {
    if (!this.room) return;
    if (!this.lobbyEl) {
      const s = el('div', 'screen online lobby');
      s.append(el('div', 'panel'));
      document.body.append(s);
      this.lobbyEl = s;
    }
    this.lobbyEl.classList.remove('hidden');
    this.renderLobby(true);
  }
  hideLobby() { this.lobbyEl?.classList.add('hidden'); }

  private renderLobby(force = false) {
    const r = this.room, s = this.lobbyEl;
    if (!r || !s || (s.classList.contains('hidden') && !force)) return;
    const p = s.firstElementChild as HTMLElement;
    const active = document.activeElement as HTMLInputElement | null;
    const typing = active && active.classList.contains('chatin') ? active.value : null;
    const leader = r.leader_id === this.uid;
    const me = r.members.find((m) => m.id === this.uid);
    p.innerHTML = '';
    const head = el('div', 'lobbyhead');
    head.append(el('h2', 'goldtext', esc(r.name)));
    const code = el('button', 'btn ui code', `KOD <b>${esc(r.code)}</b>`);
    code.title = 'Kopyala';
    code.onclick = () => {
      const link = `${location.origin}${location.pathname}?oda=${r.code}`;
      const nav = navigator as any;
      if (nav.share) nav.share({ title: 'TAHT İSTANBUL', text: `Odama gel! Kod: ${r.code}`, url: link }).catch(() => { /* */ });
      else navigator.clipboard?.writeText(link).then(() => this.toastLobby('Davet bağlantısı kopyalandı')).catch(() => this.toastLobby('Kod: ' + r.code));
    };
    head.append(code);
    p.append(head);
    const conn = rt.connected && this.ch?.ready;
    p.append(el('div', 'lobbysub', `${r.members.length}/${r.max_players} oyuncu · ${esc(mapName(r.map || 'galata'))} · ${esc(RULES.find((x) => x.id === r.rules)?.name ?? 'Klasik')} · ${r.turn_time} sn hamle · aile başına ${r.team_size} · ${r.visibility === 'public' ? 'herkese açık' : r.visibility === 'friends' ? 'arkadaşlar' : 'sadece kodla'} · <span class="${conn ? 'ok' : 'bad'}">${conn ? 'canlı bağlantı' : 'bağlanıyor…'}</span>${r.status === 'playing' ? ' · <b>maç sürüyor</b>' : ''}`));
    const grid = el('div', 'lobbygrid');
    const mem = el('div', 'members');
    r.members.forEach((m, i) => {
      const fam = FAMILIES[i % FAMILIES.length];
      const toks = (m.chars || '').split(',').filter(Boolean);
      const chars = toks.filter((c) => CHARACTERS.some((x) => x.id === c)).slice(0, r.team_size).map((c) => charById(c).name).join(', ');
      const ttl = titleName(toks.find((c) => c.startsWith('title_'))?.slice(6) ?? '');
      const row = el('div', 'member' + (m.stale ? ' stale' : ''), `<i style="background:${fam.color}"></i><div><b>@${esc(m.username)}</b>${m.id === r.leader_id ? ' <span class="tag">LİDER</span>' : ''}${ttl ? `<small style="color:#ffd76a">${esc(ttl)}</small>` : ''}<small style="color:${fam.color}">${fam.name}</small><small>${esc(chars)}</small></div><span class="rd ${m.ready || m.id === r.leader_id ? 'on' : ''}">${m.id === r.leader_id ? 'Ev sahibi' : m.ready ? 'Hazır' : 'Bekliyor'}${m.stale ? ' · bağlantı yok' : ''}</span>`);
      if (leader && m.id !== this.uid && r.status === 'lobby') { const k = this.btn('Çıkar', '', async () => { try { await sb.rpc('taht_kick', { p_room: r.id, p_user: m.id }); this.poke(); this.refresh(); } catch (e: any) { this.toastLobby(e.message); } }); k.classList.add('mini'); row.append(k); }
      mem.append(row);
    });
    for (let i = r.members.length; i < r.max_players; i++) mem.append(el('div', 'member empty', `<i></i><div><b>Boş koltuk</b><small>Kodu paylaş: ${esc(r.code)}</small></div>`));
    grid.append(mem);
    // chat
    const chat = el('div', 'chat');
    const log = el('div', 'log');
    for (const c of this.chat.slice(-30)) log.append(el('div', 'cm', `<b>@${esc(c.u)}</b> ${esc(c.body)}`));
    if (!this.chat.length) log.append(el('div', 'cm muted', 'Sohbet — kibar ol, küfür filtrelenir.'));
    chat.append(log);
    const qr = el('div', 'quick');
    for (const q of QUICK) { const b = el('button', 'btn ui mini', q); b.onclick = () => this.say('quick', q); qr.append(b); }
    const inRow = el('div', 'chatrow');
    const inp = document.createElement('input'); inp.className = 'netin chatin'; inp.maxLength = 80; inp.placeholder = 'Mesaj yaz…';
    if (typing !== null) inp.value = typing;
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter' && inp.value.trim()) { this.say('text', inp.value.trim()); inp.value = ''; } });
    const send = el('button', 'btn ui mini', 'Gönder'); send.onclick = () => { if (inp.value.trim()) { this.say('text', inp.value.trim()); inp.value = ''; } };
    inRow.append(inp, send);
    chat.append(qr, inRow);
    grid.append(chat);
    p.append(grid);
    p.append(el('div', 'lobbymsg'));
    const f = el('div', 'footer');
    if (r.status === 'playing') {
      f.append(el('span', '', '<small>Maç sürüyor… Bitince buradan yeni maça geçebilirsin.</small>'));
      if (leader) f.append(this.btn('Maçı sonlandır', '', async () => { try { await sb.rpc('taht_end_match', { p_room: r.id }); this.poke(); this.refresh(); } catch (e: any) { this.toastLobby(e.message); } }));
    } else if (leader) {
      const allReady = r.members.length >= 2 && r.members.every((m) => m.ready || m.id === r.leader_id) && r.members.every((m) => !m.stale);
      const go = this.btn(allReady ? '▶  Maçı Başlat' : r.members.length < 2 ? 'Oyuncu bekleniyor…' : 'Herkes hazır olmalı', allReady ? 'primary' : '', () => this.start());
      if (!allReady) go.classList.add('disabled');
      f.append(go);
      f.append(this.btn('Ayarlar', '', () => this.roomSettings()));
    } else {
      f.append(this.btn(me?.ready ? 'Hazır değilim' : '✔  Hazırım', me?.ready ? '' : 'primary', () => this.pushReady(!me?.ready)));
    }
    f.append(this.btn('Menüye dön', '', () => this.hideLobby()));
    f.append(this.btn('Odadan Çık', 'bordo', () => this.leave()));
    p.append(f);
    log.scrollTop = log.scrollHeight;
    if (typing !== null) { inp.focus(); }
  }

  private roomSettings() {
    const r = this.room; if (!r) return;
    const st = { max: r.max_players, vis: r.visibility, turn: r.turn_time, team: r.team_size, map: r.map || 'galata', rules: (r.rules || 'classic') as RuleId };
    const body = el('div', 'netform');
    const opt = (label: string, vals: [string, any][], get: () => any, set: (v: any) => void) => {
      const row = el('div', 'netopt'); row.append(el('span', '', label));
      const g = el('div', 'seg');
      const draw = () => { g.innerHTML = ''; for (const [t, v] of vals) { const b = el('button', 'btn ui' + (get() === v ? ' primary' : ''), t); b.onclick = () => { set(v); draw(); }; g.append(b); } };
      draw(); row.append(g); return row;
    };
    body.append(
      opt('Oyuncu', [['2', 2], ['3', 3], ['4', 4]], () => st.max, (v) => (st.max = v)),
      opt('Görünürlük', [['Kodla', 'private'], ['Arkadaşlar', 'friends'], ['Herkese açık', 'public']], () => st.vis, (v) => (st.vis = v)),
      opt('Hamle süresi', [['20 sn', 20], ['30 sn', 30], ['45 sn', 45]], () => st.turn, (v) => (st.turn = v)),
      opt('Aile başına', [['1', 1], ['2', 2], ['3', 3]], () => st.team, (v) => (st.team = v)),
      opt('Mod', RULES.map((x) => [x.name, x.id] as [string, any]), () => st.rules, (v) => (st.rules = v)));
    const mp = el('div'); const drawMap = () => { mp.innerHTML = ''; mp.append(mapPicker(() => st.map, (v) => { st.map = v; drawMap(); })); }; drawMap();
    body.append(mp);
    this.open_('Oda Ayarları', body, [this.btn('Kaydet', 'primary', async () => {
      try { this.room = await sb.rpc<Room>('taht_update_room', { p_room: r.id, p: { max: st.max, visibility: st.vis, turn: st.turn, team: st.team, map: st.map, rules: st.rules } }); this.poke(); this.close(); this.renderLobby(); }
      catch (e: any) { this.toastLobby(e.message); }
    })]);
  }

  private async say(kind: 'text' | 'quick', body: string) {
    if (!this.room) return;
    try {
      const m = await sb.rpc<ChatMsg>('taht_send_chat', { p_room: this.room.id, p_kind: kind, p_body: body });
      this.chat.push(m); this.chat = this.chat.slice(-40);
      this.ch?.send('chat', { msg: m });
      this.renderLobby();
    } catch (e: any) { this.toastLobby(e.message); }
  }

  async leave() {
    const r = this.room; if (!r) return;
    try { await sb.rpc('taht_leave_room', { p_room: r.id }); } catch { /* */ }
    this.ch?.send('lobby', { u: this.uid });
    this.leftRoom();
  }
  private leftRoom(msg?: string) {
    clearInterval(this.hb);
    this.ch?.close(); this.ch = null;
    this.room = null;
    this.lobbyEl?.remove(); this.lobbyEl = null;
    if (msg) this.errorScreen(msg);
  }

  private async start() {
    const r = this.room; if (!r) return;
    try {
      const nr = await sb.rpc<Room>('taht_start_match', { p_room: r.id });
      this.room = nr;
      // the host's plan is the single source of truth for seats, teams and seed
      this.plan = planFromRoom(nr);
      this.ch?.send('start', { plan: this.plan });
      this.begin(this.plan);
    } catch (e: any) { this.toastLobby(e.message); }
  }

  /** The room says a match is running that we haven't joined: ask the host for its plan. */
  private checkStart() {
    const r = this.room;
    if (!r || r.status !== 'playing' || this.startedMatch === r.match_no || this.host.inMatch() || !this.ch) return;
    if (performance.now() - this.askT < 3000) return;
    this.askT = performance.now();
    this.ch.send('plan?', { u: this.uid });
  }
  private begin(plan: MatchPlan) {
    if (!this.ch || this.startedMatch === plan.matchNo || this.host.inMatch()) return;
    if (!plan.seats.some((s) => s.uid === this.uid)) return;
    this.startedMatch = plan.matchNo;
    if (plan.hostUid === this.uid) this.plan = plan;
    this.hideLobby(); this.close();
    this.host.startNet(plan, this.ch, this.uid);
  }

  /** After a match: report what we saw (stats are credited by the server) and show the lobby again. */
  async report(winnerUid: string | null, draw: boolean, kills: number, damage: number) {
    const r = this.room; if (!r || this.lastResultSent === r.match_no) return;
    this.lastResultSent = r.match_no;
    try { this.room = await sb.rpc<Room>('taht_submit_result', { p_room: r.id, p_match: r.match_no, p_winner: winnerUid, p_draw: draw, p_kills: kills, p_damage: damage }); this.poke(); } catch { /* */ }
  }
  backToLobby() { if (this.room) { this.refresh(); this.showLobby(); } }
}

/** The same room JSON gives every device the same seats, teams and config. */
export function planFromRoom(r: Room): MatchPlan {
  const rng = new RNG(r.seed >>> 0 || 1);
  const seats: Seat[] = r.members.map((m, i) => ({ uid: m.id, name: m.username, team: i }));
  const used = new Set<string>();
  const teams: TeamConfig[] = r.members.map((m, i) => {
    const want = (m.chars || '').split(',').filter((c) => CHARACTERS.some((x) => x.id === c));
    const ids: string[] = [];
    // a character appears in one family only (two "Baba Rıza"s would be confusing)
    for (const c of want) if (ids.length < r.team_size && !ids.includes(c) && !used.has(c)) ids.push(c);
    const pool = CHARACTERS.map((c) => c.id).filter((c) => !ids.includes(c) && !used.has(c));
    while (ids.length < r.team_size && pool.length) ids.push(pool.splice(rng.int(0, pool.length - 1), 1)[0]);
    ids.forEach((c) => used.add(c));
    const toks = (m.chars || '').split(',');
    const oi = OUTFITS.findIndex((o) => toks.includes('outfit_' + o.id)), ti = TOMBS.findIndex((t) => toks.includes('tomb_' + t.id));
    return { charIds: ids, bot: false, difficulty: 1, costume: oi >= 0 ? 100 + oi : i % 2, tomb: Math.max(0, ti), name: `${FAMILIES[i % FAMILIES.length].name} · @${m.username}` };
  });
  // 'random' resolves from the match seed, so every device lands on the same district
  const map = MAPS.some((m) => m.id === r.map) ? r.map : MAPS[(r.seed >>> 0) % MAPS.length].id;
  return {
    roomId: r.id, matchNo: r.match_no, seed: r.seed >>> 0, hostUid: r.leader_id, seats,
    config: { ...DEFAULT_CONFIG, mode: 'online', seed: r.seed >>> 0, teams, turnTime: r.turn_time, map, rules: RULES.some((x) => x.id === r.rules) ? r.rules : 'classic' },
  };
}

export { SbError };
