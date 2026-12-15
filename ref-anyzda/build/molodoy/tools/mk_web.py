# Жүктеп алу беті: out/web (index.html + 8 base64 бөлік + short + thumb)
import os, base64, shutil, subprocess, math
D = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); O = f'{D}/out'; W = f'{O}/web'
os.makedirs(W, exist_ok=True)
v = open(f'{O}/final.mp4', 'rb').read(); b = base64.b64encode(v)
P = 8; n = math.ceil(len(b) / P / 4) * 4
for i in range(P): open(f'{W}/v{i}.txt', 'wb').write(b[i * n:(i + 1) * n])
shutil.copyfile(f'{O}/short_final.mp4', f'{W}/short.mp4'); shutil.copyfile(f'{O}/thumbnail.jpg', f'{W}/thumb.jpg')
dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f'{O}/final.mp4'], capture_output=True, text=True).stdout)
sd = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f'{O}/short_final.mp4'], capture_output=True, text=True).stdout)
h = open(f'{D}/../hulk/out/parts/web/index.html').read()
R = [('Халк видеосын жүктеп алу', 'Molodoy видеосын жүктеп алу'),
     ('about a shy scientist whose anger turns him into a giant green hero', 'about a young esports sniper from a small Kazakh city who becomes a world champion'),
     ('full 11-minute MP4', 'full 10-minute MP4'), ('with a green action button', 'with a cyan action button'),
     ('--red:#2fae3a', '--red:#0a8ab0'),
     ('Мұқаба: ғалым және Халк', 'Мұқаба: Семейдегі бала және әлем чемпионы'),
     ('Егер сен Халк болып туылсаң ше?</h1>', 'Егер сен Molodoy болсаң ше?</h1>'),
     ('5-серия · 11:29 · 1920×1080 · MP4 · 162 МБ', f'6-серия · {int(dur // 60)}:{int(dur % 60):02d} · 1920×1080 · MP4 · {round(len(v) / 1048576)} МБ'),
     ('Shorts · 36 с', f'Shorts · {round(sd)} с'),
     ('8 МБ. «Халк армияға қарсы».', f'{round(os.path.getsize(f"{W}/short.mp4") / 1048576)} МБ. «Molodoy — әлем чемпионы».'),
     ('TOTAL=169669325,TXT=226225768', f'TOTAL={len(v)},TXT={len(b)}'),
     ("NAME='Егер_сен_Халк_болып_туылсаң_ше.mp4'", "NAME='Егер_сен_Molodoy_болсаң_ше.mp4'"),
     ("'Shorts_Халк_армияға_қарсы.mp4'", "'Shorts_Molodoy_әлем_чемпионы.mp4'"), ("'Халк_мұқаба.jpg'", "'Molodoy_мұқаба.jpg'")]
for a, c in R:
    assert h.count(a) == 1, a; h = h.replace(a, c)
open(f'{W}/index.html', 'w').write(h)
print('web ok', len(v), len(b), n, round(dur, 2), round(sd, 2))
