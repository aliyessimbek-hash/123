// Oil/China episode — sections 14–26: how China did it (fuel ban, coal, saving, the hidden reserve) and where the oil came from.
import { cues, El, Spec } from "../engine5";
import { K, L, LANE_ASIA, PIC, SHADOW_IR, SHADOW_RU, TO_SHANDONG } from "./common";

const HYP4: [any, string][] = [["fuel", "ЖАНАРМАЙ ЭКСПОРТЫ"], ["coal", "КӨМІР"], ["train", "ҮНЕМДЕУ"], ["lock", "ҚҰПИЯ ҚАРУ"]];
// running tally of the 5.5 million barrels a day China cut
const tally = (parts: [number, string, string?][], a: number, b: number, sub?: string): El => ({ k: "eq", parts, a, b, sub, y: 0 });
const ASIA: [number, number][] = [[103.8, 1.35], [121, 14.6], [106.7, 10.8], [127, 37.5], [139.7, 35.7], [100.5, 13.7], [151, -33.9], [121.5, 25.0]];

// 14. Step 1: fuel-export ban. Article two weeks in; huge refining industry; exports across Asia; March: not one drop.
export const s14 = (): Spec => {
  const { q, S, E } = cues(14);
  const ref: [number, number] = [119.5, 32.5];
  return {
    sec: 14,
    shots: [[S, 110, 28, 60], [q("Қытайдың мұнай өңдеу"), 116, 30, 30], [q("Азияға"), 118, 18, 70]],
    dates: [[q("наурызда"), "НАУРЫЗ"]],
    els: [
      { k: "head", n: "1", text: "ЖАНАРМАЙ ЭКСПОРТЫНА ТЫЙЫМ", a: S, b: E },
      { k: "reg", id: "china_all", color: K.china, a: S },
      { k: "hyp", items: HYP4, lit: 1, on: S + 0.3, a: S, b: q("Соғыс басталғаннан"), y: 360 },
      { k: "quotes", items: [[q("Соғыс басталғаннан") + 0.2, "«Қытай жанармай экспортына толық тыйым салды»", "мақала · соғыстың екінші аптасы"]], a: q("Соғыс басталғаннан"), b: q("Қытайдың мұнай өңдеу") - 0.1 },
      { k: "icon", ll: ref, g: "factory", color: "#EEE", size: 86, label: "МҰНАЙ ӨҢДЕУ", a: q("Қытайдың мұнай өңдеу") + 0.3 },
      { k: "icon", ll: [114.5, 34], g: "plane", size: 58, label: "АВИАОТЫН", a: q("авиаотын") },
      { k: "icon", ll: [124.5, 34], g: "fuel", color: K.gold, size: 58, label: "БЕНЗИН", a: q("бензин") },
      { k: "reg", id: "asia_imp", color: K.blue, a: q("Азияға"), op: 0.6 },
      ...ASIA.map((ll, i): El => ({ k: "arrow", pts: [[118, 27], ll], color: K.gold, width: 10, a: q("Азияға") + 0.12 * i, d: 1.2 })),
      ...ASIA.map((ll, i): El => ({ k: "x", ll: [118 + (ll[0] - 118) * 0.55, 27 + (ll[1] - 27) * 0.55], size: 50, a: q("бір тамшы") + 0.1 * i })),
      { k: "chip", ll: [118, 27], text: "БІР ТАМШЫ ДА ЭКСПОРТ ЖОҚ", bg: K.red, fg: "#fff", dy: -160, a: q("бір тамшы"), b: E },
    ],
  };
};

// 15. Everyone thought: stockpiling. Wrong — China was preparing to stop half its imports; refineries run less. ≈ 0.5.
export const s15 = (): Spec => {
  const { q, S, E } = cues(15);
  return {
    sec: 15,
    shots: [[S, 112, 32, 50]],
    dates: [],
    els: [
      { k: "head", n: "1", text: "ЖАНАРМАЙ ЭКСПОРТЫНА ТЫЙЫМ", a: S, b: E },
      { k: "reg", id: "china_all", color: K.china, a: S },
      { k: "icon", ll: [119.5, 32.5], g: "factory", color: "#EEE", size: 86, label: "МҰНАЙ ӨҢДЕУ", a: S, b: E },
      { k: "chip", ll: [112, 36], text: "ҚОР ЖИНАУ?", g: "barrel", bg: "#F6F6F6", dy: -120, a: q("қор жинау"), b: q("Қытай мұнайының") },
      { k: "x", ll: [112, 36], size: 90, a: q("қате"), b: q("Қытай мұнайының") },
      { k: "chip", ll: [112, 30], text: "ИМПОРТТЫҢ ЖАРТЫСЫН ТОҚТАТУҒА ДАЙЫНДЫҚ", bg: K.gold, dy: 130, a: q("Қытай мұнайының"), b: q("Шамамен") },
      { k: "dim", o: 0.75, a: q("Шамамен"), b: E },
      tally([[q("Шамамен") + 0.3, "≈ 0,5", K.gold]], q("Шамамен"), E, "5,5 млн-ның ішінде · күніне"),
    ],
  };
};

