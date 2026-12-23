// Telefonda oyun yan açılır (dik tutulan sayfada sahne 90 derece döner). Tam ekran: Tarayıcı izin veriyorsa gerçek tam ekran; vermiyorsa (iPhone) dik duran sayfada oyunu 90 derece çevirip ekrana yayar.
const FS={ yan:false, red:false };
{ const H=document.documentElement, req=H.requestFullscreen||H.webkitRequestFullscreen, oku=()=>{ let v=null; try{ v=sessionStorage.getItem('kapkac.dik'); }catch(e){} return v!=='1'&&(matchMedia('(pointer:coarse)').matches||(navigator.maxTouchPoints>0&&!matchMedia('(pointer:fine)').matches)); }, yaz=v=>{ try{ sessionStorage.setItem('kapkac.dik',v?'0':'1'); }catch(e){} };
  const tam=()=>!!(document.fullscreenElement||document.webkitFullscreenElement), izin=()=>!!req&&!FS.red&&(document.fullscreenEnabled||document.webkitFullscreenEnabled), dik=()=>innerWidth<innerHeight;
  let ist=oku();
  FS.mod=()=>izin()?'tam':dik()?'yan':''; // '' = bu cihazda yapılacak bir şey kalmadı, tuş gizlenir
  FS.ciz=()=>{ const m=FS.mod(), a=tam()||FS.yan; for(const b of document.querySelectorAll('.fsB,.fsI')){ b.classList.toggle('hidden',!m); if(b.classList.contains('fsB')) b.textContent=m==='tam'?(tam()?'Tam ekrandan çık':'Tam ekran'):a?'Dik ekrana dön':'Yan ekran'; } };
  // yan modda yatay ekran kurallarını elle aç
  const kural=v=>{ for(const s of document.styleSheets){ let R; try{ R=s.cssRules; }catch(e){ continue; } for(const r of R) if(r.media){ const o=r._o||(r._o=r.media.mediaText); if(/orientation|max-height/.test(o)) r.media.mediaText=v?'all':o; } } };
  const uygula=()=>{ if(document.activeElement&&document.activeElement.tagName==='INPUT'&&document.activeElement.type!=='range') return; const v=ist&&dik(); H.style.setProperty('--uz',innerHeight+'px'); H.style.setProperty('--en',innerWidth+'px'); if(v!==FS.yan){ FS.yan=v; H.classList.toggle('yan',v); kural(v); } FS.ciz(); };
  const yana=FS.yana=()=>{ ist=!FS.yan; yaz(ist); uygula(); };
  FS.cevir=async()=>{ if(!izin()){ yana(); return; }
    if(tam()){ (document.exitFullscreen||document.webkitExitFullscreen).call(document); return; }
    try{ await req.call(H,{navigationUI:'hide'}); }catch(e){ FS.red=true; if(dik()&&!FS.yan) yana(); else FS.ciz(); return; }
    try{ await screen.orientation.lock('landscape'); }catch(e){} };
  for(const n of ['resize','orientationchange','fullscreenchange','webkitfullscreenchange']) addEventListener(n,()=>{ uygula(); setTimeout(uygula,250); }); document.addEventListener('focusout',()=>setTimeout(uygula,300));
  for(const b of document.querySelectorAll('.fsB,.fsI')) b.addEventListener('click',e=>{ e.stopPropagation(); FS.cevir(); });
  uygula(); }
// dokunma noktası: çevrilmiş sahnenin kendi koordinatı
const sX=e=>FS.yan?e.clientY:e.clientX, sY=e=>FS.yan?innerWidth-e.clientX:e.clientY;
