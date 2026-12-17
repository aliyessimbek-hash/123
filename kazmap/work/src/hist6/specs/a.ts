// KazMap №6 — sections 0–9: hook → five steps → Versailles → League → Italy & Ruhr → twenties → crash → Hitler → Manchuria & Abyssinia → Rhine & Spain.
import { cues, El, Spec } from "../engine6";
import { full, K, L, PIC, STEPS, STT } from "./common";

const R = (id: string, color: string, a: number, b?: number, o: Partial<Extract<El, { k: "reg" }>> = {}): El => ({ k: "reg", id, color, a, b, ...o });
// Europe after Versailles (1920s)
const eu20 = (a: number, b?: number): El[] => [
  R("de30", K.de, a, b), R("fr30", K.fr, a, b), R("uk", K.uk, a, b), R("ussr38", K.su, a, b), R("it38", K.it, a, b),
  R("pl30", K.pl, a, b), R("cz30", K.cz, a, b), R("at30", K.at, a, b), R("es", K.es, a, b, { op: 0.75 }),
];
// Europe at its darkest, 1942 (the hook)
const eu42 = (a: number, b?: number): El[] => [
  R("ussr41", K.su, a, b), R("occ_n42", K.occ, a, b), R("de41", K.de, a, b), R("occ41", K.occ, a, b), R("frocc", K.occ, a, b),
  R("vichy", K.vi, a, b, { op: 0.8 }), R("ax41", K.ax, a, b), R("uk", K.uk, a, b), R("libya", K.it, a, b, { op: 0.85 }), R("kz", K.kz, a, b),
];

// 0. Hook — May 1945, Berlin; 70 million dead; 20 years earlier «the war to end all wars»; why again, why did the conqueror lose?
export const s00 = (): Spec => {
  const { q, S, E } = cues(0);
  return {
    sec: 0,
    shots: [[S, 13.4, 52.5, 14], [q("Алты"), 60, 35, 210], [q("Ал бар"), 10, 50, 40], [q("Неге"), 18, 50, 60], [q("Және"), 22, 50, 56]],
    dates: [[S, "МАМЫР 1945"], [q("Ал бар"), "1918"], [q("Және"), "1942"]],
    els: [
      full("reichstag", S, q("Алты") + 0.2, "Берлин", "1945", { fit: "contain", from: [0.5, 0.4, 1.0], to: [0.5, 0.35, 1.1] }),
      R("ussr45", K.su, q("Алты") - 0.3, q("Ал бар")), R("usa", K.us, q("Алты") - 0.3, q("Ал бар")), R("uk", K.uk, q("Алты") - 0.3, q("Ал бар")),
      R("jp42", K.jp, q("Алты") - 0.3, q("Ал бар")), R("de41", K.de, q("Алты") - 0.3, q("Ал бар")), R("occ41", K.occ, q("Алты") - 0.3, q("Ал бар")),
      R("cn38", K.cn, q("Алты") - 0.3, q("Ал бар")),
      { k: "big", text: "70 000 000+", sub: "қаза тапқандар", color: "#fff", a: q("жетпіс") - 0.2, b: q("Ал бар") - 0.1, y: -280 },
      { k: "pip", pic: { src: "trench", fx: 0.5, fy: 0.5 }, cap: "Бірінші дүниежүзілік соғыс, 1916", a: q("жиырма жыл") , b: q("Сонда") + 0.4 },
      { k: "chip", ll: [8, 54], text: "«СОҒЫСТАРДЫҢ ЕҢ СОҢҒЫСЫ»", bg: K.white, dy: -120, a: q("соғыстардың"), b: q("Неге") },
      ...eu20(q("Ал бар") + 0.2, q("Және") + 0.3),
      { k: "big", text: "НЕГЕ?", color: K.gold, a: q("Неге") , b: q("Және") - 0.1, y: -300 },
      ...eu42(q("Және") + 0.2),
      { k: "front", pts: [[30.0, 69.5], [33.5, 63.0], [33.0, 60.9], [36.8, 56.4], [36.6, 54.4], [38.4, 52.4], [37.6, 49.2], [39.5, 47.6], [44.5, 48.7], [44.6, 46.4], [44.8, 43.7]], a: q("жаулап"), d: 1.4 },
      { k: "chip", ll: [44.5, 48.7], text: "?", size: 60, dy: -60, a: q("жеңілді"), b: E },
    ],
  };
};

