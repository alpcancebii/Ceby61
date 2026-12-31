'use strict';
// Yarış kamerası. Kritik sönümlü yaylar aracın fiziğiyle aynı sabit adımda (saniyede 100) ilerler, sonuç kare hızına bağlı değildir.
// Gövde titreşimi, süspansiyon ve darbe kameraya girmez; sallanma, yana yatma ve kafa hareketi yoktur.
const KAM={ uzak:4.88, uzakDik:5.56, yuk:1.97, yukDik:2.40, // önceki kamera 6,10 / 6,95 m uzakta, 2,62 / 3,20 m yüksekteydi: %20 yakın, %25 alçak
  hizUzak:.34, nitroUzak:.30, aci:.90, aciDik:1.06, hizAci:.085, nitroAci:.115, bak:10, bakY:.02,
  yon:6, pay:.92, sek:9, zip:12, hiz:2.6, nitro:5, yol:7, kayma:.34, azami:.62, geri:12, ileri:34 };
// kapalı çözüm: adım ne olursa olsun kararlı, hedefi aşmaz
const yay=(o,k,h,w,dt)=>{ const V='v_'+k, x=o[k]-h, j=(o[V]+w*x)*dt, e=Math.exp(-w*dt); o[V]=(o[V]-w*j)*e; o[k]=h+(x+j)*e; };
// yolun genel yönü: 46 m'lik kirişten okunur, yol çizgisindeki küçük kıvrımlar kamerayı oynatmaz. Yayın gecikmesi ileri pay ile dengelenir
const KA={},KB_={}; function kamYol(ws){ const a=TR.cerceve(ws-KAM.geri,KA), b=TR.cerceve(ws+KAM.ileri,KB_), w=Math.atan2(b.x-a.x,-(b.z-a.z)), o=K.kam?K.kam.w:w; return o+Math.atan2(Math.sin(w-o),Math.cos(w-o)); }
const kamOrta=ws=>{ const a=TR.cerceve(ws-14,KA), ax=a.x, az=a.z, b=TR.cerceve(ws+14,KA); return Math.atan2(b.x-ax,-(b.z-az)); };
// dünya noktasını yol koordinatına çevirir: [enine, boyuna]
function kamYere(X,Z,s){ let x=0; for(let i=0;i<4;i++){ const f=TR.cerceve(s,KA), dx=X-f.x, dz=Z-f.z; x=dx*f.cos+dz*f.sin; s+=(dx*f.sin-dz*f.cos)/Math.max(.4,1-f.k*x); } return [x,s]; }
function kamHedef(m){ const V=Math.max(9,m.v), ws=K.base+m.s, orta=kamOrta(ws), gid=TR.cerceve(ws,KA).yaw+m.psi+Math.atan(m.lv/V)-orta, gd=Math.atan2(Math.sin(gid),Math.cos(gid)), kay=clamp(-Math.atan(m.lv/V),-.7,.7); // gd: aracın gerçekten gittiği yön (yolun ±14 m'lik ortalamasına göre), kay: gövdenin bu yöne göre açısı
  return { y:K.t<0||m.spin>0?0:clamp(gd*KAM.pay+kay*(m.drift?KAM.kayma:.12),-KAM.azami,KAM.azami), x:m.x, h:m.y*.92, d:clamp((m.v-12)/40,0,1), b:m.boost>0||m.yuk>0?1:0, w:kamYol(ws) }; }
function kamSifirla(){ const m=K.me; if(!m) return; K.kam=null; const h=kamHedef(m), C=K.kam={s:m.s,o:0}; for(const k in h){ C[k]=h[k]; C['v_'+k]=0; } }
function kamAdim(dt){ const m=K.me; if(!m) return; if(!K.kam) kamSifirla(); const C=K.kam, h=kamHedef(m); if(Math.abs(h.x-C.x)>3.2||Math.abs(m.s-C.s)>12) return kamSifirla(); C.s=m.s; yay(C,'y',h.y,KAM.yon,dt); { const a=h.x-C.x-(m.vx||0)*dt; if(Math.abs(a)>.03) C.o=clamp(C.o-a,-.35,.35); C.o*=Math.exp(-KAM.sek*dt); C.x=h.x; } /* çarpışmanın ani yana itmesi görüntüye yumuşak yansır */ yay(C,'h',h.h,KAM.zip,dt); yay(C,'d',h.d,KAM.hiz,dt); yay(C,'b',h.b,h.b?KAM.nitro:KAM.nitro*.6,dt); yay(C,'w',h.w,KAM.yol,dt); }
function kamYaris(m,por,kal){ if(!K.kam) kamSifirla(); const C=K.kam, q=k=>C[k]+C['v_'+k]*kal, y=q('y'), sn=Math.sin(y), cs=Math.cos(y), H=rahat()?.8:1; let D=(por?KAM.uzakDik:KAM.uzak)+q('d')*KAM.hizUzak+q('b')*KAM.nitroUzak, x=m.x+C.o, h=q('h'); const ws=K.base+m.s;
  const w=q('w')+y, sw=Math.sin(w), cw=Math.cos(w), f=TR.cerceve(ws,KB_), X=f.x+f.cos*x, Z=f.z+f.sin*x;
  if(m.ic){ const sg=Math.sign(m.x); return { e:[sg*clamp(Math.abs(x-sn*D),TR.gen(ws)+1.35,TR.gen(ws)+3.7),Math.max(.7,KAM.yuk+h),cs*D+K.itme], a:[x+sn*KAM.bak,KAM.bakY+h*.9,-KAM.bak*cs+K.itme], f:KAM.aci+(q('d')*KAM.hizAci+q('b')*KAM.nitroAci)*H }; } // kestirme: dar koridorda yol ekseni
  // araç her zaman ekranın ortasında: kamera araçla birlikte kayar, yalnız dönüşü yumuşatılır
  const cx=X, cz=Z, E0=kamYere(X-sw*D,Z+cw*D,ws-D), W=TR.gen(E0[1])+.3, ex=clamp(E0[0],-W,W), g=TR.cerceve(E0[1],KA), gx=g.x+g.cos*ex, gz=g.z+g.sin*ex, dl=Math.hypot(cx-gx,cz-gz)||1, A0=kamYere(cx+(cx-gx)/dl*KAM.bak,cz+(cz-gz)/dl*KAM.bak,ws+KAM.bak);
  return { e:[ex,Math.max(.7,(por?KAM.yukDik:KAM.yuk)+h),ws-E0[1]+K.itme], a:[A0[0],(por?KAM.bakY+.5:KAM.bakY)+h*.95,ws-A0[1]+K.itme], f:(por?KAM.aciDik:KAM.aci)+(q('d')*KAM.hizAci+q('b')*KAM.nitroAci)*H }; }
