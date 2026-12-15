# ----------------------------- Molodoy дыбыстары -----------------------------
def waves(d):
    L = int(d * SR); t = tt(L)
    sw = ((0.55 + 0.45 * np.sin(2 * np.pi * t / 5.5)) ** 2).astype(f32)
    return (lpf(noise(L), 900) * sw * 1.6 + hpf(noise(L), 3000) * sw * 0.15) * adsr(L, 0.3, 0.3)
def keys_bed(d, rate=6):
    """Пернетақта мен тышқан шертулері (жаттығу/LAN)."""
    out = np.zeros(int((d + 0.2) * SR), f32); tq = 0.0
    while tq < d:
        put(out, add(click(), tick() * 0.4), tq, rng.uniform(0.3, 1.0)); tq += rng.exponential(1 / rate)
    return out
def awp():
    """Снайпер атысы: жарылыс + саб + ұзын эхо + гильза."""
    out = np.zeros(int(2.4 * SR), f32)
    put(out, gunshot(), 0, 1.0); put(out, thud(55, 0.25), 0, 1.4)
    put(out, lpf(noise(int(2.0 * SR)), 1200) * ex(int(2.0 * SR), 0.45) * 0.35, 0.03)
    put(out, add(clink(), tick()), 0.55, 0.25); put(out, clink() * 0.5, 0.75, 0.15)
    return out
def bolt():
    out = np.zeros(int(0.5 * SR), f32); put(out, clank()[:int(0.12 * SR)], 0, 0.6); put(out, clank()[:int(0.1 * SR)], 0.22, 0.5); return out
def shutter():
    out = np.zeros(int(0.4 * SR), f32); put(out, click(), 0, 1.0); put(out, snip(), 0.06, 0.6); put(out, click(), 0.12, 0.7); return out
def notif():
    out = np.zeros(int(1.4 * SR), f32); put(out, vibrate(0.5, 0.2, 0.1), 0, 0.5); put(out, ding(84, 91), 0.1, 0.8); return out
SHOTS = {2: [1.5], 22: [4.6], 29: [2.6, 4.2], 30: [1.4], 51: [1.2, 2.2], 117: [1.1, 1.7]}
# --- фондық «төсеніштер»
for sh_ in shots:
    t0, t1, sc = sh_['t0'], sh_['t1'], sh_['scene']; d = t1 - t0 + 0.4; fl = sh_['flags']; i = sh_['i']
    hero = sc == 'hero'
    loc = (sh_.get('bgLoc') or ('arena' if i in (121, 123, 125) else '')) if hero else sc
    g = -4 if hero else 0
    if loc == 'semey': sfx_at(wind(d), t0 - 0.2, -24 + g)
    if loc == 'home' and 'snow' in fl: sfx_at(wind(d) * 0.5, t0 - 0.2, -30 + g)
    if loc == 'home' and 'laptop' in fl: sfx_at(keys_bed(d, 5), t0, -29 + g)
    if loc in ('club', 'lan', 'room'): sfx_at(keys_bed(d, 9 if loc != 'room' else 6), t0, -27 + g)
    if loc in ('club', 'lan') and not hero: sfx_at(murmur(d, 14, (120, 240)), t0, -29)
    if loc in ('arena', 'stage'): sfx_at(cheer(min(d + 0.3, 7), (650, 1100), (120, 260), 60, False), t0 - 0.1, -24 + g)
    if loc == 'airport': sfx_at(murmur(d, 30, (130, 300)), t0 - 0.1, -24 + g)
    if loc == 'brazil': sfx_at(waves(d) + birds(d) * 0.3, t0 - 0.2, -25 + g)
    if loc == 'belgrade': sfx_at(city_bed(d) * 0.6 + birds(d) * 0.4, t0 - 0.2, -27 + g)
    if loc in ('astana', 'car'): sfx_at(city_bed(d) * 0.7 + wind(d) * 0.3, t0 - 0.2, -27 + g)
