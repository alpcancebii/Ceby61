'use strict';
// Araç fiziği, süspansiyon, drift/turbo enerjisi ve KAPKAÇ kuralları.
function gain(k,n,txt){ k.en=Math.min(100,k.en+n); ulGain(k,n*CFG.ulti.enerji); if(k===K.me&&txt) pop(txt,'np'); }
function turbo(k,sure,guc){ if(k.boost<=0||guc>=k.bp) k.bp=guc; k.boost=Math.max(k.boost,sure); }
function useTurbo(k){ const E0=CFG.enerji; if(k.en<E0.turbo||k.spin>0||k.fin||k.out||K.t<0||k.boost>.35) return; k.en-=E0.turbo; turbo(k,E0.sure*1.25*ARX(k).nitro,E0.guc); if(k===K.me){ K.cnt.nitro++; Ses.var('nitro')||Snd.launch(); flash(.12,'#6fd0ff'); } }
// ---- araç kimliği
const ARX=k=>k.ar||(k.ar=(()=>{ const q=CFG.arac[KRT[k.krt].id]||CFG.arac.klasik; return {hiz:q[0],ivme:q[1],tutus:q[2],drift:q[3],kutle:q[4],dayan:q[5],nitro:q[6],fren:q[7]}; })());
const torkE=r=>r<1000?.62:r<4800?lerp(.7,1,smooth(1000,4400,r)):r<7200?lerp(1,.86,(r-4800)/2400):Math.max(0,.86-(r-7200)/900);
const tutusHiz=(k,v)=>{ const C=CFG.surus; return (lerp(C.tutus.kuru,C.tutus.islak,K.wet||0)+C.basinc*v*v)*ARX(k).tutus; };
// Gerçek sürüş: s boyunca hız v, gövde açısı psi (yola göre, + sağ), yanal kayma lv. Yol aracı döndürmez; direksiyonsuz araç düz gider.
function drive(k,inp,dt){ const C=CFG.surus, D=CFG.drift, EN=CFG.enerji, H=CFG.havada, me=k===K.me, A=ARX(k);
  for(const f of ['inv','boost','cay','shield','slow','cd','bump','guard','kcd']) k[f]=Math.max(0,k[f]-dt); if(k.roll>0) k.roll-=dt; if(k.ammo<3){ k.rel+=dt; if(k.rel>CFG.hasar.dolum){ k.rel=0; k.ammo++; } }
  ekStep(k,dt); if(k.steal){ k.steal.t-=dt; if(k.def||k.steal.t<=0) endSteal(k); }
  if(K.t<0){ k.v=k.lv=k.psi=k.r=0; k.vit=1; k.rpm=damp(k.rpm||950,inp.dr||inp.fire?5200+Math.sin(K.t*31)*500:C.rolanti,6,dt); k.steer=damp(k.steer,inp.st,8,dt); k.drp=inp.dr; return; }
  if(!Number.isFinite(k.s+k.x+k.v+k.y+k.psi+k.lv)){ k.s=k.ls||0; k.x=0; k.v=10; k.y=k.vy=k.lv=k.psi=k.r=0; } k.ls=k.s;
  const ws=K.base+k.s, f=TR.cerceve(ws,k.fr||(k.fr={})), kap=f.k, spin=k.spin>0, oto=k.fin||k.out; if(spin){ k.spin-=dt; k.steer=0; }
  // rüzgâr koridoru
  let lead=-1e9,tail=1e9,slip=0; for(const o of K.karts) if(!o.gone&&!o.out){ lead=Math.max(lead,o.s); tail=Math.min(tail,o.s); const d=o.s-k.s; if(o!==k&&d>2.4&&d<17&&Math.abs(o.x-k.x)<1.15&&!o.fin) slip=1; }
  k.slipT=slip&&k.v>20?Math.min(1,k.slipT+dt*1.4):Math.max(0,k.slipT-dt*3); if(slip&&k.slipT>.5) k.en=Math.min(100,k.en+EN.hava*dt);
  // yarışı sıkı tutan destek: geride kalana biraz motor gücü (herkese aynı kural)
  const gap=lead-k.s, M=!K.MD.race&&K.mode!==6, band=1+Math.min(M?.35:C.yakala[1],gap*(M?.005:C.yakala[0]))-(gap<=0?Math.min(M?.2:.035,(k.s-tail)*.0006):0);
  const top0=43.8*A.hiz, ek=ekHiz(k,top0*band*(k.kind==='bot'?k.skill:1))/top0, guc=ek*A.ivme, br=(inp.br&&!oto&&k.boost<=0)||oto&&k.v>17, gaz=spin||br?0:k.slow>0?.35:1;
  // vites ve devir
  k.vit=k.vit||1; k.vt=Math.max(0,(k.vt||0)-dt); const G0=C.vites, dv=g=>k.v/Math.max(.6,ek*A.hiz)*G0[g-1]*C.devirK; let dev=dv(k.vit); if(k.vt<=0){ if(dev>6950&&k.vit<6){ k.vit++; k.vt=C.vitesSn; k.vyuk=1; } else if(k.vit>1&&dv(k.vit-1)<(k.boost>0?6300:5200)){ k.vit--; k.vt=.05; } } dev=clamp(dv(k.vit),C.rolanti,7900); k.rpm=damp(k.rpm||950,dev,k.vt>0?22:16,dt);
  const air=k.y>.02, mu=air?0:k.oil>0?3.2:tutusHiz(k,k.v)*(spin?.45:1);
  // boyuna kuvvet: motor torku, çekiş sınırı, hava direnci, yuvarlanma, eğim, nitro, fren
  let ax=0; if(!air){ const it=k.vt>0?.15:Math.min(C.cekis*(K.wet>.6?.88:1)*Math.min(1.15,A.ivme),C.itme*G0[k.vit-1]*torkE(dev)*guc*ek); ax=it*gaz*(k.surt>0&&k.v>17?.45:1); if(k.boost>0&&!spin){ const g=(k.cay>0?14:k.bp), vn=(C.nitroTavan[0]+g*C.nitroTavan[1])*Math.min(1.04,A.hiz); ax+=(C.nitro[0]+g*C.nitro[1])*Math.max(0,1-Math.pow(k.v/vn,5)); } if(br) ax-=C.fren*A.fren*(mu/20.5)*(k.v>4||oto?1:0); ax-=9.81*f.g; }
  const cd=C.surukleme/(ek*ek*A.hiz*A.hiz)*(1-k.slipT*.2); ax-=cd*k.v*k.v+(gaz||br?C.yuvarlanma:1.6); if(spin) ax-=k.v*.95; if(k.slow>0&&k.v>22) ax-=9;
  if(k.reach){ const o=kById(k.reach.id); if(o&&k.boost<=0){ ax+=clamp((o.v-k.v)+(o.s-k.s)*1.6,-8,8); k.lv+=clamp(o.x-k.x,-1,1)*dt*5; } } // kapkaçta rakibe asılır
  // direksiyon: düşük hızda keskin, yüksek hızda sınırlı; elektronik değil lastik sınırı
  let st=spin?0:inp.st; if(oto){ const q=TR.cizgi(ws)*0-k.x; st=clamp((kap*k.v+(Math.atan(q/16)-k.psi)*3.2)/(1.2*20/Math.max(8,k.v)),-1,1); }
  const hz=clamp((k.v-8)/36,0,1), hizSt=(Math.sign(st)!==Math.sign(k.steer)||Math.abs(st)<Math.abs(k.steer)?1.7:1)*lerp(C.direksiyon[0],C.direksiyon[1],hz); k.steer+=clamp(st-k.steer,-hizSt*dt,hizSt*dt);
  const press=inp.dr&&!k.drp; k.drp=inp.dr; // havada drift tuşu = akrobasi
  if(air&&press&&!k.trick&&!spin){ k.trick=1; k.trT=0; k.trD=Math.sign(inp.st)||1; if(me) Snd.lane(); } if(k.trick) k.trT+=dt;
  // drift: arka lastik bilerek bırakılır; dolum virajın sertliğine ve gerçek kaymaya bağlı
  if(!air&&inp.dr&&!spin&&k.v>13&&!br&&!oto){ if(!k.drift&&!k.trick&&Math.abs(inp.st)>.12){ k.drift=1; k.ddir=Math.sign(inp.st); k.chg=0; k.dTop=0; k.lv-=k.ddir*1.6; k.hvv+=.7; if(me) Ses.var('drift')||Snd.lane(); }
    if(k.drift){ const uyum=kap*k.ddir, kay=clamp((Math.abs(k.lv)-D.enAzKayma*.4)/(D.enAzKayma*1.6),0,1), q=uyum>0?lerp(D.duz,1,Math.min(1,uyum/D.tamK)):lerp(D.duz,D.ters,Math.min(1,-uyum/.006)), rate=q*kay*(1.05+Math.min(.5,uyum*12))*A.drift*1.25; const l0=driftLvl(k.chg); k.chg+=dt*rate; const l1=driftLvl(k.chg); if(l1>l0&&me){ Snd.level(l1); if(l1>=4) G.shake=Math.max(G.shake,.1); } } }
  else if(k.drift){ const l=driftLvl(k.chg); k.drift=0; k.chg=0; if(l&&!spin&&!air){ turbo(k,D.turbo[l-1],D.guc[l-1]); if(K.t-(k.lastD||-9)<3.5&&l>1){ k.chain=(k.chain||1)+1; gain(k,EN.zincir*Math.min(4,k.chain),'ZİNCİR x'+k.chain); } else k.chain=1; k.lastD=K.t; k.st.dri++; k.st.mxd=Math.max(k.st.mxd,l); if(ult(k,'alpcan')) k.ut=Math.min(7,k.ut+1.2); if(me){ K.cnt.drift++; K.cnt.maxD=Math.max(K.cnt.maxD,l); Ses.var('nitro')||Snd.release(l); pop(D.ad[l-1],'pw'); if(l>=3) G.shake=.16; } } }
  // dönme hızı: geometri ve lastik sınırının küçüğü
  const V=Math.max(6,k.v), mk=mu*(k.drift?C.tutus.drift*lerp(.94,1.06,(A.drift-.92)/.2):1), rmax=Math.min(C.donusDusuk,C.donusPay*mk/V); let hr=k.drift?k.ddir*rmax*(.62+.5*k.steer*k.ddir):k.steer*rmax;
  if(k.drift) hr=clamp(hr,-rmax*1.12,rmax*1.12);
  // bırakınca küçük açı düzelir; sınırı çok düşük olduğundan virajı kendi kendine almaz
  if(!air&&!k.drift&&Math.abs(k.steer)<.05&&!spin) hr+=clamp(-(k.psi+k.lv/V)*C.hizala[0],-C.hizala[1],C.hizala[1]);
  k.r=air?k.r*Math.exp(-dt):damp(k.r||0,hr,k.drift?7.5:11,dt);
  // yanal kuvvet: lastik kaymaya karşı koyar, sınırı mu
  const lk=k.drift?C.driftLastik:C.lastik; let ay=clamp(-k.lv*lk,-mk,mk); k.ay=damp(k.ay||0,ay,12,dt); k.lv+=(ay-k.r*k.v)*dt; const ls=C.kaymaSinir*Math.max(5,k.v); k.lv=clamp(k.lv,-ls,ls);
  const zor=Math.max(0,Math.abs(k.r*k.v)-mk*.97); if(!air){ ax-=zor*C.zorlama*8+(k.drift?Math.abs(k.lv)*C.driftKayip*k.v*.075*(1-(A.drift-1)*.8):Math.abs(k.lv)*.16); }
  k.ax=ax; k.v=Math.max(0,k.v+ax*dt); if(oto&&k.v<9) k.v=9;
  const cp=Math.cos(k.psi), sp=Math.sin(k.psi), ds=Math.max(-4,(k.v*cp-k.lv*sp)/Math.max(.35,1-kap*k.x)); k.vx=k.v*sp+k.lv*cp; k.x+=k.vx*dt; k.psi=clamp(k.psi+(k.r-kap*ds)*dt,-1.25,1.25);
  // bariyer: dik gelen hız kaybolur, araç duvar boyunca döner
  sinir(k); if(k.x>YS.hi||k.x<YS.lo){ const s=k.x>YS.hi?1:-1, vur=Math.max(0,k.vx*s), sert=vur>4.5; k.x=s>0?YS.hi:YS.lo; if(vur>0){ k.v=Math.max(6,k.v-vur*C.duvar*(k.ic?.4:1)); const hd=k.psi+Math.atan2(k.lv,V); k.psi-=hd*Math.min(1,.3+vur*.04); k.lv=-s*Math.min(3.2,.5+vur*.22); k.r*=.4; } if(k.psi*s>0) k.psi*=Math.exp(-dt*7); if(k.v>13){ k.v-=C.surtme*dt*(k.ic?.3:1); if(k.drift) k.chg=Math.max(0,k.chg-dt*2.5); k.surt=.12; if(me){ K.cnt.wall+=dt; k.st.duv+=dt; if(sert&&k.bump<=0){ k.bump=.25; Ses.carp(vur>9?1:.5)||Snd.land(); G.shake=Math.max(G.shake,Math.min(.34,.1+vur*.018)); hasarla(k,vur*.9); if(vur>9) G.hurt=Math.max(G.hurt,.25); } } } const z=K.cs-k.s; if(k.v>14&&z<8&&z>-70){ if(Math.random()<dt*70) px({x:k.x+s*.72,y:rand(.12,.55),z:z+rand(-.8,.8),vx:-s*rand(1,5),vy:rand(1,4),vz:rand(3,11),g:11,s:rand(.03,.06),r:4.4,gr:2.4,b:.7,life:rand(.25,.55),add:1}); if(sert) Fx.sparks(k.x+s*.7,.4,z,10); } } k.surt=Math.max(0,(k.surt||0)-dt);
  const ps=k.s; k.s+=ds*dt*(k.ic?CFG.kestirme.hiz:1);
  if(air||k.vy>0){ k.vy-=H.yercekimi*dt; k.y+=k.vy*dt; if(k.y<=0){ const hit=-k.vy; k.y=0; k.vy=0; k.hvv-=hit*CFG.suspansiyon.inis; Fx.dust(k.x,K.cs-k.s,5); if(k.trick){ if(k.trT>=H.akrobasi){ turbo(k,1,10); gain(k,EN.akrobasi,'AKROBASİ!'); if(me){ K.cnt.trick++; Snd.power(); } } else { k.v*=.78; k.lv+=rand(-4,4); if(me){ pop('KÖTÜ İNİŞ','bad'); G.shake=.35; Snd.hit(); } } } else if(Math.abs(inp.st)<.3){ turbo(k,.6,8); gain(k,EN.inis,'KUSURSUZ İNİŞ'); } if(me){ Snd.land(); G.shake=Math.max(G.shake,.13); } k.trick=0; k.trT=0; } }
  pickups(k,ps,dt); olayHit(k,ps); if(!ult(k,'ruh')&&!k.out) contacts(k,dt); if(!k.out) incoming(k);
  if(K.MD.race&&!k.fin&&k.s>=K.len) k.fin=+Math.max(.01,K.t).toFixed(2); }
