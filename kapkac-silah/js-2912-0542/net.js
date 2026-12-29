'use strict';
// Oda bağlantısı. Her oyuncu tek bir "son durum" nesnesi yayınlar; herkes herkesin son halini görür.
// Claude sayfasında: room özelliği. Kendi adresinde: WebRTC (PeerJS), odayı kuran merkez olur.
const WEB_URL='https://alpcancebii.github.io/Ceby61/kapkac-silah/';
const WEB_LIVE=true; // GitHub sayfası yayına girince true yap
const Net={ kind:null, api:null, sess:null, ready:null };
const CODEC='ABCDEFGHJKMNPRSTUVYZ23456789', newCode=()=>(BEN===7?'A':CODEC[1+((Math.random()*(CODEC.length-1))|0)])+Array.from({length:4},()=>CODEC[(Math.random()*CODEC.length)|0]).join(''), cleanCode=s=>String(s||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,5);
const wait=ms=>new Promise(r=>setTimeout(r,ms)); const within=(p,ms,e)=>Promise.race([p,new Promise((_,n)=>setTimeout(()=>n(new Error(e||'timeout')),ms))]);
Net.init=()=>Net.ready||(Net.ready=(async()=>{
  if(window.claude&&window.claude.use){ try{ const r=await within(window.claude.use('room'),12000); if(r){ for(let i=0;i<20&&!r.connected();i++) await wait(200); if(r.connected()){ r.presence({me:{p:PID,n:txt(Sv.name,12)}}).catch(()=>{}); Net.api=r; Net.kind='room'; return 'room'; } } }catch(e){} return Net.kind='none'; }
  if(window.self===window.top&&window.RTCPeerConnection){ if(!window.Peer) try{ await new Promise((ok,no)=>{ const s=document.createElement('script'); s.src='https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js'; s.onload=ok; s.onerror=no; document.head.appendChild(s); }); }catch(e){ Net.ready=null; return Net.kind='none'; } return Net.kind='peer'; }
  return Net.kind='none'; })());

// oturum: {me, code, hostId(), all(): {id:nesne}, set(nesne), leave(), onEnd}
async function roomSession(code,create){ const r=await within(Net.api.join('kk'+PIST_V+'-'+code.toLowerCase()),11000); let me=null,dead=false; const S={code,me:null,ord:1,onEnd:null,cur:{},
    all(){ const o={}; for(const p of r.peers()) if(p.kind==='viewer'&&p.presence&&p.presence.d&&typeof p.presence.d==='object') o[p.peer]=p.presence.d; return o; },
    hostId(){ let b=null,bo=1e9; const a=S.all(); for(const id in a){ const q=+a[id].o||1e8; if(q<bo||(q===bo&&id<b)){ b=id; bo=q; } } return b||S.me; },
    set(o){ o.o=S.ord; r.presence({d:o}).catch(()=>{}); }, leave(){ dead=true; r.leave().catch(()=>{}); Net.api.presence({op:null,dv:null}).catch(()=>{}); }, advert(n){ const d=typeof Davet!=='undefined'&&Davet.kime?{t:Davet.kime,c:code}:null; Net.api.presence({op:n?{c:code,n,v:PIST_V}:null,dv:d}).catch(()=>{}); } };
  r.onPeers(()=>{},()=>{ if(!dead&&S.onEnd) S.onEnd('Bağlantı koptu'); }); for(let i=0;i<30&&!S.me;i++){ const p=r.peers().find(p=>p.sameTab); if(p) S.me=p.peer; else await wait(100); } if(!S.me) throw new Error('Odaya bağlanılamadı');
  if(!create){ await wait(1600); const a=S.all(); let m=0; for(const id in a) if(id!==S.me) m=Math.max(m,+a[id].o||0); S.ord=m+1; } return S; }
