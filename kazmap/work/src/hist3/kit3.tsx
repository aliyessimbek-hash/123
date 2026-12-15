// KazMap Tarih №3 — map kit (from №2 v2) (quality pass after video №1; see history/STYLE_BIBLE.md «v2»).
// ref = second in the Kingsmap «Russian Empire» reference (technique only; nothing of theirs is used).
//  • relief tile pyramid z6/z7/z8 (public/hist3/t) — sharp at every zoom (ref 6:12 Gangut close-up shows terrain detail)
//  • state fills are OPAQUE saturated colours blended with `overlay` onto a neutral-grey relief → exact colour on flat
//    ground, hills embossed through the fill (ref 6:40 «RUSSIAN EMPIRE» red with Urals relief)
//  • thin white state borders, strong vignette, light grain
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile } from "remotion";
import TILES from "../../public/hist3/tiles.json";
import "../fonts";

export const W = 1920, H = 1080;
export const FONT = "MontX";
const WORLD = 16384; // z6 world width in px = our world unit
export const DEG = WORLD / 360;

export const C2 = {
  ru: "#D7314A", // ref 6:40 Russian red (sampled over flat land ≈ #D52F48)
  swe: "#2F6FDB", pl: "#C99A24", ott: "#E9782A", crim: "#8D45C8", kaz: "#16A89B", dzu: "#6F9A38", qing: "#D8B33C",
  per: "#3E9A5C", fra: "#2B4DA6", pru: "#55657E", aus: "#B9A33A", jap: "#E9E3DA", uk: "#B0325C", khiva: "#88A84A",
  ger: "#4E5B70", gold: "#F2C230", pill: "rgba(18,18,18,0.86)",
  su: "#C9343F", de: "#3F6FB8", ax: "#7C78B8", occ: "#5D86C8", red: "#E0262E",
};

export const wp = (lon: number, lat: number): [number, number] => {
  const s = Math.sin((Math.max(-85, Math.min(85, lat)) * Math.PI) / 180);
  return [((lon + 180) / 360) * WORLD, (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * WORLD];
};

export type Cam = { lon: number; lat: number; w: number };
export type Key = { t: number; lon: number; lat: number; w: number; ease?: (x: number) => number };
export const EIO = Easing.bezier(0.45, 0, 0.25, 1);
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

export const camAt = (keys: Key[], t: number): Cam => {
  if (t <= keys[0].t) return keys[0];
  for (let i = 1; i < keys.length; i++) {
    const a = keys[i - 1], b = keys[i];
    if (t <= b.t) {
      const k = (b.ease ?? EIO)((t - a.t) / Math.max(1e-6, b.t - a.t));
      // zoom-out-then-in for long hops (ref 6:40→6:48: the camera pulls back while travelling)
      const dist = Math.hypot(b.lon - a.lon, b.lat - a.lat);
      const hop = dist > Math.max(a.w, b.w) * 0.9 ? Math.sin(Math.PI * k) * Math.log(dist / Math.max(a.w, b.w) + 1) * 0.55 : 0;
      return { lon: lerp(a.lon, b.lon, k), lat: lerp(a.lat, b.lat, k), w: Math.exp(lerp(Math.log(a.w), Math.log(b.w), k) + hop) };
    }
  }
  return keys[keys.length - 1];
};

export const view = (cam: Cam) => {
  const s = W / (cam.w * DEG); // screen px per world unit
  const [cx, cy] = wp(cam.lon, cam.lat);
  const at = (lon: number, lat: number): [number, number] => {
    const [x, y] = wp(lon, lat);
    return [(x - cx) * s + W / 2, (y - cy) * s + H / 2];
  };
  return { s, cx, cy, at };
};

const TL = TILES as unknown as Record<string, [number, number][]>;
const HAVE: Record<string, Set<string>> = Object.fromEntries(Object.entries(TL).map(([L, a]) => [L, new Set(a.map(([i, j]) => `${i}_${j}`))]));

// World-space container: children are positioned in world units (z6 px).
export const World: React.FC<{ cam: Cam; children: React.ReactNode; style?: React.CSSProperties }> = ({ cam, children, style }) => {
  const { s, cx, cy } = view(cam);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0, transformOrigin: "0 0",
      transform: `translate(${W / 2 - cx * s}px, ${H / 2 - cy * s}px) scale(${s})`, ...style }}>{children}</div>
  );
};

