'use strict';
// Sekiz yarış gücü. Bütün denge değerleri config.js > CFG.guc içindedir.
// Yetki: bir aracın aldığı etkiyi o aracın sahibi hesaplar (botlarda oda kurucusu). Mayını kimin tetiklediğine oda kurucusu karar verir.
// Her kullanımın tek kimliği (pid) vardır; aynı kimlik ikinci kez gelirse yok sayılır.
for(const k in ITM) delete ITM[k]; for(const k in ICON) delete ICON[k];
// no: çizimdeki sembol, tur: işaret sıralarında dağılım. Kimlikler eski silah kimlikleriyle çakışmaz.
const GUC={ avci:{ad:'Avcı',no:1,tur:'saldiri',css:'#ff5a48',c:[1,.13,.07]}, emp:{ad:'EMP',no:2,tur:'elektrik',css:'#4aa8ff',c:[.10,.45,1]}, hayalet:{ad:'Hayalet',no:3,tur:'savunma',css:'#b48bff',c:[.45,.18,1]}, sok:{ad:'Şok Dalgası',no:4,tur:'saldiri',css:'#ff9a3a',c:[1,.36,.05]},
 kalkan:{ad:'Kalkan',no:5,tur:'savunma',css:'#4fe39a',c:[.08,1,.42]}, mayin:{ad:'Mayın',no:6,tur:'saldiri',css:'#ffd23f',c:[1,.68,.06]}, yukleme:{ad:'Aşırı Yükleme',no:7,tur:'hiz',css:'#ffffff',c:[.9,.95,1]}, karartma:{ad:'Karartma',no:8,tur:'elektrik',css:'#c3cad4',c:[.5,.56,.64]} };
for(const k in GUC) ITM[k]={ad:GUC[k].ad};
Object.assign(ICON,{
 avci:'<g fill="none" stroke="#ff5a48" stroke-width="4" stroke-linecap="round"><circle cx="24" cy="24" r="13"/><path d="M24 4v10M24 34v10M4 24h10M34 24h10"/></g><circle cx="24" cy="24" r="3.500" fill="#fff"/>',
 emp:'<path d="M28 4L14 24h9M31 19L19 44M31 19l-7 4" fill="none" stroke="#4aa8ff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
 hayalet:'<g fill="none" stroke-width="3" stroke-linejoin="round"><path d="M6 23v-7l3-2 3-7h13l3 7 3 2v7z" stroke="#b48bff" opacity=".6"/><path d="M16 40v-9l4-2 3-8h13l3 8 4 2v9z" stroke="#e3d4ff"/></g>',
 sok:'<g fill="none" stroke="#ff9a3a" stroke-width="4.500" stroke-linecap="round"><path d="M17 31a9 9 0 0114 0M11 24a18 18 0 0126 0M5 16a27 27 0 0138 0"/></g><circle cx="24" cy="39" r="4" fill="#fff"/>',
 kalkan:'<path d="M24 5l16.500 9.500v19L24 43 7.500 33.500v-19z" fill="none" stroke="#4fe39a" stroke-width="4.500" stroke-linejoin="round"/><path d="M24 16.500l7 4v7.500l-7 4-7-4v-7.500z" fill="#d9ffe9"/>',
 mayin:'<path d="M24 7l19 33H5z" fill="none" stroke="#ffd23f" stroke-width="4.500" stroke-linejoin="round"/><path d="M11 30h26" stroke="#ff4636" stroke-width="4" stroke-linecap="round"/>',
 yukleme:'<path d="M9 24l15-15 15 15M9 40l15-15 15 15" fill="none" stroke="#fff" stroke-width="5.500" stroke-linecap="round" stroke-linejoin="round"/>',
 karartma:'<circle cx="24" cy="24" r="13" fill="#2b3037"/><circle cx="24" cy="24" r="18" fill="none" stroke="#dfe5ec" stroke-width="3.500" stroke-dasharray="8 6"/><path d="M17 29l14-10" stroke="#dfe5ec" stroke-width="3.500" stroke-dasharray="5 4"/>' });
