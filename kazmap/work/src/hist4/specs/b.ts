// KazMap №4 — sections 9–16 (Poland → France → Dunkirk/obstacle 1 → Battle of Britain/2 → Atlantic → Barbarossa/3 → USA/4 → Holocaust).
import { cues, Spec } from "../engine4";
import { F41, K, L, OB, OBT, PIC } from "./common";

// 9. Poland — Gleiwitz staged attack; 1 Sep; 3 Sep Britain & France declare war; 17 Sep Soviets; Warsaw 28 Sep; 6 Oct.
export const s09 = (): Spec => {
  const { q, S } = cues(9);
  return {
    sec: 9,
    shots: [[S, 17, 51.5, 20], [q("Мың"), 18.6, 50.4, 6], [q("Ертеңіне"), 18.5, 52, 16], [q("Бұл жолы"), 6, 51, 30], [q("Он жетінші"), 22, 52, 16], [q("Германия бір"), 10, 51, 34]],
    dates: [[S, "1939"], [q("Мың"), "31 ТАМЫЗ 1939"], [q("Ертеңіне"), "1 ҚЫРКҮЙЕК 1939"], [q("үшінші"), "3 ҚЫРКҮЙЕК 1939"], [q("Он жетінші"), "17 ҚЫРКҮЙЕК 1939"],
      [q("Жиырма"), "28 ҚЫРКҮЙЕК 1939"], [q("Соңғы"), "6 ҚАЗАН 1939"]],
    els: [
      { k: "reg", id: "de39", color: K.de, a: S },
      { k: "reg", id: "pl30", color: K.pl, a: S, b: q("Он жетінші") + 0.4 },
      { k: "reg", id: "ussr38", color: K.su, a: S },
      { k: "reg", id: "slov39", color: K.it, a: S, op: 0.75 },
      { k: "pulse", ll: L.gleiwitz, color: K.red, a: q("Глейвиц"), b: q("Ертеңіне") },
      { k: "plate", ll: L.gleiwitz, text: "ГЛЕЙВИЦ", side: "l", a: q("Глейвиц") + 0.2, b: q("Ертеңіне") },
      { k: "icon", ll: [18.9, 50.6], g: "radar", size: 58, label: "РАДИОСТАНЦИЯ", a: q("радиостанцияға"), b: q("Ертеңіне") },
      { k: "chip", ll: L.gleiwitz, text: "ЖАЛҒАН ШАБУЫЛ", bg: K.red, fg: "#fff", dy: 110, a: q("жалған"), b: q("Ертеңіне") },
      { k: "arrow", pts: [[14.5, 53.2], [17.5, 52.8], [20.0, 52.4]], color: K.de, width: 14, a: q("басып"), d: 1.4, b: q("Германия бір") },
      { k: "arrow", pts: [[18.6, 50.3], [20.0, 51.4], [20.8, 52.0]], color: K.de, width: 14, a: q("басып") + 0.2, d: 1.4, b: q("Германия бір") },
      { k: "arrow", pts: [[20.5, 54.0], [20.9, 52.6]], color: K.de, width: 12, a: q("басып") + 0.4, d: 1.0, b: q("Германия бір") },
      { k: "reg", id: "uk", color: K.uk, a: q("Британия"), flash: q("Британия") },
      { k: "reg", id: "fr", color: K.fr, a: q("Франция"), flash: q("Франция") },
      { k: "chip", ll: [1, 50], text: "СОҒЫС ЖАРИЯЛАНДЫ", bg: "#F6F6F6", a: q("жариялады"), b: q("Он жетінші") },
      { k: "chip", ll: [5, 48], text: "БІРАҚ ШАБУЫЛ ЖОҚ", g: "hourglass", bg: "#F6F6F6", a: q("бастамады") - 0.4, b: q("Он жетінші") },
      { k: "reg", id: "pl_w", color: K.occ, grow: [17, 52], gd: 1.8, a: q("Он жетінші") - 1.0 },
      { k: "reg", id: "pl_e", color: K.su, grow: [26, 52], gd: 1.6, a: q("шығыстан"), op: 0.85 },
      { k: "arrow", pts: [[28, 53.5], [25, 53.0], [23.6, 52.6]], color: K.su, width: 13, a: q("шығыстан") - 0.2, d: 1.2, b: q("Германия бір") },
      { k: "arrow", pts: [[28, 50], [25.5, 50.3], [24, 50.6]], color: K.su, width: 13, a: q("шығыстан"), d: 1.2, b: q("Германия бір") },
      { k: "pulse", ll: L.warsaw, color: K.gold, a: q("Варшава"), b: q("Германия бір") },
      { k: "chip", ll: [10.5, 51], text: "ЖЕҢІС? ЕНДІ БАТЫСПЕН СОҒЫС", bg: "#F6F6F6", dy: -110, a: q("Бірақ енді") },
    ],
  };
};

