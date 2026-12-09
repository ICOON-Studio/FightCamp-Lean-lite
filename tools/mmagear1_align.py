"""mmagear1_align.py - MMAGEAR1 stage 2 (S608): the page's men re-dressed in the MMA kit, frame for frame where they stand.

Owner S608: "if it is mma fight do not use the boxing gear , make mma gloves"; Q-441: "different colour gloves for each fighter".
The shipped men's runs (proto/twohands/img/anim + img/layers) went through picture-space passes after their render (GROUNDLOCK1's
foot lock, EXCHFLOW's heads fix, SHARPMEN1's match gate), and every table the page reads (frames.json, front.json, the roots,
the feet, the contacts) follows those shifts. So a re-render is not shipped as drawn: each man of each new frame (rendered by
the run's own tool with gear=mma, layers=1) is moved onto where the shipped frame has him, by his TORSO and HEAD (the parts the
kit does not change), searched over whole-pixel shifts. A frame ships only if, after the shift, both men's torso + head overlap
the shipped ones (IoU >= IOU_MIN): the same take, the same pose. A run ships whole or not at all.

    python tools/mmagear1_align.py <render_dir> <out_dir> [only=<run>,<run>...] [min=<iou>] [--dry]

Reads <render_dir>/<run>_<k>.png + _mask.png (1024, tools/pics2d_anim.gd layers=1 px=1024 gear=mma). Writes into <out_dir>:
anim/<run>_<k>.webp (1024, both men), anim/<run>_<k>_mask.png (480 palette, as anim_web.py), layers/<run>_<side>_<k>.webp
(1024, one man), and appends one JSON line a run to <out_dir>/align_log.jsonl: {run, ok, worst_iou, frames, shifts}.
The names, counts and tables are the shipped ones (the page swaps the folder, no table changes).
"""
from __future__ import annotations

import json
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
SHIP = ROOT / "proto" / "twohands" / "img"
WEB_PX = 480
IOU_MIN = 0.80
ARM_GROW = 4           # px at 480 round the shipped arms + gloves
SEARCH = 14            # px at 480 each way around the centroid guess
DEBUG = False
FIXED = False          # fixed=1: the render as drawn, no shift (a run whose puncher's take changed throws the search off)
SLIDE = False
FORCE: dict = {}
SLIDE_X = 40           # px at 480: slide=1, the most a man slides along the floor to his shipped spot
PER_MAN_CAP = 8        # px at 480: the most a man is moved off the whole frame's shift (the old falls' pass: up to ~8)
DEBUG_DIR = Path(".")
TOL_PX = 3             # MMAGEAR1C, the no-mask runs: a part this near (px at 480) its shipped place is in place
## tools/pics2d_mask.gd PART per corner: lead, rear, legs, torso, head; anim_web.py's palette index = 1 + its place in MASK_RGB
MASK_RGB = [(255, 0, 0), (0, 255, 0), (0, 0, 255), (255, 255, 0), (255, 0, 255), (0, 255, 255), (255, 128, 0), (128, 0, 255),
            (0, 128, 255), (255, 0, 128)]
IDX = {"blue": {"lead": 1, "rear": 2, "legs": 3, "torso": 4, "head": 9}, "red": {"lead": 5, "rear": 6, "legs": 7, "torso": 8, "head": 10}}
SIDES = ("blue", "red")


def snap(mask_png: Path) -> np.ndarray:
    """A 1024 RGBA part mask -> palette indices (0 clear), full size."""
    im = np.asarray(Image.open(mask_png).convert("RGBA")).astype(np.int32)
    rgb, a = im[:, :, :3], im[:, :, 3]
    pal = np.array(MASK_RGB)
    d = ((rgb[:, :, None, :] - pal[None, None, :, :]) ** 2).sum(-1)
    idx = d.argmin(-1) + 1
    idx[a < 128] = 0
    return idx.astype(np.uint8)


def down(idx: np.ndarray) -> np.ndarray:
    """To the page's mask size: WEB_PX high, the width in the picture's own proportion (the knockdowns are twice as wide)."""
    h, w = idx.shape[:2]
    return np.asarray(Image.fromarray(idx).resize((round(w * WEB_PX / h), WEB_PX), Image.NEAREST))


def core(idx: np.ndarray, side: str) -> np.ndarray:
    return (idx == IDX[side]["torso"]) | (idx == IDX[side]["head"])