// Relief tiles. Lower level always under the higher one (no holes at patch edges).
export const Tiles: React.FC<{ cam: Cam }> = ({ cam }) => {
  const { s, cx, cy } = view(cam);
  const x0 = cx - W / 2 / s, x1 = cx + W / 2 / s, y0 = cy - H / 2 / s, y1 = cy + H / 2 / s;
  const need = s > 2.2 ? [6, 7, 8] : s > 1.05 ? [6, 7] : [6];
  const imgs: React.ReactNode[] = [];
  for (const L of need) {
    const ts = 1024 / 2 ** (L - 6);
    for (let i = Math.floor(x0 / ts); i <= Math.floor(x1 / ts); i++)
      for (let j = Math.floor(y0 / ts); j <= Math.floor(y1 / ts); j++) {
        if (!HAVE[L]?.has(`${i}_${j}`)) continue;
        imgs.push(<Img key={`${L}_${i}_${j}`} src={staticFile(`hist3/t/${L}_${i}_${j}.jpg`)}
          style={{ position: "absolute", left: i * ts - 0.25, top: j * ts - 0.25, width: ts + 0.5, height: ts + 0.5 }} />);
      }
  }
  return <>{imgs}</>;
};

// SVG layer in world units (big viewport covering Eurasia + Alaska).
const VB = { x: 7000, y: 1000, w: 11500, h: 7000 };
export const WorldSvg: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <svg width={VB.w} height={VB.h} viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`} style={{ position: "absolute", left: VB.x, top: VB.y, overflow: "visible", ...style }}>
    {children}
  </svg>
);

export const pop = (t: number, at: number, dur = 0.3) =>
  interpolate(t, [at, at + dur * 0.7, at + dur], [0, 1.08, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
export const fade = (t: number, at: number, dur = 0.35, out?: number) => {
  const a = interpolate(t, [at, at + dur], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return out === undefined ? a : a * interpolate(t, [out, out + dur], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
};
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));

// Vignette (ref: strong dark corners, centre untouched) + subtle animated grain.
export const Vignette: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(ellipse 72% 68% at 50% 50%, rgba(0,0,0,0) 52%, rgba(0,0,0,0.62) 100%)", pointerEvents: "none" }} />
);
export const Grain: React.FC<{ f: number }> = ({ f }) => (
  <AbsoluteFill style={{ opacity: 0.06, mixBlendMode: "overlay", pointerEvents: "none" }}>
    <svg width={W} height={H}>
      <filter id={`gr${f % 4}`}><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={f % 4} /><feColorMatrix type="saturate" values="0" /></filter>
      <rect width={W} height={H} filter={`url(#gr${f % 4})`} />
    </svg>
  </AbsoluteFill>
);

// Date pill (ref 6:00…: small dark pill bottom-centre, gold digits) — rolls to the next value.
export const DatePill: React.FC<{ t: number; steps: [number, string][]; o?: number }> = ({ t, steps, o = 1 }) => {
  if (!steps.length) return null;
  let i = 0;
  while (i + 1 < steps.length && t >= steps[i + 1][0]) i++;
  const k = i > 0 ? interpolate(t, [steps[i][0], steps[i][0] + 0.35], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EIO }) : 1;
  const cur = steps[i][1], prev = i > 0 ? steps[i - 1][1] : cur;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 975, display: "flex", justifyContent: "center", opacity: o }}>
      <div style={{ position: "relative", background: C2.pill, borderRadius: 30, padding: "0 26px", height: 50, overflow: "hidden", boxShadow: "0 4px 14px rgba(0,0,0,0.45)",
        fontFamily: FONT, fontWeight: 800, fontSize: 34, color: C2.gold, lineHeight: "50px", minWidth: 120, textAlign: "center", border: "1px solid rgba(242,194,48,0.25)" }}>
        <div style={{ transform: `translateY(${-50 * k}px)`, opacity: 1 - k, whiteSpace: "nowrap" }}>{prev}</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, transform: `translateY(${50 * (1 - k)}px)`, opacity: k, whiteSpace: "nowrap" }}>{cur}</div>
      </div>
    </div>
  );
};

