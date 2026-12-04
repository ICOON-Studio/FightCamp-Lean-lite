"""overhand_read.py - OVERHAND2 (S597, ops/research/TASK_OVERHAND2.md): does the overhand READ as an overhand in the picture?

Owner S597 on OVERHAND1's sheet (Q-S294-384 "Needs changes", mark 1 WRONG over load / over the top / contact): the 3D take
passed every number and still read as a cross. So this measures the RENDERED run frames, as the ring camera shows them, with
the part mask each frame already carries (tools/pics2d_mask.gd: per man lead arm, rear arm, legs, torso, head). The rear
glove = the rear-arm mask's pixels in the glove's colour (red / blue) in the picture. Units: the puncher's head height (Hh,
read on the guard frame: the head mask's height capped at 1.2 x its width, so the neck does not count).

  1 TOP      the highest rear-glove frame before the contact: glove top >= 0.25 Hh above his own head top, above the target's
             eye line (target head top + 0.45 of its head)
  2 DOWN     the last 3 frames into the contact (c-2, c-1, the contact): the glove centre moves DOWN at 25-50 degrees in the
             picture, start to end (the run's frames are 0.08 / 0.04 s apart there; c-3 -> c is printed as down3_deg, not judged)
  3 CONTACT  landed runs: the glove centre on the upper half of the target's head box (temple / top, never the chin), the
             forearm angled down (>= 10 deg) into it
  4 LEAN     head forward (>= 0.3 Hh toward the target, against the middle of his own legs: the run's glide is not a lean)
             and down (>= 0.12 Hh) at the contact against the guard; the lead glove
             above his chin on every frame it is seen; his lowest boot row never more than 0.15 Hh above the guard frame's
             (off the floor; run tools/ground_lock.py on a render first, as GROUNDLOCK1 does)
  5 APART    against the same corner's cross and rear hook (same result and range, from --ref): the glove rises >= 0.35 Hh more
             before the contact and its way in is >= 15 degrees steeper than both

  python tools/overhand_read.py <run frames dir> [--ref <dir>] [only=<run>,...]   (frames.json + <frame> pictures + _mask.png)
  default --ref proto/twohands/img/anim. Prints one line per run and OVERHAND_READ PASS|FAIL runs=<n> fails=<n>; exit 1 on FAIL.
"""
import json
import math
import re
import sys
from pathlib import Path

import numpy as np
from PIL import Image

PART = {"blue": {"lead": (255, 0, 0), "rear": (0, 255, 0), "legs": (0, 0, 255), "torso": (255, 255, 0), "head": (0, 128, 255)},
        "red": {"lead": (255, 0, 255), "rear": (0, 255, 255), "legs": (255, 128, 0), "torso": (128, 0, 255), "head": (255, 0, 128)}}
RX = re.compile(r"^(red|blue)_overhand_(landed|blocked|missed|short)(_r[12]|_heavy|_crit)?$")
_cache = {}


def load(d, f):
    k = (str(d), f)
    if k not in _cache:
        pic = np.asarray(Image.open(d / f).convert("RGBA")).astype(np.int16)
        mp = d / (Path(f).stem + "_mask.png")
        mi = Image.open(mp).convert("RGBA")
        if mi.size != (pic.shape[1], pic.shape[0]):   # the web's masks are kept smaller than the picture
            mi = mi.resize((pic.shape[1], pic.shape[0]), Image.NEAREST)
        m = np.asarray(mi).astype(np.int16)
        _cache[k] = (pic, m)
    return _cache[k]


def part(m, side, p, tol=40):
    c = PART[side][p]
    return (np.abs(m[..., 0] - c[0]) < tol) & (np.abs(m[..., 1] - c[1]) < tol) & (np.abs(m[..., 2] - c[2]) < tol) & (m[..., 3] > 128)


def glove(pic, m, side, arm):
    a = part(m, side, arm)
    r, g, b = pic[..., 0], pic[..., 1], pic[..., 2]
    # the glove's own saturated colour: lit brown skin (G ~0.55 R) and pale skin are not glove
    col = ((r > 110) & (g < 0.42 * r) & (b < 0.5 * r)) if side == "red" else ((b > 120) & (r < 0.5 * b) & (g < 0.72 * b))
    gl = a & col
    if gl.sum() < 25:
        return None
    ys, xs = np.nonzero(gl)
    return {"top": ys.min(), "cx": xs.mean(), "cy": ys.mean(), "n": len(ys), "mask": gl}


