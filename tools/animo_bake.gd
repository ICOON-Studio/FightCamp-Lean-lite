extends "res://tools/owned_mocap_bake.gd"
## ANIMOANS1 (S591, ops/research/TASK_ANIMOANS1.md): THE ANIMO PACK'S BIPED RIG ON OUR BOXER.
## The bought "Boxing Additional" pack (assets/anim/animo_boxing/AA_Boxing_Additional_Motion.fbx, 121 takes, paid, not in
## git) is on a 3ds Max Biped rig ("Robot:Bip01 Pelvis ..."; Godot reads it as "Robot_Bip01 Pelvis"). This is the
## owned-mocap route (tools/owned_mocap_bake.gd: the MoCap Online pack's route, plant + fit + smooth onto a MetaHuman)
## with one more name table, BIPED, and a take picked by name (the parent takes the longest take of a file).
## The FBX is read RAW (FBXDocument at run time, ~1 s for the whole pack): nothing is imported, nothing is copied.
## Output: one Animation per take, bone-name tracks, Hips as a delta from the rest (FightClips._add_baked reads it), saved
## OUTSIDE the repo by default (E:/FightCamp/wt_tmp/animo_baked/animo_<take>.res): anything baked from the paid pack
## stays out of git and out of FightClips' auto-loaded folder.
##   <godot> --headless --audio-driver Dummy --path . --script res://tools/animo_bake.gd -- takes=Basic_Guard,Lay_Back
##       [dir=<abs dir>] [glb=mh_boxer_10] [amount=<0..1>] [upright=<m>] [fbx=<abs path>] [t0=<s>] [t1=<s>] [list]
## fbx=<abs path> (CASCREFINE1, S596): read that FBX instead of the pack - a take cleaned in Cascadeur and exported on its
## own (E:/FightCamp/wt_tmp/cascrefine1/, never git). Its one take is used whatever its name; takes=<stem> names the output.
## amount=0.5: the take's move at half size - every bone's turn and every tracked point eased from the take's FIRST pose
## toward each key by that share (a crouch half as deep, the stance kept); saved as animo_<take>_a<percent>.res.
## upright=<m> (ANIMOCLOSE1, S594): THE PHILLY LEAN TAKEN OUT. The whole take's trunk is tilted back about the hips'
## side-to-side axis by ONE fixed angle (Spine a third, Chest two thirds, UpperChest / Neck / Head all of it; the arms
## ride the UpperChest, so the gloves keep their place on the body; hips and legs untouched) - the angle that puts the head
## <m> metres ahead of the hips at the take's FIRST pose (the Philly guard has it 0.18 m ahead; our high guard stands over
## its hips). The move itself (the bend, the lay back, the parry) is kept, from an upright start. Saved as
## animo_<take>[_a<n>]_up.res. Prints ANIMO_BAKE upright <take>: head ahead of the hips <m> -> <m>, tilt <deg>.
## A take is named by the end of its name in the file (AA_Boxing_Philly_Shell_Lay_Back = Lay_Back); "Guard" alone means
## the Philly shell guard (Basic_Guard is the other). Prints ANIMO_BAKE <take> -> <file> and ANIMO_BAKE DONE errors=<n>.

