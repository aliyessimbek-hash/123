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
