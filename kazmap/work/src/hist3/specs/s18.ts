import { C2 } from "../kit3";
import { cues, Spec } from "../engine3";
import { L, PIC } from "./common";

// 18. Мәншүк Мәметова (Орда → Невель, 15.10.1943) және Әлия Молдағұлова (Ақтөбе → Псков облысы, 14.01.1944); Қазақстан: 1,2 млн+, 400 мың+, ≈500 Батыр; тыл
export const s18 = (): Spec => {
  const { q, S, E } = cues(18);
  return {
    sec: 18,
    shots: [[S, 42, 53, 46], [q("Мың тоғыз"), 30.4, 56.1, 6], [q("Ақтөбе"), 45, 53.2, 44], [q("Ол небәрі"), 30.4, 56.3, 6], [q("Барлығы"), 66, 48, 42]],
    dates: [[S, "1941 — 1945"], [q("Мың тоғыз"), "15 ҚАЗАН 1943"], [q("Ақтөбе"), "14 ҚАҢТАР 1944"], [q("Барлығы"), "1941 — 1945"]],
    els: [
      { k: "reg", id: "ussr41", color: C2.su, a: S },
      { k: "reg", id: "occ_43", color: C2.de, a: S, op: 0.85, b: q("Барлығы") + 1 },
      { k: "reg", id: "kz", color: C2.kaz, a: S, flash: q("Барлығы") + 0.4 },
      { k: "plate", ll: L.orda, text: "Орда", side: "r", a: q("Орда") - 0.2, b: q("Мың тоғыз") },
      { k: "card", pic: PIC.mametova, name: "Мәншүк Мәметова", years: "1922 — 1943", sub: "пулеметші, Кеңес Одағының Батыры", side: "l", a: q("Мәншүк") - 0.1, b: q("Ақтөбе") },
      { k: "route", pts: [L.orda, [44.0, 51.5], [38.0, 54.5], L.nevel], color: C2.kaz, a: q("майданға") - 0.4, d: 2.4, b: q("Ақтөбе") + 1 },
      { k: "plate", ll: L.nevel, text: "Невель", side: "b", a: q("Невель") - 0.2, b: q("Ақтөбе") },
      { k: "icon", ll: [30.1, 56.0], g: "rifle", size: 60, label: "ПУЛЕМЕТІН ТАСТАМАДЫ", a: q("пулеметін") - 0.2, b: q("Ақтөбе") },
      { k: "pulse", ll: L.nevel, color: C2.kaz, a: q("ұрыста"), b: q("Ақтөбе") },
      { k: "plate", ll: L.aktobe, text: "Ақтөбе", side: "r", a: q("Ақтөбе") - 0.1, b: q("Барлығы") + 1 },
      { k: "card", pic: PIC.moldagulova, name: "Әлия Молдағұлова", years: "1925 — 1944", sub: "мерген, Кеңес Одағының Батыры", side: "r", a: q("Әлия") - 0.1, b: q("Барлығы") },
      { k: "route", pts: [L.aktobe, [48.0, 54.0], [39.0, 56.0], L.novosok], color: C2.kaz, a: q("мерген"), d: 2.4, b: q("Барлығы") },
      { k: "plate", ll: L.novosok, text: "Новосокольники", side: "t", a: q("Псков"), b: q("Барлығы") },
      { k: "pulse", ll: L.novosok, color: C2.kaz, a: q("қаза тапты") - 0.2, b: q("Барлығы") },
      { k: "chip", ll: L.novosok, text: "18 ЖАСТА", dy: 110, bg: C2.gold, size: 38, a: q("он сегіз"), b: q("Барлығы") },
      { k: "card", pic: PIC.mametova, name: "Мәншүк Мәметова", years: "1922 — 1943", sub: "алғашқы қазақ қыз-Батырлар", side: "l", a: q("Екеуі"), b: q("Барлығы") },
      { k: "big", text: "1 200 000+", sub: "қазақстандық майданға аттанды", a: q("бір миллион"), b: q("Төрт жүз") - 0.1, y: -250 },
      { k: "big", text: "400 000+", sub: "елге оралмады", color: "#FFD0D0", a: q("Төрт жүз"), b: q("Бес жүзге") - 0.1, y: -250 },
      { k: "chip", ll: [66, 51.5], text: "≈ 500 КЕҢЕС ОДАҒЫНЫҢ БАТЫРЫ", g: "star", bg: C2.gold, size: 36, a: q("Бес жүзге"), b: E },
      { k: "icon", ll: L.karaganda, g: "factory", size: 58, label: "ЗАУЫТТА", a: q("тылда"), b: E },
      { k: "icon", ll: [69.5, 53.3], g: "bread", size: 58, label: "ЕГІСТІКТЕ", a: q("егістікте") - 0.6, b: E },
      { k: "icon", ll: [62.0, 47.0], g: "people", size: 58, label: "ӘЙЕЛДЕР, ҚАРТТАР, БАЛАЛАР", a: q("әйелдер") - 0.2, b: E },
    ],
  };
};
