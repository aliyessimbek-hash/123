// KazMap №6 — sections 10–19: China 1937 → Anschluss & Munich → end of Czechoslovakia, Khalkhin Gol → the Pact → Poland → France →
// Battle of Britain → Africa & Balkans → the Atlantic → Barbarossa.
import { cues, El, Spec } from "../engine6";
import { F41, full, K, L, PIC, STEPS, STT } from "./common";

const R = (id: string, color: string, a: number, b?: number, o: Partial<Extract<El, { k: "reg" }>> = {}): El => ({ k: "reg", id, color, a, b, ...o });
const eu38 = (a: number, b?: number): El[] => [
  R("fr30", K.fr, a, b), R("uk", K.uk, a, b), R("ussr38", K.su, a, b), R("it38", K.it, a, b), R("pl30", K.pl, a, b),
  R("es", K.es, a, b, { op: 0.75 }), R("hu38", "#B9A33A", a, b, { op: 0.7 }), R("ro38", "#D6B85A", a, b, { op: 0.7 }),
];
const eu41 = (a: number, b?: number): El[] => [
  R("ussr41", K.su, a, b), R("de41", K.de, a, b), R("occ41", K.occ, a, b), R("frocc", K.occ, a, b), R("vichy", K.vi, a, b, { op: 0.8 }),
  R("ax41", K.ax, a, b), R("uk", K.uk, a, b), R("kz", K.kz, a, b),
];

// 10. China — July 1937 full war; Shanghai, Nanjing; the massacre; China holds on, retreats inland; Asia's WW2 starts here.
export const s10 = (): Spec => {
  const { q, S, E } = cues(10);
  return {
    sec: 10,
    shots: [[S, 117, 34, 34], [q("Нанкинде"), 118.8, 32, 14], [q("Бірақ Қытай"), 110, 33, 40], [q("Көп тарихшылар"), 112, 35, 56]],
    dates: [[S, "ШІЛДЕ 1937"], [q("Нанкинді"), "ЖЕЛТОҚСАН 1937"], [q("Үкімет"), "1938"]],
    els: [
      R("jp38", K.jp, S + 0.2), R("cn38", K.cn, S + 0.2), R("mong", "#A6A27A", S + 0.2, undefined, { op: 0.7 }), R("ussr38", K.su, S + 0.2),
      { k: "arrow", pts: [[118, 41], [116.5, 39.9], [115, 36.5], [114.3, 34.5]], color: K.jp, width: 13, a: q("толық соғыс") - 0.3, d: 1.6 },
      { k: "arrow", pts: [[123.5, 31.0], [121.5, 31.2], [119.5, 31.8], [118.8, 32.06]], color: K.jp, width: 13, a: q("Шанхайды") - 0.2, d: 1.8 },
      full("shanghai", q("Шанхайды") + 0.2, q("Нанкинде") - 0.2, "Шанхай шайқасы", "1937"),
      R("occ_cn38", K.jpo, q("Нанкинді"), undefined, { grow: [121.5, 31.2], gd: 3.0 }),
      { k: "pulse", ll: L.nanjing, color: K.red, a: q("Нанкинде"), b: q("Бірақ Қытай") + 0.5 },
      { k: "icon", ll: [118.8, 32.9], g: "candle", size: 50, a: q("қырғын"), b: q("Бірақ Қытай") + 0.5 },
      { k: "plate", ll: L.nanjing, text: "НАНКИН", side: "r", a: q("Нанкинде") + 0.2, b: q("Бірақ Қытай") + 0.5 },
      { k: "card", pic: PIC.chiang, name: "Чан Кайши", years: "Қытай басшысы", side: "l", a: q("Бірақ Қытай") - 0.2, b: q("Көп тарихшылар") },
      { k: "arrow", pts: [[114.3, 30.6], [110, 30.5], [106.6, 29.6]], color: K.cn, width: 12, a: q("шегініп"), d: 1.6, b: E },
      { k: "plate", ll: [106.55, 29.56], text: "ЧУНЦИН", side: "l", a: q("шегініп") + 1.0, b: E },
      { k: "big", text: "1937", sub: "Азиядағы соғыстың басы", a: q("Көп тарихшылар") + 0.3, y: -300 },
    ],
  };
};

