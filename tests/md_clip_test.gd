extends SceneTree
## FIGHT3D2 (S611, owner on v0.609.18: "fix the fckin clipping"): NO BODY INSIDE THE OTHER BODY on the kicks. The kicks are
## MD takes PC3D plays itself (they bypass the v2 plan), so the v2 rulers never saw them. Every distinct kick of the 64
## v19t21 fixture bouts (move, result, answer, big) is fired through PC3D's own kick path (PC3D.fire, MDTakes, the pair's
## hold at PC3DKick.range_for) from each of the three rules ranges (ChoreoRules.RANGE_REST_M), and every frame is read AS DRAWN
## (skeleton_updated). A frame is INSIDE when
##   - a point of either man's leg (thigh, shin, foot, toes) is within TRUNK_M of the other man's spine line (hips to neck),
##     or within HEAD_M of his head's middle, or within THIGH_M of his thigh bone line (the bone lines run through the
##     middle of the body: a foot ON the belly sits 13-18 cm from it, a foot THROUGH it under 8 cm), or
##   - the two spine lines come within SPINES_M of each other (two trunks as one shape).
## Bar: 0 inside frames. CONTROLS: the kick as v0.609.18 played it (no kick range, from its 1.2 m step in: PC3DKick.hold off)
## and as b28463c88 played it (its fixed table PC3DKick.KICK_GAP_M: PC3DKick.fixed) must both read inside frames, or the ruler
## cannot see the fault it is for.
## <godot> --headless --audio-driver Dummy --fixed-fps 60 --path . --script res://tests/md_clip_test.gd [-- quick]

const PC3D := preload("res://scripts/ui/mmaduel/PC3D.gd")
const Kick := preload("res://scripts/ui/mmaduel/PC3DKick.gd")
const CR := preload("res://scripts/fight3d/v2/ChoreoRules.gd")
const MDBeatList := preload("res://scripts/fight3d/md/MDBeatList.gd")
const DIR := "res://tests/fixtures/mmaduel/"
const TRUNK_M := 0.08
const HEAD_M := 0.07
const THIGH_M := 0.035
const SPINES_M := 0.18
const LEGS := [["LeftUpperLeg", "LeftLowerLeg"], ["LeftLowerLeg", "LeftFoot"], ["LeftFoot", "LeftToes"],
	["RightUpperLeg", "RightLowerLeg"], ["RightLowerLeg", "RightFoot"], ["RightFoot", "RightToes"]]
const BONES := ["Hips", "Spine", "Chest", "Neck", "Head", "LeftUpperLeg", "LeftLowerLeg", "LeftFoot", "LeftToes", "RightUpperLeg", "RightLowerLeg", "RightFoot", "RightToes"]

var failures := 0
var pc: Control
var shown: Array = [{}, {}]
var inside := 0          # frames inside, this kick
var worst := ""          # what was inside, the first time
var fired_at := 0.0


class Host extends RefCounted:
	var human := 0


func _check(ok: bool, what: String) -> void:
	if not ok:
		failures += 1
	print(("PASS " if ok else "FAIL ") + what)


func _initialize() -> void:
	Engine.max_fps = 0
	var quick := OS.get_cmdline_user_args().has("quick")
	var kicks := _kicks()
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
	print("MDCLIP %d distinct kicks of the 64 fixture bouts (%d kick beats)" % [kicks.list.size(), int(kicks.n)])
	# CONTROL: v0.609.18's kick - no kick range of its own, thrown from the old step in (ChoreoRules.CREEP_M was 1.2 m)
	Kick.hold = false
	var ctl := 0
	for kb in kicks.list:
		ctl += await _kick(kb, 1.2)
	Kick.hold = true
	print("MDCLIP control v0.609.18 (no kick range, from its 1.2 m step in): %d frames inside" % ctl)
	# CONTROL 2: b28463c88's fixed kick ranges (low 1.2 / body 1.3 / head 1.35 / teep 1.4 / knee 0.75 m) from the MID rest
	Kick.fixed = true
	var ctl2 := 0
	for kb in kicks.list:
		ctl2 += await _kick(kb, CR.rest_for("MID"))
	Kick.fixed = false
	print("MDCLIP control b28463c88 (fixed kick ranges): %d frames inside" % ctl2)
	_check(ctl > 0 and ctl2 > 0, "CONTROL both earlier kicks read inside frames (v0.609.18 %d, b28463c88 %d): the ruler sees the fault" % [ctl, ctl2])
	var total := 0
	var n := 0
	var by := {}
	var ranges: Array = ["MID"] if quick else ["LONG", "MID", "CLOSE"]
	for rg in ranges:
		for kb in kicks.list:
			var f := await _kick(kb, CR.rest_for(rg))
			n += 1
			total += f
			if f > 0:
				var key := "%s %s/%s %s" % [rg, kb.move, kb.result, kb.def]
				by[key] = f
				print("  inside: %s - %d frames (%s)" % [key, f, worst])
	CR.rest_m = CR.REST_M
	print("MDCLIP by kick: ", JSON.stringify(by))
	_check(total == 0, "CLIP no body inside the other on %d kicks fired from %s (%d frames inside)" % [n, "/".join(ranges), total])
	print("MDCLIP failures=%d" % failures)
	quit(0 if failures == 0 else 1)


