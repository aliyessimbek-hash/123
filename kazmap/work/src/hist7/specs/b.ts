// KazMap №7 — sections 9–17: punishment → Urkun → Turgai → siege → winter war → at the front → February → the cost → summary.
import { cues, El, Spec } from "../engine7";
import { CAUSES, CT, F16, full, K, L, PIC, RAIL } from "./common";
import { ca, fires, R, RISE } from "./a";

// 9. Punishment — late July, Kuropatkin governor-general; ordered armed suppression; punitive detachments with cannon & machine guns; civilians killed; settlers died too; tragedy for both.
export const s09 = (): Spec => {
  const { q, S, E } = cues(9);
  return {
    sec: 9,
    shots: [[S, 70, 42.5, 20], [q("Жазалаушы"), 76, 43.2, 12], [q("Қақтығыстарда"), 77, 43, 14], [q("Бұл екі"), 72, 44, 26]],
    dates: [[S, "ШІЛДЕ–ҚЫРКҮЙЕК 1916"]],
    els: [
      ...ca(S, undefined, { obl: true }),
      { k: "card", pic: PIC.kuropatkin, name: "Алексей Куропаткин", years: "1848–1925", sub: "Түркістан генерал-губернаторы", side: "l", a: q("генерал") - 0.4, b: q("Жазалаушы") + 0.2 },
      { k: "plate", ll: L.tashkent, text: "ТАШКЕНТ", side: "b", a: S + 0.3, b: q("Жазалаушы") },
      { k: "icon", ll: L.tashkent, g: "scroll", size: 56, color: K.ru, label: "ҚАРУМЕН БАСУ", a: q("бұйрық"), b: q("Жазалаушы") + 0.5 },
      { k: "arrow", pts: [L.tashkent, [72.5, 43.4], L.pishpek, L.tokmak], color: K.pun, width: 14, a: q("бұйрық") + 0.4, d: 1.6, b: E },
      { k: "arrow", pts: [L.verny, L.uzyn, L.kastek], color: K.pun, width: 12, a: q("Жазалаушы") + 0.2, d: 1.2, b: E },
      { k: "arrow", pts: [L.verny, [77.8, 43.4], L.shelek, L.kegen], color: K.pun, width: 12, a: q("Жазалаушы") + 0.5, d: 1.4, b: E },
      { k: "arrow", pts: [L.pishpek, L.tokmak, [77.0, 42.7], L.karakol], color: K.pun, width: 12, a: q("Жазалаушы") + 0.8, d: 1.6, b: E },
      { k: "icon", ll: [76.2, 43.7], g: "cannon", size: 54, color: K.pun, a: q("зеңбірек"), b: q("Қақтығыстарда") },
      ...fires(q("шауып") - 0.2, 0.15, E, [[75.6, 43.4], [76.6, 43.0], [77.6, 43.6], [78.6, 43.2], [76.0, 42.6], [77.6, 42.4], [78.8, 42.7]]),
      { k: "icon", ll: [77.1, 44.0], g: "yurt", size: 50, color: "#555", label: "ӨРТЕНГЕН АУЫЛДАР", a: q("ауылдарды"), b: q("Қақтығыстарда") },
      { k: "chip", ll: [77.2, 42.1], text: "БЕЙБІТ ТҰРҒЫНДАР", g: "skull", bg: K.red, fg: "#fff", dy: 80, a: q("Бейбіт"), b: q("Қақтығыстарда") + 0.3 },
      { k: "chip", ll: [78.3, 42.9], text: "ҚОНЫС АУДАРУШЫЛАР ДА ҚАЗА ТАПТЫ", g: "cross", bg: K.set, dy: -90, a: q("орыс"), b: q("Бұл екі") + 0.6 },
      { k: "dim", a: q("Бұл екі"), b: E },
      { k: "big", text: "ЕКІ ЖАҚҚА ДА ҚАСІРЕТ", sub: "ең көп құрбан — жергілікті халық", color: "#fff", a: q("Бұл екі") + 0.2, b: E, y: -40 },
    ],
  };
};