// 1. Five steps — map of 1919, year by year; the five steps; how it ended.
export const s01 = (): Spec => {
  const { q, S } = cues(1);
  return {
    sec: 1,
    shots: [[S, 40, 42, 150], [q("Соғыс бір"), 14, 50, 46], [q("Әр баспалдақта"), 14, 49, 40]],
    dates: [[S, "1919"], [q("жыл сайын"), "1919 → 1945"]],
    els: [
      ...eu20(S + 0.2), R("usa", K.us, S + 0.2), R("jp30", K.jp, S + 0.2), R("cn", K.cn, S + 0.2, undefined, { op: 0.8 }),
      { k: "reasons", items: STEPS, lit: 0, title: STT, a: q("бес баспалдақты") - 0.2 },
      { k: "chip", ll: [10.3, 51.1], text: "«ӘЛІ ДЕ ТОҚТАТУҒА БОЛАДЫ»", bg: K.white, dy: 120, g: "question", a: q("әлі"), b: q("Әр жолы") + 1 },
      { k: "icon", ll: [13.4, 52.5], g: "flag", size: 56, a: q("нәтижесін"), b: undefined },
    ],
  };
};

// 2. Versailles — 1918; empires fall apart; 28 June 1919; −13 %, colonies, 100 000, Rhine, reparations; step 1.
export const s02 = (): Spec => {
  const { q, S } = cues(2);
  return {
    sec: 2,
    shots: [[S, 18, 48, 44], [q("Австрия-Венгрия"), 22, 46, 40], [q("Германия жерінің"), 12, 51, 20], [q("Рейн"), 8, 50.5, 12], [q("Немістердің"), 12, 50, 30]],
    dates: [[S, "ҚАРАША 1918"], [q("жиырма сегізінші"), "28 МАУСЫМ 1919"]],
    els: [
      R("de14", K.de, S + 0.2, q("он үш") + 0.6), R("ah14", K.at, S + 0.2, q("жаңа мемлекеттер") + 0.4, { flash: q("Австрия-Венгрия") }),
      R("ot14", "#8FA23A", S + 0.2, q("жаңа мемлекеттер") + 0.4, { flash: q("Осман") }), R("ru14", K.su, S + 0.2, q("жаңа мемлекеттер") + 0.4),
      R("fr14", K.fr, S + 0.2, q("он үш")), R("uk14", K.uk, S + 0.2, q("он үш")), R("it14", K.it, S + 0.2, q("он үш")),
      { k: "x", ll: [17, 47.5], size: 90, a: q("ыдырап"), b: q("жаңа мемлекеттер") + 0.3 },
      ...eu20(q("жаңа мемлекеттер")).map((e) => (e.k === "reg" && e.id === "de30" ? { ...e, a: q("он үш") + 0.2 } : e)),
      R("hu38", "#B9A33A", q("жаңа мемлекеттер")), R("baltic", "#7DBF9A", q("жаңа мемлекеттер")), R("fi38", "#9FC3E6", q("жаңа мемлекеттер")),
      R("balk", "#C7A07A", q("жаңа мемлекеттер"), undefined, { op: 0.8 }), R("ro38", "#D6B85A", q("жаңа мемлекеттер"), undefined, { op: 0.8 }),
      { k: "chip", ll: [20, 50], text: "ЖАҢА МЕМЛЕКЕТТЕР", bg: K.white, dy: -40, a: q("пайда") - 0.3, b: q("Мың") },
      full("versailles", q("Мың") - 0.2, q("Германия жерінің") - 0.2, "Париж бейбіт конференциясы: Ллойд Джордж, Орландо, Клемансо, Вильсон", "1919", { from: [0.5, 0.5, 1.02], to: [0.45, 0.45, 1.12] }),
      { k: "card", pic: PIC.clemenceau, name: "Жорж Клемансо", years: "Франция", side: "l", a: q("Версаль") + 0.4, b: q("Германия жерінің") - 0.4 },
      { k: "card", pic: PIC.wilson, name: "Вудро Вильсон", years: "АҚШ", side: "r", a: q("келісімге") , b: q("Германия жерінің") - 0.4 },
      R("alsace", K.fr, q("он үш"), undefined, { flash: q("он үш") + 0.3 }),
      { k: "chip", ll: [10.3, 51.1], text: "−13% ЖЕР", bg: K.red, fg: "#fff", dy: -60, a: q("пайызынан"), b: q("Рейн") },
      { k: "chip", ll: [10.3, 51.1], text: "ОТАРЛАРСЫЗ", bg: K.white, dy: 0, a: q("отарынан"), b: q("Рейн") },
      { k: "chip", ll: [10.3, 51.1], text: "100 000 ӘСКЕР", g: "soldier", dy: 60, a: q("жүз мың"), b: q("Рейн") },
      R("rhine", K.gold, q("Рейн"), q("Немістердің") + 1, { hatch: true }),
      { k: "plate", ll: [7.2, 50.6], text: "РЕЙН ӨҢІРІ: ӘСКЕРГЕ ТЫЙЫМ", side: "l", a: q("тыйым"), b: q("Немістердің") + 0.5 },
      { k: "chip", ll: [10.3, 51.1], text: "ӨТЕМАҚЫ", g: "money", bg: K.gold, dy: 90, a: q("төлем"), b: q("Міне") },
      { k: "reasons", items: STEPS, lit: 1, on: q("бірінші баспалдақ"), title: STT, a: q("Міне") },
    ],
  };
};

