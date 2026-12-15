# Hulk audio.py-дан Molodoy audio.py-ды құрастырады (көмекшілер, музыка, микс — ортақ; көңіл-күй мен SFX — өз)
import os
D = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
H = open(f'{D}/../hulk/audio.py').read().split('\n')
head = '\n'.join(H[:480]); music = '\n'.join(H[480:663]); sfxdefs = '\n'.join(H[663:1048]); mix = '\n'.join(H[1286:])
head = head.replace('# Звук эпизода «Халк»', '# Звук эпизода «Molodoy»').replace('default_rng(1962)', 'default_rng(2005)')
a = music.index('    MOOD = {'); b = music.index('    starts = sorted(MOOD)')
music = music[:a] + open(f'{D}/tools/a_mood.py').read() + music[b:]
a = music.index('    DIPS = ['); b = music.index('    for k, (a, b, n, ti) in enumerate(CHAPTERS):')
music = music[:a] + open(f'{D}/tools/a_dips.py').read() + music[b:]
open(f'{D}/audio.py', 'w').write('\n'.join([head, music, sfxdefs, open(f'{D}/tools/a_sfx.py').read(), mix]))
print('ok')
