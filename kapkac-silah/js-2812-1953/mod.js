'use strict';
// Oyun modları. Kurucu (host) çanta, bomba ve eleme kararlarını verir; puanlar host'tan yayınlanır.
MODE.length=0; const MODS=[
 {ad:'Yarış',ac:'2600 metre, bitişi ilk geçen kazanır',race:1},
 {ad:'Savaş',ac:'Güçlerle rakibin dayanıklılığını bitir, 120 saniyede en çok saf dışı bırakan kazanır',sure:120,birim:'saf dışı',can:1},
 {ad:'Çantayı Kap',ac:'Çantayı taşı, saniye başına puan al',sure:180,birim:'puan'},
 {ad:'Patlayan Paket',ac:'Paketi dokunarak rakibe ver, elinde patlamasın',sure:120,birim:'patlama'},
 {ad:'Polis Hırsız',ac:'2 polis 2 kaçak, ikinci tur roller değişir',sure:120,birim:'puan',tk:1},
 {ad:'2v2 Mahalle',ac:'Takım yarışı: sıralama + saf dışı puanı',race:1,tk:1,birim:'puan',can:1},
 {ad:'Son Kalan',ac:'Her 30 saniyede sonuncu elenir',sure:92,birim:''},
 {ad:'Kaos',ac:'Bol güç, bol turbo, bol olay',race:1,kaos:1} ];
MODS.forEach(m=>MODE.push(m.ad)); const TAK=[null,['Göztepe','#ff5a4a'],['Suadiye','#4db4ff']];
K.MD=MODS[0];
function modBegin(g){ const n=K.mode; K.MD=MODS[n]; K.bag=null; K.bom=null; K.hud=''; K.karts.forEach((k,i)=>{ k.pt=0; k.out=0; k.tm=K.MD.tk?(i%2)+1:0; }); if(n===2) K.bag={own:'',s:130,x:0,t:0}; if(n===3) K.bom={own:'',t:4,T:4,cd:0}; if(n===4) polisTur(1); if(n===6) K.el=0; }
const modSure=()=>K.MD.sure||1e9;
function polisTur(r){ K.pr=r; K.karts.forEach(k=>k.pol=(k.tm===1)===(r===1)); if(K.me) setTimeout(()=>K.view==='yaris'&&K.mode===4&&!K.done&&banner(r===1?'1. TUR':'ROLLER DEĞİŞTİ',K.me.pol?'POLİSSİN: kaçaklara çarp':'KAÇAKSIN: kapılardan geç, yakalanma',2200),r===1?2300:0); }
function modHiz(k,vt){ const n=K.mode; if(n===2&&K.bag&&K.bag.own===k.id) return vt*.94; if(n===3&&K.bom&&K.bom.own===k.id) return vt+3.5; if(n===4&&k.pol) return vt+1.6; return vt; }
const bekc=k=>isHost(), aktif=k=>!k.gone&&!k.out&&!k.fin;
function modStep(dt){ const n=K.mode, H=isHost(), t=K.t; if(t<0||K.over) return;
  if(n===2){ const B=K.bag, o=B.own&&kById(B.own); if(o&&!o.gone){ o.pt+=dt; B.s=o.s; B.x=o.x; if(H&&o.spin>0) emit('c','',+(o.s+9).toFixed(1),+clamp(o.x*.6,-3.6,3.6).toFixed(1)); } else { if(B.own) B.own=''; B.t-=dt; if(H&&B.t<=0){ let best=null; for(const k of K.karts) if(aktif(k)&&k.spin<=0&&Math.abs(k.s-B.s)<1.8&&Math.abs(k.x-B.x)<1.5) best=k; if(best) emit('c',best.id,0,0); else if(K.karts.every(k=>!aktif(k)||k.s>B.s+4)){ emit('c','',+(Math.max(...K.karts.filter(aktif).map(k=>k.s))+110).toFixed(1),+rand(-3,3).toFixed(1)); } } } }
  if(n===3){ const B=K.bom; B.t-=dt; B.cd-=dt; const o=B.own&&kById(B.own); if(H){ if(!o||o.gone){ if(B.t<=0){ const a=K.karts.filter(aktif); emit('b',pick(a).id,14); } } else if(B.t<=0) emit('B',o.id); else if(B.cd<=0) for(const k of K.karts) if(k!==o&&aktif(k)&&AM.yakin(k,o,.35)){ emit('b',k.id,+Math.max(3.5,B.t).toFixed(1)); break; } } if(o===K.me&&B.t<5&&Math.floor(B.t*2)!==K.bip){ K.bip=Math.floor(B.t*2); Snd.beep(0); } }
  if(n===4){ if(K.pr===1&&t>=60) polisTur(2); for(const k of K.karts) if(aktif(k)&&!k.pol&&mine(k)){ const c=Math.floor(k.s/160); if(k.kap===undefined) k.kap=c; if(c>k.kap){ k.kap=c; emit('p',k.id,1); } } else if(k.pol) k.kap=undefined; if(H) for(const p of K.karts) if(aktif(p)&&p.pol) for(const f of K.karts) if(aktif(f)&&!f.pol&&!(f.yak>t)&&AM.yakin(p,f,.3)){ f.yak=t+5; emit('p',p.id,3,f.id); } }
  if(n===6&&H){ const q=Math.floor(t/30); if(q>K.el&&q<4){ K.el=q; const a=K.karts.filter(aktif).sort((x,y)=>x.s-y.s); if(a.length>1) emit('X',a[0].id); } } }
