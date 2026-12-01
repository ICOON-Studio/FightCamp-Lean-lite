"""animo_ans_sheets.py - ANIMOANS1 (S591): each answer run against the punch it answers, as the page would line them up.

    python tools/animo_ans_sheets.py <out_dir> [answer=attack_family ...]

Each man is his own one-man layer (proto/twohands/img/layers), placed by fight4_layers.js tradePlan's rule: on the spot the
page's guard picture gives that range (blue_guard_bob[_r<d>]), the attacker moved by his own movement TOWARD the other man
only, the defender by his own movement; the two runs lined up on their contact frames. The attacker is red, from his LANDED
run (his glove goes where the head was); the defender is blue, from blue_ans_<answer>. Under each column: the time from the
contact. At the contact the part masks (img/anim/<run>_<k>_mask.png) say where red's punching arm lands: on blue's head
(px), on blue's arms (px). A slip / roll works when the head count is 0; a block when the arm count is above 0 and the head
count is 0. Prints ANS_SHEET <answer><range> v <attack>: head <n> px, arms <n> px -> <verdict>.
"""
from __future__ import annotations

import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
LAY = ROOT / "proto/twohands/img/layers"
ANIM = ROOT / "proto/twohands/img/anim"
PAIRS = {"slip": "cross", "roll": "lead_hook", "blockhigh": "jab", "blocklow": "body_jab"}
# tools/pics2d_mask.gd PART: blue lead, rear, legs, torso; red lead, rear, legs, torso; blue head, red head
BLUE_HEAD, BLUE_ARMS = (0, 128, 255), [(255, 0, 0), (0, 255, 0)]
RED_ARMS = [(255, 0, 255), (0, 255, 255)]
RANGES = {3: "", 2: "_r2", 1: "_r1"}
GLOVE_PX = 26   # a glove is about 0.17 m long: 26 px at the web size (152 px a metre)
TIMES = [-0.30, -0.20, -0.13, -0.08, -0.04, 0.0, 0.06, 0.12, 0.20, 0.30]


def font(px):
    try:
        return ImageFont.truetype("segoeui.ttf", px)
    except OSError:
        return ImageFont.load_default()


def near(offs, t):
    return min(range(len(offs)), key=lambda i: abs(offs[i] - t))


def colour_mask(path: Path, cols) -> np.ndarray:
    a = np.array(Image.open(path).convert("RGBA"))
    m = np.zeros(a.shape[:2], bool)
    for c in cols:
        m |= (a[:, :, 0] == c[0]) & (a[:, :, 1] == c[1]) & (a[:, :, 2] == c[2]) & (a[:, :, 3] >= 128)
    return m


def shift(m: np.ndarray, dx: int) -> np.ndarray:
    out = np.zeros_like(m)
    if dx >= 0:
        out[:, dx:] = m[:, : m.shape[1] - dx]
    else:
        out[:, :dx] = m[:, -dx:]
    return out