// 16. Step 2: coal. 50+ big coal plants last year; record coal burning by April; plastics and fertiliser from coal. Another ≈ 0.5.
export const s16 = (): Spec => {
  const { q, S, E } = cues(16);
  const plants: [number, number][] = [[112.5, 37.9], [111.6, 40.8], [109.5, 38.3], [117.2, 39.1], [114.5, 36.6], [116.9, 34.2], [118.8, 32.1], [113.6, 34.7], [106.5, 29.5], [108.9, 34.3], [104, 30.7], [120.1, 30.3], [113.3, 23.1], [87.6, 43.8], [125.3, 43.9], [123.4, 41.8], [110.3, 25.3], [102.7, 25]];
  return {
    sec: 16,
    shots: [[S, 108, 34, 58], [q("Соғыстан"), 110, 34, 48], [q("Қытай сондай-ақ"), 112, 34, 40]],
    dates: [[q("Сәуірге"), "СӘУІР"]],
    els: [
      { k: "head", n: "2", text: "КӨМІР", a: S, b: E },
      { k: "reg", id: "china_all", color: K.china, a: S },
      { k: "icon", ll: [110, 31], g: "coal", size: 110, a: S + 0.3, b: q("Соғыстан") },
      { k: "chip", ll: [110, 31], text: "АУА САПАСЫ ҮШІН — ЖАМАН ЖАҢАЛЫҚ", bg: "#F6F6F6", dy: 110, a: q("климаттың"), b: q("Соғыстан") },
      ...plants.map((ll, i): El => ({ k: "icon", ll, g: "factory", color: "#555", size: 50, a: q("50-ден") + 0.08 * i, b: q("Қытай сондай-ақ") })),
      { k: "count", v0: 0, v1: 50, dec: 0, unit: "+", sub: "ірі көмір станциясы — тек өткен жылы іске қосылды", a: q("50-ден"), b: q("Соғыс басталғанда"), y: -320, d: 1.2 },
      { k: "chip", ll: [110, 34], text: "РЕКОРДТЫҚ КӨМІР ЖАҒУ", bg: K.red, fg: "#fff", dy: -260, a: q("рекордтық"), b: q("Қытай сондай-ақ") },
      { k: "diag", bg: false, a: q("Қытай сондай-ақ"), b: q("Нақты көлемін") - 0.1, nodes: [
        { id: "c", x: 600, y: 540, g: "coal", label: "КӨМІР", c: "#bbb", at: q("Қытай сондай-ақ") + 0.2, size: 170 },
        { id: "p", x: 1320, y: 380, g: "plastic", label: "ПЛАСТМАССА", c: K.blue, at: q("пластмассаны") + 0.3, size: 140 },
        { id: "f", x: 1320, y: 720, g: "box", label: "ТЫҢАЙТҚЫШ", c: K.green, at: q("тыңайтқышты") + 0.3, size: 140 }],
        links: [{ a: "c", b: "p", at: q("пластмассаны") + 0.5, curve: 60 }, { a: "c", b: "f", at: q("тыңайтқышты") + 0.5, curve: -60 }] },
      { k: "dim", o: 0.75, a: q("Нақты көлемін"), b: E },
      tally([[q("Нақты көлемін") - 0.2, "0,5", K.gold], [q("болжаммен"), "+"], [q("жарты миллион"), "0,5", K.gold]], q("Нақты көлемін"), E, "күніне, млн баррель"),
    ],
  };
};

