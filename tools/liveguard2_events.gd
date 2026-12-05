extends "res://tools/liveguard_loops.gd"
## LIVEGUARD2 (S601, ops/research/TASK_LIVEGUARD2.md): the waiting men use their HANDS. Owner (5 Dec, Q-S294-400, on
## LIVEGUARD1's film at 5.6 s): "try to make the them do more random things with their hands instead of having them on the
## guard all the time this make them look like robots , they need move of the hands sto balnce themself etc".
## HAND EVENTS: short one-off moves (0.4-1.2 s) cut from whole TAKES we own (no layer over a held picture - THINKLIFE1-4's
## method failed), each STARTING and ENDING on the man's loop frame 0 (LoopBlend: held on the loop pose before the first
## picture, eased off it over the first EASE_IN of the event, eased back onto it over the last EASE_OUT), the boots held where
## the loop has them (PlantBoth). The page / .exe only CHOOSES which loop or event plays next (tools/liveguard2_mix.py).
## Bars from real film (docs/LIVEGUARD2_RESULT.md, tools/refhit_hands.py): a glove off the guard about 40 % of the waiting
## time (the lead hand mostly), a hand event about every 2-3 s a man.
##   probe=1 [clips=a,b]  (headless) every candidate take measured: per window 0.4-1.2 s the glove-off share, which hand,
##                        the start / end pose against the guard, shoulder turn, hips drop -> LG2_EVENT lines
##   loops_too=1          (with render_events=1) the RED test: LIVEGUARD1's loops rendered too, read the same way ->
##                        LG2_CHECK RED while no picture of any loop has a glove off the guard
## Every rendered picture is read AS DRAWN (Reader, after the blend, the pin and the plant; headless runs skip the
## modifiers) -> runs[run]["off"] in frames.json and an LG2_SHARE line a run.
##   render: ... --script res://tools/liveguard2_events.gd -- <out_dir> render_events=1 art=toon set=m south=blue layers=1
##           solo=1 px=1024 range=2 from=bounce|sway events=... [only=ev_paw,...]  -> ev_<key>_<from>_<k>.png, frames.json (+ LG_GATE / LIFE_PIN)
## A glove is OFF the guard when, against his own head in the same frame, the hand is OFF_DROP_M under the head bone (the
## glove under the chin line, at the chest) or OFF_OUT_M from it (a head width further out than the guard holds it). The
## bars are set from LIVEGUARD1's four loops as rendered (their pictures show both gloves at the face in every frame):
## hands 0.07-0.23 m under the head bone and 0.30-0.44 m from it (LG2_CHECK, docs/LIVEGUARD2_RESULT.md).

const OFF_DROP_M := 0.25   # the hand bone this far under the head bone: the glove under the chin (the guard loops: 0.07-0.23)
const OFF_OUT_M := 0.47    # the hand this far from the head bone: off the face (the guard loops hold it 0.30-0.44 m)
## A paw keeps the glove at head height and only reaches (render 3: the lead out 0.24 -> 0.45 m, under the 0.47 bar, while
## the picture shows the arm out). So a glove is also OFF when it is OFF_REACH_M further from the head than in the run's
## first picture (the loop frame it leaves from); the guard loops move a hand at most 0.14 m about its own place.
const OFF_REACH_M := 0.16
const EASE_IN := 0.25    # share of the event eased off the loop frame
const EASE_OUT := 0.35   # share eased back onto it
## event -> [take, window start s, length s, pictures, kind]. The windows are the probe's (docs/LIVEGUARD2_RESULT.md).
var EVENTS := {}
const KINDS_SEEN := ["paw", "drop", "shake", "tap", "roll", "balance", "feint"]
const EV_CANDIDATES := ["pro_idle_fidget_v1", "pro_idle_fidget_v2", "pro_idle_fidget_v3", "pro_idle_fidget_v4",
	"pro_idle_fidget_v5", "pro_idle_fidget_v7", "pro_idle_fidget_v8", "pro_idle_hurt_v1", "pro_idle_hurt_v2", "pro_idle_tired",
	"pro_idle_slighty_tired", "pro_idle_really_tired_v1", "pro_idle_really_tired_v2", "pro_idle_to_block", "ow_bounce_idle",
	"st_bounce", "st_bounce_guard", "mc_idle", "mc_fidget", "st_idle", "st_wait", "st_wait_g", "ow_side_lean", "pro_idle",
	"pro_left_jab_b", "pro_right_cross", "pro_body_shot"]


