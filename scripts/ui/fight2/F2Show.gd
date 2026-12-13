extends RefCounted
## FIGHT2PORT3B: ONE THING THAT HAPPENED, on the screen (app.mjs show): the picture (F2Ring), the bars, the number, the stamp, the
## line of the log, this turn's tile - and the page's own wait after each. The rules have already decided it all.

const Fight := preload("res://scripts/rules/fight2/F2Fight.gd")
const Text := preload("res://scripts/rules/fight2/F2Text.gd")
const Words := preload("res://scripts/rules/fight2/F2Words.gd")
const Fx := preload("res://scripts/ui/fight2/F2Fx.gd")
const STRIKES := ["punch", "kick", "knee", "elbow"]
const FALLS := {"shot": "TAKEDOWN", "trip": "TAKEDOWN", "slam": "SLAM", "sprawl": "SPRAWL", "sweep": "SWEEP", "pull": "PULLS GUARD", "matreturn": "BACK DOWN"}
const PLACES := {"side": "side control", "mount": "mount", "back": "the back", "guard": "guard"}

var scr = null   # F2Screen


func _mark(r: String, c: String, d: int = 0) -> void:
	if scr.chain.is_empty():
		return
	var t: Dictionary = scr.chain[-1]
	t.hide = false
	t.r = r
	t.c = c
	t.d = int(t.get("d", 0)) + d


## one thing that happened: the picture, the bars, the number, the line (app.mjs show)
func event(e: Dictionary, log: Array, i: int) -> void:
	var w: String = str(e.w) if e.get("w") != null else ""
	var m: Dictionary = scr.v.get(w, {})
	var mine := w == "A"
	var side := "you" if mine else "him"
	var tile: Dictionary = scr.chain[-1] if not scr.chain.is_empty() else {}
	var has_tile := not tile.is_empty()
	var line = Words.words(e, "A", scr.names)
	# his attack stays a hint until it lands or is stopped (Film Study shows the card)
	var p = scr.s.pend
	var hidden: bool = e.t == "play" and not mine and scr.s.phase == "answer" and p != null and p.get("u") == e.get("u") \
		and str(Text.card(e.id).type) == "Attack" and not Fight.has(scr.s.f.A, "Film Study") and Fight.attr(scr.s.f.A, "iq") < 10
	if hidden:
		var h = Text.hint(str(p.hint))
		scr.say("%s (%d breath)." % [str(h) if h != null else "He attacks", int(e.cost)], "him")
	elif line != null:
		scr.say(str(line), "rnd" if e.t in ["round", "bell", "over"] else (("ty" if mine else "th") if e.t == "turn" else side))
	if e.t in ["round", "bell", "stand", "over"]:
		scr.lock.held(0, int(scr.s.R.lock))   # nobody has you any more
	await scr.ring.see(e, log.slice(i + 1))   # FIGHT2PORT3C: the 3D is told every event; a hold, a counter, the bell play here
	match str(e.t):
		"round":
			scr.round_n = int(e.n)
			scr.turn_n = 0
			scr.first = str(e.first)
			for k in ["A", "B"]:   # what the bell does, from what the bars showed: the rules are already ahead of the log here
				_bell(scr.v[k], scr.s.f[k], int(scr.s.R.start), Fight.has(scr.s.f["B" if k == "A" else "A"], "Chopping Wood"))
			await scr.ring.place({"range": "mid", "ground": null, "clinch": null})
			scr.ring.sound("bellStart", 0.7)
			scr.chain = []
			scr.draw_hud()
			await _stamp("ROUND %d" % int(e.n))
		"turn":
			scr.turn = w
			scr.turn_n = int(e.n)
			scr.v.A.head = 0
			scr.v.B.head = 0
			scr.chain = []
			scr.draw_hud()
			await scr.ring.wait(350 if mine else 500)
		"play":
			m.breath = e.breath
			m.hand -= 1
			scr.chain.append({"id": e.id, "name": str(Text.name(e.id, e.where)), "at": e.where, "w": w, "hide": hidden, "hint": str(p.hint).to_upper() if hidden else "", "r": "", "c": "", "d": 0})
			scr.draw_hud()
			if str(Text.card(e.id).type) != "Attack":
				if e.id == "shoulder-feint" and e.where == "feet":
					await scr.ring.move(w, "feint")
				await scr.ring.wait(260 if mine else 800)
			else:
				await scr.ring.wait(200 if hidden else 260)
		"answer":
			m.breath -= e.cost
			m.hand -= 1
			scr.draw_hud()
			await scr.ring.wait(250)
		"cover":
			m.breath -= e.cost
			scr.draw_hud()
			await scr.ring.wait(120)
		"hit":
			await _hit(e, log.slice(i + 1), mine)
		"hurt":
			m.hp = e.hp
			if e.why != "hit":
				scr.fx.pop("-%d" % int(e.n), _spot(w, e.zone))
				scr.ring.sound("body", 0.7)
				if e.why == "slam":
					_mark("-%d" % int(e.n), "d", int(e.n))
			scr.draw_hud()
			await scr.ring.wait(380)
		"stop":
			_mark("stopped", "s")
			if STRIKES.has(str(e.kind)):
				var cid := str(e.get("card", ""))
				var wide := cid.contains("hook") or cid.contains("overhand")
				scr.ring.sound("miss", 0.7)
				await scr.ring.strike("B" if mine else "A", e.get("card"), "rolled" if wide else "slipped", "roll" if wide else "slip")
			else:
				scr.ring.sound("block", 0.5)
			scr.draw_hud()
			await _stamp(("STOPPED. YOUR TURN" if e.clean else "STOPPED") if mine else ("HE STOPPED IT. HIS TURN" if e.clean else "HE STOPPED IT"), side)
		"breath":
			m.breath = maxi(0, int(m.breath) + int(e.n))
			if has_tile and e.why == "card" and tile.w == w:
				tile.r = (str(tile.r) + " " if str(tile.r) != "" else "") + "+%d breath" % int(e.n)
				tile.c = tile.c if str(tile.c) != "" else "g"
			scr.draw_hud()
			await scr.ring.wait(200 if e.why == "turn" else 170)
		"draw":
			m.hand += e.n
			scr.draw_hud()
			await scr.ring.wait(120)
		"mark":
			m[e.k] = e.at
			scr.draw_hud()
			scr.fx.pop("DEAD LEG" if e.k == "dead" else "WINDED", _spot(w, "legs" if e.k == "dead" else "body"), "mk")
			await scr.ring.wait(350)
		"lock":
			m.lock = e.at
			scr.lock.step(w, int(e.n), int(e.at), int(scr.s.R.lock), _spot(w, "body"))
			scr.lock.held(int(scr.v.A.lock), int(scr.s.R.lock))
			if int(e.n) > 0:
				scr.v["B" if mine else "A"].ctrl += int(e.n)
			scr.draw_hud()
			if int(e.n) > 0:
				await scr.ring.wait(450)
			else:
				await scr.ring.wait(200)
		"cut":
			m.cut = e.n if e.has("n") else 0
			scr.draw_hud()
			await scr.ring.wait(200)
		_:
			await _place_event(e, w, mine, side, tile, line)


