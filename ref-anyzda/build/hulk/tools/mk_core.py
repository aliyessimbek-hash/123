# hk_core.js = sm_core.js + Hulk cast (patches)
import re
src = open('/home/user/123/engine/scenes/sm_core.js', encoding='utf-8').read()
def rep(a, b, cnt=1):
    global src
    n = src.count(a)
    assert n == cnt, (n, a[:80])
    src = src.replace(a, b)
rep('// «Егер сен Супермен болып туылсаң ше?» — ядро', '// «Егер сен Халк болып туылсаң ше?» — ядро (на базе ядра «Супермена»)')
# monster eye colour
rep('fill="#FF3A2A" stroke="${OL}" stroke-width="${sw}"/><circle cx="${f1(sg * ex)}" cy="${f1(ey - 2)}" r="${f1(ew * 1.4)}" fill="#FF3A2A" opacity="0.22"/>',
    'fill="${sp.monsterCol || \'#FF3A2A\'}" stroke="${OL}" stroke-width="${sw}"/><circle cx="${f1(sg * ex)}" cy="${f1(ey - 2)}" r="${f1(ew * 1.4)}" fill="${sp.monsterCol || \'#FF3A2A\'}" opacity="0.22"/>')
# jaw factor in head shape
rep("${f1(rx * (sp.fem ? 0.5 : 0.62))},${f1(ry * 0.92)} 0,${f1(ry)} C${f1(-rx * (sp.fem ? 0.5 : 0.62))}",
    "${f1(rx * (sp.jaw || (sp.fem ? 0.5 : 0.62)))},${f1(ry * 0.92)} 0,${f1(ry)} C${f1(-rx * (sp.jaw || (sp.fem ? 0.5 : 0.62)))}")
# new hair styles
rep("    case 'doom': return part ?", r"""    case 'hulk': return part ? cap(0.5, 1.2, -0.02) + [-0.7, -0.38, -0.05, 0.3, 0.62].map((k, i) => `<path d="M${f1(rx * k - rx * 0.16)},${f1(-ry * 0.62)} L${f1(rx * k + rx * 0.02)},${f1(-ry * (0.3 + (i % 2) * 0.08))} L${f1(rx * k + rx * 0.16)},${f1(-ry * 0.6)}Z" fill="${c}" ${st}/>`).join('') : `<path d="M${f1(-rx - 6)},${f1(-ry * 0.2)} C${f1(-rx - 8)},${f1(ry * 0.3)} ${f1(-rx - 2)},${f1(ry * 0.55)} ${f1(-rx * 0.7)},${f1(ry * 0.5)} L${f1(rx * 0.7)},${f1(ry * 0.5)} C${f1(rx + 2)},${f1(ry * 0.55)} ${f1(rx + 8)},${f1(ry * 0.3)} ${f1(rx + 6)},${f1(-ry * 0.2)}Z" fill="${c}" ${st}/>`;
    case 'banner': return part ? cap(0.56, 1.16, 0.02) + `<path d="M${f1(-rx * 0.75)},${f1(-ry * 0.55)} C${f1(-rx * 0.5)},${f1(-ry * 0.3)} ${f1(-rx * 0.2)},${f1(-ry * 0.42)} ${f1(-rx * 0.05)},${f1(-ry * 0.3)} C${f1(rx * 0.1)},${f1(-ry * 0.5)} ${f1(rx * 0.45)},${f1(-ry * 0.4)} ${f1(rx * 0.6)},${f1(-ry * 0.5)} L${f1(rx * 0.3)},${f1(-ry * 0.72)} L${f1(-rx * 0.4)},${f1(-ry * 0.74)}Z" fill="${c}" ${st}/>` + (sp.gray ? `<path d="M${f1(rx * 0.55)},${f1(-ry * 0.3)} Q${f1(rx * 0.85)},${f1(-ry * 0.5)} ${f1(rx * 0.85)},${f1(-ry * 0.05)}" stroke="#C8C8CC" stroke-width="${f1(sw * 2.4)}" fill="none"/>` : '') : '';
    case 'vspike': return part ? [-0.6, -0.3, 0, 0.3, 0.6].map((k, i) => `<path d="M${f1(rx * k - rx * 0.12)},${f1(-ry * (0.86 - Math.abs(k) * 0.2))} L${f1(rx * k * 1.15)},${f1(-ry * (1.5 - Math.abs(k) * 0.4) - (i % 2) * 10)} L${f1(rx * k + rx * 0.12)},${f1(-ry * (0.88 - Math.abs(k) * 0.2))}Z" fill="#C8B89A" stroke="${OL}" stroke-width="${sw}" stroke-linejoin="round"/>`).join('') + `<path d="M${f1(-rx * 0.8)},${f1(-ry * 0.35)} Q0,${f1(-ry * 0.6)} ${f1(rx * 0.8)},${f1(-ry * 0.35)}" stroke="#5A4E42" stroke-width="${f1(sw * 2)}" fill="none"/>` : '';
    case 'doom': return part ?""")
