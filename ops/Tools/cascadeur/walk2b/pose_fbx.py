"""WALK2B: our FREE PLAY body (mh_boxer_11.glb) posed in the guard the steps start and end in (tools/walk2b_pose.gd's dump of
st_wait frame 0) -> an FBX Cascadeur imports (frames 0-1 hold the pose). Blender, headless:
  blender -b --factory-startup -P pose_fbx.py -- <body.glb> <pose.json> <out.fbx>
Each bone's Blender rest = Godot's global rest x C (a per-bone constant: Blender turns bones to point along +Y); so the posed
bone = Godot's global pose x C, written in hierarchy order. Godot space (Y up) -> Blender (Z up): (x, y, z) -> (x, -z, y).
Bones are matched by their rest head (Godot renames the 22 humanoid bones; the GLB keeps pelvis / thigh_l ...).
Prints POSE_FBX matched=<n> of <m>, the worst head miss after posing (cm), and the name map to <out>.map.json."""
import bpy, json, sys
from mathutils import Matrix, Quaternion, Vector
a = sys.argv[sys.argv.index('--') + 1:]
glb, pj, out = a[0], a[1], a[2]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=glb)
arm = next(o for o in bpy.context.scene.objects if o.type == 'ARMATURE')
P = json.load(open(pj))
R = Matrix(((1, 0, 0, 0), (0, 0, -1, 0), (0, 1, 0, 0), (0, 0, 0, 1)))
def gm(x):
    m = Quaternion((x[6], x[3], x[4], x[5])).to_matrix().to_4x4()
    m.translation = Vector((x[0], x[1], x[2])); return R @ m
SK = gm(P['skel_global']) if False else Matrix.Identity(4)
W = arm.matrix_world
bl = {b.name: W @ b.matrix_local for b in arm.data.bones}
# match Godot bones to Blender bones by rest head, parents first
name = {}
for i, b in enumerate(P['bones']):
    g = gm(b['grest']).translation
    near = [n for n in bl if (bl[n].translation - g).length < 0.002 and n not in name.values()]
    if not near: continue
    par = name.get(b['parent'])
    pick = [n for n in near if n == b['name']] or [n for n in near if arm.data.bones[n].parent and arm.data.bones[n].parent.name == par] or near
    name[i] = pick[0]
print('POSE_FBX matched=%d of %d' % (len(name), len(P['bones'])))
bpy.context.view_layer.objects.active = arm
bpy.ops.object.mode_set(mode='POSE')
order = sorted(name, key=lambda i: i)   # Godot keeps parents before children
for i in order:
    b = P['bones'][i]; n = name[i]
    C = gm(b['grest']).inverted() @ bl[n]
    want = gm(b['gpose']) @ C
    pb = arm.pose.bones[n]
    pb.matrix = W.inverted() @ want
    bpy.context.view_layer.update()
miss = 0.0
for i in order:
    g = gm(P['bones'][i]['gpose']).translation
    h = (W @ arm.pose.bones[name[i]].matrix).translation
    miss = max(miss, (h - g).length)
print('POSE_FBX worst head miss %.3f cm' % (miss * 100))
sc = bpy.context.scene; sc.frame_start = 0; sc.frame_end = 1; sc.render.fps = 30
for f in (0, 1):
    for pb in arm.pose.bones:
        pb.keyframe_insert('location', frame=f); pb.keyframe_insert('rotation_quaternion', frame=f); pb.keyframe_insert('scale', frame=f)
bpy.ops.object.mode_set(mode='OBJECT')
json.dump({P['bones'][i]['name']: name[i] for i in name}, open(out + '.map.json', 'w'), indent=0)
bpy.ops.export_scene.fbx(filepath=out, add_leaf_bones=False, bake_anim=True, bake_anim_use_all_actions=False,
                         bake_anim_use_nla_strips=False, bake_anim_simplify_factor=0.0, object_types={'ARMATURE', 'MESH'},
                         path_mode='STRIP', apply_unit_scale=True, use_armature_deform_only=False)
print('POSE_FBX wrote', out)
