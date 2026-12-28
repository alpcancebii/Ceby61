'use strict';
// On yarış silahı. Bütün denge değerleri config.js > CFG.guc içindedir. Görüntü: gucfx.js, enerji.js, silah3b.js
// Yetki: bir aracın aldığı etkiyi o aracın sahibi hesaplar (botlarda oda kurucusu). Mayını kimin tetiklediğine oda kurucusu karar verir.
// Her kullanımın tek kimliği (pid) vardır; aynı kimlik ikinci kez gelirse yok sayılır.
for(const k in ITM) delete ITM[k]; for(const k in ICON) delete ICON[k];
// no: çizimdeki sembol, tur: işaret sıralarında dağılım, m: 3B model
const GUC={ avci:{ad:'Güdümlü Füze',kis:'FÜZE',no:1,tur:'saldiri',m:'fuze',css:'#ff5a3c',c:[1,.20,.06]}, uclu:{ad:'Üçlü Atış',kis:'ÜÇLÜ',no:9,tur:'saldiri',m:'uclu',css:'#ffb03a',c:[1,.50,.08]}, mayin:{ad:'Darbe Mayını',kis:'MAYIN',no:6,tur:'saldiri',m:'mayin',css:'#ffd23f',c:[1,.68,.06]}, sok:{ad:'Şok Dalgası',kis:'ŞOK',no:4,tur:'saldiri',m:'sok',css:'#ff7a3a',c:[1,.32,.05]},
 emp:{ad:'EMP',kis:'EMP',no:2,tur:'elektrik',m:'emp',css:'#4aa8ff',c:[.10,.45,1]}, emici:{ad:'Enerji Çalar',kis:'ÇALAR',no:8,tur:'elektrik',m:'emici',css:'#c06bff',c:[.52,.14,1]}, kalkan:{ad:'Kalkan',kis:'KALKAN',no:5,tur:'savunma',m:'kalkan',css:'#4fe39a',c:[.08,1,.42]}, kars:{ad:'Karşı Vuruş',kis:'KARŞI',no:3,tur:'savunma',m:'kars',css:'#5ff0ff',c:[.10,.90,1]},
 yukleme:{ad:'Overdrive',kis:'OVERDRIVE',no:7,tur:'hiz',m:'yukleme',css:'#8fd0ff',c:[.35,.70,1]}, lider:{ad:'Lider Vuruşu',kis:'LİDER',no:10,tur:'nadir',m:'lider',css:'#ff3f7a',c:[1,.08,.28]} };
const GIZEM={no:11,m:'gizem',c:[.55,.78,1]}, isGuc=g=>GUC[g]||GIZEM;
for(const k in GUC) ITM[k]={ad:GUC[k].ad};
const ik=(c,y,d='')=>'<g fill="none" stroke="'+c+'" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">'+y+'</g>'+d;
Object.assign(ICON,{
 avci:ik('#ff5a3c','<path d="M33 8c4-1 6-1 7 0 1 1 1 3 0 7L25 30l-7-7z"/><path d="M19 22l-8 1-4 7 8-1M26 29l-1 8-7 4 1-8"/>','<path d="M14 32l-7 9 9-7z" fill="#ffd9a0"/>'),
 uclu:ik('#ffb03a','<path d="M9 35L31 13M17 41L39 19M6 24L20 10"/>','<circle cx="33" cy="11" r="3.4" fill="#fff"/><circle cx="41" cy="17" r="3.4" fill="#fff"/><circle cx="22" cy="8" r="3.4" fill="#fff"/>'),
 mayin:ik('#ffd23f','<path d="M8 31h32M12 31a12 12 0 0124 0M8 31l-4 7M40 31l4 7M24 12V6M13 16l-4-4M35 16l4-4"/>','<circle cx="24" cy="26" r="4" fill="#fff"/>'),
 sok:ik('#ff7a3a','<ellipse cx="24" cy="27" rx="20" ry="9"/><ellipse cx="24" cy="26" rx="11" ry="4.500"/><path d="M24 20V6M18 11l6-6 6 6"/>'),
 emp:'<path d="M28 4L14 24h9M31 19L19 44M31 19l-7 4" fill="none" stroke="#4aa8ff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
 emici:ik('#c06bff','<path d="M38 12A18 18 0 1041 30"/><path d="M41 10l-2 9-9-2"/>','<path d="M26 14l-9 12h6l-2 9 9-12h-6z" fill="#fff"/>'),
 kalkan:'<path d="M24 5l16.500 9.500v19L24 43 7.500 33.500v-19z" fill="none" stroke="#4fe39a" stroke-width="4.500" stroke-linejoin="round"/><path d="M24 16.500l7 4v7.500l-7 4-7-4v-7.500z" fill="#d9ffe9"/>',
 kars:ik('#5ff0ff','<path d="M9 14h20a9 9 0 010 18H13"/><path d="M19 25l-7 7 7 7"/>','<circle cx="10" cy="14" r="3.600" fill="#fff"/>'),
 yukleme:'<path d="M9 24l15-15 15 15M9 40l15-15 15 15" fill="none" stroke="#8fd0ff" stroke-width="5.500" stroke-linecap="round" stroke-linejoin="round"/>',
 lider:ik('#ff3f7a','<path d="M8 40h32M24 6v22M17 21l7 8 7-8"/><path d="M10 16l4 6M38 16l-4 6"/>','<path d="M17 40l2-6 5 3 5-3 2 6z" fill="#ffd36b"/>') });
// kayıtlı ya da ağdan gelen eski silah kimliği hiçbir güce çevrilmez, boş yuva sayılır
const gucId=x=>typeof x==='string'&&Object.prototype.hasOwnProperty.call(GUC,x)?x:null;
const ET=['hay','kal','yuk','emp','kars','kor']; // etki süreleri (sn), yarışın fizik saatine bağlı
const gucAl=(k,it,n)=>{ k.item=it; k.mrm=it==='uclu'?clamp(n||cg.uclu.adet,1,cg.uclu.adet):0; };
const cg=CFG.guc;

