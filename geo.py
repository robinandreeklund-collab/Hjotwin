"""Delad kartlogik: projektion, klippning och sortering av OpenStreetMap-data.

Anvands bade av prep.py (vanlig Python) och build.py (Blender). Enbart standardbibliotek.
"""
import json
import math
import zlib
from pathlib import Path

HERE = Path(__file__).parent
CFG = json.loads((HERE / "config.json").read_text(encoding="utf-8"))
DATA = HERE / "data"

S, W, N, E = CFG["bbox"]
LAT0, LON0 = (S + N) / 2, (W + E) / 2
MX = 111320.0 * math.cos(math.radians(LAT0))
MY = 111360.0
XMIN, XMAX = (W - LON0) * MX, (E - LON0) * MX
YMIN, YMAX = (S - LAT0) * MY, (N - LAT0) * MY


def ll2xy(lat, lon):
    return ((lon - LON0) * MX, (lat - LAT0) * MY)


def proj(p):
    return ll2xy(p["lat"], p["lon"])


def geom(g):
    return [proj(p) for p in (g or []) if p]


def h01(key, salt=""):
    """Stabil pseudo-slump 0..1 per objekt."""
    return (zlib.crc32(f"{key}|{salt}".encode()) % 100000) / 100000.0


def pick(seq, key, salt=""):
    return seq[int(h01(key, salt) * len(seq)) % len(seq)]


def hex2srgb(h):
    h = h.lstrip("#")
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def hex2lin(h):
    def f(c):
        c /= 255.0
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    return tuple(f(c) for c in hex2srgb(h))


def area(pts):
    return 0.5 * sum(pts[i][0] * pts[(i + 1) % len(pts)][1] - pts[(i + 1) % len(pts)][0] * pts[i][1]
                     for i in range(len(pts)))


def perimeter(pts):
    return sum(math.dist(pts[i], pts[(i + 1) % len(pts)]) for i in range(len(pts)))


def clean_ring(pts):
    out = []
    for p in pts:
        if not out or math.dist(p, out[-1]) > 0.02:
            out.append(p)
    if len(out) > 1 and math.dist(out[0], out[-1]) < 0.02:
        out.pop()
    if len(out) >= 3 and area(out) < 0:
        out.reverse()
    return out


def assemble(ways):
    """Satter ihop en relations delstrackor till slutna ringar."""
    ways = [list(w) for w in ways if len(w) >= 2]
    rings = []
    while ways:
        cur = ways.pop(0)
        changed = True
        while changed and math.dist(cur[0], cur[-1]) > 0.02:
            changed = False
            for i, w in enumerate(ways):
                if math.dist(cur[-1], w[0]) < 0.02:
                    cur += w[1:]
                elif math.dist(cur[-1], w[-1]) < 0.02:
                    cur += w[-2::-1]
                elif math.dist(cur[0], w[-1]) < 0.02:
                    cur = w[:-1] + cur
                elif math.dist(cur[0], w[0]) < 0.02:
                    cur = w[:0:-1] + cur
                else:
                    continue
                ways.pop(i)
                changed = True
                break
        rings.append(cur)
    return rings


def clip_poly(pts):
    """Sutherland-Hodgman mot kartutsnittet."""
    def clip(pts, inside, inter):
        out = []
        for i, cur in enumerate(pts):
            prev = pts[i - 1]
            ci, pi = inside(cur), inside(prev)
            if ci:
                if not pi:
                    out.append(inter(prev, cur))
                out.append(cur)
            elif pi:
                out.append(inter(prev, cur))
        return out

    def ix(x):
        return lambda a, b: (x, a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]))

    def iy(y):
        return lambda a, b: (a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]), y)

    for inside, inter in ((lambda p: p[0] >= XMIN, ix(XMIN)), (lambda p: p[0] <= XMAX, ix(XMAX)),
                          (lambda p: p[1] >= YMIN, iy(YMIN)), (lambda p: p[1] <= YMAX, iy(YMAX))):
        if len(pts) < 3:
            return []
        pts = clip(pts, inside, inter)
    return clean_ring(pts)


def inside_box(p, margin=0.0):
    return XMIN + margin <= p[0] <= XMAX - margin and YMIN + margin <= p[1] <= YMAX - margin


def clip_line(pts):
    parts, cur = [], []
    for p in pts:
        if inside_box(p, 2.0):
            cur.append(p)
        else:
            if len(cur) >= 2:
                parts.append(cur)
            cur = []
    if len(cur) >= 2:
        parts.append(cur)
    return parts


def point_in(p, poly):
    x, y = p
    c = False
    j = len(poly) - 1
    for i in range(len(poly)):
        xi, yi = poly[i]
        xj, yj = poly[j]
        if (yi > y) != (yj > y) and x < (xj - xi) * (y - yi) / (yj - yi) + xi:
            c = not c
        j = i
    return c


def resample(pts, step):
    """Lagger till punkter sa att inget segment ar langre an step."""
    out = [pts[0]]
    for a, b in zip(pts, pts[1:]):
        d = math.dist(a, b)
        n = max(1, int(math.ceil(d / step)))
        for k in range(1, n + 1):
            t = k / n
            out.append((a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t))
    return out


