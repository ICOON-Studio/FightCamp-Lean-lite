"""MMAGEAR1D: a run's shipped (boxing) pictures over its new (MMA) ones, for the eye - one row each, every picture.
    python docs/mmagear1d/pair_sheet.py <T> <out.jpg> <row> [<row> ...]
<T> is tools/mmagear1_life.py's staging dir (<T>/m/img/layers/frames.json)."""
import json, sys
from pathlib import Path
from PIL import Image, ImageDraw
ROOT = Path(__file__).resolve().parents[2]
T, out, rows = Path(sys.argv[1]), sys.argv[2], sys.argv[3:]
L = json.loads((T / "m/img/layers/frames.json").read_text())["runs"]
S = 200
n = max(len(L[r]["files"]) for r in rows)
sheet = Image.new("RGB", (n * S, len(rows) * 2 * S), (90, 90, 96))
d = ImageDraw.Draw(sheet)
for j, r in enumerate(rows):
    for i, f in enumerate(L[r]["files"]):
        for k, p in enumerate([ROOT / "assets/fight4/men/life" / ("%s_%d.webp" % (r, i)), T / "m/img/layers" / f]):
            if p.exists():
                im = Image.open(p).convert("RGBA").resize((S, S))
                sheet.paste(im, (i * S, (2 * j + k) * S), im)
    d.text((4, 2 * j * S + 2), r + " shipped (top) / new (below)", fill=(255, 255, 255))
sheet.save(out, quality=85)
