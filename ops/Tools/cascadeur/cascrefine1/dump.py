"""CASCREFINE1: per-frame world positions (cm) of head, pelvis, feet, hands of the current scene -> WORKDIR/<TAG>.json."""
import json, os, traceback
WANT = ['Pelvis', 'Head', 'L Foot', 'R Foot', 'L Toe0', 'R Toe0', 'L Hand', 'R Hand', 'Spine3', 'Neck']
try:
    ds = app.current_scene().domain_scene()
    mv = ds.model_viewer(); dv = mv.data_viewer(); bv = mv.behaviour_viewer(); lv = ds.layers_viewer()
    n = lv.frames_count(); out = {'frames': n, 'j': {}}
    for o in mv.get_objects():
        if mv.get_object_type_name(o) != 'Joint': continue
        nm = mv.get_object_name(o).replace('Robot:Bip01 ', '')
        if nm not in WANT: continue
        d = bv.get_behaviour_data(bv.get_behaviour_by_name(o, 'Transform'), 'global_position')
        out['j'][nm] = [[round(float(x), 2) for x in dv.get_data_value(d, f)] for f in range(n)]
    p = os.path.join(OUTDIR, TAG + '.json'); json.dump(out, open(p, 'w')); print('wrote', p, n)
except Exception:
    print('TRACEBACK', traceback.format_exc())
