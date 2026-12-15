// YouTube thumbnail for KazMap №3 (1920×1080, scaled to 1280×720): bright map frame from the hook, 2-line question, one big element, red sticker.
import React from "react";
import { AbsoluteFill, Composition, Sequence } from "remotion";
import { Section } from "./engine3";
import { Cross, FONT } from "./kit3";
import { Icon } from "./icons3";
import { getSpecs } from "./Full3";

const outline = (w: number): React.CSSProperties => ({ WebkitTextStroke: `${w}px #000`, paintOrder: "stroke fill", textShadow: "0 8px 24px rgba(0,0,0,0.6)" });
const Thumb: React.FC = () => {
  const sp = getSpecs();
  return (
    <AbsoluteFill>
      <Sequence from={-525} layout="none"><AbsoluteFill style={{ filter: "brightness(1.18) saturate(1.15)" }}><Section spec={sp[0]} /></AbsoluteFill></Sequence>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 38%)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 34, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontStyle: "italic", lineHeight: 1.02 }}>
        <div style={{ fontSize: 118, color: "#fff", ...outline(16) }}>ГИТЛЕР КЕҢЕС ОДАҒЫН</div>
        <div style={{ fontSize: 128, color: "#FFD21F", ...outline(16) }}>НЕГЕ ЖАУЛАЙ АЛМАДЫ?</div>
      </div>
      <div style={{ position: "absolute", left: 1400, top: 400 }}>
        <Icon x={190} y={190} g="snow" size={380} k={1} color="#DDEBFF" />
        <Cross x={190} y={190} size={250} k={1} />
      </div>
      <div style={{ position: "absolute", left: 1300, top: 820, transform: "rotate(-6deg)", background: "#E0262E", color: "#fff", fontFamily: FONT, fontWeight: 900,
        fontSize: 82, padding: "6px 34px 10px", borderRadius: 14, border: "6px solid #fff", boxShadow: "0 10px 26px rgba(0,0,0,0.55)" }}>ҚЫС ЕМЕС!</div>
    </AbsoluteFill>
  );
};
export const Thumb3Comp: React.FC = () => <Composition id="Hist3Thumb" component={Thumb} durationInFrames={1} fps={30} width={1920} height={1080} />;
