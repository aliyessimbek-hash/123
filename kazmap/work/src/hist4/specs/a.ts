// KazMap №4 — sections 0–8 (hook → 1871 → Bismarck → 1914 → 1918 → Versailles → 1933 → 1936–39).
import { cues, Spec } from "../engine4";
import { BL18, F42, K, L, OB, OBT, PIC, WF } from "./common";

const map42 = (a: number, b?: number) => [
  { k: "reg" as const, id: "ussr41", color: K.su, a, b },
  { k: "reg" as const, id: "occ_n42", color: K.occ, a, b },
  { k: "reg" as const, id: "de41", color: K.de, a, b },
  { k: "reg" as const, id: "occ41", color: K.occ, a, b },
  { k: "reg" as const, id: "ax41", color: K.it, a, b, op: 0.85 },
  { k: "reg" as const, id: "uk", color: K.uk, a, b },
  { k: "reg" as const, id: "libya", color: K.it, a, b, op: 0.85 },
  { k: "reg" as const, id: "ax_eg42", color: K.occ, a, b },
  { k: "reg" as const, id: "egypt", color: K.uk, a, b, op: 0.55 },
  { k: "reg" as const, id: "nafr", color: K.vi, a, b, op: 0.7 },
  { k: "reg" as const, id: "kz", color: K.kz, a, b },
];

// 0. Hook — autumn 1942: Atlantic → Volga, Norway → Egypt; 8 May 1945; how close? it had come close once before.
export const s00 = (): Spec => {
  const { q, S } = cues(0);
  return {
    sec: 0,
    shots: [[S, 18, 48, 92], [q("Германия"), 14, 50, 70], [q("Неміс әскерлері"), 38, 46, 34], [q("Тарихта"), 16, 48, 88],
      [q("Бірақ"), 12, 51.5, 26], [q("Сонда"), 14, 50, 64], [q("бұған"), 10, 49, 30]],
    dates: [[S, "КҮЗ 1942"], [q("Бірақ"), "8 МАМЫР 1945"], [q("бұған"), "1918"]],
    els: [
      ...map42(S + 0.3, q("Бірақ") + 0.2),
      { k: "pulse", ll: [-4.5, 48.4], color: K.gold, a: q("Атлант"), b: q("Неміс әскерлері") },
      { k: "chip", ll: [-4.5, 48.4], text: "АТЛАНТ", dx: -40, dy: -70, a: q("Атлант") + 0.1, b: q("Неміс әскерлері") },
      { k: "pulse", ll: L.stal, color: K.gold, a: q("Еділ"), b: q("Неміс әскерлері") },
      { k: "chip", ll: L.stal, text: "ЕДІЛ", dy: -70, a: q("Еділ") + 0.1, b: q("Неміс әскерлері") },
      { k: "pulse", ll: [25.8, 70.6], color: K.gold, a: q("Норвегияның"), b: q("Неміс әскерлері") },
      { k: "chip", ll: [25.8, 70.6], text: "НОРВЕГИЯ", dy: 70, a: q("Норвегияның") + 0.1, b: q("Неміс әскерлері") },
      { k: "pulse", ll: L.alamein, color: K.gold, a: q("Мысыр"), b: q("Неміс әскерлері") },
      { k: "chip", ll: L.alamein, text: "МЫСЫР", dy: 70, a: q("Мысыр") + 0.1, b: q("Неміс әскерлері") },
      { k: "front", pts: F42, a: q("Неміс әскерлері"), d: 1.6, b: q("Тарихта") + 1 },
      { k: "icon", ll: [41.6, 44.2], g: "unit", color: K.de, size: 54, label: "КАВКАЗ", a: q("Кавказ"), b: q("Тарихта") + 0.5 },
      { k: "big", text: "1942", sub: "Еуропа тарихындағы ең үлкен аумақ", a: q("Тарихта") + 0.4, b: q("Бірақ") - 0.2, y: -300 },
      { k: "reg", id: "de45", color: K.de, a: q("Бірақ") + 0.2, b: q("Сонда") + 0.3, flash: q("сөзсіз") },
      { k: "arrow", pts: [[-1, 49.3], [4, 50.3], [9, 51.2], [11.6, 51.9]], color: K.uk, width: 14, a: q("Бірақ") + 0.4, d: 1.6, b: q("Сонда") },
      { k: "arrow", pts: [[23, 52.6], [18, 52.6], [14.5, 52.5]], color: K.su, width: 14, a: q("Бірақ") + 0.5, d: 1.6, b: q("Сонда") },
      { k: "chip", ll: L.berlin, text: "СӨЗСІЗ БЕРІЛУ", dy: -90, bg: "#F6F6F6", a: q("сөзсіз"), b: q("Сонда") },
      { k: "big", text: "ҚАНШАЛЫҚТЫ ЖАҚЫН?", sub: "Германия жеңіске", a: q("қаншалықты") - 0.2, b: q("Ең") - 0.1, y: -30 },
      { k: "reg", id: "de14", color: K.de, a: q("бұған") - 0.2 },
      { k: "front", pts: WF, color: "#fff", a: q("бұған") + 0.4, d: 1.0 },
      { k: "reg", id: "brest18", color: K.occ, a: q("жақындап"), op: 0.9 },
      { k: "chip", ll: [26, 54], text: "1918: ЖЕҢІСКЕ ЖАҚЫН", dy: -40, a: q("жақындап") + 0.3 },
      { k: "x", ll: [10.3, 51.0], size: 120, a: q("құлаған") },
    ],
  };
};

