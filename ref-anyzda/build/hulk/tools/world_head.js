// Локации «Халка»: Огайо, Нью-Мексико (база, бункер, шөл, каньон), АҚШ жолдары, Нью-Йорк, бөтен планета, сана.
// BG[name](t, sh) → {bg, grade, fy, focus?, slots?, fgFx?}
(function () {
const B = window.SM, { W, H, OL, f1, rnd, T, clamp, lerp, ease } = B;
const SW = 3;
const box = (x, y, w, h, f, o = '') => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" fill="${f}" stroke="${OL}" stroke-width="${SW}" ${o}/>`;
const rect = (x, y, w, h, f, o = '') => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" fill="${f}" ${o}/>`;
const DEFS = `<defs>
 <linearGradient id="skyN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#060918"/><stop offset="0.6" stop-color="#151A3A"/><stop offset="1" stop-color="#2A2A52"/></linearGradient>
 <linearGradient id="skyR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A404E"/><stop offset="1" stop-color="#7A808C"/></linearGradient>
 <linearGradient id="skyD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5FA4E6"/><stop offset="1" stop-color="#D4ECF8"/></linearGradient>
 <linearGradient id="skyDusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A2E64"/><stop offset="0.55" stop-color="#C86A6A"/><stop offset="1" stop-color="#F2B46A"/></linearGradient>
 <linearGradient id="skySun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4A7AC8"/><stop offset="0.6" stop-color="#F2A27A"/><stop offset="1" stop-color="#FFE0A0"/></linearGradient>
 <linearGradient id="skyDes" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3E86D2"/><stop offset="0.65" stop-color="#A8CCE8"/><stop offset="1" stop-color="#F2DDB4"/></linearGradient>
 <linearGradient id="skyDawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#28345E"/><stop offset="0.5" stop-color="#B87A8A"/><stop offset="1" stop-color="#FFD2A0"/></linearGradient>
 <linearGradient id="skyAl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2E0A22"/><stop offset="0.55" stop-color="#A83A2E"/><stop offset="1" stop-color="#F2A05A"/></linearGradient>
 <linearGradient id="skyMind" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05060E"/><stop offset="0.6" stop-color="#0E1A24"/><stop offset="1" stop-color="#122A22"/></linearGradient>
 <linearGradient id="skyRu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4A3A36"/><stop offset="0.6" stop-color="#A86A4A"/><stop offset="1" stop-color="#D8A06A"/></linearGradient>
 <linearGradient id="rockG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D2743E"/><stop offset="1" stop-color="#8A3A22"/></linearGradient>
 <linearGradient id="steelG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6A727E"/><stop offset="1" stop-color="#3A4048"/></linearGradient>
 <linearGradient id="concG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8A8C88"/><stop offset="1" stop-color="#5E605C"/></linearGradient>
 <linearGradient id="crysG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F4FBFF"/><stop offset="0.5" stop-color="#BFE6F6"/><stop offset="1" stop-color="#7EB8DA"/></linearGradient>
 <linearGradient id="seaG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2E7AB8"/><stop offset="1" stop-color="#0E3A6A"/></linearGradient>
 <linearGradient id="deepG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0E4A7A"/><stop offset="1" stop-color="#020A1A"/></linearGradient>
 <linearGradient id="woodG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8A5A36"/><stop offset="1" stop-color="#5A3A22"/></linearGradient>
 <linearGradient id="beamG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF3C0" stop-opacity="0.7"/><stop offset="1" stop-color="#FFF3C0" stop-opacity="0"/></linearGradient>
 <linearGradient id="beamW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E8F2FF" stop-opacity="0.55"/><stop offset="1" stop-color="#E8F2FF" stop-opacity="0"/></linearGradient>
 <linearGradient id="heatG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFF4C0"/><stop offset="0.3" stop-color="#FF5A2A"/><stop offset="1" stop-color="#C8101A" stop-opacity="0.6"/></linearGradient>
 <radialGradient id="moonG" cx="0.5" cy="0.5" r="0.5"><stop offset="0.35" stop-color="#F6EEC8" stop-opacity="0.5"/><stop offset="1" stop-color="#F6EEC8" stop-opacity="0"/></radialGradient>
 <radialGradient id="lampG" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#FFD98A" stop-opacity="0.55"/><stop offset="1" stop-color="#FFD98A" stop-opacity="0"/></radialGradient>
 <radialGradient id="fireG" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#FFB45A" stop-opacity="0.6"/><stop offset="1" stop-color="#FF8A3A" stop-opacity="0"/></radialGradient>
 <radialGradient id="sunRG" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#FF7A4A"/><stop offset="0.6" stop-color="#E8402A"/><stop offset="1" stop-color="#B8201E"/></radialGradient>
 <radialGradient id="sunRglow" cx="0.5" cy="0.5" r="0.5"><stop offset="0.3" stop-color="#FF6A3A" stop-opacity="0.45"/><stop offset="1" stop-color="#FF6A3A" stop-opacity="0"/></radialGradient>
 <radialGradient id="sunYG" cx="0.5" cy="0.5" r="0.5"><stop offset="0.25" stop-color="#FFF6C8" stop-opacity="0.95"/><stop offset="0.5" stop-color="#FFD84A" stop-opacity="0.5"/><stop offset="1" stop-color="#FFB43A" stop-opacity="0"/></radialGradient>
 <radialGradient id="blueG" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#8AD8FF" stop-opacity="0.6"/><stop offset="1" stop-color="#5AB4FF" stop-opacity="0"/></radialGradient>
 <radialGradient id="greenG" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#9CFF6A" stop-opacity="0.65"/><stop offset="1" stop-color="#4ADA3A" stop-opacity="0"/></radialGradient>
 <radialGradient id="gammaG" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#F4FFE0" stop-opacity="1"/><stop offset="0.3" stop-color="#B8FF6A" stop-opacity="0.85"/><stop offset="0.7" stop-color="#3ADA2A" stop-opacity="0.35"/><stop offset="1" stop-color="#1A8A1A" stop-opacity="0"/></radialGradient>
 <radialGradient id="redG" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#FF4A3A" stop-opacity="0.6"/><stop offset="1" stop-color="#FF2A1A" stop-opacity="0"/></radialGradient>
 <radialGradient id="purpG" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#8A5AE8" stop-opacity="0.45"/><stop offset="1" stop-color="#5A2AC8" stop-opacity="0"/></radialGradient>
 <radialGradient id="earthG" cx="0.4" cy="0.35" r="0.7"><stop offset="0" stop-color="#6AB8F2"/><stop offset="0.7" stop-color="#2A6AB8"/><stop offset="1" stop-color="#14386A"/></radialGradient>
 <radialGradient id="vig" cx="0.5" cy="0.5" r="0.75"><stop offset="0.55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.55"/></radialGradient>
 <radialGradient id="vigG" cx="0.5" cy="0.5" r="0.75"><stop offset="0.4" stop-color="#0A3A08" stop-opacity="0"/><stop offset="1" stop-color="#0A3A08" stop-opacity="0.7"/></radialGradient>
 <radialGradient id="vigR" cx="0.5" cy="0.5" r="0.75"><stop offset="0.4" stop-color="#4A0806" stop-opacity="0"/><stop offset="1" stop-color="#4A0806" stop-opacity="0.65"/></radialGradient>
 <filter id="gN" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.6 0 0 0 0.02  0 0.64 0 0 0.03  0 0 0.84 0 0.07  0 0 0 1 0"/></filter>
 <filter id="gW" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.98 0 0 0 0.05  0 0.84 0 0 0.02  0 0 0.7 0 0  0 0 0 1 0"/></filter>
 <filter id="gDawn" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.96 0 0 0 0.04  0 0.86 0 0 0.02  0 0 0.86 0 0.03  0 0 0 1 0"/></filter>
 <filter id="gC" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.86 0 0 0 0  0 0.92 0 0 0.02  0 0 1 0 0.06  0 0 0 1 0"/></filter>
 <filter id="gG" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.7 0 0 0 0  0 0.95 0 0 0.06  0 0 0.65 0 0  0 0 0 1 0"/></filter>
 <filter id="gD" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.85 0 0 0 0.02  0 0.8 0 0 0.01  0 0 0.76 0 0  0 0 0 1 0"/></filter>
 <filter id="gL" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.78 0 0 0 0  0 0.86 0 0 0.02  0 0 0.92 0 0.03  0 0 0 1 0"/></filter>
 <filter id="gA" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="1 0 0 0 0.05  0 0.84 0 0 0  0 0 0.78 0 0  0 0 0 1 0"/></filter>
 <filter id="gS" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.393 0.769 0.189 0 0  0.349 0.686 0.168 0 0  0.272 0.534 0.131 0 0  0 0 0 1 0"/></filter>
 <filter id="gMem" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.3 0.55 0.12 0 0.02  0.32 0.6 0.14 0 0.06  0.28 0.5 0.14 0 0.02  0 0 0 1 0"/></filter>
 <filter id="gStone" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.25 0.5 0.1 0 0.08  0.25 0.5 0.1 0 0.08  0.25 0.5 0.12 0 0.1  0 0 0 1 0"/></filter>
 <filter id="gHolo" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0.15 0.25 0.1 0 0.25  0.2 0.35 0.15 0 0.45  0.25 0.4 0.2 0 0.7  0 0 0 0.78 0"/></filter>
 <filter id="blurBG" x="0" y="0" width="1" height="1"><feGaussianBlur stdDeviation="7"/></filter>
 <filter id="blur4"><feGaussianBlur stdDeviation="4"/></filter>
 <filter id="blur12" x="-0.5" y="-0.5" width="2" height="2"><feGaussianBlur stdDeviation="12"/></filter>
</defs>`;
