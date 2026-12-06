"""liveguard4_realclip.py - LIVEGUARD4 (S602): the REAL panel of the before | after | real film - stretches of the real fight
in the film's order (waiting, moving, feints, slips), at real speed, each cut cropped once (fixed, no zoom inside a cut) to the
box round both boxers as liveguard4_pick.py found them, height H. Reference only: the output stays in ops/previews/
(git-ignored), never in git or the game.

    python tools/liveguard4_realclip.py <video> <picked.npz> <out.mp4> <t0-t1[:label],...> [h=674] [w=762]
"""
import subprocess
import sys
import tempfile
from pathlib import Path

import cv2
import numpy as np

FPS = 24


def main():
    video, f, out, cuts = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
    o = dict(a.split("=") for a in sys.argv[5:] if "=" in a); H, W = int(o.get("h", 674)), int(o.get("w", 762))
    d = np.load(f); t, P = d["t"], d["P"]
    cap = cv2.VideoCapture(video); vf = cap.get(cv2.CAP_PROP_FPS)
    tmp = Path(tempfile.mkdtemp(prefix="lg4real_")); n = 0; log = []
    for c in cuts.split(","):
        span, _, label = c.partition(":")
        t0, t1 = (float(x) for x in span.split("-"))
        sel = (t >= t0) & (t <= t1)
        pts = P[sel].reshape(-1, 2); pts = pts[~np.isnan(pts).any(1)]
        x0, y0 = np.percentile(pts, 2, axis=0); x1, y1 = np.percentile(pts, 98, axis=0)
        cx, cy = (x0 + x1) / 2, (y0 + y1) / 2; h = (y1 - y0) * 1.25; w = h * W / H
        if w < (x1 - x0) * 1.15:
            w = (x1 - x0) * 1.15; h = w * H / W
        tt = t0
        while tt <= t1:
            cap.set(cv2.CAP_PROP_POS_FRAMES, int(round(tt * vf))); ok, img = cap.read()
            if not ok:
                break
            X0, Y0 = int(cx - w / 2), int(cy - h / 2)
            pad = cv2.copyMakeBorder(img, 600, 600, 600, 600, cv2.BORDER_CONSTANT)
            crop = pad[Y0 + 600:Y0 + 600 + int(h), X0 + 600:X0 + 600 + int(w)]
            fr = cv2.resize(crop, (W, H))
            if label:
                cv2.putText(fr, label, (10, H - 14), cv2.FONT_HERSHEY_SIMPLEX, 0.7, (255, 255, 255), 2)
            cv2.imwrite(str(tmp / ("f%05d.png" % n)), fr)
            n += 1; tt += 1.0 / FPS
        log.append("%s %.1f-%.1f" % (label or "cut", t0, t1))
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-framerate", str(FPS), "-i", str(tmp / "f%05d.png"),
                    "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "22", out], check=True)
    for p in tmp.glob("*.png"):
        p.unlink()
    tmp.rmdir()
    print("LG4_REALCLIP", out, n, "frames", "%.1f s" % (n / FPS), "; ".join(log))


if __name__ == "__main__":
    main()
