extends RefCounted
## FREEPLAY1 (S597): the boxer under the player's keys. One take at a time, each started through the join smoother (the one
## join the method keeps, Player2's join times); the take's own hip travel carries the body (RootPath); between takes he
## bounces in his guard. A punch answers at once: it cuts a step or the guard; pressed during a punch before its contact
## it is kept and thrown just after that contact (a combination), after the contact it starts at once. No punch is thrown
## while stepping: stop, punch, go (the bought takes are whole-body; an upper-body mask over the step legs would be a new
## layer - not built, METHOD). At each punch's contact (clip_db contact_s) the glove is measured against the bag: on it =
## LANDED (the bag swings, the thud), off it = thrown only.
##   press(action) / hold(action, on)  - the keys (FreePlay and the scripted runs call the same)
##   tick(delta)                       - every frame (FreeRing)

const RootPath := preload("res://scripts/fight3d/v2/RootPath.gd")
const BeatClips := preload("res://scripts/fight3d/BeatClips.gd")
const FightSfx := preload("res://scripts/audio/FightSfx.gd")
const K := preload("res://scripts/freeplay/FreeKeys.gd")
const FreeBag := preload("res://scripts/freeplay/FreeBag.gd")

const DB := "res://assets/data/clip_db.json"
const FOOT_DB := "res://assets/data/foot_db.json"   # each step take's foot-move window (move_s) and travel
## join into each kind of take: [half-life, length] s (Player2.JOIN)
const JOIN := {"punch": Vector2(0.05, 0.15), "step": Vector2(0.07, 0.22), "guard": Vector2(0.10, 0.30),
	"block": Vector2(0.05, 0.15), "wait": Vector2(0.10, 0.30)}
const JOIN_TURN := Vector2(0.08, 0.24)   # a hook or uppercut out of a punch (Player2.JOIN_TURN)
const CHAIN_AFTER_S := 0.05
const QUICK_SPEED := 1.25
const STEP_LEAD_S := 0.05   # a step starts this long before its feet move (foot_db move_s[0])
const FACE_S := 0.25
const FACE_MAX_RPS := 3.0
const LAND_SLACK_M := 0.12   # a glove centre this far outside the leather touches it (the glove's own size)
## the glove may meet the leather from this long before the take's contact to this long after (a hook meets a bag that
## stands a little nearer or further than the take's own target as it sweeps across)
const TOUCH_PRE_S := 0.15
const TOUCH_POST_S := 0.08
const POWER := {"jab": 0.35, "cross": 0.8, "lead_hook": 0.75, "rear_hook": 0.8, "uppercut": 0.7, "body": 0.7}

var ring: Node3D
var bx: Dictionary
var bag: Node3D
var ap: AnimationPlayer
var skel: Skeleton3D
var node: Node3D
var rows: Dictionary = {}
var steps: Dictionary = {}
var home := Vector3.ZERO      # where the body stood when the take began
var take: Dictionary = {}     # {clip, kind, action, path, contact_s, hit_done}
var held := {}                # action -> true while its key is down
var buffered := ""            # a punch pressed before the current one's contact
var thrown := 0
var landed := 0
var started_at := -1.0        # clock of the first punch (per minute)
var clock := 0.0
var events: Array = []        # [clock, action, clip, "landed"|"missed", metres off the leather] (tests, the film's notes)
var quiet := false            # no sounds (headless tests)
var last_glove_rel := Vector3.ZERO


func _init(r: Node3D, b: Dictionary, the_bag: Node3D) -> void:
	ring = r
	bx = b
	bag = the_bag
	ap = b["ap"]
	skel = b["skel"]
	node = b["node"]
	var parsed: Variant = JSON.parse_string(FileAccess.get_file_as_string(DB))
	rows = (parsed as Dictionary).get("rows", {}) if parsed is Dictionary else {}
	var fparsed: Variant = JSON.parse_string(FileAccess.get_file_as_string(FOOT_DB))
	steps = (fparsed as Dictionary).get("steps", {}) if fparsed is Dictionary else {}


