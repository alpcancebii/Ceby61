'use strict';
// Araç donanımı ve kabin göstergeleri: iki ayrı far, selektör, korna, dikiz aynası, üç gözlü silah envanteri. Sonda: dik tutulan telefonda menü kaydırma.

// ---- farlar: iki lamba gövdenin kendi köşesinden, gövdenin baktığı yöne ışık verir (engine.js > farlar)
const FAR={ guc:17, F:{}, A:0 };
function farKur(ws,x,y,yaw,hw,hl,boy,guc,uzun,burun=0){ const f=TR.cerceve(ws,FAR.F), h=-yaw, c=Math.cos(h), n=Math.sin(h), ix=f.sin*c+f.cos*n, iz=-f.cos*c+f.sin*n, rx=f.cos*c-f.sin*n, rz=f.sin*c+f.cos*n, p=TR.nokta(ws,x,y), eg=(TR.nokta(ws+4,x,0)[1]-TR.nokta(ws-1,x,0)[1])/5*c+burun;
  for(let i=0;i<2;i++){ const w=(i?1:-1)*hw*.74; R.fp[i*4]=p[0]+ix*hl*.94+rx*w; R.fp[i*4+1]=p[1]+boy*.47+eg*hl; R.fp[i*4+2]=p[2]+iz*hl*.94+rz*w; R.fp[i*4+3]=guc; } R.fd[0]=ix; R.fd[1]=eg; R.fd[2]=iz; R.fd[3]=uzun; }
function farAyar(){ R.fp[3]=R.fp[7]=0; const g=clamp(E.night*1.15,0,1); if(g<.05||K.kd>.6) return; if(K.view==='yaris'){ const m=K.me; if(!m||m.gone||K.done&&K.pod) return; const B=AM.kutu(m.krt); const h=havaYuk(m), t=m.trick?clamp(m.trT/CFG.havada.akrobasi,0,1):0; m.slk=m.sel?1:damp(m.slk||0,0,45,1/60); farKur(K.base+m.s,m.x,zemin(m.x,m.s)+h,m.yaw,B.hw,B.hl,B.h||1,FAR.guc*g*havaPay(h)*(m.spin>0||t>0&&t<1?.12:1),m.slk<.03?0:m.slk,h>.03?clamp(m.vy*.035,-.12,.26)+h*.05:0); const hv=clamp(h*2.2,0,1), q=(hv*.55+m.slk*.5)*g*(m.spin>0||t>0&&t<1?0:1); if(q>.02){ const n=Math.sin(-m.yaw), c=Math.cos(-m.yaw), d=B.hl+.55, z=K.cs-m.s, yk=zemin(m.x,m.s)+h+(B.h||1)*.47; for(const u of [-1,1]) for(const [e,r,w] of [[0,.34,1],[.9,.62,.42]]) R.glow(m.x+n*(d+e)+c*u*(B.hw*.80+e*.10),yk+(d+e)*(h>.03?clamp(m.vy*.035,-.12,.26):0),z-c*(d+e)+n*u*B.hw*.80,r,1.5*q*w,1.38*q*w,1.15*q*w); } }
  else if(vtMi()){ const a=vtArac(), B=AM.kutu(a.krt), k=VT.olcek; farKur(R.s0,VT.x,0,VT.y+VT.rot,B.hw*k,B.hl*k,(B.h||1)*k,FAR.guc*.8*g,0); } }
