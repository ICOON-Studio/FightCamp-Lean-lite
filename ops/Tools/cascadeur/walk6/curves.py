"""WALK6 (S600, ops/research/TASK_WALK6.md): the CURVES the five _f takes are keyed from (walk5/curves.py, read its notes), kept
apart from Cascadeur so they are checked offline: python curves.py prints every frame's body move (mm a frame), the swing feet
(mm a frame, cm up) and, for every frame of each step, the hips' ground point against the feet (the weight table).
Cascadeur space: cm, y up, he faces +z, his left = +x (orthodox: the LEFT foot leads).
What changed from WALK5 (its critics, docs/walk5/, and tools/walk6_foot.gd):
  THE WAIT'S HIPS SWAY. FREE PLAY now plays a wait take's own hip path on the body (FreeBoxer._play, WALK6), so the hips take
          HIP_G of the side sway (2-3 cm side to side at half the bounce rate) with both feet pinned: the weight goes from foot
          to foot while he stands. The loop's hip path is periodic (0 at frame 0 and frame 30): no drift.
  THE WEIGHT BEFORE THE STEP: the hips go SX across + SZ along (3-5 cm) onto the foot that stays over frames 0..RAMP (a
          smoothstep: no frame over 12 mm), and SIT cm down as they arrive (the loaded knee bends deeper), up again as the
          weight leaves it.
  NEVER ON A LIFTED FOOT: the cross onto the landed foot starts when it is down (XA = F1 end) and the second foot leaves
          only after (F2 starts at XB - 1); the travel is held back while the first foot is up (the hips' ground point stays
          on the standing foot's side of the middle).
  THE SWING: each foot lifts on sin(pi u) (no sin^0.6 jump: WALK5's foot went 0 -> 4 cm in one frame) and travels on a
          smootherstep over the whole window (WALK5's 20 cm in 3.5 frames = 10 cm a frame, the critics' "pop").
          Both feet keep 5 frames (a 6-frame second foot put 0.55 of the weight on the landing lead and the step over 0.6 s).
  ROUND 2 (critics r1: no load before the first lift): the first ball leaves on frame 6 (F1 6..11, F2 12..17, the cut on
          18 = 0.6 s), the load eases in on a smoothstep (EM 1.0: 2.3 mm on frame 1) and is 4.6 cm by the lift.
  ROUND 3 (critics r2: the load too small to read from the front): more of it across (SX 4.4, SZ 2.0: 4.0-4.2 cm across),
          the wait breathes 1.4 cm fore-aft (DEPTH, for the side camera). A sin^2 lift was tried and dropped (slide p95 x2)."""
import math
import numpy as np

def sm(x):
    x = max(0.0, min(1.0, x)); return x * x * x * (x * (6 * x - 15) + 10)

def ss(x):
    x = max(0.0, min(1.0, x)); return x * x * (3 - 2 * x)

def bump(f, a, b):
    if f <= a or f >= b: return 0.0
    return math.sin(math.pi * (f - a) / (b - a)) ** 2

P = dict(N_WAIT=31, DIP=3.4, DIP2=0.75, BOT=7.0, PHASE=11.0, SWAY=1.35, HIP_G=0.9, DEPTH=1.4, LAG=2.0, HEEL_R=12.0, HEEL_L=7.0,
         SX=4.4, SZ=2.0, RAMP=8.0, SIT=1.2, CX=5.8, XA=10.0, XB=14.0, T0=6.0, T1=16.0, K=1.0, ABSORB=2.0, ABS_LEN=3.0,
         DIP_STEP=1.2, CX_R=1.5, EM=1.0, L=20.0, LIFT=5.5, N_STEP=24, F1=(6, 11), F2=(12, 17))
W = 2 * math.pi / 30.0

def wait_dip(f):
    u = f % 15.0; b = P['BOT']
    if u <= b: return (1 - math.cos(math.pi * u / b)) / 2
    return (1 + math.cos(math.pi * (u - b) / (15.0 - b))) / 2

def wait_amp(f):
    a = (1 + P['DIP2']) / 2 + (1 - P['DIP2']) / 2 * math.cos(W * f)
    return P['DIP'] * a

