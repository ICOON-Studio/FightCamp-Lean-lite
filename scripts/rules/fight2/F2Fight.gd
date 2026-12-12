extends RefCounted
## FIGHT2 rules port. State is JSON-safe plain data; rule values live in assets/data/fight2_rules.json.
const MDRng = preload("res://scripts/rules/mmaduel/MDRng.gd")

const PLACES := ["guard", "side", "mount", "back"]
const WRESTLE := {"shot":["Resist","Resist hard","Go down","to stay on your feet"],"clinch":["Push him off","Push him hard","Let him hold you","to stay free"],"grip":["Fight his grip","Fight it hard","Let him lock his hands","to break his grip"],"escape":["Hold him down","Hold him hard","Let him up","to keep him down"],"pass":["Block him","Block him hard","Let him past","to keep him there"],"sweep":["Keep your balance","Fight the roll","Let him roll you","to stay on top"]}
const BASE_R := {"health":36,"max":10,"back":5,"hand":6,"rounds":3,"turns":3,"start":7,"stop":75,"crit":10,"kd":9,"lock":6,"fightShot":40,"hang":50,"hard":30,"hardCost":3,"slowStart":1,"fresh":1,"worse":1,"guard":1,"getup":4,"under":2,"ctrl":1,"pow":3,"iq":4,"deadShot":2,"deadStuff":10,"deadStep":0,"lowKick":1,"lockScore":1,"freeUp":1,"lockUp":1,"underHit":0,"kickUnder":1,"topTri":1,"dearOnce":1,"tripSide":1,"catch":1,"tripPull":1}

static func _cards():
	return load("res://scripts/rules/fight2/F2Cards.gd")

static func _actions():
	return load("res://scripts/rules/fight2/F2Act.gd")

static func rules_data() -> Dictionary:
	var file := FileAccess.open("res://assets/data/fight2_rules.json", FileAccess.READ)
	if file == null:
		return BASE_R.duplicate(true)
	var parsed = JSON.parse_string(file.get_as_text())
	return _int_tree(parsed) if typeof(parsed) == TYPE_DICTIONARY else BASE_R.duplicate(true)

static func _int_tree(value):
	if typeof(value) == TYPE_DICTIONARY:
		var out: Dictionary = {}
		for key in value:
			out[key] = _int_tree(value[key])
		return out
	if typeof(value) == TYPE_ARRAY:
		var out_array: Array = []
		for item in value:
			out_array.append(_int_tree(item))
		return out_array
	if typeof(value) == TYPE_FLOAT and value == floor(value):
		return int(value)
	return value

static func num(data: Dictionary, key: String) -> int:
	if not data.has(key):
		return 0
	var value = data[key]
	if value == null or (typeof(value) == TYPE_BOOL and not value):
		return 0
	if (typeof(value) == TYPE_INT or typeof(value) == TYPE_FLOAT) and value == 0:
		return 0
	if typeof(value) == TYPE_STRING and value == "":
		return 0
	return int(value)

