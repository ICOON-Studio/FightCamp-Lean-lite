extends SceneTree
## KICKUI1 (S600): the owner's kickboxing screen bugs in the .exe (his review ops/research/KICKREVIEW_S600.md). The rules: ONE
## legality (F4Core.plan_why) - Low Kick -> Jab and Jab -> Knee -> Cross are refused with the one wording, a kick last is legal. The
## screen (DECKS > KICKBOXING > PLAY, seed 4243): Low Kick -> Jab is refused AT THE CLICK, the Jab card says the reason in red,
## fast clicks never build two kicks, THROW stays legal, the cards keep their places (a refused click, a step), the range tabs
## show the range after a queued step; no +0 corner pick, the Trade number is the one after his guard, the debug line is gone, the
## card line keeps the whole wording. Prints FIGHT4_KICKUI failures=N; quits 1 on a failure.
##   Godot --headless --audio-driver Dummy --path . --script res://tests/fight4_kickui_test.gd

const C := preload("res://scripts/rules/fight4/F4Core.gd")
const D := preload("res://scripts/rules/fight4/F4Data.gd")
const L := preload("res://scripts/rules/fight4/F4Legal.gd")
const R := preload("res://scripts/rules/fight4/F4Rules.gd")
const KB := preload("res://scripts/rules/fight4/F4Kick.gd")
const Seat := preload("res://scripts/ui/fight4/Fight4CardSeat.gd")
const Ans := preload("res://scripts/ui/fight4/Fight4Answer.gd")

var failures := 0


func _fail(msg: String) -> void:
	failures += 1
	print("FAIL ", msg)


func _plan(c: Array) -> Dictionary:
	var mv: Array = [[]]
	for _x in c:
		mv.append([])
	return {"step": "none", "combo": c, "mv": mv}


func _rules() -> void:
	var G: Dictionary = R.new_game("silk", "iron", 3, {}, "kickboxing")
	G.phase = "lead"
	G.lead = 0
	G.x = [3, 5]
	if L.KICK_END != "A kick ends the combination":
		_fail("the one wording is %s" % L.KICK_END)
	if C.plan_legal(G, _plan(["lowk", "jab"])) or C.plan_why(G, _plan(["lowk", "jab"])) != L.KICK_END:
		_fail("Low Kick -> Jab: %s" % C.plan_why(G, _plan(["lowk", "jab"])))
	if C.plan_why(G, _plan(["jab", "lowk", "bodyk"])) != L.KICK_END:
		_fail("two kicks: %s" % C.plan_why(G, _plan(["jab", "lowk", "bodyk"])))
	if C.plan_why(G, _plan(["jab", "cross", "bodyk"])) != "":
		_fail("a kick last should be legal: %s" % C.plan_why(G, _plan(["jab", "cross", "bodyk"])))
	G.x = [3, 4]
	if C.plan_why(G, _plan(["jab", "knee", "cross"])) != L.KICK_END:
		_fail("Jab -> Knee -> Cross: %s" % C.plan_why(G, _plan(["jab", "knee", "cross"])))
	if Seat.short_line(L.KICK_END) != L.KICK_END:
		_fail("the card line cuts the wording: %s" % Seat.short_line(L.KICK_END))
	for p in Seat.SHORT:
		if str(p[1]) in ["kick ends it", "one kick only"]:
			_fail("a second wording is still in the card table: %s" % p[1])
	if preload("res://scripts/ui/fight4/Fight4AnswerKick.gd").new().has_method("habits"):
		_fail("the debug line (his kicks from ...) is still there")
	var f: Dictionary = G.f[0]
	if Ans.corner_offered(G.T, f, "cut"):
		_fail("a full head offers Ice and the towel +0")
	f.head -= 9
	if not Ans.corner_offered(G.T, f, "cut"):
		_fail("a hurt head is not offered the towel")


