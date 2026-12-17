// KazMap №6 — sections 20–28: Moscow → home front → Pearl Harbor → turning point → Kursk & Italy → two fronts → Pacific → Berlin → summary.
import { cues, El, Spec } from "../engine6";
import { F41, F42, F43, F44, full, K, L, PIC, STEPS, STT } from "./common";

const R = (id: string, color: string, a: number, b?: number, o: Partial<Extract<El, { k: "reg" }>> = {}): El => ({ k: "reg", id, color, a, b, ...o });
const eu41 = (a: number, b?: number): El[] => [
  R("ussr41", K.su, a, b), R("de41", K.de, a, b), R("occ41", K.occ, a, b), R("frocc", K.occ, a, b), R("vichy", K.vi, a, b, { op: 0.8 }),
  R("ax41", K.ax, a, b), R("uk", K.uk, a, b), R("kz", K.kz, a, b),
];
const asia41 = (a: number, b?: number): El[] => [
  R("jp38", K.jp, a, b), R("occ_cn38", K.jpo, a, b), R("cn38", K.cn, a, b), R("usa", K.us, a, b), R("ussr38", K.su, a, b, { op: 0.8 }),
  R("phil", K.us, a, b, { op: 0.8 }), R("dei", "#C9A0D0", a, b, { op: 0.7 }), R("malaya", K.uk, a, b, { op: 0.8 }), R("burma", K.uk, a, b, { op: 0.7 }),
  R("india", K.uk, a, b, { op: 0.5 }), R("aus", K.uk, a, b, { op: 0.5 }), R("seasia", "#C9A0D0", a, b, { op: 0.5 }),
];

// 20. Before Moscow — October 1941; the 316th from Almaty; Panfilov, Volokolamsk; Momyshuly; −30°; 5 December counter-attack.
export const s20 = (): Spec => {
  const { q, S, E } = cues(20);
  return {
    sec: 20,
    shots: [[S, 36, 55.5, 20], [q("Мәскеуді қорғағандардың"), 56, 50, 64], [q("Генерал"), 36, 56, 9], [q("Желтоқсанда"), 36.5, 55.5, 16], [q("Бесінші"), 35, 55, 22]],
    dates: [[S, "ҚАЗАН 1941"], [q("Генерал"), "ҚАРАША 1941"], [q("Желтоқсанда"), "ЖЕЛТОҚСАН 1941"], [q("Бесінші"), "5 ЖЕЛТОҚСАН 1941"]],
    els: [
      ...eu41(S + 0.2), R("occ_d41", K.occ, S + 0.2),
      { k: "front", pts: F41, a: S + 0.3, d: 1.2, b: q("Бесінші") + 2 },
      { k: "arrow", pts: [[33.0, 55.0], [35.0, 55.5], [36.6, 55.75]], color: K.de, width: 15, a: q("жақындады") - 0.6, d: 1.4, b: q("Бесінші") },
      { k: "pulse", ll: L.moscow, color: K.red, a: q("Мәскеуге"), b: q("Бесінші") },
      { k: "route", pts: [L.almaty, [65, 47], [52, 52], [42, 55], L.moscow], color: K.kz, a: q("Алматыда") - 0.3, d: 2.4, b: q("Генерал") + 0.5 },
      { k: "chip", ll: L.almaty, text: "316-ДИВИЗИЯ", g: "soldier", bg: K.kz, fg: "#fff", dy: -70, a: q("Алматыда"), b: q("Генерал") },
      { k: "card", pic: PIC.panfilov, name: "Иван Панфилов", years: "316-дивизия командирі", side: "l", a: q("Генерал") - 0.2, b: q("ал Бауыржан") + 0.4 },
      { k: "plate", ll: L.volok, text: "ВОЛОКОЛАМСК", side: "l", a: q("Волоколамск"), b: q("Желтоқсанда") },
      { k: "icon", ll: [35.6, 55.85], g: "tank", size: 48, color: K.de, a: q("танктерді") - 0.3, b: q("Желтоқсанда") },
      { k: "x", ll: [35.6, 55.85], size: 64, a: q("тоқтатты"), b: q("Желтоқсанда") },
      { k: "card", pic: PIC.momyshuly, name: "Бауыржан Момышұлы", years: "1910–1982", sub: "Халық Қаһарманы", side: "r", a: q("Бауыржан") - 0.2, b: q("Желтоқсанда") + 0.4 },
      full("moscow", q("Желтоқсанда") - 0.2, q("Бесінші") + 0.2, "Мәскеу түбінде", "1941"),
      { k: "big", text: "−30°", sub: "қысқы киім жоқ", a: q("аяз") - 0.2, b: q("Бесінші") - 0.2, y: -300 },
      { k: "arrow", pts: [[37.5, 56.3], [36.0, 56.2], [34.5, 56.0]], color: K.su, width: 15, a: q("қарсы шабуылға"), d: 1.4, b: E },
      { k: "arrow", pts: [[37.8, 55.2], [36.2, 54.8], [34.8, 54.5]], color: K.su, width: 15, a: q("қарсы шабуылға") + 0.2, d: 1.4, b: E },
      { k: "chip", ll: L.moscow, text: "НАЙЗАҒАЙ СОҒЫСЫ ТОҚТАДЫ", bg: K.white, dy: -90, a: q("Найзағай"), b: E },
    ],
  };
};