// aracın yerden yüksekliği: rampa zıplaması + takla sıçraması. Havada far yola değil ileriye bakar, yerdeki iz yükseklikle silinir
function havaYuk(k){ const fl=k.spT>0?clamp(k.spT/(k.tkD||1),0,1):0, n=k.tkN===undefined?1:k.tkN; return k.y+(!fl||!n?0:fl<.74?Math.sin(fl/.74*Math.PI)*(1.15+.45*n):Math.sin((fl-.74)/.26*Math.PI)*.22); }
const havaPay=h=>h<=.03?1:Math.exp(-h*3.2);
// rakip araçların farı: her lambanın yerde kendi izi
function farIzi(k,z,gy){ if(E.night<=.3||k.spin>0||k.hs>85) return; const hp=havaPay(havaYuk(k)); if(hp<.06) return; const B=AM.kutu(k.krt), n=Math.sin(k.psi), c=Math.cos(k.psi), q=E.night*(k.sel?2.4:1)*hp, d=B.hl+(k.sel?4.6:3.0); for(const s of [-1,1]){ const w=s*(B.hw*.74+.10); R.glows.push(k.x+n*d+c*w,.05+gy,z-c*d+n*w,k.sel?.62:.46,.26*q,.235*q,.18*q,-1,k.psi,k.sel?6.2:5.2,0,1); } }

// ---- dikiz aynası
const AY={ n:0, kare:0, var:0, r:null, rT:0, ad:0 };
const aynaAcik=()=>K.view==='yaris'&&K.me&&!K.done&&!K.rep&&K.t>-.6&&!K.inp.rear&&!K.me.fin&&!K.me.out&&Set0.ayna!==false;
function aynaSahne(){ const on=DN.on; drawStreet(E,92); DN.on=on; const cs=K.cs, t=G.t0; olayDraw(cs,92,t);
  for(const k of K.karts){ const z=cs-k.s; if(k===K.me||k.gone||k.out&&K.t>k.out+.5||z<1||z>95) continue; const gy=zemin(k.x,k.s), y=gy+k.y, B=AM.kutu(k.krt); if(!AM.gorunur(k.x,y,z)) continue; R.lb=z>14?2:1; R.soluk=clamp((95-z)/18,0,1); drawKart({fren:0,kz:k.kz,x:k.x,y,z,yaw:k.yaw,flip:0,hv:k.hv,roll:0,bp:k.pi,br:k.ro,pitch:0,chr:k.chr,krt:k.krt,pnt:k.pnt,steer:k.steer,spin:k.wheel,spinR:k.wheelR,droop:0,flash:k.flash,etki:k.kal>0?-3:0,hs:k.hs}); R.lb=0; R.soluk=1; R.decal(k.x,z,B.hw*1.25,B.hl*1.09,.8,gy+.02); farIzi(k,z,gy);
    const n=Math.sin(-k.yaw), c=Math.cos(-k.yaw), q=k.sel?3.2:1, r=clamp(.16+z*.006,.16,.7)*(k.sel?1.9:1); for(const s of [-1,1]) R.glow(k.x+n*B.hl+c*s*B.hw*.74,y+(B.h||1)*.47,z-c*B.hl+n*s*B.hw*.74,r,2.6*q,2.4*q,2.05*q); if(k.kal>0) R.glow(k.x,y+.5,z,1.3,.1,1,.45); }
  for(const p of K.proj){ const z=cs-p.s; if(z>1&&z<95){ const g=GUC[p.ty==='kv'?'kars':p.ty].c; R.glow(p.x,p.y,z,.75,g[0]*4,g[1]*4,g[2]*4); } } for(const m of K.mines){ const z=cs-m.s; if(z>1&&z<90) R.glow(m.x,.3,z,.6,3,.8,.15); } }
