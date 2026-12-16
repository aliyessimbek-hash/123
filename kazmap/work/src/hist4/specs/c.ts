// KazMap №4 — sections 17–24 (oil/5 → El Alamein → Stalingrad → recap & 1943 → 1944 → 1945 → how close? → end).
import { cues, Spec } from "../engine4";
import { F42, F43, F44, K, L, OB, OBT, PIC } from "./common";

const base42 = (a: number, b?: number) => [
  { k: "reg" as const, id: "ussr41", color: K.su, a, b },
  { k: "reg" as const, id: "occ_n42", color: K.occ, a, b },
  { k: "reg" as const, id: "de41", color: K.de, a, b },
  { k: "reg" as const, id: "occ41", color: K.occ, a, b },
  { k: "reg" as const, id: "ax41", color: K.it, a, b, op: 0.85 },
  { k: "reg" as const, id: "kz", color: K.kz, a, b },
];

// 17. Caucasus & oil — summer 1942; Maikop, Elbrus; Stalingrad; West Kazakhstan under martial law; Emba oil; no Grozny/Baku → obstacle 5.
export const s17 = (): Spec => {
  const { q, S } = cues(17);
  return {
    sec: 17,
    shots: [[S, 40, 48, 30], [q("Неміс бөлімдері"), 42, 44.5, 16], [q("Бір бөлігі"), 45, 48.5, 16], [q("Соғыс"), 50, 48.5, 20], [q("Бірақ"), 46, 43, 18], [q("Бесінші"), 44, 47, 40]],
    dates: [[S, "ЖАЗ 1942"], [q("Майкопқа"), "ТАМЫЗ 1942"], [q("Бір бөлігі"), "ҚЫРКҮЙЕК 1942"]],
    els: [
      { k: "reg", id: "ussr41", color: K.su, a: S },
      { k: "reg", id: "occ_d41", color: K.occ, a: S, b: q("Неміс бөлімдері") + 1 },
      { k: "reg", id: "de41", color: K.de, a: S },
      { k: "reg", id: "occ41", color: K.occ, a: S },
      { k: "reg", id: "ax41", color: K.it, a: S, op: 0.85 },
      { k: "reg", id: "kz", color: K.kz, a: S },
      { k: "icon", ll: [44.5, 45.0], g: "oil", size: 70, label: "КАВКАЗ МҰНАЙЫ", a: q("мұнай"), b: q("Неміс бөлімдері") + 0.5 },
      { k: "icon", ll: [33, 50.5], g: "armor", color: K.de, size: 52, label: "ЖАНАРМАЙ ТАПШЫ", a: q("тапшылығын"), b: q("Неміс бөлімдері") },
      { k: "reg", id: "occ_n42", color: K.occ, grow: [38, 48], gd: 2.6, a: q("Неміс бөлімдері") - 0.6 },
      { k: "arrow", pts: [[39.7, 47.2], [40.2, 45.6], [40.1, 44.7]], color: K.de, a: q("Майкопқа") - 0.5, d: 1.2, b: q("Бірақ") + 2 },
      { k: "pulse", ll: L.maikop, color: K.red, a: q("Майкопқа"), b: q("Соғыс") },
      { k: "plate", ll: L.maikop, text: "МАЙКОП", side: "l", a: q("Майкопқа") + 0.2, b: q("Соғыс") },
      { k: "icon", ll: L.elbrus, g: "flag", color: K.de, size: 54, a: q("Эльбрус"), b: q("Соғыс") },
      { k: "plate", ll: L.elbrus, text: "ЭЛЬБРУС", side: "b", a: q("Эльбрус") + 0.2, b: q("Соғыс") },
      { k: "arrow", pts: [[39.7, 48.0], [42.0, 48.5], [44.2, 48.7]], color: K.de, a: q("Еділге") - 0.3, d: 1.2, b: q("Бесінші") },
      { k: "pulse", ll: L.stal, color: K.red, a: q("Сталинградқа"), b: q("Бесінші") },
      { k: "reg", id: "kz", color: K.kz, a: q("Қазақстанның"), flash: q("Қазақстанның") + 0.2 },
      { k: "plate", ll: L.uralsk, text: "БАТЫС ҚАЗАҚСТАН", a: q("Батыс"), b: q("Бірақ") },
      { k: "chip", ll: [50, 50], text: "ӘСКЕРИ ЖАҒДАЙ", bg: K.red, fg: "#fff", a: q("әскери жағдай"), b: q("Бірақ") },
      { k: "icon", ll: [47.0, 48.4], g: "plane", color: K.de, size: 46, a: q("ұшақтары"), to: [48.8, 49.0], mv: [q("ұшақтары"), q("Ал Ембі")], b: q("Ал Ембі") + 0.6 },
      { k: "icon", ll: L.emba, g: "oil", size: 58, label: "ЕМБІ МҰНАЙЫ", a: q("Ембі"), b: q("Бесінші") },
      { k: "route", pts: [[53.3, 47.3], [51.9, 47.1], [48.0, 46.4], [45.5, 48.0], [44.6, 48.6]], color: K.gold, a: q("майданға"), d: 1.6, b: q("Бесінші") },
      { k: "pulse", ll: L.grozny, color: K.gold, a: q("Грозный"), b: q("Бесінші") },
      { k: "plate", ll: L.grozny, text: "ГРОЗНЫЙ", side: "b", a: q("Грозный") + 0.1, b: q("Бесінші") },
      { k: "plate", ll: L.baku, text: "БАКУ", side: "b", a: q("Баку") + 0.1, b: q("Бесінші") },
      { k: "icon", ll: [49.87, 41.0], g: "oil", size: 52, a: q("Баку"), b: q("Бесінші") },
      { k: "front", pts: F42, a: q("жете алмады") - 0.4, d: 1.4 },
      { k: "x", ll: [44.9, 43.9], size: 76, a: q("жете алмады") },
      { k: "reasons", items: OB, lit: 5, on: q("Бесінші"), title: OBT, a: q("Бесінші") - 0.3 },
    ],
  };
};

