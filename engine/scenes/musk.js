// Расширение эпизода «Егер сен Илон Маск болсаң ше?»: ракеты, космос, Марс, новые локации и UI.
// Грузится после episode.js: node render.js scenes/episode.js,scenes/musk.js out.mp4
(function () {
const E = window.EP;
const { W, H, C, O, SW, T, lines, wrap, rnd, box, cloud, windowBox, BG, FG, UI, LAYOUT, NIGHT_GLOW, FOCUS, HOOK, spec, person, personSpec,
  adultCrowd, adultSpec, navyPanel, numCount, clamp, lerp, ease, fr, rays, stars, popText, speedLines } = E;
const f1 = v => v.toFixed(1);
const dur = sh => sh.t1 - sh.t0;

// ================= ОБЩИЕ ПРИМИТИВЫ =================
// облако из кругов с единым контуром (мультяшный дым/облака)
function blob(cs, fill = '#EEF1F6', hl = 0.35, op = 1) {
  let o = '', f = '', h = '';
  for (const [x, y, r] of cs) {
    if (r <= 0) continue;
    o += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r + 5)}" fill="${O}"/>`;
    f += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${fill}"/>`;
    if (hl) h += `<circle cx="${f1(x - r * 0.22)}" cy="${f1(y - r * 0.28)}" r="${f1(r * 0.5)}" fill="#fff" opacity="${hl}"/>`;
  }
  return `<g opacity="${op.toFixed(2)}">${o}${f}${h}</g>`;
}
function flame(L, w, t, blue) {
  const k = 1 + 0.12 * Math.sin(t * 41) + 0.07 * Math.sin(t * 77);
  L *= k;
  if (blue) return `<path d="M${-w},4 Q${-w * 1.1},${L * 0.5} 0,${L} Q${w * 1.1},${L * 0.5} ${w},4Z" fill="#8FD3FF" opacity="0.75"/><path d="M${-w * 0.45},4 Q${-w * 0.5},${L * 0.3} 0,${L * 0.55} Q${w * 0.5},${L * 0.3} ${w * 0.45},4Z" fill="#fff" opacity="0.85"/>`;
  return `<ellipse cx="0" cy="${f1(L * 0.35)}" rx="${f1(w * 2.6)}" ry="${f1(L * 0.75)}" fill="url(#glowO)"/>` +
    `<path d="M${-w},4 Q${f1(-w * 1.35)},${f1(L * 0.45)} 0,${f1(L)} Q${f1(w * 1.35)},${f1(L * 0.45)} ${w},4Z" fill="url(#flameG)" stroke="#E8453C" stroke-width="3" stroke-opacity="0.5"/>` +
    `<path d="M${f1(-w * 0.5)},4 Q${f1(-w * 0.6)},${f1(L * 0.3)} 0,${f1(L * 0.55)} Q${f1(w * 0.6)},${f1(L * 0.3)} ${f1(w * 0.5)},4Z" fill="#FFFBE6" opacity="0.95"/>`;
}
// ракета: начало координат — срез сопла. kind: full | booster | upper | steel
function rocket(o) {
  const t = o.t || 0, k = o.kind || 'full', legs = o.legs || 0, fins = o.fins || 0;
  let s = '';
  if (k === 'steel') {
    const bw = 75, hgt = 760;
    if (o.flame > 0) for (const x of [-48, -16, 16, 48]) s += `<g transform="translate(${x},0)">${flame(150 * o.flame, 20, t + x)}</g>`;
    for (const x of [-48, -16, 16, 48]) s += `<path d="M${x - 12},-24 L${x + 12},-24 L${x + 16},4 L${x - 16},4Z" fill="#3A3A44" stroke="${O}" stroke-width="3.5"/>`;
    s += `<path d="M${-bw},-20 L${-bw},${-hgt + 40} Q${-bw},${-hgt} ${-bw + 30},${-hgt} L${bw - 30},${-hgt} Q${bw},${-hgt} ${bw},${-hgt + 40} L${bw},-20 Q0,-6 ${-bw},-20Z" fill="url(#steelG)" stroke="${O}" stroke-width="${SW}"/>`;
    for (let y = -120; y > -hgt + 40; y -= 110) s += `<path d="M${-bw},${y} H${bw}" stroke="#8A929E" stroke-width="3" opacity="0.7"/>`;
    s += `<path d="M${-bw + 10},-40 Q${-bw + 4},${-hgt / 2} ${-bw + 12},${-hgt + 60}" stroke="#fff" stroke-width="8" opacity="0.5" fill="none"/>`;
    s += `<rect x="${-bw}" y="${-hgt + 60}" width="${bw * 2}" height="34" fill="#5A606C" stroke="${O}" stroke-width="4"/>`;
    for (const sg of [-1, 1]) s += `<g transform="translate(${sg * bw},${-hgt + 110})"><rect x="${sg > 0 ? 0 : -46}" y="-30" width="46" height="60" fill="#3A3E48" stroke="${O}" stroke-width="4"/><path d="M${sg > 0 ? 8 : -38},-20 v40 M${sg > 0 ? 22 : -24},-20 v40 M${sg > 0 ? 36 : -10},-20 v40 M${sg > 0 ? 0 : -46},0 h46" stroke="#8A929E" stroke-width="3"/></g>`;
    return `<g transform="translate(${f1(o.x || 0)},${f1(o.y || 0)}) rotate(${o.rot || 0}) scale(${o.s || 1})">${s}</g>`;
  }
  if (o.flame > 0) s += flame(170 * o.flame, k === 'upper' ? 16 : 26, t, o.blue);
  // ноги (2 видимые)
  if (k !== 'upper') for (const sg of [-1, 1]) {
    const a = (40 * legs) * Math.PI / 180, px = sg * 26, py = -150, L = 200;
    const fx = px + sg * Math.sin(a) * L, fy = py + Math.cos(a) * L;
    s += `<path d="M${px},${py} L${f1(fx)},${f1(fy)}" stroke="${O}" stroke-width="20" stroke-linecap="round"/><path d="M${px},${py} L${f1(fx)},${f1(fy)}" stroke="#2F3038" stroke-width="12" stroke-linecap="round"/>`;
    if (legs > 0.3) s += `<ellipse cx="${f1(fx)}" cy="${f1(fy + 2)}" rx="16" ry="7" fill="#2F3038" stroke="${O}" stroke-width="3"/>`;
  }
  s += `<path d="M-18,-34 L18,-34 L27,4 L-27,4Z" fill="#3A3A44" stroke="${O}" stroke-width="4"/>`;
  if (k === 'upper') {
    s += `<rect x="-30" y="-180" width="60" height="148" rx="4" fill="url(#rocketG)" stroke="${O}" stroke-width="${SW}"/><rect x="-30" y="-120" width="60" height="12" fill="#2E9E8F"/>`;
    if (o.fairing !== false) s += `<path d="M-30,-180 L-30,-220 Q-30,-290 0,-320 Q30,-290 30,-220 L30,-180Z" fill="url(#rocketG)" stroke="${O}" stroke-width="${SW}"/>`;
    return `<g transform="translate(${f1(o.x || 0)},${f1(o.y || 0)}) rotate(${o.rot || 0}) scale(${o.s || 1})">${s}</g>`;
  }
  const top1 = -380;
  s += `<rect x="-30" y="${top1}" width="60" height="${-top1 - 32}" rx="3" fill="url(#rocketG)" stroke="${O}" stroke-width="${SW}"/>`;
  if (o.soot) s += `<rect x="-30" y="-200" width="60" height="168" fill="#3A3436" opacity="0.35"/><rect x="-30" y="${top1}" width="60" height="120" fill="#3A3436" opacity="0.18"/>`;
  s += `<rect x="-30" y="-260" width="60" height="14" fill="#2E9E8F"/><path d="M-30,-120 H30 M-30,-320 H30" stroke="#B9C0CA" stroke-width="3"/>`;
  s += `<rect x="-31" y="${top1 - 40}" width="62" height="40" fill="#2B2B33" stroke="${O}" stroke-width="4"/>`;
  if (fins) for (const sg of [-1, 1]) s += `<g transform="translate(${sg * 31},${top1 - 30})"><rect x="${sg > 0 ? 0 : -30 * fins}" y="-14" width="${30 * fins}" height="28" fill="#4A4E58" stroke="${O}" stroke-width="3"/></g>`;
  if (k === 'booster') return `<g transform="translate(${f1(o.x || 0)},${f1(o.y || 0)}) rotate(${o.rot || 0}) scale(${o.s || 1})">${s}</g>`;
  s += `<rect x="-30" y="-560" width="60" height="140" fill="url(#rocketG)" stroke="${O}" stroke-width="${SW}"/>`;
  s += `<path d="M-32,-560 L-32,-600 Q-32,-680 0,-712 Q32,-680 32,-600 L32,-560Z" fill="url(#rocketG)" stroke="${O}" stroke-width="${SW}"/><path d="M-20,-640 Q-6,-690 6,-700" stroke="#fff" stroke-width="6" fill="none" opacity="0.8"/>`;
  return `<g transform="translate(${f1(o.x || 0)},${f1(o.y || 0)}) rotate(${o.rot || 0}) scale(${o.s || 1})">${s}</g>`;
}
function tower(x, yG, yT, w = 120) {
  let s = `<g stroke="${O}" stroke-width="4"><rect x="${x}" y="${yT}" width="${w}" height="${yG - yT}" fill="none" stroke-width="7"/>`;
  for (let y = yT; y < yG; y += 70) s += `<path d="M${x},${y} L${x + w},${y + 70} M${x + w},${y} L${x},${y + 70} M${x},${y} H${x + w}" stroke="#4A4E58" stroke-width="5"/>`;
  s += `<rect x="${x - 4}" y="${yT}" width="10" height="${yG - yT}" fill="#5A606C"/><rect x="${x + w - 6}" y="${yT}" width="10" height="${yG - yT}" fill="#5A606C"/></g>`;
  return s;
}
function palm(x, y, s, t) {
  const sw = Math.sin(t * 1.3 + x) * 3;
  let o = `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,0 Q-14,-160 ${10 + sw},-320" stroke="${O}" stroke-width="30" fill="none" stroke-linecap="round"/><path d="M0,0 Q-14,-160 ${10 + sw},-320" stroke="#9C6A43" stroke-width="20" fill="none" stroke-linecap="round"/>`;
  for (let i = 0; i < 6; i++) { const a = -150 + i * 60 + sw * 3; o += `<path transform="translate(${10 + sw},-320) rotate(${a})" d="M0,0 Q70,-40 150,10 Q70,-10 0,0Z" fill="#3E9E5A" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>`; }
  return o + '</g>';
}
// ================= ГЛОБУС (ортографическая проекция) =================
const LAND = [
  [[35, -6], [37, 10], [33, 11], [32, 20], [31, 32], [22, 37], [12, 43], [11, 51], [2, 46], [-10, 40], [-16, 40], [-25, 35], [-34, 26], [-35, 19], [-29, 16], [-17, 12], [-6, 12], [4, 9], [5, -4], [5, -9], [8, -13], [15, -17], [21, -17], [28, -13]],
  [[36, -9], [43, -9], [44, -1], [48, -5], [51, 2], [54, 8], [57, 8], [59, 5], [63, 8], [70, 20], [71, 28], [69, 40], [73, 55], [73, 80], [77, 105], [73, 130], [70, 160], [66, 178], [62, 165], [58, 160], [52, 157], [54, 138], [46, 138], [40, 140], [35, 129], [31, 122], [22, 114], [18, 106], [10, 107], [1, 104], [8, 98], [16, 97], [22, 90], [16, 81], [8, 77], [20, 73], [25, 66], [25, 57], [22, 59], [16, 52], [13, 45], [20, 40], [28, 34], [31, 32], [36, 36], [37, 28], [41, 29], [40, 26], [38, 23], [40, 19], [45, 13], [40, 18], [38, 16], [44, 9], [43, 3], [38, 0], [36, -5]],
  [[70, -162], [66, -166], [60, -164], [57, -157], [60, -146], [57, -135], [49, -125], [40, -124], [33, -118], [23, -110], [19, -105], [16, -95], [14, -90], [9, -80], [10, -76], [16, -86], [21, -87], [21, -90], [19, -96], [26, -97], [29, -90], [30, -84], [25, -81], [27, -80], [35, -76], [41, -70], [45, -66], [47, -60], [52, -56], [58, -62], [61, -65], [60, -78], [55, -80], [59, -94], [66, -87], [68, -96], [70, -110], [69, -125], [70, -140], [71, -156]],
  [[12, -72], [11, -63], [7, -58], [5, -52], [-2, -44], [-5, -35], [-10, -37], [-23, -42], [-30, -50], [-34, -53], [-39, -58], [-41, -63], [-47, -66], [-52, -68], [-55, -68], [-54, -72], [-46, -75], [-37, -73], [-30, -71], [-18, -70], [-14, -76], [-5, -81], [1, -80], [7, -78], [9, -76]],
  [[-11, 131], [-12, 137], [-17, 141], [-11, 142], [-19, 146], [-25, 153], [-33, 152], [-38, 147], [-38, 141], [-35, 136], [-32, 133], [-34, 123], [-34, 115], [-26, 113], [-21, 115], [-17, 122], [-14, 127]],
  [[60, -44], [65, -40], [70, -22], [76, -19], [82, -30], [83, -45], [79, -68], [76, -70], [70, -54], [64, -51]],
  [[50, -5], [52, 1], [55, -2], [58, -3], [58, -6], [55, -6], [52, -5]],
  [[31, 130], [35, 136], [38, 141], [41, 141], [43, 145], [45, 142], [41, 140], [36, 136], [33, 130]],
  [[-12, 49], [-17, 50], [-25, 47], [-25, 44], [-16, 44]],
];
let gid = 0;
function globe(cx, cy, R, lon0, lat0, o = {}) {
  const d = Math.PI / 180, sl0 = Math.sin(lat0 * d), cl0 = Math.cos(lat0 * d);
  const proj = (la, lo) => {
    const a = la * d, b = (lo - lon0) * d, x = Math.cos(a) * Math.sin(b), y = cl0 * Math.sin(a) - sl0 * Math.cos(a) * Math.cos(b), z = sl0 * Math.sin(a) + cl0 * Math.cos(a) * Math.cos(b);
    if (z < 0) { const m = Math.hypot(x, y) || 1; return [cx + R * x / m, cy - R * y / m, z]; }
    return [cx + R * x, cy - R * y, z];
  };
  const id = 'gc' + (gid++);
  let s = `<clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath>`;
  if (o.atmo !== false) s += `<circle cx="${cx}" cy="${cy}" r="${R * 1.12}" fill="url(#atmoG)"/>`;
  s += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#oceanG)"/><g clip-path="url(#${id})">`;
  for (const poly of LAND) {
    const pts = [];
    for (let i = 0; i < poly.length; i++) {
      const [a1, b1] = poly[i], [a2, b2] = poly[(i + 1) % poly.length];
      for (let k = 0; k < 4; k++) pts.push(proj(a1 + (a2 - a1) * k / 4, b1 + (b2 - b1) * k / 4));
    }
    if (pts.every(p => p[2] < 0)) continue;
    s += `<path d="M${pts.map(p => f1(p[0]) + ',' + f1(p[1])).join(' L')}Z" fill="#7CC66E" stroke="#3E7A44" stroke-width="${Math.max(2, R / 120)}" stroke-linejoin="round"/>`;
  }
  if (o.clouds) { const r = rnd(o.seed || 5); for (let i = 0; i < 9; i++) { const la = -50 + r() * 100, lo = r() * 360, p = proj(la, lo + (o.t || 0) * 3); if (p[2] > 0.1) s += `<ellipse cx="${f1(p[0])}" cy="${f1(p[1])}" rx="${f1(R * (0.12 + r() * 0.12) * p[2])}" ry="${f1(R * 0.035)}" fill="#fff" opacity="0.75"/>`; } }
  if (o.pin) { const p = proj(o.pin[0], o.pin[1]); if (p[2] > 0) s += o.pinFn ? o.pinFn(p[0], p[1]) : ''; }
  s += `</g><circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#gShade)"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${O}" stroke-width="${Math.max(4, R / 70)}"/>`;
  return s;
}
const gShade = `<radialGradient id="gShade" cx="0.35" cy="0.3" r="0.85"><stop offset="0" stop-color="#fff" stop-opacity="0.22"/><stop offset="0.55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.45"/></radialGradient>`;
function sat(x, y, s, rot = 0) {
  return `<g transform="translate(${f1(x)},${f1(y)}) rotate(${rot}) scale(${s})"><rect x="-34" y="-8" width="26" height="16" fill="#3A63A3" stroke="${O}" stroke-width="3"/><rect x="8" y="-8" width="26" height="16" fill="#3A63A3" stroke="${O}" stroke-width="3"/><rect x="-9" y="-10" width="18" height="20" fill="#D8DDE4" stroke="${O}" stroke-width="3"/></g>`;
}
function spaceBg(t, n = 120) { return `<rect width="${W}" height="${H}" fill="url(#spaceG)"/>` + stars(t, n, 19) + stars(t * 0.7, 40, 23); }
function sun(x, y, r) { return `<circle cx="${x}" cy="${y}" r="${r * 2.6}" fill="url(#sunG)"/><circle cx="${x}" cy="${y}" r="${r}" fill="#FFF6D0"/>`; }
// ================= МАШИНЫ / ФИГУРЫ =================
function roadster(x, y, s, rot, t) {
  return `<g transform="translate(${f1(x)},${f1(y)}) rotate(${f1(rot)}) scale(${s})">
    ${astro(-40, -112, 0.62, t)}
    <path d="M-310,20 Q-312,-24 -262,-36 L-120,-46 Q-60,-58 0,-56 L70,-56 L210,-46 Q296,-40 310,4 L312,30 Q300,52 266,52 L-286,52 Q-312,46 -310,20Z" fill="#D9342B" stroke="${O}" stroke-width="${SW}"/>
    <path d="M-280,-14 Q-100,-36 260,-20" stroke="#F27A6E" stroke-width="8" fill="none" opacity="0.8"/>
    <path d="M40,-56 L86,-118 L100,-114 L64,-56Z" fill="#BFE3F2" fill-opacity="0.6" stroke="${O}" stroke-width="4"/>
    <circle cx="-190" cy="52" r="54" fill="#2A2A30" stroke="${O}" stroke-width="${SW}"/><circle cx="196" cy="52" r="54" fill="#2A2A30" stroke="${O}" stroke-width="${SW}"/>
    <circle cx="-190" cy="52" r="24" fill="#B9C0CA" stroke="${O}" stroke-width="3"/><circle cx="196" cy="52" r="24" fill="#B9C0CA" stroke="${O}" stroke-width="3"/>
    <ellipse cx="296" cy="-6" rx="14" ry="10" fill="#FFF3C4" stroke="${O}" stroke-width="3"/></g>`;
}
function astro(x, y, s, t, arm = true) {
  return `<g transform="translate(${x},${y}) scale(${s})">
    <path d="M-80,200 L-74,70 Q-70,30 0,26 Q70,30 74,70 L80,200Z" fill="#F4F4F0" stroke="${O}" stroke-width="${SW}"/>
    <rect x="-34" y="70" width="68" height="40" rx="8" fill="#C9CED8" stroke="${O}" stroke-width="4"/><circle cx="-14" cy="90" r="7" fill="#E8453C"/><circle cx="10" cy="90" r="7" fill="#3FBF6A"/>
    ${arm ? `<path d="M70,80 Q150,${70 + Math.sin(t * 2) * 6} 210,100" stroke="${O}" stroke-width="44" fill="none" stroke-linecap="round"/><path d="M70,80 Q150,${70 + Math.sin(t * 2) * 6} 210,100" stroke="#F4F4F0" stroke-width="34" fill="none" stroke-linecap="round"/>` : ''}
    <circle r="66" fill="#F4F4F0" stroke="${O}" stroke-width="${SW}"/><path d="M-50,-6 Q-50,-46 0,-48 Q50,-46 50,-6 Q50,30 0,32 Q-50,30 -50,-6Z" fill="#1B2A4A" stroke="${O}" stroke-width="4"/>
    <path d="M-34,-24 Q-20,-40 6,-40" stroke="#9FD9F2" stroke-width="8" fill="none" opacity="0.8" stroke-linecap="round"/></g>`;
}
function supercar(x, y, s, col = '#C9CED8', rot = 0) {
  return `<g transform="translate(${f1(x)},${f1(y)}) rotate(${f1(rot)}) scale(${s})">
    <path d="M-330,24 Q-340,-6 -300,-22 L-170,-38 Q-90,-100 30,-104 Q130,-100 210,-48 L310,-34 Q346,-18 338,20 L326,42 L-320,42Z" fill="${col}" stroke="${O}" stroke-width="${SW}"/>
    <path d="M-150,-40 Q-80,-88 20,-92 Q110,-88 170,-46Z" fill="#2B3448" stroke="${O}" stroke-width="4"/><path d="M-10,-90 L-20,-42" stroke="${O}" stroke-width="4"/>
    <path d="M-300,-4 Q0,-24 320,-10" stroke="#fff" stroke-width="7" fill="none" opacity="0.55"/><path d="M-60,4 L40,4 L30,26 L-50,26Z" fill="#2B2B33" opacity="0.7"/>
    <circle cx="-200" cy="42" r="58" fill="#2A2A30" stroke="${O}" stroke-width="${SW}"/><circle cx="210" cy="42" r="58" fill="#2A2A30" stroke="${O}" stroke-width="${SW}"/>
    <circle cx="-200" cy="42" r="26" fill="#9AA0AA" stroke="${O}" stroke-width="3"/><circle cx="210" cy="42" r="26" fill="#9AA0AA" stroke="${O}" stroke-width="3"/>
    <path d="M300,-22 L330,-12 L326,0 L296,-8Z" fill="#FFF3C4" stroke="${O}" stroke-width="3"/></g>`;
}
function sedan(x, y, s, col) {
  return `<g transform="translate(${f1(x)},${f1(y)}) scale(${s})"><path d="M-230,30 Q-236,-8 -200,-16 L-120,-24 Q-70,-80 20,-82 Q110,-80 150,-24 L210,-16 Q240,-8 234,30Z" fill="${col}" stroke="${O}" stroke-width="${SW}"/>
    <path d="M-100,-26 Q-60,-66 10,-68 L10,-26Z M26,-26 L26,-68 Q100,-66 130,-26Z" fill="#2B3448" stroke="${O}" stroke-width="4"/>
    <circle cx="-140" cy="30" r="40" fill="#2A2A30" stroke="${O}" stroke-width="${SW}"/><circle cx="140" cy="30" r="40" fill="#2A2A30" stroke="${O}" stroke-width="${SW}"/><circle cx="-140" cy="30" r="16" fill="#B9C0CA"/><circle cx="140" cy="30" r="16" fill="#B9C0CA"/></g>`;
}
function explosion(x, y, k, seed, R = 260) {
  // k — секунды с момента взрыва
  let s = '';
  const r = rnd(seed);
  // дым
  const sm = clamp((k - 0.25) / 1.2);
  if (k > 0.2) { const cs = []; for (let i = 0; i < 9; i++) { const a = r() * 6.28, d = R * 0.5 * r(); cs.push([x + Math.cos(a) * d * (0.6 + sm), y + Math.sin(a) * d * 0.6 - sm * 160 - i * 6, R * (0.28 + r() * 0.18) * (0.6 + sm * 0.7)]); } s += blob(cs, '#5A5560', 0.18, clamp(1.2 - k * 0.25)); }
  // обломки
  for (let i = 0; i < 12; i++) {
    const a = -Math.PI * (0.1 + 0.8 * r()), v = 500 + r() * 700, g = 1100, px = x + Math.cos(a) * v * k * (r() < 0.5 ? -1 : 1), py = y + Math.sin(a) * v * k + 0.5 * g * k * k, rot = k * (300 + r() * 500), sz = 14 + r() * 30;
    s += `<g transform="translate(${f1(px)},${f1(py)}) rotate(${f1(rot)})"><rect x="${-sz}" y="${-sz * 0.4}" width="${sz * 2}" height="${sz * 0.8}" fill="${i % 3 ? '#EEF0F4' : '#2B2B33'}" stroke="${O}" stroke-width="3"/>${i % 2 ? `<path d="M${-sz},0 Q${-sz * 2.4},-6 ${-sz * 3.2},0 Q${-sz * 2.4},6 ${-sz},0Z" fill="#FFC93C" opacity="0.9"/>` : ''}</g>`;
  }
  // огненный шар
  const fk = clamp(k / 0.35), fo = clamp(1.3 - k * 0.7);
  if (fo > 0) {
    const rr = R * ease.outBack(fk) * (1 + 0.04 * Math.sin(k * 40));
    let star = ''; for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2 + k * 0.6, q = i % 2 ? rr * 0.72 : rr * (1.05 + 0.08 * Math.sin(i * 3)); star += (i ? 'L' : 'M') + f1(x + Math.cos(a) * q) + ',' + f1(y + Math.sin(a) * q); }
    s += `<g opacity="${fo.toFixed(2)}"><circle cx="${x}" cy="${y}" r="${f1(rr * 1.8)}" fill="url(#glowO)"/><path d="${star}Z" fill="#F2702A" stroke="${O}" stroke-width="6" stroke-linejoin="round"/><circle cx="${x}" cy="${y}" r="${f1(rr * 0.7)}" fill="url(#fireR)"/><circle cx="${x}" cy="${y}" r="${f1(rr * 0.32)}" fill="#FFFBE6"/></g>`;
  }
  return s;
}
// ================= РАКЕТНЫЕ СЦЕНЫ =================
function padBg(t, night, island = true) {
  let s;
  if (night) {
    s = `<rect width="${W}" height="${H}" fill="url(#night)"/>` + stars(t, 90, 31) + `<circle cx="1640" cy="170" r="60" fill="#F6E7B0"/><circle cx="1662" cy="158" r="54" fill="#1A2350"/>`;
  } else s = `<linearGradient id="padSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5FB4F0"/><stop offset="1" stop-color="#DDF2FA"/></linearGradient><rect width="${W}" height="${H}" fill="url(#padSky)"/>${cloud(300 + t * 8, 170, 1.2)}${cloud(1450 + t * 5, 120, 0.9)}`;
  s += `<rect y="720" width="${W}" height="120" fill="${night ? '#14214A' : '#2E8FC0'}"/><path d="M0,720 H${W}" stroke="${O}" stroke-width="4"/>`;
  for (let i = 0; i < 9; i++) s += `<path d="M${(i * 230 + t * 20) % 2100 - 100},${750 + (i % 3) * 25} h70" stroke="#fff" stroke-width="5" opacity="${night ? 0.25 : 0.6}" stroke-linecap="round"/>`;
  s += `<path d="M0,820 Q480,790 960,800 Q1440,790 1920,820 L1920,1080 L0,1080Z" fill="${night ? '#3A3A52' : '#E8D2A0'}" stroke="${O}" stroke-width="${SW}"/>`;
  if (island) s += palm(170, 860, 1, t) + palm(330, 880, 0.75, t + 1) + palm(1780, 870, 0.95, t + 2);
  s += box(700, 830, 520, 40, night ? '#5A5A6E' : '#B9BEC8') + box(740, 870, 440, 210, night ? '#46465A' : '#9AA0AA');
  return s;
}
function pad(t, sh, lt, mode) {
  const night = (sh.flags || []).includes('night'), D = dur(sh);
  let s = padBg(t, night, true);
  const RX = 960, RY = 830, RS = 0.9;
  s += tower(1050, 830, 250, 110);
  if (night) {
    for (const [bx, a] of [[260, -28], [1680, 26]]) s += `<path d="M${bx},1080 L${960 + a * 6 - 70},250 L${960 + a * 6 + 70},250Z" fill="#FFF6D0" opacity="${0.16 + 0.04 * Math.sin(t * 2 + bx)}"/>`;
    s += `<circle cx="1105" cy="250" r="9" fill="#E8453C" opacity="${(t * 1.5) % 1 < 0.5 ? 1 : 0.2}"/>`;
  }
  if (mode === 'pad') {
    s += rocket({ x: RX, y: RY, s: RS, t, legs: 0 });
    for (let i = 0; i < 5; i++) { const ph = (t * 0.35 + i / 5) % 1; s += blob([[RX + 40 + ph * 260, RY - 300 - ph * 60, 20 + ph * 40], [RX + 70 + ph * 300, RY - 290 - ph * 70, 14 + ph * 30]], '#F4F6FA', 0.3, 0.8 * (1 - ph)); }
    s += `<path d="M1050,${RY - 420} H${RX + 30}" stroke="${O}" stroke-width="12"/><path d="M1050,${RY - 420} H${RX + 30}" stroke="#5A606C" stroke-width="6"/>`;
    return s;
  }
  // launch / fail
  const te = mode === 'fail' ? clamp(D * 0.42, 0.9, 1.6) : 99;
  const T0 = mode === 'fail' ? 0 : 0.35, lift = lt > T0 ? (mode === 'fail' ? 120 : 75) * Math.pow(lt - T0, 2) : 0;
  const ry = RY - Math.min(lift, mode === 'fail' ? 1e9 : 1e9);
  const fl = clamp(lt / 0.3) * 1.25;
  // дым у земли
  const sk = Math.min(lt, te), cs = [];
  for (let i = 0; i < 18; i++) { const sg = i % 2 ? 1 : -1, q = Math.floor(i / 2); const spread = 80 + sk * 230 + q * 26; cs.push([RX + sg * Math.min(spread, 900) * (0.4 + q * 0.07), RY + 10 - q * 4 - sk * 12 * (q % 3), 40 + sk * 34 + (q % 3) * 14]); }
  s += `<ellipse cx="${RX}" cy="${RY + 10}" rx="${500 + sk * 200}" ry="140" fill="url(#glowO)" opacity="${clamp(lt * 3) * (lt < te ? 1 : clamp(1 - (lt - te)))}"/>`;
  if (lt < te + 0.05) {
    let rot = 0, rx = RX;
    if (mode === 'fail' && lt > te - 0.45) { const q = (lt - te + 0.45) / 0.45; rot = Math.sin(q * 9) * 14 * q; rx += q * 30; }
    s += rocket({ x: rx, y: ry, s: RS, t, flame: mode === 'fail' && lt > te - 0.3 ? fl * (0.4 + 0.6 * Math.abs(Math.sin(lt * 30))) : fl, rot });
  }
  s += blob(cs, '#F3E9DE', 0.35, 1);
  if (mode === 'fail' && lt >= te) s += explosion(RX + 30, RY - 120 * Math.pow(te, 2) - 330 * RS, lt - te, sh.i * 7 + 3);
  return s;
}
function ascent(t, sh, lt) {
  const k = clamp(lt / Math.max(1, dur(sh)));
  const mix = (a, b) => { const p = x => [parseInt(x.slice(1, 3), 16), parseInt(x.slice(3, 5), 16), parseInt(x.slice(5, 7), 16)]; const A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], k)).toString(16).padStart(2, '0')).join(''); };
  let s = `<linearGradient id="asc${sh.i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix('#3F8FD6', '#03050F')}"/><stop offset="1" stop-color="${mix('#BEE3F7', '#1C2A60')}"/></linearGradient><rect width="${W}" height="${H}" fill="url(#asc${sh.i})"/>`;
  s += `<g opacity="${k.toFixed(2)}">${stars(t, 80, 41)}</g>`;
  const r = rnd(3);
  for (let i = 0; i < 7; i++) { const x = r() * W, y0 = r() * 1400; const y = ((y0 + lt * 700) % 1500) - 250; s += `<g opacity="${(1 - k).toFixed(2)}">${cloud(x, y, 1.4 + r())}</g>`; }
  for (let i = 0; i < 10; i++) { const x = 100 + r() * 1700, y = ((r() * 1200 + lt * 1600) % 1300) - 100; s += `<path d="M${f1(x)},${f1(y)} v${80 + r() * 120}" stroke="#fff" stroke-width="5" opacity="0.35" stroke-linecap="round"/>`; }
  const wob = Math.sin(t * 3) * 6;
  s += `<path d="M${940 + wob},700 L${980 + wob},700 L1150,1100 L770,1100Z" fill="#fff" opacity="0.35"/>`;
  s += rocket({ x: 960 + wob, y: 690, s: 0.78, t, flame: 1.6, rot: 4 });
  return s;
}
function orbitScene(t, sh, lt) {
  let s = spaceBg(t) + sun(250, 170, 70);
  s += globe(960, 2350, 1750, 30 + t * 0.8, 10, { clouds: true, t, seed: 3 });
  const k = ease.outCubic(clamp(lt / 2.5));
  s += rocket({ kind: 'upper', x: 900 + lt * 22, y: 430, s: 0.9, rot: 78, t, flame: 0.8, blue: true, fairing: false });
  for (const sg of [-1, 1]) s += `<g transform="translate(${f1(900 + lt * 22 + 260 + k * 80)},${f1(430 + sg * (30 + k * 140))}) rotate(${78 + sg * k * 50})"><path d="M0,0 L${sg * 32},0 L${sg * 32},-40 Q${sg * 30},-110 0,-150 Z" fill="url(#rocketG)" stroke="${O}" stroke-width="${SW}"/></g>`;
  for (let i = 0; i < 3; i++) s += `<circle cx="${250 + (i + 1) * 180}" cy="${170 + (i + 1) * 120}" r="${30 - i * 8}" fill="#FFF3C4" opacity="0.18"/>`;
  return s;
}
function landBg(t, night) {
  let s = `<linearGradient id="duskL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22306A"/><stop offset="0.65" stop-color="#E07A6A"/><stop offset="1" stop-color="#F6C48A"/></linearGradient><rect width="${W}" height="${H}" fill="url(#duskL)"/>`;
  s += stars(t, 40, 51).replace(/opacity="/g, 'opacity="0.5" data-o="') + `<circle cx="1500" cy="760" r="90" fill="#FFE3A8" opacity="0.9"/>`;
  s += `<rect y="800" width="${W}" height="80" fill="#3A4A7A"/><path d="M0,800 H${W}" stroke="${O}" stroke-width="4"/>`;
  s += `<path d="M0,870 Q960,840 1920,870 L1920,1080 L0,1080Z" fill="#5A5A6E" stroke="${O}" stroke-width="${SW}"/>`;
  s += `<ellipse cx="960" cy="930" rx="380" ry="70" fill="#9AA0AA" stroke="${O}" stroke-width="${SW}"/><ellipse cx="960" cy="930" rx="290" ry="52" fill="none" stroke="#F4F4F0" stroke-width="10"/><path d="M880,912 L1040,948 M1040,912 L880,948" stroke="#F5C518" stroke-width="12" stroke-linecap="round"/>`;
  return s;
}
function land(t, sh, lt, landed) {
  let s = landBg(t);
  const D = dur(sh);
  if (!landed) {
    const k = ease.outCubic(clamp(lt / (D * 1.05))), by = lerp(80, 830, k);
    const legs = clamp((lt - D * 0.45) / 0.6);
    if (by > 600) s += blob([[860, 925, 50 * (by - 600) / 230], [1060, 925, 56 * (by - 600) / 230], [960, 935, 40 * (by - 600) / 230]], '#E9E2D8', 0.3, 0.9);
    s += rocket({ kind: 'booster', x: 960 + Math.sin(t * 2) * 4, y: by, s: 1.05, t, flame: 0.9, legs: ease.outBack(legs), fins: 1, soot: true });
    return s;
  }
  const k = lt;
  const cs = []; for (let i = 0; i < 10; i++) { const sg = i % 2 ? 1 : -1, q = Math.floor(i / 2); cs.push([960 + sg * (90 + q * 70 + k * 40), 925 - q * 6 - k * 10, 46 + q * 8 + k * 6]); }
  s += rocket({ kind: 'booster', x: 960, y: 925, s: 1.05, t, flame: 0, legs: 1, fins: 1, soot: true });
  s += blob(cs, '#EEE8DE', 0.35, clamp(1 - k * 0.25));
  for (let i = 0; i < 8; i++) { const r = rnd(i + 9), ph = (t * 0.8 + r()) % 1; s += `<path transform="translate(${f1(200 + r() * 1520)},${f1(300 + r() * 300)}) scale(${(Math.sin(ph * Math.PI) * 1.4).toFixed(2)})" d="M0,-16 L4,-4 L16,0 L4,4 L0,16 L-4,4 L-16,0 L-4,-4 Z" fill="#FFF3C4"/>`; }
  return s;
}
function catchScene(t, sh, lt, caught) {
  let s = landBg(t);
  const TX = 1170, yArm = 250, D = dur(sh);
  s += tower(TX, 1000, 40, 160);
  const close = caught ? 1 : 0;
  const by = caught ? 845 : lerp(160, 800, ease.outCubic(clamp(lt / (D * 1.05))));
  const ang = lerp(16, 2, close);
  const arm = (dy, a, col) => `<g transform="translate(${TX + 4},${yArm + dy}) rotate(${a})"><path d="M0,-18 L-470,-12 L-470,18 L0,24Z" fill="${col}" stroke="${O}" stroke-width="${SW}" stroke-linejoin="round"/><path d="M-30,-6 L-440,-2" stroke="#8A929E" stroke-width="4"/></g>`;
  s += arm(-10, -ang, '#4A4E58');
  if (!caught && by > 640) s += blob([[860, 990, 60], [1000, 995, 70], [760, 1000, 50]], '#E9E2D8', 0.3, 0.8);
  s += rocket({ kind: 'steel', x: 930, y: by, s: 0.8, t, flame: caught ? 0 : 0.85 });
  s += arm(18, ang, '#5A606C');
  if (caught) { for (let i = 0; i < 6; i++) { const ph = (t * 0.4 + i / 6) % 1; s += blob([[930 + (i - 3) * 40, 840 - ph * 200, 30 + ph * 40]], '#F4F6FA', 0.3, 0.7 * (1 - ph)); } }
  return s;
}
UI.rocket = (sh, t, lt) => {
  const m = sh.args[0];
  if (m === 'pad' || m === 'launch' || m === 'fail') return pad(t, sh, lt, m);
  if (m === 'ascent') return ascent(t, sh, lt);
  if (m === 'orbit') return orbitScene(t, sh, lt);
  if (m === 'land') return land(t, sh, lt, false);
  if (m === 'landed') return land(t, sh, lt, true);
  if (m === 'catch') return catchScene(t, sh, lt, false);
  if (m === 'caught') return catchScene(t, sh, lt, true);
  return pad(t, sh, lt, 'pad');
};
HOOK.impact = sh => sh.scene === 'rocket' && sh.args[0] === 'fail' ? clamp(dur(sh) * 0.42, 0.9, 1.6) : 0;

// ================= КОСМОС =================
function marsBall(cx, cy, R, t) {
  const id = 'mc' + (gid++), r = rnd(12);
  let s = `<clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath><circle cx="${cx}" cy="${cy}" r="${R * 1.08}" fill="#F29A5C" opacity="0.18"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#marsG)"/><g clip-path="url(#${id})">`;
  for (let i = 0; i < 8; i++) { const x = cx - R + ((r() * 2 * R + t * 14) % (2.4 * R)), y = cy - R * 0.8 + r() * R * 1.6; s += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(R * (0.12 + r() * 0.2))}" ry="${f1(R * (0.06 + r() * 0.08))}" fill="#8A3418" opacity="0.45"/>`; }
  for (let i = 0; i < 10; i++) { const x = cx - R + ((r() * 2 * R + t * 14) % (2.4 * R)), y = cy - R * 0.8 + r() * R * 1.6, rr = R * (0.02 + r() * 0.05); s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(rr)}" fill="#B8502A" stroke="#7A2A18" stroke-width="3"/>`; }
  s += `<ellipse cx="${cx}" cy="${cy - R * 0.95}" rx="${R * 0.38}" ry="${R * 0.12}" fill="#FBF4EE"/></g><circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#gShade)"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${O}" stroke-width="7"/>`;
  return s;
}
function starship(x, y, s) {
  return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-46,0 L-46,-520 Q-46,-640 0,-680 Q46,-640 46,-520 L46,0Z" fill="url(#steelG)" stroke="${O}" stroke-width="${SW}"/>
    <path d="M-46,-120 L-92,-10 L-92,20 L-46,0Z M46,-120 L92,-10 L92,20 L46,0Z M-46,-560 L-80,-500 L-46,-470Z M46,-560 L80,-500 L46,-470Z" fill="#5A606C" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M-46,-300 H46 M-46,-420 H46" stroke="#8A929E" stroke-width="3"/><circle cx="0" cy="-560" r="12" fill="#FFE9A8" stroke="${O}" stroke-width="3"/></g>`;
}
UI.space = (sh, t, lt) => {
  const m = sh.args[0], D = dur(sh);
  if (m === 'earth') {
    let s = spaceBg(t) + sun(260, 160, 60) + globe(1300, 1220, 820, 10 + t * 2, 18, { clouds: true, t, seed: 4 });
    const k = clamp(lt / D), px = lerp(260, 1200, k), py = lerp(980, 260, ease.outCubic(k));
    s += `<path d="M260,980 Q${lerp(260, 1200, 0.3)},${lerp(980, 260, 0.6)} ${f1(px)},${f1(py)}" stroke="#fff" stroke-width="6" stroke-dasharray="4 18" stroke-linecap="round" fill="none" opacity="0.7"/>`;
    s += rocket({ x: px, y: py, s: 0.36, rot: 52 - k * 10, t, flame: 1.3 });
    return s;
  }
  if (m === 'mars') {
    let s = spaceBg(t) + marsBall(1250, 540, 400, t) + globe(240, 840, 80, 20 + t * 4, 10, { atmo: false });
    const k = ease.inOutSine(clamp(lt / D)), q = k * 0.85;
    const bx = (1 - q) * (1 - q) * 300 + 2 * (1 - q) * q * 560 + q * q * 900, by = (1 - q) * (1 - q) * 780 + 2 * (1 - q) * q * 260 + q * q * 470;
    s += `<path d="M300,780 Q560,260 900,470" stroke="#fff" stroke-width="6" stroke-dasharray="4 18" stroke-linecap="round" fill="none" opacity="0.6"/>`;
    s += rocket({ x: bx, y: by, s: 0.2, rot: 30 + k * 70, t, flame: 1.2 });
    return s;
  }
  if (m === 'marsland') {
    let s = `<rect width="${W}" height="${H}" fill="url(#marsSky)"/><circle cx="1500" cy="180" r="34" fill="#C9B8A8" stroke="${O}" stroke-width="4"/><circle cx="1640" cy="250" r="18" fill="#B9A898" stroke="${O}" stroke-width="3"/><circle cx="380" cy="150" r="7" fill="#7FC8FF"/>`;
    s += `<path d="M0,620 L180,520 L340,600 L560,470 L760,590 L980,520 L1220,610 L1440,500 L1700,600 L1920,540 L1920,1080 L0,1080Z" fill="#B45A36" stroke="${O}" stroke-width="${SW}"/>`;
    s += `<path d="M0,760 Q500,700 1000,750 Q1500,800 1920,730 L1920,1080 L0,1080Z" fill="#D27A4A" stroke="${O}" stroke-width="${SW}"/>`;
    s += starship(420, 820, 0.95);
    for (const [x, r] of [[1260, 150], [1520, 110], [1700, 80]]) s += `<path d="M${x - r},820 A${r},${r} 0 0 1 ${x + r},820Z" fill="#DDEFF6" fill-opacity="0.85" stroke="${O}" stroke-width="${SW}"/><path d="M${x - r * 0.6},${820 - r * 0.7} Q${x - r * 0.2},${820 - r} ${x + r * 0.2},${820 - r * 0.95}" stroke="#fff" stroke-width="8" fill="none" opacity="0.7"/><rect x="${x - 18}" y="${820 - r * 0.45}" width="36" height="${r * 0.45}" fill="#FFE9A8" stroke="${O}" stroke-width="3"/>`;
    s += `<path d="M0,900 Q600,860 1100,900 Q1500,930 1920,880 L1920,1080 L0,1080Z" fill="#E08A56" stroke="${O}" stroke-width="${SW}"/>`;
    const wv = Math.sin(t * 3) * 10;
    s += astro(860, 730, 0.75, t, false) + `<path d="M920,820 V560" stroke="${O}" stroke-width="10"/><path d="M920,566 Q980,${556 + wv} 1040,566 L1040,626 Q980,${616 + wv} 920,626Z" fill="#2E9E8F" stroke="${O}" stroke-width="4"/>`;
    const r = rnd(4); for (let i = 0; i < 26; i++) { const x = (r() * W + t * 60) % W, y = 700 + r() * 380; s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(2 + r() * 3)}" fill="#F6D2B0" opacity="0.6"/>`; }
    return s;
  }
  if (m === 'car') {
    let s = spaceBg(t) + sun(1700, 140, 50) + globe(330, 1160, 560, 60 + t * 2, 20, { clouds: true, t, seed: 8 });
    s += roadster(1020 + Math.sin(t * 0.5) * 20, 520 + Math.sin(t * 0.7) * 14, 1.05, Math.sin(t * 0.4) * 8 - 4, t);
    return s;
  }
  if (m === 'carc') {
    let s = spaceBg(t) + `<circle cx="1900" cy="-300" r="900" fill="url(#oceanG)" stroke="${O}" stroke-width="8"/>`;
    s += `<g transform="translate(860,560) rotate(${Math.sin(t * 0.6) * 3})">`;
    s += `<path d="M-330,520 L-300,250 Q-280,170 0,160 Q280,170 300,250 L330,520Z" fill="#F4F4F0" stroke="${O}" stroke-width="${SW}"/><rect x="-90" y="250" width="180" height="90" rx="14" fill="#C9CED8" stroke="${O}" stroke-width="4"/><circle cx="-40" cy="295" r="14" fill="#E8453C"/><circle cx="10" cy="295" r="14" fill="#3FBF6A"/><circle cx="56" cy="295" r="14" fill="#F5C518"/>`;
    s += `<circle r="250" fill="#F4F4F0" stroke="${O}" stroke-width="7"/><path d="M-190,-20 Q-190,-170 0,-176 Q190,-170 190,-20 Q190,120 0,126 Q-190,120 -190,-20Z" fill="#14203E" stroke="${O}" stroke-width="6"/>`;
    s += `<path d="M-160,40 Q-40,-40 170,10" stroke="#5FB4F0" stroke-width="22" fill="none" opacity="0.7"/><path d="M-130,-110 Q-80,-150 -10,-150" stroke="#fff" stroke-width="16" fill="none" opacity="0.6" stroke-linecap="round"/>`;
    for (let i = 0; i < 6; i++) s += `<circle cx="${-120 + i * 50}" cy="${-60 + (i % 2) * 40}" r="3" fill="#fff" opacity="0.8"/>`;
    s += `</g>`;
    s += `<path d="M0,1080 L0,900 Q700,840 1400,870 L1920,900 L1920,1080Z" fill="#D9342B" stroke="${O}" stroke-width="${SW}"/><path d="M0,930 Q700,880 1920,930" stroke="#F27A6E" stroke-width="10" fill="none"/>`;
    s += `<g transform="translate(1420,760) rotate(-18)"><circle r="150" fill="none" stroke="${O}" stroke-width="38"/><circle r="150" fill="none" stroke="#2B2B33" stroke-width="26"/><path d="M-150,0 H150 M0,0 V150" stroke="#2B2B33" stroke-width="22"/></g>`;
    s += `<path d="M1180,680 Q1300,640 1330,690" stroke="${O}" stroke-width="80" fill="none" stroke-linecap="round"/><path d="M1180,680 Q1300,640 1330,690" stroke="#F4F4F0" stroke-width="66" fill="none" stroke-linecap="round"/>`;
    s += `<g transform="translate(1660,930) rotate(-4)"><rect x="-150" y="-50" width="300" height="100" rx="12" fill="#0A0A10" stroke="${O}" stroke-width="5"/>${T(0, 18, 'ҚОРЫҚПА!', { size: 44, wt: 900, fill: '#3FBF6A' })}</g>`;
    return s;
  }
  if (m === 'orbit') {
    let s = spaceBg(t) + sun(960, 540, 60);
    const orb = (rx, ry, col, op = 0.6) => `<ellipse cx="960" cy="540" rx="${rx}" ry="${ry}" fill="none" stroke="${col}" stroke-width="4" stroke-dasharray="6 14" opacity="${op}"/>`;
    s += orb(330, 210, '#7FC8FF') + orb(560, 360, '#F29A5C') + `<ellipse cx="1060" cy="540" rx="470" ry="300" fill="none" stroke="#F5C518" stroke-width="5" opacity="0.85"/>`;
    const ae = t * 0.9, am = t * 0.5, ac = t * 0.65 + 1.2;
    s += globe(960 + Math.cos(ae) * 330, 540 + Math.sin(ae) * 210, 34, t * 20, 10, { atmo: false }) + `<circle cx="${f1(960 + Math.cos(am) * 560)}" cy="${f1(540 + Math.sin(am) * 360)}" r="26" fill="url(#marsG)" stroke="${O}" stroke-width="4"/>`;
    const cx = 1060 + Math.cos(ac) * 470, cy = 540 + Math.sin(ac) * 300;
    s += `<g transform="translate(${f1(cx)},${f1(cy)}) scale(0.16) rotate(${f1(t * 40)})">${roadster(0, 0, 1, 0, t).replace(/^<g transform="[^"]*">/, '<g>')}</g>`;
    s += T(960 + Math.cos(ae) * 330, 540 + Math.sin(ae) * 210 + 76, 'ЖЕР', { size: 34, wt: 900, fill: '#fff', stroke: O, sw: 5 }) + T(960 + Math.cos(am) * 560, 540 + Math.sin(am) * 360 + 66, 'МАРС', { size: 34, wt: 900, fill: '#fff', stroke: O, sw: 5 });
    s += T(cx, cy - 56, 'КӨЛІК', { size: 34, wt: 900, fill: C.pop, stroke: O, sw: 5 });
    return s;
  }
  if (m === 'starlink') {
    let s = spaceBg(t) + sun(1720, 150, 40);
    const G = [960, 600, 330], rings = [[520, 120, -18, 0.6], [500, 170, 12, 0.45], [540, 150, 32, 0.5], [480, 200, -40, 0.4]];
    const ringPt = (rx, ry, rot, a) => { const c = Math.cos(rot * Math.PI / 180), sn = Math.sin(rot * Math.PI / 180), x = rx * Math.cos(a), y = ry * Math.sin(a); return [G[0] + x * c - y * sn, G[1] + x * sn + y * c]; };
    let back = '', front = '';
    rings.forEach(([rx, ry, rot, sp], ri) => {
      const half = up => { let d = ''; for (let k = 0; k <= 24; k++) { const a = (up ? Math.PI : 0) + Math.PI * k / 24, p = ringPt(rx, ry, rot, a); d += (k ? 'L' : 'M') + f1(p[0]) + ',' + f1(p[1]); } return `<path d="${d}" stroke="#9FD9F2" stroke-width="3" fill="none" opacity="0.45"/>`; };
      back += half(true); front += half(false);
      for (let q = 0; q < 12; q++) { const a = (q / 12) * Math.PI * 2 + t * sp + ri, p = ringPt(rx, ry, rot, a); const g = sat(p[0], p[1], 0.55, rot); if (Math.sin(a) < 0) back += g; else front += g; }
    });
    s += back + globe(G[0], G[1], G[2], t * 6, 20, { clouds: true, t, seed: 2 }) + front;
    for (let q = 0; q < 14; q++) { const x = ((t * 120 + q * 46) % 2400) - 300, y = 140 + x * 0.12; s += sat(x, y, 0.4, 8); }
    return s;
  }
  return spaceBg(t);
};

// ================= ЛОКАЦИИ =================
const winSky = (sh) => (sh.flags || []).includes('night') ? 'url(#night)' : 'url(#day)';
BG.kidroom = (t, sh) => {
  const kid = (sh.chars[0] || [])[3] === 'kid';
  let s = `<rect width="${W}" height="${H}" fill="#BFD9EE"/>`;
  const r = rnd(2); for (let i = 0; i < 22; i++) s += `<path transform="translate(${f1(r() * W)},${f1(r() * 700)}) scale(${(0.6 + r() * 0.6).toFixed(2)})" d="M0,-14 L4,-4 L14,0 L4,4 L0,14 L-4,4 L-14,0 L-4,-4Z" fill="#FFE07A" opacity="0.8"/>`;
  s += `<rect y="760" width="${W}" height="320" fill="#C8955E"/><path d="M0,760 H${W}" stroke="${O}" stroke-width="${SW}"/>`;
  for (let i = 0; i < 12; i++) s += `<path d="M${i * 170},760 L${i * 170 - 120},1080" stroke="#B0804A" stroke-width="4"/>`;
  // книжный шкаф
  s += box(70, 110, 440, 650, '#8A5A3A');
  for (let sh2 = 0; sh2 < 4; sh2++) { const y = 140 + sh2 * 150; s += `<path d="M70,${y + 130} H510" stroke="${O}" stroke-width="6"/>`; let bx = 90; while (bx < 480) { const bw = 20 + r() * 22, bh = 80 + r() * 40; s += `<rect x="${f1(bx)}" y="${f1(y + 130 - bh)}" width="${f1(bw)}" height="${f1(bh)}" fill="${['#C8553D', '#2E5E9E', '#3E8E5E', '#E2B13C', '#6B4A8A', '#E8743A'][Math.floor(r() * 6)]}" stroke="${O}" stroke-width="3"/>`; bx += bw + 3; } }
  s += `<g transform="translate(290,80)"><circle r="36" fill="url(#oceanG)" stroke="${O}" stroke-width="4"/><path d="M-12,-20 Q4,-10 -6,8 Q10,16 14,-6" fill="#7CC66E"/><rect x="-6" y="34" width="12" height="20" fill="#9C6A43"/></g>`;
  // постер
  s += `<g transform="translate(600,140) rotate(-3)">${box(0, 0, 240, 320, '#17204A')}${stars(t, 10, 5).replace(/<circle cx="([\d.]+)" cy="([\d.]+)"/g, (m0, x, y) => `<circle cx="${(+x % 230) + 5}" cy="${(+y % 300) + 10}"`)}<g transform="translate(120,250) scale(0.32) rotate(20)">${rocket({ t, flame: 0.8 })}</g>${T(120, 300, kid ? 'ҒАРЫШ' : 'МАРС', { size: 34, fam: 'Oswald', wt: 700, fill: C.title })}</g>`;
  s += windowBox(1180, 140, 400, 330, t, winSky(sh));
  if ((sh.flags || []).includes('night')) s += `<circle cx="1480" cy="210" r="30" fill="#F6E7B0"/>`;
  // стол с компьютером
  s += box(1150, 640, 680, 30, '#9C6A43') + box(1180, 670, 26, 120, '#6B4A32') + box(1774, 670, 26, 120, '#6B4A32');
  const night = (sh.flags || []).includes('night');
  if (kid) {
    s += box(1300, 600, 300, 44, '#E6DCC0', 'rx="6"') + box(1330, 380, 240, 220, '#E6DCC0', 'rx="14"') + `<rect x="1352" y="400" width="196" height="150" rx="10" fill="${night ? '#0A2A12' : '#0E2016'}" stroke="${O}" stroke-width="4"/>`;
    for (let l = 0; l < 6; l++) s += `<rect x="1366" y="${414 + l * 22}" width="${40 + ((l * 37 + Math.floor(t * 3)) % 110)}" height="10" fill="#4AF07A" opacity="0.85"/>`;
    s += box(1320, 610, 260, 26, '#D8CDB0', 'rx="6"');
  } else {
    s += box(1310, 420, 300, 200, '#1C1C24', 'rx="10"') + `<rect x="1326" y="436" width="268" height="168" fill="${night ? '#1B2A4A' : '#24345A'}"/>` + `<circle cx="1460" cy="520" r="54" fill="url(#marsG)"/>` + box(1440, 620, 40, 22, '#2B2B33');
    s += `<g transform="translate(1720,640) scale(0.22)">${rocket({ t })}</g>`;
  }
  return s;
};
FG.kidroom = (t, sh) => {
  let s = `<ellipse cx="960" cy="1020" rx="520" ry="70" fill="#D9677E" stroke="${O}" stroke-width="${SW}"/>`;
  for (let i = 0; i < 4; i++) s += box(140 + (i % 2) * 14, 990 - i * 34, 190, 34, ['#C8553D', '#2E5E9E', '#E2B13C', '#3E8E5E'][i], 'rx="4"');
  return s;
};
NIGHT_GLOW.kidroom = (t, sh) => `<ellipse cx="1450" cy="500" rx="620" ry="480" fill="url(#glow)" opacity="${0.9 + 0.1 * Math.sin(t * 9)}"/>`;

BG.school = (t, sh) => {
  let s = `<rect width="${W}" height="${H}" fill="#F0E2C0"/><rect y="520" width="${W}" height="240" fill="#8FB8A8"/><path d="M0,520 H${W}" stroke="${O}" stroke-width="4"/>`;
  s += `<rect y="760" width="${W}" height="320" fill="#D8CDB8"/><path d="M0,760 H${W}" stroke="${O}" stroke-width="${SW}"/>`;
  for (let i = 0; i < 10; i++) s += `<path d="M${i * 220 - 60},760 L${i * 220 - 260},1080" stroke="#C4B8A0" stroke-width="4"/>`;
  for (let i = 0; i < 11; i++) { const x = 40 + i * 100; s += box(x, 290, 96, 470, i % 2 ? '#4D7CC4' : '#3E6EA8') + `<path d="M${x + 20},320 h56 M${x + 20},334 h56 M${x + 20},348 h56" stroke="#2F4A7A" stroke-width="5"/><rect x="${x + 72}" y="520" width="10" height="40" rx="4" fill="#D8DDE4" stroke="${O}" stroke-width="3"/>`; }
  s += box(260, 120, 560, 120, '#C8553D', 'rx="14"') + T(540, 205, 'МЕКТЕП', { size: 76, fam: 'Oswald', wt: 700, fill: '#FFE07A', ls: 6 });
  s += windowBox(1220, 110, 300, 300, t);
  // лестница вниз справа
  for (let k = 0; k < 7; k++) { const x = 1300 + k * 90, y = 760 + k * 50; s += `<path d="M${x},${y} H1960 V${y + 50} H${x}Z" fill="${k % 2 ? '#B9AE98' : '#CFC4AC'}" stroke="${O}" stroke-width="4"/>`; }
  s += `<path d="M1300,620 L1920,940" stroke="${O}" stroke-width="16" stroke-linecap="round"/><path d="M1300,620 L1920,940" stroke="#9C6A43" stroke-width="9" stroke-linecap="round"/>`;
  for (let k = 0; k < 5; k++) s += `<path d="M${1340 + k * 130},${640 + k * 67} V${760 + k * 65}" stroke="${O}" stroke-width="6"/>`;
  s += `<g transform="translate(1660,180)"><circle r="44" fill="#fff" stroke="${O}" stroke-width="${SW}"/><path d="M0,0 V-30 M0,0 L${f1(Math.cos(t) * 22)},${f1(Math.sin(t) * 22)}" stroke="${O}" stroke-width="5" stroke-linecap="round"/></g>`;
  return s;
};
BG.mill = (t, sh) => {
  let s = `<rect width="${W}" height="${H}" fill="#4A2E26"/>`;
  for (let row = 0; row < 14; row++) for (let c = 0; c < 15; c++) { const x = c * 140 - (row % 2) * 70, y = row * 58; s += `<rect x="${x + 4}" y="${y + 4}" width="132" height="50" rx="4" fill="${(row * 3 + c) % 5 ? '#6A3E32' : '#5A342A'}"/>`; }
  s += `<rect y="800" width="${W}" height="280" fill="#2E2420"/><path d="M0,800 H${W}" stroke="${O}" stroke-width="${SW}"/>`;
  s += `<path d="M380,0 V180 Q380,220 420,220 H900" stroke="${O}" stroke-width="44" fill="none"/><path d="M380,0 V180 Q380,220 420,220 H900" stroke="#7A808C" stroke-width="32" fill="none"/>`;
  s += `<g transform="translate(560,220)"><circle r="34" fill="#C8343A" stroke="${O}" stroke-width="5"/><path d="M-24,0 H24 M0,-24 V24" stroke="${O}" stroke-width="5"/></g>`;
  s += `<g transform="translate(760,330)"><circle r="56" fill="#F4F0E6" stroke="${O}" stroke-width="6"/><path d="M0,0 L${f1(Math.cos(-2.2 + Math.sin(t * 5) * 0.3) * 40)},${f1(Math.sin(-2.2 + Math.sin(t * 5) * 0.3) * 40)}" stroke="#C8343A" stroke-width="6" stroke-linecap="round"/><path d="M-40,20 A44,44 0 0 1 40,20" stroke="#E8453C" stroke-width="6" fill="none" opacity="0.5"/></g>`;
  // котёл
  s += `<rect x="1020" y="290" width="860" height="440" rx="200" fill="#6E7480" stroke="${O}" stroke-width="${SW + 2}"/><path d="M1060,360 Q1050,510 1070,660" stroke="#9AA0AA" stroke-width="14" fill="none" opacity="0.6"/>`;
  for (let i = 0; i < 9; i++) s += `<circle cx="${1140 + i * 80}" cy="310" r="7" fill="#4A4E58"/><circle cx="${1140 + i * 80}" cy="710" r="7" fill="#4A4E58"/>`;
  s += `<rect x="1500" y="40" width="110" height="260" fill="#5A606C" stroke="${O}" stroke-width="${SW}"/>`;
  const fl = 0.75 + 0.25 * Math.abs(Math.sin(t * 7)) * Math.abs(Math.sin(t * 3.3));
  s += `<circle cx="1210" cy="560" r="260" fill="url(#glowO)" opacity="${fl}"/><rect x="1110" y="480" width="200" height="170" rx="16" fill="#2B2B33" stroke="${O}" stroke-width="${SW}"/><rect x="1130" y="500" width="160" height="130" rx="10" fill="url(#fireR)" opacity="${fl}"/>`;
  for (let i = 0; i < 4; i++) { const ph = (t * 0.5 + i / 4) % 1; s += blob([[600 + ph * 40, 190 - ph * 200, 24 + ph * 40]], '#F4F6FA', 0.3, 0.55 * (1 - ph)); }
  s += blob([[180, 820, 90], [300, 830, 70], [80, 840, 60]], '#C9A870', 0.2);
  const r = rnd(8); for (let i = 0; i < 40; i++) { const x = (r() * W + t * (10 + r() * 20)) % W, y = (r() * 800 + Math.sin(t + i) * 20); s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(1.5 + r() * 2.5)}" fill="#F6D2A0" opacity="${(0.3 + r() * 0.4).toFixed(2)}"/>`; }
  s += `<path d="M960,0 V90" stroke="${O}" stroke-width="5"/><path d="M920,90 H1000 L980,120 H940Z" fill="#3A3A44" stroke="${O}" stroke-width="4"/><circle cx="960" cy="128" r="14" fill="#FFE9A8"/><path d="M940,130 L720,800 L1200,800 L980,130Z" fill="#FFE9A8" opacity="0.08"/>`;
  return s;
};
FG.mill = (t, sh) => `<g transform="translate(1560,900) rotate(-20)"><rect x="-8" y="-260" width="16" height="260" fill="#9C6A43" stroke="${O}" stroke-width="4"/><path d="M-40,0 L40,0 L30,80 L-30,80Z" fill="#7A808C" stroke="${O}" stroke-width="4"/></g>` + blob([[1700, 1040, 80], [1820, 1050, 90]], '#C9A870', 0.2);

BG.startup = (t, sh) => {
  const night = (sh.flags || []).includes('night'), couch = (sh.flags || []).includes('couch');
  let s = `<rect width="${W}" height="${H}" fill="#E9E1CF"/><rect y="760" width="${W}" height="320" fill="#8A92A0"/><path d="M0,760 H${W}" stroke="${O}" stroke-width="${SW}"/>`;
  s += box(90, 140, 420, 380, night ? 'url(#night)' : 'url(#day)');
  for (let i = 0; i < 5; i++) { const x = 100 + i * 82, h2 = 120 + (i * 53) % 140; s += `<rect x="${x}" y="${520 - h2}" width="70" height="${h2}" fill="${night ? '#2A3466' : '#9FB3D0'}"/>`; for (let k = 0; k < h2 / 36 - 1; k++) s += `<rect x="${x + 14}" y="${520 - h2 + 14 + k * 36}" width="14" height="12" fill="${night ? '#FFD36B' : '#E8F4FA'}" opacity="${night ? 0.8 : 0.7}"/><rect x="${x + 42}" y="${520 - h2 + 14 + k * 36}" width="14" height="12" fill="${night ? '#FFD36B' : '#E8F4FA'}" opacity="${night && k % 2 ? 0.2 : 0.7}"/>`; }
  s += `<rect x="90" y="140" width="420" height="380" fill="none" stroke="#F4EEDF" stroke-width="14"/><path d="M300,140 V520" stroke="#F4EEDF" stroke-width="12"/><rect x="83" y="133" width="434" height="394" fill="none" stroke="${O}" stroke-width="${SW}"/>`;
  if (night) s += `<circle cx="420" cy="210" r="30" fill="#F6E7B0"/>`;
  // доска
  s += box(640, 130, 640, 360, '#FBFBF8') + `<path d="M680,200 H900 M680,260 H860 M680,320 H880" stroke="#2E5E9E" stroke-width="7" stroke-linecap="round"/>`;
  s += `<g transform="translate(1080,300)"><rect x="-130" y="-120" width="260" height="220" fill="#E8F4EA" stroke="#3E8E5E" stroke-width="5"/><path d="M-130,-40 H130 M-130,40 H130 M-40,-120 V100 M50,-120 V100" stroke="#9FC9A8" stroke-width="5"/><path d="M0,-30 a24,24 0 1 1 0.1,0 M0,-6 L0,30" stroke="#E8453C" stroke-width="8" fill="#E8453C"/></g>`;
  s += T(760, 450, 'ОНЛАЙН КАРТА →', { size: 34, wt: 800, fill: '#C8343A', anc: 'start' });
  for (const [x, y, c] of [[1340, 150, '#FFE07A'], [1420, 210, '#9FE0B8'], [1350, 280, '#FFB0C0']]) s += `<rect x="${x}" y="${y}" width="70" height="60" fill="${c}" stroke="${O}" stroke-width="3" transform="rotate(${(x % 7) - 3} ${x} ${y})"/>`;
  // диван
  const cx = couch ? 960 : 1650;
  s += `<g transform="translate(${cx},780)"><rect x="-300" y="-180" width="600" height="140" rx="40" fill="#3E8E5E" stroke="${O}" stroke-width="${SW}"/><rect x="-340" y="-90" width="680" height="110" rx="30" fill="#4FA06E" stroke="${O}" stroke-width="${SW}"/><rect x="-360" y="-150" width="80" height="190" rx="30" fill="#3E8E5E" stroke="${O}" stroke-width="${SW}"/><rect x="280" y="-150" width="80" height="190" rx="30" fill="#3E8E5E" stroke="${O}" stroke-width="${SW}"/>${couch ? '' : `<rect x="-200" y="-150" width="120" height="70" rx="20" fill="#E8E2D0" stroke="${O}" stroke-width="4"/>`}</g>`;
  if (couch) s += `<rect x="700" y="690" width="200" height="60" rx="24" fill="#E8E2D0" stroke="${O}" stroke-width="4"/>`;
  return s;
};
FG.startup = (t, sh) => {
  const couch = (sh.flags || []).includes('couch');
  let s = '';
  if (couch) return `<path d="M900,760 Q1000,660 1300,700 L1330,800 Q1100,830 880,810Z" fill="#7E8FB8" stroke="${O}" stroke-width="${SW}"/><path d="M960,730 Q1100,690 1260,720" stroke="#9FB0D8" stroke-width="8" fill="none"/>`;
  s += box(-20, 860, 640, 40, '#9C6A43') + box(0, 900, 600, 200, '#7A5236');
  s += box(120, 660, 260, 200, '#E6DCC0', 'rx="12"') + `<rect x="140" y="680" width="220" height="150" rx="8" fill="#0E2016" stroke="${O}" stroke-width="4"/>`;
  for (let l = 0; l < 5; l++) s += `<rect x="154" y="${694 + l * 26}" width="${40 + ((l * 41 + Math.floor(t * 3)) % 130)}" height="12" fill="#4AF07A" opacity="0.85"/>`;
  s += `<g transform="translate(470,856) rotate(-6)"><rect x="-90" y="-26" width="180" height="26" fill="#E8C9A0" stroke="${O}" stroke-width="4"/><rect x="-80" y="-52" width="160" height="26" fill="#E8C9A0" stroke="${O}" stroke-width="4"/></g>`;
  return s;
};
NIGHT_GLOW.startup = (t, sh) => `<ellipse cx="260" cy="760" rx="420" ry="340" fill="url(#glow)"/><ellipse cx="960" cy="760" rx="420" ry="360" fill="url(#glow)" opacity="${0.9 + 0.1 * Math.sin(t * 7)}"/>`;

BG.factory = (t, sh) => {
  const sad = sh.chars.some(c => c[1] === 'sad');
  let s = `<rect width="${W}" height="${H}" fill="#C9D3DC"/>`;
  for (let i = 0; i < 8; i++) s += box(60 + i * 235, 90, 200, 150, '#DDF0FA');
  s += `<path d="M0,40 H${W}" stroke="${O}" stroke-width="10"/>`; for (let i = 0; i < 12; i++) s += `<path d="M${i * 170},40 L${i * 170 + 85},0 L${i * 170 + 170},40" stroke="#6A7380" stroke-width="6" fill="none"/>`;
  s += `<rect y="780" width="${W}" height="300" fill="#8A929E"/><path d="M0,780 H${W}" stroke="${O}" stroke-width="${SW}"/><path d="M0,850 H${W} M0,1040 H${W}" stroke="#F5C518" stroke-width="12" stroke-dasharray="60 30"/>`;
  s += box(500, 280, 920, 110, '#2E9E8F', 'rx="14"') + T(960, 357, '⚡ ЭЛЕКТРОМОБИЛЬ', { size: 66, fam: 'Oswald', wt: 700, fill: '#fff', ls: 3 });
  s += box(-20, 690, 1960, 50, '#4A4E58') + `<g>`; for (let i = 0; i < 26; i++) s += `<circle cx="${(i * 80 + (sad ? 0 : t * 60)) % 2080 - 40}" cy="715" r="14" fill="#9AA0AA" stroke="${O}" stroke-width="3"/>`; s += `</g>`;
  const cols = ['#F4F4F0', '#D9342B', '#2E9E8F', '#2B2B33'];
  for (let i = 0; i < 4; i++) { const x = ((i * 560 + (sad ? 200 : t * 60)) % 2240) - 160; s += sedan(x, 650, 0.9, cols[i]); }
  for (const [x, ph] of [[460, 0], [1480, 2]]) {
    const a1 = -50 + Math.sin(t * 1.6 + ph) * 18 * (sad ? 0 : 1), a2 = 70 + Math.sin(t * 2.1 + ph) * 25 * (sad ? 0 : 1);
    s += `<g transform="translate(${x},780)"><rect x="-60" y="-40" width="120" height="40" fill="#E8743A" stroke="${O}" stroke-width="${SW}"/><g transform="rotate(${a1})"><rect x="-22" y="-260" width="44" height="260" rx="20" fill="#F2A33A" stroke="${O}" stroke-width="${SW}"/><g transform="translate(0,-250) rotate(${a2})"><rect x="-18" y="-180" width="36" height="180" rx="16" fill="#F2A33A" stroke="${O}" stroke-width="${SW}"/><path d="M-20,-190 L20,-190 L10,-220 L-10,-220Z" fill="#4A4E58" stroke="${O}" stroke-width="3"/>${!sad && Math.sin(t * 9 + ph) > 0.3 ? `<circle cx="0" cy="-226" r="16" fill="#FFF3C4"/><path d="M0,-226 l30,-20 M0,-226 l-26,-24 M0,-226 l36,6" stroke="#FFC93C" stroke-width="4"/>` : ''}</g><circle r="22" fill="#4A4E58" stroke="${O}" stroke-width="4"/></g></g>`;
  }
  if (sad) s += `<circle cx="1820" cy="80" r="30" fill="#E8453C" stroke="${O}" stroke-width="4" opacity="${(t * 2) % 1 < 0.5 ? 1 : 0.3}"/><rect width="${W}" height="${H}" fill="#1A2238" opacity="0.25"/>`;
  return s;
};
BG.control = (t, sh, lt) => {
  const win = /орбита|айқай|жарылып/.test(sh.text);
  let s = `<rect width="${W}" height="${H}" fill="#0E1630"/><rect y="760" width="${W}" height="320" fill="#141C38"/><path d="M0,760 H${W}" stroke="${O}" stroke-width="${SW}"/>`;
  s += box(240, 60, 1440, 400, 'url(#screenB)', 'rx="12"');
  for (let i = 1; i < 8; i++) s += `<path d="M${240 + i * 110},80 V440" stroke="#1E4A7A" stroke-width="2"/>`;
  for (let i = 1; i < 5; i++) s += `<path d="M260,${60 + i * 80} H1060" stroke="#1E4A7A" stroke-width="2"/>`;
  const sec = /Тоғыз/.test(sh.text) ? 9 : /Бір минут/.test(sh.text) ? 1 : /Үш минут/.test(sh.text) ? 3 : win ? 9.5 : 0.2;
  const p = clamp((sec * 60 + lt * 6) / 600);
  let d = 'M280,420'; for (let k = 1; k <= 40; k++) { const q = k / 40 * p; d += ` L${f1(280 + q * 760)},${f1(420 - Math.sqrt(q) * 320)}`; }
  s += `<path d="M280,420 Q560,200 1040,100" stroke="#3A6A9A" stroke-width="4" stroke-dasharray="10 10" fill="none"/><path d="${d}" stroke="#4AF07A" stroke-width="7" fill="none"/><circle cx="${f1(280 + p * 760)}" cy="${f1(420 - Math.sqrt(p) * 320)}" r="12" fill="#fff"/>`;
  const sec2 = Math.floor(sec * 60 + lt); const mm = String(Math.floor(sec2 / 60)).padStart(2, '0'), ss = String(sec2 % 60).padStart(2, '0');
  s += T(1120, 150, `T+ 00:${mm}:${ss}`, { size: 50, fam: 'JetBrains Mono', wt: 400, fill: '#9FD9F2', anc: 'start' });
  s += T(1120, 240, `БИІКТІК ${Math.round(p * 330)} КМ`, { size: 44, wt: 800, fill: '#fff', anc: 'start' }) + T(1120, 310, `ЖЫЛДАМДЫҚ ${(p * 7.6).toFixed(1)} КМ/С`, { size: 44, wt: 800, fill: '#fff', anc: 'start' });
  s += win ? `<rect x="1120" y="350" width="500" height="80" rx="12" fill="#3FBF6A"/>` + T(1370, 405, 'ОРБИТА ✓', { size: 48, wt: 900, fill: '#fff' }) : T(1120, 400, '● ҰШУ ЖҮРІП ЖАТЫР', { size: 36, wt: 800, fill: (t * 2) % 1 < 0.5 ? '#FF4A3A' : '#7A2A2A', anc: 'start' });
  for (const x of [40, 1720]) { s += box(x, 120, 160, 260, '#0A1A30', 'rx="8"'); for (let k = 0; k < 6; k++) s += `<rect x="${x + 16}" y="${140 + k * 38}" width="${30 + ((k * 31 + Math.floor(t * 4)) % 100)}" height="16" fill="#4D7CC4"/>`; }
  if (win) { const r = rnd(Math.floor(t * 0)); for (let i = 0; i < 40; i++) { const x = (r() * W), y = ((r() * 1100 + lt * (200 + r() * 200)) % 1150) - 60; s += `<rect x="${f1(x)}" y="${f1(y)}" width="18" height="10" fill="${['#F5C518', '#E8453C', '#2E9E8F', '#fff'][i % 4]}" transform="rotate(${f1(lt * 200 + i * 30)} ${f1(x)} ${f1(y)})"/>`; } }
  return s;
};
FG.control = (t, sh) => {
  let s = box(-20, 830, 1960, 40, '#2A3050') + box(-20, 870, 1960, 220, '#1E2440');
  for (let i = 0; i < 7; i++) { const x = 60 + i * 280; s += box(x, 740, 200, 96, '#2B2F3C', 'rx="6"') + `<rect x="${x + 80}" y="836" width="40" height="0" />`; }
  return s;
};
BG.aul = (t, sh) => {
  let s = E.aulWide(t);
  s += E.yurt(300, 640, 1) + E.yurt(620, 610, 0.8);
  s += `<g transform="translate(1470,385)"><path d="M0,0 V40" stroke="${O}" stroke-width="8"/><g transform="rotate(-30)"><path d="M-50,-10 A60,40 0 0 0 50,-10Z" fill="#E8E8EC" stroke="${O}" stroke-width="${SW}"/><path d="M0,-12 L0,-50" stroke="${O}" stroke-width="5"/><circle cx="0" cy="-52" r="7" fill="#E8453C"/></g></g>`;
  for (let i = 0; i < 3; i++) { const ph = (t * 0.8 + i / 3) % 1; s += `<path d="M${1450 - 40 * (ph * 3)},${300 - 30 * ph * 3} a${60 * ph * 3},${60 * ph * 3} 0 0 1 ${80 * ph * 3},0" stroke="#2E9E8F" stroke-width="8" fill="none" opacity="${(1 - ph).toFixed(2)}" stroke-linecap="round"/>`; }
  for (let q = 0; q < 12; q++) { const x = ((t * 90 + q * 60) % 2400) - 300; s += sat(x, 80 + x * 0.06, 0.35, 6); }
  return s;
};
FG.aul = () => '';

BG.meeting = (t, sh) => {
  let s = `<rect width="${W}" height="${H}" fill="#6B4A32"/>`;
  for (let i = 0; i < 12; i++) s += `<rect x="${i * 170 + 10}" y="560" width="150" height="200" fill="#5A3E2A" stroke="#4A321F" stroke-width="5"/>`;
  s += `<rect y="760" width="${W}" height="320" fill="#4A2E1E"/><path d="M0,760 H${W}" stroke="${O}" stroke-width="${SW}"/>`;
  s += `<rect x="640" y="110" width="640" height="400" fill="#B9C8D8" stroke="${O}" stroke-width="${SW}"/>`;
  for (let i = 0; i < 6; i++) s += `<rect x="${660 + i * 104}" y="${300 - (i * 47) % 120}" width="80" height="${210 + (i * 47) % 120}" fill="#8A9AB0"/><path d="M${660 + i * 104},${300 - (i * 47) % 120} h80" stroke="#fff" stroke-width="10"/>`;
  const r = rnd(6); for (let i = 0; i < 40; i++) { const x = 650 + r() * 620, y = 120 + ((r() * 390 + t * (30 + r() * 30)) % 390); s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(2 + r() * 3)}" fill="#fff"/>`; }
  s += `<path d="M960,110 V510 M640,310 H1280" stroke="#E8E2D0" stroke-width="12"/><path d="M620,90 Q700,300 640,540 L560,540 Q610,300 580,90Z M1300,90 Q1220,300 1280,540 L1360,540 Q1310,300 1340,90Z" fill="#8A1F2E" stroke="${O}" stroke-width="4"/>`;
  s += `<g transform="translate(960,40)"><path d="M0,0 V30" stroke="${O}" stroke-width="5"/><path d="M-80,40 Q0,90 80,40" stroke="#D9B26A" stroke-width="10" fill="none"/>${[-70, -35, 0, 35, 70].map(x => `<circle cx="${x}" cy="${50 + Math.abs(x) * -0.2 + 10}" r="10" fill="#FFE9A8" stroke="${O}" stroke-width="3"/>`).join('')}</g>`;
  return s;
};
FG.meeting = (t, sh) => {
  let s = box(-20, 850, 1960, 40, '#5A3A26') + box(-20, 890, 1960, 200, '#4A2E1E');
  for (const x of [380, 860, 1500]) s += `<ellipse cx="${x}" cy="852" rx="50" ry="10" fill="#fff" stroke="${O}" stroke-width="3"/><path d="M${x - 28},810 L${x + 28},810 L${x + 22},850 L${x - 22},850Z" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M${x + 26},820 q20,4 6,20" stroke="${O}" stroke-width="4" fill="none"/>`;
  s += `<g transform="translate(1180,846) scale(0.3)">${rocket({ t })}</g>` + `<g transform="rotate(-5 620 850)">${box(560, 830, 160, 22, '#fff')}</g>`;
  return s;
};
BG.plane = (t, sh) => {
  let s = `<rect width="${W}" height="${H}" fill="#E8E6E0"/><path d="M0,0 H${W} V190 Q960,260 0,190Z" fill="#C9CBD2" stroke="${O}" stroke-width="${SW}"/>`;
  for (let i = 0; i < 6; i++) s += `<path d="M${i * 340 + 40},196 V120" stroke="#9AA0AA" stroke-width="4"/>`;
  for (let i = 0; i < 4; i++) {
    const x = 210 + i * 500;
    s += `<g><clipPath id="pw${i}"><rect x="${x - 90}" y="270" width="180" height="230" rx="80"/></clipPath><rect x="${x - 90}" y="270" width="180" height="230" rx="80" fill="url(#day)"/><g clip-path="url(#pw${i})">${cloud(x - 60 + ((t * 160 + i * 90) % 300) * -1 + 150, 360, 0.6)}${cloud(x + 40 - ((t * 220 + i * 50) % 340) + 170, 450, 0.5)}</g><rect x="${x - 90}" y="270" width="180" height="230" rx="80" fill="none" stroke="#F4F4F0" stroke-width="16"/><rect x="${x - 98}" y="262" width="196" height="246" rx="88" fill="none" stroke="${O}" stroke-width="${SW}"/></g>`;
  }
  s += `<rect y="790" width="${W}" height="290" fill="#5A6478"/><path d="M0,790 H${W}" stroke="${O}" stroke-width="${SW}"/>`;
  for (const x of [360, 960, 1560]) s += `<g transform="translate(${x},0)"><path d="M-150,880 L-140,420 Q-140,360 -80,360 L80,360 Q140,360 140,420 L150,880Z" fill="#3E5A9A" stroke="${O}" stroke-width="${SW}"/><rect x="-100" y="330" width="200" height="90" rx="30" fill="#4D6CB0" stroke="${O}" stroke-width="${SW}"/><rect x="-80" y="340" width="160" height="34" rx="12" fill="#F4F4F0" stroke="${O}" stroke-width="3"/></g>`;
  return s;
};
FG.plane = () => `<path d="M-20,1000 H1940 V1100 H-20Z" fill="#4A5670" stroke="${O}" stroke-width="${SW}"/>`;

LAYOUT.stage = [[520]];
BG.stage = (t, sh, lt) => {
  const flags = sh.flags || [];
  let s = `<rect width="${W}" height="${H}" fill="#0C0E1A"/>`;
  s += box(300, 70, 1320, 470, '#101830', 'rx="10"') + `<linearGradient id="led" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2A3A8A"/><stop offset="1" stop-color="#7A2A8A"/></linearGradient><rect x="320" y="90" width="1280" height="430" fill="url(#led)"/>`;
  s += T(960, 470, 'ПИКАП', { size: 120, fam: 'Oswald', wt: 700, fill: '#fff', op: 0.9, ls: 20 });
  for (let y = 90; y < 520; y += 8) s += `<path d="M320,${y} H1600" stroke="#000" stroke-width="2" opacity="0.18"/>`;
  s += `<rect y="760" width="${W}" height="320" fill="#1A1E2E"/><path d="M0,760 H${W}" stroke="${O}" stroke-width="${SW}"/>`;
  for (const [x, a] of [[200, 10], [1720, -10], [960, 0]]) s += `<path d="M${x},0 L${x + a * 20 - 260},1000 L${x + a * 20 + 260},1000Z" fill="url(#spot)" opacity="${0.35 + 0.08 * Math.sin(t * 1.5 + x)}"/>`;
  // пикап
  const TR = `<g transform="translate(1440,620)">
    <ellipse cx="0" cy="200" rx="420" ry="40" fill="#000" opacity="0.4"/>
    <path d="M-400,150 L-390,40 L-120,-110 L60,-104 L390,30 L400,150Z" fill="url(#steelG)" stroke="${O}" stroke-width="${SW + 1}" stroke-linejoin="round"/>
    <path d="M-110,-96 L50,-92 L210,-26 L-180,-26Z" fill="#1E2436" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M-400,80 H400" stroke="#8A929E" stroke-width="4"/><path d="M-30,-26 V140" stroke="#8A929E" stroke-width="4"/>
    <circle cx="-250" cy="150" r="76" fill="#1C1C24" stroke="${O}" stroke-width="${SW}"/><circle cx="250" cy="150" r="76" fill="#1C1C24" stroke="${O}" stroke-width="${SW}"/><circle cx="-250" cy="150" r="34" fill="#8A929E"/><circle cx="250" cy="150" r="34" fill="#8A929E"/>
    <path d="M-390,40 L-300,36" stroke="#FFF3C4" stroke-width="10"/></g>`;
  s += TR;
  if (flags.includes('throw')) {
    s += personSpec(adultSpec(4, 'office'), 420, 600, 1, 'smirk', t, 2, false, 'point');
    const D = dur(sh), k = clamp((lt - 0.3) / Math.max(0.6, D - 0.5));
    const bx = lerp(560, 1450, k), by = 560 - Math.sin(k * Math.PI) * 260 + k * 20;
    s += `<circle cx="${f1(bx)}" cy="${f1(by)}" r="30" fill="url(#steelG)" stroke="${O}" stroke-width="${SW}"/><path d="M${f1(bx - 40)},${f1(by + 6)} h-60 M${f1(bx - 40)},${f1(by + 22)} h-40" stroke="#fff" stroke-width="6" opacity="${k > 0 && k < 1 ? 0.7 : 0}" stroke-linecap="round"/>`;
  }
  if (flags.includes('crack')) {
    const k = clamp((lt - 0.15) / 0.3), cx = 1420, cy = 570;
    const cr = ['M0,0 L40,-30 L90,-40', 'M0,0 L-50,-20 L-110,-34', 'M0,0 L30,40 L70,60', 'M0,0 L-30,36 L-60,44', 'M0,0 L10,-50', 'M40,-30 L60,-60', 'M-50,-20 L-70,10', 'M30,40 L80,24'];
    s += `<g transform="translate(${cx},${cy})">` + cr.map(d => `<path d="${d}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${(1 - k).toFixed(3)}" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`).join('') + (k > 0 ? `<circle r="${f1(14 * k)}" fill="#fff" opacity="0.8"/>` : '') + '</g>';
    const bk = clamp((lt - 0.15) / 1.2); s += `<circle cx="${f1(cx - 40 - bk * 300)}" cy="${f1(cy + 20 + bk * bk * 300)}" r="30" fill="url(#steelG)" stroke="${O}" stroke-width="${SW}"/>`;
  }
  return s;
};
FOCUS.stage = (sh, fr) => (sh.flags || []).includes('crack') && fr === 'c' ? [1400, 600] : (sh.flags || []).includes('throw') ? [960, 560] : null;

// ================= UI =================
HOOK.titleArt = (sh, t, lt) => {
  const k = ease.outCubic(clamp((t - sh.run0) / 1.6));
  let s = marsBall(300, 250, 150, t);
  s += `<path d="M1500,1120 Q1470,${f1(900 - k * 300)} ${f1(1500 + k * 40)},${f1(760 - k * 380)}" stroke="#fff" stroke-width="26" stroke-linecap="round" fill="none" opacity="0.25"/>`;
  s += rocket({ x: 1500 + k * 40, y: 1080 - k * 380, s: 0.95, rot: 8, t, flame: 1.4 });
  s += blob([[1380, 1090, 110], [1560, 1100, 120], [1700, 1080, 90]], '#3A4A7A', 0.12, 0.9);
  s += person('h', 960, 500, 1.5, 'smirk', t, 1, false, 'point', 'tee');
  return s;
};
UI.globe = (sh, t, lt) => {
  const name = sh.args[0];
  const P = { 'ОҢТҮСТІК АФРИКА': [-26, 28], 'КАНАДА': [52, -100], 'РЕСЕЙ': [55.7, 37.6] }[name] || [0, 0];
  const k = ease.outCubic(clamp(lt / 0.9));
  let s = navyPanel(t);
  const pinFn = (x, y) => { const pk = ease.outBack(clamp((lt - 0.8) / 0.3)); if (pk <= 0) return ''; return `<g transform="translate(${f1(x)},${f1(y - (1 - pk) * 160)})"><ellipse cx="0" cy="4" rx="20" ry="7" fill="#000" opacity="0.3"/><path d="M0,0 Q-40,-50 -40,-80 A40,40 0 1 1 40,-80 Q40,-50 0,0Z" fill="#E8453C" stroke="${O}" stroke-width="6"/><circle cx="0" cy="-82" r="15" fill="#fff"/></g>`; };
  s += globe(960, 500, 360, P[1] - 70 * (1 - k), P[0] * 0.55, { clouds: true, t, seed: 6, pin: P, pinFn });
  if (name !== 'ОҢТҮСТІК АФРИКА') { const pk = clamp((lt - 0.1) / 0.8); if (pk < 1) s += `<g transform="translate(${f1(lerp(-120, 960, ease.outCubic(pk)))},${f1(lerp(200, 380, pk))}) rotate(14) scale(1.1)"><path d="M-60,0 L50,-8 Q70,0 50,8Z M-10,-4 L-30,-50 L-10,-50 L20,-4Z M-10,4 L-30,50 L-10,50 L20,4Z M-54,-2 L-66,-24 L-56,-24 L-44,-2Z" fill="#F4F4F0" stroke="${O}" stroke-width="4" stroke-linejoin="round"/></g>`; }
  const tk = ease.outBack(clamp((lt - 0.95) / fr(5)));
  if (tk > 0) s += `<g transform="translate(960,960) scale(${lerp(0.2, 1, tk).toFixed(3)})"><rect x="-430" y="-72" width="860" height="124" rx="18" fill="${C.plaque}" stroke="${C.plaqueStroke}" stroke-width="4"/>${T(0, 18, name, { size: 74, fam: 'Oswald', wt: 700, fill: C.title, ls: 3 })}</g>`;
  return s;
};
UI.retro = (sh, t, lt) => {
  let s = `<rect width="${W}" height="${H}" fill="#1E2546"/><rect y="840" width="${W}" height="240" fill="#3A2E2A"/><path d="M0,840 H${W}" stroke="${O}" stroke-width="${SW}"/>`;
  s += `<ellipse cx="960" cy="470" rx="760" ry="460" fill="#4AF07A" opacity="0.08"/>`;
  s += box(360, 60, 1200, 780, '#E6DCC0', 'rx="40"') + `<rect x="420" y="110" width="1080" height="640" rx="30" fill="#061208" stroke="${O}" stroke-width="6"/>`;
  s += `<g><clipPath id="crt"><rect x="430" y="120" width="1060" height="620" rx="26"/></clipPath><g clip-path="url(#crt)">`;
  s += T(960, 300, 'BLASTAR', { size: 84, fam: 'Oswald', wt: 700, fill: '#4AF07A', ls: 14 });
  s += T(480, 170, 'SCORE ' + String(Math.min(500, Math.floor(lt * 160)) * 10).padStart(6, '0'), { size: 30, fam: 'JetBrains Mono', wt: 400, fill: '#4AF07A', anc: 'start' });
  const ax = Math.sin(lt * 1.6) * 120;
  for (let row = 0; row < 3; row++) for (let c = 0; c < 8; c++) { const alive = (row * 8 + c + Math.floor(lt * 3)) % 7 !== 0; if (alive) s += `<g transform="translate(${f1(640 + c * 92 + ax)},${380 + row * 64})" fill="#4AF07A"><rect x="-22" y="-14" width="44" height="22"/><rect x="-30" y="-4" width="10" height="20"/><rect x="20" y="-4" width="10" height="20"/><rect x="-10" y="-26" width="8" height="12"/><rect x="2" y="-26" width="8" height="12"/></g>`; }
  const px = 960 + Math.sin(lt * 2.3) * 300;
  s += `<path d="M${f1(px)},620 l-40,50 h80Z" fill="#7FE0FF"/>`;
  for (let b = 0; b < 4; b++) { const by = 610 - ((lt * 900 + b * 120) % 480); s += `<rect x="${f1(px - 3 + Math.sin(b) * 0)}" y="${f1(by)}" width="6" height="24" fill="#FFE07A"/>`; }
  for (let y = 120; y < 740; y += 6) s += `<path d="M430,${y} H1490" stroke="#000" stroke-width="2" opacity="0.35"/>`;
  s += `</g></g><path d="M470,140 Q700,120 820,130" stroke="#fff" stroke-width="10" opacity="0.12" fill="none"/>`;
  s += box(660, 840, 600, 30, '#D8CDB0', 'rx="6"') + box(520, 900, 880, 120, '#E6DCC0', 'rx="14"');
  for (let k = 0; k < 3; k++) for (let c = 0; c < 14; c++) s += `<rect x="${550 + c * 60}" y="${915 + k * 34}" width="50" height="26" rx="5" fill="#F4EEDC" stroke="${O}" stroke-width="2.5"/>`;
  return s;
};
UI.icons = (sh, t, lt) => {
  let s = navyPanel(t);
  const labels = sh.args, keys = ['интернет', 'ғарыш', 'таза'];
  const times = labels.map((_, i) => { const w = (sh.w || []).find(q => q[1].toLowerCase().startsWith(keys[i])); return w ? w[0] - 0.1 : 0.4 + i * 0.8; });
  s += person('h', 960, 860, 1.05, 'smirk', t, 4, false, 'think', 'teen');
  for (let q = 0; q < 3; q++) s += `<circle cx="${1080 + q * 40}" cy="${700 - q * 60}" r="${10 + q * 6}" fill="#fff" stroke="${O}" stroke-width="4" opacity="${lt > 0.2 + q * 0.1 ? 1 : 0}"/>`;
  const art = [
    `<circle r="92" fill="#7FC8FF" stroke="${O}" stroke-width="6"/><ellipse rx="40" ry="92" fill="none" stroke="${O}" stroke-width="5"/><path d="M-92,0 H92 M-80,-46 H80 M-80,46 H80" stroke="${O}" stroke-width="5"/>`,
    `<g transform="translate(0,90) scale(0.27) rotate(20)">${rocket({ t, flame: 1 })}</g>`,
    `<circle cx="-30" cy="-30" r="44" fill="#FFD25A" stroke="${O}" stroke-width="5"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M${f1(-30 + Math.cos(i * 0.785) * 56)},${f1(-30 + Math.sin(i * 0.785) * 56)} L${f1(-30 + Math.cos(i * 0.785) * 74)},${f1(-30 + Math.sin(i * 0.785) * 74)}" stroke="#F5A623" stroke-width="8" stroke-linecap="round"/>`).join('')}<path d="M-20,40 L90,20 L100,80 L-10,100Z" fill="#2E5E9E" stroke="${O}" stroke-width="5"/><path d="M15,34 L30,94 M50,27 L65,87 M-15,70 L95,50" stroke="#9FD9F2" stroke-width="3"/>`];
  const cols = ['#2E5E9E', '#5E3FA0', '#2E8E5E'];
  labels.forEach((lab, i) => {
    const k = ease.outBack(clamp((lt - times[i]) / fr(5))); if (k <= 0) return;
    const x = 420 + i * 540;
    s += `<g transform="translate(${x},330) scale(${lerp(0.3, 1, k).toFixed(3)}) rotate(${(i - 1) * 3})"><circle r="170" fill="${cols[i]}" stroke="${O}" stroke-width="8"/><circle r="150" fill="none" stroke="#fff" stroke-width="4" opacity="0.3"/>${art[i]}</g>`;
    s += T(x, 570, lab, { size: 58, wt: 900, fill: C.pop, stroke: O, sw: 7, op: k > 0.5 ? 1 : 0 });
  });
  return s;
};
UI.date = (sh, t, lt) => {
  const txt = sh.args[0], full = /\./.test(txt);
  let s = navyPanel(t);
  const k = ease.outBack(clamp(lt / 0.35)), y = lerp(-500, 540, k);
  s += `<g transform="translate(960,${f1(y)}) rotate(-3)"><rect x="-330" y="-380" width="660" height="760" rx="24" fill="#fff" stroke="${O}" stroke-width="8"/><rect x="-330" y="-380" width="660" height="170" rx="24" fill="#D9342B" stroke="${O}" stroke-width="8"/>`;
  for (let i = 0; i < 6; i++) s += `<circle cx="${-250 + i * 100}" cy="-380" r="16" fill="#9A9AA6" stroke="${O}" stroke-width="4"/>`;
  if (full) { const [d, m, yr] = txt.split('.'); s += T(0, -270, 'ҚЫРКҮЙЕК', { size: 66, wt: 900, fill: '#fff' }) + T(0, 130, d, { size: 380, fam: 'Oswald', wt: 700, fill: '#1C1C24' }) + T(0, 300, yr, { size: 90, wt: 900, fill: '#D9342B' }); }
  else s += T(0, -270, 'ЖЫЛ', { size: 70, wt: 900, fill: '#fff' }) + T(0, 140, txt, { size: 250, fam: 'Oswald', wt: 700, fill: '#1C1C24' });
  return s + '</g>';
};
UI.count = (sh, t, lt) => {
  const d = sh.args[0];
  let s = `<rect width="${W}" height="${H}" fill="#06101F"/>`;
  for (let x = 0; x < W; x += 80) s += `<path d="M${x},0 V${H}" stroke="#0E2440" stroke-width="2"/>`;
  for (let y = 0; y < H; y += 80) s += `<path d="M0,${y} H${W}" stroke="#0E2440" stroke-width="2"/>`;
  const k = clamp(lt / 0.5), pulse = 1 + 0.18 * (1 - ease.outCubic(k));
  s += `<circle cx="960" cy="540" r="${f1(340 + k * 220)}" fill="none" stroke="#FF4A3A" stroke-width="10" opacity="${(0.6 * (1 - k)).toFixed(2)}"/>`;
  s += `<g transform="translate(960,540) scale(${pulse.toFixed(3)})"><circle r="330" fill="#0A1A30" stroke="#24345A" stroke-width="18"/><circle r="330" fill="none" stroke="#FF4A3A" stroke-width="18" pathLength="1" stroke-dasharray="${(+d / 3).toFixed(3)} 1" transform="rotate(-90)"/>${T(0, 170, d, { size: 480, fam: 'Oswald', wt: 700, fill: '#fff', stroke: '#FF4A3A', sw: 6 })}</g>`;
  s += T(960, 130, 'ҰШЫРУҒА ДЕЙІН', { size: 56, wt: 900, fill: '#9FD9F2', ls: 4 });
  return s;
};
UI.house = (sh, t, lt) => {
  let s = `<rect width="${W}" height="${H}" fill="url(#day)"/>${cloud(400 + t * 6, 150, 1)}${cloud(1500 + t * 4, 120, 0.8)}<rect y="760" width="${W}" height="320" fill="#7CC66E"/><path d="M0,760 H${W}" stroke="${O}" stroke-width="${SW}"/>`;
  const house = (x, y, s2, col, roof) => `<g transform="translate(${x},${y}) scale(${s2})">${box(-220, -220, 440, 220, col)}<path d="M-250,-220 L0,-370 L250,-220Z" fill="${roof}" stroke="${O}" stroke-width="${SW}" stroke-linejoin="round"/>${box(-170, -170, 100, 90, '#8EC6E0')}${box(70, -170, 100, 90, '#8EC6E0')}${box(-40, -120, 80, 120, '#9C6A43')}</g>`;
  s += house(330, 800, 0.8, '#E8D8B8', '#C8553D') + house(1590, 800, 0.8, '#D8E4EC', '#3E6EA8');
  s += `<g transform="translate(960,800)">${box(-330, -300, 660, 300, '#F4F4F0')}${box(-260, -420, 420, 120, '#F4F4F0')}<rect x="-300" y="-260" width="260" height="200" fill="#8EC6E0" stroke="${O}" stroke-width="4"/><rect x="40" y="-260" width="250" height="200" fill="#8EC6E0" stroke="${O}" stroke-width="4"/><rect x="-220" y="-400" width="300" height="80" fill="#8EC6E0" stroke="${O}" stroke-width="4"/>${box(-40, -130, 80, 130, '#5A3A26')}<path d="M-360,-300 H360 M-290,-420 H190" stroke="${O}" stroke-width="10"/></g>`;
  const signs = [[330, 0.25], [960, 0.75], [1590, 1.25]];
  for (const [x, tin] of signs) {
    const k = ease.outBack(clamp((lt - tin) / fr(5))); if (k <= 0) continue;
    s += `<g transform="translate(${x + 200 * (x === 960 ? 1.3 : 0.9)},900)"><rect x="-6" y="-120" width="12" height="150" fill="#9C6A43" stroke="${O}" stroke-width="3"/><g transform="translate(0,-130) rotate(${-6 + (x % 5)}) scale(${lerp(0.3, 1, k).toFixed(3)})"><rect x="-150" y="-50" width="300" height="100" rx="10" fill="#fff" stroke="#D9342B" stroke-width="10"/>${T(0, 18, 'САТЫЛДЫ', { size: 50, wt: 900, fill: '#D9342B' })}</g></g>`;
  }
  return s;
};
UI.grid = (sh, t, lt) => {
  let s = navyPanel(t);
  s += `<g transform="rotate(-2 800 540)">${box(300, 90, 980, 920, '#FBFBF8', 'rx="24"')}<rect x="300" y="90" width="980" height="120" rx="24" fill="#2E5E9E" stroke="${O}" stroke-width="${SW}"/>${T(790, 172, 'КҮН ЖОСПАРЫ', { size: 58, wt: 900, fill: '#fff' })}`;
  s += `<clipPath id="gr"><rect x="310" y="215" width="960" height="780"/></clipPath><g clip-path="url(#gr)">`;
  const tasks = ['РАКЕТА', 'ЗАУЫТ', 'КЕЗДЕСУ', 'ИНЖЕНЕРЛЕР', 'ТЕСТ', 'ПОЧТА', 'СҰХБАТ', 'ДИЗАЙН', 'СПУТНИК', 'БАТАРЕЯ', 'ҚОЗҒАЛТҚЫШ', 'ЖОСПАР'];
  const cols = ['#FFB0C0', '#9FE0B8', '#FFE07A', '#9FD9F2', '#C9A7FF', '#FFC48A'];
  const scroll = Math.max(0, lt - 0.6) * 140, shown = Math.floor(lt / 0.09);
  for (let i = 0; i < 24; i++) {
    const y = 240 + i * 74 - scroll; if (y < 150 || y > 1040) continue;
    const mm = 9 * 60 + i * 5, lab = `${String(Math.floor(mm / 60)).padStart(2, '0')}:${String(mm % 60).padStart(2, '0')}`;
    s += T(340, y + 44, lab, { size: 34, fam: 'JetBrains Mono', wt: 400, fill: '#5A6488', anc: 'start' }) + `<path d="M330,${y + 66} H1250" stroke="#E0E0E8" stroke-width="2"/>`;
    if (i < shown) s += `<rect x="480" y="${y + 6}" width="${740 - (i % 3) * 60}" height="56" rx="10" fill="${cols[i % 6]}" stroke="${O}" stroke-width="3"/>` + T(506, y + 46, tasks[i % tasks.length], { size: 32, wt: 800, fill: '#1C1C24', anc: 'start' });
  }
  s += `</g></g>`;
  const a = lt * 8;
  s += `<g transform="translate(1600,480)"><circle r="200" fill="#fff" stroke="${O}" stroke-width="10"/>${Array.from({ length: 12 }, (_, i) => `<path d="M${f1(Math.cos(i * 0.5236) * 170)},${f1(Math.sin(i * 0.5236) * 170)} L${f1(Math.cos(i * 0.5236) * 186)},${f1(Math.sin(i * 0.5236) * 186)}" stroke="${O}" stroke-width="6"/>`).join('')}<path d="M0,0 L${f1(Math.cos(a / 12 - 1.57) * 100)},${f1(Math.sin(a / 12 - 1.57) * 100)}" stroke="${O}" stroke-width="12" stroke-linecap="round"/><path d="M0,0 L${f1(Math.cos(a - 1.57) * 150)},${f1(Math.sin(a - 1.57) * 150)}" stroke="#E8453C" stroke-width="8" stroke-linecap="round"/><circle r="14" fill="${O}"/></g>`;
  s += `<g transform="translate(1600,800) rotate(-4)">${T(0, 0, sh.args[0], { size: 96, wt: 900, fill: C.pop, stroke: O, sw: 10 })}</g>`;
  return s;
};
UI.car = (sh, t, lt) => {
  const m = sh.args[0];
  if (m === 'buy') {
    let s = `<linearGradient id="show" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1E2238"/><stop offset="1" stop-color="#3A4060"/></linearGradient><rect width="${W}" height="${H}" fill="url(#show)"/>`;
    for (const x of [500, 1300]) s += `<path d="M${x},0 L${x - 300},900 L${x + 300},900Z" fill="url(#spot)" opacity="0.5"/>`;
    s += `<rect y="760" width="${W}" height="320" fill="#4A5068"/><path d="M0,760 H${W}" stroke="${O}" stroke-width="${SW}"/><ellipse cx="1180" cy="860" rx="520" ry="70" fill="#5A6080" stroke="${O}" stroke-width="${SW}"/>`;
    s += supercar(1180, 790, 1.15, '#C9CED8') + `<g opacity="0.25" transform="translate(0,1700) scale(1,-1)">${supercar(1180, 790, 1.15, '#C9CED8')}</g>`;
    const hc = sh.chars.find(c => c[0] === 'h') || ['h', 'happy', '', ''];
    s += person('h', 400, 600, 1, hc[1], t, 3, false, 'up', hc[3]);
    s += `<g transform="translate(${400 + 124},${500 + Math.sin(t * 7) * 6}) rotate(${Math.sin(t * 5) * 15})"><rect x="-22" y="-14" width="44" height="60" rx="12" fill="#2B2B33" stroke="${O}" stroke-width="4"/><circle cx="0" cy="-30" r="16" fill="none" stroke="#D8DDE4" stroke-width="6"/></g>`;
    s += `<g transform="translate(1480,610) rotate(8)"><path d="M0,-120 V-40" stroke="${O}" stroke-width="4"/><rect x="-120" y="-40" width="240" height="80" rx="12" fill="#F5C518" stroke="${O}" stroke-width="5"/>${T(0, 16, '$1 000 000', { size: 40, wt: 900, fill: '#1C1C24' })}</g>`;
    const r = rnd(4); for (let i = 0; i < 40; i++) { const x = r() * W, y = ((r() * 1100 + lt * (180 + r() * 160)) % 1150) - 60; s += `<rect x="${f1(x)}" y="${f1(y)}" width="16" height="9" fill="${['#F5C518', '#E8453C', '#2E9E8F', '#fff'][i % 4]}" transform="rotate(${f1(lt * 220 + i * 30)} ${f1(x)} ${f1(y)})"/>`; }
    return s;
  }
  // crash
  let s = `<rect width="${W}" height="${H}" fill="url(#day)"/>${cloud(300 + t * 6, 140, 1)}`;
  s += `<path d="M0,600 Q500,560 960,590 Q1400,620 1920,570 L1920,760 L0,760Z" fill="#8FC77E" stroke="${O}" stroke-width="${SW}"/>`;
  for (let i = 0; i < 6; i++) s += `<g transform="translate(${120 + i * 340},620)">${box(-10, -60, 20, 70, '#8A5A3A')}<circle cx="0" cy="-90" r="56" fill="#5BAA5E" stroke="${O}" stroke-width="${SW}"/></g>`;
  s += `<rect y="760" width="${W}" height="320" fill="#5E5E68"/><path d="M0,760 H${W}" stroke="${O}" stroke-width="${SW}"/>`;
  for (let i = 0; i < 8; i++) s += `<rect x="${i * 280 - 40}" y="905" width="140" height="14" fill="#F4F4EC"/>`;
  s += `<path d="M120,880 Q500,870 760,820" stroke="#2A2A30" stroke-width="16" fill="none" opacity="0.7"/><path d="M140,940 Q520,930 780,860" stroke="#2A2A30" stroke-width="16" fill="none" opacity="0.7"/>`;
  const k = clamp(lt / 1.2), x = lerp(700, 1260, k), y = 760 - Math.sin(k * Math.PI) * 300, rot = k * 250;
  for (let i = 0; i < 6; i++) { const q = clamp(k - i * 0.08); if (q <= 0) continue; s += blob([[lerp(700, 1260, q), 760 - Math.sin(q * Math.PI) * 300 + 30, 30 + i * 6]], '#9A9AA6', 0.2, 0.6 * (1 - i / 7)); }
  s += supercar(x, y, 0.95, '#C9CED8', rot);
  if (k > 0.9) s += explosion(1300, 820, lt - 1.08, 21, 160);
  return s;
};
// телефон (переопределение: звонок, билет, банк)
UI.phone = (sh, t, lt) => {
  const txt = sh.args[0], parts = txt.split(' · ');
  const call = /ҚОҢЫРАУ/.test(txt), ticket = /МАРС/.test(txt);
  const bad = /ҚАЛДЫҒЫ/.test(txt), money = /ТӨЛЕМ|PAYPAL/.test(txt), msg = /ДОСЫМ/.test(txt);
  let s = `<rect width="${W}" height="${H}" fill="#24304F"/>` + rays(t, 0.06) + stars(t, 30, 11);
  const vib = (sh.sfx || []).some(x => x === 'buzz' || x === 'ring') ? Math.sin(lt * 70) * 7 : 0;
  if (call || ticket) for (let i = 0; i < 3; i++) { const ph = (lt * 0.9 + i / 3) % 1; s += `<circle cx="960" cy="560" r="${f1(300 + ph * 400)}" fill="none" stroke="#fff" stroke-width="6" opacity="${(0.35 * (1 - ph)).toFixed(2)}"/>`; }
  s += `<g transform="translate(${f1(960 + vib)},560) rotate(-4)">`;
  s += `<path d="M-180,330 Q-260,380 -240,560 L240,560 Q260,380 180,330Z" fill="${C.skin}" stroke="${O}" stroke-width="${SW}"/>`;
  s += `<rect x="-250" y="-470" width="500" height="900" rx="60" fill="#1C1C24" stroke="${O}" stroke-width="${SW}"/><rect x="-224" y="-440" width="448" height="840" rx="40" fill="url(#screenG)"/>`;
  s += T(-180, -395, call ? '23:58' : '07:00', { size: 28, wt: 700, fill: '#fff', anc: 'start' }) + `<rect x="130" y="-418" width="50" height="24" rx="6" fill="none" stroke="#fff" stroke-width="3"/><rect x="134" y="-414" width="${bad ? 10 : 34}" height="16" fill="${bad ? '#E8453C' : '#7BC47F'}"/>`;
  if (call) {
    const k = ease.outBack(clamp(lt / 0.3));
    s += `<g transform="translate(0,-170) scale(${lerp(0.3, 1, k).toFixed(3)})"><circle r="120" fill="#2E5E9E" stroke="#fff" stroke-width="8"/>${T(0, 22, 'НАСА', { size: 62, wt: 900, fill: '#fff' })}</g>`;
    s += T(0, 40, parts[0], { size: 72, wt: 900, fill: '#fff' }) + T(0, 100, 'кіріс қоңырау...', { size: 34, wt: 700, fill: '#9FB3E0' });
    const wig = Math.sin(lt * 20) * 6;
    s += `<g transform="translate(-110,290)"><circle r="62" fill="#E8453C" stroke="${O}" stroke-width="5"/><path d="M-30,6 Q0,-16 30,6" stroke="#fff" stroke-width="12" stroke-linecap="round" fill="none"/></g><g transform="translate(110,290) rotate(${f1(wig)})"><circle r="62" fill="#3FBF6A" stroke="${O}" stroke-width="5"/><path d="M-26,-10 Q-30,30 10,34 L22,22 L8,8 L0,14 Q-12,4 -10,-6 L-4,-12 L-14,-26Z" fill="#fff"/></g>`;
  } else {
    const nT = clamp(lt / 0.25), y = lerp(-520, -300, ease.outBack(nT));
    const acc = bad ? '#E8453C' : money ? '#3FBF6A' : ticket ? '#E8743A' : '#4D7CC4';
    const app = bad ? 'БАНК' : money ? 'ТӨЛЕМ' : ticket ? 'МАРС-1' : 'ХАБАРЛАМА';
    const head = ticket ? 'БИЛЕТ ДАЙЫН' : parts[0], sub = ticket ? parts.slice(1).join(' · ') : parts.slice(1).join(' · ');
    const hl = wrap(head, 12);
    s += `<g transform="translate(0,${f1(y)})"><rect x="-205" y="-60" width="410" height="${sub ? 380 : 270}" rx="26" fill="#F4F4F8" stroke="${O}" stroke-width="4"/>
      <rect x="-180" y="-38" width="56" height="56" rx="14" fill="${acc}"/>${T(-152, 2, bad ? '!' : money ? '$' : ticket ? '➚' : '…', { size: 34, fill: '#fff' })}
      ${T(-108, -2, app, { size: 24, wt: 800, fill: '#6A6A78', anc: 'start' })}`;
    s += lines(-180, 74, hl, 34, 1.25, { wt: 900, fill: money ? '#2F9E55' : bad ? '#C8343A' : '#1C1C24', anc: 'start' });
    if (sub) s += lines(-180, 74 + hl.length * 43 + 16, wrap(sub, 18), 30, 1.22, { wt: 700, fill: '#3A3A48', anc: 'start' });
    s += '</g>';
    if (ticket) { const k = ease.outBack(clamp((lt - 0.5) / fr(6))); if (k > 0) s += `<g transform="translate(30,250) scale(${(lerp(0.3, 1, k) * 0.9).toFixed(3)}) rotate(-3)"><rect x="-200" y="-90" width="400" height="180" rx="18" fill="#FFE07A" stroke="${O}" stroke-width="5"/><path d="M80,-90 V90" stroke="${O}" stroke-width="4" stroke-dasharray="10 8"/>${T(-60, -20, 'ЖЕР → МАРС', { size: 38, wt: 900, fill: '#1C1C24' })}${T(-60, 40, 'ҚАЙТУ: ЖОҚ', { size: 34, wt: 900, fill: '#D9342B' })}<g transform="translate(140,40) scale(0.12) rotate(30)">${rocket({ t, flame: 1 })}</g></g>`; }
  }
  s += `<path d="M-250,330 Q-300,260 -210,230 L-180,250 Q-230,290 -200,340Z" fill="${C.skin}" stroke="${O}" stroke-width="${SW}"/></g>`;
  return s;
};
// ноутбук: сайт / таблица
UI.laptop = ((orig) => (sh, t, lt) => {
  const txt = sh.args[0];
  if (!/САЙТ|xls/.test(txt)) return orig(sh, t, lt);
  const bgf = BG[sh.prevLoc] || BG.startup;
  let s = bgf(t, Object.assign({}, sh, { chars: [], flags: [] }), lt) + `<rect width="${W}" height="${H}" fill="#000" opacity="0.4"/>`;
  s += `<g transform="translate(960,560)"><rect x="-620" y="-420" width="1240" height="760" rx="30" fill="#A9B0C0" stroke="${O}" stroke-width="${SW}"/><rect x="-590" y="-390" width="1180" height="700" rx="10" fill="#F4F4F8"/><path d="M-700,340 L700,340 L760,420 L-760,420Z" fill="#8A92A6" stroke="${O}" stroke-width="${SW}"/>`;
  s += `<rect x="-590" y="-390" width="1180" height="64" fill="#DADDE6"/><circle cx="-555" cy="-358" r="10" fill="#E8453C"/><circle cx="-525" cy="-358" r="10" fill="#F5C518"/><circle cx="-495" cy="-358" r="10" fill="#3FBF6A"/>`;
  if (/САЙТ/.test(txt)) {
    s += `<rect x="-450" y="-378" width="700" height="40" rx="20" fill="#fff" stroke="#B9C0CA" stroke-width="2"/>` + T(-420, -350, '🔒 қала картасы · онлайн', { size: 24, wt: 700, fill: '#3A3A48', anc: 'start' });
    s += `<rect x="-590" y="-326" width="1180" height="70" fill="#2E5E9E"/>` + T(-560, -278, 'ҚАЛА ГИДІ', { size: 40, fam: 'Oswald', wt: 700, fill: '#fff', anc: 'start' }) + `<circle cx="480" cy="-291" r="12" fill="#3FBF6A" opacity="${(t * 2) % 1 < 0.6 ? 1 : 0.3}"/>` + T(500, -280, 'ОНЛАЙН', { size: 26, wt: 900, fill: '#fff', anc: 'start' });
    s += `<rect x="-570" y="-236" width="700" height="530" fill="#E8F4EA" stroke="#9FC9A8" stroke-width="4"/>`;
    for (let i = 0; i < 7; i++) s += `<path d="M${-570 + i * 100},-236 V294" stroke="#fff" stroke-width="${i % 3 ? 8 : 18}"/><path d="M-570,${-236 + i * 76} H130" stroke="#fff" stroke-width="${i % 3 ? 8 : 18}"/>`;
    s += `<path d="M-500,250 Q-300,0 0,-180" stroke="#9FD9F2" stroke-width="26" fill="none"/>`;
    const pins = [[-400, -120], [-180, 60], [40, -60], [-300, 180]]; pins.forEach(([x, y], i) => { const k = ease.outBack(clamp((lt - 0.2 - i * 0.25) / 0.3)); if (k > 0) s += `<g transform="translate(${x},${y}) scale(${k.toFixed(3)})"><path d="M0,0 Q-24,-30 -24,-48 A24,24 0 1 1 24,-48 Q24,-30 0,0Z" fill="#E8453C" stroke="${O}" stroke-width="4"/><circle cy="-49" r="9" fill="#fff"/></g>`; });
    for (let i = 0; i < 5; i++) s += `<rect x="160" y="${-226 + i * 104}" width="410" height="90" rx="12" fill="#fff" stroke="#DADDE6" stroke-width="3"/><rect x="176" y="${-210 + i * 104}" width="58" height="58" rx="10" fill="${['#FFB0C0', '#9FE0B8', '#FFE07A', '#9FD9F2', '#C9A7FF'][i]}"/><rect x="250" y="${-206 + i * 104}" width="${200 - i * 18}" height="18" rx="6" fill="#3A3A48"/><rect x="250" y="${-176 + i * 104}" width="${260 - i * 22}" height="14" rx="6" fill="#B9C0CA"/>`;
  } else {
    s += T(-420, -346, 'ракета.xls', { size: 28, fam: 'JetBrains Mono', wt: 400, fill: '#1C1C24', anc: 'start' }) + `<rect x="-590" y="-326" width="1180" height="50" fill="#2E8E5E"/>` + T(-560, -290, 'БӨЛШЕК', { size: 28, wt: 900, fill: '#fff', anc: 'start' }) + T(260, -290, 'БАҒАСЫ', { size: 28, wt: 900, fill: '#fff', anc: 'start' });
    const rows = [['Алюминий', '$ 140 000'], ['Титан', '$ 90 000'], ['Мыс', '$ 25 000'], ['Көміртек талшық', '$ 120 000'], ['Электроника', '$ 310 000'], ['Отын', '$ 60 000']];
    rows.forEach(([a, b], i) => { const y = -276 + i * 70, on = lt > 0.1 + i * 0.12; s += `<rect x="-590" y="${y}" width="1180" height="70" fill="${i % 2 ? '#F4F4F8' : '#fff'}" stroke="#DADDE6" stroke-width="2"/>` + (on ? T(-560, y + 46, a, { size: 34, wt: 700, fill: '#1C1C24', anc: 'start' }) + T(260, y + 46, b, { size: 34, fam: 'JetBrains Mono', wt: 400, fill: '#1C1C24', anc: 'start' }) : ''); });
    s += `<path d="M220,-326 V144" stroke="#DADDE6" stroke-width="3"/>`;
    const tk = clamp((lt - 0.85) / 0.25); if (tk > 0) s += `<rect x="-590" y="160" width="1180" height="110" fill="#FFE07A" opacity="${tk}"/>` + T(-560, 232, 'МАТЕРИАЛ / РАКЕТА БАҒАСЫ =', { size: 38, wt: 900, fill: '#1C1C24', anc: 'start', op: tk }) + T(560, 238, '3%', { size: 66, wt: 900, fill: '#D9342B', anc: 'end', op: tk });
    const cy = -240 + Math.min(5, Math.floor(lt / 0.12)) * 70; s += `<rect x="-588" y="${cy - 34}" width="1176" height="70" fill="none" stroke="#2E8E5E" stroke-width="5"/>`;
  }
  return s + '</g>';
})(UI.laptop);
HOOK.newsArt = (sh, t, lt) => {
  const txt = sh.args[0];
  if (/ДАҒДАРЫС/.test(txt)) {
    let d = 'M560,200'; const k = clamp(lt / 1.2); for (let i = 1; i <= 20; i++) { const q = i / 20 * k; d += ` L${f1(560 + q * 800)},${f1(200 + q * 380 + Math.sin(i * 1.7) * 40)}`; }
    return `<rect x="520" y="140" width="880" height="500" rx="16" fill="#0E1430" stroke="#fff" stroke-width="6"/><path d="${d}" stroke="#FF4A3A" stroke-width="14" fill="none" stroke-linejoin="round"/>${T(1300, 260, '−40%', { size: 80, wt: 900, fill: '#FF4A3A', anc: 'end' })}`;
  }
  if (/ЭЛЕКТРОМОБИЛЬ/.test(txt)) return `<circle cx="960" cy="400" r="260" fill="#0E1430" stroke="#fff" stroke-width="8"/>${sedan(960, 450, 1.3, '#D9342B')}${T(1120, 300, '?', { size: 200, fill: C.title, stroke: O, sw: 10 })}`;
  if (/ОРБИТА/.test(txt)) return `<g><clipPath id="nw"><rect x="520" y="120" width="880" height="560" rx="16"/></clipPath><g clip-path="url(#nw)"><rect x="520" y="120" width="880" height="560" fill="url(#spaceG)"/>${stars(t, 30, 9)}${globe(960, 1500, 1000, t * 2, 10, { clouds: true, t })}${rocket({ kind: 'upper', x: 940, y: 380, s: 0.8, rot: 70, t, flame: 0.8, blue: true })}</g><rect x="520" y="120" width="880" height="560" rx="16" fill="none" stroke="#fff" stroke-width="6"/></g>`;
  return `<g transform="translate(960,420)"><circle r="170" fill="#0E1430" stroke="#fff" stroke-width="8"/>${T(0, 80, '?', { size: 260, fill: C.title })}</g>`;
};
// превью (thumbnail): шок-лицо + взрыв ракеты + 2 слова
UI.thumb = (sh, t, lt) => {
  let s = `<radialGradient id="thL" cx="0.3" cy="0.5" r="0.8"><stop offset="0" stop-color="#4FB8FF"/><stop offset="1" stop-color="#16328E"/></radialGradient><rect width="${W}" height="${H}" fill="url(#thL)"/>`;
  for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2; s += `<path d="M560,560 L${f1(560 + Math.cos(a) * 1600)},${f1(560 + Math.sin(a) * 1600)} L${f1(560 + Math.cos(a + 0.11) * 1600)},${f1(560 + Math.sin(a + 0.11) * 1600)}Z" fill="#FFFFFF" opacity="0.13"/>`; }
  // правая половина: ночь, вышка, взрыв
  s += `<clipPath id="thR"><path d="M1060,0 L1920,0 L1920,1080 L900,1080Z"/></clipPath><g clip-path="url(#thR)"><rect width="${W}" height="${H}" fill="url(#night)"/>${stars(0.5, 60, 7)}`;
  s += marsBall(1830, 330, 80, 0.5);
  s += `<rect y="930" width="${W}" height="150" fill="#2A2F45"/><path d="M0,930 H${W}" stroke="${O}" stroke-width="${SW}"/>`;
  s += tower(1700, 940, 300, 120);
  s += `<path d="M1520,930 Q1470,760 1500,600" stroke="#F4F4F0" stroke-width="70" stroke-linecap="round" fill="none" opacity="0.55"/>`;
  s += blob([[1440, 920, 90], [1560, 925, 100], [1660, 930, 70], [1330, 930, 60]], '#E9E2D8', 0.25, 0.9);
  s += blob([[1350, 520, 130], [1650, 500, 140], [1500, 400, 150], [1370, 700, 120], [1660, 710, 125], [1500, 780, 120]], '#4A4550', 0.18, 0.95);
  s += explosion(1500, 600, 0.3, 5, 330);
  s += `<g transform="translate(1300,540) rotate(-30)">${rocket({ kind: 'upper', x: 0, y: 0, s: 1.0, t: 0.5, flame: 0 })}</g>`;
  for (const [x, y] of [[1105, 330], [1135, 400], [1180, 440]]) s += `<path d="M${x},${y} l60,90" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity="0.85"/>`;
  s += `</g><path d="M1060,0 L900,1080" stroke="#FFD23C" stroke-width="34"/><path d="M1060,0 L900,1080" stroke="${O}" stroke-width="8" transform="translate(-22,0)"/><path d="M1060,0 L900,1080" stroke="${O}" stroke-width="8" transform="translate(22,0)"/>`;
  // герой — шок, руки к лицу
  const p = spec('h', 'tee', []);
  s += personSpec(p, 560, 600, 2.55, 'shock', 0.5, 3, false, 'face');
  // стикер «3 АПАТ»
  s += `<g transform="translate(1500,900) rotate(-6)"><rect x="-230" y="-80" width="460" height="150" rx="22" fill="#E8302A" stroke="#fff" stroke-width="10"/>${T(0, 32, '3 АПАТ', { size: 104, fam: 'Oswald', wt: 700, fill: '#fff', stroke: O, sw: 6 })}</g>`;
  // главный текст
  s += `<g transform="translate(540,190) rotate(-4)">${T(0, 0, 'СОҢҒЫ', { size: 190, fam: 'Montserrat', wt: 900, fill: '#FFE24A', stroke: O, sw: 26 })}</g>`;
  s += `<g transform="translate(1440,190) rotate(-4)">${T(0, 0, 'ШАНС', { size: 190, fam: 'Montserrat', wt: 900, fill: '#FFFFFF', stroke: O, sw: 26 })}</g>`;
  return s;
};
const rf = window.renderFrame; window.renderFrame = t => rf(t).replace('</defs>', gShade + '</defs>');
})();