// 3. League of Nations — Geneva; no army; USA stays out; Soviet Union, lost western lands, fear of communism; Italy's «mutilated victory».
export const s03 = (): Spec => {
  const { q, S } = cues(3);
  return {
    sec: 3,
    shots: [[S, 6.14, 46.2, 14], [q("Ал оны"), -40, 44, 120], [q("Шығыста"), 34, 54, 46], [q("Жеңімпаздардың"), 13, 43, 22]],
    dates: [[S, "1920"]],
    els: [
      ...eu20(S + 0.2),
      { k: "pulse", ll: L.geneva, color: K.gold, a: S + 0.4, b: q("Ал оны") },
      { k: "plate", ll: L.geneva, text: "ЖЕНЕВА", side: "r", a: S + 0.6, b: q("Ал оны") },
      full("league", q("Ұлттар") + 0.5, q("міндеті") + 1.2, "Ұлттар Лигасы, Женева", "1920-ЖЫЛДАР", { fit: "contain" }),
      { k: "chip", ll: L.geneva, text: "СОҒЫССЫЗ ШЕШУ", bg: K.white, dy: -80, g: "scroll", a: q("даулы"), b: q("Ал оны") },
      { k: "chip", ll: L.geneva, text: "ӨЗ ӘСКЕРІ ЖОҚ", bg: K.red, fg: "#fff", dy: 80, a: q("әскері"), b: q("Ал оны") },
      R("usa", K.us, q("Ал оны") - 0.2, q("Шығыста") + 0.6),
      { k: "card", pic: PIC.wilson, name: "Вудро Вильсон", years: "Лиганың авторы", side: "r", a: q("ойлап"), b: q("Шығыста") - 0.3 },
      { k: "x", ll: [-98, 39], size: 120, a: q("мүше"), b: q("Шығыста") },
      { k: "chip", ll: [-98, 39], text: "ЛИГАДА ЖОҚ", bg: K.red, fg: "#fff", dy: -110, a: q("мүше") + 0.2, b: q("Шығыста") },
      R("ussr38", K.su, q("Шығыста"), undefined, { flash: q("Кеңес Одағына") }),
      R("fi38", "#9FC3E6", q("батыстағы"), undefined, { flash: q("батыстағы") + 0.2 }), R("baltic", "#7DBF9A", q("батыстағы"), undefined, { flash: q("батыстағы") + 0.3 }),
      R("bess", "#D6B85A", q("батыстағы"), undefined, { flash: q("батыстағы") + 0.4 }),
      { k: "chip", ll: [37, 56], text: "КЕҢЕС ОДАҒЫ", bg: K.su, fg: "#fff", dy: -60, g: "star", a: q("Кеңес Одағына") + 0.2, b: q("Жеңімпаздардың") },
      { k: "chip", ll: [12, 50], text: "КОММУНИЗМНЕН ҚОРҚЫНЫШ", bg: K.white, dy: 0, a: q("коммунизмнің"), b: q("Жеңімпаздардың") },
      R("it38", K.it, q("Италия"), undefined, { flash: q("Италия") }),
      { k: "pulse", ll: [14.4, 45.3], color: K.gold, a: q("уәде"), b: q("Итальяндықтар") + 2 },
      { k: "chip", ll: [12.8, 42.6], text: "«КЕМТАР ЖЕҢІС»", bg: K.white, dy: -40, a: q("кемтар") - 0.2 },
    ],
  };
};

