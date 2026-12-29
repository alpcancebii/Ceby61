'use strict';
// ------------------------------------------------------------------ kayıt
const store={ get(k,d){ try{ const v=localStorage.getItem('kapkac.'+k); return v===null?d:JSON.parse(v); }catch(e){ return d; } }, set(k,v){ try{ localStorage.setItem('kapkac.'+k,JSON.stringify(v)); }catch(e){} } };
const UPG={ magnet:{ad:'Mıknatıs',ac:'Altınları kendine çeker',base:7,add:1.6}, cay:{ad:'Demli Çay',ac:'Turbo: önüne çıkanı devir',base:4,add:.8}, nazar:{ad:'Nazar Boncuğu',ac:'Bir çarpmayı yutar',base:14,add:5}, x2:{ad:'2X Skor',ac:'Skoru ikiye katlar',base:9,add:2} };
const COST=[100,250,500,1000,2000];
const FITS=[{ad:'Klasik Siyah',c:0,t:[0,0,0,0],p:[0,0,0,0],h:'#1b1a1f'},{ad:'Kadıköy Bordo',c:200,t:[.42,.025,.05,1],p:[0,0,0,0],h:'#8c1a2e'},{ad:'Boğaz Mavisi',c:300,t:[.03,.17,.5,1],p:[.25,.21,.15,1],h:'#2c6fd0'},{ad:'Beyaz Tişört',c:400,t:[.8,.77,.7,1],p:[.05,.08,.17,1],h:'#ece6da'},{ad:'Çınar Yeşili',c:600,t:[.05,.25,.09,1],p:[.06,.055,.05,1],h:'#2f8a45'},{ad:'Altın Çocuk',c:1500,t:[1.0,.52,.05,1],p:[.02,.02,.025,1],h:'#ffbf2e'}];
const MIS=[['coins',120,'altın topla',80],['near',12,'kıl payı geç',90],['grabs',2,"kez çantayı Güven'den al",120],['slides',15,'kez kay',70],['jumps',25,'kez zıpla',70],['dist',2500,'metre koş',110],['smash',6,'engeli çayla devir',120],['pasaj',1,'kez pasaja dal',100],['power',8,'güç topla',90],['escape',3,'kez polisi atlat',110]];
const Sv={ wallet:store.get('wallet',0), up:Object.assign({magnet:0,cay:0,nazar:0,x2:0},store.get('up',{})), fits:store.get('fits',[0]), fit:store.get('fit',0), best:store.get('best',0), far:store.get('far',0), mis:store.get('mis',null), sound:store.get('sound',true), seen:store.get('seen',0), next:store.get('misNext',3) };
if(!Array.isArray(Sv.mis)||Sv.mis.length!==3) Sv.mis=[[0,0],[1,0],[2,0]];
const saveAll=()=>{ store.set('wallet',Sv.wallet); store.set('up',Sv.up); store.set('fits',Sv.fits); store.set('fit',Sv.fit); store.set('best',Sv.best); store.set('far',Sv.far); store.set('mis',Sv.mis); store.set('misNext',Sv.next); store.set('seen',Sv.seen); };

const Set0=Object.assign({gfx:0,mus:1,fx:1,btn:1,sol:false,shake:true,blur:true,harita:true,ayna:true,ses:0,rahat:true,fps:false},store.get('ayar',{}));
// ------------------------------------------------------------------ durum
const G={ state:'load', t:0, t0:0, dist:0, speed:0, slow:1, slowT:0, lane:1, x:0, y:0, objs:[], cam:{e:[2,1.5,-3],a:[0,1.2,0],f:1,r:0}, fade:0 };
let E=null;
function resetGame(){ Object.assign(G,{ t:0,dist:0,speed:0,base:13,score:0,coins:0,lane:1,px:1,x:-1.2,y:0,vy:0,air:false,jumpT:0,slide:0,slideD:.6,buf:null,bufT:0,laneT:9,lean:0,hits:0,invul:0,near:false,policeT:0,policeZ:18,caughtT:0,stumble:0,shake:0,hurt:0,objs:[],rowIn:0,rowZ:-62,
  hasBag:true,snatchIn:1e9,combo:0,comboT:0,plak:0,power:{magnet:0,cay:0,nazar:0,x2:0},powIn:170,portalIn:760,pas:0,pasEnd:0,intro:0,semt:0,safe:1,tut:Sv.seen<1?0:9,slow:1,slowT:0,stepT:0,flash:0,fallA:0,
  cnt:{coins:0,near:0,grabs:0,slides:0,jumps:0,dist:0,smash:0,pasaj:0,power:0,escape:0}, gv:{phase:'none',z:9,x:.7,lane:1,dist:9,win:0,hasBag:false,y:0,laneT:0,base:10} }); Px.length=0; resetStreet(); }

// ------------------------------------------------------------------ engeller — bz: şerit düzenindeki yeri; karşıdan gelen araç z'yi bundan türetir, böylece hizalar hiç bozulmaz
const OB={ taxi:{h:1.9,half:2.1,kind:'car',s:.044,drive:1}, redcar:{h:1.7,half:2.1,kind:'car',s:.044,drive:1}, policecar:{h:1.7,half:2.1,kind:'car',s:.044}, cart:{h:2,half:.9,kind:'car',s:.021,m:'simit'}, barrier2:{h:.85,half:.35,kind:'low',s:.0225}, cone:{h:.95,half:.35,kind:'low',s:.0095}, gate:{h:2.15,half:.35,kind:'high',s:.0232,m:'barrier'} };
function put(type,lane,bz){ const o=Object.assign({type,lane,x:W.laneX[lane],y:0,bz,z:bz,yaw:0},OB[type]); o.k=o.m||type; if(o.drive&&!G.pas){ o.yaw=-Math.PI/2; o.adv=rand(7,10); o.honk=Math.random()<.3; } else if(o.kind==='car') o.yaw=type==='cart'?-Math.PI/2:Math.PI/2; else if(type==='cone') o.yaw=rand(0,6); else o.yaw=Math.PI/2; o.adv=o.adv||0; o.z=o.pz=bz-o.adv; G.objs.push(o); return o; }
function coinRow(lane,z,n,shape=0){ for(let i=0;i<n;i++) G.objs.push({type:'coin',kind:'coin',k:'coin',lane,x:W.laneX[lane],y:shape===1?.95+Math.sin(i/(n-1)*Math.PI)*1.5:shape===2?.5:.95,bz:z-(i-(shape?(n-1)/2:0))*1.9,z,pz:z,adv:0,half:.5}); }
function putPower(lane,z,p){ G.objs.push({type:'pow',pow:p||pick(['magnet','cay','nazar','x2','cay','magnet']),kind:'pow',lane,x:W.laneX[lane],y:1.05,bz:z,z,pz:z,adv:0,half:.6}); }
const HARD=['taxi','redcar','taxi','redcar','policecar','cart'], LOW=['barrier2','cone','barrier2'];
function spawnRow(){ const d=clamp(G.dist/2600,0,1), z=G.rowZ; const spd=Math.max(14,G.base); const L=[0,1,2,3].sort(()=>Math.random()-.5); const r=Math.random(); const jumpy=()=>Math.random()<.5?pick(LOW):'gate'; const treat=(l,t)=>coinRow(l,z,t==='gate'?4:5,t==='gate'?2:1); let gap=1.42-.55*d;
  if(G.pas){ if(r<.6){ const t=jumpy(); put(t,L[0],z); treat(L[0],t); coinRow(L[1],z+4,6); coinRow(L[2],z-2,6); } else for(const l of L) coinRow(l,z,6); G.rowZ-=spd*1.0; return; }
  if(G.tut<3){ const t=[['taxi','redcar'],['barrier2'],['gate']][G.tut]; if(G.tut===0){ put('taxi',1,z); put('redcar',0,z); put('taxi',3,z-1); coinRow(2,z+3,5); } else for(const l of [0,1,2,3]){ put(t[0],l,z); if(l===1) treat(l,t[0]); } G.rowZ-=30; G.tut++; return; }
  if(r<.34){ put(pick(HARD),L[0],z); put(pick(HARD),L[1],z-rand(0,2)); if(Math.random()<.35+d*.5) put(pick(HARD),L[3],z-rand(0,2)); else coinRow(L[3],z+2,3); if(Math.random()<.25+d*.5){ const t=jumpy(); put(t,L[2],z); treat(L[2],t); } else coinRow(L[2],z+4,6); }
  else if(r<.52){ const t=jumpy(); for(const l of L) put(t==='cone'&&l!==L[0]?'barrier2':t,l,z); treat(L[0],t); }
  else if(r<.68){ const a=pick(LOW); put(a,L[0],z); put('gate',L[1],z); put(pick(HARD),L[2],z); put(Math.random()<.5?pick(HARD):pick(LOW),L[3],z); treat(L[0],a); }
  else if(r<.86){ const m=Math.random()<.5?0:1, w=[[0,1],[2,3]], A=w[m], B=w[1-m]; const step=Math.max(11.5,spd*.62); for(const l of A) put(pick(HARD),l,z); if(d>.45) put(pick(HARD),m?3:0,z); coinRow(m?1:2,z+3,4); for(const l of B) put(pick(HARD),l,z-step); coinRow(m?2:1,z-step+1,4); G.rowZ-=step; gap+=.12; }
  else { put(pick(HARD),L[0],z); const t=jumpy(); put(t,L[1],z); treat(L[1],t); if(d>.3) put(jumpy(),L[3],z); coinRow(L[2],z+3,5); }
  G.rowZ-=Math.max(15,spd*gap)+rand(0,4); }