## every distinct kick of the fixture bouts, both men's
func _kicks() -> Dictionary:
	var idx: Dictionary = _json(DIR + "v19t21.json")
	var seen := {}
	var list: Array = []
	var n := 0
	for part in idx.get("parts", []):
		var fx: Dictionary = _json(DIR + str(part))
		for b in fx.get("bouts", []):
			var B: Dictionary = MDBeatList.build(b.log, 0, -1, ["A", "B"])
			for x in B.beats:
				if str(x.kind) != "kick":
					continue
				n += 1
				var key := "%s|%s|%s|%s" % [x.move, x.result, x.def, x.big]
				if seen.has(key):
					continue
				seen[key] = true
				list.append({"move": str(x.move), "result": str(x.result), "def": str(x.def), "big": bool(x.big), "k": int(x.k)})
	return {"list": list, "n": n}


func _json(p: String) -> Dictionary:
	var v = JSON.parse_string(FileAccess.get_file_as_string(p))
	return v if typeof(v) == TYPE_DICTIONARY else {}


## one kick from rest `rest`: the pair settles there, the kick is fired through PC3D, every frame read until both are back
## in their guard. Returns the frames inside.
func _kick(kb: Dictionary, rest: float) -> int:
	CR.rest_m = rest
	pc.stage.v2.queue([], pc.t, pc.t + 600.0)
	await _frames(int(1.6 * 60.0))   # the pair walks to the range's rest
	inside = 0
	worst = ""
	var b: Dictionary = kb.merged({"kind": "kick", "t": pc.t, "line": 0, "card": "", "zone": "BODY"})
	fired_at = pc.t
	var g0: float = pc.stage.v2.pair.gap()
	pc.fire(b)
	if OS.get_cmdline_user_args().has("show"):
		print("  fire %s/%s from %.2f m (kick range %.2f)" % [kb.move, kb.result, g0, Kick.range_for(pc.stage, int(kb.k), kb)])
	for f in int(2.6 * 60.0):
		await process_frame
		_read()
	var got := inside
	for i in 2:
		pc.stage.guard(i)
	await _frames(30)
	return got


func _frames(n: int) -> void:
	for i in n:
		await process_frame


func _read() -> void:
	if _inside_now():
		inside += 1


func _inside_now() -> bool:
	for k in 2:
		var me: Dictionary = shown[k]
		var him: Dictionary = shown[1 - k]
		if not him.has("Head") or not me.has("Hips"):
			return false
		var head: Vector3 = (him.Head as Vector3) + Vector3.UP * 0.08
		for seg in LEGS:
			for s in 4:
				var p: Vector3 = (me[seg[0]] as Vector3).lerp(me[seg[1]], s / 3.0)
				var dt := _to_seg(p, him.Hips, him.Neck)
				if dt < TRUNK_M:
					return _hit("%s %s in his trunk %.2f m from his spine" % ["blue" if k == 0 else "red", seg[1], dt])
				if p.distance_to(head) < HEAD_M:
					return _hit("%s %s in his head" % ["blue" if k == 0 else "red", seg[1]])
				for side in ["Left", "Right"]:
					var dl := _to_seg(p, him[side + "UpperLeg"], him[side + "LowerLeg"])
					if dl < THIGH_M:
						return _hit("%s %s through his %s thigh %.2f m" % ["blue" if k == 0 else "red", seg[1], side.to_lower(), dl])
	var ds := _seg_seg(shown[0].Hips, shown[0].Neck, shown[1].Hips, shown[1].Neck)
	if ds < SPINES_M:
		return _hit("trunks %.2f m apart" % ds)
	return false


func _hit(what: String) -> bool:
	if worst == "":
		var a: Vector3 = shown[0].Hips
		var b: Vector3 = shown[1].Hips
		worst = "%s; hips %.2f m apart, %.2f s after the fire" % [what, Vector2(a.x - b.x, a.z - b.z).length(), pc.t - fired_at]
	return true


static func _to_seg(p: Vector3, a: Vector3, b: Vector3) -> float:
	var ab := b - a
	var t := clampf((p - a).dot(ab) / maxf(ab.length_squared(), 1e-6), 0.0, 1.0)
	return p.distance_to(a + ab * t)


static func _seg_seg(a: Vector3, b: Vector3, c: Vector3, d: Vector3) -> float:
	var best := INF
	for s in 9:
		best = minf(best, _to_seg(a.lerp(b, s / 8.0), c, d))
		best = minf(best, _to_seg(c.lerp(d, s / 8.0), a, b))
	return best