// City label on a white plate (ref 6:28 «ST. PETERSBURG», «VYBORG»): small caps dark text, a dot marks the place.
export const Plate: React.FC<{ x: number; y: number; text: string; k: number; size?: number; side?: "r" | "l" | "t" | "b"; dot?: boolean }> = ({ x, y, text, k, size = 23, side = "r", dot = true }) => {
  const off = { r: [14, 0, 0, -50], l: [-14, 0, -100, -50], t: [0, -16, -50, -100], b: [0, 16, -50, 0] }[side];
  return (
    <>
      {dot && <div style={{ position: "absolute", left: x - 6, top: y - 6, width: 12, height: 12, borderRadius: 6, background: "#fff", border: "2.5px solid #1A1A1A", opacity: k, transform: `scale(${k})` }} />}
      <div style={{ position: "absolute", left: x + off[0], top: y + off[1], opacity: Math.min(1, k * 1.4), transform: `translate(${off[2]}%, ${off[3]}%) scale(${0.85 + 0.15 * k})`,
        transformOrigin: side === "l" ? "right center" : "left center", background: "rgba(246,246,246,0.95)", color: "#151515", fontFamily: FONT, fontWeight: 800,
        fontSize: size, padding: "2px 9px", borderRadius: 4, letterSpacing: 0.5, whiteSpace: "nowrap", boxShadow: "0 2px 6px rgba(0,0,0,0.45)" }}>{text}</div>
    </>
  );
};

// State title on the map (ref 6:40 «RUSSIAN EMPIRE»: white Black-Italic caps, soft shadow) — letter-spaced reveal.
export const StateTitle: React.FC<{ x: number; y: number; text: string; k: number; size?: number; color?: string }> = ({ x, y, text, k, size = 46, color = "#fff" }) => (
  <div style={{ position: "absolute", left: x, top: y, opacity: k, transform: `translate(-50%,-50%) scale(${0.94 + 0.06 * k})`, color, fontFamily: FONT, fontWeight: 900,
    fontStyle: "italic", fontSize: size, letterSpacing: 1 + 3 * (1 - k), whiteSpace: "nowrap", textShadow: "0 3px 12px rgba(0,0,0,0.5)" }}>{text}</div>
);

// Image helpers: our image set lives in public/hist3/img (public-domain paintings / photos from Wikimedia Commons).
export type Pic = { src: string; fx?: number; fy?: number; z?: number }; // focal point (0..1) and zoom for crops
const img = (p: Pic) => staticFile(`hist3/img/${p.src}.jpg`);