// 11. Anschluss & Munich — March 1938 Austria; Sudetenland; Munich conference without Czechoslovakia; Chamberlain «peace»; step 4.
export const s11 = (): Spec => {
  const { q, S, E } = cues(11);
  return {
    sec: 11,
    shots: [[S, 13.5, 49, 18], [q("Енді Гитлер"), 15, 50, 14], [q("Қыркүйекте"), 11.58, 48.3, 16], [q("Британия премьер-министрі"), 6, 50, 26]],
    dates: [[S, "НАУРЫЗ 1938"], [q("Қыркүйекте"), "29 ҚЫРКҮЙЕК 1938"]],
    els: [
      ...eu38(S + 0.2), R("de30", K.de, S + 0.2), R("at30", K.at, S + 0.2, q("құрамына") + 0.6), R("cz30", K.cz, S + 0.2, q("Келісім бойынша") + 0.8),
      { k: "arrow", pts: [[12.3, 48.4], [14.3, 48.3], [16.2, 48.2]], color: K.de, width: 13, a: q("Австрияға") - 0.3, d: 1.2, b: q("Енді Гитлер") },
      R("at30", K.de, q("құрамына"), undefined, { grow: [13.0, 48.0], gd: 1.6 }),
      { k: "chip", ll: [14.5, 47.4], text: "АНШЛЮС", bg: K.de, fg: "#fff", dy: 60, a: q("құрамына") + 0.2, b: q("Енді Гитлер") + 1 },
      { k: "chip", ll: [14.5, 47.4], text: "БІР ОҚ АТЫЛМАДЫ", bg: K.white, dy: 120, a: q("Бір оқ"), b: q("Енді Гитлер") + 1 },
      R("cz30", K.cz, q("Енді Гитлер") - 0.2, q("Келісім бойынша") + 0.8),
      R("sudet", K.gold, q("Судет") - 0.3, q("Келісім бойынша"), { hatch: true }),
      { k: "chip", ll: [15.5, 50.6], text: "СУДЕТ: 3 000 000 НЕМІС", bg: K.white, dy: -120, a: q("үш миллионға"), b: q("Қыркүйекте") },
      { k: "pulse", ll: L.munich, color: K.gold, a: q("Мюнхенде"), b: q("Британия премьер-министрі") },
      { k: "card", pic: PIC.chamberlain, name: "Невилл Чемберлен", years: "Британия премьер-министрі", side: "l", a: q("кездесті"), b: q("Чехословакияның өзі") + 1.5 },
      { k: "chip", ll: [15.5, 49.7], text: "ЧЕХОСЛОВАКИЯ ШАҚЫРЫЛМАДЫ", bg: K.red, fg: "#fff", dy: 90, a: q("Чехословакияның өзі") + 0.4, b: q("Британия премьер-министрі") },
      R("sudet", K.de, q("Келісім бойынша") + 0.3, undefined, { flash: q("берілді") }),
      full("peace", q("Чемберлен") - 0.2, q("Міне") - 0.2, "«Біз бейбітшілікті сақтап қалдық»", "30.09.1938", { fit: "contain" }),
      { k: "reasons", items: STEPS, lit: 4, on: q("төртінші баспалдақ"), title: STT, a: q("Міне") },
      { k: "plate", ll: L.london, text: "ЛОНДОН", side: "l", a: q("Лондонға"), b: E },
    ],
  };
};

// 12. End of Czechoslovakia — March 1939; Slovakia; guarantee to Poland; Khalkhin Gol; Japan turns south.
export const s12 = (): Spec => {
  const { q, S, E } = cues(12);
  return {
    sec: 12,
    shots: [[S, 16, 50, 16], [q("Британия мен"), 15, 51, 26], [q("Сол кезде"), 105, 45, 60], [q("Моңғолиядағы"), 117, 47.5, 24], [q("Бұл жеңіліс"), 120, 30, 80]],
    dates: [[S, "15 НАУРЫЗ 1939"], [q("Британия мен"), "31 НАУРЫЗ 1939"], [q("Моңғолиядағы"), "ТАМЫЗ 1939"]],
    els: [
      ...eu38(S + 0.2), R("de38", K.de, S + 0.2), R("boh39", K.cz, S + 0.2, q("басып алды") + 0.5), R("slov39", K.cz, S + 0.2, q("Словакия") + 0.4),
      { k: "arrow", pts: [[12.5, 50.3], [13.8, 50.1], [14.42, 50.08]], color: K.de, width: 12, a: q("Германия Чехословакияның") - 0.3, d: 1.0, b: q("Британия мен") },
      R("boh39", K.de, q("басып алды"), undefined, { grow: L.prague, gd: 1.4 }),
      { k: "plate", ll: L.prague, text: "ПРАГА", side: "l", a: q("басып алды"), b: q("Британия мен") },
      R("slov39", K.ax, q("Словакия"), undefined, { flash: q("Словакия") + 0.2 }),
      { k: "chip", ll: [19.5, 48.7], text: "СЛОВАКИЯ", bg: K.white, dy: 60, a: q("Словакия") + 0.2, b: q("Британия мен") },
      { k: "chip", ll: [11, 52], text: "БҰЛ — НЕМІСТЕРДІ БІРІКТІРУ ЕМЕС", bg: K.red, fg: "#fff", dy: -130, a: q("Енді бұл"), b: q("Британия мен") + 0.3 },
      R("pl30", K.pl, q("Польшаның") - 0.3, undefined, { flash: q("кепілдік") }),
      { k: "icon", ll: [19.5, 52.2], g: "shield", size: 72, label: "КЕПІЛДІК", a: q("кепілдік"), b: q("Сол кезде") + 0.5 },
      { k: "route", pts: [L.london, [8, 53.5], [18, 52.5]], color: K.uk, a: q("кепілдік") - 0.3, d: 1.2, b: q("Сол кезде") },
      { k: "route", pts: [L.paris, [10, 51], [18.5, 52]], color: K.fr, a: q("кепілдік") - 0.1, d: 1.2, b: q("Сол кезде") },
      R("jp38", K.jp, q("Сол кезде") - 0.3), R("cn38", K.cn, q("Сол кезде") - 0.3), R("occ_cn38", K.jpo, q("Сол кезде") - 0.3), R("mong", "#C96A6A", q("Сол кезде") - 0.3),
      { k: "pulse", ll: L.khalkhin, color: K.red, a: q("Халхин-Гол"), b: q("Бұл жеңіліс") + 0.5 },
      { k: "plate", ll: L.khalkhin, text: "ХАЛХИН-ГОЛ", side: "l", a: q("Халхин-Гол") + 0.2, b: q("Бұл жеңіліс") + 0.5 },
      { k: "arrow", pts: [[113.5, 48.2], [116.5, 47.8], [118.6, 47.6]], color: K.su, width: 13, a: q("кеңес және"), d: 1.4, b: q("Бұл жеңіліс") + 0.5 },
      { k: "card", pic: PIC.zhukov, name: "Георгий Жуков", years: "Халхин-Гол, 1939", side: "l", a: q("талқандады") - 0.5, b: q("Бұл жеңіліс") + 1.2 },
      { k: "x", ll: [121, 49.5], size: 80, a: q("солтүстікке"), b: E },
      { k: "arrow", pts: [[121, 33], [117, 26], [110, 17], [106, 10]], color: K.jp, width: 14, a: q("оңтүстікке"), d: 1.8, b: E },
    ],
  };
};

