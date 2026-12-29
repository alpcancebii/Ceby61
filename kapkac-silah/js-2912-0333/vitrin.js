'use strict';
// Menü sahnesi: gerçek pistin bir köşesinde, yağmur sonrası mavi saatte duran seçili otomobil. Yarış pistiyle aynı şehir verisi kullanılır, ikinci bir sahne belleğe alınmaz.
// Kamera sabittir; yalnız ekran değişince yumuşakça yer değiştirir. Aracı oyuncu parmağıyla çevirir.
const VT={ mod:'ana', gec:0, rot:0, son:0, s:BEN===7?VTS_ATA():4070,
  olcek:1.30, // sokakla gerçek orantı: yarıştaki araçlar 0,7 ölçeklidir
  // [göz xyz, bakış xyz, açı, araç x, araç yön]
  K:{ ana:[[.62,.84,-4.95],[2.70,.70,0],.63,1.75,-.30], lobi:[[-.75,1.10,-4.9],[.10,.66,0],.74,1.75,Math.PI-.10], gar:[[.60,.92,-5.3],[.98,.60,0],.72,1.75,-.42] },
  ENV:{ night:1, wet:.66, lamp:1.42, exp:1.34, zen:[.020,.046,.175], hor:[.46,.20,.15], glow:[.95,.36,.13], sunCol:[.03,.025,.04], gnd:[.055,.05,.075], fog:[.15,.095,.14], fogD:.0046, star:.12, rain:0, ray:0, sat:1.05, bloom:.40 } };
