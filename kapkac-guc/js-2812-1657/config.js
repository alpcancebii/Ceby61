'use strict';
// KAPKAÇ merkezi denge ayarları. Oyun hissini değiştirmek için yalnız burayı düzenle.
const SURUM='2812-1657';
const CFG={
  // simcade sürüş, SI birimleri (m, sn, m/sn). Gösterge = hız * 3.6
  surus:{ vites:[3.2,2.2,1.65,1.3,1.05,.87], devirK:171, kirmizi:7200, rolanti:950, vitesSn:.13, itme:3.95, cekis:9.4, surukleme:.00152, yuvarlanma:.25,
    tutus:{kuru:20.5,islak:15.5,drift:1.17,hava:0}, basinc:.0022, lastik:8.5, driftLastik:2.6, fren:15, donusDusuk:1.75, donusPay:1.13, direksiyon:[9,5.2], hizala:[1.15,.085],
    kaymaSinir:.52, zorlama:.085, driftKayip:.034, duvar:.55, surtme:10.5, yakala:[.0016,.14], nitro:[6.4,.26], nitroTavan:[60,.3] },
  drift:{ sure:[.5,1.2,2,3,4],                             // seviye eşikleri (virajda saniye)
    turbo:[.6,1,1.5,2,2.7], guc:[7,9,11,13,15],            // turbo süresi ve ek hız
    ad:['TURBO','GÜÇLÜ TURBO','SÜPER TURBO','ALTIN TURBO','CADDE REİSİ!'],
    renk:[[.4,1.5,4],[2.2,.5,4],[4,1.6,.2],[4,2.9,.5],[4.5,.35,.2]], css:['#2f8bff','#a24bff','#ff8a1e','#ffc93a','#ff3527'],
    duz:.12, ters:0, tamK:.02, enAzKayma:2.2 },            // düz yolda ve ters yönde dolum çarpanı: istismarı önler
  enerji:{ turbo:34, sure:1.0, guc:12, inis:12, akrobasi:24, makas:8, gecis:10, siyrilma:16, hava:9, zincir:6, kapkac:22 },
  havada:{ ziplama:7.3, yercekimi:18, akrobasi:.46 },
  suspansiyon:{ sert:170, sonum:15, inis:.34 },
  kapkac:{ mesafe:2.5, yan:3.1, savunma:.7, bekleme:20, basarisiz:5, koruma:6, ilk:3 },
  hasar:{ devrilme:1.35, koruma:4 }, // yalnız Patlayan Paket modunun kendi patlaması
  // ---- sekiz yarış gücü: menzil m, süre sn, hız kaybı oran. Bütün denge burada.
  guc:{ avci:{menzil:120,kilit:.55,enErken:.6,omur:3,hizKayip:.20,sapma:9,gorusPay:7,varis:[.72,2.4,75],hasar:75}, // varis: en az sn, en çok sn, m/sn
    emp:{menzil:32,sure:2,hasar:25}, hayalet:{sure:3}, sok:{menzil:18,yan:11,boy:2.4,sapma:1,bariyer:2.2,hasar:45}, kalkan:{sure:5},
    mayin:{kur:.8,omur:10,hizKayip:.18,yari:.55,hasar:65}, yukleme:{sure:3,ivme:1.25,hiz:1.12,surtme:1.27,tavan:55.5}, karartma:{menzil:45,sure:2.5,hasar:15},
    koruma:1, yenile:4, safDisi:{koruma:2,hiz:.6} }, // koruma: hız kaybı veya itişten sonra ek darbe koruması. safDisi: Savaş ve 2v2'de dayanıklılık bitince
  // ulti: dolum miktarları ve karakter başına süre
  ulti:{ saniye:.55, enerji:.42, isabet:5, devirme:14, vurulma:7 },
  husumet:{ seri:3, xp:12 },
  kestirme:{ hiz:1.06, ic:6.15, dis:9.1, giris:14 },
  zorluk:[ {ad:'Kolay',hiz:[.87,.92],vir:.82,hata:.5,atak:.55,drift:.45,kest:.3}, {ad:'Normal',hiz:[.93,.985],vir:.92,hata:.18,atak:1,drift:1,kest:.8}, {ad:'Zor',hiz:[.975,1],vir:1,hata:.06,atak:1.35,drift:1.5,kest:1.1}, {ad:'Efsane',hiz:[1,1],vir:1.04,hata:0,atak:1.7,drift:2.1,kest:1.3} ],
  // engeller: bosBas = başlangıçta temiz yol (m), cift = aynı yerde ikinci engel ihtimali, arac = engelin park etmiş araç olma ihtimali, carp = çarpınca kalan hız, olayAra = sokak olayları arası (m)
  // araç karakterleri: hiz (son sürat), ivme, tutus, drift, kutle (kg), dayan (dayanıklılık), nitro, fren. 1 = ortalama
  arac:{ klasik:[1,1,1,1,1100,1,1,1], taksi:[1,1.02,.98,.98,1220,1.08,1,.97], tosba:[.975,1.07,1.04,1.04,900,.92,1,1.02], simit:[.98,1.03,1.03,.97,980,.96,1.08,1.02], vapur:[1.045,.95,.97,.95,1600,1.2,1.02,.92], roket:[1.055,.985,.97,.96,1000,.88,1.06,.97],
    sedan:[1.02,1.02,.98,1.08,1180,1,.96,.98], dolmus:[.99,.98,.98,.96,1450,1.15,1.04,.95], polis:[1.02,1.03,1,.97,1300,1.06,.96,1.02], kurye:[.98,1.05,1.05,1.05,780,.84,1.02,1.05], cop:[.985,.92,1,.92,2100,1.32,1.04,.9], caya:[.98,1.02,1.05,1.05,1000,.95,1.1,1], tekne:[1.03,.97,.96,1.12,1350,1.04,1.02,.92], minibus:[.985,.97,1,.97,1500,1.18,1.04,.95], traktor:[.965,1.06,1.02,.95,1750,1.25,.98,1], dugun:[1.02,.96,1.02,1,1500,1.1,1.02,.96] },
  engel:{ bosBas:150, cift:.18, arac:.2, carp:.55, carpArac:.45, olayAra:700, olayAraKaos:330, sandik:2 },
  yaris:{ boy:2600, savas:120, tanitim:6.4, bitisBekleme:28, enAz:45 },
  sesDosyalari:[], // örnek: 'haktan/kap_1'
  bot:{ calma:1.4, savunma:.38, turbo:.5, akrobasi:.6 } };
const driftLvl=c=>{ let l=0; for(const t of CFG.drift.sure) if(c>=t) l++; return l; };
