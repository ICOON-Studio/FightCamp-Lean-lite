extends "res://tools/pics2d_anim_react.gd"
## OVERHAND1 (S597, ops/research/TASK_OVERHAND1.md): THE OVERHAND'S OWN RUNS. Until now the overhand card played the rear
## hook's pictures (no pack had an overhand). Owner S597: "do it your self , make the fighter leaning his body in and the
## punch coming from out and above behind him". The take is keyed in Cascadeur (ops/Tools/cascadeur/overhand1/author.py on
## the Animo cross, docs/OVERHAND1_RESULT.md) and baked onto our boxer by tools/animo_bake.gd (outside the repo: the pack is
## paid). This is pics2d_anim_react.gd (landed: the Animo hit reaction) with ONE change: the rear hook's runs are made with
## that take as the puncher's clip and saved under the overhand's names - the same camera, offsets, gate, answers (a hook's:
## the roll / weave), masks and solo layers as every punch run, so the run tables read them like any other.
##   ... --script res://tools/pics2d_anim_overhand.gd -- <out_dir> art=toon set=m south=blue layers=1 solo=1 range=<1|2|3>
##       speed=2.0 px=1024 only=red_overhand_landed,blue_overhand_blocked_r2,... [oh=<dir of animo_Overhand.res>]
##       [oh_contact=<s>]   (the take's contact, default 13 frames at 30 fps) [oh_up=<m>]
## OVERHAND2 (S597, ops/research/TASK_OVERHAND2.md): the owner marked OVERHAND1's contact WRONG ("reads as a cross / rear
## hook"): the landed glove met the lower face, where every straight lands. An overhand comes down over the top onto the
## temple / forehead, so here the landed target - Player2.target, the lower face - is raised oh_up (default 0.10 m) and
## brought 0.02 m back, on both men, for these runs only (the staging, PunchAim and the picture gate all read the same
## point). The take is OVERHAND2's (E:/FightCamp/wt_tmp/OVERHAND2/baked, ops/Tools/cascadeur/overhand2/author.py).

const OH_DIR := "E:/FightCamp/wt_tmp/OVERHAND2/baked"
const OH_CLIP := "animo_Overhand"
const OH_ROW_FROM := "pro_right_hook_ft"   # the rear hook's census row: hand, gap and the rest; contact and length are the take's


func _want(name: String) -> bool:
	return name.contains("_rear_hook_") and super._want(name.replace("_rear_hook_", "_overhand_"))


func _punch_run(who: int, fam: String, res: String, name: String) -> void:
	await super(who, fam, res, name.replace("_rear_hook_", "_overhand_"))
	var aim = stage.v2._aim[who]
	var dv := (axis * (1.0 if who == 0 else -1.0)).normalized()
	var sd := Vector3.UP.cross(dv).normalized()
	var lt: Vector3 = aim._latched
	var cl: Vector3 = (stage.boxers[who]["skel"] as Skeleton3D).global_transform.basis * (aim._closed as Vector3)
	print("OVERHAND aim %s: the arm finish moved the glove %.3f m (left %.3f m); predicted fwd %.3f up %.3f side %.3f; closed fwd %.3f up %.3f side %.3f" % [name.replace("_rear_hook_", "_overhand_"), float(aim.last_m), float(aim.left_m), lt.dot(dv), lt.y, lt.dot(sd), cl.dot(dv), cl.y, cl.dot(sd)])


## OVERHAND2: the staging's step, plus oh_step m (a landed overhand: in closer, so the arm finish has less to stretch).
func _find(who: int, fam: String, res: String) -> Dictionary:
	var b: Dictionary = await super(who, fam, res)
	if not b.is_empty() and res == "landed":
		b["step"] = float(b["step"]) + float(_arg("oh_step", "0.0"))
	return b


func _takes(who: int, fam: String) -> Array:
	if fam != "rear_hook":
		return super(who, fam)
	if _oh_load(0) == "" or _oh_load(1) == "":
		return []
	_oh_sample()
	return [OH_CLIP]


