"""liveguard3_sheet.py - LIVEGUARD3 (S602): the BLIND sheet - both men as stick figures from the reader's points, a tile
every 1/6 s, one row a second, the same scale and colours for any film (so a critic judges the motion, not the picture).

Each frame is drawn about the middle of the two men's ankles (a broadcast pan cancels), scaled so a man's shoulder-to-ankle
height is the same 140 cm on every film (liveguard3_audit.H_CM). Faint grey: the same tile's pose one second earlier, so the
eye sees how much changed. Only counted frames (liveguard3_audit.frames_ok, runs of 1.5 s+) are drawn, up to <secs>.

    python tools/liveguard3_sheet.py <picked.npz> <out.jpg> <secs> [t0-t1 ...] [--skip a-b,...] [--title TEXT]
"""
import sys

import cv2
import numpy as np

sys.path.insert(0, __file__.rsplit("tools", 1)[0] + "tools")
from liveguard3_audit import H_CM, frames_ok, runs  # noqa: E402

EDGES = [(5, 7), (7, 9), (6, 8), (8, 10), (5, 6), (11, 12), (5, 11), (6, 12), (11, 13), (13, 15), (12, 14), (14, 16)]
TW, TH, PX_CM = 210, 170, 0.62


def draw(img, k, centre, s, col, th):
    pts = lambda i: (int(TW / 2 + (k[i, 0] - centre[0]) * s * PX_CM), int(TH - 8 + (k[i, 1] - centre[1]) * s * PX_CM))
    for a, b in EDGES:
        cv2.line(img, pts(a), pts(b), col, th, cv2.LINE_AA)
    h = pts(0); cv2.circle(img, h, 7, col, th, cv2.LINE_AA)


def main():
    a = sys.argv[1:]; title = ""; skip = []
    if "--title" in a:
        i = a.index("--title"); title = a[i + 1]; a = a[:i] + a[i + 2:]
    if "--skip" in a:
        i = a.index("--skip"); skip = [tuple(float(x) for x in s.split("-")) for s in a[i + 1].split(",")]; a = a[:i] + a[i + 2:]
    f, out, secs = a[0], a[1], float(a[2])
    d = np.load(f); t, P, Q = d["t"], d["P"], d["Q"].copy(); fps = float(d["fps"])
    keep = np.zeros(len(t), bool)
    for s in a[3:] or ["0-99999"]:
        x, y = (float(v) for v in s.split("-")); keep |= (t >= x) & (t <= y)
    Q[~keep] = 0
    R = runs(t, frames_ok(P, Q, t, skip + [(-1, -1)]), d["seg"], 1.0 / fps)
    idx = [i for r in R for i in r][: int(secs * fps)]
    per = int(round(fps)); tiles = []
    for n, i in enumerate(idx):
        img = np.full((TH, TW, 3), 250, np.uint8)
        ank = P[i, :, [15, 16]].reshape(-1, 2).mean(0); ank[1] = P[i, :, [15, 16], 1].max()
        sc = [H_CM / np.linalg.norm(P[i, m, [5, 6]].mean(0) - P[i, m, [15, 16]].mean(0)) for m in range(2)]
        s = float(np.mean(sc))
        j = n - per
        if j >= 0 and idx[j] == i - per:
            for m in range(2):
                draw(img, P[idx[j], m], ank, s, (205, 205, 205), 1)
        for m, col in enumerate([(160, 60, 20), (30, 30, 200)]):
            draw(img, P[i, m], ank, s, col, 2)
        cv2.putText(img, "%.2f" % (n / fps), (4, 14), cv2.FONT_HERSHEY_SIMPLEX, 0.4, (90, 90, 90), 1)
        if j < 0 or idx[j] != i - per:
            cv2.putText(img, "cut", (TW - 30, 14), cv2.FONT_HERSHEY_SIMPLEX, 0.4, (0, 120, 0), 1)
        tiles.append(img)
    while len(tiles) % per:
        tiles.append(np.full((TH, TW, 3), 255, np.uint8))
    rows = [np.hstack(tiles[r:r + per]) for r in range(0, len(tiles), per)]
    sheet = np.vstack(rows)
    head = np.full((28, sheet.shape[1], 3), 255, np.uint8)
    cv2.putText(head, title + "  (a tile every 1/6 s, a row a second, grey = 1 s before)", (6, 19), cv2.FONT_HERSHEY_SIMPLEX, 0.5, (0, 0, 0), 1)
    cv2.imwrite(out, np.vstack([head, sheet]), [cv2.IMWRITE_JPEG_QUALITY, 82])
    print("LG3_SHEET", out, len(idx), "frames", "%.1f s" % (len(idx) / fps))


if __name__ == "__main__":
    main()
