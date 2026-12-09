extends SceneTree
## MMAGEAR1 (S608) RED_TEST: our MMA glove on our men, measured where the GPU draws it (the skinned vertices, worked out
## on the CPU from the posed bones), in each hand's own palm frame (X across, Y wrist -> knuckles, back of hand = +Z on
## the left hand and -Z on the right: tools/mmagear1_probe.gd).
##   kit      the kit switch: a Puncher's Chance bout dresses in "mma", nothing said = "boxing", placeholders fall back
##   back     the pad behind the knuckles sits on the BACK of the hand (left glove on the left hand: a right glove on it
##            puts the pad on the palm - the S154 trap; `mutant=swap` mounts them crossed and must fail here)
##   knuckles each of the four knuckles has pad over it, on the back side, in a fist
##   fingers  open hand: every finger tip is past the pad's front (the fingers are out of the glove)
##   strap    the strap goes round the wrist (its centre within 2.5 cm of the wrist line)
## Prints MMAGEAR1_CHECK pass=<n> fail=<n>, exit 1 on a fail.
##   <godot> --headless --path . --audio-driver Dummy --script res://tools/mmagear1_check.gd [-- bodies=02,01] [-- mutant=swap]

const MH := preload("res://scripts/fight3d/MHRig.gd")
const MmaGloves := preload("res://scripts/fight3d/MmaGloves.gd")
const HandCurl := preload("res://scripts/fight3d/HandCurl.gd")
const FightKit := preload("res://scripts/rules/FightKit.gd")
const FINGERS := ["Index", "Middle", "Ring", "Little"]

var passed := 0
var failed := 0


func _arg(key: String, def: String) -> String:
	for a in OS.get_cmdline_user_args():
		if str(a).begins_with(key + "="):
			return str(a).substr(key.length() + 1)
	return def


func _ok(cond: bool, what: String) -> void:
	if cond:
		passed += 1
	else:
		failed += 1
	print("  %s %s" % ["PASS" if cond else "FAIL", what])


func _initialize() -> void:
	_kit()
	if _arg("mutant", "") == "swap":
		MmaGloves.PATHS_OVERRIDE = {"l": MmaGloves.PATHS["r"], "r": MmaGloves.PATHS["l"]}
	for id in _arg("bodies", "02,01").split(","):
		var body := MH.load_fighter("res://assets/models/metahuman/mh_boxer_%s.glb" % id)
		root.add_child(body)
		var skel := body.find_children("*", "Skeleton3D", true, false)[0] as Skeleton3D
		var gl: Node = MmaGloves.new()
		body.add_child(gl)
		_ok(gl.mount(body) == 2, "body %s: both hands gloved" % id)
		var hc: Node = HandCurl.attach(skel)
		for curl in [1.0, 0.0]:
			hc.curl = curl
			for f in 4:
				await process_frame
			for side in ["l", "r"]:
				_hand(skel, gl, side, curl, id)
		body.queue_free()
	print("MMAGEAR1_CHECK pass=%d fail=%d" % [passed, failed])
	quit(1 if failed > 0 else 0)


func _kit() -> void:
	_ok(FightKit.pick({"game": "punchers_chance"}) == "mma", "kit: a Puncher's Chance bout -> mma")
	_ok(FightKit.pick({}) == "boxing", "kit: nothing said -> boxing")
	_ok(FightKit.pick({"discipline": "MMA"}) == "mma", "kit: discipline MMA -> mma")
	var m := FightKit.kit("mma")
	_ok(m["gloves"] == "mma" and m["feet"] == "bare" and m["trunks"] == "short", "kit: mma = MMA gloves, bare feet, short trunks")
	var b := FightKit.kit("boxing")
	_ok(b["gloves"] == "boxing" and b["feet"] == "boots", "kit: boxing = boxing gloves, boots")
	var t := FightKit.kit("muay_thai")
	_ok(t["gloves"] == "boxing" and t["trunks"] == "short" and t.get("wants_trunks", "") == "thai", "kit: muay thai keeps its gloves, Thai shorts wait (short until built)")
	# Owner S608 Q-441 "different colour gloves for each fighter": his slot, his corner by default.
	var red := Color(0.62, 0.06, 0.06)
	_ok(FightKit.glove_colour({"glb": "res://assets/models/metahuman/mh_boxer_02.glb"}, red) == red, "glove colour: Isaiah's slot is his corner's colour")
	_ok(FightKit.glove_colour({"glb": "x/mh_boxer_99.glb", "glove_colour": "#22aa44"}, red).is_equal_approx(Color.html("#22aa44")), "glove colour: a fighter's own colour wins")
	_ok(FightKit.GLOVE_COLOURS.size() >= 4, "glove colour: the four page fighters have a slot")
	# Stage 2: the .exe's ring draws the MMA kit's pictures in Puncher's Chance, the boxing ones in the card fight.
	var F4Set = load("res://scripts/ui/fight4/Fight4Set.gd")
	F4Set.career(false, false)
	F4Set.mma = true
	_ok(F4Set.pic("blue_jab_landed_6.webp").begins_with(F4Set.MMA_DIR) and F4Set.ld_pic("blue_jab_landed_blue_6.webp").begins_with(F4Set.MMA_LD_DIR), "exe: an MMA bout draws men_mma pictures")
	F4Set.career(false, false)
	_ok(F4Set.pic("blue_jab_landed_6.webp").begins_with(F4Set.dir()), "exe: the card fight (boxing) draws the boxing pictures")


