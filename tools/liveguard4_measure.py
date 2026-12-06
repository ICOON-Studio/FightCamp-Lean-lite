"""liveguard4_measure.py - LIVEGUARD4 (S602): lean, the bounce while stepping, and the gloves in feints and slips -
ONE reader for the real fight and for our renders (RTMPose through liveguard3_extract.py, two men through liveguard3_pick.py
or liveguard4_pick.py; each man in his own frame, cm from shoulder-to-ankle = 140 cm, as liveguard3_audit.py).

  lean   trunk line (hip middle -> shoulder middle) from vertical, + = toward the other man (deg): its median and its range
         in each 2 s window
  steps  a foot moving: either ankle, measured from his own hip middle, faster than STEP_CMS (cm/s, over 2 frames); a run of
         such frames (gaps under 0.15 s joined) is one step. A 2 s window with >= 2 steps is MOVING, with <= 1 WAITING
  bob    hip height range (cm) in a window, and the bounce rhythm: the gaps between hip lows (s)
  gloves (events) each wrist's height under the nose and its distance from the nose (cm), against the 0.3 s before the
         move: the most it drops (cm), how long it is down over DROP_CM, and when (share of the move) it is lowest

    python tools/liveguard4_measure.py windows <name> <picked.npz> [--skip a-b,...] [--men 0,1]   -> <picked>_<name>_lg4.json
    python tools/liveguard4_measure.py cands <picked.npz> <out.csv>      -> candidate feints / slips for the eye
    python tools/liveguard4_measure.py events <picked.npz> <coded.csv> <out.json>   (coded: t0,t1,man,kind[,note])
"""
import csv
import json
import sys

import numpy as np

H_CM = 140.0
STEP_CMS = 45.0
DROP_CM = 5.0


def scale(k):
    ank = np.nanmean(k[:, [15, 16]], 1); sh = np.nanmean(k[:, [5, 6]], 1)
    return H_CM / np.nanmedian(np.linalg.norm(sh - ank, axis=1))


def ok_frames(P, Q, skip, t):
    ok = ~np.isnan(P).any(axis=(1, 2, 3)) & (Q[:, :, [15, 16]] >= 0.3).all(axis=(1, 2))
    for a, b in skip:
        ok &= ~((t >= a) & (t <= b))
    return ok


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


def series(Pr, m, dt):
    k = Pr[:, m]; o = Pr[:, 1 - m]
    s = scale(k)
    hip = k[:, [11, 12]].mean(1); sh = k[:, [5, 6]].mean(1)
    toward = np.sign(np.nanmedian(o[:, [11, 12], 0].mean(1) - hip[:, 0])) or 1.0
    d = sh - hip
    lean = np.degrees(np.arctan2(d[:, 0] * toward, -d[:, 1]))
    rel = lambda j: (k[:, j] - hip) * s
    ank = [rel(15), rel(16)]
    sp = np.zeros(len(k))
    for a in ank:
        v = np.zeros(len(k)); v[1:-1] = np.linalg.norm(a[2:] - a[:-2], axis=1) / (2 * dt); sp = np.maximum(sp, v)
    nose = k[:, 0]
    wr = [((k[:, j, 1] - nose[:, 1]) * s, np.linalg.norm(k[:, j] - nose, axis=1) * s) for j in (9, 10)]
    hipy = -(hip[:, 1] - k[:, [15, 16], 1].max(1)) * s
    return dict(lean=lean, sp=sp, hipy=hipy, wr=wr, toward=toward, s=s)


def steps_of(sp, dt):
    on = sp > STEP_CMS; out = []
    i = 0
    while i < len(on):
        if on[i]:
            j = i
            while j + 1 < len(on) and (on[j + 1] or (j + 2 < len(on) and on[j + 2] and dt < 0.15)):
                j += 1
            out.append((i, j)); i = j + 1
        else:
            i += 1
    return out


