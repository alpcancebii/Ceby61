# TAHT İSTANBUL — Aile Savaşları

Sıra tabanlı, fizik tabanlı 2.5D mafya komedisi. Three.js + TypeScript + Vite. Kurulumsuz tarayıcıda çalışır, çevrimdışı bot/aynı cihaz maçları.

## Çalıştırma
```bash
cd taht-istanbul
npm install
npm run dev        # http://localhost:5173  (geliştirici modu: ?dev)
npm run build      # dist/ klasörüne üretim çıktısı
npm run preview
```
`dist/` hazır derlenmiş haldedir; herhangi bir statik sunucuyla açılabilir.

## Kontroller
- Dokunmatik: sol alt joystick (kenara itince koşu), ZIPLA, TAKLA; sağ alt aksiyon (basılı tut = güç), JETPACK (basılı tut), ÇANTA; karakterin yanından sürükle = nişan, ekranı sürükle = kamera, iki parmak = zoom.
- Klavye: A/D yürü, Shift koş, W/S nişan/merdiven, Space aksiyon (basılı tut), Enter/K zıpla, L takla, J/E jetpack, B çanta, G paraşüt, H kanca, 1-9 hızlı ekipman, C ortala, M genel görünüm, +/- zoom, T turu bitir, P/Esc duraklat.

## Geliştirici modu
URL'ye `?dev` ekle veya Ayarlar → Geliştirici modu. Maç/su süreleri 60 sn olur; duraklat menüsünde "Ani ölüme atla", "Saat ×20", "Turu bitir".

## Mimari
- `src/world` — yıkılabilir ızgara arazi (1200×380 hücre, marching-squares mesh, kopan parçalar), 12 harita (`maps.ts`, ortak yapı kiti `kit.ts`), gün/gece gökyüzü paletleri, arka plan, su.
- `src/game` — oyun döngüsü, karakter fiziği, 60 ekipmanın hepsi çalışır (yeni davranışlar `extraItems.ts`), bot yapay zekâsı, prosedürel 3D karakterler.
- `src/ui` — menü, HUD, envanter, ikonlar. `src/audio` — sentezlenmiş SFX ve müzik.

Fizik: Rapier yerine özel ızgara fiziği kullanıldı — yıkılabilir arazide görsel = çarpışma birebir ve mobilde collider yeniden inşası maliyeti yok.

## Haritalar ve modlar
- 12 bölge: Galata Çatıları, Kadıköy Çarşısı, Balat Yokuşu, Karaköy Limanı, Boğaz Köprüsü, Kapalı Çarşı, Sultanahmet Meydanı,
  Eminönü İskelesi, Beyoğlu Gecesi, Üsküdar Sahili, Ataşehir Şantiyesi, Adalar. Hepsi yıkılabilir, merdivenli, sandık noktalı;
  bazılarında asansör, vinç, vapur/mavna platformları. Özel Maç ve online odada seçilir (ya da Rastgele); Hemen Oyna rastgele seçer.
- Modlar: Klasik, Ani Ölüm (su baştan yükselir, can 60), Kaos Sandığı (her tur sandık, efsanevi şansı %30), Ay Modu (az yer
  çekimi + sınırsız jetpack), Tek Darbe (can 25).

## Mağaza ve Sezon Bileti (sadece kozmetik)
- Para birimi **Akçe** ve **Sezon XP** sadece maç oynayarak kazanılır (online tam, bot maçı yarım, aynı cihaz %30, antrenman 0).
  **Gerçek parayla satın alma yoktur**; hiçbir şey oyun gücünü değiştirmez.
- Mağaza: kıyafetler (karakterin renkleri değişir), mezar taşı stilleri (karakter ölünce), unvanlar (profil ve lobi).
- Sezon Bileti: 20 ücretsiz kademe (100 Sezon XP/kademe); bazı kıyafet/taş/unvanlar sadece biletten çıkar.
- Cüzdan bu cihazda (`localStorage`) saklanır; online maçta kuşandıkların lobi üzerinden diğer oyunculara da görünür.

