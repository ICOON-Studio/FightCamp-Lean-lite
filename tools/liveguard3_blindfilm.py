"""liveguard3_blindfilm.py - LIVEGUARD3 (S602): the BLIND film for a critic - two (or three) films' men as stick figures from
the reader's points, side by side, labelled only A / B / C, at real speed (6 pictures a second, the reader's rate). Drawn as
liveguard3_sheet.py draws a tile (about the middle of the men's ankles, the same 140 cm scale), so no picture of either source
is shown: a critic judges motion only.

    python tools/liveguard3_blindfilm.py <out.mp4> <secs> <picked.npz>[@t0-t1][@skip=a-b;c-d] [...]
"""
import subprocess
import sys
import tempfile
from pathlib import Path

import cv2
import numpy as np

sys.path.insert(0, __file__.rsplit("tools", 1)[0] + "tools")
from liveguard3_audit import H_CM, frames_ok, runs  # noqa: E402

EDGES = [(5, 7), (7, 9), (6, 8), (8, 10), (5, 6), (11, 12), (5, 11), (6, 12), (11, 13), (13, 15), (12, 14), (14, 16)]
W, H, PX_CM = 480, 420, 1.45


def frames(spec, secs):
    parts = spec.split("@"); d = np.load(parts[0]); t, P, Q = d["t"], d["P"], d["Q"].copy(); fps = float(d["fps"])
    keep = np.ones(len(t), bool); skip = [(-1, -1)]
    for p in parts[1:]:
        if p.startswith("skip="):
            skip += [tuple(float(x) for x in s.split("-")) for s in p[5:].split(";")]
        else:
            a, b = (float(x) for x in p.split("-")); keep = (t >= a) & (t <= b)
    Q[~keep] = 0
    idx = [i for r in runs(t, frames_ok(P, Q, t, skip), d["seg"], 1.0 / fps) for i in r][: int(secs * fps)]
    return P, idx, fps


def tile(P, i, label):
    img = np.full((H, W, 3), 250, np.uint8)
    ank = P[i, :, [15, 16]].reshape(-1, 2).mean(0); ank[1] = P[i, :, [15, 16], 1].max()
    s = float(np.mean([H_CM / np.linalg.norm(P[i, m, [5, 6]].mean(0) - P[i, m, [15, 16]].mean(0)) for m in range(2)]))
    for m, col in enumerate([(160, 60, 20), (30, 30, 200)]):
        k = P[i, m]
        pt = lambda j: (int(W / 2 + (k[j, 0] - ank[0]) * s * PX_CM), int(H - 20 + (k[j, 1] - ank[1]) * s * PX_CM))
        for a, b in EDGES:
            cv2.line(img, pt(a), pt(b), col, 3, cv2.LINE_AA)
        cv2.circle(img, pt(0), 14, col, 3, cv2.LINE_AA)
    cv2.line(img, (0, H - 18), (W, H - 18), (200, 200, 200), 1)
    cv2.putText(img, label, (12, 40), cv2.FONT_HERSHEY_SIMPLEX, 1.2, (0, 0, 0), 2)
    return img


def main():
    out, secs = sys.argv[1], float(sys.argv[2]); srcs = [frames(s, secs) for s in sys.argv[3:]]
    n = min(len(x[1]) for x in srcs); fps = srcs[0][2]
    with tempfile.TemporaryDirectory() as td:
        for f in range(n):
            row = np.hstack([tile(P, idx[f], "ABC"[j]) for j, (P, idx, _) in enumerate(srcs)])
            cv2.imwrite(str(Path(td) / ("f%05d.png" % f)), row)
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-framerate", str(fps), "-i", str(Path(td) / "f%05d.png"),
                        "-vf", "pad=ceil(iw/2)*2:ceil(ih/2)*2", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-r", "24", out], check=True)
    print("LG3_BLINDFILM", out, n, "frames", "%.1f s" % (n / fps))


if __name__ == "__main__":
    main()
