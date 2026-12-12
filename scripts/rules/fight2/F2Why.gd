extends RefCounted
## FIGHT2PORT3A: proto/mmaduel/fight2/engine/why.mjs, step for step.
## Why a card costs what it costs now, and why its damage is not the number in its words: every step of cost() and of
## offer() in fight.mjs, with the reason in plain words. The tooltip shows them (owner S618, on a Head Kick at 3 breath:
## "is headkick cost calculayted correctly ?"). check_flow.mjs holds the JS file to cost(): the steps must add up to the
## price in every state of 1,200 bouts.
## The card's own price hook is the one F2Fight.cost() calls: F2Cards.has_hook(id, "price") / F2Cards.price(id, s, w, n, c).
const F2Fight = preload("res://scripts/rules/fight2/F2Fight.gd")
const F2Cards = preload("res://scripts/rules/fight2/F2Cards.gd")
const PLACE_SAYS := {"side": "side control", "mount": "mount", "back": "his back"}
const FREE_HOOKS := ["armbar", "triangle"]


## costWhy's private to(m, t): push [what it adds, why] when the price moved, and carry the new price on.
## (the JS closes over `n`; a GDScript lambda captures by value, so the price is passed and returned instead)
static func _to(why: Array, n: int, m: int, text: String) -> int:
	if m != n:
		why.append([m - n, text])
	return m


## costWhy's private first(): Speed 10 makes the first card of the turn cost 1 less.
static func _first(why: Array, n: int, f: Dictionary) -> int:
	if F2Fight.num(f.t, "cards") == 0 and F2Fight.attr(f, "speed") >= 10:
		return _to(why, n, n - 1, "Speed 10, your first card of the turn")
	return n


## why.mjs PRICE: the reason for a card whose own price hook changed the price (the head kick counts the Dead Leg).
static func _price_text(id: String, s: Dictionary, w: String) -> String:
	match id:
		"cross":
			return "straight after a Jab"
		"head-kick":
			var dead: int = int(s.f[F2Fight.other(w)].dead)
			return "%d Dead Leg%s on him" % [dead, "s" if dead > 1 else ""]
		"superman-punch":
			return "after a kick that landed"
		"armbar":
			return "your Triangle was stopped, so this one is free"
		"triangle":
			return "your Armbar was stopped, so this one is free"
	return "its own rule"


## why.mjs costWhy(s, w, c) -> { base, now, why: [[breath more (+) or less (-), the reason], ...], sum }.
## Every step in the JS order; the steps must add up to the price F2Fight.cost() charges.
static func cost_why(s: Dictionary, w: String, c: Dictionary) -> Dictionary:
	var f: Dictionary = s.f[w]
	var d: Dictionary = F2Cards.card_data(str(c.get("id", "")))
	var k: String = F2Fight.kind_of(s, w, c)
	var why: Array = []
	var base: int = (
		int(d.get("up_cost", 0))
		if c.get("up", false) and d.has("up_cost")
		else int(d.get("cost", 0))
	)
	var n: int = base
	if c.has("off"):
		var off: int = int(c.off)
		var m: int = mini(n, maxi(0, n + off) if off < 0 else off)
		n = _to(why, n, m, "the card that brought it to your hand")
	if F2Cards.has_hook(str(c.get("id", "")), "price"):
		var priced: int = F2Cards.price(str(c.get("id", "")), s, w, n, c)
		var text: String = "from underneath it is a short elbow"
		if not (F2Fight.under(s, w) and not FREE_HOOKS.has(str(c.get("id", "")))):
			text = _price_text(str(c.get("id", "")), s, w)
		n = _to(why, n, priced, text)
	if str(d.get("type", "")) != "Attack":
		if w == str(s.turn):
			n = _first(why, n, f)
		return {"base": base, "now": F2Fight.cost(s, w, c), "why": why, "sum": maxi(0, n)}
	if k == "shot":
		n = _to(why, n, n - F2Fight.num(f.t, "shotOff"), "set up this turn")
		if s.fence != null and str(s.fence.by) == w:
			n = _to(why, n, n - 1, "he is on the fence")
		n = _to(why, n, n + mini(int(f.dead), int(s.R.deadShot)), "your Dead Leg")
	if k == "kick" and bool(f.t.get("kickFree", false)):
		n = _to(why, n, 0, "Switch Stance makes this kick free")
	if (k == "knee" or k == "elbow") and str(s.clinch) == w and bool(f.get("thai", false)):
		n = _to(why, n, n - 1, "Thai Clinch")
	if k == "punch" and F2Fight.num(f.t, "free") != 0:
		n = _to(why, n, 0, "a clean Slip makes this punch free")
	if k == "punch" and F2Fight.has(f, "Every Third Punch") and F2Fight.num(f.t, "landed") % 3 == 2:
		n = _to(why, n, n - 1, "Every Third Punch")
	if k == "hold" and s.ground != null and str(s.ground.place) == "back" and F2Fight.top(s, w):
		n = _to(why, n, n - 1, "you have his back")
	n = _to(why, n, n + F2Fight.num(f.t, "dear"), "his Teep pushed you back")
	if (
		F2Fight.has(f, "Two Worlds")
		and str(d.get("art", "")) != str(f.art)
		and str(d.get("art", "")) != "any"
		and not bool(f.t.get("second", false))
	):
		n = _to(why, n, n - 1, "Two Worlds")
	n = _first(why, n, f)
	return {"base": base, "now": F2Fight.cost(s, w, c), "why": why, "sum": maxi(0, n)}


## why.mjs dmgWhy(s, w, c): what is added to (or taken off) the damage in the card's words, [[points, the reason], ...].
static func dmg_why(s: Dictionary, w: String, c: Dictionary) -> Array:
	var f: Dictionary = s.f[w]
	var d: Dictionary = F2Cards.card_data(str(c.get("id", "")))
	var k: String = F2Fight.kind_of(s, w, c)
	var o: String = F2Fight.other(w)
	var why: Array = []
	if str(d.get("type", "")) != "Attack":
		return why
	if bool(f.t.get("level", false)) and k == "punch":
		why.append([2, "Level Change"])
	var pow: int = 0
	if int(d.get("cost", 0)) >= 3:
		pow = maxi(0, floori(float(F2Fight.attr(f, "power") - 4) / float(s.R.pow)))
	if pow != 0:
		why.append([pow, "your Power %d" % F2Fight.attr(f, "power")])
	if F2Fight.top(s, w):
		var up: int = mini(2, F2Fight.place(s))
		if up != 0:
			why.append([up, str(PLACE_SAYS.get(str(s.ground.place), "your place on top"))])
		if F2Fight.num(f.powers, "hips") != 0:
			why.append([1, "Heavy Hips"])
	if F2Fight.under(s, o) and F2Fight.num(s.f[o].powers, "rubber") != 0:
		why.append([-1, "his Rubber Guard"])
	return why