static func _bell(x: Dictionary, f: Dictionary, start: int, chopped: bool) -> void:
	x.breath = mini(int(f.max), maxi(int(x.breath), start) + (2 if Fight.attr(f, "cond") >= 10 else 0))
	x.dead = x.dead if chopped else 0
	for k in ["wind", "lock", "rhythm", "hand", "dmg", "ctrl", "downs", "head"]:
		x[k] = 0


func _spot(w: String, zone: Variant) -> Vector2:
	var at: Variant = scr.ring.spot(w, str(zone))
	return at if at != null else Fx.spot(w, str(zone), scr.ring.s.ground != null)


func _stamp(t: String, cls: String = "") -> void:
	scr.fx.stamp(t, cls)
	await scr.ring.wait(620)


func _hit(e: Dictionary, next: Array, mine: bool) -> void:
	var ko := false
	for x in next:
		if x.t in ["play", "turn", "bell"]:
			break
		ko = ko or x.t == "down" or (x.t == "over" and x.how in ["ko", "body", "legs"])
	var g: int = scr._gen
	var dmg := int(e.dmg)
	var less := int(e.get("less", 0)) > 0
	_mark("-%d" % dmg if dmg else "on the guard", "d" if dmg else "s", dmg)
	scr.v[str(e.w)].dmg += dmg
	if str(e.zone) == "head":
		scr.v["B" if mine else "A"].head += dmg
	await scr.ring.strike(str(e.w), e.get("card"), "ko" if ko and scr.ring.s.ground == null else ("blocked" if less else "landed"), ("blocklow" if e.zone == "body" else "blockhigh") if less else null)
	if g != scr._gen:
		return
	scr.fx.pop("-%d" % dmg if dmg else "BLOCKED", _spot("B" if mine else "A", e.zone), ("big" if e.crit else "") if dmg else "grey")
	scr.ring.sound("block" if dmg == 0 else ("big" if e.crit or dmg >= 5 else (("power" if dmg >= 3 else "jab") if e.zone == "head" else "body")), 0.8)
	if e.crit:
		scr.ring.sound("oooh", 0.5)
	scr.draw_hud()
	if next.is_empty() or next[0].t != "hurt":
		await scr.ring.wait(300)