// Round token cut from a painting (ref 6:24 small round portrait tokens with white rim) + name plate.
export const Token: React.FC<{ x: number; y: number; pic: Pic; name?: string; k: number; size?: number; ring?: string }> = ({ x, y, pic, name, k, size = 84, ring = "#fff" }) => (
  <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${k})`, opacity: Math.min(1, k * 1.5) }}>
    <div style={{ width: size, height: size, borderRadius: "50%", overflow: "hidden", border: `3.5px solid ${ring}`, boxShadow: "0 5px 12px rgba(0,0,0,0.55)",
      backgroundImage: `url(${img(pic)})`, backgroundSize: `${(pic.z ?? 2.2) * 100}%`, backgroundPosition: `${(pic.fx ?? 0.5) * 100}% ${(pic.fy ?? 0.25) * 100}%`, backgroundColor: "#222" }} />
    {name && <div style={{ position: "absolute", left: "50%", top: size + 2, transform: "translateX(-50%)", background: "rgba(246,246,246,0.95)", color: "#151515",
      fontFamily: FONT, fontWeight: 900, fontStyle: "italic", fontSize: Math.max(15, Math.round(size * 0.2)), padding: "1px 8px", borderRadius: 3, whiteSpace: "nowrap" }}>{name}</div>}
  </div>
);

// Portrait card on the LEFT (ref 6:36 «Peter I», 7:20 «Catherine II»: ≈ 0.27 W × 0.65 H painting, rounded, name bottom-left).
export const PortraitCard: React.FC<{ t: number; at: number; out: number; pic: Pic; name: string; years?: string; sub?: string; side?: "l" | "r" }> = ({ t, at, out, pic, name, years, sub, side = "l" }) => {
  const kin = interpolate(t, [at, at + 0.5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EIO });
  const kout = interpolate(t, [out, out + 0.45], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  if (kin <= 0 || kout >= 1) return null;
  const life = Math.max(0, t - at);
  const W0 = 470, H0 = 620;
  if (!pic.src) return ( // no public-domain portrait available: name card only
    <div style={{ position: "absolute", [side === "l" ? "left" : "right"]: 64, top: 150, width: W0, opacity: kin * (1 - kout), borderRadius: 14, padding: "26px 26px 24px",
      background: "linear-gradient(160deg, rgba(36,30,24,0.94), rgba(14,12,10,0.94))", border: "2px solid rgba(255,255,255,0.85)", boxShadow: "0 14px 36px rgba(0,0,0,0.6)",
      transform: `translateX(${(side === "l" ? -1 : 1) * (1 - kin) * 70}px)` }}>
      <div style={{ fontFamily: FONT, fontWeight: 900, fontStyle: "italic", fontSize: 38, color: "#fff", lineHeight: 1.05 }}>{name}</div>
      {years && <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 25, color: C2.gold, marginTop: 8 }}>{years}</div>}
      {sub && <div style={{ fontFamily: FONT, fontWeight: 700, fontStyle: "italic", fontSize: 22, color: "#EFE6D2", marginTop: 8, lineHeight: 1.2 }}>{sub}</div>}
    </div>
  );
  return (
    <div style={{ position: "absolute", [side === "l" ? "left" : "right"]: 64, top: 150, width: W0, height: H0, opacity: kin * (1 - kout), borderRadius: 14, overflow: "hidden",
      transform: `translateX(${(side === "l" ? -1 : 1) * (1 - kin) * 70}px) scale(${1 - 0.08 * kout})`, boxShadow: "0 14px 36px rgba(0,0,0,0.6)", border: "2px solid rgba(255,255,255,0.85)" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: `url(${img(pic)})`, backgroundSize: `${(pic.z ?? 1) * 100}% auto`, backgroundColor: "#1a1612",
        backgroundPosition: `${(pic.fx ?? 0.5) * 100}% ${(pic.fy ?? 0.2) * 100}%`, transform: `scale(${1.04 + life * 0.008})`, transformOrigin: "50% 30%" }} />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 210, background: "linear-gradient(180deg, rgba(0,0,0,0), rgba(0,0,0,0.85))" }} />
      <div style={{ position: "absolute", left: 22, right: 18, bottom: 18 }}>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontStyle: "italic", fontSize: 36, color: "#fff", lineHeight: 1.05, textShadow: "0 2px 8px rgba(0,0,0,0.6)" }}>{name}</div>
        {years && <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 24, color: C2.gold, marginTop: 6 }}>{years}</div>}
        {sub && <div style={{ fontFamily: FONT, fontWeight: 700, fontStyle: "italic", fontSize: 21, color: "#EFE6D2", marginTop: 6, lineHeight: 1.2 }}>{sub}</div>}
      </div>
    </div>
  );
};

// Picture-in-picture insert bottom-right (ref 6:16, 6:20, 7:56: painting card ≈ 0.29 W, rounded, slow push-in).
export const Pip: React.FC<{ t: number; at: number; out: number; pic: Pic; cap?: string; big?: boolean }> = ({ t, at, out, pic, cap, big }) => {
  const kin = interpolate(t, [at, at + 0.45], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EIO });
  const kout = interpolate(t, [out, out + 0.4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  if (kin <= 0 || kout >= 1) return null;
  const life = Math.max(0, t - at);
  const w = big ? 760 : 590, h = big ? 470 : 380;
  return (
    <div style={{ position: "absolute", right: 56, bottom: 120, width: w, height: h, opacity: kin * (1 - kout), borderRadius: 14, overflow: "hidden",
      transform: `translateY(${(1 - kin) * 40}px) scale(${0.96 + 0.04 * kin - 0.06 * kout})`, transformOrigin: "100% 100%", boxShadow: "0 14px 36px rgba(0,0,0,0.6)",
      border: "2px solid rgba(255,255,255,0.85)" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: `url(${img(pic)})`, backgroundSize: "cover", backgroundColor: "#1a1612",
        backgroundPosition: `${(pic.fx ?? 0.5) * 100}% ${(pic.fy ?? 0.5) * 100}%`, transform: `scale(${(pic.z ?? 1.04) + life * 0.012})`, transformOrigin: `${(pic.fx ?? 0.5) * 100}% ${(pic.fy ?? 0.5) * 100}%` }} />
      {cap && <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: "26px 16px 10px", background: "linear-gradient(180deg, rgba(0,0,0,0), rgba(0,0,0,0.8))",
        fontFamily: FONT, fontWeight: 800, fontStyle: "italic", fontSize: 22, color: "#fff" }}>{cap}</div>}
    </div>
  );
};

// Full-screen picture with Ken Burns (big moments: Poltava, Borodino, Moscow fire, Tsushima, Petrograd 1917).
export const FullPic: React.FC<{ t: number; dur: number; pic: Pic; cap?: string; from?: [number, number, number]; to?: [number, number, number] }> = ({ t, dur, pic, cap, from = [0.5, 0.5, 1.06], to = [0.5, 0.5, 1.16] }) => {
  const k = clamp01(t / Math.max(1, dur));
  const fx = lerp(from[0], to[0], k), fy = lerp(from[1], to[1], k), z = lerp(from[2], to[2], k);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <AbsoluteFill style={{ backgroundImage: `url(${img(pic)})`, backgroundSize: "cover", backgroundPosition: `${fx * 100}% ${fy * 100}%`,
        transform: `scale(${z})`, transformOrigin: `${fx * 100}% ${fy * 100}%`, filter: "saturate(1.05) contrast(1.04)" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 75% 70% at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.6) 100%)" }} />
      {cap && <div style={{ position: "absolute", left: 70, bottom: 120, fontFamily: FONT, fontWeight: 900, fontStyle: "italic", fontSize: 40, color: "#fff",
        textShadow: "0 3px 12px rgba(0,0,0,0.8)", opacity: fade(t, 0.4, 0.5) }}>{cap}</div>}
    </AbsoluteFill>
  );
};

// Number chip (ref 5:52 «10 000», gold chip dark text; red variant for losses).
export const Chip: React.FC<{ x: number; y: number; text: string; k: number; bg?: string; fg?: string; size?: number; icon?: React.ReactNode }> = ({ x, y, text, k, bg = C2.gold, fg = "#121212", size = 34, icon }) => (
  <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${k})`, opacity: Math.min(1, k * 1.5), display: "flex", alignItems: "center", gap: 8,
    background: bg, color: fg, fontFamily: FONT, fontWeight: 900, fontSize: size, padding: "2px 14px", borderRadius: 6, boxShadow: "0 3px 10px rgba(0,0,0,0.5)", whiteSpace: "nowrap" }}>{icon}{text}</div>
);

