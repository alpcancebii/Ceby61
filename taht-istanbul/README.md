# TAHT İSTANBUL — Aile Savaşları (Aşama 1)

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
- `src/world` — yıkılabilir ızgara arazi (1200×380 hücre, marching-squares mesh, kopan parçalar), Galata Çatıları haritası, arka plan, su.
- `src/game` — oyun döngüsü, karakter fiziği, 60 ekipman tanımı (29'u çalışır), bot yapay zekâsı, prosedürel 3D karakterler.
- `src/ui` — menü, HUD, envanter, ikonlar. `src/audio` — sentezlenmiş SFX ve müzik.

Fizik: Rapier yerine özel ızgara fiziği kullanıldı — yıkılabilir arazide görsel = çarpışma birebir ve mobilde collider yeniden inşası maliyeti yok.

## Ses
- Müzik dosyaları: `public/audio/menu.mp3` (menü) ve `public/audio/match-ambient.mp3` (maç). Aynı adla yeni dosya koyarak değiştirilebilir; dosya yoksa oyun kendi sentez müziğine geçer.
- Hamle saati (`src/audio/clock.ts`): müzikten bağımsız, Web Audio ile sentezlenen mekanik duvar saati tik-takı. 30–15 sn saniyede 1, 15–10 sn daha belirgin + hafif gerilim, 10–5 sn saniyede 2 (sayaç turuncu), 5–1 sn saniyede 3 + kalp atışı (sayaç kırmızı, nabız), 0'da tek tok vuruş.
- Su yükselme aşamasında uzak siren, su sesi ve alçak gerilim tonu.
- Varsayılan seviyeler: müzik %15, saat %30, kalp %20, konuşma %85, efekt %100 (Ayarlar'dan ayrı ayrı).
- iPhone Safari: ses motoru ilk dokunuşta başlatılır; sekmeye dönünce bir sonraki dokunuşta yeniden açılır.
