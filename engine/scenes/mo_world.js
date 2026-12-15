// Локации «Molodoy»: Семей (Ертіс, аспалы көпір), үй, компьютер клубы, жергілікті LAN, буткэмп, Белград,
// үлкен арена (Сингапур/Чэнду/Кёльн/Бухарест/Гонконг), сахна, Рио, Астана әуежайы, Астана кешкі.
// Загружается ПОСЛЕ hk_world.js: дополняет window.SMW.BG и DEFS.
(function () {
const B = window.SM, Wd = window.SMW, { W, H, OL, f1, rnd, T, clamp, lerp, ease } = B;
const { BG, stars, cloudD, rect, tree, smokeFx, snowFx, skyline } = Wd;
const SW = 3;
Wd.DEFS = Wd.DEFS.replace('</defs>', `
 <linearGradient id="skyW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8EA6C2"/><stop offset="1" stop-color="#DCE4EC"/></linearGradient>
 <linearGradient id="skyWD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A2E5A"/><stop offset="0.55" stop-color="#8A6A8A"/><stop offset="1" stop-color="#F2A87A"/></linearGradient>
 <linearGradient id="skyWN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070B1E"/><stop offset="1" stop-color="#1E2A4A"/></linearGradient>
 <linearGradient id="skyRio" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A8AD8"/><stop offset="0.7" stop-color="#9AD0F0"/><stop offset="1" stop-color="#FFE8B8"/></linearGradient>
 <linearGradient id="skyBel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A3A6A"/><stop offset="0.6" stop-color="#C87A6A"/><stop offset="1" stop-color="#F6C27A"/></linearGradient>
 <linearGradient id="skyAst" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1A2250"/><stop offset="0.55" stop-color="#5A4A8A"/><stop offset="1" stop-color="#F29A6A"/></linearGradient>
 <linearGradient id="arenaG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05060E"/><stop offset="1" stop-color="#12142A"/></linearGradient>
 <linearGradient id="riverG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5A7A9A"/><stop offset="1" stop-color="#2A3E5A"/></linearGradient>
 <linearGradient id="beamC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0.55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
 <linearGradient id="glassG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9AC8E8"/><stop offset="1" stop-color="#5A86AA"/></linearGradient>
 <radialGradient id="scrG" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#9AD8FF" stop-opacity="0.55"/><stop offset="1" stop-color="#5AB4FF" stop-opacity="0"/></radialGradient>
 <radialGradient id="goldG" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#FFE08A" stop-opacity="0.75"/><stop offset="1" stop-color="#FFB83A" stop-opacity="0"/></radialGradient>
</defs>`);
const tod = sh => { const F = sh.flags || []; return F.includes('night') ? 'night' : F.includes('dusk') ? 'dusk' : 'day'; };
const has = (sh, f) => (sh.flags || []).includes(f);

// ===== Қазақстан туы (жеңілдетілген): көгілдір өріс, күн + шапқыт, қыран, ою жолағы =====
function kzFlag(x, y, w, t = 0, o = {}) {
  const h = w * 0.5, wave = o.wave == null ? 1 : o.wave, ph = t * 4 + (o.seed || 0);
  const dy = i => Math.sin(ph + i * 0.9) * h * 0.05 * wave;
  let d = `M0,${f1(dy(0))}`; for (let i = 1; i <= 6; i++) d += ` L${f1(w * i / 6)},${f1(dy(i))}`; d += ` L${f1(w)},${f1(h + dy(6))}`; for (let i = 5; i >= 0; i--) d += ` L${f1(w * i / 6)},${f1(h + dy(i))}`; d += 'Z';
  const cx = w * 0.56, cy = h * 0.42 + dy(3.4), r = h * 0.17;
  let s = `<g transform="translate(${f1(x)},${f1(y)})${o.rot ? ` rotate(${o.rot})` : ''}">`;
  if (o.pole !== 0) s += `<path d="M0,-6 V${f1(h * (o.poleLen || 2.6))}" stroke="#8A8A92" stroke-width="${f1(Math.max(3, w * 0.025))}"/>`;
  s += `<path d="${d}" fill="#00AFCA" stroke="${OL}" stroke-width="${f1(Math.max(1.5, w * 0.012))}"/>`;
  for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; s += `<path d="M${f1(cx + Math.cos(a) * r * 1.25)},${f1(cy + Math.sin(a) * r * 1.25)} L${f1(cx + Math.cos(a + 0.1) * r * 1.75)},${f1(cy + Math.sin(a + 0.1) * r * 1.75)} L${f1(cx + Math.cos(a - 0.1) * r * 1.75)},${f1(cy + Math.sin(a - 0.1) * r * 1.75)}Z" fill="#FEC50C"/>`; }
  s += `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}" fill="#FEC50C"/>`;
  s += `<path d="M${f1(cx - r * 2.3)},${f1(cy + r * 2.0)} Q${f1(cx - r)},${f1(cy + r * 1.2)} ${f1(cx)},${f1(cy + r * 2.1)} Q${f1(cx + r)},${f1(cy + r * 1.2)} ${f1(cx + r * 2.3)},${f1(cy + r * 2.0)} Q${f1(cx + r)},${f1(cy + r * 1.9)} ${f1(cx)},${f1(cy + r * 2.5)} Q${f1(cx - r)},${f1(cy + r * 1.9)} ${f1(cx - r * 2.3)},${f1(cy + r * 2.0)}Z" fill="#FEC50C"/>`;
  s += `<path d="M${f1(w * 0.07)},${f1(dy(0.4) + h * 0.06)} V${f1(h * 0.94 + dy(0.4))}" stroke="#FEC50C" stroke-width="${f1(w * 0.03)}" stroke-dasharray="${f1(w * 0.03)} ${f1(w * 0.02)}"/>`;
  return s + '</g>';
}
Wd.kzFlag = kzFlag;

// ===== жалпы бөлшектер =====
function panelBlock(x, y0, w, h, col, win, lit, seed, t) {
  const r = rnd(seed); let s = `<rect x="${f1(x)}" y="${f1(y0 - h)}" width="${f1(w)}" height="${f1(h)}" fill="${col}" stroke="${OL}" stroke-width="3"/>`;
  const rows = Math.floor(h / 46), cols = Math.floor(w / 42);
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const on = lit && r() > 0.45; s += `<rect x="${f1(x + 12 + i * (w - 18) / cols)}" y="${f1(y0 - h + 16 + j * 46)}" width="${f1((w - 18) / cols - 14)}" height="24" fill="${on ? (r() > 0.3 ? '#FFD98A' : '#FFF1C8') : win}" opacity="${on ? 0.95 : 0.8}"/>`; }
  if (lit) s += `<rect x="${f1(x)}" y="${f1(y0 - h)}" width="${f1(w)}" height="8" fill="#fff" opacity="0.5"/>`;
  return s;
}
function snowGround(y, col = '#E8EEF4') { return `<path d="M0,${y} Q480,${y - 16} 960,${y} T1920,${y} V1080 H0Z" fill="${col}" stroke="${OL}" stroke-width="3"/>`; }
function pine(x, y, s, snow = 1) { return `<g transform="translate(${f1(x)},${f1(y)}) scale(${s})"><path d="M0,0 V-30" stroke="#4A3424" stroke-width="10"/><path d="M-60,-30 L0,-140 L60,-30Z M-48,-90 L0,-190 L48,-90Z" fill="#2E5A3E" stroke="${OL}" stroke-width="4"/>${snow ? `<path d="M-40,-34 L0,-110 L40,-34 Q0,-50 -40,-34Z M-30,-94 L0,-160 L30,-94 Q0,-106 -30,-94Z" fill="#F4F8FC" opacity="0.9"/>` : ''}</g>`; }
function monitor(x, y, w, h, t, col = '#5AB4FF', seed = 1, back = 0) {
  if (back) return `<rect x="${f1(x - w / 2)}" y="${f1(y - h)}" width="${f1(w)}" height="${f1(h)}" rx="6" fill="#26282E" stroke="${OL}" stroke-width="3"/><path d="M${f1(x)},${f1(y)} V${f1(y + 24)} M${f1(x - 26)},${f1(y + 24)} H${f1(x + 26)}" stroke="#26282E" stroke-width="8"/>`;
  const r = rnd(seed); let s = `<circle cx="${f1(x)}" cy="${f1(y - h / 2)}" r="${f1(w * 0.9)}" fill="url(#scrG)" opacity="0.6"/><rect x="${f1(x - w / 2)}" y="${f1(y - h)}" width="${f1(w)}" height="${f1(h)}" rx="6" fill="#0E1626" stroke="${OL}" stroke-width="3"/>`;
  s += `<rect x="${f1(x - w / 2 + 6)}" y="${f1(y - h + 6)}" width="${f1(w - 12)}" height="${f1(h - 12)}" fill="${col}" opacity="0.28"/>`;
  s += `<path d="M${f1(x - w / 2 + 8)},${f1(y - h * 0.35)} L${f1(x - w * 0.1)},${f1(y - h * 0.55)} L${f1(x + w * 0.2)},${f1(y - h * 0.45)} L${f1(x + w / 2 - 8)},${f1(y - h * 0.6)} V${f1(y - 8)} H${f1(x - w / 2 + 8)}Z" fill="#3A4A3A" opacity="0.8"/>`;
  s += `<path d="M${f1(x - 6)},${f1(y - h / 2)} h12 M${f1(x)},${f1(y - h / 2 - 6)} v12" stroke="#7CFF8A" stroke-width="2"/>`;
  s += `<path d="M${f1(x)},${f1(y)} V${f1(y + 24)} M${f1(x - 26)},${f1(y + 24)} H${f1(x + 26)}" stroke="#26282E" stroke-width="8"/>`;
  return s;
}
function chair(x, y, s, col = '#C8202F') { return `<g transform="translate(${f1(x)},${f1(y)}) scale(${s})"><path d="M-40,-260 Q-46,-150 -34,-110 H34 Q46,-150 40,-260 Q0,-280 -40,-260Z" fill="#1E1E24" stroke="${OL}" stroke-width="4"/><path d="M-30,-250 Q0,-262 30,-250 V-200 H-30Z" fill="${col}"/><rect x="-50" y="-112" width="100" height="22" rx="8" fill="#1E1E24" stroke="${OL}" stroke-width="4"/><path d="M0,-90 V-30 M-50,-6 L0,-30 L50,-6" stroke="#3A3A44" stroke-width="10" fill="none"/></g>`; }
function crowdRows(y0, rows, t, o = {}) {
  const r = rnd(o.seed || 7); let s = '';
  for (let j = 0; j < rows; j++) { const y = y0 + j * (o.dy || 46), sc = 1 + j * 0.18, col = o.cols ? o.cols[j % o.cols.length] : ['#1A1C2E', '#22243A', '#2A2C44'][j % 3];
    let d = ''; for (let x = -20; x < W + 40; x += 34 * sc) { const hb = Math.sin(t * (o.cheer ? 8 : 1.4) + x * 0.07 + j) * (o.cheer ? 8 : 2), hy = y - 30 * sc + hb; d += `M${f1(x)},${f1(y + 40)} V${f1(hy + 24 * sc)} a${f1(16 * sc)},${f1(16 * sc)} 0 1 1 ${f1(30 * sc)},0 V${f1(y + 40)}Z `; }
    s += `<path d="${d}" fill="${col}"/>`;
    if (o.phones) for (let k = 0; k < 10; k++) { const x = r() * W, on = Math.sin(t * 2 + k * 3 + j) > 0.2; if (on) s += `<rect x="${f1(x)}" y="${f1(y - 54 * sc)}" width="${f1(6 * sc)}" height="${f1(10 * sc)}" fill="#FFFFE8" opacity="0.9"/><circle cx="${f1(x + 3)}" cy="${f1(y - 50 * sc)}" r="${f1(14 * sc)}" fill="#FFFFE8" opacity="0.15"/>`; }
    if (o.flags && j === rows - 1) for (let k = 0; k < o.flags; k++) s += kzFlag(120 + k * (W - 240) / Math.max(1, o.flags - 1), y - 140 - (k % 2) * 30, 120, t, { seed: k, poleLen: 1.8 });
  }
  return s;
}
function beams(t, cols, n = 6, y = 0, op = 0.35) { let s = ''; for (let i = 0; i < n; i++) { const x = 160 + i * (W - 320) / (n - 1), a = Math.sin(t * 0.7 + i * 1.7) * 22; s += `<g transform="translate(${f1(x)},${y}) rotate(${f1(a)})"><path d="M-14,0 L-180,1000 L180,1000 L14,0Z" fill="${cols[i % cols.length]}" opacity="${op}"/></g>`; } return s; }
function confetti(t, n = 70, seed = 3, cols = ['#FEC50C', '#00AFCA', '#FFFFFF', '#E8302A']) { const r = rnd(seed); let s = ''; for (let i = 0; i < n; i++) { const x0 = r() * W, sp = 120 + r() * 160, ph = (t * sp / 1300 + r()) % 1, x = x0 + Math.sin(t * 2 + i) * 40, y = -40 + ph * 1160, rot = t * 200 * (r() - 0.5) + i * 30; s += `<rect x="${f1(x)}" y="${f1(y)}" width="14" height="8" fill="${cols[i % cols.length]}" transform="rotate(${f1(rot)} ${f1(x + 7)} ${f1(y + 4)})"/>`; } return s; }
Wd.confetti = confetti; Wd.crowdRows = crowdRows; Wd.beams = beams; Wd.monitor = monitor;

