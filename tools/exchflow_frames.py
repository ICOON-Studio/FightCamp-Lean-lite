"""exchflow_frames.py - EXCHFLOW1 (S596): frame checks over the fight4 pictures (assets/fight4/men + women).

  python tools/exchflow_frames.py heads [--set men|women|both] [--json out.json]
      Glove through a head: for every pair run that has its two one-man layers (layers/<run>_blue_<k> / _red_<k>; they
      composite to the pair picture, same camera), the PUNCHER's pixels over the OTHER man's head (the top HEAD_PX rows of
      his silhouette, his head's columns), his own head left out. A frame other than the contact frame that covers more of
      the head than the contact frame by MARGIN px (and at least MIN_PX) is an offender: the glove is past the contact
      point, i.e. through the head. Prints HEADS set=<s> runs=<n> offenders=<n> and one OFFENDER line each.
  python tools/exchflow_frames.py trace <trace.json> [--json out.json]
      A bout as the ring drew it (tests/fight4_flow_check.gd writes the trace): guard frames and waits between two
      punches of one combination, and the biggest jump between two drawn pictures (px on the 1920x1080 screen): the
      silhouette of the men, robust Hausdorff (99.5th percentile) between consecutive drawn states.
"""
import argparse
import json
import re
import sys
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
SETS = {"men": ROOT / "assets/fight4/men", "women": ROOT / "assets/fight4/women"}
PICS = {"men": ROOT / "scripts/ui/fight4/Fight4Pics.gd", "women": ROOT / "scripts/ui/fight4/Fight4PicsW.gd"}
HEAD_PX = 40      # a man is ~260 px tall in a 480 px frame: the head is the top ~40 px
MIN_PX = 120
MARGIN = 80
_cache = {}


def runs_of(s):
    txt = PICS[s].read_text(encoding="utf-8")
    out = {}
    for m in re.finditer(r'^\t"([a-z0-9_]+)": \["([a-z0-9_]+)", (-?\d+), \[([^\]]*)\]\]', txt, re.M):
        out[m.group(1)] = (m.group(2), int(m.group(3)), [float(x) for x in m.group(4).split(",")])
    return out


def alpha(p):
    if p not in _cache:
        if len(_cache) > 4000:
            _cache.clear()
        _cache[p] = np.asarray(Image.open(p).convert("RGBA"))[..., 3] > 128
    return _cache[p]


def head_box(a):
    ys, xs = np.nonzero(a)
    if ys.size == 0:
        return None
    top = ys.min()
    band = a[top:top + 28]
    cols = np.nonzero(band.any(axis=0))[0]
    return top, top + HEAD_PX, max(0, cols.min() - 4), cols.max() + 5


def cover(att, de):
    """the puncher's pixels over the other man's head, his own head left out"""
    hb = head_box(de)
    if hb is None:
        return 0
    t, b, l, r = hb
    a = att.copy()
    own = head_box(att)
    if own is not None:
        a[own[0]:own[1], own[2]:own[3]] = False
    return int((a[t:b, l:r] & de[t:b, l:r]).sum())


def heads(sets):
    res = []
    for s in sets:
        d = SETS[s]
        for run, (src, contact, times) in sorted(runs_of(s).items()):
            if run != src or contact < 0 or not any(w in run for w in ("_landed", "_blocked", "_missed", "_short", "_ko")):
                continue
            if "_getup" in run or run.endswith("_ko"):
                continue
            puncher = "blue" if run.startswith("blue_") else "red"
            other = "red" if puncher == "blue" else "blue"
            cov = []
            ok = True
            for k in range(len(times)):
                pa, pb = d / "layers" / ("%s_%s_%d.webp" % (run, puncher, k)), d / "layers" / ("%s_%s_%d.webp" % (run, other, k))
                if not pa.is_file() or not pb.is_file():
                    ok = False
                    break
                cov.append(cover(alpha(pa), alpha(pb)))
            if not ok or not cov:
                continue
            c = cov[min(contact, len(cov) - 1)]
            bad = [k for k, v in enumerate(cov) if k != contact and v >= MIN_PX and v > c + MARGIN]
            res.append({"set": s, "run": run, "contact": contact, "at_contact": c, "cover": cov, "bad": bad})
    return res


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("mode", choices=["heads", "trace"])
    ap.add_argument("path", nargs="?")
    ap.add_argument("--set", default="both")
    ap.add_argument("--json")
    a = ap.parse_args()
    if a.mode == "heads":
        sets = ["men", "women"] if a.set == "both" else [a.set]
        res = heads(sets)
        off = [x for x in res if x["bad"]]
        for x in off:
            print("OFFENDER %s %s contact=%d at_contact=%d bad=%s cover=%s" % (x["set"], x["run"], x["contact"], x["at_contact"],
                  ",".join("%d:%d" % (k, x["cover"][k]) for k in x["bad"]), x["cover"]))
        print("HEADS set=%s runs=%d offenders=%d" % (a.set, len(res), len(off)))
        if a.json:
            Path(a.json).write_text(json.dumps(res, indent=1), encoding="utf-8")
        return 0
    from exchflow_trace import trace_main   # the trace half lives beside this file (500-line rule)
    return trace_main(a.path, a.json)


if __name__ == "__main__":
    sys.exit(main())