// 18. El Alamein — Rommel toward Suez; bottleneck between sea and Qattara; 23 Oct–4 Nov; Montgomery; Rommel retreats; 8 Nov Torch.
export const s18 = (): Spec => {
  const { q, S } = cues(18);
  return {
    sec: 18,
    shots: [[S, 22, 31, 30], [q("Бірақ"), 28.6, 30.4, 8], [q("Мың"), 28.4, 30.8, 9], [q("Бірақ төрт"), 6, 33, 42], [q("Африкадағы"), 14, 32, 36]],
    dates: [[S, "ЖАЗ 1942"], [q("Мың"), "23.10 — 04.11.1942"], [q("сегізінші"), "8 ҚАРАША 1942"]],
    els: [
      { k: "reg", id: "libya", color: K.it, a: S, op: 0.85 },
      { k: "reg", id: "ax_eg42", color: K.occ, a: S, b: q("шегінді") + 0.6 },
      { k: "reg", id: "egypt", color: K.uk, a: S, op: 0.7 },
      { k: "reg", id: "it38", color: K.it, a: S, op: 0.85 },
      { k: "reg", id: "nafr", color: K.vi, a: S, b: q("сегізінші") + 1, op: 0.8 },
      { k: "card", pic: PIC.rommel, name: "Эрвин Роммель", years: "1891 — 1944", sub: "Африкадағы неміс-итальян әскері", side: "l", a: q("Эрвин") - 0.2, b: q("Бірақ") },
      { k: "arrow", pts: [[24, 32], [27.2, 31.3], [28.9, 30.85]], color: K.de, a: q("Мысырға"), d: 1.4, b: q("Бірақ") + 1 },
      { k: "pulse", ll: L.suez, color: K.gold, a: q("Суэц"), b: q("Бірақ") },
      { k: "plate", ll: L.suez, text: "СУЭЦ", a: q("Суэц") + 0.2, b: q("Бірақ") },
      { k: "icon", ll: [34.5, 31.0], g: "oil", size: 58, label: "ТАЯУ ШЫҒЫС", a: q("мұнайға"), b: q("Бірақ") + 0.5 },
      { k: "pulse", ll: L.alamein, color: K.red, a: q("Эль-Аламейн"), b: q("Бірақ төрт") },
      { k: "plate", ll: L.alamein, text: "ЭЛЬ-АЛАМЕЙН", side: "t", a: q("Эль-Аламейн") + 0.2, b: q("Бірақ төрт") },
      { k: "icon", ll: [28.6, 31.4], g: "sea", size: 50, label: "ТЕҢІЗ", a: q("теңіз"), b: q("Мың") },
      { k: "plate", ll: L.qattara, text: "КАТТАРА ОЙПАТЫ", side: "b", a: q("Каттара"), b: q("Бірақ төрт") },
      { k: "route", pts: [[28.95, 30.85], [28.6, 30.2], [28.2, 29.6]], color: K.gold, a: q("тарылды"), d: 1.0, b: q("Мың") + 1 },
      { k: "card", pic: PIC.monty, name: "Бернард Монтгомери", years: "1887 — 1976", sub: "британ 8-армиясының қолбасшысы", side: "r", a: q("Бернард") - 0.2, b: q("Жанармайы") + 0.5 },
      { k: "arrow", pts: [[29.5, 30.8], [28.6, 30.85], [27.6, 31.1]], color: K.uk, width: 18, a: q("шабуыл"), d: 1.2, b: q("Бірақ төрт") },
      { k: "icon", ll: [27.0, 30.4], g: "oil", size: 46, label: "ЖАНАРМАЙ ЖОҚ", a: q("Жанармайы"), b: q("Монтгомери сақ") + 1 },
      { k: "arrow", pts: [[28.2, 31.0], [26.0, 31.5], [24.3, 32.0]], color: K.de, width: 12, a: q("шегінді"), d: 1.2, b: q("Бірақ төрт") },
      { k: "chip", ll: [27, 32.4], text: "ТОЛЫҚ ҚУЫЛМАДЫ", g: "hourglass", bg: "#F6F6F6", a: q("сақ"), b: q("Бірақ төрт") },
      { k: "route", pts: [[-30, 38], [-15, 36], [-8, 34]], color: K.us, a: q("америкалық"), d: 1.4, b: q("Африкадағы") + 1 },
      { k: "route", pts: [[-6, 38.5], [-2, 37], [-0.6, 35.8]], color: K.uk, a: q("британдық"), d: 1.2, b: q("Африкадағы") + 1 },
      { k: "route", pts: [[0, 39], [2.5, 37.6], [3.06, 36.8]], color: K.uk, a: q("британдық") + 0.3, d: 1.2, b: q("Африкадағы") + 1 },
      { k: "plate", ll: L.casa, text: "КАСАБЛАНКА", side: "b", a: q("Марокко"), b: q("Африкадағы") + 1 },
      { k: "plate", ll: L.algiers, text: "АЛЖИР", a: q("Алжир"), b: q("Африкадағы") + 1 },
      { k: "reg", id: "nafr", color: K.uk, grow: [-2, 35], gd: 2.4, a: q("жағалауына"), op: 0.75 },
      { k: "reg", id: "tunis", color: K.occ, a: q("Африкадағы") },
      { k: "arrow", pts: [[4, 36.4], [8, 36.4], [9.6, 36.5]], color: K.uk, a: q("Африкадағы") + 0.2, d: 1.2 },
      { k: "arrow", pts: [[19, 31], [14.5, 33], [10.8, 35]], color: K.uk, a: q("Африкадағы") + 0.4, d: 1.4 },
      { k: "chip", ll: [10, 33], text: "ЕКІ ОТТЫҢ ОРТАСЫНДА", bg: K.red, fg: "#fff", a: q("екі оттың") },
    ],
  };
};

