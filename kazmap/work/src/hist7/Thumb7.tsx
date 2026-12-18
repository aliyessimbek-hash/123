// YouTube thumbnail for KazMap №7 (1920×1080): the hook's map with the rising spreading across the steppe, an archival photo of
// steppe horsemen on the right, three portraits (Amangeldy, Bokeikhan, Baitursynuly), a 2-line title and a red sticker.
import React from "react";
import { AbsoluteFill, Composition, Sequence, staticFile } from "remotion";
import { Section } from "./engine7";
import { FONT } from "./kit7";
import { getSpecs } from "./Full7";

const outline = (w: number): React.CSSProperties => ({ WebkitTextStroke: `${w}px #000`, paintOrder: "stroke fill", textShadow: "0 8px 24px rgba(0,0,0,0.6)" });
const face = (src: string, name: string, fy = 0.2, z = 1.0) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
    <div style={{ width: 190, height: 190, borderRadius: 95, border: "7px solid #fff", boxShadow: "0 10px 26px rgba(0,0,0,0.6)", overflow: "hidden",
      backgroundImage: `url(${staticFile(`hist7/img/${src}.jpg`)})`, backgroundSize: `${z * 100}% auto`, backgroundPosition: `50% ${fy * 100}%`, backgroundColor: "#222",
      filter: "grayscale(0.25) contrast(1.08)" }} />
    <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 34, color: "#fff", ...outline(6) }}>{name}</div>
  </div>
);
const Thumb: React.FC = () => {
  const sp = getSpecs();
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Sequence from={-600} layout="none"><AbsoluteFill style={{ filter: "brightness(1.2) saturate(1.2)" }}><Section spec={sp[0]} /></AbsoluteFill></Sequence>
      {/* archival photo on the right, cut diagonally */}
      <AbsoluteFill style={{ clipPath: "polygon(62% 0, 100% 0, 100% 100%, 50% 100%)" }}>
        <AbsoluteFill style={{ backgroundImage: `url(${staticFile("hist7/img/kokboru.jpg")})`, backgroundSize: "cover", backgroundPosition: "55% 82%",
          filter: "sepia(0.35) contrast(1.15) brightness(0.95)" }} />
        <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 30%)" }} />
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: 0, clipPath: "polygon(61.6% 0, 62.4% 0, 50.4% 100%, 49.6% 100%)", background: "#FFD21F" }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 36%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.6) 100%)" }} />
      <div style={{ position: "absolute", left: 60, top: 34, fontFamily: FONT, fontWeight: 900, fontStyle: "italic", lineHeight: 1.0 }}>
        <div style={{ fontSize: 104, color: "#fff", whiteSpace: "nowrap", ...outline(14) }}>1916 КӨТЕРІЛІС</div>
        <div style={{ fontSize: 150, color: "#FFD21F", whiteSpace: "nowrap", ...outline(16) }}>КАРТАДА</div>
      </div>
      <div style={{ position: "absolute", left: 60, top: 300, whiteSpace: "nowrap", background: "rgba(10,10,10,0.85)", color: "#fff", fontFamily: FONT, fontWeight: 900,
        fontSize: 72, padding: "4px 30px 8px", borderRadius: 14, border: "5px solid #FFD21F", boxShadow: "0 10px 26px rgba(0,0,0,0.55)" }}>ХОДЖЕНТТЕН ТОРҒАЙҒА ДЕЙІН</div>
      <div style={{ position: "absolute", right: 50, bottom: 40, display: "flex", gap: 26 }}>
        {face("bokeikhanov", "БӨКЕЙХАН", 0.2, 1.15)}{face("amangeldy", "АМАНГЕЛДІ", 0.2, 1.15)}{face("baitursynov", "БАЙТҰРСЫНҰЛЫ", 0.3, 1.05)}
      </div>
      <div style={{ position: "absolute", left: 330, bottom: 46, whiteSpace: "nowrap", transform: "rotate(-5deg)", background: "#E0262E", color: "#fff", fontFamily: FONT, fontWeight: 900,
        fontSize: 76, padding: "6px 34px 10px", borderRadius: 14, border: "6px solid #fff", boxShadow: "0 10px 26px rgba(0,0,0,0.55)" }}>БІР ЖАРЛЫҚ</div>
    </AbsoluteFill>
  );
};
export const Thumb7Comp: React.FC = () => <Composition id="Hist7Thumb" component={Thumb} durationInFrames={1} fps={30} width={1920} height={1080} />;
