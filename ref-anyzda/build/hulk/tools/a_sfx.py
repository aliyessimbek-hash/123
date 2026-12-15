

# ----------------------------- звуки Халка -----------------------------
def add(*xs):
    L = max(len(x) for x in xs); out = np.zeros(L, f32)
    for x in xs: out[:len(x)] += x
    return out


def hroar(d=2.0, f0=72, dark=1.0):
    """Рёв: пила с «дрожащим» тоном через форманты «а-а» + хрип (AM 35–55 Гц) + саб + сатурация."""
    L = int(d * SR); t = tt(L); u = t / d
    f = f0 * (0.85 + 0.35 * np.sin(np.pi * np.minimum(1, u * 1.3)) ** 0.7) * (1 + 0.03 * lpf(noise(L), 12) * 8)
    ph = np.cumsum(f) / SR
    src = saw(1, ph) + 0.6 * saw(1, ph * 1.006) + 0.4 * saw(1, ph * 0.5)
    rasp = 0.55 + 0.45 * np.sin(2 * np.pi * np.cumsum(35 + 20 * u) / SR) * (0.6 + 0.4 * np.abs(lpf(noise(L), 40)) * 6)
    x = src * rasp.astype(f32)
    x = bpf(x, 500 * dark, 900 * dark) * 1.3 + bpf(x, 1000 * dark, 1500 * dark) * 0.8 + bpf(x, 2300, 3200) * 0.25 + lpf(x, 220) * 0.8
    x = x + bpf(noise(L), 600, 2600) * rasp.astype(f32) * 0.35
    x = np.tanh(2.2 * x).astype(f32)
    sub = (np.sin(2 * np.pi * np.cumsum(f * 0.5) / SR) * 0.5).astype(f32)
    return ((x + sub) * adsr(L, 0.12, d * 0.45)).astype(f32)


def grunt(d=0.6, f0=95): return hroar(d, f0)


def rotor(d, rate=17.0, sputter=False):
    L = int(d * SR); t = tt(L)
    ph = (t * rate) % 1.0
    pulse = np.exp(-ph / 0.18)
    if sputter: pulse *= (0.5 + 0.5 * (np.sin(2 * np.pi * 1.7 * t) > -0.3))
    x = lpf(noise(L), 700) * pulse.astype(f32) * 1.4 + (np.sin(2 * np.pi * 60 * t) * 0.3).astype(f32) + hpf(noise(L), 3000) * 0.08
    x += (saw(410, t) * 0.04).astype(f32)                                       # турбина
    return (x * adsr(L, 0.3, 0.3)).astype(f32)


def cannon():
    out = np.zeros(int(2.6 * SR), f32)
    put(out, explosion()[:int(2.4 * SR)] * adsr(int(2.4 * SR), 0.001, 1.2), 0, 0.9); put(out, thud(45, 0.3), 0, 1.4)
    put(out, hpf(noise(int(0.08 * SR)), 1500) * ex(int(0.08 * SR), 0.01), 0, 2.0)
    return out


def ricochet():
    L = int(0.9 * SR); t = tt(L); f = 2600 * np.exp(-t * 2.2) + 700
    x = (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.35)).astype(f32) * 0.6
    out = np.zeros(int(1.2 * SR), f32); put(out, crash_metal()[:int(0.6 * SR)] * adsr(int(0.6 * SR), 0.001, 0.3), 0, 0.8)
    put(out, thud(70, 0.15), 0, 1.2); put(out, x, 0.04)
    return out


def rip(d=0.6):
    out = np.zeros(int(d * SR), f32); t0 = 0
    while t0 < d - 0.05:
        l = int(rng.uniform(0.02, 0.05) * SR); put(out, bpf(noise(l), 1200, 6000) * adsr(l, 0.003, 0.01), t0, rng.uniform(0.5, 1)); t0 += rng.uniform(0.01, 0.04)
    return out * adsr(len(out), 0.05, 0.1)


def impact(big=1.0):
    """Удар кулаком о землю: саб-тук + взрыв + брам + обломки."""
    out = np.zeros(int(4.0 * SR), f32)
    put(out, thud(40, 0.5), 0, 2.0); put(out, explosion()[:int(3.5 * SR)], 0.01, 0.7 * big)
    put(out, braam(3.5, 26, big), 0.0, 0.8); put(out, rumble(2.5, 0.01, 2.0), 0.05, 0.5)
    return out


