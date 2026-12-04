extends SceneTree
## KICKFIGHT1 (S597): TITLE > DECKS > KICKBOXING > PLAY opens the house bout with the kick deck, and the fight screen plays a
## whole kickboxing bout headless (fight4_screen_test.gd is at the 500-line cap, so the kick run lives here). A scripted
## player throws a lone kick every other lead when one is legal, answers with Block low / Step in / the first open answer,
## takes the first reaction and corner. Checks: the bout is a kickboxing bout (G.kb, kicks in his hand), kicks were thrown and
## shown (a stand-in until part C's ring runs), it reaches the end screen, and closing the fight clears the deck pick.
## Prints FIGHT4_KICK_SCREEN failures=N kicks=K results=<json> standins=S exchanges=E; quits 1 on a failure.
##   Godot --headless --audio-driver Dummy --path . --script res://tests/fight4_kick_screen_test.gd

const C := preload("res://scripts/rules/fight4/F4Core.gd")
const D := preload("res://scripts/rules/fight4/F4Data.gd")
const KB := preload("res://scripts/rules/fight4/F4Kick.gd")

var failures := 0


func _fail(msg: String) -> void:
	failures += 1
	print("FAIL ", msg)


func _initialize() -> void:
	root.size = Vector2i(1920, 1080)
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
		return _done(0, 0, {}, 0)
	if KB.deck_pick != "kickboxing":
		_fail("the deck pick is %s, not kickboxing" % str(KB.deck_pick))
	scr.beat_s = 0.0
	scr.sound.enabled = false
	scr.seed_override = 4243
	scr.choose_level(1)
	scr.start_bout()
	if not scr.G.get("kb", 0) or not scr.G.f[0].list.has("lowk"):
		_fail("the bout is not a kickboxing bout (kb %s, hand %s)" % [str(scr.G.get("kb", 0)), str(scr.G.f[0].list)])
	var steps := 0
	var leads := 0
	var answers := 0
	var t0 := Time.get_ticks_msec()
	while scr.state != "end" and steps < 4000 and Time.get_ticks_msec() - t0 < 600000:
		if scr.state != "think":
			steps += 1
		await process_frame
		match scr.state:
			"lead":
				var h = scr.lead_ui
				h.calc()
				leads += 1
				if leads % 2 == 1:
					for id in D.KICKS:
						if scr.G.f[0].list.has(id) and C.reaches(scr.G.f[0], D.CARDS[id], h.st.d) and int(D.CARDS[id].cost) <= scr.G.f[0].st:
							h.click_card(id)
							h.calc()
							break
				else:
					for id in scr.G.f[0].list:
						if h.st.combo.size() >= 2 or KB.is_kick(id):
							continue
						if C.reaches(scr.G.f[0], D.CARDS[id], h.st.d) and h.st.cost + int(D.CARDS[id].cost) <= scr.G.f[0].st:
							h.click_card(id)
							h.calc()
				if not h.st.legal:
					h.reset()
					scr.redraw()
				h.throw()
			"answer":
				answers += 1
				var A: Array = C.answers(scr.G)
				var pick: Dictionary = A[0]
				var want: String = ["block:body", "in", "any"][answers % 3]
				for a in A:
					if (want == "in" and a.t == "in") or (want == "block:body" and a.t == "block" and a.zone == "body"):
						pick = a
						break
				if pick.t == "none":
					for a in A:
						if a.t != "none":
							pick = a
							break
				scr.answer_done(pick)
			"react":
				scr.react_done(scr.G.win.opts[0])
			"corner":
				scr.corner_done("legs")
			"continue":
				scr.go_on()
	var res := {}
	var kicks := 0
	for e in scr.G.log:
		if e.get("p", 0) and D.CARDS[e.id].get("kb", 0):
			kicks += 1
			res[e.res] = res.get(e.res, 0) + 1
	if scr.state != "end":
		_fail("the kickboxing bout did not reach the end screen (state %s after %d steps)" % [scr.state, steps])
	if kicks < 4:
		_fail("only %d kicks thrown" % kicks)
	var standins: int = int(scr.show.stats.get("standins", 0))
	if kicks > 0 and standins == 0:
		_fail("no kick was shown in the ring")
	scr.queue_free()
	await process_frame
	await process_frame
	if KB.deck_pick != null:
		_fail("closing the fight left the deck pick on %s (a career bout would be kickboxing)" % str(KB.deck_pick))
	_done(kicks, scr.exchanges if is_instance_valid(scr) else 0, res, standins)


func _done(kicks: int, ex: int, res: Dictionary, standins: int) -> void:
	print("FIGHT4_KICK_SCREEN failures=%d kicks=%d results=%s standins=%d exchanges=%d" % [failures, kicks, JSON.stringify(res), standins, ex])
	quit(1 if failures > 0 else 0)
