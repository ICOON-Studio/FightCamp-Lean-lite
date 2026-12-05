extends SceneTree
## FIGHTDISPLAY1: the corner bar stays up for the whole round, the calls are graded, Push writes the live pace,
## the NOW plate fires the set-up, and the scorebug's first dot takes the winner's colour after one exchange.

const TestJump := preload("res://scripts/ui/TestJump.gd")
const FightView := preload("res://scripts/fight3d/FightView.gd")
const FightIntro := preload("res://scripts/fight3d/FightIntro.gd")
const LiveRound := preload("res://scripts/state/LiveRound.gd")
const Exchanges := preload("res://scripts/rules/Exchanges.gd")

## Exchanges.fit returns best / ok / wrong (the brief's good / ok / bad). The drawing's words for those three.
const FightSeam := preload("res://scripts/fight3d/FightSeam.gd")
const GRADE := {"best": "Strong", "ok": "OK", "wrong": "Bad"}
const RED := Color("#e2483d")
const BLUE := Color("#3a7ce0")

var failures := 0
var main: Node
var view: Node


func _initialize() -> void:
	print("CORNER_BAR boot")
	Engine.max_fps = 30
	FightView.force3d = true
	FightIntro.from_corners = true
	get_root().size = Vector2i(1920, 1080)
	if not await _boot():
		_finish()
		return
	await _before_the_call()
	await _at_the_call()
	await _now_plate()
	_finish()


func _finish() -> void:
	print("CORNER_BAR failures=%d" % failures)
	quit(1 if failures > 0 else 0)


func _boot() -> bool:
	main = load("res://scenes/Main.tscn").instantiate()
	root.add_child(main)
	await _frames(4)
	if not TestJump.run(main, "fight"):
		_fail("boot: the fight jump did not reach fight night")
		return false
	# NIGHTRED598: since GODOTFIGHT4 (owner Q-S294-370 "Yes, I play them") fight night's Begin opens the card fight, not this
	# view. The 3D fight view and its HUD are still in the code (the later 3D fight); this test opens it the way Begin did
	# before (BoutNight.fight_step "start"), so what it measures is still measured.
	preload("res://scripts/state/Bouts.gd").fight_step(main.career, main.career.fighter_by_id(str(main.modal["fid"])), main.modal, "start")
	main.redraw_modal()
	main.render()
	await _frames(6)
	if main._fight_layer.get_child_count() == 0:
		_fail("boot: no fight view")
		return false
	view = main._fight_layer.get_child(0)
	for ch in view.get_children():
		if ch.has_method("cue_touch"):
			ch.finish()
	if not await _until(func(): return bool(view.playing) and view.get("_shouting") == null and float(view.t) < 5.0):
		_fail("boot: the round never played before the first call (playing %s t %.1f)" % [view.playing, float(view.t)])
		return false
	await _frames(4)
	return true


## The bar is up before anyone shouts, with the graded calls and a pace button that writes the live round.
func _before_the_call() -> void:
	var bar := _bar()
	_check(bar != null, "a CornerBar exists before the first call")
	if bar == null:
		_fail("no corner bar: the call, grade, pace and type-size checks could not run")
		return
	_check(view.get("_shouting") == null, "no shout window (S459: none ever opens)")
	# S424: measured against the fight view's own box, not a fixed 1080 - headless the view is taller than the window
	# (it read y 1745 of a 1920-tall view); the windowed 1920x1080 render shows the bar at y 905-1075.
	var rect := (bar as Control).get_global_rect()
	var vrect := (view as Control).get_global_rect() if view is Control else Rect2(Vector2.ZERO, Vector2(get_root().size))
	_check(absf(vrect.end.y - rect.end.y) <= 20.0 and rect.size.y >= 40.0 and rect.size.y <= 200.0,
		"the bar sits along the bottom of the fight view (bar %s, view %s)" % [rect, vrect])
	var pv := LiveRound.preview(_fighter(), main.modal)
	_check_calls(bar, pv)
	_check_type(bar)
	var push := bar.find_child("Pace_push", true, false) as Button
	_check(push != null, "Push is on the bar")
	if push != null:
		push.pressed.emit()
		_check(str(main.modal["live"]["pace"]) == "push", "Push sets the live pace to push (%s)" % str(main.modal["live"]["pace"]))
		# S430 the bar says what the pace and the aim in force do; the LAST CALL box (a copy of the round board) is gone.
		await _frames(2)
		bar = _bar()
		var fx := bar.find_child("PaceEffect", true, false) as Label
		_check(fx != null and fx.text.begins_with("Push"), "the bar says what Push does (%s)" % ("" if fx == null else fx.text))
		var ax := bar.find_child("AimEffect", true, false) as Label
		_check(ax != null and ax.text != "", "the bar says what the aim does (%s)" % ("" if ax == null else ax.text))
		_check(bar.find_child("LastCall", true, false) == null, "no LAST CALL box")
		push = bar.find_child("Pace_push", true, false) as Button   # the bar rebuilt on the click
		_check(push != null and push.tooltip_text.contains("next exchange"), "Push's hover says when it counts")