// ---- karakter ultileri: eski silahlara bağlı olanlar yeni güçlerin aynı kurallarını kullanır
const ULT={ haktan:['MAKAS KRALI',6], guven:['BANA BİR ŞEY OLMAZ',4], komiser:['SAĞA ÇEK',2.2], simitci:['TABLA KALKTI',5], cayci:['TAZE DEM',2.4], dolmus:['ARKAYA İLERLE',1.2], tekir:['DOKUZ CAN',9], marti:['SÜRÜ ÇAĞRISI',1.2], hurda:['SİSTEM ÇÖKTÜ',1.2], boga:['HÜCUM',2.8], ruh:['HAYALET',3], altin:['ALTIN YAĞMURU',2.2], alpcan:['CADDE REİSİ',4], dilara:['SAHNE BENİM',1.6], niyazi:['KISA YOL',4], ferhat:['SİPARİŞ YETİŞECEK',4], rifki:['BENİM ZAMANIMDA',1.2], sukru:['FIRINDAN YENİ ÇIKTI',3] };
const uid=k=>CHR[k.chr].id, ult=(k,id)=>k.ut>0&&uid(k)===id;
const ulGain=(k,n)=>{ if(k.ut>0||k.fin) return; const o=k.ul; k.ul=Math.min(100,k.ul+n); if(o<100&&k.ul>=100&&k===K.me){ Ses.cal('guc',{pr:2})||Snd.ready(); pop('ULTİ HAZIR','pw'); } };
const takim=(a,b)=>a&&b&&a.tm&&a.tm===b.tm, dost=(k,by)=>{ const o=kById(by); return o&&o!==k&&takim(k,o); };
function useUlt(k){ if(k.ul<100||K.t<0||k.fin||k.spin>0||k.out) return; k.ul=0; emit('U',k.id,pid(k)); }
function ultEv(id,pd){ const k=kById(id); if(!k||!ilkKez('u'+pd)) return; const u=uid(k), me=k===K.me, own=mine(k); k.ut=ULT[u][1]; if(me){ banner(ULT[u][0],'',1200); K.cnt.ulti++; } else if(Math.abs(k.s-K.cs)<70) pop(k.name+': '+ULT[u][0],'sm'); sfxAt(k,'ulti'); K.emo[k.id]={txt:ULT[u][0]+'!',t:1.8};
  if(own){ if(u==='guven') k.inv=Math.max(k.inv,4); if(u==='cayci'){ k.en=100; k.cay=2.4; turbo(k,2.4,14); } if(u==='altin'){ turbo(k,2.2,11); if(me) K.cnt.coin+=15; } if(u==='boga') turbo(k,2.8,15); if(u==='alpcan') turbo(k,2.4,11); if(u==='marti'){ const h=hedefBul(k); if(h) avciAt(k,h,pd); else { k.ul=70; k.ut=0; if(me) pop('HEDEF YOK','np'); } } }
  if(u==='ruh') k.hay=Math.max(k.hay,cg.hayalet.sure); if(u==='simitci') k.kal=Math.max(k.kal,cg.kalkan.sure); if(u==='dilara') k.kal=Math.max(k.kal,1.6); if(u==='sukru') k.yuk=Math.max(k.yuk,cg.yukleme.sure);
  const D={dilara:['sok',15],hurda:['emp',26],rifki:['emp',30]}[u]; if(D) alanGuc(k,D[0],pd,k.s,k.x,D[1]);
  if(u==='komiser'||u==='dolmus') for(const o of K.karts){ const d=o.s-k.s; if(o!==k&&mine(o)&&!o.gone&&(u==='komiser'?Math.abs(d)<24:d<0&&d>-28)) gucVur(o,u,k.id,pd,{x:k.x,s:k.s}); } }

// ---- ortak yardımcılar
const ilkKez=p=>{ if(K.gor.has(p)) return false; K.gor.add(p); return true; };
const uzaklik=(a,s,x)=>Math.hypot(a.s-s,a.x-x);
// görüş: iki araç arasındaki düz çizgi yolun ve kaldırımın dışına taşıyorsa arada bina var demektir
const GF1={},GF2={},GF3={}; function gorus(s1,x1,s2,x2){ const n=Math.ceil(Math.abs(s2-s1)/14); if(n<2) return true; const a=TR.cerceve(K.base+s1,GF1), b=TR.cerceve(K.base+s2,GF2), ax=a.x+a.cos*x1,az=a.z+a.sin*x1,bx=b.x+b.cos*x2,bz=b.z+b.sin*x2; for(let i=1;i<n;i++){ const q=i/n, f=TR.cerceve(K.base+s1+(s2-s1)*q,GF3), px=ax+(bx-ax)*q-f.x, pz=az+(bz-az)*q-f.z; if(Math.abs(px*f.cos+pz*f.sin)>f.w+cg.avci.gorusPay) return false; } return true; }
const hedefOlur=(k,o)=>{ if(o===k||o.gone||o.out||o.fin||o.hay>0||takim(o,k)) return false; const d=o.s-k.s; return d>1.2&&d<=cg.avci.menzil&&!!o.ic===!!k.ic&&gorus(k.s,k.x,o.s,o.x); };
function hedefBul(k){ let b=null; for(const o of K.karts) if((!b||o.s<b.s)&&hedefOlur(k,o)) b=o; return b; }
function nearest(k){ let f=null,b=null; for(const o of K.karts){ if(o===k||o.gone||o.out||o.fin||takim(o,k)) continue; const d=o.s-k.s; if(d>1.2&&(!f||o.s<f.s)) f=o; if(d<-1.2&&(!b||o.s>b.s)) b=o; } return {f,b}; }