// 21. The home front — 100+ factories to Kazakhstan; started on the steppe in winter; Shymkent lead; women & children; Mametova, Moldagulova.
export const s21 = (): Spec => {
  const { q, S, E } = cues(21);
  return {
    sec: 21,
    shots: [[S, 55, 50, 60], [q("Зауыттардың"), 68, 47, 34], [q("Шымкент"), 69.6, 43, 16], [q("Майданда Қазақстанда"), 60, 50, 56], [q("Пулеметші"), 66, 48, 40]],
    dates: [[S, "1941–1945"]],
    els: [
      R("ussr41", K.su, S + 0.2), R("occ_n42", K.occ, S + 0.2), R("de41", K.de, S + 0.2), R("kz", K.kz, S + 0.2, undefined, { flash: q("Қазақстанға"), ol: 2.2 }),
      { k: "route", pts: [[36, 50], [50, 49], [62, 47], L.almaty], color: K.gold, a: q("көшірілді") - 0.8, d: 1.8, b: q("Шымкент") },
      { k: "route", pts: [[38, 54], [55, 52], [73.1, 49.8]], color: K.gold, a: q("көшірілді") - 0.5, d: 1.8, b: q("Шымкент") },
      { k: "route", pts: [[34, 48], [50, 46], [69.6, 42.3]], color: K.gold, a: q("көшірілді") - 0.2, d: 1.8, b: q("Шымкент") },
      { k: "big", text: "100+ ЗАУЫТ", sub: "Қазақстанға көшірілді", a: q("жүзден") - 0.2, b: q("Зауыттардың") + 0.3, y: -300 },
      { k: "icon", ll: L.almaty, g: "factory", size: 52, label: "АЛМАТЫ", a: q("Зауыттардың"), b: E },
      { k: "icon", ll: L.karaganda, g: "factory", size: 52, label: "ҚАРАҒАНДЫ", a: q("Зауыттардың") + 0.3, b: E },
      { k: "icon", ll: [57.2, 50.3], g: "factory", size: 52, label: "АҚТӨБЕ", a: q("Зауыттардың") + 0.6, b: E },
      { k: "icon", ll: L.shym, g: "factory", size: 58, label: "ШЫМКЕНТ", a: q("Шымкент"), b: E },
      { k: "icon", ll: [69.0, 45.5], g: "snow", size: 46, a: q("қыстың"), b: q("Шымкент") },
      { k: "chip", ll: L.shym, text: "ОҚТЫҢ ҚОРҒАСЫНЫ", bg: K.gold, dy: -80, a: q("қорғасынның"), b: q("Еркектер") + 0.5 },
      full("letter", q("Майданда Қазақстанда") - 0.2, q("ондаған") + 0.1, "Қазақ жауынгерлері үйден келген хатты оқып отыр", "1940-ЖЫЛДАР"),
      { k: "route", pts: [L.almaty, [60, 48], [45, 52], [37, 54]], color: K.kz, a: q("Майданда Қазақстанда"), d: 2.0, b: E },
      { k: "chip", ll: [52, 51], text: "ОНДАҒАН ДИВИЗИЯ МЕН БРИГАДА", g: "soldier", bg: K.kz, fg: "#fff", dy: -60, a: q("ондаған"), b: q("Пулеметші") + 0.5 },
      { k: "card", pic: PIC.mametova, name: "Мәншүк Мәметова", years: "1922–1943", sub: "пулеметші", side: "l", a: q("Мәншүк") - 0.3, b: E },
      { k: "card", pic: PIC.moldagulova, name: "Әлия Молдағұлова", years: "1925–1944", sub: "мерген", side: "r", a: q("Әлия") - 0.3, b: E },
      { k: "chip", ll: [66, 48], text: "КЕҢЕС ОДАҒЫНЫҢ БАТЫРЫ", g: "star", bg: K.gold, dy: 230, a: q("Батыры"), b: E },
    ],
  };
};