// 13. The Pact — 23 Aug 1939; enemies sign; secret protocol splits Eastern Europe; no two fronts; step 5; a week later war.
export const s13 = (): Spec => {
  const { q, S, E } = cues(13);
  return {
    sec: 13,
    shots: [[S, 30, 54, 40], [q("Келісімнің"), 24, 54, 26], [q("Гитлер енді"), 22, 52, 40]],
    dates: [[S, "23 ТАМЫЗ 1939"], [q("Бір аптадан"), "1 ҚЫРКҮЙЕК 1939"]],
    els: [
      R("de39", K.de, S + 0.2), R("ussr38", K.su, S + 0.2), R("pl30", K.pl, S + 0.2, q("Польшаның батысы") + 0.4), R("baltic", "#7DBF9A", S + 0.2, q("Балтық") + 0.4),
      R("fi38", "#9FC3E6", S + 0.2), R("ro38", "#D6B85A", S + 0.2, undefined, { op: 0.75 }), R("fr30", K.fr, S + 0.2), R("uk", K.uk, S + 0.2), R("it38", K.it, S + 0.2),
      full("pact", q("қол қойды") - 0.5, q("Келісімнің") + 0.3, "Молотов–Риббентроп пактісі, Мәскеу", "1939", { fit: "contain" }),
      { k: "card", pic: PIC.stalin, name: "Иосиф Сталин", years: "КСРО басшысы", side: "r", a: q("шабуыл жасамау"), b: q("Келісімнің") + 0.3 },
      { k: "chip", ll: [26, 55], text: "ҚҰПИЯ ХАТТАМА", g: "scroll", bg: "#222", fg: "#fff", dy: -150, a: q("құпия"), b: q("Гитлер енді") },
      { k: "front", pts: [[22.4, 54.5], [21.9, 53.6], [21.95, 53.1], [22.8, 52.75], [23.6, 52.15], [23.6, 51.6], [24.0, 50.9], [24.15, 50.6], [23.5, 50.45], [22.75, 49.85], [22.4, 49.5], [22.6, 49.0]],
        color: "#fff", a: q("екіге"), d: 1.6 },
      R("pl_w", K.de, q("Польшаның батысы"), undefined, { hatch: true }),
      R("pl_e", K.su, q("шығысы"), undefined, { hatch: true }),
      R("baltic", K.su, q("Балтық"), undefined, { hatch: true }), R("bess", K.su, q("Бессарабия"), undefined, { hatch: true }),
      { k: "chip", ll: [15, 52], text: "ГЕРМАНИЯҒА", bg: K.de, fg: "#fff", dy: 60, a: q("Германияның,") , b: q("Гитлер енді") },
      { k: "chip", ll: [30, 56], text: "КСРО-ҒА", bg: K.su, fg: "#fff", dy: -60, a: q("ықпалына"), b: q("Гитлер енді") },
      { k: "chip", ll: [10.4, 51.2], text: "ЕКІ МАЙДАН ЖОҚ", bg: K.white, g: "question", dy: -90, a: q("екі майданда"), b: q("Міне") },
      { k: "reasons", items: STEPS, lit: 5, on: q("бесінші"), title: STT, a: q("Міне") },
      { k: "pulse", ll: [18.6, 54.4], color: K.red, a: q("Бір аптадан"), b: E },
    ],
  };
};

