extends SceneTree
## FENCE2 (S616): the fence through the GAME's camera - the real fight screen (PunchersChance, 1920x1080, his camera B), stopped
## at the player's turn; moments played on its own 3D view (PC3D: the v2 player, PC3D.fire, the cage state handed to PC3D.cage
## as PC3D.sync does). Windowed on the never-shown desktop only, through godot_slot:
##   python ops/Tools/godot_slot.py run --who fence2 -- python tools/hidden_desktop.py run --timeout=900 <godot.exe> --path . \
##     --windowed --resolution 1920x1080 --audio-driver Dummy --fixed-fps 60 --script res://tools/fence2_stills.gd -- <out_dir> mode=<m>
## mode=census (part 2): each candidate take we own, frozen at its telling frame on the right man at the fence -> census_<take>.png
## mode=gate (parts 1+3): red_*, lean_*, push_*, ground_* stills + film/ (12 s: Cage Cut -> push -> walk -> lean -> punch out -> middle)
## mode=walk (part 4): steps/<take>.png and walk/ (12 s of the walk with the step variations)

const SCENE := "res://scenes/mmaduel/PunchersChance.tscn"
const FIGHTERS := ["fighter_kickboxer", "fighter_pressure_boxer"]
const Cage := preload("res://scripts/ui/mmaduel/PC3DCage.gd")
const Ground := preload("res://scripts/ui/mmaduel/PC3DGround.gd")
const MDBeatList := preload("res://scripts/fight3d/md/MDBeatList.gd")
const MDGround := preload("res://scripts/fight3d/md/MDGround.gd")
const CR := preload("res://scripts/fight3d/v2/ChoreoRules.gd")
const Gate := preload("res://tools/fence2_gate.gd")

const ON := 0      # the man on the fence (YOU)
const PUSH := 1
## part 2: [take, who, the frame (s) that tells]
const CENSUS := [
	["pro_block_loop", ON, 0.73], ["pro_block_loop", ON, 2.2], ["pro_idle_hurt_v1", ON, 1.0], ["pro_idle_hurt_v3", ON, 0.9],
	["ow_side_lean", ON, 0.5], ["pro_idle_really_tired_v1", ON, 1.5], ["pro_back_dodge", ON, 0.93],
	["af_push", PUSH, 0.45], ["af_push", PUSH, 0.65], ["af_push", PUSH, 0.85], ["clinch_att", PUSH, 0.8], ["pro_block_straight_hit_v1", PUSH, 0.6],
	["st_dodge_adv", PUSH, 0.9], ["st_dodge_adv", PUSH, 1.3], ["st_dodge_ret", ON, 0.8], ["st_dodge_ret", ON, 1.4], ["st_in_c", PUSH, 0.35],
	["st_fwd_m", PUSH, 0.45], ["st_pivot_l_d", PUSH, 0.4], ["st_pivot_right_lo", PUSH, 0.5], ["st_pivot_left_hi", PUSH, 0.6],
	["st_advancing", PUSH, 0.5], ["pro_back_weave", ON, 0.47], ["pro_left_weave", PUSH, 0.43], ["pro_quick_weave", PUSH, 0.53],
]

var out := "docs/fence2"
var mode := "census"
var vp: SubViewport
var u = null
var pc = null
var report := {}


func _initialize() -> void:
	for a in OS.get_cmdline_user_args():
		if str(a).begins_with("mode="):
			mode = str(a).substr(5)
		elif not str(a).contains("="):
			out = str(a)
	DirAccess.make_dir_recursive_absolute(out)
	vp = SubViewport.new()
	vp.size = Vector2i(1920, 1080)
	vp.render_target_update_mode = SubViewport.UPDATE_ALWAYS
	root.add_child(vp)
	_main()


func _main() -> void:
	var f := FileAccess.open("user://fence2_settings.json", FileAccess.WRITE)
	f.store_string(JSON.stringify({"hints": false, "howto_seen": true, "intro": "off", "view3d": "3d", "sound": "off", "speed": 1, "diff": "fighter"}))
	f.close()
	u = load(SCENE).instantiate()
	u.settings_path = "user://fence2_settings.json"
	u.layout_path = "user://fence2_layout.json"
	u.show_front = false
	u.show_help_first = false
	u.auto = false
	vp.add_child(u)
	await frames(5)
	u.start(FIGHTERS[0], FIGHTERS[1], "616")
	var w0 := Time.get_ticks_msec()
	while (u.busy or u.q == null) and Time.get_ticks_msec() - w0 < 120000:
		await process_frame
	u.step_until(func(q): return q.t == "commit" and q.st.ground == null and q.st.kd == null)
	await frames(30)
	pc = u.p3d
	if pc == null or pc.stage == null or pc.stage.v2 == null:
		print("FENCE2_STILLS FAIL no 3D view")
		quit(1)
		return
	CR.rest_m = CR.rest_for("CLOSE")
	if mode == "census":
		await _census()
	elif mode == "census2":
		await _census_close()
	else:
		await Gate.new().run(self, mode)
	var fo := FileAccess.open(out.path_join("fence2_%s_report.json" % mode), FileAccess.WRITE)
	fo.store_string(JSON.stringify(report, "  "))
	fo.close()
	print("FENCE2_STILLS DONE ", report.size())
	u.queue_free()
	await frames(10)
	quit(0)