// 22. Pearl Harbor — Dec 1941; US embargo on oil & iron; Japan goes south; 7 Dec attack; US at war; Germany declares war; Japan's conquests.
export const s22 = (): Spec => {
  const { q, S, E } = cues(22);
  return {
    sec: 22,
    shots: [[S, 160, 30, 150], [q("Америка Жапонияға"), 170, 32, 130], [q("Жапония оңтүстіктегі"), 115, 8, 70], [q("Жетінші"), 172, 28, 110], [q("Жапония бірнеше"), 118, 5, 70]],
    dates: [[S, "ЖЕЛТОҚСАН 1941"], [q("Жетінші"), "7 ЖЕЛТОҚСАН 1941"], [q("төрт күннен"), "11 ЖЕЛТОҚСАН"], [q("Жапония бірнеше"), "1942"]],
    els: [
      ...asia41(S + 0.2),
      { k: "icon", ll: [175, 35], g: "oil", size: 64, a: q("мұнай мен"), b: q("Жапония оңтүстіктегі") },
      { k: "x", ll: [175, 35], size: 90, a: q("тоқтатқан"), b: q("Жапония оңтүстіктегі") },
      { k: "chip", ll: [175, 35], text: "ЭМБАРГО", bg: K.red, fg: "#fff", dy: 80, a: q("тоқтатқан") + 0.2, b: q("Жапония оңтүстіктегі") },
      { k: "chip", ll: [139.7, 35.7], text: "МҰНАЙ < 1 ЖЫЛ", g: "hourglass", bg: K.white, dy: 80, a: q("Мұнайсыз"), b: q("Жапония оңтүстіктегі") + 0.5 },
      { k: "icon", ll: [114, -1], g: "oil", size: 60, label: "МҰНАЙ", a: q("мұнайға бай"), b: q("Жетінші") },
      { k: "route", pts: [[141, 33], [160, 32], [185, 26], [200, 22], L.pearl], color: K.jp, a: q("Жетінші") - 0.3, d: 2.4, b: q("Америка Жапонияға", 1) },
      { k: "pulse", ll: L.pearl, color: K.red, a: q("Перл-Харбор"), b: q("Жапония бірнеше") },
      full("arizona", q("күтпеген") - 0.4, q("Америка Жапонияға", 1) + 0.4, "Перл-Харбор, «Аризона» линкоры", "7.12.1941"),
      { k: "card", pic: PIC.fdr, name: "Франклин Рузвельт", years: "АҚШ президенті", side: "l", a: q("Америка Жапонияға", 1), b: q("Жапония бірнеше") - 0.3 },
      { k: "chip", ll: [-100, 40], text: "АҚШ СОҒЫСТА", bg: K.us, dy: -100, a: q("соғыс жариялады"), b: q("Жапония бірнеше") },
      { k: "chip", ll: [190, 40], text: "ГЕРМАНИЯ АҚШ-ҚА СОҒЫС ЖАРИЯЛАДЫ", bg: K.de, fg: "#fff", dy: -40, a: q("Германия Америкаға"), b: q("Жапония бірнеше") },
      R("jp42", K.jpo, q("Жапония бірнеше") - 0.2, undefined, { grow: [121, 25], gd: 3.0 }),
      R("jp38", K.jp, q("Жапония бірнеше") - 0.2),
      { k: "plate", ll: L.manila, text: "ФИЛИППИН", side: "r", a: q("Филиппинді"), b: E },
      { k: "plate", ll: [101.7, 3.6], text: "МАЛАЙЯ", side: "l", a: q("Малайяны"), b: E },
      { k: "plate", ll: L.singapore, text: "СИНГАПУР", side: "b", a: q("Сингапурды"), b: E },
      { k: "plate", ll: [110, -3], text: "ИНДОНЕЗИЯ", side: "r", a: q("Индонезияны"), b: E },
    ],
  };
};

