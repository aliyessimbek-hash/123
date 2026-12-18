// KazMap Tarih №7 — 1916 жылғы ұлт-азаттық көтеріліс: one composition per section (rendered separately, joined by scripts_render_hist02.sh).
import React from "react";
import { AbsoluteFill, Composition, useCurrentFrame } from "remotion";
import { secFrames, secW, Section, Spec } from "./engine7";
import { C2, fade, FONT } from "./kit7";
import { SPECS } from "./specs";

const Logo: React.FC<{ o: number }> = ({ o }) => (
  <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: o, background: `rgba(5,6,9,${0.82 * o})` }}>
    <div style={{ fontFamily: FONT, fontWeight: 900, fontStyle: "italic", fontSize: 120, color: "#fff", letterSpacing: 2 }}>
      KazMap <span style={{ color: C2.gold }}>Tarih</span>
    </div>
    <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 34, color: "#D8D8D8", marginTop: 10, letterSpacing: 6 }}>ТАРИХ — КАРТАДА</div>
    <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 36, color: C2.gold, marginTop: 50 }}>Арнаға тіркел</div>
  </AbsoluteFill>
);

let _specs: Spec[] | null = null;
export const getSpecs = () => (_specs ??= SPECS.map((f) => f()));

const Part: React.FC<{ k: number }> = ({ k }) => {
  const f = useCurrentFrame();
  const sp = getSpecs();
  const { s, e } = secW(k);
  const t = s + f / 30;
  return (
    <AbsoluteFill>
      <Section spec={sp[k]} prev={k > 0 ? sp[k - 1] : undefined} />
      {k === sp.length - 1 && sp.length > 1 && <Logo o={fade(t, e - 5.2, 0.6)} />}
    </AbsoluteFill>
  );
};

export const Hist7Comps: React.FC = () => (
  <>
    {SPECS.map((_, k) => (
      <Composition key={k} id={`Hist7S${String(k).padStart(2, "0")}`} component={Part} defaultProps={{ k }}
        durationInFrames={secFrames(k)} fps={30} width={1920} height={1080} />
    ))}
  </>
);