// ------------------------------------------------------------------ girdi
const can=()=>G.state==='run'&&G.intro>1.5;
function moveLane(d){ if(!can()) return; const n=clamp(G.lane+d,0,3); if(n!==G.lane){ G.px=G.lane; G.lane=n; G.laneT=0; Snd.lane(); } }
function jump(){ if(!can()) return; if(G.air){ G.buf='jump'; G.bufT=.18; return; } G.slide=0; const T=lerp(.76,.6,clamp((G.speed-13)/24,0,1)); G.airT=T; G.g=8*1.55/(T*T); G.vy=4*1.55/T; G.air=true; G.jumpT=0; G.cnt.jumps++; Snd.jump(); Fx.dust(G.x,.2,4); }
function down(){ if(!can()) return; if(G.gv.win>0){ grabBag(); return; } if(G.air){ G.vy=Math.min(G.vy,-17); G.buf='slide'; G.bufT=.35; return; } G.slideD=lerp(.74,.56,clamp((G.speed-13)/24,0,1)); G.slide=G.slideD; G.cnt.slides++; Snd.slide(); Fx.dust(G.x,.3,6); }
{ let s=null; const st=$('stage'); const go=(dx,dy)=>Math.abs(dx)>Math.abs(dy)?moveLane(dx>0?1:-1):dy<0?jump():down(); const inUI=e=>e.target.closest&&e.target.closest('button,.scroll,input,a');
  st.addEventListener('touchstart',e=>{ Snd.unlock(); if(inUI(e)){ s=null; return; } const t=e.changedTouches[0]; s={x:sX(t),y:sY(t),t:performance.now(),u:false}; },{passive:true});
  st.addEventListener('touchmove',e=>{ if(!inUI(e)&&e.cancelable) e.preventDefault(); if(!s) return; const t=e.changedTouches[0],dx=sX(t)-s.x,dy=sY(t)-s.y; if(Math.max(Math.abs(dx),Math.abs(dy))>24){ if(!s.u||performance.now()-s.t>140){ go(dx,dy); s={x:sX(t),y:sY(t),t:performance.now(),u:true}; } } },{passive:false});
  st.addEventListener('touchend',e=>{ if(s&&!s.u&&!inUI(e)&&performance.now()-s.t<260) jump(); s=null; });
  let m=null; st.addEventListener('mousedown',e=>{ if(!inUI(e)) m=[sX(e),sY(e)]; }); st.addEventListener('mouseup',e=>{ if(!m) return; const dx=sX(e)-m[0],dy=sY(e)-m[1]; m=null; Math.max(Math.abs(dx),Math.abs(dy))>24?go(dx,dy):jump(); });
  addEventListener('keydown',e=>{ if(e.repeat) return; const k=e.key; if(k==='ArrowLeft'||k==='a') moveLane(-1); else if(k==='ArrowRight'||k==='d') moveLane(1); else if(k==='ArrowUp'||k==='w'||k===' '){ if(G.state==='run'){ jump(); e.preventDefault(); } } else if(k==='ArrowDown'||k==='s') down(); else if(k==='Escape'||k==='p') togglePause(); });
  document.addEventListener('visibilitychange',()=>{ if(document.hidden){ if(G.state==='run') togglePause(); Snd.pauseAll(true); } else Snd.pauseAll(false); }); }

