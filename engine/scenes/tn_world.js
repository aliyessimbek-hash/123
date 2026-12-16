// Локации «Танос»: Титан (гүлденген / кеңес / қирандылар), кеме-тақ залы, Зен-Уобери, Ксандар, асгард кемесі,
// Ноуэр, Вормир, Ваканда, бақ-планета, ғарыш. Загружается ПОСЛЕ hk_world.js: дополняет window.SMW.BG и DEFS.
(function () {
const B = window.SM, Wd = window.SMW, { W, H, OL, f1, rnd, T, clamp, lerp, ease } = B;
const { BG, stars, cloudD, rect, tree, smokeFx, fireFx, skyline } = Wd;
const SW = 3;
Wd.DEFS = Wd.DEFS.replace('</defs>', `
 <linearGradient id="skyTi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6A7AC8"/><stop offset="0.6" stop-color="#C8B0E0"/><stop offset="1" stop-color="#F6E0D0"/></linearGradient>
 <linearGradient id="skyTiD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1E1A4A"/><stop offset="0.55" stop-color="#8A4A8A"/><stop offset="1" stop-color="#F29A6A"/></linearGradient>
 <linearGradient id="skyDead" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A0E14"/><stop offset="0.6" stop-color="#8A2A22"/><stop offset="1" stop-color="#D8703A"/></linearGradient>
 <linearGradient id="skyZeh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A8A9A"/><stop offset="0.7" stop-color="#A8E0C8"/><stop offset="1" stop-color="#E8F4D0"/></linearGradient>
 <linearGradient id="skyXan" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A6AC8"/><stop offset="0.7" stop-color="#A8D0F0"/><stop offset="1" stop-color="#F0F4FA"/></linearGradient>
 <linearGradient id="skyBurn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A1A22"/><stop offset="0.6" stop-color="#8A3A2A"/><stop offset="1" stop-color="#E8823A"/></linearGradient>
 <linearGradient id="skyVor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14103A"/><stop offset="0.55" stop-color="#3A3478"/><stop offset="1" stop-color="#8A78B8"/></linearGradient>
 <linearGradient id="skyWak" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4A8AD0"/><stop offset="0.7" stop-color="#B8DCEA"/><stop offset="1" stop-color="#F6E8C0"/></linearGradient>
 <linearGradient id="skyWakD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A2A4A"/><stop offset="0.6" stop-color="#B86A4A"/><stop offset="1" stop-color="#F2B46A"/></linearGradient>
 <linearGradient id="skyGar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4A6AB0"/><stop offset="0.6" stop-color="#E8A8A0"/><stop offset="1" stop-color="#FFE0A8"/></linearGradient>
 <linearGradient id="hullG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A2A36"/><stop offset="1" stop-color="#14141C"/></linearGradient>
 <linearGradient id="goldW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C89A4A"/><stop offset="1" stop-color="#6A4A26"/></linearGradient>
 <linearGradient id="marbG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E8E4EE"/><stop offset="1" stop-color="#B8B2C4"/></linearGradient>
 <radialGradient id="purG" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#C88AFF" stop-opacity="0.65"/><stop offset="1" stop-color="#7A3AE8" stop-opacity="0"/></radialGradient>
 <radialGradient id="orgG" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#FFC06A" stop-opacity="0.7"/><stop offset="1" stop-color="#FF8A2A" stop-opacity="0"/></radialGradient>
 <radialGradient id="cyanG" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#9AF0FF" stop-opacity="0.6"/><stop offset="1" stop-color="#3AC8FF" stop-opacity="0"/></radialGradient>
 <radialGradient id="nebG" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#8A3AA8" stop-opacity="0.5"/><stop offset="1" stop-color="#2A0E4A" stop-opacity="0"/></radialGradient>
</defs>`);
const has = (sh, f) => (sh.flags || []).includes(f);

// ===== общие детали =====
function nebula(t, seed = 3, op = 1) { const r = rnd(seed); let s = ''; for (let i = 0; i < 5; i++) s += `<ellipse cx="${f1(r() * W)}" cy="${f1(r() * 700)}" rx="${f1(300 + r() * 400)}" ry="${f1(140 + r() * 200)}" fill="url(#${['nebG', 'purG', 'cyanG'][i % 3]})" opacity="${f1(op * (0.5 + 0.2 * Math.sin(t * 0.3 + i)))}"/>`; return s; }
function planetBall(x, y, r, c1, c2, o = {}) { const id = 'pl' + c1.slice(1) + c2.slice(1); return `<defs><radialGradient id="${id}" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient></defs>${o.ring ? `<ellipse cx="${x}" cy="${y}" rx="${r * 1.9}" ry="${r * 0.42}" fill="none" stroke="${o.ring}" stroke-width="${f1(r * 0.12)}" opacity="0.7" transform="rotate(-14 ${x} ${y})"/>` : ''}<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${id})" stroke="${OL}" stroke-width="3"/>`; }
// өз дизайн: титандық мұнара — жіңішке ақ сабақ, жоғарыда алтын «гүл» күмбез, аспалы бақ сақиналары
function tTower(x, y, h, s, o = {}) { const w = 38 * s, dead = o.dead, c = dead ? '#5A3A34' : '#F2EEF6', g = dead ? '#3A2A26' : '#E8B83A';
  let r = `<g transform="translate(${f1(x)},${f1(y)})${o.rot ? ` rotate(${o.rot})` : ''}">`;
  r += `<path d="M${f1(-w)},0 L${f1(-w * 0.55)},${f1(-h)} H${f1(w * 0.55)} L${f1(w)},0Z" fill="${c}" stroke="${OL}" stroke-width="3"/>`;
  if (!o.broken) r += `<path d="M${f1(-w * 1.6)},${f1(-h)} Q0,${f1(-h - w * 2.6)} ${f1(w * 1.6)},${f1(-h)}Z" fill="${g}" stroke="${OL}" stroke-width="3"/><path d="M0,${f1(-h - w * 1.3)} V${f1(-h - w * 2.4)}" stroke="${g}" stroke-width="${f1(4 * s)}"/>`;
  else r += `<path d="M${f1(-w * 0.55)},${f1(-h)} L${f1(-w * 0.2)},${f1(-h - 30 * s)} L${f1(w * 0.1)},${f1(-h - 8 * s)} L${f1(w * 0.3)},${f1(-h - 40 * s)} L${f1(w * 0.55)},${f1(-h)}Z" fill="${c}" stroke="${OL}" stroke-width="3"/>`;
  for (const q of [0.3, 0.58]) { const yy = -h * q, ww = w * (1.9 - q); r += `<ellipse cx="0" cy="${f1(yy)}" rx="${f1(ww)}" ry="${f1(ww * 0.22)}" fill="${dead ? '#4A302A' : '#C8C2D4'}" stroke="${OL}" stroke-width="2.5"/>` + (dead ? '' : `<path d="M${f1(-ww)},${f1(yy - 2)} Q0,${f1(yy - ww * 0.5)} ${f1(ww)},${f1(yy - 2)}" stroke="#5AA86A" stroke-width="${f1(10 * s)}" fill="none" stroke-linecap="round"/>`); }
  if (o.lit) for (let i = 1; i < 6; i++) r += `<rect x="${f1(-w * 0.15)}" y="${f1(-h * i / 6.5)}" width="${f1(w * 0.3)}" height="${f1(10 * s)}" fill="#FFE08A"/>`;
  return r + '</g>'; }
function purpTree(x, y, s, dead) { if (dead) return `<g transform="translate(${f1(x)},${f1(y)}) scale(${s})" stroke="#2A1A1A" stroke-linecap="round" fill="none"><path d="M0,0 L4,-150 M2,-90 L-40,-140 M4,-120 L46,-170" stroke-width="14"/></g>`;
  return `<g transform="translate(${f1(x)},${f1(y)}) scale(${s})"><path d="M0,0 V-110" stroke="#5A3A4A" stroke-width="16"/><circle cx="-36" cy="-140" r="56" fill="#9A6AC8" stroke="${OL}" stroke-width="4"/><circle cx="34" cy="-150" r="62" fill="#B07AD8" stroke="${OL}" stroke-width="4"/><circle cx="0" cy="-200" r="56" fill="#C88AE8" stroke="${OL}" stroke-width="4"/><circle cx="-10" cy="-200" r="14" fill="#F6D8FF" opacity="0.7"/></g>`; }
function rubble(y, seed, col = '#4A2E28', n = 14) { const r = rnd(seed); let s = ''; for (let i = 0; i < n; i++) { const x = r() * W, w = 40 + r() * 120, h = 20 + r() * 60; s += `<path d="M${f1(x)},${f1(y)} L${f1(x + w * 0.2)},${f1(y - h)} L${f1(x + w * 0.7)},${f1(y - h * 0.8)} L${f1(x + w)},${f1(y)}Z" fill="${col}" stroke="${OL}" stroke-width="3"/>`; } return s; }
function alienShip(x, y, s, t, col = '#2A2A34') { const b = Math.sin(t * 1.2 + x) * 6; return `<g transform="translate(${f1(x)},${f1(y + b)}) scale(${s})"><path d="M-160,0 L-60,-40 L120,-30 L170,0 L120,30 L-60,40Z" fill="${col}" stroke="${OL}" stroke-width="5"/><path d="M-60,-40 L-20,-80 L60,-70 L120,-30Z" fill="#3A3A48" stroke="${OL}" stroke-width="5"/><path d="M-140,0 H150" stroke="#E8B83A" stroke-width="4" opacity="0.8"/><circle cx="-170" cy="0" r="22" fill="#FF8A3A" opacity="${f1(0.6 + 0.3 * Math.sin(t * 20))}"/></g>`; }
Wd.planetBall = planetBall; Wd.nebula = nebula; Wd.tTower = tTower; Wd.alienShip = alienShip; Wd.purpTree = purpTree;

// ===== Титан (гүлденген қала) =====
BG.titan = (t, sh) => {
  const dusk = has(sh, 'dusk'), v = (sh.i || 0) % 3;
  let s = `<rect width="${W}" height="${H}" fill="url(#${dusk ? 'skyTiD' : 'skyTi'})"/>`;
  if (dusk) s += stars(t, 60, 7, 420) + planetBall(1560, 230, 70, '#F2C8A0', '#A86A5A');
  else s += planetBall(1580, 200, 90, '#F6E8FF', '#B8A0D8', { ring: '#F6E8FF' }) + cloudD(300 + t * 6, 180, 0.7) + cloudD(1100 + t * 4, 120, 0.5);
  // алыс мұнаралар
  const r = rnd(5); for (let i = 0; i < 9; i++) s += `<g opacity="0.55">${tTower(80 + i * 220 + r() * 60, 700, 260 + r() * 220, 0.7, { lit: dusk })}</g>`;
  s += `<path d="M0,700 Q960,650 1920,700 V1080 H0Z" fill="${dusk ? '#4A3A5E' : '#B8A8D0'}" stroke="${OL}" stroke-width="3"/>`;
  // басты мұнара (ең биік) — v1 кадрда орталықта
  const big = v === 1 || dusk;
  s += tTower(big ? 1500 : 1640, 820, big ? 620 : 460, 1.25, { lit: dusk }) + tTower(300, 820, 400, 1.05, { lit: dusk });
  s += purpTree(560, 840, 1) + purpTree(1180, 850, 0.8) + purpTree(120, 880, 1.2) + purpTree(1820, 880, 1.1);
  // алаң: ақ тас, гүл бақшалары
  s += `<path d="M0,840 Q960,800 1920,840 V1080 H0Z" fill="${dusk ? '#8A7A98' : '#E8E2EE'}" stroke="${OL}" stroke-width="3"/>` + [...Array(10)].map((_, i) => `<path d="M${i * 200},840 L${i * 200 - 160},1080" stroke="${dusk ? '#7A6A88' : '#D0C8DA'}" stroke-width="3"/>`).join('');
  s += [[200, 900], [760, 890], [1380, 900]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="110" ry="22" fill="#5AA86A" stroke="${OL}" stroke-width="3"/>` + [...Array(6)].map((_, k) => `<circle cx="${x - 80 + k * 32}" cy="${y - 10 - (k % 2) * 6}" r="8" fill="${['#F06AA8', '#FFD84A', '#9A6AE8'][k % 3]}"/>`).join('')).join('');
  return { bg: s, grade: null, fy: 1010, focus: [1100, 500] };
};
// ===== Кеңес залы =====
BG.council = (t, sh) => {
  let s = rect(0, 0, W, H, '#DCD6E6');
  // артқы дөңгелек терезе — Титан қаласы
  s += `<clipPath id="cnW"><circle cx="960" cy="380" r="260"/></clipPath><g clip-path="url(#cnW)"><rect x="600" y="100" width="720" height="560" fill="url(#skyTi)"/>${tTower(860, 640, 360, 0.8)}${tTower(1060, 640, 460, 0.9)}${tTower(760, 640, 260, 0.6)}</g><circle cx="960" cy="380" r="260" fill="none" stroke="#E8B83A" stroke-width="22"/><circle cx="960" cy="380" r="260" fill="none" stroke="${OL}" stroke-width="3"/>`;
  s += [-1, 1].map(g => [0, 1, 2].map(i => { const x = 960 + g * (420 + i * 200); return `<rect x="${x - 40}" y="60" width="80" height="760" fill="url(#marbG)" stroke="${OL}" stroke-width="3"/><rect x="${x - 56}" y="50" width="112" height="30" fill="#E8B83A" stroke="${OL}" stroke-width="3"/><rect x="${x - 56}" y="800" width="112" height="30" fill="#C8C0D4" stroke="${OL}" stroke-width="3"/>`; }).join('')).join('');
  s += rect(0, 0, W, 50, '#B8AEC8') + `<path d="M0,50 H1920" stroke="${OL}" stroke-width="3"/>`;
  // жарты дөңгелек мінбер
  s += `<path d="M360,830 Q960,700 1560,830 V870 H360Z" fill="#8A6A9A" stroke="${OL}" stroke-width="4"/><path d="M360,830 Q960,700 1560,830" stroke="#E8B83A" stroke-width="8" fill="none"/>`;
  s += rect(0, 860, W, 220, '#C8C0D4') + `<path d="M0,860 H1920" stroke="${OL}" stroke-width="3"/>` + [...Array(12)].map((_, i) => `<path d="M${i * 170},860 L${i * 170 - 200},1080" stroke="#B4AAC2" stroke-width="3"/>`).join('');
  return { bg: s, grade: null, fy: 1020 };
};
// ===== Титан қирандылары =====
BG.ruins = (t, sh) => {
  const dusk = has(sh, 'dusk');
  let s = `<rect width="${W}" height="${H}" fill="url(#skyDead)"/>` + `<circle cx="1500" cy="${dusk ? 520 : 300}" r="90" fill="#FF8A4A" opacity="0.9"/><circle cx="1500" cy="${dusk ? 520 : 300}" r="300" fill="url(#orgG)"/>`;
  // ұшып жүрген жартас тақталары (өлі гравитация)
  const r = rnd(9); for (let i = 0; i < 7; i++) { const x = r() * W, y = 120 + r() * 300 + Math.sin(t * 0.5 + i) * 10, w = 60 + r() * 140; s += `<path d="M${f1(x)},${f1(y)} l${f1(w)},${f1(-10)} l${f1(-w * 0.2)},${f1(w * 0.4)} l${f1(-w * 0.7)},${f1(-4)}Z" fill="#4A2A26" stroke="${OL}" stroke-width="3" transform="rotate(${f1(r() * 40 - 20)} ${f1(x)} ${f1(y)})"/>`; }
  for (let i = 0; i < 8; i++) s += `<g opacity="0.7">${tTower(60 + i * 260 + r() * 40, 720, 200 + r() * 260, 0.75, { dead: 1, broken: 1, rot: f1(r() * 24 - 12) })}</g>`;
  s += `<path d="M0,720 Q960,680 1920,720 V1080 H0Z" fill="#5A2E26" stroke="${OL}" stroke-width="3"/>`;
  s += tTower(1620, 860, 380, 1.2, { dead: 1, broken: 1, rot: 8 }) + tTower(260, 860, 300, 1.0, { dead: 1, broken: 1, rot: -14 });
  s += purpTree(700, 870, 1, 1) + purpTree(1240, 860, 0.8, 1);
  s += `<path d="M0,860 Q960,820 1920,860 V1080 H0Z" fill="#7A3E2E" stroke="${OL}" stroke-width="3"/>` + rubble(900, 4, '#4A2620', 12);
  s += [...Array(6)].map((_, i) => `<path d="M${100 + i * 320},${930 + (i % 2) * 40} l40,20 l-10,30 l50,14" stroke="#2A120E" stroke-width="4" fill="none"/>`).join('');
  return { bg: s, grade: null, fy: 1010, fgFx: tt => smokeFx(tt, 6, 1000, '#8A4A3A', 0.25, 3) };
};
// ===== Кеме (тақ залы, өз дизайн) =====
BG.ship = (t, sh) => {
  const dark = has(sh, 'dark');
  let s = rect(0, 0, W, H, '#14121C');
  // үлкен иллюминатор
  s += `<path d="M360,120 H1560 L1720,640 H200Z" fill="#03040C"/>` + `<clipPath id="shW"><path d="M360,120 H1560 L1720,640 H200Z"/></clipPath><g clip-path="url(#shW)">${stars(t, 120, 31, 700)}${nebula(t, 5, 0.8)}${planetBall(1280, 470, 160, '#C87A5A', '#5A2A2A')}${alienShip(500 + (t * 30) % 600, 300, 0.5, t)}${alienShip(900, 220, 0.3, t)}</g>`;
  s += `<path d="M360,120 H1560 L1720,640 H200Z" fill="none" stroke="#3A3446" stroke-width="26"/>` + [560, 760, 960, 1160, 1360].map(x => `<path d="M${x},120 L${f1(x + (x - 960) * 0.35)},640" stroke="#2A2634" stroke-width="16"/>`).join('');
  // қабырға қабырғалары
  for (const g of [-1, 1]) for (let i = 0; i < 3; i++) { const x = 960 + g * (820 + i * 50); s += `<path d="M${x},0 L${f1(x - g * 60)},900" stroke="#2A2634" stroke-width="${40 - i * 8}"/>`; }
  s += `<path d="M0,640 H1920" stroke="#C83A5A" stroke-width="6" opacity="0.7"/><path d="M0,640 H1920" stroke="#C83A5A" stroke-width="26" opacity="0.15"/>`;
  s += `<path d="M0,700 L1920,700 V1080 H0Z" fill="url(#hullG)"/><path d="M0,700 H1920" stroke="${OL}" stroke-width="3"/>` + [...Array(9)].map((_, i) => `<path d="M${960 + (i - 4) * 120},700 L${960 + (i - 4) * 420},1080" stroke="#2E2A3A" stroke-width="4"/>`).join('');
  // тақ
  s += `<g transform="translate(960,720)"><path d="M-120,0 L-100,-240 Q0,-300 100,-240 L120,0Z" fill="#2E2A3A" stroke="${OL}" stroke-width="5"/><path d="M-80,-200 Q0,-250 80,-200" stroke="#E8B83A" stroke-width="6" fill="none"/></g>`;
  if (dark) s += rect(0, 0, W, H, '#05040A', 'opacity="0.3"');
  return { bg: s, grade: 'gN', fy: 1020 };
};
// ===== Зен-Уобери =====
BG.zeh = (t, sh) => {
  let s = `<rect width="${W}" height="${H}" fill="url(#skyZeh)"/>` + `<circle cx="300" cy="180" r="60" fill="#FFF6D0"/>`;
  s += alienShip(1300, 200, 0.9, t) + alienShip(700, 130, 0.5, t) + alienShip(1700, 330, 0.4, t);
  s += `<path d="M0,620 Q300,500 640,600 T1300,580 T1920,600 V1080 H0Z" fill="#5AA88A" stroke="${OL}" stroke-width="3"/>`;
  // дөңгелек күмбез үйлер
  const hut = (x, y, s2, c) => `<g transform="translate(${x},${y}) scale(${s2})"><path d="M-90,0 V-60 Q-90,-150 0,-150 Q90,-150 90,-60 V0Z" fill="${c}" stroke="${OL}" stroke-width="4"/><path d="M-30,0 V-60 Q0,-90 30,-60 V0Z" fill="#3A2A20"/><circle cx="50" cy="-90" r="14" fill="#FFE8A0" stroke="${OL}" stroke-width="3"/></g>`;
  s += hut(260, 760, 1, '#E8D8A8') + hut(620, 740, 0.8, '#D8C8E8') + hut(1450, 760, 1.1, '#E8C8A8') + hut(1760, 740, 0.8, '#D8E8C8');
  s += smokeFx(t, 6, 720, '#3A3438', 0.35, 4) + fireFx(1450, 650, 0.8, t, 2);
  s += `<path d="M0,800 Q960,770 1920,800 V1080 H0Z" fill="#7AC88A" stroke="${OL}" stroke-width="3"/><path d="M-100,1080 Q700,880 960,880 T2000,1080Z" fill="#C8B888" stroke="${OL}" stroke-width="3"/>`;
  return { bg: s, grade: null, fy: 1010, fgFx: tt => smokeFx(tt, 4, 1100, '#2A2428', 0.2, 8) };
};
// ===== Ксандар =====
BG.xandar = (t, sh) => {
  const fire = has(sh, 'fire') || has(sh, 'smoke');
  let s = `<rect width="${W}" height="${H}" fill="url(#${fire ? 'skyBurn' : 'skyXan'})"/>`;
  const glass = fire ? '#6A5A6A' : '#DCEAF8', tr = fire ? '#3A2A34' : '#5A8AC8';
  const twr = (x, h, w, k) => `<path d="M${x - w},860 Q${x - w * 0.6},${860 - h * 0.6} ${x - w * 0.3},${860 - h} Q${x},${860 - h - 30} ${x + w * 0.3},${860 - h} Q${x + w * 0.6},${860 - h * 0.6} ${x + w},860Z" fill="${glass}" stroke="${OL}" stroke-width="4"/><path d="M${x},${860 - h} V860" stroke="${tr}" stroke-width="${k}"/>`;
  s += [[180, 420, 90, 8], [480, 560, 110, 10], [820, 680, 120, 12], [1160, 520, 100, 10], [1480, 620, 120, 12], [1780, 440, 90, 8]].map(a => `<g opacity="0.9">${twr(...a)}</g>`).join('');
  s += `<path d="M0,620 Q960,560 1920,620" stroke="${tr}" stroke-width="14" fill="none"/>`;
  if (sh.sec === 12 || fire) s += alienShip(400, 200, 0.7, t) + alienShip(1300, 140, 1, t) + alienShip(1700, 260, 0.5, t);
  if (fire) s += fireFx(480, 480, 1.4, t, 1) + fireFx(1480, 420, 1.6, t, 3) + fireFx(1160, 560, 1, t, 5);
  s += `<path d="M0,860 H1920 V1080 H0Z" fill="${fire ? '#4A3A40' : '#C8D4E4'}" stroke="${OL}" stroke-width="3"/>` + [...Array(10)].map((_, i) => `<path d="M${i * 200},860 L${i * 200 - 180},1080" stroke="${fire ? '#3A2A30' : '#B0BED0'}" stroke-width="3"/>`).join('');
  if (fire) s += rubble(960, 8, '#3A3036', 10);
  return { bg: s, grade: fire ? 'gW' : null, fy: 1020, fgFx: fire ? tt => smokeFx(tt, 8, 900, '#2A2428', 0.45, 5) : null };
};
// ===== асгардтықтар кемесі (ішкі зал, апат) =====
BG.asgard = (t, sh) => {
  let s = rect(0, 0, W, H, '#2A2026');
  s += `<path d="M200,80 H1720 V560 H200Z" fill="#03040C" stroke="url(#goldW)" stroke-width="30"/><clipPath id="agW"><rect x="215" y="95" width="1490" height="450"/></clipPath><g clip-path="url(#agW)">${stars(t, 80, 41, 560)}${nebula(t, 9, 0.6)}<g transform="translate(1250,330) scale(2.2)">${alienShip(0, 0, 1, t, '#1E1C26')}</g></g>`;
  s += [520, 960, 1400].map(x => `<rect x="${x - 14}" y="80" width="28" height="480" fill="url(#goldW)" stroke="${OL}" stroke-width="3"/>`).join('');
  for (const g of [-1, 1]) s += `<path d="M${960 + g * 960},0 L${960 + g * 780},0 L${960 + g * 760},900 L${960 + g * 960},900Z" fill="#4A3A2E" stroke="${OL}" stroke-width="4"/>` + [0.2, 0.45, 0.7].map(q => `<circle cx="${960 + g * 860}" cy="${f1(900 * q)}" r="34" fill="url(#goldW)" stroke="${OL}" stroke-width="3"/>`).join('');
  s += rect(0, 700, W, 380, '#3A2E2A') + `<path d="M0,700 H1920" stroke="${OL}" stroke-width="3"/>` + [...Array(8)].map((_, i) => `<path d="M${i * 260},700 L${i * 260 - 300},1080" stroke="#2E2420" stroke-width="4"/>`).join('');
  s += rubble(1000, 6, '#5A4636', 8) + fireFx(240, 900, 0.9, t, 2) + fireFx(1700, 880, 0.8, t, 4);
  return { bg: s, grade: null, fy: 1020, fgFx: tt => smokeFx(tt, 7, 820, '#2A2226', 0.4, 6) };
};
// ===== Ноуэр — алып бас сүйек ішіндегі қала =====
BG.knowhere = (t, sh) => {
  let s = rect(0, 0, W, H, '#0E0A10');
  // сүйек күмбез қабырғалары
  s += `<path d="M0,0 H1920 V420 Q960,180 0,420Z" fill="#5A4E44" stroke="${OL}" stroke-width="4"/>` + [...Array(9)].map((_, i) => `<path d="M${i * 240 - 20},0 Q${i * 240 + 40},220 ${i * 240 + 20},${f1(420 - Math.sin(i / 8 * Math.PI) * 220)}" stroke="#3A3028" stroke-width="10" fill="none"/>`).join('');
  // ішіндегі қала: ілулі үйлер, неон шамдар
  const r = rnd(13); for (let i = 0; i < 12; i++) { const x = i * 165 + r() * 40, h = 140 + r() * 220, w = 90 + r() * 60, y = 760; s += `<rect x="${f1(x)}" y="${f1(y - h)}" width="${f1(w)}" height="${f1(h)}" fill="${['#2A2030', '#3A2A2E', '#24202E'][i % 3]}" stroke="${OL}" stroke-width="3"/>` + [...Array(3)].map((_, k) => `<rect x="${f1(x + 12 + k * (w - 24) / 3)}" y="${f1(y - h + 20 + (i % 3) * 14)}" width="14" height="18" fill="${r() > 0.4 ? '#FFB45A' : '#3A3040'}"/>`).join(''); }
  for (let i = 0; i < 6; i++) { const x = 160 + i * 320, c = ['#FF4AA8', '#3AE8FF', '#FFD84A'][i % 3]; s += `<rect x="${x}" y="${470 + (i % 2) * 60}" width="140" height="40" rx="8" fill="none" stroke="${c}" stroke-width="6" opacity="${f1(0.7 + 0.3 * Math.sin(t * 6 + i))}"/><rect x="${x}" y="${470 + (i % 2) * 60}" width="140" height="40" rx="8" fill="${c}" opacity="0.15"/>`; }
  s += [...Array(10)].map((_, i) => `<circle cx="${100 + i * 190}" cy="${420 + Math.sin(i) * 20}" r="6" fill="#FFC06A"/><circle cx="${100 + i * 190}" cy="${420 + Math.sin(i) * 20}" r="40" fill="url(#orgG)"/>`).join('');
  s += rect(0, 760, W, 320, '#2A2024') + `<path d="M0,760 H1920" stroke="${OL}" stroke-width="3"/>` + [...Array(9)].map((_, i) => `<path d="M${i * 240},760 L${i * 240 - 200},1080" stroke="#1E161A" stroke-width="4"/>`).join('');
  return { bg: s, grade: 'gN', fy: 1020, fgFx: tt => smokeFx(tt, 5, 1000, '#4A3A30', 0.2, 2) };
};
// ===== Вормир =====
BG.vormir = (t, sh) => {
  const close = sh.fr === 'c' || sh.fr === 'm';
  let s = `<rect width="${W}" height="${H}" fill="url(#skyVor)"/>` + stars(t, 120, 61, 600);
  s += `<ellipse cx="960" cy="260" rx="1300" ry="160" fill="none" stroke="#B8A8D8" stroke-width="22" opacity="0.35" transform="rotate(-10 960 260)"/><ellipse cx="960" cy="260" rx="1220" ry="140" fill="none" stroke="#E8DCFF" stroke-width="6" opacity="0.4" transform="rotate(-10 960 260)"/>`;
  s += planetBall(1640, 160, 46, '#E8E0FF', '#6A5AA8');
  // қара тау
  if (!close) s += `<path d="M120,1080 L560,500 L760,300 L880,180 L1040,180 L1160,300 L1360,500 L1800,1080Z" fill="#2A2638" stroke="${OL}" stroke-width="4"/><path d="M880,180 L960,120 L1040,180Z" fill="#3A3448"/>`;
  // шың: жартас алаңы, екі тас бағана, шет
  s += `<path d="M0,820 L1340,820 L1420,860 L1460,1080 H0Z" fill="#3A3648" stroke="${OL}" stroke-width="4"/><path d="M1340,820 L1420,860 L1460,1080" stroke="#3A3648" stroke-width="10" fill="none"/>`;
  s += [520, 900].map(x => `<path d="M${x - 40},820 L${x - 30},560 L${x},530 L${x + 30},560 L${x + 40},820Z" fill="#4A4458" stroke="${OL}" stroke-width="4"/>`).join('');
  s += `<rect x="1420" y="880" width="500" height="200" fill="#0A0814" opacity="0.6"/>`;
  return { bg: s, grade: null, fy: 990, fgFx: tt => smokeFx(tt, 6, 1060, '#8A7AAA', 0.25, 9) };
};
// ===== Ваканда =====
BG.wakanda = (t, sh) => {
  const dusk = has(sh, 'dusk'), after = dusk;
  let s = `<rect width="${W}" height="${H}" fill="url(#${dusk ? 'skyWakD' : 'skyWak'})"/>`;
  s += `<path d="M0,560 L220,380 L420,500 L640,330 L900,520 L1160,360 L1440,520 L1700,380 L1920,500 V700 H0Z" fill="${dusk ? '#4A3A4A' : '#5A7A8A'}" stroke="${OL}" stroke-width="3"/>`;
  // алыстағы футуристік қала + қорғаныс күмбезі
  s += `<g opacity="0.85">${[[1300, 300], [1380, 380], [1460, 260], [1540, 340], [1620, 280]].map(([x, h]) => `<path d="M${x - 30},700 L${x - 18},${700 - h} Q${x},${690 - h - 30} ${x + 18},${700 - h} L${x + 30},700Z" fill="${dusk ? '#6A5A6A' : '#C8D4E0'}" stroke="${OL}" stroke-width="3"/>`).join('')}</g>`;
  if (!after) s += `<path d="M1180,700 Q1460,200 1760,700" fill="#5AC8FF" opacity="${f1(0.12 + 0.05 * Math.sin(t * 3))}" stroke="#9AE8FF" stroke-width="3"/>`;
  s += `<path d="M0,700 Q960,660 1920,700 V1080 H0Z" fill="${dusk ? '#8A7A4A' : '#9AB85A'}" stroke="${OL}" stroke-width="3"/>`;
  const r = rnd(4); for (let i = 0; i < 60; i++) { const x = r() * W, y = 720 + r() * 340; s += `<path d="M${f1(x)},${f1(y)} q4,-24 ${f1(Math.sin(t * 2 + i) * 6)},-36" stroke="${dusk ? '#6A5A30' : '#6A8A3A'}" stroke-width="4" fill="none"/>`; }
  s += tree(160, 760, 1.2, '#5A7A3A', '#3E5A2A') + tree(1780, 770, 1.4, '#5A7A3A', '#3E5A2A');
  return { bg: s, grade: dusk ? 'gW' : null, fy: 1020, fgFx: dusk ? tt => smokeFx(tt, 6, 1000, '#B89A7A', 0.25, 6) : null };
};
// ===== Бақ-планета: егістік, шағын үй, екі күн =====
BG.garden = (t, sh) => {
  const dusk = has(sh, 'dusk'), dawn = has(sh, 'dawn');
  let s = `<rect width="${W}" height="${H}" fill="url(#${dusk ? 'skyTiD' : 'skyGar'})"/>`;
  if (dusk) s += stars(t, 70, 81, 420);
  const sy = dawn ? 560 : dusk ? 600 : 300;
  s += `<circle cx="1300" cy="${sy}" r="70" fill="#FFE8B0"/><circle cx="1300" cy="${sy}" r="260" fill="url(#orgG)"/><circle cx="1520" cy="${sy + 60}" r="44" fill="#FFD0A0"/><circle cx="1520" cy="${sy + 60}" r="180" fill="url(#orgG)" opacity="0.7"/>`;
  s += `<path d="M0,640 Q400,560 900,620 T1920,600 V1080 H0Z" fill="${dusk ? '#4A5A4A' : '#7AA86A'}" stroke="${OL}" stroke-width="3"/>`;
  // егістік қатарлары
  for (let i = 0; i < 8; i++) s += `<path d="M${-200 + i * 40},${700 + i * 26} Q960,${660 + i * 30} ${2100 - i * 40},${700 + i * 26}" stroke="${dusk ? '#3A4A3A' : '#5A8A4A'}" stroke-width="10" fill="none"/>`;
  // шағын үй
  s += `<g transform="translate(560,800)"><rect x="-150" y="-150" width="300" height="150" fill="#C8A87A" stroke="${OL}" stroke-width="4"/><path d="M-180,-150 L0,-260 L180,-150Z" fill="#8A6A4A" stroke="${OL}" stroke-width="4"/><rect x="-40" y="-90" width="70" height="90" fill="#5A3A22" stroke="${OL}" stroke-width="3"/><rect x="60" y="-110" width="60" height="50" fill="${dusk ? '#FFD98A' : '#9AC8E8'}" stroke="${OL}" stroke-width="3"/></g>`;
  // қорқынышты қуыршақ — бос сауыт таяқта (өз дизайн)
  s += `<g transform="translate(1180,830)"><path d="M0,0 V-260 M-110,-200 H110" stroke="#6A4A2A" stroke-width="12"/><path d="M-70,-230 L70,-230 L50,-130 L0,-110 L-50,-130Z" fill="#E8B23A" stroke="${OL}" stroke-width="4"/><path d="M-120,-210 Q-110,-250 -60,-236 L-62,-206Z M120,-210 Q110,-250 60,-236 L62,-206Z" fill="#E8B23A" stroke="${OL}" stroke-width="3"/><path d="M-30,-250 Q0,-330 30,-250Z" fill="#E8B23A" stroke="${OL}" stroke-width="3"/></g>`;
  s += `<path d="M0,880 Q960,850 1920,880 V1080 H0Z" fill="${dusk ? '#5A6A4A' : '#8AB870'}" stroke="${OL}" stroke-width="3"/>`;
  return { bg: s, grade: null, fy: 1020, slots: n => n === 1 ? [880] : n === 3 ? [400, 900, 1400] : null };
};
BG.amber = (t) => ({ bg: `<linearGradient id="amG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E86A2A"/><stop offset="0.55" stop-color="#FFB45A"/><stop offset="1" stop-color="#FFE0A8"/></linearGradient><rect width="${W}" height="${H}" fill="url(#amG)"/><rect x="0" y="720" width="${W}" height="360" fill="#E8904A" opacity="0.8"/><g transform="translate(1340,740)"><path d="M-110,0 V-300 Q0,-380 110,-300 V0" fill="none" stroke="#8A4A2A" stroke-width="26"/></g>`, grade: null, fy: 1000 });
BG.space = (t) => ({ bg: rect(0, 0, W, H, '#03040C') + nebula(t, 7) + stars(t, 220, 13, 1080) + planetBall(1500, 760, 260, '#8A6AC8', '#2A1A4A', { ring: '#C8B8F0' }), grade: null, fy: 1000 });
})();