// 1. Today's road — Germany in the middle; France / Russia / Britain; two fronts; five obstacles: sea, sky, underground.
export const s01 = (): Spec => {
  const { q, S } = cues(1);
  return {
    sec: 1,
    shots: [[S, 10, 51, 30], [q("Германия Еуропаның"), 14, 51, 46], [q("Бүгін"), 14, 50, 40]],
    dates: [[S, "1871 — 1945"]],
    els: [
      { k: "reg", id: "de14", color: K.de, a: S + 0.2, flash: q("біртұтас") },
      { k: "pulse", ll: L.berlin, color: K.gold, a: q("ортасында"), b: q("Батысында") + 1 },
      { k: "reg", id: "fr14", color: K.fr, a: q("Франция") },
      { k: "reg", id: "ru14", color: K.su, a: q("Ресей") },
      { k: "reg", id: "uk14", color: K.uk, a: q("Британия") },
      { k: "arrow", pts: [[4.5, 48.8], [7.5, 49.8]], color: K.fr, width: 12, a: q("екі майданда"), d: 0.8, b: q("Бүгін") },
      { k: "arrow", pts: [[25, 52.5], [19, 52.4]], color: K.su, width: 12, a: q("екі майданда") + 0.2, d: 0.8, b: q("Бүгін") },
      { k: "chip", ll: [10.3, 51.1], text: "ЕКІ МАЙДАН", dy: -120, bg: "#F6F6F6", g: "question", a: q("майданда"), b: q("Бүгін") },
      { k: "reasons", items: OB, lit: 0, title: OBT, a: q("бес"), b: q("Әр кедергіні") + 3 },
      { k: "icon", ll: [2.0, 54.5], g: "fleet", size: 70, a: q("теңізде"), b: q("Әр кедергіні") + 0.5 },
      { k: "icon", ll: [4.5, 51.9], g: "plane", size: 70, bob: true, a: q("аспанда"), b: q("Әр кедергіні") + 0.5 },
      { k: "icon", ll: [44.5, 44.5], g: "oil", size: 70, a: q("жер астында"), b: q("Әр кедергіні") + 0.5 },
    ],
  };
};

