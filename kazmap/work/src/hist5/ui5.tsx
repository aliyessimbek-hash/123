// Oil/China episode — infographic layer (own drawings): supply/demand balance, line & bar charts, headlines, satellite
// tank farm, flow diagrams, chapter heads, equations, subscribe card, the "button". All text Kazakh, large and high-contrast.
import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { C2, clamp01, EIO, fade, FONT, H, pop, W } from "./kit5";
import { Glyph, Icon } from "./icons5";

export const UI = { panel: "rgba(12,14,19,0.88)", line: "rgba(255,255,255,0.14)", gold: C2.gold, red: "#E5383B", green: "#3BB273", blue: "#4EA8FF", grey: "#8C93A0", ink: "#F4F4F4" };
const tw = (t: number, a: number, d = 0.8) => interpolate(t, [a, a + d], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EIO });
const fmt = (v: number, dec = 1) => {
  if (Math.abs(v - Math.round(v)) < 0.05 || dec === 0) { const n = Math.round(v); return Math.abs(n) >= 10000 ? n.toLocaleString("en-US").replace(/,/g, "\u00A0") : String(n); }
  return v.toFixed(dec).replace(".", ",");
};
const Panel: React.FC<{ x: number; y: number; w: number; h: number; k: number; children: React.ReactNode; title?: string; pad?: number }> = ({ x, y, w, h, k, children, title, pad = 28 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, opacity: k, transform: `translateY(${(1 - k) * 24}px)`, background: UI.panel, borderRadius: 18,
    border: `1.5px solid ${UI.line}`, boxShadow: "0 18px 48px rgba(0,0,0,0.55)", padding: pad, boxSizing: "border-box" }}>
    {title && <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 34, color: UI.ink, marginBottom: 16, letterSpacing: 0.5 }}>{title}</div>}
    {children}
  </div>
);
const stepVal = (t: number, steps: [number, number][], d = 0.9) => {
  let v = steps[0][1];
  for (let i = 1; i < steps.length; i++) v += (steps[i][1] - steps[i - 1][1]) * tw(t, steps[i][0], d);
  return v;
};

// ── Supply / demand balance (world oil, million barrels a day) ───────────────────────────────────────────────────────
// sup: list of supply parts that switch on/off: [value, colour, label, on, off?]; dem: demand steps.
export type SupPart = [number, string, string, number, number?];
export const Balance: React.FC<{ t: number; k: number; sup: SupPart[]; dem: [number, number][]; y?: number; note?: string }> = ({ t, k, sup, dem, y = 640 }) => {
  const x0 = 250, BW = 1420, sc = BW / 100;
  const D = stepVal(t, dem);
  let acc = 0;
  const parts = sup.map(([v, c, l, on, off]) => {
    const kk = tw(t, on) * (off !== undefined ? 1 - tw(t, off) : 1);
    const w = v * kk; const p = { x: acc, w, c, l, kk }; acc += w; return p;
  });
  const S = acc, gap = Math.max(0, D - S);
  return (
    <div style={{ position: "absolute", left: 0, top: y, width: W, opacity: k }}>
      <div style={{ position: "absolute", left: x0 - 40, top: -30, width: BW + 80, height: 330, background: UI.panel, borderRadius: 18, border: `1.5px solid ${UI.line}` }} />
      {/* demand */}
      <div style={{ position: "absolute", left: x0, top: 0, fontFamily: FONT, fontWeight: 800, fontSize: 24, color: UI.grey }}>СҰРАНЫС · күніне, млн баррель</div>
      <div style={{ position: "absolute", left: x0, top: 36, width: D * sc, height: 64, borderRadius: 8, background: "linear-gradient(180deg,#5C6573,#454C57)" }} />
      <div style={{ position: "absolute", left: x0 + D * sc - 14, top: 36, height: 64, transform: "translateX(-100%)", fontFamily: FONT, fontWeight: 900, fontSize: 44, color: "#fff", lineHeight: "64px" }}>{fmt(D)}</div>
      {D < 99.9 && <div style={{ position: "absolute", left: x0 + D * sc, top: 36, width: (100 - D) * sc, height: 64, borderRadius: 8, border: "3px dashed rgba(255,255,255,0.45)", boxSizing: "border-box" }} />}
      {/* supply */}
      <div style={{ position: "absolute", left: x0, top: 124, fontFamily: FONT, fontWeight: 800, fontSize: 24, color: UI.grey }}>ҰСЫНЫС · әлемге жететін мұнай</div>
      {parts.map((p, i) => p.w > 0.05 && (
        <div key={i} style={{ position: "absolute", left: x0 + p.x * sc, top: 160, width: p.w * sc, height: 64, background: p.c, borderRight: "3px solid rgba(0,0,0,0.5)", boxSizing: "border-box",
          borderRadius: i === 0 ? "8px 0 0 8px" : 0, overflow: "hidden" }}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: p.w > 20 ? 30 : 22, color: "#111", lineHeight: "64px", paddingLeft: 12, whiteSpace: "nowrap", opacity: clamp01(p.w / 4) }}>{p.l}</div>
        </div>
      ))}
      {gap > 0.2 && (
        <div style={{ position: "absolute", left: x0 + S * sc, top: 160, width: gap * sc, height: 64, boxSizing: "border-box", border: `4px solid ${UI.red}`, borderRadius: "0 8px 8px 0",
          background: `repeating-linear-gradient(45deg, rgba(229,56,59,0.55) 0 12px, rgba(229,56,59,0.15) 12px 24px)` }} />
      )}
      {gap > 0.2 && (
        <div style={{ position: "absolute", left: Math.min(x0 + BW - 220, x0 + (S + gap / 2) * sc), top: 244, transform: "translateX(-50%)", background: UI.red, color: "#fff", fontFamily: FONT,
          fontWeight: 900, fontSize: 34, padding: "4px 18px", borderRadius: 8, whiteSpace: "nowrap", boxShadow: "0 4px 12px rgba(0,0,0,0.5)" }}>ТАПШЫЛЫҚ −{fmt(gap)}</div>
      )}
    </div>
  );
};

