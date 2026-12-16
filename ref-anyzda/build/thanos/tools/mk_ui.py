# tn_ui.js = hk_ui.js shell (helpers, subs, location/hero shots, chapters, renderFrame) + Thanos UI scenes
src = open('/home/user/123/engine/scenes/hk_ui.js', encoding='utf-8').read()
mid = open('/home/user/123/ref-anyzda/build/thanos/tools/ui_mid.js', encoding='utf-8').read()
a = src.index('// ===== UI-сцены ====='); b = src.index('const EXTRA_DEFS')
head, tail = src[:a], src[b:]
def rep(s, x, y, cnt=1):
    n = s.count(x); assert n == cnt, (n, x[:70]); return s.replace(x, y)
head = rep(head, '// «Халк»: UI-сцены', '// «Танос»: UI-сцены')
head = rep(head, "const YEL = '#FFD84A', GRN = '#7CFF4A';", "const YEL = '#FFD84A', GRN = '#C88AFF';")
head = rep(head, "'#2E9A2A'", "'#7A3AC8'")
head = rep(head, 'fill="#C8F2B0" stroke="#0E2A0E"', 'fill="#F2D88A" stroke="#2A1A06"')
head = rep(head, 'fill="#0E2A0E">${esc(sh.', 'fill="#2A1A06">${esc(sh.')
head = rep(head, "const scOf = (code, outfit) => BIG(code, outfit) ? 1.3 : 1;", "const scOf = (code, outfit) => BIG(code, outfit) ? (code === 'h' ? 1.12 : 1.3) : 1;")
head = rep(head, "const BIG = (code, outfit) => code === 'g'", "const BIG = (code, outfit) => (code === 'h' && !['kid', 'young'].includes(outfit || '')) || code === 'g'")
BGL = open('/home/user/123/ref-anyzda/build/thanos/tools/bgl.txt').read().strip()
head = rep(head, "function heroLoc(sh) {\n", "const BGL = " + BGL + ";\nfunction heroLoc(sh) {\n  if (BGL[sh.i]) return BGL[sh.i];\n")
head = rep(head, "BG[sh.prevLoc] ? sh.prevLoc : 'lab';", "BG[sh.prevLoc] ? sh.prevLoc : 'space';")
head = rep(head, "  let g = person(code, expr, pose, outfit, { t, seed: sh.i, k: S * z,", "  let g = person(code, expr, code === 'h' && sh.flags.includes('gauntlet') && !pose ? 'fist' : pose, outfit, { t, seed: sh.i, k: S * z,")
head = rep(head, "  if (sh.flags.includes('fair')) back +=",
 "  if (sh.flags.includes('glow')) back += `<circle cx=\"960\" cy=\"560\" r=\"${f1(620 + 50 * Math.sin(t * 4))}\" fill=\"url(#purG)\" opacity=\"0.9\"/>`;\n  if (loc === 'vormir' || loc === 'knowhere') front += motes(t, 26, '#C8B8FF', 0.4, 5);\n  if (sh.flags.includes('fair')) back +=")
tail = rep(tail, "fill=\"url(#greenG)\" opacity=\"${f1(0.18 + 0.06 * Math.sin(t * 3))}\"/>` + motes(t, 50, '#9CFF6A', 0.35, 31) + smokeFx(t, 6, 1100, '#0E2A10', 0.4, 5);",
 "fill=\"url(#purG)\" opacity=\"${f1(0.3 + 0.08 * Math.sin(t * 3))}\"/>` + motes(t, 50, '#C88AFF', 0.35, 31) + smokeFx(t, 6, 1100, '#1A0E2A', 0.4, 5);")
tail = rep(tail, "const NOVIG = ['title', 'black', 'endcard', 'thumb', 'count', 'map', 'monitor', 'memory', 'gamma', 'morph'];", "const NOVIG = ['title', 'black', 'endcard', 'thumb', 'map', 'planet', 'stones', 'stone', 'gauntlet', 'snap', 'forge', 'soul'];")
tail = rep(tail, 'fill="#F4FFE8" opacity="${f1(0.9 * (1 - lt / 0.35))}"', 'fill="#F4F0FF" opacity="${f1(0.9 * (1 - lt / 0.35))}"')
tail = rep(tail, "  const sh = shotAt(t), lt = t - sh.t0, flags = sh.flags || [];\n",
 "  const sh = shotAt(t), lt = t - sh.t0, flags = sh.flags || [];\n  { const m = /^(\\d)\\/6/.exec(sh.badge || ''); window.TN_ST = m ? +m[1] : 6; window.TN_GL = !!(m && +m[1] >= 1); window.TN_BURNT = 0; }\n")
tail = rep(tail, 'font-size="140" fill="#F4FFE8"', 'font-size="${title.length > 12 ? 100 : 140}" fill="#F4FFE8"')
head = rep(head, "  if (P.length && z > 1) { const p = P[0], h = charHeight(p.code, p.outfit) * p.sc;", "  if (P.length && z > 1) { const big = P.some(q => BIG(q.code, q.outfit)) && P.some(q => !BIG(q.code, q.outfit)); if (big && sh.fr === 'm') z = 1.18; const p = big ? P.reduce((a, q) => charHeight(q.code, q.outfit) * q.sc > charHeight(a.code, a.outfit) * a.sc ? q : a) : P[0], h = charHeight(p.code, p.outfit) * p.sc;")
tail = rep(tail, 'window.HK_UI = UI;', 'window.TN_UI = UI;')
out = head + mid + tail
open('/home/user/123/engine/scenes/tn_ui.js', 'w', encoding='utf-8').write(out)
print('ok', len(out))