// kayıtlı ya da ağdan gelen eski silah kimliği hiçbir güce çevrilmez, boş yuva sayılır
const gucId=x=>typeof x==='string'&&Object.prototype.hasOwnProperty.call(GUC,x)?x:null;
const ET=['hay','kal','yuk','emp','kar','kor']; // etki süreleri (sn), yarışın fizik saatine bağlı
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
  const D={dilara:['sok',15],hurda:['emp',26],rifki:['karartma',30]}[u]; if(D) alanGuc(k,D[0],pd,k.s,k.x,D[1]);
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
function useItem(k){ const it=k.item, me=k===K.me, yok=m=>{ if(me&&!(K.yokT>K.t)){ K.yokT=K.t+.5; pop(m,'np'); Snd.bos(); } return false; }; if(K.t<0||k.fin||k.out||k.spin>0||K.over||k.kul>0) return false; if(!it) return false;
  if(it==='avci'){ const h=k.lok&&k.lok.t>=cg.avci.kilit&&kById(k.lok.id); if(!h||!hedefOlur(k,h)) return yok(k.kar>0?'KARARTMA: KİLİT YOK':k.lok?'KİLİTLENİYOR':'HEDEF YOK'); k.lok=null; bitir(); avciAt(k,h,pid(k)); return true; }
  if(it==='kalkan'&&k.kal>0||it==='hayalet'&&k.hay>0||it==='yukleme'&&k.yuk>0) return yok('ZATEN AÇIK');
  bitir(); if(it==='mayin') emit('m',pid(k),k.id,F2(k.s-AM.kutu(k.krt).hl-1.1),F2(k.x)); else emit('P',pid(k),it,k.id,F2(k.s),F2(k.x),F2(K.t)); return true;
  function bitir(){ k.item=null; k.kul=.25; if(me) K.cnt.item++; } }

// ---- olaylar: P güç, f avcı, m mayın, q mayın talebi, M mayın kararı, h isabet sonucu
function gucEv(a){ const T=a[0];
  if(T==='P'){ const [,p,ty,ow,s,x,t]=a, k=kById(ow); if(!k||!gucId(ty)||!ilkKez(p)) return true; if(ty==='kalkan') k.kal=cg.kalkan.sure; else if(ty==='hayalet'){ k.hay=cg.hayalet.sure; k.lok=null; } else if(ty==='yukleme') k.yuk=cg.yukleme.sure; else { const g=clamp(K.t-num(t,0,1e4,K.t),0,.4); alanGuc(k,ty,p,num(s,-60,1e5)+k.v*g,num(x,-13,13),cg[ty].menzil); return true; } gucFx(ty,k); return true; }
  if(T==='f'){ const [,p,ty,ow,s,x,tg,v]=a; if(ty!=='avci'||!ilkKez(p)) return true; const h=kById(tg), S=num(s,-50,1e5), d=h?Math.max(0,h.s-S):40; K.proj.push({pid:txt(p,40),ty,ow,s:S,x:num(x,-13,13),tg,v:num(v,0,120,50),t:0,T:clamp(cg.avci.varis[0]+d/cg.avci.varis[2],cg.avci.enErken+.15,cg.avci.varis[1]),iz:[]}); const o=kById(ow); if(o) gucFx('avci',o); return true; }
  if(T==='m'){ const [,p,ow,s,x]=a; if(!ilkKez(p)) return true; mayinKoy(p,ow,s,x,0); const o=kById(ow); if(o) gucFx('mayin',o); return true; }
  if(T==='q'){ const m=K.mines.find(q=>q.pid===a[1]); if(isHost()&&m&&!m.al){ m.al=1; emit('M',m.pid,a[2]); } return true; }
  if(T==='M'){ const m=K.mines.find(q=>q.pid===a[1]); if(!ilkKez('M'+a[1])) return true; if(m){ K.mines=K.mines.filter(q=>q!==m); fxMayin(m); const v=kById(a[2]); if(v&&mine(v)) gucVur(v,'mayin',m.ow,m.pid,{x:m.x,s:m.s}); } return true; }
  if(T==='h'){ isabet(a); return true; }
  return false; }