// 4. Italy & Ruhr — Mussolini, March on Rome 1922, dictatorship; 1923: France & Belgium in the Ruhr, money printing, $1 = 4 trillion marks.
export const s04 = (): Spec => {
  const { q, S, E } = cues(4);
  return {
    sec: 4,
    shots: [[S, 12.5, 42.5, 16], [q("Германияда"), 8, 51, 16], [q("Немістер"), 9.5, 51, 20]],
    dates: [[S, "1922"], [q("Германияда"), "1923"], [q("күзінде"), "ҚАРАША 1923"]],
    els: [
      ...eu20(S + 0.2),
      { k: "card", pic: PIC.mussolini, name: "Бенито Муссолини", years: "1883–1945", side: "l", a: S + 0.6, b: q("Римге") - 0.2 },
      full("marchrome", q("Римге") - 0.3, q("Бірнеше") + 0.4, "«Римге жорық»", "1922"),
      { k: "arrow", pts: [[11.3, 43.8], [12.1, 42.9], [12.5, 41.95]], color: "#222", width: 12, a: q("жорық"), d: 1.2, b: q("Германияда") },
      R("it38", K.it, q("диктатураға"), undefined, { hatch: true }),
      { k: "chip", ll: [12.5, 42.5], text: "ДИКТАТУРА", bg: "#222", fg: "#fff", dy: 70, a: q("диктатураға"), b: q("Германияда") },
      { k: "chip", ll: [10.3, 51.5], text: "ТӨЛЕМ КЕШІКТІ", g: "hourglass", bg: K.white, dy: -80, a: q("кешікті"), b: q("Франция мен") + 0.5 },
      { k: "arrow", pts: [[4.5, 50.5], [6.0, 51.0], [7.0, 51.4]], color: K.fr, width: 13, a: q("Франция мен"), d: 1.2, b: q("Сол жылдың") },
      { k: "arrow", pts: [[3.0, 49.6], [5.0, 50.3], [6.6, 51.2]], color: K.fr, width: 11, a: q("Бельгия"), d: 1.2, b: q("Сол жылдың") },
      R("ruhr", K.fr, q("Рур") - 0.2, undefined, { flash: q("Рур"), ol: 2.2 }),
      { k: "plate", ll: [7.4, 51.5], text: "РУР", side: "r", a: q("Рур"), b: E },
      { k: "pip", pic: { src: "ruhr", fx: 0.5, fy: 0.5 }, cap: "Рурдағы француз әскері, 1923", a: q("басып алды"), b: q("жұмысты") + 1.6 },
      { k: "icon", ll: [7.2, 51.3], g: "factory", size: 52, label: "ЖҰМЫС ТОҚТАДЫ", a: q("жұмысты"), b: q("Сол жылдың") },
      full("inflation", q("ақшаны") - 0.1, E, "Гиперинфляция", "1923"),
      { k: "big", text: "1 $ = 4 000 000 000 000", sub: "марка", color: "#fff", a: q("доллар") - 0.1, b: q("Адамдар") + 0.5, y: -40 },
    ],
  };
};

