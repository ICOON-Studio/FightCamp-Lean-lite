"""mmagear1_sheet.py - MMAGEAR1C (S609): the stage sheet - EVERY men's run the MMA page draws (docs/mmagear1/page_runs.json),
one tile a run (its contact frame, else its middle one), as the page draws it (men_mma, else the boxing picture).

    python tools/mmagear1_sheet.py docs/mmagear1/stage_all_runs.jpg
"""
from __future__ import annotations

import json
import sys
from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
MMA = ROOT / "proto" / "mmaduel" / "web" / "img" / "men_mma" / "anim"
BOX = ROOT / "proto" / "twohands" / "img" / "anim"
TW, TH, COLS = 240, 190, 16


def main() -> int:
    runs = json.loads((ROOT / "docs" / "mmagear1" / "page_runs.json").read_text())["runs"]
    table = json.loads((BOX / "frames.json").read_text())["runs"]
    rows = (len(runs) + COLS - 1) // COLS
    sheet = Image.new("RGB", (COLS * TW, rows * TH), (78, 78, 82))
    d = ImageDraw.Draw(sheet)
    boxing = 0
    for i, run in enumerate(runs):
        row = table[run]
        k = int(row.get("contact", -1))
        k = k if 0 <= k < len(row["files"]) else len(row["files"]) // 2
        f = row["files"][k]
        p = MMA / f if (MMA / f).exists() else BOX / f
        boxing += p.parent == BOX
        im = Image.open(p).convert("RGBA")
        im.thumbnail((TW - 6, TH - 22))
        x, y = (i % COLS) * TW, (i // COLS) * TH
        sheet.paste(im, (x + (TW - im.width) // 2, y + 2), im)
        d.text((x + 4, y + TH - 16), run[:38], fill=(255, 255, 255) if p.parent == MMA else (255, 80, 80))
    sheet.save(sys.argv[1], "JPEG", quality=82)
    print("MMAGEAR1_SHEET runs=%d boxing=%d -> %s" % (len(runs), boxing, sys.argv[1]))
    return 0


if __name__ == "__main__":
    sys.exit(main())
