extends SceneTree
## PRACTICE2 (S615): the practice room he can actually play. FIXED_FPS 30
## RED on main: the room throws every punch where he stands (the uppercut lands at no distance at all), the move keys are
## read from the CAMERA (turn the camera 90 deg and W no longer closes the gap), there is one lens, and the punches sit on
## seven letter keys.
##   REACH   every punch row lands on the dummy from the nearest and the farthest distance the room measured for it, and
##           misses beyond the step in (each row's own band, measured at room open - never typed)
##   MOVE    forward held 1 s closes the gap, back opens it, left / right 2 s keep the gap while the bearing turns, each
##           with the camera turned 90 deg (main's camera-relative keys fail it)
##   STOP    forward held at the closest distance: no step, no jitter over 2 cm
##   CAMERA  A: both men in frame 100% of a 60 s script, the lens never inside a man or beyond the ropes, no swing over
##           120 deg/s; B: both men head to feet in frame
##   SLIDE   the feet under practice1_test's bar while the new movement runs
##   KEYS    every row of the one key table is on the on-screen card
## Prints PRACTICE2 failures=N and quits 1 on a failure.
##   Godot --headless --audio-driver Dummy --fixed-fps 30 --path . --script res://tests/practice2_test.gd

const FreePlay := preload("res://scripts/freeplay/FreePlay.gd")
const K := preload("res://scripts/freeplay/FreeKeys.gd")
const FreeLens := preload("res://scripts/freeplay/FreeLens.gd")
const BODIES := ["res://assets/models/metahuman/mh_boxer_11.glb", "res://assets/models/metahuman/mh_boxer_03.glb"]
const MISS_PAST_M := 0.25      # beyond a row's farthest landing distance: no take lands from there
const SLIDE_BAR_M := 0.012     # practice1_test's bar, a step
const PLANT_M := 0.01          # RINGMOVE1's rule: a ball is planted when it is within this of its lowest, 3 frames running
const KEEP_MM := 0.02          # the STOP bar: movement at the closest distance
## PRACTICE2b (the owner: "CAMERA A HIDES THE OPPONENT"): the OCCLUSION ruler lives in
## scripts/freeplay/FreeOcclude.gd - the player's own body projected as screen circles, and the opponent's head, chest
## and hips clear of them in at least this much of the script.
const OCC_BAR := 0.05
const OCC := preload("res://scripts/freeplay/FreeOcclude.gd")

var failures := 0
var fp: Control
var rows: Array = []
var names: Dictionary = {}
var steps := 0             # step takes seen since the last _reset (the walk chains them while a key is held)
var last_take: Variant = null
var _sil_ids: Array = []   # [bone id, radius m] of the player's own body, for the occlusion ruler (built per room)


func _fail(msg: String) -> void:
	failures += 1
	print("FAIL ", msg)


func _frames(n: int) -> void:
	for i in n:
		await process_frame


func _initialize() -> void:
	root.size = Vector2i(1920, 1080)
	DirAccess.remove_absolute("user://practice2_test_room.cfg")   # the room opens on A every run, whatever he left saved
	var ks: GDScript = load("res://scripts/freeplay/FreeKeys.gd")
	var consts: Dictionary = ks.get_script_constant_map()
	rows = (consts.get("PUNCH_ROWS", []) as Array).duplicate()
	names = (consts.get("PUNCH_NAMES", {}) as Dictionary).duplicate()
	await _open(BODIES[0])
	fp.scripted = false   # the keys are driven through the REAL actions (Input.action_press) from here on
	await _reach()
	await _move()
	await _stop()
	await _cameras()
	await _slide()
	await _keys()
	print("PRACTICE2 failures=%d" % failures)
	quit(1 if failures > 0 else 0)


func _open(glb: String) -> void:
	if is_instance_valid(fp):
		fp.queue_free()
		await _frames(2)
	fp = FreePlay.open(root, {"glb": glb, "room": "practice"})
	fp.scripted = true
	_sil_ids = []          # a new body: the occlusion ruler's own bones are read again
	await _frames(20)      # THE ROOM BUILDS ON ITS FIRST FRAMES - the ring (and its lens) is only there after this. Pinning
	# the lens before it existed silently pinned nothing and the room opened on whatever camera was saved (S615b).
	# PIN THE LENS: the room opens on the camera the owner last used, so a test that reads the keys has to say which lens it
	# is reading them on. A is the room's own first-time lens; the settings file is the test's own, never his.
	fp.ring.lens.settings_path = "user://practice2_test_room.cfg"
	fp.ring.lens.mode = "A"
	fp.ring.lens.turn = 0.0


## --- REACH ---
## Every punch row (a hand + a type, to the head and to the body) lands on the dummy from the nearest and the farthest
## distance the room measured for that row, and misses beyond the step in. main's room measures nothing: red.
func _reach() -> void:
	if rows.is_empty():
		_fail("the punch table (FreeKeys.PUNCH_ROWS) is missing: main's room has no measured reach at all")
		return
	if not fp.ring.has_method("reach_of"):
		_fail("the room measures no punch reach (main: a punch is thrown where he stands and the uppercut lands nowhere)")
		return
	for row in rows:
		var action := str(row[0])
		var body := bool(row[1])
		var clip := K.clip(action, body)
		var name := "%s/%s" % [str(names.get(action, action)), "body" if body else "head"]
		if clip == "" or not fp.ring.boxer.has(clip):
			print("REACH %-22s GAP - no take yet (the card names it)" % name)
			continue
		var band: Array = fp.ring.reach_of(action, body)
		if band.is_empty():
			_fail("%s: the room measured no landing distance" % name)
			continue
		var near := float(band[0])
		var far := float(band[1])
		var at_near := await _throw(action, body, near)
		var at_far := await _throw(action, body, far)
		var beyond := await _throw(action, body, far + MISS_PAST_M)
		print("REACH %-22s from %.2f %s, from %.2f %s, from %.2f %s" % [name, near, at_near, far, at_far, far + MISS_PAST_M, beyond])
		if at_near != "landed":
			_fail("%s does not land from its nearest distance %.2f m (%s)" % [name, near, at_near])
		if at_far != "landed":
			_fail("%s does not land from its farthest distance %.2f m (%s)" % [name, far, at_far])
		if beyond == "landed":
			_fail("%s still lands %.2f m past its farthest distance (the step in has no limit)" % [name, MISS_PAST_M])


