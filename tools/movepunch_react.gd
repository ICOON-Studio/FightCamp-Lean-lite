extends "res://tools/pics2d_anim_react.gd"
## MOVEPUNCH1 phase A (S600, ops/research/TASK_MOVEPUNCH1.md): the man who gets hit, matched to real film (docs/REFHIT1_RESULT.md).
## pics2d_anim_react.gd unchanged, with three things added in THIS file only (so the shipped renderer renders what it did):
##  1. HitBlend, a skeleton modifier on the hit man: every bone of the take is pulled toward his guard pose (captured just
##     before anything starts) - pose = guard.slerp(take, amp). amp scales head travel and trunk lean together and adds no
##     turn; arm bones get their own amp (arm=0: the gloves stay at guard height, the lead hook).
##  2. The lead-in: a take on disk (lead=<clip>@<from_s>) started lead_s before the contact, at lead_amp, so the punch lands
##     on a moving man; the reaction is entered from it through the player's own join. In the TAKE, not a layer in the game.
##  3. The peak moved: speed= (the take played that much faster) and peak= (s after the contact when the head is furthest).
## Presets per reaction (mp=<name>), any value overridable on the command line. RIG lines print the rig gates per frame.
##   ... --script res://tools/movepunch_react.gd -- <out_dir> art=toon set=m south=blue layers=1 solo=1 range=2 mp=jab_light only=red_jab_landed_r2

## take: "animo:<Take>@<peak_s in take>" | "v2:<clip>" (head_peak_s from the clip table); lead: "animo:<Take>@<from_s>" | "<clip>@<from_s>"
const PRESETS := {
	"today": {"take": "animo:Get_Hit_Type02_Head@0.25", "amp": 1.0, "arm": 1.0, "speed": 2.0, "peak": 0.08, "plant": 0.0},   # = the shipped jab (FILMANIM1 speed=2.0, react_peak_s 0.08), measured
	"jab_light": {"noturn": 1.0, "take": "animo:Get_Hit_Type02_Head@0.25", "amp": 0.40, "trunk": 0.33, "arm": 0.30, "speed": 1.5, "peak": 0.12, "lead": "pro_idle_hurt_v1@0.0", "lead_s": 0.15, "lead_amp": 0.5},
	"jab_heavy": {"noturn": 1.0, "take": "animo:Get_Hit_Type02_Head@0.25", "amp": 0.68, "trunk": 0.48, "arm": 0.40, "speed": 1.4, "peak": 0.14, "lead": "pro_idle_hurt_v1@0.0", "lead_s": 0.15, "lead_amp": 0.5},
	"cross_light": {"noturn": 1.0, "take": "animo:Get_Hit_Type02_Head@0.25", "amp": 0.62, "trunk": 0.40, "arm": 0.40, "speed": 1.4, "peak": 0.14, "lead": "pro_idle_hurt_v1@0.0", "lead_s": 0.15, "lead_amp": 0.5},
	"cross_heavy": {"noturn": 1.0, "take": "animo:Get_Hit_Type02_Head@0.25", "amp": 0.95, "trunk": 0.50, "arm": 0.50, "speed": 1.3, "peak": 0.15, "lead": "pro_idle_hurt_v1@0.0", "lead_s": 0.15, "lead_amp": 0.5},
	"rear_uppercut": {"noturn": 1.0, "take": "v2:pro_hit_by_uppercut_v1@0.30", "amp": 0.40, "trunk": 0.36, "arm": 0.30, "speed": 1.3, "peak": 0.15, "lead": "pro_idle_hurt_v1@0.0", "lead_s": 0.15, "lead_amp": 0.5},
	"lead_hook": {"noturn": 1.0, "take": "animo:Get_Hit_Type04_Head_R@0.28", "amp": 1.0, "trunk": 1.0, "arm": 0.0, "face": 2.6, "lead_red": 1.3, "speed": 1.6, "peak": 0.14, "lead": "pro_idle_hurt_v1@0.0", "lead_s": 0.15, "lead_amp": 0.5}}
