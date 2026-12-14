// «Егер сен Бэтмен болып туылсаң ше?» — ядро: хелперы + персонажи с реалистичными пропорциями
// (стиль канала Egeroloigia: flat-вектор, овальные лица, глаза с белками, брови, нос, тонкий контур).
(function () {
const { W, H, clamp, lerp, ease, fr } = window.AT;
const OL = '#1A1A22';
const f1 = n => Math.round(n * 10) / 10;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
function rnd(seed) { let s = (seed * 9301 + 49297) >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
function wrap(text, n) {
  const out = []; let line = '';
  for (const w of String(text).split(' ')) {
    if ((line + ' ' + w).trim().length > n && line) { out.push(line); line = w; } else line = (line + ' ' + w).trim();
  }
  if (line) out.push(line); return out;
}
function T(x, y, s, o = {}) {
  const size = o.size || 60, fam = o.fam || 'Montserrat', wt = o.wt || 900, fill = o.fill || '#fff', anc = o.anc || 'middle';
  const st = o.stroke ? `stroke="${o.stroke}" stroke-width="${o.sw || size * 0.1}" paint-order="stroke" stroke-linejoin="round"` : '';
  return `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${anc}" font-family="${fam}" font-weight="${wt}" font-size="${size}" fill="${fill}" ${st} ${o.ls ? `letter-spacing="${o.ls}"` : ''} ${o.op != null ? `opacity="${o.op}"` : ''} ${o.it ? 'font-style="italic"' : ''}>${esc(s)}</text>`;
}
function lines(x, y, arr, size, lh, o) { return arr.map((l, i) => T(x, y + i * size * lh, l, Object.assign({ size }, o))).join(''); }
// толстая «обведённая» линия: контур + заливка
function seg(pts, w, col, sw, cap = 'round') {
  const d = 'M' + pts.map(p => f1(p[0]) + ',' + f1(p[1])).join(' L');
  return `<path d="${d}" stroke="${OL}" stroke-width="${f1(w + sw * 2)}" fill="none" stroke-linecap="${cap}" stroke-linejoin="round"/><path d="${d}" stroke="${col}" stroke-width="${f1(w)}" fill="none" stroke-linecap="${cap}" stroke-linejoin="round"/>`;
}

// ===== эмблема: орнамент-летучая мышь (қошқар мүйіз), своя, не официальный логотип =====
function emblem(x, y, s, col = '#D9A93A', o = {}) {
  const sw = o.sw || 5.5;
  const wing = sg => `<path d="M${sg * 7},-5 C${sg * 22},-20 ${sg * 44},-20 ${sg * 50},-6 C${sg * 55},6 ${sg * 44},15 ${sg * 35},8 C${sg * 28},2 ${sg * 34},-7 ${sg * 40},-3" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round"/>
    <path d="M${sg * 7},4 C${sg * 16},10 ${sg * 22},16 ${sg * 30},14 C${sg * 37},12 ${sg * 35},4 ${sg * 29},6" fill="none" stroke="${col}" stroke-width="${sw * 0.8}" stroke-linecap="round"/>
    <path d="M${sg * 50},-6 L${sg * 60},-12 L${sg * 56},-1 Z" fill="${col}"/>`;
  return `<g transform="translate(${f1(x)},${f1(y)}) scale(${s})">${wing(-1)}${wing(1)}<path d="M0,-17 L-4,-24 L-6,-12 Q-9,0 0,20 Q9,0 6,-12 L4,-24 Z" fill="${col}"/>${o.glow ? `<circle r="70" fill="${col}" opacity="0.12"/>` : ''}</g>`;
}
// летучая мышь-силуэт (для стай)
function bat(x, y, s, ph, col = '#0E0E14') {
  const k = Math.sin(ph), wy = f1(-14 * k), wt = f1(10 - 8 * k);
  return `<path transform="translate(${f1(x)},${f1(y)}) scale(${f1(s * 100) / 100})" d="M0,-4 C-8,${wy} -22,${wy} -34,${wt} C-26,${f1(wt - 2)} -22,4 -16,6 C-12,2 -6,4 -4,8 L0,4 L4,8 C6,4 12,2 16,6 C22,4 26,${f1(wt - 2)} 34,${wt} C22,${wy} 8,${wy} 0,-4Z" fill="${col}"/>`;
}

// ================= ЛИЦО =================
const SKIN = '#F0CBA8', SKINSH = '#D9A98A';
function eyes(sp, expr, t, o) {
  const { rx, ry } = sp, ex = rx * 0.38, ey = ry * 0.06, ew = rx * (sp.kid ? 0.23 : 0.2), eh = rx * (sp.kid ? 0.17 : 0.145);
  const blink = ((t + (o.seed || 0) * 0.77) % 3.7) < 0.1 && !['laugh', 'happy', 'sleepy'].includes(expr);
  const sw = o.sw;
  let s = '';
  if (sp.cowl) { // прорези маски: белые, без зрачков
    const tilt = expr === 'angry' ? 5 : expr === 'sad' ? -3 : expr === 'shock' ? -1 : 2;
    for (const sg of [-1, 1]) {
      const h = blink ? 1.5 : expr === 'shock' ? eh * 1.25 : expr === 'sleepy' ? eh * 0.35 : eh * 0.8;
      s += `<path d="M${f1(sg * (ex - ew))},${f1(ey + sg * 0)} Q${f1(sg * ex)},${f1(ey - h - tilt)} ${f1(sg * (ex + ew * 1.1))},${f1(ey - tilt * 0.8)} Q${f1(sg * ex)},${f1(ey + h * 0.7)} ${f1(sg * (ex - ew))},${f1(ey)}Z" fill="#F4F6FF" stroke="${OL}" stroke-width="${sw}"/>`;
    }
    return s;
  }
  let open = 1, look = o.gaze || 0, lookY = 0;
  if (expr === 'angry') open = 0.62; if (expr === 'smirk') open = 0.6; if (expr === 'sleepy') open = 0.3; if (expr === 'sad' || expr === 'cry') { open = 0.72; lookY = 1.5; }
  if (expr === 'think') { look = 3; lookY = -2.5; } if (expr === 'shock') open = 1.3;
  for (const sg of [-1, 1]) {
    const cx = sg * ex;
    if (blink || expr === 'laugh' || expr === 'happy') {
      const up = expr === 'laugh' || expr === 'happy';
      s += `<path d="M${f1(cx - ew)},${f1(ey + (up ? 2 : 0))} Q${f1(cx)},${f1(ey + (up ? -eh * 1.3 : eh * 0.5))} ${f1(cx + ew)},${f1(ey + (up ? 2 : 0))}" stroke="${OL}" stroke-width="${f1(sw * 1.3)}" fill="none" stroke-linecap="round"/>`;
      continue;
    }
    const h = eh * open;
    s += `<ellipse cx="${f1(cx)}" cy="${f1(ey)}" rx="${f1(ew)}" ry="${f1(h)}" fill="#fff"/>`;
    const ir = Math.min(eh * 0.95, h * 1.05), ix = clamp(look, -1, 1) * ew * 0.35, iy = lookY;
    if (h > 1.2) {
      const irr = expr === 'shock' ? ir * 0.62 : ir;
      s += `<circle cx="${f1(cx + ix)}" cy="${f1(ey + iy * 0.5)}" r="${f1(Math.min(irr, h))}" fill="${sp.eye || '#4A3020'}"/><circle cx="${f1(cx + ix)}" cy="${f1(ey + iy * 0.5)}" r="${f1(Math.min(irr, h) * 0.5)}" fill="#0E0E12"/>
        <circle cx="${f1(cx + ix + irr * 0.35)}" cy="${f1(ey + iy * 0.5 - irr * 0.35)}" r="${f1(irr * 0.28)}" fill="#fff"/>`;
    }
    // веко (верхний контур) + ресницы для женских
    s += `<path d="M${f1(cx - ew * 1.08)},${f1(ey + 0.5)} Q${f1(cx)},${f1(ey - h * 1.35)} ${f1(cx + ew * 1.08)},${f1(ey + 0.5)}" stroke="${OL}" stroke-width="${f1(sw * (sp.fem ? 1.6 : 1.2))}" fill="none" stroke-linecap="round"/>`;
    if (sp.fem) s += `<path d="M${f1(cx + sg * ew)},${f1(ey - h * 0.3)} l${f1(sg * 4)},${f1(-4)}" stroke="${OL}" stroke-width="${f1(sw)}" stroke-linecap="round"/>`;
    if (expr === 'sad' || expr === 'cry' || expr === 'sleepy') s += `<path d="M${f1(cx - ew * 1.1)},${f1(ey - h * 0.2)} Q${f1(cx)},${f1(ey - h * 1.1)} ${f1(cx + ew * 1.1)},${f1(ey - h * 0.2)}" fill="${sp.skin}" />` + `<path d="M${f1(cx - ew * 1.1)},${f1(ey - h * 0.2)} Q${f1(cx)},${f1(ey - h * 0.55)} ${f1(cx + ew * 1.1)},${f1(ey - h * 0.2)}" stroke="${OL}" stroke-width="${f1(sw)}" fill="none"/>`;
  }
  return s;
}
function brows(sp, expr, o) {
  const { rx, ry } = sp, by = ry * 0.06 - ry * 0.27, ex = rx * 0.38, w = rx * 0.27, sw = o.sw;
  let ii = 0, oo = 0; // смещения внутреннего/внешнего концов (минус = вверх)
  switch (expr) {
    case 'angry': ii = 6; oo = -4; break; case 'sad': case 'cry': case 'sweat': ii = -6; oo = 3; break;
    case 'shock': ii = -8; oo = -7; break; case 'happy': case 'laugh': case 'smile': ii = -3; oo = -3; break;
    case 'think': ii = 0; oo = 0; break; case 'sleepy': ii = 2; oo = 2; break;
  }
  const col = sp.browCol || sp.hairCol || '#2A2018', bw = f1(sw * (sp.fem ? 1.5 : 2.3));
  let s = '';
  for (const sg of [-1, 1]) {
    let i2 = ii, o2 = oo;
    if ((expr === 'smirk' || expr === 'think') && sg === 1) { i2 = -6; o2 = -8; }
    if (sp.cowl) { s += `<path d="M${f1(sg * (ex - w * 1.1))},${f1(by + 3 + i2 * 0.9)} L${f1(sg * (ex + w * 1.2))},${f1(by + 2 + o2 * 0.9)}" stroke="#0B0C12" stroke-width="${f1(sw * 2)}" stroke-linecap="round"/>`; continue; }
    s += `<path d="M${f1(sg * (ex - w))},${f1(by + i2)} Q${f1(sg * ex)},${f1(by - 3 + (i2 + o2) / 2)} ${f1(sg * (ex + w))},${f1(by + o2)}" stroke="${col}" stroke-width="${bw}" fill="none" stroke-linecap="round"/>`;
  }
  return s;
}
function mouth(sp, expr, t, o) {
  const { rx, ry } = sp, my = ry * 0.6, sw = o.sw, lip = sp.lips || '#B5645A', mw = rx * 0.32;
  if (sp.baneMask) return '';
  let talk = o.talk ? Math.abs(Math.sin(t * 12.5 + (o.seed || 0))) * (0.45 + 0.55 * Math.abs(Math.sin(t * 3.3))) : 0;
  if (sp.grin) { // Джокер: широкая улыбка
    const op = expr === 'laugh' ? 9 + Math.abs(Math.sin(t * 16)) * 6 : 4 + talk * 7;
    return `<path d="M${f1(-rx * 0.62)},${f1(my - 8)} Q0,${f1(my + op + 10)} ${f1(rx * 0.62)},${f1(my - 8)} Q0,${f1(my + 2)} ${f1(-rx * 0.62)},${f1(my - 8)}Z" fill="#5A1420" stroke="${lip}" stroke-width="${f1(sw * 2.4)}" stroke-linejoin="round"/>
      <path d="M${f1(-rx * 0.5)},${f1(my - 4)} Q0,${f1(my + 6)} ${f1(rx * 0.5)},${f1(my - 4)} L${f1(rx * 0.45)},${f1(my + 1)} Q0,${f1(my + 9)} ${f1(-rx * 0.45)},${f1(my + 1)}Z" fill="#F6F2E0"/>`;
  }
  if (talk > 0.05 && !['laugh', 'shock', 'cry'].includes(expr)) {
    const h = 2 + talk * ry * 0.16;
    return `<ellipse cx="0" cy="${f1(my + 1)}" rx="${f1(mw * 0.8)}" ry="${f1(h)}" fill="#6A2228" stroke="${OL}" stroke-width="${sw}"/>`;
  }
  switch (expr) {
    case 'smile': return `<path d="M${f1(-mw)},${f1(my - 2)} Q0,${f1(my + 9)} ${f1(mw)},${f1(my - 2)}" stroke="${OL}" stroke-width="${f1(sw * 1.3)}" fill="none" stroke-linecap="round"/>`;
    case 'happy': case 'laugh': {
      const op = expr === 'laugh' ? 12 + Math.abs(Math.sin(t * 15)) * 5 : 11;
      return `<path d="M${f1(-mw * 1.2)},${f1(my - 3)} Q0,${f1(my - 1)} ${f1(mw * 1.2)},${f1(my - 3)} Q${f1(mw * 0.9)},${f1(my + op)} 0,${f1(my + op)} Q${f1(-mw * 0.9)},${f1(my + op)} ${f1(-mw * 1.2)},${f1(my - 3)}Z" fill="#6A2228" stroke="${OL}" stroke-width="${sw}"/>
        <path d="M${f1(-mw * 1.05)},${f1(my - 2)} Q0,${f1(my)} ${f1(mw * 1.05)},${f1(my - 2)} L${f1(mw * 0.9)},${f1(my + 3)} Q0,${f1(my + 4)} ${f1(-mw * 0.9)},${f1(my + 3)}Z" fill="#fff"/>
        <ellipse cx="0" cy="${f1(my + op * 0.72)}" rx="${f1(mw * 0.5)}" ry="${f1(op * 0.18)}" fill="#D95B5B"/>`; }
    case 'sad': return `<path d="M${f1(-mw * 0.8)},${f1(my + 4)} Q0,${f1(my - 4)} ${f1(mw * 0.8)},${f1(my + 4)}" stroke="${OL}" stroke-width="${f1(sw * 1.3)}" fill="none" stroke-linecap="round"/>`;
    case 'cry': { const k = Math.sin(t * 20) * 1.5;
      return `<path d="M${f1(-mw * 0.9)},${f1(my + 4)} Q0,${f1(my - 6 + k)} ${f1(mw * 0.9)},${f1(my + 4)} Q0,${f1(my + 2)} ${f1(-mw * 0.9)},${f1(my + 4)}Z" fill="#6A2228" stroke="${OL}" stroke-width="${sw}"/>`; }
    case 'shock': return `<ellipse cx="0" cy="${f1(my + 3)}" rx="${f1(mw * 0.45)}" ry="${f1(ry * 0.13)}" fill="#6A2228" stroke="${OL}" stroke-width="${sw}"/>`;
    case 'angry': return `<path d="M${f1(-mw)},${f1(my)} Q0,${f1(my - 4)} ${f1(mw)},${f1(my)} L${f1(mw * 0.9)},${f1(my + 7)} Q0,${f1(my + 4)} ${f1(-mw * 0.9)},${f1(my + 7)}Z" fill="#fff" stroke="${OL}" stroke-width="${sw}"/><path d="M${f1(-mw * 0.9)},${f1(my + 3.5)} H${f1(mw * 0.9)}" stroke="${OL}" stroke-width="${f1(sw * 0.6)}"/>`;
    case 'smirk': return `<path d="M${f1(-mw * 0.7)},${f1(my + 2)} Q${f1(mw * 0.2)},${f1(my + 5)} ${f1(mw * 1.05)},${f1(my - 4)}" stroke="${OL}" stroke-width="${f1(sw * 1.3)}" fill="none" stroke-linecap="round"/>`;
    case 'sweat': return `<path d="M${f1(-mw)},${f1(my + 2)} q${f1(mw / 2)},-4 ${f1(mw)},0 q${f1(mw / 2)},4 ${f1(mw)},0" stroke="${OL}" stroke-width="${f1(sw * 1.2)}" fill="none" stroke-linecap="round"/>`;
    case 'think': return `<path d="M${f1(-mw * 0.2)},${f1(my + 1)} H${f1(mw * 0.6)}" stroke="${OL}" stroke-width="${f1(sw * 1.2)}" stroke-linecap="round"/>`;
    case 'sleepy': return `<ellipse cx="0" cy="${f1(my + 2)}" rx="${f1(mw * 0.3)}" ry="${f1(ry * 0.05)}" fill="#6A2228" stroke="${OL}" stroke-width="${f1(sw * 0.8)}"/>`;
  }
  return `<path d="M${f1(-mw * 0.7)},${f1(my)} Q0,${f1(my + 3)} ${f1(mw * 0.7)},${f1(my)}" stroke="${OL}" stroke-width="${f1(sw * 1.25)}" fill="none" stroke-linecap="round"/>`;
}

// ===== причёски: back (за головой) и front (поверх) =====
function hair(sp, part) {
  const { rx, ry } = sp, c = sp.hairCol || '#2A2018', sw = sp._sw;
  const st = `stroke="${OL}" stroke-width="${sw}" stroke-linejoin="round"`;
  const cap = (hl, vol = 1.12, side = 0.1) => `<path d="M${f1(-rx - 2)},${f1(ry * side)} C${f1(-rx - 4)},${f1(-ry * 0.95)} ${f1(-rx * 0.45)},${f1(-ry * vol)} ${f1(rx * 0.2)},${f1(-ry * (vol - 0.04))} C${f1(rx * 0.9)},${f1(-ry * (vol - 0.1))} ${f1(rx + 4)},${f1(-ry * 0.6)} ${f1(rx + 2)},${f1(ry * side)} L${f1(rx - 3)},${f1(ry * side)} C${f1(rx * 0.85)},${f1(-ry * 0.35)} ${f1(rx * 0.6)},${f1(-ry * hl)} ${f1(rx * 0.1)},${f1(-ry * hl)} C${f1(-rx * 0.4)},${f1(-ry * hl)} ${f1(-rx * 0.85)},${f1(-ry * 0.4)} ${f1(-rx + 3)},${f1(ry * side)}Z" fill="${c}" ${st}/>`;
  switch (sp.hair) {
    case 'bruce': return part ? cap(0.6, 1.16, -0.05) + `<path d="M${f1(-rx * 0.2)},${f1(-ry * 0.62)} C${f1(rx * 0.3)},${f1(-ry * 0.82)} ${f1(rx * 0.7)},${f1(-ry * 0.7)} ${f1(rx * 0.85)},${f1(-ry * 0.42)}" stroke="#3A3440" stroke-width="${f1(sw * 1.2)}" fill="none" opacity="0.8"/>` : '';
    case 'kid': return part ? cap(0.48, 1.14, 0) + `<path d="M${f1(-rx * 0.8)},${f1(-ry * 0.45)} l${f1(rx * 0.2)},${f1(ry * 0.14)} l${f1(rx * 0.12)},${f1(-ry * 0.12)} l${f1(rx * 0.2)},${f1(ry * 0.16)} l${f1(rx * 0.14)},${f1(-ry * 0.16)} l${f1(rx * 0.22)},${f1(ry * 0.12)} l${f1(rx * 0.18)},${f1(-ry * 0.2)}" fill="${c}" stroke="${c}" stroke-width="${f1(sw * 2)}"/>` : '';
    case 'teen': return part ? cap(0.5, 1.15, 0) + `<path d="M${f1(-rx * 0.9)},${f1(-ry * 0.3)} C${f1(-rx * 0.5)},${f1(-ry * 0.65)} ${f1(rx * 0.2)},${f1(-ry * 0.5)} ${f1(rx * 0.6)},${f1(-ry * 0.25)} C${f1(rx * 0.3)},${f1(-ry * 0.7)} ${f1(-rx * 0.5)},${f1(-ry * 0.8)} ${f1(-rx * 0.9)},${f1(-ry * 0.3)}Z" fill="${c}" ${st}/>` : '';
    case 'alfred': return part ? `<path d="M${f1(-rx - 2)},${f1(ry * 0.05)} C${f1(-rx - 3)},${f1(-ry * 0.6)} ${f1(-rx * 0.6)},${f1(-ry * 0.95)} 0,${f1(-ry * 1.02)} C${f1(rx * 0.6)},${f1(-ry * 0.95)} ${f1(rx + 3)},${f1(-ry * 0.6)} ${f1(rx + 2)},${f1(ry * 0.05)} L${f1(rx - 3)},${f1(ry * 0.05)} C${f1(rx * 0.8)},${f1(-ry * 0.5)} ${f1(rx * 0.5)},${f1(-ry * 0.82)} 0,${f1(-ry * 0.86)} C${f1(-rx * 0.5)},${f1(-ry * 0.82)} ${f1(-rx * 0.8)},${f1(-ry * 0.5)} ${f1(-rx + 3)},${f1(ry * 0.05)}Z" fill="${c}" ${st}/>` : '';
    case 'thomas': return part ? cap(0.66, 1.1, -0.1) + `<path d="M${f1(-rx * 0.5)},${f1(-ry * 0.7)} Q0,${f1(-ry * 0.95)} ${f1(rx * 0.5)},${f1(-ry * 0.72)}" stroke="#6A4A36" stroke-width="${f1(sw)}" fill="none"/>` : '';
    case 'bun': return part ? cap(0.62, 1.1, 0.2) + `<path d="M${f1(-rx * 0.1)},${f1(-ry * 0.64)} C${f1(-rx * 0.6)},${f1(-ry * 0.6)} ${f1(-rx * 0.9)},${f1(-ry * 0.2)} ${f1(-rx * 0.95)},${f1(ry * 0.2)}" stroke="#7A4A34" stroke-width="${f1(sw)}" fill="none"/>`
      : `<circle cx="${f1(rx * 0.1)}" cy="${f1(-ry * 1.12)}" r="${f1(rx * 0.42)}" fill="${c}" ${st}/>`;
    case 'long': return part ? cap(0.6, 1.12, 0.3) : `<path d="M${f1(-rx - 6)},${f1(-ry * 0.3)} C${f1(-rx - 10)},${f1(ry * 0.6)} ${f1(-rx - 8)},${f1(ry * 1.3)} ${f1(-rx * 0.6)},${f1(ry * 1.45)} L${f1(rx * 0.6)},${f1(ry * 1.45)} C${f1(rx + 8)},${f1(ry * 1.3)} ${f1(rx + 10)},${f1(ry * 0.6)} ${f1(rx + 6)},${f1(-ry * 0.3)}Z" fill="${c}" ${st}/>`;
    case 'bob': return part ? cap(0.55, 1.12, 0.45) : `<path d="M${f1(-rx - 7)},${f1(-ry * 0.2)} L${f1(-rx - 8)},${f1(ry * 0.6)} L${f1(rx + 8)},${f1(ry * 0.6)} L${f1(rx + 7)},${f1(-ry * 0.2)}Z" fill="${c}" ${st}/>`;
    case 'gordon': return part ? cap(0.62, 1.1, -0.05) + (sp.gray ? `<path d="M${f1(-rx)},${f1(-ry * 0.2)} Q${f1(-rx * 0.9)},${f1(-ry * 0.7)} ${f1(-rx * 0.5)},${f1(-ry * 0.85)}" stroke="#D8D4CC" stroke-width="${f1(sw * 2)}" fill="none"/>` : '') : '';
    case 'joker': return part ? `<path d="M${f1(-rx - 4)},${f1(ry * 0.1)} C${f1(-rx - 8)},${f1(-ry * 1.1)} ${f1(rx * 0.3)},${f1(-ry * 1.35)} ${f1(rx + 6)},${f1(-ry * 0.5)} C${f1(rx + 8)},${f1(-ry * 0.2)} ${f1(rx + 4)},${f1(ry * 0.1)} ${f1(rx - 2)},${f1(ry * 0.1)} C${f1(rx * 0.7)},${f1(-ry * 0.4)} ${f1(rx * 0.2)},${f1(-ry * 0.72)} ${f1(-rx * 0.3)},${f1(-ry * 0.62)} C${f1(-rx * 0.7)},${f1(-ry * 0.5)} ${f1(-rx * 0.9)},${f1(-ry * 0.2)} ${f1(-rx + 2)},${f1(ry * 0.1)}Z" fill="${c}" ${st}/><path d="M${f1(-rx * 0.5)},${f1(-ry * 0.8)} C${f1(0)},${f1(-ry * 1.1)} ${f1(rx * 0.6)},${f1(-ry * 0.9)} ${f1(rx * 0.8)},${f1(-ry * 0.5)}" stroke="#2A7A36" stroke-width="${f1(sw * 1.4)}" fill="none"/>`
      : `<path d="M${f1(-rx - 4)},${f1(-ry * 0.5)} C${f1(-rx - 16)},${f1(ry * 0.3)} ${f1(-rx - 10)},${f1(ry * 0.8)} ${f1(-rx * 0.7)},${f1(ry * 0.75)} L${f1(rx * 0.7)},${f1(ry * 0.75)} C${f1(rx + 10)},${f1(ry * 0.8)} ${f1(rx + 16)},${f1(ry * 0.3)} ${f1(rx + 4)},${f1(-ry * 0.5)}Z" fill="${c}" ${st}/>`;
    case 'harvey': return part ? cap(0.62, 1.12, -0.05) + `<path d="M${f1(-rx * 0.5)},${f1(-ry * 0.64)} L${f1(-rx * 0.3)},${f1(-ry * 1.05)}" stroke="#B8903A" stroke-width="${f1(sw)}"/>` : '';
    case 'short': return part ? cap(0.62, 1.08, -0.1) : '';
    case 'buzz': return part ? cap(0.7, 1.04, -0.15) : '';
    case 'curly': return part ? cap(0.55, 1.2, 0.05) + [-0.6, -0.2, 0.2, 0.6].map(k => `<circle cx="${f1(rx * k)}" cy="${f1(-ry * 0.95)}" r="${f1(rx * 0.22)}" fill="${c}" ${st}/>`).join('') : '';
    case 'beanie': return part ? `<path d="M${f1(-rx - 3)},${f1(-ry * 0.3)} C${f1(-rx - 4)},${f1(-ry * 1.15)} ${f1(rx + 4)},${f1(-ry * 1.15)} ${f1(rx + 3)},${f1(-ry * 0.3)}Z" fill="${sp.hatCol || '#7A2A2A'}" ${st}/><path d="M${f1(-rx - 4)},${f1(-ry * 0.3)} H${f1(rx + 4)} V${f1(-ry * 0.5)} H${f1(-rx - 4)}Z" fill="${sp.hatCol || '#7A2A2A'}" ${st}/>` : '';
    case 'cap': return part ? `<path d="M${f1(-rx - 2)},${f1(-ry * 0.35)} C${f1(-rx - 2)},${f1(-ry * 1.1)} ${f1(rx + 2)},${f1(-ry * 1.1)} ${f1(rx + 2)},${f1(-ry * 0.35)}Z" fill="${sp.hatCol || '#2A2A30'}" ${st}/><path d="M${f1(-rx * 0.9)},${f1(-ry * 0.35)} Q0,${f1(-ry * 0.2)} ${f1(rx * 1.5)},${f1(-ry * 0.4)} Q0,${f1(-ry * 0.5)} ${f1(-rx * 0.9)},${f1(-ry * 0.35)}Z" fill="${sp.hatCol || '#2A2A30'}" ${st}/>` : '';
    case 'police': return part ? `<path d="M${f1(-rx - 4)},${f1(-ry * 0.45)} L${f1(-rx - 8)},${f1(-ry * 1.05)} Q0,${f1(-ry * 1.3)} ${f1(rx + 8)},${f1(-ry * 1.05)} L${f1(rx + 4)},${f1(-ry * 0.45)}Z" fill="#1E2C4E" ${st}/><path d="M${f1(-rx - 5)},${f1(-ry * 0.45)} H${f1(rx + 5)} L${f1(rx * 0.8)},${f1(-ry * 0.3)} H${f1(-rx * 0.8)}Z" fill="#111827" ${st}/><circle cx="0" cy="${f1(-ry * 0.8)}" r="${f1(rx * 0.16)}" fill="#E0B640" ${st}/>` : '';
    case 'monk': return part ? `<path d="M${f1(-rx - 1)},${f1(-ry * 0.05)} C${f1(-rx - 2)},${f1(-ry * 0.3)} ${f1(-rx)},${f1(-ry * 0.45)} ${f1(-rx * 0.9)},${f1(-ry * 0.5)} L${f1(-rx * 0.78)},${f1(-ry * 0.05)}Z M${f1(rx + 1)},${f1(-ry * 0.05)} C${f1(rx + 2)},${f1(-ry * 0.3)} ${f1(rx)},${f1(-ry * 0.45)} ${f1(rx * 0.9)},${f1(-ry * 0.5)} L${f1(rx * 0.78)},${f1(-ry * 0.05)}Z" fill="${c}"/><ellipse cx="${f1(-rx * 0.3)}" cy="${f1(-ry * 0.75)}" rx="${f1(rx * 0.25)}" ry="${f1(ry * 0.08)}" fill="#fff" opacity="0.35"/>` : '';
    case 'tymaq': return part ? `<path d="M${f1(-rx - 14)},${f1(ry * 0.5)} C${f1(-rx - 18)},${f1(-ry * 0.2)} ${f1(-rx - 8)},${f1(-ry * 0.9)} ${f1(-rx * 0.6)},${f1(-ry * 0.95)} L${f1(rx * 0.6)},${f1(-ry * 0.95)} C${f1(rx + 8)},${f1(-ry * 0.9)} ${f1(rx + 18)},${f1(-ry * 0.2)} ${f1(rx + 14)},${f1(ry * 0.5)} L${f1(rx + 2)},${f1(ry * 0.4)} L${f1(rx - 2)},${f1(-ry * 0.45)} L${f1(-rx + 2)},${f1(-ry * 0.45)} L${f1(-rx - 2)},${f1(ry * 0.4)}Z" fill="#8A5A34" ${st}/><path d="M${f1(-rx * 0.62)},${f1(-ry * 0.9)} C${f1(-rx * 0.6)},${f1(-ry * 1.6)} ${f1(rx * 0.6)},${f1(-ry * 1.6)} ${f1(rx * 0.62)},${f1(-ry * 0.9)}Z" fill="#B3262E" ${st}/><path d="M${f1(-rx * 0.4)},${f1(-ry * 1.2)} q${f1(rx * 0.2)},${f1(-ry * 0.12)} ${f1(rx * 0.4)},0 q${f1(rx * 0.2)},${f1(ry * 0.12)} ${f1(rx * 0.4)},0" stroke="#E0B640" stroke-width="${f1(sw * 1.2)}" fill="none"/>` + [-0.8, -0.4, 0, 0.4, 0.8].map(k => `<path d="M${f1(rx * k)},${f1(-ry * 0.93)} l${f1(rx * 0.06)},${f1(-ry * 0.1)}" stroke="#B8875A" stroke-width="${f1(sw)}"/>`).join('') : '';
    case 'cat': return part ? `<path d="M${f1(-rx - 4)},${f1(ry * 0.5)} C${f1(-rx - 6)},${f1(-ry * 0.6)} ${f1(-rx * 0.7)},${f1(-ry * 1.05)} ${f1(-rx * 0.45)},${f1(-ry * 1.05)} L${f1(-rx * 0.62)},${f1(-ry * 1.5)} L${f1(-rx * 0.15)},${f1(-ry * 1.1)} L${f1(rx * 0.15)},${f1(-ry * 1.1)} L${f1(rx * 0.62)},${f1(-ry * 1.5)} L${f1(rx * 0.45)},${f1(-ry * 1.05)} C${f1(rx * 0.7)},${f1(-ry * 1.05)} ${f1(rx + 6)},${f1(-ry * 0.6)} ${f1(rx + 4)},${f1(ry * 0.5)} L${f1(rx * 0.75)},${f1(ry * 0.45)} C${f1(rx * 0.85)},${f1(-ry * 0.1)} ${f1(rx * 0.6)},${f1(-ry * 0.52)} 0,${f1(-ry * 0.5)} C${f1(-rx * 0.6)},${f1(-ry * 0.52)} ${f1(-rx * 0.85)},${f1(-ry * 0.1)} ${f1(-rx * 0.75)},${f1(ry * 0.45)}Z" fill="#1E1B28" ${st}/><path d="M${f1(-rx * 0.38)},${f1(-ry * 1.08)} L${f1(-rx * 0.52)},${f1(-ry * 1.35)} M${f1(rx * 0.38)},${f1(-ry * 1.08)} L${f1(rx * 0.52)},${f1(-ry * 1.35)}" stroke="#4A4060" stroke-width="${f1(sw)}"/>` : '';
  }
  return '';
}
function faceExtras(sp, expr, t, o) {
  const { rx, ry } = sp, sw = o.sw; let s = '';
  if (sp.cheek && !sp.cowl) s += `<ellipse cx="${f1(-rx * 0.55)}" cy="${f1(ry * 0.33)}" rx="${f1(rx * 0.16)}" ry="${f1(rx * 0.09)}" fill="#E88A80" opacity="0.4"/><ellipse cx="${f1(rx * 0.55)}" cy="${f1(ry * 0.33)}" rx="${f1(rx * 0.16)}" ry="${f1(rx * 0.09)}" fill="#E88A80" opacity="0.4"/>`;
  if (sp.stubble) s += `<path d="M${f1(-rx * 0.85)},${f1(ry * 0.25)} C${f1(-rx * 0.7)},${f1(ry * 0.95)} ${f1(rx * 0.7)},${f1(ry * 0.95)} ${f1(rx * 0.85)},${f1(ry * 0.25)} C${f1(rx * 0.5)},${f1(ry * 0.55)} ${f1(-rx * 0.5)},${f1(ry * 0.55)} ${f1(-rx * 0.85)},${f1(ry * 0.25)}Z" fill="#3A3040" opacity="0.28"/>`;
  if (sp.mustache) { const th = sp.mustache === 'thin' ? 0.6 : sp.mustache === 'thick' ? 1.5 : 1, mc = sp.mustCol || sp.hairCol;
    s += `<path d="M${f1(-rx * 0.42)},${f1(ry * 0.56)} C${f1(-rx * 0.3)},${f1(ry * (0.4 - 0.06 * th))} ${f1(-rx * 0.1)},${f1(ry * 0.4)} 0,${f1(ry * 0.47)} C${f1(rx * 0.1)},${f1(ry * 0.4)} ${f1(rx * 0.3)},${f1(ry * (0.4 - 0.06 * th))} ${f1(rx * 0.42)},${f1(ry * 0.56)} C${f1(rx * 0.25)},${f1(ry * 0.5)} ${f1(-rx * 0.25)},${f1(ry * 0.5)} ${f1(-rx * 0.42)},${f1(ry * 0.56)}Z" fill="${mc}" stroke="${OL}" stroke-width="${f1(sw * 0.7)}"/>`; }
  if (sp.beard === 'long') s += `<path d="M${f1(-rx * 0.8)},${f1(ry * 0.3)} C${f1(-rx * 0.8)},${f1(ry * 1.4)} ${f1(-rx * 0.2)},${f1(ry * 2.1)} 0,${f1(ry * 2.2)} C${f1(rx * 0.2)},${f1(ry * 2.1)} ${f1(rx * 0.8)},${f1(ry * 1.4)} ${f1(rx * 0.8)},${f1(ry * 0.3)} C${f1(rx * 0.5)},${f1(ry * 0.75)} ${f1(-rx * 0.5)},${f1(ry * 0.75)} ${f1(-rx * 0.8)},${f1(ry * 0.3)}Z" fill="${sp.beardCol || '#ECECEC'}" stroke="${OL}" stroke-width="${sw}"/><path d="M${f1(-rx * 0.4)},${f1(ry * 0.55)} C${f1(-rx * 0.2)},${f1(ry * 0.42)} ${f1(rx * 0.2)},${f1(ry * 0.42)} ${f1(rx * 0.4)},${f1(ry * 0.55)}" stroke="${sp.beardCol || '#ECECEC'}" stroke-width="${f1(sw * 3)}" fill="none"/>`;
  if (sp.beard === 'short') s += `<path d="M${f1(-rx * 0.92)},${f1(ry * 0.1)} C${f1(-rx * 0.85)},${f1(ry * 1.15)} ${f1(rx * 0.85)},${f1(ry * 1.15)} ${f1(rx * 0.92)},${f1(ry * 0.1)} C${f1(rx * 0.5)},${f1(ry * 0.5)} ${f1(-rx * 0.5)},${f1(ry * 0.5)} ${f1(-rx * 0.92)},${f1(ry * 0.1)}Z" fill="${sp.beardCol || '#ECECEC'}" stroke="${OL}" stroke-width="${sw}"/>`;
  if (sp.glasses) s += `<g fill="#fff" fill-opacity="0.18" stroke="#3A3020" stroke-width="${f1(sw * 1.1)}"><rect x="${f1(-rx * 0.66)}" y="${f1(-ry * 0.08)}" width="${f1(rx * 0.56)}" height="${f1(ry * 0.3)}" rx="${f1(rx * 0.08)}"/><rect x="${f1(rx * 0.1)}" y="${f1(-ry * 0.08)}" width="${f1(rx * 0.56)}" height="${f1(ry * 0.3)}" rx="${f1(rx * 0.08)}"/><path d="M${f1(-rx * 0.1)},${f1(ry * 0.02)} H${f1(rx * 0.1)}" fill="none"/></g>`;
  if (sp.domino) s += `<path d="M${f1(-rx * 0.85)},${f1(-ry * 0.02)} C${f1(-rx * 0.7)},${f1(-ry * 0.32)} ${f1(-rx * 0.15)},${f1(-ry * 0.28)} 0,${f1(-ry * 0.12)} C${f1(rx * 0.15)},${f1(-ry * 0.28)} ${f1(rx * 0.7)},${f1(-ry * 0.32)} ${f1(rx * 0.85)},${f1(-ry * 0.02)} C${f1(rx * 0.7)},${f1(ry * 0.3)} ${f1(rx * 0.15)},${f1(ry * 0.25)} 0,${f1(ry * 0.12)} C${f1(-rx * 0.15)},${f1(ry * 0.25)} ${f1(-rx * 0.7)},${f1(ry * 0.3)} ${f1(-rx * 0.85)},${f1(-ry * 0.02)}Z" fill="#14141A" stroke="${OL}" stroke-width="${sw}"/>` + [-1, 1].map(sg => `<ellipse cx="${f1(sg * rx * 0.38)}" cy="${f1(ry * 0.05)}" rx="${f1(rx * 0.17)}" ry="${f1(rx * 0.1)}" fill="#F4F6FF" stroke="${OL}" stroke-width="${f1(sw * 0.8)}"/>`).join('');
  if (sp.goggles) s += `<path d="M${f1(-rx * 0.85)},${f1(-ry * 0.05)} C${f1(-rx * 0.7)},${f1(-ry * 0.3)} ${f1(rx * 0.7)},${f1(-ry * 0.3)} ${f1(rx * 0.85)},${f1(-ry * 0.05)} C${f1(rx * 0.7)},${f1(ry * 0.28)} ${f1(-rx * 0.7)},${f1(ry * 0.28)} ${f1(-rx * 0.85)},${f1(-ry * 0.05)}Z" fill="#1E1B28" stroke="${OL}" stroke-width="${sw}"/>` + [-1, 1].map(sg => `<ellipse cx="${f1(sg * rx * 0.4)}" cy="${f1(ry * 0.02)}" rx="${f1(rx * 0.2)}" ry="${f1(rx * 0.13)}" fill="#5A4A8A" stroke="#8A7AC0" stroke-width="${f1(sw * 0.8)}"/><path d="M${f1(sg * rx * 0.4 - rx * 0.1)},${f1(-ry * 0.02)} l${f1(rx * 0.08)},${f1(-rx * 0.05)}" stroke="#E0D8FF" stroke-width="${f1(sw * 1.2)}" stroke-linecap="round"/>`).join('');
  if (sp.clothMask) s += `<path d="M${f1(-rx - 1)},${f1(ry * 0.22)} C${f1(-rx * 0.5)},${f1(ry * 0.12)} ${f1(rx * 0.5)},${f1(ry * 0.12)} ${f1(rx + 1)},${f1(ry * 0.22)} C${f1(rx * 0.8)},${f1(ry * 0.9)} ${f1(-rx * 0.8)},${f1(ry * 0.9)} ${f1(-rx - 1)},${f1(ry * 0.22)}Z" fill="#1A1A20" stroke="${OL}" stroke-width="${sw}"/>`;
  if (sp.baneMask) s += `<path d="M${f1(-rx * 0.85)},${f1(ry * 0.22)} L${f1(rx * 0.85)},${f1(ry * 0.22)} L${f1(rx * 0.6)},${f1(ry * 0.95)} L${f1(-rx * 0.6)},${f1(ry * 0.95)}Z" fill="#4A4E58" stroke="${OL}" stroke-width="${sw}"/>` + [-0.45, -0.15, 0.15, 0.45].map(k => `<path d="M${f1(rx * k)},${f1(ry * 0.3)} V${f1(ry * 0.88)}" stroke="#2A2C34" stroke-width="${f1(sw * 1.6)}"/>`).join('') + `<path d="M${f1(-rx * 0.85)},${f1(ry * 0.3)} L${f1(-rx - 4)},${f1(-ry * 0.2)} M${f1(rx * 0.85)},${f1(ry * 0.3)} L${f1(rx + 4)},${f1(-ry * 0.2)}" stroke="#2A2C34" stroke-width="${f1(sw * 2.2)}"/><circle cx="${f1(rx * 0.75)}" cy="${f1(ry * 0.75)}" r="${f1(rx * 0.14)}" fill="#7A8A3A" stroke="${OL}" stroke-width="${sw}"/>`;
  if (sp.scar) s += `<path d="M${f1(rx * 0.02)},${f1(-ry * 1.0)} C${f1(rx * 0.1)},${f1(-ry * 0.4)} ${f1(-rx * 0.05)},${f1(ry * 0.3)} ${f1(rx * 0.05)},${f1(ry * 1.0)} L${f1(rx * 0.6)},${f1(ry * 0.85)} C${f1(rx * 1.05)},${f1(ry * 0.3)} ${f1(rx * 1.05)},${f1(-ry * 0.6)} ${f1(rx * 0.5)},${f1(-ry * 0.95)}Z" fill="#9A5A7A" opacity="0.92"/><circle cx="${f1(rx * 0.38)}" cy="${f1(ry * 0.06)}" r="${f1(rx * 0.2)}" fill="#F6E04A" stroke="${OL}" stroke-width="${sw}"/><circle cx="${f1(rx * 0.38)}" cy="${f1(ry * 0.06)}" r="${f1(rx * 0.07)}" fill="#C8202F"/><path d="M${f1(rx * 0.15)},${f1(ry * 0.6)} L${f1(rx * 0.6)},${f1(ry * 0.6)}" stroke="#F4F0E8" stroke-width="${f1(sw * 2.5)}" stroke-dasharray="${f1(sw * 1.5)},${f1(sw)}"/>`;
  if (sp.bandage) s += `<path d="M${f1(-rx - 2)},${f1(-ry * 0.5)} Q0,${f1(-ry * 0.72)} ${f1(rx + 2)},${f1(-ry * 0.5)} L${f1(rx + 2)},${f1(-ry * 0.3)} Q0,${f1(-ry * 0.52)} ${f1(-rx - 2)},${f1(-ry * 0.3)}Z" fill="#F4F2EC" stroke="${OL}" stroke-width="${sw}"/><g transform="translate(${f1(rx * 0.55)},${f1(ry * 0.35)}) rotate(-25)"><rect x="${f1(-rx * 0.22)}" y="${f1(-ry * 0.08)}" width="${f1(rx * 0.44)}" height="${f1(ry * 0.16)}" rx="${f1(ry * 0.05)}" fill="#E8C49A" stroke="${OL}" stroke-width="${f1(sw * 0.8)}"/></g><path d="M${f1(-rx * 0.6)},${f1(ry * 0.4)} l${f1(rx * 0.12)},${f1(ry * 0.1)}" stroke="#B5444A" stroke-width="${f1(sw * 1.2)}" stroke-linecap="round"/>`;
  // слёзы / пот
  if (expr === 'cry') { const ph = (t * 1.4) % 1; for (const sg of [-1, 1]) s += `<path d="M${f1(sg * rx * 0.42)},${f1(ry * 0.14)} Q${f1(sg * rx * 0.46)},${f1(ry * 0.5)} ${f1(sg * rx * 0.44)},${f1(ry * 0.75)}" stroke="#7EC8F0" stroke-width="${f1(rx * 0.09)}" fill="none" stroke-linecap="round" opacity="0.85"/><circle cx="${f1(sg * rx * 0.44)}" cy="${f1(ry * (0.75 + ph * 0.5))}" r="${f1(rx * 0.06)}" fill="#7EC8F0" opacity="${f1(1 - ph)}"/>`; }
  if (expr === 'sweat') { const dy = (t * 30) % 26; s += `<path transform="translate(${f1(rx * 0.95)},${f1(-ry * 0.5 + dy)}) scale(${f1(rx / 40)})" d="M0,-12 Q8,0 5,6 A6,6 0 1 1 -5,6 Q-8,0 0,-12Z" fill="#9AD8F5" stroke="${OL}" stroke-width="2"/>`; }
  return s;
}
function helmet(sp, sw) {
  const { rx, ry } = sp;
  return `<path d="M${f1(-rx - 9)},${f1(ry * 0.55)} C${f1(-rx - 12)},${f1(-ry * 1.25)} ${f1(rx + 12)},${f1(-ry * 1.25)} ${f1(rx + 9)},${f1(ry * 0.55)} Q${f1(rx * 0.6)},${f1(ry * 1.08)} 0,${f1(ry * 1.08)} Q${f1(-rx * 0.6)},${f1(ry * 1.08)} ${f1(-rx - 9)},${f1(ry * 0.55)}Z" fill="#C8202F" stroke="${OL}" stroke-width="${sw}"/>
    <path d="M${f1(-rx * 0.82)},${f1(-ry * 0.12)} Q0,${f1(-ry * 0.3)} ${f1(rx * 0.82)},${f1(-ry * 0.12)} L${f1(rx * 0.74)},${f1(ry * 0.3)} Q0,${f1(ry * 0.18)} ${f1(-rx * 0.74)},${f1(ry * 0.3)}Z" fill="#1A0A12" stroke="${OL}" stroke-width="${sw}"/>
    <path d="M${f1(-rx * 0.6)},${f1(-ry * 0.08)} L${f1(-rx * 0.3)},${f1(-ry * 0.12)}" stroke="#FF8A8A" stroke-width="${f1(sw * 2)}" stroke-linecap="round" opacity="0.6"/>
    <path d="M${f1(-rx * 0.5)},${f1(-ry * 0.75)} Q${f1(-rx * 0.1)},${f1(-ry * 0.98)} ${f1(rx * 0.3)},${f1(-ry * 0.88)}" stroke="#FF9A9A" stroke-width="${f1(sw * 3)}" fill="none" stroke-linecap="round" opacity="0.5"/>`;
}
function head(sp, expr, t, o) {
  const { rx, ry } = sp, sw = o.sw; sp._sw = sw;
  const shape = `M${f1(-rx)},${f1(-ry * 0.15)} C${f1(-rx)},${f1(-ry * 0.85)} ${f1(-rx * 0.55)},${f1(-ry)} 0,${f1(-ry)} C${f1(rx * 0.55)},${f1(-ry)} ${f1(rx)},${f1(-ry * 0.85)} ${f1(rx)},${f1(-ry * 0.15)} C${f1(rx)},${f1(ry * 0.42)} ${f1(rx * (sp.fem ? 0.5 : 0.62))},${f1(ry * 0.92)} 0,${f1(ry)} C${f1(-rx * (sp.fem ? 0.5 : 0.62))},${f1(ry * 0.92)} ${f1(-rx)},${f1(ry * 0.42)} ${f1(-rx)},${f1(-ry * 0.15)}Z`;
  let s = hair(sp, 0);
  const ears = sp.cowl || sp.hair === 'cat' || sp.hair === 'tymaq' ? '' : `<ellipse cx="${f1(-rx)}" cy="${f1(ry * 0.08)}" rx="${f1(rx * 0.14)}" ry="${f1(ry * 0.2)}" fill="${sp.skin}" stroke="${OL}" stroke-width="${sw}"/><ellipse cx="${f1(rx)}" cy="${f1(ry * 0.08)}" rx="${f1(rx * 0.14)}" ry="${f1(ry * 0.2)}" fill="${sp.skin}" stroke="${OL}" stroke-width="${sw}"/>`;
  s += ears + `<path d="${shape}" fill="${sp.skin}" stroke="${OL}" stroke-width="${sw}"/>`;
  s += `<path d="M${f1(-rx * 0.9)},${f1(ry * 0.35)} C${f1(-rx * 0.6)},${f1(ry * 0.95)} ${f1(rx * 0.6)},${f1(ry * 0.95)} ${f1(rx * 0.9)},${f1(ry * 0.35)} C${f1(rx * 0.55)},${f1(ry * 1.02)} ${f1(-rx * 0.55)},${f1(ry * 1.02)} ${f1(-rx * 0.9)},${f1(ry * 0.35)}Z" fill="#000" opacity="0.06"/>`;
  if (sp.cowl) { // маска летучей мыши: закрывает голову до кончика носа, уши короткие и широкие (своя форма)
    s += `<path d="M${f1(-rx - 3)},${f1(ry * 0.9)} L${f1(-rx - 4)},${f1(-ry * 0.3)} C${f1(-rx - 4)},${f1(-ry * 0.85)} ${f1(-rx * 0.8)},${f1(-ry * 1.0)} ${f1(-rx * 0.62)},${f1(-ry * 1.02)} L${f1(-rx * 0.75)},${f1(-ry * 1.42)} L${f1(-rx * 0.3)},${f1(-ry * 1.04)} L${f1(rx * 0.3)},${f1(-ry * 1.04)} L${f1(rx * 0.75)},${f1(-ry * 1.42)} L${f1(rx * 0.62)},${f1(-ry * 1.02)} C${f1(rx * 0.8)},${f1(-ry * 1.0)} ${f1(rx + 4)},${f1(-ry * 0.85)} ${f1(rx + 4)},${f1(-ry * 0.3)} L${f1(rx + 3)},${f1(ry * 0.9)} L${f1(rx * 0.78)},${f1(ry * 0.92)} C${f1(rx * 0.72)},${f1(ry * 0.5)} ${f1(rx * 0.55)},${f1(ry * 0.3)} ${f1(rx * 0.12)},${f1(ry * 0.33)} L0,${f1(ry * 0.36)} L${f1(-rx * 0.12)},${f1(ry * 0.33)} C${f1(-rx * 0.55)},${f1(ry * 0.3)} ${f1(-rx * 0.72)},${f1(ry * 0.5)} ${f1(-rx * 0.78)},${f1(ry * 0.92)}Z" fill="${sp.cowl}" stroke="${OL}" stroke-width="${sw}" stroke-linejoin="round"/>
      <path d="M${f1(-rx * 0.55)},${f1(-ry * 0.75)} Q0,${f1(-ry * 0.95)} ${f1(rx * 0.55)},${f1(-ry * 0.75)}" stroke="#4A5266" stroke-width="${f1(sw * 1.4)}" fill="none" opacity="0.6"/>`;
  }
  // нос
  if (!sp.cowl && !sp.baneMask) s += `<path d="M${f1(rx * 0.02)},${f1(ry * 0.1)} Q${f1(-rx * 0.1)},${f1(ry * 0.32)} ${f1(-rx * 0.04)},${f1(ry * 0.38)} Q${f1(rx * 0.06)},${f1(ry * 0.42)} ${f1(rx * 0.13)},${f1(ry * 0.36)}" stroke="${sp.noseCol || SKINSH}" stroke-width="${f1(sw * 1.1)}" fill="none" stroke-linecap="round"/>`;
  s += eyes(sp, expr, t, o) + brows(sp, expr, o) + mouth(sp, expr, t, o) + faceExtras(sp, expr, t, o) + hair(sp, 1);
  if (sp.helm) s += helmet(sp, sw); // красный купол-шлем без лица (свой дизайн)
  return s;
}

// ================= ТЕЛО =================
const BUILD = {
  m: { leg: 274, torso: 172, neck: 20, rx: 37, ry: 49, shw: 60, hip: 44, aw: 25, lw: 29, hr: 13 },
  f: { leg: 268, torso: 160, neck: 22, rx: 34, ry: 46, shw: 48, hip: 46, aw: 20, lw: 24, hr: 11, fem: 1 },
  big: { leg: 300, torso: 215, neck: 12, rx: 41, ry: 50, shw: 102, hip: 64, aw: 46, lw: 46, hr: 22 },
  kid: { leg: 168, torso: 118, neck: 12, rx: 35, ry: 46, shw: 39, hip: 31, aw: 17, lw: 20, hr: 10, kid: 1 },
  teen: { leg: 250, torso: 150, neck: 17, rx: 36, ry: 48, shw: 52, hip: 40, aw: 22, lw: 26, hr: 12 },
};
const THUG = [
  { hair: 'beanie', hatCol: '#7A2A2A', top: '#3A3A44', pants: '#2A3448', stubble: 1 },
  { hair: 'cap', hatCol: '#2A2A30', top: '#5A3A2A', pants: '#2E2E36', stubble: 1 },
  { hair: 'buzz', hairCol: '#2A2420', top: '#2E4A3A', pants: '#2A2A32', stubble: 1 },
  { hair: 'beanie', hatCol: '#3A4A6A', top: '#6A2E2E', pants: '#2A2A30' },
  { hair: 'short', hairCol: '#4A3022', top: '#4A4A56', pants: '#22262E', stubble: 1, beard: 'short', beardCol: '#3A2A20' },
];
const CIV = [
  { build: 'f', hair: 'long', hairCol: '#3A2418', top: '#C8553D', pants: '#2E3A56', lips: '#C0444F' },
  { hair: 'short', hairCol: '#2A2018', top: '#3E6EA8', pants: '#3A3A44' },
  { build: 'f', hair: 'bob', hairCol: '#1E1B22', top: '#2E9E8F', pants: '#3A3A44', lips: '#B5444F' },
  { hair: 'curly', hairCol: '#3A2A20', top: '#D9A33A', pants: '#2E3240' },
  { build: 'f', hair: 'bun', hairCol: '#6B4226', top: '#7B5EA8', pants: '#2E3240', lips: '#C0444F' },
  { hair: 'buzz', hairCol: '#1E1B22', top: '#5A8A5A', pants: '#2E3240', stubble: 1 },
];
function castSpec(code, outfit, seed, ctx) {
  const S = { build: 'm', skin: SKIN, eye: '#4A3020', hair: 'short', hairCol: '#2A2018', top: '#4A5060', pants: '#2E3240', shoes: '#1E1E24' };
  const scene = ctx.scene || '';
  switch (code) {
    case 'h': Object.assign(S, { hair: 'bruce', hairCol: '#17151C', eye: '#3A4E78' });
      switch (outfit || 'suit') {
        case 'kid': Object.assign(S, { build: 'kid', hair: 'kid', top: '#24406E', collar: '#F4F4F4', pants: '#5A5A66', shorts: 1, socks: '#ECECEC', cheek: 1 }); break;
        case 'teen': Object.assign(S, { build: 'teen', hair: 'teen', top: '#2F5A4A', collar: '#E8E8EC', pants: '#2E3240' }); break;
        case 'gi': Object.assign(S, { top: '#E6E0D2', gi: '#1E1E24', pants: '#E6E0D2', shoes: 'bare', stubble: scene === 'mountain' || scene === 'altai' ? 1 : 0 }); break;
        case 'gala': Object.assign(S, { coat: 'tux', top: '#121218', shirt: '#FAFAFA', tie: 'bow', tieCol: '#121218', pants: '#121218' }); break;
        case 'hood': Object.assign(S, { top: '#18181E', hood: 1, pants: '#18181E', clothMask: 1, gloves: '#18181E' }); break;
        case 'bat': Object.assign(S, { bat: 1, cowl: '#20242F', top: '#2B3140', pants: '#2B3140', gloves: '#111319', shoes: '#111319', cape: '#101219', capeIn: '#1C2030', belt: '#C9962E' }); break;
        default: Object.assign(S, { coat: 'suit', top: '#1E2433', shirt: '#F4F4F4', tie: '#3A4A7A', pants: '#1E2433' });
      }
      break;
    case 'a': Object.assign(S, { hair: 'alfred', hairCol: '#CFCFD6', mustache: 'thin', mustCol: '#BDBDC6', coat: 'tail', top: '#1C1C24', shirt: '#F6F6F6', tie: 'bow', tieCol: '#1C1C24', vest: '#5A5E6A', pants: '#2A2A32', eye: '#5A6A7A', old: 1 }); break;
    case 'f': Object.assign(S, { hair: 'thomas', hairCol: '#4A3022', mustache: 'full', coat: scene === 'hospital' ? 'lab' : 'suit', top: '#555A6A', shirt: '#F6F6F6', tie: '#7A2E3A', pants: '#4A4F5C' }); break;
    case 'm': Object.assign(S, { build: 'f', hair: 'bun', hairCol: '#5A3524', dress: '#7A2338', pearls: 1, lips: '#C0444F', cheek: 1, top: '#7A2338' }); break;
    case 'g': Object.assign(S, { hair: 'gordon', hairCol: outfit === 'young' ? '#B8683A' : '#A86A44', gray: outfit !== 'young', glasses: outfit !== 'young', mustache: 'thick', coat: 'trench', top: '#B59A6A', shirt: '#F0F0F0', tie: '#4A3A2A', pants: '#4A4A52' }); break;
    case 'j': Object.assign(S, { skin: '#F4F4F0', noseCol: '#D8D8D0', hair: 'joker', hairCol: '#3FA34D', coat: 'suit', top: '#5B2C83', shirt: '#E8862A', tie: '#3FA34D', pants: '#5B2C83', lips: '#C8202F', grin: 1, eye: '#2E7A3A', browCol: '#2E7A3A' }); break;
    case 'r': Object.assign(S, { build: 'kid', hair: 'kid', hairCol: '#1A171E', cheek: 1 });
      if (outfit === 'robin') Object.assign(S, { build: 'teen', hair: 'teen', top: '#C8343A', sleeve: '#2F7A4A', pants: '#24402E', cape: '#E3A92E', capeIn: '#C88A1E', domino: 1, gloves: '#2F7A4A', shoes: '#1A1A20', robin: 1, belt: '#E3A92E' });
      else Object.assign(S, { top: '#C8343A', pants: '#2E3A56' });
      break;
    case 'c': Object.assign(S, { build: 'f', hair: 'cat', top: '#221E2C', pants: '#221E2C', goggles: 1, lips: '#B02A3A', gloves: '#221E2C', shoes: '#16141C', catsuit: 1 }); break;
    case 'd': Object.assign(S, { hair: 'harvey', hairCol: '#D9B25A', coat: 'suit', top: '#7A8290', shirt: '#F6F6F6', tie: '#8A2A2A', pants: '#6A7280', eye: '#3A5A7A' });
      if (outfit === 'two') Object.assign(S, { split: '#1E1E24', top: '#E2E2E6', pants: '#E2E2E6', scar: 1, tie: '#1E1E24' });
      break;
    case 'b': Object.assign(S, { build: 'big', skin: '#D9AC88', hair: 'buzz', hairCol: '#2A2420', baneMask: 1, top: '#3A4636', pants: '#2A2C32', bareArms: 1, tubes: 1, belt: '#4A3A2A', shoes: '#1A1A20', eye: '#3A2A1A' }); break;
    case 'u': Object.assign(S, { hair: 'monk', hairCol: '#E8E8E8', browCol: '#E8E8E8', beard: 'long', robe: '#5A5E6E', top: '#5A5E6E', pants: '#4A4E5C', old: 1, shoes: '#3A3024', skin: '#E6BE98' }); break;
    case 'e': Object.assign(S, { hair: 'tymaq', beard: 'long', beardCol: '#F2F2F2', browCol: '#E0E0E0', coat: 'chapan', top: '#264A8A', trim: '#E0B640', pants: '#3A2A20', shoes: '#4A2E1E', old: 1, skin: '#E2B48C', eagle: 1 }); break;
    case 'x': Object.assign(S, THUG[seed % THUG.length]); if (outfit === 'helm') { S.helm = 1; S.top = '#3A3A44'; S.pants = '#2A2A30'; S.beard = 0; } break;
    case 'p': Object.assign(S, { hair: 'police', top: '#22335A', pants: '#1E2C4E', badge: 1, mustache: seed % 2 ? 'full' : 0, hairCol: '#3A2A20' }); break;
    case 'k': Object.assign(S, CIV[seed % CIV.length]);
      if (scene === 'funeral') Object.assign(S, { top: '#1C1C22', pants: '#1C1C22', dress: S.build === 'f' ? '#1C1C22' : 0 });
      if (scene === 'gala') Object.assign(S, S.build === 'f' ? { dress: ['#B5304A', '#2E6E9E', '#C89A2E'][seed % 3], top: ['#B5304A', '#2E6E9E', '#C89A2E'][seed % 3] } : { coat: 'tux', top: '#16161C', shirt: '#fff', tie: 'bow', tieCol: '#16161C', pants: '#16161C' });
      if (scene === 'circus' || scene === 'city') S.cheek = 1;
      if (seed % 7 === 3) Object.assign(S, { build: 'kid', hair: 'kid', cheek: 1 });
      break;
  }
  Object.assign(S, BUILD[S.build]);
  if (ctx.flags && ctx.flags.includes('bandage') && code === 'h') S.bandage = 1;
  return S;
}

// позы рук. Возвращает {E, Hd} для руки sg (-1 левая на экране, +1 правая); dir — куда «смотрит» персонаж
function armPose(sp, pose, sg, t, seed, dir, yS, headY) {
  const { shw, torso } = sp, UA = torso * 0.62, FA = torso * 0.6, w = Math.sin(t * 2 + seed) * 3;
  const S = [sg * (shw - 8), yS + 10];
  let E = [sg * (shw + 5), yS + UA], Hd = [sg * (shw + 3), yS + UA + FA * 0.95 + w];
  switch (pose) {
    case 'up': { const wob = Math.sin(t * 7 + seed + sg) * 6; E = [sg * (shw + 48), yS - 45 + wob]; Hd = [sg * (shw + 38), yS - 150 + wob]; break; }
    case 'point': if (sg === dir) { E = [sg * (shw + 70), yS + 38]; Hd = [sg * (shw + 150), yS + 8]; } break;
    case 'cross': E = [sg * (shw + 10), yS + UA * 0.85]; Hd = [-sg * shw * 0.42, yS + UA * 0.62]; break;
    case 'tray': if (sg === dir) { E = [sg * (shw + 10), yS + UA * 0.92]; Hd = [sg * (shw + 62), yS + UA * 0.72]; } else { E = [sg * (shw + 2), yS + UA * 0.85]; Hd = [sg * shw * 0.5, yS + UA * 1.3]; } break;
    case 'face': E = [sg * (shw + 18), yS + UA * 0.6]; Hd = [sg * sp.rx * 0.42, headY + sp.ry * 0.15]; break;
    case 'book': E = [sg * (shw + 12), yS + UA * 0.95]; Hd = [sg * sp.shw * 0.62, yS + UA * 0.62]; break;
    case 'think': if (sg === dir) { E = [sg * (shw + 30), yS + UA * 0.85]; Hd = [sg * sp.rx * 0.25, headY + sp.ry * 0.95]; } else { E = [sg * (shw + 4), yS + UA * 0.9]; Hd = [-sg * shw * 0.1, yS + UA * 0.8]; } break;
    case 'punch': if (sg === dir) { const k = ease.outCubic(clamp((t % 1.2) / 0.18)); E = [sg * (shw + 40 + 40 * k), yS + 14]; Hd = [sg * (shw + 60 + 110 * k), yS + 6]; } else { E = [sg * (shw + 12), yS + UA * 0.75]; Hd = [sg * shw * 0.25, yS - 8]; } break;
    case 'run': { const ph = Math.sin(t * 9 + seed) * sg; E = [sg * (shw + 18), yS + UA * 0.8 + ph * 14]; Hd = [sg * (shw + 24 + ph * 10), yS + UA * 0.75 - ph * 30]; break; }
    case 'umb': if (sg === dir) { E = [sg * (shw + 22), yS + UA * 0.95]; Hd = [sg * (shw * 0.75), yS + UA * 0.45]; } break;
    case 'grapple': if (sg === dir) { E = [sg * (shw + 18), yS - 70]; Hd = [sg * (shw + 4), yS - 165]; } break;
    case 'sit': E = [sg * (shw + 6), yS + UA]; Hd = [sg * (sp.hip * 0.95), yS + UA + 50]; break;
    case 'kneel': E = [sg * (shw + 8), yS + UA * 0.9]; Hd = [sg * (shw * 0.6), yS + UA * 1.35]; break;
  }
  return { S, E, Hd };
}
function legPose(sp, pose, t, seed) {
  const { leg, hip } = sp, yH = -leg;
  const st = sg => ({ H: [sg * hip * 0.5, yH + 6], K: [sg * hip * 0.52, yH / 2], F: [sg * hip * 0.55, -6] });
  switch (pose) {
    case 'run': { const L = sg => { const ph = Math.sin(t * 9 + seed + (sg > 0 ? Math.PI : 0)), lift = Math.max(0, ph) * leg * 0.3; return { H: [sg * hip * 0.5, yH + 6], K: [sg * hip * 0.7, yH / 2 - lift * 0.4], F: [sg * hip * 0.62, -6 - lift] }; }; return { dy: -Math.abs(Math.sin(t * 9 + seed)) * 10, l: L(-1), r: L(1) }; }
    case 'kneel': { const d = leg * 0.42; return { dy: d, l: { H: [-hip * 0.5, yH + d], K: [-hip * 0.85, -14], F: [-hip * 0.9 - 30, -8] }, r: { H: [hip * 0.5, yH + d], K: [hip * 1.2, yH * 0.38 + d * 0.3], F: [hip * 1.25, -6] } }; }
    case 'sit': { const d = leg * 0.44; return { dy: d, l: { H: [-hip * 0.55, yH + d], K: [-hip * 0.72, yH + d + 26], F: [-hip * 0.78, -6] }, r: { H: [hip * 0.55, yH + d], K: [hip * 0.72, yH + d + 26], F: [hip * 0.78, -6] } }; }
    case 'punch': { const d = leg * 0.1; return { dy: d, l: { H: [-hip * 0.5, yH + d], K: [-hip * 1.4, yH * 0.5 + d * 0.5], F: [-hip * 2.2, -6] }, r: { H: [hip * 0.5, yH + d], K: [hip * 1.5, yH * 0.52], F: [hip * 1.55, -6] } }; }
  }
  return { dy: 0, l: st(-1), r: st(1) };
}

// ===== персонаж целиком. Локальные координаты: (0,0) = точка между ступнями =====
// o: {t, seed, talk, k (экранный масштаб), gaze, dir, flags, scene}
function person(code, expr, pose, outfit, o) {
  const t = o.t || 0, seed = o.seed || 0;
  const sp = castSpec(code, outfit, seed, o);
  const sw = f1(2.3 / Math.pow(o.k || 1, 0.55));
  const so = { sw, seed, talk: o.talk, gaze: o.gaze || 0 };
  if (pose === 'crouch') return crouchFig(sp, expr, t, so, o);
  const dir = o.dir || 1;
  const L = legPose(sp, pose, t, seed);
  const breath = Math.sin(t * 2.1 + seed) * 1.5;
  let bob = 0;
  if (expr === 'happy' || expr === 'laugh') bob = -Math.abs(Math.sin(t * 6 + seed)) * 6;
  let jit = expr === 'angry' ? Math.sin(t * 40 + seed) * 1.2 : 0;
  const dy = L.dy + bob, yH = -sp.leg + dy, yS = yH - sp.torso + breath, neckTop = yS - sp.neck, hc = neckTop - sp.ry * 0.82;
  let s = '';
  // плащ (за телом)
  if (sp.cape) {
    const fl = Math.sin(t * 2.4 + seed) * 10 + (pose === 'run' ? 30 : 0), bot = sp.robin ? yH + sp.leg * 0.35 : -18, w0 = sp.shw + 6;
    let d = `M${-w0},${f1(yS + 6)} C${f1(-w0 - 30 - fl * 0.3)},${f1(yS + 90)} ${f1(-w0 - 50 - fl)},${f1((yS + bot) / 2 + 60)} ${f1(-w0 - 66 - fl)},${f1(bot)}`;
    const n = 5, xa = -w0 - 66 - fl, xb = w0 + 66 + fl * 0.6;
    for (let i = 0; i < n; i++) { const x1 = lerp(xa, xb, (i + 1) / n), xm = lerp(xa, xb, (i + 0.5) / n); d += ` Q${f1(xm)},${f1(bot - 26)} ${f1(x1)},${f1(bot + (i === n - 1 ? 0 : 0))}`; }
    d += ` C${f1(w0 + 50 + fl * 0.6)},${f1((yS + bot) / 2 + 60)} ${f1(w0 + 30)},${f1(yS + 90)} ${w0},${f1(yS + 6)}Z`;
    s += `<path d="${d}" fill="${sp.cape}" stroke="${OL}" stroke-width="${sw}" stroke-linejoin="round"/><path d="M${f1(-w0 + 10)},${f1(yS + 30)} L${f1(-w0 - 20 - fl * 0.5)},${f1(bot - 20)} M${f1(w0 - 10)},${f1(yS + 30)} L${f1(w0 + 24 + fl * 0.3)},${f1(bot - 20)}" stroke="${sp.capeIn}" stroke-width="${f1(sw * 3)}" opacity="0.6"/>`;
  }
  if (sp.tubes) s += `<path d="M${f1(-sp.shw * 0.5)},${f1(yS + 10)} C${f1(-sp.shw * 0.9)},${f1(yS - 40)} ${f1(-sp.rx * 1.2)},${f1(hc + sp.ry * 0.9)} ${f1(-sp.rx * 0.8)},${f1(hc + sp.ry * 0.5)} M${f1(sp.shw * 0.5)},${f1(yS + 10)} C${f1(sp.shw * 0.9)},${f1(yS - 40)} ${f1(sp.rx * 1.2)},${f1(hc + sp.ry * 0.9)} ${f1(sp.rx * 0.8)},${f1(hc + sp.ry * 0.5)}" stroke="#5A8A3A" stroke-width="${f1(sw * 4)}" fill="none" stroke-linecap="round"/>`;
  // ноги
  const legCol = sp.pants, lw = sp.lw;
  for (const lg of [L.l, L.r]) {
    if (sp.shorts) { const mid = [lerp(lg.H[0], lg.K[0], 0.75), lerp(lg.H[1], lg.K[1], 0.75)]; s += seg([lg.H, lg.K, lg.F], lw * 0.82, sp.skin, sw) + seg([lg.H, mid], lw, legCol, sw, 'butt') + seg([[lg.F[0], lg.F[1] - 34], [lg.F[0], lg.F[1] - 4]], lw * 0.84, sp.socks || '#fff', sw * 0.5, 'butt'); }
    else s += seg([lg.H, lg.K, lg.F], lw, legCol, sw);
    const sc = sp.shoes === 'bare' ? sp.skin : sp.shoes, dx = lg.F[0] < 0 ? -1 : 1;
    s += `<path d="M${f1(lg.F[0] - lw * 0.55)},${f1(lg.F[1] + 6)} Q${f1(lg.F[0] - lw * 0.5)},${f1(lg.F[1] - lw * 0.55)} ${f1(lg.F[0] + dx * lw * 0.2)},${f1(lg.F[1] - lw * 0.45)} Q${f1(lg.F[0] + dx * lw * 0.95)},${f1(lg.F[1] - lw * 0.2)} ${f1(lg.F[0] + dx * lw * 0.95)},${f1(lg.F[1] + 6)}Z" fill="${sc}" stroke="${OL}" stroke-width="${sw}"/>`;
    if (sp.bat || sp.robin) s += seg([[lg.K[0], lg.K[1] + (lg.F[1] - lg.K[1]) * 0.45], lg.F], lw * 1.06, sp.shoes, sw * 0.4, 'butt');
  }
  // туловище
  let g = '';
  const { shw, hip } = sp, top = sp.dress || sp.top;
  const torsoD = `M${f1(-shw + 10)},${f1(yS)} Q${f1(-shw)},${f1(yS)} ${f1(-shw)},${f1(yS + 16)} L${f1(-hip - 3)},${f1(yH + 8)} L${f1(hip + 3)},${f1(yH + 8)} L${f1(shw)},${f1(yS + 16)} Q${f1(shw)},${f1(yS)} ${f1(shw - 10)},${f1(yS)}Z`;
  if (sp.dress) { // платье: юбка до колен
    const ky = yH + sp.leg * 0.5;
    g += `<path d="M${f1(-hip)},${f1(yH - 20)} L${f1(-hip - 38)},${f1(ky)} Q0,${f1(ky + 14)} ${f1(hip + 38)},${f1(ky)} L${f1(hip)},${f1(yH - 20)}Z" fill="${sp.dress}" stroke="${OL}" stroke-width="${sw}"/>`;
  }
  if (sp.split) g += `<path d="${torsoD}" fill="${sp.top}" stroke="${OL}" stroke-width="${sw}"/><path d="M0,${f1(yS)} L${f1(shw - 10)},${f1(yS)} Q${f1(shw)},${f1(yS)} ${f1(shw)},${f1(yS + 16)} L${f1(hip + 3)},${f1(yH + 8)} L0,${f1(yH + 8)}Z" fill="${sp.split}" stroke="${OL}" stroke-width="${sw}"/>`;
  else g += `<path d="${torsoD}" fill="${top}" stroke="${OL}" stroke-width="${sw}"/>`;
  if (sp.bareArms) g += `<path d="M${f1(-shw * 0.5)},${f1(yS + 40)} Q0,${f1(yS + 60)} ${f1(shw * 0.5)},${f1(yS + 40)}" stroke="#2A3426" stroke-width="${f1(sw * 1.5)}" fill="none"/>`;
  if (sp.shirt) { // рубашка + галстук (пиджак/фрак/смокинг)
    g += `<path d="M${f1(-shw * 0.34)},${f1(yS)} L0,${f1(yS + sp.torso * 0.55)} L${f1(shw * 0.34)},${f1(yS)}Z" fill="${sp.shirt}" stroke="${OL}" stroke-width="${sw}"/>`;
    if (sp.vest) g += `<path d="M${f1(-shw * 0.34)},${f1(yS + 8)} L0,${f1(yS + sp.torso * 0.55)} L${f1(shw * 0.34)},${f1(yS + 8)} L${f1(shw * 0.5)},${f1(yH)} L${f1(-shw * 0.5)},${f1(yH)}Z" fill="${sp.vest}" stroke="${OL}" stroke-width="${sw}"/><path d="M${f1(-shw * 0.2)},${f1(yS + 8)} L0,${f1(yS + sp.torso * 0.38)} L${f1(shw * 0.2)},${f1(yS + 8)}Z" fill="${sp.shirt}"/>`;
    if (sp.tie === 'bow') g += `<path d="M0,${f1(yS + 10)} l-14,-8 v16 Z M0,${f1(yS + 10)} l14,-8 v16Z" fill="${sp.tieCol}" stroke="${OL}" stroke-width="${f1(sw * 0.8)}" stroke-linejoin="round"/>`;
    else if (sp.tie) g += `<path d="M-6,${f1(yS + 6)} L6,${f1(yS + 6)} L9,${f1(yS + sp.torso * 0.42)} L0,${f1(yS + sp.torso * 0.5)} L-9,${f1(yS + sp.torso * 0.42)}Z" fill="${sp.tie}" stroke="${OL}" stroke-width="${f1(sw * 0.8)}"/>`;
    const lap = sp.coat === 'tux' ? '#26262E' : sp.split ? null : sp.top;
    if (sp.coat && sp.coat !== 'lab') g += `<path d="M${f1(-shw * 0.36)},${f1(yS)} L${f1(-shw * 0.06)},${f1(yS + sp.torso * 0.6)} L${f1(-shw * 0.52)},${f1(yS + sp.torso * 0.3)} L${f1(-shw * 0.55)},${f1(yS + 6)}Z" fill="${lap || sp.top}" stroke="${OL}" stroke-width="${sw}" stroke-linejoin="round"/><path d="M${f1(shw * 0.36)},${f1(yS)} L${f1(shw * 0.06)},${f1(yS + sp.torso * 0.6)} L${f1(shw * 0.52)},${f1(yS + sp.torso * 0.3)} L${f1(shw * 0.55)},${f1(yS + 6)}Z" fill="${sp.split || lap || sp.top}" stroke="${OL}" stroke-width="${sw}" stroke-linejoin="round"/>`;
    if (sp.coat === 'suit' || sp.coat === 'tux') g += `<circle cx="${f1(-shw * 0.06)}" cy="${f1(yS + sp.torso * 0.75)}" r="${f1(sw * 1.4)}" fill="${OL}"/>`;
  }
  if (sp.collar) g += `<path d="M${f1(-shw * 0.45)},${f1(yS + 2)} L0,${f1(yS + 26)} L${f1(shw * 0.45)},${f1(yS + 2)} L${f1(shw * 0.2)},${f1(yS - 2)} L0,${f1(yS + 10)} L${f1(-shw * 0.2)},${f1(yS - 2)}Z" fill="${sp.collar}" stroke="${OL}" stroke-width="${sw}"/>`;
  if (sp.gi) g += `<path d="M${f1(-shw * 0.4)},${f1(yS)} L${f1(shw * 0.15)},${f1(yS + sp.torso * 0.85)} M${f1(shw * 0.4)},${f1(yS)} L${f1(-shw * 0.05)},${f1(yS + sp.torso * 0.55)}" stroke="#B8B0A0" stroke-width="${f1(sw * 2)}"/><path d="M${f1(-hip - 3)},${f1(yH - 6)} H${f1(hip + 3)}" stroke="${sp.gi}" stroke-width="16"/><path d="M6,${f1(yH - 2)} l-10,36 M10,${f1(yH - 2)} l14,32" stroke="${sp.gi}" stroke-width="9" stroke-linecap="round"/>`;
  if (sp.hood) g += `<path d="M${f1(-shw * 0.3)},${f1(yS + sp.torso * 0.62)} H${f1(shw * 0.3)} L${f1(shw * 0.36)},${f1(yS + sp.torso * 0.85)} H${f1(-shw * 0.36)}Z" fill="none" stroke="#2C2C36" stroke-width="${f1(sw * 1.5)}"/>`;
  if (sp.catsuit) g += `<path d="M0,${f1(yS + 4)} V${f1(yH)}" stroke="#4A4060" stroke-width="${f1(sw * 1.2)}"/><path d="M${f1(-hip - 3)},${f1(yH - 4)} H${f1(hip + 3)}" stroke="#4A4060" stroke-width="7"/>`;
  if (sp.badge) g += `<path d="M${f1(-shw * 0.5)},${f1(yS + 34)} l8,-6 l8,6 l-2,12 l-6,4 l-6,-4Z" fill="#E0B640" stroke="${OL}" stroke-width="${f1(sw * 0.7)}"/><path d="M${f1(-shw * 0.1)},${f1(yS)} V${f1(yH)}" stroke="#16223E" stroke-width="${f1(sw)}"/>`;
  if (sp.pearls) g += [...Array(9)].map((_, i) => { const a = Math.PI * (0.15 + 0.7 * i / 8); return `<circle cx="${f1(Math.cos(a) * shw * 0.42)}" cy="${f1(yS + 6 + Math.sin(a) * 26)}" r="${f1(4.2)}" fill="#FBF6EA" stroke="${OL}" stroke-width="${f1(sw * 0.5)}"/>`; }).join('');
  if (sp.bat) { // костюм: пластины, своя эмблема-орнамент, пояс
    g += `<path d="M${f1(-shw + 8)},${f1(yS + 20)} Q0,${f1(yS + 42)} ${f1(shw - 8)},${f1(yS + 20)} L${f1(hip)},${f1(yH - 18)} L${f1(-hip)},${f1(yH - 18)}Z" fill="#363D4F" opacity="0.55"/>
      <path d="M${f1(-shw * 0.6)},${f1(yS + sp.torso * 0.62)} Q0,${f1(yS + sp.torso * 0.72)} ${f1(shw * 0.6)},${f1(yS + sp.torso * 0.62)}" stroke="#1A1E28" stroke-width="${f1(sw * 1.2)}" fill="none"/>`;
    g += emblem(0, yS + sp.torso * 0.3, shw / 72, '#D9A93A', { sw: 6 });
    g += `<path d="M${f1(-hip - 4)},${f1(yH - 18)} H${f1(hip + 4)} V${f1(yH + 4)} H${f1(-hip - 4)}Z" fill="${sp.belt}" stroke="${OL}" stroke-width="${sw}"/>` + [-0.7, -0.35, 0.35, 0.7].map(k => `<rect x="${f1(hip * k - 7)}" y="${f1(yH - 16)}" width="14" height="22" rx="3" fill="#A87A22" stroke="${OL}" stroke-width="${f1(sw * 0.7)}"/>`).join('') + `<rect x="-11" y="${f1(yH - 18)}" width="22" height="22" rx="4" fill="#F0C85A" stroke="${OL}" stroke-width="${f1(sw * 0.7)}"/>`;
  }
  if (sp.robin) g += `<circle cx="${f1(-shw * 0.42)}" cy="${f1(yS + 30)}" r="15" fill="#F2D24A" stroke="${OL}" stroke-width="${sw}"/><path d="M${f1(-shw * 0.42 - 4)},${f1(yS + 40)} Q${f1(-shw * 0.42)},${f1(yS + 18)} ${f1(-shw * 0.42 + 6)},${f1(yS + 20)} Q${f1(-shw * 0.42 + 2)},${f1(yS + 30)} ${f1(-shw * 0.42 - 4)},${f1(yS + 40)}Z" fill="#1A1A20"/><path d="M${f1(-hip - 3)},${f1(yH - 10)} H${f1(hip + 3)}" stroke="${sp.belt}" stroke-width="12"/>`;
  if (sp.belt && !sp.bat && !sp.robin) g += `<path d="M${f1(-hip - 3)},${f1(yH - 8)} H${f1(hip + 3)}" stroke="${sp.belt}" stroke-width="14"/><rect x="-12" y="${f1(yH - 16)}" width="24" height="18" fill="#8A8A94" stroke="${OL}" stroke-width="${f1(sw * 0.7)}"/>`;
  // длинные пальто/халаты (поверх ног)
  const coatLong = { trench: [sp.top, 0.62], lab: ['#F4F6F8', 0.55], tail: [sp.top, 0.5], chapan: [sp.top, 0.82], robe: [sp.robe, 0.8] }[sp.coat || (sp.robe ? 'robe' : '')];
  if (coatLong) {
    const [cc, kk] = coatLong, by = yH + sp.leg * kk;
    if (sp.coat === 'tail') g = `<path d="M${f1(-hip - 4)},${f1(yH - 10)} L${f1(-hip - 18)},${f1(by)} L${f1(-hip * 0.3)},${f1(by - 20)} L0,${f1(yH + 8)} L${f1(hip * 0.3)},${f1(by - 20)} L${f1(hip + 18)},${f1(by)} L${f1(hip + 4)},${f1(yH - 10)}Z" fill="${cc}" stroke="${OL}" stroke-width="${sw}" stroke-linejoin="round"/>` + g;
    else g += `<path d="M${f1(-shw)},${f1(yS + 16)} L${f1(-hip - 22)},${f1(by)} L${f1(-6)},${f1(by + 4)} L${f1(-shw * 0.06)},${f1(yS + sp.torso * 0.6)} L${f1(-shw * 0.4)},${f1(yS)} Q${f1(-shw)},${f1(yS)} ${f1(-shw)},${f1(yS + 16)}Z M${f1(shw)},${f1(yS + 16)} L${f1(hip + 22)},${f1(by)} L6,${f1(by + 4)} L${f1(shw * 0.06)},${f1(yS + sp.torso * 0.6)} L${f1(shw * 0.4)},${f1(yS)} Q${f1(shw)},${f1(yS)} ${f1(shw)},${f1(yS + 16)}Z" fill="${cc}" stroke="${OL}" stroke-width="${sw}" stroke-linejoin="round"/>`;
    if (sp.coat === 'trench') g += `<path d="M${f1(-hip - 6)},${f1(yH - 6)} H${f1(hip + 6)}" stroke="#8A7048" stroke-width="10"/><path d="M${f1(-shw * 0.4)},${f1(yS)} L${f1(-shw * 0.2)},${f1(yS + 40)} L${f1(-shw * 0.55)},${f1(yS + 30)}Z M${f1(shw * 0.4)},${f1(yS)} L${f1(shw * 0.2)},${f1(yS + 40)} L${f1(shw * 0.55)},${f1(yS + 30)}Z" fill="#9A7E52" stroke="${OL}" stroke-width="${f1(sw * 0.8)}"/>`;
    if (sp.coat === 'chapan' || sp.robe) g += `<path d="M${f1(-shw * 0.06)},${f1(yS + sp.torso * 0.6)} L-6,${f1(by + 4)} M${f1(shw * 0.06)},${f1(yS + sp.torso * 0.6)} L6,${f1(by + 4)}" stroke="${sp.trim || '#3A3E4C'}" stroke-width="${f1(sw * 3)}"/><path d="M${f1(-hip - 22)},${f1(by - 6)} L-6,${f1(by - 2)} M${f1(hip + 22)},${f1(by - 6)} L6,${f1(by - 2)}" stroke="${sp.trim || '#3A3E4C'}" stroke-width="${f1(sw * 3)}"/>` + (sp.trim ? `<path d="M${f1(-hip)},${f1(by - 40)} q10,-14 20,0 q10,14 20,0 M${f1(hip - 40)},${f1(by - 40)} q10,-14 20,0 q10,14 20,0" stroke="${sp.trim}" stroke-width="${f1(sw * 1.4)}" fill="none"/>` : '') + (sp.robe ? `<path d="M${f1(-hip - 3)},${f1(yH - 6)} H${f1(hip + 3)}" stroke="#2E303A" stroke-width="14"/>` : '');
    if (sp.coat === 'lab') g += `<rect x="${f1(shw * 0.15)}" y="${f1(yS + 34)}" width="20" height="24" fill="none" stroke="#B8C0CC" stroke-width="${f1(sw)}"/><path d="M${f1(-shw * 0.2)},${f1(yS + 40)} c-10,20 10,30 0,46" stroke="#5A6A7A" stroke-width="${f1(sw * 1.2)}" fill="none"/>`;
  }
  // шея + голова
  const neckCol = sp.cowl ? sp.cowl : sp.hood ? sp.top : sp.skin;
  g += `<path d="M${f1(-sp.rx * 0.38)},${f1(neckTop - 6)} L${f1(-sp.rx * 0.42)},${f1(yS + 6)} Q0,${f1(yS + 14)} ${f1(sp.rx * 0.42)},${f1(yS + 6)} L${f1(sp.rx * 0.38)},${f1(neckTop - 6)}Z" fill="${neckCol}" stroke="${OL}" stroke-width="${sw}"/>`;
  if (sp.hood) g += `<path d="M${f1(-sp.rx - 10)},${f1(hc + sp.ry * 0.7)} C${f1(-sp.rx - 16)},${f1(hc - sp.ry * 1.25)} ${f1(sp.rx + 16)},${f1(hc - sp.ry * 1.25)} ${f1(sp.rx + 10)},${f1(hc + sp.ry * 0.7)} L${f1(sp.rx * 0.6)},${f1(yS + 8)} L${f1(-sp.rx * 0.6)},${f1(yS + 8)}Z" fill="#18181E" stroke="${OL}" stroke-width="${sw}"/>`;
  const tilt = expr === 'sad' || expr === 'cry' ? 4 : expr === 'think' ? -6 : expr === 'laugh' ? Math.sin(t * 9) * 4 : Math.sin(t * 0.9 + seed) * 1.2;
  g += `<g transform="translate(${f1(jit)},${f1(hc)}) rotate(${f1(tilt)})">${head(sp, expr, t, so)}</g>`;
  if (sp.hood) g += `<path d="M${f1(-sp.rx - 10)},${f1(hc + sp.ry * 0.7)} C${f1(-sp.rx - 16)},${f1(hc - sp.ry * 1.25)} ${f1(sp.rx + 16)},${f1(hc - sp.ry * 1.25)} ${f1(sp.rx + 10)},${f1(hc + sp.ry * 0.7)} L${f1(sp.rx + 2)},${f1(hc + sp.ry * 0.6)} C${f1(sp.rx + 4)},${f1(hc - sp.ry * 1.0)} ${f1(-sp.rx - 4)},${f1(hc - sp.ry * 1.0)} ${f1(-sp.rx - 2)},${f1(hc + sp.ry * 0.6)}Z" fill="#202028" stroke="${OL}" stroke-width="${sw}"/>`;
  // руки
  const sleeve = sp.bareArms ? sp.skin : sp.sleeve || (sp.coat === 'lab' ? '#F4F6F8' : sp.split ? null : sp.top), hand = sp.gloves || sp.skin;
  const AR = sg => {
    const a = armPose(sp, pose, sg, t, seed, dir, yS, hc);
    const col = sleeve || (sg > 0 ? sp.split : sp.top);
    let r = seg([a.S, a.E, a.Hd], sp.aw, col, sw);
    if (sp.bat) r += seg([[lerp(a.E[0], a.Hd[0], 0.35), lerp(a.E[1], a.Hd[1], 0.35)], a.Hd], sp.aw * 1.08, sp.gloves, sw * 0.4, 'butt') + `<path d="M${f1(lerp(a.E[0], a.Hd[0], 0.45))},${f1(lerp(a.E[1], a.Hd[1], 0.45))} l${f1(sg * 14)},-4 l${f1(-sg * 4)},12Z" fill="${sp.gloves}" stroke="${OL}" stroke-width="${f1(sw * 0.6)}"/>`;
    if (sp.trim) r += `<path d="M${f1(lerp(a.E[0], a.Hd[0], 0.82))},${f1(lerp(a.E[1], a.Hd[1], 0.82) - 2)} l0,4" stroke="${sp.trim}" stroke-width="${f1(sp.aw * 1.1)}"/>`;
    r += `<circle cx="${f1(a.Hd[0])}" cy="${f1(a.Hd[1])}" r="${f1(sp.hr)}" fill="${hand}" stroke="${OL}" stroke-width="${sw}"/>`;
    if (pose === 'point' && sg === dir) r += `<path d="M${f1(a.Hd[0])},${f1(a.Hd[1])} l${f1(sg * sp.hr * 1.9)},${f1(-sp.hr * 0.7)}" stroke="${OL}" stroke-width="${f1(sp.hr * 0.75 + sw * 2)}" stroke-linecap="round"/><path d="M${f1(a.Hd[0])},${f1(a.Hd[1])} l${f1(sg * sp.hr * 1.9)},${f1(-sp.hr * 0.7)}" stroke="${hand}" stroke-width="${f1(sp.hr * 0.75)}" stroke-linecap="round"/>`;
    if (pose === 'tray' && sg === dir) r += tray(a.Hd[0] + sg * 6, a.Hd[1] - 6, sw);
    if (pose === 'grapple' && sg === dir) r += `<path d="M${f1(a.Hd[0])},${f1(a.Hd[1] - 10)} L${f1(a.Hd[0] + sg * 40)},-3000" stroke="#C8CCD8" stroke-width="${f1(sw * 1.1)}"/><rect x="${f1(a.Hd[0] - 9)}" y="${f1(a.Hd[1] - 30)}" width="18" height="30" rx="4" fill="#4A4E5A" stroke="${OL}" stroke-width="${sw}"/>`;
    if (sp.eagle && sg === -dir) r += eagle(a.Hd[0], a.Hd[1] - 4, 0.9, t, pose === 'up');
    return r;
  };
  let arms = AR(-1) + AR(1);
  if (pose === 'book') arms += book(0, yS + sp.torso * 0.62 * 0.62, sw);
  if (pose === 'cross') arms = AR(1) + AR(-1);
  return s + g + arms;
}
function tray(x, y, sw) {
  return `<g transform="translate(${f1(x)},${f1(y)})"><ellipse cx="0" cy="0" rx="58" ry="10" fill="#C8CCD4" stroke="${OL}" stroke-width="${sw}"/>
    <path d="M-30,-4 Q-30,-40 -10,-42 Q10,-40 10,-4Z" fill="#F4F4F0" stroke="${OL}" stroke-width="${sw}"/><path d="M10,-26 L24,-36" stroke="${OL}" stroke-width="${f1(sw * 2)}" stroke-linecap="round"/><path d="M-30,-20 q-12,0 -10,12" stroke="${OL}" stroke-width="${sw}" fill="none"/><circle cx="-10" cy="-44" r="4" fill="#4D7CC4" stroke="${OL}" stroke-width="${f1(sw * 0.7)}"/>
    <path d="M-28,-26 q14,-6 28,0" stroke="#4D7CC4" stroke-width="${f1(sw * 1.5)}" fill="none"/><path d="M22,-4 Q22,-18 36,-18 Q50,-18 50,-4Z" fill="#F4F4F0" stroke="${OL}" stroke-width="${sw}"/><path d="M24,-12 q12,-4 24,0" stroke="#4D7CC4" stroke-width="${f1(sw * 1.2)}" fill="none"/></g>`;
}
function book(x, y, sw) {
  return `<g transform="translate(${f1(x)},${f1(y)})"><path d="M0,-4 L-60,-16 L-62,34 L0,44Z M0,-4 L60,-16 L62,34 L0,44Z" fill="#7A2E3A" stroke="${OL}" stroke-width="${sw}"/><path d="M0,0 L-54,-10 L-55,28 L0,38Z M0,0 L54,-10 L55,28 L0,38Z" fill="#FBF6E6" stroke="${OL}" stroke-width="${f1(sw * 0.8)}"/><path d="M-46,2 L-10,8 M-46,12 L-10,18 M10,8 L46,2 M10,18 L46,12" stroke="#9AA0AA" stroke-width="2"/></g>`;
}
function eagle(x, y, s, t, fly) {
  const fl = fly ? Math.sin(t * 6) * 0.5 : 0;
  return `<g transform="translate(${f1(x)},${f1(y)}) scale(${s})">${fly ? `<path d="M0,-30 C-40,${f1(-70 - fl * 40)} -100,${f1(-60 - fl * 50)} -130,${f1(-30 - fl * 60)} C-90,-30 -50,-20 0,-20 C50,-20 90,-30 130,${f1(-30 - fl * 60)} C100,${f1(-60 - fl * 50)} 40,${f1(-70 - fl * 40)} 0,-30Z" fill="#5A3A22" stroke="${OL}" stroke-width="3"/>` : `<path d="M-22,-40 Q-34,-10 -20,10 L20,10 Q30,-14 18,-40Z" fill="#5A3A22" stroke="${OL}" stroke-width="3"/><path d="M-20,-30 Q-40,0 -24,14 M20,-30 Q38,0 22,14" stroke="#3E2814" stroke-width="5" fill="none"/>`}
    <ellipse cx="0" cy="-46" rx="14" ry="14" fill="#C8A46A" stroke="${OL}" stroke-width="3"/><path d="M8,-48 L20,-42 L8,-38Z" fill="#E0B640" stroke="${OL}" stroke-width="2"/><circle cx="4" cy="-50" r="2.5" fill="${OL}"/></g>`;
}
// Бэтмен в «горгулья»-приседе: плащ укутывает тело
function crouchFig(sp, expr, t, so, o) {
  const sw = so.sw, s = 1, hc = -250, yS = hc + sp.ry * 0.82 + sp.neck, w = sp.shw;
  const fl = Math.sin(t * 2.2 + so.seed) * 12;
  let r = `<path d="M${-w - 4},${f1(yS + 4)} C${f1(-w - 60)},${f1(yS + 60)} ${f1(-w - 120 - fl)},-80 ${f1(-w - 150 - fl)},${f1(-2 + fl * 0.3)} Q${f1(-w - 100)},-20 ${f1(-w - 60)},-2 Q${f1(-w * 0.6)},-24 -10,-2 Q${f1(w * 0.4)},-26 ${f1(w + 50)},-2 Q${f1(w + 90)},-20 ${f1(w + 130 + fl * 0.5)},${f1(-2)} C${f1(w + 110 + fl * 0.5)},-80 ${f1(w + 50)},${f1(yS + 60)} ${w + 4},${f1(yS + 4)}Z" fill="${sp.cape || '#101219'}" stroke="${OL}" stroke-width="${sw}" stroke-linejoin="round"/>`;
  r += `<path d="M${-w},${f1(yS + 12)} Q0,${f1(yS - 4)} ${w},${f1(yS + 12)} L${f1(w * 0.8)},${f1(yS + 70)} Q0,${f1(yS + 90)} ${f1(-w * 0.8)},${f1(yS + 70)}Z" fill="${sp.top}" stroke="${OL}" stroke-width="${sw}"/>`;
  if (sp.bat) r += emblem(0, yS + 40, w / 80, '#D9A93A', { sw: 6 });
  r += seg([[w * 0.5, yS + 50], [w * 0.7, -60], [w * 0.62, -8]], sp.aw, sp.gloves || sp.top, sw) + `<circle cx="${f1(w * 0.62)}" cy="-8" r="${sp.hr}" fill="${sp.gloves || sp.skin}" stroke="${OL}" stroke-width="${sw}"/>`;
  r += `<path d="M${f1(-sp.rx * 0.4)},${f1(hc + sp.ry * 0.6)} L${f1(-sp.rx * 0.42)},${f1(yS + 8)} L${f1(sp.rx * 0.42)},${f1(yS + 8)} L${f1(sp.rx * 0.4)},${f1(hc + sp.ry * 0.6)}Z" fill="${sp.cowl || sp.skin}" stroke="${OL}" stroke-width="${sw}"/>`;
  r += `<g transform="translate(0,${hc}) rotate(${f1(Math.sin(t * 0.7) * 2)})">${head(sp, expr, t, so)}</g>`;
  return r;
}
window.BM = { W, H, OL, f1, esc, rnd, wrap, T, lines, seg, clamp, lerp, ease, fr, emblem, bat, person, castSpec, BUILD, eagle, tray, book, SKIN, helmet };
})();
