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
## PRACTICE1 (S604, "direct control like in action games"): the hip path is played at this body's leg length and the turn
## is a pivot about a planted ball (FreeFeet: RINGMOVE1's two slide causes); diagonals step (FreeFeet.MIXED / ZIG); a punch
## key starts the punch at its key-to-contact SNAP_S (a jab 0.24 s: the take entered nearer its contact and played 1.25x up
## to the contact, then at its own speed); slip / duck / pull back keys (K.DEFENCE); a punch, a defence or a hit taken is
## never cut by a step key. The mark (`bag`) is the bag or another body (FreeTarget: touch_off / take_hit).

const RootPath := preload("res://scripts/fight3d/v2/RootPath.gd")
const BeatClips := preload("res://scripts/fight3d/BeatClips.gd")
const FightSfx := preload("res://scripts/audio/FightSfx.gd")
const K := preload("res://scripts/freeplay/FreeKeys.gd")
const FreeBag := preload("res://scripts/freeplay/FreeBag.gd")
const FreeFeet := preload("res://scripts/freeplay/FreeFeet.gd")
const FreeReach := preload("res://scripts/freeplay/FreeReach.gd")
const FreeWalk := preload("res://scripts/freeplay/FreeWalk.gd")   # PRACTICE3: a held key is one continuous walk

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
const LAND_SLACK_M := K.LAND_SLACK_M   # a glove centre this far outside the leather touches it (the glove's own size)
## the glove may meet the leather from this long before the take's contact to this long after (a hook meets a bag that
## stands a little nearer or further than the take's own target as it sweeps across)
const TOUCH_PRE_S := K.TOUCH_PRE_S
const TOUCH_POST_S := K.TOUCH_POST_S
const POWER := {"jab": 0.35, "cross": 0.8, "lead_hook": 0.75, "rear_hook": 0.8, "uppercut": 0.7, "body": 0.7, "overhand": 0.9}
## key -> contact (s) a punch answers in. Real: a jab 0.2-0.3 s from the start of the move to the touch (FREEPLAY1's weak
## point: 0.50 s); the rest a little longer (the rear hand travels further). Never slower than the take itself.
const SNAP_S := {"fp_jab": 0.24, "fp_cross": 0.30, "fp_lead_hook": 0.32, "fp_rear_hook": 0.36, "fp_uppercut": 0.34, "fp_body": 0.32, "fp_overhand": 0.40}
const SNAP_SPEED := 1.25   # the take up to its contact at most this much faster than bought; after the contact, as bought
const TURN_STEP_RAD := 0.26   # 15 deg off the mark with both feet down and no key: a side step, turned on its planted ball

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
var scale_k := 1.0            # this body's leg / the step takes' author's leg (FreeFeet.leg_scale)
var feet := {}                # FreeFeet.planted_balls' memory
var anchor := {}              # FreeFeet.anchor's memory (the planted balls' landing places)
var anchored := true          # the body placed by its planted ball (PRACTICE1); false = the take's path alone (control arm)
var _drawn_frame := -1
var _face_dt := 0.0
const NEAR_M := 0.03  # no step forward that would bring him nearer his mark than its keep distance + this (a man 0.65 m, the bag 0.45)
var snap := true              # punches answer at SNAP_S (the dummy throws his slow, as bought: false)
var punch_speed := 1.0        # the dummy's slow jab: 0.6
var step_speed := 1.0
var auto_turn := true         # a side step when the mark has drifted 15 deg off with both feet down
var blocked := 0
var on_event: Callable        # (event Array) -> void, each thrown punch's outcome (the room's counters)
var _zig := 0
## PRACTICE2 (S615): the measured landing band of every punch take on this pair (FreeReach.measure, clip -> [near, far]),
## the step in a punch takes when the gap is longer than its band, and the punch waiting behind that step.
var reach: Dictionary = {}
var uses_reach := true        # the dummy keeps his own range and takes no step in (his range is tuned in PracticeDummy)
var measuring := false        # the reach measurement is running: no step in (a take's own reach is what is measured)
var pending := ""             # "action|body" waiting for the step in's feet to land
const PUNCH_STEP_SPEED := 1.4 # a step in a punch takes is played this much quicker than a walk's (a lunge, not a slide)
## PRACTICE2, Part 2: circling keeps the gap - the gap a circle started at, and how far it may drift before a step is taken
## on the diagonal that brings it back. PRACTICE2b: this only holds on a lens where a step key MEANS "circle him" (camera A).
## On the side-on lens THE KEYS FOLLOW THE PICTURE, so a key the room maps to a side step is a sideways WALK, not a circle:
## its own drift towards or away from the mark is the motion he asked for, and the correction stands down (_circle_wanted).
## Without that it fought the walk and the key did not go where the picture said.
const CIRCLE_M := 0.10
var circle_gap := -1.0
var seamless := false         # the next take is cut to begin where this one is (the parts of a walk): nothing to blend
var aim_off := 0.0             # rad his chest is held off the line to his mark (FreeWalk steers a circle with it)
var walks := false             # the mv_* walk takes are on this body (FreeWalk); false = the old single steps
var circle_fixes := 0         # steps taken to bring a drifting circle back (probes and tests read it)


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
	for c in K.EXTRA_ROWS:
		rows[c] = K.EXTRA_ROWS[c]
	scale_k = FreeFeet.leg_scale(skel)
	FreeFeet.bake_diagonals(ap, steps)
	walks = FreeWalk.load_into(b)
	skel.skeleton_updated.connect(_drawn)


