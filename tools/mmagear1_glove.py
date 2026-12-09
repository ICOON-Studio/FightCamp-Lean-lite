"""MMAGEAR1 (S608) - our own 4 oz open-finger MMA glove, modelled from G80's numbers on our men's measured hand.

Owner S608: "if it is mma fight do not use the boxing gear , make mma gloves"; S607: "i want you to make your own".
Made by FightCamp (Claude), own work: no downloaded or generated mesh. Run headless:

    "C:/Program Files/Blender Foundation/Blender 5.2/blender.exe" --background --python tools/mmagear1_glove.py -- <out_dir>

Writes <out_dir>/mma_glove_l.glb and mma_glove_r.glb (default assets/models/gloves/).

THE FRAME (the one Gloves.gd puts every glove in, read off the bones by tools/mmagear1_probe.gd):
  X = index knuckle - little knuckle (across), Y = wrist -> middle knuckle (along), Z = X x Y, origin the wrist joint, metres.
  On the LEFT hand +Z is the back of the hand; on the RIGHT hand the same frame puts the back on -Z (measured S608: skin
  1.7 cm above the metacarpals on that side, 4.7 cm below). So the right glove is the left one mirrored in Z, nothing else
  (the S154 left/right trap: a mirror in X would put the knuckle pad on the palm).
The reference hand is mh_boxer_02's left hand in its rest pose (tools/mmagear1_hand02_left.txt, arm02, joints02: the
probe's dump), 8.75 cm wrist to middle knuckle; Gloves.gd scales the glove by each body's own wrist-knuckle length.

THE GLOVE (G80: 4 oz MMA 0.19 m cuff to front, knuckle pad 0.10 wide, 0.06 deep, cuff 0.08; pad over the knuckles
1.5-2.5 cm; "open fingers: pad covers knuckles + back of hand only. Fingers and most of palm are exposed"):
  pad    the back of the hand and the knuckles, wrapped over the hand's sides, 0.8 cm at the wrist end, 2.0-2.1 cm on the
         knuckle line, ending 60% of the way along each finger's first bone (the knuckle line is not straight: the
         little finger's is 1.4 cm nearer the wrist than the middle one's)
  strap  the wrist band and cuff, all the way round, 7.6 cm long, with the velcro tab on the back of the wrist
  palm   a thin strip across the palm at the base of the fingers, joining the pad's two sides
  loops  one band round the first bone of each of the four fingers (the finger loops); thumb and palm open
Vertex colour flags (0 or 1 only: they survive any colour-space turn), read by MmaGloves.gd to skin it: R = 1 on the
strap (hand -> forearm), G = 1 on a finger loop (its finger is the nearest first bone), B = 1 on the pad. One material, "MMA_Glove", black.
"""
import json
import math
import os
import sys

import bmesh
import bpy
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
ARGS = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
OUT = ARGS[0] if ARGS else os.path.join(HERE, "..", "assets", "models", "gloves")

FINGERS = ["Index", "Middle", "Ring", "Little"]
LOOP_TAG = {"Index": 1.0, "Middle": 1.0, "Ring": 1.0, "Little": 1.0}
GAP = 0.0025            # air between skin and the glove's inside
PAD_FRONT = 0.50        # the pad ends this share along each finger's first bone (S608 stage 2: was 0.60; ~2.2 cm past the knuckle, G80 1.5-2.5)
PAD_FRONT_F = {"Index": 1.0, "Middle": 1.0, "Ring": 0.95, "Little": 0.78}   # the little finger's first bone is short: its pad ends sooner
PAD_BACK_Y = -0.004     # the pad starts here, under the strap
PAD_ANG = (-20.0, 200.0)  # degrees round the hand from the index side (+X) over the back (+Z) to the little side
STRAP_Y = (-0.068, 0.012)
STRAP_FLARE = 0.004
STRAP_T = 0.0055
TAB_T = 0.0085
PALM_Y = (0.060, 0.080)
PALM_ANG = (195.0, 340.0)
PALM_T = 0.0040
LOOP_AT = 0.45          # a loop sits this share along the finger's first bone, under the pad's front edge
LOOP_W = 0.010
LOOP_T = 0.0032
LOOP_ROUND = 20         # S608 stage 2: smooth round loops (were 12 flat sides)
LOOP_PROF = 6