def box(mk):
    if mk.sum() < 20:
        return None
    ys, xs = np.nonzero(mk)
    return {"top": ys.min(), "bot": ys.max(), "l": xs.min(), "r": xs.max(), "cx": xs.mean(), "cy": ys.mean(), "w": xs.max() - xs.min() + 1}


def head_h(hb):
    return min(hb["bot"] - hb["top"] + 1, 1.2 * hb["w"])


def track(d, run, side):
    """Per frame: rear glove, lead glove, puncher head box, target head box, lowest boot row."""
    other = "blue" if side == "red" else "red"
    out = []
    for f in run["files"]:
        pic, m = load(d, f)
        legs = part(m, side, "legs")
        lb = box(legs)
        out.append({"g": glove(pic, m, side, "rear"), "lg": glove(pic, m, side, "lead"), "ph": box(part(m, side, "head")),
                    "th": box(part(m, other, "head")), "arm": part(m, side, "rear"),
                    "foot": int(np.nonzero(legs)[0].max()) if legs.any() else None,
                    "base": None if lb is None else (lb["l"] + lb["r"]) / 2.0})
    return out


def rise_and_angle(T, c, Hh):
    pre = [(k, t) for k, t in enumerate(T[:c]) if t["g"] is not None and t["ph"] is not None]
    if not pre:
        return None, None, None
    k, t = min(pre, key=lambda kt: kt[1]["g"]["top"])
    rise = (t["ph"]["top"] - t["g"]["top"]) / Hh
    return rise, way_in(T, c, 2), k


def way_in(T, c, back):
    """Degrees below the horizontal of the glove centre's way from frame c-back to the contact (None if not seen)."""
    a, b = T[max(0, c - back)]["g"], T[c]["g"]
    if a is None or b is None:
        return None
    dx, dy = b["cx"] - a["cx"], b["cy"] - a["cy"]
    return math.degrees(math.atan2(dy, max(abs(dx), 1e-6)))


