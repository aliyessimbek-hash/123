// «Егер сен Танос болып туылсаң ше?» — ядро (на базе ядра «Халка»): хелперы + персонажи (на базе ядра «Бэтмена»)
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

// ===== эмблема рода (своя): щит-капля, внутри — восходящее солнце над волной. Без букв. =====
function emblem(x, y, s, o = {}) {
  const fill = o.fill || '#FFD23C', ink = o.ink || '#C8202F', sw = o.sw || 6;
  const rays = [-150, -120, -90, -60, -30].map(a => { const r = a * Math.PI / 180; return `M${f1(Math.cos(r) * 27)},${f1(10 + Math.sin(r) * 27)} L${f1(Math.cos(r) * 38)},${f1(10 + Math.sin(r) * 38)}`; }).join(' ');
  return `<g transform="translate(${f1(x)},${f1(y)}) scale(${s})">${o.glow ? `<circle r="80" fill="${fill}" opacity="0.18"/>` : ''}<path d="M-50,-44 Q0,-60 50,-44 L48,2 Q40,40 0,62 Q-40,40 -48,2Z" fill="${fill}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round"/>
    <path d="M-21,10 A21,21 0 0 1 21,10Z" fill="${ink}"/><path d="${rays}" stroke="${ink}" stroke-width="${f1(sw * 0.9)}" stroke-linecap="round"/>
    <path d="M-30,26 q7.5,-8 15,0 t15,0 t15,0 t15,0" stroke="${ink}" stroke-width="${f1(sw * 1.05)}" fill="none" stroke-linecap="round"/></g>`;
}
// знак Зода: угловатый (свой)
function zodMark(x, y, s, col = '#B8C0CC') {
  return `<g transform="translate(${f1(x)},${f1(y)}) scale(${s})"><path d="M-40,-30 L40,-30 L0,40Z" fill="none" stroke="${col}" stroke-width="7" stroke-linejoin="round"/><path d="M-20,-14 H20 M-10,2 H10" stroke="${col}" stroke-width="6"/></g>`;
}

