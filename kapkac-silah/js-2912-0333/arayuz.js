'use strict';
// CADDE arayüzü: ana menü, yarış lobisi, oda, garaj, dükkan, bildirimler, sonuç listesi. Oyun mantığı arena/kariyer/net dosyalarında kalır; burası yalnız gösterir ve mevcut işlevleri çağırır.
const ROTA={6:['170','37','M85.8 14.2L88.8 14.4L91.4 16.5L93.3 16.9L100.6 15.6L107.9 11.1L114.2 10.0L115.5 10.3L119.1 12.6L133.5 12.2L135.6 13.3L141.7 20.8L143.7 22.0L147.3 22.1L153.6 19.0L155.9 19.1L160.0 22.9L159.2 26.7L154.2 26.2L148.6 26.4L114.7 25.1L100.0 26.1L52.1 26.6L40.4 26.6L35.2 25.5L28.8 25.4L19.5 26.8L13.2 26.5L10.5 27.0L10.0 26.6L10.1 26.0L13.3 21.3L17.0 17.9L23.5 13.8L30.7 16.4L46.1 16.9L58.8 10.9L72.8 12.1L79.9 14.1L83.5 14.2'],7:['149','82','M19.1 23.5L12.9 35.3L10.1 37.5L10.1 38.6L10.9 39.5L13.9 39.7L19.5 41.9L24.8 43.2L51.9 45.4L61.4 47.3L72.7 52.8L78.9 56.6L95.5 67.7L98.9 71.9L100.0 71.8L104.9 68.2L104.8 66.5L97.1 61.7L96.4 60.8L96.6 60.2L114.9 38.5L123.5 31.8L130.2 29.3L133.1 27.1L138.9 16.5L138.1 15.1L136.3 14.7L132.7 15.1L115.0 25.4L114.1 24.8L106.6 11.0L104.5 10.0L99.0 12.4L94.6 18.9L91.4 20.6L76.3 20.5L67.9 20.0L44.0 16.1L35.1 17.7L30.9 17.8L27.9 17.2L24.5 15.0L23.8 15.9L22.8 20.6L19.1 23.5']}; // gerçek yarış rotasından üretildi (test/onizle.py)
const LOGO_Y=["M30 0H112V27H40Q29 27 29 38V62Q29 73 40 73H112V100H30Q0 100 0 70V30Q0 0 30 0Z", "M46 0H88Q99 0 102 11L126 100H95L91 83H48L38 100H4L34 10Q38 0 46 0ZM58 59H85L77 27Z", "M0 0H88Q118 0 118 30V70Q118 100 88 100H0ZM29 27V73H78Q89 73 89 62V38Q89 27 78 27Z", "M0 0H88Q118 0 118 30V70Q118 100 88 100H0ZM29 27V73H78Q89 73 89 62V38Q89 27 78 27Z", "M0 0H108V26H29V38H100V62H29V74H108V100H0Z"], LOGO_X=[0,114,250,376,502];

// ---- küçük yardımcılar
const otoResim=(krt,pnt,c)=>{ const i=el('i','oto'+(c?' '+c:'')); otoYaz(i,krt,pnt); return i; };
function otoYaz(e,krt,pnt){ const k=KRT[krt]||KRT[0], n=k.glb?pnt:pnt===ORJ?0:pnt; const v=k.id+'|'+n; if(e._o===v) return; e._o=v; e.style.backgroundImage='url(araba/'+k.id+'.webp)'; e.style.backgroundPosition=(clamp(n|0,0,12)/12*100)+'% 0'; }
const sk=e=>{ e.classList.add('sk'); return e; }, pistAd=i=>TRK[i].ad.split(' • '), kmYaz=m=>(m/1000).toFixed(2).replace('.',',')+' km';
function sesCiz(){ for(const b of document.querySelectorAll('.sesB')){ b.classList.toggle('kap',!Sv.sound); b.setAttribute('aria-pressed',Sv.sound); } }
function ortakCiz(){ for(const e of document.querySelectorAll('.cz')) if(e.tagName==='SPAN') e.textContent=nf(Sv.wallet); for(const e of document.querySelectorAll('i.oto.benim')) otoYaz(e,Sv.krt,Sv.pnt); sesCiz(); }
function pistYaz(kok,t,mod){ const [a,b]=pistAd(t), r=ROTA[t], P=kok.querySelector('.pst'); if(P._t!==t){ P._t=t; const m=r[2].match(/-?[\d.]+ -?[\d.]+/g), s=m[0].split(' ').map(Number), f=m[m.length-1].split(' ').map(Number); P.querySelector('.rt').innerHTML='<svg viewBox="0 -12 '+r[0]+' '+(+r[1]+14)+'"><path d="'+r[2]+'"/><circle cx="'+s[0]+'" cy="'+s[1]+'" r="4.6" fill="#fff"/><g transform="translate('+f[0]+' '+f[1]+')"><path d="M0 0V-20" stroke="#fff" stroke-width="1.8"/><path d="M0-20h17v11H0z" fill="#fff" stroke="none"/><path d="M0-20h4.25v3.7H0zM8.500-20h4.250v3.700H8.500zM4.250-16.300h4.250v3.700H4.250zM12.750-16.300H17v3.700h-4.250zM0-12.600h4.250V-9H0zM8.500-12.600h4.250V-9H8.500z" fill="#111" stroke="none"/></g></svg>'; }
  P.querySelector('.pad').textContent=a; P.querySelector('.gun').textContent=b||''; P.querySelector('.km').textContent=kmYaz(TRK[t].uz); P.querySelector('p').lastElementChild.textContent=MODS[mod].race?'1 Tur':'Süreli'; }