def arms(idx: np.ndarray) -> np.ndarray:
    """Every arm pixel of both men (the gloves are on them), grown by ARM_GROW: what the kit changes in the picture. The
    shipped boxing glove hid a face or a chest the small MMA glove shows, so those pixels say nothing about the pose."""
    a = np.isin(idx, [IDX[s][p] for s in SIDES for p in ("lead", "rear")]).astype(np.uint8)
    return cv2.dilate(a, np.ones((2 * ARM_GROW + 1, 2 * ARM_GROW + 1), np.uint8)) > 0


def best_shift(new: np.ndarray, old: np.ndarray, ignore: np.ndarray | None = None, guess: tuple[int, int] | None = None) -> tuple[int, int, float]:
    """The whole-pixel (dx, dy) at 480 that lays `new` best on `old`, and the IoU there (pixels under `ignore`, in the old
    frame, counted by neither)."""
    if ignore is not None:
        old = old & ~ignore
    if not new.any() or not old.any():
        return 0, 0, 0.0
    cy0, cx0 = [float(v.mean()) for v in np.nonzero(old)]
    cy1, cx1 = [float(v.mean()) for v in np.nonzero(new)]
    gx, gy = (int(round(cx0 - cx1)), int(round(cy0 - cy1))) if guess is None else guess   # MMAGEAR1C: a guess from the whole frame
    best = (gx, gy, -1.0)
    ys, xs = np.nonzero(new)
    old_n = old.sum()
    for dy in range(gy - SEARCH, gy + SEARCH + 1):
        for dx in range(gx - SEARCH, gx + SEARCH + 1):
            y2, x2 = ys + dy, xs + dx
            ok = (y2 >= 0) & (y2 < old.shape[0]) & (x2 >= 0) & (x2 < old.shape[1])
            y2, x2 = y2[ok], x2[ok]
            n_new = len(y2)
            if ignore is not None:
                keep = ~ignore[y2, x2]
                y2, x2 = y2[keep], x2[keep]
                n_new = len(y2)
            inter = old[y2, x2].sum()
            iou = inter / float(max(1, n_new + old_n - inter))
            if iou > best[2]:
                best = (dx, dy, iou)
    return best


def shift_img(a: np.ndarray, dx: int, dy: int) -> np.ndarray:
    out = np.zeros_like(a)
    h, w = a.shape[:2]
    ys, yd = (slice(0, h - dy), slice(dy, h)) if dy >= 0 else (slice(-dy, h), slice(0, h + dy))
    xs, xd = (slice(0, w - dx), slice(dx, w)) if dx >= 0 else (slice(-dx, w), slice(0, w + dx))
    out[yd, xd] = a[ys, xs]
    return out


def owner(idx_full: np.ndarray) -> np.ndarray:
    """Per pixel the man nearest by mask (0 blue, 1 red): the picture's anti-aliased edge goes to the man 1 px away."""
    blue = np.isin(idx_full, list(IDX["blue"].values()))
    red = np.isin(idx_full, list(IDX["red"].values()))
    db = cv2.distanceTransform((~blue).astype(np.uint8), cv2.DIST_L2, 3) if blue.any() else np.full(idx_full.shape, 1e9)
    dr = cv2.distanceTransform((~red).astype(np.uint8), cv2.DIST_L2, 3) if red.any() else np.full(idx_full.shape, 1e9)
    return (dr < db).astype(np.uint8)


