extends RefCounted
## GROUNDART1 (S608, ops/research/TASK_GROUNDART1.md) - THE GROUND MAP: the fight engine's ground states and moves -> the
## cleaned GrappleMap data (assets/grapplemap/authored/: GROUNDFIX5-7's keys, pos_<id>.json and <move id>.json) that plays
## them on our men. Shared by tools/groundart1_check.gd (the measure) and tools/groundart1_render.gd (the frames).
## A HOLD is one GrappleMap position per engine position. A RUN is a list of segments played in a row, always starting on
## the hold (or the standing node) it leaves and ending on the hold it lands in, so a run's last picture IS the hold's:
##   "N<id>"  a position, reached by a blend from the keyframe before (its joints laid on the last one: GrappleGraph.align)
##   "M<id>"  a move played as recorded, "M<id>r" played backwards, laid on the keyframe before the same way
## Who is on top is the engine's: the run is rendered twice, our blue man and our red man in each data man's place.

const DB := preload("res://scripts/grapple/GrappleMapDB.gd")
const Graph := preload("res://scripts/grapple/GrappleGraph.gd")
const Browser := preload("res://scripts/grapple/GrappleBrowser.gd")
const AUTH := "res://assets/grapplemap/authored/"

## The engine's six ground positions -> the GrappleMap position played as their hold (each passes GROUNDFIX7: its
## authored pos_<id>.json). STAND = both men on their feet, square, the start of every way down and the end of every way up.
const HOLD := {"OPEN_GUARD": 278, "CLOSED_GUARD": 110, "HALF_GUARD": 341, "SIDE_CONTROL": 174, "MOUNT": 150, "BACK_CONTROL": 244}
const STAND := 94
## Positions where the man on top is not the one whose core is higher (the back: the man behind has the back).
const TOP_OF := {}
const BLEND_MS := 1.2    # a blend between two keyframes moves its farthest joint at this speed (m/s)
const BLEND_MIN := 0.22
const BLEND_MAX := 0.7
const LIFT_M := 0.12     # a blend longer than LIFT_GAP: halfway, the man on top rides this much higher (over, not through)
const LIFT_GAP := 0.25

## Every way the engine moves the fight (proto/mmaduel/engine content_v14 / v15 destinations, the referee stand-up, the ride):
## from, to ("STAND" = on their feet), flip (the man underneath ends on top), segs between the two ends, what it plays.
const RUNS := {
	# down: the shots, the throw, the pull, the follow-down after a knockdown
	"td_open": {"from": "STAND", "to": "OPEN_GUARD", "lift": 20, "segs": ["M948"], "what": "far leg takedown, into his guard (single leg, double leg, follow-down)"},
	"throw_half": {"from": "STAND", "to": "HALF_GUARD", "lift": 26, "segs": ["M948", "N278"], "what": "the takedown / body lock throw, landing in half guard"},
	"pull_closed": {"from": "STAND", "to": "CLOSED_GUARD", "lift": 50, "segs": ["M940r", "N278"], "what": "pull guard: he sits to his guard and closes it"},
	# on the ground, the man on top keeps it (blends between the cleaned positions, the man on top riding over: see LIFT_M)
	"open_closed": {"from": "OPEN_GUARD", "to": "CLOSED_GUARD", "lift": 50, "segs": [], "what": "the bottom man closes his guard"},
	"closed_open": {"from": "CLOSED_GUARD", "to": "OPEN_GUARD", "lift": 26, "segs": [], "what": "the guard opens (hip escape)"},
	"open_half": {"from": "OPEN_GUARD", "to": "HALF_GUARD", "lift": 26, "segs": [], "what": "guard pass to half guard"},
	"closed_half": {"from": "CLOSED_GUARD", "to": "HALF_GUARD", "lift": 26, "segs": [], "what": "guard pass to half guard"},
	"half_side": {"from": "HALF_GUARD", "to": "SIDE_CONTROL", "lift": 40, "segs": [], "what": "half guard pass to side control"},
	"side_mount": {"from": "SIDE_CONTROL", "to": "MOUNT", "lift": 14, "segs": [], "what": "side control to mount"},
	"mount_back": {"from": "MOUNT", "to": "BACK_CONTROL", "lift": 40, "segs": ["N174"], "what": "takes the back"},
	"half_open": {"from": "HALF_GUARD", "to": "OPEN_GUARD", "lift": 26, "segs": [], "what": "the bottom man recovers his guard"},
	"side_half": {"from": "SIDE_CONTROL", "to": "HALF_GUARD", "lift": 32, "segs": [], "what": "escape from side control to half guard"},
	"mount_half": {"from": "MOUNT", "to": "HALF_GUARD", "lift": 8, "segs": [], "what": "escape from mount to half guard"},
	"back_side": {"from": "BACK_CONTROL", "to": "SIDE_CONTROL", "lift": 20, "segs": [], "what": "escape from the back"},
	# reversals: the man underneath ends on top (no cleaned bridge-and-roll passes: the bridge is a scramble up, then his guard pull)
	"closed_mount_flip": {"from": "CLOSED_GUARD", "to": "MOUNT", "flip": true, "lift": 40, "segs": ["M1034"], "what": "the push-back sweep from guard to mount"},
	"mount_closed_flip": {"from": "MOUNT", "to": "CLOSED_GUARD", "flip": true, "lift": 50, "speed": 2.0, "segs": ["N174", "M948r", "N94", "W", "M940r", "N278"], "what": "the bridge: a scramble up from under mount, then he pulls guard"},
	# up: the technical stand-up, the referee's stand-up, standing away
	"up_open": {"from": "OPEN_GUARD", "to": "STAND", "lift": 8, "segs": ["M940"], "what": "stand up from the guard"},
	"up_closed": {"from": "CLOSED_GUARD", "to": "STAND", "lift": 26, "segs": ["N278", "M940"], "what": "stand up from the guard"},
	"up_half": {"from": "HALF_GUARD", "to": "STAND", "lift": 26, "segs": ["N278", "M940"], "what": "stand up from half guard"},
	"up_side": {"from": "SIDE_CONTROL", "to": "STAND", "lift": 8, "segs": ["M948r"], "what": "stand up from side control"},
	"up_mount": {"from": "MOUNT", "to": "STAND", "lift": 26, "segs": ["N174", "M948r"], "what": "stand up from mount"},
	"up_back": {"from": "BACK_CONTROL", "to": "STAND", "lift": 20, "segs": ["N174", "N278", "M940"], "what": "stand up from the back"},
}


