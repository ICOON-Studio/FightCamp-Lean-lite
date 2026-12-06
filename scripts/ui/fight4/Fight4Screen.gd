extends Control
## GODOTFIGHT1B (S596): PUNCHER'S CHANCE - the fight he plays on the test page (proto/twohands/fight4.html), as a Godot screen
## on the HUD he picked (ops/previews/s596_hud/hud_ac_1080.png). You are fighter 0 (blue), the house bot (oddsBot level 1
## or 2) is fighter 1. The rules and the bot are scripts/rules/fight4 (GODOTFIGHT1A, matched bout for bout to the page);
## nothing here decides a punch. This file is the flow: pick -> lead / answer / react / corner -> the lines played back one
## beat at a time -> CONTINUE -> ... -> the end. The bot thinks on a thread, so the screen never freezes.
## Every button calls a function here (lead_done, answer_done, react_done, corner_done, go_on, start_bout, fight_again,
## back) or in Fight4Hand; tests/fight4_screen_test.gd calls the same ones.

const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")
const Beats := preload("res://scripts/ui/fight4/Fight4Beats.gd")
const Hud := preload("res://scripts/ui/fight4/Fight4Hud.gd")
const Ring := preload("res://scripts/ui/fight4/Fight4Ring.gd")
const Hand := preload("res://scripts/ui/fight4/Fight4Hand.gd")
const Answer := preload("res://scripts/ui/fight4/Fight4Answer.gd")
const Over := preload("res://scripts/ui/fight4/Fight4Over.gd")
const Show := preload("res://scripts/ui/fight4/Fight4Show.gd")
const Sound := preload("res://scripts/ui/fight4/Fight4Sound.gd")
const Panels := preload("res://scripts/ui/fight4/Fight4Panels.gd")
const Bottom := preload("res://scripts/ui/fight4/Fight4Bottom.gd")
const Tip := preload("res://scripts/ui/fight4/Fight4Tip.gd")
const CareerMode := preload("res://scripts/ui/fight4/Fight4CareerMode.gd")
const D := preload("res://scripts/rules/fight4/F4Data.gd")
const C := preload("res://scripts/rules/fight4/F4Core.gd")
const R := preload("res://scripts/rules/fight4/F4Rules.gd")
const Bot := preload("res://scripts/rules/fight4/F4Bot.gd")

signal picked(v)

## GODOTFIGHT4: tests set {beat_s, auto_me, use_thread} here before a career fight night opens the screen
static var test_auto: Dictionary = {}

var G: Dictionary = {}
var bot
var rnd
var S: Array = []          # the bars as they were at the line being shown (the rules run ahead)
var V: Dictionary = {}     # round, exchange, lead, score, knockdowns, range as shown
var HS := {"feint": {}, "hold": {}}   # feints and holds as PLAYED, per round
var seen := 0
var EX: Array = []
var held: Array = []
var fresh = null
var EXI = null
var ex_on = null
var tr_next = null
var ex_title := "LAST EXCHANGE"
var ex_sub := ""
var state := "pick"        # pick | lead | answer | react | corner | think | busy | continue | end
var pick_ids: Array = ["silk", "iron"]
var pick_level := 1
var seed_override := 0
var beat_s := 0.4          # a beat of an exchange appears every 0.4 s
var use_thread := true
var run_id := 0
var exchanges := 0
var bot_ms: Array = []
var ring: Control
var hud: Control
var left: Control
var hand: Control
var over_layer: Control
var tip   # TIPS1: Fight4Tip, the one hover panel, on top of everything
var lead_ui
var ans_ui
var over_ui
var show   # Fight4Show: what the ring plays for each line (GODOTFIGHT2)
var sound  # Fight4Sound (GODOTFIGHT3)
var panels # Fight4Panels: RINGSIDE + his picks (GODOTFIGHT3)
var stage: Control
var cm = null              # GODOTFIGHT4: Fight4CareerMode when the career's booked bout is fought here
var auto_me := false       # the house bot plays your corner too (tests, the trial)
var wm = null              # FIGHTNET2: Fight4Watch when an online bout is watched (no inputs; set before add_child)


func _ready() -> void:
	if ring == null:
		build()


