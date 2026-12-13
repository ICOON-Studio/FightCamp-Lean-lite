"""EXEMOTION1: reads the rows of tools/exemotion1_measure.gd.

THE CAMERA: how far the WORLD moves in the picture from one picture to the next (a point standing still where the pair's middle was,
seen by both lenses: px of a 1080 screen), and how often it turns back on itself (a shake: two moves over 1.5 px in opposite
directions within 3 pictures). A smooth pan moves the world and never turns back.
THE SEAMS: every picture a man's take changes. The jump = how far head / hips / hands / feet go in the pictures round the change,
against how far the same part goes a picture at most in the 6 pictures before (a punch is fast: a seam is a speed out of nowhere).

    python tools/exemotion1_read.py <marks.json.rows.csv> [--list]
"""
import csv
import math
import sys
from collections import defaultdict

BONES = ["Head", "Hips", "LeftHand", "RightHand", "LeftFoot", "RightFoot"]


def sub(a, b): return [a[i] - b[i] for i in range(3)]
def dot(a, b): return sum(x * y for x, y in zip(a, b))
def cross(a, b): return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
def norm(a):
    n = math.sqrt(dot(a, a)) or 1.0
    return [x / n for x in a]


def project(row, p):
    fwd = norm([row["fx"], row["fy"], row["fz"]])
    right = norm(cross(fwd, [0, 1, 0]))
    up = cross(right, fwd)
    eye = [row["cx"], row["cy"], row["cz"]]
    eye = [eye[i] + right[i] * row["ho"] + up[i] * row["vo"] for i in range(3)]
    d = sub(p, eye)
    z = max(0.2, dot(d, fwd))
    f = 540.0 / math.tan(math.radians(row["fov"]) / 2.0)
    return (960 + dot(d, right) / z * f + row["vx"], 540 - dot(d, up) / z * f + row["vy"])


def bone(row, b, i): return [row[f"{b}{i}{a}"] for a in "xyz"]


def kind(c):
    if c == "ground":
        return "ground"
    if c.startswith("md_"):
        return "kick"
    if c.startswith("st_wait") or c == "pro_idle":
        return "guard"
    if any(w in c for w in ("hit", "gut", "shot_to", "react", "stun")):
        return "reaction"
    if any(w in c for w in ("dodge", "weave", "slip", "duck", "block", "parry")):
        return "defence"
    if any(w in c for w in ("knock", "fall", "countdown")):
        return "down"
    if "win" in c:
        return "win"
    if c.startswith("st_") or "step" in c or "walk" in c:
        return "step"
    return "punch"


def pct(xs, p):
    xs = sorted(xs)
    return xs[min(len(xs) - 1, int(p * len(xs)))] if xs else 0.0


def main():
    path = sys.argv[1]
    rows = []
    for r in csv.DictReader(open(path, encoding="utf8")):
        rows.append({k: (v if k.startswith("clip") else float(v)) for k, v in r.items()})
    rows = [r for r in rows if r["pic"] > 0]
    moves, hip = [], []
    for a, b in zip(rows, rows[1:]):
        mid = [(bone(a, "Hips", 0)[i] + bone(a, "Hips", 1)[i]) / 2 for i in range(3)]
        p, q = project(a, mid), project(b, mid)
        moves.append((q[0] - p[0], q[1] - p[1]))
        z = [abs(b["fov"] / a["fov"] - 1.0)]
        hip.append(z[0])
    size = [math.hypot(*m) for m in moves]
    cuts = [i for i, s in enumerate(size) if s > 150 or
            math.dist([rows[i][k] for k in ("cx", "cy", "cz")], [rows[i + 1][k] for k in ("cx", "cy", "cz")]) > 0.6]
    cutset = set(cuts)
    back = []
    for i in range(len(moves)):
        if i in cutset or size[i] < 1.5:
            continue
        for j in range(i + 1, min(i + 4, len(moves))):
            if j in cutset:
                break
            if size[j] >= 1.5 and dot(moves[i] + (0,), moves[j] + (0,)) < -0.3 * size[i] * size[j]:
                back.append(j)
                break
    live = [s for i, s in enumerate(size) if i not in cutset]
    secs = len(rows) / 30.0
    print(f"THE CAMERA  {len(rows)} pictures, {secs:.0f} s")
    print(f"  the world moves in the picture: median {pct(live, .5):.1f} px, p95 {pct(live, .95):.1f}, worst {max(live):.1f}")
    print(f"  it turns back on itself {len(set(back))} times ({len(set(back)) / secs * 60:.0f} a minute); nudged on a hit in {sum(1 for r in rows if abs(r['ho']) + abs(r['vo']) > 0.001)} pictures")
    print(f"  zooming (over 0.4 % a picture) in {sum(1 for z in hip if z > .004)} pictures; cuts {len(cuts)}: {[int(rows[c + 1]['pic']) for c in cuts][:30]}")
    far = sorted(range(len(size)), key=lambda i: -size[i] if i not in cutset else 0)[:12]
    print("  the largest moves (picture: px):", ", ".join(f"{int(rows[i + 1]['pic'])}: {size[i]:.0f}" for i in sorted(far)))

    seams = defaultdict(list)
    listing = []
    for i in (0, 1):
        for n in range(7, len(rows) - 3):
            a, b = rows[n - 1][f"clip{i}"], rows[n][f"clip{i}"]
            if a == b:
                continue
            worst, part = 0.0, ""
            for bn in BONES:
                before = max(math.dist(bone(rows[k], bn, i), bone(rows[k - 1], bn, i)) for k in range(n - 5, n - 1))
                now = max(math.dist(bone(rows[k], bn, i), bone(rows[k - 1], bn, i)) for k in range(n, n + 2))
                if now - before > worst:
                    worst, part = now - before, bn
            key = f"{kind(a)} -> {kind(b)}"
            seams[key].append(worst * 100)
            listing.append((worst * 100, int(rows[n]["pic"]), i, a, b, part))
    print("\nTHE SEAMS  (the most any part jumps in one picture beyond its speed before, cm)")
    for k, v in sorted(seams.items(), key=lambda kv: -pct(kv[1], .9)):
        print(f"  {k:24s} {len(v):4d}  median {pct(v, .5):5.1f}  p90 {pct(v, .9):5.1f}  worst {max(v):5.1f}")
    alls = [x[0] for x in listing]
    print(f"  ALL {len(alls)} seams: over 12 cm {sum(1 for x in alls if x > 12)}, over 25 cm {sum(1 for x in alls if x > 25)}")
    # a man who stops dead and starts again: the longest he shows the guard between two of his own strikes
    if "--list" in sys.argv:
        for w, pic, i, a, b, part in sorted(listing, reverse=True)[:40]:
            print(f"   {w:5.1f} cm  picture {pic}  man {'AB'[i]}  {a} -> {b}  ({part})")


main()
