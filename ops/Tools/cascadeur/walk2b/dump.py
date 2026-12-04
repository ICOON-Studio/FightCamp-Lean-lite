"""WALK2B: controllers (Point / Limb Direction / Box) and key joints, global positions (cm) on every frame -> OUTJ."""
import json, traceback
try:
    ds = app.current_scene().domain_scene(); mv = ds.model_viewer(); dv = mv.data_viewer(); bv = mv.behaviour_viewer()
    N = ds.layers_viewer().frames_count()
    out = {'c': {}, 'j': {}, 'n': N}
    J = ('pelvis', 'spine_05', 'head', 'hand_l', 'hand_r', 'thigh_l', 'calf_l', 'foot_l', 'ball_l', 'thigh_r', 'calf_r', 'foot_r', 'ball_r', 'lowerarm_l', 'lowerarm_r')
    for o in mv.get_objects():
        t = mv.get_object_type_name(o); n = mv.get_object_name(o)
        if t in ('Point', 'Limb Direction', 'Box') or (t == 'Joint' and n in J):
            b = bv.get_behaviour_by_name(o, 'Transform')
            if b is None: continue
            d = bv.get_behaviour_data(b, 'global_position')
            (out['c'] if t != 'Joint' else out['j'])[n] = {'t': t, 'p': [[round(float(x), 3) for x in dv.get_data_value(d, f)] for f in range(N)]}
    json.dump(out, open(OUTJ, 'w'))
    print('dumped', len(out['c']), 'controllers', len(out['j']), 'joints', N, 'frames')
except Exception:
    print('TRACEBACK', traceback.format_exc())
