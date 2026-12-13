extends RefCounted
## PRACTICE3 (S626), owner: "still moving the fighter is a chore, he walks a small step every time, like a robot, nothing
## reminds of a human walking hopping". A HELD KEY IS ONE CONTINUOUS WALK: out of the guard (mv_<way>_go), the four-cycle
## loop of a real boxer's footwork for as long as the key is down (mv_<way>), and home with the closing half step from
## whichever foot landed last (mv_<way>_e0 .. _e8, one for every landing). Eight ways, made by tools/walk_make.gd; every decision is taken as a
## foot LANDS, so nothing is cut with a foot in the air and no planted foot is dragged. The takes' own hip travel moves the
## body (FreeBoxer.tick), the planted ball holds it (FreeFeet.anchor), he turns on the foot that is down (FreeBoxer._turn).

const FightClips := preload("res://scripts/fight3d/FightClips.gd")
const DIR := "res://assets/anim/baked/walk/"
const DB := "res://assets/data/walk_db.json"
const RATE := 1.3          # 0.7 m/s as the man moved -> 0.9 m/s, a step every 0.27 s
const RATE_QUICK := 1.8    # SHIFT: 1.3 m/s
const CLOSE_S := 0.30      # the closing foot is down this long into mv_*_e* (tools/walk_make.gd)
const CIRCLE_RPS := 0.85   # round a man he goes at most this fast (49 deg a second; SHIFT 1.2): close in, his steps slow down
const CIRCLE_RPS_QUICK := 1.2
const STEER := 3.0         # rad of facing a metre of drift while he circles ...
const STEER_MAX := 0.40    # ... never more than 23 deg: his chest still points at the man
const TURN_LAG_S := {"l": 0.08, "r": 0.24}   # he turns on one foot, a little behind the circle: so far ahead of it he aims
const SIDE := {"": "", "fp_left": "l", "fp_right": "r"}

static var _ways := {}


static func ways() -> Dictionary:
	if _ways.is_empty():
		var p: Variant = JSON.parse_string(FileAccess.get_file_as_string(DB))
		_ways = (p as Dictionary).get("ways", {}) if p is Dictionary else {}
	return _ways


## The walk takes on this boxer. False = not there (the old single steps play).
static func load_into(bx: Dictionary) -> bool:
	var ap: AnimationPlayer = bx["ap"]
	var skel: Skeleton3D = bx["skel"]
	var prefix := str(ap.get_node(ap.root_node).get_path_to(skel))
	for w in ways():
		for s in ["", "_go", "_e0", "_e1", "_e2", "_e3", "_e4", "_e5", "_e6", "_e7", "_e8"]:
			var name := "mv_" + str(w) + str(s)
			if not ap.has_animation(name) and not FightClips._add_baked(ap.get_animation_library(""), skel, prefix, name, DIR + name + ".res"):
				return false
	return not ways().is_empty()


## The way the held keys ask for ("" = none): in / out and left / right together are the diagonals.
static func way(keys: Dictionary) -> String:
	var f := int(bool(keys.get("fp_forward", false))) - int(bool(keys.get("fp_back", false)))
	var s := int(bool(keys.get("fp_left", false))) - int(bool(keys.get("fp_right", false)))
	return ("in" if f > 0 else "out" if f < 0 else "") + ("l" if s > 0 else "r" if s < 0 else "")


static func on(b: Object) -> bool:
	return (b.get("take") as Dictionary).has("walk")


static func start(b: Object, w: String) -> bool:
	if w == "" or not b.call("has", "mv_" + w + "_go"):
		return false
	if str((b.get("take") as Dictionary).get("walk", "")) != w:
		b.set("circle_gap", -1.0)   # a new circle keeps the gap it starts at, not the last one's
	_play(b, w, "go")
	return true


static func _play(b: Object, w: String, part: String) -> void:
	b.set("seamless", part != "go")   # a blend here eased in the pose he was leaving and dragged the planted foot 16-30 mm
	b.call("_play", "mv_" + w + ("" if part == "loop" else "_" + part), "step", w, Vector2.ZERO, _rate(b, w), 0.0)
	b.set("seamless", false)
	var take: Dictionary = b.get("take")
	take["walk"] = w
	take["part"] = part
	take["seen"] = 0.0