def wait_y(f):
    return -wait_amp(f) * wait_dip(f + P['PHASE']) + wait_amp(0.0) * wait_dip(P['PHASE']) * (wait_amp(f) / wait_amp(0.0))

def wait_body(f):
    return np.array([P['SWAY'] * math.sin(W * f), wait_y(f), -P['DEPTH'] * (1 - math.cos(W * f))])

def grade(y):   # the side sway a controller at height y takes: HIP_G at the hips (89), all of it from spine_05 (124) up
    return P['HIP_G'] + (1 - P['HIP_G']) * max(0.0, min(1.0, (y - 89.5) / (124.0 - 89.5)))

def zgrade(y):  # the fore-aft part of the loop stays the spine's (0 at the hips)
    return max(0.0, min(1.0, (y - 89.5) / (124.0 - 89.5)))

def graded(off, y):
    return np.array([off[0] * grade(y), off[1], off[2] * zgrade(y)])

def wait_hands(f):
    return wait_body(f - P['LAG'])

HAND_C = wait_hands(0.0)

def wait_heels(f):
    s = math.sin(W * f)
    return (P['HEEL_R'] * max(0.0, s) ** 2, P['HEEL_L'] * max(0.0, -s) ** 2)

def flat(v): return np.array([v[0], 0.0, v[2]])
def unit(v): return v / max(1e-6, np.linalg.norm(v))

V_OF = {'in': (0, 0, 1), 'out': (0, 0, -1), 'left': (1, 0, 0), 'right': (-1, 0, 0)}
FIRST = {'in': 'l', 'out': 'r', 'left': 'l', 'right': 'r'}

def step_tail(f):
    tail = sm((f - P['F2'][1]) / (P['N_STEP'] - 1 - P['F2'][1]))
    g = f - (P['N_STEP'] - 1)
    return np.array([P['SWAY'] * math.sin(W * g), 0.0, -P['DEPTH'] * (1 - math.cos(W * g))]) * tail

def tail_y(f):
    END = P['F2'][1]; last = P['N_STEP'] - 1; a = END + P['ABS_LEN']
    if f <= END: return 0.0
    if f <= a: return -P['ABSORB'] * (1 - math.cos(math.pi * (f - END) / P['ABS_LEN'])) / 2
    T = last - a; t = min(1.0, (f - a) / T)
    v0 = (wait_y(0.5) - wait_y(-0.5)) * T
    h00 = 2 * t ** 3 - 3 * t ** 2 + 1; h11 = t ** 3 - t ** 2
    return h00 * -P['ABSORB'] + h11 * v0 + (wait_y(f - last) if f > last else 0.0)

def foot_off(f, w, V):   # the swing: up on sin(pi u), along on a smootherstep over the whole window (round 3 tried sin^2: slide p95 0.16 -> 0.35 m/s, kept sin)
    u = (f - w[0]) / float(w[1] - w[0])
    if u <= 0: return np.zeros(3)
    if u >= 1: return V.copy()
    return V * sm(u) + np.array([0.0, P['LIFT'] * math.sin(math.pi * u), 0.0])

def ease_on(u):   # half a smoothstep, half a sine ease-out: it leaves frame 0 already moving (the bounce is moving) and
    u = max(0.0, min(1.0, u))   # is most of the way over the standing foot when the first ball leaves
    return P['EM'] * ss(u) + (1 - P['EM']) * math.sin(0.5 * math.pi * u)

def onA(f):   # on the foot that stays: up over 0..RAMP, off over XA..XB
    return ease_on(f / P['RAMP']) * (1 - ss((f - P['XA']) / (P['XB'] - P['XA'])))

def onC(f):   # on the landed foot: XA..XB, held until the second is nearly down, back to the middle by the frame a chained step cuts in (F2 end + 1: the take meets itself there)
    return ss((f - P['XA']) / (P['XB'] - P['XA'])) * (1 - ss((f - P['F2'][1] + 2) / 3.0))   # 0 by the cut (F2 end + 1)

