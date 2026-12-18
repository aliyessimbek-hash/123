// KazMap №7 — sections 0–8: hook → the steppe in the empire → land → war & taxes → the decree → the lists → the spark → Alash → Zhetysu.
import { cues, El, Spec } from "../engine7";
import { CAUSES, CT, F16, full, K, L, PIC } from "./common";

export const R = (id: string, color: string, a: number, b?: number, o: Partial<Extract<El, { k: "reg" }>> = {}): El => ({ k: "reg", id, color, a, b, ...o });
// Central Asia in 1916: the empire around, the two governorates-general, the protectorates and the neighbours.
export const ca = (a: number, b?: number, o: { obl?: boolean } = {}): El[] => [
  R("ru14", K.ru, a, b, { op: 0.55 }),
  ...(o.obl
    ? [R("ob_ural", K.ural, a, b), R("ob_turgai", K.turgai, a, b), R("ob_akmola", K.akmola, a, b), R("ob_semey", K.semey, a, b),
      R("ob_syr", K.syr, a, b), R("ob_zhet", K.zhet, a, b), R("ob_ferg", K.ferg, a, b), R("ob_samk", K.samk, a, b), R("ob_trans", K.trans, a, b),
      R("ob_bukey", K.bukey, a, b)]
    : [R("steppe", K.steppe, a, b), R("turk", K.turk, a, b)]),
  R("bukhara", K.prot, a, b, { op: 0.8 }), R("khiva", K.prot, a, b, { op: 0.8 }),
  R("xj", K.cn, a, b, { op: 0.75 }), R("china14", K.cn, a, b, { op: 0.75 }), R("persia", K.neu, a, b, { op: 0.6 }), R("afg", K.neu, a, b, { op: 0.6 }),
  R("mong14", K.neu, a, b, { op: 0.5 }),
];
// Europe in 1916: the Central Powers against Russia, Britain and France.
export const eu16 = (a: number, b?: number): El[] => [
  R("ru14", K.ru, a, b), R("de14", K.de, a, b), R("ah14", K.ah, a, b), R("ot14", K.ot, a, b, { op: 0.8 }),
  R("fr14", K.neu, a, b, { op: 0.6 }), R("uk14", K.neu, a, b, { op: 0.6 }), R("it14", K.neu, a, b, { op: 0.6 }), R("be14", K.neu, a, b, { op: 0.6 }),
];
// The rising spreading across the land: fire pulses from Khujand outwards.
export const RISE: [number, number][] = [L.khujand, L.jizzakh, L.tashkent, L.samarkand, L.andijan, L.chimkent, L.aulieata, L.pishpek, L.verny,
  L.karakol, L.kopal, L.perovsk, L.kazaly, L.irgiz, L.turgai, [65.5, 50.6], L.akmola, [76.5, 50.3], [52.5, 49.5]];
export const fires = (a: number, step: number, b?: number, pts = RISE): El[] =>
  pts.map((ll, i) => ({ k: "pulse", ll, color: K.red, a: a + i * step, b } as El));