# face extras: brute brow ridge & cheek lines
rep("  // слёзы / пот", r"""  if (sp.brute) s += `<path d="M${f1(-rx * 0.82)},${f1(-ry * 0.22)} Q${f1(-rx * 0.4)},${f1(-ry * 0.42)} 0,${f1(-ry * 0.2)} Q${f1(rx * 0.4)},${f1(-ry * 0.42)} ${f1(rx * 0.82)},${f1(-ry * 0.22)}" stroke="${sp.noseCol}" stroke-width="${f1(sw * 2.2)}" fill="none" opacity="0.7"/><path d="M${f1(-rx * 0.62)},${f1(ry * 0.3)} q${f1(rx * 0.08)},${f1(ry * 0.3)} ${f1(rx * 0.22)},${f1(ry * 0.42)} M${f1(rx * 0.62)},${f1(ry * 0.3)} q${f1(-rx * 0.08)},${f1(ry * 0.3)} ${f1(-rx * 0.22)},${f1(ry * 0.42)}" stroke="${sp.noseCol}" stroke-width="${f1(sw * 1.2)}" fill="none" opacity="0.6"/>`;
  if (sp.scales) s += [[-0.6, -0.5], [0.55, -0.55], [-0.7, 0.3], [0.68, 0.25], [0, -0.75]].map(([a, b]) => `<path d="M${f1(rx * a - 5)},${f1(ry * b)} l5,-6 l5,6 l-5,6Z" fill="#5A4E42" opacity="0.6"/>`).join('');
  // слёзы / пот""")
# BUILD
rep("  teen: { leg: 250, torso: 150, neck: 17, rx: 36, ry: 48, shw: 52, hip: 40, aw: 22, lw: 26, hr: 12 },\n};",
    "  teen: { leg: 250, torso: 150, neck: 17, rx: 36, ry: 48, shw: 52, hip: 40, aw: 22, lw: 26, hr: 12 },\n  hulk: { leg: 268, torso: 228, neck: 8, rx: 44, ry: 50, shw: 128, hip: 70, aw: 58, lw: 56, hr: 36 },\n  brute: { leg: 280, torso: 240, neck: 6, rx: 40, ry: 50, shw: 136, hip: 72, aw: 58, lw: 58, hr: 34 },\n};")
