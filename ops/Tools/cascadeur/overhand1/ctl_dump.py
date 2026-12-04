"""OVERHAND1: names + world positions (cm) of the rig's controllers (Point / Limb Direction / Center of Mass) at frames
FR (comma list) -> WORKDIR/OUTF json."""
import traceback, json, os
try:
    ds = app.current_scene().domain_scene()
    mv = ds.model_viewer(); dv = mv.data_viewer(); bv = mv.behaviour_viewer(); n = ds.layers_viewer().frames_count()
    frs = [int(x) for x in FR.split(',')]
    out = {'frames': n, 'c': {}}
    for o in mv.get_objects():
        t = mv.get_object_type_name(o)
        if t not in ('Point', 'Limb Direction', 'Center of Mass', 'Joint'): continue
        try:
            d = bv.get_behaviour_data(bv.get_behaviour_by_name(o, 'Transform'), 'global_position')
            out['c'][mv.get_object_name(o)] = {'t': t, 'p': [[round(float(x), 2) for x in dv.get_data_value(d, f)] for f in frs]}
        except Exception as e:
            out['c'][mv.get_object_name(o)] = {'t': t, 'err': str(e)[:80]}
    json.dump(out, open(os.path.join(globals().get('DATA', r'E:/FightCamp/wt_tmp/OVERHAND1'), OUTF), 'w'), indent=0); print('dumped', len(out['c']), n)
except Exception:
    print('TRACEBACK', traceback.format_exc())
