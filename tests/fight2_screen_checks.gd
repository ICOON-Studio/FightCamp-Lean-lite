extends RefCounted
## Parts of tests/fight2_screen_test.gd (FIGHT2PORT3B) kept apart for the 500-line rule: the keys, the title's item. t = the test.

const Fight := preload("res://scripts/rules/fight2/F2Fight.gd")
const Bots := preload("res://scripts/rules/fight2/F2Bots.gd")
const MDRng := preload("res://scripts/rules/mmaduel/MDRng.gd")
const Text := preload("res://scripts/rules/fight2/F2Text.gd")
const Stills := preload("res://tools/fight2_stills.gd")   # the walker that finds what lies over what
const CLEAR := Rect2(455, 142, 1010, 660)   # the page's clear part (scene.mjs CLEAR.mat): the two men's, in every place
const SCENE := "res://scenes/fight2/Fight2.tscn"


## 1-9 play a card, Space ends the turn
static func keys(t, u: Control) -> void:
	var rng := MDRng.make_rng(7)
	var card := false
	var space := false
	for i in 40:
		if u.s == null or u.s.over != null or (card and space):
			break
		var s: Dictionary = u.s
		var n: int = s.log.size()
		if s.phase == "main" and not card:
			for k in s.f.A.hand.size():
				var can := Fight.options(s).any(func(o): return str(o.k) == "card" and int(o.u) == int(s.f.A.hand[k].u))
				if can and k < 9:
					var id := str(s.f.A.hand[k].id)
					_key(u, KEY_1 + k)
					card = s.log.size() > n and str(s.log[n].t) == "play" and str(s.log[n].id) == id
					t.ok(card, "key %d plays card %d (%s)" % [k + 1, k + 1, id])
					break
			if card:
				continue
		if s.phase == "main":
			_key(u, KEY_SPACE)
			space = s.log.size() > n and str(s.log[n].t) == "end" and str(s.log[n].w) == "A"
			t.ok(space, "Space ends the turn")
			continue
		u.choose(Bots.think(s, rng, 2))
	t.ok(card and space, "the keys were tried")


static func _key(u: Control, code: int) -> void:
	var e := InputEventKey.new()
	e.keycode = code as Key
	e.pressed = true
	u._unhandled_key_input(e)


static func title(t) -> void:
	var stub := GDScript.new()
	stub.source_code = "extends Node\nvar save_path := \"user://fight2_no_save.json\"\nfunc act(_a, _b):\n\tpass\n"
	stub.reload()
	var main: Node = stub.new()
	t.root.add_child(main)
	var page: Control = load("res://scripts/ui/TitleScreen.gd").new()
	main.add_child(page)
	page.build(main)
	for i in 5:
		await t.process_frame
	var col := page.find_child("TitleMenu", true, false)
	var first: Button = null
	for c in col.get_children():
		if c is Button:
			first = c
			break
	t.ok(first != null and first.name == "Fight2" and t.said(first).contains("PUNCHER'S CHANCE - THE NEW FIGHT"), "the new fight is the title's first item")
	t.ok(page.find_child("PunchersChance", true, false) != null, "the present item stays")
	t.ok((col as Control).get_combined_minimum_size().y <= 1080.0, "the title's menu fits the screen (%.0f px)" % (col as Control).get_combined_minimum_size().y)
	if first != null and first.name == "Fight2":
		first.pressed.emit()
		await t.process_frame
		var u := main.get_child(main.get_child_count() - 1)
		t.ok(u.scene_file_path == SCENE, "and it opens the new fight's scene")
		if u.scene_file_path == SCENE:
			t.ok(t.at(u, "Back") != null and t.press(u, "Back"), "its first page leaves to the title")
			await t.process_frame
			t.ok(not is_instance_valid(u) or u.is_queued_for_deletion(), "back on the title")
	main.queue_free()