// ---- ekran geçişi: kamera hangi ekranın düzenine gidecek
{ const e=show; show=function(...ids){ e(...ids); $('bil').classList.add('hidden'); const m=ids.includes('gar')?'gar':ids.includes('hub')||ids.includes('lob')?'lobi':ids.includes('khud')||ids.includes('hud')?null:'ana'; if(m&&vtMi()) vtMod(m); ortakCiz(); }; }
toMenu=function(){ vtAc('garaj'); K.prev=null; Snd.music(0); Snd.engine(0,false); show('menu'); drawMenu(); };
toHub=function(){ vtAc('garaj'); K.prev=null; show('hub'); drawHub(); Snd.music(0); Snd.engine(0,false); Net.init().then(()=>{ if(K.view==='garaj'&&!$('hub').classList.contains('hidden')) drawHub(); }); };
toLobby=function(){ vtAc('lobi'); K.rv=0; K.rdy=false; if(isHost()&&K.g){ K.g.ph='l'; K.pubT=12; } show('lob'); drawLobby(true); Snd.music(0); Snd.engine(0,false); };
let garNereden='menu'; function garAc(nereden){ garNereden=nereden; K.prev=null; if(K.view!=='garaj') K.view='garaj'; show('gar'); drawGar(); }
function garGeri(){ K.prev=null; if(K.sess){ K.view='lobi'; show('lob'); drawLobby(true); } else if(garNereden==='hub') toHub(); else if(garNereden==='shop'){ show('shop'); drawShop(); } else { show('menu'); drawMenu(); } }

// ---- ana menü
const odulHazir=()=>{ sezonKontrol(); return SZB.filter(q=>Sv.sz.p>=q).length>Sv.sz.al; };
const davetVar=()=>!K.sess&&Davet.son&&Davet.sonAd;
function bildirimler(){ const L=[]; if(Sv.gift.d!==today()) L.push(['Günlük ödülün hazır','+'+GIFT[Sv.gift.n%7]+' altın','AL',()=>{ takeGift(); }]); if(odulHazir()) L.push(['Sezon ödülün hazır','+'+nf(SZO[Sv.sz.al])+' altın','AL',()=>{ if(!odulHazir()) return; Sv.wallet+=SZO[Sv.sz.al++]; saveK(); Snd.buy(); }]); if(davetVar()) L.push([Davet.sonAd+' seni çağırıyor','Oda kodu '+Davet.son,'KATIL',()=>{ const c=Davet.son; Davet.sonAd=''; joinRoom(c); }]); return L; }
function zilCiz(){ const n=bildirimler().length; $('mRoz').textContent=n||''; }
function bilAc(){ const B=$('bil'); if(!B.classList.contains('hidden')){ B.classList.add('hidden'); return; } bilCiz(); B.classList.remove('hidden'); }
function bilCiz(){ const B=$('bil'); B.innerHTML=''; B.className='ek-b'; const ek=(t,s,sag)=>{ const d=el('div','row'), q=el('div'); q.append(el('b','',t),el('span','',s)); d.append(q); if(sag) d.append(sag); B.appendChild(d); }; const L=bildirimler(); L.forEach(([t,s,b,f])=>{ const x=el('button','buy',b); x.onclick=()=>{ f(); note(''); ortakCiz(); zilCiz(); if(!B.classList.contains('hidden')) bilCiz(); }; ek(t,s,x); }); Sv.kq.forEach(([i,v])=>{ const m=KQ[i]||KQ[0]; ek(m[1]+' '+m[2],'Günlük görev, +'+m[3]+' altın',el('em','',Math.min(v,m[1])+' / '+m[1])); }); if(!L.length) ek('Yeni bildirim yok','Yarın yeni bir ödül gelir'); }
drawMenu=function(){ const l=lvlOf(Sv.xp); $('mAd').textContent=Sv.name; $('mLig').textContent='Seviye '+l.l+', '+ligOf(Sv.cup); $('mXp').style.width=l.x/l.n*100+'%'; $('mWal').textContent=nf(Sv.wallet); zilCiz(); ortakCiz(); };