// 2. Birth of the Empire — patchwork → Prussia → Denmark, Austria, France → Versailles 18.01.1871 → Bavaria keeps its army.
export const s02 = (): Spec => {
  const { q, S } = cues(2);
  return {
    sec: 2,
    shots: [[S, 10.5, 51, 20], [q("Даниямен"), 9, 51, 26], [q("Мың"), 4, 49.5, 14], [q("Француздар"), 6, 49.5, 20], [q("Бавария"), 11.4, 49.2, 12], [q("Сөйтіп"), 12, 50, 34]],
    dates: [[S, "1860-ЖЫЛДАР"], [q("Даниямен"), "1864"], [q("Австриямен"), "1866"], [q("Франциямен"), "1870"], [q("Мың"), "18 ҚАҢТАР 1871"]],
    els: [
      { k: "reg", id: "de71", color: K.de, hatch: true, a: S + 0.2, b: q("біріктірген") + 0.6 },
      { k: "chip", ll: [10.3, 50.6], text: "ОНДАҒАН ШАҒЫН МЕМЛЕКЕТ", dy: -40, bg: "#F6F6F6", a: q("ондаған"), b: q("біріктірген") },
      { k: "reg", id: "de71", color: K.de, grow: [13.4, 52.52], gd: 2.6, a: q("Пруссия.") },
      { k: "plate", ll: [13.4, 53.2], text: "ПРУССИЯ", a: q("Пруссия.") + 0.3, b: q("Мың") },
      { k: "icon", ll: [9.6, 55.0], g: "battle", size: 54, label: "ДАНИЯ", a: q("Даниямен"), b: q("Мың") },
      { k: "icon", ll: [15.5, 49.8], g: "battle", size: 54, label: "АВСТРИЯ", a: q("Австриямен"), b: q("Мың") },
      { k: "reg", id: "fr71", color: K.fr, a: q("Франциямен") - 0.2 },
      { k: "icon", ll: [5.0, 49.4], g: "battle", size: 54, label: "ФРАНЦИЯ", a: q("Франциямен"), b: q("Мың") + 1 },
      { k: "reg", id: "alsace", color: K.de, a: q("Франциямен") + 0.8, flash: q("Франциямен") + 0.8 },
      { k: "pulse", ll: L.versailles, color: K.gold, a: q("Версаль"), b: q("Француздар") },
      { k: "plate", ll: L.versailles, text: "ВЕРСАЛЬ", side: "l", a: q("Версаль") + 0.2, b: q("Бірақ") },
      { k: "pip", pic: PIC.proclam, cap: "Версаль, Айналы зал, 1871 (А. фон Вернер)", big: true, a: q("Айналы"), b: q("Француздар") + 2 },
      { k: "chip", ll: [5.2, 48.6], text: "ҚОРЛЫҚ", g: "fire", bg: "#F6F6F6", a: q("қорлықты"), b: q("Бірақ") },
      { k: "plate", ll: L.bavaria, text: "БАВАРИЯ — ӨЗ АРМИЯСЫ", a: q("Бавария"), b: q("Сөйтіп") + 0.6 },
      { k: "icon", ll: [11.5, 48.2], g: "unit", color: "#5FA8E0", size: 50, a: q("армиясын"), b: q("Сөйтіп") + 0.6 },
      { k: "icon", ll: [8.0, 51.4], g: "people", size: 56, label: "ХАЛҚЫ КӨП", a: q("Халқы"), b: q("Халқы") + 6 },
      { k: "icon", ll: [7.3, 51.5], g: "factory", size: 56, label: "ӨНЕРКӘСІП", a: q("өнеркәсібі"), b: q("Халқы") + 6, color: "#ddd" },
      { k: "icon", ll: [13.4, 52.0], g: "unit", color: K.de, size: 56, label: "АРМИЯ", a: q("армиясы мықты"), b: q("Халқы") + 6 },
    ],
  };
};

// 3. Two-front danger — Bismarck isolates France; 1890 Wilhelm II; Russia + France; naval race with Britain.
export const s03 = (): Spec => {
  const { q, S } = cues(3);
  return {
    sec: 3,
    shots: [[S, 12, 50.5, 30], [q("Ол"), 18, 51, 44], [q("Көп"), 16, 51, 52], [q("Оның үстіне"), 4, 55, 26], [q("Сөйтіп"), 16, 50, 52]],
    dates: [[S, "1871 — 1890"], [q("мың сегіз"), "1890"], [q("Көп"), "1894"], [q("Оның үстіне"), "1898 — 1912"]],
    els: [
      { k: "reg", id: "de71", color: K.de, a: S },
      { k: "reg", id: "fr71", color: K.fr, a: S },
      { k: "card", pic: PIC.bismarck, name: "Отто фон Бисмарк", years: "1815 — 1898", sub: "империяның алғашқы канцлері", side: "l", a: q("Отто"), b: q("Бірақ") },
      { k: "chip", ll: [2.5, 47], text: "ФРАНЦИЯ ЖАЛҒЫЗ", bg: "#F6F6F6", a: q("жалғыз"), b: q("Бірақ") },
      { k: "reg", id: "ru80", color: K.su, a: q("Ресеймен"), op: 0.9 },
      { k: "reg", id: "ah80", color: K.ah, a: q("Австриямен") },
      { k: "route", pts: [[13.4, 52.5], [25, 54], [37.6, 55.7]], color: K.gold, a: q("келісімдер"), d: 1.2, b: q("Бірақ") + 0.4 },
      { k: "route", pts: [[13.4, 52.5], [16.37, 48.2]], color: K.gold, a: q("келісімдер") + 0.2, d: 1.0, b: q("Бірақ") + 0.4 },
      { k: "card", pic: PIC.wilhelm2, name: "Вильгельм Екінші", years: "1859 — 1941", sub: "Германия императоры", side: "r", a: q("император"), b: q("Көп") + 0.4 },
      { k: "x", ll: [13.0, 52.0], size: 90, a: q("кетірді") },
      { k: "route", pts: [[37.6, 55.7], [25, 53], [12, 50], [2.35, 48.86]], color: K.red, a: q("одақ"), d: 1.6, b: q("Оның үстіне") + 0.4 },
      { k: "chip", ll: [8, 46.5], text: "РЕСЕЙ + ФРАНЦИЯ", bg: "#F6F6F6", a: q("одақ") + 0.4, b: q("Оның үстіне") },
      { k: "arrow", pts: [[4, 48.5], [8, 50]], color: K.fr, width: 12, a: q("екі жақтан"), d: 0.7, b: q("Оның үстіне") },
      { k: "arrow", pts: [[24, 53], [18.5, 52.8]], color: K.su, width: 12, a: q("екі жақтан") + 0.1, d: 0.7, b: q("Оның үстіне") },
      { k: "reg", id: "uk80", color: K.uk, a: q("Британиямен") - 0.3 },
      { k: "icon", ll: [-1.2, 57.6], g: "fleet", color: K.uk, size: 66, label: "БРИТАН ФЛОТЫ", a: q("күшті"), b: q("Сөйтіп") + 0.5 },
      { k: "icon", ll: [7.5, 55.2], g: "fleet", color: K.de, size: 66, label: "НЕМІС ФЛОТЫ", a: q("Жаңа"), b: q("Сөйтіп") + 0.5 },
      { k: "chip", ll: [3.5, 56], text: "ТЕҢІЗ ЖАРЫСЫ", bg: "#F6F6F6", a: q("жарысына"), b: q("Сөйтіп") + 0.5 },
      { k: "big", text: "1 ⟶ 3", sub: "Германияға қарсы үш держава", a: q("үш"), b: q("Бұл") + 0.4, y: -300 },
    ],
  };
};