// ================= ЛИЦО =================
const SKIN = '#F0CBA8', SKINSH = '#D9A98A';
function eyes(sp, expr, t, o) {
  const { rx, ry } = sp, ex = rx * 0.38, ey = ry * 0.06, ew = rx * (sp.kid ? 0.23 : 0.2), eh = rx * (sp.kid ? 0.17 : 0.145);
  const blink = ((t + (o.seed || 0) * 0.77) % 3.7) < 0.1 && !['laugh', 'happy', 'sleepy'].includes(expr);
  const sw = o.sw;
  let s = '';
  if (sp.monster) { // Қиямет: красные светящиеся щели без зрачков
    for (const sg of [-1, 1]) s += `<path d="M${f1(sg * (ex - ew))},${f1(ey - 2)} L${f1(sg * (ex + ew))},${f1(ey - 8)} L${f1(sg * (ex + ew * 0.6))},${f1(ey + eh * 0.6)}Z" fill="${sp.monsterCol || '#FF3A2A'}" stroke="${OL}" stroke-width="${sw}"/><circle cx="${f1(sg * ex)}" cy="${f1(ey - 2)}" r="${f1(ew * 1.4)}" fill="${sp.monsterCol || '#FF3A2A'}" opacity="0.22"/>`;
    return s;
  }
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
    case 'super': case 'clark': case 'clarkLong': {
      const fr = sp.hair === 'clark'
        ? `<path d="M${f1(-rx * 0.92)},${f1(-ry * 0.3)} C${f1(-rx * 0.55)},${f1(-ry * 0.72)} ${f1(rx * 0.15)},${f1(-ry * 0.62)} ${f1(rx * 0.62)},${f1(-ry * 0.46)} C${f1(rx * 0.2)},${f1(-ry * 0.86)} ${f1(-rx * 0.6)},${f1(-ry * 0.88)} ${f1(-rx * 0.92)},${f1(-ry * 0.3)}Z" fill="${c}" ${st}/>`
        : `<path d="M${f1(rx * 0.12)},${f1(-ry * 0.64)} C${f1(-rx * 0.16)},${f1(-ry * 0.52)} ${f1(-rx * 0.06)},${f1(-ry * 0.3)} ${f1(rx * 0.13)},${f1(-ry * 0.36)} C${f1(rx * 0.2)},${f1(-ry * 0.4)} ${f1(rx * 0.12)},${f1(-ry * 0.48)} ${f1(rx * 0.04)},${f1(-ry * 0.44)}" stroke="${c}" stroke-width="${f1(sw * 2.4)}" fill="none" stroke-linecap="round"/>`;
      if (!part) return sp.hair === 'clarkLong' ? `<path d="M${f1(-rx - 5)},${f1(-ry * 0.3)} C${f1(-rx - 8)},${f1(ry * 0.4)} ${f1(-rx - 4)},${f1(ry * 0.95)} ${f1(-rx * 0.5)},${f1(ry * 1.05)} L${f1(rx * 0.5)},${f1(ry * 1.05)} C${f1(rx + 4)},${f1(ry * 0.95)} ${f1(rx + 8)},${f1(ry * 0.4)} ${f1(rx + 5)},${f1(-ry * 0.3)}Z" fill="${c}" ${st}/>` : '';
      return cap(0.58, 1.15, -0.05) + fr + `<path d="M${f1(-rx * 0.15)},${f1(-ry * 0.9)} C${f1(rx * 0.25)},${f1(-ry * 0.98)} ${f1(rx * 0.6)},${f1(-ry * 0.82)} ${f1(rx * 0.78)},${f1(-ry * 0.55)}" stroke="#4A5A7A" stroke-width="${f1(sw * 1.3)}" fill="none" opacity="0.7"/>`;
    }
    case 'bald': return part ? `<ellipse cx="${f1(-rx * 0.28)}" cy="${f1(-ry * 0.74)}" rx="${f1(rx * 0.26)}" ry="${f1(ry * 0.09)}" fill="#fff" opacity="0.4" transform="rotate(-12 ${f1(-rx * 0.28)} ${f1(-ry * 0.74)})"/>` : '';
    case 'jor': return part ? `<path d="M${f1(-rx - 3)},${f1(ry * 0.05)} C${f1(-rx - 5)},${f1(-ry * 0.9)} ${f1(-rx * 0.4)},${f1(-ry * 1.16)} ${f1(rx * 0.2)},${f1(-ry * 1.12)} C${f1(rx * 0.9)},${f1(-ry * 1.05)} ${f1(rx + 5)},${f1(-ry * 0.6)} ${f1(rx + 3)},${f1(ry * 0.05)} L${f1(rx - 3)},${f1(ry * 0.0)} C${f1(rx * 0.9)},${f1(-ry * 0.5)} ${f1(rx * 0.5)},${f1(-ry * 0.78)} 0,${f1(-ry * 0.8)} C${f1(-rx * 0.5)},${f1(-ry * 0.78)} ${f1(-rx * 0.9)},${f1(-ry * 0.5)} ${f1(-rx + 3)},${f1(ry * 0.0)}Z" fill="${c}" ${st}/><path d="M${f1(-rx * 0.5)},${f1(-ry * 0.9)} Q${f1(rx * 0.1)},${f1(-ry * 1.06)} ${f1(rx * 0.7)},${f1(-ry * 0.8)} M${f1(-rx * 0.6)},${f1(-ry * 0.8)} Q0,${f1(-ry * 0.96)} ${f1(rx * 0.5)},${f1(-ry * 0.84)}" stroke="#B8B4AA" stroke-width="${f1(sw)}" fill="none"/>`
      : `<path d="M${f1(-rx - 4)},${f1(-ry * 0.2)} C${f1(-rx - 7)},${f1(ry * 0.4)} ${f1(-rx - 2)},${f1(ry * 0.7)} ${f1(-rx * 0.6)},${f1(ry * 0.72)} L${f1(rx * 0.6)},${f1(ry * 0.72)} C${f1(rx + 2)},${f1(ry * 0.7)} ${f1(rx + 7)},${f1(ry * 0.4)} ${f1(rx + 4)},${f1(-ry * 0.2)}Z" fill="${c}" ${st}/>`;
    case 'lois': return part ? cap(0.5, 1.14, 0.35) + `<path d="M${f1(-rx * 0.95)},${f1(-ry * 0.2)} C${f1(-rx * 0.6)},${f1(-ry * 0.75)} ${f1(rx * 0.3)},${f1(-ry * 0.7)} ${f1(rx * 0.75)},${f1(-ry * 0.42)} C${f1(rx * 0.2)},${f1(-ry * 0.95)} ${f1(-rx * 0.7)},${f1(-ry * 0.9)} ${f1(-rx * 0.95)},${f1(-ry * 0.2)}Z" fill="${c}" ${st}/>`
      : `<path d="M${f1(-rx - 8)},${f1(-ry * 0.3)} C${f1(-rx - 14)},${f1(ry * 0.5)} ${f1(-rx - 10)},${f1(ry * 1.0)} ${f1(-rx * 0.8)},${f1(ry * 1.12)} Q${f1(-rx * 0.5)},${f1(ry * 1.0)} ${f1(-rx * 0.3)},${f1(ry * 1.1)} L${f1(rx * 0.3)},${f1(ry * 1.1)} Q${f1(rx * 0.5)},${f1(ry * 1.0)} ${f1(rx * 0.8)},${f1(ry * 1.12)} C${f1(rx + 10)},${f1(ry * 1.0)} ${f1(rx + 14)},${f1(ry * 0.5)} ${f1(rx + 8)},${f1(-ry * 0.3)}Z" fill="${c}" ${st}/>`;
    case 'hulk': return part ? cap(0.5, 1.2, -0.02) + [-0.7, -0.38, -0.05, 0.3, 0.62].map((k, i) => `<path d="M${f1(rx * k - rx * 0.16)},${f1(-ry * 0.62)} L${f1(rx * k + rx * 0.02)},${f1(-ry * (0.3 + (i % 2) * 0.08))} L${f1(rx * k + rx * 0.16)},${f1(-ry * 0.6)}Z" fill="${c}" ${st}/>`).join('') : `<path d="M${f1(-rx - 6)},${f1(-ry * 0.2)} C${f1(-rx - 8)},${f1(ry * 0.3)} ${f1(-rx - 2)},${f1(ry * 0.55)} ${f1(-rx * 0.7)},${f1(ry * 0.5)} L${f1(rx * 0.7)},${f1(ry * 0.5)} C${f1(rx + 2)},${f1(ry * 0.55)} ${f1(rx + 8)},${f1(ry * 0.3)} ${f1(rx + 6)},${f1(-ry * 0.2)}Z" fill="${c}" ${st}/>`;
    case 'banner': return part ? cap(0.56, 1.16, 0.02) + `<path d="M${f1(-rx * 0.75)},${f1(-ry * 0.55)} C${f1(-rx * 0.5)},${f1(-ry * 0.3)} ${f1(-rx * 0.2)},${f1(-ry * 0.42)} ${f1(-rx * 0.05)},${f1(-ry * 0.3)} C${f1(rx * 0.1)},${f1(-ry * 0.5)} ${f1(rx * 0.45)},${f1(-ry * 0.4)} ${f1(rx * 0.6)},${f1(-ry * 0.5)} L${f1(rx * 0.3)},${f1(-ry * 0.72)} L${f1(-rx * 0.4)},${f1(-ry * 0.74)}Z" fill="${c}" ${st}/>` + (sp.gray ? `<path d="M${f1(rx * 0.55)},${f1(-ry * 0.3)} Q${f1(rx * 0.85)},${f1(-ry * 0.5)} ${f1(rx * 0.85)},${f1(-ry * 0.05)}" stroke="#C8C8CC" stroke-width="${f1(sw * 2.4)}" fill="none"/>` : '') : '';
    case 'vspike': return part ? [-0.6, -0.3, 0, 0.3, 0.6].map((k, i) => `<path d="M${f1(rx * k - rx * 0.12)},${f1(-ry * (0.86 - Math.abs(k) * 0.2))} L${f1(rx * k * 1.15)},${f1(-ry * (1.5 - Math.abs(k) * 0.4) - (i % 2) * 10)} L${f1(rx * k + rx * 0.12)},${f1(-ry * (0.88 - Math.abs(k) * 0.2))}Z" fill="#C8B89A" stroke="${OL}" stroke-width="${sw}" stroke-linejoin="round"/>`).join('') + `<path d="M${f1(-rx * 0.8)},${f1(-ry * 0.35)} Q0,${f1(-ry * 0.6)} ${f1(rx * 0.8)},${f1(-ry * 0.35)}" stroke="#5A4E42" stroke-width="${f1(sw * 2)}" fill="none"/>` : '';
    case 'doom': return part ? [-0.75, -0.42, -0.1, 0.22, 0.52, 0.8].map((k, i) => `<path d="M${f1(rx * k - rx * 0.14)},${f1(-ry * (0.78 - Math.abs(k) * 0.25))} L${f1(rx * k * 1.25)},${f1(-ry * (1.45 - Math.abs(k) * 0.35) - (i % 2) * 8)} L${f1(rx * k + rx * 0.14)},${f1(-ry * (0.8 - Math.abs(k) * 0.25))}Z" fill="#E8E2D4" stroke="${OL}" stroke-width="${sw}" stroke-linejoin="round"/>`).join('') : '';
    case 'army': return part ? `<path d="M${f1(-rx - 7)},${f1(-ry * 0.2)} C${f1(-rx - 9)},${f1(-ry * 1.22)} ${f1(rx + 9)},${f1(-ry * 1.22)} ${f1(rx + 7)},${f1(-ry * 0.2)} Z" fill="#5A6A3E" ${st}/><path d="M${f1(-rx - 10)},${f1(-ry * 0.22)} H${f1(rx + 10)}" stroke="#3E4A2A" stroke-width="${f1(sw * 3)}" stroke-linecap="round"/>` : '';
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
  if (sp.beard === 'goatee') s += `<path d="M${f1(-rx * 0.5)},${f1(ry * 0.55)} C${f1(-rx * 0.55)},${f1(ry * 0.95)} ${f1(-rx * 0.2)},${f1(ry * 1.12)} 0,${f1(ry * 1.12)} C${f1(rx * 0.2)},${f1(ry * 1.12)} ${f1(rx * 0.55)},${f1(ry * 0.95)} ${f1(rx * 0.5)},${f1(ry * 0.55)} C${f1(rx * 0.3)},${f1(ry * 0.8)} ${f1(-rx * 0.3)},${f1(ry * 0.8)} ${f1(-rx * 0.5)},${f1(ry * 0.55)}Z" fill="${sp.beardCol || '#ECECEC'}" stroke="${OL}" stroke-width="${sw}"/><path d="M${f1(-rx * 0.36)},${f1(ry * 0.52)} C${f1(-rx * 0.2)},${f1(ry * 0.42)} ${f1(rx * 0.2)},${f1(ry * 0.42)} ${f1(rx * 0.36)},${f1(ry * 0.52)}" stroke="${sp.beardCol || '#ECECEC'}" stroke-width="${f1(sw * 2.6)}" fill="none" stroke-linecap="round"/>`;
  if (sp.beard === 'short') s += `<path d="M${f1(-rx * 0.92)},${f1(ry * 0.1)} C${f1(-rx * 0.85)},${f1(ry * 1.15)} ${f1(rx * 0.85)},${f1(ry * 1.15)} ${f1(rx * 0.92)},${f1(ry * 0.1)} C${f1(rx * 0.5)},${f1(ry * 0.5)} ${f1(-rx * 0.5)},${f1(ry * 0.5)} ${f1(-rx * 0.92)},${f1(ry * 0.1)}Z" fill="${sp.beardCol || '#ECECEC'}" stroke="${OL}" stroke-width="${sw}"/>`;
  if (sp.cyborg) s += `<path d="M0,${f1(-ry * 1.0)} C${f1(rx * 0.6)},${f1(-ry)} ${f1(rx + 2)},${f1(-ry * 0.7)} ${f1(rx + 2)},${f1(-ry * 0.15)} C${f1(rx + 2)},${f1(ry * 0.42)} ${f1(rx * 0.62)},${f1(ry * 0.92)} 0,${f1(ry)}Z" fill="#9AA2AE" stroke="${OL}" stroke-width="${sw}"/><path d="M${f1(rx * 0.15)},${f1(-ry * 0.6)} H${f1(rx * 0.8)} M${f1(rx * 0.2)},${f1(ry * 0.5)} H${f1(rx * 0.7)}" stroke="#6A727E" stroke-width="${f1(sw * 1.2)}"/><circle cx="${f1(rx * 0.38)}" cy="${f1(ry * 0.06)}" r="${f1(rx * 0.16)}" fill="#FF3A2A" stroke="${OL}" stroke-width="${sw}"/><circle cx="${f1(rx * 0.38)}" cy="${f1(ry * 0.06)}" r="${f1(rx * 0.4)}" fill="#FF3A2A" opacity="0.25"/>`;
  if (sp.visorBand) s += `<path d="M${f1(-rx - 3)},${f1(-ry * 0.08)} Q0,${f1(-ry * 0.2)} ${f1(rx + 3)},${f1(-ry * 0.08)} L${f1(rx + 2)},${f1(ry * 0.2)} Q0,${f1(ry * 0.1)} ${f1(-rx - 2)},${f1(ry * 0.2)}Z" fill="#5AE0FF" stroke="${OL}" stroke-width="${sw}"/><path d="M${f1(-rx * 0.7)},${f1(ry * 0.02)} H${f1(rx * 0.7)}" stroke="#E8FBFF" stroke-width="${f1(sw * 1.5)}"/>`;
  if (sp.shades) s += `<path d="M${f1(-rx * 0.78)},${f1(-ry * 0.08)} H${f1(rx * 0.78)} L${f1(rx * 0.66)},${f1(ry * 0.22)} H${f1(rx * 0.12)} L0,${f1(ry * 0.06)} L${f1(-rx * 0.12)},${f1(ry * 0.22)} H${f1(-rx * 0.66)}Z" fill="#14141A" stroke="${OL}" stroke-width="${sw}"/><path d="M${f1(-rx * 0.6)},${f1(-ry * 0.02)} l${f1(rx * 0.12)},0" stroke="#8A8E9A" stroke-width="${f1(sw * 1.5)}"/>`;
  if (sp.circlet) s += `<path d="M${f1(-rx - 1)},${f1(-ry * 0.5)} Q0,${f1(-ry * 0.72)} ${f1(rx + 1)},${f1(-ry * 0.5)}" stroke="${sp.circlet}" stroke-width="${f1(sw * 2.4)}" fill="none"/><path d="M0,${f1(-ry * 0.74)} l${f1(rx * 0.09)},${f1(ry * 0.08)} l${f1(-rx * 0.09)},${f1(ry * 0.08)} l${f1(-rx * 0.09)},${f1(-ry * 0.08)}Z" fill="#7AD4FF" stroke="${OL}" stroke-width="${f1(sw * 0.7)}"/>`;
  if (sp.veins) s += `<g stroke="#4ACB4A" stroke-width="${f1(sw * 1.1)}" fill="none" opacity="0.85" stroke-linecap="round"><path d="M${f1(-rx * 0.7)},${f1(ry * 0.1)} l${f1(-rx * 0.12)},${f1(ry * 0.2)} l${f1(rx * 0.06)},${f1(ry * 0.18)} M${f1(rx * 0.6)},${f1(-ry * 0.45)} l${f1(rx * 0.14)},${f1(ry * 0.16)} l${f1(-rx * 0.04)},${f1(ry * 0.2)} M${f1(-rx * 0.3)},${f1(ry * 0.6)} l${f1(-rx * 0.1)},${f1(ry * 0.25)}"/></g>`;
  if (sp.heat) for (const sg of [-1, 1]) s += `<ellipse cx="${f1(sg * rx * 0.38)}" cy="${f1(ry * 0.06)}" rx="${f1(rx * 0.24)}" ry="${f1(rx * 0.17)}" fill="#FF3A2A"/><ellipse cx="${f1(sg * rx * 0.38)}" cy="${f1(ry * 0.06)}" rx="${f1(rx * 0.12)}" ry="${f1(rx * 0.08)}" fill="#FFF0B0"/><circle cx="${f1(sg * rx * 0.38)}" cy="${f1(ry * 0.06)}" r="${f1(rx * 0.5)}" fill="#FF5A2A" opacity="0.3"/>`;
  if (sp.glasses === 'clark') s += `<g fill="#fff" fill-opacity="0.14" stroke="#16161C" stroke-width="${f1(sw * 2)}"><rect x="${f1(-rx * 0.7)}" y="${f1(-ry * 0.12)}" width="${f1(rx * 0.6)}" height="${f1(ry * 0.34)}" rx="${f1(rx * 0.06)}"/><rect x="${f1(rx * 0.1)}" y="${f1(-ry * 0.12)}" width="${f1(rx * 0.6)}" height="${f1(ry * 0.34)}" rx="${f1(rx * 0.06)}"/><path d="M${f1(-rx * 0.1)},${f1(ry * 0.0)} H${f1(rx * 0.1)}" fill="none"/></g>`;
  else if (sp.glasses) s += `<g fill="#fff" fill-opacity="0.18" stroke="#3A3020" stroke-width="${f1(sw * 1.1)}"><rect x="${f1(-rx * 0.66)}" y="${f1(-ry * 0.08)}" width="${f1(rx * 0.56)}" height="${f1(ry * 0.3)}" rx="${f1(rx * 0.08)}"/><rect x="${f1(rx * 0.1)}" y="${f1(-ry * 0.08)}" width="${f1(rx * 0.56)}" height="${f1(ry * 0.3)}" rx="${f1(rx * 0.08)}"/><path d="M${f1(-rx * 0.1)},${f1(ry * 0.02)} H${f1(rx * 0.1)}" fill="none"/></g>`;
  if (sp.domino) s += `<path d="M${f1(-rx * 0.85)},${f1(-ry * 0.02)} C${f1(-rx * 0.7)},${f1(-ry * 0.32)} ${f1(-rx * 0.15)},${f1(-ry * 0.28)} 0,${f1(-ry * 0.12)} C${f1(rx * 0.15)},${f1(-ry * 0.28)} ${f1(rx * 0.7)},${f1(-ry * 0.32)} ${f1(rx * 0.85)},${f1(-ry * 0.02)} C${f1(rx * 0.7)},${f1(ry * 0.3)} ${f1(rx * 0.15)},${f1(ry * 0.25)} 0,${f1(ry * 0.12)} C${f1(-rx * 0.15)},${f1(ry * 0.25)} ${f1(-rx * 0.7)},${f1(ry * 0.3)} ${f1(-rx * 0.85)},${f1(-ry * 0.02)}Z" fill="#14141A" stroke="${OL}" stroke-width="${sw}"/>` + [-1, 1].map(sg => `<ellipse cx="${f1(sg * rx * 0.38)}" cy="${f1(ry * 0.05)}" rx="${f1(rx * 0.17)}" ry="${f1(rx * 0.1)}" fill="#F4F6FF" stroke="${OL}" stroke-width="${f1(sw * 0.8)}"/>`).join('');
  if (sp.goggles) s += `<path d="M${f1(-rx * 0.85)},${f1(-ry * 0.05)} C${f1(-rx * 0.7)},${f1(-ry * 0.3)} ${f1(rx * 0.7)},${f1(-ry * 0.3)} ${f1(rx * 0.85)},${f1(-ry * 0.05)} C${f1(rx * 0.7)},${f1(ry * 0.28)} ${f1(-rx * 0.7)},${f1(ry * 0.28)} ${f1(-rx * 0.85)},${f1(-ry * 0.05)}Z" fill="#1E1B28" stroke="${OL}" stroke-width="${sw}"/>` + [-1, 1].map(sg => `<ellipse cx="${f1(sg * rx * 0.4)}" cy="${f1(ry * 0.02)}" rx="${f1(rx * 0.2)}" ry="${f1(rx * 0.13)}" fill="#5A4A8A" stroke="#8A7AC0" stroke-width="${f1(sw * 0.8)}"/><path d="M${f1(sg * rx * 0.4 - rx * 0.1)},${f1(-ry * 0.02)} l${f1(rx * 0.08)},${f1(-rx * 0.05)}" stroke="#E0D8FF" stroke-width="${f1(sw * 1.2)}" stroke-linecap="round"/>`).join('');
  if (sp.clothMask) s += `<path d="M${f1(-rx - 1)},${f1(ry * 0.22)} C${f1(-rx * 0.5)},${f1(ry * 0.12)} ${f1(rx * 0.5)},${f1(ry * 0.12)} ${f1(rx + 1)},${f1(ry * 0.22)} C${f1(rx * 0.8)},${f1(ry * 0.9)} ${f1(-rx * 0.8)},${f1(ry * 0.9)} ${f1(-rx - 1)},${f1(ry * 0.22)}Z" fill="#1A1A20" stroke="${OL}" stroke-width="${sw}"/>`;
  if (sp.baneMask) s += `<path d="M${f1(-rx * 0.85)},${f1(ry * 0.22)} L${f1(rx * 0.85)},${f1(ry * 0.22)} L${f1(rx * 0.6)},${f1(ry * 0.95)} L${f1(-rx * 0.6)},${f1(ry * 0.95)}Z" fill="#4A4E58" stroke="${OL}" stroke-width="${sw}"/>` + [-0.45, -0.15, 0.15, 0.45].map(k => `<path d="M${f1(rx * k)},${f1(ry * 0.3)} V${f1(ry * 0.88)}" stroke="#2A2C34" stroke-width="${f1(sw * 1.6)}"/>`).join('') + `<path d="M${f1(-rx * 0.85)},${f1(ry * 0.3)} L${f1(-rx - 4)},${f1(-ry * 0.2)} M${f1(rx * 0.85)},${f1(ry * 0.3)} L${f1(rx + 4)},${f1(-ry * 0.2)}" stroke="#2A2C34" stroke-width="${f1(sw * 2.2)}"/><circle cx="${f1(rx * 0.75)}" cy="${f1(ry * 0.75)}" r="${f1(rx * 0.14)}" fill="#7A8A3A" stroke="${OL}" stroke-width="${sw}"/>`;
  if (sp.scar) s += `<path d="M${f1(rx * 0.02)},${f1(-ry * 1.0)} C${f1(rx * 0.1)},${f1(-ry * 0.4)} ${f1(-rx * 0.05)},${f1(ry * 0.3)} ${f1(rx * 0.05)},${f1(ry * 1.0)} L${f1(rx * 0.6)},${f1(ry * 0.85)} C${f1(rx * 1.05)},${f1(ry * 0.3)} ${f1(rx * 1.05)},${f1(-ry * 0.6)} ${f1(rx * 0.5)},${f1(-ry * 0.95)}Z" fill="#9A5A7A" opacity="0.92"/><circle cx="${f1(rx * 0.38)}" cy="${f1(ry * 0.06)}" r="${f1(rx * 0.2)}" fill="#F6E04A" stroke="${OL}" stroke-width="${sw}"/><circle cx="${f1(rx * 0.38)}" cy="${f1(ry * 0.06)}" r="${f1(rx * 0.07)}" fill="#C8202F"/><path d="M${f1(rx * 0.15)},${f1(ry * 0.6)} L${f1(rx * 0.6)},${f1(ry * 0.6)}" stroke="#F4F0E8" stroke-width="${f1(sw * 2.5)}" stroke-dasharray="${f1(sw * 1.5)},${f1(sw)}"/>`;
  if (sp.bandage) s += `<path d="M${f1(-rx - 2)},${f1(-ry * 0.5)} Q0,${f1(-ry * 0.72)} ${f1(rx + 2)},${f1(-ry * 0.5)} L${f1(rx + 2)},${f1(-ry * 0.3)} Q0,${f1(-ry * 0.52)} ${f1(-rx - 2)},${f1(-ry * 0.3)}Z" fill="#F4F2EC" stroke="${OL}" stroke-width="${sw}"/><g transform="translate(${f1(rx * 0.55)},${f1(ry * 0.35)}) rotate(-25)"><rect x="${f1(-rx * 0.22)}" y="${f1(-ry * 0.08)}" width="${f1(rx * 0.44)}" height="${f1(ry * 0.16)}" rx="${f1(ry * 0.05)}" fill="#E8C49A" stroke="${OL}" stroke-width="${f1(sw * 0.8)}"/></g><path d="M${f1(-rx * 0.6)},${f1(ry * 0.4)} l${f1(rx * 0.12)},${f1(ry * 0.1)}" stroke="#B5444A" stroke-width="${f1(sw * 1.2)}" stroke-linecap="round"/>`;
  if (sp.brute) s += `<path d="M${f1(-rx * 0.82)},${f1(-ry * 0.22)} Q${f1(-rx * 0.4)},${f1(-ry * 0.42)} 0,${f1(-ry * 0.2)} Q${f1(rx * 0.4)},${f1(-ry * 0.42)} ${f1(rx * 0.82)},${f1(-ry * 0.22)}" stroke="${sp.noseCol}" stroke-width="${f1(sw * 2.2)}" fill="none" opacity="0.7"/><path d="M${f1(-rx * 0.62)},${f1(ry * 0.3)} q${f1(rx * 0.08)},${f1(ry * 0.3)} ${f1(rx * 0.22)},${f1(ry * 0.42)} M${f1(rx * 0.62)},${f1(ry * 0.3)} q${f1(-rx * 0.08)},${f1(ry * 0.3)} ${f1(-rx * 0.22)},${f1(ry * 0.42)}" stroke="${sp.noseCol}" stroke-width="${f1(sw * 1.2)}" fill="none" opacity="0.6"/>`;
  if (sp.scales) s += [[-0.6, -0.5], [0.55, -0.55], [-0.7, 0.3], [0.68, 0.25], [0, -0.75]].map(([a, b]) => `<path d="M${f1(rx * a - 5)},${f1(ry * b)} l5,-6 l5,6 l-5,6Z" fill="#5A4E42" opacity="0.6"/>`).join('');
  if (sp.chin) { const n = sp.kid ? 4 : 6; for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * rx * 0.14; s += `<path d="M${f1(x)},${f1(ry * 0.72)} L${f1(x * 1.08)},${f1(ry * 0.96)}" stroke="${sp.noseCol}" stroke-width="${f1(sw * 1.3)}" stroke-linecap="round" opacity="0.85"/>`; }
    s += `<path d="M${f1(-rx * 0.55)},${f1(ry * 0.7)} Q0,${f1(ry * 0.62)} ${f1(rx * 0.55)},${f1(ry * 0.7)}" stroke="${sp.noseCol}" stroke-width="${f1(sw * 1.1)}" fill="none" opacity="0.7"/>`; }
  if (sp.gmarks) for (const sg of [-1, 1]) s += [0, 1, 2].map(i => `<circle cx="${f1(sg * rx * (0.34 + i * 0.1))}" cy="${f1(ry * (0.26 + i * 0.03))}" r="${f1(rx * 0.035)}" fill="#D8E4EC"/>`).join('');
  if (sp.nmetal) s += `<path d="M${f1(rx * 0.05)},${f1(-ry)} C${f1(rx * 0.6)},${f1(-ry)} ${f1(rx + 2)},${f1(-ry * 0.7)} ${f1(rx + 2)},${f1(-ry * 0.1)} L${f1(rx * 0.62)},${f1(-ry * 0.12)} C${f1(rx * 0.5)},${f1(-ry * 0.5)} ${f1(rx * 0.3)},${f1(-ry * 0.6)} ${f1(rx * 0.05)},${f1(-ry * 0.62)}Z" fill="#9AA2B0" stroke="${OL}" stroke-width="${sw}"/><path d="M${f1(rx * 0.2)},${f1(-ry * 0.82)} L${f1(rx * 0.75)},${f1(-ry * 0.5)}" stroke="#6A7280" stroke-width="${f1(sw)}"/><circle cx="${f1(rx * 0.55)}" cy="${f1(-ry * 0.7)}" r="${f1(rx * 0.05)}" fill="#6A7280"/>`;
  if (sp.wface) s += `<path d="M${f1(-rx * 0.9)},${f1(-ry * 0.6)} Q0,${f1(-ry * 0.4)} ${f1(rx * 0.9)},${f1(-ry * 0.6)} L${f1(rx)},${f1(ry)} L${f1(-rx)},${f1(ry)}Z" fill="#0A0608" opacity="0.4"/>`;
  if (sp.vgem) s += `<path d="M0,${f1(-ry * 0.72)} L${f1(rx * 0.13)},${f1(-ry * 0.6)} L0,${f1(-ry * 0.48)} L${f1(-rx * 0.13)},${f1(-ry * 0.6)}Z" fill="#FFD83A" stroke="${OL}" stroke-width="${sw}"/><circle cx="0" cy="${f1(-ry * 0.6)}" r="${f1(rx * 0.35)}" fill="#FFD83A" opacity="0.3"/><path d="M${f1(-rx * 0.5)},${f1(-ry * 0.3)} Q0,${f1(-ry * 0.45)} ${f1(rx * 0.5)},${f1(-ry * 0.3)}" stroke="#8A2A30" stroke-width="${f1(sw)}" fill="none"/>`;
  // слёзы / пот
  if (expr === 'cry') { const ph = (t * 1.4) % 1; for (const sg of [-1, 1]) s += `<path d="M${f1(sg * rx * 0.42)},${f1(ry * 0.14)} Q${f1(sg * rx * 0.46)},${f1(ry * 0.5)} ${f1(sg * rx * 0.44)},${f1(ry * 0.75)}" stroke="#7EC8F0" stroke-width="${f1(rx * 0.09)}" fill="none" stroke-linecap="round" opacity="0.85"/><circle cx="${f1(sg * rx * 0.44)}" cy="${f1(ry * (0.75 + ph * 0.5))}" r="${f1(rx * 0.06)}" fill="#7EC8F0" opacity="${f1(1 - ph)}"/>`; }
  if (expr === 'sweat') { const dy = (t * 30) % 26; s += `<path transform="translate(${f1(rx * 0.95)},${f1(-ry * 0.5 + dy)}) scale(${f1(rx / 40)})" d="M0,-12 Q8,0 5,6 A6,6 0 1 1 -5,6 Q-8,0 0,-12Z" fill="#9AD8F5" stroke="${OL}" stroke-width="2"/>`; }
  return s;
}
function helmet(sp, sw) {
  const { rx, ry } = sp;
  return `<path d="M${f1(-rx - 9)},${f1(ry * 0.55)} C${f1(-rx - 12)},${f1(-ry * 1.25)} ${f1(rx + 12)},${f1(-ry * 1.25)} ${f1(rx + 9)},${f1(ry * 0.55)} Q${f1(rx * 0.6)},${f1(ry * 1.08)} 0,${f1(ry * 1.08)} Q${f1(-rx * 0.6)},${f1(ry * 1.08)} ${f1(-rx - 9)},${f1(ry * 0.55)}Z" fill="${sp.helmCol || '#C8202F'}" stroke="${OL}" stroke-width="${sw}"/>
    <path d="M${f1(-rx * 0.82)},${f1(-ry * 0.12)} Q0,${f1(-ry * 0.3)} ${f1(rx * 0.82)},${f1(-ry * 0.12)} L${f1(rx * 0.74)},${f1(ry * 0.3)} Q0,${f1(ry * 0.18)} ${f1(-rx * 0.74)},${f1(ry * 0.3)}Z" fill="${sp.visor || '#1A0A12'}" stroke="${OL}" stroke-width="${sw}"/>
    <path d="M${f1(-rx * 0.6)},${f1(-ry * 0.08)} L${f1(-rx * 0.3)},${f1(-ry * 0.12)}" stroke="#FF8A8A" stroke-width="${f1(sw * 2)}" stroke-linecap="round" opacity="0.6"/>
    <path d="M${f1(-rx * 0.5)},${f1(-ry * 0.75)} Q${f1(-rx * 0.1)},${f1(-ry * 0.98)} ${f1(rx * 0.3)},${f1(-ry * 0.88)}" stroke="#FF9A9A" stroke-width="${f1(sw * 3)}" fill="none" stroke-linecap="round" opacity="0.5"/>`;
}
function head(sp, expr, t, o) {
  const { rx, ry } = sp, sw = o.sw; sp._sw = sw;
  const shape = `M${f1(-rx)},${f1(-ry * 0.15)} C${f1(-rx)},${f1(-ry * 0.85)} ${f1(-rx * 0.55)},${f1(-ry)} 0,${f1(-ry)} C${f1(rx * 0.55)},${f1(-ry)} ${f1(rx)},${f1(-ry * 0.85)} ${f1(rx)},${f1(-ry * 0.15)} C${f1(rx)},${f1(ry * 0.42)} ${f1(rx * (sp.jaw || (sp.fem ? 0.5 : 0.62)))},${f1(ry * 0.92)} 0,${f1(ry)} C${f1(-rx * (sp.jaw || (sp.fem ? 0.5 : 0.62)))},${f1(ry * 0.92)} ${f1(-rx)},${f1(ry * 0.42)} ${f1(-rx)},${f1(-ry * 0.15)}Z`;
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
  s += eyes(sp, expr, t, o) + brows(sp, expr, o) + (sp.beard ? '' : mouth(sp, expr, t, o)) + faceExtras(sp, expr, t, o) + (sp.beard ? mouth(sp, expr, t, o) : '') + hair(sp, 1);
  if (sp.iron) { s += `<path d="M${f1(-rx - 6)},${f1(ry * 0.4)} C${f1(-rx - 8)},${f1(-ry * 1.2)} ${f1(rx + 8)},${f1(-ry * 1.2)} ${f1(rx + 6)},${f1(ry * 0.4)} Q${f1(rx * 0.6)},${f1(ry * 1.06)} 0,${f1(ry * 1.06)} Q${f1(-rx * 0.6)},${f1(ry * 1.06)} ${f1(-rx - 6)},${f1(ry * 0.4)}Z" fill="#B8202A" stroke="${OL}" stroke-width="${sw}"/>`;
    s += `<path d="M${f1(-rx * 0.72)},${f1(-ry * 0.45)} H${f1(rx * 0.72)} L${f1(rx * 0.66)},${f1(ry * 0.55)} L${f1(rx * 0.3)},${f1(ry * 0.92)} H${f1(-rx * 0.3)} L${f1(-rx * 0.66)},${f1(ry * 0.55)}Z" fill="#E8B83A" stroke="${OL}" stroke-width="${sw}" stroke-linejoin="round"/>`;
    s += [-1, 1].map(g => `<path d="M${f1(g * rx * 0.16)},${f1(ry * 0.02)} L${f1(g * rx * 0.56)},${f1(-ry * 0.04)} L${f1(g * rx * 0.5)},${f1(ry * 0.1)} L${f1(g * rx * 0.18)},${f1(ry * 0.12)}Z" fill="#E8FBFF" stroke="${OL}" stroke-width="${f1(sw * 0.7)}"/><circle cx="${f1(g * rx * 0.36)}" cy="${f1(ry * 0.05)}" r="${f1(rx * 0.3)}" fill="#9AE8FF" opacity="0.25"/>`).join('') + `<path d="M${f1(-rx * 0.3)},${f1(ry * 0.62)} H${f1(rx * 0.3)}" stroke="${OL}" stroke-width="${f1(sw * 1.2)}"/>`; }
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
  young: { leg: 282, torso: 188, neck: 16, rx: 40, ry: 51, shw: 74, hip: 50, aw: 29, lw: 33, hr: 15 },
  titan: { leg: 292, torso: 222, neck: 12, rx: 43, ry: 53, shw: 108, hip: 64, aw: 42, lw: 45, hr: 22 },
  hulk: { leg: 268, torso: 228, neck: 8, rx: 44, ry: 50, shw: 128, hip: 70, aw: 58, lw: 56, hr: 36 },
  brute: { leg: 280, torso: 240, neck: 6, rx: 40, ry: 50, shw: 136, hip: 72, aw: 58, lw: 58, hr: 34 },
};
const THUG = [
  { hair: 'beanie', hatCol: '#3A3A44', top: '#2E2E36', pants: '#22262E', stubble: 1 },
  { hair: 'cap', hatCol: '#7A2A2A', top: '#4A3A2E', pants: '#2E2E36', stubble: 1 },
  { hair: 'buzz', hairCol: '#2A2420', top: '#3A4A3A', pants: '#2A2A32', stubble: 1, beard: 'short', beardCol: '#2A2420' },
];
const CIV = [
  { build: 'f', hair: 'long', hairCol: '#3A2418', top: '#C8553D', pants: '#2E3A56', lips: '#C0444F' },
  { hair: 'short', hairCol: '#2A2018', top: '#3E6EA8', pants: '#3A3A44' },
  { build: 'f', hair: 'bob', hairCol: '#1E1B22', top: '#2E9E8F', pants: '#3A3A44', lips: '#B5444F', skin: '#C89A74' },
  { hair: 'curly', hairCol: '#3A2A20', top: '#D9A33A', pants: '#2E3240', skin: '#A8744E' },
  { build: 'f', hair: 'bun', hairCol: '#6B4226', top: '#7B5EA8', pants: '#2E3240', lips: '#C0444F' },
  { hair: 'buzz', hairCol: '#1E1B22', top: '#5A8A5A', pants: '#2E3240', stubble: 1, skin: '#E0B48C' },
  { hair: 'short', hairCol: '#C8A050', top: '#E8E4DA', pants: '#4A4A56', coat: 'suit', shirt: '#fff', tie: '#7A2E3A' },
];
const SUP = { top: '#2E62BE', pants: '#2E62BE', shoes: '#B81E2C', boots: '#B81E2C', cape: '#C8202F', capeIn: '#94141F', sup: 1, belt: '#F2C43A', gloves: 0 };
function castSpec(code, outfit, seed, ctx) {
  const S = { build: 'm', skin: SKIN, eye: '#4A3020', hair: 'short', hairCol: '#2A2018', top: '#4A5060', pants: '#2E3240', shoes: '#1E1E24' };
  const scene = ctx.scene || '', fl = ctx.flags || [];
  const HULK = { build: 'hulk', skin: '#62A84A', noseCol: '#3E7A2E', hair: 'hulk', hairCol: '#16201A', browCol: '#16201A', top: '#62A84A', muscle: 1, bareArms: 1, pants: '#5E3E86', ragged: 1, shoes: 'bare', eye: '#2E7A22', jaw: 0.82, brute: 1, lips: '#3E7A2E' };
  const PUR = { skin: '#8E6EAE', noseCol: '#5E4282', lips: '#5E4282', hair: 'bald', browCol: '#4A3468', eye: '#3A6AB8', chin: 1, jaw: 0.86 };
  const ROBE = ['#E8E2F0', '#D8E6EA', '#F2E6D4', '#E4D8EE'], TSK = ['#E2C8D2', '#D2BAC8', '#EAD2D6', '#C8B0BE'];
  switch (code) {
    case 'h': Object.assign(S, PUR);
      switch (outfit || 'armor') {
        case 'kid': Object.assign(S, { build: 'kid', top: '#7A8AA8', sleeve: '#7A8AA8', tunic: '#C8A040', pants: '#4A4A5E', shoes: '#5A4A3A', jaw: 0.7 }); break;
        case 'young': Object.assign(S, { build: 'young', robe: '#DCD6E8', trim: '#C8A040', top: '#DCD6E8', sleeve: '#DCD6E8', pants: '#5A5470', shoes: '#4A3A2A' }); break;
        case 'farm': Object.assign(S, { build: 'titan', top: '#B8A27A', bareArms: 1, muscleLite: 1, tunic: '#6A5232', pants: '#6A5A44', shoes: '#4A3A2A' }); break;
        default: Object.assign(S, { build: 'titan', top: '#2E3E7A', sleeve: '#2E3E7A', pants: '#2E3E7A', shoes: '#E8B23A', boots: '#E8B23A', tarmor: 1 });
      }
      if (outfit !== 'kid' && outfit !== 'young' && (fl.includes('gauntlet') || (outfit !== 'farm' && window.TN_GL))) S.gauntlet = 1;
      break;
    case 'z': if (outfit === 'kid') Object.assign(S, { build: 'kid', skin: '#6AB87A', noseCol: '#3E8A52', hair: 'bob', hairCol: '#2A1A2E', top: '#9A8A72', sleeve: '#9A8A72', pants: '#5A4E44', shoes: '#4A3A2A', eye: '#3A2A20', cheek: 1, _fem: 1 });
      else Object.assign(S, { build: 'f', skin: '#5EAA6E', noseCol: '#3A7A4A', hair: 'long', hairCol: '#2A1A2E', browCol: '#1A1020', top: '#3A2E3A', jacket: '#4A2E3E', pants: '#2A2430', shoes: '#1E1A22', boots: '#1E1A22', lips: '#3A6A44', eye: '#3A2A20', gmarks: 1 });
      break;
    case 'n': Object.assign(S, { build: 'kid', skin: '#5A7AC8', noseCol: '#3A5498', lips: '#3A5498', hair: 'bald', browCol: '#2A3A6A', top: '#3A3A4A', sleeve: '#3A3A4A', pants: '#2A2A36', shoes: '#1E1E24', eye: '#1E1A2A', nmetal: 1, metalArm: 1, _fem: 1 }); break;
    case 'g': Object.assign(S, HULK); if (ctx.expr === 'angry') S.veins = 1; break;
    case 'o': { const V = [
        { skin: '#8E929C', noseCol: '#5E626C', hair: 'bald', robe: '#22222C', trim: '#6A6E7A', top: '#22222C', eye: '#C8C0A0', jaw: 0.6 },
        { build: 'brute', skin: '#6E6A76', noseCol: '#4A4652', hair: 'vspike', brute: 1, muscle: 1, bareArms: 1, top: '#6E6A76', pants: '#26262E', eye: '#E8C040', jaw: 0.85 },
        { build: 'f', skin: '#3E4E82', noseCol: '#2A365E', hair: 'doom', top: '#1E1E28', pants: '#1E1E28', armor: 1, lips: '#2A365E', eye: '#E8E0D0' },
        { skin: '#4E4E58', noseCol: '#34343C', hair: 'bald', top: '#2A2430', pants: '#22202A', armor: 1, cape: '#3A2A3E', capeIn: '#2A1E2E', eye: '#E8D040', jaw: 0.55 }];
      Object.assign(S, V[seed % 4], { shoes: '#1E1E24' }); if (S.build === 'f') S._fem = 1; break; }
    case 'r': Object.assign(S, { hair: 'jor', hairCol: '#C89A4A', browCol: '#A87A3A', beard: 'short', beardCol: '#B88A40', top: '#2A2E3A', sleeve: '#2A2E3A', armor: 1, cape: '#B8202A', capeIn: '#8A141E', pants: '#22262E', shoes: '#1E1E24', boots: '#3A3E48', eye: '#4A6AA8', skin: '#F0CBA8' }); break;
    case 'i': Object.assign(S, { hair: 'bald', iron: 1, top: '#B8202A', sleeve: '#B8202A', pants: '#B8202A', shoes: '#E8B83A', boots: '#E8B83A', gloves: '#E8B83A', arc: 1, skin: '#B8202A' }); break;
    case 's': Object.assign(S, { hair: 'short', hairCol: '#2A2018', gray: 1, beard: 'goatee', beardCol: '#2A2018', top: '#2A3A6A', sleeve: '#2A3A6A', pants: '#22283E', shoes: '#3A2A22', cape: '#B8202A', capeIn: '#8A141E', collar: '#B8202A', belt: '#8A5A2E', eye: '#4A6A5A', skin: '#F0CBA8' }); break;
    case 'c': Object.assign(S, [{ hair: 'short', hairCol: '#D8D4DC', beard: 'short', beardCol: '#E0DCE4' }, { build: 'f', hair: 'bun', hairCol: '#5A4A5A', _fem: 1 }, { hair: 'bald' }, { hair: 'gordon', hairCol: '#8A8090', gray: 1 }][seed % 4], { skin: TSK[seed % 4], robe: ROBE[seed % 4], trim: '#C8A040', top: ROBE[seed % 4], sleeve: ROBE[seed % 4] }); break;
    case 'w': Object.assign(S, { hair: 'bald', skin: '#2A2226', noseCol: '#1A1416', robe: '#2E2A3A', trim: '#5A5070', top: '#2E2A3A', sleeve: '#2E2A3A', hood: 1, monster: 1, monsterCol: '#D85A3A', wface: 1, pants: '#18161E', shoes: '#18161E' }); break;
    case 'k': Object.assign(S, CIV[seed % CIV.length]); if (S.build === 'f') S._fem = 1;
      S.coat = 0; S.shirt = 0; S.tie = 0;
      if (['titan', 'council', 'ruins'].includes(scene)) Object.assign(S, { skin: TSK[seed % 4], robe: ROBE[seed % 4], trim: '#C8A040', top: ROBE[seed % 4] });
      else if (scene === 'zeh') Object.assign(S, { skin: ['#6AB87A', '#5AA88A', '#7AC88A'][seed % 3], noseCol: '#3E8A52', top: ['#B89A6A', '#8A7A9A', '#A86A5A'][seed % 3], pants: '#5A4E44' });
      else if (scene === 'xandar') Object.assign(S, { top: '#2E5A9A', sleeve: '#2E5A9A', pants: '#C8CCD4', armor: 1, hair: seed % 2 ? 'police' : S.hair });
      else if (scene === 'asgard') Object.assign(S, { top: ['#6A5A44', '#5A5E66', '#7A4A3A'][seed % 3], pants: '#3A3A44', beard: S._fem ? 0 : 'short', beardCol: S.hairCol });
      else if (scene === 'wakanda') Object.assign(S, { skin: ['#6A4A34', '#5A3A28', '#7A5238'][seed % 3], noseCol: '#4A2E20', top: '#8A2030', sleeve: '#8A2030', tunic: '#E8B83A', pants: '#2A2228', hair: S._fem ? 'buzz' : 'buzz', hairCol: '#1A1414' });
      if (outfit === 'kid') Object.assign(S, { build: 'kid', hair: S._fem ? 'bob' : 'kid', cheek: 1, robe: 0, top: ['#C8A8E8', '#9AC8E8', '#F2C8A0', '#A8D8B8'][seed % 4], sleeve: 0 });
      break;
    case 'v': Object.assign(S, { hair: 'bald', skin: '#B8404A', noseCol: '#8A2A30', lips: '#8A2A30', browCol: '#6A1E24', eye: '#3A5A8A', top: '#2E6A4A', sleeve: '#2E6A4A', pants: '#2E6A4A', shoes: '#B8404A', cape: '#E8B83A', capeIn: '#B8862A', vgem: 1, jaw: 0.66 }); break;
  }
  Object.assign(S, BUILD[S.build]);
  if (S._fem) S.fem = 1;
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
    case 'lift': { const wob = Math.sin(t * 6 + seed) * 4; E = [sg * (shw + 26), yS - 60 + wob]; Hd = [sg * (shw - 4), yS - 160 + wob]; break; }
    case 'cradle': E = [sg * (shw + 14), yS + UA * 0.88]; Hd = [sg * shw * 0.3, yS + UA * 0.72 + (sg > 0 ? -6 : 6)]; break;
    case 'kick': E = [sg * (shw + 44), yS + UA * 0.45]; Hd = [sg * (shw + 96), yS + UA * 0.2 + sg * 10]; break;
    case 'fly': if (sg === dir) { E = [sg * (shw * 0.5), yS - 92]; Hd = [sg * (shw * 0.25), yS - 190]; } else { E = [sg * (shw + 10), yS + UA * 0.95]; Hd = [sg * (shw + 4), yS + UA + FA * 0.9]; } break;
    case 'fly2': E = [sg * (shw * 0.55), yS - 92]; Hd = [sg * (shw * 0.3), yS - 190]; break;
    case 'fist': if (sg === -1) { E = [-(shw + 46), yS + UA * 0.5]; Hd = [-(shw * 0.55), yS - 30]; } break;
    case 'snap': if (sg === -1) { const k = Math.sin(t * 3) * 4; E = [-(shw + 40), yS - 40 + k]; Hd = [-(shw + 20), yS - 150 + k]; } break;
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
    case 'kick': { const k = ease.outCubic(clamp((t % 2.4) / 0.35)); return { dy: 0, l: { H: [-hip * 0.5, yH + 6], K: [-hip * 0.55, yH / 2], F: [-hip * 0.6, -6] }, r: { H: [hip * 0.5, yH + 6], K: [hip * 0.5 + leg * 0.42 * k, yH * (0.5 + 0.35 * k)], F: [hip * 0.6 + leg * 0.85 * k, -6 - leg * 0.75 * k] } }; }
    case 'fly': case 'fly2': return { dy: 0, l: { H: [-hip * 0.42, yH + 6], K: [-hip * 0.36, yH / 2], F: [-hip * 0.3, -6] }, r: { H: [hip * 0.42, yH + 6], K: [hip * 0.5 + 18, yH / 2 + 10], F: [hip * 0.4 + 6, -20] } };
    case 'punch': { const d = leg * 0.1; return { dy: d, l: { H: [-hip * 0.5, yH + d], K: [-hip * 1.4, yH * 0.5 + d * 0.5], F: [-hip * 2.2, -6] }, r: { H: [hip * 0.5, yH + d], K: [hip * 1.5, yH * 0.52], F: [hip * 1.55, -6] } }; }
  }
  return { dy: 0, l: st(-1), r: st(1) };
}