def stomp():
    out = np.zeros(int(0.8 * SR), f32); put(out, thud(42, 0.35), 0, 1.5); put(out, lpf(noise(int(0.6 * SR)), 300) * ex(int(0.6 * SR), 0.08), 0); return out


def static(d):
    L = int(d * SR); t = tt(L)
    return (hpf(noise(L), 1500) * 0.35 + (np.sin(2 * np.pi * 60 * t) * 0.15).astype(f32) + bpf(noise(L), 900, 3000) * (np.sin(2 * np.pi * 0.8 * t) > 0.9).astype(f32) * 0.6) * adsr(L, 0.05, 0.1)


def paper():
    L = int(0.35 * SR)
    return att(bpf(noise(L), 600, 5000) * ex(L, 0.05) * 1.2 + thud(140, 0.03)[:L] * 0.6, 0.001)


def tinnitus(d):
    L = int(d * SR); t = tt(L)
    return (np.sin(2 * np.pi * 3900 * t) * adsr(L, 0.6, d * 0.6)).astype(f32)


def truck_horn(d=1.2):
    L = int(d * SR); t = tt(L)
    x = sum(saw(f, t) for f in (155, 196, 233))
    return (lpf(x.astype(f32), 1800) * adsr(L, 0.02, 0.15)).astype(f32)


def car_alarm(d):
    L = int(d * SR); t = tt(L); f = np.where((t * 2.5) % 1 < 0.5, 1100, 850)
    return (lpf(np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)).astype(f32), 2500) * adsr(L, 0.05, 0.3)).astype(f32)


def mind_drone(d):
    L = int(d * SR); t = tt(L)
    x = np.sin(2 * np.pi * 49 * t) + 0.6 * np.sin(2 * np.pi * 73.5 * t + 0.4 * np.sin(2 * np.pi * 0.3 * t)) + 0.2 * np.sin(2 * np.pi * 1176 * t) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.5 * t))
    return (x.astype(f32) * adsr(L, 0.6, 0.6)).astype(f32)


def type_clicks(sh_, txt):
    """Печатная машинка синхронно с UI.black: буква k появляется в lt = 0.1 + k/len·dur."""
    n = len(txt); dur = min(1.6, max(0.6, n * 0.045)); t0 = sh_['t0']
    for k, chx in enumerate(txt):
        if chx in ' .…': continue
        sfx_at(add(tick(), click() * 0.5), t0 + 0.1 + k / n * dur, -22 + rng.uniform(-2, 2))


def heart_seq(t0, d, start=0.85, end=0.42, g=-6):
    tq, k = t0 + 0.3, 0
    while tq < t0 + d - 0.2:
        u = (tq - t0) / max(d, 0.1); sfx_at(heartbeat(), tq, g - (0 if k == 0 else 3)); tq += lerp_(start, end, u); k += 1


def lerp_(a, b, u): return a + (b - a) * min(1, max(0, u))