// 4. First war — Schlieffen through Belgium; Marne; trenches 4 years; blockade; hunger 1915; 1916 decree in the steppe.
export const s04 = (): Spec => {
  const { q, S } = cues(4);
  return {
    sec: 4,
    shots: [[S, 6, 50.5, 13], [q("Британия"), 2, 54, 26], [q("Мың тоғыз жүз он бесінші"), 11, 51.5, 16], [q("Бұл соғыстың"), 45, 48, 80], [q("Мың тоғыз жүз он алтыншы"), 68, 47, 42]],
    dates: [[S, "ТАМЫЗ 1914"], [q("Марна"), "ҚЫРКҮЙЕК 1914"], [q("Майдан"), "1914 — 1918"], [q("Мың тоғыз жүз он бесінші"), "1915"], [q("Мың тоғыз жүз он алтыншы"), "25 МАУСЫМ 1916"]],
    els: [
      { k: "reg", id: "de14", color: K.de, a: S, b: q("Бұл соғыстың") + 1 },
      { k: "reg", id: "fr14", color: K.fr, a: S, b: q("Бұл соғыстың") + 1 },
      { k: "reg", id: "be14", color: "#E7C64A", a: S, b: q("Бельгия") + 0.2 },
      { k: "reg", id: "uk14", color: K.uk, a: S, b: q("Бұл соғыстың") + 1 },
      { k: "arrow", pts: [[6.6, 51.0], [4.6, 50.8], [3.2, 50.2], [2.8, 49.3]], color: K.de, width: 16, a: q("Бельгия"), d: 1.6, b: q("Бірақ") + 0.6 },
      { k: "reg", id: "be14", color: K.occ, a: q("Бельгия") + 0.2, b: q("Бұл соғыстың") + 1 },
      { k: "chip", ll: [4.5, 47.6], text: "БІРНЕШЕ АПТАДА?", g: "hourglass", bg: "#F6F6F6", a: q("аптада"), b: q("Неміс әскерлері") },
      { k: "arrow", pts: [[3.0, 49.6], [2.8, 49.2]], color: K.de, width: 16, a: q("Парижге"), d: 0.6, b: q("Майдан") },
      { k: "x", ll: L.marne, size: 80, a: q("Марна") + 0.2, b: q("Майдан") + 1 },
      { k: "plate", ll: L.marne, text: "МАРНА", side: "b", a: q("Марна"), b: q("Майдан") + 1 },
      { k: "reg", id: "occ14", color: K.occ, a: q("Майдан"), b: q("Бұл соғыстың") + 1 },
      { k: "front", pts: WF, color: "#fff", a: q("Майдан") + 0.2, d: 1.6, b: q("Бұл соғыстың") + 1 },
      { k: "icon", ll: [3.6, 50.0], g: "wire", size: 58, label: "ОКОПТАР", a: q("окоптарға"), b: q("Британия") },
      { k: "pip", pic: PIC.trench, cap: "Сомма, 1916", a: q("төрт= жыл"), b: q("Британия") + 0.5 },
      { k: "icon", ll: [3.5, 56.5], g: "fleet", color: K.uk, size: 66, label: "ҚОРШАУ", a: q("теңізден"), b: q("Мың тоғыз жүз он бесінші") },
      { k: "route", pts: [[-1, 58.5], [2.5, 57.5], [6, 57.2], [8.5, 57.6]], color: K.uk, a: q("қоршап"), d: 1.2, b: q("Мың тоғыз жүз он бесінші") },
      { k: "route", pts: [[-4.5, 50.0], [-1, 50.3], [1.6, 50.9]], color: K.uk, a: q("қоршап") + 0.2, d: 1.0, b: q("Мың тоғыз жүз он бесінші") },
      { k: "icon", ll: [13.4, 52.52], g: "bread", size: 64, label: "АШТЫҚ", a: q("аштыққа"), b: q("Бұл соғыстың") },
      { k: "icon", ll: [11.6, 51.0], g: "people", size: 56, a: q("толқулар"), b: q("Бұл соғыстың") },
      { k: "reg", id: "ru14", color: K.su, a: q("Бұл соғыстың") - 0.2, op: 0.8 },
      { k: "reg", id: "kz", color: K.kz, a: q("қазақ даласына"), flash: q("қазақ даласына") + 0.2 },
      { k: "card", pic: PIC.amangeldy, name: "Амангелді Иманов", years: "1873 — 1919", sub: "1916 көтерілісінің басшысы", side: "l", a: q("ұлт-азаттық") - 0.6 },
      { k: "chip", ll: [65, 49], text: "19–43 ЖАСТАҒЫ ЕРЛЕР", dy: -80, bg: "#F6F6F6", a: q("жігітін"), b: q("Бұл жарлық") },
      { k: "route", pts: [[66, 48.5], [55, 50.5], [45, 52], [35, 52.5], [27, 52.5]], color: K.gold, a: q("майдан шебіне"), d: 1.8, b: q("Бұл жарлық") + 0.5 },
      { k: "icon", ll: [64.2, 50.3], g: "fire", size: 62, a: q("көтеріліске"), bob: true },
      { k: "icon", ll: [72.5, 44.5], g: "fire", size: 52, a: q("көтеріліске") + 0.2, bob: true },
      { k: "chip", ll: [68, 47], text: "1916 КӨТЕРІЛІСІ", dy: 90, a: q("көтеріліске") + 0.3 },
    ],
  };
};