static func node_of(end: String) -> int:
	return STAND if end == "STAND" else int(HOLD[end])


## The map with every authored copy laid in place of the recording (positions and moves).
static func load_db() -> Array:
	var db: Array = DB.load_db()
	var da := DirAccess.open(AUTH)
	for f in da.get_files():
		if f.ends_with(".json"):
			var id := int(f.trim_prefix("pos_").trim_suffix(".json"))
			_authored(db, id, AUTH + f)
	return db


static func _authored(db: Array, id: int, path: String) -> void:
	var j: Variant = JSON.parse_string(FileAccess.get_file_as_string(path))
	if typeof(j) != TYPE_DICTIONARY or int(j.get("source_id", -1)) != id:
		return
	var frames: Array = []
	for kf in j["frames"]:
		var men: Array = []
		for man in kf:
			var p := PackedVector3Array()
			for v in man:
				p.append(Vector3(float(v[0]), float(v[1]), float(v[2])))
			men.append(p)
		frames.append(men)
	var seq: Dictionary = (db[id] as Dictionary).duplicate()
	seq["frames"] = frames
	seq["authored"] = path
	db[id] = seq


## The data man on top in a keyframe: the higher core (TOP_OF overrides by position id).
static func top_in(frame: Array) -> int:
	var c := DB.joint("Core")
	return 0 if (frame[0] as PackedVector3Array)[c].y >= (frame[1] as PackedVector3Array)[c].y else 1


static func _fit(shown: Array, first: Array, mirror: int, only_swap: Variant = null) -> Dictionary:
	var best := {"err": INF}
	for swap in ([false, true] if only_swap == null else [only_swap]):
		for mi in ([false, true] if mirror < 0 else [mirror == 1]):
			var fit := Graph._yaw_fit(Graph.relabel(first, swap, mi), shown)
			if float(fit["err"]) < float(best["err"]):
				best = {"swap": swap, "mirror": mi, "xform": fit["xform"], "err": fit["err"]}
	return best


## A keyframe recorded under the canvas (a few positions are: back control 244 lies 10 cm low) is lifted, both men
## together, until its lowest joint is on the canvas: rigid, so no body moves into the other.
static func floored(frame: Array) -> Array:
	var low := INF
	for m in 2:
		for v in (frame[m] as PackedVector3Array):
			low = minf(low, v.y)
	if low >= 0.0:
		return frame
	var out: Array = []
	for m in 2:
		var p: PackedVector3Array = (frame[m] as PackedVector3Array).duplicate()
		for j in p.size():
			p[j].y -= low
		out.append(p)
	return out


## Halfway between two keyframes, the man on top (the higher core) raised by h and the man underneath pressed down by
## nothing: the limbs that change sides pass over the other body instead of through it.
static func _lifted(a: Array, b: Array, h: float) -> Array:
	var top := top_in(a)
	var out: Array = []
	for m in 2:
		var p := PackedVector3Array()
		for j in (a[m] as PackedVector3Array).size():
			p.append(((a[m] as PackedVector3Array)[j] + (b[m] as PackedVector3Array)[j]) * 0.5 + Vector3(0, h if m == top else 0.0, 0))
		out.append(p)
	return out