// 10. Urkun — thousands of Kazakh & Kyrgyz families flee to China; autumn & winter over the high Tian Shan passes; snow, frost, hunger; «Ürkün»; many died beyond.
export const s10 = (): Spec => {
  const { q, S, E } = cues(10);
  const flee = (pts: [number, number][], d: number): El => ({ k: "arrow", pts, color: K.rise, width: 13, a: q("Қытайға") + d, d: 2.4, b: E });
  return {
    sec: 10,
    shots: [[S, 78.5, 43, 12], [q("Олар күз"), 79, 42.2, 10], [q("Қар мен"), 79.3, 42.2, 9], [q("Бұл оқиға"), 78.6, 42.8, 13], [q("Шекараның"), 80, 42.6, 11]],
    dates: [[S, "КҮЗ 1916"], [q("Қар мен"), "ҚЫС 1916–1917"]],
    els: [
      ...ca(S, undefined, { obl: true }),
      R("xj", K.cn, q("Қытайға") - 0.3, E, { flash: 1 }),
      flee([L.karakol, [78.6, 41.9], [79.0, 41.5], L.uchturpan], 0), flee([L.naryn, [76.6, 40.9], [78.2, 41.0], L.uchturpan], 0.3),
      flee([L.kegen, [79.9, 42.6], [80.3, 41.9], L.aksu], 0.6), flee([L.shelek, [79.6, 43.9], L.zharkent, L.kulja], 0.9),
      { k: "plate", ll: L.kulja, text: "ҚҰЛЖА", side: "r", a: q("Қытайға") + 2.6, b: E },
      { k: "plate", ll: L.aksu, text: "АҚСУ", side: "r", a: q("Қытайға") + 2.8, b: E },
      { k: "plate", ll: L.uchturpan, text: "ҰШТҰРПАН", side: "b", a: q("Қытайға") + 3.0, b: E },
      { k: "chip", ll: [79.5, 42.0], text: "ТЯНЬ-ШАНЬ АСУЛАРЫ", g: "snow", bg: K.white, dy: -80, a: q("асуларынан") - 0.4, b: q("Қар мен") + 0.4 },
      { k: "icon", ll: [78.9, 41.7], g: "snow", size: 52, color: "#fff", a: q("Қар"), b: E },
      { k: "icon", ll: [80.1, 42.4], g: "snow", size: 46, color: "#fff", a: q("аяз"), b: E },
      { k: "icon", ll: [77.6, 41.4], g: "snow", size: 46, color: "#fff", a: q("аяз") + 0.3, b: E },
      { k: "icon", ll: [79.5, 41.3], g: "skull", size: 48, color: "#ddd", label: "АШТЫҚ, АУРУ", a: q("аштық"), b: q("Бұл оқиға") + 0.5 },
      full("migration", q("Бұл оқиға") - 0.3, q("деген атпен") + 0.6, "Көшкен ауыл, Түркістан альбомы", "1870-жж.", { from: [0.5, 0.5, 1.12], to: [0.55, 0.5, 1.0] }),
      { k: "big", text: "ҮРКІН", sub: "1916", color: K.gold, a: q("Үркін") - 0.4, b: q("Шекараның") + 0.3, y: -250 },
      { k: "icon", ll: [80.8, 42.9], g: "skull", size: 46, color: "#ddd", a: q("аштықтан"), b: E },
    ],
  };
};

