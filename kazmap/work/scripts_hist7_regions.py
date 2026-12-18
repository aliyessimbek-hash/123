"""KazMap Tarih №7 (1916 uprising) — regions.json for src/hist7.

WWI states (ru14, de14, ah14 …) and modern Kazakhstan are reused from №6 (src/hist6/data/regions.json).
Neighbours of 1914 (Xinjiang, Persia, Afghanistan): historical-basemaps (aourednik, GPL-3.0) world_1914.
The oblasts of the Steppe and Turkestan governorates-general (Ural, Turgai, Akmola, Semipalatinsk, Syr-Darya,
Semirechye, Fergana, Samarkand, Transcaspian), the Bukey Horde, and the Bukhara and Khiva protectorates are
SCHEMATIC: the outer edge is the union of today's Central Asian states (Natural Earth 50m), the protectorates are
traced by hand from period maps; the main oblast borders are hand-drawn approximations, the southern oblasts a Voronoi split of uyezd towns (video scale).
"""
import json, math, os
from shapely.geometry import shape, Polygon, MultiPoint, Point, box
from shapely.ops import unary_union, voronoi_diagram

HERE = os.path.dirname(os.path.abspath(__file__)); D = os.path.join(HERE, "data_hist")
P = Polygon
hb14 = json.load(open(f"{D}/hb/world_1914.geojson"))["features"]
def hb(*names):
    return unary_union([shape(f["geometry"]).buffer(0) for f in hb14 if f["geometry"] and str(f["properties"].get("NAME")) in names])
ne = {f["properties"]["ADM0_A3"]: shape(f["geometry"]).buffer(0) for f in json.load(open(f"{D}/ne/ne_50m_admin_0_countries.geojson"))["features"]}
REG = box(20, 30, 100, 60)
LAND = unary_union([shape(f["geometry"]).buffer(0).intersection(REG) for f in json.load(open(f"{D}/ne/ne_10m_land.geojson"))["features"]
                    if shape(f["geometry"]).intersects(REG)])
# Lakes cut out of the fills (the 1916 Aral, Balkhash, Issyk-Kul …) so the water stays dark under the colour.
ARAL = P([(58.25, 43.6), (58.3, 44.4), (58.35, 45.2), (58.6, 45.6), (59.0, 45.9), (59.6, 46.15), (60.0, 46.4), (60.6, 46.6), (61.1, 46.8),
          (61.6, 46.85), (61.75, 46.6), (61.5, 46.3), (61.3, 46.0), (61.6, 45.7), (61.6, 45.2), (61.3, 44.7), (60.9, 44.3), (60.2, 43.8),
          (59.5, 43.5), (58.9, 43.4), (58.4, 43.45)])
lakes = [shape(f["geometry"]).buffer(0) for f in json.load(open(f"{D}/ne/ne_10m_lakes.geojson"))["features"]
         if (f["properties"].get("scalerank") if f["properties"].get("scalerank") is not None else 9) <= 4
         and f["properties"].get("featurecla") != "Reservoir" and "Aral" not in str(f["properties"].get("name"))]
WATER = unary_union([g for g in lakes if g.intersects(REG)] + [ARAL])
LAND = LAND.difference(WATER)
print("land ready", flush=True)

KHIVA = P([(58.6, 42.4), (59.2, 43.4), (60.0, 43.2), (60.6, 42.6), (61.3, 41.7), (61.7, 41.0), (61.2, 40.6), (60.4, 40.9), (59.5, 41.2),
           (58.7, 41.6), (58.4, 42.0)])
BUKHARA = P([(61.9, 39.9), (62.6, 40.4), (63.8, 40.9), (64.6, 41.2), (65.3, 40.9), (65.6, 40.2), (66.4, 39.45), (67.2, 39.3), (68.3, 39.35),
             (69.5, 39.4), (70.5, 39.5), (71.6, 39.4), (72.0, 39.2), (72.0, 37.0), (71.5, 36.0), (65.0, 36.0), (64.0, 37.8), (62.5, 39.0)])
