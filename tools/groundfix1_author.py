"""GROUNDFIX1 (S601) - hand-authoring ONE GrappleMap recording on our men: keyed offsets, eased, bone lengths kept.

A measurement of a method (ops/research/TASK_GROUNDFIX1.md), nothing enters the game: it writes a corrected COPY of the
recording's keyframes (assets/grapplemap/authored/<id>.json, the same 2 men x 23 joints per keyframe, the Godot-space values
GrappleMapDB.decode_frame gives) that tools/groundfix1_check.gd plays in place of the map's recording and measures.

Keys (a JSON file, e.g. docs/groundfix1/keys_989.json):
  {"id": 989, "insert": [0.25, ...],          # extra keyframes at these u (keyframe index, fractional), Catmull-Rom of the data
   "keys": [{"u": 1, "man": 1, "joint": "LeftWrist", "off": [x, y, z], "why": "..."}, ...]}
  u is a keyframe index of the ORIGINAL recording (inserted keyframes sit at their fractional u). Every channel (man, joint)
  is 0 at the first and last keyframe (the joins to the recordings either side stay exact) and between its keys it is eased
  (smoothstep in u). joint:
    LeftWrist / RightWrist / LeftAnkle / RightAnkle   the hand (wrist, hand, fingers) or foot (ankle, heel, toe) moves rigidly;
                                                     the elbow / knee is solved (two-bone, its old bend plane): limb lengths kept
    LeftElbow / RightElbow / LeftKnee / RightKnee     the elbow / knee moves, the hand or foot stays (a grip or post is kept); the
                                                     result is put back on the two-bone circle: limb lengths kept
    Body                                             the whole man moves (all 23 joints)
    Hips                                             Core and both hips move, the legs follow by two-bone on fixed feet
  python tools/groundfix1_author.py docs/groundfix1/keys_989.json  -> assets/grapplemap/authored/989.json
"""
import json
import os
import sys

import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIGITS = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
JOINTS = ["LeftToe", "RightToe", "LeftHeel", "RightHeel", "LeftAnkle", "RightAnkle", "LeftKnee", "RightKnee",
          "LeftHip", "RightHip", "LeftShoulder", "RightShoulder", "LeftElbow", "RightElbow", "LeftWrist", "RightWrist",
          "LeftHand", "RightHand", "LeftFingers", "RightFingers", "Core", "Neck", "Head"]
J = {n: i for i, n in enumerate(JOINTS)}
# limb: root, mid, end, rigid children of the end
CHAINS = {}
for s in ("Left", "Right"):
    CHAINS[s + "Wrist"] = (s + "Shoulder", s + "Elbow", s + "Wrist", [s + "Hand", s + "Fingers"])
    CHAINS[s + "Ankle"] = (s + "Hip", s + "Knee", s + "Ankle", [s + "Heel", s + "Toe"])
MIDS = {s + m: (s + r, s + m, s + e) for s in ("Left", "Right") for r, m, e in (("Shoulder", "Elbow", "Wrist"), ("Hip", "Knee", "Ankle"))}


def load_db():
    text = open(os.path.join(ROOT, "assets/grapplemap/GrappleMap.txt"), encoding="utf-8").read()
    seqs, desc, digits = [], [], ""
    for line in text.split("\n"):
        line = line.rstrip("\r")
        if line.startswith(" "):
            if desc:
                seqs.append({"title": " ".join(d for d in desc if ":" not in d[:12]).replace("\\n", " ").strip(), "frames": []})
                desc = []
            digits += line.strip()
            while len(digits) >= 276:
                d = digits[:276]
                v = [(DIGITS.index(d[i]) * 62 + DIGITS.index(d[i + 1])) / 1000.0 for i in range(0, 276, 2)]
                a = np.array(v).reshape(2, 23, 3)
                a[:, :, 0] -= 2.0
                a[:, :, 2] -= 2.0
                seqs[-1]["frames"].append(a)
                digits = digits[276:]
        elif line:
            desc.append(line)
    return seqs


def catmull(frames, u):
    n = len(frames)
    i = min(int(np.floor(u)), n - 2)
    t = u - i
    p0, p1, p2, p3 = frames[max(i - 1, 0)], frames[i], frames[i + 1], frames[min(i + 2, n - 1)]
    return 0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t ** 3)


def two_bone(root, mid_hint, end, la, lb):
    """The mid joint for a limb from root to end with lengths la, lb, on the side of mid_hint (its bend plane)."""
    d = end - root
    dist = np.linalg.norm(d)
    dist = min(max(dist, abs(la - lb) + 1e-4), la + lb - 1e-4)
    ax = d / max(np.linalg.norm(d), 1e-9)
    x = (la * la - lb * lb + dist * dist) / (2 * dist)
    r = np.sqrt(max(la * la - x * x, 0.0))
    side = (mid_hint - root) - np.dot(mid_hint - root, ax) * ax
    if np.linalg.norm(side) < 1e-6:
        side = np.cross(ax, [0, 1, 0])
    side /= np.linalg.norm(side)
    return root + ax * x + side * r