// ---- yarış lobisi. Rakipler önceden belirlenir: önizlemede görünen otomobiller yarışta gerçekten karşına çıkar
let lobSek='tek';
function rakipSec(){ const nm=BN.slice().sort(()=>Math.random()-.5), ps=[0,1,2,3,4,5,6,7].filter(p=>p!==Sv.pnt).sort(()=>Math.random()-.5); return K.rk=[0,1,2].map(i=>['bot'+i,nm[i],0,AM.botSec(),ps[i],(Math.random()*TRL.length)|0,kzRast(),plakaRast()]); }
const rakipler=()=>{ const r=K.rk||rakipSec(); K.rk=null; return r; };
drawHub=function(){ const t=K.soloTrk===undefined?BEN:K.soloTrk, m=K.soloMod||0, tek=lobSek==='tek'; $('skT').classList.toggle('on',tek); $('skC').classList.toggle('on',!tek); $('tekP').classList.toggle('hidden',!tek); $('cokP').classList.toggle('hidden',tek); $('hbM').textContent=MODE[m]; $('hbT').textContent=pistAd(t)[0]; $('hbZ').textContent=CFG.zorluk[Sv.zor].ad; $('hbA').textContent=$('hbA2').textContent=modAc(m,t); pistYaz($('hub'),t,m);
  const R=$('hbR'), L=K.rk||rakipSec(); R.innerHTML=''; for(const r of L){ const d=el('div'), k=sk(el('span','kt2')); k.append(otoResim(r[3],r[4])); d.append(k,el('span','',r[1])); R.appendChild(d); } ortakCiz(); };
function lobAc(s){ lobSek=s; toHub(); }

// ---- oda
let lbKey2=''; drawLobby=function(force){ const S=K.sess; if(!S) return; const H=isHost(), hs=humans(), g=K.g||{trk:BEN,mod:0}, sn=Math.max(0,Math.ceil(H?K.pubT:g.cd||0)); const key=JSON.stringify([hs.map(([i,o])=>[i,o.n,o.k,o.p,o.r]),g.trk,g.mod,H,K.rdy,g.ph,K.pub,sn]); if(key===lbKey2&&!force) return; lbKey2=key;
  $('lbC').textContent=K.pub?'':S.code; $('lbHint').textContent=K.pub?(g.ph==='r'?'Yarış sürüyor, sıradaki turda giriyorsun':'Yarış '+sn+' saniye sonra. Boş yerlere bot girer'):g.ph==='r'&&!H?'Yarış sürüyor, sıradaki turda giriyorsun':'Oda kodunu arkadaşlarına gönder';
  const L=$('lbS'), h=S.hostId(); L.innerHTML=''; for(let i=0;i<4;i++){ const q=hs[i], d=sk(el('div',q?(q[0]===S.me?'me':''):'bos')), t=el('q'); if(q){ const hz=q[0]===h||q[1].r; d.append(otoResim(idx(q[1].k,KRT.length),idx(q[1].p,PNT.length))); t.append(el('b','',txt(q[1].n,12)),el('em',hz?'hz':'',q[0]===h?'Kurucu':q[1].r?'Hazır':'Bekliyor')); } else t.append(el('b','','Boş yer'),el('em','','Bot katılır')); d.append(t); L.appendChild(d); }
  const t=idx(g.trk,TRK.length); pistYaz($('lob'),t,g.mod|0); $('lbM').textContent=MODE[g.mod|0]; $('lbZ').textContent=MODS[g.mod|0].ac; const kil=!H||K.pub; $('lbM').disabled=kil; for(const b of document.querySelectorAll('#lob .sec button:not(.dg)')) b.style.visibility=kil?'hidden':''; $('bLink').classList.toggle('hidden',K.pub); $('bGar2').style.gridColumn=K.pub?'1/-1':''; $('bGo').textContent=H?'YARIŞI BAŞLAT':K.rdy?'HAZIRSIN':'HAZIRIM'; };

