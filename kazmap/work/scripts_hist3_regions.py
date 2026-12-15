"""KazMap №3 (1941–1945) — state polygons → src/hist3/data/regions.json {id: svg path in world units (z6 px)}.
Base: historical-basemaps (aourednik, GPL-3.0) 1938/1945, clipped to Natural Earth 10m land minus big lakes.
1939–41 border changes and front lines are drawn by hand from standard historical atlases (approximate, video scale).
"""
import json, math, os
from shapely.geometry import shape, Polygon, box
from shapely.ops import unary_union

HERE = os.path.dirname(os.path.abspath(__file__)); D = os.path.join(HERE, "data_hist")
_cache, _all = {}, {}
def hb(y, *names, ex=()):
    if y not in _cache: _cache[y] = json.load(open(f"{D}/hb/world_{y}.geojson"))["features"]
    gs, others = [], []
    for f in _cache[y]:
        if not f["geometry"]: continue
        n = str(f["properties"].get("NAME")); g = shape(f["geometry"]).buffer(0)
        (gs if n in names else others).append(g)
    g = unary_union(gs)
    key = (y, names)
    if key not in _all: _all[key] = unary_union([o for o in others if o.intersects(g.buffer(0.5))])
    return g.union(g.buffer(0.35).difference(_all[key]))

P = Polygon
REG = box(-25, 25, 110, 78)
land = [shape(f["geometry"]).buffer(0) for f in json.load(open(f"{D}/ne/ne_10m_land.geojson"))["features"]]
LAND = unary_union([p.intersection(REG).simplify(0.004) for p in land if p.intersects(REG)])
lakes = [shape(f["geometry"]).buffer(0) for f in json.load(open(f"{D}/ne/ne_10m_lakes.geojson"))["features"]
         if (f["properties"].get("scalerank") or 9) <= 6 and f["properties"].get("featurecla") != "Reservoir"]
LAND = LAND.difference(unary_union(lakes))
ADM = {f["properties"]["ADMIN"]: shape(f["geometry"]).buffer(0) for f in json.load(open(f"{D}/ne/ne_50m_admin_0_countries.geojson"))["features"]}
print("land ready", flush=True)

U45 = hb(1945, "USSR")
KALININGRAD = U45.intersection(box(19.3, 54.25, 22.95, 55.32))
TRANSCARP = U45.intersection(P([(22.0, 48.2), (22.0, 49.15), (22.9, 49.1), (24.6, 48.45), (25.0, 47.7), (22.8, 47.85)]))
PETSAMO = U45.intersection(box(28.3, 68.8, 31.6, 70.3))
BIALYSTOK = hb(1945, "Poland").intersection(P([(21.95, 53.1), (22.3, 54.4), (23.6, 54.4), (23.95, 53.9), (23.95, 52.9), (23.6, 52.15), (22.8, 52.75)]))
PRZEMYSL = hb(1945, "Poland").intersection(P([(22.75, 49.85), (23.5, 50.45), (24.15, 50.6), (24.1, 49.6), (23.2, 49.25), (22.6, 49.3)]))
U41 = U45.difference(KALININGRAD).difference(TRANSCARP).difference(PETSAMO).union(BIALYSTOK).union(PRZEMYSL)
# German–Soviet line of 1939 (Pisa – Narew – Bug – San), the Polish lands west of it are under Germany in 1941
LINE39 = P([(22.4, 54.5), (21.9, 53.6), (21.95, 53.1), (22.8, 52.75), (23.6, 52.15), (23.6, 51.6), (24.0, 50.9), (24.15, 50.6), (23.5, 50.45), (22.75, 49.85), (22.4, 49.5), (22.6, 49.0), (10, 45), (10, 56)])
CZ = hb(1938, "Czechoslovakia")
SLOVAKIA = CZ.intersection(P([(16.8, 48.6), (17.6, 48.8), (18.2, 49.2), (18.8, 49.55), (19.5, 49.6), (23, 49.3), (23, 47.5), (16.8, 47.7)]))
DE41 = unary_union([hb(1938, "Germany"), CZ.difference(SLOVAKIA), hb(1938, "Poland").intersection(LINE39), KALININGRAD])
RO38 = hb(1938, "Romania")
BESSARABIA = RO38.intersection(P([(24.9, 47.75), (26.6, 47.95), (27.1, 47.6), (28.0, 46.6), (28.2, 45.45), (29.8, 45.2), (30.5, 46.0), (29.0, 48.6), (25.0, 48.6)]))
U41 = U41.union(BESSARABIA)
FI38 = hb(1938, "Finland")
KARELIA40 = FI38.intersection(P([(27.7, 60.45), (28.6, 61.0), (29.4, 61.4), (30.6, 61.9), (31.6, 62.2), (32.5, 62.0), (32.5, 59.5), (27.7, 59.5)]))
AX41 = unary_union([FI38.difference(KARELIA40), RO38.difference(BESSARABIA), hb(1938, "Hungary"), SLOVAKIA, hb(1938, "Italy"), hb(1938, "Bulgaria")]).difference(U41)
OCC41 = unary_union([hb(1938, n) for n in ["France", "Belgium", "Netherlands", "Luxembourg", "Denmark", "Norway", "Yugoslavia", "Greece", "Albania"]])

