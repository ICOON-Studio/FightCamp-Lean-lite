"""WALK6 (S600, TASK_WALK6.md step 3): walk5/author_wait.py with the HIPS in the sway (st_wait_f): FREE PLAY now plays a wait
take's own hip path on the body (FreeBoxer._play), so the hips take curves.HIP_G of the side sway (2.5 cm side to side at half
the bounce rate) while both feet stay pinned (the legs solve to them: the loaded knee bends as the hips arrive over it).
WALK5's notes, kept: THE BOUNCE WITH NO DWELL, keyed in Cascadeur on WALK4's guard (guard_g.casc).
walk3/author_wait.py's frame: every point controller written on every frame from its frame-0 value, frame 0 = the guard, the
last frame = frame 0 (a seamless loop, the speeds matched: the curves are periodic in 30 frames). The curves are curves.py's
(read its notes): the dip with short turn-rounds (top at 0 / 15, bottom BOT frames later), the side-to-side sway at half the
bounce rate (the hips draw a small loop: never still), the heel of the foot the weight leaves lifting about its ball, and
the gloves riding LAG frames behind the body; the hips take HIP_G of the side sway, the spine all of it (curves.grade) (frame 0 of the gloves = HAND_C, which the steps carry too).
  feet  - pinned: no ball, toe or foot controller leaves its spot in x / z; only the heels turn about the balls.
Globals (strings): OUT_RB, SAVE. Writes OUT_RB with walk2b/readback.py (the 22 game bones, per frame)."""
import json, math, traceback
import numpy as np
try:
    import csc
    exec(open(WORKDIR + '/curves.py', encoding='utf-8').read())
    N = P['N_WAIT']
    ds = app.current_scene().domain_scene()
    mv = ds.model_viewer(); dv = mv.data_viewer(); bv = mv.behaviour_viewer(); lv = ds.layers_viewer()
    OBJ = {mv.get_object_name(o): o for o in mv.get_objects()}
    SOLVED = ('calf_MainPoint', 'calf_AdditionalPoint', 'lowerarm_MainPoint', 'lowerarm_AdditionalPoint')
    ctl = [n for n, o in OBJ.items() if mv.get_object_type_name(o) in ('Point', 'Limb Direction') and not n.startswith(SOLVED)]
    did = {n: bv.get_behaviour_data(bv.get_behaviour_by_name(OBJ[n], 'Transform'), 'global_position') for n in ctl}
    base = {n: np.array(dv.get_data_value(did[n], 0), float) for n in ctl}
    def side_of(n):
        for s in ('l', 'r'):
            if n.endswith('_' + s) and n.startswith(('foot_', 'ball_')): return s
        return None
    def rot_axis(v, ax, a):
        ax = unit(ax); return v * math.cos(a) + np.cross(ax, v) * math.sin(a) + ax * np.dot(ax, v) * (1 - math.cos(a))
    HANDS = ('hand_', 'lowerarm_LimbDir', 'upperarm_LimbDir')
    rows = []
    for f in range(N):
        b = wait_body(f); h = wait_hands(f); row = {}
        for n in ctl:
            if side_of(n): row[n] = base[n].copy()
            elif n.startswith('calf_LimbDir_'): row[n] = base[n] + np.array([0.0, 0.5 * b[1], 0.0])
            elif n.startswith(HANDS): row[n] = base[n] + h
            else: row[n] = base[n] + graded(b, base[n][1])   # WALK6: the hips sway too (FREE PLAY plays their path)
        hr, hl = wait_heels(f)
        for s, deg in (('r', hr), ('l', hl)):
            a = math.radians(deg)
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
    print('HAND_C', HAND_C.round(3).tolist())
    print('keyed', ds.modify_update('WALK6 wait', key), len(ctl), 'controllers', N, 'frames', 'frames_count', lv.frames_count())
    if globals().get('SAVE'): app.current_scene().save(SAVE)
    exec(open(WORKDIR + '/../walk2b/readback.py', encoding='utf-8').read())
except Exception:
    print('TRACEBACK', traceback.format_exc())
