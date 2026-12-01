"""layers_cut.py - LAYERS0 (S570): one man per picture, cut from the two-man frames we already have.

Owner S569: "sohow fighting games cope with distance ? what are we doing differently ?" -> ops/research/LAYERS_SCOPE_S569.md
(approved S570 with the Cascadeur + Animo purchase). Every frame with a part mask (MASK1: tools/pics2d_mask.gd, each pixel
the colour of the body part IN FRONT there) is split into two layers: the blue man's pixels and the red man's. Where one
man is in front of the other the mask already says whose pixel it is, so the man behind is cut exactly where the near man
covers him - no new render. The picture's anti-aliased edge (the mask has none) goes to the man whose part is 1 px away.

Each layer frame also records the man's FEET POINT: the mean x of his lowest leg pixels, in metres along the ring line
from the picture's centre (frames.json `camera` px_per_m, scaled to the web size). ring_ui.js (?layers=1) places each
layer at its man's spot and moves the spot by this track.

    python proto/twohands/tools/layers_cut.py [only=<prefix>,<prefix>...] [solo=<render_dir>,<render_dir>...]

FIGHT4PIC4 (S590): solo=<render_dir> - where a render made with tools/pics2d_anim.gd solo=1 holds <frame>_solo_<side>.png
for a frame, that man's layer is his OWN picture of the same frame (the other man not drawn), at the web size as
anim_web.py makes the frames: whole where the other man covered him in the take (a glove behind a head ended at the
wrist). The feet point still comes from the two-man mask. Frames with no solo picture are cut as before.

Writes proto/twohands/img/layers/<run>_<side>_<k>.webp and img/layers/frames.json (merged); prints LAYERS_CUT runs=<n>.
"""
from __future__ import annotations

import json
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageFilter

HERE = Path(__file__).resolve().parent
ANIM = HERE.parent / "img" / "anim"
OUT = HERE.parent / "img" / "layers"
## tools/pics2d_mask.gd PART, per corner: lead, rear, legs, torso, head
PART = {"blue": [(255, 0, 0), (0, 255, 0), (0, 0, 255), (255, 255, 0), (0, 128, 255)],
        "red": [(255, 0, 255), (0, 255, 255), (255, 128, 0), (128, 0, 255), (255, 0, 128)]}
LEGS = {"blue": (0, 0, 255), "red": (255, 128, 0)}


def side_masks(mask: Image.Image) -> dict:
    """{side: L image 255 where that man's part is in front}, from the palette mask."""
    rgb = mask.convert("RGBA")
    out = {}
    for side, cols in PART.items():
        px = rgb.load()
        m = Image.new("L", rgb.size, 0)
        mp = m.load()
        for y in range(rgb.height):
            for x in range(rgb.width):
                p = px[x, y]
                if p[3] >= 128 and p[:3] in cols:
                    mp[x, y] = 255
        out[side] = m
    return out


## LAYERCLEAN1 (S589): what the cut leaves of a man where the other man covered him in the take - a glove rim round the
## other man's head, a crescent of glove above it, a boot tip - is a SCRAP. On the page each man stands on his own spot
## (and a pair joins men from two takes), so the cover is gone and the scrap floats beside the men. A scrap is a THIN piece
## (gone under an opening by SCRAP_K px, SCRAP_MIN px or more) with at least SCRAP_EDGE of its edge on the other man, or a
## part DETACHED from the man's biggest part by more than SCRAP_GAP px. A thin piece goes when under SCRAP_THIN of the man's
## pixels (a frayed rim is never a whole part); a detached part only when under SCRAP_APART (a whole glove seen past the
## other man, its forearm hidden, is bigger and stays: taking it would leave the man without a glove).
SCRAP_A, SCRAP_K, SCRAP_MIN, SCRAP_EDGE, SCRAP_GAP, SCRAP_THIN, SCRAP_APART = 8, 11, 20, 0.35, 3, 0.03, 0.015