// ===== Семей =====
function semeyBridge(x, y, s, lit) {
  let g = `<g transform="translate(${f1(x)},${f1(y)}) scale(${s})">`;
  const pyl = px => `<path d="M${px - 40},0 L${px - 26},-330 H${px + 26} L${px + 40},0" fill="#E8E2D6" stroke="${OL}" stroke-width="5"/><path d="M${px - 30},-250 H${px + 30} M${px - 34},-140 H${px + 34}" stroke="${OL}" stroke-width="5"/><path d="M${px - 18},-330 V-360 H${px + 18} V-330" fill="#C8202F" stroke="${OL}" stroke-width="4"/>${lit ? `<circle cx="${px}" cy="-345" r="10" fill="#FF5A4A"/>` : ''}`;
  g += `<path d="M-900,-30 Q-650,-320 -350,-320 Q0,-40 350,-320 Q650,-320 900,-30" stroke="#3A3E48" stroke-width="6" fill="none"/>`;
  for (let i = -16; i <= 16; i++) { const xx = i * 50, yy = Math.abs(xx) < 350 ? -320 + (1 - Math.cos((xx + 350) / 700 * Math.PI * 2)) / 2 * 280 : -320 + ((Math.abs(xx) - 350) / 550) * 290; g += `<path d="M${xx},${f1(yy)} V-30" stroke="#5A5E66" stroke-width="2"/>`; }
  g += pyl(-350) + pyl(350) + `<rect x="-1000" y="-34" width="2000" height="24" fill="#C8C2B6" stroke="${OL}" stroke-width="4"/>`;
  if (lit) for (let i = -9; i <= 9; i++) g += `<circle cx="${i * 100}" cy="-40" r="5" fill="#FFE08A"/><circle cx="${i * 100}" cy="-40" r="26" fill="url(#goldG)"/>`;
  return g + '</g>';
}
function statue(x, y, s, col = '#3A3E48') { return `<g transform="translate(${f1(x)},${f1(y)}) scale(${s})"><rect x="-80" y="-140" width="160" height="140" fill="#9A968E" stroke="${OL}" stroke-width="5"/><rect x="-100" y="-160" width="200" height="24" fill="#8A867E" stroke="${OL}" stroke-width="5"/><path d="M-34,-160 L-40,-300 Q-44,-360 -10,-380 Q-30,-410 -14,-440 Q0,-462 16,-440 Q30,-410 12,-380 Q44,-360 40,-300 L34,-160Z M40,-330 Q70,-300 60,-250" fill="${col}" stroke="${OL}" stroke-width="5"/></g>`; }
BG.semey = (t, sh) => {
  const td = tod(sh), night = td === 'night', dusk = td === 'dusk', v = (sh.i || 0) % 4;
  const sky = night ? 'skyWN' : dusk ? 'skyWD' : 'skyW', lit = night || dusk;
  let s = `<rect width="${W}" height="${H}" fill="url(#${sky})"/>`;
  if (lit) s += stars(t, 30, 5, 380);
  if (dusk) s += `<circle cx="1500" cy="560" r="70" fill="#FFD8A0" opacity="0.9"/><circle cx="1500" cy="560" r="260" fill="url(#goldG)" opacity="0.6"/>`;
  if (v === 0 || v === 2) { // Ертіс + аспалы көпір
    s += skyline(201, 640, 60, 200, lit ? '#2A2E4A' : '#9AA4B4', lit ? '#FFD98A' : '#C8D0DA', t);
    s += `<rect x="0" y="640" width="${W}" height="200" fill="url(#riverG)"/>` + [...Array(10)].map((_, i) => `<path d="M${(i * 213 + t * 20) % W},${700 + (i % 4) * 30} h${60 + (i % 3) * 30}" stroke="#DCE8F4" stroke-width="3" opacity="0.5"/>`).join('');
    s += semeyBridge(960, 720, v === 0 ? 0.95 : 0.7, lit);
    if (lit) s += `<rect x="0" y="720" width="${W}" height="120" fill="#FFD98A" opacity="0.06"/>`;
    s += `<path d="M0,830 Q960,800 1920,830 V1080 H0Z" fill="#E8EEF4" stroke="${OL}" stroke-width="3"/>` + pine(140, 900, 1) + pine(1780, 920, 1.2) + pine(1640, 900, 0.8);
  } else if (v === 1) { // панельді үйлер, аялдама
    s += panelBlock(-20, 860, 520, 520, lit ? '#5A6276' : '#C8C2B4', lit ? '#2A3048' : '#8AA0B8', lit, 11, t) + panelBlock(560, 860, 360, 380, lit ? '#6A6A7E' : '#D8D2C4', lit ? '#2A3048' : '#8AA0B8', lit, 12, t) + panelBlock(1360, 860, 600, 600, lit ? '#545C70' : '#BEB8AA', lit ? '#2A3048' : '#8AA0B8', lit, 13, t);
    s += `<path d="M1000,860 V560" stroke="#3A3E48" stroke-width="10"/><path d="M1000,560 q40,-10 70,6" stroke="#3A3E48" stroke-width="8" fill="none"/><circle cx="1074" cy="572" r="12" fill="${lit ? '#FFE08A' : '#C8C8C8'}"/>${lit ? `<circle cx="1074" cy="600" r="160" fill="url(#lampG)"/>` : ''}`;
    s += snowGround(860) + `<rect x="0" y="930" width="${W}" height="70" fill="#8A929E" opacity="0.6"/>` + pine(1220, 900, 0.9);
    s += `<g transform="translate(${f1(lerp(1500, 300, ((t * 0.04) % 1)))},980)"><rect x="-170" y="-110" width="340" height="100" rx="14" fill="#E8C83A" stroke="${OL}" stroke-width="4"/>${[0, 1, 2, 3].map(i => `<rect x="${-150 + i * 76}" y="-96" width="60" height="40" fill="${lit ? '#FFE8A8' : '#9AC8E8'}" stroke="${OL}" stroke-width="3"/>`).join('')}<circle cx="-110" cy="-10" r="22" fill="#2A2A30" stroke="${OL}" stroke-width="4"/><circle cx="110" cy="-10" r="22" fill="#2A2A30" stroke="${OL}" stroke-width="4"/></g>`;
  } else { // Абай елі: ескерткіш, алаң, шырша
    s += skyline(211, 760, 120, 340, lit ? '#2A2E4A' : '#A8B0BE', lit ? '#FFD98A' : '#C8D0DA', t) + statue(960, 860, 1.25, lit ? '#2A2E38' : '#4A4E58');
    s += snowGround(860) + `<ellipse cx="960" cy="900" rx="520" ry="40" fill="#C8D0DA" opacity="0.6"/>` + pine(300, 900, 1.3) + pine(1620, 900, 1.3) + pine(140, 930, 1) + pine(1800, 930, 1);
  }
  return { bg: s, grade: night ? 'gN' : dusk ? 'gW' : 'gC', fy: 1010, fgFx: tt => snowFx(tt) };
};

