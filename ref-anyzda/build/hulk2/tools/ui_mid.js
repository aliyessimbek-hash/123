if (!ease.outQuad) ease.outQuad = k => 1 - Math.pow(1 - clamp(k), 2);
// ===== «Халк 2»: жаңа UI-сцены (hk_ui.js ішіне EXTRA_DEFS алдына қойылады) =====
const FG = (code, expr, pose, outfit, x, y, hpx, t, o) => fig(code, expr, pose, outfit, x, y, hpx / hOf(code, outfit), t, o);
const limb = (a, b, w, col) => `<path d="M${f1(a[0])},${f1(a[1])} L${f1(b[0])},${f1(b[1])}" stroke="${OL}" stroke-width="${f1(w + 12)}" stroke-linecap="round"/><path d="M${f1(a[0])},${f1(a[1])} L${f1(b[0])},${f1(b[1])}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
function bolt(x1, y1, x2, y2, seed, col = '#E8FFFF', w = 6) { const r = rnd(seed); let d = `M${f1(x1)},${f1(y1)}`; for (let i = 1; i <= 7; i++) { const q = i / 7; d += ` L${f1(lerp(x1, x2, q) + (i < 7 ? (r() - 0.5) * 90 : 0))},${f1(lerp(y1, y2, q) + (i < 7 ? (r() - 0.5) * 40 : 0))}`; } return `<path d="${d}" stroke="${col}" stroke-width="${w * 3}" fill="none" opacity="0.3" stroke-linejoin="round"/><path d="${d}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linejoin="round"/>`; }
function grain(t, op = 0.08) { const r = rnd(Math.floor(t * 24)); let s = ''; for (let i = 0; i < 70; i++) s += `<rect x="${f1(r() * W)}" y="${f1(r() * H)}" width="3" height="3" fill="${r() > 0.5 ? '#fff' : '#000'}" opacity="${op}"/>`; return s; }
function scan(op = 0.18, gap = 6) { let s = ''; for (let y = 0; y < H; y += gap) s += `<rect x="0" y="${y}" width="${W}" height="2" fill="#000" opacity="${op}"/>`; return s; }
function robot(x, y, s, t, o = {}) {
  const C = '#5A7A9A', D = '#34465C', p = o.punch || 0, bob = Math.sin(t * 3) * 6;
  let g = limb([-90, -400], [-100, -40], 100, D) + limb([90, -400], [100, -40], 100, D) + `<rect x="-170" y="-50" width="150" height="56" rx="12" fill="${D}" stroke="${OL}" stroke-width="7"/><rect x="20" y="-50" width="150" height="56" rx="12" fill="${D}" stroke="${OL}" stroke-width="7"/>`;
  g += `<g transform="translate(0,${f1(bob)})"><rect x="-180" y="-470" width="360" height="90" rx="20" fill="${D}" stroke="${OL}" stroke-width="7"/>`;
  g += `<path d="M-240,-860 H240 L190,-450 H-190Z" fill="${C}" stroke="${OL}" stroke-width="8" stroke-linejoin="round"/><path d="M-160,-800 H160" stroke="${D}" stroke-width="14"/>`;
  g += `<circle cx="0" cy="-660" r="${f1(110 + 10 * Math.sin(t * 6))}" fill="#7AE8FF" opacity="0.3"/><circle cx="0" cy="-660" r="62" fill="#C8F8FF" stroke="${OL}" stroke-width="7"/><circle cx="0" cy="-660" r="30" fill="#7AE8FF"/>`;
  g += `<rect x="-80" y="-980" width="160" height="120" rx="36" fill="${C}" stroke="${OL}" stroke-width="7"/><rect x="-58" y="-945" width="116" height="34" rx="12" fill="#FF6A3A" stroke="${OL}" stroke-width="5"/>`;
  if (!o.armOff) { const E = [-330, -640], Hd = [lerp(-330, -640, p), lerp(-480, -660, p)]; g += limb([-240, -800], E, 90, C) + limb(E, Hd, 80, D) + `<circle cx="${f1(Hd[0])}" cy="${f1(Hd[1])}" r="70" fill="${C}" stroke="${OL}" stroke-width="7"/>`; }
  else g += [...Array(6)].map((_, i) => { const a = -Math.PI + i * 0.5 + Math.sin(t * 20 + i) * 0.3; return `<path d="M-240,-800 L${f1(-240 + Math.cos(a) * 90)},${f1(-800 + Math.sin(a) * 90)}" stroke="#FFE08A" stroke-width="6"/>`; }).join('') + `<circle cx="-240" cy="-800" r="40" fill="#FFB45A" opacity="0.7"/>`;
  g += limb([240, -800], [320, -620], 90, C) + limb([320, -620], [310, -460], 80, D) + `<circle cx="310" cy="-450" r="70" fill="${C}" stroke="${OL}" stroke-width="7"/></g>`;
  return `<g transform="translate(${f1(x)},${f1(y)}) scale(${s})${o.rot ? ` rotate(${f1(o.rot)})` : ''}">${g}</g>`;
}
function satellite(x, y, s, t) { return `<g transform="translate(${f1(x)},${f1(y)}) scale(${s}) rotate(${f1(-12 + Math.sin(t) * 3)})"><rect x="-260" y="-40" width="180" height="80" fill="#2A4A8A" stroke="${OL}" stroke-width="6"/><rect x="80" y="-40" width="180" height="80" fill="#2A4A8A" stroke="${OL}" stroke-width="6"/>${[0, 1, 2].map(i => `<path d="M${-230 + i * 50},-40 V40 M${110 + i * 50},-40 V40" stroke="#6A9AE8" stroke-width="4"/>`).join('')}<path d="M-80,0 H80" stroke="${OL}" stroke-width="10"/><rect x="-60" y="-70" width="120" height="140" rx="16" fill="#C8CCD4" stroke="${OL}" stroke-width="6"/><path d="M-40,70 L0,130 L40,70Z" fill="#8A929E" stroke="${OL}" stroke-width="5"/><circle cx="0" cy="130" r="${f1(22 + 6 * Math.sin(t * 9))}" fill="#9AF8FF"/></g>`; }
function heatHaze(t, y0, y1, op = 0.25, col = '#FFD8A0') { let s = ''; for (let i = 0; i < 8; i++) { const y = lerp(y0, y1, i / 8) + ((t * 60) % 60); let d = `M0,${f1(y)}`; for (let x = 0; x <= W; x += 80) d += ` Q${x + 40},${f1(y + Math.sin(t * 4 + x * 0.01 + i) * 14)} ${x + 80},${f1(y)}`; s += `<path d="${d}" stroke="${col}" stroke-width="3" fill="none" opacity="${op}"/>`; } return s; }
const wAt = (sh, re) => { const w = (sh.w || []).find(w => re.test(w[1].toLowerCase().replace(/\*/g, ''))); return w ? w[0] : null; };

// --- титул (2-бөлім) ---
{ const _title = UI.title; UI.title = (sh, t, lt) => { const rt = t - sh.run0; let s = _title(sh, t, lt); const k = ease.outBack(clamp((rt - 1.5) / 0.35));
  if (rt > 1.5) s += `<g transform="translate(960,640) rotate(-3) scale(${f1(lerp(2.2, 1, k) * 100) / 100})" opacity="${f1(clamp((rt - 1.5) / 0.15))}"><rect x="-250" y="-74" width="500" height="132" rx="14" fill="#C8302A" stroke="#0A0A0A" stroke-width="9"/>${T(0, 40, '2-БӨЛІМ', { size: 104, fam: 'Oswald', wt: 700, fill: '#FFF4E8', ls: 6 })}</g>` + flashR(rt, 1.5, 0.25, '#FFD8C8', 0.6);
  return s; }; }
