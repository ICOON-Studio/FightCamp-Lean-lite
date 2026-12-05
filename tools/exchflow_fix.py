"""exchflow_fix.py - EXCHFLOW1 (S596): picture fixes for the exchange, from the one-man layers (no re-render).

  python tools/exchflow_fix.py heads [--set men|women|both] [--write]
      Every offender of tools/exchflow_frames.py heads (a glove through the other man's head after the contact - mostly the
      man hit by a body shot folding his head into the puncher's gloves, and the rear hook's follow-through across the face):
      the man HIT gives ground instead. From the frame after the contact his layer slides away from the puncher by the
      smallest shift that keeps the punch off his head (cover <= KEEP px), never back toward him (he gives ground and keeps
      it), at most RAMP px a frame more than the frame before where it can be spread. His root track moves with it (m =
      px / 152.429, the layers' camera), the pair picture of each changed frame is composed again from the two layers.
  python tools/exchflow_fix.py upper [--set ...] [--write]
      The rear uppercut read short at the contact (glove 20-25 px under the chin, the head snapping before the glove got
      there): the puncher's frames from the contact on are his NEXT frames (one frame earlier against the man hit), so the
      contact frame shows the glove at the chin; his last frame holds.

Men: the pictures live twice (proto/twohands/img/{anim,layers} and assets/fight4/men) - both are written, the roots in
proto/twohands/img/layers/frames.json, then tools/layerdata_roots.py --write carries them into Fight4LayerData.gd; POS
(the pair run's roots) is patched in the .gd. Women: assets/fight4/women + Fight4LayerDataW.gd (RUNS and POS rows).
Dry run without --write: prints what it would do.
"""
import argparse
import json
import re
import sys
from pathlib import Path

import numpy as np
from PIL import Image

sys.path.insert(0, str(Path(__file__).resolve().parent))
import layerdata_io   # NIGHTRED598: Fight4LayerData*.gd are two files each, read / written as one text
import exchflow_frames as F  # noqa: E402

ROOT = F.ROOT
PXM = 152.429
KEEP = 40
RAMP = 12
CAP = 48
GD = {"men": ROOT / "scripts/ui/fight4/Fight4LayerData.gd", "women": ROOT / "scripts/ui/fight4/Fight4LayerDataW.gd"}
PROTO = ROOT / "proto/twohands/img"


def rgba(p):
    return Image.open(p).convert("RGBA")


def shifted(im, dx):
    out = Image.new("RGBA", im.size, (0, 0, 0, 0))
    out.paste(im, (int(dx), 0), im)
    return out


def a_of(im):
    return np.asarray(im)[..., 3] > 128


def compose(s, run, k, b_im, r_im):
    """the pair picture again, the two layers in the order that matches the old pair picture best"""
    old = np.asarray(rgba(F.SETS[s] / ("%s_%d.webp" % (run, k)))).astype(int)
    best, bd = None, None
    for order in ((r_im, b_im), (b_im, r_im)):
        c = Image.new("RGBA", b_im.size, (0, 0, 0, 0))
        for im in order:
            c.alpha_composite(im)
        d = np.abs(np.asarray(c).astype(int) - old).mean()
        if bd is None or d < bd:
            best, bd = c, d
    return best


def save(im, paths):
    for p in paths:
        if p.parent.is_dir():
            im.save(p, "WEBP", quality=90, method=6)   # the shipped pictures' own size (~q90)


def homes(s, rel):
    out = [F.SETS[s] / rel]
    if s == "men":
        out.append(PROTO / ("layers" if rel.startswith("layers/") else "anim") / Path(rel).name)
    return out


def plan_heads(x):
    """the shift of the man hit per frame (px, away from the puncher)"""
    s, run, c = x["set"], x["run"], x["contact"]
    p = "blue" if run.startswith("blue_") else "red"
    o = "red" if p == "blue" else "blue"
    away = -1 if o == "red" else 1
    d = F.SETS[s] / "layers"
    n = len(x["cover"])
    need = [0] * n
    keep = max(KEEP, x["at_contact"])   # never deeper into his head than the glove was at the contact
    for k in range(c + 1, n):
        if x["cover"][k] <= keep:
            continue
        a = F.alpha(d / ("%s_%s_%d.webp" % (run, p, k)))
        im = rgba(d / ("%s_%s_%d.webp" % (run, o, k)))
        for sh in range(2, CAP + 1, 2):
            if F.cover(a, a_of(shifted(im, away * sh))) <= keep:
                need[k] = sh
                break
        else:
            need[k] = CAP
    sh = [0] * n
    for k in range(c + 1, n):
        ahead = max([need[m] - RAMP * (m - k) for m in range(k, n)] + [0])
        sh[k] = max(sh[k - 1], need[k], ahead)
    return p, o, away, sh


def gd_rows(text, block):
    return text.split("const " + block + " := {")[1].split("\n}")[0]


