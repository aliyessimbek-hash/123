"""KazMap №7 (1916 uprising): starts from the №6 pyramid (public/hist7/t copied from public/hist6/t) and adds a z8 block over Central Asia
(Turgai → Zhetysu → Tian Shan → Fergana). Same look as №4/№6: 1024-px JPEG tiles at z6 / z7 / z8 (patches).

Land is a NEUTRAL grey (≈0.5) carrying the hillshade, so state fills drawn with `mix-blend-mode: overlay` keep their exact
colour on flat ground and get the relief embossed through them (ref Kingsmap Russia 6:08, 6:40 — relief inside the red).
Sea is near-black. World units for the engine = z6 Web-Mercator pixels, x measured from lon −180 (x may exceed 16384 east
of 180° for Chukotka/Alaska). A level-L tile (i, j) covers world [i, i+1)×[j, j+1) · 1024 / 2^(L−6).
Inputs: data_hist/tiles8 (fetch7.sh), data_hist/ne (fetch.sh). Output: public/hist7/t/8_{i}_{j}.jpg + public/hist7/tiles.json
"""
import json, math, os, sys
import numpy as np
from PIL import Image, ImageDraw

HERE = os.path.dirname(os.path.abspath(__file__)); D = os.path.join(HERE, "data_hist"); OUT = os.path.join(HERE, "public", "hist7", "t")
os.makedirs(OUT, exist_ok=True)
land_f = json.load(open(f"{D}/ne/ne_10m_land.geojson"))["features"]
def _rank(p):
    r = p.get("scalerank"); return 9 if r is None else r   # NB: scalerank 0 (Balkhash, Aral, Ladoga…) is a real rank, not "missing"
lake_f = [f for f in json.load(open(f"{D}/ne/ne_10m_lakes.geojson"))["features"]
          if _rank(f["properties"]) <= 6 and f["properties"].get("featurecla") != "Reservoir" and "Aral" not in str(f["properties"].get("name"))]
# The Aral Sea before it shrank (shoreline of the 1910s–1950s, traced from period maps; video scale)
ARAL = [(58.25, 43.6), (58.3, 44.4), (58.35, 45.2), (58.6, 45.6), (59.0, 45.9), (59.6, 46.15), (60.0, 46.4), (60.6, 46.6), (61.1, 46.8),
        (61.6, 46.85), (61.75, 46.6), (61.5, 46.3), (61.3, 46.0), (61.6, 45.7), (61.6, 45.2), (61.3, 44.7), (60.9, 44.3), (60.2, 43.8),
        (59.5, 43.5), (58.9, 43.4), (58.4, 43.45), (58.25, 43.6)]
lake_f.append({"geometry": {"type": "Polygon", "coordinates": [ARAL]}, "properties": {"name": "Aral Sea (1916)"}})

def merc(lon, lat, L):
    n = 2 ** L * 256; s = math.sin(math.radians(max(-85, min(85, lat))))
    return (lon + 180) / 360 * n, (0.5 - math.log((1 + s) / (1 - s)) / (4 * math.pi)) * n

def polys(g):
    return [g["coordinates"]] if g["type"] == "Polygon" else g["coordinates"]

