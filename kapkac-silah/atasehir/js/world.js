'use strict';
// Zaman/hava döngüsü, sokak yerleşimi, parçacıklar.
const MOODS = [
 {n:'golden', az:-.24,el:.50,v:[-.10,.15], sunCol:[6.6,4.1,2.0], zen:[.12,.22,.52], hor:[.70,.44,.34], glow:[.95,.46,.14], gnd:[.27,.20,.17], fog:[.56,.36,.27], fogD:1/185, wet:.30, night:0, lamp:0, star:0, rain:0, exp:.74, ray:.5, sat:1.12, lift:[.0,.008,.03], gain:[1.03,1.0,.96]},
 {n:'kizil', az:-.18,el:.40,v:[-.05,.085], sunCol:[6.4,2.5,.95], zen:[.10,.14,.36], hor:[.60,.34,.24], glow:[1.25,.44,.10], gnd:[.24,.19,.16], fog:[.42,.28,.22], fogD:1/170, wet:.34, night:.4, lamp:.35, star:0, rain:0, exp:.8, ray:.6, sat:1.14, lift:[.01,.002,.025], gain:[1.03,.99,.97]},
 {n:'mavi', az:.3,el:.62,v:[.05,.05], sunCol:[.55,.68,1.35], zen:[.022,.05,.17], hor:[.20,.19,.36], glow:[.42,.20,.22], gnd:[.045,.05,.085], fog:[.13,.13,.25], fogD:1/160, wet:.55, night:.9, lamp:1, star:.5, rain:0, exp:1.15, ray:.15, sat:1.12, lift:[.0,.006,.035], gain:[1.02,.99,1.02]},
 {n:'gece', az:.35,el:.7,v:[.07,.2], sunCol:[.32,.45,.85], zen:[.008,.016,.05], hor:[.055,.07,.13], glow:[.10,.12,.18], gnd:[.030,.032,.05], fog:[.045,.055,.10], fogD:1/130, wet:1, night:1, lamp:1.15, star:.15, rain:1, exp:1.35, ray:.0, sat:1.1, lift:[.0,.008,.03], gain:[1.02,1.0,1.0]},
 {n:'safak', az:.26,el:.42,v:[.10,.10], sunCol:[5.2,3.1,2.4], zen:[.18,.27,.58], hor:[.72,.46,.48], glow:[.95,.42,.28], gnd:[.26,.21,.23], fog:[.54,.38,.42], fogD:1/160, wet:.75, night:.12, lamp:.1, star:0, rain:0, exp:.78, ray:.7, sat:1.1, lift:[.015,.0,.035], gain:[1.02,1.0,1.0]} ];
// CADDE 2.0 ek havalar: gündüz, mor akşam, yağmursuz gece
MOODS.push(
 {n:'mor', az:-.05,el:.34,v:[-.02,.045], sunCol:[3.5,1.9,1.45], zen:[.05,.095,.29], hor:[.38,.27,.32], glow:[1.05,.42,.22], gnd:[.14,.13,.14], fog:[.24,.20,.25], fogD:1/175, wet:.3, night:.68, lamp:.75, star:.15, rain:0, exp:.94, ray:.45, sat:1.12, lift:[.006,.004,.028], gain:[1.02,.99,.99]},
 {n:'aksam', az:.15,el:.6,v:[.1,.12], sunCol:[.62,.74,1.3], zen:[.012,.026,.095], hor:[.13,.12,.25], glow:[.26,.20,.24], gnd:[.045,.045,.07], fog:[.085,.09,.17], fogD:1/185, wet:.35, night:1, lamp:1.15, star:.9, rain:0, exp:1.28, ray:.08, sat:1.12, lift:[.0,.007,.035], gain:[1.02,1.0,1.02]},
 {n:'gun', az:.25,el:.85,v:[.2,.7], sunCol:[6.2,5.4,4.4], zen:[.10,.26,.62], hor:[.50,.62,.78], glow:[.34,.30,.22], gnd:[.27,.26,.24], fog:[.52,.62,.76], fogD:1/210, wet:.12, night:0, lamp:0, star:0, rain:0, exp:.84, ray:.12, sat:1.1, lift:[.0,.004,.02], gain:[1.01,1.0,1.0]} );
