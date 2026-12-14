// «Супермен»: UI-сцены, кадр локации, крупный план, оверлеи (субтитры, бейдж возраста, поп-слова) и renderFrame.
(function () {
const B = window.SM, Wd = window.SMW, { W, H, OL, f1, esc, rnd, wrap, T, lines, clamp, lerp, ease, emblem, zodMark, person, castSpec } = B;
const { BG, DEFS, rainFx, snowFx, stars, moon, cloudD, box, rect, sunR, sunY, spire, crystalCluster, pod, truck, bus, airliner, decoCity, planetTower, zodShip, barnB, farmHouse, windmill, wheat, smokeFx, fireFx, aurora, earth, heatBeams, farmSky, kryptonSky, metroSky } = Wd;
const TL = window.TL; window.DURATION = TL.duration;
const NIGHT_LOC = new Set(['crater', 'roofm']);
const YEL = '#FFD84A';
const ex = (sh, re) => (sh.flags || []).some(f => re.test(f));
const lt0 = sh => Math.max(0.5, sh.t1 - sh.t0);

// ===== поп-слова и плашки =====
function burst(x, y, r, col, seed, k = 1, ry = null) { const n = 14, rr = rnd(seed), ax = r * 1.35, ay = ry != null ? ry : r * 0.9; let d = ''; for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n, R = (i % 2 ? 0.72 : (1 + rr() * 0.25)) * k; d += (i ? 'L' : 'M') + f1(x + Math.cos(a) * R * ax) + ',' + f1(y + Math.sin(a) * R * ay); } return `<path d="${d}Z" fill="${col}" stroke="${OL}" stroke-width="6" stroke-linejoin="round"/>`; }
function popWord(txt, t, t0, x = 420, y = 240, size = 96, rot = -7) {
  if (t < t0) return ''; const k = ease.outBack(clamp((t - t0) / 0.22)), sc = f1(lerp(0.3, 1, k) * 100) / 100;
  const rx = Math.max(150, txt.length * size * 0.42) / 1.35, ry = size * 0.95 + 34;
  return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${sc})">${burst(0, -size * 0.32, rx, '#E8302A', txt.length, 1, ry)}<text text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="${size}" fill="#FFE24A" stroke="${OL}" stroke-width="${f1(size * 0.12)}" paint-order="stroke" stroke-linejoin="round">${esc(txt)}</text></g>`;
}
function plate(txt, t, t0, x = 960, y = 150, size = 62) {
  if (t < t0) return ''; const k = ease.outBack(clamp((t - t0) / 0.25)), w = txt.length * size * 0.66 + 90;
  return `<g transform="translate(${x},${y}) scale(${f1(lerp(0.4, 1, k) * 100) / 100}) rotate(-2)"><rect x="${f1(-w / 2)}" y="${f1(-size * 0.95)}" width="${f1(w)}" height="${f1(size * 1.45)}" rx="${f1(size * 0.3)}" fill="#14204A" stroke="${YEL}" stroke-width="6"/><text x="0" y="${f1(size * 0.06)}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="${size}" fill="${YEL}" letter-spacing="3">${esc(txt)}</text></g>`;
}
function pop(sh, t) {
  const p = sh.pop; if (!p) return '';
  const ono = /!$/.test(p) && !/ОРАЛДЫ/.test(p);
  if (/ОРАЛДЫ/.test(p)) return popWord(p, t, sh.t0 + 1.6, 960, 250, 90, -4);
  if (sh.scene === 'fly' && /МАХ/.test(p)) return plate(p, t, sh.t0 + 0.6, 1500, 170, 70);
  return ono ? popWord(p, t, sh.t0 + (sh.scene === 'fly' ? 1.0 : 0.1), sh.scene === 'fight' ? 960 : sh.scene === 'fly' ? 1200 : 430, sh.scene === 'fight' ? 300 : 250, p.length > 9 ? 80 : 104) : plate(p, t, sh.t0 + 0.12, 960, 150, p.length > 16 ? 50 : 64);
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
  return `<g transform="translate(34,28)"><rect width="${w}" height="62" rx="31" fill="#BFE3F7" stroke="#0E1A3A" stroke-width="4"/><text x="${w / 2}" y="43" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="34" fill="#0E1A3A">${esc(sh.badge)}</text></g>`;
}
function ctaOverlay(t, lt) {
  const k = ease.outBack(clamp((lt - 0.3) / 0.25)), pulse = 1 + 0.04 * Math.sin(t * 8);
  let s = `<g transform="translate(1480,860) scale(${f1(lerp(0.3, 1, k) * pulse * 100) / 100})"><rect x="-290" y="-64" width="580" height="128" rx="24" fill="#E8302A" stroke="${OL}" stroke-width="7"/>${T(50, 22, 'ЖАЗЫЛУ', { size: 60, wt: 900, fill: '#fff' })}<path d="M-240,-20 Q-240,-44 -210,-44 Q-180,-44 -180,-20 L-176,14 L-244,14Z" fill="#fff"/><circle cx="-210" cy="24" r="9" fill="#fff"/></g>`;
  s += `<g transform="translate(420,860) scale(${f1(lerp(0.3, 1, k) * pulse * 100) / 100})"><circle r="100" fill="#fff" stroke="${OL}" stroke-width="7"/><path d="M-50,-4 h26 v66 h-26Z M-16,62 L-16,-4 L12,-60 Q30,-64 30,-40 L22,-12 L54,-12 Q70,-10 64,8 L52,54 Q48,66 34,64Z" fill="#4D7CC4" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/></g>`;
  const ck = clamp((lt - 1.1) / 0.4); if (lt > 0.8) s += `<g transform="translate(${f1(lerp(1800, 1560, ease.outCubic(ck)))},${f1(lerp(1100, 890, ease.outCubic(ck)))}) scale(${lt > 1.5 && lt < 1.7 ? 0.85 : 1})"><path d="M0,0 L0,90 L22,70 L40,110 L56,102 L38,64 L68,62Z" fill="#fff" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/></g>`;
  return s;
}

// ===== летящая фигура: голова вперёд (вправо), плащ назад =====
function flyer(code, outfit, expr, x, y, s, rot, t, o = {}) {
  const flip = o.flip ? -1 : 1, pose = o.pose || 'fly';
  const g = person(code, expr, pose, outfit, { t, seed: o.seed || 1, k: s, dir: 1, gaze: 0.6, scene: o.scene || '' });
  return `<g transform="translate(${f1(x)},${f1(y)}) scale(${flip},1) rotate(${f1(rot)}) scale(${f1(s * 1000) / 1000}) translate(0,250)">${g}</g>`;
}
function speedLines(t, n = 14, col = '#fff', op = 0.5, dir = -1, seed = 3) { const r = rnd(seed); let s = ''; for (let i = 0; i < n; i++) { const y = r() * H, len = 200 + r() * 300, sp = 2400 + r() * 1600, x = dir < 0 ? W + 200 - ((t * sp + r() * 3000) % (W + 800)) : ((t * sp + r() * 3000) % (W + 800)) - 400; s += `<path d="M${f1(x)},${f1(y)} h${f1(-dir * len)}" stroke="${col}" stroke-width="${f1(3 + r() * 4)}" opacity="${op}" stroke-linecap="round"/>`; } return s; }
function cloudsFast(t, seed, y0, y1, sp, s0 = 1, op = 0.95) { const r = rnd(seed); let s = ''; for (let i = 0; i < 7; i++) { const x = W + 400 - ((t * sp * (0.7 + r() * 0.6) + r() * 3000) % (W + 900)), y = y0 + r() * (y1 - y0); s += `<g opacity="${op}">${cloudD(x, y, s0 * (0.8 + r() * 0.9))}</g>`; } return s; }
function vortex(x, y, r, t, op = 1) { let s = `<circle cx="${x}" cy="${y}" r="${r}" fill="#2A0A2E" opacity="${0.9 * op}"/>`; for (let i = 0; i < 5; i++) { const a = t * 2.2 + i * 1.256; let d = ''; for (let k = 0; k <= 24; k++) { const rr = r * (1 - k / 24), aa = a + k * 0.28; d += (k ? 'L' : 'M') + f1(x + Math.cos(aa) * rr) + ',' + f1(y + Math.sin(aa) * rr * 0.85); } s += `<path d="${d}" stroke="${['#C83AA8', '#E85A5A', '#8A3AE8', '#FF8AD8', '#5A2AC8'][i]}" stroke-width="${f1(14 - i * 1.5)}" fill="none" opacity="${f1(0.8 * op)}" stroke-linecap="round"/>`; } return s + `<circle cx="${x}" cy="${y}" r="${f1(r * 0.18)}" fill="#FFE8FF" opacity="${f1(0.9 * op)}"/>`; }
function skeleton(x, y, s, t) {
  const st = `stroke="#E8FBFF" stroke-width="10" stroke-linecap="round" fill="none"`;
  return `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="-470" rx="44" ry="54" fill="none" stroke="#E8FBFF" stroke-width="9"/><circle cx="-16" cy="-474" r="10" fill="#E8FBFF"/><circle cx="16" cy="-474" r="10" fill="#E8FBFF"/><path d="M-12,-436 h24" stroke="#E8FBFF" stroke-width="6"/><path d="M0,-412 V-190" ${st}/>${[0, 1, 2, 3, 4].map(i => `<path d="M-6,${-380 + i * 30} Q-60,${-370 + i * 30} -54,${-350 + i * 30} M6,${-380 + i * 30} Q60,${-370 + i * 30} 54,${-350 + i * 30}" stroke="#E8FBFF" stroke-width="7" fill="none"/>`).join('')}<path d="M-60,-400 H60" ${st}/><path d="M-60,-400 L-74,-290 L-66,-180 M60,-400 L${f1(76 + Math.sin(t * 3) * 6)},-300 L${f1(110 + Math.sin(t * 3) * 10)},-380" ${st}/><path d="M-50,-190 Q0,-150 50,-190 L40,-160 Q0,-140 -40,-160Z" fill="none" stroke="#E8FBFF" stroke-width="8"/><path d="M-30,-170 L-36,-90 L-34,0 M30,-170 L36,-90 L34,0" ${st}/></g>`;
}

