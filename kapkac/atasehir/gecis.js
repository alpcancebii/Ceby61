// Öbür pistin sayfasından gelindiyse seçilen yarışı başlatır (?b=tek|hizli|oda&m=mod). İki sayfada da aynı dosya.
(function(){
  var q=new URLSearchParams(location.search), b=q.get('b'); if(b===null) return;
  var temiz=location.pathname+(BEN===7?'?track=atasehir':''), oda=/^#[A-Z0-9]{5}$/i.test(location.hash), n=0;
  var t=setInterval(function(){ if(!window.__ready){ if(++n>1200) clearInterval(t); return; } clearInterval(t);
    history.replaceState(null,'',temiz+location.hash); if(oda||K.sess||K.view==='yaris') return;
    K.soloTrk=BEN; K.soloMod=Math.min(MODS.length-1,Math.max(0,q.get('m')|0)); toHub(); pistHazir(BEN);
    if(b==='tek') solo(); else if(b==='hizli') quickMatch(); else if(b==='oda') createRoom(); },100);
})();