// ── Line chart ─────────────────────────────────────────────────────────────────────────────────────────────────────
export type ChartP = { pts: [number, number][]; x: [number, number]; y: [number, number]; xt: [number, string][]; yt: [number, string][]; title: string; color?: string;
  draw?: number; hl?: { y: number; label: string; at: number; color?: string }; mark?: { x: number; label: string; at: number }; pos?: "c" | "r" | "l"; drop?: { from: number; at: number } };
export const Chart: React.FC<{ t: number; a: number; k: number; p: ChartP }> = ({ t, a, k, p }) => {
  const pw = p.pos === "c" || !p.pos ? 1360 : 860, ph = p.pos === "c" || !p.pos ? 700 : 600;
  const px = p.pos === "r" ? W - pw - 70 : p.pos === "l" ? 70 : (W - pw) / 2, py = p.pos === "c" || !p.pos ? 170 : 220;
  const L = 110, R = 50, T = 90, B = 70, cw = pw - L - R, ch = ph - T - B;
  const X = (v: number) => L + ((v - p.x[0]) / (p.x[1] - p.x[0])) * cw, Y = (v: number) => T + (1 - (v - p.y[0]) / (p.y[1] - p.y[0])) * ch;
  const dk = tw(t, a + 0.3, p.draw ?? 2.6);
  const pts = p.pts.map(([x, y]) => [X(x), Y(y)] as [number, number]);
  const lim = X(p.x[0]) + (X(p.pts[p.pts.length - 1][0]) - X(p.x[0])) * dk;
  const d = "M" + pts.map((q) => q.join(",")).join("L");
  const end = (() => { for (let i = 1; i < pts.length; i++) if (pts[i][0] >= lim) { const f = (lim - pts[i - 1][0]) / Math.max(1e-6, pts[i][0] - pts[i - 1][0]); return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f]; } return pts[pts.length - 1]; })();
  const col = p.color ?? UI.gold;
  return (
    <div style={{ position: "absolute", left: px, top: py, width: pw, height: ph, opacity: k, transform: `translateY(${(1 - k) * 24}px)`, background: UI.panel, borderRadius: 18, border: `1.5px solid ${UI.line}`, boxShadow: "0 18px 48px rgba(0,0,0,0.55)" }}>
      <div style={{ position: "absolute", left: 32, top: 24, fontFamily: FONT, fontWeight: 900, fontSize: 34, color: UI.ink }}>{p.title}</div>
      <svg width={pw} height={ph} style={{ position: "absolute", left: 0, top: 0 }}>
        <defs><clipPath id={`cl${a}`}><rect x={0} y={0} width={lim} height={ph} /></clipPath>
          <linearGradient id={`gf${a}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={col} stopOpacity={0.35} /><stop offset="1" stopColor={col} stopOpacity={0} /></linearGradient></defs>
        {p.yt.map(([v, l]) => <g key={v}><line x1={L} x2={L + cw} y1={Y(v)} y2={Y(v)} stroke="rgba(255,255,255,0.12)" strokeWidth={2} />
          <text x={L - 16} y={Y(v) + 9} textAnchor="end" fontFamily={FONT} fontWeight={700} fontSize={24} fill={UI.grey}>{l}</text></g>)}
        {p.xt.map(([v, l]) => <text key={v} x={X(v)} y={T + ch + 44} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={24} fill={UI.grey}>{l}</text>)}
        <g clipPath={`url(#cl${a})`}>
          <path d={`${d}L${X(p.pts[p.pts.length - 1][0])},${T + ch}L${X(p.pts[0][0])},${T + ch}Z`} fill={`url(#gf${a})`} />
          <path d={d} fill="none" stroke={col} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" />
        </g>
        {dk > 0 && dk < 1 && <circle cx={end[0]} cy={end[1]} r={10} fill={col} stroke="#111" strokeWidth={3} />}
        {p.hl && (() => { const kk = tw(t, p.hl.at, 0.6); return <g opacity={kk}>
          <line x1={L} x2={L + cw * kk} y1={Y(p.hl.y)} y2={Y(p.hl.y)} stroke={p.hl.color ?? UI.red} strokeWidth={4} strokeDasharray="16 10" />
          <rect x={L + cw - 250} y={Y(p.hl.y) - 52} width={250} height={42} rx={8} fill={p.hl.color ?? UI.red} />
          <text x={L + cw - 125} y={Y(p.hl.y) - 22} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={26} fill="#fff">{p.hl.label}</text></g>; })()}
        {p.mark && (() => { const kk = pop(t, p.mark.at, 0.4); const [mx, my] = [X(p.mark.x), Y(p.pts.reduce((b, q) => (Math.abs(q[0] - p.mark!.x) < Math.abs(b[0] - p.mark!.x) ? q : b))[1])];
          return <g opacity={Math.min(1, kk)}><circle cx={mx} cy={my} r={26 * kk} fill="none" stroke="#fff" strokeWidth={5} />
            <text x={mx} y={my + 70} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={28} fill="#fff">{p.mark.label}</text></g>; })()}
      </svg>
    </div>
  );
};

// ── Horizontal bars (reserves, days of cover, imports) ────────────────────────────────────────────────────────────
export type BarIt = { l: string; v: number; c?: string; at?: number; txt?: string; g?: Glyph; mystery?: boolean };
export const Bars: React.FC<{ t: number; a: number; k: number; items: BarIt[]; max: number; title: string; hi?: [number, number][]; pos?: "c" | "r" }> = ({ t, a, k, items, max, title, hi = [], pos = "c" }) => {
  const pw = pos === "c" ? 1360 : 900, rowH = Math.min(96, 560 / items.length), ph = 130 + rowH * items.length + 30;
  const px = pos === "c" ? (W - pw) / 2 : W - pw - 70, py = Math.max(110, (H - ph) / 2 - 20);
  const LW = 300, BW = pw - LW - 210;
  return (
    <Panel x={px} y={py} w={pw} h={ph} k={k} title={title}>
      {items.map((it, i) => {
        const on = it.at ?? a + 0.25 + i * 0.25, kk = tw(t, on, 1.0), vis = clamp01((t - on + 0.1) / 0.3);
        const lit = hi.some(([j, at]) => j === i && t >= at);
        const w = it.mystery ? BW * 0.06 : (Math.min(it.v, max) / max) * BW * kk;
        const lfs = Math.min(34, rowH * 0.42, (LW - 24) / (Math.max(1, it.l.length) * 0.68));
        const txt = it.mystery ? "?" : it.txt ?? fmt(it.v * kk), tfs = Math.min(36, rowH * 0.44), tw2 = String(txt).length * tfs * 0.62;
        const inside = !it.mystery && LW + w + 16 + tw2 > pw - 56;
        return (
          <div key={i} style={{ position: "absolute", left: 28, top: 100 + i * rowH, height: rowH - 18, width: pw - 56, opacity: vis }}>
            <div style={{ position: "absolute", left: 0, top: 0, width: LW - 20, height: rowH - 18, display: "flex", alignItems: "center", gap: 10, justifyContent: "flex-end",
              fontFamily: FONT, fontWeight: 900, fontSize: lfs, color: lit ? UI.gold : "#fff", whiteSpace: "nowrap" }}>{it.l}</div>
            <div style={{ position: "absolute", left: LW, top: 4, width: w, height: rowH - 26, borderRadius: 6, background: it.mystery ? "transparent" : it.c ?? UI.blue,
              border: it.mystery ? "3px dashed rgba(255,255,255,0.6)" : lit ? `3px solid ${UI.gold}` : "none", boxSizing: "border-box", boxShadow: lit ? `0 0 22px ${UI.gold}88` : "none" }} />
            <div style={{ position: "absolute", left: inside ? Math.max(LW + 10, LW + w - 14 - tw2) : LW + w + 16, top: 0, height: rowH - 18, display: "flex", alignItems: "center", fontFamily: FONT, fontWeight: 900,
              fontSize: tfs, color: it.mystery ? UI.gold : "#fff", textShadow: inside ? "0 1px 6px rgba(0,0,0,0.8)" : "none", whiteSpace: "nowrap", opacity: it.mystery ? 1 : kk }}>{txt}</div>
          </div>
        );
      })}
    </Panel>
  );
};

// ── Headlines (generic newspaper cards: plain text, no outlet logos) ───────────────────────────────────────────────
export const Quotes: React.FC<{ t: number; k: number; items: [number, string, string?][] }> = ({ t, k, items }) => (
  <AbsoluteFill style={{ opacity: k }}>
    {items.map(([at, text, src], i) => {
      const kk = pop(t, at, 0.45);
      if (kk <= 0) return null;
      const n = items.length, rot = [-3, 2.5, -1.5, 3, -2.5][i % 5];
      const x = n === 1 ? W / 2 : 330 + (i % 3) * 630, y = n <= 3 ? 470 + (i % 2) * 60 : 330 + Math.floor(i / 3) * 330 + (i % 2) * 30;
      return (
        <div key={i} style={{ position: "absolute", left: x, top: y, width: n === 1 ? 1100 : 560, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${0.7 + 0.3 * kk})`, opacity: Math.min(1, kk * 1.4),
          background: "#F3EFE6", color: "#151515", borderRadius: 6, padding: "22px 28px 20px", boxShadow: "0 16px 40px rgba(0,0,0,0.6)", border: "1px solid #CFC6B4" }}>
          <div style={{ height: 8, background: "#151515", marginBottom: 14 }} />
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: n === 1 ? 52 : 34, lineHeight: 1.12 }}>{text}</div>
          {src && <div style={{ fontFamily: FONT, fontWeight: 700, fontStyle: "italic", fontSize: 22, color: "#555", marginTop: 12 }}>{src}</div>}
        </div>
      );
    })}
  </AbsoluteFill>
);

// ── Satellite view of floating-roof tanks: the roof's shadow crescent shows how full each tank is ─────────────────
export const Tanks: React.FC<{ t: number; a: number; k: number; fill: [number, number][]; cap?: string; scan?: number }> = ({ t, a, k, fill, cap, scan }) => {
  const lv = stepVal(t, fill, 2.0);
  const cols = 7, rows = 4, r = 74;
  return (
    <AbsoluteFill style={{ opacity: k, background: "#1C1E1A" }}>
      <AbsoluteFill style={{ background: "repeating-linear-gradient(0deg, rgba(255,255,255,0.025) 0 2px, transparent 2px 7px), radial-gradient(ellipse at 40% 40%, #3A3B33, #191A16)" }} />
      <svg width={W} height={H} style={{ position: "absolute", transform: `scale(${1.04 + (t - a) * 0.004})`, transformOrigin: "50% 50%" }}>
        {Array.from({ length: cols * rows }).map((_, i) => {
          const cx = 300 + (i % cols) * 220, cy = 210 + Math.floor(i / cols) * 210;
          const f = clamp01(lv + Math.sin(i * 2.3) * 0.08);
          const sh = (1 - f) * r * 0.9; // empty tank → roof sits low → long inner shadow
          return <g key={i}>
            <circle cx={cx + 8} cy={cy + 10} r={r + 6} fill="rgba(0,0,0,0.45)" />
            <circle cx={cx} cy={cy} r={r} fill="#CFCFC8" stroke="#8F8F88" strokeWidth={5} />
            <clipPath id={`tk${i}`}><circle cx={cx} cy={cy} r={r - 4} /></clipPath>
            <g clipPath={`url(#tk${i})`}><circle cx={cx} cy={cy} r={r - 4} fill="#B9B9B1" /><circle cx={cx - r + sh * 0.2} cy={cy - r * 0.1} r={r} fill="none" stroke="rgba(20,20,18,0.85)" strokeWidth={sh * 1.2} /></g>
            <circle cx={cx} cy={cy} r={8} fill="#7A7A72" />
          </g>;
        })}
        {scan !== undefined && t > scan && (() => { const y = ((t - scan) * 380) % (H + 200) - 100; return <rect x={0} y={y} width={W} height={6} fill="#7FE3FF" opacity={0.55} />; })()}
      </svg>
      <div style={{ position: "absolute", left: 60, top: 50, fontFamily: FONT, fontWeight: 800, fontSize: 24, color: "#9FE6A0", letterSpacing: 2 }}>СПУТНИК · ҚЫТАЙ · МҰНАЙ РЕЗЕРВУАРЛАРЫ</div>
      {cap && <div style={{ position: "absolute", left: 0, right: 0, bottom: 120, textAlign: "center" }}>
        <span style={{ background: "rgba(10,10,10,0.82)", fontFamily: FONT, fontWeight: 900, fontSize: 46, color: "#fff", padding: "10px 30px", borderRadius: 12 }}>{cap}</span></div>}
    </AbsoluteFill>
  );
};

// ── Diagram: nodes + animated links (dollar route, yuan bypass, shadow fleet chain, powers) ───────────────────────
export type DNode = { id: string; x: number; y: number; g: Glyph; label: string; c?: string; at: number; out?: number; x2?: number; dim?: number; size?: number };
export type DLink = { a: string; b: string; at: number; tok?: Glyph; c?: string; block?: number; label?: string; curve?: number; out?: number; dash?: boolean };
export const Diagram: React.FC<{ t: number; k: number; nodes: DNode[]; links: DLink[]; title?: string; bg?: boolean }> = ({ t, k, nodes, links, title, bg = true }) => {
  const N = Object.fromEntries(nodes.map((n) => [n.id, n]));
  return (
    <AbsoluteFill style={{ opacity: k }}>
      {bg && <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(18,22,30,0.92), rgba(6,7,10,0.97))" }} />}
      {title && <div style={{ position: "absolute", left: 0, right: 0, top: 70, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 46, color: "#fff" }}>{title}</div>}
      <svg width={W} height={H} style={{ position: "absolute" }}>
        {links.map((l, i) => {
          const A = N[l.a], B = N[l.b]; if (!A || !B) return null;
          const kk = tw(t, l.at, 0.9) * (l.out !== undefined ? 1 - tw(t, l.out, 0.4) : 1);
          if (kk <= 0) return null;
          const mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2 - (l.curve ?? 0);
          const d = `M${A.x},${A.y} Q${mx},${my} ${B.x},${B.y}`;
          const blocked = l.block !== undefined && t >= l.block;
          const col = blocked ? "#666" : l.c ?? UI.gold;
          return <g key={i} opacity={kk}>
            <path d={d} fill="none" stroke="rgba(0,0,0,0.5)" strokeWidth={16} />
            <path d={d} fill="none" stroke={col} strokeWidth={9} strokeDasharray={l.dash ? "18 14" : undefined} pathLength={1} style={{ strokeDasharray: l.dash ? undefined : `${kk} 1` }} />
            {l.label && <text x={mx} y={(A.y + B.y) / 2 - (l.curve ?? 0) / 2 - 22} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={28} fill="#fff" stroke="#000" strokeWidth={5} paintOrder="stroke">{l.label}</text>}
          </g>;
        })}
      </svg>
      {links.map((l, i) => {
        const A = N[l.a], B = N[l.b]; if (!A || !B || !l.tok || t < l.at + 0.6) return null;
        if (l.out !== undefined && t > l.out) return null;
        const blocked = l.block !== undefined && t >= l.block;
        const u = blocked ? 0.5 : ((t - l.at - 0.6) * 0.45) % 1;
        const mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2 - (l.curve ?? 0);
        const x = (1 - u) ** 2 * A.x + 2 * (1 - u) * u * mx + u * u * B.x, y = (1 - u) ** 2 * A.y + 2 * (1 - u) * u * my + u * u * B.y;
        return <React.Fragment key={"tk" + i}>
          <Icon x={x} y={y} g={l.tok} size={78} k={1} disc={false} />
          {blocked && <div style={{ position: "absolute", left: mx - 60, top: (A.y + B.y) / 2 - (l.curve ?? 0) / 2 - 60, width: 120, height: 120, transform: `scale(${pop(t, l.block!, 0.4)})` }}>
            <svg width={120} height={120} viewBox="-50 -50 100 100">{[45, -45].map((r) => <rect key={r} x={-46} y={-9} width={92} height={18} rx={4} fill="#D3141E" stroke="#fff" strokeWidth={3} transform={`rotate(${r})`} />)}</svg></div>}
        </React.Fragment>;
      })}
      {nodes.map((n) => {
        const kk = pop(t, n.at, 0.4) * (n.out !== undefined ? 1 - tw(t, n.out, 0.4) : 1);
        if (kk <= 0) return null;
        const dim = n.dim !== undefined && t >= n.dim ? 0.35 : 1;
        const sz = n.size ?? 150;
        return <div key={n.id} style={{ position: "absolute", left: n.x, top: n.y, transform: `translate(-50%,-50%) scale(${kk})`, opacity: Math.min(1, kk * 1.5) * dim, textAlign: "center" }}>
          <div style={{ width: sz, height: sz, borderRadius: sz / 2, background: "rgba(20,22,28,0.95)", border: `5px solid ${n.c ?? "#fff"}`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 8px 24px rgba(0,0,0,0.6)" }}>
            <Icon g={n.g} size={sz * 0.62} inline color={n.c ?? "#EEE"} /></div>
          <div style={{ position: "absolute", left: "50%", top: sz + 10, transform: "translateX(-50%)", fontFamily: FONT, fontWeight: 900, fontSize: 30, color: "#fff", whiteSpace: "nowrap", textShadow: "0 2px 8px #000" }}>{n.label}</div>
          {n.x2 !== undefined && t >= n.x2 && <svg style={{ position: "absolute", left: sz / 2 - 70, top: sz / 2 - 70, transform: `scale(${pop(t, n.x2, 0.4)})` }} width={140} height={140} viewBox="-50 -50 100 100">
            {[45, -45].map((r) => <rect key={r} x={-46} y={-9} width={92} height={18} rx={4} fill="#D3141E" stroke="#fff" strokeWidth={3} transform={`rotate(${r})`} />)}</svg>}
        </div>;
      })}
    </AbsoluteFill>
  );
};

// ── Chapter head (top-left band): «1-ҚАДАМ · ЖАНАРМАЙ ЭКСПОРТЫНА ТЫЙЫМ» ───────────────────────────────────────────────
export const Head: React.FC<{ t: number; a: number; k: number; n: string; text: string; color?: string }> = ({ t, a, k, n, text, color = UI.gold }) => {
  const kk = tw(t, a, 0.6);
  return (
    <div style={{ position: "absolute", left: 60, top: 54, display: "flex", alignItems: "stretch", opacity: k, transform: `translateX(${(1 - kk) * -80}px)`, boxShadow: "0 10px 30px rgba(0,0,0,0.55)" }}>
      <div style={{ background: color, color: "#111", fontFamily: FONT, fontWeight: 900, fontSize: 40, padding: "8px 22px", borderRadius: "10px 0 0 10px" }}>{n}</div>
      <div style={{ background: "rgba(12,14,19,0.92)", color: "#fff", fontFamily: FONT, fontWeight: 900, fontStyle: "italic", fontSize: 40, padding: "8px 26px", borderRadius: "0 10px 10px 0",
        clipPath: `inset(0 ${(1 - kk) * 100}% 0 0)` }}>{text}</div>
    </div>
  );
};

// ── Equation row: chips appear one by one («20 − 7 = 13») ────────────────────────────────────────────────────────
export const Eq: React.FC<{ t: number; k: number; parts: [number, string, string?][]; y?: number; sub?: string }> = ({ t, k, parts, y = 0, sub }) => (
  <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: k, transform: `translateY(${y}px)` }}>
    <div style={{ display: "flex", gap: 18, alignItems: "center", background: "rgba(10,10,12,0.8)", padding: "20px 40px", borderRadius: 20, border: `1.5px solid ${UI.line}` }}>
      {parts.map(([at, s, c], i) => {
        const kk = pop(t, at, 0.4);
        const op = /^[−+=×÷→]$/.test(s);
        return <div key={i} style={{ transform: `scale(${kk})`, opacity: Math.min(1, kk * 1.5), fontFamily: FONT, fontWeight: 900, fontSize: op ? 80 : 92, color: op ? UI.grey : c ?? "#fff",
          lineHeight: 1, padding: op ? 0 : "6px 18px", borderRadius: 12, background: op ? "none" : "rgba(255,255,255,0.06)" }}>{s}</div>;
      })}
    </div>
    {sub && <div style={{ fontFamily: FONT, fontWeight: 800, fontStyle: "italic", fontSize: 34, color: UI.gold, marginTop: 16, opacity: fade(t, parts[parts.length - 1][0], 0.4) }}>{sub}</div>}
  </AbsoluteFill>
);

// ── Big counter ───────────────────────────────────────────────────────────────────────────────────────────────────
export const Count: React.FC<{ t: number; a: number; k: number; v0: number; v1: number; d?: number; unit?: string; sub?: string; dec?: number; y?: number; color?: string }> = ({ t, a, k, v0, v1, d = 1.6, unit, sub, dec = 1, y = 0, color = "#fff" }) => {
  const v = v0 + (v1 - v0) * tw(t, a + 0.2, d);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: k, transform: `translateY(${y}px)` }}>
      <div style={{ background: "rgba(10,10,10,0.78)", padding: "18px 60px 22px", borderRadius: 18, textAlign: "center", border: "1.5px solid rgba(242,194,48,0.35)", transform: `scale(${0.9 + 0.1 * pop(t, a, 0.4)})` }}>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 110, color, lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>{fmt(v, dec)}{unit && <span style={{ fontSize: 56, marginLeft: 14 }}>{unit}</span>}</div>
        {sub && <div style={{ fontFamily: FONT, fontWeight: 800, fontStyle: "italic", fontSize: 34, color: C2.gold, marginTop: 12 }}>{sub}</div>}
      </div>
    </AbsoluteFill>
  );
};

