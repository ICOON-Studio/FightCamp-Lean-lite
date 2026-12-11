extends SceneTree
## FENCE2 (S616): on the fence, next - the ground stays inside, a lean on the wire, a push on the Cage Cut (ops/research/TASK_FENCE2.md).
## The 64 v19t21 fixture bouts through PC3D's own path, read AS DRAWN (skeleton_updated):
##   GROUND  every ground episode of the bouts (a takedown and the ground beats after it, to the stand-up), laid down with the pair
##           standing on the fence (its side turned 53 degrees more each episode): every frame with the pair's middle within 1.5 m
##           of the fence has 0 joints past the fence line; no lying man's hips move more than 0.05 m inside a held position.
##           CONTROL: the re-place off (PC3DGround.replace_off = main's behaviour) - its count printed, it must read some.
##   LEAN / PUSH - md_fence2_lean.gd (the arms of parts 3), SKIP with the reason when part 2 found no owned source.
## <godot> --headless --audio-driver Dummy --fixed-fps 60 --path . --script res://tests/md_fence2_test.gd [-- quick] [show] [ground] [lean]

const PC3D := preload("res://scripts/ui/mmaduel/PC3D.gd")
const Cage := preload("res://scripts/ui/mmaduel/PC3DCage.gd")
const Ground := preload("res://scripts/ui/mmaduel/PC3DGround.gd")
const CR := preload("res://scripts/fight3d/v2/ChoreoRules.gd")
const MDBeatList := preload("res://scripts/fight3d/md/MDBeatList.gd")
const MDGround := preload("res://scripts/fight3d/md/MDGround.gd")
const Lean := preload("res://tests/md_fence2_lean.gd")
const DIR := "res://tests/fixtures/mmaduel/"
const BONES := ["Hips", "Spine", "Chest", "Neck", "Head", "LeftShoulder", "RightShoulder", "LeftLowerArm", "RightLowerArm", "LeftHand",
	"RightHand", "LeftUpperLeg", "RightUpperLeg", "LeftLowerLeg", "RightLowerLeg", "LeftFoot", "RightFoot", "LeftToes", "RightToes"]
const NEAR_M := 1.5
const HOLD_M := 0.05
const MAX_S := 24.0
const FPS := 60.0

var failures := 0
var pc: Control
var shown: Array = [{}, {}]
var show := false


class Host extends RefCounted:
	var human := 0


func _check(ok: bool, what: String) -> void:
	if not ok:
		failures += 1
	print(("PASS " if ok else "FAIL ") + what)


func _initialize() -> void:
	Engine.max_fps = 0
	var args := OS.get_cmdline_user_args()
	show = args.has("show")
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
	await _frames(30)
	var bouts := _bouts()
	var only := ""
	for a in args:
		if str(a) in ["ground", "lean", "push"]:
			only = str(a)
	if only == "" or only == "ground":
		await _ground_arm(bouts, args.has("quick"))
	if only != "ground":
		var lean = Lean.new()
		var res: Dictionary = await lean.run(self, bouts, args.has("quick"), only)
		failures += int(res.get("failures", 0))
	print("MDFENCE2 failures=%d" % failures)
	quit(0 if failures == 0 else 1)


func _json(p: String) -> Dictionary:
	var v = JSON.parse_string(FileAccess.get_file_as_string(p))
	return v if typeof(v) == TYPE_DICTIONARY else {}


func _bouts() -> Array:
	var out: Array = []
	for part in _json(DIR + "v19t21.json").get("parts", []):
		for b in _json(DIR + str(part)).get("bouts", []):
			var L: Array = b.log
			out.append({"seed": str(b.get("seed", "?")), "L": L, "B": MDBeatList.build(L, 0, -1, ["A", "B"])})
	return out


