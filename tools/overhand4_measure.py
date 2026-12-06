"""OVERHAND4 (S602, ops/research/TASK_OVERHAND4.md): the side-view 2D shape of an overhand, per moment, read the SAME way on
real film and on our ring-camera renders (tools/overhand4_pose.py: rtmlib RTMPose, the puncher = the left man, facing +x).

Moments are found by EVENTS in each punch (not by fixed ms, because the film demo and our take run at different speeds):
  load          the rear glove furthest back before the contact (min reach)
  over the top  the rear elbow highest between load and contact
  coming down   the frame half way between over the top and contact
  CONTACT       the first frame the glove reaches 95% of its furthest reach
  after         contact + 0.12 s
Measures (2D, the picture; lengths in torso lengths T = mid-hip to mid-shoulder, because from the side the shoulder width
foreshortens to nothing; angles in degrees):
  lean      trunk forward of vertical (mid-hip -> mid-shoulder), + = toward the target
  arm_up    upper arm against the trunk line (0 = hanging down the side, 90 = level, 180 = straight up)
  elbow     the elbow's inside angle (180 = straight arm)
  el_gl     elbow above the glove (T); + = the elbow is higher than the glove (the "hump over the top")
  el_sh     elbow above his own shoulder (T)
  gl_sh     glove above his own shoulder (T)

  python tools/overhand4_measure.py real <video> <scan.json> <contact_guess_s> ... out=<real.json> crops=<dir>
  python tools/overhand4_measure.py ours <frames_dir> <run> out=<ours.json> [crops=<dir>]
  python tools/overhand4_measure.py compare <real.json> <ours.json> <label>   -> OH4_POSE RED|OK lines
  python tools/overhand4_measure.py control <real.json>   -> each real rep v the other reps' spread (the control arm)
"""
import json
import math
import os
import sys

import cv2
import numpy as np

MOMENTS = ['load', 'over the top', 'coming down', 'CONTACT', 'after']
MEASURES = ['lean', 'arm_up', 'elbow', 'el_gl', 'el_sh', 'gl_sh']
ARM = 'r'   # the rear (right) arm of an orthodox man; checked on the film reps by the reach at contact


def P(p, k):
    return np.array(p[k][:2], dtype=float)


def ang(a, b):
    c = np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b) + 1e-9)
    return math.degrees(math.acos(max(-1.0, min(1.0, c))))


def measures(p, arm=ARM):
    sh = (P(p, 'l_sh') + P(p, 'r_sh')) / 2; hp = (P(p, 'l_hip') + P(p, 'r_hip')) / 2
    T = np.linalg.norm(sh - hp)
    S, E, Wr = P(p, arm + '_sh'), P(p, arm + '_el'), P(p, arm + '_wr')
    trunk = sh - hp
    lean = math.degrees(math.atan2(trunk[0], -trunk[1]))      # image y is down
    return {'lean': lean, 'arm_up': ang(E - S, hp - sh), 'elbow': ang(S - E, Wr - E),
            'el_gl': (Wr[1] - E[1]) / T, 'el_sh': (S[1] - E[1]) / T, 'gl_sh': (S[1] - Wr[1]) / T,
            '_reach': (Wr[0] - sh[0]) / T, '_ely': (S[1] - E[1]) / T}


def events(ts, ms, tc_guess=None, win=0.6):
    """ts: times, ms: measures dicts (None where unread). Returns {moment: index}."""
    idx = [i for i, m in enumerate(ms) if m is not None and (tc_guess is None or tc_guess - win <= ts[i] <= tc_guess + 0.35)]
    peak = max(ms[i]['_reach'] for i in idx)
    ip = max(idx, key=lambda i: ms[i]['_reach'])
    c = next(i for i in idx if i <= ip and ms[i]['_reach'] >= 0.95 * peak and ts[i] >= ts[ip] - 0.3)
    pre = [i for i in idx if ts[c] - win <= ts[i] < ts[c]]
    ld = min(pre, key=lambda i: ms[i]['_reach'])
    mid = [i for i in pre if i >= ld] or [ld]
    top = max(mid, key=lambda i: ms[i]['_ely'])
    down = min([i for i in idx if ts[top] <= ts[i] <= ts[c]], key=lambda i: abs(ts[i] - (ts[top] + ts[c]) / 2))
    aft = min([i for i in idx if ts[i] >= ts[c]], key=lambda i: abs(ts[i] - ts[c] - 0.12))
    return dict(zip(MOMENTS, [ld, top, down, c, aft]))


