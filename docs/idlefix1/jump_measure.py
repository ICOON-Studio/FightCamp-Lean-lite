"""IDLEFIX1 - the waiting-jump measure (the instrument; reads the pictures, not the loop's code).

Input: a probe log (docs/idlefix1/life_probe.gd for the game, docs/idlefix1/web_probe.mjs for the page): lines
"LIFE t i row k dx" - man i shows picture <row>_<k>.webp, slid dx metres. For every change of picture of a man it
places both pictures on the screen as the ring does (anchored at the row's first root, slid by dx, flipped) and reads
from the alpha:
  legs  - the earth mover's distance between the lower 35 % of the body (the legs and boots, column mass) in screen px:
          how far the legs moved / changed shape between the two pictures
  head  - how far the top of the head moved up or down, screen px
A change is a JUMP when legs > BAR_LEGS or head > BAR_HEAD. The bars come from the source take itself (the LIVEGUARD6
take, life_lg..lg6 played in order, frame to frame, 12 a second): its 95th percentile (legs 8.5 / 8.8 picture px, head 9)
x 1.5, in screen px - a picture change bigger than one and a half times the take's own big frame-to-frame changes is a jump.

    python docs/idlefix1/jump_measure.py <probe.txt> [--set men|women|mma] [--json out.json]
Prints: IDLEFIX1_JUMPS changes=N jumps=N max_legs=.. max_head=.. per_10s=.. and the worst five.
"""
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
S = 700.0 / 480.0                 # screen px a picture px (Fight4Ring MEN 700)
PXM_PIC = 243.88 / 768.0 * 480.0  # picture px a metre on the ring axis (Fight4Ring AXIS_PX per render 768)
BAR_LEGS = 8.8 * 1.5 * S          # 19.2 screen px
BAR_HEAD = 9 * 1.5 * S            # 19.7 screen px


def rows_of(women):
    txt = (ROOT / "scripts/ui/fight4/Fight4LifeData.gd").read_text(encoding="utf-8")
    sec = txt[txt.index("const W := {"):] if women else txt[txt.index("const M := {"):txt.index("const W := {")]
    import re
    out = {}
    for m in re.finditer(r'"(life_[a-z0-9_]+)": (\[\[.*?\]\])\s*,?\s*$', sec, re.M):
        out[m.group(1)] = json.loads(m.group(2))
    return out


_cache = {}


def pic(dirp, key):
    if key not in _cache:
        a = np.asarray(Image.open(dirp / (key + ".webp")).convert("RGBA"))[:, :, 3] > 100
        if a.shape[0] != 480:
            a = np.asarray(Image.fromarray(a.astype(np.uint8) * 255).resize((480, 480))) > 100
        ys = np.nonzero(a.any(axis=1))[0]
        top, bot = int(ys[0]), int(ys[-1])
        prof = a[int(bot - 0.35 * (bot - top)):bot + 1, :].sum(axis=0).astype(float)
        _cache[key] = (top, prof)
    return _cache[key]


def emd(p, q):
    return float(np.abs(np.cumsum(p / p.sum() - q / q.sum())).sum())


def placed(prof, shift):
    # shift the column profile by shift picture px (sub-pixel by linear split), padded
    pad = 200
    out = np.zeros(prof.size + 2 * pad)
    i0 = int(np.floor(shift)); f = shift - i0
    out[pad + i0: pad + i0 + prof.size] += prof * (1 - f)
    out[pad + i0 + 1: pad + i0 + 1 + prof.size] += prof * f
    return out


def _chain_next(row, k, rows):
    # the LIVEGUARD6 take cut in pieces life_lg, life_lg2 .. life_lg6: the last picture of one piece is the first of the next
    import re
    m = re.match(r"life_lg(\d*)_(blue|red)$", row)
    if not m or k != len(rows[row][0]) - 1:
        return None
    n = int(m.group(1) or 1)
    return "life_lg%s_%s" % ("" if n == 6 else n + 1, m.group(2))