## Each drawn frame: the body stays on its planted ball (FreeFeet.anchor), but never while the panel holds him.
## The turn is taken here too, on the drawn pose: a ball that is up before the layers run can be down once they have.
func _drawn() -> void:
	if Engine.get_process_frames() == _drawn_frame or str(take.get("kind", "")) == "tool":
		return
	_drawn_frame = Engine.get_process_frames()
	if anchored:
		FreeFeet.anchor(skel, node, anchor)
	_turn(_face_dt)
	_face_dt = 0.0


func has(clip: String) -> bool:
	return clip != "" and ap.has_animation(clip)


## --- the keys ---
## PRACTICE2 (S615): the body modifier (CTRL, or LB on the pad) says whether this punch goes to the body.
func press(action: String, body := false) -> void:
	if K.PUNCHES.has(action):
		_punch_key(action, body or bool(held.get(K.BODY_MOD, false)))
	elif K.DEFENCE.has(action):
		_punch_key(action, false)


func hold(action: String, on: bool) -> void:
	var was := bool(held.get(action, false))
	held[action] = on
	if action == "fp_guard" and on != was:
		if on and not str(take.get("kind", "")) in ["punch", "dodge", "hit"]:
			_guard_up()
		elif not on and str(take.get("kind", "")) == "block":
			_play(K.GUARD_TAKES[2], "guard", "")


## One press kept at most (a held key's repeats never queue more): pressed before the punch's contact, or during a
## defence or a hit taken, it is thrown when that allows.
func _punch_key(action: String, body: bool) -> void:
	var kind := str(take.get("kind", ""))
	if (kind == "punch" and not bool(take.get("hit_done", false))) or kind in ["dodge", "hit"] \
			or (kind == "step" and pending != ""):
		buffered = action + ("|body" if body else "")   # a step in for a punch is a punch in flight: this press is kept
		return
	_punch(action, body)


func _defend(action: String) -> void:
	var clip := str(K.DEFENCE.get(action, ""))
	if not has(clip):
		return
	_play(clip, "dodge", action)
	events.append([snappedf(clock, 0.01), action, clip, "defence", 0.0])


## PRACTICE2 (S615, Part 1): A PUNCH FIRST TURNS HIM TO THE OPPONENT, THEN TAKES THE STEP ITS TAKE NEEDS.
## He turns about his planted ball (the room's own turn rule, FreeFeet.pivot: never a spin with both feet down); if the gap
## is longer than the take's own measured landing band, he takes one of the room's own step takes to close it (as its feet
## land the punch is thrown - never a slide, and never a bent take); nothing lands him inside the band -> he throws it where
## he stands, in the air (boxing: out of reach it misses, too close for a long punch it is smothered).
func _punch(action: String, body: bool) -> void:
	if K.DEFENCE.has(action):
		_defend(action)
		return
	var clip := K.clip(action, body)
	if clip == "" or not has(clip):
		return                                     # a GAP: no take for this hand and type (the card names it)
	_turn_to_mark()
	if pending != "":
		pending = action + ("|body" if body else "")   # a step in for a punch is already under way: it throws this one
		return
	if not measuring and uses_reach and _plan_step(action, body, clip):
		return
	_throw(action, body, clip)


