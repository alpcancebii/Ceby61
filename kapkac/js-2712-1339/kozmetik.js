'use strict';
// Kişiselleştirme. Hepsi görsel: hiçbiri hız veya güç vermez.
const KZ={ fin:[{ad:'Parlak',r:0,c:0},{ad:'Metalik',r:1,c:300},{ad:'Mat',r:1,c:300}],
 jant:[{ad:'Krom',r:0,c:0,h:'#dfe4ea',v:[1,1,1]},{ad:'Altın',r:1,c:350,h:'#ffc93e',v:[1.5,.95,.25]},{ad:'Kırmızı',r:1,c:250,h:'#e0342c',v:[1.7,.18,.15]},{ad:'Mavi',r:1,c:250,h:'#3a8bff',v:[.25,.65,1.8]},{ad:'Siyah',r:1,c:250,h:'#26262c',v:[.18,.18,.2]},{ad:'Pembe',r:2,c:450,h:'#f0559c',v:[1.7,.4,1.1]}],
 neon:[{ad:'Yok',r:0,c:0,h:'#3a2b24'},{ad:'Mavi neon',r:1,c:400,h:'#3a8bff',v:[.15,.6,2.2]},{ad:'Mor neon',r:1,c:400,h:'#a24bff',v:[1.1,.2,2.2]},{ad:'Yeşil neon',r:1,c:400,h:'#35e06a',v:[.15,2,.5]},{ad:'Kırmızı neon',r:1,c:400,h:'#ff3527',v:[2.3,.15,.1]},{ad:'Gökkuşağı',r:3,c:1600,h:'linear-gradient(90deg,#f33,#fc3,#3f6,#39f,#a3f)',v:0}],
 spo:[{ad:'Fabrika',r:0,c:0},{ad:'Düz kanat',r:1,c:300},{ad:'Çift kat',r:2,c:600},{ad:'Kırlangıç',r:2,c:700}],
 sus:[{ad:'Yok',r:0,c:0},{ad:'Nazar',r:0,c:100},{ad:'Simit',r:1,c:250},{ad:'Taç',r:2,c:900},{ad:'Bayrak',r:1,c:250},{ad:'Mini çaydanlık',r:2,c:600}],
 dum:[{ad:'Beyaz',r:0,c:0,h:'#d9d4cc',v:0},{ad:'Kırmızı',r:1,c:250,h:'#ff5a4a',v:[1,.18,.12]},{ad:'Mavi',r:1,c:250,h:'#4db4ff',v:[.15,.45,1]},{ad:'Sarı',r:1,c:250,h:'#ffc84a',v:[1,.7,.1]},{ad:'Pembe',r:2,c:400,h:'#f0559c',v:[1,.25,.6]}],
 kor:[{ad:'Standart',r:0,c:0},{ad:'Üç nota',r:1,c:200},{ad:'Havalı',r:1,c:300},{ad:'Kamyon',r:1,c:300},{ad:'Bip bip',r:0,c:50}],
 zaf:[{ad:'Zıpla',r:0,c:0},{ad:'Burnunu kaldır',r:1,c:300},{ad:'Kendi etrafında dön',r:1,c:300},{ad:'Takla at',r:2,c:700}] };