def load_points():
    pts, tags = [], []
    for name in ("mmagear1_hand02_left.txt", "mmagear1_arm02_left.txt"):
        with open(os.path.join(HERE, name)) as f:
            for line in f:
                c = line.split()
                if len(c) == 4:
                    pts.append([float(c[0]), float(c[1]), float(c[2])])
                    tags.append(c[3])
    with open(os.path.join(HERE, "mmagear1_joints02_left.json")) as f:
        joints = {k: np.array(v) for k, v in json.load(f).items()}
    return np.array(pts), np.array(tags), joints


def smooth_ring(r, closed, passes=2):
    r = r.copy()
    for _ in range(passes):
        if closed:
            r = 0.25 * np.roll(r, 1) + 0.5 * r + 0.25 * np.roll(r, -1)
        else:
            q = r.copy()
            q[1:-1] = 0.25 * r[:-2] + 0.5 * r[1:-1] + 0.25 * r[2:]
            r = q
    return r


def radius_at(P, centre, y, ang_deg, slab, half_bin):
    """The skin's furthest reach from `centre` (x, z) in the direction ang_deg, among points within slab of y."""
    m = np.abs(P[:, 1] - y) < slab
    S = P[m]
    if len(S) == 0:
        return np.nan
    d = S[:, [0, 2]] - centre
    a = np.degrees(np.arctan2(d[:, 1], d[:, 0]))
    diff = (a - ang_deg + 180.0) % 360.0 - 180.0
    k = np.abs(diff) < half_bin
    if not k.any():
        return np.nan
    return float(np.max(np.hypot(d[k, 0], d[k, 1]) * np.cos(np.radians(diff[k]))))


def fill_nan(r, closed):
    r = r.copy()
    idx = np.arange(len(r))
    ok = ~np.isnan(r)
    if ok.all():
        return r
    if closed:
        xp = np.concatenate([idx[ok] - len(r), idx[ok], idx[ok] + len(r)])
        fp = np.concatenate([r[ok]] * 3)
    else:
        xp, fp = idx[ok], r[ok]
    r[~ok] = np.interp(idx[~ok], xp, fp)
    return r


def knuckle_line(joints):
    """Per finger: x of its knuckle, y of the knuckle, y where the pad ends on it."""
    out = []
    for f in FINGERS:
        p, i = joints[f + "Proximal"], joints[f + "Intermediate"]
        out.append((p[0], p[1], p[1] + PAD_FRONT * PAD_FRONT_F[f] * (i[1] - p[1])))
    out.sort()
    xs = np.array([o[0] for o in out])
    return xs, np.array([o[1] for o in out]), np.array([o[2] for o in out])


def grid_solid(bm, outer, inner, closed, colour):
    """A shell between two grids [station][around] of points: outer face, inner face, the edges capped."""
    ns, na = len(outer), len(outer[0])
    vo = [[bm.verts.new(outer[i][j]) for j in range(na)] for i in range(ns)]
    vi = [[bm.verts.new(inner[i][j]) for j in range(na)] for i in range(ns)]
    faces = []
    jr = range(na) if closed else range(na - 1)
    for i in range(ns - 1):
        for j in jr:
            k = (j + 1) % na
            faces.append(bm.faces.new((vo[i][j], vo[i + 1][j], vo[i + 1][k], vo[i][k])))
            faces.append(bm.faces.new((vi[i][j], vi[i][k], vi[i + 1][k], vi[i + 1][j])))
    for i in (0, ns - 1):
        for j in jr:
            k = (j + 1) % na
            faces.append(bm.faces.new((vo[i][j], vo[i][k], vi[i][k], vi[i][j])))
    if not closed:
        for j in (0, na - 1):
            for i in range(ns - 1):
                faces.append(bm.faces.new((vo[i][j], vi[i][j], vi[i + 1][j], vo[i + 1][j])))
    return faces, [v for row in vo + vi for v in row], colour


