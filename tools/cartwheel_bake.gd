extends "res://tools/animo_bake.gd"
## OVERHAND5 (S603, ops/research/OVERHAND_SCOPE_S602.md): A MOTION LIFTED FROM REAL VIDEO ONTO OUR BOXER.
## Cartwheel Performance Capture (his trial account) turns a film clip into an FBX on Meta's MHR rig ("root", "c_spine0..3",
## "l_uparm", "l_lowarm", "l_wrist" ...). This is the Animo route (tools/animo_bake.gd: read the FBX raw, retarget each
## mapped bone's WORLD turn, plant + fit + smooth onto a MetaHuman) with the MHR name table. The FBX stays outside the repo
## (E:/FightCamp/packs/cartwheel/), and so does the baked take (dir=).
##   <godot> --headless --audio-driver Dummy --path . --script res://tools/cartwheel_bake.gd -- fbx=<abs fbx> takes=<stem>
##       dir=<abs dir> [bones]      bones = print the rig's bone tree and stop
## Prints ANIMO_BAKE ... lines (the parent's) and ANIMO_BAKE DONE errors=<n>.

const MHR := {
	"Hips": "root", "Spine": "c_spine0", "Chest": "c_spine2", "UpperChest": "c_spine3",
	"Neck": "c_neck", "Head": "c_head", "HeadTop": "c_head_null",
	"LeftShoulder": "l_clavicle", "LeftUpperArm": "l_uparm", "LeftLowerArm": "l_lowarm",
	"LeftHand": "l_wrist", "LeftHandEnd": "l_middle1",
	"RightShoulder": "r_clavicle", "RightUpperArm": "r_uparm", "RightLowerArm": "r_lowarm",
	"RightHand": "r_wrist", "RightHandEnd": "r_middle1",
	"LeftUpperLeg": "l_upleg", "LeftLowerLeg": "l_lowleg", "LeftFoot": "l_foot", "LeftToes": "l_ball",
	"LeftToesEnd": "l_ball",
	"RightUpperLeg": "r_upleg", "RightLowerLeg": "r_lowleg", "RightFoot": "r_foot", "RightToes": "r_ball",
	"RightToesEnd": "r_ball",
}


## lean=<deg> (his "bend the body a bit", S603): the trunk bends FORWARD about the hips' side axis, growing from 0 at
## lean_from=<s> to the whole angle at lean_at=<s> (the contact, in take seconds) and held after it. Spine a third, Chest
## two thirds, UpperChest / Neck / Head all of it; the arms ride the chest (as `upright`, the other way). Stem + "_l<deg>".
func _post(src: Dictionary, args: Dictionary, stem: String) -> String:
	if not args.has("lean"):
		return stem
	var deg := float(args["lean"])
	var t_from := float(args.get("lean_from", "0.15"))
	var t_at := float(args.get("lean_at", "0.6"))
	var rest: Dictionary = src["rest"]
	var frames: Array = src["frames"]
	var lat0: Vector3 = rest["LeftUpperLeg"] - rest["RightUpperLeg"]
	var lead := []
	for i in frames.size():
		var t := i / FPS
		var w := smoothstep(t_from, t_at, t) if t_at > t_from else 1.0
		var f: Dictionary = frames[i]
		# THIS frame's side axis and forward: the lifted man faces his partner, not his rest direction
		var lat: Vector3 = (f["D"]["Hips"] as Quaternion) * lat0
		lat = Vector3(lat.x, 0.0, lat.z).normalized()
		var fwd := lat.cross(Vector3.UP).normalized()
		var hp: Vector3 = f["P"]["Hips"]
		var h: Vector3 = (f["P"]["Head"] as Vector3) - hp
		var sgn := 1.0 if (Quaternion(lat, 0.05) * h - h).dot(fwd) > 0.0 else -1.0
		var a := sgn * deg_to_rad(deg) * w
		for bn in TILT:
			f["D"][bn] = (Quaternion(lat, a * float(TILT[bn])) * (f["D"][bn] as Quaternion)).normalized()
		for bn in ARMS:
			f["D"][bn] = (Quaternion(lat, a) * (f["D"][bn] as Quaternion)).normalized()
		for j in ["Head", "LeftHand", "RightHand"]:
			f["P"][j] = hp + Quaternion(lat, a) * ((f["P"][j] as Vector3) - hp)
		lead.append([h.dot(fwd), ((f["P"]["Head"] as Vector3) - hp).dot(fwd)])
	var k: int = min(int(t_at * FPS), frames.size() - 1)
	var before: float = lead[k][0]
	var after: float = lead[k][1]
	print("CW_LEAN %.1f deg from %.2f s to %.2f s: head ahead of the hips at the contact %.3f m -> %.3f m" % [deg, t_from, t_at, before, after])
	return "%s_l%d" % [stem, int(round(deg))]