// görsel hasar 0-100: duman, çizik ve kıvılcım buna bakar; oyunu bozmaz
function hasarla(k,n){ k.hs=Math.min(100,(k.hs||0)+n*.42/ARX(k).dayan); }
function pickups(k,ps,dt){ const me=k===K.me; for(const o of K.win||K.track){ if(o.s<ps-6) continue; if(o.s>k.s+6) break; const dx=Math.abs(o.x-k.x);
    if(o.k==='box'){ const M=k.mik>0; if(K.t>=(o['t'+k.id]||0)&&o.s>ps-(M?4:.9)&&o.s<=k.s+(M?14:.9)&&(dx<.98||M&&!k.item)&&k.y<(M?4:1.3)){ o['t'+k.id]=K.t+(K.MD.kaos?1.5:4); if(M&&me) K.cek={x:o.x,s:o.s,t:0}; if(!k.item) giveItem(k); if(me){ K.cnt.box++; Ses.cal('kutu',{pr:2})||Snd.power(); Fx.burst(o.x,.8,K.cs-o.s,[.4,1.2,3.5],16); } } continue; }
    if(o.k==='coin'){ if(me&&!o.got&&o.s>ps-.9&&o.s<=k.s+.9&&dx<1&&k.y<1.4){ o.got=1; K.cnt.coin++; Snd.coin(K.cnt.coin%12); Fx.coin(o.x,.8,K.cs-o.s); } continue; }
    if(o.k==='pad'){ if(o.s>ps-.2&&o.s<=k.s+1&&dx<1.3&&k.y<.1&&k.boost<.8){ turbo(k,1.1,11); if(me){ Ses.var('nitro')||Snd.launch(); flash(.14,'#ffbf3a'); } } continue; }
    if(o.k==='ramp'){ if(dx<1.35&&k.y<.05&&ps<o.s+1&&k.s>=o.s+1&&k.vy<=0){ k.vy=CFG.havada.ziplama*clamp(k.v/34,.75,1.12); k.y=.7; k.trick=0; k.trT=0; if(k.drift){ k.drift=0; k.chg=0; } Ses.cal('rampa',{k})||me&&Snd.jump(); } continue; }
    if(!o.solid||o.fly) continue;
    if(ult(k,'ruh')||ult(k,'niyazi')||ult(k,'boga')&&(o.fly=.01,o.fvx=rand(-5,5),0)) continue; if(!(K.t<(o['h'+k.id]||0))&&k.s>o.s-o.hs-Math.max(.95,AM.kutu(k.krt).hl-.3)&&ps<o.s+o.hs+.8&&dx<o.hx+.52&&k.y<o.h){ o['h'+k.id]=K.t+2.4; if(k.cay>0){ o.fly=.01; o.fvx=(o.x>=k.x?1:-1)*rand(3,7); if(me){ Snd.smash(); G.shake=.25; pop('DEVİRDİN!','sm'); } } else { if(o.h<1){ o.fly=.01; o.fvx=rand(-3,3)+(k.vx||0)*.4; k.v*=lerp(.6,.86,clamp(ARX(k).kutle/2200,0,1)); } else { const d=k.x>=o.x?1:-1; k.v*=o.car?CFG.engel.carpArac:CFG.engel.carp; k.lv=d*6; k.psi*=.3; k.x=clamp(o.x+d*(o.hx+.7),YS.lo,YS.hi); hasarla(k,12); } k.drift=0; k.chg=0; k.boost=0; if(me){ K.cnt.crash++; Ses.carp(o.h<1?.45:1)||Snd.hit(); G.shake=.35; G.hurt=.4; } Fx.sparks(k.x,.6,K.cs-k.s-1,12); } }
    else if(o.car&&ps<=o.s&&k.s>o.s&&dx<o.hx+1.05&&dx>=o.hx+.5&&k.y<1&&!(K.t<(o['h'+k.id]||0))) gain(k,CFG.enerji.makas,'MAKAS!'); } }