// 19. Stalingrad — 19 Nov encirclement; Hitler forbids breakout; 2 Feb 1943 surrender (90k+ POWs); Kazakh divisions, steppe railways; May 1943 Tunisia (≈250k).
export const s19 = (): Spec => {
  const { q, S } = cues(19);
  return {
    sec: 19,
    shots: [[S, 43.8, 48.8, 9], [q("Генералдар"), 44.2, 48.8, 7], [q("Қала"), 50, 48.5, 30], [q("Мамыр"), 10, 36, 12], [q("Бір жылдың"), 22, 44, 60]],
    dates: [[S, "19 ҚАРАША 1942"], [q("Мың"), "2 АҚПАН 1943"], [q("Мамыр"), "13 МАМЫР 1943"]],
    els: [
      ...base42(S),
      { k: "arrow", pts: [[42.0, 50.2], [42.9, 49.5], [43.5, 48.85]], color: K.su, width: 16, a: q("қоршап") - 0.6, d: 1.1, b: q("Қала") },
      { k: "arrow", pts: [[45.0, 47.7], [44.2, 48.2], [43.6, 48.7]], color: K.su, width: 16, a: q("қоршап") - 0.4, d: 1.1, b: q("Қала") },
      { k: "pulse", ll: [43.53, 48.69], color: K.gold, a: q("қоршап"), b: q("Генералдар") + 1 },
      { k: "chip", ll: [44.3, 48.75], text: "ҚОРШАУ", bg: K.red, fg: "#fff", dy: -90, a: q("қоршап") + 0.3, b: q("Мың") },
      { k: "card", pic: PIC.hitler, name: "Адольф Гитлер", years: "1942", sub: "«шегінуге болмайды»", side: "r", a: q("Гитлер") - 0.2, b: q("Мың") },
      { k: "x", ll: [43.0, 48.6], size: 70, a: q("тыйым") },
      { k: "big", text: "90 000+", sub: "неміс солдаты тұтқынға түсті", a: q("Тоқсан"), b: q("Қала") - 0.1, y: -280 },
      { k: "plate", ll: L.stal, text: "СТАЛИНГРАД", a: S + 0.5, b: q("Қала") },
      { k: "reg", id: "kz", color: K.kz, a: q("Қазақстанда"), flash: q("Қазақстанда") + 0.2 },
      { k: "card", pic: { src: "" }, name: "Қазақстанның жауынгерлері", years: "1942 — 1943", sub: "Сталинград түбінде", side: "l", a: q("Қазақстанда") - 0.2, b: q("Мамыр") },
      { k: "icon", ll: [52, 49.5], g: "unit", color: K.su, size: 50, a: q("дивизиялар"), to: [46.4, 49.6], mv: [q("дивизиялар"), q("ал қазақ")], b: q("Мамыр") },
      { k: "route", pts: [[76.9, 43.3], [69.6, 42.3], [65.5, 44.8], [61.6, 47.6], [57.2, 50.3], [51.4, 51.2], [46.5, 49.5], [44.6, 48.7]], color: K.gold, a: q("темір жолдар"), d: 2.2, b: q("Мамыр") },
      { k: "route", pts: [[51.9, 47.1], [48.0, 46.4], [45.5, 48.0]], color: K.gold, a: q("темір жолдар") + 0.4, d: 1.4, b: q("Мамыр") },
      { k: "icon", ll: [56.5, 49.0], g: "rail", size: 54, label: "КҮН-ТҮН", a: q("күн-түн"), b: q("Мамыр") },
      { k: "reg", id: "tunis", color: K.occ, a: q("Мамыр") - 0.4 },
      { k: "reg", id: "nafr", color: K.uk, a: q("Мамыр") - 0.4, op: 0.75 },
      { k: "pulse", ll: L.tunis, color: K.gold, a: q("Тунисте"), b: q("Бір жылдың") },
      { k: "big", text: "≈ 250 000", sub: "Тунисте тұтқынға түсті", a: q("екі жүз"), b: q("Бір жылдың") - 0.1, y: -280 },
      { k: "front", pts: F43, a: q("Бір жылдың"), d: 1.4 },
      { k: "chip", ll: [30, 45], text: "БАСТАМА ЖОҒАЛДЫ", bg: K.red, fg: "#fff", a: q("бастаманы") },
    ],
  };
};