// 5. 1918 — Brest-Litovsk; east closed; spring offensive; Americans arrive; 29 Sep high command asks for armistice; republic.
export const s05 = (): Spec => {
  const { q, S } = cues(5);
  return {
    sec: 5,
    shots: [[S, 22, 52, 46], [q("Енді"), 6, 50, 22], [q("Бірақ"), -10, 48, 56], [q("Неміс шабуылы"), 5, 50, 18], [q("Жиырма"), 10, 51, 20]],
    dates: [[S, "НАУРЫЗ 1918"], [q("көктемде"), "КӨКТЕМ 1918"], [q("Америка"), "1917 — 1918"], [q("Жиырма"), "29 ҚЫРКҮЙЕК 1918"], [q("Елде"), "ҚАРАША 1918"]],
    els: [
      { k: "reg", id: "de14", color: K.de, a: S },
      { k: "reg", id: "ru14", color: K.su, a: S, b: q("Германия Балтық") + 0.3 },
      { k: "reg", id: "fr14", color: K.fr, a: S },
      { k: "reg", id: "occ14", color: K.occ, a: S },
      { k: "front", pts: WF, color: "#fff", a: S, d: 0.1 },
      { k: "icon", ll: [37.62, 57.2], g: "fire", size: 58, label: "ТӨҢКЕРІС", a: q("төңкеріс"), b: q("Шығыс") },
      { k: "pulse", ll: L.brest, color: K.gold, a: q("Брест-Литовскіде"), b: q("Шығыс") },
      { k: "plate", ll: L.brest, text: "БРЕСТ-ЛИТОВСК", a: q("Брест-Литовскіде") + 0.2, b: q("Енді") },
      { k: "reg", id: "brest18", color: K.occ, grow: [20, 53], gd: 2.2, a: q("Германия Балтық"), b: q("Енді") + 1 },
      { k: "reg", id: "ru14", color: K.su, a: q("Германия Балтық") + 0.3, op: 0.55, b: q("Енді") + 1 },
      { k: "front", pts: BL18, color: "#fff", a: q("Балтық") + 1, d: 1.4, b: q("Енді") + 1 },
      { k: "chip", ll: [30, 50], text: "ШЫҒЫС МАЙДАНЫ ЖАБЫЛДЫ", bg: "#F6F6F6", a: q("жабылды"), b: q("Енді") + 0.5 },
      { k: "arrow", pts: [[5.5, 50.2], [3.8, 49.7], [2.9, 49.3]], color: K.de, width: 16, a: q("шабуылға"), d: 1.2, b: q("Неміс шабуылы") + 0.6 },
      { k: "arrow", pts: [[6.0, 49.0], [4.2, 49.0], [3.3, 48.95]], color: K.de, width: 14, a: q("шабуылға") + 0.3, d: 1.2, b: q("Неміс шабуылы") + 0.6 },
      { k: "route", pts: [[-45, 44], [-30, 46], [-15, 47], [-5, 47.5], [-1.6, 47.5]], color: K.us, a: q("Америка"), d: 2.4, b: q("Неміс шабуылы") + 1 },
      { k: "chip", ll: [-24, 46], text: "АҚШ", g: "people", bg: "#F6F6F6", dy: -70, a: q("Америка") + 0.3, b: q("Неміс шабуылы") },
      { k: "big", text: "1 000 000+", sub: "америкалық солдат Францияда", a: q("жүздеген"), b: q("Неміс шабуылы") - 0.2, y: -260 },
      { k: "x", ll: [3.6, 49.3], size: 80, a: q("сөнді") },
      { k: "card", pic: PIC.hindenburg, name: "Пауль фон Гинденбург", years: "1847 — 1934", sub: "бас қолбасшылық, 1916–1918", side: "l", a: q("қолбасшылығы") - 0.3, b: q("Елде") },
      { k: "chip", ll: [10.5, 50.5], text: "БІТІМ КЕРЕК!", g: "pen", bg: "#F6F6F6", dy: -200, a: q("бітімге"), b: q("Елде") + 0.3 },
      { k: "icon", ll: [10.0, 53.9], g: "fire", size: 56, label: "КИЛЬ", a: q("төңкеріс басталып"), b: q("республикаға") },
      { k: "icon", ll: [13.4, 52.52], g: "crown", size: 60, a: q("император"), b: q("тартты") + 0.4 },
      { k: "x", ll: [13.4, 52.52], size: 80, a: q("тартты"), b: q("республикаға") + 0.6 },
      { k: "chip", ll: [10.5, 50.5], text: "РЕСПУБЛИКА", bg: K.gold, dy: -110, a: q("республикаға") },
    ],
  };
};