// yaz, cumartesi, 21.15: koyu lacivert gök, batı ufkunda son kızıllık, sıcak sokak ışığı
// Ataşehir akşamı: güneş yeni batmış, batıda sıcak kuşak, gök koyu lacivert; siluet okunur
MOODS.push({n:'atasehir', az:-1.9,el:.55,v:[-1.95,-.06], sunCol:[.16,.185,.29], zen:[.0155,.030,.080], hor:[.102,.100,.148], glow:[.42,.21,.11], gnd:[.036,.034,.040], fog:[.070,.070,.099], fogD:1/640, wet:.012, night:1, lamp:1.0, star:.4, rain:0, exp:1.42, ray:0, sat:1.06, lift:[.0,.005,.02], gain:[1.02,1.0,.99]});
MOODS.push({n:'cumartesi', az:.9,el:.55,v:[.62,.03], sunCol:[.11,.13,.21], zen:[.0105,.0205,.056], hor:[.074,.074,.112], glow:[.30,.14,.07], gnd:[.031,.029,.033], fog:[.056,.055,.076], fogD:1/440, wet:.012, night:1, lamp:1.05, star:.55, rain:0, exp:1.42, ray:0, sat:1.08, lift:[.0,.005,.022], gain:[1.02,1.0,.99]});
const MD=Object.fromEntries(MOODS.map((m,i)=>[m.n,i]));
// pist başına hava akışı; her adım yaklaşık 560 m'de yumuşakça değişir
const HAVA={ atasehir:['atasehir','atasehir','atasehir','atasehir','atasehir'], cumartesi:['cumartesi','cumartesi','cumartesi','cumartesi','cumartesi'], tur:['gun','gun','golden','golden','gun'], sahil:['golden','golden','kizil','mor','aksam'], aksam:['kizil','mor','mavi','aksam','aksam'], yagmur:['mavi','gece','gece','gece','mavi'], safak:['safak','safak','gun','gun','gun'], dis:['golden','kizil','mor','aksam','safak','gun'] };
const SEMT_LEN=650, GUNES=.62; // güneşin dünya yönü: denizin üstü
const mixv=(a,b,t)=>Array.isArray(a)?a.map((x,i)=>lerp(x,b[i],t)):lerp(a,b,t);
const dirOf=(az,el)=>[Math.sin(az)*Math.cos(el),Math.sin(el),-Math.cos(az)*Math.cos(el)];
function envAt(dist,t){ const Y=typeof K!=='undefined'&&K.on&&K.view==='yaris', L=Y?HAVA[TRK[K.trk].h]:HAVA.dis, md=Y?Math.max(0,dist-K.base):dist, k=md/(Y?(K.len>4000&&K.MD.race?K.len/4.7:560):1100), i=Math.floor(k), f=smooth(.45,1,k-i), q=j=>MOODS[MD[Y?L[Math.min(j,L.length-1)]:L[j%L.length]]]; const a=q(i), b=q(i+1); const E={}; for(const q in a) if(q!=='n') E[q]=mixv(a[q],b[q],f);
  E.sun=dirOf(GUNES+E.az,E.el); E.sunV=dirOf(GUNES+E.v[0],E.v[1]); E.scroll=dist; E.t=t; E.pas=0; E.pl=new Float32Array(20); E.pc=new Float32Array(15); E.bloom=lerp(.28,.55,E.night); const sh=TR.deniz(dist+40); E.fogD*=lerp(.85,.5,sh); E.nem=E.night*lerp(1/1150,1/560,sh)+E.rain/420; // kıyıda deniz nemi artar
  { const p=TR.nokta(dist,0,0); E.deniz=TR.kiyiUzak(p[0],p[2])>-760?1:0; } return E; }
const hash=n=>{ const x=Math.sin(n*127.1)*43758.5453; return x-Math.floor(x); };