// 11. Turgai — the firmest centre; Kipchak & Argyn united; autumn: Abdugafar khan, Amangeldy sardarbek; tens/hundreds/thousands; workshops; messengers between uyezds.
export const s11 = (): Spec => {
  const { q, S, E } = cues(11);
  const msg = (pts: [number, number][], d: number): El => ({ k: "route", pts, color: K.gold, a: q("хабаршылар") + d, d: 1.4, b: E });
  return {
    sec: 11,
    shots: [[S, 62, 50, 32], [q("Мұнда"), 63.5, 49.6, 22], [q("Күзде"), 63.5, 49.6, 20], [q("Әскер"), 63.5, 49.6, 22], [q("Әр уездің"), 62, 50, 28]],
    dates: [[S, "КҮЗ 1916"]],
    els: [
      full("turgaimap", S, q("Мұнда") + 0.4, "Торғай облысының картасы", "1913", { fit: "contain", from: [0.5, 0.5, 1.0], to: [0.5, 0.45, 1.08] }),
      ...ca(q("Ал далада") + 0.8, undefined, { obl: true }),
      R("ob_turgai", K.turgai, q("ошағы") - 0.3, q("Мұнда") + 1, { flash: 1 }),
      { k: "pulse", ll: L.turgai, color: K.rise, r: 28, a: q("ошағы"), b: E },
      { k: "icon", ll: [62.3, 50.5], g: "people", size: 50, color: K.rise, label: "ҚЫПШАҚ", a: q("қыпшақ"), b: q("Күзде") },
      { k: "icon", ll: [64.8, 50.5], g: "people", size: 50, color: K.rise, label: "АРҒЫН", a: q("арғын"), b: q("Күзде") },
      { k: "icon", ll: [63.5, 50.2], g: "flag", size: 56, color: K.gold, a: q("бір туның"), b: q("Күзде") + 0.4 },
      { k: "card", pic: PIC.none, name: "Әбдіғапар Жанбосынұлы", years: "1870–1919", sub: "көтерілісшілер сайлаған хан", side: "l", a: q("Әбдіғапар") - 0.3, b: q("Әскер") + 0.4 },
      { k: "card", pic: PIC.amangeldy, name: "Амангелді Иманов", years: "1873–1919", sub: "сардарбек — бас қолбасшы", side: "r", a: q("Амангелді") - 0.3, b: q("Әскер") + 1.4 },
      { k: "chip", ll: [63.5, 49.6], text: "ОНДЫҚ · ЖҮЗДІК · МЫҢДЫҚ", g: "unit", bg: K.white, size: 40, dy: 110, a: q("ондық"), b: q("Арнайы") + 0.4 },
      { k: "icon", ll: [62.6, 48.8], g: "rifle", size: 52, color: K.rise, label: "ШЕБЕРХАНА", a: q("шеберханаларда"), b: q("Әр уездің") },
      { k: "icon", ll: [64.4, 48.8], g: "fire", size: 46, label: "ОҚ-ДӘРІ", a: q("оқ-дәрі") - 0.2, b: q("Әр уездің") },
      { k: "plate", ll: L.irgiz, text: "ЫРҒЫЗ", side: "b", a: q("Әр уездің"), b: E },
      { k: "plate", ll: L.aktobe, text: "АҚТӨБЕ", side: "l", a: q("Әр уездің") + 0.2, b: E },
      { k: "plate", ll: L.kostanay, text: "ҚОСТАНАЙ", side: "r", a: q("Әр уездің") + 0.4, b: E },
      msg([L.turgai, [61.8, 49.2], L.irgiz], 0), msg([L.turgai, [60.5, 50.2], L.aktobe], 0.3), msg([L.turgai, [63.9, 51.5], L.kostanay], 0.6),
      { k: "icon", ll: [61.6, 50.6], g: "horse", size: 46, color: K.gold, label: "ХАБАРШЫ", to: L.aktobe, mv: [q("хабаршылар"), q("хабаршылар") + 2.4], a: q("хабаршылар"), b: E },
    ],
  };
};

