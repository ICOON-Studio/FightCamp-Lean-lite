extends RefCounted
## GROUND3D1 (S611, FIGHT3D scope phase 4, owner Q-456 "Yes, go 3D", Q-457 "Yes, go on"): the duel's ground shown by GrappleMap
## on our two 3D men. Pure tables: each duel position -> the GrappleMap position held (breathing), each ground card -> the
## GrappleMap transition(s) played from its position, and the cards with NO clean sequence listed as GAPS (shown by the
## position held, never faked - METHOD FIGHTPLAYER2). Where GROUNDFIX2-7 filed a cleaned copy of a position or a move
## (assets/grapplemap/authored/pos_<id>.json, <id>.json: written only where it passed the clip check) it is played in place of
## the map's recording (frames_of).
## The ladder (GROUNDLADDER1 step 1, display only): the top man's road and its moves read from the content (ladder()).
##   steps_for(card, from, to, ok, fin) -> {ids: [GrappleMap ids], hold: position id, gap: ""}

const DB := preload("res://scripts/grapple/GrappleMapDB.gd")
const AUTH := "res://assets/grapplemap/authored/"

## duel position -> the GrappleMap position held there; top = the data's man on top (measured: tools/ground3d1_stills.gd
## prints TOPS, the man whose Core is higher / behind on the back)
const POS := {
	"CLOSED_GUARD": {"id": 376, "name": "closed guard w/ 100%"},
	"OPEN_GUARD": {"id": 591, "name": "combat base vs flat butterfly"},   # S612: 188 (butterflies engaged) is tagged top_airborne - the top man read as diving head-first
	"HALF_GUARD": {"id": 548, "name": "half guard w/ underhook"},
	"SIDE_CONTROL": {"id": 225, "name": "side control w/ head&arm"},
	"MOUNT": {"id": 352, "name": "strike threat from mount"},   # S612: 150 lies chest to chest (a low mount); this one sits up on him, as an MMA mount reads
	"BACK_CONTROL": {"id": 244, "name": "straight back w/ seatbelt"},
}

## card -> {from position (or "*") -> [GrappleMap transition ids played in order]}; gap = why a card has none (the position held)
const MOVES := {
	"double_leg": {"*": [2016, 1038]},
	"single_leg": {"*": [2016, 1038]},
	"bodylock_throw": {"*": [1751]},
	"pull_guard": {"*": [1293]},
	"guard_pass": {"*": [976]},
	"half_guard_pass": {"*": [1008]},
	"side_control_advance": {"*": [735]},
	"take_the_back": {"*": [634]},
	"close_guard": {"*": [624]},
	"scissor_sweep": {"*": [1359]},
	"bridge_escape": {"*": [623]},
	"hip_escape": {"OPEN_GUARD": [624], "HALF_GUARD": [1277], "BACK_CONTROL": [915], "*": [989]},
	"hip_escape_basic": {"OPEN_GUARD": [624], "HALF_GUARD": [1277], "BACK_CONTROL": [915], "*": [989]},
	"technical_standup": {"*": [940]},
	"technical_standup_basic": {"*": [940]},
	"stand_away": {"*": [718]},
	"ref_standup": {"*": [940]},
	"armbar": {"MOUNT": [1059], "*": [693]},
	"triangle_choke": {"*": [1032]},
	"rear_naked_choke": {"*": [1237]},
}
## the cards that move a body on the ground and have no clean GrappleMap sequence: shown by the position held (listed)
const GAPS := {
	"ground_pound": "no ground-strike sequence in GrappleMap: the position held, the hit on the man",
	"ground_strike_basic": "no ground-strike sequence in GrappleMap: the position held, the hit on the man",
	"basic_upkick": "no upkick sequence in GrappleMap: the position held, the hit on the man",
	"follow_down_basic": "no follow-down sequence (a man down, the other drops on him): a cut to the position",
	"stopped": "a stopped move: no stuffed-attempt sequence, the position held",
	"stopped_shot": "a stopped shot: no sprawl sequence, they stay standing",
}
## stand-ins (a sequence of the same family, not the card's own) - listed, never hidden
const STAND_IN := {
	"single_leg": "the double-leg sequence (no clean single-leg finish to a guard in GrappleMap)",
	"armbar@MOUNT": "the knee-on-belly armbar (GrappleMap has no armbar from mount)",
	"hip_escape@OPEN_GUARD": "the bottom man closing his guard (the rules' open-guard hip escape lands in the closed guard)",
	"hip_escape@CLOSED_GUARD": "the side-control shrimp (no closed-guard hip escape)",
	"hip_escape@MOUNT": "the side-control shrimp (no mount shrimp)",
	"guard_pass@CLOSED_GUARD": "the butterfly pass (the closed guard is opened first in the rules' words only)",
	"technical_standup@*": "both back to their feet from seated butterfly (one stand-up for every position)",
}