// 5. The good years — Dawes plan 1924, US loans; Germany joins the League 1926; America: assembly line, cars, radio; «Roaring Twenties».
export const s05 = (): Spec => {
  const { q, S } = cues(5);
  return {
    sec: 5,
    shots: [[S, -30, 46, 110], [q("Неміс экономикасы"), 10, 50, 26], [q("Мың тоғыз жүз жиырма алтыншы"), 8, 48, 20], [q("Америкада"), -88, 40, 50], [q("Сол кезде"), -30, 45, 120]],
    dates: [[S, "1924"], [q("жиырма алтыншы"), "1926"], [q("Америкада"), "1920-ЖЫЛДАР"]],
    els: [
      ...eu20(S + 0.2), R("usa", K.us, S + 0.2),
      { k: "chip", ll: [-40, 44], text: "ДАУЭС ЖОСПАРЫ", bg: K.white, g: "scroll", dy: -90, a: q("Дауэс"), b: q("Неміс экономикасы") },
      { k: "route", pts: [L.ny, [-40, 46], [-10, 50], L.berlin], color: K.gold, a: q("Америка банктері"), d: 2.4, b: q("Мың тоғыз жүз жиырма алтыншы") },
      { k: "icon", ll: [-40, 47], g: "money", size: 58, a: q("несие"), b: q("Неміс экономикасы") + 1 },
      { k: "icon", ll: [9.5, 51.5], g: "factory", size: 58, label: "ӨСУ", a: q("көтерілді"), b: q("Мың тоғыз жүз жиырма алтыншы") + 0.5 },
      { k: "pulse", ll: L.geneva, color: K.gold, a: q("Лигасына"), b: q("Әлемде") + 1.5 },
      R("de30", K.de, q("Лигасына") - 0.2, undefined, { flash: q("қабылданды") }),
      { k: "chip", ll: L.geneva, text: "ГЕРМАНИЯ ЛИГАДА", bg: K.white, dy: -70, a: q("қабылданды"), b: q("Америкада") },
      full("roaring", q("конвейер") - 0.3, q("Сол кезде") - 0.2, "Америка, конвейер", "1920-ЖЫЛДАР"),
      { k: "big", text: "ЖИЫРМАСЫНШЫ ЖЫЛДАР", sub: "гүлдену кезеңі", a: q("Бұл жылдарды"), b: q("Сол кезде") - 0.3, y: -300 },
      { k: "chip", ll: [-30, 46], text: "СОҒЫС ҚАЙТАЛАНБАЙДЫ?", bg: K.white, dy: -30, g: "question", a: q("қайталанбайтынына") - 0.4 },
    ],
  };
};

// 6. Black Thursday — prosperity on credit; Oct 1929 Wall Street; banks close; credit stops; Great Depression; 6 million jobless in Germany; step 2.
export const s06 = (): Spec => {
  const { q, S } = cues(6);
  return {
    sec: 6,
    shots: [[S, -74, 40.7, 12], [q("Американдық несие"), -30, 46, 110], [q("Германияда"), 10.5, 51, 22], [q("Міне"), 10, 50, 34]],
    dates: [[S, "ҚАЗАН 1929"], [q("Германияда"), "1932"]],
    els: [
      R("usa", K.us, S + 0.2), ...eu20(S + 0.2),
      { k: "pulse", ll: L.ny, color: K.red, a: S + 0.5, b: q("Американдық несие") },
      { k: "plate", ll: L.ny, text: "УОЛЛ-СТРИТ", side: "r", a: q("Уолл-стрит"), b: q("Американдық несие") },
      full("crash", q("биржасы") - 0.3, q("Американдық несие") - 0.2, "Нью-Йорк биржасының алдында", "1929"),
      { k: "big", text: "ҚАРА БЕЙСЕНБІ", sub: "акциялар құлады", color: "#fff", a: q("Акциялар"), b: q("Американдық несие") - 0.3, y: 330 },
      { k: "route", pts: [L.ny, [-40, 46], [-10, 50], L.berlin], color: K.gold, a: q("Американдық несие") - 0.4, d: 0.6, b: q("Германияда") },
      { k: "x", ll: [-25, 48], size: 110, a: q("тоқтады"), b: q("Германияда") },
      { k: "dim", a: q("Ұлы дағдарыс"), b: q("Германияда") },
      { k: "big", text: "ҰЛЫ ДАҒДАРЫС", color: K.gold, a: q("Ұлы дағдарыс") , b: q("Германияда") - 0.2, y: -260 },
      full("breadline", q("Германияда") + 0.6, q("жұмысшылардың") + 1.2, "Жұмыссыздар кезегі", "1930-ЖЫЛДАР", { fit: "contain" }),
      { k: "big", text: "6 000 000", sub: "жұмыссыз неміс", a: q("алты") - 0.1, b: q("Міне") - 0.2, y: -280 },
      { k: "reasons", items: STEPS, lit: 2, on: q("екінші баспалдақ"), title: STT, a: q("Міне") },
      R("de30", K.de, q("радикалдарға"), undefined, { flash: q("радикалдарға") + 0.2 }),
    ],
  };
};

