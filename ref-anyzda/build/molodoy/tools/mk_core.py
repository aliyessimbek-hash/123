# mo_core.js = hk_core.js + Molodoy cast (patches)
import re
src = open('/home/user/123/engine/scenes/hk_core.js', encoding='utf-8').read()
def rep(a, b, cnt=1):
    global src
    n = src.count(a)
    assert n == cnt, (n, a[:80])
    src = src.replace(a, b)
rep('// «Егер сен Халк болып туылсаң ше?» — ядро (на базе ядра «Супермена»)', '// «Егер сен Molodoy болсаң ше?» — ядро (на базе ядра «Халка»)')
# focus expression: concentrated brows
rep("case 'think': ii = 0; oo = 0; break;", "case 'think': ii = 0; oo = 0; break; case 'focus': ii = 5; oo = -2; break;")
# headset over head
rep("  if (sp.helm) s += helmet(sp, sw);",
    r"""  if (sp.headset) s += `<path d="M${f1(-rx - 4)},${f1(ry * 0.05)} C${f1(-rx - 6)},${f1(-ry * 1.35)} ${f1(rx + 6)},${f1(-ry * 1.35)} ${f1(rx + 4)},${f1(ry * 0.05)}" stroke="#16161C" stroke-width="${f1(sw * 3.2)}" fill="none"/>` + [-1, 1].map(g => `<rect x="${f1(g * (rx + 4) - rx * 0.16)}" y="${f1(-ry * 0.2)}" width="${f1(rx * 0.32)}" height="${f1(ry * 0.5)}" rx="${f1(rx * 0.1)}" fill="#22222A" stroke="${OL}" stroke-width="${sw}"/>`).join('') + `<path d="M${f1(-rx - 2)},${f1(ry * 0.2)} Q${f1(-rx * 0.9)},${f1(ry * 0.75)} ${f1(-rx * 0.35)},${f1(ry * 0.62)}" stroke="#16161C" stroke-width="${f1(sw * 1.4)}" fill="none"/><circle cx="${f1(-rx * 0.33)}" cy="${f1(ry * 0.62)}" r="${f1(rx * 0.07)}" fill="#3A3A44"/>`;
  if (sp.helm) s += helmet(sp, sw);""")
# jersey / shapan / scarf on torso
rep("  if (sp.glad) g += `",
    r"""  if (sp.jersey) { const J = sp.jersey;
    g += `<path d="M${f1(-shw * 0.3)},${f1(yS)} L0,${f1(yS + 20)} L${f1(shw * 0.3)},${f1(yS)}" stroke="${J.trim}" stroke-width="${f1(sw * 2.2)}" fill="none"/>`;
    g += `<path d="M${f1(-shw + 6)},${f1(yS + 22)} L${f1(-hip - 1)},${f1(yH + 4)} M${f1(shw - 6)},${f1(yS + 22)} L${f1(hip + 1)},${f1(yH + 4)}" stroke="${J.trim}" stroke-width="${f1(sw * 3)}" fill="none" opacity="0.9"/>`;
    if (J.band) g += `<path d="M${f1(-shw + 4)},${f1(yS + sp.torso * 0.3)} L${f1(shw - 4)},${f1(yS + sp.torso * 0.3)}" stroke="${J.band}" stroke-width="${f1(sw * 5)}" opacity="0.85"/>`;
    if (J.num) g += `<text x="${f1(shw * 0.36)}" y="${f1(yS + sp.torso * 0.42)}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="${f1(sp.torso * 0.3)}" fill="${J.numCol || J.trim}" stroke="${OL}" stroke-width="${f1(sw * 0.6)}">${J.num}</text>`;
    if (J.dot) g += `<circle cx="${f1(-shw * 0.4)}" cy="${f1(yS + sp.torso * 0.24)}" r="${f1(sp.torso * 0.032)}" fill="${J.dot}" stroke="${OL}" stroke-width="${f1(sw * 0.6)}"/>`; }
  if (sp.shapan) { const ky = yH + sp.leg * 0.55, gold = '#E8B840';
    g += `<path d="M${f1(-shw - 4)},${f1(yS + 4)} L${f1(-hip - 44)},${f1(ky)} L${f1(-hip * 0.15)},${f1(ky + 6)} L${f1(-shw * 0.12)},${f1(yS + 14)}Z M${f1(shw + 4)},${f1(yS + 4)} L${f1(hip + 44)},${f1(ky)} L${f1(hip * 0.15)},${f1(ky + 6)} L${f1(shw * 0.12)},${f1(yS + 14)}Z" fill="${sp.shapan}" stroke="${OL}" stroke-width="${sw}" stroke-linejoin="round"/>`;
    g += `<path d="M${f1(-shw * 0.12)},${f1(yS + 14)} L${f1(-hip * 0.15)},${f1(ky + 6)} M${f1(shw * 0.12)},${f1(yS + 14)} L${f1(hip * 0.15)},${f1(ky + 6)} M${f1(-hip - 44)},${f1(ky - 6)} L${f1(-hip * 0.15)},${f1(ky)} M${f1(hip + 44)},${f1(ky - 6)} L${f1(hip * 0.15)},${f1(ky)}" stroke="${gold}" stroke-width="${f1(sw * 2.6)}" fill="none"/>`;
    g += [0.3, 0.55, 0.8].map(q => `<path d="M${f1(-shw * 0.12 - q * hip * 0.05 - 16)},${f1(lerp(yS + 14, ky, q))} q8,-10 16,0 q8,10 16,0" stroke="${gold}" stroke-width="${f1(sw * 1.2)}" fill="none" transform="translate(${f1(-26)},0)"/><path d="M${f1(shw * 0.12 + 10)},${f1(lerp(yS + 14, ky, q))} q8,-10 16,0 q8,10 16,0" stroke="${gold}" stroke-width="${f1(sw * 1.2)}" fill="none"/>`).join(''); }
  if (sp.scarf) g += `<path d="M${f1(-sp.rx * 0.8)},${f1(yS - 6)} Q0,${f1(yS + 18)} ${f1(sp.rx * 0.8)},${f1(yS - 6)} L${f1(sp.rx * 0.9)},${f1(yS + 8)} Q0,${f1(yS + 34)} ${f1(-sp.rx * 0.9)},${f1(yS + 8)}Z M${f1(sp.rx * 0.3)},${f1(yS + 16)} l${f1(10)},${f1(sp.torso * 0.5)} l${f1(26)},-4 l${f1(-10)},${f1(-sp.torso * 0.5)}Z" fill="${sp.scarf}" stroke="${OL}" stroke-width="${sw}"/>`;
  if (sp.glad) g += `""")