// 10. Fall of France — expected Belgium; tanks through the Ardennes; Meuse at Sedan; to the Channel; six weeks; occupation + Vichy.
export const s10 = (): Spec => {
  const { q, S } = cues(10);
  return {
    sec: 10,
    shots: [[S, 4.5, 50, 12], [q("Олар"), 3.2, 50.2, 9], [q("Бірінші"), 2.5, 47, 16], [q("Елдің"), 2.5, 46.8, 15], [q("Дәл"), 8, 51, 40]],
    dates: [[S, "10 МАМЫР 1940"], [q("Седан"), "13 МАМЫР 1940"], [q("Ла-Манш"), "20 МАМЫР 1940"], [q("тізе"), "22 МАУСЫМ 1940"], [q("Дәл"), "ЖАЗ 1940"]],
    els: [
      { k: "reg", id: "de39", color: K.de, a: S },
      { k: "reg", id: "fr", color: K.fr, a: S, b: q("Елдің") + 0.3 },
      { k: "reg", id: "low", color: "#E7C64A", a: S, b: q("Олар") },
      { k: "reg", id: "uk", color: K.uk, a: S },
      { k: "arrow", pts: [[0.5, 50.8], [2.8, 50.9], [4.4, 50.9]], color: K.uk, width: 13, a: q("Бельгия"), d: 1.0, b: q("Олар") + 0.5 },
      { k: "arrow", pts: [[6.4, 51.3], [5.2, 51.0], [4.6, 50.9]], color: K.de, width: 13, a: q("Бельгия") + 0.3, d: 1.0, b: q("Олар") + 0.5 },
      { k: "chip", ll: [4.3, 51.6], text: "КҮТІЛГЕН СОҚҚЫ", bg: "#F6F6F6", a: q("күтті"), b: q("Бірақ") + 1 },
      { k: "plate", ll: L.ardennes, text: "АРДЕНН", side: "t", a: q("Арденн") - 0.3, b: q("Бірінші") },
      { k: "icon", ll: [6.3, 50.1], g: "armor", color: K.de, size: 56, a: q("танктері"), to: [5.0, 49.75], mv: [q("Арденн"), q("Олар")], b: q("Олар") + 0.6 },
      { k: "reg", id: "low", color: K.occ, a: q("Олар") },
      { k: "arrow", pts: [[6.4, 50.0], [5.0, 49.72], [3.6, 49.9], [2.2, 50.2], [1.6, 50.2]], color: K.de, width: 18, a: q("Маас"), d: 2.6, b: q("Бірінші") + 0.4 },
      { k: "pulse", ll: L.sedan, color: K.red, a: q("Седан"), b: q("Ла-Манш") + 1 },
      { k: "plate", ll: L.sedan, text: "СЕДАН · МААС", side: "b", a: q("Седан") + 0.2, b: q("Бірінші") },
      { k: "chip", ll: [3.2, 50.9], text: "ҚОРШАУ", bg: K.red, fg: "#fff", dy: -70, a: q("қоршауда"), b: q("Бірінші") },
      { k: "big", text: "6 АПТА", sub: "1914–1918: төрт жыл — 1940: алты апта", a: q("алты"), b: q("Елдің") - 0.2, y: -290 },
      { k: "reg", id: "frocc", color: K.occ, a: q("Елдің") + 0.3 },
      { k: "reg", id: "vichy", color: K.vi, a: q("Виши") - 0.3 },
      { k: "pulse", ll: L.vichy, color: K.gold, a: q("Виши"), b: q("Дәл") },
      { k: "plate", ll: L.vichy, text: "ВИШИ", a: q("Виши") + 0.2, b: q("Дәл") },
      { k: "reg", id: "nord", color: K.occ, a: q("Дәл") },
      { k: "reg", id: "ussr38", color: K.su, a: q("Дәл"), op: 0.7 },
      { k: "reg", id: "it38", color: K.it, a: q("Дәл"), op: 0.85 },
      { k: "chip", ll: [10.5, 51], text: "ЕҢ ЖАҚЫН СӘТ", bg: K.gold, dy: -120, a: q("ең жақын") },
      { k: "pulse", ll: L.london, color: K.gold, a: q("Тек") },
      { k: "chip", ll: L.london, text: "?", dx: -60, dy: -60, bg: "#F6F6F6", a: q("берілмей") },
    ],
  };
};

