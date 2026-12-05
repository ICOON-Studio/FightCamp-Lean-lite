extends "res://tools/walk7_film.gd"
## WALK7 step 1 (S600, ops/research/TASK_WALK7.md): WHAT MOVES HIM AT 3.33 s. The film's own first segments (walk_film.gd PLAN
## "in" then "out", the same set, seed and frame clock as the films), headless: every frame the boxer's root, each foot's ball
## (as DRAWN: skeleton_updated), the playing take and its frame, the film frame it lands on (or "-" when no picture is taken),
## and which code path moved the root, split by where in the frame it happened:
##   film  = process_frame callbacks (the film tool's segment change: r.place + boxer.wait)
##   settle= FreeBoxer._settle (carrying the ending take's path; WALK6's line), wherever it is called from
##   path  = the rest of FreeRing's tick (RootPath.place, the take's own path; _keep_in_ring)
##   js    = JoinSmoother mid-join (moves the bones, never the root)
## MOVE lines: every root move over 5 mm while both balls are planted; SKATE: a planted ball moving over 5 mm with both down.
## TRACE: the counts, and those on filmed frames. FOOTSUM: the planted-ball slide of segment 1's steps (the game run must match).
##   <godot> --headless --audio-driver Dummy --fixed-fps 30 --path <checkout> --script <this file> -- tool=walk5|walk7|game [set=..]
const PLANT_M := 0.03
const MOVE_M := 0.005

class Probe extends Node:
	var cb: Callable
	func _process(_d: float) -> void:
		cb.call()

class TraceBoxer extends "res://tools/walk_ruler.gd".SetBoxer:
	var settle_mm := 0.0   # cumulative: what _settle has moved the root
	var places := 0        # cumulative: Ruler.place (the film tool's segment change; the only face_bag(0.0) caller here)
	func _settle() -> void:
		var a := node.global_position
		super._settle()
		var d := node.global_position - a
		settle_mm += Vector2(d.x, d.z).length() * 1000.0
	func face_bag(delta: float) -> void:
		if delta <= 0.0:
			places += 1
		super.face_bag(delta)

var mode := "walk5"
var rows: Array = []
var _late_root := {}   # process frame -> root after FreeRing's tick (the check that a row is that frame's picture)
var _filmed := {}      # process frame -> film frame index
var _shot := -1
var _pf := -1
var _seg := ""
var _ids := {}


func _initialize() -> void:
	for a in OS.get_cmdline_user_args():
		if str(a).begins_with("tool="): mode = str(a).substr(5)
	old_cut = mode == "walk5"
	r = Ruler.new(self)
	var s := {}
	for a in FreeKeys.MOVES: s[a] = str(FreeKeys.MOVES[a][0])
	for a in OS.get_cmdline_user_args():
		if str(a).begins_with("set="):
			var parts := str(a).substr(4).split(",")
			for i in mini(parts.size(), 4): s[Ruler.DIRS[i]] = parts[i]
	var b := TraceBoxer.new(r.ring, r.ring.boxers[0], r.ring.bag)
	b.moves = s
	b.quiet = true
	r.boxer = b
	r.ring.boxer = b
	r.place(r.node.position)
	b.wait()
	_ids = {"lb": r._bone("ball_l|LeftToes"), "rb": r._bone("ball_r|RightToes"), "hips": r._bone("pelvis|Hips"), "chest": r._bone("spine_05|UpperChest")}
	print("TRACE tool=%s set %s" % [mode, JSON.stringify(s)])
	_stage()
	var late := Probe.new()
	late.process_priority = 1000
	late.cb = _late
	root.add_child(late)
	r.skel.skeleton_updated.connect(_drawn)
	for i in 10:
		await process_frame
	process_frame.connect(_shoot)
	if mode == "game":
		await _game()
	else:
		for seg in PLAN.slice(0, 2):
			await _segment(seg)
	process_frame.disconnect(_shoot)
	_report()
	quit(0)


## FREE PLAY by its keys alone, no film tool: placed once where segment "in" starts, then the same keys.
## steps: every key held for 2 steps, let go, 1 s (the HIPS lines: each step's hips over the ground, per take frame).
func _game() -> void:
	if OS.get_cmdline_user_args().has("steps"):
		await _game_steps()
		return
	shooting = false
	r.boxer.held = {}
	r.place(Vector3(PLAN[0][1].x, 0.0, PLAN[0][1].y), Ruler.FAR)
	r.boxer.wait()
	for i in 12:
		await process_frame
	_black(6)
	shooting = true
	seg_name = "in"
	print("SEGMENT in %d" % n)
	await _steps("fp_forward", 4)
	for i in 24:
		await process_frame


