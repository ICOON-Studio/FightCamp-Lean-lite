extends Node
## MMAGEAR1 (S608) - the 4 oz open-finger MMA glove on a MetaHuman fighter. Owner S608: "if it is mma fight do not use the
## boxing gear , make mma gloves". Our own mesh (tools/mmagear1_glove.py, assets/models/gloves/mma_glove_l/_r.glb), made
## in the palm frame of mh_boxer_02's hands (X index -> little knuckle across, Y wrist -> middle knuckle, Z = X x Y).
## Unlike the boxing glove (Gloves.gd: rigid, the hand cut away) the hand stays: the fingers show, and the glove is SKINNED
## to the hand - the pad behind the knuckles rides the hand bone, the pad over the knuckles and the finger loops ride each
## finger's first bone (so it bends with the fist), the wrist strap blends from the hand to the forearm's twist bone.
## Each body gets it scaled by its own wrist-to-knuckle length. HandCurl.gd makes the fist.
## Same face as Gloves.gd for the rest of the fight code: `gloves` (side -> a node on the palm frame), front_m(), _follow(),
## face_clear (kept for Player2; an open glove never moves off the hand, so it does nothing here).

const PATHS := {"l": "res://assets/models/gloves/mma_glove_l.glb", "r": "res://assets/models/gloves/mma_glove_r.glb"}
static var PATHS_OVERRIDE := {}   # tools/mmagear1_check.gd mutant=swap: the gloves crossed (must fail the check)
const HANDS := {
	"l": ["LeftHand", "LeftMiddleProximal", "LeftIndexProximal", "LeftLittleProximal", "LeftLowerArm"],
	"r": ["RightHand", "RightMiddleProximal", "RightIndexProximal", "RightLittleProximal", "RightLowerArm"],
}
const FINGERS := ["Index", "Middle", "Ring", "Little"]
const REF_LEN := 0.0875        # mh_boxer_02's wrist -> middle knuckle, the length the mesh was made on
const KNUCKLE_FROM := -0.002   # the pad goes over to the finger bones from just behind each knuckle ...
const KNUCKLE_TO := 0.016      # ... to fully on them this far past it
const STRAP_FROM := -0.045     # the strap: on the forearm's twist bone at this y, on the hand from STRAP_TO
const STRAP_TO := -0.006
const PAD_ROUGHNESS := 0.6

var skel: Skeleton3D
var gloves := {}
var idx := {}
var face_clear := false
var drawn := {}               # side -> the skinned MeshInstance3D
var _front := 0.11


## Puts the gloves (`colour`: BoxerBuild passes the fighter's slot, FightKit.glove_colour - his corner by default, owner S608 Q-441) on the body. Returns how many hands got one.
func mount(body: Node3D, colour: Color = Color(0.03, 0.03, 0.035)) -> int:
	var skels := body.find_children("*", "Skeleton3D", true, false)
	if skels.is_empty():
		return 0
	skel = skels[0] as Skeleton3D
	var mat := StandardMaterial3D.new()
	mat.resource_name = "MMA_Glove"
	mat.albedo_color = colour
	mat.roughness = PAD_ROUGHNESS
	for side in HANDS:
		var bones: Array = []
		for b in HANDS[side]:
			bones.append(skel.find_bone(str(b)))
		if bones.has(-1):
			continue
		var packed := load((PATHS_OVERRIDE if not PATHS_OVERRIDE.is_empty() else PATHS)[side]) as PackedScene
		if packed == null:
			continue
		idx[side] = bones
		var fr := palm_frame(skel, side, true)
		var s: float = skel.get_bone_global_rest(int(bones[1])).origin.distance_to(skel.get_bone_global_rest(int(bones[0])).origin) / REF_LEN
		var mesh := _skinned(packed, side, fr, s)
		if mesh.is_empty():
			continue
		var mi := MeshInstance3D.new()
		mi.name = "MmaGlove_" + side
		mi.mesh = mesh["mesh"]
		mi.skin = mesh["skin"]
		mi.material_override = mat
		mi.set_meta("fighter_kit", true)
		skel.add_child(mi)
		mi.skeleton = mi.get_path_to(skel)
		drawn[side] = mi
		_front = (skel.get_bone_global_rest(int(bones[1])).origin - fr.origin).length() + 0.02 * s
		var g := Node3D.new()
		g.name = "Glove_" + side
		skel.add_child(g)
		gloves[side] = g
	skel.skeleton_updated.connect(_follow)
	_follow()
	return gloves.size()


## Wrist to the front of the fist (the knuckle pad), metres.
func front_m() -> float:
	return _front


## The palm frame of one hand from the bones (rest or posed), skeleton space. The glove mesh is authored in it.
static func palm_frame(sk: Skeleton3D, side: String, rest: bool) -> Transform3D:
	var p: Array = []
	for b in HANDS[side]:
		var bi := sk.find_bone(str(b))
		p.append((sk.get_bone_global_rest(bi) if rest else sk.get_bone_global_pose(bi)).origin)
	var along: Vector3 = ((p[1] as Vector3) - (p[0] as Vector3)).normalized()
	var across: Vector3 = (p[2] as Vector3) - (p[3] as Vector3)
	across = (across - along * across.dot(along)).normalized()
	return Transform3D(Basis(across, along, across.cross(along).normalized()), p[0])


func _follow() -> void:
	for side in gloves:
		(gloves[side] as Node3D).transform = palm_frame(skel, side, false)