// ---- kullanım. Başarısız deneme gücü harcamaz.
const F2=n=>+n.toFixed(2);
function avciAt(k,h,p){ emit('f',p,'avci',k.id,F2(k.s+1.8),F2(k.x),h.id,Math.round(k.v+12)); }
// Lider Vuruşu yalnız birinciyi hedefler; ortak bekleme süresi var, korunan lidere atılmaz
function liderBul(k){ if(!K.MD.race) return null; const L=ranks()[0]; return L&&L!==k&&!L.gone&&!L.out&&!L.fin&&!takim(L,k)&&L.s-k.s>1?L:null; }
const liderHazir=L=>K.t-(K.liT===undefined?-99:K.liT)>cg.lider.ara&&!(L.hay>0||L.inv>0||L.kor>.6);
function emiciHedef(k){ let b=null; for(const o of K.karts){ if(o===k||o.gone||o.out||o.fin||o.hay>0||takim(o,k)||!!o.ic!==!!k.ic) continue; const d=Math.abs(o.s-k.s); if(d<=cg.emici.menzil&&(!b||d<Math.abs(b.s-k.s))&&gorus(k.s,k.x,o.s,o.x)) b=o; } return b; }
function useItem(k){ const it=k.item, me=k===K.me, yok=m=>{ if(me&&!(K.yokT>K.t)){ K.yokT=K.t+.5; pop(m,'np'); Snd.bos(); } return false; }; if(K.t<0||k.fin||k.out||k.spin>0||K.over||k.kul>0) return false; if(!it) return false;
  if(it==='avci'){ const h=k.lok&&k.lok.t>=cg.avci.kilit&&kById(k.lok.id); if(!h||!hedefOlur(k,h)) return yok(k.lok?'KİLİTLENİYOR':'HEDEF YOK'); k.lok=null; bitir(); avciAt(k,h,pid(k)); return true; }
  if(it==='uclu'){ k.mrm=(k.mrm||cg.uclu.adet)-1; const n=k.mrm; if(n>0) k.kul=cg.uclu.ara; else bitir(); emit('u',pid(k),k.id,F2(k.s+1.7),F2(k.x+[0,.42,-.42][n%3]),Math.round(k.v+cg.uclu.hiz)); return true; }
  if(it==='emici'){ const h=emiciHedef(k); if(!h) return yok('MENZİLDE KİMSE YOK'); bitir(); emit('d',pid(k),k.id,h.id); return true; }
  if(it==='lider'){ const h=liderBul(k); if(!h) return yok(ranks()[0]===k?'LİDER SENSİN':'LİDER YOK'); if(!liderHazir(h)) return yok('LİDER KORUNUYOR'); bitir(); emit('f',pid(k),'lider',k.id,F2(k.s),F2(k.x),h.id,0); return true; }
  if(it==='kalkan'&&k.kal>0||it==='kars'&&k.kars>0||it==='yukleme'&&k.yuk>0) return yok('ZATEN AÇIK');
  bitir(); if(it==='mayin') emit('m',pid(k),k.id,F2(k.s-AM.kutu(k.krt).hl-1.1),F2(k.x)); else emit('P',pid(k),it,k.id,F2(k.s),F2(k.x),F2(K.t)); return true;
  function bitir(){ k.item=null; k.mrm=0; k.kul=.25; if(me) K.cnt.item++; } }

// ---- olaylar: P güç, f güdümlü mermi, u düz mermi, d enerji çalma, m mayın, q mayın talebi, M mayın kararı, h isabet sonucu
function gucEv(a){ const T=a[0];
  if(T==='P'){ const [,p,ty,ow,s,x,t]=a, k=kById(ow); if(!k||!gucId(ty)||!ilkKez(p)) return true; if(ty==='kalkan') k.kal=cg.kalkan.sure; else if(ty==='kars') k.kars=cg.kars.sure; else if(ty==='yukleme') k.yuk=cg.yukleme.sure; else if(ty==='sok'||ty==='emp'){ const g=clamp(K.t-num(t,0,1e4,K.t),0,.4); alanGuc(k,ty,p,num(s,-60,1e5)+k.v*g,num(x,-13,13),cg[ty].menzil); return true; } gucFx(ty,k); return true; }
  if(T==='f'){ const [,p,ty,ow,s,x,tg,v]=a; if(!['avci','lider','kv'].includes(ty)||!ilkKez(p)) return true; const h=kById(tg), S=num(s,-50,1e5), d=h?Math.abs(h.s-S):40, C=cg.avci, G_=cg.kars.geri; if(ty==='lider') K.liT=K.t; const o=kById(ow); K.proj.push({pid:txt(p,40),ty,ow,s:S,s0:S,x:num(x,-13,13),x0:num(x,-13,13),y:.6,tg,v:num(v,0,120,50),t:0,T:ty==='avci'?clamp(C.varis[0]+Math.max(0,h?h.s-S:40)/C.varis[2],C.enErken+.15,C.varis[1]):ty==='lider'?cg.lider.sure:clamp(G_[0]+d/G_[2],G_[0],G_[1]),iz:[]}); if(o) gucFx(ty,o); if(ty==='lider'&&h){ if(h===K.me) banner('LİDER VURUŞU!','Kalkan aç, karşı vur ya da son anda yana kaç',1700); else pop((o?o.name:'Biri')+' lideri hedef aldı','sm'); } return true; }
  if(T==='u'){ const [,p,ow,s,x,v]=a, o=kById(ow); if(!ilkKez(p)) return true; K.proj.push({pid:txt(p,40),ty:'uclu',ow,s:num(s,-50,1e5),x:num(x,-13,13),y:.55,tg:'',v:num(v,20,140,90),t:0,T:cg.uclu.omur,iz:[]}); if(o) gucFx('uclu',o); return true; }
  if(T==='d'){ const [,p,ow,tg]=a, o=kById(ow), h=kById(tg); if(!o||!h||!ilkKez(p)) return true; gucFx('emici',o); fxIsin(o,h); if(mine(h)) gucVur(h,'emici',o.id,p,{x:o.x,s:o.s}); return true; }
  if(T==='m'){ const [,p,ow,s,x]=a; if(!ilkKez(p)) return true; mayinKoy(p,ow,s,x,0); const o=kById(ow); if(o) gucFx('mayin',o); return true; }
  if(T==='q'){ const m=K.mines.find(q=>q.pid===a[1]); if(isHost()&&m&&!m.al){ m.al=1; emit('M',m.pid,a[2]); } return true; }
  if(T==='M'){ const m=K.mines.find(q=>q.pid===a[1]); if(!ilkKez('M'+a[1])) return true; if(m){ K.mines=K.mines.filter(q=>q!==m); fxMayin(m); for(const v of K.karts) if(v.id!==m.ow&&!v.gone&&mine(v)&&(v.id===a[2]||uzaklik(v,m.s,m.x)<cg.mayin.dalga&&v.hay<=0)) gucVur(v,'mayin',m.ow,m.pid,{x:m.x,s:m.s}); } return true; }
  if(T==='h'){ isabet(a); return true; }
  return false; }