## speed=<x> (S603, the slow Delp teaching demo): the take played x times faster - x source seconds a real second.
func _tstep() -> float:
	for s in OS.get_cmdline_user_args():
		if str(s).begins_with("speed="):
			return float(str(s).get_slice("=", 1)) / FPS
	return 1.0 / FPS


func _bone_map() -> Dictionary:
	return MHR


func _norm(n: String) -> String:
	return n


func _initialize() -> void:
	if OS.get_cmdline_user_args().has("bones"):
		var a := {}
		for s in OS.get_cmdline_user_args():
			if str(s).contains("="):
				a[str(s).get_slice("=", 0)] = str(s).substr(str(s).find("=") + 1)
		_fbx = str(a.get("fbx", ""))
		if not _load_pack():
			quit(1)
			return
		var skel := _scene.find_children("*", "Skeleton3D", true, false)[0] as Skeleton3D
		for i in skel.get_bone_count():
			var p := skel.get_bone_parent(i)
			var g := skel.get_bone_global_rest(i).origin
			print("CW_BONE %d %s <- %s  (%.3f, %.3f, %.3f)" % [i, skel.get_bone_name(i),
				skel.get_bone_name(p) if p >= 0 else "-", g.x, g.y, g.z])
		var ap := _scene.find_children("*", "AnimationPlayer", true, false)[0] as AnimationPlayer
		for nm in ap.get_animation_list():
			print("CW_TAKE %s %.3f s" % [nm, ap.get_animation(nm).length])
		quit(0)
		return
	if OS.get_cmdline_user_args().has("probe"):
		# the SOURCE joints per frame (before any fit): right glove and head height over the hips, glove ahead of the hips
		var a := {}
		for s in OS.get_cmdline_user_args():
			if str(s).contains("="):
				a[str(s).get_slice("=", 0)] = str(s).substr(str(s).find("=") + 1)
		_fbx = str(a.get("fbx", ""))
		if not _load_pack():
			quit(1)
			return
		var ap := _scene.find_children("*", "AnimationPlayer", true, false)[0] as AnimationPlayer
		_take_name = str(ap.get_animation_list()[0])
		var src := _from_fbx(_fbx, float(a.get("t0", "0")), float(a.get("t1", "-1")))
		var i := 0
		for f in src["frames"]:
			var P: Dictionary = f["P"]
			var hp: Vector3 = P["Hips"]
			print("CW_PROBE %d t=%.3f rglove_up=%.2f lglove_up=%.2f head_up=%.2f rglove=(%.2f,%.2f,%.2f) head=(%.2f,%.2f,%.2f) hips=(%.2f,%.2f,%.2f)" % [
				i, float(a.get("t0", "0")) + i / FPS, (P["RightHand"] as Vector3).y - hp.y, (P["LeftHand"] as Vector3).y - hp.y,
				(P["Head"] as Vector3).y - hp.y, P["RightHand"].x, P["RightHand"].y, P["RightHand"].z,
				P["Head"].x, P["Head"].y, P["Head"].z, hp.x, hp.y, hp.z])
			i += 1
		quit(0)
		return
	super._initialize()
