"""WALK5 (S599, ops/research/TASK_WALK5.md): the CURVES the five _e takes are keyed from, kept apart from Cascadeur so they can be
checked offline (python curves.py prints every frame's body move, mm a frame) and exec'd by author_wait.py / author_step.py.
Cascadeur space: cm, y up, he faces +z, his left = +x (orthodox: the LEFT foot leads). The front camera's across axis = x.

THE BOUNCE (wait): N = 31 frames (1.0 s, frame 30 = frame 0), two bounces.
  dip   - DIP cm, tops 15 frames apart, the bottom BOT frames after each top: a cosine half down, a cosine half back up (C1,
          no sin^2 dwell; each turn-round falls where the sway is fast). Frame 0 is the guard PHASE frames past a top, half way
          UP: the bounce rides about the guard's height and leaves frame 0 already rising (as a step's landing comes back up).
  sway  - x = SWAY sin(w f), z = -DEPTH (1 - cos(w f)), w = 2 pi / 30 (half the bounce rate: the lead foot loads, then the
          rear): the chest and head draw a small flat loop, so the body is never still in the horizontal either. Feet pinned.
          THE HIPS DO NOT SWAY: FREE PLAY pins a take's hip travel (FightClips.hold_root_xz) and moves the body along it only
          for a punch or a step (FreeBoxer._play), so hips swaying in the wait would slide both feet in the game. The sway is
          the spine's: each controller takes grade(its height) of it (0 at the hips, all of it from spine_05 up).
  heels - the heel of the foot the weight leaves lifts about its ball (HEEL_R / HEEL_L deg), flat at frame 0.
  hands - the body's move LAG frames late (the gloves ride a beat behind). Frame 0 of the hands is the body at -LAG: a
          constant HAND_C the steps carry too (so every take's frame 0 is the bounce's frame 0, first_pose_err).
THE STEPS (in / out / left / right): N = 24, F1 = 4..9 (first foot: 5 frames, one later than WALK4's, more lead for the
  shift), F2 = 10..15 (second foot: one frame on both feet first, the weight over the landed foot), END = 15 (the step
  time is unchanged).
  shift - from frame 0 the hips and head go over the foot that stays: SX cm ACROSS (x, the front camera sees it) and SZ cm
          along z (so the move toward that foot is >= 2 cm too: tests/walk_knee_test.gd), toward that foot, over RAMP frames on a front-loaded ease (sm(u^0.7)): >= 2 cm across by frame 3,
          before the first ball leaves, never more than ~11 mm a frame.
  cross - then onto the landed foot (CX cm, across the line of travel), XA..XB, back to the middle by END.
  travel- the step's 20 cm on sm(u^K) over T0..T1 (= END: still by the frame a chained step cuts in, or the joins skate) (slow while the first foot is still up: the torso <= 12 mm a frame
          through frames 0..7, the pop of WALK4 was the weight crossing 4.4 cm in 3 frames).
  absorb- the landing: the hips sink ABSORB cm from END and come back by N-1, with the bounce's sway starting into the
          last frames (the wait takes over with its own speed: no flat frame at the hand-over)."""
import math
import numpy as np

def sm(x):
    x = max(0.0, min(1.0, x)); return x * x * x * (x * (6 * x - 15) + 10)

def bump(f, a, b):
    if f <= a or f >= b: return 0.0
    return math.sin(math.pi * (f - a) / (b - a)) ** 2

P = dict(N_WAIT=31, DIP=3.4, DIP2=0.75, BOT=7.0, PHASE=11.0, SWAY=1.55, DEPTH=0.7, LAG=2.0, HEEL_R=12.0, HEEL_L=7.0,
         SX=2.8, SZ=1.6, RAMP=5.5, CX=3.0, XA=5.5, XB=10.5, YB=16.0, T0=3.0, T1=15.0, K=1.9, ABSORB=2.0, ABS_LEN=3.0, DIP_STEP=2.0, L=20.0,
         N_STEP=24, F1=(4, 9), F2=(10, 15))
W = 2 * math.pi / 30.0

def wait_dip(f):   # 0 at the top, 1 at the bottom; period 15
    u = f % 15.0; b = P['BOT']
    if u <= b: return (1 - math.cos(math.pi * u / b)) / 2
    return (1 + math.cos(math.pi * (u - b) / (15.0 - b))) / 2

def wait_amp(f):   # the two bounces of the loop are not the same size (DIP, then DIP x DIP2): not a metronome
    a = (1 + P['DIP2']) / 2 + (1 - P['DIP2']) / 2 * math.cos(W * f)
    return P['DIP'] * a

def wait_y(f):   # the bounce about the guard's own height: frame 0 is the guard half way up a dip (PHASE frames past a top)
    return -wait_amp(f) * wait_dip(f + P['PHASE']) + wait_amp(0.0) * wait_dip(P['PHASE']) * (wait_amp(f) / wait_amp(0.0))

def wait_body(f):   # the hips / chest / head offset (cm) at frame f (any real f; periodic in 30)
    return np.array([P['SWAY'] * math.sin(W * f), wait_y(f), -P['DEPTH'] * (1 - math.cos(W * f))])

def grade(y):   # how much of the sway a controller at height y (cm) takes: 0 at the hips (89), 1 from spine_05 (124) up
    return max(0.0, min(1.0, (y - 89.5) / (124.0 - 89.5)))

def graded(off, y):
    g = grade(y); return np.array([off[0] * g, off[1], off[2] * g])

def wait_hands(f):
    return wait_body(f - P['LAG'])