const LG := preload("res://tools/liveguard_loops.gd")   # its PlantBoth: both boots held where they stood (two-bone IK)
const TRUNK_WORDS := ["Hips", "Spine", "Chest"]
const ARM_WORDS := ["Shoulder", "Arm", "Hand", "Thumb", "Index", "Middle", "Ring", "Little"]


class HitBlend extends SkeletonModifier3D:
	var src := {}
	var amp := 1.0
	var arm_amp := 1.0
	var arm := {}          # bone -> true for the arm chain
	var trunk := {}        # bone -> true for the hips and spine (trunk_amp: the head snaps on the neck, the trunk follows less)
	var trunk_amp := 1.0
	var capture := false
	var noturn := 0.0      # 1 = the hips' turn about the vertical (against the guard) taken out: the trunk turn the owner rejected
	var hips := -1
	## face_k: the take's OWN turn (its hips twist minus the twist it starts with = the ~40 deg stance offset of the Animo
	## takes against our guard) moved from the hips to the neck and head, times face_k: a hook turns the face, not the trunk.
	var face_k := 0.0
	var base_q := Quaternion.IDENTITY   # the take's hips at its entry point (from its track)
	var has_base := false
	var neck := -1
	var head := -1
	var dyn := 0.0

	static func twist(dq: Quaternion, up: Vector3) -> float:
		var p := up * Vector3(dq.x, dq.y, dq.z).dot(up)
		var tw := Quaternion(p.x, p.y, p.z, dq.w).normalized()
		return wrapf(rad_to_deg(2.0 * atan2(Vector3(tw.x, tw.y, tw.z).dot(up), tw.w)), -180.0, 180.0)

	func _process_modification() -> void:
		var skel := get_skeleton()
		if skel == null:
			return
		if capture:
			src = {}
			for b in skel.get_bone_count():
				src[b] = [skel.get_bone_pose_position(b), skel.get_bone_pose_rotation(b)]
			capture = false
		if src.is_empty():
			return
		for b in src:
			var a := arm_amp if arm.has(b) else (trunk_amp if trunk.has(b) else amp)
			if a >= 0.999:
				continue
			skel.set_bone_pose_position(b, (src[b][0] as Vector3).lerp(skel.get_bone_pose_position(b), a))
			skel.set_bone_pose_rotation(b, (src[b][1] as Quaternion).slerp(skel.get_bone_pose_rotation(b), a))
		if noturn > 0.0 and hips >= 0 and not src.is_empty():
			var q := skel.get_bone_pose_rotation(hips)
			var s: Quaternion = src[hips][1]
			var dq := (q * s.inverse()).normalized()
			var up := (skel.global_basis.inverse() * Vector3.UP).normalized()   # the vertical in the hips' parent space (the skeleton's)
			dyn = 0.0
			if has_base:
				var ta := trunk_amp if trunk.has(hips) else amp
				dyn = wrapf(twist(dq, up) - ta * twist((base_q * s.inverse()).normalized(), up), -180.0, 180.0)
			var v := Vector3(dq.x, dq.y, dq.z)
			var p := up * v.dot(up)
			var tw := Quaternion(p.x, p.y, p.z, dq.w).normalized()
			var keep := Quaternion.IDENTITY.slerp(tw, 1.0 - noturn)
			skel.set_bone_pose_rotation(hips, (dq * tw.inverse() * keep * s).normalized())
			if face_k != 0.0 and has_base and neck >= 0 and head >= 0:
				for pair in [[neck, 0.4], [head, 0.6]]:
					var bi: int = pair[0]
					var par := skel.get_bone_parent(bi)
					var pb := skel.global_basis * (skel.get_bone_global_pose(par).basis if par >= 0 else Basis())
					var upl := (pb.inverse() * Vector3.UP).normalized()
					skel.set_bone_pose_rotation(bi, (Quaternion(upl, deg_to_rad(dyn * face_k * float(pair[1]))) * skel.get_bone_pose_rotation(bi)).normalized())


## Last in the chain: the bones as DRAWN (Gate.world reads the pose before the modifiers - measured: a 0.32 blend read as 1.0).
class RigTap extends SkeletonModifier3D:
	var want: PackedStringArray = []
	var pos := {}
	var head_q := Quaternion.IDENTITY

	func _process_modification() -> void:
		var skel := get_skeleton()
		if skel == null:
			return
		head_q = (skel.global_basis * skel.get_bone_global_pose(skel.find_bone("Head")).basis).get_rotation_quaternion()
		for n in want:
			pos[n] = skel.global_transform * skel.get_bone_global_pose(skel.find_bone(n)).origin