const FBX_PATH := "res://assets/anim/animo_boxing/AA_Boxing_Additional_Motion.fbx"
var _fbx := FBX_PATH
const OUT_DEF := "E:/FightCamp/wt_tmp/animo_baked"
## Biped -> our names (LAYERS1_RESULT.md item 2). Four Biped spines on our three: the top one carries the chest, so
## UpperChest = Spine3 and Chest = Spine2 (the retarget reads each mapped bone's WORLD turn, so the in-between spine
## only spreads the bend).
const BIPED := {
	"Hips": "Bip01 Pelvis", "Spine": "Bip01 Spine", "Chest": "Bip01 Spine2", "UpperChest": "Bip01 Spine3",
	"Neck": "Bip01 Neck", "Head": "Bip01 Head", "HeadTop": "Bip01 HeadNub",
	"LeftShoulder": "Bip01 L Clavicle", "LeftUpperArm": "Bip01 L UpperArm", "LeftLowerArm": "Bip01 L Forearm",
	"LeftHand": "Bip01 L Hand", "LeftHandEnd": "Bip01 L Finger2",
	"RightShoulder": "Bip01 R Clavicle", "RightUpperArm": "Bip01 R UpperArm", "RightLowerArm": "Bip01 R Forearm",
	"RightHand": "Bip01 R Hand", "RightHandEnd": "Bip01 R Finger2",
	"LeftUpperLeg": "Bip01 L Thigh", "LeftLowerLeg": "Bip01 L Calf", "LeftFoot": "Bip01 L Foot", "LeftToes": "Bip01 L Toe0",
	"LeftToesEnd": "Bip01 L Toe0Nub",
	"RightUpperLeg": "Bip01 R Thigh", "RightLowerLeg": "Bip01 R Calf", "RightFoot": "Bip01 R Foot", "RightToes": "Bip01 R Toe0",
	"RightToesEnd": "Bip01 R Toe0Nub",
}

var _scene: Node = null
var _take_name := ""
var _amount := 1.0
const ARMS := ["LeftShoulder", "LeftUpperArm", "LeftLowerArm", "LeftHand", "RightShoulder", "RightUpperArm", "RightLowerArm", "RightHand"]


func _initialize() -> void:
	var args := {}
	var flags: Array = []
	for a in OS.get_cmdline_user_args():
		var s := str(a)
		if s.contains("="):
			args[s.get_slice("=", 0)] = s.substr(s.find("=") + 1)
		else:
			flags.append(s)
	Fit.room_soft = float(args.get("room", str(Fit.ROOM)))
	Fit.room_hard = float(args.get("hard", str(Fit.HARD_ROOM)))
	_facing = str(args.get("facing", "1")) != "0"
	_pin = str(args.get("pin", "1")) != "0"
	_smooth = str(args.get("smooth", "1")) != "0"
	_amount = clampf(float(args.get("amount", "1")), 0.0, 1.0)
	_fbx = str(args.get("fbx", FBX_PATH))
	if not _load_pack():
		quit(1)
		return
	var ap := _scene.find_children("*", "AnimationPlayer", true, false)[0] as AnimationPlayer
	if flags.has("list"):
		for nm in ap.get_animation_list():
			print("ANIMO_BAKE take %s %.3f s" % [nm, ap.get_animation(nm).length])
		quit(0)
		return
	var dir := str(args.get("dir", OUT_DEF))
	DirAccess.make_dir_recursive_absolute(dir)
	var errors := 0
	for take in str(args.get("takes", "Basic_Guard")).split(",", false):
		_take_name = _resolve(ap, str(take))
		if _take_name == "":
			print("ANIMO_BAKE FAIL no take ends with %s" % take)
			errors += 1
			continue
		var src := _from_fbx(_fbx, float(args.get("t0", "0")), float(args.get("t1", "-1")))   # t0/t1: a window of the take (s)
		if src.is_empty():
			errors += 1
			continue
		src["hold"] = []
		var stem := str(take) if _amount >= 1.0 else "%s_a%d" % [take, int(round(_amount * 100))]
		if args.has("upright"):
			_upright(src["frames"], float(args["upright"]), src["rest"])
			stem += "_up"
		stem = _post(src, args, stem)
		var out := dir.path_join("animo_%s.res" % stem)
		var e := _bake(src, out, str(args.get("glb", "mh_boxer_10")), "animo_" + stem)
		errors += e
		print("ANIMO_BAKE %s (%s) -> %s err=%d" % [take, _take_name, out, e])
	print("ANIMO_BAKE DONE errors=%d" % errors)
	quit(1 if errors else 0)


func _load_pack() -> bool:
	var doc := FBXDocument.new()
	var st := FBXState.new()
	if doc.append_from_file(ProjectSettings.globalize_path(_fbx), st) != OK:
		print("ANIMO_BAKE FAIL cannot read ", _fbx)
		return false
	_scene = doc.generate_scene(st)
	root.add_child(_scene)
	return true