func has(clip: String) -> bool:
	return clip != "" and ap.has_animation(clip)


## --- the keys ---
func press(action: String) -> void:
	if K.PUNCHES.has(action):
		var body := bool(held.get("fp_back", false)) and action != "fp_body"
		_punch_key(action, body)


func hold(action: String, on: bool) -> void:
	var was := bool(held.get(action, false))
	held[action] = on
	if action == "fp_guard" and on != was:
		if on and str(take.get("kind", "")) != "punch":
			_guard_up()
		elif not on and str(take.get("kind", "")) == "block":
			_play(K.GUARD_TAKES[2], "guard", "")


func _punch_key(action: String, body: bool) -> void:
	var kind := str(take.get("kind", ""))
	if kind == "punch" and not bool(take.get("hit_done", false)):
		buffered = action + ("|body" if body else "")
		return
	_punch(action, body)


func _punch(action: String, body: bool) -> void:
	var clip := K.clip(action, body)
	if not has(clip):
		return
	var was_punch := str(take.get("kind", "")) == "punch"
	var row: Dictionary = rows.get(clip, {})
	var straight := str(row.get("family", "jab")) in ["jab", "cross", "body_jab", "body_cross"]
	# the take starts where its punch starts (the census's start_s: the dead wind-up before it is clip data, not a layer)
	_play(clip, "punch", action, JOIN_TURN if was_punch and not straight else Vector2.ZERO, 1.0, float(row.get("start_s", 0.0)))
	take["contact_s"] = float(row.get("contact_s", BeatClips.contact(clip, 0.3)))
	take["hand"] = str(row.get("hand", "LeftHand"))
	take["body"] = body or action == "fp_body"
	thrown += 1
	if started_at < 0.0:
		started_at = clock


## --- the takes ---
func _play(clip: String, kind: String, action: String, join: Vector2 = Vector2.ZERO, speed: float = 1.0, from_s: float = 0.0) -> void:
	if not has(clip):
		return
	# WALK6 (S600): a step or the wait that follows ITSELF where the take is authored to meet itself (a step past its feet's
	# landing, foot_db move_s[1]; the wait at its loop's end) is the take as authored: no dead blend there (it slid both
	# planted feet 6-7 mm and back over the cut, tools/walk6_foot.gd; the take meets itself within 1.3 mm).
	var own := kind in ["step", "wait"] and str(take.get("clip", "")) == clip and str(take.get("kind", "")) == kind \
			and (_at() if str(ap.current_animation) != "" else 99.0) >= float((steps.get(clip, {}).get("move_s", [0.0, 0.0]) as Array)[1]) - 0.002
	_settle()
	if str(ap.current_animation) == clip:
		ap.stop()
	var j: Vector2 = join if join != Vector2.ZERO else JOIN.get(kind, JOIN["punch"])
	var js: Node = bx.get("js")
	if js != null and not own:
		js.call("join", j.x, j.y)
		js.call("set_target", ap, clip)
	ap.speed_scale = speed
	ap.play(clip, 0.0 if js != null else j.y, 1.0)
	if from_s > 0.0:
		ap.seek(from_s, true)
	if kind in ["step", "wait"]:
		ap.advance(0.0)   # WALK6: the take's first frame is drawn now and the clock runs from the next (it was drawn twice)
	# WALK6: the wait's own hip path is played on the body as a step's is (its weight moves from foot to foot, feet planted)
	var path: PackedVector3Array = RootPath.of(ap.get_animation(clip)) if kind in ["punch", "step", "wait"] else PackedVector3Array()
	take = {"clip": clip, "kind": kind, "action": action, "path": path, "hit_done": false, "from_s": from_s}


func _at() -> float:
	return ap.current_animation_position


