"""OVERHAND4 (S602, ops/research/TASK_OVERHAND4.md): the owner's sheet - per moment, REAL film frames beside our round 3 and
round 4 on the ring camera, the same moments found the same way (tools/overhand4_measure.py events), each picture cropped to the
puncher by his own read joints. Footage stills are for this sheet only, never shipped.

  python tools/overhand4_sheet.py <out.jpg> <real.json> <real_crops_dir> <reps,comma> "<label>|<note>=<frames_dir>::<ours.json>" ...
"""
import json
import os
import sys

import cv2
from PIL import Image, ImageDraw, ImageFont

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from overhand4_measure import MOMENTS, crop_box  # noqa: E402
from overhand4_pose import read_image, to_bgr  # noqa: E402

CELL_H = 300
LW = 230
NAMES = {'load': 'load', 'over the top': 'over the top', 'coming down': 'coming down', 'CONTACT': 'CONTACT', 'after': 'after'}


def font(sz, bold=False):
    for f in (('arialbd.ttf' if bold else 'arial.ttf'), 'DejaVuSans.ttf'):
        try:
            return ImageFont.truetype(f, sz)
        except Exception:
            pass
    return ImageFont.load_default()


def fit(im):
    w = int(im.width * CELL_H / im.height)
    return im.resize((w, CELL_H), Image.LANCZOS)


def real_row(R, crops, key):
    rep = R[key]; cells = []
    for mo in MOMENTS:
        m = rep['moments'][mo]
        im = Image.open(os.path.join(crops, m['crop'])).convert('RGB')
        cells.append((fit(im), m))
    return cells


def ours_row(fdir, oj):
    rep = list(json.load(open(oj)).values())[0]; cells = []
    for mo in MOMENTS:
        m = rep['moments'][mo]; path = os.path.join(fdir, m['file'])
        p = read_image(path); img = to_bgr(cv2.imread(path, cv2.IMREAD_UNCHANGED))
        x0, y0, x1, y1 = crop_box(p, *img.shape[:2])
        im = Image.fromarray(cv2.cvtColor(img[y0:y1, x0:x1], cv2.COLOR_BGR2RGB))
        cells.append((fit(im), m))
    return cells


def main():
    out, rj, crops, reps = sys.argv[1:5]
    R = json.load(open(rj)); rows = []
    for i, k in enumerate(reps.split(',')):
        rows.append(('REAL %d' % (i + 1), 'coach film, %.2f s' % R[k]['contact_t'], real_row(R, crops, k)))
    for a in sys.argv[5:]:
        lab, rest = a.split('=', 1); fdir, oj = rest.split('::', 1)
        parts = lab.split('|'); rows.append((parts[0], parts[1] if len(parts) > 1 else '', ours_row(fdir, oj)))
    colw = [max(r[2][c][0].width for r in rows) for c in range(len(MOMENTS))]
    W = LW + sum(w + 10 for w in colw) + 10; H = 80 + len(rows) * (CELL_H + 52) + 10
    sh = Image.new('RGB', (W, H), (250, 248, 243)); dr = ImageDraw.Draw(sh)
    dr.text((16, 16), 'OVERHAND round 4 - every moment beside REAL overhands (side view, the punching arm is his right)',
            fill=(20, 20, 20), font=font(26, True))
    x = LW
    for c, mo in enumerate(MOMENTS):
        dr.text((x + 4, 52), NAMES[mo], fill=(150, 20, 20) if mo == 'CONTACT' else (40, 40, 40), font=font(20, True)); x += colw[c] + 10
    y = 84
    for lab, sub, cells in rows:
        col = (150, 20, 20) if lab.startswith('ROUND 4') else (30, 30, 30)
        dr.text((16, y + CELL_H // 2 - 28), lab, fill=col, font=font(24, True))
        dr.text((16, y + CELL_H // 2 + 6), sub, fill=(90, 90, 90), font=font(15))
        x = LW
        for c, (im, m) in enumerate(cells):
            sh.paste(im, (x + (colw[c] - im.width) // 2, y))
            dr.text((x + 4, y + CELL_H + 4), '%+.2fs  arm up %d, elbow %d' % (m['dt'], m['arm_up'], m['elbow']),
                    fill=(70, 70, 70), font=font(14))
            x += colw[c] + 10
        y += CELL_H + 52
    sh.save(out, quality=86); print('OH4_SHEET', out, sh.size, os.path.getsize(out), 'bytes')


if __name__ == '__main__':
    main()
