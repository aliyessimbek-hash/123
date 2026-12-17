# ----------------------------- «Халк 2» дыбыстары -----------------------------
def heat_rise(d):
    L = int(d * SR); t = tt(L); q = np.clip(t / max(d * 0.85, 0.1), 0, 1)
    n = noise(L); return ((lpf(n, 300) * (1 - q) + lpf(n, 2600) * q) * (0.3 + 0.7 * q) * adsr(L, 0.2, 0.4)).astype(f32)
# --- фондық «төсеніштер»
for sh_ in shots:
    t0, t1, sc = sh_['t0'], sh_['t1'], sh_['scene']; d = t1 - t0 + 0.4; fl = sh_['flags']; i = sh_['i']
    hero = sc == 'hero'
    loc = ((sh_['args'] or [None])[0] or sh_.get('bgLoc') or sh_.get('prevLoc') or 'lab') if hero else sc
    night = 'night' in fl or 'dusk' in fl
    g = -4 if hero else 0
    if 'rain' in fl: sfx_at(rain_bed(d), t0 - 0.2, -22 + g)
    if loc in ('desert', 'road'): sfx_at(wind(d), t0 - 0.2, -24 + g)
    if loc in ('base', 'home') and night and 'rain' not in fl: sfx_at(crickets(d), t0, -29 + g)
    if loc in ('base', 'lab') and not night: sfx_at(machine(d) * 0.5 + blips(d, 1.5) * 0.4, t0 - 0.2, -30 + g)
    if loc == 'lab' and night: sfx_at(machine(d) * 0.4, t0 - 0.2, -31 + g)
    if loc == 'hosp': sfx_at(monitor(d), t0, -28 + g)
    if loc == 'city': sfx_at(city_bed(d) + (crackle(d) * 0.6 if ('fire' in fl or 'smoke' in fl) else 0), t0 - 0.2, -26 + g)
    if loc == 'roof': sfx_at(wind(d) * 0.6 + city_bed(d) * 0.5, t0 - 0.2, -27 + g)
    if loc == 'court' and not hero: sfx_at(murmur(d, 14, (110, 220)), t0, -31)
    if loc == 'council': sfx_at(machine(d) * 0.3 + blips(d, 1.0) * 0.3, t0 - 0.2, -31 + g)
    if loc == 'arena': sfx_at(wind(d) * 0.5 + (crackle(d) if 'fire' in fl else 0), t0 - 0.2, -25 + g)
    if loc == 'stadium': sfx_at(murmur(d, 40, (110, 240)), t0 - 0.1, -27 + g)
    if loc == 'ruin': sfx_at(wind(d) + crackle(d) * 0.7, t0 - 0.2, -24 + g)
    if loc == 'throne': sfx_at(wind(d) * 0.7 + crackle(d) * 0.4, t0 - 0.2, -27 + g)
    if loc == 'mind': sfx_at(mind_drone(d), t0 - 0.2, -25 + g)
    if loc == 'park': sfx_at(birds(d) * (0.5 if hero else 0.6) + wind(d) * 0.3, t0 - 0.2, -29 if hero else -27)
    if loc == 'space': sfx_at(lpf(noise(int(d * SR)), 120) * 1.2, t0 - 0.2, -28)