static func new_fight(a: Dictionary, b: Dictionary, seed: int, rules: Dictionary = {}) -> Dictionary:
	var r: Dictionary = rules_data()
	for key in rules:
		r[key] = _int_tree(rules[key])
	var s: Dictionary = {"rng": seed & 0xFFFFFFFF, "R": r, "round": 0, "n": 0, "turn": "A", "first": "A", "phase": "main", "range": "mid", "clinch": null, "ground": null, "fence": null, "pend": null, "log": [], "over": null, "score": [], "uid": 1, "f": {}}
	var fighters: Array = [{"w":"A","d":a},{"w":"B","d":b}]
	for entry in fighters:
		var w: String = entry["w"]
		var d: Dictionary = entry["d"]
		var perks: Array = d.get("perks", []).duplicate()
		var attrs: Dictionary = _int_tree(d.get("attrs", {}).duplicate(true))
		var fighter_name = d.get("name", w)
		if fighter_name == null or fighter_name == "": fighter_name = w
		var f: Dictionary = {"name": fighter_name, "art": d.get("art", ""), "attrs": attrs, "perks": perks, "hp": int(r.health), "breath": int(r.start), "max": int(r.max) + (3 if perks.has("Deep Tank") else 0), "dead":0,"wind":0,"lock":0,"rhythm":0,"cut":0,"powers":{},"used":{},"t":{},"next":{},"hand":[],"pile":[],"disc":[],"gone":[],"dmg":0,"shotLast":false,"chin":false,"downs":0,"ctrl":0}
		s.f[w] = f
		for card in d.get("deck", []):
			var id: String = str(card) if typeof(card) == TYPE_STRING else str(card.get("id", ""))
			if not _cards().has_card(id):
				push_error("FIGHT2: unknown card " + id)
				continue
			f.pile.append({"u":int(s.uid),"id":id,"up":bool(card.get("up", false)) if typeof(card) == TYPE_DICTIONARY else false})
			s.uid = int(s.uid) + 1
	s.first = "A" if rand_int(s, 2) else "B"
	_bell(s)
	return s

static func clone(s: Dictionary) -> Dictionary:
	var c: Dictionary = s.duplicate(true)
	c.log = []
	return c

static func other(w: String) -> String:
	return "B" if w == "A" else "A"

static func logev(s: Dictionary, event: Dictionary) -> Dictionary:
	event.round = int(s.round)
	s.log.append(event)
	return event

static func attr(f: Dictionary, key: String) -> int:
	return int(f.get("attrs", {}).get(key, 4))

static func step2(value: int) -> int:
	return floori(float(value - 4) / 2.0)

static func has(f: Dictionary, perk: String) -> bool:
	return f.get("perks", []).has(perk)

static func top(s: Dictionary, w: String) -> bool:
	return s.ground != null and s.ground.top == w

static func under(s: Dictionary, w: String) -> bool:
	return s.ground != null and s.ground.top != w

static func place(s: Dictionary) -> int:
	return PLACES.find(s.ground.place) if s.ground != null else 0

static func hand_max(s: Dictionary, f: Dictionary) -> int:
	return int(s.R.hand) + maxi(0, floori(float(attr(f, "iq") - 4) / float(s.R.iq)))

static func rand_int(s: Dictionary, n: int) -> int:
	return MDRng.rand_int(s, n)

static func shuffle(s: Dictionary, cards: Array) -> Array:
	return MDRng.shuffle(s, cards)

static func draw(s: Dictionary, w: String, n: int, refill: bool = false) -> Array:
	var f: Dictionary = s.f[w]
	var got: Array = []
	while got.size() < n and f.hand.size() < 10:
		if f.pile.is_empty():
			if not refill or f.disc.is_empty():
				break
			f.pile = shuffle(s, f.disc.duplicate())
			f.disc = []
			for card in f.pile:
				card.erase("off")
		var c: Dictionary = f.pile.pop_back()
		f.hand.append(c)
		got.append(c.id)
	if not got.is_empty():
		logev(s, {"t":"draw","w":w,"n":got.size(),"ids":got})
	return got

static func gain(s: Dictionary, w: String, n: int, why: String) -> int:
	var f: Dictionary = s.f[w]
	var before: int = int(f.breath)
	f.breath = clampi(before + n, 0, int(f.max))
	if f.breath != before:
		logev(s, {"t":"breath","w":w,"n":int(f.breath) - before,"why":why})
	return int(f.breath) - before

static func mark(s: Dictionary, w: String, key: String, n: int) -> int:
	var f: Dictionary = s.f[w]
	var before: int = int(f[key])
	f[key] = mini(3, before + n)
	if f[key] != before:
		logev(s, {"t":"mark","w":w,"k":key,"n":int(f[key]) - before,"at":f[key]})
	return int(f[key]) - before

