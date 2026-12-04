"""CASCREFINE1: one take of the Animo pack as its own FBX, optionally re-timed (Cascadeur cannot import the 121-take file:
"invalid vector subscript"). Blender, background:
  blender -b --factory-startup -P split_take.py -- <pack.fbx> <out_dir> <Take> [name=<out stem>] [cap=<cm>] [amp=<x>]
      [hold=<frames>] [len=<frames>]
cap=<cm>: IN-BETWEENS ON A SNAP. The take is re-timed so the head never travels more than <cap> cm in one 30 fps frame
  (the fast frames get more time, the slow ones less; the total length is kept unless len= is given) - what an animator
  does by keying in-betweens across a snap.
hold=<n>: a short hold at the peak (the frame where the head is furthest from its first pose) of n frames, eased.
amp=<x>: the move bigger or smaller: every bone's turn from the take's FIRST pose scaled by x (and the root's travel).
len=<n>: the output length in frames (default the take's).
Writes <out_dir>/<name>.fbx (armature + that one action, a key on every frame at 30 fps). Never into git."""
import bpy, sys, os
from mathutils import Quaternion, Vector
a = sys.argv[sys.argv.index("--") + 1:]
src, out, take = a[0], a[1], a[2]
kw = dict(x.split("=", 1) for x in a[3:])
name = kw.get("name", take)
cap = float(kw.get("cap", "0")); amp = float(kw.get("amp", "1")); hold = int(kw.get("hold", "0"))
os.makedirs(out, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.fbx(filepath=src, automatic_bone_orientation=False, ignore_leaf_bones=False)
arm = [o for o in bpy.context.scene.objects if o.type == "ARMATURE"][0]
acts = [x for x in bpy.data.actions if take in x.name.split("|")[-1] or x.name.endswith("_" + take)]
acts = [x for x in acts if ("_" + take + ":") in x.name or x.name.endswith("_" + take) or ("_" + take + "|") in x.name]
if len(acts) > 1:
    ph = [x for x in acts if "Philly" in x.name]
    acts = ph if (take in ("Guard",) or all("Philly" in x.name for x in acts)) else [x for x in acts if "Philly" not in x.name]
if not acts:
    print("SPLIT FAIL no action for", take); sys.exit(1)
act = acts[0]
arm.animation_data_create(); arm.animation_data.action = act
sc = bpy.context.scene; sc.render.fps = 30
f0, f1 = int(act.frame_range[0]), int(act.frame_range[1])
pb = arm.pose.bones
head = [b for b in pb if b.name.endswith("Bip01 Head")][0]
root = [b for b in pb if b.name.endswith("Bip01 Pelvis")][0]


def sample(t):
    sc.frame_set(int(t), subframe=t - int(t))
    q = {b.name: b.matrix_basis.to_quaternion() for b in pb}
    l = {b.name: b.matrix_basis.to_translation() for b in pb}
    q["__obj__"] = arm.matrix_basis.to_quaternion(); l["__obj__"] = arm.matrix_basis.to_translation()   # the root Bip01 node moves too
    return (q, l, (arm.matrix_world @ head.head))


src_frames = [sample(float(f)) for f in range(f0, f1 + 1)]
n = len(src_frames)
L = int(kw.get("len", str(n)))
# time warp: cost of each source step = max(1, travel / cap); a hold adds cost at the peak
d = [(src_frames[i + 1][2] - src_frames[i][2]).length * 100.0 for i in range(n - 1)]
cost = [max(1.0, di / cap) if cap > 0 else 1.0 for di in d]
h0 = src_frames[0][2]
peak = max(range(n), key=lambda i: (src_frames[i][2] - h0).length)
if hold > 0 and peak < n - 1:
    cost[peak] += hold
cum = [0.0]
for c in cost:
    cum.append(cum[-1] + c)
T = cum[-1]


def src_time(u):   # output frame u (0..L-1) -> source frame index (float), inverse of the warp
    w = u / max(1, L - 1) * T
    for i in range(n - 1):
        if cum[i + 1] >= w:
            seg = cum[i + 1] - cum[i]
            return i + ((w - cum[i]) / seg if seg > 0 else 0.0)
    return float(n - 1)


q0, l0, _ = src_frames[0]
outk = []
for u in range(L):
    s = src_time(u)
    i = min(int(s), n - 2); fr = s - i
    qa, la, _ = src_frames[i]; qb, lb, _ = src_frames[i + 1]
    Q = {}; Lc = {}
    for bn in qa:
        q = qa[bn].slerp(qb[bn], fr)
        if amp != 1.0:
            dq = q0[bn].inverted() @ q
            ax, ang = dq.to_axis_angle()
            q = q0[bn] @ Quaternion(ax, ang * amp)
        Q[bn] = q
        l = la[bn].lerp(lb[bn], fr)
        Lc[bn] = l0[bn] + (l - l0[bn]) * amp if amp != 1.0 else l
    outk.append((Q, Lc))
new = bpy.data.actions.new(name)
arm.animation_data.action = new
for b in pb:
    b.rotation_mode = "QUATERNION"
arm.rotation_mode = "QUATERNION"
for u, (Q, Lc) in enumerate(outk):
    arm.rotation_quaternion = Q["__obj__"]; arm.location = Lc["__obj__"]
    arm.keyframe_insert("rotation_quaternion", frame=f0 + u); arm.keyframe_insert("location", frame=f0 + u)
    for b in pb:
        b.rotation_quaternion = Q[b.name]; b.location = Lc[b.name]
        b.keyframe_insert("rotation_quaternion", frame=f0 + u); b.keyframe_insert("location", frame=f0 + u)
sc.frame_start, sc.frame_end = f0, f0 + L - 1
for o in bpy.context.scene.objects:
    o.select_set(o == arm or o.parent == arm)
p = os.path.join(out, name + ".fbx")
bpy.ops.export_scene.fbx(filepath=p, use_selection=True, object_types={"ARMATURE", "MESH"}, add_leaf_bones=False,
                         bake_anim=True, bake_anim_use_all_actions=False, bake_anim_use_nla_strips=False,
                         bake_anim_simplify_factor=0.0, armature_nodetype="NULL")
mx = max(d) if d else 0
chk = []
for u in range(f0, f0 + L):
    sc.frame_set(u); chk.append((arm.matrix_world @ head.head).copy())
mo = max(((chk[i + 1] - chk[i]).length * 100.0 for i in range(len(chk) - 1)), default=0)
print("SPLIT %s <- %s src=%d out=%d head step max %.1f -> %.1f cm/frame (cap %s) path %.0f -> %.0f cm peak f%d hold %d amp %.2f -> %s" % (
    name, act.name, n, L, mx, mo, cap, sum(d), sum((chk[i + 1] - chk[i]).length * 100.0 for i in range(len(chk) - 1)), peak, hold, amp, p))