# --- кадр оқиғалары
for sh_ in shots:
    t0, t1, sc = sh_['t0'], sh_['t1'], sh_['scene']; d = t1 - t0
    args = sh_['args'] or []; k = args[0] if args else ''; fl = sh_['flags']; tags = sh_['sfx']; i = sh_['i']
    ch = sh_['chars']; code = ch[0][0] if ch else ''; expr = ch[0][1] if ch else ''
    codes = [c[0] for c in ch]
    p = sh_['pop'] or ''
    if p and sc == 'hero': sfx_at(whoosh(0.35, 500, 4000), t0 - 0.05, -18); sfx_at(braam(2.5, 38, 0.6), t0 + 0.12, -12)
    if 'whoosh' in tags and sc not in ('jump', 'portal'): sfx_at(whoosh(0.4, 400, 4000), t0 - 0.1, -16)
    if sc == 'title':
        sfx_at(riser(0.55), t0, -16); sfx_at(impact(1.0), t0 + 0.55, -3); sfx_at(hroar(2.2, 60, 0.85), t0 + 0.75, -10); sfx_at(rip(0.5), t0 + 0.6, -20)
    if sc == 'black':
        type_clicks(sh_, k); sfx_at(lpf(noise(int(d * SR)), 80) * adsr(int(d * SR), 0.3, 0.4), t0, -30)
    if sc == 'hero':
        if 'heart' in fl: heart_seq(t0, d + 0.3, 0.8, 0.38, -6)
        if code == 'g' and expr == 'angry' and 'heart' not in fl and 'glow' not in fl: sfx_at(grunt(0.9, 85), t0 + 0.25, -16)
        if code == 'r' and 'glow' in fl:
            sfx_at(rumble(d + 0.4, 1.2, 1.2), t0, -10); sfx_at(hroar(2.4, 58, 0.85), t0 + d * 0.45, -9); sfx_at(braam(3.2, 26), t0 + d * 0.45, -8)
        if code == 'o':
            sfx_at(braam(3.0, 30, 0.6), t0 + 0.2, -14)
            if expr == 'angry' or 'glow' in fl: sfx_at(hroar(1.8, 52, 0.8), t0 + 0.4, -12)
        if code == 'w' and expr in ('angry', 'happy') and i in (52, 53, 58): sfx_at(grunt(0.6, 140), t0 + 0.3, -20)
        if code == 'g' and 'glow' in fl and i == 143:
            sfx_at(thunder(3.0), t0, -14); sfx_at(hroar(2.6, 48, 0.75), t0 + 0.8, -8); sfx_at(braam(3.4, 26), t0 + 0.8, -6)
        if 'fire' in fl: sfx_at(crackle(d) * 0.7, t0, -24)
    if sc == 'morph2':
        dd = min(d * 0.7, 2.2); fT = 0.25 + (dd - 0.25) * 0.5
        f0 = {'red': 60, 'she': 120, 'war': 66}.get(k, 60)
        sfx_at(rumble(dd + 0.6, dd * 0.8, 0.8), t0 + 0.2, -9); sfx_at(rip(0.7), t0 + 0.25 + dd * 0.4, -14); sfx_at(bone(), t0 + 0.3 + dd * 0.25, -14)
        sfx_at(hroar(max(1.6, d - fT), f0, 0.85 if k != 'she' else 1.0), t0 + fT, -4 if k != 'she' else -8)
        sfx_at(braam(3.0, 26 if k != 'she' else 38), t0 + fT, -6)
        if k == 'she': sfx_at(glass(), t0 + fT + 0.1, -16)
    if sc == 'heat':
        sfx_at(heat_rise(d + 0.3), t0, -12); sfx_at(sizzle(d), t0 + d * 0.3, -18); sfx_at(rumble(d, d * 0.8, 0.6), t0, -16)
        sfx_at(glass()[:int(0.8 * SR)], t0 + d * 0.8, -20)
    if sc == 'boom':
        if k == 'core':
            I = min(d * 0.7, 3.2)
            sfx_at(alarm(I), t0, -18); sfx_at(beam_hum(I + 0.2), t0, -16); sfx_at(riser(I), t0, -14)
            sfx_at(explosion(), t0 + I, -1); sfx_at(braam(3.5, 26), t0 + I, -4); sfx_at(tinnitus(min(2.0, max(0.5, d - I))), t0 + I + 0.3, -30)
        else:
            I = min(0.9, d * 0.35)
            sfx_at(riser(I), t0, -16); sfx_at(explosion(), t0 + I, -2); sfx_at(braam(3.0, 30), t0 + I, -6); sfx_at(rumble(max(0.6, d - I), 0.01, 1.2), t0 + I + 0.1, -10)
    if sc == 'fleet':
        if k == 'city':
            sfx_at(vortex_hum(d), t0, -18); sfx_at(rumble(d + 0.3, d * 0.6, 1.0), t0, -12); sfx_at(braam(3.0, 33, 0.8), t0 + d * 0.6, -10)
            sfx_at(car_alarm(min(d, 3.0)), t0 + 0.8, -28)
        else:
            sfx_at(lpf(noise(int((d + 0.3) * SR)), 140) * 1.4, t0, -18); sfx_at(jet(min(d, 3.0)) * 0.5, t0 + 0.3, -22); sfx_at(braam(3.0, 33, 0.7), t0 + 0.3, -12)
    if sc == 'beam':
        if k == 'calm':
            sfx_at(beam_hum(d) * 0.5, t0, -22); sfx_at(chimes_rise(min(d, 2.0)), t0 + 0.3, -20)
        else:
            sfx_at(sonic_boom(), t0, -6); sfx_at(beam_hum(d + 0.3), t0, -10); sfx_at(sizzle(d), t0 + 0.1, -16); sfx_at(rumble(d, 0.05, 1.0), t0, -12)
            if k == 'hold': sfx_at(hroar(1.8, 70), t0 + d * 0.55, -8); sfx_at(braam(2.6, 38, 0.8), t0 + d * 0.55, -10)
            else: sfx_at(grunt(1.0, 80), t0 + 0.4, -12)
    if sc == 'clash':
        I = 0.5
        sfx_at(whoosh(0.5, 300, 3500), t0, -10); sfx_at(punch(), t0 + I - 0.08, -2); sfx_at(impact(1.2), t0 + I, -2)
        sfx_at(braam(3.0, 30, 0.8), t0 + I + 0.02, -8); sfx_at(sonic_boom(), t0 + I + 0.05, -10)
        if k != 'old2': sfx_at(hroar(1.4, 62), t0 + 0.05, -12)
    if sc == 'fight':
        sfx_at(punch(), t0 + 0.08, -3); sfx_at(hit(0.6), t0 + 0.24, -10); sfx_at(explosion()[:int(2.0 * SR)], t0 + 0.6, -10); sfx_at(stomp(), t0 + 0.9, -10)
    if sc == 'jump':
        sfx_at(rumble(0.6, 0.4, 0.2), t0, -12); sfx_at(stomp(), t0 + 0.45, -3); sfx_at(explosion()[:int(1.5 * SR)] * adsr(int(1.5 * SR), 0.001, 0.8), t0 + 0.45, -9)
        sfx_at(whoosh(min(1.6, d - 0.5), 200, 3500, True), t0 + 0.5, -9); sfx_at(wind(max(0.5, d - 0.6)), t0 + 0.7, -16)
    if sc == 'smash':
        sfx_at(whoosh(0.45, 3500, 300), t0 + 0.05, -10); sfx_at(impact(1.0), t0 + 0.5, -2); sfx_at(scratch(1.0) * 0.6, t0 + 0.9, -22)
        if k == 'desert': sfx_at(glass(), t0 + 0.7, -16); sfx_at(sizzle(1.5), t0 + 0.7, -20)
        if k == 'city': sfx_at(car_alarm(min(2.5, d)), t0 + 1.0, -26); sfx_at(glass(), t0 + 0.6, -16)
    if sc == 'recap':
        sfx_at(whoosh(0.6, 4000, 300), t0 - 0.1, -16); sfx_at(static(0.4), t0, -24)
        if k == 'gamma': sfx_at(explosion()[:int(2.0 * SR)], t0 + 0.8, -14)
        if k == 'merge': sfx_at(sparkle(1.2), t0 + 0.6, -18)
        if k == 'exile': sfx_at(jet(1.8) * 0.5, t0 + 0.6, -20)
    if sc == 'blood':
        heart_seq(t0, d, 0.9, 0.7, -10); sfx_at(drips(d, 2.0) * 0.6, t0, -22)
        if k == 'flow': sfx_at(chimes_rise(min(d, 2.0)), t0 + 0.4, -20); sfx_at(beam_hum(d) * 0.4, t0, -24)
        else: sfx_at(monitor(d), t0, -22)
    if sc == 'verdict':
        sfx_at(whoosh(0.4, 600, 3000), t0 + 0.2, -14); sfx_at(add(thud(80, 0.2), clunk()), t0 + 0.55, -3); sfx_at(braam(2.4, 38, 0.6), t0 + 0.6, -12)
        sfx_at(cheer(min(d, 2.5), (650, 1100), (150, 300), 40, True), t0 + 0.9, -18)
    if sc == 'holo':
        sfx_at(static(0.5), t0, -20); sfx_at(beam_hum(d) * 0.4, t0, -26); sfx_at(ping(), t0 + 0.4, -18)
        if k == 'warn': sfx_at(alarm(d), t0 + 0.3, -18)
    if sc == 'monitor':
        sfx_at(static(d + 0.2), t0, -24)
        if k == 'exile': sfx_at(stomp(), t0 + 1.22, -6); sfx_at(braam(2.4, 38, 0.6), t0 + 1.22, -10)
    if sc == 'ultim':
        sfx_at(static(0.6), t0, -18); sfx_at(beam_hum(d) * 0.5, t0, -24); sfx_at(braam(3.0, 30, 0.7), t0 + 0.3, -10)
    if sc == 'mech':
        if k == 'rip':
            sfx_at(grunt(0.7, 75), t0 + 0.1, -10); sfx_at(crash_metal(), t0 + 0.6, -4); sfx_at(rip(0.6), t0 + 0.6, -12); sfx_at(sparkle(0.8) * 0.5, t0 + 0.8, -22)
        else:
            tq = 0.0
            while tq < d * 0.6: sfx_at(add(stomp(), clank()[:int(0.3 * SR)] * 0.5), t0 + tq, -10); tq += 0.8
            sfx_at(machine(d) * 0.8, t0, -18); sfx_at(punch(), t0 + d * 0.6 + 0.15, -6); sfx_at(crash_metal(), t0 + d * 0.6 + 0.2, -10)
    if sc == 'spell':
        if k == 'break':
            sfx_at(hroar(0.8, 70), t0 + 0.2, -10); sfx_at(glass(), t0 + 0.55, -4); sfx_at(impact(0.8), t0 + 0.55, -6); sfx_at(sparkle(1.5), t0 + 0.7, -16)
        else:
            sfx_at(chimes_rise(min(d, 2.5)), t0, -16); sfx_at(kr_hum(d), t0, -20); sfx_at(grunt(1.0, 85), t0 + d * 0.5, -16)
    if sc == 'clap':
        sfx_at(whoosh(0.35, 800, 4000), t0 + 0.1, -12); sfx_at(impact(1.2), t0 + 0.42, -1); sfx_at(hpf(noise(int(0.1 * SR)), 1000) * ex(int(0.1 * SR), 0.02), t0 + 0.42, -6)
        sfx_at(whoosh(1.4, 3000, 300), t0 + 0.45, -8); sfx_at(glass(), t0 + 0.6, -12); sfx_at(car_alarm(min(max(0.5, d - 1.0), 3.0)), t0 + 1.3, -24)
    if sc == 'crowd': sfx_at(murmur(d, 50, (100, 220)) * 0.6, t0, -24); sfx_at(wind(d) * 0.4, t0, -28)
    if sc == 'quake':
        if k == 'stop':
            sfx_at(rumble(d * 0.8, 0.01, d * 0.7), t0, -8); sfx_at(thud(45, 0.5), t0 + d * 0.8, -12)
        else:
            sfx_at(rumble(d + 0.3, d * 0.6, 0.8), t0, -6); sfx_at(hroar(2.4, 64), t0 + 0.3, -8); sfx_at(braam(3.0, 26), t0 + 0.3, -6)
            for q in (0.8, 1.6, 2.6):
                if q < d: sfx_at(crash_metal()[:int(0.8 * SR)] * 0.6, t0 + q, -16)
            sfx_at(car_alarm(min(d, 3.0)), t0 + 0.6, -26); sfx_at(gasp(), t0 + 0.5, -18)
    if sc == 'portal':
        if k == 'back':
            sfx_at(vortex_hum(d), t0, -16); sfx_at(punch(), t0 + 0.5, -3); sfx_at(impact(1.0), t0 + 0.6, -4); sfx_at(whoosh(1.2, 400, 4000, True), t0 + 0.7, -10)
            sfx_at(hroar(1.4, 52, 0.8), t0 + 0.8, -14)
        elif k == 'home':
            sfx_at(whoosh(d, 3000, 200), t0, -14); sfx_at(sparkle(1.0), t0 + 0.3, -20)
        else:
            sfx_at(vortex_hum(d + 0.3), t0, -12); sfx_at(whoosh(d, 200, 4000, True), t0, -10); sfx_at(sonic_boom(), t0, -12)
    if sc == 'gamma':
        sfx_at(beep(1200, 0.15), t0, -20); sfx_at(explosion(), t0 + 0.2, 0); sfx_at(braam(3.5, 26), t0 + 0.2, -4); sfx_at(rumble(d, 0.01, 1.5), t0 + 0.25, -8)
        sfx_at(tinnitus(min(d, 2.0)), t0 + 0.4, -32)
    if sc == 'grave':
        if k == 'rise':
            heart_seq(t0 + 0.1, d, 0.45, 0.9, -4); sfx_at(rumble(d, d * 0.7, 0.3), t0 + 0.2, -12)
            sfx_at(braam(3.0, 26), t0 + d * 0.6, -6); sfx_at(hroar(1.6, 48, 0.75), t0 + d * 0.62, -12)
        elif k == 'mourn': sfx_at(steps(1.2, 1.6), t0 + 0.2, -26)
        else: sfx_at(thunder(4.0), t0 + 0.2, -10)
    if sc == 'throne':
        if 'o' in codes and len(ch) == 1: sfx_at(braam(3.0, 30, 0.8), t0 + 0.3, -10)
        if any(c[2] == 'punch' for c in ch): sfx_at(punch(), t0 + 0.3, -4); sfx_at(impact(0.9), t0 + 0.4, -6); sfx_at(stomp(), t0 + 0.9, -10)
    if sc == 'ruin' and any(c[2] == 'run' for c in ch): sfx_at(steps(d, 8, True), t0, -20); sfx_at(gasp(), t0 + 0.3, -20)
    if sc == 'ruin' and not ch: sfx_at(braam(3.0, 30, 0.7), t0 + 0.3, -12); sfx_at(rumble(d, 0.4, 1.0), t0, -16)
    # локациялар
    if sc == 'lab' and 'glow' in fl: sfx_at(beam_hum(d) * 0.4, t0, -24)
    if sc == 'lab' and i == 19: sfx_at(beep(660, 0.3), t0 + 1.0, -22)
    if sc == 'desert' and 'dust' in fl:
        tq = 0.2
        while tq < d: sfx_at(stomp(), t0 + tq, -10); tq += 0.62
        sfx_at(sizzle(d), t0, -22)
    if sc == 'desert' and any(c[2] == 'punch' for c in ch): sfx_at(punch(), t0 + 0.6, -6); sfx_at(hit(0.5), t0 + 0.7, -12); sfx_at(grunt(0.7, 70), t0 + 0.5, -14)
    if sc == 'desert' and any(c[2] == 'lie' for c in ch): sfx_at(sizzle(min(d, 2.0)) * 0.5, t0, -26)
    if sc == 'city' and code == 'k' and any(c[2] == 'run' for c in ch): sfx_at(steps(d, 9, True), t0, -16); sfx_at(gasp(), t0 + 0.2, -16); sfx_at(murmur(d, 30, (160, 320)), t0, -20)
    if sc == 'city' and 'truck' in args: sfx_at(creak(1.2), t0 + 0.2, -14); sfx_at(thud(55, 0.3), t0 + 0.05, -8); sfx_at(gasp(), t0 + 0.5, -18); sfx_at(truck_horn(1.0), t0 + 1.4, -22)
    if sc == 'city' and code == 'y': sfx_at(murmur(d, 12, (120, 240)), t0, -24)
    if sc == 'city' and 'smoke' in fl and 's' in codes: sfx_at(siren(d) * 0.6, t0, -22)
    if sc == 'city' and any(c[2] == 'lift' for c in ch) and code == 'g': sfx_at(cheer(min(d, 3.0), (650, 1100), (150, 300), 40, True), t0 + 0.6, -20)
    if sc == 'arena' and i == 76:
        sfx_at(braam(3.0, 30, 0.8), t0 + 0.3, -8)
        for j in range(4): sfx_at(hroar(1.2, 60 + j * 12, 0.9), t0 + 0.6 + j * 0.9, -16)
    if sc == 'stadium' and i == 105: sfx_at(hroar(1.6, 58, 0.85), t0 + 0.3, -10); sfx_at(hroar(1.6, 72), t0 + 0.9, -12)
    if sc == 'stadium' and any(c[2] == 'run' for c in ch): sfx_at(steps(d, 7, True), t0, -18)
    if sc == 'stadium' and any(c[2] == 'kneel' for c in ch): sfx_at(thud(55, 0.3), t0 + 0.4, -12); sfx_at(murmur(d, 40, (110, 220)), t0 + 0.5, -22)
    if sc == 'stadium' and i == 93: sfx_at(grunt(0.8, 80), t0 + 0.3, -14)
    if sc == 'court' and i == 56: sfx_at(murmur(d, 20, (120, 240)), t0, -24)
    if sc == 'park' and i in (134, 135, 136): sfx_at(laugh(min(d, 2.0), (200, 360), 5), t0 + 0.4, -22)
    if sc == 'park' and i == 135: sfx_at(add(thud(140, 0.05), click()), t0 + 1.2, -14)
    if sc == 'endcard' and sh_['runIdx'] == 0:
        sfx_at(whoosh(0.5, 300, 5000), t0 - 0.15, -14); sfx_at(braam(3.0, 38, 0.7), t0 + 0.05, -8); sfx_at(grunt(0.8, 85), t0 + 0.3, -16); sfx_at(sparkle(1.0), t0 + 3.2, -18)
