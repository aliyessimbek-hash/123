

def braam(d=3.0, root=38, big=1.0):
    """Низкий «брам» медью в ре: квинта + октава, с саб-ударом и хоровым призвуком."""
    L = int(d * SR); t = tt(L)
    br = sum(saw(midi(n) * (1 + dd), t, rng.random()) for n in (root - 12, root - 5, root) for dd in (-0.007, 0, 0.007))
    env = (1 - np.exp(-t / 0.03)) * np.exp(-t / (d * 0.45))
    x = lpf(np.tanh(0.9 * br).astype(f32), 520) * env.astype(f32)
    sub = np.sin(2 * np.pi * np.cumsum(60 * np.exp(-t * 3) + 34) / SR) * np.exp(-t / 0.9)
    x = x + 0.9 * sub.astype(f32) + 0.25 * big * choir(midi(root + 12), L) * env.astype(f32) * 0.4
    return att(x.astype(f32), 0.003)


def horn(f, ln):
    L = int((ln * beat + 0.2) * SR); t = tt(L)
    vib = 1 + 0.005 * np.sin(2 * np.pi * 5 * t) * np.minimum(1, t / 0.4)
    x = sum(saw(f * (1 + d) * vib, t, rng.random()) for d in (-0.004, 0.004)) * adsr(L, 0.05, 0.15)
    return np.tanh(1.4 * x).astype(f32)


MCACHE = f'{D}/out/music_cache.npz'
if os.environ.get('REUSE_MUSIC') and os.path.exists(MCACHE):
    _z = np.load(MCACHE); musC, musW = _z['c'], _z['w']; del _z