// ---- parçacıklar
const Px=[]; const PMAX=300;
function px(o){ if(Px.length<PMAX) Px.push(Object.assign({x:0,y:0,z:0,vx:0,vy:0,vz:0,g:0,dr:0,s:.1,ds:0,r:1,gr:1,b:1,a:1,life:1,t:0,k:0,rot:0,vr:0,asp:1,add:0,flat:0,world:1},o)); }
function stepPx(dt,dz){ for(let i=Px.length-1;i>=0;i--){ const p=Px[i]; p.t+=dt; if(p.t>=p.life||p.z>9){ Px[i]=Px[Px.length-1]; Px.pop(); continue; } p.vy-=p.g*dt; const d=Math.exp(-p.dr*dt); p.vx*=d; p.vy*=d; p.vz*=d; p.x+=p.vx*dt; p.y+=p.vy*dt; p.z+=p.vz*dt+dz*p.world; p.s=Math.max(0,p.s+p.ds*dt); p.rot+=p.vr*dt; if(p.k===2){ p.x+=Math.sin(p.t*2.2+p.rot)*dt*.7; if(p.y<.04){ p.y=.04; p.vy=0; p.vr=0; } } } }
function packPx(){ const a=R.parts; a.length=0; const cz=G.cam.e[2], cx=G.cam.e[0], but=R.q>1?5:R.q>0?3.5:2.2, inv=1/Math.pow(Math.tan((G.cam.f||1)/2),2); let dolu=0; for(let i=Px.length-1;i>=0;i--){ const p=Px[i], d=cz-p.z; if(d<.4&&K.on&&K.view==='yaris'&&!K.inp.rear&&!K.rep&&!K.done) continue; const D=Math.max(.5,Math.hypot(d,p.x-cx)), mx=D*(p.k===3?1.1:.3), s=Math.min(p.s,mx), al=p.s*s/(D*D)*inv*.5*(p.k===5?.12:1); if(dolu+al>but&&al>.01) continue; dolu+=al; const yk=p.k===4?clamp((D-1.2)/2.4,0,1):1; const u=p.t/p.life, f=Math.min(1,(1-u)*2.5)*Math.min(1,u*12+.2); const al2=p.a*f*yk; a.push(p.x,p.y,p.z,s, p.r,p.gr,p.b,p.add?-al2:al2, p.rot,p.k===2?p.asp*Math.max(.25,Math.abs(Math.cos(p.t*3+p.rot))):p.asp,p.k,p.flat); } const g=R.glows; for(let i=0;i<g.length;i+=12) if(!g[i+11]){ const D=Math.max(.5,Math.hypot(cz-g[i+2],g[i]-cx)); if(g[i+3]>D*.42) g[i+3]=D*.42; } }
const Fx={
  coin(x,y,z){ for(let i=0;i<5;i++){ const a=rand(0,6.28); px({x,y,z,vx:Math.cos(a)*2.4,vy:Math.sin(a)*2.4+1,vz:rand(-1,1),g:5,s:rand(.07,.15),ds:-.12,r:3.4,gr:2.1,b:.5,life:.42,k:1,add:1,world:.25,vr:5}); } px({x,y,z,s:.2,ds:2.2,r:1.8,gr:1.1,b:.3,a:.7,life:.22,k:3,add:1,world:.2}); },
  dust(x,z,n=3,y=.08){ for(let i=0;i<n;i++) px({x:x+rand(-.2,.2),y,z:z+rand(-.1,.2),vx:rand(-.7,.7),vy:rand(.3,1),s:rand(.12,.24),ds:.9,r:.62,gr:.52,b:.42,a:.16,life:rand(.35,.6),k:4,rot:rand(0,6),world:.7}); },
  sparks(x,y,z,n=22,c=[4,2.2,.7]){ for(let i=0;i<n;i++) px({x,y,z,vx:rand(-5,5),vy:rand(1,6.5),vz:rand(-7,2),g:15,s:rand(.03,.075),r:c[0],gr:c[1],b:c[2],life:rand(.35,.8),k:0,add:1,world:.5}); for(let i=0;i<7;i++) px({x,y:y*.6,z,vx:rand(-2,2),vy:rand(.4,2),s:.3,ds:1.7,r:.4,gr:.36,b:.34,a:.28,life:.8,k:4,rot:rand(0,6),world:.6}); },
  burst(x,y,z,c,n=26){ for(let i=0;i<n;i++){ const a=rand(0,6.28),b=rand(-1,1.4); px({x,y,z,vx:Math.cos(a)*4,vy:b*4,vz:Math.sin(a)*4,dr:3,s:rand(.06,.15),r:c[0],gr:c[1],b:c[2],life:rand(.4,.8),k:1,add:1,world:.1,vr:4}); } px({x,y,z,s:.4,ds:7,r:c[0]*.5,gr:c[1]*.5,b:c[2]*.5,life:.35,k:3,add:1,world:.1}); },
  confetti(x,y,z,n=60){ const C=[[1,.75,.1],[.9,.12,.14],[.15,.5,.95],[.95,.95,.9],[.2,.75,.35]]; for(let i=0;i<n;i++){ const c=pick(C); px({x,y,z,vx:rand(-4,4),vy:rand(2,7.5),vz:rand(-5,1),g:6,dr:1.4,s:rand(.05,.09),r:c[0],gr:c[1],b:c[2],life:rand(1.2,2.2),k:6,rot:rand(0,6),vr:rand(-9,9),world:.25}); } }
};
let leafAcc=0;
function ambientPx(E,dt,speed,pas){ if(pas) return; leafAcc+=dt*(E.rain>.3?0:3+speed*.32); while(leafAcc>1){ leafAcc--; const c=pick([[.85,.42,.06],[.72,.24,.05],[.8,.6,.12],[.45,.4,.08]]); const l=lerp(1,.25,E.night); px({x:rand(-10,10),y:rand(4,8),z:rand(-46,-8),vx:rand(-.6,.9),vy:rand(-1.3,-.6),s:rand(.09,.17),r:c[0]*l,gr:c[1]*l,b:c[2]*l,life:6,k:2,rot:rand(0,6),vr:rand(-2,2)}); }
  if(E.rain>.05&&Px.length<210){ const n=Math.round(E.rain*(R.q>1?170:100)*dt+Math.random()); for(let i=0;i<n;i++) px({x:rand(-7,7),y:rand(5,8.5),z:rand(-24,2),vx:-.7,vy:-15,s:rand(.3,.5),r:.5,gr:.6,b:.8,a:.32*E.rain,life:.55,k:5,asp:1,add:1,world:.8,rot:-.04}); } }

