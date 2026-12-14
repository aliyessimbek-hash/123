// «Бэтмен»: UI-сцены, кадр локации, крупный план, оверлеи (субтитры, бейдж возраста, поп-слова) и renderFrame.
(function () {
const B = window.BM, Wd = window.BMW, { W, H, OL, f1, esc, rnd, wrap, T, lines, clamp, lerp, ease, fr, emblem, person, castSpec } = B;
const { BG, DEFS, rainFx, snowFx, crackFx, batFlock, nightSky, skyline, moon, stars, cloudsN, lightning, clockFace, box, rect } = Wd;
const TL = window.TL; window.DURATION = TL.duration;
const NIGHT_LOC = new Set(['cinema', 'city', 'alley', 'roof', 'chem', 'arkham', 'tower', 'cave', 'well', 'pit']);
const YEL = '#FFD84A';

// ===== Бэтмобиль (свой дизайн): низкий бронированный, золотая орнамент-линия, без «крыльев» =====
function car(x, y, s, t, o = {}) {
  const sp = Math.sin(t * 30) * 1.5, rot = (t * (o.spin || 900)) % 360;
  const wheel = cx => `<g transform="translate(${cx},20)"><circle r="62" fill="#14161C" stroke="${OL}" stroke-width="4"/><circle r="34" fill="#2A2E38" stroke="#C9962E" stroke-width="5"/><g transform="rotate(${f1(rot)})">${[0, 1, 2, 3, 4].map(i => `<path d="M0,0 L${f1(Math.cos(i * 1.256) * 30)},${f1(Math.sin(i * 1.256) * 30)}" stroke="#C9962E" stroke-width="6"/>`).join('')}</g><circle r="8" fill="#C9962E"/></g>`;
  const flame = o.jet === false ? '' : `<path d="M-430,-30 L${f1(-560 - Math.abs(sp) * 30 - (t * 97 % 1) * 40)},-14 L-430,4Z" fill="#5AB4FF" opacity="0.85"/><path d="M-430,-24 L${f1(-500 - (t * 131 % 1) * 30)},-14 L-430,-2Z" fill="#E8F6FF"/>`;
  return `<g transform="translate(${f1(x)},${f1(y + sp)}) scale(${s})">${flame}
    <path d="M-440,20 L-430,-60 L-300,-80 L-150,-150 L60,-160 L200,-90 L420,-60 Q460,-40 450,10 L430,40 L-420,40Z" fill="#1A1C24" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M-120,-140 L50,-150 L170,-92 L-160,-92Z" fill="#2A4A6A" stroke="${OL}" stroke-width="4"/><path d="M-90,-136 L0,-140 L-40,-96 L-130,-96Z" fill="#9FD0FF" opacity="0.35"/>
    <path d="M-420,-40 L-300,-62 L-160,-80 L200,-76 L420,-46" stroke="#C9962E" stroke-width="6" fill="none"/>
    <path d="M-60,-20 q20,-24 40,0 q20,24 40,0 q20,-24 40,0" stroke="#C9962E" stroke-width="5" fill="none"/>
    <path d="M-430,-60 L-470,-110 L-380,-76Z" fill="#1A1C24" stroke="${OL}" stroke-width="4"/>
    ${emblem(300, -40, 0.7, '#C9962E', { sw: 6 })}
    <ellipse cx="440" cy="-28" rx="16" ry="9" fill="#BFE8FF"/><path d="M450,-28 L1100,-80 L1100,40Z" fill="#BFE8FF" opacity="0.12"/>
    ${wheel(-290)}${wheel(280)}</g>`;
}
B.car = car;
function sedan(x, y, s, t, rot = 0, col = '#5A1E22') {
  const r = (t * 900) % 360;
  const wh = cx => `<g transform="translate(${cx},30)"><circle r="44" fill="#14161C" stroke="${OL}" stroke-width="4"/><circle r="18" fill="#8A8A94" transform="rotate(${f1(r)})"/></g>`;
  return `<g transform="translate(${f1(x)},${f1(y)}) rotate(${f1(rot)}) scale(${s})"><path d="M-300,30 L-290,-40 L-170,-50 L-100,-120 L120,-120 L190,-50 L300,-40 L310,30Z" fill="${col}" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/><path d="M-80,-108 L100,-108 L160,-52 L-150,-52Z" fill="#9FC4E0" stroke="${OL}" stroke-width="4"/><path d="M10,-108 V-52" stroke="${OL}" stroke-width="5"/><ellipse cx="300" cy="-14" rx="10" ry="7" fill="#FFE9A8"/>${wh(-180)}${wh(190)}</g>`;
}
// ===== поп-слова и плашки =====
function burst(x, y, r, col, seed, k = 1, ry = null) { const n = 14, rr = rnd(seed), ax = r * 1.35, ay = ry != null ? ry : r * 0.9; let d = ''; for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n, R = (i % 2 ? 0.72 : (1 + rr() * 0.25)) * k; d += (i ? 'L' : 'M') + f1(x + Math.cos(a) * R * ax) + ',' + f1(y + Math.sin(a) * R * ay); } return `<path d="${d}Z" fill="${col}" stroke="${OL}" stroke-width="6" stroke-linejoin="round"/>`; }
function popWord(txt, t, t0, x = 420, y = 240, size = 96, rot = -7) {
  if (t < t0) return ''; const k = ease.outBack(clamp((t - t0) / 0.22)), sc = f1(lerp(0.3, 1, k) * 100) / 100;
  const rx = Math.max(150, txt.length * size * 0.42) / 1.35, ry = size * 0.95 + 34;
  return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${sc})">${burst(0, -size * 0.32, rx, '#E8302A', txt.length, 1, ry)}<text text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="${size}" fill="#FFE24A" stroke="${OL}" stroke-width="${f1(size * 0.12)}" paint-order="stroke" stroke-linejoin="round">${esc(txt)}</text></g>`;
}
function plate(txt, t, t0, x = 960, y = 150, size = 62) {
  if (t < t0) return ''; const k = ease.outBack(clamp((t - t0) / 0.25)), w = txt.length * size * 0.66 + 90;
  return `<g transform="translate(${x},${y}) scale(${f1(lerp(0.4, 1, k) * 100) / 100}) rotate(-2)"><rect x="${f1(-w / 2)}" y="${f1(-size * 0.95)}" width="${f1(w)}" height="${f1(size * 1.45)}" rx="${f1(size * 0.3)}" fill="#14182E" stroke="${YEL}" stroke-width="6"/><text x="0" y="${f1(size * 0.06)}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="${size}" fill="${YEL}" letter-spacing="3">${esc(txt)}</text></g>`;
}
function pop(sh, t) {
  const p = sh.pop; if (!p) return '';
  const ono = /!$/.test(p) || /^(ТАРС|БАМ|ГҮРС|ШАРТ)/.test(p);
  return ono ? popWord(p, t, sh.t0 + 0.1, sh.scene === 'fight' ? 960 : 430, sh.scene === 'fight' ? 300 : 250, p.length > 9 ? 80 : 104) : plate(p, t, sh.t0 + 0.12, 960, sh.scene === 'gala' ? 270 : 150, p.length > 16 ? 50 : 64);
}
// ===== субтитры (как у канала: белый жирный, ключевые слова жёлтым) =====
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
  let hi = false; const spans = pg.map(w => { let s = w[1]; const st = s.startsWith('*') || s.startsWith('«*'); const en = /\*[.,!?»:;…]*$/.test(s); if (st) hi = true; const col = hi ? YEL : '#FFFFFF'; if (en) hi = false; return `<tspan fill="${col}">${esc(s.replace(/\*/g, ''))} </tspan>`; }).join('');
  return `<text x="960" y="1036" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="44" stroke="#0A0A12" stroke-width="9" paint-order="stroke" stroke-linejoin="round">${spans}</text>`;
}
function badge(sh) {
  if (!sh.badge || ['title', 'black', 'endcard'].includes(sh.scene)) return '';
  const w = sh.badge.length * 24 + 56;
  return `<g transform="translate(34,28)"><rect width="${w}" height="62" rx="31" fill="#BFE3F7" stroke="#0E1A3A" stroke-width="4"/><text x="${w / 2}" y="43" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="34" fill="#0E1A3A">${esc(sh.badge)}</text></g>`;
}
function ctaOverlay(t, lt) {
  const k = ease.outBack(clamp((lt - 0.3) / 0.25)), pulse = 1 + 0.04 * Math.sin(t * 8);
  let s = `<g transform="translate(1480,860) scale(${f1(lerp(0.3, 1, k) * pulse * 100) / 100})"><rect x="-290" y="-64" width="580" height="128" rx="24" fill="#E8302A" stroke="${OL}" stroke-width="7"/>${T(50, 22, 'ЖАЗЫЛУ', { size: 60, wt: 900, fill: '#fff' })}<path d="M-240,-20 Q-240,-44 -210,-44 Q-180,-44 -180,-20 L-176,14 L-244,14Z" fill="#fff"/><circle cx="-210" cy="24" r="9" fill="#fff"/></g>`;
  s += `<g transform="translate(420,860) scale(${f1(lerp(0.3, 1, k) * pulse * 100) / 100})"><circle r="100" fill="#fff" stroke="${OL}" stroke-width="7"/><path d="M-50,-4 h26 v66 h-26Z M-16,62 L-16,-4 L12,-60 Q30,-64 30,-40 L22,-12 L54,-12 Q70,-10 64,8 L52,54 Q48,66 34,64Z" fill="#4D7CC4" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/></g>`;
  const ck = clamp((lt - 1.1) / 0.4); if (lt > 0.8) s += `<g transform="translate(${f1(lerp(1800, 1560, ease.outCubic(ck)))},${f1(lerp(1100, 890, ease.outCubic(ck)))}) scale(${lt > 1.5 && lt < 1.7 ? 0.85 : 1})"><path d="M0,0 L0,90 L22,70 L40,110 L56,102 L38,64 L68,62Z" fill="#fff" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/></g>`;
  return s;
}