// 14. Poland — 1 Sept; Blitzkrieg; 3 Sept Britain & France declare war; 17 Sept Red Army; Poland divided; winter: Finland; Berlin watches.
export const s14 = (): Spec => {
  const { q, S, E } = cues(14);
  return {
    sec: 14,
    shots: [[S, 19, 52, 20], [q("Үшінші"), 8, 51, 34], [q("Ал он"), 22, 52, 22], [q("Қыста"), 29, 62, 22], [q("Бұны"), 20, 56, 40]],
    dates: [[S, "1 ҚЫРКҮЙЕК 1939"], [q("Үшінші"), "3 ҚЫРКҮЙЕК"], [q("Ал он"), "17 ҚЫРКҮЙЕК"], [q("Бір айдан"), "ҚАЗАН 1939"], [q("Қыста"), "ҚЫС 1939–40"]],
    els: [
      R("de39", K.de, S + 0.2), R("ussr38", K.su, S + 0.2), R("pl30", K.pl, S + 0.2, q("Бір айдан") + 0.6), R("slov39", K.ax, S + 0.2),
      R("baltic", "#7DBF9A", S + 0.2), R("fi38", "#9FC3E6", S + 0.2), R("fr30", K.fr, S + 0.2), R("uk", K.uk, S + 0.2),
      { k: "arrow", pts: [[16.5, 53.5], [18.5, 52.8], [20.5, 52.3]], color: K.de, width: 14, a: q("басып кірді") - 0.4, d: 1.4, b: q("Бір айдан") + 0.5 },
      { k: "arrow", pts: [[20.5, 54.2], [21.0, 53.0], [21.2, 52.4]], color: K.de, width: 13, a: q("басып кірді") - 0.2, d: 1.4, b: q("Бір айдан") + 0.5 },
      { k: "arrow", pts: [[18.5, 50.2], [20.0, 51.2], [20.8, 52.0]], color: K.de, width: 13, a: q("басып кірді"), d: 1.4, b: q("Бір айдан") + 0.5 },
      { k: "icon", ll: [17.8, 51.6], g: "tank", size: 52, a: q("Танктер"), b: q("Үшінші") },
      { k: "icon", ll: [19.8, 53.4], g: "plane", size: 52, bob: true, a: q("ұшақтар"), b: q("Үшінші") },
      { k: "chip", ll: [19.5, 52.0], text: "«НАЙЗАҒАЙ СОҒЫСЫ»", bg: K.white, dy: -140, a: q("найзағай"), b: q("Үшінші") + 0.4 },
      R("uk", K.uk, q("Үшінші"), undefined, { flash: q("Британия") }), R("fr30", K.fr, q("Үшінші"), undefined, { flash: q("Франция Германияға") }),
      { k: "chip", ll: [-1.5, 53.0], text: "СОҒЫС ЖАРИЯЛАДЫ", bg: K.red, fg: "#fff", dy: 60, a: q("соғыс жариялады"), b: q("Ал он") },
      { k: "arrow", pts: [[28.0, 52.5], [26.0, 52.3], [24.0, 52.2]], color: K.su, width: 14, a: q("Қызыл Армия") - 0.3, d: 1.2, b: q("Қыста") },
      { k: "arrow", pts: [[27.5, 49.8], [25.5, 49.8], [24.0, 49.9]], color: K.su, width: 13, a: q("Қызыл Армия") - 0.1, d: 1.2, b: q("Қыста") },
      full("warsaw", q("Бір айдан") - 0.2, q("Қыста") - 0.2, "Қоршаудағы Варшава", "1939", { fit: "contain" }),
      R("pl_w", K.occ, q("Бір айдан") + 0.2), R("pl_e", K.su, q("Бір айдан") + 0.2),
      { k: "arrow", pts: [[30.3, 59.95], [29.0, 60.6], [28.0, 61.2]], color: K.su, width: 13, a: q("Финляндияға"), d: 1.2, b: E },
      { k: "chip", ll: [26.5, 62.0], text: "ҚЫСҚЫ СОҒЫС", g: "snow", bg: K.white, dy: -60, a: q("Финляндияға") + 0.3, b: E },
      { k: "chip", ll: [30.5, 61.0], text: "ҮЛКЕН ШЫҒЫН", bg: K.red, fg: "#fff", dy: 80, a: q("шығынға"), b: E },
      { k: "pulse", ll: L.berlin, color: K.gold, a: q("Берлинде"), b: E },
      { k: "icon", ll: [13.4, 53.6], g: "question", size: 50, a: q("бақылап"), b: E },
    ],
  };
};