## last on the red man's skeleton: the bones as the picture draws them, after LoopBlend, the rig pin and PlantBoth (a
## read of get_bone_global_pose outside a modifier gives the animation's pose, before them)
class Reader extends SkeletonModifier3D:
	var ids: Array = []
	var got: Array = []

	func _process_modification() -> void:
		var skel := get_skeleton()
		if skel == null:
			return
		got = ids.map(func(b): return skel.get_bone_global_pose(int(b)).origin)


var readers: Array = []


func _run() -> void:
	if _arg("events", "") != "":   # events=key:clip@a+L/n:kind,...  (the probe's pick, without editing this file)
		for spec in _arg("events", "").split(","):
			var kv := spec.split(":")
			var c_at := kv[1].split("@")
			var a_l := c_at[1].split("+")
			var l_n := a_l[1].split("/")
			EVENTS[kv[0]] = [c_at[0], float(a_l[0]), float(l_n[0]), int(l_n[1]), kv[2] if kv.size() > 2 else ""]
	if _arg("mods", "0") == "1":   # the modifiers on the red man's skeleton, in order
		var sk: Skeleton3D = stage.boxers[0]["skel"]
		print("LG2_MODS %s" % ", ".join(PackedStringArray(sk.get_children().map(func(c): return "%s(%s)%s" % [c.name, c.get_class(), "" if not (c is SkeletonModifier3D) or (c as SkeletonModifier3D).active else " off"]))))
		quit(0)
		return
	if _arg("probe", "0") == "1":
		await _ev_probe()
		quit(0)
		return
	if _arg("render_events", "0") != "1":
		super._run()
		return
	_setup_layers()
	var rk: String = {3: "", 2: "_r2", 1: "_r1"}[RANGE_AT]
	var loop_any := 0.0
	if _arg("loops_too", "0") == "1":   # the RED test: LIVEGUARD1's loops rendered and read the same way
		for key in LOOPS_LG:
			if _want("lg_" + str(key)):
				await _lg_run(str(key), "lg_%s%s" % [key, rk])
				_share_of("lg_%s%s" % [key, rk])
				var f: Dictionary = runs.get("lg_%s%s" % [key, rk], {}).get("off", {})
				for side in f:
					for x in f[side]:
						loop_any = maxf(loop_any, float(x[0] or x[1]))
		print("LG2_CHECK LIVEGUARD1 loops: %s" % ("RED - no picture of any loop has a glove off the guard" if loop_any < 0.5 else "a glove is off in some picture"))
	var from := _arg("from", "bounce")
	for key in EVENTS:
		if _want("ev_" + str(key)):
			await _ev_run(str(key), from, "ev_%s_%s" % [key, from])
			_share_of("ev_%s_%s" % [key, from])
	_finish()


## the layer / solo viewports and the three modifiers a man, as liveguard_loops._run sets them (without its loop renders)
func _setup_layers() -> void:
	RANGE_AT = int(_arg("range", "2"))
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
		var b = LifeRig.new()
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
		var pb := PlantBoth.new()
		pb.name = "PlantBoth"
		pb.hips = b.hips
		pb.legs = b.legs
		skel.add_child(pb)
		plants.append(pb)
	for i in 2:
		var rd := Reader.new()
		rd.name = "LG2Reader"
		var sk: Skeleton3D = stage.boxers[i]["skel"]
		rd.ids = EV_BONES.map(func(n): return sk.find_bone(str(n)))
		sk.add_child(rd)
		readers.append(rd)


