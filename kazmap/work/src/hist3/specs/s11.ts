import { C2 } from "../kit3";
import { cues, Spec } from "../engine3";
import { L, R5 } from "./common";

// 11. Үшінші себеп — тыл: 1 500+ зауыт шығысқа, Қазақстанға 200+ кәсіпорын, 500 мың+ адам, Қарағанды көмірі, Балқаш мысы, Риддер мен Шымкент қорғасыны, 24 000+ танк
export const s11 = (): Spec => {
  const { q, S, E } = cues(11);
  return {
    sec: 11,
    shots: [[S, 50, 52, 60], [q("Қазақстанға"), 68, 47.5, 34], [q("Нәтижесінде"), 52, 52, 62]],
    dates: [[S, "1941 — 1942"], [q("Нәтижесінде"), "1942"]],
    els: [
      { k: "reg", id: "ussr41", color: C2.su, a: S },
      { k: "reg", id: "de41", color: C2.de, a: S },
      { k: "reg", id: "ax41", color: C2.ax, a: S, op: 0.8 },
      { k: "reg", id: "occ_d41", color: C2.de, a: S, op: 0.9 },
      { k: "reasons", items: R5, lit: 3, on: S + 0.6, a: S + 0.2, b: q("Бірақ мың") + 0.5 },
      { k: "icon", ll: L.kharkov, g: "factory", size: 54, a: q("өнеркәсіп") - 0.3, b: q("Бірақ мың") + 1 },
      { k: "icon", ll: L.kiev, g: "factory", size: 54, a: q("өнеркәсіп") - 0.1, b: q("Бірақ мың") + 1 },
      { k: "icon", ll: [34.0, 48.3], g: "factory", size: 54, a: q("өнеркәсіп") + 0.1, b: q("Бірақ мың") + 1 },
      { k: "x", ll: [34.0, 48.3], size: 50, a: q("айырылды") - 0.3, b: q("Бірақ мың") + 1 },
      { k: "big", text: "1 500+", sub: "зауыт пен фабрика шығысқа көшірілді", a: q("мың бес"), b: q("Жұмысшылар") + 0.5, y: 250 },
      { k: "route", pts: [L.kharkov, [45, 52.5], L.sverd], color: C2.gold, a: q("шығысқа") - 0.3, d: 2.0, b: q("Нәтижесінде") },
      { k: "route", pts: [L.moscow, [55, 56], [70, 55.5], L.novosib], color: C2.gold, a: q("Сібірге") - 0.3, d: 2.0, b: q("Нәтижесінде") },
      { k: "route", pts: [L.kiev, [45, 49.5], [58, 46.5], L.tash], color: C2.gold, a: q("Орта Азияға") - 0.3, d: 2.0, b: q("Нәтижесінде") },
      { k: "route", pts: [L.kharkov, [48, 51.5], [62, 50.2], L.karaganda], color: C2.kaz, a: q("Қазақстанға") - 0.5, d: 2.0, b: q("Нәтижесінде") },
      { k: "icon", ll: [52, 54.2], g: "rail", size: 58, label: "ЖҰМЫСШЫЛАР ДА", a: q("Жұмысшылар"), b: q("Қазақстанға") + 0.5 },
      { k: "reg", id: "kz", color: C2.kaz, a: S, flash: q("Қазақстанға") },
      { k: "chip", ll: [63.0, 50.3], text: "200+ КӘСІПОРЫН", g: "factory", bg: C2.gold, size: 36, a: q("екі жүзден"), b: q("Нәтижесінде") },
      { k: "chip", ll: [63.0, 48.6], text: "500 000+ АДАМ", g: "people", bg: "#F6F6F6", size: 36, a: q("жарты миллионнан"), b: q("Нәтижесінде") },
      { k: "icon", ll: [70.2, 45.1], g: "yurt", size: 66, label: "БАРЫН БӨЛІСТІ", a: q("Қазақ отбасылары"), b: q("Көп зауыт") + 1.5 },
      { k: "chip", ll: [67.4, 52.6], text: "АШЫҚ ДАЛАДА ІСКЕ ҚОСЫЛДЫ", bg: "#F6F6F6", a: q("Көп зауыт"), b: q("Қарағанды") },
      { k: "icon", ll: L.karaganda, g: "factory", size: 60, label: "Қарағанды: КӨМІР", a: q("Қарағанды"), b: q("Нәтижесінде") },
      { k: "icon", ll: L.balkhash, g: "factory", size: 60, label: "Балқаш: МЫС", a: q("Балқаш"), b: q("Нәтижесінде") },
      { k: "icon", ll: L.ridder, g: "factory", size: 60, label: "Риддер: ҚОРҒАСЫН", a: q("Риддер"), b: q("Нәтижесінде") },
      { k: "icon", ll: L.shym, g: "factory", size: 60, label: "Шымкент: ҚОРҒАСЫН", a: q("Шымкенттің"), b: q("Нәтижесінде") },
      { k: "pulse", ll: L.shym, color: C2.gold, a: q("Оқ құюға"), b: q("Нәтижесінде") },
      { k: "chip", ll: L.shym, text: "ОҚТЫҢ ҚОРҒАСЫНЫНЫҢ БАСЫМ БӨЛІГІ", dy: -120, bg: C2.gold, size: 30, a: q("Оқ құюға") + 0.3, b: q("Нәтижесінде") },
      { k: "big", text: "24 000+", sub: "кеңес танкі, 1942 жыл", a: q("жиырма төрт"), b: q("Танк зауыттарына") - 0.1, y: -250 },
      { k: "chip", ll: [14, 51.5], text: "ГЕРМАНИЯ: БІРНЕШЕ ЕСЕ АЗ", bg: C2.de, fg: "#fff", a: q("Германиядан"), b: E },
      { k: "icon", ll: [44, 54.5], g: "plane", size: 60, label: "ЖЕТЕ АЛМАДЫ", a: q("Танк зауыттарына"), b: E },
      { k: "x", ll: [44, 54.5], size: 54, a: q("жете алмады") },
      { k: "icon", ll: L.sverd, g: "tank", size: 60, label: "ТАНК ЗАУЫТЫ", a: q("Танк зауыттарына") + 0.2, b: E },
    ],
  };
};
