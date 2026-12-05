"""refhit_hands.py - LIVEGUARD2 (S601): what real boxers' HANDS do while the two men WAIT at range, measured on real film
(reference only: the video stays in ops/previews/, never in git; nothing of it is copied into the game).

Why by eye: MediaPipe pose (person boxes + pose on each crop, tried first) found BOTH boxers in 9 of 60 wide-shot frames
(ropes, the referee and 250-px men), so the hands are CODED BY EYE on time-stamped sheets and this script does the sums.

  sheet  python tools/refhit_hands.py sheet <video> <out.jpg> <t0> <t1> [fps=4] [crop x,y,w,h]
         a tile every 1/fps s, time stamped, cropped to the men, 5 columns - to read with the file tool
  score  python tools/refhit_hands.py score <codes.csv>
         codes.csv rows: t, man, lead, rear, kind      (one row per man per tile, waiting tiles only)
           lead / rear: 1 = that glove is OFF the guard (below the chin line, or more than a head width from the face),
                        0 = on the guard (at the face, either cheek, chin height)
           kind: the hand move that STARTS on that tile, or empty: paw (lead hand reaches / measures), drop (a glove falls
                 to the chest or lower), shake (an arm shaken / loosened), tap (gloves touch each other or the face),
                 roll (shoulder roll, a glove swings across), balance (arms open after a step), feint (a half punch)
         Prints HANDS_TOTAL per man and both: waiting seconds, % of time lead / rear / any / both gloves are off,
         hand events a 10 s, the median and the spread of the gap between events, and the count of each kind.
"""
import csv
import sys
from collections import Counter

import numpy as np


def sheet(video, out, t0, t1, fps=4.0, crop=None):
    import cv2
    cap = cv2.VideoCapture(video)
    vf = cap.get(cv2.CAP_PROP_FPS)
    tiles = []
    i0, i1 = int(round(t0 * vf)), int(round(t1 * vf))
    cap.set(cv2.CAP_PROP_POS_FRAMES, i0)
    cur, step, nxt = i0, vf / fps, float(i0)
    while cur <= i1:
        ok, f = cap.read()
        if not ok:
            break
        if cur >= nxt - 0.01:
            nxt += step
            if crop:
                x, y, w, h = crop
                f = f[y:y + h, x:x + w]
            w2 = 420
            f = cv2.resize(f, (w2, int(f.shape[0] * w2 / f.shape[1])), interpolation=cv2.INTER_AREA)
            cv2.rectangle(f, (0, 0), (92, 20), (0, 0, 0), -1)
            cv2.putText(f, "%.2f" % (cur / vf), (3, 15), cv2.FONT_HERSHEY_SIMPLEX, 0.5, (0, 255, 255), 1)
            tiles.append(f)
        cur += 1
    while len(tiles) % 5:
        tiles.append(np.zeros_like(tiles[0]))
    cv2.imwrite(out, np.vstack([np.hstack(tiles[k:k + 5]) for k in range(0, len(tiles), 5)]), [cv2.IMWRITE_JPEG_QUALITY, 80])
    print("HANDS_SHEET %s %d tiles" % (out, len(tiles)))


def score(path):
    rows = [r for r in csv.DictReader(open(path)) if r.get("t", "").strip() and not r["t"].startswith("#")]
    for who in sorted({r["man"] for r in rows}) + ["both"]:
        R = [r for r in rows if who == "both" or r["man"] == who]
        ts = sorted({float(r["t"]) for r in R})
        # waiting seconds: tiles in stretches (a gap over 0.6 s starts a new stretch); each tile stands for its spacing
        dt = np.median(np.diff(ts)) if len(ts) > 1 else 0.25
        men = len({r["man"] for r in R})
        secs = len(R) * dt / men
        n = len(R)
        lead = sum(int(r["lead"]) for r in R) / n
        rear = sum(int(r["rear"]) for r in R) / n
        anyo = sum(1 for r in R if int(r["lead"]) or int(r["rear"])) / n
        both = sum(1 for r in R if int(r["lead"]) and int(r["rear"])) / n
        ev = [r for r in R if r["kind"].strip()]
        kinds = Counter(r["kind"].strip() for r in ev)
        gaps = []
        for m in {r["man"] for r in R}:
            et = sorted(float(r["t"]) for r in ev if r["man"] == m)
            gaps += list(np.diff(et))
        print("HANDS_TOTAL %-5s waiting %.1f s (%d tiles, %.2f s apart) | glove off the guard: lead %.0f%% rear %.0f%% any %.0f%% both %.0f%% | "
              "events %.1f a 10 s a man, gap median %.1f s (25-75%%: %.1f-%.1f) | kinds %s" % (
                  who, secs, n, dt, 100 * lead, 100 * rear, 100 * anyo, 100 * both, 10 * len(ev) / max(secs * men, 1e-6),
                  float(np.median(gaps)) if gaps else 0, float(np.percentile(gaps, 25)) if gaps else 0,
                  float(np.percentile(gaps, 75)) if gaps else 0, dict(kinds)))


if __name__ == "__main__":
    a = sys.argv[1:]
    if a[0] == "sheet":
        sheet(a[1], a[2], float(a[3]), float(a[4]), float(a[5]) if len(a) > 5 else 4.0,
              [int(v) for v in a[6].split(",")] if len(a) > 6 else None)
    else:
        score(a[1])