## The body stays where the take that ends has carried it.
func _settle() -> void:
	# WALK6: first the take's own path to where the take is now (its end when it finished): re-homing on the last placed
	# frame lost the path's last frame each time (the wait drifted 2.7 mm a loop, tests/walk_chain_foot_test.gd)
	var path: PackedVector3Array = take.get("path", PackedVector3Array())
	if take.has("placed_t") and has(str(take.get("clip", ""))):
		var clip := str(take["clip"])
		var t := _at() if str(ap.current_animation) == clip else ap.get_animation(clip).length
		node.global_position += RootPath.world(skel.global_transform.basis, RootPath.at(path, t) - RootPath.at(path, float(take["placed_t"])))
	home = Vector3(node.position.x, 0.0, node.position.z)
	take = {}


func wait() -> void:
	var clip := K.WAIT if has(K.WAIT) else K.STILL
	_play(clip, "wait", "")
	ap.speed_scale = 1.0


func _guard_up() -> void:
	_play(K.GUARD_TAKES[0], "block", "")


func finished() -> void:
	var kind := str(take.get("kind", ""))
	var clip := str(take.get("clip", ""))
	if kind == "block" and bool(held.get("fp_guard", false)):
		_play(K.GUARD_TAKES[1], "block", "", Vector2(0.06, 0.2))   # the guard held: the block loop again
		return
	if kind == "block":
		_play(K.GUARD_TAKES[2], "guard", "")
		return
	if clip == K.WAIT or clip == K.STILL:
		wait()
		return
	if _next():
		return
	wait()


## What follows a take: a buffered punch, the guard held, a step held; false = nothing (back to the bounce).
func _next() -> bool:
	if buffered != "":
		var b := buffered
		buffered = ""
		_punch(b.get_slice("|", 0), b.ends_with("|body"))
		return true
	if bool(held.get("fp_guard", false)):
		_guard_up()
		return true
	for a in ["fp_forward", "fp_back", "fp_left", "fp_right"]:
		if bool(held.get(a, false)):
			var quick := bool(held.get("fp_quick", false))
			var clip := str(K.MOVES[a][1 if quick else 0])
			# a step starts where its feet start to move (the weight shift before it is the take's lead-in)
			var from := maxf(0.0, float((steps.get(clip, {}).get("move_s", [0.0, 0.0]) as Array)[0]) - STEP_LEAD_S)
			_play(clip, "step", a, Vector2.ZERO, QUICK_SPEED if quick else 1.0, from)
			return true
	return false


func tick(delta: float) -> void:
	clock += delta
	var kind := str(take.get("kind", ""))
	# a step key down while he bounces (or comes back to guard): step now
	if kind in ["wait", "guard", ""] and not bool(held.get("fp_guard", false)):
		for a in ["fp_forward", "fp_back", "fp_left", "fp_right"]:
			if bool(held.get(a, false)):
				_next()
				break
	elif kind == "guard" and bool(held.get("fp_guard", false)):
		_guard_up()
	# a step key still down when this step's feet have landed (foot_db move_s[1]): the next step now, not after the settle
	if kind == "step" and ap.current_animation_position >= float((steps.get(str(take.get("clip", "")), {}).get("move_s", [0.0, 99.0]) as Array)[1]):
		for a in ["fp_forward", "fp_back", "fp_left", "fp_right"]:
			if bool(held.get(a, false)) and not bool(held.get("fp_guard", false)):
				_next()
				break
	var path: PackedVector3Array = take.get("path", PackedVector3Array())
	if not path.is_empty():
		RootPath.place(node, skel, path, home, float(take.get("from_s", 0.0)), ap.current_animation_position)
		take["placed_t"] = ap.current_animation_position
	_keep_in_ring()
	if str(take.get("kind", "")) == "punch" and not bool(take.get("hit_done", false)) and ap.current_animation_position >= float(take.get("contact_s", 0.3)) - TOUCH_PRE_S:
		_contact(ap.current_animation_position >= float(take.get("contact_s", 0.3)) + TOUCH_POST_S)
	if str(take.get("kind", "")) == "punch" and bool(take.get("hit_done", false)) and buffered != "" \
			and ap.current_animation_position >= float(take.get("contact_s", 0.3)) + CHAIN_AFTER_S:
		var b := buffered
		buffered = ""
		_punch(b.get_slice("|", 0), b.ends_with("|body"))
	face_bag(delta)


