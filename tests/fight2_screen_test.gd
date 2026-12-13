extends SceneTree
## FIGHT2PORT3B (S621): the new fight's screen (scenes/fight2/Fight2.tscn), headless, `instant` = no waits, no 3D, no sound.
## Population: bout 1 = Wrestler v BJJ (amateur, seed 21), bout 2 = Boxer v Kickboxer (champion, seed 22, 30 decisions), then a
## run as the Boxer (seed 23); every pair differs in style, deck, numbers and perk. Seat A's choices are F2Bots.think, pressed on
## the screen's OWN controls; the bout on the screen must be the rules' bout on the same picks, line for line.
## Checks at every decision: the hand, the prices, the reasons, the Lock rows, the dead-turn line, End turn, the ask box, the log,
## the bounds. Then the menus, the run (road, reward, NEW, the saved file) and the title's item.
## Prints FIGHT2 SCREEN: <checks> checks, <failures> failures.
## Godot --headless --audio-driver Dummy --path . --script res://tests/fight2_screen_test.gd

const SCENE := "res://scenes/fight2/Fight2.tscn"
const DIR := "user://fight2_screen_test/"
const Fight := preload("res://scripts/rules/fight2/F2Fight.gd")
const Bots := preload("res://scripts/rules/fight2/F2Bots.gd")
const Builds := preload("res://scripts/rules/fight2/F2Builds.gd")
const Peek := preload("res://scripts/rules/fight2/F2Peek.gd")
const Words := preload("res://scripts/rules/fight2/F2Words.gd")
const Text := preload("res://scripts/rules/fight2/F2Text.gd")
const MDRng := preload("res://scripts/rules/mmaduel/MDRng.gd")
const More := preload("res://tests/fight2_screen_checks.gd")   # the keys, the title
const SELF_SAID := ["Reacting needs", "Pulling free needs", "No answer card for it, and", "The bell breaks the hold"]   # lines the page itself says
const SCREEN := Rect2(0, 0, 1920, 1080)

var checks := 0
var failures := 0
var seen := {}          # what the bouts showed (a check that never ran is a failure)
var _bad_bounds := {}   # one line a control, not one a decision


func ok(cond: bool, what: String) -> void:
	checks += 1
	if not cond:
		failures += 1
		if failures <= 60:
			print("FAIL ", what)


func _initialize() -> void:
	_main()


func _main() -> void:
	if not ResourceLoader.exists(SCENE):
		ok(false, "the scene exists: " + SCENE)
		_end()
		return
	_wipe()
	await _bout_one()
	await _bout_two()
	await More.legs(self)
	await _menus()
	await _run()
	await More.title(self)
	for k in ["card", "blocked", "attack", "lock rows", "no move", "ask", "answer card", "hidden", "ground", "end screen",
			"holo head", "holo body", "holo legs", "leaves you", "leaves you, a card", "card up"]:
		ok(seen.has(k), "the bouts showed: " + k)
	_end()


func _end() -> void:
	print("FIGHT2 SCREEN: %d checks, %d failures" % [checks, failures])
	quit(1 if failures > 0 else 0)


func _wipe() -> void:
	DirAccess.make_dir_recursive_absolute(DIR)
	for f in ["fight2_build.json", "fight2_run.json"]:
		if FileAccess.file_exists(DIR + f):
			DirAccess.remove_absolute(DIR + f)


func _open(seed: int) -> Control:
	var u: Control = load(SCENE).instantiate()
	u.instant = true
	u.seed_fix = seed
	u.save_dir = DIR
	root.add_child(u)
	return u


# ---- reading the screen ------------------------------------------------------------------------------------------------
func at(u: Node, node_name: String) -> Control:
	var n: Node = u.find_child(node_name, true, false)
	return n as Control if n != null and (n as Control).is_visible_in_tree() else null


## every word a control shows, top to bottom
func said(n: Node) -> String:
	if n == null or (n is CanvasItem and not (n as CanvasItem).visible):
		return ""
	var out := ""
	if n is Label:
		out = (n as Label).text
	elif n is RichTextLabel:
		out = (n as RichTextLabel).get_parsed_text()
	elif n is Button:
		out = (n as Button).text
	for c in n.get_children():
		var t := said(c)
		if t != "":
			out += ("\n" if out != "" else "") + t
	return out


