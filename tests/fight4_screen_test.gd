extends SceneTree
## GODOTFIGHT1B (S596): the fight screen plays a whole bout headless. A scripted player picks through the SAME functions the
## buttons call (the first legal lead - or a breath -, the first answer that is open, the first reaction, the first corner,
## CONTINUE), from the pick to the end screen. Then every Control on screen must lie inside 1920x1080 (BOUNDS lines).
## Prints FIGHT4_SCREEN failures=N exchanges=E rounds=R and quits 1 on a failure. GODOTFIGHT2: RUNS missing=N (every run a
## beat asked for has all its frames on disk; N must be 0). GODOTFIGHT3: SOUNDS played=N missing=0 (every sound id it asks for
## has a kept file), PANELS ringside=<lines> habits=<updates>, BOUNDS at his 1920x945 window, and the same seed with the
## sound off plays the same bout (SOUND_OFF). WOMENART1: the same bout with the women's set (RUNS women, SET women lines).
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
	preload("res://tests/fight4_holo_check.gd").start(self, scr)   # HOLOHUD1: the holo fighter on both plates (HOLO lines)
	await _life_check()
	await tips.run(self, scr, "pick")
	var res: Dictionary = await _bout(true)
	var steps: int = res.steps
	var seen_states: Dictionary = res.seen
	var lead_with_two: bool = res.two
	_bounds("end")
	await tips.run(self, scr, "end")
	_feint_chip()
	_state_help()
	print("TIPS builtin=%d overlap=%d outside=%d ring=%d hovers=%d" % [tips.builtin, tips.overlap, tips.outside, tips.ring, tips.hovers])
	if tips.builtin or tips.overlap or tips.outside or tips.ring or tips.hovers < 20:
		_fail("hover help: %d built-in tooltips, %d card panels over another card, %d panels outside the window, %d hovers" % [tips.builtin, tips.overlap, tips.outside, tips.hovers])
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
	# GODOTFIGHT2: every beat of the bout found its run's frames (pace 0 checks each frame on disk instead of drawing it)
	var ring = scr.ring
	var st: Dictionary = scr.show.stats
	print("RUNS missing=%d played=%d punches=%d trades=%d answers=%d fallbacks=%d knockdowns=%d fx=%s" % [ring.missing, ring.played.size(),
		st.runs, st.trades, st.answers, st.fallbacks, st.knockdowns, scr.show.fx.played])
	for w in scr.show.why.slice(0, 12):
		print("FALLBACK ", w)
	if ring.missing:
		_fail("runs with frames not found: " + ", ".join(ring.missing_names.slice(0, 8)))
	if ring.played.size() < st.runs - st.trades:   # a trade is one scene for its two punches
		_fail("fewer runs played (%d) than punches (%d) less trades (%d)" % [ring.played.size(), st.runs, st.trades])
	if st.trades == 0 or st.answers == 0:
		_fail("no trade scene or no answer scene played (trades %d, answers %d)" % [st.trades, st.answers])
	# GODOTFIGHT3: the sound (every id asked for has a kept file in SoundBank) and the two panels
	var snd = scr.sound
	var pun := 0
	for id in snd.played:
		if str(id).begins_with("punch_"):
			pun += int(snd.played[id])
	print("SOUNDS played=%d missing=%d kinds=%d punches=%d %s" % [snd.total, snd.missing.size(), snd.played.size(), pun, JSON.stringify(snd.played)])
	if snd.missing.size():
		_fail("sounds asked for with no kept file: " + ", ".join(snd.missing))
	for need in ["bell_round_start", "bell_round_end", "crowd_arena_loop"]:
		if not snd.played.has(need):
			_fail("never played " + need)
	if pun != st.runs:
		_fail("punch sounds %d != punches played %d" % [pun, st.runs])
	var pn = scr.panels
	print("PANELS ringside=%d habits=%d" % [pn.ringside_lines, pn.habits_updates])
	print("RINGSIDE last: ", pn.said)
	print("HABITS last: ", pn.last_extra.replace("\n", " | "))
	if pn.ringside_lines < scr.exchanges / 2 or pn.habits_updates < 2:
		_fail("panels not fed (ringside %d lines for %d exchanges, habits %d updates)" % [pn.ringside_lines, scr.exchanges, pn.habits_updates])
	# his window: 1920x945 usable (the game stretches canvas_items / expand) - every Control still inside what he sees
	root.size = Vector2i(1920, 945)
	await process_frame
	_bounds("end_945")
	root.size = Vector2i(1920, 1080)
	await process_frame
	# the control arm: the same seed with the sound off plays the same bout (sound and panels never change the fight)
	var n_log: int = scr.G.log.size()
	var n_ex: int = scr.exchanges
	scr.fight_again()
	await process_frame
	await _bout(false)
	print("SOUND_OFF log=%d exchanges=%d (on: log=%d exchanges=%d) played=%d" % [scr.G.log.size(), scr.exchanges, n_log, n_ex, scr.sound.total])
	if scr.G.log.size() != n_log or scr.exchanges != n_ex:
		_fail("the bout with the sound off played differently")
	await _women(n_log, n_ex)
	await preload("res://tests/fight4_flow_check.gd").gate(self, scr)   # EXCHFLOW1: FLOW lines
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
	var frame := Rect2(Vector2.ZERO, root.get_visible_rect().size)
	if tag.ends_with("945"):
		print("BOUNDS frame at 945: ", frame)
	var bad := 0
	for n in scr.find_children("*", "Control", true, false):
		var c: Control = n
		if not c.is_visible_in_tree() or c.size == Vector2.ZERO:
			continue
		var r := c.get_global_rect()
		# HUDC1 (look C): the ring is drawn scaled inside a clipping view (Fight4LookC) - a control counts by what is SEEN of it
		var p := c.get_parent()
		while p != null and p != scr.get_parent():
			if p is Control and (p as Control).clip_contents:
				r = r.intersection((p as Control).get_global_rect())
			p = p.get_parent()
		if not r.has_area():
			continue
		if not frame.grow(0.5).encloses(r):
			bad += 1
			if bad <= 10:
				print("BOUNDS %s %s %s" % [tag, c.get_path(), r])
	if bad:
		_fail("%d controls outside %s at %s" % [bad, frame.size, tag])