def lows(h, dt):
    h = h - h.mean(); y = h.copy(); y[1:-1] = (h[:-2] + h[1:-1] + h[2:]) / 3
    L = [i for i in range(1, len(y) - 1) if y[i] < y[i - 1] and y[i] <= y[i + 1] and y[i] < -0.3]
    return list(np.diff(L) * dt)


def windows(name, f, skip, men):
    d = np.load(f); t, P, Q, seg = d["t"], d["P"], d["Q"], d["seg"]; fps = float(d["fps"]); dt = 1.0 / fps
    R = runs(t, ok_frames(P, Q, skip, t), seg, dt)
    W = int(round(2.0 * fps))
    res = {"name": name, "secs": 0.0, "steps": 0, "win": {"wait": [], "move": []}}
    for r in R:
        Pr = P[r]; res["secs"] += (len(r) - 1) * dt
        for m in men:
            S = series(Pr, m, dt)
            st = steps_of(S["sp"], dt); res["steps"] += len(st)
            for w0 in range(0, len(r) - W + 1, W):
                sl = slice(w0, w0 + W)
                n = sum(1 for a, b in st if w0 <= a < w0 + W)
                row = {"t": float(t[r[w0]]), "man": m, "steps": n, "lean_med": float(np.median(S["lean"][sl])),
                       "lean_rng": float(np.percentile(S["lean"][sl], 95) - np.percentile(S["lean"][sl], 5)),
                       "bob": float(np.percentile(S["hipy"][sl], 95) - np.percentile(S["hipy"][sl], 5)),
                       "gaps": [float(x) for x in lows(S["hipy"][sl], dt)]}
                res["win"]["move" if n >= 2 else "wait"].append(row)
    res["men_secs"] = res["secs"] * len(men)
    res["steps_10s"] = 10.0 * res["steps"] / max(res["men_secs"], 1e-6)
    summ = {}
    for kind in ("wait", "move"):
        ws = res["win"][kind]
        if not ws:
            continue
        g = [x for w in ws for x in w["gaps"]]
        summ[kind] = {"n": len(ws), "lean_med": [float(np.percentile([w["lean_med"] for w in ws], p)) for p in (10, 50, 90)],
                      "lean_rng": [float(np.percentile([w["lean_rng"] for w in ws], p)) for p in (10, 50, 90)],
                      "bob": [float(np.percentile([w["bob"] for w in ws], p)) for p in (10, 50, 90)],
                      "bob_gap": [float(np.percentile(g, p)) for p in (10, 50, 90)] if len(g) >= 3 else None}
    res["summary"] = summ
    print("LG4_WIN %s secs=%.1f men_secs=%.1f steps/10s=%.1f" % (name, res["secs"], res["men_secs"], res["steps_10s"]))
    for kind, v in summ.items():
        print("LG4_WIN %s %s n=%d lean_med p10/50/90 %s | lean_rng %s | bob %s | bob gap s %s" % (name, kind, v["n"],
              fmt(v["lean_med"]), fmt(v["lean_rng"]), fmt(v["bob"]), fmt(v["bob_gap"]) if v["bob_gap"] else "-"))
    out = f.replace(".npz", "_%s_lg4.json" % name)
    json.dump(res, open(out, "w"), indent=1)
    return res


def fmt(v):
    return "/".join("%.1f" % x for x in v)


def _elbow(k, j):
    a, b, c = k[j - 4], k[j - 2], k[j]
    v1, v2 = a - b, c - b
    return float(np.degrees(np.arccos(np.clip((v1 * v2).sum() / (np.linalg.norm(v1) * np.linalg.norm(v2) + 1e-6), -1, 1))))


