// Oil/China episode — sections 0–13: the predicted shock → Hormuz → defences → China's imports halve.
import { cues, El, Spec } from "../engine5";
import { ADCOP, K, L, LANE_ASIA, LANE_EUR, LANE_SAU, PETROLINE, PIC } from "./common";

const SUP80 = (a: number): [number, string, string, number][] => [[80, K.gold, "80", a]];
const XI = (a: number, b: number, side: "l" | "r" = "r"): El => ({ k: "card", pic: PIC.xi, name: "Си Цзиньпин", sub: "ҚХР Төрағасы, Бас хатшы", side, a, b });

// 0. Remember: everyone predicted the biggest oil shock; flights would stop; 13 000 flights cancelled.
export const s00 = (): Spec => {
  const { q, S, E } = cues(0);
  return {
    sec: 0,
    shots: [[S, 40, 28, 240], [q("Иран"), 50, 30, 60], [q("кризиске"), 54, 27, 26], [q("«Бұл"), 40, 30, 140], [q("Барлық"), 25, 38, 230]],
    dates: [[S + 0.8, "ИРАН — АҚШ СОҒЫСЫ"], [q("Барлық"), "РЕЙСТЕР"]],
    els: [
      { k: "reg", id: "iran", color: K.iran, a: q("Иран") },
      { k: "reg", id: "usa", color: K.usa, a: S + 0.4, flash: q("Ақш") },
      { k: "icon", ll: [53, 31.5], g: "battle", label: "СОҒЫС", a: q("соғысы"), b: q("«Бұл"), size: 64 },
      { k: "pulse", ll: L.hormuz, r: 16, color: K.red, a: q("мұнай шогы"), b: q("«Бұл") },
      { k: "chip", ll: L.hormuz, text: "МҰНАЙ ШОГЫ", dy: 70, bg: K.red, fg: "#fff", g: "oil", a: q("мұнай шогы") + 0.2, b: q("«Бұл") },
      { k: "dim", o: 0.7, a: q("«Бұл"), b: q("Барлық") },
      { k: "quotes", items: [[q("«Бұл"), "«Бұл тарихтағы ең ірі мұнай кризисі болуы мүмкін»", "болжамдар, соғыстың басы"]], a: q("«Бұл"), b: q("Барлық") - 0.2 },
      ...([[-0.12, 51.5], [2.35, 48.86], [-74, 40.7], [139.7, 35.7], [55.3, 25.25], [103.8, 1.35], [77.2, 28.6], [116.4, 39.9], [-118.2, 34], [13.4, 52.5]] as [number, number][]).map((ll, i): El =>
        ({ k: "icon", ll, g: "plane", size: 50, a: q("Барлық") + 0.15 * i, b: q("Бірақ расында") })),
      ...([[-0.12, 51.5], [139.7, 35.7], [55.3, 25.25], [77.2, 28.6], [-74, 40.7]] as [number, number][]).map((ll, i): El =>
        ({ k: "x", ll, size: 54, a: q("тоқтайды") + 0.2 * i, b: q("Бірақ расында") })),
      { k: "quotes", items: [[q("Әуе"), "«Рейстердің тоқтатылуына дайын болыңыз»", "әуе компаниялары"]], a: q("Әуе"), b: q("Бірақ расында") - 0.1 },
      { k: "count", v0: 0, v1: 13000, dec: 0, sub: "рейс расында тоқтатылды", a: q("13"), b: E, d: 1.4 },
    ],
  };
};