## The punch itself: the take from where its punch starts, as it always was.
func _throw(action: String, body: bool, clip: String) -> void:
	if not has(clip):
		return
	var was_punch := str(take.get("kind", "")) == "punch"
	var row: Dictionary = rows.get(clip, {})
	var straight := str(row.get("family", "jab")) in ["jab", "cross", "body_jab", "body_cross"]
	# the take starts where its punch starts (the census's start_s: the dead wind-up before it is clip data, not a layer)
	var start := float(row.get("start_s", 0.0))
	var contact := float(row.get("contact_s", BeatClips.contact(clip, 0.3)))
	var amount_speed := punch_speed
	if snap and SNAP_S.has(action) and contact - start > float(SNAP_S[action]):
		amount_speed = SNAP_SPEED
		start = maxf(start, contact - float(SNAP_S[action]) * SNAP_SPEED)
	_play(clip, "punch", action, JOIN_TURN if was_punch and not straight else Vector2.ZERO, amount_speed, start)
	take["contact_s"] = contact
	take["speed_after"] = punch_speed
	take["hand"] = str(row.get("hand", "LeftHand"))
	take["body"] = body or action == "fp_body"
	thrown += 1
	if started_at < 0.0:
		started_at = clock


## The step in a punch takes: FreeReach.step_for picks the room's step take that lands the gap deepest inside the take's
## own measured band. False = he throws it where he stands.
func _plan_step(action: String, body: bool, clip: String) -> bool:
	var band: Array = reach.get(clip, [])
	if band.size() < 2:
		return false
	var gap := _gap()
	if gap >= float(band[0]) and gap <= float(band[1]):
		return false
	var step: Dictionary = FreeReach.step_for(gap, band, scale_k, steps, K.MOVES["fp_forward"])
	if step.is_empty():
		return false
	_step(str(step["clip"]), "fp_forward", false, action + ("|body" if body else ""), PUNCH_STEP_SPEED)
	return true


## A punch queued behind the step in that closes its gap: thrown as the step's feet land.
func _fire_pending() -> void:
	var p := pending
	if p == "":
		return
	_throw(p.get_slice("|", 0), p.ends_with("|body"), K.clip(p.get_slice("|", 0), p.ends_with("|body")))


## A punch turns him first: the same pivot about a planted ball the idle turn takes, quick but never a teleport-spin.
func _turn_to_mark() -> void:
	var to := Vector3(bag.position.x - node.position.x, 0.0, bag.position.z - node.position.z)
	if to.length() < 0.05:
		return
	var dy := angle_difference(node.rotation.y, atan2(to.x, to.z))
	if absf(dy) < 0.01:
		return
	var down := FreeFeet.planted_balls(skel, feet)
	var cap := FACE_MAX_RPS * 0.25
	FreeFeet.pivot(node, clampf(dy, -cap, cap), down[0] if down.size() == 1 else node.global_position)


