"""Side-by-side sheet of the three HUDFX1 directions (rows) x frames a / b / c (columns)."""
from PIL import Image, ImageDraw, ImageFont
import pathlib
M = pathlib.Path(r"E:/FightCamp/Lean/ops/previews/s596_hudfx/mock")
OUT = pathlib.Path(r"E:/FightCamp/Lean/ops/previews/s596_hudfx/hudfx1_sheet.png")
rows = [("A", "TV broadcast", "A_tv"), ("B", "Card table", "B_table"), ("C", "Bold arcade", "C_arcade")]
cols = [("a", "His lead, the hand", "a_lead"), ("b", "Right after an exchange", "b_after"), ("c", "A crit lands", "c_crit")]
TW, TH, LW, HH, GAP = 560, 315, 240, 96, 34
W = LW + 3 * TW + 2 * 8; H = HH + 3 * (TH + GAP)
img = Image.new("RGB", (W, H), (12, 14, 20)); d = ImageDraw.Draw(img)
def font(sz, bold=True):
    for f in (r"C:\Windows\Fonts\bahnschrift.ttf", r"C:\Windows\Fonts\segoeuib.ttf"):
        try: return ImageFont.truetype(f, sz)
        except OSError: pass
    return ImageFont.load_default()
F1, F2, F3 = font(30), font(22), font(18)
d.text((20, 14), "HUDFX1 - three directions for the fight screen (owner picks one)", font=F1, fill=(255, 211, 77))
for ci, (k, t, _) in enumerate(cols):
    d.text((LW + ci * (TW + 8) + 6, HH - 26), "(%s) %s" % (k, t), font=F3, fill=(200, 210, 230))
for ri, (k, t, stem) in enumerate(rows):
    y = HH + ri * (TH + GAP) + 6
    d.text((20, y + 110), k, font=font(64), fill=(255, 255, 255))
    d.text((20, y + 190), t, font=F2, fill=(200, 210, 230))
    for ci, (_, _, suf) in enumerate(cols):
        p = M / ("%s_%s.png" % (stem, suf))
        th = Image.open(p).convert("RGB").resize((TW, TH), Image.LANCZOS)
        img.paste(th, (LW + ci * (TW + 8), y))
img.save(OUT)
print(OUT, img.size)
