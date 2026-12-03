"""CASCREFINE1: import the Animo pack FBX into the empty scene; print frames and the joint hierarchy."""
import traceback, json, os
FBX = r'E:/FightCamp/Lean/assets/anim/animo_boxing/AA_Boxing_Additional_Motion.fbx'
try:
    sc = app.current_scene()
    loader = app.get_tools_manager().get_tool('FbxSceneLoader').get_fbx_loader(sc)
    print('loader:', [m for m in dir(loader) if not m.startswith('_')])
    loader.import_scene(FBX)
    ds = sc.domain_scene(); mv = ds.model_viewer()
    types = {}; joints = []
    for o in mv.get_objects():
        t = mv.get_object_type_name(o); types[t] = types.get(t, 0) + 1
        if t == 'Joint':
            joints.append(mv.get_object_name(o))
    print('types', types, 'frames', ds.layers_viewer().frames_count())
    print('joints', joints)
except Exception:
    print('TRACEBACK', traceback.format_exc())
