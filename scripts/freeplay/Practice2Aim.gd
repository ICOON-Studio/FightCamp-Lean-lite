extends SceneTree
## PRACTICE2b (S615) probe: WHERE CAMERA A MAY SIT SO THE MAN HE IS FIGHTING IS NOT BEHIND HIM.
## The owner's defect: on round 1's lens (side 0.55, aimed between the chests) the player's own back and legs cover the
## opponent's chest and hips in 946 of 1800 frames of the test's script. This probe holds the same 20 s script but sweeps
## the lens geometry (FreeLens' per-instance back_m / side_m / up_m / fov_a / aim_mix / aim_up_m) and reports, for each
## candidate: how much of the script the opponent is hidden (the same FreeOcclude ruler the test gates on), where the two
## men stand across the picture (0 = left edge, 1 = right edge), and whether his own knee and the opponent's feet stay in
## frame. Run it with --fixed-fps 30, headless.
##   Godot --headless --audio-driver Dummy --fixed-fps 30 --path . --script res://scripts/freeplay/Practice2Aim.gd

const FreePlay := preload("res://scripts/freeplay/FreePlay.gd")
const K := preload("res://scripts/freeplay/FreeKeys.gd")
const OCC := preload("res://scripts/freeplay/FreeOcclude.gd")

## [label, side_m, back_m, up_m, aim_mix, aim_up_m, fov]
const CANDIDATES := [
	["round1  0.55/1.9 aim0.0", 0.55, 1.90, 1.55, 0.0, 0.00, 55.0],
	["F 1.30/1.75 aim0.9", 1.30, 1.75, 1.55, 0.9, 0.10, 55.0],
	["H 1.15/0.90 aim0.0", 1.15, 0.90, 1.55, 0.0, 0.00, 55.0],
	["I 1.15/0.90 aim0.3 up0.05", 1.15, 0.90, 1.55, 0.3, 0.05, 55.0],
	["J 1.30/0.80 aim0.0", 1.30, 0.80, 1.55, 0.0, 0.00, 55.0],
	["K 1.00/1.00 aim0.0", 1.00, 1.00, 1.55, 0.0, 0.00, 55.0],
	["L 1.15/1.20 aim0.0", 1.15, 1.20, 1.55, 0.0, 0.00, 55.0],
	["M 1.15/0.90 aim0.0 up0.10", 1.15, 0.90, 1.55, 0.0, 0.10, 55.0],
	["N 1.15/0.70 aim0.0", 1.15, 0.70, 1.55, 0.0, 0.00, 55.0],
]
const FRAMES := 600            # 20 s of the test's script

var _fp: Control


func _initialize() -> void:
	root.size = Vector2i(1920, 1080)
	_fp = FreePlay.open(root, {"room": "practice", "settings_path": "user://practice2_aim.cfg"})
	for i in 25:
		await process_frame
	_fp.ring.lens.mode = "A"
	print("AIM candidates (%d frames each, the test's own script)" % FRAMES)
	print("AIM %-26s %-7s %-8s %-8s %-7s %-7s %-8s %-6s" % ["lens", "clear", "his head", "opp head", "his hips", "his knee", "opp feet", "ropes"])
	for c in CANDIDATES:
		await _try(c)
	quit()


func _try(c: Array) -> void:
	var lens = _fp.ring.lens
	lens.back_m = float(c[2])
	lens.side_m = float(c[1])
	lens.up_m = float(c[3])
	lens.aim_mix = float(c[4])
	lens.aim_up_m = float(c[5])
	lens.fov_a = float(c[6])
	await _reset()
	var cam: Camera3D = _fp.ring.camera
	var hid := 0
	var mine := 0.0
	var his := 0.0
	var mine_min := 9.0
	var mine_max := -9.0
	var hip_out := 0
	var knee_out := 0
	var feet_out := 0
	var out_ropes := 0
	for i in FRAMES:
		_play(i)
		await process_frame
		if OCC.hidden_points(_fp.ring.boxers[0]["skel"], OCC.ids(_fp.ring.boxers[0]["skel"]), _fp.ring.boxers[1]["skel"], cam, OCC.OPP_POINTS) > 0:
			hid += 1
		var mx := _fx(_bone(0, "Head"), cam)
		mine += mx
		mine_min = minf(mine_min, mx)
		mine_max = maxf(mine_max, mx)
		his += _fx(_bone(1, "Head"), cam)
		if not _framed(_hip(0), cam):
			hip_out += 1
		if not _framed(_knee(0), cam):
			knee_out += 1
		if not _framed(_foot(1), cam):
			feet_out += 1
		var p := cam.global_position
		if absf(p.x) > 2.56 or absf(p.z) > 2.56:
			out_ropes += 1
	print("AIM %-26s %5.1f%%  %.2f     %.2f     %6.1f%% %5.1f%%  %6.1f%%  %d" % [str(c[0]), 100.0 * (1.0 - float(hid) / FRAMES),
		mine / FRAMES, his / FRAMES, 100.0 * (1.0 - float(hip_out) / FRAMES), 100.0 * (1.0 - float(knee_out) / FRAMES),
		100.0 * (1.0 - float(feet_out) / FRAMES), out_ropes])
	if OCC.ids(_fp.ring.boxers[0]["skel"]).is_empty():
		print("AIM !! the silhouette found no bones on this body")