## --- the takes ---
func _play(clip: String, kind: String, action: String, join: Vector2 = Vector2.ZERO, speed: float = 1.0, from_s: float = 0.0) -> void:
	if not has(clip):
		return
	# WALK6 (S600): a step or the wait that follows ITSELF where the take is authored to meet itself (a step past its feet's
	# landing, foot_db move_s[1]; the wait at its loop's end) is the take as authored: no dead blend there (it slid both
	# planted feet 6-7 mm and back over the cut, tools/walk6_foot.gd; the take meets itself within 1.3 mm).
	var own := kind in ["step", "wait"] and str(take.get("clip", "")) == clip and str(take.get("kind", "")) == kind \
			and (_at() if str(ap.current_animation) != "" else 99.0) >= float((steps.get(clip, {}).get("move_s", [0.0, 0.0]) as Array)[1]) - 0.002
	own = own or seamless
	if kind != "step":
		pending = ""   # a punch waiting behind a step in: any take that is not that step drops it
		aim_off = 0.0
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
	var path: PackedVector3Array = RootPath.of(ap.get_animation(clip)) if kind in ["punch", "step", "wait", "dodge", "hit"] else PackedVector3Array()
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
		node.global_position += RootPath.world(skel.global_transform.basis, (RootPath.at(path, t) - RootPath.at(path, float(take["placed_t"]))) * scale_k)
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
	if FreeWalk.finished(self):
		return
	if kind == "tool":   # the takes panel holds him (FreeTakesPanel loops or stops it)
		return
	var clip := str(take.get("clip", ""))
	if kind == "block" and bool(held.get("fp_guard", false)):
		_play(K.GUARD_TAKES[1], "block", "", Vector2(0.06, 0.2))   # the guard held: the block loop again
		return
	if kind == "block":
		_play(K.GUARD_TAKES[2], "guard", "")
		return
	if kind == "step" and pending != "":
		_fire_pending()   # the step in has played out: the punch it was taken for is thrown now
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
	if walks:
		return FreeWalk.start(self, FreeWalk.wanted(self))
	var quick := bool(held.get("fp_quick", false))
	var keys := held.duplicate()
	var keep := float(bag.get("keep_m")) if bag.get("keep_m") != null else 0.42
	var fix := _circle(keys)
	# a step in that would carry him nearer the other man than the measured keep distance is not taken (the keep clamp
	# would drag his planted feet): the step's own travel is measured (foot_db), scaled to this body's leg like the path
	for a in ["fp_forward", "fp_back", "fp_left", "fp_right"]:
		if bool(keys.get(a, false)) and not _room_for(a):
			keys[a] = false          # nor through the ropes (a clamp would drag his planted feet)
	var fwd := "fp_forward"
	if bool(keys.get(fwd, false)):
		var reach_m := 0.0
		if _gap() > keep:
			reach_m = FreeReach.travel_of(str(K.MOVES[fwd][1 if quick else 0]), steps) * scale_k
		if _gap() - reach_m < keep + NEAR_M:
			keys[fwd] = false        # he would walk into the other man: the step in is not taken
	if fix != "":                    # a circle that has drifted: the step that brings the gap back with it
		var way := "fp_forward" if fix == "in" else "fp_back"
		var side := "fp_left" if bool(keys.get("fp_left", false)) else "fp_right"
		var name := way + "|" + side
		var room_m := FreeReach.travel_of(str(K.MOVES[way][0]), steps) * scale_k
		var ok := bool(keys.get(side, false)) and _room_for(way)
		if fix == "in":
			ok = ok and _gap() - room_m >= keep + NEAR_M
		if ok and FreeFeet.MIXED.has(name) and has(str(FreeFeet.MIXED[name][0])):
			circle_fixes += 1
			return _step(str(FreeFeet.MIXED[name][0]), name, quick)
		if ok:
			circle_fixes += 1
			return _step(str(K.MOVES[way][0]), way, quick)
	var diag := FreeFeet.diagonal(keys)
	if FreeFeet.MIXED.has(diag) and has(str(FreeFeet.MIXED[diag][0])):
		return _step(str(FreeFeet.MIXED[diag][0]), diag, quick)
	if FreeFeet.ZIG.has(diag):
		_zig += 1
		var a0 := str(FreeFeet.ZIG[diag][_zig % 2])
		return _step(str(K.MOVES[a0][1 if quick else 0]), a0, quick)
	for a in ["fp_forward", "fp_back", "fp_left", "fp_right"]:
		if bool(keys.get(a, false)):
			return _step(str(K.MOVES[a][1 if quick else 0]), a, quick)
	return false


## Circling keeps the gap (PRACTICE2, Part 2: "left and right circle him at a constant gap"). While a side key is held the
## gap it started at is remembered; a step that has taken him further out or nearer than CIRCLE_M asks for the diagonal
## that brings it back - the room's own mixed take (in + left, out + right) or one clean straight step in / out. He adjusts
## his circle with his feet, the way a boxer does: nothing is slid. "in" / "out" / "" (no side key, or nothing to fix).
## Is "circle him and keep the gap" what a side key means on the lens in front of him? On the shoulder lens (A) yes. On the
## side-on lens the keys are read from the picture, so no (PRACTICE2b).
func _circle_wanted() -> bool:
	var l: Object = ring.lens if ring != null else null      # FreeLens is a RefCounted, not a Node
	return l == null or str(l.get("mode")) == "A"


func _circle(keys: Dictionary) -> String:
	if not _circle_wanted():
		circle_gap = -1.0
		return ""
	var left := bool(keys.get("fp_left", false)) and not bool(keys.get("fp_right", false))
	var right := bool(keys.get("fp_right", false)) and not bool(keys.get("fp_left", false))
	if not left and not right:
		circle_gap = -1.0
		return ""
	if circle_gap < 0.0:
		circle_gap = _gap()   # where this circle started
		return ""
	if bool(keys.get("fp_forward", false)) or bool(keys.get("fp_back", false)):
		return ""             # he is walking in or out himself: the circle does not correct him
	var drift := _gap() - circle_gap
	if drift > CIRCLE_M:
		return "in"
	return "out" if drift < -CIRCLE_M else ""