// ===== кадр локации =====
const SLOTS = { 1: [960], 2: [680, 1240], 3: [520, 960, 1400], 4: [400, 770, 1150, 1520], 5: [320, 640, 960, 1280, 1600] };
function charHeight(code, outfit) { const sp = castSpec(code, outfit, 0, {}); return sp.leg + sp.torso + sp.neck + sp.ry * 1.85; }
function placeChars(sh, L, t, lt) {
  const n = sh.chars.length; if (!n) return [];
  const xs = (L.slots && L.slots(n)) || SLOTS[Math.min(n, 5)];
  const flee = sh.chars.some(c => c[0] === 'd') || sh.flags.includes('fire');
  return sh.chars.map((c, i) => {
    const [code, expr, pose, outfit] = c; let x = xs[i] || 960, y = L.fy, sc = 1;
    if (code === 'd') sc = 1.12;
    if (pose === 'run') { const others = xs.filter((_, j) => j !== i); const tgt = others.length ? others.reduce((a, b) => a + b, 0) / others.length : 1500; let sg = flee ? (x < 960 ? -1 : 1) : sh.scene === 'crater' ? (x < 960 ? 1 : -1) : Math.sign(tgt - x) || 1; if (sh.flags.includes('dust')) sg = 1; x = clamp(x + sg * (sh.scene === 'crater' ? 60 : 130) * lt, 160, 1760); }
    return { code, expr, pose, outfit, x, y, sc, i };
  });
}
function drawChars(P, sh, t, lt, k, grade) {
  if (!P.length) return '';
  const talkIdx = /«/.test(sh.text) && lt < (sh.vend || 99) ? 0 : -1;
  let s = '';
  for (const p of P) {
    const others = P.filter(q => q !== p), ox = others.length ? others.reduce((a, q) => a + q.x, 0) / others.length : 960;
    const gaze = others.length ? Math.sign(ox - p.x) * 0.8 : 0, dir = others.length ? (ox >= p.x ? 1 : -1) : (p.x > 1100 ? -1 : 1);
    const pose = p.pose === 'lie' ? '' : p.pose;
    let g = person(p.code, p.expr, pose, p.outfit, { t, seed: p.i * 3 + sh.i, k: k * p.sc, talk: p.i === talkIdx, gaze, dir, flags: sh.flags, scene: sh.scene });
    const sp = castSpec(p.code, p.outfit, p.i * 3 + sh.i, { scene: sh.scene });
    if (p.pose === 'lie') { const len = sp.leg + sp.torso + sp.neck + sp.ry * 1.8; s += `<g transform="translate(${f1(p.x + (p.x < 960 ? -1 : 1) * len * 0.5 * p.sc)},${f1(p.y - sp.shw * 0.9 * p.sc)}) scale(${p.sc}) rotate(${p.x < 960 ? 90 : -90})">${g}</g>`; continue; }
    if (p.code === 'j' && sh.flags.includes('holo')) { const fl = 0.75 + 0.2 * Math.sin(t * 23) * Math.sin(t * 7); g = `<ellipse cx="0" cy="0" rx="150" ry="26" fill="#8AD8FF" opacity="0.5"/><path d="M-130,0 L-200,-700 H200 L130,0Z" fill="#8AD8FF" opacity="0.12"/><g filter="url(#gHolo)" opacity="${f1(fl)}">${g}</g>` + [...Array(14)].map((_, i) => `<path d="M-120,${-40 - i * 44 - (t * 60) % 44} H120" stroke="#BFF0FF" stroke-width="3" opacity="0.35"/>`).join(''); }
    s += `<g transform="translate(${f1(p.x)},${f1(p.y)}) scale(${p.sc})">${g}</g>`;
    if (p.pose === 'lift' && p.code === 'h') { const hy = p.y - (sp.leg + sp.torso + 190) * p.sc, wob = Math.sin(t * 6 + 1) * 4; s += `<g transform="translate(${f1(p.x)},${f1(hy + wob)}) rotate(${f1(Math.sin(t * 1.5) * 4)})">${truck(0, 60, 0.62, '#3A6AA8')}</g>`; }
    if (p.code === 'h' && sh.flags.includes('door')) { const hx = p.x + dir * (sp.shw + 150), hy = p.y - (sp.leg + sp.torso + 10); s += `<g transform="translate(${f1(hx)},${f1(hy)}) rotate(${dir * 12})"><rect x="-80" y="-150" width="160" height="300" fill="#8A6A4A" stroke="${OL}" stroke-width="5"/><rect x="-50" y="-120" width="100" height="110" fill="#BFE0F0" stroke="${OL}" stroke-width="3"/><circle cx="${-dir * 60}" cy="20" r="9" fill="#E0B640"/></g>`; }
  }
  return grade ? `<g filter="url(#${grade})">${s}</g>` : s;
}
function camera(sh, P, lt, L) {
  const dur = lt0(sh);
  let z = sh.fr === 'm' ? 1.45 : sh.fr === 'c' ? 2.3 : 1, fx = 960, fy = 540;
  if (P.length && z > 1) { const p = P[0], h = charHeight(p.code, p.outfit) * p.sc; fx = p.x; fy = sh.fr === 'c' ? p.y - h * 0.86 : p.y - h * 0.58; if (p.pose === 'lie') fy = p.y - 120; if (P.length > 1 && P.some(q => q.pose === 'lie')) fx = P.reduce((a, q) => a + q.x, 0) / P.length; }
  else if (z > 1) { [fx, fy] = L.focus || [960, 520]; }
  z *= 1 + 0.035 * clamp(lt / dur);
  const vw = W / z, vh = H / z;
  const vx = clamp(fx - vw / 2, 0, W - vw), vy = clamp(fy - vh / 2, 0, H - vh);
  return { z, tr: `scale(${f1(z * 1000) / 1000}) translate(${f1(-vx)},${f1(-vy)})` };
}
function locationShot(sh, t, lt) {
  const L = (BG[sh.scene] || BG.metro)(t, sh, false);
  const P = placeChars(sh, L, t, lt);
  const cam = camera(sh, P, lt, L);
  const inner = L.bg + drawChars(P, sh, t, lt, cam.z, L.grade) + (L.fgFx ? L.fgFx(t) : '');
  return (L.defs || '') + `<g transform="${cam.tr}">${inner}</g>`;
}
// ===== крупный план =====
function heroLoc(sh) {
  if (sh.flags.includes('space')) return 'space';
  if (sh.flags.includes('sunrise')) return 'sunrise';
  if (sh.sec === 18 || sh.sec === 21) return 'metro';
  const o = (sh.chars[0] || [])[3], KR = ['krypton', 'kcouncil', 'klab', 'crater'];
  let loc = BG[sh.bgLoc] ? sh.bgLoc : BG[sh.prevLoc] ? sh.prevLoc : 'metro';
  if ((o === 'clark' || o === 'rip') && KR.includes(loc)) loc = 'newsroom';
  return loc;
}
const HBG = { sunrise: (t, sh) => ({ bg: `<rect width="${W}" height="${H}" fill="url(#skySun)"/>` + sunY(1500, 700, 90) + cloudD(300 + t * 10, 420, 1.3) + cloudD(1200 + t * 7, 760, 1.6) + `<path d="M0,860 Q960,800 1920,860 V1080 H0Z" fill="#C89A5A"/>`, grade: 'gW' }) };
function heroClose(sh, t, lt) {
  const c = sh.chars[0] || ['h', 'neutral', '', 'super'], [code, expr, pose, outfit] = c;
  const loc = heroLoc(sh);
  const L = (HBG[loc] || BG[loc])(t, Object.assign({}, sh, { scene: loc, chars: [], flags: sh.flags.filter(f => !['pod', 'grow', 'statue', 'door', 'booth', 'ball', 'dust', 'chamber'].includes(f)) }), false);
  const night = sh.flags.includes('night') || NIGHT_LOC.has(loc);
  const dur = lt0(sh), z = 1.04 + 0.04 * clamp(lt / dur);
  let s = (L.defs || '') + `<g filter="url(#blurBG)"><g transform="translate(960,540) scale(1.25) translate(-960,-560)">${L.bg}</g></g><rect width="${W}" height="${H}" fill="#0A0C18" opacity="${night ? 0.25 : 0.1}"/>`;
  const sp = castSpec(code, outfit, 0, { scene: loc, flags: sh.flags }), S = 3.7 / (sp.kid ? 0.92 : 1) / (code === 'd' ? 1.15 : 1);
  const hc = sp.leg + sp.torso + sp.neck + sp.ry * 0.82;
  const talk = /«/.test(sh.text) && lt < (sh.vend || 99);
  let g = person(code, expr, pose, outfit, { t, seed: sh.i, k: S * z, talk, gaze: 0.15, dir: 1, flags: sh.flags, scene: loc });
  if (code === 'j' && sh.flags.includes('holo')) g = `<g filter="url(#gHolo)" opacity="${f1(0.82 + 0.12 * Math.sin(t * 19) * Math.sin(t * 5))}">${g}</g>`;
  g = `<g transform="translate(960,${f1(470 + hc * S)}) scale(${S})">${g}</g>`;
  const grade = sh.flags.includes('glow') && loc === 'lex' ? (code === 'h' ? 'gG' : null) : L.grade;
  if (grade && !(code === 'j' && sh.flags.includes('holo'))) g = `<g filter="url(#${grade})">${g}</g>`;
  // эффекты за персонажем
  let back = '', front = '';
  if (sh.flags.includes('chamber')) back += `<path d="M960,-100 L560,1080 H1360Z" fill="url(#beamG)" opacity="0.7"/><circle cx="960" cy="560" r="${f1(420 + 40 * Math.sin(t * 2))}" fill="url(#sunYG)" opacity="0.55"/>`;
  if (code === 'j' && sh.flags.includes('holo')) front += [...Array(22)].map((_, i) => `<path d="M0,${f1(i * 50 + (t * 80) % 50)} H1920" stroke="#BFF0FF" stroke-width="3" opacity="0.18"/>`).join('');
  const ey = 470 + sp.ry * 0.06 * S, exL = 960 - sp.rx * 0.38 * S, exR = 960 + sp.rx * 0.38 * S;
  if (sh.flags.includes('heat') && code === 'h') { const k = clamp((lt - 0.35) / 0.25); if (k > 0) { const tx = 1980, ty = ey + 420; front += heatBeams(exR, ey, lerp(exR, tx, k), lerp(ey, ty, k), t, 22) + heatBeams(exL, ey, lerp(exL, tx, k), lerp(ey, ty + 60, k), t, 22); if (k >= 1) front += fireFx(1800, 1080, 2.2, t, 4); } }
  if (sh.flags.includes('bullets') && code === 'h') { const cy = 470 + (sp.ry * 0.82 + sp.neck + sp.torso * 0.35) * S; for (let i = 0; i < 6; i++) { const ph = (lt * 1.3 + i / 6) % 1, yy = cy + (i - 2.5) * 70; if (ph < 0.5) { const x = lerp(1980, 1080, ph / 0.5); front += `<g transform="translate(${f1(x)},${f1(yy)})"><path d="M0,-9 H30 Q46,0 30,9 H0Z" fill="#D8B44A" stroke="${OL}" stroke-width="3"/><path d="M40,0 h80" stroke="#fff" stroke-width="3" opacity="0.6"/></g>`; } else { const q = (ph - 0.5) / 0.5; front += `<g transform="translate(${f1(1080 + q * 300)},${f1(yy - q * 200 + q * q * 500)}) rotate(${f1(q * 720)})"><path d="M-12,-8 H12 L8,8 H-8Z" fill="#B8943A" stroke="${OL}" stroke-width="3"/></g>`; if (q < 0.25) front += burst(1080, yy, 40 * (1 - q * 3), '#FFF4C0', i, 1); } } }
  if (sh.flags.includes('noise')) { const words = ['ДҮК-ДҮК', 'ТЫҚ-ТЫҚ', 'БЛА-БЛА', 'ШЫЛДЫР', 'ДҮҢК']; for (let i = 0; i < 3; i++) { const ph = (lt * 0.8 + i / 3) % 1; front += `<circle cx="960" cy="470" r="${f1(200 + ph * 900)}" fill="none" stroke="#FFE24A" stroke-width="${f1(10 * (1 - ph))}" opacity="${f1(0.6 * (1 - ph))}"/>`; } words.forEach((w, i) => { const a = i * 1.26 + lt * 0.4, r = 520 + Math.sin(t * 3 + i) * 30; front += T(960 + Math.cos(a) * r * 1.4, 480 + Math.sin(a) * r * 0.75, w, { size: 52 + (i % 2) * 14, fam: 'Oswald', wt: 700, fill: '#FFE24A', stroke: OL, sw: 8, op: f1(0.6 + 0.4 * Math.abs(Math.sin(t * 5 + i))) }); }); }
  if (sh.flags.includes('heart')) { const beat = (lt % 1.1) < 0.15; front += `<circle cx="960" cy="${f1(470 + (sp.ry * 0.82 + sp.neck + sp.torso * 0.3) * S)}" r="${beat ? 160 : 90}" fill="#FFD84A" opacity="${beat ? 0.45 : 0.15}"/>`; let d = 'M0,180'; for (let x = 0; x <= 1920; x += 20) { const ph = ((x / 1920) * 3 - lt * 1.2) % 1.1, y = ph > 0 && ph < 0.06 ? 180 - Math.sin(ph / 0.06 * Math.PI) * 90 : 180; d += ` L${x},${f1(lt < 1.2 ? 180 : y)}`; } front += `<path d="${d}" stroke="#7CFF8A" stroke-width="6" fill="none" opacity="0.85"/>`; if (lt > 1.2 && lt < 1.6) front += popWord('ДҮК!', t, sh.t0 + 1.2, 1500, 330, 90, 6); }
  if (sh.flags.includes('glow') && loc === 'lex') front += `<rect width="${W}" height="${H}" fill="url(#vigG)"/><circle cx="200" cy="1000" r="600" fill="url(#greenG)" opacity="0.7"/>`;
  if (sh.flags.includes('smoke')) front += smokeFx(t, 8, 1200, '#3A3034', 0.4, 12);
  if (code === 'n' && /кофе/.test(sh.text)) { const q = clamp(lt / 0.9), mx = lerp(1330, 1520, q), my = lerp(820, 980, q * q); front += `<g transform="translate(${f1(mx)},${f1(my)}) rotate(${f1(lerp(-10, 120, ease.outCubic(q)))})"><path d="M-60,-80 H60 L52,70 Q50,84 36,84 H-36 Q-50,84 -52,70Z" fill="#E8E2D6" stroke="${OL}" stroke-width="7"/><path d="M60,-40 Q110,-40 108,4 Q106,44 56,40" fill="none" stroke="${OL}" stroke-width="14"/><path d="M60,-40 Q110,-40 108,4 Q106,44 56,40" fill="none" stroke="#E8E2D6" stroke-width="6"/><path d="M-58,-70 H58" stroke="#5A3418" stroke-width="12"/></g>`; for (let i = 0; i < 9; i++) { const a = -2.6 + i * 0.32, r = 60 + q * (160 + (i % 3) * 50); front += `<circle cx="${f1(mx - 30 + Math.cos(a) * r)}" cy="${f1(my - 60 + Math.sin(a) * r * 0.7 + q * q * 160)}" r="${f1(16 + (i % 3) * 8)}" fill="#6A3A1C" stroke="${OL}" stroke-width="4" opacity="${f1(clamp(q * 3) * (1 - q * 0.3))}"/>`; } if (lt > 0.5 && lt < 1.3) front += popWord('ШЫЛП!', t, sh.t0 + 0.5, 1560, 640, 80, 8); }
  if (sh.flags.includes('ship')) front += '';
  s += back + `<g transform="translate(960,540) scale(${f1(z * 1000) / 1000}) translate(-960,-540)">${g}</g>` + front;
  if (code === 'x' && expr === 'laugh') s += [0, 1, 2].map(i => { const ph = (lt * 1.2 + i / 3) % 1; return T(1300 + i * 90 + ph * 60, 380 - ph * 200, 'ХА', { size: 60 + i * 10, fill: '#7CFF6A', stroke: OL, sw: 7, op: f1(1 - ph) }); }).join('');
  if (code === 'z' && expr === 'laugh') s += [0, 1].map(i => { const ph = (lt * 1 + i / 2) % 1; return T(1320 + i * 100, 360 - ph * 180, 'ХА', { size: 70, fill: '#E8E8F0', stroke: OL, sw: 7, op: f1(1 - ph) }); }).join('');
  return s;
}

