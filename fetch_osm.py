"""Hamtar OpenStreetMap-data for Hjo tatort via Overpass och sparar som osm_hjo.json.

Kor:  python fetch_osm.py
"""
import json
import sys
import urllib.parse
import urllib.request
from pathlib import Path

HERE = Path(__file__).parent
CFG = json.loads((HERE / "config.json").read_text(encoding="utf-8"))
S, W, N, E = CFG["bbox"]  # syd, vast, nord, ost
BBOX = f"{S},{W},{N},{E}"

QUERY = f"""
[out:json][timeout:120];
(
  way["building"]({BBOX});
  relation["building"]({BBOX});
  way["highway"]({BBOX});
  way["railway"]({BBOX});
  way["natural"~"water|wood|coastline|scrub|beach"]({BBOX});
  relation["natural"~"water|wood"]({BBOX});
  way["waterway"]({BBOX});
  way["landuse"]({BBOX});
  relation["landuse"]({BBOX});
  way["leisure"~"park|pitch|garden|marina|golf_course|playground"]({BBOX});
  way["man_made"~"pier|breakwater|groyne"]({BBOX});
  node["natural"="tree"]({BBOX});
  way["amenity"="parking"]({BBOX});
  relation["amenity"="parking"]({BBOX});
);
out geom;
"""

ENDPOINTS = [
    "https://overpass-api.de/api/interpreter",
    "https://overpass.kumi.systems/api/interpreter",
    "https://overpass.private.coffee/api/interpreter",
]

data = None
for url in ENDPOINTS:
    try:
        req = urllib.request.Request(
            url,
            data=urllib.parse.urlencode({"data": QUERY}).encode(),
            headers={"User-Agent": "osm-city-builder/1.0"},
        )
        with urllib.request.urlopen(req, timeout=180) as r:
            data = json.loads(r.read().decode("utf-8"))
        print("OK from", url)
        break
    except Exception as exc:  # noqa: BLE001
        print("FAIL", url, exc)

if data is None:
    sys.exit("Ingen Overpass-server svarade.")

(HERE / "osm_hjo.json").write_text(json.dumps(data), encoding="utf-8")
els = data["elements"]
count = {}
for e in els:
    t = e.get("tags", {})
    for k in ("building", "highway", "natural", "landuse", "leisure", "waterway", "railway", "man_made"):
        if k in t:
            count[k] = count.get(k, 0) + 1
            break
print("ELEMENTS", len(els), count)