// 23. Turning point — Midway June 1942; Caucasus & Stalingrad; street fighting; 19 Nov encirclement; 2 Feb 1943 Paulus; El Alamein & Morocco.
export const s23 = (): Spec => {
  const { q, S, E } = cues(23);
  return {
    sec: 23,
    shots: [[S, 175, 28, 60], [q("Сол жазда"), 40, 48, 34], [q("Қала үшін"), 44.5, 48.7, 10], [q("Мың тоғыз жүз қырық үшінші"), 44, 48.5, 18], [q("Африкада"), 12, 33, 60]],
    dates: [[S, "МАУСЫМ 1942"], [q("Сол жазда"), "ЖАЗ 1942"], [q("Он тоғызыншы"), "19 ҚАРАША 1942"], [q("Мың тоғыз жүз қырық үшінші"), "2 АҚПАН 1943"], [q("Африкада"), "ҚАРАША 1942"]],
    els: [
      R("jp42", K.jpo, S + 0.2, q("Сол жазда") + 0.5), R("jp38", K.jp, S + 0.2, q("Сол жазда") + 0.5), R("usa", K.us, S + 0.2, q("Сол жазда") + 0.5),
      { k: "pulse", ll: L.midway, color: K.gold, a: S + 0.5, b: q("Сол жазда") },
      full("midway", q("американ") - 0.2, q("Тынық мұхиттағы") + 1.2, "Мидуэй шайқасы", "1942"),
      { k: "chip", ll: L.midway, text: "4 АВИАНОСЕЦ БАТТЫ", bg: K.jp, fg: "#fff", dy: -80, a: q("төрт жапон"), b: q("Сол жазда") },
      ...eu41(q("Сол жазда") - 0.3), R("occ_n42", K.occ, q("Сол жазда") - 0.3), R("libya", K.it, q("Сол жазда") - 0.3), R("egypt", K.uk, q("Сол жазда") - 0.3, undefined, { op: 0.6 }),
      R("ax_eg42", K.occ, q("Сол жазда") - 0.3, q("Африкада") + 3), R("nafr", K.vi, q("Сол жазда") - 0.3, undefined, { op: 0.7 }),
      { k: "front", pts: F42, a: q("Сол жазда"), d: 1.6, b: E },
      { k: "arrow", pts: [[38.5, 47.5], [40.5, 45.5], [42.0, 44.2]], color: K.de, width: 14, a: q("Кавказ"), d: 1.4, b: q("Он тоғызыншы") },
      { k: "icon", ll: [43, 43.6], g: "oil", size: 52, label: "КАВКАЗ", a: q("Кавказ") + 0.4, b: q("Он тоғызыншы") },
      { k: "arrow", pts: [[39.0, 49.5], [41.5, 49.0], [44.0, 48.75]], color: K.de, width: 14, a: q("Сталинградқа"), d: 1.4, b: q("Он тоғызыншы") },
      full("stalingrad", q("Қала үшін") - 0.2, q("Он тоғызыншы") - 0.2, "Сталинград", "1942"),
      { k: "arrow", pts: [[42.0, 50.0], [43.0, 49.3], [43.4, 48.8]], color: K.su, width: 15, a: q("Он тоғызыншы"), d: 1.4, b: E },
      { k: "arrow", pts: [[45.0, 47.6], [44.3, 48.2], [43.6, 48.6]], color: K.su, width: 15, a: q("екі жақтан"), d: 1.4, b: E },
      { k: "pulse", ll: L.stal, color: K.red, a: q("қоршауға"), b: q("Африкада") },
      { k: "card", pic: PIC.paulus, name: "Фридрих Паулюс", years: "тұтқынға түскен фельдмаршал", side: "l", a: q("Паулюс") - 0.3, b: q("Африкада") },
      { k: "big", text: "91 000", sub: "неміс тұтқыны", a: q("тоқсан") - 0.2, b: q("Африкада") - 0.2, y: -300 },
      { k: "pulse", ll: L.alamein, color: K.gold, a: q("Эль-Аламейн"), b: E },
      { k: "arrow", pts: [[29.5, 30.7], [27.0, 31.3], [24.5, 31.8]], color: K.uk, width: 14, a: q("Роммельді"), d: 1.4, b: E },
      { k: "card", pic: PIC.montgomery, name: "Бернард Монтгомери", years: "Британия генералы", side: "r", a: q("британдықтар"), b: E },
      { k: "arrow", pts: [[-30, 36], [-15, 34.5], [-7.6, 33.6]], color: K.us, width: 13, a: q("Мароккоға") - 0.4, d: 1.4, b: E },
      { k: "arrow", pts: [[-5, 37.5], [0, 36.5], [3.0, 36.8]], color: K.us, width: 12, a: q("Мароккоға") - 0.2, d: 1.4, b: E },
    ],
  };
};

// 24. Kursk & Italy — July 1943 biggest tank battle; Sicily; Mussolini falls; Germans hold the north; Tehran; the Holocaust.
export const s24 = (): Spec => {
  const { q, S, E } = cues(24);
  return {
    sec: 24,
    shots: [[S, 36.5, 51.5, 14], [q("Сол кезде"), 14, 40, 22], [q("Тегеранда"), 45, 42, 46], [q("Ал басып"), 20, 51, 24]],
    dates: [[S, "ШІЛДЕ 1943"], [q("Сол кезде"), "ШІЛДЕ 1943"], [q("Италияда"), "ҚЫРКҮЙЕК 1943"], [q("Тегеранда"), "ҚАРАША 1943"], [q("Ал басып"), "1941–1945"]],
    els: [
      R("ussr41", K.su, S + 0.2), R("occ_43", K.occ, S + 0.2), R("de41", K.de, S + 0.2), R("occ41", K.occ, S + 0.2), R("ax41", K.ax, S + 0.2),
      R("frocc", K.occ, S + 0.2), R("vichy", K.occ, S + 0.2), R("uk", K.uk, S + 0.2), R("nafr", K.us, S + 0.2, undefined, { op: 0.6 }), R("libya", K.uk, S + 0.2, undefined, { op: 0.6 }),
      { k: "front", pts: F43, a: S + 0.3, d: 1.2, b: E },
      { k: "pulse", ll: L.kursk, color: K.gold, a: q("Курск"), b: q("Сол кезде") },
      { k: "icon", ll: [36.0, 52.6], g: "tank", size: 54, color: K.de, a: q("танк"), b: q("Сол кезде") },
      { k: "icon", ll: [36.4, 51.0], g: "tank", size: 54, color: K.de, a: q("танк") + 0.2, b: q("Сол кезде") },
      { k: "icon", ll: [37.2, 51.8], g: "tank", size: 54, color: K.su, a: q("танк") + 0.4, b: q("Сол кезде") },
      full("kursk", q("Германия соңғы") - 0.1, q("Сол кезде") - 0.2, "Курск шайқасы", "1943"),
      { k: "chip", ll: L.kursk, text: "ҚОРҒАНЫС ЖАРЫЛМАДЫ", bg: K.su, fg: "#fff", dy: -80, a: q("жара"), b: q("Сол кезде") },
      { k: "arrow", pts: [[10.5, 35.8], [12.5, 36.6], [14.2, 37.2]], color: K.us, width: 13, a: q("Сицилияға") - 0.4, d: 1.2, b: E },
      R("it_s43", K.us, q("Италияда"), undefined, { op: 0.75, grow: [15.6, 38.1], gd: 2.0 }),
      R("it_n43", K.occ, q("Бірақ Германия"), undefined, { flash: q("солтүстігін") }),
      { k: "x", ll: [12.5, 42.0], size: 70, a: q("кетірілді"), b: q("Тегеранда") },
      { k: "chip", ll: [12.5, 42.0], text: "МУССОЛИНИ ҚҰЛАДЫ", bg: K.white, dy: 70, a: q("кетірілді"), b: q("Тегеранда") },
      { k: "pulse", ll: L.tehran, color: K.gold, a: q("Тегеранда"), b: q("Ал басып") },
      full("tehran", q("Тегеранда") + 0.3, q("Ал басып") - 0.2, "Тегеран конференциясы: Сталин, Рузвельт, Черчилль", "1943"),
      { k: "dim", a: q("Ал басып"), b: E },
      { k: "icon", ll: [19.2, 50.03], g: "candle", size: 50, a: q("миллиондаған"), b: E },
      { k: "icon", ll: [22.05, 52.63], g: "candle", size: 50, a: q("миллиондаған") + 0.3, b: E },
      { k: "icon", ll: [22.6, 51.22], g: "candle", size: 50, a: q("миллиондаған") + 0.6, b: E },
      { k: "icon", ll: [23.0, 51.8], g: "candle", size: 50, a: q("миллиондаған") + 0.9, b: E },
      { k: "big", text: "6 000 000", sub: "Холокост құрбандары", color: "#fff", a: q("алты миллион") - 0.2, y: -300 },
    ],
  };
};