// aynı oyuncunun yeni mayını eskisinin yerine geçer: her zaman en fazla bir etkin mayın
function mayinKoy(p,ow,s,x,t){ K.mines=K.mines.filter(m=>m.ow!==ow); const S=num(s,-50,1e5), g=TR.gen(K.base+S)-.8, o=kById(ow); K.mines.push({pid:txt(p,40),ow,s:S,x:o&&o.ic?num(x,-13,13):clamp(num(x,-13,13),-g,g),t:num(t,0,cg.mayin.omur)}); }
function alanGuc(k,ty,p,s,x,r){ gucFx(ty,k,s,x,r); for(const o of K.karts) if(o!==k&&!o.gone&&mine(o)&&uzaklik(o,s,x)<=r) gucVur(o,ty,k.id,p,{x,s}); }

// ---- darbe önceliği: Hayalet > Karşı Vuruş > koruma > Kalkan > etki. res: 1 etki, 2 kalkan, 3 hayalet/bağışık, 4 koruma, 5 yana kaçtı, 6 karşı vuruş
const FIZ={avci:1,mayin:1,sok:1,uclu:1,lider:1,kv:1,komiser:1,dolmus:1,boga:1};
function gucVur(k,ty,by,p,yer){ if(k.id===by||k.fin||k.out||k.gone||dost(k,by)||!ilkKez(p+'>'+k.id)) return 0; const o=kById(by), arka=ty==='avci'||ty==='uclu', yon=yer?Math.atan2(yer.x-k.x,arka?Math.min(yer.s-k.s,-2.2):yer.s-k.s):0, son=(res,ko=0,mik=0)=>{ emit('h',k.id,by,ko,p,ty,res,F2(yon),mik); return res; }, D=cg[ty==='kv'?'kars':ty]||{};
  if(k.hay>0||k.inv>0) return son(3); if(k.kars>0){ k.kars=0; k.kor=Math.max(k.kor,.5); const r=son(6); if(ty!=='kv'&&o&&!o.gone&&!o.fin&&!o.out) emit('f',pid(k),'kv',k.id,F2(k.s),F2(k.x),o.id,0); return r; }
  if(k.kor>0||ty==='emp'&&k.emp>0) return son(4); if(k.kal>0){ k.kal=0; k.kor=Math.max(k.kor,.35); return son(2); }
  // koruma: her darbeden sonra kısa, üst üste saldırıda uzun. Üçlü Atış'ın üç mermisi tek saldırı sayılır
  let bit=true; if(ty==='uclu'){ if(!(K.t-(k.ucT===undefined?-9:k.ucT)<1.6)) k.ucN=0; k.ucT=K.t; k.ucN=(k.ucN||0)+1; bit=k.ucN>=cg.uclu.adet; } if(bit){ const V=(k.vz||[]).filter(t=>K.t-t<cg.seri[1]&&t<=K.t); V.push(K.t); k.kor=V.length>=cg.seri[0]?cg.seri[2]:cg.koruma; k.vz=V.length>=cg.seri[0]?[]:V; }
  const yan=()=>{ const dx=k.x-yer.x; return Math.abs(dx)>.35?Math.sign(dx):(YS.hi-k.x>k.x-YS.lo?1:-1); }; let mik=0; if(D.hizKayip) k.v*=1-D.hizKayip;
  if(ty==='avci'||ty==='mayin'||ty==='lider'||ty==='kv'){ hasarla(k,ty==='lider'?20:14); if(k.y<=.02){ k.hvv+=ty==='lider'?1.6:.9; } if(ty==='lider'){ k.boost=k.nit=0; k.yuk=0; } } else if(ty==='uclu'){ hasarla(k,4); k.lv+=yan()*.9; } else if(ty==='emp'){ k.emp=cg.emp.sure; k.lok=null; if(k.nit>0){ k.nit=0; k.boost=0; } }
  else if(ty==='emici'){ mik=Math.round(Math.min(k.en,cg.emici.enerji)); k.en-=mik; if(k.nit>0){ k.nit=0; k.boost=0; } }
  else if(ty==='sok'){ const r=uzaklik(k,yer.s,yer.x), q=Math.pow(clamp(1-r/(cg.sok.menzil*1.15),0,1),.7), sd=yan(); sinir(k); const bos=sd>0?YS.hi-k.x:k.x-YS.lo, bk=clamp((bos-.15)/cg.sok.bariyer,.12,1); k.lv+=sd*cg.sok.yan*q*bk; k.v=Math.max(0,k.v+(k.s>=yer.s?1:-1)*cg.sok.boy*q); k.sokT=.8; k.sok0=k.x; }
  else if(ty==='komiser') k.slow=1.2; else if(ty==='dolmus'){ k.v*=.8; k.lv+=yan()*2.5; } else if(ty==='boga'){ k.v*=.88; k.lv+=yan()*4; }
  ulGain(k,CFG.ulti.vurulma); let ko=0; if(K.MD.can){ k.hp-=(D.hasar||20)/ARX(k).dayan; if(k.hp<=0){ ko=1; k.hp=100; k.down++; k.inv=cg.safDisi.koruma; k.v*=cg.safDisi.hiz; k.boost=k.nit=0; k.drift=0; k.chg=0; } }
  return son(1,ko,mik); }
