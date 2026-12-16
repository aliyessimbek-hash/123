// Oil/China episode: one composition per section (rendered separately, joined by scripts_render_hist05.sh).
import React from "react";
import { AbsoluteFill, Composition, useCurrentFrame } from "remotion";
import { secFrames, Section, Spec } from "./engine5";
import { SPECS } from "./specs";

let _specs: Spec[] | null = null;
export const getSpecs = () => (_specs ??= SPECS.map((f) => f()));
const Part: React.FC<{ k: number }> = ({ k }) => {
  useCurrentFrame();
  const sp = getSpecs();
  return <AbsoluteFill><Section spec={sp[k]} prev={k > 0 ? sp[k - 1] : undefined} /></AbsoluteFill>;
};
export const Hist5Comps: React.FC = () => (
  <>
    {SPECS.map((_, k) => (
      <Composition key={k} id={`Oil5S${String(k).padStart(2, "0")}`} component={Part} defaultProps={{ k }}
        durationInFrames={secFrames(k)} fps={30} width={1920} height={1080} />
    ))}
  </>
);
