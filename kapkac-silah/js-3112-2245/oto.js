'use strict';
// Oyunun merkezinde yalnız otomobil var: sürücü modeli çizilmez. Eski açık kartlar (kimlik, fiyat, güç değerleri ve sahiplik aynı) kapalı gövdeli otomobillere bağlandı.
// Aracın bütün parçaları tek dünya dönüşümünden türetilir (bkz. R.bagli): plaka, teker, far ve stop gövdeden ayrı yön almaz.
const GOVDE={ klasik:['klasik',.75,'Klasik 72'], taksi:['taksi',.72,'Cadde Taksi'], tosba:['hatch',.74,'Tosba Hatch'], simit:['ticari',.72,'Esnaf Van'], vapur:['suv',.70,'Boğaz SUV'], roket:['kupe',.735,'Roket GT'], sedan:['modif',.745,'Modifiye Hatch'], dolmus:['ticari',.76,'Dolmuş Van'], polis:['alman',.705,'Ekip Sedan'], kurye:['hatch',.70,'Kurye Hatch'], cop:['suv',.74,'Ağır Arazi'], caya:['klasik',.72,'Çaycı 78'], tekne:['kupe',.72,'Marina Kupe'], minibus:['ticari',.74,'Minibüs Van'], traktor:['suv',.68,'Yayla 4x4'], dugun:['alman',.72,'Düğün Sedanı'] };
function otoBagla(){ for(const id in GOVDE){ const k=KRT.find(q=>q.id===id), [t,o,ad]=GOVDE[id], s=ARS[t]; if(!k) continue; k.ar=t; k.olc=o; k.ad=ad; AM.kutular[id]={hw:s.W*o/2+.02,hl:s.L*o/2,h:s.H*o}; } }
otoBagla(); { const e=rakipKaydet; rakipKaydet=()=>{ e(); otoBagla(); }; }
// farklı plakalar: harf grubu ve sayı, gerçek bir kişiye bağlı değildir
const PLH=['CDE','KRS','DRF','SUA','GZT','MOD','ERN','BST','YLZ','KLP','TRB','ASF'];
const plakaRast=()=>'34 '+PLH[(Math.random()*PLH.length)|0]+' '+(10+(Math.random()*890|0));

// ---- ortak dönüşüm: B gövdenin dünya matrisi (bir kez hesaplanır), Y parçanın gövdeye göre sabit yerel matrisi
R.dunya=M=>{ const W=TR.cevir(M,R.s0), o=Float32Array.from(W); o.h=W.h; return o; };
R.bagli=(ad,B,Y,tint=ONE,par=ZERO,lod=0)=>{ const W=Y?m3carp(B,Y):B; R.addW(ad,W,B.h,tint,par,Math.max(+lod,R.lb)); };
// dünya noktasındaki ışık huzmesi: parıltı da gövdeyle aynı noktada durur
const _dg=[0,0]; function dunyaIsik(p,z0,b,r,g,bl){ const q=kamYere(p[0],p[2],R.s0-z0), f=TR.cerceve(q[1],KA); R.glow(q[0],p[1]-f.y-TR.yuk(f,q[0]),R.s0-q[1],b,r,g,bl); }

// ---- plaka: gerçek ölçü 520 x 112 mm, 8 mm kalınlığında çerçeveli levha. Doku yazı değişince bir kez üretilir
const PLK_EN=.52, PLK_BOY=.112;
{ const eski=plakaYaz; plakaYaz=function(slot,yazi){ const key='plaka'+slot; if(Plk[key]===yazi) return; Plk[key]=yazi; const W=1024,H=220; const tex=canvasTex(W,H,g=>{ g.fillStyle='#0b0b0c'; g.fillRect(0,0,W,H); g.fillStyle='#f3f4f2'; g.fillRect(12,12,W-24,H-24); g.fillStyle='#123f9e'; g.fillRect(12,12,92,H-24); g.fillStyle='#fff'; g.textAlign='center'; g.textBaseline='alphabetic'; g.font='700 50px Rajdhani,Arial,sans-serif'; g.fillText('TR',58,H-34);
    const F=s=>'700 '+s+'px "Arial Narrow","Roboto Condensed",Arial,"Helvetica Neue",sans-serif'; let s=176; g.font=F(s); const en=W-24-92-56; g.save(); const w=g.measureText(yazi).width, k=Math.min(1,en/w); g.fillStyle='#0c0c0e'; g.translate(104+(W-116)/2,H/2+s*.355); g.scale(Math.max(k,.58),1); if(k<.58){ g.font=F(s*k/.58); } g.fillText(yazi,0,0); g.restore(); },{wrap:false}); const m=R.mesh[key]; if(m){ gl.deleteTexture(m.mat.tex); m.mat.tex=tex; return; }
    const b=new PB(), x=PLK_EN/2, y=PLK_BOY/2, d=.008, S=[.004,.02]; b.quad([-x,-y,d],[x,-y,d],[x,y,d],[-x,y,d],[[0,1],[1,1],[1,0],[0,0]]); b.quad([x,-y,d],[x,-y,0],[x,y,0],[x,y,d],S); b.quad([-x,-y,0],[-x,-y,d],[-x,y,d],[-x,y,0],S); b.quad([-x,y,d],[x,y,d],[x,y,0],[-x,y,0],S); b.quad([-x,-y,0],[x,-y,0],[x,-y,d],[-x,-y,d],S); b.add(key,{kind:4,r:.42,tex,shadow:false,refl:true}); }; }
