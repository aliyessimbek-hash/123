// Oil/China episode — sections 27–39: why did China do it? Two rejected ideas, four hypotheses, the new oil powers, outro.
import { cues, El, Spec } from "../engine5";
import { K, KZCN, L, LANE_ASIA, PIC } from "./common";

const HYPS: [any, string][] = [["anchor", "МАЛАККА ДИЛЕММАСЫ"], ["hand", "ТРАМППЕН САУДА"], ["factory", "ЭКСПОРТТЫ ҚОРҒАУ"], ["switch", "БАҒА ҚАРУЫ"]];
const REJ: [any, string][] = [["dollar", "ҚЫМБАТ БАҒАДАН ҚОРҒАНУ"], ["globe", "«ЖҰМСАҚ КҮШ»"]];
const XI = (a: number, b: number, side: "l" | "r" = "r", sub = "ҚХР Төрағасы"): El => ({ k: "card", pic: PIC.xi, name: "Си Цзиньпин", sub, side, a, b });
const TRUMP = (a: number, b: number, side: "l" | "r" = "l", sub = "АҚШ президенті"): El => ({ k: "card", pic: PIC.trump, name: "Дональд Трамп", sub, side, a, b });
const HEAD = (n: string, text: string, a: number, b: number): El => ({ k: "head", n, text, a, b });

// 27. That is how China saved us all — especially the USA and Trump. Why, and why in silence? Four hypotheses; first, two to reject.
export const s27 = (): Spec => {
  const { q, S, E } = cues(27);
  const world: [number, number][] = [[-95, 38], [10, 50], [78, 22], [138, 36], [-55, -12], [25, 0], [135, -25]];
  return {
    sec: 27,
    shots: [[S, 30, 28, 300], [q("Мұның себебі"), 104, 34, 90]],
    dates: [],
    els: [
      { k: "reg", id: "china_all", color: K.china, a: S, flash: S + 0.3 },
      ...world.map((ll, i): El => ({ k: "arrow", pts: [[106, 34], ll], color: K.gold, width: 10, a: S + 0.4 + 0.15 * i, d: 1.2, b: q("Бірақ бір") })),
      { k: "reg", id: "usa", color: K.usa, a: q("АҚШ"), flash: q("АҚШ") + 0.2, b: q("Бірақ бір") },
      TRUMP(q("Дональд"), q("Бірақ бір")),
      { k: "dim", o: 0.8, a: q("Бірақ бір"), b: q("Мұның себебі") },
      { k: "big", text: "НЕГЕ?", sub: "және неге мүлдем үнсіз?", color: K.gold, a: q("неге"), b: q("Мұның себебі") - 0.1 },
      { k: "icon", ll: L.beijing, g: "lock", color: K.gold, size: 70, label: "ҮНСІЗ", a: q("Мұның себебі"), b: q("Бірақ алдымен") },
      { k: "dim", o: 0.6, a: q("Мұның себебі"), b: E },
      { k: "hyp", items: HYPS, lit: 0, title: "ТӨРТ БОЛЖАМ", a: q("төрт болжамды"), b: q("Бірақ алдымен") - 0.1, y: 330 },
      { k: "hyp", items: REJ, lit: 2, on: q("екі болжамды"), title: "АЛДЫМЕН — СӘЙКЕС КЕЛМЕЙТІН ЕКЕУІ", color: K.red, a: q("Бірақ алдымен"), b: E, y: 330 },
    ],
  };
};