// ── Subscribe card (the author's own channel) ─────────────────────────────────────────────────────────────────────
export const Sub: React.FC<{ t: number; a: number; k: number; name: string; click?: number }> = ({ t, a, k, name, click }) => {
  const c = click ?? a + 2.2, on = t >= c + 0.15;
  const cur = tw(t, a + 0.8, 1.2), press = interpolate(t, [c, c + 0.12, c + 0.3], [1, 0.9, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: k }}>
      <div style={{ display: "flex", alignItems: "center", gap: 30, background: "rgba(14,15,19,0.94)", padding: "30px 40px", borderRadius: 26, boxShadow: "0 20px 50px rgba(0,0,0,0.6)", transform: `scale(${0.85 + 0.15 * pop(t, a, 0.45)})`, border: `1.5px solid ${UI.line}` }}>
        <div style={{ width: 120, height: 120, borderRadius: 60, background: "linear-gradient(135deg,#F2C230,#E5383B)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT, fontWeight: 900, fontSize: 64, color: "#111" }}>Q</div>
        <div><div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 52, color: "#fff" }}>{name}</div>
          <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 28, color: UI.grey, marginTop: 4 }}>қазақ тіліндегі контент</div></div>
        <div style={{ marginLeft: 20, background: on ? "#3A3D45" : "#E5383B", color: "#fff", fontFamily: FONT, fontWeight: 900, fontSize: 40, padding: "16px 34px", borderRadius: 40, transform: `scale(${press})`, whiteSpace: "nowrap" }}>
          {on ? "ЖАЗЫЛДЫҢЫЗ ✓" : "ЖАЗЫЛУ"}</div>
        <svg width={70} height={70} viewBox="-50 -50 100 100" style={{ transform: on ? `rotate(${Math.sin((t - c) * 14) * 14 * Math.max(0, 1 - (t - c))}deg)` : undefined }}>
          <path d="M0,-40 C-22,-40 -28,-20 -28,0 L-28,14 L-38,26 L38,26 L28,14 L28,0 C28,-20 22,-40 0,-40 Z" fill={on ? UI.gold : "#777"} /><circle cy={34} r={8} fill={on ? UI.gold : "#777"} /></svg>
      </div>
      <svg width={60} height={60} viewBox="0 0 40 40" style={{ position: "absolute", left: interpolate(cur, [0, 1], [W * 0.75, W / 2 + 330]), top: interpolate(cur, [0, 1], [H * 0.85, H / 2 + 10]), transform: `scale(${press})` }}>
        <path d="M4,2 L4,32 L12,25 L17,37 L22,35 L17,23 L28,23 Z" fill="#fff" stroke="#000" strokeWidth={2} /></svg>
    </AbsoluteFill>
  );
};