// 20. Turn — recap of the five; 1943: Sicily (July), Mussolini deposed, Italy surrenders (Sept), Germans occupy the north; Kursk fails.
export const s20 = (): Spec => {
  const { q, S } = cues(20);
  return {
    sec: 20,
    shots: [[S, 16, 48, 60], [q("Шілдеде"), 13.5, 40, 16], [q("Германия оның"), 12.5, 43, 16], [q("Сол жазда"), 36.2, 51.5, 16], [q("Германия енді"), 20, 48, 60]],
    dates: [[S, "1943"], [q("Шілдеде"), "10 ШІЛДЕ 1943"], [q("Муссолиниді"), "25 ШІЛДЕ 1943"], [q("қыркүйекте"), "8 ҚЫРКҮЙЕК 1943"], [q("Сол жазда"), "ШІЛДЕ 1943"]],
    els: [
      { k: "reg", id: "ussr41", color: K.su, a: S },
      { k: "reg", id: "occ_43", color: K.occ, a: S },
      { k: "reg", id: "de41", color: K.de, a: S },
      { k: "reg", id: "occ41", color: K.occ, a: S },
      { k: "reg", id: "ax41", color: K.it, a: S, op: 0.85, b: q("қыркүйекте") + 0.3 },
      { k: "reg", id: "kz", color: K.kz, a: S },
      { k: "reg", id: "uk", color: K.uk, a: S },
      { k: "dim", a: S + 0.3, b: q("Мың") - 0.3 },
      { k: "reasons", items: OB, lit: 5, title: OBT, a: q("бес кедергі") - 0.4, b: q("Мың") - 0.3 },
      { k: "chip", ll: [-0.3, 50.6], text: "1", bg: K.gold, a: q("Бірінші"), b: q("Мың") },
      { k: "chip", ll: [-1.5, 52.4], text: "2", bg: K.gold, a: q("Екінші"), b: q("Мың") },
      { k: "chip", ll: [45, 56], text: "3", bg: K.gold, a: q("Үшінші"), b: q("Мың") },
      { k: "chip", ll: [-22, 45], text: "4", bg: K.gold, a: q("Төртінші"), b: q("Мың") },
      { k: "chip", ll: [44.5, 43.6], text: "5", bg: K.gold, a: q("Бесінші"), b: q("Мың") },
      { k: "arrow", pts: [[10.5, 36.6], [12.5, 37.2], [14.2, 37.2]], color: K.uk, a: q("Сицилияға") - 0.4, d: 1.2, b: q("Германия оның") + 1 },
      { k: "arrow", pts: [[11.0, 35.5], [14.0, 36.2], [15.0, 37.0]], color: K.us, a: q("Сицилияға") - 0.2, d: 1.2, b: q("Германия оның") + 1 },
      { k: "plate", ll: L.sicily, text: "СИЦИЛИЯ", side: "b", a: q("Сицилияға") + 0.3, b: q("Германия оның") },
      { k: "chip", ll: L.rome, text: "МУССОЛИНИ ТАЙДЫРЫЛДЫ", bg: "#F6F6F6", dy: -80, a: q("Муссолиниді"), b: q("қыркүйекте") + 0.5 },
      { k: "reg", id: "it_s43", color: K.uk, a: q("Италия берілді") - 0.2, op: 0.75 },
      { k: "reg", id: "it_n43", color: K.occ, grow: [11.5, 46.5], gd: 1.8, a: q("солтүстігін") - 0.3 },
      { k: "arrow", pts: [[11.3, 47.2], [11.3, 45.3], [12.3, 43.0]], color: K.de, width: 13, a: q("солтүстігін") - 0.2, d: 1.2, b: q("Сол жазда") },
      { k: "chip", ll: [14, 40.5], text: "ЖАҢА МАЙДАН", bg: K.red, fg: "#fff", a: q("Италияда"), b: q("Сол жазда") },
      { k: "front", pts: [[35.0, 53.5], [36.9, 52.6], [36.3, 51.8], [35.1, 51.2], [36.6, 50.6], [38.0, 49.8]], color: "#fff", a: q("Курск") - 0.3, d: 1.0, b: q("Германия енді") + 0.5 },
      { k: "arrow", pts: [[36.1, 52.9], [36.2, 52.3]], color: K.de, width: 12, a: q("Курск"), d: 0.7, b: q("Германия енді") + 0.5 },
      { k: "arrow", pts: [[36.2, 50.3], [36.4, 51.0]], color: K.de, width: 12, a: q("Курск") + 0.1, d: 0.7, b: q("Германия енді") + 0.5 },
      { k: "x", ll: [36.3, 51.6], size: 80, a: q("сәтсіз") },
      { k: "front", pts: F43, a: q("Германия енді") - 0.2, d: 1.4 },
      { k: "chip", ll: [20, 52], text: "ЖЕҢІС ЕМЕС — УАҚЫТ", g: "hourglass", bg: "#F6F6F6", a: q("уақыт") - 0.5 },
    ],
  };
};

