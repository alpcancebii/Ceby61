'use strict';
// KAPKAÇ merkezi denge ayarları. Oyun hissini değiştirmek için yalnız burayı düzenle.
const SURUM='ata-2912-0207';
const CFG={
  // simcade sürüş, SI birimleri (m, sn, m/sn). Gösterge = hız * 3.6
  surus:{ vites:[3.2,2.2,1.65,1.3,1.05,.87], devirK:171, kirmizi:7200, rolanti:950, vitesSn:.13, itme:3.95, cekis:9.4, surukleme:.00152, yuvarlanma:.25,
    tutus:{kuru:20.5,islak:15.5,drift:1.17,hava:0}, basinc:.0022, lastik:8.5, driftLastik:2.6, fren:15, donusDusuk:1.75, donusPay:1.13, direksiyon:[9,5.2], hizala:[1.15,.085],
    // oyuncu sürüş desteği (botlara uygulanmaz): direksiyon doğrudan yön verir, bırakınca araç yola paralelleşir, sert virajda hız kendiliğinden yumuşar
    destek:{ tutus:1.22, yan:7, aci:[.12,.5], kazan:6, sav:.34, kayip:.4, bakis:[.12,.9], yavas:11, driftAci:.42, duvar:.34, surtme:5.5 },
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
  // ---- on silah: menzil m, süre sn, hız kaybı oran. Bütün denge burada.
  guc:{ avci:{menzil:120,kilit:.55,enErken:.6,omur:3,hizKayip:.35,sapma:9,gorusPay:7,varis:[.72,2.4,75],hasar:75}, // varis: en az sn, en çok sn, m/sn
    uclu:{adet:3,ara:.2,hiz:62,omur:1.25,yardim:3.2,menzil:80,hizKayip:.11,hasar:24}, mayin:{kur:.8,omur:14,hizKayip:.35,yari:.95,dalga:4.5,hasar:65}, // yari: yaklaşınca tetiklenen ek yarı en
    sok:{menzil:20,yakin:9,yan:21,boy:5,sapma:2.1,bariyer:2.2,hizKayip:.16,hasar:45}, emp:{menzil:34,sure:2.6,hizKayip:.20,cekis:.18,hasar:25}, emici:{menzil:48,enerji:50,hizKayip:.12,hamle:[1,10],hasar:15},
    kalkan:{sure:5}, kars:{sure:.9,geri:[.5,1.4,110],hizKayip:.32,hasar:45}, yukleme:{sure:3.2,itme:17,tavan:74,hiz:1.14,kutle:2.6}, hayalet:{sure:3},
    lider:{sure:2.6,kilit:.5,kacis:1.7,ara:9,hizKayip:.45,hasar:70}, // son .5 sn'de vuruş noktası sabitlenir: 1,7 m yana kaçan kurtulur
    // savrulma: [süre sn, takla sayısı, yere sürtünme]; takla 0 ise araç kendi çevresinde döner
    takla:{ avci:[1.15,1,.36], mayin:[1.15,1,.36], kv:[1.15,1,.36], lider:[1.45,2,.42], uclu:[.75,0,.5], sok:[.7,0,.4] },
    koruma:1.8, seri:[2,9,4], yenile:4, safDisi:{koruma:2,hiz:.6}, // koruma: her darbeden sonra bütün silahlara karşı. seri: 9 sn içinde 2 darbe alan 4 sn korunur; ikisi de savrulma bitince başlar
    // gizem kapsülü: sıraya göre ağırlık [1., 2., 3., 4.]. Geride kalana hız ve saldırı, öndekine savunma
    dagilim:{ avci:[0,17,18,17], uclu:[8,16,13,10], mayin:[22,11,6,3], sok:[13,11,9,8], emp:[9,12,12,10], emici:[5,9,13,14], kalkan:[24,12,8,6], kars:[19,9,6,4], yukleme:[4,7,14,21], lider:[0,1.5,6,9] }, sonKat:1.6 },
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