def main() -> None:
    out = Path(sys.argv[1])
    out.mkdir(parents=True, exist_ok=True)
    pairs = dict(PAIRS)
    at, alias = {}, {}
    for a in sys.argv[2:]:
        if a.startswith("contact="):   # contact=<answer>:<k>: try another contact frame of the answer run
            for p in a[8:].split(","):
                at[p.split(":")[0]] = int(p.split(":")[1])
        elif a.startswith("run="):   # run=<answer>:<other answer run stem>: draw another run as that answer (a trial)
            for p in a[4:].split(","):
                alias[p.split(":")[0]] = p.split(":")[1]
        elif "=" in a:
            k, v = a.split("=", 1)
            pairs[k] = v
    L = json.loads((LAY / "frames.json").read_text(encoding="utf-8"))
    ppm = float(L["camera"]["px_per_m"])
    runs = L["runs"]
    amap = json.loads((ANIM / "frames.json").read_text(encoding="utf-8"))["runs"]
    report = {}
    for ans, fam in pairs.items():
        for d, s in RANGES.items():
            dr, ar = runs.get(f"blue_ans_{alias.get(ans, ans)}{s}_blue"), runs.get(f"red_{fam}_landed{s}_red")
            gb, gr = runs.get(f"blue_guard_bob{s}_blue"), runs.get(f"blue_guard_bob{s}_red")
            if not (dr and ar and gb and gr):
                print(f"ANS_SHEET {ans}{s} v {fam}: missing a run")
                continue
            sp = {"blue": gb["root"][0], "red": gr["root"][0]}
            dc, ac = at.get(ans, dr["contact"]), ar["contact"]
            d_off = [o - dr["offs"][dc] for o in dr["offs"]]
            tiles, counts = [], None
            for t in TIMES:
                ia, idf = near(ar["offs"], t), near(d_off, t)
                tow = max(0.0, ar["root"][ia] - ar["root"][0])
                want_r = sp["red"] + tow
                want_b = sp["blue"] + (dr["root"][idf] - dr["root"][0])
                dxr = round((want_r - ar["root"][ia]) * ppm)
                dxb = round((want_b - dr["root"][idf]) * ppm)
                pb = Image.open(LAY / dr["files"][idf]).convert("RGBA")
                pr = Image.open(LAY / ar["files"][ia]).convert("RGBA")
                W, H = pb.size
                canvas = Image.new("RGBA", (W, H), (255, 255, 255, 255))
                canvas.alpha_composite(pb, (dxb, 0))
                canvas.alpha_composite(pr, (dxr, 0))   # the attacker drawn in front: a glove on the head shows on the head
                if abs(t) < 1e-6:   # the contact: where red's punching arm lands
                    rm = shift(colour_mask(ANIM / amap[ar["of"]]["masks"][ia], RED_ARMS), dxr)
                    cols = np.where(rm.any(axis=0))[0]
                    if cols.size:   # the GLOVE: the front GLOVE_PX of red's arms (he punches toward +x), not the forearm beside it
                        rm[:, : max(0, int(cols.max()) - GLOVE_PX)] = False
                    bh = shift(colour_mask(ANIM / amap[dr["of"]]["masks"][idf], [BLUE_HEAD]), dxb)
                    ba = shift(colour_mask(ANIM / amap[dr["of"]]["masks"][idf], BLUE_ARMS), dxb)
                    counts = (int((rm & bh).sum()), int((rm & ba).sum()))
                tiles.append((t, canvas.crop((40, 40, W - 40, H - 60)).convert("RGB")))
            tw, th = tiles[0][1].size
            sheet = Image.new("RGB", (tw * len(tiles), th + 40), (38, 46, 62))
            dw = ImageDraw.Draw(sheet)
            for k, (t, im) in enumerate(tiles):
                sheet.paste(im, (k * tw, 0))
                dw.text((k * tw + 6, th + 8), "contact" if abs(t) < 1e-6 else f"{t:+.2f} s", fill=(255, 215, 120) if abs(t) < 1e-6 else (220, 220, 220), font=font(18))
            head, arms = counts
            works = (head == 0) if ans in ("slip", "roll") else (arms > 0 and head == 0)
            verdict = "works" if works else ("glove ON the head" if head else "glove meets nothing")
            dw.text((6, 6), f"blue {ans}{s or ' (Long)'} v red {fam} landed: head {head} px, arms {arms} px -> {verdict}", fill=(20, 20, 20), font=font(18))
            name = f"sheet_{ans}{s or '_r3'}_v_{fam}.jpg"
            sheet.save(out / name, quality=88)
            report[f"{ans}{s}"] = {"attack": f"red_{fam}_landed{s}", "head_px": head, "arms_px": arms, "verdict": verdict, "sheet": name}
            print(f"ANS_SHEET {ans}{s or '_r3'} v {fam}: head {head} px, arms {arms} px -> {verdict} ({name})")
    (out / "sheets.json").write_text(json.dumps(report, indent=1), encoding="utf-8")


if __name__ == "__main__":
    main()
