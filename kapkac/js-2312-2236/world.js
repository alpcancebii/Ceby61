'use strict';
// Zaman/hava döngüsü, sokak yerleşimi, parçacıklar.
const MOODS = [
 {n:'golden', az:-.24,el:.50,v:[-.10,.15], sunCol:[6.6,4.1,2.0], zen:[.12,.22,.52], hor:[.70,.44,.34], glow:[.95,.46,.14], gnd:[.27,.20,.17], fog:[.56,.36,.27], fogD:1/185, wet:.30, night:0, lamp:0, star:0, rain:0, exp:.74, ray:.5, sat:1.12, lift:[.0,.008,.03], gain:[1.03,1.0,.96]},
 {n:'kizil', az:-.18,el:.40,v:[-.05,.085], sunCol:[6.4,2.5,.95], zen:[.12,.10,.34], hor:[.62,.20,.21], glow:[1.35,.36,.09], gnd:[.24,.15,.17], fog:[.46,.19,.20], fogD:1/170, wet:.34, night:.4, lamp:.35, star:0, rain:0, exp:.8, ray:.6, sat:1.14, lift:[.02,.0,.045], gain:[1.04,.98,.97]},
 {n:'mavi', az:.3,el:.62,v:[.05,.05], sunCol:[.55,.68,1.35], zen:[.022,.05,.17], hor:[.20,.19,.36], glow:[.42,.20,.22], gnd:[.045,.05,.085], fog:[.13,.13,.25], fogD:1/160, wet:.55, night:.9, lamp:1, star:.5, rain:0, exp:1.15, ray:.15, sat:1.12, lift:[.0,.006,.035], gain:[1.02,.99,1.02]},
 {n:'gece', az:.35,el:.7,v:[.07,.2], sunCol:[.32,.45,.85], zen:[.008,.016,.05], hor:[.055,.07,.13], glow:[.10,.12,.18], gnd:[.030,.032,.05], fog:[.045,.055,.10], fogD:1/130, wet:1, night:1, lamp:1.15, star:.15, rain:1, exp:1.35, ray:.0, sat:1.1, lift:[.0,.008,.03], gain:[1.02,1.0,1.0]},
 {n:'safak', az:.26,el:.42,v:[.10,.10], sunCol:[5.2,3.1,2.4], zen:[.18,.27,.58], hor:[.72,.46,.48], glow:[.95,.42,.28], gnd:[.26,.21,.23], fog:[.54,.38,.42], fogD:1/160, wet:.75, night:.12, lamp:.1, star:0, rain:0, exp:.78, ray:.7, sat:1.1, lift:[.015,.0,.035], gain:[1.02,1.0,1.0]} ];