// 17. Step 3: saving — WSJ: air passengers −6 %, rail +5 %; EVs ≈ ¼ of cars on the road by May (+33 % y/y); ≈ 0.5 more (> half of France's imports).
export const s17 = (): Spec => {
  const { q, S, E } = cues(17);
  return {
    sec: 17,
    shots: [[S, 110, 33, 50], [q("Жылдар"), 114, 33, 36]],
    dates: [[q("мамыр"), "МАМЫР"]],
    els: [
      { k: "head", n: "3", text: "ҮНЕМДЕУ: ПОЙЫЗ БЕН ЭЛЕКТРОМОБИЛЬ", a: S, b: E },
      { k: "reg", id: "china_all", color: K.china, a: S },
      { k: "bars", a: q("Wall"), b: q("Ал мамыр") - 0.1, title: "Wall Street Journal: ішкі сапарлар", max: 8, items: [
        { l: "ӘУЕ ЖОЛАУШЫЛАРЫ", v: 6, c: K.red, txt: "−6 %", g: "plane", at: q("әуе жолаушылары") },
        { l: "ТЕМІРЖОЛ", v: 5, c: K.green, txt: "+5 %", g: "train", at: q("теміржол") }] },
      { k: "count", v0: 0, v1: 25, dec: 0, unit: "%", sub: "жолдағы көліктердің ≈ төрттен бірі — электромобиль", a: q("Ал мамыр"), b: q("Жылдар") - 0.1, color: K.green, y: -60 },
      { k: "chip", ll: [110, 33], text: "БІР ЖЫЛДА +33 %", bg: K.green, fg: "#111", dy: 200, a: q("33"), b: q("Жылдар") - 0.1 },
      { k: "route", pts: [[116.4, 39.9], [117.2, 39.1], [118.8, 32.1], [121.47, 31.23]], color: "#fff", a: q("Жылдар"), d: 2.2, b: q("Бұл тағы") },
      { k: "route", pts: [[116.4, 39.9], [113.6, 34.7], [114.3, 30.6], [113.3, 23.1]], color: "#fff", a: q("Жылдар") + 0.5, d: 2.2, b: q("Бұл тағы") },
      { k: "icon", ll: [117, 37], to: [119.5, 32.5], mv: [q("Жылдар") + 1, q("Бұл тағы")], g: "train", color: "#EEE", size: 56, a: q("Жылдар") + 0.6, b: q("Бұл тағы") },
      { k: "icon", ll: [114, 33], to: [113.5, 25.5], mv: [q("Жылдар") + 1.3, q("Бұл тағы")], g: "train", color: "#EEE", size: 56, a: q("Жылдар") + 0.9, b: q("Бұл тағы") },
      { k: "icon", ll: [121.2, 31.0], g: "ev", color: K.green, size: 58, a: q("электромобильге"), b: q("Бұл тағы") },
      { k: "icon", ll: [116.6, 39.6], g: "ev", color: K.green, size: 58, a: q("электромобильге") + 0.3, b: q("Бұл тағы") },
      { k: "icon", ll: [113.6, 22.8], g: "ev", color: K.green, size: 58, a: q("электромобильге") + 0.6, b: q("Бұл тағы") },
      { k: "dim", o: 0.75, a: q("Бұл тағы"), b: E },
      tally([[q("Бұл тағы") - 0.3, "0,5", K.gold], [q("Бұл тағы") - 0.1, "+"], [q("Бұл тағы"), "0,5", K.gold], [q("жарты миллион"), "+"], [q("жарты миллион") + 0.2, "0,5", K.gold], [q("берді"), "="], [q("берді") + 0.2, "1,5", "#fff"]],
        q("Бұл тағы") - 0.3, E, "соңғы 0,5 — Францияның мұнай импортының жартысынан көп"),
    ],
  };
};