// 0. Hook — summer 1916, haymaking; a decree reaches the auls; within weeks Khujand → Turgai ablaze; bare hands vs machine guns; Turgai half a year.
export const s00 = (): Spec => {
  const { q, S, E } = cues(0);
  return {
    sec: 0,
    shots: [[S, 66, 45, 30], [q("Ауылдарға"), 63, 46, 34], [q("Бірнеше аптаның"), 66, 45, 30], [q("Қаруы"), 66, 46, 32], [q("Ал Торғай"), 63.5, 49.6, 14],
      [q("Бұл жарлықта"), 66, 45, 34]],
    dates: [[S, "ЖАЗ 1916"]],
    els: [
      full("yurt", S, q("Ауылдарға") + 0.2, "Қазақ ауылы, Түркістан альбомы", "1870-жж.", { from: [0.5, 0.5, 1.0], to: [0.45, 0.55, 1.12] }),
      ...ca(q("Ауылдарға") - 0.3),
      { k: "tok", ll: [55, 51], pic: PIC.nicholas, name: "Николай II", size: 120, a: q("патшаның") - 0.2, b: q("Бірнеше аптаның") + 0.6 },
      { k: "icon", ll: [55, 51], g: "scroll", size: 60, color: K.gold, to: [64, 46], mv: [q("жарлығы"), q("жарлығы") + 1.6], a: q("жарлығы") - 0.2, b: q("Бірнеше аптаның") + 0.4 },
      ...fires(q("Бірнеше аптаның") + 0.2, 0.22, q("Бұл жарлықта") + 0.2),
      { k: "plate", ll: L.khujand, text: "ХОДЖЕНТ", side: "b", a: q("Ходженттен"), b: q("Қаруы") },
      { k: "plate", ll: L.turgai, text: "ТОРҒАЙ", side: "r", a: q("Торғайға"), b: q("Қаруы") },
      { k: "icon", ll: [70, 47.5], g: "horse", size: 58, color: K.rise, label: "ДАЛА ХАЛҚЫ", a: q("Қаруы"), b: q("Ал Торғай") },
      { k: "icon", ll: [62, 47.5], g: "cannon", size: 58, color: K.ru, label: "ПУЛЕМЕТ, ЗЕҢБІРЕК", a: q("пулеметі"), b: q("Ал Торғай") },
      { k: "pulse", ll: L.turgai, color: K.rise, r: 28, a: q("Ал Торғай"), b: q("Бұл жарлықта") + 0.3 },
      { k: "chip", ll: L.turgai, text: "ЖАРТЫ ЖЫЛ БАҒЫНБАДЫ", g: "hourglass", bg: K.white, dy: -90, a: q("жарты"), b: q("Бұл жарлықта") + 0.2 },
      { k: "big", text: "НЕГЕ?", color: K.gold, a: q("Неге"), b: q("Бүгін") + 0.4, y: -300 },
      { k: "icon", ll: [66, 44], g: "question", size: 70, a: q("Бұл жарлықта"), b: q("Неге") },
      { k: "title", ll: [66, 48.5], text: "1916 КӨТЕРІЛІС", size: 74, a: q("Бүгін"), b: E },
    ],
  };
};

// 1. The steppe in the empire — two governorates: the Steppe (Ural, Turgai, Akmola, Semey) and Turkestan (Syr Darya, Zhetysu); uyezds, volosts.
export const s01 = (): Spec => {
  const { q, S, E } = cues(1);
  return {
    sec: 1,
    shots: [[S, 65, 50, 95], [q("Ол екі"), 66, 46, 40], [q("Солтүстігі"), 66, 50, 34], [q("Оңтүстігі"), 70, 43, 26], [q("Әр облыс"), 66, 47, 36]],
    dates: [[S, "1900-ЖЖ."]],
    els: [
      R("ru14", K.ru, S + 0.2, q("Ол екі") + 0.3), R("de14", K.neu, S + 0.2, q("Ол екі") + 0.3, { op: 0.5 }), R("ah14", K.neu, S + 0.2, q("Ол екі") + 0.3, { op: 0.5 }),
      R("ot14", K.neu, S + 0.2, q("Ол екі") + 0.3, { op: 0.5 }), R("china14", K.cn, S + 0.2, q("Ол екі") + 0.3, { op: 0.6 }), R("xj", K.cn, S + 0.2, q("Ол екі") + 0.3, { op: 0.6 }),
      R("kz", K.kz, q("толығымен") - 0.2, q("Ол екі") + 0.3, { flash: 1 }),
      { k: "icon", ll: [44, 57], g: "crown", size: 64, color: K.gold, a: q("Ресей"), b: q("Ол екі") + 0.2 },
      ...ca(q("Ол екі")),
      R("ob_ural", K.ural, q("Орал") - 0.1, q("Әр облыс"), { flash: 1 }), R("ob_turgai", K.turgai, q("Торғай,") - 0.1, q("Әр облыс"), { flash: 1 }),
      R("ob_akmola", K.akmola, q("Ақмола") - 0.1, q("Әр облыс"), { flash: 1 }), R("ob_semey", K.semey, q("Семей") - 0.1, q("Әр облыс"), { flash: 1 }),
      R("ob_syr", K.syr, q("Сырдария") - 0.1, q("Әр облыс"), { flash: 1 }), R("ob_zhet", K.zhet, q("Жетісу") - 0.1, q("Әр облыс"), { flash: 1 }),
      ...ca(q("Әр облыс") - 0.2, undefined, { obl: true }),
      { k: "chip", ll: [66, 47], text: "ОБЛЫС → УЕЗД → БОЛЫС", bg: K.white, dy: 0, a: q("Әр облыс") + 0.3, b: q("Болыс басшыларын") + 0.6 },
      full("biis", q("Болыс басшыларын") - 0.2, q("нақты") + 0.2, "Билер соты, Түркістан альбомы", "1870-жж."),
      { k: "icon", ll: [64, 47.5], g: "ballot", size: 56, color: K.rise, label: "САЙЛАУ", a: q("нақты") - 0.6, b: E },
      { k: "icon", ll: [69, 47.5], g: "crown", size: 64, color: K.ru, label: "НАҚТЫ БИЛІК", a: q("нақты"), b: E },
    ],
  };
};