function aynaCek(){ const m=K.me, ws=m.x, c=G.cam, e0=c.e, a0=c.a, f0=c.f, z0=AM.kutu(m.krt).hl*.55, n=Math.sin(m.psi)*.35, v={eye:[ws-n*z0,1.42+m.y+zemin(ws,m.s),z0],at:[ws-n*(z0+14),.95+m.y*.6+zemin(ws,m.s),z0+14],fov:.36,roll:0}, w=R.q>1?320:256; c.e=v.eye.slice(); c.a=v.at.slice(); c.f=v.fov; try{ if(R.aynaCiz(E,v,w,Math.round(w/AY.oran()),aynaSahne)) AY.var=1; } finally { c.e=e0; c.a=a0; c.f=f0; } }
AY.oran=()=>{ const r=AY.r; return r?clamp(r[2]/r[3],3,7):4.6; };
function aynaYer(){ const b=$('kRear'), t=performance.now(); if(AY.r&&t-AY.rT<600) return; AY.rT=t; const w=b.offsetWidth, h=b.offsetHeight, cw=R.canvas.clientWidth; if(w&&cw) AY.r=[(cw-w)/2,b.offsetTop,w,h,cw]; }
// aynanın yenileme aralığı gerçek kare süresine bağlıdır: 60 fps tutuyorsa 3 karede bir, tutmuyorsa kendini seyreltir. Oyunun kendi karesi her zaman önceliklidir
AY.ara=()=>{ const m=AY.ms||16.7, k=AY.k||3; if(++AY.say%45===0) AY.k=clamp(k+(m>17.5?1:m<16.9?-1:0),R.q>1?3:4,6); return AY.k||3; }; AY.say=0;
{ let t0=0; const e=kDraw; kDraw=function(v){ const m=K.me, t=performance.now(), d=t-t0; t0=t; if(d>4&&d<120) AY.ms=(AY.ms||16.7)*.95+d*.05; if(m&&K.view==='yaris') m.sel=selYan(t)?1:0; if(aynaAcik()){ aynaYer(); const ara=AY.ara(); if(AY.r&&(!AY.var||++AY.kare%ara===0)){ R.fp[3]=R.fp[7]=0; aynaCek(); } } else AY.var=0; e(v); farAyar(); }; }
// ---- selektör: bastığın karede yanar, bırakınca söner. Art arda basışların arasına kısa karanlık girer, her tık ayrı görünür. Basılı tutunca uzunlar açık kalır
const SEL={ bas:0, a:0, b:0 }; function selYan(t){ return t>=SEL.a&&(SEL.bas||t<SEL.b); }
function selBas(v){ const t=performance.now(); K.inp.sel=!!v; if(v){ SEL.a=!SEL.bas&&selYan(t)?t+34:t; SEL.bas=1; if(K.me) K.me.selL=1; } else { if(!SEL.bas) return; SEL.bas=0; SEL.b=Math.max(t,SEL.a)+(t-SEL.a<70?70:0); } Snd.role&&Snd.role(v); if(v&&navigator.vibrate) try{ navigator.vibrate(8); }catch(e){} }
{ const e=R.render; R.render=function(E,v){ e(E,v); if(AY.var&&aynaAcik()&&AY.r){ const [x,y,w,h,cw]=AY.r, k=R.w/cw; R.aynaBas(E,Math.round(x*k),Math.round(R.h-(y+h)*k),Math.round(w*k),Math.round(h*k),7*k); } }; }

// ---- korna: garajda seçilen korna sesi, odadaki herkes duyar
function korna(){ const m=K.me, t=performance.now(); if(!m||m.out||K.done||t-(K.korT||0)<420) return; K.korT=t; emit('H',m.id); }