def frame(render: Path, run: str, k: int, ship_mask: Path):
    pic = np.asarray(Image.open(render / f"{run}_{k}.png").convert("RGBA"))
    idx = snap(render / f"{run}_{k}_mask.png")
    s = pic.shape[0] / WEB_PX
    new480 = down(idx)
    old480 = np.asarray(Image.open(ship_mask))
    own = owner(idx)
    ign = arms(old480)
    layers, shifts, ious, masks = {}, {}, {}, {}
    for si, side in enumerate(SIDES):
        dx, dy, iou = best_shift(core(new480, side), core(old480, side), ign)
        ious[side] = iou
        shifts[side] = (dx, dy)
        fx, fy = int(round(dx * s)), int(round(dy * s))
        mine = (own == si) & (pic[:, :, 3] > 0)
        lay = pic.copy()
        lay[~mine] = 0
        layers[side] = shift_img(lay, fx, fy)
        m480 = new480.copy()
        m480[~np.isin(m480, list(IDX[side].values()))] = 0
        masks[side] = shift_img(m480, dx, dy)
    # Both men again: the one whose shifted mask owns a pixel is drawn over it.
    both = Image.fromarray(layers["red"])
    blue_im = Image.fromarray(layers["blue"])
    both.alpha_composite(blue_im)
    red_front = np.asarray(Image.fromarray(masks["red"]).resize(pic.shape[1::-1], Image.NEAREST)) > 0
    arr = np.asarray(both).copy()
    rl = layers["red"]
    arr[red_front & (rl[:, :, 3] > 0)] = rl[red_front & (rl[:, :, 3] > 0)]
    mask = np.where(masks["blue"] > 0, masks["blue"], 0).astype(np.uint8)
    rm = masks["red"] > 0
    blue_front = masks["blue"] > 0
    mask[rm & ~blue_front] = masks["red"][rm & ~blue_front]
    # where both claim a pixel, the new frame's own order decides (who was in front at render)
    both_claim = rm & blue_front
    if both_claim.any():
        mask[both_claim] = masks["red"][both_claim]   # rare (a shift of a pixel or two): the red mask's claim was drawn last
    return Image.fromarray(arr), {k2: Image.fromarray(v) for k2, v in layers.items()}, mask, ious, shifts


