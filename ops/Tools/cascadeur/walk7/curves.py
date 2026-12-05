"""WALK7 (S600, ops/research/TASK_WALK7.md step 5): the ONE fix WALK6 named as real - walk6/curves.py (read its notes) with
the hips' TRAVEL eased out to arrive WITH the trailing foot's plant, and the landing absorb on the plant frame. Everything else is
walk6's (the load before the lift, the cross, the swing, the weight never on a lifted foot, the wait).
  WALK6: the travel ran on a smootherstep from T0 6 to T1 16 while the trailing foot lands on F2 end (17); with the cross going
         back to the middle (15..18) the hips' speed fell 21 -> 7 mm in one frame (frame 14) and the body "stopped dead, then
         the foot caught up" (dense window 2 critic, walk6 r3).
  The numbers (curves.py): XA/XB 10..13.5 (the cross onto the landed foot half a frame shorter), CX 6.2 (5.8), the big return on
         a smootherstep: weight worst 0.500, torso 0..7 8.9 mm a frame, no ground-speed drop over half inside a step.
  WALK7: the travel's speed is a curve we write per frame (TRAVEL_V): a slow rise while the first foot is up, the top as
         the trailing foot leaves, then x0.6 every frame to the plant (frame 17); the cross back to the middle is WALK6's, on the
         same frames as WALK6 (onC: 15..18). The absorb (ABSORB cm, 1.2) reaches its bottom ON the plant frame (from the frame the
         trailing foot is half way down), then the tail comes back up to the bounce.
  python curves.py [rb_wait_d.json]  prints walk6's table plus HIPS SPEED per frame, the worst one-frame drop inside the step
  (frames 1..17; a drop counts when the frame before moved >= FLOOR_MM), and where the travel is at the plant."""
import math, os
import numpy as np
_here = globals().get('WORKDIR') or os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(_here, '..', 'walk6', 'curves.py'), encoding='utf-8').read().split("if __name__ == '__main__':")[0])
P.update(ABSORB=2.0, ABS_LEN=3.0, FLOOR_MM=4.0, BACK0=13, XA=10.0, XB=13.5, CX=6.2,
         # the travel's speed, frame T0+1 .. the plant (17), relative: a slow rise while the first foot is up (F1 6..11: the
         # weight stays on the standing foot), the top as the trailing foot leaves, then x0.6 a frame down to the plant
         TRAVEL_V=(0.06, 0.13, 0.24, 0.4, 0.6, 0.82, 1.0, 0.85, 0.66, 0.52, 0.36))
if os.environ.get('WALK7_P'): P.update({k: float(v) for k, v in (kv.split('=') for kv in os.environ['WALK7_P'].split(','))})
if os.environ.get('WALK7_TV'): P['TRAVEL_V'] = tuple(float(x) for x in os.environ['WALK7_TV'].split(','))
PLANT = P['F2'][1]

def _travel_table():
    v = list(P['TRAVEL_V'])
    assert len(v) == PLANT - int(P['T0']), 'TRAVEL_V needs one speed per frame T0+1..plant'
    c = np.cumsum([0.0] + v)
    return c / c[-1]
TRAVEL = _travel_table()

def travel_u(f):   # 0 at T0, 1 at the plant: linear between frames (the take is keyed on every frame)
    x = f - P['T0']
    if x <= 0: return 0.0
    if x >= len(TRAVEL) - 1: return 1.0
    i = int(math.floor(x)); w = x - i
    return float(TRAVEL[i] * (1 - w) + TRAVEL[i + 1] * w)

def step_body(f, d, pel0, foot):
    V = np.array(V_OF[d], float) * P['L']
    first = FIRST[d]; second = 'r' if first == 'l' else 'l'
    toA = flat(foot[second] - pel0)
    A = np.array([math.copysign(P['SX'], toA[0]), 0.0, math.copysign(P['SZ'], toA[2])])
    C = unit(flat(foot[first] - pel0)) * (P['CX'] if second == 'l' else P['CX_R'])
    t = V * travel_u(f)
    # the cross back to the middle: a small one (CX_R, the rear lifts second: in / left) eases out WITH the travel from BACK0
    # to the plant; the big one (CX, the lead lifts second: out / right) keeps WALK6's frames (15..18: the weight must stay
    # off the lifted lead until it is nearly down)
    c_on = ss((f - P['XA']) / (P['XB'] - P['XA']))
    if second == 'r':
        a = float(P['BACK0']); ua = travel_u(a)
        c_on *= 1.0 - (0.0 if f <= a else min(1.0, (travel_u(f) - ua) / max(1e-6, 1.0 - ua)))
    else:   # WALK6's onC, its return on a smootherstep (it leaves the landed foot a little later: the lead is still up on 16)
        c_on *= 1 - sm((f - P['F2'][1] + 2) / 3.0)
    y = -P['DIP_STEP'] * bump(min(f, PLANT), 0, PLANT) - P['SIT'] * onA(f) + tail_y(f)
    return t + A * onA(f) + C * c_on + np.array([0.0, y, 0.0])

