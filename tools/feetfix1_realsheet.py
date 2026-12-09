"""feetfix1_realsheet.py - FEETFIX1: the real reference's feet as read (tools/feetfix1_real.py), drawn on its own frames, so the
reader is checked by eye: knee-ankle (shin), heel-toe (sole) and the sole number.
    python tools/feetfix1_realsheet.py <video> <npz> <out.jpg> [n=8]"""
import sys
import cv2
import numpy as np

video, npz, out = sys.argv[1:4]
n = int(sys.argv[4]) if len(sys.argv) > 4 else 8
d = np.load(npz)
K, S, T = d["k"], d["s"], d["t"]
KN = {"L": (13, 15, 20, 24), "R": (14, 16, 21, 25)}
sys.path.insert(0, __import__("os").path.dirname(__file__))
from feetfix1_real import bare_shins
bare = bare_shins(npz, video)
good = []
for i in range(len(T)):
    for m in range(2):
        s = S[i, m]
        if all(min(s[j] for j in KN[f]) >= 0.6 for f in KN) and bare[i, m].all():
            good.append((i, m))
pick = [good[int(k)] for k in np.linspace(0, len(good) - 1, n)] if good else []
cap = cv2.VideoCapture(video)
fps = cap.get(cv2.CAP_PROP_FPS)
tiles = []
for i, m in pick:
    cap.set(cv2.CAP_PROP_POS_FRAMES, int(round(T[i] * fps)))
    ok, fr = cap.read()
    if not ok:
        continue
    k = K[i, m]
    ys, xs = k[:, 1], k[:, 0]
    x0, x1 = int(max(0, np.nanmin(xs) - 40)), int(min(fr.shape[1], np.nanmax(xs) + 40))
    y0 = int(max(0, np.nanmax(ys) - 0.45 * (np.nanmax(ys) - np.nanmin(ys))))
    y1 = int(min(fr.shape[0], np.nanmax(ys) + 25))
    for f, (kn, an, to, he) in KN.items():
        c = (0, 255, 255) if f == "L" else (255, 0, 255)
        p = lambda j: (int(k[j, 0]), int(k[j, 1]))
        cv2.line(fr, p(kn), p(an), c, 1)
        cv2.line(fr, p(he), p(to), c, 2)
        sole = np.degrees(np.arctan2(k[to, 1] - k[he, 1], abs(k[to, 0] - k[he, 0]) + 1e-6))
        cv2.putText(fr, "%s %.0f" % (f, sole), (p(to)[0] - 10, p(to)[1] + 14 + (12 if f == "R" else 0)), cv2.FONT_HERSHEY_SIMPLEX, 0.4, c, 1)
    tile = cv2.resize(fr[y0:y1, x0:x1], None, fx=2.0, fy=2.0)
    cv2.putText(tile, "t %.2f s" % T[i], (6, 16), cv2.FONT_HERSHEY_SIMPLEX, 0.5, (255, 255, 255), 1)
    tiles.append(tile)
h = max(t.shape[0] for t in tiles)
tiles = [cv2.copyMakeBorder(t, 0, h - t.shape[0], 0, 4, cv2.BORDER_CONSTANT) for t in tiles]
rows = [np.hstack(tiles[j:j + 4]) for j in range(0, len(tiles), 4)]
w = max(r.shape[1] for r in rows)
rows = [cv2.copyMakeBorder(r, 0, 4, 0, w - r.shape[1], cv2.BORDER_CONSTANT) for r in rows]
cv2.imwrite(out, np.vstack(rows))
print("REALSHEET", out, len(tiles))