// sonucu herkes bir kez işler: görüntü, ses, bildirim, puan
const vurAd=ty=>(ty==='kv'?'Karşı Vuruş':GUC[ty]?GUC[ty].ad:ULT[ty]?ULT[ty][0]:'').toLocaleUpperCase('tr');
function isabet(a){ const [,vid,by,ko,p,ty,res,yon,mik]=a, k=kById(vid), b=kById(by); if(!k||!ilkKez('h'+p+'>'+vid)) return; K.proj=K.proj.filter(q=>q.pid!==p); const me=k===K.me, R1=res|0, M=num(mik,0,100); fxIsabet(k,ty,R1,num(yon,-7,7),ko,b,M);
  if(me){ const ad=vurAd(ty), kim=b?b.name:''; if(R1===2){ pop('KALKAN TUTTU: '+ad,'pw'); Snd.kalkanVur(); } else if(R1===6){ pop('KARŞI VURDUN!','pw'); K.cnt.fxp+=6; } else if(R1===5) pop('YANA KAÇTIN!','pw'); else if(R1===3) pop(ad+' İÇİNDEN GEÇTİ','pw'); else if(R1===4) pop('KORUMA TUTTU','np'); else if(R1===1){ pop(ty==='emici'?(M?'ENERJİN ÇALINDI: −'+M:'ENERJİN BOŞTU'):ad+': '+kim,'bad'); if(FIZ[ty]) G.hurt=Math.max(G.hurt,ty==='lider'?.4:.22); if(navigator.vibrate) try{ navigator.vibrate(ty==='lider'?80:FIZ[ty]?40:20); }catch(e){} if(ko){ banner('SAF DIŞI KALDIN','2 saniye korunuyorsun',1300); } } }
  if(R1===1&&ty==='emici'&&b&&mine(b)&&!b.fin) b.en=Math.min(100,b.en+M);
  if(R1!==1||!b||b===k) { if(b===K.me&&!me) pop(R1===2?k.name+' KALKANLA TUTTU':R1===6?k.name+' KARŞI VURDU!':R1===5?k.name+' KAÇTI':R1===4?k.name+' KORUNUYOR':'',R1===6?'bad':'np'); return; }
  feudHit(by,vid,ko,false,FIZ[ty]&&ty!=='uclu'?30:10); if(mine(b)){ ulGain(b,ko?CFG.ulti.devirme:CFG.ulti.isabet); if(ko) b.ko++; } if(b===K.me){ K.cnt.shot++; if(ko){ K.cnt.ko++; K.cnt.coin+=10; pop(k.name+' SAF DIŞI!','sm'); sayLine(b,'vur'); Snd.grab(); } else pop(ty==='emici'?'ENERJİ ALINDI: +'+M:'İSABET: '+k.name,ty==='emici'?'pw':'np'); } }
// kodun başka yerinden gelen darbe: yalnız Patlayan Paket modunun kendi patlaması
function hurt(k,dmg,by,p){ if(k.fin||k.out||k.spin>0) return false; k.down++; k.spin=CFG.hasar.devrilme; k.inv=CFG.hasar.koruma; k.drift=0; k.chg=0; k.boost=k.nit=0; k.v*=.45; hasarla(k,30); if(k===K.me){ G.hurt=1; G.shake=.6; pop('PAKET PATLADI!','bad'); } return true; }

// ---- her fizik adımı
function ekSure(k,dt){ for(const f of ET) if(k[f]>0) k[f]=Math.max(0,k[f]-dt); k.nit=Math.max(0,Math.min(k.boost,(k.nit||0)-dt)); k.kul=Math.max(0,(k.kul||0)-dt); k.sokT=Math.max(0,(k.sokT||0)-dt); }
function ekStep(k,dt){ if(k.sokT>0&&Math.abs(k.x-k.sok0)>cg.sok.sapma*.7) k.lv*=Math.exp(-16*dt); // yanal sapma yaklaşık yarım şeritte kalır
  for(const f of ['ut','oil']) k[f]=Math.max(0,(k[f]||0)-dt); if(K.t>0&&!k.fin){ ulGain(k,CFG.ulti.saniye*dt); if(K.MD.kaos) k.en=Math.min(100,k.en+dt*26); }
  // Avcı kilidi: aynı hedefte kesintisiz süre
  if(k.item!=='avci'||k.fin||k.out||k.spin>0||K.t<0) k.lok=null; else { k.lk=(k.lk||0)-dt; if(k.lk<=0){ k.lk=.05; const h=hedefBul(k); if(!h) k.lok=null; else if(!k.lok||k.lok.id!==h.id){ k.lok={id:h.id,t:0}; } } if(k.lok){ const o=k.lok.t; k.lok.t+=dt; if(k===K.me&&o<cg.avci.kilit&&k.lok.t>=cg.avci.kilit) Snd.kilit(); } }
  if(k.spin>0||k.fin) return; for(const m of K.mines){ if(m.ow===k.id||m.t<cg.mayin.kur||m.al||Math.abs(m.s-k.s)>9||k.hay>0||k.inv>0||k.y>.9||dost(k,m.ow)) continue; const b=AM.kutu(k.krt), gec=k.v*dt; if(m.s-k.s<b.hl+.35&&m.s-k.s>-b.hl-.35-gec&&Math.abs(m.x-k.x)<b.hw+cg.mayin.yari){ const T=m['i'+k.id]; if(T===undefined||K.t-T>.5){ m['i'+k.id]=K.t; emit('q',m.pid,k.id); if(!K.mines.includes(m)) break; } } }
  for(const o of K.karts) if(o!==k&&ult(o,'boga')&&!o.gone&&Math.abs(o.s-k.s)<2.6&&Math.abs(o.x-k.x)<2) gucVur(k,'boga',o.id,'boga'+Math.floor(K.t/1.5)+o.id,{x:o.x,s:o.s}); }
