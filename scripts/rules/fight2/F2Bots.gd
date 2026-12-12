extends RefCounted
## Fight2 bots port (FIGHT2PORT2): proto/mmaduel/fight2/engine/bots.mjs, bot for bot.
## `quick` plays by simple rules; `think` tries every move it may make, plays the rest of his turn and the other
## man's next turn out with `quick` on shuffled unknown cards, and keeps the best. The bot's own generator is
## MDRng.make_rng (never the match stream, except hide() which seeds the clone's match stream from it).
## Every rng call happens in the same order and number as in the JS; floats are added in the JS order.
const F2Fight = preload("res://scripts/rules/fight2/F2Fight.gd")
const F2Cards = preload("res://scripts/rules/fight2/F2Cards.gd")
const MDRng = preload("res://scripts/rules/mmaduel/MDRng.gd")

const IDLE := 2.5


static func _ground(f: Dictionary) -> int:
	var art: String = str(f.get("art", ""))
	return 4 if art == "wres" else (5 if art == "bjj" else 0)


## bots.mjs score(s, w): how good a position is for w, in points of health.
static func score(s: Dictionary, w: String) -> float:
	var f: Dictionary = s.f[w]
	var v: Dictionary = s.f[F2Fight.other(w)]
	if s.over != null:
		var ow = s.over.get("w")
		if ow == w:
			return 200.0
		if ow != null:
			return -200.0
		return 0.0
	var n: float = (
		float(f.hp)
		- float(v.hp)
		+ 0.3 * (float(f.breath) - float(v.breath))
		+ 0.9 * (float(v.dead) - float(f.dead))
		+ 1.3 * (float(v.wind) - float(f.wind))
		+ 0.28 * ((float(v.lock) * float(v.lock)) - (float(f.lock) * float(f.lock)))
		+ 0.15 * (float(f.hand.size()) - float(v.hand.size()))
	)
	if s.ground != null:
		var m: float = 1.0 if F2Fight.top(s, w) else -1.0
		var top_w: String = str(s.ground.top)
		var t: Dictionary = s.f[top_w]
		var g: float = float(_ground(t)) - float(_ground(s.f[F2Fight.other(top_w)])) * 0.5
		n += m * (1.0 + 1.4 * float(F2Fight.PLACES.find(str(s.ground.place))) + g)
	return n


static func quick(s: Dictionary, rng: Dictionary) -> Dictionary:
	var o: Array = F2Fight.options(s)
	var w: String = F2Fight.actor(s)
	var f: Dictionary = s.f[w]
	if o.size() == 1:
		return o[0]
	if s.phase == "pick":
		var pend: Dictionary = s.pend
		if bool(pend.get("done", false)):
			return o[o.size() - 1] if MDRng.int_of(rng, 2) != 0 else o[0]
		return o[MDRng.int_of(rng, o.size())]
	if s.phase == "answer":
		var a: Array = []
		for x in o:
			if str(x.get("k", "")) == "answer":
				a.append(x)
		var p: Dictionary = s.pend
		if str(p.get("kind", "")) == "feint":
			return o[0] if MDRng.int_of(rng, 2) != 0 else o[o.size() - 1]
		if not a.is_empty():
			var paid: int = int(p.get("paid", 0))
			var pkind: String = str(p.get("kind", ""))
			var go: bool = false
			if paid >= 2 or pkind == "hold" or pkind == "shot":
				go = true
			elif MDRng.int_of(rng, 3) == 0:
				go = true
			if go:
				return a[MDRng.int_of(rng, a.size())]
		var h = null
		for x in o:
			if str(x.get("k", "")) == "hard":
				h = x
				break
		if h != null:
			if int(f.breath) >= 4:
				if MDRng.int_of(rng, 3) == 0:
					return h
		var c = null
		for x in o:
			if str(x.get("k", "")) == "cover":
				c = x
				break
		if c != null:
			var paid2: int = int(p.get("paid", 0))
			var pkind2: String = str(p.get("kind", ""))
			if paid2 >= 2 or pkind2 == "hold" or int(f.breath) >= 5:
				return c
		return o[o.size() - 1]
	var best = null
	var bs: float = -1e9
	for x in o:
		var n: float = 0.0
		var xk: String = str(x.get("k", ""))
		if xk == "card":
			var card: Dictionary = {}
			for held in f.hand:
				if int(held.u) == int(x.u):
					card = held
					break
			var d: Dictionary = F2Cards.card_data(str(card.get("id", "")))
			var k: String = F2Fight.kind_of(s, w, card)
			var dtype: String = str(d.get("type", ""))
			n = 5.0 if dtype == "Attack" else (3.0 if dtype == "Power" else 4.0)
			if dtype == "Attack":
				n += 1.0 if int(f.breath) >= 3 else -3.0
			if k == "shot" and str(f.get("art", "")) == "box":
				n -= 2.0
			var cid: String = str(card.get("id", ""))
			if cid == "breathe-behind-the-jab":
				n = float(F2Fight.num(f.t, "landed")) * 2.0 + (2.0 if int(f.breath) < 3 else -2.0)
			if cid == "deep-breath":
				n = 6.0 if int(f.breath) <= 3 else 0.0
			if cid == "second-wind":
				n = 7.0 if int(f.breath) >= 4 and int(f.breath) <= 6 else -5.0
			if cid == "corner-advice":
				n = 1.0
			if cid == "jab":
				n += 1.5
			if cid == "level-change":
				n = 6.0
		elif xk == "in":
			var has_card: bool = false
			for held2 in f.hand:
				if (
					str(held2.get("id", ""))
					in [
						"lead-hook",
						"body-hook",
						"uppercut",
						"liver-shot",
						"trip",
						"armbar",
						"body-lock",
						"short-knee"
					]
				):
					has_card = true
					break
			if s.ground == null and str(s.range) == "long":
				n = 4.0
			elif has_card:
				n = 3.2
			else:
				n = 0.0
		elif xk == "getup":
			n = 1.0 if str(f.get("art", "")) == "bjj" else 5.5
		elif xk == "uncradle":
			n = 5.0
		elif xk == "break":
			n = -3.0 if s.clinch == w else 2.5
		elif xk == "letup":
			n = 2.0 if ["box", "kick"].has(str(f.get("art", ""))) else -5.0
		elif xk == "out":
			n = -2.0
		elif xk == "end":
			n = 3.0 if int(f.breath) <= 2 else 1.0
		n += MDRng.float_of(rng) * 2.5
		if n > bs:
			bs = n
			best = x
	return best