// --- еске салу (комикс-панель) ---
UI.recap = (sh, t, lt) => {
  const kind = kindOf(sh, ['gamma', 'merge', 'exile'], 'gamma'), d = lt0(sh), k = ease.outCubic(clamp(lt / 0.5));
  let inner;
  if (kind === 'gamma') { inner = desertSky(t, sh, 'day') + desertLand(t, 'day', 760, 12, { noProps: 1 }) + `<ellipse cx="1400" cy="760" rx="900" ry="640" fill="url(#gammaG)"/>` + FG('h', 'shock', 'face', 'lab', 600, 1120, 800, t, { filter: 'gSil' }); }
  else if (kind === 'merge') { inner = BG.lab(t, Object.assign({}, sh, { flags: [], chars: [] })).bg + `<circle cx="960" cy="560" r="460" fill="url(#greenG)" opacity="0.6"/>` + FG('h', 'smile', '', 'lab', 560, 1060, 560, t, { dir: 1 }) + FG('g', 'smile', '', 'smart', 1260, 1060, 860, t, { dir: -1 }); }
  else { inner = rect(0, 0, W, H, '#03040C') + stars(t, 200, 13, 1080) + earth(380, 1150, 600, t) + ship(lerp(900, 1400, clamp(lt / d)), lerp(600, 380, clamp(lt / d)), 0.8, -20, t, { trail: '#8AD8FF' }); }
  let s = rect(0, 0, W, H, '#0E120E');
  for (let j = 0; j < 22; j++) for (let i = 0; i < 38; i++) s += `<circle cx="${i * 52 + (j % 2) * 26}" cy="${j * 52}" r="7" fill="#1E2A1E"/>`;
  const rot = { gamma: -3, merge: 2, exile: -2 }[kind], sc = lerp(0.6, 0.8, k) * (1 + 0.03 * clamp(lt / d));
  s += `<g transform="translate(960,540) rotate(${rot}) scale(${f1(sc * 1000) / 1000})"><rect x="-990" y="-570" width="1980" height="1140" fill="#F4F0E0"/><g transform="translate(-960,-540)"><clipPath id="rcC"><rect width="${W}" height="${H}"/></clipPath><g clip-path="url(#rcC)" filter="url(#gMem)">${inner}</g></g><rect x="-960" y="-540" width="1920" height="1080" fill="none" stroke="#0A0A0A" stroke-width="12"/></g>`;
  s += `<g transform="translate(330,150) rotate(-6)"><rect x="-190" y="-56" width="380" height="104" rx="10" fill="${YEL}" stroke="${OL}" stroke-width="7"/>${T(0, 28, '1-БӨЛІМ', { size: 68, fam: 'Oswald', wt: 700, fill: '#1A1410', ls: 4 })}</g>`;
  return s + grain(t, 0.1) + `<rect width="${W}" height="${H}" fill="url(#vig)"/>`;
};
// --- айналу: Қызыл Халк / Дженнифер / сауытты Халк ---
UI.morph2 = (sh, t, lt) => {
  const kind = kindOf(sh, ['red', 'she', 'war'], 'red'), d = lt0(sh);
  const P = { red: { from: ['r', 'angry', '', ''], to: ['r', 'angry', 'lift', 'red'], glow: 'redG', crack: '#FF6A3A', vig: 'vigR', em: '#FF8A3A', fl: '#FFD8C8', bg: blurBG('base', t, sh, ['night'], 0.4) },
    she: { from: ['w', 'shock', '', 'law'], to: ['w', 'angry', 'lift', ''], glow: 'greenG', crack: GRN, vig: 'vigG', em: '#9CFF6A', fl: '#E8FFD8', bg: blurBG('hosp', t, sh, [], 0.45) },
    war: { from: ['g', 'angry', '', 'smart'], to: ['g', 'angry', 'lift', 'war'], glow: 'greenG', crack: GRN, vig: 'vigG', em: '#9CFF6A', fl: '#E8FFD8', bg: blurBG('city', t, sh, ['night', 'fire'], 0.4) } }[kind];
  const k = sm(0.25, Math.min(d * 0.7, 2.2), lt), cross = sm(0.35, 0.65, k), yb = 1120;
  const Sf = (kind === 'war' ? 820 : 640) / hOf(P.from[0], P.from[3]), St = 980 / hOf(P.to[0], P.to[3]);
  let s = P.bg + `<circle cx="960" cy="560" r="${f1(300 + k * 600)}" fill="url(#${P.glow})" opacity="${f1(0.3 + 0.6 * k * (0.7 + 0.3 * Math.sin(t * 14)))}"/>`;
  s += `<path d="M0,${yb - 90} H1920 V1080 H0Z" fill="#0A0C0A" opacity="0.6"/>` + cracks(960, yb - 92, sm(0.55, 0.9, k), 7, 9, 800, '#000', P.crack);
  const sA = lerp(Sf, Sf * (kind === 'war' ? 1.15 : 1.45), k), sB = lerp(St * (kind === 'war' ? 0.85 : 0.7), St, k);
  if (cross < 1) s += fig(P.from[0], P.from[1], P.from[2], P.from[3], 960, yb, sA, t, { op: 1 - cross });
  if (cross > 0) s += fig(P.to[0], P.to[1], P.to[2], P.to[3], 960, yb, sB, t, { op: cross });
  const q = clamp((k - 0.3) / 0.5);
  if (q > 0 && q < 1) { const r = rnd(5); for (let i = 0; i < 16; i++) { const a = r() * Math.PI * 2, v = 300 + r() * 700, x = 960 + Math.cos(a) * v * q, y = 520 + Math.sin(a) * v * q * 0.7 + q * q * 300; s += kind === 'war' && i < 8 ? `<path d="M${f1(x)},${f1(y)} l18,-6 l-6,20Z" fill="#E8F8FF" stroke="${OL}" stroke-width="2" opacity="${f1(1 - q)}"/>` : `<path d="M${f1(x)},${f1(y)} l${f1(30 + r() * 30)},${f1(-10)} l-10,24Z" fill="${kind === 'she' ? '#F4F0F8' : kind === 'red' ? '#4E5E3E' : '#6E5E92'}" stroke="${OL}" stroke-width="3" opacity="${f1(1 - q)}"/>`; } }
  if (kind === 'red') s += heatHaze(t, 200, 1000, 0.25 * k, '#FFB080');
  s += embers(t, P.em, 30, 9) + `<rect width="${W}" height="${H}" fill="url(#${P.vig})" opacity="${f1(0.5 + k * 0.5)}"/>`;
  s += flashR(lt, 0.25 + (Math.min(d * 0.7, 2.2) - 0.25) * 0.5, 0.3, P.fl, 0.8);
  return wrapShake(s, [Math.sin(t * 80) * 10 * sm(0.4, 0.8, k) * (1 - sm(0.95, 1, k)), Math.cos(t * 67) * 7 * sm(0.4, 0.8, k) * (1 - sm(0.95, 1, k))]);
};
// --- қызу: термометр ---
UI.heat = (sh, t, lt) => {
  const d = lt0(sh), t1 = wAt(sh, /^жүз/), t3 = wAt(sh, /^үш/), tm = wAt(sh, /^мың/);
  let v; if (t1 != null && tm != null) { v = lt < t1 ? 40 : lt < (t3 ?? tm) ? lerp(40, 100, clamp((lt - t1) / 0.4)) : lt < tm ? lerp(100, 300, clamp((lt - t3) / 0.4)) : lerp(300, 1000, clamp((lt - tm) / 0.6)); }
  else v = lerp(40, 1000, ease.inQuad(clamp(lt / (d * 0.85))));
  const q = clamp(v / 1000);
  let s = rect(0, 0, W, H, '#1A0806') + `<circle cx="640" cy="520" r="${f1(500 + q * 300 + 30 * Math.sin(t * 8))}" fill="url(#redG)" opacity="${f1(0.5 + q * 0.5)}"/>`;
  s += `<path d="M0,900 Q960,860 1920,900 V1080 H0Z" fill="${q > 0.5 ? '#C86A2A' : '#C89A5A'}" stroke="${OL}" stroke-width="4"/>` + cracks(640, 905, q, 13, 11, 900, '#3A1A0A', q > 0.25 ? '#FFB45A' : null);
  if (q > 0.6) s += [...Array(10)].map((_, i) => `<path d="M${120 + i * 180},${960 + (i % 3) * 30} l50,-14 l20,24 l-60,10Z" fill="#E8F8FF" opacity="${f1((q - 0.6) * 2 * (0.5 + 0.5 * Math.sin(t * 5 + i)))}"/>`).join('');
  s += FG('r', 'angry', 'lift', 'red', 640, 1180, 1100, t, { dir: 1 });
  s += heatHaze(t, 120, 900, 0.15 + 0.3 * q, '#FFD0A0') + embers(t, '#FF9A4A', 20 + Math.floor(q * 30), 5);
  // термометр
  s += `<g transform="translate(1500,0)"><rect x="-70" y="250" width="140" height="610" rx="70" fill="#F4ECE4" stroke="${OL}" stroke-width="8"/><circle cx="0" cy="900" r="110" fill="#F4ECE4" stroke="${OL}" stroke-width="8"/><rect x="-42" y="${f1(860 - q * 570)}" width="84" height="${f1(q * 570 + 40)}" fill="#E8302A"/><circle cx="0" cy="900" r="82" fill="#E8302A"/>${[0, 0.25, 0.5, 0.75, 1].map(m => `<path d="M70,${f1(860 - m * 570)} h40" stroke="${OL}" stroke-width="6"/>`).join('')}</g>`;
  s += `<g transform="translate(1500,200)">${T(0, 0, Math.round(v) + '°C', { size: 110, fam: 'Oswald', wt: 700, fill: q > 0.9 ? '#FFE08A' : '#FFFFFF', stroke: OL, sw: 10 })}</g>`;
  return wrapShake(s, q > 0.9 ? [Math.sin(t * 70) * 6, Math.cos(t * 61) * 4] : [0, 0]) + `<rect width="${W}" height="${H}" fill="url(#vigR)" opacity="${f1(0.4 + q * 0.4)}"/>`;
};
// --- соқтығыс ---
UI.clash = (sh, t, lt) => {
  const kind = kindOf(sh, ['red', 'old', 'old2'], 'red'), d = lt0(sh), I = 0.5;
  const foe = kind === 'red' ? ['r', 'red'] : ['o', ''];
  let s = kind === 'red' ? BG.desert(t, Object.assign({}, sh, { flags: ['dusk'], chars: [] })).bg : BG.ruin(t, Object.assign({}, sh, { flags: [], chars: [] })).bg;
  const hh = 900, yb = 1080, q = clamp(lt / I);
  if (kind === 'old2') {
    const gx = lt < I ? lerp(260, 700, ease.inQuad(q)) : lerp(700, 380, ease.outCubic(clamp((lt - I) / 0.6)));
    s += FG('o', 'smirk', 'cross', '', 1240, yb, 1000, t, { dir: -1 });
    s += FG('g', lt < I ? 'angry' : 'shock', 'punch', '', gx, yb, hh, lt < I ? Math.min(lt, 0.18) : t, { dir: 1, rot: lt < I ? 0 : -8 });
    if (lt >= I) s += burst(980, 560, 130 * Math.max(0.2, 1 - (lt - I) * 2), '#FFF4C0', 5) + shockRing(1000, 560, clamp((lt - I) / 0.5), 500, 500, '#FFF', 30);
    return wrapShake(s, shake(lt, I, 30, 0.6)) + flashR(lt, I, 0.18, '#FFFFFF', 0.8);
  }
  const lx = lt < I ? lerp(240, 760, ease.inQuad(q)) : 760 - Math.min(lt - I, 0.4) * 160, rx = lt < I ? lerp(1680, 1160, ease.inQuad(q)) : 1160 + Math.min(lt - I, 0.4) * 160;
  if (lt < I) s += speedLines(t, 14, '#fff', 0.4, -1, 5);
  s += FG(foe[0], 'angry', 'punch', foe[1], rx, yb, hh * (foe[0] === 'o' ? 1.05 : 1), lt < I ? Math.min(lt, 0.18) : 0.18, { dir: -1 });
  s += FG('g', 'angry', 'punch', '', lx, yb, hh, lt < I ? Math.min(lt, 0.18) : 0.18, { dir: 1 });
  if (lt >= I) { const k = lt - I; s += burst(960, 520, 170 * Math.max(0.3, 1 - k * 2), '#FFF8E0', 9) + shockRing(960, 520, clamp(k / 0.6), 1400, 700, kind === 'red' ? '#FFB080' : '#C8FFB0', 50) + shockRing(960, 1000, clamp(k / 0.8), 1700, 160, '#FFF4D8', 40);
    s += debris(960, 1000, k, 4, 30, kind === 'red' ? ['#C88A5A', '#E8B07A', '#8A5A3A'] : ['#3A2A26', '#5A3A30', '#2A1A18'], 1.2) + dustCloud(960, 1060, clamp(k / 1.5), kind === 'red' ? '#D8B08A' : '#3A2A26', 14, 1500, 6);
    if (k < 0.5) s += bolt(960, 520, 300, 0, 3) + bolt(960, 520, 1700, 0, 4) + bolt(960, 520, 1900, 400, 6); }
  return wrapShake(s, shake(lt, I, 40, 0.9)) + flashR(lt, I, 0.22, '#FFFFFF', 0.95);
};
// --- Қызыл Халк лақтырады (fight red) ---
{ const _fight = UI.fight; UI.fight = (sh, t, lt) => {
  if (kindOf(sh, ['red'], '') !== 'red') return _fight(sh, t, lt);
  const d = lt0(sh), I = 0.35, F = 1.0;
  let s = BG.desert(t, Object.assign({}, sh, { flags: ['dusk'], chars: [] })).bg;
  s += `<path d="M-40,920 L80,380 L220,300 L360,360 L460,920Z" fill="#9A4E2A" stroke="${OL}" stroke-width="6"/><path d="M80,380 L220,300 L360,360 L300,420 L160,400Z" fill="#B8683A"/>`;
  s += FG('r', 'angry', lt < I ? 'lift' : 'punch', 'red', 1500, 1060, 920, lt < I ? t : 0.18, { dir: -1 });
  if (lt < I) s += FG('g', 'shock', 'up', '', 1500, 400, 520, t, { rot: 90 });
  else if (lt < F) { const q = (lt - I) / (F - I); s += FG('g', 'shock', 'up', '', lerp(1300, 260, q), lerp(420, 640, q) - Math.sin(q * Math.PI) * 120, lerp(560, 480, q), t, { rot: 90 + q * 300 }) + speedLines(t, 12, '#fff', 0.45, 1, 8); }
  else { const k = lt - F; s += burst(240, 620, 160 * Math.max(0.2, 1 - k * 2), '#FFF4C0', 4) + debris(240, 600, k, 7, 40, ['#9A4E2A', '#B8683A', '#6A3A22'], 1) + dustCloud(240, 900, clamp(k / 1.5), '#C88A5A', 14, 1100, 9); }
  return wrapShake(s, shake(lt, F, 34, 0.8)) + flashR(lt, F, 0.2, '#FFFFFF', 0.8);
}; }
// --- гамма (кәрі Халкты жұтады) ---
{ const _gamma = UI.gamma; UI.gamma = (sh, t, lt) => {
  if (!sh.args.includes('old')) return _gamma(sh, t, lt);
  const d = lt0(sh), fl = 0.3, q = clamp((lt - fl) / (d - fl)), R = lerp(60, 1500, ease.outCubic(q));
  let s = desertSky(t, sh, 'day') + desertLand(t, 'day', 760, 12, { noProps: 1 }) + `<g transform="translate(1500,760)"><path d="M-40,0 L-14,-200 H14 L40,0" stroke="#3A3A3E" stroke-width="7" fill="none"/></g>`;
  if (lt > fl) s += `<rect width="${W}" height="${H}" fill="#2A5A1A" opacity="${f1(0.5 * q)}"/><ellipse cx="1500" cy="760" rx="${f1(R)}" ry="${f1(R * 0.75)}" fill="url(#gammaG)"/>`;
  const op = 1 - sm(0.3, 0.85, q);
  s += `<g opacity="${f1(op)}">${FG('o', 'shock', 'face', '', 620, 1120, 900, t, { dir: 1, filter: lt > fl ? 'gSil' : undefined })}</g>`;
  if (q > 0.3) { const r = rnd(8); for (let i = 0; i < 40; i++) { const a = r() * 6.28, v = r() * 500 * (q - 0.3); s += `<circle cx="${f1(620 + Math.cos(a) * v + q * 300)}" cy="${f1(700 + Math.sin(a) * v * 0.8 - q * 200)}" r="${f1(4 + r() * 8)}" fill="#C8FF8A" opacity="${f1(1 - q)}"/>`; } }
  s += flashR(lt, fl, 0.6, '#F4FFE8', 1);
  return wrapShake(s, shake(lt, fl, 30, 1.2));
}; }
// --- қан құю ---
UI.blood = (sh, t, lt) => {
  const flow = kindOf(sh, ['flow'], '') === 'flow', d = lt0(sh);
  let s = blurBG('hosp', t, sh, [], 0.35);
  if (!flow) {
    s += `<rect x="360" y="120" width="1200" height="760" rx="20" fill="#06121A" stroke="#2A4A5A" stroke-width="12"/>` + T(960, 210, 'ДОНОР ІЗДЕУ · ҚАН ТОБЫ', { size: 48, fam: 'Oswald', wt: 700, fill: '#7AD8FF', ls: 5 });
    const rows = ['ДОНОР 1', 'ДОНОР 2', 'ДОНОР 3', 'ДОНОР 4', 'Б. БЭННЕР'];
    rows.forEach((n, i) => { const tin = 0.15 + i * Math.min(0.32, (d - 0.6) / 5); if (lt < tin) return; const y = 300 + i * 110, ok = i === 4, k = ease.outBack(clamp((lt - tin) / 0.2));
      s += `<rect x="440" y="${y}" width="1040" height="84" rx="10" fill="${ok ? '#0E3A12' : '#2A0E10'}" stroke="${ok ? GRN : '#E8302A'}" stroke-width="4"/>` + T(480, y + 56, n, { size: 44, fam: 'Oswald', wt: 700, fill: '#E8F4F8', anc: 'start' });
      s += `<g transform="translate(1400,${y + 42}) scale(${f1(k * 100) / 100})">${ok ? `<circle r="34" fill="${GRN}"/><path d="M-16,0 L-4,14 L18,-14" stroke="#0A2A0A" stroke-width="9" fill="none"/>` : `<circle r="34" fill="#E8302A"/><path d="M-14,-14 L14,14 M14,-14 L-14,14" stroke="#fff" stroke-width="9"/>`}</g>`;
      if (ok) s += T(1100, y + 56, 'СӘЙКЕС', { size: 44, fam: 'Oswald', wt: 700, fill: GRN }); });
    return s + scan(0.12, 5);
  }
  // тамшылатқыш: жасыл қан
  s += `<g transform="translate(560,170)"><path d="M-90,0 H90 V260 Q0,320 -90,260Z" fill="#E8F4E8" stroke="${OL}" stroke-width="7" opacity="0.95"/><path d="M-80,${f1(60 + clamp(lt / d) * 60)} H80 V255 Q0,312 -80,255Z" fill="#4ADA3A"/><circle cx="0" cy="${f1(140 + clamp(lt / d) * 40)}" r="160" fill="url(#greenG)" opacity="0.6"/>${T(0, 40, 'ГАММА', { size: 30, fam: 'Oswald', wt: 700, fill: '#1A3A1A' })}</g>`;
  const P = [[560, 470], [600, 640], [820, 760], [1100, 720], [1280, 820]];
  let dd = `M${P[0][0]},${P[0][1]}`; for (let i = 1; i < P.length; i++) dd += ` L${P[i][0]},${P[i][1]}`;
  s += `<path d="${dd}" stroke="${OL}" stroke-width="22" fill="none" stroke-linejoin="round"/><path d="${dd}" stroke="#E8F4E8" stroke-width="12" fill="none" stroke-linejoin="round"/>`;
  const k = clamp(lt / (d * 0.6)); s += `<path d="${dd}" stroke="#4ADA3A" stroke-width="10" fill="none" stroke-linejoin="round" pathLength="1" stroke-dasharray="${f1(k)} 1"/>`;
  for (let i = 0; i < 8; i++) { const ph = (lt * 0.8 + i / 8) % 1; if (ph > k) continue; const seg = ph * 4, j = Math.min(3, Math.floor(seg)), u = seg - j, x = lerp(P[j][0], P[j + 1][0], u), y = lerp(P[j][1], P[j + 1][1], u); s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="9" fill="#C8FF8A"/>`; }
  s += `<rect x="1000" y="880" width="900" height="60" rx="10" fill="#E8ECF0" stroke="${OL}" stroke-width="6"/><g transform="translate(1820,870) rotate(-90) scale(0.85)">${person('w', 'sleepy', '', 'law', { t, seed: 2, k: 0.85 })}</g>`;
  s += `<g transform="translate(1560,200)"><rect x="-200" y="-90" width="400" height="180" rx="14" fill="#06121A" stroke="#2A4A5A" stroke-width="8"/>`;
  let ecg = ''; for (let x = -180; x <= 180; x += 8) { const ph = ((x + 180) / 360 * 3 - lt * 1.3) % 1, pp = ph < 0 ? ph + 1 : ph, y = pp < 0.06 ? -Math.sin(pp / 0.06 * Math.PI) * 60 : 0; ecg += (ecg ? ' L' : 'M') + x + ',' + f1(y); }
  s += `<path d="${ecg}" stroke="${lt > d * 0.6 ? GRN : '#E8302A'}" stroke-width="5" fill="none"/></g>`;
  return s + `<rect width="${W}" height="${H}" fill="url(#vigG)" opacity="${f1(0.3 + 0.4 * k)}"/>`;
};
// --- үкім ---
UI.verdict = (sh, t, lt) => {
  const I = 0.55, d = lt0(sh);
  let s = blurBG('court', t, sh, [], 0.35);
  const a = lt < I ? lerp(-10, -60, ease.outQuad(clamp(lt / (I * 0.7)))) + (lt > I * 0.7 ? lerp(-60, 10, (lt - I * 0.7) / (I * 0.3)) : 0) : 10;
  s += `<rect x="560" y="760" width="800" height="120" rx="14" fill="#6A3A20" stroke="${OL}" stroke-width="7"/><ellipse cx="960" cy="760" rx="170" ry="40" fill="#5A3018" stroke="${OL}" stroke-width="6"/>`;
  s += `<g transform="translate(1260,560) rotate(${f1(a)})"><rect x="-40" y="-30" width="440" height="56" rx="18" fill="#7A4A26" stroke="${OL}" stroke-width="7" transform="translate(-440,0)"/><rect x="-560" y="-110" width="220" height="200" rx="30" fill="#8A5A30" stroke="${OL}" stroke-width="8"/><path d="M-540,-60 H-360 M-540,40 H-360" stroke="#C8A060" stroke-width="12"/></g>`;
  if (lt >= I) { const k = lt - I; s += shockRing(960, 740, clamp(k / 0.5), 700, 140, '#FFF4D8', 30) + burst(960, 720, 90 * Math.max(0, 1 - k * 3), '#FFF4C0', 2);
    const kk = ease.outBack(clamp((k - 0.1) / 0.25)); if (k > 0.1) s += `<g transform="translate(960,330) rotate(-6) scale(${f1(lerp(2.5, 1, kk) * 100) / 100})" opacity="${f1(clamp((k - 0.1) / 0.1))}"><rect x="-380" y="-110" width="760" height="200" fill="none" stroke="${GRN}" stroke-width="16"/>${T(0, 50, 'ЕРКІН', { size: 170, fam: 'Oswald', wt: 700, fill: GRN, stroke: OL, sw: 8, ls: 16 })}</g>`; }
  return wrapShake(s, shake(lt, I, 18, 0.4)) + flashR(lt, I, 0.12, '#FFFFFF', 0.5);
};
// --- голограмма-хабар ---
UI.holo = (sh, t, lt) => {
  const warn = kindOf(sh, ['warn'], '') === 'warn', col = warn ? '#FF6A5A' : '#7AE8FF';
  let s = rect(0, 0, W, H, '#060A12') + [...Array(12)].map((_, i) => `<path d="M${i * 170},0 V1080" stroke="#14203A" stroke-width="6"/>`).join('');
  s += `<ellipse cx="960" cy="960" rx="420" ry="80" fill="#14203A" stroke="${OL}" stroke-width="6"/><ellipse cx="960" cy="950" rx="360" ry="60" fill="${col}" opacity="0.35"/>`;
  s += `<path d="M640,950 L800,160 H1120 L1280,950Z" fill="${col}" opacity="0.12"/>`;
  const fl = Math.sin(t * 37) > 0.92 ? 18 : 0;
  s += `<g opacity="${f1(0.75 + 0.1 * Math.sin(t * 9))}" transform="translate(${fl},0)"><g filter="url(#gCCTV)">${FG('x', warn ? 'angry' : 'sad', warn ? 'point' : '', 'stone', 960, 940, 760, t, { dir: 1, talk: 1 })}</g></g>`;
  s += `<rect x="600" y="160" width="720" height="790" fill="${col}" opacity="0.18"/>`;
  for (let y = 160; y < 950; y += 8) s += `<rect x="600" y="${y}" width="720" height="2" fill="#000" opacity="0.3"/>`;
  s += T(960, 110, warn ? '⚠ АПАТ ЕМЕС' : 'АРЕНА ПЛАНЕТАСЫ · ХАБАР', { size: 52, fam: 'Oswald', wt: 700, fill: col, ls: 6 });
  return s + `<rect width="${W}" height="${H}" fill="url(#vig)"/>`;
};
// --- жарылыс (планета / ядро) ---
UI.boom = (sh, t, lt) => {
  const core = kindOf(sh, ['core'], '') === 'core', d = lt0(sh);
  if (core) {
    const I = Math.min(d * 0.7, 3.2), k = clamp(lt / I);
    let s = rect(0, 0, W, H, '#0E1014') + [...Array(8)].map((_, i) => `<path d="M${i * 280},0 L${i * 280 + 120},1080" stroke="#1E2228" stroke-width="40"/>`).join('');
    s += `<g transform="translate(960,560)"><rect x="-300" y="-380" width="600" height="760" rx="40" fill="#2A2E36" stroke="${OL}" stroke-width="10"/><circle r="${f1(280 + 40 * k)}" fill="url(#greenG)" opacity="${f1(0.6 + 0.4 * Math.sin(t * (6 + k * 30)))}"/><circle r="180" fill="#C8FF8A" stroke="${OL}" stroke-width="8"/>${cracks(0, 0, k, 3, 10, 260, '#0A1A0A', '#FFFFFF')}</g>`;
    s += [...Array(Math.floor(k * 10))].map((_, i) => { const r = rnd(i + Math.floor(t * 10)); return bolt(960 + (r() - 0.5) * 300, 560 + (r() - 0.5) * 300, 960 + (r() - 0.5) * 900, 560 + (r() - 0.5) * 700, i + 7, '#C8FF8A', 4); }).join('');
    s += `<rect width="${W}" height="${H}" fill="#E8302A" opacity="${f1(0.15 * (Math.sin(t * 8) > 0 ? 1 : 0))}"/>` + T(960, 120, 'ЯДРО: ҚАУІП', { size: 64, fam: 'Oswald', wt: 700, fill: '#FF5A4A', ls: 8, op: Math.sin(t * 8) > 0 ? 1 : 0.4 });
    if (lt > I) { const q = lt - I; s += `<circle cx="960" cy="560" r="${f1(q * 2200)}" fill="#F4FFE8" opacity="${f1(Math.max(0, 1 - q))}"/>`; }
    return wrapShake(s, [Math.sin(t * 60) * 6 * k, Math.cos(t * 53) * 4 * k]) + `<rect width="${W}" height="${H}" fill="url(#vig)"/>`;
  }
  const I = Math.min(0.9, d * 0.35), q = clamp((lt - I) / (d - I));
  let s = rect(0, 0, W, H, '#05040A') + stars(t, 220, 41, 1080);
  s += `<circle cx="960" cy="1250" r="900" fill="#C8643A" stroke="${OL}" stroke-width="8"/><circle cx="960" cy="1250" r="900" fill="#8A2A1A" opacity="0.35"/><path d="M200,900 Q600,760 1100,820 T1760,900" stroke="#E89A5A" stroke-width="30" fill="none" opacity="0.4"/>`;
  s += ship(lerp(700, 950, clamp(lt / I)), lerp(260, 420, clamp(lt / I)), 0.5, 20, t, { trail: '#FF8A3A' });
  if (lt > I) { s += `<circle cx="960" cy="460" r="${f1(60 + q * 900)}" fill="url(#gammaG)" opacity="${f1(1 - q * 0.6)}"/>` + shockRing(960, 500, q, 1300, 300, '#FFF4D8', 60) + shockRing(960, 500, clamp(q * 1.4), 900, 900, '#C8FF8A', 30) + debris(960, 460, q * 1.2, 5, 40, ['#5A5E66', '#8A929E', '#C8643A'], 1); }
  return wrapShake(s, shake(lt, I, 30, 1)) + flashR(lt, I, 0.35, '#FFFFFF', 1);
};
// --- әскери кеме ---
UI.fleet = (sh, t, lt) => {
  const city = kindOf(sh, ['city', 'space'], 'space') === 'city', d = lt0(sh), k = clamp(lt / d);
  if (!city) {
    let s = rect(0, 0, W, H, '#03040C') + stars(t, 200, 9, 1080) + speedLines(t, 16, '#C8D8FF', 0.25, 1, 4) + earth(lerp(1700, 1560, k), 540, lerp(120, 260, k), t);
    s += Wd.warShip(lerp(500, 900, k), lerp(560, 520, k), lerp(1.1, 0.9, k), t) + Wd.warShip(lerp(200, 500, k), 300, 0.4, t + 1) + Wd.warShip(lerp(260, 540, k), 820, 0.35, t + 2);
    return s;
  }
  let s = BG.city(t, Object.assign({}, sh, { flags: [], chars: [] })).bg;
  const y = lerp(-200, 260, ease.outCubic(clamp(lt / (d * 0.7)))), sc = lerp(1.9, 1.7, k);
  s += `<rect width="${W}" height="${f1(y + 200)}" fill="#0A0E1A" opacity="${f1(0.35 * clamp(lt / d))}"/><ellipse cx="960" cy="900" rx="${f1(900 * clamp(lt / d))}" ry="80" fill="#000" opacity="0.25"/>`;
  s += Wd.warShip(960, y, sc, t) + `<path d="M760,${f1(y + 130)} L560,1080 H1360 L1160,${f1(y + 130)}Z" fill="#7CFF6A" opacity="${f1(0.08 + 0.04 * Math.sin(t * 5))}"/>`;
  return wrapShake(s, [Math.sin(t * 40) * 3, Math.cos(t * 37) * 3]) + `<rect width="${W}" height="${H}" fill="url(#vig)"/>`;
};
// --- аспандағы бейне ---
UI.ultim = (sh, t, lt) => {
  const d = lt0(sh), k = ease.outCubic(clamp(lt / 0.8));
  let s = BG.city(t, Object.assign({}, sh, { flags: [], chars: [] })).bg + Wd.warShip(1500, 120, 0.6, t);
  const sp = castSpec('g', 'war', 0, {}), S = 2.7, hc = sp.leg + sp.torso + sp.neck + sp.ry * 0.82;
  const fl = Math.sin(t * 31) > 0.9 ? 14 : 0;
  s += `<g opacity="${f1(0.72 * k)}" transform="translate(${fl},0)"><g transform="translate(960,${f1(220 + hc * S)}) scale(${S})">${person('g', 'angry', '', 'war', { t, seed: 1, k: S, talk: 1 })}</g></g><rect width="${W}" height="${H}" fill="#3AFF6A" opacity="${f1(0.12 * k)}" style="mix-blend-mode:screen"/>`;
  s += `<g opacity="${f1(0.3 * k)}">` + [...Array(60)].map((_, i) => `<rect x="0" y="${i * 14}" width="${W}" height="3" fill="#7CFF6A"/>`).join('') + `</g>`;
  s += `<path d="M960,120 L700,880 H1220Z" fill="#7CFF6A" opacity="${f1(0.06 * k)}"/>`;
  return s + `<rect width="${W}" height="${H}" fill="url(#vigG)" opacity="0.5"/>`;
};
// --- робот ---
UI.mech = (sh, t, lt) => {
  const rip = kindOf(sh, ['rip'], '') === 'rip', d = lt0(sh), I = 0.6;
  let s = BG.city(t, Object.assign({}, sh, { flags: ['smoke'], chars: [] })).bg;
  if (!rip) {
    const x = lerp(1700, 1360, clamp(lt / (d * 0.6))), step = Math.abs(Math.sin(lt * 4));
    s += robot(x, 1060, 0.95, t, { punch: clamp((lt - d * 0.6) / 0.3) });
    s += FG('g', 'angry', '', '', 520, 1060, 760, t, { dir: 1 }) + dustCloud(x, 1060, 0.3 + step * 0.2, '#6A6A70', 8, 600, 3);
    return wrapShake(s, [0, step > 0.96 ? 10 : 0]);
  }
  const off = lt > I;
  s += robot(1300 + (off ? Math.min(lt - I, 0.5) * 200 : 0), 1060, 0.95, t, { armOff: off, rot: off ? Math.min(lt - I, 0.5) * 16 : 0 });
  s += FG('g', 'angry', off ? 'lift' : 'punch', '', 780, 1060, 820, lt < I ? Math.min(lt, 0.18) : t, { dir: 1 });
  if (off) { const q = lt - I, ax = 780 - 200 - q * 100, ay = 300 - q * 60; s += `<g transform="translate(${f1(ax)},${f1(ay)}) rotate(${f1(-40 - q * 120)})">` + limb([0, 0], [-120, 160], 80, '#5A7A9A') + limb([-120, 160], [-130, 320], 70, '#34465C') + `<circle cx="-130" cy="330" r="60" fill="#5A7A9A" stroke="${OL}" stroke-width="7"/></g>` + burst(1080, 300, 110 * Math.max(0, 1 - q * 2.5), '#FFE08A', 6) + debris(1080, 320, q, 3, 22, ['#5A7A9A', '#34465C', '#C8CCD4'], 0.8); }
  return wrapShake(s, shake(lt, I, 26, 0.6)) + flashR(lt, I, 0.15, '#FFFFFF', 0.6);
};
// --- сиқыр-шынжыр ---
UI.spell = (sh, t, lt) => {
  const brk = kindOf(sh, ['break'], '') === 'break', d = lt0(sh), I = 0.55;
  let s = BG.city(t, Object.assign({}, sh, { flags: ['night', 'smoke'], chars: [] })).bg + rect(0, 0, W, H, '#1A0A2A', 'opacity="0.35"');
  const gx = 1100, gy = 1070, gH = 880, on = !brk || lt < I, k = brk ? 1 : ease.outCubic(clamp(lt / 1));
  s += FG('c', 'angry', 'point', 'mage', brk && lt > I ? 300 - Math.min(lt - I, 0.6) * 300 : 380, 1060, 560, t, { dir: 1, rot: brk && lt > I ? -Math.min(lt - I, 0.6) * 60 : 0 });
  s += `<circle cx="560" cy="700" r="${f1(60 + 10 * Math.sin(t * 9))}" fill="#FFD84A" opacity="0.5"/>`;
  s += FG('g', 'angry', brk && lt > I ? 'lift' : 'cross', '', gx, gy, gH, t, { dir: -1 });
  if (on) {
    for (let i = 0; i < 3; i++) { const cy = gy - gH * (0.3 + i * 0.22), rx = 300 * k, a = t * (60 + i * 30) * (i % 2 ? -1 : 1); s += `<g transform="translate(${gx},${f1(cy)})"><ellipse rx="${f1(rx)}" ry="${f1(rx * 0.22)}" fill="none" stroke="#FFD84A" stroke-width="12" opacity="0.9"/><ellipse rx="${f1(rx)}" ry="${f1(rx * 0.22)}" fill="none" stroke="#FFF4C0" stroke-width="4" stroke-dasharray="30 20" transform="rotate(${f1(a % 360) * 0.02})"/></g>`; }
    s += `<path d="M560,700 Q800,${f1(560 + Math.sin(t * 5) * 40)} ${gx - 200},${gy - gH * 0.5}" stroke="#FFD84A" stroke-width="10" fill="none" opacity="0.8"/>` + `<circle cx="${gx}" cy="${gy - gH * 0.5}" r="500" fill="#FFD84A" opacity="0.12"/>`;
  } else { const q = lt - I, r = rnd(3); for (let i = 0; i < 40; i++) { const a = r() * 6.28, v = 200 + r() * 900; s += `<path d="M${f1(gx + Math.cos(a) * v * q)},${f1(gy - gH * 0.5 + Math.sin(a) * v * q * 0.6)} l20,-8 l-6,22Z" fill="#FFD84A" opacity="${f1(Math.max(0, 1 - q))}"/>`; } s += shockRing(gx, gy - gH * 0.5, clamp(q / 0.6), 1200, 500, '#FFF4C0', 40); }
  return wrapShake(s, brk ? shake(lt, I, 30, 0.7) : [0, 0]) + (brk ? flashR(lt, I, 0.25, '#FFF8D8', 0.9) : '');
};
// --- спутник сәулесі ---
UI.beam = (sh, t, lt) => {
  const kind = kindOf(sh, ['hold', 'calm'], 'hit'), d = lt0(sh);
  const calm = kind === 'calm';
  let s = calm ? BG.stadium(t, Object.assign({}, sh, { flags: [], chars: [] })).bg : BG.city(t, Object.assign({}, sh, { flags: ['night', 'smoke'], chars: [] })).bg;
  s += rect(0, 0, W, H, '#020818', 'opacity="0.35"');
  const k = ease.outCubic(clamp(lt / 0.35)), gx = 960, gy = 1060, w = (calm ? 160 : 230) * k * (1 + 0.08 * Math.sin(t * 30));
  if (!calm) s += satellite(960, 90, 0.45, t);
  s += `<path d="M${f1(gx - w * 0.3)},100 L${f1(gx - w)},${gy} H${f1(gx + w)} L${f1(gx + w * 0.3)},100Z" fill="#9AF8FF" opacity="${calm ? 0.35 : 0.55}"/><path d="M${f1(gx - w * 0.12)},100 L${f1(gx - w * 0.4)},${gy} H${f1(gx + w * 0.4)} L${f1(gx + w * 0.12)},100Z" fill="#F4FFFF" opacity="0.8"/>`;
  s += `<ellipse cx="${gx}" cy="${gy}" rx="${f1(w * 2.4)}" ry="${f1(w * 0.4)}" fill="#9AF8FF" opacity="0.5"/>` + (calm ? '' : cracks(gx, gy, k, 5, 11, 900, '#0A1A2A', '#9AF8FF'));
  const up = kind === 'hold' && lt > d * 0.55;
  s += FG('g', calm ? 'sad' : 'angry', up ? 'lift' : 'kneel', '', gx, gy, up ? 820 : 760, t, { dir: 1 });
  if (!calm) for (let i = 0; i < 5; i++) { const r = rnd(i + Math.floor(t * 14)); s += bolt(gx + (r() - 0.5) * 200, gy - 200 - r() * 500, gx + (r() - 0.5) * 900, gy - r() * 300, i + 11, '#E8FFFF', 5); }
  if (up) s += shockRing(gx, gy - 400, clamp((lt - d * 0.55) / 0.6), 1200, 500, '#C8FFB0', 40) + `<circle cx="${gx}" cy="${gy - 420}" r="520" fill="url(#greenG)" opacity="0.6"/>`;
  return wrapShake(s, calm ? [0, 0] : [Math.sin(t * 55) * 7, Math.cos(t * 49) * 5]) + flashR(lt, 0, 0.25, '#F4FFFF', 0.9) + (up ? flashR(lt, d * 0.55, 0.25, '#E8FFD8', 0.7) : '');
};
// --- үнсіз трибуна ---
UI.crowd = (sh, t, lt) => {
  const z = 1 + 0.04 * clamp(lt / lt0(sh));
  let s = BG.stadium(t, Object.assign({}, sh, { flags: [], chars: [] })).bg + rect(0, 0, W, H, '#05060E', 'opacity="0.35"');
  let g = '';
  for (let i = 0; i < 7; i++) g += fig('k', i % 3 === 1 ? 'sad' : 'shock', '', '', 140 + i * 275, 1500, 1.25, t, { seed: i + 4, extra: { scene: 'stadium' } });
  for (let i = 0; i < 5; i++) g += fig('k', i % 2 ? 'shock' : 'sad', '', '', 280 + i * 340, 1900, 1.9, t, { seed: i + 11, extra: { scene: 'stadium' } });
  s += `<g transform="translate(960,540) scale(${f1(z * 1000) / 1000}) translate(-960,-540)">${g}</g>`;
  return s + `<rect width="${W}" height="${H}" fill="url(#vig)"/>`;
};
// --- жер сілкінісі ---
UI.quake = (sh, t, lt) => {
  const stop = kindOf(sh, ['stop'], '') === 'stop', d = lt0(sh), k = stop ? 1 - sm(0.1, d * 0.8, lt) : sm(0.1, d * 0.8, lt);
  let s = BG.city(t, Object.assign({}, sh, { flags: stop ? [] : ['smoke'], chars: [] })).bg;
  const tilt = stop ? 0 : k * 4;
  s = `<g transform="rotate(${f1(Math.sin(t * 9) * tilt * 0.3)},960,1080)">${s}</g>`;
  s += cracks(960, 960, k, 21, 14, 1600, '#0A1A0A', '#7CFF4A') + cracks(400, 1000, k * 0.8, 23, 8, 700, '#0A1A0A', '#7CFF4A') + cracks(1500, 1000, k * 0.8, 25, 8, 700, '#0A1A0A', '#7CFF4A');
  s += `<ellipse cx="960" cy="980" rx="${f1(1000 * k)}" ry="${f1(160 * k)}" fill="url(#greenG)" opacity="${f1(0.6 * k)}"/>`;
  if (!stop) s += debris(960, 300, (lt * 0.7) % 1, Math.floor(lt * 1.4) + 3, 24, ['#5A5A60', '#3A3A40', '#8A8A90'], 0.6) + dustCloud(960, 1000, k, '#4A4448', 12, 1600, 7);
  return wrapShake(s, [Math.sin(t * 50) * 14 * k, Math.cos(t * 43) * 9 * k]) + `<rect width="${W}" height="${H}" fill="url(#vigG)" opacity="${f1(0.3 + 0.5 * k)}"/>`;
};
// --- уақыт есігі ---
function vortex(cx, cy, R, t, col1 = '#7AE8FF', col2 = '#C88AFF') { let s = `<circle cx="${cx}" cy="${cy}" r="${f1(R * 1.2)}" fill="url(#holoG)"/>`; for (let i = 0; i < 9; i++) { const r = R * (1 - i / 9), a = t * (40 + i * 25) * (i % 2 ? 1 : -1); s += `<ellipse cx="${cx}" cy="${cy}" rx="${f1(r)}" ry="${f1(r * 0.92)}" fill="none" stroke="${i % 2 ? col1 : col2}" stroke-width="${f1(6 + i)}" stroke-dasharray="${f1(r * 0.6)} ${f1(r * 0.3)}" transform="rotate(${f1(a % 360)},${cx},${cy})" opacity="${f1(0.4 + i * 0.06)}"/>`; } s += `<circle cx="${cx}" cy="${cy}" r="${f1(R * 0.12)}" fill="#FFFFFF"/>`; for (let i = 0; i < 12; i++) { const a = i / 12 * 6.28 + t * 0.5; s += T(cx + Math.cos(a) * R * 0.78, cy + Math.sin(a) * R * 0.72 + 14, ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'][i], { size: 36, fam: 'Oswald', wt: 700, fill: '#E8F8FF', op: 0.6 }); } return s; }
UI.portal = (sh, t, lt) => {
  const kind = kindOf(sh, ['back', 'home'], 'go'), d = lt0(sh), k = clamp(lt / d);
  if (kind === 'go') { let s = rect(0, 0, W, H, '#05041A') + vortex(960, 540, 900, t) + speedLines(t, 20, '#E8F8FF', 0.35, -1, 7);
    s += FG('g', 'shock', 'up', 'smart', 960, lerp(900, 760, k), lerp(700, 260, ease.inQuad(k)), t, { rot: lt * 200 });
    return s + flashR(lt, 0, 0.3, '#E8F8FF', 0.8); }
  if (kind === 'back') { let s = BG.ruin(t, Object.assign({}, sh, { flags: [], chars: [] })).bg + vortex(1420, 520, 420, t, '#7CFF4A', '#C8FF8A');
    const I = 0.6, q = clamp((lt - I) / (d - I));
    s += FG('g', 'angry', lt < I ? 'punch' : 'cross', 'smart', 620, 1060, 820, lt < I ? Math.min(lt, 0.18) : t, { dir: 1 });
    s += `<g opacity="${f1(1 - sm(0.5, 1, q))}">${FG('o', 'shock', 'up', '', lerp(1000, 1420, ease.inCubic(q)), lerp(1060, 700, q), lerp(880, 80, ease.inQuad(q)), t, { dir: -1, rot: q * 360 })}</g>`;
    return wrapShake(s, shake(lt, I, 22, 0.5)) + flashR(lt, I, 0.15, '#FFFFFF', 0.6); }
  let s = BG.lab(t, Object.assign({}, sh, { flags: ['night'], chars: [] })).bg + `<g opacity="${f1(1 - sm(0.5, 1, k))}">${vortex(960, 520, lerp(500, 60, sm(0.4, 1, k)), t)}</g>`;
  s += FG('g', 'sad', '', 'smart', 960, 1040, 820, t, { op: sm(0.05, 0.35, k) });
  return s + flashR(lt, 0, 0.35, '#E8F8FF', 0.8);
};
// --- зират (3-бөлім тизері) ---
UI.grave = (sh, t, lt) => {
  const kind = kindOf(sh, ['mourn', 'rise'], 'calm'), d = lt0(sh);
  const lf = (Math.sin(t * 1.7) > 0.97 || (lt > 0.2 && lt < 0.32)) ? 1 : 0;
  let s = `<rect width="${W}" height="${H}" fill="url(#skyN)"/>` + rect(0, 0, W, H, '#0A0E1A', 'opacity="0.5"') + moon(1600, 160, 50);
  s += `<path d="M0,740 Q960,700 1920,740 V1080 H0Z" fill="#1E2A22" stroke="${OL}" stroke-width="4"/>`;
  s += `<g stroke="#0E1410" stroke-linecap="round" fill="none"><path d="M260,760 L270,360 M268,480 L180,380 M270,420 L360,330 M266,560 L340,500" stroke-width="22"/></g>`;
  [[520, 780, 0.6], [1380, 770, 0.65], [1700, 800, 0.55], [180, 820, 0.5]].forEach(([x, y, sc]) => s += `<g transform="translate(${x},${y}) scale(${sc})"><path d="M-80,0 V-160 Q0,-230 80,-160 V0Z" fill="#4A4E58" stroke="${OL}" stroke-width="6"/></g>`);
  const gx = kind === 'mourn' ? 1120 : 960;
  s += `<g transform="translate(${gx},900)"><path d="M-130,0 V-260 Q0,-360 130,-260 V0Z" fill="#6A6E7A" stroke="${OL}" stroke-width="7"/><path d="M0,-280 V-160 M-50,-230 H50" stroke="#3A3E48" stroke-width="12"/>${T(0, -90, 'Б. Б.', { size: 44, fam: 'Oswald', wt: 700, fill: '#2A2E38' })}</g><path d="M${gx - 220},910 Q${gx},870 ${gx + 220},910 V960 H${gx - 220}Z" fill="#2A1E16" stroke="${OL}" stroke-width="4"/>`;
  if (kind === 'mourn') s += FG('b', 'sad', '', '', 700, 1000, 620, t, { dir: 1, extra: { scene: 'park' } });
  if (kind === 'rise') { const k = sm(0.3, d * 0.7, lt); s += cracks(gx, 930, k, 9, 9, 600, '#0A0A0A', '#7CFF4A') + `<ellipse cx="${gx}" cy="930" rx="${f1(300 * k)}" ry="${f1(60 * k)}" fill="url(#greenG)" opacity="${f1(k)}"/><circle cx="${gx}" cy="800" r="${f1(500 * k)}" fill="url(#greenG)" opacity="${f1(0.4 * k)}"/>`;
    if (lt > d * 0.6) { const q = clamp((lt - d * 0.6) / 0.3); s += rect(0, 0, W, H, '#000', `opacity="${f1(0.6 * q)}"`) + [-1, 1].map(g => `<ellipse cx="${960 + g * 120}" cy="500" rx="${f1(70 * q)}" ry="${f1(28 * q)}" fill="#C8FF8A"/><circle cx="${960 + g * 120}" cy="500" r="${f1(160 * q)}" fill="url(#greenG)"/>`).join(''); } }
  s += rainFx(t, 1) + (lf ? rect(0, 0, W, H, '#E8F0FF', 'opacity="0.55"') + bolt(1300, 0, 1200, 600, 9, '#F4F8FF', 7) : '');
  return wrapShake(s, kind === 'rise' ? shake(lt, d * 0.6, 20, 0.6) : [0, 0]) + `<rect width="${W}" height="${H}" fill="url(#vig)"/>`;
};
// --- превью ---
UI.thumb = (sh, t, lt) => {
  let s = `<clipPath id="thL"><path d="M0,0 L1000,0 L820,1080 L0,1080Z"/></clipPath><g clip-path="url(#thL)">${BG.desert(0.5, { flags: ['dusk'], chars: [], t0: 0 }).bg}<rect width="${W}" height="${H}" fill="#5A0A06" opacity="0.45"/><circle cx="460" cy="520" r="620" fill="url(#redG)"/>`;
  const rp = castSpec('r', 'red', 0, {}), R = 2.45, rh = rp.leg + rp.torso + rp.neck + rp.ry * 0.82;
  s += `<g transform="translate(470,${f1(500 + rh * R)}) scale(${R})">${person('r', 'angry', 'lift', 'red', { t: 0.3, seed: 1, k: R, gaze: 0.4, dir: 1 })}</g>` + embers(0.5, '#FF8A3A', 30, 3) + `</g>`;
  s += `<clipPath id="thR"><path d="M1000,0 L1920,0 L1920,1080 L820,1080Z"/></clipPath><g clip-path="url(#thR)">${BG.city(0.5, { flags: ['night', 'fire'], chars: [], t0: 0 }).bg}<rect width="${W}" height="${H}" fill="#06140A" opacity="0.35"/><circle cx="1420" cy="540" r="620" fill="url(#greenG)" opacity="0.9"/>`;
  const gp = castSpec('g', 'war', 0, {}), G = 2.45, gh = gp.leg + gp.torso + gp.neck + gp.ry * 0.82;
  s += `<g transform="translate(1440,${f1(500 + gh * G)}) scale(${G})">${person('g', 'angry', 'lift', 'war', { t: 0.3, seed: 1, k: G, gaze: -0.4, dir: -1 })}</g>` + debris(1440, 1080, 0.35, 4, 30, ['#5A5A60', '#3A3A40', '#8A8A90'], 0.9) + `</g>`;
  s += `<path d="M1000,0 L820,1080" stroke="#FFD84A" stroke-width="34"/><path d="M1000,0 L820,1080" stroke="${OL}" stroke-width="8" transform="translate(-22,0)"/><path d="M1000,0 L820,1080" stroke="${OL}" stroke-width="8" transform="translate(22,0)"/>`;
  s += `<rect width="${W}" height="${H}" fill="url(#vig)" opacity="0.6"/>`;
  s += `<g transform="translate(910,560)"><circle r="120" fill="#FFD84A" stroke="${OL}" stroke-width="12"/>${T(0, 40, 'VS', { size: 110, fam: 'Montserrat', wt: 900, fill: '#1A1410' })}</g>`;
  s += `<g transform="translate(470,170) rotate(-4)">${T(0, 0, 'ҚЫЗЫЛ', { size: 170, fam: 'Montserrat', wt: 900, fill: '#FF4A3A', stroke: OL, sw: 26 })}</g>`;
  s += `<g transform="translate(1440,1010) rotate(-4)">${T(0, 0, 'ХАЛК 2', { size: 200, fam: 'Montserrat', wt: 900, fill: GRN, stroke: OL, sw: 28 })}</g>`;
  return s;
};