// aynı oyuncunun yeni mayını eskisinin yerine geçer: her zaman en fazla bir etkin mayın
function mayinKoy(p,ow,s,x,t){ K.mines=K.mines.filter(m=>m.ow!==ow); const S=num(s,-50,1e5), g=TR.gen(K.base+S)-.8, o=kById(ow); K.mines.push({pid:txt(p,40),ow,s:S,x:o&&o.ic?num(x,-13,13):clamp(num(x,-13,13),-g,g),t:num(t,0,cg.mayin.omur)}); }
function alanGuc(k,ty,p,s,x,r){ gucFx(ty,k,s,x,r); for(const o of K.karts) if(o!==k&&!o.gone&&mine(o)&&uzaklik(o,s,x)<=r) gucVur(o,ty,k.id,p,{x,s}); }

// ---- darbe önceliği: Hayalet > Kalkan > 1 sn darbe koruması > etki. res: 1 etki, 2 kalkan, 3 hayalet/bağışık, 4 koruma
const FIZ={avci:1,mayin:1,sok:1,komiser:1,dolmus:1,boga:1};
function gucVur(k,ty,by,p,yer){ if(k.id===by||k.fin||k.out||k.gone||dost(k,by)||!ilkKez(p+'>'+k.id)) return 0; const o=kById(by), yon=yer?Math.atan2(yer.x-k.x,ty==='avci'?Math.min(yer.s-k.s,-2.2):yer.s-k.s):0, son=(res,ko=0)=>{ emit('h',k.id,by,ko,p,ty,res,F2(yon)); return res; };
  if(k.hay>0||k.inv>0) return son(3); if(k.kal>0){ k.kal=0; return son(2); } if(FIZ[ty]&&k.kor>0) return son(4); if(ty==='emp'&&k.emp>0||ty==='karartma'&&k.kar>0) return son(4);
  if(FIZ[ty]) k.kor=cg.koruma; const yan=()=>{ const dx=k.x-yer.x; return Math.abs(dx)>.35?Math.sign(dx):(YS.hi-k.x>k.x-YS.lo?1:-1); };
  if(ty==='avci'||ty==='mayin'){ k.v*=1-cg[ty].hizKayip; hasarla(k,14); } else if(ty==='emp'){ k.emp=cg.emp.sure; if(k.nit>0){ k.nit=0; k.boost=0; } } else if(ty==='karartma'){ k.kar=cg.karartma.sure; k.lok=null; }
  else if(ty==='sok'){ const r=uzaklik(k,yer.s,yer.x), q=Math.pow(clamp(1-r/(cg.sok.menzil*1.15),0,1),.7), sd=yan(); sinir(k); const bos=sd>0?YS.hi-k.x:k.x-YS.lo, bk=clamp((bos-.15)/cg.sok.bariyer,.12,1); k.lv+=sd*cg.sok.yan*q*bk; k.v=Math.max(0,k.v+(k.s>=yer.s?1:-1)*cg.sok.boy*q); k.sokT=.8; k.sok0=k.x; }
  else if(ty==='komiser') k.slow=1.2; else if(ty==='dolmus'){ k.v*=.8; k.lv+=yan()*2.5; } else if(ty==='boga'){ k.v*=.88; k.lv+=yan()*4; }
  ulGain(k,CFG.ulti.vurulma); let ko=0; if(K.MD.can){ k.hp-=(cg[ty]&&cg[ty].hasar||20)/ARX(k).dayan; if(k.hp<=0){ ko=1; k.hp=100; k.down++; k.inv=cg.safDisi.koruma; k.v*=cg.safDisi.hiz; k.boost=k.nit=0; k.drift=0; k.chg=0; } }
  return son(1,ko); }