// ---- envanter göstergesi: aracın hemen arkasında üç saydam göz. Göze dokununca o silah kullanılır ve göz boşalır
function envHud(m){ const E0=envHud.b||(envHud.b=[0,1,2].map(i=>$('kE'+i))); let ilk=0; for(let i=0;i<YUVA;i++){ const q=m.sl[i], b=E0[i]; let d='bos'; if(q){ ilk++; const g=q.g; d='hazir'; if(g==='avci') d=m.lok&&m.lok.t>=cg.avci.kilit?'hazir':'bekle'; else if(g==='emici'&&!emiciHedef(m)||g==='kalkan'&&m.kal>0||g==='kars'&&m.kars>0||g==='yukleme'&&m.yuk>0) d='bekle'; else if(g==='lider'){ const h=liderBul(m); if(!h||!liderHazir(h)) d='bekle'; } }
    const v=(q?q.g+(q.g==='uclu'?q.n:''):'')+d+(q&&i===m.si?1:0); if(b._v===v) continue; const es=b._g; b._v=v; b._g=q?q.g:null; b.dataset.d=d; b.classList.toggle('sec',!!q&&i===m.si); if(es!==b._g){ b.firstElementChild.innerHTML=q?'<svg viewBox="0 0 48 48">'+ICON[q.g]+'</svg>':''; b.style.setProperty('--r',q?GUC[q.g].css:'rgba(255,255,255,.35)'); b.setAttribute('aria-label',q?GUC[q.g].ad+' kullan':'Boş göz '+(i+1)); if(q){ b.classList.remove('yeni'); void b.offsetWidth; b.classList.add('yeni'); } } tx2(b.lastElementChild,q?(q.g==='uclu'?'x'+q.n:GUC[q.g].kis):''); } }

// ---- dik tutulan telefonda sahne 90 derece dönüktür; tarayıcının kendi kaydırması yönü karıştırır. Burada kaydırma sahnenin kendi eksenlerinde ve tek yönde yapılır
{ const KS='.kay,#gC,#gT,#sOto,#krQ,#bil,.lig,.semt,#kres .sg1'; let d=null, h=0, tik=0;
  const bul=(e,yat)=>{ for(let q=e;q&&q.id!=='stage';q=q.parentElement) if(q.matches&&q.matches(KS)){ if(yat?q.scrollWidth>q.clientWidth+2&&/(auto|scroll|hidden)/.test(getComputedStyle(q).overflowX):q.scrollHeight>q.clientHeight+2&&/(auto|scroll|hidden)/.test(getComputedStyle(q).overflowY)) return q; } return null; };
  const kay=(o,yat,v)=>{ if(yat) o.scrollLeft+=v; else o.scrollTop+=v; };
  addEventListener('touchstart',e=>{ cancelAnimationFrame(h); d=null; if(!FS.yan||e.touches.length>1||!e.target.closest||e.target.closest('#khud')) return; const t=e.touches[0]; if(!e.target.closest(KS)) return; d={x:sX(t),y:sY(t),el:e.target,e:null,yat:0,v:0,t:performance.now()}; },{passive:true,capture:true});
  addEventListener('touchmove',e=>{ if(!d||e.touches.length>1) return; const t=e.touches[0], x=sX(t), y=sY(t), dx=x-d.x, dy=y-d.y; if(d.e===null){ if(Math.hypot(dx,dy)<7) return; d.yat=Math.abs(dx)>Math.abs(dy)?1:0; if(d.yat&&d.el.type==='range'){ d=null; return; } d.e=bul(d.el,d.yat)||false; d.x=x; d.y=y; if(e.cancelable) e.preventDefault(); return; } if(e.cancelable) e.preventDefault(); if(!d.e) return; const n=performance.now(), q=d.yat?d.x-x:d.y-y; kay(d.e,d.yat,q); d.v=d.v*.55+q/Math.max(4,n-d.t)*.45; d.t=n; d.x=x; d.y=y; },{passive:false,capture:true});
  const son=()=>{ if(!d) return; const o=d; d=null; if(o.e===null) return; tik=performance.now(); if(!o.e||performance.now()-o.t>70||Math.abs(o.v)<.08) return; let v=clamp(o.v,-3.2,3.2), t0=performance.now(); const adim=t=>{ const dt=Math.min(40,Math.max(1,t-t0)); t0=t; kay(o.e,o.yat,v*dt); v*=Math.exp(-dt/320); if(Math.abs(v)>.02) h=requestAnimationFrame(adim); }; h=requestAnimationFrame(adim); };
  addEventListener('touchend',son,true); addEventListener('touchcancel',()=>{ d=null; },true);
  addEventListener('click',e=>{ if(performance.now()-tik<90){ e.stopPropagation(); e.preventDefault(); } },true); }