// ===== UI-сцены =====
const UI = {};
UI.title = (sh, t, lt) => {
  const rt = t - sh.run0;
  let s = `<rect width="${W}" height="${H}" fill="url(#skySun)"/>` + sunY(960, 760, 120) + cloudsFast(t, 3, 520, 900, 140, 1.4, 0.9);
  s += `<path d="M0,900 Q960,840 1920,900 V1080 H0Z" fill="#C89A5A"/>`;
  s += flyer('h', 'super', 'smile', lerp(-200, 2200, clamp(rt / 3.6)), 760 - Math.sin(rt * 1.4) * 30, 0.34, 80, t);
  const k = ease.outBack(clamp(rt / 0.5));
  s += emblem(960, 200, 1.55 * k, { glow: 1, sw: 6 });
  const k2 = ease.outBack(clamp((rt - 0.2) / 0.4));
  s += `<g transform="translate(960,520) scale(${f1(lerp(0.5, 1, k2) * 100) / 100})">${T(0, 0, 'ЕГЕР СЕН СУПЕРМЕН', { size: 120, fam: 'Oswald', wt: 700, fill: YEL, stroke: OL, sw: 14, ls: 4 })}${T(0, 140, 'БОЛЫП ТУЫЛСАҢ ШЕ?', { size: 108, fam: 'Oswald', wt: 700, fill: '#fff', stroke: OL, sw: 13, ls: 3 })}</g>`;
  s += T(960, 1050, 'бейресми фан-анимация · DC / Warner Bros-пен байланысы жоқ', { size: 24, wt: 700, fill: '#2A2A3A', op: 0.75 });
  return s;
};
UI.black = (sh, t, lt) => {
  let s = rect(0, 0, W, H, '#05050A') + stars(t, 60, 3, 1080);
  const txt = sh.args[0] || '';
  if (txt) { const n = Math.floor(clamp((lt - 0.1) / clamp(txt.length * 0.045, 0.6, 1.6)) * txt.length); const ln = wrap(txt.slice(0, n), 34); s += lines(960, 540 - (ln.length - 1) * 40, ln, 64, 1.25, { wt: 800, fill: '#fff' }); }
  return s;
};
// Криптон взрывается; капсула уносится
UI.boom = (sh, t, lt) => {
  const d = lt0(sh), tb = d * 0.55;
  let s = rect(0, 0, W, H, '#05040C') + stars(t, 160, 17, 1080) + sunR(1650, 220, 120);
  const sh2 = lt > tb ? Math.sin(lt * 70) * 14 * clamp(1 - (lt - tb) / 1.2) : 0;
  s += `<g transform="translate(${f1(sh2)},${f1(sh2 * 0.6)})">`;
  if (lt < tb + 0.15) { s += `<circle cx="760" cy="600" r="330" fill="#8A2A2E" stroke="${OL}" stroke-width="6"/><circle cx="700" cy="540" r="330" fill="#C8463A" opacity="0.5"/>` + [...Array(9)].map((_, i) => { const a = i * 0.7; return `<path d="M760,600 L${f1(760 + Math.cos(a) * 330 * clamp(lt / tb))},${f1(600 + Math.sin(a) * 330 * clamp(lt / tb))}" stroke="#FFD84A" stroke-width="${f1(4 + clamp(lt / tb) * 10)}"/>`; }).join('') + `<circle cx="760" cy="600" r="380" fill="url(#fireG)" opacity="${f1(clamp(lt / tb))}"/>`; }
  if (lt >= tb) { const k = lt - tb; s += `<circle cx="760" cy="600" r="${f1(200 + k * 1400)}" fill="none" stroke="#FFE8C0" stroke-width="${f1(80 * Math.max(0, 1 - k))}" opacity="${f1(Math.max(0, 1 - k * 0.8))}"/><circle cx="760" cy="600" r="${f1(300 + k * 300)}" fill="url(#fireG)"/>`; const r = rnd(9); for (let i = 0; i < 40; i++) { const a = r() * 6.28, v = 300 + r() * 900; s += `<path d="M${f1(760 + Math.cos(a) * v * k)},${f1(600 + Math.sin(a) * v * k)} l${f1(10 + r() * 24)},${f1(-8 + r() * 16)} l-8,14Z" fill="${r() > 0.5 ? '#E8B4B8' : '#8A2A2E'}" stroke="${OL}" stroke-width="2"/>`; } if (k < 0.3) s += rect(0, 0, W, H, '#FFF4E0', `opacity="${f1(1 - k / 0.3)}"`); }
  s += '</g>';
  const pk = clamp(lt / d); s += pod(lerp(980, 1700, pk), lerp(560, 880, pk), lerp(0.12, 0.55, pk), { t, trail: '#8AD8FF', rot: 24 });
  return s;
};
UI.pod = (sh, t, lt) => {
  const ea = sh.args[0] === 'earth';
  let s = rect(0, 0, W, H, '#04050E') + `<ellipse cx="500" cy="400" rx="700" ry="300" fill="#3A1A5A" opacity="0.35"/><ellipse cx="1500" cy="700" rx="600" ry="260" fill="#1A3A6A" opacity="0.35"/>`;
  const r = rnd(5); for (let i = 0; i < 160; i++) { const x = ((r() * W - lt * (40 + r() * 220)) % W + W) % W, y = r() * H; s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(1 + r() * 2.2)}" fill="#fff" opacity="${f1(0.4 + r() * 0.6)}"/>`; }
  if (ea) { const k = ease.outCubic(clamp(lt / lt0(sh))); s += earth(1400, 560, lerp(120, 380, k), t) + `<circle cx="1400" cy="560" r="${f1(lerp(140, 420, k))}" fill="none" stroke="#8AD8FF" stroke-width="10" opacity="0.3"/>`; s += pod(lerp(500, 1000, k), lerp(420, 520, k), lerp(0.6, 0.35, k), { t, trail: '#8AD8FF', rot: 8 }); }
  else { s += `<circle cx="300" cy="260" r="60" fill="#E8402A" opacity="0.8"/><circle cx="300" cy="260" r="160" fill="url(#sunRglow)"/>` + pod(960 + Math.sin(t * 0.7) * 40, 540 + Math.sin(t * 1.1) * 20, 1.0, { t, trail: '#8AD8FF', glow: 0, rot: -6 }); s += `<g transform="translate(${f1(1700 - lt * 120)},${f1(260 + lt * 20)}) rotate(${f1(t * 20)})"><path d="M-60,-20 L-20,-60 L50,-40 L60,20 L10,60 L-50,30Z" fill="#5A4A4A" stroke="${OL}" stroke-width="4"/></g>`; }
  return s;
};
UI.zone = (sh, t, lt) => {
  const ship = sh.flags.includes('ship'), d = lt0(sh);
  if (ship) { // над городом открывается воронка, корабль затягивает
    let s = metroSky(t, sh, false) + decoCity(61, 860, 300, 640, '#8A98B4', '#D8E4F0', t, 0, 1) + rect(0, 0, W, H, '#1A0A2A', 'opacity="0.35"');
    const k = clamp(lt / d), vr = lerp(60, 420, ease.outCubic(clamp(lt / 1.2)));
    s += vortex(960, 300, vr, t);
    s += `<g transform="translate(960,${f1(lerp(420, 300, k))}) rotate(${f1(k * 40)}) scale(${f1(lerp(0.75, 0.1, k * k) * 100) / 100})">${zodShip(0, 0, 1, t)}</g>`;
    s += burst(1240, 520, 90 * (1 - k), '#FFB45A', 3) + flyer('h', 'super', 'angry', 1500 + Math.sin(t * 2) * 20, 640, 0.42, -60, t, { flip: 1 });
    return s;
  }
  let s = rect(0, 0, W, H, '#0A0614') + stars(t, 80, 23, 1080);
  const k = clamp(lt / d);
  s += vortex(960, 520, 520 + Math.sin(t) * 20, t, 0.85);
  const shock = sh.chars[0] && sh.chars[0][1] === 'shock';
  if (shock) { // Зод и солдаты затягиваются внутрь
    [[-1, 'gen'], [0, 'soldier'], [1, 'soldier']].forEach(([i, o], n) => { const kk = clamp(k * 1.2 - n * 0.1), a = t * 2 + n * 2.1, rr = lerp(420, 0, kk); s += `<g transform="translate(${f1(960 + Math.cos(a) * rr)},${f1(520 + Math.sin(a) * rr * 0.8)}) rotate(${f1(a * 60)}) scale(${f1(lerp(0.55, 0.02, kk) * 100) / 100})">${person('z', 'shock', 'up', o, { t, seed: n, k: 0.5 })}</g>`; });
    return s;
  }
  // плита-«тюрьма» с Зодом внутри, вращается и уходит в воронку
  const sx = Math.cos(t * 1.1), sc = lerp(1, 0.5, k * k);
  s += `<g transform="translate(960,${f1(lerp(560, 520, k))}) scale(${f1(sc * (0.35 + 0.65 * Math.abs(sx)) * 1000) / 1000},${f1(sc * 1000) / 1000}) rotate(${f1(Math.sin(t) * 8)})"><rect x="-300" y="-380" width="600" height="760" fill="#BFE6FF" opacity="0.22" stroke="#E8FBFF" stroke-width="10"/><g transform="translate(0,400) scale(0.95)" filter="url(#gHolo)">${person('z', 'angry', 'up', 'gen', { t, seed: 2, k: 0.9, talk: lt < (sh.vend || 99) && /«/.test(sh.text) })}</g><path d="M-300,-380 L300,380 M-300,0 L0,-380" stroke="#fff" stroke-width="6" opacity="0.4"/></g>`;
  return s;
};
UI.xray = (sh, t, lt) => {
  const school = sh.args[0] === 'school';
  let s = '';
  if (school) s += BG.school(t, Object.assign({}, sh, { flags: [], chars: [] })).bg;
  else { s += rect(0, 0, W, H, '#A85A3A'); for (let j = 0; j < 22; j++) for (let i = 0; i < 16; i++) s += `<rect x="${i * 130 - (j % 2) * 65 + 3}" y="${j * 50 + 3}" width="124" height="44" fill="${(i + j) % 3 ? '#B8664A' : '#A0543A'}"/>`; }
  const cx = school ? 1080 : 960 + Math.sin(lt * 0.8) * 160, cy = school ? 560 : 520, R = school ? 380 : 400;
  s += `<clipPath id="xr"><circle cx="${f1(cx)}" cy="${cy}" r="${R}"/></clipPath><g clip-path="url(#xr)"><rect width="${W}" height="${H}" fill="#0A2A4A"/>${[...Array(12)].map((_, i) => `<path d="M0,${i * 90} H1920" stroke="#1A4A7A" stroke-width="2"/>`).join('')}`;
  if (school) s += skeleton(1080, 880, 1.05, t) + `<g opacity="0.25" filter="url(#gHolo)" transform="translate(1080,880)">${person('t', 'neutral', '', '', { t, seed: 1, k: 1 })}</g>`;
  else s += [[760, 'x'], [1160, 'x']].map(([x], i) => skeleton(x, 920, 0.95, t + i)).join('') + `<rect x="900" y="660" width="140" height="160" rx="10" fill="none" stroke="#E8FBFF" stroke-width="6"/><path d="M930,700 h80 M930,740 h80" stroke="#E8FBFF" stroke-width="5"/>${T(970, 800, '₸', { size: 60, fill: '#E8FBFF' })}`;
  s += `</g><circle cx="${f1(cx)}" cy="${cy}" r="${R}" fill="none" stroke="#8AD8FF" stroke-width="12"/><circle cx="${f1(cx)}" cy="${cy}" r="${R + 30}" fill="none" stroke="#8AD8FF" stroke-width="4" opacity="0.5"/>`;
  if (school) s += `<g transform="translate(330,1060) scale(0.95)">${person('h', 'shock', '', 'kid', { t, seed: 3, k: 0.95, gaze: 1 })}</g>`;
  return s;
};
UI.bus = (sh, t, lt) => {
  const kind = sh.args[0] || 'fall', d = lt0(sh);
  if (kind === 'push') { // под водой: толкает автобус к берегу
    let s = `<rect width="${W}" height="${H}" fill="url(#deepG)"/>` + [...Array(6)].map((_, i) => `<path d="M${200 + i * 320},0 L${120 + i * 320},1080 L${220 + i * 320},1080Z" fill="#8AD8FF" opacity="0.08"/>`).join('');
    const k = clamp(lt / d); s += `<path d="M1300,1080 Q1500,700 1920,560 V1080Z" fill="#3A4A3A"/>`;
    const bx = lerp(820, 1140, k), by = lerp(760, 600, k), br = -8 - k * 6, ra = br * Math.PI / 180, rx = bx - 340 * Math.cos(ra) + 120 * Math.sin(ra), ry = by - 340 * Math.sin(ra) - 120 * Math.cos(ra), hh = (charHeight('h', 'teen') + 70) * 0.82;
    s += bus(bx, by, 1.0, br, { wet: 1 }) + `<g transform="translate(${f1(rx - hh * Math.cos(ra))},${f1(ry - hh * Math.sin(ra) + 10)}) rotate(${f1(88 + br)}) scale(0.82)">${person('h', 'angry', 'fly2', 'teen', { t, seed: 3, k: 0.8, dir: 1 })}</g>`;
    for (let i = 0; i < 26; i++) { const ph = (t * 0.5 + i / 26) % 1; s += `<circle cx="${f1(300 + (i * 137) % 1400 + Math.sin(t * 3 + i) * 10)}" cy="${f1(1100 - ph * 1200)}" r="${f1(4 + (i % 4) * 3)}" fill="none" stroke="#CFF0FF" stroke-width="3" opacity="0.7"/>`; }
    return s;
  }
  let s = farmSky(t, sh, 'day') + `<path d="M0,560 Q500,520 900,540 T1920,520 V700 H0Z" fill="#7AA85A"/>` + rect(0, 640, W, 440, 'url(#seaG)');
  s += `<path d="M-40,470 H1200" stroke="#5A5E6A" stroke-width="22"/>${[...Array(9)].map((_, i) => `<path d="M${i * 140},470 L${i * 140 + 70},370 L${i * 140 + 140},470" stroke="#5A5E6A" stroke-width="10" fill="none"/>`).join('')}<path d="M-40,370 H1150" stroke="#5A5E6A" stroke-width="12"/><path d="M300,470 V700 M900,470 V700" stroke="#4A4E5A" stroke-width="28"/><path d="M1150,370 L1240,330 M1200,470 L1300,560" stroke="#5A5E6A" stroke-width="12"/>`;
  if (kind === 'fall') { const k = ease.outCubic(clamp(lt / (d * 0.8))); s += bus(lerp(1080, 1440, k), lerp(400, 900, k * k), 0.8, lerp(0, 70, k)); if (k > 0.9) s += [...Array(10)].map((_, i) => `<path d="M${1440 + (i - 5) * 40},880 q${(i - 5) * 20},-${120 + (i % 3) * 60} ${(i - 5) * 50},-${60 + (i % 2) * 40}" stroke="#E8FBFF" stroke-width="12" fill="none" stroke-linecap="round"/>`).join(''); }
  else { const k = clamp(lt / 1.1); s += `<g transform="translate(1500,840) rotate(80)">${bus(0, 0, 0.8, 0, { wet: 1 })}</g>`; if (k < 1) s += `<g transform="translate(${f1(lerp(1150, 1420, k))},${f1(lerp(360, 820, k * k))}) rotate(${f1(lerp(100, 180, k))}) scale(0.5)">${person('h', 'angry', 'fly2', 'teen', { t, seed: 2, k: 0.5 })}</g>`; else { const q = lt - 1.1; s += [...Array(12)].map((_, i) => `<path d="M${1420 + (i - 6) * 26},840 q${(i - 6) * 16},-${f1(100 + (i % 3) * 70)} ${(i - 6) * 40},-${f1(50 + (i % 2) * 40)}" stroke="#E8FBFF" stroke-width="12" fill="none" stroke-linecap="round" opacity="${f1(clamp(1 - q))}"/>`).join('') + [0, 1, 2].map(i => `<ellipse cx="1420" cy="850" rx="${f1(60 + (q * 200 + i * 60))}" ry="${f1(14 + q * 30 + i * 10)}" fill="none" stroke="#E8FBFF" stroke-width="5" opacity="${f1(clamp(0.8 - q * 0.4 - i * 0.2))}"/>`).join(''); } }
  if (kind !== 'push') s += `<rect x="0" y="664" width="${W}" height="${H - 664}" fill="#1E5A86" opacity="0.55"/><path d="M0,664 ${[...Array(25)].map((_, i) => `Q${i * 80 + 40},${f1(656 + Math.sin(t * 3 + i) * 6)} ${i * 80 + 80},664`).join(' ')}" stroke="#CFF0FF" stroke-width="5" fill="none" opacity="0.7"/>`;
  return s;
};
UI.fly = (sh, t, lt) => {
  const kind = sh.args[0] || (sh.flags.includes('sunrise') ? 'sunrise' : sh.flags.includes('space') ? 'space' : 'clouds'), d = lt0(sh), k = clamp(lt / d);
  const bob = Math.sin(t * 2.2) * 14;
  let s = '';
  switch (kind) {
    case 'field': { // подросток взмывает над полем и не падает
      const up = ease.inOutSine ? ease.inOutSine(k) : k;
      s += `<g transform="translate(0,${f1(up * 700)})">` + farmSky(t, sh, 'day') + `<path d="M0,700 Q500,650 1000,680 T1920,670 V1800 H0Z" fill="#9AB85A"/>` + barnB(330, 720, 0.95) + farmHouse(1450, 720, 0.85, 0) + wheat(720, 1800, '#E2C05A', '#B8963A', t) + '</g>';
      s += `<g transform="translate(960,${f1(lerp(980, 640, ease.outCubic(k)) + Math.sin(t * 3) * 8)}) scale(0.9)">${person('h', lt > 1.2 ? 'shock' : 'angry', 'lift', 'teen', { t, seed: 2, k: 0.9 })}</g>` + speedLines(t, 10, '#fff', 0.4, 1, 7).replace(/h(-?\d+(\.\d+)?)/g, 'v$1');
      return s;
    }
    case 'crash': {
      s += `<rect width="${W}" height="${H}" fill="url(#skyD)"/>` + cloudD(300, 200, 1.2) + `<path d="M1100,1080 L1300,300 L1500,120 L1700,260 L1920,200 V1080Z" fill="#8A7A6A" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/><path d="M1300,300 L1500,120 L1560,300 L1420,420Z" fill="#F4F4F4" stroke="${OL}" stroke-width="4"/>`;
      const hit = 0.95, kk = clamp(lt / hit);
      if (lt < hit) s += flyer('h', 'teen', 'shock', lerp(100, 1160, kk), 560 + bob, 0.5, 80, t, { pose: 'fly2' }) + speedLines(t, 10, '#fff', 0.45);
      else { const q = lt - hit; s += `<g transform="translate(1210,580) rotate(${f1(70 - q * 30)}) scale(0.5)">${person('h', 'sleepy', 'fly2', 'teen', { t, seed: 2, k: 0.5 })}</g>` + `<path d="M1240,500 l40,-60 l20,50 l50,-30 l-20,60 l60,10 l-60,30Z" fill="none" stroke="${OL}" stroke-width="5"/>` + [...Array(10)].map((_, i) => `<circle cx="${f1(1240 + Math.cos(i) * q * 300)}" cy="${f1(580 + Math.sin(i) * q * 200 + q * q * 200)}" r="${f1(14 + (i % 3) * 8)}" fill="#8A7A6A" stroke="${OL}" stroke-width="3"/>`).join('') + [0, 1, 2].map(i => `<circle cx="${f1(1150 + i * 30)}" cy="${f1(420 + Math.sin(t * 6 + i * 2) * 10)}" r="10" fill="${YEL}" stroke="${OL}" stroke-width="3"/>`).join(''); }
      return s;
    }
    case 'sunset': s += `<rect width="${W}" height="${H}" fill="url(#skyDusk)"/>` + `<circle cx="1500" cy="700" r="130" fill="#FFD08A"/><circle cx="1500" cy="700" r="300" fill="url(#lampG)"/>` + cloudsFast(t, 4, 300, 700, 260, 1.1, 0.5) + wheat(820, 1080, '#C8A04A', '#9A7A2A', t * 4); s += flyer('h', 'teen', 'happy', 900 + Math.sin(t * 0.6) * 120, 520 + bob, 0.62, 74, t, { pose: 'fly2' }); return s + speedLines(t, 8, '#FFE8C0', 0.35);
    case 'ocean': s += `<rect width="${W}" height="${H}" fill="url(#skyD)"/>` + cloudsFast(t, 6, 80, 340, 300, 1, 0.9) + rect(0, 620, W, 460, 'url(#seaG)') + [...Array(18)].map((_, i) => `<path d="M${f1(((i * 233) - t * 900) % 2300 + 2300) % 2300 - 200},${660 + (i % 6) * 70} q30,-12 60,0 t60,0" stroke="#BFE0F0" stroke-width="5" fill="none" opacity="0.7"/>`).join(''); s += [...Array(14)].map((_, i) => { const ph = (t * 2 + i / 14) % 1; return `<circle cx="${f1(900 - ph * 900)}" cy="${f1(640 - Math.sin(ph * Math.PI) * 120)}" r="${f1(10 + ph * 20)}" fill="#E8FBFF" opacity="${f1(1 - ph)}"/>`; }).join('') + flyer('h', 'super', 'smile', 1000, 560 + bob * 0.5, 0.6, 86, t); return s + speedLines(t, 10, '#fff', 0.4);
    case 'deep': { s += `<rect width="${W}" height="${H}" fill="url(#deepG)"/>`; const r = rnd(8); for (let i = 0; i < 30; i++) { const y = ((r() * H - lt * 900) % H + H) % H; s += `<circle cx="${f1(r() * W)}" cy="${f1(y)}" r="${f1(3 + r() * 8)}" fill="none" stroke="#8AD8FF" stroke-width="2" opacity="0.6"/>`; } for (let i = 0; i < 6; i++) { const x = (i * 350 + t * 60) % 2200 - 100, y = 300 + (i * 137) % 600; s += `<path d="M${f1(x)},${f1(y)} q30,-18 60,0 q-30,18 -60,0 l-20,-12 v24Z" fill="#E8A83A" opacity="0.8"/>`; } s += flyer('h', 'super', 'neutral', 960, lerp(250, 760, k), 0.62, 172, t, { pose: 'fly2' }) + `<path d="M0,1080 Q960,${f1(1180 - k * 200)} 1920,1080Z" fill="#14202A"/>`; return s; }
    case 'jet': { s += `<rect width="${W}" height="${H}" fill="url(#skyD)"/>` + cloudsFast(t, 9, 100, 900, 1400, 0.9, 0.8); const jx = lerp(1200, 300, k); s += `<g transform="translate(${f1(jx)},${f1(620 + Math.sin(t * 3) * 10)}) scale(0.9)"><path d="M-240,0 L-140,-24 L180,-20 L260,0 L180,16 L-140,20Z" fill="#8A929E" stroke="${OL}" stroke-width="5"/><path d="M-40,-18 L-140,-120 L-80,-120 L60,-18Z M-40,14 L-140,90 L-80,90 L60,14Z M-200,-14 L-250,-80 L-210,-80 L-160,-14Z" fill="#6A727E" stroke="${OL}" stroke-width="4"/><path d="M120,-20 Q160,-34 190,-10Z" fill="#2A3A5A"/><path d="M-250,0 L${f1(-360 - Math.sin(t * 30) * 20)},0" stroke="#FFB45A" stroke-width="18" stroke-linecap="round"/></g>`; s += flyer('h', 'super', 'smirk', lerp(500, 1450, k), 420 + bob, 0.5, 84, t); if (k > 0.45) s += `<ellipse cx="${f1(lerp(500, 1450, k) - 120)}" cy="420" rx="${f1(60 + (k - 0.45) * 400)}" ry="${f1(140 + (k - 0.45) * 300)}" fill="none" stroke="#fff" stroke-width="10" opacity="${f1(clamp(1 - (k - 0.45) * 2))}"/>`; return s + speedLines(t, 16, '#fff', 0.5); }
    case 'space': { s += rect(0, 0, W, H, '#03040C') + stars(t, 220, 13, 1080) + earth(960, lerp(1700, 2300, k), 1150, t) + `<circle cx="1700" cy="160" r="40" fill="#FFF6D8"/><circle cx="1700" cy="160" r="160" fill="url(#sunYG)" opacity="0.6"/>`; s += flyer('h', 'super', 'smile', 960, lerp(700, 420, k), 0.5, 10, t, { pose: 'fly2' }); return s; }
    case 'lois': { s += metroSky(t, sh, true) + `<g transform="translate(${f1(-((t * 120) % 1920))},0)">${decoCity(61, 1080, 300, 700, '#1E2440', '#FFD66B', t, 1, 1)}<g transform="translate(1920,0)">${decoCity(61, 1080, 300, 700, '#1E2440', '#FFD66B', t, 1, 1)}</g></g>`; const x = 900 + Math.sin(t * 0.5) * 80; s += flyer('o', '', 'happy', x - 40, 600 + bob, 0.52, 62, t, { seed: 4 }) + flyer('h', 'super', 'smile', x + 80, 470 + bob, 0.55, 76, t); return s; }
    case 'chase': { s += metroSky(t, sh, false) + `<g transform="translate(${f1(-((t * 900) % 1920))},0)">${decoCity(67, 1080, 400, 900, '#9AA8C0', '#D8E4F0', t, 0, 1.3)}<g transform="translate(1920,0)">${decoCity(67, 1080, 400, 900, '#9AA8C0', '#D8E4F0', t, 0, 1.3)}</g></g>` + rect(0, 0, W, H, '#1A1020', 'opacity="0.2"'); s += flyer('z', 'gen', 'angry', 1300 + Math.sin(t * 3) * 30, 420 + Math.cos(t * 2) * 30, 0.5, 80, t) + flyer('h', 'super', 'angry', 700 + Math.sin(t * 2.5) * 40, 560 + bob, 0.52, 80, t); for (let i = 0; i < 14; i++) { const ph = (t * 1.5 + i / 14) % 1; s += `<path d="M${f1(1100 - ph * 1100)},${f1(300 + (i * 61) % 500)} l14,-8 l6,14Z" fill="#BFE0F0" stroke="${OL}" stroke-width="2" opacity="${f1(1 - ph)}"/>`; } return s + speedLines(t, 14, '#fff', 0.45); }
    case 'city': { const night = sh.flags.includes('night'); s += metroSky(t, sh, night) + `<g transform="translate(${f1(-((t * 300) % 1920))},0)">${decoCity(61, 1080, 260, 620, night ? '#1E2440' : '#9AA8C0', night ? '#FFD66B' : '#D8E4F0', t, night, 1)}<g transform="translate(1920,0)">${decoCity(61, 1080, 260, 620, night ? '#1E2440' : '#9AA8C0', night ? '#FFD66B' : '#D8E4F0', t, night, 1)}</g></g>`; s += planetTower(lerp(1500, 1100, k), 1080, 0.9, night); s += flyer('h', 'super', sh.sec === 18 ? 'angry' : 'smile', lerp(400, 1300, k), lerp(700, 360, k) + bob, 0.55, sh.sec === 18 ? 60 : 78, t); return s + speedLines(t, 10, '#fff', 0.35); }
    case 'sunrise': { s += `<rect width="${W}" height="${H}" fill="url(#skySun)"/>` + sunY(1500, 820, 110) + cloudsFast(t, 4, 300, 760, 200, 1.2, 0.7) + `<path d="M0,900 Q960,860 1920,900 V1080 H0Z" fill="#C89A5A"/>` + `<g transform="translate(400,900) scale(0.5)">${barnB(0, 0, 1)}</g>`; s += flyer('h', 'super', 'smile', lerp(600, 1250, k), lerp(760, 460, k) + bob, 0.55, 60, t); return s; }
    default: s += `<rect width="${W}" height="${H}" fill="url(#skyD)"/>` + cloudsFast(t, 2, 60, 1000, 900, 1.3, 0.9); s += flyer('h', 'super', 'smile', 900, 520 + bob, 0.66, 82, t); s += cloudsFast(t + 3, 5, 700, 1100, 1500, 1.8, 0.95); return s + speedLines(t, 14, '#fff', 0.5);
  }
};
UI.plane = (sh, t, lt) => {
  const kind = sh.args[0] || (sh.flags.includes('fire') ? 'fire' : 'fly'), d = lt0(sh), k = clamp(lt / d);
  let s = `<rect width="${W}" height="${H}" fill="url(#skyD)"/>`;
  if (kind === 'fly') { s += cloudsFast(t, 5, 100, 1000, 300, 1.2, 0.85) + airliner(960 + Math.sin(t) * 20, 520, 1.15, -2, { t }); s += `<g transform="translate(1540,250)"><circle r="150" fill="#fff" stroke="${OL}" stroke-width="6"/><clipPath id="lw"><circle r="140"/></clipPath><g clip-path="url(#lw)"><rect x="-150" y="-150" width="300" height="300" fill="#C8D4E4"/><g transform="translate(0,520) scale(0.75)">${person('o', 'smirk', 'point', '', { t, seed: 2, k: 0.75, dir: -1, talk: 1 })}</g></g><circle cx="-60" cy="-150" r="0"/></g>`; return s; }
  if (kind === 'fire') { s += cloudsFast(t, 5, 100, 1000, 300, 1.2, 0.85) + airliner(960, 520 + Math.sin(t * 9) * 8, 1.15, -2 + Math.sin(t * 7) * 2, { t, fire: 1 }); if (lt < 0.6) s += burst(760, 610, 160 * (1 + lt), '#FFB45A', 4); return s; }
  if (kind === 'fall') { s += decoCity(61, 1080, 300, 640, '#9AA8C0', '#D8E4F0', t, 0, 1) + rect(0, 0, W, H, '#C82020', `opacity="${f1(0.12 + 0.1 * Math.sin(t * 10))}"`); s += airliner(lerp(700, 1100, k), lerp(240, 520, k), lerp(0.7, 1.1, k), 28, { t, fire: 1 }); return s; }
  // catch: держит нос самолёта и опускает на стадион
  s += `<rect width="${W}" height="${H}" fill="url(#skyD)"/>` + cloudD(300, 180, 1) + `<g transform="translate(0,${f1(lerp(160, 0, k))})"><path d="M0,1080 V880 Q960,760 1920,880 V1080Z" fill="#7AA85A"/><ellipse cx="960" cy="980" rx="700" ry="120" fill="#8A929E" stroke="${OL}" stroke-width="5"/><ellipse cx="960" cy="980" rx="560" ry="80" fill="#5AA84A" stroke="#F4F4F4" stroke-width="5"/></g>`;
  const wob = Math.sin(t * 9) * 3;
  s += airliner(620, 440 + wob, 1.1, lerp(14, 4, k), { t, fire: lerp(1, 0, k) > 0.5 ? 1 : 0 });
  s += `<g transform="translate(1250,${f1(640 + wob)}) rotate(-8) scale(0.62)">${person('h', 'angry', 'lift', 'super', { t, seed: 1, k: 0.62 })}</g>` + [...Array(5)].map((_, i) => `<path d="M${1180 + i * 30},${f1(450 + wob)} l-14,-26" stroke="#fff" stroke-width="5" opacity="${f1(0.5 + 0.5 * Math.sin(t * 12 + i))}"/>`).join('');
  return s;
};
UI.stone = (sh, t, lt) => {
  if (sh.args[0] === 'meteor') { let s = `<rect width="${W}" height="${H}" fill="url(#skyN)"/>` + stars(t, 120, 41) + `<path d="M0,820 Q960,760 1920,820 V1080 H0Z" fill="#1E2A1E"/>` + wheat(830, 1080, '#2E3A22', '#1E2A16', t, 5); for (let i = 0; i < 7; i++) { const ph = (lt * 0.55 + i / 7) % 1, x0 = 300 + i * 230; s += `<path d="M${f1(x0 + ph * 500)},${f1(-100 + ph * 900)} L${f1(x0 + ph * 500 - 260)},${f1(-100 + ph * 900 - 400)}" stroke="#7CFF6A" stroke-width="${8 + (i % 3) * 4}" opacity="0.6" stroke-linecap="round"/><circle cx="${f1(x0 + ph * 500)}" cy="${f1(-100 + ph * 900)}" r="${10 + (i % 3) * 5}" fill="#C8FFB0"/>`; } return s; }
  const p = 0.6 + 0.4 * Math.sin(t * 3.2);
  let s = rect(0, 0, W, H, '#0A120C') + `<circle cx="960" cy="560" r="${f1(560 + p * 60)}" fill="url(#greenG)"/>`;
  s += `<path d="M560,900 Q960,760 1360,900 L1400,1080 H520Z" fill="#2A2E30" stroke="${OL}" stroke-width="5"/>` + crystalCluster(960, 860, 1.25, '#5AE04A', 4).replace(/fill="#5AE04A"/g, 'fill="#5AE04A" fill-opacity="0.95"');
  for (let i = 0; i < 18; i++) { const ph = (t * 0.4 + i / 18) % 1; s += `<circle cx="${f1(960 + Math.sin(i * 2.3) * 360 * ph)}" cy="${f1(800 - ph * 600)}" r="${f1(3 + (i % 4))}" fill="#C8FFB0" opacity="${f1(1 - ph)}"/>`; }
  return s + `<rect width="${W}" height="${H}" fill="url(#vigG)"/>`;
};
UI.powers = (sh, t, lt) => {
  let s = rect(0, 0, W, H, '#14204A') + [...Array(30)].map((_, i) => `<path d="M960,540 L${f1(960 + Math.cos(i * 0.21) * 1500)},${f1(540 + Math.sin(i * 0.21) * 1500)}" stroke="#1E2E64" stroke-width="40"/>`).join('');
  const panels = [['ӨРТ', 0], ['ТОНАУ', 1], ['КӨПІР', 2]];
  panels.forEach(([cap, i]) => {
    const tin = i * 0.6, k = ease.outBack(clamp((lt - tin) / 0.35)); if (k <= 0) return;
    const x = 340 + i * 620, rot = (i - 1) * 3;
    let inner = '';
    if (i === 0) inner = `<rect x="-280" y="-340" width="560" height="680" fill="#3A2A2A"/>${[...Array(3)].map((_, j) => `<rect x="${-220 + j * 160}" y="-200" width="100" height="140" fill="#FFB45A"/>`).join('')}${fireFx(-120, 40, 1.2, t, 1)}${fireFx(140, 40, 1.4, t, 2)}${flyer('h', 'super', 'smile', 0, -120, 0.3, 30, t, { pose: 'cradle' })}`;
    else if (i === 1) inner = `<rect x="-280" y="-340" width="560" height="680" fill="#2A3A5A"/><rect x="-280" y="140" width="560" height="200" fill="#4A4E58"/><g transform="translate(-40,300) scale(0.48)">${person('h', 'smirk', 'up', 'super', { t, seed: 1, k: 0.48 })}</g><g transform="translate(-160,${f1(120 + Math.sin(t * 4) * 6)}) scale(0.38) rotate(-10)">${person('b', 'shock', 'up', '', { t, seed: 1, k: 0.38 })}</g><g transform="translate(90,${f1(110 + Math.cos(t * 4) * 6)}) scale(0.38) rotate(10)">${person('b', 'shock', 'up', '', { t, seed: 2, k: 0.38 })}</g>`;
    else inner = `<rect x="-280" y="-340" width="560" height="680" fill="#5FA4E6"/><rect x="-280" y="60" width="560" height="280" fill="#2E7AB8"/><path d="M-280,-40 H-40 L40,-10 H280" stroke="#5A5E6A" stroke-width="30"/><path d="M-200,-40 V60 M200,-10 V60" stroke="#4A4E5A" stroke-width="20"/><g transform="translate(0,${f1(160 + Math.sin(t * 6) * 3)}) scale(0.4)">${person('h', 'angry', 'lift', 'super', { t, seed: 3, k: 0.4 })}</g>`;
    s += `<g transform="translate(${x},${f1(560 + (1 - k) * 700)}) rotate(${rot})"><rect x="-296" y="-356" width="592" height="712" fill="#fff" stroke="${OL}" stroke-width="7"/><clipPath id="pw${i}"><rect x="-280" y="-340" width="560" height="680"/></clipPath><g clip-path="url(#pw${i})">${inner}</g><rect x="-150" y="250" width="300" height="74" rx="10" fill="${YEL}" stroke="${OL}" stroke-width="5"/>${T(0, 304, cap, { size: 48, fam: 'Oswald', wt: 700, fill: '#14204A', ls: 4 })}</g>`;
  });
  return s;
};
UI.fight = (sh, t, lt) => {
  const c = sh.chars[0] || ['z', 'angry', '', 'gen'], opp = c[0], oOut = c[3] || '', mine = opp === 'd' ? 'torn' : 'super';
  const big = sh.flags.includes('flash');
  let s = rect(0, 0, W, H, opp === 'd' ? '#5A1E1E' : '#1E3A8A');
  for (let i = 0; i < 36; i++) { const a = i * Math.PI / 18; s += `<path d="M1100,540 L${f1(1100 + Math.cos(a) * 1600)},${f1(540 + Math.sin(a) * 1600)} L${f1(1100 + Math.cos(a + 0.08) * 1600)},${f1(540 + Math.sin(a + 0.08) * 1600)}Z" fill="${i % 2 ? (opp === 'd' ? '#C8402A' : '#3A6AD8') : (opp === 'd' ? '#E8823A' : '#5A9AF2')}" opacity="0.55"/>`; }
  const hit = lt > 0.18, kb = hit ? ease.outCubic(clamp((lt - 0.18) / 0.5)) : 0;
  if (big) { // одновременный удар: оба бьют, вспышка
    s += `<g transform="translate(${f1(1260 + kb * 40)},1100) scale(1.15)">${person(opp, 'angry', 'punch', oOut, { t: Math.min(lt, 0.17), seed: 3, k: 1.1, gaze: -1, dir: -1 })}</g><g transform="translate(${f1(660 - kb * 40)},1100) scale(1.2)">${person('h', 'angry', 'punch', mine, { t: Math.min(lt, 0.17), seed: 1, k: 1.2, dir: 1 })}</g>`;
    if (hit) s += `<circle cx="960" cy="500" r="${f1(100 + kb * 1400)}" fill="#FFF8E0" opacity="${f1(1 - kb * 0.8)}"/>` + burst(960, 500, 200 * (1 + kb), '#FFF4C0', 9);
    return s;
  }
  s += `<g transform="translate(${f1(1320 + kb * 160)},1100) rotate(${f1(kb * 18)}) scale(1.2)">${person(opp, hit ? 'shock' : 'angry', '', oOut, { t, seed: 3, k: 1.2, gaze: -1, dir: -1 })}</g>`;
  s += `<g transform="translate(${f1(620 + Math.min(1, lt / 0.18) * 120)},1100) scale(1.2)">${person('h', 'angry', 'punch', mine, { t: Math.min(lt, 0.17), seed: 1, k: 1.2, dir: 1 })}</g>`;
  if (hit) s += burst(1140, 440, 120 * (1 + kb * 0.3), '#FFF4C0', 7);
  for (let i = 0; i < 10; i++) s += `<path d="M${-200 + ((lt * 2600 + i * 300) % 2400)},${100 + i * 90} h220" stroke="#fff" stroke-width="5" opacity="0.5"/>`;
  return s;
};
UI.card = (sh, t, lt) => {
  const txt = sh.args[0] || 'ҚИЯМЕТ';
  let s = rect(0, 0, W, H, '#1A0A0A') + `<circle cx="960" cy="560" r="700" fill="#8A1E1E" opacity="0.35"/>` + smokeFx(t, 10, 1100, '#2A1414', 0.6, 3);
  const k = ease.outCubic(clamp(lt / 1.2));
  s += `<g transform="translate(960,${f1(lerp(1500, 1180, k))}) scale(1.35)">${person('d', 'angry', '', '', { t, seed: 1, k: 1.35 })}</g>`;
  s += [...Array(8)].map((_, i) => `<path d="M${960 + (i - 4) * 120},1080 l${(i - 4) * 20},-${80 + (i % 3) * 60} l30,40 l20,-70" stroke="#FF8A2A" stroke-width="6" fill="none"/>`).join('');
  const k2 = ease.outBack(clamp((lt - 0.9) / 0.35));
  if (lt > 0.9) s += `<g transform="translate(960,200) scale(${f1(k2 * 100) / 100}) rotate(-3)"><rect x="-340" y="-90" width="680" height="160" fill="#14141A" stroke="#E8302A" stroke-width="8"/>${T(0, 40, txt, { size: 120, fam: 'Oswald', wt: 700, fill: '#E8302A', ls: 14 })}</g>`;
  return s + `<rect width="${W}" height="${H}" fill="url(#vig)"/>`;
};
UI.cape = (sh, t, lt) => {
  let s = `<rect width="${W}" height="${H}" fill="url(#skyRu)"/>` + smokeFx(t, 10, 900, '#3A3034', 0.5, 6);
  s += `<path d="M0,860 L300,700 L520,840 L760,640 L1000,820 L1300,680 L1600,800 L1920,720 V1080 H0Z" fill="#4A4448" stroke="${OL}" stroke-width="4"/>`;
  s += `<path d="M1180,1080 L1160,420 L1190,380 L1210,420 L1200,1080Z" fill="#6A6460" stroke="${OL}" stroke-width="4"/><path d="M1190,400 L1260,360" stroke="#6A6460" stroke-width="14"/>`;
  const w = t * 3; let d = `M1196,430`; for (let i = 1; i <= 10; i++) d += ` L${f1(1196 - i * 52)},${f1(430 + Math.sin(w - i * 0.6) * 22 * i / 6 + i * 6)}`; let d2 = ''; for (let i = 10; i >= 0; i--) d2 += ` L${f1(1196 - i * 52 + (i % 2) * 10)},${f1(650 + Math.sin(w - i * 0.6 + 0.5) * 30 * i / 6 + i * 6 - (i % 3) * 30)}`;
  s += `<path d="${d}${d2}Z" fill="#C8202F" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/><path d="M1180,470 L760,${f1(520 + Math.sin(w) * 20)}" stroke="#94141F" stroke-width="8" opacity="0.6"/>`;
  for (let i = 0; i < 20; i++) { const ph = (t * 0.2 + i / 20) % 1; s += `<circle cx="${f1((i * 97) % W)}" cy="${f1(ph * 1100)}" r="4" fill="#8A8480" opacity="${f1(0.8 * (1 - ph))}"/>`; }
  return s + `<rect width="${W}" height="${H}" fill="url(#vig)"/>`;
};
UI.sun = (sh, t, lt) => {
  const d = lt0(sh), k = clamp(lt / d), days = 1 + Math.floor(k * 40), cyc = (lt * 1.6) % 1;
  const a = Math.PI * (1 - cyc), sx = 960 + Math.cos(a) * 900, sy = 820 - Math.sin(a) * 620, dayK = Math.sin(a);
  let s = rect(0, 0, W, H, `rgb(${Math.round(lerp(20, 140, dayK))},${Math.round(lerp(30, 190, dayK))},${Math.round(lerp(70, 230, dayK))})`) + aurora(t, 0.5 * (1 - dayK)) + sunY(sx, sy, 60);
  s += `<path d="M0,760 L200,560 L380,700 L600,480 L800,700 L1100,520 L1400,700 L1600,560 L1920,700 V1080 H0Z" fill="#C8DCEC" stroke="${OL}" stroke-width="3"/>` + rect(0, 820, W, 260, '#E8F2FA');
  s += crystalCluster(960, 860, 1.6, 'url(#crysG)', 2) + `<circle cx="960" cy="600" r="${f1(260 + dayK * 80)}" fill="url(#sunYG)" opacity="${f1(0.3 + dayK * 0.4)}"/>`;
  const lab = k < 0.3 ? `${days} КҮН` : k < 0.65 ? `${Math.max(1, Math.floor(days / 7))} АПТА` : `${Math.max(2, Math.floor(days / 7))} АПТА`;
  s += `<g transform="translate(1600,150)"><rect x="-200" y="-60" width="400" height="110" rx="20" fill="#14204A" stroke="${YEL}" stroke-width="6"/>${T(0, 22, lab, { size: 64, fam: 'Oswald', wt: 700, fill: YEL, ls: 4 })}</g>`;
  return s;
};
UI.lineup = (sh, t, lt) => {
  let s = metroSky(t, sh, true) + decoCity(61, 900, 300, 640, '#1E2440', '#FFD66B', t, 1, 1) + rect(0, 900, W, 180, '#22262E') + rect(0, 0, W, H, '#0A0C18', 'opacity="0.35"');
  const wt = re => { const w = (sh.w || []).find(w => re.test(w[1].toLowerCase())); return w ? w[0] : null; };
  const L = [['cyborg', 'КИБОРГ', /киборг/], ['boy', 'ЖАСӨСПІРІМ', /жасөспірім/], ['eradic', 'ЖАЗАЛАУШЫ', /жазалаушы/], ['steel', 'ИНЖЕНЕР', /инженер/]];
  L.forEach(([o, lab, re], i) => {
    const tin = (wt(re) ?? i * 1.2) - 0.5, k = ease.outBack(clamp((lt - tin) / 0.35)); if (lt < tin) return;
    const x = 330 + i * 420;
    s += `<circle cx="${x}" cy="620" r="260" fill="#5AB4FF" opacity="${f1(0.15 * k)}"/><g transform="translate(${x},${f1(1000 + (1 - k) * 300)}) scale(0.95)">${person('h', o === 'boy' ? 'smirk' : 'angry', o === 'steel' ? '' : 'cross', o, { t, seed: i, k: 0.95 })}</g>`;
    if (o === 'steel') s += `<g transform="translate(${x + 90},${f1(800 + (1 - k) * 300)}) rotate(20)"><path d="M0,0 V200" stroke="#6A4A32" stroke-width="16"/><rect x="-50" y="-40" width="100" height="60" rx="8" fill="#8A929E" stroke="${OL}" stroke-width="5"/></g>`;
    s += `<g transform="translate(${x},180) scale(${f1(k * 100) / 100})"><rect x="-170" y="-50" width="340" height="80" rx="14" fill="#14204A" stroke="${YEL}" stroke-width="5"/>${T(0, 12, lab, { size: 40, fam: 'Oswald', wt: 700, fill: YEL, ls: 3 })}</g>`;
  });
  return s;
};
UI.photo = (sh, t, lt) => {
  let s = rect(0, 0, W, H, '#5A3A24') + `<circle cx="960" cy="400" r="700" fill="url(#lampG)" opacity="0.6"/>`;
  const z = 1 + 0.04 * clamp(lt / 4);
  let inner = `<g transform="translate(0,-40) scale(0.55) translate(-960,-560)">${farmSky(0, sh, 'day')}${barnB(400, 760, 1)}${farmHouse(1500, 760, 0.9, 0)}${wheat(760, 1300, '#E2C05A', '#B8963A', 0)}</g>`;
  inner += `<g transform="translate(-210,330) scale(0.62)">${person('n', 'smile', '', '', { t: 0, seed: 1, k: 0.6 })}</g><g transform="translate(210,330) scale(0.62)">${person('m', 'happy', '', '', { t: 0, seed: 2, k: 0.6 })}</g><g transform="translate(0,330) scale(0.62)">${person('h', 'happy', '', 'kid', { t: 0, seed: 3, k: 0.6 })}</g>`;
  s += `<g transform="translate(960,520) scale(${f1(z * 1000) / 1000}) rotate(-2)"><rect x="-560" y="-400" width="1120" height="800" fill="#F6F0E0" stroke="${OL}" stroke-width="5"/><clipPath id="phClip"><rect x="-520" y="-360" width="1040" height="680"/></clipPath><g clip-path="url(#phClip)"><g filter="url(#gS)">${inner}</g></g><rect x="-520" y="-360" width="1040" height="680" fill="none" stroke="#5A4A3A" stroke-width="3"/><text x="0" y="375" text-anchor="middle" font-family="Montserrat" font-weight="800" font-style="italic" font-size="40" fill="#3A2A20">Канзас. Біздің ферма.</text></g>`;
  return s;
};
const PINS = { 'КАНЗАС': [38.5, -98] };
function globe(cx, cy, R, lon0, lat0, pins) {
  const dd = Math.PI / 180, sl0 = Math.sin(lat0 * dd), cl0 = Math.cos(lat0 * dd);
  const proj = (la, lo) => { const a = la * dd, b = (lo - lon0) * dd, x = Math.cos(a) * Math.sin(b), y = cl0 * Math.sin(a) - sl0 * Math.cos(a) * Math.cos(b), z = sl0 * Math.sin(a) + cl0 * Math.cos(a) * Math.cos(b); if (z < 0) { const m = Math.hypot(x, y) || 1; return [cx + R * x / m, cy - R * y / m, z]; } return [cx + R * x, cy - R * y, z]; };
  let s = `<circle cx="${cx}" cy="${cy}" r="${R * 1.1}" fill="#5AB4FF" opacity="0.12"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="#1E4A8A" stroke="${OL}" stroke-width="6"/><clipPath id="glc"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath><g clip-path="url(#glc)">`;
  for (const poly of window.BM_LAND) { const pts = []; for (let i = 0; i < poly.length; i++) { const [a1, b1] = poly[i], [a2, b2] = poly[(i + 1) % poly.length]; for (let k = 0; k < 4; k++) pts.push(proj(a1 + (a2 - a1) * k / 4, b1 + (b2 - b1) * k / 4)); } if (pts.every(p => p[2] < 0)) continue; s += `<path d="M${pts.map(p => f1(p[0]) + ',' + f1(p[1])).join(' L')}Z" fill="#5A9A5A" stroke="#2E5A3A" stroke-width="3" stroke-linejoin="round"/>`; }
  s += `</g><circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#vig)" opacity="0.8"/>`;
  for (const [name, show] of pins) { const [la, lo] = PINS[name], p = proj(la, lo); if (p[2] > 0 && show) s += `<g transform="translate(${f1(p[0])},${f1(p[1])})"><path d="M0,0 C-24,-34 -26,-60 0,-64 C26,-60 24,-34 0,0Z" fill="#E8302A" stroke="${OL}" stroke-width="4"/><circle cy="-44" r="9" fill="#fff"/></g>`; }
  return s;
}
UI.globe = (sh, t, lt) => {
  const name = sh.args[0] || 'КАНЗАС';
  const k = ease.outCubic(clamp(lt / 1.2));
  let s = rect(0, 0, W, H, '#0A1030') + stars(t, 120, 5, 1080);
  s += globe(960, 560, 430, lerp(20, PINS[name][1], k), lerp(10, PINS[name][0] * 0.6, k), [[name, k > 0.9]]);
  s += pod(lerp(300, 900, k), lerp(120, 480, k), lerp(0.4, 0.15, k), { t, trail: '#FFB45A', rot: 40 });
  const kk = ease.outBack(clamp((lt - 1.0) / 0.3));
  if (lt > 1.0) s += `<g transform="translate(960,140) scale(${f1(kk * 100) / 100})"><rect x="-260" y="-60" width="520" height="100" rx="50" fill="#E8302A" stroke="${OL}" stroke-width="6"/>${T(0, 12, name, { size: 60, fam: 'Oswald', wt: 700, fill: '#fff', ls: 4 })}</g>`;
  return s;
};
UI.paper = (sh, t, lt) => {
  const txt = sh.args[0] || '';
  let s = rect(0, 0, W, H, '#14141C') + `<circle cx="960" cy="540" r="900" fill="url(#lampG)" opacity="0.4"/>`;
  const k = ease.outCubic(clamp(lt / 0.55)), rot = lerp(540, -3, k), sc = lerp(0.1, 1, k);
  let p = `<rect x="-600" y="-420" width="1200" height="840" fill="#F2EEE2" stroke="${OL}" stroke-width="5"/>${T(0, -330, 'ПЛАНЕТА', { size: 92, fam: 'Oswald', wt: 700, fill: '#1A1A20', ls: 12 })}<path d="M-560,-300 H560 M-560,-292 H560" stroke="#1A1A20" stroke-width="4"/>`;
  p += T(0, -170, txt, { size: 150, fam: 'Oswald', wt: 700, fill: '#1A1A20', ls: 10 }) + T(-540, -110, 'Лоис Лейн', { size: 34, wt: 800, fill: '#5A5A66', anc: 'start', it: 1 });
  p += `<rect x="-540" y="-80" width="600" height="460" fill="#9FC8EC" stroke="${OL}" stroke-width="3"/><clipPath id="ppc"><rect x="-540" y="-80" width="600" height="460"/></clipPath><g clip-path="url(#ppc)" filter="url(#gS)">${cloudD(-400, 0, 0.8)}${flyer('h', 'super', 'smile', -240, 150, 0.4, 70, 0)}</g>`;
  for (let i = 0; i < 10; i++) p += `<path d="M100,${-60 + i * 44} H560" stroke="#8A867A" stroke-width="10"/>`;
  s += `<g transform="translate(960,540) rotate(${f1(rot)}) scale(${f1(sc * 1000) / 1000})">${p}</g>`;
  return s;
};
UI.news = (sh, t, lt) => {
  const txt = sh.args[0] || '';
  let s = rect(0, 0, W, H, '#0E1A3A') + [...Array(10)].map((_, i) => `<rect x="${i * 200}" y="${200 + (i % 3) * 60}" width="140" height="600" fill="#16285A" opacity="0.6"/>`).join('');
  s += `<g transform="translate(1040,440)">${box(-520, -330, 1040, 600, '#08101E', 'rx="12"')}`;
  let art = '';
  if (/АСПАН/.test(txt)) art = `<rect x="-500" y="-310" width="1000" height="560" fill="#7AB4E6"/>${decoCity(61, 1080, 260, 560, '#8A98B4', '#D8E4F0', t, 0, 1).replace(/^/, '<g transform="translate(-960,-820) scale(1)">') + '</g>'}<g filter="url(#blur4)">${flyer('h', 'super', 'smile', 40 + Math.sin(t) * 30, -120, 0.28, 70, t)}</g>${T(380, -230, '?', { size: 140, fill: '#E8302A', stroke: OL, sw: 8 })}`;
  else if (/ЛЕКС/.test(txt)) art = `<rect x="-500" y="-310" width="1000" height="560" fill="#3E3456"/><g transform="translate(0,640) scale(1.2)">${person('x', 'angry', 'point', '', { t, seed: 1, k: 1.2, dir: 1, talk: 1 })}</g><rect x="-120" y="150" width="240" height="100" fill="#2A2A34" stroke="${OL}" stroke-width="4"/>`;
  else if (/ҮНДЕУ/.test(txt)) art = `<rect x="-500" y="-310" width="1000" height="560" fill="#14161E"/><g transform="translate(0,820) scale(1.7)">${person('z', 'angry', '', 'gen', { t, seed: 1, k: 1.7, talk: 1 })}</g>${[...Array(16)].map((_, i) => `<rect x="-500" y="${-310 + ((i * 47 + t * 400) % 560)}" width="1000" height="${2 + (i % 3) * 3}" fill="#7CFF8A" opacity="0.15"/>`).join('')}`;
  else if (/ТӨРТ/.test(txt)) art = `<rect x="-500" y="-310" width="1000" height="560" fill="#2A3A6A"/>${['cyborg', 'boy', 'eradic', 'steel'].map((o, i) => `<g transform="translate(${-360 + i * 240},300) scale(0.45)" filter="url(#gN)">${person('h', 'angry', '', o, { t, seed: i, k: 0.45 })}</g>`).join('')}${T(0, -200, '?', { size: 140, fill: YEL, stroke: OL, sw: 8 })}`;
  s += `<clipPath id="nwc"><rect x="-500" y="-310" width="1000" height="560"/></clipPath><g clip-path="url(#nwc)"><rect x="-500" y="-310" width="1000" height="560" fill="#2A3A6A"/>${art}</g></g>`;
  s += `<rect x="0" y="770" width="${W}" height="180" fill="#fff"/><rect x="0" y="770" width="430" height="180" fill="#D9242B"/>${T(215, 840, 'ШҰҒЫЛ', { size: 50, fam: 'Oswald', wt: 700, fill: '#fff' })}${T(215, 905, 'ЖАҢАЛЫҚ', { size: 50, fam: 'Oswald', wt: 700, fill: '#fff' })}`;
  const ln = wrap(txt, 30); s += lines(470, 875 - (ln.length - 1) * 28, ln, 56, 1.05, { wt: 900, fill: '#141420', anc: 'start' });
  s += `<rect x="0" y="950" width="${W}" height="64" fill="#0A0E20"/>` + T(1920 - ((lt * 240) % 3000), 994, 'МЕТРО-24 · МЕТРОПОЛИС · АСПАНҒА ҚАРАҢЫЗ · ЖАҢАЛЫҚТАР ТӘУЛІК БОЙЫ', { size: 32, wt: 700, fill: '#fff', anc: 'start' });
  s += `<g transform="translate(1600,90)"><rect x="-10" y="-40" width="230" height="60" rx="8" fill="#D9242B"/>${T(105, 4, 'МЕТРО-24', { size: 36, wt: 900, fill: '#fff' })}<circle cx="250" cy="-10" r="12" fill="#D9242B" opacity="${(lt * 2) % 1 < 0.5 ? 1 : 0.2}"/></g>`;
  return s;
};
UI.endcard = (sh, t, lt) => {
  const rt = t - sh.run0, q = sh.args[0] || '';
  let s = `<rect width="${W}" height="${H}" fill="url(#skyDusk)"/>` + `<circle cx="960" cy="760" r="150" fill="#FFD08A" opacity="0.9"/>` + decoCity(61, 1080, 260, 600, '#2A2450', '#FFD66B', t, 1, 1) + `<rect width="${W}" height="${H}" fill="#05060E" opacity="0.2"/>`;
  const k1 = ease.outBack(clamp(rt / 0.4));
  s += `<g transform="translate(960,150) scale(${f1(lerp(0.3, 1, k1) * 100) / 100})">${T(0, 30, q, { size: 96, fam: 'Oswald', wt: 700, fill: YEL, stroke: OL, sw: 12, ls: 2 })}</g>`;
  s += `<g transform="translate(960,1080) scale(1.05)">${person('h', rt > 3 ? 'smile' : 'smirk', rt > 3 ? 'think' : 'cross', 'super', { t, seed: 1, k: 1, dir: 1, gaze: 0 })}</g>`;
  const chip = (x, txt, col, tin, icon) => { if (rt < tin) return ''; const k = ease.outBack(clamp((rt - tin) / 0.25)), cw = Math.max(380, txt.length * 44 + 140); return `<g transform="translate(${x},440) scale(${f1(lerp(0.3, 1, k) * 100) / 100}) rotate(${x < 960 ? -4 : 4})"><rect x="${-cw / 2}" y="-70" width="${cw}" height="140" rx="70" fill="${col}" stroke="${OL}" stroke-width="7"/>${icon(-cw / 2 + 70)}${T(30, 24, txt, { size: 56, wt: 900, fill: '#fff', stroke: OL, sw: 6 })}</g>`; };
  s += chip(380, 'ҰШУ', '#2E62BE', 0.9, x => `<path d="M${x - 30},10 L${x + 30},-20 L${x + 10},20 Z" fill="#fff" stroke="${OL}" stroke-width="4"/>`) + chip(1540, 'РЕНТГЕН КӨЗ', '#C8202F', 1.7, x => `<ellipse cx="${x}" cy="0" rx="36" ry="22" fill="#fff" stroke="${OL}" stroke-width="4"/><circle cx="${x}" cy="0" r="12" fill="#5AB4FF" stroke="${OL}" stroke-width="3"/>`);
  s += T(960, 460, 'НЕМЕСЕ', { size: 50, wt: 900, fill: '#fff', stroke: OL, sw: 6, op: rt > 1.7 ? 1 : 0 });
  if (rt > 3.2) s += popWord('КОММЕНТКЕ ЖАЗ!', t, sh.run0 + 3.2, 960, 720, 62, -4);
  if (rt > 4.5) { const k = ease.outBack(clamp((rt - 4.5) / 0.25)); s += `<g transform="translate(1610,930) scale(${f1(lerp(0.3, 1, k) * 100) / 100})"><rect x="-280" y="-54" width="560" height="108" rx="20" fill="#E8302A" stroke="${OL}" stroke-width="6"/>${T(0, 17, 'АРНАҒА ЖАЗЫЛ', { size: 46, wt: 900, fill: '#fff' })}</g>`; }
  return s;
};
// ===== превью: слева — капсула с младенцем в ночном поле, справа — Супермен в полёте; «КЕЛІМСЕК → БАТЫР» =====
UI.thumb = (sh, t, lt) => {
  let s = `<clipPath id="thL"><path d="M0,0 L1010,0 L870,1080 L0,1080Z"/></clipPath><g clip-path="url(#thL)"><rect width="${W}" height="${H}" fill="url(#skyN)"/>${stars(0.5, 120, 31)}${Wd.corn(700, 980, '#3A5A2E', '#2E4A26', 0.5, 7)}<circle cx="470" cy="760" r="420" fill="url(#fireG)"/>${pod(470, 720, 1.6, { t: 0.5, open: 1, glow: 1, rot: -12 })}</g>`;
  s += `<clipPath id="thR"><path d="M1010,0 L1920,0 L1920,1080 L870,1080Z"/></clipPath><g clip-path="url(#thR)"><rect width="${W}" height="${H}" fill="url(#skySun)"/>${sunY(1500, 760, 100)}${decoCity(61, 1080, 300, 700, '#5A6A8A', '#FFE8B0', 0.5, 0, 1)}`;
  const sp = castSpec('h', 'super', 0, {}), S = 2.9, hc = sp.leg + sp.torso + sp.neck + sp.ry * 0.82;
  s += `<g transform="translate(1440,${f1(520 + hc * S)}) scale(${S})">${person('h', 'smirk', 'cross', 'super', { t: 0.3, seed: 1, k: S, gaze: -0.4, dir: -1 })}</g></g>`;
  s += `<path d="M1010,0 L870,1080" stroke="#FFD23C" stroke-width="30"/><path d="M1010,0 L870,1080" stroke="${OL}" stroke-width="7" transform="translate(-20,0)"/><path d="M1010,0 L870,1080" stroke="${OL}" stroke-width="7" transform="translate(20,0)"/>`;
  s += `<rect width="${W}" height="${H}" fill="url(#vig)" opacity="0.7"/>`;
  s += `<g transform="translate(450,170) rotate(-4)">${T(0, 0, 'КЕЛІМСЕК', { size: 150, fam: 'Montserrat', wt: 900, fill: '#FFFFFF', stroke: OL, sw: 24 })}</g>`;
  s += `<g transform="translate(1480,1010) rotate(-4)">${T(0, 0, 'БАТЫР', { size: 190, fam: 'Montserrat', wt: 900, fill: '#FFE24A', stroke: OL, sw: 26 })}</g>`;
  s += `<g transform="translate(940,560)"><circle r="92" fill="#E8302A" stroke="#fff" stroke-width="10"/><path d="M-40,0 H30 M5,-34 L40,0 L5,34" stroke="#fff" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g>`;
  s += `<g transform="translate(330,960) rotate(5)"><rect x="-200" y="-68" width="400" height="126" rx="20" fill="#E8302A" stroke="#fff" stroke-width="9"/>${T(0, 26, '0 ЖАС', { size: 92, fam: 'Oswald', wt: 700, fill: '#fff', stroke: OL, sw: 5 })}</g>`;
  return s;
};