func build() -> void:
	set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	mouse_filter = Control.MOUSE_FILTER_STOP
	var bg := ColorRect.new()
	bg.color = Kit.BG
	bg.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	bg.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(bg)
	stage = _area(self, Rect2(0, 0, 1920, 1080))   # GODOTFIGHT3: the 1920 stage, centred in a wider window (his 1920x945)
	get_viewport().size_changed.connect(_center)
	_center()
	ring = Ring.new()   # HUDC1: look C - the ring fills the stage, scaled as one piece (Fight4LookC)
	preload("res://scripts/ui/fight4/Fight4LookC.gd").ring_view(stage).add_child(ring)
	ring.build(preload("res://scripts/ui/fight4/Fight4LookC.gd").RING_H)
	preload("res://scripts/ui/fight4/Fight4LookC.gd").own_bg(ring)
	hud = Hud.new()
	stage.add_child(hud)
	hud.build()
	panels = Panels.new()
	stage.add_child(panels)
	panels.build()
	sound = Sound.new()
	show = Show.new(self)
	left = _area(stage, Kit.LEFT_R)
	hand = _area(stage, Kit.HAND_R)
	preload("res://scripts/ui/fight4/Fight4Shadows.gd").ground_hud(hand)   # GROUND1: the hand below the boots (FLOOR)
	over_layer = _area(stage, Rect2(0, 0, 1920, 1080))
	tip = Tip.new()
	stage.add_child(tip)
	tip.build()
	lead_ui = Hand.new(self)
	ans_ui = Answer.new(self)
	over_ui = Over.new(self)
	if cm != null:
		start_bout()   # career mode: no pick, the booked bout starts at once
	elif wm != null:
		wm.begin()
	else:
		show_pick()


## GODOTFIGHT4: before add_child - the career's booked bout (his boxer v the booked opponent) instead of the house pick
func career_open(main_node: Node, f: Dictionary) -> void:
	name = "Fight4Career"
	cm = CareerMode.new(self, main_node, f)
	beat_s = float(test_auto.get("beat_s", beat_s))
	auto_me = bool(test_auto.get("auto_me", false))
	use_thread = bool(test_auto.get("use_thread", use_thread))


func _center() -> void:
	if is_instance_valid(stage) and is_inside_tree():
		stage.position.x = maxf(0.0, floorf((get_viewport_rect().size.x - 1920.0) / 2.0))


func _area(parent: Control, r: Rect2) -> Control:
	var c := Control.new()
	c.position = r.position
	c.size = r.size
	c.mouse_filter = Control.MOUSE_FILTER_IGNORE
	parent.add_child(c)
	return c


static func _clear(c: Control) -> void:   # the same as the HUD's (NIGHTRED598, the 500-line rule)
	Hud._clear(c)


# ---- before and after the bout ----
func show_pick() -> void:
	run_id += 1
	sound.stop()
	state = "pick"
	G = R.new_game(pick_ids[0], pick_ids[1], 1)
	# THINKLIFE3 (THINKLIFE1 item 4): the pick is the house bout's - the ring drew the LAST bout's set (a women's career bout's
	# pictures) until start_bout set it; set it here, as start_bout does for a house bout
	Kit.she = false
	preload("res://scripts/ui/fight4/Fight4Set.gd").career(false, false)
	_reset_show()
	_clear(left)
	_clear(hand)
	_clear(over_layer)
	over_ui.pick(over_layer)


func choose_man(side: int, id: String) -> void:
	pick_ids[side] = id
	show_pick()


func choose_level(lv: int) -> void:
	pick_level = lv
	show_pick()


func start_bout() -> void:
	run_id += 1
	Kit.she = cm != null and cm.women()
	preload("res://scripts/ui/fight4/Fight4Set.gd").career(cm != null, Kit.she)   # WOMENART1: whose pictures, which corner colours
	var seed: int = seed_override if seed_override else randi_range(1, 999999999)
	if cm != null:
		cm.begin()
		seed = cm.seed
		panels.tape_line = cm.tape_line()
	else:
		G = R.new_game(pick_ids[0], pick_ids[1], seed)
	if G.T.corner and not auto_me:
		G.askCorner = [1, 0]
	bot = Bot.new(pick_level)
	rnd = D.rng_of(seed * 7 + 3)
	exchanges = 0
	bot_ms = []
	show.set_pace(beat_s / 0.4)
	_reset_show()
	sound.start()
	_clear(over_layer)
	_run(run_id)


func fight_again() -> void:
	show_pick()


func back() -> void:
	if cm != null:   # career mode: no way out of a booked bout but through it
		return
	leave()


func leave() -> void:
	run_id += 1
	sound.stop()
	if cm != null:
		name = "Fight4CareerDone"   # a new fight night the same frame opens its own screen
	queue_free()


func _reset_show() -> void:
	seen = 0
	EX = []
	held = []
	fresh = null
	EXI = null
	ex_on = null
	tr_next = null
	HS = {"feint": {}, "hold": {}}
	ex_title = "LAST EXCHANGE"
	ex_sub = ""
	live()
	panels.reset(G)
	hud.refresh(self)
	_draw_lanes()
	ring.idle(C.dist(G))


