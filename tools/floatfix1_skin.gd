extends RefCounted
## FLOATFIX1: one man's skin as drawn, skinned on the CPU (headless has no RenderingServer skeleton): the lowest point of each body
## part in the world, read inside skeleton_updated (after the modifiers). Every STEP-th vertex.

const STEP := 5
const PARTS := {"Head": "head", "Neck": "head", "Hips": "seat", "Spine": "back", "Chest": "back", "UpperChest": "back",
	"Shoulder": "back", "UpperArm": "arm", "LowerArm": "arm", "UpperLeg": "thigh", "LowerLeg": "shin", "Foot": "foot", "Toes": "foot"}

var skel: Skeleton3D
var names: Array = []
var want := false
var low := {}          # part -> lowest y
var _v := PackedVector3Array()
var _b := PackedInt32Array()
var _w := PackedFloat32Array()
var _part: Array = []
var _binds: Array = []   # per (mesh, bind): [bone id, bind pose]


func _init(node: Node, sk: Skeleton3D) -> void:
	skel = sk
	for m in node.find_children("*", "MeshInstance3D", true, false):
		var mi := m as MeshInstance3D
		if mi.mesh == null or mi.skin == null or not mi.visible:
			continue
		var base := _binds.size()
		for k in mi.skin.get_bind_count():
			var bone := mi.skin.get_bind_bone(k)
			if bone < 0:
				bone = sk.find_bone(mi.skin.get_bind_name(k))
			_binds.append([bone, mi.skin.get_bind_pose(k)])
		names.append(str(mi.name))
		for s in mi.mesh.get_surface_count():
			var a := mi.mesh.surface_get_arrays(s)
			if a.is_empty() or a[Mesh.ARRAY_BONES] == null:
				continue
			var vs: PackedVector3Array = a[Mesh.ARRAY_VERTEX]
			var bs: PackedInt32Array = a[Mesh.ARRAY_BONES]
			var ws: PackedFloat32Array = a[Mesh.ARRAY_WEIGHTS]
			var per := bs.size() / maxi(vs.size(), 1)
			for i in range(0, vs.size(), STEP):
				var order: Array = []
				for q in per:
					order.append([ws[i * per + q], base + bs[i * per + q]])
				order.sort_custom(func(x, y): return x[0] > y[0])
				_v.append(vs[i])
				var sum := 0.0
				for q in 4:
					sum += float(order[q][0])
				for q in 4:
					_b.append(int(order[q][1]))
					_w.append(float(order[q][0]) / maxf(sum, 1e-6))
				_part.append(_part_of(int(_binds[int(order[0][1])][0])))
	sk.skeleton_updated.connect(_drawn)


func count() -> int:
	return _v.size()


func _part_of(bone: int) -> String:
	var b := bone
	while b >= 0:
		var n := skel.get_bone_name(b).trim_prefix("Left").trim_prefix("Right")
		if PARTS.has(n):
			return PARTS[n]
		if n == "Hand":
			return "hand"
		b = skel.get_bone_parent(b)
	return "other"


func _drawn() -> void:
	if not want:
		return
	want = false
	read()


## the skin now (call only from skeleton_updated)
func read() -> void:
	var mats: Array = []
	for k in _binds:
		mats.append(skel.global_transform * skel.get_bone_global_pose(int(k[0])) * (k[1] as Transform3D) if int(k[0]) >= 0 else Transform3D.IDENTITY)
	low = {}
	for i in _v.size():
		var y := 0.0
		for q in 4:
			var w := _w[i * 4 + q]
			if w > 0.0:
				y += ((mats[_b[i * 4 + q]] as Transform3D) * _v[i]).y * w
		var p: String = _part[i]
		if not low.has(p) or y < float(low[p]):
			low[p] = y


func lowest() -> float:
	var lo := INF
	for p in low:
		lo = minf(lo, float(low[p]))
	return lo


func words() -> String:
	var keys := low.keys()
	keys.sort_custom(func(a, b): return float(low[a]) < float(low[b]))
	var out := "LOW %.3f" % lowest()
	for k in keys:
		out += " %s %.2f" % [k, float(low[k])]
	return out