// 28. Rejected #1: only protecting itself from high prices. No: $74 = average cost of refilling the reserves; price fell below it, China kept drawing down.
export const s28 = (): Spec => {
  const { q, S, E } = cues(28);
  const c = q("Ал соңғы");
  return {
    sec: 28,
    shots: [[S, 104, 34, 90]],
    dates: [],
    els: [
      { k: "dim", o: 0.8, a: S, b: E },
      { k: "hyp", items: REJ, lit: 2, cur: 0, xs: [[0, q("Бірақ бұл дұрыс")]], title: "СӘЙКЕС КЕЛМЕЙТІН ЕКЕУІ", color: K.red, a: S, b: q("Себебі бір") - 0.1, y: 330 },
      { k: "count", v0: 0, v1: 74, dec: 0, unit: "$", sub: "резервтерді қайта толтырудың орташа бағасы (баррель)", a: q("74"), b: c - 0.1, color: K.gold },
      { k: "chart", a: c, b: E, p: { title: "Мұнай бағасы: соңғы 6 ай (схема)", x: [0, 6], y: [50, 120], color: K.gold, draw: 2.6,
        xt: [[0, "6 ай бұрын"], [6, "қазір"]], yt: [[60, "$60"], [74, "$74"], [100, "$100"]],
        pts: [[0, 70], [0.6, 96], [1.2, 108], [2, 98], [2.8, 86], [3.5, 79], [4.2, 71], [4.8, 68], [5.4, 72], [6, 70]],
        hl: { y: 74, label: "$74 ДЕҢГЕЙІ", at: c + 0.6 }, mark: { x: 4.8, label: "МІНЕ, $74-ДАН ТӨМЕН", at: q("міне") } } },
      { k: "chip", ll: [104, 34], text: "БІРАҚ ҚЫТАЙ САТЫП АЛМАДЫ — РЕЗЕРВТІ ЖҰМСАЙ БЕРДІ", bg: K.red, fg: "#fff", dy: 420, a: q("Бірақ олай"), b: E },
      { k: "big", text: "БАСҚА МАҚСАТ БОЛДЫ", color: K.gold, a: q("Демек"), b: E, y: -420 },
    ],
  };
};

// 29. Rejected #2: "soft power". The fuel-export ban hurt Asian neighbours China wants as friends; and it kept quiet — you would say so at least once.
export const s29 = (): Spec => {
  const { q, S, E } = cues(29);
  const nb: [number, number][] = [[103.8, 1.35], [121, 14.6], [106.7, 10.8], [100.5, 13.7], [139.7, 35.7], [127, 37.5], [151, -33.9]];
  return {
    sec: 29,
    shots: [[S, 104, 34, 90], [q("Бұл болжам"), 116, 18, 72]],
    dates: [],
    els: [
      { k: "dim", o: 0.8, a: S, b: q("Бұл болжам") },
      { k: "hyp", items: REJ, lit: 2, cur: 1, xs: [[0, S - 5], [1, q("Бұл да")]], title: "СӘЙКЕС КЕЛМЕЙТІН ЕКЕУІ", color: K.red, a: S, b: q("Бұл болжам") - 0.1, y: 330 },
      { k: "reg", id: "china_all", color: K.china, a: q("Бұл болжам") },
      { k: "reg", id: "asia_imp", color: K.blue, a: q("Азиядағы") - 0.4, op: 0.7 },
      ...nb.map((ll, i): El => ({ k: "arrow", pts: [[116, 26], ll], color: K.gold, width: 9, a: q("Бұл болжам") + 0.4 + 0.1 * i, d: 1.0, b: q("Оның үстіне") })),
      ...nb.map((ll, i): El => ({ k: "x", ll: [116 + (ll[0] - 116) * 0.55, 26 + (ll[1] - 26) * 0.55], size: 46, a: q("тыйым салуымен") + 0.1 * i, b: q("Оның үстіне") })),
      { k: "chip", ll: [116, 10], text: "КӨРШІЛЕРГЕ ҚАТТЫ ЗИЯН", bg: K.red, fg: "#fff", dy: 0, a: q("қатты зиян"), b: q("Оның үстіне") },
      { k: "icon", ll: L.beijing, g: "lock", color: K.gold, size: 80, label: "ҮНДЕМЕДІ", a: q("Оның үстіне"), b: E },
      { k: "big", text: "«ҚҰТҚАРДЫҚ!» ДЕР ЕДІ", sub: "ең болмағанда бір рет — құпияда ұстамай", a: q("Елдер сізді"), b: E, y: -300 },
    ],
  };
};