func live() -> void:
	V = {"d": C.dist(G), "lead": G.lead, "r": G.round, "x": G.ex + 1, "score": G.score.duplicate(), "rd": G.roundDealt.duplicate(), "kds": G.kds.duplicate(), "bell": 1 if G.over else 0}   # RESOLVE4B: bell 1 = the boxes show the judges' card, else the round's count
	S = []
	for f in G.f:
		S.append([f.head, f.body, f.st, f.gm, f.legs] if f.get("legsMax", 0) else [f.head, f.body, f.st, f.gm])   # KICKFIGHT2: the LEGS badge reads s[4], as the log snapshots do


# ---- the bout ----
func _run(id: int) -> void:
	while not G.over and id == run_id:
		var ph: String = G.phase
		if ph == "lead":
			if G.lead == 0 and not auto_me:
				lead_ui.reset()
				var plan = await _ask("lead", id)
				if id != run_id:
					return
				R.set_lead(G, plan)
			else:
				var bp = await _think("lead", id)
				if id != run_id:
					return
				R.set_lead(G, bp)
		elif ph == "answer":
			var a
			if G.cur.k == 0 or auto_me:
				a = await _think("answer", id)
			else:
				a = await _ask("answer", id)
			if id != run_id:
				return
			R.set_answer(G, a)
		elif ph == "react":
			var ch
			if G.win.who == 0 and not auto_me:
				show.react_fx(G)
				ch = await _ask("react", id)
			else:
				ch = await _think("react", id)
			if id != run_id:
				return
			R.react(G, ch)
		elif ph == "corner":
			ring.show_corner(true)
			sound.corner()
			var pk = await _ask("corner", id)
			ring.show_corner(false)
			if id != run_id:
				return
			R.set_corner(G, 0, pk)
		else:
			push_error("FIGHT4 screen: no phase to play: " + ph)
			return
		await _play_new(id)
	if id != run_id:
		return
	state = "end"
	sound.end(G)
	redraw()
	over_ui.end(over_layer)


func _ask(kind: String, id: int):
	state = kind
	redraw()
	while true:
		var v = await picked
		if id != run_id or state == kind:
			return v


func _think(kind: String, id: int):
	state = "think"
	redraw()
	await get_tree().process_frame
	var t0 := Time.get_ticks_msec()
	var res
	if use_thread:
		var th := Thread.new()
		th.start(_bot_call.bind(kind))
		while th.is_alive():
			await get_tree().process_frame
		res = th.wait_to_finish()
	else:
		res = _bot_call(kind)
	bot_ms.append(Time.get_ticks_msec() - t0)
	return res


func _bot_call(kind: String):
	match kind:
		"lead":
			return bot.lead(G, rnd)
		"answer":
			return bot.answer(G, rnd)
	return bot.react(G, rnd)


# ---- the buttons ----
func lead_done(plan: Dictionary) -> void:
	if state == "lead":
		picked.emit(plan)


func answer_done(a: Dictionary) -> void:
	if state == "answer" and not a.is_empty():
		picked.emit(a)


func react_done(ch: Dictionary) -> void:
	if state == "react":
		picked.emit(ch)


func corner_done(pick: String) -> void:
	if state == "corner":
		picked.emit(pick)


func go_on() -> void:
	if state == "continue":
		picked.emit(true)


func _unhandled_input(ev: InputEvent) -> void:
	if ev is InputEventKey and ev.pressed and ev.keycode in [KEY_SPACE, KEY_ENTER, KEY_KP_ENTER]:
		if state == "continue":
			get_viewport().set_input_as_handled()
			go_on()
		elif state == "end" and cm != null:   # GODOTFIGHT4: CONTINUE on the end panel
			get_viewport().set_input_as_handled()
			cm.finish()


# ---- playing back what happened: every new line, a beat at a time, the bars as they were then ----
func _wait(s: float) -> void:
	if ring.trace != null:   # EXCHFLOW1: the beat waits in the ring's trace, in ms at the page's pace
		ring.trace.append(["wait", s * 1000.0 / maxf(0.0001, ring.pace)])
	if s <= 0.0:
		await get_tree().process_frame
	else:
		await get_tree().create_timer(s).timeout


