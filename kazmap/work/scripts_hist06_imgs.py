"""KazMap №6: build public/hist6/img (≤1400 px JPEGs) from portraits already used in №3/№4 plus the Commons originals
downloaded to a scratch dir (argv[1]), then refresh src/hist6/data/imgs.json. Licences: materials/hist06/YOUTUBE.md."""
import json, os, shutil, sys
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, "public", "hist6", "img"); os.makedirs(OUT, exist_ok=True)
REUSE = {"hist3": ["hitler", "zhukov", "panfilov", "momyshuly", "mametova", "moldagulova", "paulus"],
         "hist4": ["churchill", "fdr", "arizona", "jaws", "trench", "stalin", "koshkarbayev"]}
for d, keys in REUSE.items():
    for k in keys:
        s = os.path.join(HERE, "public", d, "img", k + ".jpg"); t = os.path.join(OUT, k + ".jpg")
        if not os.path.exists(t): shutil.copy(s, t); print("reuse", d, k)
# the №3 Hitler photo shows an armband below the chest: keep only head and shoulders (no Nazi symbols on screen)
t = os.path.join(OUT, "hitler.jpg"); im = Image.open(t)
if im.size == (290, 740): im.crop((30, 0, 260, 236)).save(t, quality=92); print("crop hitler")
UNUSED = {"mukden2", "munich", "raf", "tojo", "versailles2", "hitler40", "stalingrad2", "warsaw2"}  # downloaded alternatives not used in the specs
for k in UNUSED:
    if os.path.exists(os.path.join(OUT, k + ".jpg")): os.remove(os.path.join(OUT, k + ".jpg"))
src = sys.argv[1] if len(sys.argv) > 1 else None
for f in sorted(os.listdir(src)) if src else []:
    k, ext = os.path.splitext(f)
    if k in UNUSED: continue
    if ext.lower() not in (".jpg", ".jpeg", ".png", ".tif", ".tiff"): continue
    dst = os.path.join(OUT, k + ".jpg")
    if os.path.exists(dst) and os.path.getmtime(dst) > os.path.getmtime(os.path.join(src, f)): continue
    im = Image.open(os.path.join(src, f)).convert("RGB"); im.thumbnail((1400, 1400), Image.LANCZOS); im.save(dst, quality=88); print("img", k, im.size)
# the Battle of Britain photo also shows a He 111 with tail markings: keep only the Spitfire (lower part)
t = os.path.join(OUT, "spitfire.jpg"); im = Image.open(t)
if im.size[1] > im.size[0] * 0.6: w, h = im.size; im.crop((0, int(h * 0.45), w, h)).save(t, quality=92); print("crop spitfire")
# the Bundesarchiv League photo carries an archive label in its bottom strip
t = os.path.join(OUT, "league.jpg")
if os.path.exists(t):
    im = Image.open(t); w, h = im.size
    if h / w > 0.68: im.crop((0, 0, w, int(h * 0.94))).save(t, quality=92); print("crop league")
# Dunkirk beach: keep the wrecked guns and the promenade, leave out the covered bodies in the lower part
t = os.path.join(OUT, "dunkirk.jpg")
if os.path.exists(t):
    im = Image.open(t); w, h = im.size
    if h / w > 0.7: im.crop((0, 0, w, int(h * 0.56))).save(t, quality=92); print("crop dunkirk")
names = sorted(os.path.splitext(f)[0] for f in os.listdir(OUT) if f.endswith(".jpg"))
json.dump(names, open(os.path.join(HERE, "src", "hist6", "data", "imgs.json"), "w")); print(len(names), names)
