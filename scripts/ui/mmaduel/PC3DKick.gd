extends RefCounted
## FIGHT3D2 (S611): where the 3D pair stands - the turn's rules range, and where a kick is thrown from - PC3D's kicks (MD takes, scripts/fight3d/md/MDTakes.gd) bypass the v2 plan, so
## the pair is first held at the kick's own range (PairPlace.hold), then the take plays. Pure reads of the takes; no node.
## tests/md_clip_test.gd is its ruler (no leg inside the other man, 63 kicks from LONG / MID / CLOSE).

const MDTakes := preload("res://scripts/fight3d/md/MDTakes.gd")
const IdleMatch := preload("res://scripts/fight3d/IdleMatch.gd")

## S611: hip-to-hip range a kick lands from (a game distance: the leg has room, nobody passes through the other man).
## FIGHT3D2: only the fallback now - tests/md_clip_test.gd read the leg THROUGH him on 14 of 21 kicks at these (the takes carry
## the kicker's hips 0.2-0.5 m forward on their own, which a fixed number did not know); kick_gap() measures each take.
const KICK_GAP_M := {"md_low_kick": 1.2, "md_roundhouse": 1.3, "md_head_kick": 1.35, "md_teep": 1.4, "md_spin_back_kick": 1.3, "md_knee_short": 0.75}
## FIGHT3D2 (S611, owner: "fix the fckin clipping"): hips to hips at a kick's start so that its striking part MEETS the front
## of him and stops there - never his middle. Read on the kicker's own take (MDTakes' contact frame, his own body): how far
## the toe / knee is ahead of where he stands (his node: the take's own step in and any lean it begins with counted), plus how far the
## front of the other man is ahead of HIS hips at that height in the guard (KICK_FRONT_M: the face, the belly, the lead
## thigh - the low kick wraps the outside of the lead leg, which stands a stride ahead).
const KICK_FRONT_M := {"head": 0.20, "trunk": 0.17, "legs": 0.36}   # legs: his lead knee stands 0.25 m ahead of his hips, a blocking man steps it on (0.30 let a blocked low kick's toes 2 cm into it)
## ... a kick that misses is thrown this much further out (it stops in the air in front of him, as a missed punch does:
## ChoreoRules.MISS_SHORT_M); a blocked one meets the guard / the shin a little in front of him
const KICK_MISS_M := {"misses": 0.14, "blocked": 0.06}
## KICKREACH1 (S625, filmed): the range leaves room for the whole take, so a teep stopped 25 cm short of him (its foot is set down forward after the hit) and a
## low kick 12 cm short of his thigh - and scored. A kick that LANDS is thrown from this much nearer, and the man hit is driven back to the whole
## range as it lands (hold_for): left near, the next moves started inside each other. A blocked or missed one keeps the room.
const KICK_GIVE_M := {"md_teep": 0.18, "md_low_kick": 0.08}
const KICK_PARTS := {"toe": ["LeftToes", "RightToes", "LeftFoot", "RightFoot"], "knee": ["LeftLowerLeg", "RightLowerLeg"]}
static var _gaps := {}   # "<stage id>:<man>:<take>" -> m
static var hold := true     # tests/md_clip_test.gd's control arm turns the kick's own range off (the kick as v0.609.18 played it)
static var fixed := false   # ... and its second arm plays b28463c88's fixed table (KICK_GAP_M) instead of gap()


static func gap(stage: Node, k: int, move: String) -> float:
	var key := "%d:%d:%s" % [stage.get_instance_id(), k, move]
	if _gaps.has(key):
		return float(_gaps[key])
	var g: float = float(KICK_GAP_M.get(move, 1.3))
	var row: Dictionary = MDTakes.rows.get(move, {})
	var bx: Dictionary = stage.boxers[k]
	if not row.is_empty() and (bx["ap"] as AnimationPlayer).has_animation(move):
		var hy: float = maxf(IdleMatch.pose_point(bx, move, float(row.start_s), "Hips").y, 0.5)   # his hips' height in the guard
		var knee: bool = str(MDTakes.TAKES[move][1]) == "knee"
		var need := -9.0
		var t := float(row.start_s)
		while t <= float(row.length_s):   # the WHOLE take from where it is played: the teep's foot set down forward after the
			for bone in KICK_PARTS[str(MDTakes.TAKES[move][1])]:   # contact went through his lead thigh at the contact's range
				var p: Vector3 = IdleMatch.pose_point(bx, move, t, bone)   # from his place (the node): a take may begin with the hips ahead of it
				# the zone by the part's height; a short knee meets his lead thigh first (the shin swung through it at 0.94 m)
				var zone := "legs" if knee else ("head" if p.y > hy * 1.42 else ("trunk" if p.y > hy * 0.95 else "legs"))
				need = maxf(need, p.z + float(KICK_FRONT_M[zone]))
			t += 1.0 / 30.0
		g = need * (bx["node"] as Node3D).scale.x
	_gaps[key] = g
	return g


## FIGHT3D2 (S611, TASK item 1): the rules' range at the end of a turn's lines (PunchersChance.snaps) - where the pair rests
## when the next choice opens (ChoreoRules.rest_for). A clinch is CLOSE; on the ground or with a man down the last standing
## range is kept ("" when the turn has none).
static func turn_range(snaps: Array, from: int, to: int) -> String:
	for i in range(mini(to, snaps.size()) - 1, from - 1, -1):
		var s: Dictionary = snaps[i]
		if s.is_empty() or s.get("ground") != null or s.get("kd") != null:
			continue
		return "CLOSE" if bool(s.get("clinch", false)) else str(s.get("range", "MID"))
	return ""


## hips to hips for this kick beat (its result: a miss is thrown from further out)
static func range_for(stage: Node, k: int, b: Dictionary) -> float:
	if fixed:
		return float(KICK_GAP_M.get(str(b.move), 1.3))
	return gap(stage, k, str(b.move)) + float(KICK_MISS_M.get(str(b.result), 0.0)) - (float(KICK_GIVE_M.get(str(b.move), 0.0)) if str(b.result) == "lands" else 0.0)


## the pair at the kick's range until it is thrown and over; a landed one's room comes back when the foot is on him
static func hold_for(stage: Node, tree: SceneTree, kg: float, wait: float, b: Dictionary) -> void:
	var pair := stage.v2.pair as RefCounted
	pair.call("hold", kg, float(stage.v2.t) + wait + 1.8)
	var give: float = float(KICK_GIVE_M.get(str(b.move), 0.0)) if str(b.result) == "lands" else 0.0
	var row: Dictionary = MDTakes.rows.get(str(b.move), {})
	if give <= 0.0 or row.is_empty():
		return
	tree.create_timer(wait + float(row.contact_s) - float(row.start_s), false).timeout.connect(func() -> void:
		if is_instance_valid(stage) and stage.v2 != null:
			(stage.v2.pair as RefCounted).call("hold", kg + give, float(stage.v2.t) + 1.4))
