// kaynak/ klasöründeki okunur dosyalardan sitenin yayınlanan index.html dosyasını
// ve Claude becerisi paketini (mizrapp-gitar-ogretmeni.zip) üretir.
// Çalıştırmak için: npm run derle
// Yalnızca kontrol etmek için (dosyaya yazmaz): node araclar/derle.mjs --kontrol
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { transform } from "esbuild";
import { zipYap } from "./zip.mjs";

const HEDEF = new URL("../index.html", import.meta.url);
const BECERI_HEDEF = new URL("../mizrapp-gitar-ogretmeni.zip", import.meta.url);

// Claude'a yüklenen beceri: zip içinde tek klasör, içinde SKILL.md.
export async function beceriPaketi() {
  const skill = await oku("beceri/SKILL.md");
  return zipYap([["mizrapp-gitar-ogretmeni/SKILL.md", skill]]);
}

const oku = (ad) =>
  readFile(new URL(`../kaynak/${ad}`, import.meta.url), "utf8");

export async function derle() {
  const [sayfa, stil, uygulama] = await Promise.all([
    oku("sayfa.html"),
    oku("stil.css"),
    oku("uygulama.js"),
  ]);

  const ortak = { minify: true, charset: "utf8", legalComments: "none" };
  const css = (await transform(stil, { ...ortak, loader: "css" })).code.trim();
  const js = (
    await transform(uygulama, { ...ortak, loader: "js" })
  ).code.trim();

  // Etiketler arasındaki satır sonlarını ve girintileri tek boşluğa indir.
  const html = sayfa
    .replace(/\s*\n\s*/g, " ")
    .replace(
      /<style>\s*\/\*STIL\*\/\s*<\/style>/,
      () => `<style>${css}</style>`,
    )
    .replace(
      /<script>\s*\/\*UYGULAMA\*\/\s*<\/script>/,
      () => `<script>${js}</script>`,
    )
    .trim();

  if (!html.includes(css) || !html.includes(js)) {
    throw new Error(
      "sayfa.html içinde /*STIL*/ ya da /*UYGULAMA*/ yer tutucusu bulunamadı",
    );
  }

  return html + "\n";
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const html = await derle();
  const zip = await beceriPaketi();
  if (process.argv.includes("--kontrol")) {
    const eskiZip = await readFile(BECERI_HEDEF).catch(() => Buffer.alloc(0));
    if (html !== (await readFile(HEDEF, "utf8")) || !zip.equals(eskiZip)) {
      console.error(
        "index.html ya da beceri paketi kaynak/ ile uyuşmuyor: önce `npm run derle` çalıştır.",
      );
      process.exit(1);
    }
    console.log("index.html ve beceri paketi kaynak/ ile uyumlu.");
  } else {
    await writeFile(HEDEF, html);
    await writeFile(BECERI_HEDEF, zip);
    console.log(
      `index.html üretildi (${Math.round(Buffer.byteLength(html) / 1024)} KB)`,
    );
  }
}