// 2. Land — settlers from the inner gubernias; the best land (rivers, winter camps, water); 40 million desyatinas; auls pushed into the sands.
export const s02 = (): Spec => {
  const { q, S, E } = cues(2);
  const set = (from: [number, number], to: [number, number], d: number): El =>
    ({ k: "arrow", pts: [from, [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2 + 1.5], to], color: K.set, width: 11, a: q("шаруа") + d, d: 1.6, b: q("Мың тоғыз жүз он жетінші") });
  return {
    sec: 2,
    shots: [[S, 62, 50, 44], [q("Ресейдің"), 56, 51, 50], [q("Оларға"), 70, 50, 26], [q("Мың тоғыз жүз он жетінші"), 66, 48, 34], [q("Көшпелі"), 66, 45, 28]],
    dates: [[S, "1890–1916"]],
    els: [
      ...ca(S, undefined, { obl: true }),
      { k: "icon", ll: [66, 48], g: "yurt", size: 76, color: K.gold, label: "ЖЕР", a: S + 0.3, b: q("Ресейдің") },
      set([49.5, 53.6], [54.8, 51.2], 0), set([51, 54.6], [62.8, 52.6], 0.25), set([53, 55.6], [69.5, 52.8], 0.5), set([56, 55.8], [77, 51.2], 0.75),
      set([71, 50.0], [76.8, 44.6], 1.0), set([50, 52.6], [61.5, 50.6], 1.25),
      { k: "chip", ll: [51, 54.6], text: "ҚОНЫС АУДАРУШЫЛАР", g: "people", bg: K.set, dy: -70, a: q("шаруа") + 0.3, b: q("Оларға") + 0.5 },
      { k: "icon", ll: [69.3, 53.2], g: "sea", size: 46, label: "ӨЗЕН БОЙЫ", a: q("өзен"), b: q("Мың тоғыз жүз он жетінші") },
      { k: "icon", ll: [73.5, 51.0], g: "yurt", size: 46, label: "ҚЫСТАУ", a: q("қыстаулар"), b: q("Мың тоғыз жүз он жетінші") },
      { k: "icon", ll: [77.2, 44.3], g: "bread", size: 46, label: "ШАБЫНДЫҚ", a: q("шабындықтар"), b: q("Мың тоғыз жүз он жетінші") },
      { k: "big", text: "40 000 000+", sub: "десятина жер алынды", color: K.gold, a: q("қырық") - 0.2, b: q("Көшпелі") - 0.1, y: -260 },
      { k: "dim", a: q("қырық") - 0.2, b: q("Көшпелі") },
      { k: "icon", ll: [67, 50], g: "yurt", size: 54, color: K.rise, to: [63.5, 45.2], mv: [q("ығыстырылды") - 0.6, q("ығыстырылды") + 1.0], a: q("Көшпелі") + 0.2, b: E },
      { k: "icon", ll: [73, 49], g: "yurt", size: 54, color: K.rise, to: [69, 44.6], mv: [q("ығыстырылды") - 0.4, q("ығыстырылды") + 1.2], a: q("Көшпелі") + 0.4, b: E },
      { k: "chip", ll: [66, 44.2], text: "ҚҰМ, СУСЫЗ ЖЕР", bg: K.white, dy: 80, a: q("құмды"), b: E },
      { k: "reasons", items: CAUSES, lit: 1, on: q("ашуы"), title: CT, a: q("Халықтың") - 0.2, b: E },
      full("migration", q("Халықтың") - 0.2, E, "Көшіп-қону, Түркістан альбомы", "1870-жж.", { from: [0.5, 0.55, 1.0], to: [0.5, 0.5, 1.1] }),
    ],
  };
};