def build(L, tx0, tx1, ty0, ty1, need_all, keep=None):
    """source 256-tiles [tx0..tx1]×[ty0..ty1] (tx may exceed 2^L: wraps); output 1024 tiles fully inside."""
    tx0 -= tx0 % 4; ty0 -= ty0 % 4; tx1 = tx1 - (tx1 + 1) % 4 if need_all else tx1 + (3 - tx1 % 4); ty1 = ty1 - (ty1 + 1) % 4 if need_all else ty1 + (3 - ty1 % 4)
    W, H = (tx1 - tx0 + 1) * 256, (ty1 - ty0 + 1) * 256
    print(f"z{L}: tiles {tx0}..{tx1} × {ty0}..{ty1} → {W}×{H}", flush=True)
    elev = np.zeros((H, W), np.float32); have = np.zeros((ty1 - ty0 + 1, tx1 - tx0 + 1), bool)
    for tx in range(tx0, tx1 + 1):
        for ty in range(ty0, ty1 + 1):
            p = f"{D}/tiles{L}/{tx % 2 ** L}_{ty}.png"
            if os.path.exists(p) and os.path.getsize(p) > 0:
                a = np.asarray(Image.open(p).convert("RGB"), np.float32)
                elev[(ty - ty0) * 256:(ty - ty0 + 1) * 256, (tx - tx0) * 256:(tx - tx0 + 1) * 256] = a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
                have[ty - ty0, tx - tx0] = True
    # land mask (2× supersampled), NE land minus big lakes; features drawn in both the base world and +360° copy
    SS = 2; m = Image.new("L", (W * SS, H * SS), 0); dr = ImageDraw.Draw(m)
    ox, oy = tx0 * 256, ty0 * 256
    def draw(feats, fill):
        for f in feats:
            for poly in polys(f["geometry"]):
                for shift in (0, 360):
                    for k, ring in enumerate(poly):
                        pts = [merc(p[0] + shift, p[1], L) for p in ring]
                        xs = [x - ox for x, _ in pts]; ys = [y - oy for _, y in pts]
                        if max(xs) < 0 or min(xs) > W or max(ys) < 0 or min(ys) > H: continue
                        dr.polygon([(x * SS, y * SS) for x, y in zip(xs, ys)], fill=(fill if k == 0 else 255 - fill))
    draw(land_f, 255); draw(lake_f, 0)
    land = np.asarray(m.resize((W, H), Image.LANCZOS), np.float32) / 255; del m, dr
    # hillshade, two scales; exaggeration grows at small zooms so mountains still read on the overview
    lat_c = 52.0; mpp = 156543.03 / 2 ** L * math.cos(math.radians(lat_c))
    e = np.where(land > 0.5, np.maximum(elev, 0), 0).astype(np.float32)
    e = (e + np.roll(e, 1, 0) + np.roll(e, -1, 0) + np.roll(e, 1, 1) + np.roll(e, -1, 1)) / 5
    def hs(ev, step, ex):
        gy, gx = np.gradient(ev * ex, step); slope = np.arctan(np.hypot(gx, gy)); aspect = np.arctan2(-gx, gy)
        az, alt = math.radians(315), math.radians(45)
        return np.clip(np.sin(alt) * np.cos(slope) + np.cos(alt) * np.sin(slope) * np.cos(az - aspect + math.pi / 2), 0, 1)
    ex = {6: 9.0, 7: 6.5, 8: 4.5}[L]
    fine = hs(e, mpp, ex); k = 6
    sm = e[: H // k * k, : W // k * k].reshape(H // k, k, W // k, k).mean((1, 3))
    coarse = np.asarray(Image.fromarray(hs(sm, mpp * k, ex * 1.3).astype(np.float32)).resize((W, H), Image.BILINEAR))
    if coarse.shape != fine.shape: coarse = np.pad(coarse, ((0, H - coarse.shape[0]), (0, W - coarse.shape[1])), mode="edge")
    shade = 0.6 * fine + 0.4 * coarse; del fine, coarse, sm
    flat = math.sin(math.radians(45))
    hi = np.clip(e / 3500, 0, 1)
    g = np.clip(0.455 + 0.95 * (shade - flat) + 0.07 * hi, 0.04, 0.96)   # ≈ neutral (0.455) on flat ground: fills read a touch deeper, like the reference red
    depth = np.clip(-elev / 2500, 0, 1)
    sea = np.stack([0.060 - 0.02 * depth, 0.068 - 0.02 * depth, 0.086 - 0.02 * depth], -1)
    rgb = np.stack([g, g, g * 1.01], -1) * land[..., None] + sea * (1 - land[..., None])
    img = (np.clip(rgb, 0, 1) * 255).astype(np.uint8); del rgb, g, shade, e, elev
    out = []
    for i in range(W // 1024):
        for j in range(H // 1024):
            if need_all and not have[j * 4:(j + 1) * 4, i * 4:(i + 1) * 4].all(): continue
            I, J = tx0 // 4 + i, ty0 // 4 + j
            if keep and not (keep[0] <= I <= keep[1] and keep[2] <= J <= keep[3]): continue   # margin tiles only feed the hillshade
            Image.fromarray(img[j * 1024:(j + 1) * 1024, i * 1024:(i + 1) * 1024]).save(f"{OUT}/{L}_{I}_{J}.jpg", quality=87)
            out.append([I, J])
    print(f"  z{L}: {len(out)} tiles", flush=True)
    return out

man = json.load(open(f"{OUT}/../tiles.json"))
for L, b in [(6, (40, 47, 20, 27)), (7, (80, 95, 40, 51)), (8, (164, 191, 80, 99))]:
    # build with a one-output-tile margin so the gradient/roll edges never reach a saved tile (no seam line)
    new = build(L, b[0] - 4, b[1] + 4, b[2] - 4, b[3] + 4, True, keep=(b[0] // 4, b[1] // 4, b[2] // 4, b[3] // 4))
    man[str(L)] = sorted({tuple(x) for x in man[str(L)]} | {tuple(x) for x in new})
json.dump(man, open(f"{OUT}/../tiles.json", "w"))
