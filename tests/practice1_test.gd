extends SceneTree
## PRACTICE1 (S604, owner: "would it be possible to have direct control like in action games" -> "Yes, brief it"): the
## practice room beside the game (TITLE > FREE PLAY). FIXED_FPS 30
## RED on main (the brief's contract): a scripted 8-direction walk around the mark on BOTH bodies (mh_boxer_11, the body the
## step takes were keyed on, and mh_boxer_03, the smaller one RINGMOVE1 caught sliding) reads the planted-ball slide of every
## step (RINGMOVE1's rule: a ball is planted when it has been within 1 cm of its lowest point for 3 frames in a row; a step's
## slide = the floor travel of its worse ball while planted; bar 12 mm a step), and the jab's key-to-contact (bar 0.30 s).
## Then the room itself: diagonals really step diagonally, a combo chains, a held key buffers ONE press, a step key cannot cut
## a punch, slip / duck / pull back play on their keys, the dummy reacts (head / body / rocks back on a run of hits, covers when
## told), his slow jab can be slipped, the follow lens turns and the ring lens comes on a key, the take panel plays any take on
## the boxer and the dummy at 0.1x and steps it frame by frame.
## Prints PRACTICE1 failures=N and quits 1 on a failure.
##   Godot --headless --audio-driver Dummy --fixed-fps 30 --path . --script res://tests/practice1_test.gd

const FreePlay := preload("res://scripts/freeplay/FreePlay.gd")
const BODIES := ["res://assets/models/metahuman/mh_boxer_11.glb", "res://assets/models/metahuman/mh_boxer_03.glb"]
const DIRS := [["fp_forward"], ["fp_forward", "fp_left"], ["fp_left"], ["fp_back", "fp_left"], ["fp_back"],
	["fp_back", "fp_right"], ["fp_right"], ["fp_forward", "fp_right"]]
const PLANT_M := 0.01
const BAR_M := 0.012
const JAB_BAR_S := 0.30

var failures := 0
var fp: Control
var rec: Array = []
var recording := false
var _skel: Skeleton3D
var _ids := {}
var _last := -1


func _fail(msg: String) -> void:
	failures += 1
	print("FAIL ", msg)


func _frames(n: int) -> void:
	for i in n:
		await process_frame


func _initialize() -> void:
	root.size = Vector2i(1920, 1080)
	for glb in BODIES:
		await _walk_body(glb)
	await _jab()
	await _room()
	print("PRACTICE1 failures=%d" % failures)
	quit(1 if failures > 0 else 0)


func _open(glb: String) -> void:
	if is_instance_valid(fp):
		fp.queue_free()
		await _frames(2)
	fp = FreePlay.open(root, {"glb": glb, "room": "practice"})
	fp.scripted = true
	await _frames(20)
	_skel = fp.ring.boxers[0]["skel"]
	_ids = {"lb": _bone("ball_l|LeftToes|LeftToeBase"), "rb": _bone("ball_r|RightToes|RightToeBase")}
	if not _skel.skeleton_updated.is_connected(_drawn):
		_skel.skeleton_updated.connect(_drawn)


func _bone(names: String) -> int:
	for n in names.split("|"):
		if _skel.find_bone(n) >= 0:
			return _skel.find_bone(n)
	return 0


func _drawn() -> void:
	if not recording or Engine.get_process_frames() == _last:
		return
	_last = Engine.get_process_frames()
	var b = fp.ring.boxer
	var x := _skel.global_transform
	rec.append({"take": b.take, "kind": str(b.take.get("kind", "")), "clip": str(b.take.get("clip", "")),
		"lb": x * _skel.get_bone_global_pose(_ids["lb"]).origin, "rb": x * _skel.get_bone_global_pose(_ids["rb"]).origin,
		"at": (fp.ring.boxers[0]["node"] as Node3D).global_position})


