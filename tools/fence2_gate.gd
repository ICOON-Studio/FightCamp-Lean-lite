extends RefCounted
## FENCE2: the gate stills and films of tools/fence2_stills.gd, split for the 500-line rule. t = the stills tool (its pc, shot,
## frames, on_fence, middle, queue_beats, step, a_punch).
##   mode=gate: red_guard (the lean off = main: the man on the fence in his plain guard), red_cagecut (the Cage Cut as it is: a step
##     in - the push is a GAP), lean_side, lean_three_q (the lean from a second side), lean_punch (his punch out of the lean, at its
##     contact), cut_contact / cut_half (the Cage Cut's step and the walk half-way: unchanged, the gap), ground_red / ground_after
##     (a ground move near the fence: the re-place off = main / on); film/ 12 s: Cage Cut -> walk -> lean -> his punch -> middle
##   mode=walk: steps/<take>.png (each step variation mid-step in the walk) and walk/ (12 s of walks to the fence and back)

const Cage := preload("res://scripts/ui/mmaduel/PC3DCage.gd")
const Ground := preload("res://scripts/ui/mmaduel/PC3DGround.gd")
const MDGround := preload("res://scripts/fight3d/md/MDGround.gd")
const StepPlay := preload("res://scripts/fight3d/v2/StepPlay.gd")
const ON := 0
const PUSH := 1

var t = null


func run(tool, mode: String) -> void:
	t = tool
	if mode == "gate":
		await _gate()
	elif mode == "groundpick":
		await _ground_pick()
	elif mode == "walk":
		await _walk()


func _gate() -> void:
	var pc = t.pc
	var punch: Dictionary = t.a_punch()
	# RED first: main's man on the fence (lean off) and main's Cage Cut
	Cage.lean_off = true
	await t.on_fence(ON)
	await t.frames(90)
	await t.shot("red_guard")
	Cage.lean_off = false
	await t.middle()
	t.queue_beats([t.step(PUSH, "step_in", 0.05, "cage_cut")], 4.0)
	await t.frames(12)
	pc.cage.set_on(ON)
	await t.frames(24)
	await t.shot("red_cagecut")
	await t.frames(24)
	await t.shot("cut_half")
	# THE LEAN: on the fence, a second later he shells up
	await t.frames(200)
	await t.shot("lean_side")
	# his punch out of the lean (a beat of his: the player's own take change)
	var pb: Dictionary = punch.merged({"t": pc.t + 0.3, "k": ON, "who": "ab"[ON], "result": "lands", "line": 0}, true)
	t.queue_beats([pb], 3.0)
	var ct: float = pc.fire(pb)
	while pc.t < ct + 0.03:
		await t.process_frame
	await t.shot("lean_punch")
	await t.frames(150)
	await t.shot("lean_again")
	# the lean on another side of the cage (a three-quarter look)
	pc.cage.set_on(-1)
	await t.frames(30)
	var v2 = pc.stage.v2
	for i in 2:
		v2._home[i] = Vector3(0.0, 0.0, -0.6 - (0.0 if i == ON else 1.0) * 0.9)
		pc.stage.guard(i)
	t.queue_beats([], 30.0)
	pc.cage.set_on(ON)
	await t.frames(330)
	await t.shot("lean_three_q")
	await _ground_pick()
	# the ground near the fence: a double leg where they stand, then a guard pass and the back taken - re-place off (main) / on
	for arm in [true, false]:
		Ground.replace_off = arm
		await t.on_fence(ON)
		pc.cage.set_on(-1)
		var seq := [["double_leg", "STANDING", "OPEN_GUARD", PUSH], ["guard_pass", "OPEN_GUARD", "SIDE_CONTROL", PUSH], ["take_the_back", "SIDE_CONTROL", "BACK_CONTROL", PUSH]]
		for s in seq:
			var row: Dictionary = MDGround.steps_for(str(s[0]), str(s[1]), str(s[2]), true, false)
			pc.ground.fire({"kind": "takedown" if str(s[1]) == "STANDING" else "ground", "card": s[0], "from": s[1], "to": s[2], "ids": row.ids, "k": s[3], "dur": 3.0, "line": -1},
				{"ground": {"pos": s[2], "top": PUSH}})
			await t.frames(int(3.2 * 60))
			await t.shot(("ground_red_" if arm else "ground_after_") + str(s[2]).to_lower())
		pc.ground.release()
		await t.frames(40)
	Ground.replace_off = false
	await _film(punch, "film")


## the ground move after a takedown at the fence that puts a joint furthest past the wire on main (re-place off), then that
## moment shot with the re-place off (ground_red_pick) and on (ground_after_pick)
const PROBE := [["guard_pass", "OPEN_GUARD", "SIDE_CONTROL"], ["half_guard_pass", "HALF_GUARD", "SIDE_CONTROL"], ["side_control_advance", "SIDE_CONTROL", "MOUNT"],
	["take_the_back", "SIDE_CONTROL", "BACK_CONTROL"], ["scissor_sweep", "OPEN_GUARD", "MOUNT"], ["hip_escape", "SIDE_CONTROL", "OPEN_GUARD"],
	["technical_standup", "OPEN_GUARD", "STANDING"], ["armbar", "MOUNT", "MOUNT"]]
const ROOM_BONES := ["Head", "Neck", "Chest", "Hips", "LeftLowerLeg", "RightLowerLeg", "LeftFoot", "RightFoot"]


