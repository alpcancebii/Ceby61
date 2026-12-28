'use strict';
// Yeni silahlar, karakter ultileri ve husumet.
// Kural: isabeti her zaman vurulan araç kendisi hesaplar (hurt), diğerleri olayla öğrenir.
Object.assign(ITM,{ ter:{ad:'Anne terliği'}, tur:{ad:'Turşu suyu'}, cyd:{ad:'Çaydanlık'}, don:{ad:'Döner'}, arb:{ad:'Market arabası'}, dav:{ad:'Davulcu'}, mik:{ad:'Mıknatıs'}, yol:{ad:'Yol çalışması'}, tak:{ad:'Sarı taksi'}, sur:{ad:'Martı sürüsü'}, met:{ad:'Metrobüs'} });
ITM.naz.ad='Nazar boncuğu';
Object.assign(ICON,{
  ter:'<path d="M17 8q14-4 15 9 0 14-6 23-9 4-11-4-4-20 2-28z" fill="#e0559a"/><path d="M15 19q9-9 18 0" stroke="#7a2350" stroke-width="6" fill="none"/>',
  tur:'<path d="M15 8h18v6l3 5v18q0 4-4 4H16q-4 0-4-4V19l3-5z" fill="#a8c83a"/><path d="M19 22v14M25 24v13M30 21v14" stroke="#3f6a1c" stroke-width="4"/><path d="M15 8h18v5H15z" fill="#d8232a"/>',
  cyd:'<path d="M12 24h22l-3 15H15z" fill="#dfe4ea"/><path d="M16 24h14l-2-9H18z" fill="#c9222a"/><path d="M34 27l8-5M12 27q-7 3 1 8" stroke="#dfe4ea" stroke-width="4" fill="none"/><path d="M19 11q-3-4 0-7M27 11q-3-4 0-7" stroke="#fff" stroke-width="2.500" fill="none"/>',
  don:'<path d="M24 4v40" stroke="#ddd" stroke-width="3"/><path d="M13 9h22l-3 8H16zM14 18h20l-3 8H17zM17 27h14l-2 8H19z" fill="#b3703a"/>',
  arb:'<path d="M6 9h6l5 21h19l5-15H14" stroke="#e4e9ee" stroke-width="3.500" fill="none"/><circle cx="20" cy="38" r="4" fill="#ffc84a"/><circle cx="33" cy="38" r="4" fill="#ffc84a"/>',
  dav:'<ellipse cx="24" cy="16" rx="16" ry="7" fill="#f3e7cc"/><path d="M8 16v16q16 12 32 0V16q-16 13-32 0z" fill="#c4361f"/><path d="M30 13l12-10" stroke="#c79a4a" stroke-width="4"/>',
  mik:'<path d="M11 38V22a13 13 0 0126 0v16" fill="none" stroke="#ff3b3b" stroke-width="9"/><path d="M6.500 32h9v8h-9zM32.500 32h9v8h-9z" fill="#eee"/>',
  yol:'<path d="M4 13h40v11H4z" fill="#fff"/><path d="M8 13h8l-6 11H4zM22 13h8l-6 11h-8zM36 13h8l-6 11h-8z" fill="#d8232a"/><path d="M11 24v17M37 24v17" stroke="#bbb" stroke-width="4"/>',
  tak:'<path d="M5 26l6-3 5-9h16l5 9 6 3v10H5z" fill="#ffc02e"/><path d="M18 17h12l3 6H15z" fill="#22303a"/><circle cx="14" cy="36" r="5" fill="#111"/><circle cx="34" cy="36" r="5" fill="#111"/><path d="M19 9h10v4H19z" fill="#fff"/>',
  sur:'<path d="M3 15q6-8 11-2 5-6 11 2-7-3-10 2-4-5-12-2zM22 27q6-8 11-2 5-6 11 2-7-3-10 2-4-5-12-2zM6 38q6-8 11-2 5-6 11 2-7-3-10 2-4-5-12-2z" fill="#fff"/>',
  met:'<rect x="9" y="6" width="30" height="32" rx="5" fill="#c9ced4"/><rect x="13" y="13" width="22" height="13" fill="#1c2c38"/><path d="M9 29h30v4H9z" fill="#d8232a"/><circle cx="16" cy="40" r="4" fill="#111"/><circle cx="32" cy="40" r="4" fill="#111"/>' });

