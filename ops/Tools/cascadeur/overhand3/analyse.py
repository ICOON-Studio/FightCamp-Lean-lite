"""OVERHAND1: numbers + a stick sheet (side and front) of a Cascadeur readback (cm, y up, +z forward, +x lead side).
  python analyse.py <readback.json> <out.png> [contact=13] [load=6]"""
import json, math, sys
import numpy as np
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
rb = json.load(open(sys.argv[1])); out = sys.argv[2]
kw = dict(a.split('=') for a in sys.argv[3:]); C = int(kw.get('contact', 13)); LD = int(kw.get('load', 6))
J = {k: np.array(v) for k, v in rb.items() if not k.startswith('_')}
n = len(J['Pelvis'])
def lean(f):
    v = J['Neck'][f] - J['Pelvis'][f]; return math.degrees(math.atan2(v[2], v[1]))
elb_up = [J['R Forearm'][f][1] - J['R UpperArm'][f][1] for f in range(n)]
fa = J['R Hand'][C] - J['R Forearm'][C]
fa_down = math.degrees(math.atan2(-fa[1], math.hypot(fa[0], fa[2])))
pk = max(range(n), key=lambda f: elb_up[f] if f <= C else -99)
print('lean (pelvis->neck from upright): f0 %.1f, load f%d %.1f, contact f%d %.1f deg' % (lean(0), LD, lean(LD), C, lean(C)))
print('elbow above shoulder: load f%d %.1f cm, max before contact %.1f cm at f%d, contact %.1f cm' % (LD, elb_up[LD], elb_up[pk], pk, elb_up[C]))
print('glove z - head z at load (neg = behind the head line): %.1f cm; glove x - shoulder x %.1f cm (neg = out)' % (
    J['R Hand'][LD][2] - J['Head'][LD][2], J['R Hand'][LD][0] - J['R UpperArm'][LD][0]))
print('glove top of arc y %.1f (f%d), contact y %.1f; forearm down at contact %.1f deg' % (
    max(J['R Hand'][f][1] for f in range(LD, C + 1)), max(range(LD, C + 1), key=lambda f: J['R Hand'][f][1]), J['R Hand'][C][1], fa_down))
print('head: forward %.1f, down %.1f, lead side %.1f cm at contact' % tuple((J['Head'][C] - J['Head'][0])[[2, 1, 0]] * np.array([1, -1, 1])))
print('lead glove min height above chin-line (head y - 12): %.1f cm' % min(J['L Hand'][f][1] - (J['Head'][f][1] - 12) for f in range(n)))
sp = [np.linalg.norm(J['R Hand'][f + 1] - J['R Hand'][f]) for f in range(n - 1)]
print('glove speed cm/frame max %.1f at f%d-%d; feet travel L %.1f R toe %.1f; R heel lift max %.1f cm' % (
    max(sp), int(np.argmax(sp)), int(np.argmax(sp)) + 1, max(np.linalg.norm(J['L Foot'][f] - J['L Foot'][0]) for f in range(n)),
    max(np.linalg.norm(J['R Toe0'][f] - J['R Toe0'][0]) for f in range(n)), max(J['R Foot'][f][1] - J['R Foot'][0][1] for f in range(n))))
bones = [('Pelvis', 'Spine3'), ('Spine3', 'Neck'), ('Neck', 'Head'), ('Neck', 'R UpperArm'), ('R UpperArm', 'R Forearm'),
         ('R Forearm', 'R Hand'), ('Neck', 'L UpperArm'), ('L UpperArm', 'L Forearm'), ('L Forearm', 'L Hand'),
         ('Pelvis', 'L Thigh'), ('L Thigh', 'L Calf'), ('L Calf', 'L Foot'), ('L Foot', 'L Toe0'),
         ('Pelvis', 'R Thigh'), ('R Thigh', 'R Calf'), ('R Calf', 'R Foot'), ('R Foot', 'R Toe0')]
frames = [0, 3, LD, LD + 2, LD + 4, C, C + 4, C + 9, n - 1]
fig, ax = plt.subplots(2, len(frames), figsize=(2.2 * len(frames), 8.5))
for i, f in enumerate(frames):
    for row, (a, b, lab) in enumerate([(2, 1, 'side'), (0, 1, 'front')]):
        x = ax[row][i]
        for p, q in bones:
            if p not in J or q not in J: continue
            col = 'red' if p.startswith('R ') or q.startswith('R ') else ('blue' if p.startswith('L ') or q.startswith('L ') else 'k')
            x.plot([J[p][f][a], J[q][f][a]], [J[p][f][b], J[q][f][b]], color=col, lw=2.5)
        x.plot(J['Head'][f][a], J['Head'][f][b] + 6, 'ko', ms=13, mfc='none')
        tr = [J['R Hand'][g] for g in range(0, f + 1)]
        x.plot([t[a] for t in tr], [t[b] for t in tr], 'r:', lw=1)
        x.set_xlim(-45, 105) if row == 0 else x.set_xlim(-70, 60); x.set_ylim(-5, 175); x.set_aspect('equal'); x.grid(alpha=.3)
        x.set_title('%s f%d %.2fs' % (lab, f, f / 30.0), fontsize=9)
fig.suptitle('OVERHAND1 take - red = rear arm/leg, dotted = glove path (side: target to the right)')
fig.tight_layout(); fig.savefig(out, dpi=70); print('sheet', out)