BUKEY = P([(46.8, 48.6), (47.5, 49.8), (48.8, 50.5), (50.5, 50.6), (51.2, 50.4), (51.6, 49.6), (51.4, 48.6), (51.3, 47.5), (50.0, 46.9),
           (49.0, 46.4), (47.6, 46.6), (46.9, 47.4)])
CA = unary_union([ne[k] for k in ("KAZ", "KGZ", "UZB", "TKM", "TJK")] + [BUKEY]).intersection(LAND)
PROT = unary_union([KHIVA, BUKHARA]).intersection(CA)
RUS_CA = CA.difference(PROT)

# uyezd towns (lon, lat) per oblast — seeds of the Voronoi split
SEEDS = {
    "ob_bukey": [(47.5, 48.5), (49.5, 49.2), (48.6, 47.4)],
    "ob_ural": [(51.4, 51.2), (51.6, 49.6), (52.5, 47.3), (55.3, 47.6), (57.0, 48.9), (53.8, 49.8)],
    "ob_turgai": [(57.2, 50.4), (60.4, 48.6), (63.5, 49.6), (63.6, 52.9), (61.0, 51.6), (65.5, 47.6), (59.5, 50.0)],
    "ob_akmola": [(69.1, 54.6), (71.4, 51.2), (68.3, 50.6), (70.2, 47.6), (73.2, 49.8), (66.9, 52.6)],
    "ob_semey": [(77.0, 52.3), (80.2, 50.4), (76.0, 49.2), (78.2, 47.6), (83.8, 49.6), (82.6, 48.2), (75.6, 47.3)],
    "ob_syr": [(61.7, 45.6), (65.5, 44.8), (68.3, 43.3), (69.3, 41.3), (71.4, 42.9), (68.8, 45.6), (63.5, 45.9), (60.4, 44.2), (72.6, 45.2)],
    "ob_zhet": [(76.9, 43.3), (78.4, 44.9), (80.6, 46.0), (76.0, 41.4), (78.4, 42.5), (74.6, 42.8), (76.3, 44.6), (79.6, 44.6), (74.3, 44.6)],
    "ob_ferg": [(71.8, 40.5), (72.8, 40.6), (70.9, 40.6), (73.6, 38.4), (74.4, 39.6), (71.6, 41.0)],
    "ob_samk": [(66.95, 39.65), (67.8, 40.15), (69.6, 40.3), (66.0, 39.85), (68.7, 39.8)],
    "ob_trans": [(58.4, 37.95), (53.4, 39.5), (61.8, 37.6), (50.3, 44.5), (54.2, 43.4), (56.3, 41.3), (55.8, 38.6), (62.0, 36.2), (56.5, 44.6)],
}
# Hand-drawn oblast borders (approximate, from period maps): the Steppe / Turkestan line S, the three borders inside the Steppe,
# and the Syr Darya | Zhetysu line Z. The rest of Turkestan (Syr Darya, Fergana, Samarkand, Transcaspia) is split by a Voronoi
# diagram of uyezd towns.
from shapely.geometry import Polygon
S_LINE = [(40, 45.5), (51.0, 45.5), (58.3, 45.3), (61.2, 46.6), (64.5, 47.2), (67.5, 46.8), (70.0, 46.0), (73.0, 45.6), (74.0, 46.2),
          (77.0, 46.4), (78.6, 46.6), (79.6, 48.0), (81.8, 48.4), (84.5, 47.0), (95, 47.0)]
NORTH = Polygon(S_LINE + [(95, 60), (40, 60)])
SOUTH = RUS_CA.difference(NORTH)
BK = BUKEY.intersection(LAND)
def west_of(line):  # polygon west of a north→south polyline
    return Polygon(line + [(40, line[-1][1]), (40, line[0][1])])
