"""Bygger en detaljerad 3D-modell av Hjo fran OpenStreetMap + hojddata.

Forst:  python fetch_osm.py   och   python prep.py
Sedan:  blender --background --python build.py -- --render hamnen,trastaden --samples 96

Matt, farger och paletter ligger i config.json. Enskilda hus styrs i overrides.json
(nyckel "way/<id>": wall, roof, mat, roof_mat, levels, eave, roof_type, pitch).
Enheter: meter. X = ost, Y = nord, Z = meter over havet.
"""
import argparse
import json
import math
import sys
from pathlib import Path

import bmesh
import bpy
import numpy as np
from mathutils import Vector

HERE = Path(__file__).parent
sys.path.insert(0, str(HERE))
import geo  # noqa: E402
from geo import CFG, DATA, XMIN, XMAX, YMIN, YMAX, h01, pick, hex2lin  # noqa: E402

argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
ap = argparse.ArgumentParser()
ap.add_argument("--render", default="hamnen", help="kommaseparerade kameranamn, eller none")
ap.add_argument("--samples", type=int, default=96)
ap.add_argument("--res", default="1920x1080")
ap.add_argument("--version", default="v002")
ap.add_argument("--nosave", action="store_true")
args = ap.parse_args(argv)

F = geo.load_features()
META = json.loads((DATA / "meta.json").read_text())
HT = np.load(DATA / "height.npy")
CLS = np.load(DATA / "cls.npy")
NY, NX = HT.shape
LAKE = META["lake_level"]
ov_path = HERE / "overrides.json"
OVERRIDES = json.loads(ov_path.read_text(encoding="utf-8")) if ov_path.exists() else {}
PAL = {k: ([hex2lin(c) for c in v] if isinstance(v, list) else hex2lin(v)) for k, v in CFG["palettes"].items()}
RW = CFG["road_widths"]
OLD_C = geo.ll2xy(CFG["old_town"]["lat"], CFG["old_town"]["lon"])
OLD_R = CFG["old_town"]["radius"]
EAVE = CFG["eave_overhang"]
rng = np.random.default_rng(11)


def H(x, y):
    fx = min(max((x - XMIN) / (XMAX - XMIN) * (NX - 1), 0.0), NX - 1.001)
    fy = min(max((y - YMIN) / (YMAX - YMIN) * (NY - 1), 0.0), NY - 1.001)
    i, j = int(fx), int(fy)
    a, b = fx - i, fy - j
    return float(HT[j, i] * (1 - a) * (1 - b) + HT[j, i + 1] * a * (1 - b)
                 + HT[j + 1, i] * (1 - a) * b + HT[j + 1, i + 1] * a * b)


def Hv(x, y):
    fx = np.clip((x - XMIN) / (XMAX - XMIN) * (NX - 1), 0.0, NX - 1.001)
    fy = np.clip((y - YMIN) / (YMAX - YMIN) * (NY - 1), 0.0, NY - 1.001)
    i, j = fx.astype(int), fy.astype(int)
    a, b = fx - i, fy - j
    return (HT[j, i] * (1 - a) * (1 - b) + HT[j, i + 1] * a * (1 - b)
            + HT[j + 1, i] * (1 - a) * b + HT[j + 1, i + 1] * a * b)


def cls_at(x, y):
    i = min(max(int(x - XMIN), 0), CLS.shape[1] - 1)
    j = min(max(int(y - YMIN), 0), CLS.shape[0] - 1)
    return int(CLS[j, i])


# ================================================================ mesh-hjalpare
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.unit_settings.system = "METRIC"


def set_uv(me, uvs):
    layer = me.uv_layers.new(name="uv")
    flat = np.asarray(uvs, dtype=np.float32).ravel()
    try:
        layer.uv.foreach_set("vector", flat)
    except Exception:  # noqa: BLE001
        layer.data.foreach_set("uv", flat)


def link(name, me, mats, smooth=False):
    for m in mats:
        me.materials.append(m)
    if smooth:
        me.polygons.foreach_set("use_smooth", np.ones(len(me.polygons), dtype=bool))
        if hasattr(me, "shade_smooth"):
            me.shade_smooth()
    ob = bpy.data.objects.new(name, me)
    scene.collection.objects.link(ob)
    return ob


class Batch:
    """Samlar polygoner (egna horn per yta) och gor ett mesh av dem pa en gang."""

    def __init__(self):
        self.v, self.n, self.col, self.uv, self.mat = [], [], [], [], []

    def poly(self, pts, col=(1, 1, 1), uvs=None, mat=0):
        self.v.extend(pts)
        self.n.append(len(pts))
        self.col.append(col)
        self.mat.append(mat)
        self.uv.extend(uvs if uvs else [(0.0, 5.0)] * len(pts))

    def prism(self, c, u, v, outline, z0, z1, col, mat=0, bottom=False):
        """Extruderar en 2D-kontur (i lokala u/v-axlar runt c) mellan z0 och z1."""
        pts = [(c[0] + u[0] * a + v[0] * b, c[1] + u[1] * a + v[1] * b) for a, b in outline]
        n = len(pts)
        for i in range(n):
            p, q = pts[i], pts[(i + 1) % n]
            self.poly([(p[0], p[1], z0), (q[0], q[1], z0), (q[0], q[1], z1), (p[0], p[1], z1)], col, mat=mat)
        self.poly([(p[0], p[1], z1) for p in pts], col, mat=mat)
        if bottom:
            self.poly([(p[0], p[1], z0) for p in reversed(pts)], col, mat=mat)

    def box(self, c, u, v, lu, lv, z0, z1, col, mat=0, bottom=False):
        a, b = lu / 2, lv / 2
        self.prism(c, u, v, [(-a, -b), (a, -b), (a, b), (-a, b)], z0, z1, col, mat, bottom)

    def pyramid(self, c, u, v, half, z0, z1, col, mat=0):
        pts = [(c[0] + u[0] * a + v[0] * b, c[1] + u[1] * a + v[1] * b)
               for a, b in ((-half, -half), (half, -half), (half, half), (-half, half))]
        for i in range(4):
            p, q = pts[i], pts[(i + 1) % 4]
            self.poly([(p[0], p[1], z0), (q[0], q[1], z0), (c[0], c[1], z1)], col, mat=mat)

    def build(self, name, mats, smooth=False):
        me = bpy.data.meshes.new(name)
        if not self.n:
            return link(name, me, mats)
        verts = np.asarray(self.v, dtype=np.float32)
        counts = np.asarray(self.n, dtype=np.int32)
        starts = np.concatenate(([0], np.cumsum(counts)[:-1])).astype(np.int32)
        me.vertices.add(len(verts))
        me.vertices.foreach_set("co", verts.ravel())
        me.loops.add(len(verts))
        me.loops.foreach_set("vertex_index", np.arange(len(verts), dtype=np.int32))
        me.polygons.add(len(counts))
        me.polygons.foreach_set("loop_start", starts)
        me.polygons.foreach_set("material_index", np.asarray(self.mat, dtype=np.int32))
        me.update(calc_edges=True)
        cols = np.ones((len(counts), 4), dtype=np.float32)
        cols[:, :3] = np.asarray(self.col, dtype=np.float32)
        me.color_attributes.new("col", "FLOAT_COLOR", "FACE").data.foreach_set("color", cols.ravel())
        set_uv(me, self.uv)
        return link(name, me, mats, smooth)


def tri_mesh(name, verts, tris, mats, cols=None, uvs=None, smooth=False):
    me = bpy.data.meshes.new(name)
    verts = np.asarray(verts, dtype=np.float32).reshape(-1, 3)
    tris = np.asarray(tris, dtype=np.int32).reshape(-1, 3)
    me.vertices.add(len(verts))
    me.vertices.foreach_set("co", verts.ravel())
    me.loops.add(tris.size)
    me.loops.foreach_set("vertex_index", tris.ravel())
    me.polygons.add(len(tris))
    me.polygons.foreach_set("loop_start", np.arange(0, tris.size, 3, dtype=np.int32))
    me.update(calc_edges=True)
    if cols is not None:
        c = np.ones((len(tris), 4), dtype=np.float32)
        c[:, :3] = cols
        me.color_attributes.new("col", "FLOAT_COLOR", "FACE").data.foreach_set("color", c.ravel())
    if uvs is not None:
        set_uv(me, uvs)
    return link(name, me, mats, smooth)


