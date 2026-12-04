"""WALK4 (S599, ops/research/TASK_WALK4.md item 3): THE PIVOTS keyed in Cascadeur on OUR body in the re-keyed guard
(guard_d.casc): a turn of ANG deg on the LEAD foot's ball, the rear foot sweeping round, ending in the guard (turned).
As walk2b/author.py: every point controller is written on every frame from its frame-0 value (the guard). Cascadeur space =
Godot's x 100 (cm, y up, he faces +z, his left = +x, orthodox: the left foot leads). + ANG = he turns to his left.
  weight - first onto the lead foot (WSHIFT cm toward its ankle, frames 0..R0), held through the turn, back after it.
  turn   - every controller turns about the vertical line through the lead ball by ANG x smoothstep over R0..R1: the lead ball
           is ON that line, so it never moves; the lead heel swings round it (and lifts HEEL_L deg about the ball while
           turning: he pivots on the ball). The rear foot lifts LIFT cm while it sweeps (it never slides), down at R1.
  floor  - in this guard the lead ball floats ~1.8 cm over the rear ball (FloorStand): while the rear foot is up the lead
           stands at the rear ball's height (walk2b/author.py lead_down), back up when both stand.
  knees  - the hips dip DIP cm through the turn (the knees bend; the rig solves them, their direction controllers turn with
           the body, so the knees stay over the toes).
Globals (strings): ANG (30), N (24), R0 (5), R1 (17), WSHIFT (3), DIP (1.5), LIFT (2.5), HEEL_L (8), BALL_REST (0.95),
ANKLE_REST (7.86), OUT_RB, SAVE.  Writes OUT_RB with walk2b/readback.py."""
import math, traceback
import numpy as np
try:
    ANG = math.radians(float(globals().get('ANG', '30'))); N = int(globals().get('N', '24'))
    R0 = int(globals().get('R0', '5')); R1 = int(globals().get('R1', '17'))
    WSH = float(globals().get('WSHIFT', '3')); DIP = float(globals().get('DIP', '1.5')); LIFT = float(globals().get('LIFT', '2.5'))
    HEEL = math.radians(float(globals().get('HEEL_L', '8')))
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
    def plateau(f, a, b, c, d): return sm((f - a) / float(b - a)) * (1 - sm((f - c) / float(d - c)))
    def side_of(n):
        for s in ('l', 'r'):
            if n.endswith('_' + s) and n.startswith(('foot_', 'ball_')): return s
        return None
    def flat(v): return np.array([v[0], 0.0, v[2]])
    def unit(v): return v / max(1e-6, np.linalg.norm(v))
    def rot_axis(v, ax, a):
        ax = unit(ax); return v * math.cos(a) + np.cross(ax, v) * math.sin(a) + ax * np.dot(ax, v) * (1 - math.cos(a))
    piv = base['ball_MainPoint_l'].copy(); UP = np.array([0.0, 1.0, 0.0])
    toL = unit(flat(base['foot_MainPoint_l'] - base['pelvis_MainPoint']))
    def lead_clear(s):
        return min(base['ball_MainPoint_' + s][1] - float(globals().get('BALL_REST', '0.95')),
                   base['foot_MainPoint_' + s][1] - float(globals().get('ANKLE_REST', '7.86')))
    LEAD_HI = max(0.0, lead_clear('l') - lead_clear('r'))
    E = min(N - 3, R1 + 4)
    rows = []
    for f in range(N):
        th = ANG * sm((f - R0) / float(R1 - R0))
        w = toL * WSH * plateau(f, 0, R0, R1 - 2, E)
        b = w + np.array([0.0, -DIP * bump(f, R0 - 2, R1 + 2), 0.0])
        up_r = np.array([0.0, LIFT * math.sin(math.pi * max(0.0, min(1.0, (f - R0) / float(R1 - R0)))) ** 0.8, 0.0])
        down_l = np.array([0.0, -LEAD_HI * plateau(f, R0 - 2, R0, R1, R1 + 2), 0.0])
        hl = HEEL * bump(f, R0 - 1, R1 + 1)
        row = {}
        for n in ctl:
            s = side_of(n)
            if s == 'r': p = base[n] + up_r
            elif s == 'l':
                p = base[n] + down_l
                if n in ('foot_MainPoint_l', 'foot_Self0Point_l') and hl > 0:
                    ball = base['ball_MainPoint_l'] + down_l
                    fwd = flat(base['ball_MainPoint_l'] - base['foot_MainPoint_l']); ax = np.cross(UP, unit(fwd))
                    p = ball + rot_axis(p - ball, ax, hl)
            elif n.startswith('calf_LimbDir_'): p = base[n] + 0.5 * b + (0.5 * up_r if n.endswith('_r') else 0.5 * down_l)
            else: p = base[n] + b
            row[n] = piv + rot_axis(p - piv, UP, th) if th != 0 else p
        rows.append(row)
    tracks = {lv.layer_id_by_obj_id_or_null(OBJ[n]) for n in ctl}
    def key(me, ue, su):
        for tr in tracks:
            for f in range(N): me.layers_editor().set_fixed_interpolation_or_key_if_need(tr, f, True)
        me.fit_animation_size_by_layers()
        for f in range(N):
            for n in ctl: me.data_editor().set_data_value(did[n], f, np.array(rows[f][n], dtype=np.float32))
            su.run_update(set(did.values()), f)
    print('pivot %.1f deg on the lead ball %s, lead floats %.2f cm' % (math.degrees(ANG), piv.round(2), LEAD_HI))
    print('keyed', ds.modify_update('WALK4 pivot', key), len(ctl), 'controllers', N, 'frames', 'frames_count', lv.frames_count())
    J = lambda n, f: np.array(dv.get_data_value(bv.get_behaviour_data(bv.get_behaviour_by_name(OBJ[n], 'Transform'), 'global_position'), f), float)
    print('CHECK ball_l moved %.2f cm, ball_r moved %.2f cm, pelvis %s -> %s' % (np.linalg.norm(flat(J('ball_l', N - 1) - J('ball_l', 0))),
          np.linalg.norm(flat(J('ball_r', N - 1) - J('ball_r', 0))), J('pelvis', 0).round(1), J('pelvis', N - 1).round(1)))
    if globals().get('SAVE'): app.current_scene().save(SAVE)
    exec(open(WORKDIR + '/../walk2b/readback.py', encoding='utf-8').read())
except Exception:
    print('TRACEBACK', traceback.format_exc())
