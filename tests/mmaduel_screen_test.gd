extends SceneTree
## MMAPORT3 (S607): the Puncher's Chance screen's golden path, headless. Opens scenes/mmaduel/PunchersChance.tscn on a fixed seed and
## plays a whole bout through the screen's own controls (pick a target, PICK A CARD, GO, a Read, an answer, TAKE IT, a discard), HINT
## off and then on, the rest answered by the human seat's own LOOKAHEAD; checks the bout ends, its log equals MDRules run on the same
## choices, the strip has 3 places, the nine EDIT HUD pieces take a layout (moved, scaled, hidden) and RESET puts them back; then a
## v15 (TEST 1.5) bout offers the Guard. Prints MMADUEL SCREEN: <checks> checks, <failures> failures.
## Godot --headless --audio-driver Dummy --path . --script res://tests/mmaduel_screen_test.gd

const SCENE := "res://scenes/mmaduel/PunchersChance.tscn"
const MDRules := preload("res://scripts/rules/mmaduel/MDRules.gd")
const MDBot := preload("res://scripts/rules/mmaduel/MDBot.gd")
const MDRng := preload("res://scripts/rules/mmaduel/MDRng.gd")
const TX := preload("res://scripts/ui/mmaduel/PCText.gd")
const LY := preload("res://scripts/ui/mmaduel/PCLayout.gd")
const OP := preload("res://scripts/ui/mmaduel/PCOptions.gd")
const BOARD := preload("res://scripts/ui/mmaduel/PCBoard.gd")
const SETTINGS := "user://pc_test_settings.json"
const LAYOUT := "user://pc_test_layout.json"

var checks := 0
var failures := 0
var did := {}


func ok(cond: bool, what: String) -> void:
	checks += 1
	if not cond:
		failures += 1
		print("FAIL ", what)


func _initialize() -> void:
	_main()


func _main() -> void:
	for p in [SETTINGS, LAYOUT]:
		if FileAccess.file_exists(p):
			DirAccess.remove_absolute(ProjectSettings.globalize_path(p))
	var u = _open("v14")
	await process_frame
	ok(u.pick_ov != null, "the pick screen opens first")
	ok(u.pick_ov != null and u.pick_ov.find_child("rules_v14", true, false) != null and u.pick_ov.find_child("rules_v15", true, false) != null, "RULES LIVE 1.4 / TEST 1.5 on the pick screen")
	for pc in TX.PIECES:
		ok(u.holders.has(pc[0]) and u.holders[pc[0]] is Control, "piece " + pc[0] + " exists")
	u.hints = false
	u.on_act_test("pick:you:fighter_pressure_boxer")
	u.on_act_test("pick:him:fighter_chain_wrestler")
	u.pick_sel.seed = "424242"
	u.on_act_test("fight")
	ok(u.st != null and u.pick_ov == null, "FIGHT starts the bout")
	_play(u)
	ok(u.st.over != null, "the bout ends (" + str(u.st.over) + ")")
	ok(u.end_ov != null, "the end screen shows")
	for k in ["target", "pickcard", "go", "read", "answer", "take", "hint_on", "hint_card"]:
		ok(did.has(k), "the golden path did: " + k)
	ok(_same_log(u), "the screen's bout log == MDRules on the same choices")
	_tips(u)
	_layout(u)
	u.queue_free()
	var u2 = _open("v15")
	await process_frame
	u2.start("fighter_kickboxer", "fighter_pressure_boxer", "77")
	var guard := false
	for i in 400:
		var q = u2.q
		if q == null:
			break
		if q.t == "react" or q.t == "read":
			for iid in OP.answer_options(q.st, q.pi, q.k):
				if q.st.inst[iid] == "guard":
					guard = true
		if guard:
			break
		u2.answer(u2.ghost.answer(u2.st, MDRules.pending(u2.st)))
	ok(guard, "TEST 1.5: the Guard is offered as an answer")
	ok(u2.v15 and u2.holders.pYou.size.y == 162.0, "TEST 1.5: the panels grow one row (162)")
	u2.queue_free()
	print("MMADUEL SCREEN: %d checks, %d failures" % [checks, failures])
	quit(1 if failures > 0 else 0)


