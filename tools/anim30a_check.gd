extends SceneTree
## ANIM30A RED_TEST (S608): the first-30 piece map, part A. Loads assets/anim/lib/pieces_a.json; every clip must load as
## an Animation; a clip's own Hips track must travel what the map says it measured (within TRAVEL_TOL_M); a layer must
## hold no hips or leg track; every measured number must sit inside its kind's bar (the bars live in the json, written
## in docs/ANIM30A_RESULT.md). A NEEDS-FILM / NEEDS-KEYS piece still loads and is counted, its bars are not gated.
##   <godot> --headless --audio-driver Dummy --path . --script res://tools/anim30a_check.gd

const MAP := "res://assets/anim/lib/pieces_a.json"
const TRAVEL_TOL_M := 0.03
const LOWER := ["Hips", "LeftUpperLeg", "RightUpperLeg", "LeftLowerLeg", "RightLowerLeg", "LeftFoot", "RightFoot",
	"LeftToes", "RightToes", "LeftToeBase", "RightToeBase"]

var fails: Array = []


func _initialize() -> void:
	var data: Variant = JSON.parse_string(FileAccess.get_file_as_string(MAP))
	if not data is Dictionary:
		print("ANIM30A CHECK FAIL cannot read ", MAP)
		quit(1)
		return
	var bars: Dictionary = data["bars"]
	var count := {"PASS": 0, "NEEDS-FILM": 0, "NEEDS-KEYS": 0}
	var clips := 0
	for p in data["pieces"]:
		var piece: Dictionary = p
		var id := str(piece["id"])
		var status := str(piece["status"])
		if not count.has(status):
			_fail(id, "status " + status)
			continue
		count[status] += 1
		var kind := str(piece["kind"])
		if not bars.has(kind):
			_fail(id, "no bar for kind " + kind)
		for c in piece["clips"]:
			var clip: Dictionary = c
			clips += 1
			var path := str(clip["path"])
			var anim := load(path) as Animation if ResourceLoader.exists(path) else null
			if anim == null or anim.length <= 0.0:
				_fail(id, "clip does not load: " + path)
				continue
			var m: Dictionary = clip["measured"]
			if kind == "layer":
				var lower := _lower_tracks(anim)
				if lower > 0:
					_fail(id, "%s: %d hips / leg tracks in an upper-body layer" % [path.get_file(), lower])
			else:
				var travel := _hips_travel(anim)
				if absf(travel - float(m["hips_max_m"])) > TRAVEL_TOL_M:
					_fail(id, "%s: hips track travels %.3f m, the map says %.3f" % [path.get_file(), travel, float(m["hips_max_m"])])
			if status == "PASS" and bars.has(kind):
				_bars(id, path.get_file(), kind, piece, clip, bars[kind])
		print("ANIM30A %s %s %s clips=%d" % [id, status, kind, (piece["clips"] as Array).size()])
	var line := "pieces=%d clips=%d failures=%d (PASS %d, NEEDS-FILM %d, NEEDS-KEYS %d)" % [(data["pieces"] as Array).size(),
		clips, fails.size(), count["PASS"], count["NEEDS-FILM"], count["NEEDS-KEYS"]]
	for f in fails:
		print("ANIM30A FAIL ", f)
	print("ANIM30A CHECK %s %s" % ["PASS" if fails.is_empty() else "FAIL", line])
	quit(0 if fails.is_empty() else 1)


func _fail(id: String, why: String) -> void:
	fails.append("%s: %s" % [id, why])


func _in(id: String, clip: String, name: String, v: float, bar: Array) -> void:
	if v < float(bar[0]) - 1e-6 or v > float(bar[1]) + 1e-6:
		_fail(id, "%s %s=%.3f outside [%s, %s]" % [clip, name, v, str(bar[0]), str(bar[1])])


## The bars that apply to a clip of this kind (a step's second take and a layer's source read the same bars).
func _bars(id: String, clip: String, kind: String, piece: Dictionary, row: Dictionary, bar: Dictionary) -> void:
	var m: Dictionary = row["measured"]
	var slide := maxf(float(m["slide_l_m"]), float(m["slide_r_m"]))
	for key in bar:
		var b: Array = bar[key]
		match str(key):
			"slide_m", "source_slide_m":
				_in(id, clip, key, slide, b)
			"travel_m", "off_axis_m":
				var fwd := float(m["hips_end_fwd_m"])
				var side := float(m["hips_end_side_m"])
				var axis := str(piece.get("axis", "fwd"))
				var along := absf(side) if axis == "side" else (fwd if axis == "fwd" else -fwd)
				var off := absf(fwd) if axis == "side" else absf(side)
				_in(id, clip, key, along if key == "travel_m" else off, b)
			"seam_deg":
				if str(row["role"]) != "entry":
					_in(id, clip, key, float(m["seam_deg"]), b)
			"contact_gap_m", "miss_m":
				if not row.has(key):
					_fail(id, clip + " has no " + str(key))
				else:
					_in(id, clip, key, float(row[key]), b)
			"lower_tracks":
				pass   # checked on the clip itself above
			_:
				_in(id, clip, key, float(m[key]), b)


## The clip's own floor travel: the furthest its Hips position key gets from the first one, across the floor.
static func _hips_travel(anim: Animation) -> float:
	for t in anim.get_track_count():
		if anim.track_get_type(t) == Animation.TYPE_POSITION_3D and _bone(anim, t) == "Hips":
			var first: Vector3 = anim.track_get_key_value(t, 0)
			var most := 0.0
			for k in anim.track_get_key_count(t):
				var d: Vector3 = (anim.track_get_key_value(t, k) as Vector3) - first
				most = maxf(most, Vector2(d.x, d.z).length())
			return most
	return 0.0


## The bone a track drives: the part after the last ':' of its path ("Hips" or "Skeleton3D:Hips").
static func _bone(anim: Animation, t: int) -> String:
	var parts := str(anim.track_get_path(t)).split(":")
	return parts[parts.size() - 1]


static func _lower_tracks(anim: Animation) -> int:
	var n := 0
	for t in anim.get_track_count():
		if _bone(anim, t) in LOWER:
			n += 1
	return n
