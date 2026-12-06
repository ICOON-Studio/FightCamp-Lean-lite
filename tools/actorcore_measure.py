"""ACTORCORE1 (S603): the waiting-men measures of LIVEGUARD3's audit (docs/LIVEGUARD3_RESULT.md, real = p10-p90 of the real
fight's 2 s windows) read from a BAKED take on our body in 3D (tools/cartwheel_read.gd ... full hips), before any film.
A 3D reading of the take alone: no camera, no loop seams, so it is a first sort, not the film verdict.
    python tools/actorcore_measure.py <read.txt> [name]
"""
import math, sys

REAL = {"head travel, cm a 10 s": (164, 386), "head box in 2 s, cm": (9.3, 36.0), "chest rise in 2 s, cm": (4.3, 10.1),
        "hip bob in 2 s, cm": (8.3, 17.3), "stance width change in 2 s, cm": (14.8, 53.5), "closest repeat of 1 s, cm": (7.6, 14.4)}


def load(path):
    fr = []
    for line in open(path, encoding="utf-8", errors="replace"):
        if not line.startswith("CW_P "):
            continue
        parts = line.split()
        d = {"t": float(parts[2])}
        for kv in parts[3:]:
            k, v = kv.split("=")
            d[k] = tuple(float(x) for x in v.split(","))
        # each man in his own frame, as the film reader: origin = the middle of his ankles (travel across the floor cancels)
        mid = tuple((a + b) / 2 for a, b in zip(d["LeftFoot"], d["RightFoot"]))
        for k in list(d):
            if k not in ("t", "LeftFoot", "RightFoot"):
                d[k] = tuple(a - m for a, m in zip(d[k], mid))
        fr.append(d)
    return fr


def dist(a, b):
    return math.dist(a, b)


def windows(fr, sec):
    n = max(2, int(round(sec * 30)))
    return [fr[i:i + n] for i in range(0, max(1, len(fr) - n + 1), 3)]


def main():
    fr = load(sys.argv[1]); name = sys.argv[2] if len(sys.argv) > 2 else sys.argv[1]
    dur = fr[-1]["t"] - fr[0]["t"]
    out = {}
    path = sum(dist(fr[i]["Head"], fr[i - 1]["Head"]) for i in range(1, len(fr)))
    out["head travel, cm a 10 s"] = path * 100 * 10 / dur
    w2 = windows(fr, 2.0)
    def rng(ws, f):
        vals = []
        for w in ws:
            xs = [f(x) for x in w]
            vals.append(max(xs) - min(xs))
        vals.sort()
        return vals[len(vals) // 2] * 100
    out["head box in 2 s, cm"] = max(rng(w2, lambda x: x["Head"][k]) for k in (0, 1, 2))
    out["chest rise in 2 s, cm"] = rng(w2, lambda x: x["UpperChest"][1])
    out["hip bob in 2 s, cm"] = rng(w2, lambda x: x["Hips"][1])
    out["stance width change in 2 s, cm"] = rng(w2, lambda x: dist(x["LeftFoot"], x["RightFoot"]))
    n1 = 30; best = 1e9
    keys = ("Head", "LeftHand", "RightHand", "Hips")
    for i in range(0, len(fr) - n1):
        for j in range(i + n1, len(fr) - n1 + 1):
            d = sum(dist(fr[i + k][b], fr[j + k][b]) for k in range(n1) for b in keys) / (n1 * len(keys))
            best = min(best, d)
    out["closest repeat of 1 s, cm"] = best * 100 if best < 1e9 else float("nan")
    print("ACTORCORE_MEASURE %s (%.2f s, %d frames)" % (name, dur, len(fr)))
    for k, v in out.items():
        lo, hi = REAL[k]
        print("  %-34s %7.1f   real %s-%s   %s" % (k, v, lo, hi, "IN" if lo <= v <= hi else ("LOW" if v < lo else "HIGH")))
    print("  (looped as is, the take repeats itself every %.2f s: the closest repeat across the seam is 0)" % dur)


if __name__ == "__main__":
    main()
