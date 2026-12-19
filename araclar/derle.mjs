// kaynak/ klasöründeki okunur dosyalardan sitenin yayınlanan index.html dosyasını üretir.
// Çalıştırmak için: npm run derle
// Yalnızca kontrol etmek için (dosyaya yazmaz): node araclar/derle.mjs --kontrol
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { transform } from "esbuild";

const HEDEF = new URL("../index.html", import.meta.url);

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
  if (process.argv.includes("--kontrol")) {
    if (html !== (await readFile(HEDEF, "utf8"))) {
      console.error(
        "index.html kaynak/ ile uyuşmuyor: önce `npm run derle` çalıştır.",
      );
      process.exit(1);
    }
    console.log("index.html kaynak/ ile uyumlu.");
  } else {
    await writeFile(HEDEF, html);
    console.log(
      `index.html üretildi (${Math.round(Buffer.byteLength(html) / 1024)} KB)`,
    );
  }
}