// 25. Two fronts — 6 June 1944 Normandy; 150 000 men; Bagration; Paris freed; Germany squeezed; bombers; oil runs out.
export const s25 = (): Spec => {
  const { q, S, E } = cues(25);
  return {
    sec: 25,
    shots: [[S, -0.5, 49.5, 12], [q("Екі аптадан"), 28, 54, 22], [q("Тамызда"), 2.5, 48.8, 16], [q("Германия енді"), 14, 51, 40], [q("Неміс қалаларын"), 11, 51, 20]],
    dates: [[S, "6 МАУСЫМ 1944"], [q("Екі аптадан"), "22 МАУСЫМ 1944"], [q("Тамызда"), "25 ТАМЫЗ 1944"], [q("Германия енді"), "КҮЗ 1944"]],
    els: [
      R("ussr41", K.su, S + 0.2), R("occ_44", K.occ, S + 0.2, q("Германия енді") + 0.5), R("de41", K.de, S + 0.2), R("occ41", K.occ, S + 0.2), R("ax41", K.ax, S + 0.2),
      R("frocc", K.occ, S + 0.2, q("Тамызда") + 0.6), R("vichy", K.occ, S + 0.2, q("Тамызда") + 0.6), R("uk", K.uk, S + 0.2), R("it_s43", K.us, S + 0.2, undefined, { op: 0.75 }),
      R("it_n43", K.occ, S + 0.2),
      { k: "arrow", pts: [[-1.2, 50.8], [-0.9, 50.0], [-0.6, 49.4]], color: K.us, width: 14, a: q("Нормандия") - 0.5, d: 1.2, b: q("Екі аптадан") },
      { k: "arrow", pts: [[0.6, 50.7], [0.0, 49.9], [-0.3, 49.35]], color: K.uk, width: 14, a: q("Нормандия") - 0.3, d: 1.2, b: q("Екі аптадан") },
      R("norm44", K.us, q("жағалауына"), q("Тамызда") + 0.6, { flash: q("жағалауына") + 0.3 }),
      full("jaws", q("тарихтағы ең") - 0.2, q("Екі аптадан") - 0.1, "Нормандия, «Омаха» жағалауы", "6.06.1944"),
      { k: "card", pic: PIC.eisenhower, name: "Дуайт Эйзенхауэр", years: "одақтастар қолбасшысы", side: "r", a: q("Бір күнде") - 0.4, b: q("Екі аптадан") - 0.1 },
      { k: "big", text: "150 000+", sub: "бір күнде жағаға шықты", a: q("жүз елу") - 0.2, b: q("Екі аптадан") - 0.2, y: -300 },
      { k: "arrow", pts: [[31.5, 55.0], [28.5, 54.4], [25.5, 54.0]], color: K.su, width: 15, a: q("«Багратион»") - 0.4, d: 1.6, b: q("Тамызда") },
      { k: "arrow", pts: [[31.0, 52.8], [28.5, 53.3], [27.6, 53.9]], color: K.su, width: 15, a: q("«Багратион»") - 0.2, d: 1.6, b: q("Тамызда") },
      { k: "pulse", ll: L.minsk, color: K.gold, a: q("бүтін"), b: q("Тамызда") },
      { k: "chip", ll: L.minsk, text: "«БАГРАТИОН»", bg: K.su, fg: "#fff", dy: -80, a: q("«Багратион»"), b: q("Тамызда") },
      R("fr_lib44", K.fr, q("Тамызда"), undefined, { grow: [-0.6, 49.3], gd: 2.4 }),
      full("parislib", q("Париж") - 0.1, q("Германия енді") - 0.1, "Азат етілген Париж", "1944", { fit: "contain" }),
      { k: "card", pic: PIC.degaulle, name: "Шарль де Голль", years: "«Еркін Франция»", side: "l", a: q("азат") - 0.2, b: q("Германия енді") - 0.1 },
      { k: "front", pts: F44, a: q("Германия енді") - 0.3, d: 1.4, b: E },
      { k: "arrow", pts: [[3.0, 49.5], [5.5, 50.0], [7.0, 50.4]], color: K.us, width: 12, a: q("екі майданның"), d: 1.0, b: E },
      { k: "arrow", pts: [[25.0, 52.5], [22.0, 52.4], [20.0, 52.3]], color: K.su, width: 12, a: q("екі майданның") + 0.2, d: 1.0, b: E },
      { k: "icon", ll: [8.5, 51.2], g: "plane", size: 50, color: K.uk, bob: true, a: q("бомбалаушы"), b: E },
      { k: "icon", ll: [11.5, 52.5], g: "plane", size: 50, color: K.us, bob: true, a: q("бомбалаушы") + 0.3, b: E },
      { k: "icon", ll: [12.5, 50.6], g: "fire", size: 46, a: q("қиратты"), b: E },
      { k: "icon", ll: [10.0, 49.6], g: "oil", size: 54, label: "МҰНАЙ ТАУСЫЛДЫ", a: q("мұнай"), b: E },
    ],
  };
};

