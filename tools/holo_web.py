# HOLOFIX1 (S597, owner: "fix the holo everywhere show me our holo first"): the web pages' copy of OUR holo - the bought ecorche
# muscle figure baked by tools/bake_holo_figure.py (assets/ui/body/holo_m.png / holo_f.png + part masks + anchors). Writes, for
# CSS mask-image (proto/twohands/f4_holo.js):
#   proto/twohands/img/holo/holo_m.webp, holo_f.webp      the picture, 300 px tall, transparent
#   proto/twohands/img/holo/<sex>_<part>.png              one mask a part (white, alpha = the picture's alpha inside the part)
# Parts: head, body (ribs + core), arms (shoulders + arms), legs; the card zones inside them: chin, templeL, templeR, topR (head),
# gut, ribsL, ribsR (body). The SAME rules (fractions of the picture) are in scripts/ui/fight4/holo_part.gdshader - keep both.
#   python tools/holo_web.py
import json
import os

import numpy as np
from PIL import Image

SRC = "assets/ui/body/holo_"
OUT = "proto/twohands/img/holo/"
H = 300
NECK_Y = 0.175      # above it, the mask's 0 = the head (bake_holo_figure: "each opaque pixel below the neck goes to a stroke")
LEVEL = {"body": [1], "arms": [2, 3, 4, 5], "legs": [6]}   # BodyFigure.MASK_KEYS: core, l/r shoulder, l/r arm, legs (index * 32)
ZONE_Y = 0.3        # chin: below head cy + 0.3 ry; topR: above cy - 0.3 ry
GUT_X = 0.065       # gut: the body within 0.065 of the middle
RIB_X = 0.03        # ribsL / ribsR: the body more than 0.03 off the middle (L = the viewer's left)


def parts(sex: str) -> dict:
    pic = Image.open(SRC + sex + ".png").convert("RGBA")
    m = np.asarray(Image.open(SRC + sex + "_mask.png").convert("L")) // 32
    a = np.asarray(pic)[..., 3]
    hh, ww = m.shape
    y, x = np.mgrid[0:hh, 0:ww]
    fy, fx = (y + 0.5) / hh, (x + 0.5) / ww
    cx, cy, _rx, ry = json.load(open(SRC + sex + ".json"))["head"]
    on = a > 0
    head = on & (m == 0) & (fy < NECK_Y)
    out = {"head": head}
    for k, lv in LEVEL.items():
        out[k] = on & np.isin(m, lv) & (fy >= NECK_Y * 0.9)
    body = out["body"]
    out.update({"chin": head & (fy > cy + ZONE_Y * ry), "topR": head & (fy < cy - ZONE_Y * ry),
                "templeL": head & (fx < cx), "templeR": head & (fx >= cx),
                "gut": body & (abs(fx - 0.5) < GUT_X), "ribsL": body & (fx < 0.5 - RIB_X), "ribsR": body & (fx > 0.5 + RIB_X)})
    return pic, a, out


def main() -> None:
    os.makedirs(OUT, exist_ok=True)
    for sex in ("m", "f"):
        pic, a, ps = parts(sex)
        w = round(pic.width * H / pic.height)
        pic.resize((w, H), Image.LANCZOS).save(OUT + "holo_" + sex + ".webp", "WEBP", quality=88, method=6)
        for k, sel in ps.items():
            al = np.where(sel, a, 0).astype(np.uint8)
            m = Image.fromarray(np.dstack([np.full_like(al, 255), al]), "LA").resize((w, H), Image.LANCZOS)
            m.save(OUT + sex + "_" + k + ".png", optimize=True)
        print(sex, w, "x", H, {k: int(v.sum()) for k, v in ps.items()})


if __name__ == "__main__":
    main()
