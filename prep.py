"""Forbereder terrang och markkarta for Hjo-modellen.

Kor:  python prep.py
Skapar i data/:
  height.npy   hojdrutnat (meter over havet), rad = y stigande, kolumn = x stigande
  cls.npy      klasskarta 1 m/px (0 mark, 1 hus, 2 vag, 3 skog, 4 bostadsomrade, 5 park,
               6 aker, 7 industri, 8 vatten, 9 sand, 10 parkering/torg)
  ground.png   markfarger som laggs pa terrangen
  meta.json    rutnatsstorlek och Vatterns niva
Hojddata: Terrain Tiles (oppen data pa AWS, Mapzen/Tilezen-format "terrarium").
"""
import io
import json
import math
import urllib.request

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

import geo
from geo import CFG, DATA, XMIN, XMAX, YMIN, YMAX, LAT0, LON0, MX, MY

Image.MAX_IMAGE_PIXELS = None
DATA.mkdir(exist_ok=True)
(DATA / "tiles").mkdir(exist_ok=True)
F = geo.load_features()
G = CFG["grid"]

# ------------------------------------------------------------------ hojdmodell
nx = int(round((XMAX - XMIN) / G)) + 1
ny = int(round((YMAX - YMIN) / G)) + 1
xs = np.linspace(XMIN, XMAX, nx)
ys = np.linspace(YMIN, YMAX, ny)
lon = LON0 + xs / MX
lat = LAT0 + ys / MY
Z = CFG["dem_zoom"]
n = 2 ** Z
tx = (lon + 180.0) / 360.0 * n
ty = (1.0 - np.arcsinh(np.tan(np.radians(lat))) / math.pi) / 2.0 * n
tx0, tx1 = int(tx.min()), int(tx.max())
ty0, ty1 = int(ty.min()), int(ty.max())
mosaic = np.zeros(((ty1 - ty0 + 1) * 256, (tx1 - tx0 + 1) * 256), dtype=np.float32)
for yy in range(ty0, ty1 + 1):
    for xx in range(tx0, tx1 + 1):
        path = DATA / "tiles" / f"{Z}_{xx}_{yy}.png"
        if not path.exists():
            url = f"https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{Z}/{xx}/{yy}.png"
            req = urllib.request.Request(url, headers={"User-Agent": "osm-city-builder/1.0"})
            path.write_bytes(urllib.request.urlopen(req, timeout=60).read())
        a = np.asarray(Image.open(io.BytesIO(path.read_bytes())).convert("RGB"), dtype=np.float32)
        h = a[:, :, 0] * 256.0 + a[:, :, 1] + a[:, :, 2] / 256.0 - 32768.0
        mosaic[(yy - ty0) * 256:(yy - ty0 + 1) * 256, (xx - tx0) * 256:(xx - tx0 + 1) * 256] = h
px = (tx - tx0) * 256.0 - 0.5
py = (ty - ty0) * 256.0 - 0.5
PX, PY = np.meshgrid(px, py)
x0 = np.clip(np.floor(PX).astype(int), 0, mosaic.shape[1] - 2)
y0 = np.clip(np.floor(PY).astype(int), 0, mosaic.shape[0] - 2)
fx, fy = np.clip(PX - x0, 0, 1), np.clip(PY - y0, 0, 1)
H = (mosaic[y0, x0] * (1 - fx) * (1 - fy) + mosaic[y0, x0 + 1] * fx * (1 - fy)
     + mosaic[y0 + 1, x0] * (1 - fx) * fy + mosaic[y0 + 1, x0 + 1] * fx * fy)


def box_blur(a, r):
    for axis in (0, 1):
        pad = [(0, 0), (0, 0)]
        pad[axis] = (r + 1, r)
        c = np.cumsum(np.pad(a, pad, mode="edge"), axis=axis, dtype=np.float64)
        k = 2 * r + 1
        a = ((c[k:, :] - c[:-k, :]) if axis == 0 else (c[:, k:] - c[:, :-k])) / k
    return a.astype(np.float32)


def raster(size, draw_fn, mode="L", fill=0):
    img = Image.new(mode, size, fill)
    draw_fn(ImageDraw.Draw(img))
    return img


def to_px(ring, w, h):
    return [((x - XMIN) / (XMAX - XMIN) * w, (YMAX - y) / (YMAX - YMIN) * h) for x, y in ring]


lakes = [r for _, r in F["areas"]["water"] if abs(geo.area(r)) > 2.0e5]
ponds = [r for _, r in F["areas"]["water"] if abs(geo.area(r)) <= 2.0e5]
islands = [r for _, r in F["areas"]["island"]]


def draw_lake(d, w, h, val):
    for r in lakes:
        d.polygon(to_px(r, w, h), fill=val)
    for r in islands:
        d.polygon(to_px(r, w, h), fill=0)


lake_mask = np.flipud(np.asarray(raster((nx, ny), lambda d: draw_lake(d, nx, ny, 255)))) > 0
lake_level = float(np.median(H[lake_mask])) if lake_mask.any() else float(H.min())
for _ in range(3):
    H = box_blur(H, 4)
