'use strict';
// VORX R4: hazır GLB modelini yükler ve oyunun kendi motoruna bağlar. Fizik, çarpışma ve kontroller değişmez; burada yalnız görüntü var.
// Model: +Y yukarı, -Z ön, +X sağ (oyunla aynı). Tekerlek yarıçapı 0,3965 m; ölçek onu fiziğin 0,28 m'lik tekerleğine eşitler.
const VX={ hazir:false, s:.28/.3965, r:.3965, dir:Math.PI/15, lod:[13,38], w:[], ms:0 };
KRT.push({id:'vorx',ad:'VORX R4',r:0,c:0}); // hep sona eklenir: kayıtlı ve online araç numaraları kaymasın
const VXI=KRT.length-1, vorxMu=krt=>krt===VXI&&VX.hazir;
CFG.arac.vorx=CFG.arac.klasik.slice(); // sürüş değerleri klasik araçla aynı
const BOTKRT=()=>(Math.random()*VXI)|0; // botlar eski araçlarda kalır

// ---- yükleme: olmazsa oyun eski araçla sürer
async function vorxIndir(){ try{ const t=performance.now(), [b,l]=await Promise.all([getir('model/vorx_r4.glb','arrayBuffer',2),getir('model/vorx_lod.json','json',2).catch(()=>null)]); const D=new DataView(b); if(D.getUint32(0,true)!==0x46546C67) throw new Error('GLB değil'); const jl=D.getUint32(12,true), J=JSON.parse(new TextDecoder().decode(new Uint8Array(b,20,jl))), o=28+jl; const im=await Promise.all(J.images.map(i=>{ const v=J.bufferViews[i.bufferView]; return vxResim(new Blob([new Uint8Array(b,o+(v.byteOffset||0),v.byteLength)],{type:i.mimeType})); })); VX.ms=performance.now()-t; return {b,J,o,l,im}; }catch(e){ console.warn('VORX R4 yüklenemedi, klasik araç kullanılacak:',e.message); return null; } }
function vxResim(blob){ return new Promise((ok,no)=>{ const u=URL.createObjectURL(blob), m=new Image(); m.onload=()=>{ URL.revokeObjectURL(u); ok(m); }; m.onerror=()=>{ URL.revokeObjectURL(u); no(new Error('doku')); }; m.src=u; }); }
function vxKucult(m,n){ if(m.width<=n) return m; const c=document.createElement('canvas'); c.width=c.height=n; const g=c.getContext('2d'); g.imageSmoothingQuality='high'; g.drawImage(m,0,0,n,n); return c; }
function vorxKur(q){ if(!q) return; try{ const {b,J,o,l,im}=q, say={SCALAR:1,VEC2:2,VEC3:3}, dz=i=>{ const a=J.accessors[i], v=J.bufferViews[a.bufferView], T={5126:Float32Array,5125:Uint32Array,5123:Uint16Array}[a.componentType], n=a.count*say[a.type]; return new T(b.slice(o+(v.byteOffset||0)+(a.byteOffset||0),o+(v.byteOffset||0)+(a.byteOffset||0)+n*T.BYTES_PER_ELEMENT)); };
  const mt=J.materials[0], pb=mt.pbrMetallicRoughness, res=t=>im[J.textures[t.index].source], mob=matchMedia('(pointer:coarse)').matches||R.sade, B=mob?1024:2048; // telefonda dokular 1024: 64 MB yerine 16 MB
  const mat={tex:texture(vxKucult(res(pb.baseColorTexture),B)),nt:texture(vxKucult(res(mt.normalTexture),B),{srgb:false}),mr:texture(vxKucult(res(pb.metallicRoughnessTexture),B>>1),{srgb:false}),r:1,m:1,c:0,b:0,kind:7,two:!!mt.doubleSided};
  const u16=s=>{ const x=atob(s), a=new Uint8Array(x.length); for(let i=0;i<a.length;i++) a[i]=x.charCodeAt(i); return new Uint16Array(a.buffer); };
  const kur=(ad,node)=>{ const p=J.meshes[node.mesh].primitives[0], P=dz(p.attributes.POSITION), N=dz(p.attributes.NORMAL), U=dz(p.attributes.TEXCOORD_0), n=P.length/3, lo=[1e9,1e9,1e9], hi=[-1e9,-1e9,-1e9]; for(let i=0;i<P.length;i++){ lo[i%3]=Math.min(lo[i%3],P[i]); hi[i%3]=Math.max(hi[i%3],P[i]); } const pos=new Int16Array(P.length), nrm=new Uint8Array(n*4); for(let i=0;i<n;i++){ for(let c=0;c<3;c++){ pos[i*3+c]=Math.round(((P[i*3+c]-lo[c])/(hi[c]-lo[c])*2-1)*32767); nrm[i*4+c]=Math.round(clamp(N[i*3+c],-1,1)*127)&255; } nrm[i*4+3]=ad==='vx_body'&&P[i*3+1]<.3?150:255; } const L=l&&l[node.name]; R.addMesh(ad,{pos,uv:U,uvF:true,nrm,idx:Uint16Array.from(dz(p.indices)),lidx:L&&u16(L.orta),uidx:L&&u16(L.uzak),kidx:L&&u16(L.kaba),lo,hi},mat); };
  const ad=n=>J.nodes.find(x=>x.name===n); kur('vx_body',ad('Body')); VX.w=[['Steer_FL','Wheel_FL'],['Steer_FR','Wheel_FR'],['Axle_RL','Wheel_RL'],['Axle_RR','Wheel_RR']].map(([a,w],i)=>{ kur('vx_w'+i,ad(w)); return ad(a).translation; }); VX.hazir=true; }catch(e){ console.warn('VORX R4 kurulamadı, klasik araç kullanılacak:',e.message); VX.hazir=false; } }