static func add_lock(s: Dictionary, on: String, n: int, why: String) -> void:
	var f: Dictionary = s.f[on]
	var by: Dictionary = s.f[other(on)]
	if n > 0 and attr(by, "tech") >= 10 and int(by.t.get("double", 0)) == 0:
		by.t.double = 1
		n *= 2
	var before: int = int(f.lock)
	f.lock = clampi(before + n, 0, int(s.R.lock))
	if f.lock != before:
		logev(s, {"t":"lock","w":on,"n":int(f.lock) - before,"at":f.lock,"why":why})
	if f.lock > before and int(s.R.lockScore) != 0:
		by.ctrl += (int(f.lock) - before) * int(s.R.lockScore)
	if f.lock >= s.R.lock:
		finish(s, other(on), "tap")

static func down(s: Dictionary, w: String, pl: String, why: String) -> void:
	s.ground = {"top":w,"place":pl}
	s.clinch = null
	s.fence = null
	s.range = "close"
	logev(s, {"t":"ground","w":w,"place":pl,"why":why})

static func stand(s: Dictionary, range: String, why: String, w: String) -> void:
	s.ground = null
	s.clinch = null
	s.range = range
	s.f.A.lock = 0
	s.f.B.lock = 0
	logev(s, {"t":"stand","range":range,"why":why,"w":w})

static func tie(s: Dictionary, w: String) -> void:
	s.f.A.thai = false
	s.f.B.thai = false
	s.clinch = w
	s.range = "close"
	logev(s, {"t":"clinch","w":w})

static func up(s: Dictionary, w: String) -> void:
	var i: int = mini(2, place(s) + 1)
	if s.ground.place != "back" and i != place(s):
		s.ground.place = PLACES[i]
		logev(s, {"t":"ground","w":w,"place":PLACES[i],"why":"up"})

static func finish(s: Dictionary, w, how: String) -> void:
	if s.over == null:
		s.over = {"w":w,"how":how,"round":s.round}
		s.phase = "over"
		s.pend = null
		logev(s, {"t":"over","w":w,"how":how})

static func _bell(s: Dictionary) -> void:
	if s.round > 0:
		var a: int = int(s.f.A.dmg) + int(s.f.A.ctrl) + 6 * int(s.f.A.downs)
		var b: int = int(s.f.B.dmg) + int(s.f.B.ctrl) + 6 * int(s.f.B.downs)
		var gap: int = 8 if absi(a - b) >= 16 else 9
		if a == b:
			s.score.append([10, 10])
		elif a > b:
			s.score.append([10, gap])
		else:
			s.score.append([gap, 10])
		logev(s, {"t":"bell","score":s.score.back(),"dmg":[s.f.A.dmg,s.f.B.dmg]})
		if s.round >= s.R.rounds:
			var ta: int = 0
			var tb: int = 0
			for row in s.score:
				ta += int(row[0])
				tb += int(row[1])
			if ta == tb:
				s.over = {"w":null,"how":"draw","round":s.round,"total":[ta,tb]}
				s.phase = "over"
				logev(s, {"t":"over","w":null,"how":"draw","total":[ta,tb]})
				return
			finish(s, "A" if ta > tb else "B", "points")
			s.over.total = [ta, tb]
			return
	s.round += 1
	s.n = 0
	s.ground = null
	s.clinch = null
	s.fence = null
	s.range = "mid"
	if s.round > 1:
		s.first = other(s.first)
	for w in ["A", "B"]:
		var f: Dictionary = s.f[w]
		var opponent: Dictionary = s.f[other(w)]
		if not has(opponent, "Chopping Wood"):
			f.dead = 0
		f.wind = 0
		f.lock = 0
		f.rhythm = 0
		f.dmg = 0
		f.ctrl = 0
		f.downs = 0
		f.chin = false
		f.shotLast = false
		f.next = {}
		f.t = {}
		f.breath = mini(int(f.max), maxi(int(f.breath), int(s.R.start)) + (2 if attr(f, "cond") >= 10 else 0))
		var combined: Array = []
		combined.append_array(f.pile)
		combined.append_array(f.hand)
		combined.append_array(f.disc)
		f.pile = shuffle(s, combined)
		f.hand = []
		f.disc = []
		for card in f.pile:
			card.erase("off")
	logev(s, {"t":"round","n":s.round,"first":s.first})
	draw(s, other(s.first), hand_max(s, s.f[other(s.first)]))
	start_turn(s, s.first)

