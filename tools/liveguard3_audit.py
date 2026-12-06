"""liveguard3_audit.py - LIVEGUARD3 (S602): the WHOLE-BODY audit of two men waiting at range, the same reader on both films.

Input: liveguard3_pick.py output (two men, COCO 17 points, 6 a second). Each man is measured in his OWN frame: origin = the
middle of his ankles (so a panning broadcast camera cancels), cm from his shoulder-to-ankle height set to 140 cm (the same
constant on both films). A frame counts when both men are read with both ankles (score >= 0.3) and it is not in an excluded
window (close-ups, the referee picked; listed in the result). Runs of counted frames shorter than 1.5 s are dropped; every
range is taken over 2 s windows (so a long film and a short broadcast run are judged alike); the median window per man.

Measures (per man):
  head    head travel, cm a 10 s (nose path, 3-tap smoothed) and head box (p95-p5, cm) in a 2 s window
  roll    trunk lean range (hip-to-shoulder line from vertical) in a 2 s window (deg); the shoulder line itself is
          not used: on the side camera our men's shoulders overlap and its angle is noise
  chest   shoulder-to-hip length range (cm): the chest / breathing rise
  hipbob  hip height range (cm) in a 2 s window; period (s) and its spread (CV of the gaps between hip lows, runs >= 3 s)
  knee    knee bend range (deg, mean of the two knees)
  shift   weight shift: hip over the feet, range of (hip x - rear ankle x) / stance, in a 2 s window
  stance  stance width range (cm): a foot moving
  sync    both men: Pearson r of their hip-height motion, and the share of frames both move the same way (|dv| > 0.5 cm)
  repeat  the best match of a man's 1 s of pose against any other 1 s at least 0.5 s away (pose distance, cm; 0 = an
          identical repeat): the median over his 1 s windows

    python tools/liveguard3_audit.py <name> <picked.npz> [t0-t1 ...] [--skip a-b,c-d]   -> prints LG3_ROW lines + JSON
    python tools/liveguard3_audit.py table <real.json> <ours.json> [...]               -> the table + LG3_AUDIT RED lines
"""
import json
import sys

import numpy as np

H_CM = 140.0


def frames_ok(P, Q, t, skip):
    ok = ~np.isnan(P).any(axis=(1, 2, 3))
    ok &= (Q[:, :, [15, 16]] >= 0.3).all(axis=(1, 2))
    for a, b in skip:
        ok &= ~((t >= a) & (t <= b))
    return ok


def runs(t, ok, seg, dt):
    out, cur = [], []
    for i in range(len(t)):
        if ok[i] and cur and (seg[i] != seg[cur[-1]] or t[i] - t[cur[-1]] > 1.5 * dt):
            out.append(cur); cur = []
        if ok[i]:
            cur.append(i)
        elif cur:
            out.append(cur); cur = []
    if cur:
        out.append(cur)
    return [r for r in out if (len(r) - 1) * dt >= 1.5]


def man_series(k):
    ank = k[:, [15, 16]].mean(1)
    sh = k[:, [5, 6]].mean(1); hip = k[:, [11, 12]].mean(1)
    s = H_CM / np.median(np.linalg.norm(sh - ank, axis=1))
    rel = (k - ank[:, None, :]) * s
    rel[:, :, 1] *= -1
    def ang(a, b, c):
        v1, v2 = k[:, a] - k[:, b], k[:, c] - k[:, b]
        return np.degrees(np.arccos(np.clip((v1 * v2).sum(1) / (np.linalg.norm(v1, axis=1) * np.linalg.norm(v2, axis=1) + 1e-6), -1, 1)))
    d = sh - hip
    roll = np.degrees(np.arctan2(d[:, 0], -d[:, 1]))
    lo, hi = np.minimum(k[:, 15, 0], k[:, 16, 0]), np.maximum(k[:, 15, 0], k[:, 16, 0])
    shift = (hip[:, 0] - lo) / np.maximum(hi - lo, 1)
    return dict(nose=rel[:, 0], hipy=rel[:, [11, 12], 1].mean(1), chest=np.linalg.norm(sh - hip, axis=1) * s, roll=roll,
                knee=(ang(11, 13, 15) + ang(12, 14, 16)) / 2, shift=shift, stance=np.linalg.norm(k[:, 15] - k[:, 16], axis=1) * s,
                pose=(rel - rel[:, [11, 12]].mean(1, keepdims=True)).reshape(len(k), -1))