U = [(56.3, 60), (56.3, 51.2), (56.6, 49.5), (58.0, 47.6), (59.5, 45.0)]
T = [(65.8, 60), (65.8, 52.0), (66.6, 49.5), (67.2, 45.0)]
A = [(75.0, 60), (73.8, 52.5), (73.6, 49.5), (74.6, 47.0), (75.0, 45.0)]
NN = RUS_CA.intersection(NORTH).difference(BK)
OB = {}
OB["ob_ural"] = NN.intersection(west_of(U))
OB["ob_turgai"] = NN.intersection(west_of(T)).difference(west_of(U))
OB["ob_akmola"] = NN.intersection(west_of(A)).difference(west_of(T))
OB["ob_semey"] = NN.difference(west_of(A))
OB["ob_bukey"] = BK
ZH = Polygon([(73.7, 50), (73.7, 45.6), (73.4, 44.2), (73.0, 43.3), (72.9, 42.3), (73.6, 41.6), (75.0, 41.0), (76.5, 40.4), (78.0, 40.0), (95, 40), (95, 50)])
OB["ob_zhet"] = SOUTH.intersection(ZH)
REST = SOUTH.difference(ZH).difference(BK)
pts, owner = [], []
for k in ("ob_syr", "ob_ferg", "ob_samk", "ob_trans"):
    for p in SEEDS[k]: pts.append(Point(p)); owner.append(k)
cells = voronoi_diagram(MultiPoint(pts), envelope=box(40, 30, 95, 60))
parts = {k: [] for k in ("ob_syr", "ob_ferg", "ob_samk", "ob_trans")}
for c in cells.geoms:
    i = next((j for j, q in enumerate(pts) if c.contains(q)), None)
    if i is None: i = min(range(len(pts)), key=lambda j: c.distance(pts[j]))
    parts[owner[i]].append(c)
for k, v in parts.items(): OB[k] = unary_union(v).intersection(REST)

R = dict(OB)
R["bukhara"] = BUKHARA.intersection(CA)
R["khiva"] = KHIVA.intersection(CA)
R["steppe"] = unary_union([OB[k] for k in ("ob_ural", "ob_turgai", "ob_akmola", "ob_semey")])
R["turk"] = unary_union([OB[k] for k in ("ob_syr", "ob_zhet", "ob_ferg", "ob_samk", "ob_trans")])
R["ca16"] = RUS_CA
R["xj"] = hb("Xinjiang")
R["persia"] = hb("Persia")
R["afg"] = hb("Afghanistan")
R["mong14"] = hb("Mongolia")
R["china14"] = hb("Manchu Empire", "Xinjiang", "Tibet", "Mongolia")

def path(g, clip=True):
    if clip: g = g.intersection(LAND)
    g = g.simplify(0.006)
    s = []
    for p in (g.geoms if hasattr(g, "geoms") else [g]):
        if not isinstance(p, Polygon) or p.area < 0.002: continue
        for ring in [p.exterior] + [r for r in p.interiors if Polygon(r).area > 0.02]:
            pts_ = []
            for lon, lat in ring.coords:
                s_ = math.sin(math.radians(max(-85, min(85, lat))))
                x = (lon + 180) / 360 * 16384; y = (0.5 - math.log((1 + s_) / (1 - s_)) / (4 * math.pi)) * 16384
                pts_.append(f"{x:.1f} {y:.1f}")
            s.append("M" + "L".join(pts_) + "Z")
    return "".join(s)

old = json.load(open(f"{HERE}/src/hist6/data/regions.json"))
out = {k: old[k] for k in ("ru14", "de14", "ah14", "ot14", "fr14", "uk14", "it14", "be14", "occ14", "kz", "iran", "mong")}
for k, g in R.items():
    out[k] = path(g, clip=k not in ("ca16",)); print(k, len(out[k]), flush=True)
# label anchors (centroid-ish, inside the shape) for the oblast names
lab = {k: [round(c.x, 2), round(c.y, 2)] for k, c in ((k, OB[k].representative_point()) for k in OB)}
print("anchors", lab)
os.makedirs(f"{HERE}/src/hist7/data", exist_ok=True)
json.dump(out, open(f"{HERE}/src/hist7/data/regions.json", "w"), separators=(",", ":"))
json.dump(lab, open(f"{HERE}/src/hist7/data/anchors.json", "w"))
print("total KB", sum(len(v) for v in out.values()) // 1024)