func press(u: Node, node_name: String) -> bool:
	var b := at(u, node_name) as Button
	if b == null or b.disabled:
		return false
	b.pressed.emit()
	return true


func bounds(u: Control, tag: String) -> void:
	var out: Array = []
	_bounds(u, out)
	for o in out:
		if not _bad_bounds.has(o):
			_bad_bounds[o] = true
			ok(false, "bounds (%s): %s" % [tag, o])
	checks += 1


func _bounds(n: Node, out: Array) -> void:
	if n is Control:
		var c := n as Control
		if not c.is_visible_in_tree():
			return
		var r := c.get_global_rect()
		if r.size.x > 1.0 and r.size.y > 1.0 and not SCREEN.grow(1.0).encloses(r):
			out.append("%s %s" % [c.name, r])
		if c.clip_contents or c is ScrollContainer:
			return
	for ch in n.get_children():
		_bounds(ch, out)


# ---- a bout through the screen's own controls --------------------------------------------------------------------------
func control_of(s: Dictionary, o: Dictionary) -> String:
	match str(o.k):
		"card", "answer":
			return "Card_%d" % int(o.u)
		"pick":
			return "Pick_%d" % int(o.u)
		"done":
			return "Pick_done"
	return ("Ask_" if s.phase == "answer" else "Act_") + str(o.k)


func play(u: Control, rng: Dictionary, most: int, n: int = 14, look := true) -> Array:
	var picks: Array = []
	var guard := 0
	while u.s != null and u.s.over == null and guard < most:
		guard += 1
		if not u.live or Fight.actor(u.s) != "A":
			ok(false, "the screen waits for the player (decision %d)" % guard)
			break
		if look:
			decision(u)
		var o: Dictionary = Bots.think(u.s, rng, n)
		picks.append({"k": o.k, "u": o.u} if o.has("u") else {"k": o.k})
		var was: int = u.s.log.size()
		var nm := control_of(u.s, o)
		if not press(u, nm):
			ok(false, "decision %d: %s can be pressed (%s)" % [guard, nm, str(o)])
			break
		if u.s != null and u.s.log.size() == was and u.s.phase != "pick" and str(o.k) != "done":
			ok(false, "decision %d: pressing %s did something" % [guard, nm])
			break
	return picks


