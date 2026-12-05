"""OVERHAND2 (copy of OVERHAND1's): frames of one run side by side (cropped to the men) -> png.  python strip.py <dir> <run> <out.png> [scale]"""
import sys, json
from PIL import Image, ImageDraw
d, run, out = sys.argv[1], sys.argv[2], sys.argv[3]; sc = float(sys.argv[4]) if len(sys.argv) > 4 else 0.5
fr = json.load(open(d + '/frames.json'))['runs'][run]
ims = [Image.open(d + '/' + f).convert('RGBA') for f in fr['files']]
bb = None
for im in ims:
    b = im.getchannel('A').getbbox()
    if b: bb = b if bb is None else (min(bb[0], b[0]), min(bb[1], b[1]), max(bb[2], b[2]), max(bb[3], b[3]))
ims = [im.crop(bb) for im in ims]
w, h = int(ims[0].width * sc), int(ims[0].height * sc)
sheet = Image.new('RGB', (w * len(ims), h + 22), 'white'); dr = ImageDraw.Draw(sheet)
for i, im in enumerate(ims):
    bg = Image.new('RGBA', im.size, (235, 235, 235, 255)); bg.alpha_composite(im)
    sheet.paste(bg.convert('RGB').resize((w, h)), (i * w, 22))
    dr.text((i * w + 4, 4), '%s%+.2fs' % ('CONTACT ' if i == fr['contact'] else '', fr['offs'][i]), fill='red' if i == fr['contact'] else 'black')
sheet.save(out); print(out, sheet.size)
