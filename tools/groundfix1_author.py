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
    Head                                             the data's Head joint moves; the rig aims the neck and the head at it, so the
                                                     head leaves and the face comes round with it (GROUNDFIX7's neck turn away)
  python tools/groundfix1_author.py docs/groundfix1/keys_989.json  -> assets/grapplemap/authored/989.json

GROUNDFIX6 (S602, ops/research/TASK_GROUNDFIX6.md): a LIMB-in-trunk violation is answered with the PAIR'S SEPARATION on top
  of the limb key - half its depth on each man, along the trace's own normal, and by OWNER: the trace's `n` runs from the
  closest point on the other man's body to the closest point on this man's limb, so the limb's owner moves along +n and the
  trunk's owner along -n (the other way round the pair CLOSES by the full offset - GROUNDFIX5 measured 989's 5.2 -> 9.6 that
  way). The keys are `Body` (the whole man), one per man per blocked u (in a position: one each), stacked on whatever Body keys
  the base already has. This is the lever GROUNDFIX5 kept for pos_99 (5.4 -> 1.0 cm in ONE pass) and the one the limb-only
  loop stalls on (7.4 -> 5.4 in four passes: the elbow channel has no radial freedom). No cap on the separation; a passer is
  decided by the check, not by the suggestion. A TORSO-in-torso violation keeps GROUNDFIX2's own half-each rule, and where
  both rules land on ONE man at one u the two translations ADD UP into a single Body key (before, the separation silently
  replaced the torso key of the same man - pos_63's 5.7 cm torso translation was lost that way in the first sweep round).

GROUNDFIX7 (S603, ops/research/TASK_GROUNDFIX7.md): the HEAD / FACE lever. A head-, face- or neck-in-body trace line now competes
  for the PAIR'S SEPARATION like a limb does. Before, those parts were listed and never keyed, so on a position where a head was the
  deepest violation the one separation of that u was picked by another limb and the head had no answer at all (GROUNDFIX6's 27
  positions blocked by a head / face). On top of that separation, where it alone leaves a head or a face inside by more than the park
  bar (2 cm), ONE more key turns the head away: a `Head` key moves the data's Head joint PERPENDICULAR to the data's own neck->head
  axis - a move along that axis changes the aim not at all and the drawn head never moves - by the leftover (capped per pass, so it
  stays a small turn), away from the other man (the trace's `n`). The rig's aim solve turns the neck and head to follow, so the head
  leaves and the face comes round with it. No key is written when the push is nearly along the neck axis (a turn could not move the
  head there). "eyes decide" still governs the LOOK: this is only about interpenetration, and no face key is written on its own.

GROUNDFIX2 (S602, ops/research/TASK_GROUNDFIX2.md):
  POSITIONS: an id 0-600 is a position (ONE keyframe); its keys sit at u 0 and apply whole (no ends to pin) and the copy is
  written as assets/grapplemap/authored/pos_<id>.json.
  "start_pos" / "end_pos": "assets/grapplemap/authored/pos_<id>.json" - the move starts / ends ON the authored position: the
  position's correction (authored - map) is laid on the move's first / last keyframe the way the move holds that position
  (GrappleGraph.align's swap / mirror / turn, re-done here) and eased out over "pos_span" keyframes (default: the whole move).
  The keys' own channels stay 0 at both ends, so the join to the authored position is exact.
  --suggest <trace.txt> [--base <keys.json>] [--out <keys.json>] [--pos 1 (a position: every key at u 0)] [--uend <n>]
  (a move's last ORIGINAL keyframe index, for the clamping of a key that lands on an end; the trace's own GF_INFO count is
  the AUTHORED copy's, which runs higher when it carries inserted keyframes): keys from groundfix1_check.gd trace=1 lines (GF_TRACE), the
  session-only helper of GROUNDFIX1 made a tool: for each limb inside the other man, the joint that moves it (forearm/hand ->
  wrist, or the elbow when the inside part is near the elbow; upperarm -> elbow; thigh -> knee; shin -> ankle or knee; foot ->
  ankle; a torso part -> half the depth on each man, Hips for the pelvis, Body for the trunk), keyed at the deepest frame of
  each quarter keyframe along the trace normal to depth minus CONTACT_M (contact, not clearance), stacked on the base keys'
  value there. Head / face / neck inside get the pair's separation and, where that leaves them inside, a small neck turn away
  (GROUNDFIX7; eyes still decide the LOOK). A suggestion: the author reviews it.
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
    """Offsets (len(us) x 3) for one channel: 0 at both ends, smoothstep between keys (a position: its keys summed)."""
    if len(us) == 1:
        return np.array([sum((np.array(k["off"], float) for k in keys), np.zeros(3))])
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
    lay_positions(spec, frames, us, base)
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
            elif joint == "Head":   # GROUNDFIX7: the neck turn away - the data's Head joint moves and the rig's aim solve
                p[J["Head"]] += o   # turns the neck / head to follow, so the drawn head leaves and the face comes with it
            else:
                raise SystemExit("GROUNDFIX1_AUTHOR FAILED: unknown joint " + joint)
    return us, base, out


def relabel(f, swap, mirror):
    men = f[::-1].copy() if swap else f.copy()
    if mirror:
        idx = [J[n.replace("Left", "#").replace("Right", "Left").replace("#", "Right")] for n in JOINTS]
        men = men[:, idx, :].copy()
        men[:, :, 0] *= -1
    return men


def yaw_fit(a, b):
    """GrappleGraph._yaw_fit: the turn about Y + shift taking a onto b; returns (fn applying it, mean error)."""
    ca, cb = a.reshape(-1, 3).mean(0), b.reshape(-1, 3).mean(0)
    p, q = a.reshape(-1, 3) - ca, b.reshape(-1, 3) - cb
    sx = float(np.sum(p[:, 0] * q[:, 0] + p[:, 2] * q[:, 2]))
    sy = float(np.sum(p[:, 2] * q[:, 0] - p[:, 0] * q[:, 2]))
    best = None
    for ang in (np.arctan2(sy, sx), -np.arctan2(sy, sx)):
        c, s_ = np.cos(ang), np.sin(ang)
        rot = np.array([[c, 0, s_], [0, 1, 0], [-s_, 0, c]])   # Godot Basis(UP, ang)
        sh = np.array([cb[0], 0, cb[2]]) - rot @ np.array([ca[0], 0, ca[2]])
        fn = (lambda r, t: (lambda x: x @ r.T + t))(rot, sh)
        err = float(np.mean(np.linalg.norm(fn(a) - b, axis=-1)))
        if best is None or err < best[1]:
            best = (fn, err, rot)
    return best


def lay_positions(spec, frames, us, base):
    """start_pos / end_pos: the authored position's correction laid on the move's end keyframe, eased out (in place)."""
    db = None
    for key, end in (("start_pos", 0), ("end_pos", -1)):
        if not spec.get(key):
            continue
        doc = json.load(open(os.path.join(ROOT, spec[key]), encoding="utf-8"))
        db = db or load_db()
        mp = db[int(doc["source_id"])]["frames"][0]
        ap = np.array(doc["frames"][0], float)
        tgt = frames[end]
        best = None
        for swap in (False, True):
            for mirror in (False, True):
                fn, err, _r = yaw_fit(relabel(mp, swap, mirror), tgt)
                if best is None or err < best[3]:
                    best = (swap, mirror, fn, err)
        swap, mirror, fn, err = best
        delta = fn(relabel(ap, swap, mirror)) - fn(relabel(mp, swap, mirror))
        span = float(spec.get("pos_span", us[-1]))
        for f, u in enumerate(us):
            d = (u - us[0]) if end == 0 else (us[-1] - u)
            w = 1.0 - smooth(min(max(d / span, 0.0), 1.0))
            base[f] += delta * w
        print("GROUNDFIX2_POS %s %s: fit %.1f cm (swap %s mirror %s), correction up to %.1f cm, eased over %.2f keyframes"
              % (key, spec[key], err * 100, swap, mirror, float(np.max(np.linalg.norm(delta, axis=-1))) * 100, span))


CONTACT_M = 0.007
LIMB_JOINT = {"forearm": ("Wrist", "Elbow"), "hand": ("Wrist", "Wrist"), "upperarm": ("Elbow", "Elbow"),
              "thigh": ("Knee", "Knee"), "shin": ("Ankle", "Knee"), "foot": ("Ankle", "Ankle")}
## GROUNDFIX7: the head parts (they get the pair's separation like a limb, and a neck turn where that is not enough).
HEAD_PARTS = ("head", "face", "neck")
HEAD_BAR_M = 0.02       # a head / face left inside by more than the park bar after the separation gets a neck turn
HEAD_TURN_MAX_M = 0.03  # the most of the data's Head joint one pass moves (a small turn; the passes stack)
HEAD_PERP_MIN = 0.30    # below this the push is along the neck axis and a turn could not move the head: no key is written


def perp(v, u):
    """`v` without its component along the unit `u` (zero when it lies along `u`)."""
    p = np.asarray(v, float) - np.asarray(u, float) * float(np.dot(np.asarray(u, float), v))
    return p / np.linalg.norm(p) if np.linalg.norm(p) > 1e-9 else np.zeros(3)


def neck_axis(frames, u, man):
    """The data's own neck -> head direction at keyframe u (the axis a turn must move the head square to)."""
    f = frames[int(round(u))] if float(u).is_integer() else catmull(frames, u)
    d = f[man][J["Head"]] - f[man][J["Neck"]]
    return d / max(np.linalg.norm(d), 1e-9)


def suggest(trace_path, base_path, out_path, position=False, uend=None):
    import re
    spec = json.load(open(base_path, encoding="utf-8")) if base_path else {"keys": [], "insert": []}
    pat = re.compile(r"GF_TRACE (\d+) ([\d.]+) u([\d.]+) man(\d) (\S+) in (\S+) ([\d.]+)cm along([\d.-]+) n\(([-\d.]+),([-\d.]+),([-\d.]+)\)")
    best, skipped, sep, head = {}, {}, {}, {}
    u_last = float(uend or 0.0)   # a move's last ORIGINAL keyframe index (an authored copy's own count runs higher: inserts)
    sid = -1
    for line in open(trace_path, encoding="utf-8", errors="replace"):
        mu = re.search(r"GF_INFO .*\"id\":(\d+).*\"keyframes\":(\d+)", line)
        if mu:
            sid = int(mu.group(1))
            if uend is None:
                u_last = float(int(mu.group(2)) - 1)
        m = pat.search(line)
        if not m:
            continue
        u, man, limb, part = float(m.group(3)), int(m.group(4)), m.group(5), m.group(6)
        depth, along = float(m.group(7)) / 100.0, float(m.group(8))
        n = np.array([float(m.group(9)), float(m.group(10)), float(m.group(11))])
        head_p = limb in HEAD_PARTS
        if limb.startswith("TORSO:"):
            joint = "Hips" if limb[6:] == "pelvis" else "Body"
            push = max(depth - CONTACT_M, 0.0) * 0.5
        elif head_p:   # GROUNDFIX7: the head parts get the pair's separation, and a neck turn only if that is not enough
            joint = None
            push = max(depth - CONTACT_M, 0.0)
        else:
            kind, side = limb[:-1], {"L": "Left", "R": "Right"}.get(limb[-1:], "")
            if kind not in LIMB_JOINT or not side:
                skipped[(man, limb)] = max(skipped.get((man, limb), 0.0), depth)
                continue
            far, near = LIMB_JOINT[kind]
            joint = side + (far if along >= 0.5 else near)
            push = max(depth - CONTACT_M, 0.0)
        u_blk = 0.0 if position else round(u * 4) / 4.0   # a position has one keyframe
        if not limb.startswith("TORSO:"):   # GROUNDFIX6: the pair's separation, on top of the limb key (the owner rule)
            s = sep.get(u_blk)   # ONE separation per blocked u: the deepest violation there (never a sum: a position's 16
            if s is None or depth > s["depth"]:   # frames repeat the same violation, and a sum walked the pair 70 cm apart)
                sep[u_blk] = {"depth": depth, "n": n, "half": push * 0.5, "limb": limb, "part": part, "man": man}
            if head_p:   # GROUNDFIX7: the deepest head / face violation of this u and this man (the neck turn's candidate)
                h = head.get((u_blk, man))
                if h is None or depth > h["depth"]:
                    head[(u_blk, man)] = {"depth": depth, "n": n, "limb": limb, "part": part}
        if joint is None:
            continue
        b = (man, joint, u_blk)
        if b not in best or depth > best[b][0]:
            best[b] = (depth, n * push, limb, part)
    base_keys = list(spec["keys"])   # stack on the keys as they were, never on this run's own
    u_end = u_last or max((b[2] for b in best), default=0.0)
    add = []
    torso_body = {}
    for (man, joint, u), (depth, off, limb, part) in sorted(best.items()):
        if joint == "Body":   # GROUNDFIX6: this and the separation both translate the WHOLE man at one u: merged below
            torso_body[(man, u)] = (off, depth, limb, part)
            continue
        add.append((man, joint, u, off, depth, "suggested: %s %s in %s %.1f cm, along the trace normal to the surface"
                    % (["red", "blue"][man], limb, part, depth * 100)))
    for (man, u), (off, depth, limb, part) in sorted(torso_body.items()):
        add.append((man, "Body", u, off, depth, "suggested: %s in %s %.1f cm, half the depth on each man "
                    "(the torso-in-torso rule)" % (limb, part, depth * 100)))
    for u, s in sorted(sep.items()):   # GROUNDFIX6: one Body key per man per blocked u, on the ONE deepest violation there
        for who, sgn, w in ((s["man"], 1.0, "the limb's owner"), (1 - s["man"], -1.0, "the trunk's owner")):
            off = s["n"] * s["half"] * sgn
            why = ("suggested: the pair's separation (the owner rule): %.1f cm on each man along the deepest "
                   "limb-in-trunk normal (%s %.1f cm in %s), %s along %s" % (s["half"] * 100, s["limb"],
                   s["depth"] * 100, s["part"], w, "+n" if sgn > 0 else "-n"))
            both = torso_body.pop((who, u), None)
            if both is not None:   # the two translations of one man add up (never one silently replacing the other)
                off = off + both[0]
                why += " + the torso-in-torso key (%s in %s %.1f cm, half each)" % (both[2], both[3], both[1] * 100)
            add.append((who, "Body", u, off, max(s["depth"], both[1] if both else 0.0), why))
    db = None
    for (u, man), h in sorted(head.items()):   # GROUNDFIX7: the neck turn, where the separation alone leaves the head inside
        s = sep.get(u)
        share = max(float(np.dot(s["n"], h["n"])), 0.0) if s else 0.0
        left = h["depth"] - max(s["depth"] - CONTACT_M, 0.0) * share   # what the pair's separation leaves of it, along n
        if left <= HEAD_BAR_M or left - CONTACT_M <= 0.0:
            continue   # the separation alone answers this head / face, or there is nothing left of it to take
        if db is None:
            db = load_db()
        if sid < 0 or sid >= len(db):
            continue
        axis = neck_axis(db[sid]["frames"], u, man)   # the data's own neck -> head axis: a turn moves the head square to it
        if float(np.linalg.norm(h["n"] - axis * float(np.dot(axis, h["n"])))) < HEAD_PERP_MIN:
            continue   # the push is along the neck axis: a turn could not move the head there, so no key is written
        mag = min(left - CONTACT_M, HEAD_TURN_MAX_M)
        off = perp(h["n"], axis) * mag
        add.append((man, "Head", u, off, h["depth"], "suggested: a neck turn away (the %s %.1f cm in %s; the pair's separation "
                    "leaves %.1f cm, so the head is moved %.1f cm square to the neck axis, away)" % (h["limb"], h["depth"] * 100,
                    h["part"], left * 100, mag * 100)))
    added = 0
    for man, joint, u, off, depth, why in add:
        if not position:   # a move's first / last keyframe is its join: a key there moves just inside it
            u = min(max(u, 0.25), max(u_end - 0.25, 0.25)) if (u <= 0.0 or u >= u_end) else u
        have = [k for k in base_keys if int(k["man"]) == man and k["joint"] == joint]
        cur = np.zeros(3)
        if have:   # the channel's value at u today, so the new key stacks on it
            grid = sorted(set([0.0, u, 1e9] + [float(k["u"]) for k in have]))
            cur = channel(have, [0.0] if position else grid)[0 if position else grid.index(u)] if (u > 0 or position) else np.zeros(3)
            spec["keys"] = [k for k in spec["keys"] if not (int(k["man"]) == man and k["joint"] == joint and float(k["u"]) == u)]
        spec["keys"].append({"u": u, "man": man, "joint": joint, "off": [round(float(c), 4) for c in cur + off], "why": why})
        if not float(u).is_integer() and u not in spec.setdefault("insert", []):
            spec["insert"].append(u)
        added += 1
    seen = {}
    for k in spec["keys"]:   # a clamped key may land on another one's u: the later (deeper-first order kept) wins
        seen[(int(k["man"]), k["joint"], float(k["u"]))] = k
    spec["keys"] = list(seen.values())
    json.dump(spec, open(out_path, "w", encoding="utf-8"), indent=1)
    sep_cm = float(max((v["half"] for v in sep.values()), default=0.0)) * 100.0
    print("GROUNDFIX2_SUGGEST %d keys from %s -> %s (%d keys in all, the pair's separation up to %.1f cm on a man)%s"
          % (added, trace_path, out_path, len(spec["keys"]), sep_cm,
             "".join("; NOT KEYED %s man%d %.1f cm" % (lb, mn, d * 100) for (mn, lb), d in skipped.items())))


def join(pos_path, move_path, end):
    """--join <pos.json> <move.json> start|end: the authored position against the authored move's first / last keyframe,
    laid on it the way GrappleGraph.align does (swap / mirror / turn): max and mean joint distance, metres."""
    a = np.array(json.load(open(os.path.join(ROOT, pos_path), encoding="utf-8"))["frames"][0], float)
    mv = json.load(open(os.path.join(ROOT, move_path), encoding="utf-8"))
    b = np.array(mv["frames"][0 if end == "start" else -1], float)
    best = None
    for swap in (False, True):
        for mirror in (False, True):
            fn, err, _r = yaw_fit(relabel(a, swap, mirror), b)
            if best is None or err < best[1]:
                best = (fn(relabel(a, swap, mirror)), err)
    mx = float(np.max(np.linalg.norm(best[0] - b, axis=-1)))
    print("GROUNDFIX2_JOIN %s -> %s %s: max %.3f m, mean %.3f m" % (pos_path, move_path, end, mx, best[1]))


def main():
    if sys.argv[1] == "--join":
        join(sys.argv[2], sys.argv[3], sys.argv[4])
        return
    if sys.argv[1] == "--suggest":
        args = dict(zip(sys.argv[3::2], sys.argv[4::2]))
        suggest(sys.argv[2], args.get("--base"), args.get("--out", "suggested_keys.json"), args.get("--pos") == "1",
                int(args["--uend"]) if args.get("--uend") else None)
        return
    spec = json.load(open(sys.argv[1], encoding="utf-8"))
    sid = int(spec["id"])
    seq = load_db()[sid]
    frames = seq["frames"]
    us, base, out = author(spec, frames)
    moved = max(float(np.max(np.linalg.norm(o - b, axis=2))) for o, b in zip(out, base))
    ends = max(float(np.max(np.linalg.norm(out[0] - frames[0], axis=-1))), float(np.max(np.linalg.norm(out[-1] - frames[-1], axis=-1))))
    doc = {"source_id": sid, "title": seq["title"], "source": "assets/grapplemap/GrappleMap.txt (GrappleMap, public domain)",
           "note": spec.get("note", ""), "keyframe_u": us, "keys": spec["keys"], "insert": spec.get("insert", []),
           "start_pos": spec.get("start_pos", ""), "end_pos": spec.get("end_pos", ""),
           "max_joint_moved_m": round(moved, 4), "ends_moved_m": round(ends, 4),
           "frames": [[[[round(float(c), 4) for c in v] for v in man] for man in kf] for kf in out]}
    dst = os.path.join(ROOT, spec.get("out") or "assets/grapplemap/authored/%s%d.json" % ("pos_" if len(frames) == 1 else "", sid))
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    with open(dst, "w", encoding="utf-8") as fh:
        json.dump(doc, fh, separators=(",", ":"))
    print("GROUNDFIX1_AUTHOR wrote %s: %d keyframes (%d inserted), %d keys, max joint moved %.1f cm, ends moved %.2f cm"
          % (os.path.relpath(dst, ROOT), len(out), len(us) - len(frames), len(spec["keys"]), moved * 100, ends * 100))


if __name__ == "__main__":
    main()