# ================================================================ material
def new_mat(name):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    bsdf = next(n for n in nt.nodes if n.type == "BSDF_PRINCIPLED")
    return m, nt, bsdf


def node(nt, kind, **props):
    n = nt.nodes.new(kind)
    for k, v in props.items():
        setattr(n, k, v)
    return n


def math_node(nt, op, a, b=None):
    n = node(nt, "ShaderNodeMath", operation=op)
    for idx, val in enumerate((a, b)):
        if val is None:
            continue
        if isinstance(val, (int, float)):
            n.inputs[idx].default_value = val
        else:
            nt.links.new(val, n.inputs[idx])
    return n.outputs[0]


def uv_xy(nt):
    uv = node(nt, "ShaderNodeUVMap", uv_map="uv")
    sep = node(nt, "ShaderNodeSeparateXYZ")
    nt.links.new(uv.outputs["UV"], sep.inputs[0])
    return uv.outputs["UV"], sep.outputs["X"], sep.outputs["Y"]


def scale_color(nt, color, factor):
    vm = node(nt, "ShaderNodeVectorMath", operation="SCALE")
    nt.links.new(color, vm.inputs[0])
    if isinstance(factor, (int, float)):
        vm.inputs["Scale"].default_value = factor
    else:
        nt.links.new(factor, vm.inputs["Scale"])
    return vm.outputs[0]


def noise(nt, scale, detail=2.0, coord="Object"):
    tc = node(nt, "ShaderNodeTexCoord")
    nz = node(nt, "ShaderNodeTexNoise")
    nz.inputs["Scale"].default_value = scale
    nz.inputs["Detail"].default_value = detail
    nt.links.new(tc.outputs[coord], nz.inputs["Vector"])
    return nz.outputs["Fac"] if "Fac" in nz.outputs else nz.outputs[0]


def bump(nt, bsdf, height, strength=0.3, distance=0.03):
    b = node(nt, "ShaderNodeBump")
    b.inputs["Strength"].default_value = strength
    b.inputs["Distance"].default_value = distance
    nt.links.new(height, b.inputs["Height"])
    nt.links.new(b.outputs["Normal"], bsdf.inputs["Normal"])


def mat_wall(name, kind):
    """Fasad: farg fran attributet col, sockel nertill, monster per material."""
    m, nt, bsdf = new_mat(name)
    col = node(nt, "ShaderNodeAttribute", attribute_name="col").outputs["Color"]
    uv, ux, uy = uv_xy(nt)
    var = math_node(nt, "ADD", math_node(nt, "MULTIPLY", noise(nt, 0.35, 3.0), 0.22), 0.89)
    col = scale_color(nt, col, var)
    rough = 0.75
    if kind == "wood":       # staende panel
        s = math_node(nt, "SINE", math_node(nt, "MULTIPLY", ux, 2 * math.pi / 0.16))
        bump(nt, bsdf, math_node(nt, "POWER", math_node(nt, "ABSOLUTE", s), 0.35), 0.5, 0.012)
        rough = 0.62
    elif kind == "brick":
        br = node(nt, "ShaderNodeTexBrick")
        br.inputs["Scale"].default_value = 1.0
        br.inputs["Brick Width"].default_value = 0.25
        br.inputs["Row Height"].default_value = 0.075
        br.inputs["Mortar Size"].default_value = 0.012
        br.inputs["Mortar"].default_value = (0.55, 0.53, 0.50, 1)
        nt.links.new(uv, br.inputs["Vector"])
        nt.links.new(col, br.inputs["Color1"])
        nt.links.new(scale_color(nt, col, 0.78), br.inputs["Color2"])
        col = br.outputs["Color"]
        bump(nt, bsdf, br.outputs["Fac"], -0.35, 0.01)
        rough = 0.85
    elif kind == "sheet":    # korrugerad plat
        s = math_node(nt, "SINE", math_node(nt, "MULTIPLY", ux, 2 * math.pi / 0.3))
        bump(nt, bsdf, s, 0.35, 0.02)
        rough = 0.45
    else:                    # puts
        bump(nt, bsdf, noise(nt, 6.0, 4.0), 0.12, 0.01)
        rough = 0.9
    found = node(nt, "ShaderNodeMix", data_type="RGBA")
    nt.links.new(math_node(nt, "LESS_THAN", uy, 0.38), found.inputs["Factor"])
    nt.links.new(col, found.inputs["A"])
    found.inputs["B"].default_value = (0.20, 0.20, 0.19, 1)
    nt.links.new(found.outputs["Result"], bsdf.inputs["Base Color"])
    bsdf.inputs["Roughness"].default_value = rough
    return m


def mat_roof(name, kind):
    m, nt, bsdf = new_mat(name)
    col = node(nt, "ShaderNodeAttribute", attribute_name="col").outputs["Color"]
    uv, ux, uy = uv_xy(nt)
    var = math_node(nt, "ADD", math_node(nt, "MULTIPLY", noise(nt, 1.3, 4.0), 0.4), 0.8)
    nt.links.new(scale_color(nt, col, var), bsdf.inputs["Base Color"])
    if kind == "tile":
        rows = math_node(nt, "FRACT", math_node(nt, "MULTIPLY", uy, 1 / 0.34))
        cols_ = math_node(nt, "ABSOLUTE", math_node(nt, "SINE", math_node(nt, "MULTIPLY", ux, math.pi / 0.24)))
        bump(nt, bsdf, math_node(nt, "ADD", math_node(nt, "MULTIPLY", rows, -0.6), cols_), 0.7, 0.03)
        bsdf.inputs["Roughness"].default_value = 0.7
    elif kind == "sheet":
        s = math_node(nt, "POWER", math_node(nt, "ABSOLUTE", math_node(nt, "SINE", math_node(nt, "MULTIPLY", ux, math.pi / 0.55))), 12.0)
        bump(nt, bsdf, s, 0.6, 0.03)
        bsdf.inputs["Roughness"].default_value = 0.35
        bsdf.inputs["Metallic"].default_value = 0.55
    else:
        bump(nt, bsdf, noise(nt, 4.0, 3.0), 0.15, 0.01)
        bsdf.inputs["Roughness"].default_value = 0.92
    return m


def mat_attr(name, rough=0.8, metallic=0.0, vary=0.0):
    m, nt, bsdf = new_mat(name)
    col = node(nt, "ShaderNodeAttribute", attribute_name="col").outputs["Color"]
    if vary:
        col = scale_color(nt, col, math_node(nt, "ADD", math_node(nt, "MULTIPLY", noise(nt, 0.8, 3.0), vary), 1 - vary / 2))
    nt.links.new(col, bsdf.inputs["Base Color"])
    bsdf.inputs["Roughness"].default_value = rough
    bsdf.inputs["Metallic"].default_value = metallic
    return m


def mat_plain(name, color, rough=0.8, noise_scale=0.0, amount=0.3, bump_s=0.0):
    m, nt, bsdf = new_mat(name)
    bsdf.inputs["Base Color"].default_value = (*color, 1)
    bsdf.inputs["Roughness"].default_value = rough
    if noise_scale:
        nz = noise(nt, noise_scale, 5.0)
        rgb = node(nt, "ShaderNodeRGB")
        rgb.outputs[0].default_value = (*color, 1)
        nt.links.new(scale_color(nt, rgb.outputs[0], math_node(nt, "ADD", math_node(nt, "MULTIPLY", nz, amount), 1 - amount / 2)),
                     bsdf.inputs["Base Color"])
        if bump_s:
            bump(nt, bsdf, nz, bump_s, 0.02)
    return m


