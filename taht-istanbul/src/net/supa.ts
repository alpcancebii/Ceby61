/**
 * Supabase access without the SDK (same approach as LAST SOUL): plain fetch for
 * auth + RPC, and a small Phoenix-protocol client for Realtime broadcast.
 * The project URL and publishable key are LAST SOUL's, so accounts are shared.
 * A page can override them with window.__SB = { url, key } (used by tests).
 */
export const SB: { url: string; key: string } = Object.assign(
  { url: 'https://ympaamthckifjoirexcw.supabase.co', key: 'sb_publishable_MtKAqLefmD4UFuidhUsgdg_tB7hdTPt' },
  (window as any).__SB || {},
);
/** Same storage key as LAST SOUL: signing in to one signs in to the other on the same site. */
const AKEY = 'lastsoul_auth_v1';

export interface Session { access_token: string; refresh_token: string; expires_at: number; user?: { id: string; email?: string } }
export interface Profile { id: string; code: string; username: string; level?: number; wins?: number }

export class SbError extends Error { constructor(msg: string, readonly status = 0) { super(msg); } }

class SupabaseClient {
  sess: Session | null = null;
  me: Profile | null = null;
  private listeners: (() => void)[] = [];

  constructor() {
    try { this.sess = JSON.parse(localStorage.getItem(AKEY) || 'null'); } catch { this.sess = null; }
  }
  onAuth(fn: () => void) { this.listeners.push(fn); }
  private emit() { for (const l of this.listeners) l(); }
  private save() { try { localStorage.setItem(AKEY, JSON.stringify(this.sess)); } catch { /* private mode */ } }

  get signedIn() { return !!this.sess; }
  get uid() { return this.sess?.user?.id ?? this.me?.id ?? ''; }

  async fetch(path: string, opt: { method?: string; body?: unknown; noAuth?: boolean } = {}) {
    const h: Record<string, string> = { apikey: SB.key, 'Content-Type': 'application/json' };
    if (this.sess?.access_token && !opt.noAuth) h.Authorization = 'Bearer ' + this.sess.access_token;
    let r: Response;
    try { r = await fetch(SB.url + path, { method: opt.method || 'GET', headers: h, body: opt.body !== undefined ? JSON.stringify(opt.body) : undefined }); }
    catch { throw new SbError('Sunucuya bağlanılamadı. İnternet bağlantını kontrol et.', 0); }
    const t = await r.text();
    let j: any = null; try { j = t ? JSON.parse(t) : null; } catch { j = null; }
    if (!r.ok) throw new SbError(trMsg((j && (j.message || j.msg || j.error_description || j.error)) || 'HTTP ' + r.status), r.status);
    return j;
  }

  private token(j: any) {
    this.sess = { access_token: j.access_token, refresh_token: j.refresh_token, expires_at: Math.floor(Date.now() / 1000) + (j.expires_in || 3600), user: j.user || this.sess?.user };
    this.save();
    rt.updateToken();
  }

  /** Ensures a fresh access token (refreshing it when it is about to expire). */
  async auth(): Promise<void> {
    if (this.sess && this.sess.expires_at > Date.now() / 1000 + 60) return;
    if (this.sess?.refresh_token) {
      try { this.token(await this.fetch('/auth/v1/token?grant_type=refresh_token', { method: 'POST', body: { refresh_token: this.sess.refresh_token }, noAuth: true })); return; }
      catch (e: any) {
        // another tab (or LAST SOUL) may already have rotated the refresh token
        let st: Session | null = null; try { st = JSON.parse(localStorage.getItem(AKEY) || 'null'); } catch { /* */ }
        if (st?.refresh_token && st.refresh_token !== this.sess.refresh_token) { this.sess = st; return this.auth(); }
        if (e.status === 400 || e.status === 401 || e.status === 403) { this.sess = null; this.me = null; this.save(); this.emit(); }
        throw e;
      }
    }
    throw new SbError('Giriş gerekli', 401);
  }

  async rpc<T = any>(fn: string, args: Record<string, unknown> = {}): Promise<T> {
    await this.auth();
    try { return await this.fetch('/rest/v1/rpc/' + fn, { method: 'POST', body: args }); }
    catch (e: any) {
      if (e.status === 401 && this.sess) { this.sess.expires_at = 0; await this.auth(); return await this.fetch('/rest/v1/rpc/' + fn, { method: 'POST', body: args }); }
      throw e;
    }
  }

  async signIn(email: string, password: string) {
    this.token(await this.fetch('/auth/v1/token?grant_type=password', { method: 'POST', body: { email, password }, noAuth: true }));
    await this.loadProfile();
  }
  /** Returns 'ok' when signed in, 'confirm' when the project requires e-mail confirmation first. */
  async signUp(email: string, password: string, username: string): Promise<'ok' | 'confirm'> {
    const j = await this.fetch('/auth/v1/signup', { method: 'POST', body: { email, password, data: { username } }, noAuth: true });
    if (!j?.access_token) return 'confirm';
    this.token(j);
    await this.rpc('claim_username', { p_name: username });
    await this.loadProfile();
    return 'ok';
  }
  async claimUsername(name: string) { await this.rpc('claim_username', { p_name: name }); await this.loadProfile(); }
  async recover(email: string) { await this.fetch('/auth/v1/recover', { method: 'POST', body: { email }, noAuth: true }); }
  async loadProfile() {
    if (!this.sess) { this.me = null; return null; }
    this.me = await this.rpc<Profile | null>('my_profile');
    this.emit();
    return this.me;
  }
  async signOut() {
    try { await this.fetch('/auth/v1/logout', { method: 'POST' }); } catch { /* ignore */ }
    this.sess = null; this.me = null; this.save(); rt.close(); this.emit();
  }
}

