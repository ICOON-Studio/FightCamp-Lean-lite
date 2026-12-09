extends RefCounted
## Puncher's Chance screen (MMAPORT3, S607): web/play.mjs onTarget / onClick / onKey - what each click and key does. u = the screen.

const OP := preload("res://scripts/ui/mmaduel/PCOptions.gd")
const O := preload("res://scripts/rules/mmaduel/MDOdds.gd")
const B := preload("res://scripts/ui/mmaduel/PCBoard.gd")
const W := preload("res://scripts/ui/mmaduel/PCWords.gd")
const KDC := preload("res://scripts/ui/mmaduel/PCKdCost.gd")   # COMEBACK2: 2 places after a knockdown


## the player clicked him (head / body / legs), the floor or himself
static func on_target(u, t: String) -> void:
	var q = u.q
	if q == null or q.t != "commit" or u.busy:
		return
	var st: Dictionary = q.st
	var pi: int = q.pi
	u.last_t = t   # FIVEFIX1: the target last clicked
	if u.coach == 0:
		u.coach = 1
	u.hand_open = false
	u.msg = null
	if OP.plan_ap(st, u.draft) >= st.rules.ap or OP.plan_slots(st, u.draft) >= KDC.places_of(st, pi):
		var down: bool = KDC.places_of(st, pi) < int(st.rules.slots)
		u.msg = {"target": t, "text": ("You were knocked down: " + str(KDC.places_of(st, pi)) + " places this turn. GO - or click a card on your row to swap it.") if down else ("Your turn is full (" + str(st.rules.ap) + " points). GO - or click a card on your row to swap it.")}
		u.focus = -1
		u.rerender()
		return
	var opts: Array = OP.for_target(OP.plan_options(st, pi, u.draft), t)
	if opts.is_empty():
		u.msg = {"target": t, "text": _none_why(u, st, pi, t)}
		u.focus = -1
		u.rerender()
		return
	if not u.hints:   # S607: no hint - you pick the card yourself
		u.pick_t = t
		u.focus = -1
		u.rerender()
		return
	u.pick_t = ""
	u.draft.append({"iid": opts[0].iid, "zone": opts[0].zone, "target": t})
	u.focus = -1   # REVIEWFIX2 5: the next click adds; a click on the strip card swaps
	u.rerender()


static func _none_why(u, st: Dictionary, pi: int, t: String) -> String:
	var out: Array = []
	var seen: Dictionary = {}
	for iid in st.f[pi].hand + st.f[pi].basics:
		var c: Dictionary = O.card_of(st, iid)
		if c.kind == "REACTION" or seen.has(c.id):
			continue
		var hits: bool = false
		for z in (c.zones if not c.zones.is_empty() else [null]):
			if OP.target_of(c, z) == t:
				hits = true
		if not hits:
			continue
		seen[c.id] = true
		out.append("[b]" + str(c.name) + "[/b] " + OP.why_not(st, pi, u.draft, iid))
	var head: String = "After your strip, nothing reaches here:\n" if not u.draft.is_empty() else "Nothing reaches now:\n"   # REVIEWFIX1 D6
	return (head + "\n".join(out.slice(0, 4))) if not out.is_empty() else "No card for this in your hand."


static func _go_lines(st: Dictionary, pi: int, draft: Array) -> Dictionary:
	var out: Dictionary = {}
	var x: int = 0
	for i in draft.size():
		var d: Dictionary = draft[i]
		var c: Dictionary = O.card_of(st, d.iid)
		out[x] = B.num_line(c, OP.card_numbers(st, pi, draft.slice(0, i), d.iid, d.zone), d.zone)
		x += maxi(1, c.ap)
	return out