const KZK=['fin','jant','neon','spo','sus','dum','kor','zaf'], KZA={fin:'Kaplama',jant:'Jant',neon:'Neon',spo:'Spoyler',sus:'Süs',dum:'Duman',kor:'Korna',zaf:'Zafer'};
Sv.kz=store.get('kz',[]); Sv.kzo=store.get('kzo',{}); Sv.plaka=store.get('plaka','34 KPK 61'); Sv.zor=store.get('zor',1);
KZK.forEach((q,i)=>{ Sv['z_'+q]=idx(Sv.kz[i],KZ[q].length); Sv['zo_'+q]=Array.isArray(Sv.kzo[q])?Sv.kzo[q]:[0]; });
const kzPack=()=>KZK.map(q=>Sv['z_'+q]), kzTemiz=a=>KZK.map((q,i)=>idx(Array.isArray(a)?a[i]:0,KZ[q].length)), plakaTemiz=s=>txt(s,10).toUpperCase().replace(/[^A-ZÇĞİÖŞÜ0-9 ]/g,'').trim();
const kzRast=()=>KZK.map(q=>Math.random()<.45?0:(Math.random()*KZ[q].length)|0);
const _saveK=saveK; const kaydet=()=>{ _saveK(); Sv.kz=kzPack(); KZK.forEach(q=>Sv.kzo[q]=Sv['zo_'+q]); store.set('kz',Sv.kz); store.set('kzo',Sv.kzo); store.set('plaka',Sv.plaka); store.set('zor',Sv.zor); }; saveK=kaydet;
// garajdaki seçim önizlemesi dahil geçerli kozmetik
const kzSimdi=()=>KZK.map(q=>K.prev&&K.prev['z_'+q]!==undefined?K.prev['z_'+q]:Sv['z_'+q]);
// plaka dokusu: araç başına bir yuva
const Plk={}; function plakaYaz(slot,yazi){ const key='plaka'+slot; if(Plk[key]===yazi) return; Plk[key]=yazi; const tex=canvasTex(256,64,g=>{ g.fillStyle='#f4f4f0'; g.fillRect(0,0,256,64); g.fillStyle='#1b4fc4'; g.fillRect(0,0,30,64); g.fillStyle='#111'; g.font='900 44px Anton,Impact,sans-serif'; g.textAlign='center'; g.textBaseline='middle'; let s=44; while(g.measureText(yazi).width>210&&s>20) g.font='900 '+(--s)+'px Anton,Impact,sans-serif'; g.fillText(yazi,143,35); g.strokeStyle='#111'; g.lineWidth=4; g.strokeRect(2,2,252,60); },{wrap:false}); const m=R.mesh[key]; if(m){ gl.deleteTexture(m.mat.tex); m.mat.tex=tex; return; } const b=new PB(); texQuad(-.2,-.05,.2,.05,0,0,0,1,1,b); b.add(key,{kind:4,r:.4,tex,shadow:false,refl:false}); }
// drawKart sarmalayıcı: kozmetik parçalar
const _drawKart=drawKart; drawKart=function(o){ const z=o.kz; _drawKart(o); if(!z) return; if(vorxMu(o.krt)) return vxSus(o,z); const [,,ne,sp,su]=z, {yaw=0}=o; if(o.flip) return; const M=trs(o.x,o.y+(o.hv||0),o.z,yaw,o.s||1,(o.pitch||0)+(o.bp||0),(o.roll||0)+(o.br||0)), t=G.t0||0; const fin=z[0], pc=(PNT[o.pnt]||PNT[0])[1];
  if(sp) R.add('sp'+sp,M,[...pc,1],[0,0,o.flash||0,fin]); if(su){ const p=xf(M,[0,su===4?.45:.62,-.92]), n=[,'nazar','w_simit','a_tac','bayrak','w_cyd'][su]; R.add(n,trs(p[0],p[1],p[2],su===4?yaw:t*1.6,[,.32,.62,.85,.5,.45][su],su===2?1.2:0),ONE,[.5,0,0,0]); }
  if(ne&&o.z>-60){ let c=KZ.neon[ne].v; if(!c){ const h=t*1.7; c=[1.1+Math.sin(h),1.1+Math.sin(h+2.1),1.1+Math.sin(h+4.2)]; } R.glows.push(o.x,.05+(o.y||0),o.z,1.35,c[0]*.5,c[1]*.5,c[2]*.5,-1,0,1.35,0,1); }
  if(o.plk!==undefined&&R.mesh['plaka'+o.plk]&&o.z>-22){ const p=xf(M,[0,.27,1.13]); R.add('plaka'+o.plk,trs(p[0],p[1],p[2],yaw,(o.s||1)*1.15),ONE,[.18,0,0,0]); } };

// VORX R4 kapalı gövde: neon, süs ve plaka kendi yerine oturur; spoiler ve cila takılmaz (araç kendi spoyleri ve kendi malzemesiyle gelir)
function vxSus(o,z){ if(o.flip) return; const M=vxM(o,vxGovde(o)), [,,ne,,su]=z, yaw=o.yaw||0, t=G.t0||0, S=VX.s;
  if(su){ const p=xf(M,[0,(su===4?.78:1.02),-1.45]), n=[,'nazar','w_simit','a_tac','bayrak','w_cyd'][su]; R.add(n,trs(p[0],p[1],p[2],su===4?yaw:t*1.6,[,.32,.62,.85,.5,.45][su],su===2?1.2:0),ONE,[.5,0,0,0]); }
  if(ne&&o.z>-60){ let c=KZ.neon[ne].v; if(!c){ const h=t*1.7; c=[1.1+Math.sin(h),1.1+Math.sin(h+2.1),1.1+Math.sin(h+4.2)]; } R.glows.push(o.x,.05+(o.y||0),o.z,1.45,c[0]*.5,c[1]*.5,c[2]*.5,-1,yaw,1.95,0,1); }
  if(o.plk!==undefined&&R.mesh['plaka'+o.plk]&&o.z>-22)R.add('plaka'+o.plk,vxCarp(M,trs(...VX.plk,0,1/S)),ONE,[.18,0,0,0]); }
VX.plk=[0,.52,2.26];