def mat_ground():
    m, nt, bsdf = new_mat("Mark")
    img = bpy.data.images.load(str(DATA / "ground.png"))
    tex = node(nt, "ShaderNodeTexImage", image=img, extension="EXTEND")
    nt.links.new(node(nt, "ShaderNodeUVMap", uv_map="uv").outputs["UV"], tex.inputs["Vector"])
    big, mid, fine = noise(nt, 0.012, 3.0), noise(nt, 0.11, 4.0), noise(nt, 1.6, 5.0)
    f = math_node(nt, "ADD", math_node(nt, "MULTIPLY", big, 0.28), math_node(nt, "MULTIPLY", mid, 0.22))
    f = math_node(nt, "ADD", math_node(nt, "ADD", f, math_node(nt, "MULTIPLY", fine, 0.30)), 0.60)
    nt.links.new(scale_color(nt, tex.outputs["Color"], f), bsdf.inputs["Base Color"])
    bump(nt, bsdf, fine, 0.25, 0.08)
    bsdf.inputs["Roughness"].default_value = 0.95
    return m


def mat_water():
    m, nt, bsdf = new_mat("Vatten")
    bsdf.inputs["Base Color"].default_value = (0.010, 0.050, 0.075, 1)
    bsdf.inputs["Roughness"].default_value = 0.045
    w1, w2 = noise(nt, 0.09, 6.0), noise(nt, 0.7, 3.0)
    bump(nt, bsdf, math_node(nt, "ADD", w1, math_node(nt, "MULTIPLY", w2, 0.25)), 0.22, 0.6)
    return m


def mat_glass():
    m, nt, bsdf = new_mat("Glas")
    bsdf.inputs["Base Color"].default_value = (0.015, 0.022, 0.03, 1)
    bsdf.inputs["Roughness"].default_value = 0.04
    return m


# ================================================================ terrang
xs = np.linspace(XMIN, XMAX, NX, dtype=np.float32)
ys = np.linspace(YMIN, YMAX, NY, dtype=np.float32)
GX, GY = np.meshgrid(xs, ys)
tv = np.stack([GX, GY, HT], axis=-1).reshape(-1, 3)
idx = np.arange(NX * NY, dtype=np.int32).reshape(NY, NX)
a_, b_, c_, d_ = idx[:-1, :-1].ravel(), idx[:-1, 1:].ravel(), idx[1:, 1:].ravel(), idx[1:, :-1].ravel()
tt = np.concatenate([np.stack([a_, b_, c_], 1), np.stack([a_, c_, d_], 1)])
tuv = np.stack([(tv[:, 0] - XMIN) / (XMAX - XMIN), (tv[:, 1] - YMIN) / (YMAX - YMIN)], 1)[tt.ravel()]
tri_mesh("Terrang", tv, tt, [mat_ground()], uvs=tuv, smooth=True)

zfloor = float(HT.min()) - 45.0
sk = Batch()
border = ([(x, YMIN) for x in xs] + [(XMAX, y) for y in ys[1:]]
          + [(x, YMAX) for x in xs[::-1][1:]] + [(XMIN, y) for y in ys[::-1][1:]])
for p, q in zip(border, border[1:]):
    sk.poly([(p[0], p[1], zfloor), (q[0], q[1], zfloor), (q[0], q[1], max(H(*q), LAKE)), (p[0], p[1], max(H(*p), LAKE))])
sk.poly([(XMIN, YMIN, zfloor), (XMIN, YMAX, zfloor), (XMAX, YMAX, zfloor), (XMAX, YMIN, zfloor)])
sk.build("Sockel", [mat_plain("Sockel", (0.10, 0.085, 0.07), 0.9)])

wb = Batch()
FAR = 70000.0
wb.poly([(-FAR, -FAR, LAKE), (FAR, -FAR, LAKE), (FAR, FAR, LAKE), (-FAR, FAR, LAKE)])
wb.build("Vatten", [mat_water()])

# landskapet fortsatter utanfor utsnittet (annars syns horisonten bakom modellen)
fl_b = Batch()
for (edge, out) in ((([(x, YMIN) for x in xs]), (0, -FAR)), (([(x, YMAX) for x in xs[::-1]]), (0, FAR)),
                    (([(XMIN, y) for y in ys[::-1]]), (-FAR, 0))):
    for p, q in zip(edge, edge[1:]):
        hp, hq = H(*p), H(*q)
        if min(hp, hq) < LAKE + 0.2:
            continue
        fl_b.poly([(p[0], p[1], hp), (p[0] + out[0], p[1] + out[1], hp), (q[0] + out[0], q[1] + out[1], hq), (q[0], q[1], hq)])
for cx_c, cy_c, sy in ((XMIN, YMIN, -1), (XMIN, YMAX, 1)):
    hc = H(cx_c, cy_c)
    quad = [(cx_c, cy_c, hc), (cx_c, cy_c + sy * FAR, hc), (cx_c - FAR, cy_c + sy * FAR, hc), (cx_c - FAR, cy_c, hc)]
    fl_b.poly(quad if sy < 0 else quad[::-1])
fl_b.build("Fjarrland", [mat_plain("Fjarrland", (0.085, 0.15, 0.06), 0.95, 0.004, 0.5)])

# ================================================================ vagar
road_b, path_b, mark_b, prop_b, car_b = Batch(), Batch(), Batch(), Batch(), Batch()
ASPHALT, GRAVEL, WHITE = (0.045, 0.045, 0.05), (0.42, 0.37, 0.29), (0.85, 0.85, 0.82)
POLE = (0.16, 0.17, 0.18)


def ribbon(batch, pts, width, dz, col, step=4.0):
    pts = geo.resample(pts, step)
    hw = width / 2
    left, right = [], []
    for i, p in enumerate(pts):
        a, b = pts[max(i - 1, 0)], pts[min(i + 1, len(pts) - 1)]
        dx, dy = b[0] - a[0], b[1] - a[1]
        ln = math.hypot(dx, dy) or 1.0
        nx_, ny_ = -dy / ln, dx / ln
        lx, ly, rx, ry = p[0] + nx_ * hw, p[1] + ny_ * hw, p[0] - nx_ * hw, p[1] - ny_ * hw
        zc = H(*p)
        left.append((lx, ly, max(H(lx, ly), zc - 0.15) + dz))
        right.append((rx, ry, max(H(rx, ry), zc - 0.15) + dz))
    for i in range(len(pts) - 1):
        batch.poly([right[i], right[i + 1], left[i + 1], left[i]], col)


def car(c, u, key):
    v = (-u[1], u[0])
    z = H(*c) + 0.16
    body = pick(PAL["car"], key, "car")
    car_b.box(c, u, v, 4.0, 1.78, z + 0.02, z + 0.36, (0.02, 0.02, 0.02))
    car_b.box(c, u, v, 4.35, 1.74, z + 0.3, z + 0.92, body)
    cc = (c[0] - u[0] * 0.25, c[1] - u[1] * 0.25)
    car_b.box(cc, u, v, 2.35, 1.6, z + 0.92, z + 1.42, (0.03, 0.04, 0.05))
    car_b.box(cc, u, v, 2.1, 1.56, z + 1.42, z + 1.47, body)


