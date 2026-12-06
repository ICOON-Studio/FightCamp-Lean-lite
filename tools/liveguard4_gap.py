"""liveguard4_gap.py - LIVEGUARD4 (S602): do the two men touch while they wait? Per picture of a run, the two men's OWN solo
pictures (same camera): the pixels both cover (overlap, px at 480-page units) and the smallest gap between them in the
head / glove band (top 45 % of the taller man), columns. A leaned pair at Mid can close the forearm of room real men keep.

    python tools/liveguard4_gap.py <render_dir> <run> [<render_dir> <run> ...]
"""
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image


def alpha(p):
    return np.asarray(Image.open(p).convert("RGBA"))[:, :, 3] > 24


def main():
    a = sys.argv[1:]
    for d, run in zip(a[0::2], a[1::2]):
        files = json.loads((Path(d) / "frames.json").read_text())["runs"][run]["files"]
        ov, gaps = [], []
        for f in files:
            r = alpha(Path(d) / f.replace(".png", "_solo_red.png")); b = alpha(Path(d) / f.replace(".png", "_solo_blue.png"))
            k = 480.0 / r.shape[1]
            ov.append((r & b).sum() * k * k)
            ys = np.nonzero(r | b)[0]; top, bot = ys.min(), ys.max(); band = slice(top, int(top + 0.45 * (bot - top)))
            rc = np.nonzero(r[band].any(0))[0]; bc = np.nonzero(b[band].any(0))[0]
            # red stands to the right in the render (the page flips): the gap is red's leftmost minus blue's rightmost
            gaps.append((rc.min() - bc.max()) * k if len(rc) and len(bc) else 0.0)
        ov, gaps = np.array(ov), np.array(gaps)
        print("LG4_GAP %s %s pictures %d touching %.0f%% overlap px median %.0f max %.0f | head-glove band gap px p10/50/90 %.1f/%.1f/%.1f" % (
            Path(d).name, run, len(files), 100 * (ov > 0).mean(), np.median(ov), ov.max(), *np.percentile(gaps, [10, 50, 90])))


if __name__ == "__main__":
    main()
