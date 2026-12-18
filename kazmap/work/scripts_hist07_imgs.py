"""KazMap №7 (1916): build public/hist7/img (≤1400 px JPEGs) from Commons originals downloaded to a scratch dir (argv[1])
plus the Jambyl portrait already used in №3, then refresh src/hist7/data/imgs.json. Licences: materials/hist07/YOUTUBE.md."""
import json, os, shutil, sys
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, "public", "hist7", "img"); os.makedirs(OUT, exist_ok=True)
for d, k in [("hist3", "jambyl")]:
    t = os.path.join(OUT, k + ".jpg")
    if not os.path.exists(t): shutil.copy(os.path.join(HERE, "public", d, "img", k + ".jpg"), t); print("reuse", d, k)
UNUSED = set()
src = sys.argv[1] if len(sys.argv) > 1 else None
for f in sorted(os.listdir(src)) if src else []:
    k, ext = os.path.splitext(f)
    if k in UNUSED or ext.lower() not in (".jpg", ".jpeg", ".png", ".gif", ".tif", ".tiff"): continue
    dst = os.path.join(OUT, k + ".jpg")
    if os.path.exists(dst) and os.path.getmtime(dst) > os.path.getmtime(os.path.join(src, f)): continue
    im = Image.open(os.path.join(src, f)).convert("RGB"); im.thumbnail((1400, 1400), Image.LANCZOS)
    # the Baitursynov picture is a 2005 stamp of Kazakhstan: keep the portrait, drop the stamp lettering
    if k == "baitursynov": w, h = im.size; im = im.crop((int(0.37 * w), int(0.23 * h), int(0.93 * w), int(0.775 * h)))
    im.save(dst, quality=88); print("img", k, im.size)
names = sorted(os.path.splitext(f)[0] for f in os.listdir(OUT) if f.endswith(".jpg"))
json.dump(names, open(os.path.join(HERE, "src", "hist7", "data", "imgs.json"), "w")); print(len(names), names)