// 21. 1944 — Normandy 6 June (150k+, deception); Bagration 22 June; Majdanek July; Warsaw Uprising & Romania Aug; Finland Sept; two fronts; Kazakh escapees in the resistance.
export const s21 = (): Spec => {
  const { q, S } = cues(21);
  return {
    sec: 21,
    shots: [[S, -0.6, 49.6, 9], [q("Немістер"), 0.8, 50.4, 9], [q("Екі"), 28, 54, 16], [q("Шілдеде"), 24, 51, 22], [q("Тамызда"), 24, 49, 34], [q("Германия екі"), 14, 50, 50], [q("Неміс тұтқынынан"), 6, 46, 28]],
    dates: [[S, "6 МАУСЫМ 1944"], [q("Екі"), "22 МАУСЫМ 1944"], [q("Шілдеде"), "ШІЛДЕ 1944"], [q("Тамызда"), "ТАМЫЗ 1944"], [q("Қыркүйекте"), "ҚЫРКҮЙЕК 1944"]],
    els: [
      { k: "reg", id: "uk", color: K.uk, a: S },
      { k: "reg", id: "fr", color: K.occ, a: S, b: q("Германия екі") + 0.4 },
      { k: "reg", id: "low", color: K.occ, a: S },
      { k: "reg", id: "de41", color: K.de, a: S },
      { k: "reg", id: "ussr41", color: K.su, a: S },
      { k: "reg", id: "occ_k43", color: K.occ, a: S, b: q("талқандады") + 0.6 },
      { k: "reg", id: "ax41", color: K.it, a: S, op: 0.85, b: q("Румыния") + 0.4 },
      { k: "arrow", pts: [[-1.2, 50.6], [-0.8, 49.8], [-0.6, 49.38]], color: K.us, width: 14, a: q("Нормандия") - 0.4, d: 1.0, b: q("Екі") },
      { k: "arrow", pts: [[-0.3, 50.7], [-0.3, 49.9], [-0.3, 49.36]], color: K.uk, width: 14, a: q("Нормандия") - 0.2, d: 1.0, b: q("Екі") },
      { k: "reg", id: "norm44", color: K.uk, a: q("жағаға"), flash: q("жағаға") },
      { k: "plate", ll: L.norm, text: "НОРМАНДИЯ", side: "b", a: q("Нормандия"), b: q("Немістер") + 0.4 },
      { k: "pip", pic: PIC.jaws, cap: "Омаха жағажайы, 6 маусым 1944", a: q("Бірінші күннің"), b: q("Немістер") },
      { k: "big", text: "150 000+", sub: "бірінші күні жағаға шықты", a: q("жүз елу"), b: q("Бұл") - 0.1, y: -300 },
      { k: "plate", ll: [1.86, 50.95], text: "КАЛЕ", a: q("басты соққы"), b: q("Екі") },
      { k: "icon", ll: [0.6, 51.25], g: "unit", color: K.uk, size: 50, label: "ЖАЛҒАН АРМИЯ", a: q("жалған"), b: q("Екі") },
      { k: "arrow", pts: [[0.8, 51.15], [1.7, 50.98]], color: "#ddd", width: 10, a: q("басты"), d: 0.8, b: q("Екі") },
      { k: "arrow", pts: [[33.5, 55.0], [30.5, 54.5], [27.6, 53.9]], color: K.su, width: 16, a: q("Багратион"), d: 1.6, b: q("Шілдеде") + 1 },
      { k: "arrow", pts: [[31.0, 52.5], [29.2, 53.1], [27.0, 53.6]], color: K.su, width: 16, a: q("Багратион") + 0.2, d: 1.6, b: q("Шілдеде") + 1 },
      { k: "chip", ll: [30, 55.8], text: "«БАГРАТИОН»", bg: K.gold, a: q("Багратион") + 0.2, b: q("Шілдеде") },
      { k: "x", ll: L.minsk, size: 80, a: q("талқандады") },
      { k: "reg", id: "occ_44", color: K.occ, a: q("талқандады") + 0.6 },
      { k: "front", pts: F44, a: q("Шілдеде") - 0.5, d: 1.6 },
      { k: "pulse", ll: L.majd, color: "#ddd", a: q("Майданек"), b: q("Тамызда") + 0.5 },
      { k: "plate", ll: L.majd, text: "МАЙДАНЕК", a: q("Майданек") + 0.2, b: q("Тамызда") + 0.5 },
      { k: "icon", ll: L.warsaw, g: "fire", size: 56, label: "ВАРШАВА КӨТЕРІЛІСІ", a: q("Варшавада"), b: q("Германия екі") },
      { k: "reg", id: "ro38", color: K.su, a: q("Румыния"), flash: q("Румыния"), op: 0.8 },
      { k: "reg", id: "fi38", color: K.neu, a: q("Финляндия"), flash: q("Финляндия"), op: 0.7 },
      { k: "reg", id: "fr_lib44", color: K.fr, a: q("Германия екі") + 0.2 },
      { k: "arrow", pts: [[1, 48], [4.5, 49.2], [6.8, 50.5]], color: K.us, a: q("екі жақтан"), d: 1.2 },
      { k: "arrow", pts: [[25, 52], [21.5, 52.2], [19, 52.4]], color: K.su, a: q("екі жақтан") + 0.2, d: 1.2 },
      { k: "chip", ll: [10.5, 51], text: "ЕКІ МАЙДАН", bg: K.red, fg: "#fff", dy: -130, a: q("екі майдан") },
      { k: "card", pic: { src: "" }, name: "Қазақстандық жауынгерлер", years: "1943 — 1945", sub: "Франция мен Италия қарсыласушыларының қатарында", side: "l", a: q("қазақстандық") - 0.2 },
      { k: "icon", ll: [5.5, 45.5], g: "rifle", size: 52, label: "ФРАНЦИЯ", a: q("Франция мен"), bob: true },
      { k: "icon", ll: [10.5, 44.5], g: "rifle", size: 52, label: "ИТАЛИЯ", a: q("Италиядағы"), bob: true },
    ],
  };
};

