"""liveguard3_pick.py - LIVEGUARD3 (S602): pick the two BOXERS out of every person liveguard3_extract.py found, per frame.

Candidates: tall (box height >= 0.55 x the tallest in the frame) and readable (mean point score >= 0.45). A boxer's wrists
sit near his shoulders (guard), the referee's hang by his hips: guard = (mean wrist y - mean shoulder y) / torso length.
First frame of each stretch: the two most guard-like tall men; later frames: each man is the candidate nearest his hip
centre in the frame before (a jump over 0.6 torso lengths = lost, NaN). Men are labelled by image side at each stretch's start
(L, R). Writes <out.npz> with P[frame, man, 17, 2] and Q[frame, man, 17] (scores), and a check sheet of the picked skeletons.

    python tools/liveguard3_pick.py <in.npz> <out.npz> <video> <sheet.jpg> [max_tiles=60]
"""
import sys

import cv2
import numpy as np

EDGES = [(5, 7), (7, 9), (6, 8), (8, 10), (5, 6), (11, 12), (5, 11), (6, 12), (11, 13), (13, 15), (12, 14), (14, 16), (0, 5), (0, 6)]


def feats(k, s):
    ok = s.mean() >= 0.45 and not np.isnan(k).any()
    ys = k[:, 1]
    hgt = ys.max() - ys.min()
    sh = k[[5, 6]].mean(0); hip = k[[11, 12]].mean(0); torso = max(np.linalg.norm(hip - sh), 1.0)
    guard = (k[[9, 10], 1].mean() - sh[1]) / torso
    return ok, hgt, hip, torso, guard


def pick(K, S, seg):
    F = len(K)
    P = np.full((F, 2, 17, 2), np.nan, np.float32); Q = np.zeros((F, 2, 17), np.float32)
    prev = None
    for i in range(F):
        if i == 0 or seg[i] != seg[i - 1]:
            prev = None
        f = [feats(K[i, j], S[i, j]) if not np.isnan(K[i, j]).all() else (False, 0, None, 1, 9) for j in range(K.shape[1])]
        hmax = max([x[1] for x in f if x[0]] or [1])
        cand = [j for j, x in enumerate(f) if x[0] and x[1] >= 0.55 * hmax]
        if prev is None:
            g = sorted(cand, key=lambda j: f[j][4])[:2]
            if len(g) < 2:
                continue
            g.sort(key=lambda j: f[j][2][0])
            prev = [f[j][2] for j in g]; torso = [f[j][3] for j in g]
            for m, j in enumerate(g):
                P[i, m] = K[i, j]; Q[i, m] = S[i, j]
            continue
        used = set()
        for m in range(2):
            best, bd = None, 1e9
            for j in cand:
                if j in used:
                    continue
                d = np.linalg.norm(f[j][2] - prev[m]) / f[j][3]
                if d < bd:
                    best, bd = j, d
            if best is not None and bd <= 0.6:
                used.add(best); prev[m] = f[best][2]
                P[i, m] = K[i, best]; Q[i, m] = S[i, best]
    return P, Q


def sheet(video, t, P, out, max_tiles):
    cap = cv2.VideoCapture(video); vf = cap.get(cv2.CAP_PROP_FPS)
    idx = np.linspace(0, len(t) - 1, min(max_tiles, len(t))).astype(int)
    tiles = []
    for i in idx:
        cap.set(cv2.CAP_PROP_POS_FRAMES, int(round(t[i] * vf))); ok, img = cap.read()
        if not ok:
            continue
        for m, col in enumerate([(255, 120, 0), (0, 0, 255)]):
            k = P[i, m]
            if np.isnan(k).any():
                continue
            for a, b in EDGES:
                cv2.line(img, tuple(int(v) for v in k[a]), tuple(int(v) for v in k[b]), col, 2)
        pts = P[i].reshape(-1, 2); pts = pts[~np.isnan(pts).any(1)]
        if len(pts):
            x0, y0 = pts.min(0) - 60; x1, y1 = pts.max(0) + 60
            x0, y0 = max(int(x0), 0), max(int(y0), 0); img = img[y0:int(y1), x0:int(x1)]
        img = cv2.resize(img, (320, int(320 * img.shape[0] / max(img.shape[1], 1))))[:300]
        img = cv2.copyMakeBorder(img, 0, 300 - img.shape[0], 0, 0, cv2.BORDER_CONSTANT)
        cv2.putText(img, "%.2f" % t[i], (4, 18), cv2.FONT_HERSHEY_SIMPLEX, 0.55, (255, 255, 255), 2)
        tiles.append(img)
    cols = 8
    while len(tiles) % cols:
        tiles.append(np.zeros_like(tiles[0]))
    rows = [np.hstack(tiles[r:r + cols]) for r in range(0, len(tiles), cols)]
    cv2.imwrite(out, np.vstack(rows), [cv2.IMWRITE_JPEG_QUALITY, 80])


def main():
    d = np.load(sys.argv[1])
    P, Q = pick(d["k"], d["s"], d["seg"])
    np.savez_compressed(sys.argv[2], t=d["t"], seg=d["seg"], P=P, Q=Q, fps=d["fps"])
    both = (~np.isnan(P).any(axis=(2, 3))).all(1).mean()
    print("LG3_PICK", sys.argv[2], "frames", len(P), "both men read %.0f%%" % (100 * both))
    sheet(sys.argv[3], d["t"], P, sys.argv[4], int(sys.argv[5]) if len(sys.argv) > 5 else 60)


if __name__ == "__main__":
    main()
