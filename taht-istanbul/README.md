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
