// Локации «Халка»: Огайо, Нью-Мексико (база, бункер, шөл, каньон), АҚШ жолдары, Нью-Йорк, бөтен планета, сана.
// BG[name](t, sh) → {bg, grade, fy, focus?, slots?, fgFx?}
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
 <linearGradient id="skyDes" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3E86D2"/><stop offset="0.65" stop-color="#A8CCE8"/><stop offset="1" stop-color="#F2DDB4"/></linearGradient>
 <linearGradient id="skyDawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#28345E"/><stop offset="0.5" stop-color="#B87A8A"/><stop offset="1" stop-color="#FFD2A0"/></linearGradient>
 <linearGradient id="skyAl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2E0A22"/><stop offset="0.55" stop-color="#A83A2E"/><stop offset="1" stop-color="#F2A05A"/></linearGradient>
 <linearGradient id="skyMind" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05060E"/><stop offset="0.6" stop-color="#0E1A24"/><stop offset="1" stop-color="#122A22"/></linearGradient>
 <linearGradient id="skyRu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4A3A36"/><stop offset="0.6" stop-color="#A86A4A"/><stop offset="1" stop-color="#D8A06A"/></linearGradient>
 <linearGradient id="rockG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D2743E"/><stop offset="1" stop-color="#8A3A22"/></linearGradient>
 <linearGradient id="steelG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6A727E"/><stop offset="1" stop-color="#3A4048"/></linearGradient>
 <linearGradient id="concG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8A8C88"/><stop offset="1" stop-color="#5E605C"/></linearGradient>
 <linearGradient id="crysG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F4FBFF"/><stop offset="0.5" stop-color="#BFE6F6"/><stop offset="1" stop-color="#7EB8DA"/></linearGradient>
 <linearGradient id="seaG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2E7AB8"/><stop offset="1" stop-color="#0E3A6A"/></linearGradient>
 <linearGradient id="deepG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0E4A7A"/><stop offset="1" stop-color="#020A1A"/></linearGradient>
 <linearGradient id="woodG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8A5A36"/><stop offset="1" stop-color="#5A3A22"/></linearGradient>
 <linearGradient id="beamG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF3C0" stop-opacity="0.7"/><stop offset="1" stop-color="#FFF3C0" stop-opacity="0"/></linearGradient>
 <linearGradient id="beamW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E8F2FF" stop-opacity="0.55"/><stop offset="1" stop-color="#E8F2FF" stop-opacity="0"/></linearGradient>
 <linearGradient id="heatG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFF4C0"/><stop offset="0.3" stop-color="#FF5A2A"/><stop offset="1" stop-color="#C8101A" stop-opacity="0.6"/></linearGradient>
 <radialGradient id="moonG" cx="0.5" cy="0.5" r="0.5"><stop offset="0.35" stop-color="#F6EEC8" stop-opacity="0.5"/><stop offset="1" stop-color="#F6EEC8" stop-opacity="0"/></radialGradient>
 <radialGradient id="lampG" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#FFD98A" stop-opacity="0.55"/><stop offset="1" stop-color="#FFD98A" stop-opacity="0"/></radialGradient>
 <radialGradient id="fireG" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#FFB45A" stop-opacity="0.6"/><stop offset="1" stop-color="#FF8A3A" stop-opacity="0"/></radialGradient>
 <radialGradient id="sunRG" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#FF7A4A"/><stop offset="0.6" stop-color="#E8402A"/><stop offset="1" stop-color="#B8201E"/></radialGradient>
 <radialGradient id="sunRglow" cx="0.5" cy="0.5" r="0.5"><stop offset="0.3" stop-color="#FF6A3A" stop-opacity="0.45"/><stop offset="1" stop-color="#FF6A3A" stop-opacity="0"/></radialGradient>
 <radialGradient id="sunYG" cx="0.5" cy="0.5" r="0.5"><stop offset="0.25" stop-color="#FFF6C8" stop-opacity="0.95"/><stop offset="0.5" stop-color="#FFD84A" stop-opacity="0.5"/><stop offset="1" stop-color="#FFB43A" stop-opacity="0"/></radialGradient>
 <radialGradient id="blueG" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#8AD8FF" stop-opacity="0.6"/><stop offset="1" stop-color="#5AB4FF" stop-opacity="0"/></radialGradient>
 <radialGradient id="greenG" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#9CFF6A" stop-opacity="0.65"/><stop offset="1" stop-color="#4ADA3A" stop-opacity="0"/></radialGradient>
 <radialGradient id="gammaG" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#F4FFE0" stop-opacity="1"/><stop offset="0.3" stop-color="#B8FF6A" stop-opacity="0.85"/><stop offset="0.7" stop-color="#3ADA2A" stop-opacity="0.35"/><stop offset="1" stop-color="#1A8A1A" stop-opacity="0"/></radialGradient>
 <radialGradient id="redG" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#FF4A3A" stop-opacity="0.6"/><stop offset="1" stop-color="#FF2A1A" stop-opacity="0"/></radialGradient>
 <radialGradient id="purpG" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#8A5AE8" stop-opacity="0.45"/><stop offset="1" stop-color="#5A2AC8" stop-opacity="0"/></radialGradient>
 <radialGradient id="earthG" cx="0.4" cy="0.35" r="0.7"><stop offset="0" stop-color="#6AB8F2"/><stop offset="0.7" stop-color="#2A6AB8"/><stop offset="1" stop-color="#14386A"/></radialGradient>
 <radialGradient id="vig" cx="0.5" cy="0.5" r="0.75"><stop offset="0.55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.55"/></radialGradient>
 <radialGradient id="vigG" cx="0.5" cy="0.5" r="0.75"><stop offset="0.4" stop-color="#0A3A08" stop-opacity="0"/><stop offset="1" stop-color="#0A3A08" stop-opacity="0.7"/></radialGradient>
 <radialGradient id="vigR" cx="0.5" cy="0.5" r="0.75"><stop offset="0.4" stop-color="#4A0806" stop-opacity="0"/><stop offset="1" stop-color="#4A0806" stop-opacity="0.65"/></radialGradient>
 <filter id="gN" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.6 0 0 0 0.02  0 0.64 0 0 0.03  0 0 0.84 0 0.07  0 0 0 1 0"/></filter>
 <filter id="gW" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.98 0 0 0 0.05  0 0.84 0 0 0.02  0 0 0.7 0 0  0 0 0 1 0"/></filter>
 <filter id="gDawn" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.96 0 0 0 0.04  0 0.86 0 0 0.02  0 0 0.86 0 0.03  0 0 0 1 0"/></filter>
 <filter id="gC" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.86 0 0 0 0  0 0.92 0 0 0.02  0 0 1 0 0.06  0 0 0 1 0"/></filter>
 <filter id="gG" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.7 0 0 0 0  0 0.95 0 0 0.06  0 0 0.65 0 0  0 0 0 1 0"/></filter>
 <filter id="gD" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.85 0 0 0 0.02  0 0.8 0 0 0.01  0 0 0.76 0 0  0 0 0 1 0"/></filter>
 <filter id="gL" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.78 0 0 0 0  0 0.86 0 0 0.02  0 0 0.92 0 0.03  0 0 0 1 0"/></filter>
 <filter id="gA" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="1 0 0 0 0.05  0 0.84 0 0 0  0 0 0.78 0 0  0 0 0 1 0"/></filter>
 <filter id="gS" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.393 0.769 0.189 0 0  0.349 0.686 0.168 0 0  0.272 0.534 0.131 0 0  0 0 0 1 0"/></filter>
 <filter id="gMem" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.3 0.55 0.12 0 0.02  0.32 0.6 0.14 0 0.06  0.28 0.5 0.14 0 0.02  0 0 0 1 0"/></filter>
 <filter id="gStone" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.25 0.5 0.1 0 0.08  0.25 0.5 0.1 0 0.08  0.25 0.5 0.12 0 0.1  0 0 0 1 0"/></filter>
 <filter id="gHolo" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.15 0.25 0.1 0 0.25  0.2 0.35 0.15 0 0.45  0.25 0.4 0.2 0 0.7  0 0 0 0.78 0"/></filter>
 <filter id="blurBG" x="0" y="0" width="1" height="1"><feGaussianBlur stdDeviation="7"/></filter>
 <filter id="blur4"><feGaussianBlur stdDeviation="4"/></filter>
 <filter id="blur12" x="-0.5" y="-0.5" width="2" height="2"><feGaussianBlur stdDeviation="12"/></filter>
