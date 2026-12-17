// Локации «Халк 2»: сот залы, батырлар кеңесі, стадион-арена, қираған болашақ, тақ. Загружается ПОСЛЕ hk_world.js.
(function () {
const B = window.SM, Wd = window.SMW, { W, H, OL, f1, rnd, T, clamp, lerp } = B;
const { BG, stars, rect, smokeFx, fireFx, skyline, nyBlock, streetLamp } = Wd;
const SW = 3;
Wd.DEFS = Wd.DEFS.replace('</defs>', `
 <linearGradient id="skyRuin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A0A0C"/><stop offset="0.55" stop-color="#8A2A1A"/><stop offset="1" stop-color="#E8763A"/></linearGradient>
 <linearGradient id="skyStad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0E1430"/><stop offset="0.7" stop-color="#3A3A6A"/><stop offset="1" stop-color="#8A6A7A"/></linearGradient>
 <linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8A5A36"/><stop offset="1" stop-color="#6A4228"/></linearGradient>
 <linearGradient id="techW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0A1222"/><stop offset="1" stop-color="#1A2A44"/></linearGradient>
 <radialGradient id="holoG"><stop offset="0" stop-color="#8AE8FF" stop-opacity="0.8"/><stop offset="1" stop-color="#3A9AFF" stop-opacity="0"/></radialGradient>
 <radialGradient id="floodG"><stop offset="0" stop-color="#FFF8E0" stop-opacity="0.9"/><stop offset="1" stop-color="#FFF8E0" stop-opacity="0"/></radialGradient>
 <radialGradient id="redGlow"><stop offset="0" stop-color="#FF6A3A" stop-opacity="0.85"/><stop offset="1" stop-color="#FF3A1A" stop-opacity="0"/></radialGradient>
</defs>`);
const has = (sh, f) => (sh.flags || []).includes(f);
// бөтен әскери кеме (өз дизайн)
function warShip(x, y, s, t, o = {}) {
  const b = Math.sin(t * 0.8 + x) * 8, gl = 0.6 + 0.3 * Math.sin(t * 4);
  let g = `<path d="M-420,0 L-300,-70 L260,-60 L440,-10 L460,10 L260,60 L-300,70Z" fill="#3A3A46" stroke="${OL}" stroke-width="7" stroke-linejoin="round"/>`;
  g += `<path d="M-300,-70 L-200,-140 L120,-130 L260,-60Z" fill="#4A4A58" stroke="${OL}" stroke-width="6" stroke-linejoin="round"/><path d="M-260,70 L-160,130 L140,120 L260,60Z" fill="#2E2E38" stroke="${OL}" stroke-width="6"/>`;
  g += [...Array(9)].map((_, i) => `<rect x="${-240 + i * 56}" y="-20" width="26" height="12" fill="#7CFF6A" opacity="${f1(gl)}"/>`).join('');
  g += `<path d="M-420,0 H-520" stroke="#7CFF6A" stroke-width="26" opacity="${f1(gl * 0.7)}" stroke-linecap="round"/><path d="M-60,-130 V-200 M40,-128 V-180" stroke="${OL}" stroke-width="8"/>`;
  g += `<path d="M200,-46 L330,-20 L200,-4Z" fill="#9AE89A" opacity="0.5"/>`;
  return `<g transform="translate(${f1(x)},${f1(y + b)}) scale(${o.flip ? -s : s},${s})">${g}</g>`;
}
Wd.warShip = warShip;
function skel(x, y, w, h, col, seed, burn) { // қираған зәулім үй қаңқасы
  const r = rnd(seed); let s = `<path d="M${x},${y} V${y - h} L${x + w * 0.3},${y - h - 30 - r() * 60} L${x + w * 0.55},${y - h + 40} L${x + w * 0.8},${y - h * (0.6 + r() * 0.2)} L${x + w},${y - h * 0.45} V${y}Z" fill="${col}" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/>`;
  for (let j = 0; j < Math.floor(h / 70); j++) for (let i = 0; i < Math.floor(w / 46); i++) { const xx = x + 14 + i * 46, yy = y - 60 - j * 70; if (yy < y - h * 0.5 && r() < 0.5) continue; s += `<rect x="${xx}" y="${yy}" width="22" height="34" fill="${burn && r() < 0.25 ? '#FF8A3A' : '#1A0A0A'}" opacity="0.9"/>`; }
  return s;
}
function rubble(y, seed, col = '#3A2420', n = 16) { const r = rnd(seed); let s = ''; for (let i = 0; i < n; i++) { const x = r() * W, w = 50 + r() * 140, h = 20 + r() * 70; s += `<path d="M${f1(x)},${f1(y)} L${f1(x + w * 0.2)},${f1(y - h)} L${f1(x + w * 0.7)},${f1(y - h * 0.8)} L${f1(x + w)},${f1(y)}Z" fill="${col}" stroke="${OL}" stroke-width="3"/>`; } return s; }
Wd.skel = skel; Wd.rubble = rubble;
function shield(x, y, r, col, rot = 0) { return `<g transform="translate(${x},${y}) rotate(${rot})"><circle r="${r}" fill="${col}" stroke="${OL}" stroke-width="5"/><circle r="${r * 0.66}" fill="none" stroke="#2A2A30" stroke-width="6" opacity="0.5"/><path d="M${-r * 0.5},${-r * 0.2} L${r * 0.4},${r * 0.5}" stroke="#1A1A1A" stroke-width="5"/></g>`; }
function helmIcon(x, y, s, col) { return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-40,20 Q-44,-46 0,-48 Q44,-46 40,20 L22,24 L18,-4 H-18 L-22,24Z" fill="${col}" stroke="${OL}" stroke-width="5"/><path d="M-26,-12 H26" stroke="#0A0A0A" stroke-width="8"/></g>`; }

// ===== сот залы =====
BG.court = (t, sh) => {
  let s = rect(0, 0, W, H, '#E8DCC4');
  for (let i = 0; i < 4; i++) { const x = 180 + i * 460; s += `<rect x="${x}" y="80" width="200" height="420" rx="8" fill="#C8DCE8" stroke="${OL}" stroke-width="5"/><path d="M${x + 100},80 V500 M${x},290 H${x + 200}" stroke="#8A6A4A" stroke-width="8"/><rect x="${x}" y="80" width="200" height="420" fill="#FFF8E0" opacity="${f1(0.15 + 0.05 * Math.sin(t + i))}"/>`; }
  s += `<rect x="0" y="520" width="${W}" height="200" fill="url(#wood)" stroke="${OL}" stroke-width="4"/>` + [...Array(12)].map((_, i) => `<rect x="${i * 160 + 20}" y="545" width="120" height="150" fill="none" stroke="#4A2E1A" stroke-width="5" opacity="0.6"/>`).join('');
  // судья орны
  s += `<path d="M660,700 V420 H1260 V700Z" fill="#7A4A2A" stroke="${OL}" stroke-width="6"/><rect x="640" y="400" width="640" height="40" fill="#5A3420" stroke="${OL}" stroke-width="5"/><circle cx="960" cy="560" r="70" fill="#C8A040" stroke="${OL}" stroke-width="5"/><path d="M960,520 V600 M930,600 H990 M922,538 H998" stroke="#7A5A20" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M922,538 L906,572 H938Z M998,538 L982,572 H1014Z" fill="#7A5A20"/>`;
  s += `<rect x="1040" y="360" width="80" height="40" fill="#3A2418" stroke="${OL}" stroke-width="4"/><g transform="translate(860,380) rotate(-20)"><rect x="-50" y="-14" width="100" height="28" rx="6" fill="#6A3A20" stroke="${OL}" stroke-width="4"/><path d="M0,14 V60" stroke="#6A3A20" stroke-width="10"/></g>`;
  s += rect(0, 720, W, 360, '#8A5A3A') + `<path d="M0,720 H1920" stroke="${OL}" stroke-width="4"/>` + [...Array(16)].map((_, i) => `<path d="M${i * 130},720 L${i * 130 - 200},1080" stroke="#6A4228" stroke-width="4"/>`).join('');
  s += `<path d="M0,880 H560 V940 H0Z M1360,880 H1920 V940 H1360Z" fill="#6A3E22" stroke="${OL}" stroke-width="4"/>`;
  return { bg: s, grade: null, fy: 1010 };
};
// ===== батырлар кеңесі (жасырын зал) =====
BG.council = (t, sh) => {
  let s = rect(0, 0, W, H, 'url(#techW)') + rect(0, 0, W, H, '#000', 'opacity="0"');
  s = `<rect width="${W}" height="${H}" fill="url(#techW)"/>`;
  for (let i = 0; i < 9; i++) { const x = 100 + i * 220; s += `<path d="M${x},0 V760" stroke="#2A4A7A" stroke-width="10" opacity="0.6"/><rect x="${x - 4}" y="${f1(100 + ((t * 80 + i * 90) % 600))}" width="8" height="60" fill="#6AD8FF" opacity="0.6"/>`; }
  s += `<path d="M0,760 Q960,680 1920,760 V1080 H0Z" fill="#141E32" stroke="${OL}" stroke-width="4"/>`;
  s += `<circle cx="960" cy="420" r="${f1(300 + 10 * Math.sin(t * 2))}" fill="url(#holoG)"/><circle cx="960" cy="420" r="150" fill="none" stroke="#8AE8FF" stroke-width="4" opacity="0.8"/><ellipse cx="960" cy="420" rx="150" ry="50" fill="none" stroke="#8AE8FF" stroke-width="3" opacity="0.6" transform="rotate(${f1(t * 20)},960,420)"/><ellipse cx="960" cy="420" rx="60" ry="150" fill="none" stroke="#8AE8FF" stroke-width="3" opacity="0.6"/>`;
  s += `<g opacity="${f1(0.7 + 0.2 * Math.sin(t * 3))}"><circle cx="1040" cy="380" r="16" fill="#7CFF6A"/><circle cx="1040" cy="380" r="34" fill="none" stroke="#7CFF6A" stroke-width="4"/></g>`;
  s += `<ellipse cx="960" cy="800" rx="520" ry="70" fill="#22324E" stroke="${OL}" stroke-width="5"/><ellipse cx="960" cy="790" rx="480" ry="52" fill="#2E4468"/><path d="M960,600 L760,790 M960,600 L1160,790" stroke="#8AE8FF" stroke-width="3" opacity="0.4"/>`;
  return { bg: s, grade: null, fy: 1010 };
};
// ===== стадион-арена (Нью-Йорк) =====
BG.stadium = (t, sh) => {
  let s = `<rect width="${W}" height="${H}" fill="url(#skyStad)"/>` + stars(t, 50, 23, 260) + skyline(121, 420, 160, 380, '#1A1E38', '#FFD66B', t);
  s += warShip(1450, 150, 0.55, t);
  const r = rnd(31), cols = ['#C87A6A', '#7A9AC8', '#E8C87A', '#9AC87A', '#C89AE8', '#E8E8E8'], cheer = has(sh, 'cheer');
  for (let row = 0; row < 5; row++) { const y0 = 440 + row * 70; s += `<path d="M0,${y0 + 90} Q960,${y0 - 70 + row * 20} 1920,${y0 + 90} V${y0 + 160} Q960,${y0 + row * 20} 0,${y0 + 160}Z" fill="${row % 2 ? '#2A3048' : '#343A56'}" stroke="${OL}" stroke-width="3"/>`;
    for (let i = 0; i < 30; i++) { const x = i * 66 + 10 + (row % 2) * 30, yy = y0 + 92 - Math.sin(x / W * Math.PI) * (160 - row * 20) + 30, j = cheer ? Math.abs(Math.sin(t * 8 + i + row)) * 8 : 0; s += `<circle cx="${x}" cy="${f1(yy - 18 - j)}" r="12" fill="${cols[(i + row) % cols.length]}" stroke="${OL}" stroke-width="2"/><rect x="${x - 12}" y="${f1(yy - 8 - j)}" width="24" height="20" fill="${cols[(i * 3 + row) % cols.length]}" opacity="0.8"/>`; } }
  for (const x of [160, 1760]) s += `<path d="M${x},780 V140" stroke="#3A3E4A" stroke-width="16"/><rect x="${x - 70}" y="100" width="140" height="60" fill="#5A5E6A" stroke="${OL}" stroke-width="4"/><circle cx="${x}" cy="130" r="160" fill="url(#floodG)" opacity="0.6"/>`;
  s += `<path d="M0,820 Q960,780 1920,820 V1080 H0Z" fill="#B8925A" stroke="${OL}" stroke-width="4"/><ellipse cx="960" cy="960" rx="820" ry="90" fill="#A88048" opacity="0.6"/><path d="M0,850 Q960,812 1920,850" stroke="#E8E8E8" stroke-width="6" opacity="0.4" fill="none"/>`;
  return { bg: s, grade: null, fy: 1010 };
};
// ===== қираған болашақ =====
BG.ruin = (t, sh) => {
  let s = `<rect width="${W}" height="${H}" fill="url(#skyRuin)"/><circle cx="1500" cy="300" r="110" fill="#FFB46A" opacity="0.6"/><circle cx="1500" cy="300" r="300" fill="url(#redGlow)" opacity="0.5"/>`;
  s += [[60, 180, 420], [300, 150, 560], [520, 200, 340], [1180, 180, 500], [1420, 140, 380], [1640, 220, 600]].map(([x, w, h], i) => `<g opacity="0.7">${skel(x, 760, w, h, '#3A1A1A', i + 3, 0)}</g>`).join('');
  s += skel(-20, 860, 260, 520, '#2A1414', 21, 1) + skel(1700, 860, 260, 460, '#2A1414', 22, 1) + `<path d="M800,860 L860,560 L900,620 L960,520 L1010,860Z" fill="#2A1414" stroke="${OL}" stroke-width="5"/>`;
  s += `<path d="M0,820 Q960,780 1920,820 V1080 H0Z" fill="#4A2A22" stroke="${OL}" stroke-width="4"/>` + rubble(900, 5, '#3A2018', 18) + rubble(1000, 9, '#2A1612', 12);
  s += fireFx(360, 880, 0.9, t, 4) + fireFx(1560, 900, 0.8, t, 6) + smokeFx(t, 8, 760, '#1A0A0A', 0.5, 9);
  for (let i = 0; i < 30; i++) { const ph = (t * 0.2 + i / 30) % 1; s += `<circle cx="${f1((i * 211 + t * 20) % W)}" cy="${f1(ph * H)}" r="${f1(2 + (i % 3))}" fill="#4A3A3A" opacity="0.6"/>`; }
  return { bg: s, grade: null, fy: 1010 };
};
// ===== тақ =====
BG.throne = (t, sh) => {
  let s = `<rect width="${W}" height="${H}" fill="url(#skyRuin)"/>` + skyline(131, 760, 200, 420, '#2A1212', '#FF8A3A', t);
  s += smokeFx(t, 6, 700, '#1A0808', 0.45, 4);
  // ілулі сауыттар мен қалқандар (жалпы пішіндер, белгісіз)
  s += `<path d="M280,180 H1640" stroke="#2A1A1A" stroke-width="10"/>` + [[380, '#8A8A96'], [700, '#B8402A'], [1220, '#6A8AB0'], [1540, '#C8A040']].map(([x, c], i) => `<path d="M${x},180 V250" stroke="#2A1A1A" stroke-width="5"/>` + (i % 2 ? helmIcon(x, 300, 1.2, c) : shield(x, 310, 56, c, i * 20))).join('');
  s += shield(960, 260, 40, '#5A6A5A', -15);
  // тақ — қирандыдан
  s += `<path d="M720,900 L740,440 L800,380 L860,470 L960,360 L1060,470 L1120,380 L1180,440 L1200,900Z" fill="#3A2A26" stroke="${OL}" stroke-width="7" stroke-linejoin="round"/><path d="M780,900 V620 H1140 V900Z" fill="#4A3630" stroke="${OL}" stroke-width="5"/><path d="M700,700 H800 V900 H700Z M1120,700 H1220 V900 H1120Z" fill="#2E2220" stroke="${OL}" stroke-width="5"/>`;
  s += `<path d="M0,860 Q960,830 1920,860 V1080 H0Z" fill="#3A221C" stroke="${OL}" stroke-width="4"/>` + rubble(940, 12, '#2A1612', 14) + `<path d="M760,900 H1160 L1220,960 H700Z" fill="#4A2E26" stroke="${OL}" stroke-width="4"/>`;
  s += fireFx(260, 900, 1, t, 2) + fireFx(1660, 900, 1, t, 5);
  return { bg: s, grade: null, fy: 1010, slots: n => n === 1 ? [960] : n === 2 ? [960, 1500] : null };
};
})();
