// Dumps every timed element of the KazMap 06 specs (global seconds) for the music/SFX script.
import { SPECS } from "./src/hist6/specs";
import * as fs from "fs";
const out = SPECS.map((f) => {
  const sp = f();
  return {
    sec: sp.sec, shots: sp.shots.map((s) => s[0]), dates: sp.dates.map((d) => d[0]),
    els: sp.els.map((e: any) => ({ k: e.k, a: e.a, b: e.b ?? null, name: e.pic?.src ?? e.src ?? e.id ?? null, g: e.g ?? null, d: e.d ?? e.gd ?? null, flash: e.flash ?? null, text: e.text ?? null })),
  };
});
fs.writeFileSync("src/hist6/data/events.json", JSON.stringify(out));
console.log("events", out.length);
