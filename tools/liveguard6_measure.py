"""liveguard6_measure.py - LIVEGUARD6 (S603): hops, side steps and feints with the feet - the owner on round 3: "more hopping
and a bit more lateral movement with hoping and feint ins and feint outs". ONE reader for the real fight and our films (RTMPose
through liveguard3_extract.py at 15 a second - 6 a second, LIVEGUARD3's rate, samples a 0.2 s hop once at best - two men through
liveguard3_pick.py); each man scaled by his own shoulder-to-ankle = 140 cm, as liveguard3_audit / liveguard4_measure.

  (thresholds from the sensitivity read on the real fight and round 3, docs/LIVEGUARD6_RESULT.md: at 1.6 cm the bounce
  itself counts as a hop and real and round 3 read alike; from 3 cm on the real men's bigger hops separate)
  hop    both ankles UP together: each ankle's height above its own 0.8 s running low (in his cm; the camera's slow tilt and
         pan drop out of a 0.8 s window), a run of frames where BOTH are over HOP_CM and the hips rise with them is one hop
         (heels up or airborne - both read the same from the side); a frame where the OTHER man's ankles rise as much is the
         camera, not a hop. height = the lower of the two ankles at the top of the hop.
  side   a step (liveguard4_measure.steps_of: an ankle faster than 45 cm/s from his hips) whose foot lands ACROSS the line:
         the vector rear ankle -> lead ankle, from before the step to after it, changes more up/down the picture (depth: the
         side camera sees across the line as up / down) than along it, and by SIDE_CM or more
  feint  the gap between the two men's hips shrinks by FEINT_CM or more and comes back (70 %) within FEINT_S, made by this man
         (his own hips moved more than the other's toward the gap), with no wrist out over PUNCH_CM toward the other man
         (a punch is not a feint): a half step in and back out

    python tools/liveguard6_measure.py <name> <picked.npz> [--skip a-b,...]   -> <picked>_<name>_lg6.json, prints LG6 lines
    python tools/liveguard6_measure.py table <out.md> real=<json> realA=<json> realB=<json> <name>=<json> ...  -> LG6 RED lines
"""
import json
import sys

import numpy as np

H_CM = 140.0
HOP_CM = 3.0
HOP_LOW_S = 0.8
SIDE_CM = 6.0
SIDE_RATIO = 2.0
FEINT_CM = 6.0
FEINT_S = 1.0
PUNCH_CM = 25.0
STEP_CMS = 45.0


def scale(k):
    ank = np.nanmean(k[:, [15, 16]], 1); sh = np.nanmean(k[:, [5, 6]], 1)
    return H_CM / np.nanmedian(np.linalg.norm(sh - ank, axis=1))


def runs(t, ok, seg, dt, min_s=1.5):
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
    return [r for r in out if (len(r) - 1) * dt >= min_s]


def lift(y, n):
    """height over the running low (image y grows down): max of y over a centred window minus y"""
    out = np.zeros(len(y))
    for i in range(len(y)):
        a, b = max(0, i - n), min(len(y), i + n + 1)
        out[i] = np.nanmax(y[a:b]) - y[i]
    return out


def segs_of(on):
    out, i = [], 0
    while i < len(on):
        if on[i]:
            j = i
            while j + 1 < len(on) and on[j + 1]:
                j += 1
            out.append((i, j)); i = j + 1
        else:
            i += 1
    return out


def steps_of(sp, dt):
    on = sp > STEP_CMS
    out, i = [], 0
    while i < len(on):
        if on[i]:
            j = i
            while j + 1 < len(on) and (on[j + 1] or (j + 2 < len(on) and on[j + 2] and dt < 0.15)):
                j += 1
            out.append((i, j)); i = j + 1
        else:
            i += 1
    return out


def man(Pr, m, dt, n_low):
    k = Pr[:, m]; o = Pr[:, 1 - m]
    s = scale(k); so = scale(o)
    hip = k[:, [11, 12]].mean(1); ohip = o[:, [11, 12]].mean(1)
    tw = np.sign(np.nanmedian(ohip[:, 0] - hip[:, 0])) or 1.0
    up = [lift(k[:, j, 1], n_low) * s for j in (15, 16)]
    oup = [lift(o[:, j, 1], n_low) * so for j in (15, 16)]
    hup = lift(hip[:, 1], n_low) * s
    both = np.minimum(up[0], up[1]); oboth = np.minimum(oup[0], oup[1])
    on = (both > HOP_CM) & (hup > HOP_CM) & (oboth < 0.6 * both)
    hops = [(a, b, float(both[a:b + 1].max())) for a, b in segs_of(on)]
    # steps (from his hips) and the side ones
    rel = [(k[:, j] - hip) * s for j in (15, 16)]
    sp = np.zeros(len(k))
    for a in rel:
        v = np.zeros(len(k)); v[1:-1] = np.linalg.norm(a[2:] - a[:-2], axis=1) / (2 * dt); sp = np.maximum(sp, v)
    st = steps_of(sp, dt)
    lead = 15 if np.nanmedian((k[:, 15, 0] - k[:, 16, 0]) * tw) > 0 else 16
    vec = (k[:, lead] - k[:, 31 - lead]) * s
    side = []
    for a, b in st:
        i0, i1 = max(0, a - 1), min(len(k) - 1, b + 1)
        d = vec[i1] - vec[i0]
        if abs(d[1]) >= SIDE_CM and abs(d[1]) > SIDE_RATIO * abs(d[0]):
            side.append((a, b, float(d[1])))
    # feints with the feet
    gap = np.abs(ohip[:, 0] - hip[:, 0]) * s
    mine = (hip[:, 0] - hip[0, 0]) * tw * s; theirs = -(ohip[:, 0] - ohip[0, 0]) * tw * s
    wr = np.max([(k[:, j, 0] - hip[:, 0]) * tw * s for j in (9, 10)], axis=0)
    nf = int(round(FEINT_S / dt)); feints = []; i = 1
    while i < len(k) - 1:
        j_lo = int(np.argmin(gap[i:min(len(k), i + nf)])) + i
        drop = gap[i - 1] - gap[j_lo]
        if drop >= FEINT_CM and j_lo > i - 1:
            back = [q for q in range(j_lo + 1, min(len(k), i - 1 + nf + 1)) if gap[q] - gap[j_lo] >= 0.7 * drop]
            moved_me = mine[j_lo] - mine[i - 1]; moved_them = theirs[j_lo] - theirs[i - 1]
            punch = (wr[i - 1:back[0] + 1] - wr[i - 1]).max() if back else 99
            if back and moved_me > moved_them and punch < PUNCH_CM:
                feints.append((i - 1, back[0], float(drop))); i = back[0] + 1; continue
        i += 1
    return dict(hops=hops, side=side, steps=len(st), feints=feints)