# laptop pose: arms forward, laptop lid in front
rep("    case 'book': E = [sg * (shw + 12), yS + UA * 0.95]; Hd = [sg * sp.shw * 0.62, yS + UA * 0.62]; break;",
    "    case 'book': E = [sg * (shw + 12), yS + UA * 0.95]; Hd = [sg * sp.shw * 0.62, yS + UA * 0.62]; break;\n    case 'laptop': { const ty = Math.sin(t * 14 + sg * 2) * 3; E = [sg * (shw + 14), yS + UA * 0.92]; Hd = [sg * sp.shw * 0.55, yS + UA * 0.98 + ty]; break; }")
rep("  if (pose === 'cradle') arms += baby(0, yS + sp.torso * 0.62, sw, t);",
    r"""  if (pose === 'cradle') arms += baby(0, yS + sp.torso * 0.62, sw, t);
  if (pose === 'laptop') { const lw = Math.max(sp.shw * 1.25, 70), ly = yS + sp.torso * 0.62 * 0.98 + 14, lh = lw * 0.62;
    arms += `<ellipse cx="0" cy="${f1(ly - lh * 0.5)}" rx="${f1(lw * 1.3)}" ry="${f1(lh * 1.1)}" fill="#9AD8FF" opacity="0.18"/><path d="M${f1(-lw)},${f1(ly)} L${f1(-lw * 0.94)},${f1(ly - lh)} H${f1(lw * 0.94)} L${f1(lw)},${f1(ly)}Z" fill="#5A606C" stroke="${OL}" stroke-width="${sw}" stroke-linejoin="round"/><circle cx="0" cy="${f1(ly - lh * 0.5)}" r="${f1(lh * 0.12)}" fill="#8A909C"/><rect x="${f1(-lw * 1.08)}" y="${f1(ly)}" width="${f1(lw * 2.16)}" height="${f1(lh * 0.14)}" rx="4" fill="#3A3E48" stroke="${OL}" stroke-width="${sw}"/>`; }""")
# BUILD: slim pro (young)
rep("  teen: { leg: 250, torso: 150, neck: 17, rx: 36, ry: 48, shw: 52, hip: 40, aw: 22, lw: 26, hr: 12 },\n",
    "  teen: { leg: 250, torso: 150, neck: 17, rx: 36, ry: 48, shw: 52, hip: 40, aw: 22, lw: 26, hr: 12 },\n  slim: { leg: 272, torso: 166, neck: 19, rx: 36, ry: 48, shw: 56, hip: 41, aw: 23, lw: 27, hr: 12 },\n")
