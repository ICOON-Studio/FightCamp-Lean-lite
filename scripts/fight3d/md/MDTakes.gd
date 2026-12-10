extends RefCounted
## FIGHT3D1 (S611): the MMA strikes our 3D men have no fight take for yet - the kicks and the knee - put on each man's own
## MetaHuman from the Mixamo takes the 2D kick pictures were made from (assets/anim/kicks, CREDITS.md; tools/pics2d_kick.gd
## loads them the same way: scripts/fight3d/RkRetarget.gd, reused, not changed; mirrored for a southpaw). Not in the v2
## census (FIGHTPLAYER2 CLIP_CENSUS) and not measured by REFHIT1 yet - scope phase 6 replaces them with measured takes.
## The contact is FOUND on the take (the kicking foot / knee furthest forward of the hips), never typed.
## Played by PC3D: the take on the kicker, the hit reaction / block / step back on the other at its contact.

const RkRetarget := preload("res://scripts/fight3d/RkRetarget.gd")
const MirrorClip := preload("res://scripts/fight3d/MirrorClip.gd")
const IdleMatch := preload("res://scripts/fight3d/IdleMatch.gd")
const BeatClips := preload("res://scripts/fight3d/BeatClips.gd")
const FightSfx := preload("res://scripts/audio/FightSfx.gd")
const DIR := "res://assets/anim/kicks/"
## take -> [file, the striking part (toe / knee), the hit it gives (BeatClips.REACT key)]
const TAKES := {"md_teep": ["teep_mixamo.fbx", "toe", "body_hook"], "md_low_kick": ["low_kick_mixamo.fbx", "toe", ""],
	"md_roundhouse": ["roundhouse_mixamo.fbx", "toe", "body_hook"], "md_head_kick": ["head_kick_mixamo.fbx", "toe", "rear_hook"],
	"md_spin_back_kick": ["spin_back_kick_mixamo.fbx", "toe", "body_hook"], "md_knee_short": ["knee_short_mixamo.fbx", "knee", "body_hook"]}
const PART := {"toe": ["LeftToes", "RightToes"], "knee": ["LeftLowerLeg", "RightLowerLeg"]}
const LEAD_IN_S := 0.45   # the take starts this long before its contact (the actor's own idle before it is skipped)
const STEP := 1.0 / 30.0

static var rows: Dictionary = {}   # take -> {contact_s, start_s, length_s}


## the takes on both men; {} rows for a take that did not build (it stays listed: PC3D shows a caption only)
static func load_into(stage: Node) -> Dictionary:
	for i in stage.boxers.size():
		var bx: Dictionary = stage.boxers[i]
		var ap: AnimationPlayer = bx["ap"]
		var skel: Skeleton3D = bx["skel"]
		for name in TAKES:
			if ap.has_animation(name):
				continue
			var anim: Animation = RkRetarget.build(skel, DIR + str(TAKES[name][0]), 0.0, 999.0, true)
			if anim == null:
				continue
			var prefix := str(ap.get_node(ap.root_node).get_path_to(skel))
			for t in anim.get_track_count():
				anim.track_set_path(t, NodePath("%s:%s" % [prefix, str(anim.track_get_path(t))]))
			anim.loop_mode = Animation.LOOP_NONE
			if bool(bx.get("south", false)):
				var m: Animation = MirrorClip.mirror(anim, skel, MirrorClip._plane(skel))
				if m != null:
					m.length = anim.length
					anim = m
			ap.get_animation_library("").add_animation(name, anim)
	if rows.is_empty() and not stage.boxers.is_empty():
		rows = measure(stage.boxers[0])
	return rows


## each take's contact: the frame its striking part is furthest forward of the hips (the body's own +z)
static func measure(bx: Dictionary) -> Dictionary:
	var out := {}
	var ap: AnimationPlayer = bx["ap"]
	var was := str(ap.current_animation)
	for name in TAKES:
		if not ap.has_animation(name):
			continue
		var length: float = ap.get_animation(name).length
		var best := -99.0
		var at := 0.0
		var t := 0.0
		while t < length:
			var hips: Vector3 = IdleMatch.pose_point(bx, name, t, "Hips")
			for bone in PART[str(TAKES[name][1])]:
				var reach: float = (IdleMatch.pose_point(bx, name, t, bone) - hips).z
				if reach > best:
					best = reach
					at = t
			t += STEP
		out[name] = {"contact_s": at, "start_s": maxf(0.0, at - LEAD_IN_S), "length_s": length, "reach_m": best}
	if was != "" and ap.has_animation(was):
		ap.play(was)
	return out


## kicker `who` throws take `name` now; the other man's answer lands on its contact. Returns the seconds to the contact
## (-1: no take - the caller shows the caption only).
static func play(stage: Node, tree: SceneTree, who: int, name: String, result: String, def: String, big: bool, roll: float) -> float:
	var row: Dictionary = rows.get(name, {})
	var ap: AnimationPlayer = stage.boxers[who]["ap"]
	if row.is_empty() or not ap.has_animation(name):
		return -1.0
	var from_s: float = float(row.start_s)
	var to_contact: float = float(row.contact_s) - from_s
	var other := 1 - who
	if stage.v2 != null:
		stage.v2._play(who, name, from_s, "punch", false)
	else:
		stage.play(who, name, 1.0, from_s)
	var has := func(c: String) -> bool: return (stage.boxers[other]["ap"] as AnimationPlayer).has_animation(c)
	if result == "lands":
		var rk := str(TAKES[name][2])
		tree.create_timer(to_contact, false).timeout.connect(func():
			FightSfx.landed("cross" if rk == "rear_hook" else "body_hook", big)
			if rk == "":
				return   # a leg kick: no leg-hit take yet (listed) - the sound only
			var clip := BeatClips.react(rk, false, has, roll, big)
			var pk := BeatClips.peak(clip)
			if stage.v2 != null:
				stage.v2._play(other, clip, maxf(0.0, pk - 0.07) if pk > 0.0 else 0.0, "reaction", true)
			else:
				stage.play(other, clip, 1.0, maxf(0.0, pk - 0.07) if pk > 0.0 else 0.0))
	elif result == "blocked" or def == "block":
		tree.create_timer(to_contact, false).timeout.connect(func(): FightSfx.blocked())
	else:
		var dclip := BeatClips.defence("pull" if def == "" else def, "cross", false, bool(stage.boxers[other].get("south", false)), has)
		tree.create_timer(maxf(0.0, to_contact - 0.3), false).timeout.connect(func():
			if stage.v2 != null:
				stage.v2._play(other, dclip, 0.0, "defence", true)
			else:
				stage.play(other, dclip)
			FightSfx.missed(0.3, "cross", def))
	tree.create_timer(float(row.length_s) - from_s, false).timeout.connect(func():
		if str(ap.current_animation) == name:
			stage.guard(who))
	return to_contact
