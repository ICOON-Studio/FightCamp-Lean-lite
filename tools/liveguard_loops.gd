extends "res://tools/pics2d_life.gd"
## LIVEGUARD1 phase A (S600, ops/research/TASK_LIVEGUARD1.md): GUARD LOOPS made from whole idle TAKES, not a rig layer over one
## held guard picture (GROUNDLOCK1's critic: "the shared, static guard pose for the upper body" is the most robotic thing).
## Each loop is a window of a take on disk, played as the take plays it (gloves, shoulders, head all the take's own), its last
## part eased back onto its first pose (LoopBlend, below) so the page can play it round and round with no pop. The boots are
## held on the canvas by the THINKLIFE4 rig pin (tools/pics2d_life_rig.gd), nothing else is layered.
## Nothing here is installed: it writes pictures into <out_dir> only (phase A = proof for the owner).
##   probe=1 (headless is fine): every candidate take measured - its length, the best loop window, facing / crossed legs /
##     kneel / foot slide / glove and head movement against the guard. Prints LG_PROBE lines.
##   render: python tools/hidden_desktop.py run ... --script res://tools/liveguard_loops.gd -- <out_dir> art=toon set=m south=blue
##     layers=1 solo=1 px=1024 range=3|2|1 [only=lg_bounce,...]  -> lg_<loop>_<k>.png (+ solo / mask), frames.json
## Prints LG_GATE <run>: per man the facing change (deg), the boot lift (m), the seam (m) and PASS / FAIL.

## loop -> [take, window start s, loop length s, pictures, blend share of the loop eased back to its first pose, plant both
## boots where they stand on the loop's first picture]. The windows are the probe's (docs/LIVEGUARD1_RESULT.md).
## round 1 (sway, shell unplanted): the take's own weight shifts slid a boot 5-10 cm in depth, which the side camera draws
## as a sink, and the ease-back slid it again (red at Long: seam 8-13 px) - so every loop but the bounce plants both boots
## (PlantBoth); the bounce keeps its heel work (drift 0.5 px, seam 0.9 px with the rig pin alone).
var LOOPS_LG := {
	"bounce": ["st_bounce", 0.70, 1.00, 12, 0.35, false],
	"sway": ["pro_idle_fidget_v8", 1.70, 1.40, 16, 0.35, true],
	"shell": ["pro_idle_hurt_v1", 0.00, 0.80, 10, 0.35, true],   # round 2: pro_block_loop 3.00+1.17 read as a still man (head 2-3 px)
	"tired": ["pro_idle_really_tired_v2", 1.10, 1.03, 12, 0.35, true],
}
const PRE_S := 0.5        # lead-in before the loop's first picture: the player's join from the guard is over by then
const RANGE_LG := {3: 0.0, 2: 0.355, 1: 0.55}   # pics2d_anim.RANGE_M (Long / Mid / Close), the red man moved in, as the guard pictures
const CANDIDATES := ["pro_idle", "pro_idle_fidget_v1", "pro_idle_fidget_v2", "pro_idle_fidget_v3", "pro_idle_fidget_v4",
	"pro_idle_fidget_v5", "pro_idle_fidget_v6", "pro_idle_fidget_v7", "pro_idle_fidget_v8", "pro_idle_hurt_v1", "pro_idle_hurt_v2",
	"pro_idle_tired", "pro_idle_slighty_tired", "pro_idle_really_tired_v1", "pro_idle_really_tired_v2", "pro_idle_to_block",
	"ow_bounce_idle", "st_bounce", "st_bounce_guard", "mc_idle", "idle", "st_idle", "st_wait", "st_wait_g", "ow_side_lean"]
const FACE_BAR_DEG := 35.0   # a loop that turns his shoulders or hips more than this off the guard's = turning his back
const SEAM_BAR_M := 0.02     # the loop's last picture -> first: no joint jumps more than this past one picture's own motion


class LoopBlend extends SkeletonModifier3D:
	var src := {}          # bone -> [position, rotation] of the loop's first picture (the take as played, before the rig pin)
	var w := 0.0
	var capture := false

	func _process_modification() -> void:
		var skel := get_skeleton()
		if skel == null:
			return
		if capture:
			src = {}
			for b in skel.get_bone_count():
				src[b] = [skel.get_bone_pose_position(b), skel.get_bone_pose_rotation(b)]
			capture = false
		if w <= 0.0 or src.is_empty():
			return
		for b in src:
			skel.set_bone_pose_position(b, skel.get_bone_pose_position(b).lerp(src[b][0], w))
			skel.set_bone_pose_rotation(b, skel.get_bone_pose_rotation(b).slerp(src[b][1], w))