// ── The red button on Xi's desk ───────────────────────────────────────────────────────────────────────────────────
export const Button: React.FC<{ t: number; a: number; k: number; text: string }> = ({ t, a, k, text }) => {
  const glow = 0.5 + 0.5 * Math.sin((t - a) * 4);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: k, background: `rgba(0,0,0,${0.55 * k})` }}>
      <svg width={760} height={520} viewBox="-380 -260 760 520" style={{ transform: `scale(${0.85 + 0.15 * pop(t, a, 0.5)})` }}>
        <ellipse cx={0} cy={140} rx={340} ry={70} fill="#2A2522" />
        <rect x={-300} y={20} width={600} height={120} rx={26} fill="#3B3430" /><ellipse cx={0} cy={20} rx={300} ry={64} fill="#4A423C" />
        <ellipse cx={0} cy={0} rx={190} ry={44} fill="#5A0D10" />
        <path d="M-170,-10 L-170,-60 C-170,-120 170,-120 170,-60 L170,-10 C170,40 -170,40 -170,-10 Z" fill="#D3141E" />
        <ellipse cx={0} cy={-62} rx={170} ry={42} fill="#F03A3F" /><ellipse cx={-60} cy={-72} rx={60} ry={14} fill="#fff" opacity={0.35} />
        <ellipse cx={0} cy={-62} rx={230} ry={90} fill="none" stroke="#FF5A5F" strokeWidth={6} opacity={glow * 0.6} />
      </svg>
      <div style={{ position: "absolute", top: H / 2 + 200, background: UI.gold, color: "#111", fontFamily: FONT, fontWeight: 900, fontSize: 46, padding: "10px 32px", borderRadius: 10 }}>{text}</div>
    </AbsoluteFill>
  );
};

