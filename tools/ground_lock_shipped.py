"""ground_lock_shipped.py - GROUNDLOCK1 (S596): tools/ground_lock.py's lock on runs ALREADY SHIPPED (men), in place.

The same rule as ground_lock.py (each man back on his lowest drawn row of the run's first frame, every frame; the puncher's
shift eased out to none on the contact frame, EASE_S each side), read on the shipped one-man layers
(assets/fight4/men/layers/<run>_<side>_<k>.webp, aligned to the frame), which are shifted; the two-man frame
(assets/fight4/men/<run>_<k>.webp) is rebuilt from the shifted layers where it changed, the man in front per pixel from the
run's part mask (proto/twohands/img/anim/<run>_<k>_mask.png, shifted with its man). The same files under
proto/twohands/img/anim|layers are written too. The tables do not change (a shift in Y moves no root, foot point or contact).
Runs: every men's pair run with layers but the landed punches (the reaction tiers replace them), the moves, knockdowns,
clinch, guard and kicks. A run is done once: done runs are listed in <log.json> and skipped.

    python tools/ground_lock_shipped.py <log.json> [--dry] [only=<prefix>,...]
"""
import json
import re
import sys
from pathlib import Path

import numpy as np
from PIL import Image

sys.path.insert(0, str(Path(__file__).resolve().parent))
from ground_lock import EASE_S, bottom, shift, side_mask, over  # noqa: E402

ROOT = Path(__file__).resolve().parents[1]
EXE = ROOT / "assets" / "fight4" / "men"
WEB = ROOT / "proto" / "twohands" / "img"
SKIP = re.compile(r"(_landed(_r\d)?$|_ko|getup|_down|step_in|back_off|clinch|guard|kick|teep|knee|_both_)")


def pics_rows():
    rows = {}
    for line in (ROOT / "scripts" / "ui" / "fight4" / "Fight4Pics.gd").read_text(encoding="utf-8").splitlines():
        m = re.match(r'^\t"([a-z0-9_]+)": \["([a-z0-9_]+)", (-?\d+), \[([^\]]*)\]\],', line)
        if m:
            rows[m.group(1)] = (m.group(2), int(m.group(3)), [float(x) for x in m.group(4).split(",") if x.strip()])
    return rows


def rgba(p):
    return np.array(Image.open(p).convert("RGBA"))


def save(a, p, q):
    Image.fromarray(a.astype(np.uint8)).save(p, "WEBP", quality=q, method=4)


def main():
    logp = Path(sys.argv[1])
    dry = "--dry" in sys.argv
    only = next((a[5:].split(",") for a in sys.argv if a.startswith("only=")), None)
    done = json.loads(logp.read_text()) if logp.exists() else {}
    rows = pics_rows()
    runs = {}
    for p in (EXE / "layers").glob("*_*_*.webp"):
        m = re.fullmatch(r"(.+)_(red|blue)_(\d+)", p.stem)
        if m:
            runs.setdefault(m.group(1), {}).setdefault(m.group(2), {})[int(m.group(3))] = p
    n = worst = 0
    for run in sorted(runs):
        if run in done or SKIP.search(run) or (only and not any(run.startswith(o) for o in only)):
            continue
        sides = runs[run]
        nk = max(len(v) for v in sides.values())
        if any(len(v) != nk for v in sides.values()):
            continue
        row = rows.get(run)
        contact, offs = (row[1], row[2]) if row and row[0] == run and len(row[2]) == nk else (-1, [1.0] * nk)
        who = "red" if run.startswith("red") else "blue"
        punch = "_ans_" not in run
        dys = {}
        for s, fr in sides.items():
            b = [bottom(rgba(fr[k])) for k in range(nk)]
            w = [min(1.0, abs(o) / EASE_S) if (punch and s == who) else 1.0 for o in offs]
            dys[s] = [int(round((b[0] - bk) * wk)) if bk >= 0 and b[0] >= 0 else 0 for bk, wk in zip(b, w)]
        mx = max(abs(v) for d in dys.values() for v in d)
        worst = max(worst, mx)
        n += 1
        print("GROUND %s %s" % (run, " ".join("%s=%s" % (s, d) for s, d in sorted(dys.items()))))
        if dry or mx == 0:
            done[run] = dys
            continue
        for k in range(nk):
            if all(dys[s][k] == 0 for s in sides):
                continue
            lay = {}
            for s in sides:
                lay[s] = shift(rgba(sides[s][k]), dys[s][k])
                save(lay[s], sides[s][k], 88)
                wl = WEB / "layers" / sides[s][k].name
                if wl.exists():
                    save(lay[s], wl, 88)
            fp = EXE / ("%s_%d.webp" % (run, k))
            if not fp.exists() or len(sides) < 2:
                if fp.exists():   # one man: the frame is his picture
                    s = next(iter(sides))
                    fr = shift(rgba(fp), dys[s][k])
                    save(fr, fp, 76)
                    if (WEB / "anim" / fp.name).exists():
                        save(fr, WEB / "anim" / fp.name, 76)
                continue
            mp = WEB / "anim" / ("%s_%d_mask.png" % (run, k))
            H = lay["red"].shape[0]
            if mp.exists():
                m = np.array(Image.open(mp).convert("RGBA").resize((H, H), Image.NEAREST))
                bfront = shift(side_mask(m, "blue")[..., None].astype(np.uint8), dys["blue"][k])[..., 0] > 0
                rfront = shift(side_mask(m, "red")[..., None].astype(np.uint8), dys["red"][k])[..., 0] > 0
                bfront &= ~rfront
            else:
                bfront = np.zeros((H, H), bool)
            two = np.where(bfront[..., None], over(lay["blue"], lay["red"]), over(lay["red"], lay["blue"]))
            old = rgba(fp)
            if old.shape != two.shape:
                two = np.array(Image.fromarray(two).resize((old.shape[1], old.shape[0]), Image.LANCZOS))
            save(two, fp, 76)
            if (WEB / "anim" / fp.name).exists():
                save(two, WEB / "anim" / fp.name, 76)
        done[run] = dys
        logp.write_text(json.dumps(done))
    logp.write_text(json.dumps(done))
    print("GROUND_SHIPPED runs=%d max=%d dry=%s" % (n, worst, dry))


main()