// ------------------------------------------------------------------ kurallar
const mult=()=>(1+Math.min(4,Math.floor(G.combo/4)))*(G.hasBag&&G.intro>=9?2:1)*(G.power.x2>0?2:1);
function addScore(n){ G.score+=n*mult(); }
function combo(n=1){ G.combo+=n; G.comboT=4.2; }
let popN=0; function pop(txt,cls=''){ const kp=$(typeof K!=='undefined'&&K.on?'pops2':'pops'); while(kp.children.length>2) kp.firstChild.remove(); const e=document.createElement('div'); e.className='pop '+cls; e.textContent=txt; e.style.left=(50+(popN++%3-1)*13)+'%'; $(typeof K!=='undefined'&&K.on?'pops2':'pops').appendChild(e); setTimeout(()=>e.remove(),900); }
let banT; function banner(t,sub='',dur=1700){ const B=$(typeof K!=='undefined'&&K.on?'banner2':'banner'); B.innerHTML=''; const a=document.createElement('b'); a.textContent=t; const s=document.createElement('span'); s.textContent=sub; B.append(a,s); B.className='on'; clearTimeout(banT); banT=setTimeout(()=>B.className='',dur); }
function slowmo(k,t){ G.slow=k; G.slowT=t; }
function flash(a,c='#fff'){ if(rahat()) a=Math.min(a*.35,.16); const f=$('flash'); f.style.background=c; if(f.animate){ if(f._a) f._a.cancel(); f._a=f.animate([{opacity:a},{opacity:0}],{duration:400}); } }
function startSnatch(){ const g=G.gv; g.phase='snatch'; g.t=0; g.z=7; g.x=G.x+2.2; g.y=0; }
function grabBag(){ const g=G.gv; if(g.phase!=='flee') return; g.win=0; g.phase='gone'; g.t=0; g.hasBag=false; G.hasBag=true; G.cnt.grabs++; G.snatchIn=rand(520,820); addScore(250); combo(4); Snd.grab(); flash(.4,'#ffd36b'); banner('ÇANTA SENDE!','Çanta elindeyken skor 2 kat'); Fx.confetti(G.x,1.6,-1.5,70); slowmo(.35,.45); G.shake=.25; }
function gvLane(g){ const near=G.objs.filter(o=>!o.gone&&o.kind==='car'&&o.z>g.z-15&&o.z<g.z+3); const free=[0,1,2,3].filter(l=>!near.some(o=>o.lane===l)); if(!free.length||free.includes(g.lane)) return g.lane; return free.sort((a,b)=>Math.abs(a-g.lane)-Math.abs(b-g.lane))[0]; }
function stepGuven(dt){ const g=G.gv; g.t=(g.t||0)+dt; if(g.phase==='none'){ if(G.hasBag&&G.state==='run'&&!G.pas){ G.snatchIn-=G.speed*dt; if(G.snatchIn<=0) startSnatch(); } return; }
  if(g.phase==='snatch'){ const k=clamp(g.t/.8,0,1); g.z=lerp(7,-.5,k*k); g.x=lerp(G.x+2.4,G.x+.65,k); if(k>=1) snatched(); return; }
  if(g.phase==='flee'){ if(G.state==='run'){ if(g.win>0){ g.win-=dt/Math.max(.3,G.slow); g.base=1.7; if(g.win<=0){ g.base=11; g.tries=(g.tries||0)+1; banner('SIYRILDI!','Güven elinden kaçtı'); } } else { g.base=Math.max(1.7,g.base-dt*(G.power.cay>0?2.4:.72)); if(g.base<=1.8&&g.dist<2.6){ g.win=1.9; Snd.ready(); slowmo(.55,.7); } } } else g.base+=dt*7;
    g.dist=damp(g.dist,g.base,g.base>g.dist?1.7:1.2,dt); g.z=-g.dist; g.laneT-=dt; if(g.laneT<=0){ g.lane=gvLane(g); g.laneT=.2; } g.x=damp(g.x,W.laneX[g.lane],8,dt); const hop=G.objs.find(o=>!o.gone&&(o.kind==='low')&&o.lane===g.lane&&Math.abs(o.z-g.z)<2.2); g.y=hop?Math.max(g.y,Math.cos((hop.z-g.z)/2.2*1.57)*1.3):Math.max(0,g.y-dt*5); g.duck=G.objs.some(o=>!o.gone&&o.kind==='high'&&o.lane===g.lane&&Math.abs(o.z-g.z)<2.4); return; }
  if(g.phase==='gone'){ g.z+=G.speed*dt*.6; g.x=damp(g.x,7.4,3,dt); g.y=g.x>5.1?.18:0; if(g.z>10) g.phase='none'; } }
function snatched(){ const g=G.gv; G.hasBag=false; Object.assign(g,{hasBag:true,phase:'flee',base:10,dist:.7,lane:G.lane,laneT:0,duck:false}); Snd.snatch(); G.shake=.3; slowmo(.3,.4); Fx.dust(G.x,-.4,8); if(G.intro>=9) banner('GÜVEN ÇANTAYI KAPTI!','Yetiş ve aşağı kaydır'); }
function takePower(p){ G.power[p]=UPG[p].base+UPG[p].add*Sv.up[p]; G.cnt.power++; Snd.power(); const c={magnet:[3,.5,.5],cay:[3.4,1.5,.3],nazar:[.4,1.4,3.6],x2:[3.2,2.2,.4]}[p]; Fx.burst(G.x,G.y+1.1,-.3,c); pop(UPG[p].ad+'!','pw'); if(p==='cay'){ G.shake=.2; flash(.25,'#ff9a3c'); } addScore(25); }
function smash(o){ o.fly={vx:(o.x-G.x)*2+rand(-3,3)+(o.x>=G.x?3:-3),vy:rand(6,9),vz:-rand(4,12),r:rand(-6,6)}; o.kind='fly'; G.cnt.smash++; addScore(40); combo(1); Snd.smash(); G.shake=.35; Fx.sparks(o.x,.9,o.z,20); pop('DEVİRDİN!','sm'); }
function crash(o,side){ if(G.invul>0) return; if(G.power.cay>0){ smash(o); return; }
  if(G.power.nazar>0){ G.power.nazar=0; G.invul=1.4; Snd.shield(); Fx.burst(G.x,G.y+1,-.4,[.4,1.5,4],40); banner('NAZAR ÇIKTI!','Boncuk çarpmayı yuttu'); flash(.35,'#6ec6ff'); if(side) G.lane=G.px; else if(o.kind!=='car') smash(o); else o.gone=true; return; }
  G.shake=.55; G.hurt=1; G.combo=0; if(navigator.vibrate) try{ navigator.vibrate(60); }catch(e){} Fx.sparks(lerp(G.x,o.x,.4),.9,-.4,24); Snd.hit();
  if(G.hasBag&&G.plak<2){ G.plak++; Snd.crack(); pop(G.plak===1?'PLAK ÇATLADI':'PLAK KIRILDI','bad'); }
  if(G.near){ caught(); return; }
  G.near=true; G.policeT=9.5; G.invul=1.5; G.stumble=.65; G.speed*=.62; slowmo(.4,.25); if(side) G.lane=G.px; else if(o.kind==='car') { o.gone=true; Fx.sparks(o.x,1,o.z,16); } else { o.fly={vx:rand(-3,3),vy:5,vz:-9,r:5}; o.kind='fly'; } const g=G.gv; if(g.phase==='flee'){ g.base=Math.min(22,g.base+6); g.win=0; } }
function caught(){ G.state='caught'; G.caughtT=0; G.vy=0; G.slide=0; Snd.caught(); Snd.music(0); slowmo(.35,.8); }
function enterPasaj(){ G.pas=1; G.pasEnd=G.dist+G.base*8.5; G.cnt.pasaj++; G.objs=[]; G.rowZ=-26; for(let i=0;i<9;i++) spawnRow(); flash(1,'#ffe2b0'); banner('PASAJ!',G.near?'Polisi atlattın':'Kestirme yol, bol altın'); if(G.near){ G.near=false; G.cnt.escape++; } G.policeZ=18; addScore(150); Snd.semt(); }
function exitPasaj(){ G.pas=0; G.objs=[]; G.rowZ=-55; G.portalIn=rand(900,1300); flash(1,'#fff'); banner('CADDEYE ÇIKTIN',''); }