// 18. Still not 5.5. The secret weapon. Table of the largest reserves before the war — China is missing: a state secret.
export const s18 = (): Spec => {
  const { q, S, E } = cues(18);
  const base = (a: number): any[] => [
    { l: "АҚШ", v: 400, c: K.usa, at: a + 0.3, txt: "" }, { l: "ЖАПОНИЯ", v: 300, c: K.japan, at: a + 0.6, txt: "" },
    { l: "ОҢТҮСТІК КОРЕЯ", v: 100, c: K.korea, at: a + 0.9, txt: "" }, { l: "ҮНДІСТАН", v: 40, c: K.india, at: a + 1.2, txt: "" }];
  return {
    sec: 18,
    shots: [[S, 106, 34, 60]],
    dates: [],
    els: [
      { k: "dim", o: 0.8, a: S, b: E },
      tally([[S - 1, "1,5", K.gold], [S - 1, "+"], [S + 0.4, "?", K.red], [S + 0.6, "="], [S + 0.8, "5,5", "#fff"]], S, q("Себебі бір") - 0.1, "Қытайдың қысқартуы әлі түсіндірілмеді"),
      { k: "hyp", items: HYP4, lit: 4, on: q("Бұл Қытайдың") - 0.6, cur: 3, title: "НАҒЫЗ ҚҰПИЯ ҚАРУ", a: q("Себебі бір"), b: q("Міне,") - 0.1, y: 360 },
      { k: "bars", a: q("Міне,"), b: E, title: "Ең ірі мұнай резервтері (соғысқа дейін)", max: 450, hi: [[4, q("Қытай. Қытайдың")]],
        items: [...base(q("Міне,")), { l: "ҚЫТАЙ", v: 0, mystery: true, at: q("бір ел жоқ") }] },
      { k: "chip", ll: [106, 34], text: "МЕМЛЕКЕТТІК ҚҰПИЯ", g: "lock", bg: K.red, fg: "#fff", dy: 400, a: q("мемлекеттік"), b: E },
    ],
  };
};

// 19. But it can be estimated: floating roofs seen from space; analysts count tanks → 1.4 billion barrels, more than all others; Manhattan, 3.5 m deep.
export const s19 = (): Spec => {
  const { q, S, E } = cues(19);
  const a = q("Тек осы");
  return {
    sec: 19,
    shots: [[S, 106, 34, 60]],
    dates: [],
    els: [
      { k: "tanks", fill: [[S, 0.25], [q("көтеріліп"), 0.85], [q("ғарыштан"), 0.55], [q("Сарапшылар"), 0.8]], scan: q("Сарапшылар"), cap: "Қақпақтың көлеңкесі = ішіндегі мұнайдың деңгейі", a: S, b: a - 0.1 },
      { k: "bars", a, b: q("Бұл тұтас") - 0.1, title: "Ең ірі мұнай резервтері", max: 1400, hi: [[4, a + 1.5]], items: [
        { l: "АҚШ", v: 400, c: K.usa, at: a - 1, txt: "" }, { l: "ЖАПОНИЯ", v: 300, c: K.japan, at: a - 1, txt: "" }, { l: "ОҢТҮСТІК КОРЕЯ", v: 100, c: K.korea, at: a - 1, txt: "" },
        { l: "ҮНДІСТАН", v: 40, c: K.india, at: a - 1, txt: "" }, { l: "ҚЫТАЙ", v: 1400, c: K.china, at: a + 0.3, txt: "1,4 млрд баррель" }] },
      { k: "chip", ll: [106, 34], text: "БАСҚАЛАРЫН ҚОССАҢ ДА — КӨП", bg: K.gold, dy: 420, a: q("басқа барлық"), b: q("Бұл тұтас") - 0.1 },
      { k: "dim", o: 0.85, a: q("Бұл тұтас"), b: E },
      { k: "big", text: "МАНХЭТТЕН × 3,5 м", sub: "бүкіл Манхэттен ауданындағы 3,5 метр биіктікке дейін толтырылған «ыдыс»", a: q("Бұл тұтас"), b: E },
    ],
  };
};

// 20. And that is only what we can see: refineries, underground caverns; even at 4 million a day — more than a year.
export const s20 = (): Spec => {
  const { q, S, E } = cues(20);
  const farms: [number, number][] = [[121.6, 29.9], [118.5, 37.4], [120.3, 36.0], [113.3, 22.6], [117.7, 38.9], [121.5, 38.9], [108.3, 21.6], [111.5, 21.3], [87.6, 43.8], [103.8, 36.1], [118.0, 24.5]];
  return {
    sec: 20,
    shots: [[S, 108, 33, 52], [q("Демек"), 106, 34, 60]],
    dates: [],
    els: [
      { k: "reg", id: "china_all", color: K.china, a: S },
      ...farms.map((ll, i): El => ({ k: "icon", ll, g: "tankfarm", color: K.gold, size: 52, a: S + 0.3 + 0.1 * i, b: q("Демек") })),
      { k: "icon", ll: [104, 31], g: "lock", color: K.gold, size: 80, label: "ЖЕР АСТЫ ҮҢГІРЛЕРІ", a: q("жер асты"), b: q("Демек") },
      { k: "chip", ll: [106, 36], text: "1,4 млрд-тан ДА КӨП БОЛУЫ МҮМКІН", bg: K.gold, dy: -280, a: q("Яғни Қытайда"), b: q("Демек") },
      { k: "dim", o: 0.8, a: q("Демек"), b: E },
      { k: "eq", a: q("4 миллион") - 0.3, b: E, sub: "қор жетеді — үңгірлерді қосса, одан да ұзақ", parts: [[q("4 миллион"), "күніне 4 млн", K.red], [q("жұмсаса"), "→"], [q("бір жылдан"), "> 1 ЖЫЛ", K.green]] },
    ],
  };
};