const ULT={ haktan:['MAKAS KRALI',6], guven:['BANA BİR ŞEY OLMAZ',4], komiser:['SAĞA ÇEK',2.2], simitci:['TABLA KALKTI',5], cayci:['TAZE DEM',2.4], dolmus:['ARKAYA İLERLE',1.2], tekir:['DOKUZ CAN',9], marti:['SÜRÜ ÇAĞRISI',1.2], hurda:['SİSTEM ÇÖKTÜ',1.2], boga:['HÜCUM',2.8], ruh:['HAYALET',3.8], altin:['ALTIN YAĞMURU',2.2], alpcan:['CADDE REİSİ',4], dilara:['SAHNE BENİM',1.6], niyazi:['KISA YOL',4], ferhat:['SİPARİŞ YETİŞECEK',4], rifki:['BENİM ZAMANIMDA',1.2], sukru:['FIRINDAN YENİ ÇIKTI',2.6] };
const uid=k=>CHR[k.chr].id, ult=(k,id)=>k.ut>0&&uid(k)===id;
const ulGain=(k,n)=>{ if(k.ut>0||k.fin) return; const o=k.ul; k.ul=Math.min(100,k.ul+n); if(o<100&&k.ul>=100&&k===K.me){ Ses.cal('guc',{pr:2})||Snd.ready(); pop('ULTİ HAZIR','pw'); } };
const takim=(a,b)=>a&&b&&a.tm&&a.tm===b.tm, dost=(k,by)=>{ const o=kById(by); return o&&o!==k&&takim(k,o); };
function useUlt(k){ if(k.ul<100||K.t<0||k.fin||k.spin>0||k.out) return; k.ul=0; emit('U',k.id); }
function ultEv(id){ const k=kById(id); if(!k) return; const u=uid(k), me=k===K.me, own=mine(k); k.ut=ULT[u][1]; k.utF=1; if(me){ banner(ULT[u][0],'',1200); flash(.3,'#ffe08a'); K.cnt.ulti++; } else if(Math.abs(k.s-K.cs)<70) pop(k.name+': '+ULT[u][0],'sm'); sfxAt(k,'ulti'); K.emo[k.id]={txt:ULT[u][0]+'!',t:1.8}; const z=K.cs-k.s; if(z<8&&z>-90){ Fx.burst(k.x,.9,z,[3,2,.5],30); px({x:k.x,y:.15,z,s:.6,ds:14,r:3,gr:2,b:.6,life:.5,k:3,add:1,flat:1}); }
  if(own){ if(u==='guven') k.inv=Math.max(k.inv,4); if(u==='ruh') k.inv=Math.max(k.inv,3.8); if(u==='cayci'){ k.en=100; k.cay=2.4; turbo(k,2.4,14); } if(u==='altin'){ turbo(k,2.2,11); if(me) K.cnt.coin+=15; } if(u==='boga') turbo(k,2.8,15); if(u==='alpcan') turbo(k,2.4,11); if(u==='dilara') k.shield=Math.max(k.shield,1.6); if(u==='marti'){ const n=nearest(k); if(n.f) emit('f',pid(k),'mar',k.id,+(k.s+1.5).toFixed(2),+k.x.toFixed(2),1,n.f.id,Math.round(k.v+27)); emit('S',k.id); } if(u==='simitci'){ k.ammo=3; } }
  for(const o of K.karts){ if(o===k||o.gone||o.fin||o.out||!mine(o)||takim(o,k)) continue; const d=o.s-k.s, a=Math.abs(d); if(o.inv>0||(o.shield>0&&(o.shield=0,o===K.me&&pop('NAZAR KORUDU','pw'),1))) continue;
    if(u==='komiser'&&a<24){ o.slow=1.9; if(o===K.me){ pop('SAĞA ÇEK!','bad'); Snd.siren1(); } } if(u==='dolmus'&&d<0&&a<28){ o.v*=.5; o.lv+=rand(-5,5); if(o===K.me){ pop('ARKAYA!','bad'); G.shake=.25; } } if(u==='hurda'&&a<26){ o.item=null; o.en=Math.max(0,o.en-50); if(o===K.me){ pop('SİLAHIN BOZULDU','bad'); Snd.zap(); } } if(u==='rifki'&&a<26){ o.en=Math.max(0,o.en-70); o.boost=0; if(o===K.me) pop('TURBON BİTTİ','bad'); } if(u==='dilara'&&a<15){ o.lv+=(o.x>=k.x?1:-1)*9; o.v*=.72; if(o===K.me){ pop('ALKIŞ!','bad'); G.shake=.25; } } }
  if(u==='dilara') K.proj=K.proj.filter(p=>p.ow===k.id||Math.abs(p.s-k.s)>16); }