// 11. Dunkirk — 1000+ vessels, 300 000+ saved; Churchill refuses; 33 km of water + the Royal Navy → obstacle 1.
export const s11 = (): Spec => {
  const { q, S } = cues(11);
  return {
    sec: 11,
    shots: [[S, 1.5, 51.2, 7], [q("Армия қару"), 0.6, 51.2, 8], [q("Енді"), 0.5, 50.8, 12], [q("Міне"), 0.5, 51.5, 22]],
    dates: [[S, "МАМЫР 1940"], [q("Мың"), "26.05 — 04.06.1940"]],
    els: [
      { k: "reg", id: "uk", color: K.uk, a: S },
      { k: "reg", id: "frocc", color: K.occ, a: S },
      { k: "reg", id: "low", color: K.occ, a: S },
      { k: "reg", id: "de39", color: K.de, a: S },
      { k: "pulse", ll: L.dunkirk, color: K.gold, a: q("Дюнкерк"), b: q("Армия қару") },
      { k: "plate", ll: L.dunkirk, text: "ДЮНКЕРК", side: "b", a: q("Дюнкерк") + 0.2, b: q("Енді") },
      { k: "arrow", pts: [[3.6, 50.4], [2.9, 50.8]], color: K.de, width: 12, a: q("қысылды") - 0.4, d: 0.8, b: q("Армия қару") },
      { k: "arrow", pts: [[1.7, 50.4], [2.1, 50.85]], color: K.de, width: 12, a: q("қысылды") - 0.2, d: 0.8, b: q("Армия қару") },
      { k: "route", pts: [[2.38, 51.1], [1.9, 51.2], [1.4, 51.15]], color: "#fff", a: q("мыңнан"), d: 1.2, b: q("Енді") },
      { k: "route", pts: [[2.3, 51.12], [1.8, 51.35], [1.35, 51.35]], color: "#fff", a: q("мыңнан") + 0.3, d: 1.2, b: q("Енді") },
      { k: "icon", ll: [1.95, 51.25], g: "ship", size: 50, a: q("әскери кемелер"), b: q("Енді"), bob: true },
      { k: "icon", ll: [1.7, 51.05], g: "ship", size: 42, color: "#C98A3A", a: q("балықшы"), b: q("Енді"), bob: true },
      { k: "icon", ll: [1.55, 51.38], g: "ship", size: 42, color: "#ddd", a: q("яхталар"), b: q("Енді"), bob: true },
      { k: "big", text: "1 000+  →  300 000+", sub: "кеме — құтқарылған солдат", a: q("үш жүз"), b: q("Армия қару") + 0.6, y: -300 },
      { k: "card", pic: PIC.churchill, name: "Уинстон Черчилль", years: "1874 — 1965", sub: "Британия премьер-министрі", side: "l", a: q("Уинстон") - 0.2, b: q("Енді") + 1 },
      { k: "chip", ll: L.london, text: "БЕЙБІТ КЕЛІСІМ? ЖОҚ", bg: "#F6F6F6", dy: -70, a: q("бас тартты") - 0.3, b: q("Енді") + 0.5 },
      { k: "route", pts: [[1.85, 50.95], [1.35, 51.1]], color: K.gold, a: q("отыз"), d: 0.6, b: q("Міне") },
      { k: "chip", ll: [1.6, 51.03], text: "33 ШАҚЫРЫМ", dy: 60, a: q("отыз"), b: q("Міне") + 0.4 },
      { k: "icon", ll: [-0.5, 50.5], g: "fleet", color: K.uk, size: 76, label: "КОРОЛЬДІК ФЛОТ", a: q("үлкен флот"), b: q("Неміс армиясы") + 2 },
      { k: "reasons", items: OB, lit: 1, on: q("бірінші кедергі"), title: OBT, a: q("Міне") },
      { k: "icon", ll: [5.5, 50.6], g: "armor", color: K.de, size: 54, a: q("құрлықта"), b: q("теңізде ол") + 1.5 },
    ],
  };
};