var hb: Array = []
var taps: Array = []
var plants: Array = []
var mp := {}
var rig_ref := {}
var rig_first := {}   # the guard read on the run's first picture; every later picture is measured against it


## The boot spots taken on the run's first picture are kept for every later picture: a re-grab per picture let the
## stage's footwork layers carry the rear boot 25 px (S600 blue hook, red man) while the hold and the tap both read 0.
class PlantKeep extends LG.PlantBoth:
	var fixed: Array = []

	func _process_modification() -> void:
		if grab and not fixed.is_empty():
			spots = fixed
			grab = false
		super()
		if fixed.is_empty() and not spots.is_empty():
			fixed = spots.duplicate()
var rig_at: Array = [-1, 0.0]
var order_said := false


func _run() -> void:
	mp = (PRESETS.get(_arg("mp", ""), {}) as Dictionary).duplicate()
	for k in ["take", "amp", "arm", "speed", "peak", "lead", "lead_s", "lead_amp", "noturn", "trunk", "face", "plant", "lead_red"]:
		if _arg(k, "") != "":
			mp[k] = _arg(k, "")
	print("MOVEPUNCH preset %s %s" % [_arg("mp", "-"), JSON.stringify(mp)])
	for i in 2:
		var skel: Skeleton3D = stage.boxers[i]["skel"]
		var m := HitBlend.new()
		m.name = "HitBlend"
		m.hips = skel.find_bone("Hips")
		m.neck = skel.find_bone("Neck")
		m.head = skel.find_bone("Head")
		m.noturn = _f("noturn", 0.0)
		for b in skel.get_bone_count():
			for w in ARM_WORDS:
				if skel.get_bone_name(b).contains(w):
					m.arm[b] = true
			for w in TRUNK_WORDS:
				if skel.get_bone_name(b).contains(w):
					m.trunk[b] = true
		skel.add_child(m)
		skel.move_child(m, 0)   # first: it blends the take as played, the game's own modifiers act after it
		hb.append(m)
		var pb = PlantKeep.new()   # after the blend and the game's modifiers: the boots stay on their guard spots
		pb.name = "PlantBoth"
		pb.hips = skel.find_bone("Hips")
		for leg in [["LeftUpperLeg", "LeftLowerLeg", "LeftFoot"], ["RightUpperLeg", "RightLowerLeg", "RightFoot"]]:
			pb.legs.append((leg as Array).map(func(n): return skel.find_bone(str(n))))
		skel.add_child(pb)
		plants.append(pb)
		var tp := RigTap.new()
		tp.name = "RigTap"
		tp.want = PackedStringArray(["Head", "Hips", "LeftFoot", "RightFoot", "LeftUpperArm", "RightUpperArm", "LeftUpperLeg", "RightUpperLeg", "LeftLowerLeg", "RightLowerLeg", "LeftHand", "RightHand"])
		skel.add_child(tp)   # last
		taps.append(tp)
	if _arg("probe", "") != "":
		await _probe(_arg("probe", "").split(","))
		quit(0)
		return
	await super._run()


## probe=<take>,<take>,...: each take played whole on the blue man from his guard (no punch), the drawn rig printed every
## 0.05 s against the guard - the take's own head path, to pick the window before any run is rendered.
func _probe(specs: PackedStringArray) -> void:
	var d := 1
	for spec in specs:
		await _home_guard(0.0, 0)
		await process_frame
		await process_frame
		rig_ref = _rig(d)
		var clip := str(spec)
		if clip.begins_with("animo:"):
			clip = _load_take(d, clip.substr(6))
		var ap: AnimationPlayer = stage.boxers[d]["ap"]
		if clip == "" or not ap.has_animation(clip):
			print("PROBE no take %s" % spec)
			continue
		(hb[d] as HitBlend).src = {}
		(hb[d] as HitBlend).capture = true
		(hb[d] as HitBlend).noturn = 1.0 if _arg("noturn", "0") == "1" else 0.0
		stage.v2._play(d, clip, 0.0, "reaction", false)
		var n := int(minf(ap.get_animation(clip).length, 1.3) * 60.0)
		for f in n:
			await process_frame
			if f % 3 == 2:
				print("PROBE %s t=%.2f" % [spec, (f + 1) / 60.0])
				_rig_print(d, (f + 1) / 60.0)
		(hb[d] as HitBlend).noturn = 0.0


