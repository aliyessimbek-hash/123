// «Танос»: UI-сцены, кадр локации, крупный план, кино-оверлеи (тарау-карталар, letterbox, пыль, дрожь), субтитры, renderFrame.
(function () {
const B = window.SM, Wd = window.SMW, { W, H, OL, f1, esc, rnd, wrap, T, lines, clamp, lerp, ease, person, castSpec } = B;
const { BG, DEFS, rainFx, snowFx, stars, moon, cloudD, cloudsN, box, rect, sunR, sunY, truck, bus, decoCity, skyline, smokeFx, fireFx, earth, tank, heli, jeep, taxi, dustTrail, gammaCore, screenG, mesa, cactus, desertSky, desertLand, nyBlock, waterTower, streetLamp, bookStack, PAL } = Wd;
const TL = window.TL; window.DURATION = TL.duration;
const YEL = '#FFD84A', GRN = '#C88AFF';
const lt0 = sh => Math.max(0.5, sh.t1 - sh.t0);
const sm = (a, b, x) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const kindOf = (sh, list, def) => (sh.args && sh.args[0] && list.includes(sh.args[0]) ? sh.args[0] : (sh.flags || []).find(f => list.includes(f))) || def;
const BIG = (code, outfit) => (code === 'h' && !['kid', 'young'].includes(outfit || '')) || code === 'g' || (code === 'v' && outfit !== 'human') || (code === 'r' && outfit === 'red');
const scOf = (code, outfit) => BIG(code, outfit) ? (code === 'h' ? 1.12 : 1.3) : 1;
function shake(lt, t0, amp, dur = 0.7) { if (lt < t0 || lt > t0 + dur) return [0, 0]; const q = (lt - t0) / dur, a = amp * (1 - q) * (1 - q); return [Math.sin(lt * 91) * a, Math.cos(lt * 73) * a * 0.7]; }
const wrapShake = (s, d) => d[0] || d[1] ? `<g transform="translate(960,540) scale(1.04) translate(${f1(-960 + d[0])},${f1(-540 + d[1])})">${s}</g>` : s;
const flashR = (lt, t0, dur = 0.3, col = '#FFFFFF', mx = 1) => lt >= t0 && lt < t0 + dur ? rect(0, 0, W, H, col, `opacity="${f1(mx * (1 - (lt - t0) / dur))}"`) : '';
function fig(code, expr, pose, outfit, x, y, S, t, o = {}) { return `<g transform="translate(${f1(x)},${f1(y)}) scale(${f1((o.flip ? -1 : 1) * S * 1000) / 1000},${f1(S * 1000) / 1000})${o.rot ? ` rotate(${f1(o.rot)})` : ''}"${o.op != null ? ` opacity="${f1(o.op)}"` : ''}${o.filter ? ` filter="url(#${o.filter})"` : ''}>${person(code, expr, pose, outfit, Object.assign({ t, seed: o.seed || 1, k: S, dir: o.dir || 1, gaze: o.gaze || 0, talk: o.talk }, o.extra || {}))}</g>`; }
const hOf = (code, outfit) => { const sp = castSpec(code, outfit, 0, {}); return sp.leg + sp.torso + sp.neck + sp.ry * 1.85; };
function blurBG(loc, t, sh, flags = [], dim = 0.2, sc = 1.2) {
  const L = BG[loc](t, Object.assign({}, sh, { scene: loc, chars: [], fr: 'w', flags }), false);
  return (L.defs || '') + `<g filter="url(#blurBG)"><g transform="translate(960,540) scale(${sc}) translate(-960,-560)">${L.bg}</g></g>` + rect(0, 0, W, H, '#05070C', `opacity="${dim}"`);
}
function burst(x, y, r, col, seed, k = 1, ry = null) { const n = 14, rr = rnd(seed), ax = r * 1.35, ay = ry != null ? ry : r * 0.9; let d = ''; for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n, R = (i % 2 ? 0.72 : (1 + rr() * 0.25)) * k; d += (i ? 'L' : 'M') + f1(x + Math.cos(a) * R * ax) + ',' + f1(y + Math.sin(a) * R * ay); } return `<path d="${d}Z" fill="${col}" stroke="${OL}" stroke-width="6" stroke-linejoin="round"/>`; }
function popWord(txt, t, t0, x = 420, y = 240, size = 96, rot = -7) {
  if (t < t0) return ''; const k = ease.outBack(clamp((t - t0) / 0.22)), sc = f1(lerp(0.3, 1, k) * 100) / 100;
  const rx = Math.max(150, txt.length * size * 0.42) / 1.35, ry = size * 0.95 + 34;
  return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${sc})">${burst(0, -size * 0.32, rx, '#7A3AC8', txt.length, 1, ry)}<text text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="${size}" fill="#FFE24A" stroke="${OL}" stroke-width="${f1(size * 0.12)}" paint-order="stroke" stroke-linejoin="round">${esc(txt)}</text></g>`;
}
function plate(txt, t, t0, x = 960, y = 150, size = 62) {
  if (t < t0) return ''; const k = ease.outCubic(clamp((t - t0) / 0.45)), w = txt.length * size * 0.62 + 120, ls = lerp(22, 6, k);
  return `<g transform="translate(${x},${y})" opacity="${f1(k)}"><rect x="${f1(-w / 2 * k)}" y="${f1(-size * 0.95)}" width="${f1(w * k)}" height="${f1(size * 1.45)}" fill="#0A0E0A" opacity="0.78"/><path d="M${f1(-w / 2 * k)},${f1(-size * 0.95)} h${f1(w * k)} M${f1(-w / 2 * k)},${f1(size * 0.5)} h${f1(w * k)}" stroke="${GRN}" stroke-width="4"/><text x="0" y="${f1(size * 0.06)}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="${size}" fill="#F2FFE8" letter-spacing="${f1(ls)}">${esc(txt)}</text></g>`;
}
const IMP = { smash: 0.5, tank: 0.62, clap: 0.42, fight: 0.24 };
function pop(sh, t) {
  const p = sh.pop; if (!p) return '';
  if (sh.scene === 'smash') return popWord(p, t, sh.t0 + IMP.smash + 0.05, 960, 300, 140, -5);
  const ono = /!$/.test(p);
  return ono ? popWord(p, t, sh.t0 + 0.1, 430, 250, 104) : plate(p, t, sh.t0 + 0.15, 960, 170, p.length > 12 ? 64 : 80);
}
// ===== субтитры =====
function subs(sh, t) {
  const lt = t - sh.t0; if (!sh.w || !sh.w.length) return '';
  if (sh.scene === 'black' && sh.args[0]) return '';
  const words = sh.w.filter(w => !/^\[.*\]$/.test(w[1])).map(w => [w[0], w[1]]);
  if (!words.length) return '';
  const pages = []; let cur = [], len = 0;
  for (const w of words) { const l = w[1].replace(/\*/g, '').length + 1; if (len + l > 44 && cur.length) { pages.push(cur); cur = []; len = 0; } cur.push(w); len += l; }
  if (cur.length) pages.push(cur);
  let pi = 0; for (let i = 0; i < pages.length; i++) if (lt >= pages[i][0][0] - 0.15) pi = i;
  const pg = pages[pi];
  let hi = false; const spans = pg.map(w => { let s = w[1]; const st = s.startsWith('*') || s.startsWith('«*') || s.startsWith('(*'); const en = /\*[.,!?»:;…)]*$/.test(s); if (st) hi = true; const col = hi ? YEL : '#FFFFFF'; if (en) hi = false; return `<tspan fill="${col}">${esc(s.replace(/\*/g, ''))} </tspan>`; }).join('');
  return `<text x="960" y="1036" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="44" stroke="#0A0A12" stroke-width="9" paint-order="stroke" stroke-linejoin="round">${spans}</text>`;
}
function badge(sh) {
  if (!sh.badge || ['title', 'black', 'endcard'].includes(sh.scene)) return '';
  const w = sh.badge.length * 24 + 56;
  return `<g transform="translate(34,28)"><rect width="${w}" height="62" rx="31" fill="#F2D88A" stroke="#2A1A06" stroke-width="4"/><text x="${w / 2}" y="43" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="34" fill="#2A1A06">${esc(sh.badge)}</text></g>`;
}
function ctaOverlay(t, lt) {
  const k = ease.outBack(clamp((lt - 0.3) / 0.25)), pulse = 1 + 0.04 * Math.sin(t * 8);
  let s = `<g transform="translate(1480,860) scale(${f1(lerp(0.3, 1, k) * pulse * 100) / 100})"><rect x="-290" y="-64" width="580" height="128" rx="24" fill="#E8302A" stroke="${OL}" stroke-width="7"/>${T(50, 22, 'ЖАЗЫЛУ', { size: 60, wt: 900, fill: '#fff' })}<path d="M-240,-20 Q-240,-44 -210,-44 Q-180,-44 -180,-20 L-176,14 L-244,14Z" fill="#fff"/><circle cx="-210" cy="24" r="9" fill="#fff"/></g>`;
  s += `<g transform="translate(420,860) scale(${f1(lerp(0.3, 1, k) * pulse * 100) / 100})"><circle r="100" fill="#fff" stroke="${OL}" stroke-width="7"/><path d="M-50,-4 h26 v66 h-26Z M-16,62 L-16,-4 L12,-60 Q30,-64 30,-40 L22,-12 L54,-12 Q70,-10 64,8 L52,54 Q48,66 34,64Z" fill="#2E9A2A" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/></g>`;
  const ck = clamp((lt - 1.1) / 0.4); if (lt > 0.8) s += `<g transform="translate(${f1(lerp(1800, 1560, ease.outCubic(ck)))},${f1(lerp(1100, 890, ease.outCubic(ck)))}) scale(${lt > 1.5 && lt < 1.7 ? 0.85 : 1})"><path d="M0,0 L0,90 L22,70 L40,110 L56,102 L38,64 L68,62Z" fill="#fff" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/></g>`;
  return s;
}
function speedLines(t, n = 14, col = '#fff', op = 0.5, dir = -1, seed = 3) { const r = rnd(seed); let s = ''; for (let i = 0; i < n; i++) { const y = r() * H, len = 200 + r() * 300, sp = 2400 + r() * 1600, x = dir < 0 ? W + 200 - ((t * sp + r() * 3000) % (W + 800)) : ((t * sp + r() * 3000) % (W + 800)) - 400; s += `<path d="M${f1(x)},${f1(y)} h${f1(-dir * len)}" stroke="${col}" stroke-width="${f1(3 + r() * 4)}" opacity="${op}" stroke-linecap="round"/>`; } return s; }
function vLines(t, n = 14, col = '#fff', op = 0.5, dir = 1, seed = 5) { const r = rnd(seed); let s = ''; for (let i = 0; i < n; i++) { const x = r() * W, len = 200 + r() * 300, sp = 2600 + r() * 1600, y = dir > 0 ? ((t * sp + r() * 3000) % (H + 800)) - 400 : H + 200 - ((t * sp + r() * 3000) % (H + 800)); s += `<path d="M${f1(x)},${f1(y)} v${f1(-dir * len)}" stroke="${col}" stroke-width="${f1(3 + r() * 4)}" opacity="${op}" stroke-linecap="round"/>`; } return s; }
function shockRing(cx, cy, k, rx = 1500, ry = 170, col = '#FFF4D8', w = 40) { if (k <= 0 || k >= 1) return ''; return `<ellipse cx="${cx}" cy="${cy}" rx="${f1(rx * k)}" ry="${f1(ry * k)}" fill="none" stroke="${col}" stroke-width="${f1(w * (1 - k))}" opacity="${f1(1 - k)}"/>`; }
function debris(cx, cy, q, seed, n = 26, cols = ['#8A6A4A', '#6A5A4A', '#A88A6A'], sp = 1) { const r = rnd(seed); let s = ''; for (let i = 0; i < n; i++) { const a = -Math.PI * (0.1 + r() * 0.8), v = (500 + r() * 1100) * sp, x = cx + Math.cos(a) * v * q, y = cy + Math.sin(a) * v * q + 1400 * q * q, sz = 10 + r() * 26; if (y > 1150) continue; s += `<path d="M${f1(x)},${f1(y)} l${f1(sz)},${f1(-sz * 0.4)} l${f1(-sz * 0.3)},${f1(sz)} l${f1(-sz)},${f1(-sz * 0.2)}Z" fill="${cols[i % cols.length]}" stroke="${OL}" stroke-width="3" transform="rotate(${f1(q * 700 * (r() - 0.5))},${f1(x)},${f1(y)})"/>`; } return s; }
function cracks(cx, cy, k, seed, n = 9, len = 700, col = '#1A1410', glow = null) { if (k <= 0) return ''; const r = rnd(seed); let s = ''; for (let i = 0; i < n; i++) { const a = Math.PI + (i / (n - 1)) * Math.PI * 1.0 + (r() - 0.5) * 0.2; let x = cx, y = cy, d = `M${cx},${cy}`; const L = len * (0.5 + r() * 0.6) * k; for (let j = 1; j <= 5; j++) { x = cx + Math.cos(a + (r() - 0.5) * 0.5) * L * j / 5; y = cy - Math.sin(a + (r() - 0.5) * 0.3) * L * j / 5 * 0.18; d += ` L${f1(x)},${f1(y)}`; } if (glow) s += `<path d="${d}" stroke="${glow}" stroke-width="16" fill="none" opacity="0.5" stroke-linecap="round"/>`; s += `<path d="${d}" stroke="${col}" stroke-width="${f1(9 - j0(i))}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`; } return s; }
const j0 = i => (i % 3) * 2;
function dustCloud(cx, cy, q, col = '#D8BC94', n = 12, w = 900, seed = 4) { const r = rnd(seed); let s = ''; for (let i = 0; i < n; i++) { const x = cx + (r() - 0.5) * w * (0.4 + q), y = cy - r() * 160 * q - 40 * q, rr = (60 + r() * 120) * (0.5 + q); s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(rr)}" fill="${col}" opacity="${f1(0.75 * clamp(1.4 - q))}"/>`; } return s; }
function rocketM(x, y, s, rot, t) { return `<g transform="translate(${f1(x)},${f1(y)}) rotate(${f1(rot)}) scale(${s})"><path d="M-70,0 L${f1(-260 - Math.sin(t * 40) * 30)},-14 L${f1(-300)},0 L${f1(-260 - Math.cos(t * 37) * 30)},14Z" fill="#FFB45A" opacity="0.85"/><path d="M-70,0 L-150,-6 L-160,0 L-150,6Z" fill="#FFF6D8"/><path d="M-70,-14 H60 Q90,-14 100,0 Q90,14 60,14 H-70Z" fill="#C8CCD4" stroke="${OL}" stroke-width="4"/><path d="M-70,-14 L-96,-34 L-60,-14 M-70,14 L-96,34 L-60,14" fill="#8A929E" stroke="${OL}" stroke-width="4"/><path d="M40,-14 V14" stroke="#C8302A" stroke-width="8"/></g>`; }
function ship(x, y, s, rot, t, o = {}) { const fl = 0.8 + 0.2 * Math.sin(t * 30); return `<g transform="translate(${f1(x)},${f1(y)}) rotate(${f1(rot)}) scale(${s})">${o.trail !== 0 ? `<path d="M-150,-30 L${f1(-420 * fl - (o.long || 0))},0 L-150,30Z" fill="${o.trail || '#FFB45A'}" opacity="0.8"/><path d="M-150,-14 L${f1(-260 * fl)},0 L-150,14Z" fill="#FFF6D8"/>` : ''}<path d="M-160,-46 L120,-30 Q200,-10 210,0 Q200,10 120,30 L-160,46Z" fill="#D8DEE8" stroke="${OL}" stroke-width="6" stroke-linejoin="round"/><path d="M-120,-46 L-180,-110 L-80,-44Z M-120,46 L-180,110 L-80,44Z" fill="#8A929E" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/><path d="M60,-26 Q140,-18 170,0 L60,0Z" fill="#2A3A5A" stroke="${OL}" stroke-width="4"/><path d="M-160,-10 H80" stroke="#2E9A2A" stroke-width="10"/><rect x="-176" y="-30" width="20" height="60" fill="#5A626E" stroke="${OL}" stroke-width="4"/></g>`; }
// США: упрощённый контур
const US = [[-124.7, 48.4], [-122.8, 49], [-95.2, 49], [-94.8, 49.3], [-89.6, 48], [-84.8, 46.5], [-82.4, 45.3], [-82.5, 42], [-79, 42.8], [-76, 43.6], [-75, 45], [-71.5, 45], [-69.2, 47.4], [-67.8, 47.1], [-67, 44.8], [-70, 43.7], [-70.6, 42.6], [-70, 41.7], [-72, 41.3], [-74, 40.5], [-74.2, 39.6], [-75, 38.8], [-75.9, 37], [-76, 35.2], [-78.5, 33.8], [-81, 32], [-81.4, 30.5], [-80, 26.8], [-80.4, 25.2], [-81.8, 26], [-82.8, 28], [-84.3, 30], [-86.5, 30.4], [-89.5, 30.2], [-89.4, 29.1], [-91.5, 29.4], [-94, 29.6], [-97.2, 27.6], [-97.4, 26], [-99.2, 26.6], [-101.4, 29.8], [-103.2, 28.9], [-104.6, 29.8], [-106.6, 31.8], [-108.2, 31.3], [-111.1, 31.3], [-114.8, 32.5], [-117.1, 32.5], [-118.5, 34], [-120.6, 34.6], [-121.9, 36.6], [-122.5, 37.8], [-123.8, 39.8], [-124.4, 42], [-124, 46]];
const prj = (lo, la) => [150 + (lo + 125) * 27.5, 150 + (49.5 - la) * 34.5];

// ===== кадр локации =====
const SLOTS = { 1: [960], 2: [680, 1240], 3: [520, 960, 1400], 4: [400, 770, 1150, 1520], 5: [320, 640, 960, 1280, 1600] };
function charHeight(code, outfit) { return hOf(code, outfit); }
function placeChars(sh, L, t, lt) {
  const n = sh.chars.length; if (!n) return [];
  const xs = (L.slots && L.slots(n)) || SLOTS[Math.min(n, 5)];
  const monster = sh.chars.some(c => BIG(c[0], c[3])) || sh.flags.includes('fire');
  return sh.chars.map((c, i) => {
    const [code, expr, pose, outfit] = c; let x = xs[i] || 960, y = L.fy, sc = scOf(code, outfit);
    if (pose === 'run') { const others = xs.filter((_, j) => j !== i); const tgt = others.length ? others.reduce((a, b) => a + b, 0) / others.length : 1500; let sg = monster && 'skdet'.includes(code) ? (x < 960 ? -1 : 1) : Math.sign(tgt - x) || 1; if (sh.flags.includes('dust') || sh.flags.includes('truck')) sg = 1; if (code === 'h' && sh.flags.includes('truck')) sg = 1; let nx = x + sg * 120 * lt; if (!(monster && 'skdet'.includes(code)) && others.length && !sh.flags.includes('dust')) { const near = others.reduce((a, b) => Math.abs(b - x) < Math.abs(a - x) ? b : a); if (Math.sign(near - x) === sg) nx = sg > 0 ? Math.min(nx, near - 300) : Math.max(nx, near + 300); } x = clamp(nx, 140, 1780); }
    return { code, expr, pose, outfit, x, y, sc, i };
  });
}
function drawChars(P, sh, t, lt, k, grade) {
  if (!P.length) return '';
  const talkIdx = /«/.test(sh.text) && lt < (sh.vend || 99) ? 0 : -1;
  let s = '', post = '';
  for (const p of P) {
    const others = P.filter(q => q !== p), ox = others.length ? others.reduce((a, q) => a + q.x, 0) / others.length : 960;
    const gaze = others.length ? Math.sign(ox - p.x) * 0.8 : 0, dir = others.length ? (ox >= p.x ? 1 : -1) : (p.x > 1100 ? -1 : 1);
    let pose = p.pose === 'lie' ? '' : p.pose;
    const truckStop = p.code === 'h' && pose === 'lift' && sh.flags.includes('truck');
    if (truckStop) pose = 'point';
    let g = person(p.code, p.expr, pose, p.outfit, { t, seed: p.i * 3 + sh.i, k: k * p.sc, talk: p.i === talkIdx, gaze, dir: truckStop ? 1 : dir, flags: sh.flags, scene: sh.scene });
    const sp = castSpec(p.code, p.outfit, p.i * 3 + sh.i, { scene: sh.scene });
    if (p.pose === 'lie') { const len = sp.leg + sp.torso + sp.neck + sp.ry * 1.8; s += `<g transform="translate(${f1(p.x + (p.x < 960 ? -1 : 1) * len * 0.5 * p.sc)},${f1(p.y - sp.shw * 0.9 * p.sc)}) scale(${p.sc}) rotate(${p.x < 960 ? 90 : -90})">${g}</g>`; continue; }
    if (p.code === 'g' && (p.expr === 'angry') && sh.scene !== 'park') s += `<ellipse cx="${f1(p.x)}" cy="${f1(p.y - charHeight('g', p.outfit) * p.sc * 0.5)}" rx="${f1(260 * p.sc)}" ry="${f1(420 * p.sc)}" fill="url(#greenG)" opacity="${f1(0.35 + 0.15 * Math.sin(t * 5))}"/>`;
    s += `<g transform="translate(${f1(p.x)},${f1(p.y)}) scale(${p.sc})">${g}</g>`;
    if (pose === 'lift' && p.code === 'g') { const hy = p.y - (sp.leg + sp.torso + 170) * p.sc, wob = Math.sin(t * 6 + 1) * 4; post += sh.chars.some(c => c[0] === 'r') ? `<g transform="translate(${f1(p.x)},${f1(hy + wob - 40)}) rotate(${f1(-8 + Math.sin(t * 1.5) * 3)})">${heli(0, 0, 0.62, t * 0.15, { smoke: 1 })}</g>` : sh.scene === 'city' ? `<g transform="translate(${f1(p.x)},${f1(hy + wob + 40)}) rotate(${f1(Math.sin(t * 1.5) * 3)})">${bus(0, 0, 0.6, 0)}</g>` : ''; }
    if (truckStop) { const hx = p.x + (sp.shw + 170) * p.sc, hy = p.y; post += `<g transform="translate(${f1(hx + 250)},${f1(hy)}) scale(-1.05,1.05)">${truck(0, 0, 1, '#B8402A')}</g><path d="M${f1(hx + 6)},${f1(hy - 260)} l20,40 l-14,30 l22,40" stroke="${OL}" stroke-width="6" fill="none"/>` + burst(hx, hy - 210, 50, '#FFF4C0', 3) + `<circle cx="${f1(p.x + 60)}" cy="${f1(hy - 400)}" r="160" fill="url(#greenG)" opacity="${f1(0.4 + 0.3 * Math.sin(t * 9))}"/>`; }
  }
  s += post;
  return grade ? `<g filter="url(#${grade})">${s}</g>` : s;
}
function camera(sh, P, lt, L) {
  const dur = lt0(sh);
  let z = sh.fr === 'm' ? (P.length >= 3 ? 1.25 : 1.45) : sh.fr === 'c' ? 2.3 : 1, fx = 960, fy = 540;
  if (P.length && z > 1) { const big = P.some(q => BIG(q.code, q.outfit)) && P.some(q => !BIG(q.code, q.outfit)); if (big && sh.fr === 'm') z = 1.18; const p = big ? P.reduce((a, q) => charHeight(q.code, q.outfit) * q.sc > charHeight(a.code, a.outfit) * a.sc ? q : a) : P[0], h = charHeight(p.code, p.outfit) * p.sc; fx = p.x; fy = sh.fr === 'c' ? p.y - h * 0.86 : p.y - h * 0.58; if (p.pose === 'lie') fy = p.y - 120; if (P.length > 1) fx = P.reduce((a, q) => a + q.x, 0) / P.length; if (P.some(q => q.pose === 'lift' && q.code === 'g') && sh.scene === 'city') fy -= 260; }
  else if (z > 1) { [fx, fy] = L.focus || [960, 520]; }
  z *= 1 + 0.045 * ease.inOutSine(clamp(lt / dur));
  const vw = W / z, vh = H / z;
  const vx = clamp(fx - vw / 2, 0, W - vw), vy = clamp(fy - vh / 2, 0, H - vh);
  return { z, tr: `scale(${f1(z * 1000) / 1000}) translate(${f1(-vx)},${f1(-vy)})` };
}
function locationShot(sh, t, lt) {
  const L = (BG[sh.scene] || BG.lab)(t, sh, false);
  const P = placeChars(sh, L, t, lt);
  const cam = camera(sh, P, lt, L);
  const inner = L.bg + drawChars(P, sh, t, lt, cam.z, L.grade) + (L.fgFx ? L.fgFx(t) : '');
  return (L.defs || '') + `<g transform="${cam.tr}">${inner}</g>`;
}
// ===== крупный план =====
const BGL = { 1: 'ship', 4: 'wakanda', 7: 'vormir', 11: 'ship', 12: 'ship', 76: 'space', 128: 'amber', 129: 'amber', 143: 'space', 144: 'space', 147: 'wakanda', 150: 'space', 151: 'titan' };
function heroLoc(sh) {
  if (BGL[sh.i]) return BGL[sh.i];
  if (sh.flags.includes('mindbg')) return 'mind';
  return BG[sh.bgLoc] ? sh.bgLoc : BG[sh.prevLoc] ? sh.prevLoc : 'space';
}
function heroClose(sh, t, lt) {
  const c = sh.chars[0] || ['h', 'neutral', '', 'lab'], [code, expr, pose, outfit] = c;
  const loc = heroLoc(sh);
  const keep = sh.flags.filter(f => ['night', 'dusk', 'dawn', 'dark', 'fire', 'smoke', 'fair', 'glow', 'rain'].includes(f));
  const L = BG[loc](t, Object.assign({}, sh, { scene: loc, chars: [], fr: 'c', flags: keep }), false);
  const night = sh.flags.includes('night') || loc === 'roof' || loc === 'mind';
  const dur = lt0(sh), z = 1.03 + 0.05 * ease.inOutSine(clamp(lt / dur)), drift = Math.sin(t * 0.4) * 10;
  let s = (L.defs || '') + `<g filter="url(#blurBG)"><g transform="translate(${f1(1240 + drift)},540) scale(1.35) translate(-960,-560)">${L.bg}</g></g><rect width="${W}" height="${H}" fill="#05070C" opacity="${night ? 0.3 : 0.12}"/>`;
  const big = BIG(code, outfit), sp = castSpec(code, outfit, 0, { scene: loc, flags: sh.flags });
  const S = 3.7 / (sp.kid ? 0.92 : 1) * (big ? 0.86 : 1);
  const hc = sp.leg + sp.torso + sp.neck + sp.ry * 0.82;
  const talk = /«/.test(sh.text) && lt < (sh.vend || 99);
  let g = person(code, expr, code === 'h' && sh.flags.includes('gauntlet') && !pose ? 'fist' : pose, outfit, { t, seed: sh.i, k: S * z, talk, gaze: 0.15, dir: 1, flags: sh.flags, scene: loc });
  g = `<g transform="translate(960,${f1(470 + hc * S)}) scale(${S})">${g}</g>`;
  if (L.grade) g = `<g filter="url(#${L.grade})">${g}</g>`;
  let back = '', front = '';
  const chestY = 470 + (sp.ry * 0.82 + sp.neck + sp.torso * 0.3) * S;
  if (code === 'g' && expr === 'angry') back += `<circle cx="960" cy="560" r="${f1(560 + 40 * Math.sin(t * 6))}" fill="url(#greenG)" opacity="0.75"/>`;
  if (code === 'r' && outfit === 'red') { back += `<circle cx="960" cy="560" r="${f1(600 + 60 * Math.sin(t * 7))}" fill="url(#redG)"/>`; front += `<rect width="${W}" height="${H}" fill="url(#vigR)"/>` + embers(t, '#FF6A3A'); }
  if (sh.flags.includes('heart')) {
    const rate = code === 'r' ? 1.6 : 1 + clamp(lt / dur) * 1.6, ph = (lt * rate) % 1, beat = ph < 0.12;
    const col = code === 'r' ? '#FF3A2A' : GRN, vig = code === 'r' ? 'vigR' : 'vigG';
    front += `<rect width="${W}" height="${H}" fill="url(#${vig})" opacity="${f1(beat ? 0.9 : 0.35)}"/>`;
    back += `<circle cx="960" cy="${f1(chestY)}" r="${beat ? 230 : 120}" fill="${col}" opacity="${beat ? 0.32 : 0.1}"/>`;
    let d = ''; for (let x = 0; x <= 1920; x += 16) { const q = ((x / 1920) * 3 * rate - lt * rate * 1.2) % 1, qq = q < 0 ? q + 1 : q, y = qq < 0.05 ? 150 - Math.sin(qq / 0.05 * Math.PI) * 80 : qq < 0.08 ? 150 + Math.sin((qq - 0.05) / 0.03 * Math.PI) * 30 : 150; d += (d ? ' L' : 'M') + x + ',' + f1(y); }
    front += `<path d="${d}" stroke="${col}" stroke-width="6" fill="none" opacity="0.85"/>`;
    if (beat && lt > 0.6) front += popWord('ДҮК!', t, sh.t0 + lt - ph / rate, 1500, 360, 84, 6);
  }
  if (code === 'h' && expr === 'sweat') for (let i = 0; i < 3; i++) { const ph = (lt * 0.8 + i / 3) % 1; front += `<path d="M${f1(960 + (i - 1) * 180 + (i === 1 ? 120 : 0))},${f1(300 + ph * 160)} q-12,24 0,32 q12,-8 0,-32Z" fill="#BFE8FF" stroke="${OL}" stroke-width="3" opacity="${f1(1 - ph)}"/>`; }
  if (sh.flags.includes('glow')) back += `<circle cx="960" cy="560" r="${f1(620 + 50 * Math.sin(t * 4))}" fill="url(#purG)" opacity="0.9"/>`;
  if (loc === 'vormir' || loc === 'knowhere') front += motes(t, 26, '#C8B8FF', 0.4, 5);
  if (sh.flags.includes('fair')) back += `<circle cx="1500" cy="600" r="420" fill="url(#greenG)" opacity="0.7"/>`;
  if (sh.flags.includes('smoke')) front += smokeFx(t, 8, 1200, '#3A3034', 0.4, 12);
  if (sh.flags.includes('fire')) front += embers(t, '#FFB45A');
  if (loc === 'mind') front += motes(t, 30, '#C8FFB0', 0.6);
  s += back + `<g transform="translate(960,540) scale(${f1(z * 1000) / 1000}) translate(-960,-540)">${g}</g>` + front;
  return s;
}
function embers(t, col, n = 26, seed = 7) { const r = rnd(seed); let s = ''; for (let i = 0; i < n; i++) { const x0 = r() * W, sp = 0.15 + r() * 0.25, ph = (t * sp + r()) % 1, x = x0 + Math.sin(t * 1.3 + i) * 40, y = 1100 - ph * 1200; s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(2 + r() * 4)}" fill="${col}" opacity="${f1(0.9 * Math.sin(ph * Math.PI))}"/>`; } return s; }
function motes(t, n = 22, col = '#FFF4D8', op = 0.35, seed = 13) { const r = rnd(seed); let s = ''; for (let i = 0; i < n; i++) { const x = (r() * W + t * (10 + r() * 20)) % W, y = (r() * H + Math.sin(t * 0.5 + i) * 30 - t * (6 + r() * 10) % H + H) % H; s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(1.5 + r() * 2.5)}" fill="${col}" opacity="${f1(op * (0.4 + 0.6 * Math.abs(Math.sin(t * 0.7 + i))))}"/>`; } return s; }
function letterbox(h = 70) { return rect(0, 0, W, h, '#000') + rect(0, H - h, W, h, '#000'); }

// ===== UI-сцены (Танос) =====
const UI = {};
const { planetBall, nebula, tTower, alienShip, purpTree } = Wd;
const STC = B.STC, GOLD = '#E8B23A', PUR = '#B07AF0';
// тас реті: 0 Күш, 1 Кеңістік, 2 Шындық, 3 Жан, 4 Уақыт, 5 Ақыл
const SK = { power: 0, space: 1, reality: 2, soul: 3, time: 4, mind: 5 };
const popIn = (lt, t0, d = 0.3) => ease.outBack(clamp((lt - t0) / d));
const sc = k => f1(lerp(0.3, 1, k) * 100) / 100;
const darkBG = (t, col = '#05030C', seed = 3) => rect(0, 0, W, H, col) + nebula(t, seed, 0.9) + stars(t, 140, seed + 10, 1080);
function gem(x, y, r, i, t, o = {}) {
  const c = STC[i], g = o.glow == null ? 1 : o.glow, ha = o.halo || 3.2;
  return `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r * ha)}" fill="${c}" opacity="${f1(0.22 * g + 0.08 * Math.sin(t * 4 + i))}"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r * 1.7)}" fill="${c}" opacity="${f1(0.3 * g)}"/>` +
    `<path d="M${f1(x)},${f1(y - r)} L${f1(x + r * 0.86)},${f1(y - r * 0.5)} L${f1(x + r * 0.86)},${f1(y + r * 0.5)} L${f1(x)},${f1(y + r)} L${f1(x - r * 0.86)},${f1(y + r * 0.5)} L${f1(x - r * 0.86)},${f1(y - r * 0.5)}Z" fill="${c}" stroke="${OL}" stroke-width="${f1(Math.max(2, r * 0.08))}" stroke-linejoin="round"/>` +
    `<path d="M${f1(x - r * 0.5)},${f1(y - r * 0.4)} L${f1(x)},${f1(y - r * 0.72)} L${f1(x + r * 0.2)},${f1(y - r * 0.2)}Z" fill="#fff" opacity="0.6"/>`;
}
// үлкен қолғап (өз дизайн): білезік, алақан сырты, төрт саусақ + бас бармақ, алты ұя
const SLOT = [[-78, -40], [-26, -56], [26, -56], [78, -40], [-118, 70], [0, 40]];
function bigGlove(x, y, S, t, n, o = {}) {
  const G = o.burnt ? '#5E4E3E' : GOLD, D = o.burnt ? '#3A2E24' : '#A8781E', HL = o.burnt ? '#7A6A58' : '#FFE08A';
  let s = `<g transform="translate(${f1(x)},${f1(y)}) scale(${f1(S * 1000) / 1000}) rotate(${f1(o.rot || 0)})">`;
  if (!o.burnt && n > 0) s += `<circle r="${f1(260 + 20 * Math.sin(t * 3))}" fill="url(#purG)" opacity="${f1(0.4 + 0.1 * n)}"/>`;
  s += `<path d="M-100,150 L-110,330 H110 L100,150Z" fill="${G}" stroke="${OL}" stroke-width="7"/><path d="M-106,210 H106 M-108,270 H108" stroke="${D}" stroke-width="8"/>`;
  const snap = o.snap || 0;
  // саусақтар
  const fing = [[-78, -40, 150, -6], [-26, -56, 175, -2], [26, -56, 168, 2], [78, -40, 140, 7]];
  fing.forEach(([fx, fy, L, a], i) => { const bend = i === 1 ? snap : 0; const L2 = L * (1 - bend * 0.55); s += `<g transform="translate(${fx},${fy}) rotate(${f1(a + (i === 1 ? -bend * 18 : 0))})"><rect x="-23" y="${f1(-L2)}" width="46" height="${f1(L2 + 10)}" rx="22" fill="${G}" stroke="${OL}" stroke-width="7"/><path d="M-20,${f1(-L2 * 0.5)} H20" stroke="${D}" stroke-width="6"/><path d="M-10,${f1(-L2 + 16)} V${f1(-L2 * 0.6)}" stroke="${HL}" stroke-width="7" stroke-linecap="round" opacity="0.8"/></g>`; });
  // бас бармақ
  s += `<g transform="translate(-118,60) rotate(${f1(-40 + snap * 30)})"><rect x="-24" y="-120" width="48" height="130" rx="23" fill="${G}" stroke="${OL}" stroke-width="7"/></g>`;
  // алақан сырты
  s += `<path d="M-112,-50 Q0,-92 112,-50 L104,160 Q0,190 -104,160Z" fill="${G}" stroke="${OL}" stroke-width="7" stroke-linejoin="round"/><path d="M-80,-40 Q0,-70 80,-40 M-70,120 Q0,140 70,120" stroke="${D}" stroke-width="7" fill="none"/><path d="M-80,0 Q-90,80 -60,140" stroke="${HL}" stroke-width="10" fill="none" stroke-linecap="round" opacity="0.6"/>`;
  SLOT.forEach(([sx, sy], i) => { const lit = (o.lit ? o.lit[i] : i < n) && !o.burnt, r = i === 5 ? 34 : 19;
    s += `<circle cx="${sx}" cy="${sy}" r="${r + 7}" fill="${D}" stroke="${OL}" stroke-width="5"/>`;
    s += lit ? gem(sx, sy, r, i, t, { glow: o.lit && typeof o.lit[i] === 'number' ? o.lit[i] : 1 }) : `<circle cx="${sx}" cy="${sy}" r="${r}" fill="${o.burnt ? '#1A1210' : '#2A1E14'}"/>`; });
  if (o.burnt) s += `<path d="M-60,-20 l30,40 l-10,30 l40,30 M50,20 l-20,50 l30,40" stroke="#1A1210" stroke-width="7" fill="none"/>`;
  return s + '</g>';
}
// --- титул ---
UI.title = (sh, t, lt) => {
  const rt = t - sh.run0, hit = 0.6;
  let s = darkBG(t, '#04020A', 5);
  const rise = ease.outCubic(clamp((rt - 0.1) / 1.4)), gS = 900 / hOf('h', 'armor'), gy = lerp(1500, 1230, rise);
  s += `<circle cx="960" cy="1000" r="${f1(400 + rise * 600)}" fill="url(#purG)" opacity="${f1(0.3 + rise * 0.5)}"/>`;
  s += fig('h', 'angry', 'fist', 'armor', 960, gy, gS, t, { filter: 'gSil', extra: { flags: ['gauntlet'] } });
  const sp = castSpec('h', 'armor', 0, {}), eyeY = gy - (hOf('h', 'armor') - sp.ry * 0.95) * gS;
  for (const sg of [-1, 1]) s += `<circle cx="${f1(960 + sg * sp.rx * 0.38 * gS)}" cy="${f1(eyeY)}" r="${f1(sp.rx * 0.1 * gS)}" fill="#E8D8FF"/>`;
  // қолғап жарқылы
  const gx = 960 - sp.shw * 0.55 * gS, gyy = gy - (sp.leg + sp.torso + 30) * gS;
  s += STC.map((c, i) => `<circle cx="${f1(gx + (i - 2.5) * 16)}" cy="${f1(gyy - 10 + (i % 2) * 14)}" r="9" fill="${c}"/>`).join('') + `<circle cx="${f1(gx)}" cy="${f1(gyy)}" r="${f1(120 + 30 * Math.sin(t * 5))}" fill="url(#purG)"/>`;
  s += embers(t, '#C88AFF', 30, 3);
  const k1 = sm(0.6, 1.6, rt), ls = lerp(42, 8, ease.outCubic(k1));
  s += `<g opacity="${f1(k1)}"><text x="960" y="250" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="128" fill="#F6F0FF" letter-spacing="${f1(ls)}" stroke="#0A0614" stroke-width="10" paint-order="stroke">ЕГЕР СЕН ТАНОС</text><text x="960" y="380" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="104" fill="${GOLD}" letter-spacing="${f1(ls * 0.8)}" stroke="#0A0614" stroke-width="10" paint-order="stroke">БОЛЫП ТУЫЛСАҢ ШЕ?</text></g>`;
  const shine = (rt - 1.4) / 0.8; if (shine > 0 && shine < 1) s += `<rect x="${f1(-300 + shine * 2500)}" y="140" width="120" height="280" fill="#fff" opacity="0.25" transform="skewX(-20)"/>`;
  s += T(960, 990, 'бейресми фан-анимация · Marvel / Disney-мен байланысы жоқ', { size: 24, wt: 700, fill: '#9A8AB8', op: 0.85 });
  s += flashR(rt, hit, 0.35, '#F0E8FF', 0.8);
  return wrapShake(s, shake(rt, hit, 20, 0.7)) + letterbox(80);
};
UI.black = (sh, t, lt) => {
  let s = rect(0, 0, W, H, '#05030A') + motes(t, 40, '#C88AFF', 0.25, 21);
  const txt = sh.args[0] || '';
  if (txt) { const n = Math.floor(clamp((lt - 0.1) / clamp(txt.length * 0.045, 0.6, 1.6)) * txt.length); const ln = wrap(txt.slice(0, n), 34); s += lines(960, 540 - (ln.length - 1) * 40, ln, 64, 1.25, { wt: 800, fill: '#F6F0FF' }); if (n < txt.length || (lt * 2) % 1 < 0.5) { const last = ln[ln.length - 1] || ''; s += rect(960 + last.length * 20.5, 540 + (ln.length - 1) * 40 - 46, 26, 56, GOLD); } }
  return s + letterbox(80);
};
// --- қолғап ---
UI.gauntlet = (sh, t, lt) => {
  const k = sh.args[0] || 'six', dur = lt0(sh);
  if (k === 'burnt') {
    let s = blurBG('garden', t, Object.assign({}, sh, { flags: ['dawn'] }), ['dawn'], 0.45);
    const melt = clamp(lt / 1.5);
    s += bigGlove(960, 470, 1.15, t, 0, { burnt: melt > 0.5, rot: -6, lit: melt < 0.5 ? [1, 1, 1, 1, 1, 1].map(() => 1 - melt * 2) : null });
    if (lt < 1.6) s += `<circle cx="960" cy="470" r="${f1(200 + lt * 300)}" fill="#FFF0D8" opacity="${f1(0.6 * (1 - lt / 1.6))}"/>`;
    s += smokeFx(t, 8, 600, '#2A2428', 0.5, 4) + embers(t, '#FF9A3A', 30, 5);
    return s;
  }
  let s = darkBG(t, '#06030E', 7) + `<circle cx="960" cy="520" r="${f1(520 + 30 * Math.sin(t * 2))}" fill="url(#purG)" opacity="0.6"/>`;
  let lit = null, n = 6;
  if (k === 'empty') { lit = SLOT.map((_, i) => { const a = 1.2 + i * 0.55; return lt > a + 0.35 ? 1 : 0; });
    SLOT.forEach(([sx, sy], i) => { const a = 1.2 + i * 0.55, q = clamp((lt - a) / 0.35); if (q > 0 && q < 1) { const ang = i * 1.05 + 0.4, R = 700 * (1 - ease.outCubic(q)); s += gem(960 + sx * 1.1 + Math.cos(ang) * R, 520 + sy * 1.1 + Math.sin(ang) * R * 0.6, 22, i, t); } }); }
  const rot = Math.sin(t * 0.8) * 4 + (k === 'six' ? -4 : 0), S = k === 'empty' ? 1.1 : lerp(1.0, 1.15, ease.inOutSine(clamp(lt / dur)));
  s += bigGlove(960, 520, S, t, n, { lit, rot });
  if (k === 'six' || (k === 'empty' && lt > 4.6)) { const r = rnd(7); for (let i = 0; i < 14; i++) { const a = r() * 6.28, d = 180 + ((t * 120 + r() * 300) % 260); s += `<circle cx="${f1(960 + Math.cos(a) * d)}" cy="${f1(520 + Math.sin(a) * d)}" r="${f1(2 + r() * 4)}" fill="${STC[i % 6]}" opacity="0.8"/>`; } }
  if (k === 'empty' && lt > 4.6) s += flashR(lt, 4.6, 0.4, '#F4E8FF', 0.7);
  return s;
};
// --- флот ---
UI.fleet = (sh, t, lt) => {
  const k = sh.args[0] || '';
  if (k === 'earth') { // Нью-Йорк үстінде ашылған порталдан кемелер
    let s = `<rect width="${W}" height="${H}" fill="url(#skyDusk)"/>` + skyline(91, 1080, 260, 640, '#2A2450', '#FFD66B', t) + skyline(97, 1080, 160, 420, '#1E1A3A', '#FFE08A', t);
    const o = ease.outCubic(clamp(lt / 1.2));
    s += `<g transform="translate(960,230)">${[0, 1, 2, 3].map(i => `<ellipse rx="${f1((340 - i * 70) * o)}" ry="${f1((120 - i * 24) * o)}" fill="none" stroke="${['#9AE8FF', '#5AB4FF', '#3A6AE8', '#E8FBFF'][i]}" stroke-width="${10 - i * 2}" transform="rotate(${f1(t * (30 + i * 20))})" opacity="0.85"/>`).join('')}<ellipse rx="${f1(200 * o)}" ry="${f1(60 * o)}" fill="#05030C"/></g>`;
    for (let i = 0; i < 8; i++) { const q = ((lt - 0.8) * 0.45 + i / 8) % 1; if (lt < 0.8) continue; const a = (i / 8 - 0.5) * 2.2; s += alienShip(960 + Math.sin(a) * q * 1200, 230 + q * 520, 0.15 + q * 0.6, t); }
    return s + smokeFx(t, 5, 1080, '#2A2428', 0.3, 7);
  }
  let s = darkBG(t, '#03020A', sh.i) + planetBall(sh.sec === 13 ? 1500 : 1600, 900, 380, '#8A6AC8', '#2A1A4A', { ring: '#C8B8F0' });
  if (sh.sec === 13) { // асгард кемесі жарылады
    const bx = 760, by = 470, q = clamp((lt - 1.2) / 1.6);
    s += `<g transform="translate(${bx},${by})"><path d="M-380,0 L-260,-70 L300,-50 L420,0 L300,50 L-260,70Z" fill="#7A6A4A" stroke="${OL}" stroke-width="6"/><path d="M-200,-60 L-120,-140 L120,-130 L200,-55Z" fill="#9A8A5A" stroke="${OL}" stroke-width="6"/></g>`;
    if (q > 0) s += `<circle cx="${bx}" cy="${by}" r="${f1(100 + q * 700)}" fill="url(#orgG)"/>` + (q < 0.5 ? burst(bx, by, 220 * (1 - q * 1.6), '#FFE8B0', 9, 1) : '') + `<circle cx="${bx}" cy="${by}" r="${f1(60 + q * 260)}" fill="#FFB45A" opacity="${f1(0.7 * (1 - q))}"/>` + debris(bx, by + 200, q, 12, 30, ['#7A6A4A', '#9A8A5A', '#3A3028'], 0.8) + flashR(lt, 1.2, 0.4, '#FFF4D8', 0.9);
    s += `<g transform="translate(${f1(1300 + lt * 120)},200) scale(0.5)">${alienShip(0, 0, 1, t)}</g>`;
    return wrapShake(s, shake(lt, 1.2, 22, 0.8));
  }
  for (let L = 0; L < 3; L++) for (let i = 0; i < 6; i++) { const sp2 = 40 + L * 70, x = ((i * 380 + L * 170 + t * sp2) % 2400) - 240, y = 220 + L * 210 + Math.sin(i * 2 + L) * 50; s += alienShip(x, y, 0.25 + L * 0.3, t); }
  s += `<g transform="translate(${f1(700 + lt * 40)},260) scale(1.6)"><path d="M-300,0 L-120,-90 L320,-60 L380,0 L320,60 L-120,90Z" fill="#1E1C28" stroke="${OL}" stroke-width="5"/><path d="M-120,-90 L-40,-150 L200,-130 L320,-60Z" fill="#2E2A3A" stroke="${OL}" stroke-width="5"/>${[...Array(9)].map((_, i) => `<rect x="${-200 + i * 50}" y="-8" width="24" height="8" fill="#FFB45A" opacity="${f1(0.5 + 0.5 * Math.sin(t * 3 + i))}"/>`).join('')}<path d="M-300,0 H360" stroke="${GOLD}" stroke-width="4" opacity="0.7"/></g>`;
  return s;
};
// --- шерту ---
UI.snap = (sh, t, lt) => {
  const dur = lt0(sh), ts = Math.min(0.7, dur * 0.4), q = clamp((lt - ts) / 0.12);
  let s = darkBG(t, '#06030E', 11) + `<circle cx="960" cy="560" r="${f1(400 + 100 * q)}" fill="url(#purG)" opacity="${f1(0.6 + 0.4 * q)}"/>`;
  const by = sh.sec === 20 ? 'iron' : 'than';
  if (by === 'iron' && sh.i === 148) { // Темір адамның қолы (қызыл-алтын)
    s += `<g transform="translate(960,${f1(600 - q * 20)}) scale(1.3)">${bigGlove(0, 0, 1, t, 6, { snap: q }).replace(new RegExp(GOLD, 'g'), '#B8202A')}</g>`;
  } else s += bigGlove(960, 600 - q * 20, 1.3, t, sh.i === 145 ? 6 : 6, { snap: q, rot: -8 });
  if (lt > ts) { const k = clamp((lt - ts) / 0.9); s += shockRing(960, 520, k, 1500, 900, '#F4E8FF', 60) + shockRing(960, 520, clamp(k * 1.4), 1100, 600, '#C88AFF', 30); }
  s += flashR(lt, ts, 0.45, '#FFFFFF', 0.95);
  if (lt > ts && lt < ts + 0.6) s += popWord('ШЫРТ!', t, sh.t0 + ts, 1400, 300, 110, 6);
  return wrapShake(s, shake(lt, ts, 18, 0.5));
};
// --- шаңға айналу ---
function dustFig(code, expr, outfit, x, y, S, t, q, seed, o = {}) {
  let s = q < 1 ? fig(code, expr, o.pose || '', outfit, x, y, S, t, { seed, op: 1 - ease.inOutSine(q), extra: { flags: o.flags || [] }, dir: o.dir }) : '';
  if (q > 0) { const r = rnd(seed), h = hOf(code, outfit) * S; for (let i = 0; i < 70; i++) { const px = x + (r() - 0.5) * 140 * S * 2, py = y - r() * h, d = q * (200 + r() * 500), a = q > r() ? 1 : 0; if (!a) continue; s += `<rect x="${f1(px + d)}" y="${f1(py - d * 0.35 - Math.sin(t * 2 + i) * 6)}" width="${f1(4 + r() * 6)}" height="${f1(4 + r() * 6)}" fill="${['#8A7A6A', '#A8988A', '#5A4E44'][i % 3]}" opacity="${f1(clamp(1.3 - q))}"/>`; } }
  return s;
}
UI.dust = (sh, t, lt) => {
  const k = sh.args[0] || '', dur = lt0(sh);
  if (sh.sec === 20) { // әскер мен Танос шаңға айналады
    let s = blurBG('wakanda', t, sh, ['dusk'], 0.3);
    const list = [['o', 'shock', '', '', 300, 1], ['o', 'shock', '', '', 620, 2], ['o', 'shock', '', '', 1480, 3], ['h', 'sad', '', 'armor', 1000, 0]];
    list.forEach(([c, e, p, of, x, d], i) => { const q = clamp((lt - 0.4 - d * 0.5) / 2.0), S = c === 'h' ? 1.05 : 0.8; s += dustFig(c, e, of, x, 1060, S, t, q, i + 5, { dir: -1 }); });
    return s + motes(t, 40, '#C8B8A8', 0.4, 9);
  }
  const heroes = k === 'heroes';
  let s = blurBG(heroes || sh.sec === 18 ? 'wakanda' : 'titan', t, sh, heroes ? ['dusk'] : [], 0.25);
  const list = heroes ? [['s', 'sad', '', 360], ['k', 'shock', '', 760], ['z', 'sad', '', 1160], ['k', 'sad', '', 1560]] : [['k', 'shock', '', 300], ['k', 'sad', '', 700], ['k', 'shock', '', 1100], ['k', 'neutral', '', 1500]];
  list.forEach(([c, e, of, x], i) => { const q = clamp((lt - 0.3 - i * dur * 0.15) / (dur * 0.45)); s += dustFig(c, e, of, x, 1060, 0.95, t, q, i * 7 + (heroes ? 3 : 1)); });
  return s + motes(t, 30, '#C8B8A8', 0.35, 4);
};
// --- планета ---
UI.planet = (sh, t, lt) => {
  const dead = sh.args[0] === 'dead', dur = lt0(sh);
  let s = darkBG(t, '#05030A', 2);
  const R = 300, cx = 700, cy = 540;
  s += planetBall(cx, cy, R, dead ? '#C8603A' : '#9AD0A8', dead ? '#4A1A12' : '#5A4A9A');
  s += `<clipPath id="plC"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath><g clip-path="url(#plC)">`;
  const sh2 = (t * 20) % 600;
  s += [[-120, -80, 140, 90], [60, 40, 180, 110], [-40, 160, 120, 60], [140, -160, 100, 70]].map(([dx, dy, rx, ry], i) => `<ellipse cx="${f1(cx + dx + sh2 - 300)}" cy="${cy + dy}" rx="${rx}" ry="${ry}" fill="${dead ? '#7A3A22' : ['#7AB86A', '#C8A8E8'][i % 2]}" opacity="0.85"/>`).join('');
  if (dead) s += cracks(cx, cy, 1, 6, 9, 360, '#2A0A06', '#FF6A2A');
  s += `<circle cx="${cx + 120}" cy="${cy - 120}" r="${R}" fill="#000" opacity="0.25" transform="translate(${-R * 0.1},0)"/></g>`;
  // инфографика
  const px = 1180;
  if (!dead) {
    const k = clamp(lt / (dur * 0.85)), pop2 = Math.round(lerp(2, 9.6, ease.outCubic(k)) * 10) / 10;
    s += T(px, 260, 'ХАЛЫҚ', { size: 40, fam: 'Oswald', wt: 700, fill: '#C8B8E8', anc: 'start', ls: 6 }) + T(px, 360, `${pop2} МЛРД ↑`, { size: 92, fam: 'Oswald', wt: 700, fill: '#FF6A6A', anc: 'start' });
    ['СУ', 'ТАМАҚ', 'АУА'].forEach((nm, i) => { const y = 480 + i * 130, v = lerp(0.95, 0.18 + i * 0.06, ease.inOutSine(k)); s += T(px, y, nm, { size: 40, fam: 'Oswald', wt: 700, fill: '#E8E0F8', anc: 'start', ls: 4 }) + `<rect x="${px}" y="${y + 20}" width="560" height="40" rx="20" fill="#1E1A2E" stroke="#4A3E6A" stroke-width="3"/><rect x="${px}" y="${y + 20}" width="${f1(560 * v)}" height="40" rx="20" fill="${v < 0.35 ? '#E8402A' : '#5AC88A'}"/>`; });
  } else {
    s += T(px, 420, 'ТІРІ ЖАН', { size: 54, fam: 'Oswald', wt: 700, fill: '#E8C8B8', anc: 'start', ls: 8 }) + T(px, 600, '0', { size: 220, fam: 'Oswald', wt: 700, fill: '#FF5A3A', anc: 'start', op: f1(clamp((lt - 0.5) / 0.6)) });
    s += smokeFx(t, 5, 900, '#4A2A22', 0.3, 3);
  }
  return s;
};
// --- карта ---
UI.map = (sh, t, lt) => {
  const earth = sh.args[0] === 'earth', dur = lt0(sh);
  let s = darkBG(t, '#04030C', 17);
  s += `<g opacity="0.35">${[...Array(14)].map((_, i) => `<path d="M0,${i * 80} H1920" stroke="#3A3060" stroke-width="1.5"/>`).join('')}${[...Array(25)].map((_, i) => `<path d="M${i * 80},0 V1080" stroke="#3A3060" stroke-width="1.5"/>`).join('')}</g>`;
  const P = earth ? [[300, 760, '#8A6AC8', 'КЕМЕ'], [1500, 380, '#3A8AD8', 'ЖЕР']] : [[220, 800, '#C8A8E8', 'ТИТАН'], [600, 420, '#7AC88A', ''], [980, 700, '#D8A86A', ''], [1340, 330, '#9AD8E8', ''], [1700, 620, '#E88A8A', '']];
  const k = clamp(lt / (dur * 0.85));
  for (let i = 0; i < P.length - 1; i++) { const [x1, y1] = P[i], [x2, y2] = P[i + 1], q = clamp(k * (P.length - 1) - i); if (q <= 0) continue; s += `<path d="M${x1},${y1} L${f1(lerp(x1, x2, q))},${f1(lerp(y1, y2, q))}" stroke="${GOLD}" stroke-width="6" stroke-dasharray="18 14"/>`; }
  P.forEach(([x, y, c, nm], i) => { const on = k * (P.length - 1) >= i - 0.05; s += planetBall(x, y, earth && i === 1 ? 90 : 56, c, '#1A1430') + (on && nm ? T(x, y + (earth && i === 1 ? 150 : 110), nm, { size: 44, fam: 'Oswald', wt: 700, fill: '#F6F0FF', ls: 6 }) : '') + (on && !earth && i > 0 ? `<circle cx="${x}" cy="${y}" r="${f1(80 + 10 * Math.sin(t * 4))}" fill="none" stroke="#FF5A5A" stroke-width="4" opacity="0.7"/>` : ''); });
  if (earth) s += `<circle cx="1500" cy="380" r="${f1(130 + 20 * Math.sin(t * 5))}" fill="none" stroke="#FF5A5A" stroke-width="6"/>`;
  const seg2 = k * (P.length - 1), i0 = Math.min(P.length - 2, Math.floor(seg2)), qq = seg2 - i0, sx = lerp(P[i0][0], P[i0 + 1][0], qq), sy = lerp(P[i0][1], P[i0 + 1][1], qq), ang = Math.atan2(P[i0 + 1][1] - P[i0][1], P[i0 + 1][0] - P[i0][0]) * 57.3;
  s += `<g transform="translate(${f1(sx)},${f1(sy)}) rotate(${f1(ang)}) scale(0.35)">${alienShip(0, 0, 1, t)}</g>`;
  return s;
};
// --- пышақ ---
UI.knife = (sh, t, lt) => {
  let s = blurBG('zeh', t, sh, [], 0.3);
  const settle = Math.exp(-lt * 1.2), a = Math.sin(lt * 4) * 22 * settle;
  // күлгін жұдырық + көтерілген сұқ саусақ
  s += `<rect x="925" y="600" width="70" height="250" rx="35" fill="#8E6EAE" stroke="${OL}" stroke-width="7"/><path d="M945,640 H975" stroke="#5E4282" stroke-width="5"/>`;
  s += `<path d="M760,1080 L790,860 Q800,780 880,770 H1080 Q1160,780 1170,860 L1190,1080Z" fill="#8E6EAE" stroke="${OL}" stroke-width="7" stroke-linejoin="round"/>` + [0, 1, 2].map(j => `<rect x="${1000 + j * 52}" y="760" width="56" height="110" rx="26" fill="#8E6EAE" stroke="${OL}" stroke-width="7"/>`).join('') + `<path d="M820,900 Q880,860 930,880" stroke="#5E4282" stroke-width="6" fill="none"/><rect x="820" y="800" width="120" height="60" rx="30" fill="#8E6EAE" stroke="${OL}" stroke-width="7" transform="rotate(-20 880 830)"/>`;
  // екі жүзді пышақ — саусақ ұшында теңгеріледі
  s += `<g transform="translate(960,596) rotate(${f1(a)})"><path d="M-330,0 L-90,-26 L-60,0 L-90,26Z M330,0 L90,-26 L60,0 L90,26Z" fill="#D8DEE8" stroke="${OL}" stroke-width="6" stroke-linejoin="round"/><path d="M-320,-2 L-100,-18 M320,-2 L100,-18" stroke="#fff" stroke-width="5" opacity="0.8"/><rect x="-62" y="-18" width="124" height="36" rx="12" fill="#6A3A5A" stroke="${OL}" stroke-width="6"/><circle r="12" fill="${GOLD}" stroke="${OL}" stroke-width="4"/></g>`;
  if (settle < 0.25) s += `<circle cx="960" cy="596" r="${f1(260 + 20 * Math.sin(t * 3))}" fill="url(#lampG)" opacity="0.5"/>`;
  return s;
};
// --- тастар ---
const SNAME = ['КҮШ', 'КЕҢІСТІК', 'ШЫНДЫҚ', 'ЖАН', 'УАҚЫТ', 'АҚЫЛ'];
UI.stones = (sh, t, lt) => {
  const k = sh.args[0] || '';
  let s = darkBG(t, '#04020A', 23);
  if (!k) { // ежелгі аңыз: алтын сақина, тас кітап
    const o = ease.outCubic(clamp(lt / 1.2));
    s += `<g transform="translate(960,520) rotate(${f1(t * 8)})" opacity="${f1(o)}">${[0, 1, 2].map(i => `<circle r="${280 - i * 60}" fill="none" stroke="${GOLD}" stroke-width="${6 - i}" stroke-dasharray="${20 + i * 10} 14" opacity="0.7"/>`).join('')}</g>`;
    s += STC.map((c, i) => { const a = i / 6 * 6.283 + t * 0.3; return `<circle cx="${f1(960 + Math.cos(a) * 200)}" cy="${f1(520 + Math.sin(a) * 200)}" r="12" fill="${c}" opacity="${f1(o * 0.8)}"/>`; }).join('');
    return s + motes(t, 50, '#E8D8B0', 0.4, 5);
  }
  if (k === 'six') { // үлкен жарылыс → алты тас шеңберге шашырайды
    const q = ease.outCubic(clamp((lt - 0.3) / 1.6));
    s += `<circle cx="960" cy="520" r="${f1(40 + q * 900)}" fill="#FFFFFF" opacity="${f1(0.8 * (1 - q))}"/>` + shockRing(960, 520, clamp(lt / 1.2), 1400, 1000, '#F4E8FF', 50);
    STC.forEach((_, i) => { const a = i / 6 * 6.283 - 1.57 + t * 0.2 * q; s += gem(960 + Math.cos(a) * 330 * q, 520 + Math.sin(a) * 330 * q, 30 + 10 * q, i, t); });
    return s + flashR(lt, 0.3, 0.4, '#FFFFFF', 0.9);
  }
  // атаулар: Кеңістік, Ақыл, Шындық, Күш, Уақыт, Жан — дыбыспен реті бірдей
  const ORD = [1, 5, 2, 0, 4, 3];
  ORD.forEach((i, j) => { const tin = 0.2 + j * 0.75, kk = popIn(lt, tin, 0.35); if (lt < tin) return; const x = 210 + j * 300; s += `<g transform="translate(${x},470) scale(${sc(kk)})">${gem(0, 0, 62, i, t, { halo: 2 })}</g>` + T(x, 640, SNAME[i], { size: 46, fam: 'Oswald', wt: 700, fill: STC[i], stroke: OL, sw: 6, op: f1(clamp((lt - tin) / 0.3)) }); });
  return s;
};
// --- жұлдыз ұстаханасы ---
UI.forge = (sh, t, lt) => {
  const hit = 0.5;
  let s = darkBG(t, '#05030A', 29);
  // өлі емес жұлдыз + айналасындағы алып сақиналар
  s += `<circle cx="960" cy="420" r="${f1(170 + 8 * Math.sin(t * 6))}" fill="#FFF0C8"/><circle cx="960" cy="420" r="460" fill="url(#orgG)"/>`;
  s += [0, 1, 2].map(i => `<ellipse cx="960" cy="420" rx="${560 + i * 120}" ry="${120 + i * 30}" fill="none" stroke="#5A5A6A" stroke-width="${28 - i * 6}" transform="rotate(${-12 + i * 10} 960 420)"/><ellipse cx="960" cy="420" rx="${560 + i * 120}" ry="${120 + i * 30}" fill="none" stroke="${OL}" stroke-width="3" transform="rotate(${-12 + i * 10} 960 420)"/>`).join('');
  // балқыған металл ағыны → қалып
  const q = clamp((lt - hit) / 2.2);
  s += `<path d="M960,600 C970,700 950,780 960,${f1(800 + q * 60)}" stroke="#FFB45A" stroke-width="${f1(26 + 6 * Math.sin(t * 20))}" fill="none" stroke-linecap="round"/><path d="M960,600 C970,700 950,780 960,${f1(800 + q * 60)}" stroke="#FFF0C8" stroke-width="8" fill="none"/>`;
  s += `<g transform="translate(960,960)"><path d="M-320,-80 H320 L280,90 H-280Z" fill="#3A3640" stroke="${OL}" stroke-width="6"/><g transform="scale(0.55) translate(0,-150)" opacity="${f1(0.4 + 0.6 * q)}">${bigGlove(0, 0, 1, t, 0, {}).replace(new RegExp(GOLD, 'g'), `rgb(255,${Math.round(lerp(150, 200, q))},${Math.round(lerp(60, 70, q))})`)}</g></g>`;
  s += embers(t, '#FFB45A', 40, 8) + flashR(lt, hit, 0.4, '#FFF4D8', 0.9);
  return wrapShake(s, shake(lt, hit, 20, 0.7));
};
// --- жеке тас ---
UI.stone = (sh, t, lt) => {
  const kind = sh.args[0] || 'power', i = SK[kind], dur = lt0(sh), c = STC[i];
  const shatter = kind === 'mind' && /жой/.test(sh.text || '');
  let s = rect(0, 0, W, H, '#05030A') + stars(t, 120, 40 + i, 1080) + `<radialGradient id="stG${i}" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="${c}" stop-opacity="0.45"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient><circle cx="760" cy="520" r="${f1(560 + 30 * Math.sin(t * 2))}" fill="url(#stG${i})"/>`;
  const fly0 = dur * 0.55, fq = clamp((lt - fly0) / 0.6), fe = ease.inOutSine(fq);
  // ерекше көрініс
  let cx = 760, cy = 520, R = 80;
  if (kind === 'space') { const cr = clamp((lt - 0.8) / 1.0); if (cr < 1) s += `<g transform="translate(760,520) rotate(${f1(t * 20)})"><rect x="-120" y="-120" width="240" height="240" fill="#9AE8FF" opacity="${f1(0.5 * (1 - cr))}" stroke="#E8FBFF" stroke-width="6"/></g>`; s += [0, 1, 2].map(j => `<ellipse cx="760" cy="520" rx="${f1(200 + j * 90 + 30 * Math.sin(t * 3 + j))}" ry="${f1(70 + j * 30)}" fill="none" stroke="#5AB4FF" stroke-width="5" opacity="0.5" transform="rotate(${f1(t * 40 + j * 60)} 760 520)"/>`).join(''); }
  if (kind === 'reality') { for (let j = 0; j < 7; j++) { const a = t * 1.5 + j; s += `<path d="M760,520 Q${f1(760 + Math.cos(a) * 300)},${f1(520 + Math.sin(a * 1.3) * 260)} ${f1(760 + Math.cos(a + 1) * 420)},${f1(520 + Math.sin(a + 1) * 320)}" stroke="#C8202A" stroke-width="${12 - j}" fill="none" opacity="0.6"/>`; } }
  if (kind === 'time') { const op = ease.outCubic(clamp(lt / 1.0)); s += `<g transform="translate(760,520)"><circle r="190" fill="#2A6A3A" stroke="${GOLD}" stroke-width="14"/><path d="M-170,0 Q0,${f1(-150 * op)} 170,0 Q0,${f1(150 * op)} -170,0Z" fill="#05030A" stroke="${GOLD}" stroke-width="8"/>${[...Array(12)].map((_, j) => `<path d="M${f1(Math.cos(j * 0.5236) * 200)},${f1(Math.sin(j * 0.5236) * 200)} L${f1(Math.cos(j * 0.5236) * 228)},${f1(Math.sin(j * 0.5236) * 228)}" stroke="${GOLD}" stroke-width="8"/>`).join('')}</g>`; R = 60 * op; }
  if (kind === 'power') { s += `<circle cx="760" cy="520" r="160" fill="#4A2A6A" stroke="#8A6AA8" stroke-width="8" opacity="${f1(clamp(1 - lt / 0.8))}"/>`; s += shockRing(760, 520, clamp(lt / 0.8), 900, 900, '#C88AFF', 40); }
  if (kind === 'mind') {
    if (shatter) { const q = clamp((lt - 1.2) / 1.6); if (q <= 0) s += gem(760, 520, 80, i, t); else { const r = rnd(4); for (let j = 0; j < 40; j++) { const a = r() * 6.28, d = q * (200 + r() * 700); s += `<path d="M${f1(760 + Math.cos(a) * d)},${f1(520 + Math.sin(a) * d)} l${f1(8 + r() * 14)},${f1(-6 - r() * 10)} l${f1(4)},${f1(14)}Z" fill="${c}" opacity="${f1(1 - q * 0.6)}"/>`; } s += flashR(lt, 1.2, 0.4, '#FFF8D0', 0.9); } return s + (q > 0 ? `<circle cx="760" cy="520" r="${f1(200 + q * 600)}" fill="${c}" opacity="${f1(0.3 * (1 - q))}"/>` : ''); }
    const q = 1 - ease.outCubic(clamp(lt / 1.4)); if (q > 0.02) { const r = rnd(4); for (let j = 0; j < 40; j++) { const a = r() * 6.28, d = q * (200 + r() * 700); s += `<path d="M${f1(760 + Math.cos(a) * d)},${f1(520 + Math.sin(a) * d)} l${f1(8 + r() * 14)},${f1(-6 - r() * 10)} l4,14Z" fill="${c}"/>`; } }
    R = 80 * (1 - q);
  }
  // тас → қолғапқа
  const gx = 1480, gy = 600, GS = 0.75, [sx, sy] = SLOT[i];
  const tx = gx + sx * GS, ty = gy + sy * GS;
  cx = lerp(760, tx, fe); cy = lerp(520, ty, fe) - Math.sin(fe * Math.PI) * 120;
  const lit = SLOT.map((_, j) => j < i || (j === i && fq >= 1) ? 1 : 0);
  s += `<g opacity="${f1(clamp(lt / 0.6))}">${bigGlove(gx, gy, GS, t, 0, { lit, rot: -6 })}</g>`;
  if (fq < 1 && R > 2) s += gem(cx, cy, R * lerp(1, 0.3, fe), i, t);
  if (fq >= 1) s += `<circle cx="${f1(tx)}" cy="${f1(ty)}" r="${f1(60 + (lt - fly0 - 0.6) * 300)}" fill="none" stroke="${c}" stroke-width="10" opacity="${f1(clamp(1 - (lt - fly0 - 0.6) * 2))}"/>` + flashR(lt, fly0 + 0.6, 0.3, c, 0.35);
  s += T(760, 860, SNAME[i] + ' ТАСЫ', { size: 64, fam: 'Oswald', wt: 700, fill: c, stroke: OL, sw: 8, ls: 6, op: f1(clamp((lt - 0.3) / 0.4) * (1 - fe)) });
  return s;
};
// --- шайқас ---
UI.fight = (sh, t, lt) => {
  const k = sh.args[0] || 'army', dur = lt0(sh);
  if (k === 'hulk') {
    const hit = 0.9;
    let s = blurBG('asgard', t, sh, [], 0.3);
    const app = ease.outCubic(clamp(lt / hit)), fly = clamp((lt - hit) / 1.2);
    const gx = lt < hit ? lerp(200, 760, app) : 760 - ease.outCubic(fly) * 700, gyy = 1080 - (lt < hit ? 0 : Math.sin(fly * Math.PI) * 220);
    s += fig('g', lt < hit ? 'angry' : 'shock', lt < hit ? 'run' : '', '', gx, gyy, 0.95, t, { rot: lt < hit ? 0 : -ease.outCubic(fly) * 70 });
    s += fig('h', 'angry', lt > hit - 0.25 ? 'punch' : '', 'armor', 1300, 1080, 0.95, t, { dir: -1, flip: 1, extra: { flags: ['gauntlet'] } });
    if (lt > hit) s += burst(900, 560, 150 * (1 - fly * 0.5), '#FFF4C0', 4) + debris(900, 900, fly, 3, 24, ['#5A4636', '#7A6A4A', '#3A3028'], 0.8);
    s += flashR(lt, hit, 0.3, '#FFFFFF', 0.8) + (lt > hit ? popWord('ГҮРС!', t, sh.t0 + hit, 600, 260, 100, -6) : '');
    return wrapShake(s, shake(lt, hit, 26, 0.7));
  }
  if (k === 'heroes') {
    let s = blurBG('ruins', t, sh, ['dusk'], 0.25);
    // Стрэндждің сиқыр шеңбері + Темір адамның сәулесі
    s += `<g transform="translate(560,560) rotate(${f1(t * 40)})">${[0, 1].map(j => `<circle r="${150 - j * 40}" fill="none" stroke="#FFA83A" stroke-width="8" stroke-dasharray="14 10" opacity="0.9"/>`).join('')}<path d="M-110,0 L0,-110 L110,0 L0,110Z" fill="none" stroke="#FFC86A" stroke-width="5"/></g>`;
    s += fig('s', 'angry', 'point', '', 400, 1080, 0.85, t, { dir: 1 });
    const iy = 560 + Math.sin(t * 3) * 20;
    s += fig('i', 'angry', 'point', '', 800, iy + 520, 0.7, t, { dir: 1 }) + `<path d="M${f1(800 + 90)},${f1(iy + 120)} L1420,640" stroke="#9AE8FF" stroke-width="${f1(18 + 6 * Math.sin(t * 30))}" opacity="0.85"/><path d="M${f1(800 + 90)},${f1(iy + 120)} L1420,640" stroke="#fff" stroke-width="6"/><circle cx="800" cy="${f1(iy + 600)}" r="40" fill="url(#cyanG)"/>`;
    s += fig('h', 'angry', 'fist', 'armor', 1500, 1080, 0.95, t, { dir: -1, flip: 1, extra: { flags: ['gauntlet'] } }) + `<circle cx="1420" cy="640" r="${f1(110 + 20 * Math.sin(t * 9))}" fill="url(#purG)"/>` + burst(1420, 640, 70, '#E8FBFF', 6);
    return wrapShake(s, shake(lt, 0.3, 12, 0.5));
  }
  // army: Ваканда даласында екі әскер
  let s = blurBG('wakanda', t, sh, sh.sec === 20 ? ['dusk'] : [], 0.15);
  const r = rnd(sh.i);
  for (let row = 0; row < 3; row++) for (let j = 0; j < 9; j++) { const side = j < 4 ? -1 : 1, base = side < 0 ? 140 + j * 150 : 1780 - (j - 5) * 150, x = base + side * -1 * ((lt * 90) % 120), y = 820 + row * 90, S = 0.32 + row * 0.12;
    s += fig(side < 0 ? 'k' : 'o', 'angry', 'run', '', x, y, S, t, { seed: j + row * 9, dir: side < 0 ? 1 : -1, flip: side > 0 ? 1 : 0, extra: { scene: 'wakanda' } }); }
  for (let j = 0; j < 4; j++) { const ph = ((lt * 0.8 + j * 0.31) % 1); s += `<circle cx="${f1(400 + j * 380 + r() * 60)}" cy="${f1(760 - ph * 60)}" r="${f1(40 + ph * 160)}" fill="url(#orgG)" opacity="${f1(1 - ph)}"/>` + burst(400 + j * 380, 760, 50 * (1 - ph) + 10, '#FFE8B0', j); }
  s += alienShip(((t * 80) % 2400) - 200, 200, 0.6, t) + smokeFx(t, 8, 900, '#3A3034', 0.4, 6);
  return wrapShake(s, shake(lt, 0.15, 14, 0.5));
};
// --- балта ---
function axeShape(x, y, s, rot) { return `<g transform="translate(${f1(x)},${f1(y)}) rotate(${f1(rot)}) scale(${s})"><path d="M0,-40 V360" stroke="#6A4A2A" stroke-width="34" stroke-linecap="round"/><path d="M0,-40 V360" stroke="${OL}" stroke-width="4" fill="none" stroke-dasharray="40 30"/><path d="M-20,-60 Q-230,-120 -260,40 Q-150,0 -20,40Z" fill="#B8C0CC" stroke="${OL}" stroke-width="7" stroke-linejoin="round"/><path d="M20,-60 H110 V40 H20Z" fill="#9AA2AE" stroke="${OL}" stroke-width="7"/><path d="M-240,20 Q-150,-20 -40,20" stroke="#E8FBFF" stroke-width="7" fill="none"/><circle cx="0" cy="-10" r="22" fill="#5AB4FF" stroke="${OL}" stroke-width="5"/></g>`; }
function bolt(x1, y1, x2, y2, seed, t) { const r = rnd(seed + Math.floor(t * 12)); let d = `M${x1},${y1}`; for (let i = 1; i <= 8; i++) d += ` L${f1(lerp(x1, x2, i / 8) + (i < 8 ? (r() - 0.5) * 120 : 0))},${f1(lerp(y1, y2, i / 8))}`; return `<path d="${d}" stroke="#9AE8FF" stroke-width="14" fill="none" opacity="0.6"/><path d="${d}" stroke="#F4FBFF" stroke-width="5" fill="none"/>`; }
UI.axe = (sh, t, lt) => {
  const dur = lt0(sh);
  if (sh.sec === 19) { // бақтағы соңғы сәт — балта көтеріледі (силуэт)
    let s = blurBG('garden', t, sh, ['dusk'], 0.35) + rect(0, 0, W, H, '#1A1030', 'opacity="0.35"');
    const up = ease.outCubic(clamp(lt / 1.2));
    s += fig('r', 'angry', 'lift', '', 960, 1100, 1.1, t, { filter: 'gSil' });
    s += axeShape(960, lerp(420, 190, up), 0.7, 0) + (lt > 1.2 ? bolt(960, -40, 960, 150, 3, t) : '') + flashR(lt, dur - 0.35, 0.35, '#F4FBFF', 0.9);
    return s;
  }
  let s = `<rect width="${W}" height="${H}" fill="url(#skyR)"/>` + rect(0, 0, W, H, '#05061A', 'opacity="0.6"');
  const hit = dur * 0.55, q = ease.inOutSine(clamp(lt / hit));
  if (Math.sin(t * 23) > 0.3 || lt > hit) s += bolt(300, -20, 700, 700, 1, t) + bolt(1600, -20, 1300, 600, 2, t);
  s += axeShape(lerp(1700, 960, q), lerp(-200, 460, q), lerp(0.4, 1.4, q), lerp(-220, 0, q) + (lt < hit ? t * 0 : 0));
  if (lt > hit) s += (lt < hit + 0.5 ? burst(960, 540, 140 * (1 - (lt - hit) * 1.5), '#E8FBFF', 2) : '') + shockRing(960, 540, clamp((lt - hit) / 0.8), 1500, 800, '#9AE8FF', 40);
  s += flashR(lt, hit, 0.4, '#F4FBFF', 0.9);
  return wrapShake(s, shake(lt, hit, 24, 0.7));
};
// --- жартастан құлау (алыс силуэт, зорлықсыз) ---
UI.fall = (sh, t, lt) => {
  const dur = lt0(sh), q = ease.inOutSine(clamp(lt / dur));
  let s = `<rect width="${W}" height="${H}" fill="url(#skyVor)"/>` + stars(t, 80, 5, 1080);
  s += `<radialGradient id="flM" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#C8B8F0" stop-opacity="0.8"/><stop offset="1" stop-color="#2A1E4A" stop-opacity="0"/></radialGradient><ellipse cx="960" cy="760" rx="${f1(500 - q * 200)}" ry="${f1(300 - q * 120)}" fill="url(#flM)"/>`;
  // жартас қабырғалары (жоғарыдан төмен қарау)
  s += `<path d="M0,0 L760,0 L700,300 L780,600 L660,1080 H0Z" fill="#2A2638" stroke="${OL}" stroke-width="4"/><path d="M1920,0 L1180,0 L1260,320 L1150,640 L1280,1080 H1920Z" fill="#322C42" stroke="${OL}" stroke-width="4"/>`;
  const S = lerp(1.0, 0.12, q), y = lerp(420, 760, q);
  s += `<g transform="translate(960,${f1(y)}) rotate(${f1(lt * 20)}) scale(${f1(S * 1000) / 1000}) translate(0,${f1(hOf('z', '') / 2)})">${person('z', 'neutral', 'up', '', { t, seed: 2, k: S })}</g>`;
  s += smokeFx(t, 6, 900, '#8A7AAA', 0.35, 2) + `<rect width="${W}" height="${H}" fill="#000" opacity="${f1(q * 0.25)}"/>`;
  return s;
};
// --- жан әлемі (қызғылт сары) ---
UI.soul = (sh, t, lt) => {
  let s = `<linearGradient id="slG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E86A2A"/><stop offset="0.55" stop-color="#FFB45A"/><stop offset="1" stop-color="#FFE0A8"/></linearGradient><rect width="${W}" height="${H}" fill="url(#slG)"/>`;
  s += `<rect x="0" y="720" width="${W}" height="360" fill="#E8904A" opacity="0.8"/>` + [...Array(10)].map((_, i) => `<path d="M${(i * 230 + t * 20) % W},${760 + (i % 4) * 70} h${80 + (i % 3) * 40}" stroke="#FFE8C8" stroke-width="4" opacity="0.6"/>`).join('');
  s += motes(t, 40, '#FFF0D0', 0.5, 6);
  if (sh.args[0] === 'kid') { // кішкентай Гамора, қақпа
    s += `<g transform="translate(1340,740)"><path d="M-110,0 V-300 Q0,-380 110,-300 V0" fill="none" stroke="#8A4A2A" stroke-width="26"/><path d="M-110,0 V-300 Q0,-380 110,-300 V0" fill="none" stroke="${OL}" stroke-width="4"/></g>`;
    s += fig('z', 'sad', '', 'kid', 1340, 760, 0.85, t, { dir: -1 }) + fig('h', 'sad', '', 'armor', 560, 900, 0.75, t, { dir: 1, extra: { flags: ['gauntlet'] } });
    s += `<ellipse cx="1340" cy="764" rx="120" ry="16" fill="#C86A2A" opacity="0.6"/><ellipse cx="560" cy="904" rx="180" ry="20" fill="#C86A2A" opacity="0.6"/>`;
    return s;
  }
  // Танос су ішінде оянады, қолынан жан тасы жарқырайды
  const up = ease.outCubic(clamp((lt - 0.6) / 1.8));
  s += fig('h', 'sad', 'kneel', 'armor', 900, 960, 0.95, t, { dir: 1 }) + `<ellipse cx="900" cy="964" rx="260" ry="26" fill="#C86A2A" opacity="0.6"/>`;
  s += gem(1180, lerp(860, 520, up), 40, 3, t) + `<circle cx="1180" cy="${f1(lerp(860, 520, up))}" r="${f1(180 + 20 * Math.sin(t * 4))}" fill="url(#orgG)"/>`;
  return s;
};
// --- соңғы карта ---
UI.endcard = (sh, t, lt) => {
  const rt = t - sh.run0, q = sh.args[0] || '';
  let s = BG.garden(t, { flags: ['dusk'], chars: [], i: 0 }).bg + `<rect width="${W}" height="${H}" fill="#05030E" opacity="0.4"/>`;
  const k1 = ease.outBack(clamp(rt / 0.4));
  const ln = wrap(q, 26);
  s += `<g transform="translate(960,130) scale(${f1(lerp(0.3, 1, k1) * 100) / 100})">${ln.map((l, i) => T(0, i * 92, l, { size: 80, fam: 'Oswald', wt: 700, fill: GOLD, stroke: OL, sw: 12, ls: 2 })).join('')}</g>`;
  s += `<circle cx="960" cy="820" r="380" fill="url(#purG)" opacity="0.6"/>` + fig('h', rt > 3 ? 'think' : 'neutral', rt > 3 ? 'think' : 'fist', 'armor', 960, 1110, 600 / hOf('h', 'armor'), t, { dir: 1, extra: { flags: ['gauntlet'] } });
  const chip = (x, txt, col, tin) => { if (rt < tin) return ''; const k = ease.outBack(clamp((rt - tin) / 0.25)), cw = Math.max(380, txt.length * 34 + 90); return `<g transform="translate(${x},500) scale(${f1(lerp(0.3, 1, k) * 100) / 100}) rotate(${x < 960 ? -4 : 4})"><rect x="${-cw / 2}" y="-70" width="${cw}" height="140" rx="70" fill="${col}" stroke="${OL}" stroke-width="7"/>${T(0, 20, txt, { size: 50, wt: 900, fill: '#fff', stroke: OL, sw: 6 })}</g>`; };
  s += chip(380, 'ИӘ, ЕТЕР ЕДІМ', '#7A3AC8', 0.9) + chip(1540, 'ЖОҚ, ЕШҚАШАН', '#C8202F', 1.7);
  if (rt > 3.4) s += popWord('КОММЕНТКЕ ЖАЗ!', t, sh.run0 + 3.4, 480, 820, 62, -4);
  if (rt > 5) { const k = ease.outBack(clamp((rt - 5) / 0.25)); s += `<g transform="translate(1610,930) scale(${f1(lerp(0.3, 1, k) * 100) / 100})"><rect x="-280" y="-54" width="560" height="108" rx="20" fill="#E8302A" stroke="${OL}" stroke-width="6"/>${T(0, 17, 'АРНАҒА ЖАЗЫЛ', { size: 46, wt: 900, fill: '#fff' })}</g>`; }
  return s;
};
// --- превью ---
UI.thumb = (sh, t, lt) => {
  window.TN_ST = 6;
  let s = `<clipPath id="thL"><path d="M0,0 L900,0 L760,1080 L0,1080Z"/></clipPath><g clip-path="url(#thL)">${BG.titan(0.5, { flags: ['dusk'], chars: [], i: 1 }).bg}<rect width="${W}" height="${H}" fill="#0A0620" opacity="0.35"/>`;
  const sp = castSpec('h', 'kid', 0, {}), S = 3.2, hc = sp.leg + sp.torso + sp.neck + sp.ry * 0.82;
  s += `<g transform="translate(430,${f1(560 + hc * S)}) scale(${S})">${person('h', 'sad', '', 'kid', { t: 0.3, seed: 1, k: S, gaze: 0.5, dir: 1 })}</g></g>`;
  s += `<clipPath id="thR"><path d="M900,0 L1920,0 L1920,1080 L760,1080Z"/></clipPath><g clip-path="url(#thR)">${rect(0, 0, W, H, '#05030E')}${nebula(0.5, 3)}${stars(0.5, 120, 3, 1080)}<circle cx="1400" cy="560" r="700" fill="url(#purG)" opacity="0.9"/>`;
  const gp = castSpec('h', 'armor', 0, {}), G = 2.1, gh = gp.leg + gp.torso + gp.neck + gp.ry * 0.82;
  s += `<g transform="translate(1420,${f1(500 + gh * G)}) scale(${G})">${person('h', 'angry', 'fist', 'armor', { t: 0.3, seed: 1, k: G, gaze: -0.3, dir: -1, flags: ['gauntlet'] })}</g></g>`;
  s += `<path d="M900,0 L760,1080" stroke="${GOLD}" stroke-width="30"/><path d="M900,0 L760,1080" stroke="${OL}" stroke-width="7" transform="translate(-20,0)"/><path d="M900,0 L760,1080" stroke="${OL}" stroke-width="7" transform="translate(20,0)"/>`;
  s += `<rect width="${W}" height="${H}" fill="url(#vig)" opacity="0.7"/>`;
  s += `<g transform="translate(400,170) rotate(-4)">${T(0, 0, 'БАЛА', { size: 170, fam: 'Montserrat', wt: 900, fill: '#FFFFFF', stroke: OL, sw: 24 })}</g>`;
  s += `<g transform="translate(1440,1000) rotate(-4)">${T(0, 0, 'ТАНОС', { size: 220, fam: 'Montserrat', wt: 900, fill: GOLD, stroke: OL, sw: 28 })}</g>`;
  s += `<g transform="translate(830,560)"><circle r="92" fill="#7A3AC8" stroke="#fff" stroke-width="10"/><path d="M-40,0 H30 M5,-34 L40,0 L5,34" stroke="#fff" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g>`;
  s += `<g transform="translate(300,960) rotate(5)"><rect x="-200" y="-68" width="400" height="126" rx="20" fill="#E8302A" stroke="#fff" stroke-width="9"/>${T(0, 26, '6 ТАС', { size: 92, fam: 'Oswald', wt: 700, fill: '#fff', stroke: OL, sw: 5 })}</g>`;
  return s;
};
const EXTRA_DEFS = `<defs><filter id="gSil" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0.02  0 0 0 0 0.05  0 0 0 0 0.03  0 0 0 1 0"/></filter><filter id="gSilG" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0.45  0 0 0 0 1  0 0 0 0 0.35  0 0 0 1 0"/></filter><filter id="gSilGr" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.1 0.1 0 0 0.02  0.15 0.3 0.05 0 0.1  0.05 0.1 0 0 0.02  0 0 0 1 0"/></filter><filter id="gCCTV" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.25 0.5 0.1 0 0.05  0.3 0.6 0.12 0 0.1  0.25 0.5 0.1 0 0.05  0 0 0 1 0"/></filter></defs>`;
UI.chapter = (sh, t, lt) => '';
function chapterCard(t, num, title, k0, k1) {
  const lt = t - k0, dur = k1 - k0, a = Math.min(clamp(lt / 0.35), clamp((dur - lt) / 0.35));
  let s = rect(0, 0, W, H, '#020302') + `<circle cx="960" cy="560" r="${f1(700 + lt * 60)}" fill="url(#purG)" opacity="${f1(0.3 + 0.08 * Math.sin(t * 3))}"/>` + motes(t, 50, '#C88AFF', 0.35, 31) + smokeFx(t, 6, 1100, '#1A0E2A', 0.4, 5);
  const k = ease.outCubic(clamp((lt - 0.15) / 1.2)), ls = lerp(60, 18, k), lw = lerp(0, 520, ease.outCubic(clamp((lt - 0.05) / 0.8)));
  s += `<text x="960" y="430" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="44" fill="${GRN}" letter-spacing="${f1(lerp(30, 14, k))}" opacity="${f1(clamp(lt / 0.5))}">${esc(num)}</text>`;
  s += `<path d="M${f1(960 - lw)},470 H${f1(960 + lw)}" stroke="${GRN}" stroke-width="3" opacity="0.8"/>`;
  s += `<text x="960" y="600" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="${title.length > 12 ? 100 : 140}" fill="#F4FFE8" letter-spacing="${f1(ls)}" opacity="${f1(k)}">${esc(title)}</text>`;
  s += `<path d="M${f1(960 - lw * 0.6)},650 H${f1(960 + lw * 0.6)}" stroke="#F4FFE8" stroke-width="2" opacity="0.4"/>`;
  return `<g opacity="${f1(a)}">${s}${letterbox(90)}</g>`;
}
const CH = []; (function () { const c = (TL.cfg && TL.cfg.chapters) || {}; for (const k of Object.keys(c)) { const sec = TL.sections[+k]; if (!sec) continue; CH.push([sec.off - 2.7, sec.off - 0.05, c[k][0], c[k][1]]); } })();
window.HK_CHAPTERS = CH;

// ===== сборка кадра =====
let cache = { i: -1 };
function shotAt(t) { const S = TL.shots; if (cache.i >= 0 && S[cache.i].t0 <= t && t < S[cache.i].t1) return S[cache.i]; let lo = 0, hi = S.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (S[m].t0 <= t) lo = m; else hi = m - 1; } cache.i = lo; return S[lo]; }
const NOVIG = ['title', 'black', 'endcard', 'thumb', 'map', 'planet', 'stones', 'stone', 'gauntlet', 'snap', 'forge', 'soul'];
window.renderFrame = function (t) {
  const sh = shotAt(t), lt = t - sh.t0, flags = sh.flags || [];
  { const m = /^(\d)\/6/.exec(sh.badge || ''); window.TN_ST = m ? +m[1] : 6; window.TN_GL = !!(m && +m[1] >= 1); window.TN_BURNT = 0; }
  let body = UI[sh.scene] ? UI[sh.scene](sh, t, lt) : sh.scene === 'hero' ? heroClose(sh, t, lt) : locationShot(sh, t, lt);
  if (flags.includes('shake') && lt < 0.9 && !['capsule'].includes(sh.scene)) { const a = 24 * (1 - lt / 0.9), dx = Math.sin(lt * 87) * a, dy = Math.cos(lt * 71) * a * 0.7; body = `<g transform="translate(960,540) scale(1.05) translate(${f1(-960 + dx)},${f1(-540 + dy)})">${body}</g>`; }
  if (flags.includes('rain') && !['title'].includes(sh.scene)) body += rainFx(t, sh.scene === 'hero' ? 0.7 : 1);
  if (!UI[sh.scene] && !flags.includes('rain')) body += motes(t, 18, flags.includes('night') ? '#C8D8FF' : '#FFF4D8', 0.3, sh.i + 3);
  if (!NOVIG.includes(sh.scene)) body += `<rect width="${W}" height="${H}" fill="url(#vig)"/>`;
  if (flags.includes('dark')) body += rect(0, 0, W, H, '#000', 'opacity="0.35"');
  if (flags.includes('flash') && sh.scene !== 'black' && lt < 0.35) body += `<rect width="${W}" height="${H}" fill="#F4F0FF" opacity="${f1(0.9 * (1 - lt / 0.35))}"/>`;
  if (sh.sec === 1) body += letterbox(70);
  body += pop(sh, t);
  const cta = TL.cfg && TL.cfg.cta; if (cta != null && sh.sec === cta) body += ctaOverlay(t, t - (TL.sections[cta] ? TL.sections[cta].off : sh.t0));
  let ch = ''; for (const [a, b, n, ti] of CH) if (t >= a && t < b) ch = chapterCard(t, n, ti, a, b);
  if (ch) body += ch; else body += badge(sh) + subs(sh, t);
  const fadeIn = clamp(t / 0.3), fadeOut = clamp((t - (TL.duration - 0.8)) / 0.8);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${DEFS}${EXTRA_DEFS}${body}${fadeIn < 1 ? `<rect width="${W}" height="${H}" fill="#000" opacity="${f1(1 - fadeIn)}"/>` : ''}${fadeOut > 0 ? `<rect width="${W}" height="${H}" fill="#000" opacity="${f1(fadeOut)}"/>` : ''}</svg>`;
};
window.TN_UI = UI;
})();