func decision(u: Control) -> void:
	var s: Dictionary = u.s
	var f: Dictionary = s.f.A
	var opts: Array = Fight.options(s)
	var where: String = Fight.where(s, "A")
	var main: bool = s.phase == "main"
	var tag := "round %d n %d %s" % [int(s.round), int(s.n), str(s.phase)]
	if s.ground != null:
		seen["ground"] = true
	var last_end := -INF
	for c in f.hand:
		var node := at(u, "Card_%d" % int(c.u)) as Button
		ok(node != null, tag + ": the hand shows " + str(c.id))
		if node == null:
			continue
		seen["card"] = true
		var r := node.get_global_rect()
		ok(r.position.x >= last_end - 0.5, tag + ": no hand card covers the one before it (" + str(c.id) + ")")
		last_end = r.end.x
		ok(said(at(node, "Cost")) == str(Fight.cost(s, "A", c)), tag + ": " + str(c.id) + " shows its price")
		ok(said(at(node, "Name")).begins_with(str(Text.name(c.id, where))), tag + ": " + str(c.id) + " is named for where he is")
		var can := opts.any(func(o): return o.get("u") == c.u and str(o.k) in ["card", "answer"])
		ok(node.disabled == not can, tag + ": %s can be pressed only when the rules allow it" % str(c.id))
		if main:
			var why = Fight.blocked(s, "A", c)
			if why != null and Text.says(Text.card(c.id), where) == "-":
				ok(at(node, "Why") == null and said(node).contains("Nothing" if s.ground != null else "Only on the ground"), tag + ": " + str(c.id) + " says it does nothing here")
			elif why != null:
				seen["blocked"] = true
				ok(said(at(node, "Why")) == str(why), tag + ": " + str(c.id) + " says why not on the card")
			elif str(Text.card(c.id).type) == "Attack":
				var p: Dictionary = Peek.peek(s, "A", c)
				if int(p.lock) > 0:
					seen["attack"] = true
					ok(said(at(node, "Lock")).begins_with("+%d" % int(p.lock)), tag + ": " + str(c.id) + " shows the Lock it adds")
				elif int(p.dmg) > 0:
					seen["attack"] = true
					ok(said(at(node, "Dmg")).split("\n")[0] == str(p.dmg), tag + ": " + str(c.id) + " shows its damage now")
			var trap = Peek.trap(s, "A", c)
			ok((at(node, "Warn") != null) == (trap != null), tag + ": " + str(c.id) + " warns only when it ends the turn")
		elif can:
			seen["answer card"] = true
	var down: bool = s.ground != null
	var mine: bool = int(s.f.B.lock) > 0 or (down and holds(f))   # the page: a Lock row only when it can matter
	ok((at(u, "LockMe") != null) == mine, tag + ": YOUR LOCK ON HIM shows when it is on, or you are down and hold a card that tightens it")
	ok((at(u, "LockHim") != null) == (int(f.lock) > 0 or (down and holds(s.f.B) and not holds(f))), tag + ": HIS LOCK ON YOU shows when it can matter")
	for d in [["LockMe", "YOUR LOCK ON HIM", int(s.f.B.lock)], ["LockHim", "HIS LOCK ON YOU", int(f.lock)]]:
		var row := at(u, d[0])
		if row != null:
			seen["lock rows"] = true
			ok(said(row).contains(d[1]) and said(row).replace("\n", "").contains("%d of %d" % [d[2], int(s.R.lock)]), tag + ": the Lock row reads its number: " + said(row))
	var dead := main and not opts.any(func(o): return str(o.k) == "card")
	ok((at(u, "NoMove") != null) == dead, tag + ": 'No card to play now' shows exactly when no card can be played")
	if dead and at(u, "NoMove") != null:
		seen["no move"] = true
		var t := said(at(u, "NoMove"))
		ok(t.begins_with("No card to play now") and (f.hand.is_empty() or t.contains(": ")), tag + ": the dead turn names a reason: " + t)
	if main:
		if int(s.n) < 2 * int(s.R.turns):   # on the last turn it says what the bell brings (fight2_screen_checks _round)
			ok(said(at(u, "Act_end")).contains("keep %d breath to defend with" % int(f.breath)), tag + ": End turn says the breath kept")
	ok((at(u, "Ask") != null) == (s.phase == "answer"), tag + ": the ask box shows only when he attacks")
	if s.phase == "answer" and str(s.pend.kind) != "feint":
		ask(u, s, f, tag)
	ok((at(u, "Pick") != null) == (s.phase == "pick"), tag + ": the pick box shows only when he picks")
	bounds(u, tag)
	More.layout(self, u, s, tag)
	if main and not seen.has("card up"):
		More.pointed(self, u)


static func holds(f: Dictionary) -> bool:
	for c in f.hand + f.pile + f.disc:
		var t: Dictionary = Text.card(c.id)
		if (str(t.feet) + str(t.ground) + str(t.get("under", ""))).contains("Lock"):
			return true
	return Fight.num(f.powers, "rubber") != 0


func ask(u: Control, s: Dictionary, f: Dictionary, tag: String) -> void:
	seen["ask"] = true
	var p: Dictionary = s.pend
	var know: bool = Fight.has(f, "Film Study") or Fight.attr(f, "iq") >= 10
	var head := said(at(u, "AskHead"))
	var hint := str(Text.hint(p.hint)) if Text.hint(p.hint) != null else "He attacks"
	ok(head.contains(hint), tag + ": the headline is his hint: " + head)
	if p.card != null:
		var nm := str(Text.name(p.card, Fight.where(s, "B")))
		ok(head.contains(nm) == know, tag + ": the card's name only with Film Study: " + head)
		if not know:
			seen["hidden"] = true
			var tile: Dictionary = u.chain[-1]
			ok(bool(tile.hide), tag + ": his card is a '?' tile")
			ok(said(at(u, "Chain")).contains("?"), tag + ": the '?' is on the screen")
			ok(str(u.lines[-1].t) == "%s (%d breath)." % [hint, int(p.paid)], tag + ": the log reads the hint: " + str(u.lines[-1].t))
	ok(said(at(u, "Ask_cover")).contains("%d breath" % Fight.cover_cost(s)), tag + ": Cover up shows its price")
	var n := 0
	var sure := 0   # ... that stop it: a soft one only takes something off it
	for c in f.hand:
		if Fight.answer_why(s, "A", c) == null:
			n += 1
			sure += 0 if c.id in ["high-guard", "counter-right", "post-and-frame"] else 1
	ok(said(at(u, "AskBody")).contains("You hold no answer card for it.") == (n == 0), tag + ": it says when he holds no answer")
	if sure > 0 and str(p.hint) != "legs":
		ok(said(at(u, "AskBody")).contains("%d%%" % Fight.stop_pct(s, "A")), tag + ": it says the stop chance")


