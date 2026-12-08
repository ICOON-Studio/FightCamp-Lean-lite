extends "res://tools/groundview1_film.gd"
## GROUNDART1 (S608) - the RED test of the ground on our men (ops/research/TASK_GROUNDART1.md, Contract RED_TEST):
## 1. the map loads (tools/groundart1_runs.gd: a hold per engine position, a run per engine move),
## 2. every way the engine moves the fight (content_v14 / v15 destinations, the ride, the referee's stand-up, the follow-down)
##    has a run, and every hold and run has its frames in the page's manifest (proto/mmaduel/web/img/ground/frames.json),
##    both ways round (our blue man and our red man on top), every file on disk,
## 3. no frame of any hold or run puts a body through a body (GROUNDFIX7's measure: grapple_orbit's torso_in_m, limb_park_m
##    and the pop spike_m against GRAPPLEFIX1's bars, the data on our two men, pure, fixed step) or through the mat (a joint
##    more than MAT_M under the canvas).
## Prints GA_JSON {row} per hold / run and GROUNDART1_CHECK PASS|FAIL <why>; exit 0 on PASS, 1 on FAIL.
##   godot --headless --path . --audio-driver Dummy --script res://tools/groundart1_check.gd -- [only=<run>,...] [nomanifest=1]

const Runs := preload("res://tools/groundart1_runs.gd")
const MANIFEST := "res://proto/mmaduel/web/img/ground/frames.json"
const CONTENT := ["res://proto/mmaduel/engine/content_v14.json", "res://proto/mmaduel/engine/content_v15.json"]
const MAT_M := 0.03
const POSITIONS := ["OPEN_GUARD", "CLOSED_GUARD", "HALF_GUARD", "SIDE_CONTROL", "MOUNT", "BACK_CONTROL"]


func _initialize() -> void:
	nofilm = true
	var only: Array = []
	var manifest := true
	for a in OS.get_cmdline_user_args():
		var s := str(a)
		if s.begins_with("only="):
			only = Array(s.substr(5).split(",", false))
		elif s == "nomanifest=1":
			manifest = false
	await _setup()
	var db: Array = Runs.load_db()
	var fails: Array = []
	# 2. coverage: the engine's moves -> runs
	var need := _engine_moves()
	for k in need:
		if _run_for(k) == "":
			fails.append("no run for " + k)
	print("GA_COVER %d engine moves, %d without a run" % [need.size(), fails.size()])
	# 3. the measure
	var rows := 0
	for pos in POSITIONS:
		if only.is_empty() or only.has(pos):
			var r := await _measure("hold_" + pos, Runs.hold(db, pos))
			rows += 1
			if not bool(r["pass"]):
				fails.append("hold %s: %s" % [pos, r["worst"]])
	for name in Runs.RUNS:
		if only.is_empty() or only.has(name):
			var b: Dictionary = Runs.build(db, name)
			var r := await _measure(name, b)
			rows += 1
			var want_flip := bool((Runs.RUNS[name] as Dictionary).get("flip", false))
			var ground_both := str(Runs.RUNS[name]["from"]) != "STAND" and str(Runs.RUNS[name]["to"]) != "STAND"
			if ground_both and (int(b["top0"]) != int(b["top1"])) != want_flip:
				r["pass"] = false
				r["worst"] = str(r["worst"]) + " top %d->%d but flip=%s" % [int(b["top0"]), int(b["top1"]), want_flip]
			if not bool(r["pass"]):
				fails.append("%s: %s" % [name, r["worst"]])
	if manifest:
		fails.append_array(_manifest())
	print("GROUNDART1_CHECK %s %d holds+runs measured, %d engine moves covered%s" % ["PASS" if fails.is_empty() else "FAIL", rows,
		need.size(), "" if fails.is_empty() else " | " + "; ".join(PackedStringArray(fails))])
	quit(0 if fails.is_empty() else 1)


## "from>to[/flip]" for every move the engine can make between STAND and the six positions.
func _engine_moves() -> Array:
	var out := {}
	for p in POSITIONS:
		out[p + ">STAND"] = true   # the referee's stand-up and standing away: from every position
	for path in CONTENT:
		var d: Variant = JSON.parse_string(FileAccess.get_file_as_string(path))
		if typeof(d) != TYPE_DICTIONARY:
			continue
		for c in d["cards"]:
			var dest: Variant = c.get("destination_position_on_success", "no_change")
			for src in c.get("source_positions", []):
				var to := ""
				if typeof(dest) == TYPE_DICTIONARY:
					to = str((dest as Dictionary).get(src, ""))
				else:
					to = str(dest)
				if to == "" or to == "no_change" or to == "CLINCH":
					continue
				var a := _end(str(src))
				var b := _end(to)
				if a == b:
					continue
				var flip := str(src).ends_with("_BOTTOM") and to.ends_with("_TOP") or str(src).ends_with("_TOP") and to.ends_with("_BOTTOM")
				if a == "STAND" or b == "STAND":
					flip = false   # standing nobody is on top
				out[a + ">" + b + ("/flip" if flip else "")] = true
	# the ride (resolve.mjs rideAdvance): OPEN / CLOSED -> HALF -> SIDE -> MOUNT, the man on top advances
	for k in ["OPEN_GUARD>HALF_GUARD", "CLOSED_GUARD>HALF_GUARD", "HALF_GUARD>SIDE_CONTROL", "SIDE_CONTROL>MOUNT"]:
		out[k] = true
	return out.keys()