// 1. Cities dark, last jet-fuel tanker to Britain in 48 h, petrol ×3, oil runs out … none of it happened; futures fall.
export const s01 = (): Spec => {
  const { q, S, E } = cues(1);
  return {
    sec: 1,
    shots: [[S, 25, 40, 200], [q("Ұлыбританияға"), -8, 49, 34], [q("Бензин"), 25, 38, 200], [q("Бірақ кейін"), 30, 30, 240]],
    dates: [[S, "БОЛЖАМДАР"], [q("Бірақ кейін"), "ШЫН МӘНІНДЕ"]],
    els: [
      { k: "dim", o: 0.8, a: S, b: q("Ұлыбританияға") },
      ...([[-0.12, 51.5], [2.35, 48.86], [37.6, 55.75], [-74, 40.7], [139.7, 35.7], [77.2, 28.6], [116.4, 39.9], [31.2, 30]] as [number, number][]).map((ll, i): El =>
        ({ k: "icon", ll, g: "bulb", color: "#555", size: 46, a: S + 0.3 + 0.12 * i, b: q("Ұлыбританияға") })),
      { k: "big", text: "ҚАЛАЛАР ҚАРАҢҒЫДА?", a: S + 0.6, b: q("Ұлыбританияға") - 0.2, y: -330 },
      { k: "reg", id: "uk", color: K.blue, a: q("Ұлыбританияға"), b: q("Бензин") },
      { k: "icon", ll: [-26, 41], to: [-4.5, 50.2], mv: [q("Ұлыбританияға") + 0.5, q("Бензин")], g: "tanker", color: "#B23A3A", size: 64, label: "СОҢҒЫ ТАНКЕР", a: q("Ұлыбританияға") + 0.3, b: q("Бензин") },
      { k: "chip", ll: L.london, text: "48 САҒАТ", dy: -70, g: "hourglass", a: q("48"), b: q("Бензин") },
      { k: "big", text: "БЕНЗИН ×3", sub: "«тіпті табылса жақсы»", color: K.red, a: q("Бензин"), b: q("Әлемдегі") - 0.1, y: -250 },
      { k: "big", text: "МҰНАЙ ТАУСЫЛАДЫ?", a: q("Әлемдегі"), b: q("Бірақ кейін") - 0.1, y: -250 },
      { k: "chart", a: q("Мұнай фьючерстері"), b: E, p: { pos: "r", title: "Мұнай фьючерстері: тамызға қарай", x: [0, 6], y: [0, 10], xt: [[0, "соғыс басы"], [6, "тамыз"]], yt: [],
        pts: [[0, 6], [1, 8.6], [2, 9.2], [3, 7.8], [4, 6.6], [5, 5.6], [6, 4.8]], color: K.green, draw: 3.0, mark: { x: 6, label: "БАҒА ТӨМЕНДЕЙДІ", at: q("төмендейтінін") } } },
      { k: "chip", ll: [10, 20], text: "НАРЫҚ ҮРЕЙЛЕНБЕДІ", bg: K.green, fg: "#111", dx: -500, dy: 0, a: q("Нарықтар"), b: E },
    ],
  };
};

// 2. The maths was right — something unexpected: a saviour, Xi Jinping; done in secret; saved the USA most of all.
export const s02 = (): Spec => {
  const { q, S, E } = cues(2);
  return {
    sec: 2,
    shots: [[S, 40, 30, 230], [q("Әлемге"), 104, 35, 70], [q("Егер"), 106, 34, 62], [q("Ал одан"), 10, 38, 250]],
    dates: [[S, "ЕСЕП ДҰРЫС ЕДІ"], [q("Әлемге"), "ҚҰТҚАРУШЫ"]],
    els: [
      { k: "big", text: "?", sub: "ешкім күтпеген бір нәрсе болды", a: q("Жай ғана"), b: q("Әлемге") + 0.3, y: -200 },
      { k: "reg", id: "china_all", color: K.china, a: q("Әлемге") + 0.3, flash: q("Си") },
      XI(q("Бас хатшының"), q("Ал одан") + 1.5),
      { k: "icon", ll: L.beijing, g: "lock", color: K.gold, size: 72, label: "ТОЛЫҚ ҚҰПИЯ", a: q("құпия"), b: q("Ал одан") },
      { k: "chip", ll: [104, 31], text: "СУПЕРДЕРЖАВА БОЛҒЫСЫ КЕЛЕДІ", dy: 120, a: q("Супердержава"), b: q("Ал одан") },
      { k: "reg", id: "usa", color: K.usa, a: q("Ал одан") + 0.5, flash: q("Америка") },
      { k: "arrow", pts: [[104, 36], [70, 46], [30, 50], [-10, 48], [-50, 42], [-88, 38]], color: K.gold, width: 16, a: q("ең көп"), d: 2.4, b: E },
      { k: "chip", ll: [-98, 39], text: "ЕҢ КӨП ҚҰТҚАРЫЛҒАН ЕЛ", dy: 90, a: q("Америка"), b: E },
      { k: "chip", ll: [-98, 39], text: "БАСТЫ БӘСЕКЕЛЕС", dy: -80, bg: "#F6F6F6", a: q("бәсекелесі"), b: E },
    ],
  };
};