def obb(ring):
    """Minsta omskrivna rektangel. Ger (centrum, langaxel u, kortaxel v, halvlangd hu, halvbredd hv)."""
    best = None
    n = len(ring)
    for i in range(n):
        a, b = ring[i], ring[(i + 1) % n]
        dx, dy = b[0] - a[0], b[1] - a[1]
        ln = math.hypot(dx, dy)
        if ln < 0.3:
            continue
        ux, uy = dx / ln, dy / ln
        us = [p[0] * ux + p[1] * uy for p in ring]
        vs = [-p[0] * uy + p[1] * ux for p in ring]
        w, h = max(us) - min(us), max(vs) - min(vs)
        if best is None or w * h < best[0]:
            cu, cv = (max(us) + min(us)) / 2, (max(vs) + min(vs)) / 2
            best = (w * h, (cu * ux - cv * uy, cu * uy + cv * ux), (ux, uy), (-uy, ux), w / 2, h / 2)
    if best is None:
        xs, ys = [p[0] for p in ring], [p[1] for p in ring]
        return ((sum(xs) / n, sum(ys) / n), (1, 0), (0, 1), 1, 1)
    _, c, u, v, hu, hv = best
    if hv > hu:
        u, v, hu, hv = v, (-u[0], -u[1]), hv, hu
    return (c, u, v, hu, hv)


AREA_CLASS = {
    "forest": "forest", "wood": "forest", "scrub": "park",
    "grass": "park", "meadow": "park", "park": "park", "pitch": "park", "garden": "park",
    "cemetery": "park", "allotments": "park", "golf_course": "park", "playground": "park",
    "village_green": "park", "recreation_ground": "park",
    "farmland": "farmland", "farmyard": "farmland", "plant_nursery": "farmland", "orchard": "farmland",
    "residential": "residential",
    "industrial": "industrial_area", "commercial": "industrial_area", "retail": "industrial_area",
    "beach": "sand", "water": "water",
}
PATH_TYPES = ("footway", "path", "cycleway", "steps", "track", "pedestrian", "bridleway")


def load_features():
    osm = json.loads((HERE / "osm_hjo.json").read_text(encoding="utf-8"))["elements"]
    f = {"areas": {k: [] for k in ("forest", "residential", "industrial_area", "farmland", "park", "sand",
                                   "water", "island", "parking", "square")},
         "holes": {"forest": [], "farmland": [], "park": [], "residential": []},
         "buildings": [], "roads": [], "paths": [], "rails": [], "piers_line": [], "piers_area": [], "trees": []}
    for e in osm:
        t = e.get("tags", {})
        key = f"{e['type']}/{e['id']}"
        if e["type"] == "node":
            if t.get("natural") == "tree":
                p = proj(e)
                if inside_box(p, 3):
                    f["trees"].append((key, p))
            continue
        if e["type"] == "way":
            pts = geom(e.get("geometry"))
            closed = len(pts) >= 4 and math.dist(pts[0], pts[-1]) < 0.02
            outers, inners = ([pts] if closed else []), []
        else:
            outers = assemble([geom(m.get("geometry")) for m in e["members"] if m.get("role") != "inner"])
            inners = assemble([geom(m.get("geometry")) for m in e["members"] if m.get("role") == "inner"])
            pts, closed = [], bool(outers)

        if "building" in t:
            for ring in outers:
                ring = clean_ring(ring)
                if len(ring) >= 3:
                    f["buildings"].append((key, t, ring))
            continue
        if "highway" in t and e["type"] == "way":
            hw = t["highway"]
            if t.get("area") == "yes" or (closed and hw == "pedestrian"):
                ring = clip_poly(clean_ring(pts))
                if len(ring) >= 3:
                    f["areas"]["square"].append((key, ring))
                continue
            target = f["paths"] if hw in PATH_TYPES else f["roads"]
            for part in clip_line(pts):
                target.append((key, hw, part))
            continue
        if "railway" in t and e["type"] == "way":
            if t["railway"] in ("rail", "narrow_gauge", "preserved", "light_rail"):
                for part in clip_line(pts):
                    f["rails"].append(part)
            continue
        if t.get("man_made") in ("pier", "breakwater", "groyne"):
            if closed:
                ring = clip_poly(clean_ring(pts))
                if len(ring) >= 3:
                    f["piers_area"].append((t["man_made"], ring))
            else:
                for part in clip_line(pts):
                    f["piers_line"].append((t["man_made"], part))
            continue
        if t.get("amenity") == "parking":
            for ring in outers:
                ring = clip_poly(clean_ring(ring))
                if len(ring) >= 3:
                    f["areas"]["parking"].append((key, ring))
            continue
        cls = AREA_CLASS.get(t.get("natural")) or AREA_CLASS.get(t.get("landuse")) or AREA_CLASS.get(t.get("leisure"))
        if not cls:
            continue
        for ring in outers:
            ring = clip_poly(clean_ring(ring))
            if len(ring) >= 3:
                f["areas"][cls].append((key, ring))
        for ring in inners:
            ring = clip_poly(clean_ring(ring))
            if len(ring) >= 3:
                if cls == "water":
                    f["areas"]["island"].append((key, ring))
                elif cls in f["holes"]:
                    f["holes"][cls].append(ring)
    return f
