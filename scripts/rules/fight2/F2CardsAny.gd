extends RefCounted
## Shared/any-style cards and the small card-definition helpers.
const F2Fight = preload("res://scripts/rules/fight2/F2Fight.gd")
const F2Cards = preload("res://scripts/rules/fight2/F2Cards.gd")
static func has_hook(id: String, hook: String) -> bool:
	match hook:
		"can": return ["superman-punch","dirty-boxing","flying-knee"].has(id)
		"price": return ["superman-punch"].has(id)
		"attack": return ["superman-punch","dirty-boxing","flying-knee"].has(id)
		"use": return ["deep-breath","read-him","second-wind","corner-advice","old-trick"].has(id)
		"land": return ["superman-punch","dirty-boxing"].has(id)
	return false
static func can(id: String, s: Dictionary, w: String, c: Dictionary):
	if id == "superman-punch":
		if s.ground != null: return "Only on the feet."
		if s.clinch != null: return "Not in the clinch."
		return "Too close: it is a leap from range." if s.range == "close" else ""
	if id == "dirty-boxing":
		if s.ground != null: return "Only on the feet."
		return F2Cards.near(s,["close"])
	if id == "flying-knee":
		if s.ground != null: return "Only on the feet."
		return F2Cards.near(s,["mid"])
	return ""
static func price(id: String, s: Dictionary, w: String, n: int, c: Dictionary) -> int:
	return 1 if id == "superman-punch" and s.f[w].t.get("kicked",false) else n
static func kind(id: String, s: Dictionary, w: String, c: Dictionary) -> String:
	return str(F2Cards.card_data(id).get("kind", ""))
static func attack(id: String, s: Dictionary, w: String, c: Dictionary) -> Dictionary:
	var v: Dictionary = s.f[F2Fight.other(w)]
	match id:
		"superman-punch": return {"kind":"punch","zone":"head","dmg":5 if c.up else 4}
		"dirty-boxing": return {"kind":"punch","zone":"head","dmg":(3 if s.clinch != null else 2)+(1 if c.up else 0)}
		"flying-knee":
			var p: Dictionary = {"kind":"knee","zone":"head","dmg":7 if c.up else 6}
			if v.shotLast: p.sure = true
			return p
	return {}
static func use(id: String, s: Dictionary, w: String, c: Dictionary) -> void:
	var f: Dictionary = s.f[w]
	match id:
		"deep-breath":
			F2Fight.gain(s,w,4 if c.up else 3,"card"); f.t.calm = true
		"read-him": f.reading = true; F2Fight.logev(s,{"t":"read","w":w}); F2Fight.draw(s,w,3 if c.up else 2)
		"second-wind":
			F2Fight.gain(s,w,int(f.breath),"card")
			if c.up:
				if int(f.wind) != 0: f.wind -= 1
				elif int(f.dead) != 0: f.dead -= 1
		"corner-advice": F2Fight.draw(s,w,3 if c.up else 2)
		"old-trick": f.powers.trick = 2 if c.up else 1
static func land(id: String, s: Dictionary, w: String, p: Dictionary) -> void:
	if id == "superman-punch":
		if s.ground == null and s.clinch == null and s.range == "long":
			s.range = "mid"; F2Fight.logev(s,{"t":"step","w":null,"d":"in","range":"mid"})
	elif id == "dirty-boxing":
		s.f[w].t.dirty = true; F2Fight.draw(s,w,1)
static func stops(id: String, s: Dictionary, w: String, p: Dictionary, c: Dictionary) -> bool: return false
static func soft(id: String, s: Dictionary, w: String, p: Dictionary, c: Dictionary): return false
static func clean(id: String, s: Dictionary, w: String, p: Dictionary, c: Dictionary) -> void: return
static func on_stop(id: String, s: Dictionary, w: String, p: Dictionary) -> void: return

# Helper API retained from the JavaScript card-definition layer.
static func punch(art: String, cost: int, ranges: Array, damage: int, options: Dictionary = {}) -> Dictionary:
	return {"art":art,"cost":cost,"ranges":ranges,"dmg":damage,"type":"Attack","kind":"punch","options":options}
static func below(s: Dictionary, w: String) -> Dictionary: return F2Cards.below(s,w)
static func room(s: Dictionary, w: String, n: int) -> void: F2Cards.room(s,w,n)
static func lowCost(s: Dictionary, w: String, n: int, c: Dictionary) -> int: return F2Cards.low_cost(s,w,n,c)
static func boost(art: String, cost: int, options: Dictionary = {}) -> Dictionary: return {"art":art,"cost":cost,"type":"Boost","options":options}
static func power(art: String, cost: int, options: Dictionary = {}) -> Dictionary: return {"art":art,"cost":cost,"type":"Power","options":options}
static func ans(art: String, cost: int, options: Dictionary = {}) -> Dictionary: return {"art":art,"cost":cost,"type":"Answer","options":options}
static func near(s: Dictionary, ranges: Array) -> String: return F2Cards.near(s,ranges)
static func onTop(s: Dictionary, w: String) -> String: return F2Cards.on_top(s,w)
static func feetOnly(s: Dictionary) -> String: return F2Cards.feet_only(s)
static func tied(s: Dictionary) -> String: return F2Cards.tied(s)
static func power_of(s: Dictionary, w: String) -> Dictionary: return F2Cards.power_of(s,w)
