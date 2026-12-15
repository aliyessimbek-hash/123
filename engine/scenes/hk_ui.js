// «Халк»: UI-сцены, кадр локации, крупный план, кино-оверлеи (тарау-карталар, letterbox, пыль, дрожь), субтитры, renderFrame.
(function () {
const B = window.SM, Wd = window.SMW, { W, H, OL, f1, esc, rnd, wrap, T, lines, clamp, lerp, ease, person, castSpec } = B;
const { BG, DEFS, rainFx, snowFx, stars, moon, cloudD, cloudsN, box, rect, sunR, sunY, truck, bus, decoCity, skyline, smokeFx, fireFx, earth, tank, heli, jeep, taxi, dustTrail, gammaCore, screenG, mesa, cactus, desertSky, desertLand, nyBlock, waterTower, streetLamp, bookStack, PAL } = Wd;
const TL = window.TL; window.DURATION = TL.duration;
const YEL = '#FFD84A', GRN = '#7CFF4A';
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
  return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${sc})">${burst(0, -size * 0.32, rx, '#2E9A2A', txt.length, 1, ry)}<text text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="${size}" fill="#FFE24A" stroke="${OL}" stroke-width="${f1(size * 0.12)}" paint-order="stroke" stroke-linejoin="round">${esc(txt)}</text></g>`;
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
  return `<g transform="translate(34,28)"><rect width="${w}" height="62" rx="31" fill="#C8F2B0" stroke="#0E2A0E" stroke-width="4"/><text x="${w / 2}" y="43" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="34" fill="#0E2A0E">${esc(sh.badge)}</text></g>`;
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
function heroLoc(sh) {
  if (sh.flags.includes('mindbg')) return 'mind';
  return BG[sh.bgLoc] ? sh.bgLoc : BG[sh.prevLoc] ? sh.prevLoc : 'lab';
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

// ===== UI-сцены =====
const UI = {};
UI.title = (sh, t, lt) => {
  const rt = t - sh.run0;
  let s = rect(0, 0, W, H, '#020402');
  const rise = ease.outCubic(clamp((rt - 0.2) / 1.6)), hit = 0.55;
  s += `<circle cx="960" cy="1000" r="${f1(400 + rise * 700)}" fill="url(#gammaG)" opacity="${f1(0.15 + rise * 0.55)}"/>`;
  // земля и трещины
  s += `<path d="M0,900 Q960,880 1920,900 V1080 H0Z" fill="#0E140E"/>` + cracks(960, 905, clamp((rt - hit) / 0.35), 3, 11, 900, '#000', '#7CFF4A');
  // силуэт Халка с контровым светом
  const gS = 1000 / hOf('g', ''), gy = lerp(1500, 1180, rise);
  s += `<g filter="url(#blur12)" opacity="0.9">${fig('g', 'angry', 'lift', '', 960, gy, gS * 1.02, t, { extra: {} }).replace('<g ', '<g filter="url(#gSilG)" ')}</g>`;
  s += fig('g', 'angry', 'lift', '', 960, gy, gS, t, { filter: 'gSil' });
  const eyeY = gy - (hOf('g', '') - castSpec('g', '', 0, {}).ry * 0.95) * gS, sp = castSpec('g', '', 0, {});
  for (const sg of [-1, 1]) s += `<circle cx="${f1(960 + sg * sp.rx * 0.38 * gS)}" cy="${f1(eyeY)}" r="${f1(sp.rx * 0.12 * gS)}" fill="#C8FF8A"/><circle cx="${f1(960 + sg * sp.rx * 0.38 * gS)}" cy="${f1(eyeY)}" r="${f1(sp.rx * 0.6 * gS)}" fill="url(#greenG)"/>`;
  s += debris(960, 905, clamp((rt - hit) / 1.6), 5, 30, ['#2A3A2A', '#1E281E', '#3A4A3A'], 0.8) + embers(t, '#9CFF6A', 30, 3);
  // заголовок
  const k1 = sm(0.7, 1.7, rt), ls = lerp(42, 8, ease.outCubic(k1));
  s += `<g opacity="${f1(k1)}"><text x="960" y="330" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="128" fill="#F4FFE8" letter-spacing="${f1(ls)}" stroke="#0A1A0A" stroke-width="10" paint-order="stroke">ЕГЕР СЕН ХАЛК</text><text x="960" y="460" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="104" fill="${GRN}" letter-spacing="${f1(ls * 0.8)}" stroke="#0A1A0A" stroke-width="10" paint-order="stroke">БОЛЫП ТУЫЛСАҢ ШЕ?</text></g>`;
  const shine = (rt - 1.4) / 0.8; if (shine > 0 && shine < 1) s += `<rect x="${f1(-300 + shine * 2500)}" y="200" width="120" height="300" fill="#fff" opacity="0.25" transform="skewX(-20)"/>`;
  s += T(960, 990, 'бейресми фан-анимация · Marvel / Disney-мен байланысы жоқ', { size: 24, wt: 700, fill: '#8AAA8A', op: 0.8 });
  s += flashR(rt, hit, 0.35, '#E8FFD8', 0.9);
  return wrapShake(s, shake(rt, hit, 26, 0.8)) + letterbox(80);
};
UI.black = (sh, t, lt) => {
  let s = rect(0, 0, W, H, '#030504') + motes(t, 40, '#9CFF6A', 0.25, 21);
  const txt = sh.args[0] || '';
  if (txt) { const n = Math.floor(clamp((lt - 0.1) / clamp(txt.length * 0.045, 0.6, 1.6)) * txt.length); const ln = wrap(txt.slice(0, n), 34); s += lines(960, 540 - (ln.length - 1) * 40, ln, 64, 1.25, { wt: 800, fill: '#F4FFE8' }); if (n < txt.length || (lt * 2) % 1 < 0.5) { const last = ln[ln.length - 1] || ''; s += rect(960 + last.length * 20.5, 540 + (ln.length - 1) * 40 - 46, 26, 56, GRN); } }
  return s + letterbox(80);
};
// --- превращения ---
function morphBG(sh, t) {
  const sec = sh.sec;
  if (sec === 14) return blurBG('canyon', t, sh, ['dusk'], 0.25);
  if (sec === 12) return blurBG('base', t, sh, [], 0.3);
  if (sec === 17) return blurBG('lab', t, sh, ['night', 'glow'], 0.35);
  if (sec === 24) return blurBG('lab', t, sh, [], 0.1);
  return blurBG('lab', t, sh, sec === 9 ? ['night'] : ['glow'], 0.35);
}
UI.morph = (sh, t, lt) => {
  const kind = kindOf(sh, ['eyes', 'grow', 'back', 'villain', 'merge'], 'grow'), d = lt0(sh);
  let s = morphBG(sh, t);
  if (kind === 'eyes') {
    const sp = castSpec('h', 'lab', 0, {}), S = 8.2, hc = sp.leg + sp.torso + sp.neck + sp.ry * 0.82, Y0 = 600 - sp.ry * 0.06 * S, z = 1 + 0.06 * clamp(lt / d);
    const k = sm(0.35, 1.5, lt);
    let g = `<g transform="translate(960,${f1(Y0 + hc * S)}) scale(${S})">${person('h', k > 0.5 ? 'angry' : 'shock', '', 'lab', { t, seed: 1, k: S, dir: 1 })}</g>`;
    const ey = Y0 + sp.ry * 0.06 * S, ew = sp.rx * 0.2 * S, eh = sp.rx * 0.145 * S;
    for (const sg of [-1, 1]) { const ex = 960 + sg * sp.rx * 0.38 * S; g += `<circle cx="${f1(ex)}" cy="${f1(ey)}" r="${f1(ew * (1.5 + 2.5 * k))}" fill="url(#greenG)" opacity="${f1(k)}"/><ellipse cx="${f1(ex)}" cy="${f1(ey)}" rx="${f1(ew * 0.62)}" ry="${f1(eh * 0.8)}" fill="${GRN}" opacity="${f1(k * 0.85)}"/><ellipse cx="${f1(ex)}" cy="${f1(ey)}" rx="${f1(ew * 0.16)}" ry="${f1(eh * 0.55)}" fill="#0A1A0A" opacity="${f1(k)}"/>`; for (let v = 0; v < 4; v++) { const a = v * 0.8 + 0.4; g += `<path d="M${f1(ex + sg * ew * 0.9)},${f1(ey + Math.sin(a) * eh)} q${f1(sg * 30 * k)},${f1(-10 + v * 8)} ${f1(sg * 80 * k)},${f1(-20 + v * 16)}" stroke="#3ADA2A" stroke-width="5" fill="none" opacity="${f1(k * 0.7)}"/>`; } }
    s += `<g transform="translate(960,540) scale(${f1(z * 1000) / 1000}) translate(-960,-540)">${g}</g>` + `<rect width="${W}" height="${H}" fill="url(#vigG)" opacity="${f1(0.4 + k * 0.6)}"/>`;
    return s + flashR(lt, 1.45, 0.25, '#D8FFC8', 0.6);
  }
  if (kind === 'merge') {
    const k = sm(0.9, 1.25, lt), sp = castSpec('g', 'smart', 0, {}), S = 3.2, hc = sp.leg + sp.torso + sp.neck + sp.ry * 0.82;
    s += `<path d="M1500,-100 L700,1080 H1300Z" fill="url(#beamG)" opacity="0.6"/>` + `<circle cx="1500" cy="0" r="500" fill="url(#sunYG)" opacity="0.6"/>`;
    const g1 = person('g', 'sleepy', '', '', { t, seed: 1, k: S }), g2 = person('g', lt > 1.6 ? 'smile' : 'happy', '', 'smart', { t, seed: 1, k: S });
    s += `<g transform="translate(960,${f1(470 + hc * S)}) scale(${S})"><g opacity="${f1(1 - k)}">${g1}</g><g opacity="${f1(k)}">${g2}</g></g>` + motes(t, 30, '#FFF4C0', 0.5);
    return s + flashR(lt, 1.05, 0.3, '#FFFFFF', 0.7);
  }
  // grow / back / villain — полный рост, низкий ракурс
  let from, to, rev = false, glowCol = 'greenG';
  if (kind === 'villain') { from = ['v', 'angry', '', 'human']; to = ['v', 'angry', 'lift', '']; glowCol = 'redG'; }
  else if (kind === 'back') { from = ['g', 'sad', '', '']; to = ['h', 'sleepy', 'kneel', 'torn']; rev = true; }
  else { const grey = sh.flags.includes('grey'); from = ['h', 'sweat', '', 'lab']; to = ['g', 'angry', 'lift', grey ? 'grey' : '']; }
  const k = rev ? sm(0.4, d * 0.8, lt) : sm(0.25, Math.min(d * 0.7, 2.2), lt), cross = sm(0.35, 0.65, k);
  const Sf = (rev ? 940 : 640) / hOf(from[0], from[3]), St = (rev ? 560 : 980) / hOf(to[0], to[3]);
  const yb = 1120;
  if (!rev) s += `<circle cx="960" cy="560" r="${f1(300 + k * 600)}" fill="url(#${glowCol})" opacity="${f1(0.3 + 0.6 * k * (0.7 + 0.3 * Math.sin(t * 14)))}"/>`;
  else s += `<circle cx="960" cy="600" r="${f1(700 - k * 400)}" fill="url(#greenG)" opacity="${f1(0.8 * (1 - k))}"/>`;
  s += `<path d="M0,${yb - 90} H1920 V1080 H0Z" fill="#0A0C0A" opacity="0.6"/>` + (!rev ? cracks(960, yb - 92, sm(0.55, 0.9, k), 7, 9, 800, '#000', kind === 'villain' ? '#FF6A3A' : GRN) : '');
  const sA = lerp(Sf, Sf * (rev ? 0.6 : 1.45), k), sB = lerp(St * (rev ? 1.5 : 0.7), St, k);
  if (cross < 1) s += fig(from[0], from[1], from[2], from[3], 960, yb, sA, t, { op: 1 - cross });
  if (cross > 0) s += fig(to[0], to[1], to[2], to[3], 960, yb, sB, t, { op: cross });
  if (rev) { const bS = 720 / hOf('b', ''); s += fig('b', 'sad', 'kneel', '', 1360, yb, bS, t, { dir: -1, gaze: -1, op: sm(0.2, 0.6, k), extra: { scene: 'canyon' } }); s += motes(t, 40, '#9CFF6A', 0.7 * (1 - k), 5); }
  // клочья рубашки
  if (!rev) { const q = clamp((k - 0.4) / 0.5); if (q > 0 && q < 1) { const r = rnd(3); for (let i = 0; i < 14; i++) { const a = r() * Math.PI * 2, v = 300 + r() * 600; s += `<path d="M${f1(960 + Math.cos(a) * v * q)},${f1(560 + Math.sin(a) * v * q * 0.7 + q * q * 300)} l26,-10 l-6,24 l-24,4Z" fill="${kind === 'villain' ? '#6A7446' : '#F0EEE6'}" stroke="${OL}" stroke-width="3" opacity="${f1(1 - q)}"/>`; } } }
  if (!rev) s += embers(t, kind === 'villain' ? '#FF8A3A' : '#9CFF6A', 30, 9);
  const vg = kind === 'villain' ? 'vigR' : 'vigG';
  s += `<rect width="${W}" height="${H}" fill="url(#${vg})" opacity="${f1(rev ? 0.4 : 0.5 + k * 0.5)}"/>`;
  s += flashR(lt, rev ? 99 : (0.25 + (Math.min(d * 0.7, 2.2) - 0.25) * 0.5), 0.3, kind === 'villain' ? '#FFD8C8' : '#E8FFD8', 0.8);
  return wrapShake(s, rev ? [0, 0] : [Math.sin(t * 80) * 10 * sm(0.4, 0.8, k) * (1 - sm(0.95, 1, k)), Math.cos(t * 67) * 7 * sm(0.4, 0.8, k) * (1 - sm(0.95, 1, k))]);
};
// --- танк ---
UI.tank = (sh, t, lt) => {
  const kind = kindOf(sh, ['bounce', 'lift'], 'bounce'), d = lt0(sh), desert = sh.sec === 1;
  const sky = desertSky(t, sh, 'day');
  let s = sky + (desert ? desertLand(t, 'day', 780, 5) : `<path d="M0,0 L520,0 L440,400 L560,780 L300,1080 H0Z" fill="url(#rockG)" stroke="${OL}" stroke-width="5"/><path d="M1920,0 L1400,0 L1500,420 L1380,780 L1620,1080 H1920Z" fill="url(#rockG)" stroke="${OL}" stroke-width="5"/><path d="M0,800 Q960,770 1920,800 V1080 H0Z" fill="#D49E62" stroke="${OL}" stroke-width="3"/>`);
  const gS = 760 / hOf('g', '');
  if (kind === 'lift') {
    const wob = Math.sin(t * 5) * 6, gS2 = 680 / hOf('g', '');
    s += tank(1500, 960, 0.38, { dir: -1, t }) + [0, 1].map(i => fig('s', 'shock', 'run', '', 1250 + i * 120 + lt * 150, 1000, 0.35, t, { seed: i + 2, dir: 1 })).join('');
    s += `<ellipse cx="900" cy="1040" rx="260" ry="34" fill="#000" opacity="0.3"/>` + fig('g', 'angry', 'lift', '', 900, 1050, gS2, t);
    const sp = castSpec('g', '', 0, {}); s += `<g transform="translate(900,${f1(1050 - (sp.leg + sp.torso + 230) * gS2 + wob)}) rotate(${f1(-6 + Math.sin(t * 1.5) * 4)})">${tank(0, 0, 0.78, { t: 0, turret: 10 })}</g>`;
    s += dustCloud(900, 1060, 0.4 + 0.1 * Math.sin(t), '#D8BC94', 8, 700, 2);
    return s;
  }
  const fire = 0.25, hit = IMP.tank, gx = 520, sp = castSpec('g', '', 0, {}), chestY = 1050 - (sp.leg * 1 + sp.torso * 0.62) * gS;
  s += `<ellipse cx="${gx}" cy="1050" rx="240" ry="30" fill="#000" opacity="0.3"/>` + `<circle cx="${gx}" cy="${f1(chestY)}" r="${f1(300 + 30 * Math.sin(t * 6))}" fill="url(#greenG)" opacity="0.5"/>` + fig('g', 'angry', lt > hit ? 'cross' : '', '', gx, 1050, gS, t, { dir: 1 });
  const tx = 1520, ty = 1010, recoil = lt > fire ? Math.max(0, 1 - (lt - fire) / 0.3) * 30 : 0;
  s += tank(tx + recoil, ty, 0.95, { dir: -1, t, turret: 7, fire: lt > fire && lt < fire + 0.2 ? 1 - (lt - fire) / 0.2 : 0 });
  const mx = tx - 0.95 * 372 * Math.cos(7 * Math.PI / 180), my = ty - 0.95 * 130 - 0.95 * 372 * Math.sin(7 * Math.PI / 180);
  if (lt > fire && lt < hit) { const q = (lt - fire) / (hit - fire), x = lerp(mx, gx + 90, q), y = lerp(my, chestY, q); s += `<path d="M${f1(x)},${f1(y)} L${f1(x + 220)},${f1(y - 8)}" stroke="#FFF4C0" stroke-width="10" opacity="0.7" stroke-linecap="round"/><ellipse cx="${f1(x)}" cy="${f1(y)}" rx="22" ry="12" fill="#C8B060" stroke="${OL}" stroke-width="4"/>`; }
  if (lt >= hit) { const q = lt - hit; s += `<g transform="translate(${f1(gx + 90 + q * 700)},${f1(chestY - q * 1300 + q * q * 400)}) rotate(${f1(q * 1500)})"><ellipse rx="22" ry="12" fill="#C8B060" stroke="${OL}" stroke-width="4"/></g>`; if (q < 0.3) s += burst(gx + 90, chestY, 120 * (1 - q * 2), '#FFF4C0', 5) + shockRing(gx + 90, chestY, q / 0.3, 400, 400, '#FFFFFF', 20); for (let i = 0; i < 12; i++) { const a = -1.2 + i * 0.2, qq = q * 1.6; if (qq < 1) s += `<path d="M${f1(gx + 90 + Math.cos(a) * 300 * qq)},${f1(chestY + Math.sin(a) * 300 * qq)} l${f1(Math.cos(a) * 30)},${f1(Math.sin(a) * 30)}" stroke="#FFE8A0" stroke-width="5" opacity="${f1(1 - qq)}"/>`; } }
  if (lt > fire) s += dustCloud(mx - 40, my + 40, clamp((lt - fire) / 1.2), '#E8E0D0', 6, 300, 8);
  return wrapShake(s, shake(lt, hit, 18, 0.5));
};
// --- прыжок ---
UI.jump = (sh, t, lt) => {
  const canyon = kindOf(sh, ['desert', 'canyon'], 'desert') === 'canyon', d = lt0(sh), L0 = 0.45;
  const up = lt > L0 ? ease.inCubic(clamp((lt - L0) / 0.35)) * 0.35 + Math.max(0, lt - L0 - 0.35) : 0;
  const camY = up * 1700;
  let world = `<rect x="0" y="-3200" width="${W}" height="4300" fill="url(#skyDes)"/>` + [...Array(7)].map((_, i) => cloudD((i * 530 + 200) % 2100 - 100, -300 - i * 420, 1.4 + (i % 3) * 0.4)).join('');
  world += canyon ? `<path d="M0,0 L560,0 L480,500 L600,840 L380,1080 H0Z" fill="url(#rockG)" stroke="${OL}" stroke-width="5"/><path d="M1920,0 L1380,0 L1460,500 L1340,840 L1560,1080 H1920Z" fill="url(#rockG)" stroke="${OL}" stroke-width="5"/><path d="M0,860 Q960,830 1920,860 V1080 H0Z" fill="#D49E62" stroke="${OL}" stroke-width="3"/>` : desertLand(t, 'day', 800, 5);
  const gS = 520 / hOf('g', '');
  if (lt < L0) world += fig('g', 'angry', 'kneel', '', 960, 1000, gS, t);
  else world += cracks(960, 1000, 1, 4, 9, 500, '#3A2A1A') + dustCloud(960, 1000, clamp((lt - L0) / 1.2), '#E8CBA0', 12, 900, 6);
  let s = `<g transform="translate(0,${f1(camY)})">${world}</g>`;
  if (lt >= L0) { const y = lerp(1100, 900, ease.outCubic(clamp((lt - L0) / 0.4))) - Math.sin(t * 2) * 10; s += fig('g', 'angry', 'up', '', 960, y, gS * 1.15, t) + vLines(t, 16, '#fff', 0.45, 1, 3); }
  s += flashR(lt, L0, 0.15, '#FFF8E0', 0.5);
  return wrapShake(s, shake(lt, L0, 22, 0.5));
};
// --- удар о землю ---
UI.smash = (sh, t, lt) => {
  const kind = kindOf(sh, ['desert', 'canyon', 'city', 'arena'], 'desert'), I = IMP.smash;
  let bg;
  if (kind === 'city') bg = BG.city(t, Object.assign({}, sh, { flags: ['night', 'fire'], chars: [] })).bg;
  else if (kind === 'arena') bg = BG.arena(t, Object.assign({}, sh, { flags: ['cheer'], chars: [] })).bg;
  else if (kind === 'canyon') bg = BG.canyon(t, Object.assign({}, sh, { flags: [], chars: [], fr: 'm' })).bg;
  else bg = BG.desert(t, Object.assign({}, sh, { flags: [], chars: [] })).bg;
  const gy = kind === 'city' || kind === 'arena' ? 1020 : 1010, gS = 700 / hOf('g', 'glad');
  const outfit = kind === 'arena' ? 'glad' : '';
  let s = bg;
  if (kind === 'arena') { s += fig('v', 'shock', '', '', lt < I ? 1300 : 1300 + (lt - I) * 900, gy, 760 / hOf('v', ''), t, { dir: -1, rot: lt < I ? 0 : Math.min(80, (lt - I) * 200), filter: 'gStone' }); }
  if (lt < I) { const q = lt / I; s += fig('g', 'angry', 'lift', outfit, 960, lerp(-300, gy, q * q), gS * 1.05, t) + vLines(t, 14, '#fff', 0.5, -1, 9); }
  else {
    const q = lt - I;
    s += cracks(960, gy, clamp(q / 0.25), 11, 12, 1100, '#1A1410', kind === 'city' ? '#FFB45A' : null);
    s += `<ellipse cx="960" cy="${gy}" rx="${f1(280 + clamp(q / 0.2) * 120)}" ry="40" fill="#1A1410" opacity="0.6"/>`;
    s += fig('g', 'angry', 'kneel', outfit, 960, gy + 10, gS, t);
    s += shockRing(960, gy - 10, clamp(q / 0.7), 1700, 200, '#FFF4D8', 50) + shockRing(960, gy - 10, clamp((q - 0.12) / 0.8), 1500, 170, '#FFFFFF', 30);
    s += debris(960, gy - 20, q, 7, 34, kind === 'city' ? ['#5A5A60', '#3A3A40', '#8A8A90'] : ['#8A6A4A', '#6A5A4A', '#A88A6A'], 1);
    s += dustCloud(960, gy, clamp(q / 1.4), kind === 'city' ? '#5A5458' : kind === 'arena' ? '#C88A5A' : '#D8BC94', 16, 1400, 3);
  }
  s += flashR(lt, I, 0.22, '#FFFFFF', 0.9);
  return wrapShake(s, shake(lt, I, 38, 0.9));
};
// --- вертолёты ---
UI.heli = (sh, t, lt) => {
  const kind = kindOf(sh, ['rocket', 'crash'], 'plain'), d = lt0(sh), k = clamp(lt / d);
  if (kind === 'crash') {
    let s = BG.city(t, Object.assign({}, sh, { flags: ['night', 'smoke'], chars: [] })).bg + rect(0, 0, W, H, '#C82020', `opacity="${f1(0.1 + 0.08 * Math.sin(t * 9))}"`);
    const x = lerp(1500, 980, k), y = lerp(180, 700, ease.inQuad(k));
    for (let i = 0; i < 10; i++) { const q = i / 10, xx = lerp(1700, x, q), yy = lerp(-300, y, q); s += `<circle cx="${f1(xx + Math.sin(t * 3 + i) * 20)}" cy="${f1(yy)}" r="${f1(40 + i * 8)}" fill="#2A2428" opacity="${f1(0.5 * q)}"/>`; }
    s += heli(x, y, 1.1, t, { rot: Math.sin(t * 5) * 25 + k * 30, smoke: 1 });
    return s + embers(t, '#FFB45A', 20, 5);
  }
  const td = sh.sec === 1 ? 'dusk' : 'day';
  let s = desertSky(t, sh, td) + (sh.sec === 1 ? desertLand(t, td, 820, 8) : `<path d="M0,0 L420,0 L380,520 L460,1080 H0Z" fill="url(#rockG)" stroke="${OL}" stroke-width="5"/><path d="M1920,0 L1520,0 L1560,520 L1480,1080 H1920Z" fill="url(#rockG)" stroke="${OL}" stroke-width="5"/>`);
  if (kind === 'rocket') {
    const hx = 420 + Math.sin(t) * 20, hy = 260 + Math.sin(t * 1.3) * 14, fire = 0.3, catchT = 1.0;
    s += heli(hx, hy, 0.8, t, { rot: 6 });
    const gS = 900 / hOf('g', ''), gx = 1430, sp = castSpec('g', '', 0, {});
    const hand = [gx - (sp.shw + 170) * gS, 1120 - (sp.leg * 0.9 + sp.torso - 6) * gS];
    s += `<circle cx="${gx}" cy="500" r="560" fill="url(#greenG)" opacity="0.5"/>` + fig('g', 'angry', 'punch', '', gx, 1120, gS, lt > catchT - 0.15 ? 0.18 : 0.001, { dir: -1 });
    if (lt > fire) { const q = clamp((lt - fire) / (catchT - fire)), x = lerp(hx + 120, hand[0] - 40, q), y = lerp(hy + 60, hand[1], q), rot = Math.atan2(hand[1] - hy, hand[0] - hx) * 57.3; s += rocketM(x, y, 0.9, rot, lt < catchT ? t : 0); if (lt >= catchT) s += burst(hand[0], hand[1], 70 * Math.max(0, 1 - (lt - catchT) * 2), '#FFF4C0', 4) + smokeFx(t, 4, hand[1] + 100, '#8A8480', 0.4, 2); }
    return wrapShake(s, shake(lt, catchT, 14, 0.4));
  }
  const thrown = sh.sec === 13;
  const pos = [[520, 300, 0.7], [1000, 200, 0.55], [1440, 330, 0.75]];
  pos.forEach(([x, y, sc], i) => { const sw = thrown ? Math.sin(clamp((lt - 0.6) / 0.6) * Math.PI) * (i === 1 ? -120 : i === 0 ? -60 : 80) : 0; s += heli(x + Math.sin(t * 0.7 + i) * 30 + (thrown ? 0 : lt * 60), y + Math.sin(t * 1.4 + i) * 14 + sw, sc, t + i, { rot: (thrown ? sw * 0.15 : 4), light: sh.sec === 1 ? 1 : 0 }); });
  if (thrown) { const q = clamp(lt / (d * 0.7)), x = lerp(300, 2100, q), y = lerp(1100, 120, q); s += `<path d="M${f1(x)},${f1(y)} L${f1(lerp(300, 2100, Math.max(0, q - 0.25)))},${f1(lerp(1100, 120, Math.max(0, q - 0.25)))}" stroke="#E8E4DC" stroke-width="18" opacity="0.6" stroke-linecap="round"/>` + rocketM(x, y, 0.8, -30, t); }
  if (sh.sec === 1) s += [0, 1, 2].map(i => tank(300 + i * 600 + lt * 40, 1010, 0.3, { dir: 1, t })).join('');
  return s;
};
// --- обратный отсчёт ---
UI.count = (sh, t, lt) => {
  const W8 = sh.w || [], at = re => { const w = W8.find(w => re.test(w[1].toLowerCase())); return w ? w[0] : null; };
  const t9 = at(/тоғыз/) ?? 1.6, t8 = at(/сегіз/) ?? 2.4, n = lt >= t8 - 0.05 ? 8 : lt >= t9 - 0.05 ? 9 : 10, tn = n === 8 ? t8 : n === 9 ? t9 : (at(/^он/) ?? 0.8);
  let s = rect(0, 0, W, H, '#0A0C0E') + [...Array(30)].map((_, i) => `<rect x="0" y="${i * 36}" width="${W}" height="2" fill="#7CFF8A" opacity="0.05"/>`).join('');
  s += `<rect x="260" y="140" width="1400" height="760" rx="20" fill="#06100A" stroke="#2A3A2E" stroke-width="12"/>` + T(960, 240, 'ГАММА-СЫНАҚ · ЖАРЫЛЫСҚА ДЕЙІН', { size: 46, fam: 'Oswald', wt: 700, fill: '#7CFF8A', ls: 6 });
  const k = ease.outBack(clamp((lt - tn + 0.05) / 0.2));
  s += `<g transform="translate(960,640) scale(${f1(lerp(1.25, 1, k) * 100) / 100})">${T(0, 0, '00:' + String(n).padStart(2, '0'), { size: 300, fam: 'Oswald', wt: 700, fill: '#FF3A2A', stroke: '#300806', sw: 6 })}</g>`;
  const a = (lt % 1) * 360; s += `<circle cx="960" cy="540" r="460" fill="none" stroke="#FF3A2A" stroke-width="6" opacity="0.25"/><path d="M960,80 A460,460 0 ${a > 180 ? 1 : 0},1 ${f1(960 + Math.sin(a / 57.3) * 460)},${f1(540 - Math.cos(a / 57.3) * 460)}" stroke="#FF3A2A" stroke-width="10" fill="none" opacity="0.7"/>`;
  const al = (Math.sin(t * 6) + 1) / 2; s += `<circle cx="160" cy="140" r="${f1(140 + al * 80)}" fill="url(#redG)" opacity="${f1(0.5 + al * 0.5)}"/><circle cx="1760" cy="140" r="${f1(140 + al * 80)}" fill="url(#redG)" opacity="${f1(0.5 + al * 0.5)}"/>`;
  return s;
};
// --- гамма-взрыв ---
UI.gamma = (sh, t, lt) => {
  const wave = kindOf(sh, ['wave'], '') === 'wave', d = lt0(sh);
  if (wave) {
    let s = rect(0, 0, W, H, '#0A1A0A') + `<circle cx="1500" cy="500" r="900" fill="url(#gammaG)" opacity="${f1(0.7 + 0.2 * Math.sin(t * 9))}"/>`;
    const sp = castSpec('h', 'lab', 0, {}), S = 3.3, hc = sp.leg + sp.torso + sp.neck + sp.ry * 0.82;
    const fl = (Math.sin(t * 31) + Math.sin(t * 17)) > 0.6;
    s += `<g transform="translate(900,${f1(500 + hc * S)}) scale(${S})"${fl ? ' filter="url(#gG)"' : ''}>${person('h', 'shock', 'face', 'lab', { t, seed: 1, k: S, dir: 1 })}</g>`;
    for (let i = 0; i < 5; i++) { const ph = (lt * 0.9 + i / 5) % 1, x = lerp(2300, -400, ph); s += `<path d="M${f1(x)},-50 Q${f1(x - 160)},540 ${f1(x)},1130" stroke="#C8FF8A" stroke-width="${f1(30 + i * 6)}" fill="none" opacity="${f1(0.35 * Math.sin(ph * Math.PI))}"/>`; }
    s += `<g opacity="${f1(0.25 + 0.25 * Math.sin(t * 13))}">` + [...Array(40)].map((_, i) => { const ph = (lt * 1.2 + i / 40) % 1; return `<path d="M${f1(2000 - ph * 2300)},${f1((i * 97) % 1080)} h-60" stroke="#E8FFC8" stroke-width="4"/>`; }).join('') + `</g>`;
    s += `<rect width="${W}" height="${H}" fill="#9CFF6A" opacity="${f1(0.12 + 0.1 * Math.sin(t * 20))}"/>` + `<rect width="${W}" height="${H}" fill="url(#vigG)"/>`;
    return wrapShake(s, [Math.sin(t * 60) * 6, Math.cos(t * 53) * 4]);
  }
  const fl = 0.2;
  let s = desertSky(t, sh, 'day') + desertLand(t, 'day', 760, 12, { noProps: 1 });
  const q = clamp((lt - fl) / (d - fl)), R = lerp(40, 1300, ease.outCubic(q));
  if (lt > fl) { s += `<rect width="${W}" height="${H}" fill="#2A5A1A" opacity="${f1(0.45 * q)}"/><ellipse cx="1500" cy="760" rx="${f1(R)}" ry="${f1(R * 0.75)}" fill="url(#gammaG)"/><path d="M${f1(1500 - R * 1.1)},780 Q1500,${f1(760 - R * 0.2)} ${f1(1500 + R * 1.1)},780 V900 H${f1(1500 - R * 1.1)}Z" fill="#E8CBA0" opacity="${f1(0.7 * q)}"/>`; s += dustCloud(1500 - R * 0.6, 800, q, '#C8D8A0', 10, 900, 6); }
  else s += `<g transform="translate(1500,760)"><path d="M-40,0 L-14,-200 H14 L40,0" stroke="#3A3A3E" stroke-width="7" fill="none"/><rect x="-30" y="-230" width="60" height="34" fill="#5A5E66" stroke="${OL}" stroke-width="4"/></g>`;
  // Брюс — силуэт на переднем плане
  const hS = 760 / hOf('h', 'lab');
  if (lt > fl) s += `<g filter="url(#blur12)">${fig('h', 'shock', 'face', 'lab', 520, 1120, hS * 1.02, t, { dir: 1, filter: 'gSilG' })}</g>`;
  s += fig('h', 'shock', 'face', 'lab', 520, 1120, hS, t, { dir: 1, filter: lt > fl ? 'gSil' : undefined });
  s += flashR(lt, fl, 0.6, '#F4FFE8', 1);
  return wrapShake(s, shake(lt, fl, 30, 1.2));
};
// --- мониторы ---
UI.monitor = (sh, t, lt) => {
  const exile = kindOf(sh, ['exile'], '') === 'exile';
  if (exile) {
    let s = rect(0, 0, W, H, '#0A0E14') + `<circle cx="960" cy="200" r="900" fill="url(#lampG)" opacity="0.25"/>`;
    s += `<rect x="220" y="110" width="1480" height="800" rx="16" fill="#0E1A24" stroke="#2A3A4A" stroke-width="14"/>`;
    s += `<g transform="translate(560,500)"><rect x="-260" y="-320" width="520" height="640" fill="#1A2A1A" stroke="#7CFF8A" stroke-width="4"/><clipPath id="exC"><rect x="-260" y="-320" width="520" height="640"/></clipPath><g clip-path="url(#exC)">${fig('g', 'angry', '', '', 0, 720, 1.25, t, { filter: 'gStone' })}</g></g>`;
    s += [['НЫСАН:', 'ХАЛК'], ['БОЙЫ:', '≈ 3 М'], ['ҚАУІП:', 'ӨТЕ ЖОҒАРЫ'], ['ШЕШІМ:', '']].map(([a, b], i) => T(900, 300 + i * 110, a, { size: 52, fam: 'Oswald', wt: 700, fill: '#7CFF8A', anc: 'start' }) + T(1160, 300 + i * 110, b, { size: 52, fam: 'Oswald', wt: 700, fill: '#F4FFE8', anc: 'start' })).join('');
    const st = 1.1, k = clamp((lt - st) / 0.15);
    if (lt > st) s += `<g transform="translate(1260,700) rotate(-8) scale(${f1(lerp(2.4, 1, ease.outCubic(k)) * 100) / 100})" opacity="${f1(k)}"><rect x="-330" y="-80" width="660" height="160" fill="none" stroke="#E8302A" stroke-width="14"/>${T(0, 36, 'ЖЕР АУДАРУ', { size: 100, fam: 'Oswald', wt: 700, fill: '#E8302A', ls: 6 })}</g>`;
    return wrapShake(s, shake(lt, st + 0.12, 14, 0.4));
  }
  // камера наблюдения
  let inner = BG.base(t, Object.assign({}, sh, { flags: ['night'], chars: [] })).bg;
  const q = clamp(lt / lt0(sh));
  inner += fig('g', 'angry', 'run', 'grey', lerp(700, 1300, q), 1020, 0.85, t) + fig('s', 'shock', 'run', '', lerp(1500, 1800, q), 1020, 0.6, t, { seed: 3 });
  let s = `<g filter="url(#gCCTV)">${inner}</g>` + [...Array(54)].map((_, i) => `<rect x="0" y="${i * 20}" width="${W}" height="3" fill="#000" opacity="0.25"/>`).join('');
  const gl = Math.sin(t * 3.7) > 0.85; if (gl) s += rect(0, (t * 700) % 1080, W, 60, '#fff', 'opacity="0.18"');
  s += T(60, 80, 'КАМ-04', { size: 44, fam: 'JetBrains Mono', fill: '#E8E8E8', anc: 'start' }) + T(1860, 80, '02:13:' + String(47 + Math.floor(lt)).padStart(2, '0'), { size: 44, fam: 'JetBrains Mono', fill: '#E8E8E8', anc: 'end' }) + ((lt * 1.5) % 1 < 0.5 ? `<circle cx="80" cy="140" r="14" fill="#E8302A"/>` + T(110, 154, 'REC', { size: 36, fam: 'JetBrains Mono', fill: '#E8302A', anc: 'start' }) : '');
  s += `<path d="M60,200 V60 H200 M1860,200 V60 H1720 M60,880 V1020 H200 M1860,880 V1020 H1720" stroke="#E8E8E8" stroke-width="5" fill="none"/>`;
  return s;
};
// --- плакат «ІЗДЕЛУДЕ» ---
UI.poster = (sh, t, lt) => {
  const psp = castSpec('h', 'fug', 0, {}), PH = psp.leg + psp.torso + psp.neck + psp.ry * 0.82;
  let s = rect(0, 0, W, H, '#8A4A36');
  for (let j = 0; j < 24; j++) for (let i = 0; i < 16; i++) s += `<rect x="${i * 130 - (j % 2) * 65 + 3}" y="${j * 46 + 3}" width="124" height="40" fill="${(i * 7 + j * 3) % 5 ? '#9A5640' : '#84462F'}"/>`;
  const z = 1 + 0.06 * clamp(lt / lt0(sh));
  let p = '';
  [[440, 560, -6, 0.15], [1480, 540, 5, 0.45], [960, 520, -1, 0.75]].forEach(([x, y, r, tin], i) => {
    if (lt < tin) return; const k = ease.outBack(clamp((lt - tin) / 0.18)), sc = lerp(1.4, 1, k) * (i === 2 ? 1.12 : 0.9);
    let q = `<rect x="-250" y="-340" width="500" height="680" fill="#EFE4C8" stroke="${OL}" stroke-width="5"/>` + T(0, -250, 'ІЗДЕЛУДЕ', { size: 92, fam: 'Oswald', wt: 700, fill: '#1A1410', ls: 6 });
    q += `<rect x="-170" y="-200" width="340" height="300" fill="#C8BCA0" stroke="${OL}" stroke-width="4"/><clipPath id="pc${i}"><rect x="-170" y="-200" width="340" height="300"/></clipPath><g clip-path="url(#pc${i})" filter="url(#gS)">${fig('h', 'neutral', '', 'fug', 0, -40 + PH * 1.7, 1.7, 0.5, { seed: 2 })}</g>`;
    q += T(0, 170, 'БРЮС БЭННЕР', { size: 54, fam: 'Oswald', wt: 700, fill: '#1A1410', ls: 3 }) + T(0, 240, 'ҚАУІПТІ · ХАБАРЛАҢЫЗ', { size: 32, wt: 800, fill: '#8A1A1A' }) + `<circle cx="0" cy="-320" r="10" fill="#8A8A90" stroke="${OL}" stroke-width="3"/>`;
    p += `<g transform="translate(${x},${y}) rotate(${r + Math.sin(t * 2 + i) * 0.6}) scale(${f1(sc * 100) / 100})">${q}</g>`;
  });
  s += `<g transform="translate(960,540) scale(${f1(z * 1000) / 1000}) translate(-960,-540)">${p}</g>`;
  for (let i = 0; i < 6; i++) { const ph = (t * 0.6 + i / 6) % 1; s += `<path d="M${f1(-100 + ph * 2200)},${f1(200 + i * 140)} q20,-10 40,0" stroke="#D8C8A0" stroke-width="4" fill="none" opacity="0.5"/>`; }
  return s;
};
// --- карта ---
UI.map = (sh, t, lt) => {
  const W8 = sh.w || [], at = re => { const w = W8.find(w => re.test(w[1].toLowerCase())); return w ? w[0] : null; };
  let s = rect(0, 0, W, H, '#0E1A24') + [...Array(20)].map((_, i) => `<path d="M${i * 100},0 V1080 M0,${i * 60} H1920" stroke="#1A2A3A" stroke-width="2"/>`).join('');
  s += `<path d="M${US.map(p => prj(...p).map(f1).join(',')).join(' L')}Z" fill="#2A3A2E" stroke="#7CFF8A" stroke-width="5" stroke-linejoin="round"/>`;
  const pts = [['НЬЮ-МЕКСИКО', -106, 34.5, 0], ['АРИЗОНА', -111.7, 34.3, at(/аризона/) ?? 0.4], ['НЕВАДА', -116.9, 38.8, at(/невада/) ?? 1.2], ['ТЕХАС', -99, 31.5, at(/техас/) ?? 2.0]];
  const P = pts.map(([n, lo, la, tw]) => [n, ...prj(lo, la), tw]);
  let d = `M${f1(P[0][1])},${f1(P[0][2])}`, head = [P[0][1], P[0][2]];
  for (let i = 1; i < P.length; i++) { const q = clamp((lt - P[i][3] + 0.6) / 0.6); if (q <= 0) break; const x = lerp(P[i - 1][1], P[i][1], q), y = lerp(P[i - 1][2], P[i][2], q); d += ` L${f1(x)},${f1(y)}`; head = [x, y]; }
  s += `<path d="${d}" stroke="${YEL}" stroke-width="8" fill="none" stroke-dasharray="22,14" stroke-linecap="round"/>`;
  P.forEach(([n, x, y, tw], i) => { if (lt < tw - 0.05 && i > 0) return; const k = ease.outBack(clamp((lt - tw + 0.05) / 0.25)); s += `<g transform="translate(${f1(x)},${f1(y)}) scale(${f1((i ? k : 1) * 100) / 100})"><path d="M0,0 C-24,-34 -26,-60 0,-64 C26,-60 24,-34 0,0Z" fill="${i ? '#E8302A' : '#8A929E'}" stroke="${OL}" stroke-width="4"/><circle cy="-44" r="9" fill="#fff"/><g transform="translate(${i === 0 ? 40 : i === 1 ? -60 : 0},${i === 0 ? 150 : 0})"><rect x="-${n.length * 15 + 20}" y="-130" width="${n.length * 30 + 40}" height="56" rx="10" fill="#0A0E0A" stroke="${i ? YEL : '#8A929E'}" stroke-width="3"/>${T(0, -90, n, { size: 36, fam: 'Oswald', wt: 700, fill: i ? YEL : '#C8CCD4', ls: 2 })}</g></g>`; });
  s += `<g transform="translate(${f1(head[0])},${f1(head[1])})"><circle r="${f1(22 + 6 * Math.sin(t * 8))}" fill="${YEL}" opacity="0.4"/><circle r="12" fill="${YEL}" stroke="${OL}" stroke-width="3"/></g>`;
  const oh = prj(-82.8, 40.3), ny = prj(-74, 40.7); s += `<circle cx="${f1(oh[0])}" cy="${f1(oh[1])}" r="8" fill="#8A929E"/>${T(oh[0], oh[1] - 20, 'ОГАЙО', { size: 26, wt: 800, fill: '#8A929E' })}<circle cx="${f1(ny[0])}" cy="${f1(ny[1])}" r="8" fill="#8A929E"/>${T(ny[0] - 10, ny[1] + 44, 'НЬЮ-ЙОРК', { size: 26, wt: 800, fill: '#8A929E' })}`;
  return s + `<rect width="${W}" height="${H}" fill="url(#vig)"/>`;
};
// --- падение с вертолёта ---
UI.fall = (sh, t, lt) => {
  const g = kindOf(sh, ['h', 'g'], sh.args[0] || 'h') === 'g' || (sh.chars[0] && sh.chars[0][0] === 'g'), d = lt0(sh), sp = 2600;
  let s = `<rect width="${W}" height="${H}" fill="url(#skyN)"/>` + rect(0, 0, W, H, '#C8401E', 'opacity="0.18"');
  const off = (t * sp) % 1300;
  for (let k = -1; k < 2; k++) { const y0 = -off + k * 1300; s += nyBlock(-60, y0 + 1300, 560, 1300, '#3A2420', '#FFD66B', 1, t, 21 + k, { fire: 1 }).replace(/<path d="M[^"]*h[^"]*" stroke="#00000055"[^>]*>/g, '') + nyBlock(1420, y0 + 1300, 560, 1300, '#2E2830', '#FFE08A', 1, t, 31 + k, {}); }
  s += vLines(t, 18, '#fff', 0.35, -1, 4);
  if (!g && lt < 0.8) s += heli(960, lerp(80, -260, lt / 0.8), 0.7, t, {});
  const k = g ? sm(0.2, 1.2, lt) : 0, cross = sm(0.3, 0.7, k);
  const S1 = 0.95, S2 = 0.95 * 1.3, rot = 180 + Math.sin(t * 2) * 12;
  if (cross < 1) s += fig('h', g ? 'angry' : 'angry', 'up', 'fug', 960, 300, lerp(S1, S1 * 1.3, k), t, { rot, op: 1 - cross });
  if (cross > 0) { s += `<circle cx="960" cy="560" r="${f1(400 + 100 * Math.sin(t * 12))}" fill="url(#greenG)" opacity="${f1(cross)}"/>` + fig('g', 'angry', 'up', '', 960, 220, lerp(S2 * 0.8, S2, k), t, { rot, op: cross }); }
  if (g) s += flashR(lt, 0.6, 0.25, '#D8FFC8', 0.7);
  return s + `<rect width="${W}" height="${H}" fill="url(#vig)"/>`;
};
// --- бои ---
UI.fight = (sh, t, lt) => {
  const kind = kindOf(sh, ['bus', 'hit', 'arena', 'champ'], 'hit'), d = lt0(sh), I = IMP.fight;
  if (kind === 'bus') {
    let s = BG.city(t, Object.assign({}, sh, { flags: ['night', 'fire'], chars: [] })).bg;
    const vS = 880 / hOf('v', '');
    s += fig('v', 'angry', lt < 0.35 ? 'lift' : 'punch', '', 1460, 1060, vS, lt < 0.35 ? t : 0.18, { dir: -1 });
    const sp = castSpec('v', '', 0, {});
    if (lt < 0.35) s += `<g transform="translate(1460,${f1(1060 - (sp.leg + sp.torso + 190) * vS)})">${bus(0, 0, 0.55, -4)}</g>`;
    else { const q = clamp((lt - 0.35) / (d * 0.6)); s += `<g transform="translate(${f1(lerp(1300, -300, q))},${f1(lerp(400, 600, q) - Math.sin(q * Math.PI) * 120)}) rotate(${f1(-q * 220)}) scale(${f1(lerp(0.55, 1.6, q) * 100) / 100})">${bus(0, 0, 1, 0)}</g>` + speedLines(t, 12, '#fff', 0.4, -1, 5); }
    return wrapShake(s, shake(lt, 0.35, 12, 0.4));
  }
  if (kind === 'hit') {
    let s = BG.city(t, Object.assign({}, sh, { flags: ['night', 'fire'], chars: [] })).bg;
    const vS = 900 / hOf('v', ''), gS = 820 / hOf('g', '');
    s += fig('v', 'angry', 'punch', '', 1260, 1070, vS, Math.min(lt, 0.18), { dir: -1 });
    const q = clamp((lt - I) / 0.45), wallX = 260;
    s += `<g transform="translate(${wallX},540)">${[...Array(10)].map((_, i) => { const a = i * 0.63; return `<path d="M0,0 L${f1(Math.cos(a) * 260 * clamp(q * 1.6))},${f1(Math.sin(a) * 300 * clamp(q * 1.6))}" stroke="#1A1410" stroke-width="10"/>`; }).join('')}</g>`;
    const gx = lt < I ? 820 : lerp(820, wallX + 120, ease.outCubic(q)), gr = lt < I ? 0 : lerp(0, -18, q);
    s += fig('g', lt < I ? 'angry' : 'shock', '', '', gx, lt < I ? 1070 : lerp(1070, 900, q), gS, t, { dir: 1, rot: gr });
    if (lt >= I) s += burst(980, 600, 110 * (1 - q * 0.6), '#FFF4C0', 7) + debris(wallX + 60, 600, clamp((lt - I - 0.35) / 1.2), 9, 22, ['#6A4A3A', '#8A5A44', '#4A3A30'], 0.6);
    return wrapShake(s, shake(lt, I + 0.35, 26, 0.6)) + flashR(lt, I, 0.15, '#FFFFFF', 0.7);
  }
  const champ = kind === 'champ';
  let s = BG.arena(t, Object.assign({}, sh, { flags: ['cheer'], chars: [] })).bg;
  if (champ) {
    const k = ease.outCubic(clamp(lt / 1.4)), cS = 1050 / hOf('v', ''), step = Math.abs(Math.sin(lt * 3));
    s += `<rect width="${W}" height="${H}" fill="#2A0A06" opacity="0.35"/>` + fireFx(260, 900, 1.6, t, 1) + fireFx(1660, 900, 1.6, t, 2);
    s += fig('v', 'angry', 'cross', '', 1180, lerp(1400, 1120, k) - step * 10, cS, t, { dir: -1, filter: 'gStone' });
    s += fig('g', 'angry', '', 'glad', 420, 1080, 700 / hOf('g', 'glad'), t, { dir: 1 });
    s += dustCloud(1180, 1080, 0.3 + step * 0.2, '#C88A5A', 8, 600, 3);
    if (lt > 1.2) s += plate('ЧЕМПИОН', t, sh.t0 + 1.2, 560, 200, 72);
    return wrapShake(s, [0, step > 0.97 ? 8 : 0]);
  }
  const gS = 760 / hOf('g', 'glad'), eS = 560 / hOf('e', '');
  s += fig('g', 'angry', 'punch', 'glad', 760, 1060, gS, Math.min(lt, 0.18), { dir: 1 });
  const q = clamp((lt - I) / 0.8); s += fig('e', lt < I ? 'angry' : 'shock', '', '', lerp(1240, 1900, q), lerp(1060, 700, q) + q * q * 500, eS, t, { dir: -1, rot: q * 160, seed: 4 });
  if (lt >= I) s += burst(1180, 640, 100 * (1 - q * 0.5), '#FFF4C0', 3);
  return wrapShake(s, shake(lt, I, 16, 0.4));
};
// --- хлопок ---
UI.clap = (sh, t, lt) => {
  const I = IMP.clap;
  let s = BG.city(t, Object.assign({}, sh, { flags: ['night', 'smoke'], chars: [] })).bg;
  const gS = 900 / hOf('g', ''), sp = castSpec('g', '', 0, {}), hy = 1080 - (sp.leg + sp.torso * 0.75) * gS;
  s += fig('g', 'angry', lt < I ? 'lift' : 'cross', '', 760, 1080, gS, t, { dir: 1 });
  if (lt >= I) { const q = lt - I; for (let i = 0; i < 4; i++) { const k = clamp((q - i * 0.1) / 0.9); if (k > 0 && k < 1) s += `<path d="M${f1(800 + k * 1300)},${f1(hy - 600 * (0.3 + k))} Q${f1(900 + k * 1500)},${f1(hy)} ${f1(800 + k * 1300)},${f1(hy + 600 * (0.3 + k))}" stroke="#E8FFF8" stroke-width="${f1(40 * (1 - k))}" fill="none" opacity="${f1(0.9 * (1 - k))}"/>`; }
    const vq = clamp(q / 1.0); s += fig('v', 'shock', '', '', lerp(1600, 2300, vq), lerp(1080, 700, vq), 0.8, t, { dir: -1, rot: vq * 90 });
    s += taxi(lerp(1300, 1900, vq), 1060 - Math.sin(vq * Math.PI) * 300, 0.6, { rot: vq * 280 }) + [...Array(20)].map((_, i) => { const kk = clamp(q * 1.5 - i * 0.02); return `<rect x="${f1(1100 + i * 40 + kk * 400)}" y="${f1(200 + (i * 53) % 500 - kk * 100 + kk * kk * 300)}" width="12" height="16" fill="#BFE0F0" opacity="${f1(1 - kk)}" transform="rotate(${f1(kk * 400)},${f1(1100 + i * 40)},${f1(200 + (i * 53) % 500)})"/>`; }).join('');
    s += burst(840, hy, 150 * Math.max(0, 1 - q * 3), '#FFF8E0', 6) + dustCloud(1400, 1060, clamp(q / 2.5), '#4A4448', 12, 1200, 8); }
  return wrapShake(s, shake(lt, I, 34, 0.8)) + flashR(lt, I, 0.2, '#FFFFFF', 0.85);
};
// --- корабль ---
UI.capsule = (sh, t, lt) => {
  const kind = kindOf(sh, ['launch', 'crash', 'home'], 'launch'), d = lt0(sh), k = clamp(lt / d);
  if (kind === 'crash') {
    let s = `<rect width="${W}" height="${H}" fill="url(#skyAl)"/>` + sunR(420, 220, 80) + `<circle cx="1560" cy="160" r="40" fill="#FFE0A0"/><circle cx="1560" cy="160" r="140" fill="url(#sunYG)" opacity="0.6"/>`;
    s += `<path d="M0,760 L200,600 L320,720 L520,520 L700,760 Z M1200,760 L1380,560 L1500,680 L1700,480 L1920,700 V760Z" fill="#7A2E22" stroke="${OL}" stroke-width="4"/><path d="M0,760 Q960,720 1920,760 V1080 H0Z" fill="#C8543A" stroke="${OL}" stroke-width="3"/><path d="M0,900 Q900,860 1920,920 V1080 H0Z" fill="#B0482E"/>`;
    const I = Math.min(1.3, d * 0.45);
    if (lt < I) { const q = lt / I; s += ship(lerp(200, 1100, q), lerp(-100, 860, q * q), 0.7, 40, t, { trail: '#FF8A3A', long: 200 }) + `<circle cx="${f1(lerp(200, 1100, q))}" cy="${f1(lerp(-100, 860, q * q))}" r="160" fill="url(#fireG)"/>`; }
    else { const q = lt - I; s += `<g transform="translate(1120,900) rotate(28)">${ship(0, 0, 0.7, 0, t, { trail: 0 })}</g>` + fireFx(1080, 900, 1.2, t, 3) + smokeFx(t, 6, 900, '#3A2A28', 0.5, 4) + debris(1120, 880, Math.min(q, 1.6), 3, 26, ['#7A2E22', '#C8543A', '#5A2A20'], 0.9) + shockRing(1120, 900, clamp(q / 0.8), 1500, 200, '#FFE8C0', 40) + dustCloud(1120, 900, clamp(q / 1.5), '#D88A5A', 14, 1400, 5); }
    return wrapShake(s, shake(lt, I, 32, 0.9)) + flashR(lt, I, 0.25, '#FFF4E0', 0.9);
  }
  let s = rect(0, 0, W, H, '#03040C') + stars(t, 220, 13, 1080) + `<ellipse cx="500" cy="300" rx="700" ry="260" fill="#3A1A5A" opacity="0.3"/>`;
  if (kind === 'launch') { s += earth(380, 1200, lerp(700, 560, k), t) + ship(lerp(700, 1500, ease.inQuad(k)), lerp(700, 280, ease.inQuad(k)), lerp(0.9, 0.35, k), -28, t, { trail: '#8AD8FF' }); }
  else { s += earth(lerp(1500, 1250, k), 560, lerp(140, 520, ease.inCubic(k)), t) + ship(lerp(500, 900, k), lerp(480, 560, k), lerp(0.7, 0.3, k), 6, t, { trail: '#8AD8FF' }); }
  return s;
};
// --- воспоминание ---
UI.memory = (sh, t, lt) => {
  let inner = BG.home(t, Object.assign({}, sh, { flags: ['night'], chars: [] })).bg;
  const aS = 900 / hOf('a', ''), kS = 520 / hOf('h', 'kid'), gS = 940 / hOf('g', '');
  inner += `<circle cx="1180" cy="620" r="${f1(460 + 30 * Math.sin(t * 2))}" fill="url(#greenG)" opacity="0.7"/>` + fig('g', 'angry', '', '', 1240, 1060, gS, t, { op: 0.45 + 0.1 * Math.sin(t * 3), dir: -1, gaze: -1 });
  inner += fig('a', 'angry', 'point', '', 520, 1060, aS, t, { dir: 1, talk: 1 }) + fig('h', 'cry', '', 'kid', 1180, 1060, kS, t, { dir: -1, gaze: -1 });
  const z = 1 + 0.05 * clamp(lt / lt0(sh));
  let s = `<g transform="translate(960,540) scale(${f1(z * 1000) / 1000}) translate(-960,-540)"><g filter="url(#gMem)">${inner}</g></g>`;
  const fl = 0.06 + 0.05 * Math.abs(Math.sin(t * 23)); s += rect(0, 0, W, H, '#C8FFB0', `opacity="${f1(fl)}"`) + `<rect width="${W}" height="${H}" fill="url(#vig)"/><rect width="${W}" height="${H}" fill="url(#vigG)" opacity="0.6"/>`;
  const r = rnd(Math.floor(t * 12)); for (let i = 0; i < 6; i++) s += `<path d="M${f1(r() * W)},0 V1080" stroke="#E8FFE0" stroke-width="${f1(1 + r() * 2)}" opacity="${f1(0.1 + r() * 0.15)}"/>`;
  return s;
};
// --- концовка ---
UI.endcard = (sh, t, lt) => {
  const rt = t - sh.run0, q = sh.args[0] || '';
  let s = `<rect width="${W}" height="${H}" fill="url(#skyDusk)"/>` + `<circle cx="960" cy="760" r="150" fill="#FFD08A" opacity="0.9"/>` + skyline(71, 1080, 260, 600, '#2A2450', '#FFD66B', t) + `<rect width="${W}" height="${H}" fill="#05060E" opacity="0.25"/>`;
  const k1 = ease.outBack(clamp(rt / 0.4));
  s += `<g transform="translate(960,150) scale(${f1(lerp(0.3, 1, k1) * 100) / 100})">${T(0, 30, q, { size: 92, fam: 'Oswald', wt: 700, fill: YEL, stroke: OL, sw: 12, ls: 2 })}</g>`;
  s += `<circle cx="960" cy="820" r="380" fill="url(#greenG)" opacity="0.5"/>` + fig('g', rt > 3 ? 'smile' : 'neutral', rt > 3 ? 'think' : 'cross', 'smart', 960, 1110, 640 / hOf('g', 'smart'), t, { dir: 1 });
  const chip = (x, txt, col, tin, icon) => { if (rt < tin) return ''; const k = ease.outBack(clamp((rt - tin) / 0.25)), cw = Math.max(380, txt.length * 40 + 150); return `<g transform="translate(${x},440) scale(${f1(lerp(0.3, 1, k) * 100) / 100}) rotate(${x < 960 ? -4 : 4})"><rect x="${-cw / 2}" y="-70" width="${cw}" height="140" rx="70" fill="${col}" stroke="${OL}" stroke-width="7"/>${icon(-cw / 2 + 70)}${T(30, 22, txt, { size: 50, wt: 900, fill: '#fff', stroke: OL, sw: 6 })}</g>`; };
  s += chip(370, 'БАСҚАРАМ', '#2E8A2A', 0.9, x => `<circle cx="${x}" cy="0" r="28" fill="none" stroke="#fff" stroke-width="7"/><path d="M${x},-28 V0 L${x + 16},12" stroke="#fff" stroke-width="6" fill="none"/>`) + chip(1550, 'ЕРІК БЕРЕМ', '#C8202F', 1.7, x => `<path d="M${x - 24},22 L${x - 6},-30 L${x + 4},0 L${x + 26},-24 L${x + 14},26Z" fill="#fff" stroke="${OL}" stroke-width="3"/>`);
  s += T(960, 360, 'НЕМЕСЕ', { size: 50, wt: 900, fill: '#fff', stroke: OL, sw: 6, op: rt > 1.7 ? 1 : 0 });
  if (rt > 3.4) s += popWord('КОММЕНТКЕ ЖАЗ!', t, sh.run0 + 3.4, 480, 800, 62, -4);
  if (rt > 5) { const k = ease.outBack(clamp((rt - 5) / 0.25)); s += `<g transform="translate(1610,930) scale(${f1(lerp(0.3, 1, k) * 100) / 100})"><rect x="-280" y="-54" width="560" height="108" rx="20" fill="#E8302A" stroke="${OL}" stroke-width="6"/>${T(0, 17, 'АРНАҒА ЖАЗЫЛ', { size: 46, wt: 900, fill: '#fff' })}</g>`; }
  return s;
};
// --- превью ---
UI.thumb = (sh, t, lt) => {
  let s = `<clipPath id="thL"><path d="M0,0 L900,0 L760,1080 L0,1080Z"/></clipPath><g clip-path="url(#thL)">${BG.lab(0.5, { flags: [], chars: [], t0: 0 }).bg}<rect width="${W}" height="${H}" fill="#0A1430" opacity="0.35"/>`;
  const sp = castSpec('h', 'lab', 0, {}), S = 2.6, hc = sp.leg + sp.torso + sp.neck + sp.ry * 0.82;
  s += `<g transform="translate(430,${f1(560 + hc * S)}) scale(${S})">${person('h', 'shock', '', 'lab', { t: 0.3, seed: 1, k: S, gaze: 0.5, dir: 1 })}</g></g>`;
  s += `<clipPath id="thR"><path d="M900,0 L1920,0 L1920,1080 L760,1080Z"/></clipPath><g clip-path="url(#thR)">${BG.canyon(0.5, { flags: [], chars: [], fr: 'c' }).bg}<rect width="${W}" height="${H}" fill="#0A1A0A" opacity="0.35"/><circle cx="1400" cy="560" r="700" fill="url(#gammaG)" opacity="0.55"/>`;
  const gp = castSpec('g', '', 0, {}), G = 2.35, gh = gp.leg + gp.torso + gp.neck + gp.ry * 0.82;
  s += `<g transform="translate(1400,${f1(520 + gh * G)}) scale(${G})">${person('g', 'angry', 'lift', '', { t: 0.3, seed: 1, k: G, gaze: -0.3, dir: -1 })}</g>` + debris(1400, 1080, 0.35, 4, 30, ['#8A6A4A', '#6A5A4A', '#A88A6A'], 0.9) + `</g>`;
  s += `<path d="M900,0 L760,1080" stroke="${GRN}" stroke-width="30"/><path d="M900,0 L760,1080" stroke="${OL}" stroke-width="7" transform="translate(-20,0)"/><path d="M900,0 L760,1080" stroke="${OL}" stroke-width="7" transform="translate(20,0)"/>`;
  s += `<rect width="${W}" height="${H}" fill="url(#vig)" opacity="0.7"/>`;
  s += `<g transform="translate(400,170) rotate(-4)">${T(0, 0, 'ҒАЛЫМ', { size: 160, fam: 'Montserrat', wt: 900, fill: '#FFFFFF', stroke: OL, sw: 24 })}</g>`;
  s += `<g transform="translate(1440,1000) rotate(-4)">${T(0, 0, 'ХАЛК', { size: 230, fam: 'Montserrat', wt: 900, fill: GRN, stroke: OL, sw: 28 })}</g>`;
  s += `<g transform="translate(830,560)"><circle r="92" fill="#2E9A2A" stroke="#fff" stroke-width="10"/><path d="M-40,0 H30 M5,-34 L40,0 L5,34" stroke="#fff" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g>`;
  s += `<g transform="translate(300,960) rotate(5)"><rect x="-200" y="-68" width="400" height="126" rx="20" fill="#E8302A" stroke="#fff" stroke-width="9"/>${T(0, 26, '30 ЖАС', { size: 92, fam: 'Oswald', wt: 700, fill: '#fff', stroke: OL, sw: 5 })}</g>`;
  return s;
};
const EXTRA_DEFS = `<defs><filter id="gSil" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0.02  0 0 0 0 0.05  0 0 0 0 0.03  0 0 0 1 0"/></filter><filter id="gSilG" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0.45  0 0 0 0 1  0 0 0 0 0.35  0 0 0 1 0"/></filter><filter id="gSilGr" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.1 0.1 0 0 0.02  0.15 0.3 0.05 0 0.1  0.05 0.1 0 0 0.02  0 0 0 1 0"/></filter><filter id="gCCTV" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.25 0.5 0.1 0 0.05  0.3 0.6 0.12 0 0.1  0.25 0.5 0.1 0 0.05  0 0 0 1 0"/></filter></defs>`;
UI.chapter = (sh, t, lt) => '';
function chapterCard(t, num, title, k0, k1) {
  const lt = t - k0, dur = k1 - k0, a = Math.min(clamp(lt / 0.35), clamp((dur - lt) / 0.35));
  let s = rect(0, 0, W, H, '#020302') + `<circle cx="960" cy="560" r="${f1(700 + lt * 60)}" fill="url(#greenG)" opacity="${f1(0.18 + 0.06 * Math.sin(t * 3))}"/>` + motes(t, 50, '#9CFF6A', 0.35, 31) + smokeFx(t, 6, 1100, '#0E2A10', 0.4, 5);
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
const NOVIG = ['title', 'black', 'endcard', 'thumb', 'count', 'map', 'monitor', 'memory', 'gamma', 'morph'];
window.renderFrame = function (t) {
  const sh = shotAt(t), lt = t - sh.t0, flags = sh.flags || [];
  let body = UI[sh.scene] ? UI[sh.scene](sh, t, lt) : sh.scene === 'hero' ? heroClose(sh, t, lt) : locationShot(sh, t, lt);
  if (flags.includes('shake') && lt < 0.9 && !['capsule'].includes(sh.scene)) { const a = 24 * (1 - lt / 0.9), dx = Math.sin(lt * 87) * a, dy = Math.cos(lt * 71) * a * 0.7; body = `<g transform="translate(960,540) scale(1.05) translate(${f1(-960 + dx)},${f1(-540 + dy)})">${body}</g>`; }
  if (flags.includes('rain') && !['title'].includes(sh.scene)) body += rainFx(t, sh.scene === 'hero' ? 0.7 : 1);
  if (!UI[sh.scene] && !flags.includes('rain')) body += motes(t, 18, flags.includes('night') ? '#C8D8FF' : '#FFF4D8', 0.3, sh.i + 3);
  if (!NOVIG.includes(sh.scene)) body += `<rect width="${W}" height="${H}" fill="url(#vig)"/>`;
  if (flags.includes('dark')) body += rect(0, 0, W, H, '#000', 'opacity="0.35"');
  if (flags.includes('flash') && sh.scene !== 'black' && lt < 0.35) body += `<rect width="${W}" height="${H}" fill="#F4FFE8" opacity="${f1(0.9 * (1 - lt / 0.35))}"/>`;
  if (sh.sec === 1) body += letterbox(70);
  body += pop(sh, t);
  const cta = TL.cfg && TL.cfg.cta; if (cta != null && sh.sec === cta) body += ctaOverlay(t, t - (TL.sections[cta] ? TL.sections[cta].off : sh.t0));
  let ch = ''; for (const [a, b, n, ti] of CH) if (t >= a && t < b) ch = chapterCard(t, n, ti, a, b);
  if (ch) body += ch; else body += badge(sh) + subs(sh, t);
  const fadeIn = clamp(t / 0.3), fadeOut = clamp((t - (TL.duration - 0.8)) / 0.8);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${DEFS}${EXTRA_DEFS}${body}${fadeIn < 1 ? `<rect width="${W}" height="${H}" fill="#000" opacity="${f1(1 - fadeIn)}"/>` : ''}${fadeOut > 0 ? `<rect width="${W}" height="${H}" fill="#000" opacity="${f1(fadeOut)}"/>` : ''}</svg>`;
};
window.HK_UI = UI;
})();