## one event from the loop's frame 0 back to it: the loop pose captured as liveguard_loops._lg_run captures it, then the
## event take played from (a - PRE_S) so the player's join from the guard is over before the first picture; LoopBlend holds
## the loop pose at the first picture and brings it back at the end; both boots held where the loop frame has them.
func _ev_run(key: String, from: String, name: String) -> void:
	var E: Array = EVENTS[key]
	var clip := str(E[0])
	var L: Array = LOOPS_LG[from]
	var lclip := str(L[0])
	if not _has(0, clip) or not _has(1, clip) or not _has(0, lclip):
		return
	var a := float(E[1])
	var span := float(E[2])
	var n := int(E[3])
	var times: Array = []
	for k in n:
		times.append(snappedf(PRE_S + span * k / float(n), 0.001))
	# GuardHold (scripts/fight3d/v2/GuardHold.gd, S531) holds BOTH wrists at the face on every take Player2 plays as a
	# "fidget", and the free one on a punch or a "feint": that hold is why the waiting men look like robots (LIVEGUARD1's
	# loops and render 1 of this round: both gloves at the face in every picture, even on the arms-wide fidget v4). The event
	# is played under the hold its kind wants (render tool only, nothing installed): a paw or a feint as a "feint" (the rear
	# hand stays at the face, as on film), every other event as "guard" (no hold: the take's own hands). The loop frame it
	# starts and ends on is the held one (LoopBlend captured it after the hold).
	var hold := "feint" if str(E[4]) in ["paw", "feint", "leadlow", "leadflick"] else "guard"
	# ev: the event take (played under its hold); the loop frame's capture plays under the loop's own "fidget" hold, also
	# when the loop is the same take as the event (sway = fidget v8: the first sway render captured its frame under the
	# event's hold and joined 21 px off)
	var play_from := func(c: String, at: float, ev: bool) -> Array:
		_life_off()
		for lb in blends:
			lb.w = 0.0
		for pb in plants:
			pb.on = false
		await _home_guard(float(RANGE_LG[RANGE_AT]), 0)
		await _pin_on([0.012, false, false, 0.0])
		return [[0.0, func() -> void:
			for i in 2:
				stage.v2._play(i, c, maxf(at - PRE_S, 0.0), hold if ev else "fidget", false)]]
	# 1. the loop's frame 0 (the take at PRE_S), captured once
	for lb in blends:
		lb.src = {}
	for pb in plants:
		pb.spots = []
	await _solo_at(func() -> Array: return await play_from.call(lclip, float(L[1]), false), func(_t: float) -> void: pass, PRE_S)
	for lb in blends:
		lb.capture = true
	for pb in plants:
		pb.grab = true
	_unfreeze()
	await process_frame
	await process_frame
	_freeze(0)
	_freeze(1)
	# 2. the event: on the loop pose at u = 0, eased off it, the take's own hands, eased back onto it at u = 1
	var each := func(t: float) -> void:
		var u := (t - PRE_S) / span
		var w := 1.0 if u <= 0.0 else maxf(1.0 - smoothstep(0.0, EASE_IN, u), smoothstep(1.0 - EASE_OUT, 1.0, u))
		for lb in blends:
			lb.w = w
		for pb in plants:
			pb.on = not pb.spots.is_empty()
	await _solo(name, clip, times, func() -> Array: return await play_from.call(clip, a, true), each)
	_pin_gate(name, 0.012)
	runs[name]["loop"] = span
	runs[name]["window"] = [a, span]
	runs[name]["kind"] = "hand_event"
	runs[name]["event"] = str(E[4])
	runs[name]["from_loop"] = from
	runs[name]["hold"] = hold
	_save()
	print("LG2_RUN %s = %s from %.2f s, %.2f s, %d pictures, from and back to %s frame 0" % [name, clip, a, span, n, from])


## [head, left hand, right hand, hips, left foot, right foot, left / right upper arm, left / right upper leg] in the node's space
const EV_BONES := ["Head", "LeftHand", "RightHand", "Hips", "LeftFoot", "RightFoot", "LeftUpperArm", "RightUpperArm", "LeftUpperLeg", "RightUpperLeg"]


func _off(p: Array, _g: Array, hand: int) -> bool:
	var h: Vector3 = p[hand]
	var head: Vector3 = p[0]
	return head.y - h.y > OFF_DROP_M or h.distance_to(head) > OFF_OUT_M


func _seq_of(clip: String, t0: float, t1: float) -> Array:
	var skel: Skeleton3D = stage.boxers[0]["skel"]
	var ap: AnimationPlayer = stage.boxers[0]["ap"]
	var ids: Array = EV_BONES.map(func(n): return skel.find_bone(str(n)))
	await _home_guard()
	ap.play(clip, 0.0, 1.0)
	ap.speed_scale = 0.0
	var seq: Array = []
	var t := t0
	while t <= t1 + 0.0001:
		ap.seek(t, true)
		await process_frame
		seq.append(_probe_read(skel, ids))
		t += 1.0 / 30.0
	return seq


func _guard_pose() -> Array:
	var skel: Skeleton3D = stage.boxers[0]["skel"]
	await _home_guard()
	return _probe_read(skel, EV_BONES.map(func(n): return skel.find_bone(str(n))))


## shares of frames: lead (left) off, rear (right) off, any off
func _shares(seq: Array, g: Array) -> Array:
	var l := 0
	var r := 0
	var an := 0
	for p in seq:
		var a := _off(p, g, 1)
		var b := _off(p, g, 2)
		l += int(a)
		r += int(b)
		an += int(a or b)
	var n := maxf(seq.size(), 1)
	return [l / n, r / n, an / n]