def measure(name, f, skip):
    d = np.load(f); t, P, Q, seg = d["t"], d["P"], d["Q"], d["seg"]; fps = float(d["fps"]); dt = 1.0 / fps
    ok = ~np.isnan(P).any(axis=(1, 2, 3)) & (Q[:, :, [15, 16]] >= 0.3).all(axis=(1, 2))
    for a, b in skip:
        ok &= ~((t >= a) & (t <= b))
    R = runs(t, ok, seg, dt)
    n_low = int(round(HOP_LOW_S * fps / 2))
    res = {"name": name, "fps": fps, "secs": 0.0, "men": [{"hops": 0, "hop_cm": [], "side": 0, "steps": 0, "feints": 0, "secs": 0.0, "halves": []} for _ in range(2)]}
    for r in R:
        Pr = P[r]; secs = (len(r) - 1) * dt; res["secs"] += secs
        for m in range(2):
            M = man(Pr, m, dt, n_low); x = res["men"][m]
            x["hops"] += len(M["hops"]); x["hop_cm"] += [h[2] for h in M["hops"]]; x["side"] += len(M["side"])
            x["steps"] += M["steps"]; x["feints"] += len(M["feints"]); x["secs"] += secs
            x["halves"].append([float(t[r[0]]), secs, len(M["hops"]), len(M["side"]), len(M["feints"])])
    for x in res["men"]:
        k = 10.0 / max(x["secs"], 1e-6)
        x["hops_10s"] = x["hops"] * k; x["side_10s"] = x["side"] * k; x["feints_10s"] = x["feints"] * k; x["steps_10s"] = x["steps"] * k
        x["hop_cm_med"] = float(np.median(x["hop_cm"])) if x["hop_cm"] else 0.0
    out = f.replace(".npz", "_%s_lg6.json" % name)
    json.dump(res, open(out, "w"), indent=1)
    for m, x in enumerate(res["men"]):
        print("LG6 %s man %d secs %.1f hops %.1f a 10 s (height med %.1f cm) side steps %.1f feints %.1f steps %.1f" % (
            name, m, x["secs"], x["hops_10s"], x["hop_cm_med"], x["side_10s"], x["feints_10s"], x["steps_10s"]))
    return res


KEYS = [("hops_10s", "hops a 10 s (a man)"), ("hop_cm_med", "hop height, cm (median)"), ("side_10s", "side steps a 10 s"),
        ("feints_10s", "feints with the feet a 10 s"), ("steps_10s", "steps a 10 s (15 a second)")]


def table(out, pairs):
    F = {k: json.load(open(v)) for k, v in pairs}
    reals = [k for k in ("real", "realA", "realB") if k in F]
    names = [k for k in F if k != "real"]
    lines = ["| measure | real band | " + " | ".join(names) + " |", "|" + "---|" * (2 + len(names))]
    reds = []
    for key, label in KEYS:
        rv = [m[key] for k in reals for m in F[k]["men"]]
        lo, hi = min(rv) * 0.8, max(rv) * 1.25
        cells = []
        for n in names:
            vals = [m[key] for m in F[n]["men"]]
            bad = [x for x in vals if x < lo or x > hi]
            cells.append(("**%s**" if bad else "%s") % " / ".join("%.1f" % x for x in vals))
            if bad:
                reds.append("LG6 RED %s ours %.2f real %.2f-%.2f  [%s]" % (key, bad[0], lo, hi, n))
        lines.append("| %s | %.1f-%.1f | %s |" % (label, lo, hi, " | ".join(cells)))
    txt = "\n".join(lines) + "\n\n" + ("\n".join(reds) if reds else "LG6 no RED line") + "\n"
    open(out, "w").write(txt)
    print(txt)


def main():
    a = sys.argv[1:]
    if a[0] == "table":
        return table(a[1], [x.split("=", 1) for x in a[2:]])
    skip = []
    if "--skip" in a:
        i = a.index("--skip"); skip = [tuple(float(x) for x in s.split("-")) for s in a[i + 1].split(",")]; a = a[:i] + a[i + 2:]
    measure(a[0], a[1], skip)


if __name__ == "__main__":
    main()