## The forearm bone the strap's far end rides: the MetaHuman twist bone nearest the wrist, else the lower arm.
func _arm_bone(side: String) -> int:
	var wrist := skel.get_bone_global_rest(skel.find_bone(str(HANDS[side][0]))).origin
	var tag := "_l" if side == "l" else "_r"
	var best := skel.find_bone(str(HANDS[side][4]))
	var best_d := 9.0
	for b in skel.get_bone_count():
		var n := str(skel.get_bone_name(b))
		if n.begins_with("lowerarm_twist_0") and n.ends_with(tag):
			var d := skel.get_bone_global_rest(b).origin.distance_to(wrist)
			if d < best_d:
				best_d = d
				best = b
	return best


## The glove mesh baked into skeleton space with its weights: binds 0 hand, 1 forearm, 2..5 the four fingers' first bones.
func _skinned(packed: PackedScene, side: String, fr: Transform3D, s: float) -> Dictionary:
	var scene := packed.instantiate() as Node3D
	var found := scene.find_children("*", "MeshInstance3D", true, false)
	if found.is_empty():
		scene.free()
		return {}
	var src_mi := found[0] as MeshInstance3D
	var src: Mesh = src_mi.mesh
	var to_frame := Transform3D.IDENTITY
	var n: Node = src_mi
	while n != scene and n != null:
		to_frame = (n as Node3D).transform * to_frame
		n = n.get_parent()
	var side_name := "Left" if side == "l" else "Right"
	var bind_bones: Array = [skel.find_bone(str(HANDS[side][0])), _arm_bone(side)]
	var knuckles: Array = []   # [x, y] in the reference frame, index -> little
	var inv := fr.affine_inverse()
	for f in FINGERS:
		var b := skel.find_bone(side_name + f + "Proximal")
		bind_bones.append(b)
		var k: Vector3 = inv * skel.get_bone_global_rest(b).origin / s
		knuckles.append(Vector2(k.x, k.y))
	var skin := Skin.new()
	for b in bind_bones:
		skin.add_named_bind(skel.get_bone_name(int(b)), skel.get_bone_global_rest(int(b)).affine_inverse())
	var place := Transform3D(fr.basis.scaled_local(Vector3.ONE * s), fr.origin)
	var out := ArrayMesh.new()
	for si in src.get_surface_count():
		var a: Array = src.surface_get_arrays(si)
		var verts: PackedVector3Array = a[Mesh.ARRAY_VERTEX]
		var cols: PackedColorArray = a[Mesh.ARRAY_COLOR] if a[Mesh.ARRAY_COLOR] != null else PackedColorArray()
		var nv := verts.size()
		var bones := PackedInt32Array()
		bones.resize(nv * 4)
		var weights := PackedFloat32Array()
		weights.resize(nv * 4)
		for k in nv:
			var v: Vector3 = to_frame * verts[k]
			var c: Color = cols[k] if k < cols.size() else Color(0, 0, 1)
			var w := _weights(v, c, knuckles)
			for j in 4:
				bones[k * 4 + j] = int(w[j * 2])
				weights[k * 4 + j] = float(w[j * 2 + 1])
			verts[k] = place * v
		a[Mesh.ARRAY_VERTEX] = verts
		if a[Mesh.ARRAY_NORMAL] != null:
			var nr: PackedVector3Array = a[Mesh.ARRAY_NORMAL]
			for k in nr.size():
				nr[k] = (fr.basis * (to_frame.basis * nr[k])).normalized()
			a[Mesh.ARRAY_NORMAL] = nr
		a[Mesh.ARRAY_TANGENT] = null
		a[Mesh.ARRAY_BONES] = bones
		a[Mesh.ARRAY_WEIGHTS] = weights
		out.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, a)
	scene.free()
	return {"mesh": out, "skin": skin}


## [bind, weight] x 4 for one vertex (frame metres, reference hand): see the header. Vertex colour flags R strap, G loop, B pad.
static func _weights(v: Vector3, c: Color, knuckles: Array) -> Array:
	if c.g > 0.5:   # a finger loop: the finger whose knuckle is nearest across
		var f := 0
		for k in 4:
			if absf(v.x - (knuckles[k] as Vector2).x) < absf(v.x - (knuckles[f] as Vector2).x):
				f = k
		return [2 + f, 1.0, 0, 0.0, 0, 0.0, 0, 0.0]
	if c.r > 0.5:
		var arm := 1.0 - smoothstep(STRAP_FROM, STRAP_TO, v.y)
		return [0, 1.0 - arm, 1, arm, 0, 0.0, 0, 0.0]
	if c.b < 0.5:
		return [0, 1.0, 0, 0.0, 0, 0.0, 0, 0.0]   # the palm strip rides the hand
	# The pad: between the two knuckles either side of x (index has the largest x), by how far past them it is.
	var lo := 0
	while lo < 2 and v.x < (knuckles[lo + 1] as Vector2).x:
		lo += 1
	var a: Vector2 = knuckles[lo]
	var b: Vector2 = knuckles[lo + 1]
	var t := clampf((a.x - v.x) / maxf(a.x - b.x, 1e-4), 0.0, 1.0)
	var ky := lerpf(a.y, b.y, t)
	var on := smoothstep(ky + KNUCKLE_FROM, ky + KNUCKLE_TO, v.y)
	return [0, 1.0 - on, 2 + lo, on * (1.0 - t), 3 + lo, on * t, 1, 0.0]
