"""liveguard_join.py - LIVEGUARD1 phase A (S600): where a punch run snaps when it is played from a guard-loop frame and back
into one. Per man, on his own solo pictures, 480-px page units:
  raw  = his picture as rendered (both renders use the ring camera at Mid): middle x / head top / lowest row moves
  pose = the same after lining up his feet (the page places each man's layer by his spot): head dx/dy and gloves dx/dy
         against his feet - the jump the eye sees when the drawing changes
For each loop: the loop's frame 0 and the BEST frame (the least pose jump), into the run's first picture (entry) and from
its last picture (exit). The run's own biggest step between two of its pictures is printed beside, for scale.
    python tools/liveguard_join.py <run_dir> <run> <loop_dir>|<loop_run> [...]
"""
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image


def read(p, side):
    a = np.asarray(Image.open(p).convert("RGBA")).astype(int)
    al = a[:, :, 3] > 24
    ys, xs = np.nonzero(al)
    k = 480.0 / a.shape[1]
    top, bot = ys.min(), ys.max()
    feet = al[int(bot - 0.12 * (bot - top)):bot + 1]
    fy, fx = np.nonzero(feet)
    R, G, B = a[:, :, 0], a[:, :, 1], a[:, :, 2]
    gl = ((R > 150) & (G < 90) & (B < 100)) if side == "red" else ((B > 150) & (R < 110) & (G < 140))
    gl = gl & al
    gl[int(top + 0.45 * (bot - top)):] = False
    gy, gx = np.nonzero(gl)
    hx = xs[ys < top + 0.06 * (bot - top)].mean()
    return {"mid": xs.mean() * k, "top": top * k, "bot": bot * k, "feet_x": fx.mean() * k, "head": (hx * k, top * k),
            "glove": (gx.mean() * k, gy.mean() * k) if len(gx) else (0.0, 0.0)}


def pose_jump(a, b):
    ha = (a["head"][0] - a["feet_x"], a["head"][1] - a["bot"])
    hb = (b["head"][0] - b["feet_x"], b["head"][1] - b["bot"])
    ga = (a["glove"][0] - a["feet_x"], a["glove"][1] - a["bot"])
    gb = (b["glove"][0] - b["feet_x"], b["glove"][1] - b["bot"])
    return (hb[0] - ha[0], hb[1] - ha[1], gb[0] - ga[0], gb[1] - ga[1])


def size(j):
    return max(abs(v) for v in j)


def main():
    rd = Path(sys.argv[1])
    run = sys.argv[2]
    rf = json.loads((rd / "frames.json").read_text())["runs"][run]["files"]
    for side in ("red", "blue"):
        R = [read(rd / f.replace(".png", "_solo_%s.png" % side), side) for f in rf]
        inrun = max(size(pose_jump(R[i], R[i + 1])) for i in range(len(R) - 1))
        print("JOIN %s %s: the run's own biggest pose step between two pictures %.1f px" % (run, side, inrun))
        for spec in sys.argv[3:]:
            ld, lr = spec.split("|")
            lf = json.loads((Path(ld) / "frames.json").read_text())["runs"][lr]["files"]
            Lp = [read(Path(ld) / f.replace(".png", "_solo_%s.png" % side), side) for f in lf]
            for way, ref in (("entry", R[0]), ("exit", R[-1])):
                js = [pose_jump(l, ref) if way == "entry" else pose_jump(ref, l) for l in Lp]
                best = min(range(len(js)), key=lambda i: size(js[i]))
                raw0 = Lp[0]
                rawb = Lp[best]
                print("JOIN %s %-4s %-5s %-14s frame0 pose %5.1f px (head %+.1f/%+.1f gloves %+.1f/%+.1f) raw mid %+.1f bot %+.1f | best frame %2d pose %5.1f px raw mid %+.1f bot %+.1f" % (
                    run, side, way, lr, size(js[0]), *js[0], ref["mid"] - raw0["mid"], ref["bot"] - raw0["bot"],
                    best, size(js[best]), ref["mid"] - rawb["mid"], ref["bot"] - rawb["bot"]))


if __name__ == "__main__":
    main()
