extends SceneTree
## MENUFILM1 (S614): the menu background as a film of OUR 3D fighters - the two men in MMA kit in the cage, trading the beats a
## real bout of the rules decided (jabs, crosses, kicks, steps; no ground, no knockdown), played on the game's own 3D view (PC3D:
## the v2 player, PC3D.fire, the takes the game plays - no new animation). The HUD is never in the film: the frames are read from
## the 3D view's own SubViewport, sized 1920x1080. One slow broadcast lens: a low orbit and a push-in that come back to where they
## started after LOOP_S, so the film loops (the encode cross-fades its last XFADE_S onto its first). Fight-night light: the
## stage's arena light plus a red and a blue corner light behind each man. Windowed on the never-shown desktop only:
##   python ops/Tools/godot_slot.py run --who menufilm1 -- python tools/hidden_desktop.py run --timeout=1200 <godot.exe> --path . \
##     --windowed --resolution 1920x1080 --audio-driver Dummy --fixed-fps 60 --script res://tools/menufilm1_film.gd -- <out_dir> [secs=21]
## Writes <out>/f_%04d.jpg (30 a second) and <out>/menufilm1_report.json (the bout window, every beat fired, the lens).

const SCENE := "res://scenes/mmaduel/PunchersChance.tscn"
const FIGHTERS := ["fighter_kickboxer", "fighter_pressure_boxer"]
const MDBeatList := preload("res://scripts/fight3d/md/MDBeatList.gd")
const CR := preload("res://scripts/fight3d/v2/ChoreoRules.gd")
const RopeFade := preload("res://scripts/fight3d/RopeFade.gd")
const FIXTURE := "res://tests/fixtures/mmaduel/v19t21.json"
const LOOP_S := 20.0
const XFADE_S := 1.0
const LEAD_S := 1.0          # the beats start, then the film does
const STANDING := ["punch", "kick", "step", "clinch", "answer", "feint", "setup", "breath"]
const OFF := ["takedown", "ground", "standup", "count", "bell", "end", "rise"]   # a window with one of these is not filmed

var out := "docs/menufilm1/frames"
var secs := LOOP_S + XFADE_S
var vp: SubViewport
var u = null
var pc = null
var report := {}


class Lens extends Node:
	## the film's camera, after PC3D's own (process_priority): an orbit of +-ORBIT around the side-on view of the pair, a push-in,
	## both on LOOP_S so the lens at LOOP_S + x is the lens at x
	const ORBIT := 0.22
	const YAW := 0.12         # the orbit's middle: 20 deg off side-on toward your man's back (the game's camera B leans the same way)
	const DIST := 2.35        # inside the cage (its flats stand 2.75 m from the middle): no wire between the lens and the men
	const PUSH := 0.25
	const IN_CAGE := 2.4      # the lens never stands further than this from the cage's middle
	const LENS_H := 0.72
	const LOOK_Y := 0.95
	const FOV := 62.0         # both men about 55% of the frame's height: they read between the menu list and the face-off card
	const SHIFT := -0.10      # how far the lens aims left of the pair (m; below 0 = right of it): the pair sits a little left of the middle, between the main menu's list (left) and its face-off card (right)
	var pc = null
	var t0 := 0.0
	var base := Vector3.BACK  # the side-on direction at the start (fixed: the orbit never flips across the line)
	var mid := Vector3.ZERO
	var started := false

	func _ready() -> void:
		process_priority = 100

	func _process(delta: float) -> void:
		if pc == null or pc.stage == null:
			return
		var st = pc.stage
		var a: Vector3 = (st.boxers[0]["node"] as Node3D).global_position
		var b: Vector3 = (st.boxers[1]["node"] as Node3D).global_position
		var m := Vector3((a.x + b.x) * 0.5, 0.0, (a.z + b.z) * 0.5)
		if not started:
			started = true
			mid = m
			var ax := Vector3(b.x - a.x, 0.0, b.z - a.z).normalized()
			base = (ax.cross(Vector3.UP) * cos(YAW) - ax * sin(YAW)).normalized()   # side-on, blue (you) on the left, a little behind him
		mid = mid.lerp(m, 1.0 - exp(-delta / 1.6))   # a calm follow: the lens drifts with the pair, never snaps
		var tt: float = float(pc.t) - t0
		var w: float = TAU * tt / LOOP_S
		var ang: float = ORBIT * sin(w)
		var dir := base.rotated(Vector3.UP, ang)
		var d: float = DIST - PUSH * (0.5 - 0.5 * cos(w))
		var flat := mid + dir * d
		if Vector2(flat.x, flat.z).length() > IN_CAGE:
			flat = flat * (IN_CAGE / Vector2(flat.x, flat.z).length())
		var pos := flat + Vector3.UP * (LENS_H + 0.06 * sin(w + 1.0))
		var right := Vector3.UP.cross(dir).normalized()   # the screen's right, seen from the lens
		var look := mid + Vector3.UP * LOOK_Y - right * SHIFT
		var cam = st.camera
		cam.fov = FOV
		cam.call("_place_lens", pos, look)
		RopeFade.clear(pos, st._ring_side, a, b, delta)