function peerSession(code,create,pre){ const hid='kapkac61v'+PIST_V+'-'+code.toLowerCase(); return new Promise((ok,no)=>{ const p=new window.Peer(create?hid:undefined); let done=false,dead=false; const objs={},seen={},conns={}; let mine={},timer=null,hostConn=null;
    const S={code,me:null,onEnd:null,all(){ return Object.assign({},objs,{[S.me]:mine}); },hostId:()=>create?S.me:hid,set(o){ mine=o; },leave(){ dead=true; clearInterval(timer); try{ p.destroy(); }catch(e){} },advert(){} };
    const fail=e=>{ if(done){ return; } done=true; dead=true; clearInterval(timer); try{ p.destroy(); }catch(x){} no(e); }; const end=m=>{ if(!dead&&done){ dead=true; clearInterval(timer); if(S.onEnd) S.onEnd(m); try{ p.destroy(); }catch(x){} } }; const tm=setTimeout(()=>fail(new Error('Bağlantı kurulamadı')),14000);
    const okObj=o=>o&&typeof o==='object'&&JSON.stringify(o).length<6000;
    p.on('error',e=>{ const m={'peer-unavailable':'yok','unavailable-id':'dolu-kod'}[e.type]||e.type; if(!done){ clearTimeout(tm); fail(new Error(m)); } });
    p.on('disconnected',()=>{ if(!dead) try{ p.reconnect(); }catch(e){} });
    p.on('open',id=>{ if(done) return; S.me=id; if(create){ clearTimeout(tm); done=true; timer=setInterval(()=>{ const now=Date.now(); for(const k in conns) if(now-seen[k]>9000){ try{ conns[k].close(); }catch(e){} delete conns[k]; delete objs[k]; } const a=JSON.stringify(S.all()); for(const k in conns) if(conns[k].open) try{ conns[k].send(a); }catch(e){} },70); ok(S); return; }
      hostConn=p.connect(hid,{reliable:true}); hostConn.on('open',()=>{ timer=setInterval(()=>{ if(Date.now()-seen.h>9000) return end('Oda kurucusu ayrıldı'); if(hostConn.open) try{ hostConn.send(JSON.stringify(mine)); }catch(e){} },70); seen.h=Date.now(); }); hostConn.on('data',d=>{ seen.h=Date.now(); let a; try{ a=JSON.parse(d); }catch(e){ return; } if(!a||typeof a!=='object') return; for(const k in objs) if(!a[k]) delete objs[k]; for(const k in a) if(k!==S.me&&okObj(a[k])) objs[k]=a[k]; if(!done){ clearTimeout(tm); done=true; ok(S); } }); hostConn.on('close',()=>end('Oda kurucusu ayrıldı')); });
    p.on('connection',c=>{ if(!create||Object.keys(conns).length>=6){ c.close(); return; } c.on('open',()=>{ conns[c.peer]=c; seen[c.peer]=Date.now(); }); c.on('data',d=>{ if(typeof d!=='string'||d.length>6000) return; let o; try{ o=JSON.parse(d); }catch(e){ return; } if(!okObj(o)) return; conns[c.peer]=c; seen[c.peer]=Date.now(); objs[c.peer]=o; }); c.on('close',()=>{ delete conns[c.peer]; delete objs[c.peer]; }); }); }); }
Net.open=async(code,create)=>{ const k=await Net.init(); if(k==='none') throw new Error('online-yok'); return k==='room'?roomSession(code,create):peerSession(code,create); };
// rastgele rakip: açık genel odayı bul, yoksa sen aç
Net.quick=async(full)=>{ const k=await Net.init(); if(k==='none') throw new Error('online-yok');
  if(k==='room'){ await wait(900); for(const p of Net.api.peers()){ const o=p.presence&&p.presence.op; if(!p.sameTab&&o&&o.n<4&&o.v===PIST_V&&/^[A-Z0-9]{5}$/.test(o.c)){ const s=await roomSession(o.c,false); return {s,host:false}; } } return {s:await roomSession(newCode(),true),host:true}; }
  for(let i=1;i<=8;i++){ const c='GNL0'+i; try{ const s=await within(peerSession(c,false),6500); if(full(s)){ s.leave(); continue; } return {s,host:false}; }catch(e){ if(e.message==='yok') try{ return {s:await peerSession(c,true),host:true}; }catch(x){} } } throw new Error('Şu an boş oda bulunamadı'); };