## A position held: its keyframe twice.
static func held(db: Array, id: int) -> Dictionary:
	var f: Array = floored((db[id]["frames"] as Array)[0])
	var top := int(TOP_OF[id]) if TOP_OF.has(id) else top_in(f)
	return {"frames": [f, f], "times": PackedFloat32Array([0.0, 1.0]), "top0": top, "top1": top, "err": 0.0}


static func _gap(a: Array, b: Array) -> float:
	var m := 0.0
	for w in 2:
		for j in DB.JOINTS.size():
			m = maxf(m, (a[w] as PackedVector3Array)[j].distance_to((b[w] as PackedVector3Array)[j]))
	return m


## A run's keyframes and times: {frames, times, top0, top1 (data man on top at the start / the end), err (the joins' fit),
## mirror}. The last segment (the landing hold) is never mirrored, so its picture is the hold's; the moves' mirrors are
## searched (2^k) for the closest joins.
static func build(db: Array, name: String) -> Dictionary:
	var r: Dictionary = RUNS[name]
	return build_segs(db, ["L%d" % int(r.get("lift", 12)), "B%.2f" % float(r.get("speed", BLEND_MS)), "N%d" % node_of(str(r["from"]))] + Array(r["segs"]) + ["N%d" % node_of(str(r["to"]))])


static func build_segs(db: Array, segs_in: Array) -> Dictionary:
	var segs := segs_in.duplicate()
	var lift := LIFT_M
	var speed := BLEND_MS
	while str(segs[0]).begins_with("L") or str(segs[0]).begins_with("B"):
		var tok := str(segs.pop_front())
		if tok.begins_with("L"):   # "L<cm>": this run's blends lift the man on top that much (L0 = straight blends)
			lift = float(tok.substr(1)) / 100.0
		else:                      # "B<m/s>": this run's blends move that fast
			speed = float(tok.substr(1))
	var moves := 0
	for s in segs:
		moves += 1 if str(s).begins_with("M") else 0
	var best := {}
	for mask in 1 << moves:
		var b := _chain(db, segs, mask, lift, speed)
		if best.is_empty() or float(b["err"]) < float(best["err"]):
			best = b
	return best


static func _chain(db: Array, segs: Array, mask: int, lift: float = LIFT_M, speed: float = BLEND_MS) -> Dictionary:
	var frames: Array = [(db[int(str(segs[0]).substr(1))]["frames"] as Array)[0]]
	var times := PackedFloat32Array([0.0])
	var err := 0.0
	var mi := 0
	var swap_end := false
	var want_swap := 0
	for k in range(1, segs.size()):
		var s := str(segs[k])
		if s == "W":   # the next segment is laid with its two men the other way round (a scramble: who ends on top changes)
			want_swap = 1
			continue
		var id := int(s.substr(1).rstrip("r"))
		var last: Array = frames.back()
		var src: Array = (db[id]["frames"] as Array).duplicate()
		if s.ends_with("r"):
			src.reverse()
		var mirror := 0 if k == segs.size() - 1 else -1
		if s.begins_with("M"):
			mirror = (mask >> mi) & 1
			mi += 1
		var how := _fit(last, src[0], mirror)
		if want_swap == 1:
			how = _fit(last, src[0], mirror, not bool(how["swap"]))
			want_swap = 0
		err += float(how["err"])
		if k == segs.size() - 1:
			swap_end = bool(how["swap"])
		var placed: Array = Graph.placed(src, how, false) if src.size() > 1 else [Graph.lay(src[0], how)]
		var gap := _gap(last, placed[0])
		var t0 := times[times.size() - 1] + clampf(gap / speed, BLEND_MIN, BLEND_MAX)
		if lift > 0.0 and gap > LIFT_GAP:   # a long blend passes over: its middle keyframe with the man on top lifted
			var tm := (times[times.size() - 1] + t0) * 0.5
			t0 += (t0 - times[times.size() - 1]) * 0.3
			frames.append(_lifted(last, placed[0], lift))
			times.append(tm)
		frames.append(placed[0])
		times.append(t0)
		if placed.size() > 1:
			var mt: PackedFloat32Array = Browser.move_times(placed, false)
			for q in range(1, placed.size()):
				frames.append(placed[q])
				times.append(t0 + mt[q])
	for q in frames.size():
		frames[q] = floored(frames[q])
	var last_id := int(str(segs.back()).substr(1))
	var top1 := top_in(frames.back())
	if TOP_OF.has(last_id):
		top1 = int(TOP_OF[last_id]) ^ (1 if swap_end else 0)
	var first_id := int(str(segs[0]).substr(1))
	var top0 := int(TOP_OF[first_id]) if TOP_OF.has(first_id) else top_in(frames[0])
	return {"frames": frames, "times": times, "top0": top0, "top1": top1, "err": err, "mask": mask}


## A hold: its keyframe twice (the breathing is laid on by the renderer).
static func hold(db: Array, pos: String) -> Dictionary:
	return held(db, int(HOLD[pos]))
