"""CASCREFINE1: import one split take (FBX) into a fresh Cascadeur scene; print frames and joints with parents."""
import traceback
try:
    sm = app.get_scene_manager()
    sc = sm.create_application_scene() if hasattr(sm, 'create_application_scene') else app.current_scene()
    try: sm.set_current_scene(sc)
    except Exception as e: print('set_current', e)
    sc = app.current_scene()
    loader = app.get_tools_manager().get_tool('FbxSceneLoader').get_fbx_loader(sc)
    loader.import_scene(FBX)
    ds = sc.domain_scene(); mv = ds.model_viewer()
    types = {}; joints = []
    for o in mv.get_objects():
        t = mv.get_object_type_name(o); types[t] = types.get(t, 0) + 1
        if t == 'Joint': joints.append(mv.get_object_name(o))
    print('scene', sc.name(), 'types', types, 'frames', ds.layers_viewer().frames_count())
    print('joints', joints)
except Exception:
    print('TRACEBACK', traceback.format_exc())