## A step this way keeps him inside the ropes (with a step to spare).
func _room_for(a: String) -> bool:
	var to := Vector3(bag.position.x - node.position.x, 0.0, bag.position.z - node.position.z).normalized()
	if to.length() < 0.5:
		to = node.global_transform.basis.z.normalized()
	var left := Vector3(to.z, 0.0, -to.x)
	var dir: Vector3 = {"fp_forward": to, "fp_back": -to, "fp_left": left, "fp_right": -left}[a]
	var p := node.position + dir * 0.3
	var lim: float = 5.5 * 0.5 - 0.45
	return absf(p.x) <= lim and absf(p.z) <= lim


func _gap() -> float:
	return Vector2(bag.position.x - node.position.x, bag.position.z - node.position.z).length()


## A step starts where its feet start to move (the weight shift before it is the take's lead-in). `for_punch` = a punch
## waiting behind this step (it is thrown as the step's feet land, FreeBoxer.tick); `speed_mul` = a lunge in a punch's service.
func _step(clip: String, a: String, quick: bool, for_punch := "", speed_mul := 1.0) -> bool:
	if not has(clip):
		return false
	var from := maxf(0.0, float((steps.get(clip, {}).get("move_s", [0.0, 0.0]) as Array)[0]) - STEP_LEAD_S)
	_play(clip, "step", a, Vector2.ZERO, (QUICK_SPEED if quick else 1.0) * step_speed * speed_mul, from)
	pending = for_punch
	take["for"] = for_punch   # a step in a punch's service names the punch it is taken for (probes and tests read it)
	return true


func tick(delta: float) -> void:
	clock += delta
	var kind := str(take.get("kind", ""))
	if kind == "tool":   # the takes panel plays a take on him, in place
		return
	# a step key down while he bounces (or comes back to guard): step now
	if kind in ["wait", "guard", ""] and not bool(held.get("fp_guard", false)):
		for a in ["fp_forward", "fp_back", "fp_left", "fp_right"]:
			if bool(held.get(a, false)):
				_next()
				break
	elif kind == "guard" and bool(held.get("fp_guard", false)):
		_guard_up()
	# a step key still down when this step's feet have landed (foot_db move_s[1]): the next step now, not after the settle
	if FreeWalk.on(self):
		FreeWalk.tick(self)
	elif kind == "step" and ap.current_animation_position >= float((steps.get(str(take.get("clip", "")), {}).get("move_s", [0.0, 99.0]) as Array)[1]):
		if pending != "":
			_fire_pending()   # the step in a punch needed took a step: the punch goes now (its band is under the glove)
		else:
			for a in ["fp_forward", "fp_back", "fp_left", "fp_right"]:
				if bool(held.get(a, false)) and not bool(held.get("fp_guard", false)):
					_next()
					break
	elif kind in ["wait", ""] and auto_turn and not _any_step_held() and absf(_off_mark()) > TURN_STEP_RAD:
		_step(str(K.MOVES["fp_left" if _off_mark() > 0.0 else "fp_right"][0]), "turn", false)
	# the take's hip travel since the last frame, at this body's leg length, along where he faces now (he may have pivoted)
	var path: PackedVector3Array = take.get("path", PackedVector3Array())
	if not path.is_empty():
		var t := ap.current_animation_position
		var prev := float(take.get("placed_t", take.get("from_s", 0.0)))
		if t >= prev:
			node.global_position += RootPath.world(skel.global_transform.basis, (RootPath.at(path, t) - RootPath.at(path, prev)) * scale_k)
		take["placed_t"] = t
	if str(take.get("kind", "")) == "punch" and ap.speed_scale != float(take.get("speed_after", 1.0)) and ap.current_animation_position >= float(take.get("contact_s", 0.3)):
		ap.speed_scale = float(take.get("speed_after", 1.0))
	_keep_in_ring()
	if str(take.get("kind", "")) == "punch" and not bool(take.get("hit_done", false)) and ap.current_animation_position >= float(take.get("contact_s", 0.3)) - TOUCH_PRE_S:
		_contact(ap.current_animation_position >= float(take.get("contact_s", 0.3)) + TOUCH_POST_S)
	if str(take.get("kind", "")) == "punch" and bool(take.get("hit_done", false)) and buffered != "" \
			and ap.current_animation_position >= float(take.get("contact_s", 0.3)) + CHAIN_AFTER_S:
		var b := buffered
		buffered = ""
		_punch(b.get_slice("|", 0), b.ends_with("|body"))
	face_bag(delta)


