// Локации «Супермена»: Криптон, Канзас, Метрополис, Арктика. BG[name](t, sh, night) → {bg, grade, fy, focus?, slots?, fgFx?}
(function () {
const B = window.SM, { W, H, OL, f1, rnd, T, clamp, lerp, ease } = B;
const SW = 3;
const box = (x, y, w, h, f, o = '') => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" fill="${f}" stroke="${OL}" stroke-width="${SW}" ${o}/>`;
const rect = (x, y, w, h, f, o = '') => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" fill="${f}" ${o}/>`;
const DEFS = `<defs>
 <linearGradient id="skyN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#060918"/><stop offset="0.6" stop-color="#151A3A"/><stop offset="1" stop-color="#2A2A52"/></linearGradient>
 <linearGradient id="skyR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A404E"/><stop offset="1" stop-color="#7A808C"/></linearGradient>
 <linearGradient id="skyD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5FA4E6"/><stop offset="1" stop-color="#D4ECF8"/></linearGradient>
 <linearGradient id="skyDusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A2E64"/><stop offset="0.55" stop-color="#C86A6A"/><stop offset="1" stop-color="#F2B46A"/></linearGradient>
 <linearGradient id="skySun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4A7AC8"/><stop offset="0.6" stop-color="#F2A27A"/><stop offset="1" stop-color="#FFE0A0"/></linearGradient>
 <linearGradient id="skyK" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A0A1E"/><stop offset="0.55" stop-color="#8A2A2E"/><stop offset="1" stop-color="#E87A3A"/></linearGradient>
 <linearGradient id="skyKD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#140608"/><stop offset="0.6" stop-color="#5A1414"/><stop offset="1" stop-color="#C8401E"/></linearGradient>
 <linearGradient id="skyA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7AA8D8"/><stop offset="1" stop-color="#EAF4FA"/></linearGradient>
 <linearGradient id="skyRu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4A3A36"/><stop offset="0.6" stop-color="#A86A4A"/><stop offset="1" stop-color="#D8A06A"/></linearGradient>
 <linearGradient id="crysG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F4FBFF"/><stop offset="0.5" stop-color="#BFE6F6"/><stop offset="1" stop-color="#7EB8DA"/></linearGradient>
 <linearGradient id="crysK" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE8E0"/><stop offset="0.5" stop-color="#E8B4B8"/><stop offset="1" stop-color="#A86A80"/></linearGradient>
 <linearGradient id="seaG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2E7AB8"/><stop offset="1" stop-color="#0E3A6A"/></linearGradient>
 <linearGradient id="deepG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0E4A7A"/><stop offset="1" stop-color="#020A1A"/></linearGradient>
 <linearGradient id="woodG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8A5A36"/><stop offset="1" stop-color="#5A3A22"/></linearGradient>
 <linearGradient id="beamG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF3C0" stop-opacity="0.7"/><stop offset="1" stop-color="#FFF3C0" stop-opacity="0"/></linearGradient>
 <linearGradient id="heatG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFF4C0"/><stop offset="0.3" stop-color="#FF5A2A"/><stop offset="1" stop-color="#C8101A" stop-opacity="0.6"/></linearGradient>
 <radialGradient id="moonG" cx="0.5" cy="0.5" r="0.5"><stop offset="0.35" stop-color="#F6EEC8" stop-opacity="0.5"/><stop offset="1" stop-color="#F6EEC8" stop-opacity="0"/></radialGradient>
 <radialGradient id="lampG" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#FFD98A" stop-opacity="0.55"/><stop offset="1" stop-color="#FFD98A" stop-opacity="0"/></radialGradient>
 <radialGradient id="fireG" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#FFB45A" stop-opacity="0.6"/><stop offset="1" stop-color="#FF8A3A" stop-opacity="0"/></radialGradient>
 <radialGradient id="sunRG" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#FF7A4A"/><stop offset="0.6" stop-color="#E8402A"/><stop offset="1" stop-color="#B8201E"/></radialGradient>
 <radialGradient id="sunRglow" cx="0.5" cy="0.5" r="0.5"><stop offset="0.3" stop-color="#FF6A3A" stop-opacity="0.45"/><stop offset="1" stop-color="#FF6A3A" stop-opacity="0"/></radialGradient>
 <radialGradient id="sunYG" cx="0.5" cy="0.5" r="0.5"><stop offset="0.25" stop-color="#FFF6C8" stop-opacity="0.95"/><stop offset="0.5" stop-color="#FFD84A" stop-opacity="0.5"/><stop offset="1" stop-color="#FFB43A" stop-opacity="0"/></radialGradient>
 <radialGradient id="blueG" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#8AD8FF" stop-opacity="0.6"/><stop offset="1" stop-color="#5AB4FF" stop-opacity="0"/></radialGradient>
 <radialGradient id="greenG" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#9CFF6A" stop-opacity="0.65"/><stop offset="1" stop-color="#4ADA3A" stop-opacity="0"/></radialGradient>
 <radialGradient id="earthG" cx="0.4" cy="0.35" r="0.7"><stop offset="0" stop-color="#6AB8F2"/><stop offset="0.7" stop-color="#2A6AB8"/><stop offset="1" stop-color="#14386A"/></radialGradient>
 <radialGradient id="vig" cx="0.5" cy="0.5" r="0.75"><stop offset="0.55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.5"/></radialGradient>
 <radialGradient id="vigG" cx="0.5" cy="0.5" r="0.75"><stop offset="0.4" stop-color="#0A3A08" stop-opacity="0"/><stop offset="1" stop-color="#0A3A08" stop-opacity="0.7"/></radialGradient>
 <filter id="gN" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.6 0 0 0 0.02  0 0.64 0 0 0.03  0 0 0.84 0 0.07  0 0 0 1 0"/></filter>
 <filter id="gW" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.98 0 0 0 0.05  0 0.84 0 0 0.02  0 0 0.7 0 0  0 0 0 1 0"/></filter>
 <filter id="gK" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="1 0 0 0 0.05  0 0.84 0 0 0  0 0 0.84 0 0  0 0 0 1 0"/></filter>
 <filter id="gC" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.86 0 0 0 0  0 0.92 0 0 0.02  0 0 1 0 0.06  0 0 0 1 0"/></filter>
 <filter id="gG" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.7 0 0 0 0  0 0.95 0 0 0.06  0 0 0.65 0 0  0 0 0 1 0"/></filter>
 <filter id="gD" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.85 0 0 0 0.02  0 0.8 0 0 0.01  0 0 0.76 0 0  0 0 0 1 0"/></filter>
 <filter id="gS" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.393 0.769 0.189 0 0  0.349 0.686 0.168 0 0  0.272 0.534 0.131 0 0  0 0 0 1 0"/></filter>
 <filter id="gStone" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.25 0.5 0.1 0 0.08  0.25 0.5 0.1 0 0.08  0.25 0.5 0.12 0 0.1  0 0 0 1 0"/></filter>
 <filter id="gHolo" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.15 0.25 0.1 0 0.25  0.2 0.35 0.15 0 0.45  0.25 0.4 0.2 0 0.7  0 0 0 0.78 0"/></filter>
 <filter id="blurBG" x="0" y="0" width="1" height="1"><feGaussianBlur stdDeviation="7"/></filter>
 <filter id="blur4"><feGaussianBlur stdDeviation="4"/></filter>
</defs>`;

// ---------- общие элементы (из «Бэтмена») ----------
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
function rocks(y, col, seed, n = 9, hmin = 40, hmax = 120) { const r = rnd(seed); let s = ''; for (let i = 0; i < n; i++) { const x = r() * W, w = 80 + r() * 160, h = hmin + r() * (hmax - hmin); s += `<path d="M${f1(x - w / 2)},${y} L${f1(x - w * 0.3)},${f1(y - h)} L${f1(x + w * 0.1)},${f1(y - h * 1.1)} L${f1(x + w / 2)},${y}Z" fill="${col}" stroke="${OL}" stroke-width="2"/>`; } return s; }
function stalactites(col, seed, n = 18, maxh = 160) { const r = rnd(seed); let s = ''; for (let i = 0; i < n; i++) { const x = r() * W, w = 30 + r() * 60, h = 40 + r() * maxh; s += `<path d="M${f1(x - w / 2)},0 L${f1(x)},${f1(h)} L${f1(x + w / 2)},0Z" fill="${col}"/>`; } return s; }
function wetFloor(y, col, t) { let s = rect(0, y, W, H - y, col); for (let i = 0; i < 7; i++) { const x = (i * 297 + 80) % W; s += `<ellipse cx="${x}" cy="${y + 50 + (i % 3) * 40}" rx="${110 + (i % 3) * 40}" ry="14" fill="#5A6A8A" opacity="0.35"/>`; } return s; }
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


// ---------- объекты мира ----------
function sunR(x, y, r) { return `<circle cx="${x}" cy="${y}" r="${r * 1.9}" fill="url(#sunRglow)"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#sunRG)"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.25}" r="${r * 0.12}" fill="#FF9A6A" opacity="0.5"/><circle cx="${x + r * 0.35}" cy="${y + r * 0.2}" r="${r * 0.08}" fill="#C8301E" opacity="0.5"/>`; }
function sunY(x, y, r) { return `<circle cx="${x}" cy="${y}" r="${r * 3}" fill="url(#sunYG)"/><circle cx="${x}" cy="${y}" r="${r}" fill="#FFF3B8"/>`; }
function spire(x, y, w, h, fill, op = 1, lit = '#fff') {
  return `<g opacity="${op}"><path d="M${f1(x - w / 2)},${f1(y)} L${f1(x - w * 0.38)},${f1(y - h * 0.82)} L${f1(x)},${f1(y - h)} L${f1(x + w * 0.38)},${f1(y - h * 0.82)} L${f1(x + w / 2)},${f1(y)}Z" fill="${fill}" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/><path d="M${f1(x)},${f1(y - h)} L${f1(x - w * 0.38)},${f1(y - h * 0.82)} L${f1(x - w / 2)},${f1(y)} L${f1(x - w * 0.12)},${f1(y)}Z" fill="${lit}" opacity="0.35"/><path d="M${f1(x)},${f1(y - h)} V${f1(y)}" stroke="#fff" stroke-width="2" opacity="0.4"/></g>`;
}
function crystalCluster(x, y, s, fill = 'url(#crysG)', seed = 1) { const r = rnd(seed); let c = ''; for (let i = 0; i < 5; i++) { const a = (i - 2) * 16 + (r() - 0.5) * 8, h = 160 + r() * 200, w = 40 + r() * 30; c += `<g transform="rotate(${f1(a)})">${spire(0, 0, w, h, fill)}</g>`; } return `<g transform="translate(${f1(x)},${f1(y)}) scale(${s})">${c}</g>`; }
function kShip(x, y, s, t) { return `<g transform="translate(${f1(x)},${f1(y)}) scale(${s})"><path d="M-90,0 L-30,-16 L80,-6 L110,0 L80,6 L-30,16Z" fill="#E8ECF4" stroke="${OL}" stroke-width="3"/><path d="M-30,-16 L-10,-30 L20,-12Z M-30,16 L-10,30 L20,12Z" fill="#B8C4D4" stroke="${OL}" stroke-width="3"/><path d="M-90,0 L${f1(-130 - Math.sin(t * 20) * 6)},0" stroke="#8AD8FF" stroke-width="8" stroke-linecap="round"/><circle cx="60" cy="0" r="6" fill="#5AB4FF"/></g>`; }
// капсула-«кеме» (своя): серебристая капля с кристальным куполом и тремя кристальными плавниками
function pod(x, y, s, o = {}) {
  const t = o.t || 0, gl = o.glow ? 0.5 + 0.3 * Math.sin(t * 5) : 0;
  let g = `<g transform="translate(${f1(x)},${f1(y)}) rotate(${o.rot || 0}) scale(${s})">`;
  if (o.trail) g += `<path d="M-120,0 L${f1(-520 - Math.sin(t * 30) * 20)},-26 L${f1(-560)},0 L${f1(-520 - Math.cos(t * 27) * 20)},26Z" fill="${o.trail}" opacity="0.7"/><path d="M-120,0 L-330,-10 L-350,0 L-330,10Z" fill="#FFF6D8"/>`;
  if (gl) g += `<circle r="220" fill="url(#blueG)" opacity="${f1(gl)}"/>`;
  g += [-1, 1].map(sg => `<path d="M-40,${sg * 30} L-150,${sg * 110} L-70,${sg * 20}Z" fill="url(#crysG)" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>`).join('') + `<path d="M-60,0 L-190,0 L-80,-10Z" fill="#CFEFFF" stroke="${OL}" stroke-width="4"/>`;
  g += `<path d="M-110,0 C-110,-56 -20,-74 60,-60 C120,-50 150,-20 150,0 C150,20 120,50 60,60 C-20,74 -110,56 -110,0Z" fill="#D8DEE8" stroke="${OL}" stroke-width="5"/><path d="M-90,-20 C-60,-50 40,-58 100,-40" stroke="#fff" stroke-width="8" fill="none" opacity="0.7"/><path d="M-100,24 C-40,56 60,56 130,24" stroke="#9AA4B4" stroke-width="7" fill="none"/>`;
  if (o.open) g += `<path d="M-30,-6 C-20,-50 90,-56 120,-10 C110,10 60,18 -30,-6Z" fill="#1E2A44" stroke="${OL}" stroke-width="4"/><g transform="translate(40,-8) scale(0.8)">${B.baby(0, 10, 3, t)}</g><path d="M-30,-6 C-40,-80 60,-130 140,-90" stroke="${OL}" stroke-width="5" fill="#9FE0FF" fill-opacity="0.45"/>`;
  else g += `<path d="M-20,-14 C-10,-56 90,-60 124,-16 C100,4 40,8 -20,-14Z" fill="#7AD4FF" stroke="${OL}" stroke-width="4" opacity="0.92"/><path d="M10,-30 Q50,-50 90,-36" stroke="#fff" stroke-width="6" fill="none" opacity="0.8"/>`;
  if (o.crystal) g += `<path d="M-10,30 L0,6 L10,30 L0,40Z" fill="#9FFFFF" stroke="${OL}" stroke-width="3"/>`;
  return g + '</g>';
}
function truck(x, y, s, col = '#3A6AA8', rot = 0) {
  return `<g transform="translate(${f1(x)},${f1(y)}) rotate(${f1(rot)}) scale(${s})"><path d="M-230,-20 L-230,-100 L-30,-100 L-10,-170 L120,-170 L170,-100 L230,-90 L235,-20Z" fill="${col}" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/><path d="M0,-158 L110,-158 L150,-104 L-14,-104Z" fill="#BFE0F0" stroke="${OL}" stroke-width="4"/><path d="M-230,-100 H-30" stroke="#2A4A78" stroke-width="10"/><rect x="200" y="-80" width="30" height="20" fill="#FFE9A8" stroke="${OL}" stroke-width="3"/><path d="M-230,-30 H235" stroke="#C8CCD4" stroke-width="10"/>
    ${[-140, 140].map(cx => `<circle cx="${cx}" cy="-10" r="44" fill="#1E1E24" stroke="${OL}" stroke-width="4"/><circle cx="${cx}" cy="-10" r="18" fill="#B8BCC4"/>`).join('')}</g>`;
}
function bus(x, y, s, rot = 0, o = {}) {
  return `<g transform="translate(${f1(x)},${f1(y)}) rotate(${f1(rot)}) scale(${s})"><path d="M-340,0 V-220 Q-340,-240 -320,-240 H300 Q330,-240 335,-200 L345,-110 Q350,-90 345,0Z" fill="#F2B61E" stroke="${OL}" stroke-width="6" stroke-linejoin="round"/>${[...Array(7)].map((_, i) => `<rect x="${-310 + i * 82}" y="-210" width="64" height="70" rx="6" fill="${o.wet ? '#3A6A8A' : '#BFE0F0'}" stroke="${OL}" stroke-width="4"/>`).join('')}<path d="M-340,-110 H345 M-340,-80 H345" stroke="${OL}" stroke-width="4"/><rect x="270" y="-210" width="60" height="110" fill="#BFE0F0" stroke="${OL}" stroke-width="4"/><rect x="-330" y="-60" width="40" height="24" fill="#E8302A" stroke="${OL}" stroke-width="3"/>${[-220, 220].map(cx => `<circle cx="${cx}" cy="0" r="48" fill="#1E1E24" stroke="${OL}" stroke-width="4"/><circle cx="${cx}" cy="0" r="20" fill="#8A8A94"/>`).join('')}</g>`;
}
function airliner(x, y, s, rot = 0, o = {}) {
  const t = o.t || 0;
  let g = `<g transform="translate(${f1(x)},${f1(y)}) rotate(${f1(rot)}) scale(${s})">`;
  g += `<path d="M-60,-10 L-260,-170 L-200,-176 L60,-20Z" fill="#C8CCD8" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/>`;
  g += `<path d="M-520,-30 Q-540,-60 -500,-70 L-440,-160 L-380,-160 L-400,-50 L420,-50 Q520,-48 560,-10 Q520,30 420,30 L-470,30 Q-520,20 -520,-30Z" fill="#F4F6FA" stroke="${OL}" stroke-width="6" stroke-linejoin="round"/><path d="M-470,30 L420,30 Q500,28 540,4" stroke="#2E62BE" stroke-width="14" fill="none"/><path d="M500,-36 Q530,-30 540,-14 L496,-14Z" fill="#2A3A5A"/>`;
  g += [...Array(16)].map((_, i) => `<rect x="${-330 + i * 46}" y="-34" width="22" height="22" rx="8" fill="#5A8AC0" stroke="${OL}" stroke-width="2.5"/>`).join('');
  g += `<path d="M-40,8 L-240,150 L-170,156 L70,14Z" fill="#B8BCC8" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/><ellipse cx="-140" cy="86" rx="70" ry="26" fill="#9AA0AC" stroke="${OL}" stroke-width="4"/>`;
  if (o.fire) { const f = Math.sin(t * 22) * 10; g += `<circle cx="-200" cy="90" r="${f1(70 + f)}" fill="url(#fireG)"/><path d="M-210,86 Q-280,${f1(40 + f)} -330,${f1(80 - f)} Q-290,110 -350,140 Q-260,130 -210,100Z" fill="#FF8A2A" stroke="#C8401E" stroke-width="4"/><path d="M-210,90 Q-250,70 -290,92 Q-250,104 -210,96Z" fill="#FFE07A"/>` + [...Array(6)].map((_, i) => { const ph = (t * 0.9 + i / 6) % 1; return `<circle cx="${f1(-260 - ph * 520)}" cy="${f1(100 + Math.sin(i) * 30 - ph * 60)}" r="${f1(26 + ph * 60)}" fill="#3A3A44" opacity="${f1(0.6 * (1 - ph))}"/>`; }).join(''); }
  return g + '</g>';
}
// небоскрёб ар-деко
function deco(x, y0, w, h, col, win, style, t, lit) {
  let s = `<path d="M${f1(x)},${y0} V${f1(y0 - h)}`;
  if (style === 0) s += ` H${f1(x + w * 0.15)} V${f1(y0 - h - 40)} H${f1(x + w * 0.85)} V${f1(y0 - h)} H${f1(x + w)}`;
  else if (style === 1) s += ` H${f1(x + w * 0.2)} V${f1(y0 - h - 50)} H${f1(x + w * 0.35)} V${f1(y0 - h - 90)} L${f1(x + w / 2)},${f1(y0 - h - 220)} L${f1(x + w * 0.65)},${f1(y0 - h - 90)} V${f1(y0 - h - 50)} H${f1(x + w * 0.8)} V${f1(y0 - h)} H${f1(x + w)}`;
  else if (style === 2) s += ` Q${f1(x + w / 2)},${f1(y0 - h - w * 0.6)} ${f1(x + w)},${f1(y0 - h)}`;
  else s += ` H${f1(x + w)}`;
  s += ` V${y0}Z" fill="${col}" stroke="${OL}" stroke-width="2.5"/>`;
  const cols = Math.max(2, Math.floor(w / 30)), rows = Math.floor(h / 40);
  if (win) for (let i = 0; i < cols; i++) s += `<path d="M${f1(x + (i + 0.5) * w / cols)},${f1(y0 - h + 14)} V${y0}" stroke="${win}" stroke-width="${f1(w / cols * 0.34)}" opacity="${lit ? 0.85 : 0.35}" stroke-dasharray="18,22"/>`;
  return s;
}
const DECO = {};
function decoCity(seed, y0, hmin, hmax, col, win, t, lit, scale = 1) {
  if (!DECO[seed]) { const r = rnd(seed), a = []; let x = -40; while (x < W + 40) { const w = (90 + r() * 120) * scale; a.push([x, w, hmin + r() * (hmax - hmin), Math.floor(r() * 4)]); x += w + r() * 14; } DECO[seed] = a; }
  return DECO[seed].map(([x, w, h, st]) => deco(x, y0, w, h, col, win, st, t, lit)).join('');
}
// здание «Планета»: башня с кольцевой планетой на крыше (своя версия)
function planetTower(x, y0, s, night) {
  const c = night ? '#2A3050' : '#C8C2B4', c2 = night ? '#20263E' : '#A8A294';
  return `<g transform="translate(${x},${y0}) scale(${s})"><path d="M-110,0 V-620 H-80 V-680 H80 V-620 H110 V0Z" fill="${c}" stroke="${OL}" stroke-width="3"/>${[...Array(6)].map((_, i) => `<path d="M${-90 + i * 36},-600 V0" stroke="${c2}" stroke-width="10"/>`).join('')}
    <ellipse cx="0" cy="-760" rx="150" ry="34" fill="none" stroke="#E8C04A" stroke-width="12" transform="rotate(-14 0 -760)"/><circle cx="0" cy="-760" r="80" fill="#5A9AD8" stroke="${OL}" stroke-width="4"/><path d="M-60,-790 Q-20,-770 10,-800 Q40,-780 60,-740 M-70,-740 Q-30,-720 0,-740" stroke="#4A8A4A" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M-148,-726 A150,34 -14 0 0 146,-800" fill="none" stroke="#E8C04A" stroke-width="12" transform="rotate(0)"/><path d="M0,-680 V-840" stroke="${OL}" stroke-width="5"/>
    <rect x="-100" y="-610" width="200" height="56" fill="#1A2440" stroke="${OL}" stroke-width="3"/><text x="0" y="-570" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="40" fill="#FFD84A" letter-spacing="4">ПЛАНЕТА</text></g>`;
}
// корабль Зода: тёмный угловатый, нависает
function zodShip(x, y, s, t) {
  const p = 0.5 + 0.5 * Math.sin(t * 2);
  return `<g transform="translate(${f1(x)},${f1(y + Math.sin(t * 0.8) * 6)}) scale(${s})"><path d="M-700,0 L-420,-120 L-120,-160 L0,-260 L120,-160 L420,-120 L700,0 L420,70 L0,110 L-420,70Z" fill="#20222A" stroke="${OL}" stroke-width="6" stroke-linejoin="round"/><path d="M-420,-120 L0,-40 L420,-120 M-700,0 L0,-40 L700,0 M0,-260 V110" stroke="#3A3E4A" stroke-width="6" fill="none"/>
    ${[-500, -250, 250, 500].map(cx => `<ellipse cx="${cx}" cy="40" rx="40" ry="14" fill="#7CFF8A" opacity="${f1(0.5 + p * 0.5)}"/>`).join('')}<circle cx="0" cy="70" r="40" fill="#7CFF8A" opacity="${f1(0.6 + p * 0.4)}"/><path d="M-30,110 L-160,640 L160,640 L30,110Z" fill="#7CFF8A" opacity="${f1(0.08 + p * 0.06)}"/></g>`;
}
function barnB(x, y, s) {
  return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-200,0 V-220 L-120,-320 H120 L200,-220 V0Z" fill="#B8342E" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/><path d="M-220,-215 L-120,-340 H120 L220,-215" fill="none" stroke="#4A3A34" stroke-width="16" stroke-linejoin="round"/><rect x="-90" y="-170" width="180" height="170" fill="#8A2420" stroke="#F4EEE0" stroke-width="10"/><path d="M-90,-170 L90,0 M90,-170 L-90,0" stroke="#F4EEE0" stroke-width="10"/><rect x="-40" y="-280" width="80" height="60" fill="#3A2420" stroke="#F4EEE0" stroke-width="8"/>${[...Array(8)].map((_, i) => `<path d="M${-190 + i * 54},-210 V0" stroke="#9A2A26" stroke-width="3"/>`).join('')}</g>`;
}
function farmHouse(x, y, s, lit) {
  return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-220,0 V-200 H220 V0Z" fill="#F2EEE4" stroke="${OL}" stroke-width="4"/><path d="M-250,-200 L0,-330 L250,-200Z" fill="#5A5E6A" stroke="${OL}" stroke-width="4" stroke-linejoin="round"/>${[...Array(9)].map((_, i) => `<path d="M-220,${-180 + i * 20} H220" stroke="#D8D2C4" stroke-width="2"/>`).join('')}
    ${[-150, 150].map(cx => `<rect x="${cx - 36}" y="-170" width="72" height="80" fill="${lit ? '#FFD66B' : '#8EB8D0'}" stroke="${OL}" stroke-width="4"/><path d="M${cx},-170 V-90 M${cx - 36},-130 H${cx + 36}" stroke="#F2EEE4" stroke-width="5"/>`).join('')}<rect x="-34" y="-120" width="68" height="120" fill="#6A4A32" stroke="${OL}" stroke-width="4"/><path d="M-240,-70 H240 L230,-90 H-230Z" fill="#8A6A4A" stroke="${OL}" stroke-width="3"/>${[-200, -100, 100, 200].map(cx => `<path d="M${cx},-70 V0" stroke="#F2EEE4" stroke-width="10"/>`).join('')}<rect x="120" y="-300" width="40" height="80" fill="#8A4A3A" stroke="${OL}" stroke-width="3"/></g>`;
}
function windmill(x, y, s, t) {
  const a = t * 40;
  return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-30,0 L-6,-300 H6 L30,0 M-20,-100 H20 M-12,-200 H12" stroke="#5A5E6A" stroke-width="6" fill="none"/><g transform="translate(0,-310) rotate(${f1(a)})">${[...Array(12)].map((_, i) => `<path d="M0,0 L${f1(Math.cos(i * 0.5236) * 90)},${f1(Math.sin(i * 0.5236) * 90)}" stroke="#C8CCD4" stroke-width="10"/>`).join('')}<circle r="14" fill="#5A5E6A"/></g><path d="M10,-310 L70,-330 L70,-290Z" fill="#B8342E" stroke="${OL}" stroke-width="3"/></g>`;
}
function fence(y, col = '#8A6A4A', x0 = 0, x1 = W) { let s = `<path d="M${x0},${y - 50} H${x1} M${x0},${y - 22} H${x1}" stroke="${col}" stroke-width="9"/>`; for (let x = x0 + 20; x < x1; x += 120) s += `<path d="M${x},${y + 4} V${y - 70}" stroke="${col}" stroke-width="14"/>`; return s; }
function wheat(y0, y1, col, col2, t, seed = 3) { const r = rnd(seed); let s = rect(0, y0, W, y1 - y0, col); for (let i = 0; i < 70; i++) { const x = r() * W, y = y0 + 10 + r() * (y1 - y0 - 10), h = 18 + (y - y0) * 0.12, sw = Math.sin(t * 1.5 + x * 0.01) * 4; s += `<path d="M${f1(x)},${f1(y)} q${f1(sw)},${f1(-h / 2)} ${f1(sw * 1.5)},${f1(-h)}" stroke="${col2}" stroke-width="${f1(2 + (y - y0) * 0.012)}" fill="none"/>`; } return s; }
function corn(y0, y1, col, leaf, t, seed = 5) { const r = rnd(seed); let s = ''; for (let row = 0; row < 5; row++) { const yy = y0 + row * (y1 - y0) / 5, sc = 0.6 + row * 0.18; for (let i = 0; i < 26; i++) { const x = (i * 80 + row * 37 + r() * 30) % (W + 80) - 40, sw = Math.sin(t * 1.3 + x * 0.02 + row) * 5 * sc; s += `<path d="M${f1(x)},${f1(yy + 40 * sc)} Q${f1(x + sw)},${f1(yy - 30 * sc)} ${f1(x + sw * 2)},${f1(yy - 90 * sc)}" stroke="${col}" stroke-width="${f1(6 * sc)}" fill="none"/><path d="M${f1(x + sw)},${f1(yy - 20 * sc)} q${f1(-30 * sc)},${f1(-10 * sc)} ${f1(-44 * sc)},${f1(12 * sc)} M${f1(x + sw * 1.4)},${f1(yy - 50 * sc)} q${f1(30 * sc)},${f1(-12 * sc)} ${f1(44 * sc)},${f1(10 * sc)}" stroke="${leaf}" stroke-width="${f1(7 * sc)}" fill="none" stroke-linecap="round"/>`; } } return s; }
function smokeFx(t, n = 8, y0 = 700, col = '#3A3438', op = 0.5, seed = 9) { const r = rnd(seed), id = 'smk' + col.slice(1); let s = `<defs><radialGradient id="${id}" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="${col}" stop-opacity="1"/><stop offset="0.55" stop-color="${col}" stop-opacity="0.75"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient></defs>`; for (let i = 0; i < n; i++) { const x0 = r() * W, ph = (t * (0.08 + r() * 0.06) + r()) % 1, rr = 80 + ph * 260; s += `<circle cx="${f1(x0 + ph * 120)}" cy="${f1(y0 - ph * 600)}" r="${f1(rr)}" fill="url(#${id})" opacity="${f1(Math.min(1, op * 1.4) * Math.sin(ph * Math.PI))}"/>`; } return s; }
function fireFx(x, y, s, t, seed = 1) { const k = Math.sin(t * 17 + seed) * 6, k2 = Math.cos(t * 13 + seed) * 8; return `<g transform="translate(${f1(x)},${f1(y)}) scale(${s})"><circle cy="-40" r="120" fill="url(#fireG)"/><path d="M-50,0 Q-70,-60 ${f1(-30 + k)},-110 Q-20,-70 0,${f1(-150 + k2)} Q20,-80 ${f1(34 - k)},-120 Q70,-60 50,0Z" fill="#FF7A2A" stroke="#C8401E" stroke-width="4"/><path d="M-26,0 Q-34,-40 ${f1(-10 + k)},-70 Q4,-40 ${f1(12 - k)},-80 Q34,-40 26,0Z" fill="#FFD84A"/></g>`; }
function lavaCracks(y, t, seed = 2) { const r = rnd(seed); let s = ''; for (let i = 0; i < 7; i++) { let x = r() * W, yy = y + r() * 120, d = `M${f1(x)},${f1(yy)}`; for (let k = 0; k < 5; k++) { x += (r() - 0.3) * 120; yy += (r() - 0.5) * 40; d += ` L${f1(x)},${f1(yy)}`; } s += `<path d="${d}" stroke="#FF8A2A" stroke-width="${f1(10 + Math.sin(t * 6 + i) * 3)}" fill="none" opacity="0.9"/><path d="${d}" stroke="#FFE07A" stroke-width="3" fill="none"/>`; } return s; }
function aurora(t, op = 0.5) { let s = ''; for (let i = 0; i < 3; i++) { const y = 140 + i * 60, a = Math.sin(t * 0.6 + i) * 40; s += `<path d="M-50,${y} C400,${f1(y - 80 + a)} 800,${f1(y + 60 - a)} 1200,${f1(y - 40 + a)} S1800,${f1(y + 30)} 1980,${f1(y - 20)}" stroke="${['#7CFFB0', '#5AE0D8', '#A87CFF'][i]}" stroke-width="${46 - i * 10}" fill="none" opacity="${f1(op * (0.6 - i * 0.12))}"/>`; } return s; }
function iceFloor(y, col = '#DDEEF8') { return rect(0, y, W, H - y, col) + `<path d="M0,${y} H1920" stroke="${OL}" stroke-width="3"/>` + [...Array(6)].map((_, i) => `<path d="M${i * 340 + 60},${y + 40 + (i % 3) * 30} l120,-8 l80,14" stroke="#B8D4E8" stroke-width="4" fill="none"/>`).join(''); }
function grave(x, y, s, col = '#9A9CA4') { return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-50,0 V-110 Q-50,-150 0,-150 Q50,-150 50,-110 V0Z" fill="${col}" stroke="${OL}" stroke-width="4"/><path d="M-24,-100 H24 M-24,-80 H24" stroke="#6A6C74" stroke-width="5"/></g>`; }
function heatBeams(x1, y1, x2, y2, t, w = 18) { const j = Math.sin(t * 40) * 3; let s = ''; for (const dy of [-1, 1]) s += `<path d="M${f1(x1)},${f1(y1 + dy * 6)} L${f1(x2)},${f1(y2 + dy * 16 + j)}" stroke="#FF3A1A" stroke-width="${f1(w * 1.8)}" opacity="0.35" stroke-linecap="round"/><path d="M${f1(x1)},${f1(y1 + dy * 6)} L${f1(x2)},${f1(y2 + dy * 16 + j)}" stroke="url(#heatG)" stroke-width="${w}" stroke-linecap="round"/><path d="M${f1(x1)},${f1(y1 + dy * 6)} L${f1(x2)},${f1(y2 + dy * 16 + j)}" stroke="#FFF4C0" stroke-width="${f1(w * 0.3)}" stroke-linecap="round"/>`; return s; }
function earth(x, y, r, t) { return `<circle cx="${x}" cy="${y}" r="${r * 1.08}" fill="#5AB4FF" opacity="0.25"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#earthG)" stroke="${OL}" stroke-width="4"/><clipPath id="eclip${Math.round(r)}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><g clip-path="url(#eclip${Math.round(r)})" fill="#5AA85A" stroke="#2E6A3A" stroke-width="3"><path d="M${f1(x - r * 0.6 + (t * 6) % 40)},${f1(y - r * 0.4)} q${f1(r * 0.3)},${f1(-r * 0.2)} ${f1(r * 0.5)},0 q${f1(r * 0.1)},${f1(r * 0.4)} ${f1(-r * 0.15)},${f1(r * 0.6)} q${f1(-r * 0.3)},${f1(-r * 0.1)} ${f1(-r * 0.35)},${f1(-r * 0.6)}Z"/><path d="M${f1(x + r * 0.2)},${f1(y - r * 0.1)} q${f1(r * 0.4)},${f1(-r * 0.2)} ${f1(r * 0.6)},${f1(r * 0.2)} q${f1(-r * 0.1)},${f1(r * 0.5)} ${f1(-r * 0.4)},${f1(r * 0.5)} q${f1(-r * 0.2)},${f1(-r * 0.3)} ${f1(-r * 0.2)},${f1(-r * 0.7)}Z"/></g><g fill="#fff" opacity="0.7">${[0, 1, 2].map(i => `<ellipse cx="${f1(x - r * 0.5 + i * r * 0.5 + (t * 10) % 30)}" cy="${f1(y - r * 0.6 + i * r * 0.5)}" rx="${f1(r * 0.25)}" ry="${f1(r * 0.05)}"/>`).join('')}</g>`; }

// ---------- ЛОКАЦИИ ----------
const BG = {};
function kryptonSky(t, sh, dark) { let s = `<rect width="${W}" height="${H}" fill="url(#${dark ? 'skyKD' : 'skyK'})"/>` + stars(t, 40, 21, 360) + sunR(1420, 400, 300); s += `<circle cx="300" cy="180" r="40" fill="#C8A0B8" opacity="0.7"/><circle cx="290" cy="172" r="36" fill="#E8C0D0" opacity="0.6"/>`; return s; }
BG.krypton = (t, sh) => {
  const quake = sh.flags.includes('shake') || sh.flags.includes('fire');
  let s = kryptonSky(t, sh, quake);
  const r = rnd(77);
  for (let i = 0; i < 16; i++) { const x = i * 130 + r() * 40, h = 260 + r() * 300; s += spire(x, 760, 50 + r() * 40, h, 'url(#crysK)', 0.55); }
  for (let i = 0; i < 9; i++) { const x = 80 + i * 230 + r() * 60, h = 380 + r() * 360; s += spire(x, 860, 90 + r() * 50, h, 'url(#crysK)', 0.95); s += `<path d="M${f1(x - 30)},${f1(860 - h * 0.5)} H${f1(x + 30)}" stroke="#FFE8E0" stroke-width="4" opacity="0.5"/>`; }
  s += `<path d="M0,860 Q960,820 1920,860 V1080 H0Z" fill="#4A2A3A" stroke="${OL}" stroke-width="${SW}"/>` + [...Array(9)].map((_, i) => `<path d="M${960 + (i - 4) * 80},880 L${960 + (i - 4) * 300},1080" stroke="#6A3A4E" stroke-width="4"/>`).join('') + `<path d="M0,940 Q960,910 1920,940" stroke="#6A3A4E" stroke-width="4" fill="none"/>`;
  if (sh.flags.includes('ships')) for (let i = 0; i < 4; i++) { const x = ((t * (120 + i * 40) + i * 600) % 2400) - 240; s += kShip(x, 180 + i * 90, 0.7 + i * 0.15, t); }
  if (quake) { s += lavaCracks(900, t) + smokeFx(t, 10, 860, '#2A1414', 0.55, 4); for (let i = 0; i < 4; i++) s += fireFx(200 + i * 480, 880 + (i % 2) * 40, 0.9 + (i % 2) * 0.5, t, i); for (let i = 0; i < 8; i++) { const ph = (t * 0.7 + i / 8) % 1; s += `<path d="M${f1(150 + i * 230)},${f1(-40 + ph * 900)} l14,30 l-14,20 l-14,-20Z" fill="#E8B4B8" stroke="${OL}" stroke-width="2" opacity="${f1(1 - ph)}"/>`; } }
  return { bg: s, grade: 'gK', fy: 1010 };
};
BG.kcouncil = (t, sh) => {
  let s = rect(0, 0, W, H, '#2A1A2E');
  s += `<circle cx="960" cy="330" r="300" fill="#140A14" stroke="${OL}" stroke-width="6"/><clipPath id="kcw"><circle cx="960" cy="330" r="290"/></clipPath><g clip-path="url(#kcw)"><rect x="600" y="0" width="720" height="700" fill="url(#skyK)"/>${sunR(1060, 380, 180)}</g><circle cx="960" cy="330" r="300" fill="none" stroke="#C8B0C8" stroke-width="14"/>${[...Array(12)].map((_, i) => `<path d="M960,330 L${f1(960 + Math.cos(i * 0.5236) * 300)},${f1(330 + Math.sin(i * 0.5236) * 300)}" stroke="#8A6A8A" stroke-width="5" opacity="0.6"/>`).join('')}`;
  for (const x of [120, 400, 1520, 1800]) s += spire(x, 900, 120, 900, 'url(#crysK)', 0.9);
  s += `<path d="M300,760 Q960,640 1620,760 V820 Q960,700 300,820Z" fill="#6A4A6A" stroke="${OL}" stroke-width="${SW}"/>` + [...Array(9)].map((_, i) => `<rect x="${380 + i * 140}" y="${f1(700 - Math.sin(i / 8 * Math.PI) * 50)}" width="70" height="90" rx="10" fill="#C8B0C8" stroke="${OL}" stroke-width="3"/>`).join('');
  s += rect(0, 880, W, 200, '#3A2440') + `<path d="M0,880 H1920" stroke="${OL}" stroke-width="${SW}"/><ellipse cx="960" cy="980" rx="700" ry="60" fill="none" stroke="#8A6A8A" stroke-width="6"/>`;
  return { bg: s, grade: 'gK', fy: 1010 };
};
BG.klab = (t, sh) => {
  let s = rect(0, 0, W, H, '#1A1E30') + `<path d="M0,0 H1920 V200 Q960,260 0,200Z" fill="#141828"/>`;
  s += `<rect x="1300" y="160" width="520" height="440" rx="30" fill="#140A14" stroke="${OL}" stroke-width="6"/><clipPath id="klw"><rect x="1310" y="170" width="500" height="420" rx="24"/></clipPath><g clip-path="url(#klw)"><rect x="1300" y="160" width="520" height="440" fill="url(#skyK)"/>${sunR(1600, 420, 150)}${spire(1400, 600, 60, 260, 'url(#crysK)')}${spire(1720, 600, 70, 320, 'url(#crysK)')}</g>`;
  // голограмма ядра планеты
  const cr = sh.chars.some(c => c[1] === 'shock') || sh.flags.includes('pod');
  s += `<g transform="translate(330,420)"><ellipse cx="0" cy="250" rx="160" ry="30" fill="#5AB4FF" opacity="0.4"/><path d="M-140,250 L-200,-160 H200 L140,250Z" fill="#8AD8FF" opacity="0.12"/><circle r="170" fill="#C8402A" opacity="0.85" stroke="#FFB45A" stroke-width="6"/><circle r="90" fill="#FFB45A" opacity="${f1(0.7 + 0.3 * Math.sin(t * 6))}"/>${cr ? [...Array(7)].map((_, i) => `<path d="M0,0 L${f1(Math.cos(i * 0.9) * 170)},${f1(Math.sin(i * 0.9) * 170)}" stroke="#FFF0A0" stroke-width="6"/>`).join('') : ''}<ellipse rx="170" ry="40" fill="none" stroke="#8AD8FF" stroke-width="4" opacity="0.7"/></g>`;
  s += [...Array(5)].map((_, i) => `<rect x="${640 + i * 130}" y="${560 + (i % 2) * 20}" width="90" height="250" rx="12" fill="url(#crysG)" stroke="${OL}" stroke-width="3" opacity="0.85"/>`).join('');
  s += rect(0, 860, W, 220, '#262A3E') + `<path d="M0,860 H1920" stroke="${OL}" stroke-width="${SW}"/>` + [...Array(8)].map((_, i) => `<path d="M${i * 280},860 L${i * 280 - 120},1080" stroke="#34384E" stroke-width="4"/>`).join('');
  if (sh.flags.includes('pod')) s += `<ellipse cx="960" cy="930" rx="230" ry="36" fill="#5AB4FF" opacity="0.35"/>` + pod(960, 860, 1.05, { t, glow: 1, crystal: 1, rot: -8 });
  return { bg: s, grade: 'gK', fy: 1010, focus: [960, 820] };
};
BG.crater = (t, sh) => {
  let s = `<rect width="${W}" height="${H}" fill="url(#skyN)"/>` + stars(t, 90, 31) + moon(1600, 160, 56);
  s += `<path d="M0,700 Q600,660 1200,690 T1920,680 V1080 H0Z" fill="#1E2A1E"/>` + `<g transform="translate(1580,690) scale(0.5)">${farmHouse(0, 0, 1, 1)}</g>` + `<g transform="translate(1360,700) scale(0.45)">${windmill(0, 0, 1, t)}</g>`;
  s += corn(720, 900, '#3A5A2E', '#2E4A26', t, 7);
  s += `<ellipse cx="960" cy="900" rx="380" ry="80" fill="#2A2018" stroke="${OL}" stroke-width="${SW}"/><ellipse cx="960" cy="905" rx="300" ry="56" fill="#1A140E"/>` + smokeFx(t, 6, 880, '#4A4A50', 0.35, 3);
  s += rect(0, 960, W, 120, '#1A2418') + corn(980, 1080, '#2E4A26', '#243E20', t, 9);
  if (sh.flags.includes('flash')) { const lt = t - sh.t0, k = clamp(lt / 0.5); s += `<path d="M${f1(400 + k * 560)},${f1(-100 + k * 1000)} L${f1(100 + k * 560)},${f1(-500 + k * 1000)}" stroke="#FF8A2A" stroke-width="60" opacity="0.6" stroke-linecap="round"/><circle cx="${f1(400 + k * 560)}" cy="${f1(-100 + k * 1000)}" r="50" fill="#FFF0A0"/>` + (k >= 1 ? `<circle cx="960" cy="880" r="${f1(200 + (lt - 0.5) * 300)}" fill="url(#fireG)"/>` : ''); }
  else s += `<circle cx="960" cy="880" r="240" fill="url(#fireG)" opacity="0.6"/>` + pod(960, 870, sh.flags.includes('pod') ? 0.75 : 0.55, { t, open: sh.flags.includes('pod'), rot: -12 });
  return { bg: s, grade: 'gN', fy: 1030, focus: [960, 820] };
};
function farmSky(t, sh, mode) {
  if (mode === 'night') return `<rect width="${W}" height="${H}" fill="url(#skyN)"/>` + stars(t, 110, 41) + moon(1550, 170, 50);
  if (mode === 'dusk') return `<rect width="${W}" height="${H}" fill="url(#skyDusk)"/>` + `<circle cx="1500" cy="640" r="110" fill="#FFD08A" opacity="0.9"/><circle cx="1500" cy="640" r="260" fill="url(#lampG)"/>`;
  return `<rect width="${W}" height="${H}" fill="url(#skyD)"/>` + cloudD(300 + t * 8, 160, 1.1) + cloudD(1150 + t * 5, 110, 0.9) + cloudD(1700 + t * 6, 220, 0.7);
}
BG.farm = (t, sh) => {
  const mode = sh.flags.includes('night') ? 'night' : sh.flags.includes('dusk') ? 'dusk' : 'day', nt = mode === 'night';
  let s = farmSky(t, sh, mode);
  s += `<path d="M0,700 Q500,650 1000,680 T1920,670 V1080 H0Z" fill="${nt ? '#2A3A24' : mode === 'dusk' ? '#8A8A4A' : '#9AB85A'}"/>`;
  s += barnB(330, 720, 0.95) + farmHouse(1450, 720, 0.85, nt || mode === 'dusk') + windmill(1000, 700, 0.8, t);
  s += wheat(720, 1080, nt ? '#3A3A22' : mode === 'dusk' ? '#C8A04A' : '#E2C05A', nt ? '#2A2A18' : '#B8963A', t);
  s += `<path d="M760,1080 Q900,880 960,720 Q1020,880 1160,1080Z" fill="${nt ? '#3A3428' : '#C8A87A'}" opacity="0.9"/>` + fence(860, nt ? '#3A2E24' : '#8A6A4A', 0, 700) + fence(860, nt ? '#3A2E24' : '#8A6A4A', 1220, 1920);
  const lifting = sh.chars.some(c => c[2] === 'lift');
  if (!lifting && !sh.flags.includes('night') && !sh.chars.some(c => c[2] === 'run' && c[0] === 'h')) s += truck(1640, 980, 0.75, '#3A6AA8');
  const grade = nt ? 'gN' : mode === 'dusk' ? 'gW' : null;
  const lt = t - sh.t0;
  const fg = tt => {
    let f = '';
    if (sh.flags.includes('ball')) { const k = clamp((lt - 0.55) / 2.2); if (lt < 0.6) f += `<circle cx="${f1(760 + 0)}" cy="990" r="26" fill="#F4F4F4" stroke="${OL}" stroke-width="4"/>`; else f += `<g transform="translate(${f1(760 + k * 1400)},${f1(990 - Math.sin(k * 1.6) * 900)}) scale(${f1(1 - k * 0.9)})"><circle r="26" fill="#F4F4F4" stroke="${OL}" stroke-width="4"/><path d="M-10,-8 l10,-8 l10,8 l-4,12 h-12Z" fill="#2A2A30"/></g><path d="M${f1(760 + k * 1400)},${f1(990 - Math.sin(k * 1.6) * 900)} l-120,40" stroke="#fff" stroke-width="6" opacity="0.6"/>`; }
    if (sh.flags.includes('dust')) { const hx = clamp(960 + 130 * lt, 160, 1760); for (let i = 0; i < 9; i++) { const ph = (tt * 1.4 + i / 9) % 1; f += `<circle cx="${f1(hx - 120 - ph * 700)}" cy="${f1(990 - ph * 260 - (i % 3) * 30)}" r="${f1(40 + ph * 160)}" fill="#C8A87A" opacity="${f1(0.75 * (1 - ph))}"/>`; } }
    return f;
  };
  return { bg: s, grade, fy: 1010, fgFx: fg };
};
BG.kitchen = (t, sh) => {
  let s = rect(0, 0, W, H, '#F2DFA8') + [...Array(24)].map((_, i) => `<path d="M${i * 80},0 V860" stroke="#E8D094" stroke-width="3"/>`).join('');
  s += `<rect x="700" y="160" width="520" height="360" fill="#9FD0F0" stroke="${OL}" stroke-width="6"/><path d="M700,420 Q960,380 1220,420 V520 H700Z" fill="#E2C05A"/>${cloudD(900, 260, 0.6)}<path d="M960,160 V520 M700,340 H1220" stroke="#F4EEE0" stroke-width="12"/><path d="M680,150 H900 L880,300 Q790,330 700,300Z M1240,150 H1020 L1040,300 Q1130,330 1220,300Z" fill="#C8343A" opacity="0.92"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${690 + i * 36},150 V300 M${1030 + i * 36},150 V300" stroke="#F4EEE0" stroke-width="6" opacity="0.6"/>`).join('')}`;
  s += box(60, 160, 480, 220, '#B8865A') + box(1380, 160, 480, 220, '#B8865A') + box(60, 560, 480, 300, '#A8764A') + box(1380, 560, 480, 300, '#A8764A') + rect(40, 540, 520, 24, '#E8E4DA') + rect(1360, 540, 520, 24, '#E8E4DA');
  s += `<path d="M1500,540 q0,-60 50,-60 h20 q50,0 50,60Z" fill="#8A8E9A" stroke="${OL}" stroke-width="3"/><path d="M1560,480 q30,-50 10,-90" stroke="#fff" stroke-width="5" fill="none" opacity="0.5"/>`;
  s += rect(0, 860, W, 220, '#8A5A36') + `<path d="M0,860 H1920" stroke="${OL}" stroke-width="${SW}"/>` + [...Array(10)].map((_, i) => `<path d="M0,${880 + i * 22} H1920" stroke="#7A4E2E" stroke-width="3"/>`).join('');
  s += `<path d="M600,820 H1320 L1360,900 H560Z" fill="#C8343A" stroke="${OL}" stroke-width="4"/>${[...Array(9)].map((_, i) => `<path d="M${620 + i * 80},820 L${600 + i * 90},900" stroke="#F4EEE0" stroke-width="10" opacity="0.7"/>`).join('')}<path d="M590,900 H1330 V940 H590Z" fill="#C8343A" stroke="${OL}" stroke-width="4"/>`;
  return { bg: s, grade: 'gW', fy: 1040 };
};
BG.porch = (t, sh) => {
  const dusk = sh.flags.includes('dusk') || sh.flags.includes('sunrise');
  let s = farmSky(t, sh, dusk ? 'dusk' : 'day') + wheat(620, 760, dusk ? '#C8A04A' : '#E2C05A', '#9A7A2A', t, 4);
  s += `<rect x="0" y="0" width="220" height="880" fill="#F2EEE4" stroke="${OL}" stroke-width="4"/>${[...Array(40)].map((_, i) => `<path d="M0,${i * 22} H220" stroke="#D8D2C4" stroke-width="2"/>`).join('')}<rect x="40" y="200" width="130" height="200" fill="#FFD66B" stroke="${OL}" stroke-width="5"/><path d="M105,200 V400 M40,300 H170" stroke="#F2EEE4" stroke-width="8"/>`;
  s += `<path d="M220,0 H1920 V40 H220Z" fill="#8A6A4A" stroke="${OL}" stroke-width="3"/>` + [520, 1100, 1680].map(x => `<rect x="${x}" y="40" width="34" height="820" fill="#F2EEE4" stroke="${OL}" stroke-width="3"/>`).join('');
  s += `<path d="M220,760 H1920 M220,790 H1920" stroke="#F2EEE4" stroke-width="14"/>` + [...Array(30)].map((_, i) => `<path d="M${240 + i * 56},790 V860" stroke="#F2EEE4" stroke-width="10"/>`).join('');
  s += rect(0, 860, W, 220, 'url(#woodG)') + `<path d="M0,860 H1920" stroke="${OL}" stroke-width="${SW}"/>` + [...Array(7)].map((_, i) => `<path d="M0,${880 + i * 30} H1920" stroke="#4A2E1E" stroke-width="3"/>`).join('');
  s += `<g transform="translate(1500,0)"><path d="M-150,40 V560 M150,40 V560" stroke="#5A3A22" stroke-width="5"/><rect x="-170" y="560" width="340" height="40" fill="#8A5A36" stroke="${OL}" stroke-width="4"/><rect x="-170" y="460" width="340" height="100" fill="#9A6A42" stroke="${OL}" stroke-width="4"/></g>`;
  return { bg: s, grade: dusk ? 'gW' : null, fy: 1040 };
};
BG.school = (t, sh) => {
  let s = rect(0, 0, W, H, '#E8E0CC') + rect(0, 0, W, 120, '#D8CEB8');
  for (let i = 0; i < 4; i++) s += `<rect x="${60 + i * 120}" y="0" width="100" height="70" fill="#F8F4E8" opacity="0.8"/>`;
  s += `<rect x="1180" y="160" width="400" height="420" fill="#2E4A3A" stroke="#8A6A4A" stroke-width="14"/>` + T(1380, 270, '2 + 2 = 4', { size: 56, fam: 'Oswald', fill: '#F4F4EC', wt: 700 }) + T(1380, 370, 'КАНЗАС', { size: 56, fam: 'Oswald', fill: '#F4F4EC', wt: 700 }) + `<path d="M1220,460 q60,-40 120,0 t120,0" stroke="#F4F4EC" stroke-width="5" fill="none"/>`;
  for (let i = 0; i < 9; i++) s += `<rect x="${40 + i * 118}" y="300" width="110" height="560" fill="${i % 2 ? '#4A7AB8' : '#4472AE'}" stroke="${OL}" stroke-width="3"/><path d="M${60 + i * 118},330 h70 M${60 + i * 118},350 h70 M${60 + i * 118},370 h70" stroke="#2E4E7A" stroke-width="5"/><rect x="${125 + i * 118}" y="560" width="12" height="40" rx="4" fill="#C8CCD4"/>`;
  s += `<rect x="1650" y="300" width="220" height="560" fill="#8A6A4A" stroke="${OL}" stroke-width="4"/><rect x="1690" y="350" width="140" height="160" fill="#BFE0F0" stroke="${OL}" stroke-width="3"/><circle cx="1690" cy="600" r="12" fill="#E0B640"/>`;
  s += rect(0, 860, W, 220, '#C8BCA4') + `<path d="M0,860 H1920" stroke="${OL}" stroke-width="${SW}"/>` + [...Array(12)].map((_, i) => `<path d="M${i * 180},860 L${i * 180 - 60},1080" stroke="#B4A88E" stroke-width="3"/>`).join('');
  s += `<g transform="translate(1150,1000)"><path d="M-60,0 L-70,-150 H70 L60,0Z" fill="#6A7A8A" stroke="${OL}" stroke-width="4"/><path d="M-76,-150 H76" stroke="#4A5A6A" stroke-width="12"/>${sh.flags.includes('fire') ? fireFx(0, -150, 1.3, t, 3) : ''}</g>`;
  return { bg: s, grade: null, fy: 1010 };
};
BG.bridge = (t, sh) => {
  let s = farmSky(t, sh, 'day');
  s += `<path d="M0,560 Q500,520 900,540 T1920,520 V700 H0Z" fill="#7AA85A"/>` + rect(0, 600, W, 260, 'url(#seaG)') + [...Array(10)].map((_, i) => `<path d="M${(i * 230 + t * 40) % 2100 - 100},${640 + (i % 4) * 50} q30,-10 60,0 t60,0" stroke="#BFE0F0" stroke-width="4" fill="none" opacity="0.6"/>`).join('');
  s += `<g><path d="M-40,470 H1100 L1160,430 V470" stroke="#5A5E6A" stroke-width="20" fill="none"/>${[...Array(9)].map((_, i) => `<path d="M${i * 130},470 L${i * 130 + 65},380 L${i * 130 + 130},470" stroke="#5A5E6A" stroke-width="10" fill="none"/>`).join('')}<path d="M-40,380 H1080" stroke="#5A5E6A" stroke-width="12"/><path d="M200,470 V640 M700,470 V640" stroke="#4A4E5A" stroke-width="26"/><path d="M1080,380 L1160,350 M1080,470 L1190,520" stroke="#5A5E6A" stroke-width="10"/></g>`;
  s += `<path d="M0,820 Q600,780 1300,800 T1920,790 V1080 H0Z" fill="#A89A7A" stroke="${OL}" stroke-width="${SW}"/>` + bus(1620, 880, 0.62, -6, { wet: 1 }) + [...Array(5)].map((_, i) => `<path d="M${1450 + i * 60},${890 + (i % 2) * 10} q4,20 0,30" stroke="#5AB4FF" stroke-width="4" fill="none"/>`).join('');
  return { bg: s, grade: null, fy: 1020 };
};
BG.barn = (t, sh) => {
  let s = rect(0, 0, W, H, '#5A3A22') + [...Array(26)].map((_, i) => `<rect x="${i * 76}" y="0" width="70" height="880" fill="${i % 3 ? '#6A4428' : '#62402A'}"/>`).join('');
  s += [...Array(5)].map((_, i) => `<path d="M${200 + i * 360},0 L${120 + i * 360},880 L${300 + i * 360},880 L${260 + i * 360},0Z" fill="url(#beamG)" opacity="0.35"/>`).join('');
  s += `<path d="M0,180 H1920" stroke="#3A2414" stroke-width="30"/><path d="M300,180 L200,880 M1620,180 L1720,880" stroke="#3A2414" stroke-width="22"/>`;
  s += [[160, 800], [300, 820], [220, 720], [1640, 800], [1780, 820]].map(([x, y]) => `<rect x="${x - 80}" y="${y - 70}" width="160" height="90" rx="12" fill="#E2C05A" stroke="${OL}" stroke-width="4"/><path d="M${x - 70},${y - 40} h140 M${x - 70},${y - 10} h140" stroke="#B8963A" stroke-width="4"/>`).join('');
  s += rect(0, 860, W, 220, '#6A5030') + `<path d="M0,860 H1920" stroke="${OL}" stroke-width="${SW}"/>` + [...Array(30)].map((_, i) => `<path d="M${(i * 97) % W},${900 + (i % 6) * 28} l30,-8" stroke="#D8B84A" stroke-width="4"/>`).join('');
  if (sh.flags.includes('pod')) {
    const glow = sh.flags.includes('glow');
    s += `<path d="M640,900 Q620,740 800,720 L1120,720 Q1300,740 1280,900Z" fill="#6A7A5A" stroke="${OL}" stroke-width="4" opacity="${glow ? 0 : 0.0}"/>`;
    s += `<path d="M1180,920 Q1260,800 1380,840 Q1440,900 1400,940Z" fill="#6A7A5A" stroke="${OL}" stroke-width="4"/>`;
    if (glow) { const p = 0.6 + 0.4 * Math.sin(t * 4); s += `<circle cx="960" cy="830" r="${f1(400 + p * 60)}" fill="url(#blueG)"/>` + [...Array(10)].map((_, i) => `<path d="M960,840 L${f1(960 + Math.cos(i * 0.628 + t * 0.4) * 900)},${f1(840 + Math.sin(i * 0.628 + t * 0.4) * 900)}" stroke="#BFF0FF" stroke-width="10" opacity="0.18"/>`).join(''); }
    s += pod(960, 840, 0.95, { t, glow: glow ? 1 : 0, crystal: 1, rot: -4 });
    if (glow) { const lt = t - sh.t0; if (lt > 1.6) { const k = ease.outBack(clamp((lt - 1.6) / 0.4)); s += `<g transform="translate(960,560) scale(${f1(k * 100) / 100})">${T(0, 0, 'КАЛ-ЭЛ', { size: 110, fam: 'Oswald', wt: 700, fill: '#E8FBFF', stroke: '#2A6A9A', sw: 10, ls: 12 })}</g>`; } }
  }
  return { bg: s, grade: 'gW', fy: 1010, focus: [960, 760] };
};
BG.grave = (t, sh) => {
  const rain = sh.flags.includes('rain'), dusk = sh.flags.includes('dusk');
  if (rain) { // мемориал в Метрополисе
    let s = `<rect width="${W}" height="${H}" fill="url(#skyR)"/>` + cloudsN(t, 3, 40, 0.8, '#5A606C') + decoCity(11, 760, 200, 520, '#6A707C', null, t, 0);
    s += rect(0, 760, W, 320, '#5A6058') + `<path d="M0,760 H1920" stroke="${OL}" stroke-width="${SW}"/>` + [...Array(8)].map((_, i) => grave(140 + i * 240, 840 + (i % 2) * 30, 0.6, '#8A8C94')).join('');
    if (sh.flags.includes('statue')) { const S = 1.55; s += `<g transform="translate(960,860)"><rect x="-260" y="-40" width="520" height="80" fill="#8A8C94" stroke="${OL}" stroke-width="4"/><rect x="-200" y="-110" width="400" height="80" fill="#9A9CA4" stroke="${OL}" stroke-width="4"/>${T(0, -55, 'МӘҢГІ ЕСТЕ', { size: 36, fam: 'Oswald', wt: 700, fill: '#4A4C54', ls: 6 })}<g filter="url(#gStone)" transform="translate(0,-110) scale(${S})">${B.person('h', 'neutral', 'cross', 'super', { t: 0, seed: 1, k: S })}</g></g>` + [...Array(14)].map((_, i) => `<circle cx="${f1(760 + (i % 7) * 66)}" cy="${f1(830 + Math.floor(i / 7) * 30)}" r="12" fill="${['#E8302A', '#F2F2F2', '#F2C43A'][i % 3]}" stroke="${OL}" stroke-width="2"/>`).join(''); }
    else s += [...Array(6)].map((_, i) => `<g transform="translate(${260 + i * 280},${640 + (i % 2) * 20})"><path d="M-110,40 Q0,-60 110,40Z" fill="#1E1E26" stroke="${OL}" stroke-width="3"/><path d="M0,40 V120" stroke="#1E1E26" stroke-width="6"/></g>`).join('');
    return { bg: s, grade: 'gD', fy: 1030, focus: [960, 520] };
  }
  let s = farmSky(t, sh, dusk ? 'dusk' : 'day') + wheat(700, 1080, dusk ? '#B8904A' : '#D8B85A', '#9A7A2A', t, 8);
  s += `<path d="M0,900 Q700,560 1500,820 T1920,900 V1080 H0Z" fill="${dusk ? '#6A7A3A' : '#8AAA4A'}" stroke="${OL}" stroke-width="${SW}"/>` + tree(1180, 690, 1.3, dusk ? '#4A6A3A' : '#4E8A4A', dusk ? '#3A5A2E' : '#3A6E3A') + grave(960, 760, 0.9) + `<path d="M920,770 q20,-30 40,0 q20,-30 40,0" stroke="#E8302A" stroke-width="6" fill="none"/>`;
  return { bg: s, grade: dusk ? 'gW' : null, fy: 1020 };
};
BG.arctic = (t, sh) => {
  let s = `<rect width="${W}" height="${H}" fill="url(#skyA)"/>` + aurora(t, 0.35) + `<circle cx="1600" cy="300" r="70" fill="#FFF6D8"/><circle cx="1600" cy="300" r="200" fill="url(#lampG)" opacity="0.6"/>`;
  s += `<path d="M0,640 L180,420 L320,560 L520,330 L700,560 L900,400 L1100,600 L1300,380 L1500,560 L1700,420 L1920,600 V760 H0Z" fill="#C8DCEC" stroke="${OL}" stroke-width="${SW}" stroke-linejoin="round"/><path d="M520,330 L470,450 L560,430Z M1300,380 L1250,490 L1340,470Z M180,420 L140,500 L220,490Z" fill="#fff"/>`;
  s += iceFloor(760, '#E8F2FA');
  if (sh.flags.includes('grow')) { const lt = t - sh.t0, k = ease.outCubic(clamp((lt - 0.8) / 3.5)); if (k > 0) { s += `<circle cx="1200" cy="760" r="${f1(600 * k)}" fill="url(#blueG)" opacity="0.7"/>`; const r = rnd(12); for (let i = 0; i < 11; i++) { const x = 1200 + (i - 5) * 70 + (r() - 0.5) * 40, h = (300 + r() * 500) * k * (1 - Math.abs(i - 5) * 0.08), a = (i - 5) * 6; s += `<g transform="translate(${f1(x)},780) rotate(${a})">${spire(0, 0, 60 + r() * 40, h, 'url(#crysG)')}</g>`; } } }
  return { bg: s, grade: 'gC', fy: 1000 };
};
BG.fortress = (t, sh) => {
  const dark = sh.flags.includes('dark');
  let s = rect(0, 0, W, H, '#8AB8D8') + `<path d="M960,0 L600,1080 H1320Z" fill="#FFFFFF" opacity="0.25"/>`;
  const r = rnd(33);
  for (let i = 0; i < 12; i++) { const x = i * 175 + r() * 40, h = 700 + r() * 500, w = 100 + r() * 80; s += `<g transform="translate(${f1(x)},900) rotate(${f1((x - 960) * 0.012)})">${spire(0, 0, w, h, 'url(#crysG)', 0.9)}</g>`; }
  s += iceFloor(880, '#D8ECF8') + `<ellipse cx="960" cy="960" rx="420" ry="50" fill="#fff" opacity="0.4"/>`;
  s += [...Array(6)].map((_, i) => `<g transform="translate(${400 + i * 230},880)">${spire(0, 0, 40, 120 + (i % 3) * 40, 'url(#crysG)')}</g>`).join('');
  if (sh.flags.includes('chamber')) { const p = 0.6 + 0.4 * Math.sin(t * 2); s += `<path d="M960,0 L760,900 H1160Z" fill="url(#beamG)" opacity="${f1(0.5 + p * 0.3)}"/><g transform="translate(960,860)"><path d="M-330,0 L-300,-70 H300 L330,0Z" fill="url(#crysG)" stroke="${OL}" stroke-width="4"/><g transform="translate(230,-112) rotate(-90)">${B.person('h', 'sleepy', '', 'super', { t: 0, seed: 1, k: 1 })}</g><path d="M-300,-70 Q0,-210 300,-70" fill="#CFEFFF" opacity="0.35" stroke="#fff" stroke-width="4"/></g><circle cx="960" cy="800" r="${f1(330 + p * 40)}" fill="url(#sunYG)" opacity="${f1(0.45 + p * 0.25)}"/>`; }
  if (dark) s += rect(0, 0, W, H, '#0A1830', 'opacity="0.6"');
  return { bg: s, grade: dark ? 'gN' : 'gC', fy: 1010, focus: [960, 760] };
};
function metroSky(t, sh, night) { return night ? `<rect width="${W}" height="${H}" fill="url(#skyN)"/>` + stars(t, 60, 51, 400) + moon(1650, 150, 50) : `<rect width="${W}" height="${H}" fill="url(#skyD)"/>` + cloudD(300 + t * 8, 150, 1.0) + cloudD(1300 + t * 5, 110, 0.8); }
BG.metro = (t, sh) => {
  const night = sh.flags.includes('night');
  let s = metroSky(t, sh, night);
  s += decoCity(61, 820, 300, 640, night ? '#1E2440' : '#9AA8C0', night ? '#FFD66B' : '#D8E4F0', t, night, 1);
  s += planetTower(330, 860, 0.95, night);
  s += decoCity(67, 880, 200, 460, night ? '#141A30' : '#7A88A4', night ? '#FFE08A' : '#C8D8EC', t, night, 1.4);
  if (sh.flags.includes('ship')) s += `<rect width="${W}" height="${H}" fill="#0A1020" opacity="0.35"/>` + zodShip(1060, 200, 1.05, t);
  s += rect(0, 880, W, 200, night ? '#22262E' : '#7A7E86') + `<path d="M0,880 H1920" stroke="${OL}" stroke-width="${SW}"/><path d="M0,900 H1920" stroke="${night ? '#3A3E4A' : '#9A9EA6'}" stroke-width="10"/>` + [...Array(8)].map((_, i) => `<rect x="${i * 260 + 40}" y="990" width="140" height="10" fill="#E8E4C8" opacity="0.7"/>`).join('');
  if (night) s += [300, 960, 1620].map(x => `<circle cx="${x}" cy="520" r="200" fill="url(#lampG)"/>`).join('');
  const fg = tt => {
    if (!sh.flags.includes('booth')) return '';
    const lt = tt - sh.t0, k = ease.outBack(clamp((lt - 0.4) / 0.3));
    return `<g transform="translate(1320,440) scale(${f1(k * 100) / 100})"><ellipse cx="0" cy="0" rx="190" ry="150" fill="#fff" stroke="${OL}" stroke-width="5"/><circle cx="-170" cy="160" r="20" fill="#fff" stroke="${OL}" stroke-width="4"/><circle cx="-210" cy="210" r="12" fill="#fff" stroke="${OL}" stroke-width="3"/><rect x="-50" y="-110" width="100" height="200" fill="#C8202F" stroke="${OL}" stroke-width="5"/><rect x="-34" y="-80" width="68" height="120" fill="#BFE0F0" stroke="${OL}" stroke-width="3"/><path d="M-120,-110 L120,100 M120,-110 L-120,100" stroke="#E8302A" stroke-width="22" stroke-linecap="round"/></g>`;
  };
  return { bg: s, grade: night ? 'gN' : null, fy: 1010, fgFx: fg };
};
BG.planet = (t, sh) => {
  let s = metroSky(t, sh, false) + decoCity(71, 900, 300, 600, '#9AA8C0', '#D8E4F0', t, 0, 1);
  s += `<g transform="translate(960,900) scale(1.5)"><path d="M-300,0 V-500 H300 V0Z" fill="#C8C2B4" stroke="${OL}" stroke-width="3"/>${[...Array(9)].map((_, i) => `<path d="M${-260 + i * 65},-480 V-40" stroke="#A8A294" stroke-width="16"/>`).join('')}<rect x="-220" y="-470" width="440" height="80" fill="#1A2440" stroke="${OL}" stroke-width="3"/><text x="0" y="-412" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="60" fill="#FFD84A" letter-spacing="8">ПЛАНЕТА</text><rect x="-110" y="-150" width="220" height="150" fill="#3A4A6A" stroke="${OL}" stroke-width="4"/><path d="M0,-150 V0" stroke="${OL}" stroke-width="4"/></g>`;
  s += `<g transform="translate(960,150) scale(0.9)"><ellipse rx="230" ry="50" fill="none" stroke="#E8C04A" stroke-width="16" transform="rotate(-12)"/><circle r="110" fill="#5A9AD8" stroke="${OL}" stroke-width="5"/><path d="M-80,-30 Q-30,0 10,-40 Q50,-20 80,30 M-90,40 Q-40,60 0,40" stroke="#4A8A4A" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M-226,30 A230,50 -12 0 0 226,-80" fill="none" stroke="#E8C04A" stroke-width="16"/></g>`;
  s += rect(0, 900, W, 180, '#8A8E96') + `<path d="M0,900 H1920" stroke="${OL}" stroke-width="${SW}"/>`;
  return { bg: s, grade: null, fy: 1030 };
};
BG.newsroom = (t, sh) => {
  const night = sh.flags.includes('night');
  let s = rect(0, 0, W, H, night ? '#1E2232' : '#E4E6EA');
  s += `<rect x="100" y="80" width="1720" height="460" fill="${night ? '#0E1428' : '#9FC8EC'}" stroke="${OL}" stroke-width="5"/><clipPath id="nrw"><rect x="100" y="80" width="1720" height="460"/></clipPath><g clip-path="url(#nrw)">${decoCity(81, 560, 160, 420, night ? '#1A2040' : '#B8C4D8', night ? '#FFD66B' : '#E8EEF6', t, night, 1)}</g>${[...Array(8)].map((_, i) => `<path d="M${100 + i * 245},80 V540" stroke="${night ? '#2A2E40' : '#C8CCD4'}" stroke-width="14"/>`).join('')}`;
  s += `<g transform="translate(1600,140)"><circle r="44" fill="#fff" stroke="${OL}" stroke-width="5"/><path d="M0,0 V-30 M0,0 L20,10" stroke="${OL}" stroke-width="5" stroke-linecap="round"/></g>`;
  s += rect(0, 540, W, 340, night ? '#262A3A' : '#D4D6DC') + rect(0, 540, W, 16, night ? '#1A1E2A' : '#B8BCC4');
  const door = sh.flags.includes('door');
  s += door ? `<rect x="1660" y="580" width="170" height="300" fill="#2A2E3A" stroke="${OL}" stroke-width="4"/><path d="M1660,600 l-10,4 M1660,840 l-10,4" stroke="#8A8E96" stroke-width="6"/>` : `<rect x="1660" y="580" width="170" height="300" fill="#8A6A4A" stroke="${OL}" stroke-width="4"/><rect x="1690" y="610" width="110" height="120" fill="#BFE0F0" stroke="${OL}" stroke-width="3"/><circle cx="1680" cy="740" r="9" fill="#E0B640"/>`;
  s += rect(0, 880, W, 200, night ? '#2E3242' : '#B8B0A0') + `<path d="M0,880 H1920" stroke="${OL}" stroke-width="${SW}"/>`;
  for (const x of [80, 1480]) s += `<path d="M${x},780 H${x + 360} V800 H${x}Z" fill="#8A6A4A" stroke="${OL}" stroke-width="3"/><path d="M${x + 20},800 V900 M${x + 340},800 V900" stroke="#5A4A3A" stroke-width="10"/><rect x="${x + 60}" y="680" width="140" height="100" rx="8" fill="#3A3E4A" stroke="${OL}" stroke-width="3"/><rect x="${x + 72}" y="690" width="116" height="74" fill="${night ? '#5AB4FF' : '#BFE0F0'}"/><path d="M${x + 230},776 h90 v-8 h-90Z" fill="#F4F4EC" stroke="${OL}" stroke-width="2"/><path d="M${x + 240},760 h60 l-6,18 h-48Z" fill="#E8E4DA" stroke="${OL}" stroke-width="2"/>` + (night ? `<circle cx="${x + 130}" cy="700" r="120" fill="url(#lampG)"/>` : '');
  return { bg: s, grade: night ? 'gN' : null, fy: 1010 };
};
BG.lex = (t, sh) => {
  const glow = sh.flags.includes('glow');
  let s = rect(0, 0, W, H, '#1A1A24') + `<rect x="80" y="60" width="1760" height="640" fill="#6A9AD0"/><clipPath id="lxw"><rect x="80" y="60" width="1760" height="640"/></clipPath><g clip-path="url(#lxw)"><rect x="80" y="60" width="1760" height="640" fill="url(#skyD)"/>${decoCity(91, 720, 100, 380, '#8A98B4', '#D8E4F0', t, 0, 0.8)}</g>`;
  s += [...Array(5)].map((_, i) => `<path d="M${80 + i * 440},60 V700" stroke="#14141C" stroke-width="18"/>`).join('') + `<path d="M80,700 H1840" stroke="#14141C" stroke-width="20"/>`;
  s += `<path d="M0,760 H1920 V1080 H0Z" fill="#22222E"/>` + `<path d="M0,760 H1920" stroke="${OL}" stroke-width="${SW}"/>` + [...Array(6)].map((_, i) => `<path d="M${i * 380},760 L${i * 380 - 200},1080" stroke="#2E2E3C" stroke-width="4"/>`).join('');
  s += `<g transform="translate(1480,860)"><path d="M-260,0 H260 L240,-80 H-240Z" fill="#14141A" stroke="${OL}" stroke-width="4"/><rect x="-220" y="0" width="440" height="140" fill="#1E1E26" stroke="${OL}" stroke-width="4"/><rect x="-120" y="-150" width="160" height="80" rx="6" fill="#2A2A34" stroke="${OL}" stroke-width="3"/></g>`;
  s += `<g transform="translate(420,860)"><path d="M-60,0 L-40,-160 H40 L60,0Z" fill="#2A2A34" stroke="${OL}" stroke-width="4"/>${glow ? `<circle cy="-200" r="260" fill="url(#greenG)"/><path d="M-36,-160 L-20,-240 L0,-280 L22,-230 L36,-160Z" fill="#6AF05A" stroke="${OL}" stroke-width="4"/><path d="M-20,-240 L0,-180 L22,-230" stroke="#C8FFB0" stroke-width="4" fill="none"/>` : `<rect x="-50" y="-240" width="100" height="80" fill="#5A5A64" stroke="${OL}" stroke-width="4"/>`}</g>`;
  if (glow) s += rect(0, 0, W, H, '#2AA82A', 'opacity="0.12"');
  return { bg: s, grade: glow ? 'gG' : null, fy: 1010, slots: n => n === 3 ? [760, 1120, 1480] : n === 2 ? [820, 1300] : [1100] };
};
BG.roofm = (t, sh) => {
  let s = metroSky(t, sh, true) + decoCity(101, 760, 200, 560, '#1E2440', '#FFD66B', t, 1, 1) + decoCity(107, 820, 120, 360, '#141A30', '#FFE08A', t, 1, 1.3);
  s += rect(0, 820, W, 260, '#3A3440') + `<path d="M0,820 H1920" stroke="${OL}" stroke-width="${SW}"/>` + `<path d="M0,760 H1920" stroke="#5A5460" stroke-width="10"/>` + [...Array(24)].map((_, i) => `<path d="M${i * 84},760 V820" stroke="#5A5460" stroke-width="8"/>`).join('');
  s += `<path d="M0,120 Q480,220 960,140 T1920,160" stroke="#3A3A44" stroke-width="3" fill="none"/>` + [...Array(16)].map((_, i) => { const x = i * 124 + 40, y = 120 + Math.sin(i * 0.8) * 30 + 30; return `<circle cx="${x}" cy="${f1(y)}" r="10" fill="#FFE08A"/><circle cx="${x}" cy="${f1(y)}" r="30" fill="url(#lampG)"/>`; }).join('');
  s += [[140, 820], [1780, 820]].map(([x, y]) => `<path d="M${x - 50},${y} L${x - 40},${y - 80} H${x + 40} L${x + 50},${y}Z" fill="#8A4A3A" stroke="${OL}" stroke-width="3"/><circle cx="${x}" cy="${y - 130}" r="70" fill="#2E5A3A" stroke="${OL}" stroke-width="3"/>`).join('');
  return { bg: s, grade: 'gN', fy: 1020 };
};
BG.ruins = (t, sh) => {
  let s = `<rect width="${W}" height="${H}" fill="url(#skyRu)"/>` + smokeFx(t, 10, 700, '#3A3034', 0.55, 5);
  const r = rnd(111);
  for (let i = 0; i < 10; i++) { const x = i * 200 - 20 + r() * 40, w = 140 + r() * 80, h = 260 + r() * 420; let d = `M${f1(x)},860 V${f1(860 - h)}`; for (let k = 0; k < 4; k++) d += ` L${f1(x + w * (k + 1) / 4)},${f1(860 - h + (r() - 0.3) * 120)}`; d += ` V860Z`; s += `<path d="${d}" fill="${i % 2 ? '#5A5458' : '#4A4448'}" stroke="${OL}" stroke-width="2.5"/>`; for (let k = 0; k < 4; k++) s += `<rect x="${f1(x + 20 + (k % 2) * (w / 2))}" y="${f1(860 - h + 80 + Math.floor(k / 2) * 90)}" width="${f1(w / 3)}" height="40" fill="#2A2428"/>`; }
  s += [...Array(5)].map((_, i) => fireFx(150 + i * 420, 850 - (i % 2) * 60, 0.8, t, i)).join('');
  s += rect(0, 860, W, 220, '#5A5450') + `<path d="M0,860 H1920" stroke="${OL}" stroke-width="${SW}"/>` + [...Array(14)].map((_, i) => `<path d="M${(i * 157) % W},${900 + (i % 5) * 30} l${40 + (i % 3) * 20},-${20 + (i % 4) * 10} l${30 + (i % 2) * 20},${26}" fill="#6A6460" stroke="${OL}" stroke-width="2"/>`).join('');
  s += `<g transform="translate(1600,900) rotate(160) scale(0.7)">${truck(0, 0, 1, '#5A6A3E')}</g>` + `<path d="M260,900 L420,780 L560,900Z" fill="#6A6460" stroke="${OL}" stroke-width="3"/>`;
  if (sh.flags.includes('smoke')) s += smokeFx(t, 14, 980, '#2A2428', 0.6, 8);
  return { bg: s, grade: 'gD', fy: 1010 };
};
BG.wedding = (t, sh) => {
  let s = farmSky(t, sh, 'day') + wheat(660, 860, '#E2C05A', '#B8963A', t, 6) + `<g transform="translate(1700,680) scale(0.55)">${barnB(0, 0, 1)}</g>`;
  s += rect(0, 860, W, 220, '#8AB85A') + `<path d="M0,860 H1920" stroke="${OL}" stroke-width="${SW}"/>`;
  s += `<path d="M560,900 V380 Q960,120 1360,380 V900" stroke="#F4EEE4" stroke-width="30" fill="none"/>` + [...Array(18)].map((_, i) => { const a = Math.PI * (1 - i / 17), x = 960 + Math.cos(a) * 400, y = 400 - Math.sin(a) * 250; return `<circle cx="${f1(x)}" cy="${f1(y)}" r="26" fill="${['#F2A0B8', '#FFFFFF', '#F2C43A'][i % 3]}" stroke="${OL}" stroke-width="3"/>`; }).join('');
  s += [...Array(8)].map((_, i) => `<g transform="translate(${100 + (i % 4) * 110 + (i > 3 ? 1380 : 0)},${960 + Math.floor((i % 4) / 2) * 0})"><rect x="-36" y="-70" width="72" height="12" fill="#F4F4F0" stroke="${OL}" stroke-width="2"/><path d="M-30,-58 V0 M30,-58 V0" stroke="#F4F4F0" stroke-width="6"/></g>`).join('');
  const fg = tt => [...Array(20)].map((_, i) => { const ph = (tt * 0.25 + i / 20) % 1; return `<ellipse cx="${f1((i * 113) % W + Math.sin(tt * 2 + i) * 40)}" cy="${f1(ph * 1100 - 20)}" rx="8" ry="5" fill="${['#F2A0B8', '#FFFFFF'][i % 2]}" opacity="0.9" transform="rotate(${f1(tt * 90 + i * 30)} ${f1((i * 113) % W)} ${f1(ph * 1100)})"/>`; }).join('');
  return { bg: s, grade: null, fy: 1030, fgFx: fg };
};
BG.space = (t, sh) => {
  let s = rect(0, 0, W, H, '#03040C') + stars(t, 200, 61, 1080) + earth(960, 1900, 1100, t);
  s += `<circle cx="1700" cy="160" r="40" fill="#FFF6D8"/><circle cx="1700" cy="160" r="160" fill="url(#sunYG)" opacity="0.6"/>`;
  return { bg: s, grade: null, fy: 1010 };
};

window.SMW = { BG, DEFS, rainFx, snowFx, nightSky: (t, sh) => metroSky(t, sh, true), stars, moon, cloudsN, cloudD, box, rect, lamp, tree, sunR, sunY, spire, crystalCluster, kShip, pod, truck, bus, airliner, deco, decoCity, planetTower, zodShip, barnB, farmHouse, windmill, wheat, corn, smokeFx, fireFx, lavaCracks, aurora, earth, heatBeams, grave, farmSky, kryptonSky, metroSky };
})();