// ---- kullanım
const _useItem=useItem; useItem=function(k){ if(!k.item||k.roll>0||K.t<0||k.spin>0||k.fin||k.out) return; const it=k.item, me=k===K.me, F=n=>+n.toFixed(2), S=CFG.sure; if(me) K.cnt.item++; if(!(it in YENI)) return _useItem(k); k.item=null;
  if(it==='don'){ k.don=S.don; if(me) Snd.power(); } else if(it==='mik'){ k.mik=S.mik; if(me) Snd.power(); }
  else if(it==='dav') emit('D',k.id); else if(it==='sur') emit('S',k.id); else if(it==='ter'){ const n=nearest(k); emit('f',pid(k),'ter',k.id,F(k.s+1.4),F(k.x),n.f||!n.b?1:-1,(n.f||n.b||{id:''}).id,Math.round(n.f||!n.b?k.v+20:k.v-24)); }
  else if(it==='arb'){ emit('f',pid(k),'arb',k.id,F(k.s+1.8),F(k.x),1,'',Math.round(k.v+17)); }
  else if(it==='tak'){ const n=nearest(k), t=n.f||k; emit('a',pid(k),'tak',k.id,F(t.s+46),F(W.laneX[(Math.random()*4)|0])); if(me) Snd.horn(); }
  else if(it==='met'){ const a=K.karts.filter(q=>!q.gone&&!q.out).map(q=>q.s); emit('a',pid(k),'met',k.id,F(Math.min(...a)),(Math.random()*3)|0); }
  else { emit('a',pid(k),it,k.id,F(k.s-(it==='tur'?3.4:2.6)),F(k.x)); if(me) Snd.land(); } };
const YENI={don:1,mik:1,dav:1,sur:1,ter:1,arb:1,tak:1,met:1,tur:1,cyd:1,yol:1};
function areaEv(a){ const [,p,ty,ow,s,x]=a; if(!['tur','cyd','yol','tak','met'].includes(ty)||K.zn.length>16) return; const z={pid:txt(p,40),ty,ow,s:num(s,-60,1e5),x:num(x,-6,6),t:0,life:ty==='met'?CFG.sure.metOmur:CFG.sure[ty],h:{}}; let h=0; for(const c of z.pid) h=(h*31+c.charCodeAt(0))|0; z.r=Math.abs(h)%1000/1000; if(ty==='met'){ z.ln=idx(x,3); z.s0=z.s-70; z.s=z.s0; banner('METROBÜS GELİYOR!',['Sağ şeritlere kaç!','Kenarlara kaç!','Sol şeritlere kaç!'][z.ln],2400); Snd.metUyari(); } K.zn.push(z); }
const metLane=z=>[[0,1],[1,2],[2,3]][z.ln];
function drumEv(id){ const k=kById(id); if(!k) return; sfxAt(k,'davul'); const z=K.cs-k.s; if(z<9&&z>-80) for(let i=0;i<3;i++) px({x:k.x,y:.2,z,s:.5+i*.7,ds:22,r:2.6,gr:.9,b:.3,life:.5,k:3,add:1,flat:1}); K.proj=K.proj.filter(p=>p.ow===id||Math.abs(p.s-k.s)>12); K.drm={id,t:.8};
  for(const o of K.karts) if(o!==k&&mine(o)&&!o.gone&&!o.fin&&!o.out&&!takim(o,k)&&Math.abs(o.s-k.s)<12&&o.inv<=0){ o.lv+=(o.x>=k.x?1:-1)*11; hurt(o,CFG.hasar.dav,id,'d'+K.seq); if(o===K.me) pop('GÜM GÜM!','bad'); } }
function gullEv(id){ const k=kById(id); if(!k) return; sfxAt(k,'quack'); for(const o of K.karts) if(o!==k&&o.s>k.s&&!o.gone&&!o.fin&&!takim(o,k)){ if(mine(o)&&o.shield>0){ o.shield=0; if(o===K.me) pop('NAZAR KORUDU','pw'); continue; } o.sur=CFG.sure.sur; if(o===K.me){ pop('MARTILAR BASTI!','bad'); Ses.cal('marti',{ara:0})||Snd.quack(); } } }