def frame_nomask(render: Path, run: str, k: int, ship_pic: Path):
    """MMAGEAR1C: a shipped run with no part masks (the older Long knockdowns, the Long head moves, two one-offs). The render is
    scaled to the shipped size; the shipped silhouette is split between the two men (each pixel to the man of the render
    nearest it, after one shift for both), then each man is moved onto his own part, as frame() does with the masks. Read
    without the new arms (gloves on) and a ring round them: the shipped boxing gloves cover more than the MMA glove.
    The gate is the worse man's IoU. Returns (picture, iou, [(dx, dy) blue, red]) or None if the proportions differ."""
    old_im = Image.open(ship_pic).convert("RGBA")
    W, H = old_im.size
    pic = Image.open(render / f"{run}_{k}.png").convert("RGBA")
    if abs(pic.size[0] / pic.size[1] - W / H) > 0.01:
        return None
    small = np.asarray(pic.resize((W, H), Image.LANCZOS))
    idx = np.asarray(Image.fromarray(snap(render / f"{run}_{k}_mask.png")).resize((W, H), Image.NEAREST))
    sc = H / WEB_PX
    grow = max(1, round(ARM_GROW * 3 * sc))
    kern = np.ones((2 * grow + 1, 2 * grow + 1), np.uint8)
    arms_new = cv2.dilate(np.isin(idx, [IDX[s][p] for s in SIDES for p in ("lead", "rear")]).astype(np.uint8), kern) > 0
    alpha = small[:, :, 3] > 128
    orgb = np.asarray(old_im).astype(int)
    old = orgb[:, :, 3] > 128
    # the shipped boxing gloves and cuffs, by colour (no part mask to say where the arms are): saturated red / blue or
    # white, grown a little; above a man's waist only gloves are that colour (the trunks are cut off below)
    r_, g_, b_ = orgb[:, :, 0], orgb[:, :, 1], orgb[:, :, 2]
    mx, mn = orgb[:, :, :3].max(-1), orgb[:, :, :3].min(-1)
    sat = (mx - mn) > 0.45 * np.maximum(mx, 1)
    glove = old & (((g_ < 0.35 * r_) & (b_ < 0.4 * r_) & (r_ > 110)) | ((b_ > 1.6 * r_) & (b_ > 1.3 * g_) & (b_ > 90))
                   | ((mn > 205) & (mx - mn < 22)))
    # the shipped boots (grey leather), by colour: the render's bare feet are smaller, so they count for neither
    boot = old & ((mx - mn) < 14) & (mx > 70) & (mx < 205)   # grey leather only: a dark-red test takes the red man's shaded skin
    global SEARCH
    keep = SEARCH
    SEARCH = max(4, round(keep * sc))
    try:
        gx, gy, _ = best_shift(alpha & ~arms_new, old, None) if not FIXED else (0, 0, 0.0)
        own = owner(shift_img(idx, gx, gy))            # 0 blue, 1 red: the shipped pixel's man
        shifts, ious, lay = [], [], []
        # a part of him counts as in place within TOL_PX at the page's size (the shipped kit is a little bigger all round:
        # a rim of 2-6 px at 1024 is the gloves', boots' and outline's, not a man out of place)
        t = max(1, round(TOL_PX * sc))
        tol_k = np.ones((2 * t + 1, 2 * t + 1), np.uint8)
        old_tol = cv2.dilate(old.astype(np.uint8), tol_k) > 0
        # counted by neither: the shipped gloves, cuffs, trunks (the long boxing pair) and boots, grown by the tolerance only
        # (grown by the arm ring, 26 px at 1024, they covered nearly both men and the gate read a few edge pixels)
        ign = cv2.dilate((glove | boot).astype(np.uint8), tol_k) > 0
        for si, side in enumerate(SIDES):
            body = np.isin(idx, list(IDX[side].values()))
            # MMAGEAR1C: both men keep the whole frame's shift (these runs had no per-man pass after their render). A man
            # passes when his new body but the arms lies INSIDE the shipped silhouette (the MMA kit is smaller than gloves and
            # boots) and COVERS the shipped pixels nearest him but the gloves, boots and both men's arms. The score is the
            # smaller share. (A torso + head IoU failed every man lying down or leaning - 0.03 .. 0.42 where the plain
            # silhouettes overlap 0.86 - and a whole-body IoU reads the kit's own change, ~0.6.)
            tgt = old & (own == si) & ~ign
            # his own place: the shift (around the whole frame's) that lays his body but the arms best on the shipped pixels
            # nearest him (the old falls had a per-man pass after their render: up to ~8 px at 480)
            if side in FORCE:   # slide=1 second pass: the run's own slide for him (the median of its frames)
                dx, dy = FORCE[side]
            elif SLIDE:   # slide=1: his take steps elsewhere - he may slide along the floor (x), never off it (y)
                sx, sy, _ = best_shift(body & ~arms_new, tgt, None)
                dx, dy, _ = best_shift(body & ~arms_new, tgt, None, (sx, gy))
            else:
                dx, dy, _ = best_shift(body & ~arms_new, tgt, None, (gx, gy)) if not FIXED else (0, 0, 0.0)
            cap = round(PER_MAN_CAP * sc)
            if side not in FORCE and (abs(dx - gx) > (round(SLIDE_X * sc) if SLIDE else cap) or abs(dy - gy) > cap):   # a jump past the old pass's size is a different pose, not a place
                dx, dy = gx, gy
            c = shift_img((body & ~arms_new).astype(np.uint8), dx, dy) > 0
            if not c.any():
                shifts.append((0, 0))
                ious.append(0.0)
                continue
            inside = float((c & old_tol).sum()) / float(c.sum())
            near = cv2.dilate((shift_img(body.astype(np.uint8), dx, dy) > 0).astype(np.uint8), tol_k) > 0
            cover = float((tgt & near).sum()) / float(max(1, tgt.sum()))
            shifts.append((int(dx), int(dy)))
            ious.append(min(inside, cover))
            if DEBUG:
                miss = tgt & ~near
                Image.fromarray(np.stack([miss * 255, (tgt & near) * 120, ign * 60], -1).astype(np.uint8)).save(DEBUG_DIR / ("%s_%d_%s.png" % (run, k, side)))
                print("  NOMASK_DBG", run, k, side, "inside=%.3f cover=%.3f" % (inside, cover))
            mine = (owner(idx) == si) & (small[:, :, 3] > 0)
            l = small.copy()
            l[~mine] = 0
            lay.append((shift_img(l, dx, dy), shift_img(body.astype(np.uint8), dx, dy) > 0))
    finally:
        SEARCH = keep
    both = Image.fromarray(lay[1][0])
    both.alpha_composite(Image.fromarray(lay[0][0]))   # blue over red, as frame() draws a shared pixel
    return both, min(ious), shifts