## per picture, both men, the bones as drawn (Reader): saved into frames.json as runs[run]["off"] = [[lead, rear] per
## picture] per man, so the film tool can measure the mix's share of time a glove is off the guard
var reads := {}


func _frame(name: String, who: Array = [0, 1]) -> bool:
	var ok: bool = await super._frame(name, who)
	var each: Array = []
	for i in 2:
		var inv := _node(i).global_transform.affine_inverse()
		var sk: Skeleton3D = stage.boxers[i]["skel"]
		var got: Array = readers[i].got
		each.append(got.map(func(o): return inv * (sk.global_transform * (o as Vector3))))
	reads[name] = each
	return ok


## after a run: its pictures' glove flags into frames.json and one LG2_SHARE line
func _share_of(run: String) -> void:
	if not runs.has(run):
		return
	var flags := [[], []]
	var first: Array = reads.get(str(runs[run]["files"][0]).trim_suffix(".png"), [])
	for f in runs[run]["files"]:
		var r: Array = reads.get(str(f).trim_suffix(".png"), [])
		for i in 2:
			if r.size() == 2 and (r[i] as Array).size() == EV_BONES.size():
				var hf := [false, false]
				for h in [1, 2]:
					var reach := 0.0
					if first.size() == 2:
						reach = (r[i][h] as Vector3).distance_to(r[i][0]) - (first[i][h] as Vector3).distance_to(first[i][0])
					hf[h - 1] = _off(r[i], [], h) or reach > OFF_REACH_M
				flags[i].append([int(hf[0]), int(hf[1])])
	runs[run]["off"] = {"red": flags[0], "blue": flags[1]}
	if _arg("dbg", "0") == "1":
		for f in runs[run]["files"]:
			var r: Array = reads.get(str(f).trim_suffix(".png"), [])
			if r.size() == 2:
				print("LG2_DBG %s %s" % [f, " | ".join(PackedStringArray([0, 1].map(func(i): return "%s L %.2f/%.2f R %.2f/%.2f" % [["red", "blue"][i],
					(r[i][0] as Vector3).y - (r[i][1] as Vector3).y, (r[i][1] as Vector3).distance_to(r[i][0]),
					(r[i][0] as Vector3).y - (r[i][2] as Vector3).y, (r[i][2] as Vector3).distance_to(r[i][0])])))])
	_body_gate(run)
	var line := "LG2_SHARE %s:" % run
	for i in 2:
		var n := maxf(flags[i].size(), 1)
		var l: float = flags[i].reduce(func(acc, x): return acc + int(x[0]), 0) / n
		var rr: float = flags[i].reduce(func(acc, x): return acc + int(x[1]), 0) / n
		var an: float = flags[i].reduce(func(acc, x): return acc + int(x[0] or x[1]), 0) / n
		line += " %s lead %.0f%% rear %.0f%% any %.0f%% (%d pictures);" % [["red", "blue"][i], 100 * l, 100 * rr, 100 * an, flags[i].size()]
	print(line)
	_save()


## LG2_GATE <run>: per man, against the run's first picture (the loop frame): the most the shoulders turn (bar 15 deg),
## the most the hips drop (bar 0.08 m), and whether the legs cross (the feet's order along his stance line flips)
func _body_gate(run: String) -> void:
	var fails: Array = []
	var line := "LG2_GATE %s:" % run
	for i in 2:
		var R: Array = []
		for f in runs[run]["files"]:
			var r: Array = reads.get(str(f).trim_suffix(".png"), [])
			if r.size() == 2 and (r[i] as Array).size() == EV_BONES.size():
				R.append(r[i])
		if R.is_empty():
			continue
		var p0: Array = R[0]
		var sh0 := _yaw((p0[7] as Vector3) - (p0[6] as Vector3))
		var ft0: Vector3 = (p0[4] as Vector3) - (p0[5] as Vector3)
		var turn := 0.0
		var drop := 0.0
		var cross := false
		for p in R:
			turn = maxf(turn, absf(wrapf(_yaw((p[7] as Vector3) - (p[6] as Vector3)) - sh0, -180.0, 180.0)))
			drop = maxf(drop, (p0[3] as Vector3).y - (p[3] as Vector3).y)
			var fv: Vector3 = (p[4] as Vector3) - (p[5] as Vector3)
			if Vector2(fv.x, fv.z).dot(Vector2(ft0.x, ft0.z)) < 0.25 * Vector2(ft0.x, ft0.z).length_squared():
				cross = true
		var who: String = ["red", "blue"][i]
		line += " %s turn %.1f deg, hips drop %.3f m, legs crossed %s;" % [who, turn, drop, "YES" if cross else "no"]
		if turn > 15.0 or drop > 0.08 or cross:
			fails.append(who)
	print(line + (" FAIL %s" % str(fails) if not fails.is_empty() else " PASS"))
	runs[run]["body_gate"] = "PASS" if fails.is_empty() else "FAIL"