export const Cross: React.FC<{ x: number; y: number; size: number; k: number }> = ({ x, y, size, k }) => (
  <svg style={{ position: "absolute", left: x - size / 2, top: y - size / 2, opacity: Math.min(1, k * 1.5), transform: `scale(${k})` }} width={size} height={size} viewBox="-50 -50 100 100">
    {[45, -45].map((r) => <rect key={r} x={-46} y={-8} width={92} height={16} rx={4} fill="#D3141E" stroke="#fff" strokeWidth={3} transform={`rotate(${r})`} />)}
  </svg>
);

// Catmull-Rom route through lon/lat points in world units.
export const route = (pts: [number, number][], n = 24): [number, number][] => {
  const P = pts.map(([a, b]) => wp(a, b));
  const out: [number, number][] = [];
  for (let i = 0; i < P.length - 1; i++) {
    const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)];
    for (let j = 0; j < n; j++) {
      const u = j / n, u2 = u * u, u3 = u2 * u;
      out.push([0, 1].map((c) => 0.5 * (2 * p1[c] + (-p0[c] + p2[c]) * u + (2 * p0[c] - 5 * p1[c] + 4 * p2[c] - p3[c]) * u2 + (-p0[c] + 3 * p1[c] - 3 * p2[c] + p3[c]) * u3)) as [number, number]);
    }
  }
  out.push(P[P.length - 1]);
  return out;
};
const partial = (P: [number, number][], k: number) => {
  const L: number[] = [0];
  for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const lim = L[L.length - 1] * clamp01(k);
  const Q: [number, number][] = [];
  for (let i = 0; i < P.length; i++) {
    if (L[i] <= lim) Q.push(P[i]);
    else { const a = P[i - 1], b = P[i], f = (lim - L[i - 1]) / (L[i] - L[i - 1]); Q.push([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]); break; }
  }
  return Q;
};