// ---- her araç için her adımda (yalnız sahibi çalıştırır)
function ekStep(k,dt){ for(const f of ['ut','don','mik','sur','oil','fogT']) k[f]=Math.max(0,(k[f]||0)-dt); if(K.t>0&&!k.fin){ ulGain(k,CFG.ulti.saniye*dt); if(K.MD.kaos){ k.en=Math.min(100,k.en+dt*26); k.rel+=dt; } }
  if(ult(k,'sukru')){ k.srt=(k.srt||0)-dt; if(k.srt<=0){ k.srt=.3; emit('f',pid(k),'pat',k.id,+(k.s+1.2).toFixed(2),+k.x.toFixed(2),1,(nearest(k).f||{id:''}).id,Math.round(k.v+32)); } } if(ult(k,'simitci')) k.ammo=3;
  if(k.spin>0||k.fin) return; const Hs=CFG.hasar;
  for(const z of K.zn){ const ds=z.s-k.s, dx=Math.abs(z.x-k.x), own=z.ow===k.id; if(z.ty==='tur'){ if(z.t>(own?1.6:.15)&&Math.abs(ds)<1.7&&dx<1.45&&k.y<.2&&k.inv<=0&&!(k.oil>0)&&!dost(k,z.ow)){ k.oil=.95; k.lv+=(Math.random()<.5?-1:1)*rand(4,6); if(k===K.me){ pop('KAYDIN!','bad'); Snd.slide(); } } }
    else if(z.ty==='cyd'){ if(z.t>.3&&!own&&Math.abs(ds)<4.4&&dx<2.7) k.fogT=.25; }
    else if(z.ty==='yol'){ if(!z.hit&&z.t>(own?1.2:.1)&&Math.abs(ds)<1.05&&dx<1.55&&k.y<.95&&k.inv<=0){ if(hurt(k,Hs.yol,z.ow,z.pid)){ z.hit=1; k.v*=.5; } } }
    else if(z.ty==='tak'){ if(z.t>.6&&!z.h[k.id]&&Math.abs(ds)<2.9&&dx<1.42&&k.y<1.3&&k.inv<=0){ z.h[k.id]=1; if(hurt(k,Hs.tak,z.ow,z.pid)){ k.v*=.55; k.lv+=(k.x>=z.x?1:-1)*5; } } }
    else if(z.ty==='met'&&z.t>CFG.sure.metUyari&&!own){ const L=metLane(z); if(!z.h[k.id]&&ds<10&&ds>-10&&k.x>W.laneX[L[0]]-1.7&&k.x<W.laneX[L[1]]+1.7&&k.inv<=0){ z.h[k.id]=1; hurt(k,Hs.met,z.ow,z.pid); } } }
  for(const o of K.karts){ if(o===k||o.gone||o.out||takim(o,k)) continue; const a=Math.abs(o.s-k.s), b=Math.abs(o.x-k.x); if(o.don>0&&a<2.5&&b<2.3&&k.inv<=0&&hurt(k,Hs.don,o.id,'o'+K.seq)) k.lv+=(k.x>=o.x?1:-1)*8; if(ult(o,'boga')&&a<2.1&&b<1.6&&k.inv<=0&&hurt(k,Hs.boga,o.id,'o'+K.seq)) k.lv+=(k.x>=o.x?1:-1)*9; }
  if(k===K.me&&k.fogT>0&&!K.fogS){ K.fogS=1; pop('BUHAR!','bad'); Snd.steam(); } else if(k===K.me&&!(k.fogT>0)) K.fogS=0; }
