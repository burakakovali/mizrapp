const LETTERS = ["C", "D", "E", "F", "G", "A", "B"],
  LETTER_PC = [0, 2, 4, 5, 7, 9, 11],
  SOLF = ["Do", "Re", "Mi", "Fa", "Sol", "La", "Si"],
  SIMPLE = ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"],
  ROOTS = [
    { l: 0, a: 0 },
    { l: 1, a: -1 },
    { l: 1, a: 0 },
    { l: 2, a: -1 },
    { l: 2, a: 0 },
    { l: 3, a: 0 },
    { l: 3, a: 1 },
    { l: 4, a: 0 },
    { l: 5, a: -1 },
    { l: 5, a: 0 },
    { l: 6, a: -1 },
    { l: 6, a: 0 },
  ],
  ENH_ALT = {
    1: { l: 0, a: 1 },
    3: { l: 1, a: 1 },
    6: { l: 4, a: -1 },
    8: { l: 4, a: 1 },
    10: { l: 5, a: 1 },
  };
function rootPref(t) {
  const e = ROOTS[(t = ((t % 12) + 12) % 12)],
    a = ENH_ALT[t],
    n = st.rsp && st.rsp[t];
  return a && n === a.a ? { l: a.l, a: a.a } : { l: e.l, a: e.a };
}
function rootBtnNote(t) {
  return pcOf(st.root) === t ? st.root : rootPref(t);
}
function rootFlip(t) {
  const e = ENH_ALT[t];
  if (!e) return null;
  const a = ROOTS[t],
    n = rootBtnNote(t),
    i = n.l === a.l && n.a === a.a ? { l: e.l, a: e.a } : { l: a.l, a: a.a };
  return ((st.rsp = st.rsp || {}), (st.rsp[t] = i.a), i);
}
function rootPick(t) {
  if (((t = +t), pcOf(st.root) === t)) {
    const e = rootFlip(t);
    return (
      e &&
        ((st.root = e), toast(nn(e) + " olarak yazılıyor (" + solf(e) + ")")),
      !1
    );
  }
  return ((st.root = rootPref(t)), !0);
}
function rootBtn(t, e, a) {
  const n = rootBtnNote(t),
    i = ENH_ALT[t];
  return `<button ${e}="${t}" aria-pressed="${a}"${i ? ` title="${a ? "Tekrar dokun: " + nn(rootFlip0(t)) : "Siyah tuş: seçiliyken tekrar dokununca " + nn(rootFlip0(t)) + " olur"}"` : ""}><b>${nn(n)}</b><small>${solf(n).replace(" diyez", "♯").replace(" bemol", "♭")}</small>${i && a ? '<i class="enhx" aria-hidden="true">⇄</i>' : ""}</button>`;
}
function rootFlip0(t) {
  const e = ENH_ALT[t],
    a = ROOTS[t],
    n = rootBtnNote(t);
  return n.l === a.l && n.a === a.a ? e : a;
}
const TUNINGS = [
  { id: "std", n: "Standart", m: [40, 45, 50, 55, 59, 64] },
  {
    id: "eb",
    n: "E♭ standart",
    m: [39, 44, 49, 54, 58, 63],
    d: "Her tel yarım ses pes. Hendrix, Stevie Ray Vaughan, Van Halen.",
  },
  {
    id: "dstd",
    n: "D standart",
    m: [38, 43, 48, 53, 57, 62],
    d: "Her tel bir ses pes. Ağır rock ve grunge.",
  },
  {
    id: "dropd",
    n: "Drop D",
    m: [38, 45, 50, 55, 59, 64],
    d: "Sadece 6. tel bir ses pes. Tek parmakla power chord, rock ve metal riffleri.",
  },
  {
    id: "dropc",
    n: "Drop C",
    m: [36, 43, 48, 53, 57, 62],
    d: "D standardın 6. teli bir ses daha pes. Modern metal.",
  },
  {
    id: "dadgad",
    n: "DADGAD",
    m: [38, 45, 50, 55, 57, 62],
    d: 'Kelt ve akustik fingerstyle; Jimmy Page "Kashmir".',
  },
  {
    id: "openg",
    n: "Open G",
    m: [38, 43, 50, 55, 59, 62],
    d: "Açık teller G majör çalar. Keith Richards, slide gitar.",
  },
  {
    id: "opend",
    n: "Open D",
    m: [38, 45, 50, 54, 57, 62],
    d: "Açık teller D majör çalar. Slide ve folk.",
  },
  {
    id: "opene",
    n: "Open E",
    m: [40, 47, 52, 56, 59, 64],
    d: "Açık teller E majör çalar. Slide blues.",
  },
];
let BASE = TUNINGS[0].m.slice(),
  TUNING = BASE.slice(),
  STR = ["E", "A", "D", "G", "B", "e"];
function uniformTuning() {
  const t = [5, 5, 5, 4, 5];
  return BASE.every((e, a) => 0 === a || e - BASE[a - 1] === t[a - 1]);
}
function applyTuning() {
  const t = TUNINGS.find((t) => t.id === st.tun) || TUNINGS[0];
  ((BASE = t.m.slice()),
    (TUNING = BASE.map((t) => t + st.capo)),
    (STR = BASE.map((t, e) => {
      const a = SIMPLE[t % 12];
      return 5 === e ? a.toLowerCase() : a;
    })),
    void 0 !== tu && tu.done && tu.done.clear(),
    void 0 !== vCache && Object.keys(vCache).forEach((t) => delete vCache[t]));
  try {
    localStorage.setItem(
      "tuning",
      JSON.stringify({ tun: st.tun, capo: st.capo }),
    );
  } catch (t) {}
}
const APP_VERSION = "0.21.2",
  THEMES = [
    ["auto", "Otomatik"],
    ["light", "Açık"],
    ["dark", "Koyu"],
    ["sepia", "Sepya"],
  ],
  THEME_HINT = {
    auto: "Otomatik (telefon ayarına göre)",
    light: "Açık",
    dark: "Koyu",
    sepia: "Sepya",
  },
  THEME_ICON = {
    auto: '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="9" cy="9" r="6.5" stroke="currentColor" stroke-width="1.7" fill="none"/><path d="M9 2.5a6.5 6.5 0 0 1 0 13z" fill="currentColor"/><text x="15" y="19" text-anchor="middle" font-size="10" font-weight="800" font-family="system-ui,sans-serif" fill="currentColor" stroke="var(--surface)" stroke-width="3" paint-order="stroke">A</text></svg>',
    light:
      '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="3.6" fill="currentColor"/><path d="M10 1.8v2.4M10 15.8v2.4M1.8 10h2.4M15.8 10h2.4M4.2 4.2l1.7 1.7M14.1 14.1l1.7 1.7M4.2 15.8l1.7-1.7M14.1 5.9l1.7-1.7" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
    dark: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M16.5 12.6A7 7 0 0 1 7.4 3.5a7 7 0 1 0 9.1 9.1z" fill="currentColor"/></svg>',
    sepia:
      '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4.5 2.5h11v10.5l-4.5 4.5H4.5z" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linejoin="round"/><path d="M15.5 13h-3.2a1.3 1.3 0 0 0-1.3 1.3v3.2" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linejoin="round"/><path d="M7 6.5h6M7 9.5h6M7 12.5h3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
  };
let toastT = 0;
function toast(t) {
  let e = document.getElementById("toast");
  (e ||
    ((e = document.createElement("div")),
    (e.id = "toast"),
    (e.className = "toast"),
    e.setAttribute("role", "status"),
    e.setAttribute("aria-live", "polite"),
    document.body.appendChild(e)),
    (e.textContent = t),
    e.classList.add("on"),
    clearTimeout(toastT),
    (toastT = setTimeout(() => e.classList.remove("on"), 1800)));
}
function aboutShow() {
  let t = document.getElementById("aboutBg");
  (t ||
    ((t = document.createElement("div")),
    (t.id = "aboutBg"),
    (t.className = "rem-bg"),
    (t.innerHTML =
      '<div class="rem about" role="dialog" aria-modal="true" aria-labelledby="aboutT" id="about"></div>'),
    document.body.appendChild(t),
    t.addEventListener("click", (e) => {
      (e.target === t || e.target.closest("[data-aclose]")) && aboutHide();
    })),
    (document.getElementById("about").innerHTML =
      `<div class="ahead">${LOGO_SVG}<h2 id="aboutT">Mizrapp</h2><p class="ver">Sürüm 0.21.2</p></div>\n  <p>Gitar için hepsi bir arada, ücretsiz çalışma aracı: akorlar, tuner, sap ve teori, günlük pratik, riff, looper, efektler ve gitar bakımı.</p>\n  <p><b>Geliştiren:</b> Burak Akovalı<br>© 2026 Burak Akovalı. Tüm hakları saklıdır.</p>\n  <p>Ücretsiz ve reklamsızdır. Kişisel veri toplamaz; ayarların yalnızca bu cihazda saklanır. Kaç kişinin kullandığını görmek için çerez kullanmayan, kişiyi tanımayan bir ziyaret sayacı kullanılır. Mikrofon sadece tuner, looper, Dinle ya da efekt laboratuvarındaki canlı giriş açıkken, cihaz içinde kullanılır. Looper'daki döngü yalnızca bellekte tutulur; dosyaya kaydedilmez. Dinle ve Backing track bölümlerinde seçtiğin ses ve MIDI dosyaları da cihazında işlenir. Hiçbir ses ya da dosya hiçbir yere gönderilmez.</p>\n  <p><b>İletişim:</b> <a href="mailto:mizrapp.destek@gmail.com">mizrapp.destek@gmail.com</a></p>\n  <p><a href="kosullar.html" target="_blank" rel="noopener">Kullanım koşulları</a> · <a href="gizlilik.html" target="_blank" rel="noopener">Gizlilik politikası</a> · <a href="claude.html" target="_blank" rel="noopener">Claude için Mizrapp</a></p>\n  <p class="lic">Yazı tipleri: Bricolage Grotesque ve Atkinson Hyperlegible, SIL Open Font License (OFL) ile lisanslıdır. Nota simgeleri Bravura yazı tipinden alınmıştır (© Steinberg Media Technologies GmbH, OFL; VexFlow, MIT Lisansı). Ekranı açık tutma yedeği NoSleep.js (© Rich Tibbett, MIT Lisansı) medyasını kullanır.</p>\n  <button class="aclose" data-aclose="1">Kapat</button>`),
    t.classList.add("on"));
  const e = t.querySelector(".aclose");
  e && e.focus();
}
function aboutHide() {
  const t = document.getElementById("aboutBg");
  t && t.classList.remove("on");
}
function applyTheme() {
  const t = document.documentElement;
  "auto" === st.theme
    ? t.removeAttribute("data-theme")
    : t.setAttribute("data-theme", st.theme);
  try {
    localStorage.setItem("theme", st.theme);
  } catch (t) {}
}
function loadTuning() {
  try {
    const t = JSON.parse(localStorage.getItem("tuning") || "{}");
    return { tun: t.tun || "std", capo: t.capo || 0 };
  } catch (t) {
    return { tun: "std", capo: 0 };
  }
}
const BOXC = ["#D39A22", "#2E8C8F", "#4E6FA8", "#A3517E", "#6E8A2E"];
function acc(t) {
  return 0 === t
    ? ""
    : 1 === t
      ? "♯"
      : 2 === t
        ? "𝄪"
        : -1 === t
          ? "♭"
          : -2 === t
            ? "♭♭"
            : "";
}
function nn(t) {
  return LETTERS[t.l] + acc(t.a);
}
function pcOf(t) {
  return (((LETTER_PC[t.l] + t.a) % 12) + 12) % 12;
}
function solf(t) {
  return (
    SOLF[t.l] +
    (1 === t.a
      ? " diyez"
      : -1 === t.a
        ? " bemol"
        : 2 === t.a
          ? " çift diyez"
          : -2 === t.a
            ? " çift bemol"
            : "")
  );
}
function spell(t, e, a) {
  const n = (t.l + e - 1) % 7;
  let i = ((pcOf(t) + a) % 12) - LETTER_PC[n];
  return ((i = ((((i + 6) % 12) + 12) % 12) - 6), { l: n, a: i });
}
const I = {
    R: { d: 1, s: 0, lab: "1", name: "kök", cat: "root" },
    b3: { d: 3, s: 3, lab: "♭3", name: "küçük üçlü", cat: "third" },
    M3: { d: 3, s: 4, lab: "3", name: "büyük üçlü", cat: "third" },
    P5: { d: 5, s: 7, lab: "5", name: "tam beşli", cat: "fifth" },
    b5: { d: 5, s: 6, lab: "♭5", name: "eksik beşli", cat: "fifth" },
    s5: { d: 5, s: 8, lab: "♯5", name: "artık beşli", cat: "fifth" },
    b2: { d: 2, s: 1, lab: "♭2", name: "küçük ikili", cat: "ext" },
    M2: { d: 2, s: 2, lab: "2", name: "büyük ikili", cat: "ext" },
    P4: { d: 4, s: 5, lab: "4", name: "tam dörtlü", cat: "ext" },
    M6: { d: 6, s: 9, lab: "6", name: "büyük altılı", cat: "ext" },
    b7: { d: 7, s: 10, lab: "♭7", name: "küçük yedili", cat: "seventh" },
    M7: { d: 7, s: 11, lab: "7", name: "büyük yedili", cat: "seventh" },
    d7: { d: 7, s: 9, lab: "𝄫7", name: "eksik yedili", cat: "seventh" },
    M9: { d: 9, s: 14, lab: "9", name: "büyük dokuzlu", cat: "ext" },
    s9: { d: 9, s: 15, lab: "♯9", name: "artık dokuzlu", cat: "ext" },
    P11: { d: 11, s: 17, lab: "11", name: "tam onbirli", cat: "ext" },
    b6: { d: 6, s: 8, lab: "♭6", name: "küçük altılı", cat: "ext" },
  },
  TYPES = [
    {
      id: "maj",
      sym: "",
      chip: "Majör",
      tr: "majör",
      iv: ["R", "M3", "P5"],
      caged: "maj",
    },
    {
      id: "m",
      sym: "m",
      chip: "m",
      tr: "minör",
      iv: ["R", "b3", "P5"],
      caged: "m",
    },
    {
      id: "7",
      sym: "7",
      chip: "7",
      tr: "dominant yedili",
      iv: ["R", "M3", "P5", "b7"],
      caged: "7",
    },
    {
      id: "maj7",
      sym: "maj7",
      chip: "maj7",
      tr: "majör yedili",
      iv: ["R", "M3", "P5", "M7"],
    },
    {
      id: "m7",
      sym: "m7",
      chip: "m7",
      tr: "minör yedili",
      iv: ["R", "b3", "P5", "b7"],
    },
    {
      id: "sus2",
      sym: "sus2",
      chip: "sus2",
      tr: "asılı ikili",
      iv: ["R", "M2", "P5"],
    },
    {
      id: "sus4",
      sym: "sus4",
      chip: "sus4",
      tr: "asılı dörtlü",
      iv: ["R", "P4", "P5"],
    },
    {
      id: "7sus4",
      sym: "7sus4",
      chip: "7sus4",
      tr: "yedili asılı dörtlü",
      iv: ["R", "P4", "P5", "b7"],
    },
    {
      id: "6",
      sym: "6",
      chip: "6",
      tr: "majör altılı",
      iv: ["R", "M3", "P5", "M6"],
    },
    {
      id: "m6",
      sym: "m6",
      chip: "m6",
      tr: "minör altılı",
      iv: ["R", "b3", "P5", "M6"],
    },
    {
      id: "add9",
      sym: "add9",
      chip: "add9",
      tr: "eklemeli dokuzlu",
      iv: ["R", "M3", "P5", "M9"],
    },
    {
      id: "9",
      sym: "9",
      chip: "9",
      tr: "dominant dokuzlu",
      iv: ["R", "M3", "P5", "b7", "M9"],
    },
    { id: "dim", sym: "dim", chip: "dim", tr: "eksik", iv: ["R", "b3", "b5"] },
    {
      id: "m7b5",
      sym: "m7♭5",
      chip: "m7♭5",
      tr: "yarım eksik",
      iv: ["R", "b3", "b5", "b7"],
    },
    {
      id: "dim7",
      sym: "dim7",
      chip: "dim7",
      tr: "eksik yedili",
      iv: ["R", "b3", "b5", "d7"],
    },
    { id: "aug", sym: "aug", chip: "aug", tr: "artık", iv: ["R", "M3", "s5"] },
    {
      id: "5",
      sym: "5",
      chip: "5 (power)",
      tr: "power chord (beşli)",
      iv: ["R", "P5"],
      minPlay: 2,
      maxPlay: 3,
    },
    {
      id: "7s9",
      sym: "7♯9",
      chip: "7♯9",
      tr: "yedili artık dokuzlu",
      iv: ["R", "M3", "P5", "b7", "s9"],
    },
    {
      id: "mmaj9",
      sym: "m(maj9)",
      chip: "m(maj9)",
      tr: "minör majör dokuzlu",
      iv: ["R", "b3", "P5", "M7", "M9"],
    },
    {
      id: "add2",
      sym: "add2",
      chip: "add2",
      tr: "eklemeli ikili",
      iv: ["R", "M2", "M3", "P5"],
    },
    {
      id: "m11",
      sym: "m11",
      chip: "m11",
      tr: "minör onbirli",
      iv: ["R", "b3", "P5", "b7", "P11"],
    },
  ],
  FAMOUS = [
    {
      n: "Hendrix akoru",
      root: { l: 2, a: 0 },
      type: "7s9",
      fr: [-1, 7, 6, 7, 8, -1],
      who: 'Jimi Hendrix, "Purple Haze" (1967)',
      d: "Büyük üçlü (G♯) ile ♯9 aynı anda çalar. ♯9 kâğıtta F𝄪 yazılır ama kulağa minör üçlü (G) gibi gelir; majör ile minörün çatışması bu akora o kirli, blues gerilimini verir.",
    },
    {
      n: "James Bond akoru",
      root: { l: 2, a: 0 },
      type: "mmaj9",
      fr: [0, 2, 1, 0, 0, 2],
      who: "James Bond teması, film müziklerinin kapanışı",
      d: "Minör akorun üstüne büyük yedili (D♯) ve dokuzlu (F♯) eklenir. Minör üçlü ile büyük yedilinin yan yana durması gizemli, gerilimli bir renk verir.",
    },
    {
      n: "So What akoru",
      root: { l: 2, a: 0 },
      type: "m11",
      fr: [0, 0, 0, 0, 0, -1],
      who: 'Miles Davis, "So What" (Kind of Blue, 1959)',
      d: "Alttan üç tam dörtlü ve en üstte bir büyük üçlü: E A D G B. Bu sesler gitarın ilk beş açık teliyle aynı, yani akor kendiliğinden elinin altında.",
    },
    {
      n: "Tristan akoru",
      root: { l: 3, a: 0 },
      type: "m7b5",
      fr: [-1, -1, 3, 4, 4, 4],
      who: "Richard Wagner, Tristan und Isolde (1865)",
      d: "Wagner bunu F B D♯ G♯ olarak yazmıştır; sesler F yarım eksik akoruyla (Fm7♭5) aynıdır. Çözülmeyi sürekli erteleyen bu akor, Batı armonisinin dönüm noktalarından sayılır.",
    },
    {
      n: "Mu akoru",
      root: { l: 4, a: 0 },
      type: "add2",
      fr: [3, -1, 0, 2, 0, 3],
      who: "Steely Dan",
      d: "Majör akora ikinci derece eklenir ve bu ses büyük üçlüye yapışık durur (burada A ile B). Steely Dan şarkılarının yumuşak, caz kokulu imzasıdır.",
    },
    {
      n: "Power chord",
      root: { l: 2, a: 0 },
      type: "5",
      fr: [0, 2, 2, -1, -1, -1],
      who: "Rock ve metalin temeli",
      d: "Sadece kök ve beşli var, üçlü yok; bu yüzden ne majör ne minör. Distorsiyonla çok temiz duyulur ve tek şekil kaydırılarak her yerde çalınır.",
    },
    {
      n: "Hard Day's Night akoru",
      root: { l: 4, a: 0 },
      type: "7sus4",
      fr: [3, -1, 3, 0, 1, 3],
      who: 'The Beatles, "A Hard Day\'s Night" (1964)',
      d: "Şarkının açılış akoru yıllardır tartışılır, çünkü kayıtta birden fazla enstrüman birlikte çalar. Burada gitarcıların sık kullandığı G7sus4 yaklaşımı var; kesin çözüm değildir.",
    },
  ],
  SCALES = {
    minp: {
      name: "minör pentatonik",
      chip: "Minör penta",
      iv: ["R", "b3", "P4", "P5", "b7"],
      rel: ["majp", 3, 3],
      info: "Rock ve blues solosunun temeli. Beş ses, yarım ses yok; hangi notaya basarsan bas kötü duyulmaz.",
    },
    majp: {
      name: "majör pentatonik",
      chip: "Majör penta",
      iv: ["R", "M2", "M3", "P5", "M6"],
      rel: ["minp", 6, 9],
      info: "Country, pop ve neşeli rock soloları. Minör pentatonikle aynı kutuları kullanır, kök farklıdır.",
    },
    blues: {
      name: "blues gamı",
      chip: "Blues",
      iv: ["R", "b3", "P4", "b5", "P5", "b7"],
      pent: "minp",
      info: 'Minör pentatoniğe ♭5 eklenir. Bu "blue note" geçiş sesidir: üzerinde durma, kaydırarak geç.',
    },
    major: {
      name: "majör gam",
      chip: "Majör",
      iv: ["R", "M2", "M3", "P4", "P5", "M6", "M7"],
      pent: "majp",
      rel: ["minor", 6, 9],
      info: "Majör pentatoniğe 4 ve 7 eklenmiş hali. Pozisyonlar majör pentatonik kutularının üzerine iki ses eklenerek kurulur.",
    },
    minor: {
      name: "doğal minör (eolyen)",
      chip: "Doğal minör",
      iv: ["R", "M2", "b3", "P4", "P5", "b6", "b7"],
      pent: "minp",
      rel: ["major", 3, 3],
      info: "Minör pentatoniğe 2 ve ♭6 eklenir. Hüzünlü, klasik minör renk; rock ve metal baladlarında yaygın.",
    },
    harm: {
      name: "armonik minör",
      chip: "Armonik minör",
      iv: ["R", "M2", "b3", "P4", "P5", "b6", "M7"],
      pent: "minp",
      info: "Doğal minörün 7. derecesi yarım ses yükselir. ♭6 ile 7 arasında bir buçuk ses (1½) aralık oluşur; bu ona Doğu ve flamenko rengini verir. Minör tonda V akorunu majör (E7 gibi) yapan gamdır; neoklasik metalde çok kullanılır.",
    },
    dorian: {
      name: "dorian",
      chip: "Dorian",
      iv: ["R", "M2", "b3", "P4", "P5", "M6", "b7"],
      pent: "minp",
      info: "Doğal minörden tek farkı büyük altılı (6). Daha aydınlık bir minör: Santana, funk, caz-rock. m7 ve i–IV ilerlemelerinde parlar.",
    },
    mixo: {
      name: "mixolydian",
      chip: "Mixolydian",
      iv: ["R", "M2", "M3", "P4", "P5", "M6", "b7"],
      pent: "majp",
      info: "Majör gamdan tek farkı küçük yedili (♭7). Dominant 7 akorlarının ve I–♭VII–IV rock ilerlemelerinin gamı.",
    },
    hicaz: {
      tr: 1,
      name: "Hicaz dizisi",
      chip: "Hicaz",
      iv: ["R", "b2", "M3", "P4", "P5", "M6", "b7"],
      pent: "minp",
      koma: "♭2 ve 6. ses gerçek makamda biraz farklı perdededir.",
      info: "Türk müziğinin en tanınan rengi. Kökten sonra yarım ses, ardından bir buçuk ses gelir (1 → ♭2 → 3); bu aralık ona Doğu sesini verir. Hicaz dörtlüsünün üstüne Rast beşlisi oturur; inerken 6. ses çoğu zaman küçülür, o hali Hümayun olarak ayrıca var. Eşlikte kök akor ile yarım ses yukarısındaki majör akor (A ve B♭ gibi) gidip gelir.",
    },
    humayun: {
      tr: 1,
      name: "Hümayun dizisi",
      chip: "Hümayun (Hicaz ♭6)",
      iv: ["R", "b2", "M3", "P4", "P5", "b6", "b7"],
      pent: "minp",
      koma: "♭2 ve ♭6 gerçek makamda biraz farklı perdededir.",
      info: 'Hicaz dörtlüsünün üstüne Buselik beşlisi gelir; 6. ses küçüktür. Gitarcıların çoğunun "Hicaz" diye çaldığı, Batıda frigyen dominant denen dizi budur. Oyun havalarında ve roman havalarında çok duyulur.',
    },
    kurdi: {
      tr: 1,
      name: "Kürdi dizisi",
      chip: "Kürdi",
      iv: ["R", "b2", "b3", "P4", "P5", "b6", "b7"],
      pent: "minp",
      info: "Kürdi dörtlüsü ile Buselik beşlisinden oluşur; Batıdaki frigyen modla aynı seslerdir ve gitarın perdelerine neredeyse tam oturur. Kökün hemen üstündeki yarım ses (♭2) ona hüzünlü, Akdeniz rengi verir.",
    },
    ussak: {
      tr: 1,
      name: "Uşşak dizisi",
      chip: "Uşşak",
      iv: ["R", "M2", "b3", "P4", "P5", "b6", "b7"],
      pent: "minp",
      koma: "2. ses (segâh) gerçek makamda yarım ses ile tam ses arasındadır; gitarda en yakın hali tam sestir.",
      info: "Türkülerin ve şarkıların en çok kullandığı makamlardan. Gitarda doğal minöre çok yakın çalınır; asıl farkı 2. sesin biraz pes olmasıdır. Ezgiler çoğu zaman 4. sese yaslanır ve köke inerek biter.",
    },
    huseyni: {
      tr: 1,
      name: "Hüseyni dizisi",
      chip: "Hüseyni",
      iv: ["R", "M2", "b3", "P4", "P5", "M6", "b7"],
      pent: "minp",
      koma: "2. ses (segâh) ve 6. ses (eviç) gerçek makamda biraz pestir.",
      info: "Uşşak'ın daha aydınlık kardeşi: 6. ses büyüktür. Gitarda dorian moduna en yakın çalınır. Pek çok halk türküsü bu dizide gezinir; ezgiler 5. seste uzun durur.",
    },
    karcigar: {
      tr: 1,
      name: "Karcığar dizisi",
      chip: "Karcığar",
      iv: ["R", "M2", "b3", "P4", "b5", "M6", "b7"],
      pent: "minp",
      koma: "2. ses gerçek makamda biraz pestir.",
      info: "Uşşak dörtlüsünün üstüne Hicaz beşlisi gelir: 4. sesten sonra yarım ses, ardından bir buçuk ses (4 → ♭5 → 6). Hüzünlü ama hareketli bir renk; türkülerde ve oyun havalarında sık duyulur.",
    },
    nihavent: {
      tr: 1,
      name: "Nihavent dizisi",
      chip: "Nihavent",
      iv: ["R", "M2", "b3", "P4", "P5", "b6", "b7"],
      pent: "minp",
      info: "Batıdaki doğal minörle aynı seslerdir ve gitara tam oturur. Türk sanat ve hafif müziğinde çok sevilir. Ezgi köke çıkarken 7. ses çoğu zaman yarım ses yükselir; o zaman armonik minöre döner.",
    },
    rast: {
      tr: 1,
      name: "Rast dizisi",
      chip: "Rast",
      iv: ["R", "M2", "M3", "P4", "P5", "M6", "M7"],
      pent: "majp",
      koma: "3. ve 7. ses gerçek makamda biraz pestir.",
      info: "Türk müziğinin temel makamı. Gitarda majör gama en yakın çalınır; farkı 3. ve 7. seslerin biraz pes olmasıdır. İnerken 7. ses çoğu zaman küçülür (♭7).",
    },
  },
  CAGED = {
    maj: [
      { n: "C", ref: 1, o: [null, 0, -1, -3, -2, -3] },
      { n: "A", ref: 1, o: [null, 0, 2, 2, 2, 0] },
      { n: "G", ref: 0, o: [0, -1, -3, -3, -3, 0] },
      { n: "E", ref: 0, o: [0, 2, 2, 1, 0, 0] },
      { n: "D", ref: 2, o: [null, null, 0, 2, 3, 2] },
    ],
    m: [
      { n: "Am", ref: 1, o: [null, 0, 2, 2, 1, 0] },
      { n: "Em", ref: 0, o: [0, 2, 2, 0, 0, 0] },
      { n: "Dm", ref: 2, o: [null, null, 0, 2, 3, 1] },
    ],
    7: [
      { n: "C7", ref: 1, o: [null, 0, -1, 0, -2, -3] },
      { n: "A7", ref: 1, o: [null, 0, 2, 0, 2, 0] },
      { n: "G7", ref: 0, o: [0, -1, -3, -3, -3, -2] },
      { n: "E7", ref: 0, o: [0, 2, 0, 1, 0, 0] },
      { n: "D7", ref: 2, o: [null, null, 0, 2, 1, 2] },
    ],
  },
  MAJ = [
    { l: 0, a: 0 },
    { l: 4, a: 0 },
    { l: 1, a: 0 },
    { l: 5, a: 0 },
    { l: 2, a: 0 },
    { l: 6, a: 0 },
    { l: 3, a: 1 },
    { l: 1, a: -1 },
    { l: 5, a: -1 },
    { l: 2, a: -1 },
    { l: 6, a: -1 },
    { l: 3, a: 0 },
  ],
  MIN = [
    { l: 5, a: 0 },
    { l: 2, a: 0 },
    { l: 6, a: 0 },
    { l: 3, a: 1 },
    { l: 0, a: 1 },
    { l: 4, a: 1 },
    { l: 1, a: 1 },
    { l: 6, a: -1 },
    { l: 3, a: 0 },
    { l: 0, a: 0 },
    { l: 4, a: 0 },
    { l: 1, a: 0 },
  ],
  SIG = [
    "işaretsiz",
    "1 diyez",
    "2 diyez",
    "3 diyez",
    "4 diyez",
    "5 diyez",
    "6 diyez",
    "5 bemol",
    "4 bemol",
    "3 bemol",
    "2 bemol",
    "1 bemol",
  ],
  DIA_MAJ = {
    s: [0, 2, 4, 5, 7, 9, 11],
    t: ["maj", "m", "m", "maj", "maj", "m", "dim"],
    r: ["I", "ii", "iii", "IV", "V", "vi", "vii°"],
  },
  DIA_MIN = {
    s: [0, 2, 3, 5, 7, 8, 10],
    t: ["m", "dim", "maj", "m", "m", "maj", "maj"],
    r: ["i", "ii°", "III", "iv", "v", "VI", "VII"],
  };
let st = {
  root: { l: 2, a: 0 },
  type: "maj",
  vi: 0,
  mode: "finger",
  tab: "voicing",
  rs: "all",
  scale: "minp",
  box: "all",
  key: { l: 2, a: 0, minor: !1 },
  bpm: 90,
  sig: "4/4",
  sub: 1,
  pat: 0,
  rstr: 0,
  ihl: "all",
  ms: "notes",
  ntm: "nat",
  refp: 5,
  tq: null,
  tset: 3,
  fx: 0,
  pk: 0,
  octm: "pairs",
  qz: { m: "h", str: 0, i: 0, show: !1, auto: !1 },
  jam: 0,
  jscale: "blues",
  jbar: 0,
  jd: !0,
  jbass: !0,
  jc: !0,
  ss: "order",
  rad: "9.5",
  scl: 648,
  pu: { neck: "sv", mid: "sv", bridge: "sv" },
  su: loadSu(),
  a4: 440,
  tmode: "tune",
  shm: "one",
  fd: [-1, -1, -1, -1, -1, -1],
  fs: 1,
  ...loadTuning(),
  theme: (() => {
    try {
      return localStorage.getItem("theme") || "auto";
    } catch (t) {
      return "auto";
    }
  })(),
  pat2: 0,
  sprog: !1,
  sclick: !0,
  fmode: "board",
  gv: "box",
  ks: "all",
  gt: "strat",
  af: (() => {
    try {
      return "12" === localStorage.getItem("actFret") ? "12" : "17";
    } catch (t) {
      return "17";
    }
  })(),
};
function tonesFor(t, e) {
  const a = pcOf(t),
    n = e.map((e) => {
      const n = I[e],
        i = spell(t, n.d, n.s);
      return { ...n, key: e, note: i, nn: nn(i), pc: (a + n.s) % 12 };
    }),
    i = {};
  return (n.forEach((t) => (i[t.pc] = t)), { tones: n, byPc: i, rootPc: a });
}
function chord() {
  const t = st.root,
    e = TYPES.find((t) => t.id === st.type);
  return { root: t, T: e, ...tonesFor(t, e.iv), sym: nn(t) + e.sym };
}
function scaleData(t, e) {
  ((t = t || st.scale), (e = e || st.root));
  const a = SCALES[t];
  return {
    root: e,
    S: a,
    key: t,
    ...tonesFor(e, a.iv),
    name: nn(e) + " " + a.name,
  };
}
function stepName(t) {
  return 1 === t ? "Y" : 2 === t ? "T" : 3 === t ? "1½" : String(t);
}
function stepCls(t) {
  return 1 === t ? "h" : 3 === t ? "w3" : "";
}
function scaleStructUI(t) {
  const e = t.tones.map((t) => t.s),
    a = e.map((t, a) => (a < e.length - 1 ? e[a + 1] : 12) - t),
    n = t.tones[0],
    i =
      t.tones
        .map(
          (t, e) =>
            `<span class="yn" style="--c:var(--${t.cat})"><b>${t.nn}</b><small>${t.lab}</small></span><span class="ys ${stepCls(a[e])}">${stepName(a[e])}</span>`,
        )
        .join("") +
      `<span class="yn" style="--c:var(--root)"><b>${n.nn}</b><small>8</small></span>`,
    r = a
      .map((t) => `<span class="${stepCls(t)}">${stepName(t)}</span>`)
      .join(" "),
    s = TUNING[0],
    l = (((t.rootPc - (s % 12)) % 12) + 12) % 12,
    o = [0];
  a.forEach((t) => o.push(o[o.length - 1] + t));
  let d =
    '<svg class="mir" viewBox="0 0 380 92" width="100%" style="max-width:456px" role="img" aria-label="Gam tek telde">';
  d +=
    '<rect x="8" y="30" width="364" height="28" rx="3" fill="var(--board)"/>';
  for (let t = 0; t <= 13; t++) {
    const e = 8 + 28 * t;
    d += `<line x1="${e}" x2="${e}" y1="30" y2="58" stroke="var(--fret)" stroke-width="${0 === t && 0 === l ? 4 : 1.6}"/>`;
  }
  for (let t = 0; t < 13; t++)
    d += `<text x="${8 + 28 * t + 14}" y="74" font-size="10.5" text-anchor="middle" fill="var(--muted)">${l + t}</text>`;
  d +=
    '<line x1="8" x2="372" y1="44" y2="44" stroke="var(--string)" stroke-width="2"/>';
  const c = (t) => 8 + 28 * t + 14,
    u = [];
  (o.forEach((t, e) => {
    if (e < a.length) {
      const n = c(t),
        i = c(o[e + 1]),
        r = a[e],
        s =
          1 === r
            ? "var(--seventh)"
            : 3 === r
              ? "var(--fifth)"
              : "var(--muted)";
      d += `<path d="M${n} 28 Q${(n + i) / 2} 14 ${i} 28" stroke="${s}" stroke-width="1.5" fill="none"/><text x="${(n + i) / 2}" y="17" font-size="11" font-weight="700" text-anchor="middle" fill="${s}">${stepName(r)}</text>`;
    }
  }),
    o.forEach((e, a) => {
      const i = a < t.tones.length ? t.tones[a] : n,
        r = s + l + e;
      (u.push(r),
        (d += `<g data-midi="${r}" style="cursor:pointer"><circle cx="${c(e)}" cy="44" r="12" fill="var(--${i.cat})"/><text x="${c(e)}" y="48" font-size="11" font-weight="700" text-anchor="middle" fill="#fff">${i.nn}</text></g>`));
    }),
    (d += "</svg>"),
    (window._ys = u));
  let m =
    '<section class="card"><h2 class="sub" style="margin:0 0 4px">Gam yapısı</h2>';
  if (
    ((m += `<p class="fd" style="margin:0">T = tam ses (2 perde), Y = yarım ses (1 perde)${a.includes(3) ? ", 1½ = bir buçuk ses (3 perde)" : ""}. Kök sesten başlayıp oktava kadar adımlar:</p>`),
    (m += `<div class="yform">${r}</div><div class="ystrip">${i}</div>`),
    (m += `<p class="pick-label" style="margin:10px 0 0">Tek telde (${STR[0]} teli)</p><div class="ystr">${d}</div>`),
    (m +=
      '<p class="fd" style="margin:4px 0 0">Aynı teli perde perde çıkarak gamın yapısını kulakla duyarsın. Noktalara dokununca ses çıkar.</p><div class="actions" style="margin-top:8px"><button class="ghost" id="ysPlay">Tek telde çal</button></div>'),
    ["major", "minor", "harm"].includes(t.key))
  ) {
    const e = ["R", "M2", "M3", "P4", "P5", "M6", "M7"],
      a = ["R", "M2", "b3", "P4", "P5", "b6", "b7"],
      n = ["R", "M2", "b3", "P4", "P5", "b6", "M7"],
      i = tonesFor(t.root, e).tones,
      r = tonesFor(t.root, a).tones,
      s = tonesFor(t.root, n).tones,
      l = (t, e, a, n) =>
        `<span class="rl">${t}</span>` +
        e
          .map(
            (t, e) =>
              `<span class="c${t.pc !== a[e].pc ? " d" : ""}">${t.nn}<small>${t.lab}</small></span>`,
          )
          .join("") +
        `<span class="c">${e[0].nn}<small>8</small></span>`;
    ((m += `<p class="pick-label" style="margin:14px 0 0">Majör ile doğal minör (aynı kök: ${nn(t.root)})</p>`),
      (m += `<div class="ycmp"><span></span>${[1, 2, 3, 4, 5, 6, 7, 8].map((t) => `<span class="hd">${t}.</span>`).join("")}${l("Majör", i, i)}${l("Minör", r, i)}${l("Armonik", s, i)}</div>`),
      (m +=
        '<p class="fd" style="margin:6px 0 0">Majör: <b>T T Y T T T Y</b>. Doğal minör: <b>T Y T T Y T T</b>. Armonik minör: <b>T Y T T Y 1½ Y</b>. Doğal minörde 3., 6. ve 7. dereceler yarım ses iner; armonik minörde 7. derece majördeki gibi kalır. Renkli çerçeveli kutular majörden farklı olan sesleri gösterir.</p>'),
      (m +=
        '<div class="actions" style="margin-top:8px"><button class="ghost" data-ycmp="maj">Majörü çal</button><button class="ghost" data-ycmp="min">Minörü çal</button><button class="ghost" data-ycmp="harm">Armoniği çal</button></div>'));
  }
  return m + "</section>";
}
function allKeysUI(t) {
  let e = `<section class="card"><h2 class="sub" style="margin:0 0 4px">Tüm tonlarda ${t.S.name}</h2><p class="fd" style="margin:0 0 8px">Aynı formül her kökten kurulur. Bir satıra dokununca o ton seçilir.</p>`;
  return (
    (e += `<div class="tbl"><table class="ktbl"><thead><tr><th>Kök</th>${t.tones.map((t) => `<th>${t.lab}</th>`).join("")}</tr></thead><tbody>`),
    (["minp", "blues", "minor", "harm", "dorian"].includes(t.key)
      ? [
          [0, 0],
          [0, 1],
          [1, 0],
          [2, -1],
          [2, 0],
          [3, 0],
          [3, 1],
          [4, 0],
          [4, 1],
          [5, 0],
          [6, -1],
          [6, 0],
        ].map(([t, e]) => ({ l: t, a: e }))
      : ROOTS
    ).forEach((a, n) => {
      const i = scaleData(t.key, a),
        r = pcOf(a) === pcOf(st.root);
      e += `<tr data-troot="${a.l},${a.a}" aria-current="${r}"><td class="s">${nn(a)}</td>${i.tones.map((t) => `<td>${t.nn}</td>`).join("")}</tr>`;
    }),
    e + "</tbody></table></div></section>"
  );
}
const KU = [
    {
      n: "Ana ön",
      short: "Ana ön",
      parts: (t) => [
        {
          t: "r",
          p: [
            [0, t - 2],
            [0, t],
            [1, t - 2],
            [1, t],
          ],
        },
        {
          t: "r",
          p: [
            [4, t - 2],
            [4, t],
            [5, t - 2],
            [5, t],
          ],
        },
      ],
      d: (t, e) =>
        `İki kare: kalın E ile A telinde ve B ile ince e telinde aynı iki perde (${e(t - 2)} ve ${e(t)}). Kök, kalın E telinin ${e(t)}. perdesinde. Kareler 1. ve 3. parmakla basılır.`,
    },
    {
      n: "Ana pozisyon",
      short: "Ana poz.",
      parts: (t) => [
        {
          t: "r",
          p: [
            [2, t],
            [2, t + 2],
            [3, t],
            [3, t + 2],
          ],
        },
      ],
      d: (t, e) =>
        `D ve G tellerinde ${e(t)}. ve ${e(t + 2)}. perdede bir kare. Ana önün iki karesiyle birleşince kök çevresindeki ana solo bölgesi tamamlanır.`,
    },
    {
      n: "1. üçgen",
      short: "1. üçgen",
      parts: (t) => [
        {
          t: "t",
          p: [
            [5, t + 3],
            [5, t + 5],
            [4, t + 3],
            [4, t + 5],
            [3, t + 4],
          ],
          a: [3, t + 4],
        },
      ],
      d: (t, e) =>
        `B ve ince e telinde ${e(t + 3)}. ve ${e(t + 5)}. perdeler, ucu G telinin ${e(t + 4)}. perdesinde: aşağı bakan bir üçgen.`,
    },
    {
      n: "1-3 1-3 1-3",
      short: "1-3",
      parts: (t) => [
        {
          t: "r",
          p: [
            [0, t + 5],
            [0, t + 7],
            [1, t + 5],
            [1, t + 7],
            [2, t + 5],
            [2, t + 7],
          ],
        },
      ],
      d: (t, e) =>
        `Kalın üç telde (E, A, D) aynı iki perde: ${e(t + 5)} ve ${e(t + 7)}. Her telde 1. ve 3. parmak, adı buradan geliyor.`,
    },
    {
      n: "2. üçgen",
      short: "2. üçgen",
      parts: (t) => [
        {
          t: "r",
          p: [
            [2, t + 7],
            [2, t + 9],
            [3, t + 7],
            [3, t + 9],
          ],
        },
        {
          t: "t",
          p: [
            [5, t + 7],
            [5, t + 10],
            [4, t + 8],
            [4, t + 10],
            [3, t + 9],
          ],
          a: [3, t + 9],
        },
      ],
      d: (t, e) =>
        `D ve G tellerinde ${e(t + 7)}–${e(t + 9)}. perdelerde bir kare ve ince tellerde ucu G telinin ${e(t + 9)}. perdesinde olan ikinci üçgen. Ardından şekiller 12 perde yukarıda Ana önden tekrar başlar.`,
    },
  ],
  KUC = "#E0662F";
function kuInstances(t) {
  const e =
      (((("majp" === t.key ? (t.rootPc + 9) % 12 : t.rootPc) - TUNING[0]) %
        12) +
        12) %
      12,
    a = [];
  return (
    [-12, 0, 12, 24].forEach((t) =>
      KU.forEach((n, i) => {
        const r = n
          .parts(e + t)
          .filter((t) => t.p.every(([t, e]) => e >= 0 && e <= 22));
        if (!r.length) return;
        const s = r.flatMap((t) => t.p.map((t) => t[1]));
        a.push({
          num: i + 1,
          parts: r,
          minF: Math.min(...s),
          maxF: Math.max(...s),
        });
      }),
    ),
    { r: e, list: a.sort((t, e) => t.minF - e.minF) }
  );
}
function kuOverlay(t, e, a, n, i) {
  let r = "",
    s = "";
  const l = (t) => a + n * (5 - t);
  let o = null;
  return (
    void 0 !== t.sel && (o = new Set()),
    t.ku.forEach((a, n) => {
      const i = void 0 === t.sel || t.sel === a.num,
        d = i ? 1 : 0.25;
      a.parts.forEach((a) => {
        if (
          (o && i && a.p.forEach(([t, e]) => o.add(t + "," + e)), "r" === a.t)
        ) {
          const n = a.p.map((t) => e(t[1])),
            s = a.p.map((t) => l(t[0])),
            o = Math.min(...n) - 16,
            c = Math.max(...n) + 16,
            u = Math.min(...s) - 15,
            m = Math.max(...s) + 15;
          r += `<rect x="${o}" y="${u}" width="${c - o}" height="${m - u}" rx="9" fill="${i && void 0 !== t.sel ? KUC : "none"}" fill-opacity=".14" stroke="${KUC}" stroke-width="2.6" opacity="${d}"/>`;
        } else {
          const n = e(a.a[1]),
            s = l(a.a[0]) + 22,
            o = l(5) - 15;
          let c = 1e9,
            u = -1e9;
          (a.p.forEach(([t, i]) => {
            if (t === a.a[0] && i === a.a[1]) return;
            const r = e(i),
              d = l(t),
              m = (s - o) / (s - d);
            ((c = Math.min(c, n + (r - 17 - n) * m)),
              (u = Math.max(u, n + (r + 17 - n) * m)));
          }),
            (r += `<path d="M${c} ${o} L${u} ${o} L${n} ${s} Z" fill="${i && void 0 !== t.sel ? KUC : "none"}" fill-opacity=".14" stroke="${KUC}" stroke-width="2.6" stroke-linejoin="round" opacity="${d}"/>`));
        }
      });
      const c = (e(a.minF) + e(a.maxF)) / 2,
        u = KU[a.num - 1].short,
        m = 6.4 * u.length + 16,
        p = 4 + (n % 2) * 18;
      s += `<g data-ks="${a.num}" style="cursor:pointer" opacity="${i ? 1 : 0.35}"><rect x="${c - m / 2}" y="${p}" width="${m}" height="15" rx="7.5" fill="${KUC}"/><text x="${c}" y="${p + 11.5}" text-anchor="middle" font-size="11" font-weight="700" fill="#fff" pointer-events="none">${u}</text></g>`;
    }),
    {
      s: `<clipPath id="kuclip"><rect x="0" y="${a - 16}" width="${i}" height="${5 * n + 36}"/></clipPath><g clip-path="url(#kuclip)">${r}</g>${s}`,
      inSel: o,
    }
  );
}
function scaleBoxes(t) {
  if (!t.S.pent) return boxes(t);
  const e = scaleData(t.S.pent, t.root),
    a = boxes(e),
    n = new Set(e.tones.map((t) => t.pc)),
    i = new Set(t.tones.map((t) => t.pc).filter((t) => !n.has(t)));
  return a.map((e) => {
    const a = new Set(t.tones.map((t) => t.pc)),
      n = e.notes.map((t) => t.p),
      r = Math.min(...n),
      s = Math.max(...n),
      l = e.notes
        .filter((t) => a.has(((t.p % 12) + 12) % 12))
        .map((t) => ({ ...t }));
    for (let t = r + 1; t < s; t++) {
      if (!i.has(t % 12)) continue;
      const a = [];
      for (let n = 0; n < 6; n++) {
        const i = t - TUNING[n];
        if (i < 0 || i > 22 || i < e.minF - 1 || i > e.maxF + 1) continue;
        const r = l.filter((t) => t.i === n).map((t) => t.p),
          s = r.length && t > Math.min(...r) && t < Math.max(...r),
          o = i < e.minF || i > e.maxF ? 1 : 0;
        a.push({ i: n, f: i, sc: 2 * o + (s ? 0 : 1) + 0.1 * r.length });
      }
      a.length &&
        (a.sort((t, e) => t.sc - e.sc), l.push({ i: a[0].i, f: a[0].f, p: t }));
    }
    const o = l.map((t) => t.f);
    return { ...e, notes: l, minF: Math.min(...o), maxF: Math.max(...o) };
  });
}
function fingering(t) {
  const e = [];
  t.forEach((t, a) => {
    t > 0 && e.push({ i: a, f: t });
  });
  const a = t.map(() => 0);
  if (!e.length) return { fing: a, barre: null };
  const n = (t, e, a) => {
    let n = a - 1;
    const i = t.map((t) => {
      let i = Math.max(a, Math.min(4, t.f - e + 1));
      return ((i = Math.max(i, n + 1)), (n = i), i);
    });
    return n > 4 ? t.map((t, e) => a + e) : i;
  };
  if (e.length <= 4) {
    e.sort((t, e) => t.f - e.f || t.i - e.i);
    const t = e[0].f,
      i = n(e, t, 1);
    return (e.forEach((t, e) => (a[t.i] = i[e])), { fing: a, barre: null });
  }
  const i = Math.min(...e.map((t) => t.f)),
    r = e.filter((t) => t.f === i);
  if (r.length < 2) return null;
  const s = Math.min(...r.map((t) => t.i)),
    l = Math.max(...r.map((t) => t.i));
  for (let e = s; e <= l; e++) if (t[e] < i) return null;
  const o = e.filter((t) => t.f > i);
  if (o.length > 3) return null;
  (r.forEach((t) => (a[t.i] = 1)), o.sort((t, e) => t.f - e.f || t.i - e.i));
  const d = n(o, i, 2);
  return (
    o.forEach((t, e) => (a[t.i] = d[e])),
    { fing: a, barre: { fret: i, from: s, to: l } }
  );
}
const N = null,
  TPL = {
    maj: [
      ["E şekli", [0, 2, 2, 1, 0, 0]],
      ["A şekli", [N, 0, 2, 2, 2, 0]],
      ["C şekli", [N, 0, -1, -3, -2, -3]],
      ["G şekli", [0, -1, -3, -3, -3, 0]],
      ["D şekli", [N, N, 0, 2, 3, 2]],
      ["G şekli (dolgun)", [0, -1, -3, -3, 0, 0], 1.5],
    ],
    m: [
      ["Em şekli", [0, 2, 2, 0, 0, 0]],
      ["Am şekli", [N, 0, 2, 2, 1, 0]],
      ["Dm şekli", [N, N, 0, 2, 3, 1]],
    ],
    7: [
      ["E7 şekli", [0, 2, 0, 1, 0, 0]],
      ["A7 şekli", [N, 0, 2, 0, 2, 0]],
      ["C7 şekli", [N, 0, -1, 0, -2, -3]],
      ["G7 şekli", [0, -1, -3, -3, -3, -2]],
      ["D7 şekli", [N, N, 0, 2, 1, 2]],
      ["E7 şekli (dolgun)", [0, 2, 2, 1, 3, 0]],
      ["A7 şekli (dolgun)", [N, 0, 2, 2, 2, 3]],
    ],
    maj7: [
      ["Emaj7 şekli", [0, 2, 1, 1, 0, 0]],
      ["Amaj7 şekli", [N, 0, 2, 1, 2, 0]],
      ["Cmaj7 şekli", [N, 0, -1, -3, -3, -3]],
      ["Gmaj7 şekli", [0, -1, -3, -3, -3, -1]],
      ["Dmaj7 şekli", [N, N, 0, 2, 2, 2]],
    ],
    m7: [
      ["Em7 şekli (dolgun)", [0, 2, 2, 0, 3, 0], -1],
      ["Em7 şekli", [0, 2, 0, 0, 0, 0]],
      ["Em7 şekli (G teli)", [0, 2, 2, 0, 3, 3]],
      ["Am7 şekli", [N, 0, 2, 0, 1, 0]],
      ["Dm7 şekli", [N, N, 0, 2, 1, 1]],
    ],
    sus2: [
      ["Esus2 şekli", [0, 2, 4, 4, 0, 0]],
      ["Asus2 şekli", [N, 0, 2, 2, 0, 0]],
      ["Dsus2 şekli", [N, N, 0, 2, 3, 0]],
    ],
    sus4: [
      ["Esus4 şekli", [0, 2, 2, 2, 0, 0]],
      ["Asus4 şekli", [N, 0, 2, 2, 3, 0]],
      ["Dsus4 şekli", [N, N, 0, 2, 3, 3]],
      ["Gsus4 şekli", [0, 0, -3, -3, -2, 0]],
    ],
    "7sus4": [
      ["E7sus4 şekli", [0, 2, 0, 2, 0, 0]],
      ["A7sus4 şekli", [N, 0, 2, 0, 3, 0]],
      ["D7sus4 şekli", [N, N, 0, 2, 1, 3]],
    ],
    6: [
      ["E6 şekli", [0, 2, 2, 1, 2, 0]],
      ["A6 şekli", [N, 0, 2, 2, 2, 2]],
      ["C6 şekli", [N, 0, -1, -1, -2, -3]],
      ["D6 şekli", [N, N, 0, 2, 0, 2]],
    ],
    m6: [
      ["Em6 şekli", [0, 2, 2, 0, 2, 0]],
      ["Am6 şekli", [N, 0, 2, 2, 1, 2]],
      ["Dm6 şekli", [N, N, 0, 2, 0, 1]],
    ],
    add9: [
      ["Eadd9 şekli", [0, 2, 4, 1, 0, 0]],
      ["Aadd9 şekli", [N, 0, 2, 4, 2, 0]],
      ["Cadd9 şekli", [N, 0, -1, -3, 0, -3]],
    ],
    9: [
      ["E9 şekli", [0, 2, 0, 1, 0, 2]],
      ["C9 şekli", [N, 0, -1, 0, 0, 0]],
    ],
    dim: [
      ["Edim şekli", [0, 1, 2, 0, N, N]],
      ["Adim şekli", [N, 0, 1, 2, 1, N]],
      ["Ddim şekli", [N, N, 0, 1, 3, 1]],
    ],
    m7b5: [
      ["Em7♭5 şekli", [0, 1, 0, 0, -1, N]],
      ["Am7♭5 şekli", [N, 0, 1, 0, 1, N]],
      ["Dm7♭5 şekli", [N, N, 0, 1, 1, 1]],
    ],
    dim7: [
      ["Edim7 şekli", [0, 1, -1, 0, -1, N]],
      ["Adim7 şekli", [N, 0, 1, -1, 1, N]],
      ["Ddim7 şekli", [N, N, 0, 1, 0, 1]],
    ],
    aug: [
      ["E+ şekli", [0, 3, 2, 1, 1, 0]],
      ["A+ şekli", [N, 0, 3, 2, 2, 1]],
      ["C+ şekli", [N, 0, -1, -2, -2, -3]],
    ],
    5: [
      ["E5 şekli", [0, 2, 2, N, N, N]],
      ["A5 şekli", [N, 0, 2, 2, N, N]],
      ["D5 şekli", [N, N, 0, 2, 3, N]],
    ],
    "7s9": [["Hendrix şekli", [N, 0, -1, 0, 1, N]]],
    mmaj9: [["James Bond şekli", [0, 2, 1, 0, 0, 2]]],
    add2: [["Mu şekli", [0, N, -3, -1, -3, 0]]],
    m11: [["So What şekli", [0, 0, 0, 0, 0, N]]],
  };
function tplVoicings(t) {
  if (!uniformTuning()) return [];
  const e = TPL[t.T.id] || [],
    a = new Set(t.tones.map((t) => t.pc)),
    n = [];
  let i = 0;
  return (
    e.forEach(([e, r, s], l) => {
      const o = e.indexOf("(") < 0 ? i++ : 99,
        d = r.findIndex((t) => null !== t),
        c = r.filter((t) => null !== t),
        u = Math.min(...c),
        m = Math.max(...c);
      let p = posOn(d, t.rootPc, -u);
      for (; p + m <= 22; p += 12) {
        const t = r.map((t) => (null === t ? -1 : p + t));
        if (!t.every((t, e) => t < 0 || a.has((TUNING[e] + t) % 12))) continue;
        if (e.indexOf("(") >= 0 && !t.includes(0)) continue;
        const i = pinV(t);
        ((i.tname = e),
          (i.prio =
            void 0 !== s ? s : e.indexOf("(") >= 0 ? 0.5 : o < 2 ? 0 : 1),
          (i.tier = t.includes(0) ? 0 : 1),
          n.push(i));
      }
    }),
    n
  );
}
const vCache = {};
function voicings(t) {
  const e = t.rootPc + "|" + t.T.id;
  if (vCache[e]) return vCache[e];
  const a = new Set(t.tones.map((t) => t.pc)),
    n = new Set(
      t.tones
        .filter((e) => !(t.tones.length >= 5 && "fifth" === e.cat))
        .map((t) => t.pc),
    ),
    i = new Map();
  for (let t = 1; t <= 19; t++) {
    const e = TUNING.map((e) => {
        const n = [-1];
        a.has(e % 12) && n.push(0);
        for (let i = t; i <= t + 3; i++) a.has((e + i) % 12) && n.push(i);
        return n;
      }),
      n = [];
    (function t(a, i) {
      if (6 !== a)
        for (const r of e[a]) {
          let e;
          if (-1 === r) e = 0 === i ? 0 : 2;
          else {
            if (2 === i) continue;
            e = 1;
          }
          ((n[a] = r), t(a + 1, e));
        }
      else r(n.slice());
    })(0, 0);
  }
  function r(e) {
    let a = 0;
    for (; a < 6 && -1 === e[a];) a++;
    let r = 5;
    for (; r >= 0 && -1 === e[r];) r--;
    const s = 5 - r,
      l = e.filter((t) => t >= 0).length;
    if (l < (t.T.minPlay || 4)) return;
    if (t.T.maxPlay && (l > t.T.maxPlay || a > 2)) return;
    const o = e.filter((t) => t > 0),
      d = o.length ? Math.min(...o) : 0,
      c = o.length ? Math.max(...o) : 0;
    if (c - d > 3) return;
    if (e.includes(0) && c > 4) return;
    if ((TUNING[a] + e[a]) % 12 !== t.rootPc) return;
    const u = new Set();
    e.forEach((t, e) => {
      t >= 0 && u.add((TUNING[e] + t) % 12);
    });
    for (const t of n) if (!u.has(t)) return;
    const m = e.join(",");
    if (i.has(m)) return;
    const p = fingering(e);
    if (!p) return;
    const k = e.filter(
        (e, a) => e >= 0 && (TUNING[a] + e) % 12 === t.rootPc,
      ).length,
      f = e.filter((t) => 0 === t).length,
      b =
        2 * l -
        0.4 * o.length -
        0.12 * d +
        0.4 * f +
        0.3 * k -
        (p.barre ? 0.8 : 0) -
        1.5 * s +
        (t.T.maxPlay ? 1.5 * s + l : 0) -
        0.3 * (c - d);
    i.set(m, {
      frets: e,
      fing: p.fing,
      barre: p.barre,
      sc: b,
      k: a,
      minF: d,
      maxF: c,
    });
  }
  const s = {};
  for (const t of i.values()) {
    const e = t.k + "|" + t.minF;
    (!s[e] || s[e].sc < t.sc) && (s[e] = t);
  }
  const l = Object.values(s),
    o = tplVoicings(t),
    d = new Set(o.map((t) => t.frets.join(","))),
    c = l.filter((t) => !d.has(t.frets.join(",")));
  c.forEach((t) => {
    t.tier = t.frets.includes(0) && t.maxF <= 4 ? 2 : 3;
  });
  const u = [...o, ...c]
    .sort(
      (t, e) =>
        t.tier - e.tier ||
        (t.prio || 0) - (e.prio || 0) ||
        t.minF - e.minF ||
        t.k - e.k,
    )
    .slice(0, 28);
  return ((vCache[e] = u), u);
}
function cagedShapes(t) {
  const e = CAGED[t.T.caged];
  return e
    ? e
        .map((e) => {
          const a = e.o.filter((t) => null !== t),
            n = Math.min(...a);
          let i = (t.rootPc - (TUNING[e.ref] % 12) + 12) % 12;
          for (; i + n < 0;) i += 12;
          const r = e.o.map((t) => (null === t ? -1 : i + t)),
            s = fingering(r) || { fing: r.map(() => 0), barre: null },
            l = r.filter((t) => t > 0);
          return r.every((e, a) => e < 0 || t.byPc[(TUNING[a] + e) % 12])
            ? {
                name: e.n,
                ref: e.ref,
                r: i,
                frets: r,
                fing: s.fing,
                barre: s.barre,
                minF: l.length ? Math.min(...l) : 0,
                maxF: l.length ? Math.max(...l) : 0,
                k: r.findIndex((t) => t >= 0),
              }
            : null;
        })
        .filter(Boolean)
        .sort((t, e) => t.minF - e.minF)
    : null;
}
function boxes(t) {
  const e = t.tones.map((t) => t.s % 12),
    a = new Set(t.tones.map((t) => t.pc));
  return e
    .map((e, n) => {
      let i = 40 + ((((((t.rootPc + e) % 12) - 4) % 12) + 12) % 12);
      const r = [];
      for (; r.length < 12;) (a.has(i % 12) && r.push(i), i++);
      let s = r.map((t, e) => {
        const a = Math.floor(e / 2);
        return { i: a, f: t - TUNING[a], p: t };
      });
      s.some((t) => t.f < 0) &&
        (s = s.map((t) => ({ ...t, f: t.f + 12, p: t.p + 12 })));
      const l = s.map((t) => t.f);
      return {
        num: n + 1,
        notes: s,
        minF: Math.min(...l),
        maxF: Math.max(...l),
      };
    })
    .sort((t, e) => t.minF - e.minF);
}
function vPosKey(t) {
  return t.frets.includes(0) && t.maxF <= 4 ? 0 : t.minF;
}
function vPos(t) {
  const e = voicings(t);
  return e.length
    ? [
        e[0],
        ...e
          .slice(1)
          .map((t, e) => ({ v: t, i: e }))
          .sort((t, e) => vPosKey(t.v) - vPosKey(e.v) || t.i - e.i)
          .map((t) => t.v),
      ]
    : e;
}
function pinV(t) {
  const e = t.filter((t) => t > 0),
    a = fingering(t) || { fing: t.map(() => 0), barre: null };
  return {
    frets: t,
    fing: a.fing,
    barre: a.barre,
    k: t.findIndex((t) => t >= 0),
    minF: e.length ? Math.min(...e) : 0,
    maxF: e.length ? Math.max(...e) : 0,
    sc: 99,
  };
}
function boxInstances(t) {
  const e = [];
  return (
    t.forEach((t) =>
      [-12, 0, 12].forEach((a) => {
        const n = t.minF + a,
          i = t.maxF + a;
        n >= 0 &&
          i <= 22 &&
          e.push({
            ...t,
            minF: n,
            maxF: i,
            notes: t.notes.map((t) => ({ ...t, f: t.f + a, p: t.p + a })),
          });
      }),
    ),
    e.sort((t, e) => t.minF - e.minF)
  );
}
function label(t, e, a) {
  return "finger" === st.mode
    ? e.fing[a]
      ? String(e.fing[a])
      : ""
    : "interval" === st.mode
      ? t.lab
      : t.nn;
}
function dotLabel(t) {
  return "note" === st.mode ? t.nn : t.lab;
}
function diagram(t, e, a) {
  const n = e.frets,
    i = e.maxF <= 5 ? 1 : e.minF,
    r = a ? 24 : 34,
    s = a ? 28 : 40,
    l = a ? 26 : 38,
    o = a ? 24 : 34,
    d = a ? 10 : 13,
    c = l + 5 * r + (a ? 14 : 22),
    u = o + 5 * s + (a ? 22 : 32);
  let m = `<svg class="mir" viewBox="0 0 ${c} ${u}" width="${c}" height="${u}" role="img" aria-label="${t.sym} basışı: ${n.map((t) => (t < 0 ? "x" : t)).join(" ")}">`;
  if (((m += boardV(l, o, r, s, 5, i, a)), e.barre && "finger" === st.mode)) {
    const t = o + s * (e.barre.fret - i + 0.5),
      a = l + r * e.barre.from;
    m += `<rect x="${a - d}" y="${t - d}" width="${l + r * e.barre.to - a + 2 * d}" height="${2 * d}" rx="${d}" fill="var(--bone)" opacity=".85"/>`;
  }
  for (let c = 0; c < 6; c++) {
    const p = n[c],
      k = l + r * c;
    if (p < 0) {
      m += `<text x="${k}" y="${o - (a ? 8 : 11)}" text-anchor="middle" font-size="${a ? 13 : 17}" fill="var(--muted)">×</text>`;
      continue;
    }
    const f = t.byPc[(TUNING[c] + p) % 12] || {
        cat: "ext",
        lab: "?",
        nn: SIMPLE[(TUNING[c] + p) % 12],
      },
      b = `var(--${f.cat})`,
      A = TUNING[c] + p;
    ((m +=
      0 === p
        ? `<g data-midi="${A}" style="cursor:pointer"><circle cx="${k}" cy="${o - (a ? 12 : 16)}" r="${a ? 6 : 8}" fill="${a ? "none" : "var(--bg)"}" stroke="${b}" stroke-width="2.5"/></g>`
        : `<g data-midi="${A}" style="cursor:pointer">${dot(k, o + s * (p - i + 0.5), d, f, label(f, e, c), a)}</g>`),
      (m += `<text x="${k}" y="${u - (a ? 6 : 9)}" text-anchor="middle" font-size="${a ? 11 : 14}" font-weight="700" fill="var(--${f.cat})">${f.nn}</text>`));
  }
  return m + "</svg>";
}
function boardV(t, e, a, n, i, r, s) {
  let l = `<rect x="${t - 7}" y="${e}" width="${5 * a + 14}" height="${n * i}" rx="3" fill="var(--board)"/>`;
  for (let o = 0; o < i; o++) {
    const i = r + o,
      d = e + n * (o + 0.5),
      c = s ? 3 : 4;
    ([3, 5, 7, 9, 15, 17].includes(i) &&
      (l += `<circle cx="${t + 2.5 * a}" cy="${d}" r="${c}" fill="#EFE6D2" opacity=".22"/>`),
      12 === i &&
        (l += `<circle cx="${t + 1.5 * a}" cy="${d}" r="${c}" fill="#EFE6D2" opacity=".22"/><circle cx="${t + 3.5 * a}" cy="${d}" r="${c}" fill="#EFE6D2" opacity=".22"/>`));
  }
  for (let o = 0; o <= i; o++) {
    const i = e + n * o,
      d = 0 === o && 1 === r;
    l += `<line x1="${t - 7}" x2="${t + 5 * a + 7}" y1="${i}" y2="${i}" stroke="${d ? "var(--bone)" : "var(--fret)"}" stroke-width="${d ? (s ? 5 : 7) : 2}"/>`;
  }
  for (let r = 0; r < 6; r++) {
    const s = t + a * r;
    l += `<line x1="${s}" x2="${s}" y1="${e}" y2="${e + n * i}" stroke="var(--string)" stroke-width="${(2.4 - 0.32 * r).toFixed(2)}"/>`;
  }
  return (
    r > 1 &&
      (l += `<text x="${t - 12}" y="${e + 0.5 * n + 5}" text-anchor="end" font-size="${s ? 12 : 15}" font-weight="700" fill="var(--ink)">${r}</text>`),
    l
  );
}
function dot(t, e, a, n, i, r, s) {
  let l = `<circle cx="${t}" cy="${e}" r="${a}" fill="var(--${n.cat})" ${"root" === n.cat ? 'stroke="var(--bone)" stroke-width="2"' : ""} ${s || ""}/>`;
  return (
    i &&
      (l += `<text x="${t}" y="${e + (r ? 4 : 5)}" text-anchor="middle" font-size="${r ? (i.length > 1 ? 9 : 11) : i.length > 1 ? 12 : 15}" font-weight="700" fill="${"root" === n.cat ? "#2A1C05" : "#fff"}" pointer-events="none" ${s || ""}>${i}</text>`),
    l
  );
}
function boxDiagram(t, e) {
  const a = e.minF <= 1 ? 1 : e.minF,
    n = Math.max(5, e.maxF - a + 1),
    i = 40 + 36 * n + 32;
  let r = `<svg class="mir" viewBox="0 0 230 ${i}" width="230" height="${i}" role="img" aria-label="Kutu ${e.num}">`;
  return (
    (r += boardV(38, 40, 34, 36, n, a, !1)),
    e.notes.forEach((e) => {
      const n = t.byPc[e.p % 12],
        i = 38 + 34 * e.i,
        s = 0 === e.f ? 22 : 40 + 36 * (e.f - a + 0.5);
      r += `<g data-midi="${e.p}" style="cursor:pointer">${dot(i, s, 0 === e.f ? 11 : 13, n, dotLabel(n), 0 === e.f)}</g>`;
    }),
    STR.forEach(
      (t, e) =>
        (r += `<text x="${38 + 34 * e}" y="${i - 9}" text-anchor="middle" font-size="13" fill="var(--muted)">${t}</text>`),
    ),
    r + "</svg>"
  );
}
const GK = { on: !1, seq: [], k: 0, next: 0, timer: 0, tos: [], cur: null },
  GK_CAGED_MIN = ["E", "D", "C", "A", "G"];
function gkDefaults() {
  (st.gkMode || (st.gkMode = "scale"),
    st.gkLab || (st.gkLab = "interval"),
    st.gkScope || (st.gkScope = "sel"),
    st.gkSub || (st.gkSub = 2),
    st.gkBpm || (st.gkBpm = 80),
    void 0 === st.gkLoop && (st.gkLoop = !0),
    void 0 === st.gkClick && (st.gkClick = !0),
    void 0 === st.gkCs && (st.gkCs = "all"));
}
function gkM() {
  return "gam" === st.tab ? st.gkMode : "scale";
}
function gkKu() {
  return (
    ["minp", "majp", "blues"].includes(st.scale) &&
    uniformTuning() &&
    "ku" === st.gv
  );
}
function gkBoxName(t, e) {
  return ["minp", "blues"].includes(t.key) ? ` (${GK_CAGED_MIN[e - 1]})` : "";
}
function gkFinger(t, e) {
  return 0 === t ? "0" : String(Math.max(1, Math.min(4, t - e + 1)));
}
function gkShape() {
  if ("chord" === gkM()) {
    const t = cagedShapes(chord());
    if (!t || "all" === st.gkCs) return null;
    const e = t[+st.gkCs];
    return e
      ? {
          notes: e.frets
            .map((t, a) =>
              t < 0 ? null : { i: a, f: t, p: TUNING[a] + t, fg: e.fing[a] },
            )
            .filter(Boolean),
          minF: e.minF,
          maxF: e.maxF,
          name: e.name,
        }
      : null;
  }
  const t = scaleData();
  if (gkKu()) {
    if ("all" === st.ks) return null;
    const e = kuInstances(t)
      .list.filter((t) => t.num === +st.ks)
      .sort((t, e) => t.minF - e.minF)[0];
    if (!e) return null;
    const a = new Set(),
      n = [];
    return (
      e.parts.forEach((t) =>
        t.p.forEach(([t, e]) => {
          const i = t + "," + e;
          a.has(i) || (a.add(i), n.push({ i: t, f: e, p: TUNING[t] + e }));
        }),
      ),
      { notes: n, minF: e.minF, maxF: e.maxF }
    );
  }
  if ("all" === st.box || "off" === st.box) return null;
  const e = scaleBoxes(t).find((t) => t.num === +st.box);
  return e
    ? {
        notes: e.notes.map((t) => ({ i: t.i, f: t.f, p: t.p })),
        minF: e.minF,
        maxF: e.maxF,
      }
    : null;
}
function gkAllShapes() {
  if ("chord" === gkM())
    return (cagedShapes(chord()) || []).map((t) => ({
      notes: t.frets
        .map((t, e) => (t < 0 ? null : { i: e, f: t, p: TUNING[e] + t }))
        .filter(Boolean),
      minF: t.minF,
    }));
  const t = scaleData();
  return gkKu()
    ? kuInstances(t)
        .list.filter((t) => t.maxF <= 17)
        .sort((t, e) => t.minF - e.minF)
        .map((t) => {
          const e = new Set(),
            a = [];
          return (
            t.parts.forEach((t) =>
              t.p.forEach(([t, n]) => {
                const i = t + "," + n;
                e.has(i) ||
                  (e.add(i), a.push({ i: t, f: n, p: TUNING[t] + n }));
              }),
            ),
            { notes: a, minF: t.minF }
          );
        })
    : boxInstances(scaleBoxes(t))
        .filter((t) => t.maxF <= 17)
        .map((t) => ({
          notes: t.notes.map((t) => ({ i: t.i, f: t.f, p: t.p })),
          minF: t.minF,
        }));
}
function gkUpDown(t) {
  const e = [...t].sort((t, e) => t.p - e.p || t.i - e.i);
  return e.concat(e.slice(0, -1).reverse());
}
function gkSeq() {
  const t = gkShape();
  return t && "sel" === st.gkScope
    ? gkUpDown(t.notes)
    : gkAllShapes().flatMap((t) => gkUpDown(t.notes));
}
function gkMark(t, e) {
  document
    .querySelectorAll(".gkcur")
    .forEach((t) => t.classList.remove("gkcur"));
  const a = document.querySelectorAll(`.gkneck [data-pos="${t},${e}"]`);
  a.forEach((t) => t.classList.add("gkcur"));
  const n = a[0];
  if (n && GK.follow) {
    const t = n.closest(".neck");
    if (t) {
      const e = n.getBoundingClientRect(),
        a = t.getBoundingClientRect();
      (e.left < a.left + 20 || e.right > a.right - 20) &&
        t.scrollBy({ left: e.left - a.left - a.width / 2, behavior: "smooth" });
    }
  }
}
function gkStop() {
  ((GK.on = !1),
    clearInterval(GK.timer),
    (GK.timer = 0),
    GK.tos.forEach(clearTimeout),
    (GK.tos = []),
    document
      .querySelectorAll(".gkcur")
      .forEach((t) => t.classList.remove("gkcur")));
  const t = document.getElementById("gkPlay");
  t && (t.innerHTML = PLAY_ICON + "Çal");
}
function gkStart() {
  if (
    (gkDefaults(),
    gkStop(),
    void 0 !== rt && rt.on && stopRt(!0),
    (GK.seq = gkSeq()),
    !GK.seq.length)
  )
    return void toast("Çalınacak nota yok.");
  const t = ac();
  ((GK.on = !0),
    (GK.k = 0),
    (GK.next = t.currentTime + 0.12),
    (GK.follow = !0));
  const e = document.getElementById("gkPlay");
  (e && (e.innerHTML = "■ Durdur"),
    (GK.timer = setInterval(() => {
      if (!GK.on) return;
      const t = ac();
      for (; GK.next < t.currentTime + 0.12;) {
        if (GK.k >= GK.seq.length) {
          if (!st.gkLoop) {
            const e = 1e3 * (GK.next - t.currentTime);
            return (
              GK.tos.push(setTimeout(gkStop, e + 300)),
              void clearInterval(GK.timer)
            );
          }
          GK.k = 0;
        }
        const e = GK.seq[GK.k],
          a = 60 / st.gkBpm / st.gkSub;
        (pluck(e.p, GK.next - t.currentTime, 0.3),
          st.gkClick &&
            GK.k % st.gkSub === 0 &&
            click(GK.next, GK.k % (4 * st.gkSub) == 0 ? 2 : 1));
        const n = 1e3 * (GK.next - t.currentTime);
        (GK.tos.push(setTimeout(() => gkMark(e.i, e.f), Math.max(0, n))),
          GK.tos.length > 64 && GK.tos.splice(0, 32),
          (GK.next += a),
          GK.k++);
      }
    }, 25)));
}
function gkCard(t) {
  ((t = t || {}), gkDefaults());
  const e = t.dis ? " disabled" : "",
    a = !1 !== t.chord,
    n = a ? gkM() : "scale",
    i = scaleData(),
    r = chord();
  let s = `<section class="card gk"${t.top ? ' style="margin-top:0"' : ""}>`;
  a &&
    (s += `<div class="seg gkmode" role="group" aria-label="Kart"><button data-gkm="scale" aria-pressed="${"scale" === n}"${e}>Gam</button><button data-gkm="chord" aria-pressed="${"chord" === n}"${e}>Akor</button></div>`);
  const l = `<label class="gksel"><span>Ton</span><select data-gk="root"${e}>${ROOTS.flatMap(
    (t, e) =>
      ENH_ALT[e]
        ? (-1 === t.a ? [t, ENH_ALT[e]] : [ENH_ALT[e], t])
            .sort((t, e) => t.a - e.a)
            .reverse()
        : [t],
  )
    .map(
      (t) =>
        `<option value="${t.l},${t.a}"${t.l === st.root.l && t.a === st.root.a ? " selected" : ""}>${nn(t)} · ${solf(t).replace(" diyez", "♯").replace(" bemol", "♭")}</option>`,
    )
    .join("")}</select></label>`;
  if ("scale" === n) {
    const t = (t) =>
      t
        .map(
          ([t, e]) =>
            `<option value="${t}"${st.scale === t ? " selected" : ""}>${e.name.charAt(0).toUpperCase() + e.name.slice(1)}</option>`,
        )
        .join("");
    s += `<div class="gkrow">${l}<label class="gksel gkwide"><span>Gam</span><select data-gk="scale"${e}><optgroup label="Gamlar">${t(Object.entries(SCALES).filter(([t, e]) => !e.tr))}</optgroup><optgroup label="Türk müziği dizileri">${t(Object.entries(SCALES).filter(([t, e]) => e.tr))}</optgroup></select></label></div>`;
  } else
    s += `<div class="gkrow">${l}<label class="gksel gkwide"><span>Akor</span><select data-gk="type"${e}>${TYPES.map((t) => `<option value="${t.id}"${st.type === t.id ? " selected" : ""}>${nn(st.root)}${t.sym} · ${t.chip}</option>`).join("")}</select></label></div>`;
  const o =
    "scale" === n &&
    ["minp", "majp", "blues"].includes(st.scale) &&
    uniformTuning();
  s += `<div class="gkrow"><div class="seg" role="group" aria-label="Noktalarda ne yazsın">${[
    ["interval", "Aralık"],
    ["note", "Nota"],
    ["finger", "Parmak"],
  ]
    .map(
      ([t, e]) =>
        `<button data-gklab="${t}" aria-pressed="${st.gkLab === t}">${e}</button>`,
    )
    .join(
      "",
    )}</div>${o ? `<div class="seg" role="group" aria-label="Şekiller"><button data-gv="box" aria-pressed="${"ku" !== st.gv}"${e}>Kutular</button><button data-gv="ku" aria-pressed="${"ku" === st.gv}"${e}>Kare–üçgen</button></div>` : ""}</div>`;
  let d = "";
  if ("chord" === n) {
    const t = cagedShapes(r);
    t &&
      t.length &&
      (d =
        `<button data-gkcs="all" aria-pressed="${"all" === st.gkCs}"${e}>Tümü</button>` +
        t
          .map(
            (t, a) =>
              `<button data-gkcs="${a}" aria-pressed="${String(st.gkCs) === String(a)}"${e}>${t.name} şekli</button>`,
          )
          .join(""));
  } else if (gkKu())
    d = `<button data-ks="all" aria-pressed="${"all" === st.ks}"${e}>Tümü</button>${KU.map((t, a) => `<button data-ks="${a + 1}" aria-pressed="${st.ks === String(a + 1)}"${e}>${t.short}</button>`).join("")}`;
  else {
    const t = scaleBoxes(i),
      a = "off" === st.box ? "all" : st.box;
    d = `<button data-box="all" aria-pressed="${"all" === a}"${e}>Tüm sap</button>${[
      ...t,
    ]
      .sort((t, e) => t.num - e.num)
      .map(
        (t) =>
          `<button data-box="${t.num}" aria-pressed="${a === String(t.num)}"${e}>${t.num}${gkBoxName(i, t.num)}</button>`,
      )
      .join("")}`;
  }
  d
    ? (s += `<div class="chips gkshapes">${d}</div>`)
    : "chord" === n &&
      (s +=
        '<p class="fd" style="margin:2px 0 8px">Bu akor tipi için CAGED şekli tanımlı değil; akorun sesleri sapın tamamında gösteriliyor.</p>');
  const c = gkShape(),
    u = "chord" === n ? r.byPc : i.byPc,
    m = { nF: t.nF || 22 },
    p = new Map();
  if (
    (c &&
      c.notes.forEach((t) =>
        p.set(
          t.i + "," + t.f,
          void 0 !== t.fg
            ? t.fg
              ? String(t.fg)
              : 0 === t.f
                ? "0"
                : ""
            : gkFinger(t.f, Math.max(1, c.minF)),
        ),
      ),
    (m.lab = (t, e, a, n) =>
      "note" === st.gkLab
        ? t.nn
        : "finger" === st.gkLab && !n && p.has(e + "," + a)
          ? p.get(e + "," + a)
          : t.lab),
    "scale" === n && gkKu())
  )
    ((m.ku = kuInstances(i).list),
      "all" !== st.ks &&
        ((m.sel = +st.ks),
        m.ku
          .filter((t) => t.num === m.sel)
          .forEach((t) =>
            t.parts.forEach((e) =>
              e.p.forEach(([e, a]) =>
                p.set(e + "," + a, gkFinger(a, Math.max(1, t.minF))),
              ),
            ),
          )));
  else if ("scale" === n) {
    const t = scaleBoxes(i);
    "off" !== st.box &&
      ((m.boxes = boxInstances(t)),
      "all" !== st.box &&
        ((m.sel = +st.box),
        m.boxes
          .filter((t) => t.num === m.sel)
          .forEach((t) =>
            t.notes.forEach((e) =>
              p.set(e.i + "," + e.f, gkFinger(e.f, Math.max(1, t.minF))),
            ),
          )));
  } else
    c &&
      ((m.selRect = { minF: c.minF, maxF: c.maxF, col: "var(--third)" }),
      (m.selSet = new Set(c.notes.map((t) => t.i + "," + t.f))));
  let k = -1;
  if (c) k = 44 + 46 * (Math.max(1, c.minF) - 1.5);
  else if (void 0 !== m.sel && m.boxes) {
    const t = m.boxes.find((t) => t.num === m.sel);
    t && (k = 44 + 46 * (Math.max(1, t.minF) - 1.5));
  }
  return (
    (s += `<div class="neck gkneck"${k > 0 ? ` data-gkx="${Math.round(k)}"` : ""}>${neck(u, m)}</div>`),
    "finger" !== st.gkLab ||
      c ||
      (s += `<p class="fd" style="margin:4px 0 0">Parmak numaraları için bir ${"chord" === n || gkKu() ? "şekil" : "kutu"} seç: 1 işaret, 2 orta, 3 yüzük, 4 serçe parmak.</p>`),
    !1 !== t.bar &&
      ((s += `<div class="gkbar"><button class="play" id="gkPlay">${GK.on ? "■ Durdur" : PLAY_ICON + "Çal"}</button>`),
      (s += `<label class="gksel"><span>Kapsam</span><select data-gk="scope"><option value="sel"${"sel" === st.gkScope ? " selected" : ""}>${c ? "Seçili şekil" : "Seçili şekil (önce şekil seç)"}</option><option value="all"${"all" !== st.gkScope && c ? "" : " selected"}>Bütün şekiller sırayla</option></select></label>`),
      (s += `<div class="seg" role="group" aria-label="Vuruş başına nota">${[
        [1, "♩"],
        [2, "♪♪"],
        [3, "3"],
        [4, "♬♬"],
      ]
        .map(
          ([t, e]) =>
            `<button data-gksub="${t}" aria-pressed="${st.gkSub === t}" title="${["", "Dörtlük", "Sekizlik", "Triole", "Onaltılık"][t]}">${e}</button>`,
        )
        .join("")}</div>`),
      (s += `<div class="a4 gkbpm"><button class="nav sm" data-gkbpm="-5" aria-label="Tempoyu azalt">−</button><span><b id="gkBpmV">${st.gkBpm}</b> BPM</span><button class="nav sm" data-gkbpm="5" aria-label="Tempoyu artır">+</button></div>`),
      (s += `<button class="ghost sm" data-gktog="gkClick" aria-pressed="${st.gkClick}">${st.gkClick ? "Tık: açık" : "Tık: kapalı"}</button><button class="ghost sm" data-gktog="gkLoop" aria-pressed="${st.gkLoop}">${st.gkLoop ? "Tekrarla: açık" : "Tekrarla: kapalı"}</button></div>`),
      (s += `<p class="fd" style="margin:6px 0 0">Çalarken sıradaki nota sapta yanar. ${c ? "Şekil aşağıdan yukarı, sonra yukarıdan aşağı çalınır." : "Şekiller soldan sağa, her biri aşağıdan yukarı ve geri çalınır."} Bir noktaya dokununca o sesi duyarsın.</p>`)),
    s + "</section>"
  );
}
function gkClick(t, e) {
  if ("gkPlay" === t.id) return (GK.on ? gkStop() : gkStart(), "stop");
  if (e.gkm) return (gkStop(), (st.gkMode = e.gkm), !0);
  if (e.gklab) return ((st.gkLab = e.gklab), !0);
  if (void 0 !== e.gkcs)
    return (
      gkStop(),
      (st.gkCs = "all" === e.gkcs ? "all" : +e.gkcs),
      "all" !== st.gkCs && (st.gkScope = "sel"),
      !0
    );
  if (e.gksub) return ((st.gkSub = +e.gksub), !0);
  if (e.gkbpm) {
    st.gkBpm = Math.max(30, Math.min(240, st.gkBpm + +e.gkbpm));
    const t = document.getElementById("gkBpmV");
    return (t && (t.textContent = st.gkBpm), saveUI(), "stop");
  }
  return !!e.gktog && ((st[e.gktog] = !st[e.gktog]), !0);
}
function gkInput(t) {
  const e = t.dataset && t.dataset.gk;
  if (!e) return !1;
  if ("root" === e) {
    gkStop();
    const [e, a] = String(t.value).split(",").map(Number),
      n = { l: e, a: a };
    if (
      Number.isInteger(e) &&
      e >= 0 &&
      e <= 6 &&
      Number.isInteger(a) &&
      Math.abs(a) <= 2
    ) {
      st.root = n;
      const t = pcOf(n);
      ENH_ALT[t] && ((st.rsp = st.rsp || {}), (st.rsp[t] = a));
    }
    st.vi = 0;
  } else if ("scale" === e) (gkStop(), SCALES[t.value] && (st.scale = t.value));
  else if ("type" === e)
    (gkStop(),
      TYPES.some((e) => e.id === t.value) &&
        ((st.type = t.value), (st.vi = 0), (st.gkCs = "all")));
  else if ("scope" === e)
    return ((st.gkScope = "all" === t.value ? "all" : "sel"), saveUI(), !0);
  return (saveUI(), render(), !0);
}
let ctx,
  NKU = 0;
function nkTheory() {
  return "teori" === navFind(st.tab).g.g;
}
function nkMode() {
  return nkTheory()
    ? "two" === st.nkvT
      ? "two"
      : "scroll"
    : "scroll" === st.nkvP
      ? "scroll"
      : "two";
}
function nkSeg() {
  const t = nkMode();
  return `<div class="nkv"><div class="seg" role="group" aria-label="Sap görünümü"><button data-nkv="two" aria-pressed="${"two" === t}">İki satır</button><button data-nkv="scroll" aria-pressed="${"scroll" === t}">Tek satır, kaydır</button></div></div>`;
}
function nkOut(t, e) {
  if ("two" !== nkMode()) return nkSeg() + t;
  const a = t.match(
      /^<svg[^>]*?class="([^"]*)"[^>]*?aria-label="([^"]*)"[^>]*>/,
    ),
    n = a ? a[1] : "mir",
    i = a ? a[2] : "Sap",
    r = t.replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, ""),
    s = ++NKU,
    l = e.w12 + 8,
    o = e.w11 - e.L,
    d = e.W - o,
    c = e.ys
      .map(
        (t, a) =>
          `<text x="${o + e.lx}" y="${t + 5}" font-size="13" fill="var(--muted)">${STR[a]}</text>`,
      )
      .join(""),
    u = (t, a, l, o, d, c) =>
      `<svg class="${n} nkrow" viewBox="${t} 0 ${a} ${e.H}" style="max-width:${Math.round(a)}px" role="img" aria-label="${i}, ${c}"><defs><clipPath id="nkc${s}${c.length}"><rect x="${l}" y="-60" width="${o}" height="${e.H + 120}"/></clipPath></defs><g clip-path="url(#nkc${s}${c.length})">${r}</g>${d}</svg>`;
  return (
    nkSeg() +
    `<div class="nk2">${u(0, l, -60, e.w12 + 2 + 60, "", "0–12. perdeler")}${u(o, d, e.w11 - 1, d + 60, c, "12. perdeden sonrası")}</div>`
  );
}
function neck(t, e) {
  const a = (e = e || {}).nF || 22,
    n = 44,
    i = 46,
    r = 22 + (e.boxes || e.ku ? 42 : 0),
    s = n + i * a + 18,
    l = r + 150 + 42,
    o = (t) => (0 === t ? 27 : n + i * (t - 0.5));
  let d = `<svg class="mir" viewBox="0 0 ${s} ${l}" width="${s}" height="${l}" role="img" aria-label="Sap üzerindeki notalar">`;
  ((d += `<rect x="44" y="${r - 12}" width="${i * a}" height="174" fill="var(--board)" rx="3"/>`),
    [3, 5, 7, 9, 15, 17, 19, 21]
      .filter((t) => t <= a)
      .forEach(
        (t) =>
          (d += `<circle cx="${n + i * (t - 0.5)}" cy="${r + 75}" r="5" fill="#EFE6D2" opacity=".2"/>`),
      ),
    [12, 24]
      .filter((t) => t <= a)
      .forEach(
        (t) =>
          (d += `<circle cx="${n + i * (t - 0.5)}" cy="${r + 45}" r="5" fill="#EFE6D2" opacity=".2"/><circle cx="${n + i * (t - 0.5)}" cy="${r + 105}" r="5" fill="#EFE6D2" opacity=".2"/>`),
      ));
  for (let t = 0; t <= a; t++)
    d += `<line x1="${n + i * t}" x2="${n + i * t}" y1="${r - 12}" y2="${r + 150 + 12}" stroke="${0 === t ? "var(--bone)" : "var(--fret)"}" stroke-width="${0 === t ? 7 : 2}"/>`;
  for (let t = 0; t < 6; t++) {
    const e = r + 30 * (5 - t);
    d += `<line x1="44" x2="${n + i * a}" y1="${e}" y2="${e}" stroke="var(--string)" stroke-width="${(2.4 - 0.32 * t).toFixed(2)}"/><text x="8" y="${e + 5}" font-size="13" fill="var(--muted)">${STR[t]}</text>`;
  }
  for (let t = 1; t <= a; t++)
    d += `<text x="${n + i * (t - 0.5)}" y="${l - 6}" text-anchor="middle" font-size="12" fill="var(--muted)">${t}</text>`;
  let c = null;
  if (
    e.boxes &&
    (e.boxes.forEach((t, a) => {
      const n = BOXC[t.num - 1],
        i = o(t.minF) - 13,
        r = o(t.maxF) + 13,
        s = 4 + (a % 2) * 18,
        l = void 0 === e.sel || "all" === e.sel || e.sel === t.num;
      d += `<g data-box="${t.num}" style="cursor:pointer" opacity="${l ? 1 : 0.35}"><rect x="${i}" y="${s}" width="${r - i}" height="15" rx="7.5" fill="${n}"/><text x="${(i + r) / 2}" y="${s + 11.5}" text-anchor="middle" font-size="11" font-weight="700" fill="#fff" pointer-events="none">${e.boxLab ? e.boxLab(t) : "Kutu " + t.num}</text></g>`;
    }),
    void 0 !== e.sel)
  ) {
    c = new Set();
    const t = "all" === e.sel;
    e.boxes
      .filter((a) => t || a.num === e.sel)
      .forEach((e) => {
        const a = o(e.minF) - 15,
          n = o(e.maxF) + 15;
        ((d += `<rect x="${a}" y="${r - 14}" width="${n - a}" height="178" rx="10" fill="${BOXC[e.num - 1]}" fill-opacity="${t ? 0.14 : 0.22}" stroke="${BOXC[e.num - 1]}" stroke-width="2"/>`),
          e.notes.forEach((t) => c.add(t.i + "," + t.f)));
      });
  }
  if (e.ku) {
    const t = kuOverlay(e, o, r, 30, s);
    ((d += t.s), (c = t.inSel));
  }
  if (e.selRect) {
    const t = e.selRect,
      a = o(t.minF) - 15,
      n = o(t.maxF) + 15;
    d += `<rect x="${a}" y="${r - 14}" width="${n - a}" height="178" rx="10" fill="${t.col}" fill-opacity=".2" stroke="${t.col}" stroke-width="2"/>`;
  }
  e.selSet && (c = e.selSet);
  for (let n = 0; n < 6; n++)
    for (let i = 0; i <= a; i++) {
      const a = TUNING[n] + i,
        s = t[a % 12];
      if (!s) continue;
      const l = c && !c.has(n + "," + i);
      if (e.hideOut && l) continue;
      const u = e.lab ? e.lab(s, n, i, l) : dotLabel(s);
      d += `<g data-midi="${a}" data-pos="${n},${i}" style="cursor:pointer" opacity="${l ? 0.25 : 1}">${dot(o(i), r + 30 * (5 - n), "root" === s.cat ? 13 : 11, s, u, !0)}</g>`;
    }
  return (
    (d += "</svg>"),
    a <= 12 || e.noSplit
      ? d
      : nkOut(d, {
          W: s,
          H: l,
          L: n,
          w11: 550,
          w12: 596,
          ys: [0, 1, 2, 3, 4, 5].map((t) => r + 30 * (5 - t)),
          lx: 8,
        })
  );
}
function wedge(t, e, a, n) {
  const i = (t, e) => [
      (170 + t * Math.cos((e * Math.PI) / 180)).toFixed(2),
      (170 + t * Math.sin((e * Math.PI) / 180)).toFixed(2),
    ],
    [r, s] = i(e, a),
    [l, o] = i(e, n),
    [d, c] = i(t, n),
    [u, m] = i(t, a);
  return `M${r} ${s}A${e} ${e} 0 0 1 ${l} ${o}L${d} ${c}A${t} ${t} 0 0 0 ${u} ${m}Z`;
}
function circle() {
  const t = pcOf(st.key),
    e = st.key.minor
      ? MIN.findIndex((e) => pcOf(e) === t)
      : MAJ.findIndex((e) => pcOf(e) === t),
    a = new Set([(e + 11) % 12, e, (e + 1) % 12]),
    n = pcOf(st.root);
  let i =
    '<svg viewBox="0 0 340 340" width="340" height="340" role="img" aria-label="Beşli çemberi">';
  for (let t = 0; t < 12; t++) {
    const r = 30 * t - 90,
      s = r - 15,
      l = r + 15,
      o = !st.key.minor && t === e,
      d = st.key.minor && t === e,
      c = "maj" === st.type && pcOf(MAJ[t]) === n,
      u = "m" === st.type && pcOf(MIN[t]) === n,
      m = o ? "var(--sel)" : a.has(t) ? "var(--root)" : "var(--surface)",
      p = d ? "var(--sel)" : a.has(t) ? "var(--root)" : "var(--surface)",
      k = o ? 1 : a.has(t) ? 0.28 : 1,
      f = d ? 1 : a.has(t) ? 0.2 : 1;
    i += `<g data-key="maj|${t}" style="cursor:pointer"><path d="${wedge(112, 164, s, l)}" fill="${m}" fill-opacity="${k}" stroke="${c ? "var(--root)" : "var(--line)"}" stroke-width="${c ? 3 : 1}"/>`;
    const b = (t) => (170 + t * Math.cos((r * Math.PI) / 180)).toFixed(1),
      A = (t) => (170 + t * Math.sin((r * Math.PI) / 180)).toFixed(1);
    ((i += `<text x="${b(142)}" y="${A(142) + 6}" text-anchor="middle" font-size="19" font-weight="700" fill="${o ? "var(--selInk)" : "var(--ink)"}" pointer-events="none">${nn(MAJ[t])}</text>`),
      (i += `<text x="${b(122)}" y="${A(122) + 4}" text-anchor="middle" font-size="9.5" fill="${o ? "var(--selInk)" : "var(--muted)"}" pointer-events="none">${SIG[t].replace(" diyez", "♯").replace(" bemol", "♭").replace("işaretsiz", "–")}</text></g>`),
      (i += `<g data-key="min|${t}" style="cursor:pointer"><path d="${wedge(66, 112, s, l)}" fill="${p}" fill-opacity="${f}" stroke="${u ? "var(--root)" : "var(--line)"}" stroke-width="${u ? 3 : 1}"/>`),
      (i += `<text x="${b(89)}" y="${A(89) + 5}" text-anchor="middle" font-size="14" font-weight="700" fill="${d ? "var(--selInk)" : "var(--ink)"}" pointer-events="none">${nn(MIN[t])}m</text></g>`));
  }
  const r = MAJ[e],
    s = MIN[e];
  return (
    (i += '<circle cx="170" cy="170" r="64" fill="var(--bg)"/>'),
    (i += `<text x="170" y="160" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">${st.key.minor ? nn(s) + " minör" : nn(r) + " majör"}</text>`),
    (i += `<text x="170" y="180" text-anchor="middle" font-size="12.5" fill="var(--muted)">${SIG[e]}</text>`),
    (i += `<text x="170" y="198" text-anchor="middle" font-size="12" fill="var(--muted)">ilgili: ${st.key.minor ? nn(r) : nn(s) + "m"}</text>`),
    i + "</svg>"
  );
}
function diatonic() {
  const t = st.key.minor ? DIA_MIN : DIA_MAJ;
  return t.s.map((e, a) => {
    const n = spell(st.key, a + 1, e),
      i = TYPES.find((e) => e.id === t.t[a]);
    return { rn: t.r[a], note: n, type: t.t[a], sym: nn(n) + i.sym };
  });
}
const bufCache = {};
function aSess(t) {
  try {
    navigator.audioSession &&
      navigator.audioSession.type !== t &&
      (navigator.audioSession.type = t);
  } catch (t) {}
}
function micAny() {
  return !!(
    (void 0 !== RF && RF.stream) ||
    (void 0 !== FX && FX.live) ||
    (void 0 !== LP && LP.stream) ||
    (void 0 !== DN && DN.stream) ||
    (void 0 !== tu && tu.stream)
  );
}
function micOn() {
  aSess("play-and-record");
}
function micOff() {
  aSess(micAny() ? "play-and-record" : "playback");
}
function ac() {
  return (
    ctx ||
      (micAny() || aSess("playback"),
      (ctx = new (window.AudioContext || window.webkitAudioContext)())),
    ("suspended" !== ctx.state && "interrupted" !== ctx.state) || ctx.resume(),
    ctx
  );
}
function ksBuf(t) {
  const e = ac();
  if (!bufCache[t]) {
    const a = 440 * Math.pow(2, (t - 69) / 12),
      n = e.sampleRate,
      i = Math.floor(2.4 * n),
      r = e.createBuffer(1, i, n),
      s = r.getChannelData(0),
      l = Math.max(2, Math.round(n / a)),
      o = new Float32Array(l);
    let d = 0;
    for (let t = 0; t < l; t++)
      ((d = 0.5 * d + 0.5 * (2 * Math.random() - 1)), (o[t] = d));
    let c = 0;
    for (let t = 0; t < i; t++) {
      const e = (c + 1) % l,
        a = o[c];
      ((o[c] = 0.498 * (o[c] + o[e])), (s[t] = a), (c = e));
    }
    bufCache[t] = r;
  }
  return bufCache[t];
}
function pluck(t, e, a) {
  const n = ac(),
    i = n.createBufferSource();
  i.buffer = ksBuf(t);
  const r = n.createGain();
  ((r.gain.value = void 0 === a ? 0.32 : a),
    i.connect(r).connect(n.destination),
    i.start(n.currentTime + (e || 0)),
    setTimeout(() => pulse(t), Math.max(0, 1e3 * (e || 0)) + 25));
}
function pulse(t) {
  document.querySelectorAll(`[data-midi="${t}"]`).forEach((t) => {
    (t.classList.remove("pulse"),
      t.getBoundingClientRect(),
      t.classList.add("pulse"),
      t.addEventListener("animationend", () => t.classList.remove("pulse"), {
        once: !0,
      }));
  });
}
function refTone(t, e) {
  const a = ac(),
    n = a.currentTime,
    i = a.createGain();
  (i.gain.setValueAtTime(1e-4, n),
    i.gain.exponentialRampToValueAtTime(0.28, n + 0.03),
    i.gain.setValueAtTime(0.28, n + 2),
    i.gain.exponentialRampToValueAtTime(1e-4, n + 2.6),
    i.connect(a.destination),
    [
      [1, 1],
      [2, 0.45],
      [3, 0.2],
      [4, 0.1],
    ].forEach(([e, r]) => {
      const s = a.createOscillator();
      ((s.type = "sine"), (s.frequency.value = t * e));
      const l = a.createGain();
      ((l.gain.value = r),
        s.connect(l).connect(i),
        s.start(n),
        s.stop(n + 2.7));
    }),
    pulse(e));
}
function strum(t) {
  let e = 0;
  t.forEach((t, a) => {
    t >= 0 && (pluck(TUNING[a] + t, 0.045 * e), e++);
  });
}
function playRun(t) {
  const e = [...t].sort((t, e) => t - e);
  e.concat(e.slice(0, -1).reverse()).forEach((t, e) => pluck(t, 0.2 * e));
}
function enh(t) {
  const e = t.note.a,
    a = t.note.l;
  return Math.abs(e) > 1 ||
    (2 === a && 1 === e) ||
    (6 === a && 1 === e) ||
    (3 === a && -1 === e) ||
    (0 === a && -1 === e)
    ? ` (= ${SIMPLE[t.pc]})`
    : "";
}
const PLAY_ICON =
    '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 1.8v12.4L14 8z" fill="currentColor"/></svg>',
  seg = (t) =>
    `<div class="seg" role="group" aria-label="Noktalarda ne yazsın">${(t
      ? [["finger", "Parmak"]]
      : []
    )
      .concat([
        ["interval", "Aralık"],
        ["note", "Nota"],
      ])
      .map(
        ([t, e]) =>
          `<button data-mode="${t}" aria-pressed="${st.mode === t}">${e}</button>`,
      )
      .join("")}</div>`,
  FXP = {
    comp: {
      ex: "Klasik örnekler: MXR Dyna Comp, Ross Compressor",
      n: "Kompresör",
      g: "Dinamik",
      c: "--fifth",
      d: "Yüksek sesleri bastırıp alçak sesleri öne çıkarır: ses daha eşit duyulur, notalar daha uzun çınlar. Vuruşun ilk anındaki sertlik yumuşar. Zarf grafiğinde etkisi en iyi görünür.",
      p: {
        thr: [-60, 0, -30, "Eşik", "dB"],
        ratio: [1, 20, 6, "Oran", ":1"],
        att: [1, 100, 8, "Atak", "ms"],
        lvl: [0, 18, 6, "Seviye", "dB"],
      },
    },
    wah: {
      ex: "Klasik örnek: Dunlop Cry Baby",
      n: "Wah",
      g: "Süzgeç",
      c: "--ext",
      d: 'Dar bir frekans bölgesini öne çıkarıp onu aşağı yukarı kaydırır; "va-va" sesi buradan gelir. Gerçek pedalda ayakla, burada konum düğmesiyle ya da otomatik olarak.',
      p: {
        pos: [0, 1, 0.5, "Pedal konumu", ""],
        rate: [0, 6, 0, "Otomatik hız", "Hz"],
      },
    },
    boost: {
      ex: "Klasik örnekler: Xotic EP Booster, MXR Micro Amp",
      n: "Boost",
      g: "Kazanç",
      c: "--root",
      d: "Sesi bozmadan yükseltir. Solo için ses seviyesini artırmakta ya da arkasındaki drive pedalını daha çok zorlamakta kullanılır.",
      p: { gain: [0, 18, 9, "Kazanç", "dB"] },
    },
    od: {
      ex: "<b>Kırpma:</b> yumuşak · <b>Ses:</b> sıcak, dinamik, amfiye yakın · Klasik örnekler: Ibanez Tube Screamer (TS808/TS9), Boss SD-1, Klon Centaur",
      n: "Overdrive",
      g: "Kazanç",
      c: "--third",
      d: "Sesi yumuşakça doyurur: dalganın tepeleri yuvarlanarak kırpılır. Hafif çalınca temize yakın, sert çalınca çatlak duyulur. Blues ve klasik rock.",
      p: {
        drive: [1, 20, 3, "Drive", ""],
        tone: [800, 8e3, 3500, "Ton", "Hz"],
        lvl: [0, 1, 0.6, "Seviye", ""],
      },
    },
    dist: {
      ex: "<b>Kırpma:</b> sert · <b>Ses:</b> agresif, sıkı, sıkışmış · Klasik örnekler: Boss DS-1, ProCo RAT",
      n: "Distortion",
      g: "Kazanç",
      c: "--root",
      d: "Overdrive'dan daha sert ve yoğun kırpma: dalga neredeyse kareye döner, ses sıkışır. Rock ve metal ritimleri.",
      p: {
        drive: [5, 150, 50, "Drive", ""],
        tone: [800, 8e3, 3e3, "Ton", "Hz"],
        lvl: [0, 1, 0.35, "Seviye", ""],
      },
    },
    fuzz: {
      ex: "<b>Kırpma:</b> aşırı · <b>Ses:</b> kalın, yünlü, doymuş · Klasik örnekler: Fuzz Face, Big Muff, Tone Bender",
      n: "Fuzz",
      g: "Kazanç",
      c: "--seventh",
      d: "En aşırı kırpma: kare dalgaya yakın, vızıldayan, kalın bir ses. 60'ların psikedelik rock'ı ve stoner rock.",
      p: {
        drive: [20, 300, 120, "Fuzz", ""],
        tone: [500, 6e3, 2e3, "Ton", "Hz"],
        lvl: [0, 1, 0.3, "Seviye", ""],
      },
    },
    eq: {
      ex: "Klasik örnekler: Boss GE-7, MXR 10-band EQ",
      n: "EQ",
      g: "Süzgeç",
      c: "--muted",
      d: "Belirli frekans bölgelerini yükseltir ya da azaltır. Frekans grafiğinde etkisini doğrudan görürsün.",
      p: {
        lo: [-12, 12, 0, "Bas (100 Hz)", "dB"],
        mid: [-12, 12, 0, "Orta (800 Hz)", "dB"],
        hi: [-12, 12, 0, "Tiz (3 kHz)", "dB"],
      },
    },
    chorus: {
      ex: "Klasik örnek: Boss CE-2",
      n: "Chorus",
      g: "Modülasyon",
      c: "--third",
      d: "Sesin hafif geciktirilmiş ve perdesi dalgalanan bir kopyasını ekler; sanki iki gitar birlikte çalıyormuş gibi genişler.",
      p: {
        rate: [0.1, 3, 0.8, "Hız", "Hz"],
        depth: [0, 1, 0.5, "Derinlik", ""],
        mix: [0, 1, 0.5, "Islak / kuru", ""],
      },
    },
    flanger: {
      ex: "Klasik örnekler: MXR M117, Electro-Harmonix Electric Mistress",
      n: "Flanger",
      g: "Modülasyon",
      c: "--fifth",
      d: "Çok kısa, dalgalanan bir gecikme ve geri besleme: jet uçağı gibi süzülen bir ses.",
      p: {
        rate: [0.05, 2, 0.25, "Hız", "Hz"],
        fb: [0, 0.9, 0.6, "Geri besleme", ""],
        mix: [0, 1, 0.5, "Islak / kuru", ""],
      },
    },
    phaser: {
      ex: "Klasik örnekler: MXR Phase 90, Electro-Harmonix Small Stone",
      n: "Phaser",
      g: "Modülasyon",
      c: "--seventh",
      d: "Frekans grafiğinde yavaşça kayan çukurlar oluşturur; dönen, su gibi bir ses.",
      p: {
        rate: [0.05, 3, 0.5, "Hız", "Hz"],
        depth: [0, 1, 0.7, "Derinlik", ""],
        mix: [0, 1, 0.5, "Islak / kuru", ""],
      },
    },
    trem: {
      ex: "Klasik örnekler: amfilerdeki tremolo devresi, Boss TR-2",
      n: "Tremolo",
      g: "Modülasyon",
      c: "--ext",
      d: "Sesin yüksekliğini düzenli aralıklarla açıp kısar. Zarf grafiğinde dalgalanmayı görürsün. Kopya eklemediği için ıslak/kuru ayarı yoktur.",
      p: {
        rate: [0.5, 12, 5, "Hız", "Hz"],
        depth: [0, 1, 0.6, "Derinlik", ""],
      },
    },
    delay: {
      ex: "Klasik örnekler: Boss DD-3, Electro-Harmonix Memory Man",
      n: "Delay",
      g: "Zaman",
      c: "--fifth",
      d: "Sesin tekrarlarını ekler (yankı). Tekrarlar arasındaki süre ve kaç kez tekrarlandığı ayarlanır.",
      p: {
        time: [0.05, 1, 0.35, "Süre", "s"],
        fb: [0, 0.85, 0.35, "Tekrar", ""],
        mix: [0, 1, 0.35, "Islak / kuru", ""],
      },
    },
    reverb: {
      ex: "Klasik örnekler: amfilerdeki yay (spring) reverb, Boss RV serisi",
      n: "Reverb",
      g: "Zaman",
      c: "--third",
      d: "Bir odanın ya da salonun yansımalarını taklit eder; ses bir mekânın içinde çalınıyormuş gibi duyulur.",
      p: {
        size: [0.3, 5, 2, "Oda büyüklüğü", "s"],
        mix: [0, 1, 0.3, "Islak / kuru", ""],
      },
    },
  },
  FXI = {
    comp: "M2 14 Q6 2 10 14 T18 14 L22 14 Q24 9 26 14 T30 14 Q32 9 34 14 T38 14 Q40 9 42 14 T46 14 Q48 9 50 14 T54 14 Q56 9 58 14",
    wah: "M2 20 Q12 20 18 14 Q22 4 26 14 Q30 20 40 20 Q46 20 50 16 Q54 10 58 16",
    boost:
      "M2 14 Q6 8 10 14 T18 14 M22 14 Q27 2 32 14 T42 14 Q47 2 52 14 T58 14",
    od: "M2 14 C3 4 9 4 10 4 C11 4 13 4 14 14 C15 24 17 24 18 24 C19 24 25 24 26 14 C27 4 33 4 34 4 C35 4 37 4 38 14 C39 24 41 24 42 24 C43 24 49 24 50 14 C51 4 57 4 58 4",
    dist: "M2 14 L4 4 L7 7 L10 3 L12 14 L14 24 L17 21 L20 25 L22 14 L24 4 L27 7 L30 3 L32 14 L34 24 L37 21 L40 25 L42 14 L44 4 L47 7 L50 3 L52 14 L54 24 L57 21",
    fuzz: "M2 24 L2 4 L12 4 L12 24 L22 24 L22 4 L32 4 L32 24 L42 24 L42 4 L52 4 L52 24 L58 24",
    eq: "M2 18 Q14 18 20 12 Q26 4 32 12 Q38 20 46 16 Q52 13 58 14",
    chorus:
      "M2 14 Q7 4 12 14 T22 14 T32 14 T42 14 T52 14 M4 14 Q9 7 14 14 T24 14 T34 14 T44 14 T54 14",
    flanger:
      "M2 14 Q4 4 6 14 T10 14 Q13 6 16 14 T22 14 Q26 8 30 14 T38 14 Q43 9 48 14 T58 14",
    phaser:
      "M2 14 Q6 4 10 14 T18 14 Q22 8 26 14 T34 14 Q38 4 42 14 T50 14 Q54 8 58 14",
    trem: "M2 14 Q3 8 4 14 T6 14 Q7 4 8 14 T10 14 Q11 8 12 14 M16 14 Q17 10 18 14 T20 14 M24 14 Q25 8 26 14 T28 14 Q29 4 30 14 T32 14 Q33 8 34 14 M38 14 Q39 10 40 14 T42 14 M46 14 Q47 8 48 14 T50 14 Q51 4 52 14 T54 14 Q55 8 56 14",
    delay:
      "M2 14 Q4 3 6 14 T10 14 M18 14 Q20 7 22 14 T26 14 M34 14 Q36 10 38 14 T42 14 M50 14 Q52 12 54 14 T58 14",
    reverb:
      "M2 14 L3 3 L4 24 L5 5 L6 22 L7 7 L8 21 L9 8 L10 20 L11 9 L12 19 L14 10 L16 18 L18 11 L20 17 L23 12 L26 16 L30 13 L34 15 L40 14 L58 14",
  };
function fxIcon(t) {
  return `<svg class="picon" viewBox="0 0 60 28" width="60" height="28" aria-hidden="true"><path d="${FXI[t]}" fill="none" stroke="var(${FXP[t].c})" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
}
const FX_ORDER = [
    "comp",
    "wah",
    "boost",
    "od",
    "dist",
    "fuzz",
    "eq",
    "chorus",
    "flanger",
    "phaser",
    "trem",
    "delay",
    "reverb",
  ],
  FXS = {
    sine: { n: "Saf ton (test)", len: 2.4 },
    pluck: { n: "Tek vuruş", len: 2.6 },
    note: { n: "Tek nota", len: 2.8 },
    chord: { n: "Akor", len: 3.2 },
    riff: { n: "Rif", len: 2.8 },
    arp: { n: "Arpej", len: 2.6 },
    lead: { n: "Solo", len: 2.4 },
  },
  FX_PRE = {
    clean: { n: "Temiz", on: { reverb: { mix: 0.2 } } },
    blues: {
      n: "Blues",
      on: {
        comp: { thr: -28, ratio: 4 },
        od: { drive: 4, tone: 3500, lvl: 0.6 },
        reverb: { mix: 0.25 },
      },
    },
    rock: {
      n: "Klasik rock",
      on: {
        dist: { drive: 55 },
        delay: { time: 0.32, fb: 0.25, mix: 0.2 },
        reverb: { mix: 0.2 },
      },
    },
    grunge: {
      n: "Grunge",
      on: { fuzz: { drive: 160 }, chorus: { mix: 0.35 } },
    },
    funk: {
      n: "Funk",
      on: { comp: { thr: -36, ratio: 8 }, wah: { rate: 2.2 } },
    },
    ambient: {
      n: "Ambient",
      on: {
        chorus: { mix: 0.4 },
        delay: { time: 0.5, fb: 0.6, mix: 0.45 },
        reverb: { size: 4.5, mix: 0.5 },
      },
    },
  },
  FX = {
    built: !1,
    inp: null,
    pre: null,
    post: null,
    out: null,
    nodes: {},
    playing: !1,
    srcs: [],
    timer: 0,
    live: null,
    liveSrc: null,
    raf: 0,
    envPre: [],
    envPost: [],
  };
function fxDefaults() {
  const t = {};
  for (const e in FXP) {
    t[e] = { on: !1 };
    for (const a in FXP[e].p) t[e][a] = FXP[e].p[a][2];
  }
  return t;
}
function fxInit() {
  if (!st.fxp) {
    ((st.fxp = fxDefaults()), (st.fxo = FX_ORDER.slice()));
    try {
      const t = JSON.parse(localStorage.getItem("fxlab") || "{}");
      if (
        (Array.isArray(t.o) &&
          t.o.length === FX_ORDER.length &&
          FX_ORDER.every((e) => t.o.includes(e)) &&
          (st.fxo = t.o),
        t.p)
      )
        for (const e in st.fxp)
          if (t.p[e])
            for (const a in st.fxp[e]) {
              const n = t.p[e][a];
              if ("on" === a) st.fxp[e].on = !!n;
              else if ("number" == typeof n) {
                const t = FXP[e].p[a];
                st.fxp[e][a] = Math.min(t[1], Math.max(t[0], n));
              }
            }
    } catch (t) {}
    (FXS[st.fxs] || (st.fxs = "sine"),
      void 0 === st.fxloop && (st.fxloop = !0),
      st.fxab || (st.fxab = "on"),
      st.fxg || (st.fxg = "wave"));
  }
}
function fxSave() {
  try {
    localStorage.setItem("fxlab", JSON.stringify({ o: st.fxo, p: st.fxp }));
  } catch (t) {}
}
function fxCurve(t, e, a) {
  if ("od" === t) return Math.tanh(e * a) / Math.tanh(e);
  if ("dist" === t) {
    const t = Math.max(-1.25, Math.min(1.25, e * a));
    return Math.tanh(1.6 * t) / Math.tanh(2);
  }
  const n = e * a;
  let i = n > 0 ? 1 - Math.exp(-n) : 0.85 * -(1 - Math.exp(0.6 * n));
  return Math.sign(i) * Math.min(1, 1.15 * Math.abs(i));
}
function fxShaper(t, e) {
  const a = 2048,
    n = new Float32Array(a);
  for (let i = 0; i < a; i++) n[i] = fxCurve(t, e, (i / (a - 1)) * 2 - 1);
  return n;
}
function fxIR(t, e) {
  const a = Math.max(1, Math.floor(t.sampleRate * e)),
    n = t.createBuffer(2, a, t.sampleRate);
  for (let t = 0; t < 2; t++) {
    const e = n.getChannelData(t);
    for (let t = 0; t < a; t++)
      e[t] = (2 * Math.random() - 1) * Math.pow(1 - t / a, 3);
  }
  return n;
}
function fxLFO(t, e) {
  const a = t.createOscillator();
  return ((a.frequency.value = e), a.start(), a);
}
function fxMix(t, e, a, n) {
  const i = t.createGain(),
    r = t.createGain(),
    s = t.createGain();
  return (
    e.connect(r).connect(i),
    e.connect(a),
    n.connect(s).connect(i),
    { out: i, dry: r, wet: s }
  );
}
function fxMake(t, e) {
  const a = e.createGain(),
    n = (t, a) => t.setTargetAtTime(a, e.currentTime, 0.02),
    i = (t) => Math.pow(10, t / 20);
  if ("comp" === t) {
    const t = e.createDynamicsCompressor();
    t.knee.value = 6;
    const r = e.createGain();
    return (
      a.connect(t).connect(r),
      {
        inp: a,
        out: r,
        cp: t,
        set: (e) => {
          (n(t.threshold, e.thr),
            n(t.ratio, e.ratio),
            n(t.attack, e.att / 1e3),
            (t.release.value = 0.15),
            n(r.gain, i(e.lvl)));
        },
      }
    );
  }
  if ("boost" === t) {
    const t = e.createGain();
    return (a.connect(t), { inp: a, out: t, set: (e) => n(t.gain, i(e.gain)) });
  }
  if ("od" === t || "dist" === t || "fuzz" === t) {
    const i = e.createBiquadFilter();
    ((i.type = "highpass"), (i.frequency.value = "od" === t ? 220 : 90));
    const r = e.createWaveShaper();
    r.oversample = "4x";
    const s = e.createBiquadFilter();
    s.type = "lowpass";
    const l = e.createBiquadFilter();
    ((l.type = "peaking"),
      (l.frequency.value = 800),
      (l.gain.value = "od" === t ? 4 : "dist" === t ? -3 : 0));
    const o = e.createGain();
    a.connect(i).connect(r).connect(l).connect(s).connect(o);
    let d = null;
    return {
      inp: a,
      out: o,
      set: (e) => {
        (e.drive !== d && ((r.curve = fxShaper(t, e.drive)), (d = e.drive)),
          n(s.frequency, e.tone),
          n(o.gain, e.lvl));
      },
    };
  }
  if ("eq" === t) {
    const t = e.createBiquadFilter(),
      i = e.createBiquadFilter(),
      r = e.createBiquadFilter();
    return (
      (t.type = "lowshelf"),
      (t.frequency.value = 100),
      (i.type = "peaking"),
      (i.frequency.value = 800),
      (i.Q.value = 1),
      (r.type = "highshelf"),
      (r.frequency.value = 3e3),
      a.connect(t).connect(i).connect(r),
      {
        inp: a,
        out: r,
        set: (e) => {
          (n(t.gain, e.lo), n(i.gain, e.mid), n(r.gain, e.hi));
        },
      }
    );
  }
  if ("wah" === t) {
    const t = e.createBiquadFilter();
    ((t.type = "bandpass"), (t.Q.value = 4.5));
    const i = e.createGain();
    i.gain.value = 3.2;
    const r = e.createGain(),
      s = e.createGain();
    ((s.gain.value = 0.12),
      a.connect(t).connect(i).connect(r),
      a.connect(s).connect(r));
    const l = fxLFO(e, 1),
      o = e.createGain();
    return (
      (o.gain.value = 0),
      l.connect(o).connect(t.frequency),
      {
        inp: a,
        out: r,
        set: (e) => {
          e.rate > 0
            ? (n(t.frequency, 900),
              (l.frequency.value = e.rate),
              n(o.gain, 620))
            : (n(o.gain, 0), n(t.frequency, 350 * Math.pow(6.3, e.pos)));
        },
      }
    );
  }
  if ("chorus" === t || "flanger" === t) {
    const i = e.createDelay(0.1),
      r = e.createGain();
    ((r.gain.value = 0), i.connect(r).connect(i));
    const s = fxMix(e, a, i, i),
      l = fxLFO(e, 1),
      o = e.createGain();
    return (
      l.connect(o).connect(i.delayTime),
      {
        inp: a,
        out: s.out,
        set: (e) => {
          const a = "chorus" === t;
          ((i.delayTime.value = a ? 0.018 : 0.003),
            (l.frequency.value = e.rate),
            n(o.gain, a ? 0.004 * e.depth : 0.0025),
            n(r.gain, a ? 0 : e.fb),
            n(s.wet.gain, e.mix),
            n(s.dry.gain, 1 - 0.5 * e.mix));
        },
      }
    );
  }
  if ("phaser" === t) {
    const t = [0, 1, 2, 3].map(() => {
      const t = e.createBiquadFilter();
      return (
        (t.type = "allpass"),
        (t.frequency.value = 900),
        (t.Q.value = 0.7),
        t
      );
    });
    t.reduce((t, e) => (t.connect(e), e));
    const i = fxMix(e, a, t[0], t[3]),
      r = fxLFO(e, 0.5),
      s = e.createGain();
    return (
      r.connect(s),
      t.forEach((t) => s.connect(t.frequency)),
      {
        inp: a,
        out: i.out,
        set: (t) => {
          ((r.frequency.value = t.rate),
            n(s.gain, 750 * t.depth),
            n(i.wet.gain, t.mix),
            n(i.dry.gain, 1 - 0.5 * t.mix));
        },
      }
    );
  }
  if ("trem" === t) {
    const t = e.createGain();
    a.connect(t);
    const i = fxLFO(e, 5),
      r = e.createGain();
    return (
      i.connect(r).connect(t.gain),
      {
        inp: a,
        out: t,
        set: (e) => {
          ((i.frequency.value = e.rate),
            n(t.gain, 1 - e.depth / 2),
            n(r.gain, e.depth / 2));
        },
      }
    );
  }
  if ("delay" === t) {
    const t = e.createDelay(1.5),
      i = e.createGain(),
      r = e.createBiquadFilter();
    ((r.type = "lowpass"),
      (r.frequency.value = 3500),
      t.connect(r).connect(i).connect(t));
    const s = fxMix(e, a, t, t);
    return {
      inp: a,
      out: s.out,
      set: (e) => {
        (n(t.delayTime, e.time),
          n(i.gain, e.fb),
          n(s.wet.gain, e.mix),
          (s.dry.gain.value = 1));
      },
    };
  }
  if ("reverb" === t) {
    const t = e.createConvolver();
    let i = null,
      r = 0;
    const s = fxMix(e, a, t, t);
    return {
      inp: a,
      out: s.out,
      set: (a) => {
        (a.size !== i &&
          ((i = a.size),
          clearTimeout(r),
          (r = setTimeout(
            () => {
              t.buffer = fxIR(e, a.size);
            },
            null === i ? 0 : 150,
          )),
          t.buffer || (t.buffer = fxIR(e, a.size))),
          n(s.wet.gain, 1.4 * a.mix),
          (s.dry.gain.value = 1));
      },
    };
  }
}
function fxBuild() {
  if (FX.built) return;
  fxInit();
  const t = ac();
  ((FX.inp = t.createGain()),
    (FX.pre = t.createAnalyser()),
    (FX.post = t.createAnalyser()),
    [FX.pre, FX.post].forEach((t) => {
      ((t.fftSize = 2048), (t.smoothingTimeConstant = 0.6));
    }),
    (FX.out = t.createGain()),
    (FX.out.gain.value = 0.9));
  const e = t.createDynamicsCompressor();
  ((e.threshold.value = -4),
    (e.ratio.value = 20),
    (e.attack.value = 0.002),
    (e.release.value = 0.1),
    FX.post.connect(FX.out).connect(e).connect(t.destination));
  for (const e in FXP)
    ((FX.nodes[e] = fxMake(e, t)), FX.nodes[e].set(st.fxp[e]));
  ((FX.built = !0), fxWire());
}
function fxWire() {
  if (!FX.built) return;
  (FX.inp.disconnect(), FX.inp.connect(FX.pre));
  for (const t in FX.nodes) FX.nodes[t].out.disconnect();
  let t = FX.inp;
  ("off" !== st.fxab &&
    st.fxo.forEach((e) => {
      st.fxp[e].on && (t.connect(FX.nodes[e].inp), (t = FX.nodes[e].out));
    }),
    t.connect(FX.post));
}
function fxNote(t, e, a, n) {
  const i = ac(),
    r = i.createBufferSource();
  r.buffer = ksBuf(t);
  const s = i.createGain();
  (s.gain.setValueAtTime(a, e),
    r.connect(s).connect(FX.inp),
    r.start(e),
    n &&
      (s.gain.setValueAtTime(a, e + n),
      s.gain.exponentialRampToValueAtTime(0.001, e + n + 0.05),
      r.stop(e + n + 0.07)),
    FX.srcs.push(r),
    (r.onended = () => {
      const t = FX.srcs.indexOf(r);
      t >= 0 && FX.srcs.splice(t, 1);
    }));
}
function fxSample(t) {
  const e = st.fxs;
  if ("sine" !== e)
    if ("pluck" !== e)
      if ("note" === e) fxNote(57, t, 0.4);
      else if ("chord" === e)
        [40, 47, 52, 56, 59, 64].forEach((e, a) =>
          fxNote(e, t + 0.018 * a, 0.2),
        );
      else if ("riff" === e) {
        for (let e = 0; e < 6; e++)
          [40, 47, 52].forEach((a) => fxNote(a, t + 0.16 * e, 0.22, 0.09));
        ([40, 47, 52].forEach((e, a) => fxNote(e, t + 1 + 0.01 * a, 0.22)),
          [43, 50, 55].forEach((e, a) => fxNote(e, t + 1.75 + 0.01 * a, 0.22)));
      } else
        "arp" === e
          ? [45, 52, 57, 60, 64, 60, 57, 52].forEach((e, a) =>
              fxNote(e, t + 0.2 * a, 0.3),
            )
          : [69, 72, 74, 76, 74, 72, 69, 67].forEach((e, a) =>
              fxNote(e, t + 0.18 * a, 0.32, 7 === a ? 0 : 0.3),
            );
    else fxNote(52, t, 0.45, 0.15);
  else if (!FX.osc) {
    const e = ac();
    ((FX.osc = e.createOscillator()),
      (FX.osc.frequency.value = 196),
      (FX.oscG = e.createGain()),
      (FX.oscG.gain.value = 0.5),
      FX.osc.connect(FX.oscG).connect(FX.inp),
      FX.osc.start(t));
  }
}
function fxPlay() {
  (fxBuild(), FX.live && fxLiveStop(), fxMonApply());
  const t = ac();
  ((FX.playing = !0),
    fxSample(t.currentTime + 0.05),
    clearInterval(FX.timer),
    (FX.timer = setInterval(() => {
      FX.playing &&
        (st.fxloop ? fxSample(ac().currentTime + 0.02) : fxStopPlay());
    }, 1e3 * FXS[st.fxs].len)),
    fxLoop());
}
function fxStopPlay() {
  if (FX.osc) {
    try {
      (FX.osc.stop(), FX.osc.disconnect());
    } catch (t) {}
    FX.osc = null;
  }
  ((FX.playing = !1),
    clearInterval(FX.timer),
    FX.srcs.slice().forEach((t) => {
      try {
        t.stop();
      } catch (t) {}
    }),
    (FX.srcs = []),
    (FX.envPre = []),
    (FX.envPost = []),
    fxBtn(),
    fxDraw());
}
async function fxLiveStart() {
  (fxBuild(), fxStopPlay());
  try {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia)
      throw new Error("nomedia");
    micOn();
    try {
      FX.live = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: !1,
          noiseSuppression: !1,
          autoGainControl: !1,
        },
      });
    } catch (t) {
      throw (micOff(), t);
    }
    ((FX.liveSrc = ac().createMediaStreamSource(FX.live)),
      FX.liveG ||
        ((FX.liveG = ac().createGain()),
        (FX.liveG.gain.value = st.fxInG || 4),
        FX.liveG.connect(FX.inp)),
      FX.liveSrc.connect(FX.liveG),
      (FX.hot = 0),
      fxMonApply(),
      fxLoop());
  } catch (t) {
    ((FX.live = null),
      micOff(),
      toast("Mikrofona erişilemedi. Tarayıcı iznini kontrol et."));
  }
  render();
}
function fxMonApply() {
  FX.built &&
    FX.out.gain.setTargetAtTime(
      FX.live && !st.fxMon ? 0 : 0.9,
      ac().currentTime,
      0.02,
    );
}
function fxLiveStop() {
  if (((FX.hot = 0), FX.liveSrc)) {
    try {
      FX.liveSrc.disconnect();
    } catch (t) {}
    FX.liveSrc = null;
  }
  (FX.live && (FX.live.getTracks().forEach((t) => t.stop()), (FX.live = null)),
    micOff(),
    fxMonApply());
}
function fxStop() {
  (fxStopPlay(), fxLiveStop());
}
function fxBtn() {
  const t = document.getElementById("fxPlayBtn");
  t && (t.innerHTML = FX.playing ? "■ Durdur" : PLAY_ICON + "Çal");
}
function fxCss(t) {
  return (
    getComputedStyle(document.documentElement).getPropertyValue(t).trim() ||
    "#888"
  );
}
function fxGuard() {
  if (!FX.live || !st.fxMon || !FX.post) return;
  const t = FX.post.fftSize,
    e = FX.gb && FX.gb.length === t ? FX.gb : (FX.gb = new Float32Array(t));
  FX.post.getFloatTimeDomainData(e);
  let a = 0;
  for (let n = 0; n < t; n++) a += e[n] * e[n];
  ((a = Math.sqrt(a / t)),
    (FX.hot = a > 0.3 ? (FX.hot || 0) + 1 : Math.max(0, (FX.hot || 0) - 2)),
    FX.hot > 45 &&
      ((FX.hot = 0),
      (st.fxMon = !1),
      fxMonApply(),
      toast(
        "Geri besleme (ıslık) algılandı, ses kapatıldı. Kulaklık takıp yeniden aç.",
      ),
      render()));
}
function fxLoop() {
  cancelAnimationFrame(FX.raf);
  const t = () => {
    (fxGuard(),
      fxDraw(),
      (FX.playing || FX.live) && (FX.raf = requestAnimationFrame(t)));
  };
  FX.raf = requestAnimationFrame(t);
}
function fxDraw() {
  const t = document.getElementById("fxCanvas");
  if (!t) return;
  const e = window.devicePixelRatio || 1,
    a = t.clientWidth,
    n = t.clientHeight;
  t.width !== Math.round(a * e) &&
    ((t.width = Math.round(a * e)), (t.height = Math.round(n * e)));
  const i = t.getContext("2d");
  (i.setTransform(e, 0, 0, e, 0, 0), i.clearRect(0, 0, a, n));
  const r = fxCss("--fifth"),
    s = fxCss("--root"),
    l = fxCss("--line"),
    o = fxCss("--muted");
  if (
    (fxCss("--ink"),
    (i.font = "11px system-ui,sans-serif"),
    !FX.built || (!FX.playing && !FX.live))
  )
    return (
      (i.fillStyle = o),
      (i.font = "14px system-ui,sans-serif"),
      (i.textAlign = "center"),
      void i.fillText(
        "live" === st.fxSrc
          ? "Mikrofonu açınca grafik burada çizilir"
          : "Çal'a bastığında grafik burada çizilir",
        a / 2,
        n / 2,
      )
    );
  const d = FX.pre.fftSize,
    c = new Float32Array(d),
    u = new Float32Array(d);
  (FX.pre.getFloatTimeDomainData(c), FX.post.getFloatTimeDomainData(u));
  const m = ac().sampleRate,
    p = 34,
    k = a - 8,
    f = (t, e, a, n) => {
      ((i.strokeStyle = l),
        (i.lineWidth = 1),
        i.strokeRect(p, t, k - p, e),
        (i.fillStyle = n),
        (i.textAlign = "left"),
        (i.font = "bold 12px system-ui,sans-serif"),
        i.fillText(a, 40, t + 15),
        (i.font = "11px system-ui,sans-serif"));
    };
  if ("spec" === st.fxg) {
    const t = new Float32Array(FX.pre.frequencyBinCount),
      e = new Float32Array(FX.post.frequencyBinCount);
    (FX.pre.getFloatFrequencyData(t), FX.post.getFloatFrequencyData(e));
    const a = 8,
      d = n - 22,
      c = 60,
      u = 1e4,
      f = (t) => p + (Math.log(t / c) / Math.log(u / c)) * (k - p),
      b = (t) => d - ((Math.max(-100, Math.min(-10, t)) + 100) / 90) * (d - a);
    ((i.strokeStyle = l),
      i.strokeRect(p, a, k - p, d - a),
      (i.fillStyle = o),
      (i.textAlign = "center"),
      [
        [100, "100"],
        [300, "300"],
        [1e3, "1k"],
        [3e3, "3k"],
      ].forEach(([t, e]) => {
        ((i.strokeStyle = l),
          i.beginPath(),
          i.moveTo(f(t), a),
          i.lineTo(f(t), d),
          i.stroke(),
          i.fillText(e, f(t), d + 13));
      }),
      (i.textAlign = "left"),
      i.fillText("← bas", 40, a + 14),
      (i.textAlign = "right"),
      i.fillText("tiz →   Hz", k - 6, a + 14),
      i.save(),
      i.translate(11, (a + d) / 2),
      i.rotate(-Math.PI / 2),
      (i.textAlign = "center"),
      i.fillText("güç", 0, 0),
      i.restore());
    const A = (t, e, a) => {
      i.beginPath();
      let n = !0;
      for (let e = 1; e < t.length; e++) {
        const a = (e * m) / FX.pre.fftSize;
        if (a < c || a > u) continue;
        const r = f(a),
          s = b(t[e]);
        n ? (i.moveTo(r, d), i.lineTo(r, s), (n = !1)) : i.lineTo(r, s);
      }
      (i.lineTo(k, d),
        i.closePath(),
        a &&
          ((i.globalAlpha = 0.18),
          (i.fillStyle = e),
          i.fill(),
          (i.globalAlpha = 1)),
        (i.strokeStyle = e),
        (i.lineWidth = a ? 2 : 1.4),
        i.stroke());
    };
    return (A(t, r, !1), void A(e, s, !0));
  }
  const b = (n - 30) / 2,
    A = 4 + b + 8;
  if ("wave" === st.fxg) {
    let t = 0;
    for (let e = 1; e < d / 2; e++)
      if (c[e - 1] < 0 && c[e] >= 0) {
        t = e;
        break;
      }
    const e = Math.min(d - t - 1, Math.round(0.016 * m)),
      a = (a, n, r, s) => {
        f(n, b, s, r);
        const d = n + b / 2,
          c = b / 2 - 6;
        ((i.fillStyle = o),
          (i.textAlign = "right"),
          [
            [1, "+1"],
            [0, "0"],
            [-1, "−1"],
          ].forEach(([t, e]) => {
            const a = d - t * c;
            (i.fillText(e, 30, a + 4),
              (i.strokeStyle = l),
              i.setLineDash(t ? [3, 3] : []),
              i.beginPath(),
              i.moveTo(p, a),
              i.lineTo(k, a),
              i.stroke());
          }),
          i.setLineDash([]),
          (i.strokeStyle = r),
          (i.lineWidth = 2),
          i.beginPath());
        for (let n = 0; n < e; n++) {
          const r = p + (n / e) * (k - p),
            s = d - Math.max(-1.1, Math.min(1.1, a[t + n])) * c;
          n ? i.lineTo(r, s) : i.moveTo(r, s);
        }
        i.stroke();
      };
    return (
      a(c, 4, r, "Pedalsız (giriş)"),
      a(u, A, s, "Pedallı (çıkış)"),
      (i.fillStyle = o),
      (i.textAlign = "left"),
      i.fillText("0 ms", p, n - 4),
      (i.textAlign = "right"),
      void i.fillText(Math.round((e / m) * 1e3) + " ms", k, n - 4)
    );
  }
  const h = Math.max(64, Math.min(d, Math.round(m / 60))),
    y = (t) => {
      let e = 0,
        a = 0;
      for (let n = d - h; n < d; n++)
        (t[n] < e && (e = t[n]), t[n] > a && (a = t[n]));
      return [e, a];
    };
  for (FX.envPre.push(y(c)), FX.envPost.push(y(u)); FX.envPre.length > 240;)
    (FX.envPre.shift(), FX.envPost.shift());
  const g = (t, e, a, n) => {
    f(e, b, n, a);
    const r = e + b / 2,
      s = b / 2 - 6;
    ((i.strokeStyle = l),
      i.beginPath(),
      i.moveTo(p, r),
      i.lineTo(k, r),
      i.stroke(),
      (i.fillStyle = o),
      (i.textAlign = "right"),
      i.fillText("+1", 30, r - s + 4),
      i.fillText("−1", 30, r + s + 4),
      (i.fillStyle = a));
    const d = (k - p) / 240;
    t.forEach(([e, a], n) => {
      const l = p + (240 - t.length + n) * d;
      i.fillRect(
        l,
        r - Math.min(1, a) * s,
        Math.max(1, d - 0.3),
        Math.max(1, (Math.min(1, a) - Math.max(-1, e)) * s),
      );
    });
  };
  (g(FX.envPre, 4, r, "Pedalsız (giriş)"),
    g(FX.envPost, A, s, "Pedallı (çıkış)"),
    (i.fillStyle = o),
    (i.textAlign = "left"),
    i.fillText("4 sn önce", p, n - 4),
    (i.textAlign = "right"),
    i.fillText("şimdi", k, n - 4));
}
function fxFmt(t, e, a) {
  const n = FXP[t].p[e][4],
    i = FXP[t].p[e],
    r = i[1] - i[0] <= 2 ? 2 : i[1] - i[0] <= 20 ? 1 : 0;
  return (
    ("att" === e ? String(Math.round(a)) : a.toFixed(r)).replace(".", ",") +
    (n ? " " + n : "")
  );
}
function fxTransfer(t) {
  const e = st.fxp[t];
  let a = "";
  if ("comp" === t) {
    const t = (t) => {
      const a = 60 * t - 60;
      return [
        150 * t,
        150 -
          (((a <= e.thr ? a : e.thr + (a - e.thr) / e.ratio) + 60) / 60) * 150,
      ];
    };
    for (let e = 0; e <= 60; e++) {
      const [n, i] = t(e / 60);
      a += (e ? "L" : "M") + n.toFixed(1) + " " + i.toFixed(1);
    }
  } else
    for (let n = 0; n <= 80; n++) {
      const i = (n / 80) * 2 - 1,
        r = fxCurve(t, 0.3 * e.drive, i);
      a +=
        (n ? "L" : "M") +
        (((i + 1) / 2) * 150).toFixed(1) +
        " " +
        (75 - (150 * r) / 2).toFixed(1);
    }
  return `<svg viewBox="-6 -6 162 162" width="150" height="150" role="img" aria-label="Giriş–çıkış eğrisi"><rect x="0" y="0" width="150" height="150" fill="var(--bg)" stroke="var(--line)"/><line x1="0" y1="150" x2="150" y2="0" stroke="var(--line)" stroke-dasharray="4 4"/><path d="${a}" fill="none" stroke="var(${FXP[t].c})" stroke-width="2.5"/></svg>`;
}
function fxUI() {
  fxInit();
  let t =
    '<p class="hint" style="margin:0 0 12px">Bir örnek ses seç, pedalları aç ve düğmeleri çevir. Ses ve grafik anında değişir. "Pedalsız" ile karşılaştırabilirsin. Her şey cihazda hesaplanır.</p>';
  const e = "live" === st.fxSrc;
  t += `<section class="card" style="margin-top:0"><div class="row" style="margin:0 0 10px"><span class="pick-label" style="margin:0">Ses kaynağı:</span><div class="seg" role="group" aria-label="Ses kaynağı"><button data-fxsrc="sample" aria-pressed="${!e}">Örnek sesler</button><button data-fxsrc="live" aria-pressed="${e}">🎤 Kendi gitarım</button></div></div>`;
  const a = `<div class="seg" role="group" aria-label="Karşılaştır"><button data-fxab="off" aria-pressed="${"off" === st.fxab}">Pedalsız</button><button data-fxab="on" aria-pressed="${"off" !== st.fxab}">Pedallı</button></div>`;
  (e
    ? ((t += `<div class="actions" style="margin-top:0;align-items:center"><button class="play" data-fxlive="1">${FX.live ? "■ Mikrofonu kapat" : PLAY_ICON + "Mikrofonu aç"}</button><button class="ghost" data-fxmon="1" aria-pressed="${!!st.fxMon}">${st.fxMon ? "🎧 Kulaklıktan dinle: açık" : "🎧 Kulaklıktan dinle: kapalı"}</button>${a}</div>`),
      (t += `<label class="knob" style="margin-top:10px;max-width:340px"><span>Giriş seviyesi <output id="fxInGv">×${(st.fxInG || 4).toFixed(1).replace(".", ",")}</output></span><input type="range" min="0.25" max="8" step="0.25" value="${st.fxInG || 4}" data-fxing="1"></label>`),
      (t +=
        '<p class="fd" style="margin:4px 0 0">Telefon mikrofonunda ×4 iyi bir başlangıçtır. iRig gibi bir arabirim ya da USB ses kartıyla gitarı kabloyla bağlarsan sinyal çok daha güçlü gelir: seviyeyi ×1\'e ya da altına indir, yoksa pedalsız ses de bozulur.</p>'),
      (t +=
        '<p class="fd" style="margin:8px 0 0">Gitarını telefonun yanında çal; pedalların sesini nasıl değiştirdiğini grafikte görürsün. <b>Kulaklık takılı değilken ses hoparlöre verilmez</b>, çünkü hoparlör sesi mikrofona geri dönüp ıslık yapar. Efektli sesi duymak için kablolu kulaklık tak ve "Kulaklıktan dinle"yi aç. Bluetooth kulaklıkta gecikme fazladır. Mikrofonla alınan ses, kabloyla bağlanan gitar kadar temiz olmaz; en net sonucu tek notalarda ve temiz akorlarda alırsın.</p>'))
    : ((t += `<div class="chips" style="margin-bottom:10px">${Object.entries(
        FXS,
      )
        .map(
          ([t, e]) =>
            `<button data-fxs="${t}" aria-pressed="${st.fxs === t}">${e.n}</button>`,
        )
        .join("")}</div>`),
      (t += `<div class="actions" style="margin-top:0;align-items:center"><button class="play" id="fxPlayBtn">${FX.playing ? "■ Durdur" : PLAY_ICON + "Çal"}</button><button class="ghost" data-fxloop="1" aria-pressed="${st.fxloop}">${st.fxloop ? "Döngü açık" : "Döngü kapalı"}</button>${a}</div>`)),
    (t += `<div class="seg" role="group" aria-label="Grafik" style="margin-top:12px">${[
      ["wave", "Dalga"],
      ["env", "Zarf"],
      ["spec", "Frekans"],
    ]
      .map(
        ([t, e]) =>
          `<button data-fxg="${t}" aria-pressed="${st.fxg === t}">${e}</button>`,
      )
      .join("")}</div>`),
    (t +=
      '<canvas id="fxCanvas" class="fxcanvas" aria-label="Ses grafiği"></canvas>'),
    (t += `<p class="fd" style="margin:6px 0 0">${"wave" === st.fxg ? "<b>Dalga</b> sesin birkaç milisaniyelik biçimini gösterir. En net görüntü için " + (e ? "tek bir nota çal" : "<b>Saf ton</b> seç") + ": overdrive tepeleri yuvarlar, distortion keser, fuzz kareye çevirir." : "env" === st.fxg ? "<b>Zarf</b> son birkaç saniyeyi gösterir. Kompresör tepeleri eşitler, tremolo sesi dalgalandırır; " + (e ? "tek bir vuruşla" : "<b>Tek vuruş</b> ile") + " delay'in tekrarlarını ve reverb'ün sönümünü görürsün." : "<b>Frekans</b> hangi tonların ne kadar güçlü olduğunu gösterir: solda bas, sağda tiz. EQ, wah ve phaser burada görünür; drive pedalları tiz bölgeye yeni tonlar ekler."}</p></section>`),
    (t += `<p class="pick-label" style="margin-top:14px">Hazır ayarlar</p><div class="chips fxsel" style="margin-bottom:12px">${Object.entries(
      FX_PRE,
    )
      .map(
        ([t, e]) =>
          `<button data-fxpre="${t}" aria-pressed="${st.fxpre === t}">${e.n}</button>`,
      )
      .join(
        "",
      )}<button data-fxpre="none" aria-pressed="${"none" === st.fxpre}">Hepsini kapat</button></div>`),
    (st.fxSel && st.fxo.includes(st.fxSel)) ||
      (st.fxSel = st.fxo.find((t) => st.fxp[t].on) || st.fxo[0]),
    (t +=
      '<p class="pick-label">Pedal zinciri: gitar → 1, 2, 3… → amfi. Bir pedala dokun, ayarları altta açılır; alttaki düğme pedalı açıp kapatır.</p>'),
    (t += `<div class="fxchain">${st.fxo
      .map((t, e) => {
        const a = FXP[t],
          n = st.fxp[t];
        return `<div class="ftile${n.on ? " on" : ""}${st.fxSel === t ? " sel" : ""}" style="--pc:var(${a.c})"><button class="fsel" data-fxsel="${t}" aria-pressed="${st.fxSel === t}" aria-label="${a.n} ayarları"><span class="fnum">${e + 1}</span>${fxIcon(t)}<b>${a.n}</b></button><button class="fsw" data-fxon="${t}" aria-pressed="${n.on}" aria-label="${a.n} ${n.on ? "kapat" : "aç"}"><span class="pled" aria-hidden="true"></span>${n.on ? "Açık" : "Kapalı"}</button></div>`;
      })
      .join("")}</div>`));
  {
    const e = st.fxSel,
      a = st.fxo.indexOf(e),
      n = FXP[e],
      i = st.fxp[e],
      r = "mix" in n.p;
    ((t += `<section class="pedal${i.on ? " on" : ""}" style="--pc:var(${n.c})"><div class="phead"><span class="pled" aria-hidden="true"></span><div class="pname"><b>${n.n}</b><small>${n.g} · ${r ? "ıslak" : "kuru"}</small></div>${fxIcon(e)}<div class="pbtns"><button class="nav sm" data-fxmv="${e}|-1" aria-label="${n.n} sırada öne al" ${0 === a ? "disabled" : ""}>←</button><button class="nav sm" data-fxmv="${e}|1" aria-label="${n.n} sırada arkaya al" ${a === st.fxo.length - 1 ? "disabled" : ""}>→</button><button class="pon" data-fxon="${e}" aria-pressed="${i.on}">${i.on ? "Açık" : "Kapalı"}</button></div></div>`),
      (t += `<p class="pdesc">${n.d}</p><p class="pex">${n.ex}</p>`),
      (t += `<div class="pbody${i.on ? "" : " poff"}"><div class="knobs">${Object.entries(
        n.p,
      )
        .map(
          ([t, a]) =>
            `<label class="knob"><span>${a[3]} <output id="fxv-${e}-${t}">${fxFmt(e, t, i[t])}</output></span><input type="range" min="${a[0]}" max="${a[1]}" step="${(a[1] - a[0]) / 200}" value="${i[t]}" data-fxk="${e}|${t}"></label>`,
        )
        .join("")}</div>`),
      ["comp", "od", "dist", "fuzz"].includes(e) &&
        (t += `<div class="ptc"><div id="fxtc-${e}">${fxTransfer(e)}</div><small>${"comp" === e ? "Giriş (yatay) ve çıkış (dikey) seviyesi. Eşikten sonra eğri yatıklaşır: ses bastırılır." : "Giriş (yatay) ve çıkış (dikey). Kesikli çizgi pedalsız hal; eğri ne kadar düzleşirse kırpma o kadar sert."}</small></div>`),
      (t += "</div>"),
      i.on ||
        (t +=
          '<p class="fd" style="margin:6px 0 0">Pedal kapalı: ayarları değiştirebilirsin ama sesi etkilemez.</p>'),
      (t += "</section>"));
  }
  return (
    (t +=
      '<section class="card"><h2 class="sub" style="margin:0 0 6px">Kuru ve ıslak pedallar</h2><p class="fd" style="margin:0"><b>Kuru</b> pedallar sesin kendisini değiştirir: kompresör, drive pedalları, EQ, wah. <b>Islak</b> pedallar orijinal sesi korur ve üstüne efektli bir kopya ekler: chorus, flanger, phaser, delay, reverb. Islak pedallardaki <b>ıslak / kuru</b> düğmesi bu kopyanın ne kadar duyulacağını belirler; sıfırda pedal açık olsa bile sadece orijinal ses duyulur.</p></section>'),
    (t += `<section class="card"><h2 class="sub" style="margin:0 0 6px">Pedal sırası neden önemli?</h2><p class="fd" style="margin:0 0 8px">Her pedal kendinden öncekinin çıkışını işler. Yaygın sıra: kompresör → wah → kazanç pedalları (boost, overdrive, distortion, fuzz) → EQ → modülasyon → delay → reverb. Kural değil, başlangıç noktasıdır. Farkı duymak için iki sırayı karşılaştır:</p><div class="actions" style="margin-top:0"><button class="ghost" data-fxdemo="a" aria-pressed="${"a" === st.fxdemo}">Distortion → Delay</button><button class="ghost" data-fxdemo="b" aria-pressed="${"b" === st.fxdemo}">Delay → Distortion</button></div><p class="fd" style="margin:8px 0 0">İlkinde temiz tekrarlar duyulur. İkincisinde tekrarlar da bozulur ve birbirine karışır.</p></section>`),
    (t +=
      '<p class="hint">Örnek sesler uygulamanın kendi sentez gitar sesidir; gerçek gitar ve amfiyle duyacağın ses farklı olabilir. Pedalların davranışını anlamak için tasarlandı.</p>'),
    t
  );
}
function fxClick(t, e) {
  if (e.fxsel) return ((st.fxSel = e.fxsel), !0);
  if (e.fxsrc)
    return (
      (st.fxSrc = e.fxsrc),
      "live" === e.fxsrc ? fxStopPlay() : FX.live && fxLiveStop(),
      !0
    );
  if (e.fxmon) return ((st.fxMon = !st.fxMon), (FX.hot = 0), fxMonApply(), !0);
  if (e.fxs) {
    const t = FX.playing;
    return (
      (st.fxs = e.fxs),
      FX.live && fxLiveStop(),
      t && (fxStopPlay(), fxPlay()),
      !0
    );
  }
  if (e.fxlive)
    return (FX.live ? (fxLiveStop(), render()) : fxLiveStart(), "stop");
  if ("fxPlayBtn" === t.id)
    return (FX.playing ? fxStopPlay() : fxPlay(), fxBtn(), "stop");
  if (e.fxloop) return ((st.fxloop = !st.fxloop), !0);
  if (e.fxab) return ((st.fxab = e.fxab), fxWire(), !0);
  if (e.fxg) return ((st.fxg = e.fxg), (FX.envPre = []), (FX.envPost = []), !0);
  if (e.fxon) {
    ((st.fxpre = st.fxdemo = null), (st.fxSnap = null));
    const t = st.fxp[e.fxon];
    return ((t.on = !t.on), fxWire(), fxSave(), !0);
  }
  if (e.fxmv) {
    ((st.fxpre = st.fxdemo = null), (st.fxSnap = null));
    const [t, a] = e.fxmv.split("|"),
      n = st.fxo.indexOf(t),
      i = n + +a;
    return (
      i >= 0 &&
        i < st.fxo.length &&
        (([st.fxo[n], st.fxo[i]] = [st.fxo[i], st.fxo[n]]), fxWire(), fxSave()),
      !0
    );
  }
  if (e.fxpre) {
    ((st.fxpre = e.fxpre), (st.fxdemo = null), (st.fxSnap = null));
    const t = fxDefaults();
    if (((st.fxp = t), "none" !== e.fxpre)) {
      const t = FX_PRE[e.fxpre];
      for (const e in t.on)
        ((st.fxp[e].on = !0), Object.assign(st.fxp[e], t.on[e]));
    }
    if (((st.fxo = FX_ORDER.slice()), FX.built)) {
      for (const t in FX.nodes) FX.nodes[t].set(st.fxp[t]);
      fxWire();
    }
    return (fxSave(), !0);
  }
  if (e.fxdemo && st.fxdemo === e.fxdemo) {
    const t = st.fxSnap;
    if (((st.fxdemo = null), FX.playing && fxStopPlay(), t)) {
      if (
        ((st.fxp = t.p),
        (st.fxo = t.o),
        (st.fxs = t.s),
        (st.fxab = t.ab),
        (st.fxpre = t.pre),
        (st.fxSnap = null),
        FX.built)
      ) {
        for (const t in FX.nodes) FX.nodes[t].set(st.fxp[t]);
        fxWire();
      }
      fxSave();
    }
    return !0;
  }
  if (e.fxdemo) {
    (st.fxdemo ||
      (st.fxSnap = {
        p: JSON.parse(JSON.stringify(st.fxp)),
        o: st.fxo.slice(),
        s: st.fxs,
        ab: st.fxab,
        pre: st.fxpre,
      }),
      (st.fxdemo = e.fxdemo),
      (st.fxpre = null));
    const t = fxDefaults();
    ((st.fxp = t),
      (st.fxp.dist.on = !0),
      (st.fxp.dist.drive = 60),
      (st.fxp.delay.on = !0),
      (st.fxp.delay.time = 0.3),
      (st.fxp.delay.fb = 0.45),
      (st.fxp.delay.mix = 0.45));
    const a = FX_ORDER.filter((t) => "dist" !== t && "delay" !== t);
    ((st.fxo =
      "a" === e.fxdemo
        ? [...a.slice(0, 4), "dist", ...a.slice(4), "delay"]
        : [...a.slice(0, 4), "delay", "dist", ...a.slice(4)]),
      (st.fxs = "riff"),
      (st.fxSrc = "sample"),
      (st.fxab = "on"),
      fxBuild());
    for (const t in FX.nodes) FX.nodes[t].set(st.fxp[t]);
    return (fxWire(), fxSave(), fxPlay(), !0);
  }
  return !1;
}
function fxInput(t) {
  if (t.dataset && t.dataset.fxing) {
    ((st.fxInG = +t.value),
      FX.liveG &&
        FX.liveG.gain.setTargetAtTime(st.fxInG, ac().currentTime, 0.02));
    const e = document.getElementById("fxInGv");
    return (
      e && (e.textContent = "×" + st.fxInG.toFixed(1).replace(".", ",")),
      !0
    );
  }
  const e = t.dataset && t.dataset.fxk;
  if (!e) return !1;
  const [a, n] = e.split("|");
  ((st.fxp[a][n] = +t.value),
    (st.fxpre || st.fxdemo) &&
      ((st.fxpre = st.fxdemo = null),
      (st.fxSnap = null),
      document
        .querySelectorAll("[data-fxpre],[data-fxdemo]")
        .forEach((t) => t.setAttribute("aria-pressed", "false"))),
    FX.built && FX.nodes[a].set(st.fxp[a]));
  const i = document.getElementById(`fxv-${a}-${n}`);
  i && (i.textContent = fxFmt(a, n, +t.value));
  const r = document.getElementById("fxtc-" + a);
  return (
    r && (r.innerHTML = fxTransfer(a)),
    clearTimeout(FX.saveT),
    (FX.saveT = setTimeout(fxSave, 300)),
    !0
  );
}
const LOOP_ICON =
    '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 8a5 5 0 0 1 9-2.6M16 12a5 5 0 0 1-9 2.6" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M13.6 2.6v3.2h-3.2M6.4 17.4v-3.2h3.2" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  LP = {
    state: "idle",
    stream: null,
    src: null,
    proc: null,
    sink: null,
    capturing: !1,
    cap: [],
    capT0: 0,
    layers: [],
    len: 0,
    loopT0: 0,
    srcs: [],
    gain: null,
    recT0: 0,
    dubT0: 0,
    timers: [],
    clickT: 0,
    clickNext: 0,
    raf: 0,
  };
function lpBeats() {
  return (SIGS[st.sig] || SIGS["4/4"]).length;
}
function lpBeatDur() {
  return 60 / st.bpm;
}
function lpBarDur() {
  return lpBeats() * lpBeatDur();
}
function lpActive() {
  return ["count", "rec", "play", "dub"].includes(LP.state);
}
function lpLat() {
  if (void 0 !== st.lpLat && null !== st.lpLat) return st.lpLat / 1e3;
  const t = ac();
  return Math.min(0.3, (t.baseLatency || 0.01) + (t.outputLatency || 0.03));
}
async function lpMic() {
  if (LP.stream) return !0;
  const t = ac();
  try {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia)
      throw new Error("nomedia");
    micOn();
    try {
      LP.stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: !1,
          noiseSuppression: !1,
          autoGainControl: !1,
        },
      });
    } catch (t) {
      throw (micOff(), t);
    }
  } catch (t) {
    return (toast("Mikrofona erişilemedi. Tarayıcı iznini kontrol et."), !1);
  }
  return (
    (LP.src = t.createMediaStreamSource(LP.stream)),
    (LP.proc = t.createScriptProcessor(4096, 1, 1)),
    (LP.sink = t.createGain()),
    (LP.sink.gain.value = 0),
    (LP.proc.onaudioprocess = (t) => {
      if (!LP.capturing) return;
      const e = t.inputBuffer.getChannelData(0);
      (LP.cap.length ||
        (LP.capT0 = ac().currentTime - e.length / ac().sampleRate),
        LP.cap.push(new Float32Array(e)));
    }),
    LP.src.connect(LP.proc),
    LP.proc.connect(LP.sink).connect(t.destination),
    !0
  );
}
function lpMicOff() {
  LP.capturing = !1;
  try {
    (LP.src && LP.src.disconnect(), LP.proc && LP.proc.disconnect());
  } catch (t) {}
  (LP.stream && LP.stream.getTracks().forEach((t) => t.stop()),
    (LP.stream = LP.src = LP.proc = LP.sink = null),
    micOff());
}
function lpCapArr() {
  let t = 0;
  LP.cap.forEach((e) => (t += e.length));
  const e = new Float32Array(t);
  let a = 0;
  return (
    LP.cap.forEach((t) => {
      (e.set(t, a), (a += t.length));
    }),
    e
  );
}
function lpClear() {
  (LP.timers.forEach(clearTimeout),
    (LP.timers = []),
    clearInterval(LP.clickT),
    lpStopSrcs(),
    (LP.layers = []),
    (LP.len = 0),
    (LP.state = "idle"),
    (LP.capturing = !1),
    (LP.cap = []),
    lpMicOff());
}
function lpStopSrcs() {
  (LP.srcs.forEach((t) => {
    try {
      t.stop();
    } catch (t) {}
  }),
    (LP.srcs = []));
}
function lpOut() {
  const t = ac();
  return (
    LP.gain || ((LP.gain = t.createGain()), LP.gain.connect(t.destination)),
    (LP.gain.gain.value = st.lpVol),
    LP.gain
  );
}
function lpStartLayer(t) {
  const e = ac(),
    a = e.createBufferSource();
  ((a.buffer = t), (a.loop = !0), a.connect(lpOut()));
  const n = e.currentTime + 0.03,
    i = (((n - LP.loopT0) % LP.len) + LP.len) % LP.len;
  (a.start(n, Math.min(i, t.duration - 0.001)), LP.srcs.push(a));
}
function lpPlayAll() {
  (lpStopSrcs(), LP.layers.forEach(lpStartLayer));
}
function lpClicks(t) {
  clearInterval(LP.clickT);
  const e = lpBeatDur(),
    a = SIGS[st.sig] || SIGS["4/4"];
  LP.clickNext = t;
  let n = 0;
  LP.clickT = setInterval(() => {
    const t = ac();
    if ("count" === LP.state || "rec" === LP.state || "dub" === LP.state)
      for (; LP.clickNext < t.currentTime + 0.12;)
        ((LP.clickNext < LP.recT0 - 0.001 || st.lpClick) &&
          click(LP.clickNext, a[n % a.length]),
          (LP.clickNext += e),
          n++);
    else clearInterval(LP.clickT);
  }, 25);
}
function lpBuild(t, e) {
  const a = ac(),
    n = a.sampleRate,
    i = lpCapArr(),
    r = Math.round(e * n),
    s = a.createBuffer(1, r, n),
    l = s.getChannelData(0),
    o = Math.round((t + lpLat() - LP.capT0) * n);
  for (let t = 0; t < r; t++) {
    const e = o + t;
    l[t] = e >= 0 && e < i.length ? i[e] : 0;
  }
  const d = Math.min(r >> 1, Math.round(0.005 * n));
  for (let t = 0; t < d; t++) ((l[t] *= t / d), (l[r - 1 - t] *= t / d));
  return s;
}
async function lpRecord() {
  if (!(await lpMic())) return;
  const t = ac();
  void 0 !== rt && rt.on && stopRt(!0);
  const e = lpBeatDur(),
    a = t.currentTime + 0.25;
  if (
    ((LP.recT0 = a + lpBeats() * e),
    (LP.cap = []),
    (LP.capturing = !0),
    (LP.state = "count"),
    lpClicks(a),
    LP.timers.push(
      setTimeout(
        () => {
          "count" === LP.state && ((LP.state = "rec"), render());
        },
        1e3 * (LP.recT0 - t.currentTime),
      ),
    ),
    "free" !== st.lpBars)
  ) {
    const e = LP.recT0 + +st.lpBars * lpBarDur();
    LP.timers.push(
      setTimeout(
        () => {
          "rec" === LP.state && lpFinish(e);
        },
        1e3 * (e - t.currentTime),
      ),
    );
  }
  (render(), lpAnim());
}
function lpFinish(t) {
  const e = ac(),
    a = (t || e.currentTime) - LP.recT0;
  if (a < 0.2) return (lpClear(), toast("Kayıt çok kısa oldu."), void render());
  let n = a;
  ("free" !== st.lpBars
    ? (n = +st.lpBars * lpBarDur())
    : st.lpSnap && (n = Math.max(1, Math.round(a / lpBarDur())) * lpBarDur()),
    (LP.state = "play"),
    (LP.len = n),
    (LP.loopT0 = LP.recT0 + n),
    (st.lpTrim = [0, 0]),
    clearInterval(LP.clickT));
  const i = 1e3 * Math.max(0, LP.recT0 + n + lpLat() + 0.15 - e.currentTime);
  (LP.timers.push(
    setTimeout(() => {
      ((LP.capturing = !1),
        (LP.layers = [lpBuild(LP.recT0, n)]),
        (LP.cap = []),
        "play" === LP.state && lpPlayAll(),
        render());
    }, i),
  ),
    render());
}
function lpDubStart() {
  const t = ac();
  ((LP.cap = []),
    (LP.capturing = !0),
    (LP.dubT0 = t.currentTime),
    (LP.state = "dub"),
    st.lpClick &&
      lpClicks(
        LP.loopT0 +
          Math.ceil((t.currentTime - LP.loopT0) / lpBeatDur()) * lpBeatDur(),
      ),
    render());
}
function lpDubEnd() {
  const t = ac(),
    e = t.currentTime,
    a = lpLat();
  ((LP.state = "play"),
    clearInterval(LP.clickT),
    render(),
    LP.timers.push(
      setTimeout(
        () => {
          LP.capturing = !1;
          const n = t.sampleRate,
            i = lpCapArr(),
            r = Math.round(LP.len * n),
            s = t.createBuffer(1, r, n),
            l = s.getChannelData(0);
          for (let t = 0; t < i.length; t++) {
            const s = LP.capT0 + t / n - a;
            if (s < LP.dubT0 || s > e) continue;
            let o = Math.floor(
              ((((s - LP.loopT0) % LP.len) + LP.len) % LP.len) * n,
            );
            (o >= r && (o = r - 1), (l[o] += i[t]));
          }
          ((LP.cap = []), LP.layers.push(s), lpStartLayer(s), render());
        },
        1e3 * (a + 0.2),
      ),
    ));
}
function lpWav() {
  const t = LP.layers[0].sampleRate,
    e = LP.layers[0].length,
    a = new Float32Array(e);
  LP.layers.forEach((t) => {
    const n = t.getChannelData(0);
    for (let t = 0; t < e && t < n.length; t++) a[t] += n[t];
  });
  let n = 0;
  for (let t = 0; t < e; t++) n = Math.max(n, Math.abs(a[t]));
  const i = n > 0.98 ? 0.98 / n : 1,
    r = Math.max(1, Math.round(LP.len / lpBarDur()));
  let s = `mizrapp looper; bpm=${st.bpm}; sig=${st.sig}; bars=${r}`;
  s.length % 2 && (s += " ");
  const l = new TextEncoder().encode(s + "\0"),
    o = l.length + (l.length % 2),
    d = 12 + o,
    c = 2 * e,
    u = 52 + d + c,
    m = new ArrayBuffer(u),
    p = new DataView(m);
  let k = 0;
  const f = (t) => {
      for (let e = 0; e < 4; e++) p.setUint8(k++, t.charCodeAt(e));
    },
    b = (t) => {
      (p.setUint32(k, t, !0), (k += 4));
    },
    A = (t) => {
      (p.setUint16(k, t, !0), (k += 2));
    };
  (f("RIFF"),
    b(u - 8),
    f("WAVE"),
    f("fmt "),
    b(16),
    A(1),
    A(1),
    b(t),
    b(2 * t),
    A(2),
    A(16),
    f("LIST"),
    b(d),
    f("INFO"),
    f("ICMT"),
    b(o),
    new Uint8Array(m, k, l.length).set(l),
    (k += o),
    f("data"),
    b(c));
  for (let t = 0; t < e; t++) {
    const e = Math.max(-1, Math.min(1, a[t] * i));
    (p.setInt16(k, e < 0 ? 32768 * e : 32767 * e, !0), (k += 2));
  }
  return { blob: new Blob([m], { type: "audio/wav" }), bars: r };
}
function lpSave() {
  if (!LP.layers.length) return;
  const { blob: t, bars: e } = lpWav(),
    a = new Date(),
    n = (t) => String(t).padStart(2, "0"),
    i = `mizrapp-dongu-${st.bpm}bpm-${st.sig.replace("/", "-")}-${e}olcu-${a.getFullYear()}${n(a.getMonth() + 1)}${n(a.getDate())}-${n(a.getHours())}${n(a.getMinutes())}.wav`;
  try {
    const e = new File([t], i, { type: "audio/wav" });
    if (isIOS() && navigator.canShare && navigator.canShare({ files: [e] }))
      return void navigator
        .share({ files: [e], title: "Mizrapp döngüsü" })
        .catch(() => {});
  } catch (t) {}
  const r = document.createElement("a");
  ((r.href = URL.createObjectURL(t)),
    (r.download = i),
    document.body.appendChild(r),
    r.click(),
    setTimeout(() => {
      (URL.revokeObjectURL(r.href), r.remove());
    }, 3e3),
    toast("Döngü kaydedildi: " + i));
}
function lpWavMeta(t) {
  try {
    const e = new DataView(t);
    if (1380533830 !== e.getUint32(0, !1)) return null;
    let a = 12;
    for (; a + 8 <= t.byteLength;) {
      const n = String.fromCharCode(
          e.getUint8(a),
          e.getUint8(a + 1),
          e.getUint8(a + 2),
          e.getUint8(a + 3),
        ),
        i = e.getUint32(a + 4, !0);
      if ("LIST" === n) {
        const e = new TextDecoder()
          .decode(new Uint8Array(t, a + 8, Math.min(i, 400)))
          .match(/mizrapp looper; bpm=(\d+); sig=([\d/]+)/);
        if (e) return { bpm: +e[1], sig: e[2] };
      }
      a += 8 + i + (i % 2);
    }
  } catch (t) {}
  return null;
}
function lpOpen() {
  const t = document.createElement("input");
  ((t.type = "file"),
    (t.accept = "audio/*,.wav"),
    (t.onchange = async () => {
      const e = t.files && t.files[0];
      if (e)
        try {
          const t = await e.arrayBuffer(),
            a = lpWavMeta(t),
            n = ac(),
            i = await n.decodeAudioData(t.slice(0));
          if (i.duration < 0.3) return void toast("Ses dosyası çok kısa.");
          if (i.duration > 300)
            return void toast("Döngü için dosya çok uzun (en fazla 5 dakika).");
          const r = i.length,
            s = n.createBuffer(1, r, i.sampleRate),
            l = s.getChannelData(0);
          for (let t = 0; t < i.numberOfChannels; t++) {
            const e = i.getChannelData(t);
            for (let t = 0; t < r; t++) l[t] += e[t] / i.numberOfChannels;
          }
          (lpClear(),
            a &&
              (a.bpm >= 30 && a.bpm <= 300 && setBpm(a.bpm),
              SIGS[a.sig] && (st.sig = a.sig)),
            (LP.layers = [s]),
            (LP.len = i.duration),
            (st.lpTrim = [0, 0]),
            (LP.state = "play"),
            (LP.loopT0 = n.currentTime + 0.05),
            lpPlayAll(),
            render(),
            lpAnim(),
            toast(
              a
                ? `Döngü açıldı (${a.bpm} BPM, ${a.sig}). Üstüne kayıt ekleyebilirsin.`
                : "Döngü açıldı. Tempo bilgisi yok; ölçü çizgileri seçili tempoya göre çizilir.",
            ));
        } catch (t) {
          toast("Bu ses dosyası açılamadı.");
        }
    }),
    t.click());
}
function lpUndo() {
  LP.layers.length &&
    (LP.layers.pop(), LP.layers.length ? lpPlayAll() : lpClear());
}
function lpTrimApply() {
  if (1 !== LP.layers.length) return;
  const t = ac(),
    e = LP.layers[0],
    a = e.sampleRate,
    n = Math.round(st.lpTrim[0] * a),
    i = Math.round(st.lpTrim[1] * a),
    r = e.length - n - i;
  if (r < 0.2 * a) return void toast("Döngü çok kısa kalır.");
  const s = t.createBuffer(1, r, a);
  s.getChannelData(0).set(e.getChannelData(0).subarray(n, n + r));
  const l = s.getChannelData(0),
    o = Math.min(r >> 1, Math.round(0.005 * a));
  for (let t = 0; t < o; t++) ((l[t] *= t / o), (l[r - 1 - t] *= t / o));
  ((LP.layers = [s]),
    (LP.len = r / a),
    (LP.loopT0 = t.currentTime + 0.03),
    (st.lpTrim = [0, 0]),
    "play" === LP.state && lpPlayAll());
}
function lpAnim() {
  cancelAnimationFrame(LP.raf);
  const t = () => {
    (lpTick(), lpActive() && (LP.raf = requestAnimationFrame(t)));
  };
  LP.raf = requestAnimationFrame(t);
}
function lpTick() {
  if (!ctx) return;
  const t = ctx.currentTime,
    e = lpBeatDur(),
    a = lpBeats(),
    n = document.getElementById("lpStat"),
    i = document.querySelectorAll(".lpdot");
  let r = -1,
    s = "";
  if ("count" === LP.state) {
    const n = Math.floor((t - (LP.recT0 - a * e)) / e);
    ((r = n), (s = n >= 0 ? `Sayıyor: ${Math.min(a, n + 1)}` : "Hazırlan…"));
  } else if ("rec" === LP.state) {
    const n = t - LP.recT0;
    ((r = Math.floor(n / e) % a),
      (s = `● Kayıtta · ${Math.floor(n / lpBarDur()) + 1}. ölçü`));
  } else if ("play" === LP.state || "dub" === LP.state) {
    const n = (((t - LP.loopT0) % LP.len) + LP.len) % LP.len;
    ((r = Math.floor(n / e) % a),
      (s =
        ("dub" === LP.state ? "● Üstüne kayıt" : "▶ Çalıyor") +
        ` · ${Math.floor(n / lpBarDur()) + 1}. ölçü (toplam ${Math.max(1, Math.round(LP.len / lpBarDur()))})`));
  }
  (n && s && (n.textContent = s),
    i.forEach((t, e) => t.classList.toggle("on", e === r)),
    lpWave());
  const l = document.querySelector('[data-quick="looper"]');
  l && l.classList.toggle("alt", lpActive());
}
function lpWave() {
  const t = document.getElementById("lpCanvas");
  if (!t) return;
  const e = window.devicePixelRatio || 1,
    a = t.clientWidth,
    n = t.clientHeight;
  t.width !== Math.round(a * e) &&
    ((t.width = Math.round(a * e)), (t.height = Math.round(n * e)));
  const i = t.getContext("2d");
  (i.setTransform(e, 0, 0, e, 0, 0), i.clearRect(0, 0, a, n));
  const r = fxCss("--line"),
    s = fxCss("--muted"),
    l = fxCss("--root"),
    o = fxCss("--third");
  if (!LP.layers.length)
    return (
      (i.fillStyle = s),
      (i.font = "14px system-ui,sans-serif"),
      (i.textAlign = "center"),
      void i.fillText(
        "idle" === LP.state
          ? "Döngü kaydedince dalgası burada görünür"
          : "Kayıt sürüyor…",
        a / 2,
        n / 2,
      )
    );
  const d = n / 2,
    c = n / 2 - 8,
    u = LP.len,
    m = (LP.layers[0].sampleRate, 1 === LP.layers.length ? st.lpTrim[0] : 0),
    p = 1 === LP.layers.length ? st.lpTrim[1] : 0,
    k = lpBarDur();
  ((i.strokeStyle = r), (i.lineWidth = 1));
  for (let t = 0; t <= u + 0.001; t += k) {
    const e = (t / u) * a;
    (i.beginPath(), i.moveTo(e, 0), i.lineTo(e, n), i.stroke());
  }
  if (
    (i.beginPath(),
    i.moveTo(0, d),
    i.lineTo(a, d),
    i.stroke(),
    LP.layers.forEach((t, e) => {
      const n = t.getChannelData(0),
        r = Math.max(1, Math.floor(n.length / a));
      ((i.fillStyle = e ? o : l), (i.globalAlpha = e ? 0.6 : 1));
      for (let t = 0; t < a; t++) {
        let e = 0,
          a = 0;
        const s = t * r;
        for (let t = s; t < s + r && t < n.length; t++) {
          const i = n[t];
          (i < e && (e = i), i > a && (a = i));
        }
        const l = Math.max(0.02, Math.min(1, 2.2 * Math.max(a, -e)));
        i.fillRect(t, d - l * c, 1, l * c * 2);
      }
    }),
    (i.globalAlpha = 1),
    (m > 0 || p > 0) &&
      ((i.fillStyle = "rgba(0,0,0,.45)"),
      i.fillRect(0, 0, (m / u) * a, n),
      i.fillRect(a - (p / u) * a, 0, (p / u) * a, n)),
    "play" === LP.state || "dub" === LP.state)
  ) {
    const t = (((((ctx.currentTime - LP.loopT0) % u) + u) % u) / u) * a;
    ((i.strokeStyle = fxCss("--ink")),
      (i.lineWidth = 2),
      i.beginPath(),
      i.moveTo(t, 0),
      i.lineTo(t, n),
      i.stroke());
  }
}
function lpUI() {
  (void 0 === st.lpVol && (st.lpVol = 0.9),
    void 0 === st.lpBars && (st.lpBars = "free"),
    void 0 === st.lpSnap && (st.lpSnap = !0),
    void 0 === st.lpClick && (st.lpClick = !1),
    st.lpTrim || (st.lpTrim = [0, 0]));
  const t = LP.state,
    e = LP.layers.length > 0,
    a = lpBeats(),
    n = {
      idle: "● Kaydet",
      count: "İptal",
      rec: "■ Kaydı bitir",
      play: "● Üstüne kaydet",
      stop: "▶ Oynat",
      dub: "■ Katmanı bitir",
    }[t];
  let i =
    '<p class="hint" style="margin:0 0 12px">Gitarını çal, döngü olarak tekrar etsin, üstüne yeni katmanlar ekle. Döngü bellekte durur; beğendiğin döngüyü "Döngüyü kaydet" ile WAV dosyası olarak cihazına indirebilir, sonra "Kayıtlı döngüyü aç" ile geri açıp üstüne çalmaya devam edebilirsin.</p>';
  if (
    ((i += `<section class="card lpcard" style="margin-top:0"><div class="lpstat" id="lpStat">${"idle" === t ? "Hazır" : "stop" === t ? "■ Durdu" : " "}</div><div class="lpdots">${Array.from({ length: a }, (t, e) => `<span class="lpdot${0 === e ? " acc" : ""}"></span>`).join("")}</div>`),
    (i += `<button class="lpmain lp-${t}" data-lp="main">${n}</button>`),
    (i += `<div class="actions" style="justify-content:center;margin-top:10px">${"play" === t || "dub" === t ? '<button class="ghost" data-lp="stop">■ Durdur</button>' : ""}${e && "dub" !== t ? `<button class="ghost" data-lp="undo">↶ ${LP.layers.length > 1 ? "Son katmanı geri al" : "Kaydı geri al"}</button>` : ""}${e || "count" === t || "rec" === t ? '<button class="ghost" data-lp="clear">Sil</button>' : ""}${!e || ("play" !== t && "stop" !== t) ? "" : '<button class="ghost" data-lp="save">💾 Döngüyü kaydet</button>'}${"idle" !== t || e ? "" : '<button class="ghost" data-lp="open">📂 Kayıtlı döngüyü aç</button>'}</div>`),
    (i +=
      '<canvas id="lpCanvas" class="lpcanvas" aria-label="Döngünün ses dalgası"></canvas>'),
    e &&
      (i += `<p class="fd" style="margin:6px 0 0">${LP.layers.length} katman · ${Math.max(1, Math.round(LP.len / lpBarDur()))} ölçü · ${LP.len.toFixed(1).replace(".", ",")} sn. Dikey çizgiler ölçü başlarını gösterir.</p>`),
    e && 1 === LP.layers.length && "dub" !== t)
  ) {
    const t = Math.floor(500 * LP.len) / 1e3;
    i += `<div class="knobs" style="margin-top:10px"><label class="knob"><span>Baştan kes <output id="lpta">${Math.round(1e3 * st.lpTrim[0])} ms</output></span><input type="range" min="0" max="${t}" step="0.005" value="${st.lpTrim[0]}" data-lptrim="0"></label><label class="knob"><span>Sondan kes <output id="lptz">${Math.round(1e3 * st.lpTrim[1])} ms</output></span><input type="range" min="0" max="${t}" step="0.005" value="${st.lpTrim[1]}" data-lptrim="1"></label></div><div class="actions" style="margin-top:6px"><button class="ghost" data-lp="trim">Kesimi uygula</button></div>`;
  }
  i += "</section>";
  const r = "count" === t || "rec" === t || "dub" === t || e;
  return (
    (i +=
      '<section class="card"><h2 class="sub" style="margin:0 0 8px">Ayarlar</h2>'),
    (i += `<div class="row" style="margin-top:0"><span class="pick-label" style="margin:0">Tempo:</span><div class="a4"><button class="nav sm" data-lpbpm="-5" ${r ? "disabled" : ""}>−</button><span><b>${st.bpm}</b> BPM</span><button class="nav sm" data-lpbpm="5" ${r ? "disabled" : ""}>+</button></div></div>`),
    (i += `<div class="row"><span class="pick-label" style="margin:0">Ölçü:</span><div class="chips">${["3/4", "4/4", "6/8", "12/8"].map((t) => `<button data-lpsig="${t}" aria-pressed="${st.sig === t}" ${r ? "disabled" : ""}>${t}</button>`).join("")}</div></div>`),
    (i += `<div class="row"><span class="pick-label" style="margin:0">Uzunluk:</span><div class="chips">${[
      ["free", "Serbest"],
      ["1", "1 ölçü"],
      ["2", "2"],
      ["4", "4"],
      ["8", "8"],
    ]
      .map(
        ([t, e]) =>
          `<button data-lpbars="${t}" aria-pressed="${String(st.lpBars) === t}" ${r ? "disabled" : ""}>${e}</button>`,
      )
      .join("")}</div></div>`),
    (i += `<p class="fd" style="margin:4px 0 0">${"free" === st.lpBars ? "Serbest: kaydı düğmeyle bitirirsin." : `Sabit: ${st.lpBars} ölçü sonra kayıt kendiliğinden biter ve döngü başlar.`} Kayıt, metronom ${a} vuruş saydıktan sonra başlar.</p>`),
    "free" === st.lpBars &&
      (i += `<div class="row"><button class="ghost" data-lptog="lpSnap" aria-pressed="${st.lpSnap}" ${r ? "disabled" : ""}>${st.lpSnap ? "Ölçüye oturt: açık" : "Ölçüye oturt: kapalı"}</button><span class="fd" style="margin:0">Düğmeye biraz geç ya da erken bassan da döngü en yakın ölçü sonunda biter.</span></div>`),
    (i += `<div class="row"><button class="ghost" data-lptog="lpClick" aria-pressed="${st.lpClick}">${st.lpClick ? "Kayıtta tık sesi: açık" : "Kayıtta tık sesi: kapalı"}</button><span class="fd" style="margin:0">Hoparlörden duyulan tık da kayda girer; açacaksan kulaklık kullan.</span></div>`),
    (i += `<div class="knobs" style="margin-top:10px"><label class="knob"><span>Döngü sesi <output id="lpvolv">${Math.round(100 * st.lpVol)}%</output></span><input type="range" min="0" max="1.5" step="0.01" value="${st.lpVol}" data-lpvol="1"></label><label class="knob"><span>Gecikme düzeltmesi <output id="lplatv">${Math.round(1e3 * lpLat())} ms</output></span><input type="range" min="0" max="300" step="5" value="${Math.round(1e3 * lpLat())}" data-lplat="1"></label></div>`),
    (i += `<p class="fd" style="margin:6px 0 0">Döngü vuruşun gerisinde kalıyorsa gecikme düzeltmesini artır, önüne geçiyorsa azalt. Yeni kayıtlarda geçerli olur.</p><div class="row" style="margin:8px 0 0"><button class="ghost" data-lp="cal" ${r || LP.cal ? "disabled" : ""}>${LP.cal ? "Ölçülüyor…" : "Gecikmeyi otomatik ölç"}</button><span class="fd" style="margin:0">Kulaklığı çıkar, sesi aç. Mizrapp birkaç tık çalar ve kendi mikrofonuyla dinleyerek gecikmeyi ayarlar. Gitarı ses kartıyla bağlıyorsan elle ayarla.</span></div></section>`),
    (i +=
      '<section class="card"><h2 class="sub" style="margin:0 0 6px">İpuçları</h2><ol class="steps"><li>Telefonda katman eklerken hoparlörden çalan döngü mikrofona girip kayda karışır. En temiz sonuç için kulaklık kullan; bilgisayarda gitarı ses kartıyla bağla.</li><li>Döngü başka bölümlere geçince de çalmaya devam eder: akor döngüsünü kaydet, Gamlar\'a geç, üstüne solo çal. Döngü çalarken üstteki Looper düğmesi renkli yanar.</li><li>Hazır bir altyapının ya da kendi kaydının üstüne çalmak istersen <button class="link" data-gotab="backing">Backing track</button> bölümünü kullan; orada bölüm döngüsü ve yavaşlatma var.</li><li>Ses yalnızca bu cihazın belleğinde tutulur; sayfayı kapatınca ya da Sil\'e basınca kaybolur, hiçbir yere gönderilmez.</li></ol></section>'),
    i
  );
}
async function lpCalib() {
  if ("idle" !== LP.state) return void toast("Önce döngüyü durdur.");
  if (!(await lpMic())) return;
  const t = ac(),
    e = t.sampleRate;
  ((LP.cal = !0), render(), (LP.cap = []), (LP.capturing = !0));
  const a = t.currentTime + 0.7,
    n = 0.55,
    i = [];
  for (let t = 0; t < 6; t++) (i.push(a + t * n), click(a + t * n, 2));
  (await new Promise((e) =>
    setTimeout(e, 1e3 * (a - t.currentTime + 6 * n + 0.5)),
  ),
    (LP.capturing = !1));
  const r = lpCapArr();
  LP.cal = !1;
  let s = 0,
    l = 0;
  const o = Math.max(0, Math.floor((a - 0.5 - LP.capT0) * e)),
    d = Math.floor((a - 0.05 - LP.capT0) * e);
  for (let t = o; t < d && t < r.length; t++) ((s += Math.abs(r[t])), l++);
  s = l ? s / l : 0;
  let c = 0;
  for (let t = 0; t < r.length; t++) c = Math.max(c, Math.abs(r[t]));
  const u = Math.max(8 * s, 0.25 * c, 0.003),
    m = [];
  if (
    (i.forEach((t) => {
      const a = Math.max(0, Math.floor((t - LP.capT0) * e)),
        n = Math.min(r.length, a + Math.floor(0.4 * e));
      for (let i = a; i < n; i++)
        if (Math.abs(r[i]) > u) {
          m.push(LP.capT0 + i / e - t);
          break;
        }
    }),
    LP.layers.length || lpMicOff(),
    m.length < 4)
  )
    return void toast(
      "Tıklar mikrofonda duyulmadı. Kulaklığı çıkar, sesi aç ve tekrar dene.",
    );
  m.sort((t, e) => t - e);
  const p = m[Math.floor(m.length / 2)];
  m[m.length - 1] - m[0] > 0.04
    ? toast("Ölçüm tutarsız çıktı. Sessiz bir ortamda tekrar dene.")
    : ((st.lpLat = Math.max(0, Math.min(300, 5 * Math.round((1e3 * p) / 5)))),
      saveUI(),
      toast("Gecikme ölçüldü: " + st.lpLat + " ms"));
}
async function lpOnClick(t, e) {
  if ("cal" === e.lp) return (await lpCalib(), !0);
  if ("main" === e.lp) {
    const t = LP.state;
    if ("idle" === t) return (await lpRecord(), "stop");
    if ("count" === t) lpClear();
    else if ("rec" === t) lpFinish();
    else if ("play" === t) {
      if (!(await lpMic())) return !0;
      lpDubStart();
    } else
      "dub" === t
        ? lpDubEnd()
        : "stop" === t &&
          ((LP.state = "play"),
          (LP.loopT0 = ac().currentTime + 0.03),
          lpPlayAll(),
          lpAnim());
    return (lpAnim(), !0);
  }
  return "stop" === e.lp
    ? ("dub" === LP.state && ((LP.capturing = !1), (LP.cap = [])),
      lpStopSrcs(),
      (LP.state = "stop"),
      clearInterval(LP.clickT),
      !0)
    : "undo" === e.lp
      ? (lpUndo(), !0)
      : "clear" === e.lp
        ? (lpClear(), !0)
        : "trim" === e.lp
          ? (lpTrimApply(), !0)
          : "save" === e.lp
            ? (lpSave(), "stop")
            : "open" === e.lp
              ? (lpOpen(), "stop")
              : e.lpbpm
                ? (setBpm(st.bpm + +e.lpbpm), !0)
                : e.lpsig
                  ? ((st.sig = e.lpsig), !0)
                  : e.lpbars
                    ? ((st.lpBars = "free" === e.lpbars ? "free" : e.lpbars),
                      !0)
                    : !!e.lptog && ((st[e.lptog] = !st[e.lptog]), !0);
}
function lpInput(t) {
  const e = t.dataset || {};
  if (e.lpvol) {
    ((st.lpVol = +t.value), LP.gain && (LP.gain.gain.value = st.lpVol));
    const e = document.getElementById("lpvolv");
    return (e && (e.textContent = Math.round(100 * st.lpVol) + "%"), !0);
  }
  if (e.lplat) {
    st.lpLat = +t.value;
    const e = document.getElementById("lplatv");
    return (e && (e.textContent = t.value + " ms"), !0);
  }
  if (void 0 !== e.lptrim) {
    st.lpTrim[+e.lptrim] = +t.value;
    const a = document.getElementById("0" === e.lptrim ? "lpta" : "lptz");
    return (
      a && (a.textContent = Math.round(1e3 * +t.value) + " ms"),
      lpWave(),
      !0
    );
  }
  return !1;
}
const FN_COL = {
    T: "var(--fnT)",
    S: "var(--fnS)",
    D: "var(--fnD)",
    B: "var(--seventh)",
    X: "var(--muted)",
  },
  FN_NAME = {
    T: "Dinlenme",
    S: "Yolculuk",
    D: "Gerilim",
    B: "Ödünç",
    X: "Tona yabancı",
  },
  FN_MAJ = ["T", "S", "T", "S", "D", "T", "D"],
  FN_MIN = ["T", "S", "T", "S", "D", "S", "D"],
  H = { timers: [], demos: {} };
function hcc(t, e) {
  const a = TYPES.find((t) => t.id === e) || TYPES[0];
  return { root: t, T: a, ...tonesFor(t, a.iv), sym: nn(t) + a.sym };
}
function hKeyRoot() {
  return { l: st.key.l, a: st.key.a };
}
function hKeyName(t) {
  const e = void 0 === t ? st.key.minor : t;
  return nn(st.key) + (e ? " minör" : " majör");
}
function hItem(t) {
  const [e, a, n, i, r] = t;
  return { ...hcc(spell(hKeyRoot(), e, a), n), rn: i, fn: r, sp: t };
}
const HM = {
    I: [1, 0, "maj", "I", "T"],
    ii: [2, 2, "m", "ii", "S"],
    iii: [3, 4, "m", "iii", "T"],
    IV: [4, 5, "maj", "IV", "S"],
    V: [5, 7, "maj", "V", "D"],
    vi: [6, 9, "m", "vi", "T"],
    vii: [7, 11, "dim", "vii°", "D"],
    V7: [5, 7, "7", "V7", "D"],
    Imaj7: [1, 0, "maj7", "Imaj7", "T"],
    ii7: [2, 2, "m7", "ii7", "S"],
    iii7: [3, 4, "m7", "iii7", "T"],
    IVmaj7: [4, 5, "maj7", "IVmaj7", "S"],
    vi7: [6, 9, "m7", "vi7", "T"],
    viiø: [7, 11, "m7b5", "viiø7", "D"],
    bVII: [7, 10, "maj", "♭VII", "B"],
    bVI: [6, 8, "maj", "♭VI", "B"],
    bIII: [3, 3, "maj", "♭III", "B"],
    iv: [4, 5, "m", "iv", "B"],
    Vii: [6, 9, "7", "V/ii", "D"],
    Viii: [7, 11, "7", "V/iii", "D"],
    VIV: [1, 0, "7", "V/IV", "D"],
    VV: [2, 2, "7", "V/V", "D"],
    Vvi: [3, 4, "7", "V/vi", "D"],
    I7: [1, 0, "7", "I7", "D"],
  },
  Hm = {
    i: [1, 0, "m", "i", "T"],
    ii: [2, 2, "dim", "ii°", "S"],
    III: [3, 3, "maj", "III", "T"],
    iv: [4, 5, "m", "iv", "S"],
    v: [5, 7, "m", "v", "D"],
    V: [5, 7, "maj", "V", "D"],
    V7: [5, 7, "7", "V7", "D"],
    VI: [6, 8, "maj", "VI", "S"],
    VII: [7, 10, "maj", "VII", "D"],
    i7: [1, 0, "m7", "i7", "T"],
    iiø: [2, 2, "m7b5", "iiø7", "S"],
  };
function hP(t, e) {
  const a = e ? Hm : HM;
  return t.map((t) => a[t]);
}
function hDia() {
  const t = st.key.minor ? DIA_MIN : DIA_MAJ,
    e = st.key.minor ? FN_MIN : FN_MAJ;
  return t.s.map((a, n) => [n + 1, a, t.t[n], t.r[n], e[n]]);
}
function hStop() {
  (H.timers.forEach(clearTimeout),
    (H.timers = []),
    document
      .querySelectorAll(".hch.lit")
      .forEach((t) => t.classList.remove("lit")));
}
function hPlayItems(t) {
  hStop();
  const e = (H.demos[t] || []).map(hItem);
  (ac(),
    e.forEach((e, a) => {
      H.timers.push(
        setTimeout(
          () => {
            const n = voicings(e)[0];
            (n && strum(n.frets),
              document
                .querySelectorAll(`[data-hone="${t}|${a}"]`)
                .forEach((t) => {
                  (t.classList.add("lit"),
                    H.timers.push(
                      setTimeout(() => t.classList.remove("lit"), 1125),
                    ));
                }));
          },
          1.25 * a * 1e3,
        ),
      );
    }));
}
function hPlayOne(t, e) {
  const a = (H.demos[t] || [])[e];
  if (!a) return;
  const n = voicings(hItem(a))[0];
  n && strum(n.frets);
}
function hChips(t, e) {
  return (
    (H.demos[t] = e),
    `<div class="hchips">${e
      .map((e, a) => {
        const n = hItem(e);
        return `<button class="hch" data-hone="${t}|${a}" style="--fc:${FN_COL[e[4]]}"><small>${e[3]}</small><b>${n.sym}</b></button>`;
      })
      .join('<span class="harr">→</span>')}</div>`
  );
}
function hDemo(t, e, a, n) {
  return `<div class="hdemo"><div class="hdemoh"><b>${e}</b><span><button class="ghost sm" data-hplay="${t}">▶ Çal</button>${(n = n || {}).jam ? `<button class="ghost sm" data-hjam="${t}">Eşlik'e gönder</button>` : ""}</span></div>${hChips(t, a)}${n.note ? `<p class="fd" style="margin:4px 0 0">${n.note}</p>` : ""}</div>`;
}
function hTry(t) {
  const e = new Set(),
    a = [];
  return (
    t.forEach((t) => {
      const n = hItem(t);
      if (e.has(n.sym) || a.length >= 8) return;
      e.add(n.sym);
      const i = voicings(n)[0];
      i &&
        a.push(
          `<div class="cg"><h3>${n.sym}</h3><p>${t[3]}</p>${diagram(n, i, !0)}</div>`,
        );
    }),
    a.length
      ? `<p class="pick-label" style="margin:12px 0 4px">Basışlar</p><div class="caged">${a.join("")}</div>`
      : ""
  );
}
const HSTEPS = [
  { id: 1, lv: "Başlangıç", n: "Bir tonun ailesi" },
  { id: 2, lv: "Başlangıç", n: "Üç görev" },
  { id: 3, lv: "Başlangıç", n: "Dört akorun gücü" },
  { id: 4, lv: "Başlangıç", n: "Ton değiştirmek" },
  { id: 5, lv: "Başlangıç", n: "Bu şarkı hangi tonda?" },
  { id: 6, lv: "Orta", n: "Kadanslar" },
  { id: 7, lv: "Orta", n: "Yedili akorlar ve ii–V–I" },
  { id: 8, lv: "Orta", n: "İkincil dominantlar" },
  { id: 9, lv: "Orta", n: "Ödünç akorlar" },
  { id: 10, lv: "Orta", n: "Komşu tona geçiş" },
  { id: 11, lv: "Orta", n: "Hangi gamı çalayım?" },
];
function hDoneLoad() {
  try {
    return new Set(JSON.parse(localStorage.getItem("harmDone") || "[]"));
  } catch (t) {
    return new Set();
  }
}
function hDoneSave(t) {
  try {
    localStorage.setItem("harmDone", JSON.stringify([...t]));
  } catch (t) {}
}
function hStepHTML(t) {
  const e = st.key.minor,
    a = hKeyName(),
    n =
      e && [8, 9, 10].includes(t)
        ? `<p class="tnote">Bu adım majör ton üzerinden anlatılır; şu an ${nn(st.key)} majör kullanılıyor.</p>`
        : "",
    i = (t, a) => hP(t, void 0 === a ? e : a);
  let r = "",
    s = "",
    l = "",
    o = null;
  if (1 === t) {
    const t = hDia();
    ((r = e
      ? "Bir tonun yedi notasının her biri üzerine, yine o tonun seslerinden bir akor kurulur. Minör tonda dizilim hep aynıdır: <b>minör, azaltılmış, majör, minör, minör, majör, majör</b>. Akorlar Roma rakamlarıyla yazılır: büyük harf majör (III, VI, VII), küçük harf minör (i, iv, v), ° işareti azaltılmış (ii°)."
      : `Bir tonun yedi notasının her biri üzerine, yine o tonun seslerinden bir akor kurulur. Majör tonda dizilim hep aynıdır: <b>majör, minör, minör, majör, majör, minör, azaltılmış</b>. Akorlar Roma rakamlarıyla yazılır: büyük harf majör (I, IV, V), küçük harf minör (ii, iii, vi), ° işareti azaltılmış (vii°). Böylece "${nn(st.key)} tonunda ${hItem(HM.IV).sym}" yerine kısaca "IV" deriz ve bu her tonda geçerli olur.`),
      (s = hDemo("d1", `${a} tonunun yedi akoru`, t)),
      (l =
        'Akorları sırayla çal. Hangisi "eve dönmüş" gibi geliyor, hangisi seni bir yere götürmek istiyor? Renkler bir sonraki adımın konusu.'),
      (o = t));
  }
  if (
    (2 === t &&
      ((r = `Her akorun bir görevi vardır. <span class="fn" style="--fc:var(--fnT)">Dinlenme</span> (${e ? "i" : "I"}, ${e ? "III" : "vi"}) evdir; şarkılar genelde burada başlar ve biter. <span class="fn" style="--fc:var(--fnS)">Yolculuk</span> (${e ? "iv, VI" : "IV, ii"}) evden uzaklaşmaktır. <span class="fn" style="--fc:var(--fnD)">Gerilim</span> (${e ? "V, VII" : "V, vii°"}) eve dönmek ister; kulak bir sonraki akoru bekler.${e ? " Minör tonda gerilim akoru genelde majör V ya da V7 olarak çalınır (armonik minör); doğal minördeki v daha yumuşak kalır." : ""}`),
      (s =
        hDemo("d2a", "Gerilim → dinlenme", i(e ? ["V7", "i"] : ["V7", "I"])) +
        hDemo(
          "d2b",
          "Gerilim → beklenmedik yer",
          i(e ? ["V7", "VI"] : ["V7", "vi"]),
          {
            note: 'Kulak eve dönmeyi beklerken başka bir akora gidince "aldatılmış" hisseder.',
          },
        ) +
        hDemo("d2c", "Yolculuk → dinlenme", i(e ? ["iv", "i"] : ["IV", "I"])) +
        hDemo(
          "d2d",
          "Tam tur",
          i(e ? ["i", "iv", "V7", "i"] : ["I", "IV", "V7", "I"]),
        )),
      (l =
        'Tam turu çal ama son akoru çalmadan dur. Kulağının "bitmedi" dediğini fark edeceksin; gerilim böyle hissedilir.'),
      (o = i(e ? ["i", "iv", "V7"] : ["I", "IV", "V7"]))),
    3 === t &&
      ((r =
        "Binlerce şarkı aynı birkaç ilerlemeyi kullanır. Rakamlarını bilirsen bir şarkıyı başka tonda da hemen çalarsın. Her ilerlemeyi dinle, beğendiğini Eşlik bölümüne gönderip üstüne çal."),
      (s = (
        e
          ? [
              ["d3a", "i – VI – III – VII", ["i", "VI", "III", "VII"]],
              ["d3b", "i – iv – V7 – i", ["i", "iv", "V7", "i"]],
              ["d3c", "i – VII – VI – VII", ["i", "VII", "VI", "VII"]],
              ["d3d", "i – VI – VII – i", ["i", "VI", "VII", "i"]],
            ]
          : [
              [
                "d3a",
                "I – V – vi – IV",
                ["I", "V", "vi", "IV"],
                "Örneğin Let It Be bu ilerlemeyle başlar (C tonunda).",
              ],
              [
                "d3b",
                "vi – IV – I – V",
                ["vi", "IV", "I", "V"],
                "Örneğin Zombie (G tonunda: Em – C – G – D).",
              ],
              [
                "d3c",
                "I – vi – IV – V",
                ["I", "vi", "IV", "V"],
                "50'lerin klasik ilerlemesi; örneğin Stand By Me.",
              ],
              [
                "d3d",
                "I – IV – V – I",
                ["I", "IV", "V", "I"],
                "Rock'n'roll ve halk müziğinin temeli.",
              ],
            ]
      )
        .map(([t, e, a, n]) => hDemo(t, e, i(a), { jam: !0, note: n }))
        .join("")),
      (l =
        "Bir ilerlemeyi Eşlik'e gönder, davulla birlikte akorları çal. Sonra aynı ilerlemeyi başka bir tonda dene."),
      (o = i(e ? ["i", "VI", "III", "VII"] : ["I", "V", "vi", "IV"]))),
    4 === t)
  ) {
    const t = e ? ["i", "VI", "III", "VII"] : ["I", "V", "vi", "IV"];
    r =
      "Ton değişince akor adları değişir ama rakamlar ve aralarındaki ilişki aynı kalır. Beşli çemberde bu, tüm ilerlemenin birlikte dönmesi demektir. Aşağıdaki tabloda aynı ilerleme 12 tonda; bir satıra dokununca o ton seçilir. <b>Kapo</b> da aynı işi yapar: kapo 2'de G tonunun şekilleriyle çalarsan A tonunda çalmış olursun.";
    const n = (
      e
        ? [
            [0, 0],
            [0, 1],
            [1, 0],
            [2, -1],
            [2, 0],
            [3, 0],
            [3, 1],
            [4, 0],
            [4, 1],
            [5, 0],
            [6, -1],
            [6, 0],
          ].map(([t, e]) => ({ l: t, a: e }))
        : ROOTS
    )
      .map((a) => {
        const n = pcOf(a) === pcOf(st.key),
          i = hP(t, e).map((t) => hcc(spell(a, t[0], t[1]), t[2]).sym);
        return `<tr data-hkey="${a.l},${a.a}" aria-current="${n}"><td class="s">${nn(a)}${e ? "m" : ""}</td>${i.map((t) => `<td>${t}</td>`).join("")}</tr>`;
      })
      .join("");
    ((s =
      hDemo(
        "d4",
        `${a}: ${t.map((t) => (e ? Hm : HM)[t][3]).join(" – ")}`,
        i(t),
        { jam: !0 },
      ) +
      `<div class="tbl" style="margin-top:8px"><table class="ktbl"><thead><tr><th>Ton</th>${t.map((t) => `<th>${(e ? Hm : HM)[t][3]}</th>`).join("")}</tr></thead><tbody>${n}</tbody></table></div>`),
      (l =
        "Kendi sesine uygun tonu bulmak için ilerlemeyi birkaç tonda söyleyerek çal."));
  }
  if (
    (5 === t &&
      ((r =
        'Bir şarkının akorlarını biliyorsan tonunu bulmak kolaydır:<ol class="steps"><li>Şarkı çoğunlukla <b>dinlenme akoruyla</b> başlar ve biter; ilk ve son akora bak.</li><li>Akorların hepsini (ya da çoğunu) içine alan tonu ara. Örneğin C, F, G ve Am\'nin hepsi C majör tonunun ailesindedir.</li><li>Aynı akorlar ilgili minör tonun da ailesidir (C majör ve A minör). Hangisi olduğunu dinlenme hissinin nerede olduğu belirler.</li><li>Aileye uymayan bir iki akor genelde ikincil dominant ya da ödünç akordur; orta seviyede bunları göreceğiz.</li></ol>'),
      (s =
        '<div class="actions"><button class="play" data-hstep="solve">İlerleme çözücüyü aç</button></div>'),
      (l = "Bildiğin bir şarkının akorlarını çözücüye gir ve tonunu bul.")),
    6 === t &&
      ((r =
        "Kadans, bir müzik cümlesinin sonudur; noktalama işareti gibi. Dört temel kadans vardır."),
      (s =
        hDemo(
          "d6a",
          "Tam kadans (nokta): V → I",
          i(e ? ["i", "iv", "V7", "i"] : ["I", "IV", "V7", "I"]),
          { note: "En güçlü bitiş. Şarkıların çoğu böyle biter." },
        ) +
        hDemo(
          "d6b",
          "Yarım kadans (virgül): … → V",
          i(e ? ["i", "iv", "i", "V"] : ["I", "IV", "I", "V"]),
          { note: "Gerilimde kalır, cümle devam edecek gibi." },
        ) +
        hDemo(
          "d6c",
          'Plagal kadans ("amin"): IV → I',
          i(e ? ["i", "iv", "i"] : ["I", "IV", "I"]),
          { note: 'Yumuşak, kilise ilahilerinin sonundaki "amin".' },
        ) +
        hDemo(
          "d6d",
          "Aldatmaca kadans: V → vi",
          i(e ? ["i", "iv", "V7", "VI"] : ["I", "IV", "V7", "vi"]),
          { note: "Eve dönüş beklenirken başka bir yere gider; şaşırtır." },
        )),
      (l =
        'Dördünü de çal ve gözlerini kapatıp hangisinin "bitti", hangisinin "devam" dediğini tahmin et.'),
      (o = i(e ? ["i", "iv", "V7", "VI"] : ["I", "IV", "V7", "vi"]))),
    7 === t &&
      ((r = e
        ? "Akorlara bir yedili eklemek rengini zenginleştirir. Minör tonda en çok kullanılan iiø7 – V7 – i ilerlemesidir; caz baladlarında ve bossa novada sık duyulur."
        : "Akorlara bir yedili eklemek rengini zenginleştirir. Majör tonun yedili akorları: Imaj7, ii7, iii7, IVmaj7, V7, vi7, viiø7. Bunların içinde en ünlüsü <b>ii7 – V7 – Imaj7</b>: cazın neredeyse her şarkısında vardır. Beşli çemberde saat yönünün tersine iki adımdır."),
      (s = e
        ? hDemo("d7a", "iiø7 – V7 – i", i(["iiø", "V7", "i7"]), { jam: !0 })
        : hDemo("d7a", "ii7 – V7 – Imaj7", i(["ii7", "V7", "Imaj7"]), {
            jam: !0,
          }) +
          hDemo(
            "d7b",
            "vi7 – ii7 – V7 – Imaj7",
            i(["vi7", "ii7", "V7", "Imaj7"]),
            {
              jam: !0,
              note: "Çember boyunca geriye yürüyen akorlar: çok güçlü bir akış.",
            },
          ) +
          hDemo(
            "d7c",
            "Yedi yedili akor",
            i(["Imaj7", "ii7", "iii7", "IVmaj7", "V7", "vi7", "viiø"]),
          )),
      (l =
        "ii7 – V7 – Imaj7'yi farklı tonlarda çal; şekiller aynı kalır, sadece sapta kayar."),
      (o = i(e ? ["iiø", "V7", "i7"] : ["ii7", "V7", "Imaj7"]))),
    8 === t &&
      ((r = `Her akorun kendi "gerilim akoru" vardır: o akorun beşli üstündeki dominant yedili. Buna <b>ikincil dominant</b> denir ve V/x diye yazılır. ${nn(st.key)} tonunda ${hItem(HM.Vvi).sym} akoru ${hItem(HM.vi).sym}'ye, ${hItem(HM.VV).sym} ise ${hItem(HM.V).sym}'ye çekilir. Tona yabancı gibi duran majör ya da yedili akorların çoğu budur.`),
      (s =
        hDemo("d8a", "V/vi → vi", i(["I", "Vvi", "vi"], !1)) +
        hDemo("d8b", "V/ii → ii", i(["I", "Vii", "ii"], !1)) +
        hDemo("d8c", "V/V → V", i(["I", "VV", "V", "I"], !1)) +
        hDemo("d8d", "Hepsi bir arada", i(["I", "Vvi", "ii", "V7", "I"], !1), {
          jam: !0,
          note: "I – VI7 – ii – V7 – I: eski şarkılarda çok sevilen bir tur.",
        })),
      (l =
        "Bildiğin bir şarkıda tona yabancı bir majör akor varsa, ondan sonra gelen akora bak: bir beşli aşağıdaysa ikincil dominanttır."),
      (o = i(["Vvi", "vi", "VV", "V"], !1))),
    9 === t &&
      ((r = `Majör bir şarkı bazen aynı kökün minör tonundan akor ödünç alır. Renk değişimi hemen duyulur. Rock'ta en yaygını <b>♭VII</b> (${nn(st.key)} tonunda ${hItem(HM.bVII).sym}); hüzün katan ise <b>iv</b> (${hItem(HM.iv).sym}) ve <b>♭VI</b> (${hItem(HM.bVI).sym}).`),
      (s =
        hDemo("d9a", "I – ♭VII – IV – I", i(["I", "bVII", "IV", "I"], !1), {
          jam: !0,
          note: "Klasik rock sesi.",
        }) +
        hDemo("d9b", "I – IV – iv – I", i(["I", "IV", "iv", "I"], !1), {
          note: "IV'ten sonra gelen minör iv tatlı bir hüzün katar.",
        }) +
        hDemo("d9c", "I – ♭VI – ♭VII – I", i(["I", "bVI", "bVII", "I"], !1), {
          jam: !0,
          note: "Destansı, film müziği gibi bir yükseliş.",
        })),
      (l =
        "I – IV – I ile I – IV – iv – I'yi art arda çal; tek bir akorun rengi nasıl değiştirdiğine dikkat et."),
      (o = i(["bVII", "iv", "bVI"], !1))),
    10 === t &&
      (st.key.l,
      (r =
        "Şarkı içinde ton değiştirmeye <b>modülasyon</b> denir. En kolayı beşli çemberde komşu tona geçmektir; iki tonun yedi notasından altısı ortaktır. Geçiş için iki tonda da bulunan bir akor (ortak akor) kullanılır, sonra yeni tonun dominantı çalınır."),
      (s =
        hDemo(
          "d10a",
          `${nn(st.key)} majörden komşu tona (V)`,
          [
            HM.I,
            [6, 9, "m", "vi = ii", "T"],
            [2, 2, "7", "V/V = V7", "D"],
            [5, 7, "maj", "V = I", "T"],
            [2, 2, "7", "V7", "D"],
            [5, 7, "maj", "I", "T"],
          ],
          {
            note: `${hItem(HM.vi).sym}, iki tonda da bulunan ortak akordur. ${hItem(HM.VV).sym} yeni tonun dominantı olarak eve, ${hItem(HM.V).sym}'ye götürür.`,
          },
        ) +
        hDemo("d10b", "İlgili minör tona", i(["I", "IV", "Vvi", "vi"], !1), {
          note: `${hItem(HM.Vvi).sym}, ${hItem(HM.vi).sym} minörün dominantıdır; şarkı birden minör renge döner.`,
        })),
      (l =
        "Bir ilerlemenin ortasında V/V çalıp V'de kal; kulağın yeni tona yerleştiğini hissedeceksin.")),
    11 === t)
  ) {
    r = e
      ? `${a} tonundaki bir ilerlemede solo için en kolay seçim <b>${nn(st.key)} minör pentatonik</b>. Daha çok renk için <b>doğal minör</b>; V7 akorunun geldiği yerde <b>armonik minör</b> o akorun gerilimini güzel vurgular. Dorian gamı ise minörün daha aydınlık bir rengidir.`
      : `${a} tonundaki bir ilerlemede solo için en kolay seçim <b>${nn(st.key)} majör pentatonik</b>. Bütün akorlara uyar, yanlış nota neredeyse yoktur. Daha çok renk için <b>${nn(st.key)} majör gam</b>. Blues tadı istersen <b>${hItem(HM.vi).sym} minör pentatonik</b> (aynı sesler, farklı his). V7 akorunun üstünde <b>mixolydian</b> çalarsan o akoru öne çıkarırsın.`;
    const t = (t, e, a) =>
        `<button class="ghost sm" data-hscale="${t}|${a.l},${a.a}">${e}</button>`,
      n = hKeyRoot(),
      o = hItem(HM.V).root,
      d = hItem(HM.vi).root;
    ((s =
      `<div class="actions">${e ? t("minp", `${nn(n)} minör penta`, n) + t("minor", `${nn(n)} doğal minör`, n) + t("harm", `${nn(n)} armonik minör`, n) + t("dorian", `${nn(n)} dorian`, n) : t("majp", `${nn(n)} majör penta`, n) + t("major", `${nn(n)} majör`, n) + t("minp", `${nn(d)} minör penta`, d) + t("mixo", `${nn(o)} mixolydian`, o)}</div>` +
      hDemo(
        "d11",
        "Üstünde çalmak için: " +
          (e ? "i – VI – III – VII" : "I – V – vi – IV"),
        i(e ? ["i", "VI", "III", "VII"] : ["I", "V", "vi", "IV"]),
        {
          jam: !0,
          note: "İlerlemeyi Eşlik'e gönder, sonra Gamlar'da seçtiğin gamın kutusuna bakarak üstüne solo çal.",
        },
      )),
      (l =
        "Aynı ilerlemenin üstüne önce pentatonik, sonra tam gamla solo çal; farkı dinle."));
  }
  const d = hDoneLoad().has(t);
  let c = `<section class="card hstep"><p class="who" style="margin:0">Adım ${t} · ${HSTEPS[t - 1].lv}</p><h2 class="sub" style="margin:2px 0 10px">${HSTEPS[t - 1].n}</h2>${n}`;
  return (
    (c += `<div class="hsec"><span class="hlab">Fikir</span><div class="fd hidea">${r}</div></div>`),
    (c += `<div class="hsec"><span class="hlab">Dinle</span>${s}</div>`),
    o && (c += hTry(o)),
    (c += `<div class="hsec"><span class="hlab">Alıştırma</span><p class="fd" style="margin:0">${l}</p></div>`),
    (c += `<div class="actions" style="justify-content:space-between"><button class="nav sm" data-hstep="${t - 1}" ${1 === t ? "disabled" : ""} aria-label="Önceki adım">‹</button><button class="ghost" data-hdone="${t}" aria-pressed="${d}">${d ? "✓ Tamamlandı" : "Bu adımı tamamladım"}</button><button class="nav sm" data-hstep="${t + 1}" ${11 === t ? "disabled" : ""} aria-label="Sonraki adım">›</button></div></section>`),
    c
  );
}
const HQ = [
  ["maj", "Majör"],
  ["m", "m"],
  ["7", "7"],
  ["maj7", "maj7"],
  ["m7", "m7"],
  ["dim", "dim"],
];
function hCls(t) {
  return ["m", "m7", "m6", "m11", "mmaj9"].includes(t)
    ? "m"
    : ["dim", "m7b5", "dim7"].includes(t)
      ? "d"
      : "M";
}
function hAnalyze(t) {
  if (!t.length) return [];
  const e = [];
  return (
    [!1, !0].forEach((a) => {
      (a ? MIN : MAJ).forEach((n) => {
        const i = a ? DIA_MIN : DIA_MAJ,
          r = a ? FN_MIN : FN_MAJ,
          s = pcOf(n);
        let l = 0;
        const o = t.map((t, e) => {
            const n = (((pcOf(t) - s) % 12) + 12) % 12,
              o = hCls(t.t);
            let d = i.s.indexOf(n),
              c = null;
            if (
              (d >= 0 &&
                (hCls(i.t[d]) === o || (a && 4 === d && "M" === o)) &&
                (("7" === t.t && 4 !== d) ||
                  ((l += 1),
                  (c = {
                    rn: i.r[d] + (a && 4 === d && "M" === o ? " (V)" : ""),
                    fn: r[d],
                  }))),
              !c)
            ) {
              const t = (n + 5) % 12,
                e = i.s.indexOf(t);
              "M" === o && e > 0 && "dim" !== i.t[e] && (!a || 4 !== e)
                ? ((c = {
                    rn: "V/" + i.r[e],
                    fn: "D",
                    ex: `${i.r[e]} akoruna giden ikincil dominant`,
                  }),
                  (l += 0.6))
                : !a && "M" === o && [10, 8, 3].includes(n)
                  ? ((c = {
                      rn: { 10: "♭VII", 8: "♭VI", 3: "♭III" }[n],
                      fn: "B",
                      ex: "paralel minörden ödünç akor",
                    }),
                    (l += 0.6))
                  : a || "m" !== o || 5 !== n
                    ? (c = { rn: "?", fn: "X", ex: "tona yabancı" })
                    : ((c = {
                        rn: "iv",
                        fn: "B",
                        ex: "paralel minörden ödünç akor",
                      }),
                      (l += 0.6));
            }
            return c;
          }),
          d = t[0],
          c = t[t.length - 1];
        (pcOf(d) === s && (l += 0.5),
          pcOf(c) === s && (l += 0.6),
          hCls(d.t) === (a ? "m" : "M") && pcOf(d) === s && (l += 0.2),
          e.push({ kr: n, minor: a, sc: l, rows: o }));
      });
    }),
    e.sort((t, e) => e.sc - t.sc).slice(0, 3)
  );
}
function hSolveUI() {
  ((st.hsol = st.hsol || []), void 0 === st.hsr && (st.hsr = 0));
  let t =
    '<section class="card hstep"><h2 class="sub" style="margin:0 0 6px">İlerleme çözücü</h2><p class="fd" style="margin:0 0 10px">Şarkının akorlarını sırayla gir: önce kök sesi, sonra akor tipini seç. Mizrapp tonu tahmin eder ve her akorun görevini gösterir.</p>';
  return (
    (t += `<p class="pick-label">Kök ses</p><div class="roots">${ROOTS.map(
      (t, e) => {
        const a = rootPref(e),
          n = st.hsr === e;
        return `<button data-hsr="${e}" aria-pressed="${n}"><b>${nn(a)}</b>${ENH_ALT[e] && n ? '<i class="enhx" aria-hidden="true">⇄</i>' : ""}</button>`;
      },
    ).join("")}</div>`),
    (t += `<p class="pick-label">Ekle</p><div class="chips">${HQ.map(([t, e]) => `<button data-hsq="${t}">+ ${nn(rootPref(st.hsr))}${TYPES.find((e) => e.id === t).sym || ""} <small style="opacity:.6">${e}</small></button>`).join("")}</div>`),
    (t += `<div class="hchips" style="margin-top:12px">${st.hsol.length ? st.hsol.map((t, e) => `<button class="hch" data-hdel="${e}" title="Kaldır" style="--fc:var(--line)"><small>×</small><b>${nn(t)}${TYPES.find((e) => e.id === t.t).sym}</b></button>`).join("") : '<p class="hint" style="margin:0">Henüz akor yok. Örneğin C, G, Am, F gir.</p>'}</div>`),
    st.hsol.length &&
      (t +=
        '<div class="actions"><button class="ghost" data-hsclr="1">Temizle</button></div>'),
    hAnalyze(st.hsol).forEach((e, a) => {
      const n = "sol" + a,
        i = nn(e.kr) + (e.minor ? " minör" : " majör"),
        r = st.hsol.map((t, a) => {
          const n = (((pcOf(t) - pcOf(e.kr)) % 12) + 12) % 12;
          return [
            ((((t.l - e.kr.l) % 7) + 7) % 7) + 1,
            n,
            t.t,
            e.rows[a].rn,
            e.rows[a].fn,
          ];
        });
      ((H.demos[n] = r),
        st.key,
        (t += `<div class="hdemo"><div class="hdemoh"><b>${0 === a ? "En olası: " : ""}${i}</b><span><button class="ghost sm" data-hplay="${n}" data-hk="${e.kr.l},${e.kr.a},${e.minor ? 1 : 0}">▶ Çal</button><button class="ghost sm" data-hjam="${n}" data-hk="${e.kr.l},${e.kr.a},${e.minor ? 1 : 0}">Eşlik'e gönder</button><button class="ghost sm" data-hkey="${e.kr.l},${e.kr.a},${e.minor ? 1 : 0}">Bu tonu seç</button></span></div>`),
        (t += `<div class="hchips">${st.hsol.map((t, a) => `<span class="hch" style="--fc:${FN_COL[e.rows[a].fn]}"><small>${e.rows[a].rn}</small><b>${nn(t)}${TYPES.find((e) => e.id === t.t).sym}</b></span>`).join('<span class="harr">→</span>')}</div>`));
      const s = e.rows
        .map((t, e) =>
          t.ex
            ? `<b>${nn(st.hsol[e])}${TYPES.find((t) => t.id === st.hsol[e].t).sym}</b>: ${t.ex}`
            : "",
        )
        .filter(Boolean);
      (s.length &&
        (t += `<p class="fd" style="margin:4px 0 0">${s.join(" · ")}</p>`),
        0 === a &&
          (t += `<p class="fd" style="margin:4px 0 0">Solo için: <b>${e.minor ? nn(e.kr) + " minör pentatonik" : nn(e.kr) + " majör pentatonik"}</b>.</p>`),
        (t += "</div>"));
    }),
    t + "</section>"
  );
}
function hBuildUI() {
  st.hb = st.hb || [];
  const t = st.key.minor,
    e = t ? Hm : HM,
    a = t
      ? ["i", "ii", "III", "iv", "v", "V7", "VI", "VII"]
      : ["I", "ii", "iii", "IV", "V", "vi", "vii", "V7", "bVII", "iv"];
  H.demos.build = st.hb.map((t) => e[t]).filter(Boolean);
  let n = `<section class="card hstep"><h2 class="sub" style="margin:0 0 6px">İlerleme kurucu</h2><p class="fd" style="margin:0 0 10px">Kartlara dokunarak kendi ilerlemeni kur (en fazla 8 akor). Renkler görevleri gösterir: dinlenmeyle başlayıp gerilimden sonra dinlenmeye dönmek doğal duyulur. Ton: <b>${hKeyName()}</b>.</p>`;
  return (
    (n += `<div class="hchips">${a
      .map((t) => {
        const a = hItem(e[t]);
        return `<button class="hch" data-hbadd="${t}" style="--fc:${FN_COL[e[t][4]]}"><small>${e[t][3]}</small><b>${a.sym}</b></button>`;
      })
      .join("")}</div>`),
    (n += '<p class="pick-label" style="margin-top:12px">Senin ilerlemen</p>'),
    (n += st.hb.length
      ? `<div class="hchips">${st.hb
          .map((t, a) => {
            const n = hItem(e[t]);
            return `<button class="hch" data-hbdel="${a}" data-hone="build|${a}" style="--fc:${FN_COL[e[t][4]]}" title="Kaldır"><small>${e[t][3]}</small><b>${n.sym}</b></button>`;
          })
          .join(
            '<span class="harr">→</span>',
          )}</div><p class="hint" style="margin:4px 0 0">Bir akoru kaldırmak için üstüne dokun.</p><div class="actions"><button class="play" data-hplay="build">${PLAY_ICON}Çal</button><button class="ghost" data-hjam="build">Eşlik'e gönder</button><button class="ghost" data-hbclr="1">Temizle</button></div>`
      : '<p class="hint" style="margin:0">Henüz akor eklemedin.</p>'),
    n + "</section>"
  );
}
function hUI() {
  st.hstep || (st.hstep = 1);
  let t =
    '<p class="hint" style="margin:0 0 12px">Armoni, akorların birbiriyle ilişkisidir. Burada önce kulakla duyar, sonra adını öğrenirsin. Tonu çemberden seç; bütün örnekler o tonda çalınır.</p>';
  t += `<section class="card" style="margin-top:0"><div class="hkey"><div class="cof hcof">${circle()}</div><div><p class="pick-label" style="margin:0">Seçili ton</p><div class="frbig" style="font-size:34px">${hKeyName()}</div><div class="seg" role="group" aria-label="Ton türü" style="margin-top:8px"><button data-hmode="maj" aria-pressed="${!st.key.minor}">Majör</button><button data-hmode="min" aria-pressed="${st.key.minor}">Minör</button></div><div class="hleg">${["T", "S", "D"].map((t) => `<span><i style="background:${FN_COL[t]}"></i>${FN_NAME[t]}</span>`).join("")}</div></div></div></section>`;
  const e = hDoneLoad();
  return (
    (t += `<p class="pick-label" style="margin-top:14px">Başlangıç</p><div class="chips">${HSTEPS.filter(
      (t) => "Başlangıç" === t.lv,
    )
      .map(
        (t) =>
          `<button data-hstep="${t.id}" aria-pressed="${st.hstep === t.id}">${e.has(t.id) ? "✓ " : ""}${t.id}. ${t.n}</button>`,
      )
      .join("")}</div>`),
    (t += `<p class="pick-label" style="margin-top:10px">Orta seviye</p><div class="chips">${HSTEPS.filter(
      (t) => "Orta" === t.lv,
    )
      .map(
        (t) =>
          `<button data-hstep="${t.id}" aria-pressed="${st.hstep === t.id}">${e.has(t.id) ? "✓ " : ""}${t.id}. ${t.n}</button>`,
      )
      .join("")}</div>`),
    (t += `<p class="pick-label" style="margin-top:10px">Araçlar</p><div class="chips"><button data-hstep="solve" aria-pressed="${"solve" === st.hstep}">İlerleme çözücü</button><button data-hstep="build" aria-pressed="${"build" === st.hstep}">İlerleme kurucu</button></div><div style="height:14px"></div>`),
    (t +=
      "solve" === st.hstep
        ? hSolveUI()
        : "build" === st.hstep
          ? hBuildUI()
          : hStepHTML(+st.hstep)),
    t
  );
}
function hToJam(t) {
  const e = H.demos[t];
  if (!e || !e.length) return;
  const a = [];
  for (; a.length < 8;)
    e.forEach((t) => {
      a.length < 8 && a.push([t[0], t[1], t[2]]);
    });
  for (let t = JAM.length - 1; t >= 0; t--) JAM[t].custom && JAM.splice(t, 1);
  (JAM.push({
    custom: !0,
    n: "Armoni: " + e.map((t) => t[3]).join(" – "),
    pat: 0,
    bpm: 90,
    sc: st.key.minor ? "minp" : "majp",
    bars: a,
    tip:
      "Armoni bölümünden gönderilen ilerleme. Solo için " +
      (st.key.minor ? "minör" : "majör") +
      " pentatonik iyi bir başlangıç.",
  }),
    (st.jam = JAM.length - 1),
    (st.root = hKeyRoot()),
    void 0 !== rt && rt.on && stopRt(!0),
    goTab("jam", !0));
}
function hApplyKey(t) {
  if (!t) return;
  const [e, a, n] = t.split(",").map(Number);
  st.key = { l: e, a: a, minor: 1 === n };
}
function hClick(t, e) {
  if (void 0 !== e.hstep)
    return (
      hStop(),
      (st.hstep =
        "solve" === e.hstep || "build" === e.hstep
          ? e.hstep
          : Math.max(1, Math.min(11, +e.hstep))),
      !0
    );
  if (e.hmode) return ((st.key = { ...st.key, minor: "min" === e.hmode }), !0);
  if (e.hplay) return (e.hk && hApplyKey(e.hk), hPlayItems(e.hplay), "stop");
  if (e.hjam) return (e.hk && hApplyKey(e.hk), hToJam(e.hjam), "stop");
  if (void 0 !== e.hbdel) return (st.hb.splice(+e.hbdel, 1), !0);
  if (e.hone) {
    const [t, a] = e.hone.split("|");
    return (hPlayOne(t, +a), "stop");
  }
  if (e.hdone) {
    const t = hDoneLoad(),
      a = +e.hdone;
    return (t.has(a) ? t.delete(a) : t.add(a), hDoneSave(t), !0);
  }
  if (void 0 !== e.hsr) {
    const t = +e.hsr;
    if (st.hsr === t && ENH_ALT[t]) {
      const e = rootPref(t);
      ((st.rsp = st.rsp || {}), (st.rsp[t] = -e.a));
    }
    return ((st.hsr = t), !0);
  }
  if (e.hsq) {
    if (((st.hsol = st.hsol || []), st.hsol.length < 12)) {
      const t = rootPref(st.hsr);
      st.hsol.push({ l: t.l, a: t.a, t: e.hsq });
      const a = voicings(hcc(t, e.hsq))[0];
      a && strum(a.frets);
    }
    return !0;
  }
  if (void 0 !== e.hdel) return (st.hsol.splice(+e.hdel, 1), !0);
  if (e.hsclr) return ((st.hsol = []), !0);
  if (e.hbadd) {
    if (((st.hb = st.hb || []), st.hb.length < 8)) {
      st.hb.push(e.hbadd);
      const t = voicings(hItem((st.key.minor ? Hm : HM)[e.hbadd]))[0];
      t && strum(t.frets);
    }
    return !0;
  }
  if (e.hbclr) return ((st.hb = []), !0);
  if (e.hkey) {
    const t = e.hkey.split(",").map(Number);
    return (
      (st.key = {
        l: t[0],
        a: t[1],
        minor: t.length > 2 ? 1 === t[2] : st.key.minor,
      }),
      !0
    );
  }
  if (e.hscale) {
    const [t, a] = e.hscale.split("|"),
      [n, i] = a.split(",").map(Number);
    return (
      (st.root = { l: n, a: i }),
      (st.scale = t),
      (st.gv = "box"),
      goTab("gam", !0),
      "stop"
    );
  }
  return !1;
}
const IMG = {
    fclef:
      "M363 377C112 377 0 194 0 56C0 -59 60 -158 177 -158C268 -158 330 -95 330 -6C330 86 262 144 192 144C153 144 138 134 120 134C101 134 96 145 96 160C96 217 183 323 330 323C482 323 549 173 549 -53C549 -455 350 -680 14 -871C1 -878 -7 -886 -7 -897C-7 -906 -1 -914 12 -914C19 -914 27 -912 36 -907C390 -734 765 -478 765 -40C765 210 612 377 363 377ZM906 259C861 259 827 225 827 180C827 135 861 101 906 101C950 101 985 135 985 180C985 225 950 259 906 259ZM907 -102C863 -102 829 -135 829 -180C829 -225 863 -258 907 -258C952 -258 985 -225 985 -180C985 -135 952 -102 907 -102Z",
    black:
      "M140 -180C268 -180 425 -62 425 60C425 134 367 180 285 180C127 180 0 63 0 -60C0 -135 62 -180 140 -180Z",
    half: "M140 -180C377 -180 425 13 425 60C425 134 366 180 282 180C68 180 0 14 0 -60C0 -137 60 -180 140 -180ZM108 -125C78 -125 60 -109 50 -92C46 -84 42 -73 42 -63C42 7 251 121 318 121C346 121 361 108 372 91C376 82 380 73 380 63C380 1 177 -125 108 -125Z",
    rw: "M406 -157L406 -24C406 -3 389 13 369 13L37 13C16 13 0 -3 0 -24L0 -157C0 -177 16 -194 37 -194L369 -194C389 -194 406 -177 406 -157Z",
    rh: "M406 35L406 167C406 189 389 204 369 204L37 204C16 204 0 189 0 167L0 35C0 14 16 -3 37 -3L369 -3C389 -3 406 14 406 35Z",
    rq: "M112 -55C135 -84 156 -111 174 -141C177 -147 183 -158 183 -161C183 -163 183 -166 181 -167C179 -173 173 -174 166 -174C160 -174 148 -171 143 -170C141 -170 138 -170 137 -170L125 -166C50 -166 1 -233 1 -304C1 -376 63 -446 168 -527C180 -536 194 -540 206 -540C216 -540 226 -537 228 -531C229 -527 230 -524 230 -521C230 -508 219 -497 207 -487C189 -487 173 -448 170 -435C166 -423 164 -410 164 -397C164 -338 194 -292 255 -292C297 -292 344 -308 369 -317L370 -318C376 -320 379 -320 382 -320C386 -320 389 -318 389 -314C389 -297 351 -249 336 -232C281 -166 236 -112 236 -32C236 -30 236 -29 236 -27L238 -17C238 -16 238 -14 238 -13C243 71 295 140 333 199C337 206 338 213 338 220C338 235 333 248 333 248C333 248 120 501 95 526C88 533 78 537 69 537C55 537 40 527 40 507C40 500 42 492 46 484C52 468 134 395 134 291C134 238 112 176 48 108C33 94 27 78 27 66C27 46 42 32 42 32Z",
    r8: "M193 154C193 207 150 251 96 251C43 251 0 207 0 154C0 124 17 98 39 81C62 65 89 56 117 56C137 56 157 60 173 66C193 72 206 78 225 88C228 89 230 89 232 89C238 89 239 84 239 76C239 72 239 66 238 60C233 39 130 -248 104 -343C104 -360 137 -361 145 -361C161 -361 181 -359 196 -347C200 -344 341 161 341 161C347 187 354 210 356 217C356 232 341 239 338 240C336 240 331 240 323 235C312 226 240 140 193 140Z",
    r16: "M300 160C300 215 256 258 202 258C148 258 104 215 104 160C104 101 164 62 219 62C258 62 298 75 331 94C336 95 338 96 341 96C346 96 348 94 348 86C348 63 275 -151 265 -173C253 -200 215 -217 194 -217C196 -212 196 -207 196 -203C196 -148 151 -105 98 -105C43 -105 0 -148 0 -203C0 -262 60 -301 115 -301C153 -301 190 -288 223 -271C226 -271 229 -274 229 -279L228 -281C228 -282 228 -282 228 -282L91 -690C91 -690 91 -691 91 -691L89 -693C89 -706 102 -720 134 -720C176 -720 183 -703 189 -687L356 -138C393 -16 420 81 420 81C420 81 456 207 459 226C459 229 461 230 461 232C461 240 449 246 446 248C439 248 435 245 431 242C420 233 348 147 300 145Z",
    f8u: "M343 -1138C343 -1138 380 -1001 380 -888C380 -708 305 -539 215 -395C141 -281 81 -157 58 -19C53 4 42 13 27 13C12 13 0 9 0 -9L0 -353C95 -370 232 -566 284 -688C305 -737 318 -819 318 -904C318 -969 308 -1037 284 -1102C281 -1110 279 -1117 279 -1123C279 -1146 294 -1159 302 -1165C311 -1171 336 -1162 343 -1138Z",
    f16u: "M392 -1146C397 -1139 402 -1057 402 -988L402 -956C402 -896 386 -837 360 -783C360 -779 359 -776 359 -770C359 -768 359 -765 360 -760C364 -752 396 -665 396 -577C396 -559 395 -543 392 -526C377 -428 340 -387 236 -275C158 -192 78 -168 53 -16C50 0 33 3 24 3C16 3 0 -1 0 -12L0 -570L7 -570C96 -573 199 -576 298 -778C331 -847 344 -917 344 -992C344 -1034 340 -1077 333 -1120C331 -1126 331 -1129 331 -1133C331 -1152 343 -1171 363 -1171C373 -1171 383 -1165 392 -1146ZM301 -661C278 -625 253 -596 223 -562C156 -484 89 -449 59 -331C58 -330 58 -328 58 -327C58 -321 66 -312 78 -312L89 -312C177 -312 255 -393 302 -464C328 -501 341 -546 341 -592C341 -602 341 -611 340 -621C337 -632 337 -647 330 -658C328 -662 318 -667 311 -667C307 -667 304 -665 301 -661Z",
    f8d: "M346 1094C366 1034 376 962 376 897C376 812 340 691 318 642C265 521 193 405 0 340L0 1C0 -13 12 -20 23 -20C36 -20 55 -12 58 12C82 148 189 274 262 387C353 530 441 701 441 881C441 994 412 1096 400 1142C396 1158 387 1164 377 1164C356 1164 331 1136 346 1094Z",
    f16d: "M346 1132C367 1011 367 880 312 768C213 566 96 562 7 559L0 559L0 1C0 -6 10 -13 24 -13C35 -13 50 -10 53 6C88 228 372 289 406 516C409 531 410 549 410 567C410 655 379 742 374 750C373 753 373 756 373 760C373 766 374 769 374 773C426 881 428 1022 405 1138C397 1171 387 1169 370 1169C353 1168 341 1156 346 1132ZM325 657C333 657 343 652 344 647C351 636 351 622 354 611C356 600 356 590 356 582C356 534 343 491 317 454C269 383 177 302 89 302L78 302C66 302 58 310 58 317C58 318 58 320 59 321C89 439 170 472 238 552C268 585 292 613 315 651C318 655 321 657 325 657Z",
    dot: "M144 0C144 40 112 72 72 72C32 72 0 40 0 0C0 -40 32 -72 72 -72C112 -72 144 -40 144 0Z",
    nat: "M203 261C200 261 199 259 197 259C197 259 105 226 68 226C59 226 53 228 53 233L53 474C53 484 45 491 36 491L17 491C7 491 0 484 0 474L0 -268C0 -276 4 -281 13 -281L16 -279C17 -279 20 -279 22 -278C42 -269 122 -235 164 -235C179 -235 189 -239 189 -251L189 -465C189 -475 196 -482 206 -482L225 -482C233 -482 242 -475 242 -465L242 258C242 265 236 269 230 269C229 269 226 269 225 268ZM53 56C53 76 141 114 176 114C184 114 189 112 189 107L189 -42C189 -68 107 -101 71 -101C60 -101 53 -98 53 -92Z",
    dsh: "M274 -46C258 -37 206 -9 206 1C206 22 253 43 274 50C275 50 276 50 278 50L287 49C304 49 331 52 346 63C353 71 356 92 356 115C356 174 351 183 292 183C266 183 240 180 233 173C228 168 226 143 226 117C219 101 196 49 179 49C158 49 135 96 130 117C130 141 125 167 118 173C112 180 89 183 66 183C42 183 16 180 7 173C3 170 0 145 0 120C0 94 3 68 7 63C17 55 43 49 68 49C73 49 78 50 82 50C98 42 150 13 150 3C150 -16 104 -39 84 -46L69 -46C43 -46 16 -49 7 -56C3 -60 0 -85 0 -111C0 -137 3 -163 7 -166C17 -174 40 -180 65 -180C86 -180 109 -176 118 -166C127 -158 130 -134 130 -111C130 -109 131 -107 132 -105C141 -85 158 -45 177 -45C196 -45 220 -91 226 -111C226 -137 228 -161 233 -166C243 -174 266 -180 291 -180C346 -180 356 -166 356 -114C356 -89 351 -63 346 -56C338 -49 312 -46 288 -46Z",
    dfl: "M452 217C426 217 408 207 384 194C374 189 363 176 350 176C347 176 344 176 343 177C333 180 328 190 328 202C328 232 337 579 337 606C337 622 324 629 310 629C291 629 268 616 265 592C265 592 266 395 269 194C248 209 223 217 196 217L187 217C160 217 143 207 120 194C108 189 98 176 85 176C82 176 81 176 78 177C68 180 62 190 62 202C62 232 72 579 72 606C72 622 59 629 45 629C24 629 1 616 0 592C0 592 7 -232 17 -245C22 -251 26 -252 30 -252C35 -252 39 -249 39 -249C84 -226 120 -186 153 -161C206 -124 246 -85 274 -50C276 -158 279 -240 284 -245C288 -251 292 -252 295 -252C300 -252 304 -249 304 -249C348 -226 383 -186 416 -163C546 -72 592 16 592 82C592 163 528 216 461 217ZM96 -134C92 -137 86 -138 84 -138C72 -138 68 -124 68 -115C68 -115 63 -30 63 26C63 49 65 66 66 72C75 101 134 144 168 144C212 144 226 95 226 59C226 -22 161 -94 96 -134ZM361 -134C356 -137 351 -138 348 -138C337 -138 333 -124 333 -115C333 -115 328 -16 328 39C328 55 328 68 330 72C338 101 399 144 433 144C448 144 459 140 468 130C481 112 490 88 490 59C490 -22 426 -94 361 -134Z",
    segno:
      "M194 958C203 958 213 955 217 939L220 929C230 890 252 805 325 805C384 805 425 840 425 901C425 923 420 946 413 969C390 1035 294 1060 220 1060C120 1060 6 936 6 793C6 759 13 723 29 687C75 582 284 454 295 449C301 446 304 444 304 438C304 432 301 425 295 415C285 395 78 22 78 22C75 16 73 9 73 3C73 -20 91 -39 114 -39C128 -39 143 -30 150 -17C150 -17 373 386 377 395C377 393 389 402 395 402C416 397 704 312 704 176C704 120 670 82 621 75L616 73C586 73 562 94 562 138L562 154C562 209 526 249 485 249C480 249 474 248 468 246C415 233 366 210 366 153C366 65 455 -12 540 -12C559 -12 579 -9 600 -1C716 37 792 131 792 251C792 264 791 278 789 292C768 451 540 579 523 588C505 598 498 603 498 611C498 613 500 616 501 619C508 631 732 1032 732 1032C736 1040 737 1045 737 1053C737 1076 719 1093 697 1093C683 1093 668 1086 661 1073C661 1073 432 660 423 647C419 639 416 635 410 635C406 635 402 636 396 639C383 644 166 727 128 792C120 808 108 838 108 868C108 907 125 948 186 958ZM598 671C598 626 635 589 680 589C726 589 762 626 762 671C762 717 726 753 680 753C635 753 598 717 598 671ZM202 380C202 425 166 462 120 462C75 462 37 425 37 380C37 334 75 298 120 298C166 298 202 334 202 380Z",
    coda: "M1349 576L1178 576C1164 847 962 1064 729 1083L729 1269C729 1287 713 1293 694 1293C675 1293 660 1287 660 1269L660 1083C426 1064 226 848 210 576L20 576C0 576 -6 560 -6 541C-6 523 0 507 20 507L210 507C226 238 426 19 660 0L660 -202C660 -222 675 -228 694 -228C713 -228 729 -222 729 -202L729 0C962 19 1164 238 1178 507L1349 507C1369 507 1375 523 1375 541C1375 560 1369 576 1349 576ZM940 576L729 576L729 1002C930 985 940 809 940 576ZM660 1002L660 576L455 576C455 809 455 985 660 1002ZM455 507L660 507L660 69C474 91 456 285 455 507ZM729 69L729 507L940 507C936 287 909 91 729 69Z",
    ferm: "M435 318C742 318 804 91 818 36C819 32 819 27 821 26C831 6 837 -4 851 -4C864 -4 871 1 871 16C871 20 871 24 870 30C780 471 480 474 438 474C392 474 94 471 6 30C4 24 4 19 4 14C4 0 12 -4 23 -4C36 -4 43 6 52 26C53 27 55 33 56 39C73 98 138 318 435 318ZM516 75C516 117 480 153 436 153C395 153 359 117 359 75C359 32 395 -4 436 -4C480 -4 516 32 516 75Z",
    tsC: "M336 361C131 361 7 180 7 -14C7 -108 42 -190 101 -262C156 -328 235 -359 321 -359C573 -359 611 -130 611 -88C611 -56 595 -56 589 -56C577 -56 567 -58 567 -82C567 -268 409 -311 363 -311C246 -311 184 -197 184 40C184 278 294 327 372 327C446 327 477 292 477 278C477 265 472 246 451 246C393 246 360 184 360 140C360 58 431 32 471 32C471 32 580 36 580 156C580 344 363 361 336 361Z",
    ts2: "M606 -131C606 -114 599 -111 589 -111C577 -111 573 -117 570 -127L569 -128C554 -164 543 -192 513 -192C505 -192 498 -190 488 -187C469 -180 459 -179 445 -171C416 -160 348 -137 289 -137C271 -137 252 -140 236 -145C268 -94 390 -50 422 -42C523 -14 613 27 613 147C613 300 464 366 330 366C229 366 140 357 69 275C45 245 29 209 29 170C29 150 33 130 42 108C63 63 108 29 160 29C248 29 261 120 261 156C261 242 161 246 161 275C164 295 190 330 275 330C403 330 405 233 405 192C405 60 297 -39 193 -102C114 -153 58 -223 33 -317L32 -321C32 -340 48 -370 69 -370C101 -370 118 -282 203 -282C261 -282 282 -360 410 -360C472 -360 583 -354 606 -131Z",
    ts3: "M307 357C305 357 304 357 301 357L291 359C289 359 287 359 285 359C161 359 37 276 37 200C37 153 65 89 154 84L161 84C225 84 256 130 256 177L256 189C252 242 216 245 209 248C202 251 180 248 180 268L180 274C183 298 228 310 240 310C363 310 374 233 374 199L374 189C374 82 289 40 199 36C184 35 164 27 164 12C164 -6 189 -6 200 -6C366 -6 379 -118 379 -137C379 -289 301 -307 269 -307C264 -307 258 -305 256 -305C245 -304 217 -304 216 -282L216 -275C216 -243 248 -222 249 -180C249 -120 207 -76 145 -76C140 -76 135 -76 130 -78C105 -82 78 -96 60 -115C36 -137 29 -171 29 -203C32 -315 134 -359 275 -361L288 -361C431 -361 577 -288 577 -161L577 -151C575 -109 564 -82 537 -50C528 -39 517 -29 503 -20L472 -3L425 10C418 12 413 12 410 17C409 20 409 22 409 24C409 30 410 36 415 37C431 42 446 43 459 50C517 78 547 115 547 181C547 314 367 353 307 357Z",
    ts4: "M521 -107L521 202C521 213 520 226 504 226C491 226 484 223 475 213L338 48C333 40 325 32 325 14L325 -107L131 -107C246 -9 477 318 481 336L482 340C482 353 472 361 461 361C448 361 389 359 363 359C337 359 272 361 261 361C248 361 228 357 228 334C228 156 86 -45 43 -105L35 -117C35 -117 35 -118 35 -118L33 -120C30 -127 29 -132 29 -137C29 -151 40 -161 58 -161L325 -161L325 -252C325 -291 294 -302 268 -302C245 -302 235 -315 235 -330C235 -344 240 -360 262 -360L569 -360C583 -360 598 -350 598 -330C598 -310 580 -301 566 -301C552 -301 521 -292 521 -246L521 -161L626 -161C641 -161 648 -151 648 -134C648 -117 642 -107 626 -107Z",
    ts6: "M439 120C500 120 554 167 554 229C554 235 554 239 553 245C539 337 426 361 348 361C239 360 137 307 85 209C53 148 29 72 29 4L29 -1C30 -68 42 -143 73 -200C132 -307 203 -359 324 -359C389 -359 461 -348 513 -307C563 -266 596 -202 596 -137C596 -24 490 72 379 72C333 72 285 55 248 22C245 19 242 19 239 19C230 19 226 30 226 53C230 320 315 327 346 327C374 327 393 320 393 305C393 285 366 268 357 251C350 238 347 223 347 209C347 187 354 166 369 150C379 131 420 120 439 120ZM320 3C366 3 405 -69 405 -158C405 -248 366 -320 320 -320C274 -320 236 -248 236 -158C236 -69 274 3 320 3Z",
    ts8: "M481 52C533 85 567 132 567 204C567 351 356 373 317 373C150 373 36 297 36 176C36 76 92 23 161 -16C86 -52 29 -99 29 -190C29 -315 158 -373 301 -373C445 -373 599 -311 599 -117C599 -30 549 17 481 52ZM406 85C291 125 168 150 168 240C168 301 251 331 314 331C360 331 482 308 482 207C482 150 454 112 406 85ZM295 -325C199 -325 111 -276 111 -183C111 -125 161 -72 225 -48C330 -94 436 -124 436 -219C436 -276 392 -325 295 -325Z",
    clef: "M541 598C539 615 541 616 550 625C706 770 824 953 824 1174C824 1299 789 1423 730 1509C708 1541 671 1581 655 1581C635 1581 590 1544 562 1512C455 1394 420 1214 420 1064C420 981 431 887 441 828C444 811 445 808 428 793C220 622 0 416 0 125C0 -125 171 -363 524 -363C557 -363 595 -360 624 -354C639 -351 642 -350 645 -367C662 -464 684 -589 684 -657C684 -870 540 -896 455 -896C377 -896 340 -873 340 -854C340 -844 353 -840 386 -829C431 -816 482 -778 482 -694C482 -615 432 -547 344 -547C248 -547 190 -624 190 -713C190 -806 246 -948 464 -948C560 -948 747 -904 747 -660C747 -577 721 -441 706 -351C703 -334 704 -336 724 -327C870 -269 966 -147 966 16C966 200 831 363 619 363C582 363 582 363 577 389ZM677 1358C724 1358 763 1319 763 1240C763 1080 626 950 513 851C503 842 497 844 494 863C488 900 485 949 485 995C485 1220 589 1358 677 1358ZM520 377C524 350 524 351 498 343C372 300 289 186 289 63C289 -66 357 -158 455 -192C467 -196 484 -200 494 -200C505 -200 511 -193 511 -184C511 -174 500 -170 490 -166C429 -140 386 -78 386 -12C386 71 442 132 530 157C553 163 556 161 559 145L631 -284C634 -300 632 -300 611 -304C588 -308 559 -311 530 -311C278 -311 115 -171 115 29C115 114 130 228 249 363C336 459 402 513 469 567C484 579 487 577 490 562ZM619 148C616 166 618 170 635 168C752 158 848 60 848 -66C848 -157 793 -230 713 -271C696 -279 693 -279 690 -262Z",
    sharp:
      "M341 170C351 174 359 186 359 194L359 297C359 304 354 308 348 308C346 308 344 308 341 307C341 307 312 295 305 294C295 294 285 301 285 312L285 488C285 497 276 504 265 504C251 504 242 497 242 488L242 301C240 287 236 268 223 259C206 249 157 229 132 223C120 223 115 240 115 252L115 425C115 433 105 441 95 441C81 441 72 433 72 425L72 230C72 210 63 196 55 192C46 187 17 176 17 176C7 173 0 161 0 153L0 50C0 42 4 37 13 37L16 39C17 39 39 48 50 53L52 55C63 55 72 40 72 29L72 -114C72 -130 65 -143 56 -147C48 -150 17 -163 17 -163C7 -166 0 -177 0 -186L0 -288C0 -297 4 -301 13 -301L16 -300C17 -300 37 -291 50 -287C52 -285 53 -285 55 -285C65 -285 72 -301 72 -308L72 -485C72 -494 81 -501 91 -501C105 -501 115 -494 115 -485L115 -285C115 -266 122 -256 130 -253L217 -217C217 -217 219 -217 219 -217L222 -216C235 -216 242 -233 242 -242L242 -422C242 -431 251 -438 261 -438C276 -438 285 -431 285 -422L285 -217C285 -206 291 -189 301 -184C311 -180 341 -168 341 -168C351 -164 359 -153 359 -144L359 -42C359 -35 354 -30 348 -30C346 -30 344 -30 341 -32L304 -46C295 -46 285 -37 285 -20L285 114C285 124 292 151 304 156ZM242 -65C233 -94 166 -122 132 -122C124 -122 117 -120 115 -115C112 -109 111 -78 111 -43C111 1 112 52 115 63C118 88 184 118 220 118C230 118 239 115 242 109C245 102 248 66 248 27C248 -12 245 -52 242 -65Z",
    flat: "M17 -245C22 -251 26 -252 30 -252C35 -252 39 -249 39 -249C82 -225 117 -186 153 -161C281 -72 325 16 325 82C325 164 262 216 196 220C171 220 137 209 117 196C108 189 92 176 85 176C82 176 81 176 78 177C68 181 62 192 62 202C63 233 72 579 72 608C72 624 59 632 45 632C24 632 1 618 0 592C0 592 6 -230 17 -245ZM68 -117C68 -117 63 -30 63 27C63 50 65 68 66 73C76 102 134 144 167 144C209 144 226 96 226 60C226 -17 160 -95 98 -134C92 -137 88 -138 84 -138C71 -138 68 -124 68 -117Z",
    whole:
      "M311 180C120 180 0 101 0 3C0 -94 82 -180 297 -180C533 -180 608 -98 608 3C608 105 445 180 311 180ZM160 91C176 141 229 148 274 148C373 148 452 42 452 -45C452 -89 433 -130 386 -141C372 -145 356 -147 341 -147C289 -147 236 -112 206 -72C177 -39 156 10 156 56C156 68 157 79 160 91Z",
  },
  IM_KEYS = [
    { l: 0, a: 0, n: 0 },
    { l: 4, a: 0, n: 1 },
    { l: 1, a: 0, n: 2 },
    { l: 5, a: 0, n: 3 },
    { l: 2, a: 0, n: 4 },
    { l: 6, a: 0, n: 5 },
    { l: 3, a: 1, n: 6 },
    { l: 0, a: 1, n: 7 },
    { l: 3, a: 0, n: -1 },
    { l: 6, a: -1, n: -2 },
    { l: 2, a: -1, n: -3 },
    { l: 5, a: -1, n: -4 },
    { l: 1, a: -1, n: -5 },
    { l: 4, a: -1, n: -6 },
    { l: 0, a: -1, n: -7 },
  ],
  IM_SH = [3, 0, 4, 1, 5, 2, 6],
  IM_FL = [6, 2, 5, 1, 4, 0, 3],
  IM_SHY = [8, 5, 9, 6, 3, 7, 4],
  IM_FLY = [4, 7, 3, 6, 2, 5, 1],
  IM_MAJ = [2, 2, 1, 2, 2, 2, 1];
function imIdx() {
  return Number.isInteger(st.imKey) &&
    st.imKey >= 0 &&
    st.imKey < IM_KEYS.length
    ? st.imKey
    : 1;
}
function imK(t) {
  return IM_KEYS[void 0 === t ? imIdx() : t];
}
function imAcc(t, e) {
  return t > 0
    ? IM_SH.indexOf(e) < t
      ? 1
      : 0
    : t < 0 && IM_FL.indexOf(e) < -t
      ? -1
      : 0;
}
function imScale(t, e) {
  const a = void 0 === e ? t.n : e,
    n = [],
    i = 6 === t.l ? 3 : 4;
  for (let e = 0; e < 8; e++) {
    const r = t.l + e,
      s = r % 7,
      l = imAcc(a, s),
      o = i + Math.floor(r / 7);
    n.push({ l: s, a: l, oc: o, midi: 12 * (o + 1) + LETTER_PC[s] + l });
  }
  return n;
}
function imSigTxt(t) {
  return 0 === t ? "işaret yok" : t > 0 ? `${t} diyez` : -t + " bemol";
}
function imSigNotes(t) {
  return (t > 0 ? IM_SH : IM_FL)
    .slice(0, Math.abs(t))
    .map((e) => nn({ l: e, a: t > 0 ? 1 : -1 }));
}
function imName(t) {
  return nn(t) + " majör";
}
function imSolf(t) {
  return solf(t) + " majör";
}
function imRel(t) {
  const e = imScale(t)[5];
  return { l: e.l, a: e.a };
}
function imGlyph(t, e, a, n, i) {
  const r = n / 360;
  return `<path d="${IMG[t]}" transform="translate(${e.toFixed(1)} ${a.toFixed(1)}) scale(${r.toFixed(5)} ${(-r).toFixed(5)})" fill="currentColor" ${i || ""}/>`;
}
function imStaff(t, e) {
  e = e || {};
  const a = (t) => 34 + (10 * (8 - t)) / 2,
    n = t.n,
    i = Math.abs(n),
    r = 46 + 11 * i + (i ? 14 : 6),
    s = e.notes ? 34 : 0,
    l = e.notes ? imScale(t) : [],
    o = Math.max(e.notes ? 0 : 150, r + l.length * s + 10),
    d = e.notes ? 118 : 96;
  let c = `<svg viewBox="0 0 ${o} ${d}" width="${o}" height="${d}" style="color:var(--ink);max-width:100%;height:auto" role="img" aria-label="${imName(t)} donanımı: ${imSigTxt(n)}">`;
  for (let t = 0; t < 5; t++)
    c += `<line x1="4" x2="${o - 4}" y1="${a(2 * t)}" y2="${a(2 * t)}" stroke="currentColor" stroke-width="1"/>`;
  ((c += `<line x1="4" x2="4" y1="${a(8)}" y2="${a(0)}" stroke="currentColor" stroke-width="1"/>`),
    (c += imGlyph("clef", 10, a(2), 10)));
  for (let t = 0; t < i; t++) {
    const r = a(n > 0 ? IM_SHY[t] : IM_FLY[t]),
      s = e.last && t === i - 1;
    c += `<g${s ? ' style="color:var(--seventh)"' : ""}>${imGlyph(n > 0 ? "sharp" : "flat", 46 + 11 * t, r, 10)}</g>`;
  }
  return (
    l.forEach((t, e) => {
      const n = t.l - 2 + 7 * (t.oc - 4),
        i = r + e * s,
        l = a(n),
        o = 0 !== t.a;
      let u = "";
      for (let t = -2; t >= n; t -= 2)
        u += `<line x1="${i - 4}" x2="${i + 21}" y1="${a(t)}" y2="${a(t)}" stroke="currentColor" stroke-width="1"/>`;
      for (let t = 10; t <= n; t += 2)
        u += `<line x1="${i - 4}" x2="${i + 21}" y1="${a(t)}" y2="${a(t)}" stroke="currentColor" stroke-width="1"/>`;
      const m =
        0 === e || 7 === e
          ? "var(--root)"
          : o
            ? "var(--seventh)"
            : "currentColor";
      c += `<g data-midi="${t.midi}" style="cursor:pointer">${u}<rect x="${i - 5}" y="${a(10)}" width="${s - 2}" height="${a(-4) - a(10)}" fill="transparent"/><g style="color:${m}">${imGlyph("whole", i, l, 10)}</g><text x="${i + 8.5}" y="${d - 6}" text-anchor="middle" font-size="12" font-weight="700" fill="${m}">${nn(t)}</text></g>`;
    }),
    c + "</svg>"
  );
}
const IM_ABL = ["'dan", "'den", "'den", "'dan", "'dan", "'dan", "'den"],
  IM_DAT = ["'ya", "'ye", "'ye", "'ya", "'a", "'ya", "'ye"];
function imAbl(t) {
  return (
    SOLF[t.l] +
    (1 === t.a ? " diyezden" : -1 === t.a ? " bemolden" : IM_ABL[t.l])
  );
}
function imDat(t) {
  return SOLF[t] + IM_DAT[t];
}
function imStepName(t) {
  return 2 === t ? "T" : 1 === t ? "Y" : 3 === t ? "1½" : String(t);
}
function imRow(t, e) {
  e = e || {};
  const a = t
    .slice(1)
    .map((e, a) => (((e.midi - t[a].midi) % 12) + 12) % 12 || 12);
  return `<div class="ystrip imrow">${t
    .map((t, n) => {
      const i =
        e.hl === n
          ? "var(--root)"
          : e.mark === n || 0 !== t.a
            ? "var(--seventh)"
            : "var(--line)";
      let r = `<span class="yn${e.hl === n || e.mark === n ? " imon" : ""}" style="--c:${i}" data-midi="${t.midi}"><b>${nn(t)}</b><small>${e.lab ? e.lab(n) : n + 1}</small></span>`;
      return (
        n < a.length &&
          (r += `<span class="ys${e.check && a[n] !== IM_MAJ[n] ? " bad" : 1 === a[n] ? " h" : ""}">${imStepName(a[n])}</span>`),
        r
      );
    })
    .join("")}</div>`;
}
function imPrevIdx(t) {
  const e = IM_KEYS[t];
  if (0 === e.n) return -1;
  const a = e.n > 0 ? e.n - 1 : e.n + 1;
  return IM_KEYS.findIndex((t) => t.n === a);
}
function imBuildUI(t) {
  const e = IM_KEYS[t];
  if (0 === e.n)
    return '<p class="fd">Do majör başlangıç noktasıdır: gamı Do Re Mi Fa Sol La Si Do, hiçbir sesi değiştirmeden tam ve yarım seslerin doğru sırasını (T T Y T T T Y) verir. Diyezli tonlar Sol majörden, bemollü tonlar Fa majörden başlar; yukarıdan birini seç.</p>';
  const a = imPrevIdx(t),
    n = IM_KEYS[a],
    i = imScale(n),
    r = e.n > 0,
    s = r ? 4 : 3,
    l = i[s],
    o = imScale({ l: l.l, a: l.a, n: n.n }, n.n).map((t) => t),
    d = imScale(e),
    c = r ? 6 : 3,
    u = d[c];
  let m = `<p class="pick-label" style="margin-top:6px">1. ${imName(n)} gamının ${r ? "5." : "4."} sesini bul</p>`;
  return (
    (m += imRow(i, { hl: s })),
    (m += `<p class="fd">${imName(n)} (${imSigTxt(n.n)}) gamının ${r ? "beşinci" : "dördüncü"} sesi <b>${nn(l)}</b>. Yeni ton buradan başlar.</p>`),
    (m += `<p class="pick-label" style="margin-top:12px">2. ${imAbl(l)} (${nn(l)}) başlayıp aynı seslerle yaz, adımları kontrol et</p>`),
    (m += imRow(o, { hl: 0, check: !0 })),
    (m += `<p class="fd">Majör gamın adımları <b>T T Y T T T Y</b> olmalı. Kırmızı adımlar kuralı bozuyor: ${r ? "6. ile 7. ses arası yarım, 7. ile 8. ses arası tam ses olmuş. 7. sesi yarım ses <b>yükseltince</b> ikisi de düzelir." : "3. ile 4. ses arası tam, 4. ile 5. ses arası yarım ses olmuş; olması gereken tam tersi. 4. sesi yarım ses <b>indirince</b> ikisi de düzelir."}</p>`),
    (m += `<p class="pick-label" style="margin-top:12px">3. ${r ? "7." : "4."} sesi ${r ? "yükselt" : "indir"}: ${nn(o[c])} → ${nn(u)}</p>`),
    (m += imRow(d, { hl: 0, mark: c, check: !0 })),
    (m += `<p class="fd"><b>${imName(e)}</b> hazır: donanımına yeni ${r ? "diyez" : "bemol"} olarak <b>${nn(u)}</b> eklendi. Toplam ${imSigTxt(e.n)}: ${imSigNotes(e.n).join(" ")}.</p>`),
    m
  );
}
function imTrickUI(t) {
  const e = IM_FL,
    a = e.map((t) => nn({ l: t, a: 0 })),
    n = e.map((t) => SOLF[t]);
  let i = new Set(),
    r = -1,
    s = "";
  if (t.n > 0) {
    const a = (t.l + 6) % 7;
    r = e.indexOf(a);
    for (let t = 6; t >= r; t--) i.add(t);
    s = `<b>${nn(t)}</b> diyezli bir ton. Ton adının bir gerisindeki notayı bul: <b>${SOLF[a]} (${nn({ l: a, a: 0 })})</b>. Dizide sağdan başlayıp ${imDat(a)} kadar say: <b>${i.size}</b>. ${imName(t)} tonunda ${i.size} diyez var.`;
  } else if (t.n < 0) {
    const a = e.indexOf(t.l);
    if (6 === a)
      ((s =
        "<b>Fa majör</b> kuralın tek istisnası: Fa dizinin son notası, sağında nota yok. Fa majörün tek bemolü <b>Si♭</b>; bunu ezberle."),
        i.add(0),
        (r = 0));
    else {
      r = a + 1;
      for (let t = 0; t <= r; t++) i.add(t);
      s = `<b>${nn(t)}</b> bemollü bir ton. Dizide ton adını bul: <b>${SOLF[t.l]}</b>, sonra bir sağa geç: <b>${SOLF[e[r]]}</b>. Soldan başlayıp ${imDat(e[r])} kadar say: <b>${i.size}</b>. ${imName(t)} tonunda ${i.size} bemol var.`;
    }
  } else
    s =
      "Do majörde işaret yok. Kısa yol diyezli ve bemollü tonlar içindir; yukarıdan başka bir ton seç.";
  const l = t.n > 0 ? (t) => 7 - t : (t) => t + 1;
  let o = `<div class="imtr">${e.map((t, e) => `<span class="${i.has(e) ? "on" : ""}${e === r ? " tg" : ""}"><b>${n[e]}</b><small>${a[e]}</small>${i.has(e) ? `<i>${l(e)}</i>` : ""}</span>`).join("")}</div>`;
  return (
    (o +=
      '<div class="imdir"><span>← diyezler sağdan sayılır: Fa Do Sol Re La Mi Si</span><span>bemoller soldan sayılır: Si Mi La Re Sol Do Fa →</span></div>'),
    (o += `<p class="fd">${s}</p>`),
    o
  );
}
function imChords(t) {
  const e = imScale(t).slice(0, 7),
    a = ["", "m", "m", "", "", "m", "dim"];
  return e.map((t, e) => nn(t) + a[e]).join(" · ");
}
function imQNew() {
  const t = IM_KEYS.map((t, e) => e),
    e = t[Math.floor(Math.random() * t.length)],
    a = Math.random() < 0.5 ? "count" : "name",
    n = IM_KEYS[e];
  let i;
  if ("count" === a) {
    const t = [...new Set(IM_KEYS.map((t) => t.n))].filter((t) => t !== n.n);
    for (i = [n.n]; i.length < 4;) {
      const e = t.splice(Math.floor(Math.random() * t.length), 1)[0];
      i.push(e);
    }
  } else {
    const t = IM_KEYS.map((t, e) => e).filter((t) => t !== e);
    for (i = [e]; i.length < 4;) {
      const e = t.splice(Math.floor(Math.random() * t.length), 1)[0];
      i.push(e);
    }
  }
  i.sort(() => Math.random() - 0.5);
  const r = st.imq && st.imq.sc ? st.imq.sc : { r: 0, w: 0 };
  st.imq = { i: e, t: a, opts: i, pick: null, sc: r };
}
function imQuizUI() {
  st.imq || imQNew();
  const t = st.imq,
    e = IM_KEYS[t.i];
  let a = `<p class="fd" style="margin-top:0">Doğru: <b>${t.sc.r}</b> · Yanlış: <b>${t.sc.w}</b></p>`;
  return (
    "count" === t.t
      ? (a += `<p class="imqq"><b>${imName(e)}</b> (${imSolf(e)}) tonunda kaç işaret var?</p>`)
      : (a += `<p class="imqq">Bu donanım hangi majör tonun?</p><div class="imst">${imStaff({ ...e }, {})}</div>`),
    (a += `<div class="chips">${t.opts
      .map((a, n) => {
        const i = "count" === t.t ? a === e.n : a === t.i,
          r = "count" === t.t ? imSigTxt(a) : imName(IM_KEYS[a]);
        return `<button data-ima="${n}" class="${(null === t.pick ? "" : i ? " imok" : t.pick === n ? " imno" : "").trim()}"${null !== t.pick ? " disabled" : ""}>${r}</button>`;
      })
      .join("")}</div>`),
    null !== t.pick &&
      ((a += `<p class="fd">${("count" === t.t ? t.opts[t.pick] === e.n : t.opts[t.pick] === t.i) ? "<b>Doğru.</b> " : "<b>Olmadı.</b> "}${imName(e)}: ${imSigTxt(e.n)}${e.n ? ` (${imSigNotes(e.n).join(" ")})` : ""}. İlgili minörü ${nn(imRel(e))}m, aynı donanımı kullanır.</p>`),
      (a += `<div class="actions"><button class="ghost" data-imq="next">Sonraki soru</button><button class="ghost" data-imk="${t.i}">Bu tonu incele</button></div>`)),
    a
  );
}
function imUI() {
  const t = imIdx(),
    e = IM_KEYS[t];
  let a =
    '<p class="hint" style="margin:0 0 12px">Bir tonun <b>donanımı</b>, o tonun gamında hangi seslerin diyezli ya da bemollü olduğunu söyleyen işaretlerdir. Nota yazısında anahtarın hemen yanına bir kez yazılır ve parça boyunca geçerlidir. Do majörde hiç işaret yoktur; diğer majör tonlarda 1\'den 7\'ye kadar diyez ya da bemol bulunur.</p>';
  return (
    (a += `<section class="card" style="margin-top:0"><p class="pick-label" style="margin:0">Diyezli tonlar</p><div class="chips">${IM_KEYS.map((e, a) => (e.n >= 0 ? `<button data-imk="${a}" aria-pressed="${a === t}">${nn(e)}<small> ${e.n ? e.n + "♯" : "0"}</small></button>` : "")).join("")}</div>`),
    (a += `<p class="pick-label" style="margin-top:10px">Bemollü tonlar</p><div class="chips">${IM_KEYS.map((e, a) => (e.n < 0 ? `<button data-imk="${a}" aria-pressed="${a === t}">${nn(e)}<small> ${-e.n}♭</small></button>` : "")).join("")}</div>`),
    (a += `<div class="imhead"><div><div class="frbig" style="font-size:30px">${imName(e)}</div><p class="fd" style="margin:2px 0 0">${imSolf(e)} · ${imSigTxt(e.n)}${e.n ? ": <b>" + imSigNotes(e.n).join(" ") + "</b>" : ""}</p><p class="fd" style="margin:2px 0 0">İlgili minör: <b>${nn(imRel(e))}m</b> (aynı donanım)</p></div></div>`),
    (a += `<div class="imst">${imStaff(e, { notes: !0, last: !0 })}</div>`),
    (a +=
      '<p class="fd">Notalara dokununca çalar. Altın renkli notalar tonun kökü, mor notalar donanım yüzünden değişen seslerdir; son eklenen işaret de mor gösterilir.</p>'),
    (a += `<p class="fd">Bu tonun akorları: <b>${imChords(e)}</b></p>`),
    (a +=
      '<div class="actions"><button class="ghost" data-imp="scale">Gamı çal</button><button class="ghost" data-imp="gam">Gamı sapta gör</button><button class="ghost" data-imp="cof">Beşli çemberde aç</button></div></section>'),
    (a += '<section class="card imsec"><h2 class="sub">Nasıl kurulur?</h2>'),
    (a += `<p class="fd">${e.n > 0 ? "Diyezli bir tonu, bir önceki tondan kurarız: <b>5. sesten başla, 7. sese diyez koy.</b>" : e.n < 0 ? "Bemollü bir tonu, bir önceki tondan kurarız: <b>4. sesten başla, 4. sese bemol koy.</b>" : ""}</p>`),
    (a += imBuildUI(t) + "</section>"),
    (a += '<div class="imgrid">'),
    (a +=
      '<section class="card imsec"><h2 class="sub">Neden 5. ses ve 7. ses?</h2>'),
    (a +=
      '<p class="fd">Majör gam iki eş parçadan oluşur: <b>T T Y</b> + T + <b>T T Y</b>. Dörder sesten oluşan bu parçalara <b>dörtlü</b> (tetrakord) denir. Do majörde: <b>Do Re Mi Fa</b> | <b>Sol La Si Do</b>.</p>'),
    (a +=
      '<p class="fd"><b>Diyez yönü:</b> Üst dörtlüyü (Sol La Si Do) yeni gamın alt dörtlüsü yaparız; yeni ton bu yüzden <b>5. sesten</b> başlar. Üstüne yeni bir dörtlü gelir: Re Mi Fa Sol. Onun da T T Y olması gerekir, ama Mi–Fa yarım, Fa–Sol tam ses: sıra bozuktur. Fa\'yı yarım ses yükseltince (Fa♯) düzelir; Fa♯ yeni gamın <b>7. sesi</b>dir. Her adımda aynısı olur, bu yüzden diyezler beşli arayla eklenir: <b>Fa Do Sol Re La Mi Si</b>.</p>'),
    (a +=
      '<p class="fd"><b>Bemol yönü:</b> Bu kez alt dörtlüyü (Do Re Mi Fa) yeni gamın üst dörtlüsü yaparız; yeni ton <b>4. sesten</b> (Fa) başlar. Yeni alt dörtlü Fa Sol La Si: T T T. Son adımın yarım ses olması için Si yarım ses iner (Si♭), bu da yeni gamın <b>4. sesi</b>dir. Bemoller dörtlü arayla eklenir: <b>Si Mi La Re Sol Do Fa</b>, yani diyez sırasının tersi.</p>'),
    (a +=
      '<p class="fd"><b>İşin özü:</b> Beşli çemberde yan yana duran iki ton arasında yalnızca <b>tek bir ses</b> farklıdır. Saat yönünde her adım bir diyez ekler (ya da bir bemol siler), ters yönde her adım bir bemol ekler. Donanım, bir tonun Do majörden kaç adım uzakta olduğunun kaydıdır.</p></section>'),
    (a +=
      '<section class="card imsec"><h2 class="sub">Kısa yol: Si Mi La Re Sol Do Fa</h2><p class="fd">Bu dizi bemollerin sırasıdır; tersten okununca (Fa Do Sol Re La Mi Si) diyezlerin sırası olur. Tek bir diziyi ezberlemek ikisine de yeter.</p>'),
    (a += imTrickUI(e)),
    (a +=
      '<p class="fd" style="margin-top:10px"><b>Notadan tonu bulmak için ters kural:</b> Diyezli bir donanımda <b>son diyezin yarım ses üstü</b> tonun adıdır (son diyez Do♯ ise ton Re majör). Bemollü bir donanımda <b>sondan ikinci bemol</b> tonun adıdır (bemoller Si♭ Mi♭ La♭ ise ton Mi♭ majör); tek bemol varsa ton Fa majördür.</p></section>'),
    (a += `<section class="card imsec"><h2 class="sub">Ne işe yarar?</h2><ul class="imul">\n    <li><b>Nota okumak:</b> Donanımı görünce parçanın tonunu ve hangi notaları değiştirerek çalacağını hemen bilirsin; her notanın yanına ayrıca işaret yazılmaz.</li>\n    <li><b>Gamı ve akorları bilmek:</b> ${imName(e)} tonunda ${imSigTxt(e.n)} var, gam ${imScale(
      e,
    )
      .slice(0, 7)
      .map((t) => nn(t))
      .join(
        " ",
      )}; tonun akorları da bu seslerden kurulur.</li>\n    <li><b>Ton değiştirmek:</b> Bir şarkıyı bir beşli yukarı taşırsan tam bir diyez eklenir; nereye taşıdığını donanımdan kontrol edersin.</li>\n    <li><b>Minör tonlar:</b> Her minör ton, ilgili majörüyle (majörün 6. sesi) aynı donanımı kullanır: Em ile G, Dm ile F aynı işaretleri taşır.</li>\n    <li><b>Gitarda:</b> Hangi perdelerin "tona ait" olduğunu bilmek, solo çalarken ve akor seçerken doğru notaya basmanı sağlar.</li></ul></section>`),
    (a += `<section class="card imsec"><h2 class="sub">Kendini dene</h2>${imQuizUI()}</section>`),
    (a += "</div>"),
    a
  );
}
function imClick(t, e) {
  if (void 0 !== e.imk)
    return (
      (st.imKey = Math.max(0, Math.min(IM_KEYS.length - 1, +e.imk))),
      saveUI(),
      window.scrollTo({ top: 0, behavior: "smooth" }),
      !0
    );
  if ("scale" === e.imp)
    return (imScale(imK()).forEach((t, e) => pluck(t.midi, 0.28 * e)), "stop");
  if ("gam" === e.imp) {
    const t = ROOTS.find((t) => pcOf(t) === pcOf(imK()));
    return (
      (st.root = { l: t.l, a: t.a }),
      (st.scale = "major"),
      (st.gv = "box"),
      goTab("gam", !0),
      "stop"
    );
  }
  if ("cof" === e.imp) {
    const t = ROOTS.find((t) => pcOf(t) === pcOf(imK()));
    return (
      (st.key = { l: t.l, a: t.a, minor: !1 }),
      (st.root = { l: t.l, a: t.a }),
      (st.type = "maj"),
      goTab("cof", !0),
      "stop"
    );
  }
  if (void 0 !== e.ima) {
    const t = st.imq;
    if (!t || null !== t.pick) return "stop";
    t.pick = +e.ima;
    const a = IM_KEYS[t.i];
    return (
      ("count" === t.t ? t.opts[t.pick] === a.n : t.opts[t.pick] === t.i)
        ? t.sc.r++
        : t.sc.w++,
      !0
    );
  }
  return "next" === e.imq && (imQNew(), !0);
}
const YS_S = [0, 2, 4, 5, 7, 9, 11],
  YS_Q = ["maj", "m", "m", "maj", "maj", "m", "dim"],
  YS_F = ["T", "S", "T", "S", "D", "T", "D"],
  YS_RN = ["I", "ii", "iii", "IV", "V", "vi", "vii°"],
  YS_ORD = [0, 5, 2, 3, 1, 4, 6],
  YS = { timers: [], step: -1 },
  YS_C = 340,
  YS_R0 = 72,
  YS_DR = 39;
function ysIdx(t) {
  return Number.isInteger(t) && t >= 0 && t < 12 ? t : null;
}
function ysChordsOf(t) {
  const e = MAJ[t];
  return YS_S.map((t, a) => {
    const n = spell(e, a + 1, t);
    return {
      d: a,
      note: n,
      q: YS_Q[a],
      f: YS_F[a],
      rn: YS_RN[a],
      id: pcOf(n) + "|" + YS_Q[a],
    };
  });
}
function ysData() {
  if (YS.data) return YS.data;
  const t = [],
    e = {};
  for (let a = 0; a < 12; a++) {
    const n = ysChordsOf(a),
      i = ((30 * a - 90) * Math.PI) / 180;
    YS_ORD.forEach((r, s) => {
      const l = n[r],
        o = 72 + 39 * s,
        d = {
          k: a,
          j: s,
          ...l,
          x: 340 + o * Math.cos(i),
          y: 340 + o * Math.sin(i),
        };
      (t.push(d), (e[l.id] = e[l.id] || []).push(d));
    });
  }
  return ((YS.data = { nodes: t, by: e }), YS.data);
}
function ysSym(t) {
  return nn(t.note) + ("m" === t.q ? "m" : "dim" === t.q ? "°" : "");
}
function ysKeyName(t) {
  return nn(MAJ[t]) + " majör";
}
function ysCommon(t, e) {
  const a = ysChordsOf(t),
    n = new Set(ysChordsOf(e).map((t) => t.id));
  return a.filter((t) => n.has(t.id));
}
function ysFifths(t, e) {
  let a = (((e - t) % 12) + 12) % 12;
  return a > 6 ? a - 12 : a;
}
function ysPath(t, e) {
  if (t === e) return null;
  const a = ysFifths(t, e),
    n = Math.sign(a),
    i = [t];
  let r = t;
  for (; Math.abs(ysFifths(r, e)) > 2;)
    ((r = (r + 2 * n + 12) % 12), i.push(r));
  i.push(e);
  const s = [{ k: t, id: ysChordsOf(t)[0].id, lab: "I", key: t }];
  for (let t = 1; t < i.length; t++) {
    const e = i[t - 1],
      a = i[t],
      n = ysCommon(e, a),
      r = ysChordsOf(a);
    let l = null;
    (["ii", "IV", "vi", "iii", "I", "V"].some((t) => {
      const e = r.find(
        (e) => e.rn === t && n.some((t) => t.id === e.id) && 0 !== e.d,
      );
      return !!e && ((l = e), !0);
    }),
      !l && n.length && (l = r.find((t) => t.id === n[0].id)),
      l &&
        s.push({
          k: a,
          id: l.id,
          lab: `${(ysChordsOf(e).find((t) => t.id === l.id) || {}).rn || ""} = ${l.rn}`,
          key: a,
          piv: !0,
          from: e,
        }),
      s.push({ k: a, id: r[4].id, lab: "V7", key: a, v7: !0 }),
      s.push({ k: a, id: r[0].id, lab: "I", key: a }));
  }
  return { keys: i, steps: s };
}
function ysNodeOf(t, e) {
  return ysData().nodes.find((a) => a.k === t && a.id === e);
}
function ysCurve(t, e, a, n, i, r) {
  const s = (t.x + e.x) / 2,
    l = (t.y + e.y) / 2,
    o = s + 0.35 * (340 - s),
    d = l + 0.35 * (340 - l);
  return `<path d="M${t.x.toFixed(1)} ${t.y.toFixed(1)} Q${o.toFixed(1)} ${d.toFixed(1)} ${e.x.toFixed(1)} ${e.y.toFixed(1)}" fill="none" stroke="${a}" stroke-width="${n}" stroke-opacity="${i}" stroke-linecap="round"${r ? ' stroke-dasharray="5 5"' : ""}/>`;
}
function ysSVG() {
  const t = ysData(),
    e = ysIdx(st.ysKey),
    a = st.ysChord || null,
    n =
      "path" === st.ysMode
        ? ysPath(ysIdx(st.ysFrom) ?? 0, ysIdx(st.ysTo) ?? 1)
        : null;
  let i =
    '<svg class="ysvg" viewBox="0 0 680 680" width="680" height="680" role="img" aria-label="Ton yıldızı: 12 majör ton ve akorları">';
  [
    [0, 2, "--fnT"],
    [3, 4, "--fnS"],
    [5, 6, "--fnD"],
  ].forEach(([t, e, a]) => {
    const n = 72 + 39 * t - 19.5,
      r = 72 + 39 * e + 19.5;
    i += `<circle cx="340" cy="340" r="${(n + r) / 2}" fill="none" stroke="var(${a})" stroke-opacity=".08" stroke-width="${r - n}"/>`;
  });
  for (let a = 0; a < 12; a++) {
    const n = t.nodes.find((t) => t.k === a && 0 === t.j),
      r = t.nodes.find((t) => t.k === a && 6 === t.j);
    i += `<line x1="${n.x.toFixed(1)}" y1="${n.y.toFixed(1)}" x2="${r.x.toFixed(1)}" y2="${r.y.toFixed(1)}" stroke="var(--line)" stroke-width="${e === a ? 3 : 1.5}"/>`;
  }
  const r = new Set();
  let s = "";
  if (n) {
    n.steps.forEach((t, e) => {
      const a = ysNodeOf(t.k, t.id);
      a && r.add(a.k + "," + a.j);
    });
    for (let t = 1; t < n.steps.length; t++) {
      const e = ysNodeOf(n.steps[t - 1].k, n.steps[t - 1].id),
        a = ysNodeOf(n.steps[t].k, n.steps[t].id);
      if (n.steps[t].piv) {
        const i = ysNodeOf(n.steps[t].from, n.steps[t].id);
        if (i) {
          (r.add(i.k + "," + i.j),
            (s +=
              ysCurve(e, i, "var(--ink)", 2.5, 0.85) +
              ysCurve(i, a, "var(--root)", 3, 0.95, !0)));
          continue;
        }
      }
      e && a && (s += ysCurve(e, a, "var(--ink)", 2.5, 0.85));
    }
  } else if (a && t.by[a]) {
    const n = t.by[a];
    n.forEach((t) => r.add(t.k + "," + t.j));
    for (let t = 0; t < n.length; t++)
      for (let e = t + 1; e < n.length; e++)
        s += ysCurve(n[t], n[e], "var(--root)", 3, 0.9);
    null !== e &&
      t.nodes.filter((t) => t.k === e).forEach((t) => r.add(t.k + "," + t.j));
  } else
    null !== e &&
      t.nodes
        .filter((t) => t.k === e)
        .forEach((a) => {
          (r.add(a.k + "," + a.j),
            0 !== a.j &&
              (t.by[a.id] || []).forEach((t) => {
                t.k !== e &&
                  (r.add(t.k + "," + t.j),
                  (s += ysCurve(a, t, `var(--fn${a.f})`, 2, 0.55)));
              }));
        });
  i += s;
  const l = r.size > 0;
  t.nodes.forEach((t) => {
    const e = !l || r.has(t.k + "," + t.j),
      a = `var(--fn${t.f})`,
      s = 0 === t.j ? 19 : 16,
      o = ysSym(t),
      d = "maj" === t.q ? a : "var(--surface)",
      c = "maj" === t.q ? "#fff" : a,
      u =
        n &&
        YS.step >= 0 &&
        n.steps[YS.step] &&
        n.steps[YS.step].k === t.k &&
        n.steps[YS.step].id === t.id;
    i += `<g data-ysn="${t.k},${t.j}" style="cursor:pointer" opacity="${e ? 1 : 0.22}"><circle cx="${t.x.toFixed(1)}" cy="${t.y.toFixed(1)}" r="${s + (u ? 4 : 0)}" fill="${d}" stroke="${u ? "var(--ink)" : a}" stroke-width="${u ? 4 : "maj" === t.q ? 0 : 2.6}"${"dim" === t.q ? ' stroke-dasharray="3 2.5"' : ""}/><text x="${t.x.toFixed(1)}" y="${(t.y + 4.5).toFixed(1)}" text-anchor="middle" font-size="${o.length > 3 ? 10.5 : o.length > 2 ? 12 : 13.5}" font-weight="800" fill="${c}" pointer-events="none">${o}</text></g>`;
  });
  for (let t = 0; t < 12; t++) {
    const a = ((30 * t - 90) * Math.PI) / 180,
      n = 334;
    i += `<text x="${(340 + n * Math.cos(a)).toFixed(1)}" y="${(340 + n * Math.sin(a) + 4).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="${e === t ? "var(--ink)" : "var(--muted)"}" data-ysk="${t}" style="cursor:pointer">${nn(MAJ[t])}</text>`;
  }
  return (
    (i += `<circle cx="340" cy="340" r="40" fill="var(--bg)" stroke="var(--line)"/><text x="340" y="337" text-anchor="middle" font-size="12" font-weight="800" fill="var(--ink)">${n ? nn(MAJ[n.keys[0]]) + " → " + nn(MAJ[n.keys[n.keys.length - 1]]) : null !== e ? nn(MAJ[e]) : "12 ton"}</text><text x="340" y="353" text-anchor="middle" font-size="10" fill="var(--muted)">${n ? "ton geçişi" : null !== e ? SIG[e] : "beşli çember"}</text>`),
    i + "</svg>"
  );
}
function ysPlay(t, e) {
  const [a, n] = t.split("|"),
    i = voicings(
      hcc(
        ROOTS.find((t) => pcOf(t) === +a),
        n,
      ),
    )[0];
  i &&
    (e
      ? YS.timers.push(setTimeout(() => strum(i.frets), 1e3 * e))
      : strum(i.frets));
}
function ysStop() {
  (YS.timers.forEach(clearTimeout), (YS.timers = []), (YS.step = -1));
}
function ysPlayPath() {
  ysStop();
  const t = ysPath(ysIdx(st.ysFrom) ?? 0, ysIdx(st.ysTo) ?? 1);
  t &&
    (t.steps.forEach((t, e) => {
      YS.timers.push(
        setTimeout(() => {
          YS.step = e;
          const a = t.v7 ? t.id.replace("|maj", "|7") : t.id,
            [n, i] = a.split("|"),
            r = voicings(
              hcc(
                ROOTS.find((t) => pcOf(t) === +n),
                i,
              ),
            )[0];
          (r && strum(r.frets), ysPaint());
        }, 1100 * e),
      );
    }),
    YS.timers.push(
      setTimeout(
        () => {
          ((YS.step = -1), ysPaint());
        },
        1100 * t.steps.length + 400,
      ),
    ));
}
function ysPaint() {
  const t = document.getElementById("ysWrap");
  if (t && "yildiz" === st.tab) {
    t.innerHTML = ysSVG();
    const e = document.getElementById("ysSteps");
    e && (e.innerHTML = ysStepsHTML());
  }
}
function ysStepsHTML() {
  const t = ysPath(ysIdx(st.ysFrom) ?? 0, ysIdx(st.ysTo) ?? 1);
  return t
    ? `<div class="yssteps">${t.steps
        .map((t, e) => {
          const a = ysNodeOf(t.k, t.id);
          let n = a ? ysSym(a) : "";
          return (
            t.v7 && (n += "7"),
            `<span class="${YS.step === e ? "on" : ""}${t.piv ? " piv" : ""}"><b>${n}</b><small>${t.piv ? "köprü: " + t.lab : ysKeyName(t.k).replace(" majör", "") + " " + t.lab}</small></span>`
          );
        })
        .join("<i>→</i>")}</div>`
    : '<p class="fd">Başlangıç ve hedef ton aynı.</p>';
}
function ysInfo() {
  const t = ysData(),
    e = ysIdx(st.ysKey),
    a = st.ysChord;
  let n = "";
  if ("path" === st.ysMode) {
    const t = ysPath(ysIdx(st.ysFrom) ?? 0, ysIdx(st.ysTo) ?? 1),
      e = (t) =>
        MAJ.map(
          (e, a) =>
            `<option value="${a}"${t === a ? " selected" : ""}>${nn(e)} majör</option>`,
        ).join("");
    if (
      ((n += `<div class="row" style="gap:10px;flex-wrap:wrap;align-items:center"><label class="fnkey"><span>Nereden</span><select data-ys="from">${e(ysIdx(st.ysFrom) ?? 0)}</select></label><label class="fnkey"><span>Nereye</span><select data-ys="to">${e(ysIdx(st.ysTo) ?? 1)}</select></label><button class="play" data-ysp="path">${PLAY_ICON}Geçişi çal</button></div>`),
      (n += `<div id="ysSteps">${ysStepsHTML()}</div>`),
      t)
    ) {
      const e = Math.abs(ysFifths(t.keys[0], t.keys[t.keys.length - 1]));
      n += `<p class="fd">${ysKeyName(t.keys[0])} ile ${ysKeyName(t.keys[t.keys.length - 1])} çemberde ${e} adım uzakta. ${e <= 2 ? "Ortak akorları olduğu için doğrudan geçilir: önce iki tonda da bulunan <b>köprü akor</b> çalınır, sonra hedef tonun <b>V7</b> akoru yeni tonu duyurur ve <b>I</b> ile varılır." : `Ortak akorları yok; bu yüzden yol, çemberde iki adımda bir ara tona uğrar (${t.keys.slice(1, -1).map(ysKeyName).join(", ")}). Her durakta köprü akor, V7 ve I tekrarlanır.`} Kesikli altın çizgi köprünün iki tondaki yerini birleştirir.</p>`;
    }
    return n;
  }
  if (a && t.by[a]) {
    const e = t.by[a],
      i = e[0],
      r = ysSym(i);
    return (
      (n += `<p class="fd"><b>${r}</b> ${e.length > 1 ? `${e.length} tonda bulunur: ${e.map((t) => `${ysKeyName(t.k)} tonunda <b>${t.rn}</b>`).join(", ")}.` : `yalnızca ${ysKeyName(i.k)} tonunda bulunur (${i.rn}).`} ${e.length > 1 ? "Bu tonlar arasında geçerken bu akor <b>köprü</b> olur: hepsine aittir, bu yüzden kulak yeni tona yumuşakça taşınır." : "Eksik akor tek bir tona aittir; bu yüzden tonu kesin olarak belli eder."}</p>`),
      (n += `<div class="actions"><button class="ghost" data-ysp="${a}">${r} çal</button><button class="ghost" data-ysc="0">Seçimi kaldır</button></div>`),
      n
    );
  }
  if (null !== e) {
    const t = ysChordsOf(e);
    ((n += `<p class="fd"><b>${ysKeyName(e)}</b> · ${SIG[e]} · ilgili minör <b>${nn(MIN[e])}m</b></p>`),
      (n += `<div class="yschips">${YS_ORD.map((e) => {
        const a = t[e],
          n = nn(a.note) + ("m" === a.q ? "m" : "dim" === a.q ? "°" : "");
        return `<button data-ysp="${a.id}" style="--fc:var(--fn${a.f})"><small>${a.rn}</small><b>${n}</b></button>`;
      }).join("")}</div>`));
    const a = (e + 11) % 12,
      i = (e + 1) % 12;
    return (
      (n += `<p class="fd">Çemberdeki komşuları <b>${nn(MAJ[a])}</b> ve <b>${nn(MAJ[i])}</b> ile ortak akorları: ${ysCommon(
        e,
        a,
      )
        .map((t) => nn(t.note) + ("m" === t.q ? "m" : ""))
        .join(", ")} ve ${ysCommon(e, i)
        .map((t) => nn(t.note) + ("m" === t.q ? "m" : ""))
        .join(
          ", ",
        )}. Çizgiler, bu tonun akorlarının başka hangi tonlarda bulunduğunu gösterir.</p>`),
      (n += `<div class="actions"><button class="ghost" data-ysk="none">Seçimi kaldır</button><button class="ghost" data-ysgo="${e}">${nn(MAJ[e])} majörden geçiş bul</button></div>`),
      n
    );
  }
  return '<p class="fd">Bir tonun merkezdeki <b>I</b> akoruna ya da dıştaki ton adına dokun: o tonun akorları ve başka tonlarla bağlantıları belirir. Herhangi bir akora dokununca o akorun bulunduğu bütün tonlar yanar.</p>';
}
function ysUI() {
  let t =
    '<p class="hint" style="margin:0 0 12px">Her kol bir majör tondur; kollar beşli çember sırasıyla dizilir. Kolun üzerinde o tonun yedi akoru içten dışa görevlerine göre durur: <span class="fn" style="--fc:var(--fnT)">dinlenme</span> (I, vi, iii), <span class="fn" style="--fc:var(--fnS)">yolculuk</span> (IV, ii), <span class="fn" style="--fc:var(--fnD)">gerilim</span> (V, vii°). Aynı akor birden fazla tonda bulunur; bu ortak akorlar tonlar arasında köprüdür.</p>';
  return (
    (t += `<div class="row" style="gap:10px;flex-wrap:wrap"><div class="seg" role="group" aria-label="Görünüm"><button data-ysm="key" aria-pressed="${"path" !== st.ysMode}">Ton ve akorlar</button><button data-ysm="path" aria-pressed="${"path" === st.ysMode}">Ton geçişi</button></div><button class="ghost ysz" data-ysz="1" aria-pressed="${!!st.ysZoom}">${st.ysZoom ? "Küçült" : "Büyüt"}</button></div>`),
    (t += `<div class="ysgrid"><div><div class="yswrap${st.ysZoom ? " zoom" : ""}" id="ysWrap">${ysSVG()}</div>`),
    (t +=
      '<div class="yslegend"><span><i class="f"></i>majör</span><span><i class="r"></i>minör</span><span><i class="d"></i>eksik</span></div></div>'),
    (t += `<section class="card ysinfo">${ysInfo()}</section></div>`),
    t
  );
}
function ysClick(t, e) {
  if (e.ysn) {
    const [t, a] = e.ysn.split(",").map(Number),
      n = ysData().nodes.find((e) => e.k === t && e.j === a);
    return n
      ? ("path" === st.ysMode && (st.ysMode = "key"),
        ysStop(),
        0 === a
          ? ((st.ysKey = t), (st.ysChord = null))
          : ((st.ysChord = st.ysChord === n.id ? null : n.id),
            (void 0 !== st.ysKey && null !== st.ysKey) || (st.ysKey = t)),
        ysPlay(n.id),
        saveUI(),
        !0)
      : "stop";
  }
  return void 0 !== e.ysk
    ? (ysStop(),
      "none" === e.ysk
        ? ((st.ysKey = null), (st.ysChord = null))
        : ((st.ysKey = +e.ysk),
          (st.ysChord = null),
          ysPlay(ysChordsOf(+e.ysk)[0].id)),
      (st.ysMode = "key"),
      saveUI(),
      !0)
    : void 0 !== e.ysc
      ? ((st.ysChord = null), !0)
      : e.ysm
        ? (ysStop(),
          (st.ysMode = e.ysm),
          "path" === e.ysm &&
            null === ysIdx(st.ysFrom) &&
            ((st.ysFrom = ysIdx(st.ysKey) ?? 0),
            (st.ysTo = (st.ysFrom + 1) % 12)),
          saveUI(),
          !0)
        : void 0 !== e.ysgo
          ? (ysStop(),
            (st.ysMode = "path"),
            (st.ysFrom = +e.ysgo),
            (null !== ysIdx(st.ysTo) && st.ysTo !== st.ysFrom) ||
              (st.ysTo = (st.ysFrom + 1) % 12),
            saveUI(),
            !0)
          : e.ysz
            ? ((st.ysZoom = !st.ysZoom), saveUI(), !0)
            : !!e.ysp &&
              ("path" === e.ysp
                ? (ysPlayPath(), "stop")
                : (ysPlay(e.ysp), "stop"));
}
function ysInput(t) {
  const e = t.dataset && t.dataset.ys;
  return (
    !!e &&
    (ysStop(),
    "from" === e ? (st.ysFrom = +t.value) : (st.ysTo = +t.value),
    saveUI(),
    render(),
    !0)
  );
}
const RF_LIB = [
    {
      id: "pent1",
      n: "Minör pentatonik merdiven",
      sty: "A minör pentatonik, Kutu 1 (5. perde). Alternatif pena: aşağı-yukarı.",
      bpm: 100,
      txt: "6-5/2 6-8/2 5-5/2 5-7/2 4-5/2 4-7/2 3-5/2 3-7/2 2-5/2 2-8/2 1-5/2 1-8/2 1-5/2 2-8/2 2-5/2 3-7/2 3-5/2 4-7/2 4-5/2 5-7/2 5-5/2 6-8/2 6-5/4",
    },
    {
      id: "boogie",
      n: "Blues boogie",
      sty: "E ve A üzerinde klasik boogie kalıbı. Kalın teller, avuçla hafif susturarak (palm mute).",
      bpm: 120,
      txt: "6-0+5-2/2 6-0+5-2/2 6-0+5-4/2 6-0+5-4/2 6-0+5-2/2 6-0+5-2/2 6-0+5-4/2 6-0+5-4/2 5-0+4-2/2 5-0+4-2/2 5-0+4-4/2 5-0+4-4/2 5-0+4-2/2 5-0+4-2/2 5-0+4-4/2 5-0+4-4/2",
    },
    {
      id: "rock",
      n: "Power chord riffi",
      sty: "E, G ve A power chord. Hepsi aşağı vuruş; uzun akorları tam süresince tut.",
      bpm: 110,
      txt: "6-0/2 6-0/2 6-3+5-5/4 6-0/2 6-5+5-7/4 6-3+5-5/2 6-0/2 6-0/2 6-7+5-9/4 6-5+5-7/4 6-3+5-5/4",
    },
    {
      id: "hicaz",
      n: "Hicaz cümlesi",
      sty: "A kökünde Hicaz: ♭2 ile 3 arasındaki bir buçuk sesi duy. Çıkış ve iniş.",
      bpm: 90,
      txt: "6-5/2 6-6/2 5-4/2 5-5/2 5-7/2 4-4/2 4-5/2 4-7/2 4-5/2 4-4/2 5-7/2 5-5/2 5-4/2 6-6/2 6-5/4",
    },
    {
      id: "funk",
      n: "Funk onaltılık",
      sty: "E minör pentatonik, D telinde. Susların yerinde el yine sallanır, tele değmez.",
      bpm: 90,
      txt: "4-2/1 r/1 4-2/1 4-5/1 r/2 4-2/1 r/1 5-5/1 5-2/1 r/2 4-2/2 4-0/2 4-2/1 r/1 4-2/1 4-5/1 r/2 4-7/1 r/1 4-5/1 4-2/1 r/2 5-5/2 5-2/2",
    },
    {
      id: "arp",
      n: "Arpej: Am – F – C – G",
      sty: "Akoru basılı tut, telleri tek tek çal. Notalar birbirine karışarak çınlasın.",
      bpm: 80,
      txt: "5-0/2 4-2/2 3-2/2 2-1/2 1-0/2 2-1/2 3-2/2 4-2/2 4-3/2 3-2/2 2-1/2 1-0/2 2-1/2 3-2/2 2-1/2 3-2/2 5-3/2 4-2/2 3-0/2 2-1/2 1-0/2 2-1/2 3-0/2 4-2/2 6-3/2 5-2/2 4-0/2 3-0/2 2-0/2 1-3/2 2-0/2 3-0/2",
    },
    {
      id: "krom",
      n: "Kromatik ısınma 1-2-3-4",
      sty: "Her perdeye bir parmak: 1. perde işaret, 4. perde serçe. Parmakları telin üstünde tut.",
      bpm: 100,
      txt: "6-1/2 6-2/2 6-3/2 6-4/2 5-1/2 5-2/2 5-3/2 5-4/2 4-1/2 4-2/2 4-3/2 4-4/2 3-1/2 3-2/2 3-3/2 3-4/2 2-1/2 2-2/2 2-3/2 2-4/2 1-1/2 1-2/2 1-3/2 1-4/2",
    },
    {
      id: "turku",
      n: "Uşşak ezgisi",
      sty: "A kökünde Uşşak dizisinde kısa bir ezgi. Ezgi 4. sese (D) yaslanıp köke iner.",
      bpm: 80,
      txt: "2-0/2 2-1/2 2-3/4 2-1/2 2-0/2 3-2/4 2-1/2 2-3/2 1-0/2 2-3/2 2-1/2 2-0/2 2-1/2 2-0/2 3-2/16",
    },
  ],
  RF = {
    on: !1,
    mode: "",
    passes: [],
    timer: 0,
    raf: 0,
    stream: null,
    an: null,
    anP: null,
    buf: null,
    bufP: null,
    nf: 0,
    lastRms: 0,
    lastOn: 0,
    pend: null,
    lastM: null,
    stab: null,
    q: [],
    hist: [],
    passN: 0,
    cnt: -1,
    err: "",
    evalT: [],
  };
function rfParse(t) {
  const e = [];
  let a = 0;
  return (
    t
      .trim()
      .split(/\s+/)
      .forEach((t) => {
        const [n, i] = t.split("/"),
          r = Math.max(1, +i || 2);
        ("r" !== n &&
          n.split("+").forEach((t) => {
            const [n, i] = t.split("-").map(Number);
            n >= 1 &&
              n <= 6 &&
              i >= 0 &&
              i <= 24 &&
              e.push({ t: a, s: 6 - n, f: i, d: r });
          }),
          (a += r));
      }),
    { notes: e, len: Math.max(16, 16 * Math.ceil(a / 16)) }
  );
}
function rfUser() {
  try {
    const t = JSON.parse(localStorage.getItem("riffUser") || "[]");
    return Array.isArray(t)
      ? t.filter((t) => t && t.id && Array.isArray(t.notes))
      : [];
  } catch (t) {
    return [];
  }
}
function rfUserSave(t) {
  try {
    localStorage.setItem("riffUser", JSON.stringify(t.slice(0, 30)));
  } catch (t) {}
}
function rfLog() {
  try {
    return JSON.parse(localStorage.getItem("riffLog") || "{}") || {};
  } catch (t) {
    return {};
  }
}
function rfLogSave(t) {
  try {
    localStorage.setItem("riffLog", JSON.stringify(t));
  } catch (t) {}
}
function rfAll() {
  const ders = drsLoad();
  return RF_LIB.map((t) => {
    const e = rfParse(t.txt);
    return { ...t, notes: e.notes, len: e.len };
  })
    .concat(
      ders
        ? [
            {
              ...ders,
              ders: !0,
              len: Math.max(
                16,
                16 *
                  Math.ceil(
                    Math.max(...ders.notes.map((t) => t.t + t.d), 1) / 16,
                  ),
              ),
            },
          ]
        : [],
    )
    .concat(
      rfUser().map((t) => ({
        ...t,
        user: !0,
        len: Math.max(
          16,
          16 * Math.ceil(Math.max(...t.notes.map((t) => t.t + t.d), 1) / 16),
        ),
      })),
    );
}
function rfCur() {
  const t = rfAll();
  return t.find((t) => t.id === st.rfId) || t[0];
}
function rfBars(t) {
  return t.len / 16;
}
function rfRange(t) {
  const e = rfBars(t);
  let a = Math.max(1, Math.min(e, st.rfA || 1)),
    n = Math.max(1, Math.min(e, st.rfB || e));
  return (n < a && ([a, n] = [n, a]), [a, n]);
}
function rfGroups(t) {
  const [e, a] = rfRange(t),
    n = 16 * (e - 1),
    i = 16 * a,
    r = {};
  return (
    t.notes.forEach((t, e) => {
      t.t < n ||
        t.t >= i ||
        (r[t.t] = r[t.t] || []).push({ ...t, i: e, midi: TUNING[t.s] + t.f });
    }),
    Object.keys(r)
      .map(Number)
      .sort((t, e) => t - e)
      .map((t) => ({ t: t - n, notes: r[t] }))
  );
}
function rfTarget(t) {
  return (
    rfLog()[t.id],
    st.rfTgt && st.rfTgt[t.id] ? st.rfTgt[t.id] : t.bpm || 90
  );
}
function rfStartBpm(t) {
  return Math.max(30, Math.round((rfTarget(t) * (st.rfPct || 50)) / 100));
}
const RF_W = 14,
  RF_L = 26,
  RF_T = 26,
  RF_SH = 17,
  RF_ROWH = 127;
let RFG = { w: 0, m: 1, cw: 14 };
function rfTabGeo(t, e) {
  const a = Math.max(1, Math.ceil(t.len / 16));
  let n = 99;
  for (let e = 1; e < t.notes.length; e++) {
    const a = t.notes[e].t - t.notes[e - 1].t;
    a > 0 && a < n && (n = a);
  }
  const i = n <= 1 ? 12 : 9,
    r = Math.max(120, e - 26 - 12),
    s = Math.max(1, Math.min(a, Math.floor(r / (16 * i))));
  return {
    w: e,
    m: s,
    cw: Math.min(22, r / (16 * s)),
    nM: a,
    rows: Math.ceil(a / s),
  };
}
function rfTabXY(t) {
  const e = 16 * RFG.m,
    a = Math.min(Math.floor(t / e), RFG.rows - 1);
  return { x: 26 + (t - a * e) * RFG.cw, row: a, y0: 127 * a };
}
function rfTabSVG(t, e) {
  const a = rfTabGeo(
    t,
    (e =
      e || RFG.w || Math.min(document.documentElement.clientWidth - 56, 1100)),
  );
  RFG = a;
  const n = a.cw,
    i = 16 * a.m,
    r = Math.ceil(26 + i * n + 12),
    s = 127 * a.rows + 4,
    [l, o] = rfRange(t);
  let d = `<svg class="rftab" viewBox="0 0 ${r} ${s}" width="${r}" height="${s}" role="img" aria-label="${t.n} tabı">`;
  for (let e = 0; e < a.rows; e++) {
    const a = 127 * e,
      r = e * i,
      s = Math.min(t.len, r + i),
      c = 26 + (s - r) * n,
      u = Math.max(r, 16 * (l - 1)),
      m = Math.min(s, 16 * o);
    m > u &&
      (d += `<rect x="${26 + (u - r) * n}" y="${a + 26 - 12}" width="${(m - u) * n}" height="109" rx="6" fill="var(--root)" fill-opacity=".08"/>`);
    for (let t = 0; t < 6; t++) {
      const e = a + 26 + 17 * t;
      d += `<line x1="20" x2="${c}" y1="${e}" y2="${e}" stroke="var(--line)" stroke-width="1.2"/><text x="6" y="${e + 4}" font-size="11" fill="var(--muted)">${STR[5 - t]}</text>`;
    }
    for (let t = r; t <= s; t += 4) {
      const e = 26 + (t - r) * n,
        i = t % 16 == 0;
      ((d += `<line x1="${e - 1}" x2="${e - 1}" y1="${a + 26}" y2="${a + 26 + 85}" stroke="${i ? "var(--muted)" : "var(--line)"}" stroke-width="${i ? 1.6 : 0.6}" ${i ? "" : 'stroke-dasharray="2 3"'}/>`),
        i &&
          t < s &&
          (d += `<text x="${e + 3}" y="${a + 26 - 14}" font-size="10" fill="var(--muted)">${t / 16 + 1}</text>`));
    }
  }
  return (
    t.notes.forEach((t, e) => {
      const a = rfTabXY(t.t),
        i = a.x + n / 2,
        r = a.y0 + 26 + 17 * (5 - t.s),
        s = String(t.f),
        l = s.length > 1 ? 16 : 10;
      d += `<g class="rfn" id="rfN${e}"><rect x="${i - l / 2}" y="${r - 8}" width="${l}" height="15" rx="3" fill="var(--surface)"/><text x="${i}" y="${r + 4.5}" text-anchor="middle" font-size="12.5" font-weight="800" fill="currentColor">${s}</text></g>`;
    }),
    (d +=
      '<line id="rfHead" x1="-10" x2="-10" y1="12" y2="125" stroke="var(--root)" stroke-width="3" stroke-linecap="round"/>'),
    d + "</svg>"
  );
}
function rfTabFit() {
  const t = document.getElementById("rfTabW");
  if (!t || "riff" !== st.tab) return;
  const e = t.clientWidth;
  if (!e || Math.abs(e - RFG.w) < 2) return;
  const a = [...t.querySelectorAll(".rfn")].map((t) => t.getAttribute("class"));
  ((t.innerHTML = rfTabSVG(rfCur(), e)),
    t.querySelectorAll(".rfn").forEach((t, e) => {
      a[e] && t.setAttribute("class", a[e]);
    }));
}
function rfNeck(t, e, a) {
  const n = t.notes.map((t) => t.f).filter((t) => t > 0);
  let i = n.length ? Math.max(1, Math.min(...n) - 1) : 1,
    r = n.length ? Math.max(...n) + 1 : 5;
  r - i < 4 && (r = i + 4);
  const s = 38,
    l = 30,
    o = r - i + 1,
    d = l + s * o + 12,
    c = (t) => (0 === t ? 16 : l + s * (t - i + 0.5));
  let u = `<svg viewBox="0 0 ${d} 152" width="${d}" height="152" class="rfnk" role="img" aria-label="Sapta sıradaki nota">`;
  u += `<rect x="30" y="4" width="${s * o}" height="126" rx="3" fill="var(--board)"/>`;
  for (let t = 0; t <= o; t++)
    u += `<line x1="${l + s * t}" x2="${l + s * t}" y1="4" y2="130" stroke="${1 === i && 0 === t ? "var(--bone)" : "var(--fret)"}" stroke-width="${1 === i && 0 === t ? 5 : 1.6}"/>`;
  for (let t = 0; t < 6; t++) {
    const e = 12 + 22 * (5 - t);
    u += `<line x1="30" x2="${l + s * o}" y1="${e}" y2="${e}" stroke="var(--string)" stroke-width="${(2.2 - 0.3 * t).toFixed(2)}"/><text x="4" y="${e + 4}" font-size="11" fill="var(--muted)">${STR[t]}</text>`;
  }
  for (let t = i; t <= r; t++)
    u += `<text x="${l + s * (t - i + 0.5)}" y="146" text-anchor="middle" font-size="11" fill="var(--muted)">${t}</text>`;
  const m = new Set();
  t.notes.forEach((t) => {
    const e = t.s + "," + t.f;
    m.has(e) ||
      (m.add(e),
      (u += `<circle cx="${c(t.f)}" cy="${12 + 22 * (5 - t.s)}" r="7" fill="var(--bone)" opacity=".28"/>`));
  });
  const p = (t, e) => {
    t &&
      t.notes.forEach((t) => {
        const a = c(t.f),
          n = 12 + 22 * (5 - t.s);
        u +=
          "c" === e
            ? `<circle cx="${a}" cy="${n}" r="11" fill="var(--root)"/><text x="${a}" y="${n + 4}" text-anchor="middle" font-size="11" font-weight="800" fill="#2A1C05">${t.f}</text>`
            : `<circle cx="${a}" cy="${n}" r="11" fill="none" stroke="var(--third)" stroke-width="3"/>`;
      });
  };
  return (p(a, "n"), p(e, "c"), u + "</svg>");
}
function rfLat() {
  return "function" == typeof lpLat ? lpLat() : 0.08;
}
function rfSpb(t) {
  return 60 / t;
}
function rfNewPass(t) {
  const e = rfCur(),
    a = rfGroups(e),
    [n, i] = rfRange(e),
    r = RF.bpm,
    s = rfSpb(r) / 4,
    l = {
      n: ++RF.passN,
      start: t,
      bpm: r,
      s16: s,
      len: 16 * (i - n + 1),
      end: t + 16 * (i - n + 1) * s,
      groups: a.map((e) => ({ ...e, T: t + e.t * s, res: null })),
    };
  (RF.passes.push(l), RF.passes.length > 4 && RF.passes.shift());
  const o = st.rfMet || "on",
    d = 4 * (i - n + 1);
  for (let e = 0; e < d; e++)
    (("on" === o || ("first" === o && e < 4)) &&
      RF.q.push({ t: t + 4 * e * s, kind: "c", lv: e % 4 == 0 ? 1 : 0 }),
      RF.q.push({ t: t + 4 * e * s, kind: "v", beat: e % 4 }));
  return (
    ("listen" === RF.mode || (st.rfGuide && !st.rfMic)) &&
      l.groups.forEach((t) =>
        t.notes.forEach((e) => RF.q.push({ t: t.T, kind: "n", midi: e.midi })),
      ),
    RF.evalT.push(
      setTimeout(
        () => rfEvalPass(l),
        Math.max(0, 1e3 * (l.end + 0.45 - ac().currentTime)),
      ),
    ),
    l
  );
}
function rfSched() {
  if (!RF.on) return;
  const t = ac().currentTime,
    e = RF.passes[RF.passes.length - 1];
  if (
    (e &&
      e.end < t + 0.25 &&
      "listen" !== RF.mode &&
      !e.next &&
      ((e.next = !0), rfNewPass(e.end)),
    "listen" === RF.mode && e && t > e.end + 0.3)
  )
    rfStop();
  else if (
    ((RF.q = RF.q.filter(
      (e) =>
        e.t > t + 0.12 ||
        (e.t < t - 0.05 ||
          ("c" === e.kind
            ? click(e.t, e.lv)
            : "n" === e.kind
              ? pluck(e.midi, Math.max(0, e.t - t), 0.3)
              : "v" === e.kind &&
                setTimeout(() => rfBeat(e.beat), Math.max(0, 1e3 * (e.t - t)))),
        !1),
    )),
    st.rfMic && RF.stream && "run" === RF.mode)
  ) {
    const e = t - rfLat() - 0.5;
    RF.passes.forEach((t) =>
      t.groups.forEach((a, n) => {
        !a.res &&
          a.T < e &&
          ((a.res = "r"),
          a.bad ? ((a.heard = a.bad.m), (a.dt = a.bad.dt)) : (a.miss = !0),
          rfMark(t, n));
      }),
    );
  }
}
function rfBeat(t) {
  const e = document.getElementById("rfBeats");
  e && [...e.children].forEach((e, a) => e.classList.toggle("on", a === t));
}
async function rfStart(t) {
  rfStop(!0);
  const e = ac();
  ("function" == typeof stopRt && rt.on && stopRt(!0),
    "function" == typeof gkStop && gkStop(),
    (RF.mode = t),
    (RF.err = ""));
  const a = rfCur();
  if (
    ("run" === t
      ? st.rfBpmCur && st.rfBpmCur[a.id]
        ? (RF.bpm = Math.min(rfTarget(a), st.rfBpmCur[a.id]))
        : (RF.bpm = rfStartBpm(a))
      : (RF.bpm = st.rfListenBpm || rfTarget(a)),
    (RF.hist = "run" === t ? [] : RF.hist),
    (RF.passN = 0),
    (RF.passes = []),
    (RF.q = []),
    (RF.cleanRun = 0),
    (RF.passCnt = 0),
    "run" === t && st.rfMic)
  )
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia)
        throw { name: "NoMedia" };
      micOn();
      try {
        RF.stream = await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: !1,
            noiseSuppression: !1,
            autoGainControl: !1,
          },
        });
      } catch (t) {
        throw (micOff(), t);
      }
      const t = e.createMediaStreamSource(RF.stream);
      ((RF.an = e.createAnalyser()),
        (RF.an.fftSize = 1024),
        t.connect(RF.an),
        (RF.buf = new Float32Array(1024)));
      const a = e.createBiquadFilter();
      ((a.type = "lowpass"),
        (a.frequency.value = 1500),
        (a.Q.value = 0.6),
        (RF.anP = e.createAnalyser()),
        (RF.anP.fftSize = 2048),
        (RF.anP.smoothingTimeConstant = 0),
        (RF.fl = new Float32Array(1024)),
        (RF.flPrev = null),
        (RF.flAvg = 0),
        t.connect(a).connect(RF.anP),
        (RF.bufP = new Float32Array(2048)),
        (RF.anF = e.createAnalyser()),
        (RF.anF.fftSize = 8192),
        (RF.anF.smoothingTimeConstant = 0),
        t.connect(RF.anF),
        (RF.specs = []),
        (RF.nf = 0),
        (RF.lastRms = 0),
        (RF.pend = null),
        (RF.lastM = null),
        (RF.stab = null));
    } catch (t) {
      ((RF.err =
        t && "NotAllowedError" === t.name
          ? "Mikrofon izni verilmedi; mikrofonsuz devam ediliyor."
          : "Mikrofona erişilemedi; mikrofonsuz devam ediliyor."),
        (RF.stream = null));
    }
  RF.on = !0;
  const n = e.currentTime + 0.15,
    i = rfSpb(RF.bpm) / 4;
  if ("run" === t) {
    for (let t = 0; t < 4; t++)
      ("off" !== (st.rfMet || "on") &&
        RF.q.push({ t: n + 4 * t * i, kind: "c", lv: 0 === t ? 1 : 0 }),
        RF.q.push({ t: n + 4 * t * i, kind: "v", beat: t }),
        RF.q.push({ t: n + 4 * t * i, kind: "cnt", k: t }));
    ((RF.countEnd = n + 16 * i), rfNewPass(RF.countEnd));
  } else ((RF.countEnd = n), rfNewPass(n));
  ((RF.timer = setInterval(rfSched, 25)),
    rfSched(),
    render(),
    (RF.raf = requestAnimationFrame(rfDraw)),
    RF.stream && rfMicLoop());
}
function rfStop(t) {
  if (
    ((RF.on = !1),
    clearInterval(RF.timer),
    (RF.timer = 0),
    cancelAnimationFrame(RF.raf),
    RF.evalT.forEach(clearTimeout),
    (RF.evalT = []),
    (RF.q = []),
    RF.stream &&
      (RF.stream.getTracks().forEach((t) => t.stop()),
      (RF.stream = null),
      (RF.an = null),
      (RF.anP = null),
      (RF.anF = null),
      micOff()),
    "run" === RF.mode)
  ) {
    const t = rfCur();
    ((st.rfBpmCur = st.rfBpmCur || {}), (st.rfBpmCur[t.id] = RF.bpm), saveUI());
  }
  t || "riff" !== st.tab || render();
}
function rfDraw() {
  if (!RF.on) return;
  RF.raf = requestAnimationFrame(rfDraw);
  const t = ac(),
    e = t.currentTime - ((t.outputLatency || 0) + (t.baseLatency || 0)),
    a = rfCur(),
    [n] = rfRange(a),
    i = RF.passes.find((t) => e >= t.start && e < t.end) || null,
    r = document.getElementById("rfHead"),
    s = document.getElementById("rfCnt");
  if (e < RF.countEnd) {
    const t =
      Math.floor(
        (e - (RF.countEnd - (16 * rfSpb(RF.bpm)) / 4)) / rfSpb(RF.bpm),
      ) + 1;
    return (
      s && (s.textContent = t >= 1 && t <= 4 ? String(t) : ""),
      void (r && (r.setAttribute("x1", -10), r.setAttribute("x2", -10)))
    );
  }
  if ((s && s.textContent && (s.textContent = ""), !i || !r)) return;
  const l = rfTabXY(16 * (n - 1) + (e - i.start) / i.s16);
  (r.setAttribute("x1", l.x),
    r.setAttribute("x2", l.x),
    r.setAttribute("y1", l.y0 + 26 - 14),
    r.setAttribute("y2", l.y0 + 26 + 85 + 14));
  let o = -1;
  for (let t = 0; t < i.groups.length; t++)
    i.groups[t].T <= e + 0.02 && (o = t);
  if (o !== RF.lastGi) {
    RF.lastGi = o;
    const t = document.getElementById("rfNeck"),
      e =
        i.groups[o + 1] ||
        (RF.passes[RF.passes.length - 1] !== i ? null : i.groups[0]);
    t && (t.innerHTML = rfNeck(a, i.groups[o] || null, e || null));
  }
}
function rfMicLoop() {
  if (!RF.on || !RF.stream) return;
  requestAnimationFrame(rfMicLoop);
  const t = ac(),
    e = performance.now();
  if (e - (RF.lastF || 0) < 18) return;
  ((RF.lastF = e), RF.an.getFloatTimeDomainData(RF.buf));
  let a = 0;
  for (let t = 0; t < RF.buf.length; t++) a += RF.buf[t] * RF.buf[t];
  a = Math.sqrt(a / RF.buf.length);
  const n = document.getElementById("rfLvl");
  n && (n.style.width = Math.min(100, 600 * a) + "%");
  const i = Number.isFinite(st.dnSens) ? st.dnSens : 6;
  (!(t.currentTime < RF.countEnd) && RF.nf > 0) || nfTrack(RF, a);
  const r = Math.max(0.03 * Math.pow(0.05, (i - 1) / 9), 2.5 * RF.nf);
  RF.anP.getFloatFrequencyData(RF.fl);
  let s = 0;
  if (RF.flPrev) {
    for (let t = 3; t < 70; t++) {
      const e = Math.max(-100, RF.fl[t]),
        a = Math.max(-100, RF.flPrev[t]);
      e > a && (s += e - a);
    }
    s /= 67;
  }
  ((RF.flPrev = Float32Array.from(RF.fl)),
    (RF.rh = (RF.rh || []).concat(a).slice(-4)));
  const l = a / Math.max(1e-5, Math.min(...RF.rh.slice(0, -1).concat(a))),
    o =
      a > r &&
      e - RF.lastOn > 70 &&
      ((s >= 2 && l >= 1.12) || s >= Math.max(RF_FX, 2 * RF.flAvg) || l >= 1.3);
  ((RF.flAvg = 0.9 * RF.flAvg + 0.1 * s),
    (RF.lastRms = a),
    RF.dbg &&
      RF.dbg.push([
        +(t.currentTime - rfLat()).toFixed(3),
        +s.toFixed(1),
        +a.toFixed(4),
        o ? 1 : 0,
      ]));
  let d = null;
  if (a >= 0.8 * r) {
    RF.anP.getFloatTimeDomainData(RF.bufP);
    let e = yin(RF.bufP, t.sampleRate);
    e >= 70 &&
      e <= 1400 &&
      ((e = refinePitch(RF.bufP, t.sampleRate, e)),
      (d = Math.round(69 + 12 * Math.log2(e / st.a4))));
  }
  const c = t.currentTime - rfLat(),
    u = new Float32Array(RF.anF.frequencyBinCount);
  return (
    RF.anF.getFloatFrequencyData(u),
    o
      ? (RF.pend && rfFinal(u),
        (RF.lastOn = e),
        (RF.pend = {
          te: c - 0.02,
          ms: [],
          n: 0,
          pre: RF.specs[0] || u,
          t0: c,
        }),
        void (RF.specs = []))
      : (RF.pend || (RF.specs.push(u), RF.specs.length > 3 && RF.specs.shift()),
        RF.pend
          ? (RF.pend.n++,
            null !== d && RF.pend.n >= 2 && RF.pend.ms.push(d),
            void (c - RF.pend.t0 >= 0.16 && rfFinal(u)))
          : (null === d ||
            null === RF.lastM ||
            d === RF.lastM ||
            [12, -12, 19, 24].includes(d - RF.lastM)
              ? (RF.stab = null)
              : RF.stab && RF.stab.m === d
                ? ++RF.stab.n >= 2 &&
                  (rfJudge(RF.stab.te, d), (RF.lastM = d), (RF.stab = null))
                : (RF.stab = { m: d, n: 1, te: c - 0.04 }),
            void (null === d && a < 0.6 * r && (RF.lastM = null))))
  );
}
const RF_PN = 6,
  RF_FX = 4;
function rfSal(t, e) {
  const a = ac().sampleRate / 8192,
    n = st.a4 * Math.pow(2, (t - 69) / 12);
  let i = 0,
    r = 0;
  for (let t = 1; t <= 5; t++) {
    const s = Math.round((t * n) / a),
      l = 1 === t ? 0 : 1;
    if (s + l >= e.post.length) break;
    let o = -20;
    for (let t = s - l; t <= s + l; t++) {
      const a = e.post[t],
        n = e.pre[t];
      if (!isFinite(a) || a < -95) continue;
      const i = Math.max(-10, Math.min(40, a - (isFinite(n) ? n : -120)));
      i > o && (o = i);
    }
    ((i += o), r++);
  }
  return r ? i / r : -20;
}
function rfFinal(t) {
  const e = RF.pend;
  if (!e) return;
  RF.pend = null;
  const a = e.ms;
  let n = null;
  if (a.length) {
    const t = {};
    (a.forEach((e) => (t[e] = (t[e] || 0) + 1)),
      (n = +Object.keys(t).sort((e, a) => t[a] - t[e])[0]));
  }
  (rfJudge(e.te, n, { pre: e.pre, post: t }), (RF.lastM = n));
}
function rfPres(t, e) {
  const a = ac().sampleRate / 8192,
    n = st.a4 * Math.pow(2, (t - 69) / 12);
  if (!e.med) {
    const t = [];
    for (let n = Math.round(60 / a); n < Math.round(2e3 / a); n++)
      isFinite(e.post[n]) && t.push(e.post[n]);
    (t.sort((t, e) => t - e), (e.med = t.length ? t[t.length >> 1] : -100));
  }
  let i = 0;
  for (let t = 1; t <= 3; t++) {
    const r = Math.round((t * n) / a);
    let s = -100;
    for (let a = r - (t > 1 ? 1 : 0); a <= r + (t > 1 ? 1 : 0); a++)
      isFinite(e.post[a]) && e.post[a] > s && (s = e.post[a]);
    i += s - e.med;
  }
  return i / 3;
}
function rfJudge(t, e, a) {
  const n = (t) =>
    a
      ? t.notes.some((t) => {
          const e = rfSal(t.midi, a),
            n = Math.max(rfSal(t.midi - 1, a), rfSal(t.midi + 1, a));
          if ((e >= 6 && e >= n + 1.5) || (e >= 2 && e >= n + 2)) return !0;
          const i = rfPres(t.midi, a),
            r = Math.max(rfPres(t.midi - 1, a), rfPres(t.midi + 1, a));
          return i >= 18 && i >= r + 4;
        })
      : null !== e &&
        t.notes.some(
          (t) =>
            (((e - t.midi) % 12) + 12) % 12 == 0 && Math.abs(e - t.midi) <= 12,
        );
  let i = null,
    r = -1,
    s = 1e9,
    l = 1e9;
  if (
    (RF.passes.forEach((e) =>
      e.groups.forEach((a, o) => {
        if (a.res) return;
        const d = t - a.T;
        if (d > -0.22 && d < 0.28) {
          const t = (n(a) ? 0 : 1) + Math.abs(d);
          t < l && ((l = t), (s = d), (i = e), (r = o));
        }
      }),
    ),
    !i)
  )
    return;
  const o = i.groups[r];
  n(o)
    ? ((o.res = Math.abs(s) <= 0.09 ? "g" : "y"),
      (o.dt = s),
      (o.heard = e),
      rfMark(i, r))
    : (o.bad = { dt: s, m: e });
}
function rfMark(t, e) {
  const a = t.groups[e];
  (RF.passes[RF.passes.length - 1],
    a.notes.forEach((t) => {
      const e = document.getElementById("rfN" + t.i);
      e && (e.classList.remove("g", "y", "r"), e.classList.add(a.res));
    }));
  const n = document.getElementById("rfFb");
  if (n && a.res) {
    const t = a.notes[0];
    n.innerHTML =
      "g" === a.res
        ? `<b class="ok">✓ ${SIMPLE[t.midi % 12]}</b> tam zamanında`
        : "y" === a.res
          ? `<b class="mid">${SIMPLE[t.midi % 12]}</b> doğru nota, ${a.dt < 0 ? "erken" : "geç"} (${Math.round(1e3 * Math.abs(a.dt))} ms)`
          : a.miss
            ? `<b class="bad">${SIMPLE[t.midi % 12]}</b> kaçtı`
            : `<b class="bad">${null !== a.heard && void 0 !== a.heard ? SIMPLE[((a.heard % 12) + 12) % 12] : "?"}</b> duyuldu, beklenen <b>${SIMPLE[t.midi % 12]}</b>`;
  }
}
function rfEvalPass(t) {
  if (!RF.on || "run" !== RF.mode) return;
  const e = rfCur(),
    a = t.groups.length;
  let n = 0,
    i = 0,
    r = 0;
  t.groups.forEach((t) => {
    "g" === t.res ? n++ : "y" === t.res ? i++ : "r" === t.res && r++;
  });
  const s = !!RF.stream;
  let l = !1;
  const o = rfTarget(e),
    d = st.rfStep || 5;
  let c = RF.bpm;
  if (
    (s
      ? ((l = 0 === r && n >= Math.ceil(0.8 * a)),
        l
          ? (c = Math.min(o, RF.bpm + d))
          : r > 0.3 * a && (c = Math.max(Math.round(0.3 * o), RF.bpm - d)))
      : (RF.passCnt++,
        (l = null),
        RF.passCnt % (st.rfEvery || 2) === 0 && (c = Math.min(o, RF.bpm + d))),
    RF.hist.push({ bpm: t.bpm, g: n, y: i, r: r, total: a, clean: l, mic: s }),
    RF.hist.length > 40 && RF.hist.shift(),
    l)
  ) {
    const a = rfLog(),
      n = a[e.id] || { best: 0, days: {} };
    t.bpm > n.best && (n.best = t.bpm);
    const i = new Date(),
      r =
        i.getFullYear() +
        "-" +
        String(i.getMonth() + 1).padStart(2, "0") +
        "-" +
        String(i.getDate()).padStart(2, "0");
    ((n.days = n.days || {}),
      (n.days[r] = Math.max(n.days[r] || 0, t.bpm)),
      (a[e.id] = n),
      rfLogSave(a));
  }
  (s &&
    l &&
    t.bpm >= o &&
    !RF.toldTgt &&
    ((RF.toldTgt = !0), toast("Hedef tempoda temiz çaldın!")),
    (RF.bpm = c),
    setTimeout(() => {
      e.notes.forEach((t, e) => {
        const a = document.getElementById("rfN" + e);
        a && a.classList.remove("g", "y", "r");
      });
    }, 120));
  const u = document.getElementById("rfLad");
  u && (u.innerHTML = rfLadder());
  const m = document.getElementById("rfBpmNow");
  m && (m.textContent = RF.bpm);
  const p = document.getElementById("rfSum");
  p &&
    (p.innerHTML = s
      ? `Tur ${t.n}: <b class="ok">${n} tam</b> · <b class="mid">${i} kayık</b> · <b class="bad">${r} hatalı</b> ${l ? "→ temiz, tempo artıyor" : r > 0.3 * a ? "→ tempo biraz düşüyor" : "→ aynı tempoda tekrar"}`
      : `Tur ${t.n} bitti${c > t.bpm ? ", tempo artıyor" : ""}.`);
}
function rfLadder() {
  const t = RF.hist;
  if (!t.length)
    return '<p class="fd" style="margin:0">Turlar burada basamak basamak görünecek.</p>';
  const e = rfCur(),
    a = rfTarget(e),
    n = Math.min(...t.map((t) => t.bpm), rfStartBpm(e)) - 5,
    i = Math.max(a, ...t.map((t) => t.bpm)) + 3,
    r = Math.max(200, 16 * t.length + 40),
    s = (t) => 92 - ((t - n) / (i - n)) * 80;
  let l = `<svg viewBox="0 0 ${r} 110" width="100%" style="max-width:${1.6 * r}px" role="img" aria-label="Tempo merdiveni">`;
  return (
    (l += `<line x1="30" x2="${r}" y1="${s(a)}" y2="${s(a)}" stroke="var(--root)" stroke-dasharray="4 4"/><text x="0" y="${s(a) + 4}" font-size="10" fill="var(--root)">${a}</text>`),
    t.forEach((e, a) => {
      const n = 34 + 16 * a,
        i = s(e.bpm),
        r =
          !0 === e.clean
            ? "var(--fnT)"
            : !1 === e.clean
              ? e.r > 0.3 * e.total
                ? "#D2452F"
                : "var(--fnD)"
              : "var(--muted)";
      ((l += `<rect x="${n}" y="${i}" width="12" height="${92 - i}" rx="2" fill="${r}"/>`),
        (0 !== a && t[a - 1].bpm === e.bpm) ||
          (l += `<text x="${n + 6}" y="${i - 3}" text-anchor="middle" font-size="9" fill="var(--muted)">${e.bpm}</text>`));
    }),
    l + "</svg>"
  );
}
function rfFromDinle() {
  const t = (void 0 !== DN && DN.cols ? DN.cols : [])
    .filter((t) => t.notes && t.notes[0] && t.notes[0].s >= 0)
    .slice(-48);
  if (t.length < 2)
    return void toast(
      "Dinle bölümünde önce birkaç nota çal ya da bir dosya aç.",
    );
  const e = [];
  for (let a = 1; a < t.length; a++) {
    const n = t[a].t - t[a - 1].t;
    n > 0.05 && e.push(n);
  }
  e.sort((t, e) => t - e);
  const a = e.length ? e[Math.floor(e.length / 2)] : 0.3,
    n = t[0].t,
    i = [];
  t.forEach((t, e) => {
    const r = 2 * Math.round((t.t - n) / a);
    r >= 64 ||
      t.notes.forEach((t) => {
        t.s >= 0 && t.f >= 0 && i.push({ t: r, s: t.s, f: t.f, d: 2 });
      });
  });
  for (let t = 0; t < i.length; t++) {
    const e = i.find((e) => e.t > i[t].t);
    i[t].d = e ? Math.max(1, e.t - i[t].t) : 4;
  }
  const r = Math.max(40, Math.min(200, Math.round(30 / a))),
    s = new Date(),
    l = {
      id: "u" + Date.now(),
      n: `Dinle'den riff (${s.getDate()}.${s.getMonth() + 1}, ${String(s.getHours()).padStart(2, "0")}:${String(s.getMinutes()).padStart(2, "0")})`,
      sty: "Dinle bölümünde çalınanlardan alındı. Ritim sekizlik notalara yuvarlandı.",
      bpm: r,
      notes: i,
    },
    o = rfUser();
  (o.unshift(l),
    rfUserSave(o),
    (st.rfId = l.id),
    saveUI(),
    toast("Riff eklendi"));
}
function rfParseTab(t) {
  const e = t.split(/\r?\n/).map((t) => t.replace(/\s+$/, "")),
    a = [];
  let n = [];
  if (
    (e.forEach((t) => {
      /^\s*[eEbBgGdDaA]?\s*[|:]?[-0-9|hpbr/\\~x()]{4,}/.test(t) && /-/.test(t)
        ? (n.push(t), 6 === n.length && (a.push(n), (n = [])))
        : (n = []);
    }),
    !a.length)
  )
    return null;
  const i = [];
  let r = 0;
  if (
    (a.forEach((t) => {
      const e = t.map((t) => t.replace(/^\s*[a-zA-Z]?\s*[|:]?/, "")),
        a = Math.max(...e.map((t) => t.length));
      (e.forEach((t, e) => {
        const a = 5 - e;
        for (let e = 0; e < t.length; e++)
          if (/[0-9]/.test(t[e])) {
            let n = t[e];
            (/[0-9]/.test(t[e + 1] || "") && (n += t[e + 1]),
              i.push({ col: r + e, s: a, f: +n }),
              n.length > 1 && e++);
          }
      }),
        (r += a + 2));
    }),
    !i.length)
  )
    return null;
  const s = [...new Set(i.map((t) => t.col))].sort((t, e) => t - e);
  let l = 1e9;
  for (let t = 1; t < s.length; t++) l = Math.min(l, s[t] - s[t - 1]);
  (!isFinite(l) || l < 1) && (l = 2);
  const o = [];
  (i.forEach((t) => {
    const e = 2 * Math.round((t.col - s[0]) / l);
    e < 64 && t.f <= 24 && o.push({ t: e, s: t.s, f: t.f, d: 2 });
  }),
    o.sort((t, e) => t.t - e.t || t.s - e.s));
  for (let t = 0; t < o.length; t++) {
    const e = o.find((e) => e.t > o[t].t);
    o[t].d = e ? Math.max(1, e.t - o[t].t) : 4;
  }
  return o;
}
function rfUI() {
  void 0 === st.rfMic && (st.rfMic = !0);
  const t = rfAll(),
    e = rfCur(),
    a = rfLog()[e.id],
    [n, i] = rfRange(e),
    r = rfBars(e),
    s = rfTarget(e),
    l =
      RF.on && "run" === RF.mode
        ? RF.bpm
        : st.rfBpmCur && st.rfBpmCur[e.id]
          ? Math.min(s, st.rfBpmCur[e.id])
          : rfStartBpm(e);
  let o =
    '<p class="hint" style="margin:0 0 12px">Bir riffi yavaştan başlayıp temiz çaldıkça hızlanarak çalış. Tab üzerindeki çizgi çalman gereken yeri, alttaki sap sıradaki notayı gösterir. Mikrofon açıksa her nota dinlenir: <b class="ok">yeşil</b> tam zamanında, <b class="mid">sarı</b> doğru ama erken ya da geç, <b class="bad">kırmızı</b> yanlış ya da kaçmış.</p>';
  ((o += `<label class="fnkey" style="width:100%"><span>Riff</span><select data-rf="id" style="flex:1;min-width:0">${
    t.some((t) => t.ders)
      ? `<optgroup label="Ders alıştırması">${t
          .filter((t) => t.ders)
          .map(
            (t) =>
              `<option value="${t.id}"${t.id === e.id ? " selected" : ""}>${t.n}</option>`,
          )
          .join("")}</optgroup>`
      : ""
  }<optgroup label="Hazır riffler">${t
    .filter((t) => !t.user && !t.ders)
    .map(
      (t) =>
        `<option value="${t.id}"${t.id === e.id ? " selected" : ""}>${t.n}</option>`,
    )
    .join("")}</optgroup>${
    t.some((t) => t.user)
      ? `<optgroup label="Benim rifflerim">${t
          .filter((t) => t.user)
          .map(
            (t) =>
              `<option value="${t.id}"${t.id === e.id ? " selected" : ""}>${t.n}</option>`,
          )
          .join("")}</optgroup>`
      : ""
  }</select></label>`),
    (o += `<p class="fd" style="margin:6px 0 0">${e.sty || ""}${a && a.best ? ` · <b>Temiz rekorun: ${a.best} BPM</b>` : ""}</p>`),
    isAltTuning() &&
      (o +=
        '<p class="tnote">Riffler standart akort için yazıldı; şu anki akort düzenine göre beklenen sesler değişir.</p>'),
    (o += `<section class="card rfcard" style="margin-top:10px"><div class="rfhead"><div class="rfbig"><span id="rfBpmNow">${l}</span><small>BPM · hedef ${s}</small></div><div class="rfbeats" id="rfBeats"><i></i><i></i><i></i><i></i></div><div class="rfcnt" id="rfCnt"></div><button class="ghost sm rfreset" data-rfreset="1" title="Tempoyu başlangıca al">↺ ${rfStartBpm(e)} BPM'den başla</button></div>`),
    (o += `<div class="rfmicrow"><span class="pick-label" style="margin:0">Mikrofonla dinle</span><div class="seg"><button data-rfmic="1" aria-pressed="${!!st.rfMic}"${RF.on ? " disabled" : ""}>Açık</button><button data-rfmic="0" aria-pressed="${!st.rfMic}"${RF.on ? " disabled" : ""}>Kapalı</button></div></div>`),
    st.rfMic ||
      (o += `<p class="tnote" style="margin:4px 0 8px">Mikrofon kapalı: çaldığın notalar dinlenmiyor, renkli geri bildirim yok. Tempo yalnızca tur sayısına göre artar. Dinlemesi için "Açık"ı seç${RF.on ? " (önce durdur)" : ""}.</p>`),
    (o += `<div class="rftabw" id="rfTabW">${rfTabSVG(e)}</div>`),
    (o += `<div class="chips rfbars"><span class="pick-label" style="margin:0 6px 0 0">Ölçüler</span>${Array.from({ length: r }, (t, e) => `<button data-rfbar="${e + 1}" aria-pressed="${e + 1 >= n && e + 1 <= i}"${RF.on ? " disabled" : ""}>${e + 1}</button>`).join("")}${r > 1 ? `<button data-rfbar="all"${RF.on ? " disabled" : ""}>Tümü</button>` : ""}</div>`),
    (o += `<div class="rfneckw" id="rfNeck">${rfNeck(e, null, rfGroups(e)[0] || null)}</div>`),
    (o += `<div class="actions" style="margin-top:6px">${RF.on ? '<button class="play" data-rfgo="stop">■ Durdur</button>' : `<button class="play" data-rfgo="run">${PLAY_ICON}Çalışmaya başla</button><button class="ghost" data-rfgo="listen">Önce dinle (${s} BPM)</button>`}</div>`),
    RF.err && (o += `<p class="tnote">${RF.err}</p>`),
    st.rfMic &&
      (o +=
        '<div class="rfmic"><span>Mikrofon</span><div class="dnlvl"><i id="rfLvl"></i></div></div><p class="fd" id="rfFb" style="min-height:1.4em;margin:4px 0 0"></p>'),
    (o += '<p class="fd" id="rfSum" style="margin:6px 0 0"></p>'),
    (o += `<div id="rfLad" class="rflad">${rfLadder()}</div></section>`));
  const d = st.rfMet || "on";
  return (
    (o += '<section class="card"><h2 class="sub">Ayarlar</h2>'),
    (o += `<div class="rfset"><span>Metronom</span><div class="seg"><button data-rfmet="on" aria-pressed="${"on" === d}"${RF.on ? " disabled" : ""}>Sesli</button><button data-rfmet="first" aria-pressed="${"first" === d}"${RF.on ? " disabled" : ""}>İlk ölçü sesli</button><button data-rfmet="off" aria-pressed="${"off" === d}"${RF.on ? " disabled" : ""}>Sessiz</button></div></div>`),
    st.rfMic ||
      (o += `<div class="rfset"><span>Rehber ses (riff birlikte çalar)</span><div class="seg"><button data-rfgd="1" aria-pressed="${!!st.rfGuide}"${RF.on ? " disabled" : ""}>Açık</button><button data-rfgd="0" aria-pressed="${!st.rfGuide}"${RF.on ? " disabled" : ""}>Kapalı</button></div></div>`),
    (o += `<div class="rfset"><span>Hedef tempo</span><div class="a4"><button class="nav sm" data-rftgt="-5"${RF.on ? " disabled" : ""}>−</button><b>${s}</b><button class="nav sm" data-rftgt="5"${RF.on ? " disabled" : ""}>+</button></div></div>`),
    (o += `<div class="rfset"><span>Başlangıç</span><div class="seg">${[40, 50, 60, 70].map((t) => `<button data-rfpct="${t}" aria-pressed="${(st.rfPct || 50) === t}"${RF.on ? " disabled" : ""}>%${t}</button>`).join("")}</div></div>`),
    (o += `<div class="rfset"><span>Tempo adımı</span><div class="seg">${[2, 5, 10].map((t) => `<button data-rfstep="${t}" aria-pressed="${(st.rfStep || 5) === t}"${RF.on ? " disabled" : ""}>+${t}</button>`).join("")}</div></div>`),
    st.rfMic ||
      (o += `<div class="rfset"><span>Tempo kaç turda bir artsın</span><div class="seg">${[1, 2, 3, 4].map((t) => `<button data-rfev="${t}" aria-pressed="${(st.rfEvery || 2) === t}"${RF.on ? " disabled" : ""}>${t}</button>`).join("")}</div></div>`),
    st.rfMic &&
      (o += `<p class="fd">Telefonun hoparlöründen gelen tık sesi mikrofona karışabilir; mümkünse kulaklık tak ya da metronomu "İlk ölçü sesli" yap. Zamanlama, Looper bölümündeki gecikme ayarıyla düzeltilir (şu an ${Math.round(1e3 * rfLat())} ms).</p>`),
    (o += "</section>"),
    (o +=
      '<section class="card"><h2 class="sub">Kendi riffini ekle</h2><p class="fd">Dinle bölümünde çaldığın ya da bir dosyadan çıkardığın notaları buraya alabilir, ya da internette bulduğun bir tabı yapıştırabilirsin. Ritim sekizlik notalara yuvarlanır; en fazla 4 ölçü alınır.</p>'),
    (o += `<div class="actions"><button class="ghost" data-rfimp="dinle">Dinle'deki notaları al</button>${e.user ? `<button class="ghost" data-rfdel="${e.id}">Bu riffi sil</button>` : ""}</div>`),
    (o +=
      '<textarea id="rfPaste" class="rfpaste" rows="7" spellcheck="false" placeholder="e|-----------------|\nB|-----------------|\nG|-----------------|\nD|-------5-7-------|\nA|---5-7-------7-5-|\nE|-5---------------|"></textarea><div class="actions"><button class="ghost" data-rfimp="tab">Yapıştırdığım tabı ekle</button></div>'),
    (o += "</section>"),
    o
  );
}
function rfClick(t, e) {
  if (e.rfgo)
    return "stop" === e.rfgo ? (rfStop(), "stop") : (rfStart(e.rfgo), "stop");
  if (e.rfreset) {
    const t = rfCur();
    if (
      (st.rfBpmCur && delete st.rfBpmCur[t.id],
      (RF.hist = []),
      (RF.cleanRun = 0),
      (RF.passCnt = 0),
      (RF.toldTgt = !1),
      RF.on && "run" === RF.mode)
    ) {
      RF.bpm = rfStartBpm(t);
      const e = document.getElementById("rfBpmNow");
      e && (e.textContent = RF.bpm);
      const a = document.getElementById("rfLad");
      a && (a.innerHTML = rfLadder());
      const n = document.getElementById("rfSum");
      return (
        n &&
          (n.textContent = `Tempo ${RF.bpm} BPM'ye alındı; sonraki tur bu hızda başlar.`),
        saveUI(),
        "stop"
      );
    }
    return (saveUI(), toast(`Tempo ${rfStartBpm(t)} BPM'ye alındı`), !0);
  }
  if (RF.on && !e.rfgo) return !1;
  if (e.rfbar) {
    const t = rfCur(),
      a = rfBars(t);
    if ("all" === e.rfbar) ((st.rfA = 1), (st.rfB = a));
    else {
      const n = +e.rfbar,
        [i, r] = rfRange(t);
      1 === i && r === a
        ? ((st.rfA = n), (st.rfB = n))
        : n < i
          ? (st.rfA = n)
          : (n > r || (st.rfA = n), (st.rfB = n));
    }
    return (saveUI(), !0);
  }
  if (e.rfmic) return ((st.rfMic = "1" === e.rfmic), saveUI(), !0);
  if (e.rfmet) return ((st.rfMet = e.rfmet), saveUI(), !0);
  if (e.rfgd) return ((st.rfGuide = "1" === e.rfgd), saveUI(), !0);
  if (e.rftgt) {
    const t = rfCur();
    return (
      (st.rfTgt = st.rfTgt || {}),
      (st.rfTgt[t.id] = Math.max(40, Math.min(240, rfTarget(t) + +e.rftgt))),
      saveUI(),
      !0
    );
  }
  if (e.rfpct) {
    st.rfPct = +e.rfpct;
    const t = rfCur();
    return (st.rfBpmCur && delete st.rfBpmCur[t.id], saveUI(), !0);
  }
  if (e.rfstep) return ((st.rfStep = +e.rfstep), saveUI(), !0);
  if (e.rfev) return ((st.rfEvery = +e.rfev), saveUI(), !0);
  if ("dinle" === e.rfimp) return (rfFromDinle(), !0);
  if ("tab" === e.rfimp) {
    const t = document.getElementById("rfPaste"),
      e = t ? rfParseTab(t.value) : null;
    if (!e || !e.length)
      return (
        toast("Tab okunamadı: altı satırın da olduğundan emin ol."),
        "stop"
      );
    const a = new Date(),
      n = {
        id: "u" + Date.now(),
        n: `Yapıştırılan tab (${a.getDate()}.${a.getMonth() + 1})`,
        sty: "Yapıştırılan tabdan alındı. Ritim sekizlik notalara yuvarlandı.",
        bpm: 80,
        notes: e,
      },
      i = rfUser();
    return (
      i.unshift(n),
      rfUserSave(i),
      (st.rfId = n.id),
      (st.rfA = 1),
      (st.rfB = 99),
      saveUI(),
      toast("Riff eklendi"),
      !0
    );
  }
  return (
    !!e.rfdel &&
    (window.confirm("Bu riff silinsin mi?")
      ? (rfUserSave(rfUser().filter((t) => t.id !== e.rfdel)),
        (st.rfId = RF_LIB[0].id),
        saveUI(),
        !0)
      : "stop")
  );
}
function rfInput(t) {
  const e = t.dataset && t.dataset.rf;
  return (
    !!e &&
    ("id" === e &&
      (RF.on && rfStop(!0),
      (st.rfId = t.value),
      (st.rfA = 1),
      (st.rfB = 99),
      (RF.hist = []),
      saveUI(),
      render()),
    !0)
  );
}
// ---- Ders alıştırması: teori bölümlerinin altındaki "Çalış" kartı ----
// Her teori dersi, o an seçili olan içerikten (ton, gam, akor, kutu) otomatik
// bir tab üretir. Tab, Riff çalışmasında açılıp tempo ve mikrofonla çalışılır.
const DRS_TABS = {
  temel: [["dogal", "Doğal sesler, 1. pozisyon"]],
  neck: [["nota", "Notayı her telde bul"]],
  iv: [["aralik", "Kökten aralıklar"]],
  map: [["akor", "Akor sesleri yukarı-aşağı"]],
  triad: [["cevrim", "Üst üç telde çevrimler"]],
  gam: [
    ["kutu", "Kutuyu yukarı-aşağı çal"],
    ["uclu", "Üçlü atlamalar"],
  ],
  arp: [["arpej", "Arpeji yukarı-aşağı çal"]],
  cof: [
    ["tur", "Çember turu (kök sesler)"],
    ["dizi", "Tonun akorları (I–IV–V–I)"],
  ],
  imza: [["tongam", "Tonun gamı, iki oktav"]],
  yildiz: [["dizi", "Tonun akorları (I–vi–IV–V)"]],
  armoni: [["dizi", "Akor dizisi arpej (I–vi–IV–V)"]],
};
// Öneriyle katkıda bulunanlar: [ad, katkı]. Ana sayfanın en altında tek bir yerde gösterilir.
const KATKI = [
  [
    "Burak Kemha",
    "derslerin altındaki Çalış bölümü ve beşli çember alıştırmaları fikri",
  ],
];
function katkiUI() {
  return KATKI.length
    ? `<section class="card katki"><h2 class="sub">Katkıda bulunanlar</h2><p class="fd" style="margin:0 0 8px">Önerileriyle Mizrapp'ı geliştirenler. Senin de bir fikrin varsa <a href="mailto:mizrapp.destek@gmail.com">mizrapp.destek@gmail.com</a> adresine yazabilirsin.</p><ul>${KATKI.map(([ad, ne]) => `<li><b>${ad}</b>: ${ne}</li>`).join("")}</ul></section>`
    : "";
}
function drsLoad() {
  try {
    const t = JSON.parse(localStorage.getItem("riffDers") || "null");
    return t && t.id && Array.isArray(t.notes) && t.notes.length ? t : null;
  } catch (t) {
    return null;
  }
}
function drsSave(riff) {
  try {
    localStorage.setItem("riffDers", JSON.stringify(riff));
  } catch (t) {}
}
// Seçili alıştırma türü (bölüm başına)
function drsKind(tab) {
  const list = DRS_TABS[tab] || [];
  const k = (st.drsK || {})[tab];
  return list.some((x) => x[0] === k) ? k : list.length ? list[0][0] : "";
}
// Verilen ses sınıflarının (0-11) bir perde aralığındaki yerleri, pesten tize.
// Aynı ses iki telde çıkarsa daha alçak perdedeki (üst teldeki) tutulur.
function drsCands(pcs, lo, hi) {
  const set = new Set(pcs),
    byMidi = {};
  for (let s = 0; s < 6; s++)
    for (let f = Math.max(0, lo); f <= Math.min(22, hi); f++) {
      const m = TUNING[s] + f;
      if (!set.has(((m % 12) + 12) % 12)) continue;
      if (!byMidi[m] || f < byMidi[m].f) byMidi[m] = { s: s, f: f, m: m };
    }
  return Object.values(byMidi).sort((a, b) => a.m - b.m);
}
// Bir sesin kalın E telindeki perdesi (0-11)
function drsFret(pc, s) {
  return (((pc - TUNING[s || 0]) % 12) + 12) % 12;
}
// Kökten köke yukarı, sonra aşağı
function drsUpDown(c, rootPc) {
  const isR = (n) => n.m % 12 === rootPc;
  let a = c.findIndex(isR),
    b = c.length - 1 - [...c].reverse().findIndex(isR);
  (a < 0 || b <= a) && ((a = 0), (b = c.length - 1));
  const up = c.slice(a, b + 1);
  return up.concat(up.slice(0, -1).reverse());
}
// Notaları eşit süreyle (16'lık birimde d) sıraya diz
function drsSeq(list, d) {
  return list.map((n, i) => ({ t: i * d, s: n.s, f: n.f, d: d }));
}
// Bir akorun, verilen pencere içinde kökten başlayan sekizlik arpeji (1 ölçü)
function drsChordBar(rootPc, ivs, lo, t0) {
  const pcs = ivs.map((k) => (rootPc + I[k].s) % 12);
  let c = drsCands(pcs, lo, lo + 4);
  let r = c.findIndex((n) => n.m % 12 === rootPc);
  r < 0 &&
    ((c = drsCands(pcs, lo, lo + 5)),
    (r = c.findIndex((n) => n.m % 12 === rootPc)));
  const up = c.slice(Math.max(0, r), Math.max(0, r) + 5);
  if (!up.length) return [];
  const idx =
    up.length >= 5
      ? [0, 1, 2, 3, 4, 3, 2, 1]
      : up.length === 4
        ? [0, 1, 2, 3, 2, 1, 0, 1]
        : [0, 1, 2, 1, 0, 1, 2, 1];
  return idx.map((i, j) => {
    const n = up[Math.min(i, up.length - 1)];
    return { t: t0 + 2 * j, s: n.s, f: n.f, d: 2 };
  });
}
function drsKeyChords(key, degs) {
  const D = key.minor ? DIA_MIN : DIA_MAJ;
  return degs.map((i) => {
    const note = spell(key, i + 1, D.s[i]),
      T = TYPES.find((x) => x.id === D.t[i]);
    return { rn: D.r[i], pc: pcOf(note), T: T, sym: nn(note) + T.sym };
  });
}
function drsProg(key, degs, title) {
  const ch = drsKeyChords(key, degs),
    b = drsFret(pcOf(key), 0),
    lo = b > 9 ? b - 12 : Math.max(0, b - 1);
  let notes = [];
  ch.forEach(
    (c, i) =>
      (notes = notes.concat(
        drsChordBar(c.pc, c.T.iv, Math.max(0, lo), 16 * i),
      )),
  );
  const kn = nn(key) + (key.minor ? " minör" : " majör");
  return {
    n: `${title}: ${kn}, ${ch.map((c) => c.sym).join(" – ")}`,
    sty: `${kn} tonunda ${ch.map((c) => c.rn).join(" – ")}. Her ölçüde bir akor: akoru bas, sesleri tek tek çal. Akorlar sapın aynı bölgesinde kalır.`,
    bpm: 80,
    notes: notes,
  };
}
function drsScale(rootNote, scaleId, lo, width, label) {
  const sd = scaleData(scaleId, rootNote),
    c = drsCands(
      sd.tones.map((x) => x.pc),
      lo,
      lo + width,
    ),
    seq = drsUpDown(c, sd.rootPc);
  return {
    n: label || `${sd.name} (${lo}. perde)`,
    sty: `${sd.name}, ${lo === 0 ? "açık pozisyon" : lo + ". perde pozisyonu"}. Kökten başla, en tiz köke çık ve geri dön. Alternatif pena: aşağı-yukarı.`,
    bpm: 80,
    notes: drsSeq(seq, 2),
  };
}
// Bölüm ve alıştırma türüne göre riff üretir
function drsMake(tab, kind) {
  const c = chord();
  if ("temel" === tab) {
    const r = drsScale(
      { l: 0, a: 0 },
      "major",
      0,
      3,
      "Doğal sesler: Do majör, açık pozisyon",
    );
    return (
      (r.sty =
        "Diyez ve bemolsüz yedi doğal ses (Do Re Mi Fa Sol La Si), ilk üç perdede. Her notanın adını söyleyerek çal."),
      r
    );
  }
  if ("neck" === tab) {
    const pc = pcOf(st.root),
      up = [];
    for (let s = 0; s < 6; s++) up.push({ s: s, f: drsFret(pc, s) });
    const hi = up
      .map((n) => ({ s: n.s, f: n.f + 12 <= 17 ? n.f + 12 : n.f }))
      .reverse();
    return {
      n: `${nn(st.root)} notası her telde`,
      sty: `Kalın telden ince tele her teldeki ilk ${nn(st.root)}, sonra sapın üst bölgesinde (12 perde yukarıda) geri dön. Çalarken notanın adını içinden söyle.`,
      bpm: 70,
      notes: drsSeq(up.concat(hi), 4),
    };
  }
  if ("iv" === tab) {
    const s0 = drsFret(c.rootPc, 0) >= 8 ? 1 : 0,
      f0 = drsFret(c.rootPc, s0),
      root = { s: s0, f: f0, m: TUNING[s0] + f0 },
      lo = Math.max(0, f0 - 1),
      notes = [];
    let t = 0;
    for (let k = 1; k <= 12; k++) {
      const m = root.m + k,
        opts = [];
      for (let s = s0; s < 6; s++) {
        const f = m - TUNING[s];
        f >= lo && f <= lo + 5 && opts.push({ s: s, f: f });
      }
      const p = opts.sort((a, b) => a.f - b.f)[0] || { s: s0, f: f0 + k };
      (notes.push(
        { t: t, s: root.s, f: root.f, d: 2 },
        { t: t + 2, s: p.s, f: p.f, d: 2 },
      ),
        (t += 4));
    }
    return {
      n: `${nn(c.root)} kökünden 12 aralık`,
      sty: `Önce kök (${nn(c.root)}), sonra yarım ses yarım ses artan aralık: küçük ikili, büyük ikili, küçük üçlü... oktava kadar. Her çiftin sesini dinle, aralığın adını söyle.`,
      bpm: 70,
      notes: notes,
    };
  }
  if ("map" === tab || "arp" === tab) {
    const bx = arpPositions(c),
      sel =
        "arp" === tab && "all" !== (st.abox || "all")
          ? bx.find((b) => b.num === +st.abox)
          : null,
      b = sel || bx.find((b) => b.minF >= 0) || bx[0],
      list = b.notes
        .slice()
        .sort((x, y) => x.p - y.p)
        .map((n) => ({ s: n.i, f: n.f, m: n.p }));
    return {
      n: `${c.sym} arpeji, kutu ${b.num}`,
      sty: `${c.sym} akorunun sesleri (${c.tones.map((x) => x.nn).join(", ")}) ${b.num}. kutuda pesten tize ve geri. Her notayı ayrı çal, sesler karışmasın.`,
      bpm: 80,
      notes: drsSeq(drsUpDown(list, c.rootPc), 2),
    };
  }
  if ("triad" === tab) {
    const pcs = c.tones.slice(0, 3).map((x) => x.pc),
      shapes = [];
    for (let f3 = 0; f3 <= 15; f3++)
      for (let f4 = 0; f4 <= 15; f4++)
        for (let f5 = 0; f5 <= 15; f5++) {
          const fr = [f3, f4, f5],
            ps = fr.map((f, i) => (TUNING[3 + i] + f) % 12);
          if (new Set(ps).size < 3 || !ps.every((p) => pcs.includes(p)))
            continue;
          if (Math.max(...fr) - Math.min(...fr) > 3) continue;
          shapes.push(fr);
        }
    shapes.sort((a, b) => Math.min(...a) - Math.min(...b));
    const pick = [];
    shapes.forEach((s) => {
      const lo = Math.min(...s);
      pick.length < 4 &&
        !pick.some((p) => Math.min(...p) === lo) &&
        pick.push(s);
    });
    const notes = [];
    pick.forEach((fr, i) => {
      const t0 = 16 * i;
      [0, 1, 2, 1, 0, 1, 2, 1].forEach((k, j) =>
        notes.push({ t: t0 + 2 * j, s: 3 + k, f: fr[k], d: 2 }),
      );
    });
    return {
      n: `${c.sym} triadı üst üç telde`,
      sty: `${c.sym} triadının G, B ve ince e telindeki şekilleri, sapta yukarı doğru. Her ölçüde bir şekil: telleri tek tek çal, sonra bir sonraki şekle kay.`,
      bpm: 70,
      notes: notes,
    };
  }
  if ("gam" === tab) {
    const sd = scaleData(),
      bx = scaleBoxes(sd),
      b =
        ("all" !== st.box && bx.find((x) => x.num === +st.box)) ||
        bx.find((x) => x.minF >= 0) ||
        bx[0],
      list = b.notes
        .slice()
        .sort((x, y) => x.p - y.p)
        .map((n) => ({ s: n.i, f: n.f, m: n.p }));
    if ("uclu" === kind) {
      const up = [],
        down = [];
      for (let i = 0; i + 2 < list.length; i++) up.push(list[i], list[i + 2]);
      for (let i = list.length - 1; i - 2 >= 0; i--)
        down.push(list[i], list[i - 2]);
      return {
        n: `${sd.name}, kutu ${b.num}: üçlü atlamalar`,
        sty: `${sd.name} ${b.num}. kutuda, bir nota atlayarak: 1-3, 2-4, 3-5... yukarı, sonra aynı şekilde aşağı. Gamı ezberden çıkarıp ezgiye çevirir.`,
        bpm: 70,
        notes: drsSeq(up.concat(down), 2),
      };
    }
    return {
      n: `${sd.name}, kutu ${b.num}`,
      sty: `${sd.name} ${b.num}. kutuda pesten tize ve geri. Alternatif pena: aşağı-yukarı. Kök sesleri vurgulayarak çal.`,
      bpm: 80,
      notes: drsSeq(list.concat(list.slice(0, -1).reverse()), 2),
    };
  }
  if ("cof" === tab) {
    if ("dizi" === kind) return drsProg(st.key, [0, 3, 4, 0], "Tonun akorları");
    const start = st.key.minor
        ? MIN.findIndex((x) => pcOf(x) === pcOf(st.key))
        : MAJ.findIndex((x) => pcOf(x) === pcOf(st.key)),
      ring = st.key.minor ? MIN : MAJ,
      order = Array.from({ length: 12 }, (x, i) => ring[(start + i) % 12]),
      seq = order.map((n) => {
        const pc = pcOf(n),
          f6 = drsFret(pc, 0);
        return f6 <= 4 ? { s: 0, f: f6 } : { s: 1, f: drsFret(pc, 1) };
      });
    return {
      n: `Beşli çember turu: ${order.slice(0, 4).map(nn).join(" ")}...`,
      sty: `Çemberde saat yönünde 12 ton: ${order.map(nn).join(" ")}. Kökler kalın iki telde, ilk altı perdede. Her adım bir beşli yukarı; sırayı sesle ve elle öğren.`,
      bpm: 70,
      notes: drsSeq(seq, 4),
    };
  }
  if ("imza" === tab) {
    const k = IM_KEYS[imIdx()],
      f = drsFret(pcOf(k), 0),
      lo = Math.max(0, (f > 9 ? f - 12 : f) - 1);
    return drsScale(k, "major", lo, 4, `${nn(k)} majör gamı`);
  }
  if ("yildiz" === tab) {
    const i = ysIdx(st.ysKey),
      k = MAJ[null === i ? 0 : i];
    return drsProg({ l: k.l, a: k.a, minor: !1 }, [0, 5, 3, 4], "Ton yıldızı");
  }
  if ("armoni" === tab)
    return drsProg(
      st.key,
      st.key.minor ? [0, 5, 2, 6] : [0, 5, 3, 4],
      "Akor dizisi",
    );
  return null;
}
function drsCur() {
  const tab = st.tab,
    kind = drsKind(tab),
    r = drsMake(tab, kind);
  if (!r || !r.notes || !r.notes.length) return null;
  const end = Math.max(...r.notes.map((n) => n.t + n.d));
  return {
    ...r,
    id: "d-" + tab + "-" + kind,
    ders: !0,
    len: Math.max(16, 16 * Math.ceil(end / 16)),
  };
}
function drsUI() {
  const list = DRS_TABS[st.tab];
  if (!list) return "";
  let r;
  try {
    r = drsCur();
  } catch (e) {
    r = null;
  }
  if (!r)
    return '<section class="card drs" id="drsCard"><h2 class="sub">Çalış</h2><p class="fd" style="margin:0">Bu seçim için tab oluşturulamadı. Üç ya da daha fazla sesli bir akor seçmeyi dene.</p></section>';
  const keep = RFG,
    w = Math.max(260, Math.min(document.documentElement.clientWidth - 72, 860));
  let svg;
  try {
    svg = rfTabSVG(r, w);
  } finally {
    RFG = keep;
  }
  return `<section class="card drs" id="drsCard"><h2 class="sub">Çalış</h2><p class="fd" style="margin:0 0 10px">Bu dersin içeriğinden otomatik oluşturulan tab. Yukarıda seçtiğin ton, gam ya da akor değişince tab da değişir.</p>${
    list.length > 1
      ? `<div class="chips" style="margin-bottom:10px">${list.map(([k, n]) => `<button data-drsk="${k}" aria-pressed="${k === drsKind(st.tab)}">${n}</button>`).join("")}</div>`
      : ""
  }<p class="pick-label" style="margin:0 0 6px">${r.n}</p><div class="rftabw drstab">${svg}</div><p class="fd" style="margin:8px 0 0">${r.sty}${isAltTuning() ? " Tab şu anki akort düzenine göre yazıldı." : ""}</p><div class="actions"><button class="play" data-drs="go">${PLAY_ICON}Riff çalışmasında aç</button></div><p class="hint" style="margin:6px 0 0">Orada yavaş tempodan başlayıp hızlanabilir, mikrofonla doğru çalıp çalmadığını görebilirsin.</p></section>`;
}
function drsClick(el) {
  const d = el.dataset;
  if (d.drsk) {
    ((st.drsK = { ...(st.drsK || {}), [st.tab]: d.drsk }), saveUI(), render());
    return;
  }
  if ("go" === d.drs) {
    const r = drsCur();
    if (!r) return;
    const { len, ...save } = r;
    (drsSave(save),
      RF.on && rfStop(!0),
      (st.rfId = r.id),
      (st.rfA = 1),
      (st.rfB = 99),
      (RF.hist = []),
      saveUI(),
      goTab("riff", !0),
      window.scrollTo({ top: 0, behavior: "auto" }));
  }
}
const DN = {
    on: !1,
    stream: null,
    src: null,
    an: null,
    anF: null,
    buf: null,
    fbuf: null,
    raf: 0,
    last: 0,
    cols: [],
    cur: null,
    pend: null,
    pendN: 0,
    sil: 0,
    lastRms: 0,
    lastOn: 0,
    ask: null,
    pref: {},
    chroma: new Float32Array(12),
    cand: null,
    candN: 0,
    chord: null,
    tl: [],
    csel: -1,
    err: "",
    file: null,
    fcols: [],
    fname: "",
    fdur: 0,
    fbuf2: null,
    prog: -1,
    ferr: "",
    fsrc: null,
    fT0: 0,
    fraf: 0,
    midi: null,
    mtracks: [],
    mname: "",
    mcols: [],
    merr: "",
  },
  DN_MAXF = 22;
function dnPhone() {
  try {
    return (
      matchMedia("(pointer:coarse)").matches &&
      Math.min(screen.width, screen.height) < 700
    );
  } catch (t) {
    return !1;
  }
}
function dnDefaults() {
  (st.dnMode || (st.dnMode = "nota"),
    void 0 === st.dnReg && (st.dnReg = -1),
    st.dnView || (st.dnView = "tab"),
    st.dnSens || (st.dnSens = 5),
    void 0 === st.dnAsk && (st.dnAsk = !0),
    "midi" === st.dnMode && dnPhone() && (st.dnMode = "nota"));
}
function dnThr() {
  return 0.03 * Math.pow(0.05, (st.dnSens - 1) / 9);
}
function nfTrack(t, e) {
  return (
    !(t.nf > 0) || e < t.nf
      ? (t.nf = Math.max(e, 1e-5))
      : (t.nf += 0.003 * (e - t.nf)),
    t.nf
  );
}
function dnName(t) {
  return SIMPLE[((t % 12) + 12) % 12] + (Math.floor(t / 12) - 1);
}
function dnCands(t) {
  const e = [];
  for (let a = 0; a < 6; a++) {
    const n = t - TUNING[a];
    n >= 0 && n <= 22 && e.push([a, n]);
  }
  return e;
}
function dnWin() {
  const t = st.dnReg;
  return t < 0 ? null : 0 === t ? [0, 4] : [t - 1, t + 4];
}
function dnRegPen(t) {
  const e = dnWin();
  return e
    ? 0 === t && e[0] <= 1
      ? 0
      : t < e[0]
        ? 3 + 2 * (e[0] - t)
        : t > e[1]
          ? 3 + 2 * (t - e[1])
          : 0
    : t > 12
      ? 0.15 * (t - 12)
      : 0;
}
function dnMove(t, e) {
  const a = Math.abs(t - e);
  return st.dnReg >= 0 ? 0.1 * a : 0.1 * a + 0.8 * Math.max(0, a - 2);
}
function dnAnch(t) {
  if (!dnWin() || 0 === t) return 0;
  const e = 0 === st.dnReg ? 1.5 : st.dnReg + 1.5;
  return 0.35 * Math.abs(t - e);
}
function dnHand(t) {
  const e = t.notes.filter((t) => t.f > 0).map((t) => t.f);
  return e.length ? e.reduce((t, e) => t + e, 0) / e.length : null;
}
function dnPick(t, e) {
  const a = dnCands(t);
  if (!a.length) return null;
  const n = e ? e.hand : null,
    i = e ? e.s : null,
    r = a
      .map(([e, a]) => {
        let r = dnRegPen(a) + dnAnch(a) + 0.03 * a;
        return (
          null !== n && a > 0
            ? (r += dnMove(a, n))
            : null === n && a > 0 && (r += 0.12 * a),
          null !== i && (r += 0.25 * Math.abs(e - i)),
          0 === a && (r += 0.4),
          DN.pref[t] === e && (r -= 4),
          { s: e, f: a, c: r }
        );
      })
      .sort((t, e) => t.c - e.c),
    s = r.filter((t) => 0 === dnRegPen(t.f)),
    l = void 0 === DN.pref[t] && s.length > 1 && s[1].c - s[0].c < 1.2;
  return { best: r[0], alts: r.map((t) => [t.s, t.f]), unsure: l };
}
function dnAssign(t) {
  const e = t.map((t) => {
    const e = t.notes.map((t) => dnCands(t.midi));
    let a = [[]];
    return (
      e.forEach((t) => {
        const e = [];
        (a.forEach((a) =>
          t.forEach((t) => {
            a.some((e) => e[0] === t[0]) || e.push([...a, t]);
          }),
        ),
          (a = e.slice(0, 400)));
      }),
      a.length || (a = [t.notes.map(() => null)]),
      a.map((e) => {
        const a = e.filter((t) => t && t[1] > 0).map((t) => t[1]),
          n = a.length ? Math.max(...a) - Math.min(...a) : 0;
        let i =
          e.reduce(
            (t, e) => t + (e ? dnRegPen(e[1]) + dnAnch(e[1]) + 0.03 * e[1] : 6),
            0,
          ) +
          (n > 4 ? 5 * (n - 4) : 0) +
          (n > 3 ? 1 : 0);
        return (
          t.notes.forEach((t, a) => {
            e[a] && DN.pref[t.midi] === e[a][0] && (i -= 3);
          }),
          {
            cb: e,
            loc: i,
            hand: a.length ? a.reduce((t, e) => t + e, 0) / a.length : null,
            s0: e[0] ? e[0][0] : null,
          }
        );
      })
    );
  });
  if (!e.length) return;
  let a = e[0].map((t) => ({
    c: t.loc + (null !== t.hand ? 0.1 * t.hand : 0),
    b: -1,
  }));
  const n = [a];
  for (let i = 1; i < e.length; i++) {
    const r = t[i].t - t[i - 1].t > 1.5 ? 0.3 : 1,
      s = e[i].map((n) => {
        let s = 1e9,
          l = 0;
        return (
          e[i - 1].forEach((e, o) => {
            let d = 0;
            const c = e.hand,
              u = n.hand;
            if (
              (null !== c && null !== u && (d += dnMove(c, u) * r),
              1 === t[i].notes.length &&
                1 === t[i - 1].notes.length &&
                null !== n.s0 &&
                null !== e.s0)
            ) {
              d += 0.25 * Math.abs(n.s0 - e.s0);
              const a = t[i].notes[0].tech;
              a &&
                DN_LEG.has(a) &&
                (n.s0 !== e.s0
                  ? (d += 12)
                  : "b" === a && 0 === e.cb[0][1] && (d += 3));
            }
            const m = a[o].c + d;
            m < s && ((s = m), (l = o));
          }),
          { c: s + n.loc, b: l }
        );
      });
    (n.push(s), (a = s));
  }
  let i = a.reduce((t, e, a, n) => (e.c < n[t].c ? a : t), 0);
  for (let a = e.length - 1; a >= 0; a--) {
    const r = e[a][i],
      s = t[a];
    if (
      (s.notes.forEach((t, e) => {
        const a = r.cb[e];
        (a ? ((t.s = a[0]), (t.f = a[1])) : ((t.s = -1), (t.f = -1)),
          (t.alts = dnCands(t.midi)));
      }),
      1 === s.notes.length)
    ) {
      const t = s.notes[0],
        n = e[a].filter(
          (t) =>
            t !== r &&
            t.cb[0] &&
            Math.abs(t.loc - r.loc) < 0.9 &&
            0 === dnRegPen(t.cb[0][1]),
        );
      t.unsure = !!n.length && void 0 === DN.pref[t.midi];
    }
    i = n[a][i].b;
  }
}
const DN_LEG = new Set(["h", "p", "/", "\\", "b", "r"]),
  DN_GLIDE = new Set(["/", "\\", "b", "r"]),
  DN_TECHN = {
    h: "Hammer-on",
    p: "Pull-off",
    "/": "Slide (yukarı)",
    "\\": "Slide (aşağı)",
    b: "Bend",
    r: "Release",
  };
function dnMed(t) {
  if (!t.length) return NaN;
  const e = t.slice().sort((t, e) => t - e);
  return e[Math.floor(e.length / 2)];
}
function dnTrans(t, e, a, n, i, r, s) {
  const l = i - n,
    o = Math.abs(l);
  if (o < 0.6) return null;
  let d = -1,
    c = -1;
  for (let r = e; r <= a; r++) {
    const e = t[r];
    if (e >= 0)
      if (Math.abs(e - n) < 0.35) d = r;
      else if (d >= 0 && Math.abs(e - i) < 0.35) {
        c = r;
        break;
      }
  }
  if (d < 0 || c < 0) return l > 0 ? "h" : "p";
  const u = Math.min(n, i) + 0.35,
    m = Math.max(n, i) - 0.35,
    p = [];
  for (let e = d + 1; e < c; e++) {
    const a = t[e];
    a >= u && a <= m && p.push(a);
  }
  if (p.length <= 1) return l > 0 ? "h" : "p";
  const k = Math.max(0.001, r(c) - r(d)),
    f = Math.max(0.05, o - 0.7) / k,
    b =
      p.filter((t) => {
        const e = t - n;
        return Math.abs(e - Math.round(e)) < 0.2;
      }).length / p.length,
    A = o <= 3.4 && f < 16 && b < 0.75;
  return l > 0 && A
    ? "b"
    : l < 0 && A && ("b" === s || "r" === s)
      ? "r"
      : l > 0
        ? "/"
        : "\\";
}
function dnVib(t, e) {
  const a = t.length;
  if (a < 8) return !1;
  const n = e[a - 1] - e[0];
  if (n < 0.3) return !1;
  const i = n / (a - 1),
    r = Math.max(2, Math.round(0.12 / i)),
    s = [];
  for (let e = 0; e < a; e++) {
    let n = 0,
      i = 0;
    for (let s = Math.max(0, e - r); s <= Math.min(a - 1, e + r); s++)
      ((n += t[s]), i++);
    s.push(t[e] - n / i);
  }
  const l = s.slice().sort((t, e) => t - e),
    o = l[Math.floor(0.92 * a)] - l[Math.floor(0.08 * a)];
  if (o < 0.2 || o > 2.2) return !1;
  let d = 0,
    c = 0;
  const u = 0.15 * o;
  s.forEach((t) => {
    const e = t > u ? 1 : t < -u ? -1 : 0;
    (e && d && e !== d && c++, e && (d = e));
  });
  const m = c / 2 / n;
  return m >= 3.5 && m <= 9;
}
function dnTechFile(t, e, a) {
  const n = Math.max(3, Math.round(0.058 / a)),
    i = (t) => t * a,
    r = (t) => dnMed(t.ps),
    s = (t) => {
      const e = r(t);
      return t.ps.filter((t) => Math.abs(t - e) < 0.2).length;
    },
    l = (t) => {
      const e = t.ps.length,
        a = Math.max(1, Math.floor(e / 3));
      if (e < 3) return 0;
      const n = (t) => t.reduce((t, e) => t + e, 0) / t.length;
      return n(t.ps.slice(e - a)) - n(t.ps.slice(0, a));
    },
    o = (t, e) => e.t - (t.t + t.dur) < 0.035;
  for (let e = 1; e < t.length; e++) {
    const a = t[e - 1],
      n = t[e];
    !n.atk &&
      o(a, n) &&
      Math.abs(r(n) - r(a)) < 0.6 &&
      (a.ps.push(...n.ps),
      (a.dur = n.t + n.dur - a.t),
      (a.i1 = n.i1),
      t.splice(e, 1),
      e--);
  }
  let d = !0;
  for (; d;) {
    d = !1;
    for (let e = 1; e < t.length - 1; e++) {
      const a = t[e - 1],
        i = t[e],
        c = t[e + 1];
      if (i.atk || c.atk || !o(a, i) || !o(i, c)) continue;
      const u = r(i) - r(a),
        m = r(c) - r(i);
      if (
        Math.sign(u) === Math.sign(m) &&
        (s(i) < n || l(i) * Math.sign(u) > 0.45)
      ) {
        ((c.t = i.t), (c.dur += i.dur), t.splice(e, 1), (d = !0));
        break;
      }
    }
  }
  return (
    t.forEach((n, s) => {
      n.med = r(n);
      const l = t[s - 1];
      if (s > 0 && !n.atk && o(l, n)) {
        const t = dnTrans(e, l.i0, n.i1, l.med, n.med, i, l.tech);
        t && (n.tech = t);
      }
      const d = [],
        c = [];
      for (let t = n.i0 + Math.round(0.05 / a); t < n.i1; t++)
        e[t] >= 0 && (d.push(e[t]), c.push(t * a));
      n.vib = dnVib(d, c);
    }),
    t
  );
}
function dnTechLive(t, e) {
  const a = DN.ph;
  let n = a.length - 1;
  for (; n > 0 && a[n - 1].t >= t.t - 0.02;) n--;
  const i = a.map((t) => t.m),
    r = [];
  for (let e = n; e < a.length; e++)
    Math.abs(i[e] - t.midi) < 0.5 && r.push(i[e]);
  const s = r.length ? dnMed(r) : t.midi;
  return dnTrans(i, n, a.length - 1, s, e, (t) => a[t].t, t.col.notes[0].tech);
}
function dnVibLive(t, e) {
  if (!t || !DN.ph) return;
  const a = t.notes[0];
  if (!a) return;
  const n = [],
    i = [];
  DN.ph.forEach((r) => {
    r.t >= t.t + 0.05 &&
      r.t <= e &&
      r.m >= 0 &&
      Math.abs(r.m - a.midi) < 1.2 &&
      (n.push(r.m), i.push(r.t));
  });
  const r = dnVib(n, i);
  r !== !!a.vib && ((a.vib = r), dnPaint(!0));
}
function dnLiveRefine() {
  const t = DN.phStart;
  if (((DN.phStart = null), null == t || !DN.ph)) return;
  const e = DN.ph.filter((e) => e.t >= t - 0.07),
    a = e.length;
  if (a < 4) return;
  const n = e.map((t) => t.m),
    i = e.map((t) => t.r || 0),
    r = (e[a - 1].t - e[0].t) / Math.max(1, a - 1),
    s = (t) => 20 * Math.log10(t + 1e-9),
    l = [];
  let o = null,
    d = null,
    c = 0,
    u = !0,
    m = 0;
  for (let t = 0; t < a; t++) {
    const r = n[t];
    if (!(r >= 0)) {
      (m++,
        m >= 2 &&
          o &&
          ((o.dur = e[t].t - o.t), (o.i1 = t), (o = null), (u = !0)),
        (d = null));
      continue;
    }
    m = 0;
    const p = Math.round(r),
      k = !!e[t].on;
    if (o && !k && (p === o.c || Math.abs(r - o.c) < 0.75)) {
      o.ps.push(r);
      continue;
    }
    if ((d === p ? c++ : ((d = p), (c = 1)), c < 2 && (!k || !o || p !== o.c)))
      continue;
    const f = t - (c - 1);
    o && ((o.dur = e[f].t - o.t), (o.i1 = f));
    let b = !1;
    if (f >= 3) {
      const t = Math.min(i[f - 1], i[f - 2], i[f - 3]);
      b = s(Math.max(...i.slice(f, Math.min(a, f + 3)))) - s(t) >= 2;
    }
    ((o = {
      t: e[f].t,
      dur: 0,
      notes: [{ midi: p }],
      ps: e
        .slice(f, t + 1)
        .map((t) => t.m)
        .filter((t) => t >= 0),
      c: p,
      i0: f,
      atk: u || b || e.slice(Math.max(0, f - 2), t + 1).some((t) => t.on),
    }),
      l.push(o),
      (d = null),
      (u = !1));
  }
  if ((o && ((o.dur = e[a - 1].t - o.t), (o.i1 = a)), !l.length)) return;
  dnTechFile(l, n, r);
  const p = l
    .filter((t) => t.dur >= 0.05 || t.tech)
    .map((t) => {
      const e = { midi: Math.round(t.med) };
      return (
        t.tech && (e.tech = t.tech),
        t.vib && (e.vib = !0),
        { t: t.t, dur: t.dur, notes: [e] }
      );
    });
  if (!p.length) return;
  const k = Math.max(t, e[0].t) - 0.03;
  let f = DN.cols.findIndex((t) => t.t >= k);
  (f < 0 && (f = DN.cols.length),
    DN.sel && "live" === DN.sel.k && DN.sel.ci >= f && (DN.sel = null),
    DN.ask && DN.cols.indexOf(DN.ask) >= f && (DN.ask = null),
    dnAssign(p),
    DN.cols.splice(f, DN.cols.length - f, ...p),
    (DN.lastCol = p[p.length - 1]),
    dnPaint());
}
async function dnStart() {
  DN.err = "";
  try {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia)
      throw { name: "NoMedia" };
    const t = ac();
    micOn();
    try {
      DN.stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: !1,
          noiseSuppression: !1,
          autoGainControl: !1,
        },
      });
    } catch (t) {
      throw (micOff(), t);
    }
    DN.src = t.createMediaStreamSource(DN.stream);
    const e = t.createBiquadFilter();
    ((e.type = "lowpass"),
      (e.frequency.value = 1500),
      (e.Q.value = 0.6),
      (DN.an = t.createAnalyser()),
      (DN.an.fftSize = 4096),
      DN.src.connect(e).connect(DN.an),
      (DN.buf = new Float32Array(4096)),
      (DN.nf = 0),
      (DN.anF = t.createAnalyser()),
      (DN.anF.fftSize = 8192),
      (DN.anF.smoothingTimeConstant = 0.5),
      DN.src.connect(DN.anF),
      (DN.fbuf = new Float32Array(DN.anF.frequencyBinCount)),
      (DN.on = !0),
      (DN.cur = null),
      (DN.pend = null),
      (DN.sil = 0),
      (DN.t0 = performance.now()),
      (DN.ph = []),
      render(),
      dnLoop());
  } catch (t) {
    ((DN.on = !1),
      (DN.err =
        t && "NotAllowedError" === t.name
          ? "Mikrofon izni verilmedi. Uygulama ya da tarayıcı ayarlarından mikrofon izni verip tekrar dene."
          : "Bu ortamda mikrofona erişilemedi."),
      render());
  }
}
function dnStop() {
  ((DN.on = !1),
    cancelAnimationFrame(DN.raf),
    DN.stream && DN.stream.getTracks().forEach((t) => t.stop()),
    (DN.stream = null),
    (DN.an = null),
    (DN.anF = null),
    (DN.src = null),
    micOff(),
    DN.cur &&
      ((DN.cur.dur = (performance.now() - DN.t0) / 1e3 - DN.cur.t),
      (DN.cur = null)),
    dnLiveRefine());
}
function dnLoop() {
  if (!DN.on) return;
  DN.raf = requestAnimationFrame(dnLoop);
  const t = performance.now();
  if (t - DN.last < 22) return;
  const e = (t - DN.last) / 1e3;
  ((DN.last = t), DN.an.getFloatTimeDomainData(DN.buf));
  let a = 0;
  for (let t = 0; t < DN.buf.length; t++) a += DN.buf[t] * DN.buf[t];
  a = Math.sqrt(a / DN.buf.length);
  const n = document.getElementById("dnLvl");
  if (
    (n && (n.style.width = Math.min(100, 600 * a) + "%"), "akor" === st.dnMode)
  )
    return (dnChordFrame(a), void (DN.lastRms = a));
  const i = Math.max(dnThr(), 2.5 * nfTrack(DN, a)),
    r = (t - DN.t0) / 1e3,
    s = a > 1.4 * i && a > 1.7 * DN.lastRms && t - DN.lastOn > 110;
  s && (DN.lastOnT = t);
  {
    const e = DN.ph || [];
    let n = null;
    for (let a = e.length - 1; a >= 0; a--)
      if (t / 1e3 - DN.t0 / 1e3 - e[a].t >= 0.06) {
        n = e[a];
        break;
      }
    a > i && n && a > 1.3 * (n.r || 0) && (DN.lastSoft = t);
  }
  DN.lastRms = 0.5 * a + 0.5 * DN.lastRms;
  let l = null;
  if (a >= i) {
    let t = yin(DN.buf, ctx.sampleRate);
    t >= 70 &&
      t <= 1400 &&
      ((t = refinePitch(DN.buf, ctx.sampleRate, t)),
      (l = 69 + 12 * Math.log2(t / st.a4)));
  }
  if (
    (DN.ph.push({ t: r, m: null === l ? -1 : l, r: a, on: s }),
    DN.ph.length > 600 && DN.ph.splice(0, 150),
    null === l)
  )
    return (
      (DN.sil += e),
      DN.sil > 0.12 &&
        DN.cur &&
        ((DN.cur.dur = r - DN.cur.t),
        dnVibLive(DN.cur.col, r),
        (DN.lastCol = DN.cur.col),
        (DN.lastEnd = r),
        (DN.cur = null),
        dnShowCur(null),
        dnLiveRefine()),
      void (DN.pend = null)
    );
  DN.sil = 0;
  const o = Math.round(l);
  if (DN.cur && o === DN.cur.midi && !s) return;
  if (DN.cur && !s && Math.abs(l - DN.cur.midi) < 0.75) return;
  if (
    !DN.cur &&
    !s &&
    t - (DN.lastOnT || 0) > 160 &&
    DN.lastCol &&
    DN.cols[DN.cols.length - 1] === DN.lastCol &&
    DN.lastCol.notes[0].midi === o &&
    r - DN.lastEnd < 1.2
  )
    return void (DN.cur = { midi: o, t: DN.lastCol.t, col: DN.lastCol });
  if (DN.cur && !s && [12, -12, 19, 24].includes(o - DN.cur.midi)) return;
  if (
    (DN.pend === o ? DN.pendN++ : ((DN.pend = o), (DN.pendN = 1)),
    DN.pendN < 2 && (!s || !DN.cur || o !== DN.cur.midi))
  )
    return;
  DN.lastOn = t;
  const d = DN.cur && !s && t - (DN.lastSoft || 0) > 130 ? l : null;
  (DN.cur && ((DN.cur.dur = r - DN.cur.t), dnVibLive(DN.cur.col, r)),
    dnAddLive(o, r, d),
    (DN.pend = null));
}
function dnAddLive(t, e, a) {
  const n = DN.cols[DN.cols.length - 1];
  let i = null,
    r = null;
  if (
    (null != a && DN.cur && DN.cur.col === n && (r = dnTechLive(DN.cur, a)),
    r && n)
  ) {
    const a = n.notes[0],
      i = a.tech,
      s = t > a.midi,
      l = "h" === i || "/" === i || "b" === i;
    if (
      i &&
      (DN_GLIDE.has(i) || e - n.t < 0.08) &&
      DN_LEG.has(i) &&
      s === l &&
      e - n.t < 0.12 &&
      DN.cols.length > 1
    ) {
      const e = DN.cols[DN.cols.length - 2].notes[0];
      if (
        ((a.midi = t),
        (a.tech = DN_GLIDE.has(r) ? r : i),
        e && e.s >= 0 && t - TUNING[e.s] >= 0 && t - TUNING[e.s] <= 22)
      )
        ((a.s = e.s), (a.f = t - TUNING[e.s]));
      else {
        const e = dnPick(t, null);
        e && ((a.s = e.best.s), (a.f = e.best.f));
      }
      return (
        (a.alts = dnCands(t)),
        (DN.cur = { midi: t, t: n.t, col: n }),
        dnShowCur(a),
        void dnPaint()
      );
    }
  }
  if (n && n.notes[0] && n.notes[0].s >= 0) {
    const t = n.notes[0];
    let e = t.f > 0 ? t.f : null;
    if (null === e)
      for (let t = DN.cols.length - 1; t >= 0 && t > DN.cols.length - 6; t--) {
        const a = DN.cols[t].notes[0];
        if (a.f > 0) {
          e = a.f;
          break;
        }
      }
    i = { s: t.s, hand: e };
  }
  const s = dnPick(t, i);
  if (!s) return;
  const l = {
    midi: t,
    s: s.best.s,
    f: s.best.f,
    alts: s.alts,
    unsure: s.unsure,
  };
  if (r) {
    l.tech = r;
    const e = n && n.notes[0] ? n.notes[0].s : -1;
    e >= 0 &&
      t - TUNING[e] >= 0 &&
      t - TUNING[e] <= 22 &&
      ((l.s = e), (l.f = t - TUNING[e]), (l.unsure = !1));
  }
  const o = { t: e, dur: 0, notes: [l] };
  (DN.cols.push(o),
    DN.cols.length > 160 && DN.cols.shift(),
    (null !== DN.phStart && void 0 !== DN.phStart) || (DN.phStart = e),
    (DN.cur = { midi: t, t: e, col: o }),
    s.unsure && st.dnAsk && (DN.ask = o),
    dnShowCur(l),
    dnPaint());
}
function dnShowCur(t) {
  const e = document.getElementById("dnName"),
    a = document.getElementById("dnPos");
  (e && (e.textContent = t ? dnName(t.midi) : "–"),
    a &&
      (a.textContent = t
        ? t.s >= 0
          ? `${6 - t.s}. tel (${STR[t.s]}), ${0 === t.f ? "açık" : t.f + ". perde"}`
          : "sapta yok"
        : ""));
  const n = document.getElementById("dnNeck");
  n && (n.innerHTML = dnNeck(t));
}
function dnNeck(t) {
  const e = dnWin(),
    a = e
      ? [
          {
            from: Math.max(1, e[0]),
            to: e[1],
            col: "var(--third)",
            lab: "senin bölgen",
          },
        ]
      : [];
  return `<div class="dnneck">${fb({ from: 0, to: 12, dots: t && t.s >= 0 ? [{ i: t.s, f: t.f, cat: "root", lab: SIMPLE[t.midi % 12], r: 13 }] : [], bands: a, fw: 40 })}</div>`;
}
const DN_CT = ["maj", "m", "7", "m7", "maj7", "sus2", "sus4", "dim", "5"],
  DN_TPL = DN_CT.map((t) => {
    const e = TYPES.find((e) => e.id === t);
    return { id: t, T: e, iv: e.iv.map((t) => I[t].s) };
  });
function chromaFrom(t, e) {
  t.getFloatFrequencyData(e);
  const a = ctx.sampleRate / t.fftSize,
    n = e;
  let i = -200;
  const r = Math.floor(75 / a),
    s = Math.ceil(1800 / a);
  for (let t = r; t <= s; t++) n[t] > i && (i = n[t]);
  const l = new Float32Array(12);
  let o = -1;
  const d = [];
  for (let t = r + 1; t < s; t++) {
    const e = n[t];
    if (e < i - 38 || e < n[t - 1] || e < n[t + 1]) continue;
    const r = n[t - 1],
      s = n[t + 1],
      l = r - 2 * e + s,
      o = l ? (0.5 * (r - s)) / l : 0;
    d.push({ f: (t + o) * a, a: Math.pow(10, e / 20), v: e });
  }
  return (
    d.forEach((t, e) => {
      let a = 1;
      for (let n = 0; n < e; n++) {
        const e = t.f / d[n].f;
        for (const i of [3, 5, 6])
          Math.abs(e - i) < 0.025 * i &&
            d[n].a > 0.3 * t.a &&
            (a = Math.min(a, 0.15));
      }
      const n = 69 + 12 * Math.log2(t.f / st.a4),
        r = ((Math.round(n) % 12) + 12) % 12;
      ((l[r] += t.a * a * (t.f < 300 ? 1.3 : 1)),
        o < 0 && t.f < 330 && t.v > i - 22 && (o = r));
    }),
    i < -120 ? null : { ch: l, bass: o }
  );
}
function dnChordFrame(t) {
  const e = performance.now();
  if (e - (DN.cl || 0) < 90) return;
  if (((DN.cl = e), t < Math.max(dnThr(), 2.5 * nfTrack(DN, t))))
    return ((DN.candN = 0), (DN.cRms = t), void dnChordShow());
  (t > 1.5 * (DN.cRms || 0) + 1e-4 &&
    (DN.chroma.fill(0), (DN.candN = 0), (DN.cOn = e)),
    (DN.cRms = 0.4 * t + 0.6 * (DN.cRms || 0)));
  const a = chromaFrom(DN.anF, DN.fbuf);
  if (!a) return void dnChordShow();
  const n = a.ch,
    i = a.bass;
  let r = 0;
  for (let t = 0; t < 12; t++) r += n[t] * n[t];
  r = Math.sqrt(r) || 1;
  for (let t = 0; t < 12; t++)
    DN.chroma[t] = 0.55 * DN.chroma[t] + (n[t] / r) * 0.45;
  const s = dnMatch(DN.chroma, i);
  if (
    (DN.cand && s && DN.cand.r === s.r && DN.cand.id === s.id
      ? DN.candN++
      : ((DN.cand = s), (DN.candN = 1)),
    s && DN.candN >= 3 && s.sc > 0.78)
  ) {
    const t = pcName(s.r) + s.T.sym;
    DN.chord = { ...s, nm: t };
    const a = DN.tl[DN.tl.length - 1];
    a && a.nm !== t && a.r === s.r && (e - DN.t0) / 1e3 - a.t < 2.5
      ? ((a.id = s.id), (a.nm = t), dnPaint())
      : (a && a.nm === t) ||
        (DN.tl.push({ r: s.r, id: s.id, nm: t, t: (e - DN.t0) / 1e3 }),
        DN.tl.length > 40 && DN.tl.shift(),
        dnPaint());
  }
  dnChordShow();
}
function pcName(t) {
  return nn(rootPref(t));
}
function dnMatch(t, e) {
  let a = 0;
  for (let e = 0; e < 12; e++) a += t[e] * t[e];
  if (((a = Math.sqrt(a)), !a)) return null;
  let n = null;
  for (let i = 0; i < 12; i++)
    DN_TPL.forEach((r) => {
      const s = new Float32Array(12);
      r.iv.forEach((t, e) => (s[(i + t) % 12] = 0 === e ? 1 : 0.9));
      let l = 0,
        o = 0;
      for (let e = 0; e < 12; e++) ((l += s[e] * t[e]), (o += s[e] * s[e]));
      let d = l / (a * Math.sqrt(o));
      (r.iv.length > 3 && (d -= 0.06),
        "5" === r.id && (d -= 0.05),
        ("sus2" !== r.id && "sus4" !== r.id) || (d -= 0.05),
        e === i && (d += 0.06),
        (!n || d > n.sc) && (n = { r: i, id: r.id, T: r.T, sc: d }));
    });
  return n;
}
function dnChordShow() {
  const t = document.getElementById("dnCh");
  t && (t.textContent = DN.chord ? DN.chord.nm : "–");
  const e = document.getElementById("dnConf");
  e &&
    (e.style.width =
      (DN.cand ? 100 * Math.max(0, Math.min(1, (DN.cand.sc - 0.6) / 0.4)) : 0) +
      "%");
}
async function dnFileLoad(t) {
  ((DN.ferr = ""),
    (DN.fcols = []),
    (DN.hist.file = []),
    DN.sel && "file" === DN.sel.k && (DN.sel = null),
    (DN.fname = t.name),
    (DN.prog = 0),
    render());
  try {
    const e = await t.arrayBuffer(),
      a = ac(),
      n = await new Promise((t, n) => {
        const i = a.decodeAudioData(e, t, n);
        i && i.then && i.then(t, n);
      }),
      i = dnPhone() ? 60 : 600,
      r = Math.min(n.duration, i);
    ((DN.fdur = r), (DN.ftrim = n.duration > i));
    const s = 11025,
      l = new OfflineAudioContext(1, Math.ceil(r * s), s),
      o = l.createBufferSource();
    ((o.buffer = n), o.connect(l.destination), o.start(0, 0, r));
    const d = await l.startRendering();
    ((DN.fbuf2 = n), await dnAnalyze(d.getChannelData(0), s));
  } catch (t) {
    ((DN.ferr =
      "Bu dosya açılamadı. MP3, WAV, M4A ya da OGG biçiminde bir ses dosyası dene."),
      (DN.prog = -1));
  }
  render();
}
async function dnAnalyze(t, e) {
  const a = 512,
    n = 128,
    i = Math.max(0, Math.floor((t.length - a) / n)),
    r = new Float32Array(i),
    s = new Float32Array(i);
  let l = 0;
  const o = new Float32Array(a);
  for (let e = 0; e < i; e++) {
    let d = 0;
    for (let i = 0; i < a; i++) {
      const a = t[e * n + i];
      ((o[i] = a), (d += a * a));
    }
    if (
      ((r[e] = Math.sqrt(d / a)),
      r[e] > l && (l = r[e]),
      (s[e] = -1),
      e % 400 == 0)
    ) {
      DN.prog = (e / i) * 0.9;
      const t = document.getElementById("dnProg");
      (t && (t.style.width = 100 * DN.prog + "%"),
        await new Promise((t) => setTimeout(t, 0)));
    }
  }
  const d = Math.max(0.04 * l, (0.002 * (11 - st.dnSens)) / 5);
  for (let l = 0; l < i; l++) {
    if (r[l] < d) continue;
    for (let e = 0; e < a; e++) o[e] = t[l * n + e];
    const c = yin(o, e);
    if (
      (c >= 70 && c <= 1400 && (s[l] = 69 + 12 * Math.log2(c / st.a4)),
      l % 300 == 0)
    ) {
      DN.prog = 0.9 + (l / i) * 0.1;
      const t = document.getElementById("dnProg");
      (t && (t.style.width = 100 * DN.prog + "%"),
        await new Promise((t) => setTimeout(t, 0)));
    }
  }
  const c = n / e,
    u = [];
  let m = null,
    p = null,
    k = 0,
    f = 0,
    b = !0,
    A = -99;
  const h = (t) => 20 * Math.log10(t + 1e-9);
  for (let t = 0; t < i; t++) {
    const e = t * c,
      a = t >= 3 && r[t] > 1.3 * d && h(r[t]) - h(r[t - 3]) > 6,
      n = a && (!m || e - m.t > 0.09);
    if ((a && (A = t), s[t] < 0)) {
      ((f += c),
        f > 0.08 && m && ((m.dur = e - m.t), (m.i1 = t), (m = null), (b = !0)),
        (p = null));
      continue;
    }
    f = 0;
    const l = Math.round(s[t]);
    if (
      m &&
      l === m.c &&
      !n &&
      e - m.t > 0.15 &&
      t >= 4 &&
      h(r[t]) - h(r[t - 4]) >= 3 &&
      r[t] > 1.3 * d
    ) {
      ((m.dur = e - m.t),
        (m.i1 = t),
        (m = {
          t: e,
          dur: 0,
          notes: [{ midi: l }],
          ps: [s[t]],
          c: l,
          i0: t,
          atk: !0,
        }),
        u.push(m),
        (p = null));
      continue;
    }
    if (m && l === m.c && !n) {
      m.ps.push(s[t]);
      continue;
    }
    if (m && !n && Math.abs(s[t] - m.c) < 0.75) {
      m.ps.push(s[t]);
      continue;
    }
    if ((p === l ? k++ : ((p = l), (k = 1)), k < 4 && (!n || !m || l !== m.c)))
      continue;
    m && ((m.dur = e - m.t), (m.i1 = t));
    const o = t - (k - 1),
      y = e - (k - 1) * c;
    let g = !1;
    for (let t = Math.max(4, o - 3); t <= Math.min(i - 1, o + 5); t++)
      if (h(r[t]) - h(r[t - 4]) >= 2.5) {
        g = !0;
        break;
      }
    ((m = {
      t: Math.max(0, y),
      dur: 0,
      notes: [{ midi: l }],
      ps: [s[t]],
      c: l,
      i0: o,
      atk: b || g || t - A <= k + 2,
    }),
      u.push(m),
      (p = null),
      (b = !1));
  }
  (m && ((m.dur = i * c - m.t), (m.i1 = i)), dnTechFile(u, s, c));
  const y = u
      .filter((t) => t.dur >= 0.05 || t.tech)
      .map((t) => {
        const e = { midi: Math.round(t.med) };
        return (
          t.tech && (e.tech = t.tech),
          t.vib && (e.vib = !0),
          { t: t.t, dur: t.dur, notes: [e] }
        );
      }),
    g = y.filter((t, e) => {
      const a = y[e + 1];
      return (
        t.notes[0].tech ||
        (a && a.notes[0].tech) ||
        !(
          t.dur < 0.14 &&
          a &&
          a.t - (t.t + t.dur) < 0.03 &&
          Math.abs(a.notes[0].midi - t.notes[0].midi) > 2
        )
      );
    }),
    v = [];
  (g.forEach((t) => {
    const e = v[v.length - 1];
    e &&
    !t.notes[0].tech &&
    e.notes[0].midi === t.notes[0].midi &&
    t.t - (e.t + e.dur) < 0.03 &&
    t.dur < 0.12
      ? (e.dur = t.t + t.dur - e.t)
      : v.push(t);
  }),
    dnAssign(v),
    (DN.fcols = v),
    (DN.prog = -1));
}
function dnFilePlay(t) {
  dnFileStop();
  const e = ac();
  if ("orig" === t && DN.fbuf2) {
    const t = e.createBufferSource();
    ((t.buffer = DN.fbuf2),
      t.connect(e.destination),
      t.start(e.currentTime + 0.05, 0, DN.fdur),
      (DN.fsrc = t));
  } else
    "tab" === t &&
      (DN.fsyn = DN.fcols.map((t) =>
        setTimeout(
          () => t.notes.forEach((t) => pluck(t.midi, 0, t.tech ? 0.16 : 0.3)),
          1e3 * t.t + 50,
        ),
      ));
  ((DN.fT0 = e.currentTime + 0.05), (DN.fkind = t), dnFileAnim());
}
function dnFileStop() {
  if (DN.fsrc) {
    try {
      DN.fsrc.stop();
    } catch (t) {}
    DN.fsrc = null;
  }
  ((DN.fsyn || []).forEach(clearTimeout),
    (DN.fsyn = null),
    cancelAnimationFrame(DN.fraf),
    (DN.fkind = null),
    document
      .querySelectorAll(".dncol.on")
      .forEach((t) => t.classList.remove("on")));
}
function dnFileAnim() {
  const t = ac().currentTime - DN.fT0,
    e = DN.fcols;
  if (t > DN.fdur + 0.3 || !DN.fkind) return void dnFileStop();
  let a = -1;
  for (let n = 0; n < e.length && e[n].t <= t; n++) a = n;
  if (a !== DN.fk) {
    ((DN.fk = a),
      document
        .querySelectorAll(".dncol.on")
        .forEach((t) => t.classList.remove("on")));
    const t = document.querySelector(`.dnf .dncol[data-dnc="${a}"]`);
    t && t.classList.add("on");
  }
  DN.fraf = requestAnimationFrame(dnFileAnim);
}
function dnParseMidi(t) {
  const e = new DataView(t);
  let a = 0;
  const n = new Uint8Array(t),
    i = (t) => {
      let e = "";
      for (let i = 0; i < t; i++) e += String.fromCharCode(n[a + i]);
      return e;
    };
  if ("MThd" !== i(4)) throw new Error("nomidi");
  a += 4;
  const r = e.getUint32(a);
  a += 4;
  const s = e.getUint16(a + 2),
    l = e.getUint16(a + 4);
  if (((a += r), 32768 & l)) throw new Error("smpte");
  const o = [],
    d = [];
  for (let t = 0; t < s && a < n.length - 8; t++) {
    for (; a < n.length - 8 && "MTrk" !== i(4);)
      ((a += 4), (a += e.getUint32(a) + 4));
    if ("MTrk" !== i(4)) break;
    a += 4;
    const t = e.getUint32(a);
    a += 4;
    const r = a + t;
    let s = 0,
      l = 0;
    const c = {},
      u = [];
    let m = "";
    const p = () => {
      let t,
        e = 0;
      do {
        ((t = n[a++]), (e = (e << 7) | (127 & t)));
      } while (128 & t && a < r);
      return e;
    };
    for (; a < r;) {
      s += p();
      let t = n[a];
      128 & t ? (a++, (l = t < 240 ? t : l)) : (t = l);
      const e = 240 & t,
        i = 15 & t;
      if (255 === t) {
        const t = n[a++],
          e = p();
        (81 === t && d.push([s, (n[a] << 16) | (n[a + 1] << 8) | n[a + 2]]),
          3 === t && (m = String.fromCharCode(...n.slice(a, a + e))),
          (a += e));
      } else if (240 === t || 247 === t) {
        const t = p();
        a += t;
      } else if (144 === e || 128 === e) {
        const t = n[a],
          r = n[a + 1];
        a += 2;
        const l = 128 * i + t;
        144 === e && r > 0
          ? (c[l] = s)
          : void 0 !== c[l] &&
            (u.push({ n: t, ch: i, a: c[l], b: s }), delete c[l]);
      } else a += 192 === e || 208 === e ? 1 : 2;
    }
    ((a = r), o.push({ name: m, notes: u }));
  }
  (d.sort((t, e) => t[0] - e[0]),
    (!d.length || d[0][0] > 0) && d.unshift([0, 5e5]));
  const c = (t) => {
    let e = 0,
      a = 0,
      n = 5e5;
    for (const [i, r] of d) {
      if (i > t) break;
      ((e += ((i - a) * n) / l / 1e6), (a = i), (n = r));
    }
    return e + ((t - a) * n) / l / 1e6;
  };
  return (
    o.forEach((t) =>
      t.notes.forEach((t) => {
        ((t.t = c(t.a)), (t.d = c(t.b) - t.t));
      }),
    ),
    o.filter((t) => t.notes.length)
  );
}
function dnMidiBuild() {
  const t = DN.mtracks
      .filter((t, e) => t.use)
      .flatMap((t) => t.notes)
      .filter((t) => 9 !== t.ch)
      .sort((t, e) => t.t - e.t || t.n - e.n),
    e = [];
  (t.forEach((t) => {
    let a = t.n;
    for (; a < TUNING[0];) a += 12;
    for (; a > TUNING[5] + 22;) a -= 12;
    const n = e[e.length - 1];
    n &&
    t.t - n.t < 0.03 &&
    n.notes.length < 6 &&
    !n.notes.some((t) => t.midi === a)
      ? n.notes.push({ midi: a })
      : (!n || t.t - n.t >= 0.03) &&
        e.push({ t: t.t, dur: t.d, notes: [{ midi: a }] });
  }),
    e.forEach((t) => t.notes.sort((t, e) => t.midi - e.midi)),
    dnAssign(e),
    (DN.mcols = e.slice(0, 2e3)));
}
async function dnMidiLoad(t) {
  ((DN.merr = ""),
    (DN.hist.midi = []),
    DN.sel && "midi" === DN.sel.k && (DN.sel = null),
    (DN.mname = t.name));
  try {
    const e = dnParseMidi(await t.arrayBuffer());
    if (!e.length) throw new Error("empty");
    ((DN.mtracks = e.map((t) => ({
      ...t,
      use: !t.notes.every((t) => 9 === t.ch),
    }))),
      DN.mtracks.some((t) => t.use) || (DN.mtracks[0].use = !0),
      dnMidiBuild());
  } catch (t) {
    ((DN.merr =
      "Bu dosya MIDI olarak okunamadı. Reaper ya da başka bir programdan .mid olarak dışa aktarılmış bir dosya seç."),
      (DN.mtracks = []),
      (DN.mcols = []));
  }
  render();
}
function dnPer() {
  const t = document.getElementById("app"),
    e = t && t.clientWidth ? t.clientWidth : 360;
  return Math.max(8, Math.min(24, Math.floor((e - 44) / 33)));
}
function dnColLab(t) {
  if (1 === t.notes.length) return SIMPLE[t.notes[0].midi % 12];
  const e = new Float32Array(12);
  t.notes.forEach((t) => (e[t.midi % 12] += 1));
  const a = dnMatch(e, t.notes[0].midi % 12);
  return a && a.sc > 0.85 ? pcName(a.r) + a.T.sym : "";
}
function dnTabSVG(t, e, a) {
  const n = dnPer(),
    i = 24 + 32 * n + 8;
  let r = `<svg viewBox="0 0 ${i} 128" width="100%" role="img" aria-label="Tab">`;
  for (let t = 0; t < 6; t++) {
    const e = 18 + 16 * t;
    r += `<line x1="18" x2="${i - 4}" y1="${e}" y2="${e}" stroke="var(--muted)" stroke-width="1" opacity=".55"/><text x="4" y="${e + 4}" font-size="11" fill="var(--muted)">${STR[5 - t]}</text>`;
  }
  return (
    t.forEach((t, n) => {
      const i = 24 + 32 * n + 16,
        s = e + n;
      ((r += `<g class="dncol" data-dnc="${s}"><rect x="${i - 16 + 1}" y="10" width="30" height="96" rx="4" class="dncbg"/>`),
        t.notes.forEach((t, e) => {
          if (t.s < 0) return;
          const n = 18 + 16 * (5 - t.s),
            l = "b" === t.tech || "r" === t.tech,
            o = l ? "(" + t.f + ")" : String(t.f),
            d = l ? (o.length > 3 ? 28 : 22) : o.length > 1 ? 20 : 13;
          (t.tech &&
            (r += `<text x="${i - 16}" y="${n - 5}" text-anchor="middle" font-size="11.5" font-weight="700" font-style="italic" fill="var(--seventh)">${t.tech}</text>`),
            t.vib &&
              (r += `<text x="${i}" y="${n - 8}" text-anchor="middle" font-size="13" font-weight="700" fill="var(--seventh)">~</text>`),
            (r += `<g data-dnalt="${a}|${s}|${e}" style="cursor:pointer"><rect x="${i - d / 2}" y="${n - 8}" width="${d}" height="16" rx="3" fill="${dnIsSel(a, s, e) ? "color-mix(in srgb,var(--root) 30%,var(--surface))" : "var(--surface)"}" stroke="${dnIsSel(a, s, e) || t.unsure ? "var(--root)" : "none"}" stroke-width="${dnIsSel(a, s, e) ? 2 : 1}" stroke-dasharray="${dnIsSel(a, s, e) ? "0" : "2 1.5"}"/><text x="${i}" y="${n + 4.5}" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">${o}</text></g>`));
        }),
        (r += `<text x="${i}" y="122" text-anchor="middle" font-size="10.5" fill="var(--muted)">${dnColLab(t)}</text></g>`));
    }),
    r + "</svg>"
  );
}
const DN_LET = [0, 0, 1, 2, 2, 3, 3, 4, 5, 5, 6, 6],
  DN_ACC = ["", "♯", "", "♭", "", "", "♯", "", "♭", "", "♭", ""];
function dnStaffSVG(t) {
  const e = 24 + 32 * dnPer() + 8;
  let a = `<svg viewBox="0 0 ${e} 150" width="100%" role="img" aria-label="Nota">`;
  for (let t = 0; t < 5; t++) {
    const n = 90 - 14 * t;
    a += `<line x1="18" x2="${e - 4}" y1="${n}" y2="${n}" stroke="var(--muted)" stroke-width="1" opacity=".55"/>`;
  }
  return (
    (a +=
      '<text x="2" y="80" font-size="11" fill="var(--muted)" font-weight="700">8vb</text>'),
    t.forEach((t, e) => {
      const n = 24 + 32 * e + 16;
      t.notes.forEach((t) => {
        const e = t.midi + 12,
          i = e % 12,
          r = 7 * (Math.floor(e / 12) - 1 - 4) + DN_LET[i] - 2,
          s = 90 - 7 * r;
        for (let t = -2; t >= r; t -= 2) {
          const e = 90 - 7 * t;
          a += `<line x1="${n - 9}" x2="${n + 9}" y1="${e}" y2="${e}" stroke="var(--muted)"/>`;
        }
        for (let t = 10; t <= r; t += 2) {
          const e = 90 - 7 * t;
          a += `<line x1="${n - 9}" x2="${n + 9}" y1="${e}" y2="${e}" stroke="var(--muted)"/>`;
        }
        ((a += `<ellipse cx="${n}" cy="${s}" rx="5.6" ry="4.3" transform="rotate(-18 ${n} ${s})" fill="var(--ink)"/>`),
          DN_ACC[i] &&
            (a += `<text x="${n - 12}" y="${s + 4}" font-size="12" text-anchor="middle" fill="var(--ink)">${DN_ACC[i]}</text>`));
      });
    }),
    a + "</svg>"
  );
}
function dnRows(t, e) {
  if (!t.length) return "";
  const a = dnPer();
  let n = "";
  for (let i = 0; i < t.length; i += a) {
    const r = t.slice(i, i + a);
    n += `<div class="dnrow">${"tab" !== st.dnView ? dnStaffSVG(r) : ""}${"nota" !== st.dnView ? dnTabSVG(r, i, e) : ""}</div>`;
  }
  return n;
}
function dnTxt(t, e) {
  const a = t.some((t) => t.notes.some((t) => t.tech || t.vib));
  let n =
    e +
    "\nMizrapp ile çıkarıldı · akort: " +
    STR.join(" ") +
    (st.capo ? ` · kapo ${st.capo}` : "") +
    "\n" +
    (a
      ? "h hammer-on · p pull-off · / \\ slide · b bend · r release · ~ vibrato\n"
      : "") +
    "\n";
  for (let e = 0; e < t.length; e += 24) {
    const a = t.slice(e, e + 24),
      i = (t) => (t.tech || "") + Math.max(0, t.f) + (t.vib ? "~" : ""),
      r = a.map((t) => Math.max(...t.notes.map((t) => i(t).length)) + 1);
    for (let t = 5; t >= 0; t--) {
      let e = (STR[t], STR[t].toLowerCase(), STR[t] + "|");
      (a.forEach((a, n) => {
        const s = a.notes.find((e) => e.s === t),
          l = s ? i(s) : "";
        e += "-" + l + "-".repeat(r[n] - l.length);
      }),
        (n += e + "-|\n"));
    }
    n += "\n";
  }
  return n;
}
function dnMid(t) {
  const e = [];
  (t.forEach((t) =>
    t.notes.forEach((a) => {
      const n = Math.round(960 * t.t),
        i = Math.round(960 * (t.t + Math.max(0.08, t.dur || 0.25)));
      e.push([n, 144, a.midi, 90], [i, 128, a.midi, 0]);
    }),
  ),
    e.sort((t, e) => t[0] - e[0] || (128 === t[1] ? -1 : 1)));
  const a = [],
    n = (t) => {
      const e = [127 & t];
      for (; (t >>= 7);) e.unshift((127 & t) | 128);
      a.push(...e);
    };
  (n(0), a.push(255, 81, 3, 7, 161, 32), n(0), a.push(192, 24));
  let i = 0;
  (e.forEach((t) => {
    (n(t[0] - i), (i = t[0]), a.push(t[1], t[2], t[3]));
  }),
    n(0),
    a.push(255, 47, 0));
  const r = [
    77,
    84,
    104,
    100,
    0,
    0,
    0,
    6,
    0,
    0,
    0,
    1,
    1,
    224,
    77,
    84,
    114,
    107,
    (a.length >>> 24) & 255,
    (a.length >>> 16) & 255,
    (a.length >>> 8) & 255,
    255 & a.length,
  ];
  return new Uint8Array([...r, ...a]);
}
async function dnSave(t, e, a) {
  const n = new Blob([t], { type: a });
  try {
    const t = new File([n], e, { type: a });
    if (navigator.canShare && navigator.canShare({ files: [t] }) && dnPhone())
      return void (await navigator.share({ files: [t], title: e }));
  } catch (t) {
    if (t && "AbortError" === t.name) return;
  }
  const i = document.createElement("a");
  ((i.href = URL.createObjectURL(n)),
    (i.download = e),
    document.body.appendChild(i),
    i.click(),
    setTimeout(() => {
      (URL.revokeObjectURL(i.href), i.remove());
    }, 1500));
}
function dnColsOf(t) {
  return "live" === t ? DN.cols : "file" === t ? DN.fcols : DN.mcols;
}
function dnBase() {
  return (
    (DN.fname || DN.mname || "mizrapp")
      .replace(/\.[^.]+$/, "")
      .replace(/[^\wçğıöşüÇĞİÖŞÜ-]+/g, "_")
      .slice(0, 40) || "mizrapp"
  );
}
function dnIsSel(t, e, a) {
  const n = DN.sel;
  return !!n && n.k === t && n.ci === e && n.q === a;
}
function dnSetCols(t, e) {
  "live" === t ? (DN.cols = e) : "file" === t ? (DN.fcols = e) : (DN.mcols = e);
}
function dnSnap(t) {
  const e = DN.hist[t];
  (e.push(JSON.stringify(dnColsOf(t))), e.length > 40 && e.shift());
}
function dnEdHTML(t) {
  const e = dnColsOf(t),
    a = DN.hist[t];
  if (!e.length && !a.length) return "";
  let n = `<div class="dned"><button class="ghost sm" data-dnundo="${t}" ${a.length ? "" : "disabled"}>↶ Geri al</button>`;
  const i = DN.sel;
  if (i && i.k === t && e[i.ci] && e[i.ci].notes[i.q]) {
    const t = e[i.ci].notes[i.q],
      a = e[i.ci].notes.filter((t, e) => e !== i.q).map((t) => t.s),
      r = t.alts.filter(([t]) => !a.includes(t)).length > 1;
    ((n += `<span class="dnedn"><b>${dnName(t.midi)}</b> · ${t.s >= 0 ? `${6 - t.s}. tel, ${0 === t.f ? "açık" : t.f + ". perde"}` : "sapta yok"}</span>`),
      1 === e[i.ci].notes.length &&
        (n += `<div class="dntech"><span class="pick-label" style="margin:0">Teknik:</span><div class="chips">${[
          ["", "Yok"],
          ["h", "h"],
          ["p", "p"],
          ["/", "/"],
          ["\\", "\\"],
          ["b", "b"],
          ["r", "r"],
        ]
          .map(
            ([e, a]) =>
              `<button class="ghost sm" data-dned="tech:${e}" aria-pressed="${(t.tech || "") === e}" ${e && 0 === i.ci ? "disabled" : ""} title="${e ? DN_TECHN[e] : "Teknik yok"}">${a}</button>`,
          )
          .join(
            "",
          )}<button class="ghost sm" data-dned="vib" aria-pressed="${!!t.vib}" title="Vibrato">~ vibrato</button></div></div>`),
      (n += `<div class="chips" style="width:100%"><button class="ghost sm" data-dned="dn" aria-label="Yarım ses pes">− perde</button><button class="ghost sm" data-dned="up" aria-label="Yarım ses tiz">+ perde</button><button class="ghost sm" data-dned="mv" ${r ? "" : "disabled"}>Kalın tele taşı</button><button class="ghost sm" data-dned="ins">Önüne nota ekle</button><button class="ghost sm danger" data-dned="del">Sil</button><button class="ghost sm" data-dned="close">Tamam</button></div>`));
  } else
    e.length &&
      (n +=
        '<span class="fd" style="margin:0">Düzeltmek için bir sayıya dokun.</span>');
  return n + "</div>";
}
function dnEdit(t) {
  const e = DN.sel;
  if (!e) return;
  const a = e.k,
    n = dnColsOf(a),
    i = n[e.ci];
  if (!i) return;
  const r = i.notes[e.q];
  if (r)
    if ("close" !== t)
      if ((dnSnap(a), "vib" !== t)) {
        if (t.startsWith("tech:")) {
          const a = t.slice(5);
          if (a) {
            r.tech = a;
            const t = n[e.ci - 1] && n[e.ci - 1].notes[0];
            t &&
              t.s >= 0 &&
              r.midi - TUNING[t.s] >= 0 &&
              r.midi - TUNING[t.s] <= 22 &&
              ((r.s = t.s), (r.f = r.midi - TUNING[t.s]));
          } else delete r.tech;
          return;
        }
        if ("mv" === t) {
          const t = i.notes.filter((t, a) => a !== e.q).map((t) => t.s),
            n = r.alts
              .filter(([e]) => !t.includes(e))
              .sort((t, e) => e[0] - t[0]);
          if (n.length < 2) return void DN.hist[a].pop();
          const s = n.findIndex(([t]) => t === r.s),
            l = n[(s + 1) % n.length];
          return (
            (r.s = l[0]),
            (r.f = l[1]),
            (r.unsure = !1),
            void pluck(r.midi, 0, 0.3)
          );
        }
        if ("up" === t || "dn" === t) {
          const n = r.midi + ("up" === t ? 1 : -1),
            s = dnCands(n);
          if (!s.length) return void DN.hist[a].pop();
          const l = i.notes.filter((t, a) => a !== e.q).map((t) => t.s),
            o = s.find(([t]) => t === r.s),
            d =
              o && !l.includes(o[0])
                ? o
                : s
                    .filter(([t]) => !l.includes(t))
                    .sort(
                      (t, e) => Math.abs(t[1] - r.f) - Math.abs(e[1] - r.f),
                    )[0];
          return d
            ? ((r.midi = n),
              (r.s = d[0]),
              (r.f = d[1]),
              (r.alts = s),
              (r.unsure = !1),
              void pluck(n, 0, 0.3))
            : void DN.hist[a].pop();
        }
        if ("del" === t)
          return (
            i.notes.splice(e.q, 1),
            i.notes.length ||
              (n.splice(e.ci, 1), DN.ask === i && (DN.ask = null)),
            void (DN.sel = null)
          );
        if ("ins" === t) {
          const t = {
            t: Math.max(0, i.t - 0.01),
            dur: 0.2,
            notes: [{ ...r, alts: r.alts.slice(), unsure: !1 }],
          };
          return (
            n.splice(e.ci, 0, t),
            void (DN.sel = { k: a, ci: e.ci, q: 0 })
          );
        }
      } else r.vib = !r.vib;
    else DN.sel = null;
}
function dnOut(t) {
  const e = dnColsOf(t);
  return e.length
    ? `<div class="dnout${"file" === t ? " dnf" : ""}">${dnRows(e, t)}</div>`
    : `<p class="fd" style="margin:0">${"live" === t ? "Çalmaya başla; notalar burada belirecek." : "Henüz nota yok."}</p>`;
}
function dnPaint(t) {
  const e = document.getElementById("dnOutLive");
  if (e) {
    const a = e.scrollTop;
    ((e.innerHTML = dnOut("live")),
      e.querySelector(".dnout") && (e.scrollTop = t ? a : e.scrollHeight));
  }
  const a = document.getElementById("dnEdLive");
  a && (a.innerHTML = dnEdHTML("live"));
  const n = document.getElementById("dnAskBox");
  n && (n.innerHTML = dnAskHTML());
  const i = document.getElementById("dnTl");
  i && (i.innerHTML = dnTlHTML());
  const r = document.getElementById("dnCnt");
  r && (r.textContent = DN.cols.length);
}
function dnAskHTML() {
  const t = DN.ask;
  if (!t || !st.dnAsk) return "";
  const e = t.notes[0],
    a = e.alts.filter(([t, e]) => dnRegPen(e) < 3);
  return a.length < 2
    ? ((DN.ask = null), "")
    : `<div class="dnask"><b>${dnName(e.midi)} notasını hangi telde çaldın?</b><div class="chips" style="margin-top:6px">${a.map(([t, a]) => `<button data-dnask="${t}" aria-pressed="${e.s === t}">${6 - t}. tel, ${0 === a ? "açık" : a + ". perde"}</button>`).join("")}<button class="ghost sm" data-dnask="x">Boş ver</button></div><p class="fd" style="margin:6px 0 0">Cevabını hatırlarım; bu nota bundan sonra o telde yazılır.</p></div>`;
}
function dnTlHTML() {
  return DN.tl.length
    ? `<div class="hchips">${DN.tl.map((t, e) => `<button class="hch" data-dncs="${e}" aria-pressed="${DN.csel === e}" style="--fc:var(--root)"><small>${t.t.toFixed(1)} sn</small><b>${t.nm}</b></button>`).join('<span class="harr">→</span>')}</div>`
    : '<p class="fd" style="margin:0">Bir akor çal ve birkaç saniye tut.</p>';
}
function dnSettings() {
  let t = `<div class="row" style="margin-top:12px"><span class="pick-label" style="margin:0">Bölgem:</span><div class="chips">${[
    [-1, "Otomatik"],
    [0, "Açık – 4"],
    [3, "3 – 7"],
    [5, "5 – 9"],
    [7, "7 – 11"],
    [9, "9 – 13"],
    [12, "12 – 16"],
  ]
    .map(
      ([t, e]) =>
        `<button data-dnreg="${t}" aria-pressed="${st.dnReg === t}">${e}</button>`,
    )
    .join("")}</div></div>`;
  return (
    (t +=
      '<p class="fd" style="margin:4px 0 0">Aynı nota sapın birkaç yerinde bulunur. Hangi bölgede çaldığını seçersen tab o bölgeye göre yazılır.</p>'),
    (t += `<div class="row"><span class="pick-label" style="margin:0">Görünüm:</span><div class="seg" role="group"><button data-dnview="tab" aria-pressed="${"tab" === st.dnView}">Tab</button><button data-dnview="nota" aria-pressed="${"nota" === st.dnView}">Nota</button><button data-dnview="ikisi" aria-pressed="${"ikisi" === st.dnView}">İkisi</button></div></div>`),
    t
  );
}
function dnExport(t) {
  return dnColsOf(t).length
    ? `<div class="actions"><button class="ghost" data-dnexp="txt|${t}">Metin tab indir</button><button class="ghost" data-dnexp="mid|${t}">MIDI indir</button></div>`
    : "";
}
function dnUI() {
  dnDefaults();
  const t = dnPhone();
  let e =
    '<p class="hint" style="margin:0 0 12px"><span class="beta">Deneme</span> Mizrapp çaldığını dinler ve ne çaldığını yazar. Bu bölüm henüz deneme aşamasında: telefon mikrofonuyla ve hızlı çalarken yanılabilir; yanlış notaları aşağıdan düzeltebilirsin. Hammer-on (h), pull-off (p), slide (/ \\), bend (b), release (r) ve vibrato (~) da tanınmaya çalışılır; emin olmadığın tekniği notaya dokunarak değiştirebilirsin. Ses cihazın içinde işlenir, hiçbir yere gönderilmez.</p>';
  if (
    ((e += `<div class="chips" style="margin-bottom:12px">${[
      ["nota", "Canlı nota ve tab"],
      ["akor", "Canlı akor"],
      ["dosya", "Dosyadan"],
    ]
      .concat(t ? [] : [["midi", "MIDI'den tab"]])
      .map(
        ([t, e]) =>
          `<button data-dnmode="${t}" aria-pressed="${st.dnMode === t}">${e}</button>`,
      )
      .join("")}</div>`),
    ("nota" !== st.dnMode && "akor" !== st.dnMode) ||
      ((e += `<section class="card" style="margin-top:0"><div class="row" style="margin-top:0;justify-content:space-between"><button class="play" data-dnmic="1">${DN.on ? "■ Dinlemeyi durdur" : "● Dinlemeye başla"}</button><div class="dnlvl" aria-hidden="true"><i id="dnLvl"></i></div></div>`),
      DN.err && (e += `<p class="tnote">${DN.err}</p>`),
      (e += `<label class="knob" style="margin-top:10px;max-width:340px"><span>Hassasiyet <output id="dnsensv">${st.dnSens}</output></span><input type="range" min="1" max="10" step="1" value="${st.dnSens}" data-dnsens="1"></label>`),
      (e +=
        '<p class="fd" style="margin:4px 0 0">Ortam gürültüsü nota diye yazılıyorsa hassasiyeti azalt; yumuşak çaldığın notalar kaçıyorsa artır.</p></section>')),
    "nota" === st.dnMode &&
      ((e += `<section class="card"><div class="dnnow"><div><p class="pick-label" style="margin:0">Şu an</p><div class="frbig" id="dnName" style="font-size:40px">–</div><p class="fd" id="dnPos" style="margin:0"></p></div></div><div id="dnNeck">${dnNeck(null)}</div>`),
      (e += dnSettings()),
      (e += `<div class="row"><button class="ghost" data-dnask-tog="1" aria-pressed="${st.dnAsk}">${st.dnAsk ? "Emin olmayınca sor: açık" : "Emin olmayınca sor: kapalı"}</button></div></section>`),
      (e += `<div id="dnAskBox">${dnAskHTML()}</div>`),
      (e += `<section class="card"><div class="row" style="margin-top:0;justify-content:space-between"><h2 class="sub" style="margin:0">Çaldıkların <small class="fd">(<span id="dnCnt">${DN.cols.length}</span> nota)</small></h2><button class="ghost sm" data-dnclr="live">Temizle</button></div>`),
      (e += `<div id="dnOutLive" class="dnscroll">${dnOut("live")}</div><div id="dnEdLive">${dnEdHTML("live")}</div>`),
      (e += `<p class="fd" style="margin:8px 0 0">Yanlış yazılan bir notayı düzeltmek için sayıya dokun: perdesini değiştir, başka tele taşı, sil ya da önüne nota ekle. Yaptığın değişikliği "Geri al" ile geri alabilirsin. Kesik çerçeveli sayılar, notanın başka bir yerde de çalınabileceğini gösterir. Notaların süresi yazılmaz, sadece sırası yazılır. En iyi sonuç için tek tek, temiz çal; akorlar için Canlı akor bölümünü kullan.</p>${dnExport("live")}</section>`)),
    "akor" === st.dnMode)
  ) {
    if (
      ((e += `<section class="card"><p class="pick-label" style="margin:0">Duyduğum akor</p><div class="frbig" id="dnCh" style="font-size:44px">${DN.chord ? DN.chord.nm : "–"}</div><div class="dnlvl wide" aria-hidden="true"><i id="dnConf"></i></div><p class="fd" style="margin:6px 0 0">Çubuk, tahminin ne kadar güçlü olduğunu gösterir. Akoru çalıp birkaç saniye tınlamaya bırak.</p></section>`),
      (e += `<section class="card"><div class="row" style="margin-top:0;justify-content:space-between"><h2 class="sub" style="margin:0">Sırayla çaldıkların</h2><button class="ghost sm" data-dnclr="tl">Temizle</button></div><div id="dnTl">${dnTlHTML()}</div>`),
      DN.csel >= 0 && DN.tl[DN.csel])
    ) {
      const t = DN.tl[DN.csel],
        a = hcc(rootPref(t.r), t.id),
        n = voicings(a)[0];
      n &&
        (e += `<div class="caged" style="max-width:340px;margin-top:10px"><div class="cg"><h3>${t.nm}</h3><p>${a.T.tr}</p>${diagram(a, n, !0)}</div></div>`);
    }
    (DN.tl.length &&
      (e +=
        '<div class="actions"><button class="ghost" data-dnsolve="1">Hangi tonda? (Armoni çözücüye gönder)</button></div>'),
      (e +=
        '<p class="fd" style="margin:8px 0 0">Algılama majör, minör, yedili, sus, azaltılmış ve power akorları tanır. Distorsiyonlu seste ve çok kalabalık akorlarda yanılabilir.</p></section>'));
  }
  return (
    "dosya" === st.dnMode &&
      ((e += `<section class="card" style="margin-top:0"><h2 class="sub" style="margin:0 0 6px">Ses dosyasından tab</h2><p class="fd" style="margin:0 0 10px">Sadece gitarın olduğu bir kayıt seç (MP3, WAV, M4A). Tek tek çalınan melodi ve sololar için tasarlandı; şarkının tamamı ya da akorlu bölümler doğru çıkmaz. ${t ? "Telefonda ilk 1 dakika işlenir." : "İlk 10 dakika işlenir."}</p>`),
      (e +=
        '<label class="play dnfile">Dosya seç<input type="file" accept="audio/*,.mp3,.wav,.m4a,.ogg,.flac" data-dnfile="audio" hidden></label>'),
      DN.prog >= 0 &&
        (e += `<p class="fd" style="margin:10px 0 4px">${DN.fname} inceleniyor…</p><div class="dnlvl wide"><i id="dnProg" style="width:${100 * DN.prog}%"></i></div>`),
      DN.ferr && (e += `<p class="tnote">${DN.ferr}</p>`),
      (e += dnSettings() + "</section>"),
      DN.fcols.length && DN.prog < 0
        ? ((e += `<section class="card"><h2 class="sub" style="margin:0 0 4px">${DN.fname}</h2><p class="fd" style="margin:0 0 8px">${DN.fcols.length} nota · ${DN.fdur.toFixed(1)} sn${DN.ftrim ? " (dosyanın başı)" : ""}</p>`),
          (e +=
            '<div class="actions" style="margin-top:0"><button class="ghost" data-dnfplay="orig">▶ Kaydı çal</button><button class="ghost" data-dnfplay="tab">▶ Tabı çal</button><button class="ghost" data-dnfplay="stop">■ Durdur</button></div>'),
          (e +=
            dnOut("file") +
            dnEdHTML("file") +
            `<p class="fd" style="margin:8px 0 0">Kayıt çalarken o anki nota vurgulanır. Yanlış yazılan bir notayı düzeltmek için sayıya dokun; "Geri al" son değişikliği geri alır.</p>${dnExport("file")}</section>`))
        : !DN.fcols.length &&
          DN.fname &&
          DN.prog < 0 &&
          !DN.ferr &&
          (e +=
            '<p class="tnote">Bu kayıtta nota bulunamadı. Hassasiyeti artırıp dosyayı tekrar seç.</p>')),
    "midi" !== st.dnMode ||
      t ||
      ((e +=
        '<section class="card" style="margin-top:0"><h2 class="sub" style="margin:0 0 6px">MIDI\'den tab</h2><p class="fd" style="margin:0 0 10px">Bir MIDI dosyasını gitar tabına çevirir. Örneğin Reaper\'da gitar kanalını NeuralNote gibi bir eklentiyle MIDI\'ye çevirip <b>.mid</b> olarak dışa aktar, sonra burada aç. Akorlar da tab olarak yazılır; gitarın aralığı dışındaki notalar oktav kaydırılır.</p>'),
      (e +=
        '<label class="play dnfile">MIDI dosyası seç<input type="file" accept=".mid,.midi,audio/midi" data-dnfile="midi" hidden></label>'),
      DN.merr && (e += `<p class="tnote">${DN.merr}</p>`),
      DN.mtracks.length > 1 &&
        (e += `<p class="pick-label" style="margin:12px 0 4px">Kanallar</p><div class="chips">${DN.mtracks.map((t, e) => `<button data-dntr="${e}" aria-pressed="${!!t.use}">${t.name || "Kanal " + (e + 1)} (${t.notes.length})</button>`).join("")}</div>`),
      (e += dnSettings() + "</section>"),
      DN.mcols.length &&
        (e += `<section class="card"><h2 class="sub" style="margin:0 0 4px">${DN.mname}</h2><p class="fd" style="margin:0 0 8px">${DN.mcols.length} sütun</p><div class="actions" style="margin-top:0"><button class="ghost" data-dnmplay="1">▶ Dinle</button></div>${dnOut("midi")}${dnEdHTML("midi")}${dnExport("midi")}</section>`)),
    e
  );
}
function dnRecompute() {
  ((DN.sel = null),
    DN.fcols.length && dnAssign(DN.fcols),
    DN.mcols.length && dnAssign(DN.mcols),
    DN.cols.length && dnAssign(DN.cols));
}
function dnClick(t, e) {
  if (e.dnmode)
    return (
      !DN.on ||
        (("nota" === st.dnMode) == ("nota" === e.dnmode) &&
          ["nota", "akor"].includes(e.dnmode)) ||
        dnStop(),
      dnFileStop(),
      (st.dnMode = e.dnmode),
      !0
    );
  if (e.dnmic) return (DN.on ? (dnStop(), render()) : dnStart(), "stop");
  if (void 0 !== e.dnreg) return ((st.dnReg = +e.dnreg), dnRecompute(), !0);
  if (e.dnview) return ((st.dnView = e.dnview), !0);
  if (e.dnaskTog)
    return ((st.dnAsk = !st.dnAsk), st.dnAsk || (DN.ask = null), !0);
  if (e.dnask) {
    const t = DN.ask;
    if (t && "x" !== e.dnask) {
      const a = t.notes[0],
        n = +e.dnask;
      ((a.s = n),
        (a.f = a.midi - TUNING[n]),
        (a.unsure = !1),
        (DN.pref[a.midi] = n));
    }
    return ((DN.ask = null), dnPaint(), "stop");
  }
  if (e.dnundo) {
    const t = e.dnundo,
      a = DN.hist[t];
    return (
      a.length &&
        (dnSetCols(t, JSON.parse(a.pop())), (DN.sel = null), (DN.ask = null)),
      "live" !== t || (dnPaint(!0), "stop")
    );
  }
  if (e.dned) {
    const t = DN.sel && DN.sel.k;
    if ((dnEdit(e.dned), "live" === t)) {
      dnPaint(!0);
      const t = document.getElementById("dnCnt");
      return (t && (t.textContent = DN.cols.length), "stop");
    }
    return !0;
  }
  if (e.dnclr)
    return (
      "live" === e.dnclr
        ? (DN.cols.length && dnSnap("live"),
          (DN.cols = []),
          (DN.ask = null),
          (DN.cur = null),
          (DN.sel = null))
        : ((DN.tl = []), (DN.csel = -1), (DN.chord = null)),
      !0
    );
  if (void 0 !== e.dncs) {
    DN.csel = DN.csel === +e.dncs ? -1 : +e.dncs;
    const t = DN.tl[DN.csel];
    if (t) {
      const e = voicings(hcc(rootPref(t.r), t.id))[0];
      e && strum(e.frets);
    }
    return !0;
  }
  if (e.dnsolve) {
    const t = [];
    return (
      DN.tl.forEach((e) => {
        const a = ["maj", "m", "7", "m7", "maj7", "dim"].includes(e.id)
            ? e.id
            : "m7b5" === e.id
              ? "dim"
              : "maj",
          n = rootPref(e.r),
          i = t[t.length - 1];
        (i && i.l === n.l && i.a === n.a && i.t === a) ||
          t.push({ l: n.l, a: n.a, t: a });
      }),
      DN.on && dnStop(),
      (st.hsol = t.slice(-12)),
      (st.hstep = "solve"),
      goTab("armoni", !0),
      "stop"
    );
  }
  if (e.dnalt) {
    const [t, a, n] = e.dnalt.split("|"),
      i = dnColsOf(t)[+a];
    if (!i) return "stop";
    const r = i.notes[+n];
    return (
      (DN.sel = dnIsSel(t, +a, +n) ? null : { k: t, ci: +a, q: +n }),
      DN.sel && pluck(r.midi, 0, 0.3),
      "live" !== t || (dnPaint(!0), "stop")
    );
  }
  if (e.dnexp) {
    const [t, a] = e.dnexp.split("|"),
      n = dnColsOf(a),
      i = "live" === a ? "mizrapp-dinle" : dnBase();
    return (
      "txt" === t
        ? dnSave(dnTxt(n, i), i + "-tab.txt", "text/plain;charset=utf-8")
        : dnSave(dnMid(n), i + ".mid", "audio/midi"),
      "stop"
    );
  }
  if (e.dnfplay)
    return (
      "stop" === e.dnfplay ? dnFileStop() : dnFilePlay(e.dnfplay),
      "stop"
    );
  if (void 0 !== e.dntr) {
    ((DN.hist.midi = []), (DN.sel = null));
    const t = DN.mtracks[+e.dntr];
    return (
      (t.use = !t.use),
      DN.mtracks.some((t) => t.use) || (t.use = !0),
      dnMidiBuild(),
      !0
    );
  }
  if (e.dnmplay) {
    dnFileStop();
    const t = DN.mcols[0] ? DN.mcols[0].t : 0;
    return (
      (DN.fsyn = DN.mcols
        .slice(0, 400)
        .map((e) =>
          setTimeout(
            () => e.notes.forEach((t) => pluck(t.midi, 0, 0.25)),
            1e3 * (e.t - t) + 50,
          ),
        )),
      "stop"
    );
  }
  return !1;
}
function dnInput(t) {
  if (t.dataset && t.dataset.dnsens) {
    st.dnSens = +t.value;
    const e = document.getElementById("dnsensv");
    return (e && (e.textContent = t.value), !0);
  }
  return !1;
}
((DN.sel = null),
  (DN.hist = { live: [], file: [], midi: [] }),
  document.addEventListener("change", (t) => {
    const e = t.target;
    if (!(e.dataset && e.dataset.dnfile && e.files && e.files[0])) return;
    const a = e.files[0];
    ("midi" === e.dataset.dnfile ? dnMidiLoad(a) : dnFileLoad(a),
      (e.value = ""));
  }));
const BT_PAUSE =
    '<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="5" y="4" width="3.6" height="12" rx="1" fill="currentColor"/><rect x="11.4" y="4" width="3.6" height="12" rx="1" fill="currentColor"/></svg>',
  BT = {
    el: null,
    src: null,
    gain: null,
    an: null,
    fbuf: null,
    url: null,
    name: "",
    dur: 0,
    peaks: null,
    a: 0,
    b: 0,
    loop: !1,
    rate: 1,
    vol: 1,
    timer: 0,
    raf: 0,
    err: "",
    loading: !1,
    chord: !1,
    cand: null,
    candN: 0,
    chroma: new Float32Array(12),
    cur: null,
    tl: [],
    cl: 0,
  };
function btFmt(t) {
  isFinite(t) || (t = 0);
  const e = Math.floor(t / 60),
    a = t - 60 * e;
  return e + ":" + (a < 10 ? "0" : "") + a.toFixed(1);
}
function btEnsure() {
  if (BT.el) return;
  const t = ac(),
    e = new Audio();
  ((e.preload = "auto"),
    (e.preservesPitch = !0),
    (e.mozPreservesPitch = !0),
    (e.webkitPreservesPitch = !0),
    (BT.el = e),
    (BT.src = t.createMediaElementSource(e)),
    (BT.gain = t.createGain()),
    BT.src.connect(BT.gain).connect(t.destination),
    (BT.an = t.createAnalyser()),
    (BT.an.fftSize = 8192),
    (BT.an.smoothingTimeConstant = 0.6),
    BT.src.connect(BT.an),
    (BT.fbuf = new Float32Array(BT.an.frequencyBinCount)),
    e.addEventListener("ended", () => {
      (btStopTimer(), btPaintCtl());
    }),
    e.addEventListener("error", () => {
      BT.name &&
        ((BT.err =
          "Bu dosya bu cihazda çalınamadı. MP3, M4A ya da WAV biçiminde bir ses dosyası dene."),
        (BT.loading = !1),
        render());
    }),
    e.addEventListener("loadedmetadata", () => {
      ((BT.dur = e.duration || BT.dur), btPaintCtl(), btDraw());
    }));
}
async function btLoad(t) {
  (btEnsure(),
    (BT.err = ""),
    (BT.loading = !0),
    (BT.name = t.name),
    (BT.peaks = null),
    (BT.a = BT.b = 0),
    (BT.loop = !1),
    (BT.tl = []),
    (BT.cur = null),
    render());
  try {
    if (
      (BT.el.pause(),
      BT.url && URL.revokeObjectURL(BT.url),
      (BT.url = URL.createObjectURL(t)),
      (BT.el.src = BT.url),
      (BT.el.playbackRate = BT.rate),
      (BT.gain.gain.value = BT.vol),
      t.size < 6e7)
    ) {
      const e = await t.arrayBuffer(),
        a = ac(),
        n = await new Promise((t, n) => {
          const i = a.decodeAudioData(e, t, n);
          i && i.then && i.then(t, n);
        });
      BT.dur = n.duration;
      const i = 900,
        r = n.getChannelData(0),
        s = n.numberOfChannels > 1 ? n.getChannelData(1) : null,
        l = Math.max(1, Math.floor(r.length / i)),
        o = new Float32Array(i);
      for (let t = 0; t < i; t++) {
        let e = 0;
        const a = t * l,
          n = Math.min(r.length, a + l);
        for (let t = a; t < n; t += 4) {
          const a = Math.abs(r[t]) + (s ? Math.abs(s[t]) : 0);
          a > e && (e = a);
        }
        o[t] = e;
      }
      let d = 0;
      if (
        (o.forEach((t) => {
          t > d && (d = t);
        }),
        d)
      )
        for (let t = 0; t < i; t++) o[t] /= d;
      BT.peaks = o;
    }
  } catch (t) {
    BT.el.src ||
      (BT.err =
        "Bu dosya açılamadı. MP3, M4A, WAV ya da OGG biçiminde bir ses dosyası dene.");
  }
  ((BT.loading = !1), render());
}
function btPlaying() {
  return BT.el && !BT.el.paused && !BT.el.ended;
}
function btPlay() {
  if (!BT.el || !BT.el.src) return;
  (ac(),
    BT.loop &&
      BT.b > BT.a &&
      (BT.el.currentTime < BT.a || BT.el.currentTime >= BT.b) &&
      (BT.el.currentTime = BT.a));
  const t = BT.el.play();
  (t && t.catch && t.catch(() => {}), btStartTimer());
}
function btPause() {
  (BT.el && BT.el.pause(), btStopTimer());
}
function btStartTimer() {
  (clearInterval(BT.timer),
    (BT.timer = setInterval(() => {
      const t = BT.el;
      t &&
        (BT.loop &&
          BT.b - BT.a > 0.05 &&
          t.currentTime >= BT.b - 0.012 &&
          (t.currentTime = BT.a),
        BT.chord && btChordFrame());
    }, 20)),
    BT.raf || btAnim());
}
function btStopTimer() {
  (clearInterval(BT.timer), (BT.timer = 0));
}
function btAnim() {
  ((BT.raf = 0),
    document.getElementById("btWave") &&
      (btDraw(),
      btPaintTime(),
      btPlaying() && (BT.raf = requestAnimationFrame(btAnim))));
}
function btDraw() {
  const t = document.getElementById("btWave");
  if (!t) return;
  const e = window.devicePixelRatio || 1,
    a = t.clientWidth,
    n = t.clientHeight;
  if (!a) return;
  t.width !== Math.round(a * e) &&
    ((t.width = Math.round(a * e)), (t.height = Math.round(n * e)));
  const i = t.getContext("2d");
  (i.setTransform(e, 0, 0, e, 0, 0), i.clearRect(0, 0, a, n));
  const r = getComputedStyle(document.documentElement),
    s = (t) => r.getPropertyValue(t).trim() || "#888",
    l = BT.dur || 1,
    o = (t) => (t / l) * a;
  BT.b > BT.a &&
    ((i.fillStyle = s("--root")),
    (i.globalAlpha = 0.18),
    i.fillRect(o(BT.a), 0, o(BT.b) - o(BT.a), n),
    (i.globalAlpha = 1),
    (i.fillStyle = s("--root")),
    i.fillRect(o(BT.a) - 1, 0, 2, n),
    i.fillRect(o(BT.b) - 1, 0, 2, n),
    (i.font = "bold 11px system-ui,sans-serif"),
    i.fillText("A", o(BT.a) + 4, 12),
    i.fillText("B", o(BT.b) - 12, 12));
  const d = BT.el ? BT.el.currentTime : 0;
  if (BT.peaks) {
    const t = BT.peaks.length,
      e = a / t;
    for (let a = 0; a < t; a++) {
      const t = Math.max(1, BT.peaks[a] * (0.86 * n)),
        r = a * e;
      ((i.fillStyle = r <= o(d) ? s("--third") : s("--muted")),
        (i.globalAlpha = r <= o(d) ? 0.95 : 0.5),
        i.fillRect(r, (n - t) / 2, Math.max(1, e - 0.4), t));
    }
    i.globalAlpha = 1;
  } else
    ((i.fillStyle = s("--line")),
      i.fillRect(0, n / 2 - 2, a, 4),
      (i.fillStyle = s("--third")),
      i.fillRect(0, n / 2 - 2, o(d), 4));
  ((i.fillStyle = s("--ink")), i.fillRect(o(d) - 1, 0, 2, n));
}
function btPaintTime() {
  const t = document.getElementById("btTime");
  t &&
    BT.el &&
    (t.textContent = btFmt(BT.el.currentTime) + " / " + btFmt(BT.dur));
}
function btPaintCtl() {
  const t = document.querySelector('[data-bt="play"]');
  (t && (t.innerHTML = btPlaying() ? BT_PAUSE + "Duraklat" : PLAY_ICON + "Çal"),
    btPaintTime());
}
function btChordFrame() {
  const t = performance.now();
  if (t - BT.cl < 120 || !btPlaying()) return;
  BT.cl = t;
  const e = chromaFrom(BT.an, BT.fbuf);
  if (!e) return void (BT.candN = 0);
  let a = 0;
  for (let t = 0; t < 12; t++) a += e.ch[t] * e.ch[t];
  a = Math.sqrt(a) || 1;
  for (let t = 0; t < 12; t++)
    BT.chroma[t] = 0.6 * BT.chroma[t] + (e.ch[t] / a) * 0.4;
  const n = dnMatch(BT.chroma, e.bass);
  if (
    (BT.cand && n && BT.cand.r === n.r && BT.cand.id === n.id
      ? BT.candN++
      : ((BT.cand = n), (BT.candN = 1)),
    n && BT.candN >= 4 && n.sc > 0.72)
  ) {
    const t = pcName(n.r) + n.T.sym;
    if (!BT.cur || BT.cur.nm !== t) {
      ((BT.cur = { nm: t, r: n.r, id: n.id }),
        BT.tl.push(t),
        BT.tl.length > 8 && BT.tl.shift());
      const e = document.getElementById("btCh");
      e && (e.textContent = t);
      const a = document.getElementById("btTl");
      a && (a.textContent = BT.tl.join("  →  "));
    }
  }
}
function btUI() {
  let t =
    '<p class="hint" style="margin:0 0 12px">Kendi ses dosyanı (MP3, M4A, WAV) aç ve üstüne çal. Bir bölümü döngüye al, perdeyi bozmadan yavaşlat. Dosya yalnızca bu cihazda çalınır; hiçbir yere kaydedilmez ya da gönderilmez.</p>';
  return (
    (t += `<section class="card" style="margin-top:0"><div class="row" style="margin:0;justify-content:space-between"><h2 class="sub" style="margin:0;word-break:break-word">${BT.name ? BT.name.replace(/</g, "&lt;") : "Backing track"}</h2><label class="${BT.name ? "ghost" : "play"} dnfile">${BT.name ? "Başka dosya" : "Dosya seç"}<input type="file" accept="audio/*,.mp3,.m4a,.wav,.ogg,.aac,.flac" data-btfile="1" hidden></label></div>`),
    BT.err && (t += `<p class="tnote" style="margin-top:8px">${BT.err}</p>`),
    BT.loading &&
      (t += '<p class="fd" style="margin:10px 0 0">Dosya açılıyor…</p>'),
    !BT.name ||
      BT.loading ||
      BT.err ||
      ((t +=
        '<canvas id="btWave" class="btwave" aria-label="Ses dalgası: dokununca o noktaya gider, sürükleyince döngü bölgesi seçer"></canvas>'),
      (t += `<div class="tmeta" style="justify-content:space-between;margin:2px 0 0"><span id="btTime">${btFmt(BT.el ? BT.el.currentTime : 0)} / ${btFmt(BT.dur)}</span><span>${BT.b > BT.a ? `Döngü: ${btFmt(BT.a)} – ${btFmt(BT.b)}` : "Döngü bölgesi yok"}</span></div>`),
      (t += `<div class="actions" style="margin-top:10px"><button class="ghost" data-bt="start" aria-label="Başa sar">⏮</button><button class="ghost" data-bt="back" aria-label="5 saniye geri">−5 sn</button><button class="play" data-bt="play">${btPlaying() ? BT_PAUSE + "Duraklat" : PLAY_ICON + "Çal"}</button><button class="ghost" data-bt="fwd" aria-label="5 saniye ileri">+5 sn</button></div>`),
      (t += `<div class="row" style="margin:12px 0 0"><button class="ghost" data-bt="a">A noktası: burası</button><button class="ghost" data-bt="b">B noktası: burası</button><button class="ghost" data-bt="loop" aria-pressed="${BT.loop}" ${BT.b > BT.a ? "" : "disabled"}>${BT.loop ? "Döngü: açık" : "Döngü: kapalı"}</button>${BT.b > BT.a ? '<button class="ghost sm" data-bt="clr">Bölgeyi sil</button>' : ""}</div>`),
      (t +=
        '<p class="fd" style="margin:6px 0 0">Dalgaya dokununca parça o noktaya gider. Parmağını dalga üzerinde sürükleyerek döngü bölgesini seçebilir ya da çalarken A ve B düğmelerine basabilirsin.</p>'),
      (t += `<div class="knobs" style="margin-top:12px"><label class="knob"><span>Hız <output id="btratev">%${Math.round(100 * BT.rate)}</output></span><input type="range" min="50" max="120" step="5" value="${Math.round(100 * BT.rate)}" data-btrate="1"></label><label class="knob"><span>Ses <output id="btvolv">%${Math.round(100 * BT.vol)}</output></span><input type="range" min="0" max="150" step="5" value="${Math.round(100 * BT.vol)}" data-btvol="1"></label></div>`),
      (t +=
        '<p class="fd" style="margin:6px 0 0">Hız değişince ses incelip kalınlaşmaz. Zor bir bölümü %70 ile çalış, oturunca hızlandır.</p>')),
    (t += "</section>"),
    !BT.name ||
      BT.loading ||
      BT.err ||
      ((t += `<section class="card"><div class="row" style="margin:0;justify-content:space-between"><h2 class="sub" style="margin:0">Akorları göster</h2><button class="tsw" data-bt="chord" aria-pressed="${BT.chord}"><span>${BT.chord ? "Açık" : "Kapalı"}</span><i></i></button></div>`),
      BT.chord &&
        (t += `<div class="frbig" id="btCh" style="font-size:44px;margin-top:6px">${BT.cur ? BT.cur.nm : "–"}</div><p class="fd" id="btTl" style="margin:4px 0 0;min-height:1.4em">${BT.tl.join("  →  ")}</p>`),
      (t +=
        '<p class="fd" style="margin:6px 0 0">Parça çalarken o anki akoru tahmin eder. Davul, vokal ve bas karıştığı için tam bir miksajda yanılabilir; sadece gitar ya da sade bir altyapıda daha iyi çalışır.</p></section>')),
    (t +=
      '<p class="hint">İpucu: Backing track çalarken başka bölümlere geçebilirsin; örneğin Gamlar\'a geçip parçanın tonundaki gamı açarak solo çalış. Metronom ve looper de birlikte kullanılabilir.</p>'),
    t
  );
}
function btClick(t, e) {
  const a = BT.el;
  if (!e.bt || !a) return !1;
  const n = e.bt;
  return "play" === n
    ? (btPlaying() ? btPause() : btPlay(),
      btPaintCtl(),
      btPlaying() && btAnim(),
      "stop")
    : "start" === n
      ? ((a.currentTime = BT.loop && BT.b > BT.a ? BT.a : 0),
        btDraw(),
        btPaintTime(),
        "stop")
      : "back" === n || "fwd" === n
        ? ((a.currentTime = Math.max(
            0,
            Math.min(BT.dur - 0.05, a.currentTime + ("fwd" === n ? 5 : -5)),
          )),
          btDraw(),
          btPaintTime(),
          "stop")
        : "a" === n
          ? ((BT.a = a.currentTime),
            BT.b <= BT.a && (BT.b = Math.min(BT.dur, BT.a + 4)),
            (BT.loop = !0),
            !0)
          : "b" === n
            ? ((BT.b = a.currentTime),
              BT.b <= BT.a && (BT.a = Math.max(0, BT.b - 4)),
              (BT.loop = !0),
              !0)
            : "loop" === n
              ? ((BT.loop = !BT.loop), !0)
              : "clr" === n
                ? ((BT.a = BT.b = 0), (BT.loop = !1), !0)
                : "chord" === n &&
                  ((BT.chord = !BT.chord),
                  (BT.tl = []),
                  (BT.cur = null),
                  BT.chroma.fill(0),
                  !0);
}
function btInput(t) {
  const e = t.dataset || {};
  if (e.btrate) {
    ((BT.rate = +t.value / 100), BT.el && (BT.el.playbackRate = BT.rate));
    const e = document.getElementById("btratev");
    return (e && (e.textContent = "%" + t.value), !0);
  }
  if (e.btvol) {
    ((BT.vol = +t.value / 100), BT.gain && (BT.gain.gain.value = BT.vol));
    const e = document.getElementById("btvolv");
    return (e && (e.textContent = "%" + t.value), !0);
  }
  return !1;
}
function applyLefty() {
  document.documentElement.classList.toggle("lefty", !!st.lefty);
}
!(function () {
  let t = null;
  const e = (t, e) => {
    const a = e.getBoundingClientRect();
    return (
      Math.max(0, Math.min(1, (t.clientX - a.left) / a.width)) * (BT.dur || 0)
    );
  };
  (document.addEventListener("pointerdown", (a) => {
    const n = a.target.closest && a.target.closest("#btWave");
    if (n && BT.dur) {
      t = { x: a.clientX, t: e(a, n), drag: !1 };
      try {
        n.setPointerCapture(a.pointerId);
      } catch (t) {}
    }
  }),
    document.addEventListener("pointermove", (a) => {
      if (!t) return;
      const n = document.getElementById("btWave");
      if (n && Math.abs(a.clientX - t.x) > 8) {
        t.drag = !0;
        const i = e(a, n);
        ((BT.a = Math.min(t.t, i)), (BT.b = Math.max(t.t, i)), btDraw());
      }
    }),
    document.addEventListener("pointerup", (a) => {
      if (!t) return;
      const n = document.getElementById("btWave"),
        i = t;
      ((t = null),
        n &&
          (i.drag
            ? (BT.b - BT.a < 0.25
                ? ((BT.a = BT.b = 0), (BT.loop = !1))
                : ((BT.loop = !0), BT.el && (BT.el.currentTime = BT.a)),
              render())
            : (BT.el && (BT.el.currentTime = e(a, n)),
              btDraw(),
              btPaintTime())));
    }),
    document.addEventListener("change", (t) => {
      const e = t.target;
      e.dataset &&
        e.dataset.btfile &&
        e.files &&
        e.files[0] &&
        (btLoad(e.files[0]), (e.value = ""));
    }),
    window.addEventListener("resize", () => btDraw()));
})();
const WK = { lock: null, busy: !1, vid: null, mode: "", fail: 0 },
  NS_WEBM =
    "data:video/webm;base64,GkXfowEAAAAAAAAfQoaBAUL3gQFC8oEEQvOBCEKChHdlYm1Ch4EEQoWBAhhTgGcBAAAAAAAVkhFNm3RALE27i1OrhBVJqWZTrIHfTbuMU6uEFlSua1OsggEwTbuMU6uEHFO7a1OsghV17AEAAAAAAACkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAVSalmAQAAAAAAAEUq17GDD0JATYCNTGF2ZjU1LjMzLjEwMFdBjUxhdmY1NS4zMy4xMDBzpJBlrrXf3DCDVB8KcgbMpcr+RImIQJBgAAAAAAAWVK5rAQAAAAAAD++uAQAAAAAAADLXgQFzxYEBnIEAIrWcg3VuZIaFVl9WUDiDgQEj44OEAmJaAOABAAAAAAAABrCBsLqBkK4BAAAAAAAPq9eBAnPFgQKcgQAitZyDdW5khohBX1ZPUkJJU4OBAuEBAAAAAAAAEZ+BArWIQOdwAAAAAABiZIEgY6JPbwIeVgF2b3JiaXMAAAAAAoC7AAAAAAAAgLUBAAAAAAC4AQN2b3JiaXMtAAAAWGlwaC5PcmcgbGliVm9yYmlzIEkgMjAxMDExMDEgKFNjaGF1ZmVudWdnZXQpAQAAABUAAABlbmNvZGVyPUxhdmM1NS41Mi4xMDIBBXZvcmJpcyVCQ1YBAEAAACRzGCpGpXMWhBAaQlAZ4xxCzmvsGUJMEYIcMkxbyyVzkCGkoEKIWyiB0JBVAABAAACHQXgUhIpBCCGEJT1YkoMnPQghhIg5eBSEaUEIIYQQQgghhBBCCCGERTlokoMnQQgdhOMwOAyD5Tj4HIRFOVgQgydB6CCED0K4moOsOQghhCQ1SFCDBjnoHITCLCiKgsQwuBaEBDUojILkMMjUgwtCiJqDSTX4GoRnQXgWhGlBCCGEJEFIkIMGQcgYhEZBWJKDBjm4FITLQagahCo5CB+EIDRkFQCQAACgoiiKoigKEBqyCgDIAAAQQFEUx3EcyZEcybEcCwgNWQUAAAEACAAAoEiKpEiO5EiSJFmSJVmSJVmS5omqLMuyLMuyLMsyEBqyCgBIAABQUQxFcRQHCA1ZBQBkAAAIoDiKpViKpWiK54iOCISGrAIAgAAABAAAEDRDUzxHlETPVFXXtm3btm3btm3btm3btm1blmUZCA1ZBQBAAAAQ0mlmqQaIMAMZBkJDVgEACAAAgBGKMMSA0JBVAABAAACAGEoOogmtOd+c46BZDppKsTkdnEi1eZKbirk555xzzsnmnDHOOeecopxZDJoJrTnnnMSgWQqaCa0555wnsXnQmiqtOeeccc7pYJwRxjnnnCateZCajbU555wFrWmOmkuxOeecSLl5UptLtTnnnHPOOeecc84555zqxekcnBPOOeecqL25lpvQxTnnnE/G6d6cEM4555xzzjnnnHPOOeecIDRkFQAABABAEIaNYdwpCNLnaCBGEWIaMulB9+gwCRqDnELq0ehopJQ6CCWVcVJKJwgNWQUAAAIAQAghhRRSSCGFFFJIIYUUYoghhhhyyimnoIJKKqmooowyyyyzzDLLLLPMOuyssw47DDHEEEMrrcRSU2011lhr7jnnmoO0VlprrbVSSimllFIKQkNWAQAgAAAEQgYZZJBRSCGFFGKIKaeccgoqqIDQkFUAACAAgAAAAABP8hzRER3RER3RER3RER3R8RzPESVREiVREi3TMjXTU0VVdWXXlnVZt31b2IVd933d933d+HVhWJZlWZZlWZZlWZZlWZZlWZYgNGQVAAACAAAghBBCSCGFFFJIKcYYc8w56CSUEAgNWQUAAAIACAAAAHAUR3EcyZEcSbIkS9IkzdIsT/M0TxM9URRF0zRV0RVdUTdtUTZl0zVdUzZdVVZtV5ZtW7Z125dl2/d93/d93/d93/d93/d9XQdCQ1YBABIAADqSIymSIimS4ziOJElAaMgqAEAGAEAAAIriKI7jOJIkSZIlaZJneZaomZrpmZ4qqkBoyCoAABAAQAAAAAAAAIqmeIqpeIqoeI7oiJJomZaoqZoryqbsuq7ruq7ruq7ruq7ruq7ruq7ruq7ruq7ruq7ruq7ruq7ruq4LhIasAgAkAAB0JEdyJEdSJEVSJEdygNCQVQCADACAAAAcwzEkRXIsy9I0T/M0TxM90RM901NFV3SB0JBVAAAgAIAAAAAAAAAMybAUy9EcTRIl1VItVVMt1VJF1VNVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVN0zRNEwgNWQkAkAEAkBBTLS3GmgmLJGLSaqugYwxS7KWxSCpntbfKMYUYtV4ah5RREHupJGOKQcwtpNApJq3WVEKFFKSYYyoVUg5SIDRkhQAQmgHgcBxAsixAsiwAAAAAAAAAkDQN0DwPsDQPAAAAAAAAACRNAyxPAzTPAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABA0jRA8zxA8zwAAAAAAAAA0DwP8DwR8EQRAAAAAAAAACzPAzTRAzxRBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABA0jRA8zxA8zwAAAAAAAAAsDwP8EQR0DwRAAAAAAAAACzPAzxRBDzRAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAEOAAABBgIRQasiIAiBMAcEgSJAmSBM0DSJYFTYOmwTQBkmVB06BpME0AAAAAAAAAAAAAJE2DpkHTIIoASdOgadA0iCIAAAAAAAAAAAAAkqZB06BpEEWApGnQNGgaRBEAAAAAAAAAAAAAzzQhihBFmCbAM02IIkQRpgkAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAGHAAAAgwoQwUGrIiAIgTAHA4imUBAIDjOJYFAACO41gWAABYliWKAABgWZooAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAYcAAACDChDBQashIAiAIAcCiKZQHHsSzgOJYFJMmyAJYF0DyApgFEEQAIAAAocAAACLBBU2JxgEJDVgIAUQAABsWxLE0TRZKkaZoniiRJ0zxPFGma53meacLzPM80IYqiaJoQRVE0TZimaaoqME1VFQAAUOAAABBgg6bE4gCFhqwEAEICAByKYlma5nmeJ4qmqZokSdM8TxRF0TRNU1VJkqZ5niiKommapqqyLE3zPFEURdNUVVWFpnmeKIqiaaqq6sLzPE8URdE0VdV14XmeJ4qiaJqq6roQRVE0TdNUTVV1XSCKpmmaqqqqrgtETxRNU1Vd13WB54miaaqqq7ouEE3TVFVVdV1ZBpimaaqq68oyQFVV1XVdV5YBqqqqruu6sgxQVdd1XVmWZQCu67qyLMsCAAAOHAAAAoygk4wqi7DRhAsPQKEhKwKAKAAAwBimFFPKMCYhpBAaxiSEFEImJaXSUqogpFJSKRWEVEoqJaOUUmopVRBSKamUCkIqJZVSAADYgQMA2IGFUGjISgAgDwCAMEYpxhhzTiKkFGPOOScRUoox55yTSjHmnHPOSSkZc8w556SUzjnnnHNSSuacc845KaVzzjnnnJRSSuecc05KKSWEzkEnpZTSOeecEwAAVOAAABBgo8jmBCNBhYasBABSAQAMjmNZmuZ5omialiRpmud5niiapiZJmuZ5nieKqsnzPE8URdE0VZXneZ4oiqJpqirXFUXTNE1VVV2yLIqmaZqq6rowTdNUVdd1XZimaaqq67oubFtVVdV1ZRm2raqq6rqyDFzXdWXZloEsu67s2rIAAPAEBwCgAhtWRzgpGgssNGQlAJABAEAYg5BCCCFlEEIKIYSUUggJAAAYcAAACDChDBQashIASAUAAIyx1lprrbXWQGettdZaa62AzFprrbXWWmuttdZaa6211lJrrbXWWmuttdZaa6211lprrbXWWmuttdZaa6211lprrbXWWmuttdZaa6211lprrbXWWmstpZRSSimllFJKKaWUUkoppZRSSgUA+lU4APg/2LA6wknRWGChISsBgHAAAMAYpRhzDEIppVQIMeacdFRai7FCiDHnJKTUWmzFc85BKCGV1mIsnnMOQikpxVZjUSmEUlJKLbZYi0qho5JSSq3VWIwxqaTWWoutxmKMSSm01FqLMRYjbE2ptdhqq7EYY2sqLbQYY4zFCF9kbC2m2moNxggjWywt1VprMMYY3VuLpbaaizE++NpSLDHWXAAAd4MDAESCjTOsJJ0VjgYXGrISAAgJACAQUooxxhhzzjnnpFKMOeaccw5CCKFUijHGnHMOQgghlIwx5pxzEEIIIYRSSsaccxBCCCGEkFLqnHMQQgghhBBKKZ1zDkIIIYQQQimlgxBCCCGEEEoopaQUQgghhBBCCKmklEIIIYRSQighlZRSCCGEEEIpJaSUUgohhFJCCKGElFJKKYUQQgillJJSSimlEkoJJYQSUikppRRKCCGUUkpKKaVUSgmhhBJKKSWllFJKIYQQSikFAAAcOAAABBhBJxlVFmGjCRcegEJDVgIAZAAAkKKUUiktRYIipRikGEtGFXNQWoqocgxSzalSziDmJJaIMYSUk1Qy5hRCDELqHHVMKQYtlRhCxhik2HJLoXMOAAAAQQCAgJAAAAMEBTMAwOAA4XMQdAIERxsAgCBEZohEw0JweFAJEBFTAUBigkIuAFRYXKRdXECXAS7o4q4DIQQhCEEsDqCABByccMMTb3jCDU7QKSp1IAAAAAAADADwAACQXAAREdHMYWRobHB0eHyAhIiMkAgAAAAAABcAfAAAJCVAREQ0cxgZGhscHR4fICEiIyQBAIAAAgAAAAAggAAEBAQAAAAAAAIAAAAEBB9DtnUBAAAAAAAEPueBAKOFggAAgACjzoEAA4BwBwCdASqwAJAAAEcIhYWIhYSIAgIABhwJ7kPfbJyHvtk5D32ych77ZOQ99snIe+2TkPfbJyHvtk5D32ych77ZOQ99YAD+/6tQgKOFggADgAqjhYIAD4AOo4WCACSADqOZgQArADECAAEQEAAYABhYL/QACIBDmAYAAKOFggA6gA6jhYIAT4AOo5mBAFMAMQIAARAQABgAGFgv9AAIgEOYBgAAo4WCAGSADqOFggB6gA6jmYEAewAxAgABEBAAGAAYWC/0AAiAQ5gGAACjhYIAj4AOo5mBAKMAMQIAARAQABgAGFgv9AAIgEOYBgAAo4WCAKSADqOFggC6gA6jmYEAywAxAgABEBAAGAAYWC/0AAiAQ5gGAACjhYIAz4AOo4WCAOSADqOZgQDzADECAAEQEAAYABhYL/QACIBDmAYAAKOFggD6gA6jhYIBD4AOo5iBARsAEQIAARAQFGAAYWC/0AAiAQ5gGACjhYIBJIAOo4WCATqADqOZgQFDADECAAEQEAAYABhYL/QACIBDmAYAAKOFggFPgA6jhYIBZIAOo5mBAWsAMQIAARAQABgAGFgv9AAIgEOYBgAAo4WCAXqADqOFggGPgA6jmYEBkwAxAgABEBAAGAAYWC/0AAiAQ5gGAACjhYIBpIAOo4WCAbqADqOZgQG7ADECAAEQEAAYABhYL/QACIBDmAYAAKOFggHPgA6jmYEB4wAxAgABEBAAGAAYWC/0AAiAQ5gGAACjhYIB5IAOo4WCAfqADqOZgQILADECAAEQEAAYABhYL/QACIBDmAYAAKOFggIPgA6jhYICJIAOo5mBAjMAMQIAARAQABgAGFgv9AAIgEOYBgAAo4WCAjqADqOFggJPgA6jmYECWwAxAgABEBAAGAAYWC/0AAiAQ5gGAACjhYICZIAOo4WCAnqADqOZgQKDADECAAEQEAAYABhYL/QACIBDmAYAAKOFggKPgA6jhYICpIAOo5mBAqsAMQIAARAQABgAGFgv9AAIgEOYBgAAo4WCArqADqOFggLPgA6jmIEC0wARAgABEBAUYABhYL/QACIBDmAYAKOFggLkgA6jhYIC+oAOo5mBAvsAMQIAARAQABgAGFgv9AAIgEOYBgAAo4WCAw+ADqOZgQMjADECAAEQEAAYABhYL/QACIBDmAYAAKOFggMkgA6jhYIDOoAOo5mBA0sAMQIAARAQABgAGFgv9AAIgEOYBgAAo4WCA0+ADqOFggNkgA6jmYEDcwAxAgABEBAAGAAYWC/0AAiAQ5gGAACjhYIDeoAOo4WCA4+ADqOZgQObADECAAEQEAAYABhYL/QACIBDmAYAAKOFggOkgA6jhYIDuoAOo5mBA8MAMQIAARAQABgAGFgv9AAIgEOYBgAAo4WCA8+ADqOFggPkgA6jhYID+oAOo4WCBA+ADhxTu2sBAAAAAAAAEbuPs4EDt4r3gQHxghEr8IEK",
  NS_MP4 =
    "data:video/mp4;base64,AAAAHGZ0eXBNNFYgAAACAGlzb21pc28yYXZjMQAAAAhmcmVlAAAGF21kYXTeBAAAbGliZmFhYyAxLjI4AABCAJMgBDIARwAAArEGBf//rdxF6b3m2Ui3lizYINkj7u94MjY0IC0gY29yZSAxNDIgcjIgOTU2YzhkOCAtIEguMjY0L01QRUctNCBBVkMgY29kZWMgLSBDb3B5bGVmdCAyMDAzLTIwMTQgLSBodHRwOi8vd3d3LnZpZGVvbGFuLm9yZy94MjY0Lmh0bWwgLSBvcHRpb25zOiBjYWJhYz0wIHJlZj0zIGRlYmxvY2s9MTowOjAgYW5hbHlzZT0weDE6MHgxMTEgbWU9aGV4IHN1Ym1lPTcgcHN5PTEgcHN5X3JkPTEuMDA6MC4wMCBtaXhlZF9yZWY9MSBtZV9yYW5nZT0xNiBjaHJvbWFfbWU9MSB0cmVsbGlzPTEgOHg4ZGN0PTAgY3FtPTAgZGVhZHpvbmU9MjEsMTEgZmFzdF9wc2tpcD0xIGNocm9tYV9xcF9vZmZzZXQ9LTIgdGhyZWFkcz02IGxvb2thaGVhZF90aHJlYWRzPTEgc2xpY2VkX3RocmVhZHM9MCBucj0wIGRlY2ltYXRlPTEgaW50ZXJsYWNlZD0wIGJsdXJheV9jb21wYXQ9MCBjb25zdHJhaW5lZF9pbnRyYT0wIGJmcmFtZXM9MCB3ZWlnaHRwPTAga2V5aW50PTI1MCBrZXlpbnRfbWluPTI1IHNjZW5lY3V0PTQwIGludHJhX3JlZnJlc2g9MCByY19sb29rYWhlYWQ9NDAgcmM9Y3JmIG1idHJlZT0xIGNyZj0yMy4wIHFjb21wPTAuNjAgcXBtaW49MCBxcG1heD02OSBxcHN0ZXA9NCB2YnZfbWF4cmF0ZT03NjggdmJ2X2J1ZnNpemU9MzAwMCBjcmZfbWF4PTAuMCBuYWxfaHJkPW5vbmUgZmlsbGVyPTAgaXBfcmF0aW89MS40MCBhcT0xOjEuMDAAgAAAAFZliIQL8mKAAKvMnJycnJycnJycnXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXiEASZACGQAjgCEASZACGQAjgAAAAAdBmjgX4GSAIQBJkAIZACOAAAAAB0GaVAX4GSAhAEmQAhkAI4AhAEmQAhkAI4AAAAAGQZpgL8DJIQBJkAIZACOAIQBJkAIZACOAAAAABkGagC/AySEASZACGQAjgAAAAAZBmqAvwMkhAEmQAhkAI4AhAEmQAhkAI4AAAAAGQZrAL8DJIQBJkAIZACOAAAAABkGa4C/AySEASZACGQAjgCEASZACGQAjgAAAAAZBmwAvwMkhAEmQAhkAI4AAAAAGQZsgL8DJIQBJkAIZACOAIQBJkAIZACOAAAAABkGbQC/AySEASZACGQAjgCEASZACGQAjgAAAAAZBm2AvwMkhAEmQAhkAI4AAAAAGQZuAL8DJIQBJkAIZACOAIQBJkAIZACOAAAAABkGboC/AySEASZACGQAjgAAAAAZBm8AvwMkhAEmQAhkAI4AhAEmQAhkAI4AAAAAGQZvgL8DJIQBJkAIZACOAAAAABkGaAC/AySEASZACGQAjgCEASZACGQAjgAAAAAZBmiAvwMkhAEmQAhkAI4AhAEmQAhkAI4AAAAAGQZpAL8DJIQBJkAIZACOAAAAABkGaYC/AySEASZACGQAjgCEASZACGQAjgAAAAAZBmoAvwMkhAEmQAhkAI4AAAAAGQZqgL8DJIQBJkAIZACOAIQBJkAIZACOAAAAABkGawC/AySEASZACGQAjgAAAAAZBmuAvwMkhAEmQAhkAI4AhAEmQAhkAI4AAAAAGQZsAL8DJIQBJkAIZACOAAAAABkGbIC/AySEASZACGQAjgCEASZACGQAjgAAAAAZBm0AvwMkhAEmQAhkAI4AhAEmQAhkAI4AAAAAGQZtgL8DJIQBJkAIZACOAAAAABkGbgCvAySEASZACGQAjgCEASZACGQAjgAAAAAZBm6AnwMkhAEmQAhkAI4AhAEmQAhkAI4AhAEmQAhkAI4AhAEmQAhkAI4AAAAhubW9vdgAAAGxtdmhkAAAAAAAAAAAAAAAAAAAD6AAABDcAAQAAAQAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAzB0cmFrAAAAXHRraGQAAAADAAAAAAAAAAAAAAABAAAAAAAAA+kAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAALAAAACQAAAAAAAkZWR0cwAAABxlbHN0AAAAAAAAAAEAAAPpAAAAAAABAAAAAAKobWRpYQAAACBtZGhkAAAAAAAAAAAAAAAAAAB1MAAAdU5VxAAAAAAALWhkbHIAAAAAAAAAAHZpZGUAAAAAAAAAAAAAAABWaWRlb0hhbmRsZXIAAAACU21pbmYAAAAUdm1oZAAAAAEAAAAAAAAAAAAAACRkaW5mAAAAHGRyZWYAAAAAAAAAAQAAAAx1cmwgAAAAAQAAAhNzdGJsAAAAr3N0c2QAAAAAAAAAAQAAAJ9hdmMxAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAALAAkABIAAAASAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGP//AAAALWF2Y0MBQsAN/+EAFWdCwA3ZAsTsBEAAAPpAADqYA8UKkgEABWjLg8sgAAAAHHV1aWRraEDyXyRPxbo5pRvPAyPzAAAAAAAAABhzdHRzAAAAAAAAAAEAAAAeAAAD6QAAABRzdHNzAAAAAAAAAAEAAAABAAAAHHN0c2MAAAAAAAAAAQAAAAEAAAABAAAAAQAAAIxzdHN6AAAAAAAAAAAAAAAeAAADDwAAAAsAAAALAAAACgAAAAoAAAAKAAAACgAAAAoAAAAKAAAACgAAAAoAAAAKAAAACgAAAAoAAAAKAAAACgAAAAoAAAAKAAAACgAAAAoAAAAKAAAACgAAAAoAAAAKAAAACgAAAAoAAAAKAAAACgAAAAoAAAAKAAAAiHN0Y28AAAAAAAAAHgAAAEYAAANnAAADewAAA5gAAAO0AAADxwAAA+MAAAP2AAAEEgAABCUAAARBAAAEXQAABHAAAASMAAAEnwAABLsAAATOAAAE6gAABQYAAAUZAAAFNQAABUgAAAVkAAAFdwAABZMAAAWmAAAFwgAABd4AAAXxAAAGDQAABGh0cmFrAAAAXHRraGQAAAADAAAAAAAAAAAAAAACAAAAAAAABDcAAAAAAAAAAAAAAAEBAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAkZWR0cwAAABxlbHN0AAAAAAAAAAEAAAQkAAADcAABAAAAAAPgbWRpYQAAACBtZGhkAAAAAAAAAAAAAAAAAAC7gAAAykBVxAAAAAAALWhkbHIAAAAAAAAAAHNvdW4AAAAAAAAAAAAAAABTb3VuZEhhbmRsZXIAAAADi21pbmYAAAAQc21oZAAAAAAAAAAAAAAAJGRpbmYAAAAcZHJlZgAAAAAAAAABAAAADHVybCAAAAABAAADT3N0YmwAAABnc3RzZAAAAAAAAAABAAAAV21wNGEAAAAAAAAAAQAAAAAAAAAAAAIAEAAAAAC7gAAAAAAAM2VzZHMAAAAAA4CAgCIAAgAEgICAFEAVBbjYAAu4AAAADcoFgICAAhGQBoCAgAECAAAAIHN0dHMAAAAAAAAAAgAAADIAAAQAAAAAAQAAAkAAAAFUc3RzYwAAAAAAAAAbAAAAAQAAAAEAAAABAAAAAgAAAAIAAAABAAAAAwAAAAEAAAABAAAABAAAAAIAAAABAAAABgAAAAEAAAABAAAABwAAAAIAAAABAAAACAAAAAEAAAABAAAACQAAAAIAAAABAAAACgAAAAEAAAABAAAACwAAAAIAAAABAAAADQAAAAEAAAABAAAADgAAAAIAAAABAAAADwAAAAEAAAABAAAAEAAAAAIAAAABAAAAEQAAAAEAAAABAAAAEgAAAAIAAAABAAAAFAAAAAEAAAABAAAAFQAAAAIAAAABAAAAFgAAAAEAAAABAAAAFwAAAAIAAAABAAAAGAAAAAEAAAABAAAAGQAAAAIAAAABAAAAGgAAAAEAAAABAAAAGwAAAAIAAAABAAAAHQAAAAEAAAABAAAAHgAAAAIAAAABAAAAHwAAAAQAAAABAAAA4HN0c3oAAAAAAAAAAAAAADMAAAAaAAAACQAAAAkAAAAJAAAACQAAAAkAAAAJAAAACQAAAAkAAAAJAAAACQAAAAkAAAAJAAAACQAAAAkAAAAJAAAACQAAAAkAAAAJAAAACQAAAAkAAAAJAAAACQAAAAkAAAAJAAAACQAAAAkAAAAJAAAACQAAAAkAAAAJAAAACQAAAAkAAAAJAAAACQAAAAkAAAAJAAAACQAAAAkAAAAJAAAACQAAAAkAAAAJAAAACQAAAAkAAAAJAAAACQAAAAkAAAAJAAAACQAAAAkAAACMc3RjbwAAAAAAAAAfAAAALAAAA1UAAANyAAADhgAAA6IAAAO+AAAD0QAAA+0AAAQAAAAEHAAABC8AAARLAAAEZwAABHoAAASWAAAEqQAABMUAAATYAAAE9AAABRAAAAUjAAAFPwAABVIAAAVuAAAFgQAABZ0AAAWwAAAFzAAABegAAAX7AAAGFwAAAGJ1ZHRhAAAAWm1ldGEAAAAAAAAAIWhkbHIAAAAAAAAAAG1kaXJhcHBsAAAAAAAAAAAAAAAALWlsc3QAAAAlqXRvbwAAAB1kYXRhAAAAAQAAAABMYXZmNTUuMzMuMTAw";
function wakeVid(t) {
  if (t) {
    if (!WK.vid) {
      const t = document.createElement("video");
      (t.setAttribute("playsinline", ""),
        t.setAttribute("muted", ""),
        (t.muted = !0),
        (t.loop = !0),
        t.setAttribute("aria-hidden", "true"),
        (t.style.cssText =
          "position:fixed;left:0;top:0;width:1px;height:1px;opacity:.01;pointer-events:none;z-index:-1"));
      const e = document.createElement("source");
      ((e.src = NS_WEBM), (e.type = "video/webm"));
      const a = document.createElement("source");
      ((a.src = NS_MP4),
        (a.type = "video/mp4"),
        t.append(e, a),
        t.addEventListener("timeupdate", () => {
          t.currentTime > 0.5 && (t.currentTime = Math.random());
        }),
        document.body.appendChild(t),
        (WK.vid = t));
    }
    if (WK.vid.paused) {
      const t = WK.vid.play();
      t && t.catch && t.catch(() => {});
    }
    return !WK.vid.paused;
  }
  return (WK.vid && !WK.vid.paused && WK.vid.pause(), !1);
}
function wakeWant() {
  return (
    !1 !== st.wake &&
    "visible" === document.visibilityState &&
    (performance.now() - WK.touch < 12e5 ||
      !!(
        (void 0 !== SB && SB.on) ||
        (void 0 !== GK && GK.on) ||
        (void 0 !== RF && RF.on) ||
        rt.on ||
        tu.on ||
        (void 0 !== LP && LP.state && "idle" !== LP.state) ||
        ("function" == typeof btPlaying && btPlaying()) ||
        (void 0 !== DN && DN.on) ||
        (void 0 !== CT && ("count" === CT.phase || "run" === CT.phase)) ||
        (void 0 !== FX && (FX.playing || FX.live))
      ))
  );
}
function wakeMode(t) {
  if (WK.mode !== t) {
    WK.mode = t;
    const e = document.getElementById("tuWake");
    e && (e.textContent = wakeTxt());
  }
}
function wakeTxt() {
  return !1 === st.wake
    ? "Ekranı açık tutma kapalı (menüden açılabilir)"
    : "lock" === WK.mode || "video" === WK.mode
      ? "☀ Ekran açık tutuluyor"
      : "none" === WK.mode
        ? "⚠ Bu tarayıcı ekranı açık tutmaya izin vermedi — telefonun ekran zaman aşımını uzatabilirsin"
        : "";
}
async function wakeSync() {
  if (!WK.busy)
    if (wakeWant()) {
      if (WK.lock) return (wakeVid(!1), void wakeMode("lock"));
      if ("wakeLock" in navigator && WK.fail < 3) {
        WK.busy = !0;
        try {
          const t = await navigator.wakeLock.request("screen");
          ((WK.lock = t),
            (WK.fail = 0),
            t.addEventListener("release", () => {
              WK.lock === t && (WK.lock = null);
            }),
            wakeWant() || ((WK.lock = null), t.release().catch(() => {})));
        } catch (t) {
          ((WK.lock = null), WK.fail++);
        }
        if (((WK.busy = !1), WK.lock))
          return (wakeVid(!1), void wakeMode("lock"));
      }
      wakeMode(wakeVid(!0) ? "video" : "none");
    } else {
      if ((wakeVid(!1), WK.lock)) {
        WK.busy = !0;
        const t = WK.lock;
        WK.lock = null;
        try {
          await t.release();
        } catch (t) {}
        WK.busy = !1;
      }
      wakeMode("");
    }
}
((WK.touch = performance.now()),
  ["pointerup", "keyup"].forEach((t) =>
    document.addEventListener(
      t,
      () => {
        ((WK.touch = performance.now()),
          (WK.fail = 0),
          setTimeout(wakeSync, 0));
      },
      !0,
    ),
  ),
  document.addEventListener(
    "scroll",
    () => {
      WK.touch = performance.now();
    },
    { passive: !0 },
  ),
  setInterval(wakeSync, 1500),
  document.addEventListener("visibilitychange", () => {
    ("visible" === document.visibilityState &&
      ((WK.fail = 0), (WK.touch = performance.now())),
      wakeSync());
  }));
const CT = {
  phase: "idle",
  t0: 0,
  n: 0,
  idx: 0,
  timer: 0,
  res: null,
  mic: !1,
  stream: null,
  an: null,
  anT: null,
  fb: null,
  tb: null,
  chroma: new Float32Array(12),
  raf: 0,
  heard: !1,
  lastCur: 0,
  candN: 0,
  times: [],
  cRms: 0,
  nf: 0,
  lastF: 0,
  micErr: "",
};
function ctMicOn() {
  return !1 !== st.ctMic;
}
async function ctMicStart() {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia)
    throw new Error("nomedia");
  const t = ac();
  micOn();
  try {
    CT.stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: !1,
        noiseSuppression: !1,
        autoGainControl: !1,
      },
    });
  } catch (t) {
    throw (micOff(), t);
  }
  if ("count" !== CT.phase && "run" !== CT.phase)
    return (
      CT.stream.getTracks().forEach((t) => t.stop()),
      (CT.stream = null),
      void micOff()
    );
  const e = t.createMediaStreamSource(CT.stream);
  ((CT.an = t.createAnalyser()),
    (CT.an.fftSize = 8192),
    (CT.an.smoothingTimeConstant = 0.5),
    e.connect(CT.an),
    (CT.fb = new Float32Array(CT.an.frequencyBinCount)),
    (CT.anT = t.createAnalyser()),
    (CT.anT.fftSize = 2048),
    e.connect(CT.anT),
    (CT.tb = new Float32Array(2048)),
    (CT.mic = !0),
    (CT.nf = 0),
    CT.chroma.fill(0),
    (CT.lastF = 0),
    ctMicLoop());
}
function ctMicStop() {
  (cancelAnimationFrame(CT.raf),
    CT.stream &&
      (CT.stream.getTracks().forEach((t) => t.stop()),
      (CT.stream = null),
      micOff()),
    (CT.mic = !1),
    (CT.an = null),
    (CT.anT = null));
}
function ctPc(t) {
  return (LETTER_PC[t.l] + t.a + 12) % 12;
}
function ctFit(t, e, a) {
  const n = (TYPES.find((t) => t.id === e.t) || TYPES[0]).iv.map((t) => I[t].s),
    i = ctPc(e);
  let r = 0;
  for (let e = 0; e < 12; e++) r += t[e] * t[e];
  if (((r = Math.sqrt(r)), !r)) return 0;
  const s = new Float32Array(12);
  n.forEach((t, e) => (s[(i + t) % 12] = 0 === e ? 1 : 0.9));
  let l = 0,
    o = 0;
  for (let e = 0; e < 12; e++) ((l += s[e] * t[e]), (o += s[e] * s[e]));
  return l / (r * Math.sqrt(o)) + (a === i ? 0.05 : 0);
}
function ctMicLoop() {
  if (!CT.mic) return;
  CT.raf = requestAnimationFrame(ctMicLoop);
  const t = performance.now();
  if (t - CT.lastF < 80) return;
  ((CT.lastF = t), CT.anT.getFloatTimeDomainData(CT.tb));
  let e = 0;
  for (let t = 0; t < CT.tb.length; t++) e += CT.tb[t] * CT.tb[t];
  e = Math.sqrt(e / CT.tb.length);
  const a = document.getElementById("ctLvl");
  if (
    (a && (a.style.width = Math.min(100, 600 * e) + "%"),
    e < Math.max(0.004, 2.5 * nfTrack(CT, e)))
  )
    return ((CT.candN = 0), void (CT.cRms = e));
  (e > 1.5 * CT.cRms + 1e-4 && (CT.chroma.fill(0), (CT.candN = 0)),
    (CT.cRms = 0.4 * e + 0.6 * CT.cRms));
  const n = chromaFrom(CT.an, CT.fb);
  if (!n) return;
  let i = 0;
  for (let t = 0; t < 12; t++) i += n.ch[t] * n.ch[t];
  i = Math.sqrt(i) || 1;
  for (let t = 0; t < 12; t++)
    CT.chroma[t] = 0.5 * CT.chroma[t] + (n.ch[t] / i) * 0.5;
  if ("run" !== CT.phase) return;
  const r = ctList(),
    s = (CT.idx + 1) % r.length,
    l = r.map((t) => ctFit(CT.chroma, t, n.bass)),
    o = l.indexOf(Math.max(...l));
  if (l[CT.idx] > 0.8 && o === CT.idx)
    return (
      CT.heard || ((CT.heard = !0), ctMark()),
      (CT.lastCur = t),
      void (CT.candN = 0)
    );
  const d = dnMatch(CT.chroma, n.bass);
  if (
    l[s] > 0.8 &&
    o === s &&
    ((c = r[s]),
    !d ||
      (d.r === ctPc(c) && d.id === c.t) ||
      d.sc < ctFit(CT.chroma, c, n.bass) + 0.03)
  ) {
    if ((CT.candN++, CT.candN >= 2)) {
      const e = CT.heard && CT.lastCur ? (t - CT.lastCur) / 1e3 : null;
      ((CT.candN = 0), ctAdvance(e));
    }
  } else CT.candN = 0;
  var c;
}
function ctMark() {
  const t = document.getElementById("ctTap");
  t && (t.classList.remove("ctok"), t.offsetWidth, t.classList.add("ctok"));
}
function ctAdvance(t) {
  if ("run" !== CT.phase) return;
  (CT.n++,
    null !== t && t < 10 && CT.times.push(t),
    (CT.idx = (CT.idx + 1) % ctList().length),
    (CT.heard = !0),
    (CT.lastCur = performance.now()));
  const e = (t, e) => {
    const a = document.getElementById(t);
    a && (a.textContent = e);
  };
  e("ctBig", CT.n);
  const a = ctList();
  (e("ctNow", ctName(a[CT.idx])),
    e("ctNext", ctName(a[(CT.idx + 1) % a.length])),
    e(
      "ctHint",
      null !== t ? `✓ geçiş ${t.toFixed(1).replace(".", ",")} sn` : "✓",
    ),
    document
      .querySelectorAll("[data-cti]")
      .forEach((t) => t.classList.toggle("ctcur", +t.dataset.cti === CT.idx)),
    ctMark());
  try {
    navigator.vibrate && navigator.vibrate(12);
  } catch (t) {}
}
const CT_PAL = [
    [0, 0, "maj"],
    [2, 0, "maj"],
    [4, 0, "maj"],
    [7, 0, "maj"],
    [9, 0, "maj"],
    [9, 0, "m"],
    [4, 0, "m"],
    [2, 0, "m"],
    [5, 0, "maj"],
    [4, 0, "7"],
    [9, 0, "7"],
    [2, 0, "7"],
    [11, 0, "7"],
    [7, 0, "7"],
    [0, 0, "maj7"],
    [5, 0, "maj7"],
  ],
  CT_SUG = [
    ["C", "G"],
    ["G", "D"],
    ["D", "A"],
    ["Am", "Em"],
    ["C", "Am"],
    ["G", "Em"],
    ["E", "A"],
    ["C", "F"],
    ["D", "Em"],
    ["G", "C", "D"],
    ["C", "Am", "F", "G"],
    ["Am", "Dm", "E"],
  ];
function ctRoot(t) {
  return rootPref(t);
}
function ctItem(t) {
  return hcc({ l: t.l, a: t.a }, t.t);
}
function ctName(t) {
  return ctItem(t).sym;
}
function ctParse(t) {
  const e = t.match(/^([A-G])([♯♭#b]?)(.*)$/);
  let a = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[e[1]];
  (("#" !== e[2] && "♯" !== e[2]) || a++,
    ("b" !== e[2] && "♭" !== e[2]) || a--,
    (a = (a + 12) % 12));
  const n = TYPES.find((t) => t.sym === e[3]) || TYPES[0],
    i = ROOTS[a];
  return { l: i.l, a: i.a, t: n.id };
}
function ctList() {
  return (
    (!Array.isArray(st.ctCh) || st.ctCh.length < 2) &&
      (st.ctCh = [ctParse("C"), ctParse("G")]),
    st.ctCh
  );
}
function ctKey() {
  return ctList().map(ctName).join("–");
}
function ctLog() {
  try {
    return JSON.parse(localStorage.getItem("ctLog") || "{}") || {};
  } catch (t) {
    return {};
  }
}
function ctSave(t) {
  try {
    localStorage.setItem("ctLog", JSON.stringify(t));
  } catch (t) {}
}
function ctStop() {
  (clearInterval(CT.timer),
    (CT.timer = 0),
    ctMicStop(),
    ("count" !== CT.phase && "run" !== CT.phase) || (CT.phase = "idle"));
}
function ctStart() {
  (ctStop(),
    ac(),
    (CT.phase = "count"),
    (CT.n = 0),
    (CT.idx = 0),
    (CT.res = null),
    (CT.times = []),
    (CT.heard = !1),
    (CT.lastCur = 0),
    (CT.candN = 0),
    (CT.micErr = ""));
  const t = ctx;
  ctMicOn() &&
    ctMicStart().catch(() => {
      CT.micErr = "Mikrofona erişilemedi; bu deneme dokunarak sayılıyor.";
      const t = document.getElementById("ctHint");
      t && (t.textContent = "Her doğru geçişte dokun");
      const e = document.getElementById("ctLvlW");
      (e && e.remove(), toast(CT.micErr));
    });
  const e = t.currentTime + 0.05;
  window.scrollTo(0, 0);
  for (let t = 0; t < 3; t++) click(e + t, 0 === t ? 2 : 1);
  ((CT.t0 = performance.now() + 3e3),
    render(),
    (CT.timer = setInterval(() => {
      const t = performance.now();
      if ("count" === CT.phase) {
        const e = Math.ceil((CT.t0 - t) / 1e3),
          a = document.getElementById("ctBig");
        return (
          a && (a.textContent = e > 0 ? e : "Başla!"),
          void (
            t >= CT.t0 &&
            ((CT.phase = "run"), click(ctx.currentTime + 0.01, 2), render())
          )
        );
      }
      if ("run" === CT.phase) {
        const e = 1e3 * (st.ctDur || 60),
          a = t - CT.t0,
          n = document.getElementById("ctLeft");
        n && (n.textContent = Math.max(0, Math.ceil((e - a) / 1e3)) + " sn");
        const i = document.getElementById("ctBar");
        (i && (i.style.width = Math.min(100, (a / e) * 100) + "%"),
          a >= e && ctFinish());
      }
    }, 100)));
}
function ctFinish() {
  (clearInterval(CT.timer), (CT.timer = 0));
  const t = CT.mic;
  (ctMicStop(), (CT.phase = "done"));
  try {
    tuDing();
  } catch (t) {}
  const e = CT.times,
    a = e.length ? e.reduce((t, e) => t + e, 0) / e.length : null,
    n = e.length ? Math.min(...e) : null,
    i = ctKey(),
    r = ctLog(),
    s = r[i] || [],
    l = s.reduce((t, e) => Math.max(t, (60 * e.n) / e.d), 0),
    o = s.length ? s[s.length - 1] : null,
    d = { t: Date.now(), n: CT.n, d: st.ctDur || 60 };
  for (null !== a && (d.a = +a.toFixed(2)), s.push(d); s.length > 60;)
    s.shift();
  ((r[i] = s),
    ctSave(r),
    (CT.res = {
      n: CT.n,
      pm: (60 * CT.n) / d.d,
      best: l,
      last: o ? (60 * o.n) / o.d : null,
      avg: a,
      fast: n,
      mic: t,
    }),
    render());
}
function ctTap() {
  if ("run" !== CT.phase) return;
  if (CT.mic) return void ctAdvance(null);
  if ((CT.n++, (CT.idx = (CT.idx + 1) % ctList().length), st.ctSnd)) {
    const t = voicings(ctItem(ctList()[CT.idx]))[0];
    t && strum(t.frets);
  }
  const t = (t, e) => {
    const a = document.getElementById(t);
    a && (a.textContent = e);
  };
  t("ctBig", CT.n);
  const e = ctList();
  (t("ctNow", ctName(e[CT.idx])),
    t("ctNext", ctName(e[(CT.idx + 1) % e.length])),
    document
      .querySelectorAll("[data-cti]")
      .forEach((t) => t.classList.toggle("ctcur", +t.dataset.cti === CT.idx)));
  try {
    navigator.vibrate && navigator.vibrate(12);
  } catch (t) {}
}
function ctChart(t) {
  if (t.length < 2) return "";
  const e = t.slice(-20).map((t) => (60 * t.n) / t.d),
    a = 1.15 * Math.max(...e) || 1,
    n = (t) => 30 + (282 * t) / Math.max(1, e.length - 1),
    i = (t) => 92 - (84 * t) / a;
  let r =
    '<svg viewBox="0 0 320 110" width="100%" role="img" aria-label="Dakikadaki geçiş sayısı">';
  return (
    [0, 0.5, 1].forEach((t) => {
      const e = Math.round(a * t);
      r += `<line x1="30" x2="312" y1="${i(e)}" y2="${i(e)}" stroke="var(--line)"/><text x="25" y="${i(e) + 4}" font-size="10" text-anchor="end" fill="var(--muted)">${e}</text>`;
    }),
    (r += `<polyline points="${e.map((t, e) => n(e) + "," + i(t)).join(" ")}" fill="none" stroke="var(--third)" stroke-width="2.5" stroke-linejoin="round"/>`),
    e.forEach(
      (t, e) =>
        (r += `<circle cx="${n(e)}" cy="${i(t)}" r="3.5" fill="var(--third)"/>`),
    ),
    (r +=
      '<text x="30" y="107" font-size="10" fill="var(--muted)">eski</text><text x="312" y="107" font-size="10" text-anchor="end" fill="var(--muted)">son</text>'),
    r + "</svg>"
  );
}
function ctUI() {
  const t = ctList(),
    e = ctKey(),
    a = ctLog(),
    n = a[e] || [],
    i = "run" === CT.phase || "count" === CT.phase;
  let r =
    '<p class="hint" style="margin:0 0 12px">Yeni başlayanın en zorlandığı şey akordan akora geçmektir. İki akor seç, sayaç başlayınca ikisi arasında gidip gel. Dinleyerek modunda uygulama çaldığın akoru tanır, her doğru geçişi kendisi sayar ve geçişin kaç saniye sürdüğünü ölçer. Her gün bir dakika yeter; sayının haftalar içinde arttığını göreceksin.</p>';
  i ||
    ((r += `<p class="pick-label" style="margin:0 0 6px">Çalıştığın akorlar</p><div class="chips">${t.map((e, a) => `<button data-ctdel="${a}" aria-label="${ctName(e)} akorunu çıkar">${ctName(e)} ${t.length > 2 ? "×" : ""}</button>`).join("")}</div>`),
    t.length < 4 &&
      (r += `<p class="pick-label" style="margin:10px 0 6px">Akor ekle</p><div class="chips">${CT_PAL.map(
        ([t, e, a]) => {
          const n = ROOTS[t],
            i = { l: n.l, a: n.a, t: a };
          return `<button class="ghost sm" data-ctadd="${n.l},${n.a},${a}">${ctName(i)}</button>`;
        },
      ).join(
        "",
      )}<button class="ghost sm" data-ctadd="${st.root.l},${st.root.a},${st.type}">Seçili akor: ${chord().sym}</button></div>`),
    (r += `<p class="pick-label" style="margin:10px 0 6px">Hazır çiftler</p><div class="chips">${CT_SUG.map((t) => `<button class="ghost sm" data-ctsug="${t.join(" ")}">${t.join("–")}</button>`).join("")}</div>`));
  const s = `<div class="caged ctdia${i ? " ctsm" : ""}">${t
    .map((t, e) => {
      const a = ctItem(t),
        n = voicings(a)[0];
      return `<div class="cg${i && e === CT.idx ? " ctcur" : ""}" data-cti="${e}"><h3>${a.sym}</h3>${n ? diagram(a, n, !0) : ""}</div>`;
    })
    .join("")}</div>`;
  if (
    (i || (r += s),
    (r += `<section class="card ctcard"${i ? ' style="margin-top:0"' : ""}>`),
    "count" === CT.phase)
  )
    r += `<div class="ctbig" id="ctBig">3</div><p class="fd" style="text-align:center;margin:0">Hazırlan: ilk akoru (${ctName(t[0])}) bas.</p>`;
  else if ("run" === CT.phase)
    ((r += `<div class="ctrow"><span>Şimdi <b id="ctNow">${ctName(t[CT.idx])}</b></span><span id="ctLeft">${st.ctDur || 60} sn</span><span>Sıradaki <b id="ctNext">${ctName(t[(CT.idx + 1) % t.length])}</b></span></div><div class="dnlvl wide"><i id="ctBar"></i></div>`),
      (r += `<button class="cttap" id="ctTap" data-ct="tap" aria-label="Geçiş yaptım"><span class="ctbig" id="ctBig">${CT.n}</span><small id="ctHint">${ctMicOn() && !CT.micErr ? `${ctName(t[CT.idx])} çal, sonra ${ctName(t[(CT.idx + 1) % t.length])} akoruna geç` : "Her doğru geçişte dokun"}</small></button>`),
      ctMicOn() &&
        !CT.micErr &&
        (r +=
          '<div class="dnlvl wide" id="ctLvlW" style="margin-top:4px"><i id="ctLvl"></i></div>'),
      (r +=
        '<div class="actions" style="justify-content:center"><button class="ghost" data-ct="stop">Vazgeç</button></div>'));
  else {
    if (CT.res) {
      const t = CT.res,
        e = t.best && t.pm > t.best;
      r += `<div class="ctres"><div class="ctbig">${t.n}</div><p><b>${t.n} geçiş</b> · dakikada ${t.pm.toFixed(0)}</p>${null != t.avg ? `<p><b>Ortalama geçiş: ${t.avg.toFixed(1).replace(".", ",")} sn</b> · en hızlı ${t.fast.toFixed(1).replace(".", ",")} sn</p>` : ""}<p class="fd" style="margin:0">${e ? "Yeni rekor! 🎉 " : ""}${t.best ? `Önceki en iyin: dakikada ${t.best.toFixed(0)}.` : "İlk denemen kaydedildi."}${null !== t.last ? ` Geçen sefer: ${t.last.toFixed(0)}.` : ""}</p></div>`;
    }
    ((r += `<div class="row" style="justify-content:center;margin:8px 0 0"><span class="pick-label" style="margin:0">Süre:</span><div class="seg">${[30, 60, 120].map((t) => `<button data-ctdur="${t}" aria-pressed="${(st.ctDur || 60) === t}">${t} sn</button>`).join("")}</div></div><div class="row" style="justify-content:center;margin:8px 0 0"><div class="seg" role="group" aria-label="Sayma yöntemi"><button data-ctmic="1" aria-pressed="${ctMicOn()}">🎤 Dinleyerek</button><button data-ctmic="0" aria-pressed="${!ctMicOn()}">Dokunarak</button></div>${ctMicOn() ? "" : `<button class="ghost sm" data-ct="snd" aria-pressed="${!!st.ctSnd}">${st.ctSnd ? "Akor sesi: açık" : "Akor sesi: kapalı"}</button>`}</div>`),
      (r += `<div class="actions" style="justify-content:center"><button class="play" data-ct="start">${PLAY_ICON}${CT.res ? "Tekrar dene" : "Başlat"}</button></div>`),
      (r += `<p class="fd" style="margin:8px 0 0;text-align:center">${ctMicOn() ? "Sayaç 3'ten geri sayar. Her akoru en az bir kez tıngırdat; uygulama akoru tanıyınca geçişi sayar. Teller temiz tınlamazsa akor tanınmayabilir: bu da temiz basmanın ölçüsüdür. Sessiz bir ortam en iyi sonucu verir." : "Sayaç 3'ten geri sayar. Sadece temiz geçişleri say: bütün teller tınlamıyorsa o geçiş sayılmaz. Bilgisayarda boşluk tuşu da sayar."}</p>`));
  }
  if (((r += "</section>"), i && (r += s), !i)) {
    const t = n.reduce((t, e) => Math.max(t, (60 * e.n) / e.d), 0);
    ((r += `<section class="card"><h2 class="sub" style="margin:0 0 4px">${e} gelişimin</h2>`),
      (r += n.length
        ? `<p class="fd" style="margin:0 0 6px">${n.length} deneme · en iyi: dakikada ${t.toFixed(0)} · son: ${((60 * n[n.length - 1].n) / n[n.length - 1].d).toFixed(0)}</p>${ctChart(n)}`
        : '<p class="fd" style="margin:0">Henüz deneme yok.</p>'));
    const i = Object.keys(a).filter((t) => t !== e && a[t].length);
    (i.length &&
      (r += `<p class="pick-label" style="margin:12px 0 6px">Çalıştığın diğer akorlar</p><div class="chips">${i
        .map((t) => {
          const e = a[t].reduce((t, e) => Math.max(t, (60 * e.n) / e.d), 0);
          return `<button class="ghost sm" data-ctsug="${t.split("–").join(" ")}">${t} · ${e.toFixed(0)}</button>`;
        })
        .join("")}</div>`),
      (r += "</section>"));
  }
  return r;
}
function ctClick(t, e) {
  if ("tap" === e.ct) return (ctTap(), "stop");
  if ("start" === e.ct) return (ctStart(), "stop");
  if ("stop" === e.ct) return (ctStop(), (CT.phase = "idle"), !0);
  if ("snd" === e.ct) return ((st.ctSnd = !st.ctSnd), !0);
  if (void 0 !== e.ctmic) return ((st.ctMic = "1" === e.ctmic), saveUI(), !0);
  if (e.ctdur) return ((st.ctDur = +e.ctdur), !0);
  if (void 0 !== e.ctdel) {
    const t = ctList();
    return (t.length > 2 && (t.splice(+e.ctdel, 1), (CT.res = null)), !0);
  }
  if (e.ctadd) {
    const [t, a, n] = e.ctadd.split(","),
      i = { l: +t, a: +a, t: n },
      r = ctList();
    r.length < 4 &&
      !r.some((t) => ctName(t) === ctName(i)) &&
      (r.push(i), (CT.res = null));
    const s = voicings(ctItem(i))[0];
    return (s && strum(s.frets), !0);
  }
  if (e.ctsug) {
    try {
      st.ctCh = e.ctsug.split(" ").map(ctParse);
    } catch (t) {}
    return ((CT.res = null), !0);
  }
  return !1;
}
document.addEventListener("keydown", (t) => {
  "gecis" !== st.tab ||
    "run" !== CT.phase ||
    ("Space" !== t.code && " " !== t.key) ||
    (t.preventDefault(), ctTap());
});
const SB = { on: !1, raf: 0, last: 0, acc: 0 },
  SB_SEC =
    /^\s*(?:\[\s*([^\]]+?)\s*\]|((?:giriş|giris|kıta|kita|nakarat|ara|ara nağme|köprü|kopru|solo|bitiş|bitis|final|son|intro|verse|chorus|pre-chorus|bridge|outro|interlude)(?:\s*\d+|\s+[IVX]+)?)\s*:)\s*$/i,
  SB_CH =
    /^([A-G])([#b♯♭]?)((?:maj|min|dim|aug|sus|add|m|M|°|ø|Δ|\+|-|\d|\(|\)|#|b|♯|♭)*)(?:\/([A-G])([#b♯♭]?))?$/,
  SB_SUF = {
    "": "maj",
    m: "m",
    min: "m",
    "-": "m",
    7: "7",
    maj7: "maj7",
    M7: "maj7",
    Δ: "maj7",
    Δ7: "maj7",
    m7: "m7",
    min7: "m7",
    "-7": "m7",
    sus2: "sus2",
    sus4: "sus4",
    sus: "sus4",
    "7sus4": "7sus4",
    "7sus": "7sus4",
    6: "6",
    m6: "m6",
    add9: "add9",
    9: "9",
    dim: "dim",
    "°": "dim",
    m7b5: "m7b5",
    "m7♭5": "m7b5",
    ø: "m7b5",
    ø7: "m7b5",
    dim7: "dim7",
    "°7": "dim7",
    aug: "aug",
    "+": "aug",
    5: "5",
    "7#9": "7s9",
    "7♯9": "7s9",
    "m(maj9)": "mmaj9",
    add2: "add2",
    2: "add2",
    m11: "m11",
  },
  SB_SH = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"],
  SB_FL = ["C", "D♭", "D", "E♭", "E", "F", "G♭", "G", "A♭", "A", "B♭", "B"];
function sbSharp(t, e) {
  const a = sbChordsIn(t);
  if (!a.length) return !0;
  const n = sbParse(a[0]);
  let i = (((n.pc + e) % 12) + 12) % 12;
  return (
    /^(m|min|-)(?!aj)/.test(n.suf) && (i = (i + 3) % 12),
    [0, 7, 2, 9, 4, 11, 6].includes(i)
  );
}
function sbParse(t) {
  const e = t.match(SB_CH);
  if (!e) return null;
  const a = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 },
    n = (t) => ("#" === t || "♯" === t ? 1 : "b" === t || "♭" === t ? -1 : 0),
    i = (((a[e[1]] + n(e[2])) % 12) + 12) % 12,
    r = e[4] ? (((a[e[4]] + n(e[5])) % 12) + 12) % 12 : null;
  return { pc: i, suf: e[3], bpc: r, src: t };
}
function sbIsChord(t) {
  return !!t && SB_CH.test(t) && t.length <= 9;
}
function sbIsChordLine(t) {
  const e = t
    .trim()
    .split(/\s+/)
    .filter((t) => t && !/^(\||-|x\d+|\(x\d+\)|%|\.\.\.?)$/i.test(t));
  return e.length > 0 && e.every(sbIsChord);
}
function sbSpell(t, e, a) {
  const n = (t) => t.replace(/#/g, "♯").replace(/b(?=\d)/g, "♭");
  if (!e) {
    const e = t.src.match(SB_CH);
    return (
      e[1] +
      (e[2] ? n(e[2]).replace("b", "♭") : "") +
      n(t.suf) +
      (e[4] ? "/" + e[4] + (e[5] ? n(e[5]).replace("b", "♭") : "") : "")
    );
  }
  const i = !1 === a ? SB_FL : SB_SH;
  return (
    i[(((t.pc + e) % 12) + 12) % 12] +
    n(t.suf) +
    (null !== t.bpc ? "/" + i[(((t.bpc + e) % 12) + 12) % 12] : "")
  );
}
function sbChordObj(t, e, a) {
  const n = SB_SUF[t.suf];
  if (!n) return null;
  const i = (((t.pc + e) % 12) + 12) % 12;
  let r = ROOTS[i];
  if (!e && t.src) {
    const e = t.src.match(SB_CH);
    e &&
      (r = {
        l: { C: 0, D: 1, E: 2, F: 3, G: 4, A: 5, B: 6 }[e[1]],
        a:
          "#" === e[2] || "♯" === e[2]
            ? 1
            : "b" === e[2] || "♭" === e[2]
              ? -1
              : 0,
      });
  } else
    ENH_ALT[i] &&
      void 0 !== a &&
      (r =
        !1 === a
          ? -1 === ROOTS[i].a
            ? ROOTS[i]
            : ENH_ALT[i]
          : 1 === ROOTS[i].a
            ? ROOTS[i]
            : ENH_ALT[i]);
  return hcc({ l: r.l, a: r.a }, n);
}
function sbAll() {
  try {
    const t = JSON.parse(localStorage.getItem("songs") || "[]");
    return Array.isArray(t) ? t.filter((t) => t && t.id) : [];
  } catch (t) {
    return [];
  }
}
function sbSaveAll(t) {
  try {
    localStorage.setItem("songs", JSON.stringify(t));
  } catch (t) {
    toast("Kaydedilemedi: tarayıcı depolaması dolu olabilir");
  }
}
function sbGet(t) {
  return sbAll().find((e) => e.id === t) || null;
}
function sbPut(t) {
  const e = sbAll(),
    a = e.findIndex((e) => e.id === t.id);
  ((t.upd = Date.now()), a < 0 ? e.push(t) : (e[a] = t), sbSaveAll(e));
}
const SB_EX = {
  t: "Örnek: Sabah Yürüyüşü",
  a: "Mizrapp örneği",
  capo: 0,
  tr: 0,
  txt: "[Giriş]\nG   D   Em   C\n\n[Kıta]\nG                   D\nSabah erkenden yola düştüm\nEm                C\nRüzgâr saçlarımda eser\nG                       D\nKuşlar dalda bana selam verdi\nC           D   G\nGün ağarır, yol gülümser\n\n[Nakarat]\n[C]Yürü, [G]yürü, ışığa [D]doğru\n[C]Her adım bir [G]şarkı [D]olur\n[Em]Dönüp bakma, [C]yol uzun\n[G]Gönlüm seninle [D]dolu [G]olur\n\nBitiş:\nG   C   G",
};
function sbLines(t) {
  const e = String(t || "")
      .replace(/\r/g, "")
      .split("\n"),
    a = [];
  for (let t = 0; t < e.length; t++) {
    const n = e[t];
    if (!n.trim()) {
      a.push({ k: "gap" });
      continue;
    }
    const i = n.match(SB_SEC);
    if (!i || sbIsChord((i[1] || "").trim()) || (i[1] && sbIsChordLine(i[1]))) {
      if (/\[[^\]]+\]/.test(n)) {
        const t = [];
        let e,
          i = /\[([^\]]+)\]/g,
          r = 0,
          s = null;
        for (; (e = i.exec(n));) {
          const a = n.slice(r, e.index);
          ((a || null !== s) && t.push({ c: s, txt: a }),
            (s = e[1].trim()),
            (r = i.lastIndex));
        }
        (t.push({ c: s, txt: n.slice(r) }),
          a.push({ k: "l", segs: t.filter((t) => null !== t.c || t.txt) }));
        continue;
      }
      if (sbIsChordLine(n)) {
        const i = e[t + 1],
          r = [],
          s = /\S+/g;
        let l;
        for (; (l = s.exec(n));) r.push({ c: l[0], at: l.index });
        if (
          void 0 !== i &&
          i.trim() &&
          !sbIsChordLine(i) &&
          !SB_SEC.test(i) &&
          !/\[[^\]]+\]/.test(i)
        ) {
          const e = [];
          (r[0].at > 0 && e.push({ c: null, txt: i.slice(0, r[0].at) }),
            r.forEach((t, a) => {
              const n =
                a + 1 < r.length ? r[a + 1].at : Math.max(i.length, t.at);
              e.push({ c: sbIsChord(t.c) ? t.c : null, txt: i.slice(t.at, n) });
            }),
            a.push({ k: "l", segs: e }),
            t++);
          continue;
        }
        a.push({ k: "cl", segs: r.map((t) => ({ c: t.c, txt: "" })) });
        continue;
      }
      a.push({ k: "l", segs: [{ c: null, txt: n }] });
    } else a.push({ k: "sec", txt: (i[1] || i[2]).trim() });
  }
  return a;
}
function sbChordsIn(t) {
  const e = [];
  return (
    sbLines(t).forEach((t) =>
      (t.segs || []).forEach((t) => {
        t.c && sbIsChord(t.c) && !e.includes(t.c) && e.push(t.c);
      }),
    ),
    e
  );
}
function sbEsc(t) {
  return String(t)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
function sbRender(t) {
  const e = t.tr || 0,
    a = sbSharp(t.txt, e);
  return sbLines(t.txt)
    .map((t) =>
      "gap" === t.k
        ? '<div class="sbgap"></div>'
        : "sec" === t.k
          ? `<h3 class="sbsec">${sbEsc(t.txt)}</h3>`
          : "l" !== t.k || t.segs.some((t) => t.c)
            ? `<div class="${"cl" === t.k ? "sbl sbcl" : "sbl"}">${t.segs
                .map((t) => {
                  const n = t.c && sbParse(t.c),
                    i = n ? sbSpell(n, e, a) : t.c,
                    r = (t.txt || "").match(/\s*\S+\s*|\s+/g) || [],
                    s = r.shift() || "";
                  return `<span class="sbs">${t.c ? `<button class="sbc" data-sbch="${sbEsc(t.c)}">${sbEsc(i)}</button>` : '<i class="sbc0"></i>'}<span class="sbt">${sbEsc(s) || "&nbsp;"}</span></span>${r.map((t) => `<span class="sbs"><i class="sbc0"></i><span class="sbt">${sbEsc(t)}</span></span>`).join("")}`;
                })
                .join("")}</div>`
            : `<div class="sbplain">${sbEsc(t.segs.map((t) => t.txt).join(""))}</div>`,
    )
    .join("");
}
function sbStop() {
  ((SB.on = !1), cancelAnimationFrame(SB.raf));
  const t = document.getElementById("sbAuto");
  t && (t.innerHTML = PLAY_ICON + "Kaydır");
}
function sbStep(t) {
  if (!SB.on) return;
  SB.raf = requestAnimationFrame(sbStep);
  const e = Math.min(0.1, (t - (SB.last || t)) / 1e3);
  ((SB.last = t), (SB.acc += e * (6 + 6 * (st.sbSpd || 4))));
  const a = Math.floor(SB.acc);
  if (a >= 1) {
    SB.acc -= a;
    const t = window.scrollY;
    (window.scrollBy(0, a),
      window.scrollY === t &&
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 2 &&
        (sbStop(), toast("Şarkının sonu")));
  }
}
function sbStart() {
  ((SB.on = !0), (SB.last = 0), (SB.acc = 0));
  const t = document.getElementById("sbAuto");
  (t && (t.innerHTML = "■ Durdur"), (SB.raf = requestAnimationFrame(sbStep)));
  try {
    ((WK.touch = performance.now()), setTimeout(wakeSync, 0));
  } catch (t) {}
}
function sbListUI() {
  const t = sbAll().sort((t, e) => (e.upd || 0) - (t.upd || 0));
  let e =
    '<p class="hint" style="margin:0 0 12px">Çaldığın şarkıların akorlarını ve sözlerini kendin yaz; burada sözün üstünde akorlarla, istediğin tonda okunur. Çalarken ekran kendiliğinden aşağı kayabilir. Defter yalnızca bu cihazda tutulur ve yedeğe girer.</p>';
  return (
    (e += `<div class="actions" style="margin:0 0 12px"><button class="play" data-sb="new">+ Yeni şarkı</button>${t.some((t) => t.ex) ? "" : '<button class="ghost" data-sb="ex">Örnek şarkıyı ekle</button>'}</div>`),
    t.length
      ? (e += `<div class="sblist">${t
          .map((t) => {
            const e = sbChordsIn(t.txt);
            return `<button class="sbitem" data-sbopen="${t.id}"><b>${sbEsc(t.t || "Adsız şarkı")}</b><small>${[
              t.a,
              t.capo ? `kapo ${t.capo}` : "",
              e.length
                ? e
                    .slice(0, 6)
                    .map((e) =>
                      sbSpell(sbParse(e), t.tr || 0, sbSharp(t.txt, t.tr || 0)),
                    )
                    .join(" ") + (e.length > 6 ? " …" : "")
                : "",
            ]
              .filter(Boolean)
              .map(sbEsc)
              .join(" · ")}</small></button>`;
          })
          .join("")}</div>`)
      : (e +=
          '<section class="card" style="margin-top:0"><p class="fd">Defterin boş. "Yeni şarkı" ile başla ya da yazımın nasıl olduğunu görmek için örnek şarkıyı ekle.</p></section>'),
    e
  );
}
function sbEditUI(t) {
  return `<section class="card sbedit" style="margin-top:0"><h2 class="sub" style="margin:0 0 10px">${t.id && sbGet(t.id) ? "Şarkıyı düzenle" : "Yeni şarkı"}</h2>\n  <label class="sbf"><span>Şarkı adı</span><input id="sbT" type="text" maxlength="80" value="${sbEsc(t.t || "")}" placeholder="Şarkının adı"></label>\n  <label class="sbf"><span>Sanatçı (isteğe bağlı)</span><input id="sbA" type="text" maxlength="80" value="${sbEsc(t.a || "")}"></label>\n  <label class="sbf sbf2"><span>Kapo</span><input id="sbC" type="number" min="0" max="12" value="${+t.capo || 0}"></label>\n  <label class="sbf"><span>Akorlar ve sözler</span><textarea id="sbX" class="rfpaste" rows="14" spellcheck="false" placeholder="[Kıta]\nAm          F\nSözün ilk satırı buraya\nC           G\nİkinci satır\n\n[Nakarat]\n[C]Ya da akorları [G]köşeli parantezle yaz">${sbEsc(t.txt || "")}</textarea></label>\n  <details class="sbhelp"><summary>Nasıl yazılır?</summary><p class="fd">Akorları sözün üstündeki satıra, çalınacağı hecenin hizasına yaz; alttaki söz satırıyla eşleşir. Ya da akoru sözün içine köşeli parantezle koy: <code>[Am]Söz [F]devam</code>. <code>[Nakarat]</code> ya da <code>Nakarat:</code> gibi satırlar bölüm başlığı olur. Yalnız akorlardan oluşan satır (giriş, ara) tek başına da yazılabilir. Akor adları: C, Am, G7, Cmaj7, Dsus4, F♯m, B♭, D/F♯ gibi; ♯ yerine #, ♭ yerine b yazabilirsin.</p></details>\n  <div class="actions" style="margin-top:12px"><button class="play" data-sb="save" data-sbid="${t.id || ""}">Kaydet</button><button class="ghost" data-sb="cancel" data-sbid="${t.id || ""}">Vazgeç</button>${t.id && sbGet(t.id) ? `<button class="ghost sbdel" data-sb="del" data-sbid="${t.id}">Sil</button>` : ""}</div></section>`;
}
function sbSongUI(t) {
  const e = t.tr || 0,
    a = st.sbFs || 17,
    n = sbChordsIn(t.txt),
    i = sbSharp(t.txt, e);
  let r = `<div class="sbbar"><button class="ghost sm" data-sb="list">‹ Defter</button><button class="ghost sm" data-sb="edit" data-sbid="${t.id}">Düzenle</button></div>`;
  return (
    (r += `<h2 class="sbtitle">${sbEsc(t.t || "Adsız şarkı")}</h2>${t.a || t.capo ? `<p class="fd sbmeta">${[t.a ? sbEsc(t.a) : "", t.capo ? `<b>Kapo ${t.capo}. perdede</b>` : ""].filter(Boolean).join(" · ")}</p>` : ""}`),
    (r += `<div class="sbctl"><div class="spdst"><span>Ton</span><div><button class="nav sm" data-sbtr="-1" aria-label="Yarım ses pes">−</button><b>${e > 0 ? "+" : ""}${e}</b><button class="nav sm" data-sbtr="1" aria-label="Yarım ses tiz">+</button></div></div>\n    <div class="spdst"><span>Yazı</span><div><button class="nav sm" data-sbfs="-1" aria-label="Yazıyı küçült">A−</button><b>${a}</b><button class="nav sm" data-sbfs="1" aria-label="Yazıyı büyüt">A+</button></div></div>\n    <div class="spdst"><span>Kaydırma hızı</span><div><button class="nav sm" data-sbspd="-1" aria-label="Yavaşlat">−</button><b>${st.sbSpd || 4}</b><button class="nav sm" data-sbspd="1" aria-label="Hızlandır">+</button></div></div>\n    <button class="play" id="sbAuto" data-sb="auto">${SB.on ? "■ Durdur" : PLAY_ICON + "Kaydır"}</button></div>`),
    e &&
      (r += `<p class="tnote" style="margin:6px 0 0">Akorlar ${Math.abs(e)} yarım ses ${e > 0 ? "tize" : "pese"} taşındı. <button class="link" data-sbtr="0">Yazıldığı tona dön</button></p>`),
    n.length &&
      (r += `<div class="sbchords">${n
        .map((t) => {
          const a = sbParse(t),
            n = sbChordObj(a, e, i),
            r = n ? voicings(n)[0] : null,
            s = sbSpell(a, e, i);
          return `<button class="sbdia" data-sbch="${sbEsc(t)}" aria-label="${sbEsc(s)} akorunu çal">${r ? diagram(n, r, !0) : '<span class="sbnod">şema yok</span>'}<b>${sbEsc(s)}</b></button>`;
        })
        .join("")}</div>`),
    (r += `<div class="sbsong" style="font-size:${a}px">${sbRender(t)}</div>`),
    (r +=
      '<p class="hint">Bir akora dokununca sesini duyarsın. Ton düğmeleri akorları yarım ses kaydırır; kaydedilir ve bu şarkı her açıldığında o tonda gelir.</p>'),
    r
  );
}
function sbUI() {
  if (st.sbEdit)
    return sbEditUI({
      ...("new" === st.sbEdit
        ? { t: "", a: "", capo: 0, txt: "" }
        : sbGet(st.sbEdit) || { t: "", a: "", capo: 0, txt: "" }),
      id: "new" === st.sbEdit ? null : st.sbEdit,
    });
  const t = st.sbId && sbGet(st.sbId);
  return t ? sbSongUI(t) : sbListUI();
}
function sbClick(t, e) {
  if (void 0 !== e.sbch) {
    const t = sbGet(st.sbId),
      a = sbParse(e.sbch),
      n = a && sbChordObj(a, (t && t.tr) || 0),
      i = n && voicings(n)[0];
    return (
      i
        ? (ac(), strum(i.frets))
        : toast(a ? "Bu akorun şeması yok" : "Akor adı tanınmadı"),
      "stop"
    );
  }
  if (e.sbopen)
    return (
      sbStop(),
      (st.sbId = e.sbopen),
      (st.sbEdit = null),
      saveUI(),
      window.scrollTo({ top: 0 }),
      !0
    );
  if (void 0 !== e.sbtr) {
    const t = sbGet(st.sbId);
    return (
      t &&
        ((t.tr = "0" === e.sbtr ? 0 : (((t.tr || 0) + +e.sbtr + 18) % 12) - 6),
        sbPut(t)),
      !0
    );
  }
  if (e.sbfs)
    return (
      (st.sbFs = Math.max(13, Math.min(28, (st.sbFs || 17) + +e.sbfs))),
      saveUI(),
      !0
    );
  if (e.sbspd)
    return (
      (st.sbSpd = Math.max(1, Math.min(10, (st.sbSpd || 4) + +e.sbspd))),
      saveUI(),
      !0
    );
  const a = e.sb;
  if (!a) return !1;
  if ("auto" === a) return (SB.on ? sbStop() : sbStart(), "stop");
  if ("list" === a)
    return (
      sbStop(),
      (st.sbId = null),
      (st.sbEdit = null),
      saveUI(),
      window.scrollTo({ top: 0 }),
      !0
    );
  if ("new" === a)
    return (sbStop(), (st.sbEdit = "new"), window.scrollTo({ top: 0 }), !0);
  if ("edit" === a)
    return (sbStop(), (st.sbEdit = e.sbid), window.scrollTo({ top: 0 }), !0);
  if ("ex" === a) {
    const t = { ...SB_EX, id: "s" + Date.now().toString(36), ex: 1 };
    return (
      sbPut(t),
      (st.sbId = t.id),
      saveUI(),
      window.scrollTo({ top: 0 }),
      !0
    );
  }
  if ("cancel" === a)
    return (
      (st.sbEdit = null),
      e.sbid || (st.sbId = null),
      window.scrollTo({ top: 0 }),
      !0
    );
  if ("save" === a) {
    const t = (t) => document.getElementById(t),
      a = (t("sbT").value || "").trim(),
      n = t("sbX").value || "";
    if (!a && !n.trim()) return (toast("Şarkı adı ya da içerik yaz"), "stop");
    const i = e.sbid ? sbGet(e.sbid) : null,
      r = {
        ...(i || { tr: 0 }),
        id: i ? i.id : "s" + Date.now().toString(36),
        t: a || "Adsız şarkı",
        a: (t("sbA").value || "").trim(),
        capo: Math.max(0, Math.min(12, parseInt(t("sbC").value, 10) || 0)),
        txt: n,
      };
    return (
      sbPut(r),
      (st.sbEdit = null),
      (st.sbId = r.id),
      saveUI(),
      toast("Kaydedildi"),
      window.scrollTo({ top: 0 }),
      !0
    );
  }
  if ("del" === a) {
    const t = sbGet(e.sbid);
    return (
      t &&
        confirm(`"${t.t}" silinsin mi? Bu geri alınamaz.`) &&
        (sbSaveAll(sbAll().filter((e) => e.id !== t.id)),
        (st.sbEdit = null),
        (st.sbId = null),
        saveUI(),
        toast("Silindi")),
      !0
    );
  }
  return !1;
}
const PR_KEYS = [
    [9, "A"],
    [4, "E"],
    [7, "G"],
    [0, "C"],
    [2, "D"],
  ],
  PR_LV = {
    bas: {
      n: "Başlangıç",
      bpm: "60–70",
      scales: [
        ["minp", 1],
        ["minp", 2],
        ["majp", 1],
        ["minp", 1],
        ["minp", 5],
      ],
      pairs: [
        ["C", "G"],
        ["G", "D"],
        ["Am", "Em"],
        ["C", "Am"],
        ["G", "Em"],
        ["E", "A"],
        ["D", "A"],
        ["D", "Em"],
      ],
      riffs: ["pent1", "rock", "turku", "boogie", "hicaz"],
      strums: [0, 1, 2, 3, 5],
    },
    orta: {
      n: "Orta",
      bpm: "80–100",
      scales: [
        ["minp", 3],
        ["blues", 1],
        ["major", 2],
        ["dorian", 1],
        ["minp", 4],
        ["majp", 3],
        ["minor", 1],
      ],
      pairs: [
        ["C", "F"],
        ["G", "C", "D"],
        ["C", "Am", "F", "G"],
        ["Am", "Dm", "E"],
        ["D", "A", "Bm", "G"],
        ["E", "A", "B7"],
      ],
      riffs: ["funk", "arp", "boogie", "hicaz", "pent1", "turku"],
      strums: [2, 6, 7, 9, 10, 3],
    },
  },
  PR_MINS = {
    10: { warm: 2, scale: 3, chord: 2, riff: 3 },
    20: { warm: 2, scale: 4, chord: 3, strum: 3, riff: 5, speed: 3 },
    30: { warm: 3, scale: 5, chord: 4, strum: 4, riff: 7, speed: 4, notes: 3 },
  };
function prToday(t) {
  const e = t || new Date();
  return (
    e.getFullYear() +
    "-" +
    String(e.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(e.getDate()).padStart(2, "0")
  );
}
function prSeed(t) {
  let e = 2166136261;
  for (const a of t) ((e ^= a.charCodeAt(0)), (e = Math.imul(e, 16777619)));
  return e >>> 0;
}
function prPick(t, e, a) {
  return t[prSeed(e + "|" + a) % t.length];
}
function prLvl() {
  return "orta" === st.prLvl ? "orta" : "bas";
}
function prMin() {
  return [10, 20, 30].includes(+st.prMin) ? +st.prMin : 20;
}
function prLog() {
  try {
    const t = JSON.parse(localStorage.getItem("pracLog") || "{}");
    return t && "object" == typeof t ? t : {};
  } catch (t) {
    return {};
  }
}
function prSave(t) {
  const e = Object.keys(t).sort();
  for (; e.length > 180;) delete t[e.shift()];
  try {
    localStorage.setItem("pracLog", JSON.stringify(t));
  } catch (t) {}
}
function prRiffName(t) {
  const e = rfAll().find((e) => e.id === t);
  return e ? e.n : t;
}
function prPlan(t) {
  t = t || prToday();
  const e = prLvl(),
    a = PR_LV[e],
    n = PR_MINS[prMin()],
    [i, r] = prPick(a.scales, t, "sc"),
    [s, l] = prPick(PR_KEYS, t, "key"),
    o = { ...SCALES[i], name: SCALES[i].name.replace(/ gam(ı)?$/, "") },
    d = prPick(a.pairs, t, "ch"),
    c = prPick(a.riffs, t, "rf"),
    u = prPick(a.strums, t, "sp"),
    m = STRUMS[u] || STRUMS[0],
    p = [],
    k = (t, e, a, i, r) => {
      n[t] && p.push({ id: t, min: n[t], t: a, dsc: i, go: r });
    };
  return (
    k(
      "warm",
      0,
      "Isınma: kromatik 1-2-3-4",
      "Her perdeye bir parmak, yavaş ve temiz. " +
        ("bas" === e
          ? "Saymaya alışmak için metronomla."
          : "Hızı tur tur artır."),
      "warm",
    ),
    k(
      "scale",
      0,
      `Gam: ${l} ${o.name}, kutu ${r}`,
      `Kutuyu aşağıdan yukarı, sonra geri çal. Kökleri (1) söyleyerek çal; ${a.bpm} BPM civarı.`,
      "scale",
    ),
    k(
      "chord",
      0,
      `Akor geçişi: ${d.join(" – ")}`,
      "Akorlar arasında gidip gel; bir dakikada kaç temiz geçiş yaptığına bak.",
      "chord",
    ),
    k(
      "strum",
      0,
      `Ritim: ${m.n}`,
      m.tip || "Kalıbı metronomla, önce yavaş çal.",
      "strum",
    ),
    k(
      "riff",
      0,
      `Riff: ${prRiffName(c)}`,
      "Yavaştan başla, temiz çaldıkça hızlansın. Mikrofon açıksa her nota dinlenir.",
      "riff",
    ),
    k(
      "speed",
      0,
      `Hız: ${l} ${o.name}`,
      "Hız antrenöründe aynı gamı metronom adım adım hızlanırken çal; temiz çalabildiğin en yüksek tempoyu kaydet.",
      "speed",
    ),
    k(
      "notes",
      0,
      "Sapta notaları bul",
      "Klavye haritası alıştırması: gösterilen notayı sapta bul. Her gün birkaç dakika, harfleri ezberlemeden öğrenirsin.",
      "notes",
    ),
    {
      day: t,
      lv: e,
      min: prMin(),
      items: p,
      cfg: { scId: i, box: r, kpc: s, kn: l, pair: d, rid: c, si: u },
    }
  );
}
function prDay(t) {
  return prLog()[t] || null;
}
function prDone(t) {
  const e = prDay(t);
  return new Set(e && Array.isArray(e.done) ? e.done : []);
}
function prToggle(t) {
  const e = prPlan(),
    a = prLog(),
    n = a[e.day] || { done: [] },
    i = new Set(n.done || []);
  return (
    i.has(t) ? i.delete(t) : i.add(t),
    (a[e.day] = {
      lvl: e.lv,
      min: e.min,
      n: e.items.length,
      done: [...i].filter((t) => e.items.some((e) => e.id === t)),
    }),
    prSave(a),
    a[e.day]
  );
}
function prComplete(t) {
  return !!t && t.n > 0 && Array.isArray(t.done) && t.done.length >= t.n;
}
function prStreak() {
  const t = prLog(),
    e = new Date();
  let a = 0;
  prComplete(t[prToday(e)]) || e.setDate(e.getDate() - 1);
  for (let n = 0; n < 400 && prComplete(t[prToday(e)]); n++)
    (a++, e.setDate(e.getDate() - 1));
  return a;
}
function prGo(t, e) {
  const a = e.cfg;
  if ("warm" === t.go)
    return (
      (st.rfId = "krom"),
      (st.rfA = 1),
      (st.rfB = null),
      void goTab("riff", !0)
    );
  if ("riff" === t.go)
    return (
      (st.rfId = a.rid),
      (st.rfA = 1),
      (st.rfB = null),
      void goTab("riff", !0)
    );
  if ("scale" === t.go || "speed" === t.go) {
    const e = ROOTS[a.kpc];
    return (
      (st.root = { l: e.l, a: e.a }),
      (st.scale = a.scId),
      (st.gv = "box"),
      (st.box = String(a.box)),
      (st.gkScope = "sel"),
      void ("speed" === t.go
        ? ((st.spdWhat = "scale"), goTab("hiz", !0))
        : goTab("gam", !0))
    );
  }
  if ("chord" === t.go) {
    try {
      st.ctCh = a.pair.map(ctParse);
    } catch (t) {}
    return ((CT.res = null), void goTab("gecis", !0));
  }
  return "strum" === t.go
    ? ((st.pat2 = a.si), void goTab("strum", !0))
    : "notes" === t.go
      ? ((st.ms = "quiz"), void goTab("map", !0))
      : void 0;
}
const HM_ICON = {
    akor: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4v16M10 4v16M15 4v16M20 4v16M5 4h15M5 9h15M5 14h15" stroke="currentColor" stroke-width="1.5" fill="none"/><circle cx="10" cy="11.5" r="2" fill="currentColor"/><circle cx="15" cy="6.5" r="2" fill="currentColor"/><circle cx="20" cy="16.5" r="2" fill="currentColor"/></svg>',
    teori:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5l11-2v13" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linejoin="round"/><circle cx="6.5" cy="18" r="2.6" fill="currentColor"/><circle cx="17.5" cy="16" r="2.6" fill="currentColor"/></svg>',
    cal: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M10 8.2v7.6l6-3.8z" fill="currentColor"/></svg>',
    arac: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5.5a4 4 0 0 0 4.9 4.9l-9.9 9.9a2.1 2.1 0 0 1-3-3l9.9-9.9a4 4 0 0 1-1.9-1.9z" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linejoin="round"/></svg>',
  },
  HM_PICK = {
    akor: ["voicing", "finder", "caged", "famous"],
    teori: ["temel", "map", "gam", "cof", "armoni"],
    cal: ["pratik", "defter", "riff", "looper", "dinle", "fxlab"],
    arac: ["tuner", "tun", "setup"],
  };
function homeUI() {
  const t = st.lastTab && "home" !== st.lastTab ? st.lastTab : null;
  let e = `<section class="card hmhero"><div class="hmlogo">${LOGO_SVG}</div><div class="hmtx"><h1>mizrapp</h1><p class="hmtag">Gitar için hepsi bir arada, ücretsiz çalışma aracı</p><p class="fd">Akorlar ve basışlar, tuner, sap ve teori, günlük pratik, riff ve şarkı defteri, looper, efektler ve gitar bakımı. Tarayıcıda çalışır, ana ekrana eklenince internetsiz de açılır.</p>\n  <div class="hmcta">${t ? `<button class="play" data-gotab="${t}">${PLAY_ICON}Devam et: ${navFind(t).n}</button>` : `<button class="play" data-gotab="voicing">${PLAY_ICON}Akorlarla başla</button>`}<button class="ghost" data-gotab="tuner">${FAV_ICON.tuner}Tuner</button><button class="ghost" data-gotab="pratik">Günlük pratik</button></div></div></section>`;
  try {
    const t = prPlan(),
      a = prDone(t.day),
      n = t.items.filter((t) => a.has(t.id)).length,
      i = t.items.length,
      r = prStreak(),
      s = sbAll().length,
      l = i ? Math.round((100 * n) / i) : 0;
    e += `<section class="card hmtoday"><div class="hmth"><h2 class="sub">Bugün</h2><button class="link" data-gotab="pratik">Planı aç ›</button></div>\n    <div class="hmstats"><div><b>${n}/${i}</b><small>günlük pratik</small></div><div><b>${r}</b><small>gün üst üste</small></div><div><b>${s}</b><small>şarkı defterinde</small></div></div>\n    <div class="prbar" role="progressbar" aria-valuenow="${l}" aria-valuemin="0" aria-valuemax="100" aria-label="Bugünkü ilerleme"><i style="width:${l}%"></i></div></section>`;
  } catch (t) {}
  return (
    (e += '<h2 class="sub hmsec">Bölümler</h2><div class="hmgrid">'),
    NAV.forEach((t) => {
      const a = HM_PICK[t.g] || [],
        n = t.items.length - a.length;
      e += `<section class="card hmg hm-${t.g}"><button class="hmgh" data-gotab="${t.items[0][0]}"><span class="hmic">${HM_ICON[t.g] || ""}</span><span><b>${t.n}</b><small>${t.d}</small></span></button>\n    <div class="hmchips">${a.map((t) => `<button class="chip" data-gotab="${t}">${navFind(t).n}</button>`).join("")}${n > 0 ? `<button class="chip more" data-hmmore="${t.g}">+${n} bölüm</button>` : ""}</div></section>`;
    }),
    (e += `</div><div class="hmstart"><span class="pick-label">Uygulama açılınca</span><div class="seg" role="group" aria-label="Uygulama açılınca"><button data-hmstart="home" aria-pressed="${"home" === st.startPg}">Ana sayfa</button><button data-hmstart="last" aria-pressed="${"home" !== st.startPg}">Kaldığım yer</button></div></div><p class="hint hmfoot">Menü (☰) bütün bölümleri listeler; sık kullandığın üç bölümü menüdeki ＋ ile üst çubuğa ekleyebilirsin. Logoya dokununca bu sayfaya dönersin. <button class="link" data-about="1">Hakkında</button> · <a href="kosullar.html" target="_blank" rel="noopener">Kullanım koşulları</a> · <a href="gizlilik.html" target="_blank" rel="noopener">Gizlilik</a> · <a href="claude.html" target="_blank" rel="noopener">Claude için Mizrapp</a></p>`),
    (e += katkiUI()),
    e
  );
}
function prUI() {
  const t = prPlan(),
    e = prDone(t.day),
    a = t.items.filter((t) => e.has(t.id)).length,
    n = t.items.length,
    i = prStreak(),
    r = prLog(),
    s = t.items.find((t) => !e.has(t.id));
  let l =
    '<p class="hint" style="margin:0 0 12px">Her gün aynı sırayla kısa bir çalışma: ısın, gam, akor geçişi, ritim, riff. Plan güne göre değişir; bugünün planı gün boyu aynı kalır. Bir maddeye dokununca ilgili bölüm o ayarla açılır, işin bitince "← Geri" ile buraya dön ve işaretle.</p>';
  ((l += `<div class="prset"><div><span class="pick-label">Seviye</span><div class="seg" role="group" aria-label="Seviye">${Object.entries(
    PR_LV,
  )
    .map(
      ([e, a]) =>
        `<button data-prlvl="${e}" aria-pressed="${t.lv === e}">${a.n}</button>`,
    )
    .join("")}</div></div>`),
    (l += `<div><span class="pick-label">Süre</span><div class="seg" role="group" aria-label="Süre">${[10, 20, 30].map((e) => `<button data-prmin="${e}" aria-pressed="${t.min === e}">${e} dk</button>`).join("")}</div></div></div>`));
  const o = n ? Math.round((100 * a) / n) : 0,
    d = [];
  {
    const t = new Date();
    t.setDate(t.getDate() - 6);
    for (let e = 0; e < 7; e++) {
      const a = prToday(t),
        n = r[a];
      (d.push({
        key: a,
        lab: ["Pz", "Pt", "Sa", "Ça", "Pe", "Cu", "Ct"][t.getDay()],
        st: prComplete(n)
          ? "full"
          : n && n.done && n.done.length
            ? "part"
            : "none",
        today: 6 === e,
      }),
        t.setDate(t.getDate() + 1));
    }
  }
  return (
    (l += `<section class="card prtop"><div class="prprog"><div><b class="prbig">${a}/${n}</b><small>bugün bitti</small></div><div><b class="prbig">${i}</b><small>gün üst üste</small></div></div>`),
    (l += `<div class="prbar" role="progressbar" aria-valuenow="${o}" aria-valuemin="0" aria-valuemax="100" aria-label="Bugünkü ilerleme"><i style="width:${o}%"></i></div>`),
    (l += `<div class="prweek" aria-label="Son 7 gün">${d.map((t) => `<span class="prd ${t.st}${t.today ? " today" : ""}" title="${t.key}"><i></i>${t.lab}</span>`).join("")}</div>`),
    (l +=
      a === n && n
        ? '<p class="fd prok">Bugünün planı tamam. Yarın yeni bir plan seni bekliyor.</p>'
        : s
          ? `<button class="play prnext" data-prgo="${s.id}">${PLAY_ICON}Sıradaki: ${s.t.replace(/:.*/, "")}</button>`
          : ""),
    (l += "</section>"),
    (l += `<div class="prlist">${t.items
      .map((t, a) => {
        const n = e.has(t.id);
        return `<div class="pritem${n ? " prok2" : ""}${s && s.id === t.id ? " cur" : ""}">\n    <button class="prchk" data-prdone="${t.id}" aria-pressed="${n}" aria-label="${t.t}: ${n ? "bitti, geri al" : "bitti olarak işaretle"}">${n ? "✓" : a + 1}</button>\n    <div class="prtx"><b>${t.t}</b><span class="prmin">${t.min} dk</span><p class="fd">${t.dsc}</p></div>\n    <button class="ghost sm prgo" data-prgo="${t.id}" aria-label="${t.t}: aç">Aç ›</button></div>`;
      })
      .join("")}</div>`),
    (l += `<p class="hint">Toplam yaklaşık ${t.items.reduce((t, e) => t + e.min, 0)} dakika. Seri, planın tamamını bitirdiğin günleri sayar; bir gün atlarsan sıfırdan başlar.</p>`),
    l
  );
}
function prClick(t, e) {
  if (e.prlvl) return ((st.prLvl = e.prlvl), saveUI(), !0);
  if (e.prmin) return ((st.prMin = +e.prmin), saveUI(), !0);
  if (e.prdone)
    return (
      prComplete(prToggle(e.prdone)) &&
        toast("Bugünün planı tamam. Eline sağlık!"),
      !0
    );
  if (e.prgo) {
    const t = prPlan(),
      a = t.items.find((t) => t.id === e.prgo);
    return (a && (prGo(a, t), saveUI()), "stop");
  }
  return !1;
}
const SPD = { bars: 0, max: 0, reached: !1, hold: !1, lastBar: 0 };
function spdDefaults() {
  (st.spdWhat || (st.spdWhat = "free"),
    st.spdStart || (st.spdStart = 60),
    st.spdTarget || (st.spdTarget = 120),
    st.spdStep || (st.spdStep = 5),
    st.spdEvery || (st.spdEvery = 2),
    st.spdSub || (st.spdSub = 2));
}
function spdKey() {
  if ("scale" === st.spdWhat) {
    const t = scaleData();
    return spdKuOK() && "ku" === st.gv
      ? "Gam: " +
          t.name +
          ", " +
          (st.ks && "all" !== st.ks ? KU[+st.ks - 1].short : "kare–üçgen")
      : "Gam: " +
          t.name +
          (st.box && "all" !== st.box && "off" !== st.box
            ? `, kutu ${st.box}`
            : "");
  }
  return "strum" === st.spdWhat
    ? "Ritim: " + curStrum().n + " (" + chord().sym + ")"
    : "Serbest çalışma";
}
function spdLog() {
  try {
    return JSON.parse(localStorage.getItem("spdLog") || "{}") || {};
  } catch (t) {
    return {};
  }
}
function spdRecord() {
  const t = spdKey(),
    e = spdLog(),
    a = e[t] || { best: 0, hist: [] };
  for (a.hist.push({ t: Date.now(), bpm: SPD.max }); a.hist.length > 30;)
    a.hist.shift();
  ((a.best = Math.max(a.best || 0, SPD.max)), (e[t] = a));
  try {
    localStorage.setItem("spdLog", JSON.stringify(e));
  } catch (t) {}
}
function spdBeats() {
  return (SIGS[st.sig] || SIGS["4/4"]).length;
}
function spdSched(t) {
  if ("strum" === st.spdWhat) {
    const e = rt.sbar || 0;
    return (strumSched(t), void ((rt.sbar || 0) !== e && spdBar(rt.next)));
  }
  const e = SIGS[st.sig] || SIGS["4/4"],
    a = st.spdSub || 1,
    n = e.length * a;
  rt.step %= n;
  const i = Math.floor(rt.step / a),
    r = rt.step % a;
  (click(t, 0 === r ? e[i] : -1),
    0 === r && rt.queue.push({ t: t, beat: i }),
    (rt.next += 60 / st.bpm / a),
    (rt.step = (rt.step + 1) % n),
    0 === rt.step && spdBar(rt.next));
}
function spdBar(t) {
  (SPD.bars++,
    !SPD.hold && SPD.bars % st.spdEvery === 0 && st.bpm < st.spdTarget
      ? ((st.bpm = Math.min(st.spdTarget, st.bpm + st.spdStep)),
        (SPD.max = Math.max(SPD.max, st.bpm)),
        st.bpm >= st.spdTarget && !SPD.reached
          ? ((SPD.reached = !0), rt.queue.push({ t: t, spd: 1, ding: 1 }))
          : rt.queue.push({ t: t, spd: 1 }))
      : rt.queue.push({ t: t, spd: 1 }));
}
function spdPaint(t) {
  const e = (t, e) => {
    const a = document.getElementById(t);
    a && (a.textContent = e);
  };
  (e("spdBpm", st.bpm), e("bpmVal", st.bpm), e("barBpm", st.bpm));
  const a = document.getElementById("spdProg");
  if (
    (a &&
      (a.style.width =
        Math.max(
          0,
          Math.min(
            100,
            ((st.bpm - st.spdStart) / Math.max(1, st.spdTarget - st.spdStart)) *
              100,
          ),
        ) + "%"),
    e(
      "spdNext",
      SPD.hold
        ? "Hız sabit"
        : st.bpm >= st.spdTarget
          ? "Hedefe ulaştın! Bu hızda çalmaya devam et."
          : `Sonraki artış: ${st.spdEvery - (SPD.bars % st.spdEvery)} ölçü sonra (+${st.spdStep})`,
    ),
    t)
  )
    try {
      tuDing();
    } catch (t) {}
}
function spdStartRun() {
  (spdDefaults(),
    (st.bpm = st.spdStart),
    (SPD.bars = 0),
    (SPD.max = st.bpm),
    (SPD.reached = !1),
    (SPD.hold = !1),
    startRt("spd"));
}
function spdStopRun() {
  "spd" === rt.on && (spdRecord(), stopRt());
}
function spdStepper(t, e, a, n, i, r) {
  return `<div class="spdst"><span>${e}</span><div><button class="nav sm" data-spdv="${t}|-${i}" aria-label="${e} azalt">−</button><b>${st[t]}${r || ""}</b><button class="nav sm" data-spdv="${t}|${i}" aria-label="${e} artır">+</button></div></div>`;
}
function spdKuOK() {
  return ["minp", "majp", "blues"].includes(st.scale) && uniformTuning();
}
function spdScaleUI(t) {
  const e = scaleData(),
    a = gkShape();
  let n = gkCard({ top: !0, bar: !1, chord: !1, dis: t });
  return (
    (n += `<p class="fd" style="margin:-4px 0 12px"><b>${e.name}${a ? (gkKu() ? ", " + KU[+st.ks - 1].n : `, kutu ${st.box}`) : ", tüm sap"}</b>: ${a ? "şekli aşağıdan yukarı, sonra yukarıdan aşağı çal." : "kutuları sırayla birbirine bağlayarak sapın bir ucundan öbürüne çal."}${t ? " Çalışırken seçimler kilitlidir." : ""}</p>`),
    n
  );
}
function spdUI() {
  spdDefaults();
  const t = "spd" === rt.on,
    e = spdKey(),
    a = spdLog()[e];
  let n =
    '<p class="hint" style="margin:0 0 12px">Bir şeyi hızlı çalmanın yolu, onu yavaşta temiz çalıp tempoyu azar azar artırmaktır. Başlangıç ve hedef hızı seç; metronom birkaç ölçüde bir kendiliğinden hızlanır. Temiz çalamadığın an "Zorlandım"a bas.</p>';
  return (
    (n += `<div class="chips" style="margin-bottom:12px">${[
      ["free", "Serbest (kendi egzersizin)"],
      ["scale", "Seçili gam"],
      ["strum", "Tıngırdatma kalıbı"],
    ]
      .map(
        ([e, a]) =>
          `<button data-spdwhat="${e}" aria-pressed="${st.spdWhat === e}" ${t ? "disabled" : ""}>${a}</button>`,
      )
      .join("")}</div>`),
    "scale" === st.spdWhat && (n += spdScaleUI(t)),
    "strum" === st.spdWhat &&
      (n += `<section class="card" style="margin-top:0"><h2 class="sub" style="margin:0 0 4px">${curStrum().n}</h2><p class="fd" style="margin:0">Akor: <b>${chord().sym}</b>. Kalıbı ve akoru Tıngırdatma ve Basışlar bölümlerinden seçebilirsin; uygulama kalıbı çalar, sen de birlikte çal. <button class="link" data-gotab="strum">Tıngırdatma'ya git</button></p></section>`),
    (n += `<section class="card"${"free" === st.spdWhat ? ' style="margin-top:0"' : ""}><div class="spdtop"><div><div class="spdbpm"><span id="spdBpm">${t ? st.bpm : st.spdStart}</span><small>BPM</small></div><p class="fd" id="spdNext" style="margin:0">${t ? "" : "Başlatınca metronom " + st.spdStart + " BPM'den başlar."}</p></div><button class="play" id="spdBtn">${t ? "Durdur" : PLAY_ICON + "Başlat"}</button></div>`),
    (n += `<div class="spdrange"><span>${st.spdStart}</span><div class="dnlvl wide" style="margin:0"><i id="spdProg" style="width:${t ? Math.max(0, Math.min(100, ((st.bpm - st.spdStart) / Math.max(1, st.spdTarget - st.spdStart)) * 100)) : 0}%"></i></div><span>${st.spdTarget}</span></div>`),
    "strum" !== st.spdWhat &&
      (n += `<div class="beats" style="margin-top:10px">${(SIGS[st.sig] || SIGS["4/4"]).map((t, e) => `<span id="beat${e}" class="${2 === t ? "acc" : 1 === t ? "acc2" : ""}">${e + 1}</span>`).join("")}</div>`),
    t
      ? (n += `<div class="actions" style="justify-content:center"><button class="ghost" data-spd="hard">Zorlandım (−${2 * st.spdStep})</button><button class="ghost" data-spd="hold" aria-pressed="${SPD.hold}">${SPD.hold ? "Artırmaya devam et" : "Bu hızda kal"}</button></div>`)
      : ((n += `<div class="spdset">${spdStepper("spdStart", "Başlangıç", 30, 200, 5, " BPM")}${spdStepper("spdTarget", "Hedef", 40, 240, 5, " BPM")}${spdStepper("spdStep", "Artış", 1, 10, 1, " BPM")}${spdStepper("spdEvery", "Her", 1, 8, 1, " ölçüde")}</div>`),
        "strum" !== st.spdWhat &&
          (n += `<div class="row" style="margin:10px 0 0"><span class="pick-label" style="margin:0">Vuruş başına nota:</span><div class="seg">${[
            [1, "1"],
            [2, "2"],
            [3, "3 (triole)"],
            [4, "4"],
          ]
            .map(
              ([t, e]) =>
                `<button data-spdsub="${t}" aria-pressed="${st.spdSub === t}">${e}</button>`,
            )
            .join(
              "",
            )}</div></div><p class="fd" style="margin:4px 0 0">Gam çalarken vuruş başına 2 ya da 4 nota seç; ara tıklar her notanın yerini gösterir.</p>`)),
    (n += "</section>"),
    (n += `<section class="card"><h2 class="sub" style="margin:0 0 4px">Kayıtların</h2><p class="fd" style="margin:0 0 6px"><b>${e}</b></p>`),
    (n +=
      a && a.hist.length
        ? `<p class="fd" style="margin:0">En yüksek hız: <b>${a.best} BPM</b>. Son denemeler: ${a.hist
            .slice(-6)
            .map(
              (t) =>
                `${t.bpm} (${new Date(t.t).toLocaleDateString("tr-TR", { day: "numeric", month: "short" })})`,
            )
            .join(" · ")}</p>`
        : '<p class="fd" style="margin:0">Henüz kayıt yok. Durdurduğunda ulaştığın en yüksek hız buraya kaydedilir.</p>'),
    (n += "</section>"),
    n
  );
}
function spdClick(t, e) {
  if ("spdBtn" === t.id)
    return ("spd" === rt.on ? spdStopRun() : spdStartRun(), "stop");
  if (e.spdwhat) return ((st.spdWhat = e.spdwhat), !0);
  if (e.spdsub) return ((st.spdSub = +e.spdsub), !0);
  if (e.spdv) {
    const [t, a] = e.spdv.split("|"),
      n = {
        spdStart: [30, 200],
        spdTarget: [40, 240],
        spdStep: [1, 10],
        spdEvery: [1, 8],
      }[t];
    return (
      (st[t] = Math.max(n[0], Math.min(n[1], st[t] + +a))),
      "spdStart" === t &&
        st.spdTarget <= st.spdStart &&
        (st.spdTarget = Math.min(240, st.spdStart + 5)),
      "spdTarget" === t &&
        st.spdTarget <= st.spdStart &&
        (st.spdStart = Math.max(30, st.spdTarget - 5)),
      !0
    );
  }
  return "hard" === e.spd
    ? ((st.bpm = Math.max(st.spdStart, st.bpm - 2 * st.spdStep)),
      (SPD.bars = 0),
      (SPD.reached = !1),
      spdPaint(),
      "stop")
    : "hold" === e.spd &&
        ((SPD.hold = !SPD.hold),
        t.setAttribute("aria-pressed", SPD.hold),
        (t.textContent = SPD.hold ? "Artırmaya devam et" : "Bu hızda kal"),
        spdPaint(),
        "stop");
}
const HEAD_ROOT = new Set(["sum", "jam"]),
  HEAD_NONE = new Set([
    "home",
    "pratik",
    "defter",
    "temel",
    "gam",
    "finder",
    "famous",
    "cof",
    "imza",
    "yildiz",
    "riff",
    "ritim",
    "tuner",
    "tun",
    "setup",
    "fxlab",
    "looper",
    "armoni",
    "dinle",
    "backing",
    "gecis",
    "hiz",
  ]),
  MAP_HEAD = {
    notes: "none",
    ref: "none",
    shape: "none",
    quiz: "none",
    uni: "root",
    oct: "root",
    tri: "root",
    prog: "root",
  };
function headMode(t) {
  return "map" === t
    ? MAP_HEAD[st.ms] || "none"
    : "triad" === t
      ? "root"
      : HEAD_NONE.has(t)
        ? "none"
        : HEAD_ROOT.has(t)
          ? "root"
          : "full";
}
function rootsHTML() {
  return `<div class="roots">${ROOTS.map((t, e) => rootBtn(e, "data-root", pcOf(st.root) === e)).join("")}</div>`;
}
let renderedTab = null;
const QUICK = new Set(["tun", "ritim", "tuner", "looper"]),
  FAV_MAX = 3,
  FAV_DEF = ["looper", "ritim", "tuner"];
st.favs = FAV_DEF.slice();
const FAV_ICON = {
    ritim:
      '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7.5 2.5h5l3.5 15h-12z" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linejoin="round"/><path d="M10 14 14.5 4.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M5.2 12.5h9.6" stroke="currentColor" stroke-width="1.4"/></svg>',
    tuner:
      '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7 2v7a3 3 0 0 0 6 0V2M10 12v6M7.5 18h5" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg>',
    looper: LOOP_ICON,
  },
  FAV_SHORT = {
    tun: "Akort",
    ritim: "Ritim",
    temel: "Temel bilgi",
    imza: "Diyez/bemol",
    shapes: "Akor haritası",
    map: "Klavye haritası",
  };
function favName(t) {
  return FAV_SHORT[t] || navFind(t).n;
}
function favAlt(t) {
  return "looper" === t
    ? lpActive()
    : "ritim" === t
      ? "met" === rt.on || "drum" === rt.on
      : "tun" === t && isAltTuning();
}
function quickSync() {}
function topbarUI() {
  let t = '<div class="topbar fbar">';
  return (
    st.favs.length < 3 &&
      (t +=
        '<button class="tool favadd" data-favadd="1" aria-label="Sık kullanılanlara kısayol ekle" title="Menüde bir bölümün yanındaki ＋ ile ekle"><b aria-hidden="true">＋</b><span class="tl">Kısayol</span></button>'),
    st.favs.forEach((e) => {
      t += `<button class="tool fav${st.tab === e ? " on" : ""}${favAlt(e) ? " alt" : ""}" data-quick="${e}" title="${navFind(e).n}">${FAV_ICON[e] || ""}<span class="tl">${favName(e)}</span></button>`;
    }),
    t + "</div>"
  );
}
function favTip(t) {
  const e = t.closest(".ditem");
  if (!e) return;
  const a = e.querySelector(".dfavtip");
  a && a.remove();
  const n = document.createElement("span");
  ((n.className = "dfavtip"),
    n.setAttribute("role", "status"),
    (n.textContent =
      "Sık kullanılanlara en fazla 3 seçim yapabilirsin. Önce birini çıkar (✓)."),
    e.appendChild(n),
    setTimeout(() => n.remove(), 3200));
}
function drRe() {
  const t = document.querySelector("#drawer .dbody"),
    e = t ? t.scrollTop : 0;
  drawerRender();
  const a = document.querySelector("#drawer .dbody");
  a && (a.scrollTop = e);
}
function favSet(t, e) {
  ((st.favs = t), quickSync(), saveUI(), drRe(), render(), e && toast(e));
}
function favToggle(t, e) {
  const a = navFind(t).n;
  st.favs.includes(t)
    ? favSet(
        st.favs.filter((e) => e !== t),
        a + " kısayollardan çıkarıldı",
      )
    : st.favs.length >= 3
      ? e && favTip(e)
      : favSet([t, ...st.favs], a + " kısayollara eklendi");
}
function favMove(t, e) {
  const a = st.favs.filter((e) => e !== t);
  ((e = Math.max(0, Math.min(a.length, e))),
    a.splice(e, 0, t),
    a.join() !== st.favs.join() && favSet(a));
}
function favAddHint() {
  ((st.gopen = {}),
    NAV.forEach((t) => (st.gopen[t.g] = !0)),
    isWide() || !document.body.classList.contains("dopen")
      ? isWide()
        ? drRe()
        : navOpen()
      : drRe(),
    toast(
      isWide()
        ? "Soldaki menüde bir bölümün yanındaki ＋ ile ekle"
        : "Bir bölümün yanındaki ＋ ile sık kullanılanlara ekle",
    ));
}
function themeNext() {
  const t = THEMES.findIndex((t) => t[0] === st.theme);
  ((st.theme = THEMES[(t + 1) % THEMES.length][0]),
    applyTheme(),
    toast("Görünüm: " + THEME_HINT[st.theme]));
}
const UI_KEYS = [
  "drsK",
  "rsp",
  "startPg",
  "lastTab",
  "favs",
  "sbId",
  "sbFs",
  "sbSpd",
  "prLvl",
  "prMin",
  "nkvT",
  "nkvP",
  "gkMode",
  "gkLab",
  "gkScope",
  "gkSub",
  "gkBpm",
  "gkLoop",
  "gkClick",
  "gkCs",
  "ctMic",
  "tab",
  "prevTab",
  "baseTab",
  "root",
  "type",
  "scale",
  "gv",
  "ks",
  "box",
  "fmode",
  "mode",
  "rs",
  "ss",
  "ms",
  "key",
  "jam",
  "jscale",
  "abox",
  "shm",
  "tmode",
  "vi",
  "gt",
  "rad",
  "scl",
  "pu",
  "fxs",
  "fxg",
  "lpBars",
  "dnMode",
  "dnReg",
  "dnView",
  "dnSens",
  "dnAsk",
  "lpLat",
  "tuHead",
  "inView",
  "tuAuto",
  "tuSel",
  "tuDing",
  "lefty",
  "wake",
  "ctCh",
  "ctDur",
  "ctSnd",
  "jcCard",
  "jcBackTo",
  "rfId",
  "rfA",
  "rfB",
  "rfMic",
  "rfMet",
  "rfGuide",
  "rfPct",
  "rfStep",
  "rfEvery",
  "rfTgt",
  "rfBpmCur",
  "imKey",
  "ysKey",
  "ysFrom",
  "ysTo",
  "ysMode",
  "ysZoom",
  "fnotes",
  "fany",
  "fgrp",
  "fkey",
  "spdWhat",
  "spdStart",
  "spdTarget",
  "spdStep",
  "spdEvery",
  "spdSub",
  "ntm",
  "ntc",
  "nta",
  "viMem",
  "tms",
  "tmClef",
  "tmLab",
  "tmCnt",
];
function saveUI() {
  try {
    const t = {};
    (UI_KEYS.forEach((e) => {
      void 0 !== st[e] && (t[e] = st[e]);
    }),
      localStorage.setItem("ui", JSON.stringify(t)));
  } catch (t) {}
}
function restoreUI() {
  let t;
  try {
    t = JSON.parse(localStorage.getItem("ui") || "{}") || {};
  } catch (t) {
    return;
  }
  const e = new Set(NAV.flatMap((t) => t.items.map((t) => t[0])));
  e.add("home");
  const a = (t) =>
    t &&
    Number.isInteger(t.l) &&
    t.l >= 0 &&
    t.l < 7 &&
    Number.isInteger(t.a) &&
    Math.abs(t.a) <= 2;
  (UI_KEYS.forEach((n) => {
    const i = t[n];
    if (null != i)
      if ("tab" !== n && "prevTab" !== n && "baseTab" !== n && "lastTab" !== n)
        if ("root" !== n)
          if ("key" !== n)
            if ("type" !== n)
              if ("scale" !== n)
                if ("gt" !== n)
                  if ("rad" !== n)
                    if ("scl" !== n) {
                      if ("pu" !== n)
                        if ("ss" !== n)
                          if (["dnReg", "dnSens", "lpLat"].includes(n))
                            "number" == typeof i && isFinite(i) && (st[n] = i);
                          else if (
                            ["lefty", "wake", "ctSnd", "ctMic"].includes(n)
                          )
                            "boolean" == typeof i && (st[n] = i);
                          else if (
                            [
                              "ctDur",
                              "spdStart",
                              "spdTarget",
                              "spdStep",
                              "spdEvery",
                              "spdSub",
                            ].includes(n)
                          )
                            "number" == typeof i &&
                              isFinite(i) &&
                              i > 0 &&
                              i <= 300 &&
                              (st[n] = Math.round(i));
                          else if ("jcCard" !== n && "jcBackTo" !== n)
                            if ("rfId" !== n)
                              if (["rfA", "rfB"].includes(n))
                                Number.isInteger(i) &&
                                  i >= 1 &&
                                  i <= 99 &&
                                  (st[n] = i);
                              else if (["rfMic", "rfGuide"].includes(n))
                                "boolean" == typeof i && (st[n] = i);
                              else if ("rfMet" !== n)
                                if ("ntm" !== n)
                                  if ("ntc" !== n)
                                    if ("sbId" !== n)
                                      if ("sbFs" !== n)
                                        if ("sbSpd" !== n)
                                          if ("prLvl" !== n)
                                            if ("prMin" !== n) {
                                              if ("rsp" !== n)
                                                if ("startPg" !== n)
                                                  if (
                                                    "nkvT" !== n &&
                                                    "nkvP" !== n
                                                  )
                                                    if ("nta" !== n) {
                                                      if ("viMem" !== n)
                                                        if ("tms" !== n)
                                                          if ("tmClef" !== n)
                                                            if ("tmLab" !== n)
                                                              if ("tmCnt" !== n)
                                                                if (
                                                                  "rfPct" !== n
                                                                )
                                                                  if (
                                                                    "rfStep" !==
                                                                    n
                                                                  )
                                                                    if (
                                                                      "rfEvery" !==
                                                                      n
                                                                    ) {
                                                                      if (
                                                                        "rfTgt" !==
                                                                          n &&
                                                                        "rfBpmCur" !==
                                                                          n
                                                                      )
                                                                        if (
                                                                          [
                                                                            "ysKey",
                                                                            "ysFrom",
                                                                            "ysTo",
                                                                          ].includes(
                                                                            n,
                                                                          )
                                                                        )
                                                                          Number.isInteger(
                                                                            i,
                                                                          ) &&
                                                                            i >=
                                                                              0 &&
                                                                            i <
                                                                              12 &&
                                                                            (st[
                                                                              n
                                                                            ] =
                                                                              i);
                                                                        else if (
                                                                          "ysMode" !==
                                                                          n
                                                                        )
                                                                          if (
                                                                            "ysZoom" !==
                                                                            n
                                                                          )
                                                                            if (
                                                                              "fnotes" !==
                                                                              n
                                                                            )
                                                                              if (
                                                                                "fany" !==
                                                                                n
                                                                              ) {
                                                                                if (
                                                                                  "fgrp" !==
                                                                                  n
                                                                                )
                                                                                  "fkey" !==
                                                                                  n
                                                                                    ? "fmode" !==
                                                                                      n
                                                                                      ? "imKey" !==
                                                                                        n
                                                                                        ? "gkMode" !==
                                                                                          n
                                                                                          ? "gkLab" !==
                                                                                            n
                                                                                            ? "gkScope" !==
                                                                                              n
                                                                                              ? "gkSub" !==
                                                                                                n
                                                                                                ? "gkBpm" !==
                                                                                                  n
                                                                                                  ? "gkLoop" !==
                                                                                                      n &&
                                                                                                    "gkClick" !==
                                                                                                      n
                                                                                                    ? "gkCs" !==
                                                                                                      n
                                                                                                      ? "spdWhat" !==
                                                                                                        n
                                                                                                        ? "ctCh" !==
                                                                                                          n
                                                                                                          ? "dnAsk" !==
                                                                                                              n &&
                                                                                                            "tuAuto" !==
                                                                                                              n &&
                                                                                                            "tuDing" !==
                                                                                                              n
                                                                                                            ? "favs" !==
                                                                                                              n
                                                                                                              ? "tuSel" !==
                                                                                                                n
                                                                                                                ? "tuHead" !==
                                                                                                                  n
                                                                                                                  ? "inView" !==
                                                                                                                    n
                                                                                                                    ? "dnMode" !==
                                                                                                                      n
                                                                                                                      ? "dnView" !==
                                                                                                                        n
                                                                                                                        ? "jam" !==
                                                                                                                            n &&
                                                                                                                          "vi" !==
                                                                                                                            n
                                                                                                                          ? (typeof i ==
                                                                                                                              typeof st[
                                                                                                                                n
                                                                                                                              ] ||
                                                                                                                              (void 0 ===
                                                                                                                                st[
                                                                                                                                  n
                                                                                                                                ] &&
                                                                                                                                "string" ==
                                                                                                                                  typeof i)) &&
                                                                                                                            (st[
                                                                                                                              n
                                                                                                                            ] =
                                                                                                                              i)
                                                                                                                          : Number.isInteger(
                                                                                                                              i,
                                                                                                                            ) &&
                                                                                                                            i >=
                                                                                                                              0 &&
                                                                                                                            (st[
                                                                                                                              n
                                                                                                                            ] =
                                                                                                                              i)
                                                                                                                        : [
                                                                                                                            "tab",
                                                                                                                            "nota",
                                                                                                                            "ikisi",
                                                                                                                          ].includes(
                                                                                                                            i,
                                                                                                                          ) &&
                                                                                                                          (st[
                                                                                                                            n
                                                                                                                          ] =
                                                                                                                            i)
                                                                                                                      : [
                                                                                                                          "nota",
                                                                                                                          "akor",
                                                                                                                          "dosya",
                                                                                                                          "midi",
                                                                                                                        ].includes(
                                                                                                                          i,
                                                                                                                        ) &&
                                                                                                                        (st[
                                                                                                                          n
                                                                                                                        ] =
                                                                                                                          i)
                                                                                                                    : ("ring" !==
                                                                                                                        i &&
                                                                                                                        "needle" !==
                                                                                                                          i) ||
                                                                                                                      (st[
                                                                                                                        n
                                                                                                                      ] =
                                                                                                                        i)
                                                                                                                  : ("inline" !==
                                                                                                                      i &&
                                                                                                                      "33" !==
                                                                                                                        i) ||
                                                                                                                    (st[
                                                                                                                      n
                                                                                                                    ] =
                                                                                                                      i)
                                                                                                                : Number.isInteger(
                                                                                                                    i,
                                                                                                                  ) &&
                                                                                                                  i >=
                                                                                                                    0 &&
                                                                                                                  i <
                                                                                                                    6 &&
                                                                                                                  (st[
                                                                                                                    n
                                                                                                                  ] =
                                                                                                                    i)
                                                                                                              : Array.isArray(
                                                                                                                  i,
                                                                                                                ) &&
                                                                                                                (st.favs =
                                                                                                                  [
                                                                                                                    ...new Set(
                                                                                                                      i.filter(
                                                                                                                        (
                                                                                                                          t,
                                                                                                                        ) =>
                                                                                                                          "string" ==
                                                                                                                            typeof t &&
                                                                                                                          e.has(
                                                                                                                            t,
                                                                                                                          ),
                                                                                                                      ),
                                                                                                                    ),
                                                                                                                  ].slice(
                                                                                                                    0,
                                                                                                                    3,
                                                                                                                  ))
                                                                                                            : "boolean" ==
                                                                                                                typeof i &&
                                                                                                              (st[
                                                                                                                n
                                                                                                              ] =
                                                                                                                i)
                                                                                                          : Array.isArray(
                                                                                                              i,
                                                                                                            ) &&
                                                                                                            i.length >=
                                                                                                              2 &&
                                                                                                            i.length <=
                                                                                                              4 &&
                                                                                                            i.every(
                                                                                                              (
                                                                                                                t,
                                                                                                              ) =>
                                                                                                                t &&
                                                                                                                Number.isInteger(
                                                                                                                  t.l,
                                                                                                                ) &&
                                                                                                                t.l >=
                                                                                                                  0 &&
                                                                                                                t.l <
                                                                                                                  7 &&
                                                                                                                Number.isInteger(
                                                                                                                  t.a,
                                                                                                                ) &&
                                                                                                                Math.abs(
                                                                                                                  t.a,
                                                                                                                ) <=
                                                                                                                  2 &&
                                                                                                                TYPES.some(
                                                                                                                  (
                                                                                                                    e,
                                                                                                                  ) =>
                                                                                                                    e.id ===
                                                                                                                    t.t,
                                                                                                                ),
                                                                                                            ) &&
                                                                                                            (st[
                                                                                                              n
                                                                                                            ] =
                                                                                                              i.map(
                                                                                                                (
                                                                                                                  t,
                                                                                                                ) => ({
                                                                                                                  l: t.l,
                                                                                                                  a: t.a,
                                                                                                                  t: t.t,
                                                                                                                }),
                                                                                                              ))
                                                                                                        : [
                                                                                                            "free",
                                                                                                            "scale",
                                                                                                            "strum",
                                                                                                          ].includes(
                                                                                                            i,
                                                                                                          ) &&
                                                                                                          (st[
                                                                                                            n
                                                                                                          ] =
                                                                                                            i)
                                                                                                      : ("all" ===
                                                                                                          i ||
                                                                                                          (Number.isInteger(
                                                                                                            i,
                                                                                                          ) &&
                                                                                                            i >=
                                                                                                              0 &&
                                                                                                            i <
                                                                                                              5)) &&
                                                                                                        (st[
                                                                                                          n
                                                                                                        ] =
                                                                                                          i)
                                                                                                    : "boolean" ==
                                                                                                        typeof i &&
                                                                                                      (st[
                                                                                                        n
                                                                                                      ] =
                                                                                                        i)
                                                                                                  : "number" ==
                                                                                                      typeof i &&
                                                                                                    i >=
                                                                                                      30 &&
                                                                                                    i <=
                                                                                                      240 &&
                                                                                                    (st[
                                                                                                      n
                                                                                                    ] =
                                                                                                      Math.round(
                                                                                                        i,
                                                                                                      ))
                                                                                                : [
                                                                                                    1,
                                                                                                    2,
                                                                                                    3,
                                                                                                    4,
                                                                                                  ].includes(
                                                                                                    i,
                                                                                                  ) &&
                                                                                                  (st[
                                                                                                    n
                                                                                                  ] =
                                                                                                    i)
                                                                                              : [
                                                                                                  "sel",
                                                                                                  "all",
                                                                                                ].includes(
                                                                                                  i,
                                                                                                ) &&
                                                                                                (st[
                                                                                                  n
                                                                                                ] =
                                                                                                  i)
                                                                                            : [
                                                                                                "interval",
                                                                                                "note",
                                                                                                "finger",
                                                                                              ].includes(
                                                                                                i,
                                                                                              ) &&
                                                                                              (st[
                                                                                                n
                                                                                              ] =
                                                                                                i)
                                                                                          : [
                                                                                              "scale",
                                                                                              "chord",
                                                                                            ].includes(
                                                                                              i,
                                                                                            ) &&
                                                                                            (st[
                                                                                              n
                                                                                            ] =
                                                                                              i)
                                                                                        : Number.isInteger(
                                                                                            i,
                                                                                          ) &&
                                                                                          i >=
                                                                                            0 &&
                                                                                          i <
                                                                                            15 &&
                                                                                          (st[
                                                                                            n
                                                                                          ] =
                                                                                            i)
                                                                                      : [
                                                                                          "board",
                                                                                          "tab",
                                                                                          "note",
                                                                                        ].includes(
                                                                                          i,
                                                                                        ) &&
                                                                                        (st.fmode =
                                                                                          i)
                                                                                    : ("all" ===
                                                                                        i ||
                                                                                        /^[Mm](\d|1[01])$/.test(
                                                                                          i,
                                                                                        )) &&
                                                                                      (st.fkey =
                                                                                        i);
                                                                                else if (
                                                                                  Array.isArray(
                                                                                    i,
                                                                                  )
                                                                                ) {
                                                                                  const t =
                                                                                    i.filter(
                                                                                      (
                                                                                        t,
                                                                                      ) =>
                                                                                        FN_GROUPS.some(
                                                                                          (
                                                                                            e,
                                                                                          ) =>
                                                                                            e[0] ===
                                                                                            t,
                                                                                        ),
                                                                                    );
                                                                                  t.length &&
                                                                                    (st.fgrp =
                                                                                      t);
                                                                                }
                                                                              } else
                                                                                "boolean" ==
                                                                                  typeof i &&
                                                                                  (st.fany =
                                                                                    i);
                                                                            else
                                                                              Array.isArray(
                                                                                i,
                                                                              ) &&
                                                                                (st.fnotes =
                                                                                  [
                                                                                    ...new Set(
                                                                                      i.filter(
                                                                                        (
                                                                                          t,
                                                                                        ) =>
                                                                                          Number.isInteger(
                                                                                            t,
                                                                                          ) &&
                                                                                          t >=
                                                                                            0 &&
                                                                                          t <
                                                                                            12,
                                                                                      ),
                                                                                    ),
                                                                                  ].slice(
                                                                                    0,
                                                                                    4,
                                                                                  ));
                                                                          else
                                                                            "boolean" ==
                                                                              typeof i &&
                                                                              (st[
                                                                                n
                                                                              ] =
                                                                                i);
                                                                        else
                                                                          [
                                                                            "key",
                                                                            "path",
                                                                          ].includes(
                                                                            i,
                                                                          ) &&
                                                                            (st[
                                                                              n
                                                                            ] =
                                                                              i);
                                                                      else if (
                                                                        i &&
                                                                        "object" ==
                                                                          typeof i
                                                                      ) {
                                                                        const t =
                                                                          {};
                                                                        (Object.keys(
                                                                          i,
                                                                        )
                                                                          .slice(
                                                                            0,
                                                                            60,
                                                                          )
                                                                          .forEach(
                                                                            (
                                                                              e,
                                                                            ) => {
                                                                              const a =
                                                                                i[
                                                                                  e
                                                                                ];
                                                                              "number" ==
                                                                                typeof a &&
                                                                                a >=
                                                                                  20 &&
                                                                                a <=
                                                                                  300 &&
                                                                                (t[
                                                                                  e
                                                                                ] =
                                                                                  Math.round(
                                                                                    a,
                                                                                  ));
                                                                            },
                                                                          ),
                                                                          (st[
                                                                            n
                                                                          ] =
                                                                            t));
                                                                      }
                                                                    } else
                                                                      [
                                                                        1, 2, 3,
                                                                        4,
                                                                      ].includes(
                                                                        i,
                                                                      ) &&
                                                                        (st[n] =
                                                                          i);
                                                                  else
                                                                    [
                                                                      2, 5, 10,
                                                                    ].includes(
                                                                      i,
                                                                    ) &&
                                                                      (st[n] =
                                                                        i);
                                                                else
                                                                  [
                                                                    40, 50, 60,
                                                                    70,
                                                                  ].includes(
                                                                    i,
                                                                  ) &&
                                                                    (st[n] = i);
                                                              else
                                                                TM_CNT[i] &&
                                                                  (st[n] = i);
                                                            else
                                                              [
                                                                "solf",
                                                                "abc",
                                                              ].includes(i) &&
                                                                (st[n] = i);
                                                          else
                                                            ["g", "f"].includes(
                                                              i,
                                                            ) && (st[n] = i);
                                                        else
                                                          TM_SECS.some(
                                                            (t) => t[0] === i,
                                                          ) && (st[n] = i);
                                                      else if (
                                                        i &&
                                                        "object" == typeof i
                                                      ) {
                                                        const t = {};
                                                        (Object.keys(i)
                                                          .slice(-40)
                                                          .forEach((e) => {
                                                            /^\d{1,2}\|[\w♭♯()]+$/.test(
                                                              e,
                                                            ) &&
                                                              "string" ==
                                                                typeof i[e] &&
                                                              /^-?\d+(,-?\d+){5}$/.test(
                                                                i[e],
                                                              ) &&
                                                              (t[e] = i[e]);
                                                          }),
                                                          (st.viMem = t));
                                                      }
                                                    } else
                                                      ["gray", "tint"].includes(
                                                        i,
                                                      ) && (st[n] = i);
                                                  else
                                                    ["two", "scroll"].includes(
                                                      i,
                                                    ) && (st[n] = i);
                                                else
                                                  ["home", "last"].includes(
                                                    i,
                                                  ) && (st[n] = i);
                                              else if (
                                                i &&
                                                "object" == typeof i
                                              ) {
                                                const t = {};
                                                for (const [
                                                  e,
                                                  a,
                                                ] of Object.entries(i))
                                                  !ENH_ALT[e] ||
                                                    (1 !== a && -1 !== a) ||
                                                    (t[e] = a);
                                                st.rsp = t;
                                              }
                                            } else
                                              [10, 20, 30].includes(+i) &&
                                                (st[n] = +i);
                                          else
                                            ["bas", "orta"].includes(i) &&
                                              (st[n] = i);
                                        else
                                          +i >= 1 && +i <= 10 && (st[n] = +i);
                                      else +i >= 13 && +i <= 28 && (st[n] = +i);
                                    else
                                      "string" == typeof i &&
                                        i.length < 40 &&
                                        (st[n] = i);
                                  else
                                    ["mono", "color"].includes(i) &&
                                      (st[n] = i);
                                else
                                  ["nat", "sharp", "flat"].includes(i) &&
                                    (st[n] = i);
                              else
                                ["on", "first", "off"].includes(i) &&
                                  (st[n] = i);
                            else
                              "string" == typeof i &&
                                i.length < 40 &&
                                (st[n] = i);
                          else
                            "string" == typeof i &&
                              i.length < 40 &&
                              (st[n] = i);
                        else st.ss = "trem" === i ? "bridge" : String(i);
                      else if (i && "object" == typeof i) {
                        const t = {};
                        (Object.keys(i).forEach((e) => {
                          ["neck", "mid", "bridge"].includes(e) &&
                            PUT[i[e]] &&
                            (t[e] = i[e]);
                        }),
                          (st.pu = { ...st.pu, ...t }));
                      }
                    } else [628, 635, 648].includes(i) && (st.scl = i);
                  else RAD[i] && (st.rad = i);
                else GT[i] && (st.gt = i);
              else SCALES[i] && (st.scale = i);
            else TYPES.some((t) => t.id === i) && (st.type = i);
          else
            a(i) &&
              "boolean" == typeof i.minor &&
              (st.key = { l: i.l, a: i.a, minor: i.minor });
        else a(i) && (st.root = { l: i.l, a: i.a });
      else e.has(i) && (st[n] = i);
  }),
    st.jam >= JAM.length && (st.jam = 0));
}
let NAVPREV = null,
  R_LAST = null;
function render() {
  (void 0 !== tu && tu.on && "tuner" !== st.tab && !tuIntoMode() && tuStop(),
    "defter" !== st.tab && void 0 !== SB && SB.on && sbStop(),
    st.tab !== R_LAST &&
      ((st.back =
        R_LAST &&
        !QUICK.has(R_LAST) &&
        NAVPREV &&
        NAVPREV.tab === R_LAST &&
        !NAVPREV.home
          ? { tab: R_LAST, y: NAVPREV.y }
          : null),
      (R_LAST = st.tab)),
    "gecis" === st.tab ||
      ("count" !== CT.phase && "run" !== CT.phase) ||
      ctStop(),
    "gam" !== st.tab && GK.on && gkStop(),
    "yildiz" !== st.tab && YS.timers.length && ysStop(),
    "riff" !== st.tab && RF.on && rfStop(!0),
    "dinle" !== st.tab &&
      (DN.on && dnStop(), (DN.fkind || DN.fsyn) && dnFileStop()),
    ["neck", "gam", "iv", "map", "triad", "jam"].includes(st.tab) &&
      "finger" === st.mode &&
      (st.mode = "interval"),
    "fxlab" !== st.tab && (FX.playing || FX.live) && fxStop());
  const t = headMode(st.tab),
    e = chord(),
    a = "full" === t ? vPos(e) : [],
    n = "all" === st.rs ? a : a.filter((t) => t.k === +st.rs);
  if ("full" === t && n.length) {
    const t = e.rootPc + "|" + e.T.id,
      a = t + "|" + st.rs;
    if (st.viKey !== a) {
      if (!st.viFix) {
        const a = (st.viMem || {})[t];
        let i = a ? n.findIndex((t) => t.frets.join(",") === a) : -1;
        if (i < 0 && st.viPrev && st.viPrev.i > 0 && st.viPrev.r === e.rootPc) {
          const t = st.viPrev;
          let e = 1e9;
          (n.forEach((a, n) => {
            const r = (a.k === t.k ? 0 : 3) + Math.abs(a.minF - t.minF);
            r < e && ((e = r), (i = n));
          }),
            e > 3 && (i = -1));
        }
        st.vi = i >= 0 ? i : 0;
      }
      ((st.viFix = !1), (st.viKey = a));
    }
    st.vi >= n.length && (st.vi = 0);
    const i = n[st.vi];
    ((st.viMem = st.viMem || {}),
      delete st.viMem[t],
      (st.viMem[t] = i.frets.join(",")));
    const r = Object.keys(st.viMem);
    (r.length > 40 && delete st.viMem[r[0]],
      (st.viPrev = { k: i.k, minF: i.minF, i: st.vi, r: e.rootPc }));
  }
  st.vi >= n.length && (st.vi = 0);
  const i = n[st.vi];
  window._v = i;
  let r = "";
  TUNINGS.find((t) => t.id === st.tun);
  const s = navFind(st.tab);
  if (
    ((r += `<div class="navbar"><button class="navhome" data-home="1" aria-label="Ana sayfa"><span class="navlogo">${LOGO_SVG}</span><span class="navcur"><b class="nname">mizrapp</b><small>${"home" === st.tab ? "Ana sayfa" : s.g.n + " › " + s.n}</small></span></button>${isAltTuning() ? `<button class="navwarn" data-quick="tun" aria-label="Akort düzeni standart değil: ${tuningText(!0)}">${WARN_ICON}<span>${shortTuning()}</span></button>` : ""}<button class="tool ticon navtheme" data-theme-next="1" aria-label="Görünüm: ${THEME_HINT[st.theme]}. Değiştirmek için dokun." title="Görünüm: ${THEME_HINT[st.theme]}">${THEME_ICON[st.theme]}<span>${THEMES.find((t) => t[0] === st.theme)[1]}</span></button><button class="menubtn" data-drawer="open" aria-label="Bölüm menüsünü aç">${MENU_ICON}Menü</button></div>`),
    (r += topbarUI()),
    isAltTuning() &&
      (r += `<div class="tbanner" role="status">${WARN_ICON}<span>${tuningText(!1)}</span><button data-quick="tun">Değiştir</button><button data-resettun="1">Standarda dön</button></div>`),
    st.back &&
      (r += `<div class="backbar"><button class="ghost" data-navback="1">← Geri: ${navFind(st.back.tab).n}</button></div>`),
    "full" === t
      ? ((r += '<div class="hgrid"><div class="hgl">'),
        (r += `<div class="head"><div class="hl"><h1 class="sym">${e.sym}</h1><p class="trname">${solf(e.root)} ${e.T.tr}</p><div class="formula">Formül: ${e.tones.map((t) => t.lab).join(" – ")}</div>\n  ${st.capo ? `<div class="formula" style="color:var(--root)">Kapo ${st.capo}: ${nn(ROOTS[(e.rootPc - st.capo + 12) % 12])}${e.T.sym} şekli çal</div>` : ""}\n  ${i ? `<button class="play" id="playBtn" aria-label="Akoru çal" style="margin-top:12px">${PLAY_ICON}Çal</button>` : ""}</div>\n  ${i ? `<div class="hero"><div class="herod">${diagram(e, i, !0)}</div><div class="heronav"><button class="nav sm" data-vnav="-1" aria-label="Önceki basış" ${0 === st.vi ? "disabled" : ""}>‹</button><span>${st.vi + 1}/${n.length}</span><button class="nav sm" data-vnav="1" aria-label="Sonraki basış" ${st.vi >= n.length - 1 ? "disabled" : ""}>›</button></div><div class="herotab">${i.frets.map((t) => (t < 0 ? "x" : t)).join(" ")}</div></div>` : ""}</div>`),
        (r += `<div class="tones">${e.tones.map((t) => `<div class="tone" style="--c:var(--${t.cat})"><span class="tn">${t.nn}</span><span class="ti">${t.lab}</span><span class="tname">${t.name}${enh(t)}</span></div>`).join("")}</div>`),
        (r += '</div><div class="hgr">'),
        (r += `<p class="pick-label">Kök ses <small class="enhhint">· siyah tuşta ♯/♭ için seçiliyken tekrar dokun</small></p><div class="roots">${ROOTS.map((t, e) => rootBtn(e, "data-root", pcOf(st.root) === e)).join("")}</div>`),
        (r += `<p class="pick-label">Akor tipi</p><div class="types">${TYPES.map((t) => `<button data-type="${t.id}" aria-pressed="${t.id === st.type}">${t.chip}</button>`).join("")}</div>`),
        (r += "</div></div>"))
      : "root" === t &&
        (r += `<p class="pick-label">${"jam" === st.tab || ("map" === st.tab && "prog" === st.ms) ? "Ton" : "Kök ses"}</p>${rootsHTML()}<div style="height:8px"></div>`),
    (r += '<div id="tabTop"></div>'),
    "voicing" === st.tab)
  ) {
    const t = [0, 1, 2]
      .map((t) => ({ k: t, n: a.filter((e) => e.k === t).length }))
      .filter((t) => t.n);
    ((r += `<div class="row">${seg(!0)}</div>`),
      (r += `<div class="row"><span class="pick-label" style="margin:0">Kök hangi telde:</span><div class="chips"><button data-rs="all" aria-pressed="${"all" === st.rs}">Tümü (${a.length})</button>${t.map((t) => `<button data-rs="${t.k}" aria-pressed="${st.rs === String(t.k)}">${6 - t.k}. tel (${t.n})</button>`).join("")}</div></div>`),
      i
        ? ((r += '<div class="vgrid"><div>'),
          (r += `<div class="stage"><button class="nav" id="prev" aria-label="Önceki basış" ${0 === st.vi ? "disabled" : ""}>‹</button>${diagram(e, i, !1)}<button class="nav" id="next" aria-label="Sonraki basış" ${st.vi >= n.length - 1 ? "disabled" : ""}>›</button></div>`),
          (r += `<div class="count">${st.vi + 1} / ${n.length}</div></div>`),
          (r += `<div class="info">\n        <div class="tabline"><span class="lbl">Tel</span>${STR.map((t) => `<span class="h">${t}</span>`).join("")}<span class="lbl">Perde</span>${i.frets.map((t) => `<span class="f">${t < 0 ? "x" : t}</span>`).join("")}</div>\n        ${i.tname ? `<p><b>Yaygın kalıp:</b> ${i.tname}${i.frets.includes(0) ? " (açık teller)" : i.barre ? " (barre)" : ""}</p>` : ""}\n        <p>Kök <b>${6 - i.k}. telde</b> (${STR[i.k]} teli, ${0 === i.frets[i.k] ? "açık tel" : i.frets[i.k] + ". perde"}).</p>\n        <p>${0 === i.minF ? "Tamamen açık teller." : i.maxF <= 4 ? "Açık pozisyonda, ilk perdelerde." : i.minF + ". perdeden başlayan kaydırılabilir şekil."}${i.barre ? ` İşaret parmağı ${i.barre.fret}. perdede barre yapıyor.` : ""}</p>\n        ${i.minF > 0 && !i.frets.includes(0) ? '<p class="hint" style="margin-top:6px">Açık tel olmadığı için bu şekli sapta kaydırarak başka köklerde de kullanabilirsin.</p>' : ""}\n      </div></div>`))
        : (r +=
            '<div class="empty">Bu seçim için rahat basılabilen 4 telli bir şekil bulunamadı. Notaların sap üzerindeki yerini görmek için Sap sekmesini aç.</div>'));
  }
  if (
    ("neck" === st.tab &&
      ((r += `<div class="row">${seg(!1)}</div>`),
      (r += `<div class="neck">${neck(e.byPc)}</div>`),
      (r += `<p class="hint">${e.sym} akorunun sesleri 22. perdeye kadar bütün sapta. Bir noktaya dokununca o sesi duyarsın. Altın renkli noktalar kök sesler; şekiller hep bu noktaların etrafında kurulur.</p>`)),
    "caged" === st.tab)
  ) {
    const t = cagedShapes(e);
    if (t && !t.length)
      r +=
        '<div class="empty">CAGED şekilleri standart akora göre tanımlıdır; bu akortta geçerli değiller. Basışlar sekmesindeki hesaplanan şekilleri kullan.</div>';
    else if (t) {
      ((r += `<div class="row">${seg(!0)}</div>`),
        (r +=
          '<p class="hint" style="margin:0 0 12px">Beş temel açık akor şekli, kök sesin yerine göre sapta yukarı kaydırılır. Açık tellerin yerini işaret parmağı (barre) alır. Şekiller sapta soldan sağa sırayla dizildi.</p>'));
      const a = "CAGED",
        n = t.map((t) => t.name);
      r +=
        5 === n.length
          ? `<p class="fd cgord">Sapta sıra her akorda <b>C → A → G → E → D</b> döngüsüdür; ${e.sym} akorunda ${n[0]} şekliyle başlar: <b>${n.join(" → ")}</b>, sonra 12. perdeden itibaren aynı şekiller tekrar eder.</p>`
          : `<p class="fd cgord">${e.sym} için sapta sırayla: <b>${n.join(" → ")}</b>. Minör akorlarda en çok bu üç şekil kullanılır; diğerleri rahat basılmadığı için gösterilmiyor.</p>`;
      const i = 24,
        s = [];
      (t.forEach((t) => {
        const e = a.indexOf(t.name[0]) + 1;
        [-12, 0, 12].forEach((a) => {
          if (t.frets.some((t) => t >= 0 && t + a < 0)) return;
          const n = t.frets.map((t) => (t < 0 ? -1 : t + a)),
            r = n.filter((t) => t >= 0);
          !r.length ||
            Math.max(...r) > i ||
            s.push({
              num: e,
              name: t.name,
              minF: Math.min(...r),
              maxF: Math.max(...r),
              notes: n
                .map((t, e) => (t >= 0 ? { i: e, f: t } : null))
                .filter(Boolean),
            });
        });
      }),
        s.sort((t, e) => t.minF - e.minF));
      const l =
        "all" === st.cgSel ? "all" : a.indexOf(st.cgSel || "") + 1 || void 0;
      ((r += `<div class="chips cgpick" role="group" aria-label="Sapta vurgulanacak şekil"><button data-cgs="all" aria-pressed="${"all" === st.cgSel}">Tümü</button>${n.map((t) => `<button data-cgs="${t[0]}" aria-pressed="${st.cgSel === t[0]}" style="--bc:${BOXC[a.indexOf(t[0])]}">${t} şekli</button>`).join("")}</div>`),
        (r += `<div class="neck cgneck">${neck(e.byPc, { nF: i, boxes: s, sel: l, boxLab: (t) => t.name + " şekli" })}</div>`),
        (r +=
          '<p class="hint" style="margin:6px 0 12px">Üstteki düğmelere, renkli şeritlere ya da aşağıdaki kartlara dokununca o şekil sapta vurgulanır; <b>Tümü</b> bütün şekilleri birlikte gösterir. Şekiller birbirine yapışık durur: birinin en tiz sesleri bir sonrakinin en pes sesleridir.</p>'),
        (r += `<div class="caged">${t
          .map((t, n) => {
            const i = a.indexOf(t.name[0]) + 1;
            return `<div class="cg${st.cgSel === t.name[0] ? " on" : ""}" data-cgs="${t.name[0]}" style="--bc:${BOXC[i - 1]}"><h3>${t.name} şekli</h3><p>Kök ${6 - t.ref}. telde, ${0 === t.r ? "açık" : t.r + ". perde"}</p>${diagram(e, t, !0)}<div><button class="mini" data-cplay="${n}">Çal</button></div></div>`;
          })
          .join("")}</div>`),
        (window._shapes = t));
    } else
      r += `<div class="empty">CAGED şekilleri burada majör, minör ve dominant 7 akorları için gösteriliyor. ${e.sym} için Basışlar sekmesinde şekilleri kökün hangi telde olduğuna göre filtreleyebilirsin.</div>`;
  }
  if ("gam" === st.tab) {
    const t = scaleData(),
      e = scaleBoxes(t);
    window._boxes = e;
    const a = t.S;
    if (((r += gkCard({ top: !0 })), "chord" === st.gkMode)) {
      const t = chord(),
        e = gkShape();
      r += `<section class="card"><h2 class="sub" style="margin:0 0 4px">${t.sym} akorunun sesleri</h2><div class="mini-tones">${t.tones.map((t) => `<span style="--c:var(--${t.cat})">${t.nn}<small>${t.lab}</small></span>`).join("")}</div><p class="fd" style="margin:8px 0 0">${e ? `${e.name} şekli ${0 === e.minF ? "açık tellerden" : e.minF + ". perdeden"} ${e.maxF}. perdeye kadar. Akoru bas, sonra sesleri tek tek (arpej) çal.` : "CAGED şekillerinden birini seçince o şeklin sesleri vurgulanır; parmak numaraları ve arpej çalma da o şekle göre olur."} Akorun basışlarını <button class="link" data-gotab="voicing">Basışlar</button>, şekillerin birbirine bağlanmasını <button class="link" data-gotab="caged">CAGED</button> bölümünde görürsün.</p></section>`;
    } else {
      if (
        ((r += `<h2 class="sub">${t.name}</h2><p class="hint" style="margin:0 0 6px">${a.info}</p>`),
        a.tr &&
          (r += `<p class="tnote" style="margin:0 0 8px">${a.koma ? "≈ Gitarda yaklaşık: " + a.koma + " " : ""}Türk müziğinde bir tam ses dokuz komaya bölünür; perdeli gitar yalnızca yarım sesleri çalabildiği için bazı makam sesleri en yakın perdeyle çalınır. Bu diziler çoğu zaman La (A) kökünden öğretilir.</p>`),
        (r += `<div class="mini-tones">${t.tones.map((t) => `<span style="--c:var(--${t.cat})">${t.nn}<small>${t.lab}</small></span>`).join("")}</div>`),
        gkKu())
      ) {
        const e = kuInstances(t),
          a = "all" === st.ks ? void 0 : +st.ks,
          n = (t) => t;
        let i = e.r;
        (a &&
          KU[a - 1].parts(i).some((t) => t.p.some((t) => t[1] < 0)) &&
          (i += 12),
          a &&
            (r += `<div class="card" style="margin-top:12px"><h2 class="sub" style="margin:0 0 6px">${KU[a - 1].n}</h2><p class="fd" style="margin:0">${KU[a - 1].d(i, n)} Aynı şekil 12 perde ${i + 12 <= 22 ? "yukarıda" : "aşağıda"} tekrar eder.</p></div>`),
          (r += `<p class="hint">Bu görünüm ${"majp" === st.scale ? `${nn(spell(st.root, 6, 9))} minör pentatoniğin (aynı sesler) ` : "minör pentatoniği "}kutular yerine tekrar eden kareler ve üçgenlerle ezberletir. <b>Kare:</b> yan yana iki telde aynı iki perde. <b>Üçgen:</b> ince iki teldeki dört nota ve ucu G telinde olan tek nota. Sıra Ana ön, Ana poz., 1. üçgen, 1-3 1-3 1-3, 2. üçgen; 12 perde sonra aynısı tekrar eder. Şekillerin dışında kalan birkaç nota iki şekil arasındaki geçiş sesleridir.${"blues" === st.scale ? " Blues gamının ♭5 sesi şekillere eklenmiş geçiş notası olarak görünür." : ""}</p>`));
      } else if (
        ["minp", "majp", "blues"].includes(st.scale) &&
        "ku" === st.gv &&
        !uniformTuning()
      )
        r +=
          '<div class="empty">Kare–üçgen haritası tellerin standart aralıklarına göre kurulur (E A D G B E ya da tamamı aynı miktarda düşürülmüş). Bu akort düzeninde Kutular görünümünü kullan.</div>';
      else {
        if ("off" !== st.box && "all" !== st.box) {
          const n = e.find((t) => t.num === +st.box);
          n &&
            (r += `<div class="boxview">${boxDiagram(t, n)}<div class="info"><p><b>Kutu ${n.num}${gkBoxName(t, n.num) ? ` · ${GK_CAGED_MIN[n.num - 1]} şekli` : ""}</b></p><p>${0 === n.minF ? "Açık tellerden" : n.minF + ". perdeden"} ${n.maxF}. perdeye kadar. ${a.pent ? "Pentatonik kutusuna eklenen sesler bu pozisyonu tamamlar." : "Her telde iki ses var."}</p><p class="hint">Kalın E telinde ${t.byPc[n.notes[0].p % 12].nn} (${t.byPc[n.notes[0].p % 12].lab}) sesiyle başlar.</p></div></div>`);
        }
        let n = "";
        if (a.rel) {
          const e = spell(st.root, a.rel[1], a.rel[2]);
          n = ` ${t.name} ile ${nn(e)} ${SCALES[a.rel[0]].name} aynı sesleri kullanır; şekiller aynı kalır, sadece kök değişir. <button class="link" id="relScale">Geç: ${nn(e)} ${SCALES[a.rel[0]].name}</button>`;
        }
        r += `<p class="hint">Beş pozisyon sapı birbirine bağlar: birinin sağ kenarı sonrakinin sol kenarıdır. 12. perdeden sonra aynı şekiller bir oktav yukarıda tekrar eder.${["minp", "blues"].includes(st.scale) ? " Parantez içindeki harfler kutunun CAGED karşılığıdır: kutu 1 kökü kalın E telinde olan E şeklidir, sonra D, C, A ve G gelir." : ""}${n}</p>`;
      }
      ((r += scaleStructUI(t)), (r += allKeysUI(t)));
    }
  }
  if ("cof" === st.tab) {
    const t = diatonic();
    ((window._dia = t),
      (r += `<div class="cofgrid"><div class="cof">${circle()}</div><div class="cofr">`),
      (r +=
        '<p class="hint" style="margin-top:0">Dış halka majör, iç halka ilgili minör tonlar. Saat yönünde her adım bir beşli yukarı ve bir diyez fazla. Bir dilime dokununca o ton seçilir ve akor çalınır. Vurgulu dilimler seçili tonun ana akor ailesi.</p>'),
      (r += `<p class="pick-label" style="margin-top:14px">${nn(st.key)} ${st.key.minor ? "minör" : "majör"} tonunun akorları</p>`),
      (r += `<div class="dia">${t.map((t, e) => `<button data-dia="${e}" aria-pressed="${pcOf(t.note) === pcOf(st.root) && t.type === st.type}"><small>${t.rn}</small><b>${t.sym}</b></button>`).join("")}</div>`),
      (r += `<div class="actions"><button class="ghost" id="keyPenta">${nn(st.key)} ${st.key.minor ? "minör" : "majör"} pentatoniği aç</button><button class="ghost" id="toImza">Diyez ve bemoller →</button><button class="ghost" id="toYildiz">Ton yıldızı →</button><button class="ghost" id="toArmoni">Armoniyi öğren →</button></div>`),
      (r += "</div></div>"));
  }
  ("sum" === st.tab &&
    ((r += `<div class="tbl"><table><thead><tr><th>Akor</th><th>Formül</th><th>Sesler</th><th>Adı</th></tr></thead><tbody>${TYPES.map(
      (t) => {
        const a = t.iv.map((t) => nn(spell(e.root, I[t].d, I[t].s)));
        return `<tr data-row="${t.id}" aria-current="${t.id === st.type}"><td class="s">${nn(e.root)}${t.sym}<span class="tnm">${t.tr}</span></td><td>${t.iv.map((t) => I[t].lab).join(" ")}</td><td><b>${a.join(" ")}</b></td><td>${t.tr}</td></tr>`;
      },
    ).join("")}</tbody></table></div>`),
    (r +=
      '<p class="hint">Bir satıra dokununca o akor seçilir ve basışları açılır.</p>')),
    "famous" === st.tab &&
      ((uniformTuning() && !st.capo) ||
        (r +=
          '<p class="tnote">Bu basışlar standart akort ve kapo olmadan verilmiştir.</p>'),
      (r += `<div class="row">${seg(!0)}</div>`),
      (r += FAMOUS.map((t, e) => {
        const a = TYPES.find((e) => e.id === t.type),
          n = {
            root: t.root,
            T: a,
            ...tonesFor(t.root, a.iv),
            sym: nn(t.root) + a.sym,
          },
          i = pinV(t.fr);
        return `<section class="card famous"><div class="fhead"><div><h2 class="sub">${t.n}</h2><p class="who">${t.who}</p></div><div class="fsym">${n.sym}</div></div>\n      <div class="fbody">${diagram(n, i, !0)}<div><div class="mini-tones">${n.tones.map((t) => `<span style="--c:var(--${t.cat})">${t.nn}<small>${t.lab}</small></span>`).join("")}</div><p class="fd">${t.d}</p></div></div>\n      <div class="actions"><button class="ghost" data-fplay="${e}">Çal</button><button class="ghost" data-fsel="${e}">Akoru incele</button></div></section>`;
      }).join(""))),
    "iv" === st.tab && (r += intervalUI(e)),
    "map" === st.tab && (r += mapUI(e)),
    "triad" === st.tab && (r += mapUI(e, "tri")),
    "jam" === st.tab && (r += jamUI()),
    "setup" === st.tab && (r += setupUI()),
    "tuner" === st.tab && (r += tunerUI()),
    "finder" === st.tab && (r += finderUI()),
    "tun" === st.tab && (r += tunUI(e)),
    "arp" === st.tab && (r += arpUI(e)),
    "strum" === st.tab && (r += strumUI(e)),
    "shapes" === st.tab && (r += shapesUI(e)),
    "ritim" === st.tab && (r += rhythmUI()),
    "fxlab" === st.tab && (r += fxUI()),
    "looper" === st.tab && (r += lpUI()),
    "armoni" === st.tab && (r += hUI()),
    "imza" === st.tab && (r += imUI()),
    "temel" === st.tab && (r += tmUI()),
    "yildiz" === st.tab && (r += ysUI()),
    "riff" === st.tab && (r += rfUI()),
    "dinle" === st.tab && (r += dnUI()),
    "backing" === st.tab && (r += btUI()),
    "gecis" === st.tab && (r += ctUI()),
    "hiz" === st.tab && (r += spdUI()),
    "home" === st.tab && (r += homeUI()),
    "pratik" === st.tab && (r += prUI()),
    "defter" === st.tab && (r += sbUI()),
    "teori" === navFind(st.tab).g.g && (r += drsUI()),
    rt.on && (r += bar()),
    [
      "home",
      "pratik",
      "defter",
      "temel",
      "cof",
      "imza",
      "yildiz",
      "riff",
      "ritim",
      "jam",
      "setup",
      "tuner",
      "finder",
      "tun",
      "strum",
      "fxlab",
      "looper",
      "armoni",
      "dinle",
      "backing",
      "gecis",
      "hiz",
    ].includes(st.tab) ||
      (r += `<div class="legend">${[
        ["root", "kök"],
        ["third", "üçlü"],
        ["fifth", "beşli"],
        ["seventh", "yedili"],
        ["ext", "2, 4, 6, 9"],
      ]
        .map(([t, e]) => `<span style="--c:var(--${t})"><i></i>${e}</span>`)
        .join("")}</div>`),
    (document.getElementById("app").innerHTML = r),
    symFit(),
    rfTabFit(),
    "tuner" === st.tab && tuFit());
  {
    const t = document.querySelector(".gkneck[data-gkx]");
    if (t) {
      const e = +t.dataset.gkx;
      e > 0.6 * t.clientWidth && (t.scrollLeft = Math.max(0, e - 24));
    }
  }
  ("fxlab" === st.tab && requestAnimationFrame(fxDraw),
    "backing" === st.tab &&
      requestAnimationFrame(() => {
        (btDraw(), btPlaying() && btAnim());
      }),
    "looper" === st.tab &&
      (requestAnimationFrame(lpTick), lpActive() && lpAnim()),
    sideSync(),
    null !== renderedTab &&
      renderedTab !== st.tab &&
      (st.prevTab = renderedTab),
    (renderedTab = st.tab),
    "home" !== st.tab && (st.lastTab = st.tab),
    QUICK.has(st.tab) || (st.baseTab = st.tab),
    saveUI());
}
function symFit() {
  document.querySelectorAll(".sym").forEach((t) => {
    t.style.fontSize = "";
    const e = t.clientWidth;
    if (!e) return;
    const a = t.scrollWidth;
    if (a <= e + 1) return;
    const n = parseFloat(getComputedStyle(t).fontSize) || 56;
    t.style.fontSize = Math.max(26, Math.floor(((n * e) / a) * 0.97)) + "px";
  });
}
{
  let t = 0;
  window.addEventListener("resize", () => {
    (cancelAnimationFrame(t),
      (t = requestAnimationFrame(() => {
        (symFit(), rfTabFit(), "tuner" === st.tab && tuFit());
      })));
  });
  try {
    document.fonts && document.fonts.ready.then(symFit);
  } catch (t) {}
}
const SIGS = {
    "2/4": [2, 0],
    "3/4": [2, 0, 0],
    "4/4": [2, 0, 0, 0],
    "5/4": [2, 0, 0, 1, 0],
    "5/8": [2, 0, 1, 0, 0],
    "6/8": [2, 0, 0, 1, 0, 0],
    "7/8": [2, 0, 1, 0, 1, 0, 0],
    "9/8": [2, 0, 1, 0, 1, 0, 1, 0, 0],
    "10/8": [2, 0, 0, 1, 0, 1, 0, 1, 0, 0],
    "12/8": [2, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0],
  },
  AKSAK = {
    "5/8": [
      "2+3",
      'Türk aksağı. Kısa ve uzun iki adım: "bir-iki, bir-iki-üç".',
    ],
    "7/8": [
      "2+2+3",
      "Devr-i hindi ailesinden; Balkan ve Trakya havalarında sık. Son grup bir sekizlik uzundur.",
    ],
    "9/8": [
      "2+2+2+3",
      "Aksak usulü: karşılama, roman havası ve zeybeklerin ölçüsü. Üç kısa adımdan sonra bir uzun adım gelir.",
    ],
    "10/8": [
      "3+2+2+3",
      "Curcuna: uzun, kısa, kısa, uzun. Türkülerde ve şarkılarda sık kullanılır.",
    ],
  },
  SUBS = [
    [1, "Dörtlük"],
    [2, "Sekizlik"],
    [3, "Triole"],
    [4, "Onaltılık"],
  ],
  TRK = {
    k: "Bas davul",
    s: "Trampet",
    r: "Rim",
    h: "Hi-hat",
    oh: "Açık hi-hat",
    t: "Tom",
    e: "Shaker",
  },
  PATS = [
    {
      n: "Rock",
      sig: "4/4",
      spb: 4,
      tr: {
        k: "x.......x.x.....",
        s: "....x.......x...",
        h: "x.x.x.x.x.x.x.x.",
      },
    },
    {
      n: "Pop",
      sig: "4/4",
      spb: 4,
      tr: {
        k: "x.....x.x.......",
        s: "....x.......x...",
        h: "x.o.x.o.x.o.x.o.",
      },
    },
    {
      n: "Disko",
      sig: "4/4",
      spb: 4,
      tr: {
        k: "x...x...x...x...",
        s: "....x.......x...",
        h: "x...x...x...x...",
        oh: "..x...x...x...x.",
      },
    },
    {
      n: "Funk",
      sig: "4/4",
      spb: 4,
      tr: {
        k: "x..x..x...x..x..",
        s: "....x..o.o..x..o",
        h: "xoxoxoxoxoxoxoxo",
      },
    },
    {
      n: "Hip-hop",
      sig: "4/4",
      spb: 4,
      tr: {
        k: "x......x..x.....",
        s: "....x.......x...",
        h: "x.x.x.x.x.x.xxx.",
      },
    },
    {
      n: "Halftime",
      sig: "4/4",
      spb: 4,
      tr: {
        k: "x.........x.....",
        s: "........x.......",
        h: "x.x.x.x.x.x.x.x.",
      },
    },
    {
      n: "Metal (çift pedal)",
      sig: "4/4",
      spb: 4,
      tr: {
        k: "xxxxxxxxxxxxxxxx",
        s: "....x.......x...",
        h: "x...x...x...x...",
      },
    },
    {
      n: "Reggae (one drop)",
      sig: "4/4",
      spb: 4,
      tr: {
        k: "........x.......",
        r: "........x.......",
        h: "x.o.x.o.x.o.x.o.",
      },
    },
    {
      n: "Shuffle",
      sig: "12/8",
      spb: 3,
      tr: { k: "x.....x.....", s: "...x.....x..", h: "x.xx.xx.xx.x" },
    },
    {
      n: "Slow blues",
      sig: "12/8",
      spb: 3,
      tr: { k: "x.....x.....", s: "...x.....x..", h: "xooxooxooxoo" },
    },
    {
      n: "6/8 balad",
      sig: "6/8",
      spb: 3,
      tr: { k: "x.....", s: "...x..", h: "xooxoo" },
    },
    {
      n: "Vals",
      sig: "3/4",
      spb: 2,
      tr: { k: "x.....", s: "..o.o.", h: "x.x.x." },
    },
    {
      n: "Bossa nova",
      sig: "4/4",
      spb: 4,
      tr: {
        k: "x..xx..xx..xx..x",
        r: "x..x..x...x..x..",
        e: "xoxoxoxoxoxoxoxo",
      },
    },
    {
      n: "Samba",
      sig: "4/4",
      spb: 4,
      tr: {
        k: "o...x...o...x...",
        r: "x.x..x.x.x.x..x.",
        e: "xooxxooxxooxxoox",
      },
    },
    {
      n: "Maksum",
      sig: "4/4",
      spb: 4,
      tr: {
        k: "x.......x.......",
        s: "..x...x.....x...",
        e: "x.o.x.o.x.o.x.o.",
      },
    },
    {
      n: "Karşılama 9/8",
      sig: "9/8",
      spb: 4,
      tr: {
        k: "x.......x.........",
        s: "....x.......x.x...",
        e: "x.o.x.o.x.o.x.o.x.",
      },
    },
    {
      n: "Türk aksağı 5/8",
      sig: "5/8",
      spb: 2,
      tr: { k: "x....", s: "..x.o", e: "xoxox" },
    },
    {
      n: "Aksak 7/8 (2+2+3)",
      sig: "7/8",
      spb: 2,
      tr: { k: "x...x..", s: "..x...o", e: "xoxoxox" },
    },
    {
      n: "Roman havası 9/8",
      sig: "9/8",
      spb: 2,
      tr: { k: "x...x....", s: "..x...xo.", e: "xoxoxoxox" },
    },
    {
      n: "Curcuna 10/8",
      sig: "10/8",
      spb: 2,
      tr: { k: "x....x....", s: "...x...x.o", e: "xooxoxoxoo" },
    },
    {
      n: "Zeybek 9/8 (ağır)",
      sig: "9/8",
      spb: 2,
      tr: { k: "x.......x", t: "..x...x..", s: "....x....", e: "x.o.o.o.." },
    },
  ],
  rt = { on: null, timer: null, next: 0, step: 0, queue: [], taps: [] };
let master, noiseBuf;
function out() {
  return (
    master ||
      ((master = ctx.createGain()),
      (master.gain.value = 0.9),
      master.connect(ctx.destination)),
    master
  );
}
function noise() {
  if (!noiseBuf) {
    const t = ctx.sampleRate;
    noiseBuf = ctx.createBuffer(1, t, ctx.sampleRate);
    const e = noiseBuf.getChannelData(0);
    for (let a = 0; a < t; a++) e[a] = 2 * Math.random() - 1;
  }
  return noiseBuf;
}
function env(t, e, a, n) {
  (t.gain.setValueAtTime(Math.max(a, 0.002), e),
    t.gain.exponentialRampToValueAtTime(0.001, e + n));
}
function osc(t, e, a, n, i, r, s) {
  const l = ctx.createOscillator(),
    o = ctx.createGain();
  ((l.type = a),
    l.frequency.setValueAtTime(n, t),
    i && l.frequency.exponentialRampToValueAtTime(i, t + r),
    env(o, t, e, s),
    l.connect(o).connect(out()),
    l.start(t),
    l.stop(t + s + 0.05));
}
function noiseHit(t, e, a, n, i, r) {
  const s = ctx.createBufferSource();
  s.buffer = noise();
  const l = ctx.createBiquadFilter();
  ((l.type = a), (l.frequency.value = n), r && (l.Q.value = r));
  const o = ctx.createGain();
  (env(o, t, e, i),
    s.connect(l).connect(o).connect(out()),
    s.start(t),
    s.stop(t + i + 0.05));
}
const SND = {
  k: (t, e) => osc(t, 0.95 * e, "sine", 150, 45, 0.12, 0.42),
  s: (t, e) => {
    (noiseHit(t, 0.55 * e, "highpass", 1200, 0.18),
      osc(t, 0.35 * e, "triangle", 190, 0, 0, 0.1));
  },
  r: (t, e) => {
    (noiseHit(t, 0.3 * e, "bandpass", 1800, 0.04, 4),
      osc(t, 0.25 * e, "square", 1700, 0, 0, 0.03));
  },
  h: (t, e) => noiseHit(t, 0.3 * e, "highpass", 7500, 0.05),
  oh: (t, e) => noiseHit(t, 0.28 * e, "highpass", 7e3, 0.32),
  t: (t, e) => osc(t, 0.7 * e, "sine", 210, 110, 0.2, 0.3),
  e: (t, e) => noiseHit(t, 0.16 * e, "bandpass", 6500, 0.06, 1.5),
};
function click(t, e) {
  osc(
    t,
    -1 === e ? 0.2 : 2 === e ? 0.6 : 0.45,
    "sine",
    2 === e ? 1700 : 1 === e ? 1300 : -1 === e ? 850 : 1050,
    0,
    0,
    0.04,
  );
}
function startRt(t) {
  (ac(),
    stopRt(!0),
    (rt.on = t),
    (rt.step = 0),
    (rt.jb = 0),
    (st.jbar = 0),
    (rt.sbar = 0),
    (rt.bt = !1),
    (rt.next = ctx.currentTime + 0.08),
    (rt.timer = setInterval(sched, 25)),
    sched(),
    requestAnimationFrame(draw),
    render());
}
function stopRt(t) {
  (clearInterval(rt.timer),
    (rt.timer = null),
    (rt.on = null),
    (rt.queue = []),
    t || render());
}
function sched() {
  for (; rt.next < ctx.currentTime + 0.12;) {
    const t = rt.next;
    if ("met" === rt.on) {
      const e = SIGS[st.sig],
        a = st.sig.endsWith("/8") ? 1 : st.sub,
        n = e.length * a;
      rt.step %= n;
      const i = Math.floor(rt.step / a),
        r = rt.step % a;
      (click(t, 0 === r ? e[i] : -1),
        0 === r && rt.queue.push({ t: t, beat: i }),
        (rt.next += 60 / st.bpm / a),
        (rt.step = (rt.step + 1) % n));
    } else if ("jam" === rt.on) jamSched(t);
    else if ("strum" === rt.on) strumSched(t);
    else if ("spd" === rt.on) spdSched(t);
    else {
      const e = PATS[st.pat],
        a = Object.values(e.tr)[0].length;
      rt.step %= a;
      for (const [a, n] of Object.entries(e.tr)) {
        const e = n[rt.step];
        "x" === e ? SND[a](t, 1) : "o" === e && SND[a](t, 0.45);
      }
      (rt.queue.push({ t: t, col: rt.step }),
        (rt.next += 60 / st.bpm / e.spb),
        (rt.step = (rt.step + 1) % a));
    }
  }
}
function draw() {
  if (!rt.on) return;
  let t = null;
  for (; rt.queue.length && rt.queue[0].t <= ctx.currentTime;) {
    const e = rt.queue.shift();
    void 0 !== e.spd ? spdPaint(e.ding) : (t = e);
  }
  if (t) {
    if (
      (void 0 === t.jbar &&
        void 0 === t.sbar &&
        void 0 === t.spd &&
        document
          .querySelectorAll(".lit")
          .forEach((t) => t.classList.remove("lit")),
      void 0 !== t.beat)
    ) {
      const e = document.getElementById("beat" + t.beat);
      e && e.classList.add("lit");
    }
    if (
      (void 0 !== t.col &&
        document
          .querySelectorAll(`[data-col="${t.col}"]`)
          .forEach((t) => t.classList.add("lit")),
      void 0 !== t.jbar && jamUpdate(t.jbar),
      void 0 !== t.slot)
    ) {
      const e = document.querySelector(`[data-slot="${t.slot}"]`);
      e && e.classList.add("lit");
    }
    if (void 0 !== t.sbar) {
      const t = document.getElementById("strumChord");
      if (t && st.sprog) {
        const e = strumChord();
        t.textContent = `${JAM[st.jam].n}: ${e.sym}`;
      }
    }
  }
  requestAnimationFrame(draw);
}
function tempoBox() {
  return `<div class="tempo"><button class="nav" data-bpm="-5" aria-label="Tempoyu 5 düşür">−</button>\n  <div class="bpmwrap"><div class="bpmnum"><span id="bpmVal">${st.bpm}</span> <small>BPM</small></div>\n  <input type="range" id="bpm" min="30" max="240" value="${st.bpm}" aria-label="Tempo"></div>\n  <button class="nav" data-bpm="5" aria-label="Tempoyu 5 artır">+</button></div>\n  <div class="actions" style="justify-content:center"><button class="ghost" id="tap">Vuruşla tempo bul</button><button class="ghost" data-bpm="-1">−1</button><button class="ghost" data-bpm="1">+1</button></div>`;
}
function rhythmUI() {
  const t = SIGS[st.sig],
    e = st.sig.endsWith("/8"),
    a = PATS[st.pat],
    n = Object.values(a.tr)[0].length;
  let i = tempoBox();
  ((i += `<section class="card"><div class="cardhead"><h2 class="sub">Metronom</h2><button class="play" id="metBtn">${"met" === rt.on ? "Durdur" : PLAY_ICON + "Başlat"}</button></div>`),
    (i += `<div class="beats">${t.map((t, e) => `<span id="beat${e}" class="${2 === t ? "acc" : 1 === t ? "acc2" : ""}">${e + 1}</span>`).join("")}</div>`),
    (i += `<p class="pick-label">Ölçü</p><div class="chips" style="margin-bottom:${AKSAK[st.sig] ? 6 : 12}px">${Object.keys(
      SIGS,
    )
      .map(
        (t) =>
          `<button data-sig="${t}" aria-pressed="${st.sig === t}">${t}${AKSAK[t] ? " <small>aksak</small>" : ""}</button>`,
      )
      .join("")}</div>`),
    AKSAK[st.sig] &&
      (i += `<p class="hint" style="margin:0 0 12px"><b>${st.sig} = ${AKSAK[st.sig][0]}</b>. ${AKSAK[st.sig][1]} Aksak ölçülerde ölçü eşit olmayan gruplara bölünür; her grubun başı vurgulu tıklar. Tempo sekizlik notaya göredir.</p>`),
    e
      ? AKSAK[st.sig] ||
        (i += `<p class="hint" style="margin:0">/8 ölçülerde tempo sekizlik nota üzerinden sayılır. Vurgular ${"12/8" === st.sig ? "3+3+3+3" : "3+3"} gruplamasını gösterir.</p>`)
      : (i += `<p class="pick-label">Bölüm</p><div class="chips">${SUBS.map(([t, e]) => `<button data-sub="${t}" aria-pressed="${st.sub === t}">${e}</button>`).join("")}</div>`),
    (i += "</section>"),
    (i += `<section class="card"><div class="cardhead"><h2 class="sub">Davul</h2><button class="play" id="drumBtn">${"drum" === rt.on ? "Durdur" : PLAY_ICON + "Başlat"}</button></div>`),
    (i += `<div class="chips" style="margin-bottom:12px">${PATS.map((t, e) => `<button data-pat="${e}" aria-pressed="${st.pat === e}">${t.n}</button>`).join("")}</div>`),
    (i += `<p class="hint" style="margin:0 0 8px">${a.n}: ${a.sig}, ${a.sig.endsWith("/8") && 3 === a.spb ? "tempo noktalı dörtlüğe göre" : "tempo dörtlük notaya göre"}. Koyu kare vuruş, açık kare hafif vuruş.</p>`),
    (i += `<div class="grid-wrap"><div class="dgrid" style="grid-template-columns:max-content repeat(${n},minmax(9px,1fr))">`));
  for (const [t, e] of Object.entries(a.tr))
    ((i += `<span class="tl">${TRK[t]}</span>`),
      (i += [...e]
        .map(
          (t, e) =>
            `<i data-col="${e}" class="${"x" === t ? "on" : "o" === t ? "soft" : ""}${e % a.spb === 0 ? " bt" : ""}"></i>`,
        )
        .join("")));
  return ((i += "</div></div></section>"), i);
}
function bar() {
  return `<div class="tbar"><span>${"met" === rt.on ? `Metronom, ${st.sig}` : "jam" === rt.on ? `Eşlik, ${nn(st.root)} ${JAM[st.jam].n}` : "strum" === rt.on ? `Tıngırdatma, ${curStrum().n}` : "spd" === rt.on ? "Hız antrenörü," : `Davul, ${PATS[st.pat].n}`} <b id="barBpm">${st.bpm}</b> BPM</span><button class="ghost" data-bpm="-5" aria-label="Tempoyu düşür">−</button><button class="ghost" data-bpm="5" aria-label="Tempoyu artır">+</button><button class="play" id="stopRt">Durdur</button></div>`;
}
function setBpm(t) {
  st.bpm = Math.max(30, Math.min(240, Math.round(t)));
  const e = document.getElementById("bpmVal");
  e && (e.textContent = st.bpm);
  const a = document.getElementById("barBpm");
  a && (a.textContent = st.bpm);
  const n = document.getElementById("bpm");
  n && +n.value !== st.bpm && (n.value = st.bpm);
}
document.getElementById("app").addEventListener("input", (t) => {
  if (jcInput(t.target)) return;
  if (gkInput(t.target)) return;
  if (fnInput(t.target)) return;
  if (ysInput(t.target)) return;
  if (rfInput(t.target)) return;
  if (fxInput(t.target)) return;
  if (dnInput(t.target)) return;
  if (btInput(t.target)) return;
  if (lpInput(t.target)) return;
  if (
    ("bpm" === t.target.id && setBpm(+t.target.value), "capoIn" === t.target.id)
  ) {
    st.capoSong = t.target.value;
    const e = document.getElementById("capoOut");
    return void (e && (e.innerHTML = capoTable()));
  }
  const e = t.target.dataset && t.target.dataset.ftab;
  if (void 0 !== e) {
    let a = t.target.value.replace(/[^0-9]/g, "").slice(0, 2);
    ("" !== a && +a > 22 && (a = "22"),
      t.target.value !== a && (t.target.value = a),
      (st.fd[+e] = "" === a ? -1 : +a),
      fitFs());
    const n = document.getElementById("fOut");
    return void (n && (n.innerHTML = finderOut()));
  }
  const a = t.target.dataset && t.target.dataset.su;
  a &&
    ((st.su[a] = "" === t.target.value ? "" : t.target.value),
    saveSu(),
    updEval(a));
});
const IVT = [
    {
      s: 0,
      cat: "tam",
      ab: "P1",
      nm: "tam birli",
      d: 1,
      alt: ["d2", "eksik ikili", 2],
      map: "KÖK",
    },
    {
      s: 1,
      cat: "kucuk",
      ab: "m2",
      nm: "küçük ikili",
      d: 2,
      alt: ["A1", "artık birli", 1],
      map: "♭9",
      ext: "♭2 / ♭9",
    },
    {
      s: 2,
      cat: "buyuk",
      ab: "M2",
      nm: "büyük ikili",
      d: 2,
      alt: ["d3", "eksik üçlü", 3],
      map: "9",
      ext: "2 / 9",
    },
    {
      s: 3,
      cat: "kucuk",
      ab: "m3",
      nm: "küçük üçlü",
      d: 3,
      alt: ["A2", "artık ikili", 2],
      map: "♭3/♯9",
      ext: "♭3 (minör üçlü)",
    },
    {
      s: 4,
      cat: "buyuk",
      ab: "M3",
      nm: "büyük üçlü",
      d: 3,
      alt: ["d4", "eksik dörtlü", 4],
      map: "3",
      ext: "3 (majör üçlü)",
    },
    {
      s: 5,
      cat: "tam",
      ab: "P4",
      nm: "tam dörtlü",
      d: 4,
      alt: ["A3", "artık üçlü", 3],
      map: "4/11",
      ext: "4 / 11",
    },
    {
      s: 6,
      cat: "tri",
      ab: "A4",
      nm: "artık dörtlü",
      d: 4,
      alt: ["d5", "eksik beşli", 5],
      map: "♭5/♯11",
      ext: "♯11 / ♭5, triton",
    },
    {
      s: 7,
      cat: "tam",
      ab: "P5",
      nm: "tam beşli",
      d: 5,
      alt: ["d6", "eksik altılı", 6],
      map: "5",
    },
    {
      s: 8,
      cat: "kucuk",
      ab: "m6",
      nm: "küçük altılı",
      d: 6,
      alt: ["A5", "artık beşli", 5],
      map: "♯5/♭13",
      ext: "♭6 / ♭13",
    },
    {
      s: 9,
      cat: "buyuk",
      ab: "M6",
      nm: "büyük altılı",
      d: 6,
      alt: ["d7", "eksik yedili", 7],
      map: "6/13",
      ext: "6 / 13",
    },
    {
      s: 10,
      cat: "kucuk",
      ab: "m7",
      nm: "küçük yedili",
      d: 7,
      alt: ["A6", "artık altılı", 6],
      map: "♭7",
      ext: "♭7 (dominant yedili)",
    },
    {
      s: 11,
      cat: "buyuk",
      ab: "M7",
      nm: "büyük yedili",
      d: 7,
      alt: ["d8", "eksik sekizli", 8],
      map: "7",
      ext: "7 (majör yedili)",
    },
    {
      s: 12,
      cat: "tam",
      ab: "P8",
      nm: "tam sekizli (oktav)",
      d: 8,
      alt: ["A7", "artık yedili", 7],
      map: "KÖK",
    },
  ],
  IVCOL = {
    tam: "var(--fifth)",
    buyuk: "var(--third)",
    kucuk: "var(--seventh)",
    tri: "var(--ext)",
  };
function mapCat(t) {
  return (
    {
      0: "root",
      3: "third",
      4: "third",
      6: "fifth",
      7: "fifth",
      8: "fifth",
      10: "seventh",
      11: "seventh",
    }[t] || "ext"
  );
}
function fb(t) {
  const e = t.from || 0,
    a = t.to,
    n = t.fw || 46,
    i = (t.top || 0) + 20,
    r = t.sh || 30,
    s = 0 === e && (t.dots || []).some((t) => t.pill && 0 === t.f),
    l = s ? 24 + n : 40,
    o = 0 === e ? a : a - e + 1,
    d = l + n * o + 16,
    c = i + 5 * r + 40,
    u = (t) =>
      0 === e
        ? 0 === t
          ? s
            ? l - n / 2 - 5
            : l - 18
          : l + n * (t - 0.5)
        : l + n * (t - e + 0.5),
    m = (t) => i + r * (5 - t);
  let p = `<svg class="mir" viewBox="0 0 ${d} ${c}" width="${d}" height="${c}" role="img" aria-label="${t.aria || "Klavye"}">`;
  p += `<rect x="${l}" y="${i - 12}" width="${n * o}" height="${5 * r + 24}" fill="var(--board)" rx="3"/>`;
  for (let t = Math.max(1, e); t <= a; t++)
    ([3, 5, 7, 9, 15, 17, 19, 21].includes(t) &&
      (p += `<circle cx="${u(t)}" cy="${i + 2.5 * r}" r="5" fill="#EFE6D2" opacity=".2"/>`),
      12 === t &&
        (p += `<circle cx="${u(t)}" cy="${i + 1.5 * r}" r="5" fill="#EFE6D2" opacity=".2"/><circle cx="${u(t)}" cy="${i + 3.5 * r}" r="5" fill="#EFE6D2" opacity=".2"/>`));
  for (let t = 0; t <= o; t++) {
    const a = 0 === e && 0 === t;
    p += `<line x1="${l + n * t}" x2="${l + n * t}" y1="${i - 12}" y2="${i + 5 * r + 12}" stroke="${a ? "var(--bone)" : "var(--fret)"}" stroke-width="${a ? 7 : 2}"/>`;
  }
  for (let e = 0; e < 6; e++)
    p += `<line x1="${l}" x2="${l + n * o}" y1="${m(e)}" y2="${m(e)}" stroke="var(--string)" stroke-width="${(2.4 - 0.32 * e).toFixed(2)}"/><text x="6" y="${m(e) + 5}" font-size="13" font-weight="${t.hiStr === e ? 700 : 400}" fill="${t.hiStr === e ? "var(--ink)" : "var(--muted)"}">${STR[e]}</text>`;
  for (let t = Math.max(1, e); t <= a; t++)
    p += `<text x="${u(t)}" y="${c - 6}" text-anchor="middle" font-size="12" fill="var(--muted)">${t}</text>`;
  return (
    (t.bands || []).forEach((t) => {
      const e = u(t.from) - n / 2 + 3,
        a = u(t.to) + n / 2 - 3;
      ((p += `<rect x="${e}" y="${i - 14}" width="${a - e}" height="${5 * r + 28}" rx="8" fill="${t.col}" fill-opacity=".2" stroke="${t.col}" stroke-width="1.5"/>`),
        t.lab &&
          (p += `<text x="${(e + a) / 2}" y="${i - 18 - (t.alt ? 13 : 0)}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${t.col}">${t.lab}</text>`));
    }),
    (t.lines || []).forEach(
      (t) =>
        (p += `<line x1="${u(t[1])}" y1="${m(t[0])}" x2="${u(t[3])}" y2="${m(t[2])}" stroke="${t[4]}" stroke-width="3" stroke-dasharray="${t[5] ? "5 4" : "0"}" stroke-linecap="round" opacity=".9"/>`),
    ),
    (t.dots || []).forEach((t) => {
      const e = u(t.f),
        a = m(t.i),
        i = t.col || `var(--${t.cat || "ext"})`,
        r = t.txt || ("root" !== t.cat || t.col ? "#fff" : "#2A1C05"),
        s =
          void 0 !== t.midi
            ? `data-midi="${t.midi}" style="cursor:pointer"`
            : "";
      if (((p += `<g ${s} opacity="${void 0 === t.op ? 1 : t.op}">`), t.pill)) {
        const s = n - 6;
        p += `<rect x="${e - s / 2}" y="${a - 11}" width="${s}" height="22" rx="6" fill="${i}"/><text x="${e}" y="${a + 4}" text-anchor="middle" font-size="${t.lab.length > 4 ? 9.5 : 11}" font-weight="700" fill="${r}" pointer-events="none">${t.lab}</text>`;
      } else {
        const n = t.r || 11;
        ((p += `<circle cx="${e}" cy="${a}" r="${n}" fill="${i}" ${void 0 !== t.fo ? `fill-opacity="${t.fo}"` : ""} ${t.sk ? `stroke="${t.sk}" stroke-width="2"` : t.ring ? 'stroke="#fff" stroke-width="2.5"' : "root" === t.cat ? 'stroke="var(--bone)" stroke-width="2"' : ""} ${t.dash ? 'stroke-dasharray="3 2"' : ""}/>`),
          t.lab &&
            (p += `<text x="${e}" y="${a + 4.5}" text-anchor="middle" font-size="${t.lab.length > 2 ? 10 : t.lab.length > 1 ? 11.5 : 13}" font-weight="700" fill="${r}" pointer-events="none">${t.lab}</text>`));
      }
      p += "</g>";
    }),
    (p += "</svg>"),
    0 !== e || a <= 12 || t.noSplit
      ? p
      : nkOut(p, {
          W: d,
          H: c,
          L: l,
          w11: l + 11 * n,
          w12: l + 12 * n,
          ys: [0, 1, 2, 3, 4, 5].map(m),
          lx: 6,
        })
  );
}
function intervalUI(t) {
  const e = t.root,
    a = t.rootPc;
  let n = `<h2 class="sub">Aralık tablosu</h2><p class="hint" style="margin:0 0 10px">Kök ${nn(e)} için her yarım ses adımında hangi aralık ve hangi nota var. Aynı perdeye birden fazla ad düşebilir; hangisinin kullanılacağı akorun ya da gamın yazımına göre değişir. Bir satıra dokununca önce kök, sonra aralık, sonra ikisi birlikte çalar.</p>`;
  ((n += `<div class="ivlist">${IVT.map((t) => {
    const a = nn(spell(e, t.d, t.s)),
      n = nn(spell(e, t.alt[2], t.s));
    return `<button class="ivrow" data-ivs="${t.s}" style="--c:${IVCOL[t.cat]}"><span class="ivn">${t.s}</span><span class="ivm"><b>${t.nm}</b> <small>${t.ab}${t.ext ? ", " + t.ext : ""}</small><br><span class="ivalt">Eşdeğer ad: ${t.alt[1]} (${t.alt[0]}), ${n}</span></span><span class="ivnote">${a}</span></button>`;
  }).join("")}</div>`),
    (n += `<div class="legend" style="margin:10px 0 0">${[
      ["tam", "tam"],
      ["buyuk", "büyük"],
      ["kucuk", "küçük"],
      ["tri", "triton"],
    ]
      .map(([t, e]) => `<span style="--c:${IVCOL[t]}"><i></i>${e}</span>`)
      .join("")}</div>`),
    (n +=
      '<p class="hint">Kural: büyük bir aralık yarım ses küçülürse küçük, küçük aralık yarım ses daha küçülürse eksik olur. Tam ya da büyük aralık yarım ses büyürse artık olur. 9, 11 ve 13 aslında 2, 4 ve 6\'nın bir oktav üstüdür.</p>'));
  const i = st.rstr;
  let r = (((a - TUNING[i]) % 12) + 12) % 12;
  r < 3 && (r += 12);
  const s = r - 3,
    l = r + 3,
    o = [];
  for (let n = 0; n < 6; n++)
    for (let i = s; i <= l; i++) {
      const r = TUNING[n] + i,
        s = ((r % 12) - a + 12) % 12,
        l = IVT[s],
        d = "all" === st.ihl || t.byPc[r % 12];
      o.push({
        i: n,
        f: i,
        pill: !0,
        cat: mapCat(s),
        lab: "note" === st.mode ? nn(spell(e, l.d, l.s)) : l.map,
        op: d ? 1 : 0.18,
        midi: r,
      });
    }
  return (
    (n +=
      '<h2 class="sub" style="margin-top:22px">Kök teline göre aralık haritası</h2>'),
    (n += `<div class="row"><div class="chips">${[0, 1, 2].map((t) => `<button data-rstr="${t}" aria-pressed="${i === t}">Kök ${6 - t}. telde</button>`).join("")}</div></div>`),
    (n += `<div class="row"><div class="seg" role="group" aria-label="Etiket"><button data-mode="interval" aria-pressed="${"note" !== st.mode}">Aralık</button><button data-mode="note" aria-pressed="${"note" === st.mode}">Nota</button></div><div class="chips"><button data-ihl="all" aria-pressed="${"all" === st.ihl}">Tüm aralıklar</button><button data-ihl="ch" aria-pressed="${"ch" === st.ihl}">Sadece ${t.sym}</button></div></div>`),
    (n += `<div class="neck">${fb({ from: s, to: l, fw: Math.max(32, Math.min(52, Math.floor((Math.min(innerWidth, 1160) - 32 - 56) / 7))), dots: o, hiStr: i, aria: "Aralık haritası" })}</div>`),
    (n += `<p class="hint">Kök ${nn(e)}, ${6 - i}. telin ${r}. perdesinde. Bu kalıp sabittir: kökü hangi perdeye taşırsan taşı, çevresindeki aralıklar aynı yerlerde durur. "Sadece ${t.sym}" seçilince seçili akorun sesleri öne çıkar; akor şeklinin bu haritadan nasıl çıktığını görürsün. Hücrelere dokununca ses çalar.</p>`),
    n
  );
}
const CYCLE = [
    { l: 5, a: 0 },
    { l: 1, a: 0 },
    { l: 4, a: 0 },
    { l: 0, a: 0 },
    { l: 3, a: 0 },
    { l: 6, a: -1 },
    { l: 2, a: -1 },
    { l: 5, a: -1 },
    { l: 1, a: -1 },
    { l: 4, a: -1 },
    { l: 6, a: 0 },
    { l: 2, a: 0 },
  ],
  TRI = {
    maj: ["R", "M3", "P5"],
    m: ["R", "b3", "P5"],
    dim: ["R", "b3", "b5"],
    aug: ["R", "M3", "s5"],
  },
  TRIN = { maj: "Majör", m: "Minör", dim: "Eksik", aug: "Artık" },
  INVN = ["Kök", "1. çevrim", "2. çevrim"],
  INVC = ["var(--root)", "var(--third)", "var(--fifth)"],
  MAP_SECTIONS = [
    ["notes", "Notalar"],
    ["ref", "Referans perdeler"],
    ["uni", "Aynı nota"],
    ["oct", "Oktavlar"],
    ["tri", "Triadlar"],
    ["shape", "Şekil kaydırma"],
    ["prog", "I–IV–V"],
    ["quiz", "Alıştırma"],
  ];
function rootOf(t) {
  return (
    (t = ((t % 12) + 12) % 12),
    pcOf(st.root) === t ? { l: st.root.l, a: st.root.a } : rootPref(t)
  );
}
function posOn(t, e, a) {
  let n = (((e - TUNING[t]) % 12) + 12) % 12;
  for (; n < (a || 0);) n += 12;
  return n;
}
function triadShapes(t, e, a) {
  const n = tonesFor(t, TRI[e]),
    i = n.tones.map((t) => t.pc),
    r = [
      [0, 1, 2],
      [0, 2, 1],
      [1, 0, 2],
      [1, 2, 0],
      [2, 0, 1],
      [2, 1, 0],
    ],
    s = new Set(),
    l = [];
  for (const t of r) {
    const e = [0, 1, 2].map((e) => {
      const n = (((i[t[e]] - TUNING[a + e]) % 12) + 12) % 12;
      return [n, n + 12, n + 24].filter((t) => t <= 22);
    });
    for (const a of e[0])
      for (const n of e[1])
        for (const i of e[2]) {
          const e = [a, n, i],
            r = Math.max(...e),
            o = Math.min(...e);
          if (r - o > 3) continue;
          const d = e.join(",");
          s.has(d) ||
            (s.add(d), l.push({ fr: e, inv: t[0], minF: o, maxF: r }));
        }
  }
  return { tf: n, list: l.sort((t, e) => t.minF - e.minF) };
}
const NOTE_COL = [
  ["#C95A55", "#fff"],
  ["#D08A3E", "#241A0E"],
  ["#CDAA48", "#241A0E"],
  ["#6A9A52", "#fff"],
  ["#3E9A93", "#fff"],
  ["#5279BE", "#fff"],
  ["#8C65B5", "#fff"],
];
function ntcSeg(t, e) {
  return `<div class="seg" role="group" aria-label="Nota renkleri"><button data-ntc="mono" aria-pressed="${"mono" === st.ntc}">Tek renk</button><button data-ntc="color" aria-pressed="${"mono" !== st.ntc}">Renklendir</button></div>${"mono" !== st.ntc && t ? `<div class="seg" role="group" aria-label="Diyez ve bemollerin rengi"><button data-nta="gray" aria-pressed="${"tint" !== st.nta}">${e} gri</button><button data-nta="tint" aria-pressed="${"tint" === st.nta}">${e} ana sesin tonu</button></div>` : ""}`;
}
function noteCol(t) {
  if ("mono" === st.ntc) return null;
  const e = NOTE_COL[t.l];
  return t.a
    ? "tint" === st.nta
      ? { col: e[0], fo: 0.32, sk: e[0], txt: "#fff", op: 1, tint: !0 }
      : { col: "var(--muted)", txt: "#fff", gray: !0 }
    : { col: e[0], txt: e[1] };
}
function mapUI(t, e) {
  if (e) {
    const a = st.ms;
    let n;
    st.ms = e;
    try {
      n = mapUI(t);
    } finally {
      st.ms = a;
    }
    return n.replace(
      /^<div class="chips" style="margin-bottom:14px">.*?<\/div>/,
      "",
    );
  }
  let a = `<div class="chips" style="margin-bottom:14px">${MAP_SECTIONS.map(([t, e]) => `<button data-ms="${t}" aria-pressed="${st.ms === t}">${e}</button>`).join("")}</div>`;
  const n = t.root,
    i = t.rootPc,
    r = (t, e) =>
      `<section class="card" style="margin-top:0"><h2 class="sub" style="margin:0 0 6px">${t}</h2>${!uniformTuning() && ["ref", "uni", "oct", "shape"].includes(st.ms) ? '<p class="tnote">Buradaki açıklamalar standart akora göredir; diyagramlar seçili akorda hesaplanır.</p>' : ""}${e}</section>`;
  if ("notes" === st.ms) {
    const t = [];
    for (let e = 0; e < 6; e++)
      for (let a = 0; a <= 12; a++) {
        const n = (TUNING[e] + a) % 12,
          i = LETTER_PC.indexOf(n);
        if (i < 0 && "nat" === st.ntm) continue;
        const r = {
          i: e,
          f: a,
          lab:
            i >= 0
              ? LETTERS[i]
              : "flat" === st.ntm
                ? SIMPLE[n].replace("C♯", "D♭").replace("F♯", "G♭")
                : [
                    "C♯",
                    "C♯",
                    "D♯",
                    "D♯",
                    "E",
                    "F",
                    "F♯",
                    "F♯",
                    "G♯",
                    "G♯",
                    "A♯",
                    "A♯",
                  ][n],
          col: i >= 0 ? "var(--ink)" : "var(--muted)",
          op: i >= 0 ? 1 : 0.85,
          midi: TUNING[e] + a,
          r: i >= 0 ? 11 : 10,
        };
        if ("mono" !== st.ntc) {
          const t =
              i >= 0
                ? i
                : LETTER_PC.indexOf((n + ("flat" === st.ntm ? 1 : 11)) % 12),
            e = NOTE_COL[t];
          i >= 0
            ? ((r.col = e[0]), (r.txt = e[1]))
            : "tint" === st.nta &&
              ((r.col = e[0]),
              (r.fo = 0.32),
              (r.sk = e[0]),
              (r.txt = "#fff"),
              (r.op = 1));
        }
        t.push(r);
      }
    (t.forEach((t) => {
      "var(--ink)" === t.col && (t.col = "#2B3640");
    }),
      (a += r(
        "Teller ve notalar",
        `<p class="fd">Teller kalından inceye E A D G B E. Akılda kalsın diye: <b>E</b>ski <b>A</b>rabalar <b>D</b>ağ <b>G</b>ibi <b>B</b>üyük <b>E</b>ngeller. 6. ve 1. tel ikisi de E olduğu için notaları birebir aynı dizilir; aslında öğrenilecek beş tel var.</p>\n    <div class="row" style="margin-top:10px"><div class="seg"><button data-ntm="nat" aria-pressed="${"nat" === st.ntm}">Doğal</button><button data-ntm="sharp" aria-pressed="${"sharp" === st.ntm}">♯ ile</button><button data-ntm="flat" aria-pressed="${"flat" === st.ntm}">♭ ile</button></div>${ntcSeg("nat" !== st.ntm, "flat" === st.ntm ? "♭" : "♯")}</div>\n    <div class="neck">${fb({ from: 0, to: 12, dots: t })}</div>\n    <p class="fd" style="margin-top:8px">Müzik alfabesi yedi harftir: A B C D E F G, sonra başa döner. Harfler arası çoğunlukla iki perdedir (tam ses). İstisna B–C ve E–F: bunlar yan yanadır (yarım ses). Aradaki boşluklar diyez ya da bemolle adlandırılır; C♯ ile D♭ aynı perdedir. 12. perdede her tel kendi açık notasına bir oktav yukarıda döner.</p>`,
      )));
  }
  if ("ref" === st.ms) {
    const t = st.refp,
      e = [],
      n = [];
    if (5 === t)
      for (let t = 0; t < 6; t++) {
        const a = 3 === t ? 4 : 5;
        (e.push({
          i: t,
          f: a,
          lab: SIMPLE[(TUNING[t] + a) % 12],
          cat: "third",
          midi: TUNING[t] + a,
        }),
          t < 5 &&
            (e.push({
              i: t + 1,
              f: 0,
              lab: STR[t + 1],
              cat: "ext",
              midi: TUNING[t + 1],
            }),
            n.push([t, a, t + 1, 0, "var(--third)", !0])));
      }
    if (7 === t) {
      for (let t = 0; t < 6; t++) {
        const a = 7;
        e.push({
          i: t,
          f: a,
          lab: SIMPLE[(TUNING[t] + a) % 12],
          cat: "fifth",
          midi: TUNING[t] + a,
        });
      }
      for (let t = 0; t < 5; t++) {
        const a = 3 === t ? 8 : 7;
        (e.push({
          i: t + 1,
          f: a,
          lab: SIMPLE[TUNING[t] % 12],
          cat: "seventh",
          midi: TUNING[t + 1] + a,
        }),
          n.push([t, 0, t + 1, a, "var(--seventh)", !0]),
          e.push({ i: t, f: 0, lab: STR[t], cat: "ext", midi: TUNING[t] }));
      }
    }
    if (12 === t)
      for (let t = 0; t < 6; t++)
        (e.push({ i: t, f: 0, lab: STR[t], cat: "ext", midi: TUNING[t] }),
          e.push({
            i: t,
            f: 12,
            lab: STR[t],
            cat: "root",
            midi: TUNING[t] + 12,
          }),
          n.push([t, 0, t, 12, "var(--root)", !0]));
    const i = {
      5: "Her telin 5. perdesi, bir üstteki ince telin açık notasıdır (gitarı kulaktan akort etmenin mantığı). Tek istisna G teli: B telinin sesi G telinin 4. perdesindedir. 5. perde sütununu kalından inceye A D G C E A diye ezberle.",
      7: "Her telin 7. perdesi B E A D F♯ B dizisini verir. Bir alt teldeki 7. perde, üst telin açık notasının bir oktav yukarısıdır; G teliyle B teli arasında bu 8 perdedir.",
      12: "12. perde açık tellerin oktavıdır, bu yüzden çift nokta vardır. 12. perdeden sonra her şey aynı sırayla bir oktav yukarıda tekrar eder.",
    }[t];
    a += r(
      "Referans perdeler",
      `<div class="row"><div class="chips">${[5, 7, 12].map((e) => `<button data-refp="${e}" aria-pressed="${t === e}">${e}. perde</button>`).join("")}</div></div><div class="neck">${fb({ from: 0, to: 12, dots: e, lines: n })}</div><p class="fd" style="margin-top:8px">${i} Bilinmeyen bir notayı ararken en yakın referans perdeden yukarı ya da aşağı sayarsın.</p>`,
    );
  }
  if ("uni" === st.ms) {
    const t = [],
      e = [],
      s = [
        "var(--root)",
        "var(--third)",
        "var(--fifth)",
        "var(--seventh)",
        "var(--ext)",
        "#C2603A",
      ],
      l = [];
    for (let t = 0; t < 6; t++)
      for (let e = 0; e <= 22; e++)
        (TUNING[t] + e) % 12 === i && l.push({ i: t, f: e, p: TUNING[t] + e });
    const o = [...new Set(l.map((t) => t.p))].sort((t, e) => t - e),
      d = (t) => s[o.indexOf(t) % s.length];
    for (const t of l)
      for (const a of l)
        a.i === t.i + 1 &&
          a.p === t.p &&
          e.push([t.i, t.f, a.i, a.f, d(t.p), !0]);
    l.forEach((e) =>
      t.push({ i: e.i, f: e.f, lab: nn(n), col: d(e.p), midi: e.p }),
    );
    const c = o
      .map(
        (t, e) =>
          `<span style="--c:${d(t)}"><i></i>${nn(n)}${Math.floor(t / 12) - 1}</span>`,
      )
      .join("");
    a += r(
      "Aynı nota başka telde",
      `<p class="fd">Bir notanın aynısı (aynı yükseklikte) bir ince telde ${uniformTuning() ? "5" : "birkaç"} perde geride durur.${uniformTuning() ? " G telinden B teline geçerken bu fark 4 perdedir; çünkü B teli G telinin 4. perdesine akort edilir." : ""} Aşağıda sapın tamamındaki bütün ${nn(n)} sesleri var: <b>aynı renkteki noktalar aynı yükseklikteki sestir</b> ve kesik çizgiyle birbirine bağlıdır.</p><div class="neck">${fb({ from: 0, to: 22, dots: t, lines: e })}</div><div class="legend" style="margin-top:6px">${c}</div><p class="fd" style="margin-top:8px">Renk numarası oktavı gösterir (örneğin ${nn(n)}3, ${nn(n)}4). B teli kuralı her şekil için geçerli: bir şekli G telinden B teline taşırken B teline düşen notayı bir perde ileri al.</p>`,
    );
  }
  if ("oct" === st.ms) {
    const t = [],
      e = [];
    for (let e = 0; e < 6; e++)
      for (let a = 0; a <= 22; a++)
        (TUNING[e] + a) % 12 === i &&
          t.push({ i: e, f: a, lab: nn(n), cat: "root", midi: TUNING[e] + a });
    ("pairs" === st.octm
      ? [
          [0, 2, "var(--third)"],
          [1, 3, "var(--fifth)"],
          [2, 4, "var(--seventh)"],
          [3, 5, "var(--ext)"],
        ].forEach(([t, a, n]) => {
          const r = 12 - (TUNING[a] - TUNING[t]);
          if (!(r < 0))
            for (let s = 0; s + r <= 22; s++)
              (TUNING[t] + s) % 12 === i && e.push([t, s, a, s + r, n, !1]);
        })
      : [
          [0, 2, 4, "var(--third)"],
          [1, 3, 5, "var(--fifth)"],
        ].forEach(([t, a, n, r]) => {
          const s = 12 - (TUNING[a] - TUNING[t]),
            l = 12 - (TUNING[n] - TUNING[a]);
          if (!(s < 0 || l < 0))
            for (let o = 0; o + s + l <= 22; o++)
              (TUNING[t] + o) % 12 === i &&
                (e.push([t, o, a, o + s, r, !1]),
                e.push([a, o + s, n, o + s + l, r, !1]));
        }),
      (a += r(
        "Oktav şekilleri",
        `<div class="row"><div class="chips"><button data-octm="pairs" aria-pressed="${"pairs" === st.octm}">İki tel atlayarak</button><button data-octm="three" aria-pressed="${"three" === st.octm}">3 oktav zinciri</button></div></div><div class="neck">${fb({ from: 0, to: 22, dots: t, lines: e })}</div>\n    <p class="fd" style="margin-top:8px">${"pairs" === st.octm ? "Bir teli atlayarak oktav bulma: 6. telden 4. tele ve 5. telden 3. tele <b>2 perde ileri</b>; 4. telden 2. tele ve 3. telden 1. tele <b>3 perde ileri</b> (B teli yine bir perde kaydırır)." : `İki oktav şekli uç uca eklenince aynı sesin üç oktavı çıkar: 6→4→2 telleri (+2, +3 perde) ve 5→3→1 telleri (+2, +3 perde). Tüm ${nn(n)} sesleri sapta bu iki zincirin içinde.`} Gitarı üç tel çifti gibi düşün: 6–5, 4–3, 2–1. Kalın çiftte çaldığın bir kalıp, orta çiftte 2 perde, ince çiftte 3 perde daha ileride bir oktav yukarıda tekrar eder.</p>`,
      )));
  }
  if ("tri" === st.ms) {
    const e = st.tq || (TRI[t.T.id] ? t.T.id : "maj"),
      i = st.tset,
      { tf: s, list: l } = triadShapes(n, e, i),
      o = [],
      d = [];
    l.forEach((t, e) => {
      (d.push({
        from: t.minF,
        to: t.maxF,
        col: INVC[t.inv],
        lab: ["K", "1", "2"][t.inv],
        alt: e % 2 == 1,
      }),
        t.fr.forEach((t, e) => {
          const a = i + e,
            n = s.byPc[(TUNING[a] + t) % 12];
          o.push({
            i: a,
            f: t,
            lab: "note" === st.mode ? n.nn : n.lab,
            cat: n.cat,
            midi: TUNING[a] + t,
          });
        }));
    });
    const c = [
      [3, "1-2-3"],
      [2, "2-3-4"],
      [1, "3-4-5"],
      [0, "4-5-6"],
    ];
    a += r(
      "Triadlar ve çevrimler",
      `<p class="fd">Üç sesli akora triad denir: kök, üçlü ve beşli. Yan yana üç telde, en alttaki sese göre üç şekli vardır: <b>kök durumu</b> (en altta kök), <b>1. çevrim</b> (en altta üçlü) ve <b>2. çevrim</b> (en altta beşli). Bu üç şekil sırayla sap boyunca tekrar eder.</p>\n    <div class="row" style="margin-top:10px"><div class="chips">${Object.keys(
        TRI,
      )
        .map(
          (t) =>
            `<button data-tq="${t}" aria-pressed="${e === t}">${nn(n)} ${TRIN[t].toLowerCase()}</button>`,
        )
        .join(
          "",
        )}</div></div>\n    <div class="row"><span class="pick-label" style="margin:0">Teller:</span><div class="chips">${c.map(([t, e]) => `<button data-tset="${t}" aria-pressed="${i === t}">${e}</button>`).join("")}</div>${seg(!1)}</div>\n    <div class="mini-tones">${s.tones.map((t) => `<span style="--c:var(--${t.cat})">${t.nn}<small>${t.lab}</small></span>`).join("")}</div>\n    <div class="neck">${fb({ from: 0, to: 22, dots: o, bands: d, top: 24 })}</div>\n    <div class="legend" style="margin-top:6px">${INVN.map((t, e) => `<span style="--c:${INVC[e]}"><i></i>${["K", "1", "2"][e]}: ${t}</span>`).join("")}</div>\n    <p class="fd" style="margin-top:8px">Majörden minöre geçmek için tek ses yeter: üçlüyü yarım ses (bir perde) indir. Eksik triadda beşli de bir perde iner; artık triadda beşli bir perde çıkar ve şekil her 4 perdede aynen tekrar eder.</p>`,
    );
  }
  if ("shape" === st.ms) {
    const t = st.fx,
      e = (t, e, a) => {
        const n = rootOf(t);
        return {
          cc: {
            root: n,
            T: {},
            ...tonesFor(n, TRI[e]),
            sym: nn(n) + ("m" === e ? "m" : ""),
          },
          v: pinV(a),
        };
      },
      n = e(4 + t, "m", [-1, -1, -1, t, t, t]),
      i = e(7 + t, "maj", [-1, -1, t, t, t, -1]),
      s = [0, 1, 3].map((t) => e(4 + t, "maj", [t, t + 2, t + 2, t + 1, t, t]));
    return (
      (a +=
        r(
          "Tek parmakla akor",
          `<p class="fd">İnce üç tel açıkken (G B E) Em çalar. Bu üç teli aynı perdede tek parmakla basıp kaydırırsan her perdede başka bir minör akor elde edersin. 2., 3. ve 4. teller aynı perdede basılınca da majör akor çıkar. Kalan teller susturulur.</p>\n    <div class="row" style="margin-top:10px;justify-content:center"><button class="nav" data-fx="-1" aria-label="Bir perde geri">−</button><b style="min-width:90px;text-align:center">${0 === t ? "Açık teller" : t + ". perde"}</b><button class="nav" data-fx="1" aria-label="Bir perde ileri">+</button></div>\n    <div class="caged">${[
            n,
            i,
          ]
            .map(
              (t, e) =>
                `<div class="cg"><h3>${t.cc.sym}</h3><p>${e ? "2-3-4. teller" : "1-2-3. teller"}</p>${diagram(t.cc, t.v, !0)}<div><button class="mini" data-play="${t.v.frets
                  .map((t, e) => (t < 0 ? "" : TUNING[e] + t))
                  .filter(Boolean)
                  .join(",")}">Çal</button></div></div>`,
            )
            .join("")}</div>`,
        ) +
        '<div style="height:12px"></div>' +
        r(
          "Eşik seni takip eder",
          `<p class="fd">Açık akorlar aslında şekildir. E şeklini bir perde yukarı taşıyıp eşiğin yerine işaret parmağıyla barre yaparsan F, üç perde taşırsan G olur. Bütün CAGED şekilleri böyle çalışır; CAGED sekmesinde her akor için görebilirsin.</p><div class="caged" style="grid-template-columns:repeat(3,1fr)">${s.map((t) => `<div class="cg"><h3>${t.cc.sym}</h3>${diagram(t.cc, t.v, !0)}</div>`).join("")}</div>\n    <p class="fd" style="margin-top:8px">Her akor şeklinin çevresinde bir gam şekli durur ve şekille birlikte kayar. Pentatonik sekmesindeki kutular bunun karşılığıdır. <button class="link" data-gotab="caged">CAGED'e git</button> <button class="link" data-gotab="gam">Gamlar'a git</button></p>`,
        )),
      a
    );
  }
  if ("prog" === st.ms) {
    const t = st.pk;
    let e = posOn(t, i, 0);
    e < 3 && (e += 12);
    const s = [],
      l = [];
    ([
      ["I", 0, 1, "maj"],
      ["ii", 2, 2, "m"],
      ["iii", 4, 3, "m"],
      ["IV", 5, 4, "maj"],
      ["V", 7, 5, "maj"],
      ["vi", 9, 6, "m"],
    ].forEach(([a, r, o, d], c) => {
      const u = (i + r) % 12;
      let m = null;
      for (const a of [t, t + 1])
        for (let n = Math.max(0, e - 3); n <= Math.min(22, e + 4); n++)
          if ((TUNING[a] + n) % 12 === u) {
            const i = Math.abs(n - e) + (a === t && c ? 0.5 : 0);
            (!m || i < m.sc) && (m = { i: a, f: n, sc: i });
          }
      const p = nn(spell(n, o, r)) + ("m" === d ? "m" : "");
      (l.push(`${a}: ${p}`),
        m &&
          s.push({
            i: m.i,
            f: m.f,
            pill: !0,
            lab: `${a} ${p}`,
            cat: 0 === c ? "root" : "m" === d ? "seventh" : "third",
            midi: TUNING[m.i] + m.f,
          }));
    }),
      (a += r(
        "Akor ilerlemesinde kök kalıpları",
        `<p class="fd">Bir ilerlemedeki akorların kökleri sapta sabit bir kalıp çizer. Kök 6. teldeyken IV aynı perdede 5. telde, V iki perde ileride 5. teldedir. Kök 5. teldeyse aynı kalıp 4. tele kayar. Kalıbı bir kez görünce her tonda aynı yerden çalarsın.</p>\n    <div class="row" style="margin-top:10px"><div class="chips">${[0, 1].map((e) => `<button data-pk="${e}" aria-pressed="${t === e}">I kökü ${6 - e}. telde</button>`).join("")}</div></div>\n    <div class="neck">${fb({ from: Math.max(0, e - 3), to: Math.min(22, e + 4), dots: s, fw: 58, hiStr: t })}</div>\n    <p class="fd" style="margin-top:8px">${nn(n)} majör tonunda: ${l.join(", ")}. Mavi tonlu kutular majör, mor tonlular minör akorlar. Kök 6. teldeki akorları E şekliyle, 5. teldekileri A şekliyle çalabilirsin. <button class="link" data-gotab="cof">Beşli çembere git</button></p>`,
      )));
  }
  if ("quiz" === st.ms) {
    const t = st.qz,
      e = CYCLE[t.i % 12],
      n = pcOf(e),
      i = [];
    let s = "";
    const l = noteCol(e);
    if ("h" === t.m) {
      const a = (((n - TUNING[t.str]) % 12) + 12) % 12;
      (t.show &&
        (i.push({
          i: t.str,
          f: a,
          lab: nn(e),
          cat: "root",
          midi: TUNING[t.str] + a,
        }),
        0 === a &&
          i.push({
            i: t.str,
            f: 12,
            lab: nn(e),
            cat: "root",
            midi: TUNING[t.str] + 12,
          })),
        (s = `${6 - t.str}. telde (${STR[t.str]}) bul`));
    } else {
      if (t.show)
        for (let t = 0; t < 6; t++) {
          let a = (((n - TUNING[t]) % 12) + 12) % 12;
          (0 === a && (a = 12),
            i.push({
              i: t,
              f: a,
              lab: nn(e),
              cat: "root",
              midi: TUNING[t] + a,
            }));
        }
      s = "6. telden 1. tele her telde bul";
    }
    a += r(
      "Nota bulma alıştırması",
      `<p class="fd">Notalar dörtlüler sırasıyla gelir (A D G C F B♭ E♭ A♭ D♭ G♭ B E), böylece telde sürekli atlarsın. Notayı bulurken adını yüksek sesle söyle. Otomatik modda metronom çalar: 3. vuruşta cevap görünür, 4 vuruş sonra sıradaki nota gelir. Tempo Ritim sekmesindeki tempoyla aynı (${st.bpm} BPM).</p>\n    <div class="row" style="margin-top:10px"><div class="seg"><button data-qm="h" aria-pressed="${"h" === t.m}">Tek tel</button><button data-qm="v" aria-pressed="${"v" === t.m}">Tüm teller</button></div>${ntcSeg(!0, "♯/♭")}</div>\n    <div class="quiz"><div class="qnote"${l && !l.gray ? ` style="color:${l.col}"` : ""}>${nn(e)}</div><div class="qtxt">${s}</div></div>\n    <div class="neck">${fb({ from: 0, to: 12, dots: l ? i.map((t) => ({ ...t, cat: void 0, col: l.col, txt: l.txt, fo: l.fo, sk: l.sk, op: l.op })) : i, hiStr: "h" === t.m ? t.str : void 0 })}</div>\n    <div class="actions" style="justify-content:center"><button class="ghost" id="qShow">${t.show ? "Gizle" : "Göster"}</button><button class="ghost" id="qNext">Sonraki</button><button class="play" id="qAuto">${t.auto ? "Durdur" : PLAY_ICON + "Otomatik"}</button></div>`,
    );
  }
  return a;
}
let qzTimer = null,
  qzBeat = 0;
function qzStop() {
  (clearInterval(qzTimer), (qzTimer = null), (st.qz.auto = !1));
}
function qzNext() {
  const t = st.qz;
  (t.i++,
    (t.show = !1),
    "h" === t.m && t.i % 12 == 0 && (t.str = (t.str + 1) % 6));
}
function qzStart() {
  (ac(), qzStop(), (st.qz.auto = !0), (qzBeat = 0), (st.qz.show = !1));
  const t = () => {
    if ("map" !== st.tab || "quiz" !== st.ms) return void qzStop();
    const t = qzBeat % 4;
    (click(ctx.currentTime + 0.01, 0 === t ? 2 : 0),
      2 === t && ((st.qz.show = !0), render()),
      3 === t &&
        setTimeout(
          () => {
            st.qz.auto && (qzNext(), render());
          },
          Math.max(50, 6e4 / st.bpm - 60),
        ),
      qzBeat++);
  };
  (t(), (qzTimer = setInterval(t, 6e4 / st.bpm)));
}
const TM_SECS = [
  ["porte", "Porte ve anahtarlar"],
  ["yer", "Notaların yeri"],
  ["sure", "Nota süreleri"],
  ["es", "Esler"],
  ["olcu", "Ölçü ve sayma"],
  ["tab", "Tab okuma"],
  ["isaret", "İşaretler"],
];
function tmSec() {
  return TM_SECS.some((t) => t[0] === st.tms) ? st.tms : "porte";
}
const TM_BOT = { g: 30, f: 18, line: 30, none: 30 },
  TM_BEAT = { w: 4, h: 2, q: 1, 8: 0.5, 16: 0.25 },
  TM_HW = { whole: 1.69, black: 1.18, half: 1.18 },
  TM_STD = [40, 45, 50, 55, 59, 64];
function tmN(t, e, a) {
  return { l: t, oc: e, a: a || 0 };
}
function tmDia(t) {
  return t.l + 7 * t.oc;
}
function tmMidi(t) {
  return 12 * (t.oc + 1) + LETTER_PC[t.l] + (t.a || 0);
}
function tmFromDia(t) {
  return { l: ((t % 7) + 7) % 7, oc: Math.floor(t / 7), a: 0 };
}
function tmName(t) {
  return (
    ("abc" === st.tmLab ? LETTERS[t.l] : SOLF[t.l]) +
    (1 === t.a ? "♯" : -1 === t.a ? "♭" : "")
  );
}
function tmG(t, e, a, n, i) {
  return i
    ? `<g style="color:${i}">${imGlyph(t, e, a, n)}</g>`
    : imGlyph(t, e, a, n);
}
function tmIcon(t, e) {
  const a = (e = e || {}).sp || 9,
    n = e.w || 22,
    i = e.h || 30,
    r = void 0 === e.y ? i / 2 : e.y;
  return `<svg class="tmico" viewBox="0 0 ${n} ${i}" width="${n}" height="${i}" aria-hidden="true" style="color:var(--ink)">${imGlyph(t, e.x || 3, r, a)}</svg>`;
}
function tmStaff(t) {
  const e = t.sp || 10,
    a = TM_BOT[t.clef] || 30,
    n = t.items || [],
    i = (t) => tmDia(t) - a,
    r = (t) => ((8 - t) * e) / 2,
    s = "g" === t.clef || "f" === t.clef;
  let l =
    void 0 !== t.x0
      ? t.x0
      : 8 + (s ? 3.2 * e + 6 : 0) + (t.ts ? 2.4 * e : 0) + 12;
  const o = n.map((e) => {
      const a = e.w || ("bar" === e.t ? t.barGap || 16 : t.gap || 30),
        n = { x: "bar" === e.t ? l + a / 2 - 8 : l };
      return ((l += a), n);
    }),
    d = {};
  n.forEach((t, e) => {
    "n" === t.t && void 0 !== t.beam && (d[t.beam] = d[t.beam] || []).push(e);
  });
  const c = n.map((e) => "n" !== e.t || (void 0 !== t.up ? t.up : i(e.n) < 4));
  Object.values(d).forEach((e) => {
    const a = e.reduce((t, a) => t + i(n[(e[0], a)].n), 0) / e.length,
      r = void 0 !== t.up ? t.up : a < 4;
    e.forEach((t) => (c[t] = r));
  });
  let u = s ? -2.2 * e : -e,
    m = 4 * e + (s && "g" === t.clef ? 2.8 * e : e);
  (t.h8 && (m = Math.max(m, r(2) + 4.3 * e)),
    n.forEach((t, a) => {
      if ("n" !== t.t) return;
      const n = r(i(t.n));
      ("w" === t.d
        ? ((u = Math.min(u, n - e)), (m = Math.max(m, n + e)))
        : ((u = Math.min(u, c[a] ? n - 3.8 * e : n - e)),
          (m = Math.max(m, c[a] ? n + e : n + 3.8 * e))),
        t.tri && (u = Math.min(u, n - 5.2 * e)));
    }));
  const p = {};
  Object.entries(d).forEach(([t, a]) => {
    const s = a.map((t) => r(i(n[t].n)));
    ((p[t] = c[a[0]] ? Math.min(...s) - 3.5 * e : Math.max(...s) + 3.5 * e),
      (u = Math.min(u, p[t] - 0.4 * e - (n[a[0]].tri ? 1.6 * e : 0))),
      (m = Math.max(m, p[t] + 0.4 * e)));
  });
  const k = Math.ceil(8 - u),
    f = n.some((t) => t.lab) || t.lab ? 22 : 6,
    b = t.H || Math.ceil(k + m + f),
    A = t.W || Math.ceil(l + 6),
    h = (t) => k + r(t);
  let y = `<svg viewBox="0 0 ${A} ${b}" width="${A}" height="${b}" style="color:var(--ink);max-width:${t.noShrink ? "none" : "100%"};height:auto" role="img" aria-label="${t.aria || "Nota yazısı"}">`;
  if ("line" === t.clef)
    y += `<line x1="4" x2="${A - 4}" y1="${h(4)}" y2="${h(4)}" stroke="currentColor" stroke-width="1"/>`;
  else if ("blank" !== t.clef) {
    for (let t = 0; t < 5; t++)
      y += `<line x1="4" x2="${A - 4}" y1="${h(2 * t)}" y2="${h(2 * t)}" stroke="currentColor" stroke-width="1"/>`;
    y += `<line x1="4" x2="4" y1="${h(8)}" y2="${h(0)}" stroke="currentColor" stroke-width="1"/>`;
  }
  if (
    ("g" === t.clef &&
      ((y += tmG("clef", 10, h(2), e, t.clefCol)),
      t.h8 &&
        (y += `<text x="${10 + 1.25 * e}" y="${h(2) + 4.1 * e}" font-size="${1.05 * e}" font-weight="700" text-anchor="middle" fill="currentColor">8</text>`)),
    "f" === t.clef && (y += tmG("fclef", 10, h(6), e, t.clefCol)),
    t.ts)
  ) {
    const a = 8 + (s ? 3.2 * e + 6 : 0);
    "C" === t.ts
      ? (y += imGlyph("tsC", a, h(4), e))
      : (y +=
          imGlyph("ts" + t.ts[0], a, h(6), e) +
          imGlyph("ts" + t.ts[1], a, h(2), e));
  }
  return (
    t.deco && (y += t.deco(h, A, k)),
    n.forEach((a, r) => {
      const s = o[r].x;
      let l = "";
      if ("bar" === a.t) {
        const n = h(8),
          i = "line" === t.clef ? h(4) + 2 * e : h(0),
          r = "line" === t.clef ? h(4) - 2 * e : n,
          o = (t) =>
            `<line x1="${t}" x2="${t}" y1="${r}" y2="${i}" stroke="currentColor" stroke-width="1.2"/>`,
          d = (t) =>
            `<rect x="${t}" y="${r}" width="4" height="${i - r}" fill="currentColor"/>`,
          c = (t) =>
            `<circle cx="${t}" cy="${h(5)}" r="${0.2 * e}" fill="currentColor"/><circle cx="${t}" cy="${h(3)}" r="${0.2 * e}" fill="currentColor"/>`;
        l =
          "dbl" === a.k
            ? o(s) + o(s + 4)
            : "end" === a.k
              ? o(s) + d(s + 3)
              : "rep" === a.k
                ? c(s - 5) + o(s) + d(s + 3)
                : "repl" === a.k
                  ? d(s) + o(s + 7) + c(s + 12)
                  : o(s + 2);
      } else if ("r" === a.t) {
        const t = "w" === a.d ? h(6) : h(4);
        ((l += imGlyph(
          { w: "rw", h: "rh", q: "rq", 8: "r8", 16: "r16" }[a.d],
          s,
          t,
          e,
        )),
          a.dot && (l += imGlyph("dot", s + 1.6 * e, h(5), e)),
          a.lab &&
            (l += `<text x="${s + 0.6 * e}" y="${b - 6}" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">${a.lab}</text>`));
      } else {
        const t = i(a.n),
          d = h(t),
          u = "w" === a.d ? "whole" : "h" === a.d ? "half" : "black",
          m = TM_HW[u] * e;
        for (let a = -2; a >= t; a -= 2)
          l += `<line x1="${s - 0.45 * e}" x2="${s + m + 0.45 * e}" y1="${h(a)}" y2="${h(a)}" stroke="currentColor" stroke-width="1"/>`;
        for (let a = 10; a <= t; a += 2)
          l += `<line x1="${s - 0.45 * e}" x2="${s + m + 0.45 * e}" y1="${h(a)}" y2="${h(a)}" stroke="currentColor" stroke-width="1"/>`;
        if (
          (a.n.a &&
            (l += imGlyph(
              1 === a.n.a ? "sharp" : -1 === a.n.a ? "flat" : "nat",
              s - 1.35 * e,
              d,
              e,
            )),
          (l += imGlyph(u, s, d, e)),
          "w" !== a.d)
        ) {
          const t = c[r],
            n = t ? s + m - 0.06 * e : s + 0.06 * e,
            i = void 0 !== a.beam,
            o = i ? k + p[a.beam] : t ? d - 3.5 * e : d + 3.5 * e;
          ((l += `<line x1="${n}" x2="${n}" y1="${t ? d - 0.15 * e : d + 0.15 * e}" y2="${o}" stroke="currentColor" stroke-width="${(0.12 * e).toFixed(2)}"/>`),
            i ||
              ("8" !== a.d && "16" !== a.d) ||
              (l += imGlyph(
                ("8" === a.d ? "f8" : "f16") + (t ? "u" : "d"),
                n - 0.06 * e,
                o,
                e,
              )));
        }
        if (
          (a.dot &&
            (l += imGlyph(
              "dot",
              s + m + 0.35 * e,
              t % 2 == 0 ? h(t + 1) : d,
              e,
            )),
          a.lab &&
            (l += `<text x="${s + m / 2}" y="${b - 6}" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">${a.lab}</text>`),
          a.tie && n[r + 1] && "n" === n[r + 1].t)
        ) {
          const t = o[r + 1].x,
            a = c[r],
            n = a ? d + 0.75 * e : d - 0.75 * e;
          l += `<path d="M${s + 0.8 * m} ${n}Q${(s + 0.8 * m + t + 0.2 * e) / 2} ${a ? d + 1.9 * e : d - 1.9 * e} ${t + 0.2 * e} ${n}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>`;
        }
      }
      const d = a.col ? ` style="color:${a.col}"` : "",
        u = a.attr
          ? `<rect x="${s - 0.6 * e}" y="${h(12)}" width="${(t.gap || 30) - 2}" height="${h(-6) - h(12)}" fill="transparent"/>`
          : "";
      y += `<g${t.id ? ` class="tmi" data-tmi="${t.id}-${r}"` : ""}${d}${a.attr ? " " + a.attr + ' style="cursor:pointer' + (a.col ? ";color:" + a.col : "") + '"' : ""}>${u}${l}</g>`;
    }),
    Object.entries(d).forEach(([t, a]) => {
      const i = c[a[0]],
        r = k + p[t],
        s = 0.5 * e,
        l = (t) => {
          const a = n[t],
            r = TM_HW["h" === a.d ? "half" : "black"] * e;
          return i ? o[t].x + r - 0.06 * e : o[t].x + 0.06 * e;
        },
        d = i ? r : r - s,
        u = l(a[0]),
        m = l(a[a.length - 1]);
      y += `<rect x="${u - 0.06 * e}" y="${d}" width="${m - u + 0.12 * e}" height="${s}" fill="currentColor"/>`;
      const f = i ? r + 0.75 * e : r - 0.75 * e - s;
      (a.forEach((t, i) => {
        if ("16" !== n[t].d) return;
        const r = a[i + 1],
          o = a[i - 1];
        if (void 0 !== r && "16" === n[r].d)
          y += `<rect x="${l(t) - 0.06 * e}" y="${f}" width="${l(r) - l(t) + 0.12 * e}" height="${s}" fill="currentColor"/>`;
        else if (void 0 === o || "16" !== n[o].d) {
          const a = 0.9 * e;
          y += `<rect x="${(void 0 !== r ? 1 : -1) > 0 ? l(t) - 0.06 * e : l(t) - a}" y="${f}" width="${a + 0.06 * e}" height="${s}" fill="currentColor"/>`;
        }
      }),
        n[a[0]].tri &&
          (y += `<text x="${(u + m) / 2}" y="${i ? r - 0.8 * e : r + s + 1.6 * e}" text-anchor="middle" font-size="${1.25 * e}" font-style="italic" font-weight="700" fill="currentColor">3</text>`));
    }),
    y + "</svg>"
  );
}
function tmSeq(t, e) {
  const a = [];
  let n = !1;
  return (
    t.forEach((t) => {
      if ("bar" === t.t) return;
      let i = TM_BEAT[t.d] * (t.dot ? 1.5 : 1) * (t.tri ? 2 / 3 : 1);
      if ("r" === t.t) return (a.push({ b: i, r: !0 }), void (n = !1));
      const r = e || tmMidi(t.n) - (t.gtr ? 12 : 0);
      (n && a.length
        ? ((a[a.length - 1].b += i), a.push({ b: 0, r: !0, skip: !0 }))
        : a.push({ b: i, m: r }),
        (n = !!t.tie));
    }),
    a
  );
}
let tmTok = 0;
function tmClear() {
  document.querySelectorAll(".tmon").forEach((t) => t.classList.remove("tmon"));
}
function tmPlay(t, e, a, n) {
  const i = ac();
  tmTok++;
  const r = tmTok;
  tmClear();
  const s = Math.max(50, Math.min(140, st.bpm || 90)),
    l = n || 1,
    o = (60 / s) * l,
    d = i.currentTime + 0.15,
    c = e.reduce((t, e) => t + e.b, 0) / l,
    u = a || 4;
  for (let t = 0; t < Math.round(c); t++) click(d + t * o, t % u === 0 ? 2 : 0);
  let m = 0;
  (e.forEach((e, a) => {
    const n = d + (m / l) * o;
    (e.r || pluck(e.m, n - i.currentTime, 0.34),
      e.skip ||
        setTimeout(
          () => {
            r === tmTok &&
              (tmClear(),
              document
                .querySelectorAll(
                  `[data-tmi="${t}-${void 0 === e.ix ? a : e.ix}"]`,
                )
                .forEach((t) => t.classList.add("tmon")));
          },
          Math.max(0, 1e3 * (n - i.currentTime)),
        ),
      (m += e.b));
  }),
    setTimeout(
      () => {
        r === tmTok && tmClear();
      },
      1e3 * (d + c * o - i.currentTime) + 200,
    ));
}
const TM_ROWS = {};
function tmRow(t, e, a) {
  const n = e.items,
    i = [];
  n.forEach((t, e) => {
    "bar" !== t.t && i.push(e);
  });
  const r = tmSeq(n, a && a.m);
  return (
    r.forEach((t, e) => {
      t.ix = i[e];
    }),
    (TM_ROWS[t] = { seq: r, bpb: (a && a.bpb) || 4, bl: (a && a.bl) || 1 }),
    tmStaff({ ...e, id: t })
  );
}
function tmPlayBtn(t, e) {
  return `<button class="ghost sm tmplay" data-tmp="${t}" aria-label="Çal">${PLAY_ICON}${void 0 === e ? "Çal" : e}</button>`;
}
function tmTab(t, e) {
  const a = (e = e || {}).gap || 30,
    n = e.sg || 15,
    i = e.top || 26;
  let r = void 0 !== e.x0 ? e.x0 : 40;
  const s = t.map((t) => {
      const e = r;
      return ((r += t.w || a), e);
    }),
    l = e.W || Math.ceil(r + 8),
    o = i + 5 * n + (e.under ? 30 : 14),
    d = (t) => i + (5 - t) * n;
  let c = `<svg viewBox="0 0 ${l} ${o}" width="${l}" height="${o}" style="color:var(--ink);max-width:100%;height:auto" role="img" aria-label="${e.aria || "Tab"}">`;
  for (let t = 0; t < 6; t++)
    c += `<line x1="${e.names ? 22 : 4}" x2="${l - 4}" y1="${d(t)}" y2="${d(t)}" stroke="currentColor" stroke-width="1" opacity=".55"/>`;
  return (
    e.names
      ? ["E", "A", "D", "G", "B", "e"].forEach(
          (t, e) =>
            (c += `<text x="8" y="${d(e) + 4}" font-size="12" font-weight="700" fill="var(--muted)" text-anchor="middle">${t}</text>`),
        )
      : (c += ["T", "A", "B"]
          .map(
            (t, a) =>
              `<text x="${e.names ? 30 : 13}" y="${i + 1.25 * n + a * n * 1.3}" font-size="${1.15 * n}" font-weight="800" text-anchor="middle" fill="currentColor">${t}</text>`,
          )
          .join("")),
    e.deco && (c += e.deco(d, l, s)),
    t.forEach((t, a) => {
      const n = s[a];
      let r = "";
      t.bar
        ? (c += `<line x1="${n - 3}" x2="${n - 3}" y1="${d(5)}" y2="${d(0)}" stroke="currentColor" stroke-width="1.2"/>`)
        : (t.top &&
            (r += `<text x="${n}" y="${i - 10}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--seventh)">${t.top}</text>`),
          (t.n || []).forEach(([e, a]) => {
            const i = String(a),
              s = i.length > 1 ? 17 : 11,
              l = "number" == typeof a ? TM_STD[e] + a : null;
            r += `<g${null !== l ? ` data-midi="${l}" style="cursor:pointer"` : ""}><rect x="${n - s / 2 - 1}" y="${d(e) - 8}" width="${s + 2}" height="16" rx="3" fill="var(--bg)"/><text x="${n}" y="${d(e) + 5}" text-anchor="middle" font-size="14" font-weight="700" fill="${t.col || "currentColor"}">${i}</text></g>`;
          }),
          t.under &&
            (r += `<text x="${n}" y="${o - 8}" text-anchor="middle" font-size="12" fill="var(--muted)">${t.under}</text>`),
          (c += `<g${e.id ? ` class="tmi" data-tmi="${e.id}-${a}"` : ""}>${r}</g>`));
    }),
    c + "</svg>"
  );
}
function tmCard(t, e, a) {
  return `<section class="card imsec${a ? " " + a : ""}"><h2 class="sub">${t}</h2>${e}</section>`;
}
function tmLabSeg() {
  return `<div class="seg" role="group" aria-label="Nota adları"><button data-tmlab="solf" aria-pressed="${"abc" !== st.tmLab}">Do Re Mi</button><button data-tmlab="abc" aria-pressed="${"abc" === st.tmLab}">C D E</button></div>`;
}
function tmPorte() {
  let t = '<div class="imgrid">';
  ((t += tmCard(
    "Porte",
    `<p class="fd">Notalar beş yatay çizgi üstüne yazılır; buna <b>porte</b> (dizek) denir. Çizgiler ve aralarındaki dört boşluk (<b>aralık</b>) <b>aşağıdan yukarıya</b> sayılır. Nota yukarı çıktıkça ses incelir (tizleşir), aşağı indikçe kalınlaşır (pesleşir).</p>\n  <div class="imst">${tmStaff(
      {
        clef: "blank",
        sp: 14,
        items: [],
        W: 300,
        deco: (t, e) => {
          let a = "";
          for (let n = 0; n < 5; n++)
            a += `<line x1="4" x2="${e - 60}" y1="${t(2 * n)}" y2="${t(2 * n)}" stroke="currentColor" stroke-width="1"/>`;
          return (
            a +
            ((t, e) => {
              let a = "";
              for (let n = 0; n < 5; n++)
                a += `<text x="${e - 46}" y="${t(2 * n) + 4}" font-size="12" font-weight="700" fill="var(--fifth)" text-anchor="middle">${n + 1}</text>`;
              for (let n = 0; n < 4; n++)
                a += `<text x="${e - 16}" y="${t(2 * n + 1) + 4}" font-size="12" font-weight="700" fill="var(--third)" text-anchor="middle">${n + 1}</text>`;
              return (
                (a += `<text x="${e - 46}" y="${t(8) - 14}" font-size="10" fill="var(--fifth)" text-anchor="middle">çizgi</text><text x="${e - 16}" y="${t(8) - 14}" font-size="10" fill="var(--third)" text-anchor="middle">aralık</text>`),
                (a += `<path d="M24 ${t(0)}V${t(8) + 2}" stroke="var(--muted)" stroke-width="1.5"/><path d="M19 ${t(8) + 8}L24 ${t(8) - 1}L29 ${t(8) + 8}" fill="none" stroke="var(--muted)" stroke-width="1.5"/><text x="34" y="${t(8) - 6}" font-size="12" fill="var(--muted)">ses incelir</text>`),
                a
              );
            })(t, e)
          );
        },
        aria: "Beş çizgili porte; çizgiler ve aralıklar aşağıdan yukarı numaralı",
      },
    )}</div>\n  <p class="fd"><b style="color:var(--fifth)">Mavi</b> sayılar çizgiler, <b style="color:var(--third)">yeşil</b> sayılar aralıklardır. Porteye sığmayan notalar için kısa <b>ek çizgiler</b> çizilir; ek çizgi de porte çizgisi gibi okunur.</p>`,
  )),
    (t += tmCard(
      "Sol anahtarı",
      `<p class="fd">Portenin başındaki <b>anahtar</b>, çizgilerin hangi notaya karşılık geldiğini söyler. Sol anahtarının (G anahtarı) kıvrımı <b>2. çizgiyi</b> sarar: o çizgideki nota <b>Sol</b>'dür (G). Öteki bütün notalar buradan sayılarak bulunur.</p>\n  <div class="imst">${tmStaff({ clef: "g", clefCol: "var(--root)", gap: 40, items: [{ t: "n", n: tmN(4, 4), d: "w", lab: tmName(tmN(4, 4)), col: "var(--root)", attr: 'data-midi="67"' }], W: 150, deco: (t, e) => `<line x1="4" x2="${e - 4}" y1="${t(2)}" y2="${t(2)}" stroke="var(--root)" stroke-width="2.2"/>`, aria: "Sol anahtarı, 2. çizgi Sol" })}</div>\n  <p class="fd">Gitar, keman, flüt ve sesin ince yerleri bu anahtarla yazılır.</p>`,
    )),
    (t += tmCard(
      "Fa anahtarı",
      `<p class="fd">Fa anahtarının (F anahtarı) iki noktası <b>4. çizgiyi</b> ortalar: o çizgideki nota <b>Fa</b>'dır (F). Bas gitar, çello ve piyanonun sol eli bu anahtarla yazılır.</p>\n  <div class="imst">${tmStaff({ clef: "f", clefCol: "var(--root)", gap: 40, items: [{ t: "n", n: tmN(3, 3), d: "w", lab: tmName(tmN(3, 3)), col: "var(--root)", attr: 'data-midi="53"' }], W: 150, deco: (t, e) => `<line x1="4" x2="${e - 4}" y1="${t(6)}" y2="${t(6)}" stroke="var(--root)" stroke-width="2.2"/>`, aria: "Fa anahtarı, 4. çizgi Fa" })}</div>\n  <p class="fd">Aynı çizgi iki anahtarda farklı notadır: sol anahtarında alt çizgi Mi, fa anahtarında Sol'dür. Okurken önce anahtara bak.</p>`,
    )));
  const e = tmN(0, 4);
  t += tmCard(
    "Orta Do: iki anahtarın buluştuğu nota",
    `<p class="fd">Piyano notasında iki porte üst üste okunur. İkisinin tam ortasındaki nota <b>orta Do</b>'dur (C4). Sol anahtarında portenin altındaki ilk ek çizgide, fa anahtarında üstündeki ilk ek çizgidedir; ikisi aynı sestir.</p>\n  <div class="imst tmpair">${tmStaff({ clef: "g", gap: 44, items: [{ t: "n", n: e, d: "w", col: "var(--root)", attr: 'data-midi="60"', lab: tmName(e) }], W: 150, aria: "Sol anahtarında orta Do" })}${tmStaff({ clef: "f", gap: 44, items: [{ t: "n", n: e, d: "w", col: "var(--root)", attr: 'data-midi="60"', lab: tmName(e) }], W: 150, aria: "Fa anahtarında orta Do" })}</div>`,
  );
  const a = [tmN(2, 3), tmN(5, 3), tmN(1, 4), tmN(4, 4), tmN(6, 4), tmN(2, 5)];
  return (
    (t += tmCard(
      "Gitar notası",
      `<p class="fd">Gitar sol anahtarıyla yazılır, ama çaldığı ses yazılan notadan <b>bir oktav pestir</b>. Böylece gitarın kalın sesleri porteden çok aşağı taşmaz. Bunu belirtmek için bazı nota kitaplarında anahtarın altına küçük bir <b>8</b> konur; konmasa da gitar notası böyle okunur.</p>\n  <div class="imst">${tmStaff({ clef: "g", h8: !0, gap: 42, items: a.map((t, e) => ({ t: "n", n: t, d: "w", lab: 6 - e + ". tel", attr: `data-midi="${tmMidi(t) - 12}"` })) })}</div>\n  <p class="fd">Açık teller kalından inceye: ${a.map((t) => tmName(t)).join(", ")}. Kalın Mi teli portenin altında üç ek çizgi aşağıdadır. Notalara dokununca gitarın gerçek sesini duyarsın.</p>`,
    )),
    t + "</div>"
  );
}
function tmYer() {
  const t = "f" === st.tmClef ? "f" : "g",
    e = "g" === t ? 23 : 16,
    a = "g" === t ? 40 : 33,
    n = [];
  for (let i = e; i <= a; i++) {
    const e = tmFromDia(i),
      a = (i - TM_BOT[t]) % 2 == 0,
      r = st.tmSel === i;
    n.push({
      t: "n",
      n: e,
      d: "w",
      lab: tmName(e),
      col: r ? "var(--root)" : a ? "var(--fifth)" : "var(--third)",
      attr: `data-tmn="${i}"`,
    });
  }
  let i = `<section class="card" style="margin-top:0"><div class="row" style="flex-wrap:wrap;gap:8px"><div class="seg" role="group" aria-label="Anahtar"><button data-tmclef="g" aria-pressed="${"g" === t}">Sol anahtarı</button><button data-tmclef="f" aria-pressed="${"f" === t}">Fa anahtarı</button></div>${tmLabSeg()}</div>`;
  i += `<div class="imst">${tmStaff({ clef: t, h8: "g" === t, gap: 30, noShrink: !0, items: n, aria: ("g" === t ? "Sol" : "Fa") + " anahtarında doğal notalar" })}</div>`;
  const r =
    "g" === t
      ? [
          [3, 4],
          [5, 4],
          [0, 5],
          [2, 5],
        ]
      : [
          [5, 2],
          [0, 3],
          [2, 3],
          [4, 3],
        ];
  if (
    ((i +=
      '<p class="fd tmscroll" style="margin:-2px 0 8px;font-size:13px;color:var(--muted)">Porteyi yana kaydırarak bütün notaları görebilirsin.</p>'),
    (i += `<p class="fd"><b style="color:var(--fifth)">Çizgilerdeki notalar</b> (aşağıdan): <b>${("g" ===
    t
      ? [
          [2, 4],
          [4, 4],
          [6, 4],
          [1, 5],
          [3, 5],
        ]
      : [
          [4, 2],
          [6, 2],
          [1, 3],
          [3, 3],
          [5, 3],
        ]
    )
      .map(([t, e]) => tmName(tmN(t, e)))
      .join(
        " – ",
      )}</b>. <b style="color:var(--third)">Aralıklardaki notalar</b>: <b>${r.map(([t, e]) => tmName(tmN(t, e))).join(" – ")}</b>. Bir çizgiden hemen üstteki aralığa çıkmak bir nota ilerlemektir (Do → Re).</p>`),
    st.tmSel >= e && st.tmSel <= a)
  ) {
    const e = tmFromDia(st.tmSel),
      a = tmMidi(e),
      n = "g" === t ? a - 12 : a,
      r = [];
    for (let t = 0; t < 6; t++) {
      const a = n - TUNING[t];
      a >= 0 &&
        a <= 12 &&
        r.push({ i: t, f: a, lab: tmName(e), cat: "root", midi: n });
    }
    i += `<div class="tmsel"><p class="fd" style="margin:8px 0 4px"><b>${tmName(e)}</b>${"g" === t ? " (gitarda yazılandan bir oktav pes çalınır)" : ""}${r.length ? ": sapta ilk 12 perdede bulunduğu yerler" : ": bu ses gitarın aralığının dışında"}.</p>${r.length ? `<div class="neck">${fb({ from: 0, to: 12, dots: r })}</div>` : ""}</div>`;
  } else
    i += `<p class="fd">Bir notaya dokun: sesini duyarsın${"g" === t ? " ve sapta nerede olduğunu görürsün" : ""}.</p>`;
  return (
    (i += '</section><div class="imgrid">'),
    (i += tmCard(
      "Okumayı kolaylaştıran yollar",
      '<ul class="imul"><li><b>Dayanak notalar:</b> Sol anahtarında 2. çizgi Sol, fa anahtarında 4. çizgi Fa, iki anahtarın arasında orta Do. Bilmediğin notayı en yakın dayanaktan sayarak bul.</li><li><b>Adım ve atlama:</b> Çizgiden aralığa ya da aralıktan çizgiye geçmek bir nota (adım), çizgiden çizgiye geçmek iki nota (atlama, üçlü aralık) demektir. Melodiyi tek tek nota adı yerine bu hareketlerle okumak hızlandırır.</li><li><b>Ek çizgiler:</b> Porte altına doğru ek çizgileri say: sol anahtarında ilk ek çizgi Do, altındaki aralık Si, ikinci ek çizgi La.</li><li><b>Her gün az:</b> Günde birkaç dakikalık alıştırma, uzun ama seyrek çalışmadan daha kalıcıdır.</li></ul>',
    )),
    (i += tmCard("Nota okuma alıştırması", tmQuizUI())),
    i + "</div>"
  );
}
function tmQNew() {
  const t = "f" === st.tmClef ? "f" : "g",
    e = "g" === t ? 26 : 16,
    a = "g" === t ? 40 : 30,
    n = st.tmq && st.tmq.d;
  let i;
  do {
    i = e + Math.floor(Math.random() * (a - e + 1));
  } while (i === n);
  const r = st.tmq || { r: 0, w: 0 };
  st.tmq = { d: i, cl: t, pick: null, r: r.r, w: r.w };
}
function tmQuizUI() {
  const t = "f" === st.tmClef ? "f" : "g";
  (st.tmq && st.tmq.cl === t) || tmQNew();
  const e = st.tmq,
    a = tmFromDia(e.d);
  let n = `<p class="fd">Portedeki nota hangisi? Seçili anahtarla (${"g" === t ? "sol" : "fa"}) sorulur. Bu bir görme alıştırmasıdır, ses duymadan da yapılır.</p>`;
  return (
    (n += `<div class="imst" style="text-align:center">${tmStaff({ clef: t, gap: 40, items: [{ t: "n", n: a, d: "w", col: null === e.pick ? void 0 : e.pick === a.l ? "var(--ext)" : "var(--seventh)" }], W: 130, aria: "Soru notası" })}</div>`),
    (n += `<div class="tmans">${[0, 1, 2, 3, 4, 5, 6].map((t) => `<button class="ghost${null === e.pick ? "" : t === a.l ? " ok" : t === e.pick ? " no" : ""}" data-tma="${t}" ${null !== e.pick ? "disabled" : ""}>${"abc" === st.tmLab ? LETTERS[t] : SOLF[t]}</button>`).join("")}</div>`),
    (n += `<div class="row" style="justify-content:space-between;margin-top:8px"><span class="fd" style="margin:0">Doğru <b>${e.r}</b> · Yanlış <b>${e.w}</b></span><button class="ghost sm" data-tmq="next">${null === e.pick ? "Geç" : "Sonraki"}</button></div>`),
    null !== e.pick &&
      (n += `<p class="fd" style="margin-top:6px">${e.pick === a.l ? "Doğru" : "Bu nota <b>" + tmName(a) + "</b>"}. ${"g" === t ? "Sol çizgisinden" : "Fa çizgisinden"} sayarak kontrol et.</p>`),
    n
  );
}
function tmSure() {
  let t = '<div class="imgrid">';
  t += tmCard(
    "Notanın parçaları",
    `<div class="imst" style="text-align:center"><svg viewBox="0 0 300 150" width="300" height="150" style="color:var(--ink);max-width:100%;height:auto" role="img" aria-label="Notanın parçaları: baş, sap, kanca; iki sekizlik kirişle bağlı">\n    ${imGlyph("black", 40, 110, 16)}<line x1="57.92" x2="57.92" y1="108" y2="54" stroke="currentColor" stroke-width="2"/>${imGlyph("f8u", 56.96, 54, 16)}\n    <text x="20" y="140" font-size="12" fill="var(--seventh)" font-weight="700">nota başı</text><path d="M44 127V120" stroke="var(--seventh)"/>\n    <text x="80" y="92" font-size="12" fill="var(--fifth)" font-weight="700">nota sapı</text><path d="M78 88H61.92" stroke="var(--fifth)"/>\n    <text x="96" y="54" font-size="12" fill="var(--third)" font-weight="700">kanca</text><path d="M94 50H69.92" stroke="var(--third)"/>\n    ${imGlyph("black", 190, 110, 16)}${imGlyph("black", 250, 102, 16)}<line x1="${190 + 17.92}" x2="${190 + 17.92}" y1="108" y2="52" stroke="currentColor" stroke-width="2"/><line x1="267.92" x2="267.92" y1="100" y2="52" stroke="currentColor" stroke-width="2"/><rect x="${190 + 17.92 - 1}" y="46" width="62" height="8" fill="currentColor"/>\n    <text x="214" y="36" font-size="12" fill="var(--third)" font-weight="700" text-anchor="middle">kiriş</text></svg></div><p class="fd">Bir notanın <b>yeri</b> sesin ne kadar ince ya da kalın olduğunu, <b>şekli</b> ne kadar süreceğini söyler. Şekli belirleyen üç şey var: nota başı içi boş mu dolu mu, sapı var mı, kaç kancası var. Yan yana sekizlik ve onaltılıklarda kancalar yerine notalar <b>kirişle</b> birbirine bağlanır; anlamı aynıdır, okumayı kolaylaştırır.</p><p class="fd">Sap, portenin orta çizgisinin altındaki notalarda sağdan yukarı, üstündekilerde soldan aşağı çizilir. Süreyi değiştirmez.</p>`,
  );
  const e = [
    ["w", "Birlik", "4 vuruş", "Bütün ölçü (4/4)"],
    ["h", "İkilik", "2 vuruş", "Birliğin yarısı"],
    ["q", "Dörtlük", "1 vuruş", "Birliğin dörtte biri"],
    ["8", "Sekizlik", "½ vuruş", "Bir kanca"],
    ["16", "Onaltılık", "¼ vuruş", "İki kanca"],
  ];
  t += tmCard(
    "Nota değerleri",
    `<table class="tmt"><tbody>${e.map(([t, e, a, n]) => `<tr><td class="tmg">${((t) => tmStaff({ clef: "line", gap: 30, x0: 12, items: [{ t: "n", n: tmN(6, 4), d: t }], W: 46, up: !0 }))(t)}</td><td><b>${e}</b><br><small>${n}</small></td><td class="tmb">${a}</td></tr>`).join("")}</tbody></table><p class="fd" style="margin-top:8px">Vuruş sayıları en yaygın ölçü olan 4/4'e göredir: orada bir vuruş, bir dörtlüktür. Her değer bir öncekinin yarısıdır. Onaltılıktan sonra üç kancalı otuzikilik gelir.</p>`,
  );
  let a = "";
  ([
    ["w", 1],
    ["h", 2],
    ["q", 4],
    ["8", 8],
    ["16", 16],
  ].forEach(([t, n]) => {
    const i = 300 / n,
      r = [];
    for (let e = 0; e < n; e++)
      r.push({
        t: "n",
        n: tmN(6, 4),
        d: t,
        beam:
          "8" === t
            ? Math.floor(e / 2)
            : "16" === t
              ? Math.floor(e / 4)
              : void 0,
      });
    a += `<div class="tmpyr"><div class="imst">${tmRow("py" + t, { clef: "line", sp: 8, gap: i, x0: 14, items: r, W: 330, up: !0, aria: n + " tane " + e.find((e) => e[0] === t)[1].toLowerCase() }, { m: 59 })}</div>${tmPlayBtn("py" + t, "")}</div>`;
  }),
    (t += tmCard(
      "Bir ölçüyü bölmek",
      `<p class="fd">Her satır aynı süreyi (4/4'te bir ölçü) doldurur: 1 birlik = 2 ikilik = 4 dörtlük = 8 sekizlik = 16 onaltılık. ▶ ile dinle; tıklar vuruşları, gitar sesi notaları çalar.</p>${a}<p class="fd" style="margin-top:6px">Tempo, Ritim sekmesindeki tempodur (${Math.max(50, Math.min(140, st.bpm || 90))} BPM).</p>`,
      "tmwide",
    )));
  const n = tmN(4, 4),
    i = tmN(5, 4),
    r = tmN(6, 4),
    s = [
      { t: "n", n: n, d: "h", tie: !0, w: 48 },
      { t: "n", n: n, d: "q" },
      { t: "n", n: i, d: "q" },
      { t: "bar" },
      { t: "n", n: r, d: "w" },
    ],
    l = [
      { t: "n", n: n, d: "q" },
      { t: "n", n: n, d: "8", beam: "t1", tri: !0, w: 22 },
      { t: "n", n: i, d: "8", beam: "t1", tri: !0, w: 22 },
      { t: "n", n: r, d: "8", beam: "t1", tri: !0, w: 34 },
      { t: "n", n: tmN(0, 5), d: "h" },
    ];
  return (
    (t += tmCard(
      "Noktalı nota, bağ ve üçleme",
      `<p class="fd"><b>Nokta</b>, notaya kendi süresinin yarısını ekler: noktalı ikilik 2 + 1 = <b>3 vuruş</b>, noktalı dörtlük 1 + ½ = <b>1½ vuruş</b>.</p><div class="tmpyr"><div class="imst">${tmRow("dot", { clef: "g", gap: 34, items: [{ t: "n", n: n, d: "h", dot: !0, w: 62 }, { t: "n", n: i, d: "q" }, { t: "bar" }, { t: "n", n: r, d: "q", dot: !0, w: 44 }, { t: "n", n: i, d: "8", beam: void 0 }, { t: "n", n: n, d: "h" }], aria: "Noktalı notalar" })}</div>${tmPlayBtn("dot", "")}</div>\n  <p class="fd"><b>Bağ</b>, aynı yükseklikteki iki notayı eğri bir çizgiyle birleştirir: ikinci notaya yeniden vurulmaz, ilk nota iki sürenin toplamı kadar uzatılır. Bağ, ölçü çizgisini aşan uzun sesler için de kullanılır. (Farklı notaları bağlayan eğri ise <b>legato</b> işaretidir; İşaretler bölümüne bak.)</p><div class="tmpyr"><div class="imst">${tmRow("tie", { clef: "g", gap: 34, items: s, aria: "Bağlı notalar" })}</div>${tmPlayBtn("tie", "")}</div>\n  <p class="fd"><b>Üçleme</b> (triole), normalde iki tane sığan yere üç eşit nota sığdırır; üstüne <b>3</b> yazılır. Sekizlik üçlemesi bir vuruşu üçe böler.</p><div class="tmpyr"><div class="imst">${tmRow("tri", { clef: "g", gap: 34, items: l, aria: "Sekizlik üçlemesi" })}</div>${tmPlayBtn("tri", "")}</div>`,
    )),
    t + "</div>"
  );
}
function tmEs() {
  let t = '<div class="imgrid">';
  t += tmCard(
    "Esler",
    `<p class="fd"><b>Es</b>, susma işaretidir. Her nota değerinin aynı süreli bir esi vardır. Es de sayılır: ritim, sessizlikle birlikte oluşur.</p><table class="tmt"><tbody>${[
      [
        "w",
        "Birlik es",
        "4 vuruş",
        "4. çizgiden aşağı sarkar. Ölçü sayısı ne olursa olsun bütün bir ölçü susmak için de yazılır.",
      ],
      [
        "h",
        "İkilik es",
        "2 vuruş",
        "3. çizginin üstüne oturur. Birlik esle karıştırma: birlik es daha uzundur, “ağırdır”, çizgiden sarkar.",
      ],
      ["q", "Dörtlük es", "1 vuruş", "Dikey, kırık çizgi."],
      [
        "8",
        "Sekizlik es",
        "½ vuruş",
        "Tek kancalı; sekizlik notanın kancası gibi.",
      ],
      ["16", "Onaltılık es", "¼ vuruş", "İki kancalı."],
    ]
      .map(
        ([t, e, a, n]) =>
          `<tr><td class="tmg">${((t) => tmStaff({ clef: "none", gap: 30, x0: 16, items: [{ t: "r", d: t }], W: 52, sp: 9 }))(t)}</td><td><b>${e}</b><br><small>${n}</small></td><td class="tmb">${a}</td></tr>`,
      )
      .join(
        "",
      )}</tbody></table><p class="fd" style="margin-top:8px">Noktalı es de notadaki gibi yarısı kadar uzar: noktalı ikilik es 3 vuruş susmaktır.</p>`,
  );
  const e = tmN(2, 5),
    a = tmN(1, 5),
    n = tmN(0, 5);
  return (
    (t += tmCard(
      "Örnek: esli iki ölçü",
      `<div class="tmpyr"><div class="imst">${tmRow("es1", { clef: "g", ts: [4, 4], gap: 30, items: [{ t: "n", n: e, d: "q", lab: "1" }, { t: "r", d: "q", lab: "2" }, { t: "n", n: a, d: "8", beam: "a", lab: "3", w: 24 }, { t: "n", n: n, d: "8", beam: "a", lab: "ve", w: 36 }, { t: "r", d: "q", lab: "4" }, { t: "bar" }, { t: "r", d: "h", lab: "1–2", w: 42 }, { t: "n", n: n, d: "h", lab: "3–4" }, { t: "bar", k: "end" }], aria: "Esli iki ölçü" })}</div>${tmPlayBtn("es1", "")}</div><p class="fd">Altındaki sayılar vuruşlardır. Esin olduğu vuruşta tık devam eder, sen susarsın.</p>`,
    )),
    (t += tmCard(
      "Gitarda es nasıl çalınır?",
      '<ul class="imul"><li><b>Sol elle:</b> Basılı notada parmağı perdeden hafifçe kaldır, teli bırakma; ses kesilir.</li><li><b>Sağ elle:</b> Açık tellerde avucunun kenarını ya da parmaklarını tellere değdir.</li><li><b>Akorlarda:</b> İki el birlikte; bu susturma ritme vurgulu bir “tık” katar (funk ve reggae\'de sık).</li><li>Esin sonunda bir sonraki notaya hazır ol: es, elin yer değiştirmesi için de zamandır.</li></ul>',
    )),
    t + "</div>"
  );
}
const TM_CNT = {
  q: { lab: "Dörtlük", d: "q", k: 4, syl: ["1", "2", "3", "4"] },
  8: {
    lab: "Sekizlik",
    d: "8",
    k: 8,
    syl: ["1", "ve", "2", "ve", "3", "ve", "4", "ve"],
  },
  16: {
    lab: "Onaltılık",
    d: "16",
    k: 16,
    syl: [
      "1",
      "e",
      "ve",
      "a",
      "2",
      "e",
      "ve",
      "a",
      "3",
      "e",
      "ve",
      "a",
      "4",
      "e",
      "ve",
      "a",
    ],
  },
  tri: {
    lab: "Üçleme",
    d: "8",
    k: 12,
    tri: !0,
    syl: ["1", "üç", "le", "2", "üç", "le", "3", "üç", "le", "4", "üç", "le"],
  },
};
function tmOlcu() {
  let t = '<div class="imgrid">';
  const e = tmN(6, 4);
  t += tmCard(
    "Ölçü ve ölçü çizgileri",
    `<p class="fd">Müzik eşit uzunlukta parçalara bölünür; her parçaya <b>ölçü</b> denir ve ölçüler dikey <b>ölçü çizgileriyle</b> ayrılır. Her ölçünün ilk vuruşu doğal olarak biraz daha vurguludur.</p><div class="imst">${tmStaff({ clef: "g", ts: [4, 4], gap: 30, items: [{ t: "n", n: e, d: "h" }, { t: "n", n: e, d: "h" }, { t: "bar" }, { t: "n", n: e, d: "w", w: 46 }, { t: "bar", k: "dbl" }, { t: "n", n: e, d: "h" }, { t: "n", n: e, d: "h" }, { t: "bar", k: "end" }], aria: "Ölçü çizgisi, çift çizgi ve bitiş çizgisi" })}</div><p class="fd"><b>İnce çizgi:</b> ölçü sonu. <b>Çift ince çizgi:</b> bölüm sonu (ör. nakarattan önce). <b>İnce + kalın:</b> parçanın sonu.</p>`,
  );
  const a = (t, e, a, n, i, r) =>
      `<div class="tmsig"><div class="tmpyr"><div class="imst">${tmRow(t, { clef: "g", ts: e, gap: 28, items: a.concat([{ t: "bar", k: "end" }]), aria: "Ölçü sayısı " + ("C" === e ? "C" : e.join("/")) }, { bpb: n, bl: i })}</div>${tmPlayBtn(t, "")}</div><p class="fd">${r}</p></div>`,
    n = (t, e) => ({ t: "n", n: t, d: "q", lab: e }),
    i = (t, e, a) => ({ t: "n", n: t, d: "8", lab: e, beam: a, w: 24 }),
    r = tmN(4, 4),
    s = tmN(5, 4),
    l = tmN(6, 4),
    o = tmN(0, 5),
    d = tmN(1, 5);
  t += tmCard(
    "Ölçü sayısı",
    '<p class="fd">Anahtarın yanındaki iki sayı, <b>ölçü sayısıdır</b>. <b>Üstteki</b> sayı bir ölçüde kaç vuruş olduğunu, <b>alttaki</b> sayı vuruşun hangi nota olduğunu söyler: 4 dörtlük, 8 sekizlik, 2 ikilik demektir.</p>' +
      a(
        "ts44",
        [4, 4],
        [n(r, "1"), n(s, "2"), n(l, "3"), n(o, "4")],
        4,
        1,
        "<b>4/4:</b> ölçüde dört dörtlük. Pop, rock ve bluesun çoğu böyledir. Yerine <b>C</b> harfine benzer bir işaret de yazılır.",
      ) +
      a(
        "ts34",
        [3, 4],
        [n(r, "1"), n(l, "2"), n(l, "3")],
        3,
        1,
        "<b>3/4:</b> üç dörtlük; vals ritmi “BİR-iki-üç”.",
      ) +
      a(
        "ts68",
        [6, 8],
        [
          i(r, "1", "a"),
          i(l, "2", "a"),
          i(d, "3", "a"),
          i(o, "4", "b"),
          i(l, "5", "b"),
          i(s, "6", "b"),
        ],
        6,
        0.5,
        "<b>6/8:</b> altı sekizlik, ama iki büyük vuruş gibi hissedilir: “BİR-iki-üç DÖRT-beş-altı”. Balad ve İrlanda ezgilerinde yaygın.",
      ) +
      '<p class="fd">Türk müziğinde sık görülen <b>aksak</b> ölçüler (5/8, 7/8, 9/8) vuruşları eşit olmayan gruplara böler; 9/8 genelde 2+2+2+3 sayılır. Hepsini Ritim sekmesinde metronomla çalabilirsin.</p><div class="actions"><button class="ghost" data-gotab="ritim">Ritim ve metronom</button></div>',
  );
  const c = TM_CNT[st.tmCnt] ? st.tmCnt : "8",
    u = TM_CNT[c],
    m = 300 / u.k,
    p = [];
  for (let t = 0; t < u.k; t++)
    p.push({
      t: "n",
      n: tmN(6, 4),
      d: u.d,
      lab: u.syl[t],
      tri: u.tri,
      beam: "q" === u.d ? void 0 : Math.floor(t / (u.k / 4)),
    });
  return (
    (t += tmCard(
      "Vuruşları saymak",
      `<p class="fd">Ritmi doğru çalmanın en kolay yolu yüksek sesle saymaktır. Vuruşlar sayıyla, aradaki bölümler hecelerle söylenir. ▶ ile dinle, çalan heceyi ekranda izle.</p><div class="chips">${[
        "q",
        "8",
        "16",
        "tri",
      ]
        .map((t) => [t, TM_CNT[t]])
        .map(
          ([t, e]) =>
            `<button data-tmcnt="${t}" aria-pressed="${t === c}">${e.lab}</button>`,
        )
        .join(
          "",
        )}</div>\n  <div class="tmpyr"><div class="imst">${tmRow("cnt", { clef: "line", sp: 8, gap: m, x0: 14, items: p, W: 330, up: !0, aria: u.lab + " sayma" }, { m: 59 })}</div>${tmPlayBtn("cnt", "")}</div>\n  <p class="fd">${"q" === c ? "Her dörtlük bir vuruş: “1 2 3 4”." : "8" === c ? "Sekizliklerde vuruşun arası “ve” diye sayılır: “1 ve 2 ve 3 ve 4 ve”. Ayak vuruşta yere iner, “ve”de kalkar." : "16" === c ? "Onaltılıklarda her vuruş dörde bölünür: “1 e ve a”. Türkçede yaygın bir sayış kalıbıdır; önemli olan dört hecenin eşit aralıklı olmasıdır." : "Üçlemede her vuruş üç eşit heceye bölünür; “1 üç le, 2 üç le” gibi heceleyebilirsin."}</p>`,
      "tmwide",
    )),
    t + "</div>"
  );
}
function tmTabSec() {
  let t = '<div class="imgrid">';
  t += tmCard(
    "Tab nedir?",
    `<p class="fd"><b>Tab</b> (tablatür), gitara özel bir yazı biçimidir: notanın adını değil, <b>hangi teli hangi perdeden basacağını</b> gösterir. Altı yatay çizgi altı teldir.</p>\n  <div class="imst">${tmTab([{ n: [[1, 3]] }, { n: [[2, 2]] }, { n: [[3, 0]] }, { n: [[4, 1]] }, { n: [[5, 0]] }], { names: !0, under: !0, gap: 44, x0: 52, W: 330, aria: "Tab çizgileri ve telleri", deco: (t, e) => `<text x="${e - 6}" y="${t(5) - 6}" font-size="11" fill="var(--muted)" text-anchor="end">1. tel (en ince)</text><text x="${e - 6}" y="${t(0) + 16}" font-size="11" fill="var(--muted)" text-anchor="end">6. tel (en kalın)</text>` })}</div>\n  <ul class="imul"><li><b>Üst çizgi en ince teldir</b> (e), alt çizgi en kalın tel (E). Gitara bakarken tersi gibi gelebilir; porte gibi düşün: yukarı ince ses.</li><li><b>Sayı = perde.</b> 3 yazıyorsa o teli 3. perdeden bas. <b>0</b> açık tel demektir.</li><li><b>Soldan sağa</b> okunur. Sayılar ne kadar sağdaysa o kadar sonra çalınır.</li></ul><p class="fd">Örnekte sırayla: A teli 3. perde (Do), D teli 2. perde (Mi), G açık (Sol), B teli 1. perde (Do), e açık (Mi). Sayılara dokununca çalar.</p>`,
  );
  const e = [
      [3, 0, "q"],
      [3, 2, "q"],
      [4, 0, "8"],
      [4, 1, "8"],
      [4, 3, "q"],
      [5, 0, "h"],
      [4, 3, "q"],
      [4, 1, "q"],
    ],
    a = (t, e) => {
      const a = TM_STD[t] + e + 12,
        n = a % 12;
      return { l: LETTER_PC.indexOf(n), oc: Math.floor(a / 12) - 1, a: 0 };
    },
    n = 34;
  let i = 0,
    r = 0;
  const s = [],
    l = [];
  e.forEach(([t, o, d], c) => {
    const u = { t: "n", n: a(t, o), d: d, w: n, gtr: !0 };
    ("8" === d && ((u.beam = "b" + i), c > 0 && "8" === e[c - 1][2] && i++),
      s.push(u),
      l.push({ n: [[t, o]], w: n }),
      (r += TM_BEAT[d]),
      4 === r && (s.push({ t: "bar", w: 18 }), l.push({ bar: !0, w: 18 })));
  });
  {
    const t = [];
    (s.forEach((e, a) => {
      "bar" !== e.t && t.push(a);
    }),
      (TM_ROWS.phr = {
        seq: tmSeq(s).map((e, a) => ({ ...e, ix: t[a] })),
        bpb: 4,
        bl: 1,
      }));
  }
  return (
    (t += tmCard(
      "Porte ve tab birlikte",
      `<p class="fd">Nota kitaplarında tab çoğunlukla portenin altına yazılır. Tab yeri, porte süreyi gösterir: tek başına tab ritmi söylemez. Aşağıdaki kısa ezgi ikisiyle de yazılmıştır.</p>\n  <div class="imst tmduo">${tmStaff({ clef: "g", h8: !0, ts: [4, 4], x0: 88, gap: n, items: s.concat([{ t: "bar", k: "end" }]), id: "phr", aria: "Ezginin notası" })}${tmTab(l, { x0: 93, gap: n, id: "phr", W: 88 + n * e.length + 18 + n, aria: "Ezginin tabı" })}</div>\n  <div class="actions">${tmPlayBtn("phr", "Dinle")}</div><p class="fd">Ritim yazılmamış tablarda şarkıyı dinleyerek ya da tabın üstündeki notalara bakarak süreyi bulursun.</p>`,
      "tmwide",
    )),
    (t += tmCard(
      "Akorlar tabda",
      `<p class="fd"><b>Üst üste</b> duran sayılar <b>birlikte</b> çalınır; bu bir akordur. Boş kalan tel çalınmaz. Bazen çalınmayacak tel <b>x</b> ile gösterilir.</p><div class="imst">${tmTab(
        [
          {
            n: [
              [0, "x"],
              [1, 3],
              [2, 2],
              [3, 0],
              [4, 1],
              [5, 0],
            ],
            top: "C",
            w: 60,
          },
          {
            n: [
              [1, 0],
              [2, 2],
              [3, 2],
              [4, 1],
              [5, 0],
            ].concat([[0, "x"]]),
            top: "Am",
            w: 60,
          },
          {
            n: [
              [0, 3],
              [1, 2],
              [2, 0],
              [3, 0],
              [4, 0],
              [5, 3],
            ],
            top: "G",
            w: 60,
          },
        ],
        { x0: 52, gap: 60, aria: "C, Am ve G akorları tabda" },
      )}</div><div class="actions"><button class="ghost sm" data-tmstrum="C">${PLAY_ICON}C</button><button class="ghost sm" data-tmstrum="Am">${PLAY_ICON}Am</button><button class="ghost sm" data-tmstrum="G">${PLAY_ICON}G</button></div>`,
    )),
    (t += tmCard(
      "Tab işaretleri",
      `<table class="tmt"><tbody>${[
        [
          "h",
          "Hammer-on",
          "5h7: 5. perdeyi çal, sonra sol el parmağını 7. perdeye çekiç gibi indir; sağ el ikinci kez vurmaz.",
        ],
        [
          "p",
          "Pull-off",
          "7p5: 7. perdeden parmağı teli hafifçe çekerek kaldır; 5. perde kendiliğinden çalar.",
        ],
        [
          "/ \\",
          "Slide (kaydırma)",
          "5/7 yukarı, 7\\5 aşağı kaydır; parmak teli bırakmaz.",
        ],
        [
          "b",
          "Bend (germe)",
          "7b9: 7. perdeye basıp teli itip 9. perdenin sesine çıkar. “b½” yarım ses, “b1” ya da “full” tam ses.",
        ],
        [
          "r",
          "Release (bırakma)",
          "7b9r7: gerdiğin teli asıl sesine geri indir.",
        ],
        [
          "~",
          "Vibrato",
          "12~: basılı notayı küçük ve düzenli germe hareketleriyle titret.",
        ],
        [
          "x",
          "Susturulmuş nota",
          "Tel sol elle hafifçe tutulur; perdesiz, vurmalı bir “tık”.",
        ],
        [
          "PM",
          "Palm mute",
          "Sağ avuç köprüye yakın tellere değer; boğuk, kısa ses. Altında çizgiyle ne kadar süreceği gösterilir.",
        ],
        [
          "<12>",
          "Doğal armonik",
          "Parmağı tele değdir ama basma, perde telinin tam üstünde; çan gibi ses.",
        ],
        [
          "( )",
          "Hayalet nota",
          "Parantezli nota çok hafif çalınır ya da uzayan bir notayı gösterir.",
        ],
        ["t", "Tapping", "Sağ el parmağıyla perdeye vurarak çal."],
      ]
        .map(
          ([t, e, a]) =>
            `<tr><td class="tmk"><code>${t}</code></td><td><b>${e}</b><br><small>${a}</small></td></tr>`,
        )
        .join("")}</tbody></table>`,
    )),
    (t += tmCard(
      "Metin olarak tab",
      '<p class="fd">İnternette tablar çoğu zaman düz yazıyla paylaşılır. Her satır bir teldir, en üstte ince e:</p><pre class="tmpre">e|-----------0-------|\nB|-------1-3---3-1---|\nG|---0-2-------------|\nD|-------------------|\nA|-------------------|\nE|-------------------|</pre><p class="fd">Bu biçimdeki bir tabı <b>Riff çalışması</b>na yapıştırıp çalışabilirsin.</p><div class="actions"><button class="ghost" data-gotab="riff">Riff çalışması</button></div>',
    )),
    t + "</div>"
  );
}
function tmIsaret() {
  let t = '<div class="imgrid">';
  const e = (t, e, a) =>
      `<tr><td class="tmk">${t}</td><td><b>${e}</b>${a ? "<br><small>" + a + "</small>" : ""}</td></tr>`,
    a = (t, e) => tmIcon(t, e);
  ((t += tmCard(
    "Değiştirici işaretler",
    `<table class="tmt"><tbody>${e(a("sharp"), "Diyez (♯)", "Notayı yarım ses tizleştirir (bir perde yukarı).") + e(a("flat"), "Bemol (♭)", "Notayı yarım ses pesleştirir (bir perde aşağı).") + e(a("nat"), "Natürel (♮)", "Diyez ya da bemolü iptal eder; nota doğal haline döner.") + e(a("dsh", { y: 15 }), "Çift diyez", "İki yarım ses (tam ses) tizleştirir.") + e(a("dfl", { w: 28 }), "Çift bemol", "İki yarım ses pesleştirir.")}</tbody></table><p class="fd" style="margin-top:8px">Notanın önüne yazılan işaret, <b>ölçünün sonuna kadar</b> aynı nota için geçerlidir; ölçü çizgisinde biter. Anahtarın yanına yazılanlar (donanım) ise bütün parça için geçerlidir.</p><div class="actions"><button class="ghost" data-gotab="imza">Diyez ve bemoller</button></div>`,
  )),
    (t += tmCard(
      "Tekrar ve yönlendirme",
      `<div class="imst" style="text-align:center"><svg viewBox="0 0 220 64" width="220" height="64" style="color:var(--ink)" aria-hidden="true">${[0, 1, 2, 3, 4].map((t) => `<line x1="4" x2="216" y1="${12 + 10 * t}" y2="${12 + 10 * t}" stroke="currentColor"/>`).join("")}<rect x="20" y="12" width="4" height="40" fill="currentColor"/><line x1="28" x2="28" y1="12" y2="52" stroke="currentColor" stroke-width="1.2"/><circle cx="34" cy="27" r="2" fill="currentColor"/><circle cx="34" cy="37" r="2" fill="currentColor"/><circle cx="180" cy="27" r="2" fill="currentColor"/><circle cx="180" cy="37" r="2" fill="currentColor"/><line x1="186" x2="186" y1="12" y2="52" stroke="currentColor" stroke-width="1.2"/><rect x="189" y="12" width="4" height="40" fill="currentColor"/><text x="107" y="8" font-size="10" fill="var(--muted)" text-anchor="middle">bu bölüm iki kez çalınır</text></svg></div><p class="fd"><b>Tekrar çizgileri</b> (noktalı çizgiler) arasındaki bölüm iki kez çalınır. Başta açılış işareti yoksa parçanın başına dönülür.</p><div class="imst" style="text-align:center"><svg viewBox="0 0 220 40" width="220" height="40" style="color:var(--ink)" aria-hidden="true"><path d="M8 34V8H104" fill="none" stroke="currentColor"/><text x="14" y="22" font-size="12" font-weight="700" fill="currentColor">1.</text><path d="M116 34V8H212" fill="none" stroke="currentColor"/><text x="122" y="22" font-size="12" font-weight="700" fill="currentColor">2.</text></svg></div><p class="fd"><b>1. ve 2. bitiş:</b> İlk turda 1. kutudaki ölçüler, tekrarda onların yerine 2. kutudakiler çalınır.</p>\n  <table class="tmt"><tbody>${e("<b>D.C.</b>", "Da Capo", "Baştan al.") + e("<b>D.S.</b>", "Dal Segno", "İşaretin (segno) olduğu yerden al.") + e(a("segno", { w: 26, h: 34, y: 17 }), "Segno", "D.S. ile dönülecek yer.") + e(a("coda", { w: 36, h: 36, y: 18, sp: 8 }), "Coda", "“al Coda” denince bu işarete atla; parçanın son bölümü.") + e("<b>Fine</b>", "Fine", "Son. “D.C. al Fine”: baştan al, Fine yazan yerde bitir.")}</tbody></table>`,
    )));
  const n = (t) => `<span class="tmdyn">${t}</span>`,
    i = (t) =>
      `<svg viewBox="0 0 60 20" width="60" height="20" aria-hidden="true" style="color:var(--ink)"><path d="${t > 0 ? "M58 2L2 10L58 18" : "M2 2L58 10L2 18"}" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>`;
  ((t += tmCard(
    "Gürlük (dinamikler)",
    `<table class="tmt"><tbody>${e(n("pp"), "pianissimo", "Çok hafif") + e(n("p"), "piano", "Hafif") + e(n("mp"), "mezzo piano", "Orta hafif") + e(n("mf"), "mezzo forte", "Orta güçlü") + e(n("f"), "forte", "Güçlü") + e(n("ff"), "fortissimo", "Çok güçlü") + e(i(1), "crescendo (cresc.)", "Gittikçe güçlenerek") + e(i(-1), "decrescendo, diminuendo (dim.)", "Gittikçe hafifleyerek")}</tbody></table><p class="fd" style="margin-top:8px">Gitarda gürlüğü sağ elin vuruş gücü belirler. Tıngırdatırken bile “p” ile “f” arasındaki fark şarkıya can verir.</p>`,
  )),
    (t += tmCard(
      "Tempo terimleri",
      `<p class="fd">Tempo BPM ile (dakikadaki vuruş) ya da İtalyanca terimlerle yazılır. Aralıklar kaynağa göre biraz değişir; yaklaşık değerlerdir.</p><table class="tmt"><tbody>${e("<b>Largo</b>", "Çok ağır", "≈ 40–60") + e("<b>Adagio</b>", "Ağır", "≈ 66–76") + e("<b>Andante</b>", "Yürür gibi", "≈ 76–108") + e("<b>Moderato</b>", "Orta", "≈ 108–120") + e("<b>Allegro</b>", "Çabuk", "≈ 120–156") + e("<b>Presto</b>", "Çok çabuk", "≈ 168–200") + e("<b>rit.</b> / <b>rall.</b>", "ritardando, rallentando", "Yavaşlayarak") + e("<b>accel.</b>", "accelerando", "Hızlanarak") + e("<b>a tempo</b>", "", "Önceki tempoya dön") + e(a("ferm", { w: 30, h: 22, y: 20, sp: 8 }), "Durak (fermata)", "Notayı yazılandan uzun tut; ne kadar uzatılacağı çalana kalır.")}</tbody></table>`,
    )));
  const r = (t) => (
    tmN(6, 4),
    tmN(4, 4),
    `<svg viewBox="0 0 34 54" width="34" height="54" aria-hidden="true" style="color:var(--ink)">${imGlyph("black", 10, 40, 9)}<line x1="${10 + 1.12 * 9}" x2="${10 + 1.12 * 9}" y1="39" y2="10" stroke="currentColor" stroke-width="1.2"/>${"stac" === t ? '<circle cx="15" cy="51" r="2" fill="currentColor"/>' : "acc" === t ? '<path d="M8 47L22 51L8 55" fill="none" stroke="currentColor" stroke-width="1.4" transform="translate(0 -4)"/>' : '<line x1="7" x2="23" y1="50" y2="50" stroke="currentColor" stroke-width="1.6"/>'}</svg>`
  );
  return (
    (t += tmCard(
      "Çalış biçimi",
      `<table class="tmt"><tbody>${e(r("stac"), "Staccato (nokta)", "Kısa ve kesik çal; nota süresinin yaklaşık yarısı.") + e(r("acc"), "Aksan (>)", "O notayı ötekilerden belirgin vur.") + e(r("ten"), "Tenuto (–)", "Notayı tam süresince, hafif vurgulu tut.") + e('<svg viewBox="0 0 60 22" width="60" height="22" aria-hidden="true" style="color:var(--ink)"><path d="M4 16Q30 2 56 16" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>', "Legato bağı", "Farklı notaları bağlayan eğri: kesmeden, akıcı çal. Gitarda çoğu zaman hammer-on, pull-off ya da slide ile.") + e("<b>8va</b>", "Ottava", "Yazılandan bir oktav tiz çal (8vb: bir oktav pes).") + e('<svg viewBox="0 0 16 44" width="16" height="44" aria-hidden="true" style="color:var(--ink)"><path d="M8 2q4 3 0 6t0 6 0 6 0 6 0 6 0 6" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>', "Arpej", "Akorun seslerini aynı anda değil, aşağıdan yukarı hızla ardı ardına çal.")}</tbody></table>`,
    )),
    (t += tmCard(
      "Gitara özgü işaretler",
      `<table class="tmt"><tbody>${e("<b>1 2 3 4</b>", "Sol el parmakları", "1 işaret, 2 orta, 3 yüzük, 4 serçe; T başparmak.") + e("<b>p i m a</b>", "Sağ el parmakları", "Klasik gitarda: p başparmak, i işaret, m orta, a yüzük parmağı (İspanyolca adlarının baş harfleri).") + e('<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" style="color:var(--ink)"><path d="M3 18V4H17V18" fill="none" stroke="currentColor" stroke-width="3"/></svg>', "Aşağı vuruş", "Pena ya da elle bas telden ince tele doğru.") + e('<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" style="color:var(--ink)"><path d="M3 3L10 18L17 3" fill="none" stroke="currentColor" stroke-width="2"/></svg>', "Yukarı vuruş", "İnce telden kalın tele doğru.") + e("<b>C III</b> / <b>B III</b>", "Barre", "3. perdede işaret parmağıyla bütün telleri bas. Roma rakamı perdeyi gösterir.") + e('<span class="tmcirc">3</span>', "Tel numarası", "Daire içindeki sayı, notanın hangi telde çalınacağıdır (1 en ince).") + e("<b>Capo 2</b>", "Kapo", "Kapoyu 2. perdeye tak; perde sayıları kapoya göre okunur.")}</tbody></table><div class="actions"><button class="ghost" data-gotab="tun">Akort düzeni ve kapo</button></div>`,
    )),
    (t += tmCard(
      "Akor sembolleri",
      `<p class="fd">Şarkı sözlerinin üstündeki harfler akorlardır. Büyük harf akorun kökü, yanındaki yazı türüdür. Dokununca Basışlar'da açılır.</p><table class="tmt"><tbody>${
        [
          ["", "maj", "Majör"],
          ["m", "m", "Minör (C-, Cmi de yazılır)"],
          ["7", "7", "Dominant yedili"],
          ["maj7", "maj7", "Majör yedili (CΔ, CM7)"],
          ["m7", "m7", "Minör yedili"],
          ["dim", "dim", "Eksik (C°)"],
          ["m7♭5", "m7b5", "Yarım eksik (Cø)"],
          ["aug", "aug", "Artık (C+)"],
          ["sus2", "sus2", "Üçlü yerine 2"],
          ["sus4", "sus4", "Üçlü yerine 4"],
          ["add9", "add9", "Majöre 9 eklenmiş"],
          ["5", "5", "Power chord: kök ve beşli"],
        ]
          .map(([t, a, n]) =>
            e(
              `<button class="ghost sm" data-tmch="${a}">C${t}</button>`,
              n,
              "",
            ),
          )
          .join("") +
        e(
          "<b>C/G</b>",
          "Bas notalı akor",
          "C akoru, en kalın ses G olacak şekilde.",
        ) +
        e("<b>N.C.</b>", "Akor yok", "O bölümde akor çalınmaz.")
      }</tbody></table>`,
    )),
    t + "</div>"
  );
}
function tmUI() {
  const t = tmSec();
  let e =
    '<p class="hint" style="margin:0 0 12px">Nota okumaya ve tab okumaya başlamak için gereken temel bilgiler: porte ve anahtarlar, notaların yeri, süreler ve esler, ölçü, tab işaretleri ve sık görülen kısaltmalar.</p>';
  return (
    (e += `<div class="chips" style="margin-bottom:14px">${TM_SECS.map(([e, a]) => `<button data-tms="${e}" aria-pressed="${t === e}">${a}</button>`).join("")}</div>`),
    "porte" === t && (e += tmPorte()),
    "yer" === t && (e += tmYer()),
    "sure" === t && (e += tmSure()),
    "es" === t && (e += tmEs()),
    "olcu" === t && (e += tmOlcu()),
    "tab" === t && (e += tmTabSec()),
    "isaret" === t && (e += tmIsaret()),
    `<div class="tmroot">${e}</div>`
  );
}
const TM_STRUM = {
  C: [-1, 3, 2, 0, 1, 0],
  Am: [-1, 0, 2, 2, 1, 0],
  G: [3, 2, 0, 0, 0, 3],
};
function tmClick(t, e) {
  if (e.tms) return ((st.tms = e.tms), tmTok++, tmClear(), saveUI(), !0);
  if (e.tmclef)
    return ((st.tmClef = e.tmclef), (st.tmSel = null), saveUI(), !0);
  if (e.tmlab) return ((st.tmLab = e.tmlab), saveUI(), !0);
  if (e.tmcnt) return ((st.tmCnt = e.tmcnt), saveUI(), !0);
  if (void 0 !== e.tmn) {
    const t = +e.tmn;
    st.tmSel = t;
    const a = "f" === st.tmClef ? "f" : "g";
    return (pluck(tmMidi(tmFromDia(t)) - ("g" === a ? 12 : 0), 0), !0);
  }
  if (e.tmp) {
    const t = TM_ROWS[e.tmp];
    return (t && tmPlay(e.tmp, t.seq, t.bpb, t.bl), "stop");
  }
  if (e.tmstrum) {
    const t = TM_STRUM[e.tmstrum];
    let a = 0;
    return (
      t.forEach((t, e) => {
        t >= 0 && pluck(TM_STD[e] + t, 0.035 * a++);
      }),
      "stop"
    );
  }
  if (void 0 !== e.tma) {
    const t = st.tmq;
    if (!t || null !== t.pick) return "stop";
    t.pick = +e.tma;
    const a = tmFromDia(t.d);
    return (
      t.pick === a.l ? t.r++ : t.w++,
      pluck(tmMidi(a) - ("g" === t.cl ? 12 : 0), 0),
      !0
    );
  }
  return "next" === e.tmq
    ? (tmQNew(), !0)
    : !!e.tmch &&
        ((st.root = { l: 0, a: 0 }),
        (st.type = e.tmch),
        (st.vi = 0),
        (st.rs = "all"),
        goTab("voicing", !0),
        "stop");
}
const JAM = [
  {
    n: "12 ölçü blues",
    pat: 8,
    bpm: 90,
    sc: "blues",
    bars: [
      [1, 0, "7"],
      [1, 0, "7"],
      [1, 0, "7"],
      [1, 0, "7"],
      [4, 5, "7"],
      [4, 5, "7"],
      [1, 0, "7"],
      [1, 0, "7"],
      [5, 7, "7"],
      [4, 5, "7"],
      [1, 0, "7"],
      [5, 7, "7"],
    ],
    tip: "Klasik blues. Minör pentatonik ya da blues gamıyla solo at; IV7 gelince o akorun büyük üçlüsüne (gamda olmayan ses) dokunmayı dene.",
  },
  {
    n: "Minör blues",
    pat: 9,
    bpm: 70,
    sc: "minp",
    bars: [
      [1, 0, "m7"],
      [1, 0, "m7"],
      [1, 0, "m7"],
      [1, 0, "m7"],
      [4, 5, "m7"],
      [4, 5, "m7"],
      [1, 0, "m7"],
      [1, 0, "m7"],
      [6, 8, "maj"],
      [5, 7, "7"],
      [1, 0, "m7"],
      [5, 7, "7"],
    ],
    tip: "Yavaş minör blues. Minör pentatonik oturur; V7 akorunda büyük üçlüye çözülen ifadeler çok etkili.",
  },
  {
    n: "Pop I–V–vi–IV",
    pat: 1,
    bpm: 100,
    sc: "majp",
    bars: [
      [1, 0, "maj"],
      [5, 7, "maj"],
      [6, 9, "m"],
      [4, 5, "maj"],
    ],
    tip: "Sayısız pop şarkısının ilerlemesi. Majör pentatonik güvenli; majör gam ile akor tonlarına yönelmeyi dene.",
  },
  {
    n: "50'ler I–vi–IV–V",
    pat: 10,
    bpm: 70,
    sc: "major",
    bars: [
      [1, 0, "maj"],
      [6, 9, "m"],
      [4, 5, "maj"],
      [5, 7, "maj"],
    ],
    tip: "Doo-wop ilerlemesi, 6/8 balad ritmiyle. Majör gamla her akorun üçlüsünü hedefle.",
  },
  {
    n: "Rock I–♭VII–IV",
    pat: 0,
    bpm: 110,
    sc: "mixo",
    bars: [
      [1, 0, "maj"],
      [7, 10, "maj"],
      [4, 5, "maj"],
      [1, 0, "maj"],
    ],
    tip: "Klasik rock. ♭VII akoru mixolydian gamdan gelir; minör pentatonik de çok iyi oturur.",
  },
  {
    n: "Minör rock i–♭VI–♭VII",
    pat: 0,
    bpm: 105,
    sc: "minor",
    bars: [
      [1, 0, "m"],
      [6, 8, "maj"],
      [7, 10, "maj"],
      [1, 0, "m"],
    ],
    tip: "Epik minör rock. Doğal minör gam tam karşılığıdır; minör pentatonikle de çalınır.",
  },
  {
    n: "Andalusian i–♭VII–♭VI–V",
    pat: 5,
    bpm: 80,
    sc: "minor",
    bars: [
      [1, 0, "m"],
      [7, 10, "maj"],
      [6, 8, "maj"],
      [5, 7, "maj"],
    ],
    tip: "İspanyol ve flamenko rengi. V akorunda doğal minörün ♭7 sesi yerine büyük üçlüye (gamda yok) yönel.",
  },
  {
    n: "Dorian vamp i7–IV7",
    pat: 3,
    bpm: 96,
    sc: "dorian",
    bars: [
      [1, 0, "m7"],
      [1, 0, "m7"],
      [4, 5, "7"],
      [4, 5, "7"],
    ],
    tip: "Santana ve funk havası. Dorian gamın büyük altılısı IV7 akorunun üçlüsüdür; o sesi vurgula.",
  },
  {
    n: "Caz ii–V–I",
    pat: 12,
    bpm: 110,
    sc: "major",
    bars: [
      [2, 2, "m7"],
      [5, 7, "7"],
      [1, 0, "maj7"],
      [1, 0, "maj7"],
    ],
    tip: "Cazın temel cümlesi. Majör gamla başla, sonra her akorun 3. ve 7. seslerini hedefle.",
  },
  {
    n: "Funk tek akor (I9)",
    pat: 3,
    bpm: 100,
    sc: "mixo",
    bars: [
      [1, 0, "9"],
      [1, 0, "9"],
    ],
    tip: "Tek akor üzerinde groove. Mixolydian ve minör pentatonik arasında gidip gel; ritimle oyna.",
  },
  {
    n: "Hicaz (I–♭II)",
    pat: 15,
    bpm: 70,
    sc: "hicaz",
    bars: [
      [1, 0, "maj"],
      [2, 1, "maj"],
      [1, 0, "maj"],
      [7, 10, "m"],
      [1, 0, "maj"],
      [2, 1, "maj"],
      [7, 10, "m"],
      [1, 0, "maj"],
    ],
    tip: "Hicazın temel hareketi: kök akor ile yarım ses yukarısındaki majör akor arasında gidip gelmek (A kökünde A ve B♭). Solo için Hicaz ya da Hümayun dizisini seç; ♭2 ile 3 arasındaki bir buçuk sesi vurgula.",
  },
  {
    n: "Kürdi (i–♭II–♭VII)",
    pat: 14,
    bpm: 85,
    sc: "kurdi",
    bars: [
      [1, 0, "m"],
      [2, 1, "maj"],
      [7, 10, "maj"],
      [1, 0, "m"],
    ],
    tip: "Kürdi rengini veren akor ♭II'dir (A kökünde B♭). Maksum ritmiyle çalınır. Solo için Kürdi dizisi; köke yarım ses yukarıdan inmek bu dizinin imzasıdır.",
  },
  {
    n: "Türkü (i–♭VII–♭VI–♭VII)",
    pat: 18,
    bpm: 80,
    sc: "ussak",
    bars: [
      [1, 0, "m"],
      [7, 10, "maj"],
      [6, 8, "maj"],
      [7, 10, "maj"],
    ],
    tip: "Pek çok türkünün akor yürüyüşü (A kökünde Am–G–F–G). 9/8 roman havası ritmiyle çalınır. Solo için Uşşak ya da Hüseyni dizisini dene.",
  },
];
function jamChord(t, e) {
  const [a, n, i] = t.bars[e],
    r = spell(st.root, a, n),
    s = TYPES.find((t) => t.id === i);
  return {
    root: r,
    T: s,
    ...tonesFor(r, s.iv),
    sym: nn(r) + s.sym,
    rn: romanOf(a, n, i),
  };
}
function romanOf(t, e, a) {
  const n = ["", "I", "II", "III", "IV", "V", "VI", "VII"][t],
    i = [0, 0, 2, 4, 5, 7, 9, 11][t],
    r =
      "7" === a || "m7" === a
        ? "7"
        : "maj7" === a
          ? "maj7"
          : "9" === a
            ? "9"
            : "";
  return (
    (e < i ? "♭" : e > i ? "♯" : "") +
    (["m", "m7", "dim", "m7b5"].includes(a) ? n.toLowerCase() : n) +
    r
  );
}
function jamNeck(t) {
  const e = JAM[st.jam],
    a = scaleData(st.jscale),
    n = jamChord(e, t),
    i = [];
  for (let t = 0; t < 6; t++)
    for (let e = 0; e <= 22; e++) {
      const r = TUNING[t] + e,
        s = r % 12,
        l = a.byPc[s],
        o = n.byPc[s];
      if (l || o)
        if (l) {
          const a = l;
          i.push({
            i: t,
            f: e,
            lab: "note" === st.mode ? a.nn : a.lab,
            cat: a.cat,
            op: o ? 1 : 0.35,
            ring: !!o,
            r: o ? 12 : 10,
            midi: r,
          });
        } else
          i.push({
            i: t,
            f: e,
            lab: o.nn,
            col: "var(--muted)",
            ring: !0,
            dash: !0,
            r: 11,
            midi: r,
          });
    }
  return fb({ from: 0, to: 22, dots: i, aria: "Gam ve akor tonları" });
}
function jamUpdate(t) {
  ((st.jbar = t),
    document
      .querySelectorAll(".jbar")
      .forEach((e, a) => e.classList.toggle("lit", a === t)));
  const e = document.getElementById("jamNow");
  if (e) {
    const a = jamChord(JAM[st.jam], t);
    e.innerHTML = `<span class="jrn">${a.rn}</span> ${a.sym}`;
  }
  const a = document.getElementById("jamNeck");
  if (a) {
    const e = a.scrollLeft;
    ((a.innerHTML = jamNeck(t)), (a.scrollLeft = e));
  }
}
function jamSched(t) {
  const e = JAM[st.jam],
    a = PATS[e.pat],
    n = Object.values(a.tr)[0].length,
    i = e.bars.length;
  if (((rt.step %= n), (rt.jb %= i), st.jd))
    for (const [e, n] of Object.entries(a.tr)) {
      const a = n[rt.step];
      "x" === a ? SND[e](t, 1) : "o" === a && SND[e](t, 0.45);
    }
  const r = n / 2;
  if (0 === rt.step || rt.step === r) {
    const a = jamChord(e, rt.jb),
      n = t - ctx.currentTime;
    if (st.jc) {
      const t = voicings(a)[0];
      if (t) {
        let e = 0;
        t.frets.forEach((t, a) => {
          t >= 0 &&
            (pluck(TUNING[a] + t, n + 0.025 * e, 0 === rt.step ? 0.22 : 0.15),
            e++);
        });
      }
    }
    if (st.jbass) {
      const t = 28 + ((a.rootPc - 4 + 12) % 12),
        e = t + 7;
      pluck(0 === rt.step ? t : e, n, 0.55);
    }
    0 === rt.step && rt.queue.push({ t: t, jbar: rt.jb });
  }
  ((rt.next += 60 / st.bpm / a.spb),
    (rt.step = (rt.step + 1) % n),
    0 === rt.step && (rt.jb = (rt.jb + 1) % i));
}
function jamUI() {
  const t = JAM[st.jam],
    e = scaleData(st.jscale),
    a = Math.min(st.jbar || 0, t.bars.length - 1),
    n = jamChord(t, a);
  let i = `<div class="chips" style="margin-bottom:12px">${JAM.map((t, e) => `<button data-jam="${e}" aria-pressed="${st.jam === e}">${t.n}</button>`).join("")}</div>`;
  return (
    (i += `<section class="card" style="margin-top:0"><div class="cardhead"><div><h2 class="sub">${nn(st.root)} tonunda ${t.n}</h2><p class="who">${PATS[t.pat].n} ritmi, önerilen tempo ${t.bpm} BPM</p></div><button class="play" id="jamBtn">${"jam" === rt.on ? "Durdur" : PLAY_ICON + "Başlat"}</button></div>`),
    (i += `<div class="jgrid">${t.bars
      .map((e, n) => {
        const i = jamChord(t, n);
        return `<div class="jbar${n === a && "jam" === rt.on ? " lit" : ""}"><small>${n + 1}</small><b>${i.sym}</b><span>${i.rn}</span></div>`;
      })
      .join("")}</div>`),
    (i += `<div class="actions" style="margin-top:12px"><button class="ghost" data-jbpm="1">Tempoyu ${t.bpm} yap</button><button class="ghost" data-bpm="-5">−5</button><button class="ghost" data-bpm="5">+5</button><span class="who" style="align-self:center"><b id="bpmVal">${st.bpm}</b> BPM</span></div>`),
    (i += `<div class="chips" style="margin-top:10px">${[
      ["jd", "Davul"],
      ["jbass", "Bas"],
      ["jc", "Akor"],
    ]
      .map(
        ([t, e]) =>
          `<button data-jtog="${t}" aria-pressed="${!!st[t]}">${e}</button>`,
      )
      .join("")}</div>`),
    (i += `<p class="fd" style="margin-top:10px">${t.tip}</p></section>`),
    (i += '<h2 class="sub" style="margin-top:18px">Solo haritası</h2>'),
    (i += `<div class="chips" style="margin:6px 0 10px">${Object.entries(SCALES)
      .map(
        ([t, e]) =>
          `<button data-jscale="${t}" aria-pressed="${st.jscale === t}">${nn(st.root)} ${e.chip.toLowerCase()}</button>`,
      )
      .join("")}</div>`),
    (i += `<div class="row"><div class="jnow" id="jamNow"><span class="jrn">${n.rn}</span> ${n.sym}</div>${seg(!1)}</div>`),
    (i += `<div class="neck" id="jamNeck">${jamNeck(a)}</div>`),
    (i += `<p class="hint">Soluk noktalar ${e.name} sesleri. Beyaz halkalı noktalar o an çalan akorun gamdaki sesleri: cümleni bunlara düşürürsen solo akorla "konuşur". Kesik halkalı gri noktalar akorda olup gamda olmayan seslerdir (örneğin blues'ta IV7'nin üçlüsü); bunlara bilinçli dokunmak bluesun tadıdır. Akor değiştikçe harita kendiliğinden güncellenir.</p>`),
    (i += `<div class="legend">${[
      ["root", "kök"],
      ["third", "üçlü"],
      ["fifth", "beşli"],
      ["seventh", "yedili"],
      ["ext", "2, 4, 6"],
    ]
      .map(([t, e]) => `<span style="--c:var(--${t})"><i></i>${e}</span>`)
      .join("")}</div>`),
    i
  );
}
function loadSu() {
  try {
    return JSON.parse(localStorage.getItem("setupNow") || "{}") || {};
  } catch (t) {
    return {};
  }
}
function saveSu() {
  try {
    localStorage.setItem("setupNow", JSON.stringify(st.su));
  } catch (t) {}
}
function loadLog() {
  try {
    return JSON.parse(localStorage.getItem("setupLog") || "[]") || [];
  } catch (t) {
    return [];
  }
}
function saveLog(t) {
  try {
    localStorage.setItem("setupLog", JSON.stringify(t));
  } catch (t) {}
}
const RAD = {
    7.25: { n: '7,25" (vintage)', rel: 0.3, ab: 2, at: 1.6 },
    9.5: { n: '9,5"', rel: 0.25, ab: 1.6, at: 1.6 },
    12: { n: '12"', rel: 0.25, ab: 1.6, at: 1.6 },
    16: { n: '14–17" / düz', rel: 0.2, ab: 1.6, at: 1.2 },
  },
  PUT = {
    sv: { n: "Tek bobin, vintage", b: 2.4, t: 2, sc: 1 },
    sm: { n: "Tek bobin, modern", b: 2, t: 1.6, sc: 1 },
    sh: { n: "Tek bobin, yüksek çıkış", b: 3.2, t: 2.4, sc: 1 },
    h: { n: "Humbucker", b: 1.6, t: 1.6 },
    hg: {
      n: "Humbucker (Gibson)",
      pos: { neck: [2.4, 2.4], mid: [2, 2], bridge: [1.6, 1.6] },
    },
  },
  GT = {
    strat: {
      n: "Strat tipi",
      d: 'Fender Stratocaster ve benzerleri: vidalı sap, 25,5" tel boyu, her telin ayrı eşiği olan tremololu köprü. Cort G250 gibi Strat tipi gitarlar da bu gruba girer.',
      af: "17",
      rad: "9.5",
      scl: 648,
      pos: [
        ["neck", "Sap"],
        ["mid", "Orta"],
        ["bridge", "Köprü"],
      ],
      pu: { neck: "sv", mid: "sv", bridge: "sv" },
      put: ["sv", "sm", "sh", "h"],
      br: "Tremolo",
    },
    tele: {
      n: "Tele tipi",
      d: 'Fender Telecaster ve benzerleri: vidalı sap, 25,5" tel boyu, sabit köprü.',
      af: "17",
      rad: "9.5",
      scl: 648,
      pos: [
        ["neck", "Sap"],
        ["bridge", "Köprü"],
      ],
      pu: { neck: "sv", bridge: "sv" },
      put: ["sv", "sm", "sh", "h"],
      br: "Köprü",
    },
    lp: {
      n: "Les Paul / SG tipi",
      d: 'Gibson Les Paul, SG ve benzerleri: yapıştırma sap, 24,75" tel boyu, Tune-o-matic köprü ve stopbar kuyruk.',
      af: "12",
      rad: "12",
      scl: 628,
      pos: [
        ["neck", "Sap"],
        ["bridge", "Köprü"],
      ],
      pu: { neck: "hg", bridge: "hg" },
      put: ["hg", "h"],
      br: "Tune-o-matic",
    },
    sstrat: {
      n: "Superstrat / Floyd Rose",
      d: "Ibanez, Jackson, ESP ve benzerleri: düz klavye, ince sap, çoğunlukla Floyd Rose tipi kilitli tremolo.",
      af: "12",
      rad: "16",
      scl: 648,
      pos: [
        ["neck", "Sap"],
        ["mid", "Orta"],
        ["bridge", "Köprü"],
      ],
      pu: { neck: "h", mid: "sm", bridge: "h" },
      put: ["h", "sm", "sv", "sh"],
      br: "Floyd Rose",
    },
    ac: {
      n: "Akustik (çelik telli)",
      acou: "ac",
      d: "Western, dreadnought, OM, jumbo gibi çelik telli akustikler: sabit köprü, köprü pimleri ve yüksekliği zımparayla ayarlanan kemik eşik (saddle). Manyetik ve tremolo yoktur; ayarın büyük kısmı köprü eşiğinden ve gergi çubuğundan yapılır.",
      af: "12",
      rad: "16",
      scl: 645,
      pos: [],
      pu: {},
      put: [],
      br: "Köprü ve eşik",
    },
    cl: {
      n: "Klasik (naylon telli)",
      acou: "cl",
      d: "Naylon telli klasik ve flamenko gitarlar: geniş, düz klavye, 650 mm tel boyu, köprüye düğümlenen teller. Çoğunda ayarlanabilir gergi çubuğu yoktur; tel yüksekliği köprü eşiğinden ayarlanır.",
      af: "12",
      rad: "16",
      scl: 650,
      pos: [],
      pu: {},
      put: [],
      br: "Köprü ve teller",
    },
    other: {
      n: "Diğer / bilmiyorum",
      d: "Genel değerler kullanılır. Köprünün türünü bilmiyorsan Köprü sekmesindeki tarife bak.",
      af: "12",
      rad: "9.5",
      scl: 648,
      pos: [
        ["neck", "Sap"],
        ["mid", "Orta"],
        ["bridge", "Köprü"],
      ],
      pu: { neck: "sv", mid: "sv", bridge: "h" },
      put: ["sv", "sm", "sh", "h", "hg"],
      br: "Köprü",
    },
  };
function G() {
  return GT[st.gt] || GT.strat;
}
function mmf(t) {
  return (Math.round(100 * t) % 10 == 0 ? t.toFixed(1) : t.toFixed(2)).replace(
    ".",
    ",",
  );
}
function ssList() {
  return G().acou
    ? [
        ["job", "İş kartı"],
        ["order", "Sıra"],
        ["buzz", "Vızıltı teşhisi"],
        ["relief", "Sap bükümü"],
        ["action", "Tel yüksekliği"],
        ["nut", "Eşik"],
        ["into", "Entonasyon"],
        ["bridge", G().br],
        ["frets", "Perdeler"],
        ["care", "Nem ve bakım"],
        ["log", "Günlük"],
      ]
    : [
        ["job", "İş kartı"],
        ["order", "Sıra"],
        ["buzz", "Vızıltı teşhisi"],
        ["relief", "Sap bükümü"],
        ["action", "Tel yüksekliği"],
        ["nut", "Eşik"],
        ["pu", "Manyetikler"],
        ["into", "Entonasyon"],
        ["bridge", G().br],
        ["frets", "Perdeler"],
        ["care", "Bakım ve aletler"],
        ["log", "Günlük"],
      ];
}
function actTarget(t) {
  if ("ac" === st.gt)
    return {
      ab: 2.38,
      at: 1.59,
      abR: [2, 2.8],
      atR: [1.4, 2],
      src: 'Taylor\'ın fabrika değeri: 12. perdede kalın E 6/64" (≈2,4 mm), ince E 4/64" (≈1,6 mm); Martin SC serisi için 2,0–2,3 mm ve 1,4–1,65 mm',
    };
  if ("cl" === st.gt)
    return {
      ab: 4,
      at: 3,
      abR: [3.2, 4.6],
      atR: [2.4, 3.6],
      src: "Alhambra'nın önerdiği değer: 12. perdede 6. tel 4 mm, 1. tel 3 mm. Alhambra'ya göre konser gitarlarında yükseklik daha fazla, çalışma gitarlarında daha az, flamenko gitarlarında çok daha düşüktür",
    };
  if ("17" === t) {
    const t = RAD[st.rad];
    return {
      ab: t.ab,
      at: t.at,
      abR: [t.ab - 0.2, t.ab + 0.4],
      atR: [t.at - 0.25, t.at + 0.35],
      src: `Fender'ın 17. perde değeri (seçili radyus: ${t.n})`,
    };
  }
  return "lp" === st.gt
    ? {
        ab: 2,
        at: 1.2,
        abR: [1.8, 2.3],
        atR: [1, 1.5],
        src: 'Gibson Les Paul fabrika değeri: kalın E 5/64" (≈2,0 mm), ince E 3/64" (≈1,2 mm)',
      }
    : {
        ab: 1.75,
        at: 1.35,
        abR: [1.5, 2.1],
        atR: [1.15, 1.55],
        src: "genel elektro gitar önerisi (12. perdede kalın E 1,5–2,0 mm, ince E 1,2–1,5 mm)",
      };
}
function puT(t, e) {
  const a = PUT[st.pu[t]] || PUT.sv;
  if (a.pos) {
    const n = a.pos[t] || [2, 2];
    return "b" === e ? n[0] : n[1];
  }
  return a[e];
}
const in64 = (t) => (t / 25.4) * 64,
  inch = (t) => t / 25.4;
function conv(t) {
  return t > 0 ? `= ${inch(t).toFixed(3)}" ≈ ${in64(t).toFixed(1)}/64"` : "";
}
function judge(t, e, a) {
  return t >= 0 && "" !== t ? (t < e ? "low" : t > a ? "high" : "ok") : null;
}
function badge(t) {
  return "ok" === t
    ? '<span class="bd ok">Hedefte</span>'
    : "high" === t
      ? '<span class="bd hi">Yüksek</span>'
      : "low" === t
        ? '<span class="bd lo">Düşük</span>'
        : "";
}
function relT() {
  return "ac" === st.gt ? 0.15 : RAD[st.rad].rel;
}
const SUEVAL = {
  relief: (t) => {
    const e = relT(),
      a = judge(t, e - 0.07, e + 0.07);
    return [
      a,
      "high" === a
        ? "Sap fazla öne bükülmüş. Gergi çubuğunu (truss rod) ayar ucuna bakarken saat yönünde 1/8 tur sık, akort et, birkaç dakika bekleyip tekrar ölç."
        : "low" === a
          ? "Sap çok düz ya da geriye bükük; ilk perdelerde tel çarpar. Gergi çubuğunu saat yönünün tersine 1/8 tur gevşet, akort et, tekrar ölç."
          : "ok" === a
            ? "Sap bükümü iyi. Tel yüksekliğine geçebilirsin."
            : "",
    ];
  },
  ab12: (t) => {
    const e = actTarget("12"),
      a = judge(t, e.abR[0], e.abR[1]),
      n = G().acou,
      i = "high" === a || "low" === a ? Math.abs(t - e.ab) : 0;
    return [
      a,
      n
        ? "high" === a
          ? `Köprü eşiğinin (saddle) kalın tel tarafından, altından yaklaşık ${(2 * Math.max(i, 0.2)).toFixed(1).replace(".", ",")} mm alınması gerekir (12. perdedeki her 1 mm için eşikten 2 mm). Önce sap bükümünü kontrol et.`
          : "low" === a
            ? "Tel çarpabilir. Eşiğin altına ince bir altlık (shim) koymak ya da yeni eşik gerekir. Önce sapı kontrol et."
            : "ok" === a
              ? "Kalın tel yüksekliği iyi."
              : ""
        : "high" === a
          ? "Kalın E tarafındaki eşik (saddle) vidalarını eşit miktarda gevşeterek indir."
          : "low" === a
            ? "Tel çarpması olabilir; eşiği biraz kaldır. Önce sap bükümünün doğru olduğundan emin ol."
            : "ok" === a
              ? "Kalın E yüksekliği iyi."
              : "",
    ];
  },
  at12: (t) => {
    const e = actTarget("12"),
      a = judge(t, e.atR[0], e.atR[1]),
      n = G().acou,
      i = "high" === a || "low" === a ? Math.abs(t - e.at) : 0;
    return [
      a,
      n
        ? "high" === a
          ? `Eşiğin ince tel tarafından, altından yaklaşık ${(2 * Math.max(i, 0.2)).toFixed(1).replace(".", ",")} mm alınması gerekir.`
          : "low" === a
            ? "Tel çarpabilir; ince tel tarafına altlık gerekir."
            : "ok" === a
              ? "İnce tel yüksekliği iyi."
              : ""
        : "high" === a
          ? "İnce E tarafını indir."
          : "low" === a
            ? "İnce E tarafını biraz kaldır."
            : "ok" === a
              ? "İnce E yüksekliği iyi."
              : "",
    ];
  },
  ab: (t) => {
    const e = actTarget("17"),
      a = judge(t, e.abR[0], e.abR[1]);
    return [
      a,
      "high" === a
        ? "Kalın E tarafındaki eşik (saddle) vidalarını eşit miktarda gevşeterek indir."
        : "low" === a
          ? "Tel çarpması olabilir; eşiği biraz kaldır. Önce sap bükümünün doğru olduğundan emin ol."
          : "ok" === a
            ? "Kalın E yüksekliği iyi."
            : "",
    ];
  },
  at: (t) => {
    const e = actTarget("17"),
      a = judge(t, e.atR[0], e.atR[1]);
    return [
      a,
      "high" === a
        ? "İnce E tarafını indir."
        : "low" === a
          ? "İnce E tarafını biraz kaldır."
          : "ok" === a
            ? "İnce E yüksekliği iyi."
            : "",
    ];
  },
  nb: (t) => {
    const e = judge(t, 0.45, 0.65);
    return [
      e,
      "high" === e
        ? "Eşik (nut) yuvası yüksek: ilk perdelerde basmak zorlaşır, akorlar diyez çıkar. Yuvayı eşik eğesiyle azar azar derinleştir ya da luthiere bırak."
        : "low" === e
          ? "Yuva derin: açık tel çalınca 1. perdeye çarpabilir. Çözümü yuvayı doldurmak ya da eşiği değiştirmek."
          : "ok" === e
            ? "Kalın E eşik yüksekliği iyi."
            : "",
    ];
  },
  nt: (t) => {
    const e = judge(t, 0.25, 0.45);
    return [
      e,
      "high" === e
        ? "İnce E yuvası yüksek."
        : "low" === e
          ? "İnce E yuvası derin, açık telde vızıltı olabilir."
          : "ok" === e
            ? "İnce E eşik yüksekliği iyi."
            : "",
    ];
  },
};
function puEval(t, e, a) {
  const n = puT(t, e),
    i = (PUT[st.pu[t]] || {}).sc,
    r = judge(a, n - 0.4, n + 0.8);
  return [
    r,
    "high" === r
      ? "Manyetik uzak: ses zayıf ve ince. Yaklaştır."
      : "low" === r
        ? i
          ? 'Tek bobin çok yakın: mıknatıs teli çeker, kalın tellerde üst perdelerde "kurt sesi" ve akort bozukluğu yapar. Uzaklaştır.'
          : "Çok yakın: ses sıkışır, tel manyetiğe çarpabilir. Uzaklaştır."
        : "ok" === r
          ? "İyi bir başlangıç. Kulakla dengele."
          : "",
  ];
}
function intoEval(t) {
  if ("" === t || void 0 === t || isNaN(t)) return ["", ""];
  if (((t = +t), G().acou))
    return Math.abs(t) <= 3
      ? ["ok", "Entonasyon iyi."]
      : [
          t > 0 ? "high" : "low",
          t > 0
            ? "12. perde diyez. Önce telin yeni ve tel yüksekliğinin doğru olduğundan emin ol; yüksek tel ve eski tel notayı diyez yapar. Sürüyorsa eşiğin üst kenarının şekli (kompanzasyon) luthier tarafından düzeltilir."
            : "12. perde bemol. Bu nadirdir; eşiğin tele değdiği nokta fazla geride olabilir. Luthiere göster.",
        ];
  const e = st.scl / 2,
    a = Math.abs(e * (Math.pow(2, t / 1200) - 1));
  return Math.abs(t) <= 2
    ? ["ok", "Entonasyon iyi (±2 cent içinde)."]
    : [
        t > 0 ? "high" : "low",
        t > 0
          ? `12. perde diyez: eşiği sapın tersine, yaklaşık ${a.toFixed(1)} mm geri al.`
          : `12. perde bemol: eşiği sapa doğru, yaklaşık ${a.toFixed(1)} mm ileri al.`,
      ];
}
function evHtml(t, e) {
  return e
    ? `${badge(t)} <span>${e}</span>`
    : '<span class="who">Ölçtüğün değeri gir.</span>';
}
function inputRow(t, e, a, n) {
  const i = st.su[t] ?? "",
    [r, s] = a("" === i ? "" : +i);
  return `<div class="mrow"><label for="su-${t}">${e}</label><div class="mfield"><input id="su-${t}" data-su="${t}" type="number" inputmode="decimal" step="0.01" value="${i}" placeholder="0,00"><span>${n || "mm"}</span></div><div class="conv" id="cv-${t}">${"cent" === n ? "" : conv(+i)}</div><div class="ev" id="ev-${t}">${evHtml(r, s)}</div></div>`;
}
function updEval(t) {
  const e = st.su[t],
    a = document.getElementById("ev-" + t),
    n = document.getElementById("cv-" + t);
  let i;
  if (SUEVAL[t]) i = SUEVAL[t]("" === e ? "" : +e);
  else if (t.startsWith("pu_")) {
    const [, a, n] = t.split("_");
    i = puEval(a, n, "" === e ? "" : +e);
  } else t.startsWith("in_") && (i = intoEval(e));
  (a && i && (a.innerHTML = evHtml(i[0], i[1])),
    n && !t.startsWith("in_") && (n.textContent = conv(+e)));
}
function side(t, e) {
  const a = 20,
    n = (t) => a + 300 * (1 - Math.pow(2, -t / 12)),
    i = "relief" === t ? 11 : 0,
    r = (t) =>
      74 +
      i * Math.sin(Math.PI * Math.min(1, Math.max(0, (t - a) / (n(22) - a))));
  let s =
    '<svg viewBox="0 0 340 130" width="100%" style="max-width:340px" role="img" aria-label="Ölçüm şeması">';
  s += `<rect x="${n(22) + 4}" y="70" width="${320 - n(22) + 14}" height="30" rx="4" fill="var(--line)"/>`;
  let l = `M20 ${r(a)}`;
  for (let t = a; t <= n(22) + 4; t += 4) l += ` L${t} ${r(t)}`;
  ((l += ` L${n(22) + 4} ${r(n(22)) + 10} L20 ${r(a) + 10} Z`),
    (s += `<path d="${l}" fill="var(--board)"/>`));
  for (let t = 1; t <= 22; t++) {
    const e = n(t);
    s += `<line x1="${e}" x2="${e}" y1="${r(e) - 4}" y2="${r(e)}" stroke="var(--fret)" stroke-width="1.6"/>`;
  }
  s += `<rect x="14" y="${r(a) - 8}" width="6" height="18" fill="var(--bone)"/>`;
  const o = [320, "relief" === t ? 62 : 48];
  s += `<path d="M314 70 L320 ${o[1]} L326 70 Z" fill="var(--fret)"/>`;
  const d = (t, e, a, n) =>
      `<text x="${t}" y="${e}" font-size="10.5" text-anchor="${n || "middle"}" fill="var(--ink)">${a}</text>`,
    c = (t, e, a, n) =>
      `<line x1="${t}" x2="${t}" y1="${e}" y2="${a}" stroke="var(--root)" stroke-width="2"/><path d="M${t - 3} ${e + 4} L${t} ${e} L${t + 3} ${e + 4} M${t - 3} ${a - 4} L${t} ${a} L${t + 3} ${a - 4}" stroke="var(--root)" stroke-width="1.6" fill="none"/>` +
      d(t, e - 6, n);
  if ("relief" === t) {
    const t = [n(1), r(n(1)) - 5],
      e = [n(21), r(n(21)) - 5];
    ((s += `<line x1="20" y1="${r(a) - 8}" x2="${t[0]}" y2="${t[1]}" stroke="var(--ink)" stroke-width="1.5"/><line x1="${t[0]}" y1="${t[1]}" x2="${e[0]}" y2="${e[1]}" stroke="var(--ink)" stroke-width="1.5"/><line x1="${e[0]}" y1="${e[1]}" x2="320" y2="${o[1]}" stroke="var(--ink)" stroke-width="1.5"/>`),
      (s +=
        `<rect x="${t[0] - 6}" y="${t[1] - 12}" width="10" height="9" rx="2" fill="var(--third)"/>` +
        d(t[0] + 4, t[1] - 16, "kapo: 1. perde", "start")),
      (s +=
        `<circle cx="${e[0]}" cy="${e[1] - 6}" r="5" fill="var(--third)"/>` +
        d(e[0] - 4, e[1] - 15, "basılı: son perde", "end")));
    const i = n(8);
    ((s += c(
      i,
      t[1] + ((e[1] - t[1]) * (i - t[0])) / (e[0] - t[0]) + 1,
      r(i) - 4,
      "",
    )),
      (s += d(i, r(i) + 26, "8. perdede boşluk")));
  } else {
    const i = r(a) - 10,
      l = (t) => i + ((o[1] - i) * (t - a)) / 300;
    if ("pu" === t) {
      const t = n(22);
      s +=
        `<line x1="20" y1="${i}" x2="${t}" y2="${r(t) - 5}" stroke="var(--ink)" stroke-width="1.5"/><line x1="${t}" y1="${r(t) - 5}" x2="320" y2="${o[1]}" stroke="var(--ink)" stroke-width="1.5"/><circle cx="${t}" cy="${r(t) - 11}" r="5" fill="var(--third)"/>` +
        d(t - 6, r(t) - 20, "son perdeye bas", "end");
      const e = 285,
        a = (l(e), r(t) - 5 + ((o[1] - (r(t) - 5)) * (e - t)) / (320 - t));
      ((s +=
        `<rect x="${e - 14}" y="${a + 9}" width="28" height="12" rx="3" fill="var(--seventh)"/>` +
        c(e, a + 1, a + 9, "")),
        (s += d(e, a + 34, "manyetik")));
    } else {
      if (
        ((s += `<line x1="20" y1="${i}" x2="320" y2="${o[1]}" stroke="var(--ink)" stroke-width="1.5"/>`),
        "action" === t)
      ) {
        const t = n(e || 17);
        s += c(t, l(t) + 1, r(t) - 4, (e || 17) + ". perde");
      }
      if ("nut" === t) {
        const t = n(1);
        ((s += c(t + 2, l(t) + 1, r(t) - 4, "1. perde")),
          (s += d(50, r(a) + 26, "eşik (nut)")));
      }
      if ("into" === t) {
        ((s +=
          '<path d="M294 52 L312 52 M308 48 L312 52 L308 56" stroke="var(--seventh)" stroke-width="2" fill="none"/>' +
          d(290, 44, "diyez: geri", "end")),
          (s +=
            '<path d="M312 108 L294 108 M298 104 L294 108 L298 112" stroke="var(--third)" stroke-width="2" fill="none"/>' +
            d(290, 122, "bemol: ileri", "end")));
        const t = n(12);
        s +=
          `<circle cx="${t}" cy="${l(t) - 6}" r="5" fill="var(--third)"/>` +
          d(t, l(t) - 15, "12. perde");
      }
    }
  }
  return s + "</svg>";
}
function acSetup(t, e, a, n) {
  const i = "cl" === st.gt;
  let r = "";
  if (
    ("order" === st.ss &&
      (r += t(
        "Ayar sırası",
        `<p class="fd">Her adım bir sonrakini etkiler. Akustik ve klasik gitarda vida ile yapılan ayar azdır; çoğu iş köprü eşiğinden yapılır ve geri dönüşü zordur. Bu yüzden önce ölç, sonra azar azar ilerle.</p>${e([i ? "<b>Teller.</b> Naylon teller günlerce esner; yeni tel taktıysan birkaç gün çalıp akordun oturmasını bekle, sonra ölç." : "<b>Yeni teller ve akort.</b> Ayar, çalacağın tel kalınlığı ve akortla yapılır.", '<b>Nem.</b> Ahşap nemle hareket eder; çok kuru ya da çok nemli bir dönemde yapılan ayar mevsim değişince bozulur. Önce <button class="link" data-ss="care">Nem ve bakım</button> bölümüne bak.', i ? "<b>Sap kontrolü.</b> Çoğu klasik gitarda ayarlanabilir gergi çubuğu yoktur; sap sadece kontrol edilir." : "<b>Sap bükümü</b> (relief). Gergi çubuğu ile.", "<b>Tel yüksekliği</b> (action). Köprü eşiğinin (saddle) altından zımparalayarak indirilir, altına altlık konarak yükseltilir.", "<b>Eşik (nut) kontrolü.</b> Genelde sadece ölçülür; düzeltme ayrı bir iştir.", "<b>Entonasyon kontrolü.</b> Ayarlanamaz, sadece kontrol edilir.", i ? "<b>Son kontrol.</b> Köprüdeki düğümler, burgular, köprünün kalkıp kalkmadığı." : "<b>Son kontrol.</b> Köprü pimleri, köprünün kalkıp kalkmadığı, burgu somunları."])}` +
          a(
            ("ac" === st.gt
              ? "Martin, gergi çubuğu, eşik ve kemik ayarlarının yetkili serviste yapılmasını önerir. "
              : "") +
              "Eşiği fazla zımparalamak geri alınamaz; emin değilsen ölçümleri al ve luthiere götür.",
          ),
      )),
    "buzz" === st.ss &&
      (r += t(
        "Vızıltı teşhisi",
        `<p class="fd">Her teli sırayla 1. perdeden en üst perdeye kadar tek tek bas ve normal kuvvetle çal.</p>\n    <div class="tbl"><table class="btbl"><thead><tr><th>Vızıltı nerede?</th><th>Muhtemel sebep</th><th>Önce bak</th></tr></thead><tbody>\n    <tr><td>Sadece açık telde</td><td>Eşik yuvası derin</td><td><button class="link" data-ss="nut">Eşik</button></td></tr>\n    <tr><td>İlk perdelerde (1–5)</td><td>${i ? "Sap fazla düz; klasikte genelde luthier işi" : "Sap bükümü çok az"}</td><td><button class="link" data-ss="relief">Sap ${i ? "kontrolü" : "bükümü"}</button></td></tr>\n    <tr><td>Orta ve üst perdelerde</td><td>Tel yüksekliği düşük ya da bir perde yüksek</td><td><button class="link" data-ss="action">Tel yüksekliği</button>, <button class="link" data-ss="frets">Perdeler</button></td></tr>\n    <tr><td>Tek perdede</td><td>O perde yüksek ya da gevşek</td><td><button class="link" data-ss="frets">Perdeler</button></td></tr>\n    <tr><td>Kış aylarında birden başladı</td><td>Kuruluk: kapak çöker, tel yüksekliği düşer</td><td><button class="link" data-ss="care">Nem ve bakım</button></td></tr>\n    </tbody></table></div><p class="fd">Tel değil de gitarın bir parçası titreşiyorsa vızıltı açık telde de basılı notada da aynı yerde sürer: gevşek burgu somunu, ${i ? "köprüde tele değen düğüm ucu" : "köprü pimi"}, gövde içinde ayrılmış bir destek çıtası ya da ses deliğine düşmüş bir cisim. ${i ? "" : "Manyetikli akustiklerde gevşek kablo ya da pil yuvası da ses yapabilir."}</p>`,
      )),
    "relief" === st.ss &&
      (r += i
        ? t(
            "Sap kontrolü",
            side("relief") +
              '<p class="fd">Klasik gitarların çoğunda ayarlanabilir gergi çubuğu yoktur; sapın hafif bükümü yapım sırasında verilir. Bükümü kontrol etmek için 1. perdeye kapo tak, 6. teli 12. perdede bas ve 5.–6. perdede tel ile perde arasına bak: çok küçük bir boşluk olmalı. Boşluk hiç yoksa ilk perdelerde vızıltı, çok fazlaysa tel yüksekliğinde artış görülür.</p>' +
              a(
                'Gergi çubuğu olmayan bir sapın bükümü değiştiyse çözüm luthier işidir. Bazı modern "crossover" modellerinde gergi çubuğu bulunur; seninki öyleyse çelik telli akustikteki yöntem geçerlidir, ama klasik gitara asla çelik tel takma: sap ve köprü bu gerilime göre yapılmamıştır.',
                !0,
              ),
          )
        : t(
            "Sap bükümü (relief)",
            side("relief") +
              n(
                "kapo, sentil (feeler gauge), gitarına uygun gergi çubuğu anahtarı",
              ) +
              e([
                "Akortlu gitarda 1. perdeye kapo tak.",
                "Kalın E telini 12. perdede bas.",
                "5.–6. perdede, perde telinin üstü ile telin altı arasındaki boşluğu sentille ölç.",
                "Gergi çubuğunun ucu çoğu akustikte ses deliğinin içinde, bazılarında sapın başındadır. Küçük adımlarla çevir: en fazla 1/8 tur, sonra akort et ve sapın oturması için bekle.",
              ]) +
              '<p class="fd"><b>Hedef:</b> Taylor gitarlar için yaygın kullanılan değer 0,20 mm (0,008"); Martin SC serisi için 0,08–0,13 mm. İkisinin arasında, yaklaşık 0,15 mm iyi bir başlangıçtır. Çubuğu sıkmak (ayar ucuna bakarken saat yönü) bükümü azaltır, gevşetmek artırır.</p>' +
              a(
                "<b>Gergi çubuğu güvenliği.</b> Çubuk zorlanıyorsa dur; zorlamak çubuğu kırabilir. Bazı eski ya da ucuz akustiklerde ayarlanabilir çubuk yoktur. Emin değilsen luthiere götür.",
                !0,
              ) +
              inputRow("relief", "5.–6. perdede boşluk", SUEVAL.relief),
          )),
    "action" === st.ss)
  ) {
    const s = actTarget("12");
    r += t(
      "Tel yüksekliği (action)",
      side("action", 12) +
        n(
          '1/64" çizgili tel yüksekliği cetveli ya da sentil; indirmek için düz bir yüzey, çift taraflı bant, 120–150 kum zımpara, kurşun kalem',
        ) +
        e([
          i
            ? "Sap kontrol edildikten sonra ölç."
            : "Sap bükümü ayarlandıktan sonra ölç.",
          "Tel boşta (basılı değil), 12. perdenin üstü ile telin altı arası; cetveli perdenin üstüne dik koy.",
          "<b>İndirmek için</b> telleri gevşetip köprü eşiğini (saddle) çıkar. Alınacak miktarı kurşun kalemle çiz. 12. perde, eşik ile üst eşiğin (nut) tam ortası olduğu için 12. perdedeki yüksekliği 1 mm indirmek için eşiğin altından yaklaşık 2 mm alınır.",
          "Zımparayı düz bir yüzeye bantla, eşiği dik tutarak ileri geri sür. Alt yüzey düz ve kenarlara dik kalmalı; yamuk kalırsa ses zayıflar. Azar azar al, sık sık takıp ölç.",
          "<b>Yükseltmek için</b> eşiğin altına ince bir altlık (ahşap ya da kemik şerit) konur ya da yeni bir eşik yapılır.",
          i
            ? "Klasik gitarda eşik yuvasına yapıştırılmaz, sadece oturur; çıkarmak kolaydır."
            : "Eşiğin altında manyetik (piezo) varsa eşiğin alt yüzeyinin tam düz olması daha da önemlidir; aksi halde bazı teller kısık çıkar.",
        ]) +
        `<p class="fd"><b>Hedef:</b> kalın tel ${mmf(s.ab)} mm, ince tel ${mmf(s.at)} mm. ${s.src}. ${i ? "Naylon tel geniş titreştiği için klasik gitarda tel yüksekliği çelik telliden belirgin şekilde fazladır." : "Taylor bu değerlerin sap doğru ayarlıyken geçerli olduğunu belirtir."}</p>` +
        a(
          (i
            ? ""
            : 'Eşik köprüden çok az çıkıyorsa ve tel yüksekliği hâlâ fazlaysa daha fazla zımparalamak çözüm değildir; sapın açısı düzeltilmelidir (sap sıfırlama, "neck reset"). ') +
            "Bu iş luthier işidir. Fazla alınan eşik geri getirilemez; yeni eşik gerekir.",
          !0,
        ) +
        inputRow(
          "ab12",
          i ? "6. tel (12. perde)" : "Kalın E (12. perde)",
          SUEVAL.ab12,
        ) +
        inputRow(
          "at12",
          i ? "1. tel (12. perde)" : "İnce E (12. perde)",
          SUEVAL.at12,
        ),
    );
  }
  return (
    "nut" === st.ss &&
      (r += t(
        "Eşik (nut) yüksekliği",
        side("nut") +
          e([
            "Hızlı test: teli 3. perdeye bas, 1. perdede tel ile perde arasında kâğıt kalınlığında çok küçük bir boşluk olmalı.",
            'Eşik yüksekse ilk perdelerde basmak zorlaşır ve akorlar diyez çıkar; yeni başlayanların "gitar çok sert" şikâyetinin sık bir sebebidir.',
            "Yuvayı derinleştirmek geri dönüşü zor bir iştir; doğru kalınlıkta eşik eğesiyle yapılır. Emin değilsen luthiere bırak.",
          ]) +
          (i
            ? '<p class="fd">Naylon teller kalın olduğu için klasik gitarda bu boşluk biraz daha fazla olabilir; sayısal ölçüm yerine hızlı test daha güvenilirdir.</p>'
            : '<p class="fd"><b>Yaklaşık hedef:</b> kalın E 0,45–0,65 mm, ince E 0,25–0,45 mm. Bu değerler üretici değeri değil, yaygın kullanılan aralıklardır.</p>' +
              inputRow("nb", "Kalın E (1. perde)", SUEVAL.nb) +
              inputRow("nt", "İnce E (1. perde)", SUEVAL.nt)),
      )),
    "into" === st.ss &&
      (r += t(
        "Entonasyon",
        '<p class="fd">Akustik ve klasik gitarda entonasyon vidayla ayarlanmaz: köprü eşiğinin yeri ve üst kenarının şekli (kompanzasyon) yapım sırasında belirlenir. Senin yapabileceğin, kontrol etmektir.</p>' +
          e([
            i
              ? "Teller oturduktan sonra (yeni naylon teller birkaç gün esner) akort et."
              : "Yeni tellerle ve doğru tel yüksekliğinde akort et.",
            "Her teli açıkta akort et, 12. perdeye hafifçe basarak çal ve tunerın gösterdiği sapmayı not et. Sert basmak notayı diyez yapar.",
            "Birkaç cent fark normaldir. Belirgin ve tutarlı bir sapma varsa önce eski tel ve yüksek tel yüksekliği gibi sebepleri ele; sürerse luthier eşiğin üst kenarını yeniden şekillendirir ya da yeni eşik yapar.",
          ]) +
          STR.map((t, e) =>
            inputRow("in_" + e, `${6 - e}. tel (${t})`, intoEval, "cent"),
          ).join(""),
      )),
    "bridge" === st.ss &&
      (r += i
        ? t(
            "Köprü ve teller",
            e([
              "<b>Tel takma.</b> Teli köprüdeki delikten geçir, ucunu telin kendi etrafından geriye dolayıp düğüm at. İnce (tiz) teller kaygan olduğu için 2–3 tur dolamak kaymayı önler. Düğüm ucu kapağa değmemeli.",
              "<b>Burgu.</b> Teli burgu silindirindeki delikten geçirip kendi üstüne sar; tel eşiğe düz ve kafaya sürtünmeden inmeli.",
              "<b>Esneme.</b> Naylon teller ilk günlerde çok esner; teli nazikçe çekip akort etmeyi birkaç kez tekrarla.",
              "<b>Köprü kalkması.</b> Köprünün arka kenarının altına ince bir kâğıt girebiliyorsa köprü kalkıyor demektir. Telleri gevşet ve luthiere götür.",
              "<b>Eşik.</b> Eşik yuvasında hafifçe oturur, yapıştırılmaz. Öne doğru eğilmişse teller gevşetilip düzeltilir.",
            ]),
          )
        : t(
            "Köprü ve eşik",
            e([
              "<b>Köprü pimleri.</b> Tel takarken telin topuzlu ucunu delikten içeri sok, pimi oluğu tele bakacak şekilde yerleştir, pimi bastırırken teli hafifçe yukarı çek: topuz pimin ucuna değil köprü plakasına oturmalı.",
              "<b>Köprü kalkması.</b> Köprünün arka kenarının altına ince bir kâğıt ya da sentil girebiliyorsa köprü kalkıyor demektir. Telleri gevşet ve luthiere götür.",
              "<b>Kapakta kabarma.</b> Köprünün arkasında hafif bir kabarma normaldir. Belirgin kabarma ve artan tel yüksekliği aşırı nemi ya da sap açısının bozulduğunu gösterebilir.",
              "<b>Eşik.</b> Çoğu akustikte eşik yuvasına sıkıca oturur, yapıştırılmaz. Yeni eşik yuvada sallanmamalı; gevşek eşik sesi zayıflatır.",
              "<b>Tel kalınlığı.</b> Martin, 6 telli gitarlarda medium (.013–.056) kalınlığından ağır tel kullanılmamasını önerir.",
            ]),
          )),
    "care" === st.ss &&
      (r +=
        t(
          "Nem",
          '<p class="fd">Akustik ve klasik gitarın en büyük düşmanı kuruluktur. Martin ve Taylor bağıl nemi <b>%45–55</b> aralığında tutmayı önerir; Martin sıcaklık için 22–25 °C (72–77 °F) verir. Bu aralık klasik gitarlar için de iyi bir hedeftir.</p>' +
            e([
              "<b>Kuruluk belirtileri:</b> perde uçları klavyeden taşıp ele batar, tel yüksekliği düşer ve vızıltı başlar, kapak köprü önünde çöker, en kötü durumda kapakta ya da klavye kenarında çatlak oluşur.",
              "<b>Fazla nem belirtileri:</b> tel yüksekliği artar, kapak köprü arkasında kabarır, ses donuklaşır.",
              "<b>Ölç:</b> küçük bir dijital higrometre gitarın kutusunda nemi gösterir.",
              "<b>Nemlendir:</b> kışın kalorifer ve klima havayı çok kurutur. Ses deliğine ya da kutuya konan gitar nemlendiricileri bu dönemde işe yarar.",
              "<b>Sakla:</b> çalmadığın zaman kutusunda tut. Kışın dış duvara asma; kalorifer, soba, güneş alan pencere ve araba bagajından uzak tut. Uzun süre çalmayacaksan telleri biraz gevşet.",
              "<b>Ani değişimden kaçın:</b> soğuk havadan içeri getirdiğin gitarı kutusu kapalıyken bir süre oda sıcaklığına alıştır.",
            ]),
        ) +
        '<div style="height:12px"></div>' +
        t(
          "Temizlik ve teller",
          e([
            "Gövdeyi ılık ve hafif nemli bir bezle sil, hemen kurula. Çözücü, alkol ve silikonlu ürün kullanma. Cila yalnızca parlak cilalı gitarlarda kullanılır; mat cilada kullanılmaz.",
            "Gül ağacı ve abanoz klavyeye tel değişiminde az miktarda klavye yağı sürebilirsin.",
            "Telleri tek tek değil takım olarak değiştir. Çaldıktan sonra telleri kuru bezle silmek ömürlerini uzatır.",
            i
              ? "Klasik gitara çelik tel takma; sap ve köprü bu gerilime göre yapılmamıştır."
              : "Klasik gitar telleri çelik telli akustiğe takılmaz; köprüsü ve eşiği farklıdır.",
          ]),
        ) +
        '<p class="fd" style="margin-top:8px">Nem ve sıcaklık aralığı Martin\'in bakım kılavuzu ve Taylor\'ın bakım rehberinden alınmıştır.</p>'),
    r
  );
}
function setupUI() {
  const t = G();
  (ssList().some((t) => t[0] === st.ss) || (st.ss = "order"),
    t.pos.forEach(([e]) => {
      (PUT[st.pu[e]] && t.put.includes(st.pu[e])) || (st.pu[e] = t.pu[e]);
    }),
    ("lp" === st.gt || t.acou) && (st.af = "12"));
  const e = RAD[st.rad],
    a = (t, e) =>
      `<section class="card" style="margin-top:0">${t ? `<h2 class="sub" style="margin:0 0 8px">${t}</h2>` : ""}${e}</section>`,
    n = (t) =>
      `<ol class="steps">${t.map((t) => `<li>${t}</li>`).join("")}</ol>`,
    i = (t, e) => `<div class="callout${e ? " warn" : ""}">${t}</div>`,
    r = (t) => `<p class="tools"><b>Gerekenler:</b> ${t}</p>`;
  if ("job" === st.ss)
    return (
      setTimeout(() => {
        (jcFillPhotos(), jcTick());
      }, 0),
      `<div class="jctop"><button class="ghost" data-ss="${st.jcGuide && "job" !== st.jcGuide ? st.jcGuide : "order"}">← Rehbere dön</button><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4h6v3H9zM7 5.5H5.5v15h13v-15H17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M8.5 12l2 2 4-4M8.5 17h7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>İş kartı</span></div>` +
        jcUI()
    );
  st.jcGuide = st.ss;
  let s = jcBanner();
  if (
    ((s += `<div class="row" style="margin-top:0"><span class="pick-label" style="margin:0">Gitar tipi:</span><div class="chips">${Object.entries(
      GT,
    )
      .map(
        ([t, e]) =>
          `<button data-gt="${t}" aria-pressed="${st.gt === t}">${e.n}</button>`,
      )
      .join("")}</div></div>`),
    (s += `<p class="fd" style="margin:-4px 0 10px">${t.d}</p>`),
    (s += `<div class="chips" style="margin-bottom:12px">${ssList()
      .filter((t) => "job" !== t[0])
      .map(
        ([t, e]) =>
          `<button data-ss="${t}" aria-pressed="${st.ss === t}">${e}</button>`,
      )
      .join("")}</div>`),
    t.acou && !["frets", "log"].includes(st.ss))
  )
    return ((s += acSetup(a, n, i, r)), s);
  ["relief", "action", "order"].includes(st.ss) &&
    (s += `<div class="row"><span class="pick-label" style="margin:0">Klavye radyusu:</span><div class="chips">${Object.entries(
      RAD,
    )
      .map(
        ([t, e]) =>
          `<button data-rad="${t}" aria-pressed="${st.rad === t}">${e.n}</button>`,
      )
      .join("")}</div></div>`);
  const l = {
    strat:
      "<b>Tremolo dengesi.</b> Köprünün duruşu tel yüksekliğini ve entonasyonu etkiler.",
    tele: "<b>Köprü kontrolü.</b> Sabit köprüde eşiklerin oturduğunu ve vidaların sağlam olduğunu kontrol et.",
    lp: "<b>Köprü ve stopbar.</b> Tune-o-matic köprünün ve stopbar'ın yüksekliği tel yüksekliğinin başlangıcıdır.",
    sstrat:
      "<b>Floyd Rose dengesi.</b> Köprü gövdeye paralel durmadan diğer ayarlar tutmaz.",
    other:
      "<b>Köprü dengesi</b> (tremolo varsa). Köprünün duruşu tel yüksekliğini ve entonasyonu etkiler.",
  }[st.gt];
  if (
    ("order" === st.ss &&
      (s += a(
        "Ayar sırası",
        `<p class="fd">Her adım bir sonrakini etkiler; bu yüzden sıra önemli. Tel kalınlığı değişirse ayarın tamamı baştan yapılır. Bir sorunu çözmeye çalışıyorsan önce <button class="link" data-ss="buzz">Vızıltı teşhisi</button> bölümüne bak.</p>${n(["<b>Yeni teller ve akort.</b> Ayar, çalacağın tel kalınlığı ve akortla yapılır. Yeni telleri esnet, akordu tekrar kontrol et.", l, "<b>Sap bükümü</b> (relief). Gergi çubuğu ile.", "<b>Tel yüksekliği</b> (action). Önce iki E teli, sonra orta teller radyusa göre.", "<b>Eşik (nut) kontrolü.</b> Genelde sadece ölçülür; düzeltme ayrı bir iştir.", "<b>Manyetik yükseklikleri.</b> Mıknatıs çekişi entonasyonu etkilediği için entonasyondan önce.", "<b>Entonasyon.</b> Her zaman en son.", "<b>Son kontrol.</b> Akort, tüm perdelerde çarpma testi; çıkış jakı somunu, askı düğmeleri ve burgu somunları sıkı mı?"])}\n    <p class="fd" style="margin-top:8px">${"lp" === st.gt ? "Tel yüksekliği ve manyetik hedefleri Gibson'ın yayımladığı değerlerdir. Gibson sap bükümü için net bir değer yayımlamadığından büküm hedefi genel öneridir." : "strat" === st.gt || "tele" === st.gt ? "Hedef değerler Fender'ın yayımladığı fabrika değerleridir; sap bükümü ve 17. perde tel yüksekliği seçili radyusa göre değişir." : "Hedef değerler genel önerilerdir. Üreticinin kendi değeri varsa onu esas al."} Çalış stiline göre biraz yukarı ya da aşağı ayarlanır; değerlendirme toleranslı yapılır. Radyusunu bilmiyorsan 9,5" ile başla ve radyus ölçerle doğrula.</p>`,
      )),
    "buzz" === st.ss &&
      (s += a(
        "Vızıltı teşhisi",
        '<p class="fd">Tel çarpması ya da vızıltı varsa önce nerede olduğunu bul: her teli sırayla 1. perdeden en üst perdeye kadar tek tek bas ve normal kuvvetle çal.</p>\n    <div class="tbl"><table class="btbl"><thead><tr><th>Vızıltı nerede?</th><th>Muhtemel sebep</th><th>Önce bak</th></tr></thead><tbody>\n    <tr><td>Sadece açık telde</td><td>Eşik yuvası derin</td><td><button class="link" data-ss="nut">Eşik</button></td></tr>\n    <tr><td>İlk perdelerde (1–5)</td><td>Sap bükümü çok az: sap düz ya da geriye bükük</td><td><button class="link" data-ss="relief">Sap bükümü</button></td></tr>\n    <tr><td>Orta perdelerde</td><td>Tel yüksekliği çok düşük ya da bir perde yüksek</td><td><button class="link" data-ss="action">Tel yüksekliği</button>, <button class="link" data-ss="frets">Perdeler</button></td></tr>\n    <tr><td>Üst perdelerde (12+)</td><td>Tel yüksekliği düşük ya da sapın gövde tarafında kalkma</td><td><button class="link" data-ss="action">Tel yüksekliği</button>, <button class="link" data-ss="frets">Perdeler</button></td></tr>\n    <tr><td>Tek perdede, tek ya da iki telde</td><td>O perde yüksek ya da gevşek</td><td><button class="link" data-ss="frets">Perdeler</button></td></tr>\n    <tr><td>Her yerde, hafifçe</td><td>Tel yüksekliği genel olarak düşük ya da sert çalış</td><td><button class="link" data-ss="action">Tel yüksekliği</button></td></tr>\n    </tbody></table></div>' +
          i(
            "<b>Önce amfide dinle.</b> Amfisiz duyulan hafif vızıltı amfiden duyulmuyorsa genelde sorun sayılmaz; birçok iyi ayarlı gitar amfisiz biraz vızıldar.",
          ) +
          '<p class="fd">Tel değil de gitarın bir parçası titreşiyorsa vızıltı açık telde de, basılı notada da aynı yerde sürer. Gevşek burgu somunu, jak somunu, tremolo yayı ya da pickguard vidası gibi parçaları elle tutup sesin kesilip kesilmediğine bak.</p>',
      )),
    "relief" === st.ss)
  ) {
    const t = "lp" === st.gt;
    s += a(
      "Sap bükümü (relief)",
      side("relief") +
        r("kapo, sentil (feeler gauge), gergi çubuğu anahtarı") +
        n([
          "Akortlu gitarda 1. perdeye kapo tak.",
          t
            ? "Kalın E telini son perdeye ya da sapın gövdeyle birleştiği perdeye bas."
            : "Kalın E telini son perdeye bas.",
          "8. perdede, perde telinin üstü ile telin altı arasındaki boşluğu sentille ölç.",
          "Ayarı küçük adımlarla yap: en fazla 1/8–1/4 tur, sonra akort et ve sapın oturması için bekle.",
        ]) +
        `<p class="fd"><b>Hedef:</b> ${mmf(e.rel)} mm ${conv(e.rel)}. ${t ? "Gibson bu değeri yayımlamadığından genel öneridir." : `Fender'ın ${e.n} radyus için değeri.`} Çubuğu sıkmak (ayar ucuna bakarken saat yönü) bükümü azaltır, gevşetmek artırır.</p>` +
        i(
          "<b>Gergi çubuğu güvenliği.</b> Çubuk zorlanıyorsa ya da sonuna kadar sıkılmışsa dur; zorlamak çubuğu ya da sapı kırabilir, bu durumda luthiere götür. Ayar ucu sapın dibindeyse telleri gevşetmeden çevirme. Sap her ayardan sonra yerine oturmak için birkaç saat, bazen bir gece ister; tekrar ölçmeden ikinci ayarı yapma.",
          !0,
        ) +
        inputRow("relief", "8. perdede boşluk", SUEVAL.relief),
    );
  }
  if ("action" === st.ss) {
    const t = "12" === st.af ? "12" : "17",
      e = "12" === t,
      l = actTarget(t);
    s += a(
      "Tel yüksekliği (action)",
      ("lp" === st.gt
        ? '<p class="fd" style="margin-top:0">Gibson tel yüksekliğini 12. perdede ölçer.</p>'
        : `<div class="row" style="margin-top:0"><span class="pick-label" style="margin:0">Ölçüm yeri:</span><div class="chips"><button data-af="17" aria-pressed="${!e}">17. perde (Fender)</button><button data-af="12" aria-pressed="${e}">12. perde</button></div></div>`) +
        side("action", +t) +
        r(
          "lp" === st.gt
            ? '1/64" çizgili tel yüksekliği cetveli, düz tornavida ya da elle çevrilen yükseklik ayakları'
            : '1/64" çizgili tel yüksekliği cetveli, eşik vidası için alyan anahtarı (çoğu metrik gitarda 1,5 mm, ABD yapımı Fender\'larda 0,050")',
        ) +
        n([
          "Sap bükümü ayarlandıktan sonra ölç.",
          `Tel boşta (basılı değil), ${t}. perdenin üstü ile telin altı arası; cetveli perdenin üstüne dik koy.`,
          "lp" === st.gt
            ? "Tune-o-matic köprüde yükseklik iki ayaktan ayarlanır: kalın taraf ayağı kalın E'yi, ince taraf ayağı ince E'yi belirler. Orta teller eşiklerin oyuk derinliğiyle radyusa uyar. Ayakları çevirmeden önce telleri biraz gevşet."
            : "Önce kalın ve ince E telini ayarla, sonra orta telleri radyus eğrisini takip edecek şekilde eşitle. Radyus ölçeri tellerin altına, eşiklerin önüne koy.",
          "lp" === st.gt
            ? "Köprüyü indirince tellerin köprünün arka kenarına değmediğini kontrol et; değiyorsa stopbar'ı biraz kaldır."
            : "sstrat" === st.gt
              ? "Floyd Rose'da yükseklik bütün köprüyü taşıyan iki ayaktan ayarlanır. Ayakları çevirmeden önce köprüyü tremolo koluyla hafifçe öne yatırarak bıçak kenarlarının yükünü al."
              : "Tremololu ya da iki vidalı eşiklerde her eşiğin iki vidasını eşit çevir ki eşik yan yatmasın.",
        ]) +
        `<p class="fd"><b>Hedef:</b> kalın E ${mmf(l.ab)} mm, ince E ${mmf(l.at)} mm; ${l.src}. Sert çalıyorsan ya da çok bend yapıyorsan biraz yüksek tut.</p>` +
        (e && "lp" !== st.gt
          ? '<p class="fd" style="margin-top:6px">Tel köprüye doğru yükseldiği için aynı gitar 12. perdede 17. perdeden daha düşük ölçülür; iki ölçüm yerinin değerleri birbirinin yerine kullanılmaz.</p>'
          : "") +
        i(
          'Normal bir cetvelin çizgileri 0,5 mm aralıklıdır; bu, hedeflerin toleransı kadar büyük bir fark. Daha hassas ölçüm için 1/64" çizgili tel yüksekliği cetveli ya da sentil kullan.',
        ) +
        (e
          ? inputRow("ab12", "Kalın E (12. perde)", SUEVAL.ab12) +
            inputRow("at12", "İnce E (12. perde)", SUEVAL.at12)
          : inputRow("ab", "Kalın E (17. perde)", SUEVAL.ab) +
            inputRow("at", "İnce E (17. perde)", SUEVAL.at)),
    );
  }
  if (
    ("nut" === st.ss &&
      (s += a(
        "Eşik (nut) yüksekliği",
        side("nut") +
          n([
            "Hızlı test: teli 3. perdeye bas, 1. perdede tel ile perde arasında kâğıt kalınlığında çok küçük bir boşluk olmalı.",
            "Sayısal ölçüm: tel boşta, 1. perde telinin üstü ile tel arası.",
            'Akort ederken "tık" diye ses geliyorsa ya da tel akortta takılıp birden atlıyorsa yuva teli sıkıştırıyordur. Yuvaya kurşun kalem ucu (grafit) sürmek çoğu zaman çözer.',
            "Yuvayı derinleştirmek geri dönüşü zor bir iştir: azar azar ve doğru kalınlıkta eşik eğesiyle yapılır; emin değilsen luthiere bırak.",
          ]) +
          '<p class="fd"><b>Yaklaşık hedef:</b> kalın E 0,45–0,65 mm, ince E 0,25–0,45 mm. Bu değerler üretici değeri değil, yaygın kullanılan aralıklardır.</p>' +
          inputRow("nb", "Kalın E (1. perde)", SUEVAL.nb) +
          inputRow("nt", "İnce E (1. perde)", SUEVAL.nt),
      )),
    "pu" === st.ss)
  ) {
    const e = t.pos.some(([t]) => PUT[st.pu[t]].sc);
    s += a(
      "Manyetik yüksekliği",
      side("pu") +
        r('cetvel ya da 1/64" tel yüksekliği cetveli, tornavida') +
        n([
          "Tel son perdeye basılıyken ölç: manyetik kutup (pole piece) üstü ile telin altı arası.",
          "Kalın tel tarafı ve ince tel tarafı ayrı ölçülür; manyetiğin iki yanındaki vidalarla ayarlanır.",
          "Sap manyetiği daha geniş titreşim gördüğü için genelde köprüden biraz daha uzak durur.",
          "Sayılar başlangıç noktasıdır; son karar kulakla verilir: pozisyonlar arası ses seviyesi dengeli olmalı.",
        ]) +
        `<p class="fd"><b>Başlangıç değerleri</b> ${"lp" === st.gt ? "Gibson'ın humbucker önerisinden (köprü 1,6 mm, sap 2,4 mm)" : "Fender'ın değerlerinden"} alınmıştır. Manyetik tipini seç; bilmiyorsan tek bobinler için "vintage" ile başla.</p>` +
        (e
          ? i(
              'Tek bobin manyetikler çok yakın olursa mıknatıs teli çeker: kalın tellerde üst perdelerde dalgalanan, akortsuz bir ses ("kurt sesi") duyulur. Böyle bir şey duyarsan kalın tel tarafını uzaklaştır.',
            )
          : "") +
        t.pos
          .map(
            ([e, a]) =>
              `<div class="puhead"><b>${a}</b><div class="seg">${t.put.map((t) => `<button data-put="${e}|${t}" aria-pressed="${st.pu[e] === t}">${PUT[t].n}</button>`).join("")}</div></div>` +
              inputRow(
                `pu_${e}_b`,
                `${a}, kalın tel tarafı (başlangıç ${puT(e, "b").toFixed(1).replace(".", ",")} mm)`,
                (t) => puEval(e, "b", t),
              ) +
              inputRow(
                `pu_${e}_t`,
                `${a}, ince tel tarafı (başlangıç ${puT(e, "t").toFixed(1).replace(".", ",")} mm)`,
                (t) => puEval(e, "t", t),
              ),
          )
          .join(""),
    );
  }
  if ("into" === st.ss) {
    const t = {
      strat:
        "Strat tipi köprüde her telin kendi eşiği vardır; eşiğin arkasındaki vidayla öne ya da arkaya kaydırılır.",
      tele: 'Vintage üç eşikli Tele köprüsünde iki tel bir eşiği paylaştığı için entonasyon her telde tam tutturulamaz; eğik ya da "dengeli" eşikler bu sorunu azaltır. Altı eşikli köprüde her tel ayrı ayarlanır.',
      lp: "Tune-o-matic'te her eşik köprünün önündeki ya da arkasındaki küçük vidayla kaydırılır (genelde düz tornavida). Eşik ters takılmışsa vida yönü değişebilir.",
      sstrat:
        "Floyd Rose'da eşik kaydırmak için önce teli gevşetir, eşiği tutan vidayı açar, eşiği kaydırır ve vidayı yeniden sıkarsın. Biraz sabır ister; entonasyon aracı işi kolaylaştırır.",
      other:
        "Eşiklerin her telde ayrı kaydırılıp kaydırılamadığına bak; üç eşikli ya da tek parça köprülerde entonasyon yaklaşık kalır.",
    }[st.gt];
    s += a(
      "Entonasyon",
      i(
        "<b>Ölçüm hassasiyeti önemli.</b> Entonasyon farkları birkaç cent kadar küçüktür ve sıradan akort cihazları bu farkı güvenilir göstermez. Bu ayar için <b>strobe tuner</b> gibi ±0,1 cent hassasiyetli cihazlar önerilir. Strobe tuner yoksa kablo ile bağlanan, <b>kromatik modda</b> çalışan bir tuner kullan; sadece altı teli gösteren gitar modu ve gövdeye takılan (clip-on) tunerler daha az kararlıdır. Mizrapp'in tuner'ı sessiz bir ortamda yaklaşık ±1–2 cent doğrulukla ölçer; bu, entonasyon ayarı için yeterlidir. Daha ince ayar istersen strobe tuner kullanabilirsin.",
        !0,
      ) +
        side("into") +
        n([
          "Yeni tellerle, akortlu ve tel yüksekliği ayarlı gitarda çalış.",
          "Teli açıkta (ya da 12. perde flajoletinde) tam akort et.",
          "12. perdeye hafifçe basarak çal ve tunerın gösterdiği sapmayı (cent) not et. Sert basmak notayı diyez yapar.",
          "Diyezse (+) eşiği sapın tersine, bemolse (−) sapa doğru kaydır. Kaydırmadan önce teli biraz gevşetmek eşik vidasını korur. Her ayardan sonra teli yeniden akort edip tekrar ölç.",
        ]) +
        `<p class="fd">${t}</p>` +
        `<div class="row" style="margin-top:6px"><span class="pick-label" style="margin:0">Tel boyu:</span><div class="chips">${[
          [628, '24,75"'],
          [635, '25"'],
          [648, '25,5"'],
        ]
          .map(
            ([t, e]) =>
              `<button data-scl="${t}" aria-pressed="${st.scl === t}">${e}</button>`,
          )
          .join("")}</div></div>` +
        intoMeter() +
        '<p class="fd">12. perdedeki sapmayı ölçüp kaydet ya da başka bir tunerla ölçtüysen cent olarak elle gir (diyez +, bemol −). Gereken eşik hareketi tel boyundan hesaplanır; yaklaşık bir yönlendirmedir.</p>' +
        STR.map((t, e) =>
          inputRow("in_" + e, `${6 - e}. tel (${t})`, intoEval, "cent"),
        ).join(""),
    );
  }
  if (
    ("bridge" === st.ss &&
      ("strat" === st.gt &&
        (s += a(
          "Strat tipi tremolo",
          r("yay tutucu (claw) vidaları için yıldız tornavida, cetvel") +
            n([
              "Önce tercihini belirle: <b>yüzen</b> (iki yöne de bükülür) ya da <b>gövdeye yaslı</b> (sadece aşağı).",
              'Vintage tipi altı vidalı köprüde yüzen ayar için köprü plakasının arka ucu gövdeden yaklaşık 3 mm (1/8") kalkık durur. İki noktalı modern köprülerde üreticinin önerdiği açıya bak.',
              "Arka boşluktaki yay tutucunun (claw) vidalarını sıkmak köprüyü gövdeye çeker, gevşetmek kaldırır. Her ayarda akort değişir; birkaç tur akort edip ölçmen gerekir.",
              "Altı vidalı köprüde vidaları köprü plakasına bastırmayacak kadar hafif gevşek bırak; köprü ön kenarı üzerinde rahat dönmeli.",
              "Gövdeye yaslı ayarda yaylar biraz fazladan gerilir; bend yaparken ya da tel koptuğunda akort bozulmaz.",
              "Tremolo kullanınca akort kayıyorsa eşik yuvalarına ve tel tutuculara (string tree) grafit sür; telleri burguya düzgün sar.",
              "Tremolo ayarı değişirse tel yüksekliğini ve entonasyonu tekrar kontrol et.",
            ]),
        )),
      "tele" === st.gt &&
        (s += a(
          "Tele tipi sabit köprü",
          n([
            "Sabit köprüde denge ayarı yoktur; tel yüksekliği ve entonasyon doğrudan eşiklerden yapılır.",
            "Vintage köprüde üç eşik vardır ve her eşik iki teli taşır. Yükseklik eşiğin iki yanındaki vidalarla ayarlanır; iki telin radyusa uyması için vidaları farklı yükseklikte bırakmak normaldir.",
            "Eşikler zamanla titreşip ses yapabilir; vidaların uçları köprüye oturmalı, eşik sallanmamalı.",
            "Teller gövdeden geçiyorsa (string-through) telin arkadan tam oturduğunu kontrol et.",
            "Köprü manyetiği köprü plakasına bağlıdır; manyetik yüksekliğini ayarlarken plakanın altındaki yayların sıkıştığından emin ol.",
          ]),
        )),
      "lp" === st.gt &&
        (s += a(
          "Tune-o-matic köprü ve stopbar",
          r("düz tornavida, gerekirse stopbar için alyan ya da lokma") +
            n([
              "Köprünün yüksekliği iki ayaktan ayarlanır; çoğu modelde ayaklar elle çevrilen tırtıllı başlıklardır. Çevirmeden önce telleri biraz gevşet.",
              "Köprü hafifçe öne yatmamalı; teller gevşekken köprünün dik durduğunu kontrol et.",
              "Entonasyon vidaları köprünün önünde ya da arkasındadır; eşik hareket yönü Entonasyon sekmesindeki kuralla aynıdır.",
              "Stopbar'ın yüksekliği tellerin köprüden geçerken yaptığı açıyı belirler. Teller köprünün arka kenarına değmemeli; değiyorsa stopbar'ı biraz kaldır.",
              'Stopbar çok yüksek kalırsa teller eşikten atlayabilir ya da açı azalır. Bir değer vermek yerine "arka kenara değmeyecek en alçak yükseklik" iyi bir başlangıçtır.',
            ]),
        )),
      "sstrat" === st.gt &&
        (s += a(
          "Floyd Rose tipi kilitli tremolo",
          r(
            "kilit ve eşik için alyan anahtarları (genelde 3 mm ve 2,5 mm), yay tutucu için tornavida",
          ) +
            i(
              "Floyd Rose'da sıra çok önemli: büyük akort ve ayarları <b>eşik kilitleri açıkken</b> burgularla yap, kilitledikten sonra sadece köprüdeki ince akort vidalarını kullan.",
              !0,
            ) +
            n([
              "Eşik kilitlerini aç, ince akort vidalarını ortaya getir, gitarı burgularla akort et.",
              "Köprünün gövdeye paralel durması gerekir. Öne yatıyorsa yay tutucu vidalarını sık, arkaya kalkıyorsa gevşet.",
              "Yay ayarı her değiştiğinde akort da değişir: akort et, köprüye bak, yayları ayarla, tekrar akort et. Birkaç tur sürer.",
              "Köprü paralel ve akort doğru olunca eşik kilitlerini sık; son küçük akortları ince akort vidalarıyla yap.",
              "Tel kalınlığı ya da akort düzeni değişirse denge tamamen bozulur; bu tarifi baştan uygula.",
              'Köprünün oturduğu bıçak kenarları ve ayaklar zamanla aşınır. Köprü dönerken "tık" sesi geliyorsa ya da akort geri dönmüyorsa aşınmaya bak.',
            ]),
        )),
      "other" === st.gt &&
        (s += a(
          "Köprünü tanı",
          '<p class="fd">Köprünün türüne göre ayar farklıdır. Seninkine benzeyeni seç:</p>' +
            n([
              '<b>Her telin ayrı eşiği ve tremolo kolu var:</b> Strat tipi tremolo. <button class="link" data-gt="strat">Strat tipini seç</button>',
              '<b>Tremolo kolu var, eşiğin üstünde tel kilitleri var:</b> Floyd Rose. <button class="link" data-gt="sstrat">Superstrat tipini seç</button>',
              '<b>İki ayak üstünde duran köprü ve arkasında ayrı bir kuyruk:</b> Tune-o-matic. <button class="link" data-gt="lp">Les Paul tipini seç</button>',
              '<b>Tek plaka, tremolo yok, üç ya da altı eşik:</b> sabit köprü. <button class="link" data-gt="tele">Tele tipini seç</button>',
              "<b>Altı eşikli sabit köprü (hardtail):</b> tel yüksekliği ve entonasyon her eşikten ayrı ayarlanır; denge ayarı yoktur.",
            ]),
        ))),
    "frets" === st.ss &&
      (s += a(
        "Perdeler",
        n([
          "<b>Sallanma testi.</b> Kredi kartı ya da kısa, düz bir cetveli üç perdenin üstüne koy ve uçlarına bastır. Sallanıyorsa ortadaki perde komşularından yüksektir. Sapın tamamında, her tel hizasında dene.",
          "<b>Aşınma.</b> En çok çalınan perdelerde tellerin altında küçük çukurlar oluşur. Çukurlar notayı hafif bozar ve vızıltı yapar.",
          "<b>Perde uçları.</b> Kuru havada klavye büzüşür ve perde uçları sapın kenarından taşıp ele batabilir.",
          "<b>Gevşek perde.</b> Bastırınca hareket eden ya da altında boşluk görünen perde vızıltı yapar.",
        ]) +
          i(
            "Yüksek, aşınmış ya da gevşek perdenin çözümü perde düzeltme, tesviye ya da perde değişimidir. Bunlar özel alet isteyen işlerdir; luthiere bırak.",
            !0,
          ) +
          `<p class="fd"><b>Perde parlatma:</b> Perde parlatma silgisi ya da çok ince (0000) çelik yün kullanılabilir. Çelik yün kullanacaksan ${G().acou ? "ses deliğini ve gövdeyi bantla kapat; çelik tozu içeri kaçmasın" : "manyetiklerin üstünü bantla kapat; manyetik çelik tozunu çeker"}.</p>`,
      )),
    "care" === st.ss &&
      (s +=
        a(
          "Aletler",
          n([
            "<b>Sentil (feeler gauge):</b> sap bükümü ölçümü için.",
            '<b>1/64" çizgili tel yüksekliği cetveli:</b> tel yüksekliği ve manyetik ölçümü için.',
            "<b>Radyus ölçerler:</b> klavye radyusunu bulmak ve orta telleri ayarlamak için.",
            "<b>Kapo</b>, <b>tel kesici</b>, <b>tel sarma aparatı</b>.",
            "<b>Alyan anahtarları ve tornavidalar:</b> ölçüler markaya göre değişir. Gergi çubuğu için Gibson'da genelde 5/16\" lokma, Fender'da modeline göre alyan ya da yıldız tornavida kullanılır; eşik vidaları çoğu metrik gitarda 1,5 mm, ABD yapımı Fender'larda 0,050\" alyandır.",
          ]) +
            '<p class="fd">Ölçüsünden emin olmadığın anahtarı zorlama; yanlış ölçü vida başını yalar.</p>',
        ) +
        a(
          "Teller",
          n([
            "Tel kalınlığını değiştirirsen sap bükümü, köprü dengesi, tel yüksekliği ve entonasyonun hepsi değişir; ayarı baştan yap.",
            "Yeni telleri taktıktan sonra her teli parmaklarınla nazikçe çekerek esnet, sonra akort et. Akort sabitlenene kadar birkaç kez tekrarla.",
            "Çaldıktan sonra telleri kuru bir bezle silmek ömürlerini uzatır.",
          ]) + '<div style="height:12px"></div>',
        ) +
        a(
          "Mevsim ve nem",
          '<p class="fd">Ahşap nemle hareket eder. Nemli havada sap bükümü artabilir, kuru havada azalır ve perde uçları taşabilir. Mevsim değişince sap bükümünü kontrol et; değerleri <button class="link" data-ss="log">Günlük</button>\'e kaydedersen gitarının nasıl davrandığını zamanla görürsün. Gitarı kaloriferin yanında ya da güneşte bırakma.</p>',
        ) +
        '<div style="height:12px"></div>' +
        a(
          "Klavye ve donanım",
          n([
            "<b>Gül ağacı ve abanoz klavye:</b> tel değişiminde temizleyip yılda bir iki kez az miktarda klavye yağı sürebilirsin.",
            "<b>Cilalı akçaağaç klavye:</b> yağ sürülmez; nemli bezle silinir, hemen kurulanır.",
            "<b>Donanım:</b> çıkış jakı somunu, askı düğmeleri ve burgu somunları zamanla gevşer; ara ara sık.",
            "<b>Cızırdayan potlar:</b> kontak temizleyici spreyle temizlenir.",
          ]),
        )),
    "log" === st.ss)
  ) {
    const t = loadLog(),
      e = (t) => (void 0 === t || "" === t ? "–" : String(t).replace(".", ",")),
      n = (t) =>
        void 0 !== t.ab && "" !== t.ab
          ? `${e(t.ab)}/${e(t.at)} (17.)`
          : void 0 !== t.ab12 && "" !== t.ab12
            ? `${e(t.ab12)}/${e(t.at12)} (12.)`
            : "–",
      i = (t) => {
        const e = Object.keys(t).filter(
          (e) => e.startsWith("pu_") && "" !== t[e],
        );
        return e.length ? e.length + " ölçüm" : "–";
      },
      r = (t) => {
        const e = [0, 1, 2, 3, 4, 5]
          .map((e) => t["in_" + e])
          .filter((t) => void 0 !== t && "" !== t)
          .map(Number);
        return e.length
          ? "en çok ±" + Math.max(...e.map(Math.abs)) + " c"
          : "–";
      };
    s += a(
      "Ayar günlüğü",
      `<p class="fd">Girdiğin ölçümler bu cihazda saklanır. "Kaydet" dediğinde o anki değerler tarihle günlüğe eklenir; mevsim değişince sapın nasıl hareket ettiğini buradan izleyebilirsin. Tel yüksekliğinde ölçüm perdesi parantez içinde yazar.</p>\n    <div class="row" style="margin-top:8px"><label class="pick-label" style="margin:0" for="su-note">Not:</label><input id="su-note" class="tin" placeholder="ör. 10-46 tel, kış ayarı"></div>\n    <div class="actions"><button class="play" id="logSave">Kaydet</button>${t.length ? '<button class="ghost" id="logClear">Günlüğü temizle</button>' : ""}</div>\n    ${
        t.length
          ? `<div class="tbl" style="margin-top:12px"><table><thead><tr><th>Tarih</th><th>Gitar</th><th>Büküm</th><th>Action</th><th>Eşik</th><th>Manyetik</th><th>Entonasyon</th><th>Not</th></tr></thead><tbody>${t
              .slice()
              .reverse()
              .map(
                (t) =>
                  `<tr><td>${t.d}</td><td>${t.gt && GT[t.gt] ? GT[t.gt].n : "–"}</td><td>${e(t.v.relief)}</td><td>${n(t.v)}</td><td>${e(t.v.nb)}/${e(t.v.nt)}</td><td>${i(t.v)}</td><td>${r(t.v)}</td><td>${(t.n || "").replace(/</g, "&lt;")}</td></tr>`,
              )
              .join("")}</tbody></table></div>`
          : '<p class="hint">Henüz kayıt yok.</p>'
      }`,
    );
  }
  return s;
}
const JC = { ph: {}, tick: 0 };
function jcLoad(t, e) {
  try {
    const a = JSON.parse(localStorage.getItem(t) || "null");
    return null === a ? e : a;
  } catch (t) {
    return e;
  }
}
function jcCards() {
  const t = jcLoad("jobCards", []);
  return Array.isArray(t) ? t : [];
}
function jcGuitars() {
  const t = jcLoad("guitars", []);
  return Array.isArray(t) ? t : [];
}
function jcSaveCards(t) {
  try {
    localStorage.setItem("jobCards", JSON.stringify(t.slice(-200)));
  } catch (t) {
    toast("Kaydedilemedi: cihazda yer kalmamış olabilir.");
  }
}
function jcSaveGuitars(t) {
  try {
    localStorage.setItem("guitars", JSON.stringify(t.slice(-60)));
  } catch (t) {}
}
function jcId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}
function jcCur() {
  return jcCards().find((t) => t.id === st.jcCard) || null;
}
function jcGuitar(t) {
  return jcGuitars().find((e) => e.id === t) || null;
}
function jcUpd(t) {
  const e = jcCards(),
    a = e.find((t) => t.id === st.jcCard);
  return a ? (t(a), (a.upd = Date.now()), jcSaveCards(e), a) : null;
}
function jcGUpd(t, e) {
  const a = jcGuitars(),
    n = a.find((e) => e.id === t);
  return n ? (e(n), jcSaveGuitars(a), n) : null;
}
function jcDate(t) {
  return new Date(t).toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
function jcDur(t) {
  t = Math.round(t || 0);
  const e = Math.floor(t / 3600),
    a = Math.floor((t % 3600) / 60),
    n = t % 60;
  return (
    (e ? e + ":" + String(a).padStart(2, "0") : String(a)) +
    ":" +
    String(n).padStart(2, "0")
  );
}
function jcTaskSec(t) {
  return (t.t || 0) + (t.run ? (Date.now() - t.run) / 1e3 : 0);
}
function jcWith(t, e) {
  const a = { gt: st.gt, rad: st.rad, pu: st.pu };
  ((st.gt = t && GT[t.gt] ? t.gt : "strat"),
    (st.rad = t && RAD[t.rad] ? t.rad : GT[st.gt].rad));
  const n = GT[st.gt];
  st.pu = { ...n.pu, ...((t && t.pu) || {}) };
  try {
    return e();
  } finally {
    ((st.gt = a.gt), (st.rad = a.rad), (st.pu = a.pu));
  }
}
function jcRows(t) {
  return jcWith(t, () => {
    const t = G(),
      e = !!t.acou,
      a = "lp" === st.gt || e ? "12" : t.af || "12",
      n = actTarget(a),
      i = [];
    return (
      i.push({
        k: "relief",
        n: "Sap bükümü (8. perde)",
        u: "mm",
        t: e ? relT() : RAD[st.rad].rel,
        ev: (t) => SUEVAL.relief(t),
      }),
      "17" === a
        ? (i.push({
            k: "ab",
            n: "Tel yüksekliği, kalın E (17. perde)",
            u: "mm",
            t: n.ab,
            ev: (t) => SUEVAL.ab(t),
          }),
          i.push({
            k: "at",
            n: "Tel yüksekliği, ince e (17. perde)",
            u: "mm",
            t: n.at,
            ev: (t) => SUEVAL.at(t),
          }))
        : (i.push({
            k: "ab12",
            n: "Tel yüksekliği, kalın E (12. perde)",
            u: "mm",
            t: n.ab,
            ev: (t) => SUEVAL.ab12(t),
          }),
          i.push({
            k: "at12",
            n: "Tel yüksekliği, ince e (12. perde)",
            u: "mm",
            t: n.at,
            ev: (t) => SUEVAL.at12(t),
          })),
      i.push({
        k: "nb",
        n: "Eşik: kalın E (1. perde üstü)",
        u: "mm",
        t: 0.55,
        ev: (t) => SUEVAL.nb(t),
      }),
      i.push({
        k: "nt",
        n: "Eşik: ince e (1. perde üstü)",
        u: "mm",
        t: 0.35,
        ev: (t) => SUEVAL.nt(t),
      }),
      e ||
        t.pos.forEach(([t, e]) => {
          ["b", "t"].forEach((a) =>
            i.push({
              k: `pu_${t}_${a}`,
              n: `Manyetik ${e.toLowerCase()}, ${"b" === a ? "kalın" : "ince"} taraf`,
              u: "mm",
              t: puT(t, a),
              ev: (e) => puEval(t, a, e),
            }),
          );
        }),
      STR.forEach((t, e) =>
        i.push({
          k: "in_" + e,
          n: `Entonasyon ${6 - e}. tel (${t})`,
          u: "cent",
          t: 0,
          ev: (t) => intoEval(t),
        }),
      ),
      i.push({
        k: "hum",
        n: "Ortam nemi",
        u: "%",
        t: 50,
        ev: (t) => {
          const e = judge(t, 40, 60);
          return [
            e,
            "low" === e
              ? "Kuru: perde uçları taşabilir, sap öne bükülür. Nemlendirici kullan."
              : "high" === e
                ? "Nemli: ahşap şişer, tel yüksekliği artabilir."
                : "ok" === e
                  ? "Nem uygun."
                  : "",
          ];
        },
      }),
      i
    );
  });
}
function jcJudge(t, e, a) {
  return "" === a || null == a || isNaN(+a) ? null : jcWith(t, () => e.ev(+a));
}
function jcDefTasks(t) {
  const e = GT[t] && GT[t].acou,
    a = [
      ["Telleri sök, gövde ve klavyeyi temizle", "care"],
      ["Perde cilası, klavye bakımı", "frets"],
      ["Yeni teller ve akort", "order"],
    ];
  return (
    ["strat", "sstrat"].includes(t) &&
      a.push(["Köprü (tremolo) dengesi", "bridge"]),
    a.push(
      ["Sap bükümü (gergi çubuğu)", "relief"],
      [e ? "Tel yüksekliği (köprü eşiği)" : "Tel yüksekliği", "action"],
      ["Eşik kontrolü", "nut"],
    ),
    e || a.push(["Manyetik yükseklikleri", "pu"]),
    a.push(
      ["Entonasyon", "into"],
      [
        e
          ? "Son kontrol: akort, köprü, nem"
          : "Son kontrol: akort, vida ve somunlar, elektronik",
        "order",
      ],
    ),
    a.map(([t, e]) => ({
      id: jcId(),
      n: t,
      ss: e,
      done: !1,
      t: 0,
      run: null,
      note: "",
    }))
  );
}
function jcNewCard(t) {
  const e = jcCards(),
    a = jcGuitar(t),
    n = {
      id: jcId(),
      gid: t,
      created: Date.now(),
      upd: Date.now(),
      status: "open",
      m: {},
      tasks: jcDefTasks(a ? a.gt : "strat"),
      notes: "",
      photos: [],
    };
  return (e.push(n), jcSaveCards(e), (st.jcCard = n.id), saveUI(), n);
}
function jcNewGuitar() {
  const t = jcGuitars(),
    e = {
      id: jcId(),
      name: "",
      owner: "",
      gt: st.gt || "strat",
      rad: GT[st.gt || "strat"].rad,
      strings: "",
      tuning: "E standart",
    };
  return (t.push(e), jcSaveGuitars(t), e);
}
function jcMigrate() {
  try {
    if (localStorage.getItem("jcMig")) return;
    const t = loadLog();
    if ((localStorage.setItem("jcMig", "1"), !t.length)) return;
    const e = jcGuitars();
    let a = e.find((t) => "Gitarım" === t.name);
    a ||
      ((a = {
        id: jcId(),
        name: "Gitarım",
        owner: "",
        gt: t[t.length - 1].gt || "strat",
        rad: GT[t[t.length - 1].gt || "strat"].rad,
        strings: "",
        tuning: "E standart",
      }),
      e.push(a),
      jcSaveGuitars(e));
    const n = jcCards();
    (t.forEach((e, i) => {
      const r = {};
      (Object.keys(e.v || {}).forEach((t) => {
        "" !== e.v[t] && void 0 !== e.v[t] && (r[t] = { o: String(e.v[t]) });
      }),
        n.push({
          id: jcId(),
          gid: a.id,
          created: Date.now() - 1e3 * (t.length - i),
          dateTxt: e.d,
          upd: Date.now(),
          status: "done",
          m: r,
          tasks: [],
          notes: (e.n || "") + " (eski günlükten aktarıldı)",
          photos: [],
        }));
    }),
      jcSaveCards(n));
  } catch (t) {}
}
function jdb() {
  return new Promise((t, e) => {
    if (JC.db) return t(JC.db);
    if (!window.indexedDB) return e(new Error("no idb"));
    const a = indexedDB.open("mizrapp", 1);
    ((a.onupgradeneeded = () => {
      const t = a.result;
      t.objectStoreNames.contains("photos") ||
        t.createObjectStore("photos", { keyPath: "id" });
    }),
      (a.onsuccess = () => {
        ((JC.db = a.result), t(JC.db));
      }),
      (a.onerror = () => e(a.error)));
  });
}
async function phPut(t) {
  const e = await jdb();
  return new Promise((a, n) => {
    const i = e.transaction("photos", "readwrite");
    (i.objectStore("photos").put(t),
      (i.oncomplete = () => a()),
      (i.onerror = () => n(i.error)));
  });
}
async function phGet(t) {
  if (JC.ph[t]) return JC.ph[t];
  const e = await jdb();
  return new Promise((a) => {
    const n = e.transaction("photos", "readonly").objectStore("photos").get(t);
    ((n.onsuccess = () => {
      const e = n.result && n.result.data;
      (e && (JC.ph[t] = e), a(e || null));
    }),
      (n.onerror = () => a(null)));
  });
}
async function phDel(t) {
  delete JC.ph[t];
  try {
    (await jdb())
      .transaction("photos", "readwrite")
      .objectStore("photos")
      .delete(t);
  } catch (t) {}
}
function phShrink(t) {
  return new Promise((e, a) => {
    const n = URL.createObjectURL(t),
      i = new Image();
    ((i.onload = () => {
      const t = Math.min(1, 1280 / Math.max(i.width, i.height)),
        a = document.createElement("canvas");
      ((a.width = Math.round(i.width * t)),
        (a.height = Math.round(i.height * t)),
        a.getContext("2d").drawImage(i, 0, 0, a.width, a.height),
        URL.revokeObjectURL(n),
        e(a.toDataURL("image/jpeg", 0.82)));
    }),
      (i.onerror = () => {
        (URL.revokeObjectURL(n), a(new Error("img")));
      }),
      (i.src = n));
  });
}
function jcAddPhotos(t) {
  const e = document.createElement("input");
  ((e.type = "file"),
    (e.accept = "image/*"),
    (e.multiple = !0),
    (e.onchange = async () => {
      const a = [...(e.files || [])].slice(0, 12);
      let n = 0;
      for (const e of a)
        try {
          const a = await phShrink(e),
            i = "p" + jcId();
          (await phPut({
            id: i,
            card: st.jcCard,
            kind: t,
            data: a,
            ts: Date.now(),
          }),
            (JC.ph[i] = a),
            jcUpd((e) => {
              ((e.photos = e.photos || []), e.photos.push({ id: i, kind: t }));
            }),
            n++);
        } catch (t) {}
      (toast(n ? n + " fotoğraf eklendi" : "Fotoğraf eklenemedi."), render());
    }),
    e.click());
}
function jcFillPhotos() {
  document.querySelectorAll("img[data-phid]").forEach(async (t) => {
    if (t.getAttribute("src")) return;
    const e = await phGet(t.dataset.phid);
    e
      ? (t.src = e)
      : t.closest(".jcph") && t.closest(".jcph").classList.add("miss");
  });
}
function jcTunerSave(t, e) {
  if (!st.jcCard) return;
  const a = jcCur();
  a &&
    "open" === a.status &&
    jcUpd((a) => {
      ((a.m["in_" + t] = a.m["in_" + t] || {}), (a.m["in_" + t].o = String(e)));
    });
}
function jcField(t, e, a, n) {
  return `<input class="jcin" data-jcm="${t}|${e}" type="number" inputmode="decimal" step="0.01" value="${a ?? ""}" aria-label="${"i" === e ? "Geliş" : "t" === e ? "Hedef" : "Çıkış"}"><small>${n}</small>`;
}
function jcPrev(t) {
  return (
    jcCards()
      .filter((e) => e.gid === t.gid && e.id !== t.id && e.created < t.created)
      .sort((t, e) => e.created - t.created)[0] || null
  );
}
function jcListUI() {
  jcMigrate();
  const t = jcCards(),
    e = jcGuitars();
  let a =
    '<section class="card" style="margin-top:0"><h2 class="sub" style="margin:0 0 6px">İş kartı</h2><p class="fd">Bir gitarın ayarını baştan sona tek sayfada yürüt: geliş ölçümleri, hedefler, sırayla yapılacak işler ve süreleri, fotoğraflar, çıkış ölçümleri ve sonunda bir rapor. Her şey bu cihazda saklanır.</p>';
  ((a +=
    '<div class="actions"><button class="play" data-jcnew="new">+ Yeni iş kartı</button></div>'),
    e.length &&
      (a += `<p class="pick-label" style="margin-top:12px">Kayıtlı gitar için yeni kart</p><div class="chips">${e.map((t) => `<button data-jcnew="${t.id}">${(t.name || "Adsız gitar").replace(/</g, "&lt;")}${t.owner ? ` · ${t.owner.replace(/</g, "&lt;")}` : ""}</button>`).join("")}</div>`),
    (a += "</section>"));
  const n = t.filter((t) => "open" === t.status).sort((t, e) => e.upd - t.upd);
  return (
    n.length &&
      (a += `<section class="card"><h2 class="sub" style="margin:0 0 8px">Süren işler</h2>${n.map((t) => jcLine(t)).join("")}</section>`),
    e.length &&
      ((a +=
        '<section class="card"><h2 class="sub" style="margin:0 0 8px">Gitarlar ve geçmiş</h2>'),
      e.forEach((e) => {
        const n = t
          .filter((t) => t.gid === e.id && "done" === t.status)
          .sort((t, e) => e.created - t.created);
        a += `<div class="jcg"><div class="jcgh"><b>${(e.name || "Adsız gitar").replace(/</g, "&lt;")}</b>${e.owner ? ` <span class="who">· ${e.owner.replace(/</g, "&lt;")}</span>` : ""} <span class="who">· ${GT[e.gt] ? GT[e.gt].n : ""}</span></div>${n.length ? n.map((t) => jcLine(t)).join("") : '<p class="who" style="margin:4px 0 0">Tamamlanmış kart yok.</p>'}</div>`;
      }),
      (a += "</section>")),
    a
  );
}
function jcLine(t) {
  const e = jcGuitar(t.gid),
    a = (t.tasks || []).filter((t) => t.done).length,
    n = (t.tasks || []).length,
    i = (t.tasks || []).reduce((t, e) => t + jcTaskSec(e), 0);
  return `<button class="jcline" data-jcopen="${t.id}"><span><b>${e ? (e.name || "Adsız gitar").replace(/</g, "&lt;") : "Gitar"}</b><small>${t.dateTxt || jcDate(t.created)}${n ? ` · ${a}/${n} iş` : ""}${i >= 1 ? ` · ${jcDur(i)}` : ""}</small></span><i class="${"done" === t.status ? "ok" : "mid"}">${"done" === t.status ? "Tamamlandı" : "Sürüyor"}</i></button>`;
}
function jcUI() {
  const t = jcCur();
  if (!t) return ((st.jcCard = null), jcListUI());
  const e = jcGuitar(t.gid) || {},
    a = jcRows(e),
    n = jcPrev(t),
    i = "done" === t.status,
    r = (t) =>
      String(t || "")
        .replace(/&/g, "&amp;")
        .replace(/"/g, "&quot;")
        .replace(/</g, "&lt;");
  let s = `<div class="actions" style="margin-top:0"><button class="ghost" data-jcback="1">← Bütün kartlar</button><button class="ghost" data-jcrep="1">Rapor</button>${i ? '<button class="ghost" data-jcreopen="1">Kartı yeniden aç</button>' : ""}</div>`;
  ((s += `<section class="card jcsec"><h2 class="sub"><span class="jcn">1</span>Gitar</h2><div class="jcgrid">\n   <label><span>Adı</span><input class="tin" data-jcg="name" value="${r(e.name)}" placeholder="ör. Cort G250SE"${i ? " disabled" : ""}></label>\n   <label><span>Sahibi</span><input class="tin" data-jcg="owner" value="${r(e.owner)}" placeholder="kendim"${i ? " disabled" : ""}></label>\n   <label><span>Tip</span><select data-jcg="gt"${i ? " disabled" : ""}>${Object.entries(
    GT,
  )
    .map(
      ([t, a]) =>
        `<option value="${t}"${e.gt === t ? " selected" : ""}>${a.n}</option>`,
    )
    .join("")}</select></label>\n   ${
    GT[e.gt] && GT[e.gt].acou
      ? ""
      : `<label><span>Klavye radyusu</span><select data-jcg="rad"${i ? " disabled" : ""}>${Object.entries(
          RAD,
        )
          .map(
            ([t, a]) =>
              `<option value="${t}"${e.rad === t ? " selected" : ""}>${a.n}</option>`,
          )
          .join("")}</select></label>`
  }\n   <label><span>Teller</span><input class="tin" data-jcg="strings" value="${r(e.strings)}" placeholder="ör. 10-46 nikel"${i ? " disabled" : ""}></label>\n   <label><span>Akort</span><input class="tin" data-jcg="tuning" value="${r(e.tuning)}"${i ? " disabled" : ""}></label></div>\n   <p class="who" style="margin:8px 0 0">Kart: ${t.dateTxt || jcDate(t.created)}${n ? ` · önceki kart: ${n.dateTxt || jcDate(n.created)}` : ""}</p></section>`),
    (s += `<section class="card jcsec"><h2 class="sub"><span class="jcn">2</span>Ölçümler</h2><p class="fd">Gelişte ölç, işten sonra tekrar ölç. Hedef, gitar tipine göre doldurulur; istersen değiştir. Çıkış değeri hedefe yakınsa yeşil görünür.${n ? " Gri yazılar önceki kartın çıkış değerleridir." : ""}</p>`));
  let l = "";
  (a.forEach((a) => {
    const i =
      "relief" === (r = a.k) || r.startsWith("a")
        ? "Sap ve tel yüksekliği"
        : "nb" === r || "nt" === r
          ? "Eşik"
          : r.startsWith("pu_")
            ? "Manyetikler"
            : r.startsWith("in_")
              ? "Entonasyon"
              : "Ortam";
    var r;
    i !== l &&
      (l && (s += "</div>"),
      (s += `<h3 class="jcmh">${i}</h3><div class="jcmg">`),
      (l = i));
    const o = t.m[a.k] || {},
      d = void 0 !== o.t && "" !== o.t ? o.t : Math.round(100 * a.t) / 100,
      c = jcJudge(e, a, o.o),
      u = n && n.m[a.k] && n.m[a.k].o,
      m =
        "Entonasyon" === i
          ? a.n.replace("Entonasyon ", "")
          : "Eşik" === i
            ? a.n.replace("Eşik: ", "")
            : "Manyetikler" === i
              ? a.n.replace("Manyetik ", "")
              : a.n;
    s += `<div class="jcm" data-jcrow="${a.k}"><div class="jcl">${m}${null != u && "" !== u ? `<small>önceki: ${String(u).replace(".", ",")} ${a.u}</small>` : ""}</div><div class="jc3"><label class="jcc"><i>Geliş</i>${jcField(a.k, "i", o.i, a.u)}</label><label class="jcc"><i>Hedef</i>${jcField(a.k, "t", d, a.u)}</label><label class="jcc jco ${(c && c[0]) || ""}"><i>Çıkış</i>${jcField(a.k, "o", o.o, a.u)}</label></div><div class="jce" id="jce-${a.k}">${c && c[0] && "ok" !== c[0] ? c[1] : ""}</div></div>`;
  }),
    l && (s += "</div>"),
    (s += `<div class="actions"><button class="ghost" data-jcimp="1"${i ? " disabled" : ""}>Ayar sayfasındaki son ölçümleri Çıkış'a al</button><button class="ghost" data-jctuner="1"${i ? " disabled" : ""}>Entonasyonu ölç</button></div>`),
    (s +=
      '<p class="who" style="margin:6px 0 0">Tuner\'ın "Entonasyon ölçümü" modunda "Entonasyona kaydet" dediğin değer, açık kartın Çıkış sütununa da yazılır.</p></section>'));
  const o = (t.tasks || []).reduce((t, e) => t + jcTaskSec(e), 0);
  return (
    (s += `<section class="card jcsec"><h2 class="sub"><span class="jcn">3</span>İşler <small class="who" id="jcTot">toplam ${jcDur(o)}</small></h2><p class="fd">Sıra ayar sırasıdır. Her işin süresini Başlat ile tutabilirsin; bir işi başlatınca öteki durur.</p>`),
    (s += '<div class="jctasks">'),
    (t.tasks || []).forEach((t, e) => {
      s += `<div class="jctask${t.done ? " done" : ""}${t.run ? " run" : ""}"><button class="jcchk" data-jcdone="${t.id}" aria-pressed="${!!t.done}" aria-label="Yapıldı"${i ? " disabled" : ""}>${t.done ? "✓" : ""}</button><div class="jctn"><b>${e + 1}. ${r(t.n)}</b>${t.ss ? ` <button class="link" data-jchow="${t.ss}">nasıl?</button>` : ""}<input class="tin jcnote" data-jctnote="${t.id}" value="${r(t.note)}" placeholder="not"${i ? " disabled" : ""}></div><div class="jctm"><span data-jctime="${t.id}">${jcDur(jcTaskSec(t))}</span><button class="${t.run ? "play" : "ghost"} sm" data-jcrun="${t.id}"${i ? " disabled" : ""}>${t.run ? "Durdur" : "Başlat"}</button>${t.custom && !i ? `<button class="ghost sm" data-jcdel="${t.id}" aria-label="Sil">×</button>` : ""}</div></div>`;
    }),
    (s += "</div>"),
    i ||
      (s +=
        '<div class="row" style="margin-top:10px;gap:8px"><input class="tin" id="jcNewTask" placeholder="Başka bir iş ekle (ör. köprü yapıştırma)" style="flex:1;min-width:0"><button class="ghost" data-jcadd="1">Ekle</button></div>'),
    (s += "</section>"),
    (s +=
      '<div class="jc2"><section class="card jcsec"><h2 class="sub"><span class="jcn">4</span>Fotoğraflar</h2><p class="fd">Telefonla çekip ekle. Fotoğraflar küçültülüp yalnızca bu cihazda saklanır; menüdeki yedeğe dahil değildir.</p>'),
    [
      ["once", "Önce"],
      ["surec", "İş sırasında"],
      ["sonra", "Sonra"],
    ].forEach(([e, a]) => {
      const n = (t.photos || []).filter((t) => t.kind === e);
      s += `<div class="jcphg"><div class="jcphh"><b>${a}</b>${i ? "" : `<button class="ghost sm" data-jcph="${e}">+ Fotoğraf</button>`}</div><div class="jcphs">${n.length ? n.map((t) => `<div class="jcph"><img data-phid="${t.id}" alt="${a}" data-jcview="${t.id}">${i ? "" : `<button data-jcphdel="${t.id}" aria-label="Fotoğrafı sil">×</button>`}</div>`).join("") : '<span class="who">Yok</span>'}</div></div>`;
    }),
    (s += "</section>"),
    (s += `<section class="card jcsec"><h2 class="sub"><span class="jcn">5</span>Notlar ve teslim</h2><textarea class="jcta" data-jcnotes="1" rows="4" placeholder="Bulduğun sorunlar, öneriler, bir sonraki ayar için notlar"${i ? " disabled" : ""}>${r(t.notes)}</textarea>`),
    (s += `<div class="actions">${i ? '<span class="ok"><b>Kart tamamlandı.</b></span>' : '<button class="play" data-jcfin="1">Kartı tamamla</button>'}<button class="ghost" data-jcrep="1">Rapor</button><button class="ghost" data-jcdelc="1">Kartı sil</button></div></section></div>`),
    s
  );
}
function jcReport() {
  const t = jcCur();
  if (!t) return;
  const e = jcGuitar(t.gid) || {},
    a = jcRows(e),
    n = (t) =>
      String(t || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;"),
    i = (t) => (void 0 === t || "" === t ? "–" : String(t).replace(".", ",")),
    r = a.filter((e) => {
      const a = t.m[e.k];
      return (
        a && ((void 0 !== a.i && "" !== a.i) || (void 0 !== a.o && "" !== a.o))
      );
    }),
    s = (t.tasks || []).reduce((t, e) => t + jcTaskSec(e), 0);
  let l = `<div class="jcrep"><div class="jcrh"><div><div class="jcbrand">mizrapp · ayar raporu</div><h1>${n(e.name || "Gitar")}</h1><p>${e.owner ? n(e.owner) + " · " : ""}${GT[e.gt] ? GT[e.gt].n : ""}${e.strings ? " · " + n(e.strings) : ""}${e.tuning ? " · " + n(e.tuning) : ""}</p></div><div class="jcrd">${t.dateTxt || jcDate(t.created)}<br>${"done" === t.status ? "Tamamlandı" : "Sürüyor"}</div></div>`;
  r.length &&
    (l += `<h2>Ölçümler</h2><table><thead><tr><th>Ölçüm</th><th>Geliş</th><th>Hedef</th><th>Çıkış</th></tr></thead><tbody>${r
      .map((a) => {
        const n = t.m[a.k] || {},
          r = void 0 !== n.t && "" !== n.t ? n.t : Math.round(100 * a.t) / 100,
          s = jcJudge(e, a, n.o);
        return `<tr><td>${a.n}</td><td>${i(n.i)}</td><td>${i(r)}</td><td class="${s ? s[0] : ""}">${i(n.o)}</td></tr>`;
      })
      .join(
        "",
      )}</tbody></table><p class="u">Birimler: tel yüksekliği, büküm, eşik ve manyetik mm; entonasyon cent; nem %.</p>`);
  const o = (t.tasks || []).filter((t) => t.done || jcTaskSec(t) >= 1);
  (o.length &&
    (l += `<h2>Yapılan işler</h2><table><tbody>${o.map((t) => `<tr><td>${t.done ? "✓" : "…"} ${n(t.n)}${t.note ? `<br><small>${n(t.note)}</small>` : ""}</td><td class="r">${jcTaskSec(t) >= 1 ? jcDur(jcTaskSec(t)) : ""}</td></tr>`).join("")}<tr><td><b>Toplam süre</b></td><td class="r"><b>${jcDur(s)}</b></td></tr></tbody></table>`),
    t.notes &&
      (l += `<h2>Notlar</h2><p>${n(t.notes).replace(/\n/g, "<br>")}</p>`));
  const d = (t.photos || []).filter(
    (t) => "once" === t.kind || "sonra" === t.kind,
  );
  (d.length &&
    (l += `<h2>Fotoğraflar</h2><div class="jcrph">${d.map((t) => `<figure><img data-phid="${t.id}" alt=""><figcaption>${"once" === t.kind ? "Önce" : "Sonra"}</figcaption></figure>`).join("")}</div>`),
    (l += '<p class="u" style="margin-top:14px">mizrapp.com</p></div>'));
  const c = document.createElement("div");
  ((c.className = "jcrbg"),
    (c.id = "jcRep"),
    (c.innerHTML = `<div class="jcrbar"><button class="play" data-jcprint="1">Yazdır / PDF olarak kaydet</button><button class="ghost" data-jcrclose="1">Kapat</button></div>${l}`),
    document.body.appendChild(c),
    document.body.classList.add("jcrep-on"),
    jcFillPhotos(),
    c.addEventListener("click", (t) => {
      const e = t.target.closest("button");
      e &&
        (e.dataset.jcprint && window.print(),
        e.dataset.jcrclose &&
          (c.remove(), document.body.classList.remove("jcrep-on")));
    }));
}
function jcView(t) {
  phGet(t).then((t) => {
    if (!t) return;
    const e = document.createElement("div");
    ((e.className = "jcrbg jcimg"),
      (e.innerHTML = `<img src="${t}" alt=""><button class="ghost" style="position:fixed;top:14px;right:14px">Kapat</button>`),
      e.addEventListener("click", () => e.remove()),
      document.body.appendChild(e));
  });
}
function jcTick() {
  (clearInterval(JC.tick),
    (JC.tick = setInterval(() => {
      if ("setup" !== st.tab || "job" !== st.ss)
        return void clearInterval(JC.tick);
      const t = jcCur();
      if (!t) return;
      let e = !1;
      if (
        ((t.tasks || []).forEach((t) => {
          if (t.run) {
            e = !0;
            const a = document.querySelector(`[data-jctime="${t.id}"]`);
            a && (a.textContent = jcDur(jcTaskSec(t)));
          }
        }),
        e)
      ) {
        const e = document.getElementById("jcTot");
        e &&
          (e.textContent =
            "toplam " + jcDur(t.tasks.reduce((t, e) => t + jcTaskSec(e), 0)));
      }
    }, 1e3)));
}
function jcStopAll(t) {
  (t.tasks || []).forEach((t) => {
    t.run && ((t.t = (t.t || 0) + (Date.now() - t.run) / 1e3), (t.run = null));
  });
}
function jcClick(t, e) {
  if (e.jcnew) {
    let t = e.jcnew;
    return (
      "new" === t && (t = jcNewGuitar().id),
      jcNewCard(t),
      window.scrollTo({ top: 0 }),
      !0
    );
  }
  if (e.jcopen)
    return ((st.jcCard = e.jcopen), saveUI(), window.scrollTo({ top: 0 }), !0);
  if (e.jcback) return ((st.jcCard = null), saveUI(), !0);
  if (e.jcrep) return (jcReport(), "stop");
  if (e.jcview) return (jcView(e.jcview), "stop");
  if (e.jchow)
    return (
      (st.jcBackTo = st.jcCard),
      (st.ss = e.jchow),
      saveUI(),
      window.scrollTo({ top: 0 }),
      !0
    );
  if (e.jctuner)
    return (
      (st.ss = "into"),
      saveUI(),
      render(),
      window.scrollTo({ top: 0 }),
      "stop"
    );
  if (e.jcimp) {
    const t = st.su || {};
    let e = 0;
    return (
      jcUpd((a) => {
        Object.keys(t).forEach((n) => {
          "" !== t[n] &&
            void 0 !== t[n] &&
            null !== t[n] &&
            ((a.m[n] = a.m[n] || {}), (a.m[n].o = String(t[n])), e++);
        });
      }),
      toast(
        e
          ? e + " ölçüm Çıkış sütununa alındı"
          : "Ayar sayfasında kayıtlı ölçüm yok.",
      ),
      !0
    );
  }
  if (e.jcdone)
    return (
      jcUpd((t) => {
        const a = t.tasks.find((t) => t.id === e.jcdone);
        a &&
          ((a.done = !a.done),
          a.done &&
            a.run &&
            ((a.t = (a.t || 0) + (Date.now() - a.run) / 1e3), (a.run = null)));
      }),
      !0
    );
  if (e.jcrun)
    return (
      jcUpd((t) => {
        const a = t.tasks.find((t) => t.id === e.jcrun);
        a &&
          (a.run
            ? ((a.t = (a.t || 0) + (Date.now() - a.run) / 1e3), (a.run = null))
            : (jcStopAll(t), (a.run = Date.now())));
      }),
      !0
    );
  if (e.jcdel)
    return (
      jcUpd((t) => {
        t.tasks = t.tasks.filter((t) => t.id !== e.jcdel);
      }),
      !0
    );
  if (e.jcadd) {
    const t = document.getElementById("jcNewTask"),
      e = ((t && t.value) || "").trim();
    return e
      ? (jcUpd((t) => {
          t.tasks.push({
            id: jcId(),
            n: e.slice(0, 80),
            ss: "",
            done: !1,
            t: 0,
            run: null,
            note: "",
            custom: !0,
          });
        }),
        !0)
      : "stop";
  }
  if (e.jcph) return (jcAddPhotos(e.jcph), "stop");
  if (e.jcphdel)
    return window.confirm("Bu fotoğraf silinsin mi?")
      ? (phDel(e.jcphdel),
        jcUpd((t) => {
          t.photos = (t.photos || []).filter((t) => t.id !== e.jcphdel);
        }),
        !0)
      : "stop";
  if (e.jcfin)
    return (
      jcUpd((t) => {
        (jcStopAll(t), (t.status = "done"));
      }),
      toast("Kart tamamlandı"),
      !0
    );
  if (e.jcreopen)
    return (
      jcUpd((t) => {
        t.status = "open";
      }),
      !0
    );
  if (e.jcdelc) {
    if (!window.confirm("Bu iş kartı ve fotoğrafları silinsin mi?"))
      return "stop";
    const t = jcCur();
    return (
      t && (t.photos || []).forEach((t) => phDel(t.id)),
      jcSaveCards(jcCards().filter((t) => t.id !== st.jcCard)),
      (st.jcCard = null),
      saveUI(),
      !0
    );
  }
  return !1;
}
function jcInput(t) {
  const e = t.dataset || {};
  if (e.jcm) {
    const [a, n] = e.jcm.split("|"),
      i = t.value,
      r = jcUpd((t) => {
        ((t.m[a] = t.m[a] || {}), (t.m[a][n] = i));
      });
    if (r && "o" === n) {
      const e = jcGuitar(r.gid) || {},
        n = jcRows(e).find((t) => t.k === a),
        s = n ? jcJudge(e, n, i) : null,
        l = t.closest(".jco");
      l &&
        (l.classList.remove("ok", "high", "low"),
        s && s[0] && l.classList.add(s[0]));
      const o = document.getElementById("jce-" + a);
      o && (o.textContent = s && s[0] && "ok" !== s[0] ? s[1] : "");
    }
    return !0;
  }
  if (e.jcg) {
    const a = jcCur();
    if (!a) return !0;
    const n = t.value;
    return (
      jcGUpd(a.gid, (t) => {
        ((t[e.jcg] = n), "gt" === e.jcg && (t.rad = GT[n].rad));
      }),
      ("gt" !== e.jcg && "rad" !== e.jcg) ||
        ("gt" === e.jcg &&
          jcUpd((t) => {
            0 === t.tasks.filter((t) => t.custom || t.done || t.t > 0).length &&
              (t.tasks = jcDefTasks(n));
          }),
        render()),
      !0
    );
  }
  return e.jctnote
    ? (jcUpd((a) => {
        const n = a.tasks.find((t) => t.id === e.jctnote);
        n && (n.note = t.value.slice(0, 200));
      }),
      !0)
    : !!e.jcnotes &&
        (jcUpd((e) => {
          e.notes = t.value.slice(0, 4e3);
        }),
        !0);
}
function jcBanner() {
  const t = jcCards(),
    e = st.jcBackTo && t.find((t) => t.id === st.jcBackTo),
    a =
      e ||
      t.filter((t) => "open" === t.status).sort((t, e) => e.upd - t.upd)[0];
  let n =
      "Ayarı baştan sona tek sayfada yürüt: ölçümler, sıralı işler, süreler, fotoğraflar ve rapor.",
    i = '<button class="play" data-jcgo="new">+ Yeni iş kartı</button>';
  if (a) {
    const t = jcGuitar(a.gid),
      r = t && t.name ? t.name.replace(/</g, "&lt;") : "Adsız gitar",
      s = (a.tasks || []).filter((t) => t.done).length,
      l = (a.tasks || []).length;
    ((n = `Süren kart: <b>${r}</b>${l ? ` · ${s}/${l} iş bitti` : ""}`),
      (i = `<button class="play" data-jcgo="${a.id}">${e ? "← İş kartına dön" : "Devam et"}</button>`));
  }
  return `<div class="jcban"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4h6v3H9zM7 5.5H5.5v15h13v-15H17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M8.5 12l2 2 4-4M8.5 17h7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg><div class="jcbt"><b>İş kartı</b><span>${n}</span></div><div class="jcbb">${i}${t.length ? '<button class="ghost" data-jcgo="list">Bütün kartlar</button>' : ""}</div></div>`;
}
const tu = {
  done: new Set(),
  si: -1,
  on: !1,
  stream: null,
  an: null,
  buf: null,
  hist: [],
  last: 0,
  err: "",
  cur: null,
  raf: 0,
};
function yin(t, e) {
  const a = Math.floor(t.length / 2),
    n = Math.min(a - 1, Math.floor(e / 65)),
    i = Math.floor(e / 1100),
    r = new Float32Array(n + 2);
  for (let e = 1; e <= n + 1; e++) {
    let n = 0;
    for (let i = 0; i < a; i++) {
      const a = t[i] - t[i + e];
      n += a * a;
    }
    r[e] = n;
  }
  let s = 0;
  r[0] = 1;
  for (let t = 1; t <= n + 1; t++)
    ((s += r[t]), (r[t] = s ? (r[t] * t) / s : 1));
  let l = -1;
  for (let t = i; t <= n; t++)
    if (r[t] < 0.15) {
      for (; t + 1 <= n && r[t + 1] < r[t];) t++;
      l = t;
      break;
    }
  if (l < 2) {
    let t = 1;
    for (let e = i; e <= n; e++) r[e] < t && (t = r[e]);
    if (t < 0.3)
      for (let e = i + 1; e < n; e++)
        if (r[e] <= t + 0.06 && r[e] <= r[e - 1] && r[e] <= r[e + 1]) {
          l = e;
          break;
        }
  }
  if (l < 2 || l >= n) return -1;
  const o = r[l - 1],
    d = r[l],
    c = r[l + 1],
    u = 2 * (2 * d - c - o);
  return e / (u ? l + (c - o) / u : l);
}
const SPR = { N: 16384, re: null, im: null, win: null, rev: null };
function sprInit(t) {
  ((SPR.re = new Float32Array(SPR.N)),
    (SPR.im = new Float32Array(SPR.N)),
    (SPR.win = new Float32Array(t)));
  for (let e = 0; e < t; e++)
    SPR.win[e] = 0.5 - 0.5 * Math.cos((2 * Math.PI * e) / (t - 1));
  const e = SPR.N,
    a = Math.log2(e);
  SPR.rev = new Uint32Array(e);
  for (let t = 0; t < e; t++) {
    let e = 0,
      n = t;
    for (let t = 0; t < a; t++) ((e = (e << 1) | (1 & n)), (n >>= 1));
    SPR.rev[t] = e;
  }
}
function fftIn(t, e) {
  const a = t.length,
    n = SPR.rev;
  for (let i = 0; i < a; i++) {
    const a = n[i];
    if (a > i) {
      let n = t[i];
      ((t[i] = t[a]), (t[a] = n), (n = e[i]), (e[i] = e[a]), (e[a] = n));
    }
  }
  for (let n = 2; n <= a; n <<= 1) {
    const i = n >> 1,
      r = (-2 * Math.PI) / n,
      s = Math.cos(r),
      l = Math.sin(r);
    for (let r = 0; r < a; r += n) {
      let a = 1,
        n = 0;
      for (let o = 0; o < i; o++) {
        const d = r + o,
          c = d + i,
          u = t[c] * a - e[c] * n,
          m = t[c] * n + e[c] * a;
        ((t[c] = t[d] - u), (e[c] = e[d] - m), (t[d] += u), (e[d] += m));
        const p = a * s - n * l;
        ((n = a * l + n * s), (a = p));
      }
    }
  }
}
function refinePitch(t, e, a) {
  const n = t.length;
  (SPR.win && SPR.win.length === n) || sprInit(n);
  const i = SPR.re,
    r = SPR.im;
  (i.fill(0), r.fill(0));
  let s = 0;
  for (let e = 0; e < n; e++) s += t[e];
  s /= n;
  for (let e = 0; e < n; e++) i[e] = (t[e] - s) * SPR.win[e];
  fftIn(i, r);
  const l = SPR.N,
    o = e / l,
    d = (t) => Math.log(i[t] * i[t] + r[t] * r[t] + 1e-20);
  let c = 0,
    u = 0;
  for (let t = 1; t <= 4; t++) {
    const e = t * a;
    if (e > 950) break;
    const n = Math.max(2, Math.floor((0.97 * e) / o)),
      i = Math.min(l / 2 - 2, Math.ceil((1.03 * e) / o));
    let r = n,
      s = -1e9;
    for (let t = n; t <= i; t++) {
      const e = d(t);
      e > s && ((s = e), (r = t));
    }
    if (r === n || r === i) continue;
    const m = d(r - 1),
      p = s,
      k = d(r + 1),
      f = m - 2 * p + k;
    if (f >= 0) continue;
    const b = (r + (0.5 * (m - k)) / f) * o,
      A = Math.exp(p) / t;
    ((c += A), (u += (A * b) / t));
  }
  if (!c) return a;
  const m = u / c;
  return Math.abs(m / a - 1) < 0.02 ? m : a;
}
function noteInfo(t) {
  const e = 69 + 12 * Math.log2(t / st.a4),
    a = Math.round(e);
  return {
    f: t,
    midi: a,
    cents: 100 * (e - a),
    name: SIMPLE[((a % 12) + 12) % 12],
    oct: Math.floor(a / 12) - 1,
  };
}
async function tuStart() {
  tu.err = "";
  try {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia)
      throw { name: "NoMedia" };
    const t = ac();
    micOn();
    try {
      tu.stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: !1,
          noiseSuppression: !1,
          autoGainControl: !1,
        },
      });
    } catch (t) {
      throw (micOff(), t);
    }
    const e = t.createMediaStreamSource(tu.stream),
      a = t.createBiquadFilter();
    ((a.type = "lowpass"),
      (a.frequency.value = 1e3),
      (a.Q.value = 0.6),
      (tu.an = t.createAnalyser()),
      (tu.an.fftSize = 4096),
      e.connect(a).connect(tu.an),
      (tu.buf = new Float32Array(tu.an.fftSize)),
      (tu.on = !0),
      (tu.hist = []),
      (tu.cur = null),
      render(),
      tuLoop());
  } catch (t) {
    ((tu.on = !1),
      (tu.err =
        t && "NotAllowedError" === t.name
          ? "Mikrofon izni verilmedi. Tarayıcı ya da uygulama ayarlarından bu sayfaya mikrofon izni verip tekrar dene."
          : "Bu ortamda mikrofona erişilemedi. Uygulamanın içinde gömülü açılan sayfalar mikrofonu engelleyebilir. Aşağıdaki referans seslerle kulaktan akort edebilirsin; Android sürümünde tuner doğrudan çalışacak."),
      render());
  }
}
function tuIntoMode() {
  return "setup" === st.tab && "into" === st.ss;
}
function tuStop() {
  ((tu.on = !1),
    cancelAnimationFrame(tu.raf),
    tu.stream && tu.stream.getTracks().forEach((t) => t.stop()),
    (tu.stream = null),
    (tu.an = null),
    micOff());
}
function tuLoop() {
  if (!tu.on) return;
  tu.raf = requestAnimationFrame(tuLoop);
  const t = performance.now();
  if ((tuIntoMode() && tuRingTick(t), t - tu.last < 50)) return;
  if (((tu.last = t), tu.mute && t < tu.mute)) return;
  tu.an.getFloatTimeDomainData(tu.buf);
  let e = 0;
  for (let t = 0; t < tu.buf.length; t++) e += tu.buf[t] * tu.buf[t];
  if (
    ((e = Math.sqrt(e / tu.buf.length)),
    e < Math.max(0.0015, 2.5 * nfTrack(tu, e)))
  )
    return void tuShow(null, e);
  let a = yin(tu.buf, ctx.sampleRate);
  a < 60 || a > 1400
    ? tuShow(null, e)
    : ((a = refinePitch(tu.buf, ctx.sampleRate, a)),
      tu.hist.push(a),
      tu.hist.length > 5 && tu.hist.shift(),
      tuShow(
        noteInfo(
          [...tu.hist].sort((t, e) => t - e)[Math.floor(tu.hist.length / 2)],
        ),
        e,
      ));
}
function ringSVG() {
  const t = (t, e, a, n) => {
    const i = (2 * Math.PI * t) / a / 2;
    return `<circle class="${n}" cx="100" cy="100" r="${t}" fill="none" stroke-width="${e}" stroke-dasharray="${i.toFixed(3)} ${i.toFixed(3)}"/>`;
  };
  return `<div class="tring idle" id="tuRing" role="img" aria-label="Halka göstergesi: diyezde saat yönünde, bemolde ters yönde döner, akortta durur">\n  <svg viewBox="0 0 200 200" aria-hidden="true"><circle class="rt" cx="100" cy="100" r="97"/><circle class="rt" cx="100" cy="100" r="59"/>\n  <g class="rg" id="tuRgO">${t(88, 15, 24, "ro")}</g><g class="rg" id="tuRgI">${t(70, 11, 36, "ri")}</g></svg>\n  <div class="rc"><b id="tuName">–</b><sub id="tuOct"></sub></div><div class="rdir" id="tuRdir"></div></div>`;
}
function tuRingTick(t) {
  const e = document.getElementById("tuRgO");
  if (!e) return;
  const a = Math.min(0.1, (t - (tu.rT || t)) / 1e3);
  tu.rT = t;
  const n = t - (tu.rdevT || 0) < 700;
  n || (tu.rdev = (tu.rdev || 0) * Math.pow(0.02, a));
  const i = tu.rdev || 0,
    r = Math.abs(i) < 0.5 ? 0 : 9 * Math.max(-40, Math.min(40, i));
  ((tu.ra = ((tu.ra || 0) + r * a) % 360),
    e.setAttribute("transform", `rotate(${tu.ra.toFixed(2)} 100 100)`));
  const s = document.getElementById("tuRgI");
  s &&
    s.setAttribute("transform", `rotate(${(0.5 * tu.ra).toFixed(2)} 100 100)`);
  const l = document.getElementById("tuRing");
  l && l.classList.toggle("idle", !n);
  const o = document.getElementById("tuRdir");
  o &&
    (o.textContent = n
      ? r > 0
        ? "↻ diyez"
        : r < 0
          ? "↺ bemol"
          : "● durdu"
      : "");
}
function intoMeter() {
  const t = "needle" !== st.inView;
  return `<section class="intom" id="tuBox"><div class="inhd"><h3 class="sub" style="margin:0">Mikrofonla ölç</h3><div class="seg" role="group" aria-label="Gösterge"><button data-inv="needle" aria-pressed="${!t}">İbre</button><button data-inv="ring" aria-pressed="${t}">Halka</button></div></div>\n  <p class="fd" style="margin:0 0 8px">Önce açık teli çal ve 0 cent'e getir; sonra aynı teli 12. perdeye hafifçe basarak çal. Sapma görününce o tele kaydet. Sessiz ortamda ölçüm yaklaşık ±1–2 cent doğrudur.</p>\n  ${t ? ringSVG() : '<div class="tumeter"><span class="tfl">♭</span><div class="trk"><i class="tc"></i><div class="tbub" id="tuBub" style="left:50%"><b id="tuName">–</b><sub id="tuOct"></sub></div></div><span class="tsh">♯</span></div>'}\n  <div class="intohead"><span id="tuCents">0 cent</span><span id="tuHz">– Hz</span></div>\n  <div class="thint" id="tuHint">${tu.on ? "Bir tel çal" : "Ölçmek için mikrofonu aç"}</div><div class="tlvl"><i id="tuLvl"></i></div>\n  <div class="tinto" id="tuInto">${tu.on ? "Açık teli çal, sonra 12. perdede bas." : ""}</div>\n  <div class="actions" style="justify-content:center;margin-top:6px"><button class="play" id="tuBtn">${tu.on ? "Mikrofonu kapat" : PLAY_ICON + "Mikrofonu aç"}</button></div>\n  ${tu.err ? `<p class="terr">${tu.err}</p>` : ""}</section>`;
}
function tuHeadType() {
  return "inline" === st.tuHead || "33" === st.tuHead
    ? st.tuHead
    : ["strat", "tele", "sstrat"].includes(st.gt)
      ? "inline"
      : "33";
}
function tuDing() {
  const t = ac(),
    e = t.currentTime + 0.01;
  ([
    [1046.5, 0, 0.16],
    [1568, 0.09, 0.14],
  ].forEach(([a, n, i]) => {
    const r = t.createOscillator(),
      s = t.createGain();
    ((r.type = "sine"),
      (r.frequency.value = a),
      s.gain.setValueAtTime(0, e + n),
      s.gain.linearRampToValueAtTime(i, e + n + 0.012),
      s.gain.exponentialRampToValueAtTime(8e-4, e + n + 0.5),
      r.connect(s).connect(t.destination),
      r.start(e + n),
      r.stop(e + n + 0.55));
  }),
    (tu.mute = performance.now() + 420));
}
function tuShow(t, e) {
  const a = document.getElementById("tuLvl");
  a && (a.style.width = Math.min(100, 600 * e) + "%");
  const n = (t, e) => {
      const a = document.getElementById(t);
      a && (a.textContent = e);
    },
    i = document.getElementById("tuBox");
  if (!t) return void (tu.cur || n("tuName", "–"));
  const r = tuIntoMode();
  let s = t.midi + t.cents / 100;
  if (!r) {
    const e = (t) => Math.min(...BASE.map((e) => Math.abs(t - e))),
      a = !1 === st.tuAuto ? BASE[st.tuSel || 0] : null,
      n = (t) => (null === a ? e(t) : Math.abs(t - a)),
      i = n(s);
    if (i > 1.5)
      for (const e of [2, 0.5, 1 / 3, 0.25]) {
        const a = s + 12 * Math.log2(e);
        if (n(a) < 0.6 && n(a) < i) {
          const a = noteInfo(t.f * e);
          ((t = a), (s = a.midi + a.cents / 100));
          break;
        }
      }
  }
  tu.cur = t;
  const l = performance.now();
  let o = -1;
  if (r) o = BASE.findIndex((e) => e + 12 === t.midi);
  else if (!1 !== st.tuAuto) {
    let t = 99;
    (BASE.forEach((e, a) => {
      const n = Math.abs(s - e);
      n < t && ((t = n), (o = a));
    }),
      t > 2.5 && (o = -1));
  } else o = st.tuSel || 0;
  const d = r || o < 0 ? t.cents : 100 * (s - BASE[o]),
    c = Math.max(-50, Math.min(50, d)),
    u = Math.abs(d),
    m = u <= 3 && (r || o >= 0);
  (n("tuName", t.name),
    n("tuOct", t.oct),
    n("tuHz", t.f.toFixed(1) + " Hz"),
    n(
      "tuCents",
      u >= 100
        ? (d < 0 ? "−" : "+") + Math.round(u / 100) + " yarım ses"
        : (d > 0 ? "+" : d < 0 ? "−" : "") + u.toFixed(0) + " cent",
    ));
  const p = document.getElementById("tuBub");
  p &&
    ((p.style.left = 50 + 0.9 * c + "%"),
    (p.className = "tbub " + (m ? "g" : u <= 12 ? "y" : "r")));
  const k = document.getElementById("tuRing");
  if (k) {
    const t = l - (tu.rdevT || 0) < 700;
    ((tu.rdev = t ? (tu.rdev || 0) + 0.35 * (d - (tu.rdev || 0)) : d),
      (tu.rdevT = l),
      k.classList.remove("r", "y", "g"),
      k.classList.add(m ? "g" : u <= 12 ? "y" : "r"));
  }
  const f = Math.round(Math.abs(d) / 100);
  if (
    (n(
      "tuHint",
      r && o >= 0
        ? m
          ? "Entonasyon tamam (±3 cent içinde)"
          : d > 0
            ? "Diyez: eşiği köprüye doğru (sapın tersine) kaydır"
            : "Bemol: eşiği sapa doğru kaydır"
        : m
          ? "Akortta"
          : u > 50 && f >= 1
            ? d < 0
              ? "Çok pes: teli sık"
              : "Çok tiz: teli gevşet"
            : d < 0
              ? "Pes: teli sık (sesi yükselt)"
              : "Tiz: teli gevşet (sesi indir)",
    ),
    o !== tu.si && ((tu.si = o), (tu.okT = 0), (tu.okDone = !1)),
    m)
  ) {
    if ((tu.okT || (tu.okT = l), !tu.okDone && l - tu.okT > 350)) {
      if (((tu.okDone = !0), o >= 0 && !r)) {
        tu.done.add(o);
        const t = document.getElementById("tuRst");
        t && (t.classList.remove("tuoff"), (t.disabled = !1));
      }
      (i && (i.classList.remove("ok"), i.offsetWidth, i.classList.add("ok")),
        !1 !== st.tuDing && tuDing());
      try {
        navigator.vibrate && navigator.vibrate(25);
      } catch (t) {}
    }
  } else
    u > 6 && ((tu.okT = 0), (tu.okDone = !1), i && i.classList.remove("ok"));
  if (
    (i && i.classList.toggle("intune", m),
    document.querySelectorAll("[data-tstr]").forEach((t) => {
      const e = +t.dataset.tstr;
      (t.classList.toggle("on", e === o),
        t.classList.toggle("done", tu.done.has(e)));
    }),
    document.querySelectorAll("[data-hstr]").forEach((t) => {
      const e = +t.dataset.hstr;
      (t.classList.toggle("on", e === o && !m),
        t.classList.toggle("ok", e === o && m));
    }),
    r)
  ) {
    const e = document.getElementById("tuInto"),
      a = BASE.findIndex((e) => e === t.midi);
    e &&
      (e.innerHTML =
        o >= 0
          ? `12. perde, <b>${6 - o}. tel (${STR[o]})</b>: ${(t.cents > 0 ? "+" : "") + t.cents.toFixed(1).replace(".", ",")} cent <button class="play" data-tsave="${o}">${6 - o}. tele kaydet</button>`
          : a >= 0
            ? `Açık <b>${6 - a}. tel (${STR[a]})</b>: ${(t.cents > 0 ? "+" : "") + t.cents.toFixed(0)} cent. ${Math.abs(t.cents) <= 2 ? "Akortta; şimdi 12. perdeye hafifçe basıp çal." : "Önce açık teli 0'a getir, sonra 12. perdede bas."}`
            : "Açık telin oktavı (12. perde) algılanmadı. Teli 12. perdede basılı çal.");
  }
}
function headSVG() {
  const t = tuHeadType(),
    e = "inline" === t ? 408 : 372;
  let a = `<svg class="thead mir h${t}" viewBox="0 0 320 ${e}" width="100%" role="group" aria-label="Gitar kafası ve teller">`;
  const n =
    "inline" === t
      ? "M131 340 L131 324 Q129 312 128 304 L172 92 C175 62 192 48 211 48 C230 48 238 62 237 88 C236 120 228 150 230 182 C232 214 246 240 244 272 C242 306 218 324 198 334 Q193 337 191 340 Z"
      : "M131 292 Q124 272 112 252 Q100 238 100 214 L98 92 Q98 70 114 58 Q136 44 160 52 Q184 44 206 58 Q222 70 222 92 L220 214 Q220 238 208 252 Q196 272 189 292 Z";
  a += `<defs><linearGradient id="hsW" x1="0" x2="1" y1="0" y2=".6"><stop offset="0" stop-color="var(--hs1)"/><stop offset=".55" stop-color="var(--hs2)"/><stop offset="1" stop-color="var(--hs3)"/></linearGradient>\n  <linearGradient id="tkM" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#F7F8F9"/><stop offset=".45" stop-color="#C3C9CE"/><stop offset="1" stop-color="#8C959C"/></linearGradient>\n  <radialGradient id="tkP" cx=".38" cy=".35" r=".7"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".55" stop-color="#C9CED3"/><stop offset="1" stop-color="#7F878E"/></radialGradient>\n  <filter id="hsSh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#000" flood-opacity=".35"/></filter>\n  <clipPath id="hsC"><path d="${n}"/></clipPath></defs>`;
  const i = "inline" === t ? 340 : 292,
    r = (t) => 139.5 + 8.2 * t;
  ((a += `<rect x="131" y="${i}" width="60" height="${e - i}" fill="var(--board)"/><rect x="129" y="${i - 3}" width="64" height="7" rx="2" fill="var(--bone)"/>`),
    (a += `<line x1="131" x2="191" y1="${i + 52}" y2="${i + 52}" stroke="var(--fret)" stroke-width="2.5"/>`));
  let s = [],
    l = "",
    o = [];
  if ("inline" === t) {
    ((a += `<path d="${n}" fill="url(#hsW)" filter="url(#hsSh)"/><g clip-path="url(#hsC)" fill="none" stroke="var(--hsE)">`),
      [
        [150, 330, 196, 60, 0.1],
        [170, 330, 232, 50, 0.08],
        [196, 330, 250, 90, 0.07],
        [214, 320, 236, 160, 0.07],
        [160, 250, 214, 40, 0.06],
      ].forEach(([t, e, n, i, r]) => {
        a += `<path d="M${t} ${e} Q${(t + n) / 2 + 14} ${(e + i) / 2} ${n} ${i}" stroke-width="1.2" opacity="${r}"/>`;
      }),
      (a += `<path d="${n}" stroke="#fff" stroke-width="6" opacity=".18"/></g><path d="${n}" fill="none" stroke="var(--hsE)" stroke-width="1.6"/>`),
      (a +=
        '<circle cx="161.5" cy="327" r="4.6" fill="var(--hsE)" opacity=".75"/><circle cx="161.5" cy="327" r="2" fill="#2a1d10"/>'));
    for (let t = 0; t < 6; t++) {
      const e = 304 - 42 * t,
        a = r(t) + 0.04 * (340 - e);
      (s.push([a, e]),
        (l += `<rect x="${a - 34}" y="${e - 4}" width="30" height="8" rx="2" class="tkey"/><path d="M${a - 62} ${e} q0 -12 13 -12 h8 q7 0 7 7 v10 q0 7 -7 7 h-8 q-13 0 -13 -12 z" class="tkey"/><rect x="${a - 56}" y="${e - 7}" width="9" height="3" rx="1.5" fill="#fff" opacity=".55"/>`),
        o.push([42, e, t]));
    }
  } else {
    ((a += `<path d="${n}" fill="url(#hsW)" filter="url(#hsSh)"/><g clip-path="url(#hsC)"><path d="${n}" fill="none" stroke="#fff" stroke-width="6" opacity=".12"/></g><path d="${n}" fill="none" stroke="var(--hsE)" stroke-width="1.6"/>`),
      (a +=
        '<path d="M148 120 Q160 112 172 120 L170 214 Q160 222 150 214 Z" fill="var(--hsE)" opacity=".35"/>'));
    const t = [
        [124, 224],
        [122, 162],
        [120, 100],
      ],
      e = [
        [200, 100],
        [198, 162],
        [196, 224],
      ];
    for (let a = 0; a < 6; a++) {
      const [n, i] = a < 3 ? t[a] : e[a - 3];
      s.push([n, i]);
      const r = a < 3;
      ((l += r
        ? `<rect x="${n - 46}" y="${i - 11}" width="26" height="22" rx="9" class="tkey"/><rect x="${n - 22}" y="${i - 3}" width="16" height="6" class="tkey"/>`
        : `<rect x="${n + 20}" y="${i - 11}" width="26" height="22" rx="9" class="tkey"/><rect x="${n + 6}" y="${i - 3}" width="16" height="6" class="tkey"/>`),
        o.push([r ? 30 : 290, i, a]));
    }
  }
  const d =
      "inline" === t
        ? (() => {
            const t = [4, 5].map((t) => {
              const [e, a] = s[t];
              return r(t) + ((e - r(t)) * (i - 199)) / (i - a);
            });
            return `<rect x="${t[0] - 6}" y="195.5" width="${t[1] - t[0] + 12}" height="7" rx="3.5" class="tkey"/><circle cx="${(t[0] + t[1]) / 2}" cy="199" r="2" fill="#6E767D"/>`;
          })()
        : "",
    c = (t, e, a, n, i, r) =>
      `<g transform="translate(${t} ${e}) rotate(${a})"><g class="tdecal"><path d="M22 12Q50 6 78 12Q94 14 88 28Q76 58 58 85Q50 97 42 85Q24 58 12 28Q6 14 22 12Z M60 34a10 10 0 1 0 -20 0a10 10 0 1 0 20 0Z" transform="translate(${1.05 * -n} ${0.62 * -n}) scale(${n / 100})" fill="${r}" fill-rule="evenodd"/><text x="${0.12 * n}" y="${0.36 * n}" font-size="${n}" font-weight="800" fill="${i}" font-family="'Bricolage Grotesque',system-ui,sans-serif" letter-spacing="-.2">mizrapp</text></g></g>`;
  return (
    (a +=
      "inline" === t
        ? c(222, 292, -80, 15, "#2A1A0C", "#B07A16")
        : c(140, 84, 0, 12.5, "#E3B04B", "#E3B04B")),
    (a += l),
    s.forEach(([t, n], s) => {
      a += `<path data-hstr="${s}" class="tstrg" d="M${r(s)} ${e} L${r(s)} ${i} L${t} ${n}" stroke-width="${(2.6 - 0.33 * s).toFixed(2)}" fill="none"/>`;
    }),
    (a += d),
    s.forEach(([t, e]) => {
      a += `<circle cx="${t}" cy="${e}" r="10" fill="#000" opacity=".12"/><circle cx="${t}" cy="${e}" r="8" class="tpost"/><circle cx="${t}" cy="${e}" r="2.6" fill="#4A5258"/>`;
    }),
    o.forEach(([e, n, i]) => {
      const r = STR[i].charAt(0).toUpperCase() + STR[i].slice(1),
        s = "inline" === t ? 19 : 21;
      a += `<g data-tstr="${i}" data-tref="${i}" class="tsb${tu.done.has(i) ? " done" : ""}${st.tuAuto || st.tuSel !== i ? "" : " on"}" role="button" aria-label="${6 - i}. tel ${r}"><circle cx="${e}" cy="${n}" r="${s}"/><text x="${e}" y="${n + 7}" text-anchor="middle">${r}</text><g class="tchk"><circle cx="${e + 15}" cy="${n - 15}" r="8"/><path d="M${e + 11} ${n - 15} l3 3 l5 -6" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></g></g>`;
    }),
    a + "</svg>"
  );
}
function tunerUI() {
  (tu.done || (tu.done = new Set()),
    void 0 === st.tuAuto && (st.tuAuto = !0),
    void 0 === st.tuSel && (st.tuSel = 0),
    void 0 === st.tuDing && (st.tuDing = !0));
  const t = tuHeadType(),
    e = TUNINGS.find((t) => t.id === st.tun) || TUNINGS[0];
  let a = '<section class="tuner tufull" id="tuBox">';
  return (
    (a += `<div class="ttop"><button class="ttun" data-quick="tun" aria-label="Akort düzeni ve kapo: ${e.n}"><b>${e.n}${st.capo ? `, kapo ${st.capo}` : ""} <span aria-hidden="true">›</span></b><small>${BASE.map((t) => SIMPLE[t % 12]).join(" ")}</small></button><button class="tsw" data-tuauto="1" aria-pressed="${st.tuAuto}"><span>Otomatik</span><i></i></button></div>`),
    (a +=
      '<div class="tumeter"><span class="tfl">♭</span><div class="trk"><i class="tc"></i><div class="tbub" id="tuBub" style="left:50%"><b id="tuName">–</b><sub id="tuOct"></sub></div></div><span class="tsh">♯</span></div>'),
    (a +=
      '<div class="tmeta"><span id="tuCents">0 cent</span><span id="tuHz">– Hz</span></div>'),
    (a += `<div class="thint" id="tuHint">${tu.on ? "Bir tel çal" : tu.err ? "Mikrofon açılamadı" : "Mikrofon kapalı"}</div><div class="tlvl"><i id="tuLvl"></i></div>`),
    (a += `<div class="theadw">${headSVG()}</div>`),
    (a += `<div class="tubot"><button class="nav tuic" data-tuset="1" aria-label="Tuner ayarları" aria-expanded="${!!st.tuSet}">⚙</button>${tu.on ? '<button class="ghost sm" id="tuBtn">■ Durdur</button>' : `<button class="play" id="tuBtn">${PLAY_ICON}Mikrofonu aç</button>`}<button class="nav tuic${tu.done.size ? "" : " tuoff"}" id="tuRst" data-tureset="1" aria-label="Akort işaretlerini sıfırla" title="Akort işaretlerini sıfırla"${tu.done.size ? "" : " disabled"}>↺</button></div>`),
    (a += `<div id="tuWake" class="tuwake">${tu.on ? wakeTxt() : ""}</div>`),
    tu.err && (a += `<p class="terr">${tu.err}</p>`),
    st.tuSet &&
      ((a +=
        '<div class="tuset" role="dialog" aria-label="Tuner ayarları"><div class="tusethd"><b>Tuner ayarları</b><button class="nav sm" data-tuset="1" aria-label="Kapat">×</button></div>'),
      (a += `<div class="tusetrow"><span>Referans (A4)</span><div class="a4"><button class="nav sm" data-a4="-1" aria-label="A4 frekansını düşür">−</button><b id="tuA4">${st.a4}</b> Hz<button class="nav sm" data-a4="1" aria-label="A4 frekansını artır">+</button></div></div>`),
      (a += `<div class="tusetrow"><span>Kafa tipi</span><div class="seg" role="group" aria-label="Kafa tipi"><button data-tuhead="inline" aria-pressed="${"inline" === t}">6 sıra</button><button data-tuhead="33" aria-pressed="${"33" === t}">3+3</button></div></div>`),
      (a += `<div class="tusetrow"><span>Akortta onay sesi</span><button class="tsw" data-tuding="1" aria-pressed="${!1 !== st.tuDing}"><i></i></button></div>`),
      (a += `<p class="fd">${st.tuAuto ? "Otomatik modda çaldığın tel kendiliğinden bulunur. Tel düğmesine dokununca o telin referans sesi çalar." : "Otomatik kapalıyken akort edeceğin teli düğmesinden seç; gösterge o telin hedef notasına göre ölçer."} Gösterge ±3 cent içinde kalınca orta çizgi yeşil yanar; akort edilen tel ✓ ile işaretlenir; işaretleri sağ alttaki ↺ ile sıfırlarsın. Sessiz bir ortamda teli orta kuvvetle vur ve birkaç saniye çınlamaya bırak.</p>`),
      (a +=
        '<p class="fd">Entonasyon ölçümü <button class="link" data-gointo="1">Gitar ayarı › Entonasyon</button> bölümünde.</p></div>')),
    (a += "</section>"),
    a
  );
}
function tuFit() {
  const t = document.getElementById("tuBox");
  if (!t || !t.classList.contains("tufull")) return;
  const e = t.getBoundingClientRect().top + window.scrollY,
    a = window.visualViewport
      ? window.visualViewport.height
      : window.innerHeight;
  let n = Math.max(470, Math.round(a - e - 8));
  t.style.height = n + "px";
  const i = document.documentElement.scrollHeight - Math.round(a);
  i > 0 && n - i >= 470 && (t.style.height = n - i + "px");
}
function identify(t) {
  const e = [];
  if (
    (t.forEach((t, a) => {
      t >= 0 && e.push(TUNING[a] + t);
    }),
    !e.length)
  )
    return { ps: e, res: [] };
  const a = [...new Set(e.map((t) => t % 12))],
    n = Math.min(...e) % 12,
    i = [];
  for (let t = 0; t < 12; t++)
    a.includes(t) &&
      TYPES.forEach((e, r) => {
        const s = e.iv.map((e) => (t + I[e].s) % 12),
          l = new Set(s);
        if (!a.every((t) => l.has(t))) return;
        const o = e.iv.filter((e) => !a.includes((t + I[e].s) % 12));
        let d = 100 - 0.6 * r;
        if (o.length) {
          if (1 !== o.length || "P5" !== o[0]) return;
          d -= 25;
        }
        (t === n && (d += 20),
          i.push({ r: t, T: e, sc: d, omit5: o.length > 0 }));
      });
  return (i.sort((t, e) => e.sc - t.sc), { ps: e, pcs: a, bass: n, res: i });
}
function idSym(t, e) {
  const a = rootPref(t.r),
    n = tonesFor(a, t.T.iv);
  return {
    tf: n,
    sym: nn(a) + t.T.sym + (e !== t.r && n.byPc[e] ? "/" + n.byPc[e].nn : ""),
    root: a,
  };
}
function finderSVG(t) {
  const e = st.fd,
    a = st.fs,
    n = t ? t.tf : null;
  let i =
    '<svg class="mir" viewBox="0 0 294 322" width="294" height="322" role="img" aria-label="Akor bulma klavyesi">';
  i += boardV(40, 58, 44, 46, 5, a, !1);
  for (let t = 0; t < 6; t++)
    for (let e = 0; e < 5; e++)
      i += `<rect data-fc="${t}|${a + e}" x="${40 + 44 * (t - 0.5)}" y="${58 + 46 * e}" width="44" height="46" fill="transparent" style="cursor:pointer"/>`;
  for (let t = 0; t < 6; t++) {
    const r = e[t],
      s = 40 + 44 * t,
      l = 32,
      o = TUNING[t] + r,
      d = r >= 0 && n ? n.byPc[o % 12] : null,
      c = r >= 0 ? ("note" !== st.mode && d ? d.lab : SIMPLE[o % 12]) : "",
      u = d ? `var(--${d.cat})` : "var(--ink)";
    let m = "";
    if (
      ((m =
        r < 0
          ? `<text x="${s}" y="${l + 6}" text-anchor="middle" font-size="18" fill="var(--muted)">×</text>`
          : 0 === r
            ? `<circle cx="${s}" cy="${l}" r="11" fill="var(--bg)" stroke="${u}" stroke-width="3"/>`
            : r < a || r >= a + 5
              ? `<text x="${s}" y="${l + 5}" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">${r}</text>`
              : `<circle cx="${s}" cy="${l}" r="11" fill="none" stroke="var(--line)" stroke-dasharray="2 3"/>`),
      (i += `<g data-ftop="${t}" style="cursor:pointer"><rect x="${s - 22}" y="${l - 18}" width="44" height="34" fill="transparent"/>${m}</g>`),
      r >= a && r < a + 5)
    ) {
      const e = 58 + 46 * (r - a + 0.5);
      i += `<g data-fc="${t}|${r}" style="cursor:pointer"><circle cx="${s}" cy="${e}" r="15" fill="${d ? u : "var(--muted)"}" ${d && "root" === d.cat ? 'stroke="var(--bone)" stroke-width="2"' : ""}/><text x="${s}" y="${e + 5}" text-anchor="middle" font-size="${c.length > 2 ? 11 : 13}" font-weight="700" fill="${d && "root" === d.cat ? "#2A1C05" : "#fff"}" pointer-events="none">${c}</text></g>`;
    }
    r >= 0 &&
      (i += `<text x="${s}" y="314" text-anchor="middle" font-size="14" font-weight="700" fill="${u}">${d ? d.nn : SIMPLE[o % 12]}</text>`);
  }
  return i + "</svg>";
}
function fitFs() {
  const t = st.fd.filter((t) => t > 0);
  if (!t.length) return;
  const e = Math.min(...t),
    a = Math.max(...t);
  (e >= st.fs && a <= st.fs + 4) ||
    (st.fs = Math.max(1, Math.min(18, a - e <= 4 && a <= 5 ? 1 : e)));
}
function finderUI() {
  let t = `<div class="seg fmode" role="group" aria-label="Giriş şekli"><button data-fmode="board" aria-pressed="${"tab" !== st.fmode && "note" !== st.fmode}">Sapta işaretle</button><button data-fmode="tab" aria-pressed="${"tab" === st.fmode}">Tabdan gir</button><button data-fmode="note" aria-pressed="${"note" === st.fmode}">Notadan akor</button></div>`;
  return "note" === st.fmode
    ? t + fnUI()
    : ("tab" === st.fmode &&
        ((t +=
          '<p class="hint" style="margin:0 0 10px">Tabdaki dikey sütunu olduğu gibi yaz: en üstteki kutu ince e teli, en alttaki kalın E teli. Boş kutu o telin çalınmadığı anlamına gelir; 0 açık teldir.</p>'),
        (t += `<div class="tabin">${[5, 4, 3, 2, 1, 0].map((t) => `<div class="tabrow"><b>${STR[t]}</b><input data-ftab="${t}" type="text" inputmode="numeric" maxlength="2" autocomplete="off" aria-label="${6 - t}. tel (${STR[t]}) perde" value="${st.fd[t] >= 0 ? st.fd[t] : ""}"><small>${6 - t}. tel</small></div>`).join("")}</div>`),
        (t +=
          '<div class="chips" style="margin-bottom:12px"><button data-fex="-1,-1,0,2,3,1">Örnek: Layla (1 3 2 0)</button><button id="fClear">Temizle</button></div>')),
      t + `<div id="fOut">${finderOut()}</div>`);
}
function finderOut() {
  const t = identify(st.fd);
  let e = null;
  if (
    (t.res.length && (e = { ...t.res[0], ...idSym(t.res[0], t.bass) }),
    "note" === st.fmode)
  )
    return "";
  let a =
    "tab" === st.fmode
      ? ""
      : '<p class="hint" style="margin:0 0 10px">Bastığın notalara dokun: her telde bir nota. Tel başındaki işarete dokununca tel açık (o) ya da susturulmuş (×) olur. ‹ › ile sapta yukarı aşağı kay.</p>';
  const n = st.fd.filter((t) => t > 0);
  if (
    (n.length &&
      Math.max(...n) - Math.min(...n) > 4 &&
      (a +=
        '<p class="tnote">Bu şekil 5 perdeden geniş; şemada hepsi görünmeyebilir. Akor yine de tanınır.</p>'),
    (a += `<div class="row">${seg(!1)}<div class="a4"><button class="nav sm" data-fs="-1" aria-label="Pozisyonu düşür" ${st.fs <= 1 ? "disabled" : ""}>‹</button><span>${st.fs}. perde</span><button class="nav sm" data-fs="1" aria-label="Pozisyonu yükselt" ${st.fs >= 18 ? "disabled" : ""}>›</button></div></div>`),
    (a += `<div class="finder"><div class="fboard">${finderSVG(e)}</div><div class="fres">`),
    t.ps.length)
  )
    if (e) {
      const n =
        e.r === t.bass
          ? "kök durumunda"
          : `bas sesi ${e.tf.byPc[t.bass].nn} (${e.tf.byPc[t.bass].lab}), yani çevrim ya da slash akor`;
      ((a += `<div class="frbig">${e.sym}</div><p class="trname" style="margin:0">${solf(e.root)} ${e.T.tr}</p><p class="fd" style="margin:6px 0 0">${n}${e.omit5 ? "; beşlisi çalınmamış (gitarda çok yaygın)" : ""}.</p>`),
        (a += `<div class="mini-tones" style="margin-top:8px">${e.tf.tones.map((e) => `<span style="--c:var(--${e.cat});${t.pcs.includes(e.pc) ? "" : "opacity:.4"}">${e.nn}<small>${e.lab}</small></span>`).join("")}</div>`));
      const i = t.res
        .slice(1, 6)
        .map((e) => idSym(e, t.bass).sym)
        .filter((t, a, n) => n.indexOf(t) === a && t !== e.sym);
      i.length &&
        (a += `<p class="fd" style="margin-top:4px"><b>Başka adlandırmalar:</b> ${i.join(", ")}</p>`);
    } else {
      const e = SIMPLE[t.bass];
      a += `<div class="frbig">?</div><p class="fd">Bu notalar (${t.pcs.map((t) => SIMPLE[t]).join(", ")}) listedeki akor tiplerinden birine uymadı.${2 === t.pcs.length ? ` İki farklı ses bir aralıktır: ${e} ile ${SIMPLE[t.pcs.find((e) => e !== t.bass)]} arası ${IVT[(((t.pcs.find((e) => e !== t.bass) - t.bass) % 12) + 12) % 12].nm}.` : ""}${1 === t.pcs.length ? " Tek bir ses seçtin." : ""}</p>`;
    }
  else a += '<div class="empty">Henüz nota seçmedin.</div>';
  return (
    (a += `<div class="actions" style="margin-top:12px">${t.ps.length ? `<button class="play" id="fPlay">${PLAY_ICON}Çal</button>` : ""}${e ? '<button class="ghost" id="fSel">Bu akoru incele</button>' : ""}<button class="ghost" id="fClear">Temizle</button></div></div></div>`),
    (a +=
      '<p class="hint">Aynı notalar birden fazla ada sahip olabilir; örneğin C6 ile Am7 aynı seslerdir. Program en alttaki sesi kök kabul eden adı öne çıkarır, diğerlerini "başka adlandırmalar" olarak gösterir. Beşlisi eksik akorlar da tanınır.</p>'),
    a
  );
}
const FN_GROUPS = [
    ["maj", "Majör", ["maj"]],
    ["m", "Minör", ["m"]],
    ["7", "7", ["7"]],
    ["maj7", "maj7", ["maj7"]],
    ["m7", "m7", ["m7"]],
    ["six", "6 ve m6", ["6", "m6"]],
    ["sus", "sus", ["sus2", "sus4", "7sus4"]],
    ["add", "add9 ve 9", ["add9", "9", "add2"]],
    ["dim", "Eksik", ["dim", "m7b5", "dim7"]],
    ["aug", "Artık", ["aug"]],
    ["pow", "Power (5)", ["5"]],
    ["ext", "Diğer", ["7s9", "mmaj9", "m11"]],
  ],
  FN_DEF = ["maj", "m", "7", "maj7", "m7"];
function fnNotes() {
  return Array.isArray(st.fnotes)
    ? st.fnotes.filter((t) => Number.isInteger(t) && t >= 0 && t < 12)
    : [];
}
function fnGroups() {
  return Array.isArray(st.fgrp) && st.fgrp.length ? st.fgrp : FN_DEF;
}
function fnKeyChords() {
  const t = st.fkey;
  if (!t || "all" === t) return null;
  const e = "m" === t[0],
    a = +t.slice(1),
    n = e ? MIN[a] : MAJ[a];
  if (!n) return null;
  const i = e ? [0, 2, 3, 5, 7, 8, 10] : [0, 2, 4, 5, 7, 9, 11],
    r = e
      ? ["m", "dim", "maj", "m", "m", "maj", "maj"]
      : ["maj", "m", "m", "maj", "maj", "m", "dim"],
    s = e
      ? ["m7", "m7b5", "maj7", "m7", "m7", "maj7", "7"]
      : ["maj7", "m7", "m7", "maj7", "7", "m7", "m7b5"],
    l = e
      ? ["i", "ii°", "III", "iv", "v", "VI", "VII"]
      : ["I", "ii", "iii", "IV", "V", "vi", "vii°"],
    o = [];
  for (let t = 0; t < 7; t++) {
    const e = spell(n, t + 1, i[t]);
    (o.push([e, r[t], l[t]], [e, s[t], l[t] + "7"]),
      "dim" !== r[t] && o.push([e, "5", l[t]]),
      ["maj", "m"].includes(r[t]) &&
        o.push([e, "sus2", l[t]], [e, "sus4", l[t]], [e, "add9", l[t]]));
  }
  if (e) {
    const t = spell(n, 5, 7);
    o.push([t, "maj", "V"], [t, "7", "V7"]);
  }
  return { kn: n, minor: e, list: o };
}
function fnKeyName() {
  const t = st.fkey;
  if (!t || "all" === t) return "";
  const e = "m" === t[0],
    a = +t.slice(1);
  return nn(e ? MIN[a] : MAJ[a]) + (e ? " minör" : " majör");
}
function fnResults() {
  const t = fnNotes();
  if (!t.length) return [];
  const e = fnKeyChords(),
    a = fnGroups(),
    n = [];
  return (
    FN_GROUPS.forEach(([i, r, s]) => {
      if (!a.includes(i)) return;
      const l = [];
      (s.forEach((a) => {
        const n = [
          "m",
          "m7",
          "m6",
          "dim",
          "m7b5",
          "dim7",
          "mmaj9",
          "m11",
        ].includes(a);
        (e
          ? e.list
              .filter((t) => t[1] === a)
              .map((t) => ({ root: t[0], rn: t[2] }))
          : ROOTS.map((t) => {
              const e = pcOf(t);
              return {
                root:
                  st.rsp && void 0 !== st.rsp[e]
                    ? rootPref(e)
                    : n && 1 === e
                      ? { l: 0, a: 1 }
                      : n && 8 === e
                        ? { l: 4, a: 1 }
                        : t,
                rn: "",
              };
            })
        ).forEach((e) => {
          const n = hcc(e.root, a),
            i = t.filter((t) => n.byPc[t]);
          if (st.fany ? i.length < 1 : i.length < t.length) return;
          const r = i.filter((t) =>
            ["root", "third", "fifth"].includes(n.byPc[t].cat),
          ).length;
          l.push({
            c: n,
            rn: e.rn,
            hit: i,
            core: r,
            key: pcOf(e.root) + "|" + a,
          });
        });
      }),
        l.sort(
          (t, a) =>
            a.hit.length - t.hit.length ||
            a.core - t.core ||
            ((t.c.rootPc - (e ? pcOf(e.kn) : 0) + 12) % 12) -
              ((a.c.rootPc - (e ? pcOf(e.kn) : 0) + 12) % 12),
        ),
        n.push({ gid: i, gn: r, items: l }));
    }),
    n
  );
}
function fnUI() {
  const t = fnNotes();
  let e =
    '<p class="hint" style="margin:0 0 10px">Ezgide bir notanın altına hangi akorun gelebileceğini bul: bir ya da birkaç notaya dokun, o notaları içeren akorlar listelensin. Bir akora dokununca çalar ve basışı açılır.</p>';
  e += `<p class="pick-label" style="margin-top:0">Notalar <small style="text-transform:none;letter-spacing:0">(en fazla 4)</small></p><div class="roots fnkeys">${SIMPLE.map((e, a) => `<button data-fnn="${a}" aria-pressed="${t.includes(a)}"><b>${e}</b><small>${["Do", "Do♯", "Re", "Mi♭", "Mi", "Fa", "Fa♯", "Sol", "La♭", "La", "Si♭", "Si"][a]}</small></button>`).join("")}</div>`;
  const a = [
    ...new Set(
      st.fd
        .map((t, e) => (t >= 0 ? (TUNING[e] + t) % 12 : -1))
        .filter((t) => t >= 0),
    ),
  ];
  ((e += `<div class="chips" style="margin:-4px 0 12px">${t.length ? '<button data-fnclr="1">Notaları temizle</button>' : ""}${a.length && a.length <= 4 ? `<button data-fnfd="1">Sapta işaretlediklerimi al (${a.map((t) => SIMPLE[t]).join(" ")})</button>` : ""}</div>`),
    (e += `<div class="row" style="gap:10px;flex-wrap:wrap;align-items:center"><div class="seg" role="group" aria-label="Eşleşme"><button data-fnany="0" aria-pressed="${!st.fany}">Hepsini içersin</button><button data-fnany="1" aria-pressed="${!!st.fany}">En az birini içersin</button></div>`),
    (e += `<label class="fnkey"><span>Ton</span><select data-fnkey="1" aria-label="Sadece bu tonun akorları"><option value="all"${st.fkey && "all" !== st.fkey ? "" : " selected"}>Bütün tonlar</option><optgroup label="Majör">${MAJ.map((t, e) => `<option value="M${e}"${st.fkey === "M" + e ? " selected" : ""}>${nn(t)} majör</option>`).join("")}</optgroup><optgroup label="Minör">${MIN.map((t, e) => `<option value="m${e}"${st.fkey === "m" + e ? " selected" : ""}>${nn(t)} minör</option>`).join("")}</optgroup></select></label></div>`));
  const n = fnGroups();
  if (
    ((e += `<p class="pick-label" style="margin-top:10px">Akor türleri</p><div class="chips">${FN_GROUPS.map(([t, e]) => `<button data-fng="${t}" aria-pressed="${n.includes(t)}">${e}</button>`).join("")}</div>`),
    !t.length)
  )
    return (
      (e +=
        '<div class="empty" style="margin-top:12px">Önce bir nota seç. Örneğin ezgide uzun süren bir <b>E</b> varsa E\'ye dokun: altına C, Am, Em, E, A ve daha birçok akor gelebilir.</div>'),
      e
    );
  const i = fnResults(),
    r = i.reduce((t, e) => t + e.items.length, 0);
  let s = "";
  if (st.fsel) {
    const [e, a] = String(st.fsel).split("|"),
      n = i.flatMap((t) => t.items).find((t) => t.key === st.fsel);
    if (n) {
      const e = n.c,
        a = voicings(e)[0];
      s = `<section class="card fndet" style="margin-top:12px"><div class="fndh">${a ? `<div class="fndd">${diagram(e, a, !0)}</div>` : ""}<div><div class="frbig" style="font-size:34px">${e.sym}</div><p class="trname" style="margin:0">${solf(e.root)} ${e.T.tr}${n.rn ? ` · ${fnKeyName()} tonunda ${n.rn}` : ""}</p>\n      <div class="mini-tones" style="margin:8px 0 6px">${e.tones.map((e) => `<span style="--c:var(--${e.cat});${t.includes(e.pc) ? "box-shadow:0 0 0 2px var(--c)" : "opacity:.55"}">${e.nn}<small>${e.lab}</small></span>`).join("")}</div>\n      <p class="fd" style="margin:0">${n.hit
        .map((t) => {
          const a = e.byPc[t];
          return `<b>${a.nn}</b> bu akorun ${a.name} (${a.lab}) sesi`;
        })
        .join(
          "; ",
        )}. ${n.core === n.hit.length ? "Seçtiğin notalar akorun temel seslerinde: ezgi akorun üstüne sağlam oturur." : "Akorun temel sesleri dışında kalan nota akora renk ya da gerilim katar."}</p>\n      <div class="actions" style="margin-top:10px"><button class="play" data-fnplay="1">${PLAY_ICON}Çal</button><button class="ghost" data-fngo="1">Bu akoru incele</button></div></div></div></section>`;
    }
  }
  return (
    (e += s),
    (e += `<p class="pick-label" style="margin-top:14px">${t.map((t) => SIMPLE[t]).join(" + ")} ${st.fany ? "notalarından en az birini" : t.length > 1 ? "notalarının hepsini" : "notasını"} içeren akorlar${st.fkey && "all" !== st.fkey ? ` · ${fnKeyName()}` : ""}: ${r}</p>`),
    r ||
      (e += `<div class="empty">Bu seçimle akor bulunamadı. ${t.length > 1 && !st.fany ? '"En az birini içersin"i dene ya da bir notayı çıkar.' : "Başka akor türlerini aç ya da ton süzgecini kaldır."}</div>`),
    i.forEach((t) => {
      t.items.length &&
        (e += `<div class="fngrp"><div class="fngl">${t.gn}<small>${t.items.length}</small></div><div class="fngi">${t.items
          .map((t) => {
            const e = t.hit
              .map((e) => {
                const a = t.c.byPc[e];
                return `<i style="--c:var(--${a.cat})">${a.lab}</i>`;
              })
              .join("");
            return `<button class="fnch${t.core === t.hit.length ? "" : " col"}" data-fnc="${t.key}" aria-pressed="${st.fsel === t.key}"><b>${t.c.sym}</b>${t.rn ? `<small>${t.rn}</small>` : ""}<span>${e}</span></button>`;
          })
          .join("")}</div></div>`);
    }),
    (e +=
      '<p class="hint">Akorun altındaki küçük etiketler, seçtiğin notanın o akordaki görevidir (1 kök, 3 üçlü, 5 beşli, 7 yedili…). Soluk görünen akorlarda nota akorun temel seslerinden biri değil; bu akorlar daha renkli ya da gergin duyulur.</p>'),
    e
  );
}
function fnClick(t, e) {
  if (void 0 !== e.fnn) {
    const t = +e.fnn;
    let a = fnNotes();
    if (a.includes(t)) a = a.filter((e) => e !== t);
    else {
      if (a.length >= 4) return (toast("En fazla 4 nota seçebilirsin"), "stop");
      ((a = [...a, t]), pluck(48 + t, 0));
    }
    return ((st.fnotes = a), (st.fsel = null), saveUI(), !0);
  }
  if (e.fnclr) return ((st.fnotes = []), (st.fsel = null), saveUI(), !0);
  if (e.fnfd)
    return (
      (st.fnotes = [
        ...new Set(
          st.fd
            .map((t, e) => (t >= 0 ? (TUNING[e] + t) % 12 : -1))
            .filter((t) => t >= 0),
        ),
      ].slice(0, 4)),
      (st.fsel = null),
      saveUI(),
      !0
    );
  if (void 0 !== e.fnany)
    return ((st.fany = "1" === e.fnany), (st.fsel = null), saveUI(), !0);
  if (e.fng) {
    let t = fnGroups().slice();
    if (t.includes(e.fng)) {
      if (((t = t.filter((t) => t !== e.fng)), !t.length)) return "stop";
    } else t.push(e.fng);
    return ((st.fgrp = t), saveUI(), !0);
  }
  if (e.fnc) {
    if (((st.fsel = st.fsel === e.fnc ? null : e.fnc), st.fsel)) {
      const t = fnResults()
        .flatMap((t) => t.items)
        .find((t) => t.key === st.fsel);
      if (t) {
        const e = voicings(t.c)[0];
        e && strum(e.frets);
      }
    }
    return !0;
  }
  if (e.fnplay) {
    const t = fnResults()
      .flatMap((t) => t.items)
      .find((t) => t.key === st.fsel);
    if (t) {
      const e = voicings(t.c)[0];
      e && strum(e.frets);
    }
    return "stop";
  }
  if (e.fngo) {
    const t = fnResults()
      .flatMap((t) => t.items)
      .find((t) => t.key === st.fsel);
    if (t) {
      const e =
        ROOTS.find((e) => e.l === t.c.root.l && e.a === t.c.root.a) ||
        ROOTS.find((e) => pcOf(e) === t.c.rootPc);
      ((st.root = { l: e.l, a: e.a }),
        (st.type = t.c.T.id),
        (st.vi = 0),
        (st.rs = "all"),
        goTab("voicing", !0));
    }
    return "stop";
  }
  return !1;
}
function fnInput(t) {
  return !(
    !t.dataset ||
    !t.dataset.fnkey ||
    ((st.fkey = "all" === t.value ? "all" : t.value),
    (st.fsel = null),
    saveUI(),
    render(),
    0)
  );
}
const MOV = {
    maj: [
      [0, 2, 2, 1, 0, 0],
      [N, 0, 2, 2, 2, 0],
      [N, N, 0, 2, 3, 2],
    ],
    m: [
      [0, 2, 2, 0, 0, 0],
      [N, 0, 2, 2, 1, 0],
      [N, N, 0, 2, 3, 1],
    ],
    7: [
      [0, 2, 0, 1, 0, 0],
      [N, 0, 2, 0, 2, 0],
      [N, N, 0, 2, 1, 2],
    ],
    maj7: [
      [0, N, 1, 1, 0, N],
      [N, 0, 2, 1, 2, 0],
      [N, N, 0, 2, 2, 2],
    ],
    m7: [
      [0, 2, 0, 0, 0, 0],
      [N, 0, 2, 0, 1, 0],
      [N, N, 0, 2, 1, 1],
    ],
    sus2: [null, [N, 0, 2, 2, 0, 0], [N, N, 0, 2, 3, 0]],
    sus4: [
      [0, 2, 2, 2, 0, 0],
      [N, 0, 2, 2, 3, 0],
      [N, N, 0, 2, 3, 3],
    ],
    "7sus4": [
      [0, 2, 0, 2, 0, 0],
      [N, 0, 2, 0, 3, 0],
      [N, N, 0, 2, 1, 3],
    ],
    6: [
      [0, N, -1, 1, 0, N],
      [N, 0, 2, 2, 2, 2],
      [N, N, 0, 2, 0, 2],
    ],
    m6: [
      [0, N, -1, 0, 0, N],
      [N, 0, 2, 2, 1, 2],
      [N, N, 0, 2, 0, 1],
    ],
    add9: [[0, N, 2, 1, 0, 2], [N, 0, 2, 4, 2, 0], null],
    9: [[0, N, 0, 1, 0, 2], [N, 0, -1, 0, 0, 0], null],
    dim: [
      [0, 1, 2, 0, N, N],
      [N, 0, 1, 2, 1, N],
      [N, N, 0, 1, 3, 1],
    ],
    m7b5: [
      [0, N, 0, 0, -1, N],
      [N, 0, 1, 0, 1, N],
      [N, N, 0, 1, 1, 1],
    ],
    dim7: [
      [0, N, -1, 0, -1, N],
      [N, 0, 1, -1, 1, N],
      [N, N, 0, 1, 0, 1],
    ],
    aug: [
      [0, 3, 2, 1, 1, N],
      [N, 0, 3, 2, 2, 1],
      [N, N, 0, 3, 3, 2],
    ],
    5: [
      [0, 2, 2, N, N, N],
      [N, 0, 2, 2, N, N],
      [N, N, 0, 2, 3, N],
    ],
    "7s9": [null, [N, 0, -1, 0, 1, N], null],
    mmaj9: [[0, 2, 1, 0, 0, 2], null, null],
    add2: [[0, N, -3, -1, -3, 0], null, null],
    m11: [[0, 0, 0, 0, 0, N], [N, 0, 0, 0, 1, 0], null],
  },
  FINGER = [
    "",
    "işaret parmağı",
    "orta parmak",
    "yüzük parmağı",
    "serçe parmak",
  ];
function movShape(t, e) {
  const a = MOV[t.T.id];
  if (!a || !a[e]) return null;
  const n = a[e],
    i = n.filter((t) => null !== t),
    r = Math.min(...i),
    s = posOn(e, t.rootPc, -r);
  if (s + Math.max(...i) > 22) return null;
  const l = n.map((t) => (null === t ? -1 : s + t));
  if (!l.every((e, a) => e < 0 || t.byPc[(TUNING[a] + e) % 12])) return null;
  const o = pinV(l);
  return ((o.r = s), (o.k = e), o);
}
function rootGuide(t, e) {
  const a = [];
  for (let n = 0; n <= 12; n++) {
    const i = (TUNING[t] + n) % 12,
      r = LETTER_PC.indexOf(i);
    (r >= 0 || i === e) &&
      a.push({ f: n, pc: i, nm: r >= 0 ? LETTERS[r] : SIMPLE[i] });
  }
  return a;
}
function shapesUI(t) {
  let e =
    '<p class="fd" style="margin:0 0 10px">Her akor tipinin üç temel kaydırılabilir şekli var: kök 6. telde, 5. telde ve 4. telde. Şekli bir kez öğren; kökü istediğin perdeye koyunca aynı şekil o akoru verir. Kök noktası altın renkli halkayla gösterilir.</p>';
  return (
    (e += `<p class="hint" style="margin:0 0 8px">Tabloda "kök 1" kökün işaret parmağıyla, "kök 2" orta parmakla basıldığını gösterir.</p><div class="row"><div class="seg"><button data-shm="one" aria-pressed="${"one" === st.shm}">${t.sym} şekilleri</button><button data-shm="all" aria-pressed="${"all" === st.shm}">Tüm tipler (${nn(t.root)})</button></div>${seg(!0)}</div>`),
    "one" === st.shm
      ? ((e += `<div class="shgrid">${[0, 1, 2]
          .map((e) => {
            const a = movShape(t, e);
            if (!a)
              return `<div class="cg shcard"><h3>Kök ${6 - e}. telde</h3><p class="fd" style="padding:20px 6px">${t.sym} için bu telde yaygın bir kapalı şekil yok.</p></div>`;
            const n = a.fing[e];
            return `<div class="cg shcard"><h3>Kök ${6 - e}. telde</h3>${diagram(t, a, !1)}\n        <div class="herotab">${a.frets.map((t) => (t < 0 ? "x" : t)).join(" ")}</div>\n        <p class="fd" style="margin:6px 4px 4px">Kök <b>${nn(t.root)}</b>: ${6 - e}. tel, ${0 === a.r ? "açık tel (şeklin açık akor hali; bir perde yukarı kaydırınca barre gerekir)" : a.r + ". perde"}${n ? `, <b>${FINGER[n]} (${n})</b>` : ""}.${a.barre ? ` ${a.barre.fret}. perdede barre.` : ""}</p>\n        <button class="mini" data-play="${a.frets
              .map((t, e) => (t < 0 ? "" : TUNING[e] + t))
              .filter(Boolean)
              .join(",")}">Çal</button></div>`;
          })
          .join("")}</div>`),
        (e += `<h2 class="sub" style="margin-top:18px">Kökü bulmak için</h2><p class="fd" style="margin:0 0 8px">Şekli kaydırırken kök telindeki notaları bilmen yeter. Teller tabdaki gibi sıralı: ince tel üstte, kalın tel altta. Doğal notalar ve seçili kök (${nn(t.root)}):</p>`),
        (e += [2, 1, 0]
          .map(
            (e) =>
              `<div class="rguide"><b>${6 - e}. tel (${STR[e]})</b><div>${rootGuide(
                e,
                t.rootPc,
              )
                .map(
                  (e) =>
                    `<span class="${e.pc === t.rootPc ? "on" : ""}"><small>${e.f}</small>${e.nm}</span>`,
                )
                .join("")}</div></div>`,
          )
          .join("")),
        (e +=
          '<p class="hint">12. perdeden sonra aynı notalar tekrar eder. 6. ve 1. tel aynı; 6. teldeki kök perdesini bilen 1. teldekini de bilir.</p>'))
      : ((e += `<div class="shtable">${TYPES.filter((t) => MOV[t.id])
          .map((e) => {
            const a = {
              root: t.root,
              T: e,
              ...tonesFor(t.root, e.iv),
              sym: nn(t.root) + e.sym,
            };
            return `<div class="shrow"><div class="shname"><b>${a.sym}</b><small>${e.tr}</small></div>${[
              0, 1, 2,
            ]
              .map((t) => {
                const e = movShape(a, t);
                return e
                  ? `<div class="shcell" data-play="${e.frets
                      .map((t, e) => (t < 0 ? "" : TUNING[e] + t))
                      .filter(Boolean)
                      .join(
                        ",",
                      )}" role="button" tabindex="0">${diagram(a, e, !0)}<small>${6 - t}. tel${e.fing[t] ? `, kök ${e.fing[t]}` : ""}</small></div>`
                  : `<div class="shcell empty-c"><small>${6 - t}. tel: yok</small></div>`;
              })
              .join("")}</div>`;
          })
          .join("")}</div>`),
        (e +=
          "<p class=\"hint\">Bir diyagrama dokununca çalar. Satırları yukarıdan aşağı karşılaştır: aynı kök telindeki şekiller arasında genelde tek bir parmak yer değiştirir (örneğin majörden minöre üçlü bir perde iner, majörden 7'ye kök oktavı ♭7'ye iner).</p>")),
    e
  );
}
const OPEN_EASY = new Set([
  "C",
  "A",
  "G",
  "E",
  "D",
  "Am",
  "Em",
  "Dm",
  "A7",
  "E7",
  "D7",
  "G7",
  "C7",
  "B7",
  "Am7",
  "Em7",
  "Dm7",
  "Cmaj7",
  "Fmaj7",
  "Amaj7",
  "Dmaj7",
  "Asus2",
  "Asus4",
  "Dsus2",
  "Dsus4",
  "Esus4",
  "Cadd9",
]);
function parseChord(t) {
  const e = t.trim().match(/^([A-Ga-g])([#♯b♭]?)(.*)$/);
  return e
    ? {
        pc: pcOf({
          l: LETTERS.indexOf(e[1].toUpperCase()),
          a: "#" === e[2] || "♯" === e[2] ? 1 : e[2] ? -1 : 0,
        }),
        suf: e[3],
      }
    : null;
}
function shapeSharp(t, e) {
  if (!t.length) return !1;
  const a = t[0];
  let n = (((a.pc - e) % 12) + 12) % 12;
  return (
    /^(m|min|-)(?!aj)/.test(a.suf) && (n = (n + 3) % 12),
    [7, 2, 9, 4, 11, 6].includes(n)
  );
}
function shapeName(t, e, a, n) {
  return (
    (t = (((t - a) % 12) + 12) % 12),
    nn(
      void 0 === n
        ? ROOTS[t]
        : ENH_ALT[t]
          ? n
            ? 1 === ROOTS[t].a
              ? ROOTS[t]
              : ENH_ALT[t]
            : -1 === ROOTS[t].a
              ? ROOTS[t]
              : ENH_ALT[t]
          : ROOTS[t],
    ) + e
  );
}
function tunUI(t) {
  let e = `<h2 class="sub" style="margin-top:0">Akort düzeni</h2>${isAltTuning() ? "" : '<p class="fd" style="margin:0 0 6px">Şu an standart düzen (E A D G B E), kapo yok.</p>'}<div class="tlist">${TUNINGS.map(
    (t) =>
      `<button class="tcard" data-tun="${t.id}" aria-pressed="${st.tun === t.id}"><b>${t.n}</b><span>${t.m
        .map((t, e) => {
          const a = SIMPLE[t % 12];
          return 5 === e ? a.toLowerCase() : a;
        })
        .join(" ")}</span>${t.d ? `<small>${t.d}</small>` : ""}</button>`,
  ).join("")}</div>`;
  ((e += `<p class="hint">Akort değişince bütün basışlar, gamlar, haritalar, akor bulucu ve tuner seçili akort düzenine göre hesaplanır.${uniformTuning() ? "" : " Bu akortta teller arası aralıklar standarttan farklı: CAGED ve ezber şekiller geçerli olmaz, Basışlar sekmesindeki hesaplanan şekiller kullanılır."}</p>`),
    (e += `<h2 class="sub" style="margin-top:18px">Kapo</h2><div class="row" style="justify-content:flex-start"><button class="nav" data-capo="-1" aria-label="Kapoyu indir" ${st.capo <= 0 ? "disabled" : ""}>−</button><b class="capo">${st.capo ? st.capo + ". perde" : "Kapo yok"}</b><button class="nav" data-capo="1" aria-label="Kapoyu yükselt" ${st.capo >= 9 ? "disabled" : ""}>+</button></div>`),
    (e +=
      '<p class="fd">Kapo takılıyken akor adları <b>duyulan</b> sesi gösterir; diyagramlardaki perde numaraları ise kapoya göredir (kapo = 0. perde). Üstteki akor kartı hangi şekli çalacağını ayrıca yazar. Örneğin kapo 2 ile G şekli A olarak duyulur.</p>'));
  const a = remLoad(),
    n = a.off === remKey() ? "off" : a.every || "3m";
  return (
    (e += `<h2 class="sub" style="margin-top:18px">Hatırlatma</h2><p class="fd" style="margin:0 0 8px">Standart dışı bir düzen ya da kapo seçiliyken üstte uyarı şeridi durur; uygulama açılınca ve aşağıdaki aralıkta da hatırlatır.</p><div class="chips">${[
      ["3m", "3 dakikada bir"],
      ["1h", "Saatte bir"],
      ["off", "Bu düzen için kapalı"],
    ]
      .map(
        ([t, e]) =>
          `<button data-remset="${t}" aria-pressed="${n === t}">${e}</button>`,
      )
      .join("")}</div>`),
    (e +=
      '<h2 class="sub" style="margin-top:18px">Kapo hesaplayıcı</h2><p class="fd" style="margin:0 0 8px">Şarkının akorlarını boşlukla yaz; her kapo konumunda hangi şekilleri çalacağını gösteririm. Açık akorla çalınabilenler yeşil, en çok açık akor veren konum "önerilen".</p>'),
    (e += `<input class="tin" id="capoIn" value="${(st.capoSong || "A E F#m D").replace(/"/g, "&quot;")}" style="width:100%" aria-label="Şarkının akorları">`),
    (e += `<div id="capoOut">${capoTable()}</div>`),
    e
  );
}
function capoTable() {
  const t = (st.capoSong || "A E F#m D").split(/[\s,]+/).filter(Boolean),
    e = t.map(parseChord);
  if (!e.length || e.some((t) => !t))
    return '<p class="hint">Akorları A, F#m, Bb7 gibi yaz.</p>';
  const a = [];
  for (let t = 0; t <= 7; t++) {
    const n = shapeSharp(e, t),
      i = e.map((e) => shapeName(e.pc, e.suf, t, n)),
      r = i.filter((t) => OPEN_EASY.has(t)).length;
    a.push({ k: t, sh: i, easy: r });
  }
  const n = Math.max(...a.map((t) => t.easy));
  return `<div class="tbl" style="margin-top:10px"><table><thead><tr><th>Kapo</th>${t.map((t) => `<th>${t}</th>`).join("")}<th></th></tr></thead><tbody>${a.map((t) => `<tr${t.easy === n ? ' aria-current="true"' : ""}><td><b>${t.k || "Yok"}</b></td>${t.sh.map((t) => `<td class="${OPEN_EASY.has(t) ? "easy" : ""}">${t}</td>`).join("")}<td>${t.easy === n ? '<span class="bd ok">önerilen</span>' : ""}</td></tr>`).join("")}</tbody></table></div>`;
}
function arpPositions(t) {
  return boxes(
    scaleData(t.tones.some((t) => "b3" === t.key) ? "minp" : "majp", t.root),
  )
    .map((e) => {
      const a = [];
      for (let n = 0; n < 6; n++)
        for (
          let i = Math.max(0, e.minF - 1);
          i <= Math.min(22, e.maxF + 1);
          i++
        ) {
          const r = TUNING[n] + i;
          if (!t.byPc[r % 12]) continue;
          const s = i >= e.minF && i <= e.maxF,
            l = a.findIndex((t) => t.p === r);
          if (l >= 0) {
            if (a[l].core || !s) continue;
            a.splice(l, 1);
          }
          a.push({ i: n, f: i, p: r, core: s });
        }
      const n = a.map((t) => t.f);
      return {
        num: e.num,
        notes: a,
        minF: Math.min(...n),
        maxF: Math.max(...n),
      };
    })
    .sort((t, e) => t.minF - e.minF);
}
function arpUI(t) {
  const e = arpPositions(t);
  window._arps = e;
  const a = st.abox || "all";
  let n = `<p class="fd" style="margin:0 0 10px">Arpej, akorun seslerini aynı anda değil tek tek çalmaktır. Burada ${t.sym} akorunun sesleri (${t.tones.map((t) => t.nn).join(", ")}) gam pozisyonlarıyla aynı beş bölgeye ayrılmış durumda. Solo çalarken akor değiştiğinde o akorun arpej seslerine inmek cümleyi akorla birlikte değiştirir.</p>`;
  ((n += `<div class="mini-tones">${t.tones.map((t) => `<span style="--c:var(--${t.cat})">${t.nn}<small>${t.lab}</small></span>`).join("")}</div>`),
    (n += `<div class="row">${seg(!1)}<div class="chips"><button data-abox="all" aria-pressed="${"all" === a}">Tümü</button>${[1, 2, 3, 4, 5].map((t) => `<button data-abox="${t}" aria-pressed="${a === String(t)}">${t}</button>`).join("")}</div></div>`));
  const i = { nF: 22, boxes: boxInstances(e) };
  if (
    ("all" !== a && (i.sel = +a),
    (n += `<div class="neck">${neck(t.byPc, i)}</div>`),
    "all" !== a)
  ) {
    const i = e.find((t) => t.num === +a);
    i &&
      (n += `<div class="boxview">${boxDiagram(t, i)}<div class="info"><p><b>Pozisyon ${i.num}</b></p><p>${0 === i.minF ? "Açık tellerden" : i.minF + ". perdeden"} ${i.maxF}. perdeye kadar.</p><p class="hint">Kökten başlayıp yukarı çık, en üst sesten geri in. Her sesi ayrı vur; sonra aynı pozisyonda pentatonikle karıştır.</p><div class="actions"><button class="ghost" id="arpPlay">Arpeji çal</button></div></div></div>`);
  } else
    n +=
      '<div class="actions" style="margin-top:12px"><button class="ghost" id="arpPlay">Arpeji çal</button></div>';
  return (
    (n +=
      '<p class="hint">Pozisyon numaraları Gamlar sekmesindeki kutularla aynıdır; aynı bölgede gamı ve arpeji birlikte görürsün. Akor tipini değiştirince (örneğin 7 ya da m7) arpej de değişir.</p>'),
    n
  );
}
const STRUMS = [
    {
      n: "Dörtlük aşağı",
      spb: 2,
      p: "D-D-D-D-",
      tip: 'En temel kalıp. Her vuruşta bir aşağı; elini her "ve"de havada yukarı getir.',
    },
    {
      n: "Sekizlik",
      spb: 2,
      p: "DUDUDUDU",
      tip: 'Vuruşlarda aşağı, "ve"lerde yukarı. El hiç durmadan sallanır.',
    },
    {
      n: "Pop klasik",
      spb: 2,
      p: "D-DU-UDU",
      tip: "Yüzlerce şarkının kalıbı. Boş yerlerde elin yine hareket eder ama tellere değmez.",
    },
    {
      n: "Rock sekizlik",
      spb: 2,
      p: "DDDDDDDD",
      tip: "Hepsi aşağı. Power chord ve palm mute ile rock riffinin temeli.",
    },
    {
      n: "Reggae / ska",
      spb: 2,
      p: "-U-U-U-U",
      tip: 'Sadece "ve"lerde kısa yukarı vuruş; vuruştan hemen sonra teli sol elle sustur.',
    },
    {
      n: "Country (bas–akor)",
      spb: 2,
      p: "B-D-B-D-",
      tip: "Önce kökü bas tel olarak çal, sonra akoru; ikinci basta bir üst tele geç.",
    },
    {
      n: "Funk 16'lık",
      spb: 4,
      p: "D-xU-UD-xU-UDUxU",
      tip: '×: sol el telleri hafifçe tutar, sağ el vurur; perküsif "çak" sesi. El 16\'lıklarla hiç durmadan sallanır.',
    },
    {
      n: "6/8 balad",
      spb: 3,
      p: "D-UD-U",
      tip: "İkişer üçlük grup. Her grubun başı vurgulu.",
    },
    {
      n: "Vals 3/4",
      spb: 2,
      p: "B-D-D-",
      tip: 'Bir bas, iki akor: "bum-çak-çak".',
    },
    {
      n: "Shuffle",
      spb: 3,
      p: "D-UD-UD-UD-U",
      tip: "Üçlemenin 1. ve 3. vuruşu: uzun-kısa, sallanan his. Blues ile çok iyi gider.",
    },
    {
      n: "Aksak 9/8 (2+2+2+3)",
      spb: 1,
      bpm: 180,
      p: "D-DUDUD-U",
      acc: "101010100",
      grp: "101010100",
      tip: "Karşılama ve roman havası ölçüsü: üç kısa grup, sonra bir uzun grup. Her grubun başına aşağı vur ve vurgula. Tempo sekizlik notaya göre; 160–220 arası rahat çalınır.",
    },
    {
      n: "Aksak 7/8 (2+2+3)",
      spb: 1,
      bpm: 180,
      p: "D-DUD-U",
      acc: "1010100",
      grp: "1010100",
      tip: 'İki kısa, bir uzun grup: "bir-iki, bir-iki, bir-iki-üç". Son grup bir sekizlik uzundur; acele etme.',
    },
    {
      n: "Türk aksağı 5/8",
      spb: 1,
      bpm: 160,
      p: "D-D-U",
      acc: "10100",
      grp: "10100",
      tip: "Bir kısa, bir uzun grup (2+3). Uzun grubun sonundaki yukarı vuruş bir sonraki ölçüye köprü kurar.",
    },
    {
      n: "Curcuna 10/8",
      spb: 1,
      bpm: 180,
      p: "D-UD-D-D-U",
      acc: "1001010100",
      grp: "1001010100",
      tip: 'Uzun, kısa, kısa, uzun (3+2+2+3). Gruplar eşit değil; önce yüksek sesle "bir-iki-üç, bir-iki, bir-iki, bir-iki-üç" diye say.',
    },
    {
      n: "Zeybek 9/8 (ağır)",
      spb: 1,
      bpm: 100,
      p: "B-D-D-D--",
      acc: "101010100",
      grp: "101010100",
      tip: "Zeybeklerin ağır, ağırbaşlı ölçüsü. İlk vuruşta bas tel, sonra akor; tempo yavaş (sekizlik 90–120), son grup nefes gibi uzar.",
    },
  ],
  CNT = { 2: ["1", "&"], 3: ["1", "&", "a"], 4: ["1", "e", "&", "a"] };
function strumAt(t, e, a, n) {
  const i = Math.max(0, e - ctx.currentTime),
    r = t.map((t, e) => (t >= 0 ? e : -1)).filter((t) => t >= 0);
  ("D" === a ? r : r.slice(-4).reverse()).forEach((e, a) =>
    pluck(TUNING[e] + t[e], i + 0.011 * a, n),
  );
}
function strumChord() {
  if (st.sprog) {
    const t = JAM[st.jam];
    return jamChord(t, (rt.sbar || 0) % t.bars.length);
  }
  return chord();
}
const SP_SIG = {
    "4/4": [4, 2, 4],
    "3/4": [3, 2, 4],
    "6/8": [2, 3, 6],
    "12/8": [4, 3, 0],
    "5/8": [5, 1, 2],
    "7/8": [7, 1, 2],
    "9/8": [9, 1, 2],
    "10/8": [10, 1, 2],
  },
  SP_GRP = {
    "5/8": "10100",
    "7/8": "1010100",
    "9/8": "101010100",
    "10/8": "1001010100",
  },
  CNT6 = ["1", "·", "&", "·", "a", "·"];
let SP_LIST = null,
  SP_LP = !1,
  SP_DEL = null;
function spAll() {
  if (!SP_LIST) {
    try {
      SP_LIST = JSON.parse(localStorage.getItem("strumMine") || "[]") || [];
    } catch (t) {
      SP_LIST = [];
    }
    SP_LIST = SP_LIST.filter(
      (t) => t && t.id && SP_SIG[t.sig] && "string" == typeof t.cells,
    );
  }
  return SP_LIST;
}
function spStore() {
  try {
    localStorage.setItem("strumMine", JSON.stringify(spAll()));
  } catch (t) {}
}
function spSpb(t, e) {
  const a = SP_SIG[t];
  return 16 === e && a[2] ? a[2] : a[1];
}
function spCur() {
  if ("string" == typeof st.pat2) {
    const t = spAll().find((t) => "c:" + t.id === st.pat2);
    if (t) return t;
    st.pat2 = 0;
  }
  return null;
}
function curStrum() {
  const t = spCur();
  if (t) {
    const e = spSpb(t.sig, t.div),
      a = SP_GRP[t.sig];
    let n = null;
    return (
      a &&
        (n = [...a]
          .map((t) => t + (2 === e ? "0" : ""))
          .join("")
          .repeat(t.bars)),
      {
        n: t.n,
        spb: e,
        p: t.cells,
        acc: t.acc,
        grp: n,
        bar: SP_SIG[t.sig][0] * e,
        custom: t,
        tip: "",
      }
    );
  }
  const e = STRUMS[st.pat2] || STRUMS[0];
  return { ...e, bar: e.p.length };
}
function spResize(t, e, a, n) {
  const i = spSpb(t.sig, t.div),
    r = SP_SIG[t.sig][0] * i,
    s = spSpb(e, a),
    l = SP_SIG[e][0] * s;
  let o = "",
    d = "";
  for (let e = 0; e < n; e++)
    for (let a = 0; a < l; a++) {
      const n = (a / s) * i;
      let l = "-",
        c = "0";
      if (e < t.bars && Number.isInteger(n) && n < r) {
        const a = e * r + n;
        ((l = t.cells[a] || "-"), (c = t.acc[a] || "0"));
      }
      ((o += l), (d += c));
    }
  ((t.sig = e), (t.div = a), (t.bars = n), (t.cells = o), (t.acc = d));
}
function spNew(t) {
  const e = spAll();
  let a = 1;
  for (; e.some((t) => t.n === "Ritmim " + a);) a++;
  let n = {
    id: Date.now().toString(36),
    n: "Ritmim " + a,
    sig: "4/4",
    div: 8,
    bars: 1,
    cells: "--------",
    acc: "00000000",
    bpm: st.bpm,
  };
  if (t) {
    const e = t.p.length / t.spb;
    ((n.sig =
      1 === t.spb
        ? { 5: "5/8", 7: "7/8", 9: "9/8", 10: "10/8" }[t.p.length] || "9/8"
        : 3 === t.spb
          ? 2 === e
            ? "6/8"
            : "12/8"
          : 3 === e
            ? "3/4"
            : "4/4"),
      (n.div = 4 === t.spb ? 16 : 8),
      (n.cells = t.p),
      (n.acc = "0".repeat(t.p.length)),
      (n.n = t.n + " (kopya)"));
  }
  return (e.push(n), spStore(), (st.pat2 = "c:" + n.id), (rt.step = 0), n);
}
function strumSched(t) {
  const e = curStrum(),
    a = [...e.p],
    n = a.length;
  rt.step %= n;
  const i = voicings(strumChord())[0],
    r = rt.step,
    s = a[r],
    l = r % e.spb === 0,
    o = e.acc && "1" === e.acc[r];
  if (
    (st.sclick &&
      l &&
      click(t, r % e.bar === 0 ? 2 : e.grp ? ("1" === e.grp[r] ? 1 : -1) : 0),
    i)
  )
    if ("D" === s) strumAt(i.frets, t, "D", o ? 0.34 : l ? 0.24 : 0.17);
    else if ("U" === s) strumAt(i.frets, t, "U", o ? 0.26 : 0.14);
    else if ("x" === s)
      noiseHit(t, o ? 0.5 : 0.35, "bandpass", 2200, 0.045, 1.2);
    else if ("B" === s) {
      const e = i.frets.map((t, e) => (t >= 0 ? e : -1)).filter((t) => t >= 0),
        a = rt.bt && e.length > 1 ? e[1] : e[0];
      (pluck(
        TUNING[a] + i.frets[a],
        Math.max(0, t - ctx.currentTime),
        o ? 0.42 : 0.32,
      ),
        (rt.bt = !rt.bt));
    }
  (rt.queue.push({ t: t, slot: r }),
    (rt.next += 60 / st.bpm / e.spb),
    (rt.step = (rt.step + 1) % n),
    rt.step % e.bar === 0 &&
      ((rt.sbar = (rt.sbar || 0) + 1),
      st.sprog && rt.queue.push({ t: rt.next, sbar: rt.sbar })));
}
function spSym(t) {
  return "D" === t
    ? "↓"
    : "U" === t
      ? "↑"
      : "x" === t
        ? "×"
        : "B" === t
          ? "B"
          : "";
}
function strumUI(t) {
  const e = curStrum(),
    a = e.custom,
    n = [...e.p],
    i = 6 === e.spb ? CNT6 : CNT[e.spb];
  a && a.bpm !== st.bpm && ((a.bpm = st.bpm), spStore());
  let r = `<div class="chips" style="margin-bottom:8px">${STRUMS.map((t, e) => `<button data-pat2="${e}" aria-pressed="${st.pat2 === e}">${t.n}</button>`).join("")}</div>`;
  ((r += `<p class="pick-label" style="margin:0 0 6px">Kendi ritimlerin</p><div class="chips" style="margin-bottom:12px">${spAll()
    .map(
      (t) =>
        `<button data-pat2="c:${t.id}" aria-pressed="${st.pat2 === "c:" + t.id}">✎ ${t.n.replace(/</g, "&lt;")}</button>`,
    )
    .join(
      "",
    )}<button class="ghost" data-spnew="1">+ Kendi ritmim</button></div>`),
    (r += `<section class="card" style="margin-top:0"><div class="cardhead"><div><h2 class="sub">${e.n.replace(/</g, "&lt;")}</h2><p class="who" id="strumChord">${st.sprog ? `${nn(st.root)} tonunda ${JAM[st.jam].n}` : `Akor: ${t.sym}`}</p></div><button class="play" id="strumBtn">${"strum" === rt.on ? "Durdur" : PLAY_ICON + "Başlat"}</button></div>`));
  const s = Math.max(1, Math.round(n.length / e.bar)),
    l = e.bar <= 10 || e.bar % 2 ? e.bar : e.bar / 2;
  for (let t = 0; t < s; t++) {
    (s > 1 &&
      (r += `<p class="pick-label" style="margin:${t ? 10 : 2}px 0 2px">${t + 1}. ölçü</p>`),
      (r += `<div class="slots${a ? " sped" : ""}" style="grid-template-columns:repeat(${l},1fr)">`));
    for (let s = 0; s < e.bar; s++) {
      const l = t * e.bar + s,
        o = n[l],
        d = e.acc && "1" === e.acc[l];
      r += `<div class="slot${(e.grp ? "1" === e.grp[l] : l % e.spb === 0) ? " bt" : ""}${d ? " acc" : ""}" data-slot="${l}"${a ? ` data-sed="${l}" role="button" aria-label="${s + 1}. vuruş kutusu"` : ""}>${d ? "<i>&gt;</i>" : ""}<b>${spSym(o)}</b><small>${l % e.spb === 0 ? Math.floor(s / e.spb) + 1 : i[l % e.spb]}</small></div>`;
    }
    r += "</div>";
  }
  if (
    ((r += a
      ? '<p class="fd" style="margin-top:10px">Kutuya dokundukça sırayla değişir: boş → ↓ → ↑ → × → B. <b>Vurgu</b> için kutuya basılı tut; vurgulu vuruş daha kuvvetli çalar. Değişiklikler kendiliğinden kaydedilir, BPM de bu ritimle birlikte saklanır.</p>'
      : `<p class="fd" style="margin-top:10px">${e.tip}</p>`),
    (r += `<div class="actions" style="margin-top:6px"><button class="ghost" data-bpm="-5">−5</button><span class="who" style="align-self:center"><b id="bpmVal">${st.bpm}</b> BPM</span><button class="ghost" data-bpm="5">+5</button></div>`),
    (r += `<div class="chips" style="margin-top:10px"><button data-stog="sclick" aria-pressed="${st.sclick}">Metronom tıkı</button><button data-stog="sprog" aria-pressed="${st.sprog}">Eşlik ilerlemesiyle çal</button></div>`),
    a)
  ) {
    const t = SP_SIG[a.sig];
    ((r += `<div class="sped-set"><label class="knob" style="max-width:260px"><span>Ritmin adı</span><input type="text" maxlength="30" value="${a.n.replace(/"/g, "&quot;")}" data-spname="1"></label>`),
      (r += `<div class="row"><span class="pick-label" style="margin:0">Ölçü:</span><div class="seg">${Object.keys(
        SP_SIG,
      )
        .map(
          (t) =>
            `<button data-spsig="${t}" aria-pressed="${a.sig === t}">${t}</button>`,
        )
        .join("")}</div></div>`),
      (r += `<div class="row"><span class="pick-label" style="margin:0">Bölüm:</span><div class="seg"><button data-spdiv="8" aria-pressed="${8 === a.div}">8'lik</button><button data-spdiv="16" aria-pressed="${16 === a.div}" ${t[2] ? "" : "disabled"}>16'lık</button></div><span class="pick-label" style="margin:0 0 0 6px">Ölçü sayısı:</span><div class="seg">${[1, 2, 4].map((t) => `<button data-spbars="${t}" aria-pressed="${a.bars === t}">${t}</button>`).join("")}</div></div>`),
      (r += `<div class="actions" style="margin-top:4px"><button class="ghost" data-spclr="1">Temizle</button><button class="ghost" data-spdup="1">Kopyasını oluştur</button><button class="ghost${SP_DEL === a.id ? " danger" : ""}" data-spdel="1">${SP_DEL === a.id ? "Emin misin? Sil" : "Ritmi sil"}</button></div></div>`));
  } else
    r +=
      '<div class="actions" style="margin-top:10px"><button class="ghost" data-spcopy="1">Bu kalıbı kopyala ve düzenle</button></div>';
  return (
    (r += "</section>"),
    (r +=
      '<p class="hint">↓ aşağı, ↑ yukarı, × susturulmuş vuruş, B bas tel. Altın kural: el bir sarkaç gibi hiç durmaz; vuruşlarda aşağı, "ve"lerde yukarı gider. Boş kutularda el yine hareket eder ama tellere değmez. Yavaş tempoda başla, kalıp oturunca hızlandır. "Eşlik ilerlemesiyle çal" açıkken akorlar Eşlik sekmesinde seçili ilerlemeye göre ölçü ölçü değişir.</p>'),
    r
  );
}
function spClick(t, e) {
  if (void 0 !== e.pat2 && String(e.pat2).startsWith("c:")) {
    ((st.pat2 = e.pat2), (rt.step = 0), (SP_DEL = null));
    const t = spCur();
    return (t && t.bpm && (st.bpm = t.bpm), !0);
  }
  if (e.spnew) return (spNew(), (SP_DEL = null), !0);
  if (e.spcopy) return (spNew(curStrum()), !0);
  const a = spCur();
  if (!a) return !1;
  if (void 0 !== e.sed) {
    if (SP_LP) return ((SP_LP = !1), "stop");
    const n = +e.sed,
      i = "-DUxB",
      r = a.cells[n] || "-",
      s = i[(i.indexOf(r) + 1) % i.length];
    ((a.cells = a.cells.slice(0, n) + s + a.cells.slice(n + 1)), spStore());
    const l = t.querySelector("b");
    return (l && (l.textContent = spSym(s)), "stop");
  }
  if (e.spsig) {
    const t = SP_SIG[e.spsig];
    return (
      spResize(a, e.spsig, t[2] ? a.div : 8, a.bars),
      spStore(),
      (rt.step = 0),
      !0
    );
  }
  if (e.spdiv)
    return (spResize(a, a.sig, +e.spdiv, a.bars), spStore(), (rt.step = 0), !0);
  if (e.spbars)
    return (spResize(a, a.sig, a.div, +e.spbars), spStore(), (rt.step = 0), !0);
  if (e.spclr)
    return (
      (a.cells = "-".repeat(a.cells.length)),
      (a.acc = "0".repeat(a.cells.length)),
      spStore(),
      !0
    );
  if (e.spdup) {
    const t = { ...a, id: Date.now().toString(36), n: a.n + " (kopya)" };
    return (spAll().push(t), spStore(), (st.pat2 = "c:" + t.id), !0);
  }
  return (
    !!e.spdel &&
    (SP_DEL !== a.id
      ? ((SP_DEL = a.id), !0)
      : ((SP_LIST = spAll().filter((t) => t.id !== a.id)),
        spStore(),
        (SP_DEL = null),
        (st.pat2 = 0),
        (rt.step = 0),
        !0))
  );
}
!(function () {
  let t = null,
    e = null;
  const a = () => {
    (t && clearTimeout(t), (t = null), (e = null));
  };
  (document.addEventListener("pointerdown", (n) => {
    const i = n.target.closest && n.target.closest("[data-sed]");
    i &&
      ((SP_LP = !1),
      a(),
      (e = i),
      (t = setTimeout(() => {
        const t = spCur();
        if (!t || !e) return;
        const n = +e.dataset.sed,
          i = "1" === t.acc[n] ? "0" : "1";
        ((t.acc = t.acc.slice(0, n) + i + t.acc.slice(n + 1)),
          spStore(),
          (SP_LP = !0),
          e.classList.toggle("acc", "1" === i));
        let r = e.querySelector("i");
        "1" !== i || r
          ? "0" === i && r && r.remove()
          : ((r = document.createElement("i")),
            (r.innerHTML = "&gt;"),
            e.prepend(r));
        try {
          navigator.vibrate && navigator.vibrate(20);
        } catch (t) {}
        a();
      }, 450)));
  }),
    ["pointerup", "pointercancel"].forEach((e) =>
      document.addEventListener(
        e,
        () => {
          t && a();
        },
        !0,
      ),
    ),
    document.addEventListener("contextmenu", (t) => {
      t.target.closest && t.target.closest("[data-sed]") && t.preventDefault();
    }),
    document.addEventListener("change", (t) => {
      const e = t.target;
      if (!e.dataset || !e.dataset.spname) return;
      const a = spCur();
      a && ((a.n = (e.value.trim() || a.n).slice(0, 30)), spStore(), render());
    }));
})();
const NAV = [
    {
      g: "akor",
      n: "Akorlar",
      d: "Basış, bulma, şekiller",
      items: [
        ["voicing", "Basışlar"],
        ["finder", "Akor bul"],
        ["shapes", "Akor haritası"],
        ["caged", "CAGED"],
        ["famous", "Ünlü akorlar"],
        ["sum", "Özet"],
      ],
    },
    {
      g: "teori",
      n: "Klavye ve teori",
      d: "Öğrenme bölümleri",
      items: [
        ["temel", "Temel müzik bilgisi"],
        ["neck", "Sap"],
        ["iv", "Aralıklar"],
        ["map", "Klavye haritası"],
        ["triad", "Triadlar"],
        ["gam", "Gamlar"],
        ["arp", "Arpejler"],
        ["cof", "Beşli çember"],
        ["imza", "Diyez ve bemoller"],
        ["yildiz", "Ton yıldızı"],
        ["armoni", "Armoni"],
      ],
    },
    {
      g: "cal",
      n: "Çalış",
      d: "Günlük plan, şarkı defteri, eşlik, akor geçişi, looper, dinle",
      items: [
        ["pratik", "Günlük pratik"],
        ["defter", "Şarkı defteri"],
        ["jam", "Eşlik"],
        ["strum", "Tıngırdatma"],
        ["gecis", "Akor geçişi"],
        ["ritim", "Ritim ve metronom"],
        ["hiz", "Hız antrenörü"],
        ["riff", "Riff çalışması"],
        ["looper", "Looper"],
        ["backing", "Backing track"],
        ["dinle", "Dinle"],
        ["fxlab", "Efekt laboratuvarı"],
      ],
    },
    {
      g: "arac",
      n: "Araçlar ve bakım",
      d: "Tuner, kapo, gitar ayarı",
      items: [
        ["tuner", "Tuner"],
        ["tun", "Akort düzeni ve kapo"],
        ["setup", "Gitar ayarı"],
      ],
    },
  ],
  LOGO_SVG =
    '<svg class="logo" viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" rx="22.5" fill="#1A2229"/><path d="M22 12Q50 6 78 12Q94 14 88 28Q76 58 58 85Q50 97 42 85Q24 58 12 28Q6 14 22 12Z M60 34a10 10 0 1 0 -20 0a10 10 0 1 0 20 0Z" fill-rule="evenodd" fill="#D39A22" transform="translate(50 50) scale(0.66) translate(-50 -50)"/></svg>',
  MENU_ICON =
    '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  WARN_ICON =
    '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2.5 18.5 17h-17z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M10 8v4.2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="10" cy="14.6" r="1.1" fill="currentColor"/></svg>';
function navFind(t) {
  for (const e of NAV)
    for (const [a, n] of e.items) if (a === t) return { g: e, n: n };
  return { g: NAV[0], n: NAV[0].items[0][1] };
}
function isAltTuning() {
  return "std" !== st.tun || st.capo > 0;
}
function tuningNotes() {
  return TUNINGS.find((t) => t.id === st.tun)
    .m.map((t) => SIMPLE[t % 12])
    .join(" ");
}
function shortTuning() {
  const t = TUNINGS.find((t) => t.id === st.tun);
  return (
    ("std" === st.tun ? "Standart" : t.n) + (st.capo ? `, kapo ${st.capo}` : "")
  );
}
function tuningText(t) {
  const e = TUNINGS.find((t) => t.id === st.tun);
  return (
    ("std" === st.tun
      ? t
        ? "standart (E A D G B E)"
        : "Akort düzeni standart (E A D G B E)"
      : t
        ? `${e.n} (${tuningNotes()})`
        : `Akort düzenin <b>${e.n}</b> (${tuningNotes()})`) +
    (st.capo
      ? t
        ? `, kapo ${st.capo}. perde`
        : `, kapo <b>${st.capo}. perdede</b>`
      : t
        ? ""
        : ", kapo yok") +
    "."
  );
}
function navOpen() {
  const t = navFind(st.tab).g.g;
  ((st.gopen = st.gopen || {}),
    "home" !== st.tab && (st.gopen[t] = !0),
    drawerRender(),
    document.body.classList.add("dopen"));
  const e = document.getElementById("drawer");
  e.setAttribute("aria-hidden", "false");
  const a =
    e.querySelector('[aria-current="page"]') || e.querySelector("button");
  a && a.focus();
}
function navClose() {
  if (isWide()) return void document.body.classList.remove("dopen");
  (document.body.classList.remove("dopen"),
    document.getElementById("drawer").setAttribute("aria-hidden", "true"));
  const t = document.querySelector(".menubtn");
  t && t.focus({ preventScroll: !0 });
}
const WIDE_MQ = window.matchMedia
  ? matchMedia("(min-width:1024px)")
  : { matches: !1, addEventListener() {} };
function isWide() {
  return !!WIDE_MQ.matches;
}
function sideSync(t) {
  const e = document.getElementById("drawer");
  if (e)
    if (isWide()) {
      if (t || e.dataset.tab !== st.tab || !e.innerHTML) {
        ((st.gopen = st.gopen || {}),
          "home" !== st.tab && (st.gopen[navFind(st.tab).g.g] = !0));
        const t = e.querySelector(".dbody"),
          a = t ? t.scrollTop : 0;
        drawerRender();
        const n = e.querySelector(".dbody");
        n && (n.scrollTop = a);
        const i = e.querySelector('[aria-current="page"]');
        if (i && n) {
          const t = i.getBoundingClientRect(),
            e = n.getBoundingClientRect();
          (t.top < e.top || t.bottom > e.bottom) &&
            i.scrollIntoView({ block: "nearest" });
        }
        e.dataset.tab = st.tab;
      }
      ((e.dataset.side = "1"), e.setAttribute("aria-hidden", "false"));
    } else
      e.dataset.side &&
        (delete e.dataset.side,
        delete e.dataset.tab,
        document.body.classList.contains("dopen") ||
          e.setAttribute("aria-hidden", "true"));
}
try {
  WIDE_MQ.addEventListener("change", () => {
    (document.body.classList.remove("dopen"), sideSync(!0), render());
  });
} catch (t) {}
function favRowUI() {
  let t =
    '<div class="dfavs"><div class="dfavhd"><b>Sık kullanılanlar</b><small>Üst çubukta görünür. Dokun: aç. Sürükle: sırala. ×: çıkar.</small></div><div class="dfavrow">';
  for (let e = 0; e < 3 - st.favs.length; e++)
    t +=
      '<button class="dfslot" data-favshow="1" aria-label="Kısayol ekle: bölümleri göster" title="Kısayol ekle">＋</button>';
  return (
    st.favs.forEach((e, a) => {
      t += `<span class="dfchip" data-fchip="${e}" tabindex="0" aria-label="${navFind(e).n}: ${a + 1}. sıra. Açmak için Enter, taşımak için sol ve sağ ok tuşları.">${FAV_ICON[e] || ""}<span>${favName(e)}</span><button class="dfx" data-funfav="${e}" aria-label="${navFind(e).n}: kısayollardan çıkar" title="Kısayollardan çıkar">×</button></span>`;
    }),
    t + "</div></div>"
  );
}
function drawerRender() {
  ((st.gopen = st.gopen || {}),
    (document.getElementById("drawer").innerHTML =
      `<div class="dhead"><button class="dbrand" data-dhome="1" aria-label="Ana sayfa" title="Ana sayfa">${LOGO_SVG}<b>mizrapp</b></button><button class="dclose" data-dclose="1" aria-label="Menüyü kapat">×</button></div><div class="dbody">${favRowUI()}${NAV.map(
        (t) =>
          `<div class="dgroup${st.gopen[t.g] ? " open" : ""}"><button class="dgbtn" data-dg="${t.g}" aria-expanded="${!!st.gopen[t.g]}"><span>${t.n}<small>${t.d}</small></span><i aria-hidden="true">›</i></button><div class="ditems">${t.items
            .map(([t, e]) => {
              const a = st.favs.includes(t),
                n = !a && st.favs.length >= 3;
              return `<div class="ditem"><button data-go="${t}"${st.tab === t ? ' aria-current="page"' : ""}>${e}</button><button class="dfav${a ? " on" : ""}${n ? " off" : ""}" data-fav="${t}" aria-pressed="${a}" aria-label="${e}: ${a ? "sık kullanılanlardan çıkar" : "sık kullanılanlara ekle"}" title="${a ? "Sık kullanılanlardan çıkar" : n ? "En fazla 3 kısayol" : "Sık kullanılanlara ekle"}">${a ? "✓" : "＋"}</button></div>`;
            })
            .join("")}</div></div>`,
      ).join(
        "",
      )}</div><div class="dset"><button class="dtheme" data-theme-next="1" aria-label="Görünüm: ${THEME_HINT[st.theme]}. Değiştirmek için dokun.">${THEME_ICON[st.theme]}Görünüm: ${THEMES.find((t) => t[0] === st.theme)[1]}</button><button data-lefty="1" aria-pressed="${!!st.lefty}">Solak modu: ${st.lefty ? "açık" : "kapalı"}</button><button data-wake="1" aria-pressed="${!1 !== st.wake}">Ekranı açık tut: ${!1 !== st.wake ? "açık" : "kapalı"}</button><button data-startpg="1" aria-label="Açılışta: ${"home" === st.startPg ? "ana sayfa" : "kaldığım yer"}. Değiştirmek için dokun.">Açılışta: ${"home" === st.startPg ? "Ana sayfa" : "Kaldığım yer"}</button>${canInstall() ? '<button data-inst="1">📲 Ana ekrana ekle</button>' : ""}<button data-bk="out">⬇ Yedeğini indir</button><button data-bk="in">⬆ Yedeği geri yükle</button></div><div class="dfoot"><small>Mizrapp 0.21.2</small><button data-about="1">Hakkında</button></div>`));
}
function tuAuto() {
  if ("tuner" !== st.tab || tu.on || tu.userOff || tu.autoBusy) return;
  tu.autoBusy = !0;
  const t = () => {
    ((tu.autoBusy = !1),
      "tuner" !== st.tab || tu.on || tu.userOff || tuStart());
  };
  try {
    navigator.permissions
      .query({ name: "microphone" })
      .then((e) => {
        "denied" !== e.state ? t() : (tu.autoBusy = !1);
      })
      .catch(t);
  } catch (e) {
    t();
  }
}
function goTab(t, e) {
  if (
    ((st.tab = t),
    qzStop(),
    "tuner" !== t && tu.on && !tuIntoMode() && tuStop(),
    render(),
    "tuner" !== t ? (tu.userOff = !1) : tuAuto(),
    e)
  )
    return void window.scrollTo({ top: 0, behavior: "auto" });
  const a = document.getElementById("tabTop");
  a && a.scrollIntoView({ behavior: "smooth", block: "start" });
}
function remLoad() {
  try {
    return JSON.parse(localStorage.getItem("tunRemind") || "{}") || {};
  } catch (t) {
    return {};
  }
}
function remSave(t) {
  try {
    localStorage.setItem("tunRemind", JSON.stringify(t));
  } catch (t) {}
}
let remLast = 0;
function remKey() {
  return st.tun + "|" + st.capo;
}
function remDue() {
  if (!isAltTuning()) return !1;
  const t = remLoad();
  if (t.off === remKey()) return !1;
  const e = "1h" === t.every ? 36e5 : 18e4;
  return Date.now() - remLast >= e;
}
function remShow() {
  const t = remLoad(),
    e = document.getElementById("rem");
  ((e.innerHTML = `<h2 id="remT">Akort düzenini kontrol et</h2><p>${tuningText(!1)} Gitarın bu şekilde akortlu değilse akorlar ve gamlar yanlış görünür.</p>\n  <div class="rbtns"><button class="prim" data-rem="ok">Tamam, böyle çalıyorum</button><button data-rem="reset">Standarda dön (E A D G B E, kapo yok)</button><button data-rem="3m"${"1h" !== t.every ? ' aria-pressed="true"' : ""}>3 dakikada bir hatırlat</button><button data-rem="1h"${"1h" === t.every ? ' aria-pressed="true"' : ""}>Saatte bir hatırlat</button><button data-rem="off">Bu düzen için bir daha hatırlatma</button></div>`),
    document.getElementById("remBg").classList.add("on"),
    (remLast = Date.now()));
  const a = e.querySelector(".prim");
  a && a.focus();
}
function remHide() {
  document.getElementById("remBg").classList.remove("on");
}
function resetTuning() {
  ((st.tun = "std"), (st.capo = 0), applyTuning());
}
var INST = null;
function isStandalone() {
  try {
    return (
      navigator.standalone ||
      matchMedia("(display-mode: standalone)").matches ||
      matchMedia("(display-mode: fullscreen)").matches ||
      document.referrer.startsWith("android-app://")
    );
  } catch (t) {
    return !1;
  }
}
function canInstall() {
  return !isStandalone() && (!!INST || isIOS());
}
function doInstall() {
  if (INST) {
    const t = INST;
    return (
      (INST = null),
      t.prompt(),
      void t.userChoice
        .then((t) => {
          (toast(
            t && "accepted" === t.outcome
              ? "Mizrapp ana ekrana ekleniyor"
              : "Daha sonra menüden ekleyebilirsin",
          ),
            drawerRender());
        })
        .catch(() => {})
    );
  }
  isIOS() && iosHint(!0);
}
function updShow() {
  if (document.getElementById("upbar")) return;
  const t = document.createElement("div");
  ((t.id = "upbar"),
    (t.className = "upbar"),
    t.setAttribute("role", "status"),
    (t.innerHTML =
      '<span>Mizrapp\'in yeni sürümü hazır.</span><button data-upd="go">Yenile</button><button data-upd="x" aria-label="Kapat">×</button>'),
    t.addEventListener("click", (e) => {
      const a = e.target.closest("button");
      if (a)
        if ("go" === a.dataset.upd) {
          if (
            "function" == typeof wakeWant &&
            ((void 0 !== RF && RF.on) ||
              rt.on ||
              tu.on ||
              (LP.state && "idle" !== LP.state)) &&
            !window.confirm(
              "Çalan ses ve kaydedilmemiş döngü durur. Yenilensin mi?",
            )
          )
            return;
          location.reload();
        } else t.remove();
    }),
    document.body.appendChild(t));
}
(window.addEventListener("beforeinstallprompt", (t) => {
  (t.preventDefault(), (INST = t));
  try {
    drawerRender();
  } catch (t) {}
}),
  window.addEventListener("appinstalled", () => {
    INST = null;
    try {
      drawerRender();
    } catch (t) {}
    toast("Mizrapp ana ekrana eklendi");
  }),
  "serviceWorker" in navigator &&
    /^https?:$/.test(location.protocol) &&
    window.addEventListener("load", () => {
      navigator.serviceWorker
        .register("sw.js")
        .then((t) => {
          const e = (t) => {
            t &&
              t.addEventListener("statechange", () => {
                ("installed" === t.state || "activated" === t.state) &&
                  navigator.serviceWorker.controller &&
                  WEBSW.had &&
                  updShow();
              });
          };
          ((WEBSW.had = !!navigator.serviceWorker.controller),
            t.installing && e(t.installing),
            t.addEventListener("updatefound", () => e(t.installing)),
            document.addEventListener("visibilitychange", () => {
              "visible" === document.visibilityState &&
                t.update().catch(() => {});
            }),
            setInterval(() => t.update().catch(() => {}), 36e5));
        })
        .catch(() => {});
    }));
var WEBSW = { had: !1 };
try {
  navigator.storage &&
    navigator.storage.persist &&
    navigator.storage
      .persisted()
      .then((t) => {
        t || navigator.storage.persist().catch(() => {});
      })
      .catch(() => {});
} catch (t) {}
const BK_KEYS = [
  "songs",
  "pracLog",
  "ui",
  "theme",
  "tuning",
  "tunRemind",
  "actFret",
  "setupLog",
  "setupNow",
  "ctLog",
  "spdLog",
  "fxlab",
  "strumMine",
  "harmDone",
  "riffUser",
  "riffLog",
  "jobCards",
  "guitars",
  "jcMig",
];
function bkOut() {
  const t = {};
  try {
    BK_KEYS.forEach((e) => {
      const a = localStorage.getItem(e);
      null !== a && (t[e] = a);
    });
  } catch (t) {}
  if (!Object.keys(t).length) return void toast("Yedeklenecek kayıt yok.");
  const e = new Date(),
    a = `mizrapp-yedek-${e.getFullYear() + "-" + String(e.getMonth() + 1).padStart(2, "0") + "-" + String(e.getDate()).padStart(2, "0")}.json`,
    n = JSON.stringify(
      { app: "mizrapp", v: "0.21.2", t: e.toISOString(), data: t },
      null,
      1,
    ),
    i = new Blob([n], { type: "application/json" });
  try {
    const t = new File([i], a, { type: "application/json" });
    if (isIOS() && navigator.canShare && navigator.canShare({ files: [t] }))
      return void navigator
        .share({ files: [t], title: "Mizrapp yedeği" })
        .catch(() => {});
  } catch (t) {}
  const r = document.createElement("a");
  ((r.href = URL.createObjectURL(i)),
    (r.download = a),
    document.body.appendChild(r),
    r.click(),
    setTimeout(() => {
      (URL.revokeObjectURL(r.href), r.remove());
    }, 2e3),
    toast("Yedek dosyası indirildi: " + a));
}
function bkIn() {
  const t = document.createElement("input");
  ((t.type = "file"),
    (t.accept = ".json,application/json"),
    (t.onchange = () => {
      const e = t.files && t.files[0];
      if (!e) return;
      const a = new FileReader();
      ((a.onload = () => {
        let t;
        try {
          t = JSON.parse(a.result);
        } catch (e) {
          t = null;
        }
        if (!t || "mizrapp" !== t.app || !t.data || "object" != typeof t.data)
          return void toast("Bu dosya bir Mizrapp yedeği değil.");
        const e = Object.keys(t.data).filter(
          (e) => BK_KEYS.includes(e) && "string" == typeof t.data[e],
        );
        if (!e.length) return void toast("Yedekte geri yüklenecek kayıt yok.");
        const n = t.t
          ? new Date(t.t).toLocaleDateString("tr-TR", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })
          : "";
        if (
          window.confirm(
            (n ? n + " tarihli " : "") +
              "yedek geri yüklensin mi? Bu cihazdaki ayarlar ve kayıtlar yedekteki hâliyle değiştirilecek.",
          )
        ) {
          try {
            e.forEach((e) => localStorage.setItem(e, t.data[e]));
          } catch (t) {
            return void toast(
              "Yedek yüklenemedi: tarayıcı kayda izin vermiyor.",
            );
          }
          (toast("Yedek yüklendi, uygulama yenileniyor…"),
            setTimeout(() => location.reload(), 700));
        }
      }),
        a.readAsText(e));
    }),
    t.click());
}
function playCurrent() {
  const t = voicings(chord());
  t[0] && strum(t[0].frets);
}
(document.getElementById("drawer").addEventListener("click", (t) => {
  const e = t.target.closest("button");
  if (!e) return;
  const a = e.dataset;
  if (a.dclose) navClose();
  else {
    if (a.themeNext) return (themeNext(), void drRe());
    if (a.favshow) return void favAddHint();
    if (a.fav) favToggle(a.fav, e);
    else if (a.funfav) favToggle(a.funfav);
    else {
      if (a.dhome) return (navClose(), void goTab("home", !0));
      if (a.bk) "out" === a.bk ? bkOut() : bkIn();
      else {
        if (a.inst) return (navClose(), void doInstall());
        if (a.about) return (navClose(), void aboutShow());
        if (a.lefty)
          return (
            (st.lefty = !st.lefty),
            applyLefty(),
            saveUI(),
            drawerRender(),
            render(),
            void toast(
              st.lefty
                ? "Solak modu açık: sap ve akor şemaları aynalandı"
                : "Solak modu kapalı",
            )
          );
        if (a.startpg)
          return (
            (st.startPg = "home" === st.startPg ? "last" : "home"),
            saveUI(),
            drawerRender(),
            "home" === st.tab && render(),
            void toast(
              "home" === st.startPg
                ? "Uygulama her açılışta ana sayfayla başlayacak"
                : "Uygulama kaldığın bölümde açılacak",
            )
          );
        if (a.wake)
          return (
            (st.wake = !1 === st.wake),
            saveUI(),
            drawerRender(),
            wakeSync(),
            void toast(
              !1 !== st.wake
                ? "Uygulama açıkken ekran açık kalacak"
                : "Ekran normal kararacak",
            )
          );
        if (a.dg) {
          ((st.gopen = st.gopen || {}), (st.gopen[a.dg] = !st.gopen[a.dg]));
          {
            const t = document.querySelector("#drawer .dbody"),
              e = t ? t.scrollTop : 0;
            drawerRender();
            const a = document.querySelector("#drawer .dbody");
            a && (a.scrollTop = e);
          }
          const t = document.querySelector(`[data-dg="${a.dg}"]`);
          return void (t && t.focus());
        }
        a.go && (navClose(), goTab(a.go, !0));
      }
    }
  }
}),
  document.getElementById("drawerBg").addEventListener("click", navClose),
  (function () {
    let t = null;
    const e = document.getElementById("drawer");
    (e.addEventListener("pointerdown", (e) => {
      const a = e.target.closest(".dfchip");
      if (!a || e.target.closest(".dfx")) return;
      const n = [...a.parentElement.querySelectorAll(".dfchip")];
      t = {
        c: a,
        id: a.dataset.fchip,
        x0: e.clientX,
        moved: !1,
        cs: n.map((t) => {
          const e = t.getBoundingClientRect();
          return [t.dataset.fchip, e.left + e.width / 2];
        }),
      };
      try {
        a.setPointerCapture(e.pointerId);
      } catch (t) {}
    }),
      e.addEventListener("pointermove", (e) => {
        if (!t) return;
        const a = e.clientX - t.x0;
        (!t.moved && Math.abs(a) < 6) ||
          ((t.moved = !0),
          t.c.classList.add("drag"),
          (t.c.style.transform = `translateX(${a}px)`));
      }));
    const a = (e) => {
      if (!t) return;
      const a = t;
      if (
        ((t = null),
        a.c.classList.remove("drag"),
        (a.c.style.transform = ""),
        !a.moved)
      )
        return void ("pointerup" === e.type && (navClose(), goTab(a.id, !0)));
      const n = a.cs.find((t) => t[0] === a.id)[1] + (e.clientX - a.x0);
      favMove(a.id, a.cs.filter((t) => t[0] !== a.id && t[1] < n).length);
    };
    (e.addEventListener("pointerup", a),
      e.addEventListener("pointercancel", a),
      e.addEventListener("keydown", (t) => {
        const e = t.target.closest && t.target.closest(".dfchip");
        if (e && "Enter" === t.key && t.target === e)
          return (
            t.preventDefault(),
            navClose(),
            void goTab(e.dataset.fchip, !0)
          );
        if (!e || ("ArrowLeft" !== t.key && "ArrowRight" !== t.key)) return;
        t.preventDefault();
        const a = e.dataset.fchip;
        favMove(a, st.favs.indexOf(a) + ("ArrowLeft" === t.key ? -1 : 1));
        const n = document.querySelector(`#drawer [data-fchip="${a}"]`);
        n && n.focus();
      }));
  })(),
  document.addEventListener("keydown", (t) => {
    if ("Escape" === t.key) {
      const t = document.getElementById("aboutBg");
      if (t && t.classList.contains("on")) return void aboutHide();
      document.body.classList.contains("dopen")
        ? navClose()
        : document.getElementById("remBg").classList.contains("on") &&
          remHide();
    }
  }),
  document.getElementById("rem").addEventListener("click", (t) => {
    const e = t.target.closest("button");
    if (!e) return;
    const a = e.dataset.rem,
      n = remLoad();
    ("3m" === a || "1h" === a
      ? ((n.every = a), n.off === remKey() && delete n.off, remSave(n))
      : "off" === a
        ? ((n.off = remKey()), remSave(n))
        : "reset" === a && resetTuning(),
      remHide(),
      render());
  }),
  setInterval(() => {
    !remDue() ||
      document.getElementById("remBg").classList.contains("on") ||
      document.hidden ||
      remShow();
  }, 15e3),
  document.getElementById("app").addEventListener(
    "click",
    (t) => {
      ((NAVPREV = {
        tab: st.tab,
        y: window.scrollY,
        home: !!t.target.closest("[data-home],[data-quick]"),
      }),
        setTimeout(() => {
          NAVPREV = null;
        }, 0));
    },
    !0,
  ),
  document.getElementById("app").addEventListener("click", (t) => {
    if (t.target.closest("[data-navback]") && st.back) {
      const t = st.back;
      return (
        (NAVPREV = null),
        (st.back = null),
        goTab(t.tab, !0),
        void window.scrollTo({ top: t.y || 0, behavior: "auto" })
      );
    }
    if (t.target.closest("input,label")) return;
    {
      const e = t.target.closest("[data-inv]");
      if (e) return ((st.inView = e.dataset.inv), saveUI(), void render());
    }
    {
      const e = t.target.closest("[data-drs],[data-drsk]");
      if (e) return void drsClick(e);
    }
    {
      const e = t.target.closest("[data-nkv]");
      if (e)
        return (
          nkTheory() ? (st.nkvT = e.dataset.nkv) : (st.nkvP = e.dataset.nkv),
          saveUI(),
          void render()
        );
    }
    let e = t.target.closest("[data-midi]");
    const a = t.target.closest(".shcell[data-play]");
    if (
      (a && !e && (e = a),
      e ||
        (e = t.target.closest(
          "button,[data-box],[data-key],[data-fc],[data-ftop],tr[data-row],tr[data-troot],tr[data-hkey],[data-ks],[data-dnalt],[data-tref],[data-sed],[data-ysn],[data-ysk],[data-cgs],[data-jcview],[data-jcgo],[data-tmn]",
        )),
      !e)
    )
      return;
    const n = e.dataset;
    if (n.lp || n.lpbpm || n.lpsig || n.lpbars || n.lptog)
      lpOnClick(e, n).then((t) => {
        !0 === t && render();
      });
    else {
      if ("gecis" === st.tab) {
        const t = ctClick(e, n);
        if ("stop" === t) return;
        if (t) return void render();
      }
      if ("gam" === st.tab) {
        const t = gkClick(e, n);
        if ("stop" === t) return;
        if (t) return (saveUI(), void render());
      }
      if (
        "hiz" === st.tab &&
        "gkPlay" !== e.id &&
        (n.gklab || n.gkm) &&
        gkClick(e, n)
      )
        return (saveUI(), void render());
      if ("hiz" === st.tab) {
        const t = spdClick(e, n);
        if ("stop" === t) return;
        if (t) return void render();
      }
      if ("backing" === st.tab) {
        const t = btClick(e, n);
        if ("stop" === t) return;
        if (t) return void render();
      }
      if ("strum" === st.tab) {
        const t = spClick(e, n);
        if ("stop" === t) return;
        if (t) return void render();
      }
      if ("dinle" === st.tab) {
        const t = dnClick(e, n);
        if ("stop" === t) return;
        if (t) return void render();
      }
      if ("armoni" === st.tab) {
        const t = hClick(e, n);
        if ("stop" === t) return;
        if (t) return void render();
      }
      if ("imza" === st.tab) {
        const t = imClick(e, n);
        if ("stop" === t) return;
        if (t) return void render();
      }
      if ("temel" === st.tab) {
        const t = tmClick(e, n);
        if ("stop" === t) return;
        if (t) return void render();
      }
      if ("yildiz" === st.tab) {
        const t = ysClick(e, n);
        if ("stop" === t) return;
        if (t) return void render();
      }
      if ("riff" === st.tab) {
        const t = rfClick(e, n);
        if ("stop" === t) return;
        if (t) return void render();
      }
      if ("pratik" === st.tab) {
        const t = prClick(e, n);
        if ("stop" === t) return;
        if (t) return void render();
      }
      if ("defter" === st.tab) {
        const t = sbClick(e, n);
        if ("stop" === t) return;
        if (t) return void render();
      }
      if ("setup" === st.tab && n.jcgo)
        return (
          (st.ss = "job"),
          (st.jcBackTo = null),
          "new" === n.jcgo
            ? jcNewCard(jcNewGuitar().id)
            : (st.jcCard = "list" === n.jcgo ? null : n.jcgo),
          saveUI(),
          render(),
          void window.scrollTo({ top: 0 })
        );
      if ("setup" === st.tab && n.jcret)
        return (
          (st.ss = "job"),
          (st.jcCard = st.jcBackTo),
          (st.jcBackTo = null),
          saveUI(),
          render(),
          void window.scrollTo({ top: 0 })
        );
      if ("setup" === st.tab && "job" === st.ss) {
        const t = jcClick(e, n);
        if ("stop" === t) return;
        if (t) return void render();
      }
      if ("caged" === st.tab && !n.cplay && (n.cgs || n.box)) {
        const t = n.cgs || "CAGED"[+n.box - 1];
        return ((st.cgSel = st.cgSel === t ? null : t), void render());
      }
      if ("finder" === st.tab && "note" === st.fmode) {
        const t = fnClick(e, n);
        if ("stop" === t) return;
        if (t) return void render();
      }
      if ("fxlab" === st.tab) {
        const t = fxClick(e, n);
        if ("stop" === t) return;
        if (t) return void render();
      }
      if (void 0 !== n.root) rootPick(+n.root) && (st.vi = 0);
      else if (n.type) ((st.type = n.type), (st.vi = 0), (st.rs = "all"));
      else if (n.tab)
        ((st.tab = n.tab),
          "map" !== n.tab && qzStop(),
          "tuner" !== n.tab
            ? (tu.on && tuStop(), (tu.userOff = !1))
            : tuAuto());
      else if (n.mode) st.mode = n.mode;
      else if (n.rs) ((st.rs = n.rs), (st.vi = 0));
      else {
        if (n.midi) return void pluck(+n.midi, 0);
        if (n.box)
          ("function" == typeof gkStop && gkStop(),
            (st.box =
              st.box === n.box && "off" !== n.box && "all" !== n.box
                ? "all"
                : n.box));
        else if (n.scale) st.scale = n.scale;
        else {
          if (n.key) {
            const [t, e] = n.key.split("|"),
              a = "maj" === t ? MAJ[+e] : MIN[+e];
            return (
              (st.key = { ...a, minor: "min" === t }),
              (st.root = { l: a.l, a: a.a }),
              (st.type = "maj" === t ? "maj" : "m"),
              (st.vi = 0),
              (st.rs = "all"),
              render(),
              void playCurrent()
            );
          }
          if (void 0 !== n.dia) {
            const t = window._dia[+n.dia];
            return (
              (st.root = t.note),
              (st.type = t.type),
              (st.vi = 0),
              (st.rs = "all"),
              render(),
              void playCurrent()
            );
          }
          if (n.row)
            ((st.type = n.row),
              (st.vi = 0),
              (st.rs = "all"),
              (st.tab = "voicing"));
          else {
            if (void 0 !== n.cplay)
              return void strum(window._shapes[+n.cplay].frets);
            if (void 0 !== n.ivs) {
              const t = +n.ivs,
                e = 48 + pcOf(st.root);
              return (
                pluck(e, 0),
                pluck(e + t, 0.55),
                pluck(e, 1.15),
                void pluck(e + t, 1.15)
              );
            }
            if (void 0 !== n.rstr) st.rstr = +n.rstr;
            else if (n.ihl) st.ihl = n.ihl;
            else if (n.ms) ((st.ms = n.ms), "quiz" !== n.ms && qzStop());
            else if (n.ntm) ((st.ntm = n.ntm), saveUI());
            else if (n.ntc) ((st.ntc = n.ntc), saveUI());
            else if (n.nta) ((st.nta = n.nta), saveUI());
            else if (n.refp) st.refp = +n.refp;
            else if (n.tq) st.tq = n.tq;
            else if (void 0 !== n.tset) st.tset = +n.tset;
            else if (n.fx) st.fx = Math.max(0, Math.min(12, st.fx + +n.fx));
            else if (void 0 !== n.pk) st.pk = +n.pk;
            else if (n.octm) st.octm = n.octm;
            else if (n.qm) ((st.qz.m = n.qm), (st.qz.show = !1));
            else {
              if (n.play)
                return void n.play
                  .split(",")
                  .forEach((t, e) => pluck(+t, 0.06 * e));
              if (n.hmstart)
                ((st.startPg = n.hmstart), saveUI(), isWide() && sideSync(!0));
              else {
                if (n.about) return void aboutShow();
                if (n.hmmore) {
                  if (((st.gopen = {}), (st.gopen[n.hmmore] = !0), isWide())) {
                    sideSync(!0);
                    const t = document.querySelector(
                      '#drawer [data-dg="' + n.hmmore + '"]',
                    );
                    t && t.scrollIntoView({ block: "start" });
                  } else
                    (drawerRender(),
                      document.body.classList.add("dopen"),
                      document
                        .getElementById("drawer")
                        .setAttribute("aria-hidden", "false"));
                  return;
                }
                if (n.gotab)
                  ((st.tab = n.gotab),
                    "tuner" !== n.gotab
                      ? (tu.on && tuStop(), (tu.userOff = !1))
                      : tuAuto(),
                    window.scrollTo(0, 0));
                else if ("qShow" === e.id) st.qz.show = !st.qz.show;
                else if ("qNext" === e.id) qzNext();
                else if ("qAuto" === e.id) {
                  if (!st.qz.auto) return void qzStart();
                  qzStop();
                } else {
                  if (void 0 !== n.fplay)
                    return void strum(FAMOUS[+n.fplay].fr);
                  if (void 0 !== n.fsel) {
                    const t = FAMOUS[+n.fsel];
                    ((st.root = { ...t.root }),
                      (st.type = t.type),
                      (st.rs = "all"),
                      (st.tab = "voicing"));
                    const e = voicings(chord()),
                      a = t.fr.join(",");
                    (e.some((t) => t.frets.join(",") === a) ||
                      e.unshift(pinV(t.fr)),
                      (st.vi = Math.max(
                        0,
                        vPos(chord()).findIndex((t) => t.frets.join(",") === a),
                      )),
                      (st.viFix = !0),
                      window.scrollTo(0, 0));
                  } else if (void 0 !== n.jam)
                    ((st.jam = +n.jam),
                      (st.jscale = JAM[st.jam].sc),
                      (st.jbar = 0),
                      (rt.step = 0),
                      (rt.jb = 0));
                  else if (n.jscale) st.jscale = n.jscale;
                  else if (n.jtog) st[n.jtog] = !st[n.jtog];
                  else {
                    if (n.jbpm) return void setBpm(JAM[st.jam].bpm);
                    if ("jamBtn" === e.id)
                      return void ("jam" === rt.on ? stopRt() : startRt("jam"));
                    if (n.gointo)
                      return ((st.ss = "into"), void goTab("setup", !0));
                    if (n.a4) {
                      st.a4 = Math.max(430, Math.min(450, st.a4 + +n.a4));
                      const t = document.getElementById("tuA4");
                      return void (t && (t.textContent = st.a4));
                    }
                    if (void 0 !== n.tsave && tu.cur) {
                      const t = +n.tsave;
                      return (
                        (st.su["in_" + t] = tu.cur.cents.toFixed(1)),
                        saveSu(),
                        jcTunerSave(t, tu.cur.cents.toFixed(1)),
                        toast(
                          `${6 - t}. tel: ${tu.cur.cents.toFixed(1).replace(".", ",")} cent kaydedildi`,
                        ),
                        void render()
                      );
                    }
                    if (n.tuauto) ((st.tuAuto = !st.tuAuto), (tu.si = -2));
                    else if (n.tuhead) st.tuHead = n.tuhead;
                    else if (n.tuding) st.tuDing = !st.tuDing;
                    else if (n.tuset) st.tuSet = !st.tuSet;
                    else if (n.tureset)
                      (tu.done.clear(),
                        (tu.si = -2),
                        (tu.okT = 0),
                        (tu.okDone = !1),
                        (tu.cur = null));
                    else {
                      if (
                        void 0 !== n.tref &&
                        "tuner" === st.tab &&
                        !st.tuAuto &&
                        st.tuSel !== +n.tref
                      ) {
                        ((st.tuSel = +n.tref), (tu.si = -2), render());
                        const t = BASE[+n.tref];
                        return void refTone(
                          (440 * Math.pow(2, (t - 69) / 12) * st.a4) / 440,
                          t,
                        );
                      }
                      if (void 0 !== n.tref) {
                        const t = BASE[+n.tref];
                        return void refTone(
                          (440 * Math.pow(2, (t - 69) / 12) * st.a4) / 440,
                          t,
                        );
                      }
                      if ("tuBtn" === e.id) {
                        if (!tu.on) return ((tu.userOff = !1), void tuStart());
                        (tuStop(), (tu.userOff = !0));
                      } else if (n.ss) st.ss = n.ss;
                      else if (n.gt) {
                        const e = GT[n.gt];
                        if (e) {
                          ((st.gt = n.gt),
                            (st.af = e.af),
                            (st.rad = e.rad),
                            (st.scl = e.scl),
                            (st.pu = { ...e.pu }));
                          try {
                            localStorage.setItem("actFret", st.af);
                          } catch (t) {}
                          "setup" !== st.tab && (st.tab = "setup");
                        }
                      } else if (n.rad) st.rad = n.rad;
                      else if (n.scl) st.scl = +n.scl;
                      else if (n.put) {
                        const [t, e] = n.put.split("|");
                        st.pu[t] = e;
                      } else if ("logSave" === e.id) {
                        const t = loadLog(),
                          e =
                            (document.getElementById("su-note") || {}).value ||
                            "",
                          a = new Date();
                        (t.push({
                          d: a.toLocaleDateString("tr-TR"),
                          gt: st.gt,
                          v: { ...st.su },
                          n: e,
                        }),
                          saveLog(t.slice(-30)));
                      } else if ("logClear" === e.id) saveLog([]);
                      else {
                        if (n.home)
                          return (
                            (st.tab = "home"),
                            qzStop(),
                            tu.on && tuStop(),
                            render(),
                            void window.scrollTo({ top: 0, behavior: "auto" })
                          );
                        if (n.quick)
                          return void (st.tab === n.quick && QUICK.has(n.quick)
                            ? goTab(
                                st.baseTab && !QUICK.has(st.baseTab)
                                  ? st.baseTab
                                  : "voicing",
                                !0,
                              )
                            : goTab(n.quick, !0));
                        if (n.drawer) return void navOpen();
                        if (n.resettun) resetTuning();
                        else if (n.fc) {
                          const [t, e] = n.fc.split("|").map(Number);
                          ((st.fd[t] = st.fd[t] === e ? -1 : e),
                            st.fd[t] >= 0 && pluck(TUNING[t] + e, 0));
                        } else if (void 0 !== n.ftop) {
                          const t = +n.ftop,
                            e = st.fd[t];
                          ((st.fd[t] = e > 0 ? -1 : -1 === e ? 0 : -1),
                            0 === st.fd[t] && pluck(TUNING[t], 0));
                        } else if (n.fs)
                          st.fs = Math.max(1, Math.min(18, st.fs + +n.fs));
                        else if ("fClear" === e.id)
                          st.fd = [-1, -1, -1, -1, -1, -1];
                        else {
                          if ("fPlay" === e.id) return void strum(st.fd);
                          if ("fSel" === e.id) {
                            const t = identify(st.fd),
                              e = t.res[0];
                            if (e) {
                              ((st.root = rootPref(e.r)),
                                (st.type = e.T.id),
                                (st.rs = "all"),
                                (st.tab = "voicing"));
                              const a = voicings(chord()),
                                n = st.fd.join(",");
                              (a.some((t) => t.frets.join(",") === n) ||
                                e.r !== t.bass ||
                                a.unshift(pinV([...st.fd])),
                                (st.viFix = !0),
                                (st.vi = Math.max(
                                  0,
                                  vPos(chord()).findIndex(
                                    (t) => t.frets.join(",") === n,
                                  ),
                                )),
                                window.scrollTo(0, 0));
                            }
                          } else if (n.themeNext) themeNext();
                          else {
                            if (n.favadd) return void favAddHint();
                            if (n.af) {
                              st.af = n.af;
                              try {
                                localStorage.setItem("actFret", n.af);
                              } catch (t) {}
                            } else if (n.fmode) st.fmode = n.fmode;
                            else if (n.gv) (gkStop(), (st.gv = n.gv));
                            else if (n.ks) (gkStop(), (st.ks = n.ks));
                            else if (void 0 !== n.troot) {
                              const [t, e] = n.troot.split(",").map(Number);
                              st.root = { l: t, a: e };
                            } else if (n.fex)
                              ((st.fd = n.fex.split(",").map(Number)), fitFs());
                            else {
                              if ("ysPlay" === e.id)
                                return void playRun(window._ys || []);
                              if (n.ycmp) {
                                const t =
                                  40 +
                                  ((((pcOf(st.root) - 40) % 12) + 12) % 12);
                                return void (
                                  "maj" === n.ycmp
                                    ? [0, 2, 4, 5, 7, 9, 11, 12]
                                    : "harm" === n.ycmp
                                      ? [0, 2, 3, 5, 7, 8, 11, 12]
                                      : [0, 2, 3, 5, 7, 8, 10, 12]
                                ).forEach((e, a) => pluck(t + e, 0.22 * a));
                              }
                              if (n.shm) st.shm = n.shm;
                              else if (n.tun)
                                ((st.tun = n.tun),
                                  applyTuning(),
                                  (remLast = Date.now()));
                              else if (n.capo)
                                ((st.capo = Math.max(
                                  0,
                                  Math.min(9, st.capo + +n.capo),
                                )),
                                  applyTuning(),
                                  (remLast = Date.now()));
                              else if (n.remset) {
                                const t = remLoad();
                                ("off" === n.remset
                                  ? (t.off = remKey())
                                  : ((t.every = n.remset),
                                    t.off === remKey() && delete t.off),
                                  remSave(t));
                              } else if (n.abox) st.abox = n.abox;
                              else {
                                if ("arpPlay" === e.id) {
                                  const t = window._arps || [],
                                    e =
                                      st.abox && "all" !== st.abox
                                        ? t.find((t) => t.num === +st.abox)
                                        : t.find((t) => t.minF <= 5) || t[0];
                                  return void (
                                    e && playRun(e.notes.map((t) => t.p))
                                  );
                                }
                                if (void 0 !== n.pat2) {
                                  ((st.pat2 = +n.pat2),
                                    (rt.step = 0),
                                    (SP_DEL = null));
                                  const t = STRUMS[st.pat2];
                                  t && t.bpm && setBpm(t.bpm);
                                } else if (n.stog) st[n.stog] = !st[n.stog];
                                else {
                                  if ("strumBtn" === e.id)
                                    return void ("strum" === rt.on
                                      ? stopRt()
                                      : startRt("strum"));
                                  if (n.vnav)
                                    st.vi = Math.max(0, st.vi + +n.vnav);
                                  else {
                                    if (n.bpm)
                                      return void setBpm(st.bpm + +n.bpm);
                                    if (n.sig)
                                      ((st.sig = n.sig), (rt.step = 0));
                                    else if (n.sub)
                                      ((st.sub = +n.sub), (rt.step = 0));
                                    else if (void 0 !== n.pat)
                                      ((st.pat = +n.pat), (rt.step = 0));
                                    else {
                                      if ("metBtn" === e.id)
                                        return void ("met" === rt.on
                                          ? stopRt()
                                          : startRt("met"));
                                      if ("drumBtn" === e.id)
                                        return void ("drum" === rt.on
                                          ? stopRt()
                                          : startRt("drum"));
                                      if ("stopRt" === e.id)
                                        return void stopRt();
                                      if ("tap" === e.id) {
                                        const t = performance.now();
                                        return (
                                          rt.taps.length &&
                                            t - rt.taps[rt.taps.length - 1] >
                                              2e3 &&
                                            (rt.taps = []),
                                          rt.taps.push(t),
                                          (rt.taps = rt.taps.slice(-5)),
                                          void (
                                            rt.taps.length >= 2 &&
                                            setBpm(
                                              6e4 /
                                                ((rt.taps[rt.taps.length - 1] -
                                                  rt.taps[0]) /
                                                  (rt.taps.length - 1)),
                                            )
                                          )
                                        );
                                      }
                                      if ("prev" === e.id)
                                        st.vi = Math.max(0, st.vi - 1);
                                      else if ("next" === e.id) st.vi++;
                                      else {
                                        if ("playBtn" === e.id)
                                          return void (
                                            window._v && strum(window._v.frets)
                                          );
                                        if ("boxPlay" === e.id)
                                          return void playRun(
                                            window._boxes
                                              .find((t) => t.num === +st.box)
                                              .notes.map((t) => t.p),
                                          );
                                        if ("scalePlay" === e.id)
                                          return void playRun(
                                            window._boxes
                                              .find((t) => 1 === t.num)
                                              .notes.map((t) => t.p),
                                          );
                                        if ("relScale" === e.id) {
                                          const t = SCALES[st.scale].rel;
                                          ((st.root = spell(
                                            st.root,
                                            t[1],
                                            t[2],
                                          )),
                                            (st.scale = t[0]));
                                        } else {
                                          if ("toArmoni" === e.id)
                                            return void goTab("armoni", !0);
                                          if ("toYildiz" === e.id) {
                                            if (!st.key.minor) {
                                              const t = MAJ.findIndex(
                                                (t) => pcOf(t) === pcOf(st.key),
                                              );
                                              t >= 0 &&
                                                ((st.ysKey = t),
                                                (st.ysChord = null),
                                                (st.ysMode = "key"));
                                            }
                                            return void goTab("yildiz", !0);
                                          }
                                          if ("toImza" === e.id) {
                                            const t = pcOf(st.key),
                                              e = IM_KEYS.findIndex(
                                                (t) =>
                                                  t.l === st.key.l &&
                                                  t.a === st.key.a,
                                              ),
                                              a =
                                                e >= 0
                                                  ? e
                                                  : IM_KEYS.findIndex(
                                                      (e) => pcOf(e) === t,
                                                    );
                                            return (
                                              !st.key.minor &&
                                                a >= 0 &&
                                                (st.imKey = a),
                                              void goTab("imza", !0)
                                            );
                                          }
                                          if ("keyPenta" !== e.id) return;
                                          ((st.root = {
                                            l: st.key.l,
                                            a: st.key.a,
                                          }),
                                            (st.scale = st.key.minor
                                              ? "minp"
                                              : "majp"),
                                            (st.tab = "gam"),
                                            (st.box = "all"));
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
      render();
    }
  }));
const STATS_TOKEN = "";
function statsInit() {
  try {
    return void location.hostname;
  } catch (t) {}
}
const TERMS_VER = 1,
  TERMS_GATE = !1;
function termsOk() {
  try {
    const t = JSON.parse(localStorage.getItem("terms") || "null");
    return !!t && 1 === t.v;
  } catch (t) {
    return !1;
  }
}
function termsShow() {
  let t = document.getElementById("termsBg");
  (t ||
    ((t = document.createElement("div")),
    (t.id = "termsBg"),
    (t.className = "rem-bg terms-bg"),
    document.body.appendChild(t)),
    (t.innerHTML = `<div class="rem about terms" role="dialog" aria-modal="true" aria-labelledby="termsT">\n    <div class="ahead">${LOGO_SVG}<h2 id="termsT">Mizrapp'a hoş geldin</h2></div>\n    <p>Mizrapp'ın kodu, içeriği, adı ve logosu <b>Burak Akovalı</b>'ya aittir. Uygulamayı kendi gitar çalışman için kullanabilirsin; kopyalayamaz, çoğaltamaz ve başka bir yerde yayımlayamazsın.</p>\n    <p>Mikrofon sesi cihazından çıkmaz. Kaç kişinin kullandığını görmek için çerez kullanmayan, seni tanımayan bir ziyaret sayacı kullanılır.</p>\n    <label class="tchk"><input type="checkbox" id="termsChk"><span><a href="kosullar.html" target="_blank" rel="noopener">Kullanım koşulları</a>'nı ve <a href="gizlilik.html" target="_blank" rel="noopener">Gizlilik politikası</a>'nı okudum, kabul ediyorum.</span></label>\n    <button class="play tgo" id="termsGo" disabled>Kabul et ve başla</button></div>`),
    t.classList.add("on"),
    document.body.classList.add("tlock"));
  const e = t.querySelector("#termsChk"),
    a = t.querySelector("#termsGo");
  (e.addEventListener("change", () => {
    a.disabled = !e.checked;
  }),
    a.addEventListener("click", () => {
      if (!e.checked) return;
      try {
        localStorage.setItem(
          "terms",
          JSON.stringify({ v: 1, t: new Date().toISOString() }),
        );
      } catch (t) {}
      (t.classList.remove("on"), document.body.classList.remove("tlock"));
      const a = document.querySelector(".navhome");
      a && a.focus({ preventScroll: !0 });
    }),
    setTimeout(() => e.focus(), 50));
}
function termsInit() {
  const t = /[?&]terms=show/.test(location.search);
  t && ((!t && termsOk()) || termsShow());
}
const FIRST_VISIT = !localStorage.getItem("ui");
(restoreUI(),
  quickSync(),
  (FIRST_VISIT || "home" === st.startPg) && (st.tab = "home"),
  applyLefty());
try {
  const t = new URLSearchParams(location.search).get("tab");
  t &&
    NAV.some((e) => e.items.some((e) => e[0] === t)) &&
    ((st.tab = t), history.replaceState(null, "", location.pathname));
} catch (t) {}
function isIOS() {
  return (
    /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    ("MacIntel" === navigator.platform && navigator.maxTouchPoints > 1)
  );
}
function iosHint(t) {
  const e =
    navigator.standalone || matchMedia("(display-mode: standalone)").matches;
  if (!t && (!isIOS() || e)) return;
  if (!t)
    try {
      if (localStorage.getItem("iosHint")) return;
    } catch (t) {}
  if (document.querySelector(".ioshint")) return;
  const a = document.createElement("div");
  ((a.className = "ioshint"),
    a.setAttribute("role", "dialog"),
    a.setAttribute("aria-label", "Ana ekrana ekle"),
    (a.innerHTML =
      '<div><b>Mizrapp\'ı uygulama gibi kullan</b><span>Safari’deki <svg viewBox="0 0 20 20" aria-label="Paylaş"><path d="M10 2.5v10M6.5 6 10 2.5 13.5 6" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 8.5H4.5v9h11v-9H14" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linejoin="round"/></svg> Paylaş düğmesine, sonra <b>Ana Ekrana Ekle</b>\'ye dokun. Tam ekran ve internetsiz çalışır.</span></div><button aria-label="Kapat">Tamam</button>'),
    (a.querySelector("button").onclick = () => {
      try {
        localStorage.setItem("iosHint", "1");
      } catch (t) {}
      a.remove();
    }),
    document.body.appendChild(a));
}
(applyTuning(),
  applyTheme(),
  render(),
  statsInit(),
  termsInit(),
  "tuner" === st.tab &&
    (tuAuto(),
    document.addEventListener(
      "pointerdown",
      () => {
        void 0 !== ctx && ctx && "running" !== ctx.state && ctx.resume();
      },
      { once: !0, capture: !0 },
    )),
  isAltTuning() && remLoad().off !== remKey() && setTimeout(remShow, 600),
  setTimeout(iosHint, 1500));