// ---- garaj
{ const e=drawGar; drawGar=function(){ e(); const key=GT[gTab][3]; $('gPk').classList.toggle('hidden',key!=='plk'); for(const b of $('gC').children) sk(b); if(key==='krt'){ KRT.forEach((q,i)=>{ if(q.gizli) return; const b=[...$('gC').children].find(x=>x.children[1].textContent===q.ad); if(b) b.prepend(otoResim(i,i===Sv.krt?Sv.pnt:AM.boyaOf(i))); }); } ortakCiz(); }; }
document.addEventListener('DOMContentLoaded',()=>{ const e=drawGar; drawGar=function(){ e(); ortakCiz(); }; });

// ---- dükkan
{ const e=drawShop; drawShop=function(){ e(); for(const b of $('sFit').children) sk(b); const O=$('sOto'); O.innerHTML=''; const L=KRT.map((k,i)=>i).filter(i=>!KRT[i].gizli&&!Sv.kk.includes(i)).sort((a,b)=>KRT[a].c-KRT[b].c); if(!L.length) O.appendChild(el('p','bosT','Bütün otomobiller garajında.')); L.forEach(i=>{ const b=sk(el('button')); b.append(otoResim(i,AM.boyaOf(i)),el('b','',KRT[i].ad),el('span','',nf(KRT[i].c)+' altın')); b.onclick=()=>{ Snd.ui(); garAc('shop'); gTab=0; K.prev={krt:i}; drawGar(); }; O.appendChild(b); }); ortakCiz(); }; }

// ---- kariyer
function profilYap(P,l,n){ const av=el('span','av sk'), q=el('div'), g=el('div','gir sk'), i=el('input'); av.append(otoResim(Sv.krt,Sv.pnt)); i.maxLength=12; i.value=Sv.name; i.setAttribute('aria-label','Oyuncu adın'); i.autocomplete='off'; i.addEventListener('keydown',e=>{ e.stopPropagation(); if(e.key==='Enter') i.blur(); }); i.addEventListener('change',()=>{ Sv.name=txt(i.value.trim(),12)||Sv.name; i.value=Sv.name; saveK(); }); g.append(i); q.append(g,el('span','','Seviye '+l.l+', '+LIG[n][1]+', '+nf(Sv.cup)+' kupa'),el('span','',KRT[Sv.krt].ad+', '+SEMT[Sv.semt][0]+SEMT[Sv.semt].slice(1).toLocaleLowerCase('tr'))); P.append(av,q); }
{ const e=kariyer; kariyer=function(){ e(); for(const d of $('karL').querySelectorAll('.lig>div,.semt>button')) sk(d); ortakCiz(); const o=$('karL').querySelector('.lig .on'); if(o) o.parentNode.scrollLeft=o.offsetLeft-o.parentNode.offsetLeft-60; }; }

// ---- yarış sonucu
drawRes=function(){ const L=$('krL'), S=K.sess, H=S&&isHost(); L.innerHTML=''; ranks().forEach((k,i)=>{ const d=sk(el('div',k===K.me?'me':'')); d.append(el('span','sr',i+1),otoResim(k.krt,k.pnt),el('b','',k.name)); const o=S&&k.kind==='net'?byTk(S.all(),k.id):null; if(o&&typeof o.pi==='string'&&!Sv.ark.some(a=>a.p===o.pi)){ const b=el('button','ark','Arkadaş ekle'); b.onclick=()=>{ Sv.ark.push({p:txt(o.pi,14),n:k.name}); Sv.ark=Sv.ark.slice(-30); saveK(); Snd.buy(); drawRes(); }; d.append(b); } else d.append(el('span')); d.append(el('span','sn',!K.MD.race||K.MD.tk?modYazi(k):k.fin?k.fin.toFixed(1)+' sn':k.gone?'Ayrıldı':Math.round(K.len-k.s)+' m kaldı')); if(k.tm) d.querySelector('.sr').style.color=TAK[k.tm][1]; L.appendChild(d); });
  const A=$('krA'); if(!S){ A.textContent='RÖVANŞ'; A.disabled=false; } else { const v=humans().filter(h=>h[1].rv).length; A.disabled=H?!K.over:!!K.rv; A.textContent=H?(K.over?'RÖVANŞ'+(v?' ('+v+')':''):'YARIŞ SÜRÜYOR'):K.rv?'RÖVANŞ İSTENDİ':'RÖVANŞ İSTE'; } $('krB').classList.toggle('hidden',!(H&&K.over)); if(K.over&&!K.pod&&K.done&&!K.rep){ K.pod=1; K.podT=G.t0; } };