def frame_alpha(render: Path, run: str, k: int, ship_pic: Path):
    """MMAGEAR1C: a render with no part masks either (tools/pics2d_kick_wide.gd: red_low_kick_missed). One shift for the whole
    picture; the gate is the smaller of: the new silhouette inside the shipped one, and the shipped one but its gloves, cuffs,
    trunks and boots covered by the new one (both within TOL_PX at 480). Returns (picture, score, [(dx, dy)]) or None."""
    old_im = Image.open(ship_pic).convert("RGBA")
    W, H = old_im.size
    pic = Image.open(render / f"{run}_{k}.png").convert("RGBA")
    if abs(pic.size[0] / pic.size[1] - W / H) > 0.01:
        return None
    small = np.asarray(pic.resize((W, H), Image.LANCZOS))
    new = small[:, :, 3] > 128
    orgb = np.asarray(old_im).astype(int)
    old = orgb[:, :, 3] > 128
    r_, g_, b_ = orgb[:, :, 0], orgb[:, :, 1], orgb[:, :, 2]
    mx, mn = orgb[:, :, :3].max(-1), orgb[:, :, :3].min(-1)
    kit = old & (((g_ < 0.35 * r_) & (b_ < 0.4 * r_) & (r_ > 110)) | ((b_ > 1.6 * r_) & (b_ > 1.3 * g_) & (b_ > 90))
                 | ((mn > 205) & (mx - mn < 22)) | (((mx - mn) < 14) & (mx > 70) & (mx < 205)))
    sc = H / WEB_PX
    t = max(1, round(TOL_PX * sc))
    tol_k = np.ones((2 * t + 1, 2 * t + 1), np.uint8)
    dx, dy, _ = best_shift(new, old, None)
    n2 = shift_img(new.astype(np.uint8), dx, dy) > 0
    inside = float((n2 & (cv2.dilate(old.astype(np.uint8), tol_k) > 0)).sum()) / float(max(1, n2.sum()))
    tgt = old & ~(cv2.dilate(kit.astype(np.uint8), tol_k) > 0)
    cover = float((tgt & (cv2.dilate(n2.astype(np.uint8), tol_k) > 0)).sum()) / float(max(1, tgt.sum()))
    return Image.fromarray(shift_img(small, dx, dy)), min(inside, cover), [(int(dx), int(dy))]


def save_mask(mask: np.ndarray, dst: Path) -> None:
    q = Image.fromarray(mask, "P")
    flat = [0, 0, 0] + [c for rgb in MASK_RGB for c in rgb]
    q.putpalette(flat + [0] * (768 - len(flat)))
    q.info["transparency"] = 0
    q.save(dst, "PNG", optimize=True, transparency=0)