if(Sv.plaka==='34 KPK 61') Sv.plaka='34 CEB 61'; // yalnız hiç değiştirilmemiş eski varsayılan
const PLP=[.22,0,0,0];

// ---- kod gövdeli otomobil: gölgelendiricideki dönüşümün aynısı, parçalar için dünya matrisi
function arDunya(m){ const cy=Math.cos(m.yn||0),sy=Math.sin(m.yn||0),cr=Math.cos(m.yt||0),sr=Math.sin(m.yt||0),ca=Math.cos(m.a),sa=Math.sin(m.a),k=m.olc||1,y0=.32; // p -> yunuslama -> yatma -> ölçek -> yön
  const X=[cr,-sr*cy,sr*sy,sr*cy*y0],Y=[sr,cr*cy,-cr*sy,y0-cr*cy*y0],Z=[0,sy,cy,-sy*y0], W=new Float32Array(12); for(let i=0;i<4;i++){ W[i]=k*(X[i]*ca+Z[i]*sa); W[4+i]=k*Y[i]; W[8+i]=k*(-X[i]*sa+Z[i]*ca); } W[3]+=m.x; W[7]+=m.y; W[11]+=m.z; return W; }
// her gövdenin kendi plaka yeri (gölgelendiricideki plaka yuvasıyla aynı) ve egzozu
const ARB={}; function arBag(t){ let b=ARB[t]; if(b) return b; const s=ARS[t], dik=!s.uzun&&(s.bag>1.08||s.kapali), bg=s.kapali?s.bel+.03:s.bag, py=s.uzun?.72:s.stop>2.5?.50:dik&&!s.kapali?.80:Math.min(bg-.23,.79); return ARB[t]={ plk:[-1,0,0,0, 0,1,0,py, 0,0,-1,-s.L/2-(s.uzun?.012:.016)], on:s.uzun?null:[1,0,0,0, 0,1,0,s.kl+.235, 0,0,1,s.L/2+.016], stop:[[s.W*.36,s.uzun?1.07:bg-.15,-s.L/2],[-s.W*.36,s.uzun?1.07:bg-.15,-s.L/2]], yuk:s.H }; }
{ const eski=rakipCiz; rakipCiz=function(o,q){ const n=R.glows.length; eski(o,q); if(o.fren>.02) R.glows.length=n; const m=AR.hareketli[AR.hareketli.length-1]; if(!m||m.t!==q.ar) return; m.a+=2*(o.yaw||0); /* gövde direksiyonun tersine dönüyordu */ if(o.s) m.olc*=o.s; { const l=(m.c[0]+m.c[1]+m.c[2])/3; for(let i=0;i<3;i++) m.c[i]=lerp(m.c[i],l,.10)*.52; } /* boya: plastik parlaklığı yok, derin ton */ const W=arDunya(m), b=arBag(q.ar); W.h=TR.nokta(R.s0-o.z,o.x,0)[1];
  if(o.plk!==undefined&&R.mesh['plaka'+o.plk]&&o.z>-75) { R.bagli('plaka'+o.plk,W,b.plk,ONE,PLP); if(b.on) R.bagli('plaka'+o.plk,W,b.on,ONE,PLP); }
  if(!o.flip&&o.fren>.02) for(const p of b.stop) dunyaIsik(xf(W,p),o.z,.24,1.6*o.fren,.09*o.fren,.03*o.fren);
  const z=o.kz; if(z&&!o.flip){ const ne=z[2],su=z[4],t=G.t0||0,B=AM.kutu(o.krt); if(su){ const p=xf(W,[0,b.yuk+[0,.28,.44,.03,0,.17][su],-.1]), nm=[,'nazar','w_simit','a_tac','bayrak','w_cyd'][su], M=trs(0,0,0,su===4?0:t*1.6,[,.32,.62,.85,.5,.45][su],su===2?1.2:0); M[3]=p[0]; M[7]=p[1]; M[11]=p[2]; R.addW(nm,M,W.h,ONE,[.5,0,0,0],R.lb); }
    if(ne&&o.z>-60){ let c=KZ.neon[ne].v; if(!c){ const h=t*1.7; c=[1.1+Math.sin(h),1.1+Math.sin(h+2.1),1.1+Math.sin(h+4.2)]; } R.glows.push(o.x,.05+(o.y||0),o.z,B.hw*1.95,c[0]*.5,c[1]*.5,c[2]*.5,-1,o.yaw||0,B.hl/B.hw*.92,0,1); } } }; }
{ const e=VehicleManager.prototype.egzoz; VehicleManager.prototype.egzoz=function(k){ const q=KRT[k.krt]; if(!q||!q.ar) return e.call(this,k); const s=ARS[q.ar], o=q.olc; return q.egs||(q.egs=[[s.W*.30*o,.30*o,s.L/2*o],[-s.W*.30*o,.30*o,s.L/2*o]]); }; }
VehicleManager.prototype.botSec=function(){ if(!this.bs||!this.bs.length) this.bs=KRT.map((k,i)=>i).filter(i=>(KRT[i].ar&&ARS[KRT[i].ar]&&!ARS[KRT[i].ar].uzun&&KRT[i].id!=='simit')).sort(()=>Math.random()-.5); return this.bs.pop(); };
