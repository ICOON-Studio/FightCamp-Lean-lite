"""feetfix1_sheet.py - FEETFIX1 (S610): the worst 20 pictures of the waiting set on main (tools/feetfix1_table.py --worst), each
shown BEFORE (origin/main's shipped MMA picture) | AFTER (this branch's, the same name), cropped to that man's legs and feet.

    python tools/feetfix1_sheet.py <worst.txt (csv rows; .txt so Godot does not import it as a translation)> <out.jpg> [ref=origin/main]
Picture names: lg_chain6b_<k> -> the page's wait_lg_<k>, lg_chain6b_r2_<k> -> wait_lg_r2_<k> (two men: red left, blue right),
life_<move>_<k> -> assets/fight4/men_mma/life/life_<move>_<man>_<k>.webp (one man).
"""
import csv
import io
import re
import subprocess
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
PAGE = "proto/mmaduel/web/img/men_mma/anim/"
LIFE = "assets/fight4/men_mma/life/"


def path_of(pic: str, man: str) -> tuple[str, bool]:
    m = re.match(r"lg_chain6b(_r2)?_(\d+)$", pic)
    if m:
        return PAGE + "wait_lg%s_%s.webp" % (m.group(1) or "", m.group(2)), True
    m = re.match(r"(life_.+)_(\d+)$", pic)
    return LIFE + "%s_%s_%s.webp" % (m.group(1), man, m.group(2)), False


def load(rel: str, ref: str | None) -> Image.Image:
    if ref:
        data = subprocess.run(["git", "show", "%s:%s" % (ref, rel)], cwd=ROOT, capture_output=True).stdout
        return Image.open(io.BytesIO(data)).convert("RGBA")
    return Image.open(ROOT / rel).convert("RGBA")


def legs(im: Image.Image, man: str, two: bool) -> Image.Image:
    a = np.asarray(im)[:, :, 3] > 40
    if two:   # the man's half: red stands left, blue right
        half = im.width // 2
        a[:, half:] = False if man == "red" else a[:, half:]
        a[:, :half] = False if man == "blue" else a[:, :half]
    ys, xs = np.nonzero(a)
    y1, y0 = ys.max() + 8, ys.max() - int(0.42 * (ys.max() - ys.min()))
    x0, x1 = max(0, xs.min() - 10), min(im.width, xs.max() + 10)
    bg = Image.new("RGBA", im.size, (52, 56, 64, 255))
    bg.alpha_composite(im)
    return bg.crop((x0, y0, x1, y1)).convert("RGB")


def main() -> None:
    rows = list(csv.DictReader(open(sys.argv[1], encoding="utf-8")))
    out = sys.argv[2]
    ref = next((a[4:] for a in sys.argv if a.startswith("ref=")), "origin/main")
    tiles = []
    for r in rows:
        rel, two = path_of(r["picture"], r["man"])
        b = legs(load(rel, ref), r["man"], two)
        a = legs(load(rel, None), r["man"], two)
        h = 220
        b = b.resize((max(1, round(b.width * h / b.height)), h))
        a = a.resize((max(1, round(a.width * h / a.height)), h))
        t = Image.new("RGB", (b.width + a.width + 6, h + 34), (20, 20, 20))
        t.paste(b, (0, 34))
        t.paste(a, (b.width + 6, 34))
        d = ImageDraw.Draw(t)
        d.text((4, 3), "%s %s %s foot" % (r["picture"], r["man"], r["foot"]), fill=(255, 255, 255))
        d.text((4, 18), "BEFORE pf %s sole %s" % (r["pf"], r.get("sole", "?")), fill=(255, 140, 140))
        d.text((b.width + 10, 18), "AFTER", fill=(140, 255, 140))
        tiles.append(t)
    cols = 4
    W = max(t.width for t in tiles)
    H = max(t.height for t in tiles)
    S = Image.new("RGB", (cols * (W + 6), ((len(tiles) + cols - 1) // cols) * (H + 6)), (10, 10, 10))
    for i, t in enumerate(tiles):
        S.paste(t, ((i % cols) * (W + 6), (i // cols) * (H + 6)))
    S.save(out, quality=88)
    print("FEETFIX1_SHEET", out, len(tiles))


if __name__ == "__main__":
    main()
