extends RefCounted
## Puncher's Chance screen (MMAPORT3, S607): web/flog.mjs - the fight log that stays (stage top right, never near the men): every
## card of every turn in plain words, his answer or why there was none, what came of it, the Guard and the meter payoffs. Built only
## from the engine's own event log up to what the screen has shown.

const K := preload("res://scripts/ui/mmaduel/PCKit.gd")
const W := preload("res://scripts/ui/mmaduel/PCWords.gd")
const ZW := {"HEAD": "head", "BODY": "body", "LEGS": "legs"}


static func pay_words(e: Dictionary, mine: bool):
	var Y: String = "YOUR " if mine else "HIS "
	var him: String = "he" if mine else "you"
	var his: String = "his" if mine else "your"
	var n: String = str(e.n)
	var t = {"COMBO|dmg": "COMBO CHAIN: +" + n + " damage", "COMBO|rhythm": "COMBO CHAIN: +1 point",
		"CHOP|legs": "CHOP: " + him + " get" + ("s" if mine else "") + " " + n + " breath less back", "CHOP|step": "CHOP: " + his + " step costs +" + n + " breath",
		"CHOP|slip": "CHOP: " + his + " slip costs +" + n + " breath", "CHOP|kick": "CHOP: " + his + " kick costs +" + n + " breath",
		"CONTROL|escape": "CONTROL: " + his + " escape costs +" + n + " breath", "CONTROL|drain": "CONTROL: " + him + " lose" + ("s" if mine else "") + " " + n + " breath underneath",
		"CONTROL|ride": "CONTROL: the referee waits one more turn",
		"THREAT|sub": "SUBMISSION THREAT: the submission counts double", "THREAT|tried": "SUBMISSION THREAT: spent on the try"}.get(str(e.kind) + "|" + str(e.what))
	return Y + t if t != null else null


## [{cls, bb}] - the page's lines (cls: turn you / him, good, bad, big, round, meter)
static func lines(log: Array, upto: int, u) -> Array:
	var H: int = u.human
	var C: Dictionary = u.C.cards
	var out: Array = []
	var ctx: Dictionary = {"turn": null, "slot": null}
	var nm := func(id) -> String:
		return W.nm(C[id]) if C.has(id) else str(id)
	var flush := func():
		var slot = ctx.slot
		var turn = ctx.turn
		if slot == null:
			return
		var c = C.get(slot.id)
		var atk: bool = c != null and c.tell == "ATTACK" and c.kind != "FEINT"
		var ans: String = ""
		if slot.has("react"):
			ans = ("your " if slot.react.p == H else "his ") + nm.call(slot.react.card) + (" (read)" if slot.react.read else "") + ": " + str(slot.get("res", ""))
		elif atk and turn != null:
			if turn.answered:
				ans = "no answer: he had used his one answer" if turn.mine else "no answer: you had used your one answer"
			else:
				ans = "he did not answer" if turn.mine else "you did not answer"
		var mine: bool = turn != null and turn.mine
		var res_col: Color = K.MUT
		if slot.get("good", false):
			res_col = Color("#e6e9ee")
		elif slot.get("bad", false):
			res_col = K.DMG
		var bb: String = K.bb("YOU" if mine else "HE", 16, K.YOU_T if mine else K.HIM_T) + " " + nm.call(slot.id) + (K.cl(" " + ZW[slot.zone], K.MUT) if slot.zone != null else "")
		var right: String = K.cl(slot.out, res_col) if slot.has("out") else ""
		var subs: Array = []
		if ans != "":
			subs.append(K.cl(ans, K.WHY, 13))
		if slot.has("soak"):
			subs.append(K.cl(("your" if slot.soakP == H else "his") + " Guard took " + str(slot.soak) + (" (a takedown / sub " + str(slot.ctrl) + " harder)" if slot.has("ctrl") else "") + " · " + str(slot.left) + " left", K.GUARD, 13))
		for t in slot.get("pays", []):
			subs.append(K.cl(t, K.GOLD, 13))
		out.append({"cls": "you" if mine else "him", "bb": bb, "right": right, "subs": subs})
		ctx.slot = null
	for i in mini(upto, log.size()):
		var e: Dictionary = log[i]
		match e.t:
			"COMMIT":
				flush.call()
				var mine2: bool = e.p == H
				var cards: Array = []
				for x in str(e.get("cards", "")).split(" ", false):
					cards.append(x.split(":"))
				ctx.turn = {"mine": mine2, "cards": cards, "answered": false}
				out.append({"cls": "turn", "bb": K.bb(("YOUR TURN" if mine2 else "HIS TURN") + ("" if not cards.is_empty() else " · passed"), 16, K.YOU_T if mine2 else K.HIM_T)})
			"SLOT":
				flush.call()
				var x2 = ctx.turn.cards[e.k] if ctx.turn != null and e.k < ctx.turn.cards.size() else null
				ctx.slot = {"id": x2[0] if x2 != null else "?", "zone": x2[1] if x2 != null and x2.size() > 1 and x2[1] != "" else null}
			"REACT":
				if ctx.slot != null:
					ctx.slot.react = {"p": e.p, "card": e.card, "read": e.read}
					if ctx.turn != null:
						ctx.turn.answered = true
			"GUARD_SET":
				if ctx.slot != null and e.by != "passive":
					ctx.slot.res = "up (" + str(e.n) + ")"
			"GUARD_SOAK":
				if ctx.slot != null:
					ctx.slot.soak = int(ctx.slot.get("soak", 0)) + e.d
					ctx.slot.left = e.left
					ctx.slot.soakP = e.p
					if e.zone == "CONTROL":
						ctx.slot.ctrl = e.ctrl
			"METER_PAY":
				var t = pay_words(e, e.p == H)
				if t != null:
					if e.what == "legs" or e.what == "drain":
						flush.call()
					if ctx.slot != null:
						if not ctx.slot.has("pays"):
							ctx.slot.pays = []
						ctx.slot.pays.append(t)
					else:
						out.append({"cls": "meter", "bb": K.cl(t, K.GOLD, 13)})
			"CONTEST":
				if ctx.slot != null:
					ctx.slot.res = "stopped it" if e.res == "FULL" else ("took some off" if e.res == "PARTIAL" else ("beaten" if e.fit else "wrong answer"))
			"CRIT":
				if ctx.slot != null:
					ctx.slot.crit = true
			"DMG":
				if ctx.slot != null and ctx.turn != null:
					var attacker: bool = (e.p == H) == ctx.turn.mine
					if attacker:
						ctx.slot.out = (("CRIT " if ctx.slot.get("crit", false) else "HIT ") + str(e.d)) if e.d > 0 else "blocked"
						if e.d > 0:
							ctx.slot.good = ctx.turn.mine
							ctx.slot.bad = not ctx.turn.mine
					else:
						ctx.slot.res = str(ctx.slot.get("res", "stopped it")) + ", hit back " + str(e.d)
			"MISS":
				if ctx.slot != null:
					ctx.slot.out = "missed (" + str(e.hit) + "%)"
			"FAILED":
				if ctx.slot != null:
					ctx.slot.out = "failed (" + str(e.ch) + "%)"
			"FIZZLE":
				if ctx.slot != null:
					ctx.slot.out = "fizzled"
			"CONTROL_OK":
				if ctx.slot != null:
					ctx.slot.out = ("sub " + str(e.sub) + "/3") if e.get("sub") != null else (W.pos_name(e.pos).to_lower() if e.get("pos") else "worked")
			"BAITED":
				if ctx.slot != null:
					ctx.slot.out = "he bit: +1 momentum"
			"KNOCKDOWN":
				flush.call()
				out.append({"cls": "big", "bb": K.cl("KNOCKDOWN · " + ("he is down" if e.p == H else "you are down"), K.GOLD)})
			"LIMPING":
				flush.call()
				out.append({"cls": "big", "bb": K.cl(("YOU ARE" if e.p == H else "HE IS") + " LIMPING", K.GOLD)})
			"REF_STANDUP":
				flush.call()
				out.append({"cls": "big", "bb": K.cl("REFEREE: STAND UP", K.GOLD)})
			"ROUND_END":
				flush.call()
				out.append({"cls": "round", "bb": "[center]" + K.bb("END OF ROUND " + str(e.r), 16, K.MUT) + "[/center]"})
			"END":
				flush.call()
	flush.call()
	return out


