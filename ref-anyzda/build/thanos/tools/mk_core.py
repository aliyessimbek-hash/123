# tn_core.js = hk_core.js + Thanos cast (patches)
src = open('/home/user/123/engine/scenes/hk_core.js', encoding='utf-8').read()
def rep(a, b, cnt=1):
    global src
    n = src.count(a)
    assert n == cnt, (n, a[:80])
    src = src.replace(a, b)
rep('// «Егер сен Халк болып туылсаң ше?» — ядро (на базе ядра «Супермена»)', '// «Егер сен Танос болып туылсаң ше?» — ядро (на базе ядра «Халка»)')
# face extras: chin ridges, Gamora cheek marks, Nebula metal plate, Iron helmet faceplate
rep("  // слёзы / пот\n", r"""  if (sp.chin) { const n = sp.kid ? 4 : 6; for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * rx * 0.14; s += `<path d="M${f1(x)},${f1(ry * 0.72)} L${f1(x * 1.08)},${f1(ry * 0.96)}" stroke="${sp.noseCol}" stroke-width="${f1(sw * 1.3)}" stroke-linecap="round" opacity="0.85"/>`; }
    s += `<path d="M${f1(-rx * 0.55)},${f1(ry * 0.7)} Q0,${f1(ry * 0.62)} ${f1(rx * 0.55)},${f1(ry * 0.7)}" stroke="${sp.noseCol}" stroke-width="${f1(sw * 1.1)}" fill="none" opacity="0.7"/>`; }
  if (sp.gmarks) for (const sg of [-1, 1]) s += [0, 1, 2].map(i => `<circle cx="${f1(sg * rx * (0.34 + i * 0.1))}" cy="${f1(ry * (0.26 + i * 0.03))}" r="${f1(rx * 0.035)}" fill="#D8E4EC"/>`).join('');
  if (sp.nmetal) s += `<path d="M${f1(rx * 0.05)},${f1(-ry)} C${f1(rx * 0.6)},${f1(-ry)} ${f1(rx + 2)},${f1(-ry * 0.7)} ${f1(rx + 2)},${f1(-ry * 0.1)} L${f1(rx * 0.62)},${f1(-ry * 0.12)} C${f1(rx * 0.5)},${f1(-ry * 0.5)} ${f1(rx * 0.3)},${f1(-ry * 0.6)} ${f1(rx * 0.05)},${f1(-ry * 0.62)}Z" fill="#9AA2B0" stroke="${OL}" stroke-width="${sw}"/><path d="M${f1(rx * 0.2)},${f1(-ry * 0.82)} L${f1(rx * 0.75)},${f1(-ry * 0.5)}" stroke="#6A7280" stroke-width="${f1(sw)}"/><circle cx="${f1(rx * 0.55)}" cy="${f1(-ry * 0.7)}" r="${f1(rx * 0.05)}" fill="#6A7280"/>`;
  if (sp.wface) s += `<path d="M${f1(-rx * 0.9)},${f1(-ry * 0.6)} Q0,${f1(-ry * 0.4)} ${f1(rx * 0.9)},${f1(-ry * 0.6)} L${f1(rx)},${f1(ry)} L${f1(-rx)},${f1(ry)}Z" fill="#0A0608" opacity="0.4"/>`;
  if (sp.vgem) s += `<path d="M0,${f1(-ry * 0.72)} L${f1(rx * 0.13)},${f1(-ry * 0.6)} L0,${f1(-ry * 0.48)} L${f1(-rx * 0.13)},${f1(-ry * 0.6)}Z" fill="#FFD83A" stroke="${OL}" stroke-width="${sw}"/><circle cx="0" cy="${f1(-ry * 0.6)}" r="${f1(rx * 0.35)}" fill="#FFD83A" opacity="0.3"/><path d="M${f1(-rx * 0.5)},${f1(-ry * 0.3)} Q0,${f1(-ry * 0.45)} ${f1(rx * 0.5)},${f1(-ry * 0.3)}" stroke="#8A2A30" stroke-width="${f1(sw)}" fill="none"/>`;
  // слёзы / пот
""")
# Iron helmet: gold faceplate with glowing eye slits
rep("  if (sp.helm) s += helmet(sp, sw); // красный купол-шлем без лица (свой дизайн)",
    r"""  if (sp.iron) { s += `<path d="M${f1(-rx - 6)},${f1(ry * 0.4)} C${f1(-rx - 8)},${f1(-ry * 1.2)} ${f1(rx + 8)},${f1(-ry * 1.2)} ${f1(rx + 6)},${f1(ry * 0.4)} Q${f1(rx * 0.6)},${f1(ry * 1.06)} 0,${f1(ry * 1.06)} Q${f1(-rx * 0.6)},${f1(ry * 1.06)} ${f1(-rx - 6)},${f1(ry * 0.4)}Z" fill="#B8202A" stroke="${OL}" stroke-width="${sw}"/>`;
    s += `<path d="M${f1(-rx * 0.72)},${f1(-ry * 0.45)} H${f1(rx * 0.72)} L${f1(rx * 0.66)},${f1(ry * 0.55)} L${f1(rx * 0.3)},${f1(ry * 0.92)} H${f1(-rx * 0.3)} L${f1(-rx * 0.66)},${f1(ry * 0.55)}Z" fill="#E8B83A" stroke="${OL}" stroke-width="${sw}" stroke-linejoin="round"/>`;
    s += [-1, 1].map(g => `<path d="M${f1(g * rx * 0.16)},${f1(ry * 0.02)} L${f1(g * rx * 0.56)},${f1(-ry * 0.04)} L${f1(g * rx * 0.5)},${f1(ry * 0.1)} L${f1(g * rx * 0.18)},${f1(ry * 0.12)}Z" fill="#E8FBFF" stroke="${OL}" stroke-width="${f1(sw * 0.7)}"/><circle cx="${f1(g * rx * 0.36)}" cy="${f1(ry * 0.05)}" r="${f1(rx * 0.3)}" fill="#9AE8FF" opacity="0.25"/>`).join('') + `<path d="M${f1(-rx * 0.3)},${f1(ry * 0.62)} H${f1(rx * 0.3)}" stroke="${OL}" stroke-width="${f1(sw * 1.2)}"/>`; }
  if (sp.helm) s += helmet(sp, sw); // красный купол-шлем без лица (свой дизайн)""")
