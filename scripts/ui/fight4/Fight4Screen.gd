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
const D := preload("res://scripts/rules/fight4/F4Data.gd")
const C := preload("res://scripts/rules/fight4/F4Core.gd")
const R := preload("res://scripts/rules/fight4/F4Rules.gd")
const Bot := preload("res://scripts/rules/fight4/F4Bot.gd")

signal picked(v)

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
var lead_ui
var ans_ui
var over_ui


func _ready() -> void:
	if ring == null:
		build()


func build() -> void:
	set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	mouse_filter = Control.MOUSE_FILTER_STOP
	var bg := ColorRect.new()
	bg.color = Kit.BG
	bg.size = Vector2(1920, 1080)
	add_child(bg)
	ring = Ring.new()
	add_child(ring)
	ring.build(620)
	hud = Hud.new()
	add_child(hud)
	hud.build()
	var bottom := Control.new()
	bottom.position = Vector2(0, 760)
	bottom.size = Vector2(1920, 320)
	bottom.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(bottom)
	left = _area(bottom, Rect2(24, 8, 456, 312))
	hand = _area(bottom, Rect2(496, 8, 1408, 312))
	over_layer = _area(self, Rect2(0, 0, 1920, 1080))
	lead_ui = Hand.new(self)
	ans_ui = Answer.new(self)
	over_ui = Over.new(self)
	show_pick()


func _area(parent: Control, r: Rect2) -> Control:
	var c := Control.new()
	c.position = r.position
	c.size = r.size
	c.mouse_filter = Control.MOUSE_FILTER_IGNORE
	parent.add_child(c)
	return c


static func _clear(c: Control) -> void:
	for ch in c.get_children():
		c.remove_child(ch)
		ch.queue_free()


# ---- before and after the bout ----
func show_pick() -> void:
	run_id += 1
	state = "pick"
	G = R.new_game(pick_ids[0], pick_ids[1], 1)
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
	var seed: int = seed_override if seed_override else randi_range(1, 999999999)
	G = R.new_game(pick_ids[0], pick_ids[1], seed)
	if G.T.corner:
		G.askCorner = [1, 0]
	bot = Bot.new(pick_level)
	rnd = D.rng_of(seed * 7 + 3)
	exchanges = 0
	bot_ms = []
	_reset_show()
	_clear(over_layer)
	_run(run_id)


func fight_again() -> void:
	show_pick()


func back() -> void:
	run_id += 1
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
	hud.refresh(self)
	_draw_lanes()
	ring.idle(C.dist(G))


func live() -> void:
	V = {"d": C.dist(G), "lead": G.lead, "r": G.round, "x": G.ex + 1, "score": G.score.duplicate(), "rd": G.roundDealt.duplicate(), "kds": G.kds.duplicate()}
	S = []
	for f in G.f:
		S.append([f.head, f.body, f.st, f.gm])


# ---- the bout ----
func _run(id: int) -> void:
	while not G.over and id == run_id:
		var ph: String = G.phase
		if ph == "lead":
			if G.lead == 0:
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
			if G.cur.k == 0:
				a = await _think("answer", id)
			else:
				a = await _ask("answer", id)
			if id != run_id:
				return
			R.set_answer(G, a)
		elif ph == "react":
			var ch
			if G.win.who == 0:
				ch = await _ask("react", id)
			else:
				ch = await _think("react", id)
			if id != run_id:
				return
			R.react(G, ch)
		elif ph == "corner":
			var pk = await _ask("corner", id)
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
	if state == "continue" and ev is InputEventKey and ev.pressed and ev.keycode in [KEY_SPACE, KEY_ENTER, KEY_KP_ENTER]:
		get_viewport().set_input_as_handled()
		go_on()


# ---- playing back what happened: every new line, a beat at a time, the bars as they were then ----
func _wait(s: float) -> void:
	if s <= 0.0:
		await get_tree().process_frame
	else:
		await get_tree().create_timer(s).timeout