else:
    pad = make_pad(1100)
    pad_dark = make_pad(520, False, shift=-12)
    ta = tt(N)

    # --- HEROIC / БОЙ: медные аккорды, струнное остинато 16-х, бас 8-х, «тайко» и тарелки, тема у валторн
    brass = np.zeros(N, f32); strings = np.zeros(N, f32); bassE = np.zeros(N, f32); drE = np.zeros(N, f32); hornT = np.zeros(N, f32)
    BK = kick(int(0.8 * SR), 95, 34, 18, 0.35); CY = cymbal(); SN = snare()
    for b in range(nbars):
        t0 = b * bar
        if t0 >= DUR + 1: break
        ch = PROG[b % 4]; L = int((bar + 0.3) * SR); t = tt(L)
        x = np.zeros(L, f32)
        for n in [ch[0] - 24, ch[0] - 12, ch[1] - 12, ch[2] - 12]:
            for d in (-0.005, 0.0, 0.005): x += saw(midi(n) * (1 + d), t, rng.random())
        env = adsr(L, 0.05, 0.3) * (0.7 + 0.3 * ((t % beat) < beat * 0.55)).astype(f32)
        put(brass, np.tanh(0.55 * x) * env, t0)
        for k in range(16):
            n = [ch[0], ch[0], ch[2], ch[0], ch[1], ch[0], ch[2], ch[1]][k % 8]
            put(strings, pluck(midi(n), int(0.28 * SR), 0.1, 8), t0 + k * beat / 4, 0.9 if k % 4 == 0 else 0.55)
        for k in range(8):
            Lb = int(beat / 2 * 0.9 * SR); tb = tt(Lb); fb = midi(ch[0] - 24)
            put(bassE, ((np.sin(2 * np.pi * fb * tb) + 0.45 * saw(fb, tb)) * adsr(Lb, 0.004, 0.03)).astype(f32), t0 + k * beat / 2)
        # «тайко»: тяжёлые удары на 1, 2.5, 3.5 + россыпь малых
        put(drE, BK, t0, 1.0); put(drE, tom(70, int(1.0 * SR)), t0 + 1.5 * beat, 0.8); put(drE, BK, t0 + 2.5 * beat, 0.75)
        put(drE, SN, t0 + beat, 0.45); put(drE, SN, t0 + 3 * beat, 0.6)
        for k in range(8): put(drE, tom(130 if k % 2 else 95, int(0.5 * SR)), t0 + k * beat / 2, 0.16)
        if b % 4 == 0: put(drE, CY, t0, 0.35)
        if b % 4 == 3:
            for q in range(6): put(drE, tom(160 - q * 18, int(0.5 * SR)), t0 + 2.5 * beat + q * beat / 4, 0.45 + q * 0.06)
    theme_line(hornT, horn, 0)
    brass = lpf(brass, 1300); bassE = lpf(bassE, 380); hornT = lpf(hornT, 2400)

    # --- DARK: низкое струнное остинато, хор, литавры, тема у низкой меди
    lowstr = np.zeros(N, f32); chr_ = np.zeros(N, f32); timps = np.zeros(N, f32); brassM = np.zeros(N, f32)
    for b in range(nbars):
        t0 = b * bar
        if t0 >= DUR + 1: break
        ch = PROG[b % 4]
        for k in range(8):
            n = (ch[0] - 12) if k % 4 != 3 else (ch[1] - 12)
            L = int(beat / 2 * 0.85 * SR); t = tt(L); f = midi(n)
            x = sum(saw(f * (1 + d), t, rng.random()) for d in (-0.004, 0.004)) * adsr(L, 0.01, 0.06)
            put(lowstr, x.astype(f32), t0 + k * beat / 2, 1.0 if k % 2 == 0 else 0.65)
        L = int((bar + 0.4) * SR)
        for n in ch: put(chr_, choir(midi(n + 12), L) * adsr(L, 0.5, 0.6), t0, 0.5)
        put(timps, timp(midi(ch[0] - 24)), t0, 1.0)
        if b % 2: put(timps, timp(midi(ch[0] - 24)), t0 + 2.5 * beat, 0.5)
    theme_line(brassM, horn, -12)
    lowstr = lpf(lowstr, 850); brassM = lpf(brassM, 1300)

    # --- SAD: фортепиано-арпеджио, челеста с темой, виолончель
    piano = np.zeros(N, f32); mel_c = np.zeros(N, f32); cello = np.zeros(N, f32)
    for b in range(nbars):
        t0 = b * bar
        if t0 >= DUR + 1: break
        ch = PROG[b % 4]
        for k, n in enumerate([ch[0] - 12, ch[0], ch[1], ch[2], ch[0] + 12, ch[2], ch[1], ch[2]]):
            put(piano, pluck(midi(n + 12), int(2.2 * SR), 1.3, 7, 0.0003), t0 + k * beat / 2, 0.75 if k else 1.0)
        L = int((bar + 0.3) * SR); t = tt(L); f = midi(ch[0] - 12)
        vib = 1 + 0.004 * np.sin(2 * np.pi * 4.8 * t)
        put(cello, (sum(saw(f * (1 + d) * vib, t, rng.random()) for d in (-0.003, 0.003)) * adsr(L, 0.4, 0.5)).astype(f32), t0)
    theme_line(mel_c, lambda f, ln: celesta(f * 2, int(1.8 * SR)), 0, every=8, offset=4, g=0.8)
    cello = lpf(cello, 650)

    # --- WARM (Бетти, парк, финал): светлый пэд, колокольчики, тема у челесты
    bellsW = np.zeros(N, f32); themeW = np.zeros(N, f32)
    for b in range(nbars):
        t0 = b * bar
        if t0 >= DUR + 1: break
        ch = PROG[b % 4]
        for k, n in enumerate([ch[0] + 12, ch[2] + 12, ch[1] + 24, ch[2] + 12, ch[0] + 24, ch[2] + 24]):
            put(bellsW, bell(midi(n), int(2.4 * SR), 1.4), t0 + k * bar / 6, 0.5 if k else 0.7)
    theme_line(themeW, lambda f, ln: celesta(f * 2, int(2.0 * SR)), 0, every=8, g=0.7)
    shim = (np.sin(2 * np.pi * midi(81) * ta) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.13 * ta))).astype(f32)

    # --- TENSE (охота, сынақ, погоня): остинато 16-х во фригийском ре, низкий дрон, тремоло, пульс
    tense = np.zeros(N, f32)
    PAT = [38, 38, 45, 38, 38, 39, 38, 46]
    for k in range(int(DUR / (beat / 4)) + 8):
        t0 = k * beat / 4; acc = 1.0 if k % 4 == 0 else 0.6
        put(tense, pluck(midi(PAT[k % 8]), int(0.22 * SR), 0.09, 9), t0, 0.55 * acc)
        if k % 2 == 0: put(tense, hpf(noise(500), 3000) * ex(500, 0.003), t0, 0.16)
        if k % 4 == 0: put(tense, kick(int(0.4 * SR), 80, 40, 25, 0.12), t0, 0.35)
    drone = (np.sin(2 * np.pi * midi(26) * ta) + 0.5 * np.sin(2 * np.pi * midi(33) * ta)) * (0.8 + 0.2 * np.sin(2 * np.pi * 0.11 * ta))
    tense += (0.25 * drone).astype(f32)
    trem = (np.sin(2 * np.pi * midi(74) * ta) + 0.8 * np.sin(2 * np.pi * midi(75) * ta)) * (0.55 + 0.45 * np.sin(2 * np.pi * 8 * ta))
    tense += (0.03 * trem).astype(f32)
    for b in range(0, nbars, 2): put(tense, timp(midi(26)), b * bar, 0.7)

    # --- MYSTERY (гамма, сана, тайна): дрон, FM-колокольчики, «вдохи» перед тактом
    myst = np.zeros(N, f32)
    myst += (0.3 * (np.sin(2 * np.pi * midi(26) * ta) + 0.6 * np.sin(2 * np.pi * midi(38) * ta + 0.5 * np.sin(2 * np.pi * 0.2 * ta)))
             * (0.7 + 0.3 * np.sin(2 * np.pi * 0.07 * ta))).astype(f32)
    PENT = [62, 65, 67, 69, 72, 74, 77]
    for k in range(int(DUR / beat) + 4):
        if rng.random() < 0.4: put(myst, bell(midi(PENT[rng.integers(len(PENT))] + 12), int(2.8 * SR)), k * beat, 0.18 + 0.12 * rng.random())
    for b in range(0, nbars, 2):
        L = int(1.6 * SR); e = (np.linspace(0, 1, L) ** 3).astype(f32)
        put(myst, lpf(noise(L), 1800) * e * 0.25, b * bar + bar - 1.6)

    # --- ARENA (чужая планета): «племенные» барабаны в 7/8-подобном рисунке, дрон, хор
    arena_dr = np.zeros(N, f32)
    APAT = [1, 0, 0, 1, 0, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1]
    for k in range(int(DUR / (beat / 4)) + 8):
        t0 = k * beat / 4
        if APAT[k % 16]: put(arena_dr, tom(85 if k % 8 == 0 else 120 + 25 * (k % 3), int(0.6 * SR)), t0, 1.0 if k % 8 == 0 else 0.6)
        if k % 8 == 4: put(arena_dr, clap(), t0, 0.35)
    arena_dr += (0.2 * np.sin(2 * np.pi * midi(26) * ta) * (0.8 + 0.2 * np.sin(2 * np.pi * 0.3 * ta))).astype(f32)

    # --- LIGHT (CTA, кафе, «чуклс»): пиццикато, лёгкие барабаны
    pl = np.zeros(N, f32); bassL = np.zeros(N, f32); drL = np.zeros(N, f32)
    K, CL, HT = kick(), clap(), hat()
    for b in range(nbars):
        t0 = b * bar
        if t0 >= DUR + 1: break
        ch = PROG[b % 4]
        arp = [ch[0] + 12, None, ch[2] + 12, ch[1] + 12, None, ch[2] + 12, ch[0] + 24, None]
        for k, n in enumerate(arp):
            if n: put(pl, pluck(midi(n), int(0.4 * SR), 0.1, 5), t0 + k * beat / 2, 0.9 if k % 2 == 0 else 0.6)
        for pos in (0, 1, 2, 3):
            L = int(0.4 * beat * SR); t = tt(L); f = midi((ch[0] if pos % 2 == 0 else ch[2]) - 24)
            put(bassL, ((np.sin(2 * np.pi * f * t) + 0.3 * saw(f, t)) * adsr(L, 0.005, 0.05)).astype(f32), t0 + pos * beat)
        for k in range(4):
            if k in (0, 2): put(drL, K, t0 + k * beat, 0.8)
            if k in (1, 3): put(drL, CL, t0 + k * beat, 0.4)
            put(drL, HT, t0 + k * beat + beat / 2, 0.3)
    bassL = lpf(bassL, 500)
    del ta, drone, trem

    cue = {
        'H': (rmsn(bassE) * 0.9 + rmsn(drE) * 1.15, rmsn(brass) * 0.6 + rmsn(strings) * 0.6 + rmsn(hornT) * 0.65 + rmsn(chr_) * 0.25),
        'D': (rmsn(lowstr) * 0.9 + rmsn(timps) * 0.7 + rmsn(pad_dark) * 0.45, rmsn(chr_) * 0.45 + rmsn(brassM) * 0.6 + rmsn(pad) * 0.2),
        'S': (rmsn(cello) * 0.45 + rmsn(pad_dark) * 0.25, rmsn(piano) * 0.75 + rmsn(mel_c) * 0.45 + rmsn(pad) * 0.3),
        'W': (rmsn(pad_dark) * 0.3, rmsn(pad) * 0.55 + rmsn(chr_) * 0.25 + rmsn(bellsW) * 0.55 + rmsn(themeW) * 0.45 + rmsn(shim) * 0.06),
        'T': (rmsn(tense) * 1.0, rmsn(pad_dark) * 0.25),
        'M': (rmsn(myst) * 0.9, rmsn(pad_dark) * 0.2 + rmsn(chr_) * 0.12),
        'A': (rmsn(arena_dr) * 1.0 + rmsn(lowstr) * 0.4, rmsn(chr_) * 0.45 + rmsn(brassM) * 0.5),
        'P': (rmsn(bassL) * 0.8 + rmsn(drL) * 0.7, rmsn(pl) * 0.8 + rmsn(pad) * 0.3),
    }
    del pad, pad_dark, lowstr, chr_, timps, brassM, piano, mel_c, cello, brass, strings, bassE, drE, hornT, tense, myst, pl, bassL, drL, bellsW, themeW, shim, arena_dr

    # настроение по кадрам: индекс кадра → кью с начала этого кадра
    MOOD = {0: 'D', 1: 'T', 4: 'H', 8: 'D', 11: 'S', 12: 'M', 15: 'D', 16: 'M',
            17: 'S', 18: 'D', 20: 'S', 24: 'P', 25: 'T', 28: 'S', 29: 'P', 30: 'T', 31: 'P', 32: 'M',
            33: 'M', 35: 'T', 37: 'W', 40: 'T', 47: 'D', 49: 'W', 54: 'M',
            55: 'M', 56: 'T', 57: 'D', 59: 'H', 62: 'M', 63: 'S', 67: 'D', 68: 'M', 69: 'S', 71: 'D', 72: 'S',
            73: 'T', 79: 'H', 88: 'M', 89: 'S', 94: 'T', 96: 'S', 98: 'H', 100: 'T', 101: 'S', 102: 'T', 104: 'S', 106: 'P',
            107: 'P', 109: 'D', 116: 'H', 117: 'T', 119: 'H', 132: 'W', 133: 'S', 138: 'W',
            139: 'D', 140: 'M', 142: 'A', 146: 'H', 148: 'W', 149: 'S', 151: 'W', 153: 'M', 155: 'S',
            160: 'W', 161: 'P', 163: 'W', 169: 'H', 170: 'T', 172: 'D', 173: 'H'}
    starts = sorted(MOOD)
    gains = {m: np.zeros(N, f32) for m in cue}
    for k, i0 in enumerate(starts):
        a = shots[i0]['t0'] if i0 else 0.0
        b = shots[starts[k + 1]]['t0'] if k + 1 < len(starts) else DUR + 2
        gains[MOOD[i0]][int(a * SR):int(b * SR)] = 1
    sh = lambda i: shots[i]
    mid = lambda i, q: sh(i)['t0'] + (sh(i)['t1'] - sh(i)['t0']) * q
    DIPS = [(sh(12)['t0'], sh(13)['t1'], 0.45),                     # чёрный экран с печатной машинкой
            (sh(47)['t0'], sh(47)['t1'], 0.15),                     # гамма-взрыв — место взрыву
            (sh(67)['t0'], sh(67)['t1'], 0.5),                      # «ашуың»
            (sh(128)['t0'], sh(128)['t0'] + 1.6, 0.35),             # хлопок
            (sh(155)['t0'], sh(156)['t1'], 0.6),
            (sh(172)['t0'], sh(172)['t0'] + 0.6, 0.0)]              # тишина перед красным
    for k, (a, b, n, ti) in enumerate(CHAPTERS):
        DIPS.append((a, a + 0.25, 0.0))                             # обрыв музыки на карточке главы, потом брам
    dip = np.ones(N, f32)
    for a, b, g in DIPS: dip[int(a * SR):int(b * SR)] = g
    dip = onepole(dip, 0.04)
    musC = np.zeros(N, f32); musW = np.zeros(N, f32)
    LEVEL = {'H': 1.3, 'D': 1.25, 'S': 0.95, 'W': 1.05, 'T': 1.5, 'M': 1.3, 'A': 1.35, 'P': 0.9}
    for m, (c, w) in cue.items():
        g = onepole(gains[m], 0.15) * LEVEL[m] * dip
        musC += c * g; musW += w * g
    del cue, gains
    np.savez(MCACHE, c=musC, w=musW)