// 21. How unbelievable: India ≈ 4 days, Europe 10–20 days, USA ≈ 60 days. Trump, month three: "enough".
export const s21 = (): Spec => {
  const { q, S, E } = cues(21);
  return {
    sec: 21,
    shots: [[S, 55, 30, 250], [q("Сондықтан АҚШ"), -95, 38, 80]],
    dates: [],
    els: [
      { k: "bars", a: S, b: q("Сондықтан АҚШ"), title: "Резерв неше күнге жетеді?", max: 400, items: [
        { l: "ҚЫТАЙ", v: 400, c: K.china, txt: "1 жылдан астам", at: S + 0.3 },
        { l: "ҮНДІСТАН", v: 4, c: K.india, txt: "≈ 4 күн", at: q("Үндістан") },
        { l: "ЕУРОПА", v: 15, c: K.europe, txt: "10–20 күн", at: q("Еуропаның") },
        { l: "АҚШ", v: 60, c: K.usa, txt: "≈ 60 күн", at: q("АҚШ-тың") }] },
      { k: "reg", id: "usa", color: K.usa, a: q("Сондықтан АҚШ") },
      { k: "chip", ll: [-98, 39], text: "ҚОРЫ ≈ 60 КҮН", g: "barrel", bg: K.gold, dy: -90, a: q("Сондықтан АҚШ") + 0.4, b: E },
      { k: "card", pic: PIC.trump, name: "Дональд Трамп", sub: "соғыстың 3-айы: «Болды, жеттім»", side: "r", a: q("Трамп"), b: E },
    ],
  };
};

// 22. Where did the oil come from? Iran and Russia. 1996: Clinton's Iran sanctions. 2022: Russia invades Ukraine; EU (von der Leyen) bans Russian oil; US and others join.
export const s22 = (): Spec => {
  const { q, S, E } = cues(22);
  return {
    sec: 22,
    shots: [[S, 80, 42, 120], [q("1996"), 54, 32, 44], [q("2022"), 30, 50, 60], [q("оған АҚШ"), 10, 42, 230]],
    dates: [[q("1996"), "1996"], [q("2022"), "2022"]],
    els: [
      { k: "reg", id: "china_all", color: K.china, a: S },
      { k: "big", text: "МҰНАЙ ҚАЙДАН КЕЛДІ?", a: q("Мұнайдың бәрі") - 0.3, b: q("Бірінші жауап"), y: -300 },
      { k: "reg", id: "iran", color: K.iran, a: q("Бірінші жауап"), flash: q("Бірінші жауап") + 0.2 },
      { k: "arrow", pts: [[54, 32], [70, 30], [90, 30], [104, 33]], color: K.iran, width: 14, a: q("Бірінші жауап") + 0.3, d: 1.4, b: q("1996") },
      { k: "reg", id: "russia", color: K.russia, a: q("екінші жауап"), flash: q("екінші жауап") + 0.2 },
      { k: "arrow", pts: [[90, 58], [105, 52], [116, 44]], color: K.russia, width: 14, a: q("екінші жауап") + 0.3, d: 1.4, b: q("1996") },
      { k: "card", pic: PIC.clinton, name: "Билл Клинтон", sub: "1996: Иран мұнайына санкция туралы заң", side: "r", a: q("Билл"), b: q("2022") },
      { k: "icon", ll: [54, 32.5], g: "lock", color: K.red, size: 80, label: "САНКЦИЯ", a: q("санкциялар"), bob: true },
      { k: "reg", id: "ukraine", color: K.ukraine, a: q("Украинаға") - 0.2 },
      { k: "arrow", pts: [[38.5, 51.5], [35, 50.6], [31.5, 50.3]], color: K.russia, width: 16, a: q("басып кіргенде") - 0.3, d: 1.2 },
      { k: "reg", id: "europe", color: K.europe, a: q("Еуропа Одағы"), op: 0.75 },
      { k: "card", pic: PIC.vdl, name: "Урсула фон дер Ляйен", sub: "Еуропалық комиссия басшысы: Ресей мұнайына тыйым", side: "l", a: q("Урсула"), b: E },
      { k: "arrow", pts: [[45, 56], [30, 54], [16, 52]], color: K.russia, width: 12, a: q("Ресей мұнайын") - 0.6, d: 1.0 },
      { k: "x", ll: [26, 53.6], size: 80, a: q("тыйым") },
      { k: "reg", id: "usa", color: K.usa, a: q("оған АҚШ"), flash: q("оған АҚШ") + 0.2 },
      { k: "reg", id: "japan", color: K.japan, a: q("басқа ірі") },
      { k: "icon", ll: [62, 58], g: "lock", color: K.red, size: 80, label: "САНКЦИЯ", a: q("қосылды") - 0.4, bob: true },
    ],
  };
};