// 12. Siege of Turgai — October: town besieged; garrison cut off; November attacks; fort held by machine guns & cannon; alarm; expedition from Orenburg.
export const s12 = (): Spec => {
  const { q, S, E } = cues(12);
  const T = L.turgai;
  const ring: [number, number][] = [0, 45, 90, 135, 180, 225, 270, 315].map((a) => [T[0] + 1.0 * Math.cos((a * Math.PI) / 180), T[1] + 0.66 * Math.sin((a * Math.PI) / 180)]);
  return {
    sec: 12,
    shots: [[S, 63.5, 49.6, 10], [q("Қарашада"), 63.5, 49.6, 8.5], [q("Сонда"), 60, 50.5, 18], [q("Торғайға"), 59.5, 50.6, 18]],
    dates: [[S, "ҚАЗАН 1916"], [q("Қарашада"), "ҚАРАША 1916"]],
    els: [
      ...ca(S, undefined, { obl: true }),
      { k: "plate", ll: T, text: "ТОРҒАЙ", side: "t", a: S + 0.2, b: E },
      { k: "tok", ll: [61.6, 50.6], pic: PIC.amangeldy, name: "Амангелді", size: 110, a: q("Амангелді") - 0.2, b: q("Сонда") },
      ...ring.map((ll, i) => ({ k: "icon", ll, g: "horse", size: 40, color: K.rise, a: q("қоршауға") - 0.2 + i * 0.12, b: q("Сонда") + 0.3 } as El)),
      { k: "icon", ll: T, g: "fort", size: 60, color: K.ru, label: "ГАРНИЗОН", a: q("гарнизон") - 0.3, b: q("Сонда") + 0.3 },
      { k: "chip", ll: T, text: "БАЙЛАНЫС ҮЗІЛДІ", g: "chain", bg: K.white, dy: 95, a: q("байланыссыз"), b: q("Қарашада") + 0.4 },
      ...[0, 1, 2].map((i) => ({ k: "arrow", pts: [ring[i * 3], [T[0] + (ring[i * 3][0] - T[0]) * 0.35, T[1] + (ring[i * 3][1] - T[1]) * 0.35]], color: K.rise, width: 12, a: q("шабуыл") - 0.2 + i * 0.35, d: 0.8, b: q("Бірақ") + 0.6 } as El)),
      { k: "icon", ll: [T[0] + 0.4, T[1] - 0.25], g: "battle", size: 48, a: q("шабуыл") + 0.6, b: q("Сонда") },
      { k: "icon", ll: [T[0] - 0.4, T[1] - 0.3], g: "cannon", size: 46, color: K.ru, a: q("пулемет"), b: q("Сонда") },
      { k: "chip", ll: T, text: "БЕКІНІС АЛЫНБАДЫ", bg: K.white, dy: -95, a: q("ала алмады") - 0.2, b: q("Сонда") + 0.2 },
      { k: "pulse", ll: T, color: K.rise, r: 28, a: q("Сонда"), b: E },
      { k: "icon", ll: L.petro, g: "crown", size: 50, color: K.ru, a: q("алаңдатты") - 0.3, b: E },
      { k: "plate", ll: L.orenburg, text: "ОРЫНБОР", side: "l", a: q("Торғайға") - 0.2, b: E },
      { k: "arrow", pts: [L.orenburg, L.orsk, [61.0, 50.6], T], color: K.pun, width: 16, a: q("Орынбордан"), d: 2.0, b: E },
      { k: "chip", ll: L.orsk, text: "ЖАЗАЛАУШЫ ЭКСПЕДИЦИЯ", g: "soldier", bg: K.pun, fg: "#fff", dy: -80, a: q("экспедиция") - 0.4, b: E },
    ],
  };
};