// ===== персонаж целиком. Локальные координаты: (0,0) = точка между ступнями =====
// o: {t, seed, talk, k (экранный масштаб), gaze, dir, flags, scene}
function person(code, expr, pose, outfit, o) {
  const t = o.t || 0, seed = o.seed || 0;
  const sp = castSpec(code, outfit, seed, Object.assign({ expr }, o));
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
    const isFly = pose === 'fly' || pose === 'fly2';
    const fl = Math.sin(t * (isFly ? 9 : 2.4) + seed) * (isFly ? 22 : 10) + (pose === 'run' ? 30 : 0) + (isFly ? 20 : 0), bot = isFly ? 90 + Math.sin(t * 7 + seed) * 20 : sp.capeTorn ? yH + sp.leg * 0.45 : -18, w0 = sp.shw + 6;
    let d = `M${-w0},${f1(yS + 6)} C${f1(-w0 - 30 - fl * 0.3)},${f1(yS + 90)} ${f1(-w0 - 50 - fl)},${f1((yS + bot) / 2 + 60)} ${f1(-w0 - 66 - fl)},${f1(bot)}`;
    const n = 5, xa = -w0 - 66 - fl, xb = w0 + 66 + fl * 0.6;
    if (sp.capeTorn) for (let i = 0; i < 9; i++) { const x1 = lerp(xa, xb, (i + 1) / 9), xm = lerp(xa, xb, (i + 0.5) / 9); d += ` L${f1(xm)},${f1(bot - 30 - (i * 37 % 50))} L${f1(x1)},${f1(bot + (i % 3) * 14)}`; }
    else for (let i = 0; i < n; i++) { const x1 = lerp(xa, xb, (i + 1) / n), xm = lerp(xa, xb, (i + 0.5) / n); d += ` Q${f1(xm)},${f1(bot - 26 + (isFly ? Math.sin(t * 11 + i) * 18 : 0))} ${f1(x1)},${f1(bot + (isFly ? Math.sin(t * 9 + i * 2) * 12 : 0))}`; }
    d += ` C${f1(w0 + 50 + fl * 0.6)},${f1((yS + bot) / 2 + 60)} ${f1(w0 + 30)},${f1(yS + 90)} ${w0},${f1(yS + 6)}Z`;
    s += `<path d="${d}" fill="${sp.cape}" stroke="${OL}" stroke-width="${sw}" stroke-linejoin="round"/><path d="M${f1(-w0 + 10)},${f1(yS + 30)} L${f1(-w0 - 20 - fl * 0.5)},${f1(bot - 20)} M${f1(w0 - 10)},${f1(yS + 30)} L${f1(w0 + 24 + fl * 0.3)},${f1(bot - 20)}" stroke="${sp.capeIn}" stroke-width="${f1(sw * 3)}" opacity="0.6"/>`;
  }
  if (sp.tubes) s += `<path d="M${f1(-sp.shw * 0.5)},${f1(yS + 10)} C${f1(-sp.shw * 0.9)},${f1(yS - 40)} ${f1(-sp.rx * 1.2)},${f1(hc + sp.ry * 0.9)} ${f1(-sp.rx * 0.8)},${f1(hc + sp.ry * 0.5)} M${f1(sp.shw * 0.5)},${f1(yS + 10)} C${f1(sp.shw * 0.9)},${f1(yS - 40)} ${f1(sp.rx * 1.2)},${f1(hc + sp.ry * 0.9)} ${f1(sp.rx * 0.8)},${f1(hc + sp.ry * 0.5)}" stroke="#5A8A3A" stroke-width="${f1(sw * 4)}" fill="none" stroke-linecap="round"/>`;
  // ноги
  const legCol = sp.pants, lw = sp.lw;
  for (const lg of [L.l, L.r]) {
    if (sp.ragged) { const mid = [lerp(lg.H[0], lg.K[0], 1.25), lerp(lg.H[1], lg.K[1], 1.25)], dx = lg.H[0] < 0 ? -1 : 1; s += seg([lg.H, lg.K, lg.F], lw * 0.9, sp.skin, sw) + seg([lg.H, mid], lw * 1.12, legCol, sw, 'butt') + `<path d="M${f1(mid[0] - lw * 0.62)},${f1(mid[1] - 4)} l${f1(lw * 0.2)},${f1(lw * 0.5)} l${f1(lw * 0.22)},${f1(-lw * 0.3)} l${f1(lw * 0.2)},${f1(lw * 0.42)} l${f1(lw * 0.22)},${f1(-lw * 0.34)} l${f1(lw * 0.2)},${f1(lw * 0.3)} L${f1(mid[0] + lw * 0.62)},${f1(mid[1] - 4)}Z" fill="${legCol}" stroke="${OL}" stroke-width="${sw}" stroke-linejoin="round"/>`; }
    else if (sp.shorts) { const mid = [lerp(lg.H[0], lg.K[0], 0.75), lerp(lg.H[1], lg.K[1], 0.75)]; s += seg([lg.H, lg.K, lg.F], lw * 0.82, sp.skin, sw) + seg([lg.H, mid], lw, legCol, sw, 'butt') + seg([[lg.F[0], lg.F[1] - 34], [lg.F[0], lg.F[1] - 4]], lw * 0.84, sp.socks || '#fff', sw * 0.5, 'butt'); }
    else s += seg([lg.H, lg.K, lg.F], lw, legCol, sw);
    const sc = sp.shoes === 'bare' ? sp.skin : sp.shoes, dx = lg.F[0] < 0 ? -1 : 1;
    s += `<path d="M${f1(lg.F[0] - lw * 0.55)},${f1(lg.F[1] + 6)} Q${f1(lg.F[0] - lw * 0.5)},${f1(lg.F[1] - lw * 0.55)} ${f1(lg.F[0] + dx * lw * 0.2)},${f1(lg.F[1] - lw * 0.45)} Q${f1(lg.F[0] + dx * lw * 0.95)},${f1(lg.F[1] - lw * 0.2)} ${f1(lg.F[0] + dx * lw * 0.95)},${f1(lg.F[1] + 6)}Z" fill="${sc}" stroke="${OL}" stroke-width="${sw}"/>`;
    if (sp.boots) s += seg([[lerp(lg.K[0], lg.F[0], 0.38), lerp(lg.K[1], lg.F[1], 0.38)], lg.F], lw * 1.08, sp.boots, sw * 0.4, 'butt') + `<path d="M${f1(lerp(lg.K[0], lg.F[0], 0.38) - lw * 0.56)},${f1(lerp(lg.K[1], lg.F[1], 0.38))} q${f1(lw * 0.56)},10 ${f1(lw * 1.12)},0" stroke="${OL}" stroke-width="${f1(sw)}" fill="${sp.boots}"/>`;
    if (sp.torn) s += `<path d="M${f1(lg.K[0] - 6)},${f1(lg.K[1] - 30)} l10,8 l-4,10 l9,6" stroke="#C89A84" stroke-width="5" fill="none"/>`;
    if (sp.bat || sp.robin) s += seg([[lg.K[0], lg.K[1] + (lg.F[1] - lg.K[1]) * 0.45], lg.F], lw * 1.06, sp.shoes, sw * 0.4, 'butt');
  }
  // туловище
  let g = '';
  const { shw, hip } = sp, top = sp.dress || sp.top;
  const torsoD = `M${f1(-shw + 10)},${f1(yS)} Q${f1(-shw)},${f1(yS)} ${f1(-shw)},${f1(yS + 16)} L${f1(-hip - 3)},${f1(yH + 8)} L${f1(hip + 3)},${f1(yH + 8)} L${f1(shw)},${f1(yS + 16)} Q${f1(shw)},${f1(yS)} ${f1(shw - 10)},${f1(yS)}Z`;
  if (sp.dress) { // платье: юбка до колен (у невесты — до пола)
    const ky = sp.gown ? -4 : sp.apron ? yH + sp.leg * 0.62 : yH + sp.leg * 0.5;
    g += `<path d="M${f1(-hip)},${f1(yH - 20)} L${f1(-hip - (sp.gown ? 90 : 38))},${f1(ky)} Q0,${f1(ky + 14)} ${f1(hip + (sp.gown ? 90 : 38))},${f1(ky)} L${f1(hip)},${f1(yH - 20)}Z" fill="${sp.dress}" stroke="${OL}" stroke-width="${sw}"/>`;
  }
  if (sp.split) g += `<path d="${torsoD}" fill="${sp.top}" stroke="${OL}" stroke-width="${sw}"/><path d="M0,${f1(yS)} L${f1(shw - 10)},${f1(yS)} Q${f1(shw)},${f1(yS)} ${f1(shw)},${f1(yS + 16)} L${f1(hip + 3)},${f1(yH + 8)} L0,${f1(yH + 8)}Z" fill="${sp.split}" stroke="${OL}" stroke-width="${sw}"/>`;
  else g += `<path d="${torsoD}" fill="${top}" stroke="${OL}" stroke-width="${sw}"/>`;
  if (sp.muscle || sp.muscleLite) { const k = sp.muscleLite ? 0.6 : 1, mc = sp.noseCol || '#C8906A';
    g += `<path d="M${f1(-shw * 0.88)},${f1(yS + 18)} Q${f1(-shw * 0.45)},${f1(yS + sp.torso * 0.42)} ${f1(-4)},${f1(yS + sp.torso * 0.34)} M${f1(shw * 0.88)},${f1(yS + 18)} Q${f1(shw * 0.45)},${f1(yS + sp.torso * 0.42)} ${f1(4)},${f1(yS + sp.torso * 0.34)} M0,${f1(yS + 10)} V${f1(yS + sp.torso * 0.36)}" stroke="${mc}" stroke-width="${f1(sw * 1.6 * k)}" fill="none" opacity="0.75" stroke-linecap="round"/>`;
    if (!sp.muscleLite) g += `<path d="M${f1(-shw * 0.62)},${f1(yS + 2)} L${f1(-sp.rx * 0.5)},${f1(yS - sp.neck - 18)} L${f1(sp.rx * 0.5)},${f1(yS - sp.neck - 18)} L${f1(shw * 0.62)},${f1(yS + 2)}Z" fill="${sp.skin}" stroke="${OL}" stroke-width="${sw}" stroke-linejoin="round"/>` + [0.5, 0.64, 0.78].map(q => `<path d="M${f1(-hip * 0.62)},${f1(yS + sp.torso * q)} Q${f1(-hip * 0.3)},${f1(yS + sp.torso * q + 10)} -4,${f1(yS + sp.torso * q)} M4,${f1(yS + sp.torso * q)} Q${f1(hip * 0.3)},${f1(yS + sp.torso * q + 10)} ${f1(hip * 0.62)},${f1(yS + sp.torso * q)}" stroke="${mc}" stroke-width="${f1(sw * 1.2)}" fill="none" opacity="0.6" stroke-linecap="round"/>`).join('') + `<path d="M0,${f1(yS + sp.torso * 0.4)} V${f1(yH - 6)}" stroke="${mc}" stroke-width="${f1(sw * 1.2)}" opacity="0.55"/>` + `<path d="M${f1(-shw * 0.6)},${f1(yS + 8)} Q${f1(-shw * 0.3)},${f1(yS + 26)} ${f1(-shw * 0.12)},${f1(yS + 6)} M${f1(shw * 0.6)},${f1(yS + 8)} Q${f1(shw * 0.3)},${f1(yS + 26)} ${f1(shw * 0.12)},${f1(yS + 6)}" stroke="#FFFFFF" stroke-width="${f1(sw * 2)}" fill="none" opacity="0.18" stroke-linecap="round"/>`;
    if (sp.dirty) g += `<ellipse cx="${f1(shw * 0.3)}" cy="${f1(yS + sp.torso * 0.6)}" rx="22" ry="12" fill="#6A5A4A" opacity="0.35"/><ellipse cx="${f1(-shw * 0.4)}" cy="${f1(yS + sp.torso * 0.3)}" rx="16" ry="9" fill="#6A5A4A" opacity="0.3"/>`; }
  if (sp.mil) g += `<path d="M${f1(-shw)},${f1(yS + 10)} Q${f1(-shw * 0.8)},${f1(yS - 8)} ${f1(-shw * 0.45)},${f1(yS + 2)} M${f1(shw)},${f1(yS + 10)} Q${f1(shw * 0.8)},${f1(yS - 8)} ${f1(shw * 0.45)},${f1(yS + 2)}" stroke="#2E3A24" stroke-width="${f1(sw * 4)}" fill="none"/>` + [0, 1, 2].map(i => `<rect x="${f1(-shw * 0.62 + i * 14)}" y="${f1(yS + 30)}" width="12" height="8" fill="${['#C8202F', '#2E62BE', '#F2C43A'][i]}" stroke="${OL}" stroke-width="${f1(sw * 0.5)}"/>`).join('') + `<path d="M0,${f1(yS + 4)} V${f1(yH)}" stroke="#2E3A24" stroke-width="${f1(sw)}"/>` + [0.3, 0.5, 0.7].map(q => `<circle cx="5" cy="${f1(yS + sp.torso * q)}" r="${f1(sw * 1.2)}" fill="#C8A84A"/>`).join('') + [-1, 1].map(sg => `<path d="M${f1(sg * shw * 0.75)},${f1(yS + 2)} l${f1(sg * 14)},-4" stroke="#F2C43A" stroke-width="5"/>`).join('');
  if (sp.vestS) g += `<path d="M${f1(-shw * 0.75)},${f1(yS + 6)} L${f1(shw * 0.75)},${f1(yS + 6)} L${f1(hip + 6)},${f1(yS + sp.torso * 0.8)} L${f1(-hip - 6)},${f1(yS + sp.torso * 0.8)}Z" fill="${sp.vestS}" stroke="${OL}" stroke-width="${sw}"/>` + [-0.4, 0, 0.4].map(k => `<rect x="${f1(shw * k - 10)}" y="${f1(yS + sp.torso * 0.5)}" width="20" height="26" rx="3" fill="#3A4428" stroke="${OL}" stroke-width="${f1(sw * 0.6)}"/>`).join('');
  if (sp.vestK) g += `<path d="M${f1(-shw * 0.8)},${f1(yS + 8)} L${f1(-shw * 0.2)},${f1(yS + sp.torso * 0.5)} L${f1(shw * 0.2)},${f1(yS + sp.torso * 0.5)} L${f1(shw * 0.8)},${f1(yS + 8)} L${f1(hip + 2)},${f1(yH + 4)} L${f1(-hip - 2)},${f1(yH + 4)}Z" fill="${sp.vestK}" stroke="${OL}" stroke-width="${sw}"/>`;
  if (sp.tarmor) { const G = '#E8B23A', D = '#9A6E1E';
    g += `<path d="M${f1(-shw * 0.78)},${f1(yS + 8)} L${f1(shw * 0.78)},${f1(yS + 8)} L${f1(shw * 0.55)},${f1(yS + sp.torso * 0.5)} L0,${f1(yS + sp.torso * 0.62)} L${f1(-shw * 0.55)},${f1(yS + sp.torso * 0.5)}Z" fill="${G}" stroke="${OL}" stroke-width="${sw}" stroke-linejoin="round"/>`;
    g += `<path d="M${f1(-shw * 0.5)},${f1(yS + 26)} L0,${f1(yS + sp.torso * 0.44)} L${f1(shw * 0.5)},${f1(yS + 26)} M0,${f1(yS + 14)} V${f1(yS + sp.torso * 0.56)}" stroke="${D}" stroke-width="${f1(sw * 1.6)}" fill="none"/>`;
    g += [0.66, 0.78].map(q => `<path d="M${f1(-hip * 0.8)},${f1(yS + sp.torso * q)} Q0,${f1(yS + sp.torso * q + 12)} ${f1(hip * 0.8)},${f1(yS + sp.torso * q)}" stroke="#22305E" stroke-width="${f1(sw * 1.4)}" fill="none" opacity="0.7"/>`).join('');
    g += `<path d="M${f1(-hip - 6)},${f1(yH - 18)} H${f1(hip + 6)} V${f1(yH + 6)} H${f1(-hip - 6)}Z" fill="${G}" stroke="${OL}" stroke-width="${sw}"/><rect x="-18" y="${f1(yH - 24)}" width="36" height="34" rx="6" fill="${D}" stroke="${OL}" stroke-width="${sw}"/>`; }
  if (sp.tunic) g += `<path d="M${f1(-hip - 4)},${f1(yH - 10)} H${f1(hip + 4)}" stroke="${sp.tunic}" stroke-width="12"/><path d="M${f1(-shw * 0.3)},${f1(yS)} L0,${f1(yS + 22)} L${f1(shw * 0.3)},${f1(yS)}" stroke="${sp.tunic}" stroke-width="${f1(sw * 2)}" fill="none"/>`;
  if (sp.arc) g += `<circle cx="0" cy="${f1(yS + sp.torso * 0.3)}" r="${f1(shw * 0.5)}" fill="#9AE8FF" opacity="0.3"/><circle cx="0" cy="${f1(yS + sp.torso * 0.3)}" r="${f1(shw * 0.18)}" fill="#E8FBFF" stroke="${OL}" stroke-width="${sw}"/><path d="M${f1(-shw * 0.7)},${f1(yS + sp.torso * 0.55)} L0,${f1(yS + sp.torso * 0.62)} L${f1(shw * 0.7)},${f1(yS + sp.torso * 0.55)}" stroke="#E8B83A" stroke-width="${f1(sw * 3)}" fill="none"/>`;
  if (sp.glad) g += `<path d="M${f1(-shw * 0.85)},${f1(yS + 4)} L${f1(shw * 0.5)},${f1(yH - 10)}" stroke="#5A3A1E" stroke-width="${f1(sw * 7)}"/><path d="M${f1(-shw * 0.85)},${f1(yS + 4)} L${f1(shw * 0.5)},${f1(yH - 10)}" stroke="#8A5A2E" stroke-width="${f1(sw * 4.5)}"/>` + `<path d="M${f1(-shw * 1.15)},${f1(yS + 40)} Q${f1(-shw * 1.2)},${f1(yS - 30)} ${f1(-shw * 0.45)},${f1(yS - 10)} L${f1(-shw * 0.5)},${f1(yS + 30)}Z" fill="${sp.pauldron}" stroke="${OL}" stroke-width="${sw}" stroke-linejoin="round"/><path d="M${f1(-shw * 1.0)},${f1(yS + 10)} Q${f1(-shw * 0.8)},${f1(yS - 10)} ${f1(-shw * 0.55)},${f1(yS + 2)}" stroke="#C8B88A" stroke-width="${f1(sw * 1.5)}" fill="none"/>` + `<path d="M${f1(-hip - 8)},${f1(yH - 14)} H${f1(hip + 8)}" stroke="#4A2E16" stroke-width="18"/>` + [-0.8, -0.4, 0, 0.4, 0.8].map(k => `<path d="M${f1(hip * k - 10)},${f1(yH - 4)} h20 l-2,${f1(sp.leg * 0.28)} h-16Z" fill="#7A5230" stroke="${OL}" stroke-width="${sw}"/>`).join('');
  if (sp.sweater) g += `<path d="M${f1(-shw * 0.3)},${f1(yS)} L0,${f1(yS + 26)} L${f1(shw * 0.3)},${f1(yS)}Z" fill="${sp.shirt}" stroke="${OL}" stroke-width="${sw}"/><path d="M${f1(-hip - 3)},${f1(yH - 2)} H${f1(hip + 3)}" stroke="#5A4E7A" stroke-width="12"/>`;
  if (sp.pack) g += `<path d="M${f1(-shw * 0.7)},${f1(yS + 4)} L${f1(-shw * 0.55)},${f1(yS + sp.torso * 0.7)} M${f1(shw * 0.7)},${f1(yS + 4)} L${f1(shw * 0.55)},${f1(yS + sp.torso * 0.7)}" stroke="#3A2A1A" stroke-width="${f1(sw * 3)}"/>`;
  if (sp.bareArms) g += `<path d="M${f1(-shw * 0.5)},${f1(yS + 40)} Q0,${f1(yS + 60)} ${f1(shw * 0.5)},${f1(yS + 40)}" stroke="#2A3426" stroke-width="${f1(sw * 1.5)}" fill="none"/>`;
  if (sp.shirt && !sp.sweater) { // рубашка + галстук (пиджак/фрак/смокинг)
    g += `<path d="M${f1(-shw * 0.34)},${f1(yS)} L0,${f1(yS + sp.torso * 0.55)} L${f1(shw * 0.34)},${f1(yS)}Z" fill="${sp.shirt}" stroke="${OL}" stroke-width="${sw}"/>`;
    if (sp.vest) g += `<path d="M${f1(-shw * 0.34)},${f1(yS + 8)} L0,${f1(yS + sp.torso * 0.55)} L${f1(shw * 0.34)},${f1(yS + 8)} L${f1(shw * 0.5)},${f1(yH)} L${f1(-shw * 0.5)},${f1(yH)}Z" fill="${sp.vest}" stroke="${OL}" stroke-width="${sw}"/><path d="M${f1(-shw * 0.2)},${f1(yS + 8)} L0,${f1(yS + sp.torso * 0.38)} L${f1(shw * 0.2)},${f1(yS + 8)}Z" fill="${sp.shirt}"/>`;
    if (sp.tie === 'bow') g += `<path d="M0,${f1(yS + 10)} l-14,-8 v16 Z M0,${f1(yS + 10)} l14,-8 v16Z" fill="${sp.tieCol}" stroke="${OL}" stroke-width="${f1(sw * 0.8)}" stroke-linejoin="round"/>`;
    else if (sp.tie) g += `<path d="M-6,${f1(yS + 6)} L6,${f1(yS + 6)} L9,${f1(yS + sp.torso * 0.42)} L0,${f1(yS + sp.torso * 0.5)} L-9,${f1(yS + sp.torso * 0.42)}Z" fill="${sp.tie}" stroke="${OL}" stroke-width="${f1(sw * 0.8)}"/>`;
    const lap = sp.coat === 'tux' ? '#26262E' : sp.split ? null : sp.top;
    if (sp.coat && sp.coat !== 'lab') g += `<path d="M${f1(-shw * 0.36)},${f1(yS)} L${f1(-shw * 0.06)},${f1(yS + sp.torso * 0.6)} L${f1(-shw * 0.52)},${f1(yS + sp.torso * 0.3)} L${f1(-shw * 0.55)},${f1(yS + 6)}Z" fill="${lap || sp.top}" stroke="${OL}" stroke-width="${sw}" stroke-linejoin="round"/><path d="M${f1(shw * 0.36)},${f1(yS)} L${f1(shw * 0.06)},${f1(yS + sp.torso * 0.6)} L${f1(shw * 0.52)},${f1(yS + sp.torso * 0.3)} L${f1(shw * 0.55)},${f1(yS + 6)}Z" fill="${sp.split || lap || sp.top}" stroke="${OL}" stroke-width="${sw}" stroke-linejoin="round"/>`;
    if (sp.coat === 'suit' || sp.coat === 'tux') g += `<circle cx="${f1(-shw * 0.06)}" cy="${f1(yS + sp.torso * 0.75)}" r="${f1(sw * 1.4)}" fill="${OL}"/>`;
  }
  if (sp.rip) { // рубашка распахнута: под ней — костюм с эмблемой
    g += `<path d="M${f1(-shw * 0.3)},${f1(yS + 2)} L${f1(-shw * 0.12)},${f1(yS + 30)} L${f1(-shw * 0.28)},${f1(yS + 56)} L${f1(-shw * 0.1)},${f1(yS + 84)} L${f1(-shw * 0.22)},${f1(yS + sp.torso * 0.72)} H${f1(shw * 0.24)} L${f1(shw * 0.1)},${f1(yS + 86)} L${f1(shw * 0.26)},${f1(yS + 58)} L${f1(shw * 0.12)},${f1(yS + 28)} L${f1(shw * 0.3)},${f1(yS + 2)}Z" fill="#2E62BE" stroke="${OL}" stroke-width="${sw}" stroke-linejoin="round"/>` + emblem(0, yS + sp.torso * 0.34, shw / 120, { sw: 7 });
    g += `<path d="M${f1(-shw * 0.42)},${f1(yS + 10)} L${f1(-shw * 0.55)},${f1(yS + 40)} M${f1(shw * 0.42)},${f1(yS + 10)} L${f1(shw * 0.55)},${f1(yS + 40)}" stroke="#F4F4F4" stroke-width="${f1(sw * 4)}"/><path d="M${f1(shw * 0.26)},${f1(yS + 4)} q20,30 6,70" stroke="${sp.tie}" stroke-width="12" fill="none"/>`;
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

    g += `<path d="M${f1(-hip - 4)},${f1(yH - 18)} H${f1(hip + 4)} V${f1(yH + 4)} H${f1(-hip - 4)}Z" fill="${sp.belt}" stroke="${OL}" stroke-width="${sw}"/>` + [-0.7, -0.35, 0.35, 0.7].map(k => `<rect x="${f1(hip * k - 7)}" y="${f1(yH - 16)}" width="14" height="22" rx="3" fill="#A87A22" stroke="${OL}" stroke-width="${f1(sw * 0.7)}"/>`).join('') + `<rect x="-11" y="${f1(yH - 18)}" width="22" height="22" rx="4" fill="#F0C85A" stroke="${OL}" stroke-width="${f1(sw * 0.7)}"/>`;
  }
  if (sp.robin) g += `<circle cx="${f1(-shw * 0.42)}" cy="${f1(yS + 30)}" r="15" fill="#F2D24A" stroke="${OL}" stroke-width="${sw}"/><path d="M${f1(-shw * 0.42 - 4)},${f1(yS + 40)} Q${f1(-shw * 0.42)},${f1(yS + 18)} ${f1(-shw * 0.42 + 6)},${f1(yS + 20)} Q${f1(-shw * 0.42 + 2)},${f1(yS + 30)} ${f1(-shw * 0.42 - 4)},${f1(yS + 40)}Z" fill="#1A1A20"/><path d="M${f1(-hip - 3)},${f1(yH - 10)} H${f1(hip + 3)}" stroke="${sp.belt}" stroke-width="12"/>`;
  if (sp.plaid) g += `<g stroke="${sp.plaid}" stroke-width="${f1(sw * 1.6)}" opacity="0.55">${[-0.6, -0.2, 0.2, 0.6].map(k => `<path d="M${f1(shw * k)},${f1(yS + 6)} V${f1(yH + 4)}"/>`).join('')}${[0.25, 0.55, 0.85].map(k => `<path d="M${f1(-shw + 6)},${f1(yS + sp.torso * k)} H${f1(shw - 6)}"/>`).join('')}</g>`;
  if (sp.flannel) { const pan = sg => `<path d="M${f1(sg * shw * 0.3)},${f1(yS)} L${f1(sg * shw * 0.2)},${f1(yH + 10)} L${f1(sg * (hip + 6))},${f1(yH + 10)} L${f1(sg * shw)},${f1(yS + 16)} Q${f1(sg * shw)},${f1(yS)} ${f1(sg * (shw - 10))},${f1(yS)}Z" fill="${sp.flannel}" stroke="${OL}" stroke-width="${sw}" stroke-linejoin="round"/><path d="M${f1(sg * shw * 0.62)},${f1(yS + 4)} V${f1(yH + 8)} M${f1(sg * shw * 0.3)},${f1(yS + sp.torso * 0.5)} H${f1(sg * shw * 0.95)}" stroke="#6A1A1E" stroke-width="${f1(sw * 1.4)}" opacity="0.5"/>`; g += pan(-1) + pan(1); }
  if (sp.jacket) { const pan = sg => `<path d="M${f1(sg * shw * 0.26)},${f1(yS)} L${f1(sg * shw * 0.3)},${f1(yH + 10)} L${f1(sg * (hip + 8))},${f1(yH + 10)} L${f1(sg * shw)},${f1(yS + 16)} Q${f1(sg * shw)},${f1(yS)} ${f1(sg * (shw - 10))},${f1(yS)}Z" fill="${sp.jacket}" stroke="${OL}" stroke-width="${sw}" stroke-linejoin="round"/><path d="M${f1(sg * shw * 0.26)},${f1(yS)} L${f1(sg * shw * 0.5)},${f1(yS + 50)} L${f1(sg * shw * 0.3)},${f1(yS + 70)}" stroke="#3A3A44" stroke-width="${f1(sw * 1.4)}" fill="none"/>`; g += pan(-1) + pan(1); }
  if (sp.armor) g += `<path d="M${f1(-shw)},${f1(yS + 14)} Q${f1(-shw * 0.9)},${f1(yS - 16)} ${f1(-shw * 0.45)},${f1(yS)} L${f1(-shw * 0.5)},${f1(yS + 36)}Z M${f1(shw)},${f1(yS + 14)} Q${f1(shw * 0.9)},${f1(yS - 16)} ${f1(shw * 0.45)},${f1(yS)} L${f1(shw * 0.5)},${f1(yS + 36)}Z" fill="#B8C0CC" stroke="${OL}" stroke-width="${sw}"/>${[0.55, 0.7, 0.85].map(k => `<path d="M${f1(-shw * 0.7)},${f1(yS + sp.torso * k)} H${f1(shw * 0.7)}" stroke="#6A727E" stroke-width="${f1(sw * 1.2)}"/>`).join('')}`;
  if (sp.overalls) g += `<path d="M${f1(-shw * 0.5)},${f1(yS + sp.torso * 0.38)} H${f1(shw * 0.5)} L${f1(hip + 3)},${f1(yH + 8)} H${f1(-hip - 3)}Z" fill="${sp.overalls}" stroke="${OL}" stroke-width="${sw}" stroke-linejoin="round"/><path d="M${f1(-shw * 0.42)},${f1(yS + sp.torso * 0.4)} L${f1(-shw * 0.6)},${f1(yS + 2)} M${f1(shw * 0.42)},${f1(yS + sp.torso * 0.4)} L${f1(shw * 0.6)},${f1(yS + 2)}" stroke="${sp.overalls}" stroke-width="${f1(sw * 4)}"/><rect x="${f1(-shw * 0.22)}" y="${f1(yS + sp.torso * 0.48)}" width="${f1(shw * 0.44)}" height="${f1(sp.torso * 0.2)}" fill="none" stroke="#2A4468" stroke-width="${f1(sw)}"/><circle cx="${f1(-shw * 0.42)}" cy="${f1(yS + sp.torso * 0.42)}" r="4" fill="#E0B640"/><circle cx="${f1(shw * 0.42)}" cy="${f1(yS + sp.torso * 0.42)}" r="4" fill="#E0B640"/>`;
  if (sp.apron) g += `<path d="M${f1(-shw * 0.42)},${f1(yS + sp.torso * 0.42)} H${f1(shw * 0.42)} L${f1(hip + 16)},${f1(yH + sp.leg * 0.55)} Q0,${f1(yH + sp.leg * 0.6)} ${f1(-hip - 16)},${f1(yH + sp.leg * 0.55)}Z" fill="${sp.apron}" stroke="${OL}" stroke-width="${sw}" stroke-linejoin="round"/><path d="M${f1(-hip - 4)},${f1(yH - 12)} H${f1(hip + 4)}" stroke="${sp.apron}" stroke-width="10"/><path d="M${f1(-shw * 0.3)},${f1(yH + 30)} h${f1(shw * 0.6)}" stroke="#D8CCB4" stroke-width="${f1(sw)}"/>`;
  if (sp.varsity) g += `<path d="M0,${f1(yS + 4)} V${f1(yH + 6)}" stroke="#F0EEE6" stroke-width="${f1(sw * 2)}"/><path d="M${f1(-hip - 3)},${f1(yH)} H${f1(hip + 3)}" stroke="#F0EEE6" stroke-width="10"/><path d="M${f1(-shw * 0.55)},${f1(yS + 30)} l6,14 h15 l-12,9 l5,15 l-14,-9 l-14,9 l5,-15 l-12,-9 h15Z" fill="#F2C43A" stroke="${OL}" stroke-width="${f1(sw * 0.6)}"/>`;
  if (sp.uniform) g += `<path d="M${f1(-shw + 6)},${f1(yS + 14)} L${f1(-shw * 0.25)},${f1(yS + sp.torso * 0.55)} M${f1(shw - 6)},${f1(yS + 14)} L${f1(shw * 0.25)},${f1(yS + sp.torso * 0.55)}" stroke="${sp.uniform}" stroke-width="${f1(sw * 2)}"/><path d="M${f1(-shw)},${f1(yS + 12)} Q${f1(-shw * 0.8)},${f1(yS - 8)} ${f1(-shw * 0.45)},${f1(yS + 2)} M${f1(shw)},${f1(yS + 12)} Q${f1(shw * 0.8)},${f1(yS - 8)} ${f1(shw * 0.45)},${f1(yS + 2)}" stroke="${sp.uniform}" stroke-width="${f1(sw * 3)}" fill="none"/>` + zodMark(0, yS + sp.torso * 0.32, shw / 140, sp.uniform);
  if (sp.robeK) { const by = -10;
    g += `<path d="M${f1(-shw)},${f1(yS + 16)} Q${f1(-shw)},${f1(yS)} ${f1(-shw + 10)},${f1(yS)} H${f1(shw - 10)} Q${f1(shw)},${f1(yS)} ${f1(shw)},${f1(yS + 16)} L${f1(hip + 30)},${f1(by)} Q0,${f1(by + 10)} ${f1(-hip - 30)},${f1(by)}Z" fill="${sp.robeK}" stroke="${OL}" stroke-width="${sw}" stroke-linejoin="round"/>`;
    g += `<path d="M0,${f1(yS + sp.torso * 0.55)} V${f1(by + 4)} M${f1(-hip - 26)},${f1(by - 12)} Q0,${f1(by - 2)} ${f1(hip + 26)},${f1(by - 12)}" stroke="${sp.trim}" stroke-width="${f1(sw * 2.4)}" fill="none"/><path d="M${f1(-shw * 0.55)},${f1(yS)} L${f1(-shw * 0.3)},${f1(yS - 18)} H${f1(shw * 0.3)} L${f1(shw * 0.55)},${f1(yS)}" fill="${sp.robeK}" stroke="${OL}" stroke-width="${sw}"/><path d="M${f1(-hip - 3)},${f1(yH - 8)} H${f1(hip + 3)}" stroke="${sp.trim}" stroke-width="10"/>`;
    if (sp.kemb) g += emblem(0, yS + sp.torso * 0.3, shw / 150, { fill: '#E8ECF2', ink: sp.trim, sw: 7 });
  }
  if (sp.spikes) { g += `<path d="M${f1(-shw * 0.6)},${f1(yS + 30)} Q0,${f1(yS + 60)} ${f1(shw * 0.6)},${f1(yS + 30)} M${f1(-shw * 0.4)},${f1(yS + 90)} Q0,${f1(yS + 110)} ${f1(shw * 0.4)},${f1(yS + 90)} M0,${f1(yS + 50)} V${f1(yH - 10)}" stroke="#6A6C72" stroke-width="${f1(sw * 2)}" fill="none"/>`;
    for (const sg of [-1, 1]) g += [0, 1, 2].map(i => `<path d="M${f1(sg * (shw - 30 + i * 18))},${f1(yS + 4 + i * 4)} L${f1(sg * (shw - 20 + i * 26))},${f1(yS - 60 + i * 18)} L${f1(sg * (shw - 14 + i * 18))},${f1(yS + 10 + i * 4)}Z" fill="#E8E2D4" stroke="${OL}" stroke-width="${sw}" stroke-linejoin="round"/>`).join('');
    g += `<path d="M${f1(-hip - 6)},${f1(yH - 4)} L${f1(-hip - 4)},${f1(yH + 70)} L${f1(-hip * 0.3)},${f1(yH + 50)} L0,${f1(yH + 80)} L${f1(hip * 0.4)},${f1(yH + 46)} L${f1(hip + 4)},${f1(yH + 72)} L${f1(hip + 6)},${f1(yH - 4)}Z" fill="${sp.pants}" stroke="${OL}" stroke-width="${sw}" stroke-linejoin="round"/>`; }
  if (sp.sup) { // костюм: тень на груди, эмблема рода, тонкий пояс
    g += `<path d="M${f1(-shw + 8)},${f1(yS + 22)} Q0,${f1(yS + 46)} ${f1(shw - 8)},${f1(yS + 22)}" stroke="#1E4890" stroke-width="${f1(sw * 1.3)}" fill="none" opacity="0.7"/><path d="M${f1(-hip * 0.5)},${f1(yH - 60)} Q0,${f1(yH - 50)} ${f1(hip * 0.5)},${f1(yH - 60)}" stroke="#1E4890" stroke-width="${f1(sw)}" fill="none" opacity="0.6"/>`;
    g += emblem(0, yS + sp.torso * 0.32, shw / 78, { fill: sp.embFill || '#FFD23C', ink: sp.embInk || '#C8202F', sw: 6 });
    g += `<path d="M${f1(-hip - 4)},${f1(yH - 2)} H${f1(hip + 4)}" stroke="${OL}" stroke-width="13"/><path d="M${f1(-hip - 3)},${f1(yH - 2)} H${f1(hip + 3)}" stroke="${sp.belt}" stroke-width="8"/><rect x="-9" y="${f1(yH - 9)}" width="18" height="14" rx="3" fill="${sp.belt}" stroke="${OL}" stroke-width="${f1(sw * 0.7)}"/>`;
    if (sp.torn) g += `<g stroke="${OL}" stroke-width="${f1(sw * 0.8)}" stroke-linejoin="round"><path d="M${f1(shw * 0.3)},${f1(yS + 70)} l18,-6 l6,16 l-10,14 l-16,-8Z" fill="#E6BFA0"/><path d="M${f1(-shw * 0.62)},${f1(yS + 110)} l20,4 l-4,18 l-18,-2Z" fill="#E6BFA0"/></g><path d="M${f1(-shw * 0.4)},${f1(yS + 40)} l26,30 M${f1(shw * 0.1)},${f1(yH - 40)} l20,-18" stroke="#8A2A2A" stroke-width="4" opacity="0.7"/><ellipse cx="${f1(shw * 0.2)}" cy="${f1(yS + 140)}" rx="26" ry="14" fill="#3A3A44" opacity="0.35"/>`;
  }
  if (sp.belt && !sp.bat && !sp.robin && !sp.sup && !sp.robeK) g += `<path d="M${f1(-hip - 3)},${f1(yH - 8)} H${f1(hip + 3)}" stroke="${sp.belt}" stroke-width="14"/><rect x="-12" y="${f1(yH - 16)}" width="24" height="18" fill="#8A8A94" stroke="${OL}" stroke-width="${f1(sw * 0.7)}"/>`;
  // длинные пальто/халаты (поверх ног)
  const coatLong = { parka: [sp.parka, 0.6], trench: [sp.top, 0.62], lab: ['#F4F6F8', 0.55], tail: [sp.top, 0.5], chapan: [sp.top, 0.82], robe: [sp.robe, 0.8] }[sp.coat || (sp.robe ? 'robe' : '')];
  if (coatLong) {
    const [cc, kk] = coatLong, by = yH + sp.leg * kk;
    if (sp.coat === 'tail') g = `<path d="M${f1(-hip - 4)},${f1(yH - 10)} L${f1(-hip - 18)},${f1(by)} L${f1(-hip * 0.3)},${f1(by - 20)} L0,${f1(yH + 8)} L${f1(hip * 0.3)},${f1(by - 20)} L${f1(hip + 18)},${f1(by)} L${f1(hip + 4)},${f1(yH - 10)}Z" fill="${cc}" stroke="${OL}" stroke-width="${sw}" stroke-linejoin="round"/>` + g;
    else g += `<path d="M${f1(-shw)},${f1(yS + 16)} L${f1(-hip - 22)},${f1(by)} L${f1(-6)},${f1(by + 4)} L${f1(-shw * 0.06)},${f1(yS + sp.torso * 0.6)} L${f1(-shw * 0.4)},${f1(yS)} Q${f1(-shw)},${f1(yS)} ${f1(-shw)},${f1(yS + 16)}Z M${f1(shw)},${f1(yS + 16)} L${f1(hip + 22)},${f1(by)} L6,${f1(by + 4)} L${f1(shw * 0.06)},${f1(yS + sp.torso * 0.6)} L${f1(shw * 0.4)},${f1(yS)} Q${f1(shw)},${f1(yS)} ${f1(shw)},${f1(yS + 16)}Z" fill="${cc}" stroke="${OL}" stroke-width="${sw}" stroke-linejoin="round"/>`;
    if (sp.coat === 'parka') g += `<path d="M${f1(-shw * 0.62)},${f1(yS + 4)} Q0,${f1(yS + 40)} ${f1(shw * 0.62)},${f1(yS + 4)} Q${f1(shw * 0.5)},${f1(yS - 22)} 0,${f1(yS - 14)} Q${f1(-shw * 0.5)},${f1(yS - 22)} ${f1(-shw * 0.62)},${f1(yS + 4)}Z" fill="#EDE6D8" stroke="${OL}" stroke-width="${sw}"/><path d="M0,${f1(yS + 30)} V${f1(by)}" stroke="#4A3A24" stroke-width="${f1(sw * 1.5)}"/>`;
    if (sp.coat === 'trench') g += `<path d="M${f1(-hip - 6)},${f1(yH - 6)} H${f1(hip + 6)}" stroke="#8A7048" stroke-width="10"/><path d="M${f1(-shw * 0.4)},${f1(yS)} L${f1(-shw * 0.2)},${f1(yS + 40)} L${f1(-shw * 0.55)},${f1(yS + 30)}Z M${f1(shw * 0.4)},${f1(yS)} L${f1(shw * 0.2)},${f1(yS + 40)} L${f1(shw * 0.55)},${f1(yS + 30)}Z" fill="#9A7E52" stroke="${OL}" stroke-width="${f1(sw * 0.8)}"/>`;
    if (sp.coat === 'chapan' || sp.robe) g += `<path d="M${f1(-shw * 0.06)},${f1(yS + sp.torso * 0.6)} L-6,${f1(by + 4)} M${f1(shw * 0.06)},${f1(yS + sp.torso * 0.6)} L6,${f1(by + 4)}" stroke="${sp.trim || '#3A3E4C'}" stroke-width="${f1(sw * 3)}"/><path d="M${f1(-hip - 22)},${f1(by - 6)} L-6,${f1(by - 2)} M${f1(hip + 22)},${f1(by - 6)} L6,${f1(by - 2)}" stroke="${sp.trim || '#3A3E4C'}" stroke-width="${f1(sw * 3)}"/>` + (sp.trim ? `<path d="M${f1(-hip)},${f1(by - 40)} q10,-14 20,0 q10,14 20,0 M${f1(hip - 40)},${f1(by - 40)} q10,-14 20,0 q10,14 20,0" stroke="${sp.trim}" stroke-width="${f1(sw * 1.4)}" fill="none"/>` : '') + (sp.robe ? `<path d="M${f1(-hip - 3)},${f1(yH - 6)} H${f1(hip + 3)}" stroke="#2E303A" stroke-width="14"/>` : '');
    if (sp.coat === 'lab') g += `<rect x="${f1(shw * 0.15)}" y="${f1(yS + 34)}" width="20" height="24" fill="none" stroke="#B8C0CC" stroke-width="${f1(sw)}"/><path d="M${f1(-shw * 0.2)},${f1(yS + 40)} c-10,20 10,30 0,46" stroke="#5A6A7A" stroke-width="${f1(sw * 1.2)}" fill="none"/>`;
  }
  // шея + голова
  const neckCol = sp.cowl ? sp.cowl : sp.hood ? sp.top : sp.skin;
  g += `<path d="M${f1(-sp.rx * 0.38)},${f1(neckTop - 6)} L${f1(-sp.rx * 0.42)},${f1(yS + 6)} Q0,${f1(yS + 14)} ${f1(sp.rx * 0.42)},${f1(yS + 6)} L${f1(sp.rx * 0.38)},${f1(neckTop - 6)}Z" fill="${neckCol}" stroke="${OL}" stroke-width="${sw}"/>`;
  if (sp.hood) g += `<path d="M${f1(-sp.rx - 10)},${f1(hc + sp.ry * 0.7)} C${f1(-sp.rx - 16)},${f1(hc - sp.ry * 1.25)} ${f1(sp.rx + 16)},${f1(hc - sp.ry * 1.25)} ${f1(sp.rx + 10)},${f1(hc + sp.ry * 0.7)} L${f1(sp.rx * 0.6)},${f1(yS + 8)} L${f1(-sp.rx * 0.6)},${f1(yS + 8)}Z" fill="#18181E" stroke="${OL}" stroke-width="${sw}"/>`;
  if (sp.veil) g += `<path d="M${f1(-sp.rx * 0.9)},${f1(hc - sp.ry * 0.7)} C${f1(-sp.rx * 2.2)},${f1(hc + sp.ry)} ${f1(-shw * 1.4)},${f1(yS + 120)} ${f1(-shw * 1.2)},${f1(yS + 200)} L${f1(shw * 1.2)},${f1(yS + 200)} C${f1(shw * 1.4)},${f1(yS + 120)} ${f1(sp.rx * 2.2)},${f1(hc + sp.ry)} ${f1(sp.rx * 0.9)},${f1(hc - sp.ry * 0.7)}Z" fill="#FFFFFF" opacity="0.55" stroke="#D8DCE4" stroke-width="${sw}"/>`;
  const tilt = pose === 'fly' || pose === 'fly2' ? -62 : expr === 'sad' || expr === 'cry' ? 4 : expr === 'think' ? -6 : expr === 'laugh' ? Math.sin(t * 9) * 4 : Math.sin(t * 0.9 + seed) * 1.2;
  g += `<g transform="translate(${f1(jit)},${f1(hc)}) rotate(${f1(tilt)})">${head(sp, expr, t, so)}</g>`;
  if (sp.hood) g += `<path d="M${f1(-sp.rx - 10)},${f1(hc + sp.ry * 0.7)} C${f1(-sp.rx - 16)},${f1(hc - sp.ry * 1.25)} ${f1(sp.rx + 16)},${f1(hc - sp.ry * 1.25)} ${f1(sp.rx + 10)},${f1(hc + sp.ry * 0.7)} L${f1(sp.rx + 2)},${f1(hc + sp.ry * 0.6)} C${f1(sp.rx + 4)},${f1(hc - sp.ry * 1.0)} ${f1(-sp.rx - 4)},${f1(hc - sp.ry * 1.0)} ${f1(-sp.rx - 2)},${f1(hc + sp.ry * 0.6)}Z" fill="#202028" stroke="${OL}" stroke-width="${sw}"/>`;
  // руки
  const sleeve = sp.bareArms ? sp.skin : sp.sleeve || (sp.coat === 'lab' ? '#F4F6F8' : sp.split ? null : sp.top), hand = sp.gloves || sp.skin;
  const AR = sg => {
    const a = armPose(sp, pose, sg, t, seed, dir, yS, hc);
    const col = sleeve || (sg > 0 ? sp.split : sp.top);
    let r = seg([a.S, a.E, a.Hd], sp.aw, col, sw);
    if (sp.bat) r += seg([[lerp(a.E[0], a.Hd[0], 0.35), lerp(a.E[1], a.Hd[1], 0.35)], a.Hd], sp.aw * 1.08, sp.gloves, sw * 0.4, 'butt') + `<path d="M${f1(lerp(a.E[0], a.Hd[0], 0.45))},${f1(lerp(a.E[1], a.Hd[1], 0.45))} l${f1(sg * 14)},-4 l${f1(-sg * 4)},12Z" fill="${sp.gloves}" stroke="${OL}" stroke-width="${f1(sw * 0.6)}"/>`;
    if (sp.metalArm && sg > 0) r += seg([a.S, a.E, a.Hd], sp.aw * 0.98, '#9AA2AE', sw) + `<circle cx="${f1(a.E[0])}" cy="${f1(a.E[1])}" r="${f1(sp.aw * 0.45)}" fill="#6A727E" stroke="${OL}" stroke-width="${sw}"/>`;
    if (sp.rolled) r += seg([[lerp(a.E[0], a.Hd[0], 0.3), lerp(a.E[1], a.Hd[1], 0.3)], a.Hd], sp.aw * 0.86, sp.skin, sw, 'butt');
    if (sp.muscle) r += `<path d="M${f1(lerp(a.S[0], a.E[0], 0.25) + sg * sp.aw * 0.1)},${f1(lerp(a.S[1], a.E[1], 0.25))} Q${f1(lerp(a.S[0], a.E[0], 0.55) + sg * sp.aw * 0.45)},${f1(lerp(a.S[1], a.E[1], 0.55))} ${f1(lerp(a.S[0], a.E[0], 0.9))},${f1(lerp(a.S[1], a.E[1], 0.9))}" stroke="${sp.noseCol}" stroke-width="${f1(sw * 1.3)}" fill="none" opacity="0.6"/>` + (sp.glad ? seg([[lerp(a.E[0], a.Hd[0], 0.62), lerp(a.E[1], a.Hd[1], 0.62)], [lerp(a.E[0], a.Hd[0], 0.85), lerp(a.E[1], a.Hd[1], 0.85)]], sp.aw * 1.1, '#7A5230', sw, 'butt') : '');
    if (sp.rifle && sg === dir && (pose === 'point' || pose === '')) { const ang = pose === 'point' ? -0.12 : 0.9; r += `<g transform="translate(${f1(a.Hd[0])},${f1(a.Hd[1])}) rotate(${f1((dir > 0 ? 0 : 180) + (dir > 0 ? 1 : -1) * ang * 57)})"><path d="M-40,-8 H110 V4 H-10 L-30,26 H-46 L-36,2 H-40Z" fill="#2A2A2E" stroke="${OL}" stroke-width="${sw}"/><rect x="10" y="4" width="14" height="22" fill="#2A2A2E" stroke="${OL}" stroke-width="${f1(sw * 0.7)}"/></g>`; }
    if (sp.spikes) r += `<path d="M${f1(lerp(a.E[0], a.Hd[0], 0.3))},${f1(lerp(a.E[1], a.Hd[1], 0.3))} l${f1(sg * 34)},-14 l${f1(-sg * 18)},22Z M${f1(lerp(a.E[0], a.Hd[0], 0.6))},${f1(lerp(a.E[1], a.Hd[1], 0.6))} l${f1(sg * 30)},-10 l${f1(-sg * 16)},20Z" fill="#E8E2D4" stroke="${OL}" stroke-width="${sw}" stroke-linejoin="round"/>`;
    if (sp.trim) r += `<path d="M${f1(lerp(a.E[0], a.Hd[0], 0.82))},${f1(lerp(a.E[1], a.Hd[1], 0.82) - 2)} l0,4" stroke="${sp.trim}" stroke-width="${f1(sp.aw * 1.1)}"/>`;
    if (sp.gauntlet && sg === -1) r += glove(a, sp, sw, t); else r += `<circle cx="${f1(a.Hd[0])}" cy="${f1(a.Hd[1])}" r="${f1(sp.hr)}" fill="${hand}" stroke="${OL}" stroke-width="${sw}"/>`;
    if (pose === 'point' && sg === dir) r += `<path d="M${f1(a.Hd[0])},${f1(a.Hd[1])} l${f1(sg * sp.hr * 1.9)},${f1(-sp.hr * 0.7)}" stroke="${OL}" stroke-width="${f1(sp.hr * 0.75 + sw * 2)}" stroke-linecap="round"/><path d="M${f1(a.Hd[0])},${f1(a.Hd[1])} l${f1(sg * sp.hr * 1.9)},${f1(-sp.hr * 0.7)}" stroke="${hand}" stroke-width="${f1(sp.hr * 0.75)}" stroke-linecap="round"/>`;
    if (pose === 'tray' && sg === dir) r += tray(a.Hd[0] + sg * 6, a.Hd[1] - 6, sw);
    if (pose === 'grapple' && sg === dir) r += `<path d="M${f1(a.Hd[0])},${f1(a.Hd[1] - 10)} L${f1(a.Hd[0] + sg * 40)},-3000" stroke="#C8CCD8" stroke-width="${f1(sw * 1.1)}"/><rect x="${f1(a.Hd[0] - 9)}" y="${f1(a.Hd[1] - 30)}" width="18" height="30" rx="4" fill="#4A4E5A" stroke="${OL}" stroke-width="${sw}"/>`;
    if (sp.eagle && sg === -dir) r += eagle(a.Hd[0], a.Hd[1] - 4, 0.9, t, pose === 'up');
    return r;
  };
  let arms = AR(-1) + AR(1);
  if (pose === 'book') arms += code === 'm' ? `<g transform="translate(0,${f1(yS + sp.torso * 0.4)})"><path d="M-70,-10 Q-20,-30 30,-12 Q70,0 64,40 Q10,60 -60,44 Q-80,20 -70,-10Z" fill="#C8202F" stroke="${OL}" stroke-width="${sw}"/><path d="M-40,0 Q0,-10 40,4" stroke="#94141F" stroke-width="4" fill="none"/><path d="M50,10 l26,-30" stroke="#C8CCD8" stroke-width="3"/></g>` : book(0, yS + sp.torso * 0.62 * 0.62, sw);
  if (pose === 'cradle') arms += baby(0, yS + sp.torso * 0.62, sw, t);
  if (pose === 'cross') arms = AR(1) + AR(-1);
  return s + g + arms + (sp.tarmor ? pauld(sp, yS, sw) : '');
}
const STC = ['#A24AF0', '#3A9AFF', '#F0303A', '#FF9A2A', '#3AD86A', '#FFD83A'];
function glove(a, sp, sw, t) {
  const n = window.TN_ST == null ? 6 : window.TN_ST, burnt = window.TN_BURNT, R = sp.hr * 1.35, [x, y] = a.Hd;
  let s = seg([[lerp(a.E[0], x, 0.45), lerp(a.E[1], y, 0.45)], [x, y]], sp.aw * 1.12, burnt ? '#5A4A3A' : '#E0A830', sw, 'butt');
  s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(R)}" fill="${burnt ? '#6A5848' : '#F0BE3A'}" stroke="${OL}" stroke-width="${sw}"/><path d="M${f1(x - R * 0.7)},${f1(y - R * 0.5)} Q${f1(x)},${f1(y - R * 1.0)} ${f1(x + R * 0.7)},${f1(y - R * 0.5)}" stroke="#FFE28A" stroke-width="${f1(sw * 1.4)}" fill="none" opacity="0.8"/>`;
  const P = [[-0.55, -0.55], [-0.18, -0.72], [0.2, -0.72], [0.56, -0.52], [0.62, 0.2], [0, 0.05]];
  for (let i = 0; i < 6; i++) { const px = x + P[i][0] * R, py = y + P[i][1] * R, on = i < n && !burnt, r = R * (i === 5 ? 0.3 : 0.17);
    if (on) s += `<circle cx="${f1(px)}" cy="${f1(py)}" r="${f1(r * 2.6)}" fill="${STC[i]}" opacity="${f1(0.28 + 0.1 * Math.sin(t * 5 + i))}"/>`;
    s += `<circle cx="${f1(px)}" cy="${f1(py)}" r="${f1(r)}" fill="${on ? STC[i] : burnt ? '#2A2220' : '#8A6A2A'}" stroke="${OL}" stroke-width="${f1(sw * 0.7)}"/>`;
    if (on) s += `<circle cx="${f1(px - r * 0.35)}" cy="${f1(py - r * 0.35)}" r="${f1(r * 0.3)}" fill="#fff" opacity="0.8"/>`; }
  return s;
}
function pauld(sp, yS, sw) {
  const { shw } = sp, G = '#E8B23A', D = '#B8862A';
  return [-1, 1].map(g => `<path d="M${f1(g * (shw + 22))},${f1(yS + 52)} Q${f1(g * (shw + 30))},${f1(yS - 26)} ${f1(g * shw * 0.42)},${f1(yS - 8)} L${f1(g * shw * 0.55)},${f1(yS + 26)} Q${f1(g * shw * 0.9)},${f1(yS + 10)} ${f1(g * (shw + 22))},${f1(yS + 52)}Z" fill="${G}" stroke="${OL}" stroke-width="${sw}" stroke-linejoin="round"/><path d="M${f1(g * (shw + 8))},${f1(yS + 20)} Q${f1(g * shw * 0.85)},${f1(yS - 8)} ${f1(g * shw * 0.5)},${f1(yS + 4)}" stroke="${D}" stroke-width="${f1(sw * 1.6)}" fill="none"/>`).join('');
}
function baby(x, y, sw, t) {
  const b = Math.sin(t * 3) * 2;
  return `<g transform="translate(${f1(x)},${f1(y + b)})"><path d="M-62,-6 Q-60,-40 -20,-44 Q40,-48 66,-14 Q70,24 30,30 Q-40,34 -62,-6Z" fill="#DCE8F4" stroke="${OL}" stroke-width="${sw}"/><path d="M-30,-30 Q0,-20 50,-30" stroke="#B8C8DC" stroke-width="4" fill="none"/>
    <circle cx="-34" cy="-30" r="22" fill="${SKIN}" stroke="${OL}" stroke-width="${sw}"/><path d="M-42,-32 q3,-3 6,0 M-30,-32 q3,-3 6,0" stroke="${OL}" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M-39,-22 q5,4 10,0" stroke="${OL}" stroke-width="2.4" fill="none" stroke-linecap="round"/><ellipse cx="-46" cy="-24" rx="5" ry="3" fill="#E88A80" opacity="0.5"/><path d="M-50,-46 q10,-8 20,0" stroke="#3A2A20" stroke-width="5" fill="none"/></g>`;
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

  r += seg([[w * 0.5, yS + 50], [w * 0.7, -60], [w * 0.62, -8]], sp.aw, sp.gloves || sp.top, sw) + `<circle cx="${f1(w * 0.62)}" cy="-8" r="${sp.hr}" fill="${sp.gloves || sp.skin}" stroke="${OL}" stroke-width="${sw}"/>`;
  r += `<path d="M${f1(-sp.rx * 0.4)},${f1(hc + sp.ry * 0.6)} L${f1(-sp.rx * 0.42)},${f1(yS + 8)} L${f1(sp.rx * 0.42)},${f1(yS + 8)} L${f1(sp.rx * 0.4)},${f1(hc + sp.ry * 0.6)}Z" fill="${sp.cowl || sp.skin}" stroke="${OL}" stroke-width="${sw}"/>`;
  r += `<g transform="translate(0,${hc}) rotate(${f1(Math.sin(t * 0.7) * 2)})">${head(sp, expr, t, so)}</g>`;
  return r;
}
window.SM = { W, H, OL, f1, esc, rnd, wrap, T, lines, seg, clamp, lerp, ease, fr, emblem, zodMark, person, castSpec, BUILD, baby, book, SKIN, helmet, STC, glove };
})();
