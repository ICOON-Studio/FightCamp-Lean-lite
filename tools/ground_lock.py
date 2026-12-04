"""ground_lock.py - GROUNDLOCK1 (S596, ops/research/TASK_GROUNDLOCK1.md): the boots stay on the floor in the fight pictures.

CASCREFINE1's frame critic (4/10, "puppets") saw the hit man "switch into one pose with both boots above their shadows";
measured, the boots' lowest drawn row rises 10-28 px (480 units) in a reaction. The takes are grounded, and so are the
joints on our boxer (the planted toe joint stays at 0.005-0.019 m): the reaction turns the planted boot and slides it in
depth, and the picture camera looks down on the ring, so on the 2D screen - where the shadow line stays put - it reads as
a lift. Four locks inside the renderer (tools/pics2d_anim.gd) were tried and measured, and none held (docs/GROUNDLOCK1_RESULT.md):
the joints' world height (drift 9.8 -> 12.2 px), a measuring draw per pose (the player's clock layers ran a frame in each:
the puncher's in-run jump 48 -> 119 px), the same with the tree paused (the skin does not update: hit man 39 px low), and
sole points carried by the foot bones (drift up, the contact gate failed).

So the lock is made on the rendered pictures, the way an animator pins a foot: the camera is orthographic, so moving a
man's root in Y draws him exactly shifted by whole rows. For every run of a render dir (tools/pics2d_anim.gd ... solo=1,
masks), each man's lowest drawn row is read on his OWN picture (<frame>_solo_<side>.png) and he is shifted, on every
frame, back onto the row he has on the run's first frame (the guard). A step that lifts one boot keeps the other on the
floor, so the lowest row does not move: only both-boots-up (or a sink) is corrected. The PUNCHER's shift eases out to
none on the contact frame (EASE_S each side): the contact is the pose the picture gate passed (a 2.4 cm drop takes his
glove 0.052 m off the target, over the 0.04 bar). Shifted: his solo picture, his parts of the mask, and the two-man
frame (rebuilt from the two solo pictures where it changed; who is in front per pixel from the shifted mask).
Writes in place; the run's row in frames.json gets "ground_px": [[red per frame], [blue per frame]] (a run that has it
is skipped, so a second pass changes nothing).

    python tools/ground_lock.py <render_dir> [<render_dir> ...] [--dry]
Prints GROUND <run> red=<max px> blue=<max px> and GROUND_LOCK runs=<n> shifted=<n> max=<px> (px of the render).
"""
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image

EASE_S = 0.08
## tools/pics2d_mask.gd PART colours per man (proto/twohands/tools/layers_cut.py PART)
PART = {"blue": [(255, 0, 0), (0, 255, 0), (0, 0, 255), (255, 255, 0), (0, 128, 255)],
        "red": [(255, 0, 255), (0, 255, 255), (255, 128, 0), (128, 0, 255), (255, 0, 128)]}
SIDES = ("red", "blue")


def rgba(p):
    return np.array(Image.open(p).convert("RGBA"))


def bottom(a):
    rows = np.where((a[..., 3] > 128).any(1))[0]
    return int(rows.max()) if len(rows) else -1


def shift(a, dy):
    """the picture moved dy rows down (up when < 0), clear where nothing comes in"""
    if dy == 0:
        return a
    out = np.zeros_like(a)
    if dy > 0:
        out[dy:] = a[:-dy]
    else:
        out[:dy] = a[-dy:]
    return out


def side_mask(m, side):
    on = np.zeros(m.shape[:2], bool)
    for c in PART[side]:
        on |= (m[..., 0] == c[0]) & (m[..., 1] == c[1]) & (m[..., 2] == c[2]) & (m[..., 3] >= 128)
    return on


def over(top, base):
    """alpha over, uint8 RGBA"""
    ta, ba = top[..., 3:4] / 255.0, base[..., 3:4] / 255.0
    oa = ta + ba * (1 - ta)
    rgb = (top[..., :3] * ta + base[..., :3] * ba * (1 - ta)) / np.maximum(oa, 1e-6)
    return np.concatenate([rgb, oa * 255], -1).round().astype(np.uint8)


def run_lock(d, run, row, dry):
    files, offs = row["files"], row["offs"]
    who = 0 if run.startswith("red") else 1
    solo = {s: [d / f.replace(".png", "_solo_%s.png" % s) for f in files] for s in SIDES}
    if not all(p.exists() for s in SIDES for p in solo[s]):
        print("GROUND %s: no solo pictures, left as drawn" % run)
        return None
    dys = {}
    for i, s in enumerate(SIDES):
        b = [bottom(rgba(p)) for p in solo[s]]
        ref = b[0]
        w = [min(1.0, abs(float(o)) / EASE_S) if i == who else 1.0 for o in offs]
        dys[s] = [int(round((ref - bk) * wk)) if bk >= 0 and ref >= 0 else 0 for bk, wk in zip(b, w)]
    if not dry:
        for k, f in enumerate(files):
            dr, db = dys["red"][k], dys["blue"][k]
            if dr == 0 and db == 0:
                continue
            sr, sb = shift(rgba(solo["red"][k]), dr), shift(rgba(solo["blue"][k]), db)
            Image.fromarray(sr).save(solo["red"][k])
            Image.fromarray(sb).save(solo["blue"][k])
            mp = d / f.replace(".png", "_mask.png")
            if mp.exists():
                m = rgba(mp)
                mr, mb = shift(np.where(side_mask(m, "red")[..., None], m, 0), dr), shift(np.where(side_mask(m, "blue")[..., None], m, 0), db)
                rfront = side_mask(mr, "red")
                nm = np.where(side_mask(mb, "blue")[..., None], mb, 0)
                nm = np.where(rfront[..., None], mr, nm).astype(np.uint8)
                Image.fromarray(nm).save(mp)
                bfront = side_mask(nm, "blue")
            else:
                bfront = np.zeros(sr.shape[:2], bool)
            two = np.where(bfront[..., None], over(sb, sr), over(sr, sb))
            Image.fromarray(two.astype(np.uint8)).save(d / f)
    row["ground_px"] = [dys["red"], dys["blue"]]
    return dys


def main():
    dry = "--dry" in sys.argv
    dirs = [Path(a) for a in sys.argv[1:] if not a.startswith("--")]
    n = shifted = 0
    worst = 0
    for d in dirs:
        fj = d / "frames.json"
        doc = json.loads(fj.read_text(encoding="utf-8"))
        for run, row in sorted(doc["runs"].items()):
            if row.get("ground_px") is not None or not row.get("files"):
                continue
            dys = run_lock(d, run, row, dry)
            if dys is None:
                continue
            n += 1
            mx = {s: max(abs(v) for v in dys[s]) for s in SIDES}
            worst = max(worst, mx["red"], mx["blue"])
            shifted += int(mx["red"] > 0 or mx["blue"] > 0)
            print("GROUND %s red=%d blue=%d  red=%s blue=%s" % (run, mx["red"], mx["blue"], dys["red"], dys["blue"]))
        if not dry:
            fj.write_text(json.dumps(doc, indent=2), encoding="utf-8")
    print("GROUND_LOCK runs=%d shifted=%d max=%d dry=%s" % (n, shifted, worst, dry))


if __name__ == "__main__":
    main()