def draw(img, p, arm=ARM):
    img = img.copy()
    bones = [('l_sh', 'r_sh'), ('l_hip', 'r_hip'), ('l_sh', 'l_hip'), ('r_sh', 'r_hip'), ('l_sh', 'l_el'), ('l_el', 'l_wr'),
             ('l_hip', 'l_knee'), ('l_knee', 'l_ank'), ('r_hip', 'r_knee'), ('r_knee', 'r_ank')]
    s = max(2, img.shape[0] // 220)
    for a, b in bones:
        cv2.line(img, tuple(int(v) for v in P(p, a)), tuple(int(v) for v in P(p, b)), (200, 200, 200), s)
    for a, b in [(arm + '_sh', arm + '_el'), (arm + '_el', arm + '_wr')]:
        cv2.line(img, tuple(int(v) for v in P(p, a)), tuple(int(v) for v in P(p, b)), (40, 40, 230), s + 1)
    cv2.circle(img, tuple(int(v) for v in P(p, arm + '_el')), s * 2, (255, 255, 255), -1)
    return img


def crop_box(p, h, w, pad=0.9):
    pts = np.array([P(p, k) for k in p.keys()])
    sh = (P(p, 'l_sh') + P(p, 'r_sh')) / 2; hp = (P(p, 'l_hip') + P(p, 'r_hip')) / 2
    T = np.linalg.norm(sh - hp)
    x0, y0 = pts.min(0) - pad * T * np.array([0.6, 1.0]); x1, y1 = pts.max(0) + pad * T * np.array([0.6, 0.3])
    return int(max(0, x0)), int(max(0, y0)), int(min(w, x1)), int(min(h, y1))


def real(video, scan, guesses, out, crops):
    d = json.load(open(scan)); rows = d['rows']
    ts = [r['t'] for r in rows]; ms = [measures(r['p']) if r['p'] else None for r in rows]
    cap = cv2.VideoCapture(video); reps = json.load(open(out)) if os.path.exists(out) else {}
    os.makedirs(crops, exist_ok=True)
    for g in guesses:
        ev = events(ts, ms, g)
        key = '%s@%.2f' % (os.path.basename(video).split('.')[0], ts[ev['CONTACT']])
        rep = {'contact_t': ts[ev['CONTACT']], 'moments': {}}
        for mo, i in ev.items():
            cap.set(cv2.CAP_PROP_POS_FRAMES, rows[i]['f']); ok, img = cap.read()
            p = rows[i]['p']; x0, y0, x1, y1 = crop_box(p, *img.shape[:2])
            fn = '%s_%s.jpg' % (key.replace('@', '_'), mo.replace(' ', '_'))
            cv2.imwrite(os.path.join(crops, fn), img[y0:y1, x0:x1])
            cv2.imwrite(os.path.join(crops, 'sk_' + fn), draw(img, p)[y0:y1, x0:x1])
            rep['moments'][mo] = {'t': ts[i], 'dt': round(ts[i] - ts[ev['CONTACT']], 3), 'crop': fn,
                                  **{k: round(v, 3) for k, v in ms[i].items() if not k.startswith('_')}}
        reps[key] = rep
        print('OH4_REAL', key, ' '.join('%s %+.2fs' % (mo, rep['moments'][mo]['dt']) for mo in MOMENTS))
    json.dump(reps, open(out, 'w'), indent=1)


def ours(fdir, run, out, crops=None):
    fr = json.load(open(os.path.join(fdir, 'frames.json'), encoding='utf-8'))['runs'][run]
    from overhand4_pose import read_image, to_bgr
    ps = [read_image(os.path.join(fdir, f)) for f in fr['files']]
    ts = fr['offs']; ms = [measures(p) if p else None for p in ps]
    ev = events(ts, ms)
    rep = {'contact_t': ts[ev['CONTACT']], 'frames_contact': fr.get('contact'), 'moments': {}}
    if crops: os.makedirs(crops, exist_ok=True)
    for mo, i in ev.items():
        rep['moments'][mo] = {'t': ts[i], 'dt': round(ts[i] - ts[ev['CONTACT']], 3), 'file': fr['files'][i],
                              **{k: round(v, 3) for k, v in ms[i].items() if not k.startswith('_')}}
        if crops:
            img = to_bgr(cv2.imread(os.path.join(fdir, fr['files'][i]), cv2.IMREAD_UNCHANGED))
            x0, y0, x1, y1 = crop_box(ps[i], *img.shape[:2]); fn = '%s_%s.jpg' % (run, mo.replace(' ', '_'))
            cv2.imwrite(os.path.join(crops, 'sk_' + fn), draw(img, ps[i])[y0:y1, x0:x1])
            rep['moments'][mo]['crop'] = fn
    print('OH4_OURS', run, ' '.join('%s %+.2fs' % (mo, rep['moments'][mo]['dt']) for mo in MOMENTS),
          '(frames.json contact %s, read contact %s)' % (fr.get('contact'), ev['CONTACT']))
    json.dump({run: rep}, open(out, 'w'), indent=1)


def spread(real_reps):
    sp = {}
    for mo in MOMENTS:
        for k in MEASURES:
            v = [r['moments'][mo][k] for r in real_reps.values()]
            sp[(mo, k)] = (min(v), max(v))
    return sp


def compare(rj, oj, label):
    R = json.load(open(rj)); O = json.load(open(oj)); sp = spread(R); bad = 0
    for run, rep in O.items():
        for mo in MOMENTS:
            for k in MEASURES:
                lo, hi = sp[(mo, k)]; x = rep['moments'][mo][k]
                tag = 'OK ' if lo <= x <= hi else 'RED'; bad += tag == 'RED'
                print('OH4_POSE %s %s | %s %s ours %.2f real %.2f-%.2f' % (tag, label, mo, k, x, lo, hi))
    print('OH4_POSE_SUM %s %d of %d outside the real spread (%d real reps)' % (label, bad, len(O) * len(MOMENTS) * len(MEASURES), len(R)))


def control(rj):
    """The control arm: each real rep read against the spread of the OTHER reps (leave one out)."""
    R = json.load(open(rj)); tot = inside = 0
    for k in R:
        sp = spread({j: v for j, v in R.items() if j != k}); n = 0
        for mo in MOMENTS:
            for m in MEASURES:
                lo, hi = sp[(mo, m)]; n += lo <= R[k]['moments'][mo][m] <= hi
        tot += len(MOMENTS) * len(MEASURES); inside += n
        print('OH4_CONTROL %s %d of %d inside the other reps\' spread' % (k, n, len(MOMENTS) * len(MEASURES)))
    print('OH4_CONTROL_SUM %d of %d real readings inside the spread of the other real reps' % (inside, tot))


if __name__ == '__main__':
    a = sys.argv[1:]; kw = dict(x.split('=', 1) for x in a if '=' in x); pos = [x for x in a if '=' not in x]
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    if pos[0] == 'real': real(pos[1], pos[2], [float(x) for x in pos[3:]], kw['out'], kw['crops'])
    elif pos[0] == 'ours': ours(pos[1], pos[2], kw['out'], kw.get('crops'))
    elif pos[0] == 'compare': compare(pos[1], pos[2], pos[3])
    elif pos[0] == 'control': control(pos[1])