## The baked overhand on one boxer's player (the mirrored man gets it mirrored) and its row in the clip census.
func _oh_load(who: int) -> String:
	var ap: AnimationPlayer = stage.boxers[who]["ap"]
	var skel: Skeleton3D = stage.boxers[who]["skel"]
	if not ap.has_animation(OH_CLIP):
		var path := _arg("oh", OH_DIR).path_join(OH_CLIP + ".res")
		if not FileAccess.file_exists(path):
			print("OVERHAND no baked take %s (tools/animo_bake.gd fbx=<overhand.fbx> takes=Overhand dir=...)" % path)
			return ""
		FightClips._add_baked(ap.get_animation_library(""), skel, str(ap.get_node(ap.root_node).get_path_to(skel)), OH_CLIP, path)
		if ap.has_animation(OH_CLIP) and bool(stage.boxers[who].get("south", false)):
			var lib: AnimationLibrary = ap.get_animation_library("")
			var m: Animation = MirrorClip.mirror(lib.get_animation(OH_CLIP), skel, MirrorClip._plane(skel))
			if m != null:
				lib.remove_animation(OH_CLIP)
				lib.add_animation(OH_CLIP, m)
	_oh_raise(who)
	var rows: Dictionary = stage.v2.db["rows"]
	if not rows.has(OH_CLIP) and ap.has_animation(OH_CLIP):
		var r: Dictionary = (rows.get(OH_ROW_FROM, {}) as Dictionary).duplicate(true)
		r["contact_s"] = float(_arg("oh_contact", str(13.0 / 30.0)))
		r["start_s"] = 0.0
		r["hand"] = "RightHand"
		r["family"] = "overhand"
		r["length_s"] = ap.get_animation(OH_CLIP).length
		r["home_s"] = ap.get_animation(OH_CLIP).length
		rows[OH_CLIP] = r
		print("OVERHAND take %s on %s: %.2f s, contact %.3f s" % [OH_CLIP, ["red", "blue"][who], float(r["length_s"]), float(r["contact_s"])])
	return OH_CLIP if ap.has_animation(OH_CLIP) else ""


## Player2 reads every take's glove front at its contact once, when it starts (Player2._sample): the overhand comes after
## that, so its front is read here the same way (the take posed at its contact on each body, no layer on).
func _oh_sample() -> void:
	var p2 = stage.v2
	if not p2._sampled:
		p2._sample()
	if (p2._fronts[0] as Dictionary).has(OH_CLIP):
		return
	var r: Dictionary = p2.db["rows"][OH_CLIP]
	for i in 2:
		var bx: Dictionary = stage.boxers[i]
		var skel: Skeleton3D = bx["skel"]
		var ap: AnimationPlayer = bx["ap"]
		var body_inv := (bx["node"] as Node3D).global_transform.affine_inverse()
		var hand: String = stage.hand_of(i, str(r.get("hand", "RightHand")))
		ap.play(OH_CLIP)
		ap.seek(float(r["contact_s"]), true)
		(bx["gloves"] as Node)._follow()
		p2._fronts[i][OH_CLIP] = body_inv * (stage.glove_front(i, hand) as Vector3)
		var hp := skel.get_bone_global_pose(skel.find_bone(hand))
		p2._rels[i][OH_CLIP] = (skel.global_transform.basis * hp.basis).inverse() * ((stage.glove_front(i, hand) as Vector3) - skel.global_transform * hp.origin)
		p2.guard(i)


## OVERHAND2: the head target this man is hit on, raised to the forehead / temple. Player2 keeps his Head bone as drawn
## (skeleton space) on every skeleton update and aims a head punch at the lower face; this runs right after it (connected
## later) and moves that point up by oh_up and back by 0.02 m, in world terms.
var _raised := {}
func _oh_raise(who: int) -> void:
	if _raised.has(who):
		return
	_raised[who] = true
	var up := float(_arg("oh_up", "0.10"))
	var skel: Skeleton3D = stage.boxers[who]["skel"]
	var node: Node3D = stage.boxers[who]["node"]
	var d: Dictionary = stage.v2._drawn[who]
	skel.skeleton_updated.connect(func():
		if d.has("Head"):
			var w := Vector3.UP * up - node.global_transform.basis.z.normalized() * 0.02
			d["Head"] = (d["Head"] as Vector3) + skel.global_transform.basis.inverse() * w)
	print("OVERHAND head target raised %.2f m on %s" % [up, ["red", "blue"][who]])
