// Локации «Бэтмена»: фоны мира 1920×1080. Каждая: BG[name](t, sh, night) → {bg, fg, grade, fy, slots?}
(function () {
const B = window.BM, { W, H, OL, f1, rnd, T, clamp, lerp, ease } = B;
const SW = 3;
const box = (x, y, w, h, f, o = '') => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" fill="${f}" stroke="${OL}" stroke-width="${SW}" ${o}/>`;
const rect = (x, y, w, h, f, o = '') => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" fill="${f}" ${o}/>`;
const DEFS = `<defs>
 <linearGradient id="skyN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#060918"/><stop offset="0.6" stop-color="#151A3A"/><stop offset="1" stop-color="#2A2A52"/></linearGradient>
 <linearGradient id="skyR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0A0E1E"/><stop offset="1" stop-color="#263048"/></linearGradient>
 <linearGradient id="skyD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7DB8E2"/><stop offset="1" stop-color="#DDEEF5"/></linearGradient>
 <linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6E7686"/><stop offset="1" stop-color="#B4BAC4"/></linearGradient>
 <linearGradient id="skyM" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5F95CF"/><stop offset="1" stop-color="#D6E6F2"/></linearGradient>
 <linearGradient id="skyDusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A2450"/><stop offset="1" stop-color="#C06A5A"/></linearGradient>
 <radialGradient id="moonG" cx="0.5" cy="0.5" r="0.5"><stop offset="0.35" stop-color="#F6EEC8" stop-opacity="0.5"/><stop offset="1" stop-color="#F6EEC8" stop-opacity="0"/></radialGradient>
 <radialGradient id="lampG" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#FFD98A" stop-opacity="0.55"/><stop offset="1" stop-color="#FFD98A" stop-opacity="0"/></radialGradient>
 <radialGradient id="fireG" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#FFB45A" stop-opacity="0.5"/><stop offset="1" stop-color="#FF8A3A" stop-opacity="0"/></radialGradient>
 <radialGradient id="blueG" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#5AB4FF" stop-opacity="0.45"/><stop offset="1" stop-color="#5AB4FF" stop-opacity="0"/></radialGradient>
 <radialGradient id="greenG" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#7CFF6A" stop-opacity="0.5"/><stop offset="1" stop-color="#7CFF6A" stop-opacity="0"/></radialGradient>
 <linearGradient id="beamG" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#FFF3C0" stop-opacity="0.75"/><stop offset="1" stop-color="#FFF3C0" stop-opacity="0.05"/></linearGradient>
 <linearGradient id="shaftG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF6D8" stop-opacity="0.55"/><stop offset="1" stop-color="#FFF6D8" stop-opacity="0"/></linearGradient>
 <linearGradient id="woodG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6B4630"/><stop offset="1" stop-color="#4A2E1E"/></linearGradient>
 <linearGradient id="caveG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B0D14"/><stop offset="1" stop-color="#1E2230"/></linearGradient>
 <linearGradient id="chemG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9CFF7A"/><stop offset="1" stop-color="#2E9E3A"/></linearGradient>
 <radialGradient id="vig" cx="0.5" cy="0.5" r="0.75"><stop offset="0.55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.55"/></radialGradient>
 <radialGradient id="vigR" cx="0.5" cy="0.5" r="0.75"><stop offset="0.45" stop-color="#3A0008" stop-opacity="0"/><stop offset="1" stop-color="#5A0010" stop-opacity="0.75"/></radialGradient>
 <filter id="gN" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.6 0 0 0 0.02  0 0.64 0 0 0.03  0 0 0.84 0 0.07  0 0 0 1 0"/></filter>
 <filter id="gW" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.92 0 0 0 0.04  0 0.8 0 0 0.02  0 0 0.66 0 0  0 0 0 1 0"/></filter>
 <filter id="gC" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.55 0 0 0 0  0 0.66 0 0 0.02  0 0 0.85 0 0.08  0 0 0 1 0"/></filter>
 <filter id="gG" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.6 0 0 0 0  0 0.8 0 0 0.04  0 0 0.6 0 0  0 0 0 1 0"/></filter>
 <filter id="gS" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.393 0.769 0.189 0 0  0.349 0.686 0.168 0 0  0.272 0.534 0.131 0 0  0 0 0 1 0"/></filter>
 <filter id="blurBG" x="0" y="0" width="1" height="1"><feGaussianBlur stdDeviation="7"/></filter>
</defs>`;

// ---------- общие элементы ----------
function stars(t, n, seed, y1 = 600) { const r = rnd(seed); let s = ''; for (let i = 0; i < n; i++) { const x = r() * W, y = r() * y1, a = 0.35 + 0.5 * Math.abs(Math.sin(t * (0.5 + r()) + i)); s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(1 + r() * 1.8)}" fill="#fff" opacity="${f1(a)}"/>`; } return s; }
function moon(x, y, r) { return `<circle cx="${x}" cy="${y}" r="${r * 3}" fill="url(#moonG)"/><circle cx="${x}" cy="${y}" r="${r}" fill="#F4EBC6"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.2}" r="${r * 0.18}" fill="#E0D4A8"/><circle cx="${x + r * 0.25}" cy="${y + r * 0.3}" r="${r * 0.12}" fill="#E0D4A8"/>`; }
function cloudsN(t, seed, y0 = 80, op = 0.55, col = '#2A2E4E') { const r = rnd(seed); let s = ''; for (let i = 0; i < 6; i++) { const x = ((r() * 2400 + t * (8 + r() * 10)) % 2600) - 340, y = y0 + r() * 240, w = 180 + r() * 260; s += `<g opacity="${op}" fill="${col}"><ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(w)}" ry="${f1(w * 0.18)}"/><ellipse cx="${f1(x - w * 0.3)}" cy="${f1(y - w * 0.1)}" rx="${f1(w * 0.45)}" ry="${f1(w * 0.16)}"/></g>`; } return s; }
function cloudD(x, y, s) { return `<g transform="translate(${f1(x)},${f1(y)}) scale(${s})" fill="#fff" opacity="0.92"><ellipse cx="0" cy="0" rx="110" ry="30"/><ellipse cx="-40" cy="-20" rx="54" ry="32"/><ellipse cx="34" cy="-26" rx="60" ry="38"/></g>`; }
// силуэт готического города (кэш)
const SKY = {};
function skyline(seed, y0, hMin, hMax, col, win, t, o = {}) {
  const key = seed + '_' + y0;
  if (!SKY[key]) {
    const r = rnd(seed), bl = []; let x = -60;
    while (x < W + 60) { const w = 70 + r() * 150, h = hMin + r() * (hMax - hMin); bl.push({ x, w, h, roof: Math.floor(r() * 5), wins: [] }); x += w + r() * 10; }
    for (const b of bl) { const cols = Math.max(1, Math.floor(b.w / 26)), rows = Math.floor(b.h / 34); for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) if (r() < 0.32) b.wins.push([b.x + 10 + i * ((b.w - 14) / cols), y0 - b.h + 16 + j * 34, r()]); }
    SKY[key] = bl;
  }
  let s = '';
  for (const b of SKY[key]) {
    const top = y0 - b.h;
    let d = `M${f1(b.x)},${y0} V${f1(top)}`;
    if (b.roof === 1) d += ` L${f1(b.x + b.w / 2)},${f1(top - b.w * 0.6)}`;
    else if (b.roof === 2) d += ` H${f1(b.x + b.w * 0.3)} V${f1(top - 30)} H${f1(b.x + b.w * 0.7)} V${f1(top)}`;
    else if (b.roof === 3) d += ` H${f1(b.x + b.w * 0.42)} L${f1(b.x + b.w / 2)},${f1(top - 90)} L${f1(b.x + b.w * 0.58)},${f1(top)}`;
    else if (b.roof === 4) d += ` Q${f1(b.x + b.w / 2)},${f1(top - b.w * 0.5)} ${f1(b.x + b.w)},${f1(top)}`;
    d += ` H${f1(b.x + b.w)} V${y0}Z`;
    s += `<path d="${d}" fill="${col}"/>`;
    if (win) for (const [wx, wy, k] of b.wins) { const on = o.dark ? k < 0.04 : (k > 0.12 || Math.sin(t * 0.7 + k * 40) > -0.6); if (on) s += `<rect x="${f1(wx)}" y="${f1(wy)}" width="10" height="16" fill="${win}" opacity="${f1(0.55 + k * 0.4)}"/>`; }
  }
  return s;
}
function lightning(t, sh) { // вспышка молнии раз в ~9 с (только дождь+ночь)
  const p = (t + (sh ? sh.i * 1.7 : 0)) % 9.3;
  return p < 0.1 || (p > 0.22 && p < 0.3) ? 1 : 0;
}
function bolt(x, seed) { const r = rnd(seed); let d = `M${x},0`, cx = x, cy = 0; while (cy < 520) { cx += (r() - 0.5) * 90; cy += 40 + r() * 50; d += ` L${f1(cx)},${f1(cy)}`; } return `<path d="${d}" stroke="#E8F0FF" stroke-width="5" fill="none"/><path d="${d}" stroke="#9FC4FF" stroke-width="14" fill="none" opacity="0.35"/>`; }
function nightSky(t, sh, o = {}) {
  const rain = sh.flags.includes('rain');
  let s = `<rect width="${W}" height="${H}" fill="url(#${rain ? 'skyR' : 'skyN'})"/>`;
  if (!rain) s += stars(t, 70, 11) + moon(o.mx || 1500, o.my || 170, o.mr || 70);
  s += cloudsN(t, 3, 60, rain ? 0.8 : 0.45, rain ? '#323A52' : '#2A2E4E');
  if (rain && lightning(t, sh)) s += `<rect width="${W}" height="${H}" fill="#C8D4FF" opacity="0.25"/>` + bolt(300 + (sh.i * 337) % 1300, sh.i);
  return s;
}
function lamp(x, y, h, on = 1) {
  return `${on ? `<circle cx="${x}" cy="${y - h + 20}" r="160" fill="url(#lampG)"/>` : ''}<path d="M${x},${y} V${y - h}" stroke="#1A1C26" stroke-width="12"/><path d="M${x},${y - h} q0,-30 30,-30" stroke="#1A1C26" stroke-width="10" fill="none"/><path d="M${x + 14},${y - h - 30} h40 l-8,22 h-24Z" fill="#2A2C36" stroke="${OL}" stroke-width="3"/><ellipse cx="${x + 34}" cy="${y - h - 6}" rx="12" ry="6" fill="${on ? '#FFE9A8' : '#3A3A44'}"/>`;
}
function windowArch(x, y, w, h, inner, frame = '#3A2A20') {
  return `<path d="M${x},${y + h} V${y + w / 2} A${w / 2},${w / 2} 0 0 1 ${x + w},${y + w / 2} V${y + h}Z" fill="${inner}" stroke="${OL}" stroke-width="${SW}"/><path d="M${x + w / 2},${y} V${y + h} M${x},${y + h * 0.55} H${x + w}" stroke="${frame}" stroke-width="8"/><path d="M${x},${y + h} V${y + w / 2} A${w / 2},${w / 2} 0 0 1 ${x + w},${y + w / 2} V${y + h}Z" fill="none" stroke="${frame}" stroke-width="12"/>`;
}
function tree(x, y, s, col = '#4E8A4A', dark = '#3A6E3A') {
  return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-14,0 L-10,-180 L10,-180 L14,0Z" fill="#6B4A32" stroke="${OL}" stroke-width="${SW}"/><circle cx="0" cy="-240" r="110" fill="${col}" stroke="${OL}" stroke-width="${SW}"/><circle cx="-70" cy="-190" r="70" fill="${dark}" stroke="${OL}" stroke-width="${SW}"/><circle cx="70" cy="-200" r="76" fill="${col}" stroke="${OL}" stroke-width="${SW}"/><circle cx="20" cy="-300" r="60" fill="${col}"/></g>`;
}
function bareTree(x, y, s) { return `<g transform="translate(${x},${y}) scale(${s})" stroke="#2A2630" stroke-linecap="round" fill="none"><path d="M0,0 L-6,-220" stroke-width="22"/><path d="M-4,-120 L-80,-200 M-6,-170 L60,-260 M-5,-210 L-40,-300 M-70,-190 L-120,-220 M50,-250 L90,-270" stroke-width="10"/></g>`; }
function yurt(x, y, s, night) {
  return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-170,0 V-120 L-150,-130 Q0,-260 150,-130 L170,-120 V0Z" fill="#F2EEE2" stroke="${OL}" stroke-width="${SW}"/><path d="M-170,-120 L-150,-130 Q0,-260 150,-130 L170,-120" fill="none" stroke="#C8B89A" stroke-width="6"/>
    <path d="M-170,-70 H170 V-50 H-170Z" fill="#B3262E" stroke="${OL}" stroke-width="2"/>${[...Array(8)].map((_, i) => `<path d="M${-160 + i * 42},-60 q10,-12 20,0 q10,12 20,0" stroke="#E0B640" stroke-width="4" fill="none"/>`).join('')}
    <path d="M-40,0 V-100 H40 V0Z" fill="${night ? '#FFB45A' : '#C8553D'}" stroke="${OL}" stroke-width="${SW}"/>${night ? '<circle cx="0" cy="-50" r="160" fill="url(#fireG)"/>' : `<path d="M-40,-100 L0,-100 L0,0 M-30,-90 q10,40 0,80" stroke="#8A2A20" stroke-width="4" fill="none"/>`}
    <path d="M-30,-212 Q0,-226 30,-212" stroke="#8A6A4A" stroke-width="8" fill="none"/></g>`;
}
function rocks(y, col, seed, n = 9, hmin = 40, hmax = 120) { const r = rnd(seed); let s = ''; for (let i = 0; i < n; i++) { const x = r() * W, w = 80 + r() * 160, h = hmin + r() * (hmax - hmin); s += `<path d="M${f1(x - w / 2)},${y} L${f1(x - w * 0.3)},${f1(y - h)} L${f1(x + w * 0.1)},${f1(y - h * 1.1)} L${f1(x + w / 2)},${y}Z" fill="${col}" stroke="${OL}" stroke-width="2"/>`; } return s; }
function stalactites(col, seed, n = 18, maxh = 160) { const r = rnd(seed); let s = ''; for (let i = 0; i < n; i++) { const x = r() * W, w = 30 + r() * 60, h = 40 + r() * maxh; s += `<path d="M${f1(x - w / 2)},0 L${f1(x)},${f1(h)} L${f1(x + w / 2)},0Z" fill="${col}"/>`; } return s; }
function batFlock(t, n, seed, cx = 960, cy = 400, spread = 1) {
  const r = rnd(seed); let s = '';
  for (let i = 0; i < n; i++) { const a = r() * Math.PI * 2, sp = (180 + r() * 380) * spread, ph = (t * (0.35 + r() * 0.25) + r()) % 1;
    const x = cx + Math.cos(a) * sp * ph * 3 + Math.sin(t * 3 + i) * 30, y = cy + Math.sin(a) * sp * ph * 1.6 + Math.cos(t * 2.5 + i) * 20;
    s += B.bat(x, y, 0.8 + r() * 1.4 * (0.4 + ph), t * 22 + i * 1.3); }
  return s;
}
function wetFloor(y, col, t) { let s = rect(0, y, W, H - y, col); for (let i = 0; i < 7; i++) { const x = (i * 297 + 80) % W; s += `<ellipse cx="${x}" cy="${y + 50 + (i % 3) * 40}" rx="${110 + (i % 3) * 40}" ry="14" fill="#5A6A8A" opacity="0.35"/>`; } return s; }

// ---------- особняк / усадьба ----------
function mansion(x, y, s, night) {
  const wall = night ? '#4A4A5A' : '#B8AE9C', roof = night ? '#1E2030' : '#3A3E50', winC = night ? '#FFD66B' : '#8EB8D0', tr = night ? '#3A3A4A' : '#9A907E';
  let m = `<g transform="translate(${x},${y}) scale(${s})">`;
  m += `<path d="M-520,0 V-300 H520 V0Z" fill="${wall}" stroke="${OL}" stroke-width="${SW}"/><path d="M-560,-300 L-500,-400 H500 L560,-300Z" fill="${roof}" stroke="${OL}" stroke-width="${SW}"/>`;
  m += `<path d="M-150,0 V-380 H150 V0Z" fill="${tr}" stroke="${OL}" stroke-width="${SW}"/><path d="M-180,-380 L0,-560 L180,-380Z" fill="${roof}" stroke="${OL}" stroke-width="${SW}"/>`;
  for (const sg of [-1, 1]) m += `<path d="M${sg * 520 - 70},0 V-470 H${sg * 520 + 70} V0Z" fill="${tr}" stroke="${OL}" stroke-width="${SW}"/><path d="M${sg * 520 - 90},-470 L${sg * 520},-640 L${sg * 520 + 90},-470Z" fill="${roof}" stroke="${OL}" stroke-width="${SW}"/><path d="M${sg * 520},-640 V-680" stroke="${OL}" stroke-width="5"/>`;
  const wins = [];
  for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) wins.push([-460 + i * 64 + (i > 2 ? 520 : 0), -250 + j * 120]);
  for (const [wx, wy] of wins) m += windowArch(wx, wy, 40, 80, winC, night ? '#2A2A36' : '#F4EEDF');
  for (const sg of [-1, 1]) for (let j = 0; j < 3; j++) m += windowArch(sg * 520 - 22, -420 + j * 130, 44, 80, winC, night ? '#2A2A36' : '#F4EEDF');
  m += windowArch(-60, -330, 120, 200, winC, night ? '#2A2A36' : '#F4EEDF') + `<path d="M-70,0 V-100 A70,70 0 0 1 70,-100 V0Z" fill="#3A2418" stroke="${OL}" stroke-width="${SW}"/><path d="M-200,0 H200 V24 H-200Z" fill="#8A8478" stroke="${OL}" stroke-width="${SW}"/>`;
  return m + '</g>';
}

const BG = {};
BG.manor = (t, sh, night) => {
  let s = night ? nightSky(t, sh, { mx: 1580, my: 160 }) : `<rect width="${W}" height="${H}" fill="url(#skyD)"/>` + cloudD(300 + t * 6, 150, 1.1) + cloudD(1450 + t * 4, 110, 0.9);
  s += `<path d="M0,760 Q480,700 960,720 T1920,740 V1080 H0Z" fill="${night ? '#1E3020' : '#6FA85A'}" stroke="${OL}" stroke-width="${SW}"/>`;
  s += tree(140, 820, 1.1, night ? '#1E3A24' : '#4E8A4A', night ? '#152A1A' : '#3A6E3A') + tree(1790, 830, 1.2, night ? '#1E3A24' : '#4E8A4A', night ? '#152A1A' : '#3A6E3A');
  s += mansion(960, 760, 1.1, night);
  s += `<path d="M860,1080 L920,760 H1000 L1060,1080Z" fill="${night ? '#3A3A44' : '#C9BFA8'}" stroke="${OL}" stroke-width="${SW}"/>`;
  s += [...Array(14)].map((_, i) => `<path d="M${i * 140},1000 V880" stroke="${night ? '#0E0E14' : '#2A2A30'}" stroke-width="8"/><circle cx="${i * 140}" cy="874" r="8" fill="${night ? '#0E0E14' : '#2A2A30'}"/>`).join('') + `<path d="M0,900 H1920 M0,960 H1920" stroke="${night ? '#0E0E14' : '#2A2A30'}" stroke-width="6"/>`;
  return { bg: s, grade: night ? 'gN' : null, fy: 1040 };
};
BG.hall = (t, sh, night) => {
  const wall = night ? '#3E2A22' : '#7A5236', pan = night ? '#2E1E18' : '#5E3C26';
  let s = rect(0, 0, W, H, wall);
  for (let i = 0; i < 9; i++) s += box(30 + i * 215, 560, 180, 300, pan, 'rx="6"');
  s += windowArch(760, 110, 400, 560, night ? 'url(#skyN)' : 'url(#skyD)', '#2A1A12');
  if (night) s += `<g clip-path="url(#hallWin)">${moon(1060, 300, 40)}</g>`;
  if (sh.flags.includes('rain')) s += [...Array(14)].map((_, i) => `<path d="M${780 + i * 28 + ((t * 120 + i * 33) % 30)},${200 + ((t * 600 + i * 70) % 440)} l-6,22" stroke="#9FB4D8" stroke-width="3" opacity="0.6"/>`).join('');
  // камин
  s += box(150, 520, 380, 360, '#6E6458') + box(120, 500, 440, 40, '#8A7E70') + box(220, 640, 240, 240, '#1A1210');
  const fk = Math.sin(t * 9) * 6;
  s += `<circle cx="340" cy="800" r="${night ? 420 : 260}" fill="url(#fireG)"/><path d="M250,880 Q270,${f1(760 + fk)} 300,800 Q320,${f1(720 - fk)} 340,780 Q370,${f1(700 + fk)} 390,800 Q420,${f1(760 - fk)} 430,880Z" fill="#FF9A3A"/><path d="M290,880 Q310,${f1(800 - fk)} 340,820 Q370,${f1(790 + fk)} 390,880Z" fill="#FFE07A"/>`;
  // портреты
  s += box(1300, 170, 200, 260, '#C8A040') + box(1316, 186, 168, 228, '#3A4A5A');
  s += `<g transform="translate(1400,400) scale(0.32)">${B.person('f', 'smile', '', '', { t: 0, seed: 1, k: 0.3 })}</g>`;
  s += box(380, 170, 180, 240, '#C8A040') + box(396, 186, 148, 208, '#5A3A4A') + `<g transform="translate(470,380) scale(0.3)">${B.person('m', 'smile', '', '', { t: 0, seed: 2, k: 0.3 })}</g>`;
  // люстра
  s += `<path d="M960,0 V70" stroke="#C8A040" stroke-width="6"/><path d="M840,90 Q960,140 1080,90" stroke="#C8A040" stroke-width="10" fill="none"/>` + [-120, -60, 0, 60, 120].map(dx => `<rect x="${956 + dx}" y="${70 + Math.abs(dx) * 0.2}" width="8" height="26" fill="#F4F0E0"/><ellipse cx="${960 + dx}" cy="${64 + Math.abs(dx) * 0.2}" rx="6" ry="10" fill="#FFE07A"/>`).join('') + `<circle cx="960" cy="100" r="200" fill="url(#lampG)" opacity="${night ? 0.9 : 0.4}"/>`;
  s += rect(0, 880, W, 200, night ? '#3A1E1E' : '#7A2E2E') + `<path d="M0,880 H1920" stroke="${OL}" stroke-width="${SW}"/>` + rect(300, 900, 1320, 180, night ? '#4A2222' : '#9A3A3A', 'opacity="0.8"') + `<path d="M330,920 H1590 M330,1060 H1590" stroke="#C8A040" stroke-width="5" opacity="0.7"/>`;
  return { bg: s, grade: night ? 'gW' : null, fy: 990, defs: `<clipPath id="hallWin"><rect x="760" y="110" width="400" height="560"/></clipPath>` };
};
BG.garden = (t, sh) => {
  let s = `<rect width="${W}" height="${H}" fill="url(#skyD)"/>` + cloudD(400 + t * 5, 140, 1) + cloudD(1500 + t * 3, 100, 0.8);
  s += `<g opacity="0.75">${mansion(500, 560, 0.45, 0)}</g>`;
  s += `<path d="M0,620 Q600,580 1200,610 T1920,600 V1080 H0Z" fill="#7AB860" stroke="${OL}" stroke-width="${SW}"/>`;
  for (let i = 0; i < 7; i++) s += `<path d="M${i * 290 - 40},640 q60,-90 140,-60 q70,-40 120,40 Z" fill="#4E8A4A" stroke="${OL}" stroke-width="${SW}"/>`;
  s += tree(160, 900, 1.15) + tree(1770, 920, 1.25);
  const r = rnd(4); for (let i = 0; i < 30; i++) s += `<circle cx="${f1(r() * W)}" cy="${f1(700 + r() * 340)}" r="7" fill="${['#F25F7A', '#FFD34A', '#F4F4F4', '#B47AE8'][i % 4]}"/>`;
  // колодец
  s += `<g transform="translate(1480,900)"><path d="M-120,0 V-130 H120 V0Z" fill="#9A9488" stroke="${OL}" stroke-width="${SW}"/>${[...Array(4)].map((_, j) => `<path d="M-120,${-30 - j * 30} H120" stroke="#7A7468" stroke-width="3"/>`).join('')}<ellipse cx="0" cy="-130" rx="120" ry="28" fill="#1A1A20" stroke="${OL}" stroke-width="${SW}"/><path d="M-100,-130 V-300 M100,-130 V-300" stroke="#6B4A32" stroke-width="14"/><path d="M-150,-290 L0,-370 L150,-290Z" fill="#8A3A2A" stroke="${OL}" stroke-width="${SW}"/><path d="M0,-290 V-180" stroke="#C8B89A" stroke-width="4"/></g>`;
  return { bg: s, grade: null, fy: 1000, slots: n => n === 1 ? [1240] : null };
};
BG.well = (t, sh) => {
  let s = `<rect width="${W}" height="${H}" fill="url(#caveG)"/>`;
  s += `<path d="M820,0 L700,1080 H1220 L1100,0Z" fill="url(#shaftG)"/><ellipse cx="960" cy="0" rx="150" ry="30" fill="#FFF6D8" opacity="0.7"/>`;
  s += stalactites('#141720', 7, 16, 220) + `<path d="M0,0 V1080 H260 Q200,700 300,400 Q220,200 360,0Z" fill="#1A1D28"/><path d="M1920,0 V1080 H1660 Q1730,700 1620,400 Q1700,200 1560,0Z" fill="#1A1D28"/>`;
  s += rect(0, 960, W, 120, '#232633') + rocks(970, '#2A2E3C', 8, 8, 30, 90);
  const r = rnd(9); for (let i = 0; i < 14; i++) { const x = 100 + r() * 1700, y = 100 + r() * 500, on = (t * 0.7 + i * 0.37) % 3 > 0.2; if (on) s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="3" fill="#FFE24A"/><circle cx="${f1(x + 10)}" cy="${f1(y)}" r="3" fill="#FFE24A"/>`; }
  return { bg: s, grade: 'gC', fy: 1010, fgFx: (t) => sh.flags.includes('bats') ? batFlock(t - sh.t0, 26, sh.i + 3, 960, 380, 1.4) : '' };
};
BG.cinema = (t, sh) => {
  let s = nightSky(t, sh) + skyline(21, 640, 220, 520, '#14172C', '#F2C45A', t);
  s += box(380, 180, 1160, 700, '#5A2430') + box(330, 150, 1260, 60, '#3A1820');
  s += box(560, 240, 800, 170, '#1E1218', 'rx="10"');
  for (let i = 0; i < 34; i++) { const on = (Math.floor(t * 6) + i) % 3 !== 0; s += `<circle cx="${575 + i * 23}" cy="252" r="6" fill="${on ? '#FFE07A' : '#6A5A3A'}"/><circle cx="${575 + i * 23}" cy="398" r="6" fill="${on ? '#FFE07A' : '#6A5A3A'}"/>`; }
  s += T(960, 350, 'КИНО', { size: 110, fam: 'Oswald', wt: 700, fill: '#FFE07A', ls: 14 });
  for (const x of [430, 1330]) s += box(x, 450, 160, 230, '#F4E8C8') + `<g transform="translate(${x + 80},640) scale(0.3)">${B.person('x', 'smirk', 'cross', '', { t: 0, seed: 1, k: 0.3 }).replace(/#3A3A44/g, '#2E6EA8')}</g>` + T(x + 80, 475, 'МАСКАЛЫ', { size: 20, wt: 900, fill: '#B3262E' }) + T(x + 80, 500, 'БАТЫР', { size: 20, wt: 900, fill: '#B3262E' });
  s += box(800, 520, 320, 360, '#2A1418') + `<rect x="810" y="530" width="300" height="350" fill="#FFD98A" opacity="0.35"/>`;
  s += wetFloor(880, '#1E2230', t) + lamp(220, 900, 380) + lamp(1700, 900, 380);
  return { bg: s, grade: 'gN', fy: 1000 };
};
BG.city = (t, sh) => {
  const dark = sh.flags.includes('dark');
  let s = nightSky(t, sh, { mx: 1650, my: 150, mr: 60 });
  s += skyline(31, 600, 260, 520, '#1A1E38', dark ? null : '#E8B85A', t, { dark });
  s += skyline(37, 760, 200, 440, '#11132A', dark ? null : '#F2C45A', t, { dark });
  // фасады первого плана
  s += box(-20, 430, 560, 450, '#2C2838') + box(1380, 400, 560, 480, '#2C2838');
  const signs = [['ДӘРІХАНА', '#4AE0A0', 60, 470], ['24/7', '#FF5A8A', 1460, 450]];
  for (const [txt, c, x, y] of signs) { const fl = dark ? 0 : (Math.sin(t * 13) > -0.92 ? 1 : 0.2); s += box(x, y, 380, 80, '#14121C', 'rx="10"') + T(x + 190, y + 56, txt, { size: 50, fam: 'Oswald', wt: 700, fill: c, op: fl }); }
  for (const x of [40, 1420]) for (let i = 0; i < 3; i++) s += box(x + i * 160, 600, 120, 160, dark ? '#16161E' : '#F2C45A', 'opacity="0.85"');
  s += rect(0, 880, W, 200, '#22252F') + `<path d="M0,880 H1920" stroke="${OL}" stroke-width="${SW}"/><path d="M0,900 H1920" stroke="#3A3E4A" stroke-width="6"/>`;
  if (sh.flags.includes('car')) { const x = ((t - sh.t0) * 900) % 2800 - 500; s += `<g transform="translate(${f1(x)},860) scale(0.55)">${window.BM.car ? window.BM.car(0, 0, 1, t, {}) : ''}</g>`; }
  if (!dark) s += lamp(620, 900, 400) + lamp(1300, 900, 400);
  return { bg: s + (dark ? rect(0, 0, W, H, '#000', 'opacity="0.45"') : ''), grade: 'gN', fy: 1010 };
};
BG.alley = (t, sh) => {
  let s = nightSky(t, sh) + skyline(41, 620, 200, 400, '#161A30', '#E8B85A', t);
  s += `<path d="M0,0 H560 L720,880 H0Z" fill="#3A2A2A" stroke="${OL}" stroke-width="${SW}"/><path d="M1920,0 H1360 L1200,880 H1920Z" fill="#33262A" stroke="${OL}" stroke-width="${SW}"/>`;
  for (let j = 0; j < 22; j++) { const y = j * 40; s += `<path d="M0,${y} L${f1(560 + y * 0.18)},${y}" stroke="#2A1E1E" stroke-width="3"/><path d="M1920,${y} L${f1(1360 - y * 0.18)},${y}" stroke="#251C1E" stroke-width="3"/>`; }
  s += `<path d="M1400,140 L1640,140 L1640,160 L1400,160Z M1400,340 L1640,340 L1640,360 L1400,360Z" fill="#1A1A20"/><path d="M1420,160 L1620,340 M1440,160 V340 M1620,160 V340" stroke="#1A1A20" stroke-width="6"/>`;
  s += box(130, 700, 150, 180, '#3A4A3A', 'rx="8"') + box(120, 690, 170, 26, '#2E3A2E', 'rx="6"') + box(1600, 720, 130, 160, '#4A3A2A', 'rx="6"');
  s += wetFloor(880, '#1A1C26', t) + lamp(1250, 900, 460);
  return { bg: s, grade: 'gN', fy: 1010 };
};
BG.funeral = (t, sh) => {
  let s = `<rect width="${W}" height="${H}" fill="url(#skyG)"/>` + cloudsN(t, 5, 60, 0.6, '#8A909C');
  s += `<path d="M0,640 Q700,560 1920,620 V1080 H0Z" fill="#4A6A4A" stroke="${OL}" stroke-width="${SW}"/>` + bareTree(1700, 680, 1.4) + bareTree(240, 650, 1.1);
  const r = rnd(12); for (let i = 0; i < 9; i++) { const x = 80 + i * 220 + r() * 40, y = 660 + r() * 60, h = 70 + r() * 50; s += `<path d="M${f1(x - 30)},${f1(y)} V${f1(y - h)} Q${f1(x)},${f1(y - h - 30)} ${f1(x + 30)},${f1(y - h)} V${f1(y)}Z" fill="#8A8A92" stroke="${OL}" stroke-width="${SW}"/>`; }
  s += rect(0, 900, W, 180, '#3E5A3E');
  return { bg: s, grade: 'gC', fy: 1000, fgFx: () => umbrella(sh) };
};
function umbrella(sh) { // зонт над Альфредом и Брюсом
  return '';
}
BG.study = (t, sh, night) => {
  let s = rect(0, 0, W, H, night ? '#2A2028' : '#5A4A44');
  s += box(1260, 120, 520, 420, night ? 'url(#skyN)' : 'url(#skyD)') + (night ? `<g clip-path="url(#studyWin)">${moon(1660, 200, 36)}${skyline(51, 540, 80, 300, '#11132A', '#F2C45A', t)}</g>` : '');
  s += `<path d="M1260,330 H1780 M1520,120 V540" stroke="#3A2A20" stroke-width="12"/><rect x="1260" y="120" width="520" height="420" fill="none" stroke="#3A2A20" stroke-width="14"/>`;
  // доска с вырезками и нитями
  s += box(140, 110, 760, 470, '#A8784A') + [[180, 140, 150, 110], [380, 150, 170, 130], [610, 140, 240, 110], [200, 330, 200, 160], [470, 340, 160, 120], [680, 320, 190, 170]].map(([x, y, w, h], i) => box(x, y, w, h, i % 2 ? '#F4EEDF' : '#E8E0C8') + `<path d="M${x + 14},${y + 30} H${x + w - 14} M${x + 14},${y + 50} H${x + w - 30} M${x + 14},${y + 70} H${x + w - 20}" stroke="#7A7468" stroke-width="4"/>`).join('');
  s += `<path d="M255,190 L465,215 L730,190 M465,215 L300,410 L550,400 L775,405" stroke="#C8202F" stroke-width="4" fill="none"/>` + [[255, 190], [465, 215], [730, 190], [300, 410], [550, 400], [775, 405]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#D9342B" stroke="${OL}" stroke-width="2"/>`).join('');
  // стол
  s += rect(0, 820, W, 260, night ? '#2A1C16' : '#4A3226') + `<path d="M0,820 H1920" stroke="${OL}" stroke-width="${SW}"/>`;
  s += `<g transform="translate(1540,820)"><path d="M-30,0 L-14,-150 L14,-150 L30,0Z" fill="#3A3A44" stroke="${OL}" stroke-width="${SW}"/><path d="M-80,-140 L80,-140 L50,-220 L-50,-220Z" fill="#2E6E4A" stroke="${OL}" stroke-width="${SW}"/>${night ? '<circle cx="0" cy="-120" r="280" fill="url(#lampG)"/>' : ''}</g>`;
  for (let i = 0; i < 3; i++) { const ph = (t * 0.8 + i / 3) % 1; s += `<g transform="translate(${260 + i * 90},820)"><path d="M-22,0 Q-30,-40 -10,-60 V-110 H10 V-60 Q30,-40 22,0Z" fill="#E8F4F4" fill-opacity="0.5" stroke="${OL}" stroke-width="3"/><path d="M-24,-4 Q-28,-30 -14,-44 H14 Q28,-30 24,-4Z" fill="${['#5AE07A', '#5AB4FF', '#FF7A9A'][i]}" opacity="0.8"/><circle cx="${-6 + i * 4}" cy="${f1(-30 - ph * 80)}" r="${f1(5 * (1 - ph) + 2)}" fill="#fff" opacity="${f1(1 - ph)}"/></g>`; }
  s += box(560, 740, 260, 30, '#7A2E3A') + box(580, 710, 230, 30, '#2E5A7A') + box(570, 680, 200, 30, '#C89A2E');
  return { bg: s, grade: night ? 'gW' : null, fy: 1060, defs: `<clipPath id="studyWin"><rect x="1260" y="120" width="520" height="420"/></clipPath>` };
};
BG.police = (t, sh) => {
  let s = rect(0, 0, W, H, '#3E4A5A') + rect(0, 0, W, 80, '#2E3846');
  s += box(1200, 140, 600, 420, '#1A2236'); for (let i = 0; i < 14; i++) s += `<path d="M1200,${160 + i * 29} H1800" stroke="#C8CCD4" stroke-width="12" opacity="0.8"/>`;
  s += box(120, 150, 560, 380, '#A8784A') + [0, 1, 2].map(i => box(150 + i * 175, 190, 150, 200, '#F4EEDF') + T(225 + i * 175, 225, 'ІЗДЕУ', { size: 24, wt: 900, fill: '#B3262E' }) + `<circle cx="${225 + i * 175}" cy="300" r="40" fill="#8A8A92"/><path d="M${185 + i * 175},390 q40,-60 80,0" fill="#8A8A92"/>`).join('');
  s += box(760, 120, 380, 80, '#1E2C4E', 'rx="8"') + T(950, 175, 'ПОЛИЦИЯ', { size: 52, fam: 'Oswald', wt: 700, fill: '#E0B640', ls: 6 });
  s += rect(0, 840, W, 240, '#2E3440') + `<path d="M0,840 H1920" stroke="${OL}" stroke-width="${SW}"/>`;
  s += `<g transform="translate(960,1000)">${box(-520, -150, 1040, 40, '#6E5A46')}${box(-500, -110, 30, 140, '#4A3A2E')}${box(470, -110, 30, 140, '#4A3A2E')}${box(-380, -230, 200, 80, '#F4EEDF')}${box(250, -210, 70, 60, '#F4F4F4', 'rx="8"')}</g>`;
  for (let i = 0; i < 3; i++) s += `<rect x="${400 + i * 500}" y="80" width="240" height="14" fill="#E8F4FF" opacity="${f1(0.7 + 0.3 * Math.sin(t * 30 + i))}"/>`;
  return { bg: s, grade: null, fy: 980 };
};
BG.dojo = (t, sh) => {
  let s = rect(0, 0, W, H, '#E8D8B4');
  for (let i = 0; i < 6; i++) { const x = 40 + i * 320; s += box(x, 100, 280, 640, '#F6EEDA'); for (let j = 1; j < 4; j++) s += `<path d="M${x + j * 70},100 V740" stroke="#8A6A4A" stroke-width="5"/>`; for (let j = 1; j < 6; j++) s += `<path d="M${x},${100 + j * 107} H${x + 280}" stroke="#8A6A4A" stroke-width="5"/>`; }
  s += box(860, 140, 200, 420, '#F4F0E4') + `<path d="M900,220 q40,-30 60,20 q-40,40 20,90 M920,400 q60,-20 80,30 M930,470 h60" stroke="#1A1A20" stroke-width="16" fill="none" stroke-linecap="round"/><circle cx="960" cy="520" r="16" fill="#C8202F"/>`;
  for (const x of [0, 1880]) s += box(x, 0, 60, 800, '#8A2A20');
  s += rect(0, 0, W, 90, '#5A3A22') + `<path d="M0,90 H1920" stroke="${OL}" stroke-width="${SW}"/>`;
  s += rect(0, 760, W, 320, '#C8AE7A') + `<path d="M0,760 H1920" stroke="${OL}" stroke-width="${SW}"/>` + [...Array(8)].map((_, i) => `<path d="M${i * 260},760 V1080 M0,${860 + (i % 3) * 80} H1920" stroke="#A88E5A" stroke-width="4"/>`).join('');
  return { bg: s, grade: null, fy: 990 };
};
BG.mountain = (t, sh, night) => {
  let s = night ? `<rect width="${W}" height="${H}" fill="url(#skyN)"/>` + stars(t, 120, 13) + moon(1500, 160, 60) : `<rect width="${W}" height="${H}" fill="url(#skyM)"/>`;
  const mc = night ? ['#2A3250', '#3A4466'] : ['#7A8AB0', '#9AAAD0'];
  s += `<path d="M-100,760 L300,220 L520,460 L820,120 L1160,500 L1420,260 L1820,640 L2020,760Z" fill="${mc[0]}" stroke="${OL}" stroke-width="${SW}"/><path d="M300,220 L380,330 L330,320 L260,280Z M820,120 L930,260 L860,250 L780,200 L760,190Z M1420,260 L1520,350 L1460,350 L1380,310Z" fill="#F4F8FF"/>`;
  s += `<g transform="translate(1500,640)">${box(-120, -160, 240, 160, night ? '#6A3A2A' : '#B3462E')}<path d="M-150,-160 L0,-250 L150,-160Z" fill="#E0B640" stroke="${OL}" stroke-width="${SW}"/>${box(-30, -80, 60, 80, '#3A2418')}</g>`;
  s += `<path d="M1100,560 L1900,520" stroke="#3A3A44" stroke-width="2"/>` + [...Array(10)].map((_, i) => `<rect x="${1110 + i * 78}" y="${556 - i * 3.6}" width="34" height="40" fill="${['#C8202F', '#2E6EA8', '#F4F4F4', '#2E9E5A', '#E0B640'][i % 5]}" transform="rotate(${f1(Math.sin(t * 3 + i) * 6)} ${1127 + i * 78} ${556 - i * 3.6})"/>`).join('');
  s += `<path d="M0,700 Q960,650 1920,700 V1080 H0Z" fill="${night ? '#B8C4DE' : '#F4F8FF'}" stroke="${OL}" stroke-width="${SW}"/>`;
  return { bg: s, grade: night ? 'gC' : null, fy: 990 };
};
BG.altai = (t, sh, night) => {
  let s = night ? `<rect width="${W}" height="${H}" fill="url(#skyN)"/>` + stars(t, 160, 17, 700) : `<rect width="${W}" height="${H}" fill="url(#skyM)"/>` + cloudD(500 + t * 5, 140, 1) + cloudD(1400 + t * 4, 90, 0.7);
  s += `<path d="M-100,640 L260,300 L460,460 L760,250 L1060,520 L1360,280 L1640,460 L2020,330 V760 H-100Z" fill="${night ? '#2A3048' : '#6A7AA0'}" stroke="${OL}" stroke-width="${SW}"/><path d="M260,300 L330,370 L220,350Z M760,250 L840,330 L700,310Z M1360,280 L1440,350 L1300,340Z" fill="#F4F8FF"/>`;
  s += `<path d="M-100,700 Q500,600 1100,680 T2020,640 V1080 H-100Z" fill="${night ? '#1E3A2A' : '#7CB85A'}" stroke="${OL}" stroke-width="${SW}"/>`;
  s += yurt(1500, 780, 0.95, night);
  for (let i = 0; i < 4; i++) s += `<g transform="translate(${180 + i * 60},${720 + (i % 2) * 8})"><path d="M-30,-40 Q0,-56 30,-40 L36,-30 L30,0 M-30,-40 L-34,0 M-20,-38 L-22,0 M20,-38 L22,0" stroke="${night ? '#1A1A20' : '#5A3A22'}" stroke-width="7" fill="none"/><path d="M30,-44 l18,-14" stroke="${night ? '#1A1A20' : '#5A3A22'}" stroke-width="9"/></g>`;
  if (!night) { const k = (t * 0.08) % 1; s += `<g transform="translate(${f1(200 + k * 1500)},${f1(220 + Math.sin(t * 0.8) * 30)})">${B.eagle(0, 0, 0.55, t, 1)}</g>`; }
  else s += `<g transform="translate(900,900)"><circle r="300" fill="url(#fireG)"/><path d="M-40,0 L40,0 M-30,-10 L30,10" stroke="#5A3A22" stroke-width="12"/><path d="M-26,0 Q-20,${f1(-60 + Math.sin(t * 9) * 8)} 0,-80 Q20,${f1(-60 - Math.sin(t * 9) * 8)} 26,0Z" fill="#FF9A3A"/><path d="M-12,0 Q0,-40 12,0Z" fill="#FFE07A"/></g>`;
  return { bg: s, grade: night ? 'gW' : null, fy: 1000 };
};
BG.gala = (t, sh) => {
  let s = rect(0, 0, W, H, '#5A3A2A') + `<rect width="${W}" height="${H}" fill="#C89A4A" opacity="0.35"/>`;
  for (let i = 0; i < 4; i++) s += windowArch(130 + i * 460, 160, 260, 500, 'url(#skyDusk)', '#C8A040');
  for (const x of [520, 1400]) { s += `<path d="M${x},0 V80" stroke="#C8A040" stroke-width="5"/><path d="M${x - 130},110 Q${x},170 ${x + 130},110" stroke="#C8A040" stroke-width="9" fill="none"/>` + [-100, -50, 0, 50, 100].map(dx => `<circle cx="${x + dx}" cy="${120 + Math.abs(dx) * 0.2}" r="9" fill="#FFF3C0"/>`).join('') + `<circle cx="${x}" cy="120" r="220" fill="url(#lampG)"/>`; }
  s += box(560, 70, 800, 80, '#2A1A3A', 'rx="12"') + T(960, 128, 'УЭЙН ҚОРЫ · ҚАЙЫРЫМДЫ КЕШ', { size: 40, wt: 900, fill: '#F0C85A' });
  s += rect(0, 860, W, 220, '#3A2A3A') + `<path d="M0,860 H1920" stroke="${OL}" stroke-width="${SW}"/>`;
  s += `<g transform="translate(1720,860)">${[4, 3, 2, 1].map((n, row) => [...Array(n)].map((_, i) => `<path d="M${(i - (n - 1) / 2) * 44 - 16},${-row * 56} L${(i - (n - 1) / 2) * 44 + 16},${-row * 56} L${(i - (n - 1) / 2) * 44 + 12},${-row * 56 - 40} L${(i - (n - 1) / 2) * 44 - 12},${-row * 56 - 40}Z" fill="#F6E08A" fill-opacity="0.75" stroke="${OL}" stroke-width="2"/>`).join('')).join('')}</g>`;
  return { bg: s, grade: 'gW', fy: 1000 };
};
BG.court = (t, sh) => {
  let s = rect(0, 0, W, H, '#6E4A32');
  for (let i = 0; i < 10; i++) s += box(i * 200, 80, 180, 520, '#7E5A3E');
  s += `<g transform="translate(960,230)"><circle r="90" fill="#C8A040" stroke="${OL}" stroke-width="${SW}"/><path d="M0,-60 V50 M-50,-30 H50 M-50,-30 L-70,10 H-30Z M50,-30 L30,10 H70Z" stroke="${OL}" stroke-width="6" fill="#F0D88A"/></g>`;
  s += box(560, 380, 800, 240, '#4A2E1E') + box(540, 360, 840, 30, '#5A3A26');
  s += rect(0, 840, W, 240, '#3A2A20') + `<path d="M0,840 H1920" stroke="${OL}" stroke-width="${SW}"/>` + box(-20, 760, 1960, 40, '#5A3A26') + [...Array(16)].map((_, i) => rect(20 + i * 124, 800, 18, 80, '#5A3A26')).join('');
  return { bg: s, grade: null, fy: 1000 };
};
BG.cave = (t, sh) => {
  let s = `<rect width="${W}" height="${H}" fill="url(#caveG)"/>`;
  s += `<path d="M0,0 V1080 H200 Q140,600 240,300 Q170,140 300,0Z" fill="#161925"/><path d="M1920,0 V1080 H1720 Q1790,600 1680,300 Q1760,140 1620,0Z" fill="#161925"/>`;
  // водопад
  s += `<path d="M120,0 H240 L260,1080 H100Z" fill="#3A5A7A" opacity="0.5"/>` + [...Array(8)].map((_, i) => `<path d="M${130 + i * 15},${(t * 500 + i * 90) % 1080} v120" stroke="#BFE0FF" stroke-width="4" opacity="0.5"/>`).join('');
  const raw = sh.sec === 17 && /үңгірге|Жарғанаттар/.test(sh.text);
  if (!raw) {
  s += `<g transform="translate(1320,620)"><circle r="360" fill="url(#blueG)"/>${box(-300, -330, 600, 300, '#0E1A2E', 'rx="10"')}${box(-280, -310, 270, 260, '#0E3A5A')}${box(10, -310, 270, 125, '#0E3A5A')}${box(10, -175, 270, 125, '#0E3A5A')}
    ${[...Array(6)].map((_, i) => `<path d="M-260,${-280 + i * 38} H${f1(-60 - ((t * 60 + i * 37) % 120))}" stroke="#5AE0FF" stroke-width="6" opacity="0.8"/>`).join('')}
    <path d="M30,-220 ${[...Array(12)].map((_, i) => `L${50 + i * 20},${f1(-240 + Math.sin(t * 4 + i) * 20)}`).join(' ')}" stroke="#5AFF9A" stroke-width="4" fill="none"/>${B.emblem(145, -110, 1.1, '#5AE0FF', { sw: 5 })}
    ${box(-320, -20, 640, 40, '#2A3040')}${box(-40, 20, 80, 140, '#1E2230')}</g>`;
  if (!sh.chars.some(c => c[0] === 'h' && c[3] === 'bat')) s += `<g transform="translate(560,940)">${box(-120, -600, 240, 600, '#14202E')}<g transform="scale(0.9)" opacity="0.92">${B.person('h', 'neutral', '', 'bat', { t: 0, seed: 0, k: 0.9 })}</g><path d="M-120,-600 L120,-600 L120,0 L-120,0Z" fill="#9FD0FF" opacity="0.1"/><path d="M-90,-580 L-40,-580 L-110,-300Z" fill="#fff" opacity="0.08"/></g>`;
  }
  s += stalactites('#10121A', 21, 20, 200);
  s += rect(0, 940, W, 140, '#20242E') + `<path d="M0,940 H1920" stroke="#3A5A7A" stroke-width="4"/>` + [...Array(10)].map((_, i) => `<rect x="${i * 200 + 40}" y="950" width="120" height="8" fill="#5AE0FF" opacity="0.4"/>`).join('');
  return { bg: s, grade: 'gC', fy: 1010, fgFx: (t) => sh.flags.includes('bats') ? batFlock(t - sh.t0, 18, sh.i + 7, 960, 300, 1.2) : '' };
};
BG.roof = (t, sh) => {
  let s = nightSky(t, sh, { mx: 1500, my: 210, mr: 110 });
  s += skyline(61, 700, 260, 560, '#1A1E38', '#E8B85A', t) + skyline(67, 820, 150, 420, '#11132A', '#F2C45A', t);
  // водонапорная башня
  s += `<g transform="translate(1620,720)"><path d="M-80,-220 L-80,-380 Q0,-420 80,-380 L80,-220Z" fill="#3A3040" stroke="${OL}" stroke-width="${SW}"/><path d="M-90,-380 L0,-450 L90,-380Z" fill="#2A2230" stroke="${OL}" stroke-width="${SW}"/><path d="M-70,-220 L-90,0 M70,-220 L90,0 M-80,-110 H80" stroke="#2A2230" stroke-width="10"/></g>`;
  s += rect(0, 760, W, 320, '#2A2C38') + `<path d="M0,760 H1920" stroke="${OL}" stroke-width="${SW}"/>`;
  // прожектор (если Гордон)
  if (sh.chars.some(c => c[0] === 'g')) s += `<g transform="translate(1500,900)"><path d="M-30,0 L0,-120 L30,0Z" fill="#3A3E4A" stroke="${OL}" stroke-width="${SW}"/><g transform="rotate(-30 0 -150)"><rect x="-60" y="-200" width="120" height="100" rx="12" fill="#4A4E5A" stroke="${OL}" stroke-width="${SW}"/><ellipse cx="0" cy="-200" rx="60" ry="16" fill="#FFF3C0"/></g></g>`;
  // горгулья на парапете
  s += `<g transform="translate(250,840)">${box(-90, 0, 180, 300, '#3A3E4A')}<path d="M-60,0 Q-70,-80 -30,-100 L-40,-140 L-10,-110 Q0,-130 20,-110 L40,-140 L30,-96 Q70,-70 60,0Z" fill="#4A4E5A" stroke="${OL}" stroke-width="${SW}"/><circle cx="-12" cy="-80" r="5" fill="#C8D0FF"/><circle cx="14" cy="-80" r="5" fill="#C8D0FF"/></g>`;
  // парапет на переднем плане, когда кто-то сидит в «горгулья»-позе
  if (sh.chars.some(c => c[2] === 'crouch')) s += `<g transform="translate(760,900)">${box(-330, 0, 660, 200, '#3E4250')}<path d="M-350,-14 H350 V16 H-350Z" fill="#4E5262" stroke="${OL}" stroke-width="${SW}"/>${[-220, -60, 100, 250].map(x => `<path d="M${x},40 V200" stroke="#30343F" stroke-width="5"/>`).join('')}<path d="M-330,60 H330 M-330,130 H330" stroke="#30343F" stroke-width="4"/></g>`;
  return { bg: s, grade: 'gN', fy: 1000, crouchY: 886, crouchX: 760, crouchS: 1.45 };
};
BG.chem = (t, sh) => {
  let s = rect(0, 0, W, H, '#141A1E') + rect(0, 0, W, 520, '#1A2228');
  for (let i = 0; i < 5; i++) s += `<path d="M0,${80 + i * 70} H1920" stroke="#2A363C" stroke-width="${16 - i * 2}"/>`;
  for (const x of [200, 760, 1400]) s += `<g transform="translate(${x},860)"><circle cx="0" cy="-200" r="300" fill="url(#greenG)"/>${box(-170, -380, 340, 380, '#3A4A44', 'rx="14"')}<ellipse cx="0" cy="-380" rx="170" ry="36" fill="url(#chemG)" stroke="${OL}" stroke-width="${SW}"/>${[...Array(4)].map((_, i) => { const ph = (t * 0.9 + i / 4) % 1; return `<circle cx="${-90 + i * 60}" cy="${f1(-390 - ph * 120)}" r="${f1(10 + ph * 14)}" fill="#9CFF7A" opacity="${f1(0.7 * (1 - ph))}"/>`; }).join('')}${T(0, -200, 'ҚАУІПТІ!', { size: 38, wt: 900, fill: '#FFD34A' })}</g>`;
  s += `<path d="M0,560 H1920" stroke="#5A6A6E" stroke-width="10"/>` + [...Array(20)].map((_, i) => `<path d="M${i * 100},560 V620" stroke="#5A6A6E" stroke-width="6"/>`).join('') + `<path d="M0,620 H1920" stroke="#5A6A6E" stroke-width="8"/>`;
  s += rect(0, 860, W, 220, '#1E2622') + `<path d="M0,860 H1920" stroke="${OL}" stroke-width="${SW}"/>`;
  if (sh.flags.includes('shake') && /splash|crack/.test(sh.sfx.join())) { const k = clamp((t - sh.t0) / 0.6); s += `<g transform="translate(960,700)">${[...Array(12)].map((_, i) => { const a = -Math.PI * (0.1 + 0.8 * i / 11); return `<circle cx="${f1(Math.cos(a) * 260 * k)}" cy="${f1(Math.sin(a) * 300 * k + 200 * k * k)}" r="${f1(26 * (1 - k * 0.5))}" fill="#9CFF7A" opacity="${f1(1 - k * 0.7)}"/>`; }).join('')}</g>`; }
  if (!sh.chars.length && sh.fr === 'c') { const bob = Math.sin(t * 2.2) * 6; s += `<clipPath id="hlmC"><rect x="600" y="300" width="400" height="${f1(196 + bob)}"/></clipPath><g clip-path="url(#hlmC)"><g transform="translate(800,${f1(486 + bob)}) rotate(${f1(-18 + Math.sin(t * 1.7) * 6)}) scale(1.25)">${B.helmet(B.castSpec('x', 'helm', 0, {}), 3)}</g></g><ellipse cx="800" cy="${f1(496 + bob)}" rx="80" ry="11" fill="#9CFF7A" opacity="0.55"/>`; }
  return { bg: s, grade: 'gG', fy: 1000 };
};
BG.arkham = (t, sh) => {
  let s = nightSky(t, sh);
  for (const a of [-0.4, 0.5]) { const ang = a + Math.sin(t * 0.6 + a) * 0.3; s += `<path d="M960,700 L${f1(960 + Math.sin(ang) * 1600 - 120)},${f1(700 - Math.cos(ang) * 1400)} L${f1(960 + Math.sin(ang) * 1600 + 120)},${f1(700 - Math.cos(ang) * 1400)}Z" fill="url(#beamG)" opacity="0.35"/>`; }
  s += `<g transform="translate(960,760)"><path d="M-600,0 V-380 H600 V0Z" fill="#3A3A48" stroke="${OL}" stroke-width="${SW}"/><path d="M-640,-380 L-560,-460 H560 L640,-380Z" fill="#22222E" stroke="${OL}" stroke-width="${SW}"/><path d="M-140,0 V-560 H140 V0Z" fill="#44445A" stroke="${OL}" stroke-width="${SW}"/><path d="M-170,-560 L0,-700 L170,-560Z" fill="#22222E" stroke="${OL}" stroke-width="${SW}"/>
    ${[...Array(10)].map((_, i) => [0, 1].map(j => `${box(-560 + i * 116, -330 + j * 150, 50, 90, (i + j) % 3 ? '#1A1A24' : '#C8D84A')}<path d="M${-548 + i * 116},${-330 + j * 150} V${-240 + j * 150} M${-535 + i * 116},${-330 + j * 150} V${-240 + j * 150} M${-522 + i * 116},${-330 + j * 150} V${-240 + j * 150}" stroke="#0E0E14" stroke-width="4"/>`).join('')).join('')}
    ${box(-60, -130, 120, 130, '#1A1A24')}${T(0, -470, 'ЖЫНДЫХАНА', { size: 40, fam: 'Oswald', wt: 700, fill: '#C8C8D8', ls: 5 })}</g>`;
  if (sh.flags.includes('shake')) { const k = clamp((t - sh.t0) / 1.2); s += `<g transform="translate(1250,480)"><circle r="${f1(80 + 320 * ease.outCubic(k))}" fill="#FFB45A" opacity="${f1(0.9 - k * 0.6)}"/><circle r="${f1(50 + 200 * ease.outCubic(k))}" fill="#FFF0A0" opacity="${f1(0.9 - k * 0.8)}"/>${[...Array(10)].map((_, i) => `<rect x="${f1(Math.cos(i * 0.63) * 380 * k)}" y="${f1(Math.sin(i * 0.63) * 300 * k + 200 * k * k)}" width="24" height="16" fill="#3A3A48" transform="rotate(${i * 40 + t * 300} ${f1(Math.cos(i * 0.63) * 380 * k)} ${f1(Math.sin(i * 0.63) * 300 * k)})"/>`).join('')}</g>`; }
  s += rect(0, 880, W, 200, '#1A1C24') + [...Array(26)].map((_, i) => `<path d="M${i * 76},900 V700" stroke="#0E0E14" stroke-width="7"/><path d="M${i * 76 - 8},708 L${i * 76},690 L${i * 76 + 8},708" fill="#0E0E14"/>`).join('') + `<path d="M0,740 H1920 M0,860 H1920" stroke="#0E0E14" stroke-width="6"/>`;
  return { bg: s, grade: 'gN', fy: 1020 };
};
BG.circus = (t, sh) => {
  let s = rect(0, 0, W, H, '#2A1428');
  for (let i = 0; i < 12; i++) s += `<path d="M960,-40 L${i * 180 - 60},700 L${i * 180 + 30},700Z" fill="${i % 2 ? '#B3262E' : '#F2EAD8'}" opacity="0.85"/>`;
  s += `<circle cx="960" cy="-40" r="40" fill="#E0B640"/>`;
  for (const x of [500, 1420]) s += `<path d="M${x},-20 L${x + (x < 960 ? 160 : -160)},880" stroke="none"/><path d="M${x},0 L${x - 220},900 L${x + 220},900Z" fill="url(#beamG)" opacity="0.18"/>`;
  const snap = sh.flags.includes('shake'), ph = Math.sin(t * 1.6) * 0.35;
  for (const sg of [-1, 1]) { const ax = 960 + sg * 360, len = 360, a = ph * sg; const x2 = ax + Math.sin(a) * len, y2 = 40 + Math.cos(a) * len;
    if (snap && sg > 0) s += `<path d="M${ax},40 L${ax + 10},200" stroke="#E8E0C8" stroke-width="5"/>`;
    else s += `<path d="M${ax - 60},40 L${f1(x2 - 60)},${f1(y2)} M${ax + 60},40 L${f1(x2 + 60)},${f1(y2)}" stroke="#E8E0C8" stroke-width="5"/><path d="M${f1(x2 - 64)},${f1(y2)} H${f1(x2 + 64)}" stroke="#C8A040" stroke-width="10"/><g transform="translate(${f1(x2)},${f1(y2 + 210)}) scale(0.36)">${B.person(sg < 0 ? 'f' : 'm', 'happy', 'up', '', { t, seed: sg + 5, k: 0.36 }).replace(/#555A6A|#7A2338/g, sg < 0 ? '#C8343A' : '#C8343A')}</g>`; }
  // трибуны
  for (let j = 0; j < 3; j++) s += rect(0, 700 + j * 60, W, 60, ['#3A1A2E', '#341828', '#2E1622'][j]) + [...Array(24)].map((_, i) => `<circle cx="${i * 82 + 40 + j * 20}" cy="${716 + j * 60}" r="20" fill="${['#F0CBA8', '#D9AC88', '#E8C49A'][(i + j) % 3]}" opacity="0.8"/>`).join('');
  s += rect(0, 880, W, 200, '#C8955E') + `<path d="M0,880 H1920" stroke="${OL}" stroke-width="${SW}"/><ellipse cx="960" cy="980" rx="700" ry="70" fill="#B3262E" opacity="0.5"/>`;
  return { bg: s, grade: 'gW', fy: 1010 };
};
BG.hospital = (t, sh) => {
  let s = rect(0, 0, W, H, '#CFE0E4') + rect(0, 0, W, 60, '#B8CCD2');
  s += box(1240, 140, 520, 400, 'url(#skyD)') + cloudD(1400 + (t * 6) % 200, 260, 0.6) + `<path d="M1500,140 V540 M1240,340 H1760" stroke="#F4F4F4" stroke-width="12"/><rect x="1240" y="140" width="520" height="400" fill="none" stroke="#F4F4F4" stroke-width="14"/>`;
  s += `<g transform="translate(330,830)">${box(-240, -120, 480, 60, '#F4F4F4')}${box(-250, -200, 40, 200, '#8A96A0')}${box(210, -160, 40, 160, '#8A96A0')}${box(-200, -170, 140, 50, '#FFFFFF', 'rx="20"')}${box(-240, -62, 480, 20, '#6E7A84')}</g>`;
  s += `<g transform="translate(720,830)"><path d="M0,0 V-420" stroke="#8A96A0" stroke-width="8"/><path d="M-40,-420 H40" stroke="#8A96A0" stroke-width="8"/><rect x="-34" y="-410" width="44" height="70" rx="10" fill="#E8F4FF" stroke="${OL}" stroke-width="3"/>${box(70, -360, 140, 100, '#1A2A2A', 'rx="8"')}<path d="M80,-310 ${[...Array(12)].map((_, i) => `L${84 + i * 10},${-310 + (((t * 8 + i) | 0) % 6 === 0 ? -30 : 0)}`).join(' ')}" stroke="#5AFF9A" stroke-width="3" fill="none"/></g>`;
  s += box(820, 120, 260, 120, '#2E9E8F', 'rx="10"') + T(950, 200, '+ ЕМХАНА', { size: 40, wt: 900, fill: '#fff' });
  s += rect(0, 830, W, 250, '#9AB0B8') + `<path d="M0,830 H1920" stroke="${OL}" stroke-width="${SW}"/>` + [...Array(10)].map((_, i) => `<path d="M${i * 200},830 V1080" stroke="#8AA0A8" stroke-width="3"/>`).join('');
  return { bg: s, grade: null, fy: 1000 };
};
BG.pit = (t, sh) => {
  let s = rect(0, 0, W, H, '#2A2620');
  s += `<ellipse cx="960" cy="60" rx="360" ry="90" fill="url(#skyD)" stroke="${OL}" stroke-width="${SW}"/><path d="M640,80 L520,1080 H1400 L1280,80Z" fill="url(#shaftG)" opacity="0.6"/>`;
  const r = rnd(33); for (let i = 0; i < 60; i++) { const x = r() * W, y = 100 + r() * 860; s += `<path d="M${f1(x)},${f1(y)} l${f1(40 + r() * 50)},${f1(-10 + r() * 20)}" stroke="#3E3830" stroke-width="${f1(6 + r() * 8)}" stroke-linecap="round"/>`; }
  s += rect(0, 960, W, 120, '#3A342A') + `<path d="M0,960 H1920" stroke="${OL}" stroke-width="${SW}"/>`;
  return { bg: s, grade: 'gW', fy: 1030 };
};
BG.tower = (t, sh) => {
  const inside = sh.chars.length > 0 || sh.fr !== 'w';
  if (!inside) {
    let s = nightSky(t, sh) + skyline(71, 900, 160, 380, '#11132A', '#F2C45A', t);
    s += `<g transform="translate(960,1080)"><path d="M-180,0 V-780 H180 V0Z" fill="#3A3448" stroke="${OL}" stroke-width="${SW}"/><path d="M-210,-780 L0,-1060 L210,-780Z" fill="#221E2E" stroke="${OL}" stroke-width="${SW}"/>${clockFace(0, -600, 150, t, 23, 59)}${[...Array(6)].map((_, i) => box(-120 + (i % 2) * 180, -380 + Math.floor(i / 2) * 110, 60, 80, '#FFD66B')).join('')}</g>`;
    return { bg: s, grade: 'gN', fy: 1040 };
  }
  let s = rect(0, 0, W, H, '#1A1622');
  s += `<g transform="translate(960,460)"><circle r="430" fill="#F4E8B8" opacity="0.9" stroke="${OL}" stroke-width="10"/><circle r="430" fill="url(#moonG)"/>${[...Array(12)].map((_, i) => { const a = i * Math.PI / 6; return `<path d="M${f1(Math.sin(a) * 360)},${f1(-Math.cos(a) * 360)} L${f1(Math.sin(a) * 410)},${f1(-Math.cos(a) * 410)}" stroke="#3A3040" stroke-width="16"/>`; }).join('')}
    <path d="M0,0 L${f1(Math.sin(-0.15) * 300)},${f1(-Math.cos(-0.15) * 300)}" stroke="#3A3040" stroke-width="24" stroke-linecap="round"/><path d="M0,0 L-14,-220" stroke="#3A3040" stroke-width="30" stroke-linecap="round"/><path d="M-430,0 H430 M0,-430 V430" stroke="#3A3040" stroke-width="10" opacity="0.6"/></g>`;
  s += gear(260, 260, 170, t * 0.3, '#5A4A3A') + gear(1700, 320, 200, -t * 0.25, '#4A3E30') + gear(1560, 800, 120, t * 0.4, '#5A4A3A');
  if (sh.flags.includes('rain')) s += `<rect width="${W}" height="${H}" fill="#2A3048" opacity="0.25"/>`;
  s += rect(0, 900, W, 180, '#2A2230') + `<path d="M0,900 H1920" stroke="${OL}" stroke-width="${SW}"/>` + [...Array(12)].map((_, i) => `<path d="M${i * 170},900 V1080" stroke="#1E1824" stroke-width="5"/>`).join('');
  return { bg: s, grade: 'gW', fy: 1000 };
};
function gear(x, y, r, a, col) { let d = ''; const n = 14; for (let i = 0; i < n * 2; i++) { const ang = a + i * Math.PI / n, rr = i % 2 ? r : r * 1.14; d += (i ? 'L' : 'M') + f1(x + Math.cos(ang) * rr) + ',' + f1(y + Math.sin(ang) * rr); } return `<path d="${d}Z" fill="${col}" stroke="${OL}" stroke-width="${SW}"/><circle cx="${x}" cy="${y}" r="${r * 0.3}" fill="#2A2230" stroke="${OL}" stroke-width="${SW}"/>`; }
function clockFace(x, y, r, t, hh, mm) { const ma = mm / 60 * Math.PI * 2, ha = (hh % 12 + mm / 60) / 12 * Math.PI * 2; return `<g transform="translate(${x},${y})"><circle r="${r}" fill="#F4E8B8" stroke="${OL}" stroke-width="8"/>${[...Array(12)].map((_, i) => { const a = i * Math.PI / 6; return `<path d="M${f1(Math.sin(a) * r * 0.8)},${f1(-Math.cos(a) * r * 0.8)} L${f1(Math.sin(a) * r * 0.92)},${f1(-Math.cos(a) * r * 0.92)}" stroke="${OL}" stroke-width="6"/>`; }).join('')}<path d="M0,0 L${f1(Math.sin(ha) * r * 0.5)},${f1(-Math.cos(ha) * r * 0.5)}" stroke="${OL}" stroke-width="12" stroke-linecap="round"/><path d="M0,0 L${f1(Math.sin(ma) * r * 0.78)},${f1(-Math.cos(ma) * r * 0.78)}" stroke="${OL}" stroke-width="8" stroke-linecap="round"/><circle r="10" fill="${OL}"/></g>`; }

// ---------- фронтальные эффекты ----------
function rainFx(t, heavy = 1) {
  let s = '';
  const n = Math.round(110 * heavy);
  for (let i = 0; i < n; i++) { const x0 = (i * 137.5) % (W + 300), sp = 1300 + (i % 7) * 120, y = ((t * sp + i * 97) % (H + 120)) - 60, x = x0 - (y * 0.18) - 100; s += `<path d="M${f1(x)},${f1(y)} l-9,46" stroke="#A8BCE0" stroke-width="${i % 3 ? 2 : 3}" opacity="${i % 4 ? 0.35 : 0.55}"/>`; }
  for (let i = 0; i < 16; i++) { const ph = (t * 2.3 + i * 0.37) % 1, x = (i * 211) % W, y = 960 + (i % 4) * 28; s += `<ellipse cx="${x}" cy="${y}" rx="${f1(4 + ph * 16)}" ry="${f1(1.5 + ph * 4)}" fill="none" stroke="#A8BCE0" stroke-width="2" opacity="${f1(0.6 * (1 - ph))}"/>`; }
  return s;
}
function snowFx(t) { let s = ''; for (let i = 0; i < 90; i++) { const x = ((i * 211.7) + Math.sin(t * 0.8 + i) * 40 + t * 30) % W, y = ((t * (60 + (i % 5) * 20) + i * 53) % (H + 40)) - 20; s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(2 + (i % 4) * 1.3)}" fill="#fff" opacity="0.85"/>`; } return s; }
function crackFx(t0, t) { const k = clamp((t - t0) / 0.25); if (t < t0) return ''; const r = rnd(5); let s = ''; for (let i = 0; i < 9; i++) { const a = i * 0.7 + r(), L = (200 + r() * 300) * k; s += `<path d="M1500,300 L${f1(1500 + Math.cos(a) * L * 0.5 + (r() - 0.5) * 40)},${f1(300 + Math.sin(a) * L * 0.5)} L${f1(1500 + Math.cos(a) * L)},${f1(300 + Math.sin(a) * L)}" stroke="#E8F0FF" stroke-width="4" fill="none" opacity="0.9"/>`; } return s; }

window.BMW = { BG, DEFS, rainFx, snowFx, crackFx, batFlock, nightSky, skyline, moon, stars, cloudsN, lightning, clockFace, gear, box, rect, mansion, yurt, lamp, wetFloor, tree, bareTree };
})();