// ===== кадр локации =====
const SLOTS = { 1: [960], 2: [680, 1240], 3: [520, 960, 1400], 4: [400, 770, 1150, 1520], 5: [320, 640, 960, 1280, 1600] };
function charHeight(code, outfit) { const sp = castSpec(code, outfit, 0, {}); return sp.leg + sp.torso + sp.neck + sp.ry * 1.85; }
function placeChars(sh, L, t, lt) {
  const n = sh.chars.length; if (!n) return [];
  const xs = (L.slots && L.slots(n)) || SLOTS[Math.min(n, 5)];
  return sh.chars.map((c, i) => {
    const [code, expr, pose, outfit] = c; let x = xs[i] || 960, y = L.fy, sc = 1;
    if (pose === 'crouch') { x = L.crouchX || (n === 1 ? 760 : x); y = L.crouchY || L.fy; sc = L.crouchS || 1; }
    if (code === 'b') sc = 1.08;
    if (pose === 'run') x = clamp(x + (code === 'x' ? -1 : 1) * 130 * lt, 160, 1760);
    return { code, expr, pose, outfit, x, y, sc, i };
  });
}
function drawChars(P, sh, t, lt, k, grade) {
  if (!P.length) return '';
  const talkIdx = /«/.test(sh.text) && lt < (sh.vend || 99) ? 0 : -1;
  const lifter = P.find(q => q.code === 'b' && q.pose === 'up'), lifted = lifter && P.find(q => q.code === 'h');
  let s = '', umb = null;
  for (const p of P) {
    if (p === lifted) continue;
    let pose = p.pose, expr = p.expr;
    if (sh.flags.includes('wheel') && p.code === 'h') pose = 'sit';
    if (sh.scene === 'funeral' && p.code === 'a') pose = 'umb';
    const others = P.filter(q => q !== p), ox = others.length ? others.reduce((a, q) => a + q.x, 0) / others.length : 960;
    const gaze = others.length ? Math.sign(ox - p.x) * 0.8 : 0, dir = others.length ? (ox >= p.x ? 1 : -1) : (p.x > 1100 ? -1 : 1);
    let g = person(p.code, expr, pose, p.outfit, { t, seed: p.i * 3 + sh.i, k: k * p.sc, talk: p.i === talkIdx, gaze, dir, flags: sh.flags, scene: sh.scene });
    if (sh.flags.includes('wheel') && p.code === 'h') g = wheelchair(0, 0, 1) + g + wheelchairFront();
    if (pose === 'umb') { const sp = castSpec('a', p.outfit, 0, {}); umb = [p.x + dir * sp.shw * 0.75 * p.sc, p.y - (sp.leg + sp.torso - sp.torso * 0.62 * 0.45) * p.sc, dir]; }
    s += `<g transform="translate(${f1(p.x)},${f1(p.y)}) scale(${p.sc})">${g}</g>`;
    if (p === lifter && lifted) { // Бейн поднимает Бэтмена над головой
      const sb = castSpec('b', p.outfit, 0, {}), sh2 = castSpec('h', lifted.outfit, 0, {}), hy = p.y - (sb.leg + sb.torso + 150) * p.sc;
      const hh = sh2.leg + sh2.torso + sh2.neck + sh2.ry * 1.6, wob = Math.sin(t * 5) * 3;
      const gh = person('h', lifted.expr || 'shock', 'up', lifted.outfit, { t, seed: 5, k: k * 0.95, gaze: 0, dir: 1, flags: sh.flags, scene: sh.scene });
      s += `<g transform="translate(${f1(p.x - hh * 0.5 * 0.95)},${f1(hy - sh2.shw * 0.95 + wob)}) rotate(90) scale(0.95)">${gh}</g>`;
    }
  }
  if (umb) { const h = P.find(q => q.code === 'h'); const mx = h ? (h.x + umb[0]) / 2 : umb[0]; s += umbrellaOver(mx, umb[1] - 330, umb[0], umb[1]); }
  return grade ? `<g filter="url(#${grade})">${s}</g>` : s;
}
function umbrellaOver(x, y, hx, hy) { return `<path d="M${f1(hx)},${f1(hy)} L${f1(x)},${f1(y + 20)}" stroke="#2A2A30" stroke-width="8"/><path d="M${f1(x - 260)},${f1(y + 70)} Q${f1(x)},${f1(y - 110)} ${f1(x + 260)},${f1(y + 70)} Q${f1(x + 195)},${f1(y + 40)} ${f1(x + 130)},${f1(y + 70)} Q${f1(x + 65)},${f1(y + 40)} ${f1(x)},${f1(y + 70)} Q${f1(x - 65)},${f1(y + 40)} ${f1(x - 130)},${f1(y + 70)} Q${f1(x - 195)},${f1(y + 40)} ${f1(x - 260)},${f1(y + 70)}Z" fill="#16161C" stroke="${OL}" stroke-width="4"/>`; }
function wheelchair() { return `<g><circle cx="-10" cy="-90" r="96" fill="none" stroke="#3A3E4A" stroke-width="14"/><circle cx="-10" cy="-90" r="96" fill="none" stroke="#8A96A0" stroke-width="5"/><path d="M-80,-300 V-150 H80 V-120" stroke="#6E7A84" stroke-width="12" fill="none"/><path d="M-90,-310 H-60" stroke="#2A2A30" stroke-width="16"/></g>`; }
function wheelchairFront() { return `<path d="M-60,-150 H70" stroke="#4A5260" stroke-width="10"/><circle cx="70" cy="-14" r="16" fill="#2A2A30"/>`; }

function camera(sh, P, lt, L) {
  const dur = Math.max(0.5, sh.t1 - sh.t0);
  let z = sh.fr === 'm' ? 1.45 : sh.fr === 'c' ? 2.3 : 1, fx = 960, fy = 540;
  if (P.length && z > 1) { const p = P[0], h = charHeight(p.code, p.outfit) * p.sc; fx = p.x; fy = p.pose === 'crouch' ? p.y - 260 * p.sc : sh.fr === 'c' ? p.y - h * 0.86 : p.y - h * 0.58; }
  else if (z > 1) { fx = 960; fy = 520; }
  z *= 1 + 0.035 * clamp(lt / dur);
  const vw = W / z, vh = H / z;
  const vx = clamp(fx - vw / 2, 0, W - vw), vy = clamp(fy - vh / 2, 0, H - vh);
  return { z, tr: `scale(${f1(z * 1000) / 1000}) translate(${f1(-vx)},${f1(-vy)})` };
}
function sceneLayers(sh, t, lt, name, opts = {}) {
  const night = sh.flags.includes('night') || NIGHT_LOC.has(name);
  const L = (BG[name] || BG.city)(t, Object.assign({}, sh, { scene: name }), night);
  return { L, night };
}
function locationShot(sh, t, lt) {
  const { L } = sceneLayers(sh, t, lt, sh.scene);
  const P = placeChars(sh, L, t, lt);
  const cam = camera(sh, P, lt, L);
  let inner = L.bg + drawChars(P, sh, t, lt, cam.z, L.grade) + (L.fgFx ? L.fgFx(t) : '');
  if (sh.flags.includes('crack')) inner += crackFx(sh.t0 + 0.3, t);
  return (L.defs || '') + `<g transform="${cam.tr}">${inner}</g>`;
}
function heroClose(sh, t, lt) {
  const c = sh.chars[0] || ['h', 'neutral', '', ''], [code, expr, pose, outfit] = c;
  const isBat = sh.chars.some(c => c[3] === 'bat');
  let loc = BG[sh.bgLoc] ? sh.bgLoc : isBat ? 'roof' : sh.flags.includes('night') ? 'city' : BG[sh.prevLoc] ? sh.prevLoc : 'hall';
  if (isBat && !['roof', 'city', 'cave', 'tower', 'chem', 'arkham', 'alley', 'pit'].includes(loc)) loc = 'roof';
  if (code === 'j' && !['chem', 'arkham', 'tower', 'city', 'study', 'cave'].includes(loc)) loc = 'chem';
  const night = sh.flags.includes('night') || NIGHT_LOC.has(loc);
  const L = BG[loc](t, Object.assign({}, sh, { scene: loc, chars: [] }), night);
  const dur = Math.max(0.5, sh.t1 - sh.t0), z = 1.04 + 0.04 * clamp(lt / dur);
  let s = (L.defs || '') + `<g filter="url(#blurBG)"><g transform="translate(960,540) scale(1.25) translate(-960,-560)">${L.bg}</g></g><rect width="${W}" height="${H}" fill="#0A0C18" opacity="${night ? 0.25 : 0.12}"/>`;
  const sp = castSpec(code, outfit, 0, { scene: loc }), S = 3.7 / (sp.kid ? 0.92 : 1);
  const hc = sp.leg + sp.torso + sp.neck + sp.ry * 0.82;
  const talk = /«/.test(sh.text) && lt < (sh.vend || 99);
  let g = person(code, expr, pose === 'crouch' ? '' : pose, outfit, { t, seed: sh.i, k: S * z, talk, gaze: 0.15, dir: 1, flags: sh.flags, scene: loc });
  g = `<g transform="translate(960,${f1(470 + hc * S)}) scale(${S})">${g}</g>`;
  if (L.grade) g = `<g filter="url(#${L.grade})">${g}</g>`;
  s += `<g transform="translate(960,540) scale(${f1(z * 1000) / 1000}) translate(-960,-540)">${g}</g>`;
  if (code === 'j' && expr === 'laugh') s += [0, 1, 2].map(i => { const ph = (lt * 1.2 + i / 3) % 1; return T(1280 + i * 90 + ph * 60, 380 - ph * 200, 'ХА', { size: 60 + i * 10, fill: '#7CFF6A', stroke: OL, sw: 7, op: f1(1 - ph) }); }).join('');
  return s;
}

