# ----------------------------- Танос дыбыстары -----------------------------
def fsnap():
    """Саусақ шерту: құрғақ шырт + қысқа шу."""
    out = np.zeros(int(0.4 * SR), f32)
    put(out, hpf(noise(int(0.03 * SR)), 1800) * ex(int(0.03 * SR), 0.006), 0, 1.0)
    put(out, bpf(noise(int(0.08 * SR)), 900, 3500) * ex(int(0.08 * SR), 0.015), 0.004, 0.6)
    return out
def snap_big():
    """Шерту + дүмпу + жаңғырық + ащы сыңғыр (ғалам дірілдейді)."""
    out = np.zeros(int(4.5 * SR), f32)
    put(out, fsnap(), 0, 1.0); put(out, thud(48, 0.35), 0.02, 1.2)
    put(out, lpf(noise(int(3.5 * SR)), 300) * ex(int(3.5 * SR), 0.9), 0.03, 0.5)
    put(out, tinnitus(3.0) * 0.25, 0.1, 1.0); put(out, sparkle(2.0) * 0.5, 0.15, 1.0)
    return out
def stone_hum(d, f=110):
    L = int(d * SR); t = tt(L)
    x = (np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 1.5 * t) + 0.25 * np.sin(2 * np.pi * f * 2.01 * t)) * (0.7 + 0.3 * np.sin(2 * np.pi * 0.7 * t))
    return (x * adsr(L, 0.3, 0.4)).astype(f32)
def ash(d):
    """Шаңға айналу: жұмсақ сусылдаған құм."""
    L = int(d * SR); t = tt(L)
    return (bpf(noise(L), 1500, 7000) * (0.4 + 0.6 * np.clip(t / max(d * 0.4, 0.1), 0, 1)) * adsr(L, 0.2, 0.8) * 0.8).astype(f32)
def ship_bed(d): return lpf(noise(int(d * SR)), 120) * 1.2 + machine(d) * 0.15
STONE_F = {'power': 82, 'space': 147, 'reality': 98, 'soul': 131, 'time': 165, 'mind': 196}
def lt0_(sh_): return sh_['t1'] - sh_['t0']
BGL = {1: 'ship', 4: 'wakanda', 7: 'vormir', 11: 'ship', 12: 'ship', 76: 'space', 128: 'amber', 129: 'amber', 143: 'space', 144: 'space', 147: 'wakanda', 150: 'space', 151: 'titan'}
# --- фондық «төсеніштер»
for sh_ in shots:
    t0, t1, sc = sh_['t0'], sh_['t1'], sh_['scene']; d = t1 - t0 + 0.4; fl = sh_['flags']; i = sh_['i']
    hero = sc == 'hero'
    loc = (BGL.get(i) or sh_.get('prevLoc') or 'space') if hero else sc
    g = -4 if hero else 0
    if loc == 'titan':
        sfx_at(wind(d) * 0.5, t0 - 0.2, -30 + g)
        sfx_at(crickets(d) if 'dusk' in fl else birds(d), t0 - 0.2, -31 + g)
    if loc == 'council': sfx_at(murmur(d, 16, (110, 220)), t0, -31 + g)
    if loc == 'ruins': sfx_at(wind(d), t0 - 0.2, -24 + g)
    if loc in ('ship', 'asgard', 'space'): sfx_at(ship_bed(d), t0 - 0.2, -28 + g)
    if loc == 'zeh': sfx_at(murmur(d, 30, (140, 300)) + wind(d) * 0.4, t0 - 0.2, -27 + g)
    if loc == 'xandar': sfx_at(rumble(d) * 0.6 + (crackle(d) if 'fire' in fl else 0), t0 - 0.2, -25 + g)
    if loc == 'knowhere': sfx_at(murmur(d, 20, (110, 220)) + drips(d) * 0.4, t0 - 0.2, -29 + g)
    if loc == 'vormir': sfx_at(wind(d) * 1.2, t0 - 0.2, -22 + g)
    if loc == 'wakanda': sfx_at(wind(d) * 0.6 + (birds(d) * 0.4 if 'dusk' not in fl else 0), t0 - 0.2, -28 + g)
    if loc == 'garden': sfx_at(crickets(d) if 'dusk' in fl else birds(d), t0 - 0.2, -29 + g)
    if loc == 'amber': sfx_at(stone_hum(d, 131) * 0.4, t0 - 0.2, -30 + g)