// sonucu herkes bir kez işler: görüntü, ses, bildirim, puan
function isabet(a){ const [,vid,by,ko,p,ty,res,yon]=a, k=kById(vid), b=kById(by); if(!k||!ilkKez('h'+p+'>'+vid)) return; K.proj=K.proj.filter(q=>q.pid!==p); const me=k===K.me, R1=res|0; fxIsabet(k,ty,R1,num(yon,-7,7),ko);
  if(me){ const ad=(GUC[ty]?GUC[ty].ad:ULT[ty]?ULT[ty][0]:'').toLocaleUpperCase('tr'), kim=b?b.name:''; if(R1===2){ pop('KALKAN TUTTU: '+ad,'pw'); Snd.kalkanVur(); } else if(R1===3) pop(ad+' İÇİNDEN GEÇTİ','pw'); else if(R1===1){ pop(ad+' VURDU: '+kim,'bad'); Snd.darbe(ty); G.shake=Math.max(G.shake,FIZ[ty]?.16:.05); if(FIZ[ty]) G.hurt=Math.max(G.hurt,.22); if(navigator.vibrate) try{ navigator.vibrate(FIZ[ty]?40:20); }catch(e){} if(ko){ banner('SAF DIŞI KALDIN','2 saniye korunuyorsun',1300); } } } else if(R1===1&&Math.abs(k.s-K.cs)<75) Ses.at(k,'darbeU');
  if(R1!==1||!b||b===k) { if(b===K.me&&R1===2) pop(k.name+' KALKANLA TUTTU','np'); return; }
  feudHit(by,vid,ko,false,FIZ[ty]?30:10); if(mine(b)){ ulGain(b,ko?CFG.ulti.devirme:CFG.ulti.isabet); if(ko) b.ko++; } if(b===K.me){ K.cnt.shot++; if(ko){ K.cnt.ko++; K.cnt.coin+=10; pop(k.name+' SAF DIŞI!','sm'); sayLine(b,'vur'); Snd.grab(); } else pop('İSABET: '+k.name,'np'); } }
// kodun başka yerinden gelen darbe: yalnız Patlayan Paket modunun kendi patlaması
function hurt(k,dmg,by,p){ if(k.fin||k.out||k.spin>0) return false; k.down++; k.spin=CFG.hasar.devrilme; k.inv=CFG.hasar.koruma; k.drift=0; k.chg=0; k.boost=k.nit=0; k.v*=.45; hasarla(k,30); if(k===K.me){ G.hurt=1; G.shake=.6; pop('PAKET PATLADI!','bad'); } return true; }

// ---- her fizik adımı
function ekSure(k,dt){ for(const f of ET) if(k[f]>0) k[f]=Math.max(0,k[f]-dt); k.nit=Math.max(0,Math.min(k.boost,(k.nit||0)-dt)); k.kul=Math.max(0,(k.kul||0)-dt); k.sokT=Math.max(0,(k.sokT||0)-dt); }
function ekStep(k,dt){ if(k.sokT>0&&Math.abs(k.x-k.sok0)>cg.sok.sapma*.7) k.lv*=Math.exp(-16*dt); // yanal sapma yaklaşık yarım şeritte kalır
  for(const f of ['ut','oil']) k[f]=Math.max(0,(k[f]||0)-dt); if(K.t>0&&!k.fin){ ulGain(k,CFG.ulti.saniye*dt); if(K.MD.kaos) k.en=Math.min(100,k.en+dt*26); }
  // Avcı kilidi: aynı hedefte kesintisiz süre
  if(k.item!=='avci'||k.kar>0||k.fin||k.out||k.spin>0||K.t<0) k.lok=null; else { k.lk=(k.lk||0)-dt; if(k.lk<=0){ k.lk=.05; const h=hedefBul(k); if(!h) k.lok=null; else if(!k.lok||k.lok.id!==h.id){ k.lok={id:h.id,t:0}; } } if(k.lok){ const o=k.lok.t; k.lok.t+=dt; if(k===K.me&&o<cg.avci.kilit&&k.lok.t>=cg.avci.kilit) Snd.kilit(); } }
  if(k.spin>0||k.fin) return; for(const m of K.mines){ if(m.ow===k.id||m.t<cg.mayin.kur||m.al||Math.abs(m.s-k.s)>9||k.hay>0||k.inv>0||k.kor>0||k.y>.6||dost(k,m.ow)) continue; const b=AM.kutu(k.krt), gec=k.v*dt; if(m.s-k.s<b.hl+.35&&m.s-k.s>-b.hl-.35-gec&&Math.abs(m.x-k.x)<b.hw+cg.mayin.yari){ const T=m['i'+k.id]; if(T===undefined||K.t-T>.5){ m['i'+k.id]=K.t; emit('q',m.pid,k.id); if(!K.mines.includes(m)) break; } } }
  for(const o of K.karts) if(o!==k&&ult(o,'boga')&&!o.gone&&Math.abs(o.s-k.s)<2.6&&Math.abs(o.x-k.x)<2) gucVur(k,'boga',o.id,'boga'+Math.floor(K.t/1.5)+o.id,{x:o.x,s:o.s}); }