## the log as shown holds every line the rules wrote that has words, in order; his hidden attack may read as the hint
func lines_match(u: Control, names: Dictionary, what: String) -> void:
	var i := 0
	var miss := ""
	for e in u.s.log:
		var w = Words.words(e, "A", names)
		if w == null:
			continue
		var j := i
		while j < u.lines.size() and not _is_line(str(u.lines[j].t), e, str(w)):
			j += 1
		if j >= u.lines.size():
			miss = str(w)
			break
		for k in range(i, j):
			if not SELF_SAID.any(func(x): return str(u.lines[k].t).begins_with(x)):
				miss = "extra line: " + str(u.lines[k].t)
		i = j + 1
	ok(miss == "", what + ": the log holds every line in order (" + miss + ")")
	ok(i == u.lines.size() or miss != "", what + ": and nothing after them")


func _is_line(t: String, e: Dictionary, w: String) -> bool:
	if t == w:
		return true
	if str(e.t) != "play" or str(e.w) != "B" or str(Text.card(str(e.id)).type) != "Attack":
		return false
	return t.begins_with("He ") and t.ends_with("(%d breath)." % int(e.cost))


func replay(a: Dictionary, b: Dictionary, seed: int, mind: String, picks: Array) -> Dictionary:
	var s: Dictionary = Fight.new_fight(a, b, seed)
	var r: Dictionary = MDRng.make_rng(seed ^ 0x55aa)
	var i := 0
	while s.over == null:
		if Fight.actor(s) == "B":
			Fight.act(s, Bots.mind(mind, s, r))
		elif s.phase == "answer" and Fight.options(s).size() == 1:
			Fight.act(s, {"k": "take"})
		elif i < picks.size():
			Fight.act(s, picks[i])
			i += 1
		else:
			break
	return s


func _bout_one() -> void:
	var u := _open(21)
	await process_frame
	u.start({"me": "wres", "him": "bjj", "build": Builds.data().BUILDS.wres.duplicate(true), "mind": "amateur"})
	var t0 := Time.get_ticks_msec()
	var picks := play(u, MDRng.make_rng(21 * 31 + 7), 400)
	print("bout 1: %d decisions, %d ms" % [picks.size(), Time.get_ticks_msec() - t0])
	ok(u.s != null and u.s.over != null, "bout 1 ends")
	if u.s != null and u.s.over != null:
		var s := replay(Builds.fighter("wres", {}, "You"), Builds.fighter("bjj", {}, "Blake"), 21, "amateur", picks)
		ok(s.log.size() == u.s.log.size(), "bout 1: as many lines as the rules alone (%d / %d)" % [u.s.log.size(), s.log.size()])
		var diff := -1
		for i in mini(s.log.size(), u.s.log.size()):
			if JSON.stringify(s.log[i]) != JSON.stringify(u.s.log[i]):
				diff = i
				break
		ok(diff < 0, "bout 1: every line is the rules' line (first difference at %d)" % diff)
		lines_match(u, {"A": "You", "B": "Blake"}, "bout 1")
		var end := at(u, "End")
		ok(end != null, "the end screen shows")
		if end != null:
			seen["end screen"] = true
			var t := said(end)
			ok(t.contains("You win") or t.contains("You lose") or t.contains("A draw"), "it says who won")
			for w in ["Round 1", "Damage", "Best turn", "Rematch", "Fighter Select"]:
				ok(t.contains(w), "the end screen shows " + w)
			var mine: Dictionary = Words.tally(u.s, "A")
			ok(t.contains("%d cards, %d damage" % [int(mine.best[0]), int(mine.best[1])]), "the best turn is the tally's")
			bounds(u, "end screen")
			ok(press(u, "EndBtn_1") and at(u, "Build") != null, "Change my fighter opens the fighter screen")
	u.queue_free()
	await process_frame