// ---- çizim. M: 3x4 matris çarpımı
const vxCarp=(a,b)=>{ const o=new Array(12); for(let i=0;i<3;i++) for(let j=0;j<4;j++) o[i*4+j]=a[i*4]*b[j]+a[i*4+1]*b[4+j]+a[i*4+2]*b[8+j]+(j===3?a[i*4+3]:0); return o; };
const vxGovde=o=>{ const s=(o.s||1)*VX.s; let X=o.x, y=o.y, roll=o.roll||0; if(o.flip){ y+=.5*(1-Math.cos(o.flip)); X+=.5*Math.sin(o.flip); roll+=o.flip; } return {s,X,y,roll}; };
// gövde süspansiyonla yaylanır (tekerlekler çamurluğa girmesin diye küçük genlikle), tekerlekler yerde kalır
const vxM=(o,q)=>trs(q.X,q.y+Math.max(-.03,(o.hv||0)*.35),o.z,o.yaw||0,q.s,(o.pitch||0)+(o.bp||0)*.4,q.roll+(o.br||0)*.3);
{ const eski=drawKart; drawKart=function(o){ if(o.krt!==VXI) return eski(o); if(!VX.hazir) return eski(Object.assign({},o,{krt:0}));
  const {z,yaw=0,steer=0,spin=0,droop=0,reach=0}=o, spinR=o.spinR===undefined?spin:o.spinR, q=vxGovde(o), M0=trs(q.X,q.y,z,yaw,q.s,o.pitch||0,q.roll), M=vxM(o,q);
  let L=0; if(K.view==='yaris'&&!K.done&&G.cam&&G.cam.e){ const d=Math.hypot(q.X-G.cam.e[0],z-G.cam.e[2]); L=d>VX.lod[1]?2:d>VX.lod[0]?1:0; }
  const h=1-Math.min(100,o.hs||0)*.0035, T=[h,h,h,1], P=[0,0,(o.flash||0)+(o.hayalet?.55:0),0]; R.add('vx_body',M,T,P,L);
  const st=-clamp(steer,-1,1)*VX.dir, cs=Math.cos(st), sn=Math.sin(st); for(let i=0;i<4;i++){ const p=VX.w[i], on=i<2, a=on?spin:spinR, c=Math.cos(a), s=Math.sin(a), y=p[1]-droop*.5/VX.s; // Ry(direksiyon) * Rx(yuvarlanma)
    const W=on?[cs,sn*s,sn*c,p[0], 0,c,-s,y, -sn,cs*s,cs*c,p[2]]:[1,0,0,p[0], 0,c,-s,y, 0,s,c,p[2]]; R.add('vx_w'+i,vxCarp(M0,W),ONE,P,L); }
  if(o.chr!==undefined&&(CHR[o.chr]||{}).id==='ruh') R.glow(q.X,q.y+.6,z,1.1,.1,.3,.7);
  if(reach){ const a=xf(M,[reach*.9/VX.s*.8,.8,-.1]); for(let i=0;i<5;i++) R.glow(a[0]+reach*i*.33,a[1]+Math.sin(i*.8)*.12,a[2],.3,1.5,.95,.2); } }; }
// efektlerin arkadan çıktığı yer: [yan, yükseklik, geri]
const VXARKA=[.47,.2,1.6], ESARKA=[.2,.55,1.2], arka=k=>vorxMu(k.krt)?VXARKA:ESARKA;
// garajda VORX seçiliyken hangi parçanın bu araçta görünmediğini açıkça yaz
addEventListener('load',()=>{ if(typeof drawGar!=='function') return; const e=drawGar; drawGar=function(){ e(); if(GT[gTab][3]==='krt'){ const C=$('gC'), l=C.scrollLeft; C.prepend(C.lastElementChild); C.scrollLeft=l; } if(!vorxMu((K.prev&&K.prev.krt)??Sv.krt)) return; const k=GT[gTab][3], N={chr:'VORX R4 kapalı: sürücü yalnız açık araçlarda görünür',pnt:'VORX R4 kendi mavi boyasını kullanır'}; const y=N[k]||(k==='z_spo'||k==='z_jant'||k==='z_fin'?'VORX R4 üzerinde görünmez, diğer araçlara takılır':''); if(y) $('gD').textContent=y; }; });
