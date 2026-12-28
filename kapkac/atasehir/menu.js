// Ataşehir'in menü bağlantısı. Canlı oyunun dosyalarını değiştirmez: pist düğmesinde son pistten sonra Ataşehir'i gösterir,
// seçilip yarışa girilince kapkac/?track=atasehir adresine geçer. Ataşehir sayfasında pist düğmesi ana sayfaya döndürür.
(function(){
  var ata=typeof ATA!=='undefined', q=new URLSearchParams(location.search), sec=false, AD='Ataşehir • Metropol Turu';
  function $1(i){ return document.getElementById(i); }
  function yaz(){ if(!sec) return; $1('hbT').textContent=AD; $1('osmH').classList.remove('hidden'); }
  function git(b){ location.href=location.pathname+'?track=atasehir&b='+b+'&m='+(K.soloMod||0); }
  if(!ata){ var eski=drawHub; drawHub=function(){ eski(); yaz(); }; }
  document.addEventListener('click',function(e){
    var d=e.target.closest&&e.target.closest('button'); if(!d) return; var i=d.id;
    if(ata){ if(i==='hbT'){ e.stopImmediatePropagation(); location.href=location.pathname+'?pist=0'; } return; }
    if(i==='hbT'){ if(!sec&&(K.soloTrk||0)===TRK.length-1){ e.stopImmediatePropagation(); try{ Snd.unlock(); Snd.ui(); }catch(x){} sec=true; yaz(); } else sec=false; return; }
    var b={bSolo:'tek',bQuick:'hizli',bRoom:'oda'}[i]; if(sec&&b){ e.stopImmediatePropagation(); d.disabled=true; git(b); }
  },true);
  var b=q.get('b'), hedef=ata||q.has('pist'); if(!hedef) return;
  var n=0, t=setInterval(function(){ if(!window.__ready){ if(++n>1200) clearInterval(t); return; } clearInterval(t);
    if(!ata){ history.replaceState(null,'',location.pathname); K.soloTrk=0; toHub(); return; }
    if(K.sess||K.view==='yaris'||/^#[A-Z0-9]{5}$/i.test(location.hash)) return;
    history.replaceState(null,'',location.pathname+'?track=atasehir'); K.soloTrk=6; K.soloMod=Math.min(MODS.length-1,Math.max(0,q.get('m')|0)); toHub(); pistHazir(6);
    if(b==='tek') solo(); else if(b==='hizli') quickMatch(); else if(b==='oda') createRoom(); },100);
})();