function step(dt){ G.t+=dt; const run=G.state==='run';
  if(run){ G.intro+=dt; if(!G.shown&&G.intro>.95){ G.shown=1; snatched(); banner('GÜVEN ÇANTAYI KAPTI!','Polis de seni hırsız sandı. Koş!',2400); G.gv.base=11; } if(G.intro<.95){ const g=G.gv; g.phase='intro'; const k=G.intro/.95; g.z=lerp(8,-.5,k); g.x=G.x+lerp(1.3,.7,k); }
    const target=G.intro<.95?0:G.base*(G.power.cay>0?1.42:1); G.base=Math.min(37,G.base+dt*(G.base<22?.2:.105)); G.speed=damp(G.speed,target,G.stumble>0?1.2:(G.intro<3?2.6:3),dt); G.stumble=Math.max(0,G.stumble-dt); }
  else if(G.state==='caught'){ G.caughtT+=dt; G.speed=Math.max(0,G.speed-dt*34); G.y=Math.max(0,G.y-dt*7); }
  const dz=G.speed*dt; G.dist+=dz; stepStreet(dt,dz,30); G.rowZ+=dz; G.laneT+=dt; G.invul=Math.max(0,G.invul-dt); if(run) addScore(dz*.5);
  for(const o of G.objs){ o.bz+=dz; o.pz=o.z; o.z=o.adv?o.bz-o.adv*Math.min(1,Math.max(0,-o.bz)/46):o.bz; if(o.fly){ o.x+=o.fly.vx*dt; o.y+=o.fly.vy*dt; o.fly.vy-=20*dt; o.bz+=o.fly.vz*dt; o.roll=(o.roll||0)+o.fly.r*dt; if(o.y<0){ o.y=0; o.fly.vy*=-.35; } } }
  G.objs=G.objs.filter(o=>o.z<10&&!o.gone);
  if(run){ while(G.rowZ>SP) spawnRow(); 
    if(!G.pas){ G.powIn-=dz; if(G.powIn<=0){ G.powIn=rand(190,290); putPower((Math.random()*4)|0,G.rowZ+7); } G.portalIn-=dz; if(G.portalIn<=0){ if(G.gv.phase==='flee') G.portalIn=60; else { G.portalIn=1e9; const l=Math.random()<.5?0:3; const z=G.rowZ-2; G.objs.push({type:'portal',kind:'portal',lane:l,x:W.laneX[l],y:0,bz:z,z,pz:z,adv:0,half:.4}); coinRow(l,z+13,6); G.rowZ-=20; } } }
    const tx=W.laneX[G.lane]; const ox=G.x; G.x=damp(G.x,tx,13.5,dt); G.lean=damp(G.lean,clamp((tx-G.x)*.16,-.3,.3),14,dt);
    if(G.bufT>0) G.bufT-=dt; if(G.air){ G.vy-=G.g*dt; G.y+=G.vy*dt; G.jumpT+=dt; if(G.y<=0){ G.y=0; G.air=false; Snd.land(); Fx.dust(G.x,.1,5); if(G.bufT>0){ const b=G.buf; G.bufT=0; b==='jump'?jump():down(); } } }
    if(G.slide>0){ G.slide-=dt; if(Math.random()<dt*30) Fx.dust(G.x,.4,1); if(Math.random()<dt*24) px({x:G.x+rand(-.3,.3),y:.06,z:.3,vx:rand(-1,1),vy:rand(.5,2),vz:rand(1,4),g:9,s:.03,r:4,gr:2,b:.6,life:.3,add:1}); }
    else if(!G.air){ G.stepT-=dt*G.speed; if(G.stepT<0){ G.stepT=4.6; Snd.step(1); if(E.wet>.6&&!G.pas) for(let i=0;i<4;i++) px({x:G.x+rand(-.2,.2),y:.05,z:.1,vx:rand(-1.4,1.4),vy:rand(1,2.4),g:9,s:.04,r:.5,gr:.6,b:.8,a:.5,life:.35,world:.6}); else Fx.dust(G.x,.2,1); } }
    for(const p in G.power) G.power[p]=Math.max(0,G.power[p]-dt); if(G.comboT>0){ G.comboT-=dt; if(G.comboT<=0) G.combo=0; }
    stepGuven(dt);
    if(G.near){ G.policeT-=dt*(G.power.cay>0?3:1); G.policeZ=damp(G.policeZ,2.7,2.4,dt); if(G.policeT<=0){ G.near=false; G.cnt.escape++; pop('POLİSİ ATLATTIN!','pw'); addScore(100); } } else G.policeZ=damp(G.policeZ,18,.7,dt);
    if(G.pas&&G.dist>G.pasEnd) exitPasaj();
    collide(dt); const s=Math.floor((G.dist+4)/SEMT_LEN); if(s>G.semt){ G.semt=s; banner(SEMT[(s)%SEMT.length],'+'+(s*100)+' puan'); addScore(s*50); Snd.semt(); }
    if(G.power.cay>0&&Math.random()<dt*60) px({x:G.x+rand(-.3,.3),y:G.y+rand(.2,1.7),z:.3,vx:rand(-.5,.5),vy:rand(0,1),vz:rand(4,9),s:rand(.06,.16),ds:-.25,r:1.6,gr:.6,b:.08,life:.35,add:1,world:.2});
  } else if(G.state==='caught'){ G.policeZ=damp(G.policeZ,.9,3,dt); stepGuven(dt); if(G.caughtT>2.5&&G.state==='caught') endRun(); }
  G.shake=Math.max(0,G.shake-dt); G.hurt=Math.max(0,G.hurt-dt*1.6); stepPx(dt,dz); ambientPx(E||envAt(0,0),dt,G.speed,G.pas); }
function collide(dt){ for(const o of G.objs){ if(o.gone||o.kind==='fly') continue; const dx=Math.abs(o.x-G.x);
    if(o.kind==='coin'){ if(G.power.magnet>0&&o.z>-15&&o.z<2){ const k=1-Math.exp(-dt*11); o.x+=(G.x-o.x)*k; o.y+=(G.y+1-o.y)*k; o.bz+=(-.2-o.bz)*k*.5; } if(o.z>-.75&&o.pz<.6&&dx<.95&&Math.abs(o.y-(G.y+(G.slide>0?.5:.95)))<1.1){ o.gone=true; G.coins++; G.cnt.coins++; addScore(5); G.run=(G.t-(G.lastC||0)<.5)?(G.run||0)+1:0; G.lastC=G.t; Snd.coin(G.run); Fx.coin(o.x,o.y,-.2); } continue; }
    if(o.kind==='pow'){ if(o.z>-.7&&o.pz<.6&&dx<1.1&&G.y<1.5){ o.gone=true; takePower(o.pow); } continue; }
    if(o.kind==='portal'){ if(o.pz<0&&o.z>=0&&dx<1.15&&!G.pas){ enterPasaj(); return; } if(o.z>0&&o.pz<=0&&!G.pas) G.portalIn=rand(500,800); continue; }
    if(!o.done&&o.z-o.half>.3){ o.done=true; if(o.kind==='car'&&dx<3.2&&G.laneT<.6){ G.cnt.near++; combo(2); addScore(30); Snd.near(G.combo); pop('KIL PAYI!','np'); } else if(o.kind!=='car'&&dx<1){ combo(1); addScore(10); } }
    if(o.honk&&o.z>-32&&o.lane===G.lane){ o.honk=false; Snd.horn(); }
    if(o.hit||Math.max(o.z,o.pz)<-(o.half+.32)||Math.min(o.z,o.pz)>o.half+.32||dx>1.05+(o.kind==='car'?.1:0)) continue;
    if(o.kind==='low'&&G.y>o.h-.32) continue; if(o.kind==='high'&&(G.slide>0||G.y>1.9)) continue;
    if(o.kind==='car'&&G.laneT<.22&&dx>.95) { const side=o.z>-o.half+.4; if(side){ crash(o,true); if(G.state!=='run') return; continue; } }
    o.hit=true; crash(o,false); if(G.state!=='run'||G.pas) return; } }