def scraps(alpha: np.ndarray, other: np.ndarray | None) -> tuple[np.ndarray, list]:
    """(kill mask, [(kind, px, removed)]) for one layer's alpha (H x W uint8) and the other man's mask (bool, or None when
    unknown: then only detached parts count). kill holds only the scraps under their cap (removed True)."""
    on = (alpha >= SCRAP_A).astype(np.uint8)
    body = max(1, int(on.sum()))
    kill = np.zeros(on.shape, bool)
    found = []
    if other is not None:
        op = cv2.morphologyEx(on, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (SCRAP_K, SCRAP_K)))
        thin = on & (1 - op)
        near = cv2.dilate(other.astype(np.uint8), np.ones((5, 5), np.uint8)).astype(bool)
        n, lab, st, _ = cv2.connectedComponentsWithStats(thin.astype(np.uint8), connectivity=8)
        for i in range(1, n):
            a = int(st[i, cv2.CC_STAT_AREA])
            if a < SCRAP_MIN:
                continue
            sel = (lab == i).astype(np.uint8)
            edge = sel.astype(bool) & ~cv2.erode(sel, np.ones((3, 3), np.uint8)).astype(bool)
            if (edge & near).sum() / max(1, edge.sum()) >= SCRAP_EDGE:
                go = a < SCRAP_THIN * body
                if go:
                    kill |= sel > 0
                found.append(("thin", a, go))
    rest = (on > 0) & ~kill
    n, lab, st, _ = cv2.connectedComponentsWithStats(rest.astype(np.uint8), connectivity=8)
    if n > 2:
        big = 1 + int(np.argmax(st[1:, cv2.CC_STAT_AREA]))
        dist = cv2.distanceTransform((lab != big).astype(np.uint8), cv2.DIST_L2, 5)
        for i in range(1, n):
            if i != big and float(dist[lab == i].min()) > SCRAP_GAP:
                a = int(st[i, cv2.CC_STAT_AREA])
                go = a < SCRAP_APART * body
                if go:
                    kill |= lab == i
                found.append(("apart", a, go))
    if kill.any():   # the faint fringe (alpha under SCRAP_A) touching a removed scrap goes with it
        grown = cv2.dilate(kill.astype(np.uint8), np.ones((3, 3), np.uint8)).astype(bool)
        kill |= grown & (alpha > 0) & (alpha < SCRAP_A)
    return kill, found


def clean(lay: Image.Image, other: np.ndarray | None) -> tuple[Image.Image, int, list]:
    """The layer with its small scraps transparent: (picture, pixels removed, scraps)."""
    rgba = np.array(lay.convert("RGBA"))
    kill, found = scraps(rgba[:, :, 3], other)
    if not kill.any():
        return lay, 0, found
    rgba[kill] = 0
    return Image.fromarray(rgba, "RGBA"), int(kill.sum()), found


def feet_x(mask: Image.Image, side: str) -> float | None:
    """The man's STANCE CENTRE (px): the middle of the span his feet cover on the floor. LAYERS1 (S572): it was the mean x
    of his lowest leg pixels, i.e. whichever foot stood nearer the camera (lower on the raised camera's picture) - a guard
    with the feet set differently read as the man 0.43 m further in (blue in every red cross, his body on the same spot),
    and the page drew him that far off. Now: for every column the lowest pixel of his legs; the FOOT columns are those
    whose lowest pixel is in the bottom 40% of his legs' height (the gap between the legs and the knees are not); the
    stance centre is the middle of the leftmost and rightmost foot column - both feet whatever their depth or overlap."""
    rgb = mask.convert("RGBA")
    px = rgb.load()
    col = {}
    hi = None
    for y in range(rgb.height):
        for x in range(rgb.width):
            p = px[x, y]
            if p[3] >= 128 and p[:3] == LEGS[side]:
                col[x] = y
                hi = y if hi is None else hi
    if not col:
        return None
    lo = max(col.values())
    feet = [x for x, y in col.items() if y >= lo - max(6, int((lo - hi) * 0.40))]
    return (min(feet) + max(feet)) / 2


def solo_layer(dirs: list, stem: str, side: str, pic: Image.Image) -> Image.Image | None:
    """FIGHT4PIC4: the man alone in this frame (pics2d_anim.gd solo=1), resized as anim_web.py resizes the frame; None if
    no solo render holds it. Checked against the two-man frame: where the mask says this man is in front the two pictures
    must match (SOLO_CHECK prints the mean difference there)."""
    for d in dirs:
        p = Path(d) / f"{stem}_solo_{side}.png"
        if p.exists():
            im = Image.open(p).convert("RGBA")
            return im.resize(pic.size, Image.LANCZOS)
    return None


