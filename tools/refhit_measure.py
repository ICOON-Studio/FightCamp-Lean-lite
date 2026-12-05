"""REFHIT1 (S600): numbers for OUR runs from the part masks (*_mask.png, 480 px): label 9 = blue head, 10 = red head,
3 = blue legs, 7 = red legs. For a red_* run the man hit is blue. Head in head widths (hw = median head-mask width);
lean = angle of pelvis->head from vertical (deg, + = leaning away from the puncher); feet = lowest leg pixels.
python tools/refhit_measure.py <run> [<run> ...]"""
import sys, json, os, math, numpy as np
from PIL import Image
ROOT = os.environ.get('REFHIT_ROOT', 'E:/FightCamp/Lean')
A = os.path.join(ROOT, 'proto/twohands/img/anim')
runs = json.load(open(os.path.join(A, 'frames.json')))['runs']
def meas(run):
    d = runs[run]; hit_blue = run.startswith('red') != (os.environ.get('PUNCHER') == '1'); H, L = (9, 3) if hit_blue else (10, 7); sgn = 1 if hit_blue else -1
    rows = []
    for f in d['masks']:
        m = np.array(Image.open(os.path.join(A, f)))
        ys, xs = np.nonzero(m == H); ly, lx = np.nonzero(m == L)
        if len(xs) == 0 or len(lx) == 0: rows.append(None); continue
        hx, hy, hw = xs.mean(), ys.mean(), xs.max() - xs.min()
        top = ly.min(); px = lx[ly < top + 12].mean(); py = top
        lean = math.degrees(math.atan2(sgn * (hx - px), py - hy))
        bot = ly.max(); fx = lx[ly > bot - 10]; feet = (fx.min(), fx.max())
        rows.append((hx, hy, hw, lean, feet))
    c = d['contact'] if d['contact'] >= 0 else 0; r0 = rows[c]; hw = float(np.median([r[2] for r in rows if r]))
    out = []
    for i, r in enumerate(rows):
        if r is None: out.append('  %+5dms  -' % (d['offs'][i] * 1000)); continue
        dx = sgn * (r[0] - r0[0]) / hw; dy = -(r[1] - r0[1]) / hw; dist = math.hypot(dx, dy)
        out.append('  %+5dms head dx %+5.2f dy %+5.2f |%4.2f| hw  lean %+5.1f deg (d %+5.1f)  feet %3d-%3d (d %+4.2f/%+4.2f hw)' % (
            d['offs'][i] * 1000, dx, dy, dist, r[3], r[3] - r0[3], r[4][0], r[4][1], sgn * (r[4][0] - r0[4][0]) / hw, sgn * (r[4][1] - r0[4][1]) / hw))
    return '%s [%s] hw=%.0fpx contact=%d\n' % (run, d['clip'], hw, c) + '\n'.join(out)
for r in sys.argv[1:]: print(meas(r)); print()