// 3. War and taxes — 1914; Russia vs Germany & Austria-Hungary; Kazakhs not conscripted; taxes ×; horses, yurts, felt; defeats; workers needed.
export const s03 = (): Spec => {
  const { q, S, E } = cues(3);
  return {
    sec: 3,
    shots: [[S, 30, 52, 52], [q("Қазақтар"), 62, 48, 46], [q("Ал майданда"), 27, 53, 30], [q("Енді"), 44, 50, 70]],
    dates: [[S, "1914"], [q("Ал майданда"), "1915"]],
    els: [
      ...eu16(S),
      { k: "front", pts: F16, a: q("Бірінші") , d: 1.4, b: q("Қазақтар") + 0.4 },
      { k: "icon", ll: [13.4, 51.5], g: "eagle", size: 56, color: K.de, label: "ГЕРМАНИЯ", a: q("Германия"), b: q("Қазақтар") },
      { k: "icon", ll: [37.6, 55.7], g: "crown", size: 56, color: K.ru, a: q("Ресей"), b: q("Қазақтар") },
      ...ca(q("Қазақтар") - 0.3, q("Ал майданда") + 0.3),
      { k: "chip", ll: [66, 49], text: "ӘСКЕРГЕ АЛЫНБАЙТЫН", bg: K.white, g: "shield", dy: -60, a: q("алынбайтын") - 0.4, b: q("Салық") },
      { k: "reasons", items: CAUSES, lit: 2, on: q("Салық") + 0.3, title: CT, a: q("Салық") - 0.2, b: q("Ал майданда") - 0.3 },
      { k: "icon", ll: [62, 47], g: "money", size: 60, color: K.gold, label: "САЛЫҚ ×", a: q("Салық"), b: q("Ал майданда") },
      { k: "icon", ll: [66, 51], g: "horse", size: 50, to: [40, 53.5], mv: [q("мал,") + 0.2, q("мал,") + 2.2], a: q("мал,"), b: q("Ал майданда") },
      { k: "icon", ll: [70, 49], g: "yurt", size: 50, to: [40, 52], mv: [q("киіз үй") + 0.2, q("киіз үй") + 2.2], a: q("киіз үй") - 0.2, b: q("Ал майданда") },
      { k: "chip", ll: [70, 46], text: "БАҒА ҚЫМБАТТАДЫ", g: "bread", bg: K.white, dy: 60, a: q("Бағалар"), b: q("Ал майданда") },
      full("eastfront", q("Ал майданда") - 0.3, q("миллиондаған") + 1.4, "Шығыс майдан", "1914–1917", { from: [0.5, 0.86, 2.2], to: [0.46, 0.86, 2.35] }),
      { k: "front", pts: F16, a: q("Ал майданда"), d: 0.8, b: E },
      { k: "big", text: "МИЛЛИОНДАҒАН", sub: "шығын", color: "#fff", a: q("миллиондаған") + 1.5, b: q("Енді") + 0.3, y: -270 },
      { k: "icon", ll: [50, 47], g: "people", size: 66, color: K.gold, label: "ЖҰМЫС КҮШІ КЕРЕК", a: q("Енді") + 0.3, b: E },
      { k: "icon", ll: [44, 49], g: "question", size: 56, a: q("жаңа"), b: E },
    ],
  };
};