// ===== Үй (пәтер) =====
BG.home = (t, sh) => {
  const F = sh.flags || [], night = F.includes('night'), dusk = F.includes('dusk'), snow = F.includes('snow');
  let s = rect(0, 0, W, H, '#C8B89A');
  for (let i = 0; i < 26; i++) s += `<path d="M${i * 76 + 20},0 V860" stroke="#B8A686" stroke-width="10" opacity="0.6"/>` + [...Array(9)].map((_, j) => `<circle cx="${i * 76 + 58}" cy="${j * 96 + 40}" r="5" fill="#A8946E" opacity="0.6"/>`).join('');
  // терезе
  s += `<rect x="1180" y="180" width="460" height="400" fill="url(#${night ? 'skyWN' : dusk ? 'skyWD' : 'skyW'})" stroke="#EDE6D6" stroke-width="18"/>`;
  s += `<clipPath id="hmW"><rect x="1190" y="190" width="440" height="380"/></clipPath><g clip-path="url(#hmW)">${panelBlock(1200, 590, 200, 300, night ? '#3A3E54' : '#B8B2A6', night ? '#20243A' : '#8AA0B8', night || dusk, 21, t)}${panelBlock(1430, 590, 220, 220, night ? '#444A60' : '#C8C2B4', night ? '#20243A' : '#8AA0B8', night || dusk, 22, t)}${night ? stars(t, 10, 7, 300) : ''}${snow ? [...Array(30)].map((_, i) => { const x = 1190 + ((i * 97.3 + Math.sin(t + i) * 20) % 440), y = 190 + ((i * 53 + t * 40) % 380); return `<circle cx="${f1(x)}" cy="${f1(y)}" r="3" fill="#fff" opacity="0.85"/>`; }).join('') : ''}</g>`;
  s += `<path d="M1410,180 V580 M1180,380 H1640" stroke="#EDE6D6" stroke-width="12"/><rect x="1160" y="580" width="500" height="26" fill="#EDE6D6" stroke="${OL}" stroke-width="3"/>`;
  s += `<path d="M1130,160 Q1160,400 1140,620 L1190,620 Q1200,380 1190,160Z M1690,160 Q1660,400 1680,620 L1630,620 Q1620,380 1630,160Z" fill="#7A9A8A" stroke="${OL}" stroke-width="4"/>`;
  // кілем (қабырғада)
  s += `<g transform="translate(470,420)"><rect x="-300" y="-230" width="600" height="400" fill="#8A2A2E" stroke="${OL}" stroke-width="5"/><rect x="-270" y="-200" width="540" height="340" fill="none" stroke="#E8B840" stroke-width="8"/><path d="M0,-150 L90,-30 L0,90 L-90,-30Z" fill="#1E3A6A" stroke="#E8B840" stroke-width="6"/><path d="M-200,-30 q30,-40 60,0 q-30,40 -60,0Z M140,-30 q30,-40 60,0 q-30,40 -60,0Z" fill="#E8B840"/></g>`;
  s += rect(0, 860, W, 220, 'url(#woodG)') + `<path d="M0,860 H1920" stroke="${OL}" stroke-width="${SW}"/>` + [...Array(10)].map((_, i) => `<path d="M${i * 200},860 V1080" stroke="#4A2E1A" stroke-width="3" opacity="0.5"/>`).join('');
  // үстел + ноутбук
  const lap = F.includes('laptop') || (sh.chars || []).some(c => c[2] === 'laptop');
  s += `<g transform="translate(1500,860)"><rect x="-230" y="-190" width="460" height="22" fill="#8A5A36" stroke="${OL}" stroke-width="4"/><path d="M-210,-168 V0 M210,-168 V0" stroke="#5A3A22" stroke-width="12"/>`;
  if (!lap) s += `<path d="M-90,-190 L-80,-290 H80 L90,-190Z" fill="#5A606C" stroke="${OL}" stroke-width="4"/><rect x="-74" y="-284" width="148" height="88" fill="#0E1626"/>`;
  else s += `<circle cx="0" cy="-260" r="200" fill="url(#scrG)" opacity="0.7"/><path d="M-100,-190 L-90,-300 H90 L100,-190Z" fill="#5A606C" stroke="${OL}" stroke-width="4"/><rect x="-82" y="-294" width="164" height="98" fill="#2A5A8A"/>`;
  s += `<path d="M-180,-190 v-60 h40 v60Z" fill="#E8E2D6" stroke="${OL}" stroke-width="3"/></g>`;
  // кереует / дивандағы көрпе
  s += `<g transform="translate(200,860)"><rect x="-160" y="-120" width="360" height="120" fill="#5A6A8A" stroke="${OL}" stroke-width="4"/><rect x="-170" y="-200" width="40" height="200" fill="#5A3A22" stroke="${OL}" stroke-width="4"/><rect x="-120" y="-150" width="120" height="40" rx="14" fill="#F4F0E6" stroke="${OL}" stroke-width="3"/></g>`;
  if (night) s += `<rect width="${W}" height="${H}" fill="#0A0C20" opacity="0.38"/>` + (lap ? `<circle cx="1500" cy="620" r="460" fill="url(#scrG)" opacity="0.8"/>` : `<circle cx="300" cy="300" r="420" fill="url(#lampG)" opacity="0.7"/>`);
  return { bg: s, grade: night ? 'gN' : 'gW', fy: 1010, slots: n => n === 1 && lap ? [1180] : n === 2 ? [760, 1180] : n === 3 ? [520, 860, 1180] : null };
};

