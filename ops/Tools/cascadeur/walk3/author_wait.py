"""WALK3 (S599, ops/research/TASK_WALK3.md item 1): THE GUARD BOUNCE (st_wait_c) KEYED IN CASCADEUR on OUR body in OUR guard.
The scene is WALK2B's guard_rigged.casc (mh_boxer_11 posed in st_wait frame 0, Biped quick rig). As walk2b/author.py: every
point controller is written on every frame from its frame-0 value, so frame 0 IS the guard, and the last frame is frame 0
again (a seamless loop). Cascadeur space = Godot's x 100 (cm, y up, he faces +z, his left = +x, orthodox).
  feet  - pinned for the whole loop: no ball, toe or foot controller is ever written off its spot in x / z. The only foot
          motion is the heel lifting about the ball (HEEL_R / HEEL_L deg) on the way up out of each dip, flat again at
          the bottom and at frame 0. So the soles never travel.
  body  - BOUNCES bounces in the loop: the hips (and all above them) dip DIP cm (the knees bend: the rig solves them) and
          come back; sin^2, so the top is a dwell and frame 0 / the last frame carry no speed.
  hands - ride with the chest (the guard held as it is in frame 0), the lead glove a little late (HAND_LAG frames) so the
          arms are not welded on.
Globals (strings): N (31 = 1.0 s at 30 fps), BOUNCES (2), DIP (2.5), HEEL_R (5), HEEL_L (3), HAND_LAG (1), OUT_RB, SAVE.
Writes OUT_RB with walk2b/readback.py (the 22 game bones, per frame)."""
import json, math, traceback
import numpy as np
try:
    import csc
    N = int(globals().get('N', '31')); NB = int(globals().get('BOUNCES', '2'))
    DIP = float(globals().get('DIP', '2.5'))
    HEEL = {'r': math.radians(float(globals().get('HEEL_R', '5'))), 'l': math.radians(float(globals().get('HEEL_L', '3')))}
    LAG = float(globals().get('HAND_LAG', '1'))
    ds = app.current_scene().domain_scene()
    mv = ds.model_viewer(); dv = mv.data_viewer(); bv = mv.behaviour_viewer(); lv = ds.layers_viewer()
    OBJ = {mv.get_object_name(o): o for o in mv.get_objects()}
    SOLVED = ('calf_MainPoint', 'calf_AdditionalPoint', 'lowerarm_MainPoint', 'lowerarm_AdditionalPoint')
    ctl = [n for n, o in OBJ.items() if mv.get_object_type_name(o) in ('Point', 'Limb Direction') and not n.startswith(SOLVED)]
    did = {n: bv.get_behaviour_data(bv.get_behaviour_by_name(OBJ[n], 'Transform'), 'global_position') for n in ctl}
    base = {n: np.array(dv.get_data_value(did[n], 0), float) for n in ctl}
    P = (N - 1) / float(NB)   # frames per bounce
    def dip(f):   # 0 at frame 0 and at the last frame, 1 at the bottom of each bounce
        return math.sin(math.pi * f / P) ** 2
    def heel(f):  # the push on the way up: 0 in the first 40 % of each bounce (down and the bottom), a bump after, 0 at its end
        u = (f % P) / P if f < N - 1 else 0.0
        return 0.0 if u <= 0.4 else math.sin(math.pi * (u - 0.4) / 0.6) ** 2
    def side_of(n):
        for s in ('l', 'r'):
            if n.endswith('_' + s) and n.startswith(('foot_', 'ball_')): return s
        return None
    def flat(v): return np.array([v[0], 0.0, v[2]])
    def unit(v): return v / max(1e-6, np.linalg.norm(v))
    def rot_axis(v, ax, a):
        ax = unit(ax); return v * math.cos(a) + np.cross(ax, v) * math.sin(a) + ax * np.dot(ax, v) * (1 - math.cos(a))
    HANDS = ('hand_', 'lowerarm_LimbDir', 'upperarm_LimbDir')
    rows = []
    for f in range(N):
        b = np.array([0.0, -DIP * dip(f), 0.0])
        bl = np.array([0.0, -DIP * dip(max(0.0, f - LAG) if f < N - 1 else 0.0), 0.0])   # the lead hand a frame late
        row = {}
        for n in ctl:
            s = side_of(n)
            if s: row[n] = base[n].copy()                       # the feet: pinned
            elif n.startswith('calf_LimbDir_'): row[n] = base[n] + 0.5 * b
            elif n.startswith(HANDS) and n.endswith('_l'): row[n] = base[n] + bl
            else: row[n] = base[n] + b
        for s in ('l', 'r'):   # the heel about the ball, the ball and toe never move
            a = HEEL[s] * heel(f)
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
    print('feet controllers', sorted(n for n in ctl if side_of(n)))
    print('keyed', ds.modify_update('WALK3 wait', key), len(ctl), 'controllers', N, 'frames', 'frames_count', lv.frames_count())
    if globals().get('SAVE'): app.current_scene().save(SAVE)
    exec(open(WORKDIR + '/../walk2b/readback.py', encoding='utf-8').read())
except Exception:
    print('TRACEBACK', traceback.format_exc())