// ---- sokak
const W={ laneX:[-3.6,-1.2,1.2,3.6], roadHalf:5.1, facade:11.6 };
const SP=-165, Str={ deco:[1] };
const TINT={ bld2:[[1,1,1],[1.05,.82,.72],[.95,.98,.9],[1.08,.98,.72],[.86,.92,1.02]], bld3:[[1,1,1],[1.1,.92,.66],[.82,.9,.86],[1.02,.78,.74],[.95,.95,1]], bld4:[[1,1,1],[1.12,1,.92],[.9,1,1.12],[1.1,.9,.86]], bld1:[[1,1,1]] };
const BS={bld1:.15,bld2:.19,bld3:.19,bld4:.19};
const CLOTH=[[.62,.08,.09],[.08,.2,.45],[.72,.66,.55],[.1,.32,.2],[.75,.42,.08],[.35,.12,.34],[.55,.6,.68],[.05,.05,.06],[.7,.3,.33]];
const PANTS=[[.05,.07,.13],[.22,.18,.13],[.05,.05,.055],[.3,.3,.32],[.12,.16,.26]];
const resetStreet=()=>{}, stepStreet=()=>{}; // sokak artık sabit bir dünya: bkz. dunya.js
function drawPasaj(E,z0,z1,camZ){ const s=E.scroll; for(let k=Math.floor((s-12)/8);k*8-s<150;k++){ const z=s-k*8; if(z>z0||z<z1) continue; R.add('pasaj',trs(0,0,z,0,1.3,0,0,1.1,1),ONE,[1.15,0,0,0]); for(const q of [-2,-6]) R.glow(0,5.55,z+q,.9,1,.6,.25); } }

// ---- karakter çizimi
function clip(name,an,t){ const a=ANIM[name][an]; let f=t*a.fps; if(a.loop) f=((f%a.frames)+a.frames)%a.frames; else f=clamp(f,0,a.frames-1.001); const i=Math.floor(f), j=a.loop?(i+1)%a.frames:Math.min(i+1,a.frames-1); return {i:a.start+i,j:a.start+j,u:f-i,a,f:i,g:j}; }
function drawChar(name,an,t,M,top=ZERO,bot=ZERO,an2=null,t2=0,mix=0,far=false){ const c=clip(name,an,t), d=mix>.001?clip(name,an2,t2):c; R.add(name,M,top,bot,far,[c.i,c.j,c.u,mix,d.i,d.j,d.u,0]); const h=(q)=>{ const A=q.a.hand[q.f]||[0,0,0],B=q.a.hand[q.g]||A; return [0,1,2].map(i=>lerp(A[i],B[i],q.u)); }; const a=h(c); return mix>.001?h(d).map((v,i)=>lerp(a[i],v,mix)):a; }