// ===== UI-сцены =====
const UI = {};
function gothamBg(t, sh, o = {}) { return nightSky(t, sh, o) + skyline(81, 860, 240, 620, '#141832', '#E8B85A', t) + skyline(87, 1000, 160, 460, '#0C0E20', '#F2C45A', t); }
UI.title = (sh, t, lt) => {
  const rt = t - sh.run0;
  let s = gothamBg(t, Object.assign({}, sh, { flags: ['rain'] }));
  const k = ease.outBack(clamp(rt / 0.5));
  s += `<circle cx="960" cy="300" r="${f1(260 * k)}" fill="#FFE9A0" opacity="0.18"/>` + emblem(960, 300, 3.6 * k, '#E8B84A', { sw: 6 });
  const k2 = ease.outBack(clamp((rt - 0.2) / 0.4));
  s += `<g transform="translate(960,640) scale(${f1(lerp(0.5, 1, k2) * 100) / 100})">${T(0, 0, 'ЕГЕР СЕН БЭТМЕН', { size: 128, fam: 'Oswald', wt: 700, fill: YEL, stroke: OL, sw: 14, ls: 4 })}${T(0, 150, 'БОЛЫП ТУЫЛСАҢ ШЕ?', { size: 112, fam: 'Oswald', wt: 700, fill: '#fff', stroke: OL, sw: 13, ls: 3 })}</g>`;
  s += T(960, 1050, 'бейресми фан-анимация · DC / Warner Bros-пен байланысы жоқ', { size: 24, wt: 700, fill: '#B8C0D8', op: 0.8 });
  return s;
};
UI.black = (sh, t, lt) => {
  let s = rect(0, 0, W, H, '#05050A');
  const txt = sh.args[0] || '';
  if (/ДЕЙІН/.test(txt)) {
    const wt = re => { const w = (sh.w || []).find(w => re.test(w[1].toLowerCase())); return w ? w[0] : null; };
    const t1 = wt(/дейін/) ?? 0.3, t2 = wt(/кейін/) ?? 1.4;
    s += `<rect width="960" height="${H}" fill="#2A1C0C" opacity="${f1(0.7 * clamp((lt - t1 + 0.2) / 0.4))}"/><rect x="960" width="960" height="${H}" fill="#0A1230" opacity="${f1(0.8 * clamp((lt - t2 + 0.2) / 0.4))}"/>`;
    const lk = clamp((lt - 0.1) / 0.5); s += `<path d="M960,${f1(540 - 420 * lk)} V${f1(540 + 420 * lk)}" stroke="#C8202F" stroke-width="8"/>`;
    const word = (x, w, t0, col) => { if (lt < t0) return ''; const k = ease.outBack(clamp((lt - t0) / 0.3)); return `<g transform="translate(${x},560) scale(${f1(lerp(0.4, 1, k) * 100) / 100})">${T(0, 0, w, { size: 120, fam: 'Oswald', wt: 700, fill: col, stroke: OL, sw: 10, ls: 6 })}</g>`; };
    s += word(500, '«ДЕЙІН»', t1 - 0.05, '#F2C46A') + word(1420, '«КЕЙІН»', t2 - 0.05, '#9FC4FF');
  } else if (txt) { const n = Math.floor(clamp((lt - 0.1) / clamp(txt.length * 0.045, 0.6, 1.6)) * txt.length); const ln = wrap(txt.slice(0, n), 34); s += lines(960, 540 - (ln.length - 1) * 40, ln, 64, 1.25, { wt: 800, fill: '#fff' }); }
  if (sh.flags.includes('flash')) for (const ft of [0.05, 0.75]) { const k = lt - ft; if (k >= 0 && k < 0.18) s += `<rect width="${W}" height="${H}" fill="#FFF4D8" opacity="${f1(1 - k / 0.18)}"/>`; }
  if (sh.sfx.includes('crack')) s += crackFx(sh.t0 + 0.05, t).replace(/1500,300/g, '960,540');
  return s;
};
UI.pearls = (sh, t, lt) => {
  // ночной переулок, мокрый асфальт; нить рвётся — жемчужины падают по дугам, отскакивают и катятся (замедленно)
  let s = `<defs><radialGradient id="prlG" cx="0.35" cy="0.3" r="0.75"><stop offset="0" stop-color="#FFFFFF"/><stop offset="0.45" stop-color="#F4EEDF"/><stop offset="1" stop-color="#A89E8A"/></radialGradient><linearGradient id="pavG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1A1E2C"/><stop offset="1" stop-color="#0C0E16"/></linearGradient></defs>`;
  s += rect(0, 0, W, H, '#12121C');
  for (let row = 0; row < 12; row++) for (let c = 0; c < 15; c++) s += `<rect x="${c * 140 - (row % 2) * 70 + 3}" y="${row * 54 + 3}" width="134" height="48" fill="#1C1A26"/>`;
  s += `<circle cx="1560" cy="170" r="520" fill="url(#lampG)" opacity="0.55"/>`;
  s += `<rect y="600" width="${W}" height="480" fill="url(#pavG)"/><path d="M0,600 H1920" stroke="#2A2E40" stroke-width="4"/>`;
  s += [[420, 760, 300], [1180, 860, 380], [1560, 700, 220], [760, 980, 260]].map(([x, y, rx]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${f1(rx * 0.12)}" fill="#3A4A6A" opacity="0.45"/><ellipse cx="${x + rx * 0.3}" cy="${y}" rx="${f1(rx * 0.25)}" ry="${f1(rx * 0.04)}" fill="#FFD98A" opacity="0.25"/>`).join('');
  s += `<path d="M1560,610 V1060" stroke="#FFD98A" stroke-width="40" opacity="0.06"/>`;
  const tt = lt * 0.62, g = 1500, N = 18;
  // обрывки нити
  const sk = clamp(tt / 1.2);
  s += `<path d="M820,${f1(250 + sk * 420)} Q760,${f1(320 + sk * 460)} 700,${f1(300 + sk * 520)}" stroke="#D8D0C0" stroke-width="3" fill="none" opacity="${f1(1 - sk * 0.4)}"/><path d="M1100,${f1(250 + sk * 380)} Q1160,${f1(330 + sk * 420)} 1230,${f1(310 + sk * 470)}" stroke="#D8D0C0" stroke-width="3" fill="none" opacity="${f1(1 - sk * 0.4)}"/>`;
  const P = [];
  for (let i = 0; i < N; i++) {
    const r = rnd(200 + i * 7), ang = Math.PI * (0.08 + 0.84 * i / (N - 1));
    const x0 = 960 - Math.cos(ang) * 150, y0 = 230 + Math.sin(ang) * 120;
    const fy = 680 + r() * 360, pr = 12 + (fy - 680) / 360 * 14;
    const vx = (x0 - 960) * 2.4 + (r() - 0.5) * 380, vy = -160 - r() * 220;
    const td = Math.max(0, tt - (Math.abs(i - N / 2) * 0.01));
    const tl = (-vy + Math.sqrt(vy * vy + 2 * g * (fy - y0))) / g;
    let x, y;
    if (td < tl) { x = x0 + vx * td; y = y0 + vy * td + g / 2 * td * td; }
    else {
      const tb = td - tl, xl = x0 + vx * tl, vr = vx * 0.45;
      x = xl + vr * (1 - Math.exp(-tb * 1.6)) / 1.6;
      let h = 90 * pr / 20, u = tb; y = fy;
      for (let n = 0; n < 4; n++) { const Tb = 2 * Math.sqrt(2 * h / g); if (u < Tb) { y = fy - (Math.sqrt(2 * g * h) * u - g / 2 * u * u); break; } u -= Tb; h *= 0.32; }
    }
    P.push({ x, y, fy, pr });
  }
  P.sort((a, b) => a.fy - b.fy);
  for (const q of P) {
    const lift = q.fy - q.y, op = clamp(0.35 - lift / 900, 0.05, 0.35);
    s += `<ellipse cx="${f1(q.x)}" cy="${f1(q.fy + q.pr * 0.9)}" rx="${f1(q.pr * (1 - clamp(lift / 600) * 0.5))}" ry="${f1(q.pr * 0.25)}" fill="#000" opacity="0.35"/>`;
    s += `<circle cx="${f1(q.x)}" cy="${f1(q.fy + lift + q.pr * 1.6)}" r="${f1(q.pr * 0.8)}" fill="#E8E0D0" opacity="${f1(op)}"/>`;
    s += `<circle cx="${f1(q.x)}" cy="${f1(q.y)}" r="${f1(q.pr)}" fill="url(#prlG)" stroke="${OL}" stroke-width="2.5"/><circle cx="${f1(q.x - q.pr * 0.35)}" cy="${f1(q.y - q.pr * 0.35)}" r="${f1(q.pr * 0.25)}" fill="#fff"/>`;
  }
  return s + rainFx(t, 0.9);
};
UI.signal = (sh, t, lt) => {
  let s = `<rect width="${W}" height="${H}" fill="url(#skyR)"/>` + cloudsN(t, 7, 40, 0.9, '#2E3652') + cloudsN(t * 1.3, 9, 160, 0.7, '#262C46');
  s += skyline(91, 1080, 200, 520, '#0E1024', '#E8B85A', t);
  const k = ease.outCubic(clamp(lt / 0.6));
  s += `<path d="M1500,1080 L${f1(lerp(1500, 860, k))},${f1(lerp(1080, 300, k))} L${f1(lerp(1500, 1180, k))},${f1(lerp(1080, 260, k))}Z" fill="url(#beamG)" opacity="0.55"/>`;
  if (k > 0.8) s += `<ellipse cx="1020" cy="280" rx="260" ry="150" fill="#FFF3C0" opacity="0.85"/><ellipse cx="1020" cy="280" rx="320" ry="190" fill="#FFF3C0" opacity="0.2"/>` + emblem(1020, 280, 3.4, '#0E1020', { sw: 7 });
  return s;
};
UI.notebook = (sh, t, lt) => {
  const txt = sh.args[0] || '';
  let s = rect(0, 0, W, H, '#2A1C14') + `<circle cx="1600" cy="240" r="380" fill="url(#lampG)"/>`;
  s += `<g transform="translate(1640,380)"><path d="M-22,0 V-120 H22 V0Z" fill="#F4EEDA" stroke="${OL}" stroke-width="3"/><path d="M0,-120 Q${f1(-14 + Math.sin(t * 9) * 4)},-150 0,-182 Q${f1(14 + Math.sin(t * 7) * 3)},-150 0,-120Z" fill="#FFC85A"/></g>`;
  s += `<g transform="translate(860,560) rotate(-3)"><rect x="-560" y="-430" width="1120" height="860" rx="10" fill="#FBF8EE" stroke="${OL}" stroke-width="5"/>${[...Array(14)].map((_, i) => `<path d="M-540,${-330 + i * 56} H540" stroke="#B8CCE0" stroke-width="3"/>`).join('')}<path d="M-430,-430 V430" stroke="#E87A7A" stroke-width="4"/>${[...Array(10)].map((_, i) => `<circle cx="-500" cy="${-380 + i * 85}" r="14" fill="#2A1C14"/>`).join('')}`;
  s += `<text x="-390" y="-300" font-family="Montserrat" font-weight="800" font-size="58" fill="#2A3A6A" font-style="italic">МЕНІҢ ЕРЕЖЕМ:</text>`;
  const n = Math.floor(clamp((lt - 0.25) / 1.1) * txt.length);
  s += `<text x="-390" y="-80" font-family="Montserrat" font-weight="900" font-size="94" fill="#1A1A2A" font-style="italic" transform="rotate(-1)">${esc(txt.slice(0, n))}</text>`;
  if (lt > 1.4) { const k = clamp((lt - 1.4) / 0.4); s += `<path d="M-400,-40 L${f1(-400 + 900 * k)},-36" stroke="#C8202F" stroke-width="10" stroke-linecap="round"/><path d="M-400,-20 L${f1(-400 + 880 * k)},-14" stroke="#C8202F" stroke-width="6" stroke-linecap="round"/>`; }
  s += `</g><g transform="translate(${f1(500 + Math.min(1, lt / 1.4) * 820)},${f1(500 + Math.sin(t * 12) * 6)}) rotate(30)"><rect x="-10" y="-160" width="20" height="160" fill="#C8A040" stroke="${OL}" stroke-width="3"/><path d="M-10,0 L0,30 L10,0Z" fill="#2A2A30"/></g>`;
  return s;
};
UI.photo = (sh, t, lt) => {
  const kind = sh.args[0] || 'family';
  let s = rect(0, 0, W, H, '#3A2418') + `<circle cx="960" cy="400" r="700" fill="url(#lampG)" opacity="0.6"/>`;
  const z = 1 + 0.04 * clamp(lt / 4);
  let inner = `<rect x="-520" y="-360" width="1040" height="680" fill="#E8DCC0"/>`;
  if (kind === 'father') inner += `<rect x="-520" y="-360" width="1040" height="680" fill="#8A9AAA"/><g transform="translate(0,1060) scale(2.2)">${person('f', 'smile', '', '', { t: 0, seed: 1, k: 2.2, scene: 'hall' })}</g>`;
  else inner += `<g transform="translate(0,-40) scale(0.5) translate(-960,-560)">${Wd.mansion(960, 760, 1.1, 0)}<rect y="760" width="1920" height="400" fill="#6FA85A"/></g><g transform="translate(-200,330) scale(0.62)">${person('f', 'smile', '', '', { t: 0, seed: 1, k: 0.6 })}</g><g transform="translate(200,330) scale(0.62)">${person('m', 'smile', '', '', { t: 0, seed: 2, k: 0.6 })}</g><g transform="translate(0,330) scale(0.62)">${person('h', 'happy', '', 'kid', { t: 0, seed: 3, k: 0.6 })}</g>`;
  s += `<g transform="translate(960,520) scale(${f1(z * 1000) / 1000}) rotate(-2)"><rect x="-560" y="-400" width="1120" height="800" fill="#F6F0E0" stroke="${OL}" stroke-width="5"/><g clip-path="url(#phClip)"><g filter="url(#gS)">${inner}</g></g><rect x="-520" y="-360" width="1040" height="680" fill="none" stroke="#5A4A3A" stroke-width="3"/>`;
  if (kind === 'father') s += `<text x="0" y="380" text-anchor="middle" font-family="Montserrat" font-weight="800" font-style="italic" font-size="40" fill="#3A2A20">«Құлау — ұят емес. Тұрмау — ұят»</text>`;
  s += `</g><defs><clipPath id="phClip"><rect x="-520" y="-360" width="1040" height="680"/></clipPath></defs>`;
  return s;
};
const PINS = { 'ГОТЭМ': [40.7, -74], 'ЖАПОНИЯ': [36, 138], 'ЛОНДОН': [51.5, -0.1], 'САХАРА': [23, 13], 'ГИМАЛАЙ': [28, 86], 'АЛТАЙ': [49.5, 86.5] };
const PIN_ORDER = ['ГОТЭМ', 'ЖАПОНИЯ', 'ЛОНДОН', 'САХАРА', 'ГИМАЛАЙ', 'АЛТАЙ'];
function globe(cx, cy, R, lon0, lat0, pins, t) {
  const d = Math.PI / 180, sl0 = Math.sin(lat0 * d), cl0 = Math.cos(lat0 * d);
  const proj = (la, lo) => { const a = la * d, b = (lo - lon0) * d, x = Math.cos(a) * Math.sin(b), y = cl0 * Math.sin(a) - sl0 * Math.cos(a) * Math.cos(b), z = sl0 * Math.sin(a) + cl0 * Math.cos(a) * Math.cos(b); if (z < 0) { const m = Math.hypot(x, y) || 1; return [cx + R * x / m, cy - R * y / m, z]; } return [cx + R * x, cy - R * y, z]; };
  let s = `<circle cx="${cx}" cy="${cy}" r="${R * 1.1}" fill="#5AB4FF" opacity="0.12"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="#1E4A8A" stroke="${OL}" stroke-width="6"/><clipPath id="glc"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath><g clip-path="url(#glc)">`;
  for (const poly of window.BM_LAND) { const pts = []; for (let i = 0; i < poly.length; i++) { const [a1, b1] = poly[i], [a2, b2] = poly[(i + 1) % poly.length]; for (let k = 0; k < 4; k++) pts.push(proj(a1 + (a2 - a1) * k / 4, b1 + (b2 - b1) * k / 4)); } if (pts.every(p => p[2] < 0)) continue; s += `<path d="M${pts.map(p => f1(p[0]) + ',' + f1(p[1])).join(' L')}Z" fill="#5A9A5A" stroke="#2E5A3A" stroke-width="3" stroke-linejoin="round"/>`; }
  s += `</g><circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#vig)" opacity="0.8"/>`;
  let prev = null;
  for (const [name, show] of pins) { const [la, lo] = PINS[name], p = proj(la, lo); if (prev && p[2] > 0 && prev[2] > 0) s += `<path d="M${f1(prev[0])},${f1(prev[1])} Q${f1((prev[0] + p[0]) / 2)},${f1(Math.min(prev[1], p[1]) - 80)} ${f1(p[0])},${f1(p[1])}" stroke="${YEL}" stroke-width="5" stroke-dasharray="14,10" fill="none"/>`; prev = p; if (p[2] > 0 && show) s += `<g transform="translate(${f1(p[0])},${f1(p[1])})"><path d="M0,0 C-24,-34 -26,-60 0,-64 C26,-60 24,-34 0,0Z" fill="#E8302A" stroke="${OL}" stroke-width="4"/><circle cy="-44" r="9" fill="#fff"/></g>`; }
  return s;
}
UI.globe = (sh, t, lt) => {
  const name = sh.args[0] || 'ГОТЭМ', idx = PIN_ORDER.indexOf(name), prev = PIN_ORDER[Math.max(0, idx - 1)];
  const k = ease.inOutCubic ? ease.inOutCubic(clamp(lt / 1.0)) : ease.outCubic(clamp(lt / 1.0));
  const [la1, lo1] = PINS[prev], [la2, lo2] = PINS[name];
  const lon = lerp(lo1, lo2, k), lat = lerp(la1, la2, k) * 0.6;
  let s = rect(0, 0, W, H, '#0A1030') + stars(t, 120, 5, 1080);
  const pins = PIN_ORDER.slice(0, idx + 1).map((n, i) => [n, i < idx || k > 0.9]);
  s += globe(960, 560, 430, lon, lat, pins, t);
  const kk = ease.outBack(clamp((lt - 0.9) / 0.3));
  if (lt > 0.9) s += `<g transform="translate(960,${f1(140)}) scale(${f1(kk * 100) / 100})"><rect x="-260" y="-60" width="520" height="100" rx="50" fill="#E8302A" stroke="${OL}" stroke-width="6"/>${T(0, 12, name, { size: 60, fam: 'Oswald', wt: 700, fill: '#fff', ls: 4 })}</g>`;
  return s;
};
UI.paper = (sh, t, lt) => {
  const txt = sh.args[0] || '';
  let s = rect(0, 0, W, H, '#14141C') + `<circle cx="960" cy="540" r="900" fill="url(#lampG)" opacity="0.4"/>`;
  const k = ease.outCubic(clamp(lt / 0.55)), rot = lerp(540, -3, k), sc = lerp(0.1, 1, k);
  let p = `<rect x="-600" y="-420" width="1200" height="840" fill="#F2EEE2" stroke="${OL}" stroke-width="5"/>${T(0, -330, 'ГОТЭМ ТАҢЫ', { size: 92, fam: 'Oswald', wt: 700, fill: '#1A1A20', ls: 8 })}<path d="M-560,-300 H560 M-560,-292 H560" stroke="#1A1A20" stroke-width="4"/>`;
  const ln = wrap(txt, 18); p += lines(0, -205, ln, 70, 1.12, { wt: 900, fill: '#1A1A20' });
  const iy = -190 + ln.length * 80;
  p += `<rect x="-540" y="${iy}" width="560" height="${400 - iy}" fill="#C8C4B8" stroke="${OL}" stroke-width="3"/>`;
  if (/УЭЙН/.test(txt)) p += `<clipPath id="pc1"><rect x="-540" y="${iy}" width="560" height="${400 - iy}"/></clipPath><g clip-path="url(#pc1)"><rect x="-540" y="${iy}" width="560" height="${400 - iy}" fill="#B8B4A8"/><g transform="translate(-260,${f1(iy + 150 + 520 * 1.35)}) scale(1.35)">${person('h', 'smile', '', 'gala', { t: 0, seed: 1, k: 1.35 })}</g></g>`;
  else if (/ЖАРҒАНАТ/.test(txt)) p += `<rect x="-540" y="${iy}" width="560" height="${400 - iy}" fill="#2A2E44"/>${moon(-260, iy + 120, 70)}${B.bat(-260, iy + 160, 3.2, 1, '#0A0A10')}`;
  else if (/ҰРЫ|МУЗЕЙ/.test(txt)) p += `<g transform="translate(-260,${iy + (400 - iy) / 2})">${box(-150, -110, 300, 220, '#C8A040')}${box(-120, -80, 240, 160, '#E8E0C8')}<path d="M-110,60 L-40,-40 L20,30 L60,-10 L110,60Z" fill="#5A8A9A"/>${T(0, 20, '?', { size: 120, fill: '#C8202F' })}</g>`;
  for (let i = 0; i < 9; i++) p += `<path d="M60,${iy + 20 + i * 40} H560" stroke="#8A867A" stroke-width="10"/>`;
  s += `<g transform="translate(960,540) rotate(${f1(rot)}) scale(${f1(sc * 1000) / 1000})">${p}</g>`;
  return s;
};
UI.news = (sh, t, lt) => {
  const txt = sh.args[0] || '';
  let s = rect(0, 0, W, H, '#0E1A3A') + [...Array(10)].map((_, i) => `<rect x="${i * 200}" y="${200 + (i % 3) * 60}" width="140" height="600" fill="#16285A" opacity="0.6"/>`).join('');
  s += `<g transform="translate(1040,440)">${box(-520, -330, 1040, 600, '#08101E', 'rx="12"')}`;
  let art = '';
  if (/МУЗЕЙ/.test(txt)) art = `${box(-180, -200, 360, 280, '#C8A040')}${box(-150, -170, 300, 220, '#2A2A30')}${T(0, -30, '?', { size: 160, fill: '#E8302A' })}`;
  else if (/РОБИН/.test(txt)) art = `<g transform="translate(-160,250) scale(0.8)">${person('j', 'laugh', '', '', { t, seed: 1, k: 0.8 })}</g><g transform="translate(170,250) scale(0.8)">${person('r', 'sweat', '', 'robin', { t, seed: 2, k: 0.8 })}</g>`;
  else if (/БЕЙН/.test(txt)) art = `<g transform="translate(0,420) scale(0.95)">${person('b', 'angry', 'up', '', { t, seed: 1, k: 0.95 })}</g>`;
  else if (/ДЖОКЕР/.test(txt)) art = `<g transform="translate(0,560) scale(1.15)">${person('j', /ЖАРЫЛ/.test(txt) ? 'smirk' : 'laugh', 'point', '', { t, seed: 1, k: 1.1, dir: 1 })}</g>`;
  s += `<clipPath id="nwc"><rect x="-500" y="-310" width="1000" height="560"/></clipPath><g clip-path="url(#nwc)"><rect x="-500" y="-310" width="1000" height="560" fill="#2A3A6A"/>${art}</g></g>`;
  s += `<rect x="0" y="770" width="${W}" height="180" fill="#fff"/><rect x="0" y="770" width="430" height="180" fill="#D9242B"/>${T(215, 840, 'ШҰҒЫЛ', { size: 50, fam: 'Oswald', wt: 700, fill: '#fff' })}${T(215, 905, 'ЖАҢАЛЫҚ', { size: 50, fam: 'Oswald', wt: 700, fill: '#fff' })}`;
  const ln = wrap(txt, 34); s += lines(470, 875 - (ln.length - 1) * 28, ln, 52, 1.1, { wt: 900, fill: '#141420', anc: 'start' });
  s += `<rect x="0" y="950" width="${W}" height="64" fill="#0A0E20"/>` + T(1920 - ((lt * 240) % 3000), 994, 'ГОТЭМ-24 · ҚАЛАДА ТҮНГІ ТҰМАН · ПОЛИЦИЯ ҚЫРАҒЫ · АСПАНҒА ҚАРАҢЫЗ', { size: 32, wt: 700, fill: '#fff', anc: 'start' });
  s += `<g transform="translate(1600,90)"><rect x="-10" y="-40" width="230" height="60" rx="8" fill="#D9242B"/>${T(105, 4, 'ГОТЭМ-24', { size: 36, wt: 900, fill: '#fff' })}<circle cx="250" cy="-10" r="12" fill="#D9242B" opacity="${(lt * 2) % 1 < 0.5 ? 1 : 0.2}"/></g>`;
  return s;
};
UI.num = (sh, t, lt) => {
  const txt = sh.args[0] || '';
  let s = gothamBg(t, Object.assign({}, sh, { flags: [] })) + rect(0, 0, W, H, '#05060E', 'opacity="0.45"');
  for (let i = 0; i < 9; i++) { const ph = clamp(lt * 1.4 - i * 0.12); if (ph <= 0) continue; s += `<g transform="translate(${f1(960 + (i - 4) * 120 * ph)},${f1(540 - 300 * ph + 600 * ph * ph)}) rotate(${f1((i - 4) * 30 * ph)})" opacity="${f1(1 - ph)}">${box(-60, -70, 120, 140, '#F4F0E4')}<rect x="-60" y="-70" width="120" height="34" fill="#D9242B"/>${T(0, 40, String(2001 + i), { size: 34, wt: 900, fill: '#1A1A20' })}</g>`; }
  const k = ease.outBack(clamp((lt - 0.2) / 0.4));
  s += `<g transform="translate(960,600) scale(${f1(lerp(0.3, 1, k) * 100) / 100})">${T(0, 0, txt, { size: 260, fam: 'Oswald', wt: 700, fill: YEL, stroke: OL, sw: 18, ls: 8 })}</g>`;
  return s;
};
UI.blueprint = (sh, t, lt) => {
  const kind = sh.args[0] || 'suit';
  let s = rect(0, 0, W, H, '#123A6E');
  for (let i = 0; i < 40; i++) s += `<path d="M${i * 50},0 V1080" stroke="#2A5A94" stroke-width="${i % 4 ? 1 : 2.5}"/><path d="M0,${i * 50} H1920" stroke="#2A5A94" stroke-width="${i % 4 ? 1 : 2.5}"/>`;
  const k = clamp(lt / 1.4), dash = `stroke-dasharray="4000" stroke-dashoffset="${f1(4000 * (1 - k))}"`;
  const st = `fill="none" stroke="#E8F4FF" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" ${dash}`;
  const label = (x, y, tx, x2, y2, tin) => lt > tin ? `<path d="M${x},${y} L${x2},${y2}" stroke="#E8F4FF" stroke-width="3"/><circle cx="${x}" cy="${y}" r="8" fill="#FFD84A"/>${T(x2 + (x2 > 960 ? 14 : -14), y2 + 12, tx, { size: 40, wt: 800, fill: '#FFD84A', anc: x2 > 960 ? 'start' : 'end' })}` : '';
  const head = { suit: 'ЖОБА: КОСТЮМ', belt: 'ЖОБА: БЕЛДІК', car: 'ЖОБА: КӨЛІК' }[kind];
  s += T(80, 170, head, { size: 64, fam: 'Oswald', wt: 700, fill: '#E8F4FF', anc: 'start', ls: 4 }) + T(1840, 170, 'ҚҰПИЯ', { size: 48, fam: 'Oswald', wt: 700, fill: '#FF6A6A', anc: 'end', ls: 6 });
  if (kind === 'suit') {
    s += `<g transform="translate(960,1000) scale(1.35)"><g opacity="0.25">${person('h', 'neutral', 'up', 'bat', { t: 0, seed: 0, k: 1.3 })}</g></g>`;
    s += `<path d="M960,200 L900,260 L840,250 L880,330 L860,520 L820,700 L860,1000 M960,200 L1020,260 L1080,250 L1040,330 L1060,520 L1100,700 L1060,1000 M860,520 H1060" ${st}/>`;
    s += label(960, 420, 'КЕВЛАР ПЛАСТИНА', 1320, 360, 0.6) + label(860, 300, 'ҚҰЛАҚ-АНТЕННА', 560, 260, 0.9) + label(820, 700, 'ПЛАЩ-ҚАНАТ', 520, 760, 1.2) + label(1000, 640, 'ОРНАМЕНТ БЕЛГІ', 1360, 600, 1.5);
  } else if (kind === 'belt') {
    s += `<rect x="360" y="480" width="1200" height="160" rx="20" ${st}/>` + [0, 1, 2, 3, 4].map(i => `<rect x="${420 + i * 230}" y="500" width="130" height="120" rx="12" ${st}/>`).join('');
    s += label(485, 560, 'АРҚАН-АТҚЫШ', 560, 340, 0.6) + label(945, 560, 'ТҮТІН', 960, 340, 0.9) + label(1405, 560, 'ЖАРҒАНАТ-БУМЕРАНГ', 1300, 340, 1.2) + label(715, 620, 'ДӘРІ-ҚОРАП', 640, 820, 1.5);
    if (lt > 1) { const a = (lt - 1) * 8; s += `<g transform="translate(${f1(1200 + Math.cos(a) * 80)},${f1(820 + Math.sin(a) * 30)}) rotate(${f1(a * 60)})">${B.bat(0, 0, 2.2, 0, '#E8F4FF')}</g>`; }
  } else {
    s += `<g transform="translate(960,620) scale(1.5)" opacity="0.3">${car(0, 0, 1, 0, { jet: false })}</g>`;
    s += `<path d="M300,650 L315,530 L510,500 L735,395 L1050,380 L1260,485 L1590,530 Q1650,560 1635,635 L1605,680 L330,680Z" ${st}/><circle cx="525" cy="650" r="93" ${st}/><circle cx="1380" cy="650" r="93" ${st}/>`;
    s += label(900, 420, 'БРОНЬ', 1000, 250, 0.6) + label(320, 580, 'РЕАКТИВ ҚОЗҒАЛТҚЫШ', 300, 860, 0.9) + label(1620, 600, 'ТАНК + СПОРТКАР', 1500, 860, 1.2);
  }
  return s;
};
UI.fight = (sh, t, lt) => {
  const txt = sh.args[0] || 'ТАРС!';
  const opp = sh.sec === 30 ? 'b' : sh.sec === 32 || sh.sec === 25 ? 'j' : sh.sec === 27 ? 'd' : 'x', oOut = opp === 'd' ? 'two' : '';
  let s = rect(0, 0, W, H, '#E8302A');
  for (let i = 0; i < 36; i++) { const a = i * Math.PI / 18; s += `<path d="M1100,540 L${f1(1100 + Math.cos(a) * 1600)},${f1(540 + Math.sin(a) * 1600)} L${f1(1100 + Math.cos(a + 0.08) * 1600)},${f1(540 + Math.sin(a + 0.08) * 1600)}Z" fill="${i % 2 ? '#F2A33A' : '#FFD84A'}" opacity="0.55"/>`; }
  const hit = lt > 0.18, kb = hit ? ease.outCubic(clamp((lt - 0.18) / 0.5)) : 0;
  s += `<g transform="translate(${f1(1320 + kb * 160)},1100) rotate(${f1(kb * 18)}) scale(1.25)">${person(opp, hit ? 'shock' : 'angry', '', oOut, { t, seed: 3, k: 1.2, gaze: -1, dir: -1 })}</g>`;
  s += `<g transform="translate(${f1(620 + Math.min(1, lt / 0.18) * 120)},1100) scale(1.25)">${person('h', 'angry', 'punch', 'bat', { t: Math.min(lt, 0.17), seed: 1, k: 1.2, dir: 1 })}</g>`;
  if (hit) s += burst(1140, 440, 120 * (1 + kb * 0.3), '#FFF4C0', 7) ;
  for (let i = 0; i < 10; i++) s += `<path d="M${-200 + ((lt * 2600 + i * 300) % 2400)},${100 + i * 90} h220" stroke="#fff" stroke-width="5" opacity="0.5"/>`;
  return s;
};
UI.car = (sh, t, lt) => {
  const chase = sh.sec === 19, crash = sh.flags.includes('crash');
  let s = `<rect width="${W}" height="${H}" fill="url(#skyN)"/>` + moon(1600, 150, 60);
  const scroll = lt * 1800;
  const layer = (seed, y0, hmin, hmax, col, win, spd) => `<g transform="translate(${f1(-((scroll * spd) % 1920))},0)">${skyline(seed, y0, hmin, hmax, col, win, t)}<g transform="translate(1920,0)">${skyline(seed, y0, hmin, hmax, col, win, t)}</g></g>`;
  s += layer(101, 700, 260, 560, '#1A1E38', '#E8B85A', 0.15) + layer(103, 820, 200, 460, '#11132A', '#F2C45A', 0.35);
  s += rect(0, 820, W, 260, '#1E2028') + `<path d="M0,820 H1920" stroke="${OL}" stroke-width="3"/>` + [...Array(8)].map((_, i) => `<rect x="${f1(((i * 300 - scroll) % 2400 + 2400) % 2400 - 240)}" y="940" width="160" height="12" fill="#E8E0B0" opacity="0.6"/>`).join('');
  for (let i = 0; i < 4; i++) { const x = ((i * 560 - scroll * 1.1) % 2240 + 2240) % 2240 - 160; s += Wd.lamp(x, 830, 420); }
  if (chase) {
    if (crash) { const k = clamp(lt / 0.8); s += sedan(1380 + k * 200, 900 - 300 * Math.sin(k * Math.PI) , 0.9, t, k * 200) + `<circle cx="1250" cy="880" r="${f1(60 + k * 200)}" fill="#FFD84A" opacity="${f1(0.8 - k * 0.7)}"/>` + [...Array(12)].map((_, i) => `<path d="M1250,880 l${f1(Math.cos(i) * 200 * k)},${f1(Math.sin(i) * 160 * k)}" stroke="#FFE9A0" stroke-width="5"/>`).join(''); s += car(700 + k * 80, 900, 0.95, t); }
    else { s += sedan(1450 + Math.sin(lt * 2) * 30, 905, 0.9, t) + car(640 + lt * 40, 900, 0.95, t); }
  } else s += car(960, 900, 1.05, t);
  for (let i = 0; i < 12; i++) s += `<path d="M${f1((2000 - (lt * 3200 + i * 260) % 2400))},${f1(120 + i * 70)} h${200 + (i % 3) * 80}" stroke="#fff" stroke-width="3" opacity="0.25"/>`;
  return s;
};
UI.card = (sh, t, lt) => {
  const txt = sh.args[0] || 'ДЖОКЕР';
  let s = rect(0, 0, W, H, '#140E1E') + `<circle cx="960" cy="540" r="700" fill="#5B2C83" opacity="0.35"/>`;
  const ang = lerp(720, 0, ease.outCubic(clamp(lt / 0.8))), sx = Math.cos(ang * Math.PI / 180);
  let c = `<rect x="-260" y="-380" width="520" height="760" rx="30" fill="#FBF8EE" stroke="${OL}" stroke-width="7"/><rect x="-230" y="-350" width="460" height="700" rx="20" fill="none" stroke="#5B2C83" stroke-width="5"/>`;
  if (/:/.test(txt)) c += clockFace(0, -20, 190, t, 23, 59) + T(0, 300, txt, { size: 80, fam: 'Oswald', wt: 700, fill: '#C8202F' }) + T(-200, -300, 'J', { size: 70, fam: 'Oswald', wt: 700, fill: '#5B2C83', anc: 'start' });
  else c += `<g transform="translate(0,680) scale(1.25)">${person('j', 'laugh', '', '', { t, seed: 1, k: 1.2 })}</g><rect x="-230" y="190" width="460" height="160" fill="#FBF8EE"/>` + T(0, 300, txt, { size: 76, fam: 'Oswald', wt: 700, fill: '#5B2C83', ls: 4 }) + T(-200, -290, 'J', { size: 70, fam: 'Oswald', wt: 700, fill: '#3FA34D', anc: 'start' }) + T(200, -290, 'J', { size: 70, fam: 'Oswald', wt: 700, fill: '#3FA34D', anc: 'end' });
  if (sx < 0) c = `<rect x="-260" y="-380" width="520" height="760" rx="30" fill="#3FA34D" stroke="${OL}" stroke-width="7"/>${[...Array(6)].map((_, i) => `<text x="0" y="${-260 + i * 110}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="90" fill="#2E7A3A">ХА ХА</text>`).join('')}`;
  s += `<g transform="translate(960,540) scale(${f1(Math.max(0.02, Math.abs(sx)) * 1000) / 1000},1) rotate(${f1(-4 + Math.sin(t) * 2)})">${c}</g>`;
  return s + rainFx(t, 0.5);
};
UI.coin = (sh, t, lt) => {
  let s = rect(0, 0, W, H, '#0E1220') + `<circle cx="960" cy="480" r="600" fill="url(#lampG)" opacity="0.35"/>`;
  const a = lt * 7.5, sy = Math.cos(a), y = 520 - Math.sin(clamp(lt / 3) * Math.PI) * 220;
  const face = sy >= 0 ? `<circle r="200" fill="#D8B44A" stroke="${OL}" stroke-width="8"/><circle r="170" fill="none" stroke="#A8862A" stroke-width="6"/><path d="M0,-110 V90 M-80,-60 H80 M-80,-60 L-110,10 H-50Z M80,-60 L50,10 H110Z" stroke="#7A5A1A" stroke-width="10" fill="#E8C85A"/>`
    : `<circle r="200" fill="#B89A4A" stroke="${OL}" stroke-width="8"/><circle r="170" fill="none" stroke="#8A6A2A" stroke-width="6"/>${[...Array(14)].map((_, i) => `<path d="M${-150 + i * 22},${-120 + (i % 3) * 30} l${40 + (i % 4) * 20},${80 + (i % 5) * 20}" stroke="#5A4010" stroke-width="7"/>`).join('')}`;
  s += `<g transform="translate(960,${f1(y)}) scale(1,${f1(Math.max(0.06, Math.abs(sy)) * 1000) / 1000})">${face}</g>`;
  s += `<ellipse cx="960" cy="${f1(y + 260)}" rx="120" ry="20" fill="#000" opacity="0.3"/>`;
  return s + rainFx(t, 0.7);
};
function villain(name, t) {
  switch (name) {
    case 'ПИНГВИН': return `<g transform="translate(0,380) scale(0.78)">${person('x', 'smirk', '', '', { t, seed: 9, k: 0.8 }).replace(/#7A2A2A|#2A2A30/g, '#14141A')}</g><path d="M-60,-200 L-56,-330 H56 L60,-200Z" fill="#14141A" stroke="${OL}" stroke-width="4"/><path d="M-90,-200 H90" stroke="#14141A" stroke-width="16"/><circle cx="22" cy="-150" r="16" fill="none" stroke="#E0B640" stroke-width="5"/><path d="M110,-40 Q110,-150 200,-150 Q290,-150 290,-40Z" fill="#2A2A30" stroke="${OL}" stroke-width="4"/>`;
    case 'ЖҰМБАҚШЫ': return `<g transform="translate(0,380) scale(0.78)">${person('d', 'smirk', '', '', { t, seed: 9, k: 0.8 }).replace(/#7A8290/g, '#2E8A3A').replace(/#D9B25A/g, '#C86A2A')}</g><path d="M-70,-210 Q0,-300 70,-210Z" fill="#2E8A3A" stroke="${OL}" stroke-width="4"/><path d="M-100,-206 H100" stroke="#2E8A3A" stroke-width="14"/>${T(180, -60, '?', { size: 160, fill: '#5AE07A', stroke: OL, sw: 10 })}${T(-190, 40, '?', { size: 120, fill: '#5AE07A', stroke: OL, sw: 8 })}`;
    case 'МҰЗДАТУШЫ': return `<g transform="translate(0,380) scale(0.78)">${person('u', 'angry', '', '', { t, seed: 9, k: 0.8 }).replace(/#5A5E6E/g, '#8AB4D8').replace(/#E6BE98/g, '#C8E0F0')}</g><ellipse cx="0" cy="-130" rx="110" ry="120" fill="#BFE8FF" opacity="0.35" stroke="#E8F8FF" stroke-width="6"/>${[...Array(6)].map((_, i) => `<path d="M${-160 + i * 64},${-260 + (i % 2) * 30} l10,20 l-10,20 l-10,-20Z" fill="#E8F8FF"/>`).join('')}`;
    default: return `<g transform="translate(0,380) scale(0.78)">${person('j', 'laugh', '', '', { t, seed: 9, k: 0.8 })}</g>`;
  }
}
UI.board = (sh, t, lt) => {
  const sel = sh.args[0];
  let s = rect(0, 0, W, H, '#1A1410');
  const names = ['ПИНГВИН', 'ЖҰМБАҚШЫ', 'МҰЗДАТУШЫ', 'ДЖОКЕР'];
  const z = sel ? 1.9 : 1, idx = names.indexOf(sel), k = ease.outCubic(clamp(lt / 0.5));
  const fx = idx >= 0 ? 330 + idx * 420 : 960, fy = 540;
  const zz = lerp(1, z, k), tx = lerp(960, fx, k);
  let b = box(80, 80, 1760, 920, '#A8784A') + rect(80, 80, 1760, 920, '#8A5A32', 'opacity="0.3"');
  names.forEach((n, i) => { const x = 330 + i * 420; b += `<g transform="translate(${x},520) rotate(${(i % 2 ? 3 : -3)})"><rect x="-170" y="-300" width="340" height="460" fill="#F4F0E4" stroke="${OL}" stroke-width="4"/><clipPath id="vc${i}"><rect x="-150" y="-280" width="300" height="340"/></clipPath><rect x="-150" y="-280" width="300" height="340" fill="#3A4A5A"/><g clip-path="url(#vc${i})">${villain(n, t)}</g>${T(0, 120, n, { size: 44, fam: 'Oswald', wt: 700, fill: '#1A1A20' })}<circle cy="-290" r="14" fill="#D9242B" stroke="${OL}" stroke-width="3"/></g>`; });
  b += `<path d="M330,230 L750,230 L1170,230 L1590,230" stroke="#C8202F" stroke-width="4" fill="none"/>`;
  if (sel === 'ДЖОКЕР') b += `<path d="M1440,300 L1740,720 M1740,300 L1440,720" stroke="#D9242B" stroke-width="0"/>`;
  s += `<g transform="translate(960,540) scale(${f1(zz * 1000) / 1000}) translate(${f1(-tx)},${-fy})">${b}</g>`;
  return s;
};
UI.clock = (sh, t, lt) => {
  let s = rect(0, 0, W, H, '#16121E') + `<circle cx="960" cy="540" r="600" fill="#FF3A3A" opacity="${f1(0.12 + 0.08 * Math.sin(t * 12))}"/>`;
  const left = Math.max(1, 5 - Math.floor(lt * 1.6)), cut = lt > 2.4;
  s += `<g transform="translate(960,560)">${[-2, -1, 0, 1, 2].map(i => box(i * 110 - 50, -260, 100, 400, '#C8343A', 'rx="20"')).join('')}<path d="M-300,-80 H300" stroke="#2A2A30" stroke-width="40"/>${box(-260, -160, 520, 200, '#0A0A10', 'rx="16"')}
    ${T(0, -20, `00:0${left}`, { size: 150, fam: 'Oswald', wt: 700, fill: cut ? '#5AFF7A' : '#FF3A3A' })}
    <path d="M-200,40 C-260,200 -100,260 -40,180" stroke="#E8302A" stroke-width="14" fill="none"/><path d="M0,40 C40,200 160,260 ${cut ? '150,190' : '230,170'}" stroke="#3A7AE8" stroke-width="14" fill="none"/>${cut ? '<path d="M180,190 C220,180 240,170 260,170" stroke="#3A7AE8" stroke-width="14" fill="none"/>' : ''}<path d="M200,40 C240,160 300,200 330,120" stroke="#E8C83A" stroke-width="14" fill="none"/></g>`;
  const hk = clamp(lt / 2.2);
  s += `<g transform="translate(${f1(1500 - hk * 280)},${f1(900 - hk * 140)}) rotate(-30)"><path d="M0,0 L-40,-120 M0,0 L40,-120" stroke="#9AA0AA" stroke-width="16" stroke-linecap="round"/><path d="M-40,-110 L-60,-240 M40,-110 L60,-240" stroke="#C8202F" stroke-width="26" stroke-linecap="round"/><circle cx="0" cy="-260" r="70" fill="#111319" stroke="${OL}" stroke-width="5"/></g>`;
  if (cut) s += popWord('ШЫРТ!', t, sh.t0 + 2.4, 700, 260, 90, -6);
  return s;
};
UI.endcard = (sh, t, lt) => {
  const rt = t - sh.run0, q = sh.args[0] || '';
  let s = gothamBg(t, Object.assign({}, sh, { flags: [] }), { mx: 960, my: 330, mr: 170 });
  s += `<rect width="${W}" height="${H}" fill="#05060E" opacity="0.25"/>`;
  const k1 = ease.outBack(clamp(rt / 0.4));
  s += `<g transform="translate(960,150) scale(${f1(lerp(0.3, 1, k1) * 100) / 100})">${T(0, 30, q, { size: 96, fam: 'Oswald', wt: 700, fill: YEL, stroke: OL, sw: 12, ls: 2 })}</g>`;
  s += `<g filter="url(#gN)"><g transform="translate(540,1070) scale(1.05)">${person('h', rt > 3 ? 'think' : 'neutral', rt > 3 ? 'think' : 'cross', 'bat', { t, seed: 1, k: 1, dir: 1, gaze: 1 })}</g><g transform="translate(1380,1070) scale(1.05)">${person('j', rt > 1.5 ? 'laugh' : 'smirk', '', '', { t, seed: 2, k: 1, gaze: -1 })}</g></g>`;
  const chip = (x, txt, col, tin) => { if (rt < tin) return ''; const k = ease.outBack(clamp((rt - tin) / 0.25)), cw = Math.max(360, txt.length * 44 + 90); return `<g transform="translate(${x},420) scale(${f1(lerp(0.3, 1, k) * 100) / 100}) rotate(${x < 960 ? -4 : 4})"><rect x="${-cw / 2}" y="-70" width="${cw}" height="140" rx="70" fill="${col}" stroke="${OL}" stroke-width="7"/>${T(0, 24, txt, { size: 58, wt: 900, fill: '#fff', stroke: OL, sw: 6 })}</g>`; };
  s += chip(330, 'ИӘ', '#D9242B', 0.9) + chip(1560, 'ЖОҚ, ЕРЕЖЕ!', '#2E6EC8', 1.7);
  s += T(960, 440, 'VS', { size: 70, wt: 900, fill: '#fff', stroke: OL, sw: 6, op: rt > 1.7 ? 1 : 0 });
  if (rt > 3.2) s += popWord('КОММЕНТКЕ ЖАЗ!', t, sh.run0 + 3.2, 960, 720, 62, -4);
  if (rt > 4.5) { const k = ease.outBack(clamp((rt - 4.5) / 0.25)); s += `<g transform="translate(1610,930) scale(${f1(lerp(0.3, 1, k) * 100) / 100})"><rect x="-280" y="-54" width="560" height="108" rx="20" fill="#E8302A" stroke="${OL}" stroke-width="6"/>${T(0, 17, 'АРНАҒА ЖАЗЫЛ', { size: 46, wt: 900, fill: '#fff' })}</g>`; }
  return s;
};

// ===== превью (thumbnail): слева — плачущий мальчик под дождём, справа — Бэтмен крупно; «ЖЕТІМ → АҢЫЗ» =====
UI.thumb = (sh, t, lt) => {
  let s = `<rect width="${W}" height="${H}" fill="url(#skyR)"/>` + skyline(61, 1080, 300, 700, '#141832', '#E8B85A', 0.5);
  // левая половина: тёплый фонарь, дождь, мальчик
  s += `<clipPath id="thL"><path d="M0,0 L1010,0 L870,1080 L0,1080Z"/></clipPath><g clip-path="url(#thL)"><rect width="${W}" height="${H}" fill="#1A1428"/><circle cx="300" cy="180" r="620" fill="url(#lampG)"/>`;
  s += `${Wd.lamp(300, 1080, 900)}<rect y="900" width="${W}" height="180" fill="#20202C"/>`;
  s += `<g transform="translate(530,1530) scale(2.9)">${person('h', 'cry', '', 'kid', { t: 0.3, seed: 2, k: 2.9, gaze: 0.6, dir: 1 })}</g>`;
  s += rainFx(1.1, 1) + `</g>`;
  // правая половина: прожектор-сигнал и Бэтмен
  s += `<clipPath id="thR"><path d="M1010,0 L1920,0 L1920,1080 L870,1080Z"/></clipPath><g clip-path="url(#thR)"><rect width="${W}" height="${H}" fill="#0C1024"/>${skyline(67, 1080, 260, 640, '#0A0C1C', '#F2C45A', 0.5)}`;
  s += `<path d="M1500,1080 L1300,230 L1760,230Z" fill="url(#beamG)" opacity="0.45"/><ellipse cx="1530" cy="200" rx="230" ry="120" fill="#FFF3C0" opacity="0.9"/>${emblem(1530, 200, 2.9, '#0E1020', { sw: 6 })}`;
  const sp = castSpec('h', 'bat', 0, {}), S = 3.1, hc = sp.leg + sp.torso + sp.neck + sp.ry * 0.82;
  s += `<g transform="translate(1430,${f1(560 + hc * S)}) scale(${S})">${person('h', 'angry', '', 'bat', { t: 0.3, seed: 1, k: S, gaze: -0.4, dir: -1 })}</g></g>`;
  // разделитель
  s += `<path d="M1010,0 L870,1080" stroke="#FFD23C" stroke-width="30"/><path d="M1010,0 L870,1080" stroke="${OL}" stroke-width="7" transform="translate(-20,0)"/><path d="M1010,0 L870,1080" stroke="${OL}" stroke-width="7" transform="translate(20,0)"/>`;
  s += `<rect width="${W}" height="${H}" fill="url(#vig)" opacity="0.8"/>`;
  // текст
  s += `<g transform="translate(470,170) rotate(-4)">${T(0, 0, 'ЖЕТІМ', { size: 190, fam: 'Montserrat', wt: 900, fill: '#FFFFFF', stroke: OL, sw: 26 })}</g>`;
  s += `<g transform="translate(1500,1000) rotate(-4)">${T(0, 0, 'АҢЫЗ', { size: 200, fam: 'Montserrat', wt: 900, fill: '#FFE24A', stroke: OL, sw: 26 })}</g>`;
  s += `<g transform="translate(940,560)"><circle r="92" fill="#E8302A" stroke="#fff" stroke-width="10"/><path d="M-40,0 H30 M5,-34 L40,0 L5,34" stroke="#fff" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g>`;
  s += `<g transform="translate(330,960) rotate(5)"><rect x="-200" y="-68" width="400" height="126" rx="20" fill="#E8302A" stroke="#fff" stroke-width="9"/>${T(0, 26, '8 ЖАС', { size: 92, fam: 'Oswald', wt: 700, fill: '#fff', stroke: OL, sw: 5 })}</g>`;
  return s;
};

// ===== сборка кадра =====
let cache = { i: -1 };
function shotAt(t) { const S = TL.shots; if (cache.i >= 0 && S[cache.i].t0 <= t && t < S[cache.i].t1) return S[cache.i]; let lo = 0, hi = S.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (S[m].t0 <= t) lo = m; else hi = m - 1; } cache.i = lo; return S[lo]; }
window.renderFrame = function (t) {
  const sh = shotAt(t), lt = t - sh.t0, flags = sh.flags || [];
  let body = UI[sh.scene] ? UI[sh.scene](sh, t, lt) : sh.scene === 'hero' ? heroClose(sh, t, lt) : locationShot(sh, t, lt);
  if (flags.includes('shake') && lt < 0.8) { const a = 24 * (1 - lt / 0.8), dx = Math.sin(lt * 87) * a, dy = Math.cos(lt * 71) * a * 0.7; body = `<g transform="translate(960,540) scale(1.05) translate(${f1(-960 + dx)},${f1(-540 + dy)})">${body}</g>`; }
  const night = flags.includes('night') || NIGHT_LOC.has(sh.scene);
  if (flags.includes('rain') && !['pearls', 'card', 'coin', 'title'].includes(sh.scene)) body += rainFx(t, sh.scene === 'hero' ? 0.7 : 1);
  if (flags.includes('snow')) body += snowFx(t);
  if (flags.includes('bats') && sh.scene === 'hero') body += batFlock(lt, 14, sh.i, 960, 300, 1.6);
  if (flags.includes('bats') && sh.scene === 'hall') body += batFlock(lt, 10, sh.i, 1300, 300, 1.2);
  if (!['title', 'black', 'blueprint', 'news', 'paper', 'board', 'endcard', 'fight', 'thumb'].includes(sh.scene)) body += `<rect width="${W}" height="${H}" fill="url(#${(sh.sec === 7 || sh.sec === 29) && night ? 'vigR' : 'vig'})"/>`;
  if (flags.includes('flash') && sh.scene !== 'black' && lt < 0.35) body += `<rect width="${W}" height="${H}" fill="#FFF8E6" opacity="${f1(0.9 * (1 - lt / 0.35))}"/>`;
  body += pop(sh, t);
  if (sh.sec === 21) body += ctaOverlay(t, t - (TL.sections[21] ? TL.sections[21].off : sh.t0));
  body += badge(sh) + subs(sh, t);
  const fadeIn = clamp(t / 0.3), fadeOut = clamp((t - (TL.duration - 0.8)) / 0.8);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${DEFS}${body}${fadeIn < 1 ? `<rect width="${W}" height="${H}" fill="#000" opacity="${f1(1 - fadeIn)}"/>` : ''}${fadeOut > 0 ? `<rect width="${W}" height="${H}" fill="#000" opacity="${f1(fadeOut)}"/>` : ''}</svg>`;
};
})();