# CTA: «ұнайды», «жазылу», қоңырау
c0 = secs[tl['cfg']['cta']]['off']
sfx_at(pop(), c0 + 0.35, -14); sfx_at(click(), c0 + 1.5, -10); sfx_at(ding(86, 93), c0 + 1.6, -14)
# тарау карточкалары
for (a, b, n, ti) in CHAPTERS:
    sfx_at(whoosh(0.7, 300, 3500, True), a - 0.15, -12); sfx_at(braam(3.0, 38), a + 0.2, -5)
    sfx_at(lpf(noise(int(2.6 * SR)), 90) * adsr(int(2.6 * SR), 0.3, 0.6), a, -20)
    sfx_at(riser(1.0), b - 1.0, -18)
def riser_to(t_hit, d, gdb=-10): sfx_at(riser(d), t_hit - d, gdb)
riser_to(shots[3]['t0'] + 1.0, 1.4, -14)      # тизер: айналу
riser_to(shots[20]['t0'] + 1.0, 1.6, -12)     # Росс → Қызыл
riser_to(shots[28]['t0'] + 0.5, 1.4, -12)     # шөлдегі соққы
riser_to(shots[74]['t0'] + 1.0, 1.8, -10)     # соғыс Халкы
riser_to(shots[89]['t0'] + 0.5, 1.4, -12)     # қаладағы соққы
riser_to(shots[124]['t0'] + 0.5, 1.6, -10)    # екі Халк
riser_to(shots[129]['t0'] + 0.2, 1.8, -10)    # гамма-бомба
sfx_at(braam(3.0, 33, 0.8), shots[8]['t0'] + 0.4, -12)   # тақ
sfx_at(braam(3.0, 30, 0.8), shots[120]['t0'] + 0.4, -10) # Маэстро тағы