def pair_pic(key):
    """a two-man picture (proto/twohands/img/anim): each man cut out by the picture's mask (parts 1-5 one man, 6-10 the
    other); returns {side: (top, legs profile)} with blue = the man on the right of the unflipped picture"""
    if key not in _cache:
        d = ROOT / "proto/twohands/img/anim"
        al = np.asarray(Image.open(d / (key + ".webp")).convert("RGBA"))[:, :, 3] > 100
        mk = np.asarray(Image.open(d / (key + "_mask.png")))
        out = {}
        for lo, hi in ((1, 5), (6, 10)):
            a = al & (mk >= lo) & (mk <= hi)
            ys = np.nonzero(a.any(axis=1))[0]
            top, bot = int(ys[0]), int(ys[-1])
            prof = a[int(bot - 0.35 * (bot - top)):bot + 1, :].sum(axis=0).astype(float)
            cx = float((prof * np.arange(prof.size)).sum() / prof.sum())
            out[cx] = (top, prof)
        ks = sorted(out)
        _cache[key] = {"red": out[ks[0]], "blue": out[ks[-1]]}
    return _cache[key]


def main_pair(a):
    """PAGE lines: "PAGE t file" (the stage's one picture, both men). Consecutive = the same run, frame +-1 or +-2, or
    a take's last picture back to its first only if they match (else that wrap is a seam like any other)."""
    log = Path(a[0])
    last, changes, seams, jumps, worst, src_max, t_end = None, 0, 0, 0, [], [0.0, 0.0], 0.0
    for line in log.read_text(encoding="utf-8", errors="replace").splitlines():
        p = line.split()
        if len(p) < 3 or p[0] != "PAGE" or not p[2].endswith(".webp"):
            continue
        t, key = float(p[1]), p[2][:-5]
        tx = float(p[3]) * 480.0 / 410.0 if len(p) > 3 else 0.0   # the picture's slide (box px -> picture px)
        t_end = max(t_end, t)
        if (key, tx) == last:
            continue
        prev, last = last, (key, tx)
        if prev is None:
            continue
        (prev, ptx) = prev
        ra, ka = prev.rsplit("_", 1)
        rb, kb = key.rsplit("_", 1)
        cons = ra == rb and 0 < abs(int(kb) - int(ka)) <= 2
        A, B = pair_pic(prev), pair_pic(key)
        for side in ("blue", "red"):
            changes += 1
            legs = emd(placed(A[side][1], ptx), placed(B[side][1], tx)) * S
            head = abs(A[side][0] - B[side][0]) * S
            if cons:
                src_max[0], src_max[1] = max(src_max[0], legs), max(src_max[1], head)
                continue
            seams += 1
            j = legs > BAR_LEGS or head > BAR_HEAD
            jumps += int(j)
            worst.append((max(legs / BAR_LEGS, head / BAR_HEAD), t, side, prev, key, round(legs, 1), round(head, 1)))
    worst.sort(reverse=True)
    print("IDLEFIX1_JUMPS %s (page) changes=%d seams=%d jumps=%d per_10s=%.2f seam_max_legs=%.1f seam_max_head=%.1f | source frame-to-frame max legs %.1f head %.1f | bars legs %.1f head %.1f (screen px)" % (
        log.name, changes, seams, jumps, jumps / max(1e-6, t_end) * 10.0, max([w[5] for w in worst] or [0]), max([w[6] for w in worst] or [0]), src_max[0], src_max[1], BAR_LEGS, BAR_HEAD))
    for w in worst[:6]:
        print("  t=%.2f %s  %s -> %s  legs %.1f head %.1f" % (w[1], w[2], w[3], w[4], w[5], w[6]))