def pad(P, tags, joints):
    """S608 stage 2 (his eye on stage 1's close still: a jagged edge where the pad meets the thumb): the skin's reach is read
    on a grid [station][angle], DILATED (the max of each neighbourhood, so no skin pokes through) and then blurred both
    ways, so neither the edge nor the face can zig-zag; the rims taper to a thin rounded lip."""
    keep = np.array([not t.startswith("Thumb") for t in tags])
    H = P[keep]
    xs, yk, yf = knuckle_line(joints)
    cx = 0.5 * (xs.min() + xs.max())
    cz = -0.014
    centre = np.array([cx, cz])
    angs = np.linspace(PAD_ANG[0], PAD_ANG[1], 29)
    us = np.linspace(0.0, 1.0, 16)
    R = np.zeros((len(us), len(angs)))
    Y = np.zeros((len(us), len(angs)))
    for i, u in enumerate(us):
        for j, a in enumerate(angs):
            x_guess = cx + 0.045 * math.cos(math.radians(a))
            front = float(np.interp(x_guess, xs, yf))
            Y[i, j] = PAD_BACK_Y + u * (front - PAD_BACK_Y)
            R[i, j] = radius_at(H, centre, Y[i, j], a, 0.005, 10.0)
        R[i] = fill_nan(R[i], False)
    R = dilate_blur(R, 2, 3)
    outer, inner = [], []
    for i, u in enumerate(us):
        rows_o, rows_i = [], []
        for j, a in enumerate(angs):
            # Each point's front and knuckle from where it really is across (the smoothed reach), not the guess: a wider
            # pad put the ring finger's front over the little finger (the check's open hand, body 01).
            x_at = cx + (R[i, j] + GAP) * math.cos(math.radians(a))
            kn = float(np.interp(x_at, xs, yk))
            y = PAD_BACK_Y + u * (float(np.interp(x_at, xs, yf)) - PAD_BACK_Y)
            # Under the strap the pad is thin (it runs on inside the strap's top, no seam), full from STRAP_Y[1] + 1 cm.
            base = (0.008 + 0.004 * min(1.0, y / 0.05)) * (0.35 + 0.65 * smoothstep(PAD_BACK_Y, STRAP_Y[1] + 0.010, y))
            hump = 0.009 * math.exp(-((y - kn) / 0.013) ** 2)
            front_ease = 1.0 - 0.80 * smoothstep(0.70, 1.0, u)
            e = max(0.0, min(1.0, min(a - PAD_ANG[0], PAD_ANG[1] - a) / 40.0))   # 0 at a side rim, 1 from 40 degrees in
            side = 0.12 + 0.88 * math.sqrt(e * (2.0 - e))                      # a quarter-round lip
            t = max(0.0012, (base + hump) * front_ease * side)
            ca, sa = math.cos(math.radians(a)), math.sin(math.radians(a))
            ri = R[i, j] + GAP
            rows_i.append((cx + ri * ca, y, cz + ri * sa))
            rows_o.append((cx + (ri + t) * ca, y, cz + (ri + t) * sa))
        outer.append(rows_o)
        inner.append(rows_i)
    return outer, inner


def dilate_blur(R, dil, blur):
    """The max over each (2*dil+1) square, then `blur` passes of a 1-2-1 blur along both axes (edges held)."""
    D = R.copy()
    n, m = R.shape
    for i in range(n):
        for j in range(m):
            D[i, j] = R[max(0, i - dil):i + dil + 1, max(0, j - dil):j + dil + 1].max()
    for _ in range(blur):
        Q = D.copy()
        Q[1:-1, :] = 0.25 * D[:-2, :] + 0.5 * D[1:-1, :] + 0.25 * D[2:, :]
        D = Q.copy()
        D[:, 1:-1] = 0.25 * Q[:, :-2] + 0.5 * Q[:, 1:-1] + 0.25 * Q[:, 2:]
    return D