## keyframes dropped at a sequence's start (measured by tests/md_clip_test.gd: on our men the first keys put the top man's head
## into the guard player's belly; the blend from the position held goes straight to the clean key)
const TRIM := {693: 2, 624: 2}   # S617: 624 opens with the top man flung flat through the air (played through: he flew over the other for half a second)

## ladder: the top man's road (GROUNDLADDER1, his picture docs/mockups/s611/ground_ladder.png)
const ROAD := ["OPEN_GUARD", "HALF_GUARD", "SIDE_CONTROL", "MOUNT", "BACK_CONTROL"]
const ROAD_WORDS := {"OPEN_GUARD": "GUARD", "CLOSED_GUARD": "GUARD", "HALF_GUARD": "HALF GUARD", "SIDE_CONTROL": "SIDE CONTROL",
	"MOUNT": "MOUNT", "BACK_CONTROL": "BACK"}

## FLOATFIX1 (S617): the cleaned copy of these pushed the two men apart by hand, up and down (244: one man 17 cm through the mat, the
## other 17 cm into the air), because the pair was then drawn at one height. GrappleSeat puts each man on the canvas itself: the map's
## own recording is played.
const RAW := [244]

static var _cache := {}


## the card's sequence from `from` to `to`: ids [] = shown by the position held (gap says why, "" = a hold, nothing to move)
static func steps_for(card: String, from: String, to: String, ok: bool, fin: bool = false) -> Dictionary:
	var hold: int = int((POS.get(to, POS.get(from, {})) as Dictionary).get("id", -1))
	var row: Dictionary = MOVES.get(card, {})
	if row.is_empty():
		return {"ids": [], "hold": hold, "gap": str(GAPS.get(card, "")), "stand_in": ""}
	var sub: bool = card in ["armbar", "triangle_choke", "rear_naked_choke"]
	if not ok and not sub:   # a stuffed pass / shot: the position held (a sub attempt is shown, held or escaped)
		return {"ids": [], "hold": hold, "gap": str(GAPS.stopped if POS.has(from) else GAPS.stopped_shot), "stand_in": ""}
	var ids: Array = row.get(from, row.get("*", []))
	var si := str(STAND_IN.get(card, STAND_IN.get(card + "@" + from, "")))
	if si == "" and card.begins_with("hip_escape"):
		si = str(STAND_IN.get("hip_escape@" + from, ""))
	if si == "" and card.begins_with("technical_standup"):
		si = str(STAND_IN["technical_standup@*"])
	return {"ids": ids.duplicate(), "hold": hold, "gap": "", "stand_in": si, "sub": sub, "fin": fin}


## every ground position the duel has and every ground card -> its row, for the result table (docs/GROUND3D1_RESULT.md)
static func table() -> Array:
	var rows: Array = []
	for c in MOVES:
		for f in MOVES[c]:
			rows.append({"card": c, "from": f, "ids": MOVES[c][f], "stand_in": str(STAND_IN.get(c, STAND_IN.get(c + "@" + f, "")))})
	for c in GAPS:
		rows.append({"card": c, "from": "*", "ids": [], "gap": GAPS[c]})
	return rows