// ===== Компьютер клубы =====
BG.club = (t, sh) => {
  let s = rect(0, 0, W, H, '#0E1020') + rect(0, 0, W, 80, '#080A16') + `<path d="M0,90 H1920" stroke="#C83AE8" stroke-width="8" opacity="0.8"/><path d="M0,90 H1920" stroke="#C83AE8" stroke-width="30" opacity="0.15"/>`;
  s += `<g transform="translate(960,250)"><rect x="-330" y="-80" width="660" height="140" rx="20" fill="#0A0A14" stroke="#5AE8FF" stroke-width="6"/>${T(0, 26, 'COMPUTER CLUB', { size: 72, fam: 'Oswald', wt: 700, fill: '#5AE8FF', ls: 6 })}</g>`;
  for (let row = 0; row < 2; row++) { const y = row ? 860 : 640, sc = row ? 1 : 0.7; for (let i = 0; i < 7; i++) { const x = 140 + i * 274 + (row ? 0 : 60); s += monitor(x, y - 150 * sc, 150 * sc, 90 * sc, t, ['#5AB4FF', '#7CFF8A', '#FF6AB4'][(i + row) % 3], i + row * 7); } s += rect(0, y - 150 * sc + 24 * sc, W, 22 * sc, '#2A2A36'); }
  s += rect(0, 860, W, 220, '#16182A') + `<path d="M0,860 H1920" stroke="${OL}" stroke-width="${SW}"/>`;
  return { bg: s, grade: 'gN', fy: 1010 };
};