// ── Toggle switch («5 %» on/off) ───────────────────────────────────────────────────────────────────────────────────
export const Toggle: React.FC<{ t: number; a: number; k: number; label: string; flips: number[]; y?: number }> = ({ t, a, k, label, flips, y = 0 }) => {
  let on = true; let last = a;
  for (const f of flips) if (t >= f) { on = !on; last = f; }
  const u = tw(t, last, 0.3), pos = on ? u : 1 - u;
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: k, transform: `translateY(${y}px)` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 40, background: "rgba(10,10,12,0.85)", padding: "26px 46px", borderRadius: 24, transform: `scale(${0.9 + 0.1 * pop(t, a, 0.4)})` }}>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 56, color: "#fff", whiteSpace: "nowrap" }}>{label}</div>
        <div style={{ width: 220, height: 110, borderRadius: 55, background: pos > 0.5 ? UI.green : "#555", position: "relative", transition: "none" }}>
          <div style={{ position: "absolute", top: 10, left: 10 + pos * 110, width: 90, height: 90, borderRadius: 45, background: "#fff", boxShadow: "0 4px 10px rgba(0,0,0,0.5)" }} /></div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 48, color: pos > 0.5 ? UI.green : UI.grey, width: 180 }}>{pos > 0.5 ? "ҚОСУЛЫ" : "ӨШІК"}</div>
      </div>
    </AbsoluteFill>
  );
};