func _game_steps() -> void:
	shooting = true
	seg_name = "in"
	for key in ["fp_forward", "fp_back", "fp_left", "fp_right"]:
		r.boxer.held = {}
		r.place(Vector3(0.0, 0.0, 0.0), Ruler.FAR)
		r.boxer.wait()
		for i in 24:
			await process_frame
		await _steps(key, 2)
		for i in 30:
			await process_frame
	_hips_report()


## Each step take in the run: the hips' ground speed (mm a frame) per take frame, the worst one-frame drop from the first lift
## (take frame 7) to the trailing plant (17) - a frame where the hips TURN is a change of direction, not a stop - and the
## chest's worst move over take frames 1..7 (the torso bar).
func _hips_report() -> void:
	var worst := 1.0
	var torso := 0.0
	var i := 1
	while i < rows.size():
		if str(rows[i]["kind"]) != "step" or (str(rows[i - 1]["kind"]) == "step" and str(rows[i - 1]["clip"]) == str(rows[i]["clip"]) and int(rows[i - 1]["tf"]) < int(rows[i]["tf"])):
			i += 1
			continue
		var j := i
		var sp: Array = []
		var mv: Array = []
		while j < rows.size() and str(rows[j]["kind"]) == "step" and (j == i or int(rows[j]["tf"]) > int(rows[j - 1]["tf"])):
			var d: Vector3 = rows[j]["hips"] - rows[j - 1]["hips"]
			mv.append(Vector3(d.x, 0.0, d.z))
			sp.append([int(rows[j]["tf"]), _mm(d)])
			if j > i and int(rows[j]["tf"]) <= 7:
				torso = maxf(torso, (rows[j]["chest"] - rows[j - 1]["chest"]).length() * 1000.0)
			j += 1
		var w := 1.0
		for k in range(1, sp.size()):
			var tf: int = sp[k][0]
			var turn: bool = mv[k - 1].dot(mv[k]) < 0.0 or (k + 1 < mv.size() and mv[k].dot(mv[k + 1]) < 0.0)
			if tf >= 7 and tf <= 17 and float(sp[k - 1][1]) >= 4.0 and not turn:
				w = minf(w, float(sp[k][1]) / float(sp[k - 1][1]))
		worst = minf(worst, w)
		print("HIPS %s %s worst_drop=%.2f" % [rows[i]["clip"], " ".join(sp.map(func(e): return "%d:%.0f" % [e[0], e[1]])), w])
		i = j
	print("HIPSSUM worst_drop=%.2f (bar >= 0.5) torso_max_mm=%.1f (bar <= 12)" % [worst, torso])


func _late() -> void:
	_late_root[Engine.get_process_frames()] = r.node.global_position


func _shoot() -> void:   # the films' own clock, no pictures: this frame is filmed when shooting is on at its check
	if shooting:
		_filmed[Engine.get_process_frames()] = n
		n += 1


func _black(k: int) -> void:
	n += k


func _drawn() -> void:
	if Engine.get_process_frames() == _pf: return
	_pf = Engine.get_process_frames()
	var x: Transform3D = r.skel.global_transform
	var ap: AnimationPlayer = r.ring.boxers[0]["ap"]
	var js: Node = r.ring.boxers[0].get("js")
	var jt := float(js.get("_t")) if js != null else -1.0
	var jd := float(js.get("_dur")) if js != null else 0.0
	if SEGMENT_NAME() != "": _seg = SEGMENT_NAME()
	var tb := r.boxer as TraceBoxer
	rows.append({"pf": _pf, "film": int(_filmed.get(_pf, -1)), "seg": _seg, "places": tb.places, "settle_mm": tb.settle_mm,
		"late_ok": _late_root.has(_pf) and _mm((_late_root[_pf] as Vector3) - r.node.global_position) < 2.0, "clip": str(r.boxer.take.get("clip", "")), "kind": str(r.boxer.take.get("kind", "")),
		"tf": int(round(ap.current_animation_position * 30.0)), "root": r.node.global_position,
		"lb": x * r.skel.get_bone_global_pose(_ids["lb"]).origin, "rb": x * r.skel.get_bone_global_pose(_ids["rb"]).origin,
		"hips": x * r.skel.get_bone_global_pose(_ids["hips"]).origin, "chest": x * r.skel.get_bone_global_pose(_ids["chest"]).origin, "new": false,
		"js": jt >= 0.0 and jt < jd})