n_lamps = n_cars = 0
for key, hw, pts in F["roads"]:
    base = hw.replace("_link", "")
    w = RW.get(base, 5.0)
    ribbon(road_b, pts, w, 0.14, ASPHALT)
    fine = geo.resample(pts, 1.0)
    if base in ("primary", "secondary", "tertiary"):
        for s in range(2, len(fine) - 4, 12):
            ribbon(mark_b, fine[s:s + 4], 0.13, 0.19, WHITE, 1.0)
    if base in ("primary", "secondary", "tertiary", "residential", "unclassified", "living_street"):
        off = int(h01(key, "lamp") * 38)
        for s in range(off + 6, len(fine) - 2, 38):
            p, q = fine[s], fine[s + 1]
            dx, dy = q[0] - p[0], q[1] - p[1]
            ln = math.hypot(dx, dy) or 1.0
            u = (dx / ln, dy / ln)
            v = (-u[1], u[0])
            c = (p[0] + v[0] * (w / 2 + 0.9), p[1] + v[1] * (w / 2 + 0.9))
            if cls_at(*c) in (1, 8):
                continue
            z = H(*c)
            prop_b.box(c, u, v, 0.13, 0.13, z - 0.3, z + 6.6, POLE)
            arm = (c[0] - v[0] * 0.7, c[1] - v[1] * 0.7)
            prop_b.box(arm, u, v, 0.09, 1.5, z + 6.5, z + 6.6, POLE)
            head = (c[0] - v[0] * 1.35, c[1] - v[1] * 1.35)
            prop_b.box(head, u, v, 0.22, 0.55, z + 6.42, z + 6.52, (0.9, 0.88, 0.8), bottom=True)
            n_lamps += 1
    if base in ("residential", "living_street", "service", "unclassified"):
        for s in range(8, len(fine) - 8, 9):
            if h01(f"{key}{s}", "park") > 0.085:
                continue
            p, q = fine[s], fine[s + 1]
            dx, dy = q[0] - p[0], q[1] - p[1]
            ln = math.hypot(dx, dy) or 1.0
            u = (dx / ln, dy / ln)
            side = 1 if h01(f"{key}{s}", "side") < 0.5 else -1
            off_ = side * (w / 2 - 1.05)
            c = (p[0] + u[1] * off_, p[1] - u[0] * off_)
            car(c, (u[0] * side, u[1] * side), f"{key}{s}")
            n_cars += 1
for key, hw, pts in F["paths"]:
    ribbon(path_b, pts, RW.get(hw, 1.5), 0.09, GRAVEL if hw != "cycleway" else (0.08, 0.08, 0.085))

for key, ring in F["areas"]["parking"]:
    c, u, v, hu, hv = geo.obb(ring)
    if hu * hv * 4 < 120:
        continue
    row = 0
    dv = -hv + 3.0
    while dv < hv - 2.5:
        du = -hu + 1.8
        while du < hu - 1.5:
            p = (c[0] + u[0] * du + v[0] * dv, c[1] + u[1] * du + v[1] * dv)
            k = f"{key}{row}{int(du)}"
            if h01(k, "occ") < 0.42 and geo.point_in(p, ring) and cls_at(*p) == 10:
                car(p, v if h01(k, "dir") < 0.5 else (-v[0], -v[1]), k)
                n_cars += 1
            du += 2.7
        dv += 5.4 if row % 2 == 0 else 11.5
        row += 1

road_b.build("Vagar", [mat_plain("Asfalt", ASPHALT, 0.88, 2.5, 0.5, 0.1)])
path_b.build("Stigar", [mat_attr("Grus", 0.95, vary=0.3)])
mark_b.build("Vaglinjer", [mat_plain("Vaglinje", WHITE, 0.6)])

# ================================================================ hamn: pirar och batar
pier_b, boat_b = Batch(), Batch()
WOOD, STONE = (0.30, 0.22, 0.15), (0.36, 0.35, 0.33)
PIER_Z = LAKE + 1.0
n_boats = 0
HULLS = [(0.9, 0.9, 0.88)] * 5 + [(0.03, 0.06, 0.16), (0.35, 0.05, 0.04), (0.30, 0.17, 0.08), (0.75, 0.78, 0.8)]


def boat(c, u, key):
    """u pekar mot foren."""
    global n_boats
    s = 0.75 + 0.7 * h01(key, "bs")
    v = (-u[1], u[0])
    hull = pick(HULLS, key, "hull")
    outline = [(-2.6 * s, -0.85 * s), (1.0 * s, -0.95 * s), (2.7 * s, 0.0), (1.0 * s, 0.95 * s), (-2.6 * s, 0.85 * s)]
    boat_b.prism(c, u, v, outline, LAKE - 0.3, LAKE + 0.55 * s, hull)
    deck = [(a * 0.9, b * 0.82) for a, b in outline]
    boat_b.prism(c, u, v, deck, LAKE + 0.55 * s, LAKE + 0.62 * s, (0.80, 0.74, 0.62))
    if h01(key, "sail") < 0.38:
        m = (c[0] + u[0] * 0.3 * s, c[1] + u[1] * 0.3 * s)
        boat_b.box(m, u, v, 0.09, 0.09, LAKE + 0.6 * s, LAKE + 8.5 * s, (0.8, 0.8, 0.8))
        bm_ = (c[0] - u[0] * 0.9 * s, c[1] - u[1] * 0.9 * s)
        boat_b.box(bm_, u, v, 2.4 * s, 0.14, LAKE + 1.5 * s, LAKE + 1.68 * s, (0.86, 0.86, 0.84))
        boat_b.box(c, u, v, 1.3 * s, 1.0 * s, LAKE + 0.62 * s, LAKE + 0.95 * s, (0.92, 0.92, 0.9))
    else:
        cab = (c[0] + u[0] * 0.2 * s, c[1] + u[1] * 0.2 * s)
        boat_b.box(cab, u, v, 1.9 * s, 1.35 * s, LAKE + 0.62 * s, LAKE + 1.25 * s, (0.92, 0.92, 0.9))
        boat_b.box(cab, u, v, 2.0 * s, 1.45 * s, LAKE + 1.25 * s, LAKE + 1.31 * s, (0.2, 0.22, 0.25))
    n_boats += 1


def moor(pts, hw, key, both=True):
    pts = geo.resample(pts, 3.6)
    for i in range(1, len(pts) - 1):
        a, b = pts[i - 1], pts[i + 1]
        dx, dy = b[0] - a[0], b[1] - a[1]
        ln = math.hypot(dx, dy) or 1.0
        nrm = (-dy / ln, dx / ln)
        for side in ((1, -1) if both else (-1,)):
            k = f"{key}{i}{side}"
            if h01(k, "moor") > 0.6:
                continue
            d = hw + 0.5 + 2.4
            c = (pts[i][0] + nrm[0] * side * d, pts[i][1] + nrm[1] * side * d)
            far = (pts[i][0] + nrm[0] * side * (d + 3.0), pts[i][1] + nrm[1] * side * (d + 3.0))
            if cls_at(*c) == 8 and cls_at(*far) == 8:
                boat(c, (-nrm[0] * side, -nrm[1] * side), k)


for i, (kind, pts) in enumerate(F["piers_line"]):
    w = 5.0 if kind != "pier" else 2.6
    col = STONE if kind != "pier" else WOOD
    pts2 = geo.resample(pts, 4.0)
    for a, b in zip(pts2, pts2[1:]):
        dx, dy = b[0] - a[0], b[1] - a[1]
        ln = math.hypot(dx, dy) or 1.0
        u = (dx / ln, dy / ln)
        mid = ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)
        pier_b.box(mid, u, (-u[1], u[0]), ln + 0.05, w, LAKE - 2.0, PIER_Z if kind == "pier" else PIER_Z + 0.4, col)
    if kind == "pier":
        moor(pts, w / 2, f"pl{i}")
for i, (kind, ring) in enumerate(F["piers_area"]):
    col = STONE if kind != "pier" else WOOD
    pier_b.prism((0, 0), (1, 0), (0, 1), ring, LAKE - 2.0, PIER_Z if kind == "pier" else PIER_Z + 0.4, col)
    if kind == "pier":
        moor(ring + [ring[0], ring[1]], 0.0, f"pa{i}", both=False)
pier_b.build("Pirar", [mat_attr("Pir", 0.9, vary=0.5)])
boat_b.build("Batar", [mat_attr("Bat", 0.35)])

# ================================================================ byggnader
wall_b, det_b, glass_b = Batch(), Batch(), Batch()
rbm = bmesh.new()
r_col = rbm.faces.layers.float_color.new("col")
r_uv = rbm.loops.layers.uv.new("uv")
WALL_MATS = {"wood": 0, "brick": 1, "plaster": 2, "sheet": 3}
ROOF_MATS = {"tile": 0, "sheet": 1, "flat": 2}
INDUSTRIAL = ("industrial", "warehouse", "retail", "supermarket", "commercial", "greenhouse", "roof", "garages")
n_build = n_win = n_gable = n_flags = 0