# --- кадр оқиғалары
for sh_ in shots:
    t0, t1, sc = sh_['t0'], sh_['t1'], sh_['scene']; d = t1 - t0
    args = sh_['args'] or []; fl = sh_['flags']; tags = sh_['sfx']; i = sh_['i']
    k = args[0] if args else ''
    p = sh_['pop'] or ''
    if p and sc == 'hero': sfx_at(whoosh(0.35, 500, 4000), t0 - 0.05, -18); sfx_at(braam(2.5, 38, 0.6), t0 + 0.12, -12)
    if 'whoosh' in tags: sfx_at(whoosh(0.4, 400, 4000), t0 - 0.1, -16)
    if sc == 'hero' and 'glow' in fl: sfx_at(stone_hum(d + 0.3, 98) * 0.6, t0, -26)
    if sc == 'title':
        sfx_at(riser(0.55), t0, -16); sfx_at(braam(3.0, 36, 1.0), t0 + 0.55, -4); sfx_at(stone_hum(2.5, 98), t0 + 0.6, -20)
    if sc == 'black': type_clicks(sh_, k)
    if sc == 'gauntlet':
        if k == 'burnt':
            sfx_at(thud(60, 0.3), t0, -12); sfx_at(sizzle(min(d, 3.0)), t0 + 0.1, -16); sfx_at(crackle(min(d, 4.0)), t0 + 0.3, -20)
        elif k == 'empty':
            sfx_at(whoosh(0.5, 300, 3000), t0, -16)
            for j in range(6):
                a = t0 + 1.2 + j * 0.55; sfx_at(whoosh(0.3, 600, 5000), a, -22); sfx_at(add(clink(), ding(84 + j, 91 + j) * 0.6), a + 0.35, -16)
            if d > 4.6: sfx_at(braam(3.0, 38, 0.8), t0 + 4.6, -8)
        else:
            sfx_at(stone_hum(d + 0.3, 98), t0, -20); sfx_at(sparkle(1.4), t0 + 0.3, -16)
    if sc == 'fleet':
        if k == 'earth':
            sfx_at(vortex_hum(d), t0, -18); sfx_at(rumble(min(d, 3.0)), t0, -16)
            for j in range(3): sfx_at(jet(1.6) * 0.5, t0 + 1.0 + j * 0.8, -24)
        elif sh_['sec'] == 13:
            sfx_at(ship_bed(d), t0, -24); sfx_at(explosion(), t0 + 1.2, -8); sfx_at(braam(3.0, 33, 0.8), t0 + 1.25, -12)
        else:
            sfx_at(rumble(d + 0.5), t0 - 0.2, -16); sfx_at(jet(min(d, 3.0)) * 0.5, t0 + 0.3, -24); sfx_at(braam(3.0, 36, 0.7), t0 + 0.2, -12)
    if sc == 'snap':
        ts = min(0.7, d * 0.4)
        sfx_at(snap_big(), t0 + ts, -3); sfx_at(braam(3.2, 33, 1.0), t0 + ts + 0.05, -8)
    if sc == 'dust':
        for j in range(4): sfx_at(ash(2.2), t0 + 0.3 + j * 0.45, -20)
        sfx_at(lpf(noise(int((d + 0.4) * SR)), 200) * adsr(int((d + 0.4) * SR), 0.5, 0.8), t0, -26)
    if sc == 'planet':
        sfx_at(whoosh(0.5, 300, 3000), t0, -16)
        if k == 'dead': sfx_at(wind(d + 0.4), t0, -18); sfx_at(braam(3.0, 33, 0.6), t0 + 0.6, -14)
        else:
            for j in range(4): sfx_at(tick(), t0 + 0.5 + j * 0.3, -18)
            sfx_at(ping(), t0 + 1.8, -16)
    if sc == 'map': sfx_at(whoosh(0.5, 300, 3000), t0, -16); sfx_at(ping(), t0 + 0.6, -16); sfx_at(jet(min(d, 3.0)) * 0.6, t0 + 1.0, -24); sfx_at(ping(), t0 + d - 0.6, -16)
    if sc == 'knife': sfx_at(clink(), t0 + 0.4, -12); sfx_at(twang(), t0 + 0.8, -18); sfx_at(sparkle(1.0), t0 + 1.4, -20)
    if sc == 'stones':
        if k == 'six': sfx_at(braam(3.0, 38, 0.8), t0 + 0.1, -10); sfx_at(sparkle(2.0), t0 + 0.2, -14)
        elif k == 'names':
            w = [x for x in (sh_.get('w') or []) if x[1].strip()]
            for j, (rel, tok) in enumerate(w[:6]): sfx_at(ding(84 + 2 * j, 91 + 2 * j), t0 + rel, -18)
        else: sfx_at(chimes_rise(min(d, 3.0)), t0 + 0.2, -16); sfx_at(stone_hum(d, 82) * 0.6, t0, -24)
    if sc == 'forge':
        for j in range(3): sfx_at(add(clank(), thud(70, 0.15)), t0 + 0.5 + j * 0.9, -10 - j * 2)
        sfx_at(sizzle(min(d, 3.0)), t0 + 0.6, -20); sfx_at(rumble(d), t0, -20)
    if sc == 'stone':
        sfx_at(stone_hum(d + 0.3, STONE_F.get(k, 110)), t0, -18); sfx_at(whoosh(0.4, 500, 4000), t0 - 0.05, -16)
        if k == 'mind' and 'жой' in sh_['text']:
            sfx_at(glass(), t0 + 1.2, -10); sfx_at(sparkle(1.6), t0 + 1.3, -16)
        else:
            fly0 = d * 0.55
            sfx_at(whoosh(0.5, 400, 5000), t0 + fly0, -16); sfx_at(add(clink(), thud(80, 0.12)), t0 + fly0 + 0.6, -10)
            sfx_at(ding(86, 93), t0 + fly0 + 0.62, -14)
        if k == 'power': sfx_at(impact(0.8), t0 + 0.05, -10)
        if k == 'time': sfx_at(ticktock(min(d, 3.0)), t0, -18)
    if sc == 'fight':
        if k == 'hulk':
            sfx_at(steps(0.9, 4, True), t0, -18); sfx_at(hroar(1.0), t0 + 0.1, -14)
            sfx_at(punch(), t0 + 0.9, -4); sfx_at(impact(1.2), t0 + 0.9, -8); sfx_at(thud(55, 0.3), t0 + 2.1, -10)
        elif k == 'heroes':
            for j in range(3): sfx_at(beam_hum(0.8) * 0.8, t0 + 0.4 + j * 1.0, -18); sfx_at(punch(), t0 + 0.9 + j * 1.0, -12)
        else:
            sfx_at(cheer(min(d + 0.3, 6.0), (500, 900), (90, 200), 60, False), t0, -16)
            for j in range(3): sfx_at(explosion()[:int(1.5 * SR)] * 0.6, t0 + 0.4 + j * 1.1, -14)
    if sc == 'axe':
        if sh_['sec'] == 19:
            sfx_at(whoosh(1.0, 200, 2000), t0 + 0.2, -16); sfx_at(thunder(3.0), t0 + 1.2, -10)
        else:
            hit_ = d * 0.55
            sfx_at(thunder(3.5), t0, -12); sfx_at(whoosh(0.8, 300, 4000, True), t0 + hit_ - 0.6, -12)
            sfx_at(impact(1.2), t0 + hit_, -6); sfx_at(braam(3.0, 36, 0.8), t0 + hit_ + 0.05, -10)
    if sc == 'fall':
        sfx_at(whoosh(d, 2000, 300), t0, -14); sfx_at(wind(d + 0.5), t0, -16); sfx_at(braam(3.0, 33, 0.5), t0 + d * 0.6, -14)
    if sc == 'soul':
        sfx_at(chimes_rise(min(d, 3.0)), t0 + 0.1, -16); sfx_at(stone_hum(d + 0.3, 131) * 0.6, t0, -24)
        if not k: sfx_at(splash() * 0.4, t0 + 0.1, -22)
    if sc == 'xandar' and k == 'fleet': sfx_at(jet(d) * 0.6, t0, -18); sfx_at(explosion()[:int(1.5 * SR)], t0 + d * 0.6, -16)
    if sc == 'xandar' and 'smoke' in fl: sfx_at(crash_metal() * 0.5, t0 + 1.0, -18); sfx_at(rumble(d), t0, -14)
    if sc == 'knowhere' and i == 94: sfx_at(add(clink(), thud(90, 0.1)), t0 + 1.6, -14)
    if sc == 'vormir' and i == 99: sfx_at(braam(3.0, 33, 0.5), t0 + 0.4, -16)
    if sc == 'hero' and i == 124: sfx_at(impact(1.0), t0 + 0.2, -10); sfx_at(thud(50, 0.3), t0 + 0.25, -10)
    if sc == 'garden' and i == 139: sfx_at(steps(2.0, 2.2), t0 + 0.4, -20)
    if sc == 'endcard' and i == 153:
        sfx_at(whoosh(0.5, 300, 5000), t0 - 0.15, -14); sfx_at(braam(3.0, 38, 0.7), t0 + 0.05, -8); sfx_at(sparkle(1.0), t0 + 3.2, -18)
