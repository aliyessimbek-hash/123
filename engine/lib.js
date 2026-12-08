// АТ-стиль: браузерная библиотека отрисовки. Всё в SVG 1920×1080, детерминировано от t (сек).
// Замеры — в комментариях: «реф: …» (STYLE_BIBLE.md, ref-anyzda/calibration/ref).
const W = 1920, H = 1080, FPS = 24;
const C = {
  outline: '#26262E',          // реф: контур тёмный ≈1.7 px@360 → 5 px@1080
  skin: '#F3D9BC', skinShade: '#E6C3A0',
  cheek: '#F2A3A3',
  hoodie: '#2E9E8F', hoodieShade: '#24877A', // наш акцент (у реф. — оранжевый #DE7A39; меняем, чтобы герой был свой)
  hair: '#24242C',
  navyTop: '#0A122E', navyBot: '#1E2957', // реф: фон титула #0A122E → #1E2957
  plaque: '#172849', plaqueStroke: '#3A4C78', // реф: плашка #172849
  title: '#ECCA3C',            // реф: текст титула #ECCA3C
  pop: '#F5C518',
  gold: '#FFC308', goldDark: '#D99A00', goldLight: '#FFE07A', // реф: солнце флага #FFC308
};
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, k) => a + (b - a) * k;
const ease = {
  outCubic: k => 1 - Math.pow(1 - clamp(k), 3),
  inOutSine: k => -(Math.cos(Math.PI * clamp(k)) - 1) / 2,
  outBack: k => { k = clamp(k); const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2); },
};
function rnd(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
const fr = n => n / FPS; // кадры → секунды

// ---------- общие слои ----------
function defs() {
  return `<defs>
  <linearGradient id="navy" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.navyTop}"/><stop offset="1" stop-color="${C.navyBot}"/></linearGradient>
  <radialGradient id="headG" cx="0.45" cy="0.3" r="0.8"><stop offset="0" stop-color="#FBE7D2"/><stop offset="0.55" stop-color="${C.skin}"/><stop offset="1" stop-color="${C.skinShade}"/></radialGradient>
  <linearGradient id="coinG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.goldLight}"/><stop offset="0.5" stop-color="${C.gold}"/><stop offset="1" stop-color="${C.goldDark}"/></linearGradient>
  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9FD0E6"/><stop offset="1" stop-color="#F3E7C9"/></linearGradient>
  <filter id="soft"><feGaussianBlur stdDeviation="2"/></filter>
  </defs>`;
}
function navyBg() { return `<rect width="${W}" height="${H}" fill="url(#navy)"/>`; }
function stars(t, n = 70, seed = 7) {
  const r = rnd(seed); let s = '';
  for (let i = 0; i < n; i++) {
    const x = r() * W, y = r() * H * 0.95, rad = 1.2 + r() * 2.2, ph = r() * 6.28;
    const a = 0.25 + 0.45 * (0.5 + 0.5 * Math.sin(t * (1 + r() * 2) + ph)); // мерцание
    s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rad.toFixed(1)}" fill="#fff" opacity="${a.toFixed(2)}"/>`;
  }
  return s;
}
// реф: постоянный оверлей диагональных лучей, сверху-слева вниз-вправо ≈60°, низкая прозрачность, медленный дрейф
function rays(t, opacity = 0.05) {
  let s = `<g opacity="1" style="mix-blend-mode:screen">`;
  const bands = [[-200, 160], [260, 90], [620, 220], [1100, 120], [1480, 180], [1900, 100]];
  for (const [x0, w] of bands) {
    const dx = x0 + Math.sin(t * 0.25 + x0) * 30;
    s += `<polygon points="${dx},-50 ${dx + w},-50 ${dx + w + 700},${H + 50} ${dx + 700},${H + 50}" fill="#C9D6FF" opacity="${opacity}"/>`;
  }
  return s + '</g>';
}
function fadeFromBlack(t, frames = 6) { // реф: R4 кадр 0 чёрный → полная яркость к кадру 6
  const a = 1 - clamp(t / fr(frames));
  return a > 0 ? `<rect width="${W}" height="${H}" fill="#000" opacity="${a.toFixed(3)}"/>` : '';
}

