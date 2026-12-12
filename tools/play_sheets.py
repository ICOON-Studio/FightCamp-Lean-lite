"""S617: the pictures of tools/play_through.gd on sheets of 3 x 4 with their number: python tools/play_sheets.py <dir> [from to]"""
import glob, os, sys
from PIL import Image, ImageDraw
d = sys.argv[1]
fs = sorted(glob.glob(os.path.join(d, 'f*.jpg')))
if len(sys.argv) > 3: fs = fs[int(sys.argv[2]):int(sys.argv[3])]
W, H = 640, 360
for s in range(0, len(fs), 12):
    im = Image.new('RGB', (W * 3, H * 4))
    for i, f in enumerate(fs[s:s + 12]):
        p = Image.open(f).resize((W, H)); ImageDraw.Draw(p).text((300, 4), os.path.basename(f)[:-4], fill=(255, 255, 0))
        im.paste(p, ((i % 3) * W, (i // 3) * H))
    im.save(os.path.join(d, 'sheet_%02d.jpg' % (s // 12)), quality=80)
print(len(fs), 'pictures')