def smooth(x):
    if len(x) < 3:
        return x
    y = x.copy(); y[1:-1] = (x[:-2] + x[1:-1] + x[2:]) / 3; return y


def spread(x):
    return float(np.percentile(x, 95) - np.percentile(x, 5))


def periods(h, dt):
    h = smooth(h - h.mean())
    lows = [i for i in range(1, len(h) - 1) if h[i] < h[i - 1] and h[i] <= h[i + 1] and h[i] < -0.3]
    return list(np.diff(lows) * dt)


def measure(P, Q, t, seg, fps, skip, name):
    dt = 1.0 / fps; ok = frames_ok(P, Q, t, skip); R = runs(t, ok, seg, dt)
    W = int(round(2.0 * fps)); res = {"name": name, "secs": sum((len(r) - 1) * dt for r in R), "runs": len(R), "men": []}
    hip_v = [[], []]
    for m in range(2):
        acc = {k: [] for k in ["path", "headbox", "roll", "chest", "hipbob", "knee", "shift", "stance", "repeat"]}
        per = []
        for r in R:
            S = man_series(P[r, m])
            n = smooth(S["nose"].copy()); n[:, 0] = smooth(S["nose"][:, 0]); n[:, 1] = smooth(S["nose"][:, 1])
            acc["path"].append((np.linalg.norm(np.diff(n, axis=0), axis=1).sum(), (len(r) - 1) * dt))
            for w0 in range(0, len(r) - W + 1, W):
                sl = slice(w0, w0 + W)
                acc["headbox"].append(max(spread(n[sl, 0]), spread(n[sl, 1])))
                for key, src in [("roll", "roll"), ("chest", "chest"), ("hipbob", "hipy"), ("knee", "knee"), ("shift", "shift"), ("stance", "stance")]:
                    acc[key].append(spread(S[src][sl]))
            if (len(r) - 1) * dt >= 3.0:
                per += periods(S["hipy"], dt)
            hip_v[m].append(np.diff(smooth(S["hipy"])))
            pw = int(fps); gap = int(fps / 2)
            for i in range(0, len(r) - pw + 1, max(1, pw // 2)):
                best = 1e9
                for j in range(0, len(r) - pw + 1):
                    if abs(i - j) >= pw + gap:
                        best = min(best, np.linalg.norm(S["pose"][i:i + pw] - S["pose"][j:j + pw], axis=1).mean() / np.sqrt(17))
                if best < 1e9:
                    acc["repeat"].append(best)
        tot = sum(p for p, _ in acc["path"]); secs = sum(s for _, s in acc["path"])
        row = {"path": float(10 * tot / max(secs, 1e-6))}
        for key in ["headbox", "roll", "chest", "hipbob", "knee", "shift", "stance", "repeat"]:
            row[key] = float(np.median(acc[key])) if acc[key] else None
        row["period"] = float(np.median(per)) if per else None
        row["period_cv"] = float(np.std(per) / np.mean(per)) if len(per) >= 3 else None
        row["windows"] = len(acc["roll"])
        row["win"] = {k: [float(x) for x in acc[k]] for k in acc if k != "path"}
        row["win"]["path"] = [float(10 * p / s) for p, s in acc["path"] if s > 0]
        row["win"]["period"] = [float(x) for x in per]
        res["men"].append(row)
    a, b = np.concatenate(hip_v[0]), np.concatenate(hip_v[1])
    res["sync_r"] = float(np.corrcoef(a, b)[0, 1])
    mv = (np.abs(a) > 0.5) & (np.abs(b) > 0.5)
    res["sync_same"] = float(((np.sign(a) == np.sign(b)) & mv).sum() / max(mv.sum(), 1))
    res["both_moving"] = float(mv.mean())
    return res


KEYS = [("path", "head travel, cm a 10 s"), ("headbox", "head box in 2 s, cm"), ("roll", "trunk lean range in 2 s, deg"),
        ("chest", "chest rise in 2 s, cm"), ("hipbob", "hip bob in 2 s, cm"), ("period", "hip bob period, s"),
        ("period_cv", "period spread (CV)"), ("knee", "knee bend range in 2 s, deg"), ("shift", "weight shift in 2 s (share of stance)"),
        ("stance", "stance width change in 2 s, cm"), ("repeat", "closest repeat of 1 s, cm (0 = identical)")]


def table(paths):
    D = [json.load(open(p)) for p in paths]; real = D[0]
    lines = ["| measure | real (p10-p90 of its 2 s windows) | " + " | ".join(d["name"] for d in D[1:]) + " | verdict |", "|" + "---|" * (len(D) + 2)]
    reds = []
    def rng(d, k):
        v = [m[k] for m in d["men"] if m[k] is not None]; return (min(v), max(v)) if v else None
    def iqr(d, k):
        v = [x for m in d["men"] for x in m.get("win", {}).get(k, [])]
        return (float(np.percentile(v, 10)), float(np.percentile(v, 90))) if len(v) >= 4 else rng(d, k)
    for k, label in KEYS:
        rr = iqr(real, k) if k != "period_cv" else rng(real, k)
        if rr is None:
            continue
        lo, hi = rr
        if k == "period_cv":
            lo, hi = lo * 0.8, hi * 1.25
        cells, verdict = [], []
        for d in D[1:]:
            o = rng(d, k)
            if o is None:
                cells.append("-"); continue
            cells.append("%.2f / %.2f" % o)
            out = [v for v in o if v < lo or v > hi]
            if out:
                verdict.append("%s OUT" % d["name"]); reds.append("LG3_AUDIT RED %s %s ours %.2f real %.2f-%.2f" % (k, d["name"], out[0], rr[0], rr[1]))
        lines.append("| %s | %.2f-%.2f | %s | %s |" % (label, rr[0], rr[1], " | ".join(cells), ", ".join(verdict) or "in"))
    for k, label in [("sync_r", "both men's hip motion, r"), ("sync_same", "both move the same way (share)"), ("both_moving", "both moving (share of frames)")]:
        lines.append("| %s | %.2f | %s | |" % (label, real[k], " | ".join("%.2f" % d[k] for d in D[1:])))
    lines.append("| seconds measured (runs) | %.1f (%d) | %s | |" % (real["secs"], real["runs"], " | ".join("%.1f (%d)" % (d["secs"], d["runs"]) for d in D[1:])))
    print("\n".join(lines)); print("\n".join(reds))


def main():
    if sys.argv[1] == "table":
        return table(sys.argv[2:])
    name, f = sys.argv[1], sys.argv[2]; d = np.load(f)
    args = sys.argv[3:]; skip = []
    if "--skip" in args:
        i = args.index("--skip"); skip = [tuple(float(x) for x in s.split("-")) for s in args[i + 1].split(",")]; args = args[:i] + args[i + 2:]
    t = d["t"]; keep = np.zeros(len(t), bool)
    for s in args or ["0-99999"]:
        a, b = (float(x) for x in s.split("-")); keep |= (t >= a) & (t <= b)
    skip_all = skip + [(-1, -1)]
    P, Q = d["P"].copy(), d["Q"].copy(); Q[~keep] = 0
    res = measure(P, Q, t, d["seg"], float(d["fps"]), skip_all, name)
    for m, row in enumerate(res["men"]):
        print("LG3_ROW", name, "man", m, " ".join("%s=%s" % (k, "-" if v is None else "%.2f" % v) for k, v in row.items() if k != "win"))
    print("LG3_ROW", name, "sync_r=%.2f same=%.2f both_moving=%.2f secs=%.1f runs=%d" % (res["sync_r"], res["sync_same"], res["both_moving"], res["secs"], res["runs"]))
    json.dump(res, open(f.replace(".npz", "_%s.json" % name), "w"), indent=1)


if __name__ == "__main__":
    main()