## both boots held where they stood on the loop's first picture (skeleton space; the man's node does not move in a loop)
class PlantBoth extends "res://tools/pics2d_life_rig.gd":
	var on := false
	var grab := false
	var spots: Array = []

	func _process_modification() -> void:
		var skel := get_skeleton()
		if skel == null or legs.is_empty():
			return
		if grab:
			spots = legs.map(func(ids): return [skel.get_bone_global_pose(ids[2]).origin, skel.get_bone_global_pose(ids[2]).basis.get_rotation_quaternion()])
			grab = false
		if not on or spots.size() != legs.size():
			return
		for i in legs.size():
			_reach3(skel, legs[i], spots[i][0], spots[i][1])


var blends: Array = []
var plants: Array = []


func _run() -> void:
	if _arg("probe", "0") == "1":
		await _probe()
		quit(0)
		return
	if _arg("loops", "") != "":   # loops=bounce:clip@a+L/n,sway:...  (the probe's pick, without editing this file)
		for spec in _arg("loops", "").split(","):
			var kv := spec.split(":")
			var c_at := kv[1].split("@")
			var a_l := c_at[1].split("+")
			var l_n := a_l[1].split("/")
			LOOPS_LG[kv[0]] = [c_at[0], float(a_l[0]), float(l_n[0]), int(l_n[1]), 0.35, kv.size() > 2 and kv[2] == "plant"]
	RANGE_AT = int(_arg("range", "3"))
	if _arg("layers", "0") == "1":
		layer_mask = LMask.new(root, stage, cam, sv)
		if _arg("solo", "0") == "1":
			for i in 2:
				var v := SubViewport.new()
				v.size = sv.size
				v.transparent_bg = true
				v.msaa_3d = sv.msaa_3d
				v.render_target_update_mode = SubViewport.UPDATE_ALWAYS
				v.world_3d = cam.get_world_3d()
				root.add_child(v)
				var c := Camera3D.new()
				c.environment = cam.environment
				c.attributes = cam.attributes
				v.add_child(c)
				solo_sv.append([v, c])
	for i in 2:
		var skel: Skeleton3D = stage.boxers[i]["skel"]
		var lb := LoopBlend.new()
		lb.name = "LoopBlend"
		skel.add_child(lb)
		blends.append(lb)
		var b = LifeRig.new()   # after the blend: the boots are pinned on the eased pose
		b.name = "ThinkLife"
		b.hips = skel.find_bone("Hips")
		b.head = skel.find_bone("Head")
		b.chest = skel.find_bone("Chest")
		b.neck = skel.find_bone("Neck")
		b.toes = [skel.find_bone("LeftToes"), skel.find_bone("RightToes")]
		b.arms = [[skel.find_bone("LeftUpperArm"), skel.find_bone("LeftLowerArm")], [skel.find_bone("RightUpperArm"), skel.find_bone("RightLowerArm")]]
		b.rear_arm = ["RightShoulder", "RightUpperArm", "RightLowerArm", "RightHand"].map(func(n): return skel.find_bone(n))
		for leg in [["LeftUpperLeg", "LeftLowerLeg", "LeftFoot"], ["RightUpperLeg", "RightLowerLeg", "RightFoot"]]:
			b.legs.append((leg as Array).map(func(n): return skel.find_bone(str(n))))
		skel.add_child(b)
		lifes.append(b)
		var pb := PlantBoth.new()   # last: on the pinned, eased pose
		pb.name = "PlantBoth"
		pb.hips = b.hips
		pb.legs = b.legs
		skel.add_child(pb)
		plants.append(pb)
	var rk: String = {3: "", 2: "_r2", 1: "_r1"}[RANGE_AT]
	for key in LOOPS_LG:
		if _want("lg_" + str(key)):
			await _lg_run(str(key), "lg_%s%s" % [key, rk])
	_finish()