const SEMT_LEN=650;
const mixv=(a,b,t)=>Array.isArray(a)?a.map((x,i)=>lerp(x,b[i],t)):lerp(a,b,t);
const dirOf=(az,el)=>[Math.sin(az)*Math.cos(el),Math.sin(el),-Math.cos(az)*Math.cos(el)];
function envAt(dist,t){ const k=dist/SEMT_LEN, i=Math.floor(k), f=smooth(.72,1,k-i); const a=MOODS[i%MOODS.length], b=MOODS[(i+1)%MOODS.length]; const E={}; for(const q in a) if(q!=='n') E[q]=mixv(a[q],b[q],f);
  E.sun=dirOf(E.az,E.el); E.sunV=dirOf(E.v[0],E.v[1]); E.scroll=dist; E.t=t; E.pas=0; E.bend=[Math.sin(dist*.0033)*.00115+Math.sin(dist*.0011+1)*.0006,.00062]; E.pl=new Float32Array(12); E.pc=new Float32Array(9); E.bloom=lerp(.28,.55,E.night); return E; }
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
const SP=-165;
const Str={ deco:[], cur:{L:34,R:34}, propIn:0, last:'' };
const TINT={ bld2:[[1,1,1],[1.05,.82,.72],[.95,.98,.9],[1.08,.98,.72],[.86,.92,1.02]], bld3:[[1,1,1],[1.1,.92,.66],[.82,.9,.86],[1.02,.78,.74],[.95,.95,1]], bld4:[[1,1,1],[1.12,1,.92],[.9,1,1.12],[1.1,.9,.86]], bld1:[[1,1,1]] };
const BS={bld1:.15,bld2:.19,bld3:.19,bld4:.19};
const CLOTH=[[.62,.08,.09],[.08,.2,.45],[.72,.66,.55],[.1,.32,.2],[.75,.42,.08],[.35,.12,.34],[.55,.6,.68],[.05,.05,.06],[.7,.3,.33]];
const PANTS=[[.05,.07,.13],[.22,.18,.13],[.05,.05,.055],[.3,.3,.32],[.12,.16,.26]];
function resetStreet(){ Str.deco=[]; Str.cur={L:34,R:34}; Str.propIn=0; for(let z=20;z>SP;z-=7) addProp(z); fillStreet(); }
function fillStreet(){ for(const s of ['L','R']) while(Str.cur[s]>SP-20){ let key; do key=pick(['bld1','bld2','bld3','bld4','bld2','bld3','bld4']); while(key===Str.last&&Math.random()<.8); Str.last=key; const m=R.mesh[key], sc=BS[key]*rand(.96,1.04), hy=key==='bld1'?1:rand(.82,1.16); const half=m.hi[2]*sc, gap=rand(.1,.9), z=Str.cur[s]-gap-half; Str.cur[s]=z-half; const L=s==='L'; const x=(L?-1:1)*(W.facade+m.hi[0]*sc); const t=pick(TINT[key]);
      Str.deco.push({k:key,x,y:.18,z,yaw:L?0:Math.PI,s:sc,sy:sc*hy,back:half,tint:[...t,1],par:[0,Math.random(),0,0]});
      if(key!=='bld1'&&Math.random()<.75) Str.deco.push({k:'shop'+((Math.random()*SIGNS.length)|0),x:L?-W.facade-.05:W.facade-1.05,y:4.1+rand(0,.8),z:z+half*rand(.5,.8)*(Math.random()<.5?1:-1),yaw:0,s:1,back:0,sign:1}); } }
function addProp(z){ const s=Math.random()<.5?-1:1, r=Math.random(), D=Str.deco; const add=(k,x,yaw,o={})=>D.push(Object.assign({k,x:s*(x+1.2),y:.18,z:z+rand(-1.5,1.5),yaw,s:1,back:1.5},o)); const face=s<0?Math.PI/2:-Math.PI/2;
  if(r<.16) add('bench',7.1,face); else if(r<.3) add('planter',7.2,Math.PI/2); else if(r<.38) add('bin',7,0); else if(r<.45) add('simit',7.4,s<0?0:Math.PI,{s:.021}); else if(r<.5) add('busstop',7.6,face); else if(r<.57) add('cat',rand(6.6,8.6),rand(0,6.28),{s:.85}); else ped(s*rand(7.8,10.6),z); if(Math.random()<.55) ped(-s*rand(7.8,10.6),z+rand(-2,2)); }