## part 2: each candidate on the right man, the pair on the fence, the take frozen at the frame that tells
func _census() -> void:
	DirAccess.make_dir_recursive_absolute(out.path_join("census"))
	for c in CENSUS:
		var clip := str(c[0])
		var i: int = int(c[1])
		var v2 = pc.stage.v2
		if not v2._has(i, clip):
			print("CENSUS missing ", clip, " on man ", i)
			report["census_" + clip] = {"missing": true}
			continue
		await on_fence(ON)
		v2._play(i, clip, maxf(float(c[2]) - 0.3, 0.0), "block", false)
		var ap: AnimationPlayer = pc.stage.boxers[i]["ap"]
		await frames(18)   # 0.3 s into it at its own pace, then held
		ap.speed_scale = 0.0
		await frames(6)
		await shot("census/%s_%03d" % [clip, roundi(float(c[2]) * 100.0)])
		ap.speed_scale = 1.0
		pc.stage.v2.guard(i)


## part 2, the push at its contact range: the pair closer (node gap GAP2) and the take on the pusher at a few frames
const GAP2 := [0.75, 0.95]
const CENSUS2 := [["af_push", [0.3, 0.45, 0.6]], ["clinch_att", [0.4, 0.8, 1.2]]]


func _census_close() -> void:
	DirAccess.make_dir_recursive_absolute(out.path_join("census"))
	for g in GAP2:
		for c in CENSUS2:
			for at_s in c[1]:
				await on_fence(ON)
				var v2 = pc.stage.v2
				v2.pair.hold(float(g), float(v2.t) + 5.0)
				await frames(40)
				v2._play(PUSH, str(c[0]), maxf(float(at_s) - 0.3, 0.0), "block", false)
				var ap: AnimationPlayer = pc.stage.boxers[PUSH]["ap"]
				await frames(18)
				ap.speed_scale = 0.0
				await frames(6)
				await shot("census/close%03d_%s_%03d" % [roundi(float(g) * 100.0), str(c[0]), roundi(float(at_s) * 100.0)])
				ap.speed_scale = 1.0
				v2.guard(PUSH)


## the pair walked to the fence (placed first near it: between moments, not shown)
func on_fence(who: int) -> void:
	var v2 = pc.stage.v2
	pc.cage.set_on(-1)
	pc.cage.back = false
	v2.pair.walk_to(Vector3.ZERO)
	v2.pair.pin = false
	var ax := Vector3.RIGHT
	for i in 2:
		v2._home[i] = ax * ((-1.0 if i == who else -1.0 + CR.rest_m)) + Vector3(-0.6, 0.0, 0.0)
		pc.stage.guard(i)
	queue_beats([], 30.0)
	pc.cage.set_on(who)
	await frames(150)


func middle() -> void:
	var v2 = pc.stage.v2
	pc.cage.set_on(-1)
	pc.cage.back = false
	v2.pair.walk_to(Vector3.ZERO)
	v2.pair.pin = false
	for i in 2:
		v2._home[i] = Vector3.RIGHT * (-0.5 if i == 0 else 0.5) * CR.rest_m
	queue_beats([], 2.0)
	await frames(60)


func queue_beats(beats: Array, secs: float) -> void:
	pc.stage.v2.queue(beats.filter(func(b): return str(b.kind) in ["punch", "step"]), pc.t, pc.t + secs)
	for b in beats:
		if str(b.kind) == "step":
			pc.fire(b)


func step(k: int, move: String, dt: float, card: String = "") -> Dictionary:
	var b: Dictionary = MDBeatList._beat(pc.t + dt, k, move, "step", 0, 1)
	if card != "":
		b["card"] = card
	return b


## a cross beat as the beat list makes them (from a fixture bout)
func a_punch() -> Dictionary:
	var idx = JSON.parse_string(FileAccess.get_file_as_string("res://tests/fixtures/mmaduel/v19t21.json"))
	for part in idx.parts:
		var fx = JSON.parse_string(FileAccess.get_file_as_string("res://tests/fixtures/mmaduel/" + str(part)))
		for b in fx.bouts:
			for x in MDBeatList.build(b.log, 0, -1, ["A", "B"]).beats:
				if str(x.kind) == "punch" and str(x.move) == "cross" and str(x.result) == "lands" and not bool(x.big):
					return x
	return {"kind": "punch", "move": "cross", "result": "lands", "def": "", "big": false, "zone": "HEAD", "card": "cross"}


func frames(n: int) -> void:
	for i in n:
		await process_frame


func shot(name: String) -> void:
	await RenderingServer.frame_post_draw
	vp.get_texture().get_image().save_png(out.path_join(name + ".png"))
	var men: Array = []
	var band_y: float = pc.global_position.y
	for i in 2:
		var m: Dictionary = pc.man(i)
		men.append({"head": [roundi(m.head.x), roundi(m.head.y + band_y)], "feet_y": roundi(maxf(m.fl.y, m.fr.y) + band_y),
			"in_band": m.head.y >= 0.0 and maxf(m.fl.y, m.fr.y) <= 640.0 and m.head.x >= 0.0 and m.head.x <= 1920.0})
	var hips: Vector3 = pc.ground.bone(ON, "Hips")
	report[name] = {"men": men, "on_fence_hips_m": snappedf(Cage.fence_room(hips), 0.01), "cage_on": pc.cage.on,
		"clips": [(pc.stage.boxers[0]["ap"] as AnimationPlayer).current_animation, (pc.stage.boxers[1]["ap"] as AnimationPlayer).current_animation]}
	print("STILL ", name, " ", JSON.stringify(report[name]))