function contacts(k,dt){ const me=k===K.me; for(const o of K.karts) if(o!==k&&!o.gone&&!o.out&&!ult(o,'ruh')){ const ds=o.s-k.s, dx=k.x-o.x, ad=Math.abs(dx); const was=k['r'+o.id]; if(was!==undefined&&was>0&&ds<=0&&ad<2.3&&!o.fin&&!k.fin&&K.t>2) { gain(k,CFG.enerji.gecis,'YAKIN GEÇİŞ'); if(ult(k,'haktan')) turbo(k,.8,10); } k['r'+o.id]=ds;
    // çarpışma: iki aracın kütlesi, hız farkı ve açısı; her araç kendi payını hesaplar
    const tm=AM.temas(k,o,.07); if(tm){ const ma=ARX(k).kutle*(k.cay>0?3:1), mb=ARX(o).kutle*(o.cay>0?3:1), p=2*mb/(ma+mb)*Math.min(1,9*dt); if(Math.abs(tm.ns)>.7){ const q=o.v-k.v; if(q*ds<0) k.v=Math.max(0,k.v+q*p*.5); } else { const q=(o.vx||0)-(k.vx||0); if(q*tm.nx>0) k.lv+=q*p*.5; } }
    if(k.bump<=0&&tm){ const d=tm.nx>=0?1:-1, mk=ARX(k).kutle*(k.cay>0?3:1), mo=ARX(o).kutle*(o.cay>0?3:1), pay=2*mo/(mk+mo), arka=Math.abs(tm.ns)>.7, rx=(o.vx||o.lv||0)-(k.vx||0), rs=o.v-k.v; let sid=Math.abs(rx);
      if(arka){ if(ds>0&&k.v>o.v-1){ k.v+=clamp(rs*.55*pay,-9,0)-.5; } else if(ds<0&&o.v>k.v-1) k.v+=clamp(rs*.6*pay,0,10)+.6; k.lv+=d*(1+Math.min(2.5,Math.abs(rs)*.2))*pay*.6; sid=Math.max(sid,Math.abs(rs)*.7); } else { k.lv+=d*(1.8+sid*.6)*pay; k.r=(k.r||0)+d*Math.sign(-ds||1)*Math.min(.9,.12+sid*.07)*pay; k.v-=Math.min(1.2,sid*.08); }
      k.bump=.24; hasarla(k,Math.min(14,sid*1.1)*pay); if(me||o===K.me){ Ses.carp(sid>7?.85:.25+sid*.06)||Snd.bumpS(sid); G.shake=Math.max(G.shake,.1+Math.min(.24,sid*.022)); } const z=K.cs-k.s; if(z<8&&z>-60) for(let i=0;i<6+Math.min(12,sid);i++) px({x:(k.x+o.x)/2,y:rand(.3,.6),z:z+rand(-.5,.5)-ds*.5,vx:rand(-3,3),vy:rand(1,4),vz:rand(-1,6),g:11,s:.04,r:4,gr:2.6,b:1,life:.4,add:1}); } } }
