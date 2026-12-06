"""liveguard4_sheet.py - LIVEGUARD4 (S602): a contact sheet of rendered runs (every picture, flipped as the page shows it,
on the film's canvas colour), the time under each, for going through a run picture by picture with the file tool.

    python tools/liveguard4_sheet.py <frames_dir> <out.jpg> <run>[,<run>...] [h=300] [cols=9]
"""
import json
import sys
from pathlib import Path

from PIL import Image, ImageDraw

BG = (95, 104, 120, 255)


def main():
    d = Path(sys.argv[1]); out = sys.argv[2]; names = sys.argv[3].split(",")
    o = dict(a.split("=") for a in sys.argv[4:] if "=" in a); H = int(o.get("h", 300)); C = int(o.get("cols", 9))
    runs = json.loads((d / "frames.json").read_text())["runs"]
    tiles = []
    box = None
    for n in names:
        row = runs[n]
        for f, t in zip(row["files"], row["offs"]):
            im = Image.open(d / f).convert("RGBA")
            if box is None:
                b = im.getbbox(); box = (max(b[0] - 60, 0), max(b[1] - 30, 0), min(b[2] + 60, im.size[0]), min(b[3] + 20, im.size[1]))
            c = Image.new("RGBA", im.size, BG); c.alpha_composite(im)
            c = c.crop(box).transpose(Image.FLIP_LEFT_RIGHT).convert("RGB")
            c = c.resize((int(c.size[0] * H / c.size[1]), H))
            ImageDraw.Draw(c).text((4, 4), "%s %.2f" % (n.replace("_r2", "").replace("_r1", ""), float(t)), fill=(255, 255, 0))
            tiles.append(c)
    w = tiles[0].size[0]; rows = (len(tiles) + C - 1) // C
    S = Image.new("RGB", (w * C, H * rows), (30, 30, 30))
    for i, t in enumerate(tiles):
        S.paste(t, ((i % C) * w, (i // C) * H))
    S.save(out, quality=80)
    print("LG4_SHEET", out, len(tiles), "pictures")


if __name__ == "__main__":
    main()