func _play_new(id: int) -> void:
	state = "busy"
	redraw()
	var L: Array = G.log
	while seen < L.size():
		if id != run_id:
			return
		var e: Dictionary = L[seen]
		var nx: Dictionary = L[seen + 1] if seen + 1 < L.size() else {}
		if Beats.has(e, "start") and not Beats.has(e, "round"):   # the rules flag END OF ROUND as a start: it closes the old row instead
			fresh = {"r": e.r, "x": e.x}
			exchanges += 1
		if e.has("combo"):
			EXI = {"combo": e.combo, "feint": e.get("fk", 0), "k": e.lk}
		if Beats.has(e, "feint") and Beats.has(e, "note"):
			HS.feint[e.k] = e.r
			hud.moment("FEINT - HE BIT" if Beats.has(e, "bit") else "FEINT - NO BITE", Kit.PUR)
		if Beats.has(e, "clinch"):
			if not HS.hold.has(e.k):
				HS.hold[e.k] = {}
			HS.hold[e.k][e.r] = int(HS.hold[e.k].get(e.r, 0)) + 1
		if Beats.has(e, "warn"):
			hud.moment("POINT TAKEN" if e.warn > 1 else "WARNING", Kit.GOLD)
		if Beats.has(e, "kd"):
			hud.moment("KNOCKDOWN", Kit.GOLD)
		var trf := is_same(tr_next, e)
		if Beats.has(e, "p"):
			if not trf and _is_trade(L, seen):
				tr_next = nx
			ex_on = e
			_ex_add(e, trf)
			_draw_lanes()
			ring.punch(e.k, e.id, _out(e, nx), int(e.d))
			await _wait(beat_s)
			if e.res == "crit":
				hud.moment("CRITICAL", Kit.GOLD)
		elif e.has("step") or Beats.has(e, "clinch"):
			ring.idle(int(e.d))
			await _wait(beat_s * 0.75)
		else:
			await _wait(beat_s * (1.0 if (e.has("lead") or Beats.has(e, "round")) else 0.4))
		if id != run_id:
			return
		if e.has("s"):
			S = e.s
			var ld = e.v.lead if (e.has("lead") or Beats.has(e, "round") or Beats.has(e, "end")) else V.lead
			V = {"d": e.d, "lead": ld, "r": e.r, "x": e.x, "score": e.v.score, "rd": e.v.rd, "kds": e.v.kds}
		if e.has("lead") and e.get("was", null) != null and e.lead != e.was:
			hud.refresh(self)
			hud.moment("YOUR LEAD" if e.lead == 0 else str(G.f[1].n).to_upper() + " LEADS", Kit.BLUE if e.lead == 0 else Kit.RED)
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
		await picked
		if id != run_id:
			return
	live()
	hud.refresh(self)
	if not G.over:
		ring.idle(C.dist(G))


static func _out(e: Dictionary, nx: Dictionary) -> String:
	if e.res == "hit" or e.res == "crit":
		return "ko" if Beats.has(nx, "kd") or Beats.has(nx, "end") else "landed"
	if e.res == "slipped":
		return "rolled" if D.CARDS[e.id].line == "hook" else "slipped"
	if e.res == "miss":
		return "missed"
	return str(e.res)