# ---- F2LAYOUT2: the new layout, at every decision ------------------------------------------------------------------------
static func layout(t, u: Control, s: Dictionary, tag: String) -> void:
	for w in ["A", "B"]:
		_figure(t, u, s, w, tag)
	_round(t, u, s, tag)
	if s.phase == "answer":
		_leaves(t, u, s, tag)
	var P: Array = Stills.pieces(u)
	var hits: Array = Stills.overlaps(P)
	t.ok(hits.is_empty(), tag + ": nothing lies over anything else: " + ", ".join(PackedStringArray(hits.slice(0, 3))))
	var on: Array = P.filter(func(p): return Stills._hit(p.r, CLEAR)).map(func(p): return "%s %s" % [p.n, p.r])
	t.ok(on.is_empty(), tag + ": nothing lies in the men's part of the screen: " + ", ".join(PackedStringArray(on.slice(0, 3))))
	var cut: Array = Stills.cuts(u)
	t.ok(cut.is_empty(), tag + ": no words are cut: " + ", ".join(PackedStringArray(cut.slice(0, 3))))


## the whole log: its button opens it over the last three lines, every line as high as its words, and closes it
static func whole_log(t, u: Control) -> void:
	t.ok(t.at(u, "Log") == null and t.press(u, "WholeLog"), "Whole log opens it")
	for i in 3:
		await t.process_frame
	var box = t.at(u, "Log")
	t.ok(box != null and t.said(t.at(u, "WholeLog")) == "Close Log", "the log is open and its button closes it")
	if box != null:
		var low := 99.0
		for l in box.find_child("Words", true, false).get_children():
			low = minf(low, l.size.y)
		t.ok(low > 15.0, "every line of the log has its height (least %.0f px)" % low)
		var hits: Array = Stills.overlaps(Stills.pieces(u))
		t.ok(hits.is_empty(), "the open log lies over nothing: " + ", ".join(PackedStringArray(hits)))
	t.ok(t.press(u, "WholeLog") and t.at(u, "Log") == null, "Close Log closes it")


## a kickboxer's bout, for the Dead Legs (Kickboxer v Boxer, contender, seed 24, 24 decisions)
static func legs(t) -> void:
	var u: Control = t._open(24)
	await t.process_frame
	u.start({"me": "kick", "him": "box", "build": preload("res://scripts/rules/fight2/F2Builds.gd").data().BUILDS.kick.duplicate(true), "mind": "contender"})
	t.play(u, MDRng.make_rng(24 * 31 + 7), 24, 4)
	if u.s.over == null:
		await whole_log(t, u)
	u.queue_free()
	await t.process_frame


## our holo beside each man lights what the three lines say
static func _figure(t, u: Control, s: Dictionary, w: String, tag: String) -> void:
	var f: Dictionary = s.f[w]
	var who := "You" if w == "A" else "Him"
	var head: int = int(s.f[s.turn].t.get("head", 0)) if s.turn != w else 0
	var h = t.at(u, "Holo" + who)
	t.ok(h != null, tag + ": our holo stands beside %s" % who)
	var line: String = t.said(t.at(u, "Head" + who))
	if s.ground != null:
		t.ok(line.contains("no knockdown on the ground"), tag + ": the head line on the ground: " + line)
	else:
		t.ok(line == "head %d of %d this turn" % [head, int(s.R.kd)], tag + ": the head line: " + line)
		var kd = t.at(u, "Kd" + who)
		t.ok(kd != null and int(kd.most) == int(s.R.kd) and int(kd.goal) == mini(head, int(s.R.kd)), tag + ": the knockdown blocks of %s read %d" % [who, head])
	t.ok(t.at(u, "Body" + who) == null and t.at(u, "Legs" + who) == null, tag + ": no body and legs lines (S625, his \"remove\")")
	for k in [["DeadLeg", "Dead Leg", int(f.dead)], ["Winded", "Winded", int(f.wind)]]:
		var chip = t.at(t.at(u, "Man" + who), "Mark_" + k[0])
		t.ok((chip != null) == (k[2] > 0) and (chip == null or t.said(chip).replace("\n", "").contains("%s %d" % [k[1], k[2]])), tag + ": %s's mark %s reads %d" % [who, k[1], k[2]])
	if h == null:
		return
	var lit: Dictionary = h.get_meta("lit", {})
	t.ok(str(lit.get("head")) == ("red" if head >= 7 else ("amber" if head else "")), tag + ": the holo's head is lit for %d" % head)
	t.ok(str(lit.get("body")) == ("amber" if int(f.wind) else ""), tag + ": the holo's body is lit when Winded")
	t.ok(str(lit.get("legs")) == ("red" if int(f.dead) else ""), tag + ": the holo's legs are lit with a Dead Leg")
	for k in ["head", "body", "legs"]:
		if str(lit.get(k)) != "":
			t.seen["holo " + k] = true