## --- MOVE ---
## ONE ARM PER LENS (S615b: "the keys follow the picture").
## CAMERA A (behind the shoulder, locked on the opponent): forward closes the gap, back opens it, left / right circle him at
## the same gap - whatever the camera shows. Every one of them is driven through the REAL keys (Input.action_press),
## because the bug this rules out lives in the room's key reading. CONTROL arm: the same run with the lens forced a quarter
## round every frame (a lens on the pair's line cannot change what a key means).
## CAMERA B (side-on): the keys are read from the SCREEN (CAMPAD1's own reading, FreePlay.steps_for) - W walks him away
## from the camera, S toward it, A / D across the picture - and that must hold from ANY turn of the lens, which is the
## owner's S609 complaint ("when i press w it goes left"). The lens is really turned (lens.turn) for this arm.
func _move() -> void:
	var d0 := await _reset(1.60)
	await _hold(["fp_forward"], 1.0, false)
	var d1 := _gap()
	print("MOVE forward held 1 s: %.2f -> %.2f m (%+.2f), %d steps" % [d0, d1, d1 - d0, steps])
	if d0 - d1 < 0.15:
		_fail("forward held 1 s closed only %.2f m of the gap" % (d0 - d1))
	d0 = await _reset(0.90)
	await _hold(["fp_back"], 1.0, false)
	d1 = _gap()
	print("MOVE back held 1 s: %.2f -> %.2f m (%+.2f)" % [d0, d1, d1 - d0])
	if d1 - d0 < 0.15:
		_fail("back held 1 s opened only %.2f m" % (d1 - d0))
	# the circle is measured from the closest the room allows + 0.14 m: a fighting distance, where the correction step a
	# drifting circle takes still has room above the closest distance. Two gears, as the reference game has them: flat-footed
	# (the plain keys) and loose (SHIFT). The GAP ruler is read in both gears and both directions; the 30 deg ruler is the
	# LOOSE gear's - the captured side steps are long takes (0.6 s each), so the flat-footed gear turns him 44 deg left but
	# only 20 deg right in the same two seconds, and is printed beside it. CONTROL arm: the same run with the lens forced a
	# quarter round every frame (main's camera-relative keys step the wrong way there and the gap does not move).
	var near: float = fp.ring.mark.keep_m + 0.14
	for keys in [["fp_left"], ["fp_right"]]:
		for mode in [["flat-footed", false], ["loose", true]]:
			for turned in [false, true]:
				d0 = await _reset(near)
				var a0 := _bearing()
				var hold: Array = keys + (["fp_quick"] if bool(mode[1]) else [])
				await _hold(hold, 2.0, turned)
				d1 = _gap()
				var deg := rad_to_deg(absf(angle_difference(a0, _bearing())))
				print("MOVE %s %s 2 s (camera %s): gap %.2f -> %.2f m (%+.2f), bearing turned %.0f deg, %d steps" % [
					str(keys[0]), str(mode[0]), "turned 90 deg" if turned else "as it stands", d0, d1, d1 - d0, deg, steps])
				if absf(d1 - d0) > 0.15:
					_fail("%s %s changed the gap by %.2f m (bar 0.15)" % [str(keys[0]), str(mode[0]), d1 - d0])
				if bool(mode[1]) and deg < 30.0:
					_fail("%s loose turned the bearing %.0f deg (bar 30)" % [str(keys[0]), deg])
	await _move_side_on()


