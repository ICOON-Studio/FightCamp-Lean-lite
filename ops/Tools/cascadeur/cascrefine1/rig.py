"""CASCREFINE1: quick-rig the imported Animo take with our Biped template (Animo_Biped.qrigcasc), driven the way
Cascadeur's own test (test_cases/quick_rig.py) drives it - no modal dialog on the hidden desktop."""
import traceback, os, json
try:
    import pycsc
    import rig_mode.on as rm_on, rig_mode.off as rm_off
    from prototypes.rigs.qrt.biped import Biped, BipedData, BipedSettings
    from prototypes.rigs.qrt.biped.constants import NodeName
    ds = app.current_scene().domain_scene()
    rm_on.run_raw(ds, [0.0, 0.5, 0.0])
    ps = pycsc.wrap(ds)
    joints = {j.object.name: j.object for j in ps.get_behaviours("Joint")}
    tpl = json.load(open(os.path.join(WORKDIR, 'Animo_Biped.qrigcasc'), encoding='utf-8'))
    nj = {}
    for tab in tpl["Document"]:
        for sec in tab["Sections"]:
            for b in sec["Names"]:
                nj[NodeName(b["Bone name"])] = joints[b["Joint name"]]
    st = BipedSettings(create_layers=False, replace_existing=True, align_pelvis=False, spline_ik=False)
    qr = Biped("", ps, BipedData(st, nj), 10.0, 3.0, [0.0, 0.0, 0.5])
    qr.pre_process()
    print('errors', qr.get_preprocess_errors()); print('warnings', qr.get_preprocess_warnings())
    def create(_):
        qr.process(); qr.post_process()
    print('edit', ps.edit("CASCREFINE1 quick rig", create))
    rm_off.run(ds, True)
    mv = ds.model_viewer(); types = {}
    for o in mv.get_objects():
        t = mv.get_object_type_name(o); types[t] = types.get(t, 0) + 1
    print('rigged types', types, 'frames', ds.layers_viewer().frames_count())
except Exception:
    print('TRACEBACK', traceback.format_exc())
