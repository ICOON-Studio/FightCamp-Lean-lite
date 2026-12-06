"""liveguard5_boots.py - LIVEGUARD5 (S602): are the boots HELD between steps? Read on the pictures as the film shows them.

The waiting men now step (docs/LIVEGUARD5_RESULT.md). A boot that is down must stay where it is until it lifts (RINGMOVE1's trap:
a body carried under planted boots drags them). Per man, on his OWN solo pictures of a run (480-px page units, as
liveguard_join.py): the boots are the two column groups of his silhouette in its lowest BAND share; each boot's sole = its
lowest drawn row and the middle of its lowest SOLE_PX rows. Between two pictures a boot is DOWN when its sole is within
DOWN_PX of the man's lowest row in both and moved up or down by under DOWN_PX; its SLIDE is how far the sole moved sideways.
A boot that LIFTS (sole up by LIFT_PX or more off the man's lowest row) is a step. Pictures where the boots overlap (one group)
are skipped and counted.

    python tools/liveguard5_boots.py <render_dir> <run> [<render_dir> <run> ...]
Prints LG5_BOOTS <run> <side> pairs=<n> down=<n> slide p50/p95/max=<px> over3=<n> lifts=<n> joined=<n>
"""
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image

BAND = 0.14
SOLE_PX = 3      # render px
DOWN_PX = 1.5    # page px
LIFT_PX = 4.0    # page px
SLIDE_BAR = 3.0  # page px


def boots_of(p):
    a = np.asarray(Image.open(p).convert("RGBA"))[:, :, 3] > 24
    k = 480.0 / a.shape[1]
    ys, xs = np.nonzero(a)
    if len(ys) == 0:
        return None
    top, bot = ys.min(), ys.max()
    band = a[int(bot - BAND * (bot - top)):bot + 1]
    cols = np.nonzero(band.any(axis=0))[0]
    if len(cols) == 0:
        return None
    groups, cur = [], [cols[0]]
    for c in cols[1:]:
        if c - cur[-1] > 3:
            groups.append(cur); cur = [c]
        else:
            cur.append(c)
    groups.append(cur)
    groups = sorted(sorted(groups, key=len, reverse=True)[:2], key=lambda g: g[0])
    out = []
    for g in groups:
        sub = a[:, g[0]:g[-1] + 1]
        rows = np.nonzero(sub[int(bot - BAND * (bot - top)):].any(axis=1))[0] + int(bot - BAND * (bot - top))
        sole = rows.max()
        sy, sx = np.nonzero(sub[sole - SOLE_PX:sole + 1])
        out.append({"x": (g[0] + sx.mean()) * k, "y": sole * k, "w": len(g) * k})
    return {"bot": bot * k, "boots": out}


def run(d, name):
    row = json.loads((Path(d) / "frames.json").read_text())["runs"][name]
    for side in ("red", "blue"):
        B = [boots_of(Path(d) / f.replace(".png", "_solo_%s.png" % side)) for f in row["files"]]
        slides, lifts, joined, pairs = [], 0, 0, 0
        for a, b in zip(B, B[1:]):
            pairs += 1
            if a is None or b is None or len(a["boots"]) < 2 or len(b["boots"]) < 2:
                joined += 1
                continue
            for i in range(2):
                ba, bb = a["boots"][i], b["boots"][i]
                down_a = a["bot"] - ba["y"] < DOWN_PX
                down_b = b["bot"] - bb["y"] < DOWN_PX
                if down_a and down_b and abs(bb["y"] - ba["y"]) < DOWN_PX:
                    slides.append(abs(bb["x"] - ba["x"]))
                if down_a and b["bot"] - bb["y"] >= LIFT_PX:
                    lifts += 1
        s = np.array(slides) if slides else np.zeros(1)
        print("LG5_BOOTS %s %s pairs=%d down=%d slide p50/p95/max=%.1f/%.1f/%.1f px over%.0f=%d lifts=%d joined=%d" % (
            name, side, pairs, len(slides), np.median(s), np.percentile(s, 95), s.max(), SLIDE_BAR, int((s > SLIDE_BAR).sum()), lifts, joined))


def main():
    a = sys.argv[1:]
    for i in range(0, len(a), 2):
        run(a[i], a[i + 1])


if __name__ == "__main__":
    main()