// 3. Today: what, how, why, what changes. Subscribe to qyzyqty_oqiga.
export const s03 = (): Spec => {
  const { q, S, E } = cues(3);
  const items: [any, string][] = [["question", "ҚЫТАЙ НЕ ІСТЕДІ?"], ["factory", "ҚАЛАЙ ІСТЕДІ?"], ["eye", "НЕГЕ?"], ["globe", "ӘЛЕМДЕ НЕ ӨЗГЕРЕДІ?"]];
  const tl = [q("не істегенін"), q("қалай"), q("неге"), q("өзгертетінін")];
  return {
    sec: 3,
    shots: [[S, 104, 34, 80]],
    dates: [],
    els: [
      { k: "reg", id: "china_all", color: K.china, a: S },
      { k: "dim", o: 0.55, a: S, b: q("Және бүгінгі") },
      ...tl.map((a, i): El => ({ k: "hyp", items, lit: i + 1, on: a, title: "БҮГІН ТАЛДАЙМЫЗ", a: i === 0 ? a - 0.4 : a, b: i < 3 ? tl[i + 1] : q("Және бүгінгі"), y: 330 })),
      { k: "dim", o: 0.85, a: q("Және бүгінгі"), b: E },
      { k: "sub", name: "qyzyqty_oqiga", a: q("Және бүгінгі") + 0.3, click: q("жазылып"), b: q("Ал біз") },
      { k: "big", text: "БАСТАДЫҚ!", a: q("Ал біз") + 0.2, b: E },
    ],
  };
};

// 4. To understand: map the world oil economy. One big "pot"; war in the Middle East hits everyone; 100 million barrels a day, no slack.
export const s04 = (): Spec => {
  const { q, S, E } = cues(4);
  const a = q("Мұнай біртұтас"), b = q("Күн сайын");
  const prod: [string, number, number, string][] = [["СА", 380, 230, "САУД АРАБИЯСЫ"], ["РФ", 330, 470, "РЕСЕЙ"], ["US", 380, 710, "АҚШ"], ["IR", 470, 900, "ИРАН"]];
  const cons: [string, number, number, string][] = [["CN", 1540, 230, "ҚЫТАЙ"], ["EU", 1590, 470, "ЕУРОПА"], ["IN", 1540, 710, "ҮНДІСТАН"], ["JP", 1450, 900, "ЖАПОНИЯ"]];
  return {
    sec: 4,
    shots: [[S, 30, 30, 300], [q("картаға"), 20, 28, 320], [b, 30, 35, 300]],
    dates: [[S, "ӘЛЕМДІК МҰНАЙ ЭКОНОМИКАСЫ"]],
    els: [
      { k: "reg", id: "china_all", color: K.china, a: S + 0.3 },
      { k: "reg", id: "iran", color: K.iran, a: S + 0.5 },
      { k: "reg", id: "usa", color: K.usa, a: S + 0.7 },
      { k: "route", pts: LANE_ASIA, color: K.gold, a: q("картаға"), d: 3, b: a },
      { k: "route", pts: LANE_EUR, color: "#fff", a: q("картаға") + 0.6, d: 3, b: a },
      { k: "diag", title: "МҰНАЙ — БІР ҮЛКЕН «ҚАЗАН»", a, b: b - 0.1,
        nodes: [{ id: "pot", x: 960, y: 560, g: "barrel", c: K.gold, label: "ӘЛЕМДІК НАРЫҚ", at: q("«қазанға»") - 0.6, size: 230 },
          ...prod.map(([id, x, y, l], i) => ({ id, x, y, g: "oil" as const, label: l, c: "#C9A227", at: q("өндірушілер") + 0.2 * i, size: 120 })),
          ...cons.map(([id, x, y, l], i) => ({ id, x, y, g: "factory" as const, label: l, c: K.blue, at: q("тұтынушылар") + 0.2 * i, size: 120 })),
          { id: "war", x: 960, y: 220, g: "fire", label: "ТАЯУ ШЫҒЫСТАҒЫ СОҒЫС", c: K.red, at: q("Таяу"), size: 120 }],
        links: [...prod.map(([id], i) => ({ a: id, b: "pot", at: q("«қазанға»") + 0.15 * i, tok: "barrel" as const, curve: 0 })),
          ...cons.map(([id], i) => ({ a: "pot", b: id, at: q("қазаннан") + 0.15 * i, tok: "barrel" as const, c: K.blue })),
          { a: "war", b: "pot", at: q("әсер") - 0.4, c: K.red }] },
      { k: "balance", sup: [[100, K.gold, "ӨНДІРІС ≈ 100", q("100")]], dem: [[S, 100]], a: b, b: E },
      { k: "chip", ll: [35, 35], text: "АРТЫҚ ТА, ҚОР ДА ЖОҚ", bg: "#F6F6F6", dy: -330, a: q("ешқандай"), b: E },
    ],
  };
};