# castSpec: replace whole switch body
a = src.index("  switch (code) {\n    case 'h': Object.assign(S, { hair: 'super'")
b = src.index("  Object.assign(S, BUILD[S.build]);")
cast = r"""  const HULK = { build: 'hulk', skin: '#62A84A', noseCol: '#3E7A2E', hair: 'hulk', hairCol: '#16201A', browCol: '#16201A', top: '#62A84A', muscle: 1, bareArms: 1, pants: '#5E3E86', ragged: 1, shoes: 'bare', eye: '#2E7A22', jaw: 0.82, brute: 1, lips: '#3E7A2E' };
  switch (code) {
    case 'h': Object.assign(S, { hair: 'banner', hairCol: '#4A3424', eye: '#5A4A3A', glasses: 1 });
      switch (outfit || 'lab') {
        case 'kid': Object.assign(S, { build: 'kid', hair: 'kid', hairCol: '#5A3E2A', top: '#7A9AC0', sleeve: '#7A9AC0', vestK: '#C8A86A', pants: '#4A4A5A', shoes: '#5A3E2A', cheek: 1 }); break;
        case 'torn': Object.assign(S, { top: S.skin, muscleLite: 1, bareArms: 1, pants: '#4A4A5A', ragged: 1, shoes: 'bare', glasses: 0, stubble: 1, dirty: 1 }); break;
        case 'fug': Object.assign(S, { top: '#5A6A7A', jacket: '#6A5638', pants: '#3A4A6A', shoes: '#4A3A2A', stubble: 1, pack: 1 }); break;
        case 'dish': Object.assign(S, { top: '#E8E2D6', apron: '#F6F2E8', pants: '#3A4A6A', shoes: '#4A3A2A', stubble: 1, rolled: 1 }); break;
        default: Object.assign(S, { coat: 'lab', top: '#9AA8BC', shirt: '#F4F6F8', tie: '#5A4A7A', pants: '#4A4E5A', shoes: '#3A2A22' });
      }
      if (fl.includes('heart') && /lab|fug|dish/.test(outfit || 'lab') && ctx.expr === 'angry') S.veins = 1;
      break;
    case 'g': Object.assign(S, HULK);
      switch (outfit) {
        case 'grey': Object.assign(S, { skin: '#9A9EA6', top: '#9A9EA6', noseCol: '#6A6E76', lips: '#6A6E76', pants: '#4A4A5A', eye: '#C8B040' }); break;
        case 'smart': Object.assign(S, { muscle: 0, bareArms: 0, top: '#6E5E92', sleeve: '#6E5E92', shirt: '#E8E2D6', pants: '#3A3A4A', ragged: 0, shoes: '#2A2A30', glasses: 1, gray: 1, hair: 'banner', hairCol: '#20241E', sweater: 1, jaw: 0.74 }); break;
        case 'glad': Object.assign(S, { pants: '#6A4A2A', glad: 1, pauldron: '#9A8A6A' }); break;
      }
      if (ctx.expr === 'angry') S.veins = 1;
      break;
    case 'b': Object.assign(S, { build: 'f', hair: 'long', hairCol: '#4A2A1E', top: '#6A84B8', coat: 'lab', shirt: '#F4F6F8', pants: '#2E3A56', lips: '#C0444F', eye: '#4A6A5A', shoes: '#3A2A22' });
      if (['canyon', 'desert', 'park', 'road', 'cell', 'hosp'].includes(scene)) Object.assign(S, { coat: 0, shirt: 0, top: '#B8505A', jacket: scene === 'park' ? 0 : '#5A6A8A', pants: '#3A4A6A' });
      break;
    case 'r': Object.assign(S, { hair: 'buzz', hairCol: '#E2E2E2', browCol: '#E2E2E2', mustache: 'thick', mustCol: '#E8E8E8', top: '#4E5E3E', pants: '#4E5E3E', shoes: '#1E1E22', belt: '#3A3A2A', mil: 1, eye: '#4A5A6A', noseCol: '#C8906A' });
      if (outfit === 'red') Object.assign(S, HULK, { skin: '#C8402E', top: '#C8402E', noseCol: '#8A2A1E', lips: '#8A2A1E', hair: 'buzz', hairCol: '#1A1414', browCol: '#1A1414', mustache: 'thick', mustCol: '#1A1414', pants: '#2A2A30', eye: '#FFD84A', mil: 0, belt: 0 });
      break;
    case 'j': Object.assign(S, { build: 'teen', hair: 'teen', hairCol: '#C8A050', top: '#E8E4DA', jacket: '#3A5A8A', pants: '#3A4E78', shoes: '#C8C8C8', eye: '#4A6A9A' }); break;
    case 'a': Object.assign(S, { hair: 'short', hairCol: '#3A2A20', top: '#8A7A62', shirt: '#E8E0CC', pants: '#3A3A44', stubble: 1, mustache: 'full', eye: '#3A2A20' }); break;
    case 'm': Object.assign(S, { build: 'f', hair: 'bob', hairCol: '#7A5234', dress: '#8AA0C8', top: '#8AA0C8', lips: '#B5545A', cheek: 1, shoes: '#6A4A2E' }); break;
    case 's': Object.assign(S, { hair: 'army', top: '#5A6A3E', pants: '#4A5634', shoes: '#2A2A22', belt: '#3A3A2A', skin: ['#E8C0A0', '#C89A74', '#A8744E'][seed % 3], rifle: 1, vestS: '#4A5634' }); break;
    case 'k': Object.assign(S, CIV[seed % CIV.length]); if (S.build === 'f') S._fem = 1;
      if (scene === 'school') Object.assign(S, { build: 'kid', hair: S.build === 'f' ? 'bob' : 'kid', cheek: 1, coat: 0, shirt: 0, tie: 0 });
      if (scene === 'park') Object.assign(S, { build: 'kid', hair: S._fem ? 'bob' : 'kid', cheek: 1, coat: 0, shirt: 0, tie: 0 });
      if (scene === 'city' || scene === 'diner') S.cheek = seed % 2;
      break;
    case 'v': if (outfit === 'human') Object.assign(S, { hair: 'buzz', hairCol: '#3A3020', top: '#3E4A3A', pants: '#3A4030', shoes: '#1A1A1E', belt: '#2A2A22', stubble: 1, eye: '#5A6A7A', jaw: 0.7 });
      else Object.assign(S, { build: 'brute', skin: '#86766A', noseCol: '#5A4E42', hair: 'vspike', monster: 1, monsterCol: '#FFB020', top: '#86766A', muscle: 1, bareArms: 1, spikes: 1, pants: '#2E2A26', shoes: 'bare', browCol: '#3A3028', lips: '#3A3028', jaw: 0.85, brute: 1, scales: 1 });
      break;
    case 'd': Object.assign(S, { coat: 'lab', shirt: '#F4F6F8', top: ['#6A8AAA', '#8A7A6A', '#7A8A6A'][seed % 3], tie: ['#3A4A6A', '#7A2E3A', 0][seed % 3], pants: '#3A3E4A', hair: ['short', 'bald', 'curly'][seed % 3], hairCol: ['#5A4A3A', '#3A2A20', '#2A2420'][seed % 3], glasses: seed % 2, skin: ['#F0CBA8', '#C89A74', '#E0B48C'][seed % 3] }); break;
    case 'y': if (outfit === 'kid') Object.assign(S, { build: 'kid', hair: 'kid', hairCol: ['#C8A050', '#3A2A20'][seed % 2], top: '#B8282E', sleeve: '#F0EEE6', varsity: 1, pants: '#2E3A56', shoes: '#F0EEE6', cheek: 1 });
      else Object.assign(S, THUG[seed % THUG.length], { jacket: '#1E1E24', build: 'm' });
      break;
    case 'e': Object.assign(S, { skin: ['#5A7AC8', '#9A5AA8', '#D88A3A', '#4AA89A'][seed % 4], noseCol: '#3A3A5A', hair: ['bald', 'doom', 'bald', 'vspike'][seed % 4], top: '#6A4A2A', pants: '#5A3A22', shoes: '#3A2A1A', eye: '#E8D040', jaw: 0.7 }); S.top = seed % 2 ? S.skin : '#6A4A2A'; S.bareArms = 1; break;
  }
"""
src = src[:a] + cast + src[b:]
# pass expr into castSpec ctx: person calls castSpec(code, outfit, seed, o) -> add expr
rep("  const sp = castSpec(code, outfit, seed, o);\n  const sw = f1(2.3",
    "  const sp = castSpec(code, outfit, seed, Object.assign({ expr }, o));\n  const sw = f1(2.3")
