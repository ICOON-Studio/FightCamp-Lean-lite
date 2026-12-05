"""liveguard_sheet.py - LIVEGUARD1 phase A (S600, ops/research/TASK_LIVEGUARD1.md): contact sheets and numbers for the guard loops.

For every guard-loop run of a render dir (tools/liveguard_loops.gd, solo=1): one sheet with EVERY frame, both men, flipped
the way the page and the .exe show them (Fight4Ring flips each picture: blue on the left), cropped to the men, the frame
number on each cell, and the loop's seam (last -> first) drawn again at the end of the row. Numbers per man, read on his
OWN solo picture and given in 480-px page units: drift = how far his lowest drawn row moves over the loop (bar 3 px),
step = the biggest move of his middle (x) / head top (y) between two pictures in the loop, seam = the same move from the
last picture back to the first (it should be no bigger than an ordinary step).

    python tools/liveguard_sheet.py <sheet_dir> <render_dir> [<render_dir> ...]
Prints LG_SHEET <run> <man> drift=.. step=.. seam=.. and writes <sheet_dir>/<run>.jpg (under 300 KB).
"""
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw

U = 480.0


def alpha(p):
    return np.asarray(Image.open(p).convert("RGBA"))[:, :, 3] > 24


def measure(a):
    ys, xs = np.nonzero(a)
    if len(xs) == 0:
        return None
    return {"bottom": float(ys.max()), "top": float(ys.min()), "mid": float(xs.mean())}


def numbers(d, files):
    out = {}
    for side in ("red", "blue"):
        ms = [measure(alpha(d / f.replace(".png", "_solo_%s.png" % side))) for f in files]
        px = None
        k = U / float(Image.open(d / files[0]).size[0])
        bot = [m["bottom"] * k for m in ms]
        mid = [m["mid"] * k for m in ms]
        top = [m["top"] * k for m in ms]
        steps = [max(abs(mid[i + 1] - mid[i]), abs(top[i + 1] - top[i]), abs(bot[i + 1] - bot[i])) for i in range(len(ms) - 1)]
        seam = max(abs(mid[0] - mid[-1]), abs(top[0] - top[-1]), abs(bot[0] - bot[-1]))
        out[side] = {"drift": max(bot) - min(bot), "step": max(steps) if steps else 0.0, "seam": seam,
                     "mid_range": max(mid) - min(mid), "head_range": max(top) - min(top)}
    return out


def sheet(d, run, files, nums, out_dir):
    ims = [Image.open(d / f).convert("RGBA") for f in files]
    box = None
    for im in ims:
        b = im.getbbox()
        if b:
            box = b if box is None else (min(box[0], b[0]), min(box[1], b[1]), max(box[2], b[2]), max(box[3], b[3]))
    pad = 12
    box = (max(box[0] - pad, 0), max(box[1] - pad, 0), min(box[2] + pad, ims[0].size[0]), min(box[3] + pad, ims[0].size[1]))
    cells = [im.crop(box).transpose(Image.FLIP_LEFT_RIGHT) for im in ims] + [ims[0].crop(box).transpose(Image.FLIP_LEFT_RIGHT)]
    w, h = cells[0].size
    sc = min(1.0, 300.0 / h)
    w2, h2 = int(w * sc), int(h * sc)
    cols = min(len(cells), 7)
    rows = (len(cells) + cols - 1) // cols
    head = 46
    S = Image.new("RGB", (cols * w2, rows * (h2 + 18) + head), (58, 62, 70))
    dr = ImageDraw.Draw(S)
    t = "%s  (flipped as the page shows it; last cell = frame 0 again, the seam)" % run
    dr.text((6, 4), t, fill=(255, 255, 255))
    dr.text((6, 22), "  ".join("%s: drift %.1f px, step %.1f, seam %.1f" % (s, n["drift"], n["step"], n["seam"]) for s, n in nums.items()), fill=(255, 230, 150))
    for i, c in enumerate(cells):
        x = (i % cols) * w2
        y = head + (i // cols) * (h2 + 18)
        bg = Image.new("RGBA", c.size, (96, 104, 118, 255))
        bg.alpha_composite(c)
        S.paste(bg.convert("RGB").resize((w2, h2), Image.LANCZOS), (x, y))
        dr.text((x + 4, y + h2 + 2), "seam -> 0" if i == len(cells) - 1 else str(i), fill=(255, 255, 255))
    out = out_dir / (run + ".jpg")
    q = 85
    while True:
        S.save(out, quality=q)
        if out.stat().st_size < 300_000 or q <= 40:
            break
        q -= 8
    return out


def main():
    out_dir = Path(sys.argv[1])
    out_dir.mkdir(parents=True, exist_ok=True)
    for dd in sys.argv[2:]:
        d = Path(dd)
        doc = json.loads((d / "frames.json").read_text())
        for run, row in doc["runs"].items():
            files = row["files"]
            nums = numbers(d, files)
            for s, n in nums.items():
                print("LG_SHEET %s %s drift=%.1f step=%.1f seam=%.1f mid_range=%.1f head_range=%.1f" % (run, s, n["drift"], n["step"], n["seam"], n["mid_range"], n["head_range"]))
            p = sheet(d, run, files, nums, out_dir)
            print("LG_SHEET_FILE %s %d KB" % (p, p.stat().st_size // 1024))


if __name__ == "__main__":
    main()
