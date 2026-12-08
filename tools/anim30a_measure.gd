extends SceneTree
## ANIM30A (S608, ops/research/TASK_ANIM30A.md): measures candidate takes for the first-30 standing pieces AS BOUGHT on our
## body (mh_boxer_10, every pose layer off but the skin's twist - clip_orbit.strip_modifiers; FightClips.as_bought: no
## root pin), 60 times a second, in the boxer's own frame (fwd = toward the other man). Read-only on the game: it loads
## clips, it changes none.
##   <godot> --headless --audio-driver Dummy --path . --script res://tools/anim30a_measure.gd -- out=<json> \
##       clips=<res path,...> [path=<res path>]   (path= also prints that clip's hips path at 10 Hz)
## Per clip: length; hips travel (fwd / side at the furthest frame, end, max); head peak travel from frame 0 (m and head
## widths HW), when, and without the hips (rel); the trunk lean change (pelvis->head line v frame 0, deg); the chest turn
## (shoulder line yaw v frame 0); the face tip-up (deg); frames with a glove 10 cm over the crown; each foot's slide while
## planted (the ankle within FOOT_UP_M of its lowest and slower than PLANT_SPEED: the most it drifts from where the run
## began); the loop seam (the largest bone turn between the last and the first frame, deg); for reactions, t_move (the
## first frame the head is 1 cm off) and the head peak within 0.30 s of it.

const Stage := preload("res://scripts/fight3d/FightStage.gd")
const FightClips := preload("res://scripts/fight3d/FightClips.gd")
const Orbit := preload("res://tools/clip_orbit.gd")
const HZ := 60.0
const HW := 0.155            # head width (m) of mh_boxer_10, REFHIT1's unit
const FOOT_UP_M := 0.025
const PLANT_SPEED := 0.35    # m/s
const MOVE_M := 0.01
const BONES := ["Hips", "Spine", "Chest", "Neck", "Head", "LeftUpperArm", "RightUpperArm", "LeftLowerArm", "RightLowerArm",
	"LeftHand", "RightHand", "LeftUpperLeg", "RightUpperLeg", "LeftLowerLeg", "RightLowerLeg", "LeftFoot", "RightFoot"]

var skel: Skeleton3D
var ap: AnimationPlayer
var ids := {}
var fwd := Vector3.BACK
var side := Vector3.RIGHT


func _initialize() -> void:
	var out := "user://anim30a_measure.json"
	var clips: Array = []
	var path_clip := ""
	for a in OS.get_cmdline_user_args():
		var s := str(a)
		var v := s.substr(s.find("=") + 1)
		if s.begins_with("out="):
			out = v
		elif s.begins_with("clips="):
			clips = Array(v.split(",", false))
		elif s.begins_with("path="):
			path_clip = v
	FightClips.as_bought = true
	var st: Node3D = Stage.new()
	root.add_child(st)
	await process_frame
	st.setup({"glb": "res://assets/models/metahuman/mh_boxer_10.glb", "corner": "red"},
		{"glb": "res://assets/models/metahuman/mh_boxer_11.glb", "corner": "blue"})
	await process_frame
	st.set_process(false)
	var bx: Dictionary = st.boxers[0]
	skel = bx["skel"]
	ap = bx["ap"]
	fwd = (bx["node"] as Node3D).global_transform.basis.z.normalized()
	side = Vector3.UP.cross(fwd).normalized()
	Orbit.strip_modifiers(skel)
	for b in BONES:
		ids[b] = skel.find_bone(b)
	var rows := {}
	for c in clips:
		var p := str(c)
		if not ResourceLoader.exists(p):
			print("MEASURE MISSING ", p)
			rows[p] = {"missing": true}
			continue
		Orbit._add_res(ap, skel, p)
		var name := p.get_file().get_basename()
		rows[p] = _measure(name)
		print("MEASURE %s %s" % [p, JSON.stringify(rows[p])])
	if path_clip != "":
		Orbit._add_res(ap, skel, path_clip)
		var nm := path_clip.get_file().get_basename()
		var anim := ap.get_animation(nm)
		var line := ""
		var p0: Vector3 = _pose(nm, 0.0)["Hips"]
		for i in int(anim.length * 10.0) + 1:
			var d: Vector3 = (_pose(nm, i / 10.0)["Hips"] as Vector3) - p0
			line += "%.1f:%.2f/%.2f " % [i / 10.0, d.dot(fwd), d.dot(side)]
		print("PATH ", nm, " ", line)
	var f := FileAccess.open(out, FileAccess.WRITE)
	f.store_string(JSON.stringify(rows, "\t", true))
	f.close()
	print("MEASURE DONE %d clips -> %s" % [rows.size(), out])
	quit(0)


func _pose(clip: String, t: float) -> Dictionary:
	ap.play(clip)
	ap.seek(t, true)
	var w := skel.global_transform
	var p := {}
	for b in BONES:
		p[b] = w * skel.get_bone_global_pose(int(ids[b])).origin
	p["head_basis"] = (w * skel.get_bone_global_pose(int(ids["Head"]))).basis.orthonormalized()
	var rots := {}
	for b in BONES:
		rots[b] = skel.get_bone_pose_rotation(int(ids[b]))
	p["rots"] = rots
	return p


static func _r(v: float) -> float:
	return snappedf(v, 0.001)


