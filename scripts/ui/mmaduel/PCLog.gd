extends RefCounted
## Puncher's Chance screen (MMAPORT3, S607): web/flog.mjs - the fight log that stays (stage top right, never near the men): every
## card of every turn in plain words, his answer or why there was none, what came of it, the Guard and the meter payoffs. Built only
## from the engine's own event log up to what the screen has shown.

const K := preload("res://scripts/ui/mmaduel/PCKit.gd")
const W := preload("res://scripts/ui/mmaduel/PCWords.gd")
const RF := preload("res://scripts/ui/mmaduel/PCRuleFix.gd")   # RULEFIX1 D (taxed cost, knockdowns), F (a card that did nothing)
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


## REVIEWFIX1 (S608, web/flog.mjs answerWord): one outcome a card - his answer's word reads with what the card did
static func answer_word(slot: Dictionary, rc) -> String:
	if slot.has("gres"):
		return slot.gres
	if slot.get("baited", false):
		return "fooled by the feint"
	var w: String
	var cres = slot.get("cres")
	if cres == null:
		w = "no effect"
	elif cres == "FAIL":
		w = "beaten" if slot.get("fit", false) else "wrong answer"
	elif slot.get("miss", false):
		w = "not needed - it missed"
	elif slot.get("failed", false) or slot.get("ok", false):
		w = "made it harder"
	elif slot.has("dmg") and int(slot.dmg) > 0:
		w = "took some off"
	elif slot.has("dmg"):
		w = "blocked it"
	else:
		w = "stopped it"   # TOURNEY1B: no damage, no miss, no fail - the card was stopped (its line says "stopped"), whatever answered it
	return w + (", hit back " + str(slot.back) if int(slot.get("back", 0)) > 0 else "")


## S617 (the owner: "there is no log to explain the action"): a card with no contest says what changed between its first line and the next
static func did_word(a: Dictionary, b: Dictionary, p: int) -> String:
	var fa: Dictionary = a.f[p]
	var fb: Dictionary = b.f[p]
	if str(a.get("range", "")) != str(b.get("range", "")) and a.ground == null and b.ground == null:
		return "now at " + str(b.range)
	if int(fb.reads) > int(fa.reads):
		return "+" + str(int(fb.reads) - int(fa.reads)) + " Read"
	if int(fb.sta) > int(fa.sta):
		return "+" + str(int(fb.sta) - int(fa.sta)) + " breath"
	if int(fb.get("mom", 0)) > int(fa.get("mom", 0)):
		return "+" + str(int(fb.mom) - int(fa.mom)) + " momentum"
	return ""


