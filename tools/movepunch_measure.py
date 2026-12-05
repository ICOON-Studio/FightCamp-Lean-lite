"""MOVEPUNCH1 (S600): REFHIT1's numbers for the man hit (tools/refhit_measure.py's rules) on a RENDER dir (raw part colours,
tools/pics2d_mask.gd PART) or on the installed pictures (dir = - : proto/twohands/img/anim, label masks), plus a summary line:
peak head travel (head widths) and when, the trunk lean change at the peak, how much of the peak is in the first picture
after the contact, where he is at +300 ms, how far the head moved BEFORE the contact (the lead-in), the boots, and the
contact gap (the punching arm's nearest pixel to his head on the contact picture, px of the mask).
python tools/movepunch_measure.py <dir|-> <run> [...]"""
import sys, json, os, math
import numpy as np
from PIL import Image
INST = 'E:/FightCamp/Lean/proto/twohands/img/anim'
COL = {'blue': {'head': (0, 128, 255), 'legs': (0, 0, 255), 'lead': (255, 0, 0), 'rear': (0, 255, 0)},
       'red': {'head': (255, 0, 128), 'legs': (255, 128, 0), 'lead': (255, 0, 255), 'rear': (0, 255, 255)}}
LAB = {'blue': {'head': 9, 'legs': 3}, 'red': {'head': 10, 'legs': 7}}


def part(m, side, name, inst):
    if inst:
        if name in ('lead', 'rear'):
            return np.zeros(m.shape[:2], bool)
        return m == LAB[side][name]
    return np.all(np.abs(m[:, :, :3].astype(int) - np.array(COL[side][name])) < 40, axis=2) & (m[:, :, 3] > 128)


def meas(dd, run):
    inst = dd == '-'
    root = INST if inst else dd
    d = json.load(open(os.path.join(root, 'frames.json')))['runs'][run]
    hit = 'blue' if run.startswith('red') else 'red'; pun = 'red' if hit == 'blue' else 'blue'
    sgn = 1 if hit == 'blue' else -1
    masks = d['masks'] if inst else [f.replace('.png', '_mask.png') for f in d['files']]
    rows = []; gap = None
    c = d['contact'] if d['contact'] >= 0 else 0
    for i, f in enumerate(masks):
        m = np.array(Image.open(os.path.join(root, f)) if inst else Image.open(os.path.join(root, f)).convert('RGBA'))
        H = part(m, hit, 'head', inst); L = part(m, hit, 'legs', inst)
        ys, xs = np.nonzero(H); ly, lx = np.nonzero(L)
        if len(xs) == 0 or len(lx) == 0:
            rows.append(None); continue
        hx, hy, hw = xs.mean(), ys.mean(), xs.max() - xs.min()
        top = ly.min(); px = lx[ly < top + 12].mean(); py = top
        lean = math.degrees(math.atan2(sgn * (hx - px), py - hy))
        bot = ly.max(); fx = lx[ly > bot - 10]
        rows.append((hx, hy, hw, lean, (fx.min(), fx.max()), bot))
        if i == c and not inst:
            A = part(m, pun, 'lead', inst) | part(m, pun, 'rear', inst)
            ay, ax = np.nonzero(A)
            if len(ax):
                import cv2
                dt = cv2.distanceTransform((~H).astype(np.uint8), cv2.DIST_L2, 5)   # px to the nearest head pixel
                gap = float(dt[ay, ax].min())
    r0 = rows[c]; hw = float(np.median([r[2] for r in rows if r]))
    offs = d['offs']; out = []; dist = {}
    for i, r in enumerate(rows):
        if r is None: continue
        dx = sgn * (r[0] - r0[0]) / hw; dy = -(r[1] - r0[1]) / hw; dist[i] = math.hypot(dx, dy)
        out.append('  %+5dms head dx %+5.2f dy %+5.2f |%4.2f| hw  lean %+5.1f (d %+5.1f)  feet d %+4.2f/%+4.2f hw  low %+3d px' % (
            offs[i] * 1000, dx, dy, dist[i], r[3], r[3] - r0[3], sgn * (r[4][0] - r0[4][0]) / hw, sgn * (r[4][1] - r0[4][1]) / hw, r[5] - r0[5]))
    after = [i for i in dist if offs[i] > 0]
    pk = max(after, key=lambda i: dist[i])
    i60 = min(after, key=lambda i: abs(offs[i] - 0.06)); i300 = min(after, key=lambda i: abs(offs[i] - 0.30))
    first = min(dist)
    pre = max(math.hypot((rows[i][0] - rows[first][0]) / hw, (rows[i][1] - rows[first][1]) / hw) for i in dist if offs[i] <= 0 and offs[i] >= -0.2)
    feet = max(max(abs(rows[i][4][0] - r0[4][0]), abs(rows[i][4][1] - r0[4][1])) / hw for i in after)
    sm = ('SUMMARY %s: peak %.2f hw at %+d ms | lean change at peak %+.1f deg | first picture after contact %.0f%% of peak | at +300 %.2f hw'
          ' | head moved %.2f hw in the 200 ms before contact | boots %.2f hw | contact gap %s px' % (
              run, dist[pk], round(offs[pk] * 1000), rows[pk][3] - r0[3], 100 * dist[i60] / max(dist[pk], 1e-6), dist[i300], pre, feet,
              '-' if gap is None else '%.0f' % gap))
    return '%s [%s] hw=%.0fpx contact=%d\n' % (run, d.get('answer') or d['clip'], hw, c) + '\n'.join(out) + '\n' + sm


if __name__ == '__main__':
    a = sys.argv[1:]
    for k in range(0, len(a), 2):
        print(meas(a[k], a[k + 1])); print()