def check_run(d, name, run, ref):
    _cache.clear()   # one run's frames (and its two reference runs) at a time
    side = name.split("_")[0]
    c = int(run["contact"])
    T = track(d, run, side)
    if T[0]["ph"] is None:
        return ["no head on the guard frame"], {}
    Hh = head_h(T[0]["ph"])
    fails, n = [], {"Hh": round(Hh, 1)}
    # 1 TOP
    rise, ang, kt = rise_and_angle(T, c, Hh)
    n["rise"] = None if rise is None else round(rise, 2)
    if rise is None or rise < 0.25:
        fails.append("1 TOP glove %s Hh above his head (>= 0.25)" % n["rise"])
    else:
        t = T[kt]
        if t["th"] is not None and t["g"]["top"] > t["th"]["top"] + 0.45 * head_h(t["th"]):
            fails.append("1 TOP glove under the target's eye line")
    # 2 DOWN
    n["down_deg"] = None if ang is None else round(ang, 1)
    d3 = way_in(T, c, 3)
    n["down3_deg"] = None if d3 is None else round(d3, 1)
    if ang is None or not (25.0 <= ang <= 50.0):
        fails.append("2 DOWN way in %s deg (25-50)" % n["down_deg"])
    # 3 CONTACT (landed)
    tc = T[c]
    if "_landed" in name:
        g, th = tc["g"], tc["th"] or T[c - 1]["th"]
        if g is None or th is None:
            fails.append("3 CONTACT glove or target head not seen")
        else:
            Ht = head_h(th)
            n["hit_at"] = round((g["cy"] - th["top"]) / Ht, 2)   # 0 = top of the head, 1 = chin
            if n["hit_at"] > 0.5:
                fails.append("3 CONTACT glove at %.2f of the head (upper half <= 0.5)" % n["hit_at"])
            ys, xs = np.nonzero(tc["arm"] & ~g["mask"])
            rad = 2.2 * math.sqrt(g["n"] / math.pi)
            near = (np.hypot(xs - g["cx"], ys - g["cy"]) < rad)
            if near.sum() < 10:
                fails.append("3 CONTACT forearm not seen")
            else:
                fx, fy = xs[near].mean(), ys[near].mean()
                fa = math.degrees(math.atan2(g["cy"] - fy, max(abs(g["cx"] - fx), 1e-6)))
                n["forearm_deg"] = round(fa, 1)
                if fa < 10.0:
                    fails.append("3 CONTACT forearm %.1f deg down (>= 10)" % fa)
    # 4 LEAN, lead glove, feet
    p0, pc = T[0]["ph"], tc["ph"]
    tx = (T[0]["th"] or {"cx": p0["cx"] + (1 if side == "red" else -1)})["cx"]
    sgn = 1.0 if tx > p0["cx"] else -1.0
    if pc is None:
        fails.append("4 LEAN head not seen at the contact")
    else:
        # forward against his own base (the middle of his legs), so the run's glide in or out is not read as a lean
        b0, bc = T[0]["base"], tc["base"]
        fwd = sgn * ((pc["cx"] - (bc if bc is not None else 0.0)) - (p0["cx"] - (b0 if b0 is not None else 0.0))) / Hh
        dn = (pc["top"] - p0["top"]) / Hh
        n["lean_fwd"], n["lean_down"] = round(fwd, 2), round(dn, 2)
        if fwd < 0.3 or dn < 0.12:
            fails.append("4 LEAN head %.2f forward / %.2f down (>= 0.3 / 0.12)" % (fwd, dn))
    low = [k for k, t in enumerate(T) if t["lg"] is not None and t["ph"] is not None and t["lg"]["top"] > t["ph"]["top"] + Hh]
    if low:
        fails.append("4 LEAD glove under the chin on frames %s" % low)
    fy0 = T[0]["foot"]
    drift = max(fy0 - t["foot"] for t in T if t["foot"] is not None) / Hh   # up the picture = off the floor
    n["boot_lift"] = round(drift, 2)
    if drift > 0.15:
        fails.append("4 FEET lowest boot lifts %.2f Hh off the guard's floor row (<= 0.15)" % drift)
    # 5 APART
    if ref is not None:
        refs = ref[0].get(name.replace("_overhand_", "_cross_")), ref[0].get(name.replace("_overhand_", "_rear_hook_"))
        for fam, rr in zip(("cross", "rear hook"), refs):
            if rr is None:
                continue
            try:
                RT = track(ref[1], rr, side)
            except FileNotFoundError:   # a ref run without part masks on disk (the web keeps none for some): not compared
                n[fam.replace(" ", "_")] = "no masks"
                continue
            r_rise, r_ang, _ = rise_and_angle(RT, int(rr["contact"]), head_h(RT[0]["ph"]) if RT[0]["ph"] else Hh)
            n[fam.replace(" ", "_")] = [None if r_rise is None else round(r_rise, 2), None if r_ang is None else round(r_ang, 1)]
            if rise is None or r_rise is None or rise - r_rise < 0.35:
                fails.append("5 APART rise vs the %s %s / %s (>= +0.35 Hh)" % (fam, n["rise"], n[fam.replace(" ", "_")][0]))
            if ang is None or r_ang is None or ang - r_ang < 15.0:
                fails.append("5 APART way in vs the %s %s / %s deg (>= +15)" % (fam, n["down_deg"], n[fam.replace(" ", "_")][1]))
    return fails, n


def main():
    a = sys.argv[1:]
    d = Path(a[0])
    refd = Path("proto/twohands/img/anim")
    only = None
    i = 1
    while i < len(a):
        if a[i] == "--ref":
            refd = Path(a[i + 1]); i += 2; continue
        if a[i].startswith("only="):
            only = set(a[i][5:].split(","))
        i += 1
    runs = json.loads((d / "frames.json").read_text(encoding="utf-8"))["runs"]
    ref = None
    if (refd / "frames.json").exists():
        ref = (json.loads((refd / "frames.json").read_text(encoding="utf-8"))["runs"], refd)
    names = sorted(k for k in runs if RX.match(k) and not runs[k].get("same_as") and (only is None or k in only))
    bad = 0
    for k in names:
        try:
            fails, n = check_run(d, k, runs[k], ref)
        except FileNotFoundError as e:
            fails, n = ["missing file %s" % e.filename], {}
        bad += 1 if fails else 0
        print("%s %s %s%s" % ("FAIL" if fails else "ok  ", k, json.dumps(n, default=float), ("  | " + "; ".join(fails)) if fails else ""))
    print("OVERHAND_READ %s runs=%d fails=%d" % ("PASS" if names and not bad else "FAIL", len(names), bad))
    sys.exit(0 if names and not bad else 1)


main()