// 13. Winter war — Lavrentyev's expedition: thousands of soldiers, cannon, machine guns; no open battle: night raids, sudden retreats, wear them out in winter; auls burnt, cattle taken; Turgai unbowed; into 1917.
export const s13 = (): Spec => {
  const { q, S, E } = cues(13);
  const T = L.turgai;
  return {
    sec: 13,
    shots: [[S, 61, 50.2, 13], [q("Бірақ"), 62.5, 49.5, 10], [q("Әскер"), 62.5, 49.4, 11], [q("Соған"), 62.5, 49.6, 16]],
    dates: [[S, "ЖЕЛТОҚСАН 1916"], [q("Көтеріліс мың"), "1917"]],
    els: [
      ...ca(S, undefined, { obl: true }),
      { k: "card", pic: PIC.none, name: "Генерал Лаврентьев", years: "1916", sub: "жазалаушы экспедиция қолбасшысы", side: "l", a: S + 0.3, b: q("Бірақ") + 0.4 },
      { k: "icon", ll: [60.6, 50.4], g: "soldier", size: 50, color: K.pun, label: "МЫҢДАҒАН СОЛДАТ", a: q("мыңдаған"), b: E },
      { k: "icon", ll: [61.4, 50.9], g: "cannon", size: 46, color: K.pun, a: q("зеңбіректер"), b: E },
      { k: "icon", ll: [59.8, 50.8], g: "cannon", size: 46, color: K.pun, a: q("пулеметтер"), b: E },
      { k: "arrow", pts: [L.orsk, [61.0, 50.6], T], color: K.pun, width: 14, a: S + 0.2, d: 1.6, b: E },
      { k: "chip", ll: [62, 48.6], text: "АШЫҚ ШАЙҚАС ЖОҚ", bg: K.white, dy: 70, a: q("ашық"), b: q("Олар түнде") + 0.6 },
      { k: "icon", ll: [62.8, 50.9], g: "star", size: 38, color: "#cde", label: "ТҮН", a: q("түнде"), b: q("Әскер") },
      { k: "arrow", pts: [[63.0, 48.6], [62.0, 49.6], [61.3, 50.3]], color: K.rise, width: 12, a: q("шабуыл"), d: 0.7, b: q("кенет") + 1.2 },
      { k: "arrow", pts: [[61.4, 50.1], [62.4, 49.0], [63.6, 48.2]], color: K.gold, width: 10, a: q("шегініп"), d: 0.7, b: q("Әскер") },
      { k: "arrow", pts: [[64.2, 51.0], [62.8, 50.7], [61.6, 50.6]], color: K.rise, width: 12, a: q("шаршатты") - 0.6, d: 0.7, b: q("Әскер") + 0.4 },
      { k: "icon", ll: [62.0, 48.4], g: "snow", size: 52, color: "#fff", a: q("қысында"), b: E },
      { k: "icon", ll: [64.4, 49.4], g: "snow", size: 44, color: "#fff", a: q("қысында") + 0.3, b: E },
      ...fires(q("ауылдарды") - 0.2, 0.18, q("Соған") + 0.5, [[61.9, 49.2], [63.1, 48.7], [64.0, 50.3], [62.4, 51.0]]),
      { k: "icon", ll: [63.3, 50.9], g: "horse", size: 44, color: "#999", to: L.orsk, mv: [q("малды"), q("малды") + 2.0], a: q("малды") - 0.2, b: q("Соған") + 0.4 },
      { k: "pulse", ll: T, color: K.rise, r: 28, a: q("Соған"), b: E },
      { k: "chip", ll: T, text: "ТОРҒАЙ БАҒЫНБАДЫ", g: "flag", bg: K.rise, fg: "#fff", size: 44, dy: 110, a: q("бағынбады") - 0.3, b: E },
      { k: "icon", ll: [63.5, 48.6], g: "hourglass", size: 48, color: K.gold, label: "1917 ЖЫЛҒА ДЕЙІН", a: q("Көтеріліс мың"), b: E },
    ],
  };
};