static func on_act(u, a: String) -> void:
	var p: PackedStringArray = a.split(":")
	var k: String = p[0]
	var v: String = p[1] if p.size() > 1 else ""
	var w: String = p[2] if p.size() > 2 else ""
	var q = u.q
	match k:
		"rules":
			if v != u.rules_key:
				u.set_rules(v)
				u.save_settings()
				u.show_pick()
			return
		"pick":
			u.pick_sel[v] = w
			u.show_pick()
			return
		"reseed":
			u.pick_sel.seed = str(randi_range(100000, 999999))
			u.show_pick()
			return
		"fight":
			var le = u.pick_ov.find_child("SeedIn", true, false) if u.pick_ov != null else null   # REVIEWFIX2 10: a typed No., else never the last bout's
			u.pick_sel.seed = preload("res://scripts/ui/mmaduel/PCFix2.gd").bout_number(str(u.pick_sel.get("shown", u.pick_sel.seed)), le.text if le != null else str(u.pick_sel.seed), str(u.last_fought))
			u.start(u.pick_sel.you, u.pick_sel.him, u.pick_sel.seed)
			return
		"rematch":
			u.start(u.ids[0], u.ids[1], u.seed)
			return
		"again":
			u.start(u.ids[0], u.ids[1], str(randi_range(100000, 999999)))
			return
		"picker":
			u.pick_sel = {"you": u.ids[0], "him": u.ids[1], "seed": str(randi_range(100000, 999999))}   # REVIEWFIX2 10: a new No.
			u.show_pick()
			return
		"helpclose":
			u.show_help(false)
			return
		"coachoff":
			u.coach = -2
			u.save_settings({"coach": "done"})
			u.rerender()
			return
		"coachagain":   # FIVEFIX1: HOW TO PLAY - SHOW ME AGAIN
			u.save_settings({"coach": "again"})
			u.coach = 0
			u.show_help(false)
			u.rerender()
			return
		"endlog":
			u.end_log = not u.end_log
			u.show_end()
			return
		"leave":
			u.to_menu()   # MMAPORT4: the pick screen's BACK goes to the main menu
			return
		"hint":
			u.hints = not u.hints
			u.save_settings()
			u.rerender()
			return
		"speed":
			u.speed = 2 if u.speed == 1 else (4 if u.speed == 2 else 1)
			u.fx.speed = u.speed
			u.save_settings()   # FIVEFIX1: SPEED remembered
			u.rerender()
			return
	if u.busy or q == null:
		return
	if q.t == "read" or q.t == "react":
		if k == "read" and q.t == "read":
			u.answer(int(v))
			return
		if k == "ans" or k == "take":
			var iid = int(v) if k == "ans" else null
			if q.t == "read":
				# RULEFIX1 B: the engine will not ask for an answer it cannot take (his hidden card forbade it): note it here
				if iid != null and not OP.answer_options(q.st, q.pi, q.k).any(func(i): return q.st.inst[i] == q.st.inst[iid]):
					u.ref_ans = {"act": q.st.actNo, "k": q.k, "id": q.st.inst[iid], "why": preload("res://scripts/ui/mmaduel/PCRuleFix.gd").refused_why(q.st, q.pi, q.k, iid)}
				u.pending = {"act": q.st.actNo, "k": q.k, "iid": iid}
				u.answer(null)
				return
			u.answer(iid)
			return
		if k == "goon":
			u.answer(null)
			return
	if q.t == "discard" and k == "drop":
		u.answer(int(v))
		return
	if q.t != "commit":
		return
	var st: Dictionary = q.st
	var pi: int = q.pi
	if k == "tgt":
		on_target(u, v)
		return
	if k == "pickadd" and u.pick_t != "":
		var t: String = u.pick_t
		var lst: Array = OP.target_opts(OP.plan_options(st, pi, u.draft), t, u.hints)
		if int(v) < lst.size():
			var o: Dictionary = lst[int(v)]
			u.draft.append({"iid": o.iid, "zone": o.zone, "target": t})
			u.focus = -1   # REVIEWFIX2 5: ADD, not swap
			if u.coach >= 0:
				u.coach = 2
		u.pick_t = ""
		u.rerender()
		return
	if k == "cancelpick":
		u.pick_t = ""
		u.rerender()
		return
	u.pick_t = ""
	match k:
		"slot":
			u.focus = -1 if u.focus == int(v) else int(v)
			u.hand_open = false
			u.msg = null
		"alt":
			if u.focus >= 0:
				var d: Dictionary = u.draft[u.focus]
				var alts: Array = OP.target_opts(OP.plan_options(st, pi, u.draft.slice(0, u.focus)), d.target, u.hints)
				if int(v) < alts.size():
					var o2: Dictionary = alts[int(v)]
					u.draft[u.focus] = {"iid": o2.iid, "zone": o2.zone, "target": d.target}
					u.draft = OP.repair(st, pi, u.draft)
					if u.focus >= u.draft.size():
						u.focus = -1
		"back":   # S608 owner: "add a back button to this menu" - close the slot panel, the card stays on the strip
			u.focus = -1
			u.msg = null
		"remove":
			if u.focus >= 0:
				u.draft.remove_at(u.focus)
				u.draft = OP.repair(st, pi, u.draft)
				u.focus = -1
		"hand":
			u.hand_open = not u.hand_open
			u.focus = -1
			u.msg = null
		"add":
			var opts: Array = OP.plan_options(st, pi, u.draft)
			if int(v) < opts.size():
				var o3: Dictionary = opts[int(v)]
				u.draft.append({"iid": o3.iid, "zone": o3.zone, "target": o3.target})
				u.focus = -1   # FIVEFIX1: the hand stays on screen
				u.hand_open = false
				if u.coach >= 0:
					u.coach = 2
		"go":
			if u.coach >= 0:
				u.coach = -2
				u.save_settings({"coach": "done"})
			u.go_lines = _go_lines(st, pi, u.draft)
			var plan: Array = []
			for d2 in u.draft:
				plan.append({"iid": d2.iid, "zone": d2.zone})
			u.draft = []
			u.focus = -1
			u.answer(plan)
			return
	u.rerender()