// 30. Hypothesis 1: Taiwan and the "Malacca dilemma". Hormuz = 20 % of world oil flow; Malacca, narrower, carries 80 % of China's oil. US closes it in a Taiwan war.
export const s30 = (): Spec => {
  const { q, S, E } = cues(30);
  return {
    sec: 30,
    shots: [[S, 108, 22, 80], [q("Ормуз"), 56.45, 26.0, 22], [q("Ал мынау"), 100.5, 3.5, 22], [q("Тайваньға байланысты"), 112, 12, 60], [q("Оның тіпті"), 104, 12, 70]],
    dates: [[S, "1-БОЛЖАМ"]],
    els: [
      HEAD("1", "ТАЙВАНЬ ЖӘНЕ «МАЛАККА ДИЛЕММАСЫ»", S, E),
      { k: "reg", id: "taiwan", color: K.taiwan, a: S + 0.3, flash: q("Тайвань") },
      { k: "reg", id: "china_all", color: K.china, a: S },
      { k: "pulse", ll: L.hormuz, r: 16, color: K.red, a: q("Ормуз"), b: q("Ал мынау") },
      { k: "chip", ll: L.hormuz, text: "ӘЛЕМ МҰНАЙ АҒЫНЫНЫҢ 20 %", bg: K.gold, dy: 90, a: q("20"), b: q("Ал мынау") },
      { k: "route", pts: LANE_ASIA, color: K.gold, a: q("Ал мынау") - 0.3, d: 2.4 },
      { k: "pulse", ll: L.malacca, r: 16, color: K.red, a: q("Ал мынау"), b: q("Тайваньға байланысты") },
      { k: "chip", ll: L.malacca, text: "ТАРЫРАҚ · ОҢАЙ ЖАБЫЛАДЫ", bg: "#F6F6F6", dy: -90, a: q("одан да тар"), b: q("Тайваньға байланысты") },
      { k: "chip", ll: L.malacca, text: "ҚЫТАЙ МҰНАЙЫНЫҢ 80 %", bg: K.red, fg: "#fff", dy: 100, a: q("80"), b: q("Тайваньға байланысты") },
      { k: "chip", ll: L.malacca, text: "ҚЫТАЙ МҰНАЙЫНЫҢ 80 %", bg: K.red, fg: "#fff", dy: -90, a: q("Тайваньға байланысты") + 0.3, b: E },
      { k: "icon", ll: [113, 8], to: [106.5, 3.5], mv: [q("Малакканы") - 1.2, q("Малакканы")], g: "fleet", color: K.usa, size: 70, label: "АҚШ ФЛОТЫ", a: q("үстемдігін") - 0.3, b: E },
      { k: "icon", ll: [100.6, 3.1], g: "lock", color: K.red, size: 64, a: q("Малакканы"), b: E },
      { k: "arrow", pts: [[101, 6], [106, 14], [112, 22], [116, 30]], color: K.red, width: 12, a: q("Сөйтіп"), d: 1.2, b: q("Бұл ой") },
      { k: "x", ll: [110, 20], size: 80, a: q("ажыратып"), b: E },
      { k: "chip", ll: [110, 19], text: "СОҒЫССЫЗ ТІЗЕ БҮКТІРУ", bg: K.red, fg: "#fff", dy: -110, a: q("тізе"), b: q("Оның тіпті") },
      { k: "big", text: "«МАЛАККА ДИЛЕММАСЫ»", sub: "Қытай басшыларын онжылдықтар бойы мазалайды", color: K.gold, a: q("Оның тіпті"), b: E, y: -320 },
    ],
  };
};