func _any_step_held() -> bool:
	for a in ["fp_forward", "fp_back", "fp_left", "fp_right"]:
		if bool(held.get(a, false)):
			return true
	return false


## How far his facing is off the mark (rad, + = the mark is to his left).
func _off_mark() -> float:
	var to := Vector3(bag.position.x - node.position.x, 0.0, bag.position.z - node.position.z)
	return 0.0 if to.length() < 0.05 else angle_difference(node.rotation.y, atan2(to.x, to.z))


func _keep_in_ring() -> void:
	var lim: float = 5.5 * 0.5 - 0.45
	node.position.x = clampf(node.position.x, -lim, lim)
	node.position.z = clampf(node.position.z, -lim, lim)
	var keep := float(bag.get("keep_m")) if bag.get("keep_m") != null else 0.42
	var to := Vector3(node.position.x - bag.position.x, 0.0, node.position.z - bag.position.z)
	if to.length() < keep:   # never inside the bag (or the other man)
		var p := bag.position + to.normalized() * keep
		node.position.x = p.x
		node.position.z = p.z


## He keeps facing the bag (the turn eased, capped), as a man faces the other man's place - turned only about a planted
## ball while the other is up (PRACTICE1: never a spin with both feet down; in the air, about his root). delta <= 0 =
## square to it now; else the turn is taken on the next drawn frame (_drawn).
func face_bag(delta: float) -> void:
	if delta > 0.0:
		_face_dt += delta
		return
	var to := Vector3(bag.position.x - node.position.x, 0.0, bag.position.z - node.position.z)
	if to.length() >= 0.05:
		node.rotation = Vector3(0.0, atan2(to.x, to.z), 0.0)


func _turn(delta: float) -> void:
	var to := Vector3(bag.position.x - node.position.x, 0.0, bag.position.z - node.position.z)
	if to.length() < 0.05 or delta <= 0.0:
		return
	var down := FreeFeet.planted_balls(skel, feet)
	var yaw := atan2(to.x, to.z) + aim_off
	var was := node.rotation.y
	var want := lerp_angle(was, yaw, 1.0 - exp(-delta / FACE_S))
	var dy := clampf(angle_difference(was, want), -FACE_MAX_RPS * delta, FACE_MAX_RPS * delta)
	if down.size() >= 2 or absf(dy) < 0.00001:
		return
	FreeFeet.pivot(node, dy, down[0] if down.size() == 1 else node.global_position)
	if down.size() == 1:   # the planted ball has not moved; the anchor's memory of it stays true
		pass


## Each frame of the touch window: the glove on the leather = landed now; the window over (`last`) = missed.
func _contact(last: bool) -> void:
	var action := str(take.get("action", ""))
	var kind := str(K.KIND.get(action, "jab"))
	if bool(take.get("body", false)):
		kind = "body"
	var g := glove(str(take.get("hand", "LeftHand")))
	var off := 9.0
	var on := false
	var c := g
	if bag.has_method("touch_off"):
		off = float(bag.call("touch_off", g))
		on = off <= LAND_SLACK_M
	else:
		var span: Vector2 = bag.call("span")
		c = bag.call("axis_at", g.y)
		off = Vector2(g.x - c.x, g.z - c.z).length() - FreeBag.RADIUS_M
		on = off <= LAND_SLACK_M and g.y >= span.x and g.y <= span.y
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
	var what := "landed" if on else "missed"
	if on and bag.has_method("take_hit"):
		what = str(bag.call("take_hit", g, float(POWER.get(kind, 0.6)), kind, node))
	elif on:
		bag.call("hit", g, float(POWER.get(kind, 0.6)))
	if what == "landed":
		landed += 1
	elif what == "blocked":
		blocked += 1
	if not quiet:
		if what == "missed":
			FightSfx.missed(0.0, kind)
		else:
			FightSfx.landed(kind, false)
	var ev := [snappedf(clock, 0.01), action, str(take.get("clip", "")), what, snappedf(off, 0.01)]
	events.append(ev)
	if on_event.is_valid():
		on_event.call(ev)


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