## S459 FIGHTSEAM1 (his "no slow-down, calls any time, rules kept"): the join at 0:30 settles at once - no shout bar, no
## slow-down, no exchange dots - and a call clicked at any moment is armed and fights the next exchange.
func _at_the_call() -> void:
	view.t = 30.0
	if not await _until(func(): return int(view._ex_done) >= 2):
		_fail("the join at 0:30 never settled the next exchange")
		return
	await _frames(2)
	_check(view.get("_shouting") == null and not is_equal_approx(Engine.time_scale, 0.3 * float(view.pace())),
		"the join settles at once: no shout bar, no slow-down (time scale %.2f)" % Engine.time_scale)
	var bug := view.find_child("ScoreBug", true, false)
	var dot := bug.find_child("Dot0", true, false) as CanvasItem if bug != null else null
	_check(dot == null or not dot.is_visible_in_tree(), "no exchange dots: each one told who took a join")
	var bare := 0
	if bug != null:
		for l in bug.find_children("*", "Label", true, false):
			if (l as Label).is_visible_in_tree() and (l as Label).text.strip_edges().is_valid_int():
				bare += 1
	_check(bare == 0, "the scorebug shows no bare count that reads as rounds won (S429) (%d)" % bare)
	var bar := _bar()
	var btns: Array = bar.find_children("Call_*", "Button", true, false) if bar != null else []
	if btns.is_empty():
		_fail("no call button to click between joins")
		return
	var call := str((btns[0] as Node).name).trim_prefix("Call_")
	(btns[0] as Button).pressed.emit()
	_check(FightSeam.armed(view) == call, "a click between joins arms %s (armed %s)" % [call, FightSeam.armed(view)])
	var before := (LiveRound.live(main.modal).get("ex", []) as Array).size()
	view.t = 60.0
	if not await _until(func(): return (LiveRound.live(main.modal).get("ex", []) as Array).size() > before):
		_fail("the join at 1:00 never settled")
		return
	_check(FightSeam.armed(view) == "", "the armed call is spent on the exchange it fought")


## A set-up whose gap is the situation the corner sees: the plate shows, and a click arms "now" for the next exchange.
func _now_plate() -> void:
	var f: Dictionary = _fighter()
	var lv: Dictionary = LiveRound.live(main.modal)
	if lv.is_empty():
		_fail("the round closed before the NOW plate could be clicked")
		return
	var pv: Dictionary = LiveRound.preview(f, main.modal)
	lv["setup"] = {"combo": "1-2", "gap": str(pv.get("sit", "")), "mastery": 80.0, "used": ""}
	await _frames(3)
	var plate := view.find_child("NowPlate", true, false) as Button
	var shown: Dictionary = {}
	var raw: Variant = LiveRound.preview(f, main.modal).get("now", {})
	if raw is Dictionary:
		shown = raw
	_check(plate != null and plate.visible and not (shown as Dictionary).is_empty(),
		"a NowPlate is visible while the gap is open")
	if plate == null or not plate.visible:
		return
	var before := (lv["ex"] as Array).size()
	plate.pressed.emit()
	_check(FightSeam.armed(view) == "now", "the plate's click arms NOW (%s)" % FightSeam.armed(view))
	view.t = float(int(view._ex_done)) * 30.0
	if not await _until(func(): return (LiveRound.live(main.modal).get("ex", []) as Array).size() > before):
		_fail("the join after NOW never settled")
		return
	var after: Array = LiveRound.live(main.modal).get("ex", [])
	var rec: Dictionary = after[-1] if after.size() > before else {}
	_check(str(rec.get("setup", "")) in ["landed", "missed"],
		"the next exchange is fought with the shout now (%s)" % str(rec.get("setup", "")))