## one bout of the scripted player from the pick to the end screen (GODOTFIGHT3: sound_on false = the control arm)
func _bout(sound_on: bool) -> Dictionary:
	scr.beat_s = 0.0
	scr.sound.enabled = sound_on
	scr.seed_override = 4242
	scr.choose_man(0, "silk")
	scr.choose_man(1, "iron")
	scr.choose_level(1)
	scr.start_bout()
	var steps := 0
	var seen_states := {}
	var lead_with_two := false
	var answers := 0
	var late := false
	var t_start := Time.get_ticks_msec()
	# S596: a bot decision takes ~0.3 s = 20,000+ headless frames (500 frames run in 5 ms); frames spent while the bot
	# thinks do not count toward the cap - a wall clock (10 min) stops a bot that truly never returns.
	while scr.state != "end" and steps < 4000 and Time.get_ticks_msec() - t_start < 600000:
		if scr.state != "think":
			steps += 1
		await process_frame
		var st: String = scr.state
		seen_states[st] = 1
		match st:
			"lead":
				_bounds_once("lead")
				if sound_on and not _checked.has("tips_lead"):
					_checked["tips_lead"] = 1
					await _lead_checks()
					await tips.run(self, scr, "lead")
				if sound_on and not late and scr.exchanges >= 12:   # GODOTFIGHT3: mid-bout, both panels full
					late = true
					_bounds("lead_late")
				_hudc2_steps()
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
				if sound_on and not _checked.has("tips_answer"):
					_checked["tips_answer"] = 1
					await tips.run(self, scr, "answer")
				var A: Array = C.answers(scr.G)
				var pick: Dictionary = A[0]
				for a in A:
					if a.t != "none":
						pick = a
						break
				answers += 1   # GODOTFIGHT2: every third answer a Trade when one is open, so the trade scene plays too
				for a in A:
					if answers % 3 == 0 and a.t == "trade":
						pick = a
				scr.answer_done(pick)
			"react":
				_bounds_once("react")
				if sound_on and not _checked.has("tips_react"):
					_checked["tips_react"] = 1
					await tips.run(self, scr, "react")
				scr.react_done(scr.G.win.opts[0])
			"corner":
				_bounds_once("corner")
				if sound_on and not _checked.has("tips_corner"):
					_checked["tips_corner"] = 1
					await tips.run(self, scr, "corner")
				scr.corner_done("legs")
			"continue":
				_hudc2_after()
				scr.go_on()
	return {"steps": steps, "seen": seen_states, "two": lead_with_two}