def west_of(line):  # polygon of everything west of a N→S line (lon, lat), closed through the far west
    return P(line + [(10, line[-1][1]), (10, line[0][1])])
# front lines (approx.): 5 Dec 1941 (high-water mark before Moscow) and 18 Nov 1942 (Volga / Caucasus)
F41 = [(30.0, 69.5), (32.0, 66.5), (33.5, 63.0), (35.0, 62.0), (33.0, 60.9), (31.0, 60.2), (30.9, 59.85), (31.6, 59.95), (32.3, 59.7),
       (33.5, 59.6), (32.0, 58.9), (31.6, 58.3), (32.4, 57.6), (33.0, 57.0), (34.3, 56.45), (35.9, 56.9), (36.8, 56.4), (37.4, 56.25),
       (36.9, 55.75), (36.7, 55.4), (36.4, 55.0), (36.6, 54.4), (37.4, 54.3), (38.2, 54.0), (38.3, 53.2), (38.4, 52.4), (37.6, 51.9),
       (37.0, 51.2), (37.1, 50.2), (37.6, 49.2), (38.6, 48.2), (39.5, 47.6), (39.6, 47.1), (38.0, 46.0), (33.5, 44.4), (33.6, 44.75), (33.0, 44.4)]
F42 = [(30.0, 69.5), (32.0, 66.5), (33.5, 63.0), (35.0, 62.0), (33.0, 60.9), (31.0, 60.2), (30.9, 59.85), (31.6, 59.95), (32.3, 59.4),
       (32.2, 58.4), (31.8, 57.9), (33.2, 57.3), (34.0, 56.4), (35.0, 55.9), (35.4, 55.2), (35.2, 54.5), (36.1, 53.4), (37.3, 52.5),
       (38.4, 52.6), (39.2, 51.7), (39.9, 51.0), (41.0, 50.2), (42.8, 49.6), (43.6, 49.2), (44.55, 48.75), (44.2, 48.0), (43.8, 47.2),
       (44.6, 46.4), (45.2, 45.0), (44.8, 43.7), (43.6, 43.4), (42.6, 43.2), (41.0, 43.4), (39.2, 44.1), (37.8, 44.6), (36.5, 44.0)]
OCC_D41 = U41.intersection(west_of(F41))
OCC_N42 = U41.intersection(west_of(F42))
F43 = [(30.0, 69.5), (32.0, 66.5), (33.5, 63.0), (35.0, 62.0), (33.0, 60.9), (31.0, 60.2), (30.9, 59.85), (31.6, 59.95), (32.3, 59.4),
       (32.2, 58.4), (31.3, 57.5), (30.2, 56.4), (30.6, 55.6), (31.0, 54.7), (31.2, 53.8), (30.6, 52.6), (30.0, 51.6), (29.2, 50.9),
       (28.8, 50.3), (29.6, 49.9), (31.2, 49.4), (32.2, 48.6), (33.6, 47.8), (34.6, 47.5), (33.6, 46.9), (32.6, 46.6)]
