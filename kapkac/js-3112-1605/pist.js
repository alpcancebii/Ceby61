'use strict';
// CADDE 2.0 gerçek 3B pist. Bölüm listesi -> kontrol noktaları -> Catmull-Rom eğrisi -> 1 metrelik eşit aralıklı tablo.
// Bütün sistemler (araç, bot, online, bina, silah, kamera, harita) aynı (s, x, y) koordinatını kullanır:
//   s: yol boyunca metre, x: orta çizgiden sağa metre, y: asfalttan yukarı metre.
// Catmull-Rom (centripetal) çözümü three.js CatmullRomCurve3 dosyasından uyarlandı (MIT, bkz. lisans/).
const PIST_V=14; // 14: hat otobüsleri; 13: üç gözlü envanter, kapkaç yok; 12: kapalı kasalı araçlar, sürücü yok; 11: eski direksiyon; 9: takla ve güçlü silahlar, ulti yok; 8: on silah; 7: sekiz güç (silah.js yerine guc.js); 5: kesintisiz trafik ve katı trafik çarpışması; online'da farklı pist sürümleri birbirine bağlanmasın
// bölüm: [uzunluk m, dönüş derecesi (+ sağ), yükseklik m (bölüm sonunda), yarım genişlik]
const PIST_BOLUM=[
 // 0-350 Caddebostan sahil
 [95,0,3,6.6],[112,30,3,6.6],[42,0,3,6.6],[92,-34,3.2,6.4],
 // 350-750 sahil S virajları
 [28,0,3.2,6.2],[74,54,4.6,6.2],[20,0,4.6,6.2],[84,-74,3.4,6.2],[24,0,3.2,6.2],[74,62,4.8,6.2],[20,0,4.6,6.2],[64,-52,3.4,6.2],[36,0,3.2,6],
 // 750-1100 şehre giriş
 [62,-84,4.4,5.8],[66,0,7,5.4],[58,30,8.6,5.3],[64,-34,10.6,5.3],[34,0,11.6,5.3],[62,88,12.8,5.6],[28,0,13,5.8],
 // 1100-1650 Bağdat Caddesi
 [116,0,13.4,6],[132,26,13.2,6],[88,0,13,6],[136,-30,12.4,6],[78,0,12,5.8],
 // 1650-2100 Suadiye
 [56,82,11.6,5.3],[42,0,10.4,5.2],[54,-78,9.2,5.2],[27,0,4.9,5.2],[27,0,8.8,5.2],[50,60,8.6,5.2],[28,0,8.2,5.2],[50,-66,7.6,5.2],[62,0,6.2,5.3],[56,88,5,5.5],[52,0,4,5.8],
 // 2100-2600 büyük final
 [150,-84,3,6.6],[84,0,3,6.6],[76,34,3,6.6],[36,-24,3,6.6],[186,0,3,6.6],
 // dönüş yolu: diğer başlangıçlar ve uzun modlar için halkayı kapatır
 [78,-94,5,5.8],[170,0,9,5.6],[90,-18,12,5.6],[150,24,14,5.6],[90,0,15,5.6],[84,-90,16,5.6],[330,0,16,5.8],[150,28,15,5.8],[290,0,14,5.8],[150,-34,14,5.8],[330,0,15,5.8],[110,22,16,5.8],[350,0,16,5.8],[140,-24,14,5.8],[330,0,13,5.8],[84,-82,11,5.6],[120,0,9,5.6],[80,40,8,5.6],[70,-42,6,5.6],[150,0,4,5.8],[78,-86,3,6.2],[60,0,3,6.6] ];