// ---- Koşu: kendi sokağı ve koşucu modelleri yalnız burada yüklenir
{ const e=startRun; startRun=async function(){ if(K.kosuY) return; K.kosuY=1; try{ if(!ANIM.haktan){ note('Koşu hazırlanıyor',true); await kosuYukle(); } }catch(x){ note('Koşu yüklenemedi, bağlantını kontrol et.'); K.kosuY=0; return; } note(''); K.kosuY=0; if(K.sess) leaveNet(); K.on=false; K.view='kosu'; pistSec(0); e(); }; }

// ---- paylaşım kartındaki logo
function logoCiz(g,x,y,h){ const k=h/100; g.save(); g.translate(x+h*.25,y); g.transform(1,0,-.2493,1,0,0); g.scale(k,k); LOGO_Y.forEach((d,i)=>{ g.save(); g.translate(LOGO_X[i],0); g.fill(new Path2D(d),'evenodd'); g.restore(); }); g.restore(); }

// ---- bağlantılar
function bindArayuz(){ const on=(e,f)=>(typeof e==='string'?$(e):e).addEventListener('click',x=>{ x.stopPropagation(); Snd.unlock(); Snd.ui(); f(x); });
  on('bOyna',()=>lobAc('tek')); on('bArk',()=>lobAc('cok')); on('bPrf',()=>{ K.karFrom='menu'; kariyer(); }); on('bZil',bilAc); on('skT',()=>{ lobSek='tek'; note(''); drawHub(); }); on('skC',()=>{ lobSek='cok'; drawHub(); }); on('bDavet',async()=>{ await createRoom(); if(K.sess) $('bLink').click(); });
  for(const b of document.querySelectorAll('.sesB')) if(b.id!=='bSound') on(b,()=>$('bSound').click()); for(const b of document.querySelectorAll('.ayrB')) on(b,()=>openSet(b.dataset.g));
  const DN={ hbM:y=>{ K.soloMod=((K.soloMod||0)+y+MODS.length)%MODS.length; drawHub(); }, hbT:y=>{ const i=ACIK.indexOf(K.soloTrk===undefined?BEN:K.soloTrk); K.soloTrk=ACIK[(i+y+ACIK.length)%ACIK.length]; drawHub(); }, hbZ:y=>{ Sv.zor=(Sv.zor+y+4)%4; saveK(); drawHub(); }, lbM:y=>{ if(!isHost()||K.pub) return; K.g=K.g||{trk:BEN,mod:0,ph:'l',rid:0}; K.g.mod=((K.g.mod|0)+y+MODS.length)%MODS.length; netT=9; drawLobby(true); } };
  for(const b of document.querySelectorAll('[data-d]')) on(b,()=>DN[b.dataset.d](+b.dataset.y));
  for(const id of ['menu','hub','lob','gar']) vtDokun($(id)); $('stage').addEventListener('pointerdown',e=>{ if(!$('bil').classList.contains('hidden')&&!e.target.closest('#bil,#bZil')) $('bil').classList.add('hidden'); }); $('gPl').addEventListener('keydown',e=>e.stopPropagation());
  if(!store.get('surIade',0)){ store.set('surIade',1); const top=(Sv.kc||[]).reduce((t,i)=>t+(CHR[i]&&CHR[i].c||0),0); if(top>0){ Sv.wallet+=top; saveK(); setTimeout(()=>note('Sürücüler kalktı, harcadığın '+nf(top)+' altın geri yüklendi.'),600); } } // kaldırılan sürücülere harcanan altın bir kez iade edilir
  sesCiz(); }