## [{cls, bb}] - the page's lines (cls: turn you / him, good, bad, big, round, meter). REVIEWFIX1: (D1) his card shows only once
## it resolves or as "Read: <card>" - before that "ATTACK ?" / "NO ATTACK ?"; (D2/D3) one outcome a card, never an empty word;
## (D5) a fizzled card gets its own line with why; (D8) a pass at 0 breath says so. snaps: the screen's per-event snapshots.
static func lines(log: Array, upto: int, u, snaps = null) -> Array:
	var H: int = u.human
	var C: Dictionary = u.C.cards
	if snaps == null and u.get("snaps") != null:
		snaps = u.snaps
	var out: Array = []
	var ctx: Dictionary = {"turn": null, "slot": null, "start": null, "last": null}   # last: the snapshot before the event now read (RULEFIX1 F)
	var RR: Dictionary = u.R if u.get("R") != null else u.C.rules
	var nm := func(id) -> String:
		return W.nm(C[id]) if C.has(id) else str(id)
	var n: int = mini(upto, log.size())
	var flush := func(open: bool):
		var slot = ctx.slot
		var turn = ctx.turn
		if slot == null:
			return
		var c = C.get(slot.id)
		var atk: bool = c != null and c.tell == "ATTACK" and c.kind != "FEINT"
		var mine: bool = turn != null and turn.mine
		var who: String = K.bb("YOU" if mine else "HE", 16, K.YOU_T if mine else K.HIM_T) + " "
		if open and not mine:   # D1: his card has not resolved yet - only what the board shows
			var read: bool = turn != null and turn.read.has(slot.k)
			var what: String = ("Read: " + nm.call(slot.id)) if read else (("ATTACK" if c != null and c.tell == "ATTACK" else "NO ATTACK") + " ?")
			out.append({"cls": "him", "bb": who + what, "right": "", "subs": []})
			ctx.slot = null
			return
		if not slot.has("out") and slot.get("cres") != null and slot.cres != "FAIL" and not slot.has("gres"):
			slot.out = "stopped"
		if not slot.has("out") and slot.has("p") and slot.get("sn") != null and ctx.last != null:   # RULEFIX1 F
			var ew: String = RF.empty_why(c, slot.sn.f[slot.p], ctx.last.f[slot.p], RR)
			if ew != "":
				slot.out = ew
		if not open and not slot.has("out") and slot.has("p") and slot.get("sn") != null and ctx.last != null:   # S617: what a step, a breath, a study did
			slot.out = did_word(slot.sn, ctx.last, int(slot.p))
			if slot.out == "":
				slot.erase("out")
		var ans: String = ""
		if slot.has("react"):
			ans = ("your " if slot.react.p == H else "his ") + nm.call(slot.react.card) + (" (read)" if slot.react.read else "") + ": " + answer_word(slot, C.get(slot.react.card))
		elif atk and turn != null and not slot.get("fizz", false):
			if turn.answered:
				ans = "no answer: he had used his answer" if mine else "no answer: you had used your answer"
			else:
				ans = "he did not answer" if mine else "you did not answer"
		var res_col: Color = K.MUT
		if slot.get("good", false):
			res_col = Color("#e6e9ee")
		elif slot.get("bad", false):
			res_col = K.DMG
		var bb: String = who + nm.call(slot.id) + (K.cl(" " + ZW[slot.zone], K.MUT) if slot.zone != null else "")
		var fz: bool = slot.get("fizz", false) or str(slot.get("out", "")).begins_with("no effect")   # RULEFIX1 F: a "no effect" reason too   # the game's result column is 150 px: a fizzle's reason goes on its own line
		var right: String = K.cl(slot.out, res_col) if slot.has("out") and not fz else ""
		var subs: Array = []
		if fz:
			subs.append(K.cl(slot.out, K.WHY, 13))
		if ans != "":
			subs.append(K.cl(ans, K.WHY, 13))
		if slot.has("soak"):
			subs.append(K.cl(("your" if slot.soakP == H else "his") + " Guard took " + str(slot.soak) + (" (a takedown " + str(slot.ctrl) + " harder)" if slot.has("ctrl") else "") + " · " + str(slot.left) + " left", K.GUARD, 13))
		for t in slot.get("pays", []):
			subs.append(K.cl(t, K.GOLD, 13))
		out.append({"cls": "you" if mine else "him", "bb": bb, "right": right, "subs": subs})
		ctx.slot = null
	var slot_at := func(k: int, id) -> Dictionary:
		var x2 = ctx.turn.cards[k] if ctx.turn != null and k < ctx.turn.cards.size() else null
		return {"id": id if id != null else (x2[0] if x2 != null else "?"), "zone": x2[1] if x2 != null and x2.size() > 1 and x2[1] != "" else null, "k": k}
	for i in n:
		var e: Dictionary = log[i]
		ctx.last = snaps[i - 1] if snaps != null and i > 0 and i - 1 < snaps.size() else null
		match e.t:
			"START":
				ctx.start = e
			"COMMIT":
				flush.call(false)
				var mine2: bool = e.p == H
				var cards: Array = []
				for x in str(e.get("cards", "")).split(" ", false):
					cards.append(x.split(":"))
				ctx.turn = {"mine": mine2, "cards": cards, "answered": false, "k": -1, "read": {}}
				var st0 = ctx.start
				var dry: String = ""
				if cards.is_empty() and st0 != null and st0.p == e.p and int(st0.sta) == 0:   # D8: the rules let him rest; the bot chose to pass
					dry = " with 0 breath" if mine2 else " with 0 breath (he rests)"
				out.append({"cls": "turn", "bb": K.bb(("YOUR TURN" if mine2 else "HIS TURN") + ("" if not cards.is_empty() else " · passed" + dry), 16, K.YOU_T if mine2 else K.HIM_T)})
			"SLOT":
				flush.call(false)
				ctx.slot = slot_at.call(int(e.k), e.card)
				ctx.slot.p = int(e.p)
				ctx.slot.sn = snaps[i] if snaps != null and i < snaps.size() else null
				if ctx.turn != null:
					ctx.turn.k = int(e.k)
			"FIZZLE":   # D5: no SLOT comes before a fizzle - the card gets its own line, with why
				flush.call(false)
				var k2: int = (ctx.turn.k + 1) if ctx.turn != null else 0
				if ctx.turn != null:
					ctx.turn.k = k2
				ctx.slot = slot_at.call(k2, e.card)
				ctx.slot.fizz = true
				var sn = snaps[i] if snaps != null and i < snaps.size() else null
				ctx.slot.out = "fizzled: " + W.fizzle_why(C[e.card], str(e.at), sn.range if sn != null else null, int(sn.f[e.p].sta) if sn != null else 99, int(sn.f[e.p].mom) if sn != null else 9, RF.fizzle_extra(RR, sn, int(e.p), C[e.card], H) if sn != null else {"mine": int(e.p) == H})
			"READ":
				if ctx.turn != null:
					ctx.turn.read[int(e.k)] = true
			"REACT":
				if ctx.slot != null:
					ctx.slot.react = {"p": e.p, "card": e.card, "read": e.read}
					if ctx.turn != null:
						ctx.turn.answered = true
			"GUARD_SET":
				if ctx.slot != null and e.by != "passive":
					ctx.slot.gres = "up (" + str(e.n) + ")"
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
						flush.call(false)
					if ctx.slot != null:
						if not ctx.slot.has("pays"):
							ctx.slot.pays = []
						ctx.slot.pays.append(t)
					else:
						out.append({"cls": "meter", "bb": K.cl(t, K.GOLD, 13)})
			"CONTEST":
				if ctx.slot != null:
					ctx.slot.cres = e.res
					ctx.slot.fit = e.fit
			"CRIT":
				if ctx.slot != null:
					ctx.slot.crit = true
			"DMG":
				if ctx.slot != null and ctx.turn != null:
					var attacker: bool = (e.p == H) == ctx.turn.mine
					if attacker:
						ctx.slot.dmg = e.d
						ctx.slot.out = (("CRIT " if ctx.slot.get("crit", false) else "HIT ") + str(e.d)) if e.d > 0 else "blocked"
						if e.d > 0:
							ctx.slot.good = ctx.turn.mine
							ctx.slot.bad = not ctx.turn.mine
					else:
						ctx.slot.back = int(ctx.slot.get("back", 0)) + e.d
			"MISS":
				if ctx.slot != null:
					ctx.slot.miss = true
					ctx.slot.out = "missed (" + str(e.hit) + "% to hit)"
			"FAILED":
				if ctx.slot != null:
					ctx.slot.failed = true
					ctx.slot.out = "failed (" + str(e.ch) + "%)"
			"CONTROL_OK":
				if ctx.slot != null:
					ctx.slot.ok = true
					var is_sub: bool = C.has(e.card) and C[e.card].kind == "SUB"
					ctx.slot.out = ("sub " + str(e.sub) + "/3") if is_sub else (W.pos_name(e.pos).to_lower() if e.get("pos") else "worked")
			"BAITED":
				if ctx.slot != null:
					ctx.slot.baited = true
					ctx.slot.out = "he bit: +1 momentum" if ctx.turn != null and ctx.turn.mine else "you bit: +1 his momentum"
			"KNOCKDOWN":
				flush.call(false)
				var kw: Dictionary = preload("res://scripts/ui/mmaduel/PCFix2.gd").kd_words(log, i, H)   # REVIEWFIX2 3: a knockout says KNOCKOUT
				out.append({"cls": "big", "bb": K.cl(kw.title + " · " + kw.sub, K.GOLD)})
			"LIMPING":
				flush.call(false)
				out.append({"cls": "big", "bb": K.cl(("YOU ARE" if e.p == H else "HE IS") + " LIMPING", K.GOLD)})
			"REF_STANDUP":
				flush.call(false)
				out.append({"cls": "big", "bb": K.cl("REFEREE: STAND UP", K.GOLD)})
			"ROUND_END":
				flush.call(false)
				out.append({"cls": "round", "bb": "[center]" + K.bb("END OF ROUND " + str(e.r), 16, K.MUT) + "[/center]"})
			"END":
				flush.call(false)
	# the trailing card is still open (his question pending) when nothing but a Read / the answer prompt follows its SLOT
	var open: bool = ctx.slot != null and not ctx.slot.get("fizz", false)
	if open:
		var j: int = n - 1
		while j >= 0 and log[j].t != "SLOT":
			if log[j].t != "READ" and log[j].t != "RXOPP" and not (log[j].t == "METER" and log[j].get("why") == "read"):   # ANSWER3: a Read's chain link is pending too
				open = false
				break
			j -= 1
	var asked = u.get("q")   # S617: open only while the player is asked about THIS card; a card that plays is named
	if open and (asked == null or n < log.size() or not (str(asked.t) in ["read", "react"]) or int(asked.k) != int(ctx.slot.k)):
		open = false
	ctx.last = snaps[n - 1] if snaps != null and n > 0 and n - 1 < snaps.size() else null
	flush.call(open)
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
	# FIVEFIX1: the cards the hand dropped (the engine's own pick), each at its place in the log
	var dr: Array = u.get("drops") if u.get("drops") != null else []
	for i in range(dr.size() - 1, -1, -1):
		if dr[i].at <= upto:
			L.insert(mini(lines(log, dr[i].at, u).size(), L.size()), {"cls": "dlog", "bb": K.cl("you dropped " + str(dr[i].name) + " (your hand holds 7)", K.MUT)})
	var nt: Array = u.get("notes") if u.get("notes") != null else []   # RULEFIX1 B: an answer his hidden card forbade, after that card's line
	for i in range(nt.size() - 1, -1, -1):
		if nt[i].at <= upto:
			L.insert(mini(lines(log, nt[i].at, u).size(), L.size()), {"cls": "dlog", "bb": K.cl(str(nt[i].text), K.WHY)})
	for l in L.slice(maxi(0, L.size() - (400 if Hd > 280 and u.get("end_log") else 60))):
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