function incoming(k){ if(k.spin>0) return; const Hs=CFG.hasar; for(const p of K.proj) if(p.ow!==k.id&&!p.hit&&!(p.y>1.05)&&!dost(k,p.ow)){ const w=p.ty==='kar'?1.05:.8, ds=p.s-k.s, dx=Math.abs(p.x-k.x); if(Math.abs(ds)<1.35&&dx<w&&k.y<1.3){ if(k.inv<=0||k.shield>0){ p.hit=1; if(k.shield>0) reflect(k,p); hurt(k,Hs[p.ty]||20,p.ow,p.pid); } } else { const q='q'+k.id, was=p[q]; if(was!==undefined&&was*ds<0&&dx<1.9&&k.inv<=0&&Math.abs(was)<4) gain(k,CFG.enerji.siyrilma,'SIYRILDIN!'); p[q]=ds; } }
  for(const m of K.mines) if(!m.hit&&m.t>(m.ow===k.id?1.2:.1)&&Math.abs(m.s-k.s)<1.4&&Math.abs(m.x-k.x)<1&&k.y<.9&&k.inv<=0&&!dost(k,m.ow)){ m.hit=1; if(!hurt(k,Hs.tup,m.ow,m.pid)) m.hit=0; } }
// görsel süspansiyon: bütün araçlar için yerelde hesaplanır, ağdan veri istemez
function susp(k,dt){ const S=CFG.suspansiyon; if(k.pv===undefined) k.pv=k.v; const ax=clamp((k.v-k.pv)/dt,-32,32); k.pv=k.v; k.axs=damp(k.axs||0,ax,9,dt); if(k.kind==='net'||k.kind==='bot'&&!mine(k)){ k.ay=damp(k.ay||0,clamp((k.r||0)*k.v,-22,22),6,dt); } const air=k.y>.02;
  const tp=clamp(k.axs*.0062,-.11,.085)+(k.boost>0?.025:0), tr=air?0:clamp((k.ay||0)*(k.drift?.0066:.0052),-.16,.16); k.piv+=((tp-k.pi)*S.sert-k.piv*S.sonum)*dt; k.pi+=k.piv*dt; k.rov+=((tr-k.ro)*S.sert-k.rov*S.sonum*.8)*dt; k.ro+=k.rov*dt; k.hvv+=(((air?.05:k.boost>0?-.025:0)-k.hv)*S.sert*1.4-k.hvv*S.sonum)*dt; if(!air&&k.v>6) k.hvv+=rand(-1,1)*k.v*.0016; k.hv=clamp(k.hv+k.hvv*dt,-.13,.13);
  k.wheel-=k.v*dt/.28; k.wheelR-=(k.v+(k.drift?16:0)+(k.boost>0?6:0))*dt/.3; k.spT=k.spin>0?(k.spT||0)+dt:0; k.apm=damp(k.apm||0,air?1:0,10,dt); if(k.reach&&(k.reach.t-=dt)<=0) k.reach=null; }