// ------------------------------------------------------------------ çizim
const zero=new Float32Array(16);
function buildEnv(){ E=envAt(G.dist,G.t0||0); if(G.pas){ E.pas=1; E.sunCol=[.5,.36,.2]; E.sun=dirOf(-.1,1.2); E.zen=[.5,.34,.2]; E.hor=[.62,.4,.22]; E.glow=[.25,.14,.05]; E.gnd=[.28,.2,.13]; E.fog=[.75,.47,.25]; E.fogD=1/95; E.wet=0; E.night=.4; E.lamp=0; E.rain=0; E.ray=0; E.exp=.86; E.star=0; E.sat=1.08; }
  if(G.policeZ<14&&G.state!=='menu'){ const k=smooth(14,5,G.policeZ), f=(G.t0*2.6)%1; const a=f<.5?1:.08,b=1.08-a; E.pl.set([-3,1.7,G.policeZ+1.4,17, 3,1.7,G.policeZ+1.4,17],0); E.pc.set([5.5*k*a,.25*k*a,.3*k*a, .25*k*b,.7*k*b,7*k*b],0); }
  if(G.power&&G.power.cay>0){ E.pl.set([G.x,1.1,.6,7],8); E.pc.set([3,1.2,.25],6); }
  E.hurt=(G.hurt||0)*.7; E.speedFx=G.state==='run'&&Set0.blur?clamp((G.speed-20)/26,0,.75)+(G.power.cay>0?.35:0):0; }
function camera(dt){ const c=G.cam, asp=R.canvas.clientWidth/R.canvas.clientHeight, por=asp<1; let e,a,f,k=9; const t=G.t0;
  if(G.state==='menu'){ const s=Math.sin(t*.22); e=[.35+s*.5,1.25+Math.sin(t*.31)*.1,-3.3]; a=[por?-1.15:-1.05,por?.92:1.05,0]; f=por?.86:.62; k=4; }
  else if(G.state==='caught'||G.state==='result'){ const q=G.caughtT||0; e=[G.x+Math.sin(q*.5+.5)*3.2,1.5+q*.25,-3.4+q*.25]; if(e[0]>4.6) e[0]=4.6; a=[G.x,.65,.5]; f=por?1:.8; k=2.6; }
  else { const v=clamp((G.speed-13)/26,0,1), sl=G.slide>0?1:0; e=[G.x*.72,(por?3.55:2.9)-sl*.55+G.y*.22-v*.25,(por?6.5:5.4)-v*.35]; a=[G.x*.8,1.28+G.y*.2-sl*.25,-6.5]; f=(por?1.08:.88)+v*.17+(G.power.cay>0?.12:0); k=G.intro<3?3.2:12; if(G.intro<.9){ e=[.7,1.25,-2.9]; a=[-1.1,1.1,.2]; f=.95; k=5; } else if(G.intro<1.7){ e=[1.3,1.7,4.2]; a=[-1.1,1.1,-3.5]; f=1.05; k=5; } if(G.gv.win>0){ f-=.1; } }
  for(let i=0;i<3;i++){ c.e[i]=damp(c.e[i],e[i],k,dt); c.a[i]=damp(c.a[i],a[i],k,dt); } c.f=damp(c.f,f,5,dt); const run=G.state==='run'&&G.speed>5; const n=G.shake>0&&Set0.shake?G.shake*.32:0; const bob=run&&!G.air&&G.slide<=0?Math.sin(t*G.speed*.92)*.018:0; const j=q=>(Math.sin(t*61+q*9)+Math.sin(t*83+q*31))*.5*n; const roll=-(G.lean||0)*.09+j(3)*.05;
  return { eye:[c.e[0]+j(0),Math.max(.35,c.e[1]+bob+j(1)),c.e[2]+j(2)*.5], at:[c.a[0]+j(4)*.6,c.a[1]+bob*.6+j(5)*.6,c.a[2]], fov:c.f, roll }; }
