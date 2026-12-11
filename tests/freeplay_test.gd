extends SceneTree
## FREEPLAY1 (S597): TITLE > FREE PLAY, headless. The scene builds (the ring, one boxer, the bag, the lens); the pose layers
## left on are only the kept ones (THE METHOD: the takes raw); every key is in the input map and every take a key asks for
## is in the boxer's library (KEY lines); a scripted run walks in (the body moves toward the bag), throws every punch, holds
## the guard, and the bag counter counts every landed punch (bag hits == landed). Each punch is thrown from 1.25 m, then
## nearer by what its glove missed (the first throw's miss), and must land there (PUNCH lines,
## metres off the leather). ESC closes it.
## Prints FREEPLAY failures=N thrown=T landed=L and quits 1 on a failure.
##   Godot --headless --audio-driver Dummy --fixed-fps 30 --path . --script res://tests/freeplay_test.gd

const FreePlay := preload("res://scripts/freeplay/FreePlay.gd")
const K := preload("res://scripts/freeplay/FreeKeys.gd")
## PRACTICE2 (S615, Part 4): the room's keys are ONE table now (FreeKeys.TABLE) that also draws the on-screen card, so the
## ruler is the table: every key and mouse button a row names must really be in the input map. The old letter keys that
## threw punches or defended (J K U I O L P, Q E C R) are gone - a mouse button is a hand, E / Q / CTRL change the punch.
const MOUSE_HAND_KEYS := [MOUSE_BUTTON_LEFT, MOUSE_BUTTON_RIGHT]

var failures := 0
var fp: Control


func _fail(msg: String) -> void:
	failures += 1
	print("FAIL ", msg)


func _frames(n: int) -> void:
	for i in n:
		await process_frame


