# Mizrapp: Claude için notlar

- Depo sahibi yazılımcı değil. Sonuçları sade Türkçe, teknik terim kullanmadan anlat.
- Uygulamanın kaynağı `kaynak/` klasöründe (`uygulama.js`, `stil.css`, `sayfa.html`). `index.html` bundan üretilir: **`index.html` dosyasını asla elle düzenleme**. Değişikliği `kaynak/` içinde yap, sonra `npm run derle`.
- Kod daha önce sıkıştırılmış dosyadan geri açıldığı için yerel değişken adları kısa (`t`, `e`, `a`). Dokunduğun yerde anlamlı adlar vermek serbest.
- Sürüm çıkarırken `kaynak/uygulama.js` içindeki sürüm numarası (`APP_VERSION`, "Sürüm 0.x" yazısı ve yedek dosyasındaki `v:` olmak üzere üç yerde geçer) ve `sw.js` içindeki `CACHE` birlikte artırılır.
- Değişiklikten sonra `npm test` çalıştır (Playwright duman testi, `testler/duman.spec.js`). Yeni bir bölüm menüye (`NAV`) eklenirse test onu kendiliğinden kapsar.
- Biçim için `npx prettier --write kaynak` kullanılır.
