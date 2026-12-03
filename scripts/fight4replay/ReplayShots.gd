extends Node
## REPLAY3D1 acceptance stills (user arg replay_shots=<dir>): three moments of a replay, each saved only when FRAMED - both
## men head to feet inside the picture (the old still_framing save_if_framed rule, owner S191: "i do not want to see any
## more pictures with feet only"); else STILL_FRAMING FAIL and a retry a moment later. r01 a landed jab at its contact,
## r02 a blocked head punch at its contact, r03 a knockdown 1.6 s after the shot (the fall, before its slow replay).
## replay_quit=1: quits once all three are saved (or the bout ends) - exit 0 only with all three.

const TRIES := 8
const HEAD_UP_M := 0.16

var v: Control
var dir := ""
var quit_after := false
var saved: Dictionary = {}
var pending: Dictionary = {}


func _init(view: Control, out_dir: String, quit_when_done: bool) -> void:
	v = view
	dir = out_dir
	quit_after = quit_when_done
	DirAccess.make_dir_recursive_absolute(dir)


func _process(_d: float) -> void:
	if quit_after and (saved.size() >= 3 or v.done) and pending.is_empty():
		print("REPLAY3D_STILLS saved=%d %s" % [saved.size(), JSON.stringify(saved.keys())])
		set_process(false)
		v.get_tree().quit(0 if saved.size() >= 3 else 1)


## Replay3D hands every beat it fired to the stage (BeatFire has set contact_t on it)
func beat(bf: Dictionary) -> void:
	var mv := str(bf.move)
	var at := float(bf.get("contact_t", v.t)) - float(v.t)
	if mv == "jab" and str(bf.result) == "lands":
		_want("r01_landed_jab", at + 0.02)
	elif mv in ["jab", "cross", "lead_hook", "rear_hook"] and str(bf.result) == "blocked":
		_want("r02_block", at + 0.02)
	elif mv == "count":
		_want("r03_knockdown", maxf(0.0, at) + 1.6)


func _want(key: String, wait: float) -> void:
	if saved.has(key) or pending.has(key):
		return
	pending[key] = true
	v.get_tree().create_timer(maxf(0.0, wait), false).timeout.connect(_try.bind(key, TRIES))


func _try(key: String, left: int) -> void:
	if not is_instance_valid(v) or v.stage == null:
		pending.erase(key)
		return
	await RenderingServer.frame_post_draw
	var why := framed()
	if why == "":
		var path := dir.path_join(key + ".png")
		v.get_viewport().get_texture().get_image().save_png(path)
		saved[key] = path
		pending.erase(key)
		print("STILL_FRAMED %s t=%.2f cam=%s" % [path, float(v.t), str(v.stage.camera.get("shot_name"))])
	elif left > 1:
		print("STILL_FRAMING FAIL %s (%s) - again in 0.1 s" % [key, why])
		v.get_tree().create_timer(0.1, false).timeout.connect(_try.bind(key, left - 1))
	else:
		print("STILL_FRAMING FAIL %s (%s) - not saved" % [key, why])
		pending.erase(key)


## '' when both men are in the picture head to feet; else what is out
func framed() -> String:
	var cam: Camera3D = v._vp.get_camera_3d()
	var size := Vector2(v._vp.size)
	if cam == null:
		return "no camera"
	for i in 2:
		var skel: Skeleton3D = v.stage.boxers[i]["skel"]
		for bone in ["Head", "LeftToes", "RightToes"]:
			var bi := skel.find_bone(bone)
			if bi < 0:
				continue
			var p: Vector3 = skel.global_transform * skel.get_bone_global_pose(bi).origin
			if bone == "Head":
				p += Vector3.UP * HEAD_UP_M
			if cam.is_position_behind(p):
				return "boxer %d %s behind the lens" % [i, bone]
			var s := cam.unproject_position(p)
			if s.x < 2.0 or s.y < 2.0 or s.x > size.x - 2.0 or s.y > size.y - 2.0:
				return "boxer %d %s at %d,%d" % [i, bone, int(s.x), int(s.y)]
	return ""
