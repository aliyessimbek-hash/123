# h2_core.js = hk_core.js + «Халк 2» кейіпкерлері (Дженнифер, кәрі Халк, арена достары, батырлар кеңесі, @war)
src = open('/home/user/123/engine/scenes/hk_core.js', encoding='utf-8').read()
def rep(a, b, cnt=1):
    global src
    n = src.count(a); assert n == cnt, (n, a[:80]); src = src.replace(a, b)
rep("  hulk: { leg: 268,", "  she: { leg: 302, torso: 196, neck: 16, rx: 37, ry: 48, shw: 76, hip: 56, aw: 29, lw: 34, hr: 15, fem: 1 },\n  hulk: { leg: 268,")
rep("        case 'glad': Object.assign(S, { pants: '#6A4A2A', glad: 1, pauldron: '#9A8A6A' }); break;",
    "        case 'glad': Object.assign(S, { pants: '#6A4A2A', glad: 1, pauldron: '#9A8A6A' }); break;\n        case 'war': Object.assign(S, { pants: '#2A2A32', glad: 1, pauldron: '#6E7280', skin: '#58A040', top: '#58A040', belt: '#3A3A44' }); break;")
rep("    case 'e': Object.assign(S,", r"""    case 'w': if (outfit === 'law') Object.assign(S, { build: 'f', hair: 'long', hairCol: '#3A2418', coat: 'suit', shirt: '#F4F0F8', top: '#5A4A7A', pants: '#3A3048', shoes: '#2A2030', lips: '#B5444F', glasses: 1, eye: '#4A3A2A', _fem: 1 });
      else Object.assign(S, { build: 'she', skin: '#62AE52', noseCol: '#3E7A32', lips: '#3A6A2E', hair: 'long', hairCol: '#1A3A1A', browCol: '#1A3A1A', eye: '#2E7A22', coat: 'suit', shirt: '#F4F0F8', top: '#6A3A98', pants: '#2E2440', shoes: '#2A2030', muscleLite: 1, _fem: 1 });
      break;
    case 'o': Object.assign(S, HULK, { skin: '#4E8C40', top: '#4E8C40', noseCol: '#2E5E26', lips: '#2E5E26', hair: 'long', hairCol: '#E4E4DC', browCol: '#E8E8E0', beard: 'long', beardCol: '#ECECE4', eye: '#E83A2A', pants: '#2A1E1A', cape: '#5A3A26', capeIn: '#3A2418', glad: 1, pauldron: '#5A4A3E', jaw: 0.84 }); if (ctx.expr === 'angry') S.veins = 1; break;
    case 'x': { const V = { stone: { build: 'brute', skin: '#9A8A78', noseCol: '#6A5A4A', lips: '#6A5A4A', hair: 'bald', scales: 1, muscle: 1, bareArms: 1, top: '#9A8A78', pants: '#4A3A2A', shoes: 'bare', eye: '#4AA8E8', jaw: 0.86, brute: 1, browCol: '#5A4A3A' },
        bug: { skin: '#6A7A2E', noseCol: '#4A5A1E', lips: '#4A5A1E', hair: 'vspike', hairCol: '#2A3A10', browCol: '#2A3A10', eye: '#E8D040', top: '#4A3A2A', armor: 1, pants: '#3A2E22', shoes: '#2A2218', jaw: 0.62 },
        silver: { build: 'f', skin: '#B8C4D0', noseCol: '#8A96A2', lips: '#7A86A2', hair: 'long', hairCol: '#F2F4F8', eye: '#3AB8D8', robe: '#3E5E86', trim: '#C8D8E8', top: '#3E5E86', circlet: '#C8D8E8', _fem: 1 },
        horn: { build: 'big', skin: '#8A4A3A', noseCol: '#5A2E22', lips: '#5A2E22', hair: 'doom', hairCol: '#2A1A14', eye: '#FFD04A', armor: 1, top: '#3A2A2A', pants: '#2A2020', shoes: '#1E1818', cape: '#6A2A1E', capeIn: '#4A1A12', jaw: 0.8 } };
      const keys = ['stone', 'bug', 'silver', 'horn']; Object.assign(S, V[V[outfit] ? outfit : keys[seed % 4]]); break; }
    case 'c': { const V = { iron: { hair: 'short', hairCol: '#5A4A3A', armor: 1, top: '#6A8AA8', sleeve: '#6A8AA8', pants: '#6A8AA8', boots: '#2E3E52', shoes: '#2E3E52', gloves: '#2E3E52', belt: '#2E3E52', goggles: 1, eye: '#4A3A2A' },
        mage: { build: 'f', hair: 'bun', hairCol: '#E8E8F0', robe: '#2E6A6A', trim: '#E8C060', top: '#2E6A6A', cape: '#1E4A4A', capeIn: '#E8C060', circlet: '#E8C060', lips: '#B5545A', eye: '#3A6A8A', _fem: 1 },
        sci: { hair: 'short', hairCol: '#3A2A20', gray: 1, top: '#2E4A8A', sleeve: '#2E4A8A', pants: '#2E4A8A', belt: '#E8E8E8', boots: '#1E2A4A', shoes: '#1E2A4A', eye: '#3A5A8A', skin: '#E0B48C' },
        shadow: { hair: 'short', hairCol: '#1A1A1A', top: '#22222A', sleeve: '#22222A', pants: '#22222A', hood: 1, cape: '#16161C', capeIn: '#2A2A34', domino: 1, gloves: '#3A3A44', boots: '#3A3A44', shoes: '#3A3A44', skin: '#A8744E' } };
      const keys = ['iron', 'mage', 'sci', 'shadow']; Object.assign(S, V[V[outfit] ? outfit : keys[seed % 4]]); break; }
    case 'e': Object.assign(S,""")
rep("baby, book, SKIN, helmet };", "baby, book, SKIN, helmet, HULK2: 1 };")
rep("// «Егер сен Халк болып туылсаң ше?» — ядро", "// «Халк 2» — ядро (hk_core.js + жаңа кейіпкерлер; tools/mk_core.py жасайды)")
open('/home/user/123/engine/scenes/h2_core.js', 'w', encoding='utf-8').write(src)
print('ok', len(src))