// 31. How to neutralise it: renewables, coal, and — best — a year's worth of oil. Overland routes matter: the Kazakhstan–China pipeline. A "life without oil" plan, now shown off.
export const s31 = (): Spec => {
  const { q, S, E } = cues(31);
  const p = q("Айтпақшы");
  return {
    sec: 31,
    shots: [[S, 104, 34, 90], [p, 72, 40, 46], [q("Бұл болжам"), 100, 22, 110]],
    dates: [[p, "ҚҰРЛЫҚ ЖОЛДАРЫ"]],
    els: [
      HEAD("1", "ТАЙВАНЬ ЖӘНЕ «МАЛАККА ДИЛЕММАСЫ»", S, E),
      { k: "dim", o: 0.65, a: S, b: p },
      { k: "hyp", items: [["wind", "КҮН МЕН ЖЕЛ"], ["coal", "КӨБІРЕК КӨМІР"], ["barrel", "БІР ЖЫЛДЫҚ МҰНАЙ ҚОРЫ"]], lit: 3, on: q("Ал ең") + 0.3, cur: 2, title: "ҚАУІПТІ ҚАЛАЙ БЕЙТАРАПТАНДЫРУҒА БОЛАДЫ?", a: q("Бір жолы"), b: p - 0.1, y: 330 },
      { k: "hyp", items: [["wind", "КҮН МЕН ЖЕЛ"], ["coal", "КӨБІРЕК КӨМІР"]], lit: 1, on: q("Бір жолы") + 0.3, title: "ҚАУІПТІ ҚАЛАЙ БЕЙТАРАПТАНДЫРУҒА БОЛАДЫ?", a: q("Бір жолы") - 0.01, b: q("Екіншісі"), y: 330 },
      { k: "reg", id: "kz", color: K.kz, a: p, flash: q("Солардың"), b: q("Бұл болжам") + 1 },
      { k: "reg", id: "china_all", color: K.china, a: p },
      { k: "arrow", pts: KZCN, color: K.kz, width: 16, a: q("Солардың") - 0.2, d: 3.0, b: q("Бұл болжам") + 1 },
      { k: "plate", ll: L.atyrau, text: "Атырау", side: "l", dot: true, a: q("Солардың"), b: q("Бұл болжам") + 0.5 },
      { k: "plate", ll: L.alashankou, text: "Алашаңқоу", side: "r", dot: true, a: q("Солардың") + 1.5, b: q("Бұл болжам") + 0.5 },
      { k: "chip", ll: [67, 50], text: "ҚАЗАҚСТАН–ҚЫТАЙ МҰНАЙ ҚҰБЫРЫ", g: "pipe", bg: K.kz, fg: "#fff", dy: -80, a: q("Қазақстан"), b: q("Бұл болжам") },
      { k: "chip", ll: [67, 50], text: "МАЛАККАҒА ТӘУЕЛДІ ЕМЕС", bg: K.green, fg: "#111", dy: 150, a: q("тәуелді"), b: q("Бұл болжам") },
      { k: "reg", id: "taiwan", color: K.taiwan, a: q("Бұл болжам"), flash: q("Тайваньға") },
      { k: "icon", ll: [112, 30], g: "lock", color: K.gold, size: 72, label: "«МҰНАЙСЫЗ ӨМІР» ЖОСПАРЫ", a: q("мұнайсыз") - 0.2 },
      { k: "arrow", pts: [[110, 22], [125, 15], [145, 18], [170, 28]], color: K.gold, width: 10, a: q("АҚШ пен") - 0.2, d: 1.4 },
      { k: "quotes", items: [[q("Малакка мәселесі") - 0.1, "«Малакка мәселесі шешілді, енді ол бізді тоқтата алмайды»", "болжамдағы «көрсетілім» мағынасы"]], a: q("Малакка мәселесі") - 0.2, b: E },
    ],
  };
};

// 32. Hypothesis 2: bargaining with Trump. May summit. Imagine Xi saying… Trump's soft spot: oil prices. Weakest hypothesis; Xi could restart imports at will.
export const s32 = (): Spec => {
  const { q, S, E } = cues(32);
  const f = q("Дегенмен");
  return {
    sec: 32,
    shots: [[S, 10, 38, 280]],
    dates: [[q("мамыр"), "МАМЫР · САММИТ"]],
    els: [
      HEAD("2", "ТРАМППЕН САУДАЛАСУ", S, E),
      { k: "reg", id: "usa", color: K.usa, a: S },
      { k: "reg", id: "china_all", color: K.china, a: S },
      TRUMP(q("Трамп пен"), q("Си мамыр"), "r"),
      XI(q("Си мамыр"), q("Өйткені Трамптың"), "r"),
      TRUMP(q("Өйткені Трамптың"), q("Мұны ешкім"), "r", "сезімтал жері — мұнай бағасы"),
      { k: "dim", o: 0.8, a: q("Оны көріп"), b: q("Өйткені Трамптың") },
      { k: "quotes", items: [[q("Дональд,") , "«Дональд, мұнай шогын өзіме алып, сіздің экономикаңызды жалғыз өзім құтқарып отырмын»", "елестету · шын сөз емес"],
        [q("Мұны жалғастырғанымды"), "«Жалғастырғанымды қаласаңыз — маған тұрарлықтай бірдеңе беріңіз»", "елестету · шын сөз емес"]], a: q("Оны көріп"), b: q("Өйткені Трамптың") - 0.1 },
      { k: "chip", ll: [-98, 39], text: "ТРАМПТЫҢ ӘЛСІЗ ЖЕРІ: МҰНАЙ БАҒАСЫ", g: "fuel", bg: K.red, fg: "#fff", dy: 120, a: q("Өйткені Трамптың"), b: q("Мұны ешкім") },
      { k: "dim", o: 0.8, a: q("Мұны ешкім"), b: E },
      { k: "big", text: "ЕҢ ӘЛСІЗ БОЛЖАМ", sub: "мұны ешкім дәлелдей алмайды", a: q("Мұны ешкім"), b: f - 0.1, y: -280 },
      { k: "toggle", label: "ҚЫТАЙДЫҢ МҰНАЙ ИМПОРТЫ", flips: [q("қайта бастап")], a: f, b: E, y: -120 },
      { k: "chip", ll: [10, 38], text: "→ ӘЛЕМДІК ҚОР ТАУСЫЛАДЫ → АҚШ ЭКОНОМИКАСЫНА СОҚҚЫ", bg: K.red, fg: "#fff", dy: 230, a: q("әлемдік қорды"), b: E },
    ],
  };
};

