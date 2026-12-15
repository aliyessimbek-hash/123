# mo_ui.js = hk_ui.js shell (helpers, subs, location/hero shots, chapters, renderFrame) + Molodoy UI scenes
src = open('/home/user/123/engine/scenes/hk_ui.js', encoding='utf-8').read()
mid = open('/home/user/123/ref-anyzda/build/molodoy/tools/ui_mid.js', encoding='utf-8').read()
a = src.index('// ===== UI-сцены ====='); b = src.index('const EXTRA_DEFS')
head, tail = src[:a], src[b:]
def rep(s, x, y, cnt=1):
    n = s.count(x); assert n == cnt, (n, x[:70]); return s.replace(x, y)
head = rep(head, '// «Халк»: UI-сцены', '// «Molodoy»: UI-сцены')
head = rep(head, "const YEL = '#FFD84A', GRN = '#7CFF4A';", "const YEL = '#FFD84A', GRN = '#3ED8F0';")
head = rep(head, "'#2E9A2A'", "'#0A8AB0'")
head = rep(head, 'fill="#C8F2B0" stroke="#0E2A0E"', 'fill="#BFEFF8" stroke="#06283A"')
head = rep(head, 'fill="#0E2A0E">${esc(sh.', 'fill="#06283A">${esc(sh.')
# hero background overrides + extra hero fx
head = rep(head, "function heroLoc(sh) {\n", "const BGL = { 13: 'arena', 61: 'arena', 79: 'brazil', 80: 'brazil', 81: 'brazil', 84: 'brazil', 121: 'arena', 123: 'arena', 125: 'arena', 139: 'airport', 140: 'arena', 12: 'semey' };\nfunction heroLoc(sh) {\n  if (BGL[sh.i]) return BGL[sh.i];\n")
head = rep(head, "['night', 'dusk', 'dawn', 'dark', 'fire', 'smoke', 'fair', 'glow', 'rain']", "['night', 'dusk', 'dawn', 'dark', 'glow', 'rain', 'sing', 'chengdu', 'cologne', 'buch', 'hk', 'snow', 'laptop', 'confetti', 'crowd', 'flag']")
head = rep(head, "  if (sh.flags.includes('fair')) back +=",
 "  if (sh.flags.includes('laptop')) { back += ''; front += `<ellipse cx=\"960\" cy=\"1080\" rx=\"900\" ry=\"420\" fill=\"url(#scrG)\" opacity=\"${f1(0.75 + 0.1 * Math.sin(t * 9))}\"/>`; }\n  if (sh.flags.includes('flag')) back += Wd.kzFlag(1180, 120, 560, t, { pole: 0, seed: 2 });\n  if (sh.flags.includes('confetti')) front += Wd.confetti(t, 70, sh.i);\n  if (sh.flags.includes('fair')) back +=")
tail = rep(tail, "fill=\"url(#greenG)\" opacity=\"${f1(0.18 + 0.06 * Math.sin(t * 3))}\"/>` + motes(t, 50, '#9CFF6A', 0.35, 31) + smokeFx(t, 6, 1100, '#0E2A10', 0.4, 5);",
 "fill=\"url(#scrG)\" opacity=\"${f1(0.3 + 0.08 * Math.sin(t * 3))}\"/>` + motes(t, 50, '#9AD8FF', 0.35, 31) + smokeFx(t, 6, 1100, '#0E1A2A', 0.4, 5);")
tail = rep(tail, "const NOVIG = ['title', 'black', 'endcard', 'thumb', 'count', 'map', 'monitor', 'memory', 'gamma', 'morph'];", "const NOVIG = ['title', 'black', 'endcard', 'thumb', 'map', 'scope', 'phone'];")
tail = rep(tail, 'fill="#F4FFE8" opacity="${f1(0.9 * (1 - lt / 0.35))}"', 'fill="#F4FAFF" opacity="${f1(0.9 * (1 - lt / 0.35))}"')
tail = rep(tail, 'window.HK_UI = UI;', 'window.MO_UI = UI;')
out = head + mid + tail
open('/home/user/123/engine/scenes/mo_ui.js', 'w', encoding='utf-8').write(out)
print('ok', len(out))