func _open(rules: String):
	var u = load(SCENE).instantiate()
	u.instant = true
	u.settings_path = SETTINGS
	u.layout_path = LAYOUT
	u.start_rules = rules
	u.show_help_first = false
	root.add_child(u)
	return u


## plays the bout through the screen's own controls; the rest by the human seat's LOOKAHEAD (u.ghost)
func _play(u) -> void:
	var n: int = 0
	while u.q != null and n < 600:
		n += 1
		var q = u.q
		var st: Dictionary = u.st
		match q.t:
			"commit":
				if not did.has("go"):
					var rows: Array = BOARD.cells(u, {"plan": null, "f": []}, q)[1]
					var places: int = 0
					for c in rows:
						places += c.span
					ok(places == 3, "the strip has 3 places (" + str(places) + ")")
					var tg: String = ""
					for t in ["head", "body", "legs", "floor", "self"]:
						if tg == "" and not OP.for_target(OP.plan_options(st, q.pi, []), t).is_empty():
							tg = t
					u.on_target(tg)
					did.target = true
					ok(u.pick_t == tg, "HINT off: clicking him opens PICK A CARD")
					u.on_act_test("pickadd:0")
					did.pickcard = u.draft.size() == 1
					u.on_act_test("go")
					did.go = true
					continue
				if not did.has("hint_on") and did.has("answer"):
					u.on_act_test("hint")
					did.hint_on = u.hints
					var tg2: String = ""
					for t2 in ["head", "body", "legs", "floor", "self"]:
						if tg2 == "" and not OP.for_target(OP.plan_options(st, q.pi, []), t2).is_empty():
							tg2 = t2
					var best = OP.best_for(OP.plan_options(st, q.pi, []), tg2)
					u.on_target(tg2)
					did.hint_card = u.draft.size() == 1 and best != null and u.draft[0].iid == best.iid
					u.on_act_test("go")
					u.on_act_test("hint")
					continue
			"read":
				var rd: Array = OP.read_options(st, q.pi, q.k)
				if not did.has("read") and not rd.is_empty() and st.plan.cards[q.k].tell == "ATTACK":
					u.on_act_test("read:" + str(rd[0]))
					did.read = true
					continue
				if not did.has("answer") and st.plan.cards[q.k].tell == "ATTACK":
					var opts: Array = OP.answer_options(st, q.pi, q.k)
					if not opts.is_empty():
						u.on_act_test("ans:" + str(opts[0]))
						did.answer = true
						continue
				if did.has("answer") and not did.has("take") and st.plan.cards[q.k].tell == "ATTACK":
					u.on_act_test("take")
					did.take = true
					continue
			"react":
				if not did.has("answer"):
					u.on_act_test("ans:" + str(q.opts[0]))
					did.answer = true
					continue
				if not did.has("take"):
					u.on_act_test("take")
					did.take = true
					continue
			"discard":
				u.on_act_test("drop:" + str(st.f[q.pi].hand[0]))
				did.discard = true
				continue
		u.answer(u.ghost.answer(st, MDRules.pending(st)))


## MDRules alone, the same seed, the screen's answers for the human seat, the same LOOKAHEAD for his
func _same_log(u) -> bool:
	var n: int = int(u.seed) if str(u.seed).is_valid_int() else MDRng.hash_seed([u.seed])
	var st: Dictionary = MDRules.new_bout(u.tune, u.ids[0], u.ids[1], n)
	var bot = MDBot.new("LOOKAHEAD", MDRng.hash_seed([n, "b"]), {})
	var i: int = 0
	while true:
		var p: Dictionary = MDRules.pending(st)
		if p.what == "over":
			break
		var v = null
		if p.who == 0:
			if i >= u.human_answers.size() or u.human_answers[i][0] != p.what:
				print("  replay: answer %d is %s, the bout waits for %s" % [i, str(u.human_answers[i][0]) if i < u.human_answers.size() else "none", p.what])
				return false
			v = u.human_answers[i][1]
			i += 1
		else:
			v = bot.answer(st, p)
		var err: String = ""
		match p.what:
			"commit":
				err = MDRules.commit(st, p.who, v)
			"read":
				err = MDRules.read(st, p.who, v)
			"react":
				err = MDRules.react(st, p.who, v)
			"discard":
				err = MDRules.discard(st, p.who, v)
		if err != "":
			print("  replay refused: ", err)
			return false
	return JSON.stringify(st.log) == JSON.stringify(u.st.log) and i == u.human_answers.size()