// 12. Battle of Britain — radar chain + observers; airfields; 312 killed on the ground; ~2000 fighters built; 1/5 foreign, 13 nations; Blitz; postponed → obstacle 2.
export const s12 = (): Spec => {
  const { q, S } = cues(12);
  const RAD: [number, number][] = [[1.4, 51.2], [1.0, 50.85], [0.3, 50.8], [-0.6, 50.8], [-1.6, 50.6], [1.7, 52.6], [1.4, 53.2], [0.1, 53.8], [-1.0, 54.6]];
  return {
    sec: 12,
    shots: [[S, 0, 51.5, 14], [q("Бірақ"), 0.2, 51.8, 9], [q("Әуежайлардың"), -0.6, 51.6, 7], [q("Британ ұшқыштарының"), 4, 52, 30], [q("Содан"), -0.12, 51.5, 6], [q("Күзде"), 1, 51.5, 16]],
    dates: [[S, "ШІЛДЕ 1940"], [q("Әуежайлардың"), "ТАМЫЗ 1940"], [q("Содан"), "ҚЫРКҮЙЕК 1940"], [q("Күзде"), "ҚАЗАН 1940"]],
    els: [
      { k: "reg", id: "uk", color: K.uk, a: S },
      { k: "reg", id: "frocc", color: K.occ, a: S },
      { k: "reg", id: "low", color: K.occ, a: S },
      { k: "reg", id: "de39", color: K.de, a: S },
      { k: "arrow", pts: [[2.6, 50.5], [1.4, 51.0], [0.2, 51.3]], color: K.de, width: 11, a: q("Неміс ұшақтары"), d: 1.0, b: q("Бірақ") + 1 },
      { k: "arrow", pts: [[3.8, 51.3], [1.8, 51.6], [0.4, 51.6]], color: K.de, width: 11, a: q("Неміс ұшақтары") + 0.2, d: 1.0, b: q("Бірақ") + 1 },
      { k: "icon", ll: [2.2, 50.8], g: "plane", color: K.de, size: 48, a: q("Неміс ұшақтары") + 0.4, to: [0.6, 51.2], mv: [q("Неміс ұшақтары") + 0.4, q("Бірақ")], b: q("Бірақ") + 1 },
      ...RAD.map((ll, i) => ({ k: "icon" as const, ll, g: "radar" as const, size: 40, a: q("радар.") + i * 0.12, b: q("Британ ұшқыштарының") })),
      { k: "chip", ll: [-1.6, 52.6], text: "РАДАР", g: "radar", bg: K.gold, a: q("радар.") + 0.2, b: q("Әуежайлардың") },
      { k: "pip", pic: PIC.radar, cap: "«Чейн Хоум» радар станциясы", a: q("станциялары"), b: q("Әуежайлардың") },
      { k: "route", pts: [[-0.4, 51.4], [0.6, 51.3], [1.5, 51.1]], color: K.uk, a: q("көкке"), d: 1.0, b: q("Әуежайлардың") + 0.5 },
      { k: "icon", ll: [0.03, 51.33], g: "fire", size: 44, a: q("Әуежайлардың"), b: q("Британ ұшқыштарының") },
      { k: "icon", ll: [-0.42, 51.47], g: "fire", size: 40, a: q("Әуежайлардың") + 0.3, b: q("Британ ұшқыштарының") },
      { k: "big", text: "312", sub: "жерде қаза тапқан әскери қызметкер", a: q("үш жүз"), b: q("Осы") - 0.2, y: -300 },
      { k: "icon", ll: [-1.9, 52.5], g: "factory", size: 60, color: "#ddd", label: "≈ 2 000 ИСТРЕБИТЕЛЬ", a: q("екі мыңға"), b: q("Британ ұшқыштарының") + 0.4 },
      { k: "big", text: "1 / 5", sub: "ұшқыштар — он үш елден", a: q("бестен"), b: q("Содан") - 0.2, y: -300 },
      { k: "chip", ll: [-3, 53.5], text: "ПОЛЯКТАР · ЧЕХТАР · КАНАДАЛЫҚТАР · ЖАҢА ЗЕЛАНДИЯЛЫҚТАР", size: 24, bg: "#F6F6F6", a: q("поляктар"), b: q("Содан") },
      { k: "icon", ll: [-0.12, 51.6], g: "fire", size: 66, a: q("Лондон"), b: q("Күзде") + 0.6, bob: true },
      { k: "chip", ll: [-0.12, 51.5], text: "БЛИЦ: ТҮНГІ БОМБАЛАУ", bg: "#F6F6F6", dy: 100, a: q("түн сайын"), b: q("Күзде") },
      { k: "chip", ll: [1.5, 50.3], text: "БАСЫП КІРУ ЖОҚ", bg: K.red, fg: "#fff", a: q("шегерді") - 0.5, b: q("Екінші") + 0.5 },
      { k: "reasons", items: OB, lit: 2, on: q("Екінші"), title: OBT, a: q("Екінші") - 0.3 },
    ],
  };
};