## --- MOVE, camera B ---
## The side-on lens: each move key must take him where the PICTURE says, from both turns of the lens. The travel is read in
## the camera's own frame AS IT STOOD WHEN THE KEY WENT DOWN (that is the picture the player steers by) - x = screen right,
## y = away from the camera - and the lens is given a second to ease into the mode and the turn before anything is measured
## (the follow lens eases with 0.45 s / 0.9 s constants, so measuring straight after a switch reads a moving camera).
func _move_side_on() -> void:
	var want := {"fp_forward": Vector2(0.0, 1.0), "fp_back": Vector2(0.0, -1.0),
		"fp_left": Vector2(-1.0, 0.0), "fp_right": Vector2(1.0, 0.0)}
	fp.ring.lens.mode = "B"
	var ok := 0
	var cases := 0
	var closes := 0
	for turn in [0.0, PI * 0.5]:
		fp.ring.lens.turn = turn
		await _reset(1.30)
		await _frames(45)              # the lens eases into this mode and turn before a key is read through it
		for a in want:
			await _reset(1.30)
			await _frames(12)
			var basis: Basis = (fp.ring.camera as Camera3D).global_transform.basis
			var p0 := _pos()
			var d0 := _gap()
			await _hold([str(a)], 1.0, false)
			var d := _pos() - p0
			var v := _cam_frame_of(basis, d)
			var to_him := _cam_frame_of(basis, _to_him())
			cases += 1
			var dot := v.normalized().dot(want[a]) if v.length() > 0.05 else 0.0
			print("MOVE B %-11s lens %3d deg: screen (%+.2f, %+.2f) m = %.2f of the picture, gap %+.2f m, %d steps" % [
				str(a), roundi(rad_to_deg(turn)), v.x, v.y, dot, _gap() - d0, steps])
			if dot < 0.7:
				_fail("camera B: %s went (%+.2f, %+.2f) m but the picture says %s (%s)" % [
					str(a), v.x, v.y, str(want[a]), "and he barely moved" if v.length() <= 0.05 else "%.2f of the picture" % dot])
			else:
				ok += 1
			# the key that points at HIS side of the screen closes the gap (the owner's rule), its opposite opens it. Only
			# read when the key clearly points across the screen rather than along it (|dot| > 0.5): a key that walks him
			# across the picture also drifts a few centimetres along it, which is the step's own travel, not a contradiction.
			var across := to_him.dot(want[a])
			if absf(across) > 0.5 and absf(_gap() - d0) > 0.08:
				if across > 0.0 and _gap() > d0:
					_fail("camera B: %s points at his side of the screen but opened the gap by %.2f m" % [str(a), _gap() - d0])
				elif across < 0.0 and _gap() < d0:
					_fail("camera B: %s points away from his side but closed the gap by %.2f m" % [str(a), _gap() - d0])
				else:
					closes += 1
	print("MOVE B side-on: %d of %d key-and-lens cases follow the picture; %d gap cases agree with it" % [ok, cases, closes])
	fp.ring.lens.turn = 0.0
	fp.ring.lens.mode = "A"


## The travel of a displacement in a camera's own frame: x = screen right, y = away from the camera.
func _cam_frame_of(basis: Basis, d: Vector3) -> Vector2:
	var right := Vector3(basis.x.x, 0.0, basis.x.z).normalized()
	var away := Vector3(-basis.z.x, 0.0, -basis.z.z).normalized()
	return Vector2(d.dot(right), d.dot(away))


## The step keys the room is holding right now (V must re-read them the moment the lens changes).
func _held_steps() -> Array:
	var out: Array = []
	for a in K.STEP_KEYS:
		if bool(fp.ring.boxer.held.get(a, false)):
			out.append(a)
	return out


## The direction from the player to the man he faces (flat, unit).
func _to_him() -> Vector3:
	var a: Node3D = fp.ring.boxers[0]["node"]
	var c: Node3D = fp.ring.boxers[1]["node"]
	return Vector3(c.position.x - a.position.x, 0.0, c.position.z - a.position.z).normalized()


## A real key event (press and release), the way the room reads V.
func _press_key(code: Key) -> void:
	var e := InputEventKey.new()
	e.physical_keycode = code
	e.pressed = true
	Input.parse_input_event(e)
	await process_frame
	e = InputEventKey.new()
	e.physical_keycode = code
	e.pressed = false
	Input.parse_input_event(e)
	await process_frame


## --- STOP ---
## Held forward into the closest distance the room allows: the walk stops and he stands still. The ruler is read on the
## FEET (the planted balls, practice1_test's own rule: a ball on the floor that moves is a step) and on the frame-to-frame
## body jitter; the wait's own weight shift (st_wait_f sways the hips 2.5 cm foot to foot by design, WALK6) is reported.
func _stop() -> void:
	var b = fp.ring.boxer
	await _reset(1.60)
	Input.action_press("fp_forward")
	await _frames(150)          # walk in 5 s: the refusal at the closest distance stops him well before this
	var t := 0.0
	while str(b.take.get("kind", "")) == "step" and t < 2.0:
		await process_frame
		t += 1.0 / 30.0
	var mem := {}
	var p0 := _pos()
	var foot0: Array = _balls(mem)
	var walked := 0
	var jitter := 0.0
	var foot_mm := 0.0
	var sway := 0.0
	var last := p0
	for i in 60:
		await process_frame
		_seen()
		walked = steps
		var p := _pos()
		jitter = maxf(jitter, Vector2(p.x - last.x, p.z - last.z).length())
		sway = maxf(sway, Vector2(p.x - p0.x, p.z - p0.z).length())
		last = p
		var now: Array = _balls(mem)
		for j in 2:
			if (now[j] as Vector3).y < 0.022 and (foot0[j] as Vector3).y < 0.022:
				foot_mm = maxf(foot_mm, Vector2(now[j].x - foot0[j].x, now[j].z - foot0[j].z).length())
	Input.action_release("fp_forward")
	await _frames(2)
	print("STOP forward held at the closest distance %.2f m: %d steps, a planted foot moved %.1f mm, body jitter %.1f mm a frame, body sway %.0f mm in 2 s" % [
		_gap(), walked, foot_mm * 1000.0, jitter * 1000.0, sway * 1000.0])
	if walked > 0:
		_fail("held forward at the closest distance he still took %d steps" % walked)
	if foot_mm > KEEP_MM:
		_fail("held forward at the closest distance a planted foot moved %.0f mm (bar %.0f)" % [foot_mm * 1000.0, KEEP_MM * 1000.0])