func _f(k: String, def: float) -> float:
	return float(mp.get(k, def))


func _plan(who: int, b: Dictionary, fam: String, res: String) -> Dictionary:
	var pl: Dictionary = super(who, b, fam, res)
	if res != "landed" or mp.is_empty():
		return pl
	var d := 1 - who
	var spec := str(mp.get("take", ""))
	var clip := ""
	var peak_in := 0.3
	if spec.begins_with("animo:"):
		var s := spec.substr(6)
		clip = _load_take(d, s.get_slice("@", 0))
		peak_in = float(s.get_slice("@", 1)) if s.contains("@") else 0.3
	elif spec.begins_with("v2:"):
		clip = spec.substr(3).get_slice("@", 0)
		peak_in = float(spec.get_slice("@", 1)) if spec.contains("@") else float((stage.v2.db["rows"].get(clip, {}) as Dictionary).get("head_peak_s", 0.3))
	if clip == "" or not (stage.boxers[d]["ap"] as AnimationPlayer).has_animation(clip):
		print("MOVEPUNCH no take %s" % spec)
		return pl
	var sp := _f("speed", 1.0)
	if absf(sp - 1.0) > 0.01:
		clip = _fast(d, clip, sp)
	pl["ans"] = clip
	pl["ans_t"] = 1.0 / 60.0
	pl["ans_from"] = maxf(0.0, peak_in / sp - _f("peak", 0.13))
	var bq := _hips_at(d, clip, float(pl["ans_from"]))
	var ev: Array = []
	var lead := str(mp.get("lead", ""))
	var lead_s := _f("lead_s", 0.15)
	var lead_amp := _f("lead_amp", 1.0)
	if d == 0:   # measured (B_*_blue runs): the shell take moves the red (unmirrored) man's head half as far as the blue's - 2.5 vs 5 cm
		lead_amp = minf(1.0, lead_amp * _f("lead_red", 2.0))
	var t_cap := 1.0 / 60.0 - 2.0 / 60.0
	if lead != "":
		var lc := lead.get_slice("@", 0)
		if lc.begins_with("animo:"):
			lc = _load_take(d, lc.substr(6))
		var lf := float(lead.get_slice("@", 1)) if lead.contains("@") else 0.0
		if lc != "" and (stage.boxers[d]["ap"] as AnimationPlayer).has_animation(lc):
			t_cap = -lead_s - 2.0 / 60.0
			ev.append([-lead_s, func() -> void:
				(hb[d] as HitBlend).amp = lead_amp
				(hb[d] as HitBlend).arm_amp = lead_amp
				(hb[d] as HitBlend).trunk_amp = lead_amp
				stage.v2._play(d, lc, lf, "defence", false)])
			pl["lead_clip"] = lc
		else:
			print("MOVEPUNCH no lead take %s" % lead)
	ev.append([t_cap, func() -> void:
		(hb[d] as HitBlend).amp = 1.0
		(hb[d] as HitBlend).arm_amp = 1.0
		(hb[d] as HitBlend).trunk_amp = 1.0
		(hb[d] as HitBlend).capture = true
		plants[d].grab = true
		plants[d].on = _f("plant", 1.0) > 0.0
		if rig_first.is_empty():
			rig_first = _rig(d)
		rig_ref = rig_first])
	# from the contact the blend eases from the lead-in's amp to the reaction's over 0.06 s (one picture) - no jump
	var a0 := lead_amp if lead != "" else 1.0
	for k in 5:
		var u := float(k + 1) / 5.0
		var ta := 1.0 / 60.0 + 0.012 * k
		var amp := lerpf(a0, _f("amp", 1.0), u)
		var arm := lerpf(a0, _f("arm", _f("amp", 1.0)), u)
		var tr := lerpf(a0, _f("trunk", _f("amp", 1.0)), u)
		var fk := _f("face", 0.0) * u
		ev.append([ta, func() -> void:
			(hb[d] as HitBlend).face_k = fk
			(hb[d] as HitBlend).has_base = bq != Quaternion.IDENTITY
			(hb[d] as HitBlend).base_q = bq
			(hb[d] as HitBlend).amp = amp
			(hb[d] as HitBlend).arm_amp = arm
			(hb[d] as HitBlend).trunk_amp = tr])
	pl["then"] = ev
	pl["t0"] = minf(float(pl["t0"]), t_cap)
	pl["hit"] = d
	print("MOVEPUNCH %s %s -> %s from %.3f s, lead %s %.2f s @%.2f, amp %.2f arm %.2f" % [["red", "blue"][who], fam, clip, float(pl["ans_from"]), str(pl.get("lead_clip", "-")), lead_s, lead_amp, _f("amp", 1.0), _f("arm", _f("amp", 1.0))])
	return pl


