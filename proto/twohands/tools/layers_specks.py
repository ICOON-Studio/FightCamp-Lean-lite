"""layers_specks.py - LAYERCLEAN1 (S589): find (and clean) the scraps a one-man layer picture carries beside the man.

A layer (img/layers/<run>_<side>_<k>.webp, cut by layers_cut.py) should hold ONE man. Where the other man covered him in
the take, the cut leaves pieces of him: a part DETACHED from his body (a boot tip, a bit of glove), or a THIN rim of a
glove round the other man's head. On the page each man stands on his own spot (and a pair joins men from two takes),
so the cover is gone and the piece floats beside the men as a frayed sliver. The measure (layers_cut.scraps): connected
parts of the non-transparent pixels (alpha >= 8, 8-connected); a part more than 3 px from the biggest one is a scrap; a
piece that an 11 px opening removes, of 20 px or more, with 35% or more of its edge on the other man's pixels in the
frame's part mask (img/anim, the layer's run 'of' and frame k) is a scrap. A glove apart from the body in a long punch
is joined by the arm and is not one.

    python proto/twohands/tools/layers_specks.py [only=<prefix>,...] [clean]

Prints LAYERS_SPECKS pictures=<n> with_specks=<n> removable=<n> kept=<n>, then one line per picture (each scrap as
thin|apart<px>, '+' = under its cap, '=' = kept: a thin piece goes under 3% of the man's pixels, a detached part under
1.5%; a whole glove seen past the other man is bigger and stays). With clean: the removable scraps are made transparent
in place (same name, same size, same frames.json row). Prints LAYERS_CLEAN changed=<n> pixels=<n>.
"""
from __future__ import annotations

import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from layers_cut import ANIM, OUT as LAYERS, PART, clean, scraps  # noqa: E402


def other_mask(mask_path: Path, side: str) -> np.ndarray:
    m = np.array(Image.open(mask_path).convert("RGBA"))
    other = "red" if side == "blue" else "blue"
    om = np.zeros(m.shape[:2], bool)
    for c in PART[other]:
        om |= (m[:, :, 0] == c[0]) & (m[:, :, 1] == c[1]) & (m[:, :, 2] == c[2]) & (m[:, :, 3] >= 128)
    return om


def main() -> None:
    only = [s for a in sys.argv[1:] if a.startswith("only=") for s in a[5:].split(",") if s]
    do_clean = "clean" in sys.argv[1:]
    lj = json.loads((LAYERS / "frames.json").read_text(encoding="utf-8"))
    aj = json.loads((ANIM / "frames.json").read_text(encoding="utf-8"))
    where = {}   # file -> (mask path or None, side)
    for row in lj["runs"].values():
        if not isinstance(row, dict) or "files" not in row:
            continue
        masks = (aj["runs"].get(row.get("of")) or {}).get("masks") or []
        for k, f in enumerate(row["files"]):
            where[f] = (ANIM / masks[k] if k < len(masks) else None, row.get("side"))
    files = sorted(p for p in LAYERS.glob("*.webp") if not only or any(p.name.startswith(s) for s in only))
    hits, kept, changed, removed = [], 0, 0, 0
    for p in files:
        mp, side = where.get(p.name, (None, None))
        om = other_mask(mp, side) if mp is not None and mp.exists() and side in PART else None
        im = Image.open(p)
        im.load()
        alpha = np.array(im.convert("RGBA"))[:, :, 3]
        if om is not None and om.shape != alpha.shape:
            om = None
        _, found = scraps(alpha, om)
        if not found:
            continue
        body = int((alpha >= 8).sum())
        go = sum(a for _, a, g in found if g)
        hits.append((p.name, found, go, go / max(1, body)))
        kept += sum(1 for *_, g in found if not g)
        if do_clean and go:
            new, gone, _ = clean(im, om)
            new.save(p, "WEBP", quality=88, method=4)
            changed += 1
            removed += gone
            print(f"CLEANED {p.name}: {gone} px")
    rem = sum(1 for h in hits if h[2])
    print(f"LAYERS_SPECKS pictures={len(files)} with_specks={len(hits)} removable={rem} kept_parts={kept}")
    for name, found, go, share in hits:
        kinds = ",".join(f"{k}{a}{'+' if g else '='}" for k, a, g in found)
        print(f"  {name}  removable_px={go}  share={share:.2%}  {kinds}")
    if do_clean:
        print(f"LAYERS_CLEAN changed={changed} pixels={removed}")


if __name__ == "__main__":
    main()