let rA='wait',rT=0,pA='wait',pT=0,rM=0;
function runnerAnim(dt){ let an='run',spd=.72+G.speed/27; if(G.state==='menu'||(G.state==='run'&&G.intro<.95)){ an='wait'; spd=1; } else if(G.state==='caught'||G.state==='result'){ an='fall'; spd=1.1; } else if(G.air){ an='jump'; } else if(G.slide>0) an='slide'; if(an!==rA){ pA=rA; pT=rT; rA=an; rT=an==='run'?.2:0; rM=1; } rM=Math.max(0,rM-dt*(an==='run'?8:12)); rT+=dt*spd; pT+=dt*.4; }
const HS=.0197;
function drawScene(dt,view){ R.begin(); R.prep(E,view); const cz=view.eye[2], back=G.state==='menu'||G.intro<2.2||G.state==='caught'||G.state==='result'; const cull=back?26:cz;
  if(G.pas) drawPasaj(E,12,-150,cull); else drawStreet(E,cull);
  for(const o of G.objs){ if(o.gone) continue; const far=o.z<-32;
    if(o.kind==='coin'){ R.add('coin',trs(o.x,o.y-.33,o.z,G.t0*3.2+o.z*.25,.0066),[1.3,1.12,.8,1],[.55,0,0,0],true); if(o.z>-40&&!o.adv) R.decal(o.x,o.z,.32,.3,.35); if(o.z>-26&&hash(Math.floor(G.t0*3)+Math.floor(o.x*9+o.bz-G.dist))>.86) R.glow(o.x+.12,o.y+.15,o.z+.2,.32,1.6,1.1,.4,1,G.t0*2); continue; }
    if(o.kind==='pow'){ const y=o.y+Math.sin(G.t0*3)*.12, m={magnet:'magnet',cay:'cay',nazar:'nazar',x2:'x2'}[o.pow]; const c={magnet:[1.6,.2,.2],cay:[1.8,.8,.15],nazar:[.2,.7,1.9],x2:[1.7,1.2,.2]}[o.pow]; R.add(m,trs(o.x,y-(o.pow==='cay'||o.pow==='magnet'?.4:0),o.z,G.t0*2.2,1.25),ONE,[o.pow==='nazar'?.25:.6,0,0,0]); R.glow(o.x,y,o.z,1.25,c[0]*.5,c[1]*.5,c[2]*.5); R.glow(o.x,y,o.z,.75+Math.sin(G.t0*5)*.08,c[0]*.5,c[1]*.5,c[2]*.5,3); R.decal(o.x,o.z,.5,.5,.5); continue; }
    if(o.kind==='portal'){ R.add('portal',trs(o.x,0,o.z,0,1),ONE,[2.2,0,0,0]); R.add('portalsign',trs(o.x,0,o.z,0,1),ONE,[1.8,0,0,0]); R.glow(o.x,1.6,o.z-.3,2.3,1.2,.62,.2); continue; }
    const car=o.half>2; let sy=o.s, sz=o.s; if(o.type==='gate') sy=.0335; const y=o.y+(o.type==='cone'?0:0); R.add(o.k,trs(o.x,y,o.z,o.yaw,o.s,0,o.roll||0,sy,sz),ONE,ZERO,far); if(o.type==='cone') for(const d of [-.72,.72]) R.add('cone',trs(o.x+d,y,o.z+.1,d*5,o.s*.95,0,o.roll||0),ONE,ZERO,far);
    if(o.z>-60&&!o.fly) car?R.decal(o.x,o.z,1.18,2.45,.85,.02,8):R.decal(o.x,o.z,o.kind==='car'?1.1:1.25,o.kind==='car'?1.1:.35,.6);
    if(o.drive&&!o.fly&&o.z>-130){ const n=.35+E.night*1.1, fl=o.honk===false&&Math.sin(G.t0*30)>0?2:1; for(const d of [-.68,.68]) R.glow(o.x+d,.66,o.z+2.2,.34+E.night*.25,1.5*n*fl,1.35*n*fl,1.05*n*fl); if(E.night>.3) R.glows.push(o.x,.05,o.z+5.2,1.5, .5*E.night,.45*E.night,.34*E.night,-1, 0,2.3,0,1); if(o.type==='taxi') R.glow(o.x,1.95,o.z,.35,1.1*n,.8*n,.25*n); }
    if(o.type==='policecar'&&!o.fly&&o.z>-120){ const f=(G.t0*2.3+o.lane*.3)%1<.5; R.glow(o.x-.32,1.78,o.z,.85,f?2.6:.15,.1,.15); R.glow(o.x+.32,1.78,o.z,.85,.1,.3,f?.2:3); for(const d of [-.7,.7]) R.glow(o.x+d,.8,o.z+2.15,.28,1.2,.06,.04); } }
  if(G.state==='menu'){ drawKart({x:-1.75,y:0,z:2.5,yaw:.62+Math.sin(G.t0*.5)*.05,hv:Math.sin(G.t0*38)*.004,chr:Sv.chr,krt:Sv.krt,pnt:Sv.pnt,kz:kzPack()}); R.decal(-1.75,2.5,.95,1.35,.8); }
  // Haktan
  const fit=FITS[Sv.fit]||FITS[0]; const map={slide:'run'}; let an=map[rA]||rA, t=rT, an2=map[pA]||pA, t2=pT; const sl=G.slide>0?smooth(0,.12,G.slideD-G.slide)*smooth(0,.14,G.slide):0; if(rA==='slide') t=.33; if(pA==='slide') t2=.33; if(rA==='jump') t=clamp(G.jumpT/(G.airT||.7),0,1)*(ANIM.haktan.jump.frames-1)/ANIM.haktan.jump.fps; if(rA==='wait') t=G.t0; if(pA==='jump') t2=.4;
  const blink=G.invul>0&&G.state==='run'&&G.power.nazar<=0&&Math.floor(G.t0*15)%2===0; const M=trs(G.x+(rA==='slide'?0:0),G.y+sl*.24,-sl*.45,Math.PI-(G.lean||0)*1.1,HS,-1.22*sl,(G.lean||0)*.55);
  if(!blink){ const h=xf(M,drawChar('haktan',an,t,M,fit.t,fit.p,an2,t2,rM)); if(G.hasBag){ const sw=G.state==='run'?Math.sin(G.t0*9)*.14:0; R.add('bag',trs(h[0],h[1]-.47+sl*.2,h[2]+.02,Math.PI+sw,.0052,sw*.8,(G.lean||0))); } }
  const sh=1/(1+G.y*.9); R.decal(G.x,.05,.62*sh+.15,(.5+sl*.6)*sh+.12,.8*sh);
  if(G.power.nazar>0){ const p=G.power.nazar<2.5&&Math.sin(G.t0*18)<0?.2:1; R.glow(G.x,G.y+1,.1,1.75,.05*p,.3*p,.75*p,3,G.t0); R.glow(G.x,G.y+1,.1,1.7,.02*p,.12*p,.3*p); for(let i=0;i<3;i++){ const a=G.t0*2.4+i*2.09; R.add('nazar',trs(G.x+Math.cos(a)*.95,G.y+1.1+Math.sin(a*1.7)*.2,Math.sin(a)*.95,G.t0*3,.42),ONE,[.3,0,0,0]); } }
  if(G.power.magnet>0) R.glow(G.x,G.y+1,0,1.1+(G.t0*2%1)*1.6,.8*(1-G.t0*2%1),.1,.1,3);
  if(G.power.cay>0){ R.glow(G.x,G.y+1,.4,1.9,.38,.14,.02); }
  // Güven
  const g=G.gv; if(g.phase!=='none'&&g.phase!=='gone'?g.z<cull-.5:g.phase==='gone'&&g.z<cz-.6){ const d=g.duck?.7:0; const Mg=trs(g.x,g.y+d*.12,g.z,g.phase==='gone'?2:Math.PI-(W.laneX[g.lane]-g.x)*.12,2.12,-d); const h=xf(Mg,drawChar('guven','run',G.t0*(.8+G.speed/30)+.5,Mg)); if(g.hasBag) R.add('bag',trs(h[0],h[1]-.47,h[2],Math.PI+.3,.0052)); R.decal(g.x,g.z,.6,.5,.75/(1+g.y),g.y>.1&&g.phase==='gone'?.2:.02); if(g.win>0){ const p=.5+.5*Math.sin(G.t0*16); R.glow(g.x,g.y+1,g.z,1.5+p*.3,1.4,.95,.2,3); } }
  // polis ekibi
  if(G.policeZ<cz-.7||((G.state==='caught'||G.state==='result')&&G.policeZ<12)){ const st=G.state==='caught'||G.state==='result'; for(const [i,ox,oz] of [[0,-.15,0],[1,-1.55,.75],[2,1.45,1.05]]){ const x=st?G.x+[.05,-1.1,1.15][i]:lerp(G.x,0,.35)+ox+Math.sin(G.t0*1.6+i*2)*.14, z=G.policeZ+oz*(st?.4:1)+(st&&i===0?.7:0); if(!st&&z>cz-.8) continue; const M2=trs(x,0,z,st?Math.atan2(G.x-x,.25-z)||Math.PI:Math.PI,.0197*(1+i*.015)); drawChar('police','run',st?.12+i*.4+Math.min(.12,G.caughtT*.1):G.t0*1.25+i*.37,M2); R.decal(x,z,.6,.5,.75); } }
  packPx(); }