// D verilirse gerçek harita pisti (sahil_veri.js), verilmezse yukarıdaki kısa pist kurulur. İkisi de aynı arayüzü döndürür.
function trKur(D){
  const mod=(a,n)=>((a%n)+n)%n;
  function kubik(x0,x1,x2,x3,d0,d1,d2,t){ let a=(x1-x0)/d0-(x2-x0)/(d0+d1)+(x2-x1)/d1, b=(x2-x1)/d1-(x3-x1)/(d1+d2)+(x3-x2)/d2; a*=d1; b*=d1; return x1+a*t+(-3*x1+3*x2-2*a-b)*t*t+(2*x1-2*x2+a+b)*t*t*t; }
  let C=null, HATA=[0,0,0], P, L, adim=1; if(D){ L=D.L; P=new Float64Array(L*4); let x=0,z=0; for(let i=0;i<L;i++){ x+=D.x[i]; z+=D.z[i]; const a=i/20,j=a|0,k=(j+1)%D.y.length,g=i/4,q=g|0,r=(q+1)%D.g.length, ty=(a-j)*(i>=(D.y.length-1)*20?20/(L-(D.y.length-1)*20):1), tg=(g-q)*(i>=(D.g.length-1)*4?4/(L-(D.g.length-1)*4):1); P[i*4]=x/100; P[i*4+2]=z/100; P[i*4+1]=lerp(D.y[j],D.y[k],ty)/100; P[i*4+3]=lerp(D.g[q],D.g[r],tg)/10; } } else {
  // 1) bölümlerden kontrol noktaları: viraj girişleri yumuşak (klotoit benzeri eğrilik)
  let h=0,x=0,z=0,y=3,w=6.6; C=[]; let top=0; for(const b of PIST_BOLUM) top+=b[0]; const DON=PIST_BOLUM.slice(0,42).reduce((a,b)=>a+b[0],0);
  { let s=0, son=-99; for(const [L,a,yy,ww] of PIST_BOLUM){ const n=Math.max(1,Math.round(L)), dl=L/n, y0=y, w0=w; let nr=0; for(let i=0;i<n;i++) nr+=Math.min(1,(i+.5)/n/.28,(1-(i+.5)/n)/.28); for(let i=0;i<n;i++){ if(s-son>=13||s===0){ C.push([x,y,z,w,s]); son=s; } const e=Math.min(1,(i+.5)/n/.28,(1-(i+.5)/n)/.28)/nr, d=a*Math.PI/180*e; h+=d/2; x+=Math.sin(h)*dl; z-=Math.cos(h)*dl; h+=d/2; const q=(i+1)/n, k=q*q*(3-2*q); y=y0+(yy-y0)*k; w=w0+(ww-w0)*k; s+=dl; } } }
  // 2) halkayı kapat: artık farkı yalnız dönüş yoluna yay
  if(top-C[C.length-1][4]<8) C.pop(); HATA=[x,z,h*180/Math.PI]; for(const c of C) if(c[4]>DON){ const q=(c[4]-DON)/(top-DON), k=q*q*(3-2*q); c[0]-=x*k; c[2]-=z*k; }
  // 3) Catmull-Rom, sık örnekleme, sonra yay uzunluğuna göre eşit aralık
  const D=[], n=C.length, dst=(a,b)=>Math.pow((a[0]-b[0])**2+(a[1]-b[1])**2+(a[2]-b[2])**2,.25); for(let i=0;i<n;i++){ const a=C[mod(i-1,n)],b=C[i],c=C[(i+1)%n],d=C[(i+2)%n], d0=dst(a,b),d1=dst(b,c),d2=dst(c,d); for(let j=0;j<16;j++){ const t=j/16; D.push([0,1,2,3].map(q=>kubik(a[q],b[q],c[q],d[q],d0,d1,d2,t))); } }
  const U=[0]; for(let i=0;i<D.length;i++){ const a=D[i],b=D[(i+1)%D.length]; U.push(U[i]+Math.hypot(b[0]-a[0],b[2]-a[2])); } L=Math.round(U[D.length]); adim=U[D.length]/L;
  P=new Float64Array(L*4); for(let i=0,j=0;i<L;i++){ const s=i*adim; while(U[j+1]<s) j++; const t=(s-U[j])/(U[j+1]-U[j]), a=D[j],b=D[(j+1)%D.length]; for(let q=0;q<4;q++) P[i*4+q]=a[q]+(b[q]-a[q])*t; }
  // eğrilik sıçramasın: konumu ±4 m yumuşat
  { const T=P.slice(), G=[.06,.09,.13,.15]; for(let i=0;i<L;i++) for(let q=0;q<3;q++){ let v=T[i*4+q]*.14; for(let k=1;k<=4;k++) v+=(T[mod(i+k,L)*4+q]+T[mod(i-k,L)*4+q])*G[4-k]; P[i*4+q]=v; } }
  }
  const yaw=new Float32Array(L+1), eg=new Float32Array(L+1), yat=new Float32Array(L+1), egim=new Float32Array(L+1), px=new Float32Array(L+1), py=new Float32Array(L+1), pz=new Float32Array(L+1), gen=new Float32Array(L+1);
  for(let i=0;i<L;i++){ px[i]=P[i*4]; py[i]=P[i*4+1]; pz[i]=P[i*4+2]; gen[i]=P[i*4+3]; }
  let oh=0; for(let i=0;i<L;i++){ const a=mod(i-1,L),b=(i+1)%L; let q=Math.atan2(px[b]-px[a],-(pz[b]-pz[a])); while(q-oh>Math.PI) q-=6.283185307; while(q-oh<-Math.PI) q+=6.283185307; yaw[i]=oh=q; egim[i]=(py[b]-py[a])/2; }
  const tur=Math.round((yaw[L-1]-yaw[0])/6.283185307)*6.283185307; const Y=i=>{ const k=Math.floor(i/L); return yaw[i-k*L]+k*tur; };
  for(let i=0;i<L;i++) eg[i]=(Y(i+2)-Y(i-2))/4;
  for(let i=0;i<L;i++){ let a=0; for(let k=-12;k<=12;k++) a+=eg[mod(i+k,L)]; yat[i]=clamp(a/25*3.6,-.085,.085); } // viraj içine hafif yatık asfalt
  for(const a of [px,py,pz,gen,eg,yat,egim]) a[L]=a[0]; yaw[L]=yaw[0]+tur;
  // bölge: sahil=1 şehir=0 (deniz her zaman sağda)
  const sahil=D?()=>0:s=>{ s=mod(s,L); const e=(a,b)=>smooth(a,b,s); return Math.max(1-e(748,775), e(2196,2232)*(1-e(2692,2720)), e(L-52,L-18)); };
  const sh=new Float32Array(L+1); for(let i=0;i<=L;i++) sh[i]=sahil(i%L);
  // kıyı çizgisi: sahil bölümlerinde yolun sağı, arada düz hat. Artı değer deniz tarafıdır.
  const KIYI=[]; if(D){ for(let i=0;i<D.kiyi.length;i+=2) KIYI.push([D.kiyi[i]/10,D.kiyi[i+1]/10]); } else { const ek=i=>{ const q=yaw[i], o=gen[i]+11.1; KIYI.push([px[i]+Math.cos(q)*o,pz[i]+Math.sin(q)*o]); }; for(let i=L-30;i<L;i+=10) ek(i); for(let i=0;i<=752;i+=8) ek(i); for(let i=2226;i<=2700;i+=8) ek(i); KIYI.unshift([KIYI[0][0]-40,KIYI[0][1]+900]); const e=KIYI[KIYI.length-1]; KIYI.push([e[0]-10,e[1]-1200]); }
  function kiyiUzak(x,z){ let b=1e18,sg=1; for(let i=1;i<KIYI.length;i++){ const a=KIYI[i-1],c=KIYI[i], dx=c[0]-a[0],dz=c[1]-a[1], t=clamp(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz),0,1), ex=x-a[0]-dx*t, ez=z-a[1]-dz*t, q=ex*ex+ez*ez; if(q<b-1e-6){ b=q; sg=(dx*ez-dz*ex)>=0?1:-1; } } return Math.sqrt(b)*sg; }
  // gerçek kıyıda yön: deniz tarafında kapatılmış bölgenin içi deniz. Uçların ötesi (yarıştan görünmez) düz uzatılmıştır.
  let kiyi=kiyiUzak, denizde=null; if(D){ const a=KIYI[0], b=KIYI[KIYI.length-1]; const DZ=[[a[0]-1500,a[1]+60],...KIYI,[b[0]+500,b[1]+260],[b[0]+500,b[1]+6000],[a[0]-1500,b[1]+6000]]; denizde=(x,z)=>{ let c=false; for(let i=0,j=DZ.length-1;i<DZ.length;j=i++){ const p=DZ[i],q=DZ[j]; if((p[1]>z)!==(q[1]>z)&&x<(q[0]-p[0])*(z-p[1])/(q[1]-p[1])+p[0]) c=!c; } return c; }; const uc=[DZ[0],...KIYI,DZ[KIYI.length+1]]; KIYI.length=0; KIYI.push(...uc); kiyi=(x,z)=>Math.abs(kiyiUzak(x,z))*(denizde(x,z)?1:-1); }
  const F={x:0,y:0,z:0,yaw:0,k:0,b:0,g:0,w:0,sin:0,cos:1};
  function cerceve(s,f=F){ s=mod(s,L); const i=s|0,t=s-i,j=i+1, m=(a)=>a[i]+(a[j]-a[i])*t; f.x=m(px); f.y=m(py); f.z=m(pz); f.yaw=m(yaw); f.k=m(eg); f.b=m(yat); f.g=m(egim); f.w=m(gen); f.sin=Math.sin(f.yaw); f.cos=Math.cos(f.yaw); return f; }
  // yatıklık yalnız asfaltta: kaldırım düz kalır
  const yuk=(f,x)=>-Math.tan(f.b)*clamp(x,-f.w-.2,f.w+.2);
  function nokta(s,x,y){ const f=cerceve(s); return [f.x+f.cos*x, f.y+yuk(f,x)+y, f.z+f.sin*x]; }
  const al=(a,s)=>{ s=mod(s,L); const i=s|0; return a[i]+(a[i+1]-a[i])*(s-i); };
  // 3x4 yerel matrisi (z = s0 - s) dünya matrisine çevirir. Nesne bükülmez, bulunduğu noktanın yönünü alır.
  const O=new Float32Array(12); function cevir(M,s0){ const x=M[3], f=cerceve(s0-M[11]), yol=Math.abs(x)<f.w+.4, c=f.cos, n=f.sin, B=yol?-Math.tan(f.b):0, g=f.g;
    for(let i=0;i<3;i++){ const a=M[i],b=M[4+i],d=M[8+i]; O[i]=c*a-n*d; O[8+i]=n*a+c*d; O[4+i]=b+B*a-g*d; }
    const h=f.y+yuk(f,x); O[3]=f.x+c*x; O[7]=h+M[7]; O[11]=f.z+n*x; O.h=h; return O; }
  // ---- yarış çizgisi ve viraj hızı: 4 m'lik elastik bant
  const N4=Math.floor(L/4), ci=new Float32Array(N4+1), vk=new Float32Array(N4+1); { const X=new Float32Array(N4), Q=(i,x)=>{ const f=cerceve(i*4); return [f.x+f.cos*x,f.z+f.sin*x]; }, Fr=[]; for(let i=0;i<N4;i++){ const f=cerceve(i*4); Fr.push([f.x,f.z,f.cos,f.sin,Math.min(4.9,f.w-1.35)]); } const p=(i)=>{ i=mod(i,N4); const f=Fr[i]; return [f[0]+f[2]*X[i],f[1]+f[3]*X[i]]; };
    for(let t=0;t<420;t++) for(let i=0;i<N4;i++){ const a=p(i-2),b=p(i-1),c=p(i+1),d=p(i+2),f=Fr[i]; const tx=(4*(b[0]+c[0])-a[0]-d[0])/6-f[0], tz=(4*(b[1]+c[1])-a[1]-d[1])/6-f[1]; X[i]=clamp(lerp(X[i],tx*f[2]+tz*f[3],.9),-f[4],f[4]); }
    for(let i=0;i<N4;i++){ const a=p(i-2),b=p(i),c=p(i+2), h1=Math.atan2(b[0]-a[0],-(b[1]-a[1])), h2=Math.atan2(c[0]-b[0],-(c[1]-b[1])); let q=h2-h1; while(q>Math.PI) q-=6.28319; while(q<-Math.PI) q+=6.28319; ci[i]=X[i]; vk[i]=Math.abs(q)/(Math.hypot(b[0]-a[0],b[1]-a[1])+Math.hypot(c[0]-b[0],c[1]-b[1]))*2; } ci[N4]=ci[0]; vk[N4]=vk[0]; }
  const al4=(a,s)=>{ s=mod(s,L)/4; const i=Math.min(N4-1,s|0); return a[i]+(a[i+1]-a[i])*Math.min(1,s-i); };
  // ---- virajlar: HUD uyarısı, tabelalar ve engel yerleşimi okur
  const viraj=[]; { let a=-1,sg=0,t=0,mx=0; for(let i=0;i<L;i++){ const k=eg[i], g=Math.abs(k)>.0026?Math.sign(k):0; if(g!==sg||i===L-1){ if(sg&&Math.abs(t)>.2) viraj.push({a,b:i,yon:sg,aci:Math.abs(t)*57.3,r:1/mx}); a=i; sg=g; t=0; mx=0; } t+=k; mx=Math.max(mx,Math.abs(k)); } }
  const sonraki=s=>{ s=mod(s,L); let e=null,d=1e9; for(const v of viraj){ const q=mod(v.a-s,L); if(q<d){ d=q; e=v; } } return e&&{v:e,d}; };
  // denize yakınlık 0..1: sis, dalga sesi, martı ve giriş kamerası bunu okur
  let deniz=s=>al(sh,s); if(D){ const dn=new Float32Array(L+1); for(let i=0;i<=L;i+=4){ const v=1-smooth(110,230,-kiyi(px[i%L],pz[i%L])); for(let k=0;k<4&&i+k<=L;k++) dn[i+k]=v; } deniz=s=>al(dn,s); }
  // yanal boşluk (m): kaldırım şeridi komşu yolun üstünü örtmesin. park: o yanda gerçek yeşil alan var mı
  const yan=(s,sd)=>D?(sd<0?D.el:D.er)[mod(s,L)>>2]/10:30, park=(s,sd)=>!!D&&(sd<0?D.pl:D.pr)[mod(s,L)>>3]==='1';
  const yolAd=s=>{ if(!D) return ''; s=mod(s,L); let g=0; for(const [a,k] of D.yol) if(a<=s) g=k; return g<0?'':D.yolAd[g]; };
  return { L, D:D||null, deniz, yan, park, yolAd, kiyiUzak:kiyi, KIYI, cerceve, nokta, cevir, yuk, kivrim:s=>al(eg,s), gen:s=>al(gen,s), sahil:s=>al(sh,s), yukseklik:s=>al(py,s), egim:s=>al(egim,s), cizgi:s=>al4(ci,s), cizgiK:s=>al4(vk,s), viraj, sonraki, mod, kontrol:C, HATA, tab:{px,py,pz,yaw,eg,yat,egim,gen,sh} };
}
const TR=trKur(null); // etkin pist: pistSec() içeriğini değiştirir, bütün sistemler aynı nesneyi okur
// ---- pist değiştirme. Zemin, deniz haritası ve dünya nesneleri pist başına bir kez kurulur, sonra yalnız gösterge değişir.
const PIST={ i:0, h:[], ms:0 };
const pistYedek=()=>({ tr:Object.assign({},TR), g:R.gvao, zp:R.zp, ki:R.kiyi, kt:R.kiyiT, ks:R.kiyiS, dn:{N:DN.N,kova:DN.kova,insan:DN.insan,lamba:DN.lamba,tekne:DN.tekne}, kw:KESW.slice(), al:ALTG.slice() });
function pistTak(h){ Object.assign(TR,h.tr); R.gvao=h.g; R.zp=h.zp; R.kiyi=h.ki; R.kiyiT=h.kt; R.kiyiS=h.ks; Object.assign(DN,h.dn); DN.on=0; KESW.length=0; KESW.push(...h.kw); ALTG[0]=h.al[0]; ALTG[1]=h.al[1]; }
function pistKur(i){ if(PIST.h[i]) return; const t=performance.now(), geri=PIST.i; PIST.h[geri]=PIST.h[geri]||pistYedek(); const V=i===2?GECE_VERI:SAHIL_VERI; Object.assign(TR,trKur(V)); if(i===2) geZemin(V); KESW.length=0; ALTG[0]=ALTG[1]=-999; DN.N=[]; DN.kova=[]; DN.insan=[]; DN.lamba=[]; DN.tekne=[]; buildGround(); if(i===2) geceKur(V); else sahilKur(V); PIST.h[i]=pistYedek(); pistTak(PIST.h[geri]); PIST.ms=performance.now()-t; }
function pistSec(i){ if(i===PIST.i) return; if(!PIST.h[PIST.i]) PIST.h[PIST.i]=pistYedek(); pistKur(i); PIST.i=i; pistTak(PIST.h[i]); }