// 13. Atlantic — U-boat wolf packs vs convoys; Bletchley Park & Enigma; May 1943 U-boats withdrawn; the American flow grows.
export const s13 = (): Spec => {
  const { q, S } = cues(13);
  return {
    sec: 13,
    shots: [[S, -18, 52, 58], [q("Британдықтар"), -22, 53, 50], [q("Ал Блетчли"), -0.74, 52.0, 9], [q("Соғыс бірнеше"), -20, 52, 56], [q("Ал бұл"), -20, 50, 64]],
    dates: [[S, "1940 — 1943"], [q("Ақыры"), "МАМЫР 1943"]],
    els: [
      { k: "reg", id: "uk", color: K.uk, a: S },
      { k: "reg", id: "ie", color: K.neu, a: S, op: 0.5 },
      { k: "reg", id: "frocc", color: K.occ, a: S },
      { k: "reg", id: "nord", color: K.occ, a: S },
      { k: "reg", id: "de39", color: K.de, a: S },
      { k: "route", pts: [[-46, 47], [-35, 52], [-22, 56], [-12, 56.5], [-5, 55.3]], color: "#fff", a: q("Арал"), d: 2.4 },
      { k: "chip", ll: [-30, 54.5], text: "АЗЫҚ · ЖАНАРМАЙ", bg: "#F6F6F6", a: q("азық-түлік"), b: q("Неміс") + 1 },
      { k: "icon", ll: [-29, 51], g: "sub", color: K.de, size: 54, a: q("сүңгуір"), b: q("Ал Блетчли") },
      { k: "icon", ll: [-24, 54.5], g: "sub", color: K.de, size: 54, a: q("сүңгуір") + 0.2, b: q("Ал Блетчли") },
      { k: "icon", ll: [-35, 55.5], g: "sub", color: K.de, size: 54, a: q("сүңгуір") + 0.4, b: q("Ал Блетчли") },
      { k: "icon", ll: [-19, 53], g: "fire", size: 46, a: q("батырды"), b: q("Ал Блетчли") },
      { k: "icon", ll: [-32, 52.6], g: "fire", size: 40, a: q("батырды") + 0.3, b: q("Ал Блетчли") },
      { k: "chip", ll: [-25, 49], text: "МЫҢДАҒАН КЕМЕ", bg: "#F6F6F6", a: q("Мыңдаған"), b: q("Британдықтар") + 1 },
      { k: "icon", ll: [-27, 55], g: "fleet", color: K.uk, size: 70, label: "КЕРУЕН", a: q("керуенге"), to: [-14, 56], mv: [q("керуенге"), q("Ал Блетчли")], b: q("Ал Блетчли") },
      { k: "pip", pic: PIC.convoy, cap: "Атлант керуені, 1941", a: q("қорғап"), b: q("Ал Блетчли") + 0.4 },
      { k: "pulse", ll: L.bletchley, color: K.gold, a: q("Блетчли"), b: q("Соғыс бірнеше") },
      { k: "plate", ll: L.bletchley, text: "БЛЕТЧЛИ-ПАРК", a: q("Блетчли") + 0.2, b: q("Соғыс бірнеше") },
      { k: "chip", ll: L.bletchley, text: "«ЭНИГМА» ШИФРЫ АШЫЛДЫ", dy: 100, bg: K.gold, a: q("Энигма"), b: q("Соғыс бірнеше") },
      { k: "icon", ll: [-29, 51], g: "sub", color: K.de, size: 54, a: q("шығын"), b: q("кері") + 0.6 },
      { k: "x", ll: [-29, 51], size: 80, a: q("кері"), b: q("Мұхит жолы") + 1 },
      { k: "chip", ll: [-24, 47], text: "«ҚАРА МАМЫР»", bg: K.red, fg: "#fff", a: q("Атлантиканың"), b: q("Ал бұл") },
      { k: "route", pts: [[-46, 44], [-34, 47], [-20, 50], [-10, 51], [-5, 51.6]], color: K.us, a: q("Америкадан"), d: 2.0 },
      { k: "route", pts: [[-46, 41], [-35, 43.5], [-22, 46.5], [-10, 48.8], [-4.5, 49.6]], color: K.us, a: q("Америкадан") + 0.4, d: 2.0 },
      { k: "chip", ll: [-38, 46], text: "АҚШ-ТАН", g: "factory", bg: "#F6F6F6", a: q("Америкадан") + 0.3 },
    ],
  };
};