# --- фоновые «подложки» по локациям (тихо)
for sh_ in shots:
    t0, t1, sc = sh_['t0'], sh_['t1'], sh_['scene']; d = t1 - t0 + 0.4; fl = sh_['flags']
    hero = sc == 'hero'
    loc = (sh_.get('bgLoc') or sh_.get('prevLoc')) if hero else sc
    if 'mindbg' in fl: loc = 'mind'
    night = 'night' in fl or 'dusk' in fl
    g = -4 if hero else 0
    if 'rain' in fl: sfx_at(rain_bed(d), t0 - 0.2, -22 + g)
    if loc in ('desert', 'canyon', 'road'): sfx_at(wind(d), t0 - 0.2, -23 + g)
    if loc in ('desert', 'base', 'home') and night and 'rain' not in fl: sfx_at(crickets(d), t0, -28 + g)
    if loc in ('base', 'bunker', 'lab') and not night: sfx_at(machine(d) * 0.5 + blips(d, 1.5) * 0.4, t0 - 0.2, -30 + g)
    if loc in ('lab',) and night: sfx_at(machine(d) * 0.4, t0 - 0.2, -31 + g)
    if loc == 'hosp': sfx_at(monitor(d), t0, -27 + g)
    if loc == 'cell': sfx_at(drips(d, 1.0) + lpf(noise(int(d * SR)), 100) * 0.8, t0 - 0.2, -27 + g)
    if loc == 'city': sfx_at(city_bed(d) + crackle(d) * 0.6, t0 - 0.2, -25 + g)
    if loc == 'city' and sh_['i'] % 3 == 0: sfx_at(siren(min(d, 3.5)), t0 + 0.2, -31)
    if loc == 'roof': sfx_at(wind(d) * 0.6 + city_bed(d) * 0.5, t0 - 0.2, -27 + g)
    if loc == 'school' and not hero and d > 1.8 and 'fair' not in fl: sfx_at(murmur(d, 22, (160, 300)), t0, -28)
    if loc == 'school' and 'fair' in fl and not hero: sfx_at(murmur(d, 26, (150, 300)), t0, -28)
    if loc == 'diner' and not hero: sfx_at(murmur(d, 12, (110, 220)) + drips(d, 1.5) * 0.3, t0, -29)
    if loc == 'arena': sfx_at(cheer(min(d + 0.3, 6), (650, 1100), (120, 260), 60, False), t0 - 0.1, -24 + g)
    if loc == 'mind': sfx_at(mind_drone(d), t0 - 0.2, -25 + g)
    if loc == 'park' and not hero: sfx_at(birds(d) * 0.6 + wind(d) * 0.3, t0 - 0.2, -27)
    if loc == 'park' and hero: sfx_at(birds(d) * 0.5, t0 - 0.2, -31)

