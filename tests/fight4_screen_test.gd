extends SceneTree
## GODOTFIGHT1B (S596): the fight screen plays a whole bout headless. A scripted player picks through the SAME functions the
## buttons call (the first legal lead - or a breath -, the first answer that is open, the first reaction, the first corner,
## CONTINUE), from the pick to the end screen. Then every Control on screen must lie inside 1920x1080 (BOUNDS lines).
## Prints FIGHT4_SCREEN failures=N exchanges=E rounds=R and quits 1 on a failure.
##   Godot --headless --audio-driver Dummy --path . --script res://tests/fight4_screen_test.gd

const SCENE := "res://scenes/fight4/Fight4.tscn"
const C := preload("res://scripts/rules/fight4/F4Core.gd")

var failures := 0
var scr


func _fail(msg: String) -> void:
	failures += 1
	print("FAIL ", msg)


func _initialize() -> void:
	root.size = Vector2i(1920, 1080)
	var packed = load(SCENE)
	if packed == null:
		_fail("no scene " + SCENE)
		_done(0, 0)
		return
	scr = packed.instantiate()
	root.add_child(scr)
	await process_frame
	if scr.state != "pick":
		_fail("the screen opens on the pick, not " + scr.state)
	_bounds("pick")
	scr.beat_s = 0.0
	scr.seed_override = 4242
	scr.choose_man(0, "silk")
	scr.choose_man(1, "iron")
	scr.choose_level(1)
	scr.start_bout()
	var steps := 0
	var seen_states := {}
	var lead_with_two := false
	while scr.state != "end" and steps < 4000:
		steps += 1
		await process_frame
		var st: String = scr.state
		seen_states[st] = 1
		match st:
			"lead":
				_bounds_once("lead")
				var h = scr.lead_ui
				h.calc()
				# the first two playable punch cards, then THROW; a breath when nothing is legal
				for id in scr.G.f[0].list:
					if h.st.combo.size() >= 2:
						break
					var c: Dictionary = preload("res://scripts/rules/fight4/F4Data.gd").CARDS[id]
					if C.reaches(scr.G.f[0], c, h.st.d) and h.st.cost + int(c.cost) <= scr.G.f[0].st:
						h.click_card(id)
						h.calc()
				if h.st.combo.size() >= 2:
					lead_with_two = true
				if not h.st.legal:
					h.reset()
					scr.redraw()
				h.throw()
			"answer":
				_bounds_once("answer")
				var A: Array = C.answers(scr.G)
				var pick: Dictionary = A[0]
				for a in A:
					if a.t != "none":
						pick = a
						break
				scr.answer_done(pick)
			"react":
				_bounds_once("react")
				scr.react_done(scr.G.win.opts[0])
			"corner":
				_bounds_once("corner")
				scr.corner_done("legs")
			"continue":
				scr.go_on()
	_bounds("end")
	if scr.state != "end":
		_fail("the bout did not reach the end screen (state %s after %d steps)" % [scr.state, steps])
	if not scr.G.get("over", false):
		_fail("the rules say the bout is not over")
	if scr.over_layer.get_child_count() == 0:
		_fail("no end panel")
	for need in ["lead", "answer", "think", "busy", "continue"]:
		if not seen_states.has(need):
			_fail("never saw the state " + need)
	if not lead_with_two:
		_fail("never built a lead of two punches")
	var mx := 0
	for m in scr.bot_ms:
		mx = maxi(mx, m)
	print("FIGHT4_SCREEN bot decisions=%d worst_ms=%d winner=%d how=%s" % [scr.bot_ms.size(), mx, scr.G.winner, scr.G.how])
	# BACK frees it
	var fight_again: Node = scr.over_layer.find_child("FightAgain", true, false)
	if fight_again == null:
		_fail("no FIGHT AGAIN button")
	_done(scr.exchanges, int(scr.G.round))
	scr.back()
	await process_frame
	await process_frame
	if is_instance_valid(scr):
		_fail("BACK did not free the screen")
	quit(1 if failures else 0)


var _checked := {}


func _bounds_once(tag: String) -> void:
	if not _checked.has(tag):
		_checked[tag] = 1
		_bounds(tag)


## every visible Control inside the 1920x1080 frame
func _bounds(tag: String) -> void:
	var frame := Rect2(0, 0, 1920, 1080)
	var bad := 0
	for n in scr.find_children("*", "Control", true, false):
		var c: Control = n
		if not c.is_visible_in_tree() or c.size == Vector2.ZERO:
			continue
		var r := c.get_global_rect()
		if not frame.grow(0.5).encloses(r):
			bad += 1
			if bad <= 10:
				print("BOUNDS %s %s %s" % [tag, c.get_path(), r])
	if bad:
		_fail("%d controls outside 1920x1080 at %s" % [bad, tag])


func _done(ex: int, rounds: int) -> void:
	print("FIGHT4_SCREEN failures=%d exchanges=%d rounds=%d" % [failures, ex, rounds])
	if failures and not is_instance_valid(scr):
		quit(1)
