"""Oil/China episode world base map pyramid: z4 + z5 whole world, z6 Eurasia band + USA, z7 Gulf / Malacca / Taiwan, z8 Hormuz.

Land is a NEUTRAL grey (≈0.5) carrying the hillshade, so state fills drawn with `mix-blend-mode: overlay` keep their exact
colour on flat ground and get the relief embossed through them (ref Kingsmap Russia 6:08, 6:40 — relief inside the red).
Sea is near-black. World units for the engine = z6 Web-Mercator pixels, x measured from lon −180 (x may exceed 16384 east
of 180° for Chukotka/Alaska). A level-L tile (i, j) covers world [i, i+1)×[j, j+1) · 1024 / 2^(L−6).
Inputs: data_hist/tiles{6,7,8} (fetch2.sh), data_hist/ne (fetch.sh). Output: public/hist2/t/{L}_{i}_{j}.jpg + tiles.json
"""
import json, math, os, sys
import numpy as np
from PIL import Image, ImageDraw

HERE = os.path.dirname(os.path.abspath(__file__)); D = os.path.join(HERE, "data_hist"); OUT = os.path.join(HERE, "public", "hist5", "t")
os.makedirs(OUT, exist_ok=True)
land_f = json.load(open(f"{D}/ne/ne_10m_land.geojson"))["features"]
lake_f = [f for f in json.load(open(f"{D}/ne/ne_10m_lakes.geojson"))["features"] if (f["properties"].get("scalerank") or 9) <= 6 and f["properties"].get("featurecla") != "Reservoir"]

def merc(lon, lat, L):
    n = 2 ** L * 256; s = math.sin(math.radians(max(-85, min(85, lat))))
    return (lon + 180) / 360 * n, (0.5 - math.log((1 + s) / (1 - s)) / (4 * math.pi)) * n

def polys(g):
    return [g["coordinates"]] if g["type"] == "Polygon" else g["coordinates"]

def build(L, tx0, tx1, ty0, ty1, need_all):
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
    lat_c = 32.0; mpp = 156543.03 / 2 ** L * math.cos(math.radians(lat_c))
    e = np.where(land > 0.5, np.maximum(elev, 0), 0).astype(np.float32)
    e = (e + np.roll(e, 1, 0) + np.roll(e, -1, 0) + np.roll(e, 1, 1) + np.roll(e, -1, 1)) / 5
    def hs(ev, step, ex):
        gy, gx = np.gradient(ev * ex, step); slope = np.arctan(np.hypot(gx, gy)); aspect = np.arctan2(-gx, gy)
        az, alt = math.radians(315), math.radians(45)
        return np.clip(np.sin(alt) * np.cos(slope) + np.cos(alt) * np.sin(slope) * np.cos(az - aspect + math.pi / 2), 0, 1)
    ex = {4: 16.0, 5: 12.0, 6: 9.0, 7: 6.5, 8: 4.5}[L]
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
            Image.fromarray(img[j * 1024:(j + 1) * 1024, i * 1024:(i + 1) * 1024]).save(f"{OUT}/{L}_{I}_{J}.jpg", quality=87)
            out.append([I, J])
    print(f"  z{L}: {len(out)} tiles", flush=True)
    return out

which = sys.argv[1:] or ["4", "5", "6", "7", "8"]
man = json.load(open(f"{OUT}/../tiles.json")) if os.path.exists(f"{OUT}/../tiles.json") else {}
if "4" in which: man["4"] = build(4, 0, 15, 0, 15, False)
if "5" in which: man["5"] = build(5, 0, 31, 2, 29, False)
if "6" in which: man["6"] = build(6, 24, 63, 12, 35, True) + build(6, 8, 23, 20, 27, True)
if "7" in which: man["7"] = build(7, 80, 87, 48, 59, True) + build(7, 96, 103, 60, 67, True) + build(7, 104, 111, 52, 59, True)
if "8" in which: man["8"] = build(8, 164, 171, 104, 111, True)
json.dump(man, open(f"{OUT}/../tiles.json", "w"))