// 22. Last spring — Auschwitz death march 18 Jan (≈60k); Berlin; 30 April Reichstag, Qoshqarbayev; Hitler's suicide; 7 May Reims; 8 May 23:01 CET; Berlin re-signing.
export const s22 = (): Spec => {
  const { q, S } = cues(22);
  return {
    sec: 22,
    shots: [[S, 19, 50.6, 9], [q("Көктемде"), 14, 52.5, 10], [q("Отызыншы"), 13.4, 52.52, 4], [q("Жетінші"), 4.03, 49.4, 8], [q("Соғыс Еуропада"), 9, 51, 26], [q("Сол түні"), 13.45, 52.5, 6]],
    dates: [[S, "18 ҚАҢТАР 1945"], [q("Көктемде"), "СӘУІР 1945"], [q("Отызыншы"), "30 СӘУІР 1945"], [q("Жетінші"), "7 МАМЫР 1945"], [q("Соғыс Еуропада"), "8 МАМЫР 1945 · 23:01"]],
    els: [
      { k: "reg", id: "de45", color: K.de, a: S },
      { k: "reg", id: "de41", color: K.de, a: S, b: q("Көктемде"), op: 0.55 },
      { k: "reg", id: "fr", color: K.fr, a: S },
      { k: "reg", id: "low", color: K.fr, a: S, op: 0.6 },
      { k: "reg", id: "ussr45", color: K.su, a: S },
      { k: "reg", id: "uk", color: K.uk, a: S },
      { k: "pulse", ll: L.ausch, color: "#ddd", a: q("Освенцим"), b: q("Көктемде") },
      { k: "plate", ll: L.ausch, text: "ОСВЕНЦИМ", side: "b", a: q("Освенцим") + 0.2, b: q("Көктемде") },
      { k: "route", pts: [[19.2, 50.03], [18.6, 50.3], [18.0, 50.6], [16.5, 50.8]], color: "#ddd", a: q("айдап"), d: 2.2, b: q("Көктемде") },
      { k: "big", text: "≈ 60 000", sub: "тұтқын жаяу айдалды — «өлім шеруі»", a: q("алпыс"), b: q("Жолда") + 1.6, y: -300 },
      { k: "icon", ll: [17.8, 50.6], g: "candle", size: 54, a: q("Жолда"), b: q("Көктемде") },
      { k: "arrow", pts: [[16.0, 52.5], [14.8, 52.55], [13.7, 52.53]], color: K.su, width: 16, a: q("Берлин үшін"), d: 1.2, b: q("Отызыншы") + 0.5 },
      { k: "arrow", pts: [[14.6, 51.5], [14.0, 52.1], [13.5, 52.4]], color: K.su, width: 14, a: q("Берлин үшін") + 0.2, d: 1.2, b: q("Отызыншы") + 0.5 },
      { k: "arrow", pts: [[10.0, 51.8], [11.6, 51.7], [12.2, 51.55]], color: K.us, width: 12, a: q("Берлин үшін") + 0.4, d: 1.2, b: q("Отызыншы") },
      { k: "plate", ll: L.reich, text: "РЕЙХСТАГ", side: "r", a: q("Рейхстагқа") + 0.2, b: q("Жетінші") },
      { k: "icon", ll: [13.376, 52.53], g: "flag", color: K.red, size: 70, bob: true, disc: false, a: q("ту"), b: q("Жетінші") },
      { k: "card", pic: PIC.koshkarbayev, name: "Рақымжан Қошқарбаев", years: "1924 — 1988", sub: "Қазақстанның Халық Қаһарманы", side: "l", a: q("қазақ жігіті"), b: q("Жетінші") },
      { k: "chip", ll: L.reich, text: "ГИТЛЕР ӨЗ-ӨЗІНЕ ҚОЛ ЖҰМСАДЫ", bg: "#F6F6F6", dy: 110, size: 28, a: q("Гитлер"), b: q("Жетінші") },
      { k: "pulse", ll: L.reims, color: K.gold, a: q("Реймс"), b: q("Соғыс Еуропада") },
      { k: "plate", ll: L.reims, text: "РЕЙМС", side: "b", a: q("Реймс") + 0.2, b: q("Соғыс Еуропада") },
      { k: "icon", ll: [4.03, 49.55], g: "pen", size: 60, label: "СӨЗСІЗ БЕРІЛУ", a: q("құжатқа"), b: q("Соғыс Еуропада") },
      { k: "big", text: "23:01", sub: "8 мамыр 1945, Орталық Еуропа уақыты", a: q("жиырма"), b: q("Сол түні") - 0.1, y: -300 },
      { k: "pulse", ll: L.karlshorst, color: K.gold, a: q("Берлинде") },
      { k: "plate", ll: L.karlshorst, text: "КАРЛСХОРСТ", side: "b", a: q("Берлинде") + 0.2 },
      { k: "icon", ll: [13.53, 52.56], g: "pen", size: 54, a: q("қайта") },
    ],
  };
};