## one loop: both men play the same window of the take (each is cut into his own layer; the page sets the phases)
func _lg_run(key: String, name: String) -> void:
	var L: Array = LOOPS_LG[key]
	var clip := str(L[0])
	if not _has(0, clip) or not _has(1, clip):
		return
	var a := float(L[1])
	var span := float(L[2])
	var n := int(L[3])
	var bl := float(L[4])
	var plant: bool = L.size() > 5 and bool(L[5])
	var times: Array = []
	for k in n:
		times.append(snappedf(PRE_S + span * k / float(n), 0.001))
	var build := func() -> Array:
		_life_off()
		for lb in blends:
			lb.w = 0.0
		for pb in plants:
			pb.on = false
		await _home_guard(float(RANGE_LG[RANGE_AT]), 0)
		await _pin_on([0.012, false, false, 0.0])
		return [[0.0, func() -> void:
			for i in 2:
				stage.v2._play(i, clip, maxf(a - PRE_S, 0.0), "fidget", false)]]
	var each := func(t: float) -> void:
		var u := (t - PRE_S) / span
		for lb in blends:
			lb.w = smoothstep(1.0 - bl, 1.0, u) if u > 0.0 else 0.0
		for pb in plants:
			pb.on = plant and u >= 0.0 and not pb.spots.is_empty()
	# the loop's first pose, captured once (the take at PRE_S, the join over)
	for lb in blends:
		lb.src = {}
	for pb in plants:
		pb.spots = []
	await _solo_at(build, each, PRE_S)
	for lb in blends:
		lb.capture = true
	for pb in plants:
		pb.grab = true
	_unfreeze()
	await process_frame
	await process_frame
	_freeze(0)
	_freeze(1)
	await _solo(name, clip, times, build, each)
	_pin_gate(name, 0.012)
	runs[name]["loop"] = span
	runs[name]["window"] = [a, span]
	runs[name]["kind"] = "guard_loop"
	_save()
	print("LG_RUN %s = %s from %.2f s, %.2f s, %d pictures" % [name, clip, a, span, n])


## the candidates measured on the red man (blue plays the mirrored take): one row each
func _probe() -> void:
	var skel: Skeleton3D = stage.boxers[0]["skel"]
	var ap: AnimationPlayer = stage.boxers[0]["ap"]
	var names := ["Head", "LeftHand", "RightHand", "Hips", "LeftFoot", "RightFoot", "LeftUpperArm", "RightUpperArm", "LeftUpperLeg", "RightUpperLeg"]
	var ids: Array = names.map(func(n): return skel.find_bone(str(n)))
	await _home_guard()
	var guard: Array = _probe_read(skel, ids)
	var list: Array = Array(_arg("clips", "").split(",")) if _arg("clips", "") != "" else CANDIDATES
	for spec in list:
		var clip := str(spec).split("@")[0]
		var win := [0.0, 0.0]   # clip@a+L: measure that window only
		if str(spec).contains("@"):
			var al := str(spec).split("@")[1].split("+")
			win = [float(al[0]), float(al[1])]
		if not ap.has_animation(str(clip)):
			print("LG_PROBE %s none" % clip)
			continue
		var len := ap.get_animation(str(clip)).length
		if win[1] > 0.0:
			len = minf(len, win[0] + win[1] + 0.034)
		var seq: Array = []
		await _home_guard()
		ap.play(str(clip), 0.0, 1.0)
		ap.speed_scale = 0.0
		var t: float = win[0]
		while t <= len - 0.001:
			ap.seek(t, true)
			await process_frame
			seq.append(_probe_read(skel, ids))
			t += 1.0 / 30.0
		_probe_row(str(spec), len, seq, guard)
	_unfreeze()


## [joints local to the node (m)] for one pose
func _probe_read(skel: Skeleton3D, ids: Array) -> Array:
	var n := _node(0)
	var inv := n.global_transform.affine_inverse()
	var out: Array = []
	for b in ids:
		out.append(inv * (skel.global_transform * skel.get_bone_global_pose(int(b)).origin))
	return out


func _yaw(v: Vector3) -> float: return rad_to_deg(atan2(v.x, v.z))