# --- кадр оқиғалары
for sh_ in shots:
    t0, t1, sc = sh_['t0'], sh_['t1'], sh_['scene']; d = t1 - t0
    args = sh_['args'] or []; fl = sh_['flags']; tags = sh_['sfx']; i = sh_['i']
    ch = sh_['chars']; p = sh_['pop'] or ''
    if p and sc == 'hero': sfx_at(whoosh(0.35, 500, 4000), t0 - 0.05, -18); sfx_at(braam(2.5, 38, 0.6), t0 + 0.12, -12)
    if 'whoosh' in tags: sfx_at(whoosh(0.4, 400, 4000), t0 - 0.1, -16)
    if sc == 'title':
        sfx_at(riser(0.55), t0, -16); sfx_at(braam(3.0, 38, 1.0), t0 + 0.55, -4); sfx_at(cheer(2.6, (650, 1100), (130, 280), 80, True), t0 + 0.6, -16)
    if sc == 'black': type_clicks(sh_, args[0] if args else '')
    if sc == 'scope':
        sfx_at(whoosh(0.3, 2000, 600), t0 - 0.05, -18); sfx_at(click(), t0 + 0.3, -16)
        sfx_at(lpf(noise(int((d + 0.3) * SR)), 200) * 0.6, t0, -30)
        for q in SHOTS.get(i, [d * 0.55]):
            sfx_at(awp(), t0 + q, -3); sfx_at(bolt(), t0 + q + 0.45, -16); sfx_at(ding(91, 96), t0 + q + 0.2, -20)
        if 'clutch' in fl: heart_seq(t0, d, 0.5, 0.4, -12)
    if sc == 'hero' and 'heart' in fl: heart_seq(t0, d, 0.8, 0.5, -8)
    if sc == 'score':
        sfx_at(whoosh(0.4, 600, 4500), t0 - 0.1, -16)
        if 'win' in fl:
            sfx_at(braam(3.2, 38, 1.0), t0 + 0.05, -3); sfx_at(explosion()[:int(2.0 * SR)] * 0.5, t0 + 0.05, -10)
            sfx_at(cheer(min(d + 1.0, 6.5), (650, 1150), (130, 300), 110, True), t0 + 0.1, -6); sfx_at(sparkle(1.5), t0 + 0.6, -16)
        elif 'lose' in fl:
            sfx_at(braam(3.0, 33, 0.6), t0 + 0.2, -10); sfx_at(gasp(), t0 + 0.3, -16)
        elif 'practice' in fl:
            sfx_at(blips(d, 3), t0, -26)
            for k in range(4): sfx_at(awp()[:int(0.5 * SR)], t0 + 0.8 + k * 0.7, -22)
        else:
            sfx_at(beep(880, 0.15), t0 + 0.5, -20); sfx_at(cheer(min(d, 4.0), (650, 1100), (130, 280), 70, False), t0 + 0.4, -16)
    if sc == 'rating':
        sfx_at(whoosh(0.4, 500, 4000), t0 - 0.1, -16)
        if 'top' in fl:
            for j in range(7): sfx_at(tick(), t0 + 0.15 + j * 0.22, -16)
            sfx_at(ding(86, 93), t0 + 1.6, -12); sfx_at(braam(2.6, 38, 0.6), t0 + 2.4, -12)
        elif 'mvp' in fl:
            sfx_at(sparkle(1.4), t0 + 0.4, -14); sfx_at(ding(88, 95), t0 + 0.7, -12); sfx_at(cheer(min(d, 4.0), (650, 1100), (130, 280), 70, True), t0 + 0.5, -16)
        else:
            for j in range(5): sfx_at(tick(), t0 + 0.3 + j * 0.18, -18)
            sfx_at(ding(84, 88), t0 + 1.5, -16)
    if sc == 'trophy':
        sfx_at(braam(3.0, 38, 0.9), t0, -6); sfx_at(sparkle(1.6), t0 + 0.3, -12); sfx_at(cheer(min(d + 0.5, 5.0), (650, 1150), (130, 300), 100, True), t0, -10)
    if sc == 'phone':
        sfx_at(whoosh(0.35, 800, 4000), t0 - 0.05, -18); sfx_at(notif(), t0 + 0.5, -10)
        if 'repost' in fl:
            for k in range(6): sfx_at(pop(), t0 + 1.0 + k * 0.25, -20)
    if sc == 'photo': sfx_at(shutter(), t0 + 0.2, -10); sfx_at(hpf(noise(int(0.3 * SR)), 3000) * ex(int(0.3 * SR), 0.05), t0 + 0.22, -18)
    if sc == 'mouse': sfx_at(sparkle(1.2), t0 + 0.2, -14); sfx_at(click(), t0 + 1.2, -12); sfx_at(click(), t0 + 1.4, -14)
    if sc == 'map': sfx_at(whoosh(0.5, 300, 3000), t0, -16); sfx_at(ping(), t0 + 0.6, -16); sfx_at(jet(min(d, 3.0)) * 0.6, t0 + 1.0, -24); sfx_at(ping(), t0 + d - 0.6, -16)
    if sc == 'plane': sfx_at(jet(d + 0.4), t0 - 0.2, -12)
    if sc == 'airport' and 'flag' in fl and not ch: sfx_at(cheer(min(d + 0.4, 5.0), (650, 1150), (140, 320), 90, True), t0 + 0.2, -12)
    if sc == 'car':
        if 'keys' in fl: sfx_at(jingle_keys(), t0 + 0.4, -10); sfx_at(sparkle(1.0), t0 + 0.9, -16)
        else:
            sfx_at(cape(1.0), t0 + 0.8, -10); sfx_at(whoosh(1.0, 300, 3000), t0 + 0.8, -14); sfx_at(sparkle(1.4), t0 + 1.7, -12)
            sfx_at(cheer(min(d, 3.5), (650, 1100), (130, 280), 70, True), t0 + 2.0, -14)
    if sc == 'stage' and i == 98: sfx_at(murmur(d, 30, (110, 220)), t0, -20)
    if sc == 'stage' and i == 114: sfx_at(cheer(min(d, 4.0), (650, 1100), (130, 280), 90, True), t0 + 0.2, -12)
    if sc == 'lan' and any(c[2] == 'up' for c in ch): sfx_at(cheer(min(d, 3.0), (650, 1100), (140, 300), 30, True), t0 + 0.3, -14)
    if sc == 'airport' and any(c[2] == 'up' for c in ch): sfx_at(cheer(min(d, 3.5), (650, 1100), (140, 300), 60, True), t0 + 0.2, -12)
    if sc == 'arena' and i == 1: sfx_at(braam(3.0, 38, 0.7), t0 + 0.2, -10)
    if sc == 'home' and i == 24: sfx_at(thud(80, 0.12), t0 + 0.5, -18)
    if sc == 'home' and i == 44: sfx_at(steps(1.4, 2.5), t0 + 0.5, -20)
    if sc == 'endcard' and i == 141:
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
riser_to(shots[4]['t0'], 1.6, -10)
riser_to(shots[119]['t0'], 2.2, -9)
riser_to(shots[72]['t0'] + 0.1, 1.4, -13)
sfx_at(braam(3.0, 38, 0.8), shots[39]['t0'] + 0.5, -12)   # DMS шақыруы
sfx_at(braam(3.0, 38, 0.8), shots[58]['t0'] + 0.3, -12)   # FURIA
sfx_at(braam(3.0, 33, 0.7), shots[112]['t0'] + 0.2, -12)  # NAVI