func SEGMENT_NAME() -> String:
	return seg_name if shooting else ""


static func _mm(v: Vector3) -> float:
	return Vector2(v.x, v.z).length() * 1000.0


func _report() -> void:
	var low := {"lb": INF, "rb": INF}
	for f in rows:
		for k in low: low[k] = minf(low[k], (f[k] as Vector3).y)
	var moves := 0
	var moves_f := 0
	var skates := 0
	var skates_f := 0
	var tool_f := 0   # moves the FILM TOOL made on a filmed frame (the 0-moves line)
	var foot := {"in": [0.0, 0.0, 0.0]}   # segment 1 stepping: planted slide L, R (mm), worst frame
	for i in range(1, rows.size()):
		var a: Dictionary = rows[i - 1]
		var f: Dictionary = rows[i]
		var down: bool = (f["lb"].y - low["lb"] < PLANT_M and a["lb"].y - low["lb"] < PLANT_M) and (f["rb"].y - low["rb"] < PLANT_M and a["rb"].y - low["rb"] < PLANT_M)
		var rm: float = _mm(f["root"] - a["root"])
		var cause := "take path (RootPath.place)"
		if int(f["places"]) > int(a["places"]):
			cause = "FILM TOOL (Ruler.place + wait at the segment change)"
		elif float(f["settle_mm"]) - float(a["settle_mm"]) > 1.0:
			cause = "FreeBoxer._settle (%.1f mm)" % (float(f["settle_mm"]) - float(a["settle_mm"]))
		var tstr: String = ("%d t=%.2fs" % [f["film"], f["film"] / 30.0]) if int(f["film"]) >= 0 else "-"
		var lm: float = _mm(f["lb"] - a["lb"])
		var rmv: float = _mm(f["rb"] - a["rb"])
		if f["seg"] == "in" and str(f["kind"]) == "step" and int(f["film"]) >= 0:
			for k in ["lb", "rb"]:
				if f[k].y - low[k] < PLANT_M and a[k].y - low[k] < PLANT_M:
					var d: float = _mm(f[k] - a[k])
					foot["in"][0 if k == "lb" else 1] += d
					foot["in"][2] = maxf(foot["in"][2], d)
		var follow: bool = minf(lm, rmv) >= 0.5 * rm   # the planted balls go with the root: he is seen to slide
		if down and rm > MOVE_M * 1000.0 and follow:
			moves += 1
			moves_f += 1 if int(f["film"]) >= 0 else 0
			tool_f += 1 if int(f["film"]) >= 0 and cause.begins_with("FILM TOOL") else 0
			print("MOVE pf=%d film=%s root=%.1fmm cause=%s clip=%s kind=%s tf=%d js=%s balls L%.1f R%.1f row_is_picture=%s" % [f["pf"], tstr, rm, cause, f["clip"], f["kind"], f["tf"], f["js"], lm, rmv, f["late_ok"]])
		elif down and maxf(lm, rmv) > MOVE_M * 1000.0:
			skates += 1
			skates_f += 1 if int(f["film"]) >= 0 else 0
			print("SKATE pf=%d film=%s balls L%.1f R%.1f root=%.1fmm cause=%s clip=%s kind=%s tf=%d" % [f["pf"], tstr, lm, rmv, rm, cause if rm > 1.0 else ("JoinSmoother" if f["js"] else "the take"), f["clip"], f["kind"], f["tf"]])
	print("FOOTSUM tool=%s seg=in planted_slide_mm L=%.1f R=%.1f worst_frame=%.2f" % [mode, foot["in"][0], foot["in"][1], foot["in"][2]])
	print("TRACE tool=%s frames=%d moves=%d moves_on_filmed=%d film_tool_moves_on_filmed=%d skates=%d skates_on_filmed=%d places_on_shown=%d" % [mode, rows.size(), moves, moves_f, tool_f, skates, skates_f, places_on_shown])