## The two toe-ball positions in the world (practice1_test reads the same bones).
func _balls(mem: Dictionary) -> Array:
	if mem.is_empty() or not mem.has("ids"):
		var skel: Skeleton3D = fp.ring.boxers[0]["skel"]
		var ids: Array = []
		for n in ["ball_l|LeftToes|LeftToeBase", "ball_r|RightToes|RightToeBase"]:
			var id := -1
			for s in n.split("|"):
				if skel.find_bone(s) >= 0:
					id = skel.find_bone(s)
					break
			ids.append(id)
		mem["ids"] = ids
	var skel2: Skeleton3D = fp.ring.boxers[0]["skel"]
	var out: Array = []
	for i in mem["ids"]:
		out.append(skel2.global_transform * skel2.get_bone_global_pose(int(i)).origin)
	return out


## --- CAMERA ---
## A "behind the shoulder": both men in frame for 100% of a 60 s script, the lens never inside a man or beyond the ropes,
## no swing over 120 deg/s. B "side-on": both men head to feet in frame. The script drives the room's real keys (walk in,
## circle both ways, back out, throw) so the lens is asked to follow everything the room can do.
func _cameras() -> void:
	if not fp.ring.lens.has_method("save_choice"):
		_fail("the room has ONE lens and no A/B switch (main: a follow lens turned by the right mouse button)")
		return
	fp.scripted = true                     # _play_frame drives the room's own steps (see its comment), so the room must not
	for m in ["A", "B"]:                   # read the keys over the top of them

		fp.ring.lens.mode = m
		await _reset(1.30)
		var frames := 0
		var not_framed := 0
		var in_man := 0
		var out_ropes := 0
		var swing := 0.0
		var prev := Vector3.ZERO
		var worst_gap := 99.0
		var hands := ""
		var knee_out := 0
		var hidden_frames := 0
		var missed := {}               # which of the five points left the picture, and how often
		var hid_n := [0, 0, 0]         # his head, chest, hips hidden
		for i in 1800:                     # 60 s
			_play_frame(i)
			await process_frame
			var cam: Camera3D = fp.ring.camera
			var dir := -cam.global_transform.basis.z
			if prev != Vector3.ZERO:
				swing = maxf(swing, rad_to_deg(prev.angle_to(dir)) * 30.0)
			prev = dir
			frames += 1
			var p := cam.global_position
			if absf(p.x) > 2.56 or absf(p.z) > 2.56:
				out_ropes += 1
			for j in 2:
				var node: Node3D = fp.ring.boxers[j]["node"]
				var g := Vector2(p.x - node.global_position.x, p.z - node.global_position.z).length()
				worst_gap = minf(worst_gap, g)
				if g < 0.4:
					in_man += 1
			# both men in frame: the man he faces whole (head and feet), his own fighter head, chest and HIPS. ROUND 2: the
			# gate's lowest point on his own body is the HIPS, not the knee (the owner allowed it: "keep the player from the
			# knees up (drop that gate to from the hips up if you must, and say so)") - the close over-the-shoulder lens that
			# finally keeps the opponent clear cuts him at the thigh. His knee is still counted and printed beside it.
			var ok := _framed(_bone(1, "Head"), cam) and _framed(_foot(1), cam) and _framed(_bone(0, "Head"), cam) \
					and _framed(_bone(0, "spine_04|Spine2|spine_05"), cam) and _framed(_hip(0), cam)
			if not ok:
				not_framed += 1
				for q in [["him head", _bone(1, "Head")], ["him foot", _foot(1)], ["you head", _bone(0, "Head")], ["you chest", _bone(0, "spine_04|Spine2|spine_05")], ["you hips", _hip(0)]]:
					if not _framed(q[1], cam):
						missed[q[0]] = int(missed.get(q[0], 0)) + 1
				if OS.get_cmdline_user_args().has("miss") and not_framed % 12 == 1:
					var pa: Vector3 = (fp.ring.boxers[0]["node"] as Node3D).position
					var pb: Vector3 = (fp.ring.boxers[1]["node"] as Node3D).position
					print("CAMMISS %s %.1f s gap %.2f you (%.2f %.2f) him (%.2f %.2f) lens (%.2f %.2f) fov %.0f %s" % [m, i / 30.0, _gap(), pa.x, pa.z, pb.x, pb.z, p.x, p.z, cam.fov,
						" ".join([["hh", _bone(1, "Head")], ["hf", _foot(1)], ["yh", _bone(0, "Head")], ["yc", _bone(0, "spine_04|Spine2|spine_05")], ["yp", _hip(0)]].filter(func(q): return not _framed(q[1], cam)).map(func(q): return q[0]))])
				if hands == "":
					hands = "first miss at %.1f s (lens %.2f %.2f %.2f)" % [i / 30.0, p.x, p.y, p.z]
			if not _framed(_knee(0), cam):
				knee_out += 1
			# OCCLUSION (round 2): is the man he is fighting behind his own body?
			var sil := _sil(cam)
			var hid := false
			for k in OCC.OPP_POINTS.size():
				if _hidden(_bone(1, str(OCC.OPP_POINTS[k])), sil, cam):
					hid_n[k] += 1
					hid = true
			if hid:
				hidden_frames += 1
		var clear := 100.0 * float(frames - hidden_frames) / maxf(float(frames), 1.0)
		print("CAMERA %s 60 s: %d frames, not framed %d (his hips are the gate; his knee out %d), lens inside a man %d, outside the ropes %d, worst swing %.0f deg/s, nearest a man %.2f m%s" % [
			m, frames, not_framed, knee_out, in_man, out_ropes, swing, worst_gap, ("  " + hands + "  " + str(missed)) if hands != "" else ""])
		print("CAMERA %s OCCLUSION: the man he faces is behind his own body in %d of %d frames (%.1f%% clear; head %d, chest %d, hips %d)" % [
			m, hidden_frames, frames, clear, hid_n[0], hid_n[1], hid_n[2]])
		if clear < 100.0 * (1.0 - OCC_BAR):
			_fail("camera %s hides the man he is fighting in %d of %d frames (%.0f%% clear, bar 95%%): head %d, chest %d, hips %d" % [
				m, hidden_frames, frames, clear, hid_n[0], hid_n[1], hid_n[2]])
		if not_framed > 0:
			_fail("camera %s left a man out of frame on %d of %d frames" % [m, not_framed, frames])
		if in_man > 0:
			_fail("camera %s stood inside a man on %d frames" % [m, in_man])
		if out_ropes > 0:
			_fail("camera %s left the ropes on %d frames" % [m, out_ropes])
		if swing > 120.0:
			_fail("camera %s swung %.0f deg/s (bar 120)" % [m, swing])
	# V switches at any time and the room remembers the lens he used last
	fp.scripted = false                    # V, and the V re-read below, go through the real keys
	fp.ring.lens.mode = "A"
	var m1: String = fp.ring.lens.toggle()
	var m2: String = fp.ring.lens.toggle()
	fp.ring.lens.mode = "B"
	fp.ring.lens.save_choice()
	var fresh: FreeLens = load("res://scripts/freeplay/FreeLens.gd").new()
	fresh.settings_path = fp.ring.lens.settings_path
	fresh.load_choice()
	print("CAMERA V: %s -> %s -> %s, saved as %s, a fresh room opens on %s" % ["A", m1, m2, "B", fresh.mode])
	if m1 != "B" or m2 != "A":
		_fail("V did not switch A <-> B (%s, %s)" % [m1, m2])
	if fresh.mode != "B":
		_fail("the room did not open on the camera he used last (%s)" % fresh.mode)
	fp.ring.lens.mode = "B"
	await _v_reread()