## the events that move the men (the second half of app.mjs show)
func _place_event(e: Dictionary, w: String, mine: bool, side: String, tile: Dictionary, line: Variant) -> void:
	var has_tile := not tile.is_empty()
	var blank: bool = has_tile and str(tile.r) == ""
	var g: int = scr._gen   # he may leave while the men move: the rest of the event is not the new bout's
	match str(e.t):
		"ground":
			if FALLS.has(str(e.why)):
				if blank and w == scr.turn:
					_mark("takedown", "g")
				scr.ring.sound("fall", 0.6)
				scr.fx.stamp(FALLS[str(e.why)], side)
			elif blank:
				_mark(PLACES.get(str(e.place), ""), "g")
			await scr.ring.place({"ground": {"top": w, "place": e.place}, "clinch": null, "range": "close"})
			scr.draw_hud()
		"stand":
			if has_tile and tile.name == "Get up":
				_mark("up", "g")
			await scr.ring.place({"ground": null, "clinch": null, "range": e.range})
			scr.draw_hud()
		"step":
			if w != "" and e.d != "knocked":
				scr.ring.s.range = e.range
				if e.d != "lean":
					scr.v[w].breath = scr.s.f[w].breath
				await scr.ring.move(w, "step_in" if e.d == "in" else "back_off")
			if g != scr._gen:
				return
			await scr.ring.place({"range": e.range})
			scr.draw_hud()
			await scr.ring.wait(120)
		"push":
			await scr.ring.place({"range": e.range})
			scr.draw_hud()
			await scr.ring.wait(250)
		"clinch":
			await scr.ring.move(w, "clinch")
			if g != scr._gen:
				return
			await scr.ring.place({"clinch": w, "range": "close"})
			if blank:
				_mark("clinch", "g")
			scr.draw_hud()
			await scr.ring.wait(350)
		"free":
			await scr.ring.place({"clinch": null, "range": "mid"})
			scr.draw_hud()
		"fence":
			scr.ring.fence = scr.s.fence
			await scr.ring.place({})
			scr.draw_hud()
			await scr.ring.wait(280)
		"down":
			scr.v["B" if mine else "A"].downs += 1
			scr.ring.sound("fall", 0.9)
			scr.ring.sound("oooh", 0.8)
			await _stamp("KNOCKDOWN", "big")
			await scr.ring.finished()
		"return", "fetch":
			scr.v[w].hand += 1
			scr.draw_hud()
			await scr.ring.wait(300)
		"try":
			scr.chain.append({"id": null, "name": "Get up", "w": w, "at": "", "hide": false, "hint": "", "r": "", "c": "", "d": 0})
			scr.draw_hud()
			await scr.ring.wait(350)
		"bell":
			if int(scr.v.A.lock) or int(scr.v.B.lock):
				scr.say("The bell breaks the hold: the Lock is gone.", "rnd")
			scr.ring.sound("bellEnd", 0.7)
			scr.draw_hud()
			await _stamp("THE BELL")
			await scr.ring.wait(700)
		"over":
			scr.snap()
			scr.draw_hud()
			scr.ring.sound("cheer" if mine else "bellEnd", 0.9)
			await scr.ring.finished()
			await scr.ring.wait(1500)
		"end":
			var g_ = scr.ring.s.ground
			if (g_.top == w) if g_ != null else (scr.ring.s.clinch == w):
				scr.v[w].ctrl += 1
			if not mine and e.why != "stopped":
				await scr.ring.wait(450)
		"take":
			pass
		_:
			scr.draw_hud()
			await scr.ring.wait(280 if line != null else 0)