// ===== Жергілікті LAN-турнир =====
BG.lan = (t, sh) => {
  const cheer = (sh.chars || []).some(c => c[2] === 'up');
  let s = rect(0, 0, W, H, '#1A1C2C') + `<rect x="560" y="100" width="800" height="400" fill="#0A0C18" stroke="#3A3E58" stroke-width="10"/>`;
  s += `<rect x="580" y="120" width="760" height="360" fill="#2A3A5A"/>${T(960, 260, 'LAN ТУРНИР', { size: 96, fam: 'Oswald', wt: 700, fill: '#F4F4F4', ls: 6 })}${T(960, 360, cheer ? '16 : 12' : '11 : 9', { size: 80, fam: 'Oswald', wt: 700, fill: '#FFD84A' })}`;
  s += beams(t, ['#5AB4FF', '#FFD84A'], 4, 0, 0.12);
  s += `<rect x="80" y="560" width="1760" height="24" fill="#2A2C3E" stroke="${OL}" stroke-width="3"/>`;
  for (let i = 0; i < 10; i++) s += monitor(170 + i * 176 + (i >= 5 ? 60 : 0), 560, 120, 76, t, i < 5 ? '#5AB4FF' : '#FF6A5A', i, 1);
  s += rect(0, 640, W, 440, '#22243A') + `<path d="M0,640 H1920" stroke="${OL}" stroke-width="${SW}"/>`;
  s += crowdRows(980, 2, t, { cheer, seed: 4, cols: ['#2E3048', '#383A56'] });
  return { bg: s, grade: null, fy: 960 };
};

// ===== Буткэмп / жаттығу бөлмесі =====
BG.room = (t, sh) => {
  const F = sh.flags || [], night = F.includes('night'), glow = F.includes('glow');
  let s = rect(0, 0, W, H, night ? '#14162A' : '#3A3E52') + rect(0, 0, W, 60, '#22243A');
  s += `<rect x="1200" y="150" width="560" height="380" fill="#F4F4F0" stroke="#8A8E9A" stroke-width="10"/>`;
  // тактикалық тақта (карта схемасы, өз сызбамыз)
  s += `<g transform="translate(1480,340)" stroke="#2A2E3A" stroke-width="5" fill="none"><path d="M-220,-140 H60 V-40 H220 V150 H-60 V40 H-220Z"/><path d="M-120,-40 H40 V60"/></g><path d="M1300,420 C1380,340 1460,380 1520,300" stroke="#E8302A" stroke-width="6" fill="none" stroke-dasharray="14 10"/><path d="M1520,300 l-24,4 l12,20Z" fill="#E8302A"/><circle cx="1620" cy="440" r="16" fill="#2E6AE8"/><circle cx="1360" cy="260" r="16" fill="#2E6AE8"/>`;
  s += `<rect x="160" y="160" width="700" height="300" fill="#2A2C3E" stroke="${OL}" stroke-width="4"/>${T(510, 330, 'BOOTCAMP', { size: 80, fam: 'Oswald', wt: 700, fill: '#5A5E78', ls: 10 })}`;
  s += rect(0, 700, W, 30, '#2A2A36') + `<path d="M0,700 H1920" stroke="${OL}" stroke-width="3"/>`;
  for (let i = 0; i < 6; i++) s += monitor(170 + i * 320, 690, 200, 120, t, glow ? '#7CFF8A' : '#5AB4FF', i + 3) + chair(170 + i * 320, 900, 0.9, ['#C8202F', '#2E6AE8'][i % 2]);
  s += rect(0, 860, W, 220, night ? '#16182A' : '#2E3044') + `<path d="M0,860 H1920" stroke="${OL}" stroke-width="${SW}"/>`;
  if (night) s += `<rect width="${W}" height="${H}" fill="#05060E" opacity="0.35"/>` + [170, 490, 810, 1130, 1450, 1770].map(x => `<circle cx="${x}" cy="630" r="200" fill="url(#scrG)" opacity="0.6"/>`).join('');
  return { bg: s, grade: night ? 'gN' : null, fy: 1010 };
};