function ped(x,z){ const walk=Math.random()<.82, dir=Math.random()<.5?1:-1; const c=pick(CLOTH),p=pick(PANTS); Str.deco.push({k:'_ped',x,y:.18,z,yaw:walk?(dir>0?0:Math.PI):rand(0,6.28),s:.0197*rand(.9,1.03),vz:walk?dir*rand(1,1.6):0,ph:rand(0,9),walk,c:[...c,1],p:[...p,1],back:1}); }
function stepStreet(dt,dz,keep=14){ for(const d of Str.deco) d.z+=dz+(d.vz||0)*dt; Str.cur.L+=dz; Str.cur.R+=dz; Str.deco=Str.deco.filter(d=>d.z-d.back<keep); fillStreet(); Str.propIn-=dz; if(Str.propIn<=0){ addProp(SP); Str.propIn=rand(4.5,9); } }
function drawStreet(E,camZ){
  for(const d of Str.deco){ if(d.z-d.back>camZ+1.5) continue; if(Math.abs(d.x)<10.3&&kesIci(d.x,d.z)) continue; const far=d.z<-36; if(d.k==='_ped'){ if(d.z>-85) drawChar('haktan',d.walk?'walk':'wait',E.t*(d.walk?1.05:1)+d.ph,trs(d.x,d.y,d.z,d.yaw,d.s),d.c,d.p,null,0,0,d.z<-13); if(d.z>-40) R.decal(d.x,d.z,.55,.5,.5,.2); continue; }
    if(d.sign&&d.z<-110) continue; R.add(d.k,trs(d.x,d.y,d.z,d.yaw,d.s,0,0,d.sy||d.s),d.tint,d.par||(d.sign?[.12+E.night*1.5,0,0,0]:[1,0,0,0]),far); if(d.k!=='_ped'&&d.back===1.5&&d.z>-40) R.decal(d.x,d.z,1.1,1.1,.5,.2); }
  const s=E.scroll; for(let k=Math.floor((s-10)/24);(k+.5)*24-s<150;k++){ const zl=s-(k+.5)*24, zt=s-k*24; for(const sd of [-1,1]){ const h=hash(k*2+(sd>0?1:0)+3.3); if(zl<camZ+1&&!kesIci(sd*6.4,zl)){ R.add('lamp',trs(sd*6.4,.18,zl,sd<0?0:Math.PI,1),ONE,[.25+E.lamp*3.2,0,0,0]); if(zl>-40) R.decal(sd*6.4,zl,.4,.4,.55,.2); if(E.lamp>.1&&zl>-100) R.glow(sd*5.45,5.36,zl,.85,1.1*E.lamp,.62*E.lamp,.26*E.lamp); }
      if(zt<camZ+5&&zt>-140&&!kesIci(sd*7.3,zt+h*2-1)){ const g=lerp(1,.8,h); R.add('tree',trs(sd*7.3,.12,zt+h*2-1,h*6.28,.078+h*.014,Math.sin(E.t*1.1+h*40)*.013,Math.sin(E.t*.83+h*23)*.013),[1.12*g,.92*g,.6+.35*h,1],ZERO,zt<-28); if(zt>-45) R.decal(sd*7.3,zt+h*2-1,.9,.9,.7,.2); } }
    if(k%2===0&&zt-6<camZ&&zt>-110) R.add('garland',trs(0,0,zt-6,0,1.115,0,0,1,1),ONE,[.7+E.night*2.6,0,0,0]); }
  const si=Math.max(1,Math.round((s+20)/SEMT_LEN)); for(const q of [si,si+1]){ const z=s-q*SEMT_LEN; if(z<camZ&&z>-155){ R.add('gantry',trs(0,0,z,0,1.27,0,0,1,1),ONE,[1,0,0,0]); R.add('semt'+(q%SEMT.length),trs(0,0,z,0,1),ONE,[.12+E.night*.7,0,0,0]); } }
}
function drawPasaj(E,z0,z1,camZ){ const s=E.scroll; for(let k=Math.floor((s-12)/8);k*8-s<150;k++){ const z=s-k*8; if(z>z0||z<z1) continue; R.add('pasaj',trs(0,0,z,0,1.3,0,0,1.1,1),ONE,[1.15,0,0,0]); for(const q of [-2,-6]) R.glow(0,5.55,z+q,.9,1,.6,.25); } }

// ---- karakter çizimi
function clip(name,an,t){ const a=ANIM[name][an]; let f=t*a.fps; if(a.loop) f=((f%a.frames)+a.frames)%a.frames; else f=clamp(f,0,a.frames-1.001); const i=Math.floor(f), j=a.loop?(i+1)%a.frames:Math.min(i+1,a.frames-1); return {i:a.start+i,j:a.start+j,u:f-i,a,f:i,g:j}; }
function drawChar(name,an,t,M,top=ZERO,bot=ZERO,an2=null,t2=0,mix=0,far=false){ const c=clip(name,an,t), d=mix>.001?clip(name,an2,t2):c; R.add(name,M,top,bot,far,[c.i,c.j,c.u,mix,d.i,d.j,d.u,0]); const h=(q)=>{ const A=q.a.hand[q.f]||[0,0,0],B=q.a.hand[q.g]||A; return [0,1,2].map(i=>lerp(A[i],B[i],q.u)); }; const a=h(c); return mix>.001?h(d).map((v,i)=>lerp(a[i],v,mix)):a; }