// 15. France — April 1940 Denmark & Norway; 10 May; the Ardennes; Dunkirk; Italy joins; 14 June Paris; six weeks.
export const s15 = (): Spec => {
  const { q, S, E } = cues(15);
  return {
    sec: 15,
    shots: [[S, 10, 58, 30], [q("Он мамырда"), 4, 50, 16], [q("Үш жүз"), 2.4, 51, 12], [q("Италия"), 4, 47, 22], [q("Небәрі"), 3, 48, 24]],
    dates: [[S, "СӘУІР 1940"], [q("Он мамырда"), "10 МАМЫР 1940"], [q("Үш жүз"), "МАУСЫМ 1940"], [q("Он төртінші"), "14 МАУСЫМ 1940"]],
    els: [
      R("de39", K.de, S + 0.2), R("pl_w", K.occ, S + 0.2), R("uk", K.uk, S + 0.2), R("fr30", K.fr, S + 0.2, q("Небәрі") + 0.3), R("it38", K.it, S + 0.2),
      R("low", "#C9C9A0", S + 0.2, q("шабуыл басталды") + 0.5), R("nord", "#B4C9A0", S + 0.2, q("Норвегияны") + 0.3),
      { k: "arrow", pts: [[10, 54.5], [9.6, 56.0], [10.2, 57.2]], color: K.de, width: 12, a: q("Дания"), d: 1.0, b: q("Он мамырда") },
      { k: "arrow", pts: [[10.5, 54.6], [8, 57.5], [5.5, 60.4]], color: K.de, width: 12, a: q("Норвегияны") - 0.3, d: 1.2, b: q("Он мамырда") },
      R("nord", K.occ, q("Норвегияны")),
      R("low", K.occ, q("шабуыл басталды"), undefined, { grow: [7.0, 51.8], gd: 2.0 }),
      { k: "arrow", pts: [[7.0, 52.5], [5.5, 52.2], [4.6, 52.1]], color: K.de, width: 12, a: q("Нидерланды"), d: 1.2, b: q("Үш жүз") },
      { k: "arrow", pts: [[6.5, 51.0], [5.0, 50.9], [3.8, 51.0]], color: K.de, width: 12, a: q("Бельгия"), d: 1.2, b: q("Үш жүз") },
      { k: "arrow", pts: [[-1.5, 51.0], [2.0, 50.8], [4.0, 50.8]], color: K.uk, width: 11, a: q("солтүстік арқылы"), d: 1.0, b: q("Бірақ неміс") + 1 },
      { k: "pulse", ll: L.ardennes, color: K.gold, a: q("Арденн") - 0.4, b: q("теңізге") + 0.5 },
      { k: "arrow", pts: [[6.6, 50.1], [5.0, 49.75], [3.6, 49.9], [2.4, 50.3], [1.6, 50.9]], color: K.de, width: 16, a: q("Арденн"), d: 2.4, b: E },
      { k: "chip", ll: [5.6, 50.1], text: "АРДЕНН", g: "tank", bg: K.white, dy: 70, a: q("Арденн") + 0.2, b: q("Үш жүз") },
      { k: "pulse", ll: L.dunkirk, color: K.red, a: q("Үш жүз"), b: q("Италия") },
      full("dunkirk", q("Дюнкерк") - 0.4, q("Италия") - 0.1, "Эвакуациядан кейінгі Дюнкерк жағалауы", "1940"),
      { k: "big", text: "338 000", sub: "Дюнкерктен құтқарылды", a: q("құтқарылды") - 0.6, b: q("Италия") - 0.2, y: -300 },
      { k: "arrow", pts: [[8.0, 44.6], [7.3, 44.3], [6.8, 44.0]], color: K.it, width: 12, a: q("Италия"), d: 1.0, b: E },
      R("frocc", K.occ, q("Парижге") - 0.3, undefined, { grow: [3.0, 50.3], gd: 2.0 }),
      R("vichy", K.vi, q("Небәрі") - 0.2),
      { k: "pulse", ll: L.paris, color: K.red, a: q("Парижге"), b: E },
      { k: "chip", ll: [3.4, 46.0], text: "ВИШИ", bg: K.white, dy: 0, a: q("Небәрі"), b: E },
      { k: "card", pic: PIC.petain, name: "Филипп Петен", years: "Виши басшысы", side: "l", a: q("Небәрі") - 0.2, b: E },
      { k: "big", text: "6 АПТА", sub: "Франция жеңілді", a: q("алты аптада") - 0.2, y: -320 },
    ],
  };
};