func _keep_in_ring() -> void:
	var lim: float = 5.5 * 0.5 - 0.45
	node.position.x = clampf(node.position.x, -lim, lim)
	node.position.z = clampf(node.position.z, -lim, lim)
	var to := Vector3(node.position.x - bag.position.x, 0.0, node.position.z - bag.position.z)
	if to.length() < 0.42:   # never inside the bag
		var p := bag.position + to.normalized() * 0.42
		node.position.x = p.x
		node.position.z = p.z


## He keeps facing the bag (the turn eased, capped), as a man faces the other man's place.
func face_bag(delta: float) -> void:
	var to := Vector3(bag.position.x - node.position.x, 0.0, bag.position.z - node.position.z)
	if to.length() < 0.05:
		return
	var yaw := atan2(to.x, to.z)
	var was := node.rotation.y
	if delta <= 0.0:
		node.rotation = Vector3(0.0, yaw, 0.0)
		return
	var want := lerp_angle(was, yaw, 1.0 - exp(-delta / FACE_S))
	node.rotation = Vector3(0.0, was + clampf(angle_difference(was, want), -FACE_MAX_RPS * delta, FACE_MAX_RPS * delta), 0.0)


## Each frame of the touch window: the glove on the leather = landed now; the window over (`last`) = missed.
func _contact(last: bool) -> void:
	var action := str(take.get("action", ""))
	var kind := str(K.KIND.get(action, "jab"))
	if bool(take.get("body", false)):
		kind = "body"
	var g := glove(str(take.get("hand", "LeftHand")))
	var span: Vector2 = bag.call("span")
	var c: Vector3 = bag.call("axis_at", g.y)
	var off := Vector2(g.x - c.x, g.z - c.z).length() - FreeBag.RADIUS_M
	var on := off <= LAND_SLACK_M and g.y >= span.x and g.y <= span.y
	if not (g.y >= span.x and g.y <= span.y):
		off = maxf(off, maxf(span.x - g.y, g.y - span.y))
	if off < float(take.get("miss_m", 9.0)):
		var rel := node.global_transform.basis.inverse() * (g - c)
		last_glove_rel = Vector3(snappedf(rel.z, 0.01), snappedf(rel.x, 0.01), snappedf(g.y, 0.01))
	take["miss_m"] = minf(float(take.get("miss_m", 9.0)), off)
	if not on and not last:
		return
	take["hit_done"] = true
	off = float(take["miss_m"])
	if on:
		landed += 1
		bag.call("hit", g, float(POWER.get(kind, 0.6)))
		if not quiet:
			FightSfx.landed(kind, false)
	elif not quiet:
		FightSfx.missed(0.0, kind)
	events.append([snappedf(clock, 0.01), action, str(take.get("clip", "")), "landed" if on else "missed", snappedf(off, 0.01)])


## The glove's middle in the world (the glove node; the hand bone when there is none).
func glove(hand: String) -> Vector3:
	var gl: Node = bx.get("gloves")
	var side := "l" if hand.begins_with("Left") else "r"
	if gl != null:
		var g: Variant = (gl.get("gloves") as Dictionary).get(side)
		if g is Node3D:
			return (g as Node3D).global_position
	var i := skel.find_bone(hand)
	return skel.global_transform * skel.get_bone_global_pose(i).origin


## Where the last punch's glove was at its contact, against the bag, in his own frame: (forward, side, up) metres.
func take_glove_from_bag() -> Vector3:
	return last_glove_rel


func per_minute() -> float:
	if started_at < 0.0 or clock - started_at < 1.0:
		return 0.0
	return float(thrown) / ((clock - started_at) / 60.0)
