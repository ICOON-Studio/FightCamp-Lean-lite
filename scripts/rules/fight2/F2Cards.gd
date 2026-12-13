extends RefCounted
const F2Fight = preload("res://scripts/rules/fight2/F2Fight.gd")
## Card records and hook dispatch. Card instances in game state are only {u,id,up,off?} Dictionaries.
const Box = preload("res://scripts/rules/fight2/F2CardsBox.gd")
const Kick = preload("res://scripts/rules/fight2/F2CardsKick.gd")
const Wres = preload("res://scripts/rules/fight2/F2CardsWres.gd")
const Bjj = preload("res://scripts/rules/fight2/F2CardsBjj.gd")
const Any = preload("res://scripts/rules/fight2/F2CardsAny.gd")
## The plain facts of each card (art, cost, up_cost, type, kind when it never changes) are written by
## tools/fight2/dump_fixtures.mjs from the page's engine: assets/data/fight2_cards.json. Never typed by hand here.
static var _meta: Dictionary = {}
static func meta() -> Dictionary:
	if _meta.is_empty():
		var file := FileAccess.open("res://assets/data/fight2_cards.json", FileAccess.READ)
		if file != null:
			var parsed = JSON.parse_string(file.get_as_text())
			if typeof(parsed) == TYPE_DICTIONARY:
				for id in parsed:
					var row: Dictionary = parsed[id]
					for key in row:
						if typeof(row[key]) == TYPE_FLOAT: row[key] = int(row[key])
					row.id = id
					_meta[id] = row
	return _meta
static func card_data(id: String) -> Dictionary:
	return meta().get(id, {})
static func has_card(id: String) -> bool:
	return meta().has(id)
static func _module(id: String):
	var d: Dictionary = meta().get(id, {})
	match d.get("art", ""):
		"box": return Box
		"kick": return Kick
		"wres": return Wres
		"bjj": return Bjj
		"any": return Any
	return Any
static func has_hook(id: String, hook: String) -> bool:
	return bool(_module(id).has_hook(id, hook))
static func can(id: String, s: Dictionary, w: String, c: Dictionary):
	return _module(id).can(id, s, w, c)
static func price(id: String, s: Dictionary, w: String, n: int, c: Dictionary) -> int:
	return int(_module(id).price(id, s, w, n, c))
static func kind(id: String, s: Dictionary, w: String, c: Dictionary) -> String:
	return str(_module(id).kind(id, s, w, c))
static func attack(id: String, s: Dictionary, w: String, c: Dictionary) -> Dictionary:
	return _module(id).attack(id, s, w, c)
static func use(id: String, s: Dictionary, w: String, c: Dictionary) -> void:
	_module(id).use(id, s, w, c)
static func stops(id: String, s: Dictionary, w: String, p: Dictionary, c: Dictionary) -> bool:
	return bool(_module(id).stops(id, s, w, p, c))
static func soft(id: String, s: Dictionary, w: String, p: Dictionary, c: Dictionary):
	return _module(id).soft(id, s, w, p, c)
static func clean(id: String, s: Dictionary, w: String, p: Dictionary, c: Dictionary) -> void:
	_module(id).clean(id, s, w, p, c)
static func land(id: String, s: Dictionary, w: String, p: Dictionary) -> void:
	_module(id).land(id, s, w, p)
static func on_stop(id: String, s: Dictionary, w: String, p: Dictionary) -> void:
	_module(id).on_stop(id, s, w, p)

static func punch(art: String, cost: int, ranges: Array, damage: int) -> Dictionary:
	return {"art":art,"cost":cost,"ranges":ranges,"damage":damage,"type":"Attack","kind":"punch"}
static func below(s: Dictionary, w: String) -> Dictionary:
	return {"kind":"elbow","zone":"head","dmg":1,"below":true}
static func room(s: Dictionary, w: String, n: int) -> void:
	s.f[w].t.room = int(s.f[w].t.get("room", 0)) + n
	F2Fight.logev(s, {"t":"room","w":w,"n":n})
static func low_cost(s: Dictionary, w: String, n: int, c: Dictionary, base: int = -1) -> int:
	return 1 if F2Fight.under(s, w) else (base if base >= 0 else n)
static func boost(art: String, cost: int) -> Dictionary:
	return {"art":art,"cost":cost,"type":"Boost"}
static func power(art: String, cost: int) -> Dictionary:
	return {"art":art,"cost":cost,"type":"Power"}
static func ans(art: String, cost: int) -> Dictionary:
	return {"art":art,"cost":cost,"type":"Answer"}
static func near(s: Dictionary, ranges: Array) -> String:
	if s.ground != null or ranges.has(s.range): return ""
	var room := {"long": 3, "mid": 2, "close": 1}   # S621: a card that needs more room than there is says step OUT
	var closer := true
	for x in ranges:
		if int(room.get(x, 0)) <= int(room.get(s.range, 0)): closer = false
	if closer: return "Too close: step out first."
	return "Too far away: step in first." if ranges.has("mid") else "You need to be close: step in first."
static func on_top(s: Dictionary, w: String) -> String:
	return "" if F2Fight.top(s, w) else "On the ground this only works from on top."
static func feet_only(s: Dictionary) -> String:
	return "Only on the feet." if s.ground != null else ""
static func tied(s: Dictionary) -> String:
	return "" if s.clinch != null else "Only in the clinch."
static func power_of(s: Dictionary, w: String) -> Dictionary:
	return s.f[F2Fight.other(w)]
static func is_strike(p: Dictionary) -> bool:
	return ["punch","kick","knee","elbow"].has(p.get("kind", ""))
