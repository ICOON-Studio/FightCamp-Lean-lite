"""WALK2B (S599, ops/research/TASK_WALK2.md phase 2): THE FOUR BOXING STEPS KEYED IN CASCADEUR on OUR body in OUR guard.
The scene is guard_rigged.casc (import_rig.py: mh_boxer_11 posed in st_wait frame 0, Biped quick rig). Every point
controller is written on every frame from its frame-0 value (the guard), so frame 0 and the last frame ARE the guard (moved
by the step's length on the last). Cascadeur space = Godot's x 100 (cm, y up, he faces +z, his left = +x, orthodox: the
left foot leads). OVERHAND2's author.py is the pattern (globals in, rig solves knees and elbows, readback out).
  dir   - in (+z) / out (-z) / left (+x) / right (-x). The foot on the side of the travel goes first (in: lead, out: rear,
          left: lead, right: rear); the other follows the same distance, so the stance is the guard's at the end.
  weight - before the first foot leaves, the hips shift toward the foot that stays (WSHIFT cm) and drop (DIP cm, knees
          bend); when the first foot has landed the weight crosses to it, then the second foot goes.
  feet  - a moving foot lifts (LIFT cm, above the ruler's 3 cm "down" band before it travels: it travels only while up),
          the standing foot is pinned where it stands (ball and toe never written off its spot); its heel lifts HEEL deg
          about the ball while the other foot is in the air (the push), and is flat again before it moves.
  floor - in this guard the lead ball floats ~1.8 cm above the rear ball; the lead stands at the rear ball's height while
          it stands alone (FloorStand would drop the body that much); see lead_down.
  join  - the body is settled at F2's end (the next step starts there, foot_db move_s[1]); the last frames hold still.
Globals (strings): DIR, L_CM (20), N (22), F1 ("4,11"), F2 ("12,19"), HOLD (2), LIFT (5.5), HEEL (6), WSHIFT (3), DIP (2), BALL_REST
(0.95) / ANKLE_REST (7.86) (the body's rest heights, FloorStand's canvas), OUT_RB, SAVE.
Writes OUT_RB: per frame, the 22 game bones' global rotation (3x3) and position (cm), from the solved joints."""
import json, math, traceback
import numpy as np
try:
    import csc
    DIR = globals().get('DIR', 'in'); L = float(globals().get('L_CM', '20')); N = int(globals().get('N', '22'))
    F1 = [int(x) for x in globals().get('F1', '4,11').split(',')]; F2 = [int(x) for x in globals().get('F2', '12,19').split(',')]
    LIFT = float(globals().get('LIFT', '5.5')); HEEL = math.radians(float(globals().get('HEEL', '6')))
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
    def foot_off(f, w):
        u = (f - w[0]) / float(w[1] - w[0])
        if u <= 0: return np.zeros(3)
        if u >= 1: return V.copy()
        return V * sm((u - 0.15) / 0.7) + np.array([0.0, LIFT * math.sin(math.pi * u) ** 0.6, 0.0])
    HOLD = int(globals().get('HOLD', '2'))   # frames 0..HOLD are the guard itself (FreeBoxer starts a step ~1.5 frames in)
    END = F2[1]   # the next step starts here (foot_db move_s[1]): the body is settled by then, frames END..N-1 hold still
    def body(f):
        t = V * sm((f - (F1[0] - 1)) / float(END - F1[0] + 1))
        w = toA * WSH * bump(f, HOLD, F1[1]) + toC * WSH * bump(f, F1[1], END)
        return t + w + np.array([0.0, -DIP * bump(min(f, END), HOLD, END), 0.0])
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
            return LEAD_HI * (1 - sm((f - F2[1]) / float(max(1, N - 1 - F2[1]))))
        if f <= F2[0]: return LEAD_HI * sm(f / float(F1[0]))   # lead stands alone through F1: down while both stand
        return LEAD_HI * (1 - sm((f - F2[0]) / float(F2[1] - F2[0])))
    def rot_axis(v, ax, a):
        ax = unit(ax); return v * math.cos(a) + np.cross(ax, v) * math.sin(a) + ax * np.dot(ax, v) * (1 - math.cos(a))
    rows = []
    for f in range(N):
        b = body(f); row = {}
        fo = {first: foot_off(f, F1), second: foot_off(f, F2)}
        fo['l'] = fo['l'] - np.array([0.0, lead_down(f), 0.0])
        for n in ctl:
            s = side_of(n)
            if s: row[n] = base[n] + fo[s]
            elif n.startswith('calf_LimbDir_'): row[n] = base[n] + 0.5 * (b + fo[n[-1]])
            else: row[n] = base[n] + b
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
    print('keyed', ds.modify_update('WALK2B ' + DIR, key), len(ctl), 'controllers', N, 'frames', 'frames_count', lv.frames_count())
    if globals().get('SAVE'): app.current_scene().save(SAVE)
    exec(open(WORKDIR + '/readback.py', encoding='utf-8').read())
except Exception:
    print('TRACEBACK', traceback.format_exc())