def smooth(a):
    return a * a * (3 - 2 * a)


def channel(keys, us):
    """Offsets (len(us) x 3) for one channel: 0 at both ends, smoothstep between keys."""
    pts = sorted([(us[0], np.zeros(3)), (us[-1], np.zeros(3))] + [(float(k["u"]), np.array(k["off"], float)) for k in keys],
                 key=lambda p: p[0])
    out = []
    for u in us:
        for (ua, va), (ub, vb) in zip(pts, pts[1:]):
            if ua <= u <= ub:
                a = 0.0 if ub == ua else (u - ua) / (ub - ua)
                out.append(va + (vb - va) * smooth(a))
                break
    return np.array(out)


def author(spec, frames):
    n = len(frames)
    us = sorted(set(list(range(n)) + [float(x) for x in spec.get("insert", [])]))
    base = [frames[int(u)].copy() if float(u).is_integer() else catmull(frames, u) for u in us]
    out = [b.copy() for b in base]
    lengths = {}
    for m in (0, 1):
        for r, mid, e in MIDS.values():
            # each frame's own limb lengths (the data's), kept
            lengths[(m, r, mid)] = [np.linalg.norm(b[m, J[mid]] - b[m, J[r]]) for b in base]
            lengths[(m, mid, e)] = [np.linalg.norm(b[m, J[e]] - b[m, J[mid]]) for b in base]
    groups = {}
    for k in spec["keys"]:
        groups.setdefault((int(k["man"]), k["joint"]), []).append(k)
    order = ["Body", "Hips"]   # whole-body moves first, then limbs on top of them
    for (m, joint), ks in sorted(groups.items(), key=lambda g: (order.index(g[0][1]) if g[0][1] in order else 9, g[0])):
        off = channel(ks, us)
        for f, o in enumerate(off):
            p = out[f][m]
            if joint == "Body":
                p += o
            elif joint == "Hips":
                for nm in ("Core", "LeftHip", "RightHip"):
                    p[J[nm]] += o
                for s in ("Left", "Right"):
                    hip, knee, ank = J[s + "Hip"], J[s + "Knee"], J[s + "Ankle"]
                    p[knee] = two_bone(p[hip], p[knee], p[ank], lengths[(m, s + "Hip", s + "Knee")][f],
                                       lengths[(m, s + "Knee", s + "Ankle")][f])
            elif joint in CHAINS:
                r, mid, e, kids = CHAINS[joint]
                for nm in [e] + kids:
                    p[J[nm]] += o
                p[J[mid]] = two_bone(p[J[r]], p[J[mid]], p[J[e]], lengths[(m, r, mid)][f], lengths[(m, mid, e)][f])
                # an end out of reach: pulled back along the limb so the lengths hold (its children with it)
                reach = lengths[(m, r, mid)][f] + lengths[(m, mid, e)][f]
                d = p[J[e]] - p[J[r]]
                if np.linalg.norm(d) > reach:
                    back = d / np.linalg.norm(d) * reach - d
                    for nm in [e] + kids:
                        p[J[nm]] += back
            elif joint in MIDS:
                r, mid, e = MIDS[joint]
                p[J[mid]] = two_bone(p[J[r]], p[J[mid]] + o, p[J[e]], lengths[(m, r, mid)][f], lengths[(m, mid, e)][f])
            else:
                raise SystemExit("GROUNDFIX1_AUTHOR FAILED: unknown joint " + joint)
    return us, base, out


def main():
    spec = json.load(open(sys.argv[1], encoding="utf-8"))
    sid = int(spec["id"])
    seq = load_db()[sid]
    frames = seq["frames"]
    us, base, out = author(spec, frames)
    moved = max(float(np.max(np.linalg.norm(o - b, axis=2))) for o, b in zip(out, base))
    ends = max(float(np.max(np.linalg.norm(out[0] - frames[0], axis=1))), float(np.max(np.linalg.norm(out[-1] - frames[-1], axis=1))))
    doc = {"source_id": sid, "title": seq["title"], "source": "assets/grapplemap/GrappleMap.txt (GrappleMap, public domain)",
           "note": spec.get("note", ""), "keyframe_u": us, "keys": spec["keys"], "insert": spec.get("insert", []),
           "max_joint_moved_m": round(moved, 4), "ends_moved_m": round(ends, 4),
           "frames": [[[[round(float(c), 4) for c in v] for v in man] for man in kf] for kf in out]}
    dst = os.path.join(ROOT, "assets/grapplemap/authored/%d.json" % sid)
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    with open(dst, "w", encoding="utf-8") as fh:
        json.dump(doc, fh, separators=(",", ":"))
    print("GROUNDFIX1_AUTHOR wrote %s: %d keyframes (%d inserted), %d keys, max joint moved %.1f cm, ends moved %.2f cm"
          % (os.path.relpath(dst, ROOT), len(out), len(us) - len(frames), len(spec["keys"]), moved * 100, ends * 100))


if __name__ == "__main__":
    main()