// 6. Myth & crisis — "stab in the back"; generals asked; Versailles 1919 losses; 1929 crash; 1932 reparations stop; radicals.
export const s06 = (): Spec => {
  const { q, S } = cues(6);
  return {
    sec: 6,
    shots: [[S, 10.5, 51, 18], [q("Версаль"), 12, 51, 26], [q("Мың тоғыз жүз жиырма"), 10.5, 51, 20]],
    dates: [[S, "1919"], [q("Мың тоғыз жүз жиырма"), "1929"], [q("Мың тоғыз жүз отыз"), "1932"]],
    els: [
      { k: "reg", id: "de14", color: K.de, a: S, b: q("Версаль") + 0.8 },
      { k: "chip", ll: [10.5, 51], text: "«АРҚАДАН ПЫШАҚ»", g: "question", bg: "#F6F6F6", dy: -90, a: q("арқадан") - 0.3, b: q("Шын") + 0.4 },
      { k: "chip", ll: [10.5, 51], text: "АҢЫЗ", bg: K.red, fg: "#fff", dy: -90, a: q("Шын") + 0.4, b: q("Бірақ бұл") + 0.3 },
      { k: "card", pic: PIC.hindenburg, name: "Бітімді генералдар сұрады", years: "29.09.1918", sub: "бас қолбасшылық талабы", side: "r", a: q("генералдардың") - 0.3, b: q("Бірақ бұл") + 0.4 },
      { k: "icon", ll: [8.0, 49.0], g: "fire", size: 56, label: "КЕК", a: q("кекке"), b: q("Версаль") },
      { k: "reg", id: "de30", color: K.de, a: q("Версаль") + 0.8 },
      { k: "reg", id: "alsace", color: K.fr, a: q("жер,"), flash: q("жер,") },
      { k: "reg", id: "pl30", color: K.pl, a: q("жер,") + 0.4, flash: q("жер,") + 0.4 },
      { k: "chip", ll: [7.2, 46.8], text: "ЖЕР −13%", bg: "#F6F6F6", a: q("жер,") + 0.6, b: q("Мың тоғыз жүз жиырма") },
      { k: "chip", ll: [16, 47.2], text: "АРМИЯ — 100 000", g: "unit", bg: "#F6F6F6", a: q("армиясының"), b: q("Мың тоғыз жүз жиырма") },
      { k: "icon", ll: [10.5, 53.5], g: "money", size: 64, label: "ТӨЛЕМ", a: q("төлем"), b: q("Мың тоғыз жүз отыз") + 0.6 },
      { k: "big", text: "ДАҒДАРЫС", sub: "миллиондаған жұмыссыз", color: "#fff", a: q("дағдарыс"), b: q("Мың тоғыз жүз отыз") - 0.2, y: -280 },
      { k: "x", ll: [10.5, 53.5], size: 90, a: q("тоқтатылды") },
      { k: "icon", ll: [11.6, 50.4], g: "people", size: 64, label: "РАДИКАЛДАР", color: "#B33", a: q("радикалдар") },
    ],
  };
};