// 5. Iran closes Hormuz: 20 of 100 million barrels a day can't get out → 80 left, deficit 20.
export const s05 = (): Spec => {
  const { q, S, E } = cues(5);
  return {
    sec: 5,
    shots: [[S, 55, 26, 22], [q("Ормуз бұғазын жабу"), 58, 24, 40], [q("Енді"), 60, 22, 90]],
    dates: [[S, "ОРМУЗ БҰҒАЗЫ"]],
    els: [
      { k: "reg", id: "iran", color: K.iran, a: S },
      { k: "reg", id: "gulf", color: K.gulf, a: S + 0.3, op: 0.75 },
      { k: "route", pts: LANE_ASIA, color: K.gold, a: S, d: 2.5, b: q("жапқанда") + 0.5 },
      { k: "icon", ll: [52.5, 27.4], to: [56.1, 26.5], mv: [S + 0.5, q("жапқанда")], g: "tanker", color: "#B23A3A", size: 58, a: S + 0.3 },
      { k: "icon", ll: [51, 26.8], to: [54.6, 26.7], mv: [S + 0.8, q("жапқанда") + 0.6], g: "tanker", color: "#2F5E9E", size: 52, a: S + 0.5 },
      { k: "icon", ll: L.hormuz, g: "lock", color: K.red, size: 84, label: "ОРМУЗ ЖАБЫҚ", a: q("жапқанда"), bob: true },
      { k: "pulse", ll: L.hormuz, r: 18, color: K.red, a: q("жапқанда") },
      { k: "chip", ll: L.hormuz, text: "−20 млн баррель / күн", bg: K.red, fg: "#fff", dy: -110, a: q("20 миллион"), b: E },
      { k: "balance", sup: [[80, K.gold, "80", S - 1], [20, "#9C8A52", "ОРМУЗ АРҚЫЛЫ 20", S - 1, q("бөгеп")]], dem: [[S, 100]], a: S, b: E },
      { k: "chip", ll: [60, 22], text: "ТЕҢДЕУ ТЕҢЕСПЕЙДІ", bg: "#F6F6F6", dx: 0, dy: -200, a: q("Теңдеу"), b: E },
    ],
  };
};

// 6. A 20 % deficit: every fifth flight, factory, power station goes dark — a world crisis.
export const s06 = (): Spec => {
  const { q, S, E } = cues(6);
  const rows: [any, number, number][] = [["plane", 330, q("рейс")], ["factory", 560, q("зауыт")], ["bulb", 790, q("электр")]];
  return {
    sec: 6,
    shots: [[S, 60, 25, 120]],
    dates: [],
    els: [
      { k: "diag", title: "МҰНАЙДЫҢ 20 %-І ЖОҚ = ӘР БЕСІНШІСІ СӨНЕДІ", a: S, b: q("әлемдік кризис") - 0.2,
        nodes: rows.flatMap(([g, y, at], r) => [0, 1, 2, 3, 4].map((i) => ({ id: `${r}_${i}`, x: 560 + i * 200, y, g, label: "", c: i === 4 ? K.red : "#fff", at: S + 0.3 + r * 0.25 + i * 0.05, dim: i === 4 ? at : undefined, x2: i === 4 ? at + 0.2 : undefined, size: 120 }))),
        links: [] },
      { k: "big", text: "ӘЛЕМДІК КРИЗИС", color: K.red, a: q("әлемдік кризис"), b: E },
    ],
  };
};