## every ground episode: a landed takedown and the ground beats after it up to (and with) the stand-up / the end
static func ground_eps(bouts: Array) -> Array:
	var eps: Array = []
	for bo in bouts:
		var beats: Array = bo.B.beats
		var k := 0
		while k < beats.size():
			var b: Dictionary = beats[k]
			if str(b.kind) == "takedown" and bool(b.get("ok", false)) and MDGround.POS.has(str(b.get("to", ""))):
				var ep: Array = [b]
				var j := k + 1
				while j < beats.size() and str(beats[j].kind) in ["ground", "standup", "takedown"] and float(beats[j].t) - float(b.t) < MAX_S:
					ep.append(beats[j])
					j += 1
					if str(ep.back().kind) == "standup" and not MDGround.POS.has(str(ep.back().get("to", ""))):
						break
				if ep.size() > 1:
					eps.append({"seed": bo.seed, "beats": ep})
				k = j
			else:
				k += 1
	return eps


func _ground_arm(bouts: Array, quick: bool) -> void:
	var eps := ground_eps(bouts)
	if quick:
		eps = eps.slice(0, 10)
	var nb := 0
	for e in eps:
		nb += (e.beats as Array).size()
	print("MDFENCE2 GROUND %d ground episodes (%d beats) of the %d fixture bouts, each laid down on the fence" % [eps.size(), nb, bouts.size()])
	Ground.replace_off = true
	var ctl := {"wire": 0, "near": 0, "hold": 0.0, "holds": 0, "worst": "", "hold_what": ""}
	for k in eps.size():
		await _ground_ep(eps[k], k, ctl)
	Ground.replace_off = false
	print("MDFENCE2 GROUND control (re-place off = main): %d of %d near-fence ground frames with a joint past the fence%s" % [int(ctl.wire), int(ctl.near), ("; first: " + str(ctl.worst)) if str(ctl.worst) != "" else ""])
	_check(int(ctl.wire) > 0, "CONTROL GROUND the re-place off reads joints past the fence (%d frames): the ruler sees it" % int(ctl.wire))
	var tot := {"wire": 0, "near": 0, "hold": 0.0, "holds": 0, "worst": "", "hold_what": ""}
	var re0: int = int(pc.ground.replaced)
	for k in eps.size():
		await _ground_ep(eps[k], k, tot)
	print("MDFENCE2 GROUND re-placed %d of %d later ground beats at their cut; a re-place moved a joint of the men up to %.2f m (carried by the hand-over blend)" % [int(pc.ground.replaced) - re0, nb - eps.size(), float(pc.ground.most_move)])
	_check(int(tot.near) > 0 and int(tot.wire) == 0, "GROUND every ground frame within %.1f m of the fence keeps every joint inside it (%d of %d frames past%s)" % [NEAR_M, int(tot.wire), int(tot.near), ("; first: " + str(tot.worst)) if str(tot.worst) != "" else ""])
	# HOLD: the mat is never re-placed inside a held position (0 frames), and the drawn hips move no more than HOLD_M beyond what
	# main's own hold shows (GrapplePlayer's held breath and its whole-body place layer move a lying man's hips a few cm by design)
	_check(int(tot.holds) > 0 and int(tot.get("moved", 0)) == 0 and float(tot.hold) <= maxf(HOLD_M, float(ctl.hold) + 0.01),
		"GROUND HOLD no lying man slides inside a held position: the mat re-placed in %d hold frames; hips moved at most %.3f m (main's own hold life: %.3f m, bar %.2f m or main + 0.01) over %d holds; worst: %s" % [int(tot.get("moved", 0)), float(tot.hold), float(ctl.hold), maxf(HOLD_M, float(ctl.hold) + 0.01), int(tot.holds), str(tot.hold_what)])