// 14. At the front — part of those listed were still sent: 100 000+ from Turkestan & the Steppe to Belarus & Ukraine; cold & hunger; trenches, timber, roads; many fell ill; intellectuals came to help.
export const s14 = (): Spec => {
  const { q, S, E } = cues(14);
  return {
    sec: 14,
    shots: [[S, 52, 48, 70], [q("Түркістан мен"), 48, 50, 66], [q("Олар суық"), 28.5, 52.5, 18], [q("Қазақ зиялылары"), 40, 52, 48]],
    dates: [[S, "1916–1917"]],
    els: [
      ...ca(S), R("de14", K.de, S), R("ah14", K.ah, S),
      { k: "front", pts: F16, a: S + 0.3, d: 1.2, b: E },
      { k: "route", pts: RAIL, color: K.gold, a: q("жөнелтілді") - 0.6, d: 3.2, b: E },
      { k: "icon", ll: L.tashkent, g: "rail", size: 50, color: K.gold, to: L.minsk, mv: [q("жөнелтілді") - 0.4, q("жөнелтілді") + 3.0], a: q("жөнелтілді") - 0.6, b: q("Олар суық") },
      { k: "plate", ll: L.minsk, text: "БЕЛАРУСЬ", side: "t", a: q("Беларусь"), b: E },
      { k: "plate", ll: [30.5, 49.6], text: "УКРАИНА", side: "r", a: q("Украинадағы"), b: E },
      { k: "big", text: "100 000+", sub: "адам майдан шебіне жетті", color: K.gold, a: q("жүз мыңнан") - 0.2, b: q("Олар суық") - 0.1, y: -270 },
      full("eastfront", q("Олар суық") - 0.2, q("Көбі") + 0.2, "Шығыс майдан", "1914–1917", { from: [0.2, 0.18, 2.4], to: [0.24, 0.2, 2.6] }),
      { k: "icon", ll: [27.0, 54.3], g: "snow", size: 50, color: "#fff", label: "СУЫҚ", a: q("Олар суық") + 1.0, b: q("Қазақ зиялылары") },
      { k: "icon", ll: [28.4, 52.3], g: "wire", size: 48, label: "ОКОП", a: q("окоп"), b: q("Қазақ зиялылары") },
      { k: "icon", ll: [29.6, 53.6], g: "fort", size: 46, label: "АҒАШ", a: q("ағаш"), b: q("Қазақ зиялылары") },
      { k: "icon", ll: [27.6, 51.3], g: "rail", size: 46, label: "ЖОЛ", a: q("жол салды"), b: q("Қазақ зиялылары") },
      { k: "chip", ll: [29, 53], text: "КӨБІ ОРАЛМАДЫ", g: "cross", bg: K.white, dy: 100, a: q("Көбі"), b: q("Қазақ зиялылары") + 0.4 },
      full("alash1918", q("Қазақ зиялылары") - 0.2, q("арнайы") + 0.4, "Алаш зиялылары, Семей", "1918"),
      { k: "tok", ll: L.akmola, pic: PIC.bokeikhanov, name: "Бөкейхан", size: 100, to: [30, 52.8], mv: [q("арнайы") + 0.4, q("арнайы") + 2.6], a: q("арнайы") + 0.3, b: E },
      { k: "tok", ll: [64, 51.5], pic: PIC.dulatov, name: "Дулатұлы", size: 90, to: [31.5, 51.5], mv: [q("арнайы") + 0.6, q("арнайы") + 2.8], a: q("арнайы") + 0.5, b: E },
      { k: "icon", ll: [28.0, 53.6], g: "bread", size: 46, color: K.gold, label: "КӨМЕК", a: q("көмек"), b: E },
    ],
  };
};