# ragged trousers: legs
rep("    if (sp.shorts) { const mid",
    "    if (sp.ragged) { const mid = [lerp(lg.H[0], lg.K[0], 1.25), lerp(lg.H[1], lg.K[1], 1.25)], dx = lg.H[0] < 0 ? -1 : 1; s += seg([lg.H, lg.K, lg.F], lw * 0.9, sp.skin, sw) + seg([lg.H, mid], lw * 1.12, legCol, sw, 'butt') + `<path d=\"M${f1(mid[0] - lw * 0.62)},${f1(mid[1] - 4)} l${f1(lw * 0.2)},${f1(lw * 0.5)} l${f1(lw * 0.22)},${f1(-lw * 0.3)} l${f1(lw * 0.2)},${f1(lw * 0.42)} l${f1(lw * 0.22)},${f1(-lw * 0.34)} l${f1(lw * 0.2)},${f1(lw * 0.3)} L${f1(mid[0] + lw * 0.62)},${f1(mid[1] - 4)}Z\" fill=\"${legCol}\" stroke=\"${OL}\" stroke-width=\"${sw}\" stroke-linejoin=\"round\"/>`; }\n    else if (sp.shorts) { const mid")
# muscles / military / vest / glad / pack drawn after torso base
rep("  if (sp.bareArms) g += `<path d=\"M${f1(-shw * 0.5)},${f1(yS + 40)}",
    r"""  if (sp.muscle || sp.muscleLite) { const k = sp.muscleLite ? 0.6 : 1, mc = sp.noseCol || '#C8906A';
    g += `<path d="M${f1(-shw * 0.88)},${f1(yS + 18)} Q${f1(-shw * 0.45)},${f1(yS + sp.torso * 0.42)} ${f1(-4)},${f1(yS + sp.torso * 0.34)} M${f1(shw * 0.88)},${f1(yS + 18)} Q${f1(shw * 0.45)},${f1(yS + sp.torso * 0.42)} ${f1(4)},${f1(yS + sp.torso * 0.34)} M0,${f1(yS + 10)} V${f1(yS + sp.torso * 0.36)}" stroke="${mc}" stroke-width="${f1(sw * 1.6 * k)}" fill="none" opacity="0.75" stroke-linecap="round"/>`;
    if (!sp.muscleLite) g += `<path d="M${f1(-shw * 0.62)},${f1(yS + 2)} L${f1(-sp.rx * 0.5)},${f1(yS - sp.neck - 18)} L${f1(sp.rx * 0.5)},${f1(yS - sp.neck - 18)} L${f1(shw * 0.62)},${f1(yS + 2)}Z" fill="${sp.skin}" stroke="${OL}" stroke-width="${sw}" stroke-linejoin="round"/>` + [0.5, 0.64, 0.78].map(q => `<path d="M${f1(-hip * 0.62)},${f1(yS + sp.torso * q)} Q${f1(-hip * 0.3)},${f1(yS + sp.torso * q + 10)} -4,${f1(yS + sp.torso * q)} M4,${f1(yS + sp.torso * q)} Q${f1(hip * 0.3)},${f1(yS + sp.torso * q + 10)} ${f1(hip * 0.62)},${f1(yS + sp.torso * q)}" stroke="${mc}" stroke-width="${f1(sw * 1.2)}" fill="none" opacity="0.6" stroke-linecap="round"/>`).join('') + `<path d="M0,${f1(yS + sp.torso * 0.4)} V${f1(yH - 6)}" stroke="${mc}" stroke-width="${f1(sw * 1.2)}" opacity="0.55"/>` + `<path d="M${f1(-shw * 0.6)},${f1(yS + 8)} Q${f1(-shw * 0.3)},${f1(yS + 26)} ${f1(-shw * 0.12)},${f1(yS + 6)} M${f1(shw * 0.6)},${f1(yS + 8)} Q${f1(shw * 0.3)},${f1(yS + 26)} ${f1(shw * 0.12)},${f1(yS + 6)}" stroke="#FFFFFF" stroke-width="${f1(sw * 2)}" fill="none" opacity="0.18" stroke-linecap="round"/>`;
    if (sp.dirty) g += `<ellipse cx="${f1(shw * 0.3)}" cy="${f1(yS + sp.torso * 0.6)}" rx="22" ry="12" fill="#6A5A4A" opacity="0.35"/><ellipse cx="${f1(-shw * 0.4)}" cy="${f1(yS + sp.torso * 0.3)}" rx="16" ry="9" fill="#6A5A4A" opacity="0.3"/>`; }
  if (sp.mil) g += `<path d="M${f1(-shw)},${f1(yS + 10)} Q${f1(-shw * 0.8)},${f1(yS - 8)} ${f1(-shw * 0.45)},${f1(yS + 2)} M${f1(shw)},${f1(yS + 10)} Q${f1(shw * 0.8)},${f1(yS - 8)} ${f1(shw * 0.45)},${f1(yS + 2)}" stroke="#2E3A24" stroke-width="${f1(sw * 4)}" fill="none"/>` + [0, 1, 2].map(i => `<rect x="${f1(-shw * 0.62 + i * 14)}" y="${f1(yS + 30)}" width="12" height="8" fill="${['#C8202F', '#2E62BE', '#F2C43A'][i]}" stroke="${OL}" stroke-width="${f1(sw * 0.5)}"/>`).join('') + `<path d="M0,${f1(yS + 4)} V${f1(yH)}" stroke="#2E3A24" stroke-width="${f1(sw)}"/>` + [0.3, 0.5, 0.7].map(q => `<circle cx="5" cy="${f1(yS + sp.torso * q)}" r="${f1(sw * 1.2)}" fill="#C8A84A"/>`).join('') + [-1, 1].map(sg => `<path d="M${f1(sg * shw * 0.75)},${f1(yS + 2)} l${f1(sg * 14)},-4" stroke="#F2C43A" stroke-width="5"/>`).join('');
  if (sp.vestS) g += `<path d="M${f1(-shw * 0.75)},${f1(yS + 6)} L${f1(shw * 0.75)},${f1(yS + 6)} L${f1(hip + 6)},${f1(yS + sp.torso * 0.8)} L${f1(-hip - 6)},${f1(yS + sp.torso * 0.8)}Z" fill="${sp.vestS}" stroke="${OL}" stroke-width="${sw}"/>` + [-0.4, 0, 0.4].map(k => `<rect x="${f1(shw * k - 10)}" y="${f1(yS + sp.torso * 0.5)}" width="20" height="26" rx="3" fill="#3A4428" stroke="${OL}" stroke-width="${f1(sw * 0.6)}"/>`).join('');
  if (sp.vestK) g += `<path d="M${f1(-shw * 0.8)},${f1(yS + 8)} L${f1(-shw * 0.2)},${f1(yS + sp.torso * 0.5)} L${f1(shw * 0.2)},${f1(yS + sp.torso * 0.5)} L${f1(shw * 0.8)},${f1(yS + 8)} L${f1(hip + 2)},${f1(yH + 4)} L${f1(-hip - 2)},${f1(yH + 4)}Z" fill="${sp.vestK}" stroke="${OL}" stroke-width="${sw}"/>`;
  if (sp.glad) g += `<path d="M${f1(-shw * 0.85)},${f1(yS + 4)} L${f1(shw * 0.5)},${f1(yH - 10)}" stroke="#5A3A1E" stroke-width="${f1(sw * 7)}"/><path d="M${f1(-shw * 0.85)},${f1(yS + 4)} L${f1(shw * 0.5)},${f1(yH - 10)}" stroke="#8A5A2E" stroke-width="${f1(sw * 4.5)}"/>` + `<path d="M${f1(-shw * 1.15)},${f1(yS + 40)} Q${f1(-shw * 1.2)},${f1(yS - 30)} ${f1(-shw * 0.45)},${f1(yS - 10)} L${f1(-shw * 0.5)},${f1(yS + 30)}Z" fill="${sp.pauldron}" stroke="${OL}" stroke-width="${sw}" stroke-linejoin="round"/><path d="M${f1(-shw * 1.0)},${f1(yS + 10)} Q${f1(-shw * 0.8)},${f1(yS - 10)} ${f1(-shw * 0.55)},${f1(yS + 2)}" stroke="#C8B88A" stroke-width="${f1(sw * 1.5)}" fill="none"/>` + `<path d="M${f1(-hip - 8)},${f1(yH - 14)} H${f1(hip + 8)}" stroke="#4A2E16" stroke-width="18"/>` + [-0.8, -0.4, 0, 0.4, 0.8].map(k => `<path d="M${f1(hip * k - 10)},${f1(yH - 4)} h20 l-2,${f1(sp.leg * 0.28)} h-16Z" fill="#7A5230" stroke="${OL}" stroke-width="${sw}"/>`).join('');
  if (sp.sweater) g += `<path d="M${f1(-shw * 0.3)},${f1(yS)} L0,${f1(yS + 26)} L${f1(shw * 0.3)},${f1(yS)}Z" fill="${sp.shirt}" stroke="${OL}" stroke-width="${sw}"/><path d="M${f1(-hip - 3)},${f1(yH - 2)} H${f1(hip + 3)}" stroke="#5A4E7A" stroke-width="12"/>`;
  if (sp.pack) g += `<path d="M${f1(-shw * 0.7)},${f1(yS + 4)} L${f1(-shw * 0.55)},${f1(yS + sp.torso * 0.7)} M${f1(shw * 0.7)},${f1(yS + 4)} L${f1(shw * 0.55)},${f1(yS + sp.torso * 0.7)}" stroke="#3A2A1A" stroke-width="${f1(sw * 3)}"/>`;
  if (sp.bareArms) g += `<path d="M${f1(-shw * 0.5)},${f1(yS + 40)}""")
