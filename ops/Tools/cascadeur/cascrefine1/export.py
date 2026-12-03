"""CASCREFINE1: export the current scene's joints + animation as FBX to OUT (outside git)."""
import traceback, os
try:
    sc = app.current_scene()
    loader = app.get_tools_manager().get_tool('FbxSceneLoader').get_fbx_loader(sc)
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    loader.export_joints(OUT.replace('\\', '/'))
    print('exported', OUT, os.path.exists(OUT), os.path.getsize(OUT) if os.path.exists(OUT) else 0)
except Exception:
    print('TRACEBACK', traceback.format_exc())