## bots.mjs hide(s, w, rng): cards w cannot know (the other man's hand, both piles) are dealt again.
static func hide(s: Dictionary, w: String, rng: Dictionary) -> void:
	var o: Dictionary = s.f[F2Fight.other(w)]
	var f: Dictionary = s.f[w]
	s.rng = MDRng.next_u32(rng)
	F2Fight.shuffle(s, f.pile)
	if not bool(f.get("reading", false)):
		var n: int = o.hand.size()
		var all: Array = []
		all.append_array(o.hand)
		all.append_array(o.pile)
		F2Fight.shuffle(s, all)
		o.hand = all.slice(0, n)
		o.pile = all.slice(n)
	else:
		F2Fight.shuffle(s, o.pile)


static func _turn_key(s: Dictionary) -> int:
	return int(s.round) * 100 + int(s.n)


static func think(s: Dictionary, rng: Dictionary, n: int = 14, horizon: int = 2) -> Dictionary:
	var o: Array = F2Fight.options(s)
	if o.size() == 1:
		return o[0]
	var w: String = F2Fight.actor(s)
	var seen: Dictionary = {}
	var tries: Array = []
	for x in o:
		var xk: String = str(x.get("k", ""))
		if xk == "letup" and not ["box", "kick"].has(str(s.f[w].get("art", ""))):
			continue
		var c = null
		if x.has("u"):
			var holder: Dictionary = s.f[w]
			for key in ["hand", "disc", "pile"]:
				var pile: Array = holder.get(key, [])
				for held in pile:
					if int(held.u) == int(x.u):
						c = held
						break
				if c != null:
					break
		var key: String = xk
		if c != null:
			var up_str: String = "+" if bool(c.get("up", false)) else ""
			var off_str: String = str(int(c.off)) if c.has("off") and c.off != null else ""
			key = xk + str(c.get("id", "")) + up_str + off_str
		if not seen.has(key):
			seen[key] = true
			tries.append({"x": x, "sum": 0.0})
	if tries.size() == 1:
		var only: Dictionary = tries[0]
		return only.x
	for i in n:
		var base: Dictionary = F2Fight.clone(s)
		hide(base, w, rng)
		var seed: int = MDRng.next_u32(rng)
		var bn: int = _turn_key(base)
		for t in tries:
			var td: Dictionary = t
			var cstate: Dictionary = F2Fight.clone(base)
			var r: Dictionary = MDRng.make_rng((seed ^ (i * 7919)) & 0xFFFFFFFF)
			F2Fight.act(cstate, td.x)
			var guard: int = 0
			while cstate.over == null and _turn_key(cstate) < bn + horizon and guard < 90:
				guard += 1
				F2Fight.act(cstate, quick(cstate, r))
			td.sum = float(td.sum) + score(cstate, w)
	if s.phase == "main" and F2Fight.num(s.f[w].t, "cards") == 0:
		for t in tries:
			var td: Dictionary = t
			var tx: Dictionary = td.x
			if str(tx.get("k", "")) == "end":
				td.sum = float(td.sum) - IDLE * float(n)
	var best: Dictionary = tries[0]
	for j in range(1, tries.size()):
		var cand: Dictionary = tries[j]
		if float(cand.sum) > float(best.sum):
			best = cand
	return best.x


static func random(s: Dictionary, rng: Dictionary) -> Dictionary:
	var o: Array = F2Fight.options(s)
	return o[MDRng.int_of(rng, o.size())]


## The men of a run (run.mjs MIND): how often a man thinks a move through instead of playing the first thing he sees.
static func mind(name: String, s: Dictionary, rng: Dictionary) -> Dictionary:
	match name:
		"novice", "quick":
			return quick(s, rng)
		"amateur":
			if MDRng.int_of(rng, 100) < 35:
				return think(s, rng)
			return quick(s, rng)
		"contender":
			if MDRng.int_of(rng, 100) < 70:
				return think(s, rng)
			return quick(s, rng)
		"champion", "think":
			return think(s, rng)
		"random":
			return random(s, rng)
	return quick(s, rng)