function modEv(a){ const T=a[0], k=kById(a[1]); if(T==='c'&&K.bag){ K.bag.own=k?k.id:''; K.bag.t=.8; if(k){ if(k===K.me){ banner('ÇANTA SENDE','Kaç, kaptırma!',1300); Snd.grab(); } else pop(k.name+' çantayı aldı','sm'); } else { K.bag.s=num(a[2],0,1e5); K.bag.x=num(a[3],-4,4); } return true; }
  if(T==='b'&&K.bom&&k){ K.bom.own=k.id; K.bom.t=num(a[2],1,15); K.bom.cd=1.3; if(k===K.me){ pop('PAKET SENDE!','bad'); Snd.uyari(1); G.shake=.2; } else pop('Paket: '+k.name,'sm'); return true; }
  if(T==='B'&&K.bom&&k){ K.bom.own=''; K.bom.t=2.5; k.pt++; boom(k.s,k.x,1); if(mine(k)&&k.spin<=0){ k.inv=0; hurt(k,100,k.id,'bom'); } if(k===K.me) banner('PATLADI!','',1200); return true; }
  if(T==='p'&&k&&K.mode===4){ const n=num(a[2],1,3); k.pt+=n; const f=a[3]&&kById(a[3]); if(f){ f.yak=K.t+5; if(mine(f)){ f.slow=1.4; f.v*=.4; } if(k===K.me){ pop('YAKALADIN! +3','pw'); Snd.grab(); } else if(f===K.me){ pop('YAKALANDIN','bad'); Snd.siren1(); } } else if(k===K.me){ pop('KAPI +1','np'); Snd.coin(8); } return true; }
  if(T==='X'&&k){ k.out=K.t; const nm=k===K.me?'ELENDİN':k.name+' ELENDİ'; banner(nm,K.karts.filter(aktif).length+' kişi kaldı',1700); boom(k.s,k.x,.6); Snd[k===K.me?'caught':'smash'](); return true; }
  return false; }
