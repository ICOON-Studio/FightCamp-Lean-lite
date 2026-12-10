extends SceneTree
## KICKARM1 (S612, the owner's mark on the 3D low kick still: "where are his hands ?"). A kick is an MD take PC3D plays as a
## "punch"; the guard hold (v2/GuardHold) keeps the hand that is NOT working at the face. The kicks had no row in the
## player's clip table, so the hold took the LEFT hand for the working one on every kick: on a right-leg kick it pinned the
## kicking-side arm (the take's own swing) in front of the face, the other hand stayed at the belly, and a man seen from
## behind had no arms. MDTakes now tells the player which side works (the kicking leg's, found on the take).
## Every MD kick is fired through PC3D's own kick path by each man. AS DRAWN (skeleton_updated), at the frame the kicking
## foot is furthest from his hips:
##   HOLD   the guard hold is OFF the kicking-side arm (< 0.1) and ON the other (> 0.75: it eases in over 0.10 s and the
##          short knee peaks 0.45 s after its start, read at 0.83)
##   DRAWN  the held wrist is nearer his head than the kicking-side wrist (the face is guarded by the right hand)
## The kicking side is read off the drawn feet, not from MDTakes' table. CONTROL: with the kicks' rows taken out of the
## player's table (the build before this fix) a right-leg kick must read the hold ON the kicking arm - the fault.
## <godot> --headless --audio-driver Dummy --fixed-fps 60 --path . --script res://tests/md_kickarm_test.gd

const PC3D := preload("res://scripts/ui/mmaduel/PC3D.gd")
const CR := preload("res://scripts/fight3d/v2/ChoreoRules.gd")
const MDTakes := preload("res://scripts/fight3d/md/MDTakes.gd")
const BONES := ["Head", "Hips", "LeftHand", "RightHand", "LeftToes", "RightToes"]

var failures := 0
var pc: Control
var shown: Array = [{}, {}]


class Host extends RefCounted:
	var human := 0


func _check(ok: bool, what: String) -> void:
	if not ok:
		failures += 1
	print(("PASS " if ok else "FAIL ") + what)


func _initialize() -> void:
	Engine.max_fps = 0
	pc = PC3D.new()
	root.add_child(pc)
	await process_frame
	await pc.build(Host.new())
	if pc.stage == null or pc.stage.v2 == null:
		_check(false, "PC3D built its stage with the v2 player")
		quit(1)
		return
	for i in 2:
		var sk: Skeleton3D = pc.stage.boxers[i]["skel"]
		var ids: Array = BONES.map(func(b): return sk.find_bone(str(b)))
		var d: Dictionary = shown[i]
		sk.skeleton_updated.connect(func():
			for k in BONES.size():
				if int(ids[k]) >= 0:
					d[BONES[k]] = sk.global_transform * sk.get_bone_global_pose(int(ids[k])).origin)
	for i in 20:
		await process_frame
	var right_leg := 0
	for name in MDTakes.TAKES:
		for k in 2:
			var r := await _kick(str(name), k)
			if r.is_empty():
				_check(false, "%s by man %d played (no take)" % [name, k])
				continue
			var other := "Left" if r.side == "Right" else "Right"
			if r.side == "Right":
				right_leg += 1
			_check(float(r.w[r.side]) < 0.1 and float(r.w[other]) > 0.75,
				"HOLD %s man %d: %s leg kicks - hold on the %s arm %.2f (< 0.1), on the %s arm %.2f (> 0.75)" % [name, k, r.side.to_lower(), r.side.to_lower(), r.w[r.side], other.to_lower(), r.w[other]])
			_check(float(r.d[other]) < float(r.d[r.side]),
				"DRAWN %s man %d: the %s wrist is at the face (%.2f m from the head), the %s arm is the take's (%.2f m)" % [name, k, other.to_lower(), r.d[other], r.side.to_lower(), r.d[r.side]])
	_check(right_leg >= 2, "the fixture has right-leg kicks to read (%d)" % right_leg)
	# CONTROL: the build before the fix - the kicks have no row, the hold takes the left hand for the working one
	var table: Dictionary = pc.stage.v2.db["rows"]
	for name in MDTakes.TAKES:
		table.erase(name)
	var c := await _kick("md_low_kick", 0)
	_check(not c.is_empty() and float(c.w[c.side]) > 0.9,
		"CONTROL without the kicks' rows the hold sits on the kicking arm (%s arm %.2f): the reader sees the fault" % [str(c.get("side", "?")).to_lower(), float((c.get("w", {}) as Dictionary).get(c.get("side", ""), 0.0))])
	print("MDKICKARM failures=%d" % failures)
	quit(0 if failures == 0 else 1)


## one kick by man k from the MID rest; the reading at the frame his kicking foot is furthest from his hips
func _kick(move: String, k: int) -> Dictionary:
	CR.rest_m = CR.rest_for("MID")
	pc.stage.v2.queue([], pc.t, pc.t + 600.0)
	for i in int(1.6 * 60.0):
		await process_frame
	pc.fire({"kind": "kick", "move": move, "result": "blocked", "def": "block", "big": false, "k": k, "t": pc.t, "line": 0, "card": "", "zone": "BODY"})
	var hold: Node = (pc.stage.boxers[k]["skel"] as Skeleton3D).get_node_or_null("GuardHold")
	var best := -1.0
	var out := {}
	for f in int(2.6 * 60.0):
		await process_frame
		var me: Dictionary = shown[k]
		if hold == null or not me.has("Hips") or str(pc.stage.v2._take[k].get("clip", "")) != move:
			continue
		for side in ["Left", "Right"]:
			var reach := Vector2((me[side + "Toes"] as Vector3).x - (me.Hips as Vector3).x, (me[side + "Toes"] as Vector3).z - (me.Hips as Vector3).z).length()
			if reach > best:
				best = reach
				out = {"side": side, "w": {"Left": float(hold.w[0]), "Right": float(hold.w[1])},
					"d": {"Left": (me.LeftHand as Vector3).distance_to(me.Head), "Right": (me.RightHand as Vector3).distance_to(me.Head)}}
	for i in 2:
		pc.stage.guard(i)
	for i in 30:
		await process_frame
	CR.rest_m = CR.REST_M
	return out