def as_col(val, default):
    return hex2lin(val) if isinstance(val, str) else (tuple(val) if val else default)


def window(p, t, nrm, zs, ww, wh, trim, cross):
    """Fonster pa vagg: p = mittpunkt langs vaggen (xy), t = vaggriktning, nrm = utat."""
    global n_win

    def quad(w, h, z, off, batch, col):
        a = (p[0] - t[0] * w / 2 + nrm[0] * off, p[1] - t[1] * w / 2 + nrm[1] * off)
        b = (p[0] + t[0] * w / 2 + nrm[0] * off, p[1] + t[1] * w / 2 + nrm[1] * off)
        batch.poly([(a[0], a[1], z), (b[0], b[1], z), (b[0], b[1], z + h), (a[0], a[1], z + h)], col)

    quad(ww + 0.22, wh + 0.22, zs - 0.11, 0.03, det_b, trim)
    quad(ww, wh, zs, 0.05, glass_b, (0, 0, 0))
    quad(0.05, wh, zs, 0.065, det_b, trim)
    if cross:
        quad(ww, 0.05, zs + wh * 0.62, 0.065, det_b, trim)
    n_win += 1


for key, t, ring in F["buildings"]:
    n = len(ring)
    cx, cy = sum(p[0] for p in ring) / n, sum(p[1] for p in ring) / n
    if not geo.inside_box((cx, cy), 12):
        continue
    a = abs(geo.area(ring))
    if a < 5:
        continue
    o = OVERRIDES.get(key, {})
    btype = t.get("building", "yes")
    name = (t.get("name") or "").lower()
    c, u, v, hu, hv = geo.obb(ring)
    hv = max(hv, 0.6)
    old = math.dist((cx, cy), OLD_C) < OLD_R
    is_church = btype in ("church", "cathedral") or name.endswith("kyrka")
    big = ((a >= 750 and not old) or btype in INDUSTRIAL) and not is_church
    shed, small = a < 32, a < 78
    r1, r2, r3 = h01(key, "a"), h01(key, "b"), h01(key, "c")

    # --- vaggmaterial och farg
    if is_church:
        wmat, wall = "plaster", PAL["church"]
    elif big:
        wmat = "sheet" if btype in ("industrial", "warehouse") or r1 < 0.5 else "plaster"
        wall = pick(PAL["large"], key, "w")
    elif small:
        wmat, wall = "wood", pick(PAL["shed"], key, "w")
    elif old:
        wmat = "wood" if r1 < 0.85 else "plaster"
        wall = pick(PAL["old_wood"], key, "w")
    elif a >= 300:
        wmat = "brick" if r1 < 0.5 else ("plaster" if r1 < 0.8 else "wood")
        wall = pick(PAL["brick"] if wmat == "brick" else PAL["wood"], key, "w")
    else:
        wmat = "brick" if r1 < 0.4 else "wood"
        wall = pick(PAL["brick"] if wmat == "brick" else PAL["wood"], key, "w")
    wmat = o.get("mat", wmat)
    wall = as_col(o.get("wall"), wall)
    trim = as_col(o.get("trim"), PAL["trim"])

    # --- hojd till takfot
    if "eave" in o:
        he = float(o["eave"])
    elif "levels" in o or "building:levels" in t:
        try:
            he = float(o.get("levels", t.get("building:levels"))) * 2.8 + 0.4
        except ValueError:
            he = 3.0
    elif is_church:
        he = 9.5
    elif shed:
        he = 2.2
    elif small:
        he = 2.5
    elif big:
        he = 5.5 + 4.0 * r2 if btype != "retail" else 5.5
    elif a >= 300:
        he = 8.7 if (old and r2 < 0.3) else 6.0
    else:
        he = 5.3 if r2 < (0.6 if old else 0.35) else 3.0

    # --- tak
    fill = a / max(4 * hu * hv, 1.0)
    roof_type = o.get("roof_type", "flat" if big else ("hip" if (fill < 0.72 and a >= 110 and not is_church) else "gable"))
    if roof_type in ("gable", "hip"):
        tan = 0.35 if shed else (0.78 if (old or he <= 3.0) else 0.5)
        tan = float(o.get("pitch", tan))
        rise = min(hv * tan, 5.2 if not is_church else 7.5)
        if is_church or (old and r3 < 0.25) or (small and r3 < 0.5) or (not old and r3 < 0.1):
            rmat, roof = "sheet", pick(PAL["roof_sheet"], key, "r")
        elif old or r3 < 0.55:
            rmat, roof = "tile", pick(PAL["roof_tile"], key, "r")
        else:
            rmat, roof = "tile", pick(PAL["roof_dark"], key, "r")
        n_gable += 1
    else:
        rise, rmat, roof = 0.0, "flat", pick(PAL["roof_flat"], key, "r")
    rmat = o.get("roof_mat", rmat)
    roof = as_col(o.get("roof"), roof)

    hs = [H(*p) for p in geo.resample(list(ring)+[ring[0]], 1.0)]
    zmin, zmax = min(hs), max(hs)
    z0 = zmax + 0.29
    zb = zmin - 0.75

    def dv_of(p):
        return (p[0] - c[0]) * v[0] + (p[1] - c[1]) * v[1]

    def ztop(d):
        if roof_type == "hip":
            return z0 + he
        if roof_type != "gable":
            return z0 + he + 0.35
        return z0 + he + rise * (1 - min(abs(d) / hv, 1.0))

    # --- vaggar (med extra horn dar nocken korsar gavlarna)
    bnd = []
    for i in range(n):
        p, q = ring[i], ring[(i + 1) % n]
        dp, dq = dv_of(p), dv_of(q)
        bnd.append((p, dp))
        if roof_type == "gable" and dp * dq < -1e-6:
            k = dp / (dp - dq)
            bnd.append(((p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k), 0.0))
    s = 0.0
    mi = WALL_MATS[wmat]
    for i in range(len(bnd)):
        (p, dp), (q, dq) = bnd[i], bnd[(i + 1) % len(bnd)]
        ln = math.dist(p, q)
        zp, zq = ztop(dp), ztop(dq)
        wall_b.poly([(p[0], p[1], zb), (q[0], q[1], zb), (q[0], q[1], zq), (p[0], p[1], zp)], wall,
                    [(s, zb - z0), (s + ln, zb - z0), (s + ln, zq - z0), (s, zp - z0)], mi)
        s += ln

    # --- tak
    if roof_type == "gable":
        vs = [rbm.verts.new((p[0], p[1], 0.0)) for p in ring]
        try:
            face = rbm.faces.new(vs)
        except ValueError:
            face = None
        if face:
            res = bmesh.ops.bisect_plane(rbm, geom=vs + list(face.edges) + [face], dist=1e-4,
                                         plane_co=(c[0], c[1], 0.0), plane_no=(v[0], v[1], 0.0))
            verts = {g for g in res["geom"] + res["geom_cut"] if isinstance(g, bmesh.types.BMVert)} | set(vs)
            slope = math.hypot(1.0, rise / hv)
            info = {}
            for vert in verts:
                du = (vert.co.x - c[0]) * u[0] + (vert.co.y - c[1]) * u[1]
                dv = (vert.co.x - c[0]) * v[0] + (vert.co.y - c[1]) * v[1]
                du2, dv2 = du * (1 + EAVE / max(hu, 1.0)), dv * (1 + EAVE / hv)
                vert.co = (c[0] + u[0] * du2 + v[0] * dv2, c[1] + u[1] * du2 + v[1] * dv2,
                           z0 + he + rise * (1 - abs(dv2) / hv) + 0.02)
                info[vert] = (du2, abs(dv2) * slope)
            for fc in {fc for vert in verts for fc in vert.link_faces}:
                fc[r_col] = (*roof, 1)
                fc.material_index = ROOF_MATS[rmat]
                for lp in fc.loops:
                    lp[r_uv].uv = info.get(lp.vert, (0, 0))
    else:
        try:
            fc = rbm.faces.new([rbm.verts.new((p[0], p[1], z0 + he)) for p in ring])
            rfaces = [fc]
            if roof_type == "hip" and len(ring)<=6:
                tk = min(0.8 * a / geo.perimeter(ring), 5.5)
                rfaces += bmesh.ops.inset_individual(rbm, faces=[fc], thickness=tk, depth=tk * 0.62, use_even_offset=False)["faces"]
            for rf in rfaces:
                rf[r_col] = (*roof, 1)
                rf.material_index = ROOF_MATS[rmat if roof_type == "hip" else "flat"]
                for lp in rf.loops:
                    lp[r_uv].uv = (lp.vert.co.x, lp.vert.co.y)
        except ValueError:
            pass

    # --- skorsten
    if roof_type == "gable" and not small and not is_church and a < 700 and r2 > 0.12:
        sgn = 1 if r3 < 0.5 else -1
        cc = (c[0] + u[0] * hu * 0.42 * sgn + v[0] * 0.45, c[1] + u[1] * hu * 0.42 * sgn + v[1] * 0.45)
        zt = z0 + he + rise
        wall_b.box(cc, u, v, 0.8, 0.6, zt - 1.2, zt + 0.85, PAL["chimney"] if rmat == "tile" else (0.12, 0.12, 0.13), mat=2)
        wall_b.box(cc, u, v, 0.92, 0.72, zt + 0.85, zt + 0.95, (0.1, 0.1, 0.1), mat=2)

    # --- kyrktorn
    if is_church:
        side = min(hv * 1.5, 8.0)
        sgn = -1 if (c[0] - u[0] * hu) < (c[0] + u[0] * hu) else 1
        sgn = int(o.get("tower_end", sgn))
        tc = (c[0] + u[0] * sgn * (hu - side * 0.25), c[1] + u[1] * sgn * (hu - side * 0.25))
        th = z0 + float(o.get("tower_height", 24.0))
        scol = as_col(o.get("spire"), roof)
        wall_b.box(tc, u, v, side, side, zb, th, wall, mat=2)
        wall_b.box(tc, u, v, side + 0.5, side + 0.5, th, th + 0.4, scol, mat=2)
        wall_b.box(tc, u, v, side * 0.55, side * 0.55, th + 0.4, th + 4.4, wall, mat=2)
        wall_b.pyramid(tc, u, v, side * 0.36, th + 4.4, th + 10.5, scol, mat=2)
        wall_b.pyramid(tc, u, v, side * 0.56, th + 0.4, th + 2.6, scol, mat=2)

    # --- fonster och dorr
    if not shed and btype not in ("roof", "greenhouse", "carport"):
        tall = old and not small
        wh = 1.5 if tall else 1.25
        floors = max(1, int((he + 0.25) / 2.75))
        lens = [math.dist(ring[i], ring[(i + 1) % n]) for i in range(n)]
        door_edge = max(range(n), key=lambda i: lens[i])
        for i in range(n):
            ln = lens[i]
            if ln < 2.0:
                continue
            p, q = ring[i], ring[(i + 1) % n]
            tdir = ((q[0] - p[0]) / ln, (q[1] - p[1]) / ln)
            nrm = (tdir[1], -tdir[0])
            if is_church:
                cnt, ww, wh_, sill, step, fl = max(1 if ln > 2.6 else 0, int(ln / 4.4)), min(1.3, ln - 1.2), 4.4, 2.4, 99.0, 1
            elif big:
                cnt, ww, wh_, sill, step = int(ln / 4.5), 2.2, 1.3, 1.2, 3.4
                fl = max(1, int(he / 3.6))
            elif small:
                cnt, ww, wh_, sill, step, fl = (1 if ln > 4.2 else 0), 0.9, 0.9, 1.1, 2.75, 1
            else:
                cnt = max(1, int((ln - 0.9) / 2.3))
                ww, wh_, sill, step, fl = min(1.05, ln / cnt - 0.7), wh, 0.85, 2.75, floors
            if cnt < 1 or ww < 0.5:
                continue
            for k in range(cnt):
                pos = (k + 0.5) * ln / cnt
                wp = (p[0] + tdir[0] * pos, p[1] + tdir[1] * pos)
                for f in range(fl):
                    zs = z0 + sill + f * step
                    if zs + wh_ > z0 + he - 0.12:
                        break
                    if f == 0 and i == door_edge and k == cnt // 2 and not big:
                        dcol = pick(PAL["door"], key, "door")
                        a1 = (wp[0] - tdir[0] * 0.6 + nrm[0] * 0.03, wp[1] - tdir[1] * 0.6 + nrm[1] * 0.03)
                        b1 = (wp[0] + tdir[0] * 0.6 + nrm[0] * 0.03, wp[1] + tdir[1] * 0.6 + nrm[1] * 0.03)
                        det_b.poly([(a1[0], a1[1], z0), (b1[0], b1[1], z0), (b1[0], b1[1], z0 + 2.25), (a1[0], a1[1], z0 + 2.25)], trim)
                        a2 = (wp[0] - tdir[0] * 0.48 + nrm[0] * 0.05, wp[1] - tdir[1] * 0.48 + nrm[1] * 0.05)
                        b2 = (wp[0] + tdir[0] * 0.48 + nrm[0] * 0.05, wp[1] + tdir[1] * 0.48 + nrm[1] * 0.05)
                        det_b.poly([(a2[0], a2[1], z0 + 0.05), (b2[0], b2[1], z0 + 0.05), (b2[0], b2[1], z0 + 2.12), (a2[0], a2[1], z0 + 2.12)], dcol)
                        st = (wp[0] + nrm[0] * 0.55, wp[1] + nrm[1] * 0.55)
                        grade=max(.0,z0-H(*st)-.17)
                        steps=min(5,max(1,math.ceil(grade/.175)))
                        for idx in range(steps):
                            off=(idx+.5)/steps
                            center=(wp[0]+nrm[0]*off,wp[1]+nrm[1]*off)
                            det_b.box(center,tdir,(-tdir[1],tdir[0]),1.42,1/steps,zb,z0+.02-grade*idx/steps,(.28,.27,.25))
                        handle=(wp[0]+tdir[0]*.37+nrm[0]*.098,wp[1]+tdir[1]*.37+nrm[1]*.098)
                        det_b.box(handle,tdir,(-tdir[1],tdir[0]),.038,.052,z0+.95,z0+1.23,(.68,.46,.17))
                        continue
                    window(wp, tdir, nrm, zs, ww, wh_, trim, tall)
            # gavelfonster uppe i gaveln
            if roof_type == "gable" and rise >= 2.3 and not big and not small:
                dp, dq = dv_of(p), dv_of(q)
                if dp * dq < -1e-6:
                    k = dp / (dp - dq)
                    gp = (p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k)
                    window(gp, tdir, nrm, z0 + he + 0.25, 0.8, min(1.0, rise - 1.2), trim, False)
    # --- flaggstang (namngivna hus och en del villor)
    if (t.get("name") or r1 > 0.955) and not small:
        fp = (c[0] + u[0] * (hu + 3.0) + v[0] * (hv + 2.2) * (1 if r2 < 0.5 else -1),
              c[1] + u[1] * (hu + 3.0) + v[1] * (hv + 2.2) * (1 if r2 < 0.5 else -1))
        if cls_at(*fp) not in (1, 2, 8) and geo.inside_box(fp, 5):
            zf = H(*fp)
            det_b.box(fp, (1, 0), (0, 1), 0.11, 0.11, zf - 0.3, zf + 9.5, (0.9, 0.9, 0.88))
            w_ = (0.94, 0.34)
            for off_n in (-0.012, 0.012):
                def fq(a0, a1, b0, b1, col, o=off_n):
                    pts = [(fp[0] + w_[0] * a - w_[1] * o, fp[1] + w_[1] * a + w_[0] * o, zf + 8.1 + b)
                           for a, b in ((a0, b0), (a1, b0), (a1, b1), (a0, b1))]
                    det_b.poly(pts, col)
                k_ = 0.0 if off_n < 0 else 1.0
                fq(0.06, 2.06, 0.0, 1.25, (0.0, 0.13, 0.38), off_n * 0.5)
                fq(0.06 + 0.625, 0.06 + 0.875, 0.0, 1.25, (0.95, 0.72, 0.0))
                fq(0.06, 2.06, 0.5, 0.75, (0.95, 0.72, 0.0))
            n_flags += 1
    n_build += 1