func _end(p: String) -> String:
	if p in ["STANDING", "CLINCH", "KNOCKED_DOWN", "OVER_DOWNED", "STAND"]:
		return "STAND"
	return p.substr(0, p.rfind("_")) if p.ends_with("_TOP") or p.ends_with("_BOTTOM") else p


## The run that plays "from>to[/flip]" (the page's own rule: proto/mmaduel/web/stage_ground.mjs runFor).
static func _run_for(k: String) -> String:
	var flip := k.ends_with("/flip")
	var ft := k.trim_suffix("/flip").split(">")
	for name in Runs.RUNS:
		var r: Dictionary = Runs.RUNS[name]
		if str(r["from"]) == ft[0] and str(r["to"]) == ft[1] and bool(r.get("flip", false)) == flip:
			return name
	return ""


func _measure(name: String, b: Dictionary) -> Dictionary:
	_fresh()
	var frames: Array = b["frames"]
	gv_player.play({"frames": frames}, gv_poses, Player.pair_scale(gv_legs), Transform3D.IDENTITY)
	gv_player.play_frames(frames, b["times"])
	var length: float = gv_player.length_s()
	gv_player.seek(0.0)
	await _frame()
	var tracks: Array = []
	for w in 2:
		var per: Array = []
		for _b in TRACK:
			per.append([])
		tracks.append(per)
	var tin := PackedFloat32Array()
	var limb_depth := {}
	for k in LIMB_KEYS:
		limb_depth[k] = PackedFloat32Array()
	var low := INF
	var low_at := ""
	var n := int(ceil(length * FPS)) + 1
	for f in n:
		var t := minf(float(f) / FPS, length)
		gv_player.seek(t)
		await _frame()
		var js: Array = gv_player.joints_at(t)
		for w in 2:
			var p: PackedVector3Array = js[w]
			for j in p.size():
				if p[j].y < low:
					low = p[j].y
					low_at = "%s man%d %.2fs" % [DB.JOINTS[j], w, t]
		for w in 2:
			for k in TRACK.size():
				(tracks[w][k] as Array).append(_cache[w].get(TRACK[k], Vector3.ZERO))
		_inside(tin, limb_depth)
	var row := _numbers(tracks, PackedFloat32Array(), length)
	_inside_numbers(row, tin, limb_depth)
	var fails: Array = []
	if float(row["torso_in_m"]) > BAR_TORSO:
		fails.append("torso %.1f cm" % (float(row["torso_in_m"]) * 100.0))
	if float(row["limb_park_m"]) > BAR_PARK:
		fails.append("parked %.1f cm (%s)" % [float(row["limb_park_m"]) * 100.0, row["limb_park_at"]])
	if float(row["spike_m"]) > BAR_POP:
		fails.append("pop %.1f cm (%s)" % [float(row["spike_m"]) * 100.0, row["spike_at"]])
	if low < -MAT_M:
		fails.append("through the mat %.1f cm (%s)" % [-low * 100.0, low_at])
	var out := {"name": name, "pass": fails.is_empty(), "worst": "; ".join(PackedStringArray(fails)), "length_s": snappedf(length, 0.01),
		"keys": frames.size(), "torso_in_m": row["torso_in_m"], "limb_park_m": row["limb_park_m"], "limb_park_at": row["limb_park_at"],
		"pop_m": row["spike_m"], "pop_at": row["spike_at"], "low_m": snappedf(low, 0.001), "join_err_m": snappedf(float(b["err"]), 0.001),
		"top0": b["top0"], "top1": b["top1"]}
	print("GA_JSON " + JSON.stringify(out))
	return out


## Every hold and run in the page's manifest, both ways round, every picture on disk.
func _manifest() -> Array:
	var bad: Array = []
	if not FileAccess.file_exists(MANIFEST):
		return ["no manifest " + MANIFEST]
	var m: Variant = JSON.parse_string(FileAccess.get_file_as_string(MANIFEST))
	if typeof(m) != TYPE_DICTIONARY:
		return ["manifest unreadable"]
	var dir := MANIFEST.get_base_dir() + "/"
	var files := 0
	var want := {}
	for p in POSITIONS:
		want["hold_" + p] = true
	for name in Runs.RUNS:
		want[name] = true
	for name in want:
		var e: Variant = (m["runs"] as Dictionary).get(name)
		if typeof(e) != TYPE_DICTIONARY:
			bad.append("manifest has no " + name)
			continue
		for col in ["blue", "red"]:
			var v: Variant = (e as Dictionary).get(col)
			if typeof(v) != TYPE_DICTIONARY or not (v as Dictionary).has("fr") or (v["fr"] as Array).is_empty():
				bad.append("manifest %s has no %s on top" % [name, col])
				continue
			for f in v["fr"]:
				files += 1
				if not FileAccess.file_exists(dir + str(f[0])):
					bad.append("missing " + str(f[0]))
	print("GA_MANIFEST %d entries, %d pictures, %d problems" % [want.size(), files, bad.size()])
	return bad