func _probe_row(clip: String, len: float, seq: Array, g: Array) -> void:
	var sh_g := _yaw((g[7] as Vector3) - (g[6] as Vector3))
	var hp_g := _yaw((g[9] as Vector3) - (g[8] as Vector3))
	var feet_g: Vector3 = (g[4] as Vector3) - (g[5] as Vector3)
	var face := 0.0
	var hipt := 0.0
	var cross := false
	var drop := 0.0
	var head := 0.0
	var gl := 0.0
	var slide := 0.0
	for p in seq:
		face = maxf(face, absf(wrapf(_yaw((p[7] as Vector3) - (p[6] as Vector3)) - sh_g, -180.0, 180.0)))
		hipt = maxf(hipt, absf(wrapf(_yaw((p[9] as Vector3) - (p[8] as Vector3)) - hp_g, -180.0, 180.0)))
		var fv: Vector3 = (p[4] as Vector3) - (p[5] as Vector3)
		if Vector2(fv.x, fv.z).dot(Vector2(feet_g.x, feet_g.z)) < 0.25 * Vector2(feet_g.x, feet_g.z).length_squared():
			cross = true
		drop = maxf(drop, (g[3] as Vector3).y - (p[3] as Vector3).y)
		head = maxf(head, (p[0] as Vector3).distance_to(seq[0][0]))
		gl = maxf(gl, maxf((p[1] as Vector3).distance_to(seq[0][1]), (p[2] as Vector3).distance_to(seq[0][2])))
		for f in [4, 5]:
			slide = maxf(slide, Vector2((p[f] as Vector3).x - (seq[0][f] as Vector3).x, (p[f] as Vector3).z - (seq[0][f] as Vector3).z).length())
	# the best loop window: 0.8-1.4 s, the pose at its end nearest its start (head, gloves, hips, feet)
	var best := [INF, 0.0, 0.0, 0.0, 0.0, 0.0]
	var nf := seq.size()
	var tops: Array = []
	for ln in range(24, 43):
		for s in range(0, nf - ln):
			var d := 0.0
			for j in 6:
				d += ((seq[s][j] as Vector3) - (seq[s + ln][j] as Vector3)).length()
			# and the motion through the seam (velocity) alike
			if s + ln + 1 < nf:
				for j in 3:
					d += 0.5 * (((seq[s + 1][j] as Vector3) - (seq[s][j] as Vector3)) - ((seq[s + ln + 1][j] as Vector3) - (seq[s + ln][j] as Vector3))).length()
			# LIVEGUARD1: the feet must stay planted inside the window (a boot that slides in depth reads as a lift on the
			# picture and the loop's ease-back slides it again); the head and gloves must move (the point of a live guard)
			var fs := 0.0
			var hd := 0.0
			var gm := 0.0
			for k in range(s, s + ln + 1):
				for f in [4, 5]:
					fs = maxf(fs, ((seq[k][f] as Vector3) - (seq[s][f] as Vector3)).length())
				hd = maxf(hd, ((seq[k][0] as Vector3) - (seq[s][0] as Vector3)).length())
				gm = maxf(gm, maxf(((seq[k][1] as Vector3) - (seq[s][1] as Vector3)).length(), ((seq[k][2] as Vector3) - (seq[s][2] as Vector3)).length()))
			var cost := d / 6.0 + 0.6 * fs - 0.15 * minf(hd, 0.08) - 0.1 * minf(gm, 0.10)
			tops.append([cost, s / 30.0, ln / 30.0, d / 6.0, fs, hd, gm])
			if cost < float(best[0]):
				best = [cost, s / 30.0, ln / 30.0, d / 6.0, fs, hd]
	tops.sort_custom(func(x, y): return float(x[0]) < float(y[0]))
	var shown := 0
	var seen_a: Array = []
	for row in tops:
		if shown >= 3:
			break
		var near := false
		for sa in seen_a:
			if absf(float(sa) - float(row[1])) < 0.25:
				near = true
		if near:
			continue
		seen_a.append(row[1])
		shown += 1
		print("LG_WINDOW %-26s a=%.2f L=%.2f seam %.3f feet %.3f head %.3f gloves %.3f m" % [clip, row[1], row[2], row[3], row[4], row[5], row[6]])
	var g0: Vector3 = (seq[0][1] as Vector3) - (g[1] as Vector3)
	print("LG_PROBE %-26s len %.2f | shoulders %4.0f hips %4.0f deg | crossed %s | hips drop %.2f m | head %.3f gloves %.3f feet slide %.3f m | from guard: glove %.3f | best loop a=%.2f L=%.2f seam %.3f m" % [clip, len, face, hipt, "YES" if cross else "no", drop, head, gl, slide, g0.length(), best[1], best[2], best[3]])
