extends RefCounted
## Boxing card hooks.
const F2Fight = preload("res://scripts/rules/fight2/F2Fight.gd")
const F2Cards = preload("res://scripts/rules/fight2/F2Cards.gd")
static func has_hook(id: String, hook: String) -> bool:
	match hook:
		"can": return ["jab","cross","lead-hook","body-hook","one-two","uppercut","overhand","liver-shot"].has(id)
		"price": return ["cross","lead-hook","uppercut","overhand"].has(id)
		"attack": return ["jab","cross","lead-hook","body-hook","uppercut","overhand","liver-shot"].has(id)
		"use": return ["breathe-behind-the-jab","shoulder-feint","one-two","pour-it-on"].has(id)
		"stops": return ["slip","high-guard","counter-right"].has(id)
		"soft": return ["high-guard","counter-right"].has(id)
		"clean": return ["slip","counter-right"].has(id)
		"land": return ["jab","cross","lead-hook","body-hook","uppercut","overhand","liver-shot"].has(id)
	return false

static func can(id: String, s: Dictionary, w: String, c: Dictionary):
	if id == "one-two":
		for x in s.f[w].disc:
			if x.id == "jab" or x.id == "cross": return ""
		return "No Jab or Cross in your discard pile yet."
	if F2Cards.card_data(id).type == "Attack" and id != "counter-right":
		var ranges: Array = ["mid"]
		if id in ["jab","cross"]: ranges = ["mid","close"]
		elif id in ["lead-hook","body-hook","uppercut","liver-shot"]: ranges = ["close"]
		return F2Cards.near(s, ranges)
	return ""
static func price(id: String, s: Dictionary, w: String, n: int, c: Dictionary) -> int:
	if id == "cross": return F2Cards.low_cost(s, w, n, c, n - (1 if s.f[w].t.get("last", "") == "jab" else 0))
	if id in ["lead-hook","uppercut","overhand"]: return F2Cards.low_cost(s, w, n, c)
	return n
static func kind(id: String, s: Dictionary, w: String, c: Dictionary) -> String:
	return str(F2Cards.card_data(id).get("kind", ""))
static func attack(id: String, s: Dictionary, w: String, c: Dictionary) -> Dictionary:
	var f: Dictionary = s.f[w]
	var v: Dictionary = s.f[F2Fight.other(w)]
	var g: bool = s.ground != null
	if id in ["cross","lead-hook","uppercut","overhand"] and F2Fight.under(s, w): return F2Cards.below(s, w)
	match id:
		"jab": return {"kind":"punch","zone":"head","dmg":1}
		"cross": return {"kind":"punch","zone":"head","dmg":3}
		"lead-hook": return {"kind":"punch","zone":"head","dmg":(3 if c.up and not g else 2) + (int(f.rhythm) if g else mini(3,int(f.rhythm)))}
		"body-hook": return {"kind":"punch","zone":"body","dmg":2}
		"uppercut":
			var upper: Dictionary = {"kind":"elbow" if g else "punch","zone":"head","dmg":3 if g else (6 if c.up else 5)}
			if v.wind > 0 and not g: upper.sure = true
			return upper
		"overhand":
			var overhand: Dictionary = {"kind":"punch","zone":"head","dmg":4 if g else (5 if c.up else 4)}
			if f.t.get("feinted", false) or f.t.get("slipCrit", false): overhand.crit = true
			return overhand
		"liver-shot": return {"kind":"knee" if g else "punch","zone":"body","dmg":3 + 2 * int(v.wind)}
	return {}
static func use(id: String, s: Dictionary, w: String, c: Dictionary) -> void:
	var f: Dictionary = s.f[w]
	match id:
		"breathe-behind-the-jab":
			F2Fight.gain(s, w, mini(5, 1 + F2Fight.num(f.t, "landed")), "card")
			if c.up: F2Fight.draw(s, w, 1)
		"shoulder-feint":
			s.phase = "answer"
			s.pend = {"kind":"feint","hint":"feint","by":w,"pay":2 if c.up else 1,"card":c.id,"buck":F2Fight.under(s, w)}
			f.t.feinted = true
		"one-two":
			for id2 in ["jab","cross"]:
				var i: int = -1
				for j in range(f.disc.size()-1, -1, -1):
					if f.disc[j].id == id2: i = j; break
				if i >= 0:
					var card: Dictionary = f.disc[i]
					f.disc.remove_at(i); f.hand.append(card)
					F2Fight.logev(s, {"t":"fetch","w":w,"id":card.id,"from":"disc"})
		"pour-it-on": f.pour = 2 if c.up else 1
static func stops(id: String, s: Dictionary, w: String, p: Dictionary, c: Dictionary) -> bool:
	var strike: bool = F2Cards.is_strike(p)
	match id:
		"slip": return ((p.kind == "punch" or (s.ground != null and p.kind == "elbow")) and p.get("zone") == "head") or (c.up and p.kind == "kick" and p.get("zone") == "head")
		"high-guard": return strike and (p.get("zone") == "head" or c.up)
		"counter-right": return s.ground == null and (strike or p.kind == "shot" or p.kind == "clinch")
	return false
static func soft(id: String, s: Dictionary, w: String, p: Dictionary, c: Dictionary):
	if id == "high-guard": p.less = 4 if c.up else 3; return true
	if id == "counter-right":
		if F2Cards.is_strike(p) and p.get("zone") == "head": return false
		_counter(s, w, p, c); return true
	return false
static func clean(id: String, s: Dictionary, w: String, p: Dictionary, c: Dictionary) -> void:
	if id == "slip":
		s.f[w].next.freePunch = 1; s.f[w].next.slipCrit = true
	elif id == "counter-right": _counter(s, w, p, c)
static func _counter(s: Dictionary, w: String, p: Dictionary, c: Dictionary) -> void:
	var n: int = 4 if c.up else 3
	s.f[w].dmg += n
	F2Fight.hurt(s, str(p.by), n, "head", "counter")
static func land(id: String, s: Dictionary, w: String, p: Dictionary) -> void:
	var f: Dictionary = s.f[w]
	var v: Dictionary = s.f[F2Fight.other(w)]
	match id:
		"jab":
			F2Fight.draw(s, w, 1)
			if p.get("up", false): F2Fight.gain(s, w, 1, "card")
		"body-hook": F2Fight.mark(s, F2Fight.other(w), "wind", 2 if p.get("up", false) else 1)
		"liver-shot":
			if not p.get("up", false): v.wind = 0
			v.next.lessBreath = 1
			F2Fight.logev(s, {"t":"liver","w":F2Fight.other(w)})
		"cross","lead-hook","uppercut","overhand":
			if p.get("below", false): F2Cards.room(s, w, 1)
static func on_stop(id: String, s: Dictionary, w: String, p: Dictionary) -> void:
	return