// 7. Hitler — chancellor 30 Jan 1933; dictatorship; leaves the League; 1935 conscription; Paris & London protest, do nothing.
export const s07 = (): Spec => {
  const { q, S, E } = cues(7);
  return {
    sec: 7,
    shots: [[S, 11, 51, 18], [q("Сол жылдың"), 8, 49, 24], [q("Франция мен"), 4, 50, 30], [q("Гитлер мұны"), 9, 51, 22]],
    dates: [[S, "30 ҚАҢТАР 1933"], [q("Сол жылдың"), "ҚАЗАН 1933"], [q("бесінші"), "1935"]],
    els: [
      ...eu20(S + 0.2).filter((e) => !(e.k === "reg" && e.id === "de30")),
      R("de30", K.de, S + 0.2, undefined, { flash: q("канцлері") }),
      { k: "card", pic: PIC.hitler, name: "Адольф Гитлер", years: "1889–1945", sub: "Германия канцлері, 1933", side: "l", a: q("Адольф") - 0.2, b: q("Сол жылдың") },
      R("de30", "#1F2F55", q("диктатураға"), undefined, { hatch: true }),
      { k: "chip", ll: [10.4, 51.4], text: "ДИКТАТУРА", bg: "#222", fg: "#fff", dy: 80, a: q("диктатураға"), b: q("Сол жылдың") + 0.6 },
      { k: "pulse", ll: L.geneva, color: K.gold, a: q("Лигасынан") - 0.2, b: q("бесінші") },
      { k: "route", pts: [L.geneva, [8.5, 49.5], [10.4, 51.2]], color: K.red, a: q("шықты"), d: 1.2, b: q("бесінші") },
      { k: "chip", ll: L.geneva, text: "ЛИГАДАН ШЫҚТЫ", bg: K.red, fg: "#fff", dy: 70, a: q("шықты"), b: q("бесінші") },
      { k: "icon", ll: [9.0, 52.2], g: "soldier", size: 56, a: q("міндеткерлікті"), b: E },
      { k: "icon", ll: [11.5, 52.0], g: "soldier", size: 56, a: q("міндеткерлікті") + 0.2, b: E },
      { k: "icon", ll: [10.3, 50.6], g: "soldier", size: 56, a: q("міндеткерлікті") + 0.4, b: E },
      { k: "chip", ll: [10.3, 51.3], text: "ВЕРСАЛЬ БҰЗЫЛДЫ", g: "scroll", bg: K.red, fg: "#fff", dy: -110, a: q("бұзып"), b: q("Франция мен") },
      { k: "chip", ll: [2.35, 47.5], text: "НАРАЗЫЛЫҚ", bg: K.white, dy: 0, a: q("наразылық"), b: q("Гитлер мұны") },
      { k: "chip", ll: [-1.5, 53.5], text: "НАРАЗЫЛЫҚ", bg: K.white, dy: 0, a: q("наразылық") + 0.2, b: q("Гитлер мұны") },
      { k: "x", ll: [1, 50.5], size: 90, a: q("ешқандай"), b: q("Гитлер мұны") + 0.5 },
      { k: "big", text: "ЕШКІМ ТОҚТАТПАЙДЫ", sub: "Гитлердің түйгені", a: q("шекараны") - 0.2, y: -300 },
    ],
  };
};