# glove with stones on the screen-left hand
rep("""    r += `<circle cx="${f1(a.Hd[0])}" cy="${f1(a.Hd[1])}" r="${f1(sp.hr)}" fill="${hand}" stroke="${OL}" stroke-width="${sw}"/>`;""",
    """    if (sp.gauntlet && sg === -1) r += glove(a, sp, sw, t); else r += `<circle cx="${f1(a.Hd[0])}" cy="${f1(a.Hd[1])}" r="${f1(sp.hr)}" fill="${hand}" stroke="${OL}" stroke-width="${sw}"/>`;""")
rep("function baby(x, y, sw, t) {", r"""const STC = ['#A24AF0', '#3A9AFF', '#F0303A', '#FF9A2A', '#3AD86A', '#FFD83A'];
function glove(a, sp, sw, t) {
  const n = window.TN_ST == null ? 6 : window.TN_ST, burnt = window.TN_BURNT, R = sp.hr * 1.35, [x, y] = a.Hd;
  let s = seg([[lerp(a.E[0], x, 0.45), lerp(a.E[1], y, 0.45)], [x, y]], sp.aw * 1.12, burnt ? '#5A4A3A' : '#E0A830', sw, 'butt');
  s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(R)}" fill="${burnt ? '#6A5848' : '#F0BE3A'}" stroke="${OL}" stroke-width="${sw}"/><path d="M${f1(x - R * 0.7)},${f1(y - R * 0.5)} Q${f1(x)},${f1(y - R * 1.0)} ${f1(x + R * 0.7)},${f1(y - R * 0.5)}" stroke="#FFE28A" stroke-width="${f1(sw * 1.4)}" fill="none" opacity="0.8"/>`;
  const P = [[-0.55, -0.55], [-0.18, -0.72], [0.2, -0.72], [0.56, -0.52], [0.62, 0.2], [0, 0.05]];
  for (let i = 0; i < 6; i++) { const px = x + P[i][0] * R, py = y + P[i][1] * R, on = i < n && !burnt, r = R * (i === 5 ? 0.3 : 0.17);
    if (on) s += `<circle cx="${f1(px)}" cy="${f1(py)}" r="${f1(r * 2.6)}" fill="${STC[i]}" opacity="${f1(0.28 + 0.1 * Math.sin(t * 5 + i))}"/>`;
    s += `<circle cx="${f1(px)}" cy="${f1(py)}" r="${f1(r)}" fill="${on ? STC[i] : burnt ? '#2A2220' : '#8A6A2A'}" stroke="${OL}" stroke-width="${f1(sw * 0.7)}"/>`;
    if (on) s += `<circle cx="${f1(px - r * 0.35)}" cy="${f1(py - r * 0.35)}" r="${f1(r * 0.3)}" fill="#fff" opacity="0.8"/>`; }
  return s;
}
function pauld(sp, yS, sw) {
  const { shw } = sp, G = '#E8B23A', D = '#B8862A';
  return [-1, 1].map(g => `<path d="M${f1(g * (shw + 22))},${f1(yS + 52)} Q${f1(g * (shw + 30))},${f1(yS - 26)} ${f1(g * shw * 0.42)},${f1(yS - 8)} L${f1(g * shw * 0.55)},${f1(yS + 26)} Q${f1(g * shw * 0.9)},${f1(yS + 10)} ${f1(g * (shw + 22))},${f1(yS + 52)}Z" fill="${G}" stroke="${OL}" stroke-width="${sw}" stroke-linejoin="round"/><path d="M${f1(g * (shw + 8))},${f1(yS + 20)} Q${f1(g * shw * 0.85)},${f1(yS - 8)} ${f1(g * shw * 0.5)},${f1(yS + 4)}" stroke="${D}" stroke-width="${f1(sw * 1.6)}" fill="none"/>`).join('');
}
function baby(x, y, sw, t) {""")
# torso features
rep("  if (sp.glad) g += `",
    r"""  if (sp.tarmor) { const G = '#E8B23A', D = '#9A6E1E';
    g += `<path d="M${f1(-shw * 0.78)},${f1(yS + 8)} L${f1(shw * 0.78)},${f1(yS + 8)} L${f1(shw * 0.55)},${f1(yS + sp.torso * 0.5)} L0,${f1(yS + sp.torso * 0.62)} L${f1(-shw * 0.55)},${f1(yS + sp.torso * 0.5)}Z" fill="${G}" stroke="${OL}" stroke-width="${sw}" stroke-linejoin="round"/>`;
    g += `<path d="M${f1(-shw * 0.5)},${f1(yS + 26)} L0,${f1(yS + sp.torso * 0.44)} L${f1(shw * 0.5)},${f1(yS + 26)} M0,${f1(yS + 14)} V${f1(yS + sp.torso * 0.56)}" stroke="${D}" stroke-width="${f1(sw * 1.6)}" fill="none"/>`;
    g += [0.66, 0.78].map(q => `<path d="M${f1(-hip * 0.8)},${f1(yS + sp.torso * q)} Q0,${f1(yS + sp.torso * q + 12)} ${f1(hip * 0.8)},${f1(yS + sp.torso * q)}" stroke="#22305E" stroke-width="${f1(sw * 1.4)}" fill="none" opacity="0.7"/>`).join('');
    g += `<path d="M${f1(-hip - 6)},${f1(yH - 18)} H${f1(hip + 6)} V${f1(yH + 6)} H${f1(-hip - 6)}Z" fill="${G}" stroke="${OL}" stroke-width="${sw}"/><rect x="-18" y="${f1(yH - 24)}" width="36" height="34" rx="6" fill="${D}" stroke="${OL}" stroke-width="${sw}"/>`; }
  if (sp.tunic) g += `<path d="M${f1(-hip - 4)},${f1(yH - 10)} H${f1(hip + 4)}" stroke="${sp.tunic}" stroke-width="12"/><path d="M${f1(-shw * 0.3)},${f1(yS)} L0,${f1(yS + 22)} L${f1(shw * 0.3)},${f1(yS)}" stroke="${sp.tunic}" stroke-width="${f1(sw * 2)}" fill="none"/>`;
  if (sp.arc) g += `<circle cx="0" cy="${f1(yS + sp.torso * 0.3)}" r="${f1(shw * 0.5)}" fill="#9AE8FF" opacity="0.3"/><circle cx="0" cy="${f1(yS + sp.torso * 0.3)}" r="${f1(shw * 0.18)}" fill="#E8FBFF" stroke="${OL}" stroke-width="${sw}"/><path d="M${f1(-shw * 0.7)},${f1(yS + sp.torso * 0.55)} L0,${f1(yS + sp.torso * 0.62)} L${f1(shw * 0.7)},${f1(yS + sp.torso * 0.55)}" stroke="#E8B83A" stroke-width="${f1(sw * 3)}" fill="none"/>`;
  if (sp.glad) g += `""")