// 7. Road to power — 37% (July 32), 33% (Nov 32); appointed Jan 33 by Hindenburg; 2 ministers; repression; March 33 ≈44%.
export const s07 = (): Spec => {
  const { q, S } = cues(7);
  return {
    sec: 7,
    shots: [[S, 10.5, 51, 18], [q("Соған"), 13.0, 52.2, 9], [q("Бірақ"), 10.5, 51, 16], [q("Демократия"), 10.5, 51, 22]],
    dates: [[S, "ШІЛДЕ 1932"], [q("Қарашада"), "ҚАРАША 1932"], [q("Соған"), "30 ҚАҢТАР 1933"], [q("Наурыздағы"), "5 НАУРЫЗ 1933"]],
    els: [
      { k: "reg", id: "de30", color: K.de, a: S },
      { k: "icon", ll: [10.5, 52.6], g: "ballot", size: 70, a: q("сайлауда"), b: q("Соған") },
      { k: "big", text: "37%", sub: "шілде, 1932", a: q("отыз жеті"), b: q("Қарашада") - 0.1, y: -260 },
      { k: "big", text: "33%", sub: "қараша, 1932", a: q("Қарашада") + 0.3, b: q("Яғни халықтың") + 0.2, y: -260 },
      { k: "chip", ll: [10.5, 50], text: "КӨПШІЛІК ҚОЛДАМАДЫ", bg: "#F6F6F6", a: q("көпшілігі"), b: q("Соған") },
      { k: "card", pic: PIC.hindenburg, name: "Пауль фон Гинденбург", years: "1847 — 1934", sub: "Германия президенті", side: "r", a: q("президент"), b: q("Консервативті") + 1 },
      { k: "card", pic: PIC.hitler, name: "Адольф Гитлер", years: "1889 — 1945", sub: "1933 жылдан — канцлер", side: "l", a: q("Адольф"), b: q("Бірақ") + 0.4 },
      { k: "plate", ll: L.berlin, text: "БЕРЛИН", a: q("Соған"), b: q("Бірақ") + 0.4 },
      { k: "chip", ll: L.berlin, text: "11 МИНИСТРДІҢ 3-І НАЦИСТ", dy: 110, bg: "#F6F6F6", a: q("екі нацист"), b: q("Бірақ") + 0.3 },
      { k: "icon", ll: [8.2, 52.0], g: "chain", size: 58, label: "ҚУҒЫН", a: q("қуғынға"), b: q("Наурыздағы") },
      { k: "icon", ll: [12.8, 50.4], g: "pen", size: 58, label: "БАСПАСӨЗ ЖАБЫЛДЫ", a: q("баспасөз"), b: q("Наурыздағы") },
      { k: "big", text: "≈ 44%", sub: "наурыз, 1933 — қуғын кезінде де көпшілік емес", a: q("қырық"), b: q("Демократия") - 0.1, y: -260 },
      { k: "chip", ll: [10.5, 51], text: "ДЕМОКРАТИЯ ҚИРАТЫЛДЫ", bg: K.red, fg: "#fff", a: q("Демократия") + 0.2 },
    ],
  };
};