func _ground_try(mv: Array, side: int, shoot: String, at_s: float) -> Array:
	var pc = t.pc
	await t.on_fence(side)
	pc.cage.set_on(-1)
	var top: int = 1 - side
	var d0: Dictionary = MDGround.steps_for("double_leg", "STANDING", str(mv[1]), true, false)
	pc.ground.fire({"kind": "takedown", "card": "double_leg", "from": "STANDING", "to": mv[1], "ids": d0.ids, "k": top, "dur": 3.0, "line": -1}, {"ground": {"pos": mv[1], "top": top}})
	await t.frames(int(3.4 * 60))
	var row: Dictionary = MDGround.steps_for(str(mv[0]), str(mv[1]), str(mv[2]), true, false)
	var to_top: int = side if str(mv[0]) in ["scissor_sweep"] else top
	pc.ground.fire({"kind": "standup" if str(mv[2]) == "STANDING" else "ground", "card": mv[0], "from": mv[1], "to": mv[2], "ids": row.ids, "k": top, "dur": 2.6, "line": -1},
		{"ground": {"pos": mv[2], "top": to_top} if MDGround.POS.has(str(mv[2])) else null})
	var worst := [9.0, 0.0]
	var t0: float = pc.t
	for f in int(3.0 * 60):
		await t.process_frame
		if not pc.ground.active:
			break
		for i in 2:
			for b in ROOM_BONES:
				var r: float = Cage.fence_room(pc.ground.bone(i, b))
				if r < float(worst[0]):
					worst = [r, pc.t - t0]
		if shoot != "" and pc.t - t0 >= at_s:
			await t.shot(shoot)
			shoot = ""
	if pc.ground.active:
		pc.ground.release()
	await t.frames(30)
	return worst


func _ground_pick() -> void:
	var best := {"room": 9.0}
	Ground.replace_off = true
	for side in [ON, PUSH]:
		for mv in PROBE:
			var w: Array = await _ground_try(mv, side, "", 0.0)
			print("GROUND PROBE %s side %d: least room %.2f m at %.2f s" % [str(mv[0]), side, float(w[0]), float(w[1])])
			if float(w[0]) < float(best.room):
				best = {"room": float(w[0]), "at": float(w[1]), "mv": mv, "side": side}
	if not best.has("mv"):
		return
	await _ground_try(best.mv, int(best.side), "ground_red_pick", float(best.at))
	Ground.replace_off = false
	var after: Array = await _ground_try(best.mv, int(best.side), "ground_after_pick", float(best.at))
	t.report["ground_pick"] = {"move": best.mv, "side": best.side, "main_room_m": snappedf(float(best.room), 0.01), "after_room_m": snappedf(float(after[0]), 0.01), "at_s": snappedf(float(best.at), 0.01)}
	print("GROUND PICK ", JSON.stringify(t.report["ground_pick"]))


## 12 s: the Cage Cut (his step in), the walk, the lean, his punch out of it, Pivot Out and the walk back to the middle; 20 frames a second
func _film(punch: Dictionary, dir: String) -> void:
	var pc = t.pc
	DirAccess.make_dir_recursive_absolute(t.out.path_join(dir))
	await t.middle()
	var b2: Dictionary = punch.merged({"t": pc.t + 5.6, "k": ON, "who": "ab"[ON], "result": "lands", "line": 0}, true)
	t.queue_beats([t.step(PUSH, "step_in", 0.05, "cage_cut"), b2], 12.0)
	var n := 0
	for fr in 12 * 60:
		if fr == 12:
			pc.cage.set_on(ON)
		if fr == int(5.6 * 60) - 1:
			pc.fire(b2)
		if fr == int(8.4 * 60):
			pc.cage.set_on(-1)
			t.queue_beats([t.step(ON, "step_out", 0.05)], 4.0)
		await t.process_frame
		if fr % 3 == 0:
			await RenderingServer.frame_post_draw
			t.vp.get_texture().get_image().save_png(t.out.path_join(dir + "/f_%04d.png" % n))
			n += 1
	print("FILM %s frames %d, leans %d" % [dir, n, int(pc.cage.leans)])


## part 4: each variation mid-step while the pair is walked, then 12 s of walks to the fence and back (in, out, in from another side)
func _walk() -> void:
	var pc = t.pc
	var v2 = pc.stage.v2
	DirAccess.make_dir_recursive_absolute(t.out.path_join("steps"))
	DirAccess.make_dir_recursive_absolute(t.out.path_join("walk"))
	var seen := {}
	var w0: int = int(v2.walk.varied)
	for rep in 6:
		await t.middle()
		pc.cage.set_on(ON if rep % 2 == 0 else PUSH)
		for fr in 240:
			await t.process_frame
			for i in 2:
				var ap: AnimationPlayer = pc.stage.boxers[i]["ap"]
				var c: String = ap.current_animation
				if c.begins_with("st_") and not seen.has(c) and ap.current_animation_position > 0.45 * ap.current_animation_length:
					seen[c] = true
					await t.shot("steps/" + c)
		pc.cage.set_on(-1)
		await t.frames(200)
	print("WALK step takes seen: %s; variations played %d" % [str(seen.keys()), int(v2.walk.varied) - w0])
	await t.middle()
	var n := 0
	for fr in 12 * 60:
		if fr == 6:
			pc.cage.set_on(ON)
		if fr == 4 * 60:
			pc.cage.set_on(-1)
		if fr == int(7.5 * 60):
			pc.cage.set_on(PUSH)
		await t.process_frame
		if fr % 3 == 0:
			await RenderingServer.frame_post_draw
			t.vp.get_texture().get_image().save_png(t.out.path_join("walk/f_%04d.png" % n))
			n += 1
	print("FILM walk frames %d, variations played %d" % [n, int(v2.walk.varied) - w0])