// 4. The decree — 25 June 1916, Nicholas II; men 19–43 to rear labour at the front; trenches, roads; ≈500 000; at haymaking.
export const s04 = (): Spec => {
  const { q, S, E } = cues(4);
  return {
    sec: 4,
    shots: [[S, 46, 54, 44], [q("Онда"), 60, 48, 52], [q("Олар окоп"), 40, 52, 40], [q("Барлығы"), 52, 50, 64], [q("Жарлық ешқандай"), 66, 47, 34]],
    dates: [[S, "25 МАУСЫМ 1916"]],
    els: [
      full("doc", S, q("Онда") - 0.2, "1916 жылғы жарлыққа қатысты құжаттар, ұлттық музей", "1916", { from: [0.42, 0.5, 1.0], to: [0.38, 0.45, 1.15] }),
      { k: "card", pic: PIC.nicholas, name: "Николай II", years: "1868–1918", sub: "Ресей императоры", side: "l", a: q("Николай") - 0.2, b: q("Онда") + 0.6 },
      ...ca(q("Онда") - 0.4),
      R("steppe", K.steppe, q("Онда") + 0.4, q("Олар окоп"), { flash: 1 }), R("turk", K.turk, q("Онда") + 0.4, q("Олар окоп"), { flash: 1 }),
      { k: "chip", ll: [66, 47], text: "19–43 ЖАС ЕР АЗАМАТТАР", g: "people", bg: K.white, size: 40, a: q("он тоғыз"), b: q("Олар окоп") + 0.4 },
      { k: "front", pts: F16, a: q("майдан"), d: 1.0, b: E },
      { k: "arrow", pts: [L.tashkent, [62, 46], L.orenburg, L.samara, [36, 54.5], [28.5, 53.7]], color: K.rise, width: 14, a: q("қара жұмысқа"), d: 2.0, b: q("Жарлық ешқандай") },
      { k: "arrow", pts: [L.akmola, [62, 53.5], [50, 54.5], [36, 53], [28.5, 51.2]], color: K.rise, width: 12, a: q("қара жұмысқа") + 0.3, d: 2.0, b: q("Жарлық ешқандай") },
      { k: "icon", ll: [30, 54.6], g: "wire", size: 48, label: "ОКОП", a: q("окоп"), b: q("Барлығы") + 0.5 },
      { k: "icon", ll: [33.5, 52.4], g: "rail", size: 48, label: "ЖОЛ", a: q("жол"), b: q("Барлығы") + 0.5 },
      { k: "icon", ll: [29.5, 50.6], g: "fort", size: 48, label: "ҚОРҒАНЫС", a: q("қорғаныс"), b: q("Барлығы") + 0.5 },
      { k: "big", text: "≈500 000", sub: "адам", color: K.gold, a: q("Барлығы") + 0.2, b: q("Жарлық ешқандай") + 0.2, y: -270 },
      { k: "icon", ll: [64, 49], g: "bread", size: 58, color: K.gold, label: "ШӨП ПЕН ЕГІН", a: q("шөп"), b: E },
      { k: "chip", ll: [68, 45.8], text: "ЕШҚАНДАЙ ДАЙЫНДЫҚСЫЗ", bg: K.red, fg: "#fff", dy: 70, a: q("ешқандай") + 0.2, b: E },
    ],
  };
};