## WOMENART1 (S596): the same bout drawn with the women's set (career: two women box). Every run it plays has all its frames in
## assets/fight4/women (RUNS missing=0), no frame is asked of the men's folders (SET women frames_from_men=0), and the set
## changes nothing in the fight (the same seed plays the same log).
func _women(n_log: int, n_ex: int) -> void:
	var S = preload("res://scripts/ui/fight4/Fight4Set.gd")
	var ring = scr.ring
	var miss0: int = ring.missing
	var played0: int = ring.played.size()
	var st0: Dictionary = (scr.show.stats as Dictionary).duplicate()
	ring.dirs = {}
	S.force_women = true
	scr.fight_again()
	await process_frame
	await _bout(false)
	S.force_women = false
	var st: Dictionary = scr.show.stats
	var men := 0
	var women := 0
	for d in ring.dirs:
		if str(d).contains("/fight4/men/"):
			men += int(ring.dirs[d])
		elif str(d).contains("/fight4/women/"):
			women += int(ring.dirs[d])
	print("RUNS women missing=%d played=%d punches=%d trades=%d answers=%d fallbacks=%d knockdowns=%d" % [ring.missing - miss0,
		ring.played.size() - played0, st.runs - st0.runs, st.trades - st0.trades, st.answers - st0.answers, st.fallbacks - st0.fallbacks,
		st.knockdowns - st0.knockdowns])
	print("SET women frames_from_men=%d frames_from_women=%d log=%d exchanges=%d (men: log=%d exchanges=%d)" % [men, women,
		scr.G.log.size(), scr.exchanges, n_log, n_ex])
	if ring.missing > miss0:
		_fail("women's bout: runs with frames not found: " + ", ".join(ring.missing_names.slice(miss0, miss0 + 8)))
	if men > 0 or women == 0:
		_fail("women's bout: %d frames asked of the men's set, %d of the women's" % [men, women])
	if scr.G.log.size() != n_log or scr.exchanges != n_ex:
		_fail("the women's set changed the bout (log %d v %d)" % [scr.G.log.size(), n_log])


# ---- TIPS1: the hover panel, the used card, the limits, the feint chip, the state help ----
const Tip := preload("res://scripts/ui/fight4/Fight4Tip.gd")
const D := preload("res://scripts/rules/fight4/F4Data.gd")
var tips = preload("res://tests/fight4_tips_check.gd").new()   # TIPS1: the hover panel checks (split for the 500-line rule)


func _hand_card(id: String) -> Control:
	for n in scr.hand.get_children():
		if n is Control and n.has_meta("card_id") and str(n.get_meta("card_id")) == id:
			return n
	return null


func _count(seq: Array, id: String) -> int:
	var k := 0
	for it in seq:
		if str(it.get("id", "")) == id:
			k += 1
	return k


## a card put in a slot reads USED in the hand and a click takes it out; with the punches full every punch card is grey and says why
func _lead_checks() -> void:
	var h = scr.lead_ui
	var f: Dictionary = scr.G.f[0]
	var st0 = f.st
	f.st = 99
	h.reset()
	scr.redraw()
	h.calc()
	var reach: Array = []
	for id in f.list:
		if C.reaches(f, D.CARDS[id], h.st.d):
			reach.append(id)
	var shown := 0
	var twice := 0
	var undo := 0
	if reach.size():
		var id: String = reach[0]
		h.click_card(id)
		var cd := _hand_card(id)
		shown = 1 if cd != null and cd.get_meta("used", false) and not (cd as Button).disabled and Tip.text_of(cd).contains("IN SLOT") else 0
		if cd != null:
			(cd as Button).pressed.emit()   # the player clicks the used card
		twice = 1 if _count(h.seq, id) > 1 else 0
		undo = 1 if _count(h.seq, id) == 0 else 0
	print("USED shown=%d twice=%d undo=%d" % [shown, twice, undo])
	if shown != 1 or twice != 0 or undo != 1:
		_fail("a card in the combination does not read USED, or a click does not take it out")
	h.reset()
	scr.redraw()
	for id in reach:
		if h.st.combo.size() >= int(scr.G.T.comboMax):
			break
		h.click_card(id)
	var full := 1 if h.st.combo.size() >= int(scr.G.T.comboMax) else 0
	var grey := 0
	var free := 0
	var reason := 0
	for n in scr.hand.get_children():
		if not n.has_meta("card_id") or not D.CARDS.has(str(n.get_meta("card_id"))) or n.get_meta("used", false):
			continue
		free += 1
		if (n as Button).disabled:
			grey += 1
			if Tip.text_of(n).contains("punches already"):
				reason = 1
	var slot := 0
	for n in scr.left.find_children("*", "Control", true, false):
		if n.has_meta("sub") and str(n.get_meta("sub")) == "move or Guard":
			slot = 1
	print("LIMITS punches_full=%d grey=%d of %d reason=%d slot=%d" % [full, grey, free, reason, slot])
	if full != 1 or grey != free or reason != 1 or slot != 1:
		_fail("with the punches full the punch cards are not all grey with the reason, or the empty slot does not say what it takes")
	_cards_b()   # CARDFRAME1: the hand and the slots in look B (the punches full: used, grey and free cards all on screen)
	_feint_pick(h, reach)
	f.st = st0
	h.reset()
	scr.redraw()