// ---------- текст ----------
function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
// реф: плашка титула — x 65–575/640 (0.80W), y 282–330/360, кегль прописной 17/360 = 0.047H, Oswald Bold П
function titlePlaque(text, t, tIn) {
  const k = ease.outCubic((t - tIn) / fr(5)); // реф: масштаб 15%→100% за 5 кадров (кадры 8–12), без перелёта
  if (t < tIn) return '';
  const s = lerp(0.15, 1, k), cx = W / 2, cy = 0.851 * H, w = 0.797 * W, h = 0.133 * H;
  return `<g transform="translate(${cx},${cy}) scale(${s.toFixed(4)})">
    <rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="16" fill="${C.plaque}" stroke="${C.plaqueStroke}" stroke-width="3" opacity="0.95"/>
    <text x="0" y="${0.047 * H / 2}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="${0.047 * H / 0.88}" /* круг 2: прописная+хвост Ң 0.061H → 0.050H как в реф. */ fill="${C.title}" letter-spacing="1">${esc(text)}</text>
  </g>`;
}
// реф: жёлтая поп-надпись с тёмной обводкой, наклон −4°, scale 40→100 % за 3 кадра (R4 41.4 с)
function popText(text, t, tIn, x, y, size = 90, rot = -4) {
  if (t < tIn) return '';
  const s = lerp(0.4, 1, ease.outBack((t - tIn) / fr(3)));
  return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s.toFixed(3)})"><text text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="${size}" fill="${C.pop}" stroke="${C.outline}" stroke-width="${size * 0.11}" paint-order="stroke" stroke-linejoin="round">${esc(text)}</text></g>`;
}