walls = wall_b.build("Byggnader", [mat_wall("Fasad_tra", "wood"), mat_wall("Fasad_tegel", "brick"),
                                   mat_wall("Fasad_puts", "plaster"), mat_wall("Fasad_plat", "sheet")])
det_b.build("Snickerier", [mat_attr("Snickeri", 0.55)])
glass_b.build("Glas", [mat_glass()])
rme = bpy.data.meshes.new("Tak")
rbm.normal_update()
rbm.to_mesh(rme)
rbm.free()
roofs = link("Tak", rme, [mat_roof("Tak_tegel", "tile"), mat_roof("Tak_plat", "sheet"), mat_roof("Tak_platt", "flat")])
sol = roofs.modifiers.new("Tjocklek", "SOLIDIFY")
sol.thickness = 0.16
sol.offset = 1.0
prop_b.build("Lyktstolpar", [mat_attr("Stolpe", 0.5, 0.6)])
car_b.build("Bilar", [mat_attr("Billack", 0.25, 0.3)])


# ================================================================ trad
def cone_part(r, z0, z1, k, col):
    ang = np.arange(k) * 2 * math.pi / k
    vs = np.concatenate([np.stack([r * np.cos(ang), r * np.sin(ang), np.full(k, z0)], 1), [[0, 0, z1]]])
    ts = np.array([[i, (i + 1) % k, k] for i in range(k)])
    return vs, ts, np.tile(col, (k, 1)), np.ones(k, bool)