## Guard = the Philly shell guard; any other name = the one take whose name ends with "_<name>".
static func _resolve(ap: AnimationPlayer, take: String) -> String:
	var hits: Array = []
	var all := ap.get_animation_list()
	if all.size() == 1:   # fbx=<one cleaned take>: its own name, whatever it is
		return str(all[0])
	for nm in all:
		if str(nm).ends_with("_" + take):
			hits.append(str(nm))
	if hits.size() > 1:
		hits = hits.filter(func(n) -> bool: return str(n).contains("Philly"))
	return str(hits[0]) if hits.size() == 1 else ""


## A subclass's last change to the source frames before the bake (cartwheel_bake.gd: the forward bend); returns the stem.
func _post(_src: Dictionary, _args: Dictionary, stem: String) -> String:
	return stem


## Source seconds between two baked frames (1/FPS = real time); a subclass may speed a slow take up (cartwheel_bake.gd speed=).
func _tstep() -> float:
	return 1.0 / FPS


## The source rig's names -> ours, and how a bone name is cleaned before the lookup. A subclass for another rig overrides
## both (tools/cartwheel_bake.gd: the MHR rig Cartwheel exports).
func _bone_map() -> Dictionary:
	return BIPED


func _norm(n: String) -> String:
	return _biped(n)


static func _biped(n: String) -> String:
	var i := n.find("Bip01")
	return n.substr(i) if i >= 0 else n


## The parent's reader (world turn of each mapped bone from its rest, positions of the tracked joints, 30 fps) on the
## named take of the pack already in memory, with the Biped names.
func _from_fbx(path: String, t0: float, t1: float) -> Dictionary:
	var skel := _scene.find_children("*", "Skeleton3D", true, false)[0] as Skeleton3D
	var ap := _scene.find_children("*", "AnimationPlayer", true, false)[0] as AnimationPlayer
	var anim := ap.get_animation(_take_name)
	var names := {}
	for i in skel.get_bone_count():
		names[_norm(skel.get_bone_name(i))] = i
	var idx := {}
	var bmap := _bone_map()
	for ours in bmap:
		if names.has(bmap[ours]):
			idx[ours] = names[bmap[ours]]
	for need in MAPPED:
		if not idx.has(need):
			print("ANIMO_BAKE FAIL the rig has no bone for %s (%s)" % [need, bmap.get(need, "?")])
			return {}
	var tr := {}
	for t in anim.get_track_count():
		var p := anim.track_get_path(t)
		if p.get_subname_count() == 0:
			continue
		var b := skel.find_bone(str(p.get_subname(0)))
		if b >= 0:
			tr["%d|%d" % [b, anim.track_get_type(t)]] = t
	var sg := _chain_xf(skel)
	var rest_g := []
	for i in skel.get_bone_count():
		rest_g.append(sg * skel.get_bone_global_rest(i))
	var rest := {}
	for ours in idx:
		rest[ours] = (rest_g[idx[ours]] as Transform3D).origin
	var end := anim.length if t1 < 0.0 else minf(t1, anim.length)
	var frames := []
	var t := t0
	while t <= end + 0.0001:
		var g := []
		g.resize(skel.get_bone_count())
		for i in skel.get_bone_count():
			var pos := skel.get_bone_rest(i).origin
			var rot := skel.get_bone_rest(i).basis.get_rotation_quaternion()
			var scl := skel.get_bone_rest(i).basis.get_scale()
			var k := "%d|%d" % [i, Animation.TYPE_POSITION_3D]
			if tr.has(k):
				pos = anim.position_track_interpolate(tr[k], t)
			k = "%d|%d" % [i, Animation.TYPE_ROTATION_3D]
			if tr.has(k):
				rot = anim.rotation_track_interpolate(tr[k], t)
			k = "%d|%d" % [i, Animation.TYPE_SCALE_3D]
			if tr.has(k):
				scl = anim.scale_track_interpolate(tr[k], t)
			var local := Transform3D(Basis(rot).scaled(scl), pos)
			var par := skel.get_bone_parent(i)
			g[i] = (g[par] as Transform3D) * local if par >= 0 else local
		var D := {}
		var P := {}
		for ours in MAPPED:
			var w := (sg * (g[idx[ours]] as Transform3D)).basis.get_rotation_quaternion()
			D[ours] = (w * (rest_g[idx[ours]] as Transform3D).basis.get_rotation_quaternion().inverse()).normalized()
		for j in TRACKED:
			P[j] = (sg * (g[idx[j]] as Transform3D)).origin
		frames.append({"D": D, "P": P})
		t += _tstep()
	if _amount < 1.0 and frames.size() > 1:
		var f0: Dictionary = frames[0]
		for f in frames:
			for b in f["D"]:
				f["D"][b] = (f0["D"][b] as Quaternion).slerp(f["D"][b] as Quaternion, _amount).normalized()
			for j in f["P"]:
				f["P"][j] = (f0["P"][j] as Vector3).lerp(f["P"][j] as Vector3, _amount)
	print("ANIMO_BAKE source %s: %.2f s, %d frames, %d tracks, amount %.2f" % [_take_name, anim.length, frames.size(), anim.get_track_count(), _amount])
	return {"name": _take_name, "rest": rest, "frames": frames}



