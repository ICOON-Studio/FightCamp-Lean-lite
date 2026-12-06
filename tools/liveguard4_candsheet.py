"""liveguard4_candsheet.py - LIVEGUARD4 (S602): sheets for coding feints and slips BY EYE on the real fight. Each candidate
(liveguard4_measure.py cands, merged within MERGE_S, the strongest kept) gets a row of tiles from 0.3 s before to 0.3 s after,
every 0.1 s, cropped round the candidate man, the candidate man's skeleton drawn (orange). Rows are numbered; the coder writes
t0,t1,man,kind for the ones that are real into a CSV (liveguard4_measure.py events reads it). Reference only: the sheets hold
broadcast pictures and stay in ops/previews/ (git-ignored).

    python tools/liveguard4_candsheet.py <video> <picked.npz> <cands.csv> <kind: slip|feint> <out_prefix> [rows=12] [max=48]
"""
import csv
import sys

import cv2
import numpy as np

EDGES = [(5, 7), (7, 9), (6, 8), (8, 10), (5, 6), (11, 12), (5, 11), (6, 12), (11, 13), (13, 15), (12, 14), (14, 16), (0, 5), (0, 6)]
MERGE_S = 0.6
TILES, T0, STEP = 7, -0.3, 0.1
TH, TW = 300, 300


def strength(row):
    n = row["note"].split()
    if row["cand"].startswith("slip"):
        return max(float(n[1]), float(n[3]))
    return float(n[1])


def main():
    video, f, cf, kind, outp = sys.argv[1:6]
    o = dict(a.split("=") for a in sys.argv[6:] if "=" in a)
    rows_per, most = int(o.get("rows", 12)), int(o.get("max", 48))
    d = np.load(f); t, P = d["t"], d["P"]
    C = [r for r in csv.DictReader(open(cf)) if r["cand"].startswith(kind)]
    C.sort(key=lambda r: (int(r["man"]), float(r["t"])))
    merged = []
    for r in C:
        if merged and merged[-1]["man"] == r["man"] and float(r["t"]) - float(merged[-1]["t"]) < MERGE_S:
            if strength(r) > strength(merged[-1]):
                merged[-1] = r
            continue
        merged.append(r)
    merged.sort(key=lambda r: -strength(r))
    merged = sorted(merged[:most], key=lambda r: float(r["t"]))
    cap = cv2.VideoCapture(video); vf = cap.get(cv2.CAP_PROP_FPS)
    want = {}
    for ci, r in enumerate(merged):
        for k in range(TILES):
            want.setdefault(int(round((float(r["t"]) + T0 + STEP * k) * vf)), []).append((ci, k))
    frames = {}
    last = max(want) if want else 0
    fi = 0
    while fi <= last:   # one pass through the video (seeking an h264 file 500 times took minutes)
        if fi in want:
            ok, img = cap.read()
            if ok:
                frames[fi] = img
        else:
            cap.grab()
        fi += 1
    lines, sheet, si = [], [], 0
    for ci, r in enumerate(merged):
        tc, m = float(r["t"]), int(r["man"])
        tiles = []
        for k in range(TILES):
            tt = tc + T0 + STEP * k
            img = frames.get(int(round(tt * vf)))
            img = np.zeros((360, 640, 3), np.uint8) if img is None else img.copy()
            i = int(np.argmin(np.abs(t - tt)))
            k_ = P[i, m]
            if not np.isnan(k_).any():
                for a, b in EDGES:
                    cv2.line(img, tuple(int(v) for v in k_[a]), tuple(int(v) for v in k_[b]), (0, 140, 255), 1)
                x0, y0 = k_.min(0); x1, y1 = k_.max(0); h = y1 - y0
                img = img[max(int(y0 - 0.15 * h), 0):int(y1 + 0.05 * h), max(int(x0 - 0.45 * h), 0):int(x1 + 0.45 * h)]
            if img.size == 0:
                img = np.zeros((200, 200, 3), np.uint8)
            img = cv2.resize(img, (int(TH * img.shape[1] / max(img.shape[0], 1)), TH))[:, :TW]
            img = cv2.copyMakeBorder(img, 0, 0, 0, TW - img.shape[1], cv2.BORDER_CONSTANT)
            cv2.putText(img, "%.1f" % tt, (4, 16), cv2.FONT_HERSHEY_SIMPLEX, 0.5, (255, 255, 255), 1)
            if k == 0:
                cv2.putText(img, "#%d m%d" % (ci, m), (4, TH - 8), cv2.FONT_HERSHEY_SIMPLEX, 0.6, (0, 255, 255), 2)
            tiles.append(img)
        sheet.append(np.hstack(tiles)); lines.append("%d,%.2f,%d,%s,%s" % (ci, tc, m, r["cand"], r["note"]))
        if len(sheet) == rows_per or ci == len(merged) - 1:
            cv2.imwrite("%s_%d.jpg" % (outp, si), np.vstack(sheet), [cv2.IMWRITE_JPEG_QUALITY, 75]); si += 1; sheet = []
    open(outp + "_list.csv", "w").write("idx,t,man,cand,note\n" + "\n".join(lines))
    print("LG4_CANDSHEET", kind, len(merged), "candidates in", si, "sheets")


if __name__ == "__main__":
    main()