// 33. Hypothesis 3: protecting China's export economy. A long shock would crash Europe and Asia — half of China's export market — had China not absorbed it for 3 months.
export const s33 = (): Spec => {
  const { q, S, E } = cues(33);
  const dests: [number, number][] = [[10, 50], [-0.12, 51.5], [2.35, 48.86], [13.4, 52.5], [12.5, 41.9], [139.7, 35.7], [127, 37.5], [103.8, 1.35], [77.2, 28.6], [106.7, 10.8], [100.5, 13.7], [55.3, 25.25]];
  return {
    sec: 33,
    shots: [[S, 70, 38, 220]],
    dates: [[q("үш ай"), "3 АЙ"]],
    els: [
      HEAD("3", "ЭКСПОРТ ЭКОНОМИКАСЫН ҚОРҒАУ", S, E),
      { k: "reg", id: "china_all", color: K.china, a: S },
      { k: "icon", ll: [112, 32], g: "box", color: K.gold, size: 80, label: "ӘЛЕМ ФАБРИКАСЫ", a: q("Қытай экономикасы"), b: E },
      ...dests.map((ll, i): El => ({ k: "arrow", pts: [[110, 32], ll], color: K.gold, width: 9, a: q("экспорттауға") + 0.1 * i, d: 1.2 })),
      { k: "reg", id: "europe", color: K.europe, a: q("Ұзаққа"), op: 0.8 },
      { k: "reg", id: "asia_imp", color: K.blue, a: q("Ұзаққа") + 0.3, op: 0.8 },
      ...([[10, 50], [139.7, 35.7], [77.2, 28.6], [103.8, 1.35]] as [number, number][]).map((ll, i): El => ({ k: "icon", ll, g: "skull", color: K.red, size: 50, a: q("құлар") + 0.15 * i, b: q("Егер") })),
      { k: "chip", ll: [60, 40], text: "ЭКСПОРТ НАРЫҒЫНЫҢ ЖАРТЫСЫ", bg: K.red, fg: "#fff", dy: -220, a: q("жартысынан"), b: q("Мұның себебі") },
      { k: "chip", ll: [112, 30], text: "ШОКТЫ ӨЗІНЕ АЛДЫ — 3 АЙ БОЙЫ", g: "shield", bg: K.gold, dy: 130, a: q("шокты"), b: E },
      { k: "chip", ll: [60, 40], text: "ӨТЕ ҚИСЫНДЫ", bg: K.green, fg: "#111", dy: -220, a: q("қисынды"), b: E },
    ],
  };
};

