"""OVERHAND4 (copied from overhand3/front.py; label= names the row): add a front-view strip under the pose sheet - the ring camera looks at the puncher's side, so an elbow that goes
OUT to the side points at the camera and cannot be seen there. Drawn from the take's joint readback (cm, y up, x = his rear side
negative), as thick sticks: the punching arm red, the rest grey.
  python front.py <readback.json> <sheet.png> <out.png> [frames=6,9,11,13] [names=load,over the top,coming down,CONTACT]"""
import json, sys
import numpy as np
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
from PIL import Image, ImageDraw, ImageFont

rb, sheet, out = sys.argv[1:4]
kw = dict(a.split('=', 1) for a in sys.argv[4:])
frames = [int(x) for x in kw.get('frames', '6,9,11,13').split(',')]
names = kw.get('names', 'load,over the top,coming down,CONTACT').split(',')
J = {k: np.array(v) for k, v in json.load(open(rb)).items() if not k.startswith('_')}
body = [('Pelvis', 'Spine3'), ('Spine3', 'Neck'), ('Neck', 'Head'), ('Neck', 'L UpperArm'), ('L UpperArm', 'L Forearm'),
        ('L Forearm', 'L Hand'), ('Pelvis', 'L Thigh'), ('L Thigh', 'L Calf'), ('L Calf', 'L Foot'),
        ('Pelvis', 'R Thigh'), ('R Thigh', 'R Calf'), ('R Calf', 'R Foot'), ('Neck', 'R UpperArm')]
arm = [('R UpperArm', 'R Forearm'), ('R Forearm', 'R Hand')]
fig, ax = plt.subplots(1, len(frames), figsize=(3.0 * len(frames), 4.3))
for x, f, nm in zip(ax, frames, names):
    for p, q in body:
        if p in J and q in J: x.plot([J[p][f][0], J[q][f][0]], [J[p][f][1], J[q][f][1]], color='#6b6b6b', lw=7, solid_capstyle='round')
    for p, q in arm:
        x.plot([J[p][f][0], J[q][f][0]], [J[p][f][1], J[q][f][1]], color='#c0181c', lw=9, solid_capstyle='round')
    x.plot(J['Head'][f][0], J['Head'][f][1] + 7, 'o', ms=30, mfc='#e8e5de', mec='#6b6b6b', mew=5)
    x.plot(J['R Hand'][f][0], J['R Hand'][f][1], 'o', ms=22, color='#c0181c')
    e = J['R Forearm'][f]; x.plot(e[0], e[1], 'o', ms=9, color='white', mec='#c0181c', mew=3)
    x.annotate('elbow', (e[0], e[1]), (e[0] - 6, e[1] + 22), fontsize=11, color='#c0181c', ha='center',
               arrowprops=dict(arrowstyle='-', color='#c0181c', lw=1.2))
    x.set_xlim(-62, 48); x.set_ylim(70, 185); x.set_aspect('equal'); x.axis('off')
    x.set_title(nm, fontsize=13, fontweight='bold', color='#961414' if nm.isupper() else '#282828')
fig.patch.set_facecolor('#faf8f3'); fig.tight_layout()
tmp = out + '.front.png'; fig.savefig(tmp, dpi=110, facecolor=fig.get_facecolor())

def font(sz, bold=False):
    try: return ImageFont.truetype('arialbd.ttf' if bold else 'arial.ttf', sz)
    except Exception: return ImageFont.load_default()

s = Image.open(sheet).convert('RGB'); fr = Image.open(tmp).convert('RGB')
W, H = max(s.width, 250 + fr.width + 10), s.height + fr.height + 40
o = Image.new('RGB', (W, H), (250, 248, 243)); o.paste(s, (0, 0)); d = ImageDraw.Draw(o)
d.text((16, s.height + fr.height // 2 - 20), kw.get('label', 'ROUND 3'), fill=(150, 20, 20), font=font(24, True))
d.text((16, s.height + fr.height // 2 + 14), 'seen from the front', fill=(90, 90, 90), font=font(16))
d.text((16, s.height + fr.height // 2 + 36), '(upper body, red = the', fill=(90, 90, 90), font=font(16))
d.text((16, s.height + fr.height // 2 + 56), 'punching arm)', fill=(90, 90, 90), font=font(16))
o.paste(fr, (250, s.height + 10)); o.save(out); print(out, o.size)