def main() -> int:
    args = [a for a in sys.argv[1:] if not a.startswith("--") and "=" not in a]
    opts = dict(a.split("=", 1) for a in sys.argv[1:] if "=" in a)
    dry = "--dry" in sys.argv
    global FIXED
    FIXED = opts.get("fixed", "0") == "1"
    global SLIDE
    SLIDE = opts.get("slide", "0") == "1"
    render, out = Path(args[0]), Path(args[1])
    table = json.loads((SHIP / "anim" / "frames.json").read_text())["runs"]
    runs = opts["only"].split(",") if "only" in opts else sorted({p.stem.rsplit("_", 1)[0] for p in render.glob("*_mask.png")
                                                                  for _ in [0]} - set())
    if "only" not in opts:
        runs = sorted({p.name[:-len("_mask.png")].rsplit("_", 1)[0] for p in render.glob("*_mask.png")})
    (out / "anim").mkdir(parents=True, exist_ok=True)
    (out / "layers").mkdir(parents=True, exist_ok=True)
    n_ok = 0
    with open(out / "align_log.jsonl", "a") as log:
        for run in runs:
            row = table.get(run)
            if row is None or "same_as" in row:
                print("MMAGEAR1_ALIGN skip %s (%s)" % (run, "not shipped" if row is None else "alias"))
                continue
            n = len(row["files"])
            if opts.get("alpha") == "1":   # MMAGEAR1C: no part masks in the render either - the whole silhouette
                if not all((render / f"{run}_{k}.png").exists() for k in range(n)):
                    print("MMAGEAR1_ALIGN skip %s (render has not %d frames)" % (run, n))
                    continue
                got = [frame_alpha(render, run, k, SHIP / "anim" / row["files"][k]) for k in range(n)]
                if any(g is None for g in got):
                    print("MMAGEAR1_ALIGN REFUSED_SHAPE %s (the render's proportion is not the shipped one)" % run)
                    continue
                worst = min(g[1] for g in got)
                ok = bool(worst >= float(opts.get("min", IOU_MIN)))
                log.write(json.dumps({"run": run, "ok": ok, "worst_iou": round(worst, 3), "frames": n, "alpha": True,
                                      "shifts": [[[list(v) for v in g[2]], round(g[1], 3)] for g in got]}) + "\n")
                print("MMAGEAR1_ALIGN %s %s worst_iou=%.3f frames=%d (silhouette)" % (run, "ok" if ok else "REFUSED", worst, n))
                if ok and not dry:
                    n_ok += 1
                    for k, g in enumerate(got):
                        g[0].save(out / "anim" / row["files"][k], "WEBP", quality=80)
                continue
            if "masks" not in row or opts.get("nomask") == "1":   # MMAGEAR1C: no shipped part masks - one shift on the silhouette, the picture only
                if not all((render / f"{run}_{k}_mask.png").exists() for k in range(n)):
                    print("MMAGEAR1_ALIGN skip %s (render has not %d frames)" % (run, n))
                    continue
                got = [frame_nomask(render, run, k, SHIP / "anim" / row["files"][k]) for k in range(n)]
                if any(g is None for g in got):
                    print("MMAGEAR1_ALIGN REFUSED_SHAPE %s (the render's proportion is not the shipped one)" % run)
                    continue
                if SLIDE:   # one slide a man for the whole run: the median of its frames, then every frame again with it
                    for si, side in enumerate(SIDES):
                        FORCE[side] = (int(np.median([g[2][si][0] for g in got])), int(np.median([g[2][si][1] for g in got])))
                    got = [frame_nomask(render, run, k, SHIP / "anim" / row["files"][k]) for k in range(n)]
                    print("MMAGEAR1_ALIGN %s slide=%s" % (run, FORCE))
                    FORCE.clear()
                worst = min(g[1] for g in got)
                ok = bool(worst >= float(opts.get("min", IOU_MIN)))
                log.write(json.dumps({"run": run, "ok": ok, "worst_iou": round(worst, 3), "frames": n, "nomask": True,
                                      "shifts": [[[list(v) for v in g[2]], round(g[1], 3)] for g in got]}) + "\n")
                print("MMAGEAR1_ALIGN %s %s worst_iou=%.3f frames=%d (no mask)" % (run, "ok" if ok else "REFUSED", worst, n))
                if ok and not dry:
                    n_ok += 1
                    for k, g in enumerate(got):
                        g[0].save(out / "anim" / row["files"][k], "WEBP", quality=80)
                continue
            if not all((render / f"{run}_{k}_mask.png").exists() for k in range(n)):
                print("MMAGEAR1_ALIGN skip %s (render has not %d frames)" % (run, n))
                continue
            got, worst, shifts = [], 1.0, []
            for k in range(n):
                f = frame(render, run, k, SHIP / "anim" / row["masks"][k])
                got.append(f)
                worst = min(worst, f[3]["blue"], f[3]["red"])
                shifts.append([[int(v) for v in f[4]["blue"]], [int(v) for v in f[4]["red"]], round(float(f[3]["blue"]), 3), round(float(f[3]["red"]), 3)])
            ok = bool(worst >= float(opts.get("min", IOU_MIN)))   # min=<iou>: the second pass (a take changed since, the body still placed)
            log.write(json.dumps({"run": run, "ok": ok, "worst_iou": round(float(worst), 3), "frames": n, "shifts": shifts}) + "\n")
            print("MMAGEAR1_ALIGN %s %s worst_iou=%.3f frames=%d" % (run, "ok" if ok else "REFUSED", worst, n))
            if not ok or dry:
                continue
            n_ok += 1
            has_layers = (SHIP / "layers" / ("%s_blue_0.webp" % run)).exists()   # the knockdowns / get-ups have none
            for k, (both, layers, mask, _, _) in enumerate(got):
                both.save(out / "anim" / row["files"][k], "WEBP", quality=80)
                save_mask(mask, out / "anim" / row["masks"][k])
                for side in SIDES if has_layers else ():
                    layers[side].save(out / "layers" / ("%s_%s_%d.webp" % (run, side, k)), "WEBP", quality=80)
    print("MMAGEAR1_ALIGN_DONE ok=%d of %d" % (n_ok, len(runs)))
    return 0


if __name__ == "__main__":
    sys.exit(main())