## 8 directions round the mark, each held about three steps, on one body.
func _walk_body(glb: String) -> void:
	await _open(glb)
	var b = fp.ring.boxer
	rec = []
	recording = true
	var diag_ok := 0
	for keys in DIRS:
		recording = false
		await _back_to_start()
		recording = true
		var p0: Vector3 = (fp.ring.boxers[0]["node"] as Node3D).global_position
		var yaw0: float = (fp.ring.boxers[0]["node"] as Node3D).rotation.y
		for k in keys:
			b.hold(k, true)
		await _frames(60)
		for k in keys:
			b.hold(k, false)
		await _frames(30)
		var d: Vector3 = (fp.ring.boxers[0]["node"] as Node3D).global_position - p0
		var fwd := Vector3(sin(yaw0), 0, cos(yaw0))
		var lft := Vector3(cos(yaw0), 0, -sin(yaw0))
		var along := d.dot(fwd)
		var side := d.dot(lft)
		print("WALK %s %s: %.2f m in, %.2f m to his left" % [glb.get_file(), "+".join(keys), along, side])
		if keys.size() == 2 and absf(along) > 0.08 and absf(side) > 0.08 and signf(along) == (1.0 if keys[0] == "fp_forward" else -1.0):
			diag_ok += 1
	recording = false
	if diag_ok < 4:
		_fail("%s: %d of 4 diagonals moved diagonally" % [glb.get_file(), diag_ok])
	var slides := _step_slides(rec)
	slides.sort()
	var n := slides.size()
	var over := slides.filter(func(s): return s > BAR_M).size()
	var med: float = slides[n / 2] if n > 0 else 0.0
	var p95: float = slides[int(0.95 * (n - 1))] if n > 0 else 0.0
	var worst: float = slides[n - 1] if n > 0 else 0.0
	print("SLIDE %s steps=%d median %.1f mm p95 %.1f mm worst %.1f mm, %d over 12 mm" % [glb.get_file(), n, med * 1000.0, p95 * 1000.0, worst * 1000.0, over])
	if n < 16:
		_fail("%s: only %d steps" % [glb.get_file(), n])
	if p95 > BAR_M or med > BAR_M * 0.5:
		_fail("%s slides: p95 %.1f mm, median %.1f mm (bar 12 a step, median 6)" % [glb.get_file(), p95 * 1000.0, med * 1000.0])


## Each direction from the same place: 1.7 m in front of the mark, the middle of the ring (no rope, no clamp in the run).
func _back_to_start() -> void:
	var b = fp.ring.boxer
	b.held = {}
	await _frames(25)
	var node: Node3D = fp.ring.boxers[0]["node"]
	var m: Vector3 = fp.ring.mark.global_position if fp.ring.get("mark") != null else fp.ring.bag.global_position
	b.wait()
	node.position = m + Vector3(0, 0, -1.7)
	b.face_bag(0.0)
	b._settle()
	b.wait()
	await _frames(10)


## RINGMOVE1's rule, per step take.
static func _step_slides(r: Array) -> Array:
	var low := {"lb": INF, "rb": INF}
	for f in r:
		for k in low:
			low[k] = minf(low[k], (f[k] as Vector3).y)
	var out: Array = []
	var i := 0
	while i < r.size():
		if r[i]["kind"] != "step":
			i += 1
			continue
		var j := i
		while j < r.size() and is_same(r[j]["take"], r[i]["take"]):
			j += 1
		var worst := 0.0
		for k in ["lb", "rb"]:
			var m := 0.0
			for f in range(maxi(i + 1, 3), j):
				var down := true
				for q in [f - 3, f - 2, f - 1, f]:
					down = down and (r[q][k] as Vector3).y - float(low[k]) < PLANT_M
				if down:
					var d: Vector3 = r[f][k] - r[f - 1][k]
					m += Vector2(d.x, d.z).length()
			worst = maxf(worst, m)
		out.append(worst)
		i = j
	return out