// hız çarpanları tek yerde
function ekHiz(k,vt){ if(k.fin) return vt; if(ult(k,'haktan')) vt+=4.5; if(ult(k,'niyazi')) vt+=5; if(ult(k,'ferhat')) vt+=6.5; if(ult(k,'ruh')) vt+=3; if(ult(k,'alpcan')&&k.boost<=0) vt+=5; if(k.sur>0) vt*=.94; if(k.fogT>0) vt*=.93; return modHiz(k,vt); }
function zonStep(dt){ for(const z of K.zn){ z.t+=dt; if(z.ty==='tak'){ z.s+=13*dt; const q=(z.t+z.r*2)%2.4, n=Math.floor((z.t+z.r*2)/2.4), L=i=>W.laneX[Math.abs(((z.r*97|0)+i*i*3+i)%4)]; z.bl=q>1.3?Math.sign(L(n+1)-L(n)):0; z.x=lerp(L(n),L(n+1),smooth(1.9,2.4,q)); } if(z.ty==='met'){ if(z.t>CFG.sure.metUyari){ z.s+=74*dt; if(!z.kor&&z.s>K.cs-30){ z.kor=1; Snd.metKorna(); } if(Math.abs(z.s-K.cs)<14) G.shake=Math.max(G.shake,.22); } } }
  K.zn=K.zn.filter(z=>z.t<z.life&&!z.hit); if(K.drm&&(K.drm.t-=dt)<=0) K.drm=null; }

// nazar boncuğu gelen silahı sahibine geri yollar
function reflect(k,p){ if(p.ty==='sap'||!mine(k)) return; const o=kById(p.ow); if(!o||o.gone) return; const d=o.s>=k.s?1:-1; emit('f',pid(k),p.ty,k.id,+(k.s+d*1.6).toFixed(2),+k.x.toFixed(2),d,o.id,Math.round(d>0?k.v+24:Math.max(-15,k.v-34))); if(k===K.me) pop('GERİ YOLLADIN!','pw'); }

// ---- husumet: aynı kişiye üst üste 3 isabet
function feudHit(by,vid,ko,own,dmg=99){ const a=kById(by), v=kById(vid); if(!a||!v||a===v) return; const S=K.seri, k1=by+'>'+vid, k2=vid+'>'+by, key=[by,vid].sort().join('|'); a.st.vur++; v.st.yed++; if(ko) a.st.ko++;
  const F=K.feud[key]; if(F){ F.n++; if(F.kur===by){ F.int++; a.st.int++; if(a===K.me){ pop('İNTİKAM!','pw'); K.cnt.int++; K.cnt.fxp+=CFG.husumet.xp; Snd.grab(); } else if(Math.abs(a.s-K.cs)<50) sayLine(a,'int'); const z=K.cs-v.s; if(z<8&&z>-70) Fx.burst(v.x,1,z,[4,.4,.3],34); F.kur=vid; } return; }
  S[k1]=(S[k1]||0)+(ko||dmg>=25?1:.3); S[k2]=0; if(S[k1]>=CFG.husumet.seri){ K.feud[key]={a:by,b:vid,kur:vid,n:3,int:0}; if(a===K.me||v===K.me){ banner('HUSUMET BAŞLADI!',a.name+' ve '+v.name+' kapıştı',1900); Snd.zap(); } else pop(a.name+' ve '+v.name+' husumetli','sm'); sayLine(v,'hus'); } }
const feudWith=(a,b)=>K.feud[[a.id,b.id].sort().join('|')];

// ---- botlar bu tehlikeleri de görür
function ekMaliyet(k,x){ let c=0; for(const z of K.zn){ const d=z.s-k.s, dx=Math.abs(z.x-x); if(z.ty==='met'){ if(z.ow!==k.id){ const L=metLane(z); if(x>W.laneX[L[0]]-1.9&&x<W.laneX[L[1]]+1.9) c+=70; } } else if(z.ty!=='cyd'&&d>0&&d<32&&dx<1.9) c+=34; } for(const m of K.mp){ const d=m.s-k.s; if(d>-1&&d<36&&Math.abs(m.x-x)<m.hx+.8) c+=60*(1-d/42); } return c; }

