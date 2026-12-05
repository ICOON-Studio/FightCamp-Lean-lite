# GROUND1: the 2x crops of both men's boots (before / boot shadows alone / after) and one sheet a picture, from ground1_stills.py's shots

import sys, os, glob
from PIL import Image, ImageDraw
D = sys.argv[1]; OUT = sys.argv[2]; os.makedirs(OUT, exist_ok=True)
for size in ['1920x1080', '1680x945']:
    k = int(size.split('x')[0]) / 1920
    pics = sorted({os.path.basename(f)[len(size) + 1:].rsplit('_', 1)[0] for f in glob.glob(os.path.join(D, size + '_*_after.png'))})
    for p in pics:
        row = []
        for tag in ['before', 'boots', 'after']:
            im = Image.open(os.path.join(D, '%s_%s_%s.png' % (size, p, tag))).convert('RGB')
            box = tuple(int(v * k) for v in (600, 640, 1320, 880))
            c = im.crop(box); c = c.resize((c.width * 2, c.height * 2), Image.LANCZOS)
            row.append(c)
        sheet = Image.new('RGB', (sum(c.width for c in row) + 20, row[0].height + 30), (20, 20, 24))
        x = 0; d = ImageDraw.Draw(sheet)
        for c, tag in zip(row, ['before (main)', 'trial: boot shadows alone', 'after: boot + core shadows']):
            sheet.paste(c, (x, 30)); d.text((x + 8, 8), '%s  %s  %s' % (size, p, tag), fill=(255, 255, 255)); x += c.width + 10
        sheet.save(os.path.join(OUT, 'sheet_%s_%s.jpg' % (size, p)), quality=84)
print('ok')
