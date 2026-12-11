"""PRACTICE2 (S615): the still of each punch at contact, from the two films' own frames.

The films print one FILMEVENT line per thrown punch with the second it resolved at; this takes the frame one 30th of a
second before that (the glove at the leather), writes it as a still, and tiles the lot - camera A beside camera B - into
one sheet so the pair of lenses can be read punch for punch.

  python tools/practice2_stills.py <frames_a> <frames_b> <out_dir> <name> <log_a> <log_b> [--cols 2] [--cell 640]
"""
import re
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

EVENT = re.compile(r'FILMEVENT you \[([\d.]+), "(\w+)", "(\w+)", "(\w+)", ([\d.]+)\]')
WANT = {"fp_jab": "jab", "fp_cross": "cross", "fp_lead_hook": "lead hook", "fp_rear_hook": "rear hook",
        "fp_uppercut": "rear uppercut", "fp_upper_l": "lead uppercut", "fp_overhand": "overhand",
        "fp_slip_l": "slip left", "fp_slip_r": "slip right", "fp_pull": "pull back", "fp_duck": "duck in"}


def events(log):
    out = []
    for line in Path(log).read_text(errors="ignore").splitlines():
        m = EVENT.search(line)
        if m:
            out.append((float(m.group(1)), m.group(2), m.group(4), m.group(5)))
    return out


def main():
    fa, fb, out_dir, name = sys.argv[1], sys.argv[2], Path(sys.argv[3]), sys.argv[4]
    logs = sys.argv[5:7]
    cols = int(sys.argv[sys.argv.index("--cols") + 1]) if "--cols" in sys.argv else 2
    cell = int(sys.argv[sys.argv.index("--cell") + 1]) if "--cell" in sys.argv else 640
    back = 1          # frames before the resolve: the glove at the leather
    ea, eb = events(logs[0]), events(logs[1])
    out_dir.mkdir(parents=True, exist_ok=True)
    try:
        font = ImageFont.truetype("arialbd.ttf", max(15, cell // 30))
    except OSError:
        font = ImageFont.load_default()
    tiles = []
    for i, e in enumerate(ea):
        if not e[2].startswith(("landed", "missed", "blocked", "defence")):
            continue
        row = []
        for frames in (fa, fb):
            n = max(1, round(e[0] * 30.0) - back)
            f = Path(frames) / ("f_%04d.jpg" % (n - 1))
            if not f.exists():
                f = Path(frames) / ("f_%04d.jpg" % max(0, n - 2))
            row.append(Image.open(f).convert("RGB").resize((cell, int(cell * 9 / 16))) if f.exists() else None)
        tiles.append((i, e, row))
    w, h = cell, int(cell * 9 / 16)
    cap = max(24, cell // 22)
    sheet = Image.new("RGB", (cols * w, len(tiles) * (h + cap)), (12, 13, 17))
    d = ImageDraw.Draw(sheet)
    stills = out_dir / (name + "_stills")
    stills.mkdir(parents=True, exist_ok=True)
    for r, (i, e, row) in enumerate(tiles):
        t, act, outcome, off = e
        for c, img in enumerate(row):
            if img is None:
                continue
            side = "A" if c == 0 else "B"
            sheet.paste(img, (c * w, r * (h + cap) + cap))
            img.save(stills / ("%02d_%s_%s_%s.jpg" % (i, side, WANT.get(act, act).replace(" ", "_"), outcome)))
        d.text((6, r * (h + cap) + 2), "%s   %s   off %.2f m   at %.2f s   (A left, B right)" % (
            WANT.get(act, act), outcome, float(off), t), fill=(235, 235, 240), font=font)
    out = out_dir / (name + ".jpg")
    sheet.save(out, quality=88)
    print("STILLS %d punches -> %s (+ %d singles in %s)" % (len(tiles), out, 2 * len(tiles), stills))
    for r, (i, e, row) in enumerate(tiles):
        print("STILL %2d %-14s %-8s %s off %s" % (i, WANT.get(e[1], e[1]), e[2], "%.2f" % e[0], e[3]))


if __name__ == "__main__":
    main()