func _initialize() -> void:
	for a in OS.get_cmdline_user_args():
		var s := str(a)
		if s.begins_with("secs="):
			secs = float(s.substr(5))
		elif not s.contains("="):
			out = s
	DirAccess.make_dir_recursive_absolute(out)
	vp = SubViewport.new()
	vp.size = Vector2i(1920, 1080)
	vp.render_target_update_mode = SubViewport.UPDATE_ALWAYS
	root.add_child(vp)
	_main()


func _main() -> void:
	var win: Dictionary = _window()
	if win.is_empty():
		print("MENUFILM1 FAIL no standing window")
		quit(1)
		return
	var f := FileAccess.open("user://menufilm1_settings.json", FileAccess.WRITE)
	f.store_string(JSON.stringify({"hints": false, "howto_seen": true, "intro": "off", "view3d": "3d", "sound": "off", "speed": 1, "diff": "fighter"}))
	f.close()
	u = load(SCENE).instantiate()
	u.settings_path = "user://menufilm1_settings.json"
	u.layout_path = "user://menufilm1_layout.json"
	u.show_front = false
	u.show_help_first = false
	u.auto = false
	vp.add_child(u)
	await _frames(5)
	u.start(FIGHTERS[0], FIGHTERS[1], "614")
	var w0 := Time.get_ticks_msec()
	while (u.busy or u.q == null) and Time.get_ticks_msec() - w0 < 120000:
		await process_frame
	u.step_until(func(q): return q.t == "commit" and q.st.ground == null and q.st.kd == null)
	await _frames(30)
	pc = u.p3d
	if pc == null or pc.stage == null or pc.stage.v2 == null:
		print("MENUFILM1 FAIL no 3D view")
		quit(1)
		return
	# the 3D view alone, full frame: its SubViewport at 1920x1080, drawn every frame; the HUD is not in it
	var holder: SubViewportContainer = pc.get_node("View")
	holder.size = Vector2(1920, 1080)
	var v3: SubViewport = pc._vp
	v3.size = Vector2i(1920, 1080)
	v3.render_target_update_mode = SubViewport.UPDATE_ALWAYS
	pc.on = false   # PC3D's own lens stands still; the film's lens (Lens) places the stage camera
	CR.rest_m = CR.rest_for("MID")
	_lights()
	var lens := Lens.new()
	lens.pc = pc
	pc.stage.add_child(lens)
	await _frames(60)
	# the bout window, on the 3D view's clock
	var B: Dictionary = MDBeatList.build(win.log, int(win.from), int(win.to), ["A", "B"], float(pc.t) + 0.15, "STANDING")
	var beats: Array = B.beats.filter(func(b): return str(b.kind) in STANDING)
	pc.stage.v2.queue(beats.filter(func(b): return str(b.kind) in ["punch", "step"]), pc.t, float(B.seconds))
	var t_film: float = float(pc.t) + LEAD_S
	lens.t0 = t_film
	var fired: Array = []
	var n := 0
	var fr := 0
	var next := 0
	while n < int(round(secs * 30.0)):
		while next < beats.size() and float(beats[next].t) <= float(pc.t):
			pc.fire(beats[next])
			fired.append({"t": snappedf(float(beats[next].t) - t_film, 0.01), "k": int(beats[next].k), "kind": str(beats[next].kind), "move": str(beats[next].move), "result": str(beats[next].get("result", ""))})
			next += 1
		await process_frame
		fr += 1
		if float(pc.t) >= t_film and fr % 2 == 0:
			await RenderingServer.frame_post_draw
			v3.get_texture().get_image().save_jpg(out.path_join("f_%04d.jpg" % n), 0.93)
			n += 1
	report = {"fixture": FIXTURE, "bout": win.bout, "from": win.from, "to": win.to, "window_s": snappedf(float(B.seconds) - float(pc.t), 0.1),
		"moves": win.moves, "frames": n, "fps": 30, "loop_s": LOOP_S, "xfade_s": XFADE_S, "fired": fired}
	var fo := FileAccess.open(out.path_join("menufilm1_report.json"), FileAccess.WRITE)
	fo.store_string(JSON.stringify(report, "  "))
	fo.close()
	print("MENUFILM1 DONE frames=", n, " beats=", fired.size(), " moves=", win.moves)
	u.queue_free()
	await _frames(10)
	quit(0)


