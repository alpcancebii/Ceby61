// LAST SOUL · "push" Edge Function — sends phone notifications (Web Push) to friends.
// Supabase Dashboard → Edge Functions → Deploy a new function → Via Editor → name: push → paste this file → Deploy.
// No settings, keys or secrets to add: the VAPID key pair is created on first use and kept in the push_config table.

// ===== core (pure WebCrypto, no imports) =====
const enc = new TextEncoder();
function b64u(buf) {
  const b = new Uint8Array(buf); let s = '';
  for (let i = 0; i < b.length; i++) s += String.fromCharCode(b[i]);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function unb64u(str) {
  str = String(str).replace(/-/g, '+').replace(/_/g, '/'); while (str.length % 4) str += '=';
  const s = atob(str); const b = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i);
  return b;
}
function concat(...parts) {
  let n = 0; for (const p of parts) n += p.length;
  const out = new Uint8Array(n); let o = 0;
  for (const p of parts) { out.set(p, o); o += p.length; }
  return out;
}
async function hkdf(salt, ikm, info, len) {
  const k = await crypto.subtle.importKey('raw', ikm, 'HKDF', false, ['deriveBits']);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt, info }, k, len * 8));
}

async function makeVapidKeys() {
  const kp = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
  const pub = b64u(await crypto.subtle.exportKey('raw', kp.publicKey));
  const priv = await crypto.subtle.exportKey('jwk', kp.privateKey);
  return { pub, priv };
}

async function vapidAuth(endpoint, pub, privJwk, subject) {
  const aud = new URL(endpoint).origin;
  const header = b64u(enc.encode(JSON.stringify({ typ: 'JWT', alg: 'ES256' })));
  const claims = b64u(enc.encode(JSON.stringify({ aud, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: subject })));
  const key = await crypto.subtle.importKey('jwk', privJwk, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, enc.encode(header + '.' + claims));
  return 'vapid t=' + header + '.' + claims + '.' + b64u(sig) + ', k=' + pub;
}

// RFC 8291 (Message Encryption for Web Push) with RFC 8188 aes128gcm content coding
async function encryptPayload(payload, p256dhB64, authB64) {
  const uaPub = unb64u(p256dhB64), authSecret = unb64u(authB64);
  const eph = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']);
  const asPub = new Uint8Array(await crypto.subtle.exportKey('raw', eph.publicKey));
  const uaKey = await crypto.subtle.importKey('raw', uaPub, { name: 'ECDH', namedCurve: 'P-256' }, false, []);
  const ecdh = new Uint8Array(await crypto.subtle.deriveBits({ name: 'ECDH', public: uaKey }, eph.privateKey, 256));
  const ikm = await hkdf(authSecret, ecdh, concat(enc.encode('WebPush: info\0'), uaPub, asPub), 32);
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const cek = await hkdf(salt, ikm, enc.encode('Content-Encoding: aes128gcm\0'), 16);
  const nonce = await hkdf(salt, ikm, enc.encode('Content-Encoding: nonce\0'), 12);
  const aes = await crypto.subtle.importKey('raw', cek, 'AES-GCM', false, ['encrypt']);
  const plain = concat(enc.encode(payload), new Uint8Array([2]));
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: nonce }, aes, plain));
  const rs = new Uint8Array([0, 0, 16, 0]); // record size 4096
  return concat(salt, rs, new Uint8Array([asPub.length]), asPub, ct);
}

async function sendPush(sub, payload, vapid) {
  const body = await encryptPayload(payload, sub.p256dh, sub.auth);
  const res = await fetch(sub.endpoint, {
    method: 'POST',
    headers: {
      Authorization: await vapidAuth(sub.endpoint, vapid.pub, vapid.priv, 'https://alpcancebii.github.io/Ceby61/'),
      'Content-Encoding': 'aes128gcm', 'Content-Type': 'application/octet-stream', TTL: '600', Urgency: 'high',
    },
    body,
  });
  return res.status;
}
// ===== end core =====

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
};
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...CORS, 'Content-Type': 'application/json' } });

function serviceKey() {
  const k = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (k) return k;
  try { const m = JSON.parse(Deno.env.get('SUPABASE_SECRET_KEYS') || '{}'); return m.default || Object.values(m)[0]; } catch (_) { return ''; }
}
const URL_ = () => Deno.env.get('SUPABASE_URL');
async function db(path, opt = {}) {
  const key = serviceKey();
  const r = await fetch(URL_() + path, {
    method: opt.method || 'GET',
    headers: { apikey: key, Authorization: 'Bearer ' + key, 'Content-Type': 'application/json', Prefer: opt.prefer || '' },
    body: opt.body ? JSON.stringify(opt.body) : undefined,
  });
  const t = await r.text();
  if (!r.ok) throw new Error('db ' + r.status + ' ' + t);
  return t ? JSON.parse(t) : null;
}

let VAPID = null;
async function vapid() {
  if (VAPID) return VAPID;
  const rows = await db('/rest/v1/push_config?id=eq.1&select=pub,priv');
  if (rows && rows[0]) return (VAPID = rows[0]);
  const k = await makeVapidKeys();
  await db('/rest/v1/push_config', { method: 'POST', body: { id: 1, pub: k.pub, priv: k.priv }, prefer: 'resolution=ignore-duplicates' });
  const again = await db('/rest/v1/push_config?id=eq.1&select=pub,priv');
  return (VAPID = again[0]);
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  try {
    if (req.method === 'GET') return json({ key: (await vapid()).pub });
    // who is calling? (the player's own login token)
    const auth = req.headers.get('Authorization') || '';
    const u = await fetch(URL_() + '/auth/v1/user', { headers: { Authorization: auth, apikey: serviceKey() } });
    if (!u.ok) return json({ ok: false, err: 'Önce giriş yap' }, 401);
    const me = await u.json();
    const { to, kind } = await req.json();
    const t = await db('/rest/v1/rpc/push_target', { method: 'POST', body: { p_from: me.id, p_to: to, p_kind: kind } });
    if (!t || !t.ok) return json({ ok: false, err: (t && t.err) || 'Gönderilemedi' });
    const v = await vapid();
    const payload = JSON.stringify({ title: t.title, body: t.body, tag: 'ls-' + kind + '-' + me.id, url: './' });
    let sent = 0;
    for (const s of t.subs || []) {
      try {
        const st = await sendPush(s, payload, v);
        if (st >= 200 && st < 300) sent++;
        else if (st === 404 || st === 410) await db('/rest/v1/rpc/push_drop', { method: 'POST', body: { p_endpoint: s.endpoint } });
      } catch (_) { /* one bad device never blocks the others */ }
    }
    return json({ ok: true, sent, devices: (t.subs || []).length });
  } catch (e) {
    return json({ ok: false, err: 'Sunucu hatası', detail: String(e && e.message || e) }, 500);
  }
});