def step_body(f, d, pel0, foot):
    V = np.array(V_OF[d], float) * P['L']
    first = FIRST[d]; second = 'r' if first == 'l' else 'l'
    toA = flat(foot[second] - pel0)
    A = np.array([math.copysign(P['SX'], toA[0]), 0.0, math.copysign(P['SZ'], toA[2])])
    # straight toward the landed foot: CX when the lead lifts second (the guard's hips sit 0.59 toward the lead), CX_R when the
    # rear does (the weight is on the lead already)
    C = unit(flat(foot[first] - pel0)) * (P['CX'] if second == 'l' else P['CX_R'])
    END = P['F2'][1]
    u = (f - P['T0']) / (P['T1'] - P['T0'])
    t = V * sm(max(0.0, u) ** P['K'])
    y = -P['DIP_STEP'] * bump(min(f, END), 0, END) - P['SIT'] * onA(f) + tail_y(f)
    return t + A * onA(f) + C * onC(f) + np.array([0.0, y, 0.0])

def feet_at(f, d, foot):
    V = np.array(V_OF[d], float) * P['L']
    first = FIRST[d]; second = 'r' if first == 'l' else 'l'
    return {first: foot[first] + foot_off(f, P['F1'], V), second: foot[second] + foot_off(f, P['F2'], V)}

def weight(f, d, pel0, foot, mid):   # (t toward the lifted foot 0..1 or None, which foot is up)
    first = FIRST[d]; second = 'r' if first == 'l' else 'l'
    ft = feet_at(f, d, mid)
    up = first if ft[first][1] - mid[first][1] > 0.5 else (second if ft[second][1] - mid[second][1] > 0.5 else None)
    hip = flat(pel0 + step_body(f, d, pel0, foot))
    if up is None: return None, None, hip
    stay = second if up == first else first
    a, b = flat(ft[stay]), flat(ft[up]); ab = b - a
    return float(np.dot(hip - a, ab) / np.dot(ab, ab)), up, hip

if __name__ == '__main__':
    import json, sys
    rb = json.load(open(sys.argv[1] if len(sys.argv) > 1 else 'E:/FightCamp/wt_tmp/WALK2B/rb_wait_d.json'))
    g = lambda k: np.array(rb['bones'][k]['p'][0], float)
    pel0 = g('Hips'); foot = {'l': g('LeftFoot'), 'r': g('RightFoot')}
    mid = {s: 0.5 * (g(S + 'Foot') + g(S + 'Toes')) for s, S in (('l', 'Left'), ('r', 'Right'))}   # the foot's middle (ball..ankle)
    w = [graded(wait_body(f), 89.0) for f in range(31)]
    dv = [np.linalg.norm(wait_body(f) - wait_body(f - 1)) * 10 for f in range(1, 31)]
    print('WAIT head mm/frame min %.2f max %.2f' % (min(dv), max(dv)))
    print('WAIT hips x range %.2f cm (2-3), chest x range %.2f cm, hips path at the loop %.3f cm' % (
        max(p[0] for p in w) - min(p[0] for p in w), 2 * P['SWAY'], float(np.linalg.norm(flat(w[30] - w[0])))))
    worst = 0.0
    for d in ('in', 'out', 'left', 'right'):
        n = P['N_STEP']
        b = [step_body(f, d, pel0, foot) + step_tail(f) for f in range(n)]
        dv = [np.linalg.norm(b[f] - b[f - 1]) * 10 for f in range(1, n)]
        V = np.array(V_OF[d], float) * P['L']
        sw = [np.linalg.norm(flat(foot_off(f, P['F1'], V) - foot_off(f - 1, P['F1'], V))) * 10 for f in range(1, n)]
        hx = b[P['F1'][0] + 1] - b[0]
        print(d.ljust(5), 'hips mm/frame', ' '.join('%.0f' % x for x in dv), '| max 0..7 %.1f' % max(dv[:7]),
              '| shift at ball-leave %.2f across %.2f cm' % (np.linalg.norm(flat(hx)), abs(hx[0])), '| swing max %.0f mm/frame' % max(sw))
        rows = []
        for f in range(n):
            t, up, hip = weight(f, d, pel0, foot, mid)
            if t is not None:
                worst = max(worst, t)
                rows.append('%d:%s%.3f' % (f, up, t))
        print('      weight toward the LIFTED foot (0 = on the standing foot, < 0.5 = never on the lifted one):', ' '.join(rows))
    print('WORST weight toward a lifted foot %.3f (bar <= 0.5)' % worst)