func _layout(u) -> void:
	var D: Dictionary = LY.defaults(false)
	var L: Dictionary = {"version": 1, "frame": [1920, 1080], "pieces": {
		"pYou": {"x": 120, "y": 40, "w": 660, "h": 128, "s": 1.0, "hidden": false},
		"flog": {"x": 1400, "y": 200, "w": 400, "h": 330, "s": 1.5, "hidden": false},
		"right": {"x": 1380, "y": 686, "w": 520, "h": 384, "s": 1.0, "hidden": true}}, "saved": 1}
	var f := FileAccess.open(LAYOUT, FileAccess.WRITE)
	f.store_string(JSON.stringify(L))
	f.close()
	u.layout = LY.load_layout(LAYOUT)
	u.relayout()
	ok(u.holders.pYou.position == Vector2(120, 40), "a moved piece sits where the layout says")
	ok(u.holders.flog.scale == Vector2(1.5, 1.5), "a scaled piece takes its scale")
	ok(not u.holders.right.visible, "a hidden piece is hidden")
	ok(u.holders.mid.position == D.mid.position, "a piece the layout leaves out stays at its default")
	u.edit_hud(true)
	ok(u.edit != null and u.edit.find_child("box_pYou", true, false) != null, "EDIT HUD draws a box on each piece")
	u.edit.sel = "pHim"
	u.edit.drag = {"id": "pHim", "h": "", "start": Vector2(0, 0), "o": u.edit._piece("pHim").duplicate()}
	u.edit._move(Vector2(-37, 21), false)
	ok(u.holders.pHim.position == Vector2(D.pHim.position.x - 36, D.pHim.position.y + 20), "dragging moves a piece, snapped to 4 px (" + str(u.holders.pHim.position) + ")")
	u.edit.drag = {"id": "pHim", "h": "se", "start": Vector2(0, 0), "o": u.edit._piece("pHim").duplicate()}
	u.edit._move(Vector2(40, 40), true)
	ok(u.holders.pHim.size == D.pHim.size + Vector2(40, 40), "a corner handle resizes (Alt: free)")
	u.edit.drag = null
	u.edit.scale_by("pHim", 1.05)
	ok(is_equal_approx(u.holders.pHim.scale.x, 1.05), "the wheel / + scales a piece")
	u.edit.reset_one("flog")
	ok(u.holders.flog.position == D.flog.position and u.holders.flog.scale == Vector2.ONE, "RESET THIS puts one piece back")
	u.edit.reset_all()
	var back: bool = true
	for pc in TX.PIECES:
		var h: Control = u.holders[pc[0]]
		if h.position != D[pc[0]].position or h.size != D[pc[0]].size or h.scale != Vector2.ONE or not h.visible:
			back = false
	ok(back, "RESET ALL puts every piece back")
	ok(LY.read(LAYOUT).get("pieces", {"x": 1}).is_empty(), "the layout is saved at once (RESET ALL: no pieces)")
	u.edit_hud(false)
	ok(u.edit == null, "DONE closes the editor")


## every hover on the screen is ours (Fight4Tip, never tooltip_text) and says something
func _tips(u) -> void:
	var Tip := preload("res://scripts/ui/fight4/Fight4Tip.gd")
	var n: int = 0
	var empty: int = 0
	var native: int = 0
	var stack: Array = [u]
	while not stack.is_empty():
		var c: Node = stack.pop_back()
		stack.append_array(c.get_children())
		if c is Control:
			if c.tooltip_text != "":
				native += 1
			if c.has_meta("f4tip"):
				n += 1
				if Tip.text_of(c).strip_edges().length() < 3:
					empty += 1
	ok(n >= 20 and empty == 0, "the hovers say something (%d hovers, %d empty)" % [n, empty])
	ok(native == 0, "no Godot default tooltip (%d)" % native)