def hips_at(f, d, pel0, foot):   # what author_step keys on the pelvis controller (step_tail graded at the hips' height)
    return step_body(f, d, pel0, foot) + graded(step_tail(f), pel0[1])

def drops_along(d, pel0, foot):   # the TRAVEL's speed: the hips' move along the step's direction, mm a frame
    u = unit(np.array(V_OF[d], float))
    v = [float(np.dot(flat(hips_at(f, d, pel0, foot) - hips_at(f - 1, d, pel0, foot)), u)) * 10 for f in range(1, P['N_STEP'])]
    worst = (1.0, 0)
    for f in range(2, PLANT + 1):
        a, b = v[f - 2], v[f - 1]
        if a >= P['FLOOR_MM'] and b / a < worst[0]: worst = (b / a, f)
    return v, worst

def drops(d, pel0, foot):   # ground speed; a frame where the hips TURN (the next frame's move points back, dot < 0) is a
    # change of direction (the load onto the standing foot, then the travel the other way in a side step), not a stop
    h = [flat(hips_at(f, d, pel0, foot)) for f in range(P['N_STEP'])]
    m = [h[f] - h[f - 1] for f in range(1, P['N_STEP'])]
    v = [np.linalg.norm(x) * 10 for x in m]
    worst = (1.0, 0)
    for f in range(2, PLANT + 1):
        a, b = v[f - 2], v[f - 1]
        turn = float(np.dot(m[f - 2], m[f - 1])) < 0 or (f < len(m) and float(np.dot(m[f - 1], m[f])) < 0)
        if a >= P['FLOOR_MM'] and not turn and b / a < worst[0]: worst = (b / a, f)
    return v, worst

if __name__ == '__main__':
    import json, sys
    rb = json.load(open(sys.argv[1] if len(sys.argv) > 1 and sys.argv[1] != '-w' else 'E:/FightCamp/wt_tmp/WALK2B/rb_wait_d.json'))
    g = lambda k: np.array(rb['bones'][k]['p'][0], float)
    pel0 = g('Hips'); foot = {'l': g('LeftFoot'), 'r': g('RightFoot')}
    mid = {s: 0.5 * (g(S + 'Foot') + g(S + 'Toes')) for s, S in (('l', 'Left'), ('r', 'Right'))}
    print('TRAVEL (share of 20 cm by frame from T0):', ' '.join('%.3f' % x for x in TRAVEL))
    W_ = 0.0; bad = 0
    for d in ('in', 'out', 'left', 'right'):
        v, (r, fr) = drops(d, pel0, foot)
        b = [hips_at(f, d, pel0, foot) for f in range(P['N_STEP'])]
        left = np.linalg.norm(flat(b[-1] - b[PLANT])) * 10
        ws = [weight(f, d, pel0, foot, mid)[0] for f in range(P['N_STEP'])]
        W_ = max([W_] + [x for x in ws if x is not None])
        if '-w' in sys.argv: print('      weight', ' '.join('%d:%.2f' % (f, x) for f, x in enumerate(ws) if x is not None))
        va, (ra, fa) = drops_along(d, pel0, foot)
        bad += 1 if r < 0.5 else 0
        print('      along the step mm/frame', ' '.join('%.0f' % x for x in va), '(reported: out / right rock back to the middle on the plant)')
        print(d.ljust(5), 'HIPS ground mm/frame', ' '.join('%.0f' % x for x in v), '| worst drop %.2f at f%d (BAR >= 0.5, turns excluded)' % (r, fr),
              '| max 0..7 %.1f (bar <= 12)' % max(v[:7]), '| travel left after the plant %.1f mm' % left)
    print('WALK7CURVES worst weight toward a lifted foot %.3f (<= 0.5); steps failing the drop bar %d' % (W_, bad))
