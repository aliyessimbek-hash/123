"""Oil/China episode — modern countries (Natural Earth 1:50m, public domain) → src/hist5/data/regions.json {id: svg path, world units = z6 px}."""
import json, math, os
from shapely.geometry import shape, box
from shapely.ops import unary_union
HERE = os.path.dirname(os.path.abspath(__file__))
F = json.load(open(f"{HERE}/data_hist/ne/ne_50m_admin_0_countries.geojson"))["features"]
G = {f["properties"]["ADM0_A3"]: shape(f["geometry"]).buffer(0) for f in F}
EU = [f["properties"]["ADM0_A3"] for f in F if f["properties"].get("CONTINENT") == "Europe" and f["properties"]["ADM0_A3"] not in ("RUS", "BLR", "UKR", "MDA")]
WORLD = 16384
def wp(lon, lat):
    s = math.sin(math.radians(max(-85, min(85, lat))))
    return (lon + 180) / 360 * WORLD, (0.5 - math.log((1 + s) / (1 - s)) / (4 * math.pi)) * WORLD
def path(g, tol=0.02):
    g = g.intersection(box(-179.9, -60, 179.9, 84)).simplify(tol, preserve_topology=True)
    polys = [g] if g.geom_type == "Polygon" else list(getattr(g, "geoms", []))
    out = []
    for p in polys:
        if p.is_empty or p.area < 0.003: continue
        for ring in [p.exterior] + list(p.interiors):
            pts = [wp(x, y) for x, y in ring.coords]
            out.append("M" + "L".join(f"{x:.1f},{y:.1f}" for x, y in pts) + "Z")
    return "".join(out)
R = {}
one = {"iran": "IRN", "saudi": "SAU", "uae": "ARE", "oman": "OMN", "qatar": "QAT", "kuwait": "KWT", "iraq": "IRQ", "bahrain": "BHR", "yemen": "YEM",
       "usa": "USA", "japan": "JPN", "china": "CHN", "taiwan": "TWN", "russia": "RUS", "india": "IND", "kz": "KAZ", "ukraine": "UKR", "malaysia": "MYS",
       "indonesia": "IDN", "singapore": "SGP", "korea": "KOR", "vietnam": "VNM", "thai": "THA", "phil": "PHL", "france": "FRA", "germany": "DEU",
       "uk": "GBR", "italy": "ITA", "spain": "ESP", "venez": "VEN", "canada": "CAN", "brazil": "BRA", "egypt": "EGY", "turkey": "TUR", "pak": "PAK",
       "afg": "AFG", "turkmen": "TKM", "uzb": "UZB", "mongolia": "MNG", "myanmar": "MMR", "bangla": "BGD", "aus": "AUS", "norway": "NOR"}
for k, a in one.items(): R[k] = path(G[a])
R["china_all"] = path(unary_union([G["CHN"], G["HKG"], G["MAC"]]))
R["europe"] = path(unary_union([G[a] for a in EU if a in G]).intersection(box(-25, 34, 45, 72)))
R["eu5"] = path(unary_union([G[a] for a in ("DEU", "FRA", "GBR", "ITA", "ESP")]))
R["gulf"] = path(unary_union([G[a] for a in ("SAU", "ARE", "OMN", "QAT", "KWT", "IRQ", "BHR")]))
R["asia_imp"] = path(unary_union([G[a] for a in ("JPN", "KOR", "IND", "THA", "VNM", "PHL", "MYS", "IDN", "PAK", "BGD", "TWN")]))
os.makedirs(f"{HERE}/src/hist5/data", exist_ok=True)
json.dump(R, open(f"{HERE}/src/hist5/data/regions.json", "w"))
print({k: len(v) for k, v in R.items()}, sum(len(v) for v in R.values()))