function VTS_ATA(){ return 900; }
const vtMi=()=>K.on&&(K.view==='garaj'||K.view==='lobi');
{ const e=envAt; envAt=function(d,t){ const E=e(d,t); if(vtMi()) Object.assign(E,VT.ENV); return E; }; }
function vtMod(m){ if(VT.mod!==m){ VT.mod=m; VT.gec=G.t0||0; VT.rot=0; VT.v=0; } }
// ekran oranı ne olursa olsun araç aynı yatay yeri kaplasın
function vtKam(){ const q=VT.K[VT.mod]||VT.K.ana, c=R.canvas, asp=c.clientWidth/Math.max(1,c.clientHeight), k=asp<1?1.5:clamp(2.164/asp,.90,1.6); return {e:q[0],a:q[1],f:2*Math.atan(Math.tan(q[2]/2)*k),x:q[3],y:q[4]}; }
{ const e=kCam; kCam=function(dt){ if(!vtMi()) return e(dt); const q=vtKam(), c=G.cam, u=VT.kes?999:5.5; VT.kes=0; for(let i=0;i<3;i++){ c.e[i]=damp(c.e[i],q.e[i],u,dt); c.a[i]=damp(c.a[i],q.a[i],u,dt); } c.f=damp(c.f,q.f,u,dt); VT.x=VT.x===undefined||u>99?q.x:damp(VT.x,q.x,u,dt); const y0=VT.y===undefined||u>99?q.y:VT.y; VT.y=y0+(q.y-y0)*(1-Math.exp(-u*dt)); return {eye:c.e.slice(),at:c.a.slice(),fov:c.f,roll:0}; }; }
// başlangıç çizgisi: damalı bant, asfalta yatık
function vtKur(){ if(R.mesh.basC) return; const b=new PB(), W=4.6; b.quad([-W,0,.45],[W,0,.45],[W,0,-.45],[-W,0,-.45],[[0,1],[1,1],[1,0],[0,0]]); b.add('basC',{kind:4,r:.6,shadow:false,refl:false,tex:canvasTex(1024,100,g=>{ for(let i=0;i<20;i++) for(let j=0;j<2;j++){ g.fillStyle=(i+j)%2?'#d9d9d6':'#0c0c0e'; g.fillRect(i*51.2,j*50,52,50); } for(let i=0;i<900;i++){ g.fillStyle='rgba(30,30,34,'+Math.random()*.35+')'; g.fillRect(Math.random()*1024,Math.random()*100,1+Math.random()*7,1+Math.random()*3); } },{wrap:false})}); }
// arka planda az sayıda, yavaş akan trafik: gelen şeritte farlar, giden şeritte stoplar
const VTT=['sedan','taksi','hatch','suv','alman','klasik'].map((t,i)=>({t,h:{},f:i*31+hash(i*7.7)*14,v:7.5+hash(i*3.1)*2.5,y:i%2,c:[[.55,.55,.54],[.86,.50,.03],[.03,.05,.16],[.02,.02,.024],[.28,.012,.012],[.30,.31,.33]][i]}));
function vtTrafik(t){ if(R.q<1) return; for(const o of VTT){ const L=186, u=(o.f+o.v*t)%L, z=o.y?168-u:u-18, d=o.y?-1:1, x=o.y?-1.9:-4.6; if(z<14) continue; const sol=Math.min(clamp((z-14)/10,0,1),clamp((168-z)/20,0,1)); if(sol<.02) continue; const s=R.s0-z, p=TR.nokta(s,x,0), f=TR.cerceve(s), a=Math.atan2(f.sin,-f.cos)+(o.y?0:Math.PI); AR.hareketli.push({h:o.h,t:o.t,olc:1,x:p[0],y:p[1],z:p[2],a,c:o.c,f:3,far:3,fr:0,si:0,so:sol,yn:0,yt:0,dr:0,tk:d*o.v*t/.32,et:0}); R.decal(x,z,1.05,2.4,.8*sol); if(o.y) for(const q of [-.62,.62]){ R.glow(x+q,.68,z-2.3,.34,1.9*sol,1.75*sol,1.45*sol); R.glows.push(x+q,.05,z-5.2,.8,.34*sol,.30*sol,.24*sol,-1,0,2.6,0,1); } } }
const vtArac=()=>{ const p=K.prev||{}, krt=p.krt??Sv.krt; return {krt,pnt:p.pnt??(p.krt!==undefined?AM.boyaOf(p.krt):Sv.pnt)}; };
{ const e=kDraw; kDraw=function(view){ if(!vtMi()) return e(view); vtKur(); if(!AR.hazir) arKur(); R.begin(); R.prep(E,view); const t=G.t0; drawStreet(E,26); vtTrafik(t); if(!VT.tut&&Math.abs(VT.v||0)>.001){ VT.rot+=VT.v/60; VT.v*=.94; }
    const a=vtArac(), g=AM.glb(a.krt), v=AM.ciz3(a.krt), B=AM.kutu(a.krt), k=VT.olcek, lobi=VT.mod==='lobi', yaw=VT.y+VT.rot, x=VT.x;
    AM.gerekli(); if(!g||v){ drawKart({x,y:0,z:0,yaw,s:k,krt:a.krt,pnt:a.pnt,kz:kzSimdi(),plk:9,fren:lobi?.55:0,spin:0,steer:VT.mod==='ana'?-.55:0});
      const c=Math.abs(Math.cos(yaw)),n=Math.abs(Math.sin(yaw)); R.decal(x,0,(B.hw*c+B.hl*n)*k*1.06,(B.hl*c+B.hw*n)*k*1.04,.95); R.decal(x,0,(B.hw*c+B.hl*n)*k*.86,(B.hl*c+B.hw*n)*k*.86,.8);
    }
    if(lobi) R.add('basC',trs(0,.028,3.6,0,1),ONE,[.10,0,0,0]); packPx(); }; }
// ---- pist seçimi: menü ekranları yarış pistinde yaşar, eski düz sokak yalnız Koşu oyununda kullanılır
function vtAc(gorunum){ const pi=trkPi(BEN); if(PIST.i!==pi) pistSec(pi); if(!G.gv){ resetGame(); G.dist=-1; } G.pas=0; G.near=false; G.policeZ=18; G.gv.phase='none'; G.hurt=0; G.shake=0; if(G.dist!==VT.s||K.view!=='garaj'&&K.view!=='lobi'||!K.on){ G.dist=VT.s; resetStreet(); VT.kes=1; Px.length=0; } K.on=true; G.state='kart'; K.view=gorunum; K.done=false; K.pod=0; K.finShown=0; K.cs=0; K.karts=[]; K.proj=[]; K.mines=[]; }
// parmakla inceleme
function vtDokun(e0){ let p=null; e0.addEventListener('pointerdown',e=>{ if(e.target.closest('button,input,.scroll,a,.pnl')) return; p=sX(e); VT.tut=1; VT.v=0; }); e0.addEventListener('pointermove',e=>{ if(p===null) return; const x=sX(e), d=(x-p)*.0095; p=x; VT.rot+=d; VT.v=VT.v*.5+d*30; }); for(const n of ['pointerup','pointercancel','pointerleave']) e0.addEventListener(n,()=>{ p=null; VT.tut=0; }); }
