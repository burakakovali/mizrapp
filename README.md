# Mizrapp

Ücretsiz ve reklamsız gitar eğitim uygulaması: akorlar, gamlar, armoni, klavye haritası, eşlik, tuner, looper, dinle ve efekt laboratuvarı. Canlı adres: [mizrapp.com](https://mizrapp.com).

Site GitHub Pages üzerinden bu deponun `main` dalından yayınlanır. Telefona uygulama olarak kurulabilir (PWA) ve çevrimdışı da çalışır.

## Klasörler

| Yer | Ne işe yarar |
| --- | --- |
| `kaynak/uygulama.js` | Uygulamanın bütün kodu, okunur halde. Değişiklikler burada yapılır. |
| `kaynak/stil.css` | Görünüm (renkler, yerleşim, temalar). |
| `kaynak/sayfa.html` | Sayfanın iskeleti. Kod ve stil derlemede buraya yerleştirilir. |
| `index.html` | Yayınlanan sıkıştırılmış dosya. **Elle değiştirilmez**, `kaynak/` klasöründen üretilir. |
| `gizlilik.html`, `kosullar.html` | Gizlilik politikası ve kullanım koşulları. |
| `claude.html` | "Claude için Mizrapp" sayfası: Claude'a yüklenen gitar öğretmeni becerisinin indirme sayfası ve kurulum adımları. |
| `kaynak/beceri/SKILL.md` | Claude becerisinin metni. Değişiklik burada yapılır. |
| `mizrapp-gitar-ogretmeni.zip` | Claude'a yüklenen beceri paketi. **Elle değiştirilmez**, `npm run derle` onu `kaynak/beceri/SKILL.md` dosyasından üretir. |
| `sw.js` | Çevrimdışı çalışmayı sağlayan dosya. Her sürümde içindeki `CACHE` adı güncellenir. |
| `manifest.webmanifest`, `icon*`, `.well-known/` | Telefona kurulum ve Android uygulaması bağlantısı. |
| `testler/` | Otomatik kontrol (duman testi). |
| `araclar/derle.mjs` | `kaynak/` klasöründen `index.html` dosyasını ve beceri paketini üreten araç. |

## Değişiklik yapmak

Bilgisayarda Node.js 22 kurulu olmalı. Bir kez:

```sh
npm install
npx playwright install chromium
```

Sonra her değişiklikte:

1. `kaynak/` içindeki dosyaları düzenle.
2. Yeni sürümse `kaynak/uygulama.js` içinde geçen sürüm numarasını (üç yerde) ve `sw.js` içindeki `CACHE` adını artır.
3. `npm run derle` ile `index.html` dosyasını ve beceri paketini üret.
4. `npm test` ile otomatik kontrolü çalıştır.
5. `kaynak/` ve `index.html` dosyalarını birlikte yükle.

## Otomatik kontrol

GitHub'a her yüklemede "Otomatik kontrol" çalışır (deponun **Actions** sekmesi). Siteyi sanal bir telefonda ve masaüstünde açar, menüdeki her bölüme tek tek girer ve şunlara bakar:

- Bölüm hatasız açılıyor ve boş görünmüyor mu?
- Menüden bölüme geçilebiliyor mu, görünüm (tema) değiştirilebiliyor mu?
- Gizlilik ve koşullar sayfaları açılıyor mu?
- `index.html` ve beceri paketi gerçekten `kaynak/` klasöründen mi üretilmiş?

Bir şey bozulursa kontrol kırmızı olur ve hangi bölümde sorun çıktığını yazar. Menüye yeni bir bölüm eklenince kontrol onu da kendiliğinden dener.

## Lisanslar

Yazı tipleri (Atkinson Hyperlegible, Bricolage Grotesque) SIL Open Font License ile kullanılır, bkz. `LICENSE-*.txt`.