## the keyframes of GrappleMap sequence `id`: GROUNDFIX's cleaned copy where one was filed, else the map's recording
static func frames_of(db: Array, id: int) -> Array:
	if _cache.has(id):
		return _cache[id]
	var path := AUTH + ("pos_%d.json" % id if id < 601 else "%d.json" % id)
	var out: Array = []
	if FileAccess.file_exists(path) and not RAW.has(id):
		var j: Variant = JSON.parse_string(FileAccess.get_file_as_string(path))
		if typeof(j) == TYPE_DICTIONARY and int(j.get("source_id", -1)) == id:
			for kf in j.get("frames", []):
				var men: Array = []
				for man in kf:
					var p := PackedVector3Array()
					for v in man:
						p.append(Vector3(float(v[0]), float(v[1]), float(v[2])))
					men.append(p)
				if men.size() == 2 and (men[0] as PackedVector3Array).size() == DB.JOINTS.size():
					out.append(men)
	if out.is_empty() and id >= 0 and id < db.size():
		out = (db[id] as Dictionary).get("frames", [])
	if TRIM.has(id):
		out = out.slice(int(TRIM[id]))
	_cache[id] = out
	return out


static func authored(id: int) -> bool:
	return FileAccess.file_exists(AUTH + ("pos_%d.json" % id if id < 601 else "%d.json" % id))


## the data's man on top in a keyframe: the one whose Core is higher; on the back (`behind`) the man behind the other (his
## chest to the other's back - GrappleMap's Core heights say nothing there: both sit or both lie)
static func top_of(frame: Array, behind: bool = false) -> int:
	var c := DB.joint("Core")
	var m0: PackedVector3Array = frame[0]
	var m1: PackedVector3Array = frame[1]
	if not behind:
		return 0 if m0[c].y >= m1[c].y else 1
	var s0 := (m1[c] - m0[c]).dot(_forward(m0)) - (m0[c] - m1[c]).dot(_forward(m1))
	return 0 if s0 >= 0.0 else 1


## a man's chest direction: his shoulder line crossed with his spine (left -> right x core -> neck)
static func _forward(m: PackedVector3Array) -> Vector3:
	var across := m[DB.joint("LeftShoulder")] - m[DB.joint("RightShoulder")]
	var up := m[DB.joint("Neck")] - m[DB.joint("Core")]
	return across.cross(up).normalized()


## THE LADDER from the content (cards: a dict id -> card or the raw array): the road's places, on each arrow the card a top
## man moves on with (source <place>_TOP -> destination <next>_TOP), the finishes (SUB cards) from each place, top and bottom.
##   -> {places: [{pos, word}], arrows: [{from, to, card, name}], finishes: [{card, name, pos, side}]}
static func ladder(cards) -> Dictionary:
	var list: Array = cards.values() if typeof(cards) == TYPE_DICTIONARY else cards
	var places: Array = []
	for p in ROAD:
		places.append({"pos": p, "word": str(ROAD_WORDS[p])})
	var arrows: Array = []
	for i in ROAD.size() - 1:
		var a: String = ROAD[i]
		var b: String = ROAD[i + 1]
		for c in list:
			var src: Array = c.get("source_positions", [])
			if str(c.get("destination_position_on_success", "")) == b + "_TOP" and (src.has(a + "_TOP") or (a == "OPEN_GUARD" and src.has("CLOSED_GUARD_TOP"))):
				if str(c.get("id", "")).ends_with("_basic") and arrows.any(func(x): return x.from == a):
					continue
				arrows.append({"from": a, "to": b, "card": str(c.id), "name": str(c.get("name", c.id))})
				break
	var fins: Array = []
	for c in list:
		if str(c.get("kind", "")) != "SUB":
			continue
		for s in c.get("source_positions", []):
			var pos := str(s).substr(0, str(s).rfind("_"))
			fins.append({"card": str(c.id), "name": str(c.get("name", c.id)), "pos": pos, "side": str(s).substr(str(s).rfind("_") + 1)})
	return {"places": places, "arrows": arrows, "finishes": fins}


## the road's place lit for a duel position (the closed guard is the guard's place on the road)
static func place_of(pos: String) -> int:
	return ROAD.find("OPEN_GUARD" if pos == "CLOSED_GUARD" else pos)