rep("  return s + g + arms;\n}", "  return s + g + arms + (sp.tarmor ? pauld(sp, yS, sw) : '');\n}")
# poses: fist (gauntlet raised), snap (arm up)
rep("    case 'fly2': E = [sg * (shw * 0.55), yS - 92]; Hd = [sg * (shw * 0.3), yS - 190]; break;",
    "    case 'fly2': E = [sg * (shw * 0.55), yS - 92]; Hd = [sg * (shw * 0.3), yS - 190]; break;\n    case 'fist': if (sg === -1) { E = [-(shw + 46), yS + UA * 0.5]; Hd = [-(shw * 0.55), yS - 30]; } break;\n    case 'snap': if (sg === -1) { const k = Math.sin(t * 3) * 4; E = [-(shw + 40), yS - 40 + k]; Hd = [-(shw + 20), yS - 150 + k]; } break;")
rep("  teen: { leg: 250, torso: 150, neck: 17, rx: 36, ry: 48, shw: 52, hip: 40, aw: 22, lw: 26, hr: 12 },\n",
    "  teen: { leg: 250, torso: 150, neck: 17, rx: 36, ry: 48, shw: 52, hip: 40, aw: 22, lw: 26, hr: 12 },\n  young: { leg: 282, torso: 188, neck: 16, rx: 40, ry: 51, shw: 74, hip: 50, aw: 29, lw: 33, hr: 15 },\n  titan: { leg: 292, torso: 222, neck: 12, rx: 43, ry: 53, shw: 108, hip: 64, aw: 42, lw: 45, hr: 22 },\n")