// Campaign arrow (ref 6:00: tapered arrow in the attacker's colour with a dark edge), drawn progressively.
export const Arrow: React.FC<{ pts: [number, number][]; k: number; s: number; color?: string; width?: number; o?: number }> = ({ pts, k, s, color = "#F6C238", width = 16, o = 1 }) => {
  if (k <= 0) return null;
  const Q = partial(route(pts), k);
  if (Q.length < 2) return null;
  const d = "M" + Q.map((p) => `${p[0].toFixed(2)},${p[1].toFixed(2)}`).join("L");
  const [x1, y1] = Q[Q.length - 1], [x0, y0] = Q[Math.max(0, Q.length - 4)];
  const ang = Math.atan2(y1 - y0, x1 - x0);
  const hw = (width * 2.1) / s, hl = (width * 2.6) / s;
  const head = `M${x1 + Math.cos(ang) * hl * 0.7},${y1 + Math.sin(ang) * hl * 0.7} L${x1 + Math.cos(ang + 2.45) * hw},${y1 + Math.sin(ang + 2.45) * hw} L${x1 + Math.cos(ang - 2.45) * hw},${y1 + Math.sin(ang - 2.45) * hw} Z`;
  return (
    <g opacity={o}>
      <path d={d} fill="none" stroke="#150c00" strokeOpacity={0.35} strokeWidth={(width + 10) / s} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke="#fff" strokeWidth={(width + 5) / s} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={color} strokeWidth={width / s} strokeLinecap="round" strokeLinejoin="round" />
      <path d={head} fill={color} stroke="#fff" strokeWidth={3 / s} strokeLinejoin="round" />
    </g>
  );
};

// Dashed route (ref 7:44 fleet route round Europe: white dashes that run along the path).
export const Route: React.FC<{ pts: [number, number][]; k: number; s: number; color?: string; o?: number; head?: boolean }> = ({ pts, k, s, color = "#fff", o = 1, head = true }) => {
  if (k <= 0) return null;
  const Q = partial(route(pts, 30), k);
  if (Q.length < 2) return null;
  const d = "M" + Q.map((p) => `${p[0].toFixed(2)},${p[1].toFixed(2)}`).join("L");
  const [x1, y1] = Q[Q.length - 1];
  return (
    <g opacity={o}>
      <path d={d} fill="none" stroke="#000" strokeOpacity={0.4} strokeWidth={6 / s} strokeLinecap="round" strokeDasharray={`${14 / s} ${10 / s}`} />
      <path d={d} fill="none" stroke={color} strokeWidth={3.4 / s} strokeLinecap="round" strokeDasharray={`${14 / s} ${10 / s}`} />
      {head && k < 1 && <circle cx={x1} cy={y1} r={7 / s} fill={color} stroke="#000" strokeWidth={2 / s} />}
    </g>
  );
};

// Front line (ref: thin white line along the front, drawn on progressively; dark halo for contrast on any fill).
export const Front: React.FC<{ pts: [number, number][]; k: number; s: number; color?: string; o?: number }> = ({ pts, k, s, color = "#fff", o = 1 }) => {
  if (k <= 0) return null;
  const P = pts.map(([a, b]) => wp(a, b));
  const Q = partial(P, k);
  if (Q.length < 2) return null;
  const d = "M" + Q.map((p) => `${p[0].toFixed(2)},${p[1].toFixed(2)}`).join("L");
  return (
    <g opacity={o}>
      <path d={d} fill="none" stroke="#000" strokeOpacity={0.45} strokeWidth={7 / s} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={color} strokeWidth={3.2 / s} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
};