## J from the bounce: the time from the key to the take's contact frame.
func _jab() -> void:
	await _open(BODIES[0])
	var b = fp.ring.boxer
	await _frames(10)
	var t0: float = b.clock
	b.press("fp_jab")
	var hit := -1.0
	for i in 60:
		await process_frame
		if str(b.take.get("action", "")) == "fp_jab" and (fp.ring.boxers[0]["ap"] as AnimationPlayer).current_animation_position >= float(b.take.get("contact_s", 9.0)):
			hit = b.clock - t0
			break
	print("JAB key to contact %.3f s (bar %.2f)" % [hit, JAB_BAR_S])
	if hit < 0.0 or hit > JAB_BAR_S + 0.001:
		_fail("the jab takes %.2f s from the key to the contact" % hit)


## --- the room ---
func _room() -> void:
	await _open(BODIES[0])
	var ring = fp.ring
	if ring.get("dummy") == null:
		_fail("no dummy in the practice room")
		return
	var b = ring.boxer
	var d = ring.dummy
	for glb in BODIES:   # women never fight men: the dummy is the player's own sex
		print("ROOM %s spars %s" % [glb.get_file(), ring.DUMMY_BODY[ring.sex_of(glb)].get_file()])
	if ring.sex_of(BODIES[0]) != ring.sex_of(ring.dummy_glb): _fail("the dummy is not the player's sex")
	# where his jab lands on the dummy (as freeplay_test finds the bag's distance)
	var dist := await _landing_distance("fp_jab")
	print("ROOM jab lands from %.2f m" % dist)
	# a combination: jab, cross pressed in the jab, hook pressed in the cross
	await _stand(dist)
	var n0: int = b.thrown
	b.press("fp_jab")
	await _frames(4)
	b.press("fp_cross")
	var seen: Array = []
	for i in 150:
		await process_frame
		if str(b.take.get("action", "")) == "fp_cross" and seen.size() == 1:
			b.press("fp_lead_hook")
		# PRACTICE2: a punch may first take the step in its take needs (take.for names the punch it is for)
		var act := str(b.take.get("for", "")) if str(b.take.get("kind", "")) == "step" else str(b.take.get("action", ""))
		if act != "" and (seen.is_empty() or seen[-1] != act):
			seen.append(act)
	print("ROOM combo: ", seen, " thrown ", b.thrown - n0)
	if seen.slice(0, 3) != ["fp_jab", "fp_cross", "fp_lead_hook"]: _fail("jab-cross-hook did not chain: %s" % str(seen))
	# a held key repeating: one press kept, never a queue
	await _stand(dist)
	n0 = b.thrown
	for i in 6:
		b.press("fp_jab")
		await process_frame
	await _frames(90)
	print("ROOM six presses in six frames -> %d thrown" % (b.thrown - n0))
	if b.thrown - n0 != 2: _fail("a held key threw %d (one buffered press at most: 2)" % (b.thrown - n0))
	# a step key cannot cut a punch in its swing (nor the step in the punch took to reach him)
	await _stand(dist)
	b.press("fp_cross")
	b.hold("fp_forward", true)
	var cut := false
	while not bool(b.take.get("hit_done", false)):
		await process_frame
		if str(b.take.get("action", "")) != "fp_cross" and str(b.take.get("for", "")) != "fp_cross":
			cut = true
			break
	b.hold("fp_forward", false)
	print("ROOM step held in the cross: %s" % ("CUT" if cut else "the cross reached its contact"))
	if cut: _fail("a step key cut the cross")
	# defence keys
	for a in ["fp_slip_l", "fp_slip_r", "fp_duck", "fp_pull"]:
		await _stand(dist)
		b.press(a)
		await _frames(3)
		print("ROOM %s -> %s (%s)" % [a, str(b.take.get("clip", "")), str(b.take.get("kind", ""))])
		if str(b.take.get("kind", "")) != "dodge": _fail("%s played no defence" % a)
	# the dummy reacts: head, body, rocked by three (PRACTICE2: the body is the body modifier, not a key)
	await _stand(dist)
	var r0: int = d.reactions.size()
	for pr in [["fp_jab", false], ["fp_cross", false], ["fp_lead_hook", false], ["fp_jab", false], ["fp_lead_hook", true]]:
		await _stand(dist)
		b.press(str(pr[0]), bool(pr[1]))
		await _until_done(b)
		await _frames(6)
	print("ROOM dummy: head %d body %d rocked %d, reactions %s" % [d.head_hits, d.body_hits, d.rocks, str(d.reactions.slice(r0))])
	if d.reactions.size() - r0 < 3: _fail("the dummy reacted %d times" % (d.reactions.size() - r0))
	var r1: int = d.reactions.size()
	for i in 3:
		b.press(["fp_jab", "fp_cross", "fp_jab"][i])
		await _until_done(b)
	await _frames(4)
	if d.rocks < 1: _fail("three landed in a row did not rock him")
	# covering
	await _frames(40)
	d.set_switch("covers", true)
	await _frames(30)
	await _stand(dist)
	var bl0: int = d.blocks
	b.press("fp_jab")
	await _until_done(b)
	print("ROOM covering: blocked %d" % (d.blocks - bl0))
	if d.blocks - bl0 < 1: _fail("covering, he did not block")
	d.set_switch("covers", false)
	await _frames(40)
	await _his_jabs(d, b, dist, false)
	await _his_jabs(d, b, dist, true)
	# moving
	var dn: Node3D = ring.boxers[1]["node"]
	var p0 := dn.position
	d.set_switch("moves", true)
	await _frames(150)
	d.set_switch("moves", false)
	print("ROOM moving: he went %.2f m" % dn.position.distance_to(p0))
	if dn.position.distance_to(p0) < 0.1: _fail("the moving dummy did not move")
	await _lens(ring)
	await _panel(ring)
	if FileAccess.file_exists("E:/FightCamp/packs/cartwheel/wcb2/oh/animo_Overhand.res"):
		await _frames(30)
		await _stand(dist)
		b.press("fp_overhand")
		for i in 240:   # it may take its step in first (PRACTICE2)
			await process_frame
			if str(b.take.get("kind", "")) == "punch":
				break
		print("ROOM overhand -> %s" % str(b.take.get("clip", "")))
		if str(b.take.get("clip", "")) != "x_overhand": _fail("P did not throw the lifted overhand")
	else:
		print("ROOM overhand: SKIP (the lifted take is not on this PC)")