static func _rate(b: Object, w: String) -> float:
	var quick := bool((b.get("held") as Dictionary).get("fp_quick", false))
	var r := RATE_QUICK if quick else RATE
	if w.ends_with("l") or w.ends_with("r"):
		var across := float(ways()[w]["speed"]) * absf(sin(deg_to_rad(float(ways()[w]["yaw"]))))
		r = minf(r, maxf(0.75, (CIRCLE_RPS_QUICK if quick else CIRCLE_RPS) * float(b.call("_gap")) / maxf(across, 0.01)))
	return r * float(b.get("step_speed"))


## When the feet land in the part that plays: [[s, the closing part that fits it] ...].
static func _landings(w: String, part: String) -> Array:
	var r: Dictionary = ways()[w]
	if part == "go":
		return [[float(r["go_lead_s"]), "e0"]]
	var out: Array = []
	for i in (r["landings"] as Array).size() - 1:
		out.append([float(r["landings"][i][0]), "e%d" % (i + 1)])
	return out if part == "loop" else []


## Each tick while a walk plays (before the body is moved).
static func tick(b: Object) -> void:
	var take: Dictionary = b.get("take")
	var ap: AnimationPlayer = b.get("ap")
	var w := str(take["walk"])
	var part := str(take["part"])
	var t := ap.current_animation_position
	if part.begins_with("e"):
		if t >= CLOSE_S and wanted(b) != "":   # both feet are home: the new way, or the same one again
			_play(b, wanted(b), "go")
		return
	ap.speed_scale = _rate(b, w)
	_steer(b, w)
	for l in _landings(w, part):
		if t >= float(l[0]) and float(take["seen"]) < float(l[0]):
			take["seen"] = t
			_landed(b, w, str(l[1]))
			return
	take["seen"] = t


## The part has played out. False = this is not a walk (FreeBoxer goes on as it did).
static func finished(b: Object) -> bool:
	if not on(b):
		return false
	var take: Dictionary = b.get("take")
	var w := str(take["walk"])
	if str(take["part"]).begins_with("e"):
		b.call("wait")
		return true
	if not _landed(b, w, "e8"):   # the loop's last landing is its first frame, and the way out of the guard ends on it
		_play(b, w, "loop")
	return true


## A foot is down: on he goes, or home on the other one. True = he closes his stance.
static func _landed(b: Object, w: String, home: String) -> bool:
	if wanted(b) == w and str(b.get("buffered")) == "":
		return false
	b.set("aim_off", 0.0)
	_play(b, w, home)
	return true


## The way asked for now, less what there is no room for (the other man, the ropes). Guard held = he stands.
static func wanted(b: Object) -> String:
	var held: Dictionary = b.get("held")
	if bool(held.get("fp_guard", false)):
		return ""
	var keys := {}
	for a in ["fp_forward", "fp_back", "fp_left", "fp_right"]:
		keys[a] = bool(held.get(a, false)) and bool(b.call("_room_for", a))
	var bag: Object = b.get("bag")
	var keep := float(bag.get("keep_m")) if bag.get("keep_m") != null else 0.42
	if keys["fp_forward"] and float(b.call("_gap")) < keep + 0.5 * 0.5 * float(b.get("scale_k")) + 0.11:
		keys["fp_forward"] = false
	return way(keys)


## Circling keeps the gap he started it at: he turns his chest a few degrees in or out of the line and his own steps do it.
static func _steer(b: Object, w: String) -> void:
	var off := 0.0
	if w in ["l", "r"] and bool(b.call("_circle_wanted")):
		if float(b.get("circle_gap")) < 0.0:
			b.set("circle_gap", b.call("_gap"))
		var drift: float = float(b.call("_gap")) - float(b.get("circle_gap"))
		var rps := _rate(b, w) * float(ways()[w]["speed"]) / maxf(0.5, float(b.call("_gap")))
		off = clampf(drift * STEER + rps * float(TURN_LAG_S[w]), -STEER_MAX, STEER_MAX) * (-1.0 if w == "l" else 1.0)
	else:
		b.set("circle_gap", -1.0)
	b.set("aim_off", off)