def strap(P):
    """The wrist band and cuff. S608 stage 2: the reach grid is dilated round each ring and blurred along the strap too, so the
    top rim under the pad is a clean line (stage 1's still: small spikes there)."""
    angs = np.linspace(0.0, 360.0, 24, endpoint=False)
    stations = np.linspace(STRAP_Y[0], STRAP_Y[1], 6)
    C, R = [], []
    for y in stations:
        m = np.abs(P[:, 1] - y) < 0.008
        S = P[m]
        centre = np.array([0.5 * (S[:, 0].min() + S[:, 0].max()), 0.5 * (S[:, 2].min() + S[:, 2].max())])
        r = fill_nan(np.array([radius_at(P, centre, y, a, 0.008, 18.0) for a in angs]), True)
        r = np.maximum(np.maximum(r, np.roll(r, 1)), np.roll(r, -1))
        C.append(centre)
        R.append(smooth_ring(r, True, 3))
    R, C = np.array(R), np.array(C)
    for _ in range(2):
        R[1:-1] = 0.25 * R[:-2] + 0.5 * R[1:-1] + 0.25 * R[2:]
        C[1:-1] = 0.25 * C[:-2] + 0.5 * C[1:-1] + 0.25 * C[2:]
    outer, inner = [], []
    for i, y in enumerate(stations):
        centre, r = C[i], R[i]
        rows_o, rows_i = [], []
        for j, a in enumerate(angs):
            ca, sa = math.cos(math.radians(a)), math.sin(math.radians(a))
            tab = TAB_T if (40.0 < a < 140.0 and STRAP_Y[0] + 0.006 < y < STRAP_Y[1] - 0.012) else STRAP_T
            ri = r[j] + GAP + 0.001 + STRAP_FLARE * smoothstep(-0.012, STRAP_Y[1], y)   # the top flares over the pad's end
            rows_i.append((centre[0] + ri * ca, y, centre[1] + ri * sa))
            rows_o.append((centre[0] + (ri + tab) * ca, y, centre[1] + (ri + tab) * sa))
        outer.append(rows_o)
        inner.append(rows_i)
    return outer, inner


def palm(P, tags, joints):
    """The grip bar across the palm at the base of the fingers: a rounded strip (S608 stage 2: no square, jagged edges)."""
    keep = np.array([not t.startswith("Thumb") for t in tags])
    H = P[keep]
    xs, _, _ = knuckle_line(joints)
    centre = np.array([0.5 * (xs.min() + xs.max()), -0.014])
    angs = np.linspace(PALM_ANG[0], PALM_ANG[1], 21)
    ys = np.linspace(PALM_Y[0], PALM_Y[1], 5)
    R = np.array([fill_nan(np.array([radius_at(H, centre, y, a, 0.006, 10.0) for a in angs]), False) for y in ys])
    R = dilate_blur(R, 1, 3)
    outer, inner = [], []
    for i, y in enumerate(ys):
        across = math.sin(math.pi * i / (len(ys) - 1))        # 0 at the bar's two edges, 1 on its middle line
        rows_o, rows_i = [], []
        for j, a in enumerate(angs):
            ca, sa = math.cos(math.radians(a)), math.sin(math.radians(a))
            ri = R[i, j] + GAP
            t = PALM_T * (0.25 + 0.75 * math.sqrt(across))
            rows_i.append((centre[0] + ri * ca, y, centre[1] + ri * sa))
            rows_o.append((centre[0] + (ri + t) * ca, y, centre[1] + (ri + t) * sa))
        outer.append(rows_o)
        inner.append(rows_i)
    return outer, inner


def loop(P, tags, joints, finger):
    """One finger loop: a smooth closed tube round the finger's first bone (S608 stage 2: was a square band of 12 sides)."""
    a, b = joints[finger + "Proximal"], joints[finger + "Intermediate"]
    axis = (b - a) / np.linalg.norm(b - a)
    c = a + LOOP_AT * (b - a)
    F = P[tags == finger + "Proximal"]
    d = F - c
    along = d @ axis
    near = np.abs(along) < 0.007
    u = np.cross(axis, [1.0, 0.0, 0.0])
    u /= np.linalg.norm(u)
    v = np.cross(axis, u)
    n_round, n_prof = LOOP_ROUND, LOOP_PROF
    # The finger's reach in each direction round the loop (dilated and smoothed: a round, not a faceted, ring).
    rr = np.full(n_round, np.nan)
    if near.any():
        radial = d[near] - np.outer(along[near], axis)
        ang = np.arctan2(radial @ v, radial @ u)
        dist = np.linalg.norm(radial, axis=1)
        for k in range(n_round):
            t = 2.0 * math.pi * k / n_round
            diff = (ang - t + math.pi) % (2.0 * math.pi) - math.pi
            m = np.abs(diff) < math.radians(30.0)
            if m.any():
                rr[k] = float(np.max(dist[m] * np.cos(diff[m])))
    rr = fill_nan(rr, True) if not np.isnan(rr).all() else np.full(n_round, 0.009)
    rr = np.array([rr[[(k + o) % n_round for o in (-1, 0, 1)]].max() for k in range(n_round)])
    rr = smooth_ring(rr, True, 3)
    rows = []
    for k in range(n_round):
        t = 2.0 * math.pi * k / n_round
        w = math.cos(t) * u + math.sin(t) * v
        base = rr[k] + 0.0012 + 0.5 * LOOP_T
        ring = []
        for q in range(n_prof):
            ph = 2.0 * math.pi * q / n_prof
            ring.append(tuple(c + axis * (0.5 * LOOP_W * math.cos(ph)) + w * (base + 0.5 * LOOP_T * math.sin(ph))))
        rows.append(ring)
    return rows


