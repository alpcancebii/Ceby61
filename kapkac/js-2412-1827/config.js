'use strict';
// KAPKAÇ merkezi denge ayarları. Oyun hissini değiştirmek için yalnız burayı düzenle.
const SURUM='2412-1827';
const CFG={
  surus:{ hiz:27.5, kalkis:1.25, donus:6.6, donusHiz:.15, direksiyon:[24,18], tutus:{kuru:21,islak:14,drift:6.5,hava:1.8}, yakala:[.0036,.21], fren:2.4, duvarSekme:.4, yol:4.4, merkezkac:1.15 },
  viraj:{ a:.0019, fa:.0092, b:.0011, fb:.0037 },          // yolun kıvrımı
  drift:{ sure:[.5,1.2,2,3,4],                             // seviye eşikleri (virajda saniye)
    turbo:[.6,1,1.5,2,2.7], guc:[7,9,11,13,15],            // turbo süresi ve ek hız
    ad:['TURBO','GÜÇLÜ TURBO','SÜPER TURBO','ALTIN TURBO','CADDE REİSİ!'],
    renk:[[.4,1.5,4],[2.2,.5,4],[4,1.6,.2],[4,2.9,.5],[4.5,.35,.2]], css:['#2f8bff','#a24bff','#ff8a1e','#ffc93a','#ff3527'],
    duz:.3, ters:.12, kayma:.30, kontrol:.74 },            // düz yolda ve ters yönde dolum çarpanı: istismarı önler
  enerji:{ turbo:34, sure:1.0, guc:12, inis:12, akrobasi:24, makas:8, gecis:10, siyrilma:16, hava:9, zincir:6, kapkac:22 },
  havada:{ ziplama:7.3, yercekimi:18, akrobasi:.46 },
  suspansiyon:{ sert:170, sonum:15, inis:.34 },
  kapkac:{ mesafe:2.5, yan:3.1, savunma:.7, bekleme:20, basarisiz:5, koruma:6, ilk:3 },
  hasar:{ sap:20, mar:65, kar:100, tup:100, sim:15, ter:45, arb:50, pat:26, tak:45, met:100, yol:25, don:30, dav:12, boga:40, devrilme:1.7, koruma:3.6, kucukKoruma:1.1, dolum:1.5 },
  // sıraya göre silah ihtimalleri: 1. ... 4.  (sayı = ağırlık). Öndekine savunma, arkadakine saldırı çıkar.
  silah:[ {tup:3,naz:4,tur:4,cyd:3,yol:3,don:2,mik:1,kar:1}, {tup:1,naz:2,kar:2,mar:1,cay:2,ter:2,tur:2,cyd:1,don:2,arb:2,mik:1,yol:1}, {naz:1,kar:2,mar:3,cay:3,sim:1,ter:3,arb:3,dav:2,tak:2,sur:2,don:1,mik:1}, {kar:1,mar:3,cay:4,sim:2,ter:3,arb:2,dav:2,tak:3,sur:3,met:.35} ],
  sure:{ don:5, mik:6, sur:3.4, cyd:6, tur:14, yol:14, tak:9, metUyari:2.6, metOmur:8 },
  // ulti: dolum miktarları ve karakter başına süre
  ulti:{ saniye:.55, enerji:.42, isabet:5, devirme:14, vurulma:7 },
  husumet:{ seri:3, xp:12 },
  kestirme:{ hiz:1.3, ic:6.15, dis:9.1, giris:14 },
  zorluk:[ {ad:'Kolay',hiz:[.9,.945],hata:.5,atak:.55,drift:.45,kest:.3}, {ad:'Normal',hiz:[.945,1],hata:.18,atak:1,drift:1,kest:.8}, {ad:'Zor',hiz:[.975,1],hata:.06,atak:1.35,drift:1.5,kest:1.1}, {ad:'Efsane',hiz:[1,1],hata:0,atak:1.7,drift:2.1,kest:1.3} ],
  // engeller: bosBas = başlangıçta temiz yol (m), cift = aynı yerde ikinci engel ihtimali, arac = engelin park etmiş araç olma ihtimali, carp = çarpınca kalan hız, olayAra = sokak olayları arası (m)
  engel:{ bosBas:170, cift:.18, arac:.2, carp:.55, carpArac:.45, olayAra:640, olayAraKaos:330, sandik:2 },
  yaris:{ boy:2600, savas:120, tanitim:2.4, bitisBekleme:28, enAz:45 },
  sesDosyalari:[], // örnek: 'haktan/kap_1'
  bot:{ calma:1.4, savunma:.38, turbo:.5, akrobasi:.6 } };
const agirlikli=o=>{ let t=0; for(const k in o) t+=o[k]; let r=Math.random()*t; for(const k in o) if((r-=o[k])<=0) return k; return Object.keys(o)[0]; };
const curve=d=>Math.sin(d*CFG.viraj.fa)*CFG.viraj.a+Math.sin(d*CFG.viraj.fb+2)*CFG.viraj.b;
const driftLvl=c=>{ let l=0; for(const t of CFG.drift.sure) if(c>=t) l++; return l; };