// ------------------------------------------------------------------ arayüz
const SCR=['load','menu','hud','pause','result','shop','hub','gar','lob','khud','ayar','kar']; function show(...ids){ for(const s of SCR) $(s).classList.toggle('hidden',!ids.includes(s)); }
const nf=n=>Math.floor(n).toLocaleString('tr-TR');
function toMenu(){ resetGame(); G.state='menu'; G.near=false; G.shown=0; G.gv.phase='none'; G.cam.e=[1.4,1.4,-4.4]; G.cam.a=[-1.2,1,0]; G.cam.f=.9; Snd.music(0); show('menu'); drawMenu(); }
function drawMenu(){ $('mLig').textContent=ligOf(Sv.cup); $('mBest').textContent=nf(Sv.best); $('mWal').textContent=nf(Sv.wallet); $('mis').innerHTML=''; for(const [i,v] of Sv.mis){ const m=MIS[i]; const d=document.createElement('div'); d.className='mi'; const p=Math.min(1,v/m[1]); d.innerHTML='<i></i><span></span><b></b>'; d.children[0].style.width=p*100+'%'; d.children[1].textContent=m[1]+' '+m[2]; d.children[2].textContent=nf(Math.min(v,m[1]))+'/'+nf(m[1]); $('mis').appendChild(d); } }
function startRun(){ Snd.unlock(); const from=G.state; resetGame(); G.shown=0; G.state='run'; G.cam.e=[.7,1.25,-3.1]; G.cam.a=[-1.1,1.1,.2]; if(from!=='menu') G.cam.f=.95; G.rowZ=-66; Snd.music(1); show('hud'); $('banner').className=''; $('tut').className=Sv.seen<1?'on':''; }
function togglePause(){ if(G.state==='run'){ G.state='pause'; show('hud','pause'); Snd.pauseAll(true); } else if(G.state==='pause'){ G.state='run'; show('hud'); Snd.pauseAll(false); } }
const HEAD=[['YILDIRIM','KAÇAK'],0];
function headline(){ const c=G.cnt; const s=['GÖZTEPE','CADDEBOSTAN','ERENKÖY','SUADİYE','BOSTANCI','KIZILTOPRAK','SELAMİÇEŞME','FENERYOLU'][Math.floor(G.dist/SEMT_LEN)%8]; const P=[]; if(G.score>Sv.best) P.push(['MAHALLE SENİ KONUŞUYOR!','Esnaf tek ağız: “Böyle koşan görmedik.”']); if(c.grabs>=2) P.push(['ÇANTA YİNE EL DEĞİŞTİRDİ','Güven şaşkın: “Tam kaptım, geri aldı.”']); if(c.smash>=3) P.push(['ÇAYI İÇTİ, CADDEYİ DEVİRDİ','Tanıklar demin koyu olduğunu söylüyor.']); if(c.pasaj>0) P.push(['PASAJDA NEFES KESEN TAKİP','Sahaf: “Bir şey almadan çıktı.”']); if(c.near>=8) P.push(['KIL PAYI ÜSTÜNE KIL PAYI','Taksiciler hâlâ kornaya basıyor.']); if(G.dist<300) P.push(['KAÇIŞ KISA SÜRDÜ','Polis: “Daha ısınmamıştık.”'],['İLK KÖŞEDE ENSELENDİ','Caddede hayat normale döndü.']); if(!P.length) P.push([s+"'DE BÜYÜK KOVALAMACA",'Kaçak, polisin nefesini ensesinde hissetti.'],['CADDEDE AKŞAM KOŞUSU','Görgü tanıkları önce maraton sandı.']); return pick(P); }
function endRun(){ G.state='result'; const [h,sub]=headline(); const bonus=G.hasBag?[500,150,0][G.plak]:0; const sc=Math.floor(G.score)+bonus; const best=sc>Sv.best; if(best) Sv.best=sc; Sv.far=Math.max(Sv.far,Math.floor(G.dist)); G.cnt.dist=Math.floor(G.dist); let rew=0; $('rMis').innerHTML=''; Sv.mis=Sv.mis.map(([i,v])=>{ const m=MIS[i]; v+=G.cnt[m[0]]; if(v>=m[1]){ rew+=m[3]; const d=document.createElement('div'); d.textContent='Görev tamam: '+m[1]+' '+m[2]+' (+'+m[3]+')'; $('rMis').appendChild(d); let n=Sv.next; while(Sv.mis.some(q=>q[0]===n%MIS.length)) n++; Sv.next=n+1; return [n%MIS.length,0]; } return [i,v]; });
  const ids=new Set(); Sv.mis=Sv.mis.map(q=>{ while(ids.has(q[0])) q=[(q[0]+1)%MIS.length,0]; ids.add(q[0]); return q; }); Sv.wallet+=G.coins+rew; if(G.dist>120) Sv.seen++; saveAll();
  $('rHead').textContent=h; $('rSub').textContent=sub; $('rScore').textContent=nf(sc); $('rDist').textContent=nf(G.dist)+' m'; $('rCoin').textContent='+'+nf(G.coins+rew); $('rGrab').textContent=G.cnt.grabs; $('rNear').textContent=G.cnt.near; $('rBest').classList.toggle('hidden',!best); $('rPlak').textContent=!G.hasBag?'Çanta ve plak Güven’de kaldı':['Plak sapasağlam: +500','Plak çatlak: +150','Plak kırıldı'][G.plak]; $('rNo').textContent='SAYI '+(Sv.seen+1); show('result'); }
function drawShop(){ $('sWal').textContent=nf(Sv.wallet); }
function bindUI(){ const on=(id,f)=>$(id).addEventListener('click',e=>{ e.stopPropagation(); Snd.unlock(); Snd.ui(); f(); }); on('bShop',()=>{ show('shop'); drawShop(); }); on('bBack',()=>{ show('menu'); drawMenu(); }); const ss=()=>{ sesCiz(); Snd.set(Sv.sound); }; on('bSound',()=>{ Sv.sound=!Sv.sound; store.set('sound',Sv.sound); ss(); }); ss(); }
let hudT=0; const tx=(id,v)=>{ const e=$(id); if(e._v!==v){ e._v=v; e.textContent=v; } }, tg=(id,c,v)=>$(id).classList.toggle(c,v);
function hud(dt){ hudT+=dt; if(hudT<.06) return; hudT=0; tx('hScore',nf(G.score)); tx('hCoin',nf(G.coins)); tx('hMul','x'+mult()); $('hCombo').style.transform='scaleX('+(G.combo?clamp(G.comboT/4.2,0,1):0)+')'; const g=G.gv; tg('hGv','hidden',!(g.phase==='flee'&&G.intro>2)); tx('hGvD',Math.max(1,Math.round(g.dist))+' m'); $('hGvF').style.width=clamp(100-(g.dist-1.7)*9,4,100)+'%'; tg('grab','hidden',!(g.win>0)); tg('hPol','hidden',!G.near); tg('siren','on',G.near); tg('hPlak','hidden',!G.hasBag||G.intro<9); $('hPlak').dataset.s=G.plak;
  for(const k in UPG){ const e=$('p_'+k),v=G.power[k]; e.classList.toggle('hidden',v<=0); if(v>0) e.style.setProperty('--p',v/(UPG[k].base+UPG[k].add*Sv.up[k])); }
  if(Sv.seen<1&&G.intro>1.7){ const n=G.objs.filter(o=>o.kind!=='coin'&&o.kind!=='pow'&&o.kind!=='portal'&&!o.done&&o.z>-40).sort((a,b)=>b.z-a.z)[0]; const m=!n?(G.dist<60?'Sağa sola kaydır: şerit değiştir':''):n.kind==='car'?'Sağa sola kaydır':n.kind==='low'?'Yukarı kaydır: zıpla':'Aşağı kaydır: altından kay'; tx('tut',G.dist<190?m:''); $('tut').className=G.dist<190&&m?'on':''; } }