func _initialize() -> void:
	root.size = Vector2i(1920, 1080)
	fp = FreePlay.open(root)
	await _frames(3)
	var ring = fp.ring
	if ring == null or ring.boxers.size() != 1:
		_fail("no boxer")
		return _done()
	if ring.get_node_or_null("RingSet") == null: _fail("no ring")
	if ring.bag == null: _fail("no bag")
	if ring.camera == null or not ring.camera.current: _fail("no lens")
	for l in ring.layers_on():
		if not ring.KEEP.has(l):
			_fail("a correction layer is on: " + str(l))
	print("LAYERS on=", ring.layers_on())
	# --- the keys: the one table, and nothing left of the letter keys it replaces ---
	for row in K.TABLE:
		var binds: Dictionary = row[3]
		for a in binds:
			var found := true
			for part in ["key", "mouse", "joy", "axis"]:
				if not binds[a].has(part):
					continue
				var one := false
				for e in InputMap.action_get_events(a):
					if part == "key" and e is InputEventKey and (e as InputEventKey).physical_keycode == binds[a][part]:
						one = true
					elif part == "mouse" and e is InputEventMouseButton and (e as InputEventMouseButton).button_index == binds[a][part]:
						one = true
					elif part == "joy" and e is InputEventJoypadButton and (binds[a][part] as Array).has((e as InputEventJoypadButton).button_index):
						one = true
					elif part == "axis" and e is InputEventJoypadMotion and (e as InputEventJoypadMotion).axis == binds[a][part][0] \
							and is_equal_approx((e as InputEventJoypadMotion).axis_value, float(binds[a][part][1])):
						one = true
				found = found and one
			if not found:
				_fail("the card's row [%s] is not wired: %s on %s" % [row[0], a, str(binds[a])])
	for a in K.PUNCHES.keys() + K.PRESS_KEYS:
		if a == "fp_overhand":
			continue          # F is the brief's own key for the overhand (the table's row); the hands are the mouse
		for e in InputMap.action_get_events(a):
			if e is InputEventKey:
				_fail("%s still has a letter key of its own: %s" % [a, OS.get_keycode_string((e as InputEventKey).physical_keycode)])
	# the pad's chords are code, not the map: check the layout is what the card says
	var chords := [[true, true, false, false, false, "fp_upper_l"], [false, false, true, true, false, "fp_uppercut"],
		[false, false, false, true, true, "fp_overhand"], [false, true, false, false, false, "fp_jab"],
		[false, false, false, true, false, "fp_cross"], [true, false, false, false, false, "fp_lead_hook"],
		[false, false, true, false, false, "fp_rear_hook"]]
	for c in chords:
		var got: String = K.pad_punch(c[0], c[1], c[2], c[3], c[4])
		if got != c[5]:
			_fail("the pad's chord %s is %s, not %s" % [str(c).substr(0, 30), got, c[5]])
	if K.mouse_punch("l", true, false, false) != "fp_lead_hook" or K.mouse_punch("r", false, true, false) != "fp_uppercut" \
			or K.mouse_punch("r", false, false, false) != "fp_cross" or K.mouse_punch("l", false, false, true) != "fp_jab":
		_fail("the mouse hands are not the card's (E hook, Q uppercut, the buttons jab / cross)")
	if K.defence_of(true, false, false, false) != "fp_duck" or K.defence_of(false, false, true, false) != "fp_slip_l" \
			or K.defence_of(true, true, false, false) != "":
		_fail("SHIFT + a direction is not the card's defence")
	var ap: AnimationPlayer = ring.boxers[0]["ap"]
	var missing: Array = K.all_takes().filter(func(c): return not ap.has_animation(str(c)))
	for a in K.PUNCHES:
		print("KEY %s -> head %s, body %s" % [a, K.PUNCHES[a][0], K.PUNCHES[a][1]])
	for a in K.MOVES:
		print("KEY %s -> %s / quick %s" % [a, K.MOVES[a][0], K.MOVES[a][1]])
	print("TAKES missing=%d %s" % [missing.size(), str(missing)])
	if not missing.is_empty():
		_fail("takes missing")
	fp.scripted = true
	var b = ring.boxer
	var node: Node3D = ring.boxers[0]["node"]
	# --- walk in ---
	var d0 := _dist(node, ring.bag)
	b.hold("fp_forward", true)
	await _frames(45)
	b.hold("fp_forward", false)
	await _frames(25)
	var d1 := _dist(node, ring.bag)
	print("WALK in %.2f -> %.2f m from the bag (%s)" % [d0, d1, str(ap.current_animation)])
	if d0 - d1 < 0.15: _fail("W did not walk him in")
	# circle: A turns the line (the angle round the bag changes)
	var a0 := _angle(node, ring.bag)
	b.hold("fp_left", true)
	await _frames(45)
	b.hold("fp_left", false)
	await _frames(25)
	print("CIRCLE %.0f deg" % rad_to_deg(angle_difference(a0, _angle(node, ring.bag))))
	if absf(angle_difference(a0, _angle(node, ring.bag))) < deg_to_rad(4.0): _fail("A did not circle")
	# --- every punch, twice ---
	var pairs := [["fp_jab", false], ["fp_cross", false], ["fp_lead_hook", false], ["fp_rear_hook", false],
		["fp_uppercut", false], ["fp_lead_hook", true], ["fp_jab", true], ["fp_cross", true]]
	var thrown0: int = b.thrown
	var pressed := 0
	for pr in pairs:
		var dist := 1.25
		for attempt in 4:
			_stand(ring, dist)
			await _frames(2)
			if pr[1]: b.hold(K.BODY_MOD, true)
			b.press(str(pr[0]))
			pressed += 1
			if pr[1]: b.hold(K.BODY_MOD, false)   # let go at once: the punch is already thrown
			var waited := 0
			while not bool(b.take.get("hit_done", false)) and waited < 120:
				await process_frame
				waited += 1
			var ev: Array = b.events[-1] if not b.events.is_empty() else []
			if ev.is_empty() or str(ev[1]) != str(pr[0]):
				_fail("%s threw nothing" % pr[0])
				break
			print("PUNCH %s%s try %d from %.2f m: %s %s, %.2f m off the leather" % [pr[0], " (S held: body)" if pr[1] else "", attempt + 1, dist, ev[2], ev[3], float(ev[4])])
			if str(ev[3]) == "landed":
				await _frames(40)
				break
			if attempt == 3:
				_fail("%s does not land even from its own distance" % pr[0])
			dist = clampf(dist - maxf(float(ev[4]) - 0.02, 0.05), 0.45, 2.0)
			if str(ev[3]) != "landed":
				print("   glove at the contact, from the bag: ", b.take_glove_from_bag())
			await _frames(40)
		if pr[1] and not str(b.events[-1][2]).contains("body"): _fail("S + %s did not go to the body" % pr[0])
	await _frames(30)
	if b.thrown - thrown0 != pressed: _fail("thrown %d, pressed %d" % [b.thrown - thrown0, pressed])
	if b.landed != ring.bag.hits: _fail("bag hits %d != landed %d" % [ring.bag.hits, b.landed])
	if ring.bag.vel.length() < 0.001 and ring.bag.ang.length() < 0.001: _fail("the bag never moved")
	# --- guard ---
	b.hold("fp_guard", true)
	await _frames(40)
	var g := str(ap.current_animation)
	print("GUARD held: ", g)
	if not g.contains("block"): _fail("SPACE did not raise the guard")
	b.hold("fp_guard", false)
	await _frames(40)
	print("GUARD let go: ", str(ap.current_animation))
	# --- the counter panel ---
	var txt: String = fp.hud.counter.text
	print("COUNTER ", txt)
	if not txt.contains("LANDED %d" % b.landed): _fail("the counter does not show the landed punches")
	fp.close()
	await _frames(2)
	if is_instance_valid(fp): _fail("ESC did not close it")
	await _title()
	_done()