## V RE-READS THE HELD KEYS AT ONCE (S615b, the owner's rule): W held on camera A walks him at the opponent; the same W, held
## across a V, must from the next step walk him the way camera B's picture says (away from the camera) - and he must not move
## on the frame of the switch itself (the lens may ease, the man may not jump).
func _v_reread() -> void:
	fp.ring.lens.turn = 0.0
	fp.ring.lens.mode = "A"
	await _reset(1.30)
	Input.action_press("fp_forward")
	await _frames(10)
	var basis_a: Basis = (fp.ring.camera as Camera3D).global_transform.basis
	var g0 := _gap()
	var p0 := _pos()
	await _frames(20)
	var on_a := _cam_frame_of(basis_a, _pos() - p0)
	var on_a_gap := _gap() - g0
	await _press_key(KEY_V)                     # the lens is B from here, W is still held
	var at_switch := _pos()
	await _frames(1)
	var jump := (_pos() - at_switch).length()
	await _frames(44)                           # let the new lens settle (it eases)
	var basis_b: Basis = (fp.ring.camera as Camera3D).global_transform.basis
	var p1 := _pos()
	await _frames(20)
	var on_b := _cam_frame_of(basis_b, _pos() - p1)
	Input.action_release("fp_forward")
	await _frames(2)
	var mode: String = fp.ring.lens.mode
	var d := on_b.normalized()
	var dot := d.dot(Vector2(0.0, 1.0)) if on_b.length() > 0.05 else 0.0
	var on_b_gap := _gap() - g0 - on_a_gap
	print("CAMERA V RE-READ: W on A closed %.2f m (picture %+.2f, %+.2f); across the V the lens is %s and W goes %+.2f %+.2f = %.2f of the picture (gap %+.2f m), he moved %.3f m on the switch frame" % [
		on_a_gap, on_a.x, on_a.y, mode, on_b.x, on_b.y, dot, on_b_gap, jump])
	if mode != "B":
		_fail("V did not switch the lens while a key was held (%s)" % mode)
	if on_a_gap > -0.15:      # one second of the forward key on camera A takes 0.24-0.58 m off the gap (measured); on B the
		# same key walks him ACROSS the picture, so the gap barely moves - that is what this arm tells apart
		_fail("W on camera A did not walk him at the opponent (gap %+.2f m, picture %+.2f, %+.2f)" % [on_a_gap, on_a.x, on_a.y])
	if on_b.length() < 0.05 or dot < 0.7:
		_fail("W held across a V did not follow camera B's picture (it went %+.2f, %+.2f = %.2f of away-of-camera)" % [on_b.x, on_b.y, dot])
	if jump > 0.10:
		_fail("he jumped %.3f m on the frame of the V (the lens may ease, the man may not jump)" % jump)


## A 60 s script at 30 fps: walk in, circle left, circle right, back out, walk in and throw. It drives the room's OWN steps
## (boxer.hold, with the room scripted) rather than the keys, so camera A and camera B are asked the same question: with the
## keys following the picture a screen-relative hold walks a man across the ring to the ropes, and a script that parks two
## men at a rope would be measuring the lens's clamp, not the lens. The key reading itself is MOVE's job (and it is measured
## there, through the real keys).
func _play_frame(i: int) -> void:
	var want: Array = []
	if i < 240:
		want = ["fp_forward"]
	elif i < 420:
		want = ["fp_left"]
	elif i < 600:
		want = ["fp_right"]
	elif i < 720:
		want = ["fp_back"]
	elif i < 900:
		want = ["fp_forward", "fp_left"]
	elif i < 1080:
		want = ["fp_forward", "fp_right"]
	elif i < 1300:
		want = ["fp_left"]
	elif i < 1500:
		want = ["fp_back"]
	else:
		want = ["fp_forward"]
	for a in ["fp_forward", "fp_back", "fp_left", "fp_right"]:
		fp.ring.boxer.hold(a, want.has(a))
	if i % 90 == 60:
		fp.ring.boxer.press(["fp_jab", "fp_cross", "fp_lead_hook", "fp_uppercut"][(i / 90) % 4])


