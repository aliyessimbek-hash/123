// Эпизод по таймлайну window.TL (build/<ep>/out/tl.js). АТ-стиль: жёсткие склейки, статичная камера,
// «наезд» = склейка на другой масштаб той же сцены (.w ×1 / .m ×1.45 / .c ×2.25).
(function () {
const { W, H, C, clamp, lerp, ease, fr, defs, navyBg, stars, rays, fadeFromBlack, titlePlaque, popText, sheep, coinEmblem } = window.AT;
const TL = window.TL; window.DURATION = TL.duration;
const O = C.outline, SW = 5;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
function rnd(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
function wrap(text, n) {
  const out = []; let line = '';
  for (const w of String(text).split(' ')) {
    if ((line + ' ' + w).trim().length > n && line) { out.push(line); line = w; } else line = (line + ' ' + w).trim();
  }
  if (line) out.push(line); return out;
}
function T(x, y, s, o = {}) {
  const size = o.size || 60, fam = o.fam || 'Montserrat', wt = o.wt || 900, fill = o.fill || '#fff', anc = o.anc || 'middle';
  const st = o.stroke ? `stroke="${o.stroke}" stroke-width="${o.sw || size * 0.1}" paint-order="stroke" stroke-linejoin="round"` : '';
  return `<text x="${x}" y="${y}" text-anchor="${anc}" font-family="${fam}" font-weight="${wt}" font-size="${size}" fill="${fill}" ${st} ${o.ls ? `letter-spacing="${o.ls}"` : ''} ${o.op != null ? `opacity="${o.op}"` : ''}>${esc(s)}</text>`;
}
function lines(x, y, arr, size, lh, o) { return arr.map((l, i) => T(x, y + i * size * lh, l, Object.assign({ size }, o))).join(''); }
const extraDefs = `<defs>
  <radialGradient id="vign" cx="0.5" cy="0.5" r="0.75"><stop offset="0.6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.35"/></radialGradient>
  <linearGradient id="night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B1030"/><stop offset="1" stop-color="#26306A"/></linearGradient>
  <linearGradient id="day" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8CCBEA"/><stop offset="1" stop-color="#E9F4F7"/></linearGradient>
  <linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F59E6B"/><stop offset="1" stop-color="#FBD9A2"/></linearGradient>
  <radialGradient id="glow" cx="0.5" cy="0.55" r="0.5"><stop offset="0" stop-color="#7FC8FF" stop-opacity="0.35"/><stop offset="1" stop-color="#7FC8FF" stop-opacity="0"/></radialGradient>
  <radialGradient id="spot" cx="0.5" cy="0" r="1"><stop offset="0" stop-color="#FFF6D0" stop-opacity="0.5"/><stop offset="1" stop-color="#FFF6D0" stop-opacity="0"/></radialGradient>
  <linearGradient id="screenG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1B2347"/><stop offset="1" stop-color="#0E1430"/></linearGradient>
  <linearGradient id="gold2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE47A"/><stop offset="1" stop-color="#F2A900"/></linearGradient>
  <pattern id="tiles" width="60" height="60" patternUnits="userSpaceOnUse"><rect width="60" height="60" fill="#DCEAF2"/><path d="M0,0 H60 M0,0 V60" stroke="#B5CCD8" stroke-width="4"/></pattern>
  <pattern id="dots" width="36" height="36" patternUnits="userSpaceOnUse"><rect width="36" height="36" fill="#F08A3C"/><circle cx="9" cy="9" r="4" fill="#FFE3C4"/><circle cx="27" cy="27" r="4" fill="#FFE3C4"/></pattern>
  <pattern id="kerch" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#F7F3EA"/><circle cx="10" cy="10" r="4" fill="#4D7CC4"/><circle cx="30" cy="30" r="4" fill="#4D7CC4"/></pattern>
  <pattern id="cloth" width="60" height="60" patternUnits="userSpaceOnUse"><rect width="60" height="60" fill="#F4F0E6"/><rect width="30" height="30" fill="#D9534F" opacity="0.8"/><rect x="30" y="30" width="30" height="30" fill="#D9534F" opacity="0.8"/></pattern>
  <pattern id="stripe" width="40" height="36" patternUnits="userSpaceOnUse"><rect width="40" height="36" fill="#F4F4F0"/><rect width="40" height="18" fill="#4D7CC4"/></pattern>
  <pattern id="plaid" width="64" height="64" patternUnits="userSpaceOnUse"><rect width="64" height="64" fill="#B5453A"/><rect x="0" y="24" width="64" height="16" fill="#7A2A22" opacity="0.7"/><rect x="24" y="0" width="16" height="64" fill="#7A2A22" opacity="0.7"/><path d="M0,8 H64 M8,0 V64" stroke="#E8C9A0" stroke-width="3" opacity="0.6"/></pattern>
  <linearGradient id="rocketG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#C9CED8"/><stop offset="0.35" stop-color="#FFFFFF"/><stop offset="0.7" stop-color="#EEF0F4"/><stop offset="1" stop-color="#A9B0BE"/></linearGradient>
  <linearGradient id="steelG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8A929E"/><stop offset="0.3" stop-color="#E4E8EE"/><stop offset="0.55" stop-color="#B9C0CA"/><stop offset="0.8" stop-color="#D8DDE4"/><stop offset="1" stop-color="#7A828E"/></linearGradient>
  <linearGradient id="flameG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF6C8"/><stop offset="0.35" stop-color="#FFC93C"/><stop offset="0.75" stop-color="#F2702A"/><stop offset="1" stop-color="#E8453C" stop-opacity="0"/></linearGradient>
  <radialGradient id="fireR" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#FFF6C8"/><stop offset="0.4" stop-color="#FFC93C"/><stop offset="0.8" stop-color="#F2702A"/><stop offset="1" stop-color="#C8343A"/></radialGradient>
  <radialGradient id="glowO" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#FFB547" stop-opacity="0.75"/><stop offset="1" stop-color="#FFB547" stop-opacity="0"/></radialGradient>
  <radialGradient id="marsG" cx="0.38" cy="0.35" r="0.75"><stop offset="0" stop-color="#F29A5C"/><stop offset="0.6" stop-color="#D2582E"/><stop offset="1" stop-color="#7A2A18"/></radialGradient>
  <radialGradient id="oceanG" cx="0.38" cy="0.35" r="0.75"><stop offset="0" stop-color="#5FB4F0"/><stop offset="0.65" stop-color="#2D6FC0"/><stop offset="1" stop-color="#173F86"/></radialGradient>
  <radialGradient id="atmoG" cx="0.5" cy="0.5" r="0.5"><stop offset="0.86" stop-color="#7FD0FF" stop-opacity="0"/><stop offset="0.93" stop-color="#9FE0FF" stop-opacity="0.65"/><stop offset="1" stop-color="#9FE0FF" stop-opacity="0"/></radialGradient>
  <radialGradient id="sunG" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#FFFBE6"/><stop offset="0.25" stop-color="#FFE47A"/><stop offset="0.6" stop-color="#FFB547" stop-opacity="0.45"/><stop offset="1" stop-color="#FFB547" stop-opacity="0"/></radialGradient>
  <linearGradient id="spaceG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#03050F"/><stop offset="1" stop-color="#0D1430"/></linearGradient>
  <linearGradient id="marsSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E8A27A"/><stop offset="1" stop-color="#F6D2B0"/></linearGradient>
  <linearGradient id="screenB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0E2A4A"/><stop offset="1" stop-color="#06162A"/></linearGradient>
</defs>`;

// ================= ЛИЦО =================
function face(expr, t, o = {}) {
  const ex = 24, seed = o.seed || 0;
  const blink = ((t + seed * 0.53) % 3.3) < 0.09;
  const dot = sx => `<circle cx="${sx}" cy="2" r="6.5" fill="${O}"/><circle cx="${sx + 2}" cy="0" r="1.8" fill="#fff"/>`;
  const shut = (sx, up) => `<path d="M${sx - 11},${up ? 5 : 0} Q${sx},${up ? -8 : 9} ${sx + 11},${up ? 5 : 0}" stroke="${O}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;
  const brow = (x1, y1, x2, y2) => `<path d="M${x1},${y1} L${x2},${y2}" stroke="${O}" stroke-width="4.5" stroke-linecap="round"/>`;
  let eyes = '', brows = '', mouth = '', extra = '', cheeks = true;
  const B = (lo, li, ri, ro) => brow(-ex - 11, lo, -ex + 9, li) + brow(ex - 9, ri, ex + 11, ro);
  switch (expr) {
    case 'smile': eyes = blink ? shut(-ex) + shut(ex) : dot(-ex) + dot(ex); brows = B(-19, -21, -21, -19);
      mouth = `<path d="M-14,24 Q0,42 14,24 Z" fill="#7A2E2E" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/>`; break;
    case 'happy': eyes = shut(-ex, 1) + shut(ex, 1); brows = B(-24, -27, -27, -24);
      mouth = `<path d="M-22,20 Q0,56 22,20 Z" fill="#7A2E2E" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/><path d="M-10,38 Q0,30 10,38 Q0,46 -10,38Z" fill="#E66A6A"/>`; break;
    case 'sad': eyes = blink ? shut(-ex) + shut(ex) : dot(-ex) + dot(ex); brows = B(-16, -24, -24, -16);
      mouth = `<path d="M-12,36 Q0,25 12,36" stroke="${O}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`; cheeks = false; break;
    case 'cry': {
      eyes = shut(-ex) + shut(ex); brows = B(-15, -25, -25, -15);
      mouth = `<path d="M-16,32 Q0,18 16,32 Q0,46 -16,32Z" fill="#7A2E2E" stroke="${O}" stroke-width="3.5"/>`;
      const ph = (t * 1.6) % 1;
      for (const sx of [-ex, ex]) extra += `<path d="M${sx - 6},8 Q${sx - 4},40 ${sx - 2},60" stroke="#6EC6F0" stroke-width="7" fill="none" stroke-linecap="round" opacity="0.9"/><circle cx="${sx - 2}" cy="${62 + ph * 40}" r="${5 - ph * 2}" fill="#6EC6F0" opacity="${1 - ph}"/>`;
      break; }
    case 'shock': eyes = [-ex, ex].map(sx => `<circle cx="${sx}" cy="0" r="13" fill="#fff" stroke="${O}" stroke-width="4"/><circle cx="${sx}" cy="1" r="4.5" fill="${O}"/>`).join('');
      brows = B(-32, -36, -36, -32); mouth = `<ellipse cx="0" cy="34" rx="9" ry="13" fill="#7A2E2E" stroke="${O}" stroke-width="3.5"/>`; cheeks = false; break;
    case 'smirk': eyes = [-ex, ex].map(sx => `<circle cx="${sx}" cy="4" r="6.5" fill="${O}"/><path d="M${sx - 11},-1 L${sx + 11},-1" stroke="${O}" stroke-width="5" stroke-linecap="round"/>`).join('');
      brows = brow(-ex - 11, -18, -ex + 9, -16) + brow(ex - 9, -26, ex + 11, -22);
      mouth = `<path d="M-12,30 Q6,36 18,20" stroke="${O}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`; break;
    case 'sweat': { eyes = blink ? shut(-ex) + shut(ex) : dot(-ex) + dot(ex); brows = B(-17, -23, -23, -17);
      mouth = `<path d="M-16,32 q8,-7 16,0 q8,7 16,0" stroke="${O}" stroke-width="4" fill="none" stroke-linecap="round" transform="translate(-8,0)"/>`;
      const dy = (t * 25) % 30;
      extra = `<path transform="translate(56,${-34 + dy})" d="M0,-16 Q10,0 6,8 A8,8 0 1 1 -6,8 Q-10,0 0,-16Z" fill="#8FD3F5" stroke="${O}" stroke-width="3"/>`; break; }
    case 'sleepyq': case 'sleepy': eyes = shut(-ex) + shut(ex); brows = B(-14, -14, -14, -14);
      mouth = `<ellipse cx="0" cy="32" rx="5" ry="6" fill="#7A2E2E" stroke="${O}" stroke-width="3"/>`;
      if (expr === 'sleepy') for (let i = 0; i < 3; i++) { const ph = (t * 0.6 + i / 3) % 1; extra += T(70 + ph * 50, -60 - ph * 80, 'z', { size: 26 + i * 6, fill: '#fff', stroke: O, sw: 5, op: (1 - ph).toFixed(2) }); }
      break;
    case 'angry': eyes = dot(-ex) + dot(ex); brows = B(-26, -14, -14, -26);
      mouth = `<path d="M-16,24 H16 V38 H-16 Z" fill="#fff" stroke="${O}" stroke-width="3.5"/><path d="M-16,31 H16" stroke="${O}" stroke-width="2.5"/>`;
      extra = `<g transform="translate(40,-40)" stroke="#D9342B" stroke-width="5" stroke-linecap="round"><path d="M-10,-2 Q-2,-2 -2,-10 M2,-10 Q2,-2 10,-2 M10,2 Q2,2 2,10 M-2,10 Q-2,2 -10,2" fill="none"/></g><circle cx="0" cy="10" r="56" fill="#E8453C" opacity="0.12"/>`;
      cheeks = false; break;
    default: eyes = blink ? shut(-ex) + shut(ex) : dot(-ex) + dot(ex); brows = B(-19, -19, -19, -19);
      mouth = `<path d="M-9,29 Q0,34 9,29" stroke="${O}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;
  }
  if (o.talk && !['happy', 'shock', 'cry', 'angry'].includes(expr)) {
    const k = Math.abs(Math.sin(t * 13 + seed)) * (0.5 + 0.5 * Math.abs(Math.sin(t * 3.1)));
    mouth = `<ellipse cx="0" cy="30" rx="${10 + k * 3}" ry="${2 + k * 10}" fill="#7A2E2E" stroke="${O}" stroke-width="3.5"/>`;
  }
  const ck = cheeks ? `<ellipse cx="${-ex - 12}" cy="20" rx="12" ry="7" fill="${C.cheek}" opacity="0.75"/><ellipse cx="${ex + 12}" cy="20" rx="12" ry="7" fill="${C.cheek}" opacity="0.75"/>` : '';
  return brows + eyes + ck + mouth + extra;
}

// ================= ПЕРСОНАЖИ =================
const PEOPLE = {
  h: { shirt: C.hoodie, shade: C.hoodieShade, hair: 'tuft', bw: 70 },
  n: { shirt: '#E8833A', shade: '#C96A25', hair: 'cap', bw: 74 },
  d: { shirt: '#A33A55', shade: '#86304A', hair: 'pony', bw: 64 },
  a: { shirt: '#5B3FA8', shade: '#47318A', hair: 'slick', bw: 72, inner: '#fff', chain: 1 },
  e: { shirt: '#2D3142', shade: '#1F2230', hair: 'bald', bw: 92, inner: '#fff', tie: '#C8343A', adult: 1, s: 1.1 },
  z: { shirt: '#4B3B6B', shade: '#3B2E56', hair: 'bun', bw: 80, adult: 1, s: 1.05, glasses: 'thick' },
  s: { shirt: '#3E8E5E', shade: '#2F7049', hair: 'scarfS', bw: 86, adult: 1, s: 1.05, apron: 1 },
  g: { shirt: '#7B3F8C', shade: '#62306F', hair: 'scarfG', bw: 82, adult: 1, s: 1.05, glasses: 'small', vest: 1 },
  t: { shirt: '#8A6A4A', shade: '#6F543A', hair: 'part', bw: 84, adult: 1, s: 1.08, glasses: 'rect', inner: '#E8E2D0', tie: '#2E5E9E' },
  b: { shirt: '#4D7CC4', shade: '#3A63A3', hair: 'curly', bw: 70 },
  r: { shirt: '#4A4F5C', shade: '#3A3E49', hair: 'short', hairCol: '#8A8A94', bw: 90, adult: 1, s: 1.08, inner: '#F4F4F8', tie: '#7A2E2E', mustache: 1 },
  v: { shirt: '#5A4636', shade: '#47372A', hair: 'bald', bw: 94, adult: 1, s: 1.1, inner: '#E8E2D0', tie: '#2E5E9E', beard: 1 },
};
// наряды героя (@outfit); TL.cfg.hero — наряд по умолчанию
const OUTFIT = {
  hoodie: {},
  tee: { shirt: '#2D2D38', shade: '#1F1F28', short: 1, print: 'rocket' },
  kid: { shirt: 'url(#stripe)', shade: '#3A66A8', sleeve: 'url(#stripe)', short: 1, kid: 1 },
  teen: { shirt: 'url(#plaid)', shade: '#7A2A22', sleeve: 'url(#plaid)' },
  suit: { shirt: '#1F2A44', shade: '#151D33', inner: '#F4F4F8', lapel: 1 },
};
const HOUT = (TL.cfg && TL.cfg.hero) || '', PANTS = !!(TL.cfg && TL.cfg.pants);
function spec(code, outfit, flags) {
  const base = PEOPLE[code]; let p = Object.assign({}, base);
  const o = code === 'h' ? OUTFIT[outfit || HOUT] : null;
  if (o) Object.assign(p, o);
  if (flags) { p.bandage = flags.includes('bandage'); p.dirty = flags.includes('dirty'); }
  return p;
}
function hairBack(h) {
  switch (h) {
    case 'tuft': return `<path d="M-14,-56 C-20,-96 4,-102 -2,-142 C14,-108 30,-100 18,-52 Z" fill="${C.hair}" stroke="${O}" stroke-width="${SW}" stroke-linejoin="round"/>`;
    case 'pony': return `<path d="M-70,-4 Q-78,-80 0,-78 Q78,-80 70,-4 L74,120 Q40,140 30,96 L-30,96 Q-40,140 -74,120 Z" fill="#1E1C24" stroke="${O}" stroke-width="${SW}"/>`;
    case 'cap': return `<path d="M-40,-52 L-98,-40 Q-104,-30 -92,-26 L-36,-34 Z" fill="#C8343A" stroke="${O}" stroke-width="${SW}" stroke-linejoin="round"/>`;
    case 'bun': return `<circle cx="0" cy="-74" r="30" fill="#B9B6C2" stroke="${O}" stroke-width="${SW}"/>`;
    case 'scarfS': return `<path d="M-74,-6 Q-80,-86 0,-88 Q80,-86 74,-6 L84,70 Q60,90 52,40 L-52,40 Q-60,90 -84,70 Z" fill="url(#dots)" stroke="${O}" stroke-width="${SW}"/>`;
    case 'scarfG': return `<path d="M-76,0 Q-82,-88 0,-90 Q82,-88 76,0 L70,60 L-70,60 Z" fill="url(#kerch)" stroke="${O}" stroke-width="${SW}"/>`;
    case 'longF': return `<path d="M-68,-4 Q-76,-82 0,-80 Q76,-82 68,-4 L72,90 L-72,90 Z" fill="#6B4226" stroke="${O}" stroke-width="${SW}"/>`;
  }
  return '';
}
function hairFront(h, p) {
  const hc = (p && p.hairCol) || '#3A2A20';
  switch (h) {
    case 'tuft': return `<path d="M-48,-38 Q-20,-66 18,-60 Q-8,-50 -14,-40 Q-30,-50 -48,-38Z" fill="${C.hair}"/>`;
    case 'cap': return `<path d="M-63,-14 Q-62,-78 0,-80 Q62,-78 63,-14 Q0,-36 -63,-14Z" fill="#C8343A" stroke="${O}" stroke-width="${SW}"/><path d="M-30,-58 Q0,-70 30,-58" stroke="#fff" stroke-width="6" fill="none"/>`;
    case 'pony': return `<path d="M-62,-6 Q-58,-70 0,-68 Q58,-70 62,-6 Q44,-34 16,-34 Q10,-26 4,-34 Q-30,-38 -62,-6Z" fill="#1E1C24" stroke="${O}" stroke-width="${SW}"/><rect x="30" y="-58" width="22" height="10" rx="4" fill="#F5C518" stroke="${O}" stroke-width="3" transform="rotate(-20 41 -53)"/>`;
    case 'slick': return `<path d="M-64,-4 Q-66,-76 6,-74 Q72,-72 64,-8 Q52,-48 4,-46 Q-40,-44 -64,-4Z" fill="#6B4226" stroke="${O}" stroke-width="${SW}"/><path d="M-20,-60 Q10,-68 40,-56" stroke="#9A6A42" stroke-width="6" fill="none"/>
      <g transform="translate(0,-62)"><ellipse cx="-22" cy="0" rx="20" ry="12" fill="#1C1C24" stroke="${O}" stroke-width="3"/><ellipse cx="22" cy="0" rx="20" ry="12" fill="#1C1C24" stroke="${O}" stroke-width="3"/><path d="M-3,0 H3" stroke="${O}" stroke-width="4"/></g>`;
    case 'bald': return `<path d="M-62,-10 Q-70,-40 -54,-50 Q-50,-24 -60,10Z M62,-10 Q70,-40 54,-50 Q50,-24 60,10Z" fill="#9A9AA6" stroke="${O}" stroke-width="4"/><ellipse cx="-18" cy="-44" rx="18" ry="8" fill="#fff" opacity="0.45" transform="rotate(-20)"/>`;
    case 'bun': return `<path d="M-63,-6 Q-62,-74 0,-74 Q62,-74 63,-6 Q40,-50 0,-50 Q-40,-50 -63,-6Z" fill="#B9B6C2" stroke="${O}" stroke-width="${SW}"/>`;
    case 'scarfS': return `<path d="M-66,-10 Q-60,-84 0,-84 Q60,-84 66,-10 Q30,-50 0,-48 Q-30,-50 -66,-10Z" fill="url(#dots)" stroke="${O}" stroke-width="${SW}"/>`;
    case 'scarfG': return `<path d="M-66,-4 Q-60,-86 0,-86 Q60,-86 66,-4 Q30,-46 0,-44 Q-30,-46 -66,-4Z" fill="url(#kerch)" stroke="${O}" stroke-width="${SW}"/><path d="M-20,58 L0,82 L20,58 Z" fill="url(#kerch)" stroke="${O}" stroke-width="4"/>`;
    case 'part': return `<path d="M-64,-6 Q-64,-74 0,-74 Q64,-74 64,-6 Q56,-40 24,-46 L14,-40 Q-30,-52 -64,-6Z" fill="#4A3426" stroke="${O}" stroke-width="${SW}"/>`;
    case 'curly': return `<path d="M-64,-4 Q-74,-56 -44,-70 Q-34,-94 -8,-86 Q10,-100 32,-86 Q60,-86 62,-58 Q74,-30 64,-4 Q52,-40 30,-40 Q12,-52 -8,-42 Q-40,-46 -64,-4Z" fill="#3A2A20" stroke="${O}" stroke-width="${SW}"/><g fill="none" stroke="#5A4232" stroke-width="4"><circle cx="-34" cy="-62" r="9"/><circle cx="2" cy="-70" r="9"/><circle cx="36" cy="-62" r="9"/></g>`;
    case 'short': return `<path d="M-63,-8 Q-62,-74 0,-76 Q62,-74 63,-8 Q52,-46 10,-48 Q-44,-48 -63,-8Z" fill="${hc}" stroke="${O}" stroke-width="${SW}"/>`;
    case 'longF': return `<path d="M-62,-6 Q-58,-72 0,-72 Q58,-72 62,-6 Q40,-44 0,-46 Q-40,-44 -62,-6Z" fill="#6B4226" stroke="${O}" stroke-width="${SW}"/>`;
    case 'hardhat': return `<path d="M-68,-22 Q-66,-96 0,-98 Q66,-96 68,-22 Z" fill="${(p && p.hat) || '#F5C518'}" stroke="${O}" stroke-width="${SW}"/><path d="M-86,-26 H86 Q90,-12 80,-10 H-80 Q-90,-12 -86,-26Z" fill="${(p && p.hat) || '#F5C518'}" stroke="${O}" stroke-width="4.5"/><path d="M0,-96 V-26" stroke="${O}" stroke-width="4" opacity="0.5"/>`;
    case 'kalpak': return `<path d="M-60,-26 L-36,-126 Q0,-146 36,-126 L60,-26Z" fill="#F4F0E6" stroke="${O}" stroke-width="${SW}" stroke-linejoin="round"/><path d="M-68,-34 Q0,-10 68,-34 L70,-16 Q0,8 -70,-16Z" fill="#1C1C24" stroke="${O}" stroke-width="4"/><path d="M-24,-80 q12,-14 24,0 q12,14 24,0" stroke="#C8553D" stroke-width="4" fill="none"/>`;
  }
  return '';
}
function faceExtras(p, expr) {
  let s = '';
  if (p.glasses === 'thick') s += `<g fill="#fff" fill-opacity="0.25" stroke="${O}" stroke-width="7"><circle cx="-24" cy="2" r="20"/><circle cx="24" cy="2" r="20"/></g><path d="M-4,0 H4" stroke="${O}" stroke-width="6"/>`;
  if (p.glasses === 'small') s += `<g fill="none" stroke="#6B5A4A" stroke-width="4"><circle cx="-24" cy="2" r="15"/><circle cx="24" cy="2" r="15"/><path d="M-9,0 H9"/></g>`;
  if (p.glasses === 'rect') s += `<g fill="#fff" fill-opacity="0.2" stroke="${O}" stroke-width="4.5"><rect x="-44" y="-12" width="38" height="26" rx="6"/><rect x="6" y="-12" width="38" height="26" rx="6"/><path d="M-6,0 H6"/></g>`;
  if (p.hair === 'bald' && !p.beard) s += `<path d="M-26,18 Q-12,8 0,16 Q12,8 26,18 Q12,24 0,20 Q-12,24 -26,18Z" fill="#5A5A66" stroke="${O}" stroke-width="3"/>`;
  if (p.hair === 'part') s += `<path d="M-52,20 Q-50,64 0,66 Q50,64 52,20 Q40,50 20,46 Q0,54 -20,46 Q-40,50 -52,20Z" fill="#4A3426" opacity="0.85"/>`;
  if (p.hair === 'scarfG') s += `<path d="M-44,30 Q-40,36 -34,34 M44,30 Q40,36 34,34" stroke="${C.skinShade}" stroke-width="3" fill="none"/>`;
  if (p.mustache) s += `<path d="M-30,22 Q-14,10 0,18 Q14,10 30,22 Q16,26 0,22 Q-16,26 -30,22Z" fill="#6A6A74" stroke="${O}" stroke-width="3"/>`;
  if (p.beard) s += `<path d="M-56,12 Q-54,74 0,80 Q54,74 56,12 Q44,48 22,44 Q0,52 -22,44 Q-44,48 -56,12Z" fill="#7A6A5A" stroke="${O}" stroke-width="3.5"/><path d="M-12,26 Q0,32 12,26" stroke="${O}" stroke-width="4" fill="none"/>`;
  if (p.headset) s += `<path d="M-64,-6 Q-62,-80 0,-82 Q62,-80 64,-6" stroke="#2B2B33" stroke-width="9" fill="none"/><rect x="-74" y="-14" width="20" height="34" rx="8" fill="#2B2B33"/><rect x="54" y="-14" width="20" height="34" rx="8" fill="#2B2B33"/><path d="M-64,16 Q-60,46 -24,44" stroke="#2B2B33" stroke-width="5" fill="none"/><circle cx="-22" cy="44" r="6" fill="#E8453C"/>`;
  if (p.bandage) s += `<path d="M-62,-30 Q0,-48 62,-30 L62,-12 Q0,-30 -62,-12Z" fill="#F4F4F0" stroke="${O}" stroke-width="4"/><path d="M40,-30 l14,-22 M46,-26 l20,-12" stroke="#F4F4F0" stroke-width="9" stroke-linecap="round"/><g transform="translate(38,30) rotate(-25)"><rect x="-16" y="-7" width="32" height="14" rx="5" fill="#F2C9A0" stroke="${O}" stroke-width="3"/><path d="M-4,-3 V3 M4,-3 V3" stroke="${O}" stroke-width="2"/></g>`;
  if (p.dirty) s += `<g fill="#3A3436" opacity="0.55"><ellipse cx="-38" cy="24" rx="16" ry="9"/><ellipse cx="30" cy="-30" rx="20" ry="8" transform="rotate(-15 30 -30)"/><ellipse cx="44" cy="34" rx="9" ry="6"/><circle cx="-12" cy="-44" r="6"/></g>`;
  return s;
}
// рука: плечо S → локоть E → кисть Hd; короткий рукав — предплечье цвета кожи
function limb(S, E, Hd, col, short, w = 36) {
  const up = `M${S[0]},${S[1]} L${E[0]},${E[1]}`, lo = `M${E[0]},${E[1]} L${Hd[0]},${Hd[1]}`;
  return `<path d="M${S[0]},${S[1]} L${E[0]},${E[1]} L${Hd[0]},${Hd[1]}" stroke="${O}" stroke-width="${w + 10}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="${lo}" stroke="${short ? C.skin : col}" stroke-width="${w}" stroke-linecap="round"/><path d="${up}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
}
const hand = (x, y, r = 21) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.skin}" stroke="${O}" stroke-width="4.5"/>`;
function arms(p, pose, t, seed) {
  const bw = p.bw, sx = bw - 14, sy = 124, col = p.sleeve || p.shade, sh = p.short;
  const hang = sg => limb([sg * sx, sy], [sg * (bw + 16), 250], [sg * (bw + 10), 372], col, sh) + hand(sg * (bw + 10), 384);
  let back = '', front = '';
  const wob = Math.sin(t * 7 + seed) * 6;
  switch (pose) {
    case 'up': for (const sg of [-1, 1]) front += limb([sg * sx, sy], [sg * (bw + 76), 46 + wob], [sg * (bw + 54), -96 + wob], col, sh) + hand(sg * (bw + 54), -104 + wob, 24); break;
    case 'point': back = hang(-1); front = limb([sx, sy], [bw + 86, 96], [bw + 150, 6], col, sh) + `<g transform="translate(${bw + 150},6) rotate(-40)"><rect x="-8" y="-58" width="16" height="44" rx="8" fill="${C.skin}" stroke="${O}" stroke-width="4"/></g>` + hand(bw + 150, 6); break;
    case 'face': for (const sg of [-1, 1]) front += limb([sg * sx, sy], [sg * (bw + 44), 196], [sg * 60, 34], col, sh) + hand(sg * 60, 30, 23); break;
    case 'book': for (const sg of [-1, 1]) back += limb([sg * sx, sy], [sg * (bw + 30), 236], [sg * 76, 196], col, sh);
      front = `<g transform="translate(0,${176 + Math.sin(t * 1.5) * 3})"><path d="M0,-6 L-118,-30 L-122,58 L0,76 Z" fill="#C8343A" stroke="${O}" stroke-width="4.5" stroke-linejoin="round"/><path d="M0,-6 L118,-30 L122,58 L0,76 Z" fill="#C8343A" stroke="${O}" stroke-width="4.5" stroke-linejoin="round"/>
        <path d="M0,-2 L-106,-22 L-108,50 L0,66 Z M0,-2 L106,-22 L108,50 L0,66 Z" fill="#FBF6E6" stroke="${O}" stroke-width="3.5"/><path d="M-90,0 L-16,12 M-90,16 L-16,28 M-90,32 L-16,44 M16,12 L90,0 M16,28 L90,16 M16,44 L90,32" stroke="#9AA0AA" stroke-width="3"/></g>` + hand(-112, 206) + hand(112, 206); break;
    case 'laptop': for (const sg of [-1, 1]) back += limb([sg * sx, sy], [sg * (bw + 26), 250], [sg * 86, 262], col, sh);
      front = `<g transform="translate(0,196)"><rect x="-150" y="-70" width="300" height="190" rx="14" fill="#B9BFCB" stroke="${O}" stroke-width="${SW}"/><rect x="-140" y="-60" width="280" height="170" rx="10" fill="#CDD2DC"/><circle cx="0" cy="20" r="26" fill="#2E9E8F" stroke="${O}" stroke-width="4"/><path d="M-8,30 L0,4 L8,30 Z" fill="#fff"/></g>`; break;
    case 'phone': back = hang(-1); front = limb([sx, sy], [bw + 64, 150], [70, 14], col, sh) + `<g transform="translate(78,-6) rotate(12)"><rect x="-17" y="-40" width="34" height="74" rx="8" fill="#1C1C24" stroke="${O}" stroke-width="3.5"/></g>` + hand(74, 22); break;
    case 'think': back = hang(-1); front = limb([sx, sy], [bw + 36, 210], [26, 74], col, sh) + hand(26, 74); break;
    default: back = hang(-1) + hang(1);
  }
  return { back, front };
}
function body(p) {
  const R = 62, bw = p.bw, top = R + 4;
  let s = `<path d="M${-bw - 46},700 L${-bw},${R + 140} C${-bw - 2},${R + 50} ${-bw * 0.8},${R + 8} 0,${top} C${bw * 0.8},${R + 8} ${bw + 2},${R + 50} ${bw},${R + 140} L${bw + 46},700 Z" fill="${p.shirt}" stroke="${O}" stroke-width="${SW}"/>`;
  if (p.pants !== false && PANTS) { const pc = p.pants || '#2E3A56'; s += `<path d="M${-bw - 18},330 L${-bw - 44},700 L-10,700 L0,450 L10,700 L${bw + 44},700 L${bw + 18},330 Z" fill="${pc}" stroke="${O}" stroke-width="${SW}" stroke-linejoin="round"/><path d="M${-bw - 18},334 H${bw + 18}" stroke="#2B2B33" stroke-width="10"/>`; }
  if (p.lapel) s += `<path d="M-30,${top + 2} L-6,${top + 150} L-44,${top + 60} L-58,${top + 20}Z M30,${top + 2} L6,${top + 150} L44,${top + 60} L58,${top + 20}Z" fill="${p.shade}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>`;
  if (p.inner) s += `<path d="M-22,${top + 2} L0,${top + 70} L22,${top + 2} Z" fill="${p.inner}" stroke="${O}" stroke-width="4"/>`;
  if (p.tie) s += `<path d="M-8,${top + 14} L8,${top + 14} L12,${top + 80} L0,${top + 96} L-12,${top + 80} Z" fill="${p.tie}" stroke="${O}" stroke-width="3.5"/>`;
  if (p.chain) s += `<path d="M-26,${top + 8} Q0,${top + 64} 26,${top + 8}" stroke="#F5C518" stroke-width="7" fill="none"/><circle cx="0" cy="${top + 40}" r="10" fill="#F5C518" stroke="${O}" stroke-width="3"/>`;
  if (p.apron) s += `<path d="M-50,${top + 60} L50,${top + 60} L60,700 L-60,700 Z" fill="#F6F1E4" stroke="${O}" stroke-width="4"/><path d="M-50,${top + 60} Q-60,${top + 20} -40,${top + 6} M50,${top + 60} Q60,${top + 20} 40,${top + 6}" stroke="#F6F1E4" stroke-width="8" fill="none"/>`;
  if (p.vest) s += `<path d="M${-bw + 6},700 L${-bw + 4},${R + 60} Q-40,${top + 4} -18,${top + 6} L-14,700Z M${bw - 6},700 L${bw - 4},${R + 60} Q40,${top + 4} 18,${top + 6} L14,700Z" fill="#3E2A5A" stroke="${O}" stroke-width="4"/><path d="M-30,${top + 60} l8,-10 l8,10 l-8,10z M22,${top + 60} l8,-10 l8,10 l-8,10z" fill="#F5C518"/>`;
  if (p.hivis) s += `<path d="M${-bw + 8},700 L${-bw + 6},${R + 70} Q-44,${top + 6} -20,${top + 8} L-16,700Z M${bw - 8},700 L${bw - 6},${R + 70} Q44,${top + 6} 20,${top + 8} L16,700Z" fill="#F2A33A" stroke="${O}" stroke-width="4"/><path d="M${-bw + 8},${top + 120} H-16 M16,${top + 120} H${bw - 8}" stroke="#F4F4F0" stroke-width="12"/>`;
  if (p.print === 'rocket') s += `<g transform="translate(0,${top + 92}) rotate(-12)"><path d="M0,-36 Q14,-20 12,14 L-12,14 Q-14,-20 0,-36Z" fill="#F4F4F0"/><path d="M-12,4 L-22,20 L-11,16Z M12,4 L22,20 L11,16Z" fill="#F4F4F0"/><path d="M-6,18 Q0,34 6,18" fill="#F5A623"/></g>`;
  if (!p.inner && !p.apron && !p.vest && !p.hivis) s += `<path d="M-34,${R + 22} Q0,${R + 44} 34,${R + 22}" fill="none" stroke="${p.shade}" stroke-width="8" stroke-linecap="round"/>`;
  return s;
}
function personSpec(p, x, y, s, expr, t, seed, talk, pose) {
  s *= (p.s || 1);
  let dx = 0, dy = Math.sin(t * 2 + seed) * 3;
  if (expr === 'happy') dy -= Math.abs(Math.sin(t * 6 + seed)) * 10;
  if (expr === 'angry') dx = Math.sin(t * 45) * 2.5;
  if (expr === 'cry') dy += Math.sin(t * 18) * 2;
  const A = arms(p, pose || '', t, seed);
  return `<g transform="translate(${(x + dx).toFixed(1)},${(y + dy).toFixed(1)}) scale(${s})">${body(p)}${A.back}${hairBack(p.hair)}
    <circle r="62" fill="url(#headG)" stroke="${O}" stroke-width="${SW}"/>${hairFront(p.hair, p)}${face(expr, t, { seed, talk })}${faceExtras(p, expr)}${A.front}</g>`;
}
function person(code, x, y, s, expr, t, seed, talk, pose, outfit, flags) {
  return personSpec(spec(code, outfit, flags), x, y, s, expr, t, seed, talk, pose);
}
// взрослая массовка: worker / office / village
const ADULT_COLS = ['#3E6EA8', '#C8553D', '#5A8A5A', '#7B5EA8', '#D99A2B', '#2E9E8F', '#8A6A4A'];
function adultSpec(i, style) {
  const shirt = ADULT_COLS[i % ADULT_COLS.length], p = { shirt, shade: shirt, bw: 74 + (i % 3) * 6, s: 1 };
  if (style === 'worker') Object.assign(p, { hair: 'hardhat', hat: ['#F5C518', '#F4F4F0', '#F2A33A'][i % 3], hivis: i % 2 === 0, shirt: ['#3E6EA8', '#5A5A66', '#2F4A6E'][i % 3] });
  else if (style === 'office') Object.assign(p, { hair: ['short', 'longF', 'curly', 'bun', 'part', 'pony'][i % 6], hairCol: ['#3A2A20', '#6B4226', '#1E1C24'][i % 3], headset: 1, glasses: i % 4 === 1 ? 'rect' : null });
  else Object.assign(p, { hair: ['kalpak', 'scarfG', 'short', 'scarfS', 'cap', 'short'][i % 6], beard: i % 5 === 2 });
  p.shade = p.shirt; return p;
}
function adultCrowd(n, y, s, expr, t, style, x0 = 200, x1 = 1720, seed = 0) {
  let o = ''; for (let i = 0; i < n; i++) { const p = adultSpec(i + seed, style); o += personSpec(p, lerp(x0, x1, n === 1 ? 0.5 : i / (n - 1)), y + (i % 2) * 22, s, expr || 'neutral', t + i * 0.37, i + seed + 3, false, expr === 'happy' && i % 2 ? 'up' : ''); }
  return o;
}
const KID = [['#4F86C6', 'M-58,-6 Q-56,-70 0,-68 Q56,-70 58,-6 Q30,-40 0,-36 Q-30,-40 -58,-6Z', '#3A2A20'],
  ['#E2B13C', 'M-60,0 Q-64,-72 0,-70 Q64,-72 60,0 L62,60 L44,60 Q50,-30 0,-34 Q-50,-30 -44,60 L-62,60Z', '#2A1E1A'],
  ['#6BBF7A', 'M-56,-10 Q-50,-66 0,-64 Q50,-66 56,-10 Q20,-30 0,-50 Q-20,-30 -56,-10Z', '#5A3A22'],
  ['#D9677E', 'M-58,-4 Q-60,-70 0,-70 Q60,-70 58,-4 Q40,-30 20,-40 Q0,-30 -30,-40 Q-44,-30 -58,-4Z', '#1E1C24'],
  ['#8E7CC3', 'M-56,-8 Q-54,-68 0,-66 Q54,-68 56,-8 Q28,-44 0,-40 Q-28,-44 -56,-8Z', '#6B4226']];
function kidP(i, x, y, s, expr, t) {
  const [shirt, hp, hc] = KID[i % KID.length];
  const dy = Math.sin(t * 2.4 + i) * 2.5 - (expr === 'happy' ? Math.abs(Math.sin(t * 6 + i)) * 8 : 0);
  return `<g transform="translate(${x},${(y + dy).toFixed(1)}) scale(${s})"><path d="M-70,330 L-30,700 L30,700 L70,330Z" fill="#3A4A6A" stroke="${O}" stroke-width="${SW}"/><path d="M0,360 V700" stroke="${O}" stroke-width="4"/><path d="M-80,340 L-66,190 C-68,100 -48,62 0,60 C48,62 68,100 66,190 L80,340Z" fill="${shirt}" stroke="${O}" stroke-width="${SW}"/>
   <circle r="58" fill="url(#headG)" stroke="${O}" stroke-width="${SW}"/><path d="${hp}" fill="${hc}" stroke="${O}" stroke-width="4"/>${face(expr, t + i * 0.7, { seed: i + 3 })}</g>`;
}
function crowd(n, y, s, expr, t, x0 = 160, x1 = 1760, seed = 0) {
  let o = ''; for (let i = 0; i < n; i++) o += kidP(i + seed, lerp(x0, x1, n === 1 ? 0.5 : i / (n - 1)), y + (i % 2) * 18, s, expr || 'neutral', t);
  return o;
}

// ================= ФОНЫ (мир 1920×1080) =================
const box = (x, y, w, h, f, o = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" stroke="${O}" stroke-width="${SW}" ${o}/>`;
function cloud(x, y, s) { return `<g transform="translate(${x},${y}) scale(${s})" fill="#fff" opacity="0.95"><ellipse cx="0" cy="0" rx="90" ry="28"/><ellipse cx="-30" cy="-18" rx="44" ry="28"/><ellipse cx="30" cy="-22" rx="50" ry="32"/></g>`; }
function windowBox(x, y, w, h, t, sky = 'url(#day)') {
  return box(x, y, w, h, sky) + cloud(x + w * 0.3 + (t * 8) % 60, y + h * 0.3, 0.6) +
    `<path d="M${x + w / 2},${y} V${y + h} M${x},${y + h / 2} H${x + w}" stroke="#F4EEDF" stroke-width="14"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#F4EEDF" stroke-width="14"/><rect x="${x - 7}" y="${y - 7}" width="${w + 14}" height="${h + 14}" fill="none" stroke="${O}" stroke-width="${SW}"/>`;
}
const BG = {
  class(t) {
    return `<rect width="${W}" height="${H}" fill="#D6E6CE"/><rect y="700" width="${W}" height="400" fill="#A9C4A0"/><path d="M0,700 H${W}" stroke="${O}" stroke-width="${SW}"/>
    ${windowBox(70, 170, 340, 420, t)}${windowBox(1510, 170, 340, 420, t)}
    ${box(540, 150, 840, 420, '#2F5D4A', 'rx="6"')}<rect x="540" y="150" width="840" height="420" fill="none" stroke="#9C6A43" stroke-width="16"/>
    ${T(700, 300, '2x + 5 = 15', { size: 54, wt: 700, fill: '#F4F4EC', anc: 'start', op: 0.85 })}${T(700, 400, 'x = ?', { size: 54, wt: 700, fill: '#F4F4EC', anc: 'start', op: 0.85 })}
    <path d="M1050,420 q30,-60 60,0 t60,0" stroke="#F4F4EC" stroke-width="5" fill="none" opacity="0.7"/>${box(560, 568, 800, 18, '#9C6A43')}
    <g transform="translate(1440,95)"><circle r="44" fill="#fff" stroke="${O}" stroke-width="${SW}"/><path d="M0,0 V-30 M0,0 L${Math.cos(t) * 22},${Math.sin(t) * 22}" stroke="${O}" stroke-width="5" stroke-linecap="round"/></g>
    ${box(440, 620, 60, 70, '#E8D9A8')}<path d="M0,1000 H${W}" stroke="${O}" stroke-width="3" opacity="0.3"/>`;
  },
  classFg() {
    let s = ''; for (let i = 0; i < 4; i++) s += box(-40 + i * 520, 880, 440, 30, '#C8955E', 'rx="6"') + box(-20 + i * 520, 910, 400, 200, '#9C6A43');
    return s;
  },
  cafe(t) {
    let s = `<rect width="${W}" height="${H}" fill="#F6D3A1"/><rect y="640" width="${W}" height="440" fill="#E9A86B"/><path d="M0,640 H${W}" stroke="${O}" stroke-width="${SW}"/>`;
    for (let i = 0; i < 32; i++) s += `<path d="M${i * 60},640 V1080" stroke="#D99555" stroke-width="3"/>`;
    s += windowBox(60, 200, 380, 360, t) + box(620, 50, 680, 130, '#C8553D', 'rx="18"') + T(960, 145, 'САМСА-БАР', { size: 84, fam: 'Oswald', wt: 700, fill: '#FFE07A', ls: 4 });
    s += box(1420, 200, 420, 380, '#2B2A33', 'rx="10"') + lines(1450, 270, ['САМСА ........ 150 ₸', 'ШАЙ ............. 100 ₸', 'ЛАТТЕ ........ 900 ₸', 'БӘЛІШ ........ 400 ₸'], 34, 2.2, { wt: 700, fill: '#F4F4EC', anc: 'start' });
    for (const x of [700, 1220]) s += `<path d="M${x},0 V200" stroke="${O}" stroke-width="4"/><path d="M${x - 50},250 Q${x},170 ${x + 50},250 Z" fill="#2E9E8F" stroke="${O}" stroke-width="${SW}"/><circle cx="${x}" cy="256" r="12" fill="#FFE9A8"/>`;
    return s;
  },
  cafeFg() {
    let s = box(-20, 860, 1960, 40, '#C8955E') + box(-20, 900, 1960, 200, '#9C6A43');
    s += `<g transform="translate(1540,820)">${box(-150, 30, 300, 16, '#D9D9D9', 'rx="8"')}`;
    for (let i = 0; i < 5; i++) s += `<path d="M${-120 + i * 58},30 L${-92 + i * 58},-24 L${-64 + i * 58},30 Z" fill="#E9B65A" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>`;
    return s + `</g>${box(240, 760, 200, 110, '#5A6478', 'rx="10"')}${box(270, 780, 140, 40, '#9FE0B8')}`;
  },
  room(t) {
    let s = `<rect width="${W}" height="${H}" fill="#1E2546"/><rect y="760" width="${W}" height="320" fill="#171C36"/>`;
    s += box(160, 130, 560, 440, 'url(#night)') + `<circle cx="580" cy="230" r="46" fill="#F6E7B0"/><circle cx="600" cy="220" r="40" fill="#0F1638"/>`;
    const r = rnd(5); for (let i = 0; i < 24; i++) { const x = 180 + r() * 520, y = 400 + r() * 160; s += `<rect x="${x}" y="${y}" width="10" height="14" fill="#FFD36B" opacity="${0.4 + 0.5 * ((Math.sin(t * 2 + i) + 1) / 2)}"/>`; }
    s += `<path d="M440,130 V570 M160,350 H720" stroke="#3A4470" stroke-width="12"/>`;
    s += box(1260, 170, 300, 380, '#2E9E8F', 'rx="8"') + `<g transform="translate(1410,330) scale(0.9)">${sheep(0, 0, 1, t, 2)}</g>` + T(1410, 500, 'ҚОЙ ҚУУ', { size: 46, fam: 'Oswald', wt: 700, fill: '#FFE07A' });
    for (let i = 0; i < 14; i++) s += stars ? '' : '';
    return s;
  },
  roomFg(t) {
    return box(-20, 880, 1960, 220, '#3A2E2A') + `<g transform="translate(960,880)"><path d="M-260,0 L-220,-230 L220,-230 L260,0 Z" fill="#A9B0C0" stroke="${O}" stroke-width="${SW}"/>${sheep(0, -120, 0.55, t, 4)}</g>` +
      `<rect width="${W}" height="${H}" fill="url(#glow)"/>`;
  },
  yard(t, sh) {
    let s = `<rect width="${W}" height="${H}" fill="url(#day)"/>${cloud(300 + t * 6, 120, 1)}${cloud(1500 + t * 4, 90, 0.8)}`;
    s += box(140, 70, 1640, 700, '#E8D8B8');
    for (let f = 0; f < 5; f++) for (let c = 0; c < 10; c++) {
      const x = 200 + c * 160, y = 110 + f * 125, lit = ((f * 7 + c * 3) % 5) === 0;
      s += box(x, y, 84, 74, lit ? '#FFE9A8' : '#8EC6E0') + `<path d="M${x + 42},${y} V${y + 74}" stroke="#F4EEDF" stroke-width="6"/>`;
      if ((f + c) % 4 === 1 && f < 4) s += box(x - 14, y + 74, 112, 30, '#C9B48E');
    }
    s += `<path d="M140,195 H1780 M140,320 H1780 M140,445 H1780 M140,570 H1780" stroke="#CDBB98" stroke-width="4"/>`;
    s += box(890, 600, 140, 170, '#5C6B7A') + box(860, 580, 200, 26, '#9C6A43') + box(930, 660, 60, 60, '#F6F1E4');
    s += `<rect y="770" width="${W}" height="310" fill="#9A9AA2"/><path d="M0,770 H${W}" stroke="${O}" stroke-width="${SW}"/><rect y="770" width="${W}" height="24" fill="#BDBDC4"/>`;
    s += `<g transform="translate(160,760)">${box(-16, -260, 32, 270, '#8A5A3A')}<circle cx="0" cy="-300" r="120" fill="#5BAA5E" stroke="${O}" stroke-width="${SW}"/><circle cx="-60" cy="-250" r="70" fill="#6BBF6E" stroke="${O}" stroke-width="${SW}"/></g>`;
    s += `<g transform="translate(1600,780)">${box(-120, -60, 240, 24, '#B9875A')}${box(-110, -36, 16, 50, '#6B4A32')}${box(94, -36, 16, 50, '#6B4A32')}</g>`;
    if (sh.chars.some(c => c[0] === 'e')) s += jeep(1460, 860);
    if (/той|сақталды|балалар алаңы|САЯБАҚ/.test(sh.text + (sh.pop || ''))) s += garland(t);
    return s;
  },
  kitchen(t) {
    let s = `<rect width="${W}" height="${H}" fill="#F3E3C3"/><rect y="420" width="${W}" height="660" fill="url(#tiles)"/><path d="M0,420 H${W}" stroke="${O}" stroke-width="${SW}"/>`;
    s += windowBox(760, 130, 400, 330, t) + `<path d="M730,110 H1190" stroke="${O}" stroke-width="8"/><path d="M740,115 Q800,300 760,480 L700,480 Q730,300 730,115Z M1180,115 Q1120,300 1160,480 L1220,480 Q1190,300 1190,115Z" fill="#D9534F" stroke="${O}" stroke-width="4"/>`;
    s += box(90, 250, 260, 650, '#F4F4F0', 'rx="28"') + `<path d="M90,470 H350" stroke="${O}" stroke-width="4"/>${box(310, 300, 14, 120, '#BDBDC4', 'rx="6"')}`;
    s += box(1520, 560, 300, 340, '#E8E8EC', 'rx="10"') + box(1540, 590, 260, 40, '#5A5A66') + `<g transform="translate(1660,540)"><path d="M-60,0 Q-60,-70 0,-74 Q60,-70 60,0 Z" fill="#D9534F" stroke="${O}" stroke-width="${SW}"/><path d="M60,-30 L100,-56" stroke="${O}" stroke-width="10" stroke-linecap="round"/>`;
    for (let i = 0; i < 3; i++) { const ph = (t * 0.7 + i / 3) % 1; s += `<circle cx="${110 + ph * 30}" cy="${-70 - ph * 120}" r="${10 + ph * 16}" fill="#fff" opacity="${(0.7 * (1 - ph)).toFixed(2)}"/>`; }
    s += `</g>${box(1300, 150, 150, 190, '#fff')}<rect x="1300" y="150" width="150" height="50" fill="#D9534F" stroke="${O}" stroke-width="${SW}"/>${T(1375, 300, '16', { size: 90, wt: 900, fill: O })}`;
    return s;
  },
  kitchenFg() {
    let s = `<path d="M-40,880 L1960,880 L1960,1100 L-40,1100Z" fill="url(#cloth)" stroke="${O}" stroke-width="${SW}"/>`;
    for (const x of [560, 1360]) s += `<g transform="translate(${x},870)"><path d="M-46,-50 L46,-50 L36,0 L-36,0Z" fill="#fff" stroke="${O}" stroke-width="${SW}"/><path d="M-40,-36 H40" stroke="#4D7CC4" stroke-width="6"/></g>`;
    s += `<g transform="translate(960,880)"><path d="M-110,-40 Q0,40 110,-40 Z" fill="#4D7CC4" stroke="${O}" stroke-width="${SW}"/>`;
    for (let i = 0; i < 6; i++) s += `<rect x="${-80 + i * 28}" y="${-70 + (i % 2) * 12}" width="34" height="30" rx="12" fill="#E2A54C" stroke="${O}" stroke-width="3"/>`;
    return s + '</g>';
  },
  street(t) {
    let s = `<rect width="${W}" height="${H}" fill="url(#day)"/>${cloud(500 + t * 6, 140, 1)}`;
    const bl = [[0, 260, '#C9D3E0'], [300, 160, '#E6C9A8'], [560, 320, '#B8D1C2'], [900, 220, '#E2B6A8'], [1180, 120, '#C9D3E0'], [1500, 280, '#E6D6A8'], [1760, 200, '#B8C2D9']];
    for (const [x, y, c] of bl) { s += box(x, y, 300, 760 - y, c); for (let r = y + 40; r < 700; r += 90) for (let k = 0; k < 3; k++) s += `<rect x="${x + 30 + k * 90}" y="${r}" width="50" height="50" fill="#8EC6E0" stroke="${O}" stroke-width="3"/>`; }
    s += `<rect y="760" width="${W}" height="120" fill="#C4C4CC"/><rect y="880" width="${W}" height="200" fill="#5E5E68"/><path d="M0,760 H${W} M0,880 H${W}" stroke="${O}" stroke-width="${SW}"/>`;
    for (let i = 0; i < 8; i++) s += `<rect x="${(i * 280 - t * 0) % 2000}" y="975" width="140" height="14" fill="#F4F4EC"/>`;
    s += `<g transform="translate(1440,0)">${box(-260, 360, 520, 34, '#2E9E8F')}${box(-250, 394, 10, 400, '#5A5A66')}${box(240, 394, 10, 400, '#5A5A66')}<rect x="-240" y="394" width="480" height="330" fill="#BFE3F2" opacity="0.45" stroke="${O}" stroke-width="4"/>
      ${T(0, 388, 'АЯЛДАМА №5', { size: 26, wt: 800, fill: '#fff' })}${box(-180, 690, 360, 22, '#9C6A43')}</g>`;
    s += `<g transform="translate(640,0)">${box(-10, 300, 20, 470, '#5A5A66')}<path d="M0,300 Q40,270 90,290" stroke="${O}" stroke-width="10" fill="none"/><ellipse cx="96" cy="300" rx="30" ry="14" fill="#FFE9A8" stroke="${O}" stroke-width="4"/></g>`;
    return s;
  },
  bus(t) {
    let s = `<rect width="${W}" height="${H}" fill="#E7E3D8"/>`;
    s += `<rect x="0" y="170" width="${W}" height="400" fill="url(#day)"/>`;
    const off = (t * 420) % 640;
    for (let i = -1; i < 5; i++) { const x = i * 640 - off; s += box(x, 300, 200, 300, '#C9D3E0') + box(x + 260, 360, 240, 240, '#E6C9A8'); }
    s += `<rect x="0" y="170" width="${W}" height="400" fill="none" stroke="${O}" stroke-width="${SW}"/>`;
    for (let x = 0; x < W; x += 480) s += box(x - 14, 160, 28, 420, '#D6D2C6');
    s += `<rect y="570" width="${W}" height="510" fill="#D9D3C2"/><path d="M0,120 H${W}" stroke="#B9B6AA" stroke-width="18"/>`;
    for (const x of [380, 1000, 1560]) s += `<rect x="${x - 10}" y="0" width="20" height="${H}" fill="#F5C518" stroke="${O}" stroke-width="4"/>`;
    return s;
  },
  lawyer(t) {
    let s = `<rect width="${W}" height="${H}" fill="#E9DCC4"/>`;
    const shelf = x => { let o = box(x, 120, 380, 760, '#7A5236'); const r = rnd(x); for (let sh = 0; sh < 5; sh++) { const y = 150 + sh * 145; o += `<path d="M${x},${y + 120} H${x + 380}" stroke="${O}" stroke-width="6"/>`; let bx = x + 16; while (bx < x + 350) { const bw = 22 + r() * 24, bh = 80 + r() * 36; o += `<rect x="${bx}" y="${y + 120 - bh}" width="${bw}" height="${bh}" fill="${['#C8553D', '#2E5E9E', '#3E8E5E', '#E2B13C', '#6B4A8A'][Math.floor(r() * 5)]}" stroke="${O}" stroke-width="3"/>`; bx += bw + 3; } } return o; };
    s += shelf(40) + shelf(1500) + windowBox(720, 150, 480, 360, t);
    for (let i = 0; i < 9; i++) s += `<rect x="720" y="${150 + i * 40}" width="480" height="12" fill="#F4EEDF" opacity="0.8"/>`;
    s += box(560, 560, 150, 110, '#fff') + box(1210, 560, 150, 110, '#fff') + `<path d="M590,600 H680 M590,630 H660 M1240,600 H1330 M1240,630 H1310" stroke="${O}" stroke-width="4"/>`;
    return s;
  },
  lawyerFg() {
    return box(-20, 880, 1960, 30, '#5A3A26') + box(-20, 910, 1960, 200, '#4A2E1E') + `<g transform="rotate(-4 700 860)">${box(560, 830, 260, 50, '#fff')}</g>${box(1180, 820, 280, 60, '#2B2A33', 'rx="6"')}${T(1320, 862, 'ЗАҢГЕР', { size: 30, wt: 800, fill: '#F5C518' })}<g transform="translate(860,850)">${box(-24, -30, 48, 40, '#C8343A', 'rx="6"')}</g>`;
  },
  office(t) {
    let s = `<rect width="${W}" height="${H}" fill="#1A2238"/><rect x="0" y="80" width="${W}" height="760" fill="url(#dusk)"/>`;
    const r = rnd(9); for (let i = 0; i < 16; i++) { const x = i * 125, h = 200 + r() * 420; s += `<rect x="${x}" y="${840 - h}" width="110" height="${h}" fill="#5A4E7A" opacity="0.85"/>`; for (let k = 0; k < h / 50 - 1; k++) s += `<rect x="${x + 20}" y="${840 - h + 20 + k * 50}" width="70" height="14" fill="#FFD36B" opacity="0.5"/>`; }
    for (let x = 0; x <= W; x += 320) s += `<rect x="${x - 8}" y="80" width="16" height="760" fill="#2A2F45"/>`;
    s += `<path d="M0,80 H${W} M0,840 H${W}" stroke="${O}" stroke-width="10"/><rect y="840" width="${W}" height="240" fill="#2A2F45"/>`;
    s += `<g transform="translate(960,560)"><path d="M-170,-260 Q0,-300 170,-260 L190,300 L-190,300Z" fill="#5A1E24" stroke="${O}" stroke-width="${SW}"/></g>`;
    s += T(300, 200, 'САПА', { size: 110, fam: 'Oswald', wt: 700, fill: '#F5C518', stroke: O, sw: 6 });
    return s;
  },
  officeFg() {
    return `<path d="M-20,880 H1940 V940 H-20Z" fill="#BFE3F2" opacity="0.7" stroke="${O}" stroke-width="${SW}"/>${box(80, 940, 40, 160, '#9A9AA6')}${box(1800, 940, 40, 160, '#9A9AA6')}<g transform="translate(1500,880)">${box(-30, -20, 60, 20, '#D99A00')}<circle cx="0" cy="-70" r="46" fill="url(#gold2)" stroke="${O}" stroke-width="${SW}"/>${T(0, -50, '$', { size: 60, fill: '#D99A00' })}</g>`;
  },
  gym(t, sh) {
    const old = /ағып/.test(sh.text);
    let s = `<rect width="${W}" height="${H}" fill="${old ? '#CDB892' : '#F0DDB4'}"/><rect y="0" width="${W}" height="110" fill="#9AA0AA"/><path d="M0,110 H${W}" stroke="${O}" stroke-width="${SW}"/>`;
    for (let x = 0; x < W; x += 240) s += `<path d="M${x},0 V110" stroke="${O}" stroke-width="4"/>`;
    for (let i = 0; i < 10; i++) s += `<rect x="${80 + i * 34}" y="260" width="12" height="520" fill="#B9875A" stroke="${O}" stroke-width="3"/>`;
    for (let k = 0; k < 9; k++) s += `<rect x="70" y="${290 + k * 56}" width="360" height="10" fill="#B9875A" stroke="${O}" stroke-width="3"/>`;
    s += `<g transform="translate(1500,0)">${box(-140, 220, 280, 180, '#fff')}${box(-50, 300, 100, 80, 'none')}<ellipse cx="0" cy="420" rx="80" ry="16" fill="none" stroke="#E8743A" stroke-width="10"/><path d="M-70,425 L-40,520 M70,425 L40,520 M-20,430 L-10,520 M20,430 L10,520" stroke="#fff" stroke-width="4"/>${box(-12, 400, 24, 380, '#5A5A66')}</g>`;
    s += `<rect y="780" width="${W}" height="300" fill="${old ? '#B88E5C' : '#E2A866'}"/><path d="M0,780 H${W}" stroke="${O}" stroke-width="${SW}"/><ellipse cx="960" cy="930" rx="300" ry="70" fill="none" stroke="#fff" stroke-width="8"/>`;
    if (old) {
      s += `<ellipse cx="900" cy="150" rx="160" ry="40" fill="#8C7A5C" opacity="0.6"/>`;
      for (let i = 0; i < 4; i++) { const ph = (t * 1.2 + i / 4) % 1; s += `<path transform="translate(${800 + i * 70},${120 + ph * 700})" d="M0,-16 Q10,0 6,8 A8,8 0 1 1 -6,8 Q-10,0 0,-16Z" fill="#8FD3F5" stroke="${O}" stroke-width="3"/>`; }
      s += `<g transform="translate(900,860)"><path d="M-60,-70 L60,-70 L48,30 L-48,30Z" fill="#7A8A9A" stroke="${O}" stroke-width="${SW}"/></g>`;
    } else s += box(620, 150, 680, 90, '#C8553D', 'rx="12"') + T(960, 215, 'ЖАҢА СПОРТ ЗАЛЫ', { size: 54, fam: 'Oswald', wt: 700, fill: '#FFE07A' });
    return s;
  },
  auction(t, sh) {
    let s = `<rect width="${W}" height="${H}" fill="#3A0F18"/>`;
    for (let i = 0; i < 24; i++) s += `<path d="M${i * 82},0 Q${i * 82 + 41},${540 + Math.sin(i) * 10} ${i * 82},1080" stroke="#5A1824" stroke-width="40" fill="none"/>`;
    s += `<path d="M0,0 H${W} V90 Q960,150 0,90Z" fill="#8A1F2E" stroke="${O}" stroke-width="${SW}"/>`;
    s += box(620, 140, 680, 330, '#101830', 'rx="10"') + T(960, 250, 'ЛОТ №1', { size: 64, fam: 'Oswald', wt: 700, fill: '#F5C518' }) + T(960, 330, 'ЖЕР УЧАСКЕСІ', { size: 48, wt: 800, fill: '#fff' }) + T(960, 410, '1,2 ГА', { size: 40, wt: 700, fill: '#9FB3E0' });
    s += `<g transform="translate(1600,560)">${box(-120, 0, 240, 260, '#6B3A22')}${T(0, 90, 'АУКЦИОН', { size: 40, fam: 'Oswald', wt: 700, fill: '#F5C518' })}<g transform="rotate(${-20 + Math.max(0, Math.sin(t * 3)) * 25} 60 -20)"><rect x="10" y="-40" width="100" height="16" rx="6" fill="#9C6A43" stroke="${O}" stroke-width="4"/><rect x="80" y="-64" width="40" height="60" rx="8" fill="#9C6A43" stroke="${O}" stroke-width="4"/></g></g>`;
    s += `<path d="M300,0 L80,1080 L620,1080 L420,0Z" fill="url(#spot)" opacity="0.6"/><path d="M1500,0 L1300,1080 L1840,1080 L1640,0Z" fill="url(#spot)" opacity="0.5"/>`;
    if (/Камера|Журналист|Зал толы/.test(sh.text)) { const r = rnd(Math.floor(t * 4)); for (let i = 0; i < 3; i++) if (r() > 0.5) s += `<circle cx="${r() * W}" cy="${200 + r() * 400}" r="${60 + r() * 60}" fill="#fff" opacity="0.5"/>`; }
    return s;
  },
  auctionFg() {
    let s = ''; for (let i = 0; i < 9; i++) s += `<path d="M${i * 230 - 40},1100 L${i * 230 - 30},930 Q${i * 230 + 60},880 ${i * 230 + 150},930 L${i * 230 + 160},1100Z" fill="#7A1A28" stroke="${O}" stroke-width="${SW}"/>`;
    return s;
  },
};
function jeep(x, y) {
  return `<g transform="translate(${x},${y})">${box(-300, -220, 600, 180, '#1C1C24', 'rx="30"')}${box(-220, -320, 380, 110, '#26262E', 'rx="20"')}<rect x="-200" y="-305" width="160" height="80" fill="#5A6A88" stroke="${O}" stroke-width="4"/><rect x="-20" y="-305" width="160" height="80" fill="#5A6A88" stroke="${O}" stroke-width="4"/>
    <circle cx="-180" cy="-30" r="62" fill="#2A2A30" stroke="${O}" stroke-width="${SW}"/><circle cx="180" cy="-30" r="62" fill="#2A2A30" stroke="${O}" stroke-width="${SW}"/><circle cx="-180" cy="-30" r="24" fill="#9A9AA6"/><circle cx="180" cy="-30" r="24" fill="#9A9AA6"/><rect x="250" y="-170" width="46" height="24" fill="#FFE9A8"/></g>`;
}
function garland(t) {
  let s = `<path d="M140,250 Q960,420 1780,250" stroke="${O}" stroke-width="4" fill="none"/>`;
  for (let i = 0; i < 16; i++) { const k = i / 15, x = lerp(140, 1780, k), y = 250 + Math.sin(k * Math.PI) * 170 * 0.5 + 10; s += `<path d="M${x - 22},${y} L${x + 22},${y} L${x},${y + 44}Z" fill="${['#E8453C', '#F5C518', '#2E9E8F', '#4D7CC4'][i % 4]}" stroke="${O}" stroke-width="3"/>`; }
  return s;
}
const FG = { class: BG.classFg, cafe: BG.cafeFg, room: BG.roomFg, kitchen: BG.kitchenFg, lawyer: BG.lawyerFg, office: BG.officeFg, auction: BG.auctionFg };

// ================= ЛОКАЦИОННЫЙ ШОТ =================
const ADULT_STYLE = { factory: 'worker', control: 'office', aul: 'village', startup: 'office', stage: 'office', meeting: 'office' };
const LAYOUT = {}; // сцена → x-позиции переднего плана (расширения)
function locationShot(sh, t, lt) {
  const sc = sh.scene;
  const flags = sh.flags || [];
  const front = sh.chars.filter(c => c[0] !== 'k'), kids = sh.chars.find(c => c[0] === 'k');
  const fr = sh.fr === 'night' ? 'w' : sh.fr;
  const talk = /«/.test(sh.text) && fr === 'c';
  const z = fr === 'c' ? 2.25 : fr === 'm' ? 1.45 : 1;
  const n = front.length, sp = n > 1 ? Math.min(420, 1400 / (n - 1)) : 0;
  const side = (sh.i % 3) - 1; // −1/0/1: лёгкий сдвиг героя в кадре
  const cx0 = 960 + (fr === 'w' ? 0 : side * 60);
  let chars = '';
  if (kids) {
    const st = ADULT_STYLE[sc];
    if (st) chars += front.length ? adultCrowd(5, 500, 0.74, kids[1], t, st, 200, 1720, sh.i) : adultCrowd(5, 560, 0.9, kids[1], t, st, 220, 1700, sh.i);
    else chars += front.length ? crowd(5, 520, 0.78, kids[1], t, 200, 1720, sh.i) : crowd(5, 600, 0.95, kids[1], t, 220, 1700, sh.i);
  }
  const LX = LAYOUT[sc];
  let heroX = cx0;
  front.forEach(([c, e, pose, out], k) => {
    let x = LX && LX[n - 1] ? LX[n - 1][k] + (fr === 'w' ? 0 : side * 40) : cx0 + (k - (n - 1) / 2) * sp, y = PEOPLE[c].adult ? 575 : 600;
    const p = spec(c, out, flags);
    let s = 1; if (p.kid) { s = 0.8; y += 70; }
    if (c === 'h') heroX = x;
    let g = personSpec(p, x, y, s, e, t, sh.i + k * 3, talk && k === 0, pose);
    if (c === 'h' && flags.includes('couch')) { g = `<g transform="translate(${x - 120},${700}) rotate(-84) translate(${-x},${-y})">${personSpec(p, x, y, 0.92, e === 'sleepy' ? 'sleepyq' : e, t, sh.i, false, '')}</g>`;
      for (let i = 0; i < 3; i++) { const ph = (t * 0.6 + i / 3) % 1; g += T(x - 60 + ph * 70, 600 - ph * 110, 'z', { size: 40 + i * 10, fill: '#fff', stroke: O, sw: 6, op: (1 - ph).toFixed(2) }); } }
    if (c === 'h' && flags.includes('shake') && sc === 'school') { const k2 = ease.outCubic(clamp(lt / 0.5)); g = `<g transform="translate(${x + k2 * 160},${y + k2 * 40}) rotate(${k2 * 24}) translate(${-x},${-y})">${g}</g>` + speedLines(x - 200, y - 40, lt); }
    chars += g;
    if (sc === 'auction' && (c === 'e' || c === 'g') && (sh.pop || /табличка/.test(sh.text))) chars += paddle(x + 130, y + 40, c === 'g' ? '25' : '7', lt);
  });
  let fx = 960, fy = 540;
  if (fr === 'm') { fx = n === 1 && LX ? heroX : cx0; fy = 560; }
  if (fr === 'c') { fx = (n === 1 && LX ? heroX : cx0) + side * -40; fy = 640; }
  if (FOCUS[sc]) { const f = FOCUS[sc](sh, fr); if (f) { fx = f[0]; fy = f[1]; } }
  const bg = (BG[sc] || BG.yard)(t, sh, lt), fg = FG[sc] ? FG[sc](t, sh, lt) : '';
  const night = flags.includes('night') ? `<rect x="-2000" y="-2000" width="6000" height="6000" fill="#0A1036" opacity="0.42"/>` + (NIGHT_GLOW[sc] ? NIGHT_GLOW[sc](t, sh) : '') : '';
  return `<g transform="translate(960,540) scale(${z}) translate(${-fx},${-fy})">${bg}${chars}${fg}${night}</g>`;
}
const NIGHT_GLOW = {}, FOCUS = {};
function speedLines(x, y, lt) {
  let s = ''; for (let i = 0; i < 6; i++) { const yy = y - 160 + i * 64, L = 120 + (i % 3) * 60; s += `<path d="M${x - L - (lt * 400) % 80},${yy} H${x - (lt * 400) % 80}" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity="0.8"/>`; }
  return s;
}
function paddle(x, y, num, lt) {
  const up = ease.outBack(clamp(lt / 0.3)) * 130;
  return `<g transform="translate(${x},${y - up})"><rect x="-8" y="0" width="16" height="200" fill="#9C6A43" stroke="${O}" stroke-width="4"/><circle cx="0" cy="-10" r="62" fill="#fff" stroke="${O}" stroke-width="${SW}"/>${T(0, 12, num, { size: 60, fill: O })}</g>`;
}
function heroClose(sh, t, lt) {
  const [hc, e, pose, out] = sh.chars[0] || ['h', 'neutral', '', ''];
  const pal = { shock: ['#F2694A', '#B8322A'], happy: ['#FFD25A', '#F29A2E'], smile: ['#7ED6C4', '#2E9E8F'], sad: ['#7E8FB8', '#3E4A72'], cry: ['#7E8FB8', '#3E4A72'], smirk: ['#B08FE0', '#5E3FA0'], angry: ['#F25A4A', '#8A1E1E'], sweat: ['#9FD9F2', '#4D8FC4'], neutral: ['#8FD0E6', '#3E7FA8'], sleepy: ['#2A3466', '#0E1430'] }[e] || ['#8FD0E6', '#3E7FA8'];
  let s = `<radialGradient id="hc${sh.i}" cx="0.5" cy="0.45" r="0.75"><stop offset="0" stop-color="${pal[0]}"/><stop offset="1" stop-color="${pal[1]}"/></radialGradient><rect width="${W}" height="${H}" fill="url(#hc${sh.i})"/>`;
  if (['shock', 'happy', 'angry', 'smirk'].includes(e)) { for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2 + t * 0.15; s += `<path d="M960,470 L${960 + Math.cos(a) * 1400},${470 + Math.sin(a) * 1400} L${960 + Math.cos(a + 0.12) * 1400},${470 + Math.sin(a + 0.12) * 1400}Z" fill="#fff" opacity="0.10"/>`; } }
  else s += rays(t, 0.06);
  const pop = e === 'shock' ? (1 - ease.outCubic(clamp(lt / 0.25))) * 40 : 0;
  const p = spec('h', out, sh.flags || []);
  s += personSpec(p, 960 + ((sh.i % 3) - 1) * 180, (p.kid ? 520 : 470) + pop, p.kid ? 2.1 : 2.3, e, t, sh.i, false, pose);
  return s;
}

// ================= UI-ШОТЫ =================
function navyPanel(t) { return navyBg() + stars(t) + rays(t, 0.05); }
function numCount(str, lt) {
  const m = str.match(/^([^\d]*)(\d[\d ]*\d)(.*)$/); if (!m) return str;
  const v = parseInt(m[2].replace(/ /g, '')); if (!(v > 9)) return str;
  const k = ease.outCubic(clamp(lt / 0.8)); const cur = Math.round(v * k);
  return m[1] + cur.toLocaleString('ru-RU').replace(/ /g, ' ') + m[3];
}
const UI = {
  title(sh, t, lt) {
    const tIn = sh.run0 + fr(8);
    let s = navyPanel(t);
    const r = rnd(4); if (!HOOK.titleArt) for (let i = 0; i < 14; i++) { const x = r() * W, sp = 60 + r() * 80, y = ((t * sp + r() * 900) % 1000) - 80; s += `<g transform="translate(${x},${y}) rotate(${t * 60 + i * 40})"><ellipse rx="22" ry="22" fill="url(#coinG)" stroke="${C.goldDark}" stroke-width="4" opacity="0.8"/></g>`; }
    if (HOOK.titleArt) s += HOOK.titleArt(sh, t, lt); else {
    s += coinEmblem(960, 400, t, 250) + person('h', 960, 470, 1.55, 'smirk', t, 1, false).replace('<g transform', '<g opacity="1" transform');
    s += `<g transform="translate(960,474) scale(1.55)"><path d="M-62,-4 L-44,-6 M44,-6 L62,-4" stroke="#111" stroke-width="5"/><rect x="-46" y="-14" width="38" height="24" rx="9" fill="#111"/><rect x="8" y="-14" width="38" height="24" rx="9" fill="#111"/><path d="M-8,-4 H8" stroke="#111" stroke-width="5"/><path d="M-40,-10 L-30,-10" stroke="#fff" stroke-width="3" opacity="0.7"/><path d="M14,-10 L24,-10" stroke="#fff" stroke-width="3" opacity="0.7"/></g>`; }
    s += titlePlaque(sh.args[0], t, tIn);
    if (sh.pop) s += popText(sh.pop, t, sh.t0 + 0.1, Math.min(1560, 1860 - sh.pop.length * 96 * 0.4), 200, 96, -6);
    return s;
  },
  black(sh, t, lt) {
    const txt = sh.args[0], dur = sh.t1 - sh.t0, cps = Math.max(16, txt.length / Math.max(0.5, dur * 0.75));
    const n = Math.floor(clamp((lt - 0.1) * cps, 0, txt.length));
    const ls = wrap(txt, 28); let s = `<rect width="${W}" height="${H}" fill="#000"/>`; let left = n;
    const y0 = 560 - (ls.length - 1) * 55;
    ls.forEach((l, i) => { const show = l.slice(0, Math.max(0, left)); left -= l.length + 1; s += T(960, y0 + i * 110, show, { size: 76, wt: 700, fill: '#F4F4EC' }); });
    if ((lt * 2) % 1 < 0.5) s += `<rect x="${960 + 18}" y="${y0 + (ls.length - 1) * 100 + 20}" width="34" height="8" fill="#F4F4EC" opacity="0"/>`;
    return s;
  },
  num(sh, t, lt) {
    const raw = sh.args[0]; const parts = raw.split(' · ');
    let s = navyPanel(t);
    const k = ease.outBack(clamp(lt / fr(4))), sc = lerp(0.4, 1, k);
    const main = numCount(parts[0], lt), big = main.length <= 16;
    const size = big ? Math.min(190, 1700 / (main.length * 0.8)) : 92;
    const ml = big ? [main] : wrap(main, 22);
    s += `<g transform="translate(960,${parts.length > 1 ? 470 : 540}) scale(${sc.toFixed(3)}) rotate(-2)">` + lines(0, size * 0.35 - (ml.length - 1) * size * 0.55, ml, size, 1.1, { fill: 'url(#gold2)', stroke: O, sw: size * 0.09 }) + '</g>';
    if (parts.length > 1) { const sub = wrap(parts.slice(1).join(' · '), 30); s += lines(960, 700, sub, 64, 1.25, { wt: 800, fill: '#fff', stroke: O, sw: 6 }); }
    if (/\$|₸|МИЛЛИАРД/.test(raw)) { const r = rnd(sh.i); for (let i = 0; i < 18; i++) { const x = r() * W, y = ((lt * (300 + r() * 300)) + r() * 1100) % 1200 - 100; s += `<g transform="translate(${x},${y}) rotate(${lt * 90 + i * 20})"><rect x="-40" y="-20" width="80" height="40" rx="4" fill="#7BC47F" stroke="${O}" stroke-width="4"/>${T(0, 12, '$', { size: 30, fill: '#2F6B33' })}</g>`; } }
    return s;
  },
  phone(sh, t, lt) {
    const txt = sh.args[0], cracked = sh.args.includes('cracked'); const parts = txt.split(' · ');
    let s = `<rect width="${W}" height="${H}" fill="#24304F"/>` + rays(t, 0.06) + stars(t, 30, 11);
    const vib = /БЕЛГІСІЗ|ДІРІЛ/.test(txt) || /діріл/.test(sh.text) ? Math.sin(lt * 70) * 6 : 0;
    s += `<g transform="translate(${960 + vib},560) rotate(-4)">`;
    s += `<path d="M-180,330 Q-260,380 -240,560 L240,560 Q260,380 180,330Z" fill="${C.skin}" stroke="${O}" stroke-width="${SW}"/>`;
    s += `<rect x="-250" y="-470" width="500" height="900" rx="60" fill="#1C1C24" stroke="${O}" stroke-width="${SW}"/><rect x="-224" y="-440" width="448" height="840" rx="40" fill="url(#screenG)"/>`;
    s += T(-180, -395, '09:41', { size: 28, wt: 700, fill: '#fff', anc: 'start' }) + `<rect x="130" y="-418" width="50" height="24" rx="6" fill="none" stroke="#fff" stroke-width="3"/><rect x="134" y="-414" width="34" height="16" fill="#7BC47F"/>`;
    const nT = clamp(lt / 0.25), y = lerp(-520, -300, ease.outBack(nT));
    const money = /^\+/.test(txt) || /ТӨЛЕНДІ|\$/.test(txt), bad = /БАНК|БЕЛГІСІЗ НӨМІР|ДЕТЕКТИВ/.test(txt);
    const acc = bad ? '#E8453C' : money ? '#3FBF6A' : /НҰРЛАН TV/.test(txt) ? '#E8453C' : '#4D7CC4';
    s += `<g transform="translate(0,${y})"><rect x="-205" y="-60" width="410" height="${parts.length > 1 ? 360 : 250}" rx="26" fill="#F4F4F8" stroke="${O}" stroke-width="4"/>
      <rect x="-180" y="-38" width="56" height="56" rx="14" fill="${acc}"/>${T(-152, 2, /НҰРЛАН/.test(txt) ? '▶' : bad ? '!' : '₸', { size: 34, fill: '#fff' })}
      ${T(-108, -2, /НҰРЛАН TV/.test(txt) ? 'YouTube' : bad ? 'ЕСКЕРТУ' : money ? 'БАНК' : 'ХАБАРЛАМА', { size: 24, wt: 800, fill: '#6A6A78', anc: 'start' })}`;
    const head = numCount(parts[0], lt - 0.2);
    s += lines(-180, 74, wrap(head, 13), 38, 1.2, { wt: 900, fill: money && /^\+/.test(txt) ? '#2F9E55' : '#1C1C24', anc: 'start' });
    if (parts.length > 1) s += lines(-180, 74 + wrap(head, 13).length * 46 + 16, wrap(parts.slice(1).join(' · '), 20), 32, 1.22, { wt: 700, fill: '#3A3A48', anc: 'start' });
    s += '</g>';
    if (/НҰРЛАН TV/.test(txt)) s += `<g transform="translate(0,170)"><rect x="-205" y="-90" width="410" height="230" rx="16" fill="#000"/><polygon points="-30,-40 40,10 -30,60" fill="#fff"/><rect x="-190" y="120" width="${380 * ((lt * 0.2) % 1)}" height="8" fill="#E8453C"/></g>`;
    if (cracked) s += `<g stroke="#fff" stroke-width="3" fill="none" opacity="0.85"><path d="M120,-300 L40,-180 L90,-60 L-20,60 L10,200 L-60,380"/><path d="M40,-180 L-120,-150 L-200,-60"/><path d="M90,-60 L200,10"/><path d="M-20,60 L-160,120"/><path d="M10,200 L180,260"/></g>`;
    s += `<path d="M-250,330 Q-300,260 -210,230 L-180,250 Q-230,290 -200,340Z" fill="${C.skin}" stroke="${O}" stroke-width="${SW}"/></g>`;
    return s;
  },
  laptop(sh, t, lt) {
    const txt = sh.args[0];
    let s = BG.room(t, sh) + `<rect width="${W}" height="${H}" fill="#000" opacity="0.35"/>`;
    s += `<g transform="translate(960,560)"><rect x="-620" y="-420" width="1240" height="760" rx="30" fill="#A9B0C0" stroke="${O}" stroke-width="${SW}"/><rect x="-590" y="-390" width="1180" height="700" rx="10" fill="#141A33"/>
      <path d="M-700,340 L700,340 L760,420 L-760,420Z" fill="#8A92A6" stroke="${O}" stroke-width="${SW}"/>`;
    s += `<rect x="-590" y="-390" width="1180" height="60" fill="#232B4D"/><rect x="-570" y="-380" width="${Math.min(560, txt.length * 22 + 60)}" height="50" rx="8" fill="#141A33"/>${T(-550, -343, txt.startsWith('BUG') ? 'game.js' : txt, { size: 28, fam: 'JetBrains Mono', wt: 400, fill: '#E6E6F0', anc: 'start' })}`;
    if (/ҚОЙ ҚУУ/.test(txt)) {
      s += `<rect x="-590" y="-330" width="1180" height="640" fill="#7CC66E"/><rect x="-590" y="-330" width="1180" height="260" fill="#9FD9F2"/>` + T(0, -200, 'ҚОЙ ҚУУ', { size: 110, fam: 'Oswald', wt: 700, fill: '#FFE07A', stroke: O, sw: 8 });
      for (let i = 0; i < 4; i++) s += sheep(-420 + i * 260 + ((lt * 120 + i * 50) % 120), 120 + (i % 2) * 60, 0.9, t, i);
      s += T(0, 290, 'v1.0 · ОЙНАУ ▶', { size: 40, wt: 800, fill: '#fff', stroke: O, sw: 5 });
    } else {
      const r = rnd(7), cols = ['#FF7AA2', '#7AD7FF', '#FFE07A', '#9FE0B8', '#C9A7FF'];
      const scroll = (lt * 60) % 46;
      s += `<g><clipPath id="cl${sh.i}"><rect x="-590" y="-330" width="1180" height="640"/></clipPath><g clip-path="url(#cl${sh.i})">`;
      for (let l = 0; l < 16; l++) { let x = -560 + (l % 4) * 40; const y = -300 + l * 46 - scroll; s += T(-580, y + 18, String(l + 1), { size: 22, fam: 'JetBrains Mono', wt: 400, fill: '#5A6488', anc: 'start' }); for (let w = 0; w < 4; w++) { const ww = 60 + r() * 160; s += `<rect x="${x}" y="${y}" width="${ww}" height="22" rx="6" fill="${cols[Math.floor(r() * 5)]}" opacity="0.85"/>`; x += ww + 18; } }
      s += '</g></g>';
      if (txt.startsWith('BUG')) {
        s += `<rect x="-590" y="160" width="1180" height="150" fill="#E8453C"/>` + T(0, 255, txt, { size: 44, wt: 900, fill: '#fff' });
        const k = (lt * 0.5) % 1; s += `<g transform="translate(${200 + k * 200},${100 - k * 500}) rotate(${-30 + k * 200})">${sheep(0, 0, 0.8, t, 9)}</g>`;
      }
    }
    return s + '</g>';
  },
  chart(sh, t, lt) {
    const label = sh.args[0], N = parseFloat(sh.args[1]);
    let s = navyPanel(t);
    s += T(960, 170, label, { size: 70, fam: 'Oswald', wt: 700, fill: C.title });
    const vals = [1000, 1000000, 50000000], names = ['1 АПТА', '1 АЙ', '1 ЖЫЛ'], idx = Math.min(2, vals.indexOf(N) >= 0 ? vals.indexOf(N) : sh.runIdx);
    for (let i = 0; i <= idx; i++) {
      const hgt = (Math.log10(vals[i]) / Math.log10(5e7)) * 560 * (i === idx ? ease.outCubic(clamp(lt / 0.6)) : 1), x = 560 + i * 400;
      s += `<rect x="${x - 120}" y="${900 - hgt}" width="240" height="${hgt}" rx="12" fill="${i === idx ? 'url(#gold2)' : '#4D7CC4'}" stroke="${O}" stroke-width="${SW}"/>` + T(x, 960, names[i], { size: 44, wt: 800, fill: '#fff' });
      const v = i === idx ? Math.round(vals[i] * ease.outCubic(clamp(lt / 0.6))) : vals[i];
      s += T(x, 880 - hgt, v.toLocaleString('ru-RU').replace(/ /g, ' '), { size: 50, wt: 900, fill: '#fff', stroke: O, sw: 6 });
    }
    s += `<path d="M380,900 H1540" stroke="#fff" stroke-width="6"/>`;
    return s;
  },
  news(sh, t, lt) {
    const txt = sh.args[0];
    let s = `<rect width="${W}" height="${H}" fill="#1E3A6E"/>`; for (let i = 0; i < 12; i++) s += `<rect x="${i * 170}" y="${300 + (i % 3) * 60}" width="120" height="${600}" fill="#2A4C8A" opacity="0.7"/>`;
    s += rays(t, 0.05);
    if (HOOK.newsArt) s += HOOK.newsArt(sh, t, lt);
    else if (/ЕРЛАН/.test(txt) || /Арманның әкесі|залды өзі/.test(sh.text)) s += person('e', 960, 470, 1.6, 'smirk', t, 2, true);
    else if (/ЗАЛ/.test(txt)) s += `<g transform="translate(960,540) scale(0.55) translate(-960,-540)">${BG.gym(t, { text: '' })}</g>`;
    else if (/ӘЖЕ|МИССИС/.test(txt)) s += person('g', 960, 470, 1.6, 'happy', t, 2, false);
    else s += `<g transform="translate(960,420)"><circle r="170" fill="#0E1430" stroke="#fff" stroke-width="8"/>${T(0, 80, '?', { size: 260, fill: C.title })}</g>`;
    s += `<rect x="0" y="770" width="${W}" height="190" fill="#fff"/><rect x="0" y="770" width="330" height="190" fill="#D9342B"/>${T(165, 885, 'ЖАҢАЛЫҚ', { size: 50, fam: 'Oswald', wt: 700, fill: '#fff' })}`;
    const ln = wrap(txt, 40); s += lines(370, 885 - (ln.length - 1) * 28, ln, 50, 1.15, { wt: 900, fill: '#1C1C24', anc: 'start' });
    s += `<rect x="0" y="960" width="${W}" height="70" fill="#0E1430"/>` + T(1920 - ((lt * 220) % 2800), 1008, (TL.cfg && TL.cfg.ticker) || 'ҚАЛА ЖАҢАЛЫҚТАРЫ · БЕЛГІСІЗ МЕЦЕНАТ ТАҒЫ КӨМЕКТЕСТІ · ӘЖЕ-МИЛЛИАРДЕР', { size: 34, wt: 700, fill: '#fff', anc: 'start' });
    s += `<g transform="translate(90,90)"><rect x="-10" y="-40" width="170" height="60" rx="8" fill="#D9342B"/>${T(75, 4, 'LIVE', { size: 40, wt: 900, fill: '#fff' })}<circle cx="190" cy="-10" r="12" fill="#D9342B" opacity="${(lt * 2) % 1 < 0.5 ? 1 : 0.2}"/></g>`;
    return s;
  },
  notice(sh, t, lt) {
    const txt = sh.args[0];
    let s = `<rect width="${W}" height="${H}" fill="#6E8A7A"/>`; for (let y = 0; y < H; y += 120) s += `<path d="M0,${y} H${W}" stroke="#5E7A6A" stroke-width="6"/>`;
    s += `<g transform="translate(960,540) rotate(2)"><rect x="-520" y="-430" width="1040" height="860" fill="#FBFAF4" stroke="${O}" stroke-width="${SW}"/><rect x="-80" y="-460" width="160" height="60" fill="#E8E2C0" opacity="0.85" transform="rotate(-6)"/>`;
    const parts = txt.split(/(?<=!)\s|\s·\s/);
    let y = -300;
    parts.forEach((p, i) => { const red = i === 0 && /!/.test(p); const ln = wrap(p, red ? 18 : 22); s += lines(0, y, ln, red ? 68 : 54, 1.2, { wt: 900, fill: red ? '#D9342B' : '#1C1C24' }); y += ln.length * (red ? 82 : 65) + 36; });
    if (/ИЕСІ/.test(txt)) s += `<g transform="translate(0,160) scale(0.8)"><clipPath id="ph${sh.i}"><rect x="-150" y="-180" width="300" height="340"/></clipPath><rect x="-150" y="-180" width="300" height="340" fill="#DDE6F0"/><g clip-path="url(#ph${sh.i})">${person('e', 0, -20, 1, 'smirk', t, 1, false)}</g><rect x="-150" y="-180" width="300" height="340" fill="none" stroke="${O}" stroke-width="8"/></g>`;
    s += `<g transform="translate(330,${330 - (txt.length % 3) * 10}) rotate(-12)"><circle r="90" fill="none" stroke="#3A5BB0" stroke-width="8" opacity="0.8"/>${T(0, 12, 'САПА', { size: 40, fam: 'Oswald', wt: 700, fill: '#3A5BB0', op: 0.8 })}</g></g>`;
    return s;
  },
  timer(sh, t, lt) {
    const txt = sh.args[0];
    let s = navyPanel(t);
    if (/КҮН/.test(txt)) {
      const k = ease.outBack(clamp(lt / fr(4)));
      s += `<g transform="translate(960,540) scale(${lerp(0.5, 1, k)}) rotate(-3)"><rect x="-330" y="-380" width="660" height="760" rx="24" fill="#fff" stroke="${O}" stroke-width="8"/><rect x="-330" y="-380" width="660" height="170" rx="24" fill="#D9342B" stroke="${O}" stroke-width="8"/>${T(0, -270, 'АУКЦИОНҒА ДЕЙІН', { size: 46, wt: 900, fill: '#fff' })}`;
      for (let i = 0; i < 6; i++) s += `<circle cx="${-250 + i * 100}" cy="-380" r="16" fill="#9A9AA6" stroke="${O}" stroke-width="4"/>`;
      const num = txt.split(' ')[0];
      s += T(0, 120, num, { size: 300, fam: 'Oswald', wt: 700, fill: '#1C1C24' }) + T(0, 290, 'КҮН', { size: 90, wt: 900, fill: '#D9342B' }) + '</g>';
    } else {
      let show = txt;
      if (/^00:00:\d\d$/.test(txt)) { const left = Math.max(0, 10 - Math.floor(lt * 2)); show = '00:00:' + String(left).padStart(2, '0'); }
      s += `<g transform="translate(960,540)"><rect x="-640" y="-200" width="1280" height="400" rx="40" fill="#0A0A10" stroke="${O}" stroke-width="10"/>${T(0, 95, show, { size: 260, fam: 'JetBrains Mono', wt: 400, fill: '#FF4A3A' })}</g>`;
      if (/^09/.test(txt)) s += T(960, 900, 'АУКЦИОН БАСТАЛАДЫ', { size: 60, wt: 900, fill: C.title, stroke: O, sw: 6 });
    }
    return s;
  },
  endcard(sh, t, lt) {
    const [q, a, b] = sh.args, rt = t - sh.run0;
    let s = navyPanel(t);
    const k1 = ease.outBack(clamp(rt / fr(4)));
    s += `<g transform="translate(960,190) scale(${lerp(0.3, 1, k1)})">${T(0, 40, q, { size: 110, fam: 'Oswald', wt: 700, fill: C.title, stroke: O, sw: 8 })}</g>`;
    s += person('h', 960, 600, 1.6, rt > 4 ? 'smirk' : 'neutral', t, 3, false);
    const chip = (x, txt, col, tin) => { if (rt < tin) return ''; const k = ease.outBack(clamp((rt - tin) / fr(4))); return `<g transform="translate(${x},560) scale(${lerp(0.3, 1, k)}) rotate(${x < 960 ? -4 : 4})"><rect x="-260" y="-80" width="520" height="160" rx="80" fill="${col}" stroke="${O}" stroke-width="8"/>${T(0, 28, txt, { size: 76, wt: 900, fill: '#fff', stroke: O, sw: 7 })}</g>`; };
    s += chip(420, a, '#2E9E8F', 0.9) + chip(1500, b, '#E8743A', 1.7);
    s += T(960, 420, 'VS', { size: 70, wt: 900, fill: '#fff', stroke: O, sw: 6, op: rt > 1.7 ? 1 : 0 });
    if (rt > 3.6) s += popText('КОММЕНТКЕ ЖАЗ!', t, sh.run0 + 3.6, 960, 860, 104, -4);
    if (rt > 5) { const k = ease.outBack(clamp((rt - 5) / fr(4))); s += `<g transform="translate(1560,960) scale(${lerp(0.3, 1, k)})"><rect x="-230" y="-56" width="460" height="112" rx="20" fill="#E8302A" stroke="${O}" stroke-width="6"/>${T(0, 22, 'АРНАҒА ЖАЗЫЛ', { size: 50, wt: 900, fill: '#fff' })}</g>`; }
    return s;
  },
};
function ctaOverlay(sh, t, lt) {
  const k = ease.outBack(clamp((lt - 0.3) / fr(5))), pulse = 1 + 0.04 * Math.sin(t * 8);
  let s = `<g transform="translate(1500,900) scale(${(lerp(0.3, 1, k) * pulse).toFixed(3)})"><rect x="-250" y="-64" width="500" height="128" rx="24" fill="#E8302A" stroke="${O}" stroke-width="7"/>${T(30, 24, 'ЖАЗЫЛУ', { size: 64, wt: 900, fill: '#fff' })}<path d="M-190,-20 Q-190,-44 -160,-44 Q-130,-44 -130,-20 L-126,14 L-194,14Z" fill="#fff"/><circle cx="-160" cy="24" r="9" fill="#fff"/></g>`;
  s += `<g transform="translate(420,900) scale(${(lerp(0.3, 1, k) * pulse).toFixed(3)})"><circle r="100" fill="#fff" stroke="${O}" stroke-width="7"/><path d="M-50,-4 h26 v66 h-26Z M-16,62 L-16,-4 L12,-60 Q30,-64 30,-40 L22,-12 L54,-12 Q70,-10 64,8 L52,54 Q48,66 34,64Z" fill="#4D7CC4" stroke="${O}" stroke-width="5" stroke-linejoin="round"/></g>`;
  const ck = clamp((lt - 1.1) / 0.4); if (lt > 0.8) s += `<g transform="translate(${lerp(1800, 1560, ease.outCubic(ck))},${lerp(1100, 930, ease.outCubic(ck))}) scale(${lt > 1.5 && lt < 1.7 ? 0.85 : 1})"><path d="M0,0 L0,90 L22,70 L40,110 L56,102 L38,64 L68,62Z" fill="#fff" stroke="${O}" stroke-width="5" stroke-linejoin="round"/></g>`;
  return s;
}

// ================= КАДР =================
let cache = { i: -1 };
function shotAt(t) {
  const S = TL.shots; if (cache.i >= 0 && S[cache.i].t0 <= t && t < S[cache.i].t1) return S[cache.i];
  let lo = 0, hi = S.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (S[m].t0 <= t) lo = m; else hi = m - 1; }
  cache.i = lo; return S[lo];
}
const HOOK = {};
window.EP = { W, H, C, O, SW, T, lines, wrap, esc, rnd, box, cloud, windowBox, BG, FG, UI, PEOPLE, OUTFIT, LAYOUT, NIGHT_GLOW, FOCUS, HOOK, spec, person, personSpec, face, crowd, kidP, adultCrowd, adultSpec,
  navyPanel, numCount, heroClose, locationShot, speedLines, limb, hand, clamp, lerp, ease, fr, rays, stars, navyBg, popText, titlePlaque, yurt: window.AT.yurt, aulWide: window.AT.aulWide };
window.renderFrame = function (t) {
  const sh = shotAt(t), lt = t - sh.t0, flags = sh.flags || [];
  let body = UI[sh.scene] ? UI[sh.scene](sh, t, lt) : sh.scene === 'hero' ? heroClose(sh, t, lt) : locationShot(sh, t, lt);
  const imp = HOOK.impact ? HOOK.impact(sh) : 0, ki = lt - imp;
  if (flags.includes('shake') && ki >= 0 && ki < 0.8) {
    const a = 26 * (1 - ki / 0.8), dx = Math.sin(ki * 87) * a, dy = Math.cos(ki * 71) * a * 0.7;
    body = `<g transform="translate(960,540) scale(1.05) translate(${(-960 + dx).toFixed(1)},${(-540 + dy).toFixed(1)})">${body}</g>`;
  }
  if (sh.pop && sh.scene !== 'title') body += popText(sh.pop, t, sh.t0 + 0.12 + Math.max(0, imp), 960, 200, sh.pop.length > 12 ? 92 : 120, -4);
  if (sh.pop && /ЖАЗЫЛ/.test(sh.pop)) body += ctaOverlay(sh, t, lt);
  if (!UI[sh.scene] || sh.scene === 'laptop') body += `<rect width="${W}" height="${H}" fill="url(#vign)"/>`;
  if (flags.includes('flash') && ki >= 0 && ki < 0.4) body += `<rect width="${W}" height="${H}" fill="#FFF8E6" opacity="${(0.95 * (1 - ki / 0.4)).toFixed(3)}"/>`;
  const fadeOut = clamp((t - (TL.duration - 0.6)) / 0.6);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${defs()}${extraDefs}${body}${fadeFromBlack(t, 6)}${fadeOut > 0 ? `<rect width="${W}" height="${H}" fill="#000" opacity="${fadeOut}"/>` : ''}</svg>`;
};
})();