// ===== Белград =====
BG.belgrade = (t, sh) => {
  const dusk = has(sh, 'dusk');
  let s = `<rect width="${W}" height="${H}" fill="url(#${dusk ? 'skyBel' : 'skyD'})"/>` + (dusk ? `<circle cx="420" cy="520" r="80" fill="#FFD8A0"/><circle cx="420" cy="520" r="300" fill="url(#goldG)" opacity="0.6"/>` : cloudD(400 + t * 6, 160, 0.8) + cloudD(1400 + t * 4, 220, 0.6));
  // қала, Әулие Сава храмы (күмбез), телемұнара
  s += skyline(301, 640, 80, 260, dusk ? '#4A3E5A' : '#A8A0B4', dusk ? '#FFD98A' : '#D8D4E0', t);
  s += `<g transform="translate(1380,640)"><rect x="-160" y="-180" width="320" height="180" fill="${dusk ? '#D8CCC0' : '#F0E8DC'}" stroke="${OL}" stroke-width="5"/><path d="M-120,-180 Q0,-360 120,-180Z" fill="#5A8A7A" stroke="${OL}" stroke-width="5"/><path d="M0,-300 V-370 M-18,-350 H18" stroke="#E8C040" stroke-width="7"/>${[-1, 1].map(g => `<path d="M${g * 140},-180 Q${g * 140 - 40},-250 ${g * 140},-270 Q${g * 140 + 40},-250 ${g * 140},-180Z" fill="#5A8A7A" stroke="${OL}" stroke-width="4"/>`).join('')}</g>`;
  s += `<g transform="translate(300,640)"><path d="M-10,0 L-6,-330 H6 L10,0Z" fill="#E8E8EC" stroke="${OL}" stroke-width="4"/><path d="M-30,-260 L0,-300 L30,-260Z" fill="#C8C8CC" stroke="${OL}" stroke-width="4"/><path d="M0,-330 V-380" stroke="#C8202F" stroke-width="5"/></g>`;
  // қамал қабырғасы (Калемегдан) + Сава өзені
  s += `<path d="M0,700 L0,620 ${[...Array(12)].map((_, i) => `L${i * 70 + 20},620 L${i * 70 + 20},600 L${i * 70 + 50},600 L${i * 70 + 50},620`).join(' ')} L860,640 L860,700Z" fill="#A8946E" stroke="${OL}" stroke-width="4"/>`;
  s += `<rect x="0" y="700" width="${W}" height="140" fill="url(#riverG)"/>` + [...Array(8)].map((_, i) => `<path d="M${(i * 260 + t * 25) % W},${730 + (i % 3) * 30} h70" stroke="#E8E0F0" stroke-width="3" opacity="0.5"/>`).join('');
  s += `<path d="M0,830 Q960,800 1920,830 V1080 H0Z" fill="#9AA88A" stroke="${OL}" stroke-width="3"/><path d="M0,900 H1920 V1080 H0Z" fill="#B8AE98"/>` + tree(120, 880, 1.1) + tree(1800, 880, 1.2) + tree(1620, 900, 0.9);
  s += `<path d="M560,900 V700 M560,700 q30,-6 50,10" stroke="#2A2E36" stroke-width="8" fill="none"/><circle cx="614" cy="716" r="10" fill="${dusk ? '#FFE08A' : '#C8C8C8'}"/>`;
  return { bg: s, grade: dusk ? 'gW' : null, fy: 1010 };
};