func _bone(j: int, names: String) -> Vector3:
	var skel: Skeleton3D = fp.ring.boxers[j]["skel"]
	var id := -1
	for n in names.split("|"):
		if skel.find_bone(n) >= 0:
			id = skel.find_bone(n)
			break
	if id < 0:
		return (fp.ring.boxers[j]["node"] as Node3D).global_position + Vector3.UP * 1.35
	return skel.global_transform * skel.get_bone_global_pose(id).origin


func _foot(j: int) -> Vector3:
	return (fp.ring.boxers[j]["node"] as Node3D).global_position + Vector3.UP * 0.03


## The hips of a man: the lowest point of the player the round-2 framing gate asks for (round 1 asked for the knee; the
## close over-the-shoulder lens cuts him at the thigh, and the owner allowed the gate to drop - see CAMERA A - ROUND 2).
func _hip(j: int) -> Vector3:
	var skel: Skeleton3D = fp.ring.boxers[j]["skel"]
	var id := OCC.bone(skel, "Hips|hips|pelvis")
	if id < 0:
		return (fp.ring.boxers[j]["node"] as Node3D).global_position + Vector3.UP * 1.0
	return skel.global_transform * skel.get_bone_global_pose(id).origin


## A point at knee height on a man (counted and printed, no longer a gate).
func _knee(j: int) -> Vector3:
	return (fp.ring.boxers[j]["node"] as Node3D).global_position + Vector3.UP * 0.45


## The player's own body as screen circles, and is a point of the opponent behind it: the shared OCCLUSION ruler
## (scripts/freeplay/FreeOcclude.gd - the same code the round-2 sweep probe measured with).
func _sil(cam: Camera3D) -> Array:
	var skel: Skeleton3D = fp.ring.boxers[0]["skel"]
	if _sil_ids.is_empty():
		_sil_ids = OCC.ids(skel)
	return OCC.silhouette(skel, cam, _sil_ids)


func _hidden(world: Vector3, sil: Array, cam: Camera3D) -> bool:
	return OCC.hidden(world, sil, cam)


## Is a world point inside the lens's picture?
func _framed(world: Vector3, cam: Camera3D) -> bool:
	if cam.is_position_behind(world):
		return false
	var p := cam.unproject_position(world)
	var s := Vector2(cam.get_viewport().get_visible_rect().size)
	return p.x >= 0.0 and p.x <= s.x and p.y >= 0.0 and p.y <= s.y


## --- SLIDE ---
## RINGMOVE1's rule (practice1_test's own bar, 12 mm a step and 6 mm the median) over the steps the movement and the new
## step in make: a ball is planted when it has been within 1 cm of its lowest point for 3 frames in a row, and a step's
## slide is the floor travel of its worse ball while planted. JUDGED are the walk the room's own step keys take (forward /
## back, the two directions a held key walks him) and the step in a punch takes (Part 1). MEASURED and named are the two
## sets the bar was never written for and that this part does not change: the QUICK (loose) gear (the captured takes at
## FreeBoxer.QUICK_SPEED 1.25, unchanged from main - the same numbers come out of free play, which has no practice-room
## code at all) and every step taken with a SIDE key held, where the room turns him as he circles and, with both balls down,
## FreeFeet.pivot turns about his body and not about a ball (so the ball he stands on sweeps a few millimetres an arc).
func _slide() -> void:
	fp.ring.lens.mode = "A"          # the walk this ruler judges is camera A's (opponent-relative, as it has always been)
	fp.ring.lens.turn = 0.0
	var mem := {}
	var judged: Array = []
	var named := {"loose": [], "circle": []}
	var b = fp.ring.boxer
	for run in [["fp_forward"], ["fp_back"], ["fp_left"], ["fp_right"], [], ["fp_quick", "fp_forward"], ["fp_quick", "fp_left"], ["fp_quick", "fp_right"]]:
		await _reset(1.30)
		var rec: Array = []
		if run.is_empty():
			b.press("fp_jab")      # a punch and its own step in (Part 1)
		else:
			for k in run:
				Input.action_press(str(k))
		for i in 80:      # 2.7 s a run: long enough for three or four steps, short enough that he never reaches the ropes
			await process_frame
			rec.append({"kind": str(b.take.get("kind", "")), "take": b.take, "clip": str(b.take.get("clip", "")), "b": _balls(mem)})
		for k in run:
			Input.action_release(str(k))
		await _frames(20)
		var run_slides := _step_slides(rec)
		print("SLIDE run %s: %s mm" % ["+".join(run) if not run.is_empty() else "punch", " ".join(run_slides.map(func(s): return "%.0f" % (s * 1000.0)))])
		if run.has("fp_quick"):
			named["loose"].append_array(run_slides)
		elif run.has("fp_left") or run.has("fp_right"):
			named["circle"].append_array(run_slides)
		else:
			judged.append_array(run_slides)
	judged.sort()
	var n := judged.size()
	var med: float = judged[n / 2] if n > 0 else 0.0
	var p95: float = judged[int(0.95 * (n - 1))] if n > 0 else 0.0
	var worst: float = judged[n - 1] if n > 0 else 0.0
	print("SLIDE judged (the walk and the punch step in): steps=%d median %.1f mm p95 %.1f mm worst %.1f mm, %d over %.0f mm" % [
		n, med * 1000.0, p95 * 1000.0, worst * 1000.0, judged.filter(func(s): return s > SLIDE_BAR_M).size(), SLIDE_BAR_M * 1000.0])
	for k in named:
		var v: Array = named[k]
		var vw := 0.0
		for s in v:
			vw = maxf(vw, s)
		print("SLIDE %s (measured, not judged): steps=%d worst %.1f mm over %.0f mm: %d" % [
			k, v.size(), vw * 1000.0, SLIDE_BAR_M * 1000.0, v.filter(func(s): return s > SLIDE_BAR_M).size()])
	if n < 6:
		_fail("only %d steps of the walk to judge the slide by" % n)
	if p95 > SLIDE_BAR_M or med > SLIDE_BAR_M * 0.5:
		_fail("the walk slides: p95 %.1f mm, median %.1f mm (bar 12 a step, median 6)" % [p95 * 1000.0, med * 1000.0])