// 8. Manchuria & Abyssinia — 1931 Mukden, Manchukuo, Japan leaves the League; 1935 Italy invades Abyssinia, gas, sanctions without oil, Addis falls; step 3.
export const s08 = (): Spec => {
  const { q, S, E } = cues(8);
  return {
    sec: 8,
    shots: [[S, 125, 38, 46], [q("Лига оны"), 60, 40, 140], [q("Абиссинияға"), 36, 15, 34], [q("Мамырда"), 38.5, 10, 20]],
    dates: [[S, "ҚЫРКҮЙЕК 1931"], [q("бесінші жылы"), "1935"], [q("Мамырда"), "МАМЫР 1936"]],
    els: [
      R("jp30", K.jp, S + 0.2), R("cn38", K.cn, S + 0.2), R("manch", K.cn, S + 0.2, q("Маньчжурияны") + 0.3), R("mong", "#A6A27A", S + 0.2, undefined, { op: 0.7 }),
      R("ussr38", K.su, S + 0.2),
      { k: "pulse", ll: L.mukden, color: K.red, a: q("жапон"), b: q("Лига оны") },
      { k: "arrow", pts: [[126.5, 37.8], [125.0, 40.0], [123.4, 41.8], [125.5, 44.5]], color: K.jp, width: 14, a: q("жапон") + 0.2, d: 1.6, b: q("Лига оны") },
      R("manch", K.jpo, q("Маньчжурияны"), undefined, { grow: L.mukden, gd: 2.0 }),
      full("mukden", q("басып алып") - 0.2, q("Лига оны") - 0.1, "Мукден, жапон әскері", "1931"),
      { k: "chip", ll: [126, 45.5], text: "МАНЬЧЖОУ-ГО", bg: K.jp, fg: "#fff", dy: 0, a: q("мемлекет") - 0.4, b: q("Абиссинияға") },
      { k: "card", pic: PIC.hirohito, name: "Хирохито", years: "Жапония императоры", side: "r", a: q("мемлекет"), b: q("Лига оны") + 1.0 },
      { k: "pulse", ll: L.geneva, color: K.gold, a: q("айыптады") - 0.3, b: q("бесінші жылы") },
      { k: "route", pts: [[139, 36], [100, 45], [60, 48], [20, 47], L.geneva], color: K.red, a: q("шығып"), d: 1.4, b: q("бесінші жылы") },
      { k: "chip", ll: [139.7, 35.7], text: "ЛИГАДАН ШЫҚТЫ", bg: K.red, fg: "#fff", dy: 70, a: q("шығып"), b: q("бесінші жылы") },
      R("it38", K.it, q("Муссолини") - 0.3), R("libya", K.it, q("Муссолини") - 0.3, undefined, { op: 0.85 }), R("egypt", K.uk, q("Муссолини") - 0.3, undefined, { op: 0.6 }),
      R("it_eaf", K.it, q("Муссолини") - 0.3, q("Абиссинияға") + 0.6, { op: 0.6 }),
      R("eth", K.eth, q("Муссолини") - 0.3, q("Мамырда") + 0.3, { flash: q("тәуелсіз") }),
      { k: "card", pic: PIC.selassie, name: "Хайле Селассие", years: "Эфиопия императоры", side: "l", a: q("тәуелсіз") - 0.2, b: q("Итальяндар") },
      { k: "arrow", pts: [[39.0, 15.0], [39.3, 12.5], [38.9, 10.0]], color: K.it, width: 13, a: q("басып кірді") - 0.4, d: 1.4 },
      { k: "arrow", pts: [[45.0, 4.0], [42.5, 6.5], [40.5, 8.0]], color: K.it, width: 12, a: q("басып кірді") - 0.2, d: 1.4 },
      full("ethiopia", q("Итальяндар") - 0.2, q("Лига санкция") + 0.4, "Абиссиниядағы итальян артиллериясы", "1935"),
      { k: "chip", ll: L.geneva, text: "САНКЦИЯ", bg: K.white, dx: 260, dy: 230, a: q("санкция"), b: q("Мамырда") },
      { k: "icon", ll: [33, 31], g: "oil", size: 64, label: "МҰНАЙ — ТЫЙЫМСЫЗ", a: q("мұнайға"), b: q("Мамырда") + 0.6 },
      R("eth", K.it, q("Мамырда"), undefined, { grow: [39.2, 13.5], gd: 1.6 }),
      { k: "pulse", ll: L.addis, color: K.red, a: q("Аддис-Абеба"), b: E },
      { k: "plate", ll: L.addis, text: "АДДИС-АБЕБА", side: "r", a: q("Аддис-Абеба") + 0.2, b: E },
      { k: "reasons", items: STEPS, lit: 3, on: q("үшінші баспалдақ"), title: STT, a: q("Міне") },
    ],
  };
};