// 34. Hypothesis 4: proving China now controls the oil price. Javier Blas (Bloomberg): a new "oil-price weapon", compared with 1973. Switching 5 % of demand = Saudi-level leverage.
export const s34 = (): Spec => {
  const { q, S, E } = cues(34);
  const o = q("Оның пікірінше");
  return {
    sec: 34,
    shots: [[S, 70, 35, 200], [q("1973"), -10, 32, 160], [o, 50, 32, 260]],
    dates: [[q("1973"), "1973"], [o, "БҮГІН"]],
    els: [
      HEAD("4", "МҰНАЙ БАҒАСЫН ҚЫТАЙ БАҚЫЛАЙДЫ", S, E),
      { k: "reg", id: "china_all", color: K.china, a: S },
      { k: "card", pic: PIC.blas, name: "Хавьер Блас", sub: "Bloomberg журналисі", side: "r", a: q("авторы"), b: q("1973") },
      { k: "chip", ll: [106, 34], text: "«МҰНАЙ БАҒАСЫ ҚАРУЫ»", g: "switch", bg: K.red, fg: "#fff", dy: 120, a: q("мұнай бағасы"), b: q("1973") },
      { k: "reg", id: "saudi", color: K.saudi, a: q("Сауд"), flash: q("Сауд") + 0.2, b: o },
      { k: "reg", id: "gulf", color: K.gulf, a: q("араб="), op: 0.7, b: o },
      { k: "reg", id: "usa", color: K.usa, a: q("АҚШ-қа"), b: o },
      { k: "arrow", pts: [[46, 25], [30, 32], [0, 36], [-40, 38], [-80, 38]], color: K.gold, width: 14, a: q("АҚШ-қа") - 0.6, d: 1.4, b: o },
      { k: "x", ll: [-20, 37.5], size: 90, a: q("тоқтатты"), b: o },
      { k: "chip", ll: [46, 25], text: "«АРАБ МҰНАЙ ҚАРУЫ»", bg: K.gold, dy: 110, a: q("араб=", 1), b: o },
      { k: "dim", o: 0.75, a: o, b: E },
      { k: "toggle", label: "ӘЛЕМ МҰНАЙ СҰРАНЫСЫНЫҢ 5 %", flips: [q("қосқыш"), q("қосқыш") + 1.2, q("қосқыш") + 2.4], a: q("Бірақ Қытай"), b: E, y: -160 },
      { k: "chip", ll: [60, 32], text: "САУД АРАБИЯСЫ ДЕҢГЕЙІНДЕГІ ЫҚПАЛ", bg: K.gold, dy: 120, a: q("деңгейіндегі"), b: E },
      { k: "chip", ll: [60, 32], text: "→ ІС ЖҮЗІНДЕ БАРЛЫҚ ЕЛГЕ", bg: "#F6F6F6", dy: 230, a: q("барлық елге"), b: E },
    ],
  };
};

// 35. All four hold some truth. What we learned: (1) Malacca dilemma neutralised → war over Taiwan more likely; (2) China can now steer the oil price.
export const s35 = (): Spec => {
  const { q, S, E } = cues(35);
  const d = q("Демек, біз");
  return {
    sec: 35,
    shots: [[S, 104, 30, 100], [q("Біріншіден"), 112, 14, 60], [q("Екіншіден"), 70, 32, 250]],
    dates: [],
    els: [
      { k: "dim", o: 0.75, a: S, b: d },
      { k: "hyp", items: HYPS, lit: 4, on: S + 0.6, title: "ТӨРТЕУІНДЕ ДЕ БІРАЗ ШЫНДЫҚ БАР", a: S, b: d - 0.1, y: 330 },
      { k: "icon", ll: [104, 34], g: "question", color: "#fff", size: 90, label: "СИДІҢ ОЙЫН БІЛМЕЙМІЗ", a: q("Біз Си"), b: q("Бірақ төртеуін") },
      { k: "big", text: "ӘЛЕМ НЕНІ БІЛДІ?", a: d, b: q("Біріншіден") - 0.1 },
      HEAD("1", "МАЛАККА ДИЛЕММАСЫ БЕЙТАРАПТАНДЫРЫЛДЫ", q("Біріншіден"), q("Екіншіден")),
      { k: "reg", id: "china_all", color: K.china, a: q("Біріншіден") },
      { k: "icon", ll: L.malacca, g: "shield", color: K.green, size: 70, a: q("Біріншіден") + 0.5, b: q("Екіншіден") },
      { k: "reg", id: "taiwan", color: K.taiwan, a: q("Тайваньға"), flash: q("Тайваньға") + 0.2 },
      { k: "chip", ll: L.taiwan, text: "БАСЫП КІРУ ЫҚТИМАЛДЫҒЫ ↑", bg: K.red, fg: "#fff", dy: -90, a: q("ықтималдығын"), b: q("Екіншіден") },
      HEAD("2", "МҰНАЙ БАҒАСЫНА БАҚЫЛАУ", q("Екіншіден"), E),
      { k: "toggle", label: "ӘЛЕМДІК МҰНАЙ БАҒАСЫ", flips: [q("Екіншіден") + 1.5, q("үлкен бақылау")], a: q("Екіншіден") + 0.3, b: E, y: 300 },
      { k: "chip", ll: [106, 34], text: "БҰЛ КҮШТІ ҚАЛАЙ ҚОЛДАНАДЫ? — БЕЛГІСІЗ", bg: "#F6F6F6", dy: -120, a: q("Бірақ бұл күшті"), b: E },
    ],
  };
};

