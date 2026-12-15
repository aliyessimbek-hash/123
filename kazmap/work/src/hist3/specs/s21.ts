import { C2 } from "../kit3";
import { cues, Spec } from "../engine3";

// 21. Соңы: көрерменге сұрақ, келесі видео, тіркелу (соңғы 5 с — логотип/соңғы экран)
export const s21 = (): Spec => {
  const { q, S, E } = cues(21);
  return {
    sec: 21,
    shots: [[S, 64, 48.5, 46], [q("Келесі"), 50, 50, 70]],
    dates: [[S, "1941 — 1945"]],
    els: [
      { k: "reg", id: "ussr45", color: C2.su, a: S },
      { k: "reg", id: "kz", color: C2.kaz, a: S, flash: S + 0.4 },
      { k: "big", text: "СЕНІҢ ӘУЛЕТІҢНЕН КІМ?", sub: "есімін пікірге жаз", a: q("Сенің") + 0.2, b: q("Келесі") - 0.2, y: -40 },
      { k: "chip", ll: [64, 51.5], text: "БІРГЕ ЕСКЕ АЛАЙЫҚ", g: "star", bg: C2.gold, size: 36, a: q("бәріміз"), b: q("Келесі") },
    ],
  };
};