// ---- çizim
function ekDraw(cs,cz,back,t){ const far=200; for(const z of K.zn){ const Z=cs-z.s; if(z.ty==='met'){ if(z.t<CFG.sure.metUyari+1.4&&(z.t*2%1)<.65) for(const l of metLane(z)) for(let i=0;i<9;i++) R.glows.push(W.laneX[l],.05,-4-i*8,1.1,1.9,.08,.05,-1,0,3,0,1); if(z.t<=CFG.sure.metUyari||Z>16||Z<-150) continue; const L=metLane(z), x=(W.laneX[L[0]]+W.laneX[L[1]])/2; R.add('w_met',trs(x,0,Z,0,1.18,0,0),ONE,[2.2,0,0,0]); R.decal(x,Z,2,10.5,.85); for(const s of [-1.1,1.1]) R.glow(x+s,1,Z-10.7,1.1,3,2.7,2); continue; }
    if(Z>far+2||Z<-420) continue; R.soluk=Math.min(solma(Z,420,110),z.ty==='tak'?z.t*2.2:z.ty==='yol'?z.t*7:1,z.ty==='tak'||z.ty==='yol'?Math.max(0,(z.life-z.t)*1.6):1); if(z.ty==='tur') R.add('w_tur',trs(z.x,0,Z,z.r*6,Math.min(1,z.t*3)),ONE,[.12,0,0,0]); else if(z.ty==='yol'){ R.add('w_yol',trs(z.x,0,Z,0,1.1),ONE,[(t*1.5%1)<.5?2.4:.4,0,0,0]); R.decal(z.x,Z,1.4,.5,.6); } else if(z.ty==='tak'){ R.add('taxi',trs(z.x,0,Z,Math.PI/2,.04),ONE,ZERO,Z<-62?2:Z<-20?1:0); R.decal(z.x,Z,1.15,2.4,.8,.02,8); if(z.bl&&(t*2%1)<.55) R.glow(z.x+z.bl*.7,.8,Z+2,.5,3,1.4,.1); } else if(z.ty==='cyd'&&Math.random()<(Z>-45?.3:.12)) px({x:z.x+rand(-2,2),y:rand(.3,1.4),z:Z+rand(-3.6,3.6),vx:rand(-.4,.4),vy:rand(.3,.9),s:rand(.7,1.2),ds:.9,r:.85,gr:.84,b:.82,a:.5*Math.min(1,(z.life-z.t)),life:1.1,k:4,rot:rand(0,6)}); }
  R.soluk=1; for(const k of K.karts){ if(k.gone||k.out&&k!==K.me) continue; const Z=cs-k.s; if(Z>far||Z<-300) continue; if(k.don>0){ const a=t*7; for(let i=0;i<2;i++){ const q=a+i*3.1416; R.add('w_don',trs(k.x+Math.cos(q)*1.55,k.y+.1,Z+Math.sin(q)*1.75,a*2,1),ONE,[.6,0,0,0]); } } if(k.mik>0){ R.add('magnet',trs(k.x,k.y+1.9,Z,t*3,.8),ONE,[1.4,0,0,0]); R.glow(k.x,k.y+.7,Z,2+Math.sin(t*9)*.3,1.2,.1,.12,3); }
    if(k.sur>0) for(let i=0;i<5;i++){ const q=t*3.2+i*1.26; R.add('w_marti',trs(k.x+Math.cos(q)*1.25,k.y+1.35+Math.sin(t*5+i)*.25,Z+Math.sin(q)*1.3,-q,.55,0,Math.sin(t*14+i)*.35),ONE,[1,0,0,0]); } if(k.ut>0) R.glow(k.x,.1,Z,2.1,1.5,1.0,.2,3); if(K.drm&&K.drm.id===k.id) R.add('w_dav',trs(k.x,k.y+1.75,Z-.2,0,.9+Math.sin(t*50)*.08,.6),ONE,ZERO); if(k.fogT>0&&k===K.me&&Math.random()<.25) px({x:k.x+rand(-1.6,1.6),y:rand(.5,2),z:Z-rand(1,4),s:.8,ds:.7,r:.85,gr:.84,b:.82,a:.4,life:.6,k:4}); } }
function ekProj(p,z,t){ if(p.ty==='ter'){ R.add('w_ter',trs(p.x,.75+Math.sin(p.t*9)*.1,z,p.t*13,1.35,.5),ONE,[1,0,0,0]); R.glow(p.x,.75,z,.6,1.6,.3,.9); return true; } if(p.ty==='arb'){ R.add('w_arb',trs(p.x,p.y||0,z,Math.sin(p.t*5)*.4,1,0,Math.sin(p.t*7)*.15),ONE,[1,0,0,0]); R.decal(p.x,z,.6,.6,.6/(1+(p.y||0))); return true; } if(p.ty==='pat'){ R.add('w_simit',trs(p.x,.62,z,p.t*18,1.5,.35),ONE,[1,0,0,0]); R.glow(p.x,.62,z,.8,3,.9,.15); return true; } return false; }
