"""mmagear1_sheet.py - MMAGEAR1C (S609): the stage sheet - EVERY men's run the MMA page draws (docs/mmagear1/page_runs.json),
one tile a run (its contact frame, else its middle one), as the page draws it (men_mma, else the boxing picture).

    python tools/mmagear1_sheet.py docs/mmagear1/stage_all_runs.jpg
    python tools/mmagear1_sheet.py waiting=1 docs/mmagear1d/stage_waiting.jpg   (MMAGEAR1D: the waiting runs)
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


def waiting(out: str) -> int:
    """MMAGEAR1D: every waiting run - the page's wait_lg / wait_lg_r2 (two-man) and each .exe life_* row (one man) - its middle picture
    as the MMA page / the .exe draws it (the MMA copy, else the boxing one, labelled red)."""
    game_box, game_mma = ROOT / "assets" / "fight4" / "men" / "life", ROOT / "assets" / "fight4" / "men_mma" / "life"
    table = json.loads((BOX / "frames.json").read_text())["runs"]
    tiles = [(r, table[r]["files"][len(table[r]["files"]) // 2]) for r in ("wait_lg", "wait_lg_r2")]
    rows: dict = {}
    for p in game_box.glob("life_*.webp"):
        rows.setdefault(p.stem.rsplit("_", 1)[0], []).append(p.name)
    for r in sorted(rows):
        fs = sorted(rows[r], key=lambda n: int(n.rsplit("_", 1)[1].split(".")[0]))
        tiles.append((r, fs[len(fs) // 2]))
    n_rows = (len(tiles) + COLS - 1) // COLS
    sheet = Image.new("RGB", (COLS * TW, n_rows * TH), (78, 78, 82))
    d = ImageDraw.Draw(sheet)
    boxing = 0
    for i, (run, f) in enumerate(tiles):
        mma = (MMA / f) if run.startswith("wait_") else (game_mma / f)
        p = mma if mma.exists() else ((BOX / f) if run.startswith("wait_") else (game_box / f))
        boxing += p != mma
        im = Image.open(p).convert("RGBA")
        bb = im.getbbox()
        if bb:
            im = im.crop(bb)
        im.thumbnail((TW - 6, TH - 22))
        x, y = (i % COLS) * TW, (i // COLS) * TH
        sheet.paste(im, (x + (TW - im.width) // 2, y + 2), im)
        d.text((x + 4, y + TH - 16), run[:38], fill=(255, 255, 255) if p == mma else (255, 80, 80))
    sheet.save(out, "JPEG", quality=82)
    print("MMAGEAR1_SHEET waiting runs=%d boxing=%d -> %s" % (len(tiles), boxing, out))
    return 0


def main() -> int:
    if "waiting=1" in sys.argv:
        return waiting([a for a in sys.argv[1:] if a != "waiting=1"][0])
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