</defs>`;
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

// ================= ХАЛК: объекты =================
if (!ease.inCubic) ease.inCubic = k => Math.pow(clamp(k), 3);
if (!ease.inQuad) ease.inQuad = k => Math.pow(clamp(k), 2);
const tod = sh => { const F = sh.flags || []; return F.includes('night') ? 'night' : F.includes('dusk') ? 'dusk' : F.includes('dawn') ? 'dawn' : 'day'; };
const GRADE = { night: 'gN', dusk: 'gW', dawn: 'gDawn', day: null };
const PAL = {
  day: { far: '#C8A08A', mid: '#B8683A', near: '#9A4E2A', g1: '#E6B87C', g2: '#D49E62', scrub: '#7A8A4A' },
  dusk: { far: '#7A4A6A', mid: '#8A3E2E', near: '#6A2E22', g1: '#C88A5A', g2: '#A86A44', scrub: '#5A5A3A' },
  dawn: { far: '#9A7A9A', mid: '#A85A4A', near: '#7E3E32', g1: '#D8A47A', g2: '#B8845C', scrub: '#6A6A4A' },
  night: { far: '#2A2A48', mid: '#33304A', near: '#262338', g1: '#4A4258', g2: '#3A3448', scrub: '#2A3030' },
};
function desertSky(t, sh, td) {
  if (td === 'night') return `<rect width="${W}" height="${H}" fill="url(#skyN)"/>` + stars(t, 90, 61, 560) + moon(1560, 160, 46);
  if (td === 'dusk') return `<rect width="${W}" height="${H}" fill="url(#skyDusk)"/>` + `<circle cx="1380" cy="640" r="110" fill="#FFD08A"/><circle cx="1380" cy="640" r="320" fill="url(#lampG)"/>` + cloudsN(t, 7, 160, 0.35, '#6A3A5A');
  if (td === 'dawn') return `<rect width="${W}" height="${H}" fill="url(#skyDawn)"/>` + sunY(520, 690, 70) + cloudsN(t, 9, 200, 0.3, '#8A5A7A');
  return `<rect width="${W}" height="${H}" fill="url(#skyDes)"/>` + sunY(1580, 150, 64) + cloudD(300 + t * 6, 170, 0.9) + cloudD(980 + t * 4, 110, 0.7);
}
function mesa(x, y, w, h, col, seed = 1, strata = '#00000022') {
  const r = rnd(seed); const x1 = x + w * (0.08 + r() * 0.06), x2 = x + w * (0.86 + r() * 0.06);
  let d = `M${f1(x)},${y} L${f1(x + w * 0.03)},${f1(y - h * 0.45)} L${f1(x1)},${f1(y - h)}`;
  for (let i = 1; i < 5; i++) d += ` L${f1(x1 + (x2 - x1) * i / 5)},${f1(y - h + (r() - 0.5) * 8)}`;
  d += ` L${f1(x2)},${f1(y - h)} L${f1(x + w * 0.96)},${f1(y - h * 0.5)} L${f1(x + w)},${y}Z`;
  let s = `<path d="${d}" fill="${col}" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/>`;
  for (let i = 1; i < 4; i++) { const yy = y - h + h * i / 4; s += `<path d="M${f1(x + w * 0.05 + i * 3)},${f1(yy)} H${f1(x + w * 0.95 - i * 3)}" stroke="${strata}" stroke-width="${f1(6 + i * 2)}"/>`; }
  return s;
}
function cactus(x, y, s, col = '#4E7A3A') {
  return `<g transform="translate(${f1(x)},${f1(y)}) scale(${s})" fill="${col}" stroke="${OL}" stroke-width="4"><rect x="-16" y="-190" width="32" height="190" rx="16"/><path d="M-16,-90 H-46 Q-58,-90 -58,-104 V-140 Q-58,-152 -48,-152 Q-38,-152 -38,-140 V-110 H-16Z"/><path d="M16,-120 H44 Q56,-120 56,-134 V-164 Q56,-176 46,-176 Q36,-176 36,-164 V-140 H16Z"/><path d="M-4,-170 V-20 M6,-160 V-30" stroke="#00000022" stroke-width="4"/></g>`;
}
function scrub(x, y, s, col) { return `<g transform="translate(${f1(x)},${f1(y)}) scale(${s})"><path d="M-40,0 Q-46,-34 -20,-30 Q-18,-56 6,-44 Q24,-64 34,-36 Q56,-36 44,0Z" fill="${col}" stroke="${OL}" stroke-width="3"/></g>`; }
function desertLand(t, td, y0 = 760, seed = 3, o = {}) {
  const P = PAL[td];
  let s = mesa(-80, y0, 520, 220, P.far, seed, '#ffffff14') + mesa(1180, y0, 640, 260, P.far, seed + 1, '#ffffff14') + mesa(560, y0, 360, 140, P.far, seed + 2, '#ffffff14');
  if (td !== 'night') s += rect(0, y0 - 260, W, 260, td === 'day' ? '#F2DDB4' : '#F2B46A', 'opacity="0.18"');
  if (!o.noMid) s += mesa(1320, y0 + 40, 560, 330, P.mid, seed + 3) + mesa(-120, y0 + 40, 380, 260, P.mid, seed + 4);
  s += `<path d="M0,${y0} Q480,${y0 - 14} 960,${y0 + 6} T1920,${y0 - 4} V1080 H0Z" fill="${P.g1}" stroke="${OL}" stroke-width="3"/>`;
  s += `<path d="M0,${y0 + 160} Q700,${y0 + 120} 1300,${y0 + 170} T1920,${y0 + 150} V1080 H0Z" fill="${P.g2}"/>`;
  const r = rnd(seed + 9);
  for (let i = 0; i < 26; i++) { const x = r() * W, y = y0 + 30 + r() * 300; s += `<path d="M${f1(x)},${f1(y)} h${f1(20 + r() * 30)}" stroke="#00000020" stroke-width="4" stroke-linecap="round"/>`; }
  if (!o.noProps) { s += cactus(230, y0 + 120, 0.8, td === 'night' ? '#2A3A2E' : '#4E7A3A') + cactus(1730, y0 + 90, 0.65, td === 'night' ? '#2A3A2E' : '#4E7A3A') + scrub(620, y0 + 100, 0.9, P.scrub) + scrub(1420, y0 + 140, 1.1, P.scrub) + scrub(980, y0 + 60, 0.6, P.scrub); }
  return s;
}
// армейская техника без опознавательных знаков
function tank(x, y, s, o = {}) {
  const dir = o.dir || 1, ta = o.turret || 0, t = o.t || 0, col = o.col || '#5E6A3E', dk = '#3E4828';
  let g = `<g transform="translate(${f1(x)},${f1(y)}) scale(${f1(dir * s * 1000) / 1000},${f1(s * 1000) / 1000}) rotate(${f1(o.rot || 0)})">`;
  g += `<path d="M-250,-20 Q-270,-60 -230,-80 H230 Q270,-60 250,-20 Q240,10 210,10 H-210 Q-240,10 -250,-20Z" fill="#2E3222" stroke="${OL}" stroke-width="5"/>`;
  for (let i = 0; i < 7; i++) { const cx = -195 + i * 65; g += `<circle cx="${cx}" cy="-30" r="26" fill="#4A4E3E" stroke="${OL}" stroke-width="3"/><circle cx="${cx}" cy="-30" r="9" fill="#2A2C22"/><path d="M${cx},-30 l${f1(Math.cos(t * 9 + i) * 20)},${f1(Math.sin(t * 9 + i) * 20)}" stroke="#2A2C22" stroke-width="4"/>`; }
  g += `<path d="M-260,-80 L-230,-130 H220 L270,-100 L260,-80Z" fill="${col}" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/><path d="M-230,-116 H220" stroke="${dk}" stroke-width="6"/>`;
  g += `<g transform="translate(-10,-130) rotate(${f1(-ta)})"><path d="M0,-14 H${f1(-360)} V14 H0Z" fill="${dk}" stroke="${OL}" stroke-width="4"/><rect x="-372" y="-18" width="36" height="36" rx="5" fill="${dk}" stroke="${OL}" stroke-width="4"/></g>`;
  g += `<path d="M-120,-130 Q-110,-210 0,-214 Q110,-210 130,-130Z" fill="${col}" stroke="${OL}" stroke-width="5"/><rect x="20" y="-236" width="50" height="24" rx="5" fill="${dk}" stroke="${OL}" stroke-width="3"/><path d="M-60,-180 H60" stroke="${dk}" stroke-width="5"/>`;
  if (o.fire) g += `<g transform="translate(-380,-130)"><circle r="${f1(70 * o.fire)}" fill="#FFF4C0" opacity="${f1(o.fire)}"/><circle r="${f1(130 * o.fire)}" fill="url(#fireG)"/></g>`;
  return g + '</g>';
}
function heli(x, y, s, t, o = {}) {
  const dir = o.dir || 1, col = o.col || '#4A5446', rot = o.rot || 0;
  let g = `<g transform="translate(${f1(x)},${f1(y)}) rotate(${f1(rot)}) scale(${f1(dir * s * 1000) / 1000},${f1(s * 1000) / 1000})">`;
  g += `<path d="M-120,-10 L-420,-24 L-430,-70 L-400,-70 L-370,-34 L-130,-40Z" fill="${col}" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/>`;
  const tr = t * 40; g += `<g transform="translate(-414,-48)"><ellipse rx="${f1(10 + Math.abs(Math.sin(tr)) * 44)}" ry="46" fill="#C8CCD4" opacity="0.35"/><path d="M0,-46 V46" stroke="#2A2A2A" stroke-width="5" transform="rotate(${f1(tr * 57 % 360)})"/></g>`;
  g += `<path d="M-160,-40 Q-170,-120 -40,-128 H90 Q190,-120 210,-40 Q210,10 150,20 H-120 Q-170,10 -160,-40Z" fill="${col}" stroke="${OL}" stroke-width="6"/>`;
  g += `<path d="M90,-118 Q180,-108 196,-46 H96Z" fill="#9FC8E0" stroke="${OL}" stroke-width="4"/><path d="M110,-100 Q150,-96 166,-64" stroke="#fff" stroke-width="6" opacity="0.6" fill="none"/><rect x="-60" y="-108" width="90" height="60" rx="8" fill="#9FC8E0" stroke="${OL}" stroke-width="4"/>`;
  g += `<path d="M-100,20 V56 M100,20 V56 M-160,56 H170 Q190,56 190,44" stroke="#2A2E2A" stroke-width="9" fill="none" stroke-linecap="round"/>`;
  g += `<rect x="-24" y="-150" width="48" height="24" fill="#3A403A" stroke="${OL}" stroke-width="4"/>`;
  const bl = 330 * (0.75 + 0.25 * Math.abs(Math.cos(t * 26)));
  g += `<ellipse cx="0" cy="-152" rx="330" ry="14" fill="#C8CCD4" opacity="0.3"/><path d="M${f1(-bl)},-152 H${f1(bl)}" stroke="#1E1E22" stroke-width="7" stroke-linecap="round"/>`;
  if (o.smoke) g += `<circle cx="-200" cy="-80" r="60" fill="#3A3438" opacity="0.6"/><circle cx="-280" cy="-120" r="80" fill="#3A3438" opacity="0.45"/>` + `<g transform="translate(-150,-60) scale(0.6)">${fireFx(0, 0, 1, t, 7)}</g>`;
  if (o.light) g += `<path d="M150,10 L420,${f1(700)} L-120,700Z" fill="url(#beamW)" opacity="0.5"/>`;
  return g + '</g>';
}
function jeep(x, y, s, t, o = {}) {
  const dir = o.dir || 1;
  let g = `<g transform="translate(${f1(x)},${f1(y)}) scale(${f1(dir * s * 1000) / 1000},${f1(s * 1000) / 1000})">`;
  if (o.driver) g += `<g transform="translate(-20,-60) scale(0.42)">${B.person(o.driver, o.expr || 'shock', '', '', { t, seed: 5, k: 0.42, dir: 1, gaze: 0.6 })}</g>`;
  g += `<path d="M-200,-30 V-110 H-40 L10,-150 H40 L60,-110 H200 Q214,-110 214,-90 V-30Z" fill="${o.col || '#C8A04A'}" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/><path d="M14,-146 L48,-112" stroke="#9FC8E0" stroke-width="10"/><rect x="190" y="-96" width="20" height="16" fill="#FFE9A8" stroke="${OL}" stroke-width="3"/><path d="M-200,-70 H214" stroke="#00000033" stroke-width="6"/>`;
  for (const cx of [-120, 130]) g += `<circle cx="${cx}" cy="-20" r="40" fill="#1E1E24" stroke="${OL}" stroke-width="4"/><circle cx="${cx}" cy="-20" r="15" fill="#B8BCC4"/><path d="M${cx},-20 l${f1(Math.cos(t * 20) * 14)},${f1(Math.sin(t * 20) * 14)}" stroke="#555" stroke-width="4"/>`;
  return g + '</g>';
}
function dustTrail(x, y, t, n = 8, dir = 1, col = '#E8CBA0', op = 0.7) { let s = ''; for (let i = 0; i < n; i++) { const ph = (t * 1.4 + i / n) % 1; s += `<circle cx="${f1(x - dir * ph * 420)}" cy="${f1(y - ph * 80 - Math.sin(i) * 20)}" r="${f1(30 + ph * 90)}" fill="${col}" opacity="${f1(op * (1 - ph))}"/>`; } return s; }
function taxi(x, y, s, o = {}) {
  const col = o.col || '#F2C01E', dir = o.dir || 1;
  let g = `<g transform="translate(${f1(x)},${f1(y)}) scale(${f1(dir * s * 1000) / 1000},${f1(s * 1000) / 1000}) rotate(${f1(o.rot || 0)})"><path d="M-220,-30 V-90 Q-210,-104 -150,-110 L-90,-170 H90 L150,-110 Q214,-104 224,-84 V-30Z" fill="${col}" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/><path d="M-80,-158 H-6 V-112 H-130Z M6,-158 H80 L130,-112 H6Z" fill="#9FC8E0" stroke="${OL}" stroke-width="4"/>`;
  if (o.taxi !== 0 && col === '#F2C01E') g += `<rect x="-36" y="-196" width="72" height="26" rx="5" fill="#fff" stroke="${OL}" stroke-width="3"/><path d="M-220,-64 H224" stroke="#1E1E22" stroke-width="10" stroke-dasharray="14,14"/>`;
  if (o.burn) g += `<path d="M-220,-30 V-90 L-90,-170 H90 L224,-84 V-30Z" fill="#1E1A1A" opacity="0.55"/>`;
  for (const cx of [-130, 140]) g += `<circle cx="${cx}" cy="-24" r="38" fill="#1E1E24" stroke="${OL}" stroke-width="4"/><circle cx="${cx}" cy="-24" r="14" fill="#B8BCC4"/>`;
  return g + '</g>';
}
function waterTower(x, y, s) { return `<g transform="translate(${f1(x)},${f1(y)}) scale(${s})" stroke="${OL}" stroke-width="4"><path d="M-50,0 L-40,-80 M50,0 L40,-80 M-46,-40 L44,-70 M46,-40 L-44,-70" stroke="#3A2E2A" stroke-width="7"/><path d="M-60,-80 V-200 Q0,-214 60,-200 V-80Z" fill="#7A5A3E"/><path d="M-66,-200 L0,-250 L66,-200Z" fill="#5A4030"/>${[-40, -20, 0, 20, 40].map(xx => `<path d="M${xx},-84 V-196" stroke="#5A4030" stroke-width="3"/>`).join('')}<path d="M-60,-110 H60 M-60,-170 H60" stroke="#2A2220" stroke-width="5"/></g>`; }
function nyBlock(x, y0, w, h, col, win, lit, t, seed, o = {}) {
  const r = rnd(seed);
  let s = `<rect x="${f1(x)}" y="${f1(y0 - h)}" width="${f1(w)}" height="${f1(h)}" fill="${col}" stroke="${OL}" stroke-width="4"/><rect x="${f1(x - 8)}" y="${f1(y0 - h - 16)}" width="${f1(w + 16)}" height="20" fill="#00000040" stroke="${OL}" stroke-width="3"/>`;
  const cols = Math.max(2, Math.floor(w / 80)), rows = Math.max(2, Math.floor((h - 120) / 110));
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const wx = x + 22 + i * (w - 44) / cols, wy = y0 - h + 40 + j * 110, ww = (w - 44) / cols - 24, on = lit && r() > 0.45, fire = o.fire && r() > 0.86;
    s += `<rect x="${f1(wx)}" y="${f1(wy)}" width="${f1(ww)}" height="66" fill="${fire ? '#FF8A2A' : on ? win : '#2A3448'}" stroke="${OL}" stroke-width="3"/><path d="M${f1(wx - 6)},${f1(wy + 66)} h${f1(ww + 12)}" stroke="#00000055" stroke-width="7"/>`;
    if (fire) s += fireFx(wx + ww / 2, wy + 40, 0.42, t, i + j);
  }
  if (o.escape) { const ex = x + w * 0.5 - 70; for (let j = 0; j < rows - 1; j++) { const yy = y0 - h + 124 + j * 110; s += `<path d="M${f1(ex)},${f1(yy)} h140 M${f1(ex)},${f1(yy - 30)} h140 M${f1(ex)},${f1(yy)} V${f1(yy - 30)} M${f1(ex + 140)},${f1(yy)} V${f1(yy - 30)} M${f1(ex + 20)},${f1(yy)} L${f1(ex + 120)},${f1(yy + 110)}" stroke="#1E1E24" stroke-width="5" fill="none"/>`; } }
  return s;
}
function streetLamp(x, y, h, on) { return `<path d="M${x},${y} V${y - h} q0,-30 40,-30 h30" stroke="#2A2E36" stroke-width="12" fill="none"/><path d="M${x + 56},${y - h - 30} h40 l-10,18 h-20Z" fill="#3A3E46" stroke="${OL}" stroke-width="3"/>` + (on ? `<circle cx="${x + 76}" cy="${y - h - 8}" r="120" fill="url(#lampG)"/><circle cx="${x + 76}" cy="${y - h - 10}" r="9" fill="#FFF0B0"/>` : ''); }
function wire(y, x0 = 0, x1 = W) { let s = `<path d="M${x0},${y} H${x1}" stroke="#3A3A3E" stroke-width="4"/>`; for (let x = x0; x < x1; x += 46) s += `<path d="M${x},${y - 8} l10,16 M${x + 10},${y - 8} l-10,16" stroke="#3A3A3E" stroke-width="3"/>`; return s; }
function searchBeams(t, x, y, n = 2, len = 1100) { let s = ''; for (let i = 0; i < n; i++) { const a = -90 + Math.sin(t * 0.5 + i * 2.1) * 34; s += `<g transform="translate(${x + i * 900},${y}) rotate(${f1(a + 90)})"><path d="M-14,0 L-180,-${len} H180 L14,0Z" fill="url(#beamW)" opacity="0.45" transform="scale(1,1)"/></g>`; } return s; }
function gammaCore(x, y, s, t, on = 1) {
  const p = 0.6 + 0.4 * Math.sin(t * 4.2);
  let g = `<g transform="translate(${f1(x)},${f1(y)}) scale(${s})">`;
  if (on) g += `<circle r="${f1(360 + p * 40)}" fill="url(#greenG)" opacity="${f1(0.55 * on)}"/>`;
  g += `<path d="M-160,240 L-110,60 H110 L160,240Z" fill="url(#steelG)" stroke="${OL}" stroke-width="5"/><circle r="150" fill="none" stroke="#5A626E" stroke-width="44"/><circle r="150" fill="none" stroke="${OL}" stroke-width="4"/><circle r="172" fill="none" stroke="${OL}" stroke-width="3"/><circle r="128" fill="none" stroke="${OL}" stroke-width="3"/>`;
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + t * 0.3; g += `<rect x="-10" y="-10" width="20" height="20" fill="#8A929E" stroke="${OL}" stroke-width="2" transform="translate(${f1(Math.cos(a) * 150)},${f1(Math.sin(a) * 150)}) rotate(${f1(a * 57)})"/>`; }
  g += `<circle r="${f1(60 + p * 8 * on)}" fill="${on ? '#C8FF8A' : '#3A4A3A'}" stroke="${OL}" stroke-width="4"/>` + (on ? `<circle r="36" fill="#F4FFE0"/>` : '');
  if (on) for (let i = 0; i < 5; i++) { const a = t * 3 + i * 1.3; g += `<path d="M${f1(Math.cos(a) * 60)},${f1(Math.sin(a) * 60)} L${f1(Math.cos(a + 0.3) * 100)},${f1(Math.sin(a + 0.3) * 96)} L${f1(Math.cos(a + 0.1) * 130)},${f1(Math.sin(a + 0.1) * 128)}" stroke="#E8FFC8" stroke-width="4" fill="none" opacity="${f1(0.5 + 0.5 * Math.sin(t * 20 + i))}"/>`; }
  return g + '</g>';
}
function screenG(x, y, w, h, t, col = '#7CFF8A', kind = 0, seed = 1) {
  let s = `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="6" fill="#0A1A14" stroke="${OL}" stroke-width="4"/>`;
  if (kind === 0) { let d = ''; for (let i = 0; i <= 30; i++) { const xx = x + 10 + i * (w - 20) / 30, yy = y + h / 2 + Math.sin(i * 0.7 + t * 4 + seed) * h * 0.28 * Math.sin(i * 0.2 + seed); d += (i ? 'L' : 'M') + f1(xx) + ',' + f1(yy); } s += `<path d="${d}" stroke="${col}" stroke-width="3" fill="none"/>`; }
  else if (kind === 1) { for (let i = 0; i < 5; i++) { const hh = (0.3 + 0.6 * Math.abs(Math.sin(t * 2 + i + seed))) * (h - 20); s += `<rect x="${f1(x + 12 + i * (w - 24) / 5)}" y="${f1(y + h - 10 - hh)}" width="${f1((w - 24) / 5 - 8)}" height="${f1(hh)}" fill="${col}" opacity="0.8"/>`; } }
  else { for (let i = 0; i < 4; i++) s += `<path d="M${f1(x + 12)},${f1(y + 16 + i * (h - 24) / 4)} h${f1((w - 24) * (0.4 + 0.5 * Math.abs(Math.sin(seed * 3 + i))))}" stroke="${col}" stroke-width="5" opacity="0.8"/>`; }
  return s;
}
function hangar(x, y, w, h, col) { return `<path d="M${x},${y} V${y - h * 0.4} Q${x + w / 2},${y - h * 1.35} ${x + w},${y - h * 0.4} V${y}Z" fill="${col}" stroke="${OL}" stroke-width="4"/>${[0.2, 0.4, 0.6, 0.8].map(k => `<path d="M${f1(x + w * k)},${y} V${f1(y - h * (0.4 + 0.55 * Math.sin(k * Math.PI)))}" stroke="#00000022" stroke-width="5"/>`).join('')}<rect x="${f1(x + w * 0.3)}" y="${f1(y - h * 0.55)}" width="${f1(w * 0.4)}" height="${f1(h * 0.55)}" fill="#2A2E2A" stroke="${OL}" stroke-width="3"/>`; }
function radar(x, y, s, t) { const a = Math.sin(t * 0.8) * 0.9; return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-30,0 L0,-120 L30,0" stroke="#5A5E66" stroke-width="12" fill="none"/><g transform="translate(0,-130) scale(${f1(Math.cos(a))},1)"><path d="M-110,-60 Q0,40 110,-60 Q0,0 -110,-60Z" fill="#C8CCD4" stroke="${OL}" stroke-width="4"/><path d="M0,-20 V-80" stroke="#5A5E66" stroke-width="6"/></g></g>`; }
function watchTower(x, y, s, td) { return `<g transform="translate(${x},${y}) scale(${s})" stroke="${OL}" stroke-width="4"><path d="M-50,0 L-30,-260 M50,0 L30,-260 M-44,-60 L40,-140 M44,-60 L-40,-140 M-36,-160 L34,-240 M36,-160 L-34,-240" stroke="#4A4038" stroke-width="9"/><rect x="-60" y="-330" width="120" height="70" fill="#6A5A48"/><rect x="-44" y="-318" width="88" height="34" fill="${td === 'night' ? '#FFE08A' : '#2A2E36'}"/><path d="M-76,-330 L0,-380 L76,-330Z" fill="#4A4038"/></g>`; }
function bookStack(x, y, s) { return `<g transform="translate(${x},${y}) scale(${s})" stroke="${OL}" stroke-width="3"><rect x="-60" y="-24" width="120" height="24" fill="#B8402A"/><rect x="-54" y="-48" width="110" height="24" fill="#3A6AA8"/><rect x="-62" y="-72" width="116" height="24" fill="#D8A83A"/><rect x="-50" y="-96" width="100" height="24" fill="#4A8A4A"/></g>`; }
function frame(x, y, w, h, inner) { return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#F6F0E0" stroke="#5A3A22" stroke-width="10"/><g>${inner}</g>`; }

// ================= ЛОКАЦИИ =================
const BG = {};
BG.home = (t, sh) => {
  const td = tod(sh), night = td === 'night' || (sh.flags || []).includes('dark'), CC = (sh.chars || []).map(c => c[0]).join('');
  let s = rect(0, 0, W, H, '#B8A07A');
  for (let i = 0; i < 26; i++) s += `<rect x="${i * 76}" y="0" width="30" height="860" fill="#A88E68" opacity="0.6"/>`;
  s += rect(0, 0, W, 60, '#8A7050') + rect(0, 820, W, 40, '#7A5A3A');
  s += `<rect x="1180" y="190" width="420" height="380" fill="${night ? '#0E1430' : '#9FC8EC'}" stroke="#5A3A22" stroke-width="16"/>`;
  if (night) s += `<g clip-path="inset(0)">${stars(t, 20, 4, 380).replace(/cx="(\d+(\.\d+)?)"/g, (m, x) => `cx="${f1(1190 + (+x % 400))}"`).replace(/cy="(\d+(\.\d+)?)"/g, (m, y) => `cy="${f1(200 + (+y % 260))}"`)}</g><circle cx="1500" cy="270" r="34" fill="#F4EBC6"/><path d="M1190,520 L1260,470 L1330,500 L1400,440 L1470,490 L1590,460 V560 H1190Z" fill="#141A30"/><rect x="1260" y="480" width="20" height="24" fill="#FFD66B"/>`;
  else s += cloudD(1300, 280, 0.5) + `<path d="M1190,520 Q1300,420 1420,500 T1590,480 V560 H1190Z" fill="#5A8A4A"/>`;
  s += `<path d="M1390,190 V570 M1180,380 H1600" stroke="#5A3A22" stroke-width="12"/><path d="M1150,170 Q1180,400 1160,600 L1200,600 Q1220,380 1200,170Z M1630,170 Q1600,400 1620,600 L1580,600 Q1560,380 1580,170Z" fill="#8A3A3A" stroke="${OL}" stroke-width="4"/>`;
  s += frame(300, 220, 180, 220, `<circle cx="390" cy="300" r="40" fill="#C8A080"/><rect x="340" y="340" width="100" height="90" fill="#5A6A8A"/>`) + frame(540, 260, 150, 120, `<path d="M550,370 L600,300 L640,340 L680,290 V370Z" fill="#7AA85A"/>`);
  s += `<g transform="translate(860,330)"><circle r="56" fill="#F4F0E4" stroke="#5A3A22" stroke-width="10"/><path d="M0,0 V-36 M0,0 L24,10" stroke="${OL}" stroke-width="6" stroke-linecap="round"/></g>`;
  s += rect(0, 860, W, 220, 'url(#woodG)') + `<path d="M0,860 H1920" stroke="${OL}" stroke-width="${SW}"/>` + [...Array(10)].map((_, i) => `<path d="M${i * 200},860 V1080" stroke="#4A2E1A" stroke-width="3" opacity="0.5"/>`).join('');
  s += `<ellipse cx="960" cy="990" rx="560" ry="60" fill="#7A3A3A" opacity="0.7"/>`;
  s += `<g transform="translate(150,860)"><path d="M0,0 V-420" stroke="#3A2E28" stroke-width="12"/><path d="M-70,-420 L-40,-520 H40 L70,-420Z" fill="#E8D8A8" stroke="${OL}" stroke-width="4"/>${night ? `<circle cx="0" cy="-440" r="300" fill="url(#lampG)"/>` : ''}</g>`;
  s += `<g transform="translate(1780,860)"><rect x="-90" y="-500" width="180" height="500" fill="#7A5236" stroke="${OL}" stroke-width="5"/><rect x="-66" y="-470" width="132" height="190" fill="#8A5E3E" stroke="${OL}" stroke-width="3"/><rect x="-66" y="-250" width="132" height="210" fill="#8A5E3E" stroke="${OL}" stroke-width="3"/><circle cx="-60" cy="-250" r="10" fill="#E0B640"/></g>`;
  if (night) s += `<rect width="${W}" height="${H}" fill="#0A0C20" opacity="0.28"/><circle cx="150" cy="440" r="520" fill="url(#lampG)" opacity="0.8"/>`;
  return { bg: s, grade: night ? 'gN' : 'gW', fy: 1010, slots: n => n === 2 && CC === 'mh' ? [880, 1100] : null };
};
BG.school = (t, sh) => {
  const F = sh.flags || [];
  if (F.includes('fair')) {
    let s = rect(0, 0, W, H, '#C8B89A') + rect(0, 0, W, 90, '#9A8A6E');
    for (let i = 0; i < 8; i++) s += `<path d="M${i * 280 - 40},0 L${i * 280 + 60},90" stroke="#7A6A50" stroke-width="10"/>`;
    for (let j = 0; j < 4; j++) s += rect(0, 380 + j * 70, W, 60, j % 2 ? '#8A6A44' : '#9A7A52') + `<path d="M0,${380 + j * 70} H1920" stroke="${OL}" stroke-width="3"/>`;
    s += `<g transform="translate(960,200) rotate(-1)"><rect x="-480" y="-70" width="960" height="130" fill="#2E5AA8" stroke="${OL}" stroke-width="6"/>${T(0, 22, 'ҒЫЛЫМИ КӨРМЕ', { size: 76, fam: 'Oswald', wt: 700, fill: '#FFE24A', ls: 6 })}</g>`;
    s += rect(0, 660, W, 420, '#C89A5A') + `<path d="M0,660 H1920" stroke="${OL}" stroke-width="${SW}"/>` + [...Array(14)].map((_, i) => `<path d="M${i * 150},660 L${i * 150 - 120},1080" stroke="#A87A44" stroke-width="3"/>`).join('');
    // столы с проектами
    const tbl = (x, inner) => `<g transform="translate(${x},860)"><rect x="-170" y="-110" width="340" height="24" fill="#EDE6D6" stroke="${OL}" stroke-width="4"/><path d="M-150,-86 V0 M150,-86 V0" stroke="#5A4A3A" stroke-width="10"/><rect x="-170" y="-86" width="340" height="60" fill="#3A6AA8" opacity="0.85"/>${inner}</g>`;
    s += tbl(260, `<path d="M-70,-110 L-20,-210 L20,-210 L70,-110Z" fill="#8A5A3A" stroke="${OL}" stroke-width="4"/><path d="M-20,-210 Q0,-250 20,-210" fill="#E8402A" stroke="${OL}" stroke-width="3"/>`);
    s += tbl(1660, `<circle cx="0" cy="-200" r="50" fill="#F2B61E" stroke="${OL}" stroke-width="4"/><circle cx="-110" cy="-170" r="16" fill="#5AB4FF" stroke="${OL}" stroke-width="3"/><circle cx="100" cy="-230" r="22" fill="#E8402A" stroke="${OL}" stroke-width="3"/><path d="M0,-150 V-110" stroke="#5A4A3A" stroke-width="6"/>`);
    // реактор героя
    const lt = t - sh.t0, boom = F.includes('shake'), on = boom ? 1 : 0.6;
    s += `<g transform="translate(1180,860)"><rect x="-200" y="-110" width="400" height="24" fill="#EDE6D6" stroke="${OL}" stroke-width="4"/><path d="M-180,-86 V0 M180,-86 V0" stroke="#5A4A3A" stroke-width="10"/></g>`;
    s += `<circle cx="1180" cy="660" r="${f1(boom ? 340 + Math.sin(t * 30) * 40 : 180)}" fill="url(#greenG)"/>` + gammaCore(1180, 650, 0.42, t, on) + `<path d="M1060,750 q-40,30 -20,60 M1300,750 q40,40 10,70" stroke="#E8402A" stroke-width="6" fill="none"/>`;
    s += `<g transform="translate(1180,830)">${T(0, 0, 'Б. БЭННЕР', { size: 30, fam: 'Oswald', wt: 700, fill: '#14204A' })}</g>`;
    if (boom) { s += smokeFx(t, 8, 900, '#3A3A30', 0.5, 4); for (let i = 0; i < 10; i++) { const ph = (lt * 1.5 + i / 10) % 1, a = i * 0.63; s += `<path d="M${f1(1180 + Math.cos(a) * 120 * ph * 4)},${f1(650 + Math.sin(a) * 90 * ph * 4)} l12,-8 l-4,14Z" fill="#E8FFC8" opacity="${f1(1 - ph)}"/>`; } }
    return { bg: s, grade: null, fy: 1010, slots: n => n === 4 ? [300, 700, 1500, 1760].slice(0, n) : n === 3 ? [760, 1480, 1740] : null };
  }
  let s = rect(0, 0, W, H, '#E2DCC6') + rect(0, 0, W, 120, '#CFC6AE');
  for (let i = 0; i < 4; i++) s += `<rect x="${60 + i * 120}" y="0" width="100" height="70" fill="#F8F4E8" opacity="0.8"/>`;
  s += `<rect x="1100" y="160" width="560" height="400" fill="#2E4A3A" stroke="#8A6A4A" stroke-width="14"/>` + T(1380, 260, 'E = mc²', { size: 64, fam: 'Oswald', fill: '#F4F4EC', wt: 700 }) + T(1380, 360, 'F = m·a', { size: 54, fam: 'Oswald', fill: '#F4F4EC', wt: 700 }) + `<path d="M1160,460 q60,-60 120,0 t120,0 t120,0" stroke="#F4F4EC" stroke-width="5" fill="none"/><circle cx="1560" cy="250" r="40" fill="none" stroke="#F4F4EC" stroke-width="4"/><ellipse cx="1560" cy="250" rx="70" ry="20" fill="none" stroke="#F4F4EC" stroke-width="3"/>`;
  s += `<g transform="translate(420,250)"><rect x="-130" y="-70" width="260" height="170" fill="#F6F0E0" stroke="${OL}" stroke-width="5"/><path d="M-110,60 L-40,-20 L10,30 L60,-40 L110,60Z" fill="#7AA85A"/>${T(0, -84, 'ОГАЙО', { size: 34, fam: 'Oswald', wt: 700, fill: '#5A3A22' })}</g>`;
  for (let i = 0; i < 6; i++) s += `<rect x="${40 + i * 118}" y="320" width="110" height="540" fill="${i % 2 ? '#C84A3A' : '#B8443A'}" stroke="${OL}" stroke-width="3"/><path d="M${60 + i * 118},350 h70 M${60 + i * 118},370 h70" stroke="#7A2A22" stroke-width="5"/><rect x="${125 + i * 118}" y="560" width="12" height="40" rx="4" fill="#C8CCD4"/>`;
  s += rect(0, 860, W, 220, '#C8BCA4') + `<path d="M0,860 H1920" stroke="${OL}" stroke-width="${SW}"/>` + [...Array(12)].map((_, i) => `<path d="M${i * 180},860 L${i * 180 - 60},1080" stroke="#B4A88E" stroke-width="3"/>`).join('');
  if (sh.fr !== 'w' || !(sh.chars || []).some(c => c[0] === 'k')) s += `<g transform="translate(1400,1000)"><rect x="-140" y="-120" width="280" height="20" fill="#C8A070" stroke="${OL}" stroke-width="4"/><path d="M-120,-100 V0 M120,-100 V0" stroke="#5A5E66" stroke-width="8"/></g>`;
  // разбросанные книги
  if ((sh.chars || []).some(c => c[0] === 'y' && c[2] === 'punch')) s += [[1180, 1040, 20], [1320, 1060, -30], [1460, 1030, 60]].map(([x, y, r]) => `<g transform="translate(${x},${y}) rotate(${r})"><rect x="-40" y="-14" width="80" height="28" fill="#3A6AA8" stroke="${OL}" stroke-width="3"/><path d="M0,-14 V14" stroke="#fff" stroke-width="3"/></g>`).join('');
  return { bg: s, grade: null, fy: 1010 };
};
BG.lab = (t, sh) => {
  const F = sh.flags || [], night = F.includes('night'), glow = F.includes('glow');
  let s = rect(0, 0, W, H, night ? '#1A2230' : '#3A4A5A');
  for (let i = 0; i < 12; i++) s += `<rect x="${i * 170 + 6}" y="60" width="158" height="700" fill="${night ? '#202A3A' : '#46586A'}" stroke="${OL}" stroke-width="3"/><circle cx="${i * 170 + 20}" cy="80" r="4" fill="#8A96A4"/><circle cx="${i * 170 + 150}" cy="80" r="4" fill="#8A96A4"/>`;
  s += rect(0, 0, W, 60, '#22303E') + [...Array(5)].map((_, i) => `<rect x="${140 + i * 380}" y="40" width="200" height="16" fill="#E8F4FF" opacity="${night ? 0.3 : 0.9}"/><path d="M${140 + i * 380},56 L${80 + i * 380},460 H${400 + i * 380} L${340 + i * 380},56Z" fill="#E8F4FF" opacity="${night ? 0.03 : 0.07}"/>`).join('');
  s += `<g transform="translate(960,480)">${glow || night ? `<circle r="420" fill="url(#greenG)" opacity="${glow ? 0.8 : 0.35}"/>` : ''}</g>` + gammaCore(960, 470, 0.95, t, glow ? 1 : night ? 0.4 : 0.15);
  s += `<path d="M720,700 Q600,800 300,820 M1200,700 Q1320,800 1620,830" stroke="#1E2A22" stroke-width="18" fill="none"/>`;
  s += [[60, 1], [330, 0], [1440, 2], [1700, 0]].map(([x, k], i) => `<g><rect x="${x}" y="560" width="200" height="250" fill="#5A6676" stroke="${OL}" stroke-width="4"/>${screenG(x + 16, 580, 168, 110, t, glow ? '#B8FF6A' : '#7CFF8A', k, i)}${[0, 1, 2, 3].map(j => `<circle cx="${x + 40 + j * 40}" cy="740" r="10" fill="${['#E8402A', '#F2B61E', '#5AE04A', '#5AB4FF'][j]}" opacity="${f1(0.5 + 0.5 * Math.sin(t * 3 + j + i))}"/>`).join('')}</g>`).join('');
  s += rect(0, 860, W, 220, night ? '#1E242C' : '#4E5866') + `<path d="M0,860 H1920" stroke="${OL}" stroke-width="${SW}"/>` + [...Array(16)].map((_, i) => `<path d="M${i * 130},860 V1080" stroke="#00000030" stroke-width="3"/>`).join('') + `<ellipse cx="960" cy="900" rx="500" ry="30" fill="${glow ? '#8AFF6A' : '#fff'}" opacity="${glow ? 0.2 : 0.05}"/>`;
  s += `<g transform="translate(1600,860)"><rect x="-120" y="-130" width="240" height="20" fill="#C8CCD4" stroke="${OL}" stroke-width="4"/><path d="M-100,-110 V0 M100,-110 V0" stroke="#5A5E66" stroke-width="8"/><rect x="-70" y="-180" width="40" height="50" rx="6" fill="#8AD8FF" opacity="0.7" stroke="${OL}" stroke-width="3"/><path d="M10,-200 L30,-130 H-10Z" fill="#B8FF6A" opacity="0.7" stroke="${OL}" stroke-width="3"/></g>`;
  if ((sh.chars || []).some(c => c[0] === 'g' && c[2] === 'punch')) { const lt = t - (sh.t0 || 0), q = clamp(lt / 0.4); s += `<path d="M1560,860 L1500,620 L1560,420 L1700,330 L1840,420 L1880,640 L1820,860Z" fill="#0A0E1E" stroke="${OL}" stroke-width="5" opacity="${f1(q)}"/>` + stars(t, 10, 7, 300).replace(/cx="(\d+(\.\d+)?)"/g, (m, x) => `cx="${f1(1540 + (+x % 300))}"`).replace(/cy="(\d+(\.\d+)?)"/g, (m, y) => `cy="${f1(400 + (+y % 300))}"`) + [...Array(12)].map((_, i) => `<path d="M${1500 + (i * 37) % 360},${f1(860 + 20 * Math.sin(i))} l30,-14 l14,20 l-30,10Z" fill="#46586A" stroke="${OL}" stroke-width="3"/>`).join(''); }
  return { bg: s, grade: night ? 'gN' : 'gL', fy: 1010, focus: [960, 470] };
};
function baseSky(t, sh, td) { return desertSky(t, sh, td); }
BG.base = (t, sh) => {
  const td = tod(sh), P = PAL[td], night = td === 'night';
  let s = baseSky(t, sh, td) + mesa(-60, 720, 600, 200, P.far, 21, '#ffffff10') + mesa(1260, 720, 700, 240, P.far, 22, '#ffffff10');
  if (night) s += searchBeams(t, 420, 720, 2, 900);
  s += hangar(120, 760, 460, 240, night ? '#3A4048' : '#8A929A') + hangar(1340, 760, 420, 220, night ? '#343A42' : '#7E868E') + radar(800, 740, 0.9, t) + watchTower(1120, 770, 0.8, td);
  s += `<path d="M0,740 Q960,720 1920,740 V1080 H0Z" fill="${P.g1}" stroke="${OL}" stroke-width="3"/>`;
  s += `<path d="M0,790 H1920" stroke="#5A5E66" stroke-width="5"/><path d="M0,740 H1920" stroke="#5A5E66" stroke-width="4"/>` + [...Array(25)].map((_, i) => `<path d="M${i * 80},730 V800" stroke="#4A4E56" stroke-width="7"/>`).join('') + [...Array(24)].map((_, i) => `<path d="M${i * 80},790 L${i * 80 + 80},740 M${i * 80},740 L${i * 80 + 80},790" stroke="#7A7E86" stroke-width="2" opacity="0.7"/>`).join('') + wire(726);
  s += rect(0, 880, W, 200, night ? '#2A2830' : '#8A8478') + `<path d="M0,880 H1920" stroke="${OL}" stroke-width="${SW}"/>` + [...Array(8)].map((_, i) => `<rect x="${i * 260 + 40}" y="975" width="140" height="10" fill="#F2D24A" opacity="0.7"/>`).join('');
  s += tank(1640, 880, 0.42, { dir: -1, t: 0, col: night ? '#3A4230' : '#5E6A3E' }) + jeep(260, 880, 0.55, 0, { col: night ? '#3A4230' : '#6A7446' });
  if (night) s += [300, 960, 1620].map(x => `<circle cx="${x}" cy="700" r="200" fill="url(#lampG)" opacity="0.7"/>`).join('');
  return { bg: s, grade: GRADE[td], fy: 1020 };
};
BG.bunker = (t, sh) => {
  let s = rect(0, 0, W, H, 'url(#concG)');
  for (let j = 0; j < 6; j++) for (let i = 0; i < 9; i++) s += `<rect x="${i * 220 + (j % 2) * 110 - 110}" y="${j * 120}" width="216" height="116" fill="none" stroke="#00000020" stroke-width="3"/>`;
  s += `<rect x="260" y="140" width="1400" height="230" fill="url(#skyDes)" stroke="${OL}" stroke-width="10"/><clipPath id="bkW"><rect x="260" y="140" width="1400" height="230"/></clipPath><g clip-path="url(#bkW)"><path d="M260,330 Q900,310 1660,330 V370 H260Z" fill="#E6B87C"/><path d="M560,320 L600,230 H620 L660,320Z" fill="#A85A3A" opacity="0.6"/><g transform="translate(1180,330)"><path d="M-30,0 L-10,-140 H10 L30,0 M-26,-40 L20,-80 M26,-40 L-20,-80 M-20,-90 L16,-130" stroke="#3A3A3E" stroke-width="5" fill="none"/><rect x="-22" y="-160" width="44" height="24" fill="#5A5E66" stroke="${OL}" stroke-width="3"/></g></g><path d="M240,130 H1680 M240,380 H1680" stroke="#4A4C48" stroke-width="20"/>`;
  const lt = t - sh.t0, al = (Math.sin(t * 6) + 1) / 2;
  s += `<g transform="translate(140,120)"><circle r="30" fill="#E8402A" stroke="${OL}" stroke-width="4"/><circle r="${f1(120 + al * 60)}" fill="url(#redG)" opacity="${f1(0.4 + al * 0.6)}"/></g><g transform="translate(1780,120)"><circle r="30" fill="#E8402A" stroke="${OL}" stroke-width="4"/><circle r="${f1(120 + al * 60)}" fill="url(#redG)" opacity="${f1(0.4 + al * 0.6)}"/></g>`;
  s += `<g transform="translate(1720,470) scale(0.75)"><rect x="-200" y="-60" width="400" height="110" rx="10" fill="#0A0A0E" stroke="${OL}" stroke-width="6"/>${T(0, 30, sh.fr === 'w' ? '00:10' : '00:0' + Math.max(1, 7 - Math.floor(lt)), { size: 84, fam: 'Oswald', wt: 700, fill: '#FF3A2A' })}</g>`;
  s += rect(0, 860, W, 220, '#4A4C48') + `<path d="M0,860 H1920" stroke="${OL}" stroke-width="${SW}"/>`;
  s += [[80, 0], [560, 1], [1340, 2]].map(([x, k], i) => `<g><path d="M${x},700 L${x + 40},620 H${x + 460} L${x + 500},700Z" fill="#5A6070" stroke="${OL}" stroke-width="4"/>${screenG(x + 70, 560, 160, 90, t, '#7CFF8A', k, i)}${screenG(x + 270, 560, 160, 90, t, '#FFD84A', (k + 1) % 3, i + 3)}<rect x="${x}" y="700" width="500" height="160" fill="#4A5060" stroke="${OL}" stroke-width="4"/></g>`).join('');
  return { bg: s, grade: 'gD', fy: 1020 };
};
BG.desert = (t, sh) => {
  const td = tod(sh), F = sh.flags || [];
  let s = desertSky(t, sh, td) + desertLand(t, td, 760, 3);
  if (sh.sec === 7) s += `<g transform="translate(1560,760)"><path d="M-40,0 L-14,-200 H14 L40,0 M-34,-50 L28,-110 M34,-50 L-28,-110 M-24,-120 L22,-180" stroke="#3A3A3E" stroke-width="7" fill="none"/><rect x="-30" y="-230" width="60" height="34" fill="#5A5E66" stroke="${OL}" stroke-width="4"/></g>`;
  let fg = null;
  if (F.includes('jeep')) { fg = tt => { const lt = tt - sh.t0, x = lerp(-200, 1300, clamp(lt / Math.max(1, sh.t1 - sh.t0))); return dustTrail(x - 120, 930, tt, 9, 1) + jeep(x, 960, 0.9, tt, { driver: 'j', expr: 'happy' }); }; }
  if (F.includes('dust')) { const f0 = fg; fg = tt => (f0 ? f0(tt) : '') + [...Array(8)].map((_, i) => { const ph = (tt * 1.2 + i / 8) % 1; return `<circle cx="${f1(400 + i * 160 + ph * 80)}" cy="${f1(1000 - ph * 120)}" r="${f1(40 + ph * 120)}" fill="${td === 'night' ? '#5A5268' : '#E8CBA0'}" opacity="${f1(0.45 * (1 - ph))}"/>`; }).join(''); }
  return { bg: s, grade: GRADE[td], fy: 1010, fgFx: fg };
};
BG.hosp = (t, sh) => {
  let s = rect(0, 0, W, H, '#CFE2D8') + rect(0, 0, W, 70, '#B8CFC4') + rect(0, 560, W, 300, '#B4CCC0');
  s += `<rect x="1160" y="150" width="480" height="360" fill="#BFE0F4" stroke="#E8EEF0" stroke-width="16"/>${cloudD(1300, 260, 0.5)}<path d="M1170,420 Q1300,380 1420,420 T1630,410 V500 H1170Z" fill="#E6B87C"/>${[...Array(9)].map((_, i) => `<path d="M1168,${170 + i * 38} H1632" stroke="#E8EEF0" stroke-width="10" opacity="0.8"/>`).join('')}`;
  s += `<path d="M120,70 Q140,500 100,860 H300 Q260,500 280,70Z" fill="#8AB8C8" stroke="${OL}" stroke-width="4"/>`;
  s += `<g transform="translate(560,300)"><rect x="-150" y="-110" width="300" height="200" rx="12" fill="#1E2A2E" stroke="${OL}" stroke-width="6"/>`;
  let d = ''; for (let x = -130; x <= 130; x += 6) { const ph = ((x + 130) / 260 * 2 - t * 0.9) % 1, y = ph > 0 && ph < 0.08 ? -Math.sin(ph / 0.08 * Math.PI) * 60 : 0; d += (d ? 'L' : 'M') + x + ',' + f1(y); }
  s += `<path d="${d}" stroke="#7CFF8A" stroke-width="5" fill="none"/>${T(90, 70, '72', { size: 40, fam: 'Oswald', wt: 700, fill: '#7CFF8A' })}</g><path d="M560,410 V860" stroke="#9AA4AC" stroke-width="12"/>`;
  s += `<g transform="translate(860,860)"><path d="M0,0 V-560 M-50,-560 H50" stroke="#9AA4AC" stroke-width="8"/><path d="M30,-560 h50 v90 q-25,20 -50,0Z" fill="#DFF4FF" stroke="${OL}" stroke-width="3" opacity="0.85"/></g>`;
  s += rect(0, 860, W, 220, '#DCE4E2') + `<path d="M0,860 H1920" stroke="${OL}" stroke-width="${SW}"/>` + [...Array(12)].map((_, i) => `<path d="M${i * 170},860 V1080" stroke="#C0CCC8" stroke-width="3"/>`).join('');
  s += `<g transform="translate(1500,860)"><rect x="-260" y="-200" width="520" height="70" fill="#F4F8F8" stroke="${OL}" stroke-width="5"/><rect x="-280" y="-260" width="40" height="260" fill="#9AA4AC" stroke="${OL}" stroke-width="4"/><path d="M-240,-130 V0 M240,-130 V0" stroke="#9AA4AC" stroke-width="10"/><rect x="-240" y="-240" width="130" height="50" rx="20" fill="#fff" stroke="${OL}" stroke-width="4"/></g>`;
  return { bg: s, grade: null, fy: 1010 };
};
BG.cell = (t, sh) => {
  const F = sh.flags || [], dawn = F.includes('dawn'), night = F.includes('night');
  let s = rect(0, 0, W, H, '#4A5058');
  for (let j = 0; j < 4; j++) for (let i = 0; i < 8; i++) { const x = i * 250 - 30, y = j * 220; s += `<rect x="${x}" y="${y}" width="246" height="216" fill="${(i + j) % 2 ? '#525860' : '#4A5058'}" stroke="#2A2E34" stroke-width="4"/>` + [[12, 12], [234, 12], [12, 204], [234, 204]].map(([a, b]) => `<circle cx="${x + a}" cy="${y + b}" r="6" fill="#6A707A" stroke="#2A2E34" stroke-width="2"/>`).join(''); }
  // массивная дверь
  const dent = dawn ? 1 : 0, sw = F.includes('shake') ? Math.sin(t * 50) * 6 : 0;
  s += `<g transform="translate(${f1(1500 + sw)},500)"><circle r="300" fill="#3A3E46" stroke="${OL}" stroke-width="8"/><circle r="250" fill="url(#steelG)" stroke="${OL}" stroke-width="6"/>${[...Array(12)].map((_, i) => { const a = i * Math.PI / 6; return `<circle cx="${f1(Math.cos(a) * 275)}" cy="${f1(Math.sin(a) * 275)}" r="10" fill="#8A929E" stroke="${OL}" stroke-width="2"/>`; }).join('')}<circle r="70" fill="#5A626E" stroke="${OL}" stroke-width="5"/><path d="M-60,0 H60 M0,-60 V60" stroke="#2A2E34" stroke-width="14"/>`;
  if (dent) s += `<path d="M-140,-120 Q-60,-40 -120,40 Q-40,0 0,80 Q40,0 120,50 Q60,-30 140,-110 Q40,-60 -140,-120Z" fill="#2A2E34" opacity="0.7"/><path d="M-120,-100 Q-40,-20 -100,40 M120,-90 Q40,-20 110,40" stroke="#8A929E" stroke-width="5" fill="none"/><path d="M250,-60 Q290,0 250,60" stroke="#FFE8B0" stroke-width="10" fill="none" opacity="0.8"/>`;
  s += `</g>`;
  s += `<path d="M640,0 V${f1(140 + Math.sin(t * 1.2) * 4)}" stroke="#2A2E34" stroke-width="5"/><g transform="translate(${f1(640 + Math.sin(t * 1.2) * 10)},160)"><circle r="22" fill="${night && !dawn ? '#FFE8A0' : '#FFF4D0'}"/><path d="M-26,-10 V20 M0,-20 V26 M26,-10 V20" stroke="#2A2E34" stroke-width="4"/><circle r="380" fill="url(#lampG)" opacity="0.8"/></g>`;
  s += rect(0, 860, W, 220, '#33383E') + `<path d="M0,860 H1920" stroke="${OL}" stroke-width="${SW}"/>` + [...Array(30)].map((_, i) => `<path d="M${i * 66},870 L${i * 66 - 50},1080" stroke="#2A2E34" stroke-width="4"/>`).join('');
  s += `<path d="M80,860 V780 Q80,760 100,760 H330 Q350,760 350,780 V860" fill="#5A4A3A" stroke="${OL}" stroke-width="4"/>` + bookStack(200, 760, 0.6);
  return { bg: s, grade: dawn ? 'gDawn' : 'gN', fy: 1010, slots: n => n === 1 ? [760] : null };
};
BG.canyon = (t, sh) => {
  const td = tod(sh), P = PAL[td], dk = td === 'dusk';
  let s = desertSky(t, sh, td) + mesa(560, 620, 800, 180, P.far, 31, '#ffffff12');
  const wall = (side) => { const r = rnd(side > 0 ? 41 : 43); let d = side < 0 ? 'M0,0' : 'M1920,0'; const xs = side < 0 ? [520, 470, 560, 420, 500, 380] : [1400, 1460, 1360, 1500, 1420, 1540]; xs.forEach((x, i) => { d += ` L${x + (r() - 0.5) * 30},${i * 190 + 40}`; }); d += side < 0 ? ` L300,1080 H0Z` : ` L1620,1080 H1920Z`; let w = `<path d="${d}" fill="${dk ? '#8A3A2A' : 'url(#rockG)'}" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/>`; for (let i = 1; i < 9; i++) { const y = i * 110; w += `<path d="M${side < 0 ? 0 : 1920},${y} H${side < 0 ? 440 - (i % 3) * 30 : 1480 + (i % 3) * 30}" stroke="#00000022" stroke-width="${8 + (i % 3) * 4}"/>`; } return w; };
  s += `<path d="M0,760 Q960,720 1920,760 V1080 H0Z" fill="${P.g1}" stroke="${OL}" stroke-width="3"/><path d="M200,1080 Q700,880 960,860 T1720,1080Z" fill="${P.g2}"/>`;
  s += wall(-1) + wall(1);
  for (let i = 0; i < 6; i++) { const x = 560 + i * 150, y = 900 + (i % 2) * 70; s += `<path d="M${x - 40},${y} q20,-50 50,-40 q30,-20 40,40Z" fill="${dk ? '#5A3A2E' : '#8A6A4A'}" stroke="${OL}" stroke-width="3"/>`; }
  if ((sh.chars || []).some(c => c[0] === 'g') && sh.fr === 'w') s += tank(1240, 800, 0.22, { dir: -1, t }) + tank(1380, 810, 0.2, { dir: -1, t, turret: 6 });
  return { bg: s, grade: dk ? 'gW' : GRADE[td] || 'gA', fy: 1010 };
};
BG.road = (t, sh) => {
  const td = tod(sh), F = sh.flags || [];
  let s = desertSky(t, sh, td) + desertLand(t, td, 760, 7, { noProps: 1 });
  for (let i = 0; i < 6; i++) { const x = 140 + i * 360; s += `<path d="M${x},850 V560 M${x - 50},590 H${x + 50}" stroke="#4A3A2E" stroke-width="9"/>`; }
  s += `<path d="M0,600 ${[...Array(6)].map((_, i) => `Q${140 + i * 360 + 180},640 ${140 + (i + 1) * 360},600`).join(' ')}" stroke="#2A2220" stroke-width="2.5" fill="none" transform="translate(-220,-10)"/>`;
  s += `<g transform="translate(1680,860)"><path d="M-40,0 V-260 M40,0 V-260" stroke="#5A5E66" stroke-width="10"/><rect x="-140" y="-380" width="280" height="140" rx="10" fill="#2E7A4A" stroke="#F4F4F4" stroke-width="6"/>${T(0, -320, 'ФИНИКС', { size: 40, fam: 'Oswald', wt: 700, fill: '#fff' })}${T(0, -268, '120', { size: 40, fam: 'Oswald', wt: 700, fill: '#fff' })}</g>`;
  s += rect(0, 860, W, 220, '#3A3A40') + `<path d="M0,860 H1920 M0,1066 H1920" stroke="${OL}" stroke-width="${SW}"/>` + [...Array(9)].map((_, i) => `<rect x="${i * 240 + 30}" y="960" width="130" height="12" fill="#F2D24A"/>`).join('') + `<path d="M0,872 H1920" stroke="#E8E4D8" stroke-width="6"/>`;
  let fg = null;
  if (F.includes('truck') && sh.fr === 'w') fg = tt => { const lt = tt - sh.t0, x = lerp(2300, 1300, ease.inCubic(clamp(lt / Math.max(1, sh.t1 - sh.t0)))); return `<g transform="translate(${f1(x)},1010) scale(-1.3,1.3)">${truck(0, 0, 1, '#B8402A')}</g>` + `<circle cx="${f1(x - 300)}" cy="930" r="${f1(70 + Math.sin(tt * 20) * 8)}" fill="#FFF4C0" opacity="0.5"/>` + dustTrail(x + 260, 990, tt, 6, -1, '#C8B49A', 0.5); };
  return { bg: s, grade: GRADE[td], fy: 1010, fgFx: fg };
};
BG.diner = (t, sh) => {
  let s = rect(0, 0, W, H, '#E8DCC0');
  for (let j = 0; j < 4; j++) for (let i = 0; i < 26; i++) s += `<rect x="${i * 76}" y="${500 + j * 76}" width="72" height="72" fill="${(i + j) % 2 ? '#7ABAB0' : '#F2EAD6'}"/>`;
  s += `<rect x="0" y="480" width="${W}" height="20" fill="#C83A3A"/>`;
  s += `<rect x="820" y="110" width="760" height="300" fill="#2A2450" stroke="#C8CCD4" stroke-width="16"/><path d="M830,380 Q1100,360 1570,380 V400 H830Z" fill="#8A4A3A"/>${stars(t, 12, 9, 300).replace(/cx="(\d+(\.\d+)?)"/g, (m, x) => `cx="${f1(840 + (+x % 720))}"`).replace(/cy="(\d+(\.\d+)?)"/g, (m, y) => `cy="${f1(130 + (+y % 200))}"`)}<path d="M1200,110 V410" stroke="#C8CCD4" stroke-width="12"/>`;
  const fl = Math.sin(t * 13) > -0.9 ? 1 : 0.3;
  s += `<g transform="translate(400,220)"><rect x="-230" y="-80" width="460" height="150" rx="30" fill="#14141C" stroke="${OL}" stroke-width="5"/>${T(0, 36, 'КАФЕ', { size: 96, fam: 'Oswald', wt: 700, fill: '#FF6AB4', stroke: '#FFD0EA', sw: 3, op: fl })}<rect x="-210" y="-60" width="420" height="110" rx="24" fill="none" stroke="#6AE8FF" stroke-width="6" opacity="${fl}"/></g>`;
  s += `<rect x="0" y="780" width="${W}" height="90" fill="#C8CCD4" stroke="${OL}" stroke-width="4"/><rect x="0" y="770" width="${W}" height="22" fill="#E8302A" stroke="${OL}" stroke-width="3"/>`;
  s += `<g transform="translate(1680,770)"><rect x="-80" y="-140" width="160" height="140" rx="10" fill="#DFF4FF" opacity="0.5" stroke="${OL}" stroke-width="4"/><path d="M-60,-60 Q0,-110 60,-60Z" fill="#E8A83A" stroke="${OL}" stroke-width="3"/></g>`;
  if ((sh.chars || []).some(c => c[3] === 'dish')) s += `<g transform="translate(330,770)"><rect x="-150" y="-30" width="300" height="40" fill="#9AA4AC" stroke="${OL}" stroke-width="4"/>${[0, 1, 2, 3, 4].map(i => `<ellipse cx="${-90 + i * 14}" cy="${-36 - i * 10}" rx="60" ry="12" fill="#F4F4F0" stroke="${OL}" stroke-width="3"/>`).join('')}${[0, 1, 2].map(i => { const ph = (t * 0.7 + i / 3) % 1; return `<circle cx="${60 + i * 20}" cy="${f1(-40 - ph * 80)}" r="${f1(8 + ph * 8)}" fill="#fff" stroke="#BFE0F0" stroke-width="2" opacity="${f1(1 - ph)}"/>`; }).join('')}</g>`;
  s += rect(0, 870, W, 210, '#F4F0E6');
  for (let j = 0; j < 4; j++) for (let i = 0; i < 26; i++) if ((i + j) % 2) s += `<rect x="${i * 76 - j * 20}" y="${870 + j * 54}" width="76" height="54" fill="#1E1E24"/>`;
  s += `<path d="M0,870 H1920" stroke="${OL}" stroke-width="${SW}"/>`;
  return { bg: s, grade: 'gW', fy: 1020 };
};
BG.city = (t, sh) => {
  const F = sh.flags || [], night = F.includes('night'), fire = F.includes('fire'), smoke = F.includes('smoke');
  let s = night ? `<rect width="${W}" height="${H}" fill="url(#skyN)"/>` + stars(t, 40, 51, 300) : `<rect width="${W}" height="${H}" fill="url(#skyD)"/>`;
  if (fire) s += `<rect width="${W}" height="${H}" fill="#C8401E" opacity="0.22"/>`;
  s += skyline(71, 700, 260, 640, night ? '#1A2038' : '#8A98B0', night ? '#FFD66B' : '#C8D8EC', t) + skyline(77, 760, 160, 420, night ? '#141A2E' : '#6E7C96', night ? '#FFE08A' : '#B8C8DC', t);
  s += nyBlock(-40, 880, 520, 620, night ? '#5A2E2A' : '#A85A44', '#FFD66B', night, t, 3, { escape: 1, fire }) + waterTower(240, 244, 0.8) + nyBlock(500, 880, 420, 520, night ? '#3A3440' : '#8A7A6A', '#FFE08A', night, t, 5, { fire }) + nyBlock(1340, 880, 600, 680, night ? '#4A2E2A' : '#9A5240', '#FFD66B', night, t, 7, { escape: 1, fire }) + waterTower(1700, 184, 0.9);
  s += rect(0, 880, W, 200, night ? '#26262C' : '#6A6A70') + `<path d="M0,880 H1920" stroke="${OL}" stroke-width="${SW}"/>` + rect(0, 880, W, 26, night ? '#3A3A40' : '#9A9AA0') + [...Array(8)].map((_, i) => `<rect x="${i * 260 + 40}" y="1000" width="140" height="12" fill="#E8E4C8" opacity="0.6"/>`).join('');
  s += streetLamp(980, 900, 330, night) + streetLamp(1240, 900, 330, night);
  if (fire) { s += taxi(300, 1060, 0.7, { rot: 170, burn: 1 }) + fireFx(300, 1000, 0.9, t, 1) + taxi(1620, 1060, 0.7, { burn: 1, rot: -8 }) + fireFx(1600, 990, 1.1, t, 2) + `<path d="M700,1080 L760,930 L820,1000 L880,900 L960,1080Z" fill="#4A4448" stroke="${OL}" stroke-width="3"/>`; }
  else s += taxi(1560, 1050, 0.62, {}) + taxi(220, 1050, 0.62, { dir: -1, col: '#5A7AA8', taxi: 0 });
  if (fire || smoke) s += smokeFx(t, 9, 800, '#2A2428', 0.5, 7);
  return { bg: s, grade: night ? 'gN' : null, fy: 1020 };
};
BG.roof = (t, sh) => {
  let s = `<rect width="${W}" height="${H}" fill="url(#skyN)"/>` + stars(t, 60, 81, 400) + moon(1620, 150, 44);
  s += skyline(91, 760, 200, 560, '#1A2038', '#FFD66B', t) + skyline(97, 820, 120, 360, '#141A2E', '#FFE08A', t);
  if ((sh.flags || []).includes('smoke')) s += smokeFx(t, 6, 700, '#2A2428', 0.35, 3);
  s += rect(0, 820, W, 260, '#3A3440') + `<path d="M0,820 H1920" stroke="${OL}" stroke-width="${SW}"/><path d="M0,800 H1920" stroke="#5A5460" stroke-width="14"/>` + [...Array(24)].map((_, i) => `<path d="M${i * 84},800 V820" stroke="#5A5460" stroke-width="8"/>`).join('');
  s += waterTower(1600, 820, 1.4) + `<g transform="translate(260,820)"><rect x="-90" y="-120" width="180" height="120" fill="#5A5460" stroke="${OL}" stroke-width="4"/><path d="M-60,-120 V-190 H60 V-120" fill="none" stroke="#5A5460" stroke-width="16"/></g>`;
  return { bg: s, grade: 'gN', fy: 1020 };
};
BG.arena = (t, sh) => {
  let s = `<rect width="${W}" height="${H}" fill="url(#skyAl)"/>` + sunR(420, 200, 70) + `<circle cx="1500" cy="140" r="34" fill="#FFE0A0"/><circle cx="1500" cy="140" r="120" fill="url(#sunYG)" opacity="0.6"/>`;
  s += `<path d="M0,620 Q960,380 1920,620 V760 H0Z" fill="#5A2A2A" stroke="${OL}" stroke-width="4"/>`;
  const r = rnd(11), crowdCols = ['#7AD4A8', '#C87AE8', '#E8B44A', '#5AB4FF', '#E87A6A', '#A8E85A'], cheer = (sh.chars || []).some(c => c[1] === 'happy' || c[2] === 'up') || (sh.flags || []).includes('cheer');
  for (let row = 0; row < 4; row++) { const y0 = 520 + row * 60, curve = row * 0.1; s += `<path d="M0,${y0 + 70} Q960,${y0 - 140 + row * 30} 1920,${y0 + 70} V${y0 + 140} Q960,${y0 - 70 + row * 30} 0,${y0 + 140}Z" fill="${row % 2 ? '#6A3430' : '#7A3C36'}" stroke="${OL}" stroke-width="3"/>`; for (let i = 0; i < 26; i++) { const x = i * 76 + 20 + (row % 2) * 30, yy = y0 + 70 - Math.sin(x / W * Math.PI) * (210 - row * 30) - 18, bob = cheer ? Math.abs(Math.sin(t * 7 + i * 1.3 + row)) * 14 : Math.sin(t * 2 + i) * 2, c = crowdCols[Math.floor(r() * 6)]; s += `<g transform="translate(${x},${f1(yy - bob)})"><ellipse rx="18" ry="22" fill="${c}" stroke="${OL}" stroke-width="2.5"/><circle cx="-6" cy="-4" r="4" fill="#fff"/><circle cx="6" cy="-4" r="4" fill="#fff"/>${cheer && (i + row) % 3 === 0 ? `<path d="M-14,-8 L-26,-40 M14,-8 L26,-40" stroke="${c}" stroke-width="7" stroke-linecap="round"/>` : ''}</g>`; } }
  for (const x of [120, 1800]) s += `<rect x="${x - 60}" y="260" width="120" height="640" fill="#8A5A4A" stroke="${OL}" stroke-width="5"/><path d="M${x - 80},260 H${x + 80} V230 H${x - 80}Z" fill="#6A3E32" stroke="${OL}" stroke-width="4"/><path d="M${x},230 V120" stroke="#3A2A2A" stroke-width="8"/><path d="M${x},120 L${x + 90},${f1(140 + Math.sin(t * 3) * 10)} L${x},170Z" fill="#C8302A" stroke="${OL}" stroke-width="3"/>`;
  s += `<path d="M0,860 Q960,820 1920,860 V1080 H0Z" fill="#C8643A" stroke="${OL}" stroke-width="4"/><ellipse cx="960" cy="980" rx="800" ry="90" fill="#B8542E" opacity="0.6"/>`;
  s += [[380, 1000], [1540, 960], [900, 1050]].map(([x, y]) => `<path d="M${x - 30},${y} l20,-24 l30,8 l12,16Z" fill="#E8DCC8" stroke="${OL}" stroke-width="3"/>`).join('');
  return { bg: s, grade: 'gA', fy: 1010 };
};
BG.mind = (t, sh) => {
  let s = `<rect width="${W}" height="${H}" fill="url(#skyMind)"/><circle cx="560" cy="420" r="560" fill="url(#purpG)"/><circle cx="1400" cy="460" r="600" fill="url(#greenG)" opacity="0.5"/>`;
  const r = rnd(17);
  for (let i = 0; i < 70; i++) { const x = r() * W, y = r() * 860, ph = Math.sin(t * 1.5 + i); s += `<circle cx="${f1(x)}" cy="${f1(y + ph * 6)}" r="${f1(1.5 + r() * 2.5)}" fill="${r() > 0.5 ? '#C8FFB0' : '#D8C8FF'}" opacity="${f1(0.4 + 0.4 * ph)}"/>`; }
  // плавающие фрагменты памяти
  const frag = (x, y, rot, inner, w = 200, h = 150) => `<g transform="translate(${f1(x)},${f1(y + Math.sin(t * 0.9 + x) * 14)}) rotate(${f1(rot + Math.sin(t * 0.5 + y) * 4)})"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" fill="#1E2A3A" stroke="#8AFFB0" stroke-width="3" opacity="0.85"/>${inner}</g>`;
  s += frag(260, 220, -8, `<rect x="-60" y="-50" width="120" height="100" fill="#0E1430" stroke="#5A3A22" stroke-width="8"/><circle cx="20" cy="-20" r="12" fill="#F4EBC6"/>`);
  s += frag(1660, 260, 10, `<text x="0" y="12" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="40" fill="#C8FFB0">E=mc²</text>`, 220, 110);
  s += frag(1500, 640, -6, bookStack(0, 50, 0.7), 180, 150) + frag(420, 650, 8, `<path d="M-50,50 V-40 H50 V50" fill="#7A5236" stroke="${OL}" stroke-width="3"/><circle cx="35" cy="5" r="6" fill="#E0B640"/>`, 160, 150);
  s += frag(980, 160, 3, `<g transform="translate(0,60) scale(0.25)">${B.person('h', 'sad', '', 'kid', { t: 0, seed: 1, k: 0.25 })}</g>`, 160, 170);
  s += `<ellipse cx="960" cy="930" rx="900" ry="120" fill="#0E2A22" stroke="#3AFF8A" stroke-width="3" opacity="0.8"/><ellipse cx="960" cy="930" rx="600" ry="70" fill="none" stroke="#8AFFB0" stroke-width="2" opacity="${f1(0.4 + 0.3 * Math.sin(t * 2))}"/><ellipse cx="960" cy="930" rx="300" ry="34" fill="#3AFF8A" opacity="0.15"/>`;
  return { bg: s, grade: null, fy: 960 };
};
BG.park = (t, sh) => {
  let s = `<rect width="${W}" height="${H}" fill="url(#skyD)"/>` + sunY(1600, 140, 60) + cloudD(400 + t * 8, 150, 0.9) + cloudD(1200 + t * 5, 220, 0.6);
  s += skyline(111, 640, 200, 480, '#9AA8C0', '#D8E4F0', t);
  s += `<path d="M0,640 Q480,600 960,630 T1920,620 V1080 H0Z" fill="#6AA84E" stroke="${OL}" stroke-width="3"/>`;
  s += [80, 330, 620, 1300, 1580, 1840].map((x, i) => tree(x, 680 + (i % 2) * 20, 1.1 + (i % 3) * 0.15)).join('');
  s += `<path d="M0,860 Q960,820 1920,860 V1080 H0Z" fill="#7AB85A"/><path d="M-100,1080 Q600,880 960,880 T2000,1080Z" fill="#D8C8A0" stroke="${OL}" stroke-width="3"/>`;
  s += `<g transform="translate(1660,900)"><rect x="-150" y="-70" width="300" height="20" fill="#8A5A36" stroke="${OL}" stroke-width="3"/><rect x="-150" y="-120" width="300" height="18" fill="#8A5A36" stroke="${OL}" stroke-width="3"/><path d="M-130,-50 V0 M130,-50 V0" stroke="#2A2E36" stroke-width="10"/></g>` + streetLamp(260, 900, 300, 0);
  for (let i = 0; i < 8; i++) { const ph = (t * 0.25 + i / 8) % 1; s += `<path d="M${f1((i * 260 + t * 30) % 2000)},${f1(300 + ph * 600)} q8,-6 16,0 q-8,6 -16,0" fill="#E8A83A" opacity="${f1(0.8 * Math.sin(ph * Math.PI))}"/>`; }
  return { bg: s, grade: null, fy: 1010 };
};
BG.space = (t) => ({ bg: rect(0, 0, W, H, '#03040C') + stars(t, 220, 13, 1080), grade: null, fy: 1000 });

window.SMW = { BG, DEFS, rainFx, snowFx, stars, moon, cloudsN, cloudD, box, rect, lamp, tree, sunR, sunY, truck, bus, airliner, decoCity, skyline, smokeFx, fireFx, crackFx, earth, heatBeams, tank, heli, jeep, taxi, dustTrail, gammaCore, screenG, mesa, cactus, desertSky, desertLand, nyBlock, waterTower, streetLamp, bookStack, tod, PAL };
})();