// 23. Russia and Iran cut off from the market; China found a way. Atlantic Council: shadow fleet, relabelled "Malaysian", "teapots", Kunlun Bank.
export const s23 = (): Spec => {
  const { q, S, E } = cues(23);
  return {
    sec: 23,
    shots: [[S, 60, 40, 170], [q("Atlantic"), 72, 22, 150], [q("Мұнайды="), 104.5, 2.5, 16], [q("шайнектер"), 118.5, 36.5, 16], [q("ақшаны"), 96, 38, 70]],
    dates: [[q("көлеңкелі"), "«КӨЛЕҢКЕЛІ ФЛОТ»"]],
    els: [
      { k: "reg", id: "russia", color: K.russia, a: S },
      { k: "reg", id: "iran", color: K.iran, a: S },
      { k: "icon", ll: [62, 58], g: "lock", color: K.red, size: 70, a: S, b: q("Бірақ біртіндеп") },
      { k: "icon", ll: [54, 32.5], g: "lock", color: K.red, size: 70, a: S, b: q("Бірақ біртіндеп") },
      { k: "chip", ll: [55, 44], text: "БАРАТЫН ЖЕРІ ЖОҚ МҰНАЙ", bg: "#F6F6F6", dy: 0, a: q("баратын"), b: q("Бірақ біртіндеп") },
      { k: "reg", id: "china_all", color: K.china, a: q("Бірақ біртіндеп"), flash: q("Қытай сол") },
      { k: "route", pts: SHADOW_RU, color: "#9AA3AF", a: q("көлеңкелі"), d: 4.5 },
      { k: "route", pts: SHADOW_IR, color: "#9AA3AF", a: q("көлеңкелі") + 0.6, d: 3.5 },
      { k: "icon", ll: [10, 37.5], g: "tanker", color: "#3A3F47", size: 56, a: q("танкерлері"), b: q("Мұнайды=") },
      { k: "icon", ll: [62, 17], g: "tanker", color: "#3A3F47", size: 56, a: q("танкерлері") + 0.3, b: q("Мұнайды=") },
      { k: "icon", ll: [85, 6.5], g: "tanker", color: "#3A3F47", size: 56, a: q("танкерлері") + 0.6, b: q("Мұнайды=") },
      { k: "chip", ll: [70, 12], text: "ТЕҢІЗ ЗАҢДАРЫНАН ТЫС · ӨЗІН ЖАСЫРАДЫ", bg: "#3A3F47", fg: "#fff", dy: 90, a: q("заңдарынан"), b: q("Мұнайды=") },
      { k: "reg", id: "malaysia", color: K.malaysia, a: q("Мұнайды="), op: 0.8 },
      { k: "icon", ll: L.johor, g: "tanker", color: "#3A3F47", size: 64, a: q("Мұнайды=") + 0.3, b: q("шайнектер") },
      { k: "chip", ll: L.johor, text: "«МАЛАЙЗИЯ МҰНАЙЫ»", bg: K.gold, dy: -90, a: q("«малайзиялық»"), b: q("шайнектер") },
      { k: "route", pts: TO_SHANDONG, color: K.gold, a: q("қайта таңбалайды"), d: 2.5 },
      { k: "icon", ll: L.dongying, g: "factory", color: "#EEE", size: 72, label: "«ШАЙНЕКТЕР»", a: q("шайнектер") + 0.3 },
      { k: "chip", ll: L.dongying, text: "ШАҒЫН ТӘУЕЛСІЗ МҰНАЙ ӨҢДЕУ ЗАУЫТТАРЫ", bg: "#F6F6F6", dy: 110, a: q("шағын тәуелсіз"), b: q("ақшаны") },
      { k: "icon", ll: [84.9, 45.6], g: "bank", color: K.gold, size: 74, label: "KUNLUN BANK", a: q("Kunlun") },
      { k: "chip", ll: [84.9, 45.6], text: "КӨЛЕҢКЕЛІ ҚАРЖЫ ИНСТИТУТТАРЫ", bg: "#3A3F47", fg: "#fff", dy: 110, a: q("көлеңкелі қаржы"), b: E },
    ],
  };
};