// 23. How close? — summer 1940 closest; Channel, fleet, radar; enemies of its own choosing; oil; short wars vs long war; Kazakhstan: 1.2M+ went, hundreds of thousands did not return.
export const s23 = (): Spec => {
  const { q, S } = cues(23);
  return {
    sec: 23,
    shots: [[S, 8, 50, 40], [q("Бірақ"), 1, 51.2, 14], [q("Одан"), 20, 50, 90], [q("Бірінші"), 12, 50, 40], [q("Бұл"), 50, 50, 70], [q("Тарих"), 30, 50, 80]],
    dates: [[S, "ЖАЗ 1940"], [q("Одан"), "1941"], [q("Бірінші"), "1914 · 1939"], [q("Бұл"), "1941 — 1945"]],
    els: [
      { k: "reg", id: "de39", color: K.de, a: S, b: q("Бұл") + 0.4 },
      { k: "reg", id: "frocc", color: K.occ, a: S, b: q("Бұл") + 0.4 },
      { k: "reg", id: "vichy", color: K.vi, a: S, b: q("Бұл") + 0.4 },
      { k: "reg", id: "low", color: K.occ, a: S, b: q("Бұл") + 0.4 },
      { k: "reg", id: "nord", color: K.occ, a: S, b: q("Бұл") + 0.4 },
      { k: "reg", id: "uk", color: K.uk, a: S },
      { k: "chip", ll: [10.5, 51], text: "ЕҢ ЖАҚЫН: 1940", bg: K.gold, dy: -110, a: q("ең жақын"), b: q("Бірақ") + 0.5 },
      { k: "icon", ll: [1.3, 50.6], g: "fleet", color: K.uk, size: 60, label: "БҰҒАЗ ПЕН ФЛОТ", a: q("бұғаз"), b: q("Одан") + 0.5 },
      { k: "icon", ll: [-1.0, 52.4], g: "radar", size: 60, label: "РАДАР", a: q("радар"), b: q("Одан") + 0.5 },
      { k: "reg", id: "ussr41", color: K.su, a: q("Кеңес Одағын") - 0.2, flash: q("Кеңес Одағын"), b: q("Бұл") + 0.4 },
      { k: "route", pts: [[-45, 44], [-30, 47], [-15, 49.5], [-6, 50.5]], color: K.us, a: q("Американы") - 0.2, d: 1.4, b: q("Бірінші") + 0.6 },
      { k: "chip", ll: [-32, 45], text: "АҚШ", bg: "#F6F6F6", a: q("Американы"), b: q("Бірінші") },
      { k: "icon", ll: [44.6, 44.5], g: "oil", size: 60, label: "МҰНАЙ", a: q("жанармайсыз"), b: q("Бірінші") + 0.4 },
      { k: "chip", ll: [10.5, 47], text: "ҚЫСҚА СОҒЫС — ИӘ · ҰЗАҚ СОҒЫС — ЖОҚ", bg: "#F6F6F6", size: 30, a: q("қысқа"), b: q("Бұл") },
      { k: "reg", id: "kz", color: K.kz, a: q("Қазақстаннан") - 0.4, flash: q("Қазақстаннан") },
      { k: "big", text: "1 200 000+", sub: "Қазақстаннан майданға аттанды", a: q("бір миллион"), b: q("Тарих") - 0.1, y: -300 },
      { k: "icon", ll: [67, 48], g: "candle", size: 64, a: q("оралмады"), b: q("Тарих") + 0.4 },
      { k: "chip", ll: [67, 48], text: "ЖҮЗДЕГЕН МЫҢЫ ОРАЛМАДЫ", dy: 100, bg: "#F6F6F6", a: q("оралмады") + 0.2, b: q("Тарих") + 0.4 },
      { k: "big", text: "ТЕЗ СОҒЫС ↦ ҰЗАҚ СОҒЫС", sub: "тарихтың ескертуі", color: "#fff", a: q("тез"), y: -60 },
    ],
  };
};