def patch_gd_list(text, block, name, idx, fn):
    """the row NAME in const BLOCK: list number idx (RUNS: 2 = root; POS: 0 blue / 1 red) mapped by fn(list) -> list"""
    head, rest = text.split("const " + block + " := {", 1)
    body, tail = rest.split("\n}", 1)
    m = re.search(r'^(\t"%s": )(.*?)(,?)$' % re.escape(name), body, re.M)
    if m is None:
        return text, False
    val = json.loads(m.group(2))
    val[idx] = [round(v, 4) for v in fn(val[idx])]
    line = m.group(1) + json.dumps(val).replace(".0,", ",").replace(".0]", "]") + m.group(3)
    body = body[:m.start()] + line + body[m.end():]
    return head + "const " + block + " := {" + body + "\n}" + tail, True


def heads(sets, write):
    res = [x for x in F.heads(sets) if x["bad"]]
    jobs = {}
    for x in res:
        p, o, away, sh = plan_heads(x)
        print("HEADS %s %s %s gives ground %s px (cover %s)" % (x["set"], x["run"], o, sh, x["cover"]))
        jobs.setdefault(x["set"], []).append((x, p, o, away, sh))
    if not write:
        return 0
    for s, js in jobs.items():
        gd = layerdata_io.read(GD[s])   # NIGHTRED598: the table is two files
        table = None
        if s == "men":
            tp = PROTO / "layers/frames.json"
            table = json.loads(tp.read_text(encoding="utf-8"))
        for x, p, o, away, sh in js:
            run = x["run"]
            d = F.SETS[s] / "layers"
            for k, v in enumerate(sh):
                if v == 0:
                    continue
                lo = rgba(d / ("%s_%s_%d.webp" % (run, o, k)))
                new = shifted(lo, away * v)
                save(new, homes(s, "layers/%s_%s_%d.webp" % (run, o, k)))
                lp = rgba(d / ("%s_%s_%d.webp" % (run, p, k)))
                b_im, r_im = (lp, new) if p == "blue" else (new, lp)
                save(compose(s, run, k, b_im, r_im), homes(s, "%s_%d.webp" % (run, k)))
            dm = [away * v / PXM for v in sh]
            row = "%s_%s" % (run, o)
            if table is not None and row in table["runs"]:
                table["runs"][row]["root"] = [round(r + dm[i], 4) for i, r in enumerate(table["runs"][row]["root"])]
            gd, ok1 = patch_gd_list(gd, "RUNS", row, 2, lambda L: [r + dm[i] for i, r in enumerate(L)])
            gd, ok2 = patch_gd_list(gd, "POS", run, 0 if o == "blue" else 1, lambda L: [r + dm[i] for i, r in enumerate(L)])
            print("WROTE %s %s rows=%s pos=%s" % (s, run, ok1, ok2))
        layerdata_io.write(GD[s], gd)
        if table is not None:
            tp.write_text(json.dumps(table, indent=1), encoding="utf-8")
    return 0


def upper(sets, write):
    for s in sets:
        gd = layerdata_io.read(GD[s])   # NIGHTRED598: the table is two files
        runs = F.runs_of(s)
        table = json.loads((PROTO / "layers/frames.json").read_text(encoding="utf-8")) if s == "men" else None
        for run, (src, c, times) in sorted(runs.items()):
            if run != src or not re.match(r"^(blue|red)_rear_uppercut_landed(_r\d)?$", run):
                continue
            p = "blue" if run.startswith("blue_") else "red"
            o = "red" if p == "blue" else "blue"
            n = len(times)
            d = F.SETS[s] / "layers"
            if not (d / ("%s_%s_%d.webp" % (run, p, n - 1))).is_file():
                continue
            src_k = [k if k < c else min(k + 1, n - 1) for k in range(n)]
            print("UPPER %s %s %s frames %s" % (s, run, p, src_k))
            if not write:
                continue
            ims = [rgba(d / ("%s_%s_%d.webp" % (run, p, k))) for k in range(n)]
            for k in range(c, n):
                save(ims[src_k[k]], homes(s, "layers/%s_%s_%d.webp" % (run, p, k)))
                lo = rgba(d / ("%s_%s_%d.webp" % (run, o, k)))
                b_im, r_im = (ims[src_k[k]], lo) if p == "blue" else (lo, ims[src_k[k]])
                save(compose(s, run, k, b_im, r_im), homes(s, "%s_%d.webp" % (run, k)))
            row = "%s_%s" % (run, p)
            remap = lambda L: [L[src_k[i]] for i in range(len(L))]
            if table is not None and row in table["runs"]:
                table["runs"][row]["root"] = remap(table["runs"][row]["root"])
            gd, ok1 = patch_gd_list(gd, "RUNS", row, 2, remap)
            gd, ok2 = patch_gd_list(gd, "POS", run, 0 if p == "blue" else 1, remap)
            print("WROTE %s %s rows=%s pos=%s" % (s, run, ok1, ok2))
        if write:
            layerdata_io.write(GD[s], gd)
            if table is not None:
                (PROTO / "layers/frames.json").write_text(json.dumps(table, indent=1), encoding="utf-8")
    return 0


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("mode", choices=["heads", "upper"])
    ap.add_argument("--set", default="both")
    ap.add_argument("--write", action="store_true")
    a = ap.parse_args()
    sets = ["men", "women"] if a.set == "both" else [a.set]
    return heads(sets, a.write) if a.mode == "heads" else upper(sets, a.write)


if __name__ == "__main__":
    sys.exit(main())
