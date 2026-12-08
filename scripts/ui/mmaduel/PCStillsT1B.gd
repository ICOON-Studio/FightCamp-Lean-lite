extends SceneTree
## TOURNEY1B (S608): the game's stills for the two page stills, windowed at 1920x1080 on the hidden desktop only:
##   python tools/hidden_desktop.py run --timeout=300 <godot.exe> --path . --windowed --resolution 1920x1080 --audio-driver Dummy
##     --script res://scripts/ui/mmaduel/PCStillsT1B.gd -- docs/tourney1b
## 1. ground_hud_after_godot.png: the way down (as tools/groundart1b_film.gd plays it) to the hold, the camera straight above; at every
##    drawn frame of the move the top HUD pieces must be visible, inside the screen, and drawn after (over) the stage art - the page's
##    bug 1 check (docs/tourney1b/check_ground_hud.py) in the game's own tree order. Prints GROUND_HUD_GODOT PASS|FAIL.
## 2. his_turn_v16_godot.png: TEST 1.6 (v16), his turn, an attack ? with its STRIKE / GRAPPLE band, a Read spent after the first
##    answer - the second answer open (PCStillsA3's moment on the v16 rules).

const SCENE := "res://scenes/mmaduel/PunchersChance.tscn"
const HUD := ["pYou", "pHim", "mid"]
var SEEDS: Array = range(608, 660).map(func(x): return str(x))

var out := "docs/tourney1b"
var vp: SubViewport
var report := {}


func _initialize() -> void:
	var ua: PackedStringArray = OS.get_cmdline_user_args()
	if ua.size() > 0:
		out = ua[0]
	DirAccess.make_dir_recursive_absolute(out)
	vp = SubViewport.new()
	vp.size = Vector2i(1920, 1080)
	vp.render_target_update_mode = SubViewport.UPDATE_ALWAYS
	vp.transparent_bg = false
	root.add_child(vp)
	_main()


func _open(instant: bool, rules: String = ""):
	var f := FileAccess.open("user://t1b_settings.json", FileAccess.WRITE)
	f.store_string(JSON.stringify({"hints": false, "howto_seen": true, "sound": "off"}))
	f.close()
	if FileAccess.file_exists("user://t1b_layout.json"):
		DirAccess.remove_absolute(ProjectSettings.globalize_path("user://t1b_layout.json"))
	var u = load(SCENE).instantiate()
	u.instant = instant
	u.settings_path = "user://t1b_settings.json"
	u.layout_path = "user://t1b_layout.json"
	u.show_help_first = false
	u.show_front = false
	if rules != "":
		u.start_rules = rules
	vp.add_child(u)
	await process_frame
	return u


## the HUD over the stage: each piece's holder visible, inside 1920x1080, with something in it, and later in the tree than the art
func _hud_bad(u) -> Array:
	var bad: Array = []
	var art_i: int = u.art.get_index()
	for id in HUD:
		var h: Control = u.holders.get(id)
		if h == null:
			bad.append(id + " missing")
			continue
		if not h.is_visible_in_tree() or h.get_child_count() == 0:
			bad.append(id + " hidden")
		if h.get_index() < art_i or h.z_index < u.art.z_index:
			bad.append(id + " under the stage")
		for c in h.get_children():
			if c is Control and c.visible:
				var r: Rect2 = c.get_global_rect()
				if r.position.y < -1 or r.end.y > 1081 or r.position.x < -1 or r.end.x > 1921:
					bad.append(id + " out of the screen")
	return bad


func _ground() -> void:
	var u = await _open(false)
	u.start("fighter_pressure_boxer", "fighter_chain_wrestler", "TOURNEY1_CLAUDE_3")
	var t0: int = Time.get_ticks_msec()
	while (u.busy or u.q == null or Time.get_ticks_msec() - t0 < 9000) and Time.get_ticks_msec() - t0 < 60000:
		await process_frame
	var G = u.art.ground
	var s: Dictionary = preload("res://scripts/ui/mmaduel/PCDecor.gd").snap(u.st).duplicate(true)
	s.clinch = false
	s.kd = null
	s.ground = {"pos": "OPEN_GUARD", "top": 0}
	u.render(s, null)
	var bad: Array = []
	var n := 0
	var top_k := 0.0
	var ts: int = Time.get_ticks_msec()
	while Time.get_ticks_msec() - ts < 7000:
		await RenderingServer.frame_post_draw
		n += 1
		if not G.fr.is_empty():
			top_k = maxf(top_k, float(G.fr[12]))
		for b in _hud_bad(u):
			if not bad.has(b):
				bad.append(b)
	vp.get_texture().get_image().save_png(out.path_join("ground_hud_after_godot.png"))
	report["ground"] = {"ok": G.ok, "frames": n, "camera_top": top_k, "bad": bad}
	print("GROUND_HUD_GODOT ", "PASS" if bad.is_empty() and G.ok and top_k >= 1.0 else "FAIL", " ", JSON.stringify(report["ground"]))
	u.queue_free()


static func _atk(q) -> bool:
	return q != null and (q.t == "read" or q.t == "react") and q.st.plan.cards[q.k].tell == "ATTACK" and int(q.st.f[q.pi].get("a2n", 0)) >= 1 and q.st.f[q.pi].token > 0


## a later ? of his still hidden (its STRIKE / GRAPPLE band shows) - docs/tourney1b/shots_t1b.py's moment
static func _hidden_atk_after(q) -> bool:
	var cards: Array = q.st.plan.cards
	for i in range(q.k + 1, cards.size()):
		if cards[i].tell == "ATTACK" and not bool(cards[i].get("revealed", false)):
			return true
	return false


func _his_turn() -> void:
	var pred := func(q): return _atk(q) and bool(q.st.f[q.pi].get("a2read", false)) and q.st.ground == null and _hidden_atk_after(q)
	for pair in [["fighter_kickboxer", "fighter_chain_wrestler"], ["fighter_pressure_boxer", "fighter_bjj_technician"], ["fighter_kickboxer", "fighter_pressure_boxer"]]:
		for seed in SEEDS:
			var u = await _open(true, "v16")
			u.start(pair[0], pair[1], seed)
			u.step_until(pred)
			if u.q != null and pred.call(u.q):
				for i in 6:
					await process_frame
				await RenderingServer.frame_post_draw
				vp.get_texture().get_image().save_png(out.path_join("his_turn_v16_godot.png"))
				report["his_turn"] = {"pair": pair, "seed": seed, "version": u.TX.VERSION if u.get("TX") != null else ""}
				print("FOUND his_turn_v16 ", JSON.stringify(report["his_turn"]))
				u.queue_free()
				return
			u.queue_free()
	print("NOT FOUND his_turn_v16")


func _main() -> void:
	await _ground()
	await _his_turn()
	var f := FileAccess.open(out.path_join("stills_t1b_godot.json"), FileAccess.WRITE)
	f.store_string(JSON.stringify(report, " "))
	f.close()
	print("STILLS DONE ", report.size())
	quit(0)
