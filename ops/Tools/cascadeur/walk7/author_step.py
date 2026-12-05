"""WALK7 (S600, TASK_WALK7.md step 5): walk6/author_step.py word for word with walk7/curves.py (the hips' travel eased out to
arrive WITH the trailing plant, the 1.2 cm absorb on the plant frame; read its notes). WALK6's notes:
WALK6 (S600, TASK_WALK6.md step 4): walk5/author_step.py with walk6/curves.py (read its notes): the weight goes 5 cm onto the
foot that stays over the first 5-7 frames (3 cm across, front-loaded, the loaded knee sits SIT cm deeper), never onto a foot
that is off the floor (curves.py prints the table), the cross straight toward the landed foot, the travel held until the first
foot is down, and each swing on sin(pi u) up / smootherstep along over its whole window (WALK5: 0 -> 4 cm up in one frame and
10 cm along in one frame, the critics' "pop"). F1 / F2 / LIFT come from curves.P. The floor (lead_down) and the heel push are
WALK5's.
Globals (strings): DIR, OUT_RB, SAVE (and walk4's LIFT, HEEL, F1, F2, N, L_CM)."""
import json, math, traceback
import numpy as np
try:
    import csc
    exec(open(WORKDIR + '/curves.py', encoding='utf-8').read())
    DIR = globals().get('DIR', 'in'); L = float(globals().get('L_CM', '20')); N = int(globals().get('N', '24'))
    F1 = list(P['F1']); F2 = list(P['F2'])
    HEEL = math.radians(float(globals().get('HEEL', '6')))
    WSH = float(globals().get('WSHIFT', '3')); DIP = float(globals().get('DIP', '2'))
    V = {'in': (0, 0, 1), 'out': (0, 0, -1), 'left': (1, 0, 0), 'right': (-1, 0, 0)}[DIR]
    V = np.array(V, float) * L
    first = {'in': 'l', 'out': 'r', 'left': 'l', 'right': 'r'}[DIR]; second = 'r' if first == 'l' else 'l'
    ds = app.current_scene().domain_scene()
    mv = ds.model_viewer(); dv = mv.data_viewer(); bv = mv.behaviour_viewer(); lv = ds.layers_viewer()
    OBJ = {mv.get_object_name(o): o for o in mv.get_objects()}
    SOLVED = ('calf_MainPoint', 'calf_AdditionalPoint', 'lowerarm_MainPoint', 'lowerarm_AdditionalPoint')
    ctl = [n for n, o in OBJ.items() if mv.get_object_type_name(o) in ('Point', 'Limb Direction') and not n.startswith(SOLVED)]
    did = {n: bv.get_behaviour_data(bv.get_behaviour_by_name(OBJ[n], 'Transform'), 'global_position') for n in ctl}
    base = {n: np.array(dv.get_data_value(did[n], 0), float) for n in ctl}
    def sm(x):
        x = max(0.0, min(1.0, x)); return x * x * x * (x * (6 * x - 15) + 10)
    def bump(f, a, b):
        if f <= a or f >= b: return 0.0
        return math.sin(math.pi * (f - a) / (b - a)) ** 2
    def side_of(n):
        for s in ('l', 'r'):
            if n.endswith('_' + s) and n.startswith(('foot_', 'ball_')): return s
        return None
    pel0 = base['pelvis_MainPoint']; flat = lambda v: np.array([v[0], 0.0, v[2]])
    def unit(v): return v / max(1e-6, np.linalg.norm(v))
    toA = unit(flat(base['foot_MainPoint_' + second] - pel0))                       # weight onto the foot that stays
    toC = flat(base['foot_MainPoint_' + first] + V - (pel0 + 0.5 * V))               # then onto the landed foot: across the
    toC = unit(toC - np.dot(toC, unit(V)) * unit(V))                                 # line of travel only (no overshoot)
    def foot_off6(f, w):
        return foot_off(f, w, V)   # curves.py: sin(pi u) up, smootherstep along
    ABS = float(globals().get('ABSORB', '1.2')); TAIL = int(globals().get('TAIL', '6'))
    HOLD = int(globals().get('HOLD', '2'))   # frames 0..HOLD are the guard itself (FreeBoxer starts a step ~1.5 frames in)
    END = F2[1]   # the next step starts here (foot_db move_s[1]): the body is settled by then, frames END..N-1 hold still
    MID1 = 0.5 * (F1[0] + F1[1])
    RAMP = max(1, int(globals().get('RAMP', str(F1[0] - HOLD))))
    FOOT0 = {s: base['foot_MainPoint_' + s] for s in ('l', 'r')}
    def body(f):
        return step_body(f, DIR, pel0, FOOT0)
    HANDS = ('hand_', 'lowerarm_LimbDir', 'upperarm_LimbDir')
    # THE FLOOR (FloorStand, kept in FREE PLAY: the hips come down until the lower standing foot's ball or heel is on the
    # canvas). In this guard the lead ball floats LEAD_HI cm above the rear ball, so whenever the lead stands ALONE the
    # body would drop that much. The lead foot stands at the rear ball's height while it stands alone (vertical only: it
    # never slides), back to the guard's height when both stand again.
    def lead_clear(s):
        return min(base['ball_MainPoint_' + s][1] - float(globals().get('BALL_REST', '0.95')),
                   base['foot_MainPoint_' + s][1] - float(globals().get('ANKLE_REST', '7.86')))
    LEAD_HI = max(0.0, lead_clear('l') - lead_clear('r'))
    def lead_down(f):
        if first == 'l':   # the lead lands low (end of F1), stands alone through F2, comes back up after the rear lands
            if f <= F1[1]: return LEAD_HI * sm((f - F1[0]) / float(F1[1] - F1[0]))
            if f <= F2[1]: return LEAD_HI
            return LEAD_HI * (1 - sm((f - F2[1]) / 2.0))
        if f <= F2[0]: return LEAD_HI * sm(f / float(F1[0]))   # lead stands alone through F1: down while both stand
        return LEAD_HI * (1 - sm((f - F2[0]) / float(F2[1] - F2[0])))
    def rot_axis(v, ax, a):
        ax = unit(ax); return v * math.cos(a) + np.cross(ax, v) * math.sin(a) + ax * np.dot(ax, v) * (1 - math.cos(a))
    rows = []
    for f in range(N):
        b = body(f); row = {}
        fo = {first: foot_off6(f, F1), second: foot_off6(f, F2)}
        fo['l'] = fo['l'] - np.array([0.0, lead_down(f), 0.0])
        for n in ctl:
            s = side_of(n)
            if s: row[n] = base[n] + fo[s]
            elif n.startswith('calf_LimbDir_'): row[n] = base[n] + 0.5 * (b + fo[n[-1]])
            elif n.startswith(HANDS): row[n] = base[n] + HAND_C + b + step_tail(f)
            else: row[n] = base[n] + b + graded(step_tail(f), base[n][1])
        # the push: the heel of the foot that stands while the other is up lifts about its ball, flat again before it moves
        for s, w_other, w_own in ((second, F1, F2), (first, F2, None)):
            a = HEEL * bump(f, w_other[0] - 1, w_own[0] if w_own else w_other[1] + 2) if s == second else 0.0
            if a <= 0: continue
            ball = row['ball_MainPoint_' + s]
            fwd = flat(base['ball_MainPoint_' + s] - base['foot_MainPoint_' + s]); ax = np.cross(np.array([0, 1.0, 0]), unit(fwd))
            for n in ('foot_MainPoint_' + s, 'foot_Self0Point_' + s):
                if n in row: row[n] = ball + rot_axis(row[n] - ball, ax, a)
        rows.append(row)
    tracks = {lv.layer_id_by_obj_id_or_null(OBJ[n]) for n in ctl}
    def key(me, ue, su):
        for tr in tracks:
            for f in range(N): me.layers_editor().set_fixed_interpolation_or_key_if_need(tr, f, True)
        me.fit_animation_size_by_layers()
        for f in range(N):
            for n in ctl: me.data_editor().set_data_value(did[n], f, np.array(rows[f][n], dtype=np.float32))
            su.run_update(set(did.values()), f)
    print('lead floats %.2f cm over the rear (FloorStand)' % LEAD_HI)
    print('keyed', ds.modify_update('WALK7 ' + DIR, key), len(ctl), 'controllers', N, 'frames', 'frames_count', lv.frames_count())
    if globals().get('SAVE'): app.current_scene().save(SAVE)
    exec(open(WORKDIR + '/../walk2b/readback.py', encoding='utf-8').read())
except Exception:
    print('TRACEBACK', traceback.format_exc())