// ------------------------------------------------------------------ döngü + otomatik kalite
let last=0, ft=[], qWait=0;
const Q={ base:0, trial:0, lock:false };
function applyQ(){ if((R.sh.s===1024)!==(R.q<2)) R.mkShadow(R.q<2?1024:2048); store.set('perf2',[R.q,+R.scale.toFixed(3)]); }
function tuneQ(ms){ if(Q.lock) return; if(qWait>0){ qWait--; return; } const yr=K.on&&K.view==='yaris'&&!K.done, N=yr?150:45; ft.push(ms); if(ft.length<N) return; ft.sort((a,b)=>a-b); const m=ft[(N*.6)|0]; ft=[]; if(yr&&(m<24||performance.now()-(Q.son||-1e9)<12000)) return; if(yr) Q.son=performance.now();
  // yarışta yalnız çözünürlük küçük adımla değişir: gölge, yansıma ve kenar yumuşatma ortada kapanıp açılmaz. Gerekiyorsa kalite basamağı yarıştan sonra düşer
  if(yr){ if(!(m>30&&m<36.5&&Q.trial>1)){ if(R.scale>.6) R.scale=Math.max(.6,R.scale*(m>30?.86:.92)); else Q.dus=1; } Q.trial=Math.max(1,(Q.trial||0)); qWait=12; return; }
  if(Q.dus){ Q.dus=0; if(R.q>0){ R.q--; R.scale=Math.max(R.scale,.72); applyQ(); qWait=12; return; } }
  if(Q.trial&&m>30&&m<36.5&&Math.abs(m-Q.base)<1.6&&++Q.trial>3){ R.q=2; R.scale=1; Q.lock=true; applyQ(); return; } // telefon 30 fps'e kilitli (düşük güç modu): kaliteyi boşuna düşürme
  if(m>18.4){ if(!Q.trial){ Q.trial=1; Q.base=m; } const hard=m>27; if(R.scale>.8) R.scale*=hard?.8:.89; else if(R.q>0) R.q--; else if(R.scale>.5) R.scale*=.88; applyQ(); qWait=12; } }
function tick(dt){ G.t0=(G.t0||0)+dt; if(G.slowT>0){ G.slowT-=dt; if(G.slowT<=0) G.slow=1; } const sdt=dt*G.slow; buildEnv(); if(G.state==='run'||G.state==='caught'){ const n=Math.max(1,Math.ceil(sdt/.0125)); for(let i=0;i<n&&(G.state==='run'||G.state==='caught');i++) step(sdt/n); } else if(G.state==='menu'||G.state==='result'){ stepStreet(dt,0,30); stepPx(dt,0); ambientPx(E,dt,2,0); G.lean=0; } if(G.state==='pause') return; runnerAnim(sdt); if(G.state==='run'){ hud(dt); Snd.music(G.near||G.power.cay>0?2:1); }
  const run=G.state==='run'; Snd.amb(run&&G.near?1:0,E.rain,run?clamp((G.speed-16)/30,0,1):0,G.slow<.6&&run); buildEnv(); }
// FPS göstergesi: gerçek kare aralıklarından; ikinci sayı son 5 saniyenin en yavaş %1'i
const FP={a:new Float32Array(600),n:0,i:0,t:0}; function fpsOlc(ms){ if(!Set0.fps||ms<=0||ms>1000) return; FP.a[FP.i]=ms; FP.i=(FP.i+1)%600; FP.n=Math.min(600,FP.n+1); FP.t+=ms; if(FP.t<500) return; FP.t=0; let s=0,c=0,e=0; const L=[]; for(let j=1;j<=FP.n;j++){ const v=FP.a[(FP.i-j+600)%600]; if(s<1000){ s+=v; c++; } e+=v; L.push(v); if(e>5000) break; } L.sort((x,y)=>y-x); $('fps').textContent=Math.round(c*1000/s)+' FPS  en düşük '+Math.round(1000/L[Math.floor(L.length*.01)]); }
function frame(now){ requestAnimationFrame(frame); const raw=now-last; Ses.kare(now/1000); last=now; const dt=Math.min(.05,raw/1000); if(G.state==='pause'||G.state==='load') return; fpsOlc(raw); if(raw<400) tuneQ(raw); if(K.on){ K.frame(dt); return; } tick(dt); const v=camera(dt); drawScene(dt,v); R.render(E,v); }
const SES_DEPO={ al:k=>{ try{ return sessionStorage.getItem('kapkac.'+k); }catch(e){ return null; } }, koy:(k,v)=>{ try{ sessionStorage.setItem('kapkac.'+k,v); }catch(e){} } };
// yükleme hatası: ne olduğunu ve ne yapacağını Türkçe söyler, kodu küçük yazar
function fail(m,kod){ const E0=$('err'); E0.innerHTML=''; const b=document.createElement('b'); b.textContent=m; E0.append(b); if(kod){ const s=document.createElement('small'); s.textContent='Kod: '+String(kod).slice(0,110)+', sürüm '+SURUM; E0.append(s); } const t=document.createElement('button'); t.className='buy'; t.textContent='Tekrar dene'; t.onclick=()=>location.reload(); E0.append(t); E0.classList.remove('hidden'); }
function hataGoster(e){ console.error(e); const ic=/Instagram|FBAN|FBAV|WhatsApp|TikTok|musical_ly|Line\//i.test(navigator.userAgent), web=location.hostname.endsWith('github.io'); if(e.tur==='ag') fail('İnternet bağlantısı koptu, oyun tam inemedi.',e.message); else if(e.tur==='gl') fail(ic?'Bu uygulamanın içindeki tarayıcı 3B oyunu açamıyor. Linki Safari veya Chrome ile aç.':'Bu tarayıcı 3B oyunu açamıyor. Güncel Safari veya Chrome ile dene.',e.message); else fail('Oyun bu cihazda açılamadı.'+(web&&ic?' Linki Safari veya Chrome ile aç.':''),e.message||e); }
let oyunHata=0; addEventListener('error',e=>{ const m=e.message||''; if(!m||/^Script error|ResizeObserver/.test(m)) return; if(!window.__ready){ hataGoster(e.error||new Error(m)); return; } if(oyunHata++) return; console.error(m); });
(async()=>{ try{ R.sade=SES_DEPO.al('sade')==='1'; $('gl').addEventListener('webglcontextlost',e=>{ e.preventDefault(); if(!R.sade){ SES_DEPO.koy('sade','1'); location.reload(); } else fail('Telefonun grafik belleği doldu. Diğer sekmeleri kapatıp tekrar dene.','gl kayip'); }); try{ R.init($('gl')); }catch(e){ if(e.tur==='gl'||R.sade) throw e; console.error(e); R.sade=true; R.init($('gl')); } try{ await Promise.race([document.fonts.load('900 40px Anton','ĞÜŞİÖÇ'),new Promise(r=>setTimeout(r,2500))]); }catch(e){} { const p=store.get('perf2',null); if(Array.isArray(p)){ R.q=clamp(p[0]|0,0,2); R.scale=clamp(+p[1]||1,.45,1); if(R.q<2) R.mkShadow(1024); } } if(R.sade){ R.q=0; R.scale=.7; } await loadAssets(p=>{ $('bar').style.width=Math.round(p*100)+'%'; }); R.warm(envAt(1500,0)); await new Promise(r=>setTimeout(r)); pistKur(trkPi(BEN)); await new Promise(r=>setTimeout(r)); pistSec(trkPi(BEN)); { K.on=true; K.view='garaj'; R.tur([VT.s,VT.s-60]); } bindUI(); { const b=2200-performance.now(); if(b>0) await new Promise(r=>setTimeout(r,b)); } toMenu(); bindKart(); bindEk(); bindArayuz(); applySet(); if(Set0.gfx) applyGfx(); window.__ready=true; setTimeout(()=>AM.arkadaYukle().catch(()=>{}),2500); Ses.yukle(); last=performance.now(); requestAnimationFrame(frame); }catch(e){ hataGoster(e); } })();