## your turns before the bell, what End turn says of it, the round as it stands
static func _round(t, u: Control, s: Dictionary, tag: String) -> void:
	var clock: String = t.said(t.at(u, "Clock"))
	var left := 0
	for i in range(int(s.n), 2 * int(s.R.turns) + 1):
		left += 1 if (s.turn == "A") == ((i - int(s.n)) % 2 == 0) else 0
	var want := "HIS LAST TURN" if left == 0 else ("LAST TURN" if left == 1 and s.turn == "A" else "%d TURN%s LEFT" % [left, "" if left == 1 else "S"])
	t.ok(clock.strip_edges() == want, tag + ": your turns before the bell: %s, want %s" % [clock, want])
	t.ok(t.at(u, "Order") == null and t.at(u, "Turn_0") == null, tag + ": no strip of turns (S625, his \"is this necessary to have ?\")")
	if s.turn == "A" and s.phase == "main" and int(s.n) >= 2 * int(s.R.turns) - 1:
		var ends: String = t.said(t.at(u, "Act_end"))
		var bell := "bell" if int(s.n) == 2 * int(s.R.turns) else ("TWICE" if int(s.round) < int(s.R.rounds) else "defend with")
		t.ok(ends.contains(bell), tag + ": End turn says what comes: " + ends.replace("\n", " "))
	var stand: String = t.said(t.at(u, "Stand")).replace("\n", "")
	t.ok(stand.contains("damage %d-%d" % [int(s.f.A.dmg), int(s.f.B.dmg)]) and stand.contains("on top %d-%d" % [int(s.f.A.ctrl), int(s.f.B.ctrl)]), tag + ": the round as it stands: " + stand)


## every answer says what it leaves you
static func _leaves(t, u: Control, s: Dictionary, tag: String) -> void:
	var b := int(s.f.A.breath)
	for o in Fight.options(s):
		if str(o.k) in ["cover", "hard", "take", "pay"]:
			var n: int = {"cover": Fight.cover_cost(s), "hard": int(s.R.hardCost), "take": 0, "pay": int(s.pend.get("pay", 0))}[str(o.k)]
			var says: String = t.said(t.at(u, "Ask_" + str(o.k)))
			t.ok(says.contains("You keep %d breath." % b if str(o.k) == "take" else "Leaves you %d breath." % (b - n)), tag + ": %s says what it leaves you: %s" % [o.k, says.replace("\n", " ")])
			t.seen["leaves you"] = true
		elif str(o.k) == "answer":
			for c in s.f.A.hand:
				if int(c.u) == int(o.u):
					var note: String = t.said(t.at(u, "Card_%d" % int(o.u)))
					t.ok(note.contains("Leaves you %d breath" % (b - int(Fight.cost(s, "A", c)))), tag + ": the answer card says what it leaves you: " + note.replace("\n", " "))
					t.seen["leaves you, a card"] = true


## pointing at a card: it stands up, the stripes show what it would take, the words open clear of the men
static func pointed(t, u: Control) -> void:
	var s: Dictionary = u.s
	for c in s.f.A.hand:
		var p: Dictionary = preload("res://scripts/rules/fight2/F2Peek.gd").peek(s, "A", c)
		if p.why != null or int(p.dmg) == 0:
			continue
		var b = t.at(u, "Card_%d" % int(c.u))
		b.mouse_entered.emit()
		t.ok(b.has_meta("up") and b.size.y > 200.0, "the card pointed at stands up: " + str(c.id))
		t.ok(t.said(t.at(u, "ManHim")).contains("to %d" % maxi(0, int(s.f.B.hp) - int(p.dmg))), "his plate says what it would leave him: " + t.said(t.at(u, "ManHim")).replace("\n", " "))
		t.ok(u.tips.panel.visible and t.said(u.tips.panel).contains("he drops to %d" % maxi(0, int(s.f.B.hp) - int(p.dmg))), "its words say so too: " + t.said(u.tips.panel).replace("\n", " "))
		t.ok(not u.tips.panel.get_global_rect().intersects(CLEAR), "the words open clear of the men: " + str(u.tips.panel.get_global_rect()))
		b.mouse_exited.emit()
		t.ok(not b.has_meta("up"), "and it lies down again")
		t.seen["card up"] = true
		return
