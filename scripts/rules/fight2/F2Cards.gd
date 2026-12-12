extends RefCounted
class_name F2Cards
## Card records and hook dispatch. Card instances in game state are only {u,id,up,off?} Dictionaries.
const Box = preload("res://scripts/rules/fight2/F2CardsBox.gd")
const Kick = preload("res://scripts/rules/fight2/F2CardsKick.gd")
const Wres = preload("res://scripts/rules/fight2/F2CardsWres.gd")
const Bjj = preload("res://scripts/rules/fight2/F2CardsBjj.gd")
const Any = preload("res://scripts/rules/fight2/F2CardsAny.gd")
const META := {
	"jab":{"art":"box","cost":1,"type":"Attack","kind":"punch"},"cross":{"art":"box","cost":3,"up_cost":2,"type":"Attack","kind":"punch"},"lead-hook":{"art":"box","cost":2,"type":"Attack","kind":"punch"},"body-hook":{"art":"box","cost":2,"type":"Attack","kind":"punch"},"breathe-behind-the-jab":{"art":"box","cost":0,"type":"Boost"},"shoulder-feint":{"art":"box","cost":0,"type":"Boost"},"slip":{"art":"box","cost":1,"type":"Answer"},"high-guard":{"art":"box","cost":1,"type":"Answer"},"one-two":{"art":"box","cost":1,"up_cost":0,"type":"Boost"},"uppercut":{"art":"box","cost":3,"type":"Attack","kind":"punch"},"overhand":{"art":"box","cost":3,"type":"Attack","kind":"punch"},"liver-shot":{"art":"box","cost":3,"type":"Attack","kind":"punch"},"pour-it-on":{"art":"box","cost":1,"type":"Power"},"counter-right":{"art":"box","cost":1,"type":"Answer"},
	"low-kick":{"art":"kick","cost":1,"type":"Attack","kind":"kick"},"teep":{"art":"kick","cost":1,"type":"Attack","kind":"kick"},"roundhouse":{"art":"kick","cost":3,"type":"Attack","kind":"kick"},"head-kick":{"art":"kick","cost":5,"type":"Attack","kind":"kick"},"switch-stance":{"art":"kick","cost":0,"type":"Boost"},"check":{"art":"kick","cost":1,"type":"Answer"},"lean-back":{"art":"kick","cost":1,"type":"Answer"},"short-knee":{"art":"kick","cost":2,"type":"Attack","kind":"knee"},"elbow":{"art":"kick","cost":1,"type":"Attack","kind":"elbow"},"question-mark-kick":{"art":"kick","cost":3,"type":"Attack","kind":"kick"},"thai-clinch":{"art":"kick","cost":1,"type":"Boost"},"kick-off-the-jab":{"art":"kick","cost":0,"type":"Boost"},"conditioned-shins":{"art":"kick","cost":1,"up_cost":0,"type":"Power"},
	"double-leg":{"art":"wres","cost":3,"type":"Attack"},"single-leg":{"art":"wres","cost":2,"type":"Attack"},"ground-and-pound":{"art":"wres","cost":2,"type":"Attack"},"grind":{"art":"wres","cost":0,"type":"Boost"},"level-change":{"art":"wres","cost":0,"type":"Boost"},"pass":{"art":"wres","cost":2,"up_cost":1,"type":"Attack"},"sprawl":{"art":"wres","cost":1,"type":"Answer"},"underhook":{"art":"wres","cost":1,"type":"Answer"},"body-lock":{"art":"wres","cost":1,"up_cost":0,"type":"Attack"},"mat-return":{"art":"wres","cost":2,"type":"Attack"},"cage-pressure":{"art":"wres","cost":0,"type":"Boost"},"heavy-hips":{"art":"wres","cost":1,"up_cost":0,"type":"Power"},"cradle":{"art":"wres","cost":2,"type":"Attack"},
	"pull-guard":{"art":"bjj","cost":1,"type":"Answer","sure":true,"always":true},"trip":{"art":"bjj","cost":2,"type":"Attack"},"armbar":{"art":"bjj","cost":3,"type":"Attack"},"triangle":{"art":"bjj","cost":3,"type":"Attack"},"angle":{"art":"bjj","cost":1,"type":"Boost"},"squeeze":{"art":"bjj","cost":2,"type":"Attack"},"patience":{"art":"bjj","cost":0,"type":"Boost"},"hip-escape":{"art":"bjj","cost":1,"type":"Answer"},"post-and-frame":{"art":"bjj","cost":1,"type":"Answer"},"back-take":{"art":"bjj","cost":2,"up_cost":1,"type":"Attack"},"choke":{"art":"bjj","cost":2,"type":"Attack"},"rubber-guard":{"art":"bjj","cost":1,"up_cost":0,"type":"Power"},"switch-the-attack":{"art":"bjj","cost":0,"type":"Boost"},
	"deep-breath":{"art":"any","cost":0,"type":"Boost"},"read-him":{"art":"any","cost":1,"up_cost":0,"type":"Boost"},"second-wind":{"art":"any","cost":0,"type":"Boost","once":true},"corner-advice":{"art":"any","cost":0,"type":"Boost"},"old-trick":{"art":"any","cost":1,"type":"Power"},"superman-punch":{"art":"any","cost":3,"type":"Attack","kind":"punch"},"dirty-boxing":{"art":"any","cost":1,"type":"Attack","kind":"punch"},"flying-knee":{"art":"any","cost":4,"type":"Attack","kind":"knee"}
}
static func card_data(id: String) -> Dictionary:
	var data: Dictionary = META.get(id, {}).duplicate()
	if not data.is_empty(): data.id = id
	return data
static func has_card(id: String) -> bool:
	return META.has(id)
static func _module(id: String):
	var d: Dictionary = META.get(id, {})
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
	F2Fight.log(s, {"t":"room","w":w,"n":n})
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