def trunk_part(r, z1, col):
    ang = np.arange(4) * math.pi / 2
    ring = np.stack([r * np.cos(ang), r * np.sin(ang)], 1)
    vs = np.concatenate([np.c_[ring, np.full(4, -0.6)], np.c_[ring * 0.7, np.full(4, z1)]])
    ts = np.array([[i, (i + 1) % 4, 4 + (i + 1) % 4] for i in range(4)] + [[i, 4 + (i + 1) % 4, 4 + i] for i in range(4)])
    return vs, ts, np.tile(col, (8, 1)), np.zeros(8, bool)


def blob_part(rx, rz, zc, col, seed, dx=0.0, dy=0.0):
    bm_ = bmesh.new()
    bmesh.ops.create_icosphere(bm_, subdivisions=2, radius=1.0)
    r_ = np.random.default_rng(seed)
    vs = np.array([vv.co[:] for vv in bm_.verts])
    vs *= (1 + 0.13 * r_.standard_normal((len(vs), 1)))
    vs = vs * [rx, rx, rz] + [dx, dy, zc]
    ts = np.array([[vv.index for vv in f.verts] for f in bm_.faces])
    bm_.free()
    shade = 0.8 + 0.4 * (vs[ts].mean(1)[:, 2] - (zc - rz)) / (2 * rz)
    return vs, ts, np.asarray(col)[None, :] * shade[:, None], np.ones(len(ts), bool)


def template(parts):
    vs, ts, cs, cr, off = [], [], [], [], 0
    for pv, pt, pc, pr in parts:
        vs.append(pv)
        ts.append(pt + off)
        cs.append(pc)
        cr.append(pr)
        off += len(pv)
    return np.concatenate(vs), np.concatenate(ts), np.concatenate(cs), np.concatenate(cr)


BARK = (0.10, 0.07, 0.045)
LEAF, LEAF2, BIRCH = (0.09, 0.24, 0.06), (0.11, 0.27, 0.07), (0.16, 0.33, 0.08)
TEMPLATES = {
    "spruce": template([trunk_part(0.28, 4.0, BARK), cone_part(3.0, 2.0, 7.0, 8, (0.035, 0.11, 0.045)),
                        cone_part(2.5, 4.5, 9.5, 8, (0.038, 0.118, 0.048)), cone_part(1.9, 7.2, 12.2, 8, (0.042, 0.128, 0.05)),
                        cone_part(1.2, 10.0, 15.5, 8, (0.05, 0.14, 0.055))]),
    "pine": template([trunk_part(0.3, 9.5, (0.22, 0.10, 0.05)), blob_part(2.8, 2.0, 11.2, (0.06, 0.15, 0.06), 1),
                      blob_part(1.9, 1.5, 12.6, (0.065, 0.16, 0.06), 11, 1.2, 0.6)]),
    "leaf": template([trunk_part(0.34, 4.5, BARK), blob_part(3.0, 2.8, 6.6, LEAF, 2), blob_part(2.3, 2.2, 7.6, LEAF2, 12, 1.9, 0.5),
                      blob_part(2.2, 2.0, 7.2, LEAF, 13, -1.5, 1.3), blob_part(2.0, 1.9, 9.0, LEAF2, 14, 0.2, -1.0)]),
    "leaf2": template([trunk_part(0.3, 4.0, BARK), blob_part(2.8, 2.5, 6.0, LEAF2, 3), blob_part(2.1, 2.1, 8.3, BIRCH, 4, 0.5, 0.4),
                       blob_part(1.9, 1.8, 6.8, LEAF2, 15, -1.6, -0.9)]),
    "birch": template([trunk_part(0.2, 6.0, (0.75, 0.75, 0.72)), blob_part(2.2, 3.2, 8.2, BIRCH, 5), blob_part(1.6, 2.3, 10.2, BIRCH, 16, 0.4, 0.3)]),
    "bush": template([blob_part(1.5, 1.1, 0.9, (0.08, 0.22, 0.06), 6), blob_part(1.1, 0.9, 1.0, (0.09, 0.24, 0.07), 17, 1.1, 0.3)]),
}
tree_sets = {k: [] for k in TEMPLATES}


def add_trees(kind, x, y, s):
    tree_sets[kind].append(np.stack([x, y, s], 1))


# OSM-kartlagda trad (alleer, parktrad)
if F["trees"]:
    txy = np.array([p for _, p in F["trees"]])
    kinds = rng.choice(["leaf", "leaf2", "birch"], len(txy), p=[0.45, 0.4, 0.15])
    for k in ("leaf", "leaf2", "birch"):
        m_ = kinds == k
        add_trees(k, txy[m_, 0], txy[m_, 1], rng.uniform(0.85, 1.25, m_.sum()))

ncand = int((XMAX - XMIN) * (YMAX - YMIN) / 20)
cx_ = rng.uniform(XMIN + 3, XMAX - 3, ncand)
cy_ = rng.uniform(YMIN + 3, YMAX - 3, ncand)
cc_ = CLS[np.clip((cy_ - YMIN).astype(int), 0, CLS.shape[0] - 1), np.clip((cx_ - XMIN).astype(int), 0, CLS.shape[1] - 1)]
roll = rng.random(ncand)
MIX = {3: (0.36, {"spruce": 0.55, "pine": 0.15, "leaf": 0.1, "leaf2": 0.08, "birch": 0.12}, (0.75, 1.35)),
       4: (0.075, {"bush": 0.34, "leaf": 0.2, "leaf2": 0.2, "birch": 0.14, "spruce": 0.12}, (0.45, 0.85)),
       5: (0.03, {"leaf": 0.4, "leaf2": 0.35, "birch": 0.15, "bush": 0.1}, (0.8, 1.3)),
       0: (0.006, {"leaf": 0.35, "birch": 0.25, "bush": 0.25, "spruce": 0.15}, (0.6, 1.1)),
       7: (0.003, {"leaf": 0.5, "bush": 0.5}, (0.5, 0.9))}