## red and blue corner light: one lamp high behind each man (blue = you, man 0), aimed at the pair; the arena light stays the stage's
func _lights() -> void:
	var st = pc.stage
	var a: Vector3 = (st.boxers[0]["node"] as Node3D).global_position
	var b: Vector3 = (st.boxers[1]["node"] as Node3D).global_position
	var ax := Vector3(b.x - a.x, 0.0, b.z - a.z).normalized()
	for i in 2:
		var l := OmniLight3D.new()
		l.light_color = Color("#3d7fe0") if i == 0 else Color("#d9534a")
		l.light_energy = 3.5
		l.omni_range = 6.0
		l.shadow_enabled = false
		st.add_child(l)
		l.global_position = (-ax if i == 0 else ax) * 2.4 + Vector3.UP * 2.3


## a stretch of one fixture bout from a round's start: standing all the way (no takedown, ground, knockdown or bell), at least
## LOOP_S + XFADE_S + LEAD_S + 1 long; the one with the most different strikes (a kick in it first)
func _window() -> Dictionary:
	var idx = JSON.parse_string(FileAccess.get_file_as_string(FIXTURE))
	var best := {}
	var best_score := -1
	var need: float = secs + LEAD_S + 1.0
	var bn := 0
	var longest := 0.0
	for part in idx.parts:
		var fx = JSON.parse_string(FileAccess.get_file_as_string("res://tests/fixtures/mmaduel/" + str(part)))
		for bt in fx.bouts:
			bn += 1
			if bn > 400:
				break
			var L: Array = bt.log
			for i in L.size():
				if str(L[i].get("t", "")) != "START":
					continue
				for j in range(i + 4, mini(L.size(), i + 400)):
					if str(L[j - 1].get("t", "")) in ["ROUND_END", "OVER"]:
						break
					var B: Dictionary = MDBeatList.build(L, i, j, ["A", "B"], 0.0, "STANDING")
					var bad := false
					var moves := {}
					for b in B.beats:
						if str(b.kind) in OFF:
							bad = true
							break
						if str(b.kind) in ["punch", "kick"]:
							moves[str(b.move)] = true
					if bad:
						break
					longest = maxf(longest, float(B.seconds))
					if float(B.seconds) >= need:
						var kicks := moves.keys().filter(func(m): return str(m).begins_with("md_")).size()
						var score: int = moves.size() + (3 if kicks > 0 else 0)
						if score > best_score:
							best_score = score
							best = {"log": L, "from": i, "to": j, "bout": bn, "moves": moves.keys()}
						break
	print("MENUFILM1 window longest ", longest, " need ", need, " found ", not best.is_empty())
	return best


func _frames(n: int) -> void:
	for i in n:
		await process_frame
