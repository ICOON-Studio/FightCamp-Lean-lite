"""OVERHAND1: list the Animo pack's take names (Blender, background).
  blender -b --factory-startup -P list_takes.py -- <pack.fbx> [filter]"""
import bpy, sys
a = sys.argv[sys.argv.index("--") + 1:]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.fbx(filepath=a[0], automatic_bone_orientation=False, ignore_leaf_bones=False)
flt = a[1].lower() if len(a) > 1 else ""
for x in bpy.data.actions:
    if flt in x.name.lower():
        print("TAKE", x.name, int(x.frame_range[0]), int(x.frame_range[1]))