// düz mermi: küçük nişan yardımı, araca ya da trafiğe çarpınca biter
function uclAdim(p,dt){ const U=cg.uclu, W=TR.gen(K.base+p.s)-.3, o=kById(p.ow); let h=null; for(const k of K.karts){ const d=k.s-p.s; if(k.id!==p.ow&&!k.gone&&!k.out&&!k.fin&&k.hay<=0&&d>0&&d<38&&Math.abs(k.x-p.x)<1.7&&!takim(k,o)&&(!h||k.s<h.s)) h=k; } if(h) p.x+=clamp(h.x-p.x,-U.yardim*dt,U.yardim*dt); const s0=p.s; p.s+=p.v*dt; p.x=clamp(p.x,-W,W);
  for(const m of K.mp) if(m.car&&m.h>=0&&p.s>m.s-m.hs&&s0<m.s+m.hs&&Math.abs(m.x-p.x)<m.hx+.1){ fxMermiSon(p); p.hit=1; return; }
  for(const k of K.karts){ if(k.id===p.ow||k.gone||k.out||k.fin||k.hay>0||k.y>1.1||takim(k,o)) continue; const b=AM.kutu(k.krt); if(p.s>k.s-b.hl-.2&&s0<k.s+b.hl&&Math.abs(k.x-p.x)<b.hw+.32){ if(mine(k)){ p.hit=1; gucVur(k,'uclu',p.ow,p.pid,{x:p.x,s:p.s}); return; } if(!p.b_){ p.b_=1; p.t=Math.max(p.t,p.T-.25); } p.s=Math.min(p.s,k.s-b.hl); } } }
function gucAdim(dt){ for(const k of K.karts) if(!k.gone) ekSure(k,dt); const C=cg.avci;
  for(const p of K.proj){ p.t+=dt; const t=p.tg&&kById(p.tg); if(p.ty==='uclu'){ uclAdim(p,dt); continue; }
    if(p.ty!=='avci'){ // Lider Vuruşu ve Karşı Vuruş: hedefe süreyle varır
      const u=clamp(p.t/p.T,0,1); if(!t||t.gone||t.out||t.fin){ p.t=1e3; continue; } const e=p.ty==='lider'?smooth(0,.82,u):u, os=p.s; p.s=lerp(p.s0,t.s,e); p.v=clamp((p.s-os)/dt,-160,200); if(p.ty==='lider'){ if(p.kx===undefined&&p.T-p.t<=cg.lider.kilit){ p.kx=t.x; if(t===K.me) Snd.kilit(); } p.x=lerp(p.x0,p.kx===undefined?t.x:p.kx,e); p.y=.8+Math.sin(Math.PI*Math.pow(u,.62))*9.5; } else { p.x=lerp(p.x0,t.x,u); p.y=.7+Math.sin(Math.PI*u)*1.6; }
      if(p.t>=p.T){ if(mine(t)){ p.hit=1; if(p.ty==='lider'&&t.kars<=0&&t.kal<=0&&Math.abs(t.x-p.kx)>cg.lider.kacis) emit('h',t.id,p.ow,0,p.pid,'lider',5,0,0); else gucVur(t,p.ty,p.ow,p.pid,{x:p.x,s:p.s0>t.s?t.s+2.2:t.s-2.2}); } else if(p.t>p.T+1.2) p.t=1e3; } continue; }
    if(p.tg&&(!t||t.gone||t.out||t.fin||t.hay>0)){ p.tg=''; p.t=Math.max(p.t,C.omur-.55); }
    const W=TR.gen(K.base+p.s)-.35; if(p.tg){ const d=t.s-p.s, kal=p.T-p.t; p.v=kal>.12?t.v+d/kal:Math.max(p.v,t.v+18); p.x+=clamp(t.x-p.x,-C.sapma*dt,C.sapma*dt); if(p.t<C.enErken&&d<3.2) p.v=Math.min(p.v,t.v); }
    p.s+=p.v*dt; p.x=clamp(p.x,-W,W); if(p.tg){ const d=t.s-p.s; if(d<1.4&&p.t>=C.enErken){ if(Math.abs(t.x-p.x)>1.7){ p.tg=''; p.t=Math.max(p.t,C.omur-.4); } else if(mine(t)){ p.hit=1; gucVur(t,'avci',p.ow,p.pid,{x:p.x,s:p.s}); } else p.s=Math.min(p.s,t.s-1); } } }
  K.proj=K.proj.filter(p=>!p.hit&&p.t<(p.ty==='avci'?C.omur:p.ty==='uclu'?p.T:900)); for(const m of K.mines){ const o=m.t; m.t+=dt; if(o<cg.mayin.kur&&m.t>=cg.mayin.kur&&Math.abs(m.s-K.cs)<40) Snd.mayinHazir(); } if(K.mines.some(m=>m.t>=cg.mayin.omur)) K.mines=K.mines.filter(m=>m.t<cg.mayin.omur);
  tehditAdim(dt); fxAdim(dt); }