// 24. End — the five obstacles recap; which mattered most? comment; subscribe; next map.
export const s24 = (): Spec => {
  const { q, S } = cues(24);
  return {
    sec: 24,
    shots: [[S, 16, 50, 70], [q("Видео ұнаса"), 14, 50, 80]],
    dates: [[S, "1871 — 1945"]],
    els: [
      { k: "reg", id: "ussr45", color: K.su, a: S, op: 0.8 },
      { k: "reg", id: "de45", color: K.de, a: S, op: 0.8 },
      { k: "reg", id: "uk", color: K.uk, a: S, op: 0.8 },
      { k: "reg", id: "fr", color: K.fr, a: S, op: 0.8 },
      { k: "reg", id: "kz", color: K.kz, a: S },
      { k: "dim", a: S + 0.2 },
      { k: "reasons", items: OB, lit: 5, title: OBT, a: S + 0.3, b: q("Видео ұнаса") + 1 },
      { k: "chip", ll: [16, 49], text: "ҚАЙСЫСЫ ЕҢ МАҢЫЗДЫ?", g: "question", bg: K.gold, size: 40, a: q("қайсысы"), b: q("Видео ұнаса") + 1 },
      { k: "chip", ll: [16, 46], text: "ПІКІР ЖАЗЫҢЫЗ", g: "pen", bg: "#F6F6F6", a: q("Пікіріңізді"), b: q("Видео ұнаса") + 1 },
    ],
  };
};