// 26. Pacific — island hopping: Guadalcanal, Saipan, Philippines, Iwo Jima; Leyte Gulf Oct 1944; kamikaze; Okinawa 1945.
export const s26 = (): Spec => {
  const { q, S, E } = cues(26);
  return {
    sec: 26,
    shots: [[S, 148, 12, 70], [q("Мың тоғыз жүз қырық төртінші"), 125, 11, 26], [q("Сонда"), 135, 22, 46], [q("Мың тоғыз жүз қырық бесінші"), 130, 28, 24]],
    dates: [[S, "1942–1945"], [q("Мың тоғыз жүз қырық төртінші"), "ҚАЗАН 1944"], [q("Мың тоғыз жүз қырық бесінші"), "СӘУІР 1945"]],
    els: [
      R("jp42", K.jpo, S + 0.2), R("jp38", K.jp, S + 0.2), R("aus", K.uk, S + 0.2, undefined, { op: 0.6 }), R("india", K.uk, S + 0.2, undefined, { op: 0.4 }),
      { k: "route", pts: [[165, -14], L.guadal, [152, 4], L.saipan, [132, 12], L.leyte, [136, 20], L.iwo, [133, 25], L.okinawa], color: K.us, a: q("аралдан") - 0.3, d: 5.5, b: E },
      { k: "plate", ll: L.guadal, text: "ГУАДАЛКАНАЛ", side: "r", a: q("Гуадалканал"), b: E },
      { k: "plate", ll: L.saipan, text: "САЙПАН", side: "r", a: q("Сайпан"), b: E },
      { k: "plate", ll: L.leyte, text: "ФИЛИППИН", side: "l", a: q("Филиппин"), b: E },
      { k: "plate", ll: L.iwo, text: "ИВОДЗИМА", side: "r", a: q("Иводзима"), b: E },
      full("iwojima", q("Иводзима") + 0.3, q("Мың тоғыз жүз қырық төртінші") - 0.2, "Иводзима", "1945"),
      { k: "chip", ll: [150, 0], text: "СОҢҒЫ АДАМЫНА ДЕЙІН", bg: K.white, dy: 0, a: q("соңғы адамына") - 0.5, b: q("Мың тоғыз жүз қырық төртінші") },
      { k: "pulse", ll: L.leyte, color: K.gold, a: q("Лейте"), b: q("Сонда") },
      { k: "chip", ll: L.leyte, text: "ЕҢ ІРІ ТЕҢІЗ ШАЙҚАСЫ", g: "fleet", bg: K.white, dx: 200, dy: -70, a: q("ең ірі"), b: q("Сонда") },
      { k: "x", ll: [127.5, 12.5], size: 80, a: q("жойылды"), b: q("Сонда") + 0.5 },
      full("kamikaze", q("камикадзе") - 1.6, q("Мың тоғыз жүз қырық бесінші") - 0.1, "Камикадзе шабуылы", "1945"),
      { k: "arrow", pts: [[134, 23.5], [130.5, 25.2], [128.0, 26.2]], color: K.us, width: 14, a: q("Окинаваға") - 0.4, d: 1.2, b: E },
      { k: "pulse", ll: L.okinawa, color: K.red, a: q("Окинаваға"), b: E },
      full("okinawa", q("Жапонияның өз") - 0.1, E, "Окинава", "1945"),
    ],
  };
};