// 36. While Hormuz is threatened, Xi has a button "hit the US economy". US weakened, Russia stuck in Ukraine; winner China? The three oil powers of the last century.
export const s36 = (): Spec => {
  const { q, S, E } = cues(36);
  const p = q("Соңғы ғасыр");
  return {
    sec: 36,
    shots: [[S, 104, 34, 90], [q("АҚШ бұл"), 40, 42, 260], [p, 10, 38, 300]],
    dates: [],
    els: [
      { k: "dim", o: 0.85, a: S, b: q("АҚШ бұл") },
      { k: "button", text: "АҚШ ЭКОНОМИКАСЫНА СОҚҚЫ", a: q("үстелінде") - 0.4, b: q("АҚШ бұл") - 0.1 },
      { k: "reg", id: "usa", color: K.usa, a: q("АҚШ бұл"), b: p },
      { k: "chip", ll: [-98, 39], text: "ӘЛСІРЕП ШЫҚТЫ", bg: "#F6F6F6", dy: 90, a: q("әлсіреп"), b: p },
      { k: "reg", id: "russia", color: K.russia, a: q("Ресей әлі"), b: p },
      { k: "reg", id: "ukraine", color: K.ukraine, a: q("Украинада"), b: p },
      { k: "chip", ll: [31, 49], text: "УКРАИНАДА «БАТПАҚТА»", bg: "#F6F6F6", dy: 90, a: q("батпақта"), b: p },
      { k: "reg", id: "china_all", color: K.china, a: q("Сондықтан"), flash: q("жеңімпазы"), b: p },
      { k: "chip", ll: [104, 34], text: "НАҒЫЗ ЖЕҢІМПАЗ — ҚЫТАЙ?", g: "crown", bg: K.gold, dy: -100, a: q("жеңімпазы"), b: p },
      { k: "diag", title: "СОҢҒЫ ҒАСЫР: МҰНАЙДЫҢ ҮШ ДЕРЖАВАСЫ", a: p, b: E, nodes: [
        { id: "us", x: 400, y: 520, g: "anchor", label: "АҚШ", c: K.usa, at: q("АҚШ,") },
        { id: "sa", x: 960, y: 520, g: "oil", label: "САУД АРАБИЯСЫ", c: K.saudi, at: q("Сауд Арабиясы") },
        { id: "ru", x: 1520, y: 520, g: "pipe", label: "РЕСЕЙ", c: K.russia, at: q("Ресей.") },
        { id: "us2", x: 400, y: 800, g: "dollar", label: "МҰХИТТАР + ДОЛЛАР", c: K.usa, at: q("мұхиттарда"), size: 110 },
        { id: "sa2", x: 960, y: 800, g: "crown", label: "ОПЕК КӨШБАСШЫСЫ", c: K.saudi, at: q("ОПЕК"), size: 110 },
        { id: "ru2", x: 1520, y: 800, g: "pipe", label: "ЕУРАЗИЯ ҚҰБЫРЛАРЫ", c: K.russia, at: q("құрлықтағы"), size: 110 }],
        links: [{ a: "us", b: "us2", at: q("мұхиттарда") }, { a: "sa", b: "sa2", at: q("ОПЕК") }, { a: "ru", b: "ru2", at: q("құрлықтағы") }] },
    ],
  };
};