// 7. Defence 1: pipelines around Hormuz — East–West «Petroline» (Saudi) and Abu Dhabi crude line (UAE): +7. 20 − 7 = 13.
export const s07 = (): Spec => {
  const { q, S, E } = cues(7);
  return {
    sec: 7,
    shots: [[S, 50, 26, 34], [q("Шығыс–Батыс"), 44.5, 24.8, 19], [q("Ал екінші"), 55, 24.6, 8], [q("Бұл құбырлар"), 50, 22, 34], [q("Есепті"), 50, 25, 40]],
    dates: [[S, "1-ҚОРҒАНЫС: ҚҰБЫРЛАР"]],
    els: [
      { k: "reg", id: "iran", color: K.iran, a: S, op: 0.7 },
      { k: "reg", id: "saudi", color: K.saudi, a: S + 0.2 },
      { k: "reg", id: "uae", color: K.uae, a: q("Ал екінші") - 0.5 },
      { k: "icon", ll: L.hormuz, g: "lock", color: K.red, size: 70, a: S, b: q("Есепті") },
      { k: "arrow", pts: PETROLINE, color: K.gold, width: 14, a: q("Шығыс–Батыс"), d: 2.6 },
      { k: "plate", ll: L.abqaiq, text: "Абкайк", side: "r", a: q("Шығыс–Батыс") },
      { k: "plate", ll: L.yanbu, text: "Янбу (Қызыл теңіз)", side: "l", a: q("Шығыс–Батыс") + 2.2 },
      { k: "chip", ll: [44, 24.4], text: "«ПЕТРОЛАЙН»", dy: -70, a: q("«Петролайн»"), b: q("Ал екінші") },
      { k: "arrow", pts: ADCOP, color: K.gold, width: 14, a: q("Абу-Дабидің"), d: 1.8 },
      { k: "plate", ll: L.fujairah, text: "Фуджейра", side: "r", a: q("Абу-Дабидің") + 1.4 },
      { k: "chip", ll: [54.8, 24.1], text: "АБУ-ДАБИ ШИКІ МҰНАЙ ҚҰБЫРЫ", dy: 80, a: q("шикі"), b: q("Бұл құбырлар") },
      { k: "chip", ll: [48, 22], text: "+7 млн баррель / күн", bg: K.green, fg: "#111", dy: 120, a: q("7 миллион"), b: q("Есепті") },
      { k: "route", pts: LANE_SAU, color: K.gold, a: q("қайтарады"), d: 3, b: q("Есепті") },
      { k: "dim", o: 0.8, a: q("Есепті"), b: E },
      { k: "eq", a: q("Есепті"), b: E, sub: "млн баррель күніне — әлі де өте жаман",
        parts: [[q("20 миллион баррельді"), "20", K.red], [q("алып"), "−"], [q("7 миллионды"), "7", K.green], [q("Тапшылық"), "="], [q("13"), "13", K.red]] },
    ],
  };
};

// 8. Defence 2: strategic reserves — US salt caverns, Japan; 32 countries release together; only 2.5 a day.
export const s08 = (): Spec => {
  const { q, S, E } = cues(8);
  const caps: [number, number][] = [[-77, 38.9], [139.7, 35.7], [2.35, 48.86], [13.4, 52.5], [-0.12, 51.5], [127, 37.5], [12.5, 41.9], [-3.7, 40.4], [151, -33.9], [-75.7, 45.4], [4.9, 52.4], [18, 59.3]];
  return {
    sec: 8,
    shots: [[S, 20, 35, 250], [q("АҚШ-тың"), -94, 31, 32], [q("Жапонияның"), 137, 36, 28], [q("Соғыстың"), 25, 35, 290]],
    dates: [[S, "2-ҚОРҒАНЫС: РЕЗЕРВТЕР"]],
    els: [
      { k: "reg", id: "usa", color: K.usa, a: S + 0.3 },
      { k: "reg", id: "japan", color: K.japan, a: S + 0.5 },
      { k: "icon", ll: [-94.5, 29.4], g: "barrel", color: K.gold, size: 78, label: "ТҰЗ ҮҢГІРЛЕРІ", a: q("тұз"), b: q("Жапонияның") + 0.5 },
      { k: "icon", ll: [139.5, 35.4], g: "tankfarm", color: K.gold, size: 78, label: "ЖАПОНИЯ ҚОРЫ", a: q("Жапонияның") + 0.6, b: q("Соғыстың") + 0.5 },
      ...caps.map((ll, i): El => ({ k: "pulse", ll, r: 12, color: K.blue, a: q("32") + 0.08 * i })),
      { k: "count", v0: 0, v1: 32, dec: 0, sub: "ел резервін бірге ашты — тарихтағы ең ірі шығарым", a: q("32"), b: q("Бірақ соғыс") - 0.1, y: -280, d: 1.0 },
      { k: "chip", ll: [25, 20], text: "БІРАҚ КҮНІНЕ НЕБӘРІ +2,5 млн", bg: K.blue, fg: "#fff", dy: 0, a: q("2,5"), b: E },
    ],
  };
};