def cands(f, out):
    """For the EYE, never counted as such. Both men tracked without a re-pick over -0.5..+0.6 s and of like size (no close-up).
    slip? : the OTHER man throws (a wrist >= 20 cm further toward this man than 0.3 s before, his elbow opening past 140 deg)
            and this man's head goes >= 8 cm away and/or down from his hips within 0.3 s of it, his own elbows bent (< 120)
    feint?: a wrist goes 6-25 cm toward the other man and comes back within 0.6 s, its elbow never past 135 deg, and the other
            man throws nothing within 0.3 s"""
    d = np.load(f); t, P, seg = d["t"], d["P"], d["seg"]; fps = float(d["fps"]); dt = 1.0 / fps
    ok = ~np.isnan(P).any(axis=(1, 2, 3))
    n = len(t); rows = []
    H = int(0.5 * fps); A = int(0.6 * fps); B = int(0.3 * fps)
    for i in range(H, n - A):
        if not ok[i - H:i + A + 1].all() or (seg[i - H:i + A + 1] != seg[i]).any():
            continue
        hs = [np.nanmedian(np.linalg.norm(P[i - H:i + A, m, [5, 6]].mean(1) - P[i - H:i + A, m, [15, 16]].mean(1), axis=1)) for m in range(2)]
        if max(hs) > 1.4 * min(hs):
            continue
        for m in range(2):
            o = 1 - m; k = P[:, m]; ko = P[:, o]
            s = 140.0 / hs[m]; so = 140.0 / hs[o]
            tw = np.sign(ko[i, [11, 12], 0].mean() - k[i, [11, 12], 0].mean()) or 1.0
            # the other man's throw at i: a wrist further toward this man than 0.3 s before, his elbow open
            thr = max(((ko[i, j, 0] - ko[i - B, j, 0]) * -tw * so, _elbow(ko[i], j)) for j in (9, 10))
            throws = thr[0] >= 20 and thr[1] > 140
            hip = k[:, [11, 12]].mean(1)
            head = (k[:, 0] - hip) * s
            if throws:
                base = head[i - B]
                for q in range(i, min(i + B + 1, n)):
                    dv = head[q] - base
                    away, down = -dv[0] * tw, dv[1]
                    if (away >= 8 or down >= 8) and max(_elbow(k[q], 9), _elbow(k[q], 10)) < 120:
                        rows.append((float(t[i]), m, "slip?", "away %.0f down %.0f" % (away, down)))
                        break
            for j, nm in ((9, "w9"), (10, "w10")):
                wx = (k[:, j, 0] - hip[:, 0]) * s * tw
                ex = wx[i] - wx[i - B]
                if 6 <= ex <= 25 and ex >= max(wx[q] - wx[i - B] for q in range(i - 2, i + 3)) and _elbow(k[i], j) < 135 \
                        and any(abs(wx[q] - wx[i - B]) < 4 for q in range(i + 1, min(i + A, n))):
                    oth = max((ko[q, jj, 0] - ko[q - B, jj, 0]) * -tw * so for q in range(i - B, i + B + 1) for jj in (9, 10))
                    if oth < 15:
                        rows.append((float(t[i]), m, "feint?", "out %.0f cm elbow %.0f %s" % (ex, _elbow(k[i], j), nm)))
    rows.sort()
    with open(out, "w", newline="") as fh:
        w = csv.writer(fh); w.writerow(["t", "man", "cand", "note"]); w.writerows(rows)
    print("LG4_CANDS", out, len(rows), "slip?", sum(1 for r in rows if r[2] == "slip?"), "feint?", sum(1 for r in rows if r[2] == "feint?"))


