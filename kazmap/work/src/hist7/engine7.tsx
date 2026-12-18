// KazMap Tarih №7 (1916) — declarative scene engine (from №2/№3/№6). A section = camera shots + date steps + timed elements.
// Times are global seconds from the narration (data/words.json, Scribe timings), so every event lands on its word.
import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import WORDS from "./data/words.json";
import regions from "./data/regions.json";
import {
  Arrow, C2, camAt, Front, Chip, Cross, DatePill, EIO, fade, FONT, FullPic, Grain, Key, PortraitCard, Pic, Pip, Plate, pop, Route,
  StateTitle, Tiles, Token, view, Vignette, World, WorldSvg, wp, clamp01, W, H,
} from "./kit7";
import { Glyph, Icon } from "./icons7";

export type LL = [number, number];
type SecW = { sec: number; s: number; e: number; words: [string, number, number][] };
export const SECS = WORDS.secs as SecW[];
export const TOTAL = WORDS.dur;
export const secW = (k: number) => SECS.find((x) => x.sec === k)!;
export const secFrames = (k: number) => Math.round((secW(k).e - secW(k).s) * 30);

const norm = (w: string) => w.toLowerCase().replace(/[«»"„“.,!?:;…—()–-]/g, "");
// q("Нарва") → start of the n-th match of this word sequence (prefix match per word; trailing "=" = exact word).
export const cues = (k: number) => {
  const ws = secW(k).words;
  const find = (phrase: string, n: number) => {
    const toks = phrase.split(/\s+/).filter(Boolean);
    let hit = 0;
    for (let i = 0; i + toks.length <= ws.length; i++) {
      const ok = toks.every((tk, j) => {
        const ex = tk.endsWith("=");
        const a = norm(ws[i + j][0]), b = norm(ex ? tk.slice(0, -1) : tk);
        return ex ? a === b : a.startsWith(b);
      });
      if (ok && hit++ === n) {
        if (typeof process !== "undefined" && process.env && process.env.CUEDBG) {
          const w0 = ws[i][0], t0 = toks[0];
          if ((/^[А-ЯӘҒҚҢӨҰҮҺІЁA-Z]/.test(t0) && !/^[«"]?[А-ЯӘҒҚҢӨҰҮҺІЁA-Z]/.test(w0)) || norm(w0).length - norm(t0.replace(/=$/, "")).length > 3)
            console.log(`CUE ${k} «${phrase}» -> ${ws.slice(i, i + toks.length).map((x) => x[0]).join(" ")} @${ws[i][1].toFixed(1)}`);
        }
        return [i, i + toks.length - 1];
      }
    }
    throw new Error(`cue not found in section ${k}: «${phrase}» #${n}`);
  };
  const q = (phrase: string, n = 0) => ws[find(phrase, n)[0]][1];
  const qe = (phrase: string, n = 0) => ws[find(phrase, n)[1]][2];
  return { q, qe, S: secW(k).s, E: secW(k).e, words: ws };
};

type Base = { a: number; b?: number };
export type El = Base & (
  | { k: "reg"; id: string; color: string; grow?: LL; gd?: number; flash?: number; hatch?: boolean; ol?: number; op?: number }
  | { k: "title"; ll: LL; text: string; size?: number; color?: string }
  | { k: "plate"; ll: LL; text: string; side?: "r" | "l" | "t" | "b"; size?: number; dot?: boolean }
  | { k: "word"; ll: LL; text: string; size?: number; color?: string; italic?: boolean }
  | { k: "tok"; ll: LL; pic: Pic; name?: string; size?: number; to?: LL; mv?: [number, number]; x?: number; ring?: string }
  | { k: "card"; pic: Pic; name: string; years?: string; sub?: string; side?: "l" | "r" }
  | { k: "pip"; pic: Pic; cap?: string; big?: boolean }
  | { k: "full"; pic: Pic; cap?: string; year?: string; fit?: "cover" | "contain"; from?: [number, number, number]; to?: [number, number, number] }
  | { k: "chip"; ll: LL; text: string; dx?: number; dy?: number; bg?: string; fg?: string; size?: number; g?: Glyph }
  | { k: "arrow"; pts: LL[]; d?: number; color?: string; width?: number }
  | { k: "route"; pts: LL[]; d?: number; color?: string }
  | { k: "front"; pts: LL[]; d?: number; color?: string }
  | { k: "x"; ll: LL; size?: number }
  | { k: "icon"; ll: LL; g: Glyph; size?: number; label?: string; color?: string; bob?: boolean; to?: LL; mv?: [number, number]; disc?: boolean }
  | { k: "pulse"; ll: LL; r?: number; color?: string }
  | { k: "big"; text: string; sub?: string; color?: string; y?: number }
  | { k: "reasons"; items: [Glyph, string][]; lit: number; on?: number; title?: string; color?: string }
  | { k: "dim" } // darken the map (ref 12:46 recap / focus moments)
);
export type Shot = [number, number, number, number]; // [t, lon, lat, w(deg)]
export type Spec = { sec: number; shots: Shot[]; dates: [number, string][]; els: El[] };

const RG = regions as Record<string, string>;
const winK = (t: number, a: number, b: number, S: number, E: number, d = 0.4) =>
  (a <= S + 0.01 ? (t >= a ? 1 : 0) : fade(t, a, d)) * (b >= E - 0.01 ? 1 : 1 - fade(t, b, d));

// camera: each shot flies in over min(2 s, half the gap) then drifts slowly inward (ref: the map never stands still)
export const keysOf = (shots: Shot[], start: Shot | null, E: number): Key[] => {
  const keys: Key[] = [];
  let prev = start ?? shots[0];
  if (start) keys.push({ t: shots[0][0] - 0.001, lon: start[1], lat: start[2], w: start[3] });
  shots.forEach((sh, i) => {
    const next = i + 1 < shots.length ? shots[i + 1][0] : E;
    const fly = i === 0 && !start ? 0 : Math.min(2.0, Math.max(0.7, (next - sh[0]) * 0.5));
    keys.push({ t: sh[0] + fly, lon: sh[1], lat: sh[2], w: sh[3] });
    keys.push({ t: next, lon: sh[1] + (sh[1] - prev[1]) * 0.01, lat: sh[2] + (sh[2] - prev[2]) * 0.01, w: sh[3] * 0.95, ease: (x) => x });
    prev = sh;
  });
  return keys.sort((a, b) => a.t - b.t);
};
export const endShot = (sp: Spec): Shot => {
  const sh = widen(sp.shots);
  const l = sh[sh.length - 1];
  const f = sh.length > 1 ? sh[sh.length - 2] : l;
  return [0, l[1] + (l[1] - f[1]) * 0.01, l[2] + (l[2] - f[2]) * 0.01, l[3] * 0.95];
};

const MAP_KINDS = ["reg", "arrow", "route", "front"];
// Context labels (seas always; cities from a given section on) — shown automatically when the zoom suits them.
type Ctx = { ll: LL; text: string; sea?: boolean; from?: number; to?: number; w0: number; w1: number };
const CTX: Ctx[] = [
  { ll: [19.3, 57.6], text: "Балтық теңізі", sea: true, w0: 7, w1: 70 }, { ll: [34.2, 43.1], text: "Қара теңіз", sea: true, w0: 7, w1: 90 },
  { ll: [50.6, 42.3], text: "Каспий теңізі", sea: true, w0: 9, w1: 110 }, { ll: [3.5, 56.2], text: "Солтүстік теңіз", sea: true, w0: 8, w1: 70 },
  { ll: [59.9, 45.1], text: "Арал теңізі", sea: true, w0: 6, w1: 70 }, { ll: [74.6, 46.15], text: "Балқаш", sea: true, w0: 5, w1: 45 },
  { ll: [77.3, 42.45], text: "Ыстықкөл", sea: true, w0: 3, w1: 24 },
  { ll: [37.62, 55.75], text: "Мәскеу", w0: 6, w1: 80 }, { ll: [30.31, 59.95], text: "Петроград", w0: 6, w1: 80 },
  { ll: [30.52, 50.45], text: "Киев", w0: 5, w1: 45 }, { ll: [27.56, 53.9], text: "Минск", w0: 5, w1: 45 },
  { ll: [21.01, 52.23], text: "Варшава", w0: 5, w1: 45 }, { ll: [13.4, 52.52], text: "Берлин", w0: 4, w1: 80 }, { ll: [16.37, 48.2], text: "Вена", w0: 5, w1: 40 },
  { ll: [2.35, 48.86], text: "Париж", w0: 4, w1: 70 }, { ll: [-0.12, 51.5], text: "Лондон", w0: 4, w1: 70 },
  { ll: [50.1, 53.2], text: "Самара", w0: 5, w1: 50 }, { ll: [55.1, 51.77], text: "Орынбор", w0: 4, w1: 70 },
  { ll: [51.37, 51.23], text: "Орал", w0: 4, w1: 40 }, { ll: [63.47, 49.63], text: "Торғай", w0: 3, w1: 60 },
  { ll: [63.62, 53.21], text: "Қостанай", w0: 3, w1: 30 }, { ll: [57.2, 50.28], text: "Ақтөбе", w0: 3, w1: 30 },
  { ll: [71.45, 51.17], text: "Ақмола", w0: 4, w1: 45 }, { ll: [80.25, 50.41], text: "Семей", w0: 4, w1: 45 }, { ll: [69.15, 54.87], text: "Петропавл", w0: 4, w1: 30 },
  { ll: [69.28, 41.31], text: "Ташкент", w0: 4, w1: 70 }, { ll: [76.95, 43.25], text: "Верный", w0: 3, w1: 70 },
  { ll: [69.62, 40.28], text: "Ходжент", w0: 3, w1: 30 }, { ll: [67.84, 40.12], text: "Жизақ", w0: 3, w1: 30 }, { ll: [66.96, 39.65], text: "Самарқанд", w0: 4, w1: 40 },
  { ll: [64.42, 39.77], text: "Бұхара", w0: 4, w1: 40 }, { ll: [65.51, 44.85], text: "Перовск", w0: 3, w1: 26 },
  { ll: [78.39, 42.49], text: "Қарақол", w0: 2.5, w1: 26 }, { ll: [75.3, 42.84], text: "Тоқмақ", w0: 2.5, w1: 20 },
  { ll: [74.59, 42.87], text: "Пішпек", w0: 2.5, w1: 20 }, { ll: [81.32, 43.92], text: "Құлжа", w0: 3, w1: 30 }, { ll: [80.26, 41.17], text: "Ақсу", w0: 3, w1: 30 },
  { ll: [72.8, 40.53], text: "Ош", w0: 2.5, w1: 20 }, { ll: [71.78, 40.39], text: "Ферғана", w0: 2.5, w1: 22 },
  { ll: [58.57, 51.2], text: "Орск", w0: 3, w1: 26 },
];
// Automatic state names for visible fills (ref: state names sit on the map all the time). Anchor nearest the screen centre wins.
type RN = { ids: string[]; text: string; at: LL[]; w0: number; w1: number; size?: number; from?: number; to?: number };
const RNAMES: RN[] = [
  { ids: ["de14"], text: "ГЕРМАНИЯ", at: [[10.2, 51.2], [10.8, 50.5], [9.5, 52], [12, 49.6]], w0: 6, w1: 150, size: 34 },
  { ids: ["fr14"], text: "ФРАНЦИЯ", at: [[2.4, 46.6], [1.5, 47.4], [3.4, 45.8]], w0: 6, w1: 120, size: 32 },
  { ids: ["uk14"], text: "БРИТАНИЯ", at: [[-1.8, 52.7], [-2.6, 54.2]], w0: 6, w1: 100, size: 28 },
  { ids: ["ru14"], text: "РЕСЕЙ ИМПЕРИЯСЫ", at: [[42, 57], [48, 58], [36, 55], [60, 60], [90, 62]], w0: 14, w1: 400 },
  { ids: ["ah14"], text: "АВСТРИЯ-ВЕНГРИЯ", at: [[18, 47.6], [20, 47], [16, 48.3]], w0: 8, w1: 90, size: 26 },
  { ids: ["it14"], text: "ИТАЛИЯ", at: [[12.8, 42.9], [14.3, 41.3], [11.5, 44.2]], w0: 7, w1: 90, size: 26 },
  { ids: ["ot14"], text: "ОСМАН ИМПЕРИЯСЫ", at: [[34, 39], [38, 38.6]], w0: 10, w1: 120, size: 26 },
  { ids: ["steppe"], text: "ДАЛА ӨЛКЕСІ", at: [[66, 50.3], [70, 50], [62, 50]], w0: 14, w1: 90, size: 34 },
  { ids: ["turk"], text: "ТҮРКІСТАН ӨЛКЕСІ", at: [[66.5, 43.6], [70, 43.2], [63, 42]], w0: 14, w1: 90, size: 34 },
  { ids: ["ob_ural"], text: "ОРАЛ ОБЛ.", at: [[54.5, 48.6], [53.5, 49.6]], w0: 9, w1: 60, size: 22 },
  { ids: ["ob_turgai"], text: "ТОРҒАЙ ОБЛ.", at: [[61.5, 50.6], [62, 48.8]], w0: 9, w1: 60, size: 22 },
  { ids: ["ob_akmola"], text: "АҚМОЛА ОБЛ.", at: [[70.2, 50.2], [70, 52.5]], w0: 9, w1: 60, size: 22 },
  { ids: ["ob_semey"], text: "СЕМЕЙ ОБЛ.", at: [[79.5, 49.4], [78.5, 50.6]], w0: 9, w1: 60, size: 22 },
  { ids: ["ob_syr"], text: "СЫРДАРИЯ ОБЛ.", at: [[66.5, 44.4], [68.5, 44]], w0: 9, w1: 60, size: 22 },
  { ids: ["ob_zhet"], text: "ЖЕТІСУ ОБЛ.", at: [[77.5, 44.8], [76.5, 44.6]], w0: 7, w1: 60, size: 22 },
  { ids: ["ob_ferg"], text: "ФЕРҒАНА", at: [[72.4, 40.8], [73.5, 39.2]], w0: 7, w1: 40, size: 20 },
  { ids: ["ob_samk"], text: "САМАРҚАНД", at: [[67.2, 40.6], [68.3, 40.2]], w0: 7, w1: 40, size: 20 },
  { ids: ["ob_trans"], text: "КАСПИЙ СЫРТЫ", at: [[57.5, 39.8], [56.5, 41]], w0: 9, w1: 60, size: 20 },
  { ids: ["ob_bukey"], text: "БӨКЕЙ ОРДАСЫ", at: [[49.2, 48.4], [48.8, 49]], w0: 7, w1: 40, size: 20 },
  { ids: ["bukhara"], text: "БҰХАР ӘМІРЛІГІ", at: [[64.8, 38.9], [67.5, 38.4]], w0: 8, w1: 60, size: 20 },
  { ids: ["khiva"], text: "ХИУА", at: [[60.2, 41.8], [60.4, 42.2]], w0: 7, w1: 40, size: 18 },
  { ids: ["xj", "china14"], text: "ҚЫТАЙ", at: [[84.5, 42.0], [83, 40.8], [88, 41.5], [100, 36]], w0: 8, w1: 260, size: 32 },
  { ids: ["persia", "iran"], text: "ПАРСЫ", at: [[55, 33], [53, 34]], w0: 10, w1: 120, size: 26 },
  { ids: ["afg"], text: "АУҒАНСТАН", at: [[66, 34], [65, 33.5]], w0: 10, w1: 90, size: 22 },
  { ids: ["kz"], text: "ҚАЗАҚСТАН", at: [[67, 48.3], [72, 49.5], [62, 47.5]], w0: 10, w1: 200, size: 32 },
  { ids: ["mong", "mong14"], text: "МОҢҒОЛИЯ", at: [[103, 46.8], [100, 46]], w0: 12, w1: 200, size: 26 },
];
// Zoomed-in shots read better a little wider (cities and seas stay in frame).
function widen(sh: Shot[]): Shot[] { return sh.map(([t, lo, la, w]) => [t, lo, la, w < 26 ? w * 1.3 : w]); }
const _unused_widen = (sh: Shot[]): Shot[] => sh.map(([t, lo, la, w]) => [t, lo, la, w < 26 ? w * 1.3 : w]);
// images that actually exist (written by scripts_hist2_imgs.py); elements whose picture is missing are skipped
import AVAIL from "./data/imgs.json";
const HAS = new Set<string>(AVAIL as string[]);
const picOk = (e: El) => !("pic" in e) || e.k === "card" || HAS.has((e as any).pic.src);
const noPic = (e: El): El => (e.k === "card" && !HAS.has(e.pic.src) ? { ...e, pic: { ...e.pic, src: "" } } : e);

export const Section: React.FC<{ spec: Spec; prev?: Spec }> = ({ spec, prev }) => {
  const S = secW(spec.sec).s, E = secW(spec.sec).e;
  const f = useCurrentFrame();
  const t = S + f / 30;
  const cam = camAt(keysOf(widen(spec.shots), prev ? endShot(prev) : null, E), t);
  const { at, s } = view(cam);
  const els = spec.els.filter(picOk).map(noPic).map((e) => ({ ...e, b: e.b ?? (e.k === "reg" ? E + 1 : E - 0.5) }));
  const placed: [number, number][] = [];
  const vis = (e: El & { b: number }) => t >= e.a - 0.01 && t <= e.b + 0.6;
  const K = (e: El & { b: number }, d = 0.4) => winK(t, e.a, e.b, S, E, d);
  const regs = els.filter((e) => e.k === "reg" && vis(e)) as (Extract<El, { k: "reg" }> & { b: number })[];
  const lines = els.filter((e) => (e.k === "arrow" || e.k === "route" || e.k === "front") && vis(e));
  const dim = els.filter((e) => e.k === "dim" && vis(e)).reduce((m, e) => Math.max(m, K(e, 0.5)), 0);
  const fulls = els.filter((e) => e.k === "full" && vis(e));
  const top = els.filter((e) => !MAP_KINDS.includes(e.k) && e.k !== "full" && e.k !== "dim" && e.k !== "card" && vis(e));
  const cards = els.filter((e) => e.k === "card" && vis(e)); // drawn above full-screen photos (a portrait over its event)

  const grow = (e: (typeof regs)[0]) => {
    if (!e.grow) return null;
    const k = interpolate(t, [e.a, e.a + (e.gd ?? 1.6)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EIO });
    return k >= 1 ? null : k;
  };

  return (
    <AbsoluteFill style={{ background: "#0F1218", overflow: "hidden" }}>
      <World cam={cam}>
        <Tiles cam={cam} />
        {/* fills: composited normally among themselves, the whole layer overlay-blended onto the relief */}
        <WorldSvg style={{ mixBlendMode: "overlay" }}>
          <defs>
            {regs.map((e, i) => {
              const g = grow(e);
              if (g === null) return null;
              const [x, y] = wp(...e.grow!);
              return <clipPath key={i} id={`gr${spec.sec}_${i}`}><circle cx={x} cy={y} r={60 + g * 2600} /></clipPath>;
            })}
            {regs.filter((e) => e.hatch).map((e, i) => (
              <pattern key={i} id={`h_${e.id}_${i}`} width={18 / s} height={18 / s} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <rect width={9 / s} height={18 / s} fill={e.color} />
              </pattern>
            ))}
          </defs>
          {(cam.lon + cam.w * 0.6 > 180 ? [0, 16384] : [0]).map((dx) => <g key={dx} transform={`translate(${dx},0)`}>{regs.map((e, i) => {
            const k = K(e, 0.6) * (e.op ?? 1);
            const g = grow(e);
            const hi = regs.filter((x) => x.hatch).indexOf(e);
            return <path key={i} d={RG[e.id]} fill={e.hatch ? `url(#h_${e.id}_${hi})` : e.color} opacity={e.grow ? (t >= e.a ? Math.min(1, k * 2) : 0) : k}
              clipPath={g !== null && dx === 0 ? `url(#gr${spec.sec}_${i})` : undefined} />;
          })}</g>)}
        </WorldSvg>
        {/* borders + flashes, normal blend */}
        <WorldSvg>
          {(cam.lon + cam.w * 0.6 > 180 ? [0, 16384] : [0]).map((dx) => <g key={dx} transform={`translate(${dx},0)`}>{regs.map((e, i) => {
            if (e.hatch) return null;
            const k = K(e, 0.6) * (e.op ?? 1);
            const g = grow(e);
            const fl = e.flash !== undefined ? interpolate(t, [e.flash, e.flash + 0.25, e.flash + 1.4], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;
            const w = (e.ol ?? 1.3) + 2.2 * fl;
            return (
              <g key={i} clipPath={g !== null ? `url(#gr${spec.sec}_${i})` : undefined} opacity={g !== null ? 1 : k}>
                {fl > 0 && <path d={RG[e.id]} fill="#fff" fillOpacity={0.28 * fl} />}
                <path d={RG[e.id]} fill="none" stroke="#fff" strokeOpacity={0.85} strokeWidth={w / s} strokeLinejoin="round" />
              </g>
            );
          })}</g>)}
          {lines.map((e, i) => {
            const k = K(e, 0.35);
            if (e.k === "arrow") {
              const kk = interpolate(t, [e.a, e.a + (e.d ?? 1.6)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EIO });
              return <Arrow key={i} pts={e.pts} k={kk} s={s} color={e.color} width={e.width} o={k} />;
            }
            if (e.k === "front") {
              const kk = interpolate(t, [e.a, e.a + (e.d ?? 1.4)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EIO });
              return <Front key={i} pts={e.pts} k={kk} s={s} color={e.color} o={k} />;
            }
            if (e.k === "route") {
              const kk = interpolate(t, [e.a, e.a + (e.d ?? 2.5)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EIO });
              return <Route key={i} pts={e.pts} k={kk} s={s} color={e.color} o={k} />;
            }
            return null;
          })}
        </WorldSvg>
      </World>
      {/* preload pictures shortly before they appear, so CSS-background cards never render empty */}
      {[...new Set(els.filter((e) => "pic" in e && (e as any).pic.src && t > e.a - 3 && t < e.b + 1).map((e) => (e as any).pic.src as string))].map((src) => (
        <Img key={"p" + src} src={staticFile(`hist7/img/${src}.jpg`)} style={{ position: "absolute", width: 2, height: 2, opacity: 0 }} />
      ))}
      {(() => { placed.length = 0; return null; })()}
      {RNAMES.map((r, i) => ({ r, i, a: Math.max(-1, ...regs.filter((e) => r.ids.includes(e.id)).map((e) => e.a)) })).sort((p, q2) => q2.a - p.a).map(({ r, i }) => {
        if ((r.from !== undefined && spec.sec < r.from) || (r.to !== undefined && spec.sec >= r.to)) return null;
        const vr = regs.filter((e) => r.ids.includes(e.id) && !e.hatch && (e.op ?? 1) > 0.5);
        if (!vr.length || fulls.length) return null;
        const k = Math.max(...vr.map((e) => K(e, 0.6))) * clamp01((t - Math.max(...vr.map((e) => e.a)) - 0.4) / 0.5);
        const w = cam.w;
        const o = k * Math.min(clamp01((w - r.w0) / (r.w0 * 0.3)), clamp01((r.w1 - w) / (r.w1 * 0.25))) * (1 - dim);
        if (o <= 0.01) return null;
        const busy = top.filter((e) => "ll" in e && e.k !== "title" && K(e) > 0).map((e) => at(...((e as any).ll as LL)));
        const pts = r.at.map((ll) => at(...ll)).filter(([x, y]) => x > 220 && x < W - 220 && y > 110 && y < H - 150)
          .filter(([x, y]) => !busy.some(([bx, by]) => Math.abs(bx - x) < 230 && Math.abs(by - y) < 55))
          .filter(([x, y]) => !top.some((e) => e.k === "big" && K(e) > 0 && Math.abs(x - W / 2) < 600 && Math.abs(y - (H / 2 + (e.y ?? 0))) < 200));
        if (!pts.length) return null;
        const [x, y] = pts.sort((a, b) => Math.hypot(a[0] - W / 2, a[1] - H / 2) - Math.hypot(b[0] - W / 2, b[1] - H / 2))[0];
        const clash = top.some((e) => e.k === "title" && K(e) > 0 && (e.text === r.text || (() => { const [tx, ty] = at(...e.ll); return Math.abs(tx - x) < 420 && Math.abs(ty - y) < 120; })()));
        if (clash || placed.some(([px, py]) => Math.abs(px - x) < 380 && Math.abs(py - y) < 90)) return null;
        placed.push([x, y]);
        const sz = (r.size ?? 38) * (w > 120 ? 0.85 : 1);
        return <StateTitle key={"r" + i} x={x} y={y} text={r.text} k={o * 0.92} size={sz} />;
      })}
      {CTX.map((c, i) => {
        if ((c.from !== undefined && spec.sec < c.from) || (c.to !== undefined && spec.sec >= c.to)) return null;
        const w = cam.w;
        const o = Math.min(clamp01((w - c.w0) / (c.w0 * 0.3)), clamp01((c.w1 - w) / (c.w1 * 0.25)));
        if (o <= 0) return null;
        const near = top.some((e) => "ll" in e && Math.hypot((e as any).ll[0] - c.ll[0], (e as any).ll[1] - c.ll[1]) < 0.6 && K(e) > 0);
        if (near && !c.sea) return null;
        const [x, y] = at(...c.ll);
        if (x < -200 || x > W + 200 || y < -60 || y > H + 60) return null;
        return c.sea ? (
          <div key={"c" + i} style={{ position: "absolute", left: x, top: y, transform: "translate(-50%,-50%)", opacity: 0.75 * o, color: "#A9C3E6", fontFamily: FONT, fontWeight: 700,
            fontStyle: "italic", fontSize: 22, letterSpacing: 3, whiteSpace: "nowrap", textShadow: "0 1px 4px rgba(0,0,0,0.7)" }}>{c.text.toUpperCase()}</div>
        ) : (
          <div key={"c" + i} style={{ position: "absolute", left: x, top: y, opacity: 0.92 * o }}>
            <div style={{ position: "absolute", left: -4, top: -4, width: 8, height: 8, borderRadius: 4, background: "#fff", boxShadow: "0 0 0 2px rgba(0,0,0,0.55)" }} />
            <div style={{ position: "absolute", left: 9, top: -13, color: "#fff", fontFamily: FONT, fontWeight: 700, fontSize: 19, whiteSpace: "nowrap", textShadow: "0 1px 4px rgba(0,0,0,0.9)" }}>{c.text}</div>
          </div>
        );
      })}
      {dim > 0 && <AbsoluteFill style={{ background: `rgba(0,0,0,${0.5 * dim})` }} />}

      {top.map((e, i) => {
        const k = K(e);
        if (k <= 0) return null;
        const pk = pop(t, e.a) * (e.b >= E - 0.01 ? 1 : 1 - fade(t, e.b, 0.3));
        const mv = (ll: LL, to?: LL, m?: [number, number]): LL => {
          if (!to || !m) return ll;
          const u = interpolate(t, m, [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EIO });
          return [ll[0] + (to[0] - ll[0]) * u, ll[1] + (to[1] - ll[1]) * u];
        };
        switch (e.k) {
          case "title": { const [x, y] = at(...e.ll); return <StateTitle key={i} x={x} y={y} text={e.text} k={k} size={e.size} color={e.color} />; }
          case "plate": { const [x, y] = at(...e.ll); return <Plate key={i} x={x} y={y} text={e.text} k={pk} side={e.side} size={e.size} dot={e.dot ?? true} />; }
          case "word": { const [x, y] = at(...e.ll); return (
            <div key={i} style={{ position: "absolute", left: x, top: y, opacity: k, transform: "translate(-50%,-50%)", color: e.color ?? "#fff", fontFamily: FONT, fontWeight: 800,
              fontStyle: e.italic ? "italic" : "normal", fontSize: e.size ?? 24, letterSpacing: 1.5, whiteSpace: "nowrap", textShadow: "0 2px 8px rgba(0,0,0,0.6)" }}>{e.text}</div>); }
          case "tok": { const [x, y] = at(...mv(e.ll, e.to, e.mv)); return (
            <React.Fragment key={i}><Token x={x} y={y} pic={e.pic} name={e.name} size={e.size ?? 84} k={pk} ring={e.ring} />
              {e.x !== undefined && <Cross x={x} y={y} size={(e.size ?? 84) * 1.2} k={pop(t, e.x)} />}</React.Fragment>); }
          case "card": return <PortraitCard key={i} t={t} at={e.a} out={e.b} pic={e.pic} name={e.name} years={e.years} sub={e.sub} side={e.side} />;
          case "pip": return <Pip key={i} t={t} at={e.a} out={e.b} pic={e.pic} cap={e.cap} big={e.big} />;
          case "chip": { const [x, y] = at(...e.ll); return <Chip key={i} x={Math.max(260, Math.min(W - 260, x + (e.dx ?? 0)))} y={Math.max(90, Math.min(H - 190, y + (e.dy ?? 0)))} text={e.text} k={pk} bg={e.bg} fg={e.fg} size={e.size}
            icon={e.g ? <Icon g={e.g} size={(e.size ?? 34) * 1.1} inline color={e.fg ?? "#121212"} /> : undefined} />; }
          case "x": { const [x, y] = at(...e.ll); return <Cross key={i} x={x} y={y} size={e.size ?? 70} k={pk} />; }
          case "icon": { const [x, y] = at(...mv(e.ll, e.to, e.mv)); return <Icon key={i} x={x} y={y + (e.bob ? Math.sin(t * 2.6 + i) * 3 : 0)} g={e.g} size={e.size ?? 52} k={pk} label={e.label} color={e.color} disc={e.disc} />; }
          case "pulse": { const [x, y] = at(...e.ll); return <Pulse key={i} x={x} y={y} t={t} r={e.r ?? 18} o={k} color={e.color} />; }
          case "big": return <Big key={i} t={t} a={e.a} k={k} text={e.text} sub={e.sub} color={e.color} y={e.y} />;
          case "reasons": return <Reasons key={i} t={t} k={k} items={e.items} lit={e.lit} on={e.on} title={e.title} color={e.color} />;
          default: return null;
        }
      })}

      <Vignette />
      <DatePill t={t} steps={spec.dates} />
      {fulls.map((e, i) => {
        if (e.k !== "full") return null;
        const k = winK(t, e.a, e.b, S, E, 0.5);
        return <AbsoluteFill key={i} style={{ opacity: k }}><FullPic t={t - e.a} dur={e.b - e.a} pic={e.pic} cap={e.cap} year={e.year} fit={e.fit} from={e.from} to={e.to} /></AbsoluteFill>;
      })}
      {cards.map((e, i) => e.k === "card" ? <PortraitCard key={"cd" + i} t={t} at={e.a} out={e.b} pic={e.pic} name={e.name} years={e.years} sub={e.sub} side={e.side} /> : null)}
      <Grain f={f} />
      {spec.sec === 0 && <AbsoluteFill style={{ background: "#000", opacity: 1 - fade(t, 0, 1.2) }} />}
    </AbsoluteFill>
  );
};

const Pulse: React.FC<{ x: number; y: number; t: number; o: number; r: number; color?: string }> = ({ x, y, t, o, r, color = "#FFD24A" }) => (
  <svg style={{ position: "absolute", left: x - 100, top: y - 100, opacity: o }} width={200} height={200} viewBox="-100 -100 200 200">
    {[0, 0.5].map((ph) => { const p = (t * 0.9 + ph) % 1; return <circle key={ph} r={r + p * 60} fill="none" stroke={color} strokeWidth={3} opacity={(1 - p) * 0.85} />; })}
    <circle r={r * 0.55} fill={color} stroke="#1a1a1a" strokeWidth={2.5} />
  </svg>
);

// Big centred figure (ref 2:47 «14 000 000» style: huge white digits, gold caption, dark band).
const Big: React.FC<{ t: number; a: number; k: number; text: string; sub?: string; color?: string; y?: number }> = ({ t, a, k, text, sub, color = "#fff", y = 0 }) => {
  const kk = pop(t, a, 0.4);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: k, transform: `translateY(${y}px)` }}>
      <div style={{ background: "rgba(10,10,10,0.72)", padding: "18px 60px 22px", borderRadius: 18, textAlign: "center", transform: `scale(${0.9 + 0.1 * kk})`, border: "1.5px solid rgba(242,194,48,0.35)" }}>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 96, color, lineHeight: 1, letterSpacing: 1 }}>{text}</div>
        {sub && <div style={{ fontFamily: FONT, fontWeight: 800, fontStyle: "italic", fontSize: 34, color: C2.gold, marginTop: 12 }}>{sub}</div>}
      </div>
    </AbsoluteFill>
  );
};

// Reasons row (ref 12:46 / 20:30: icon slots at the top, the newest lights up).
const Reasons: React.FC<{ t: number; k: number; items: [Glyph, string][]; lit: number; on?: number; title?: string; color?: string }> = ({ t, k, items, lit, on, title, color = C2.gold }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 46, display: "flex", flexDirection: "column", alignItems: "center", opacity: k }}>
    {title && <div style={{ fontFamily: FONT, fontWeight: 900, fontStyle: "italic", fontSize: 30, color: "#fff", marginBottom: 12, textShadow: "0 2px 8px rgba(0,0,0,0.8)" }}>{title}</div>}
    <div style={{ display: "flex", gap: 34 }}>
      {items.map(([g, label], i) => {
        const isOn = i < lit;
        const kk = isOn ? (on !== undefined && i === lit - 1 ? pop(t, on, 0.4) : 1) : 0;
        return (
          <div key={i} style={{ width: 210, textAlign: "center" }}>
            <div style={{ width: 104, height: 104, margin: "0 auto", borderRadius: 52, border: `3px solid ${isOn ? color : "rgba(255,255,255,0.35)"}`,
              background: isOn ? "rgba(26,20,10,0.92)" : "rgba(20,20,20,0.6)", display: "flex", alignItems: "center", justifyContent: "center",
              transform: `scale(${0.86 + 0.14 * kk})`, boxShadow: isOn ? `0 0 ${20 * kk}px ${color}99` : "none" }}>
              {isOn ? <div style={{ opacity: kk }}><Icon g={g} size={74} inline color="#F2E6C8" /></div>
                : <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 42, color: "rgba(255,255,255,0.4)" }}>{i + 1}</div>}
            </div>
            <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 20, color: "#fff", marginTop: 9, opacity: isOn ? kk : 0, textShadow: "0 2px 6px rgba(0,0,0,0.95)", lineHeight: 1.15 }}>{label}</div>
          </div>
        );
      })}
    </div>
  </div>
);
