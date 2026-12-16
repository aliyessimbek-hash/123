// YouTube thumbnail for KazMap №4 (1920×1080, scaled to 1280×720): the hook's 1942 map at its widest,
// a 2-line question, a "victory" progress bar stopped short of the end, and a red sticker. No national insignia.
import React from "react";
import { AbsoluteFill, Composition, Sequence } from "remotion";
import { Section } from "./engine4";
import { FONT } from "./kit4";
import { getSpecs } from "./Full4";

const outline = (w: number): React.CSSProperties => ({ WebkitTextStroke: `${w}px #000`, paintOrder: "stroke fill", textShadow: "0 8px 24px rgba(0,0,0,0.6)" });
const Thumb: React.FC = () => {
  const sp = getSpecs();
  const W = 1180, fill = 0.86;
  return (
    <AbsoluteFill>
      <Sequence from={-140} layout="none"><AbsoluteFill style={{ filter: "brightness(1.15) saturate(1.15)" }}><Section spec={sp[0]} /></AbsoluteFill></Sequence>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0) 40%, rgba(0,0,0,0) 62%, rgba(0,0,0,0.55) 100%)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 30, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontStyle: "italic", lineHeight: 1.02 }}>
        <div style={{ fontSize: 132, color: "#fff", ...outline(16) }}>ГЕРМАНИЯ ЖЕҢІСКЕ</div>
        <div style={{ fontSize: 96, color: "#FFD21F", whiteSpace: "nowrap", ...outline(14) }}>ҚАНШАЛЫҚТЫ ЖАҚЫН БОЛДЫ?</div>
      </div>
      {/* victory bar: almost full, then a gap marked "?" */}
      <div style={{ position: "absolute", left: 90, top: 790, width: W }}>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 44, color: "#fff", marginBottom: 10, ...outline(8) }}>ЖЕҢІС</div>
        <div style={{ position: "relative", width: W, height: 74, borderRadius: 37, background: "rgba(20,20,20,0.85)", border: "6px solid #fff", boxShadow: "0 10px 26px rgba(0,0,0,0.6)", overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${fill * 100}%`, background: "linear-gradient(90deg, #8E1F1F, #E0262E)" }} />
          <div style={{ position: "absolute", left: `${fill * 100}%`, top: 0, bottom: 0, width: 8, marginLeft: -4, background: "#fff" }} />
        </div>
        <div style={{ position: "absolute", left: W * fill + (W * (1 - fill)) / 2 - 34, top: 46, fontFamily: FONT, fontWeight: 900, fontSize: 96, color: "#FFD21F", ...outline(12) }}>?</div>
      </div>
      <div style={{ position: "absolute", left: 1360, top: 790, whiteSpace: "nowrap", transform: "rotate(-6deg)", background: "#E0262E", color: "#fff", fontFamily: FONT, fontWeight: 900,
        fontSize: 80, padding: "6px 34px 10px", borderRadius: 14, border: "6px solid #fff", boxShadow: "0 10px 26px rgba(0,0,0,0.55)" }}>5 КЕДЕРГІ</div>
    </AbsoluteFill>
  );
};
export const Thumb4Comp: React.FC = () => <Composition id="Hist4Thumb" component={Thumb} durationInFrames={1} fps={30} width={1920} height={1080} />;