func _bout_two() -> void:
	var u := _open(22)
	await process_frame
	u.start({"me": "box", "him": "kick", "build": Builds.data().BUILDS.box.duplicate(true), "mind": "champion"})
	var picks := play(u, MDRng.make_rng(22 * 31 + 7), 30, 4)
	ok(picks.size() == 30 or (u.s != null and u.s.over != null), "bout 2: 30 decisions (%d)" % picks.size())
	lines_match(u, {"A": "You", "B": "Blake"}, "bout 2")
	if u.s != null and u.s.over == null:
		var key := InputEventKey.new()
		key.keycode = KEY_ESCAPE
		key.pressed = true
		u._unhandled_key_input(key)
		ok(at(u, "LeaveBox") != null and said(at(u, "LeaveBox")).contains("Leave the fight?"), "Esc asks 'Leave the fight?'")
		bounds(u, "leave box")
		ok(press(u, "LeaveNo") and at(u, "LeaveBox") == null and u.s != null, "No: the fight goes on")
		u._unhandled_key_input(key)
		ok(press(u, "LeaveYes") and u.s == null and at(u, "Build") != null, "Yes: back to the fighter screen")
	u.queue_free()
	await process_frame


# ---- the menus ---------------------------------------------------------------------------------------------------------
func _menus() -> void:
	_wipe()
	var u := _open(22)
	await process_frame
	ok(at(u, "Build") != null, "the fighter screen opens first")
	bounds(u, "fighter screen")
	u.center(Vector2(2194, 1080))
	ok(u.position.x == 137.0, "a wider window shows the frame in its middle (x %.0f)" % u.position.x)
	u.center(Vector2(1920, 1080))
	for k in ["box", "kick", "wres", "bjj"]:
		ok(at(u, "Me_" + k) != null, "a fighter to pick: " + k)
	press(u, "Me_box")
	ok(said(at(u, "Build")).contains("15 cards") or said(at(u, "Build")).contains(" cards ("), "the deck says how many cards")
	var n: int = u.menus.all.box.deck.size()
	while n > 11 and press(u, "Rem_" + str(u.menus.all.box.deck[-1])):
		n -= 1
	ok(u.menus.all.box.deck.size() == 11, "a click takes a card out")
	ok((at(u, "Go_kick") as Button).disabled, "11 cards: the opponents are grey")
	ok(said(at(u, "Build")).contains("add 1 more (min 12)"), "and it says why")
	bounds(u, "11 cards")
	ok(press(u, "Reset") and not (at(u, "Go_kick") as Button).disabled, "Reset deck, numbers, perk")
	ok(u.menus.all.box.deck.count("jab") == 2, "two Jabs in the starting deck")
	var size0: int = u.menus.all.box.deck.size()
	press(u, "Add_jab")
	ok(u.menus.all.box.deck.size() == size0 and said(at(u, "Read")).contains("Max 2 Jab per deck."), "a third copy is refused: " + said(at(u, "Read")))
	press(u, "Tab_kick")
	ok(press(u, "Add_low-kick") and u.menus.all.box.deck.size() == size0 + 1, "a card from another style goes in")
	for k in ["tech", "tech", "cond", "cond", "cond", "cond"]:
		press(u, "Dn_" + k)
	ok(said(at(u, "Build")).contains("points left: 6"), "six points to spend")
	var ups := 0
	for k in ["power", "speed", "iq", "power", "speed", "iq", "tech", "cond"]:
		if press(u, "Up_" + k):
			ups += 1
	ok(ups == 6 and said(at(u, "Build")).contains("points left: 0"), "the numbers spend exactly the points (%d)" % ups)
	ok(press(u, "Rules") and at(u, "RulesPanel") != null, "How it plays opens")
	var rt := said(at(u, "RulesPanel"))
	for w in ["Breath is everything", "One card at a time", "He answers", "His turn", "The ground", "Winning"]:
		ok(rt.contains(w), "How it plays: " + w)
	bounds(u, "How it plays")
	ok(press(u, "CloseRules") and at(u, "RulesPanel") == null, "... and closes")
	ok(press(u, "Lvl_3") and int(u.menus.lvl) == 3, "his level is picked")
	u.queue_free()
	await process_frame
	var again := _open(22)
	await process_frame
	ok(int(again.menus.lvl) == 3 and again.menus.all.box.deck.has("low-kick"), "the fighter is remembered (fight2_build.json)")
	ok(press(again, "Go_kick") and again.s != null and str(again.s.f.B.art) == "kick", "an opponent starts the bout")
	More.keys(self, again)
	again.queue_free()
	await process_frame


