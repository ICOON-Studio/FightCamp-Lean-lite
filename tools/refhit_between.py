"""refhit_between.py - RINGMOVE1 (S601): the REAL-FILM RULER for two men moving BETWEEN EXCHANGES. Reference only: the video
stays in ops/previews/ (never in git) and nothing of it is copied into the game. Rodriguez v Lopez (youtube 5zcNC_CxaPo, real
speed, 30 fps; LIVEGUARD2's copy), the stretches LIVEGUARD2 coded as "waiting at range" (ops/previews/s601_liveguard2/hands/
codes.csv), cut where the broadcast cuts. MediaPipe found both men in 9 of 60 wide frames (LIVEGUARD2), so the feet are CODED
BY EYE on time-stamped sheets and this script does the sums.

  sheet  python tools/refhit_between.py sheet <video> <out.jpg> <t0> <t1> [fps=5] [crop x,y,w,h] [tile_w=525] [cols=4]
  score  python tools/refhit_between.py score <codes.csv>
         codes.csv rows: t, man, feet, hw   (one row per man per tile)
           feet: 0 = both feet planted and where they were on the tile before; L = the lead foot leaves the floor or has moved
                 since the tile before (a step starts); R = the rear foot does; LR = both (a hop / bounce shift); - = a foot
                 still moving from the step already counted; x = not between exchanges (a punch thrown) or not in view
           hw: on a step's first tile, its length in the man's head widths, by eye (0.5 steps)
         Prints BETWEEN per man and both: coded seconds, steps a 10 s, median step length (hw), share of tiles still,
         and the share of tiles where BOTH men are still.
"""
import csv
import sys
from collections import defaultdict

import numpy as np


def sheet(video, out, t0, t1, fps=5.0, crop=None, tile_w=525, cols=4):
    import cv2
    cap = cv2.VideoCapture(video)
    vf = cap.get(cv2.CAP_PROP_FPS)
    i0, i1 = int(round(t0 * vf)), int(round(t1 * vf))
    cap.set(cv2.CAP_PROP_POS_FRAMES, i0)
    tiles, cur, nxt = [], i0, float(i0)
    while cur <= i1:
        ok, f = cap.read()
        if not ok:
            break
        if cur >= nxt - 0.01:
            nxt += vf / fps
            if crop:
                x, y, w, h = crop
                f = f[y:y + h, x:x + w]
            f = cv2.resize(f, (tile_w, int(f.shape[0] * tile_w / f.shape[1])), interpolation=cv2.INTER_AREA)
            cv2.rectangle(f, (0, 0), (70, 18), (0, 0, 0), -1)
            cv2.putText(f, "%.2f" % (cur / vf), (3, 14), cv2.FONT_HERSHEY_SIMPLEX, 0.45, (0, 255, 255), 1)
            tiles.append(f)
        cur += 1
    while len(tiles) % cols:
        tiles.append(np.zeros_like(tiles[0]))
    cv2.imwrite(out, np.vstack([np.hstack(tiles[k:k + cols]) for k in range(0, len(tiles), cols)]), [cv2.IMWRITE_JPEG_QUALITY, 78])
    print("BETWEEN_SHEET %s %d tiles" % (out, len(tiles)))


def score(path, fps=5.0):
    rows = [r for r in csv.DictReader(open(path)) if r.get("t", "").strip() and not r["t"].startswith("#")]
    by_t = defaultdict(dict)
    for r in rows:
        by_t[round(float(r["t"]), 2)][r["man"]] = r
    men = sorted({r["man"] for r in rows})
    for who in men + ["both"]:
        R = [r for r in rows if (who == "both" or r["man"] == who) and r["feet"].strip() != "x"]
        n_men = len(men) if who == "both" else 1
        secs = len(R) / fps / n_men
        steps = sum(len(r["feet"].strip()) for r in R if r["feet"].strip() in ("L", "R", "LR"))
        hw = [float(r["hw"]) for r in R if r["feet"].strip() in ("L", "R", "LR") and r.get("hw", "").strip()]
        still = sum(1 for r in R if r["feet"].strip() == "0") / max(1, len(R))
        print("BETWEEN %s coded %.1f s | steps a 10 s a man %.1f | step length median %.1f hw (%d read, range %.1f-%.1f) | still %.0f%% of tiles" % (
            who, secs, steps / max(secs, 0.1) * 10.0 / n_men, float(np.median(hw)) if hw else 0.0, len(hw),
            min(hw) if hw else 0.0, max(hw) if hw else 0.0, 100 * still))
    both = [t for t, d in by_t.items() if len(d) == len(men) and all(d[m]["feet"].strip() != "x" for m in men)]
    bs = sum(1 for t in both if all(by_t[t][m]["feet"].strip() == "0" for m in men))
    print("BETWEEN_BOTH tiles with both men coded %d | both still %.0f%%" % (len(both), 100 * bs / max(1, len(both))))


if __name__ == "__main__":
    a = sys.argv[1:]
    if a[0] == "sheet":
        crop = [int(v) for v in a[6].split(",")] if len(a) > 6 else None
        sheet(a[1], a[2], float(a[3]), float(a[4]), float(a[5]) if len(a) > 5 else 5.0, crop,
              int(a[7]) if len(a) > 7 else 525, int(a[8]) if len(a) > 8 else 4)
    else:
        score(a[1])
