// «Molodoy»: UI-сцены, кадр локации, крупный план, кино-оверлеи (тарау-карталар, letterbox, пыль, дрожь), субтитры, renderFrame.
(function () {
const B = window.SM, Wd = window.SMW, { W, H, OL, f1, esc, rnd, wrap, T, lines, clamp, lerp, ease, person, castSpec } = B;
const { BG, DEFS, rainFx, snowFx, stars, moon, cloudD, cloudsN, box, rect, sunR, sunY, truck, bus, decoCity, skyline, smokeFx, fireFx, earth, tank, heli, jeep, taxi, dustTrail, gammaCore, screenG, mesa, cactus, desertSky, desertLand, nyBlock, waterTower, streetLamp, bookStack, PAL } = Wd;
const TL = window.TL; window.DURATION = TL.duration;
const YEL = '#FFD84A', GRN = '#3ED8F0';
const lt0 = sh => Math.max(0.5, sh.t1 - sh.t0);
const sm = (a, b, x) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const kindOf = (sh, list, def) => (sh.args && sh.args[0] && list.includes(sh.args[0]) ? sh.args[0] : (sh.flags || []).find(f => list.includes(f))) || def;
const BIG = (code, outfit) => code === 'g' || (code === 'v' && outfit !== 'human') || (code === 'r' && outfit === 'red');
const scOf = (code, outfit) => BIG(code, outfit) ? 1.3 : 1;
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
  return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${sc})">${burst(0, -size * 0.32, rx, '#0A8AB0', txt.length, 1, ry)}<text text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="${size}" fill="#FFE24A" stroke="${OL}" stroke-width="${f1(size * 0.12)}" paint-order="stroke" stroke-linejoin="round">${esc(txt)}</text></g>`;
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
  return `<g transform="translate(34,28)"><rect width="${w}" height="62" rx="31" fill="#BFEFF8" stroke="#06283A" stroke-width="4"/><text x="${w / 2}" y="43" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="34" fill="#06283A">${esc(sh.badge)}</text></g>`;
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
  if (P.length && z > 1) { const p = P[0], h = charHeight(p.code, p.outfit) * p.sc; fx = p.x; fy = sh.fr === 'c' ? p.y - h * 0.86 : p.y - h * 0.58; if (p.pose === 'lie') fy = p.y - 120; if (P.length > 1) fx = P.reduce((a, q) => a + q.x, 0) / P.length; if (P.some(q => q.pose === 'lift' && q.code === 'g') && sh.scene === 'city') fy -= 260; }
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
const BGL = { 13: 'arena', 61: 'arena', 79: 'brazil', 80: 'brazil', 81: 'brazil', 84: 'brazil', 121: 'arena', 123: 'arena', 125: 'arena', 139: 'airport', 140: 'arena', 12: 'semey' };
function heroLoc(sh) {
  if (BGL[sh.i]) return BGL[sh.i];
  if (sh.flags.includes('mindbg')) return 'mind';
  return BG[sh.bgLoc] ? sh.bgLoc : BG[sh.prevLoc] ? sh.prevLoc : 'lab';
}
function heroClose(sh, t, lt) {
  const c = sh.chars[0] || ['h', 'neutral', '', 'lab'], [code, expr, pose, outfit] = c;
  const loc = heroLoc(sh);
  const keep = sh.flags.filter(f => ['night', 'dusk', 'dawn', 'dark', 'glow', 'rain', 'sing', 'chengdu', 'cologne', 'buch', 'hk', 'snow', 'laptop', 'confetti', 'crowd', 'flag'].includes(f));
  const L = BG[loc](t, Object.assign({}, sh, { scene: loc, chars: [], fr: 'c', flags: keep }), false);
  const night = sh.flags.includes('night') || loc === 'roof' || loc === 'mind';
  const dur = lt0(sh), z = 1.03 + 0.05 * ease.inOutSine(clamp(lt / dur)), drift = Math.sin(t * 0.4) * 10;
  let s = (L.defs || '') + `<g filter="url(#blurBG)"><g transform="translate(${f1(1240 + drift)},540) scale(1.35) translate(-960,-560)">${L.bg}</g></g><rect width="${W}" height="${H}" fill="#05070C" opacity="${night ? 0.3 : 0.12}"/>`;
  const big = BIG(code, outfit), sp = castSpec(code, outfit, 0, { scene: loc, flags: sh.flags });
  const S = 3.7 / (sp.kid ? 0.92 : 1) * (big ? 0.86 : 1);
  const hc = sp.leg + sp.torso + sp.neck + sp.ry * 0.82;
  const talk = /«/.test(sh.text) && lt < (sh.vend || 99);
  let g = person(code, expr, pose, outfit, { t, seed: sh.i, k: S * z, talk, gaze: 0.15, dir: 1, flags: sh.flags, scene: loc });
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
  if (sh.flags.includes('laptop')) { back += ''; front += `<ellipse cx="960" cy="1080" rx="900" ry="420" fill="url(#scrG)" opacity="${f1(0.75 + 0.1 * Math.sin(t * 9))}"/>`; }
  if (sh.flags.includes('flag')) back += Wd.kzFlag(1180, 120, 560, t, { pole: 0, seed: 2 });
  if (sh.flags.includes('confetti')) front += Wd.confetti(t, 70, sh.i);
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

// ===== UI-сцены (Molodoy) =====
const UI = {};
const { kzFlag, confetti, crowdRows, beams, monitor, cityOf, CITY } = Wd;
const CY = '#00AFCA', GD = '#FEC50C';
const panel = (x, y, w, h, o = {}) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${o.rx || 18}" fill="${o.fill || '#0C1020'}" stroke="${o.st || '#2A3A5A'}" stroke-width="${o.sw || 4}" ${o.op != null ? `opacity="${o.op}"` : ''}/>`;
const popIn = (lt, t0, d = 0.3) => ease.outBack(clamp((lt - t0) / d));
const sc = k => f1(lerp(0.3, 1, k) * 100) / 100;
function trophy(x, y, s, t) {
  return `<g transform="translate(${f1(x)},${f1(y)}) scale(${s})"><circle cx="0" cy="-260" r="320" fill="url(#goldG)" opacity="${f1(0.7 + 0.2 * Math.sin(t * 3))}"/>
  <path d="M-120,-420 H120 Q120,-240 30,-200 V-120 H70 V-80 H-70 V-120 H-30 V-200 Q-120,-240 -120,-420Z" fill="#F2C43A" stroke="${OL}" stroke-width="7" stroke-linejoin="round"/>
  <path d="M-120,-390 Q-200,-390 -190,-320 Q-180,-260 -100,-260 M120,-390 Q200,-390 190,-320 Q180,-260 100,-260" stroke="#F2C43A" stroke-width="20" fill="none"/><path d="M-120,-390 Q-200,-390 -190,-320 Q-180,-260 -100,-260 M120,-390 Q200,-390 190,-320 Q180,-260 100,-260" stroke="${OL}" stroke-width="5" fill="none"/>
  <path d="M-80,-400 Q-70,-300 -20,-250" stroke="#FFF1B8" stroke-width="14" fill="none" stroke-linecap="round" opacity="0.8"/>
  <rect x="-110" y="-80" width="220" height="80" rx="8" fill="#2A2A36" stroke="${OL}" stroke-width="6"/><rect x="-70" y="-56" width="140" height="30" fill="#F2C43A" opacity="0.8"/>
  ${[0, 1, 2, 3].map(i => { const a = t * 2 + i * 1.6; return `<path d="M${f1(Math.cos(a) * 150)},${f1(-300 + Math.sin(a * 1.3) * 90)} l8,-18 l8,18 l18,8 l-18,8 l-8,18 l-8,-18 l-18,-8Z" fill="#FFF6D8" opacity="${f1(0.5 + 0.5 * Math.sin(a * 2))}"/>`; }).join('')}</g>`;
}
function avatar(x, y, r, code, outfit, expr, t, ring = CY) {
  const sp = castSpec(code, outfit, 0, {}), S = r / sp.ry * 0.62, hc = sp.leg + sp.torso + sp.neck + sp.ry * 0.3;
  return `<clipPath id="av${f1(x)}${f1(y)}"><circle cx="${f1(x)}" cy="${f1(y)}" r="${r}"/></clipPath><circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="#2A3A5A"/><g clip-path="url(#av${f1(x)}${f1(y)})"><g transform="translate(${f1(x)},${f1(y + hc * S)}) scale(${f1(S * 1000) / 1000})">${person(code, expr, '', outfit, { t, seed: 1, k: S, dir: 1 })}</g></g><circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="none" stroke="${ring}" stroke-width="${f1(r * 0.08)}"/>`;
}
// --- титул ---
UI.title = (sh, t, lt) => {
  const rt = t - sh.run0;
  let s = `<rect width="${W}" height="${H}" fill="url(#arenaG)"/>` + beams(t, [CY, GD, '#fff'], 7, 0, 0.16 * clamp(rt / 0.6));
  s += crowdRows(900, 4, t, { phones: 1, seed: 2, dy: 50 });
  const z = lerp(1.6, 1, ease.outCubic(clamp(rt / 1.2)));
  s += `<g transform="translate(960,540) scale(${f1(z * 100) / 100})" opacity="${f1(clamp(rt / 0.5))}"><circle r="420" fill="none" stroke="${CY}" stroke-width="6" opacity="0.6"/><path d="M-520,0 H-60 M60,0 H520 M0,-520 V-60 M0,60 V520" stroke="${CY}" stroke-width="5" opacity="0.6"/><circle r="6" fill="#FF3A3A"/></g>`;
  const k1 = clamp((rt - 0.5) / 1.0), ls = lerp(40, 8, ease.outCubic(k1));
  s += `<g opacity="${f1(k1)}"><text x="960" y="430" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="120" fill="#F4FAFF" letter-spacing="${f1(ls)}" stroke="#05060E" stroke-width="10" paint-order="stroke">ЕГЕР СЕН</text><text x="960" y="600" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="170" fill="${CY}" letter-spacing="${f1(ls * 0.7)}" stroke="#05060E" stroke-width="12" paint-order="stroke">MOLODOY</text><text x="960" y="720" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="110" fill="${GD}" letter-spacing="${f1(ls)}" stroke="#05060E" stroke-width="10" paint-order="stroke">БОЛСАҢ ШЕ?</text></g>`;
  const shine = (rt - 1.3) / 0.8; if (shine > 0 && shine < 1) s += `<rect x="${f1(-300 + shine * 2500)}" y="470" width="120" height="180" fill="#fff" opacity="0.25" transform="skewX(-20)"/>`;
  s += T(960, 1000, 'бейресми фан-анимация · FURIA / HLTV / PGL-мен байланысы жоқ', { size: 24, wt: 700, fill: '#8AA0B8', op: 0.85 });
  s += flashR(rt, 0.5, 0.3, '#E8F8FF', 0.7);
  return s + letterbox(80);
};
UI.black = (sh, t, lt) => {
  let s = rect(0, 0, W, H, '#03040A') + motes(t, 40, '#9AD8FF', 0.25, 21);
  const txt = sh.args[0] || '';
  if (txt) { const n = Math.floor(clamp((lt - 0.1) / clamp(txt.length * 0.045, 0.6, 1.6)) * txt.length); const ln = wrap(txt.slice(0, n), 34); s += lines(960, 540 - (ln.length - 1) * 40, ln, 64, 1.25, { wt: 800, fill: '#F4FAFF' }); if (n < txt.length || (lt * 2) % 1 < 0.5) { const last = ln[ln.length - 1] || ''; s += rect(960 + last.length * 20.5, 540 + (ln.length - 1) * 40 - 46, 26, 56, CY); } }
  return s + letterbox(80);
};
// --- снайпер көздеуі (стильдендірілген, қансыз) ---
const SHOTS = { 2: [1.5], 22: [4.6], 29: [2.6, 4.2], 30: [1.4], 51: [1.2, 2.2], 117: [1.1, 1.7] };
UI.scope = (sh, t, lt) => {
  const dur = lt0(sh), shots = SHOTS[sh.i] || [dur * 0.55], clutch = (sh.flags || []).includes('clutch');
  const zin = ease.outCubic(clamp(lt / 0.35));
  let s = rect(0, 0, W, H, '#05060A');
  // карта (өз дизайнымыз): құмды қабырғалар, есік, жәшіктер
  let m = `<rect width="${W}" height="${H}" fill="#C8B48A"/><rect width="${W}" height="380" fill="#9AC0DA"/><rect x="0" y="300" width="${W}" height="420" fill="#D8C49A" stroke="${OL}" stroke-width="4"/>`;
  m += `<rect x="1120" y="420" width="260" height="300" fill="#5A4A3A" stroke="${OL}" stroke-width="6"/><path d="M1120,420 Q1250,360 1380,420" fill="#C8B48A" stroke="${OL}" stroke-width="5"/>`;
  m += `<rect x="260" y="560" width="220" height="200" fill="#A87A4A" stroke="${OL}" stroke-width="5"/><path d="M260,560 L480,760 M480,560 L260,760" stroke="#7A5232" stroke-width="8"/><rect x="1460" y="600" width="200" height="160" fill="#A87A4A" stroke="${OL}" stroke-width="5"/>`;
  m += rect(0, 720, W, 360, '#B8A47A') + `<path d="M0,720 H1920" stroke="${OL}" stroke-width="4"/>`;
  // нысана: қарсылас силуэті (жалпы), есіктен шығады
  const tx = [960, 1240, 700][0], hits = shots.filter(q => lt >= q).length;
  shots.forEach((q, j) => { const x0 = [960, 1250][j] || 960, appear = clamp((lt - Math.max(0.15, q - 1.8)) / 0.45), gone = lt >= q ? clamp((lt - q) / 0.35) : 0; if (appear <= 0) return;
    const x = x0 + (j ? -1 : 1) * (1 - appear) * 140; const op = 1 - gone;
    m += `<g transform="translate(${f1(x)},${f1(720 + gone * 30)})" opacity="${f1(op)}"><path d="M-40,0 L-34,-150 Q-40,-190 -10,-200 Q-30,-230 0,-250 Q30,-230 10,-200 Q40,-190 34,-150 L40,0Z" fill="${gone > 0 ? '#8A8A92' : '#A8322A'}" stroke="${OL}" stroke-width="4"/><circle cy="-232" r="26" fill="${gone > 0 ? '#9A9AA2' : '#C84A3A'}" stroke="${OL}" stroke-width="4"/></g>`;
    if (gone > 0 && gone < 1) m += `<g transform="translate(${f1(x)},560)" opacity="${f1(1 - gone)}">${T(0, -140 - gone * 60, '✕', { size: 90, wt: 900, fill: '#FF3A3A', stroke: OL, sw: 6 })}</g>`; });
  // қарау шеңбері
  const sway = [Math.sin(t * 1.3) * 14, Math.cos(t * 1.1) * 10], R = 470 * lerp(0.5, 1, zin);
  s += `<clipPath id="scp"><circle cx="${960 + sway[0]}" cy="${540 + sway[1]}" r="${f1(R)}"/></clipPath><g clip-path="url(#scp)"><g transform="translate(960,540) scale(${f1(lerp(1, 1.5, zin) * 100) / 100}) translate(${f1(-960 - sway[0] * 2)},${f1(-560 - sway[1] * 2)})">${m}</g><circle cx="960" cy="540" r="${f1(R)}" fill="url(#vig)"/></g>`;
  s += `<g transform="translate(${960 + sway[0]},${540 + sway[1]})"><circle r="${f1(R)}" fill="none" stroke="#05060A" stroke-width="30"/><path d="M${f1(-R)},0 H-30 M30,0 H${f1(R)} M0,${f1(-R)} V-30 M0,30 V${f1(R)}" stroke="#05060A" stroke-width="4"/><path d="M${f1(-R)},0 H${f1(-R * 0.55)} M${f1(R * 0.55)},0 H${f1(R)} M0,${f1(R * 0.55)} V${f1(R)}" stroke="#05060A" stroke-width="14"/><circle r="3" fill="#FF3A3A"/></g>`;
  // ату сәті: жарқыл + отдача
  for (const q of shots) { if (lt >= q && lt < q + 0.12) s += rect(0, 0, W, H, '#FFF8E0', `opacity="${f1(0.7 * (1 - (lt - q) / 0.12))}"`); }
  // kill feed
  let feed = ''; shots.forEach((q, j) => { if (lt < q) return; const k = popIn(lt, q, 0.2); feed += `<g transform="translate(1830,${120 + j * 70}) scale(${sc(k)})">${panel(-460, -30, 460, 56, { fill: '#0A0C14', st: CY, rx: 8, op: 0.92 })}${T(-340, 8, 'molodoy', { size: 30, wt: 800, fill: CY })}<path d="M-250,-6 h70 l10,-8 h10 v16 h-90Z" fill="#E8E8EC"/>${T(-70, 8, 'қарсылас', { size: 28, wt: 700, fill: '#FF8A7A' })}</g>`; });
  s += feed;
  if (clutch) { s += `<g transform="translate(960,120)">${panel(-170, -44, 340, 80, { fill: '#0A0C14', st: GD, rx: 12, op: 0.9 })}${T(0, 14, `1 vs ${shots.length - hits}`, { size: 44, fam: 'Oswald', wt: 700, fill: GD })}</g>`; }
  s += `<g transform="translate(130,980)">${T(0, 0, 'AWP', { size: 48, fam: 'Oswald', wt: 700, fill: '#E8E8EC', anc: 'start', op: 0.8 })}</g>`;
  if (hits === shots.length && lt > shots[shots.length - 1] + 0.3 && sh.i !== 22) s += popWord(clutch ? 'КЛАТЧ!' : 'ДӘЛ!', t, sh.t0 + shots[shots.length - 1] + 0.3, 1440, 820, 90, -6);
  return wrapShake(s, shake(lt, shots[0], 14, 0.4));
};
// --- есеп тақтасы ---
function scoreRow(y, a, b, sa, sb, k, hiA, o = {}) {
  const w = o.w || 1100;
  return `<g transform="translate(960,${y}) scale(${sc(k)})">${panel(-w / 2, -70, w, 140, { fill: '#0A0C18', st: '#2A3A5A', rx: 22 })}${T(-w / 2 + 60, 22, a, { size: 60, fam: 'Oswald', wt: 700, fill: hiA ? '#FFFFFF' : '#8A92A6', anc: 'start', ls: 4 })}${T(w / 2 - 60, 22, b, { size: 60, fam: 'Oswald', wt: 700, fill: hiA ? '#8A92A6' : '#FFFFFF', anc: 'end', ls: 4 })}${T(-70, 30, String(sa), { size: 96, fam: 'Oswald', wt: 700, fill: hiA ? GD : '#E8E8EC' })}${T(0, 26, ':', { size: 80, fam: 'Oswald', wt: 700, fill: '#5A6478' })}${T(70, 30, String(sb), { size: 96, fam: 'Oswald', wt: 700, fill: hiA ? '#E8E8EC' : '#7CE8A8' })}${o.label ? T(0, -90, o.label, { size: 34, fam: 'Oswald', wt: 700, fill: o.lc || CY, ls: 8 }) : ''}</g>`;
}
UI.score = (sh, t, lt) => {
  const dur = lt0(sh), F = sh.flags || [], c = cityOf(sh), [cn, c1, c2] = CITY[c];
  let s = `<rect width="${W}" height="${H}" fill="url(#arenaG)"/>` + beams(t, [c1, c2], 5, 0, 0.12) + crowdRows(960, 3, t, { phones: 1, seed: 12, cheer: F.includes('win') });
  if (F.includes('practice')) {
    s += T(960, 150, 'ЖАТТЫҒУ ОЙЫНЫ', { size: 56, fam: 'Oswald', wt: 700, fill: CY, ls: 10 });
    s += scoreRow(330, 'AMKAL', 'FURIA', 16, Math.min(9, Math.floor(lt * 4)), popIn(lt, 0.1), true, { label: 'PRACTICE' });
    const n = Math.round(clamp((lt - 0.8) / (dur - 1.6)) * 40);
    s += `<g transform="translate(960,640) scale(${sc(popIn(lt, 0.6))})">${panel(-460, -110, 920, 220, { fill: '#0C1222', st: CY, rx: 22 })}${avatar(-340, 0, 74, 'h', 'pro', 'focus', t)}${T(-230, -18, 'molodoy', { size: 56, wt: 900, fill: '#fff', anc: 'start' })}${T(-230, 50, 'фраг', { size: 40, wt: 700, fill: '#8A92A6', anc: 'start' })}${T(330, 46, '≈' + n, { size: 130, fam: 'Oswald', wt: 700, fill: GD })}</g>`;
    return s;
  }
  if (F.includes('lose')) {
    if (sh.i === 96) { s += T(960, 170, 'КЁЛЬН · MAJOR ФИНАЛЫ', { size: 54, fam: 'Oswald', wt: 700, fill: c2, ls: 8 }); s += scoreRow(470, 'FURIA', 'FALCONS', 0, Math.min(3, Math.floor(lt / 0.8)), popIn(lt, 0.1), false, { w: 1300 }); if (lt > 2.6) s += plate('0 : 3', t, sh.t0 + 2.6, 960, 760, 80); }
    else { s += T(960, 150, 'ҮШ КАРТА — БІРДЕЙ ЕСЕП', { size: 54, fam: 'Oswald', wt: 700, fill: c2, ls: 6 }); for (let j = 0; j < 3; j++) s += scoreRow(320 + j * 200, 'КАРТА ' + (j + 1), '', 8, 13, popIn(lt, 0.2 + j * 0.5), false, { w: 900 }); }
    return `<g filter="url(#gN)">${s}</g>`;
  }
  if (sh.sec === 20 && !F.includes('win')) { // карта артынан карта
    const step = Math.min(3, Math.floor(lt / (dur / 3.2)) + 1), sers = [[1, 0], [1, 1], [2, 1]][step - 1];
    s += T(960, 170, 'СИНГАПУР · ГРАНД-ФИНАЛ', { size: 54, fam: 'Oswald', wt: 700, fill: c2, ls: 8 }) + scoreRow(470, 'FURIA', 'NAVI', sers[0], sers[1], popIn(lt, 0.1), true, { w: 1300, label: 'КАРТА ' + step });
    s += [0, 1, 2, 3, 4].map(i => `<rect x="${710 + i * 100}" y="640" width="80" height="18" rx="9" fill="${i < step ? GD : '#2A3046'}"/>`).join('');
    return s;
  }
  // жеңіс: 3:1
  const anc = sh.i === 119, half = anc ? dur * 0.42 : 0;
  if (anc && lt < half) { s += T(960, 170, 'ANCIENT · 4-КАРТА', { size: 56, fam: 'Oswald', wt: 700, fill: c2, ls: 8 }) + scoreRow(470, 'FURIA', 'NAVI', Math.min(13, 9 + Math.floor(lt * 2.2)), 7, popIn(lt, 0.1), true, { w: 1300 }); return s; }
  const l2 = lt - half;
  s += T(960, 170, 'PGL MAJOR · СИНГАПУР', { size: 56, fam: 'Oswald', wt: 700, fill: c2, ls: 8 }) + scoreRow(450, 'FURIA', 'NAVI', 3, 1, popIn(l2, 0.05), true, { w: 1300 });
  if (l2 > 0.8) { const k = popIn(l2, 0.8, 0.35); s += `<g transform="translate(960,740) scale(${sc(k)})">${panel(-420, -80, 840, 160, { fill: GD, st: OL, sw: 7, rx: 26 })}${T(0, 34, 'ӘЛЕМ ЧЕМПИОНЫ', { size: 92, fam: 'Oswald', wt: 700, fill: '#0A0C14', ls: 6 })}</g>`; }
  if (l2 > 0.8) s += confetti(t - sh.t0 - half - 0.8, 90, 7);
  s += flashR(l2, 0.8, 0.3, '#FFF6D8', 0.8);
  return wrapShake(s, shake(l2, 0.8, 18, 0.5));
};
// --- рейтинг / MVP карточкалары ---
UI.rating = (sh, t, lt) => {
  const dur = lt0(sh), F = sh.flags || [], c = cityOf(sh), [cn, c1, c2] = CITY[c];
  let s = `<rect width="${W}" height="${H}" fill="#070914"/><circle cx="960" cy="540" r="700" fill="${c1}" opacity="0.12"/>` + beams(t, [GD, CY], 5, 0, 0.1);
  if (F.includes('top')) { // жылдың үздік 20 ойыншысы
    s += T(960, 120, 'ЖЫЛДЫҢ ҮЗДІК 20 ОЙЫНШЫСЫ · 2025', { size: 52, fam: 'Oswald', wt: 700, fill: '#fff', ls: 4 });
    const rows = [20, 15, 10, 9, 8, 7, 6], scroll = ease.inOutSine(clamp((lt - 0.3) / 1.8));
    rows.forEach((n, j) => { const y = 210 + j * 92 - scroll * 0, me = n === 6, k = popIn(lt, 0.15 + j * 0.22, 0.25);
      s += `<g transform="translate(960,${y}) scale(${sc(k)})">${panel(-520, -42, 1040, 84, { fill: me ? '#103040' : '#0E1222', st: me ? CY : '#22283C', sw: me ? 6 : 3, rx: 14 })}${T(-460, 18, '#' + n, { size: 46, fam: 'Oswald', wt: 700, fill: me ? GD : '#5A6478', anc: 'start' })}${me ? T(-320, 18, 'molodoy', { size: 48, wt: 900, fill: '#fff', anc: 'start' }) + kzFlag(-50, -18, 64, t, { pole: 0 }) : `<rect x="-320" y="-10" width="${200 + (n * 37) % 160}" height="20" rx="10" fill="#22283C"/>`}</g>`; });
    if (lt > 2.4) { const k = popIn(lt, 2.4, 0.3); s += `<g transform="translate(960,880) scale(${sc(k)})">${panel(-560, -50, 1120, 96, { fill: GD, st: OL, sw: 6, rx: 20 })}${T(0, 18, 'ЖЫЛДЫҢ ҮЗДІК ЖАҢА ОЙЫНШЫСЫ', { size: 48, fam: 'Oswald', wt: 700, fill: '#0A0C14', ls: 3 })}</g>`; }
    return s;
  }
  if (sh.i === 99) { // финалда рейтингі 1.00-ден жоғары жалғыз ойыншы
    s += T(960, 140, 'ФИНАЛ · КОМАНДА РЕЙТИНГІ', { size: 54, fam: 'Oswald', wt: 700, fill: '#fff', ls: 6 });
    const vals = [1.08, 0.92, 0.88, 0.81, 0.74];
    s += `<path d="M260,${f1(900 - 1.0 * 560)} H1660" stroke="${GD}" stroke-width="4" stroke-dasharray="18 12"/>` + T(1700, f1(900 - 560 + 12), '1.00', { size: 36, fam: 'Oswald', wt: 700, fill: GD, anc: 'start' });
    vals.forEach((v, j) => { const k = ease.outCubic(clamp((lt - 0.3 - j * 0.2) / 0.8)), h = v * 560 * k, x = 380 + j * 280, me = j === 0;
      s += `<rect x="${x - 80}" y="${f1(900 - h)}" width="160" height="${f1(h)}" rx="10" fill="${me ? CY : '#3A4258'}" stroke="${OL}" stroke-width="4"/>` + (me ? avatar(x, 970, 46, 'h', 'pro', 'focus', t) : `<circle cx="${x}" cy="970" r="46" fill="#22283C" stroke="#3A4258" stroke-width="4"/>`) + (k > 0.9 && me ? T(x, f1(880 - h), v.toFixed(2), { size: 48, fam: 'Oswald', wt: 700, fill: '#fff' }) : ''); });
    return s;
  }
  if (sh.i === 124) { // мейджор MVP-лерінің рейтингі
    s += T(960, 130, 'МЕЙДЖОР MVP · ЕҢ ЖОҒАРЫ РЕЙТИНГ', { size: 54, fam: 'Oswald', wt: 700, fill: '#fff', ls: 4 });
    const R = [['donk', 0.96, 0], ['s1mple', 0.93, 0], ['molodoy', 0.9, 1]];
    R.forEach(([n, v, me], j) => { const y = 330 + j * 190, k = ease.outCubic(clamp((lt - 0.3 - j * 0.5) / 0.9)), w = v * 1100 * k;
      s += T(300, y + 16, '#' + (j + 1), { size: 64, fam: 'Oswald', wt: 700, fill: me ? GD : '#5A6478', anc: 'end' }) + `<rect x="340" y="${y - 50}" width="${f1(w)}" height="100" rx="16" fill="${me ? CY : '#2E3650'}" stroke="${OL}" stroke-width="4"/>` + (k > 0.3 ? T(380, y + 18, n, { size: 52, wt: 900, fill: '#fff', anc: 'start' }) : '') + (me && k > 0.95 ? T(340 + w - 30, y + 20, '1.44', { size: 64, fam: 'Oswald', wt: 700, fill: '#0A0C14', anc: 'end' }) : ''); });
    if (lt > dur * 0.62) { const k = popIn(lt, dur * 0.62, 0.35); s += `<g transform="translate(960,900) scale(${sc(k)})">${panel(-420, -80, 840, 160, { fill: '#0E1222', st: CY, sw: 6, rx: 22 })}${T(-40, 22, 'molodoy', { size: 64, wt: 900, fill: '#fff' })}${kzFlag(190, -40, 150, t, { pole: 0 })}</g>`; }
    return s;
  }
  // MVP карточкасы
  const fin = F.includes('final') || sh.sec === 1 || sh.sec === 21, first = sh.sec === 12;
  const k = popIn(lt, 0.1, 0.45), rot = lerp(-25, 0, ease.outCubic(clamp(lt / 0.6)));
  s += `<g transform="translate(960,560) scale(${sc(k)}) rotate(${f1(rot)})"><rect x="-330" y="-430" width="660" height="860" rx="36" fill="#0E1426" stroke="${GD}" stroke-width="10"/><rect x="-300" y="-400" width="600" height="440" rx="20" fill="${c1}" opacity="0.35"/>${avatar(0, -190, 190, 'h', 'pro', 'happy', t, GD)}${T(0, 150, 'MVP', { size: 150, fam: 'Oswald', wt: 700, fill: GD, ls: 10 })}${T(0, 240, 'molodoy', { size: 64, wt: 900, fill: '#fff' })}${T(0, 330, fin ? 'PGL MAJOR · СИНГАПУР 2026' : first ? 'АЛҒАШҚЫ MVP · 2025' : 'ТУРНИРДІҢ ҮЗДІК ОЙЫНШЫСЫ', { size: 34, fam: 'Oswald', wt: 700, fill: CY, ls: 3 })}${kzFlag(-290, -400, 110, t, { pole: 0 })}</g>`;
  if (fin && lt > 1.0) { const k2 = popIn(lt, 1.0, 0.3); s += `<g transform="translate(1560,380) rotate(6) scale(${sc(k2)})">${panel(-180, -90, 360, 180, { fill: GD, st: OL, sw: 6, rx: 22 })}${T(0, -20, 'РЕЙТИНГ', { size: 34, fam: 'Oswald', wt: 700, fill: '#0A0C14', ls: 4 })}${T(0, 62, '1.44', { size: 96, fam: 'Oswald', wt: 700, fill: '#0A0C14' })}</g>`; }
  if (first && lt > 1.0) s += popWord('№1!', t, sh.t0 + 1.0, 1520, 360, 110, 6);
  return s + confetti(t, 40, 3);
};
// --- кубок ---
UI.trophy = (sh, t, lt) => {
  const c = cityOf(sh), [cn, c1, c2] = CITY[(sh.flags || []).includes('chengdu') ? 'chengdu' : c], rise = ease.outBack(clamp(lt / 0.8));
  let s = `<rect width="${W}" height="${H}" fill="url(#arenaG)"/>` + beams(t, [GD, c2, '#fff'], 7, 0, 0.22) + crowdRows(930, 4, t, { phones: 1, cheer: 1, seed: 14 });
  s += trophy(960, lerp(1250, 900, rise), 1.35, t);
  s += T(960, 140, (sh.flags || []).includes('chengdu') ? 'ЧЭНДУ · ЖЕҢІС' : 'MAJOR ЧЕМПИОНЫ', { size: 72, fam: 'Oswald', wt: 700, fill: '#fff', ls: 10, op: clamp((lt - 0.4) / 0.4) });
  s += confetti(t, 110, 9) + flashR(lt, 0.6, 0.3, '#FFF6D8', 0.7);
  return s;
};
// --- карта ---
const CONT = [[[-168, 66], [-150, 71], [-95, 72], [-60, 82], [-20, 83], [-55, 60], [-80, 62], [-65, 45], [-81, 25], [-97, 19], [-80, 8], [-105, 20], [-125, 40], [-125, 50], [-140, 60]],
  [[-80, 10], [-50, 0], [-35, -8], [-40, -22], [-58, -38], [-68, -55], [-75, -45], [-71, -18], [-81, -5]],
  [[-10, 36], [10, 37], [32, 31], [43, 12], [51, 12], [40, -15], [35, -34], [19, -35], [12, -18], [9, 4], [-8, 5], [-17, 15], [-17, 21]],
  [[-10, 36], [-9, 43], [-2, 48], [5, 52], [12, 55], [10, 64], [25, 71], [60, 70], [100, 77], [140, 72], [180, 68], [160, 58], [140, 50], [128, 40], [122, 30], [110, 20], [105, 10], [98, 16], [92, 22], [80, 10], [72, 20], [60, 25], [50, 30], [36, 36], [28, 41], [15, 40]],
  [[113, -22], [122, -18], [136, -12], [146, -18], [153, -28], [147, -38], [138, -35], [129, -32], [115, -34]]];
const prjW = (lo, la) => [120 + (lo + 180) / 360 * 1680, 140 + (80 - la) / 140 * 800];
const PTS = { semey: [80.2, 50.4, 'СЕМЕЙ'], belgrade: [20.5, 44.8, 'БЕЛГРАД'], brazil: [-46.6, -23.5, 'БРАЗИЛИЯ'], sing: [103.8, 1.35, 'СИНГАПУР'], astana: [71.4, 51.2, 'АСТАНА'] };
UI.map = (sh, t, lt) => {
  const dur = lt0(sh), dest = sh.args[0] || (sh.flags || []).find(f => PTS[f]) || 'brazil', from = dest === 'brazil' ? 'semey' : 'belgrade';
  let s = `<rect width="${W}" height="${H}" fill="#08142A"/>`;
  for (let i = 0; i < 37; i++) s += `<path d="M${f1(prjW(-180 + i * 10, 0)[0])},140 V940" stroke="#12244A" stroke-width="2"/>`;
  for (let j = 0; j < 15; j++) s += `<path d="M120,${f1(140 + j * 800 / 14)} H1800" stroke="#12244A" stroke-width="2"/>`;
  s += CONT.map(p => `<path d="M${p.map(q => prjW(q[0], q[1]).map(f1).join(',')).join(' L')}Z" fill="#1E3A5E" stroke="#3A6A9A" stroke-width="3" stroke-linejoin="round"/>`).join('');
  const A = prjW(PTS[from][0], PTS[from][1]), Bp = prjW(PTS[dest][0], PTS[dest][1]), k = ease.inOutSine(clamp((lt - 0.4) / (dur * 0.6)));
  const mid = [(A[0] + Bp[0]) / 2, Math.min(A[1], Bp[1]) - 180];
  const qp = u => [(1 - u) * (1 - u) * A[0] + 2 * (1 - u) * u * mid[0] + u * u * Bp[0], (1 - u) * (1 - u) * A[1] + 2 * (1 - u) * u * mid[1] + u * u * Bp[1]];
  let d = ''; for (let i = 0; i <= 40; i++) { const p = qp(i / 40 * k); d += (i ? ' L' : 'M') + f1(p[0]) + ',' + f1(p[1]); }
  s += `<path d="${d}" stroke="${GD}" stroke-width="6" fill="none" stroke-dasharray="18 12"/>`;
  const pp = qp(k), pp2 = qp(Math.min(1, k + 0.01)), ang = Math.atan2(pp2[1] - pp[1], pp2[0] - pp[0]) * 57.3;
  if (k < 1) s += `<g transform="translate(${f1(pp[0])},${f1(pp[1])}) rotate(${f1(ang)})"><path d="M-30,0 L24,0 M0,0 L-14,-24 M0,0 L-14,24 M-26,0 L-34,-10 M-26,0 L-34,10" stroke="#fff" stroke-width="9" stroke-linecap="round"/></g>`;
  for (const [key, p] of [[from, A], [dest, Bp]]) { const on = key === dest ? k > 0.95 : 1; s += `<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="${f1(14 + 6 * Math.sin(t * 5))}" fill="${key === dest ? GD : CY}" opacity="${on}"/><circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="40" fill="none" stroke="${key === dest ? GD : CY}" stroke-width="3" opacity="${f1(on * 0.6)}"/>` + T(p[0], p[1] - 40, PTS[key][2], { size: 40, fam: 'Oswald', wt: 700, fill: '#fff', stroke: '#08142A', sw: 6, op: on }); }
  return s;
};
// --- телефон (жалпы әлеуметтік желі, бренді жоқ) ---
function phoneFrame(inner, t, lt) { const k = ease.outCubic(clamp(lt / 0.5)); return `<g transform="translate(960,${f1(lerp(1300, 540, k))}) rotate(${f1(lerp(8, -2, k))})"><rect x="-290" y="-520" width="580" height="1040" rx="70" fill="#111218" stroke="${OL}" stroke-width="8"/><rect x="-262" y="-490" width="524" height="980" rx="48" fill="#F6F7FA"/><rect x="-70" y="-482" width="140" height="30" rx="15" fill="#111218"/>${inner}</g>`; }
UI.phone = (sh, t, lt) => {
  const dur = lt0(sh), F = sh.flags || [];
  let s = `<rect width="${W}" height="${H}" fill="#0C1426"/><circle cx="960" cy="540" r="760" fill="${CY}" opacity="0.12"/>` + motes(t, 30, '#9AD8FF', 0.3, 5);
  let inner = '';
  if (sh.sec === 6) { // статистика сайты: жаңа профиль
    inner += `<rect x="-262" y="-440" width="524" height="90" fill="#22304A"/>${T(-230, -382, 'СТАТИСТИКА', { size: 34, fam: 'Oswald', wt: 700, fill: '#fff', anc: 'start', ls: 3 })}`;
    inner += avatar(0, -200, 110, 'h', 'teen', 'smile', t) + T(0, -40, 'molodoy', { size: 56, wt: 900, fill: '#111218' }) + kzFlag(-60, 0, 120, t, { pole: 0 }) + T(0, 130, 'ЖАҢА ОЙЫНШЫ · 2024', { size: 32, fam: 'Oswald', wt: 700, fill: '#5A6478', ls: 2 });
    [['КОМАНДА', 'ALLINNERS'], ['РӨЛІ', 'СНАЙПЕР']].forEach(([a, b], j) => { inner += `<rect x="-220" y="${190 + j * 110}" width="440" height="90" rx="16" fill="#E8ECF2"/>` + T(-190, 248 + j * 110, a, { size: 28, wt: 800, fill: '#5A6478', anc: 'start' }) + T(190, 248 + j * 110, b, { size: 34, wt: 900, fill: '#111218', anc: 'end' }); });
    if (lt > dur * 0.6) inner += `<g transform="translate(0,-460) scale(${sc(popIn(lt, dur * 0.6))})">${panel(-240, -40, 480, 80, { fill: '#111218', st: GD, rx: 40 })}${T(0, 14, 'ДИ-ЭМ-ЭС: «СЫНАҚҚА КЕЛ!»'.replace('ДИ-ЭМ-ЭС', 'DMS'), { size: 30, wt: 900, fill: GD })}</g>`;
    return s + phoneFrame(inner, t, lt);
  }
  const post = F.includes('post'), likes = Math.floor(clamp((lt - 0.6) / (dur - 1)) * (post ? 480000 : 2600000));
  inner += `<g transform="translate(-200,-400)">${post ? avatar(0, 0, 40, 'h', 'pro', 'smile', t) : avatar(0, 0, 40, 'n', 'santos', 'smile', t, GD)}</g>${T(-140, -388, post ? 'molodoy' : 'Неймар', { size: 34, wt: 900, fill: '#111218', anc: 'start' })}${post ? '' : `<circle cx="${post ? 0 : 60}" cy="-400" r="14" fill="#2E8AE8"/><path d="M52,-400 l6,6 l12,-12" stroke="#fff" stroke-width="4" fill="none"/>`}`;
  if (!post) inner += `<g transform="translate(0,-330)">${panel(-230, -24, 460, 48, { fill: '#E8ECF2', st: '#E8ECF2', rx: 24 })}${T(0, 10, '↻ бөлісті', { size: 28, wt: 800, fill: '#5A6478' })}</g>`;
  // сурет
  const ph = post ? `<rect x="-240" y="-290" width="480" height="480" fill="url(#skyRio)"/>` : `<rect x="-240" y="-290" width="480" height="480" fill="#2E5AA8"/>`;
  inner += `<clipPath id="phc"><rect x="-240" y="-290" width="480" height="480"/></clipPath><g clip-path="url(#phc)">${ph}`;
  const fig1 = (code, outfit, x, S) => { const sp = castSpec(code, outfit, 0, {}); return `<g transform="translate(${x},${f1(160 + (sp.leg * 0.35) * S)}) scale(${S})">${person(code, 'happy', '', outfit, { t, seed: 2, k: S, dir: 1 })}</g>`; };
  inner += post ? fig1('h', 'santos', -80, 0.55) + fig1('n', 'santos', 90, 0.55) : fig1('h', 'ten', 0, 0.62);
  inner += `</g>`;
  inner += `<path d="M-220,250 c-14,-18 -40,-4 -22,18 l22,20 l22,-20 c18,-22 -8,-36 -22,-18Z" fill="#E8302A" transform="translate(${f1(Math.sin(t * 6) > 0.9 ? 0 : 0)},0)"/>${T(-170, 262, likes.toLocaleString('ru-RU').replace(/,/g, ' '), { size: 34, wt: 900, fill: '#111218', anc: 'start' })}`;
  inner += T(-230, 340, post ? 'Арман орындалады ✨' : 'Бразилия сені біледі! 🇧🇷', { size: 34, wt: 800, fill: '#111218', anc: 'start' });
  // ұшып шығатын жүректер
  for (let i = 0; i < 8; i++) { const ph2 = ((lt - 0.6) * 0.7 + i / 8) % 1; if (lt > 0.6) inner += `<path transform="translate(${f1(180 + Math.sin(i * 2 + lt * 3) * 30)},${f1(260 - ph2 * 500)}) scale(${f1(0.8 + (i % 3) * 0.3)})" d="M0,6 c-14,-18 -40,-4 -22,18 l22,20 l22,-20 c18,-22 -8,-36 -22,-18Z" fill="#E8302A" opacity="${f1(1 - ph2)}"/>`; }
  return s + phoneFrame(inner, t, lt);
};
// --- көлік (сыйлық) ---
function suv(x, y, s, t, o = {}) {
  const col = o.col || '#E8ECF2', lit = o.lit;
  return `<g transform="translate(${f1(x)},${f1(y)}) scale(${s})">
  <ellipse cx="0" cy="10" rx="520" ry="40" fill="#000" opacity="0.35"/>
  <path d="M-500,-60 L-480,-170 Q-470,-200 -430,-210 L-300,-230 L-200,-370 Q-180,-390 -140,-392 H260 Q300,-390 320,-370 L420,-240 L480,-225 Q510,-215 510,-180 L510,-60 Q510,-30 480,-30 H-470 Q-500,-30 -500,-60Z" fill="${col}" stroke="${OL}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M-270,-232 L-180,-350 H40 V-232Z M70,-232 V-350 H250 Q270,-350 280,-335 L360,-232Z" fill="#2A3448" stroke="${OL}" stroke-width="6"/>
  <path d="M-170,-340 L-110,-340 L-180,-240 H-240Z" fill="#fff" opacity="0.25"/>
  <path d="M-480,-140 H500" stroke="#B8C0CC" stroke-width="5"/><path d="M40,-232 V-60 M-280,-200 V-60" stroke="#9AA4B4" stroke-width="5"/>
  <rect x="440" y="-200" width="60" height="30" rx="10" fill="${lit ? '#FFF6C8' : '#E8E8D8'}" stroke="${OL}" stroke-width="4"/>${lit ? `<path d="M500,-185 L900,-260 L900,-110Z" fill="#FFF6C8" opacity="0.25"/>` : ''}
  <rect x="-500" y="-200" width="36" height="40" rx="8" fill="#E8302A" stroke="${OL}" stroke-width="4"/>
  ${[-300, 300].map(wx => `<circle cx="${wx}" cy="-40" r="92" fill="#1A1C22" stroke="${OL}" stroke-width="7"/><circle cx="${wx}" cy="-40" r="50" fill="#B8C0CC" stroke="${OL}" stroke-width="5"/>${[0, 1, 2, 3, 4].map(i => `<path d="M${wx},-40 L${f1(wx + Math.cos(i * 1.256 + (o.spin || 0)) * 46)},${f1(-40 + Math.sin(i * 1.256 + (o.spin || 0)) * 46)}" stroke="#6A7080" stroke-width="8"/>`).join('')}`).join('')}
  </g>`;
}
function kzPlate(x, y, s, txtL = '001', txtM = 'MVP', reg = '20') {
  return `<g transform="translate(${f1(x)},${f1(y)}) scale(${s})"><rect x="-260" y="-56" width="520" height="112" rx="12" fill="#FAFAF6" stroke="${OL}" stroke-width="6"/><rect x="-250" y="-46" width="70" height="92" fill="#00AFCA"/><circle cx="-215" cy="-10" r="14" fill="#FEC50C"/>${T(-215, 34, 'KZ', { size: 24, wt: 900, fill: '#fff' })}${T(-60, 26, txtL, { size: 78, fam: 'Oswald', wt: 700, fill: '#111218' })}${T(90, 26, txtM, { size: 78, fam: 'Oswald', wt: 700, fill: '#111218' })}<path d="M180,-46 V46" stroke="${OL}" stroke-width="4"/>${T(218, 26, reg, { size: 62, fam: 'Oswald', wt: 700, fill: '#111218' })}</g>`;
}
UI.car = (sh, t, lt) => {
  const dur = lt0(sh), F = sh.flags || [], keys = F.includes('keys');
  let s = `<rect width="${W}" height="${H}" fill="url(#skyAst)"/>` + stars(t, 30, 8, 320) + skyline(401, 700, 120, 380, '#2A2A52', '#FFD98A', t) + `<rect x="0" y="700" width="${W}" height="380" fill="#2A2C3E"/><path d="M0,700 H1920" stroke="${OL}" stroke-width="3"/>`;
  s += beams(t, ['#FFF6D8'], 3, 0, 0.12); const base = s.length; s += `<ellipse cx="960" cy="930" rx="760" ry="90" fill="#FFF6D8" opacity="0.1"/>`;
  const rev = keys ? 1 : ease.inOutSine(clamp((lt - 0.8) / 1.2));
  s += suv(960, 930, 1.25, t, { lit: rev > 0.9 });
  s += `<path d="M960,560 V930" stroke="#E8302A" stroke-width="40" opacity="${f1(rev)}"/><path d="M380,780 H1540" stroke="#E8302A" stroke-width="40" opacity="${f1(rev)}"/><path d="M960,560 q-80,-80 -150,-20 q60,50 150,20 q80,-80 150,-20 q-60,50 -150,20Z" fill="#E8302A" stroke="${OL}" stroke-width="5" opacity="${f1(rev)}"/>`;
  if (rev < 1) { const off = rev * 1600; s += `<path d="M${f1(300 - off)},${f1(500 - rev * 300)} Q${f1(960 - off)},${f1(380 - rev * 400)} ${f1(1640 - off)},${f1(500 - rev * 300)} L${f1(1680 - off * 0.8)},980 H${f1(260 - off)}Z" fill="#3A3E58" stroke="${OL}" stroke-width="6" opacity="${f1(1 - rev * 0.3)}"/>`; }
  const pk = keys ? popIn(lt, 0.3) : popIn(lt, 1.6, 0.35);
  if (pk > 0) s += kzPlate(960, 980, 0.9 * lerp(0.4, 1, pk) * (1 + 0.6 * (1 - clamp((lt - (keys ? 0.3 : 1.6)) / 0.8))));
  if (keys) { const sw = Math.sin(t * 3) * 10; s += `<g transform="translate(1500,${f1(lerp(-200, 380, ease.outBack(clamp(lt / 0.7))))}) rotate(${f1(sw)})"><path d="M0,-400 V-40" stroke="#C8C8CC" stroke-width="4"/><circle cx="0" cy="-30" r="22" fill="none" stroke="#C8C8CC" stroke-width="8"/><rect x="-46" y="-10" width="92" height="140" rx="30" fill="#1A1C22" stroke="${OL}" stroke-width="5"/><circle cx="0" cy="40" r="14" fill="#5A606C"/><circle cx="0" cy="90" r="14" fill="#5A606C"/></g>`; }
  s = s.slice(0, base) + `<g transform="translate(0,-110)">${s.slice(base)}</g>`;
  if (lt > (keys ? 0.8 : 2.2)) s += confetti(t, 60, 4);
  return s;
};
// --- ұшақ ---
UI.plane = (sh, t, lt) => {
  const dur = lt0(sh), kz = (sh.flags || []).includes('kz'), q = clamp(lt / dur);
  let s = `<rect width="${W}" height="${H}" fill="url(#${kz ? 'skyAst' : 'skyW'})"/>` + (kz ? stars(t, 30, 3, 300) : '');
  for (let i = 0; i < 6; i++) s += cloudD(((i * 420 - t * 120) % 2400 + 2400) % 2400 - 240, 700 + (i % 3) * 90, 1.2 + (i % 2) * 0.4);
  if (kz) s += `<g transform="translate(1500,980) scale(0.45)"><path d="M-40,0 L-14,-380 L14,-380 L40,0" fill="#F4F4F0" stroke="${OL}" stroke-width="5"/><circle cx="0" cy="-440" r="62" fill="#FFC83A" stroke="${OL}" stroke-width="5"/><circle cx="0" cy="-440" r="160" fill="url(#goldG)"/></g>` + `<path d="M0,980 H1920 V1080 H0Z" fill="#2A2A3E"/>`;
  else s += `<path d="M0,960 Q480,930 960,950 T1920,940 V1080 H0Z" fill="#E8EEF4" stroke="${OL}" stroke-width="3"/>`;
  const x = lerp(-300, 2200, q), y = kz ? lerp(260, 640, q) : lerp(640, 220, q), rot = kz ? 8 : -12;
  s += `<g transform="translate(${f1(x)},${f1(y)}) rotate(${rot}) scale(1.1)"><path d="M-260,0 Q-260,-36 -200,-40 H200 Q270,-36 290,0 Q270,30 200,34 H-200 Q-260,30 -260,0Z" fill="#F4F6FA" stroke="${OL}" stroke-width="6"/><path d="M-40,0 L-140,150 H-90 L60,10Z M-40,-10 L-110,-120 H-80 L30,-10Z M-240,-20 L-290,-120 H-250 L-190,-30Z" fill="#D8DEE8" stroke="${OL}" stroke-width="5"/>${[...Array(9)].map((_, i) => `<circle cx="${-150 + i * 34}" cy="-10" r="8" fill="#2A3448"/>`).join('')}<path d="M-250,8 H260" stroke="#00AFCA" stroke-width="8"/>${kz ? `<circle cx="260" cy="10" r="160" fill="url(#lampG)" opacity="0.4"/>` : ''}</g>`;
  return s;
};
// --- тышқан (Қазақстан туының түсінде) ---
UI.mouse = (sh, t, lt) => {
  const k = popIn(lt, 0.1, 0.5), rot = Math.sin(t * 0.8) * 8;
  let s = `<rect width="${W}" height="${H}" fill="#060812"/><circle cx="960" cy="540" r="560" fill="#00AFCA" opacity="0.18"/>` + beams(t, ['#00AFCA', '#FEC50C'], 4, 0, 0.12);
  s += `<ellipse cx="960" cy="880" rx="420" ry="60" fill="#1A1C2A" stroke="#2A3A5A" stroke-width="4"/>`;
  s += `<g transform="translate(960,560) scale(${sc(k) * 1.3}) rotate(${f1(rot)})"><path d="M-150,-60 Q-160,-300 0,-320 Q160,-300 150,-60 Q140,240 0,260 Q-140,240 -150,-60Z" fill="#00AFCA" stroke="${OL}" stroke-width="8"/><path d="M0,-320 V-120 M-150,-120 Q0,-100 150,-120" stroke="${OL}" stroke-width="6" fill="none"/><rect x="-14" y="-260" width="28" height="80" rx="14" fill="#FEC50C" stroke="${OL}" stroke-width="5"/>${[...Array(12)].map((_, i) => { const a = i * Math.PI / 6; return `<path d="M${f1(Math.cos(a) * 48)},${f1(60 + Math.sin(a) * 48)} L${f1(Math.cos(a) * 74)},${f1(60 + Math.sin(a) * 74)}" stroke="#FEC50C" stroke-width="8"/>`; }).join('')}<circle cx="0" cy="60" r="38" fill="#FEC50C"/><path d="M-80,150 Q0,110 80,150 Q0,140 -80,150Z" fill="#FEC50C" stroke="#FEC50C" stroke-width="6"/><path d="M-120,-80 Q-130,80 -100,180" stroke="#FEC50C" stroke-width="6" stroke-dasharray="14 10" fill="none"/></g>`;
  s += T(960, 120, 'ЕРЕКШЕ ТЫШҚАН · ҚАЗАҚСТАН ТУЫНЫҢ ТҮСІНДЕ', { size: 40, fam: 'Oswald', wt: 700, fill: '#E8F4FF', ls: 4, op: clamp((lt - 0.6) / 0.4) });
  return s;
};
// --- фото (поляроид) ---
UI.photo = (sh, t, lt) => {
  const k = ease.outCubic(clamp((lt - 0.15) / 0.6));
  let s = blurBG('brazil', t, sh, [], 0.35);
  s += `<g transform="translate(960,${f1(lerp(620, 520, k))}) rotate(${f1(lerp(-12, -3, k))}) scale(${f1(lerp(0.7, 1, k) * 100) / 100})"><rect x="-380" y="-400" width="760" height="860" fill="#FAFAF6" stroke="${OL}" stroke-width="6"/><clipPath id="pol"><rect x="-340" y="-360" width="680" height="660"/></clipPath><g clip-path="url(#pol)"><rect x="-340" y="-360" width="680" height="660" fill="url(#skyRio)"/><path d="M-340,120 Q0,60 340,120 V300 H-340Z" fill="#F2DCA8"/>`;
  for (const [code, x] of [['h', -140], ['n', 150]]) { const sp = castSpec(code, 'santos', 0, {}), S = 1.0; s += `<g transform="translate(${x},${f1(-300 + (sp.leg + sp.torso + sp.neck + sp.ry * 0.8) * S)}) scale(${S})">${person(code, 'happy', '', 'santos', { t, seed: code === 'h' ? 1 : 4, k: S, dir: code === 'h' ? 1 : -1, gaze: code === 'h' ? 0.5 : -0.5 })}</g>`; }
  s += `</g>${T(0, 400, 'Арман орындалады', { size: 56, fam: 'Montserrat', wt: 800, fill: '#2A2A36', it: 1 })}</g>`;
  s += flashR(lt, 0.05, 0.35, '#FFFFFF', 1);
  return s;
};
// --- концовка ---
UI.endcard = (sh, t, lt) => {
  const rt = t - sh.run0, q = sh.args[0] || '';
  let s = `<rect width="${W}" height="${H}" fill="url(#skyAst)"/>` + stars(t, 40, 9, 400) + skyline(401, 1080, 260, 560, '#1E1E40', '#FFD98A', t) + `<rect width="${W}" height="${H}" fill="#05060E" opacity="0.25"/>`;
  const k1 = ease.outBack(clamp(rt / 0.4));
  s += `<g transform="translate(960,150) scale(${sc(k1)})">${T(0, 30, q, { size: 80, fam: 'Oswald', wt: 700, fill: GD, stroke: OL, sw: 12, ls: 2 })}</g>`;
  s += `<circle cx="960" cy="820" r="380" fill="url(#goldG)" opacity="0.5"/>` + fig('h', rt > 3 ? 'smile' : 'neutral', rt > 3 ? 'think' : 'cross', 'shapan', 960, 1110, 640 / hOf('h', 'shapan'), t, { dir: 1 });
  const chip = (x, txt, col, tin) => { if (rt < tin) return ''; const k = ease.outBack(clamp((rt - tin) / 0.25)), cw = Math.max(380, txt.length * 36 + 110); return `<g transform="translate(${x},440) scale(${sc(k)}) rotate(${x < 960 ? -4 : 4})"><rect x="${-cw / 2}" y="-70" width="${cw}" height="140" rx="70" fill="${col}" stroke="${OL}" stroke-width="7"/>${T(0, 22, txt, { size: 50, wt: 900, fill: '#fff', stroke: OL, sw: 6 })}</g>`; };
  s += chip(380, 'ИӘ, КЕТЕМІН', '#0A8AB0', 0.9) + chip(1540, 'ЖОҚ, ҚАЛАМЫН', '#C8202F', 1.7);
  s += T(960, 360, 'НЕМЕСЕ', { size: 50, wt: 900, fill: '#fff', stroke: OL, sw: 6, op: rt > 1.7 ? 1 : 0 });
  if (rt > 3.4) s += popWord('КОММЕНТКЕ ЖАЗ!', t, sh.run0 + 3.4, 480, 800, 62, -4);
  if (rt > 5) { const k = ease.outBack(clamp((rt - 5) / 0.25)); s += `<g transform="translate(1610,930) scale(${sc(k)})"><rect x="-280" y="-54" width="560" height="108" rx="20" fill="#E8302A" stroke="${OL}" stroke-width="6"/>${T(0, 17, 'АРНАҒА ЖАЗЫЛ', { size: 46, wt: 900, fill: '#fff' })}</g>`; }
  return s;
};
// --- превью ---
UI.thumb = (sh, t, lt) => {
  let s = `<clipPath id="thL"><path d="M0,0 L900,0 L760,1080 L0,1080Z"/></clipPath><g clip-path="url(#thL)">${BG.home(0.5, { flags: ['night', 'snow', 'laptop'], chars: [['h']], t0: 0, i: 0 }).bg}<rect width="${W}" height="${H}" fill="#0A1430" opacity="0.25"/>`;
  const sp = castSpec('h', 'kid', 0, {}), S = 2.7, hc = sp.leg + sp.torso + sp.neck + sp.ry * 0.82;
  s += `<g transform="translate(430,${f1(560 + hc * S)}) scale(${S})">${person('h', 'focus', 'laptop', 'kid', { t: 0.3, seed: 1, k: S, gaze: 0.3, dir: 1 })}</g></g>`;
  s += `<clipPath id="thR"><path d="M900,0 L1920,0 L1920,1080 L760,1080Z"/></clipPath><g clip-path="url(#thR)">${BG.arena(0.5, { flags: ['sing', 'confetti'], chars: [], sec: 21 }).bg}<rect width="${W}" height="${H}" fill="#05060E" opacity="0.25"/>${trophy(1660, 900, 0.9, 0.5)}`;
  const gp = castSpec('h', 'pro', 0, { scene: 'stage' }), G = 2.4, gh = gp.leg + gp.torso + gp.neck + gp.ry * 0.82;
  s += `<g transform="translate(1340,${f1(520 + gh * G)}) scale(${G})">${person('h', 'happy', 'up', 'pro', { t: 0.3, seed: 1, k: G, gaze: -0.3, dir: -1, scene: 'stage' })}</g>${confetti(1.3, 80, 2)}</g>`;
  s += `<path d="M900,0 L760,1080" stroke="${CY}" stroke-width="30"/><path d="M900,0 L760,1080" stroke="${OL}" stroke-width="7" transform="translate(-20,0)"/><path d="M900,0 L760,1080" stroke="${OL}" stroke-width="7" transform="translate(20,0)"/>`;
  s += `<rect width="${W}" height="${H}" fill="url(#vig)" opacity="0.6"/>`;
  s += `<g transform="translate(400,215) rotate(-4)">${T(0, 0, 'СЕМЕЙ', { size: 150, fam: 'Montserrat', wt: 900, fill: '#FFFFFF', stroke: OL, sw: 24 })}</g>`;
  s += `<g transform="translate(1350,1010) rotate(-4)">${T(0, 0, 'ӘЛЕМ ЧЕМПИОНЫ', { size: 92, fam: 'Montserrat', wt: 900, fill: GD, stroke: OL, sw: 22 })}</g>`;
  s += `<g transform="translate(830,560)"><circle r="92" fill="#0A8AB0" stroke="#fff" stroke-width="10"/><path d="M-40,0 H30 M5,-34 L40,0 L5,34" stroke="#fff" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g>`;
  s += kzFlag(1700, 60, 170, 0.3, { pole: 0 });
  s += `<g transform="translate(1180,150) rotate(5)"><rect x="-200" y="-68" width="400" height="126" rx="20" fill="#E8302A" stroke="#fff" stroke-width="9"/>${T(0, 26, '21 ЖАС', { size: 92, fam: 'Oswald', wt: 700, fill: '#fff', stroke: OL, sw: 5 })}</g>`;
  return s;
};
const EXTRA_DEFS = `<defs><filter id="gSil" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0.02  0 0 0 0 0.05  0 0 0 0 0.03  0 0 0 1 0"/></filter><filter id="gSilG" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0.45  0 0 0 0 1  0 0 0 0 0.35  0 0 0 1 0"/></filter><filter id="gSilGr" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.1 0.1 0 0 0.02  0.15 0.3 0.05 0 0.1  0.05 0.1 0 0 0.02  0 0 0 1 0"/></filter><filter id="gCCTV" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.25 0.5 0.1 0 0.05  0.3 0.6 0.12 0 0.1  0.25 0.5 0.1 0 0.05  0 0 0 1 0"/></filter></defs>`;
UI.chapter = (sh, t, lt) => '';
function chapterCard(t, num, title, k0, k1) {
  const lt = t - k0, dur = k1 - k0, a = Math.min(clamp(lt / 0.35), clamp((dur - lt) / 0.35));
  let s = rect(0, 0, W, H, '#020302') + `<circle cx="960" cy="560" r="${f1(700 + lt * 60)}" fill="url(#scrG)" opacity="${f1(0.3 + 0.08 * Math.sin(t * 3))}"/>` + motes(t, 50, '#9AD8FF', 0.35, 31) + smokeFx(t, 6, 1100, '#0E1A2A', 0.4, 5);
  const k = ease.outCubic(clamp((lt - 0.15) / 1.2)), ls = lerp(60, 18, k), lw = lerp(0, 520, ease.outCubic(clamp((lt - 0.05) / 0.8)));
  s += `<text x="960" y="430" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="44" fill="${GRN}" letter-spacing="${f1(lerp(30, 14, k))}" opacity="${f1(clamp(lt / 0.5))}">${esc(num)}</text>`;
  s += `<path d="M${f1(960 - lw)},470 H${f1(960 + lw)}" stroke="${GRN}" stroke-width="3" opacity="0.8"/>`;
  s += `<text x="960" y="600" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="140" fill="#F4FFE8" letter-spacing="${f1(ls)}" opacity="${f1(k)}">${esc(title)}</text>`;
  s += `<path d="M${f1(960 - lw * 0.6)},650 H${f1(960 + lw * 0.6)}" stroke="#F4FFE8" stroke-width="2" opacity="0.4"/>`;
  return `<g opacity="${f1(a)}">${s}${letterbox(90)}</g>`;
}
const CH = []; (function () { const c = (TL.cfg && TL.cfg.chapters) || {}; for (const k of Object.keys(c)) { const sec = TL.sections[+k]; if (!sec) continue; CH.push([sec.off - 2.7, sec.off - 0.05, c[k][0], c[k][1]]); } })();
window.HK_CHAPTERS = CH;

// ===== сборка кадра =====
let cache = { i: -1 };
function shotAt(t) { const S = TL.shots; if (cache.i >= 0 && S[cache.i].t0 <= t && t < S[cache.i].t1) return S[cache.i]; let lo = 0, hi = S.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (S[m].t0 <= t) lo = m; else hi = m - 1; } cache.i = lo; return S[lo]; }
const NOVIG = ['title', 'black', 'endcard', 'thumb', 'map', 'scope', 'phone'];
window.renderFrame = function (t) {
  const sh = shotAt(t), lt = t - sh.t0, flags = sh.flags || [];
  let body = UI[sh.scene] ? UI[sh.scene](sh, t, lt) : sh.scene === 'hero' ? heroClose(sh, t, lt) : locationShot(sh, t, lt);
  if (flags.includes('shake') && lt < 0.9 && !['capsule'].includes(sh.scene)) { const a = 24 * (1 - lt / 0.9), dx = Math.sin(lt * 87) * a, dy = Math.cos(lt * 71) * a * 0.7; body = `<g transform="translate(960,540) scale(1.05) translate(${f1(-960 + dx)},${f1(-540 + dy)})">${body}</g>`; }
  if (flags.includes('rain') && !['title'].includes(sh.scene)) body += rainFx(t, sh.scene === 'hero' ? 0.7 : 1);
  if (!UI[sh.scene] && !flags.includes('rain')) body += motes(t, 18, flags.includes('night') ? '#C8D8FF' : '#FFF4D8', 0.3, sh.i + 3);
  if (!NOVIG.includes(sh.scene)) body += `<rect width="${W}" height="${H}" fill="url(#vig)"/>`;
  if (flags.includes('dark')) body += rect(0, 0, W, H, '#000', 'opacity="0.35"');
  if (flags.includes('flash') && sh.scene !== 'black' && lt < 0.35) body += `<rect width="${W}" height="${H}" fill="#F4FAFF" opacity="${f1(0.9 * (1 - lt / 0.35))}"/>`;
  if (sh.sec === 1) body += letterbox(70);
  body += pop(sh, t);
  const cta = TL.cfg && TL.cfg.cta; if (cta != null && sh.sec === cta) body += ctaOverlay(t, t - (TL.sections[cta] ? TL.sections[cta].off : sh.t0));
  let ch = ''; for (const [a, b, n, ti] of CH) if (t >= a && t < b) ch = chapterCard(t, n, ti, a, b);
  if (ch) body += ch; else body += badge(sh) + subs(sh, t);
  const fadeIn = clamp(t / 0.3), fadeOut = clamp((t - (TL.duration - 0.8)) / 0.8);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${DEFS}${EXTRA_DEFS}${body}${fadeIn < 1 ? `<rect width="${W}" height="${H}" fill="#000" opacity="${f1(1 - fadeIn)}"/>` : ''}${fadeOut > 0 ? `<rect width="${W}" height="${H}" fill="#000" opacity="${f1(fadeOut)}"/>` : ''}</svg>`;
};
window.MO_UI = UI;
})();