def main() -> None:
    only, solo = [], []
    for a in sys.argv[1:]:
        if a.startswith("only="):
            only = [s for s in a[5:].split(",") if s]
        if a.startswith("solo="):
            solo = [s for s in a[5:].split(",") if s]
    doc = json.loads((ANIM / "frames.json").read_text(encoding="utf-8"))
    cam = doc.get("camera", {})
    web_k = 480 / float(cam.get("render_px", 768))
    ppm = float(cam.get("px_per_m", 243.887)) * web_k   # web px a metre along the ring line
    OUT.mkdir(parents=True, exist_ok=True)
    fj = OUT / "frames.json"
    have = json.loads(fj.read_text(encoding="utf-8")) if fj.exists() else {"runs": {}}
    have["camera"] = {"px_per_m": round(ppm, 3), "web_px": 480, "from": "img/anim/frames.json camera x 480/render_px"}
    n = 0
    for run, row in doc["runs"].items():
        if only and not any(run.startswith(p) for p in only):
            continue
        masks = row.get("masks") or []
        files = row.get("files") or []
        if not masks or len(masks) != len(files):
            continue
        rows = {"blue": {"files": [], "root": []}, "red": {"files": [], "root": []}}
        for k, (f, mf) in enumerate(zip(files, masks)):
            pic = Image.open(ANIM / f).convert("RGBA")
            mask = Image.open(ANIM / mf)
            sm = side_masks(mask)
            for side in ("blue", "red"):
                other = "red" if side == "blue" else "blue"
                keep = sm[side].filter(ImageFilter.MaxFilter(3))            # the AA edge one px out
                keep.paste(0, mask=sm[other])                               # never the other man's own pixels
                a = Image.composite(pic.getchannel("A"), Image.new("L", pic.size, 0), keep)
                lay = pic.copy()
                lay.putalpha(a)
                alone = solo_layer(solo, Path(f).stem, side, pic) if solo else None
                filled = 0
                if alone is not None:   # FIGHT4PIC4: today's cut kept; only where the OTHER man covered him (+2 px) his own picture fills in
                    sa, la = np.array(alone), np.array(lay)
                    cover = cv2.dilate((np.array(sm[other]) > 0).astype(np.uint8), np.ones((5, 5), np.uint8)).astype(bool)
                    fill = cover & (sa[:, :, 3] > la[:, :, 3])
                    la[fill] = sa[fill]
                    filled = int(fill.sum())
                    front = cv2.erode((np.array(sm[side]) > 0).astype(np.uint8), np.ones((5, 5), np.uint8)).astype(bool)
                    d = np.abs(sa[:, :, :3].astype(np.int16) - np.array(pic)[:, :, :3].astype(np.int16))[front]
                    print(f"SOLO_FILL {run} {side} {k}: +{filled} px where the other man covered him; solo v take {float(d.mean()) if d.size else 0.0:.2f} on {int(front.sum())} px")
                    lay = Image.fromarray(la, "RGBA")
                lay, gone, _ = clean(lay, None if filled else np.array(sm[other]) > 0)     # LAYERCLEAN1: no scraps beside the man (a filled man has no rim left)
                if gone:
                    print(f"LAYERS_CUT {run} {side} {k}: {gone} px of scraps removed")
                name = f"{run}_{side}_{k}.webp"
                lay.save(OUT / name, "WEBP", quality=88, method=4)
                fx = feet_x(mask, side)
                rows[side]["files"].append(name)
                rows[side]["root"].append(None if fx is None else round((fx - pic.width / 2) / ppm, 4))
        for side in ("blue", "red"):
            r = dict(rows[side])
            r.update({"of": run, "side": side, "offs": row.get("offs"), "contact": row.get("contact", -1), "range": row.get("range")})
            have["runs"][f"{run}_{side}"] = r
        n += 1
        print(f"LAYERS_CUT {run}: {len(files)} frames, blue feet {rows['blue']['root'][0]} m, red feet {rows['red']['root'][0]} m")
    fj.write_text(json.dumps(have, indent=1), encoding="utf-8")
    print(f"LAYERS_CUT runs={n} -> {OUT}")


if __name__ == "__main__":
    main()
