"""WALK4 (S599, ops/research/TASK_WALK4.md item 1): RE-KEY THE GUARD - the knees over the toes.
The scene is WALK2B's guard_rigged.casc (mh_boxer_11 in st_wait frame 0, Biped quick rig). The rig solves each knee from
its hip, its ankle and its knee-direction controller (calf_LimbDir_<s>). In that guard the REAR knee bends about 24 deg
inside the line of its own toes (knee valgus). This turns calf_LimbDir about the hip-ankle line until the knee bends
along the toes' own direction (flat ankle -> ball), plus KNEE_OUT deg more outward. The hip, the ankle, the foot and every other
controller stay where they are (gloves, head, stance length). Written on every frame of the scene (the guard holds).
Each pass re-reads the solved knee (the rig is not exactly a plane solve) and corrects (secant), PASSES times.
FOOT_TURN_L (deg, + = toes turned toward his left): first the LEAD foot turns about its own ball (the ball, so the stance ball to
ball stays 0.438 x 0.367): in this guard its toes point ~35 deg in across his body, and the lead knee, following them, falls
~8 cm inside its hip-ankle line seen from the front (WALK3's front critic: "the knee drops in toward the front knee").
Also printed: each knee's camera-front offset (the X-Y plane, + = toward his middle).
LEAD_FLOOR ("0"/"1"): then the lead foot comes DOWN onto the floor (every lead foot controller lowered by how far its ball / ankle
float above the rear one's: ~1.8 cm in this guard, BALL_REST / ANKLE_REST as walk2b/author.py). With the lead floating, the steps
lower and raise it (author.py lead_down) for FloorStand, and a chained step pops the head 1.4 cm up and down (tools/walk4_stop.gd).
GROUND ("0"/"1"): then the whole guard comes down onto the canvas (every controller lowered by the lower foot's clearance: the
balls stood 1.3 cm over the canvas rest). FloorStand pulls a floating body down only at some moments (a foot up, not in the
first frames of a take): a chained step popped the head 1.4 cm up and back (tools/walk4_stop.gd). On the canvas it pulls nothing.
Globals (strings): SIDES ("r"), KNEE_OUT ("0"), FOOT_TURN_L ("0"), LEAD_FLOOR ("0"), GROUND ("0"), PASSES ("4"), SAVE.
Prints KNEE <s> before=<deg> after=<deg> inward_cm before/after (+ = inside the toes' line)."""
import math, traceback
import numpy as np
try:
    SIDES = globals().get('SIDES', 'r').split(','); OUT = math.radians(float(globals().get('KNEE_OUT', '0')))
    PASSES = int(globals().get('PASSES', '4'))
    ds = app.current_scene().domain_scene(); mv = ds.model_viewer(); dv = mv.data_viewer(); bv = mv.behaviour_viewer()
    lv = ds.layers_viewer(); N = lv.frames_count()
    OBJ = {mv.get_object_name(o): o for o in mv.get_objects()}
    def did(n, what='global_position'):
        return bv.get_behaviour_data(bv.get_behaviour_by_name(OBJ[n], 'Transform'), what)
    def P(n, f=0): return np.array(dv.get_data_value(did(n), f), float)
    def unit(v): return v / max(1e-9, np.linalg.norm(v))
    def rot_axis(v, ax, a):
        ax = unit(ax); return v * math.cos(a) + np.cross(ax, v) * math.sin(a) + ax * np.dot(ax, v) * (1 - math.cos(a))
    def measure(s, f=0):
        H, K, A, B = P('thigh_' + s, f), P('calf_' + s, f), P('foot_' + s, f), P('ball_' + s, f)
        d = A - H; kp = (K - H) - np.dot(K - H, unit(d)) * unit(d)      # the knee's bend, square to the hip-ankle line
        fd = np.array([B[0] - A[0], 0.0, B[2] - A[2]]); kd = np.array([kp[0], 0.0, kp[2]])
        ang = lambda v: math.atan2(v[0], v[2])
        dl = (ang(kd) - ang(fd) + math.pi) % (2 * math.pi) - math.pi
        sgn = 1.0 if s == 'r' else -1.0    # he faces +z, his left = +x: inward for the right leg = toward +x (angle up)
        return sgn * dl, np.linalg.norm(kp) * math.sin(sgn * dl), d
    def turn(s, a):   # turn calf_LimbDir_s about the hip-ankle line by a (rad), every frame
        n = 'calf_LimbDir_' + s; dd = did(n)
        rows = []
        for f in range(N):
            H, A = P('thigh_' + s, f), P('foot_' + s, f); L = P(n, f)
            rows.append(H + rot_axis(L - H, A - H, a))
        tr = lv.layer_id_by_obj_id_or_null(OBJ[n])
        def key(me, ue, su):
            for f in range(N):
                me.layers_editor().set_fixed_interpolation_or_key_if_need(tr, f, True)
                me.data_editor().set_data_value(dd, f, np.array(rows[f], dtype=np.float32))
                su.run_update({dd}, f)
        ds.modify_update('WALK4 knee ' + s, key)
    def front(s, f=0):   # camera-front: the knee's x against the hip-ankle line at its height, + = toward his middle
        H, K, A = P('thigh_' + s, f), P('calf_' + s, f), P('foot_' + s, f); mid = P('pelvis', f)[0]
        u = (K[1] - A[1]) / (H[1] - A[1]); lx = A[0] + u * (H[0] - A[0])
        return (K[0] - lx) * (1.0 if mid > H[0] else -1.0)
    print('FRONT before r=%.2f cm l=%.2f cm (+ = inward)' % (front('r'), front('l')))
    FT = math.radians(float(globals().get('FOOT_TURN_L', '0')))
    if FT != 0:
        names = [n for n in OBJ if mv.get_object_type_name(OBJ[n]) == 'Point' and n.endswith('_l') and n.startswith(('foot_', 'ball_'))
                 and not n.startswith(('foot_Box', 'ball_Box'))]
        UP = np.array([0.0, 1.0, 0.0])
        rows = {n: [] for n in names}
        for f in range(N):
            piv = P('ball_MainPoint_l', f)
            for n in names: rows[n].append(piv + rot_axis(P(n, f) - piv, UP, FT))
        dd = {n: did(n) for n in names}
        def keyf(me, ue, su):
            for n in names:
                tr = lv.layer_id_by_obj_id_or_null(OBJ[n])
                for f in range(N):
                    me.layers_editor().set_fixed_interpolation_or_key_if_need(tr, f, True)
                    me.data_editor().set_data_value(dd[n], f, np.array(rows[n][f], dtype=np.float32))
            for f in range(N): su.run_update(set(dd.values()), f)
        ds.modify_update('WALK4 lead foot turn', keyf)
        A, B = P('foot_l'), P('ball_l')
        print('LEAD FOOT turned %.1f deg about its ball (%s): toes now %.1f deg from straight ahead (+ = toward his left)' % (math.degrees(FT), ', '.join(names), math.degrees(math.atan2(B[0] - A[0], B[2] - A[2]))))
    if globals().get('LEAD_FLOOR', '0') == '1':
        def clear(s):
            return min(P('ball_MainPoint_' + s)[1] - float(globals().get('BALL_REST', '0.95')),
                       P('foot_MainPoint_' + s)[1] - float(globals().get('ANKLE_REST', '7.86')))
        hi = clear('l') - clear('r')
        names = [n for n in OBJ if mv.get_object_type_name(OBJ[n]) == 'Point' and n.endswith('_l') and n.startswith(('foot_', 'ball_'))]
        rows = {n: [P(n, f) - np.array([0.0, hi, 0.0]) for f in range(N)] for n in names}
        dd = {n: did(n) for n in names}
        def keyd(me, ue, su):
            for n in names:
                tr = lv.layer_id_by_obj_id_or_null(OBJ[n])
                for f in range(N):
                    me.layers_editor().set_fixed_interpolation_or_key_if_need(tr, f, True)
                    me.data_editor().set_data_value(dd[n], f, np.array(rows[n][f], dtype=np.float32))
            for f in range(N): su.run_update(set(dd.values()), f)
        ds.modify_update('WALK4 lead foot down', keyd)
        print('LEAD FLOOR lowered %.2f cm; now floats %.2f cm over the rear' % (hi, clear('l') - clear('r')))
    if globals().get('GROUND', '0') == '1':
        def clr(s):
            return min(P('ball_MainPoint_' + s)[1] - float(globals().get('BALL_REST', '0.95')),
                       P('foot_MainPoint_' + s)[1] - float(globals().get('ANKLE_REST', '7.86')))
        g = min(clr('l'), clr('r'))
        names = [n for n in OBJ if mv.get_object_type_name(OBJ[n]) in ('Point', 'Limb Direction')
                 and not n.startswith(('calf_MainPoint', 'calf_AdditionalPoint', 'lowerarm_MainPoint', 'lowerarm_AdditionalPoint'))]
        rows = {n: [P(n, f) - np.array([0.0, g, 0.0]) for f in range(N)] for n in names}
        dd = {n: did(n) for n in names}
        def keyg(me, ue, su):
            for n in names:
                tr = lv.layer_id_by_obj_id_or_null(OBJ[n])
                for f in range(N):
                    me.layers_editor().set_fixed_interpolation_or_key_if_need(tr, f, True)
                    me.data_editor().set_data_value(dd[n], f, np.array(rows[n][f], dtype=np.float32))
            for f in range(N): su.run_update(set(dd.values()), f)
        ds.modify_update('WALK4 ground', keyg)
        print('GROUND lowered %.2f cm (%d controllers); the feet now clear the canvas l=%.2f r=%.2f cm' % (g, len(names), clr('l'), clr('r')))
    for s in SIDES:
        a0, cm0, d = measure(s)
        print('KNEE %s before=%.2f deg inward_cm=%.2f' % (s, math.degrees(a0), cm0 * 1.0))
        # which way round the axis (hip -> ankle) moves the knee's angle up: try a small turn, read, then secant
        want = -OUT   # the inward angle we want: 0 (on the toes' line) minus KNEE_OUT outward
        x0, y0 = 0.0, a0
        x1 = 0.1; turn(s, x1); y1 = measure(s)[0]
        cur = x1
        for i in range(PASSES):
            if abs(y1 - y0) < 1e-6: break
            x2 = x1 + (want - y1) * (x1 - x0) / (y1 - y0)
            turn(s, x2 - cur); cur = x2
            x0, y0, x1, y1 = x1, y1, x2, measure(s)[0]
            print('  pass %d turn=%.2f deg inward=%.2f deg' % (i, math.degrees(cur), math.degrees(y1)))
            if abs(y1 - want) < math.radians(0.3): break
        a1, cm1, _ = measure(s)
        print('KNEE %s after=%.2f deg inward_cm=%.2f (turned %.2f deg about the hip-ankle line); last frame %.2f deg' % (s, math.degrees(a1), cm1, math.degrees(cur), math.degrees(measure(s, N - 1)[0])))
    print('FRONT after r=%.2f cm l=%.2f cm (+ = inward)' % (front('r'), front('l')))
    for s in ('l', 'r'):
        print('CHECK %s ankle %s ball %s hip %s' % (s, P('foot_' + s).round(2), P('ball_' + s).round(2), P('thigh_' + s).round(2)))
    print('CHECK hands', P('hand_l').round(2), P('hand_r').round(2), 'head', P('head').round(2))
    if globals().get('SAVE'): app.current_scene().save(SAVE); print('saved', SAVE)
except Exception:
    print('TRACEBACK', traceback.format_exc())