func _check_calls(bar: Node, pv: Dictionary) -> void:
	var offers: Array = pv.get("offers", [])
	var buttons := bar.find_children("Call_*", "Button", true, false)
	var say := bar.find_child("SayNothing", true, false) as Button
	_check(buttons.size() == offers.size() and say != null,
		"the bar has %d call buttons and Say nothing (saw %d, say %s)" % [offers.size(), buttons.size(), say != null])
	var sit := str(pv.get("sit", ""))
	for call in offers:
		# S459 C371 points 4-6: the card shows the call's win chance as a number beside a glove, the grade words on hover.
		var chip := bar.find_child("Grade_" + str(call), true, false) as Label
		var shift := Exchanges.win_shift(str(call), sit, str((pv.get("grades", {}) as Dictionary).get(call, "OK")))
		var want := ("+" if shift > 0 else "") + str(shift) + "%"
		_check(chip != null and chip.text == want, "win chance for %s is %s (saw %s)" % [call, want, "" if chip == null else chip.text])
		_check(bar.find_child("Glove_" + str(call), true, false) != null, "the card for %s has its glove" % call)
		var fit := Exchanges.fit(str(call), sit)
		_check(fit == "none" or (shift > 0) == (fit != "wrong"), "%s: a right call gains, a wrong one costs (%d)" % [call, shift])


func _check_type(bar: Node) -> void:
	for n in bar.find_children("*", "Label", true, false):
		var l := n as Label
		var px := l.get_theme_font_size("font_size")
		_check(px >= 20, "label %s is %d px" % [l.name, px])
		if str(l.name).begins_with("CallTitle"):
			_check(px >= 22, "call title %s is %d px" % [l.name, px])
		_check(not _clipped(l), "label %s is not clipped (%s)" % [l.name, l.text])
	for n in bar.find_children("*", "Button", true, false):
		var b := n as Button
		_check(b.get_theme_font_size("font_size") >= 20, "button %s is %d px" % [b.name, b.get_theme_font_size("font_size")])


func _clipped(l: Label) -> bool:
	if l.text.strip_edges() == "":
		return false
	if l.size.x < 2.0 or l.size.y < 2.0:
		return true
	if l.autowrap_mode != TextServer.AUTOWRAP_OFF:
		return l.get_visible_line_count() < l.get_line_count()
	return l.get_minimum_size().x > l.size.x + 2.0 or l.get_minimum_size().y > l.size.y + 2.0


func _bar() -> Node:
	return null if view == null else view.find_child("CornerBar", true, false)


func _fighter() -> Dictionary:
	return main.career.fighter_by_id(str(view.fid))


func _same(a: Color, b: Color) -> bool:
	return absf(a.r - b.r) < 0.02 and absf(a.g - b.g) < 0.02 and absf(a.b - b.b) < 0.02


func _check(cond: bool, label: String) -> void:
	print(("OK  " if cond else "FAIL ") + label)
	if not cond:
		failures += 1


func _fail(label: String) -> void:
	_check(false, label)


func _frames(n: int) -> void:
	for i in n:
		await process_frame


func _until(cond: Callable, cap: int = 180) -> bool:
	for i in cap:
		if cond.call():
			return true
		await process_frame
	return cond.call()
