"""OVERHAND3: the pose sheet for the owner - rows of one landed run on the ring camera, the same moments side by side.
  python sheet.py <out.png> "<row label>=<frames dir>:<run>" ... [offs=-0.2,-0.13,-0.08,-0.04,0,0.12] [title=...]
Each dir holds frames.json (runs[run].files / offs / contact) and the pictures. The frame nearest each moment is used; every
row is cropped to the two men (one box for the whole sheet row), on light grey; the contact column is tinted."""
import json, sys
from PIL import Image, ImageDraw, ImageFont

out = sys.argv[1]
rows, offs, title = [], [-0.2, -0.13, -0.08, -0.04, 0.0, 0.12], 'OVERHAND - round 3 poses'
for a in sys.argv[2:]:
    if a.startswith('offs='): offs = [float(x) for x in a[5:].split(',')]
    elif a.startswith('title='): title = a[6:]
    else:
        lab, rest = a.split('=', 1); d, run = rest.rsplit(':', 1); rows.append((lab, d, run))
NAMES = {-0.2: 'load', -0.13: 'elbow out', -0.08: 'over the top', -0.04: 'coming down', 0.0: 'CONTACT', 0.12: 'after'}

def font(sz, bold=False):
    for f in (('arialbd.ttf' if bold else 'arial.ttf'), 'DejaVuSans.ttf'):
        try: return ImageFont.truetype(f, sz)
        except Exception: pass
    return ImageFont.load_default()

CELL_H = 430
cells = []
for lab, d, run in rows:
    fr = json.load(open(d + '/frames.json', encoding='utf-8'))['runs'][run]
    pick = [min(range(len(fr['offs'])), key=lambda i: abs(fr['offs'][i] - o)) for o in offs]
    ims = [Image.open(d + '/' + fr['files'][i]).convert('RGBA') for i in pick]
    bb = None
    for im in ims:
        b = im.getchannel('A').getbbox()
        if b: bb = b if bb is None else (min(bb[0], b[0]), min(bb[1], b[1]), max(bb[2], b[2]), max(bb[3], b[3]))
    pad = 12; bb = (max(0, bb[0] - pad), max(0, bb[1] - pad), min(ims[0].width, bb[2] + pad), min(ims[0].height, bb[3] + pad))
    row = []
    for im, i in zip(ims, pick):
        c = im.crop(bb); bg = Image.new('RGBA', c.size, (232, 229, 222, 255)); bg.alpha_composite(c)
        w = int(c.width * CELL_H / c.height)
        row.append((bg.convert('RGB').resize((w, CELL_H), Image.LANCZOS), fr['offs'][i], i == fr['contact']))
    cells.append((lab, row))
LW = 250
W = LW + max(sum(c[0].width + 8 for c in row) for _, row in cells) + 20
H = 70 + len(cells) * (CELL_H + 44) + 20
sheet = Image.new('RGB', (W, H), (250, 248, 243)); dr = ImageDraw.Draw(sheet)
dr.text((16, 18), title, fill=(20, 20, 20), font=font(28, True))
y = 70
for lab, row in cells:
    parts = lab.split('|')
    dr.text((16, y + CELL_H // 2 - 30), parts[0], fill=(150, 20, 20) if 'now' in lab.lower() or '3' in parts[0] else (30, 30, 30), font=font(24, True))
    if len(parts) > 1: dr.text((16, y + CELL_H // 2 + 4), parts[1], fill=(90, 90, 90), font=font(16))
    x = LW
    for (im, off, isc), o in zip(row, offs):
        if isc: dr.rectangle([x - 4, y + 18, x + im.width + 4, y + 26 + CELL_H], fill=(250, 224, 180))
        dr.text((x + 4, y), '%s  %+.2fs' % (NAMES.get(o, ''), off), fill=(150, 20, 20) if isc else (40, 40, 40), font=font(16, True))
        sheet.paste(im, (x, y + 22)); x += im.width + 8
    y += CELL_H + 44
sheet.save(out); print(out, sheet.size)
