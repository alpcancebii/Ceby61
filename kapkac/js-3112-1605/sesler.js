'use strict';
// Kayıtlı ses efektleri. Eşleştirme ve başlangıç seviyeleri: audio/sounds.json
// Tek AudioContext Snd'den gelir. Dosya yüklenemezse cal() false döner ve çağıran yer eski kodla üretilen sesi çalar.
const Ses=(()=>{
  const TBL={}, BUF={}, ham={}, VOX=[], L={}, son={}; let N=null, B=null, tablo=null, coz=false, sk=0, on=null, dc=0;
  const SIRA=['tik','sec','sayac','basla','motor_rolanti','motor_devir','gaz','drift','drift_loop','nitro','turbo_tahliye','carpisma','metal_darbe','patlama','guc','korna','rampa','marti','bitis','zafer','cadde','gAvci','fuzePat','gUclu','ucluVur','gMayin','mayinPat','gSok','sokVur','gEmp','empVur','gEmici','gKalkan','kalkanVur','gKars','gKv','gYukleme','gLider','liderPat'];
  const ONEM={fuzePat:3,mayinPat:3,liderPat:3,gLider:3,gSok:2,gEmp:2,kalkanVur:3,gKv:2,gYukleme:2}, KIS={fuzePat:.7,mayinPat:.7,liderPat:1,gSok:.6}; // silah seslerinin önemi ve diğer sesleri kısma payı
  const MAXV=14;
  // ---- yükleme: önce baytlar (dokunma beklemeden), çözme ses açılınca
  async function yukle(){ if(tablo) return; tablo=1; try{ Object.assign(TBL,await (await fetch('audio/sounds.json')).json()); }catch(e){ tablo=null; return; } const q=SIRA.filter(k=>TBL[k]); const isci=async()=>{ while(q.length){ const k=q.shift(); try{ const r=await fetch('audio/'+TBL[k].dosya); if(!r.ok) throw 0; ham[k]=await r.arrayBuffer(); cozumle(); }catch(e){} } }; await Promise.all([isci(),isci()]); }
  async function cozumle(){ if(coz) return; if(!N){ N=Snd.dugum(); if(!N) return; kur(); } coz=true; for(let k; (k=SIRA.find(k=>ham[k]));){ const b=ham[k]; delete ham[k]; try{ BUF[k]=await N.ac.decodeAudioData(b); }catch(e){} } coz=false; Snd.ornekVar(!!(BUF.motor_devir&&BUF.motor_rolanti)); }
  function kur(){ const ac=N.ac, g=(v,d)=>{ const n=ac.createGain(); n.gain.value=v; n.connect(d); return n; }; B={}; B.mot0=g(.62,N.fx); B.mot=g(1,B.mot0); B.amb=g(1,N.fx); B.sfx=g(.82,N.fx); B.lp=ac.createBiquadFilter(); B.lp.type='lowpass'; B.lp.Q.value=.6; B.lp.frequency.value=1200; B.lp.connect(B.mot); }
  // ---- uzaklık: 9 m'de yarıya iner, 75 m'de susar
  const uzk=(s,x)=>{ const m=K.me; if(!m) return [1,0]; const dx=x-m.x, ds=s-m.s, d=Math.hypot(ds,dx*1.3); return [d>75?0:(1-d/75)/(1+Math.pow(d/9,1.5)), clamp(dx/(3+Math.abs(ds)*.35),-.85,.85)]; };
  // ---- tek seferlik ses. k: araç, s/x: yer, g: kazanç, r: hız, pr: önem, ara: aynı sesin en kısa aralığı, kis: diğerlerini kıs
  function cal(id,o={}){ const b=BUF[id]; if(!b||!N||N.ac.state!=='running') return false; const ac=N.ac, t=ac.currentTime; let g=TBL[id].volume*(o.g===undefined?1:o.g), pan=0, uz=false; if(o.k&&o.k!==K.me){ const q=uzk(o.k.s,o.k.x); g*=q[0]; pan=q[1]; uz=true; } else if(o.s!==undefined){ const q=uzk(o.s,o.x); g*=q[0]; pan=q[1]; uz=q[0]<.6; } if(g<.012) return true;
    const an=id+(uz?'~':''); if(t-(son[an]||-9)<(o.ara===undefined?.07:o.ara)) return true; son[an]=t; const pr=o.pr||(uz?0:1); if(VOX.length>=MAXV){ let e=null; for(const v of VOX) if(v.pr<=pr&&(!e||v.pr<e.pr||v.pr===e.pr&&v.g<e.g)) e=v; if(!e) return true; sus(e,.03); }
    const src=ac.createBufferSource(); src.buffer=b; src.playbackRate.value=(o.r||1)*(o.oy===0?1:rand(.965,1.035)); const n=ac.createGain(); n.gain.value=g; let u=n; if(Math.abs(pan)>.04&&ac.createStereoPanner){ u=ac.createStereoPanner(); u.pan.value=pan; n.connect(u); } src.connect(n); u.connect(id==='tik'||id==='sec'?N.fx:B.sfx); const v={id,src,n,u,g,pr,ui:id==='tik'||id==='sec'}; VOX.push(v); src.onended=()=>{ const i=VOX.indexOf(v); if(i>=0) VOX.splice(i,1); n.disconnect(); if(u!==n) u.disconnect(); }; src.start(t); if(o.kis&&!uz) kis(o.kis); return v; }
  function sus(v,d=.12){ if(!v||v===true||v.b) return; v.b=1; const t=N.ac.currentTime; v.n.gain.cancelScheduledValues(t); v.n.gain.setValueAtTime(v.n.gain.value,t); v.n.gain.linearRampToValueAtTime(0,t+d); try{ v.src.stop(t+d+.02); }catch(e){} const i=VOX.indexOf(v); if(i>=0) VOX.splice(i,1); }
  // büyük olayda müzik, motor ve ortam kısa süre geri çekilir
  function kis(g){ const t=N.ac.currentTime; if(t-dc<.2) return; dc=t; for(const [n,v] of [[N.md,.62],[B.mot,.5],[B.amb,.4]]){ const p=n.gain; p.cancelScheduledValues(t); p.setTargetAtTime(1-(1-v)*g,t,.02); p.setTargetAtTime(1,t+.28,.22); } }
  // ---- döngüler: bir kez başlar, her karede yalnız ayarı değişir
  function don(ad,id,g,r,pan,lp){ let q=L[ad]; const t=N.ac.currentTime; if(!q){ if(g<.004||!BUF[id]) return; const s=N.ac.createBufferSource(), n=N.ac.createGain(); s.buffer=BUF[id]; s.loop=true; n.gain.value=0; let u=n; if(pan!==undefined&&N.ac.createStereoPanner){ u=N.ac.createStereoPanner(); n.connect(u); } s.connect(n); u.connect(lp?B.lp:id==='cadde'?B.amb:B.mot); s.playbackRate.value=r; s.start(t,Math.random()*BUF[id].duration*.9); q=L[ad]={s,n,u,z:0}; }
    q.n.gain.setTargetAtTime(g*TBL[id].volume,t,g>0?.07:.05); q.s.playbackRate.setTargetAtTime(r,t,.06); if(q.u!==q.n) q.u.pan.setTargetAtTime(pan||0,t,.08); if(g<.004){ if(!q.z) q.z=t; else if(t-q.z>.6) bit(ad); } else q.z=0; }
  function bit(ad){ const q=L[ad]; if(!q) return; delete L[ad]; try{ q.s.stop(); }catch(e){} q.n.disconnect(); if(q.u!==q.n) q.u.disconnect(); }
  const kapat=()=>{ Snd.deniz(0); Snd.surt(0); for(const a in L) don(a,a==='cad'?'cadde':a==='rol'?'motor_rolanti':a[0]==='d'?'drift_loop':'motor_devir',0,L[a].s.playbackRate.value,0); };
  const M={ v:0, dr:0, drT:0, ds:null, bo:0, boT:0, ns:null, roll:0, gz:0, yaris:false, mt:9, son:null };
  // araca göre motor karakteri: yalnız ses tonu
  const TON={traktor:.8,cop:.82,vapur:.84,tekne:.86,minibus:.9,dolmus:.92,kurye:1.2,roket:1.14}, ton=k=>TON[KRT[k.krt].id]||1;
  // vitesli devir hissi: hızla yükselir, vites geçişinde hafif düşer
  // gerçek devirden ses hızı; uzaktaki araçta hızdan tahmin
  const devir=(v,k)=>{ if(k&&k.rpm&&mine(k)) return .5+k.rpm/7200*.95; const V=[0,13,19,25,32,40,58]; let i=0; while(i<5&&v>=V[i+1]) i++; return .8+clamp((v-V[i])/(V[i+1]-V[i]),0,1.1)*.55; };
  function kare(now){ if(!N){ if(tablo&&Snd.dugum()) cozumle(); return; } if(now-sk<.045||N.ac.state!=='running') return; const dt=Math.min(.2,now-sk); sk=now; const Y=K.on&&K.view==='yaris'&&K.me&&G.state==='kart', A=Y&&!K.done&&!K.rep&&K.t>-3.4; if(!Y&&M.yaris) temizle(); M.yaris=Y; if(!A){ kapat(); M.dr=M.bo=0; M.ds=M.ns=null; return; }
    const m=K.me, t=K.t, v=m.v, hiz=t<0?0:v, air=m.y>.05, bos=m.spin>0; const ivme=(v-M.v)/dt; M.v=v; if(m.vit>M.vit&&t>0){ cal('turbo_tahliye',{g:.26,r:1.35,ara:.25,pr:1}); } M.vit=m.vit; { const sh=TR.deniz(K.base+m.s); Snd.deniz(sh*(1-clamp(hiz/80,0,.5))); Snd.surt(m.surt>0?clamp(hiz/45,.2,1):0); if(sh>.6&&(M.vp=(M.vp||6)-dt)<=0){ M.vp=rand(18,34); Snd.vapur(); } const F=K.MD.race?K.len-m.s:1e9; if((F<150&&F>0||t>.2&&t<1.2)&&!M.tz){ M.tz=1; Snd.tezah(); } else if(F>200&&t>2) M.tz=0; } const gaz=t<0?(K.inp.dr?.55:0):bos?.15:K.inp.br?.12:clamp(.62+ivme*.05,.35,1);
    // motor: rölanti ve devir karışımı
    let r=t<0?.5+gaz*.7:devir(hiz,m)+(m.boost>0?.13:0)+(air?.12:0)+(m.drift?driftLvl(m.chg)*.025:0); r=clamp(r,.45,1.75)*ton(m); const q=t<0?gaz:smooth(3,15,hiz); don('rol','motor_rolanti',(1-q*.88)*(t<0?1.1:1),clamp(.92+hiz*.012+gaz*.12,.85,1.4)*ton(m)); don('dev','motor_devir',q*(.5+gaz*.5)*(m.boost>0?.82:1),r,undefined,true); B.lp.frequency.setTargetAtTime(700+hiz*95+gaz*900+(m.boost>0?1800:0),N.ac.currentTime,.09);
    if(t>=0&&M.gz<0&&t<.6) cal('gaz',{pr:2,oy:0}); M.gz=t;
    don('cad','cadde',t<0?.8:1-clamp(hiz/70,0,.45),1);
    // drift: baş sesi, sonra döngü, bırakınca yumuşak kesilir
    if(m.drift&&!M.dr){ M.dr=1; M.drT=now; const w=K.wet>.6?.7:1; M.ds=cal('drift',{g:w,ara:.3}); } else if(!m.drift&&M.dr){ M.dr=0; sus(M.ds,.14); M.ds=null; } const kay=clamp(Math.abs(m.lv)/7,.35,1); don('dri','drift_loop',m.drift&&!air&&now-M.drT>.95?kay*(K.wet>.6?.65:1):0,.94+driftLvl(m.chg)*.035+kay*.06);
    // turbo: devreye giriş, bitiş ve tahliye
    if(m.boost>0){ if(!M.bo||m.boost>M.bo+.45){ if(!M.bo) M.boT=now; if(M.ns) sus(M.ns,.15); M.ns=cal('nitro',{g:clamp(.55+m.bp*.035,.6,1),ara:.5,pr:2}); } M.bo=m.boost; } else if(M.bo){ if(M.ns) sus(M.ns,.22); M.ns=null; if(now-M.boT>.55&&!bos) cal('turbo_tahliye',{ara:.6}); M.bo=0; }
    // rakipler: en yakın iki motor + en yakın drift, uzaklık ve Doppler ile
    let y=[], dk=null, dg=0; for(const k of K.karts){ if(k===m||k.gone||k.out) continue; const u=uzk(k.s,k.x); y.push([u[0],u[1],k]); if(k.drift&&u[0]>dg){ dg=u[0]; dk=[k,u]; } if(k.boost>0&&!k._sb&&u[0]>.08) cal('nitro',{k,g:.75,ara:.4}); k._sb=k.boost>0; } y.sort((a,b)=>b[0]-a[0]); for(let i=0;i<2;i++){ const e=y[i]; if(!e||e[0]<.02||t<0&&i){ if(L['r'+i]) don('r'+i,'motor_devir',0,L['r'+i].s.playbackRate.value,0); continue; } const k=e[2], c=-(k.v-v)*Math.sign(k.s-m.s); don('r'+i,'motor_devir',e[0]*(t<0?.3:.62),clamp((t<0?.6:devir(k.v,k))*ton(k)*(1+clamp(c/110,-.14,.14)),.45,1.9),e[1]); } if(dk&&dg>.1) don('d1','drift_loop',dg*.7,.96,dk[1][1]); else if(L.d1) don('d1','drift_loop',0,.96,0);
    M.mt-=dt; if(M.mt<=0){ M.mt=rand(11,24); if(!K.wet||K.wet<.8) cal('marti',{g:rand(.08,.16),r:rand(.85,1.05),pr:0}); } }
  function temizle(){ for(const v of VOX.slice()) if(!v.ui) sus(v,.2); M.ds=M.ns=M.son=null; }
  // ---- oyun olayları
  let sert=-9;
  return { cal, yukle, cozumle, kare, sus, var:id=>!!BUF[id]&&!!N, _:()=>({VOX,L,BUF,N,B}),
    sifirla(){ if(!N) return; temizle(); M.dr=M.bo=M.roll=0; M.v=0; M.gz=-9; M.mt=9; sert=-9; cal('sec',{pr:2,ara:.3}); },
    carp(g){ if(!BUF.carpisma||!BUF.metal_darbe||!N) return false; const t=N.ac.currentTime; if(g>=.7){ if(t-sert>.45){ sert=t; cal('metal_darbe',{g:clamp(g,.7,1),pr:3,kis:.6}); } return true; } if(t-sert>.35) cal('carpisma',{g:clamp(g*1.5,.35,.95),ara:.42}); return true; },
    patla(s,x,p){ return cal('patlama',{s,x,g:.55+p*.45,pr:3,ara:.16,kis:p})||(Snd.uzak(uzk(s,x)[0],uzk(s,x)[1],Snd.boom),true); },
    at(k,n){ const id={boom:'patlama',horn:'korna',quack:'marti'}[n]||(BUF[n]?n:''); if(id&&cal(id,k.kind?{k,pr:ONEM[n]||(k===K.me?2:1),kis:KIS[n],ara:.09}:{s:k.s,x:k.x,pr:ONEM[n]||1,ara:.09})) return; if(!Snd[n]) n={fuzePat:'boom',liderPat:'boom',ucluVur:'darbeU',empVur:'zap',sokVur:'darbeU',gUclu:'shoot',gEmici:'zap',gKars:'gKalkan',gKv:'gAvci',gLider:'gEmp'}[n]||'shoot'; if(k===K.me){ Snd[n](); return; } const u=uzk(k.s,k.x); Snd.uzak(u[0],u[1],Snd[n]); },
    korna(k){ const n=k.kz[6]; if(n===0&&cal('korna',{k,oy:0})) return; const u=k===K.me?[1,0]:uzk(k.s,k.x); Snd.uzak(u[0],u[1],()=>Snd.kornaS(n)); },
    bitti(){ return M.son=cal('bitis',{pr:3,oy:0,ara:2,kis:.7}); }, zafer(){ if(M.son) sus(M.son,.45); M.son=null; return cal('zafer',{pr:3,oy:0,ara:2}); } }; })();
{ const u=Snd.ui, b=Snd.buy, h=Snd.horn, a=Snd.unlock; Snd.ui=()=>Ses.cal('tik',{ara:.04,pr:2})||u(); Snd.buy=()=>{ Ses.cal('sec',{pr:2}); b(); }; Snd.horn=()=>Ses.cal('korna',{ara:.8})||h(); Snd.unlock=()=>{ a(); Ses.cozumle(); }; }
{ const kv=Snd.kalkanVur; Snd.kalkanVur=()=>Ses.cal('kalkanVur',{pr:3,kis:.5})||kv(); }
