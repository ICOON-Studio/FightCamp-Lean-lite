"""OVERHAND2 (S597, ops/research/TASK_OVERHAND2.md): OVERHAND1's author.py, re-keyed for the RING CAMERA. The owner marked
OVERHAND1's load / over the top / contact WRONG (Q-S294-384): from the side the out-and-over loop ran in depth, so the
picture showed a crouch with the gloves at the face, the glove at his forehead, and a level arrival (a cross). Here the
loop runs in the camera's plane (up / forward, little sideways): on the load the glove goes UP and BACK, high over his own
head; at the top (TOP_F) it is above and in front of his head; it then comes DOWN onto the target's forehead (HAND_C,
higher than OVERHAND1's lower face). Keys are globals (cm, from the rear shoulder): LOAD_OFF, TOP_OFF, MID_F/MID_OFF.
Checked on the rendered frames by tools/overhand_read.py, never on these numbers alone.

OVERHAND1 (S597): THE OVERHAND, KEYED IN CASCADEUR on the rigged Animo Philly_Shell_Cross (cross_rigged.casc).
Owner S597: "make the fighter leaning his body in and the punch coming from out and above behind him".
Every point controller is written on every frame from ctl_base.json (the cross, re-timed: its contact f10 -> our f13), with:
  trunk  - pitched forward about the pelvis to LEAN_DEG (neck line from upright) at the contact, rolled to the lead side
           (head off the centre line), pelvis forward + down (weight onto the lead leg, knees bend); head tilted back up a part
  rear   - shoulder drops back on the load, rolls over the top on the punch; the glove goes OUT + UP (load), arcs over the
           top and DOWN onto the target (contact), comes back low to the guard; the elbow pole up and out
  lead   - the glove held by the chin, in front of the face, every frame (the punch's only guard)
  feet   - the lead foot and the rear ball held where they stand (frame 0); the rear heel lifts and turns
The rig solves elbows and knees (forearm / calf points are not written). Pass 2 turns the rear fist over (thumb down).
Globals (strings): LEAN_DEG (33), LAT_CM (8), HEEL_DEG (22), CONTACT (13), N (28). Writes WORKDIR/readback.json."""
import json, math, os, traceback
import numpy as np
try:
    import csc
    LEAN = float(globals().get('LEAN_DEG', '33')); LAT = float(globals().get('LAT_CM', '8'))
    HEEL = float(globals().get('HEEL_DEG', '22')); C = int(globals().get('CONTACT', '13')); N = int(globals().get('N', '28'))
    LOAD = int(globals().get('LOAD_F', '6'))
    HAND_C = np.array([float(v) for v in globals().get('HAND_C', '-10,150,82').split(',')])
    ds = app.current_scene().domain_scene()
    mv = ds.model_viewer(); dv = mv.data_viewer(); bv = mv.behaviour_viewer(); lv = ds.layers_viewer()
    OBJ = {mv.get_object_name(o): o for o in mv.get_objects()}
    DATA = globals().get('DATA', r'E:/FightCamp/wt_tmp/OVERHAND2')   # the cross's controller dump (ctl_dump.py): derived from the paid pack, never git
    base = json.load(open(os.path.join(DATA, 'ctl_base.json')))['c']
    P = 'Robot:Bip01 '
    def B(nm, s):   # base position of controller nm at source time s (linear)
        p = base[P + nm]['p'] if (P + nm) in base else base[nm]['p']
        i = min(int(s), len(p) - 2); t = s - i
        return np.array(p[i], float) * (1 - t) + np.array(p[i + 1], float) * t
    # OVERHAND2: the cross's drive forward is moved EARLIER (KN_MID "frame:source"): by the top the body has mostly arrived,
    # so the last frames into the contact are the glove coming DOWN, not the body going forward (which reads level).
    km = globals().get('KN_MID', '')
    KN = [(0, 0.0), (LOAD, 4.0)] + ([(int(km.split(':')[0]), float(km.split(':')[1]))] if km else []) + [(C, 10.0), (N - 1, 27.0)]
    def src(u):
        for (a, sa), (b, sb) in zip(KN, KN[1:]):
            if u <= b: return sa + (sb - sa) * (u - a) / (b - a)
        return 27.0
    def sm(x):
        x = max(0.0, min(1.0, x)); return x * x * (3 - 2 * x)
    def env(u):   # the overhand's share of the pose: a little on the load, all of it at the contact, gone by the end
        if u <= LOAD: return 0.25 * sm(u / LOAD)
        if u <= C: return 0.25 + 0.75 * sm((u - LOAD) / (C - LOAD))
        return 1.0 - sm((u - C) / (N - 1 - C - 1))
    def load_amt(u):  # the cocked rear arm: up on the load, gone through the arc
        if u <= LOAD: return sm(u / LOAD)
        return 1.0 - sm((u - LOAD) / (C - LOAD))
    def rx(a):
        c, s = math.cos(a), math.sin(a); return np.array([[1, 0, 0], [0, c, -s], [0, s, c]])
    def rz(a):
        c, s = math.cos(a), math.sin(a); return np.array([[c, -s, 0], [s, c, 0], [0, 0, 1]])
    def ang_fwd(v):   # degrees from upright, forward (+z) positive
        return math.degrees(math.atan2(v[2], v[1]))
    ctl = [k[len(P):] if k.startswith(P) else k for k, v in base.items() if v['t'] in ('Point', 'Limb Direction')]
    SOLVED = ('R Forearm_MainPoint', 'R Forearm_AdditionalPoint', 'L Forearm_MainPoint', 'L Forearm_AdditionalPoint',
              'L Calf_MainPoint', 'L Calf_AdditionalPoint', 'R Calf_MainPoint', 'R Calf_AdditionalPoint')
    TRUNK = ('Spine_', 'Spine2_', 'Neck_', 'Head_', 'R Clavicle_', 'L Clavicle_', 'R UpperArm_', 'L UpperArm_')
    lean_c = ang_fwd(B('Neck_MainPoint', 10.0) - B('Pelvis_MainPoint', 10.0))
    rows = []
    for u in range(N):
        s = src(u); e = env(u); la = load_amt(u)
        row = {n: B(n, s) for n in ctl if n not in SOLVED}
        pv = row['Pelvis_MainPoint'].copy()
        pitch = math.radians((LEAN - lean_c) * e)
        roll = -math.asin(min(0.5, LAT * e / 60.0))
        R = rz(roll) @ rx(pitch)   # rx(+a) turns +y toward +z: forward
        shift = np.array([0.0, -float(globals().get('PELVIS_DOWN', '5')) * e, 6.0 * e])   # OVERHAND2: lower (the head drops)
        for n in list(row):
            if n.startswith(TRUNK):
                row[n] = pv + R @ (row[n] - pv)
            if n.startswith(TRUNK) or n.startswith(('Pelvis_', 'L Thigh', 'R Thigh')):
                row[n] = row[n] + shift
        nk = row['Neck_MainPoint']   # eyes up: the head tilted back up by half the extra pitch
        for n in ('Head_MainPoint', 'Head_DirectionPoint', 'Head_AdditionalPoint'):
            row[n] = nk + rx(-pitch * float(globals().get('HEAD_UP', '0.5'))) @ (row[n] - nk)
        # rear shoulder: back + down on the load, over the top (up + in) at the contact
        SH_UP = float(globals().get('SH_UP', '3'))   # OVERHAND2: the shoulder rolls UP over the top (it was 3 cm)
        sh = np.array([0.0, -3.0, -6.0]) * la + np.array([3.0, SH_UP, 0.0]) * (e if u >= LOAD else 0)
        for n in ('R UpperArm_MainPoint', 'R Clavicle_AdditionalPoint'):
            row[n] = row[n] + sh
        rows.append(row)
    # the rear glove: keys relative to the rear shoulder, contact absolute (HAND_C), spline through them
    def S(u): return rows[u]['R UpperArm_MainPoint']
    # the guard: the rear glove by the chin on its own side (the take's Philly guard holds it at the chest; our guard is high)
    k_off = {0: rows[0]['Head_MainPoint'] + np.array([-13.0, -9.0, 9.0]) - S(0)}
    vec = lambda nm, d: np.array([float(v) for v in globals().get(nm, d).split(',')])
    TOP_F = int(globals().get('TOP_F', '9')); MID_F = int(globals().get('MID_F', '11'))
    k_off[LOAD] = vec('LOAD_OFF', '-12,36,-8')          # UP and BACK: high over his own head, behind the head line
    k_off[TOP_F] = vec('TOP_OFF', '-8,40,34')           # the top: above and in front of his head, coming over
    k_off[MID_F] = vec('MID_OFF', '-5,34,46')           # coming DOWN onto the target
    k_off[C] = HAND_C - S(C)                            # the target's forehead
    k_off[C + 5] = (k_off[C] + k_off[0]) * 0.5 + np.array([2.0, -6.0, 0.0])   # back low along the line
    k_off[N - 4] = k_off[0]; k_off[N - 1] = k_off[0]
    ks = sorted(k_off)
    def cr(p0, p1, p2, p3, t):
        return 0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t ** 3)
    def hand_off(u):
        for i in range(len(ks) - 1):
            a, b = ks[i], ks[i + 1]
            if a <= u <= b:
                p0 = k_off[ks[max(0, i - 1)]]; p3 = k_off[ks[min(len(ks) - 1, i + 2)]]
                return cr(p0, k_off[a], k_off[b], p3, (u - a) / (b - a))
        return k_off[ks[-1]]
    upper = np.linalg.norm(B('R UpperArm_MainPoint', 0) - np.array(base[P + 'R Forearm']['p'][0])) if (P + 'R Forearm') in base else 28.0
    lower = np.linalg.norm(np.array(base[P + 'R Forearm']['p'][0]) - np.array(base[P + 'R Hand']['p'][0])) if (P + 'R Forearm') in base else 24.5
    reach = (upper + lower) * 0.97
    for u in range(N):
        row = rows[u]; s = src(u); e = env(u); la = load_amt(u)
        off = hand_off(u)
        if np.linalg.norm(off) > reach: off = off * reach / np.linalg.norm(off)
        h = S(u) + off
        d = h - B('R Hand_MainPoint', s)
        for n in ('R Hand_MainPoint', 'R Hand_DirectionPoint', 'R Hand_AdditionalPoint'):
            row[n] = B(n, s) + d
        mid = (S(u) + h) * 0.5
        pole_load = np.array([-35.0, 45.0, -15.0]); pole_hit = np.array([-20.0, 50.0, 0.0])
        bpole = B('R Forearm_LimbDir', s)
        w = max(la, e if u <= C else e)
        row['R Forearm_LimbDir'] = bpole * (1 - w) + (mid + (pole_load * la + pole_hit * (1 - la))) * w
        # lead glove by the chin, every frame
        hd = row['Head_MainPoint']
        lh = hd + np.array([9.0, -10.0, 20.0])
        dl = lh - B('L Hand_MainPoint', s)
        for n in ('L Hand_MainPoint', 'L Hand_DirectionPoint', 'L Hand_AdditionalPoint'):
            row[n] = B(n, s) + dl
        row['L Forearm_LimbDir'] = (row['L UpperArm_MainPoint'] + lh) * 0.5 + np.array([12.0, -45.0, -5.0])
        # feet: lead foot + rear ball at frame 0; the rear heel up + turned about the ball
        for n in list(row):
            if n.startswith(('L Foot_', 'L Toe0_', 'R Toe0_')):
                row[n] = B(n, 0)
        ball = B('R Toe0_MainPoint', 0)
        hd_ = math.radians(HEEL * e)
        fwd = B('R Toe0_MainPoint', 0) - B('R Foot_MainPoint', 0); fwd[1] = 0; fwd /= np.linalg.norm(fwd)
        side = np.cross(fwd, np.array([0, 1.0, 0])); side /= np.linalg.norm(side)
        def rot_axis(v, ax, a):
            ax = ax / np.linalg.norm(ax)
            return v * math.cos(a) + np.cross(ax, v) * math.sin(a) + ax * np.dot(ax, v) * (1 - math.cos(a))
        yaw_ = math.radians(15.0 * e)   # heel turns out (rear hip drives in)
        for n in ('R Foot_MainPoint', 'R Foot_Self0Point'):
            v = B(n, 0) - ball
            v = rot_axis(v, side, -hd_)
            v = rot_axis(v, np.array([0, 1.0, 0]), yaw_)
            row[n] = ball + v
    names = sorted(rows[0])
    dids = {n: bv.get_behaviour_data(bv.get_behaviour_by_name(OBJ[P + n], 'Transform'), 'global_position') for n in names}
    tracks = {lv.layer_id_by_obj_id_or_null(OBJ[P + n]) for n in names}
    def key(me, ue, su):
        for tr in tracks:
            for f in range(N): me.layers_editor().set_fixed_interpolation_or_key_if_need(tr, f, True)
        for f in range(N):
            for n in names: me.data_editor().set_data_value(dids[n], f, np.array(rows[f][n], dtype=np.float32))
            su.run_update(set(dids.values()), f)
    print('keyed', ds.modify_update('OVERHAND2 author', key), len(names), 'controllers', N, 'frames')
    J = ['Pelvis', 'Spine3', 'Neck', 'Head', 'R UpperArm', 'R Forearm', 'R Hand', 'L UpperArm', 'L Forearm', 'L Hand',
         'L Foot', 'R Foot', 'L Toe0', 'R Toe0', 'L Calf', 'R Calf', 'R Thigh', 'L Thigh', 'R Clavicle', 'R Finger2']
    rb = {}
    for j in J:
        if P + j not in OBJ: continue
        d = bv.get_behaviour_data(bv.get_behaviour_by_name(OBJ[P + j], 'Transform'), 'global_position')
        rb[j] = [[round(float(x), 2) for x in dv.get_data_value(d, f)] for f in range(N)]
    rb['_hand_target'] = [[round(float(x), 2) for x in rows[f]['R Hand_MainPoint']] for f in range(N)]
    json.dump(rb, open(os.path.join(DATA, globals().get('RB', 'readback.json')), 'w'))
    def L_(a, b, f): return float(np.linalg.norm(np.array(rb[a][f]) - np.array(rb[b][f])))
    print('upper arm %.1f..%.1f forearm %.1f..%.1f  (base %.1f / %.1f)' % (
        min(L_('R UpperArm', 'R Forearm', f) for f in range(N)), max(L_('R UpperArm', 'R Forearm', f) for f in range(N)),
        min(L_('R Forearm', 'R Hand', f) for f in range(N)), max(L_('R Forearm', 'R Hand', f) for f in range(N)), upper, lower))
    print('hand miss max %.1f cm' % max(float(np.linalg.norm(np.array(rb['R Hand'][f]) - np.array(rb['_hand_target'][f]))) for f in range(N)))
except Exception:
    print('TRACEBACK', traceback.format_exc())