function gucAdim(dt){ for(const k of K.karts) if(!k.gone) ekSure(k,dt); const C=cg.avci;
  for(const p of K.proj){ p.t+=dt; const t=p.tg&&kById(p.tg); if(p.tg&&(!t||t.gone||t.out||t.fin||t.hay>0)){ p.tg=''; p.t=Math.max(p.t,C.omur-.55); }
    const W=TR.gen(K.base+p.s)-.35; if(p.tg){ const d=t.s-p.s, kal=p.T-p.t; p.v=kal>.12?t.v+d/kal:Math.max(p.v,t.v+18); p.x+=clamp(t.x-p.x,-C.sapma*dt,C.sapma*dt); if(p.t<C.enErken&&d<3.2) p.v=Math.min(p.v,t.v); }
    p.s+=p.v*dt; p.x=clamp(p.x,-W,W); if(p.tg){ const d=t.s-p.s; if(d<1.4&&p.t>=C.enErken){ if(Math.abs(t.x-p.x)>1.7){ p.tg=''; p.t=Math.max(p.t,C.omur-.4); } else if(mine(t)){ p.hit=1; gucVur(t,'avci',p.ow,p.pid,{x:p.x,s:p.s}); } else p.s=Math.min(p.s,t.s-1); } } }
  K.proj=K.proj.filter(p=>!p.hit&&p.t<C.omur); for(const m of K.mines){ const o=m.t; m.t+=dt; if(o<cg.mayin.kur&&m.t>=cg.mayin.kur&&Math.abs(m.s-K.cs)<40) Snd.mayinHazir(); } if(K.mines.some(m=>m.t>=cg.mayin.omur)) K.mines=K.mines.filter(m=>m.t<cg.mayin.omur);
  tehditAdim(dt); fxAdim(dt); }