F44 = [(28.2, 59.4), (27.4, 58.6), (27.0, 57.6), (25.8, 56.9), (24.2, 56.6), (23.3, 55.9), (22.9, 55.2), (22.7, 54.4), (22.1, 53.4),
       (21.2, 52.3), (21.4, 51.6), (21.7, 50.7), (22.3, 49.8), (23.5, 48.6), (25.5, 47.9), (27.0, 47.3), (28.2, 47.0), (29.7, 46.4)]
FK43 = [(30.0, 69.5), (32.0, 66.5), (33.5, 63.0), (35.0, 62.0), (33.0, 60.9), (31.0, 60.2), (30.9, 59.85), (31.6, 59.95), (32.3, 59.4), (32.2, 58.4),
        (31.3, 57.5), (30.6, 56.4), (31.6, 55.8), (33.0, 55.0), (34.3, 54.4), (35.6, 54.1), (36.9, 53.6), (37.1, 52.9), (36.7, 52.4), (35.6, 52.3),
        (34.9, 51.9), (34.6, 51.3), (35.1, 50.9), (36.1, 50.7), (36.7, 50.5), (37.3, 50.1), (37.8, 49.3), (38.5, 48.3), (39.0, 47.6), (38.9, 47.1), (38.2, 47.0)]
OCC_K43 = U41.intersection(west_of(FK43))
OCC_43 = U41.intersection(west_of(F43))
OCC_44 = U41.intersection(west_of(F44))
PL38 = hb(1938, "Poland")
KZ = ADM["Kazakhstan"]
R = {
    "ussr41": U41, "de41": DE41, "ax41": AX41, "occ41": OCC41, "occ_d41": OCC_D41, "occ_n42": OCC_N42,
    "kz": KZ, "occ_43": OCC_43, "occ_k43": OCC_K43, "occ_44": OCC_44,
    "ussr38": hb(1938, "USSR"), "de39": unary_union([hb(1938, "Germany"), CZ.difference(SLOVAKIA)]),
    "pl_w": PL38.intersection(LINE39), "pl_e": PL38.difference(LINE39), "bess": BESSARABIA,
    "baltic": unary_union([hb(1938, n) for n in ["Estonia", "Latvia", "Lithuania"]]), "fr": hb(1938, "France"), "ussr45": U45, "uk": hb(1938, "United Kingdom"),
    "de45": unary_union([hb(1945, n) for n in ["Germany (France)", "Germany (Soviet)", "Germany (UK)", "Germany (USA)"]]),
}

def path(g):
    g = g.intersection(LAND).simplify(0.006)
    s = []
    for p in (g.geoms if hasattr(g, "geoms") else [g]):
        if not isinstance(p, Polygon) or p.area < 0.004: continue
        for ring in [p.exterior] + [r for r in p.interiors if Polygon(r).area > 0.01]:
            pts = []
            for lon, lat in ring.coords:
                s_ = math.sin(math.radians(max(-85, min(85, lat))))
                x = (lon + 180) / 360 * 16384; y = (0.5 - math.log((1 + s_) / (1 - s_)) / (4 * math.pi)) * 16384
                pts.append(f"{x:.1f} {y:.1f}")
            s.append("M" + "L".join(pts) + "Z")
    return "".join(s)

out = {k: path(g) for k, g in R.items()}
for k, v in out.items(): print(k, len(v))
os.makedirs(f"{HERE}/src/hist3/data", exist_ok=True)
json.dump(out, open(f"{HERE}/src/hist3/data/regions.json", "w"), separators=(",", ":"))
# front lines as polylines for the engine (lon/lat)
json.dump({"f41": F41, "f42": F42, "f43": F43, "f44": F44}, open(f"{HERE}/src/hist3/data/fronts.json", "w"))
print("total KB", sum(len(v) for v in out.values()) // 1024)