## His slow jab (F1): without a slip some land; slipping at his touch, he is slipped.
func _his_jabs(d, b, dist: float, slip: bool) -> void:
	var s0: int = d.slips
	var h0: int = fp.ring.hits_taken
	await _stand(dist)
	d.set_switch("jabs", true)
	var t := 0
	while t < 330:
		await process_frame
		t += 1
		var dk := str(d.boxer.take.get("kind", ""))
		if slip and dk == "punch" and str(b.take.get("kind", "")) != "dodge" and not bool(d.boxer.take.get("hit_done", false)):
			var left := float(d.boxer.take.get("contact_s", 0.0)) - (fp.ring.boxers[1]["ap"] as AnimationPlayer).current_animation_position
			if left < 0.40 / 0.6 * 0.6:
				b.press("fp_slip_l" if t % 2 == 0 else "fp_slip_r")
	d.set_switch("jabs", false)
	await _frames(40)
	print("ROOM his jabs (%s): thrown %d, slipped %d, landed on him %d" % ["slipping" if slip else "standing", d.his_jabs, d.slips - s0, fp.ring.hits_taken - h0])
	if slip and d.slips - s0 < 1: _fail("no jab of his was slipped")
	if not slip and fp.ring.hits_taken - h0 < 1: _fail("standing still, none of his jabs landed (the slip would prove nothing)")


func _lens(ring) -> void:
	# PRACTICE2 (S615): the room has the owner's TWO cameras now (A behind his fighter's shoulder, B the side-on follow
	# lens) and V switches between them; the old right-mouse drag and the ring lens are gone from the key.
	var cam: Camera3D = ring.camera
	ring.lens.mode = "B"
	await _frames(25)
	var p0 := cam.global_position
	var m: String = ring.lens.toggle()
	await _frames(25)
	print("ROOM V -> %s (%s), moved %.2f m" % [m, str(cam.get("shot_name")), cam.global_position.distance_to(p0)])
	if m != "A" or cam.global_position.distance_to(p0) < 0.3: _fail("V did not bring the shoulder camera")
	m = ring.lens.toggle()
	await _frames(15)
	if m != "B": _fail("V did not come back to the side lens (%s)" % m)
	ring.lens.mode = "A"