func _pose_at(who: int, b: Dictionary, pl: Dictionary, give: Vector3, off: float) -> void:
	for i in 2:   # the boot hold and the rig tap LAST on every pose: a modifier the stage adds later re-posed the front leg (S600: boot 20 px up on the picture, the tap read it still)
		var sk: Skeleton3D = stage.boxers[i]["skel"]
		sk.move_child(plants[i], sk.get_child_count() - 1)
		sk.move_child(taps[i], sk.get_child_count() - 1)
		if not order_said:
			print("MODIFIERS %d: %s" % [i, ", ".join(PackedStringArray(sk.get_children().filter(func(c): return c is SkeletonModifier3D).map(func(c): return str(c.name))))])
	order_said = true
	for p in plants:
		p.on = false
		p.spots = []
	for m in hb:
		(m as HitBlend).face_k = 0.0
		(m as HitBlend).has_base = false
		(m as HitBlend).amp = 1.0
		(m as HitBlend).arm_amp = 1.0
		(m as HitBlend).trunk_amp = 1.0
		(m as HitBlend).src = {}
	await super(who, b, pl, give, off)
	rig_at = [int(pl.get("hit", -1)), off]   # printed after the picture is drawn (_frame): no extra frame here - a wait lets the clock layers run on (pics2d_anim._pose_at)


## The rig gates read on the pose the picture shows (RigTap runs in the draw's own frame).
func _frame(name: String, who: Array = [0, 1]) -> bool:
	var ok: bool = await super(name, who)
	if ok and int(rig_at[0]) >= 0 and not rig_ref.is_empty():
		_rig_print(int(rig_at[0]), float(rig_at[1]))
	return ok


## The take's hips rotation at time t (its track; the takes are baked on our skeleton). IDENTITY when not found.
func _hips_at(d: int, clip: String, t: float) -> Quaternion:
	var a: Animation = (stage.boxers[d]["ap"] as AnimationPlayer).get_animation(clip)
	for i in a.get_track_count():
		if a.track_get_type(i) == Animation.TYPE_ROTATION_3D and str(a.track_get_path(i)).ends_with(":Hips"):
			return a.rotation_track_interpolate(i, t)
	return Quaternion.IDENTITY


## The hit man's rig: head, hips, both boots, shoulder line and hip line (world).
func _rig(d: int) -> Dictionary:
	var tp: RigTap = taps[d]
	var w := func(n: String) -> Vector3: return tp.pos.get(n, Gate.world(stage, d, n))
	return {"head": w.call("Head"), "hips": w.call("Hips"), "lf": w.call("LeftFoot"), "rf": w.call("RightFoot"),
		"sh": w.call("LeftUpperArm") - w.call("RightUpperArm"), "hl": w.call("LeftUpperLeg") - w.call("RightUpperLeg"),
		"lk": w.call("LeftLowerLeg"), "rk": w.call("RightLowerLeg"), "node": _yaw(-(_node(d) as Node3D).global_basis.z),
		"headq": tp.head_q, "lh": w.call("LeftHand"), "rh": w.call("RightHand"),
		"hq": (stage.boxers[d]["skel"] as Skeleton3D).get_bone_pose_rotation((stage.boxers[d]["skel"] as Skeleton3D).find_bone("Hips"))}