func _play_new(id: int) -> void:
	state = "busy"
	redraw()
	var L: Array = G.log
	while seen < L.size():
		if id != run_id: return
		var e: Dictionary = L[seen]
		var nx: Dictionary = L[seen + 1] if seen + 1 < L.size() else {}
		if Beats.has(e, "start") and not Beats.has(e, "round"):   # the rules flag END OF ROUND as a start: it closes the old row instead
			fresh = {"r": e.r, "x": e.x}
			exchanges += 1
			ring.hurt_now = [false, false]   # EXCHFLOW2: a new exchange - who was hurt is read again from the bars
		if e.has("combo"):
			EXI = {"combo": e.combo, "feint": e.get("fk", 0), "k": e.lk}
		if Beats.has(e, "feint") and Beats.has(e, "note"):
			HS.feint[e.k] = e.r
		show.line_fx(e)
		sound.line(e)
		panels.line(e, G)
		panels.booth.rs.feed(e, S, G)   # RESOLVE1: the beat starts with its picture
		if Beats.has(e, "clinch"):
			if not HS.hold.has(e.k):
				HS.hold[e.k] = {}
			HS.hold[e.k][e.r] = int(HS.hold[e.k].get(e.r, 0)) + 1
		var trf := is_same(tr_next, e)
		if Beats.has(e, "p"):
			if not trf and Show.is_trade(L, seen):
				tr_next = nx
			ex_on = e
			_ex_add(e, trf)
			_draw_lanes()
			await show.punch(e, nx, L, seen)
		elif e.has("step"):
			await show.step(e)
		elif Beats.has(e, "clinch"):
			await show.clinch(e)
		elif Beats.has(e, "note") and Show.chain_next(L, seen):   # EXCHFLOW1: a note inside one combination (a feint, "covers up") holds nothing
			await _wait(0.0)
		else:
			await _wait(beat_s * (1.0 if (e.has("lead") or Beats.has(e, "round")) else 0.4))
		await panels.booth.rs.held()   # RESOLVE1: the beat ends before the bars move
		if id != run_id: return
		panels.after(e, G)   # NARREXE1: the booth speaks after the picture (the web booth's line())
		if e.has("s"):
			S = e.s
			var ld = e.v.lead if (e.has("lead") or Beats.has(e, "round") or Beats.has(e, "end")) else V.lead
			V = {"d": e.d, "lead": ld, "r": e.r, "x": e.x, "score": e.v.score, "rd": e.v.rd, "kds": e.v.kds, "bell": 1 if (Beats.has(e, "round") or Beats.has(e, "end")) else 0}   # RESOLVE4B: the bell and the end line carry the judges' card
		if e.has("lead") and e.get("was", null) != null and e.lead != e.was:
			hud.refresh(self)
			show.lead_fx(e)
		ex_on = null
		if Beats.has(e, "p") or e.has("lead") or Beats.has(e, "kd") or Beats.has(e, "round") or Beats.has(e, "note"):
			_ex_add(e, trf)
			if trf:
				tr_next = null
		if Beats.has(e, "round") and int(e.r) < int(G.T.rounds):   # the next round's first exchange gets its own row
			fresh = {"r": int(e.r) + 1, "x": 1}
			exchanges += 1
		_draw_lanes()
		if not (e.has("lead") and e.get("was", null) != null and e.lead != e.was):
			hud.refresh(self)
		seen += 1
	ex_title = "LAST EXCHANGE"
	_draw_lanes()
	var last: Dictionary = L[seen - 1] if seen else {}
	if last.has("lead") or Beats.has(last, "round") or Beats.has(last, "end"):
		state = "continue"
		redraw()
		if not auto_me:
			await picked
		if id != run_id:
			return
	live()
	hud.refresh(self)
	if not G.over:
		ring.idle(C.dist(G))


## a line goes into the beat row; his step or answer alone does not wipe the last exchange (S587): it waits in held
func _ex_add(e: Dictionary, tr: bool) -> void:
	var main := Beats.has(e, "p") or e.has("lead") or Beats.has(e, "kd") or Beats.has(e, "round")
	if fresh != null and not main:
		for x in held:
			if is_same(x.e, e):
				return
		held.append({"e": e, "tr": false})
		return
	if fresh != null:
		ex_title = "THIS EXCHANGE"
		ex_sub = "round %s, exchange %s" % [D.num(fresh.r), D.num(fresh.x)]   # HUDC5 (critic 4 item 5)
		EX = held
		held = []
		fresh = null
	for x in EX:
		if is_same(x.e, e):
			return
	EX.append({"e": e, "tr": tr})


func _draw_lanes() -> void:
	var data := Beats.lanes(Beats.tiles(EX), {"G": G, "ME": 0, "HE": 1, "EXI": EXI, "exOn": ex_on, "S": S})
	# HUDC5 (critic 4 item 5: "during a playing exchange the strip header says THE EXCHANGE - ROUND 1, EXCHANGE 2 (not LAST)")
	hud.lanes(data, "THE EXCHANGE" if state == "busy" and fresh == null else ex_title, ex_sub, str(G.f[1].n))


## his punches thrown so far this exchange (his hidden cards turn over as they are played)
func his_thrown() -> Array:
	var out: Array = []
	for x in EX:
		if Beats.has(x.e, "p") and x.e.k == 1 and not x.tr:
			out.append(x.e.id)
	return out


# ---- the bottom of the screen (Fight4Bottom) ----
func redraw() -> void:
	Bottom.redraw(self)


func lay_cards(h: Control, cards: Array) -> void:
	Bottom.lay_cards(h, cards)