// 14. Barbarossa — 22 June 1941; 650k Finns & Romanians; no winter kit; Hunger Plan; USSR holds; factories east incl. Kazakhstan; stopped before Moscow → obstacle 3.
export const s14 = (): Spec => {
  const { q, S } = cues(14);
  return {
    sec: 14,
    shots: [[S, 22, 51, 40], [q("Шабуылға"), 27, 51, 34], [q("Неміс басшылары"), 32, 53, 30], [q("Жүздеген"), 52, 52, 66], [q("Желтоқсанда"), 36, 55, 22], [q("Үшінші"), 40, 52, 70]],
    dates: [[S, "1941"], [q("Мың"), "22 МАУСЫМ 1941"], [q("Жүздеген"), "1941 — 1942"], [q("Желтоқсанда"), "5 ЖЕЛТОҚСАН 1941"]],
    els: [
      { k: "reg", id: "ussr41", color: K.su, a: S },
      { k: "reg", id: "de41", color: K.de, a: S },
      { k: "reg", id: "occ41", color: K.occ, a: S },
      { k: "reg", id: "ax41", color: K.it, a: S, op: 0.85 },
      { k: "reg", id: "kz", color: K.kz, a: S },
      { k: "pulse", ll: L.london, color: K.uk, a: S + 0.2, b: q("Мың") },
      { k: "chip", ll: [8, 54], text: "БРИТАНИЯ ӘЛІ СОҒЫСЫП ЖАТЫР", bg: "#F6F6F6", a: q("жеңбей"), b: q("Мың") + 1 },
      { k: "arrow", pts: [[22.8, 55.6], [26, 57.2], [29.5, 59.3]], color: K.de, a: q("Кеңес Одағына") - 0.3, d: 1.2, b: q("Неміс басшылары") },
      { k: "arrow", pts: [[23.9, 53.1], [28.5, 54.0], [33, 54.8]], color: K.de, a: q("Кеңес Одағына") - 0.1, d: 1.2, b: q("Неміс басшылары") },
      { k: "arrow", pts: [[24.2, 50.6], [27.6, 50.3], [30.2, 50.4]], color: K.de, a: q("Кеңес Одағына") + 0.1, d: 1.2, b: q("Неміс басшылары") },
      { k: "reg", id: "fi38", color: K.it, a: q("фин"), flash: q("фин") },
      { k: "reg", id: "ro38", color: K.it, a: q("румын"), flash: q("румын") },
      { k: "big", text: "650 000", sub: "фин және румын солдаты", a: q("алты жүз"), b: q("Неміс басшылары") - 0.2, y: -300 },
      { k: "icon", ll: [33, 57], g: "snow", size: 66, label: "ҚЫСҚЫ КИІМ ЖОҚ", a: q("қысқы"), b: q("Ал басып") + 0.5 },
      { k: "reg", id: "occ_d41", color: K.occ, grow: [24, 53], gd: 2.4, a: q("Ал басып") },
      { k: "icon", ll: [31, 51.5], g: "bread", size: 62, label: "«АШТЫҚ ЖОСПАРЫ»", a: q("Аштық"), b: q("Неміс әскерлері") + 0.6 },
      { k: "chip", ll: [31, 49.6], text: "ОНДАҒАН МИЛЛИОН АДАМ", bg: K.red, fg: "#fff", a: q("ондаған"), b: q("Неміс әскерлері") + 0.6 },
      { k: "front", pts: F41, a: q("Неміс әскерлері"), d: 2.0 },
      { k: "chip", ll: [44, 56], text: "ҚҰЛАМАДЫ", bg: K.gold, a: q("құламады"), b: q("Желтоқсанда") },
      { k: "route", pts: [[34, 54], [44, 54.5], [56, 55], [61, 56.5]], color: K.gold, a: q("Жүздеген"), d: 1.6 },
      { k: "route", pts: [[34, 52], [45, 51], [58, 49.5], [70, 47.5], [76.5, 44]], color: K.gold, a: q("Қазақстанға") - 0.6, d: 2.0 },
      { k: "icon", ll: [61, 56.84], g: "factory", size: 54, color: "#ddd", a: q("шығысқа"), b: q("Желтоқсанда") },
      { k: "icon", ll: [73, 49.8], g: "factory", size: 54, color: "#ddd", a: q("Қазақстанға"), b: q("Желтоқсанда") },
      { k: "icon", ll: [69.6, 42.32], g: "factory", size: 46, color: "#ddd", a: q("Қазақстанға") + 0.2, b: q("Желтоқсанда") },
      { k: "chip", ll: [69, 46.5], text: "ҚАЗАҚСТАН: 200+ КӘСІПОРЫН", bg: "#F6F6F6", a: q("Қазақстанға") + 0.4, b: q("Желтоқсанда") },
      { k: "x", ll: [35.6, 55.7], size: 80, a: q("тоқтады") },
      { k: "pulse", ll: L.moscow, color: K.su, a: q("Мәскеу"), b: q("Үшінші") + 2 },
      { k: "reasons", items: OB, lit: 3, on: q("Үшінші"), title: OBT, a: q("Үшінші") - 0.3 },
    ],
  };
};