a = src.index("  const HULK = {")
b = src.index("  Object.assign(S, BUILD[S.build]);")
cast = r"""  const PRO = { top: '#16161C', sleeve: '#16161C', pants: '#22232A', shoes: '#E8E8EC', jersey: { trim: '#F4F4F4', band: 0, dot: '#F4F4F4' } };
  const NAVI = { top: '#F2D21E', sleeve: '#F2D21E', pants: '#22232A', shoes: '#16161C', jersey: { trim: '#16161C', dot: '#16161C' } };
  const FALC = { top: '#1E7A4A', sleeve: '#1E7A4A', pants: '#22232A', shoes: '#16161C', jersey: { trim: '#F4F4F4', dot: '#F4F4F4' } };
  const SANTOS = { top: '#F6F6F4', sleeve: '#F6F6F4', pants: '#F6F6F4', shoes: '#16161C', jersey: { trim: '#16161C', num: '', dot: '#16161C' } };
  const stage = ['stage', 'arena', 'lan'].includes(scene);
  switch (code) {
    case 'h': Object.assign(S, { build: 'slim', hair: 'teen', hairCol: '#3A281C', browCol: '#2A1E16', eye: '#4A5A6A', skin: '#F2D2B4' });
      switch (outfit || 'pro') {
        case 'kid': Object.assign(S, { build: 'kid', hair: 'kid', hairCol: '#4A3424', top: '#3E6EA8', sleeve: '#3E6EA8', pants: '#3A3A4A', shoes: '#5A5A66', cheek: 1 }); break;
        case 'teen': Object.assign(S, { build: 'teen', top: '#5A606E', sleeve: '#5A606E', jacket: 0, pants: '#2E3A56', shoes: '#E8E8EC' }); break;
        case 'ten': Object.assign(S, { top: '#F6D21E', sleeve: '#F6D21E', pants: '#2E5AA8', shoes: '#E8E8EC', jersey: { trim: '#1E8A3A', num: '10', numCol: '#1E8A3A' } }); break;
        case 'santos': Object.assign(S, SANTOS); break;
        case 'shapan': Object.assign(S, PRO, { shapan: '#1E3A8A', sleeve: '#1E3A8A', pants: '#22232A' }); break;
        default: Object.assign(S, PRO); if (stage) S.headset = 1;
      }
      break;
    case 'm': Object.assign(S, { build: 'f', hair: 'bob', hairCol: '#6A4A30', top: '#A86A7A', sleeve: '#A86A7A', pants: '#3A3A4A', lips: '#B5545A', cheek: 1, shoes: '#5A3E2A', eye: '#4A5A6A', skin: '#F2D2B4' }); break;
    case 'p': Object.assign(S, { hair: 'short', hairCol: '#4A3A2E', top: '#4A5A6E', sleeve: '#4A5A6E', sweater: 1, shirt: '#E8E2D6', pants: '#2E3240', stubble: 1, eye: '#4A5A6A', skin: '#F0CBA8' }); break;
    case 'f': Object.assign(S, PRO, { hair: 'buzz', hairCol: '#2A2018', browCol: '#2A2018', beard: 'short', beardCol: '#2A2018', skin: '#D8A880', noseCol: '#B88060', eye: '#3A2A20' }); if (stage) S.headset = 1; break;
    case 't': { const V = [{ hair: 'curly', hairCol: '#2A2018', skin: '#C89A74' }, { hair: 'short', hairCol: '#C8A050', skin: '#F0CBA8', beard: 'goatee', beardCol: '#A8803A' }, { hair: 'buzz', hairCol: '#1E1814', skin: '#A8744E' }, { hair: 'short', hairCol: '#2A2018', skin: '#E0B48C', stubble: 1 }];
      Object.assign(S, PRO, V[seed % V.length]); if (stage) S.headset = 1; break; }
    case 'n': Object.assign(S, SANTOS, { hair: 'short', hairCol: '#1E1814', browCol: '#1E1814', skin: '#C89A74', noseCol: '#A87A58', beard: 'short', beardCol: '#1E1814', eye: '#3A2A20' });
      S.jersey = { trim: '#16161C', num: '10', numCol: '#16161C', dot: '#16161C' }; break;
    case 'o': Object.assign(S, outfit === 'falcons' ? FALC : NAVI, [{ hair: 'short', hairCol: '#2A2018' }, { hair: 'buzz', hairCol: '#C8A050', stubble: 1 }, { hair: 'curly', hairCol: '#3A2A20' }][seed % 3]); if (stage) S.headset = 1; break;
    case 'c': Object.assign(S, { hair: 'short', hairCol: '#3A2A20', coat: 'suit', top: '#2A2E3A', shirt: '#F4F6F8', tie: '#C8202F', pants: '#2A2E3A' }); break;
    case 'k': Object.assign(S, CIV[seed % CIV.length]); if (S.build === 'f') S._fem = 1;
      if (scene === 'airport') { S.coat = 0; S.shirt = 0; S.tie = 0; S.scarf = ['#2EA8D8', '#F2C43A'][seed % 2]; }
      if (scene === 'arena' || scene === 'stage' || scene === 'airport') { S.coat = 0; S.shirt = 0; S.tie = 0; }
      if (scene === 'arena' || scene === 'stage') S.top = ['#16161C', '#3E6EA8', '#7A2E3A', '#2E5A4A'][seed % 4];
      break;
  }
"""
src = src[:a] + cast + src[b:]
open('/home/user/123/engine/scenes/mo_core.js', 'w', encoding='utf-8').write(src)
print('ok', len(src))