// oyuncuya gelen tehlike: en yakını tek ok olarak gösterilir
function tehditAdim(dt){ const m=K.me; let b=null; if(m&&!m.fin&&!m.out&&K.t>0&&!K.done){ for(const p of K.proj) if(p.tg===m.id&&p.t<=p.T){ const d=p.ty==='avci'?Math.max(0,m.s-p.s):(p.T-p.t)*60; if(!b||d<b.d) b={ty:p.ty==='kv'?'kars':p.ty,d,sn:p.ty==='avci'?0:p.T-p.t,x:(p.kx===undefined?p.x:p.kx)-m.x,on:p.ty==='kv'&&p.s0>m.s?1:0,ac:1}; } if(!b) for(const q of K.mines){ const d=q.s-m.s; if(q.ow!==m.id&&!dost(m,q.ow)&&d>2&&d<45&&Math.abs(q.x-m.x)<2.3&&(!b||d<b.d)&&gorus(m.s,m.x,q.s,q.x)) b={ty:'mayin',d,x:q.x-m.x,on:1,ac:q.t>=cg.mayin.kur}; } if(!b) for(const k of K.karts) if(k!==m&&k.lok&&k.lok.id===m.id&&!k.gone&&(!b||m.s-k.s<b.d)) b={ty:'avci',d:m.s-k.s,x:k.x-m.x,on:0,ac:0}; }
  if(b&&b.ac&&b.ty!=='mayin'){ K.tehS=(K.tehS||0)-dt; if(K.tehS<=0){ K.tehS=clamp(b.d/90,.09,.34); Snd.yaklasan(clamp(1-b.d/90,0,1)); } } else K.tehS=0; K.teh=b; }

// ---- hız etkileri tek yerde. Aşırı Yükleme fizik dosyasında ivme ve sürüklemeye uygulanır.
function ekHiz(k,vt){ if(k.fin) return vt; if(ult(k,'haktan')) vt+=4.5; if(ult(k,'niyazi')) vt+=5; if(ult(k,'ferhat')) vt+=6.5; if(ult(k,'ruh')) vt+=3; if(ult(k,'alpcan')&&k.boost<=0) vt+=5; return modHiz(k,vt); }
// Hayalet biterken araçlar iç içeyse yalnız o çift, ayrılana kadar yok sayılır ve birbirinden yumuşakça uzaklaştırılır
function ciftGec(k,key,hay,tem){ const A=k.ayr||(k.ayr={}); if(hay){ if(tem) A[key]=1; else delete A[key]; return 1; } if(A[key]){ if(tem) return 2; delete A[key]; } return 0; }
const ayriMi=(a,b)=>a.hay>0||b.hay>0||!!(a.ayr&&a.ayr[b.id])||!!(b.ayr&&b.ayr[a.id]);

// ---- husumet: aynı kişiye üst üste 3 isabet
function feudHit(by,vid,ko,own,dmg=99){ const a=kById(by), v=kById(vid); if(!a||!v||a===v) return; const S=K.seri, k1=by+'>'+vid, k2=vid+'>'+by, key=[by,vid].sort().join('|'); a.st.vur++; v.st.yed++; if(ko) a.st.ko++;
  const F=K.feud[key]; if(F){ F.n++; if(F.kur===by){ F.int++; a.st.int++; if(a===K.me){ pop('İNTİKAM!','pw'); K.cnt.int++; K.cnt.fxp+=CFG.husumet.xp; Snd.grab(); } else if(Math.abs(a.s-K.cs)<50) sayLine(a,'int'); F.kur=vid; } return; }
  S[k1]=(S[k1]||0)+(ko||dmg>=25?1:.3); S[k2]=0; if(S[k1]>=CFG.husumet.seri){ K.feud[key]={a:by,b:vid,kur:vid,n:3,int:0}; if(a===K.me||v===K.me){ banner('HUSUMET BAŞLADI!',a.name+' ve '+v.name+' kapıştı',1900); } else pop(a.name+' ve '+v.name+' husumetli','sm'); sayLine(v,'hus'); } }
const feudWith=(a,b)=>K.feud[[a.id,b.id].sort().join('|')];

// ---- botlar: oyuncuyla aynı menzil, görüş ve süre. Yalnız görüş içindeki mayını görür.
function ekMaliyet(k,x){ let c=0; for(const m of K.mines){ const d=m.s-k.s; if(m.ow!==k.id&&d>0&&d<38&&Math.abs(m.x-x)<AM.kutu(k.krt).hw+cg.mayin.yari+.2&&m['g'+k.id]!==0){ if(m['g'+k.id]===undefined) m['g'+k.id]=gorus(k.s,k.x,m.s,m.x)?1:undefined; if(m['g'+k.id]===1) c+=26; } } for(const m of K.mp){ const d=m.s-k.s; if(d>-1&&d<36&&Math.abs(m.x-x)<m.hx+.8) c+=60*(1-d/42); }
  // Lider Vuruşu noktası sabitlenince yana kaçmayı dener (zorluğa göre her zaman yetişemez)
  if(k.kal<=0&&k.kars<=0) for(const p of K.proj) if(p.ty==='lider'&&p.tg===k.id&&p.kx!==undefined&&Math.abs(p.kx-x)<cg.lider.kacis+.5&&(p['z'+k.id]===undefined?p['z'+k.id]=Math.random()<.42*(K.Z||CFG.zorluk[1]).atak:p['z'+k.id])) c+=60; return c; }