# ---- a run -------------------------------------------------------------------------------------------------------------
func _run() -> void:
	_wipe()
	var u := _open(23)
	await process_frame
	press(u, "Me_box")
	ok(press(u, "Run"), "Start a run")
	var road := at(u, "Road")
	ok(road != null, "the road shows")
	if road == null:
		return
	for i in 4:
		ok(said(at(u, "Foe_%d" % i)).contains("BOUT %d" % (i + 1)), "the road shows man %d" % (i + 1))
	ok(at(u, "Foe_0").get_meta("st") == "now" and at(u, "Foe_1").get_meta("st") == "later", "bout 1 is now")
	ok(FileAccess.file_exists(DIR + "fight2_run.json"), "the run is saved")
	bounds(u, "road")
	ok(press(u, "Fight") and u.s != null, "Fight him")
	var rng := MDRng.make_rng(99)
	var won := false
	for attempt in 6:
		u.seed_fix = 23 + attempt
		if attempt > 0:
			ok(said(at(u, "EndBtn_0")) == "Fight him again" and press(u, "EndBtn_0"), "a lost bout is fought again")
		play(u, rng, 400, 5, false)
		won = u.s != null and u.s.over != null and u.s.over.w == "A"
		if won:
			break
	ok(won, "bout 1 of the run is won in 6 tries")
	if not won:
		return
	ok(press(u, "EndBtn_0") and at(u, "Reward") != null, "Your reward")
	bounds(u, "reward")
	ok((at(u, "GoOn") as Button).disabled and said(at(u, "GoOn")).contains("On to bout 2"), "On to bout 2 is grey until the move is picked")
	ok(said(at(u, "Reward")).contains("Choose a reward first."), "and it says why")
	press(u, "Mode_up")
	bounds(u, "reward, make stronger")
	press(u, "Mode_card")
	var id: String = str(u.run.owe.offer[0])
	ok(press(u, "Take_" + id) and not (at(u, "GoOn") as Button).disabled, "a card is picked: " + id)
	ok(press(u, "Up_power") and press(u, "Up_tech") and not press(u, "Up_iq"), "two points, not three")
	ok(press(u, "GoOn") and at(u, "Road") != null, "back on the road")
	ok(at(u, "Foe_0").get_meta("st") == "won" and at(u, "Foe_1").get_meta("st") == "now", "bout 1 won, bout 2 now")
	var deck: Array = u.run.deck
	ok(deck.size() == Builds.deck_of("box").size() + 1 and str(deck[-1].id) == id, "the run's deck has the card")
	ok(said(at(u, "Deck_%d" % (deck.size() - 1))).contains("NEW") and not said(at(u, "Deck_0")).contains("NEW"), "NEW on that card only")
	ok(said(at(u, "Num_power")).replace("→", "->").contains("4 -> 5"), "Power reads was -> now: " + said(at(u, "Num_power")))
	bounds(u, "road after the reward")
	var run_was := JSON.stringify(u.run)
	u.queue_free()
	await process_frame
	var v := _open(24)
	await process_frame
	ok(said(at(v, "Run")).contains("Continue Run"), "a fresh screen reads the run's file")
	ok(press(v, "Run") and JSON.stringify(v.run) == run_was, "the run is the same run")
	ok(press(v, "Fight") and v.s != null, "bout 2 starts")
	if v.s != null:
		var f: Dictionary = v.s.f.A
		ok(f.hand.size() + f.pile.size() + f.disc.size() + f.gone.size() == deck.size(), "bout 2 is fought with the run's deck")
		ok(str(v.s.f.B.name) == str(v.run.foes[1].name), "against the second man")
	v.queue_free()
	await process_frame
	_wipe()