// 15. February — Petrograd revolution 1917, Nicholas abdicates; the decree void; Provisional Government amnesty; men return; Turgai kept arms, negotiated; never submitted to the tsar.
export const s15 = (): Spec => {
  const { q, S, E } = cues(15);
  return {
    sec: 15,
    shots: [[S, 32, 58, 26], [q("Патша"), 45, 55, 52], [q("Майдан"), 46, 52, 68], [q("Ал Торғай"), 63.5, 49.6, 14]],
    dates: [[S, "АҚПАН 1917"]],
    els: [
      full("feb", S, q("Николай") - 0.4, "Петроград, ақпан төңкерісі", "1917"),
      ...ca(S), R("de14", K.de, S, undefined, { op: 0.7 }), R("ah14", K.ah, S, undefined, { op: 0.7 }),
      { k: "plate", ll: L.petro, text: "ПЕТРОГРАД", side: "r", a: S + 0.3, b: q("Майдан") },
      { k: "pulse", ll: L.petro, color: K.red, r: 28, a: q("төңкеріс"), b: q("Майдан") },
      { k: "card", pic: PIC.nicholas, name: "Николай II", years: "1868–1918", sub: "тақтан бас тартты, 1917", side: "l", a: q("Николай") - 0.2, b: q("Патша") + 0.8 },
      { k: "x", ll: [33, 57.8], size: 90, a: q("бас тартты") - 0.2, b: q("Патша") + 0.8 },
      { k: "icon", ll: [52, 53.5], g: "scroll", size: 66, color: K.gold, label: "ЖАРЛЫҚ", a: q("Патша"), b: q("Уақытша") + 0.4 },
      { k: "x", ll: [52, 53.5], size: 80, a: q("күшін"), b: q("Уақытша") + 0.4 },
      { k: "chip", ll: [44, 56], text: "КЕШІРІМ — АМНИСТИЯ", g: "pen", bg: K.white, dy: -80, a: q("кешірім"), b: q("Ал Торғай") },
      { k: "front", pts: F16, a: q("Майдан"), d: 0.8, b: q("Ал Торғай") },
      { k: "arrow", pts: [[28.5, 53.6], [37, 54.5], L.samara, L.orenburg, [62, 47.5], L.tashkent], color: K.rise, width: 13, a: q("орала") - 0.6, d: 2.4, b: q("Ал Торғай") + 0.3 },
      { k: "arrow", pts: [[28.5, 51.4], [38, 52], [50, 53.6], [62, 53.0], L.akmola], color: K.rise, width: 12, a: q("орала") - 0.3, d: 2.4, b: q("Ал Торғай") + 0.3 },
      { k: "chip", ll: [44, 50], text: "ЕЛГЕ ОРАЛУ", g: "yurt", bg: K.rise, fg: "#fff", dy: 90, a: q("орала"), b: q("Ал Торғай") },
      { k: "pulse", ll: L.turgai, color: K.rise, r: 28, a: q("Ал Торғай"), b: E },
      { k: "tok", ll: [62.6, 50.3], pic: PIC.amangeldy, name: "Амангелді", size: 110, a: q("Ал Торғай") + 0.2, b: E },
      { k: "icon", ll: [64.4, 49.1], g: "rifle", size: 52, color: K.rise, label: "ҚАРУ ҚОЛДА", a: q("тастамай"), b: E },
      { k: "chip", ll: L.turgai, text: "ПАТША ӘСКЕРІНЕ БАҒЫНБАДЫ", g: "flag", bg: K.rise, fg: "#fff", size: 40, dy: 110, a: q("Осылайша"), b: E },
    ],
  };
};