## FEINTANY2: the Feint card, then click the punch to fake - FEINT on that slot; with feintFree a 4th punch fits on top
func _feint_pick(h, reach: Array) -> void:
	var T: Dictionary = scr.G.T
	if not T.feint or reach.size() < 2:
		return
	var fr = scr.G.f[0].get("feintR", 0)
	scr.G.f[0].feintR = 0
	h.reset()
	scr.redraw()
	var n: int = mini(reach.size(), int(T.comboMax))
	for i in n:
		h.click_card(reach[i])
	h.toggle_feint()   # the Feint card: now he picks
	var picking := 1 if h.st.picking and not h.st.legal else 0
	var want: int = 1 if T.feintAny and n > 2 else 0
	h.remove(want)   # he clicks that slot: its punch is the fake
	var on_slot := 1 if h.st.fi == want and h.st.plan.get("feint", 0) and int(h.st.plan.get("fi", 0)) == want else 0
	var label := 0
	for nd in scr.left.find_children("*", "Control", true, false):
		if Tip.text_of(nd).contains("(feint) - slot %d" % (want + 1)):
			label = 1
	var extra := -1
	if T.feintFree and reach.size() > n:
		h.click_card(reach[n])
		extra = 1 if h.st.combo.size() == n + 1 and h.st.real == n and h.st.legal else 0
	print("FEINTPICK picking=%d on_slot=%d label=%d extra=%d" % [picking, on_slot, label, extra])
	if picking != 1 or on_slot != 1 or label != 1 or extra == 0:
		_fail("the Feint card does not let him click the punch to fake, the slot does not read FEINT, or the fake is not on top")
	scr.G.f[0].feintR = fr
	h.reset()
	scr.redraw()


## the feint chip: READY bright, USED grey (a different colour) with the round it comes back
func _feint_chip() -> void:
	var states := {}
	for spent in [false, true]:
		scr.HS.feint = {0: scr.V.r} if spent else {}
		scr.hud.refresh(scr)
		for n in scr.hud.plates[0].find_children("*", "Control", true, false):
			if n.has_meta("feint_state"):
				states[str(n.get_meta("feint_state"))] = n.get_meta("bg")
	var ready := 1 if states.has("ready") else 0
	var used := 1 if states.has("used") and states.get("ready", null) != states.used else 0
	print("FEINTCHIP ready=%d used=%d" % [ready, used])
	if ready != 1 or used != 1:
		_fail("the feint chip does not read READY / USED in two colours")
	scr.HS.feint = {}


## TIRED is not HURT: his TIRED chip and HEAD bar say what each lets him do, in rows
func _state_help() -> void:
	var keep: Array = scr.S[1].duplicate()
	scr.S[1][2] = 1
	scr.hud.refresh(scr)
	var tired := 0
	var head := 0
	var kd := 0
	for n in scr.hud.plates[1].find_children("*", "Control", true, false) + scr.hud.holos[1].find_children("*", "Control", true, false):
		var t := Tip.text_of(n)
		if str(n.get_meta("chip", "")) == "TIRED":
			tired = 1 if t.contains("HIS PUNCHES|") and t.contains("EVERY ANSWER|") and t.contains("CAN THROW|") and t.contains("BACK|") else 0
			kd = 1 if t.contains("CANNOT|knock you down") else 0
			print("STATEHELP tired tip: ", t.replace("\n", " / "))
		if str(n.get_meta("part", n.get_meta("bar", ""))) == "HEAD":
			head = 1 if t.contains("HURT AT|") and t.contains("THEN|") and t.contains("KO AT|") else 0
	print("STATEHELP tired=%d head=%d cannot_kd=%d" % [tired, head, kd])
	if tired != 1 or head != 1:
		_fail("the TIRED chip or the HEAD bar does not say what the state lets him do")
	scr.S[1] = keep
	scr.hud.refresh(scr)


