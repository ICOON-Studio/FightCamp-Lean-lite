"""MMAGEAR1D: the .exe before / after still from tools/pics2d_life_film.gd stills (hidden desktop, 1920x1080, the men's house bout
waiting on the player's pick; before = the boxing life pictures, after = the same film with mma: the MMA kit's copies).
    python docs/mmagear1d/make_exe_still.py <before_dir> <after_dir> <out.jpg> [shot names, default m_think_1,m_think_2]"""
import sys
from PIL import Image, ImageDraw
b, a, out = sys.argv[1:4]
shots = (sys.argv[4] if len(sys.argv) > 4 else "m_think_1,m_think_2").split(",")
CROP = (300, 0, 1620, 820)
w, h = (CROP[2] - CROP[0]) // 2, (CROP[3] - CROP[1]) // 2
S = Image.new("RGB", (2 * w, len(shots) * h))
d = ImageDraw.Draw(S)
for j, s in enumerate(shots):
    for i, (src, lab) in enumerate(((b, "BEFORE - .exe, waiting (boxing kit)"), (a, "AFTER - .exe, waiting (MMA kit)"))):
        S.paste(Image.open("%s/%s.png" % (src, s)).convert("RGB").crop(CROP).resize((w, h)), (i * w, j * h))
        d.rectangle((i * w, j * h, i * w + 300, j * h + 22), fill=(0, 0, 0))
        d.text((i * w + 8, j * h + 5), lab + " " + s, fill=(255, 255, 255))
S.save(out, quality=88)
print("EXE_STILL", out)