func _yaw(v: Vector3) -> float:
	return rad_to_deg(atan2(v.x, v.z))


func _rig_print(d: int, off: float) -> void:
	var r := _rig(d)
	var g := rig_ref
	var away: Vector3 = axis * (1.0 if d == 1 else -1.0)   # from the puncher toward the hit man
	var perp := Vector3.UP.cross(axis).normalized()
	var dh: Vector3 = r["head"] - g["head"]
	var lean := func(x: Dictionary) -> float:
		var v: Vector3 = x["head"] - x["hips"]
		return rad_to_deg(atan2(v.dot(away), v.y))
	var sh_turn := wrapf(_yaw(r["sh"]) - _yaw(g["sh"]), -180.0, 180.0)
	var hl_turn := wrapf(_yaw(r["hl"]) - _yaw(g["hl"]), -180.0, 180.0)
	var o0: float = (g["lf"] - g["rf"]).dot(axis)
	var o1: float = (r["lf"] - r["rf"]).dot(axis)
	var cross_legs := signf(o0) != signf(o1) and absf(o1) > 0.03
	var slide := maxf(Vector2((r["lf"] - g["lf"]).x, (r["lf"] - g["lf"]).z).length(), Vector2((r["rf"] - g["rf"]).x, (r["rf"] - g["rf"]).z).length())
	var lift := maxf(absf((r["lf"] as Vector3).y - (g["lf"] as Vector3).y), absf((r["rf"] as Vector3).y - (g["rf"] as Vector3).y))
	var knee := minf((r["lk"] as Vector3).y, (r["rk"] as Vector3).y) - minf((r["lf"] as Vector3).y, (r["rf"] as Vector3).y)
	var hd := ((r["headq"] as Quaternion) * (g["headq"] as Quaternion).inverse()).normalized()
	var face := rad_to_deg(2.0 * atan2(Vector3(hd.x, hd.y, hd.z).dot(Vector3.UP), hd.w))
	var side_ax := Vector3.UP.cross(away).normalized()
	var pitch := rad_to_deg(2.0 * atan2(Vector3(hd.x, hd.y, hd.z).dot(side_ax), hd.w))
	var glove_up := maxf((r["lh"] as Vector3).y - (g["lh"] as Vector3).y, (r["rh"] as Vector3).y - (g["rh"] as Vector3).y)
	var glove_over := maxf((r["lh"] as Vector3).y, (r["rh"] as Vector3).y) - (r["head"] as Vector3).y
	print("FEETPX %+.3f left %s right %s (picture px of the foot bones) | right foot now %s guard %s" % [off, str(_px(r["lf"]).round()), str(_px(r["rf"]).round()), str(r["rf"]), str(g["rf"])])
	print("FACE %+.3f hook turn (hips, moved to the head) %+.1f deg | face turn %+.1f deg | head pitch %+.1f deg" % [off, (hb[d] as HitBlend).dyn, wrapf(face, -180.0, 180.0), wrapf(pitch, -180.0, 180.0)])
	print("GLOVES %+.3f face turn %+.1f deg | gloves up %+.3f m | highest glove over the head bone %+.3f m" % [off, wrapf(face, -180.0, 180.0), glove_up, glove_over])
	print("RIG %+.3f head back %+.3f up %+.3f depth %+.3f m | lean %+.1f deg | shoulder turn %+.1f hip turn %+.1f deg | hips drop %.3f m | boot slide %.3f m lift %.3f m | knee over boot %.3f m | legs %s | node yaw %+.1f hips local %.1f deg" % [
		off, dh.dot(away), dh.y, dh.dot(perp), lean.call(r) - lean.call(g), sh_turn, hl_turn, (g["hips"] as Vector3).y - (r["hips"] as Vector3).y, slide, lift, knee, "CROSS" if cross_legs else "ok", wrapf(float(r["node"]) - float(g["node"]), -180.0, 180.0), rad_to_deg((g["hq"] as Quaternion).angle_to(r["hq"]))])