static func render(holder: Control, log: Array, upto: int, u) -> void:
	K.clear(holder)
	var Wd: float = holder.size.x
	var Hd: float = holder.size.y
	K.box(holder, Rect2(Vector2.ZERO, holder.size), Color(0.051, 0.078, 0.133, 0.92), Color("#3a4a66"), [4, 0, 0, 0])
	var t := K.lab(holder, "FIGHT LOG", Vector2(12, 4), Vector2(Wd - 24, 24), "b", 20, K.MUT)
	t.mouse_filter = Control.MOUSE_FILTER_PASS
	K.tip(t, u.tip_for("res:FLOG"))
	var sc := ScrollContainer.new()
	sc.position = Vector2(12, 30)
	sc.size = Vector2(Wd - 18, Hd - 36)
	sc.horizontal_scroll_mode = ScrollContainer.SCROLL_MODE_DISABLED
	holder.add_child(sc)
	var v := VBoxContainer.new()
	v.custom_minimum_size = Vector2(Wd - 34, 0)
	v.add_theme_constant_override("separation", 2)
	sc.add_child(v)
	var L: Array = lines(log, upto, u)
	for l in L.slice(maxi(0, L.size() - 60)):
		var bb: String = l.bb
		for s in l.get("subs", []):
			bb += "\n    " + s
		var r := K.rt(v, bb, Rect2(0, 0, Wd - 34, 18), 14, K.TXT)
		r.custom_minimum_size = Vector2(Wd - 34, 0)
		if l.has("right") and l.right != "":   # the result, right-aligned on the card's line (the page's float: right)
			K.rt(r, l.right, Rect2(Wd - 34 - 150, 0, 150, 20), 14, K.TXT, 2, false)
		if l.cls != "turn" and l.cls != "round":
			K.box(r, Rect2(0, 0, Wd - 34, 1), Color("#1d2840"))
	sc.ready.connect(func(): _to_bottom(sc), CONNECT_ONE_SHOT)
	_to_bottom.call_deferred(sc)


static func _to_bottom(sc) -> void:   # untyped: a freed log must not error on the deferred call
	if is_instance_valid(sc):
		sc.scroll_vertical = int(sc.get_v_scroll_bar().max_value)