// ===== сборка кадра =====
let cache = { i: -1 };
function shotAt(t) { const S = TL.shots; if (cache.i >= 0 && S[cache.i].t0 <= t && t < S[cache.i].t1) return S[cache.i]; let lo = 0, hi = S.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (S[m].t0 <= t) lo = m; else hi = m - 1; } cache.i = lo; return S[lo]; }
window.renderFrame = function (t) {
  const sh = shotAt(t), lt = t - sh.t0, flags = sh.flags || [];
  let body = UI[sh.scene] ? UI[sh.scene](sh, t, lt) : sh.scene === 'hero' ? heroClose(sh, t, lt) : locationShot(sh, t, lt);
  if (flags.includes('shake') && lt < 0.9) { const a = 24 * (1 - lt / 0.9), dx = Math.sin(lt * 87) * a, dy = Math.cos(lt * 71) * a * 0.7; body = `<g transform="translate(960,540) scale(1.05) translate(${f1(-960 + dx)},${f1(-540 + dy)})">${body}</g>`; }
  if (flags.includes('rain') && !['title'].includes(sh.scene)) body += rainFx(t, sh.scene === 'hero' ? 0.7 : 1);
  if (flags.includes('snow')) body += snowFx(t);
  if (!['title', 'black', 'news', 'paper', 'endcard', 'fight', 'thumb', 'powers', 'stone', 'card', 'cape'].includes(sh.scene)) body += `<rect width="${W}" height="${H}" fill="url(#vig)"/>`;
  if (flags.includes('flash') && sh.scene !== 'black' && sh.scene !== 'fight' && lt < 0.35) body += `<rect width="${W}" height="${H}" fill="#FFF8E6" opacity="${f1(0.9 * (1 - lt / 0.35))}"/>`;
  body += pop(sh, t);
  const cta = TL.cfg && TL.cfg.cta; if (cta != null && sh.sec === cta) body += ctaOverlay(t, t - (TL.sections[cta] ? TL.sections[cta].off : sh.t0));
  body += badge(sh) + subs(sh, t);
  const fadeIn = clamp(t / 0.3), fadeOut = clamp((t - (TL.duration - 0.8)) / 0.8);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${DEFS}${body}${fadeIn < 1 ? `<rect width="${W}" height="${H}" fill="#000" opacity="${f1(1 - fadeIn)}"/>` : ''}${fadeOut > 0 ? `<rect width="${W}" height="${H}" fill="#000" opacity="${f1(fadeOut)}"/>` : ''}</svg>`;
};
})();
