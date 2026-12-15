import { C2 } from "../kit3";
import { cues, Spec } from "../engine3";
import { R5 } from "./common";

// 20. Қорытынды: бес себеп бірінен соң бірі жанады; қыс тек күшейтті; ≈27 миллион; әр қазақ отбасында оралмаған ата
export const s20 = (): Spec => {
  const { q, S, E } = cues(20);
  const lit = (n: number, w: string) => ({ k: "reasons" as const, items: R5, lit: n, on: q(w), a: q(w), b: n < 5 ? undefined : undefined });
  const steps: [number, string][] = [[1, "Бірінші"], [2, "Екінші"], [3, "Үшінші"], [4, "Төртінші"], [5, "Бесінші"]];
  const W = ["Бірінші", "Екінші", "Үшінші", "Төртінші", "Бесінші", "Ал қыс"];
  return {
    sec: 20,
    shots: [[S, 45, 52, 64], [q("Бұл жеңістің"), 52, 51, 58], [q("Әр қазақ"), 66, 48, 40]],
    dates: [[S, "1941 — 1945"]],
    els: [
      { k: "reg", id: "ussr45", color: C2.su, a: S },
      { k: "reg", id: "de45", color: C2.de, a: S, op: 0.8 },
      { k: "dim", a: S + 0.2, b: q("Бұл жеңістің") },
      { k: "reasons", items: R5, lit: 0, title: "НЕГЕ ЖАУЛАЙ АЛМАДЫ?", a: S + 0.3, b: q("Бірінші") },
      ...steps.map(([n, w], i) => ({ ...lit(n, w), title: "НЕГЕ ЖАУЛАЙ АЛМАДЫ?", b: q(W[i + 1]) })),
      { k: "reasons", items: R5, lit: 5, title: "НЕГЕ ЖАУЛАЙ АЛМАДЫ?", a: q("Ал қыс"), b: q("Бұл жеңістің") + 0.3 },
      { k: "chip", ll: [45, 50.2], text: "ҚЫС — ТЕК КҮШЕЙТКІШ", g: "snow", bg: "#EAF2FF", size: 36, a: q("Ал қыс"), b: q("Бұл жеңістің") + 0.3 },
      { k: "big", text: "≈ 27 000 000", sub: "Кеңес Одағының адам шығыны", a: q("жиырма жеті") - 0.2, b: q("Әр қазақ") + 0.2, y: -40 },
      { k: "reg", id: "kz", color: C2.kaz, a: S, flash: q("Әр қазақ") },
      { k: "chip", ll: [67, 50.2], text: "ӘР ОТБАСЫНДА — ОРАЛМАҒАН АТА", bg: C2.gold, size: 34, a: q("оралмаған") - 0.3, b: E },
    ],
  };
};