## a trade in the log: his punch, then the punch of the man who answered "Trade" (fight4.html isTrade)
func _is_trade(L: Array, i: int) -> bool:
	var e: Dictionary = L[i]
	if i + 1 >= L.size():
		return false
	var nx: Dictionary = L[i + 1]
	if not Beats.has(e, "p") or not Beats.has(nx, "p") or nx.k == e.k or nx.r != e.r or nx.x != e.x:
		return false
	if _out(nx, L[i + 2] if i + 2 < L.size() else {}) == "ko":
		return false
	for j in range(i - 1, -1, -1):
		var l: Dictionary = L[j]
		if l.r != e.r or l.x != e.x:
			return false
		if Beats.has(l, "note") and l.get("k", -1) == nx.k and str(l.t).contains(" answers: Trade"):
			return true
		if Beats.has(l, "start"):
			return false
	return false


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
		ex_sub = "round %s - exchange %s of %s" % [D.num(fresh.r), D.num(fresh.x), D.num(G.T.exch)]
		EX = held
		held = []
		fresh = null
	for x in EX:
		if is_same(x.e, e):
			return
	EX.append({"e": e, "tr": tr})


func _draw_lanes() -> void:
	var data := Beats.lanes(Beats.tiles(EX), {"G": G, "ME": 0, "HE": 1, "EXI": EXI, "exOn": ex_on, "S": S})
	hud.lanes(data, ex_title, ex_sub, str(G.f[1].n))


## his punches thrown so far this exchange (his hidden cards turn over as they are played)
func his_thrown() -> Array:
	var out: Array = []
	for x in EX:
		if Beats.has(x.e, "p") and x.e.k == 1 and not x.tr:
			out.append(x.e.id)
	return out


# ---- the bottom of the screen ----
func redraw() -> void:
	_clear(left)
	_clear(hand)
	var him := str(G.f[1].n).to_upper()
	match state:
		"lead":
			lead_ui.draw(left, hand)
		"answer":
			ans_ui.draw_answer(left, hand)
		"react":
			ans_ui.draw_react(left, hand)
		"corner":
			ans_ui.draw_corner(left, hand)
		"think", "busy", "continue":
			if G.cur != null and G.cur.k == 1 and G.phase != "lead":
				ans_ui.coming(left, him + " THROWS", "", Kit.RED)
			elif G.cur != null and G.cur.k == 0 and EXI != null and G.phase != "lead":
				_mine(left)
			elif state == "think":
				Kit.put(left, him + " LEADS", 22, Kit.RED, Rect2(12, 0, 440, 30))
				Kit.put(left, "he is choosing", 14, Kit.DIM, Rect2(12, 30, 440, 22), HORIZONTAL_ALIGNMENT_LEFT, "semi")
			if state == "think":
				Kit.put(hand, him + " IS CHOOSING . . .", 22, Kit.DIM, Rect2(0, 110, 1408, 40), HORIZONTAL_ALIGNMENT_CENTER)
			elif state == "continue":
				var b := Kit.button("CONTINUE", 30, Kit.GOLD, Kit.INK, go_on, "Space or Enter")
				b.name = "Continue"
				b.position = Vector2(524, 86)
				b.size = Vector2(360, 76)
				hand.add_child(b)
				Kit.put(hand, "Space or Enter", 16, Kit.DIM, Rect2(524, 168, 360, 26), HORIZONTAL_ALIGNMENT_CENTER, "semi")


func _mine(l: Control) -> void:
	Kit.put(l, "YOUR COMBINATION", 22, Kit.BLUE, Rect2(12, 0, 440, 30))
	var x := 12.0
	for id in EXI.combo:
		var s := Kit.slot({"art": id, "name": D.CARDS[id].n, "sub": "SPEED %d - %s" % [Kit.speed(D.CARDS[id]), str(D.CARDS[id].zone).to_upper()]}, Answer.SLOT)
		s.position = Vector2(x, 76)
		l.add_child(s)
		x += Answer.SLOT.x + 8


## cards along the bottom: up to 230 wide, as many as fit in one row
func lay_cards(h: Control, cards: Array) -> void:
	var n := cards.size()
	if n == 0:
		return
	var w := minf(230.0, (h.size.x - 10.0 * (n - 1)) / n)
	for i in n:
		var c := Kit.card(cards[i], Vector2(w, 284))
		c.position = Vector2(i * (w + 10), 26)
		c.name = "Card%d" % i
		h.add_child(c)
