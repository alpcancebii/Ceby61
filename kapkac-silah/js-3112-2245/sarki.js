'use strict';
// Menü şarkısı: ana menüde ve menüden açılan ekranlarda (garaj, kariyer, dükkân, ayarlar, lobi) çalar, bitince başa döner, yarışta susar.
// Dosya belleğe açılmaz, akıştan çalınır (150 sn stereo açılsa ~50 MB tutardı). Yüklenemezse eski kodla üretilen menü müziği sürer.
const SARKI={ a:null, g:null, bag:false, bozuk:false, hz:false, bekle:0, kez:0 };
const sarkiIste=()=>!SARKI.bozuk&&(!window.__ready||vtMi())&&!document.hidden&&Sv.sound&&Set0.mus>0.01;
function sarkiKur(){ const a=SARKI.a=new Audio(); a.src='audio/menu/menu_sarki.mp3'; a.loop=true; a.preload='auto'; a.setAttribute('playsinline',''); a.onerror=()=>{ SARKI.bozuk=true; Snd.sarki(false); };
  a.addEventListener('loadedmetadata',()=>{ try{ const t=SARKI.yer; if(t>1&&t<a.duration-2) a.currentTime=t; }catch(e){} },{once:true}); } // harita değişince sayfa yenilenir, şarkı kaldığı yerden sürer
// ses yolu: şarkı -> kendi kısması -> oyunun müzik kanalı (Ayarlar > Müzik ve hoparlör tuşu aynen geçerli)
function sarkiBag(){ if(SARKI.bag) return true; const N=Snd.dugum(); if(!N||!N.mus) return false; try{ const s=N.ac.createMediaElementSource(SARKI.a); SARKI.g=N.ac.createGain(); SARKI.g.gain.value=0; s.connect(SARKI.g).connect(N.mus); SARKI.bag=true; }catch(e){ SARKI.bozuk=true; Snd.sarki(false); return false; } return true; }
function sarkiAdim(dokunma){ if(!SARKI.a||SARKI.bozuk) return; const a=SARKI.a, ist=sarkiIste(), N=Snd.dugum();
  // telefon tarayıcıları ilk dokunmadan önce ses açtırmaz: ilk dokunmada izin alınır
  if(dokunma&&!SARKI.hz||ist&&a.paused&&(SARKI.hz||dokunma)&&performance.now()>SARKI.bekle){ if(!sarkiBag()) return; SARKI.bekle=performance.now()+900; const p=a.play(); if(p&&p.then) p.then(()=>{ SARKI.hz=true; $('dokun').classList.remove('ac'); KAPI.ac(); if(!sarkiIste()) a.pause(); }).catch(()=>{}); }
  if(!SARKI.bag||!N) return; const t=N.ac.currentTime, h=ist&&!a.paused; if(h!==SARKI.acik){ SARKI.acik=h; SARKI.kapT=performance.now(); SARKI.g.gain.setTargetAtTime(h?.85:0,t,h?.22:.12); Snd.sarki(h); } if(!ist&&!a.paused&&SARKI.hz&&(document.hidden||performance.now()-SARKI.kapT>650)) a.pause(); }
// ---- açılış: tarayıcı izin veriyorsa şarkı kendiliğinden başlar; vermiyorsa (iPhone) açılış ekranındaki ilk dokunuşta, yükleme sürerken bile başlar.
// Menü, şarkı izni alınmadan açılmaz; böylece menü hep müzikle gelir. Harita değişiminde ve ses kapalıyken beklenmez.
SARKI.yer=0; try{ const n=performance.getEntriesByType('navigation')[0]; if(!n||n.type!=='reload') SARKI.yer=+sessionStorage.getItem('cadde.sarki')||0; sessionStorage.removeItem('cadde.sarki'); }catch(e){}
const KAPI={ ac:null, soz:null }; KAPI.soz=new Promise(r=>KAPI.ac=r);
function sarkiKapi(){ const b=$('dokun'); if(SARKI.yer>0||SARKI.bozuk||!Sv.sound||Set0.mus<=.01||navigator.webdriver&&!window.__kapiTest){ b.classList.remove('ac'); return Promise.resolve(); } if(!SARKI.dok&&!SARKI.hz){ $('load').classList.add('hazir'); b.textContent='BAŞLAMAK İÇİN DOKUN'; b.classList.add('ac'); } const bek=!SARKI.dok&&!SARKI.hz; return KAPI.soz.then(()=>{ b.classList.remove('ac'); return bek?new Promise(r=>setTimeout(r,360)):0; }); /* dokunuşun tıklaması menüdeki bir tuşa düşmesin */ }
sarkiKur(); try{ Snd.unlock(); }catch(e){} setTimeout(()=>{ const N=Snd.dugum(); if(N&&N.ac.state==='running'&&!SARKI.hz) sarkiAdim(true); },250);
if(!SARKI.yer&&Sv.sound&&Set0.mus>.01) $('dokun').classList.add('ac');
setInterval(()=>sarkiAdim(false),200);
for(const n of ['touchend','pointerup','click','keydown']) addEventListener(n,()=>{ Snd.unlock(); sarkiAdim(true); SARKI.dok=1; $('dokun').classList.remove('ac'); KAPI.ac(); },{capture:true,passive:true});
document.addEventListener('visibilitychange',()=>sarkiAdim(false));
addEventListener('pagehide',()=>{ try{ if(SARKI.a&&SARKI.acik) sessionStorage.setItem('cadde.sarki',SARKI.a.currentTime.toFixed(2)); }catch(e){} });