// ===== Арена =====
const CITY = { sing: ['СИНГАПУР', '#E8302A', '#FFD84A'], chengdu: ['ЧЭНДУ', '#E8402A', '#FFC83A'], cologne: ['КЁЛЬН', '#2E6AE8', '#9AD8FF'], buch: ['БУХАРЕСТ', '#2E6AE8', '#FFD84A'], hk: ['ГОНКОНГ', '#C83AE8', '#5AE8FF'], gen: ['ЧЕМПИОНАТ', '#2E6AE8', '#FFD84A'] };
const SEC_CITY = { 1: 'sing', 10: 'gen', 12: 'gen', 15: 'cologne', 16: 'cologne', 18: 'hk', 19: 'sing', 20: 'sing', 21: 'sing' };
function cityOf(sh) { return ['sing', 'chengdu', 'cologne', 'buch', 'hk'].find(c => has(sh, c)) || SEC_CITY[sh.sec] || 'gen'; }
Wd.cityOf = cityOf; Wd.CITY = CITY;
function bigScreen(x, y, w, h, inner) { return `<rect x="${f1(x - w / 2 - 10)}" y="${f1(y - h / 2 - 10)}" width="${f1(w + 20)}" height="${f1(h + 20)}" rx="8" fill="#08080E" stroke="#3A3E58" stroke-width="6"/><rect x="${f1(x - w / 2)}" y="${f1(y - h / 2)}" width="${f1(w)}" height="${f1(h)}" fill="#0E1426"/>${inner}`; }
BG.arena = (t, sh) => {
  const c = cityOf(sh), [cn, c1, c2] = CITY[c], cheer = has(sh, 'crowd') || has(sh, 'confetti');
  let s = `<rect width="${W}" height="${H}" fill="url(#arenaG)"/>` + beams(t, [c1, c2, '#FFFFFF'], 7, 0, 0.18);
  // орталық экран
  s += bigScreen(960, 300, 860, 360, `<circle cx="960" cy="300" r="300" fill="${c1}" opacity="0.25"/>${T(960, 250, cn, { size: 104, fam: 'Oswald', wt: 700, fill: '#FFFFFF', ls: 10 })}${T(960, 360, c === 'gen' ? 'CS · 2025' : 'MAJOR · 2026', { size: 52, fam: 'Oswald', wt: 700, fill: c2, ls: 8 })}`);
  s += bigScreen(240, 300, 340, 200, `<rect x="90" y="220" width="300" height="160" fill="${c1}" opacity="0.4"/>${T(240, 320, 'LIVE', { size: 64, fam: 'Oswald', wt: 700, fill: '#fff', ls: 6 })}`) + bigScreen(1680, 300, 340, 200, `<rect x="1530" y="220" width="300" height="160" fill="${c2}" opacity="0.3"/>${T(1680, 320, 'LIVE', { size: 64, fam: 'Oswald', wt: 700, fill: '#fff', ls: 6 })}`);
  // сахна + екі команда бокстары
  s += `<path d="M120,700 L300,560 H1620 L1800,700Z" fill="#1A1C30" stroke="${c1}" stroke-width="4"/>`;
  for (const [bx, col] of [[560, '#16161C'], [1360, '#2A2A36']]) { s += `<rect x="${bx - 260}" y="560" width="520" height="140" fill="${col}" stroke="${c2}" stroke-width="4" opacity="0.95"/>`; for (let i = 0; i < 5; i++) { const px = bx - 200 + i * 100; s += `<circle cx="${px}" cy="${612 + Math.sin(t * 3 + i) * 2}" r="18" fill="#0A0A0E"/><rect x="${px - 22}" y="626" width="44" height="50" rx="10" fill="#0A0A0E"/><rect x="${px - 34}" y="650" width="68" height="40" fill="#2A3A5A" opacity="0.9"/>`; } }
  s += rect(0, 700, W, 380, '#0A0B16');
  s += crowdRows(820, 5, t, { cheer, phones: 1, seed: 9, dy: 52 });
  if (has(sh, 'confetti')) s += confetti(t, 90, 5);
  return { bg: s, grade: null, fy: 1060, focus: [960, 420] };
};
// ===== Сахна (команданың үстелі, жақын) =====
BG.stage = (t, sh) => {
  const c = cityOf(sh), [cn, c1, c2] = CITY[c], lose = (sh.chars || []).some(x => x[1] === 'sad');
  let s = `<rect width="${W}" height="${H}" fill="url(#arenaG)"/>` + beams(t, lose ? ['#3A4A8A'] : [c1, c2], 5, 0, lose ? 0.1 : 0.2);
  s += bigScreen(960, 260, 1400, 380, lose ? `${T(960, 240, 'FALCONS', { size: 90, fam: 'Oswald', wt: 700, fill: '#7CE8A8', ls: 8 })}${T(960, 360, 'ЧЕМПИОН', { size: 64, fam: 'Oswald', wt: 700, fill: '#fff', ls: 10 })}` : `<circle cx="960" cy="260" r="340" fill="${c1}" opacity="0.2"/>${T(960, 300, 'GRAND FINAL', { size: 110, fam: 'Oswald', wt: 700, fill: '#fff', ls: 12 })}`);
  s += rect(0, 820, W, 260, '#121424') + `<rect x="0" y="760" width="${W}" height="70" fill="#1E2034" stroke="${c1}" stroke-width="4"/>`;
  for (let i = 0; i < 6; i++) s += monitor(200 + i * 304, 770, 220, 130, t, '#5AB4FF', i, 1);
  return { bg: s, grade: lose ? 'gN' : null, fy: 1040 };
};

// ===== Рио-де-Жанейро =====
BG.brazil = (t, sh) => {
  let s = `<rect width="${W}" height="${H}" fill="url(#skyRio)"/>` + `<circle cx="1640" cy="160" r="60" fill="#FFF6C8"/><circle cx="1640" cy="160" r="220" fill="url(#goldG)" opacity="0.7"/>` + cloudD(300 + t * 8, 170, 0.8) + cloudD(1100 + t * 5, 120, 0.6);
  // Корковаду + мүсін силуэті, «Қант басы» тауы
  s += `<path d="M-60,700 Q160,380 360,330 Q420,300 470,340 Q620,460 760,700Z" fill="#3E7A4A" stroke="${OL}" stroke-width="4"/><g transform="translate(415,310)"><rect x="-8" y="-6" width="16" height="30" fill="#E8E4DA"/><path d="M-6,-60 L6,-60 L8,-6 L-8,-6Z M-46,-52 H46 V-44 H-46Z" fill="#E8E4DA" stroke="${OL}" stroke-width="2"/><circle cx="0" cy="-68" r="8" fill="#E8E4DA" stroke="${OL}" stroke-width="2"/></g>`;
  s += `<path d="M1180,700 Q1220,480 1320,420 Q1420,380 1470,460 Q1520,560 1560,700Z" fill="#4A7A52" stroke="${OL}" stroke-width="4"/><path d="M1460,700 Q1520,560 1600,540 Q1680,560 1720,700Z" fill="#3E6A46" stroke="${OL}" stroke-width="4"/><path d="M1340,430 L1590,550" stroke="#3A3E48" stroke-width="2"/>`;
  s += `<rect x="0" y="700" width="${W}" height="140" fill="#2E8AC8"/>` + [...Array(10)].map((_, i) => `<path d="M${(i * 211 + t * 30) % W},${730 + (i % 3) * 30} q20,-8 40,0" stroke="#E8F6FF" stroke-width="3" fill="none" opacity="0.7"/>`).join('');
  s += `<path d="M0,830 Q960,790 1920,830 V1080 H0Z" fill="#F2DCA8" stroke="${OL}" stroke-width="3"/>`;
  for (let i = 0; i < 14; i++) s += `<path d="M${i * 140},1010 q35,-35 70,0" stroke="#1E1E24" stroke-width="10" fill="none" opacity="0.18"/>`;
  const palm = (x, y, sc) => `<g transform="translate(${x},${y}) scale(${sc})"><path d="M0,0 Q20,-160 -10,-320" stroke="#7A5A3A" stroke-width="18" fill="none"/>${[-60, -20, 20, 60, 100, 140].map(a => `<path d="M-10,-320 q${f1(Math.cos(a * Math.PI / 180) * 80)},${f1(-40 + Math.sin(a * Math.PI / 180) * 40)} ${f1(Math.cos(a * Math.PI / 180) * 160)},${f1(40)}" stroke="#2E7A3A" stroke-width="16" fill="none" stroke-linecap="round"/>`).join('')}</g>`;
  s += palm(140, 900, 1.2) + palm(1800, 920, 1.3);
  return { bg: s, grade: null, fy: 1010 };
};

