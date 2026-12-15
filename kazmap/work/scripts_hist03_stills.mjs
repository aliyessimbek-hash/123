// QA stills: node scripts_hist03_stills.mjs <outdir> SEC:t,t,t SEC:t ...  (t = seconds from section start; "e" = 1 s before end)
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "path";
const BROWSER = "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell";
const serveUrl = path.resolve(process.env.BUNDLE || "out/bundle");
const [outdir, ...jobs] = process.argv.slice(2);
for (const j of jobs) {
  const [sec, ts] = j.split(":");
  const id = `Hist3S${sec.padStart(2, "0")}`;
  const comp = await selectComposition({ serveUrl, id, browserExecutable: BROWSER, logLevel: "error" });
  for (const t of ts.split(",")) {
    const frame = t === "e" ? comp.durationInFrames - 30 : Math.min(comp.durationInFrames - 1, Math.round(parseFloat(t) * 30));
    await renderStill({ serveUrl, composition: comp, frame, output: `${outdir}/s${sec.padStart(2, "0")}_${t}.jpg`, imageFormat: "jpeg", jpegQuality: 70,
      scale: 0.5, browserExecutable: BROWSER, logLevel: "error", chromiumOptions: { gl: "swangle" } });
  }
  console.log("done", id);
}