def torus(bm, rows):
    """Faces of a tube closed both ways from rows [around][profile]."""
    V = [[bm.verts.new(p) for p in ring] for ring in rows]
    n, m = len(V), len(V[0])
    for i in range(n):
        for j in range(m):
            bm.faces.new((V[i][j], V[(i + 1) % n][j], V[(i + 1) % n][(j + 1) % m], V[i][(j + 1) % m]))
    return [v for ring in V for v in ring]


def smoothstep(a, b, x):
    t = min(1.0, max(0.0, (x - a) / (b - a)))
    return t * t * (3.0 - 2.0 * t)


def build(mirror_z):
    P, tags, joints = load_points()
    bm = bmesh.new()
    col = bm.verts.layers.float_color.new("Col")
    parts = [(pad(P, tags, joints), False, (0.0, 0.0, 1.0, 1.0)),
             (strap(P), True, (1.0, 0.0, 0.0, 1.0)),
             (palm(P, tags, joints), False, (0.0, 0.0, 0.0, 1.0))]
    for (outer, inner), closed, colour in parts:
        _, verts, _ = grid_solid(bm, outer, inner, closed, colour)
        for v in verts:
            v[col] = colour
    for f in FINGERS:
        for v in torus(bm, loop(P, tags, joints, f)):
            v[col] = (0.0, LOOP_TAG[f], 0.0, 1.0)
    # Frame (X, Y, Z) -> Blender (X, -Z, Y): the glTF exporter's Y-up turn brings it back to (X, Y, Z) in Godot.
    for v in bm.verts:
        x, y, z = v.co
        if mirror_z:
            z = -z
        v.co = (x, -z, y)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    for f in bm.faces:
        f.smooth = True
    me = bpy.data.meshes.new("mma_glove_r" if mirror_z else "mma_glove_l")
    bm.to_mesh(me)
    bm.free()
    # The exporter writes the ACTIVE colour attribute only (S608 first build: none was active, no colours went out).
    me.color_attributes.active_color = me.color_attributes["Col"]
    me.color_attributes.render_color_index = me.color_attributes.find("Col")
    return me


def material():
    m = bpy.data.materials.get("MMA_Glove") or bpy.data.materials.new("MMA_Glove")
    m.use_nodes = True
    bsdf = m.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (0.02, 0.02, 0.022, 1.0)
    bsdf.inputs["Roughness"].default_value = 0.55
    return m


def main():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    mat = material()
    os.makedirs(OUT, exist_ok=True)
    for side, mirror in (("l", False), ("r", True)):
        for o in list(bpy.data.objects):
            bpy.data.objects.remove(o, do_unlink=True)
        me = build(mirror)
        me.materials.append(mat)
        ob = bpy.data.objects.new("MMAGlove_" + side, me)
        bpy.context.scene.collection.objects.link(ob)
        ob.select_set(True)
        bpy.context.view_layer.objects.active = ob
        path = os.path.join(OUT, "mma_glove_%s.glb" % side)
        bpy.ops.export_scene.gltf(filepath=path, export_format="GLB", use_selection=True, export_vertex_color="ACTIVE",
                                  export_normals=True, export_texcoords=False, export_apply=True)
        tris = sum(len(p.vertices) - 2 for p in me.polygons)
        print("MMAGEAR1_GLOVE %s tris=%d verts=%d kb=%.1f" % (side, tris, len(me.vertices), os.path.getsize(path) / 1024.0))


main()