# CTA: «ұнайды», «жазылу», қоңырау
c0 = secs[tl['cfg']['cta']]['off']
sfx_at(pop(), c0 + 0.35, -14); sfx_at(click(), c0 + 1.5, -10); sfx_at(ding(86, 93), c0 + 1.6, -14)
# тарау карточкалары
for (a, b, n, ti) in CHAPTERS:
    sfx_at(whoosh(0.7, 300, 3500, True), a - 0.15, -12); sfx_at(braam(3.0, 38), a + 0.2, -5)
    sfx_at(lpf(noise(int(2.6 * SR)), 90) * adsr(int(2.6 * SR), 0.3, 0.6), a, -20)
    sfx_at(riser(1.0), b - 1.0, -18)
def riser_to(t_hit, d, gdb=-10): sfx_at(riser(d), t_hit - d, gdb)
riser_to(shots[5]['t0'] + 0.7, 1.6, -10)
riser_to(shots[126]['t0'] + 0.7, 2.4, -9)
riser_to(shots[86]['t0'] + 0.9, 1.2, -13)
riser_to(shots[123]['t0'] + 1.0, 1.4, -13)
sfx_at(braam(3.0, 33, 0.8), shots[11]['t0'] + 0.2, -10)   # «Танос»
sfx_at(braam(3.0, 33, 0.7), shots[34]['t0'] + 0.3, -14)   # өлі Титан