// 16. Battle of Britain — Churchill; air superiority needed; airfields, then London; radar; invasion postponed; first failure.
export const s16 = (): Spec => {
  const { q, S, E } = cues(16);
  return {
    sec: 16,
    shots: [[S, 0, 51.5, 26], [q("Жазда"), -0.5, 51.5, 14], [q("Бірақ британ"), 0.5, 51.5, 12], [q("Күзде"), 1, 51, 22]],
    dates: [[S, "МАУСЫМ 1940"], [q("Жазда"), "ТАМЫЗ 1940"], [q("кейін Лондонды"), "ҚЫРКҮЙЕК 1940"], [q("Күзде"), "ҚАЗАН 1940"]],
    els: [
      R("de39", K.de, S + 0.2), R("frocc", K.occ, S + 0.2), R("low", K.occ, S + 0.2), R("nord", K.occ, S + 0.2), R("vichy", K.vi, S + 0.2, undefined, { op: 0.8 }),
      R("uk", K.uk, S + 0.2, undefined, { flash: q("тек Британия"), ol: 2 }),
      { k: "card", pic: PIC.churchill, name: "Уинстон Черчилль", years: "1940-тан премьер-министр", side: "l", a: q("Уинстон") - 0.3, b: q("Британияға теңізден") + 0.5 },
      { k: "chip", ll: [-2.5, 53.5], text: "«ЕШҚАШАН БІТІМ ЖОҚ»", bg: K.white, dy: -40, a: q("бітімге"), b: q("Британияға теңізден") + 0.5 },
      { k: "route", pts: [[1.8, 50.6], [0.6, 50.7], [-0.6, 50.8]], color: K.de, a: q("теңізден"), d: 1.2, b: q("Жазда") },
      { k: "chip", ll: [-1.0, 50.3], text: "АСПАНДА ҮСТЕМДІК КЕРЕК", g: "plane", bg: K.white, dy: 60, a: q("аспанда"), b: q("Жазда") + 0.5 },
      { k: "icon", ll: [1.8, 51.0], g: "plane", size: 52, color: K.de, to: [0.1, 51.3], mv: [q("Жазда"), q("Жазда") + 3], bob: true, a: q("Жазда"), b: q("Бірақ британ") },
      { k: "icon", ll: [2.6, 50.6], g: "plane", size: 52, color: K.de, to: [0.8, 51.0], mv: [q("Жазда") + 0.3, q("Жазда") + 3.3], bob: true, a: q("Жазда") + 0.3, b: q("Бірақ британ") },
      { k: "icon", ll: [0.3, 51.3], g: "fire", size: 44, a: q("аэродромдарын"), b: q("Бірақ британ") },
      full("blitz", q("Лондонды") - 0.3, q("Бірақ британ") + 0.8, "Лондон, Әулие Павел соборы", "1940", { fit: "contain" }),
      { k: "icon", ll: [1.3, 51.3], g: "radar", size: 56, a: q("радар"), b: q("Күзде") },
      { k: "icon", ll: [-1.0, 50.7], g: "radar", size: 56, a: q("радар") + 0.2, b: q("Күзде") },
      full("spitfire", q("тойтарды") - 1.5, q("Күзде") + 0.4, "Британия үшін шайқас", "1940"),
      { k: "x", ll: [1.2, 50.9], size: 90, a: q("кейінге"), b: E },
      { k: "big", text: "АЛҒАШҚЫ СӘТСІЗДІК", sub: "Гитлер мақсатына жете алмады", a: q("Соғыста") - 0.2, y: -300 },
    ],
  };
};

