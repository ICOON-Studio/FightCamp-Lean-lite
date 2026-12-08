extends RefCounted
## GROUNDART1B (S608): the ground checks of tests/mmaduel_screen_test.gd (split out for the 500-line rule). The game has the page's
## ground frames (the same frames.json, every picture imported); every engine ground position has a hold in both colourways with its
## click zones, every engine move on, to or off the ground has a run (tools/groundart1_check.gd's own list of engine moves); and the
## screen, driven through a way down, a hold, a move on the ground and a way up, shows the camera going side -> top -> side with no
## cut (each frame's camera within one step of the last), the standing men hidden on the ground and back after, the zones from the hold.

const PAGE := "res://proto/mmaduel/web/img/ground/frames.json"
const GAME := "res://assets/ui/mmaduel/ground/frames.json"
const CONTENT := ["res://proto/mmaduel/engine/content_v14.json", "res://proto/mmaduel/engine/content_v15.json"]
const POSITIONS := ["OPEN_GUARD", "CLOSED_GUARD", "HALF_GUARD", "SIDE_CONTROL", "MOUNT", "BACK_CONTROL"]
const STEP := 0.12        # the largest camera step between two frames shown (the renders turn by at most 0.113 a frame)


static func run(t, u) -> void:
	var page: String = FileAccess.get_file_as_string(PAGE)
	var game: String = FileAccess.get_file_as_string(GAME)
	t.ok(game != "" and game == page, "the game has the page's ground manifest (assets/ui/mmaduel/ground/frames.json)")
	var G = u.art.get("ground") if u.art != null else null
	t.ok(G != null and G.ok, "the screen has the rendered ground (PCArt.ground ok)")
	if G == null or not G.ok:
		return
	var missing: Array = []
	var n := 0
	for r in G.M.runs:
		for c in ["blue", "red"]:
			for f in G.M.runs[r].get(c, {}).get("fr", []):
				n += 1
				if not ResourceLoader.exists(G.DIR + str(f[0])):
					missing.append(str(f[0]))
	if not ResourceLoader.exists(G.DIR + str(G.M.mat.file)):
		missing.append(str(G.M.mat.file))
	t.ok(n > 1800 and missing.is_empty(), "every ground picture is imported in the game (%d frames, missing %s)" % [n, str(missing.slice(0, 5))])
	for p in POSITIONS:
		for c in ["blue", "red"]:
			var v: Dictionary = G.variant("hold_" + p, c)
			t.ok(not v.is_empty() and v.get("zones", {}).has("blue") and v.zones.has("red"), "a hold with its click zones: " + p + " " + c + " on top")
	var none: Array = []
	for k in _engine_moves():
		if _run_for(G, k) == "":
			none.append(k)
	t.ok(none.is_empty(), "every engine move on, to or off the ground has a run in the game (without: %s)" % str(none))
	await _camera(t, u, G)


## the screen through a way down, a hold, a move on the ground, a way up: the camera's path and what shows
static func _camera(t, u, G) -> void:
	var h: int = u.human
	var s0: Dictionary = preload("res://scripts/ui/mmaduel/PCDecor.gd").snap(u.st)
	var st := func(pos):
		var s: Dictionary = s0.duplicate(true)
		s.kd = null
		s.clinch = false
		s.ground = null if pos == null else {"pos": pos, "top": h}
		if s.ground != null and s0.ground != null:
			for k in s0.ground:
				if not s.ground.has(k):
					s.ground[k] = s0.ground[k]
		return s
	u.art.speed = 1.0
	u.render(st.call(null), null)
	await _quiet(t, u)
	G.shown.clear()
	G.runs_played.clear()
	u.render(st.call("OPEN_GUARD"), null)
	await _quiet(t, u)
	t.ok(G.visible and u.art.cam().modulate.a == 0.0, "on the ground: our men on the ground show, the standing men do not")
	t.ok(u.stage.gz and u.stage.target_at(u.stage.joints[1 - h].h) == "head", "on the ground the click zones are the hold's own joints (his head)")
	u.render(st.call("HALF_GUARD"), null)
	await _quiet(t, u)
	u.render(st.call(null), null)
	await _quiet(t, u)
	t.ok(G.runs_played == ["td_open:blue", "open_half:blue", "up_half:blue"], "down, on the ground, up: the runs " + str(G.runs_played))
	var ks: Array = G.shown.map(func(x): return float(x[1]))
	var jump := 0.0
	for i in range(1, ks.size()):
		jump = maxf(jump, absf(ks[i] - ks[i - 1]))
	var top: int = ks.find(1.0)
	t.ok(not ks.is_empty() and ks[0] == 0.0 and ks[-1] == 0.0 and top > 0 and ks.slice(top, ks.rfind(1.0) + 1).all(func(k): return k == 1.0),
		"the camera goes side (0) -> straight above (1) -> side (0) (%d frames)" % ks.size())
	t.ok(jump <= STEP, "no camera cut: the largest step between two frames is %.3f" % jump)
	t.ok(not G.visible and u.art.cam().modulate.a == 1.0 and not u.stage.gz, "standing again: the standing men are back, the ground gone")


static func _quiet(t, u) -> void:
	for i in 60:
		if u.art.quiet():
			return
		await t.process_frame


static func _engine_moves() -> Array:
	var out := {}
	for p in POSITIONS:
		out[p + ">STAND"] = true
	for path in CONTENT:
		var d: Variant = JSON.parse_string(FileAccess.get_file_as_string(path))
		if typeof(d) != TYPE_DICTIONARY:
			continue
		for c in d["cards"]:
			var dest: Variant = c.get("destination_position_on_success", "no_change")
			for src in c.get("source_positions", []):
				var to: String = str((dest as Dictionary).get(src, "")) if typeof(dest) == TYPE_DICTIONARY else str(dest)
				if to == "" or to == "no_change" or to == "CLINCH":
					continue
				var a := _end(str(src))
				var b := _end(to)
				if a == b:
					continue
				var flip: bool = (str(src).ends_with("_BOTTOM") and to.ends_with("_TOP")) or (str(src).ends_with("_TOP") and to.ends_with("_BOTTOM"))
				if a == "STAND" or b == "STAND":
					flip = false
				out[a + ">" + b + ("/flip" if flip else "")] = true
	for k in ["OPEN_GUARD>HALF_GUARD", "CLOSED_GUARD>HALF_GUARD", "HALF_GUARD>SIDE_CONTROL", "SIDE_CONTROL>MOUNT"]:
		out[k] = true
	return out.keys()


static func _end(p: String) -> String:
	if p in ["STANDING", "CLINCH", "KNOCKED_DOWN", "OVER_DOWNED", "STAND"]:
		return "STAND"
	return p.substr(0, p.rfind("_")) if p.ends_with("_TOP") or p.ends_with("_BOTTOM") else p


## the run the game plays for "from>to[/flip]" (PCGround.job_for)
static func _run_for(G, k: String) -> String:
	var flip := k.ends_with("/flip")
	var ab: PackedStringArray = k.trim_suffix("/flip").split(">")
	if ab[0] == "STAND":
		return str(G.RUN_DOWN.get(ab[1], ""))
	if ab[1] == "STAND":
		return str(G.RUN_UP.get(ab[0], ""))
	return G.run_between(ab[0], ab[1], flip)