// ------------------------------------------------------------------ KAPKAÇ
function stealTarget(k){ const C=CFG.kapkac; const cb=K.bag&&K.bag.own; if(k.out||cb===k.id||(k.item&&!cb)||k.roll>0||k.kcd>0||k.spin>0||k.fin||k.steal||K.t<C.ilk) return null; let b=null,bd=9; for(const o of K.karts){ if(o===k||o.gone||o.out||o.fin||takim(o,k)||!(cb===o.id||o.item&&!k.item&&!(o.roll>0))||o.guard>0||o.spin>0) continue; const d=Math.abs(o.s-k.s), mk=k.mik>0?1.8:1; if(d<Math.max(C.mesafe,AM.kutu(k.krt).hl+AM.kutu(o.krt).hl+.25)*mk&&Math.abs(o.x-k.x)<C.yan*mk&&Math.abs(o.y-k.y)<1&&d<bd){ b=o; bd=d; } } return b; }
function trySteal(k){ const o=stealTarget(k); if(!o) return false; k.kcd=CFG.kapkac.basarisiz; emit('k',k.id,o.id); return true; }
function endSteal(v){ const C=CFG.kapkac, th=kById(v.steal.by), saved=v.def; v.steal=null; v.def=false; const bag=K.bag&&K.bag.own===v.id, ok=!saved&&th&&!th.gone&&(bag||v.item&&v.roll<=0)&&v.guard<=0&&Math.abs(th.s-v.s)<C.mesafe*2.4&&Math.abs(th.x-v.x)<C.yan*1.4; emit('K',th?th.id:'',v.id,ok?(bag?'cnt':v.item):'',ok?1:0,saved?1:0); }
function kapkacEv(a){ const C=CFG.kapkac, th=kById(a[1]), v=kById(a[2]); if(!th||!v||th===v) return;
  if(a[0]==='k'){ th.reach={id:v.id,t:C.savunma+.25}; if(mine(v)){ if(v.steal||!(v.item||K.bag&&K.bag.own===v.id)) return; v.steal={by:th.id,t:C.savunma}; v.def=false; if(v.kind==='bot'&&Math.random()<CFG.bot.savunma) v.steal.bd=rand(.15,C.savunma-.1); if(v===K.me) Snd.ready(); } if(th===K.me) Snd.lane(); return; }
  const cnt=a[3]==='cnt'&&K.bag, it=cnt?'cnt':ITM[a[3]]?a[3]:null, ok=!!a[4]&&it; if(ok){ th.st.kap++; if(cnt){ K.bag.own=th.id; K.bag.t=.8; } else v.item=null; v.guard=C.koruma; K.flyIt={it,a:v.id,b:th.id,t:0}; if(mine(th)){ if(!cnt&&!th.item){ th.item=it; th.roll=0; } th.kcd=cnt?C.basarisiz:C.bekleme; ulGain(th,16); turbo(th,.8,9); th.en=Math.min(100,th.en+CFG.enerji.kapkac); } sayLine(th,'kap'); if(th===K.me){ K.cnt.steal++; banner('KAPKAÇ!',v.name+' elinden kaptırdı: '+(cnt?'Para çantası':ITM[it].ad),1500); Snd.grab(); G.shake=.2; flash(.22,'#ffd36b'); } else if(v===K.me){ pop('SİLAHINI KAPTI!','bad'); Snd.snatch(); G.shake=.2; } }
  else { if(mine(th)) th.kcd=C.basarisiz; if(a[5]) sayLine(v,'sav'); if(th===K.me) pop(a[5]?'KAPTIRMADI!':'KAÇIRDIN','bad'); else if(v===K.me&&a[5]){ pop('KAPTIRMADIN!','pw'); Snd.shield(); gain(v,CFG.enerji.siyrilma); } } }