// 37. That era may be ending: the US could not guarantee free flow; Russia sanctioned. Who replaces them? Iran — 7th producer, but can switch 20 % of supply.
export const s37 = (): Spec => {
  const { q, S, E } = cues(37);
  const S1 = S - 1;
  return {
    sec: 37,
    shots: [[S, 10, 38, 300]],
    dates: [],
    els: [
      { k: "diag", title: "ДӘУІР АЯҚТАЛЫП ЖАТЫР МА?", a: S, b: q("Олардың орнын") - 0.1, nodes: [
        { id: "us", x: 400, y: 520, g: "anchor", label: "АҚШ", c: K.usa, at: S1, x2: q("АҚШ Иран") + 1 },
        { id: "sa", x: 960, y: 520, g: "oil", label: "САУД АРАБИЯСЫ", c: K.saudi, at: S1 },
        { id: "ru", x: 1520, y: 520, g: "pipe", label: "РЕСЕЙ", c: K.russia, at: S1, x2: q("Ал Ресей") + 1 },
        { id: "us2", x: 400, y: 800, g: "dollar", label: "ЕРКІН АҒЫНҒА КЕПІЛДІК ЖОҚ", c: K.usa, at: q("кепілдік"), size: 110 },
        { id: "ru2", x: 1520, y: 800, g: "lock", label: "САНКЦИЯЛАР АСТЫНДА", c: K.russia, at: q("санкциялардың"), size: 110 }],
        links: [] },
      { k: "big", text: "ЕКІ ДЕРЖАВА ОЙЫННАН ШЫҒУЫ МҮМКІН", a: q("Демек"), b: q("Олардың орнын") - 0.1, y: -400 },
      { k: "big", text: "ОРНЫН КІМ БАСТЫ?", color: K.gold, a: q("Олардың орнын"), b: q("Біреуі") - 0.1 },
      { k: "reg", id: "iran", color: K.iran, a: q("Біреуі"), flash: q("Иран.") },
      { k: "pulse", ll: L.hormuz, r: 16, color: K.red, a: q("Бірақ ол") },
      { k: "chip", ll: L.tehran, text: "7-ШІ ӨНДІРУШІ", bg: "#F6F6F6", dy: -90, a: q("жетінші"), b: E },
      { k: "chip", ll: L.hormuz, text: "ӘЛЕМ ЖЕТКІЗІЛІМІНІҢ 20 % — ҚОСЫП-ӨШІРЕ АЛАДЫ", g: "switch", bg: K.red, fg: "#fff", dy: 100, a: q("20"), b: E },
    ],
  };
};

// 38. The second new oil power: China — switches 5–10 % of world demand; did what the US could not: saved an oil-burning world alone. What it will do with this power — unknown.
export const s38 = (): Spec => {
  const { q, S, E } = cues(38);
  return {
    sec: 38,
    shots: [[S, 80, 32, 200], [q("Қытай бұл"), 104, 34, 90]],
    dates: [],
    els: [
      { k: "reg", id: "iran", color: K.iran, a: S },
      { k: "big", text: "ЕКІНШІ ЖАҢА МҰНАЙ ДЕРЖАВАСЫ?", a: S + 0.2, b: q("Ол әрине") - 0.1, y: -320 },
      { k: "reg", id: "china_all", color: K.china, a: q("Ол әрине") - 0.2, flash: q("Қытай.") },
      { k: "chip", ll: [104, 34], text: "ӘЛЕМ СҰРАНЫСЫНЫҢ 5–10 % — ҚОСЫП-ӨШІРЕ АЛАДЫ", g: "switch", bg: K.red, fg: "#fff", dy: 110, a: q("5–10") - 0.3, b: q("Әрі олар") },
      { k: "chip", ll: [104, 34], text: "ӘЛЕМДІ АПАТТАН ЖАЛҒЫЗ ӨЗІ ҚҰТҚАРДЫ", g: "shield", bg: K.gold, dy: 110, a: q("апаттан") - 0.6, b: q("Қытай бұл") },
      { k: "chip", ll: [-98, 39], text: "АҚШ ЖАСАЙ АЛМАҒАН", bg: "#F6F6F6", dy: 90, a: q("АҚШ жасай"), b: q("Қытай бұл") },
      { k: "dim", o: 0.85, a: q("Қытай бұл"), b: E },
      { k: "big", text: "?", sub: "Қытай бұл күшпен не істемек — олар айтпайды", color: K.gold, a: q("Қытай бұл"), b: E },
    ],
  };
};

// 39. Why do you think China saved the world? Comment; like and subscribe. See you next time.
export const s39 = (): Spec => {
  const { q, S, E } = cues(39);
  return {
    sec: 39,
    shots: [[S, 60, 30, 260]],
    dates: [],
    els: [
      { k: "reg", id: "china_all", color: K.china, a: S },
      { k: "dim", o: 0.85, a: S, b: E + 1 },
      { k: "big", text: "ҚЫТАЙ ӘЛЕМДІ НЕГЕ ҚҰТҚАРДЫ?", sub: "пікіріңізді комментарийге жазыңыз", color: K.gold, a: S + 0.2, b: q("Видео") - 0.1, y: -120 },
      { k: "sub", name: "qyzyqty_oqiga", a: q("Видео"), click: q("жазылыңыз"), b: q("Келесі") },
      { k: "big", text: "КЕЛЕСІ ВИДЕОДА КЕЗДЕСКЕНШЕ!", a: q("Келесі"), b: E + 1 },
    ],
  };
};