# --- события по кадрам
for sh_ in shots:
    t0, t1, sc = sh_['t0'], sh_['t1'], sh_['scene']; d = t1 - t0
    args = sh_['args'] or []; a0 = args[0] if args else ''; fl = sh_['flags']; tags = sh_['sfx']; i = sh_['i']
    kinds = set(args) | set(fl)
    ch = sh_['chars']; code = ch[0][0] if ch else ''; expr = ch[0][1] if ch else ''
    p = sh_['pop'] or ''
    if p and sc == 'hero': sfx_at(whoosh(0.35, 500, 4000), t0 - 0.05, -18); sfx_at(braam(2.5, 38, 0.6), t0 + 0.12, -12)

    if sc == 'title':
        sfx_at(riser(0.55), t0 + 0.0, -16); sfx_at(impact(1.0), t0 + 0.55, -3); sfx_at(hroar(2.2, 68), t0 + 0.75, -10)
        sfx_at(rip(0.5), t0 + 0.6, -20)
    if sc == 'black':
        type_clicks(sh_, a0)
        sfx_at(lpf(noise(int(d * SR)), 80) * adsr(int(d * SR), 0.3, 0.4), t0, -30)
    if sc == 'hero':
        if 'heart' in fl:
            heart_seq(t0, d + 0.3, 0.8, 0.38, -6)
        if 'shake' in fl: sfx_at(rumble(d + 0.4, 0.2, 1.0), t0, -12); sfx_at(thud(55, 0.3), t0 + 0.05, -10)
        if 'flash' in fl: sfx_at(impact(0.8), t0, -6); sfx_at(hroar(1.6, 80), t0 + 0.1, -9)
        if code == 'g' and expr == 'angry' and 'heart' not in fl: sfx_at(grunt(0.9, 85), t0 + 0.25, -16)
        if code == 'r' and 'glow' in fl:
            sfx_at(rumble(d + 0.4, 1.2, 1.2), t0, -10); sfx_at(hroar(2.4, 58, 0.85), t0 + d * 0.45, -9); sfx_at(braam(3.2, 26), t0 + d * 0.45, -8)
        if code == 'r' and 'heart' in fl: sfx_at(tinnitus(d), t0, -34)
        if 'fire' in fl: sfx_at(crackle(d) * 0.7, t0, -24)
    if sc == 'morph':
        kind = next((k for k in ('eyes', 'merge', 'back', 'villain', 'grow') if k in kinds), 'grow')
        if kind == 'eyes':
            sfx_at(riser(1.4), t0 + 0.05, -14); sfx_at(heartbeat(), t0 + 0.35, -6); sfx_at(heartbeat(), t0 + 0.9, -7)
            sfx_at(braam(2.4, 38, 0.8), t0 + 1.45, -8); sfx_at(grunt(0.8, 90), t0 + 1.5, -14)
        elif kind == 'merge':
            sfx_at(chimes_rise(1.0), t0 + 0.1, -18); sfx_at(sparkle(1.2), t0 + 1.0, -16); sfx_at(braam(3.0, 50, 0.4), t0 + 1.05, -14)
        elif kind == 'back':
            sfx_at(whoosh(min(d * 0.7, 3.0), 2500, 200), t0 + 0.3, -18); heart_seq(t0 + 0.4, min(d, 5.0), 0.5, 1.1, -10)
            sfx_at(sparkle(1.4), t0 + 0.8, -22)
        else:
            dd = min(d * 0.7, 2.2); fT = 0.25 + (dd - 0.25) * 0.5
            sfx_at(rumble(dd + 0.6, dd * 0.8, 0.8), t0 + 0.2, -9); sfx_at(rip(0.7), t0 + 0.25 + dd * 0.4, -14)
            sfx_at(bone(), t0 + 0.3 + dd * 0.25, -14)
            sfx_at(hroar(max(1.6, d - fT), 60 if kind == 'villain' else 72, 0.85 if kind == 'villain' else 1.0), t0 + fT, -4)
            sfx_at(braam(3.0, 26 if kind == 'villain' else 38), t0 + fT, -6)
            if kind == 'villain': sfx_at(add(crash_metal()[:int(0.8 * SR)] * 0.6, bone()), t0 + fT + 0.1, -12)
    if sc == 'tank':
        if 'lift' in kinds:
            sfx_at(creak(1.6), t0 + 0.2, -13); sfx_at(clank(), t0 + 0.1, -14); sfx_at(grunt(1.0, 80), t0 + 0.3, -9)
            sfx_at(engine(d, False) * 0.5, t0, -22); sfx_at(steps(min(d, 2.0), 3, True), t0 + 0.4, -22)
        else:
            sfx_at(engine(d + 0.3, False), t0 - 0.2, -20)
            sfx_at(cannon(), t0 + 0.25, -3); sfx_at(ricochet(), t0 + 0.62, -6); sfx_at(whoosh(0.5, 3000, 600), t0 + 0.65, -14)
            sfx_at(grunt(0.7, 95), t0 + 0.8, -15)
    if sc == 'jump':
        sfx_at(rumble(0.6, 0.4, 0.2), t0, -12); sfx_at(stomp(), t0 + 0.45, -3); sfx_at(explosion()[:int(1.5 * SR)] * adsr(int(1.5 * SR), 0.001, 0.8), t0 + 0.45, -9)
        sfx_at(whoosh(min(1.6, d - 0.5), 200, 3500, True), t0 + 0.5, -9); sfx_at(wind(max(0.5, d - 0.6)), t0 + 0.7, -16)
    if sc == 'smash':
        sfx_at(whoosh(0.45, 3500, 300), t0 + 0.05, -10); sfx_at(impact(1.0), t0 + 0.5, -2)
        sfx_at(scratch(1.0) * 0.6, t0 + 0.9, -22)
        if 'arena' in kinds: sfx_at(cheer(min(d, 3.0), (650, 1100), (150, 300), 60, True), t0 + 0.8, -14)
        if 'city' in kinds: sfx_at(car_alarm(min(2.5, d)), t0 + 1.0, -26); sfx_at(glass(), t0 + 0.6, -16)
    if sc == 'heli':
        kind = 'crash' if 'crash' in kinds else 'rocket' if 'rocket' in kinds else 'plain'
        if kind == 'crash':
            sfx_at(rotor(d + 0.3, 14, True), t0, -12); sfx_at(alarm(d), t0, -22); sfx_at(whoosh(d, 2200, 300), t0, -14)
            sfx_at(siren(d) * 0.5, t0, -26)
        else:
            sfx_at(rotor(d + 0.4, 17 if sh_['sec'] == 1 else 19), t0 - 0.2, -13)
            if sh_['sec'] == 1: sfx_at(engine(d, False), t0, -20)
            if kind == 'rocket':
                sfx_at(whoosh(0.8, 400, 4000), t0 + 0.3, -9); sfx_at(hiss(0.8), t0 + 0.3, -14)
                sfx_at(clank(), t0 + 1.0, -8); sfx_at(braam(2.0, 38, 0.6), t0 + 1.0, -10); sfx_at(grunt(0.7, 90), t0 + 1.1, -14)
            elif sh_['sec'] == 13:
                sfx_at(whoosh(0.7, 500, 3500), t0 + 0.4, -8); sfx_at(crash_metal(), t0 + 1.0, -9); sfx_at(thud(60, 0.3), t0 + 1.0, -10)
    if sc == 'count':
        W8 = sh_.get('w', [])
        for w in W8:
            wl = w[1].lower()
            if wl.startswith('он') or wl.startswith('тоғыз') or wl.startswith('сегіз'): sfx_at(beep(880, 0.25), t0 + w[0], -15); sfx_at(thud(70, 0.1), t0 + w[0], -14)
        sfx_at(alarm(d), t0, -24); sfx_at(ticktock(d, 0.5), t0, -20)
    if sc == 'gamma':
        if 'wave' in kinds:
            sfx_at(beam_hum(d + 0.3), t0, -11); sfx_at(sizzle(d), t0, -18); heart_seq(t0, d, 0.5, 0.35, -10)
            sfx_at(whoosh(1.5, 300, 2500, True), t0 + 0.3, -16)
        else:
            sfx_at(beep(1200, 0.15), t0, -20)
            sfx_at(explosion(), t0 + 0.2, 0); sfx_at(braam(3.5, 26), t0 + 0.2, -4); sfx_at(rumble(d, 0.01, 1.5), t0 + 0.25, -8)
            sfx_at(tinnitus(min(d, 2.0)), t0 + 0.4, -32)
    if sc == 'monitor':
        sfx_at(static(d + 0.2), t0, -24)
        if 'exile' in kinds: sfx_at(stomp(), t0 + 1.22, -6); sfx_at(braam(2.4, 38, 0.6), t0 + 1.22, -10)
        else: sfx_at(beep(1400, 0.08), t0 + 0.1, -20); sfx_at(grunt(0.8, 85) * 0.5, t0 + 1.0, -24)
    if sc == 'poster':
        for q in (0.15, 0.45, 0.75): sfx_at(paper(), t0 + q, -12)
        sfx_at(braam(2.0, 38, 0.5), t0 + 0.75, -13)
    if sc == 'map':
        for stem in ('аризона', 'невада', 'техас'):
            tw = word_t(sh_, stem)
            if tw: sfx_at(whoosh(0.4, 600, 3500), tw - 0.35, -16); sfx_at(add(thud(120, 0.06), click()), tw, -14)
    if sc == 'fall':
        sfx_at(wind(d + 0.3) * 1.5, t0, -12); sfx_at(whoosh(d, 400, 2500, True), t0, -14)
        if 'g' in kinds or code == 'g': sfx_at(hroar(max(1.2, d - 0.5), 75), t0 + 0.55, -6); sfx_at(braam(2.0, 38, 0.6), t0 + 0.6, -10)
        else: sfx_at(rotor(0.8), t0, -16)
    if sc == 'fight':
        kind = next((k for k in ('bus', 'hit', 'arena', 'champ') if k in kinds), 'hit')
        if kind == 'bus':
            sfx_at(grunt(0.6, 70), t0 + 0.05, -10); sfx_at(creak(0.6), t0, -16); sfx_at(whoosh(1.0, 300, 2500), t0 + 0.35, -7)
            sfx_at(glass(), t0 + 0.4, -18); sfx_at(gasp(), t0 + 0.6, -20)
        elif kind == 'hit':
            sfx_at(punch(), t0 + 0.24 - 0.16, -3); sfx_at(hit(0.6), t0 + 0.24, -10); sfx_at(crash_metal(), t0 + 0.59, -8)
            sfx_at(explosion()[:int(2.0 * SR)], t0 + 0.6, -10); sfx_at(glass(), t0 + 0.62, -16)
        elif kind == 'arena':
            sfx_at(punch(), t0 + 0.24 - 0.16, -4); sfx_at(hit(0.5), t0 + 0.24, -12); sfx_at(cheer(min(d, 3.0), (650, 1100), (150, 300), 60, True), t0 + 0.5, -12)
        else:
            tq = 0.52
            while tq < d: sfx_at(stomp(), t0 + tq, -9); tq += 1.047
            sfx_at(murmur(d, 40, (90, 170)), t0, -18); sfx_at(hroar(1.6, 55, 0.8), t0 + 0.9, -12)
            sfx_at(braam(2.4, 26), t0 + 1.2, -9)
    if sc == 'clap':
        sfx_at(whoosh(0.35, 800, 4000), t0 + 0.1, -12); sfx_at(impact(1.2), t0 + 0.42, -1); sfx_at(hpf(noise(int(0.1 * SR)), 1000) * ex(int(0.1 * SR), 0.02), t0 + 0.42, -6)
        sfx_at(whoosh(1.4, 3000, 300), t0 + 0.45, -8); sfx_at(glass(), t0 + 0.6, -12); sfx_at(glass(), t0 + 0.9, -16)
        sfx_at(car_alarm(min(d - 1.0, 3.0)), t0 + 1.3, -24)
    if sc == 'capsule':
        if 'crash' in kinds:
            I = min(1.3, d * 0.45)
            sfx_at(whoosh(I + 0.2, 3500, 300), t0, -8); sfx_at(explosion(), t0 + I, 0); sfx_at(impact(1.0), t0 + I, -5)
            sfx_at(crackle(max(0.5, d - I)), t0 + I + 0.3, -18)
        elif 'home' in kinds:
            sfx_at(whoosh(d, 300, 1500, True), t0, -16); sfx_at(sparkle(1.0), t0 + 0.4, -22)
        else:
            sfx_at(rumble(d + 0.3, 0.4, 1.0), t0, -8); sfx_at(jet(d + 0.3), t0, -12); sfx_at(whoosh(d, 200, 1800, True), t0 + 0.3, -16)
    if sc == 'memory':
        sfx_at(whoosh(1.2, 4000, 300), t0 - 0.3, -16); sfx_at(tinnitus(d), t0, -30); sfx_at(mind_drone(d), t0, -20)
        sfx_at(thud(80, 0.2), t0 + 0.8, -14); heart_seq(t0, d, 0.9, 0.6, -12)
    # локации
    if sc == 'lab' and 'smash' in tags:
        sfx_at(grunt(0.6, 80), t0 + 0.1, -10); sfx_at(punch(), t0 + 0.25, -4); sfx_at(explosion()[:int(2.5 * SR)], t0 + 0.4, -6)
        sfx_at(crash_metal(), t0 + 0.45, -10); sfx_at(alarm(max(1.0, d - 0.6)), t0 + 0.8, -22)
    if sc == 'cell' and 'smash' in tags:
        for q in (0.15, 0.75, 1.35):
            if q < d: sfx_at(add(clank(), thud(55, 0.3)), t0 + q, -6 - q * 2)
        sfx_at(grunt(1.0, 70) * 0.7, t0 + 0.3, -18)
    if sc == 'cell' and i == 72: sfx_at(creak(1.6), t0 + 0.4, -18)
    if sc == 'school' and 'boom' in tags:
        sfx_at(explosion()[:int(2.5 * SR)], t0 + 0.05, -6); sfx_at(alarm(d + 0.4), t0 + 0.3, -18); sfx_at(gasp(), t0 + 0.3, -16)
        sfx_at(steps(d, 8, True), t0 + 0.2, -18)
    if sc == 'school' and code == 'y' and any(c[2] == 'punch' for c in ch):
        sfx_at(thud(110, 0.06), t0 + 0.5, -10); sfx_at(paper(), t0 + 0.6, -12); sfx_at(paper(), t0 + 0.75, -14); sfx_at(laugh(1.6, (150, 260), 4), t0 + 0.9, -20)
    if sc == 'school' and code == 'y' and not any(c[2] == 'punch' for c in ch): sfx_at(laugh(1.8, (150, 260), 5), t0 + 0.5, -22)
    if sc == 'diner' and code == 'y' and any(c[2] == 'punch' for c in ch):
        sfx_at(thud(90, 0.1), t0 + 0.4, -10); sfx_at(clink(), t0 + 0.55, -14); sfx_at(glass(), t0 + 0.6, -18); sfx_at(murmur(1.5, 14), t0 + 0.8, -22)
    if sc == 'home' and code == 'a': sfx_at(thud(70, 0.15), t0 + 0.6, -12); sfx_at(thud(70, 0.15), t0 + 1.8, -14); sfx_at(clink(), t0 + 1.9, -20)
    if sc == 'hero' and code == 'a' and 'shake' in fl: sfx_at(glass(), t0 + 0.4, -20)
    if sc == 'desert' and 'jeep' in kinds: sfx_at(engine(d + 0.3), t0, -14)
    if sc == 'desert' and any(c[2] == 'run' for c in ch) and code == 'h': sfx_at(steps(d, 6, True), t0, -16); sfx_at(alarm(d) * 0.5, t0, -26)
    if sc == 'desert' and code == 'g' and 'dust' in kinds:
        tq = 0.2
        while tq < d: sfx_at(stomp(), t0 + tq, -10); tq += 0.62
    if sc == 'base' and 'night' in fl and any(c[0] == 's' and c[2] == 'run' for c in ch):
        sfx_at(siren(d) * 0.6, t0, -22); sfx_at(steps(d, 7, True), t0, -18)
        for k in range(5): sfx_at(gunshot()[:int(0.4 * SR)], t0 + 0.6 + k * 0.35, -18)
        sfx_at(grunt(0.9, 75), t0 + 1.0, -14)
    if sc == 'base' and any(c[0] == 's' and c[2] == 'point' for c in ch): sfx_at(clank()[:int(0.3 * SR)], t0 + 0.3, -16); sfx_at(clank()[:int(0.3 * SR)], t0 + 0.5, -17)
    if sc == 'base' and i in (109, 170): sfx_at(machine(d) * 0.6, t0, -26); sfx_at(beep(660, 0.3), t0 + 1.0, -24)
    if sc == 'canyon' and any(c[0] == 's' and c[2] == 'run' for c in ch): sfx_at(steps(d, 7, True), t0, -18); sfx_at(rotor(d) * 0.4, t0, -24)
    if sc == 'canyon' and code == 'g' and expr == 'angry' and len(ch) == 1: sfx_at(hroar(1.8, 70), t0 + 0.4, -8)
    if sc == 'road' and 'truck' in kinds:
        if any(c[2] == 'lift' for c in ch): sfx_at(screech(0.9), t0, -12); sfx_at(crash_metal(), t0 + 0.35, -8); sfx_at(thud(50, 0.3), t0 + 0.35, -6)
        else: sfx_at(truck_horn(1.4), t0 + 0.2, -10); sfx_at(engine(d + 0.3), t0, -12); sfx_at(screech(0.9), t0 + 1.2, -14)
    if sc == 'road' and code == 'h' and any(c[2] == 'run' for c in ch) and 'truck' not in kinds: sfx_at(steps(d, 5, True), t0, -20)
    if sc == 'city' and code == 'v' and 'smash' in tags:
        sfx_at(hroar(1.8, 58, 0.85), t0 + 0.2, -9); sfx_at(punch(), t0 + 1.0, -5); sfx_at(explosion()[:int(2.5 * SR)], t0 + 1.1, -7); sfx_at(car_alarm(min(3.0, d - 1.4)), t0 + 1.5, -24)
    if sc == 'city' and code == 'k' and any(c[2] == 'run' for c in ch): sfx_at(steps(d, 9, True), t0, -16); sfx_at(gasp(), t0 + 0.2, -16); sfx_at(murmur(d, 30, (160, 320)), t0, -20)
    if sc == 'city' and code == 'g' and any(c[2] == 'lift' for c in ch):
        sfx_at(grunt(0.8, 80), t0 + 0.2, -12)
        if len(ch) > 1 and ch[1][0] == 'r': sfx_at(crash_metal(), t0 + 0.02, -6); sfx_at(thud(50, 0.4), t0 + 0.02, -4); sfx_at(rotor(1.4, 10, True) * 0.6, t0, -18)
        else: sfx_at(creak(1.2), t0 + 0.2, -14); sfx_at(thud(55, 0.3), t0 + 0.05, -6); sfx_at(gasp(), t0 + 0.4, -18)
    if sc == 'city' and i == 132: sfx_at(thud(45, 0.4), t0 + 0.3, -10)
    if sc == 'city' and i == 133: sfx_at(murmur(d, 34, (120, 260)), t0, -19)
    if sc == 'roof' and code == 'j': sfx_at(steps(1.2, 3), t0 + 0.2, -22)
    if sc == 'arena' and any(c[2] == 'up' for c in ch): sfx_at(cheer(min(d, 4.0), (650, 1100), (130, 280), 80, True), t0 + 0.2, -12)
    if sc == 'arena' and len(ch) == 3 and all(c[0] == 'e' for c in ch): sfx_at(braam(2.6, 33, 0.7), t0 + 0.2, -10)
    if sc == 'park' and any(c[2] == 'up' for c in ch): sfx_at(laugh(min(d, 2.0), (220, 380), 5), t0 + 0.3, -20); sfx_at(celesta(midi(86), int(0.5 * SR)), t0 + 1.3, -18)
    if sc == 'desert' and i == 152: sfx_at(steps(min(d, 3.0), 4.5, True), t0 + 0.2, -22)
    if sc == 'mind' and i == 153: sfx_at(whoosh(2.0, 3000, 200), t0, -14); sfx_at(braam(3.0, 50, 0.4), t0 + 0.8, -16)
    if sc == 'endcard' and sh_['runIdx'] == 0:
        sfx_at(whoosh(0.5, 300, 5000), t0 - 0.15, -14); sfx_at(braam(3.0, 38, 0.7), t0 + 0.05, -8); sfx_at(grunt(0.8, 85), t0 + 0.3, -16); sfx_at(sparkle(1.0), t0 + 3.2, -18)