// 16. The cost — 100 000–270 000 dead in Turkestan & Zhetysu; many Zhetysu auls empty; the people ready to defend land & sons; heroes remembered.
export const s16 = (): Spec => {
  const { q, S, E } = cues(16);
  return {
    sec: 16,
    shots: [[S, 72, 44, 30], [q("Жетісудың"), 77, 43.5, 14], [q("Бірақ"), 68, 46, 34], [q("Амангелді"), 70, 46, 36]],
    dates: [[S, "1916–1917"]],
    els: [
      ...ca(S, undefined, { obl: true }),
      { k: "dim", a: S + 0.2, b: q("Жетісудың") },
      { k: "big", text: "100 000 – 270 000", sub: "қаза тапқандар (тарихшылардың бағасы)", color: "#fff", a: q("жүз мыңнан") - 0.3, b: q("Жетісудың") + 0.2, y: -40 },
      ...[[76.0, 43.4], [77.3, 43.8], [78.4, 43.2], [76.6, 42.7], [78.0, 42.4], [79.2, 43.0]].map((ll, i) =>
        ({ k: "icon", ll, g: "yurt", size: 44, color: "#6c6c6c", a: q("Жетісудың") + 0.3 + i * 0.12, b: q("Бірақ") } as El)),
      { k: "chip", ll: [77.5, 44.4], text: "ҚАҢЫРАП ҚАЛҒАН АУЫЛДАР", bg: K.white, dy: -70, a: q("қаңырап"), b: q("Бірақ") },
      { k: "icon", ll: [66.5, 47.5], g: "shield", size: 80, color: K.gold, label: "ЖЕР МЕН ҰЛДАРЫН ҚОРҒАУ", a: q("халық өз") - 0.2, b: q("Амангелді") },
      { k: "tok", ll: L.turgai, pic: PIC.amangeldy, name: "Амангелді Иманов", size: 130, a: q("Амангелді"), b: E },
      { k: "plate", ll: [64.6, 48.2], text: "ӘБДІҒАПАР ХАН", side: "b", a: q("Әбдіғапар"), b: E },
      { k: "plate", ll: L.kastek, text: "БЕКБОЛАТ", side: "l", a: q("Бекболат"), b: E },
      { k: "plate", ll: L.kegen, text: "ТОҚАШ", side: "r", a: q("Тоқаш"), b: E },
      { k: "pulse", ll: L.turgai, color: K.gold, r: 28, a: q("Амангелді"), b: E },
      { k: "pulse", ll: L.kastek, color: K.gold, r: 28, a: q("Бекболат"), b: E },
      { k: "pulse", ll: L.kegen, color: K.gold, r: 28, a: q("Тоқаш"), b: E },
      { k: "icon", ll: [70.5, 45.2], g: "candle", size: 56, color: K.gold, label: "ХАЛЫҚ ЖАДЫНДА", a: q("жадында") - 0.3, b: E },
    ],
  };
};

// 17. Summary — why one decree set the steppe ablaze: the last drop on land, taxes, injustice; one of the largest events of the national-liberation struggle; your aul's stories → comments.
export const s17 = (): Spec => {
  const { q, S, E } = cues(17);
  return {
    sec: 17,
    shots: [[S, 66, 46, 34], [q("Мың тоғыз"), 66, 45.5, 32], [q("Сіздің"), 66, 47, 30]],
    dates: [[S, "1916"]],
    els: [
      ...ca(S, undefined, { obl: true }),
      { k: "icon", ll: [66, 46.5], g: "question", size: 70, a: S + 0.3, b: q("Себебі") },
      { k: "reasons", items: CAUSES, lit: 0, title: CT, a: S + 0.4, b: q("жер дауына") },
      { k: "reasons", items: CAUSES, lit: 1, on: q("жер дауына"), title: CT, a: q("жер дауына"), b: q("салыққа") },
      { k: "reasons", items: CAUSES, lit: 2, on: q("салыққа"), title: CT, a: q("салыққа"), b: q("әділетсіздікке") },
      { k: "reasons", items: CAUSES, lit: 3, on: q("әділетсіздікке"), title: CT, a: q("әділетсіздікке"), b: q("соңғы") },
      { k: "reasons", items: CAUSES, lit: 4, on: q("соңғы"), title: CT, a: q("соңғы"), b: q("Мың тоғыз") + 1.5 },
      { k: "icon", ll: [66, 46.5], g: "scroll", size: 72, color: K.gold, label: "СОҢҒЫ ТАМШЫ", a: q("соңғы"), b: q("Мың тоғыз") + 0.4 },
      ...fires(q("Мың тоғыз") + 0.3, 0.1, E, RISE),
      { k: "title", ll: [66, 48.6], text: "ҰЛТ-АЗАТТЫҚ КҮРЕС", size: 64, a: q("ұлт-азаттық") - 0.2, b: q("Сіздің") },
      { k: "chip", ll: [66, 46.5], text: "СІЗДІҢ АУЫЛЫҢЫЗДА ҚАНДАЙ ӘҢГІМЕ АЙТЫЛАДЫ?", g: "pen", bg: K.white, size: 40, a: q("Сіздің"), b: E },
    ],
  };
};