// 8. Chain of gambles — Rhineland 1936, Austria 1938 (plebiscite), Munich 1938 (without CZ), Prague 1939.
export const s08 = (): Spec => {
  const { q, S } = cues(8);
  return {
    sec: 8,
    shots: [[S, 10.5, 50.5, 20], [q("Мың тоғыз жүз отыз алтыншы"), 7.4, 50.4, 9], [q("Мың тоғыз жүз отыз сегізінші"), 14.5, 48.2, 10], [q("Сол жылдың"), 14.4, 49.8, 11],
      [q("Ал жарты"), 15.5, 49.6, 9], [q("Әр жолы"), 13.5, 50.5, 20]],
    dates: [[S, "1933"], [q("Мың тоғыз жүз отыз алтыншы"), "7 НАУРЫЗ 1936"], [q("Мың тоғыз жүз отыз сегізінші"), "12 НАУРЫЗ 1938"], [q("Сол жылдың"), "30 ҚЫРКҮЙЕК 1938"], [q("Ал жарты"), "15 НАУРЫЗ 1939"]],
    els: [
      { k: "reg", id: "de30", color: K.de, a: S },
      { k: "reg", id: "fr30", color: K.fr, a: S },
      { k: "reg", id: "cz30", color: K.cz, a: S, b: q("Ал жарты") + 1 },
      { k: "reg", id: "at30", color: K.at, a: S, b: q("Австрия") + 0.6 },
      { k: "reg", id: "pl30", color: K.pl, a: S },
      { k: "reg", id: "rhine", color: K.occ, a: q("Рейн"), flash: q("Рейн") + 0.2, b: q("Мың тоғыз жүз отыз сегізінші") + 0.6 },
      { k: "arrow", pts: [[8.9, 50.6], [7.6, 50.5], [6.6, 50.5]], color: K.de, width: 13, a: q("Рейн"), d: 1.0, b: q("Франция") + 1 },
      { k: "chip", ll: [7.1, 50.4], text: "РЕЙН АЙМАҒЫ", dy: -80, a: q("Рейн") + 0.3, b: q("Мың тоғыз жүз отыз сегізінші") },
      { k: "chip", ll: [3.0, 49.5], text: "ФРАНЦИЯ ҮНСІЗ", bg: "#F6F6F6", a: q("Франция"), b: q("Мың тоғыз жүз отыз сегізінші") },
      { k: "reg", id: "at30", color: K.de, grow: [12.5, 48.0], gd: 1.6, a: q("Австрия") + 0.2, flash: q("Австрия") + 1.4 },
      { k: "icon", ll: [16.0, 47.0], g: "ballot", size: 64, label: "ЖАЛҒАН РЕФЕРЕНДУМ", a: q("референдумда"), b: q("Сол жылдың") },
      { k: "chip", ll: [14.5, 46.2], text: "ЕВРЕЙЛЕР МЕН СЫҒАНДАР ДАУЫС БЕРЕ АЛМАДЫ", bg: "#F6F6F6", size: 26, a: q("еврейлер"), b: q("Сол жылдың") },
      { k: "pulse", ll: L.munich, color: K.gold, a: q("Мюнхенде"), b: q("Ал жарты") },
      { k: "plate", ll: L.munich, text: "МЮНХЕН", side: "l", a: q("Мюнхенде") + 0.2, b: q("Ал жарты") },
      { k: "reg", id: "sudet", color: K.de, a: q("шекаралық"), flash: q("шекаралық") + 0.3 },
      { k: "chip", ll: [16.5, 50.9], text: "СУДЕТ ОБЛЫСЫ", dy: -40, a: q("шекаралық") + 0.4, b: q("Ал жарты") },
      { k: "chip", ll: [18.5, 48.4], text: "ЧЕХТАР ШАҚЫРЫЛМАДЫ", g: "question", bg: "#F6F6F6", a: q("шақырылмады") - 0.3, b: q("Ал жарты") },
      { k: "reg", id: "boh39", color: K.occ, grow: [14.42, 50.08], gd: 1.6, a: q("Прагаға") - 0.4 },
      { k: "arrow", pts: [[13.0, 50.6], [14.1, 50.2]], color: K.de, width: 12, a: q("Прагаға") - 0.6, d: 0.8, b: q("Әр жолы") },
      { k: "reg", id: "slov39", color: K.it, a: q("Прагаға"), op: 0.75 },
      { k: "chip", ll: [13.5, 47.2], text: "ЕШКІМ ТОҚТАТПАДЫ", bg: K.red, fg: "#fff", a: q("есебі дұрыс") },
    ],
  };
};
