"""Oil/China episode: copy downloaded Commons originals (scratch dir given as argv[1]) into public/hist5/img as ≤1400 px JPEGs, refresh data/imgs.json."""
import json, os, sys
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, "public", "hist5", "img"); os.makedirs(OUT, exist_ok=True)
src = sys.argv[1]
for f in sorted(os.listdir(src)):
    k, ext = os.path.splitext(f)
    if ext.lower() not in (".jpg", ".jpeg", ".png", ".tif", ".tiff"): continue
    dst = os.path.join(OUT, k + ".jpg")
    if os.path.exists(dst) and os.path.getmtime(dst) > os.path.getmtime(os.path.join(src, f)): continue
    im = Image.open(os.path.join(src, f)).convert("RGB"); im.thumbnail((1400, 1400), Image.LANCZOS); im.save(dst, quality=88); print("img", k, im.size)
names = sorted(os.path.splitext(f)[0] for f in os.listdir(OUT) if f.endswith(".jpg"))
json.dump(names, open(os.path.join(HERE, "src", "hist5", "data", "imgs.json"), "w")); print(names)