## RINGMOVE1's rule, per step take (practice1_test._step_slides): a ball is planted when it has been within 1 cm of its
## lowest point for 3 frames in a row, and the step's slide is the floor travel of its worse ball while planted. The lowest
## point is read from the STEP'S OWN frames (a take's foot height is the take's own - the quick gear does not stand as low
## as the walk, and a floor read from another take would call a lifted foot planted).
func _step_slides(r: Array) -> Array:
	var low := [INF, INF]
	for f in r:
		for i in 2:
			low[i] = minf(low[i], (f["b"][i] as Vector3).y)
	var out: Array = []
	var i := 0
	while i < r.size():
		if str(r[i]["kind"]) != "step":
			i += 1
			continue
		var j := i
		while j < r.size() and is_same(r[j]["take"], r[i]["take"]):
			j += 1
		var own := [INF, INF]
		for f in r.slice(i, j):
			for k in 2:
				own[k] = minf(own[k], (f["b"][k] as Vector3).y)
		var worst := 0.0
		if str(r[i]["clip"]).begins_with("mv_"):   # PRACTICE3: one take is many steps - each time a foot is down is one
			for k in 2:
				var m := 0.0
				var on := false
				for f in range(maxi(i + 1, 3), j):
					var d: Vector3 = r[f]["b"][k] - r[f - 1]["b"][k]
					if range(f - 3, f + 1).all(func(q): return (r[q]["b"][k] as Vector3).y - own[k] < PLANT_M):
						m += Vector2(d.x, d.z).length()
						on = true
					elif on:
						out.append(m)
						m = 0.0
						on = false
				if on:
					out.append(m)
			i = j
			continue
		for k in 2:
			var m := 0.0
			for f in range(maxi(i + 1, 3), j):
				var down := true
				for q in [f - 3, f - 2, f - 1, f]:
					down = down and (r[q]["b"][k] as Vector3).y - own[k] < PLANT_M
				if down:
					var d: Vector3 = r[f]["b"][k] - r[f - 1]["b"][k]
					m += Vector2(d.x, d.z).length()
			worst = maxf(worst, m)
		out.append(worst)
		i = j
	return out


## --- KEYS ---
## The brief's keys are ONE table that also draws the on-screen card: every row of the table is on the card, every action
## the table names is in the input map, the gaps are named on the card, and the old letter keys are gone. Then the mouse
## hands are driven as REAL input through the room (E and Q held, then a click) - the card says what he throws, and he
## throws it.
func _keys() -> void:
	if not (load("res://scripts/freeplay/FreeKeys.gd").get_script_constant_map() as Dictionary).has("TABLE"):
		_fail("there is no one key table (main: seven letter keys and a two-column card)")
		return
	var text: String = fp.hud.card_text()
	var shown := 0
	for row in K.card_rows():
		var all := true
		for c in 3:
			if not text.contains(str(row[c])):
				all = false
				_fail("the card does not show the table's row [%s]" % str(row[c]))
		if all:
			shown += 1
	var gaps_named := 0
	for g in K.GAPS:
		if text.contains(str(g)):
			gaps_named += 1
		else:
			_fail("the card does not name the gap: %s" % str(g))
	# THE CARD STATES THE KEY RULE, ONE LINE A LENS (S615b), and the lens he is on is marked
	var lens_lines := 0
	for m in K.LENS_KEYS:
		var line := str(K.LENS_KEYS[m])
		if not text.contains(line):
			_fail("the card does not say what the keys do on camera %s: %s" % [str(m), line])
		else:
			lens_lines += 1
	for m in ["A", "B"]:
		var tag: Label = fp.hud.find_child("LensTag" + m, true, false) as Label
		if tag == null:
			_fail("the card has no CAMERA %s line" % m)
		elif m == str(fp.ring.lens.mode) and not (tag as Label).text.begins_with("->"):
			_fail("the card does not mark the lens he is on (CAMERA %s)" % m)
	print("KEYS card rows %d of %d shown, gaps named %d of %d, lens lines %d of %d (CAMERA %s marked)" % [
		shown, K.TABLE.size(), gaps_named, K.GAPS.size(), lens_lines, K.LENS_KEYS.size(), str(fp.ring.lens.mode)])
	if shown < K.TABLE.size():
		_fail("%d of the table's rows are not on the card" % (K.TABLE.size() - shown))
	for row in K.TABLE:
		for a in row[3]:
			if not InputMap.has_action(a):
				_fail("the table's row [%s] names %s, which is not in the input map" % [str(row[0]), a])
	# the old letter keys: no punch and no defence has a key of its own any more
	for a in K.PUNCHES.keys() + K.PRESS_KEYS:
		if a == "fp_overhand":
			continue          # F is the brief's own key for the overhand (the table's row)
		for e in InputMap.action_get_events(a):
			if e is InputEventKey:
				_fail("%s still answers to %s" % [a, OS.get_keycode_string((e as InputEventKey).physical_keycode)])
	# the mouse hands, as real input events through the room: LEFT = jab, E + LEFT = lead hook, Q + RIGHT = rear uppercut,
	# RIGHT = cross (the card's own rows). CTRL + a punch is the body shot.
	var b = fp.ring.boxer
	var want: Array = [["KEYS left hand, jab", "", "l", "fp_jab", false], ["KEYS E + left, lead hook", "fp_hook_mod", "l", "fp_lead_hook", false],
		["KEYS Q + right, rear uppercut", "fp_upper_mod", "r", "fp_uppercut", false],
		["KEYS CTRL + right, cross to the body", K.BODY_MOD, "r", "fp_cross", true]]
	for w in want:
		await _reset(1.30)
		if str(w[1]) != "":
			Input.action_press(str(w[1]))
			await _frames(2)
		var ev := InputEventMouseButton.new()
		ev.button_index = MOUSE_BUTTON_LEFT if str(w[2]) == "l" else MOUSE_BUTTON_RIGHT
		ev.pressed = true
		Input.parse_input_event(ev)
		await _frames(1)
		ev = InputEventMouseButton.new()
		ev.button_index = MOUSE_BUTTON_LEFT if str(w[2]) == "l" else MOUSE_BUTTON_RIGHT
		ev.pressed = false
		Input.parse_input_event(ev)
		var act := ""
		for i in 30:
			await process_frame
			if str(b.take.get("kind", "")) == "punch":
				act = str(b.take.get("action", ""))
				break
		var to_body := str(b.take.get("kind", "")) == "punch" and bool(b.take.get("body", false))
		if str(w[1]) != "":
			Input.action_release(str(w[1]))
		print("%s -> %s%s" % [str(w[0]), act, " (body)" if to_body else ""])
		if act != str(w[3]):
			_fail("%s threw %s, not %s" % [str(w[0]), act, str(w[3])])
		if to_body != bool(w[4]):
			_fail("%s went %s" % [str(w[0]), "to the body" if to_body else "to the head"])
		await _frames(40)