// oyuncuya gelen tehlike: en yakını tek ok olarak gösterilir
function tehditAdim(dt){ const m=K.me; let b=null; if(m&&!m.fin&&!m.out&&K.t>0&&!K.done){ for(const p of K.proj) if(p.tg===m.id){ const d=Math.max(0,m.s-p.s); if(!b||d<b.d) b={ty:'avci',d,x:p.x-m.x,on:0,ac:1}; } if(!b) for(const q of K.mines){ const d=q.s-m.s; if(q.ow!==m.id&&!dost(m,q.ow)&&d>2&&d<45&&Math.abs(q.x-m.x)<2.1&&(!b||d<b.d)&&gorus(m.s,m.x,q.s,q.x)) b={ty:'mayin',d,x:q.x-m.x,on:1,ac:q.t>=cg.mayin.kur}; } if(!b) for(const k of K.karts) if(k!==m&&k.lok&&k.lok.id===m.id&&!k.gone&&(!b||m.s-k.s<b.d)) b={ty:'avci',d:m.s-k.s,x:k.x-m.x,on:0,ac:0}; }
  if(b&&b.ty==='avci'&&b.ac){ K.tehS=(K.tehS||0)-dt; if(K.tehS<=0){ K.tehS=clamp(b.d/90,.09,.34); Snd.yaklasan(clamp(1-b.d/90,0,1)); } } else K.tehS=0; K.teh=b; }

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
function ekMaliyet(k,x){ let c=0; for(const m of K.mines){ const d=m.s-k.s; if(m.ow!==k.id&&d>0&&d<38&&Math.abs(m.x-x)<AM.kutu(k.krt).hw+cg.mayin.yari+.25&&m['g'+k.id]!==0){ if(m['g'+k.id]===undefined) m['g'+k.id]=gorus(k.s,k.x,m.s,m.x)?1:undefined; if(m['g'+k.id]===1) c+=26; } } for(const m of K.mp){ const d=m.s-k.s; if(d>-1&&d<36&&Math.abs(m.x-x)<m.hx+.8) c+=60*(1-d/42); } return c; }
function botGuc(k,dt,duz){ const a=k.ai, Z=K.Z||CFG.zorluk[1], P=k.per||PER.stratejik, it=k.item; if(!it){ a.use=0; a.te=null; return; } a.use=(a.use||0)+dt; const yak=r=>K.karts.some(o=>o!==k&&!o.gone&&!o.out&&!o.fin&&!takim(o,k)&&uzaklik(o,k.s,k.x)<=r), isle=q=>Math.random()<dt*q*Z.atak;
  // tehdit algısı: füze görüldükten sonra insan gibi gecikme
  let te=null; for(const p of K.proj) if(p.tg===k.id&&k.s-p.s<70) te=p; if(!te) a.te=null; else if(!a.te||a.te.pid!==te.pid) a.te={pid:te.pid,t:rand(.28,.75)/Math.max(.6,Z.atak)}; else a.te.t-=dt; const kac=a.te&&a.te.t<=0;
  if(it==='kalkan'){ if(kac&&k.kal<=0&&k.hay<=0||a.use>16&&isle(.3)) useItem(k); } else if(it==='hayalet'){ if(kac&&k.kal<=0||a.use>13&&yak(5)&&isle(.6)) useItem(k); }
  else if(it==='avci'){ if(k.lok&&k.lok.t>cg.avci.kilit+.12&&isle(1.7*P.atak)) useItem(k); } else if(it==='emp'){ if(a.use>.6&&K.karts.some(o=>o!==k&&!o.gone&&!takim(o,k)&&!o.fin&&uzaklik(o,k.s,k.x)<cg.emp.menzil*.92&&(o.boost>0||a.use>4))&&isle(1.4)) useItem(k); }
  else if(it==='sok'){ if(yak(cg.sok.menzil*.55)&&isle(2.2*P.atak)) useItem(k); } else if(it==='karartma'){ if(a.use>.5&&(K.karts.some(o=>o!==k&&o.lok&&o.lok.id===k.id&&uzaklik(o,k.s,k.x)<cg.karartma.menzil*.92)||yak(30)&&a.use>5)&&isle(1.3)) useItem(k); }
  else if(it==='mayin'){ const n=nearest(k); if(n.b&&k.s-n.b.s>5&&k.s-n.b.s<60&&a.use>.8&&isle(1)) useItem(k); } else if(it==='yukleme'){ if(duz&&k.boost<=0&&a.use>.5&&isle(1.6)) useItem(k); } }

// ---- işaret sıraları: tür, sıra kurulurken tohumdan belirlenir ve yarış boyunca değişmez
function gucDagit(T,seed){ const r=mul32((seed^0x3c6ef)>>>0), G={saldiri:[],savunma:[],hiz:[],elektrik:[]}; for(const k in GUC) G[GUC[k].tur].push(k); const son={}, al=t=>{ const L=G[t].filter(k=>k!==son[t]), k=(L.length?L:G[t])[(r()*(L.length||G[t].length))|0]; son[t]=k; return k; }; let s=-1,L=[],n=0; const bas=()=>{ if(!L.length) return; const q=[al('saldiri'),al('savunma'),al('hiz'),al('elektrik')]; for(let i=3;i>0;i--){ const j=(r()*(i+1))|0; [q[i],q[j]]=[q[j],q[i]]; } L.forEach((o,i)=>{ o.g=q[i%4]; o.no=n++; }); L=[]; }; for(const o of T) if(o.k==='box'){ if(o.s!==s){ bas(); s=o.s; } L.push(o); } bas(); }
