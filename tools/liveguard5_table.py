"""liveguard5_table.py - LIVEGUARD5 (S602): the round-3 table (real v round 2 v round 3) and the LG5 RED lines.

The same reader on every film (RTMPose-m behind YOLOX-m, tools/liveguard3_extract.py + _pick.py), two outputs per film:
liveguard3_audit.py's json (head travel, head box, chest, stance change, weight shift, repeat, hip bob, lean range, knees)
and liveguard4_measure.py windows' json (steps). LIVEGUARD3's rule for the audit measures: the band is p10-p90 of the real
film's 2 s windows and a film is RED when either man's median is outside it. Steps a 10 s: each man's rate (the mean of his
2 s windows' steps x 5); the band is the real men's own rates on the whole counted film and its two halves, widened x0.8 /
x1.25 (LIVEGUARD3's widening for its period spread) - a 2 s window holds 0-3 steps, so its p10-p90 (0-15) bounds nothing.
The control arm: the real film's two halves (realA, realB) must read inside every band.

    python tools/liveguard5_table.py <out.md> real=<audit.json>,<win.json> realA=<..>,<..> realB=<..>,<..> <name>=<audit.json>,<win.json> ...
"""
import json
import sys

import numpy as np

AUDIT = [("steps", "steps a 10 s (a man)"), ("stance", "stance width change in 2 s, cm"), ("path", "head travel, cm a 10 s"),
         ("headbox", "head box in 2 s, cm"), ("chest", "chest rise in 2 s, cm"), ("shift", "weight shift in 2 s (share of stance)"),
         ("repeat", "closest repeat of 1 s, cm (0 = identical)"), ("hipbob", "hip bob in 2 s, cm"),
         ("roll", "trunk lean range in 2 s, deg"), ("knee", "knee bend range in 2 s, deg")]
REAL = ("real", "realA", "realB")


def rates(win):
    out = []
    for m in (0, 1):
        w = [x["steps"] * 5.0 for x in win["win"]["wait"] + win["win"]["move"] if x["man"] == m]
        out.append(float(np.mean(w)) if w else None)
    return out


def main():
    out = sys.argv[1]
    F = {}
    for a in sys.argv[2:]:
        k, v = a.split("=", 1)
        au, wi = v.split(",", 1)
        F[k] = (json.load(open(au)), json.load(open(wi)))
    names = [k for k in F if k not in REAL[:1]]
    real = F["real"]
    lines = ["| measure | real band | " + " | ".join(names) + " |", "|" + "---|" * (2 + len(names))]
    reds = []
    allr = [r for k in REAL if k in F for r in rates(F[k][1]) if r is not None]
    for key, label in AUDIT:
        if key == "steps":
            lo, hi = min(allr) * 0.8, max(allr) * 1.25
        else:
            v = [x for m in real[0]["men"] for x in m["win"].get(key, [])]
            lo, hi = float(np.percentile(v, 10)), float(np.percentile(v, 90))
        cells = []
        for n in names:
            vals = rates(F[n][1]) if key == "steps" else [m[key] for m in F[n][0]["men"]]
            vals = [x for x in vals if x is not None]
            bad = [x for x in vals if x < lo or x > hi]
            cells.append(("**%s**" if bad else "%s") % " / ".join("%.1f" % x if key != "shift" else "%.2f" % x for x in vals))
            if bad:
                reds.append("LG5 RED %s ours %.2f real %.2f-%.2f  [%s]" % (key, bad[0], lo, hi, n))
        lines.append("| %s | %s | %s |" % (label, ("%.2f-%.2f" if key == "shift" else "%.1f-%.1f") % (lo, hi), " | ".join(cells)))
    lines.append("| both men moving (share of frames) | %.2f | %s |" % (real[0]["both_moving"], " | ".join("%.2f" % F[n][0]["both_moving"] for n in names)))
    open(out, "w").write("\n".join(lines) + "\n\n" + ("\n".join(reds) if reds else "LG5 no RED line") + "\n")
    print("\n".join(lines)); print("\n".join(reds) if reds else "LG5 no RED line")


if __name__ == "__main__":
    main()