// 5. The lists — volost heads & aul elders; bribes: the rich bought their sons out, the poor written in; no papers on age; the rumour; anger.
export const s05 = (): Spec => {
  const { q, S, E } = cues(5);
  return {
    sec: 5,
    shots: [[S, 66, 47, 32], [q("Байлар"), 65.5, 47.5, 26], [q("Жасты"), 66, 47, 30], [q("Халық арасында"), 66, 46, 36]],
    dates: [[S, "ШІЛДЕ 1916"]],
    els: [
      ...ca(S, undefined, { obl: true }),
      { k: "icon", ll: [66, 48], g: "scroll", size: 82, color: K.gold, label: "ТІЗІМ", a: S + 0.3, b: q("Халық арасында") },
      { k: "chip", ll: [66, 48], text: "БОЛЫС ПЕН СТАРШЫН", g: "pen", bg: K.white, dy: -110, a: q("болыстар"), b: q("Сол сәтте") + 0.5 },
      { k: "icon", ll: [63.2, 47.4], g: "money", size: 60, color: K.gold, label: "ПАРА", a: q("парақорлық"), b: q("Жасты") },
      { k: "icon", ll: [64.6, 48.6], g: "people", size: 52, color: K.steppe, to: [62.6, 50.0], mv: [q("тізімнен"), q("тізімнен") + 1.2], label: "БАЙ БАЛАСЫ", a: q("Байлар"), b: q("Жасты") },
      { k: "icon", ll: [70.2, 46.4], g: "people", size: 52, color: K.rise, to: [67.4, 47.6], mv: [q("кедейлердің"), q("кедейлердің") + 1.2], label: "КЕДЕЙ БАЛАСЫ", a: q("кедейлердің") - 0.3, b: q("Жасты") },
      { k: "chip", ll: [66, 45.5], text: "ЖАСЫН ДӘЛЕЛДЕЙТІН ҚҰЖАТ ЖОҚ", g: "question", bg: K.white, dy: 60, a: q("Жасты"), b: q("Халық арасында") },
      { k: "chip", ll: [66, 46], text: "«ЖІГІТТЕРДІ СОҒЫСҚА АЙДАП, ОҚҚА БАЙЛАЙДЫ»", bg: K.red, fg: "#fff", size: 40, dy: -120, a: q("жігіттерді") - 0.2, b: E },
      ...fires(q("Ашу-ыза") - 0.2, 0.08, E, [[64, 47], [67.5, 46.2], [69.5, 47.6], [65.5, 45.4], [62.5, 48.4], [71.2, 45.4]]),
      { k: "reasons", items: CAUSES, lit: 3, on: q("Ашу-ыза") + 0.2, title: CT, a: q("Ашу-ыза") - 0.2, b: E },
      { k: "big", text: "АШУ-ЫЗА", color: K.red, a: q("шегіне"), b: E, y: 250 },
    ],
  };
};

// 6. The spark — 4 July Khujand; clash with police; Jizzakh; spreads; volost offices surrounded, lists burnt; 17 July martial law.
export const s06 = (): Spec => {
  const { q, S, E } = cues(6);
  return {
    sec: 6,
    shots: [[S, 69.2, 40.5, 8], [q("Бірнеше күннен"), 68.6, 40.3, 9], [q("Осыдан"), 68, 44, 34], [q("Халық болыс"), 69, 44, 22], [q("Он жетінші"), 68, 42, 24]],
    dates: [[S, "4 ШІЛДЕ 1916"], [q("Бірнеше күннен"), "13 ШІЛДЕ"], [q("Он жетінші"), "17 ШІЛДЕ"]],
    els: [
      ...ca(S, undefined, { obl: true }),
      { k: "plate", ll: L.khujand, text: "ХОДЖЕНТ", side: "t", a: S + 0.2, b: q("Осыдан") },
      { k: "pulse", ll: L.khujand, color: K.red, r: 28, a: q("ұшқын"), b: E },
      { k: "icon", ll: [69.62, 40.55], g: "fire", size: 56, a: q("тұтанды") - 0.2, b: q("Осыдан") },
      { k: "icon", ll: [70.2, 40.1], g: "battle", size: 50, label: "ПОЛИЦИЯ", a: q("полициямен"), b: q("Осыдан") },
      { k: "plate", ll: L.jizzakh, text: "ЖИЗАҚ", side: "l", a: q("Жизақта"), b: q("Осыдан") + 0.5 },
      { k: "icon", ll: [67.84, 40.4], g: "fire", size: 60, a: q("Жизақта") + 0.2, b: q("Осыдан") + 0.5 },
      ...fires(q("Осыдан") + 0.2, 0.14, E),
      { k: "icon", ll: [66, 48], g: "fire", size: 52, a: q("қазақ даласына"), b: E },
      { k: "icon", ll: [71, 44], g: "fire", size: 52, a: q("Түркістанға"), b: E },
      { k: "icon", ll: [70.5, 43.6], g: "scroll", size: 64, color: K.gold, label: "ТІЗІМДЕР ӨРТЕНДІ", a: q("тізімдерді") - 0.4, b: q("Он жетінші") },
      { k: "icon", ll: [71.4, 43.0], g: "fire", size: 50, a: q("өртеді") - 0.2, b: q("Он жетінші") },
      R("turk", K.red, q("соғыс жағдайы") - 0.3, E, { hatch: true }),
      { k: "chip", ll: [68, 42], text: "СОҒЫС ЖАҒДАЙЫ", g: "chain", bg: K.red, fg: "#fff", dy: -100, a: q("соғыс жағдайы"), b: E },
    ],
  };
};