function botGuc(k,dt,duz){ const a=k.ai, Z=K.Z||CFG.zorluk[1], P=k.per||PER.stratejik, it=k.item; if(!it){ a.use=0; a.te=null; return; } if(a.oit!==it){ a.oit=it; a.use=0; } a.use=(a.use||0)+dt; const isle=q=>Math.random()<dt*q*Z.atak, acik=o=>o!==k&&!o.gone&&!o.out&&!o.fin&&!takim(o,k), savunmasiz=o=>o.kor<=.3&&o.inv<=0&&o.hay<=0, yak=r=>K.karts.some(o=>acik(o)&&savunmasiz(o)&&uzaklik(o,k.s,k.x)<=r), kalan=K.MD.race?K.len-k.s:1e9, son=kalan<700, sira=ranks().indexOf(k);
  // tehdit algısı: atış görüldükten sonra insan gibi gecikme. Karşı Vuruş ayrıca zamanlama ister
  let te=null, kal=9; for(const p of K.proj) if(p.tg===k.id&&(p.ty!=='avci'||k.s-p.s<70)){ const q=p.ty==='avci'?(k.s-p.s)/Math.max(6,p.v-k.v):p.T-p.t; if(q<kal){ kal=q; te=p; } } if(!te) a.te=null; else if(!a.te||a.te.pid!==te.pid) a.te={pid:te.pid,t:rand(.28,.75)/Math.max(.6,Z.atak),z:rand(.15,1.15/Math.max(.7,Z.atak))}; else a.te.t-=dt; const kac=a.te&&a.te.t<=0;
  if(it==='kalkan'){ if(kac&&k.kal<=0&&k.hay<=0||k.lok===null&&K.karts.some(o=>o.lok&&o.lok.id===k.id&&o.lok.t>cg.avci.kilit)&&isle(.5)||a.use>18&&isle(.3)||son&&sira===0&&a.use>1&&isle(.25)) useItem(k); }
  else if(it==='kars'){ if(a.te&&kal<a.te.z&&k.kal<=0||a.use>22&&yak(9)&&isle(.3)) useItem(k); }
  else if(it==='avci'){ const h=k.lok&&kById(k.lok.id); if(k.lok&&k.lok.t>cg.avci.kilit+.12&&h&&(savunmasiz(h)&&h.kal<=0||a.use>9)&&isle(1.7*P.atak)) useItem(k); }
  else if(it==='uclu'){ if(k.mrm<cg.uclu.adet&&k.mrm>0&&isle(7)||K.karts.some(o=>{ const d=o.s-k.s; return acik(o)&&savunmasiz(o)&&d>3&&d<46&&Math.abs(o.x-k.x)<1.25&&Math.abs(k.psi)<.12; })&&isle(3*P.atak)) useItem(k); }
  else if(it==='emp'){ if(a.use>.6&&K.karts.some(o=>acik(o)&&savunmasiz(o)&&uzaklik(o,k.s,k.x)<cg.emp.menzil*.92&&(o.boost>0||o.s>k.s||a.use>4))&&isle(1.4)) useItem(k); }
  else if(it==='emici'){ const h=emiciHedef(k); if(h&&savunmasiz(h)&&k.en<78&&(h.en>28||a.use>7)&&isle(1.3)) useItem(k); }
  else if(it==='sok'){ if(yak(cg.sok.menzil*.5)&&isle(2.2*P.atak)) useItem(k); }
  else if(it==='mayin'){ const n=nearest(k); if(n.b&&k.s-n.b.s>5&&k.s-n.b.s<60&&a.use>.8&&isle(1)) useItem(k); }
  else if(it==='lider'){ const h=liderBul(k); if(h&&liderHazir(h)&&h.kal<=0&&(h.s-k.s>12||son)&&(son||kalan<2600||h.s-k.s>70||a.use>14)&&isle(son?2.2:.7)) useItem(k); }
  else if(it==='yukleme'){ if(duz&&k.boost<=0&&a.use>.5&&(isle(1.6)||son&&isle(3))) useItem(k); } }

// ---- işaret sıraları: her sırada iki belli silah, iki gizem kapsülü. Belli olanlar tohumdan gelir, herkeste aynıdır
function gucDagit(T,seed){ const r=mul32((seed^0x3c6ef)>>>0), A=['avci','uclu','sok','emp','emici'], B=['kalkan','kars','mayin','yukleme'], son={}, al=(L,t)=>{ const M=L.filter(k=>k!==son[t]), k=M[(r()*M.length)|0]; son[t]=k; return k; }; let s=-1,L=[],n=0; const bas=()=>{ if(!L.length) return; const q=[al(A,0),al(B,1),'gizem','gizem']; for(let i=3;i>0;i--){ const j=(r()*(i+1))|0; [q[i],q[j]]=[q[j],q[i]]; } L.forEach((o,i)=>{ o.g=q[i%4]; o.no=n++; }); L=[]; }; for(const o of T) if(o.k==='box'){ if(o.s!==s){ bas(); s=o.s; } L.push(o); } bas(); }
// gizem kapsülünden çıkan silah: sıraya ve farka göre. Ağırlıklar config.js > dagilim
function gucAgirlik(k){ const R0=ranks().filter(q=>!q.gone&&!q.out), i=Math.max(0,R0.indexOf(k)), L=R0[0], W={}, n=R0.length, sut=n<2?0:Math.round(i/(n-1)*3), geri=L?clamp((L.s-k.s)/160,0,1):0, son=K.MD.race&&K.len-k.s<K.len*.22; for(const g in cg.dagilim){ let w=cg.dagilim[g][sut]; if(i>0&&(g==='yukleme'||g==='avci'||g==='emici')) w*=1+geri*.5; if(g==='lider'){ if(!K.MD.race||i===0||(k.liN||0)>=2) w=0; else if(son) w*=cg.sonKat; } if(g==='kalkan'&&k.kal>0||g==='avci'&&i===0) w=0; if(g===k.sonG) w*=.35; W[g]=w; } return W; }
function gucSec(k){ const W=gucAgirlik(k); let t=0; for(const g in W) t+=W[g]; let q=Math.random()*t; for(const g in W) if((q-=W[g])<0){ k.sonG=g; if(g==='lider') k.liN=(k.liN||0)+1; return g; } return 'kalkan'; }