## One punch thrown from `dist` (it may take its step in first): its own outcome event ("landed" / "missed" / "blocked").
func _throw(action: String, body: bool, dist: float) -> String:
	await _stand(dist)
	var b = fp.ring.boxer
	var n0: int = b.events.size()
	b.press(action, body)
	var ev := await _event(b, n0)
	return "none" if ev.is_empty() else str(ev[3])


## The next punch outcome (a punch behind a step in is waited for).
func _event(b, n0: int) -> Array:
	for i in 240:
		await process_frame
		if b.events.size() > n0:
			return b.events[-1]
	return []


## The player square to the dummy at `dist`, both of them back in their bounce.
func _stand(dist: float) -> void:
	var ring = fp.ring
	var b = ring.boxer
	var d = ring.dummy
	var node: Node3D = ring.boxers[0]["node"]
	var dn: Node3D = ring.boxers[1]["node"]
	d.boxer.held = {}
	d.boxer.buffered = ""
	d.boxer._settle()
	dn.position = ring.PRACTICE_AT[1]
	d.boxer.wait()
	d.target.follow()
	b.held = {}
	b.buffered = ""
	b._settle()
	node.position = dn.position + Vector3(0.0, 0.0, -dist)
	ring.player_mark.follow()
	b.face_bag(0.0)
	d.boxer.face_bag(0.0)
	b.wait()
	await _frames(3)


func _gap() -> float:
	var a: Node3D = fp.ring.boxers[0]["node"]
	var c: Node3D = fp.ring.boxers[1]["node"]
	return Vector2(a.position.x - c.position.x, a.position.z - c.position.z).length()


func _pos() -> Vector3:
	return (fp.ring.boxers[0]["node"] as Node3D).global_position


## Where the dummy stands seen from the player: the bearing a circle turns.
func _bearing() -> float:
	var a: Node3D = fp.ring.boxers[0]["node"]
	var c: Node3D = fp.ring.boxers[1]["node"]
	return atan2(a.position.x - c.position.x, a.position.z - c.position.z)


## The pair back in their places `dist` apart, every key and action let go.
func _reset(dist: float) -> float:
	for a in K.STEP_KEYS + ["fp_quick", "fp_guard"]:
		Input.action_release(a)
	await _stand(dist)
	await _frames(3)
	steps = 0
	return _gap()


## Hold the REAL actions for `secs` (Input.action_press: the room's own key reading runs, which is where the bug lives).
## `turn_cam` forces the lens a quarter round every frame, right after the room read the keys - the control arm: with main's
## camera-relative keys W then walks him sideways and the gap does not close.
func _hold(keys: Array, secs: float, turn_cam: bool) -> void:
	for k in keys:
		Input.action_press(str(k))
	var t := 0.0
	while t < secs:
		await process_frame
		if turn_cam:
			var cam: Camera3D = fp.ring.camera
			cam.global_transform.basis = Basis(Vector3.UP, PI * 0.5) * cam.global_transform.basis
		_seen()
		t += 1.0 / 30.0
	for k in keys:
		Input.action_release(str(k))
	await _frames(2)


## One more step take started (the take dictionary is replaced on every take: a chained step is a step).
func _seen() -> void:
	var tk = fp.ring.boxer.take
	if str(tk.get("kind", "")) == "step" and not is_same(tk, last_take):
		steps += 1
	last_take = tk
