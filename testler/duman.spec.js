// Duman testi: her bölümü açar, bir şey bozulmuş mu diye bakar.
// Bir bölüm hata verirse ya da boş görünürse test kırmızı olur ve hangi bölüm olduğunu söyler.
import { test, expect } from "@playwright/test";

// Sayfadaki JavaScript hatalarını topla.
function hatalariTopla(page) {
  const hatalar = [];
  page.on("pageerror", (e) => hatalar.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error" && !m.text().startsWith("Failed to load resource"))
      hatalar.push(m.text());
  });
  return hatalar;
}

// Uygulamanın menüsündeki bütün bölümler: [kimlik, ad, grup].
async function bolumler(page) {
  return page.evaluate(() =>
    NAV.flatMap((g) => g.items.map(([id, ad]) => [id, ad, g.n])),
  );
}

// Telefonda menü bir düğmeyle açılır, masaüstünde yanda hep açıktır.
async function menuyuAc(page) {
  const dugme = page.locator(".menubtn");
  if (await dugme.isVisible()) await dugme.click();
  await expect(page.locator("#drawer .dgbtn").first()).toBeVisible();
}

test("ana sayfa hatasız açılıyor", async ({ page }) => {
  const hatalar = hatalariTopla(page);
  await page.goto("/");
  await expect(page.locator(".navbar")).toBeVisible();
  await expect(page.locator("#app")).toContainText("mizrapp");
  await expect(page.locator(".katki")).toContainText("Katkıda bulunanlar");
  expect(hatalar).toEqual([]);
});

test("her bölüm hatasız açılıyor ve içerik gösteriyor", async ({ page }) => {
  const hatalar = hatalariTopla(page);
  await page.goto("/");
  const liste = await bolumler(page);
  expect(liste.length).toBeGreaterThan(20);

  for (const [id, ad, grup] of liste) {
    await test.step(`${grup} › ${ad}`, async () => {
      const once = hatalar.length;
      await page.evaluate((id) => goTab(id, true), id);
      await page.waitForTimeout(150);
      const yazi = await page.locator("#app").innerText();
      expect
        .soft(yazi.length, `"${ad}" bölümü boş görünüyor`)
        .toBeGreaterThan(200);
      expect
        .soft(hatalar.slice(once), `"${ad}" bölümünde hata çıktı`)
        .toEqual([]);
    });
  }
});

test("teori derslerinde Çalış tabı oluşuyor ve Riff çalışmasında açılıyor", async ({
  page,
}) => {
  const hatalar = hatalariTopla(page);
  await page.goto("/");
  const dersler = await page.evaluate(() =>
    NAV.find((g) => g.g === "teori").items.map(([id, ad]) => [id, ad]),
  );
  for (const [id, ad] of dersler) {
    await test.step(ad, async () => {
      await page.evaluate((id) => goTab(id, true), id);
      const kart = page.locator("#drsCard");
      await expect.soft(kart, `"${ad}" dersinde Çalış kartı yok`).toBeVisible();
      await expect.soft(kart.locator(".rfn").first()).toBeVisible();
    });
  }
  await page.evaluate(() => goTab("gam", true));
  await page.locator('[data-drs="go"]').click();
  await expect(page.locator(".navcur small")).toContainText("Riff");
  await expect(page.locator('select[data-rf="id"]')).toContainText("kutu");
  expect(hatalar).toEqual([]);
});

test("menüden bir bölüme geçilebiliyor", async ({ page }) => {
  const hatalar = hatalariTopla(page);
  await page.goto("/");
  await menuyuAc(page);
  const menu = page.locator("#drawer");
  await menu.locator(".dgbtn").first().click();
  const dugme = menu.locator("button[data-go]:visible").nth(1);
  const ad = (await dugme.innerText()).trim();
  await dugme.click();
  await expect(page.locator(".navcur small")).toContainText(ad);
  expect(hatalar).toEqual([]);
});

test("görünüm (tema) değiştirilebiliyor", async ({ page }) => {
  const hatalar = hatalariTopla(page);
  await page.goto("/");
  for (let i = 0; i < 4; i++) {
    const tema = page.locator("[data-theme-next]:visible");
    if ((await tema.count()) === 0) await menuyuAc(page);
    await tema.first().click();
    await page.waitForTimeout(100);
  }
  expect(hatalar).toEqual([]);
});

for (const [dosya, baslik] of [
  ["gizlilik.html", "Gizlilik"],
  ["kosullar.html", "Kullanım"],
  ["claude.html", "Claude"],
]) {
  test(`${dosya} açılıyor`, async ({ page }) => {
    const hatalar = hatalariTopla(page);
    await page.goto("/" + dosya);
    await expect(page.locator("h1").first()).toContainText(baslik);
    expect(hatalar).toEqual([]);
  });
}

test("yayınlanan dosya kaynak dosyalarla güncel", async () => {
  // index.html elle değiştirilip kaynak/ unutulursa (ya da tersi) bunu yakalar.
  const { readFile } = await import("node:fs/promises");
  const { derle } = await import("../araclar/derle.mjs");
  const uretilen = await derle();
  const yayinlanan = await readFile("index.html", "utf8");
  expect(
    uretilen === yayinlanan,
    "index.html kaynak/ ile uyuşmuyor: önce `npm run derle` çalıştır",
  ).toBe(true);
});

test("Claude beceri paketi kaynak dosyayla güncel", async () => {
  const { readFile } = await import("node:fs/promises");
  const { beceriPaketi } = await import("../araclar/derle.mjs");
  const uretilen = await beceriPaketi();
  const yayinlanan = await readFile("mizrapp-gitar-ogretmeni.zip");
  expect(
    uretilen.equals(yayinlanan),
    "beceri paketi kaynak/beceri/SKILL.md ile uyuşmuyor: önce `npm run derle` çalıştır",
  ).toBe(true);
});
