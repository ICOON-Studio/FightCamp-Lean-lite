"""exchflow_trace.py - EXCHFLOW1 (S596): the trace half of tools/exchflow_frames.py (500-line rule).

A trace (tests/fight4_flow_check.gd, the ring's every picture and wait in order) is replayed onto a 1920-wide screen at half
size: after every picture the men's silhouette (alpha > 128). The jump between two drawn states is the robust Hausdorff
distance (99.5th percentile, both ways) in px of the 1920x1080 screen. A CUT is a change of run / plan / loop between two
states; the biggest cut jump and the biggest jump into the wait loop (the exchange's end -> the stance) are what the eye
reads as a snap.
"""
import json
import re
from pathlib import Path

import numpy as np
from PIL import Image
import cv2


def distance_transform_edt(free):
    """distance of every pixel to the nearest False pixel (cv2: the distance to the nearest zero)"""
    return cv2.distanceTransform(free.astype(np.uint8), cv2.DIST_L2, 5)

ROOT = Path(__file__).resolve().parents[1]
SC = 0.5            # the replay's scale (1920 -> 960)
MEN = 700.0
TOP = 6.0
_img = {}


def res(p):
    return ROOT / p.replace("res://", "")


def sil(path, w):
    key = (path, w)
    if key not in _img:
        if len(_img) > 3000:
            _img.clear()
        im = Image.open(res(path)).convert("RGBA").transpose(Image.FLIP_LEFT_RIGHT)
        im = im.resize((max(1, int(w * SC)), int(MEN * SC)), Image.NEAREST)
        _img[key] = np.asarray(im)[..., 3] > 128
    return _img[key]


def put(canvas, a, x):
    x0 = int(round(x * SC))
    y0 = int(round(TOP * SC))
    h, w = a.shape
    cx0, cx1 = max(0, x0), min(canvas.shape[1], x0 + w)
    if cx1 <= cx0:
        return
    canvas[y0:y0 + h, cx0:cx1] |= a[:, cx0 - x0:cx1 - x0]


def run_of(path):
    n = Path(path).stem
    n = re.sub(r"_(blue|red)_\d+$", "", n)
    return re.sub(r"_\d+$", "", n)


def jump(a, b):
    if not a.any() or not b.any():
        return 0.0
    da = distance_transform_edt(~a)
    db = distance_transform_edt(~b)
    x = np.percentile(da[b], 99.5)
    y = np.percentile(db[a], 99.5)
    return float(max(x, y)) / SC


def replay(tr):
    st = {"mode": "", "men": None, "lb": None, "lr": None}
    out = []
    H, Wd = int(720 * SC), int(1920 * SC)
    prev = None
    prev_tag = ""
    beat = ""
    tr = [x for x in tr if x[0] != "wait" or float(x[1]) > 0]
    for n, x in enumerate(tr):
        k = x[0]
        if k == "beat":
            beat = "%s#%s" % (x[3], x[1])
            continue
        if k not in ("men", "pair", "life"):
            continue
        if k == "men":
            st["mode"] = "men"
            st["men"] = (x[1], x[2], x[3])
            tag = "run:" + run_of(x[1])
        elif k == "pair":
            st["mode"] = "lay"
            st["lb"] = (x[1], x[2])
            st["lr"] = (x[3], x[4])
            fb = run_of(x[1])
            tag = "plan:" + ("tail" if "guard_bob" in fb else beat)
        else:
            if st["mode"] != "lay":
                st["lb"] = st["lr"] = None
            st["mode"] = "lay"
            st["lb" if int(x[1]) == 0 else "lr"] = (x[2], x[3])
            tag = "life"
            nx = tr[n + 1] if n + 1 < len(tr) else None
            if int(x[1]) == 0 and nx is not None and nx[0] == "life" and int(nx[1]) == 1:
                continue   # the loop draws both men in one tick: one state
        c = np.zeros((H, Wd), bool)
        if st["mode"] == "men":
            p, px, w = st["men"]
            put(c, sil(p, w), px)
        else:
            for s in ("lb", "lr"):
                if st[s] is not None:
                    put(c, sil(st[s][0], MEN), st[s][1])
        if st["mode"] == "lay" and (st["lb"] is None or st["lr"] is None):
            continue   # the trace's first loop picture: one man drawn so far (not a state the screen shows)
        if prev is not None:
            out.append({"j": jump(prev, c), "from": prev_tag, "to": tag, "cut": prev_tag != tag})
        prev, prev_tag = c, tag
    return out


def trace_main(path, out_json=None):
    tr = json.loads(Path(path).read_text(encoding="utf-8"))
    J = replay(tr)
    cuts = [j for j in J if j["cut"]]
    inrun = [j for j in J if not j["cut"]]
    into_life = [j for j in cuts if j["to"] == "life"]
    big = max(J, key=lambda j: j["j"]) if J else {"j": 0}
    print("JUMPS %s states=%d biggest=%.0f px (%s -> %s) cut_max=%.0f into_wait_max=%.0f in_run_p95=%.0f in_run_max=%.0f" % (
        Path(path).stem, len(J) + 1, big["j"], big.get("from"), big.get("to"),
        max([j["j"] for j in cuts] or [0]), max([j["j"] for j in into_life] or [0]),
        float(np.percentile([j["j"] for j in inrun], 95)) if inrun else 0, max([j["j"] for j in inrun] or [0])))
    seen = set()
    for j in sorted(cuts, key=lambda j: -j["j"]):
        if (j["from"], j["to"]) in seen:
            continue
        seen.add((j["from"], j["to"]))
        print("CUT %.0f px  %s -> %s" % (j["j"], j["from"], j["to"]))
        if len(seen) >= 12:
            break
    for j in sorted(inrun, key=lambda j: -j["j"])[:4]:
        print("IN %.0f px  %s" % (j["j"], j["from"]))
    if out_json:
        Path(out_json).write_text(json.dumps(J), encoding="utf-8")
    return 0