# CTA: клик по «нравится», по «подписаться» и колокольчик
c0 = secs[tl['cfg']['cta']]['off']
sfx_at(pop(), c0 + 0.35, -14); sfx_at(click(), c0 + 1.5, -10); sfx_at(ding(86, 93), c0 + 1.6, -14)

# карточки глав: вжух на входе, брам и низкий гул, райзер к первой фразе главы
for (a, b, n, ti) in CHAPTERS:
    sfx_at(whoosh(0.7, 300, 3500, True), a - 0.15, -12); sfx_at(braam(3.0, 38), a + 0.2, -5)
    sfx_at(lpf(noise(int(2.6 * SR)), 90) * adsr(int(2.6 * SR), 0.3, 0.6), a, -20)
    sfx_at(riser(1.0), b - 1.0, -18)


def riser_to(t_hit, d, gdb=-10): sfx_at(riser(d), t_hit - d, gdb)


# райзеры к кульминациям и акценты
riser_to(shots[3]['t0'] + 1.2, 1.4, -14)          # первое превращение в тизере
riser_to(shots[47]['t0'] + 0.2, 2.0, -10)         # гамма-взрыв
riser_to(shots[57]['t0'] + 1.0, 1.6, -12)         # первая ночь
riser_to(shots[85]['t0'] + 0.5, 1.6, -12)         # каньон
riser_to(shots[122]['t0'] + 0.5, 1.8, -10)        # город
riser_to(shots[128]['t0'] + 0.42, 1.4, -11)       # хлопок
riser_to(shots[145]['t0'] + 0.5, 1.4, -12)        # арена
riser_to(shots[172]['t0'] + 1.8, 1.8, -10)        # красный
sfx_at(braam(3.0, 38, 0.8), shots[109]['t0'] + 3.0, -12)   # «Росс жаңа...»
sfx_at(braam(3.0, 38, 0.8), shots[111]['t0'] + 1.0, -12)   # майор Блонски
sfx_at(braam(3.0, 33, 0.7), shots[139]['t0'] + 1.0, -12)   # жер аудару