function trMsg(m: string): string {
  const s = String(m);
  if (/invalid login credentials/i.test(s)) return 'E-posta ya da şifre hatalı';
  if (/email not confirmed/i.test(s)) return 'E-postanı onaylaman gerekiyor (gelen kutunu kontrol et)';
  if (/already registered|already exists/i.test(s)) return 'Bu e-posta zaten kayıtlı — giriş yap';
  if (/password should be at least/i.test(s)) return 'Şifre en az 6 karakter olmalı';
  if (/rate limit/i.test(s)) return 'Çok fazla deneme, biraz bekle';
  if (/could not find the function/i.test(s)) return 'Sunucu kurulumu eksik (server/taht.sql çalıştırılmamış)';
  return s;
}

export const sb = new SupabaseClient();

// ============================================================================ Realtime
type RtHandler = (event: string, payload: any) => void;
interface RtChannel { topic: string; cfg: any; on: RtHandler; joined: boolean; jr: string | null }

/** Minimal Phoenix (vsn 1.0.0) client for Supabase Realtime broadcast channels. */
class Realtime {
  private ws: WebSocket | null = null;
  private ref = 1;
  private ch: Record<string, RtChannel> = {};
  private open = false;
  private hb: number | undefined;
  private retry = 0;
  rtt = 0;
  private hbAt = 0;

  private url() { return SB.url.replace(/^http/, 'ws') + '/realtime/v1/websocket?apikey=' + encodeURIComponent(SB.key) + '&vsn=1.0.0'; }
  get connected() { return this.open; }

  private connect() {
    if (this.ws || !sb.sess) return;
    let ws: WebSocket;
    try { ws = new WebSocket(this.url()); } catch { return; }
    this.ws = ws;
    ws.onopen = () => {
      this.open = true; this.retry = 0;
      clearInterval(this.hb);
      this.hb = window.setInterval(() => { this.hbAt = performance.now(); this.send('phoenix', 'heartbeat', {}, 'hb' + this.ref++); }, 20000);
      for (const c of Object.values(this.ch)) this.join(c);
    };
    ws.onmessage = (e) => { let m: any; try { m = JSON.parse(e.data); } catch { return; } this.onMsg(m); };
    ws.onclose = () => {
      if (this.ws !== ws) return;
      this.ws = null; this.open = false; clearInterval(this.hb);
      for (const c of Object.values(this.ch)) { c.joined = false; c.on('down', {}); }
      if (Object.keys(this.ch).length) setTimeout(() => this.connect(), Math.min(20000, 1000 * ++this.retry));
    };
    ws.onerror = () => { /* onclose follows */ };
  }
  private send(topic: string, event: string, payload: any, ref?: string | null, join_ref?: string | null) {
    if (this.ws && this.ws.readyState === 1) this.ws.send(JSON.stringify({ topic, event, payload, ref: ref || String(this.ref++), join_ref }));
  }
  sub(name: string, on: RtHandler, cfg: any = {}) {
    const topic = 'realtime:' + name;
    const c: RtChannel = this.ch[topic] || { topic, cfg, on, joined: false, jr: null };
    c.cfg = cfg; c.on = on; this.ch[topic] = c;
    this.connect();
    if (this.open) this.join(c);
  }
  private join(c: RtChannel) {
    c.jr = String(this.ref++);
    this.send(c.topic, 'phx_join', { config: Object.assign({ broadcast: { self: false, ack: false }, presence: { key: '' }, postgres_changes: [], private: false }, c.cfg), access_token: sb.sess?.access_token }, c.jr, c.jr);
  }
  leave(name: string) {
    const topic = 'realtime:' + name, c = this.ch[topic];
    if (!c) return;
    this.send(topic, 'phx_leave', {}, null, c.jr);
    delete this.ch[topic];
  }
  bcast(name: string, event: string, payload: any) {
    const c = this.ch['realtime:' + name];
    if (c && c.joined) { this.send(c.topic, 'broadcast', { type: 'broadcast', event, payload }, null, c.jr); return true; }
    return false;
  }
  isJoined(name: string) { return !!this.ch['realtime:' + name]?.joined; }
  updateToken() { for (const c of Object.values(this.ch)) if (c.joined) this.send(c.topic, 'access_token', { access_token: sb.sess?.access_token }, null, c.jr); }
  close() { this.ch = {}; const w = this.ws; this.ws = null; this.open = false; clearInterval(this.hb); try { w?.close(); } catch { /* */ } }
  private onMsg(m: any) {
    if (m.topic === 'phoenix') { if (m.ref && String(m.ref).startsWith('hb')) this.rtt = Math.round(performance.now() - this.hbAt); return; }
    const c = this.ch[m.topic]; if (!c) return;
    if (m.event === 'phx_reply' && m.ref === c.jr) {
      if (m.payload?.status === 'ok') { c.joined = true; c.on('joined', {}); } else c.on('error', m.payload);
      return;
    }
    if (m.event === 'broadcast') c.on('broadcast', m.payload);
    else if (m.event === 'system' && m.payload?.status === 'error') c.on('error', m.payload);
    else if (m.event === 'phx_error' || m.event === 'phx_close') { c.joined = false; c.on('down', {}); }
  }
}
export const rt = new Realtime();