func _panel(ring) -> void:
	var p = fp.panel
	p.toggle()
	await _frames(2)
	var names: Array = p.names()
	var ext := names.filter(func(n): return str(n[1]) != "game").size()
	print("PANEL %d takes (%d from outside the repo)" % [names.size(), ext])
	if not p.visible or names.size() < 50: _fail("the takes panel lists %d takes" % names.size())
	if not p.pick("pro_right_cross"): _fail("the panel could not play a take")
	p.set_speed(0.1)
	await _frames(15)
	var ap: AnimationPlayer = ring.boxers[0]["ap"]
	print("PANEL ", p.info().replace("\n", " | "))
	if absf(ap.speed_scale - 0.1) > 0.001 or str(ap.current_animation) != "pro_right_cross": _fail("0.1x did not play")
	p.step(1)
	var t0 := ap.current_animation_position
	p.step(3)
	print("PANEL 3 frames on: %.3f -> %.3f s" % [t0, ap.current_animation_position])
	if absf(ap.current_animation_position - t0 - 0.1) > 0.004: _fail("a frame step is not 1/30 s")
	p.set_on("dummy")
	await _frames(3)
	if str((ring.boxers[1]["ap"] as AnimationPlayer).current_animation) != "pro_right_cross": _fail("the take did not play on the dummy")
	if ext > 0:
		var e: Array = names.filter(func(n): return str(n[1]) != "game")[0]
		p.set_on("both")
		print("PANEL outside take %s: %s" % [e[0], p.pick(str(e[0]))])
		if str((ring.boxers[1]["ap"] as AnimationPlayer).current_animation) != str(e[0]): _fail("an outside take did not play")
	p.toggle()
	await _frames(3)
	if str(ring.boxer.take.get("kind", "")) == "tool": _fail("closing the panel did not give him back")


func _until_done(b) -> void:
	# PRACTICE2: a punch may first take the step in its take needs (take.for); wait through it for the punch's own contact
	for i in 240:
		await process_frame
		var kind := str(b.take.get("kind", ""))
		if kind == "punch" and bool(b.take.get("hit_done", false)):
			return
		if kind not in ["punch", "step"]:
			return


## The player square to the dummy at `dist` m, both back in their bounce.
func _stand(dist: float) -> void:
	var ring = fp.ring
	var b = ring.boxer
	var dn: Node3D = ring.boxers[1]["node"]
	var node: Node3D = ring.boxers[0]["node"]
	ring.dummy.boxer._settle()
	ring.dummy.boxer.wait()
	var dir := Vector3(node.position.x - dn.position.x, 0, node.position.z - dn.position.z).normalized()
	if dir.length() < 0.5:
		dir = Vector3(0, 0, -1)
	b.held = {}
	b.buffered = ""
	b.wait()
	node.position = dn.position + dir * dist
	ring.dummy.target.follow()
	ring.player_mark.follow()
	b.face_bag(0.0)
	ring.dummy.boxer.face_bag(0.0)
	b._settle()
	b.wait()
	await _frames(3)


func _landing_distance(action: String) -> float:
	var b = fp.ring.boxer
	var dist := 1.2
	for attempt in 5:
		await _stand(dist)
		var n0: int = b.events.size()
		b.press(action)
		for i in 240:
			await process_frame
			if b.events.size() > n0:
				break
		var ev: Array = b.events[-1] if b.events.size() > n0 else []
		print("ROOM %s from %.2f m: %s" % [action, dist, str(ev)])
		await _frames(20)
		if not ev.is_empty() and str(ev[3]) != "missed":
			return dist
		dist = clampf(dist - maxf(float(ev[4]) - 0.03 if not ev.is_empty() else 0.1, 0.05), 0.6, 1.6)
	_fail("%s never lands on the dummy" % action)
	return dist