// 7. Alash intellectuals — Bokeikhanov, Baitursynuly, Dulatuly; bare hands vs cannon means massacre; called to avoid bloodshed, ask for delay; Bokeikhanov went to the front.
export const s07 = (): Spec => {
  const { q, S, E } = cues(7);
  return {
    sec: 7,
    shots: [[S, 66, 49, 30], [q("Олар"), 66, 48, 26], [q("Кейін Әлихан"), 46, 52, 48]],
    dates: [[S, "1916"]],
    els: [
      full("trio", S, q("Байтұрсынұлы") + 0.2, "Ахмет Байтұрсынұлы, Әлихан Бөкейхан, Міржақып Дулатұлы", "1913", { fit: "contain", from: [0.5, 0.45, 1.0], to: [0.5, 0.45, 1.06] }),
      ...ca(q("Сол кезде") + 0.5, undefined, { obl: true }),
      { k: "card", pic: PIC.bokeikhanov, name: "Әлихан Бөкейхан", years: "1866–1937", sub: "Алаш көсемі", side: "l", a: q("Байтұрсынұлы") + 0.3, b: q("Олар") + 0.2 },
      { k: "card", pic: PIC.baitursynov, name: "Ахмет Байтұрсынұлы", years: "1872–1937", sub: "«Қазақ» газетінің редакторы", side: "r", a: q("Дулатұлы") - 0.2, b: q("Олар") + 0.2 },
      { k: "card", pic: PIC.dulatov, name: "Міржақып Дулатұлы", years: "1885–1935", sub: "«Оян, қазақ!» авторы", side: "l", a: q("ауыр") - 0.2, b: q("Олар") + 1.6 },
      { k: "icon", ll: [62, 48], g: "people", size: 64, color: K.rise, label: "ҚАРУСЫЗ ХАЛЫҚ", a: q("қарусыз"), b: q("Сондықтан") },
      { k: "icon", ll: [70, 48], g: "cannon", size: 64, color: K.ru, label: "ЗЕҢБІРЕК, ПУЛЕМЕТ", a: q("зеңбірек"), b: q("Сондықтан") },
      { k: "chip", ll: [66, 48], text: "ЖАППАЙ ҚЫРҒЫН ҚАУПІ", g: "skull", bg: K.red, fg: "#fff", dy: 100, a: q("қырғынға"), b: q("Сондықтан") + 0.3 },
      { k: "icon", ll: [66, 49], g: "shield", size: 72, color: K.gold, label: "ҚАНТӨГІСТЕН САҚТАУ", a: q("Сондықтан"), b: q("Кейін Әлихан") },
      { k: "chip", ll: [66, 47], text: "ЖАРЛЫҚТЫ КЕЙІНГЕ ҚАЛДЫРУ", g: "pen", bg: K.white, dy: 110, a: q("кейінге"), b: q("Кейін Әлихан") + 0.3 },
      { k: "front", pts: F16, a: q("Кейін Әлихан"), d: 1.0, b: E },
      { k: "tok", ll: L.akmola, pic: PIC.bokeikhanov, name: "Бөкейхан", size: 110, to: [30, 52.5], mv: [q("майдан") - 0.3, q("майдан") + 2.4], a: q("Кейін Әлихан") + 0.2, b: E },
      { k: "icon", ll: [28.4, 51.0], g: "people", size: 52, color: K.rise, label: "ҚАЗАҚ ЖІГІТТЕРІ", a: q("жігіттеріне") - 0.4, b: E },
    ],
  };
};