// 24. How does China get away with it? The second secret weapon: the yuan. Oil is sold in dollars — why: one stable currency, one price.
export const s24 = (): Spec => {
  const { q, S, E } = cues(24);
  return {
    sec: 24,
    shots: [[S, 80, 30, 180]],
    dates: [],
    els: [
      { k: "reg", id: "china_all", color: K.china, a: S },
      { k: "big", text: "ҚАЛАЙ ҚҰТЫЛЫП КЕТЕДІ?", a: q("Қытай қалай") - 0.4, b: q("Олардың басқа"), y: -250 },
      { k: "dim", o: 0.8, a: q("Олардың басқа"), b: q("Мұның неге") },
      { k: "diag", bg: false, a: q("Олардың басқа"), b: q("Мұның неге") - 0.1, nodes: [{ id: "y", x: 960, y: 500, g: "yuan", label: "ЮАНЬ — ЕКІНШІ ҚҰПИЯ ҚАРУ", c: K.red, at: q("юань") - 0.2, size: 240 }], links: [] },
      { k: "diag", title: "МҰНАЙ — ДОЛЛАРМЕН САТЫЛАДЫ", a: q("Мұның неге"), b: q("Себебі әр") - 0.1, nodes: [
        { id: "s", x: 520, y: 540, g: "oil", label: "САТУШЫ", c: K.gold, at: q("Мұның неге") + 0.3 },
        { id: "b", x: 1400, y: 540, g: "factory", label: "САТЫП АЛУШЫ", c: K.blue, at: q("Мұның неге") + 0.5 }],
        links: [{ a: "b", b: "s", at: q("долларымен"), tok: "dollar", c: K.green, curve: 140, label: "ДОЛЛАР" }, { a: "s", b: "b", at: q("Барлық сату"), tok: "barrel", c: K.gold, curve: -140 }] },
      { k: "diag", title: "НЕГЕ ДОЛЛАР?", a: q("Себебі әр"), b: E, nodes: [
        { id: "a", x: 420, y: 420, g: "money", label: "100 ВАЛЮТА = ХАОС", c: K.red, at: q("Себебі әр") + 0.2, x2: q("Ал долларды") },
        { id: "d", x: 1500, y: 420, g: "dollar", label: "БӘРІ ҚАБЫЛДАЙДЫ", c: K.green, at: q("Ал долларды") },
        { id: "st", x: 1260, y: 760, g: "lock", label: "ТҰРАҚТЫ", c: K.green, at: q("тұрақты") },
        { id: "p", x: 1740, y: 760, g: "barrel", label: "БІР БАҒА", c: K.green, at: q("бір бағаны") }], links: [] },
    ],
  };
};

