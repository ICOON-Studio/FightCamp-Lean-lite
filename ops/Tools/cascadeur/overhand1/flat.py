"""OVERHAND1: picture(s) onto white, side by side, scaled to one height -> png.  python flat.py <out.png> <height> <img>..."""
import sys
from PIL import Image
out, H, fs = sys.argv[1], int(sys.argv[2]), sys.argv[3:]
ims = []
for f in fs:
    a = Image.open(f).convert('RGBA'); bg = Image.new('RGBA', a.size, (255, 255, 255, 255)); bg.alpha_composite(a)
    ims.append(bg.convert('RGB').resize((int(a.width * H / a.height), H)))
s = Image.new('RGB', (sum(i.width for i in ims), H), 'white'); x = 0
for i in ims: s.paste(i, (x, 0)); x += i.width
s.save(out); print(out, s.size)
