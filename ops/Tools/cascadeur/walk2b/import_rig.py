"""WALK2B: import our posed body (guard.fbx from pose_fbx.py) into a fresh Cascadeur scene and quick-rig it with the shipped
Biped (MetaHuman names, as ANIMSOURCE1A mapped them), the way cascrefine1/rig.py drives it (no modal dialog). Saves SAVE.
  send.py import_rig.py FBX=<guard.fbx> SAVE=<guard_rigged.casc>"""
import traceback
try:
    import pycsc
    import rig_mode.on as rm_on, rig_mode.off as rm_off
    from prototypes.rigs.qrt.biped import Biped, BipedData, BipedSettings
    from prototypes.rigs.qrt.biped.constants import NodeName
    app.get_tools_manager().get_tool('AutoPhysicsTool').editor(app.current_scene()).turn_off()
    sm = app.get_scene_manager()
    sc = sm.create_application_scene() if hasattr(sm, 'create_application_scene') else app.current_scene()
    try: sm.set_current_scene(sc)
    except Exception as e: print('set_current', e)
    sc = app.current_scene()
    app.get_tools_manager().get_tool('FbxSceneLoader').get_fbx_loader(sc).import_scene(FBX)
    ds = sc.domain_scene()
    print('imported frames', ds.layers_viewer().frames_count())
    rm_on.run_raw(ds, [0.0, 0.5, 0.0])
    ps = pycsc.wrap(ds)
    joints = {j.object.name: j.object for j in ps.get_behaviours("Joint")}
    print('joints', len(joints), [n for n in joints if n in ('pelvis', 'root', 'spine_02', 'foot_l', 'ball_r')])
    M = {'pelvis': 'pelvis', 'stomach': 'spine_02', 'chest': 'spine_05', 'neck': 'neck_01', 'head': 'head'}
    for s in ('l', 'r'):
        M.update({'clavicle_' + s: 'clavicle_' + s, 'arm_' + s: 'upperarm_' + s, 'forearm_' + s: 'lowerarm_' + s,
                  'hand_' + s: 'hand_' + s, 'thigh_' + s: 'thigh_' + s, 'calf_' + s: 'calf_' + s, 'foot_' + s: 'foot_' + s,
                  'toe_' + s: 'ball_' + s})
    nj = {NodeName(k): joints[v] for k, v in M.items()}
    st = BipedSettings(create_layers=False, replace_existing=True, align_pelvis=False, spline_ik=True)
    qr = Biped("", ps, BipedData(st, nj), 10.0, 3.0, [0.0, 0.0, 0.5])
    qr.pre_process()
    print('errors', qr.get_preprocess_errors()); print('warnings', qr.get_preprocess_warnings())
    def create(_):
        qr.process(); qr.post_process()
    print('edit', ps.edit("WALK2B quick rig", create))
    rm_off.run(ds, True)
    mv = ds.model_viewer(); types = {}
    for o in mv.get_objects():
        t = mv.get_object_type_name(o); types[t] = types.get(t, 0) + 1
    print('rigged types', types, 'frames', ds.layers_viewer().frames_count())
    sc.save(SAVE)
    print('saved', SAVE)
except Exception:
    print('TRACEBACK', traceback.format_exc())