// ===== Астана әуежайы (келу залы) =====
BG.airport = (t, sh) => {
  let s = rect(0, 0, W, H, '#DCE4EC');
  s += `<rect x="0" y="0" width="${W}" height="620" fill="url(#glassG)"/>` + [...Array(13)].map((_, i) => `<path d="M${i * 160},0 V620" stroke="#E8EEF4" stroke-width="10"/>`).join('') + `<path d="M0,200 H1920 M0,420 H1920" stroke="#E8EEF4" stroke-width="8"/>`;
  s += `<rect x="0" y="0" width="${W}" height="620" fill="url(#skyAst)" opacity="0.35"/>`;
  s += `<g transform="translate(960,120)"><rect x="-300" y="-56" width="600" height="104" rx="10" fill="#1E2A4A" stroke="${OL}" stroke-width="5"/>${T(-60, 18, 'КЕЛУ', { size: 64, fam: 'Oswald', wt: 700, fill: '#FFD84A', ls: 6 })}${T(170, 18, 'ARRIVALS', { size: 40, fam: 'Oswald', wt: 700, fill: '#E8EEF4', ls: 4 })}<path d="M-250,-10 l40,0 l-14,-14 M-210,-10 l-14,14" stroke="#FFD84A" stroke-width="8" fill="none"/></g>`;
  s += rect(0, 620, W, 460, '#C8CCD4') + `<path d="M0,620 H1920" stroke="${OL}" stroke-width="${SW}"/>` + [...Array(12)].map((_, i) => `<path d="M${i * 180},620 L${i * 180 - 160},1080" stroke="#B4B8C2" stroke-width="3"/>`).join('');
  // шарлар
  for (let i = 0; i < 9; i++) { const x = 120 + i * 210, y = 260 + Math.sin(t * 1.2 + i) * 10 + (i % 3) * 40; s += `<path d="M${x},${y + 50} q${f1(Math.sin(t + i) * 10)},80 0,200" stroke="#5A5E66" stroke-width="2" fill="none"/><ellipse cx="${x}" cy="${y}" rx="40" ry="50" fill="${['#00AFCA', '#FEC50C', '#FFFFFF'][i % 3]}" stroke="${OL}" stroke-width="3"/>`; }
  // жалау ұстаған жанкүйерлер (артқы қатар)
  s += crowdRows(700, 2, t, { cheer: 1, seed: 21, dy: 60, cols: ['#3A4A6A', '#4A5A7A'], flags: has(sh, 'flag') ? 5 : 0 });
  s += `<rect x="0" y="790" width="${W}" height="14" fill="#9AA0AC"/>`;
  return { bg: s, grade: null, fy: 1030, fgFx: has(sh, 'crowd') && !(sh.chars || []).length ? tt => crowdRows(1040, 1, tt, { cheer: 1, seed: 31, cols: ['#2A3048'] }) : null };
};
// ===== Астана кешкі (Бәйтерек) =====
BG.astana = (t, sh) => {
  let s = `<rect width="${W}" height="${H}" fill="url(#skyAst)"/>` + stars(t, 30, 41, 300) + `<circle cx="1560" cy="620" r="60" fill="#FFD8A0"/><circle cx="1560" cy="620" r="260" fill="url(#goldG)" opacity="0.5"/>`;
  s += skyline(401, 760, 120, 420, '#2A2A52', '#FFD98A', t);
  s += `<g transform="translate(560,760)"><path d="M-160,0 Q-80,-60 0,-300 Q80,-60 160,0Z" fill="#B8C4D8" stroke="${OL}" stroke-width="4" opacity="0.9"/><path d="M0,-300 V-340" stroke="#B8C4D8" stroke-width="6"/></g>`;
  s += `<g transform="translate(1100,780)"><path d="M-40,0 L-14,-380 L14,-380 L40,0" fill="#F4F4F0" stroke="${OL}" stroke-width="5"/>${[-0.8, -0.4, 0, 0.4, 0.8].map(k => `<path d="M${f1(-40 + (k + 1) * 40)},0 Q${f1(k * 60)},-260 ${f1(k * 30)},-390" stroke="#E0E0DA" stroke-width="5" fill="none"/>`).join('')}<circle cx="0" cy="-440" r="62" fill="#FFC83A" stroke="${OL}" stroke-width="5"/><circle cx="0" cy="-440" r="160" fill="url(#goldG)"/><path d="M-62,-440 Q0,-470 62,-440" stroke="#E8A82A" stroke-width="4" fill="none"/>${[-1, 1].map(g => `<path d="M${g * 30},-380 Q${g * 90},-420 ${g * 50},-500" stroke="#F4F4F0" stroke-width="7" fill="none"/>`).join('')}</g>`;
  s += `<path d="M0,800 Q960,770 1920,800 V1080 H0Z" fill="#2A2A3E" stroke="${OL}" stroke-width="3"/><path d="M0,900 H1920" stroke="#FFD84A" stroke-width="4" stroke-dasharray="60 40" opacity="0.6"/>`;
  return { bg: s, grade: 'gW', fy: 1010 };
};
})();