## every candidate: the take measured at 30 fps, then the best event windows (0.4-1.2 s): a glove off the guard inside,
## both ends near the guard pose (the ease to the loop frame is short), shoulders and hips facing, hips up
func _ev_probe() -> void:
	var ap: AnimationPlayer = stage.boxers[0]["ap"]
	var names: Array = []
	for an in ap.get_animation_list():
		var s := str(an).to_lower()
		for w in ["idle", "fidget", "taunt", "shake", "stretch", "feint", "paw", "look", "wait", "guard", "bounce", "breath", "shrug", "tap", "roll"]:
			if s.contains(w):
				names.append(str(an))
				break
	print("LG2_TAKES %d hand-ish takes on the boxer: %s" % [names.size(), ", ".join(PackedStringArray(names))])
	var g: Array = await _guard_pose()
	var sh_g := _yaw((g[7] as Vector3) - (g[6] as Vector3))
	if _arg("list", "") != "":
		print("LG2_LIST %s" % ", ".join(PackedStringArray(Array(ap.get_animation_list()).filter(func(a): return str(a).contains(_arg("list", ""))))))
	var list: Array = Array(_arg("clips", "").split(",")) if _arg("clips", "") != "" else EV_CANDIDATES
	for clip in list:
		if not ap.has_animation(str(clip)):
			print("LG2_EVENT %s none" % clip)
			continue
		var len := ap.get_animation(str(clip)).length
		var seq: Array = await _seq_of(str(clip), 0.0, len)
		var nf := seq.size()
		var tops: Array = []
		for ln in range(12, 37, 3):
			for s in range(0, nf - ln, 2):
				var e := s + ln
				var near0 := 0.0
				for j in 3:
					near0 = maxf(near0, maxf(((seq[s][j] as Vector3) - (g[j] as Vector3)).length(), ((seq[e][j] as Vector3) - (g[j] as Vector3)).length()))
				var offl := 0
				var offr := 0
				var turn := 0.0
				var drop := 0.0
				var reach := 0.0
				for k in range(s, e + 1):
					offl += int(_off(seq[k], g, 1))
					offr += int(_off(seq[k], g, 2))
					turn = maxf(turn, absf(wrapf(_yaw((seq[k][7] as Vector3) - (seq[k][6] as Vector3)) - sh_g, -180.0, 180.0)))
					drop = maxf(drop, (g[3] as Vector3).y - (seq[k][3] as Vector3).y)
					reach = maxf(reach, maxf(((seq[k][1] as Vector3) - (g[1] as Vector3)).length(), ((seq[k][2] as Vector3) - (g[2] as Vector3)).length()))
				var share := float(maxi(offl, offr)) / float(ln + 1)
				if turn > 15.0 or drop > 0.08 or share < 0.25:
					continue
				var cost := near0 - 0.3 * minf(share, 0.7) + 0.05 * absf(ln / 30.0 - 0.8)
				tops.append([cost, s / 30.0, ln / 30.0, near0, float(offl) / (ln + 1), float(offr) / (ln + 1), turn, drop, reach])
		tops.sort_custom(func(x, y): return float(x[0]) < float(y[0]))
		var shown := 0
		var seen_a: Array = []
		for row in tops:
			if shown >= 3:
				break
			var near := false
			for sa in seen_a:
				if absf(float(sa) - float(row[1])) < 0.3:
					near = true
			if near:
				continue
			seen_a.append(row[1])
			shown += 1
			print("LG2_EVENT %-24s a=%.2f L=%.2f | ends from guard %.3f m | off lead %3.0f%% rear %3.0f%% | turn %4.1f deg | hips drop %.3f | glove reach %.2f m" % [
				clip, row[1], row[2], row[3], 100 * row[4], 100 * row[5], row[6], row[7], row[8]])
		if shown == 0:
			print("LG2_EVENT %-24s len %.2f: no window passes (turn <= 15, hips drop <= 0.08, a glove off >= 25%%)" % [clip, len])