// 8. Zhetysu — fiercest; August: Kastek, Samsy, Uzynagash (Bekbolat Ashekeev); Shelek & Kegen (Tokash Bokin); Karakol & Tokmak; Jambyl; spears & old guns.
export const s08 = (): Spec => {
  const { q, S, E } = cues(8);
  return {
    sec: 8,
    shots: [[S, 77, 44, 22], [q("Тамызда"), 76, 43.2, 7], [q("Шелек"), 78.4, 43.3, 7], [q("Қырғыз"), 76.8, 42.6, 9], [q("Ақын"), 77, 43.3, 10], [q("Көтерілісшілердің"), 77, 43.3, 12]],
    dates: [[S, "ТАМЫЗ 1916"]],
    els: [
      ...ca(S, undefined, { obl: true }),
      R("ob_zhet", K.zhet, S, q("Тамызда"), { flash: 1 }),
      { k: "pulse", ll: L.verny, color: K.red, r: 28, a: S + 0.3, b: E },
      { k: "plate", ll: L.kastek, text: "ҚАСТЕК", side: "b", a: q("Қастек"), b: q("Қырғыз") },
      { k: "plate", ll: L.samsy, text: "САМСЫ", side: "l", a: q("Самсы"), b: q("Қырғыз") },
      { k: "plate", ll: L.uzyn, text: "ҰЗЫНАҒАШ", side: "t", a: q("Ұзынағаш"), b: q("Қырғыз") },
      ...fires(q("Қастек"), 0.3, q("Ақын"), [L.kastek, L.samsy, L.uzyn]),
      { k: "card", pic: PIC.none, name: "Бекболат Әшекеев", years: "1874–1917", sub: "Жетісу көтерілісшілерінің жетекшісі", side: "l", a: q("Бекболат") - 0.2, b: q("Шелек") + 0.6 },
      { k: "plate", ll: L.shelek, text: "ШЕЛЕК", side: "t", a: q("Шелек"), b: q("Ақын") },
      { k: "plate", ll: L.kegen, text: "КЕГЕН", side: "b", a: q("Кеген"), b: q("Ақын") },
      ...fires(q("Шелек") + 0.2, 0.3, q("Ақын"), [L.shelek, L.kegen]),
      { k: "card", pic: PIC.none, name: "Тоқаш Бокин", years: "1890–1918", sub: "Шелек–Кеген жасағы", side: "r", a: q("Тоқаш") - 0.2, b: q("Қырғыз") + 0.8 },
      { k: "plate", ll: L.karakol, text: "ҚАРАҚОЛ", side: "b", a: q("Қарақол"), b: q("Ақын") },
      { k: "plate", ll: L.tokmak, text: "ТОҚМАҚ", side: "b", a: q("Тоқмақ"), b: q("Ақын") },
      ...fires(q("Қарақол"), 0.3, q("Ақын"), [L.karakol, L.tokmak]),
      { k: "icon", ll: [77.2, 42.1], g: "battle", size: 52, a: q("соғыс жүрді") - 0.3, b: q("Ақын") },
      { k: "card", pic: PIC.jambyl, name: "Жамбыл Жабаев", years: "1846–1945", sub: "ақын, 1916 оқиғасына өлең арнады", side: "r", a: q("Жамбыл") - 0.4, b: q("Көтерілісшілердің") + 0.4 },
      { k: "icon", ll: [75.4, 44.3], g: "rifle", size: 56, color: K.rise, label: "НАЙЗА, АЙБАЛТА, ЕСКІ МЫЛТЫҚ", a: q("Көтерілісшілердің") + 0.4, b: E },
      { k: "icon", ll: [78.6, 44.2], g: "horse", size: 56, color: K.rise, a: q("найза"), b: E },
    ],
  };
};