## The glove's vertices as drawn: [positions in the posed palm frame, their colours].
func _drawn(skel: Skeleton3D, gl: Node, side: String) -> Array:
	var mi: MeshInstance3D = gl.drawn[side]
	var fr_inv := MmaGloves.palm_frame(skel, side, false).affine_inverse()
	var out := PackedVector3Array()
	var cols := PackedColorArray()
	var bind_bone := {}
	for bi in mi.skin.get_bind_count():
		bind_bone[bi] = skel.find_bone(str(mi.skin.get_bind_name(bi)))
	var a: Array = mi.mesh.surface_get_arrays(0)
	var verts: PackedVector3Array = a[Mesh.ARRAY_VERTEX]
	var bones: PackedInt32Array = a[Mesh.ARRAY_BONES]
	var weights: PackedFloat32Array = a[Mesh.ARRAY_WEIGHTS]
	var c: PackedColorArray = a[Mesh.ARRAY_COLOR]
	var per: int = bones.size() / verts.size()
	for v in verts.size():
		var p := Vector3.ZERO
		for k in per:
			var w := weights[v * per + k]
			if w > 0.0:
				var bi: int = bones[v * per + k]
				p += (skel.get_bone_global_pose(int(bind_bone[bi])) * mi.skin.get_bind_pose(bi) * verts[v]) * w
		out.append(fr_inv * p)
		cols.append(c[v])
	return [out, cols]


func _hand(skel: Skeleton3D, gl: Node, side: String, curl: float, id: String) -> void:
	var got := _drawn(skel, gl, side)
	var pts: PackedVector3Array = got[0]
	var cols: PackedColorArray = got[1]
	var backsign := 1.0 if side == "l" else -1.0
	var fr_inv := MmaGloves.palm_frame(skel, side, false).affine_inverse()
	var nm := "body %s %s %s:" % [id, "LEFT" if side == "l" else "RIGHT", "fist" if curl > 0.5 else "open"]
	var sn := "Left" if side == "l" else "Right"
	var kn: Array = []
	for f in FINGERS:
		kn.append(fr_inv * skel.get_bone_global_pose(skel.find_bone(sn + f + "Proximal")).origin)
	var ky := ((kn[0] as Vector3).y + (kn[3] as Vector3).y) * 0.5
	# back: the pad behind the knuckles (y between 2 cm and the knuckle line minus 1 cm), the side away from the palm.
	var zs := 0.0
	var n := 0
	for i in pts.size():
		if cols[i].b > 0.5 and pts[i].y > 0.02 and pts[i].y < ky - 0.01 and absf(pts[i].x) < 0.02:
			zs += pts[i].z * backsign
			n += 1
	var mean_back := zs / maxf(n, 1)
	_ok(n > 10 and mean_back > 0.012, "%s pad on the back of the hand (mean %.3f m out the back over %d points, wants > 0.012)" % [nm, mean_back, n])
	if curl > 0.5:
		for k in 4:
			var near := 0
			for i in pts.size():
				if cols[i].b > 0.5 and pts[i].distance_to(kn[k]) < 0.035 and (pts[i] - (kn[k] as Vector3)).z * backsign > 0.008:
					near += 1
			_ok(near >= 6, "%s pad over the %s knuckle (%d pad points within 3.5 cm on the back)" % [nm, FINGERS[k].to_lower(), near])
	else:
		# Each finger: the pad's front where that finger is (pad points within 1 cm across of its knuckle) ends before
		# the finger's middle joint - the middle and end bones are out of the glove.
		for k in 4:
			var front := -9.0
			for i in pts.size():
				if cols[i].b > 0.5 and absf(pts[i].x - (kn[k] as Vector3).x) < 0.01:
					front = maxf(front, pts[i].y)
			var pip: Vector3 = fr_inv * skel.get_bone_global_pose(skel.find_bone(sn + FINGERS[k] + "Intermediate")).origin
			_ok(front > -9.0 and pip.y > front + 0.005, "%s %s finger out of the pad (middle joint %.3f m, pad front there %.3f m)" % [nm, FINGERS[k].to_lower(), pip.y, front])
	var sc := Vector3.ZERO
	var m := 0
	for i in pts.size():
		if cols[i].r > 0.5:
			sc += pts[i]
			m += 1
	sc /= maxf(m, 1)
	_ok(m > 10 and Vector2(sc.x, sc.z).length() < 0.025 and sc.y < 0.0, "%s strap round the wrist (centre %.3f m off the wrist line, y %.3f)" % [nm, Vector2(sc.x, sc.z).length(), sc.y])