H = np.where(lake_mask, lake_level - 2.5, np.maximum(H, lake_level + 0.55))
for _ in range(2):
    H = box_blur(H, 1)
H = np.where(lake_mask, np.minimum(H, lake_level - 0.25), np.maximum(H, lake_level + 0.25))
H = (H - lake_level) * CFG["z_scale"] + lake_level
np.save(DATA / "height.npy", H.astype(np.float32))
print(f"DEM {nx}x{ny} lake={lake_level:.1f} m  min={H.min():.1f} max={H.max():.1f}")

# ------------------------------------------------------------------ klasskarta 1 m/px
W1, H1 = int(round(XMAX - XMIN)), int(round(YMAX - YMIN))
RW = CFG["road_widths"]


def draw_cls(d):
    def polys(name, val):
        for _, r in F["areas"][name]:
            d.polygon(to_px(r, W1, H1), fill=val)
    polys("forest", 3)
    for r in F["holes"]["forest"]:
        d.polygon(to_px(r, W1, H1), fill=0)
    polys("farmland", 6)
    for r in F["holes"]["farmland"]:
        d.polygon(to_px(r, W1, H1), fill=0)
    polys("residential", 4)
    polys("industrial_area", 7)
    polys("park", 5)
    polys("sand", 9)
    polys("parking", 10)
    polys("square", 10)
    for r in ponds:
        d.polygon(to_px(r, W1, H1), fill=8)
    draw_lake(d, W1, H1, 8)
    for r in islands:
        d.polygon(to_px(r, W1, H1), fill=5)
    for _, hw, pts in F["roads"]:
        d.line(to_px(pts, W1, H1), fill=2, width=int(RW.get(hw.replace("_link", ""), 5) + 3), joint="curve")
    for _, hw, pts in F["paths"]:
        d.line(to_px(pts, W1, H1), fill=2, width=int(RW.get(hw, 1.5) + 2), joint="curve")
    for _, _, ring in F["buildings"]:
        p = to_px(ring, W1, H1)
        d.polygon(p, fill=1)
        d.line(p + [p[0]], fill=1, width=4)


cls = np.flipud(np.asarray(raster((W1, H1), draw_cls)))
np.save(DATA / "cls.npy", cls.astype(np.uint8))

# ------------------------------------------------------------------ markfarger
R = CFG["texture_m_per_px"]
WT, HT = int(round((XMAX - XMIN) / R)), int(round((YMAX - YMIN) / R))
GC = {k: (geo.hex2srgb(v) if isinstance(v, str) else [geo.hex2srgb(c) for c in v]) for k, v in CFG["ground_colors"].items()}


def draw_ground(d):
    def polys(name, col):
        for _, r in F["areas"][name]:
            d.polygon(to_px(r, WT, HT), fill=col)
    polys("forest", GC["forest"])
    for r in F["holes"]["forest"]:
        d.polygon(to_px(r, WT, HT), fill=GC["ground"])
    for key, r in F["areas"]["farmland"]:
        d.polygon(to_px(r, WT, HT), fill=geo.pick(GC["farmland"], key, "field"))
    for r in F["holes"]["farmland"]:
        d.polygon(to_px(r, WT, HT), fill=GC["ground"])
    polys("residential", GC["residential"])
    polys("industrial_area", GC["industrial_area"])
    polys("park", GC["park"])
    polys("sand", GC["sand"])
    for r in ponds:
        d.polygon(to_px(r, WT, HT), fill=GC["pond"])
    for r in lakes:
        d.polygon(to_px(r, WT, HT), fill=GC["lakebed"])
    for r in islands:
        d.polygon(to_px(r, WT, HT), fill=GC["park"])
    for _, hw, pts in F["roads"]:
        w = RW.get(hw.replace("_link", ""), 5) + 2.4
        d.line(to_px(pts, WT, HT), fill=GC["verge"], width=int(w / R), joint="curve")
    polys("parking", GC["parking"])
    polys("square", GC["square"])
    for _, _, ring in F["buildings"]:
        p = to_px(ring, WT, HT)
        d.line(p + [p[0]], fill=GC["verge"], width=int(1.6 / R))


ground = raster((WT, HT), draw_ground, "RGB", GC["ground"]).filter(ImageFilter.GaussianBlur(1.6))
ground.save(DATA / "ground.png")
ground.resize((WT // 8, HT // 8)).save(DATA / "ground_preview.png")
(DATA / "meta.json").write_text(json.dumps({"nx": nx, "ny": ny, "lake_level": lake_level, "W1": W1, "H1": H1}))
print(f"GROUND {WT}x{HT}  CLS {W1}x{H1}  buildings={len(F['buildings'])} roads={len(F['roads'])} "
      f"parking={len(F['areas']['parking'])} squares={len(F['areas']['square'])} lakes={len(lakes)} ponds={len(ponds)}")