// 27. Berlin — Yalta Feb 1945; April assault; 30 April; Koshkarbayev at the Reichstag; 8 May; Hiroshima & Nagasaki; Manchuria; 2 Sept; the end.
export const s27 = (): Spec => {
  const { q, S, E } = cues(27);
  return {
    sec: 27,
    shots: [[S, 34.2, 44.5, 14], [q("Сәуірде"), 15, 52.5, 16], [q("Сегізінші"), 14, 51.5, 30], [q("Тамызда"), 133, 38, 40], [q("Екінші қыркүйекте"), 100, 40, 160]],
    dates: [[S, "АҚПАН 1945"], [q("Сәуірде"), "СӘУІР 1945"], [q("Отызыншы"), "30 СӘУІР 1945"], [q("Сегізінші"), "8 МАМЫР 1945"], [q("Тамызда"), "ТАМЫЗ 1945"], [q("Екінші қыркүйекте"), "2 ҚЫРКҮЙЕК 1945"]],
    els: [
      R("ussr41", K.su, S + 0.2), R("de41", K.de, S + 0.2, q("Сегізінші") + 0.5), R("uk", K.uk, S + 0.2), R("fr", K.fr, S + 0.2), R("it38", K.us, S + 0.2, undefined, { op: 0.6 }),
      R("pl30", K.su, S + 0.2, undefined, { op: 0.7 }),
      { k: "pulse", ll: L.yalta, color: K.gold, a: S + 0.4, b: q("Сәуірде") },
      full("yalta", q("Ялтада") - 0.2, q("Сәуірде") - 0.1, "Ялта: Черчилль, Рузвельт, Сталин", "1945"),
      { k: "arrow", pts: [[18.0, 52.6], [16.0, 52.6], [14.2, 52.55]], color: K.su, width: 16, a: q("Берлинге") - 0.4, d: 1.4, b: q("Сегізінші") },
      { k: "arrow", pts: [[17.0, 51.0], [15.0, 51.8], [13.8, 52.3]], color: K.su, width: 15, a: q("Берлинге") - 0.2, d: 1.4, b: q("Сегізінші") },
      { k: "arrow", pts: [[8.5, 51.8], [10.5, 52.0], [12.0, 52.0]], color: K.us, width: 13, a: q("Берлинге"), d: 1.4, b: q("Сегізінші") },
      { k: "pulse", ll: L.berlin, color: K.red, a: q("Отызыншы"), b: q("Сегізінші") },
      full("reichstag", q("Сол күні") - 0.3, q("Сегізінші") - 0.1, "Берлиндегі жеңіс мерекесі", "1945", { fit: "contain" }),
      { k: "card", pic: PIC.koshkarbayev, name: "Рақымжан Қошқарбаев", years: "1924–1988", sub: "Рейхстагқа ту тіккендердің бірі", side: "l", a: q("Рақымжан") - 0.4, b: q("Сегізінші") + 0.3 },
      R("de45", K.su, q("Сегізінші") - 0.2, q("Тамызда") + 0.5, { op: 0.6 }),
      { k: "big", text: "СӨЗСІЗ ТІЗЕ БҮГУ", sub: "8 мамыр 1945", a: q("сөзсіз") - 0.3, b: q("Тамызда") - 0.2, y: -300 },
      R("jp42", K.jpo, q("Тамызда") - 0.3, q("Екінші қыркүйекте") + 0.5), R("jp38", K.jp, q("Тамызда") - 0.3), R("ussr45", K.su, q("Тамызда") - 0.3),
      { k: "pulse", ll: L.hiroshima, color: K.red, a: q("Хиросима"), b: q("Екінші қыркүйекте") },
      { k: "pulse", ll: L.nagasaki, color: K.red, a: q("Нагасакиге"), b: q("Екінші қыркүйекте") },
      full("hiroshima", q("атом") - 0.3, q("ал Кеңес") - 0.1, "Хиросима", "6.08.1945", { fit: "contain" }),
      { k: "arrow", pts: [[116, 49.5], [120, 46.5], [123.4, 44.5]], color: K.su, width: 14, a: q("Маньчжурияға") - 0.5, d: 1.4, b: E },
      { k: "arrow", pts: [[133, 48.5], [130, 46], [127, 44.8]], color: K.su, width: 14, a: q("Маньчжурияға") - 0.3, d: 1.4, b: E },
      R("manch", K.su, q("Маньчжурияға"), undefined, { op: 0.6, grow: [127, 47], gd: 2.0 }),
      full("missouri", q("тізе бүкті") - 0.5, E, "«Миссури» линкоры, Токио шығанағы", "2.09.1945"),
    ],
  };
};