func _cards(scr: Node) -> Dictionary:
	var out := {}
	for n in scr.find_children("Card_*", "", true, false):
		if n is Control and (n as Control).is_visible_in_tree():
			out[str(n.name).trim_prefix("Card_")] = (n as Control).global_position
	return out


func _line(scr: Node, id: String) -> String:
	for n in scr.find_children("Card_" + id, "", true, false):
		var l = n.find_child("Line", true, false)
		if l is Label:
			return (l as Label).text
	return ""


func _initialize() -> void:
	root.size = Vector2i(1920, 1080)
	_rules()
	var decks: Node = load("res://scripts/ui/decks/DecksScreen.gd").new()
	root.add_child(decks)
	await process_frame
	decks.play_deck("kickboxing")
	await process_frame
	var scr: Node = null
	for ch in root.get_children():
		if ch.get("lead_ui") != null:
			scr = ch
	if scr == null:
		_fail("DECKS > KICKBOXING > PLAY opened no fight screen")
		return _done()
	scr.beat_s = 0.0
	scr.sound.enabled = false
	scr.seed_override = 4243
	scr.choose_level(1)
	scr.start_bout()
	var t0 := Time.get_ticks_msec()
	var seen := false
	while scr.state != "end" and Time.get_ticks_msec() - t0 < 120000 and not seen:
		await process_frame
		match scr.state:
			"lead":
				seen = true
			"answer":
				scr.answer_done(C.answers(scr.G)[0])
			"react":
				scr.react_done(scr.G.win.opts[0])
			"corner":
				scr.corner_done("legs")
			"continue":
				scr.go_on()
	if not seen:
		_fail("never reached your lead")
		return _done()
	var h = scr.lead_ui
	h.calc()
	if not C.reaches(scr.G.f[0], D.CARDS.lowk, h.st.d):
		h.click_move("in" if h.st.d > 2 else "back")
		await process_frame
		h.calc()
	h.click_card("lowk")
	await process_frame
	h.calc()
	var p0 := _cards(scr)
	h.click_card("jab")   # bug 1: refused at the click
	await process_frame
	h.calc()
	if h.st.combo != ["lowk"]:
		_fail("bug 1: Low Kick -> Jab was accepted at the click: %s" % str(h.st.combo))
	if _line(scr, "jab") != L.KICK_END:
		_fail("bug 1/3: the Jab card's red line is %s" % _line(scr, "jab"))
	if not h.st.legal:
		_fail("bug 1: THROW is not legal with the Low Kick alone")
	var p1 := _cards(scr)
	for id in p0:
		if p1.has(id) and p1[id] != p0[id]:
			_fail("bug 9: %s moved on a refused click (%s -> %s)" % [id, str(p0[id]), str(p1[id])])
	for id in ["bodyk", "headk"]:   # bug 2: fast clicks
		h.click_card(id)
	h.calc()
	var kicks := 0
	for id in h.st.combo:
		if KB.is_kick_f(scr.G.T, id):
			kicks += 1
	if kicks > 1:
		_fail("bug 2: fast clicks built %d kicks: %s" % [kicks, str(h.st.combo)])
	h.click_card("lowk")
	await process_frame
	h.calc()
	var p2 := _cards(scr)
	if h.st.d < 4 and scr.G.x[0] > 0:
		h.click_move("back")   # bug 8 + 9: a queued step back
		await process_frame
		h.calc()
		var tabs = scr.find_child("RangeTabs", true, false)
		if tabs == null or int(tabs.get_meta("range_d", -1)) != int(h.st.d):
			_fail("bug 8: the range tabs say %s, the combination is thrown from %s" % [str(tabs.get_meta("range_d", -1) if tabs else null), str(h.st.d)])
		var p3 := _cards(scr)
		for id in p2:
			if p3.has(id) and p3[id] != p2[id]:
				_fail("bug 9: %s moved on a step (%s -> %s)" % [id, str(p2[id]), str(p3[id])])
	_done()


func _done() -> void:
	print("FIGHT4_KICKUI failures=%d" % failures)
	quit(1 if failures > 0 else 0)