const tkPuan=t=>K.karts.filter(k=>k.tm===t).reduce((a,k)=>a+modPuan(k),0);
function modPuan(k){ if(K.mode===5){ const r=K.karts.slice().sort((a,b)=>((a.fin||1e9)-(b.fin||1e9))||(b.s-a.s)).indexOf(k); return [10,6,4,2][r]+k.ko*2; } return Math.floor(k.pt||0); }
function modRanks(){ const n=K.mode, L=K.karts.slice(); if(n===1) return L.sort((a,b)=>(b.ko-a.ko)||(a.down-b.down)||(b.s-a.s)); if(n===2) return L.sort((a,b)=>(b.pt-a.pt)||(b.s-a.s)); if(n===3) return L.sort((a,b)=>(a.pt-b.pt)||(b.s-a.s)); if(n===6) return L.sort((a,b)=>((b.out||1e9)-(a.out||1e9))||(b.s-a.s)); if(K.MD.tk){ const A=tkPuan(1),B=tkPuan(2), w=A===B?0:A>B?1:2; return L.sort((a,b)=>((b.tm===w)-(a.tm===w))||(modPuan(b)-modPuan(a))||(b.s-a.s)); } return L.sort((a,b)=>((a.fin||1e9)-(b.fin||1e9))||(b.s-a.s)); }
const modYazi=k=>{ const n=K.mode; if(n===1) return k.ko+' saf dışı'; if(n===6) return k.out?Math.round(k.out)+'. sn elendi':'Ayakta'; if(n===2||n===3||K.MD.tk) return modPuan(k)+' '+K.MD.birim; return ''; };
function modHud(m){ const n=K.mode; if(n===2){ const o=K.bag.own&&kById(K.bag.own); return o===m?'Çanta sende: '+modPuan(m):o?'Çanta: '+o.name:'Çanta '+Math.max(0,Math.round(K.bag.s-m.s))+' m ileride'; } if(n===3){ const o=K.bom.own&&kById(K.bom.own); return o===m?'PAKET SENDE: '+Math.max(0,Math.ceil(K.bom.t)):o?'Paket: '+o.name+' '+Math.max(0,Math.ceil(K.bom.t)):'Paket geliyor'; } if(n===4) return (m.pol?'POLİS: yakala':'KAÇAK: kapıya '+Math.max(0,Math.round(160-m.s%160))+' m')+'   '+tkPuan(m.tm)+' - '+tkPuan(3-m.tm); if(n===5) return TAK[m.tm][0]+' '+tkPuan(m.tm)+' - '+tkPuan(3-m.tm)+' '+TAK[3-m.tm][0]; if(n===6) return m.out?'Elendin':'Eleme: '+Math.max(0,Math.ceil(30-K.t%30))+' sn'; if(n===7) return 'KAOS'; return ''; }
function modDraw(cs,cz,t){ const n=K.mode; if(n===2){ const B=K.bag, o=B.own&&kById(B.own), z=cs-B.s, y=o?o.y+1.95:.9+Math.sin(t*3)*.12; if(z<cz&&z>-420){ R.add('bag',trs(B.x,y,z,t*2,o?.0125:.02),ONE,ZERO); R.glow(B.x,y,z,o?1.1:1.9,1.6,1.1,.25,3); if(!o) R.glows.push(B.x,3.4,z,.5,2.4,1.7,.4,-1,0,7,0,0); } }
  if(n===3&&K.bom.own){ const o=kById(K.bom.own); if(o){ const z=cs-o.s, q=Math.sin(t*(K.bom.t<5?15:7))>0; if(z<cz) { R.add('w_tup',trs(o.x,o.y+1.75,z,t*3,.7),ONE,[q?4:.2,0,0,0]); R.glow(o.x,o.y+2.1,z,q?1.3:.6,3,.4,.1); } } }
  if(n===4){ for(const k of K.karts) if(k.pol&&aktif(k)){ const z=cs-k.s; if(z<cz&&z>-380){ const f=(t*1.4)%1<.5; R.glow(k.x-.3,k.y+1.9,z,.75,f?3:.2,.1,.15); R.glow(k.x+.3,k.y+1.9,z,.75,.1,.3,f?.2:3.2); } } if(!K.me.pol||1) for(let i=Math.floor(cs/160)-1;i*160-cs<620;i++) if(i>0){ R.soluk=solma(cs-i*160,620,120); R.add('gantry',trs(0,0,cs-i*160,0,1.27,0,0,1,1),[1.6,1.2,.3,1],[2.5,0,0,0]); } R.soluk=1; } }