// 28. Summary — the five steps again; what decided the war; Kazakhstan: 1.2 million, 400 000+ did not return; the UN; the world splits in two.
export const s28 = (): Spec => {
  const { q, S, E } = cues(28);
  return {
    sec: 28,
    shots: [[S, 30, 45, 80], [q("Соғысты"), 40, 45, 150], [q("Қазақстаннан"), 66, 48, 40], [q("Соғыстан кейін"), -30, 42, 110], [q("Бірақ әлем"), 30, 45, 230]],
    dates: [[S, "1919 → 1945"], [q("Соғыстан кейін"), "1945"]],
    els: [
      { k: "dim", a: S, b: q("Соғысты") },
      { k: "reasons", items: STEPS, lit: 1, on: q("Версаль"), title: STT, a: q("Версаль") - 0.2, b: q("Дағдарыс") - 0.05 },
      { k: "reasons", items: STEPS, lit: 2, on: q("Дағдарыс"), title: STT, a: q("Дағдарыс") - 0.05, b: q("Маньчжурия") - 0.05 },
      { k: "reasons", items: STEPS, lit: 3, on: q("Маньчжурия"), title: STT, a: q("Маньчжурия") - 0.05, b: q("Мюнхен") - 0.05 },
      { k: "reasons", items: STEPS, lit: 4, on: q("Мюнхен"), title: STT, a: q("Мюнхен") - 0.05, b: q("пакт") - 0.05 },
      { k: "reasons", items: STEPS, lit: 5, on: q("пакт"), title: STT, a: q("пакт") - 0.05, b: q("Соғысты") + 0.3 },
      R("ussr45", K.su, q("Соғысты") - 0.3), R("usa", K.us, q("Соғысты") - 0.3), R("uk", K.uk, q("Соғысты") - 0.3), R("kz", K.kz, q("Соғысты") - 0.3, undefined, { ol: 2 }),
      { k: "chip", ll: [60, 58], text: "КЕҢЕС ОДАҒЫНЫҢ ТӨЗІМІ", g: "soldier", bg: K.su, fg: "#fff", dy: 0, a: q("төзімі"), b: q("Қазақстаннан") },
      { k: "chip", ll: [-95, 40], text: "АМЕРИКА ЗАУЫТТАРЫ", g: "factory", bg: K.us, dy: 0, a: q("Америка зауыттары"), b: q("Қазақстаннан") },
      { k: "chip", ll: [10, 48], text: "ОДАҚТАСТАР БІРЛІГІ", g: "flag", bg: K.uk, dy: 0, a: q("бірлігі"), b: q("Қазақстаннан") },
      { k: "big", text: "1 200 000", sub: "қазақстандық майданға аттанды", color: "#fff", a: q("бір миллион") - 0.2, b: q("олардың") + 0.2, y: -300 },
      { k: "big", text: "400 000+", sub: "оралмады", color: K.red, a: q("төрт жүз") - 0.1, b: q("Соғыстан кейін") - 0.2, y: -300 },
      { k: "icon", ll: [67, 48.5], g: "candle", size: 60, a: q("оралмады"), b: q("Соғыстан кейін") },
      { k: "pulse", ll: L.sf, color: K.gold, a: q("Біріккен"), b: q("Бірақ әлем") },
      full("un", q("Біріккен") - 0.3, q("Бірақ әлем") + 0.2, "БҰҰ жарғысына қол қою, Сан-Франциско", "1945"),
      R("de45", K.de, q("Бірақ әлем") - 0.3, undefined, { op: 0.6 }), R("fr", K.us, q("Бірақ әлем") - 0.3, undefined, { op: 0.6 }), R("it38", K.us, q("Бірақ әлем") - 0.3, undefined, { op: 0.6 }),
      R("pl30", K.su, q("Бірақ әлем") - 0.3, undefined, { op: 0.7 }), R("cz30", K.su, q("Бірақ әлем") - 0.3, undefined, { op: 0.7 }), R("hu38", K.su, q("Бірақ әлем") - 0.3, undefined, { op: 0.7 }),
      R("ro38", K.su, q("Бірақ әлем") - 0.3, undefined, { op: 0.7 }), R("bg38", K.su, q("Бірақ әлем") - 0.3, undefined, { op: 0.7 }), R("jp45", K.us, q("Бірақ әлем") - 0.3, undefined, { op: 0.6 }),
      { k: "front", pts: [[13.0, 55.0], [12.0, 53.8], [11.0, 51.5], [12.5, 50.3], [13.8, 48.8], [16.5, 47.8], [16.0, 46.5], [14.0, 45.5]], color: "#fff", a: q("екіге") - 0.2, d: 1.4, b: E },
      { k: "chip", ll: [13, 50], text: "ЕКІГЕ БӨЛІНДІ", bg: K.white, dy: -150, a: q("екіге"), b: E },
      { k: "big", text: "КЕЛЕСІ ТАРИХ…", color: K.gold, a: q("Ал ол") - 0.1, y: 300 },
    ],
  };
};