def events(f, coded, out):
    d = np.load(f); t, P = d["t"], d["P"]; fps = float(d["fps"]); dt = 1.0 / fps
    res = []
    for row in csv.DictReader(open(coded)):
        if not row.get("t0") or row["t0"].startswith("#"):
            continue
        t0, t1, m = float(row["t0"]), float(row["t1"]), int(row["man"])
        pre = (t >= t0 - 0.3) & (t < t0); mid = (t >= t0) & (t <= t1)
        idx = np.where(pre | mid)[0]
        if mid.sum() < 2 or pre.sum() < 1 or np.isnan(P[idx, m]).any():
            res.append({"t0": t0, "kind": row["kind"], "man": m, "skip": "not read"}); continue
        k = P[idx, m]; s = scale(P[np.where(mid)[0], m])
        nose = P[:, m, 0]
        ev = {"t0": t0, "t1": t1, "man": m, "kind": row["kind"], "note": row.get("note", ""), "hands": {}}
        tm = t[mid]
        # lead = the wrist nearer the other man before the move (the reader's left / right labels flip on a mirrored body)
        o = P[:, 1 - m]
        tw = np.sign(np.nanmean(o[pre][:, [11, 12], 0]) - np.nanmean(P[pre][:, m, [11, 12], 0])) or 1.0
        lead_j = 9 if np.nanmean(P[pre][:, m, 9, 0] - P[pre][:, m, 10, 0]) * tw > 0 else 10
        for j, hn in ((lead_j, "lead"), (19 - lead_j, "rear")):
            y = (P[:, m, j, 1] - nose[:, 1]) * s
            base = float(np.mean(y[pre])); dy = y[mid] - base
            dist = np.linalg.norm(P[:, m, j] - nose, axis=1) * s
            dd = dist[mid] - float(np.mean(dist[pre]))
            down = dy > DROP_CM
            ends = max(float(dy[0]), float(dy[-1]))
            ev["hands"][hn] = {"drop_cm": float(dy.max()), "off_cm": float(dd.max()), "down_s": float(down.sum() * dt),
                               "low_at": float((tm[int(dy.argmax())] - t0) / max(t1 - t0, dt)), "dip_cm": float(dy.max() - ends)}
        res.append(ev)
    json.dump(res, open(out, "w"), indent=1)
    for e in res:
        if "skip" in e:
            print("LG4_EV %.2f %s man %d SKIP %s" % (e["t0"], e["kind"], e["man"], e["skip"])); continue
        print("LG4_EV %.2f-%.2f %s man %d lead drop %.1f cm (dip %.1f off %.1f) %.2f s at %.2f | rear drop %.1f cm (dip %.1f off %.1f) %.2f s at %.2f" % (
            e["t0"], e["t1"], e["kind"], e["man"], *[e["hands"][h][k] for h in ("lead", "rear") for k in ("drop_cm", "dip_cm", "off_cm", "down_s", "low_at")]))
    for kind in sorted({e["kind"] for e in res if "skip" not in e}):
        es = [e for e in res if "skip" not in e and e["kind"] == kind]
        for h in ("lead", "rear"):
            v = lambda k: [e["hands"][h][k] for e in es]
            print("LG4_EVSUM %s n=%d %s drop cm p10/50/90 %s | dip %s | down s %s | low at %s" % (kind, len(es), h,
                  fmt(np.percentile(v("drop_cm"), [10, 50, 90])), fmt(np.percentile(v("dip_cm"), [10, 50, 90])),
                  "/".join("%.2f" % x for x in np.percentile(v("down_s"), [10, 50, 90])), "/".join("%.2f" % x for x in np.percentile(v("low_at"), [10, 50, 90]))))
    return res


def main():
    a = sys.argv[1:]
    skip = []
    if "--skip" in a:
        i = a.index("--skip"); skip = [tuple(float(x) for x in s.split("-")) for s in a[i + 1].split(",")]; a = a[:i] + a[i + 2:]
    men = [0, 1]
    if "--men" in a:
        i = a.index("--men"); men = [int(x) for x in a[i + 1].split(",")]; a = a[:i] + a[i + 2:]
    if a[0] == "windows":
        windows(a[1], a[2], skip, men)
    elif a[0] == "cands":
        cands(a[1], a[2])
    elif a[0] == "events":
        events(a[1], a[2], a[3])


if __name__ == "__main__":
    main()