// 15. War on America — Pearl Harbor 7 Dec; 11 Dec Hitler declares war; ~300k planes, 80k+ tanks; twice Germany's output; Lend-Lease → obstacle 4.
export const s15 = (): Spec => {
  const { q, S } = cues(15);
  return {
    sec: 15,
    shots: [[S, -20, 48, 80], [q("Төрт"), 0, 50, 86], [q("Американың"), 8, 55, 110], [q("Төртінші"), 0, 50, 90]],
    dates: [[S, "7 ЖЕЛТОҚСАН 1941"], [q("Төрт"), "11 ЖЕЛТОҚСАН 1941"], [q("Соғыс жылдары"), "1941 — 1945"]],
    els: [
      { k: "reg", id: "ussr41", color: K.su, a: S },
      { k: "reg", id: "occ_d41", color: K.occ, a: S },
      { k: "reg", id: "de41", color: K.de, a: S },
      { k: "reg", id: "occ41", color: K.occ, a: S },
      { k: "reg", id: "uk", color: K.uk, a: S },
      { k: "pip", pic: PIC.arizona, cap: "Перл-Харбор, 7 желтоқсан 1941", big: true, a: q("Перл-Харбордағы") - 0.3, b: q("Төрт") + 0.2 },
      { k: "card", pic: PIC.fdr, name: "Франклин Рузвельт", years: "1882 — 1945", sub: "АҚШ президенті", side: "l", a: q("Америка Құрама"), b: q("Енді") + 1 },
      { k: "card", pic: PIC.hitler, name: "Адольф Гитлер", years: "11.12.1941", sub: "АҚШ-қа соғыс жариялады", side: "r", a: q("Гитлер") - 0.2, b: q("Енді") },
      { k: "chip", ll: [-30, 46], text: "МӘЖБҮРЛЕГЕН ЖОҚ", bg: K.red, fg: "#fff", a: q("мәжбүрлеген") - 0.4, b: q("Енді") + 0.4 },
      { k: "chip", ll: [-36, 44], text: "АҚШ", g: "factory", bg: K.gold, size: 40, a: q("өнеркәсіп") - 0.5 },
      { k: "big", text: "≈ 300 000", sub: "американ ұшағы", a: q("үш жүз"), b: q("сексен") - 0.1, y: -300 },
      { k: "big", text: "80 000+", sub: "американ танкі", a: q("сексен"), b: q("Тек") - 0.1, y: -300 },
      { k: "big", text: "× 2", sub: "бір жылда — бүкіл Германиядан екі есе көп ұшақ", a: q("Тек"), b: q("Американың") - 0.1, y: -300 },
      { k: "route", pts: [[-45, 43], [-30, 46], [-15, 49.5], [-5.5, 51]], color: K.us, a: q("Британияға"), d: 1.8 },
      { k: "route", pts: [[-45, 50], [-25, 62], [0, 69], [20, 72], [33, 69]], color: K.us, a: q("Кеңес Одағына") - 0.2, d: 2.4 },
      { k: "plate", ll: [33.08, 68.97], text: "МУРМАНСК", a: q("Кеңес Одағына") + 1.2 },
      { k: "route", pts: [[50, 30], [51, 36], [49.6, 40.4], [49.5, 44]], color: K.us, a: q("Кеңес Одағына") + 0.4, d: 1.8 },
      { k: "chip", ll: [50, 33], text: "ИРАН АРҚЫЛЫ", bg: "#F6F6F6", a: q("Кеңес Одағына") + 1.4 },
      { k: "reasons", items: OB, lit: 4, on: q("Төртінші"), title: OBT, a: q("Төртінші") - 0.3 },
      { k: "chip", ll: [10.5, 51], text: "1918 ҚАЙТАЛАНДЫ", bg: "#F6F6F6", dy: 160, a: q("сценарий") },
    ],
  };
};