// 17. Africa & Balkans — Mussolini's own war: Libya→Egypt, Albania→Greece, defeats; Rommel to Africa; spring 1941 Yugoslavia & Greece; Europe under the Axis.
export const s17 = (): Spec => {
  const { q, S, E } = cues(17);
  return {
    sec: 17,
    shots: [[S, 20, 37, 34], [q("Одақтасын"), 20, 32, 26], [q("Мың тоғыз"), 21, 42, 20], [q("Енді бүкіл"), 16, 48, 48]],
    dates: [[S, "1940"], [q("Мың тоғыз"), "СӘУІР 1941"]],
    els: [
      R("it38", K.it, S + 0.2), R("libya", K.it, S + 0.2), R("egypt", K.uk, S + 0.2, undefined, { op: 0.7 }), R("balk", "#C7A07A", S + 0.2, q("Грекияны да") + 0.6),
      R("de39", K.de, S + 0.2), R("tr38", K.neu, S + 0.2, undefined, { op: 0.5 }), R("bg38", K.ax, S + 0.2), R("ro38", K.ax, S + 0.2), R("hu38", K.ax, S + 0.2),
      { k: "card", pic: PIC.mussolini, name: "Бенито Муссолини", years: "Италия дуцесі", side: "l", a: S + 0.4, b: q("Италия әскерлері") + 1 },
      { k: "arrow", pts: [[24.5, 31.8], [26.5, 31.5], [28.5, 31.2]], color: K.it, width: 13, a: q("Ливиядан"), d: 1.2, b: q("Одақтасын") },
      { k: "arrow", pts: [[20.0, 40.6], [20.8, 39.9], [21.3, 39.4]], color: K.it, width: 12, a: q("Албаниядан"), d: 1.0, b: q("Одақтасын") },
      { k: "x", ll: [27.5, 31.3], size: 70, a: q("жеңіліске"), b: q("Одақтасын") + 0.5 },
      { k: "x", ll: [20.8, 39.8], size: 70, a: q("жеңіліске") + 0.2, b: q("Одақтасын") + 0.5 },
      { k: "card", pic: PIC.rommel, name: "Эрвин Роммель", years: "неміс генералы", sub: "«Шөл түлкісі»", side: "r", a: q("Роммельді") - 0.4, b: q("Мың тоғыз") + 0.5 },
      { k: "route", pts: [[11.5, 45], [12.5, 39], [13.2, 32.9]], color: K.de, a: q("Африкаға"), d: 1.4, b: q("Мың тоғыз") },
      { k: "arrow", pts: [[19.0, 30.8], [21.5, 31.8], [23.9, 32.1]], color: K.de, width: 13, a: q("Роммельді") + 0.2, d: 1.4, b: q("Мың тоғыз") },
      { k: "arrow", pts: [[15.8, 47.0], [18.5, 45.5], [20.4, 44.8]], color: K.de, width: 13, a: q("Югославия"), d: 1.2, b: E },
      { k: "arrow", pts: [[23.3, 42.7], [22.9, 41.0], [23.3, 39.0], [23.7, 38.0]], color: K.de, width: 13, a: q("Грекияны") - 0.4, d: 1.4, b: E },
      R("balk", K.occ, q("Грекияны да"), undefined, { grow: [20.4, 44.8], gd: 1.6 }),
      full("balkan", q("Югославия") + 0.4, q("Енді бүкіл") + 0.2, "Белград, неміс колоннасы", "1941"),
      R("occ41", K.occ, q("Енді бүкіл") - 0.3), R("frocc", K.occ, q("Енді бүкіл") - 0.3), R("vichy", K.vi, q("Енді бүкіл") - 0.3), R("uk", K.uk, q("Енді бүкіл") - 0.3),
      R("ussr41", K.su, q("Енді бүкіл") - 0.3, undefined, { op: 0.75 }),
      { k: "chip", ll: [14, 49.5], text: "ЕУРОПА — БІЛІК ҚОЛЫНДА", bg: K.de, fg: "#fff", dy: -160, a: q("континенттік") },
    ],
  };
};

// 18. The Atlantic — starve Britain; convoys; U-boat wolf packs; escorts; Lend-Lease; Arctic & Iran routes to the USSR; never stopped.
export const s18 = (): Spec => {
  const { q, S, E } = cues(18);
  return {
    sec: 18,
    shots: [[S, -30, 50, 80], [q("Ал Америка"), -40, 45, 110], [q("Кейін бұл"), 20, 52, 120], [q("Атлант шайқасы"), -30, 48, 90]],
    dates: [[S, "1940–1941"], [q("Ал Америка"), "НАУРЫЗ 1941"], [q("Кейін бұл"), "1941–1945"]],
    els: [
      R("usa", K.us, S + 0.2), R("canada", "#7FB2C9", S + 0.2, undefined, { op: 0.6 }), R("uk", K.uk, S + 0.2), R("de41", K.de, S + 0.2), R("occ41", K.occ, S + 0.2),
      R("frocc", K.occ, S + 0.2), R("vichy", K.vi, S + 0.2, undefined, { op: 0.8 }), R("ussr41", K.su, S + 0.2), R("iran", "#C9A86A", S + 0.2, undefined, { op: 0.6 }),
      { k: "route", pts: [[-60, 44.5], [-40, 50], [-20, 54], [-4, 54.5]], color: "#fff", a: q("кемелермен"), d: 2.4, b: E },
      { k: "icon", ll: [-30, 52.5], g: "ship", size: 50, a: q("келетін") - 0.4, b: E },
      { k: "icon", ll: [-45, 48.5], g: "ship", size: 46, a: q("келетін") - 0.2, b: E },
      { k: "icon", ll: [-25, 47], g: "sub", size: 54, color: K.de, a: q("сүңгуір"), b: q("Ал Америка") + 1 },
      { k: "icon", ll: [-35, 56], g: "sub", size: 54, color: K.de, a: q("сүңгуір") + 0.3, b: q("Ал Америка") + 1 },
      { k: "icon", ll: [-15, 50], g: "sub", size: 54, color: K.de, a: q("сүңгуір") + 0.6, b: q("Ал Америка") + 1 },
      full("uboat", q("топ-тобымен") - 0.2, q("Одақтастар") + 0.3, "Неміс сүңгуір қайығы", "1942"),
      { k: "chip", ll: [-30, 50], text: "МЫҢДАҒАН КЕМЕ БАТЫРЫЛДЫ", bg: K.red, fg: "#fff", dy: 90, a: q("батырды"), b: q("Ал Америка") },
      { k: "chip", ll: [-40, 50], text: "КЕРУЕН", g: "fleet", bg: K.white, dy: -80, a: q("керуен"), b: q("Ал Америка") + 0.5 },
      { k: "card", pic: PIC.fdr, name: "Франклин Рузвельт", years: "АҚШ президенті", side: "l", a: q("Ал Америка"), b: q("Кейін бұл") },
      { k: "chip", ll: [-77, 38.9], text: "ЛЕНД-ЛИЗ", g: "scroll", bg: K.gold, dy: -70, a: q("заң"), b: E },
      { k: "route", pts: [[-62, 46], [-30, 62], [0, 70], [20, 72.5], L.murmansk], color: K.gold, a: q("Арктика"), d: 2.0, b: E },
      { k: "route", pts: [[-70, 35], [-30, 10], [10, -35], [50, -20], [56.5, 26.5], [51.4, 35.7], [49.9, 40.4]], color: K.gold, a: q("Иран"), d: 2.4, b: E },
      { k: "plate", ll: L.murmansk, text: "МУРМАНСК", side: "r", a: q("Арктика") + 1.4, b: E },
      { k: "plate", ll: L.tehran, text: "ИРАН", side: "r", a: q("Иран") + 1.8, b: E },
    ],
  };
};