## Ses
- Müzik dosyaları: `public/audio/menu.mp3` (menü) ve `public/audio/match-ambient.mp3` (maç). Aynı adla yeni dosya koyarak değiştirilebilir; dosya yoksa oyun kendi sentez müziğine geçer.
- Hamle saati (`src/audio/clock.ts`): müzikten bağımsız, Web Audio ile sentezlenen mekanik duvar saati tik-takı. 30–15 sn saniyede 1, 15–10 sn daha belirgin + hafif gerilim, 10–5 sn saniyede 2 (sayaç turuncu), 5–1 sn saniyede 3 + kalp atışı (sayaç kırmızı, nabız), 0'da tek tok vuruş.
- Su yükselme aşamasında uzak siren, su sesi ve alçak gerilim tonu.
- Varsayılan seviyeler: müzik %15, saat %30, kalp %20, konuşma %85, efekt %100 (Ayarlar'dan ayrı ayrı).
- iPhone Safari: ses motoru ilk dokunuşta başlatılır; sekmeye dönünce bir sonraki dokunuşta yeniden açılır.

## Online (LAST SOUL ile aynı sistem)
TAHT İSTANBUL, LAST SOUL'un Supabase projesini kullanır: **hesaplar, kullanıcı adları, arkadaşlar ve engellemeler ortaktır**
(aynı sitede yayınlanınca LAST SOUL'da giriş yapan TAHT'ta da girişli olur). Odalar, sohbet, sonuçlar ve liderlik tablosu
ayrı `taht_*` tablolarındadır, LAST SOUL'un oda listesine karışmaz.

**Kurulum (bir kere):** Supabase › SQL Editor › New query › `server/taht.sql` içeriğini yapıştır › Run.
(Önce LAST SOUL'un `supabase.sql` dosyası çalıştırılmış olmalı; zaten çalışıyorsa tekrar gerekmez. Dosya tekrar çalıştırılabilir.)

**Nasıl çalışır**
- Giriş/kayıt e-posta + şifre (Supabase Auth). Kayıtta kullanıcı adı alınır.
- **Oda Kur**: 2–4 oyuncu, görünürlük (sadece kodla / arkadaşlar / herkese açık), hamle süresi, aile başına karakter sayısı.
  6 haneli oda kodu ve `?oda=KOD` davet bağlantısı paylaşılır. **Odaya Katıl**: kodla ya da açık odalar listesinden.
- Lobi: oyuncular, hazır durumu, lider (oda kuran) oyuncu çıkarma ve ayarlar, sohbet (hazır cümleler + yazı, küfür filtresi
  ve hız sınırı sunucuda). Lider bağlantısını 25 sn kaybederse lobide liderlik sıradakine geçer.
- Maç: **ev sahibi yetkili** model. Oda liderinin cihazı simülasyonu çalıştırır (fizik, botlar, hasar, arazi tahribatı);
  diğer cihazlar aynı haritayı ortak tohumdan kurar, kendi girdilerini ev sahibine yollar ve ev sahibinin saniyede ~15
  kez yayınladığı durumu (karakterler, mermiler, efektler, kasalar, saat, su, arazi yamaları, sesler, parçacıklar) gösterir.
  Arazi 3 saniyede bir bant özetleriyle kontrol edilir; sapma olursa sadece farklı bantlar yeniden gönderilir.
- Bağlantısı 12 sn kopan oyuncunun ailesini **BOT** (etiketli) oynar; geri gelince kontrol ona döner.
  Ev sahibinin bağlantısı koparsa diğerlerine uyarı çıkar (maç ev sahibi olmadan devam edemez).
- Maç sonunda her oyuncu gördüğü sonucu bildirir; sunucu çoğunluğun söylediği kazananı (eşitlikte ev sahibinin) sayar ve
  istatistikleri (maç, galibiyet, eleme, XP) günceller. **Liderlik Tablosu** sadece online maçları sayar.
- Online maç duraklatılamaz (diğerleri oynamaya devam eder).
- Oda ayarlarında harita (veya Rastgele — herkes aynı haritaya maç tohumundan düşer) ve mod seçilir.
- **Ailem**: aile (klan) kur (ad + 2-4 harfli etiket + slogan) ya da açık bir aileye katıl; en fazla 20 üye, reis üye atabilir,
  alımı kapatabilir; reis ayrılırsa reislik en eski üyeye geçer.
- **Bölge Savaşları**: 12 harita = 12 bölge. Biten her online maçta, oynanan haritanın bölgesine her ailenin üyeleri puan
  kazandırır (oynamak 1, eleme başına 1, galibiyet +3). Puan için maçta en az iki farklı taraf gerekir (aynı ailenin üyeleri
  kendi aralarında puan kasamaz). Haftanın birincisi bölgeyi bir sonraki hafta elinde tutar.

**Sınırlar (dürüstçe):** Supabase'de oyun sunucusu yoktur; fizik ev sahibinin cihazında çalışır, yani sonuçlar sunucuda
yeniden hesaplanmaz (sadece sınırlanır ve çoğunlukla doğrulanır). Oda kanalı Realtime'ın genel (public) kanalıdır, adı
tahmin edilemeyen oda kimliğidir. claude.ai önizlemesinde güvenlik kuralları dış bağlantıyı engellediği için online
orada çalışmaz; oyun bir siteye (ör. LAST SOUL'un yayınlandığı yer) yüklenince çalışır. Akçe/Sezon cüzdanı cihazda tutulduğu için teknik bilgisi olan biri kendi cihazında değiştirebilir — bunun bir etkisi yok çünkü her şey kozmetik; aile puanları ise sunucuda hesaplanır.

**Geliştirici testi (sunucusuz):** aynı tarayıcıda iki sekme: `?nettest=host` ve `?nettest=client` — eşitleme
BroadcastChannel üzerinden denenir.