## keys: Space (faster / GO / GO ON), Escape (back), E (EDIT HUD); the editor's own keys while it is open
static func on_key(u, e: InputEventKey) -> bool:
	if u.edit != null and u.edit.key(e):
		return true
	if e.keycode == KEY_L and u.st != null and u.pick_ov == null and u.help_ov == null:   # HUDCLEAN1: the log window
		preload("res://scripts/ui/mmaduel/PCClean.gd").set_log(u, not bool(u.get_meta("log_open", false)))
		return true
	if e.keycode == KEY_E and not e.ctrl_pressed and u.st != null and u.pick_ov == null:
		u.edit_hud(u.edit == null)
		return true
	if u.help_ov != null and e.keycode == KEY_ESCAPE:
		u.show_help(false)
		return true
	if u.pick_ov != null and e.keycode == KEY_ESCAPE:
		u.to_menu()
		return true
	if u.pick_ov != null or u.help_ov != null:
		return false
	if e.keycode == KEY_SPACE:
		if u.busy:
			u.skip = true
			return true
		var q = u.q
		if q != null and q.t == "commit":   # REVIEWFIX1 D7: Space plays a strip; with an empty strip it does nothing - PASS is a click
			if u.draft.is_empty():
				u.msg = {"target": "", "text": "Your strip is empty: Space does nothing. To pass, click PASS."}
				u.rerender()
				return true
			on_act(u, "go")
			return true
		if q != null and q.t == "read" and q.st.plan.cards[q.k].tell != "ATTACK":
			u.answer(null)
			return true
	if e.keycode == KEY_ESCAPE and u.q != null and u.q.t == "commit":
		u.pick_t = ""
		u.focus = -1
		u.hand_open = false
		u.msg = null
		u.rerender()
		return true
	return false