# shirt block: sweater uses shirt only as collar -> guard original shirt drawing
rep("  if (sp.shirt) { // рубашка + галстук", "  if (sp.shirt && !sp.sweater) { // рубашка + галстук")
# bareArms muscle hint on arms + rifle in hand
rep("    if (sp.spikes) r += `<path d=\"M${f1(lerp(a.E[0], a.Hd[0], 0.3))}",
    r"""    if (sp.muscle) r += `<path d="M${f1(lerp(a.S[0], a.E[0], 0.25) + sg * sp.aw * 0.1)},${f1(lerp(a.S[1], a.E[1], 0.25))} Q${f1(lerp(a.S[0], a.E[0], 0.55) + sg * sp.aw * 0.45)},${f1(lerp(a.S[1], a.E[1], 0.55))} ${f1(lerp(a.S[0], a.E[0], 0.9))},${f1(lerp(a.S[1], a.E[1], 0.9))}" stroke="${sp.noseCol}" stroke-width="${f1(sw * 1.3)}" fill="none" opacity="0.6"/>` + (sp.glad ? seg([[lerp(a.E[0], a.Hd[0], 0.62), lerp(a.E[1], a.Hd[1], 0.62)], [lerp(a.E[0], a.Hd[0], 0.85), lerp(a.E[1], a.Hd[1], 0.85)]], sp.aw * 1.1, '#7A5230', sw, 'butt') : '');
    if (sp.rifle && sg === dir && (pose === 'point' || pose === '')) { const ang = pose === 'point' ? -0.12 : 0.9; r += `<g transform="translate(${f1(a.Hd[0])},${f1(a.Hd[1])}) rotate(${f1((dir > 0 ? 0 : 180) + (dir > 0 ? 1 : -1) * ang * 57)})"><path d="M-40,-8 H110 V4 H-10 L-30,26 H-46 L-36,2 H-40Z" fill="#2A2A2E" stroke="${OL}" stroke-width="${sw}"/><rect x="10" y="4" width="14" height="22" fill="#2A2A2E" stroke="${OL}" stroke-width="${f1(sw * 0.7)}"/></g>`; }
    if (sp.spikes) r += `<path d="M${f1(lerp(a.E[0], a.Hd[0], 0.3))}""")
open('/home/user/123/engine/scenes/hk_core.js', 'w', encoding='utf-8').write(src)
print('ok', len(src))
