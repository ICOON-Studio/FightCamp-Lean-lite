"""liveguard3_realclip.py - LIVEGUARD3 (S602): the REAL panel of the before | after | real film - the waiting runs the audit
counted (liveguard3_audit.frames_ok / runs), cut back to back at real speed, each run cropped once (fixed, no zoom inside a
run) to the box around both men, height H. Reference only: the output stays in ops/previews/ (git-ignored), never in git or
the game.

    python tools/liveguard3_realclip.py <video> <picked.npz> <out.mp4> <secs> [--skip a-b,...] [h=674] [w=762]
"""
import subprocess
import sys
import tempfile
from pathlib import Path

import cv2
import numpy as np

sys.path.insert(0, str(Path(__file__).parent))
from liveguard3_audit import frames_ok, runs  # noqa: E402

FPS = 24


def main():
    video, f, out, secs = sys.argv[1], sys.argv[2], sys.argv[3], float(sys.argv[4])
    a = sys.argv[5:]; skip = [(-1, -1)]
    if "--skip" in a:
        i = a.index("--skip"); skip += [tuple(float(x) for x in s.split("-")) for s in a[i + 1].split(",")]; a = a[:i] + a[i + 2:]
    o = dict(x.split("=") for x in a if "=" in x); H, W = int(o.get("h", 674)), int(o.get("w", 762))
    d = np.load(f); t, P, Q = d["t"], d["P"], d["Q"]
    R = runs(t, frames_ok(P, Q, t, skip), d["seg"], 1.0 / float(d["fps"]))
    cap = cv2.VideoCapture(video); vf = cap.get(cv2.CAP_PROP_FPS)
    tmp = Path(tempfile.mkdtemp(prefix="lg3real_")); n = 0
    for r in R:
        pts = P[r].reshape(-1, 2); pts = pts[~np.isnan(pts).any(1)]
        x0, y0 = np.percentile(pts, 2, axis=0); x1, y1 = np.percentile(pts, 98, axis=0)
        cx, cy = (x0 + x1) / 2, (y0 + y1) / 2; h = (y1 - y0) * 1.25; w = h * W / H
        t0, t1 = t[r[0]], t[r[-1]]
        tt = t0
        while tt <= t1 and n < secs * FPS:
            cap.set(cv2.CAP_PROP_POS_FRAMES, int(round(tt * vf))); ok, img = cap.read()
            if not ok:
                break
            X0, Y0 = int(cx - w / 2), int(cy - h / 2)
            pad = cv2.copyMakeBorder(img, 400, 400, 400, 400, cv2.BORDER_CONSTANT)
            crop = pad[Y0 + 400:Y0 + 400 + int(h), X0 + 400:X0 + 400 + int(w)]
            cv2.imwrite(str(tmp / ("f%05d.png" % n)), cv2.resize(crop, (W, H)))
            n += 1; tt += 1.0 / FPS
        if n >= secs * FPS:
            break
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-framerate", str(FPS), "-i", str(tmp / "f%05d.png"),
                    "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "22", out], check=True)
    for p in tmp.glob("*.png"):
        p.unlink()
    tmp.rmdir()
    print("LG3_REALCLIP", out, n, "frames", "%.1f s" % (n / FPS), len(R), "runs")


if __name__ == "__main__":
    main()