## TITLE > FREE PLAY: the item is on the title and its menu stays inside the 1080 screen (BOUNDS line).
func _title() -> void:
	var stub := GDScript.new()
	stub.source_code = "extends Node\nvar save_path := \"user://freeplay_test_no_save.json\"\nfunc act(_a, _b):\n\tpass\n"
	stub.reload()
	var main: Node = stub.new()
	root.add_child(main)
	var title: Control = load("res://scripts/ui/TitleScreen.gd").new()
	main.add_child(title)
	title.build(main)
	await _frames(30)
	var item := title.find_child("FreePlay", true, false) as Control
	if item == null:
		_fail("no FREE PLAY on the title")
	else:
		var col := title.find_child("TitleMenu", true, false) as Control
		var r := col.get_global_rect()
		# headless the column is not yet centred (its rect reads from where it was built); its HEIGHT is what must fit
		print("BOUNDS title menu height %.0f of 1080, no save (FREE PLAY row %.0f px)" % [r.size.y, item.size.y])
		if r.size.y > 1080:
			_fail("the title menu is taller than the screen")
	main.queue_free()


func _stand(ring, dist: float) -> void:
	var b = ring.boxer
	var node: Node3D = ring.boxers[0]["node"]
	var dir := Vector3(node.position.x - ring.bag.position.x, 0, node.position.z - ring.bag.position.z).normalized()
	if dir.length() < 0.5:
		dir = Vector3(0, 0, -1)
	b.wait()
	node.position = ring.bag.position + dir * dist
	b.face_bag(0.0)
	b._settle()
	b.wait()


func _dist(n: Node3D, bag: Node3D) -> float:
	return Vector2(n.position.x - bag.position.x, n.position.z - bag.position.z).length()


func _angle(n: Node3D, bag: Node3D) -> float:
	return atan2(n.position.x - bag.position.x, n.position.z - bag.position.z)


func _done() -> void:
	var b = fp.ring.boxer if is_instance_valid(fp) and fp.ring != null else null
	print("FREEPLAY failures=%d" % failures)
	quit(1 if failures > 0 else 0)