static func start_turn(s: Dictionary, w: String) -> void:
	var f: Dictionary = s.f[w]
	var opponent: Dictionary = s.f[other(w)]
	var nx: Dictionary = f.next
	s.turn = w
	s.phase = "main"
	s.pend = null
	f.next = {}
	s.n += 1
	f.t = {"cards":0,"landed":0,"head":0,"last":null,"kicked":false,"shot":false,"free":int(nx.get("freePunch", 0)),"slipCrit":bool(nx.get("slipCrit", false)),"cradle":int(nx.get("cradle", 0)),"dear":int(nx.get("dear", 0))}
	f.matReturn = false
	f.reading = false
	logev(s, {"t":"turn","w":w,"n":s.n})
	if int(f.cut) != 0:
		hurt(s, w, int(f.cut), "head", "cut")
		if s.over != null:
			return
	var keep: int = 2 if has(f, "In the Pocket") else 0
	if f.rhythm > keep:
		f.rhythm = keep
	if opponent.lock > 0 and not has(f, "Spider"):
		add_lock(s, other(w), -1, "slack")
	if s.n > 1 or int(s.R.slowStart) == 0:
		var breath: int = int(s.R.back) + step2(attr(f, "cond")) - int(f.wind) - int(nx.get("lessBreath", 0)) - (int(s.R.under) if under(s, w) else 0) + (2 if under(s, w) and has(f, "Comfortable Down There") else 0) + (1 if top(s, w) and int(f.powers.get("hips", 0)) != 0 else 0)
		gain(s, w, maxi(0, breath), "turn")
	var want: int = hand_max(s, f) + (1 if top(s, w) and has(f, "Mat Boss") else 0) + int(nx.get("cards", 0))
	var fresh_cards: int = 0
	for held in f.hand:
		if _cards().card_data(held.id).type != "Answer":
			fresh_cards += 1
	draw(s, w, maxi(want - f.hand.size(), mini(int(s.R.get("minNew", 0)), want) - fresh_cards), true)

static func end_turn(s: Dictionary, why: String) -> void:
	var w: String = s.turn
	var f: Dictionary = s.f[w]
	if s.over != null:
		return
	for c in f.hand:
		c.erase("off")
	if int(s.R.fresh) != 0:
		var kept: Array = []
		var discarded: Array = []
		for c in f.hand:
			if _cards().card_data(c.id).type == "Answer":
				kept.append(c)
			else:
				discarded.append(c)
		f.hand = kept
		f.disc.append_array(discarded)
	if num(f.t, "cards") >= 6 and has(f, "Crowd Favourite"):
		f.next.cards = 2
	if f.t.get("empty", false):
		f.breath = 0
	if s.fence != null and s.fence.by == w:
		var old_turns: int = int(s.fence.turns)
		s.fence.turns = old_turns - 1
		if old_turns <= 0:
			s.fence = null
	if top(s, w):
		f.ctrl += int(s.R.ctrl)
	elif s.clinch == w:
		f.ctrl += 1
	f.shotLast = bool(f.t.get("shot", false))
	f.pour = false
	logev(s, {"t":"end","w":w,"why":why,"cards":f.t.get("cards"),"breath":f.breath})
	if s.n >= int(s.R.turns) * 2:
		_bell(s)
	else:
		start_turn(s, other(w))

static func hurt(s: Dictionary, w: String, n: int, zone: String, why: String) -> void:
	var f: Dictionary = s.f[w]
	f.hp = maxi(0, int(f.hp) - n)
	logev(s, {"t":"hurt","w":w,"n":n,"zone":zone,"hp":f.hp,"why":why})
	if f.hp <= 0:
		var how: String = "ko"
		if zone == "legs": how = "legs"
		elif zone == "body": how = "body"
		finish(s, other(w), how)