## one ground episode: the pair standing on a fence side, the takedown laid where they stand, every ground beat on its time
func _ground_ep(ep: Dictionary, k: int, r: Dictionary) -> void:
	var v2 = pc.stage.v2
	var G = pc.ground
	var beats: Array = ep.beats
	var td: Dictionary = beats[0]
	var down: int = 1 - int(td.k) if str(td.get("card", "")) != "pull_guard" else int(td.k)
	pc.cage.set_on(-1)
	v2.pair.walk_to(Vector3.ZERO)
	v2.pair.pin = false
	CR.rest_m = CR.rest_for("CLOSE")
	var ang := deg_to_rad(53.0 * k)
	var out := Vector3(cos(ang), 0.0, sin(ang))
	var me := Cage.spot(out * 2.0, out * (2.0 - CR.rest_m))
	for i in 2:
		v2._home[i] = me if i == down else me - out * CR.rest_m
	v2.queue([], pc.t, pc.t + 600.0)
	await _frames(int(0.8 * FPS))
	var t0: float = pc.t
	var top := 0
	var bi := 0
	var hold0: Array = []
	var fired_at := -1.0
	var hold_what := ""
	while pc.t < t0 + float(beats.back().t) - float(td.t) + float(beats.back().get("dur", 2.0)) + 0.6:
		while bi < beats.size() and t0 + float(beats[bi].t) - float(td.t) <= pc.t:
			var b: Dictionary = beats[bi]
			if str(b.kind) == "takedown" and bool(b.get("ok", false)):
				top = int(b.k) if str(b.card) != "pull_guard" else 1 - int(b.k)
			elif bool(b.get("ok", false)) and str(b.get("card", "")) in ["scissor_sweep", "bridge_escape"]:
				top = int(b.k)
			var to := str(b.get("to", ""))
			var re0: int = int(G.replaced)
			G.fire(b, {"ground": {"pos": to, "top": top} if MDGround.POS.has(to) else null})
			if show and int(G.replaced) > re0:
				print("    re-placed %s %s>%s at %+.2f s" % [b.get("card", ""), b.get("from", ""), b.get("to", ""), pc.t - t0])
			hold0 = []
			hold_what = "%s ep %d after %s %s>%s ids %s" % [ep.seed, k, b.get("card", ""), b.get("from", ""), b.get("to", ""), str(b.get("ids", []))]
			fired_at = pc.t
			bi += 1
		await process_frame
		if not G.active or not shown[0].has("Hips"):
			continue
		var mid: Vector3 = ((shown[0].Hips as Vector3) + (shown[1].Hips as Vector3)) * 0.5
		if Cage.fence_room(mid) <= NEAR_M:
			r.near = int(r.near) + 1
			var past := false
			for i in 2:
				for bn in BONES:
					var p: Vector3 = shown[i].get(bn, Vector3.ZERO)
					if Cage.fence_room(p) < 0.0:
						past = true
						if str(r.worst) == "":
							r.worst = "%s ep %d: %s %s %.2f m past, beat %s %s>%s" % [ep.seed, k, ["blue", "red"][i], bn, -Cage.fence_room(p), beats[bi - 1].get("card", ""), beats[bi - 1].get("from", ""), beats[bi - 1].get("to", "")]
						break
			if past:
				r.wire = int(r.wire) + 1
		# HOLD: the sequence played out, the position held until the next beat - the hips stay put
		if G.player.done() and pc.t - fired_at > 0.3:
			if hold0.is_empty():
				hold0 = [shown[0].Hips, shown[1].Hips, (pc.stage.boxers[0]["node"] as Node3D).global_position, (pc.stage.boxers[1]["node"] as Node3D).global_position, (G.poses[0].joints as PackedVector3Array)[0], (G.poses[1].joints as PackedVector3Array)[0], G.player.at]
				r.holds = int(r.holds) + 1
			else:
				if not (G.player.at as Transform3D).is_equal_approx(hold0[6]):
					r.moved = int(r.get("moved", 0)) + 1   # the mat re-placed inside a hold: a slide of lying men
				for i in 2:
					var d: float = Vector2((shown[i].Hips as Vector3).x - (hold0[i] as Vector3).x, (shown[i].Hips as Vector3).z - (hold0[i] as Vector3).z).length()
					if d > float(r.hold):
						r.hold = d
						r.hold_what = "%s, %s %.3f m at %.2f s into the hold (node moved %.3f m, joint0 %.3f m, cam %s)" % [hold_what, ["blue", "red"][i], d, pc.t - fired_at,
							(pc.stage.boxers[i]["node"] as Node3D).global_position.distance_to(hold0[2 + i]), (G.poses[i].joints as PackedVector3Array)[0].distance_to(hold0[4 + i]), str(G.player.get("impact_t"))]
	if show:
		print("  ep %d %s: %d beats, wire so far %d / %d" % [k, ep.seed, beats.size(), int(r.wire), int(r.near)])
	if G.active:
		G.release()
	await _frames(20)
	for i in 2:
		pc.stage.guard(i)


func _frames(n: int) -> void:
	for i in n:
		await process_frame