func _done(ex: int, rounds: int) -> void:
	print("HUDC2 replays=%d replay_bad=%d next_ok=%d next_bad=%d step_buttons=%d" % [_h2.rep, _h2.rep_bad, _h2.next, _h2.next_bad, _h2.steps])
	if _h2.rep == 0 or _h2.rep_bad or _h2.next_bad or _h2.steps == 0:
		_fail("HUDC2 replay words / NEXT ribbon / step buttons: %s" % str(_h2))
	print(preload("res://tests/fight4_hudc3_check.gd").line())
	if preload("res://tests/fight4_hudc4_check.gd").smear() != "":
		_fail("HUDC4 lead smear off the canvas band")
	print(preload("res://tests/fight4_hudc4_check.gd").line())
	print(preload("res://tests/fight4_booth_check.gd").line())
	print("FIGHT4_SCREEN failures=%d exchanges=%d rounds=%d" % [failures, ex, rounds])
	if failures and not is_instance_valid(scr):
		quit(1)


## CARDFRAME1 (S596): look B (tests/fight4_cards_b_check.gd) - prints CARDS painted=N missing=0 corners_bad=0 ...
func _cards_b() -> void:
	var why: String = preload("res://tests/fight4_cards_b_check.gd").run(scr)
	if why != "":
		_fail(why)

# ---- THINKLIFE1 / THINKLIFE2: the men alive while the player thinks (tests/fight4_life_check.gd) ----
func _life_check() -> void:
	var why: String = await preload("res://tests/fight4_life_check.gd").run(self, scr)
	if why != "":
		_fail(why)


## HUDC2 (S597): after an exchange the replay words stand on the thrower's side, clear of the men and inside the screen; the
## ribbon says what comes next ("NEXT: YOU ATTACK" / "NEXT: IRON ATTACKS"); the step moves are real buttons
var _h2 := {"rep": 0, "rep_bad": 0, "next": 0, "next_bad": 0, "steps": 0}


func _hudc2_after() -> void:
	var hudc3: String = preload("res://tests/fight4_hudc3_check.gd").after(scr)   # HUDC3: both men on every tile
	if hudc3 != "":
		_fail(hudc3)
	var h4: String = preload("res://tests/fight4_hudc4_check.gd").after(scr)   # HUDC4: a line for each man, the ring behind
	if h4 != "":
		_fail(h4)
	var bk: String = preload("res://tests/fight4_booth_check.gd").after(scr)   # NARREXE1: the narrator booth
	if bk != "":
		_fail(bk)
	var hud = scr.hud
	for r in hud.replays:
		_h2.rep += 1
		var box: Control = hud.rep.get_node_or_null("Replay%d" % int(r[0]))
		if box == null:
			_h2.rep_bad += 1
			continue
		var br := Rect2(box.get_meta("at", box.position), box.size)   # where its slide-in ends
		var right_side := br.get_center().x > 960.0
		var bs: int = scr.panels.booth_side()   # NARREXE1: a man's words go to the other edge when the booth holds his
		if br.intersects(hud.REPLAY_KEEP_OUT) or br.position.x < 0 or br.end.x > 1920 or right_side != ((int(r[0]) == 1) != (int(r[0]) == bs)):
			_h2.rep_bad += 1
			print("HUDC2 replay off: ", r, " ", br)
	if not scr.G.over and hud.flash != null:
		if str(hud.flash.text).begins_with("NEXT: "):
			_h2.next += 1
		else:
			_h2.next_bad += 1
			print("HUDC2 ribbon after an exchange: '%s'" % hud.flash.text)


func _hudc2_steps() -> void:
	for ch in scr.left.get_children():
		if ch is Button and ch.has_meta("step"):
			_h2.steps += 1
