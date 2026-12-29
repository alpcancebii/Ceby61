'use strict';
// Menü şarkısı: ana menüde ve menüden açılan ekranlarda (garaj, kariyer, dükkân, ayarlar, lobi) çalar, bitince başa döner, yarışta susar.
// Dosya belleğe açılmaz, akıştan çalınır (150 sn stereo açılsa ~50 MB tutardı). Yüklenemezse eski kodla üretilen menü müziği sürer.
const SARKI={ a:null, g:null, bag:false, bozuk:false, hz:false, bekle:0, kez:0 };
const sarkiIste=()=>!SARKI.bozuk&&window.__ready&&vtMi()&&!document.hidden&&Sv.sound&&Set0.mus>0.01;
function sarkiKur(){ const a=SARKI.a=new Audio(); a.src='audio/menu/menu_sarki.mp3'; a.loop=true; a.preload='auto'; a.setAttribute('playsinline',''); a.onerror=()=>{ SARKI.bozuk=true; Snd.sarki(false); };
  a.addEventListener('loadedmetadata',()=>{ try{ const t=+sessionStorage.getItem('cadde.sarki'); sessionStorage.removeItem('cadde.sarki'); if(t>1&&t<a.duration-2) a.currentTime=t; }catch(e){} },{once:true}); } // harita değişince sayfa yenilenir, şarkı kaldığı yerden sürer
// ses yolu: şarkı -> kendi kısması -> oyunun müzik kanalı (Ayarlar > Müzik ve hoparlör tuşu aynen geçerli)
function sarkiBag(){ if(SARKI.bag) return true; const N=Snd.dugum(); if(!N||!N.mus) return false; try{ const s=N.ac.createMediaElementSource(SARKI.a); SARKI.g=N.ac.createGain(); SARKI.g.gain.value=0; s.connect(SARKI.g).connect(N.mus); SARKI.bag=true; }catch(e){ SARKI.bozuk=true; Snd.sarki(false); return false; } return true; }
function sarkiAdim(dokunma){ if(!SARKI.a||SARKI.bozuk) return; const a=SARKI.a, ist=sarkiIste(), N=Snd.dugum();
  // telefon tarayıcıları ilk dokunmadan önce ses açtırmaz: ilk dokunmada izin alınır
  if(dokunma&&!SARKI.hz||ist&&a.paused&&(SARKI.hz||dokunma)&&performance.now()>SARKI.bekle){ if(!sarkiBag()) return; SARKI.bekle=performance.now()+900; const p=a.play(); if(p&&p.then) p.then(()=>{ SARKI.hz=true; if(!sarkiIste()) a.pause(); }).catch(()=>{}); }
  if(!SARKI.bag||!N) return; const t=N.ac.currentTime, h=ist&&!a.paused; if(h!==SARKI.acik){ SARKI.acik=h; SARKI.kapT=performance.now(); SARKI.g.gain.setTargetAtTime(h?.85:0,t,h?.22:.12); Snd.sarki(h); } if(!ist&&!a.paused&&SARKI.hz&&(document.hidden||performance.now()-SARKI.kapT>650)) a.pause(); }
sarkiKur(); setInterval(()=>sarkiAdim(false),200);
for(const n of ['touchend','pointerup','click','keydown']) addEventListener(n,()=>{ Snd.unlock(); sarkiAdim(true); },{capture:true,passive:true});
document.addEventListener('visibilitychange',()=>sarkiAdim(false));
addEventListener('pagehide',()=>{ try{ if(SARKI.a&&SARKI.acik) sessionStorage.setItem('cadde.sarki',SARKI.a.currentTime.toFixed(2)); }catch(e){} });