HAND_C = wait_hands(0.0)   # the gloves' frame-0 offset every take carries

def wait_heels(f):   # (rear, lead) heel lift, deg
    s = math.sin(W * f)
    return (P['HEEL_R'] * max(0.0, s) ** 2, P['HEEL_L'] * max(0.0, -s) ** 2)

def flat(v): return np.array([v[0], 0.0, v[2]])
def unit(v): return v / max(1e-6, np.linalg.norm(v))

V_OF = {'in': (0, 0, 1), 'out': (0, 0, -1), 'left': (1, 0, 0), 'right': (-1, 0, 0)}
FIRST = {'in': 'l', 'out': 'r', 'left': 'l', 'right': 'r'}

def step_tail(f):   # the bounce's sway eased in over the step's tail (graded like the wait's), 0 at the last frame
    tail = sm((f - P['F2'][1]) / (P['N_STEP'] - 1 - P['F2'][1]))
    g = f - (P['N_STEP'] - 1)
    return np.array([P['SWAY'] * math.sin(W * g), 0.0, -P['DEPTH'] * (1 - math.cos(W * g))]) * tail

def tail_y(f):   # 0 to the landing; sink ABSORB cm over ABS_LEN frames; then up through the guard's height into the bounce
    END = P['F2'][1]; last = P['N_STEP'] - 1; a = END + P['ABS_LEN']
    if f <= END: return 0.0
    if f <= a: return -P['ABSORB'] * (1 - math.cos(math.pi * (f - END) / P['ABS_LEN'])) / 2
    T = last - a; t = min(1.0, (f - a) / T)
    v0 = (wait_y(0.5) - wait_y(-0.5)) * T   # the bounce's own speed at its frame 0 (cm a frame x T)
    h00 = 2 * t ** 3 - 3 * t ** 2 + 1; h01 = -2 * t ** 3 + 3 * t ** 2; h11 = t ** 3 - t ** 2
    return h00 * -P['ABSORB'] + h01 * 0.0 + h11 * v0 + (wait_y(f - last) if f > last else 0.0)

def step_body(f, d, pel0, foot):   # foot: {'l': pos, 'r': pos} (the feet's base positions, cm)
    V = np.array(V_OF[d], float) * P['L']
    first = FIRST[d]; second = 'r' if first == 'l' else 'l'
    toA = flat(foot[second] - pel0)
    A = np.array([math.copysign(P['SX'], toA[0]), 0.0, math.copysign(P['SZ'], toA[2])])
    toC = flat(foot[first] + V - (pel0 + 0.5 * V))
    toC = unit(toC - np.dot(toC, unit(V)) * unit(V))
    C = toC * P['CX']
    END = P['F2'][1]
    onA = sm(max(0.0, f / P['RAMP']) ** 0.7) * (1 - sm((f - P['XA']) / (P['XB'] - P['XA'])))
    onC = sm((f - P['XA']) / (P['XB'] - P['XA'])) * (1 - sm((f - P['XB']) / (P['YB'] - P['XB'])))
    u = (f - P['T0']) / (P['T1'] - P['T0'])
    t = V * sm(max(0.0, u) ** P['K'])
    # walk4's knee dip; the landing absorb (ABSORB cm over ABS_LEN frames from END); then the bounce itself eased in, so the
    # last frame is the bounce's frame 0 with the bounce's own speed (the wait takes over with no flat frame)
    last = P['N_STEP'] - 1
    y = -P['DIP_STEP'] * bump(min(f, END), 0, END) + tail_y(f)
    return t + A * onA + C * onC + np.array([0.0, y, 0.0])

if __name__ == '__main__':
    import json, sys
    rb = json.load(open(sys.argv[1] if len(sys.argv) > 1 else 'E:/FightCamp/wt_tmp/WALK2B/rb_wait_d.json'))
    g = lambda k: np.array(rb['bones'][k]['p'][0], float)
    pel0 = g('Hips'); foot = {'l': g('LeftFoot'), 'r': g('RightFoot')}
    print('HAND_C', HAND_C.round(3))
    w = [wait_body(f) for f in range(31)]
    dv = [np.linalg.norm(w[f] - w[f - 1]) * 10 for f in range(1, 31)]
    print('WAIT mm/frame min %.2f max %.2f' % (min(dv), max(dv)), ' '.join('%.1f' % x for x in dv))
    print('WAIT x range %.2f cm, glove drop max %.2f mm' % (max(p[0] for p in w) - min(p[0] for p in w),
          max((wait_body(f)[1] - wait_hands(f)[1]) * 10 for f in range(31))))
    for d in ('in', 'out', 'left', 'right'):
        n = P['N_STEP']
        b = [step_body(f, d, pel0, foot) + step_tail(f) for f in range(n + 2)]
        nxt = [b[n - 1] + wait_body(k) for k in range(3)]   # the bounce after the last frame
        dv = [np.linalg.norm(b[f] - b[f - 1]) * 10 for f in range(1, n)] + [np.linalg.norm(nxt[k + 1] - nxt[k]) * 10 for k in range(2)]
        print(d.ljust(5), 'mm/frame', ' '.join('%.1f' % x for x in dv), '| max<=7 %.1f' % max(dv[:7]),
              '| x@F1 %.2f cm' % (b[P['F1'][0]][0] - b[0][0]), 'last', (b[n - 1] - (np.array(list(P['V'][d])) if False else 0)).round(2) if False else '', 'tail->wait mm', round(float(np.linalg.norm(b[n-1]-b[n-2])*10),1), round(float(np.linalg.norm(wait_body(1)-wait_body(0))*10),1))