// 9. All defences: deficit 10.5 — over a tenth of world energy; 32 reserves draining; US & Japan to zero in months… until one thing happened.
export const s09 = (): Spec => {
  const { q, S, E } = cues(9);
  return {
    sec: 9,
    shots: [[S, 40, 30, 260], [q("Американың"), 20, 35, 280]],
    dates: [[S, "ТАПШЫЛЫҚ 10,5"]],
    els: [
      { k: "balance", sup: [[80, K.gold, "80", S - 1], [7, K.green, "+7", S - 1], [2.5, K.blue, "+2,5", S + 0.4]], dem: [[S, 100]], a: S, b: q("Американың") },
      { k: "chip", ll: [40, 30], text: "ӘЛЕМ ЭНЕРГИЯСЫНЫҢ 1/10-НАН АСТАМЫ", bg: K.red, fg: "#fff", dy: -300, a: q("оннан"), b: q("Американың") },
      { k: "chart", a: q("Американың"), b: q("Сондықтан бәрі"), p: { pos: "c", title: "АҚШ пен Жапония резерві → нөлге", x: [0, 6], y: [0, 10], xt: [[0, "соғыс басы"], [6, "бірнеше айдан соң"]], yt: [[0, "0"]],
        pts: [[0, 9], [1, 8.2], [2, 6.9], [3, 5.3], [4, 3.6], [5, 1.8], [6, 0.2]], color: K.red, draw: 3.2 } },
      { k: "dim", o: 0.8, a: q("Сондықтан бәрі"), b: E },
      { k: "quotes", items: [[q("Сондықтан бәрі"), "«Әлем құрдымға кетеді»"]], a: q("Сондықтан бәрі"), b: q("бір жағдай") },
      { k: "big", text: "ТЕК БІР ЖАҒДАЙ ОРЫН АЛҒАНҒА ДЕЙІН…", a: q("бір жағдай"), b: E, color: K.gold },
    ],
  };
};

// 10. Weeks later — April, Kpler conference: what is happening in China? China's imports suddenly halved.
export const s10 = (): Spec => {
  const { q, S, E } = cues(10);
  return {
    sec: 10,
    shots: [[S, 110, 30, 70], [q("Қытайдың мұнай"), 112, 30, 50]],
    dates: [[q("Сәуір"), "СӘУІР"]],
    els: [
      { k: "reg", id: "china_all", color: K.china, a: S + 0.3 },
      { k: "route", pts: LANE_ASIA, color: K.gold, a: S, d: 2 },
      { k: "icon", ll: [112, 15], to: [121, 28.5], mv: [S, q("Сәуір")], g: "tanker", color: "#B23A3A", size: 56, a: S, b: q("Қытайдың мұнай") },
      { k: "quotes", items: [[q("Сәуір"), "«Қытайда не болып жатыр?»", "Kpler — іскерлік талдау компаниясының конференциясы"]], a: q("Сәуір"), b: q("Қытайдың мұнай") - 0.1 },
      { k: "count", v0: 0, v1: -50, dec: 0, unit: "%", sub: "Қытайдың мұнай импорты — кенеттен екі есе азайды", color: K.red, a: q("Қытайдың мұнай"), b: E, d: 1.2 },
    ],
  };
};

// 11. Since 1980 imports grew non-stop, overtook the US; halved overnight; 5.5 = more than India's, more than Europe's big five.
export const s11 = (): Spec => {
  const { q, S, E } = cues(11);
  const a = q("Себебі 1980");
  return {
    sec: 11,
    shots: [[S, 104, 34, 80]],
    dates: [],
    els: [
      { k: "chart", a, b: q("Бұл құлдырау") - 0.1, p: { pos: "c", title: "Қытайдың шикі мұнай импорты (млн баррель/күн)", x: [1980, 2026], y: [0, 12],
        xt: [[1980, "1980"], [1990, "1990"], [2000, "2000"], [2010, "2010"], [2020, "2020"], [2026, "соғыс"]], yt: [[0, "0"], [4, "4"], [8, "8"], [12, "12"]],
        pts: [[1980, 0], [1990, 0.1], [1993, 0.3], [1996, 0.5], [2000, 1.4], [2005, 2.5], [2010, 4.8], [2013, 5.6], [2015, 6.7], [2017, 8.4], [2019, 10.1], [2020, 10.8], [2022, 10.2], [2024, 11.1], [2025.6, 11.2], [2026, 5.6]],
        color: K.gold, draw: Math.max(3, q("бір түнде") + 0.4 - a - 0.3), mark: { x: 2017, label: "АҚШ-ты басып озды", at: q("басып") } } },
      { k: "bars", a: q("Бұл құлдырау"), b: E, title: "5,5 млн баррель/күн — бұл қаншалық көп?", max: 6, items: [
        { l: "ҚЫТАЙ қысқартты", v: 5.5, c: K.red, txt: "5,5 млн", at: q("Бұл құлдырау") + 0.3 },
        { l: "ҮНДІСТАН", v: 4.7, c: K.india, txt: "бүкіл импорты — аз", at: q("Үндістанның") },
        { l: "ЕУРОПАНЫҢ ІРІ 5", v: 4.9, c: K.europe, txt: "бесеуі бірге — аз", at: q("Еуропаның") }] },
    ],
  };
};