// 25. It gives the US power: dollar trades pass US banks → Washington can block anyone. China, Russia, Iran settle in yuan → invisible to the US.
export const s25 = (): Spec => {
  const { q, S, E } = cues(25);
  const b2 = q("Ал Қытай");
  return {
    sec: 25,
    shots: [[S, 60, 35, 200]],
    dates: [],
    els: [
      { k: "diag", title: "ДОЛЛАР = АҚШ-ТЫҢ БИЛІГІ", a: S, b: b2 - 0.1, nodes: [
        { id: "s", x: 380, y: 640, g: "oil", label: "САТУШЫ", c: K.gold, at: S + 0.2 },
        { id: "us", x: 960, y: 360, g: "bank", label: "АҚШ БАНКТЕРІ", c: K.usa, at: q("банктер") - 0.4, size: 180 },
        { id: "b", x: 1540, y: 640, g: "factory", label: "САТЫП АЛУШЫ", c: K.blue, at: S + 0.4 }],
        links: [{ a: "b", b: "us", at: q("долларлық"), tok: "dollar", c: K.green, block: q("бұғаттауды") }, { a: "us", b: "s", at: q("долларлық") + 0.4, tok: "dollar", c: K.green, block: q("бұғаттауды") }] },
      { k: "big", text: "$ = БИЛІК", sub: "«кішкентай жасыл қағаздардың» күші", color: K.green, a: q("Адамдар"), b: b2 - 0.1, y: 380 },
      { k: "diag", title: "ЮАНЬМЕН — АҚШ-ҚА КӨРІНБЕЙДІ", a: b2, b: E, nodes: [
        { id: "ir", x: 360, y: 420, g: "oil", label: "ИРАН", c: K.iran, at: q("Иран бұл") - 0.6 },
        { id: "ru", x: 360, y: 780, g: "oil", label: "РЕСЕЙ", c: K.russia, at: q("Ресей және") },
        { id: "cn", x: 1500, y: 600, g: "factory", label: "ҚЫТАЙ", c: K.china, at: b2 + 0.2, size: 190 },
        { id: "us", x: 960, y: 200, g: "bank", label: "АҚШ БАНКТЕРІ", c: K.usa, at: b2 + 0.3, dim: q("айналып"), x2: q("көрінбейтін") }],
        links: [{ a: "cn", b: "ir", at: q("юанімен"), tok: "yuan", c: K.red, curve: 80 }, { a: "cn", b: "ru", at: q("юанімен") + 0.4, tok: "yuan", c: K.red, curve: -80 },
          { a: "ir", b: "cn", at: q("айналып"), tok: "barrel", c: K.gold, curve: -60 }, { a: "ru", b: "cn", at: q("айналып") + 0.3, tok: "barrel", c: K.gold, curve: 60 }] },
    ],
  };
};

// 26. Why not others? Their currencies are useless to Iran/Russia; the yuan buys from the biggest exporter; yen and euro back sanctions → only China. Sole buyer → discount; > 1 bn barrels.
export const s26 = (): Spec => {
  const { q, S, E } = cues(26);
  return {
    sec: 26,
    shots: [[S, 65, 38, 230], [q("Ал Иран мен"), 80, 38, 120]],
    dates: [],
    els: [
      { k: "reg", id: "china_all", color: K.china, a: S },
      { k: "reg", id: "iran", color: K.iran, a: S },
      { k: "reg", id: "russia", color: K.russia, a: S },
      { k: "chip", ll: [105, 35], text: "¥ → ӘЛЕМДЕГІ ЕҢ ІРІ ЭКСПОРТТАУШЫНЫҢ ТАУАРЫ", bg: K.red, fg: "#fff", dy: 140, a: q("Ал юаньге"), b: q("Ал Иран мен") },
      { k: "reg", id: "japan", color: K.japan, a: q("иен"), flash: q("иен") + 0.2 },
      { k: "reg", id: "europe", color: K.europe, a: q("еуро"), flash: q("еуро") + 0.2 },
      { k: "chip", ll: [138, 37], text: "¥ ИЕН — САНКЦИЯ ЖАҒЫНДА", bg: "#F6F6F6", dy: -90, a: q("иен"), b: q("Ал Иран мен") },
      { k: "chip", ll: [10, 50], text: "€ ЕУРО — САНКЦИЯ ЖАҒЫНДА", bg: "#F6F6F6", dy: -90, a: q("еуро"), b: q("Ал Иран мен") },
      { k: "big", text: "ТЕК ҚЫТАЙ ҒАНА", a: q("Яғни мұны"), b: q("Ал Иран мен"), y: 330, color: K.gold },
      { k: "arrow", pts: [[54, 32], [70, 30], [90, 30], [106, 33]], color: K.iran, width: 14, a: q("Ал Иран мен") + 0.3, d: 1.4 },
      { k: "arrow", pts: [[90, 58], [105, 52], [116, 42]], color: K.russia, width: 14, a: q("Ал Иран мен") + 0.6, d: 1.4 },
      { k: "chip", ll: [100, 38], text: "ЖАЛҒЫЗ САТЫП АЛУШЫ = ҮЛКЕН ЖЕҢІЛДІК", bg: K.gold, dy: -230, a: q("жалғыз"), b: E },
      { k: "count", v0: 0, v1: 1, dec: 0, unit: "млрд+", sub: "баррель — үнсіз жиналған мұнай", a: q("миллиард"), b: E, y: 250, color: K.gold },
    ],
  };
};