// 16. Holocaust — shootings in occupied USSR 1941; 1942 deportations to Auschwitz, Treblinka; state ministries; Warsaw ghetto archive; Dawid Samoszul (9); 6 million.
export const s16 = (): Spec => {
  const { q, S } = cues(16);
  return {
    sec: 16,
    shots: [[S, 24, 52, 34], [q("Мың тоғыз жүз қырық екінші"), 14, 50, 36], [q("Бұл жұмысқа"), 13.4, 52.5, 10], [q("Варшава"), 21.0, 52.2, 6], [q("Треблинкада"), 22.0, 52.6, 6], [q("Барлығы"), 16, 51, 34]],
    dates: [[S, "1941"], [q("Мың тоғыз жүз қырық екінші"), "1942"], [q("Барлығы"), "1941 — 1945"]],
    els: [
      { k: "reg", id: "ussr41", color: K.su, a: S, op: 0.75 },
      { k: "reg", id: "occ_d41", color: K.occ, a: S, op: 0.75 },
      { k: "reg", id: "de41", color: K.de, a: S, op: 0.75 },
      { k: "reg", id: "occ41", color: K.occ, a: S, op: 0.75 },
      { k: "dim", a: S + 0.2 },
      { k: "chip", ll: [28, 51], text: "ЖАППАЙ АТУ", bg: "#F6F6F6", a: q("арнайы топтар"), b: q("Мың тоғыз жүз қырық екінші") },
      { k: "pulse", ll: L.ausch, color: "#ddd", a: q("Освенцим"), b: q("Барлығы") + 2 },
      { k: "plate", ll: L.ausch, text: "ОСВЕНЦИМ", side: "b", a: q("Освенцим") + 0.2, b: q("Бұл жұмысқа") },
      { k: "pulse", ll: L.trebl, color: "#ddd", a: q("Треблинка"), b: q("Барлығы") + 2 },
      { k: "plate", ll: L.trebl, text: "ТРЕБЛИНКА", a: q("Треблинка") + 0.2, b: q("Бұл жұмысқа") },
      { k: "route", pts: [[2.35, 48.86], [8, 50], [14, 50.4], [19.2, 50.03]], color: "#ddd", a: q("пойыздармен"), d: 2.0, b: q("Бұл жұмысқа") + 0.5 },
      { k: "route", pts: [[4.9, 52.37], [10, 52.3], [16, 51.4], [19.2, 50.1]], color: "#ddd", a: q("пойыздармен") + 0.3, d: 2.0, b: q("Бұл жұмысқа") + 0.5 },
      { k: "route", pts: [[23.4, 38.0], [22, 43], [20.5, 47], [19.2, 50.0]], color: "#ddd", a: q("пойыздармен") + 0.6, d: 2.0, b: q("Бұл жұмысқа") + 0.5 },
      { k: "route", pts: [[21.0, 52.23], [22.05, 52.6]], color: "#ddd", a: q("Треблинка") + 0.4, d: 1.0, b: q("Бұл жұмысқа") + 0.5 },
      { k: "icon", ll: [12.4, 52.9], g: "shield", color: "#555", size: 52, label: "ҚАУІПСІЗДІК ҚЫЗМЕТІ", a: q("қауіпсіздік"), b: q("Варшава") },
      { k: "icon", ll: [14.6, 52.1], g: "rail", color: "#888", size: 52, label: "КӨЛІК МИНИСТРЛІГІ", a: q("көлік"), b: q("Варшава") },
      { k: "icon", ll: [12.8, 51.6], g: "scroll", size: 52, label: "СЫРТҚЫ ІСТЕР", a: q("сыртқы"), b: q("Варшава") },
      { k: "plate", ll: L.warsaw, text: "ВАРШАВА ГЕТТОСЫ", a: q("Варшава"), b: q("Треблинкада") },
      { k: "icon", ll: [20.8, 52.33], g: "scroll", size: 62, label: "ЖАСЫРЫН МҰРАҒАТ", a: q("мұрағатқа"), b: q("Треблинкада") },
      { k: "chip", ll: L.warsaw, text: "ЖЕРГЕ КӨМІЛДІ — СОҒЫСТАН КЕЙІН ТАБЫЛДЫ", dy: 110, size: 26, bg: "#F6F6F6", a: q("көміп"), b: q("Треблинкада") },
      { k: "card", pic: { src: "" }, name: "Давид Самошул", years: "9 жас", sub: "Треблинкада қаза тапты", side: "l", a: q("Давид") - 0.3, b: q("Барлығы") + 0.4 },
      { k: "icon", ll: [22.05, 52.75], g: "candle", size: 60, a: q("Треблинкада") + 0.4, b: q("Барлығы") + 2 },
      { k: "big", text: "6 000 000", sub: "еврей өлтірілді", color: "#fff", a: q("алты"), y: -260 },
    ],
  };
};