## The test's own 20 s script (its first 600 frames): walk in, circle both ways, back out, walk in and throw.
func _play(i: int) -> void:
	var want: Array = []
	if i < 90:
		want = ["fp_forward"]
	elif i < 180:
		want = ["fp_left"]
	elif i < 270:
		want = ["fp_right"]
	elif i < 330:
		want = ["fp_back"]
	elif i < 420:
		want = ["fp_forward", "fp_left"]
	elif i < 510:
		want = ["fp_forward", "fp_right"]
	else:
		want = ["fp_left"]
	for a in K.STEP_KEYS:
		if want.has(a):
			Input.action_press(a)
		else:
			Input.action_release(a)
	if i % 90 == 60:
		_fp.ring.boxer.press(["fp_jab", "fp_cross", "fp_lead_hook", "fp_uppercut"][(i / 90) % 4])


func _reset() -> void:
	var ring = _fp.ring
	var b = ring.boxer
	var d = ring.dummy
	var node: Node3D = ring.boxers[0]["node"]
	var dn: Node3D = ring.boxers[1]["node"]
	for a in K.STEP_KEYS + ["fp_quick", "fp_guard"]:
		Input.action_release(a)
	d.boxer.held = {}
	d.boxer.buffered = ""
	d.boxer._settle()
	dn.position = ring.PRACTICE_AT[1]
	d.boxer.wait()
	d.target.follow()
	b.held = {}
	b.buffered = ""
	b._settle()
	node.position = dn.position + Vector3(0.0, 0.0, -1.30)
	ring.player_mark.follow()
	b.face_bag(0.0)
	d.boxer.face_bag(0.0)
	b.wait()
	for i in 8:
		await process_frame


func _bone(j: int, names: String) -> Vector3:
	var skel: Skeleton3D = _fp.ring.boxers[j]["skel"]
	var id := OCC.bone(skel, names)
	if id < 0:
		return (_fp.ring.boxers[j]["node"] as Node3D).global_position + Vector3.UP * 1.35
	return skel.global_transform * skel.get_bone_global_pose(id).origin


func _foot(j: int) -> Vector3:
	return (_fp.ring.boxers[j]["node"] as Node3D).global_position + Vector3.UP * 0.03


func _hip(j: int) -> Vector3:
	var skel: Skeleton3D = _fp.ring.boxers[j]["skel"]
	var id := OCC.bone(skel, "Hips|hips|pelvis")
	if id < 0:
		return (_fp.ring.boxers[j]["node"] as Node3D).global_position + Vector3.UP * 1.0
	return skel.global_transform * skel.get_bone_global_pose(id).origin


func _knee(j: int) -> Vector3:
	return (_fp.ring.boxers[j]["node"] as Node3D).global_position + Vector3.UP * 0.45


## Where a world point lands across the picture: 0 = the left edge, 1 = the right edge (-1 = behind the lens).
func _fx(world: Vector3, cam: Camera3D) -> float:
	if cam.is_position_behind(world):
		return -1.0
	var s := Vector2(cam.get_viewport().get_visible_rect().size)
	return cam.unproject_position(world).x / s.x


func _framed(world: Vector3, cam: Camera3D) -> bool:
	if cam.is_position_behind(world):
		return false
	var p := cam.unproject_position(world)
	var s := Vector2(cam.get_viewport().get_visible_rect().size)
	return p.x >= 0.0 and p.x <= s.x and p.y >= 0.0 and p.y <= s.y