static func where(s: Dictionary, w: String) -> String:
	if top(s, w): return "top"
	if s.ground != null: return "under"
	return "feet"

static func cost(s: Dictionary, w: String, c: Dictionary) -> int:
	var f: Dictionary = s.f[w]
	var d: Dictionary = _cards().card_data(c.id)
	var k: String = kind_of(s, w, c)
	var n: int = int(d.get("up_cost", d.cost)) if c.get("up", false) and d.has("up_cost") else int(d.cost)
	if c.has("off"):
		n = mini(n, maxi(0, n + int(c.off)) if int(c.off) < 0 else int(c.off))
	if _cards().has_hook(c.id, "price"):
		n = _cards().price(c.id, s, w, n, c)
	if d.type != "Attack":
		return maxi(0, n - 1) if w == s.turn and f.t.get("cards") == 0 and attr(f, "speed") >= 10 else maxi(0, n)
	if k == "shot":
		n -= num(f.t, "shotOff") + (1 if s.fence != null and s.fence.by == w else 0) - mini(int(f.dead), int(s.R.deadShot))
	if k == "kick" and f.t.get("kickFree", false):
		n = 0
	if (k == "knee" or k == "elbow") and s.clinch == w and f.get("thai", false):
		n -= 1
	if k == "punch" and num(f.t, "free") != 0:
		n = 0
	if k == "punch" and has(f, "Every Third Punch") and num(f.t, "landed") % 3 == 2:
		n -= 1
	if k == "hold" and s.ground != null and s.ground.place == "back" and top(s, w):
		n -= 1
	n += int(f.t.get("dear", 0))
	if has(f, "Two Worlds") and d.art != f.art and d.art != "any" and not f.t.get("second", false):
		n -= 1
	if f.t.get("cards") == 0 and attr(f, "speed") >= 10:
		n -= 1
	return maxi(0, n)

static func kind_of(s: Dictionary, w: String, c: Dictionary) -> String:
	return _cards().kind(c.id, s, w, c)

static func blocked(s: Dictionary, w: String, c: Dictionary):
	var f: Dictionary = s.f[w]
	var d: Dictionary = _cards().card_data(c.id)
	if d.type == "Answer":
		return "An answer. Keep it for his turn."
	if int(f.t.get("cradle", 0)) != 0:
		return "He holds you in the cradle. Break it first."
	if d.type == "Attack" and f.t.get("calm", false):
		return "You are catching your breath: play another card first."
	var reason = _cards().can(c.id, s, w, c)
	if reason != null and reason != "":
		return reason
	var n: int = cost(s, w, c)
	if n > int(f.breath):
		return "Needs %d breath, you have %d." % [n, int(f.breath)]
	return null

static func step_cost(s: Dictionary, w: String) -> int:
	return 1 + mini(int(s.f[w].dead), int(s.R.deadStep))

static func getup_cost(s: Dictionary, w: String) -> int:
	var f: Dictionary = s.f[w]
	var room: int = int(f.t.get("room", 0))
	var lock_cost: int = int(s.R.lockUp) * ceili(float(f.lock) / 2.0)
	return maxi(1, -room + int(s.R.getup) + int(f.dead) + mini(int(s.R.worse), place(s)) + (1 if int(s.f[other(w)].powers.get("hips", 0)) != 0 else 0) + (1 if s.fence != null else 0) + lock_cost)

static func letup_cost(s: Dictionary, w: String) -> int:
	return int(s.R.lockUp) * ceili(float(s.f[w].lock) / 2.0)

static func actor(s: Dictionary) -> String:
	return other(s.turn) if s.phase == "answer" else str(s.turn)

static func stop_pct(s: Dictionary, w: String) -> int:
	return mini(95, int(s.R.stop) + 5 * step2(attr(s.f[w], "speed")))

