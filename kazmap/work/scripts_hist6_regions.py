"""KazMap Tarih №6 (Second World War, 1919–1945) — regions.json for src/hist6.
European/Soviet states and fronts are reused from №4 (src/hist4/data/regions.json, scripts_hist4_regions.py).
World additions (Asia–Pacific, Africa, America): historical-basemaps (aourednik, GPL-3.0) 1920/1930/1938/1945,
clipped to Natural Earth 10m land. Occupation zones in China and the 1942 Japanese perimeter are drawn by hand
from standard historical atlases (approximate, video scale).
"""
import json, math, os
from shapely.geometry import shape, Polygon, box
from shapely.ops import unary_union

HERE = os.path.dirname(os.path.abspath(__file__)); D = os.path.join(HERE, "data_hist")
_cache = {}
def hb(y, *names):
    if y not in _cache: _cache[y] = json.load(open(f"{D}/hb/world_{y}.geojson"))["features"]
    return unary_union([shape(f["geometry"]).buffer(0) for f in _cache[y] if f["geometry"] and str(f["properties"].get("NAME")) in names])

P = Polygon
REG = box(-180, -48, 180, 80)
land = [shape(f["geometry"]).buffer(0) for f in json.load(open(f"{D}/ne/ne_10m_land.geojson"))["features"]]
LAND = unary_union([p.intersection(REG).simplify(0.01) for p in land if p.intersects(REG)])
print("land ready", flush=True)

JP30 = hb(1930, "Empire of Japan")                       # Japan, Korea, Taiwan, South Sakhalin
MANCH = hb(1930, "Manchuria")
JP38 = hb(1938, "Empire of Japan")                       # + Manchukuo
CN38 = unary_union([hb(1938, "Chinese warlords"), MANCH.difference(JP38)])
CN = unary_union([CN38, MANCH])                           # China of 1931 incl. Manchuria
# Japanese-occupied China, end of 1938 (Beijing–Tianjin, Shanxi, Shandong, the lower Yangtze to Wuhan, Guangzhou)
OCC_CN38 = CN38.intersection(P([(114.5, 42.5), (111.0, 41.5), (110.5, 38.5), (111.0, 36.0), (112.5, 35.0), (113.0, 32.5), (113.6, 30.6),
                                 (112.8, 29.6), (114.5, 29.2), (116.5, 29.5), (118.5, 29.0), (120.5, 29.8), (122.5, 30.5), (122.5, 37.5),
                                 (120.5, 40.5), (118.0, 41.5)])).union(
          CN38.intersection(P([(112.6, 23.7), (113.8, 24.0), (114.6, 23.0), (114.0, 22.2), (112.8, 22.4)])))
# Japanese perimeter, mid-1942
SE_ASIA = hb(1938, "French Indo-China", "Cochin China", "Cambodia", "Laos", "Malaysia", "Brunei", "Dutch East Indies", "Philippines", "Hong Kong", "Guam")
BURMA = hb(1938, "British Raj").intersection(P([(92.2, 21.0), (93.0, 24.0), (94.5, 26.5), (97.5, 28.5), (101, 28.5), (101, 9.5), (97.5, 9.5), (94.0, 15.5)]))
NG_N = hb(1938, "Papua New Guinea", "Dutch East Indies").intersection(P([(130, -1.5), (141, -2.3), (147.5, -5.8), (147.5, -7.2), (141, -5.0), (130, -4)]))
JP42 = unary_union([JP38, OCC_CN38, SE_ASIA, BURMA, NG_N])
SIAM = hb(1938, "Siam")
USA = hb(1938, "United States")
ETH = hb(1930, "Ethiopia")
IT_EAF = unary_union([hb(1938, "Ethiopia (Italy)", "Eritrea (Italy)", "Italian Somaliland")])
MONG = hb(1938, "Mongolia")
RUHR = hb(1930, "Germany").intersection(P([(6.45, 51.75), (7.9, 51.75), (7.95, 51.25), (7.0, 51.1), (6.5, 51.2)]))
SAKH_N = hb(1938, "USSR").intersection(box(141.5, 50.0, 145.5, 54.6))
JP45 = hb(1945, "Japan (USA)")

R = {
    "jp30": JP30, "manch": MANCH, "jp38": JP38, "cn38": CN38, "cn": CN, "occ_cn38": OCC_CN38, "jp42": JP42, "seasia": SE_ASIA,
    "burma": BURMA, "siam": SIAM, "usa": USA, "eth": ETH, "it_eaf": IT_EAF, "mong": MONG, "ruhr": RUHR, "jp45": JP45,
    "phil": hb(1938, "Philippines"), "dei": hb(1938, "Dutch East Indies"), "malaya": hb(1938, "Malaysia"),
    "india": hb(1938, "British Raj"), "aus": hb(1938, "Australia"), "canada": hb(1938, "Canada"), "iran": hb(1938, "Iran"),
    "uk20": hb(1920, "United Kingdom of Great Britain and Ireland"),
}

def path(g):
    g = g.intersection(LAND).simplify(0.008)
    s = []
    for p in (g.geoms if hasattr(g, "geoms") else [g]):
        if not isinstance(p, Polygon) or p.area < 0.003: continue
        for ring in [p.exterior] + [r for r in p.interiors if Polygon(r).area > 0.02]:
            pts = []
            for lon, lat in ring.coords:
                s_ = math.sin(math.radians(max(-85, min(85, lat))))
                x = (lon + 180) / 360 * 16384; y = (0.5 - math.log((1 + s_) / (1 - s_)) / (4 * math.pi)) * 16384
                pts.append(f"{x:.1f} {y:.1f}")
            s.append("M" + "L".join(pts) + "Z")
    return "".join(s)

out = json.load(open(f"{HERE}/src/hist4/data/regions.json"))
for k, g in R.items():
    out[k] = path(g); print(k, len(out[k]))
os.makedirs(f"{HERE}/src/hist6/data", exist_ok=True)
json.dump(out, open(f"{HERE}/src/hist6/data/regions.json", "w"), separators=(",", ":"))
print("total KB", sum(len(v) for v in out.values()) // 1024)