func _yaw(v: Vector3) -> float:
	return atan2(v.dot(side), v.dot(fwd))


func _measure(clip: String) -> Dictionary:
	var length: float = ap.get_animation(clip).length
	var n := maxi(2, int(floor(length * HZ)) + 1)
	var ps: Array = []
	for i in n:
		ps.append(_pose(clip, minf(i / HZ, length)))
	var p0: Dictionary = ps[0]
	var face_local: Vector3 = (p0["head_basis"] as Basis).inverse() * fwd
	var face0: Vector3 = fwd
	var lean0: Vector3 = (p0["Head"] as Vector3) - (p0["Hips"] as Vector3)
	var sh0: Vector3 = (p0["RightUpperArm"] as Vector3) - (p0["LeftUpperArm"] as Vector3)
	var hips_max := 0.0
	var hips_far := Vector3.ZERO
	var head_max := 0.0
	var head_i := 0
	var rel_max := 0.0
	var lean := 0.0
	var turn := 0.0
	var face_up := 0.0
	var crown := 0
	var t_move := -1.0
	var heads: Array = []
	for i in n:
		var p: Dictionary = ps[i]
		var dh: Vector3 = (p["Hips"] as Vector3) - (p0["Hips"] as Vector3)
		var fl := Vector3(dh.x, 0.0, dh.z)
		if fl.length() > hips_max:
			hips_max = fl.length()
			hips_far = fl
		var dhead: Vector3 = (p["Head"] as Vector3) - (p0["Head"] as Vector3)
		heads.append(dhead.length())
		if dhead.length() > head_max:
			head_max = dhead.length()
			head_i = i
		if t_move < 0.0 and dhead.length() > MOVE_M:
			t_move = i / HZ
		rel_max = maxf(rel_max, (dhead - fl).length())
		var ln: Vector3 = (p["Head"] as Vector3) - (p["Hips"] as Vector3)
		lean = maxf(lean, rad_to_deg(lean0.angle_to(ln)))
		var sh: Vector3 = (p["RightUpperArm"] as Vector3) - (p["LeftUpperArm"] as Vector3)
		turn = maxf(turn, absf(rad_to_deg(wrapf(_yaw(sh) - _yaw(sh0), -PI, PI))))
		var face: Vector3 = (p["head_basis"] as Basis) * face_local
		face_up = maxf(face_up, rad_to_deg(asin(clampf(face.y, -1, 1)) - asin(clampf(face0.y, -1, 1))))
		var crown_y: float = (p["Head"] as Vector3).y + 0.10
		if (p["LeftHand"] as Vector3).y > crown_y or (p["RightHand"] as Vector3).y > crown_y:
			crown += 1
	var dend: Vector3 = (ps[n - 1]["Hips"] as Vector3) - (p0["Hips"] as Vector3)
	# Reaction window: the head's peak within 0.30 s of its first move.
	var react_peak := 0.0
	var react_at := 0.0
	if t_move >= 0.0:
		var i0 := int(t_move * HZ)
		for i in range(i0, mini(n, i0 + int(0.30 * HZ) + 1)):
			if float(heads[i]) > react_peak:
				react_peak = float(heads[i])
				react_at = i / HZ - t_move
	var seam := 0.0
	for b in BONES:
		var qa: Quaternion = ps[0]["rots"][b]
		var qb: Quaternion = ps[n - 1]["rots"][b]
		seam = maxf(seam, rad_to_deg(qa.angle_to(qb)))
	return {
		"length_s": _r(length), "hips_fwd_m": _r(hips_far.dot(fwd)), "hips_side_m": _r(hips_far.dot(side)),
		"hips_max_m": _r(hips_max), "hips_end_fwd_m": _r(dend.dot(fwd)), "hips_end_side_m": _r(dend.dot(side)),
		"head_peak_m": _r(head_max), "head_peak_hw": _r(head_max / HW), "head_peak_s": _r(head_i / HZ),
		"head_rel_m": _r(rel_max), "lean_deg": _r(lean), "turn_deg": _r(turn), "face_up_deg": _r(face_up),
		"over_crown_frames": crown, "t_move_s": _r(t_move), "react_peak_hw": _r(react_peak / HW),
		"react_peak_after_s": _r(react_at), "slide_l_m": _r(_slide(ps, "LeftFoot")), "slide_r_m": _r(_slide(ps, "RightFoot")),
		"seam_deg": _r(seam), "hips_y0_m": _r((p0["Hips"] as Vector3).y),
	}


## The most a planted foot drifts on the floor: a run of frames with the ankle within FOOT_UP_M of its lowest and slower
## than PLANT_SPEED; the drift is the furthest it gets from where the run began.
func _slide(ps: Array, foot: String) -> float:
	var lo := INF
	for p in ps:
		lo = minf(lo, (p[foot] as Vector3).y)
	var worst := 0.0
	var start := Vector3.INF
	for i in ps.size():
		var q: Vector3 = ps[i][foot]
		var prev: Vector3 = ps[maxi(i - 1, 0)][foot]
		var speed := Vector2(q.x - prev.x, q.z - prev.z).length() * HZ
		if q.y <= lo + FOOT_UP_M and speed < PLANT_SPEED:
			if start == Vector3.INF:
				start = q
			worst = maxf(worst, Vector2(q.x - start.x, q.z - start.z).length())
		else:
			start = Vector3.INF
	return worst