const TILT := {"Spine": 1.0 / 3.0, "Chest": 2.0 / 3.0, "UpperChest": 1.0, "Neck": 1.0, "Head": 1.0}
const CHAIN := [["Hips", "Spine"], ["Spine", "Chest"], ["Chest", "UpperChest"], ["UpperChest", "Neck"], ["Neck", "Head"]]


## The head's lead over the hips (forward, metres) of one frame with an extra tilt a (radians) about the side axis:
## each trunk segment is its bone's world turn (D) on its rest vector, the tilt on top as TILT shares it.
static func _ahead(f: Dictionary, rest: Dictionary, lat: Vector3, fwd: Vector3, a: float) -> float:
	var p := Vector3.ZERO
	for seg in CHAIN:
		var q: Quaternion = Quaternion(lat, a * float(TILT.get(seg[0], 0.0))) * (f["D"][seg[0]] as Quaternion)
		p += q * ((rest[seg[1]] as Vector3) - (rest[seg[0]] as Vector3))
	return p.dot(fwd)


func _upright(frames: Array, want: float, rest: Dictionary) -> void:
	var lat: Vector3 = rest["LeftUpperLeg"] - rest["RightUpperLeg"]
	lat = Vector3(lat.x, 0.0, lat.z).normalized()
	var fwd := lat.cross(Vector3.UP).normalized()
	var f0: Dictionary = frames[0]
	var before := _ahead(f0, rest, lat, fwd, 0.0)
	# which way is back: the sign whose small tilt lowers the lead
	var dir := -1.0 if _ahead(f0, rest, lat, fwd, 0.05) > before else 1.0
	var lo := 0.0
	var hi := deg_to_rad(45.0)
	for _i in 40:
		var mid := (lo + hi) * 0.5
		if _ahead(f0, rest, lat, fwd, dir * mid) > want:
			lo = mid
		else:
			hi = mid
	var a := dir * (lo + hi) * 0.5
	for f in frames:
		for b in TILT:
			f["D"][b] = (Quaternion(lat, a * float(TILT[b])) * (f["D"][b] as Quaternion)).normalized()
		for b in ARMS:
			f["D"][b] = (Quaternion(lat, a) * (f["D"][b] as Quaternion)).normalized()
		var hp: Vector3 = f["P"]["Hips"]
		for j in ["Head", "LeftHand", "RightHand"]:
			f["P"][j] = hp + Quaternion(lat, a) * ((f["P"][j] as Vector3) - hp)
	print("ANIMO_BAKE upright %s: head ahead of the hips %.3f m -> %.3f m, tilt %.1f deg" % [_take_name, before, _ahead(f0, rest, lat, fwd, 0.0), rad_to_deg(a)])