static func is_strike(p: Dictionary) -> bool:
	return ["punch", "kick", "knee", "elbow"].has(p.get("kind", ""))

static func wrestled(p: Dictionary) -> bool:
	return not is_strike(p) and p.get("kind", "") != "hold" and p.get("kind", "") != "feint"

static func answer_why(s: Dictionary, w: String, c: Dictionary):
	var d: Dictionary = _cards().card_data(c.id)
	var p: Dictionary = s.pend
	if d.type != "Answer":
		return "Not an answer."
	var seen: Array = [null]
	if p.kind == "kick" and p.hint == "legs":
		seen = ["legs", "head"]
	var can_stop: bool = false
	for z in seen:
		var copy: Dictionary = p.duplicate(true)
		if z != null:
			copy.zone = z
		if _cards().stops(c.id, s, w, copy, c):
			can_stop = true
			break
	if not can_stop:
		return "Does not stop this."
	var need: int = cost(s, w, c)
	if need > int(s.f[w].breath):
		return "Needs %d breath." % need
	return null

static func hold_pct(s: Dictionary, hard: bool, p: Dictionary = {}) -> int:
	var pending: Dictionary = p if not p.is_empty() else s.pend
	var base: int = int(s.R.fightShot) + (int(s.R.deadStuff) if int(s.f[pending.by].dead) != 0 else 0) if pending.kind == "shot" else int(s.R.hang)
	return mini(95, base + (int(s.R.hard) if hard else 0))

static func cover_cost(s: Dictionary, p: Dictionary = {}) -> int:
	var pending: Dictionary = p if not p.is_empty() else s.pend
	return 2 + int(pending.get("dearDef", 0)) + int(s.R.freeUp) * floori(float(s.f[other(pending.by)].lock) / 2.0) if pending.kind == "hold" else 1

static func cover_says(s: Dictionary) -> Array:
	var k: String = s.pend.kind
	if is_strike(s.pend):
		return ["Cover up", "%d less damage" % int(s.R.guard)]
	if k == "hold":
		return ["Pull free", "the Lock does not go up"]
	var key: String = "grip" if s.pend.hint == "grip" else k
	var words: Array = WRESTLE.get(key, WRESTLE.pass)
	return [words[0], "%d%% %s" % [hold_pct(s, false), words[3]], words[1], "%d%% %s" % [hold_pct(s, true), words[3]], words[2]]

static func crit_pct(s: Dictionary, p: Dictionary) -> int:
	return 100 if p.get("crit", false) else int(s.R.crit) + 5 * step2(attr(s.f[p.by], "tech"))

static func options(s: Dictionary) -> Array:
	return _actions().options(s)

static func act(s: Dictionary, o: Dictionary) -> Dictionary:
	return _actions().act(s, o)

static func ask(s: Dictionary, w: String, kind: String, from: Array, done: bool = false) -> void:
	if from.is_empty():
		return
	s.phase = "pick"
	s.pend = {"kind":kind,"from":from,"done":done,"n":0}

static func get_up(s: Dictionary, a: String) -> void:
	if s.f[other(a)].get("matReturn", false):
		s.f[other(a)].matReturn = false
		logev(s, {"t":"matreturn","w":other(a)})
		down(s, other(a), "guard", "matreturn")
		return
	stand(s, "mid", "getup", a)

static func hurt_helper(s: Dictionary, w: String, n: int, zone: String, why: String) -> void:
	hurt(s, w, n, zone, why)

static func _knock(s: Dictionary, a: String) -> void:
	var defender: String = other(a)
	var v: Dictionary = s.f[defender]
	s.f[a].t.kd = true
	if has(v, "Iron Chin") and not v.chin:
		v.chin = true
		logev(s, {"t":"stumble","w":defender})
		return
	s.f[a].downs += 1
	logev(s, {"t":"down","w":defender})
	gain(s, defender, -2, "down")
	down(s, a, "guard", "knockdown")