// 19. Barbarossa — 22 June 1941; 3 million+; huge losses; Kiev pocket 600 000; Leningrad 872 days, ~1 million dead; factories moved east.
export const s19 = (): Spec => {
  const { q, S, E } = cues(19);
  return {
    sec: 19,
    shots: [[S, 28, 53, 36], [q("Тек Киев"), 31, 50.5, 18], [q("Қыркүйекте"), 30.5, 59.5, 16], [q("Ал Кеңес"), 55, 52, 70]],
    dates: [[S, "22 МАУСЫМ 1941"], [q("Тек Киев"), "ҚЫРКҮЙЕК 1941"], [q("Қоршау сегіз"), "1941–1944"], [q("Ал Кеңес"), "1941–1942"]],
    els: [
      ...eu41(S + 0.2),
      { k: "arrow", pts: [[21.5, 54.6], [25.5, 56.5], [28.5, 58.0], [30.0, 59.6]], color: K.de, width: 15, a: q("шабуыл жасады") - 0.4, d: 2.2, b: E },
      { k: "arrow", pts: [[23.5, 52.6], [27.5, 53.9], [31.0, 54.6], [34.5, 55.2]], color: K.de, width: 15, a: q("шабуыл жасады") - 0.2, d: 2.2, b: E },
      { k: "arrow", pts: [[23.8, 50.6], [26.5, 50.4], [29.0, 50.3], [30.3, 50.4]], color: K.de, width: 15, a: q("шабуыл жасады"), d: 2.2, b: E },
      { k: "arrow", pts: [[27.5, 47.5], [30.0, 47.0], [32.0, 46.7]], color: K.ax, width: 12, a: q("одақтас елдердің"), d: 1.6, b: E },
      { k: "big", text: "3 000 000+", sub: "неміс солдаты", a: q("үш миллионнан") - 0.2, b: q("Алғашқы") + 0.3, y: -300 },
      R("occ_d41", K.occ, q("Алғашқы"), undefined, { grow: [23.6, 52.1], gd: 5.0 }),
      { k: "front", pts: F41, a: q("орасан"), d: 2.0, b: E },
      { k: "pulse", ll: L.kiev, color: K.red, a: q("Тек Киев"), b: q("Қыркүйекте") },
      { k: "chip", ll: L.kiev, text: "600 000+ ТҰТҚЫН", bg: K.red, fg: "#fff", dy: -70, a: q("алты жүз"), b: q("Қыркүйекте") },
      { k: "pulse", ll: L.leningrad, color: K.red, a: q("Ленинград"), b: q("Ал Кеңес") },
      full("leningrad", q("Қоршау сегіз") - 0.3, q("Ал Кеңес") - 0.2, "Қоршаудағы Ленинград", "1941"),
      { k: "big", text: "872 КҮН", sub: "~1 000 000 бейбіт тұрғын қаза тапты", a: q("сегіз жүз") - 0.2, b: q("Ал Кеңес") - 0.3, y: 300 },
      { k: "route", pts: [[35, 54], [45, 55], [53, 56], L.ural], color: K.gold, a: q("зауытты"), d: 1.6, b: E },
      { k: "route", pts: [[37, 53], [55, 54.5], [70, 55], L.novosib], color: K.gold, a: q("Сібірге") - 0.2, d: 1.8, b: E },
      { k: "route", pts: [[36, 50], [50, 48], [62, 45], L.almaty], color: K.kz, a: q("Қазақстанға") - 0.3, d: 1.8, b: E },
      { k: "icon", ll: L.ural, g: "factory", size: 50, label: "ОРАЛ", a: q("Оралға"), b: E },
      { k: "icon", ll: L.novosib, g: "factory", size: 50, label: "СІБІР", a: q("Сібірге"), b: E },
      { k: "icon", ll: L.almaty, g: "factory", size: 50, label: "ҚАЗАҚСТАН", a: q("Қазақстанға"), b: E },
      R("kz", K.kz, q("Қазақстанға") - 0.2, undefined, { flash: q("Қазақстанға") + 0.2, ol: 2 }),
    ],
  };
};