// ---------- персонаж: «Тікшаш» (свой маскот: круглая голова АТ-стиля + торчащий вихор) ----------
// expr: 'neutral' | 'smile' | 'sleepy' | 'blink' | 'dream'
function hero({ x, y, s = 1, view = 'front', expr = 'neutral', t = 0, hoodie = C.hoodie }) {
  const R = 62, ow = 5; // голова r=62 при s=1 (средний план)
  const tuft = `<path d="M-14,${-R + 6} C-20,${-R - 40} 4,${-R - 46} -2,${-R - 86} C14,${-R - 52} 30,${-R - 44} 18,${-R + 4} Z" fill="${C.hair}" stroke="${C.outline}" stroke-width="${ow}" stroke-linejoin="round"/>`;
  const body = `<path d="M-70,${R + 150} C-72,${R + 60} -58,${R + 8} 0,${R + 4} C58,${R + 8} 72,${R + 60} 70,${R + 150} Z" fill="${hoodie}" stroke="${C.outline}" stroke-width="${ow}"/>
    <path d="M-34,${R + 22} Q0,${R + 44} 34,${R + 22}" fill="none" stroke="${C.hoodieShade}" stroke-width="8" stroke-linecap="round"/>`;
  const head = `<circle r="${R}" fill="url(#headG)" stroke="${C.outline}" stroke-width="${ow}"/>`;
  let face = '';
  if (view === 'front') {
    const eyeY = 2, ex = 24;
    const eye = (sx) => {
      if (expr === 'sleepy' || expr === 'blink' || expr === 'dream') return `<path d="M${sx - 10},${eyeY} Q${sx},${eyeY + (expr === 'dream' ? -7 : 5)} ${sx + 10},${eyeY}" stroke="${C.outline}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;
      return `<circle cx="${sx}" cy="${eyeY}" r="6.5" fill="${C.outline}"/><circle cx="${sx + 2}" cy="${eyeY - 2}" r="1.8" fill="#fff"/>`;
    };
    const brow = (sx, d) => `<path d="M${sx - 10},${-18 + (expr === 'sleepy' ? 4 : 0)} L${sx + 10},${-18 + d}" stroke="${C.outline}" stroke-width="4" stroke-linecap="round"/>`;
    const mouth = expr === 'smile' || expr === 'dream'
      ? `<path d="M-12,26 Q0,40 12,26 Z" fill="#7A2E2E" stroke="${C.outline}" stroke-width="3" stroke-linejoin="round"/>`
      : expr === 'sleepy' ? `<ellipse cx="0" cy="31" rx="5" ry="6" fill="#7A2E2E" stroke="${C.outline}" stroke-width="3"/>`
      : `<path d="M-8,29 Q0,34 8,29" stroke="${C.outline}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    face = brow(-ex, 0) + brow(ex, 0) + eye(-ex) + eye(ex) +
      `<ellipse cx="${-ex - 12}" cy="20" rx="12" ry="7" fill="${C.cheek}" opacity="0.75"/><ellipse cx="${ex + 12}" cy="20" rx="12" ry="7" fill="${C.cheek}" opacity="0.75"/>` + mouth;
  } else {
    face = `<path d="M-40,40 Q0,58 40,40" stroke="${C.skinShade}" stroke-width="6" fill="none" opacity="0.6"/>`; // затылок
  }
  return `<g transform="translate(${x},${y}) scale(${s})">${body}${tuft}${head}${face}</g>`;
}
function sheep(x, y, s = 1, t = 0, seed = 1) {
  const bob = Math.sin(t * 2 + seed) * 2;
  return `<g transform="translate(${x},${y + bob}) scale(${s})">
    <rect x="-38" y="20" width="10" height="38" rx="4" fill="${C.outline}"/><rect x="26" y="20" width="10" height="38" rx="4" fill="${C.outline}"/>
    <g fill="#F7F4EC" stroke="${C.outline}" stroke-width="5">${[[-40, 0, 30], [-10, -14, 34], [24, -4, 30], [-24, 18, 28], [14, 18, 28]].map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}"/>`).join('')}</g>
    <path d="M-38,-4 C-40,20 30,24 40,0" fill="#F7F4EC"/>
    <ellipse cx="58" cy="-6" rx="20" ry="26" fill="#3B3940" stroke="${C.outline}" stroke-width="5"/>
    <circle cx="64" cy="-10" r="3.5" fill="#fff"/><ellipse cx="44" cy="-24" rx="10" ry="5" fill="#3B3940" stroke="${C.outline}" stroke-width="4"/>
  </g>`;
}
// эмблема титула: золотая монета ₸, «колышется» как флаг в реф. (поворот по Y через cos)
function coinEmblem(cx, cy, t, r = 210) {
  const sx = 0.95 + 0.05 * Math.cos(t * 2.2) /* реф: флаг колышется мягко, ширина ±5 % */, tilt = Math.sin(t * 1.6) * 3;
  let spark = '';
  const rr = rnd(3);
  for (let i = 0; i < 6; i++) {
    const a = rr() * 6.28, d = r * (1.15 + rr() * 0.3), ph = (t * 1.5 + i / 6) % 1, sc = Math.sin(ph * Math.PI);
    spark += `<path transform="translate(${cx + Math.cos(a) * d},${cy + Math.sin(a) * d}) scale(${(sc * 1.2).toFixed(2)})" d="M0,-16 L4,-4 L16,0 L4,4 L0,16 L-4,4 L-16,0 L-4,-4 Z" fill="#FFF3C4"/>`;
  }
  return `<g transform="translate(${cx},${cy}) rotate(${tilt.toFixed(2)}) scale(${sx.toFixed(3)},1)">
    <circle r="${r}" fill="${C.goldDark}" stroke="${C.outline}" stroke-width="6"/>
    <circle r="${r * 0.86}" fill="url(#coinG)" stroke="${C.goldDark}" stroke-width="8"/>
    <text y="${r * 0.36}" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="${r * 1.05}" fill="${C.goldDark}" opacity="0.9">₸</text>
    <ellipse cx="${-r * 0.35}" cy="${-r * 0.45}" rx="${r * 0.28}" ry="${r * 0.12}" fill="#fff" opacity="0.35" transform="rotate(-30)"/>
  </g>${spark}`;
}
// ---------- фоны: аул ----------
function aulWide(t) {
  return `<rect width="${W}" height="${H}" fill="url(#sky)"/>
  <circle cx="1580" cy="180" r="70" fill="#FFE9A8" opacity="0.9"/>
  <g fill="#fff" opacity="0.9"><ellipse cx="${300 + t * 6}" cy="170" rx="110" ry="30"/><ellipse cx="${360 + t * 6}" cy="150" rx="70" ry="30"/><ellipse cx="${1100 + t * 4}" cy="230" rx="90" ry="24"/></g>
  <path d="M0,560 C300,500 600,540 960,520 C1300,500 1600,540 1920,510 L1920,${H} L0,${H} Z" fill="#CDB57E" stroke="${C.outline}" stroke-width="5"/>
  <path d="M0,700 C400,660 900,690 1920,650 L1920,${H} L0,${H} Z" fill="#BFA36A"/>
  <g transform="translate(1320,400)" stroke="${C.outline}" stroke-width="5">
    <rect x="0" y="40" width="300" height="140" fill="#F4EEDF"/><polygon points="-20,44 150,-30 320,44" fill="#3E7CC0"/>
    <rect x="40" y="80" width="56" height="56" fill="#8EC6E0"/><rect x="200" y="80" width="56" height="56" fill="#8EC6E0"/><rect x="120" y="96" width="50" height="84" fill="#9C6A43"/>
  </g>
  <g stroke="${C.outline}" stroke-width="5" fill="#B9875A">${Array.from({ length: 14 }, (_, i) => `<rect x="${i * 70 - 10}" y="600" width="22" height="110" rx="4"/>`).join('')}<rect x="-10" y="625" width="980" height="16"/><rect x="-10" y="670" width="980" height="16"/></g>`;
}
function aulMedium(t) {
  return `<rect width="${W}" height="${H}" fill="url(#sky)"/>
  <circle cx="1650" cy="160" r="90" fill="#FFE9A8" opacity="0.9"/>
  <path d="M0,620 C500,580 1200,600 1920,570 L1920,${H} L0,${H} Z" fill="#CDB57E" stroke="${C.outline}" stroke-width="5"/>
  <path d="M0,820 C600,790 1300,810 1920,780 L1920,${H} L0,${H} Z" fill="#BFA36A"/>`;
}
function yurt(x, y, s = 1) {
  return `<g transform="translate(${x},${y}) scale(${s})" stroke="${C.outline}" stroke-width="5" stroke-linejoin="round">
    <path d="M-150,0 L-150,-90 Q0,-210 150,-90 L150,0 Z" fill="#F4EEDF"/>
    <path d="M-150,-90 Q0,-210 150,-90 Q0,-130 -150,-90 Z" fill="#C8553D"/>
    <path d="M-150,-60 L150,-60" stroke="#C8553D" stroke-width="12"/>
    <rect x="-34" y="-96" width="68" height="96" fill="#9C6A43"/>
    <path d="M-20,-80 L20,-80 M-20,-60 L20,-60" stroke="#E2B65A" stroke-width="5"/></g>`;
}
function kid(x, y, s, shirt, hairPath, t, seed) {
  const bob = Math.sin(t * 3 + seed) * 1.5;
  return `<g transform="translate(${x},${y + bob}) scale(${s})" stroke="${C.outline}" stroke-width="5">
    <path d="M-50,170 C-52,100 -40,62 0,60 C40,62 52,100 50,170 Z" fill="${shirt}"/>
    <circle r="56" fill="url(#headG)"/>${hairPath}
    <circle cx="-20" cy="4" r="5.5" fill="${C.outline}" stroke="none"/><circle cx="20" cy="4" r="5.5" fill="${C.outline}" stroke="none"/>
    <ellipse cx="-32" cy="20" rx="10" ry="6" fill="${C.cheek}" opacity="0.7" stroke="none"/><ellipse cx="32" cy="20" rx="10" ry="6" fill="${C.cheek}" opacity="0.7" stroke="none"/>
    <path d="M-8,28 Q0,34 8,28" fill="none" stroke-width="4" stroke-linecap="round"/></g>`;
}
function grandpa(x, y, s, t) {
  return `<g transform="translate(${x},${y}) scale(${s})" stroke="${C.outline}" stroke-width="5">
    <path d="M-55,190 C-58,100 -44,62 0,60 C44,62 58,100 55,190 Z" fill="#6B5A4A"/>
    <circle r="56" fill="url(#headG)"/>
    <path d="M-62,-14 Q0,-110 62,-14 Q0,-40 -62,-14 Z" fill="#2F2F38"/><path d="M-40,-60 Q0,-96 40,-60" fill="none" stroke="#C9A24A" stroke-width="6"/>
    <path d="M-30,24 Q0,80 30,24 Q0,40 -30,24 Z" fill="#EDEDED"/>
    <path d="M-28,4 L-14,4 M14,4 L28,4" stroke-width="5" stroke-linecap="round"/></g>`;
}
function fenceFront(y) {
  return `<g stroke="${C.outline}" stroke-width="5" fill="#B9875A">${Array.from({ length: 30 }, (_, i) => `<rect x="${i * 68 - 20}" y="${y}" width="26" height="${H - y + 20}" rx="5"/>`).join('')}<rect x="-20" y="${y + 40}" width="${W + 40}" height="20"/></g>`;
}
window.AT = { yurt, kid, grandpa, fenceFront, W, H, FPS, C, clamp, lerp, ease, fr, defs, navyBg, stars, rays, fadeFromBlack, titlePlaque, popText, hero, sheep, coinEmblem, aulWide, aulMedium };
