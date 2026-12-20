// Tek klasörlük küçük bir zip dosyası üretir (Claude'a yüklenen beceri paketi için).
// Tarih sabit tutulur; böylece aynı içerik her seferinde birebir aynı dosyayı verir.
import { deflateRawSync, crc32 } from "node:zlib";

const DOS_SAAT = 0; // 00:00
const DOS_TARIH = ((2026 - 1980) << 9) | (1 << 5) | 1; // 1 Ocak 2026

export function zipYap(dosyalar) {
  const yerel = [];
  const merkez = [];
  let konum = 0;
  for (const [ad, icerik] of dosyalar) {
    const adB = Buffer.from(ad, "utf8");
    const veri = Buffer.from(icerik, "utf8");
    const sikisik = deflateRawSync(veri, { level: 9 });
    const crc = crc32(veri);
    const bas = Buffer.alloc(30);
    bas.writeUInt32LE(0x04034b50, 0);
    bas.writeUInt16LE(20, 4);
    bas.writeUInt16LE(0x0800, 6); // adlar UTF-8
    bas.writeUInt16LE(8, 8); // deflate
    bas.writeUInt16LE(DOS_SAAT, 10);
    bas.writeUInt16LE(DOS_TARIH, 12);
    bas.writeUInt32LE(crc, 14);
    bas.writeUInt32LE(sikisik.length, 18);
    bas.writeUInt32LE(veri.length, 22);
    bas.writeUInt16LE(adB.length, 26);
    yerel.push(bas, adB, sikisik);
    const m = Buffer.alloc(46);
    m.writeUInt32LE(0x02014b50, 0);
    m.writeUInt16LE(20, 4);
    m.writeUInt16LE(20, 6);
    m.writeUInt16LE(0x0800, 8);
    m.writeUInt16LE(8, 10);
    m.writeUInt16LE(DOS_SAAT, 12);
    m.writeUInt16LE(DOS_TARIH, 14);
    m.writeUInt32LE(crc, 16);
    m.writeUInt32LE(sikisik.length, 20);
    m.writeUInt32LE(veri.length, 24);
    m.writeUInt16LE(adB.length, 28);
    m.writeUInt32LE(konum, 42);
    merkez.push(m, adB);
    konum += bas.length + adB.length + sikisik.length;
  }
  const merkezB = Buffer.concat(merkez);
  const son = Buffer.alloc(22);
  son.writeUInt32LE(0x06054b50, 0);
  son.writeUInt16LE(dosyalar.length, 8);
  son.writeUInt16LE(dosyalar.length, 10);
  son.writeUInt32LE(merkezB.length, 12);
  son.writeUInt32LE(konum, 16);
  return Buffer.concat([...yerel, merkezB, son]);
}