// 12. That is what saved the world: deficit 20 → 5 after pipelines, reserves and China. 5 % instead of 20 %. Thanks to Mr Xi.
export const s12 = (): Spec => {
  const { q, S, E } = cues(12);
  return {
    sec: 12,
    shots: [[S, 50, 30, 260]],
    dates: [[S, "ТАПШЫЛЫҚ 20 → 5"]],
    els: [
      { k: "reg", id: "china_all", color: K.china, a: S },
      { k: "balance", sup: [[80, K.gold, "80", S - 1], [7, K.green, "+7", S - 1], [2.5, K.blue, "+2,5", S - 1]], dem: [[S, 100], [q("5,5"), 94.5]], a: S, b: q("Мұнай тұтынуын") },
      { k: "chip", ll: [60, 30], text: "ҚЫТАЙ: −5,5 СҰРАНЫС", bg: K.china, fg: "#fff", dy: -300, a: q("5,5") + 0.2, b: q("Мұнай тұтынуын") },
      { k: "dim", o: 0.8, a: q("Мұнай тұтынуын"), b: E },
      { k: "eq", a: q("Мұнай тұтынуын"), b: q("Және бұл"), sub: "жаппай жарықсыз қалу емес — бірнеше ай қымбат бензин",
        parts: [[q("20 пайызға"), "20 %", K.red], [q("5 пайызға"), "→"], [q("5 пайызға") + 0.2, "5 %", K.green]] },
      { k: "big", text: "ӘЛЕМДІ ҚҰТҚАРДЫ", a: q("Сондықтан мұны"), b: q("Және бұл"), y: 300, color: K.gold },
      XI(q("Және бұл") - 0.2, E, "l"),
    ],
  };
};

// 13. China said nothing; cut imports on a scale no country ever has; we have to guess how. The four pieces.
export const s13 = (): Spec => {
  const { q, S, E } = cues(13);
  const items: [any, string][] = [["fuel", "ЖАНАРМАЙ ЭКСПОРТЫ"], ["coal", "КӨМІР"], ["train", "ҮНЕМДЕУ"], ["lock", "ҚҰПИЯ ҚАРУ"]];
  return {
    sec: 13,
    shots: [[S, 106, 34, 60], [q("Бүкіл"), 100, 34, 120]],
    dates: [],
    els: [
      { k: "reg", id: "china_all", color: K.china, a: S },
      { k: "icon", ll: L.beijing, g: "lock", color: K.gold, size: 76, label: "ҮНДЕМЕДІ", a: q("ештеңе"), b: q("Бүкіл") },
      { k: "chip", ll: [104, 30], text: "ЕШБІР ЕЛ БҰРЫН ЖАСАМАҒАН КӨЛЕМ", bg: K.red, fg: "#fff", dy: 110, a: q("бір де бір"), b: q("Қытай мұны қалай") },
      { k: "big", text: "БІР ТҮНДЕ «ТАСТАП КЕТТІ»", sub: "жүз жыл бойы тіршіліктің негізі болған мұнай", a: q("түнде") - 0.4, b: q("Қытай мұны қалай") - 0.1, y: -280 },
      { k: "dim", o: 0.75, a: q("Қытай мұны қалай"), b: E },
      { k: "hyp", items, lit: 0, title: "ҚЫТАЙ МҰНЫ ҚАЛАЙ ЖАСАДЫ?", a: q("Қытай мұны қалай") + 0.3, b: E, y: 360 },
    ],
  };
};
