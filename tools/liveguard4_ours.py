"""liveguard4_ours.py - LIVEGUARD4 (S602): our rendered runs through the SAME reader as the real fight (RTMPose-m behind
YOLOX-m, rtmlib, liveguard3_extract's models and calls), picture by picture at each run's own times.

Each two-man picture is put on the film's canvas colour and flipped as the page and liveguard_film.py flip it; the two men
are labelled by image side (0 = left). The mover (the run's colour) is found from his solo picture. Writes <out.npz> (t, seg,
P, Q, fps as liveguard3_pick) and <out>_events.csv for liveguard4_measure.py events: one row per run, t0..t1 = the move (the
first picture is the guard before it: the 'before' the drop is measured from).

    python tools/liveguard4_ours.py <frames_dir> <out.npz> <run>[:<t1>][,<run>...]
"""
import csv
import json
import os
import sys
from pathlib import Path

os.environ.setdefault("OMP_NUM_THREADS", "3")
import numpy as np
from PIL import Image

BG = (95, 104, 120, 255)


def flat(p):
    im = Image.open(p).convert("RGBA")
    c = Image.new("RGBA", im.size, BG); c.alpha_composite(im)
    return np.asarray(c.convert("RGB").transpose(Image.FLIP_LEFT_RIGHT))[:, :, ::-1].copy()


def main():
    d = Path(sys.argv[1]); out = sys.argv[2]
    specs = [s.split(":") for s in sys.argv[3].split(",")]
    from rtmlib import Body
    body = Body(mode="balanced", backend="onnxruntime", device="cpu")
    runs = json.loads((d / "frames.json").read_text())["runs"]
    T, SEG, P, Q, ev = [], [], [], [], []
    for si, sp in enumerate(specs):
        name = sp[0]; row = runs[name]; offs = [float(x) for x in row["offs"]]
        col = "red" if name.startswith("red") else "blue"
        solo = np.asarray(Image.open(d / row["files"][0].replace(".png", "_solo_%s.png" % col)).convert("RGBA"))[:, ::-1, 3]
        xs = np.where(solo.max(0) > 0)[0]; mover_x = xs.mean() if len(xs) else 0
        base = 100.0 * si
        for f, o in zip(row["files"], offs):
            k, s = body(flat(d / f))
            k = np.asarray(k)[:, :17] if k is not None and len(k) else np.zeros((0, 17, 2))
            s = np.asarray(s)[:, :17] if s is not None and len(s) else np.zeros((0, 17))
            hgt = [kk[:, 1].max() - kk[:, 1].min() for kk in k]
            keep = list(np.argsort(hgt)[::-1][:2]) if len(k) else []
            keep.sort(key=lambda j: k[j][[11, 12], 0].mean())
            p = np.full((2, 17, 2), np.nan, np.float32); q = np.zeros((2, 17), np.float32)
            for m, j in enumerate(keep):
                p[m] = k[j]; q[m] = s[j]
            T.append(base + o); SEG.append(si); P.append(p); Q.append(q)
        hips = [np.nanmean(P[-1][m][[11, 12], 0]) for m in range(2)]
        mover = int(np.argmin([abs(h - mover_x) for h in hips]))
        t1 = float(sp[1]) if len(sp) > 1 else offs[-1]
        ev.append((base + offs[1] - 0.001, base + t1, mover, name))
        print("LG4_OURS", name, len(offs), "pictures, mover man", mover, flush=True)
    dt = np.diff(sorted(T))
    fps = 1.0 / float(np.median(dt[dt > 0]))
    np.savez_compressed(out, t=np.array(T), seg=np.array(SEG), P=np.array(P), Q=np.array(Q), fps=fps)
    with open(out.replace(".npz", "_events.csv"), "w", newline="") as fh:
        w = csv.writer(fh); w.writerow(["t0", "t1", "man", "kind"]); w.writerows(ev)
    print("LG4_OURS", out, len(T), "pictures, fps %.1f" % fps)


if __name__ == "__main__":
    main()