// ── Reasons / hypotheses row with crossed-out items ──────────────────────────────────────────────────────────────
export const Hyp: React.FC<{ t: number; k: number; items: [Glyph, string][]; lit: number; on?: number; title?: string; color?: string; xs?: [number, number][]; cur?: number; y?: number }> = ({ t, k, items, lit, on, title, color = C2.gold, xs = [], cur, y = 46 }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", flexDirection: "column", alignItems: "center", opacity: k }}>
    {title && <div style={{ fontFamily: FONT, fontWeight: 900, fontStyle: "italic", fontSize: 34, color: "#fff", marginBottom: 14, textShadow: "0 2px 8px rgba(0,0,0,0.8)" }}>{title}</div>}
    <div style={{ display: "flex", gap: 30 }}>
      {items.map(([g, label], i) => {
        const isOn = i < lit;
        const kk = isOn ? (on !== undefined && i === lit - 1 ? pop(t, on, 0.4) : 1) : 0;
        const x = xs.find(([j]) => j === i);
        const crossed = x && t >= x[1];
        const focus = cur === i;
        return (
          <div key={i} style={{ width: 250, textAlign: "center", opacity: crossed ? 0.55 : 1, transform: `scale(${focus ? 1.1 : 1})` }}>
            <div style={{ position: "relative", width: 116, height: 116, margin: "0 auto", borderRadius: 58, border: `4px solid ${isOn ? (focus ? "#fff" : color) : "rgba(255,255,255,0.35)"}`,
              background: isOn ? "rgba(26,20,10,0.92)" : "rgba(20,20,20,0.6)", display: "flex", alignItems: "center", justifyContent: "center",
              transform: `scale(${0.86 + 0.14 * kk})`, boxShadow: isOn ? `0 0 ${(focus ? 34 : 18) * kk}px ${color}99` : "none" }}>
              {isOn ? <div style={{ opacity: kk }}><Icon g={g} size={80} inline color="#F2E6C8" /></div>
                : <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 46, color: "rgba(255,255,255,0.4)" }}>{i + 1}</div>}
              {crossed && <svg style={{ position: "absolute", left: -12, top: -12, transform: `scale(${pop(t, x![1], 0.4)})` }} width={140} height={140} viewBox="-50 -50 100 100">
                {[45, -45].map((r) => <rect key={r} x={-46} y={-8} width={92} height={16} rx={4} fill="#D3141E" stroke="#fff" strokeWidth={3} transform={`rotate(${r})`} />)}</svg>}
            </div>
            <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 23, color: "#fff", marginTop: 10, opacity: isOn ? kk : 0, textShadow: "0 2px 6px rgba(0,0,0,0.95)", lineHeight: 1.15 }}>{label}</div>
          </div>
        );
      })}
    </div>
  </div>
);