// 9. Rhineland & Spain — March 1936; nobody objects; Franco, German & Italian planes vs Soviet aid; Guernica 1937; the Axis; Japan joins.
export const s09 = (): Spec => {
  const { q, S, E } = cues(9);
  return {
    sec: 9,
    shots: [[S, 7.5, 50.5, 12], [q("Сол жазда"), 0, 43, 26], [q("Ал Берлин"), 14, 46, 30], [q("Оған көп"), 75, 42, 150]],
    dates: [[S, "НАУРЫЗ 1936"], [q("Сол жазда"), "ШІЛДЕ 1936"], [q("жетінші"), "1937"]],
    els: [
      ...eu20(S + 0.2),
      R("rhine", K.de, S + 0.4, undefined, { flash: q("Рейн өңіріне") }),
      { k: "arrow", pts: [[9.5, 50.6], [8.3, 50.5], [7.2, 50.4]], color: K.de, width: 12, a: q("Рейн өңіріне") - 0.2, d: 1.0, b: q("Сол жазда") },
      { k: "chip", ll: [7.0, 50.4], text: "ФРАНЦУЗДАР ҚАРСЫ ШЫҚСА — КЕРІ ШЕГІНУ", bg: K.white, dy: -110, a: q("егер"), b: q("Бірақ ешкім") + 0.5 },
      { k: "x", ll: [4.0, 49.5], size: 80, a: q("ешкім"), b: q("Сол жазда") },
      R("es", K.es, q("Испанияда") - 0.3, q("Ал Берлин") + 0.5, { flash: q("Испанияда") }),
      R("es", "#7E5A2E", q("көтеріліс"), q("Ал Берлин") + 0.5, { grow: [-6.0, 36.5], gd: 3.0, op: 0.7 }),
      { k: "card", pic: PIC.franco, name: "Франсиско Франко", years: "1892–1975", side: "l", a: q("Франко") - 0.2, b: q("Германия мен") + 1.0 },
      { k: "arrow", pts: [L.berlin, [6, 47], [-1, 42], [-4, 39.5]], color: K.de, width: 11, a: q("Германия мен"), d: 1.4, b: q("Мың тоғыз") },
      { k: "arrow", pts: [L.rome, [6, 41], [-2, 39.5]], color: K.it, width: 11, a: q("Италия Франкоға"), d: 1.4, b: q("Мың тоғыз") },
      { k: "arrow", pts: [[30, 45], [15, 38.5], [3, 39], [-0.4, 39.5]], color: K.su, width: 11, a: q("Кеңес Одағы"), d: 1.6, b: q("Мың тоғыз") },
      { k: "chip", ll: [-4, 40], text: "ЖАҢА ҚАРУ СЫНАҒЫ", g: "plane", bg: K.white, dy: 120, a: q("сынақ"), b: q("Мың тоғыз") },
      { k: "pulse", ll: L.guernica, color: K.red, a: q("Герника") - 0.3, b: q("Ал Берлин") },
      full("guernica", q("Герника") - 0.1, q("Ал Берлин") + 0.2, "Герника қирандылары", "1937"),
      { k: "route", pts: [L.berlin, [12.4, 47.5], L.rome], color: "#fff", a: q("жақындап"), d: 1.4, b: E },
      { k: "chip", ll: [12.8, 47.4], text: "«ОСЬ» — БІЛІК", bg: "#222", fg: "#fff", dx: 140, a: q("«Ось»") - 0.2, b: E },
      R("jp38", K.jp, q("Оған көп")),
      { k: "route", pts: [L.berlin, [50, 55], [100, 52], L.tokyo], color: "#fff", a: q("Жапония") - 0.2, d: 2.0, b: E },
      { k: "plate", ll: L.tokyo, text: "ТОКИО", side: "r", a: q("Жапония") + 0.8, b: E },
    ],
  };
};