a = src.index("  const HULK = {")
b = src.index("  Object.assign(S, BUILD[S.build]);")
cast = r"""  const HULK = { build: 'hulk', skin: '#62A84A', noseCol: '#3E7A2E', hair: 'hulk', hairCol: '#16201A', browCol: '#16201A', top: '#62A84A', muscle: 1, bareArms: 1, pants: '#5E3E86', ragged: 1, shoes: 'bare', eye: '#2E7A22', jaw: 0.82, brute: 1, lips: '#3E7A2E' };
  const PUR = { skin: '#8E6EAE', noseCol: '#5E4282', lips: '#5E4282', hair: 'bald', browCol: '#4A3468', eye: '#3A6AB8', chin: 1, jaw: 0.86 };
  const ROBE = ['#E8E2F0', '#D8E6EA', '#F2E6D4', '#E4D8EE'], TSK = ['#E2C8D2', '#D2BAC8', '#EAD2D6', '#C8B0BE'];
  switch (code) {
    case 'h': Object.assign(S, PUR);
      switch (outfit || 'armor') {
        case 'kid': Object.assign(S, { build: 'kid', top: '#7A8AA8', sleeve: '#7A8AA8', tunic: '#C8A040', pants: '#4A4A5E', shoes: '#5A4A3A', jaw: 0.7 }); break;
        case 'young': Object.assign(S, { build: 'young', robe: '#DCD6E8', trim: '#C8A040', top: '#DCD6E8', sleeve: '#DCD6E8', pants: '#5A5470', shoes: '#4A3A2A' }); break;
        case 'farm': Object.assign(S, { build: 'titan', top: '#B8A27A', bareArms: 1, muscleLite: 1, tunic: '#6A5232', pants: '#6A5A44', shoes: '#4A3A2A' }); break;
        default: Object.assign(S, { build: 'titan', top: '#2E3E7A', sleeve: '#2E3E7A', pants: '#2E3E7A', shoes: '#E8B23A', boots: '#E8B23A', tarmor: 1 });
      }
      if (outfit !== 'kid' && outfit !== 'young' && (fl.includes('gauntlet') || (outfit !== 'farm' && window.TN_GL))) S.gauntlet = 1;
      break;
    case 'z': if (outfit === 'kid') Object.assign(S, { build: 'kid', skin: '#6AB87A', noseCol: '#3E8A52', hair: 'bob', hairCol: '#2A1A2E', top: '#9A8A72', sleeve: '#9A8A72', pants: '#5A4E44', shoes: '#4A3A2A', eye: '#3A2A20', cheek: 1, _fem: 1 });
      else Object.assign(S, { build: 'f', skin: '#5EAA6E', noseCol: '#3A7A4A', hair: 'long', hairCol: '#2A1A2E', browCol: '#1A1020', top: '#3A2E3A', jacket: '#4A2E3E', pants: '#2A2430', shoes: '#1E1A22', boots: '#1E1A22', lips: '#3A6A44', eye: '#3A2A20', gmarks: 1 });
      break;
    case 'n': Object.assign(S, { build: 'kid', skin: '#5A7AC8', noseCol: '#3A5498', lips: '#3A5498', hair: 'bald', browCol: '#2A3A6A', top: '#3A3A4A', sleeve: '#3A3A4A', pants: '#2A2A36', shoes: '#1E1E24', eye: '#1E1A2A', nmetal: 1, metalArm: 1, _fem: 1 }); break;
    case 'g': Object.assign(S, HULK); if (ctx.expr === 'angry') S.veins = 1; break;
    case 'o': { const V = [
        { skin: '#8E929C', noseCol: '#5E626C', hair: 'bald', robe: '#22222C', trim: '#6A6E7A', top: '#22222C', eye: '#C8C0A0', jaw: 0.6 },
        { build: 'brute', skin: '#6E6A76', noseCol: '#4A4652', hair: 'vspike', brute: 1, muscle: 1, bareArms: 1, top: '#6E6A76', pants: '#26262E', eye: '#E8C040', jaw: 0.85 },
        { build: 'f', skin: '#3E4E82', noseCol: '#2A365E', hair: 'doom', top: '#1E1E28', pants: '#1E1E28', armor: 1, lips: '#2A365E', eye: '#E8E0D0' },
        { skin: '#4E4E58', noseCol: '#34343C', hair: 'bald', top: '#2A2430', pants: '#22202A', armor: 1, cape: '#3A2A3E', capeIn: '#2A1E2E', eye: '#E8D040', jaw: 0.55 }];
      Object.assign(S, V[seed % 4], { shoes: '#1E1E24' }); if (S.build === 'f') S._fem = 1; break; }
    case 'r': Object.assign(S, { hair: 'jor', hairCol: '#C89A4A', browCol: '#A87A3A', beard: 'short', beardCol: '#B88A40', top: '#2A2E3A', sleeve: '#2A2E3A', armor: 1, cape: '#B8202A', capeIn: '#8A141E', pants: '#22262E', shoes: '#1E1E24', boots: '#3A3E48', eye: '#4A6AA8', skin: '#F0CBA8' }); break;
    case 'i': Object.assign(S, { hair: 'bald', iron: 1, top: '#B8202A', sleeve: '#B8202A', pants: '#B8202A', shoes: '#E8B83A', boots: '#E8B83A', gloves: '#E8B83A', arc: 1, skin: '#B8202A' }); break;
    case 's': Object.assign(S, { hair: 'short', hairCol: '#2A2018', gray: 1, beard: 'goatee', beardCol: '#2A2018', top: '#2A3A6A', sleeve: '#2A3A6A', pants: '#22283E', shoes: '#3A2A22', cape: '#B8202A', capeIn: '#8A141E', collar: '#B8202A', belt: '#8A5A2E', eye: '#4A6A5A', skin: '#F0CBA8' }); break;
    case 'c': Object.assign(S, [{ hair: 'short', hairCol: '#D8D4DC', beard: 'short', beardCol: '#E0DCE4' }, { build: 'f', hair: 'bun', hairCol: '#5A4A5A', _fem: 1 }, { hair: 'bald' }, { hair: 'gordon', hairCol: '#8A8090', gray: 1 }][seed % 4], { skin: TSK[seed % 4], robe: ROBE[seed % 4], trim: '#C8A040', top: ROBE[seed % 4], sleeve: ROBE[seed % 4] }); break;
    case 'w': Object.assign(S, { hair: 'bald', skin: '#2A2226', noseCol: '#1A1416', robe: '#2E2A3A', trim: '#5A5070', top: '#2E2A3A', sleeve: '#2E2A3A', hood: 1, monster: 1, monsterCol: '#D85A3A', wface: 1, pants: '#18161E', shoes: '#18161E' }); break;
    case 'k': Object.assign(S, CIV[seed % CIV.length]); if (S.build === 'f') S._fem = 1;
      S.coat = 0; S.shirt = 0; S.tie = 0;
      if (['titan', 'council', 'ruins'].includes(scene)) Object.assign(S, { skin: TSK[seed % 4], robe: ROBE[seed % 4], trim: '#C8A040', top: ROBE[seed % 4] });
      else if (scene === 'zeh') Object.assign(S, { skin: ['#6AB87A', '#5AA88A', '#7AC88A'][seed % 3], noseCol: '#3E8A52', top: ['#B89A6A', '#8A7A9A', '#A86A5A'][seed % 3], pants: '#5A4E44' });
      else if (scene === 'xandar') Object.assign(S, { top: '#2E5A9A', sleeve: '#2E5A9A', pants: '#C8CCD4', armor: 1, hair: seed % 2 ? 'police' : S.hair });
      else if (scene === 'asgard') Object.assign(S, { top: ['#6A5A44', '#5A5E66', '#7A4A3A'][seed % 3], pants: '#3A3A44', beard: S._fem ? 0 : 'short', beardCol: S.hairCol });
      else if (scene === 'wakanda') Object.assign(S, { skin: ['#6A4A34', '#5A3A28', '#7A5238'][seed % 3], noseCol: '#4A2E20', top: '#8A2030', sleeve: '#8A2030', tunic: '#E8B83A', pants: '#2A2228', hair: S._fem ? 'buzz' : 'buzz', hairCol: '#1A1414' });
      if (outfit === 'kid') Object.assign(S, { build: 'kid', hair: S._fem ? 'bob' : 'kid', cheek: 1, robe: 0, top: ['#C8A8E8', '#9AC8E8', '#F2C8A0', '#A8D8B8'][seed % 4], sleeve: 0 });
      break;
    case 'v': Object.assign(S, { hair: 'bald', skin: '#B8404A', noseCol: '#8A2A30', lips: '#8A2A30', browCol: '#6A1E24', eye: '#3A5A8A', top: '#2E6A4A', sleeve: '#2E6A4A', pants: '#2E6A4A', shoes: '#B8404A', cape: '#E8B83A', capeIn: '#B8862A', vgem: 1, jaw: 0.66 }); break;
  }
"""
src = src[:a] + cast + src[b:]
rep('baby, book, SKIN, helmet };', 'baby, book, SKIN, helmet, STC, glove };')
open('/home/user/123/engine/scenes/tn_core.js', 'w', encoding='utf-8').write(src)
print('ok', len(src))