for code, (prob, mix, (s0, s1)) in MIX.items():
    sel = (cc_ == code) & (roll < prob)
    kinds = rng.choice(list(mix), sel.sum(), p=list(mix.values()))
    for k in mix:
        m_ = kinds == k
        add_trees(k, cx_[sel][m_], cy_[sel][m_], rng.uniform(s0, s1, m_.sum()))

n_trees = 0
tv_all, tt_all, tc_all, voff = [], [], [], 0
for kind, chunks in tree_sets.items():
    if not chunks:
        continue
    inst = np.concatenate(chunks)
    V, T, C, crown = TEMPLATES[kind]
    cnt = len(inst)
    n_trees += cnt
    th = rng.uniform(0, 2 * math.pi, cnt)
    ct, st, s = np.cos(th)[:, None], np.sin(th)[:, None], inst[:, 2][:, None]
    X = (V[None, :, 0] * ct - V[None, :, 1] * st) * s + inst[:, 0][:, None]
    Y = (V[None, :, 0] * st + V[None, :, 1] * ct) * s + inst[:, 1][:, None]
    Zc = V[None, :, 2] * s * rng.uniform(0.85, 1.2, (cnt, 1)) + (Hv(inst[:, 0], inst[:, 1]) - 0.1)[:, None]
    tv_all.append(np.stack([X, Y, Zc], -1).reshape(-1, 3))
    tt_all.append((T[None] + (np.arange(cnt) * len(V))[:, None, None]).reshape(-1, 3) + voff)
    tint = rng.uniform(0.7, 1.3, (cnt, 1, 1)) * np.stack([rng.uniform(0.85, 1.25, cnt), np.ones(cnt), rng.uniform(0.8, 1.2, cnt)], 1)[:, None, :]
    cols = np.where(crown[None, :, None], C[None] * tint, C[None] * np.ones((cnt, 1, 1)))
    tc_all.append(cols.reshape(-1, 3))
    voff += cnt * len(V)
tri_mesh("Trad", np.concatenate(tv_all), np.concatenate(tt_all), [mat_attr("Lov", 0.9, vary=0.5)], cols=np.concatenate(tc_all), smooth=True)

# ================================================================ ljus
world = bpy.data.worlds.new("Himmel")
world.use_nodes = True
wnt = world.node_tree
bg = wnt.nodes["Background"]
SUN_EL, SUN_AZ = math.radians(27), math.radians(112)   # morgonsol fran ostsydost
try:
    sky = wnt.nodes.new("ShaderNodeTexSky")
    types = [e.identifier for e in sky.bl_rna.properties["sky_type"].enum_items]
    sky.sky_type = next(tp for tp in ("MULTIPLE_SCATTERING", "NISHITA", "HOSEK_WILKIE", "PREETHAM") if tp in types)
    for attr, val in (("sun_disc", False), ("sun_elevation", SUN_EL), ("sun_rotation", SUN_AZ),
                      ("sun_direction", (math.sin(SUN_AZ) * math.cos(SUN_EL), math.cos(SUN_AZ) * math.cos(SUN_EL), math.sin(SUN_EL)))):
        if hasattr(sky, attr):
            setattr(sky, attr, val)
    wnt.links.new(sky.outputs[0], bg.inputs["Color"])
    bg.inputs["Strength"].default_value = 0.13
    print("SKY", sky.sky_type)
except Exception as exc:  # noqa: BLE001
    print("SKY fallback", exc)
    bg.inputs["Color"].default_value = (0.45, 0.62, 0.9, 1)
    bg.inputs["Strength"].default_value = 0.6
scene.world = world

sun = bpy.data.objects.new("Sol", bpy.data.lights.new("Sol", "SUN"))
sun.data.energy = 4.2
sun.data.color = (1.0, 0.93, 0.82)
sun.data.angle = math.radians(1.6)
sun.rotation_euler = (math.pi / 2 - SUN_EL, 0, math.pi - SUN_AZ)
scene.collection.objects.link(sun)


# ================================================================ kameror
def ll(lat, lon):
    return geo.ll2xy(lat, lon)


pier_pts = [p for _, pts in F["piers_line"] for p in pts] + [p for _, r in F["piers_area"] for p in r]
HARBOR = (sum(p[0] for p in pier_pts) / len(pier_pts), sum(p[1] for p in pier_pts) / len(pier_pts)) if pier_pts else (600, 300)
CHURCH = ll(58.3019, 14.28786)
VILLOR = ll(58.3052, 14.2943)
TORG = ll(58.3040, 14.2893)
print("PLACES harbor", [round(q) for q in HARBOR], "church", [round(q) for q in CHURCH])
# namn: (kamera xy, hojd over malets mark, mal xy, mal-hojd over mark, brannvidd)
CAMS = {
    "overview": ((HARBOR[0] + 2300, HARBOR[1] - 2700), 1500, (HARBOR[0] - 500, HARBOR[1] - 100), 0, 36),
    "hamnen": ((HARBOR[0] + 400, HARBOR[1] - 300), 105, (HARBOR[0] - 160, HARBOR[1] + 60), 5, 35),
    "trastaden": ((CHURCH[0] + 330, CHURCH[1] - 260), 120, (CHURCH[0] + 20, CHURCH[1] + 40), 8, 45),
    "kyrkan": ((CHURCH[0] + 95, CHURCH[1] - 75), 26, CHURCH, 12, 32),
    "villor": ((VILLOR[0] + 260, VILLOR[1] - 150), 55, VILLOR, 6, 50),
    "torget": ((TORG[0] + 120, TORG[1] - 150), 45, TORG, 5, 35),
    "top": ((0.0, -1.0), 7600, (0.0, 0.0), 0, 50),
}
for name, (pos, alt, look, lalt, lens) in CAMS.items():
    cam = bpy.data.objects.new(f"Kamera_{name}", bpy.data.cameras.new(name))
    target = Vector((look[0], look[1], H(*look) + lalt))
    cam.location = (pos[0], pos[1], max(H(*look), H(*pos)) + alt)
    cam.rotation_euler = (target - cam.location).to_track_quat("-Z", "Y").to_euler()
    cam.data.lens = lens
    cam.data.clip_start, cam.data.clip_end = 0.5, 250000
    scene.collection.objects.link(cam)

# ================================================================ rendering
scene.render.engine = "CYCLES"
scene.cycles.samples = args.samples
scene.cycles.use_denoising = True
try:
    prefs = bpy.context.preferences.addons["cycles"].preferences
    for dev_type in ("OPTIX", "CUDA", "HIP", "ONEAPI"):
        try:
            prefs.compute_device_type = dev_type
        except TypeError:
            continue
        prefs.get_devices()
        if any(d.type == dev_type for d in prefs.devices):
            for d in prefs.devices:
                d.use = d.type == dev_type
            scene.cycles.device = "GPU"
            break
except Exception as exc:  # noqa: BLE001
    print("CPU-rendering:", exc)
rx, ry = (int(q) for q in args.res.split("x"))
scene.render.resolution_x, scene.render.resolution_y = rx, ry
scene.view_settings.view_transform = "AgX"
try:
    scene.view_settings.look = "AgX - Medium High Contrast"
except TypeError:
    pass

tris = sum(len(p.vertices) - 2 for ob in scene.objects if ob.type == "MESH" for p in ob.data.polygons)
print(f"REPORT buildings={n_build} gable={n_gable} windows={n_win} trees={n_trees} boats={n_boats} cars={n_cars} "
      f"lamps={n_lamps} flags={n_flags} roads={len(F['roads'])} triangles={tris}")

out = HERE / "out"
out.mkdir(exist_ok=True)
scene.camera = bpy.data.objects["Kamera_hamnen"]
if not args.nosave:
    bpy.ops.wm.save_as_mainfile(filepath=str(out / f"hjo_{args.version}.blend"))
for name in [nm for nm in args.render.split(",") if nm and nm != "none"]:
    scene.camera = bpy.data.objects[f"Kamera_{name}"]
    scene.render.filepath = str(out / f"hjo_{args.version}_{name}.png")
    bpy.ops.render.render(write_still=True)
    print("RENDERED", scene.render.filepath)