def main_clicks(a):
    """life_probe.gd ... clicks: one stream a click and man (i = 1000 * click + man): the picture shown, the walk home, the
    beat's first picture on his spot. Per click: the biggest single picture change (legs / head, screen px)."""
    log = Path(a[0])
    rows = rows_of(False)
    dirp = ROOT / "assets/fight4/men/life"
    streams = {}
    for line in log.read_text(encoding="utf-8", errors="replace").splitlines():
        p = line.split()
        if len(p) < 6 or p[0] != "LIFE":
            continue
        streams.setdefault(int(p[2]), []).append((p[3] + "_" + p[4], float(p[5]) - rows[p[3]][1][0]))
    worst, where = [], {"into the walk": 0, "inside the walk": 0, "walk to the beat": 0, "cut to the beat (no walk)": 0}
    for i, seq in streams.items():
        m, at = 0.0, ""
        for j, ((ka, da), (kb, db)) in enumerate(zip(seq, seq[1:])):
            (ta, pa), (tb, pb) = pic(dirp, ka), pic(dirp, kb)
            x = max(emd(placed(pa, da * PXM_PIC), placed(pb, db * PXM_PIC)) * S, abs(ta - tb) * S)
            if x > m:
                m = x
                at = "cut to the beat (no walk)" if len(seq) == 2 else "into the walk" if j == 0 else "walk to the beat" if j == len(seq) - 2 else "inside the walk"
        worst.append(m)
        if m > BAR_LEGS:
            where[at] += 1
    w = sorted(worst)
    over = sum(1 for x in w if x > BAR_LEGS)
    print("IDLEFIX1_CLICKS %s clicks=%d worst_jump median=%.1f p90=%.1f max=%.1f over_bar=%d (%.0f%%) (screen px, bar %.1f)" % (
        log.name, len(w), w[len(w) // 2], w[int(len(w) * 0.9)], w[-1], over, 100.0 * over / max(1, len(w)), BAR_LEGS))
    print("  clicks over the bar, where the worst change is: " + ", ".join("%s %d" % kv for kv in where.items()))


def main():
    a = sys.argv[1:]
    if "--clicks" in a:
        return main_clicks([x for x in a if x != "--clicks"])
    if "--page" in a:
        return main_pair([x for x in a if x != "--page"])
    log = Path(a[0])
    women = "--set" in a and a[a.index("--set") + 1] == "women"
    rows = rows_of(women)
    dirp = ROOT / ("assets/fight4/women/life" if women else "assets/fight4/men/life")
    if "--set" in a and a[a.index("--set") + 1] == "mma":   # MMAGEAR1D: the MMA kit's copies
        dirp = ROOT / "assets/fight4/men_mma/life"
    last = {}
    changes, jumps, worst, seams, src_max = 0, 0, [], 0, [0.0, 0.0]
    mx_l = mx_h = 0.0
    t_end = 0.0
    for line in log.read_text(encoding="utf-8", errors="replace").splitlines():
        p = line.split()
        if len(p) < 6 or p[0] != "LIFE":
            continue
        t, i, row, k, dx = float(p[1]), int(p[2]), p[3], int(p[4]), float(p[5])
        t_end = max(t_end, t)
        key = row + "_" + str(k)
        root0 = rows[row][1][0]
        cur = (key, dx - root0)
        prev = last.get(i)
        last[i] = cur
        if prev is None or prev == cur:
            continue
        changes += 1
        ra, ka = prev[0].rsplit("_", 1)
        rb, kb = cur[0].rsplit("_", 1)
        ka, kb = int(ka), int(kb)
        cons = (ra == rb and 0 < kb - ka <= 2) or (_chain_next(ra, ka, rows) == rb and kb <= 1)
        (ta, pa), (tb, pb) = pic(dirp, prev[0]), pic(dirp, cur[0])
        legs = emd(placed(pa, prev[1] * PXM_PIC), placed(pb, cur[1] * PXM_PIC)) * S
        head = abs(ta - tb) * S
        mx_l, mx_h = max(mx_l, legs), max(mx_h, head)
        j = (legs > BAR_LEGS or head > BAR_HEAD) and not cons
        jumps += int(j)
        seams += int(not cons)
        if cons:
            src_max[0], src_max[1] = max(src_max[0], legs), max(src_max[1], head)
            continue
        worst.append((max(legs / BAR_LEGS, head / BAR_HEAD), t, i, prev[0], cur[0], round(legs, 1), round(head, 1)))
    worst.sort(reverse=True)
    per10 = jumps / max(1e-6, t_end) * 10.0
    print("IDLEFIX1_JUMPS %s changes=%d seams=%d jumps=%d per_10s=%.2f seam_max_legs=%.1f seam_max_head=%.1f | source frame-to-frame max legs %.1f head %.1f | bars legs %.1f head %.1f (screen px)" % (
        log.name, changes, seams, jumps, per10, max([w[5] for w in worst] or [0]), max([w[6] for w in worst] or [0]), src_max[0], src_max[1], BAR_LEGS, BAR_HEAD))
    for w in worst[:6]:
        print("  t=%.2f man %d  %s -> %s  legs %.1f head %.1f" % (w[1], w[2], w[3], w[4], w[5], w[6]))
    if "--json" in a:
        Path(a[a.index("--json") + 1]).write_text(json.dumps({"changes": changes, "jumps": jumps, "max_legs": mx_l, "max_head": mx_h, "worst": worst[:20]}))


main()
