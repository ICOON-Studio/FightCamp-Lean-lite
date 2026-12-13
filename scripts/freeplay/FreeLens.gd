extends RefCounted
## PRACTICE2 (S615, Part 3): THE TWO CAMERAS THE OWNER ASKED FOR (Q-S294-467: "we can t we have both angles for the
## camera ?" - both, his to flip, V).
## A "behind the shoulder" - the reference game's locked third-person lens (Sifu and its kind, docs/PRACTICE2_CONTROLS_STUDY.md
## items 4-5): the lens sits behind and to the side of HIS fighter (back_m back, side_m to the side of the rear hand, up_m
## up), aimed at the man he faces (aim_mix: 0 = between the two men's chests, 1 = the opponent's chest, lifted by aim_up_m),
## fov fov_a. It follows the line between the men by itself, eased (no snap, never a swing quicker than SWING_MAX_DPS
## deg/s), never inside a man or the ropes (the ropes between the lens and the men fade: RopeFade through the room's own
## clear_view). The mouse or the right stick only NUDGES it, up to NUDGE_MAX_DEG round his fighter, and it settles back
## within SETTLE_S. "Forward" is toward the man because the lens lives on the pair's own line.
## ROUND 2 (S615b, the owner: "CAMERA A HIDES THE OPPONENT" - 12 of 16 frames of the first sheet had the blue man behind
## the red man's back and legs): the side offset moved out to SIDE_M and the aim moved onto the opponent, so his own body
## stands out of the line of sight - measured by tests/practice2_test.gd's OCCLUSION ruler. The geometry is per-instance
## (the vars below, defaulting to the shipped numbers) so a probe can sweep it and the ruler can hold it.
## B "side-on" - today's follow lens (FreeRing._lens: square to the pair, both men in the frame, no drag).
## The mode the room opens on is his last choice (user://practice_room.cfg [room] camera); A the first time.
## "side" is a FIXED lens square to the pair, for a film (nothing moves but the men), placed again only when side_cut() is
## called. drive(ring, delta) -> true when this lens placed the camera.

const FreeFeet := preload("res://scripts/freeplay/FreeFeet.gd")

const MODES := ["A", "B"]
const CHEST := "spine_04|Spine2|spine_05"   # the fight's own chest bone (FreeTarget reads the same one)
## A: the shoulder lens, as shipped. ROUND 2 (S615b) moved the LENS IN, off the pair's line, after the owner's
## "CAMERA A HIDES THE OPPONENT": 1.9 m behind / aimed between the chests kept the lens almost on the line of sight, so
## his own back and legs covered the man he was fighting in 946 of 1800 frames (47% clear, tests/practice2_test.gd OCCLUSION).
## Swept by scripts/freeplay/Practice2Aim.gd over the test's own script (side 0.9-1.3 x back 0.7-2.1 x aim 0-1): the
## separation between the two men on screen comes from standing CLOSE to him and off his line - at 0.90 m behind and 1.15 m
## out the opponent is clear in 100% of frames with his own fighter at 0.31 of the picture and the man he faces at 0.57.
const BACK_M := 0.9           # behind his fighter (round 1: 1.9, which put the lens nearly on the pair's line)
const SIDE_M := 1.15          # to the side of his rear hand (round 1: 0.55)
const UP_M := 1.55            # and this high (round 1: 1.55)
const FOV_A := 55.0
const AIM_MIX := 0.3          # 0 = between the two men's chests, 1 = the man he faces
const AIM_UP_M := 0.05        # and this far above that aim point
const EASE_S := 0.30          # the lens eases after the pair (no snap)
const SWING_MAX_DPS := 120.0  # never a swing quicker than this
const NUDGE_MAX_DEG := 25.0   # what the mouse / right stick may nudge it by
const NUDGE_PER_PX := 0.10    # degrees a pixel of mouse travel
const NUDGE_STICK_DPS := 70.0 # degrees a second at full right stick
const SETTLE_S := 1.2         # and how long a nudge takes to settle back
const IN_M := 2.55            # the lens never leaves the ropes (2.75)
const CLEAR_M := 0.5          # and never comes this near a man
## the old fixed side lens (PRACTICE1's films)
const SIDE_DIST := 2.6
const SIDE_UP := 1.2
const SIDE_LOOK_Y := 0.92
const SIDE_FOV := 50.0
const TURN_PER_PX := 0.006
const LIFT_PER_PX := 0.004
const LIFT_MAX := Vector2(-0.6, 1.6)
const NEAR_CUT_M := 1.7       # a man this near the fixed side lens: it cuts to a new place

var mode := "A"
var nudge := 0.0              # deg the lens is nudged round his fighter; it settles back to 0
var turn := 0.0               # the OLD follow-lens drag turn (CAMPAD1): retired from the room's keys, still read by B
var lift := 0.0
var back_m := BACK_M          # the shipped geometry (a probe may sweep these on its own lens)
var side_m := SIDE_M
var up_m := UP_M
var fov_a := FOV_A
var aim_mix := AIM_MIX
var aim_up_m := AIM_UP_M
var _pos := Vector3.INF
var _look := Vector3.ZERO
var _dir := Vector3.ZERO      # the aim last frame (the swing cap reads it)
var _side_pos := Vector3.INF
var _side_look := Vector3.ZERO
var settings_path := "user://practice_room.cfg"


## The lens he used last (the room's own settings file, and the only thing in it). "A" the first time.
func load_choice() -> void:
	var cf := ConfigFile.new()
	if cf.load(settings_path) == OK:
		var m := str(cf.get_value("room", "camera", "A")).to_upper()
		if MODES.has(m):
			mode = m


func save_choice() -> void:
	var cf := ConfigFile.new()
	cf.load(settings_path)
	cf.set_value("room", "camera", mode)
	cf.save(settings_path)


## The fixed side lens is placed again on the next frame.
func side_cut() -> void:
	_side_pos = Vector3.INF


func _place_side(a: Vector3, b: Vector3) -> void:
	var mid := (a + b) * 0.5
	var line := Vector3(b.x - a.x, 0.0, b.z - a.z).normalized()
	var side := Vector3(-line.z, 0.0, line.x)
	# of the two sides, the one whose lens (kept inside the ropes) stands farthest from the nearer man
	var best := Vector3.ZERO
	var room := -1.0
	for s in [1.0, -1.0]:
		var p: Vector3 = mid + side * float(s) * SIDE_DIST
		p = Vector3(clampf(p.x, -IN_M, IN_M), SIDE_UP, clampf(p.z, -IN_M, IN_M))
		var gap := minf(Vector2(p.x - a.x, p.z - a.z).length(), Vector2(p.x - b.x, p.z - b.z).length())
		if gap > room:
			room = gap
			best = p
	_side_pos = best
	_side_look = Vector3(mid.x, SIDE_LOOK_Y, mid.z)


## The OLD follow-lens drag (CAMPAD1's right mouse button): retired from the room's keys - kept because tests/campad1_test.gd
## turns its lens with it (B reads lens.turn).
func orbit(dx: float, dy: float) -> void:
	turn = wrapf(turn - dx * TURN_PER_PX, -PI, PI)
	lift = clampf(lift + dy * LIFT_PER_PX, LIFT_MAX.x, LIFT_MAX.y)


## The mouse (degrees of nudge) and the right stick (a fraction a second): both nudge A, and A settles back by itself.
func nudge_by(deg: float) -> void:
	nudge = clampf(nudge + deg, -NUDGE_MAX_DEG, NUDGE_MAX_DEG)


func stick(x: float, _y: float, delta: float) -> void:
	if absf(x) > 0.2:
		nudge_by(x * NUDGE_STICK_DPS * delta)


## A <-> B (V). "side" (a film's fixed lens) is only set by name, never by the key.
func toggle() -> String:
	mode = MODES[(MODES.find(mode) + 1) % MODES.size()] if MODES.has(mode) else MODES[0]
	return mode


func drive(ring: Node3D, delta: float) -> bool:
	var cam: Camera3D = ring.get("camera")
	if cam == null:
		return false
	var a: Vector3 = _place(ring, 0)
	var b: Vector3 = _place(ring, 1)
	if mode == "side":
		# held still until a man walks within NEAR_CUT_M of it: then one cut to a new fixed place
		if _side_pos != Vector3.INF and minf(Vector2(_side_pos.x - a.x, _side_pos.z - a.z).length(), Vector2(_side_pos.x - b.x, _side_pos.z - b.z).length()) < NEAR_CUT_M:
			_side_pos = Vector3.INF
		if _side_pos == Vector3.INF:
			_place_side(a, b)
		cam.call("film", _side_pos, _side_look, SIDE_FOV, 0.0)
		return true
	if mode != "A":
		return false
	# the nudge settles back behind him (SETTLE_S, eased)
	nudge = 0.0 if delta <= 0.0 else lerpf(nudge, 0.0, 1.0 - exp(-delta / (SETTLE_S * 0.33)))
	var line := Vector3(b.x - a.x, 0.0, b.z - a.z)
	line = line.normalized() if line.length() > 0.05 else Vector3(0.0, 0.0, 1.0)
	var right := Vector3(-line.z, 0.0, line.x)   # his right: the rear hand's side
	var want := a - line * back_m + right * side_m + Vector3.UP * up_m
	want = a + (want - a).rotated(Vector3.UP, deg_to_rad(nudge))
	# aimed at the MAN HE FACES (round 2): between the chests at aim_mix 0, his chest at 1, lifted by aim_up_m - so his own
	# body stands low and to the side of the picture instead of in front of the man he is punching
	var chest := (_chest(ring, 0) + _chest(ring, 1)) * 0.5
	var look := a + (chest.lerp(_chest(ring, 1), aim_mix) + Vector3.UP * aim_up_m - a).rotated(Vector3.UP, deg_to_rad(nudge))
	if _pos == Vector3.INF:
		_pos = want
		_look = look
	else:
		var k := 1.0 if delta <= 0.0 else 1.0 - exp(-delta / EASE_S)
		_pos = _pos.lerp(want, k)
		_look = _look.lerp(look, k)
	_pos = _clear(_pos, a, b)
	var fit := keep_in(_pos, _look, fov_a, [_spot(ring, 1, HEAD), _spot(ring, 1, FEET), _spot(ring, 0, HEAD), _spot(ring, 0, HIPS)], shape(cam))
	var fov: float = fit[1]
	var dir: Vector3 = fit[0] - _pos
	dir = dir.normalized() if dir.length() > 0.01 else Vector3.FORWARD
	if _dir != Vector3.ZERO:      # never a swing quicker than SWING_MAX_DPS
		var ang := _dir.angle_to(dir)
		var cap := deg_to_rad(SWING_MAX_DPS) * maxf(delta, 0.0001)
		if ang > cap:
			dir = _dir.slerp(dir, cap / ang).normalized()
	_dir = dir
	cam.call("film", _pos, _pos + dir * 2.0, fov, 0.0)
	if bool(ring.get("with_picture")):
		cam.call("clear_view", ring.get("_ring_side"), a, b, delta)
	return true


## PRACTICE3 (S626): THE ROPES PIN THE LENS, THE MEN DO NOT STOP THERE. He walks at 0.9 m a second now and backs into the ropes
## inside two seconds: the lens, held inside them, went on aiming where it would have aimed from further back and lost him
## (150 of 1800 frames on A, 138 on B). It turns by just what is missing to have every point in the picture, and widens
## when they are further apart than the picture is. [look, fov]. Nothing changes while all of them are inside.
const HEAD := "Head"
const HIPS := "Hips|pelvis"
const FEET := "LeftToes|ball_l"
const KEEP_IN_DEG := 4.0
const KEEP_FOV_MAX := 84.0


static func keep_in(pos: Vector3, look: Vector3, fov: float, pts: Array, aspect := 16.0 / 9.0) -> Array:
	var to := look - pos
	var yaw := atan2(to.x, to.z)
	var pitch := atan2(to.y, Vector2(to.x, to.z).length())
	for _pass in 2:
		var hv := deg_to_rad(fov * 0.5 - KEEP_IN_DEG)
		var hh := atan(tan(deg_to_rad(fov * 0.5)) * aspect) - deg_to_rad(KEEP_IN_DEG)
		var y := Vector2(INF, -INF)
		var v := Vector2(INF, -INF)
		for p in pts:
			var d: Vector3 = p - pos
			var a := angle_difference(yaw, atan2(d.x, d.z))
			# the height is read along the lens (a point off to the side stands higher in a flat picture)
			var e := atan2(d.y, maxf(0.05, Vector2(d.x, d.z).length() * cos(a))) - pitch
			y = Vector2(minf(y.x, a), maxf(y.y, a))
			v = Vector2(minf(v.x, e), maxf(v.y, e))
		var need := maxf(atan(tan((y.y - y.x) * 0.5) / aspect), (v.y - v.x) * 0.5)
		fov = clampf(rad_to_deg(need) * 2.0 + 2.0 * KEEP_IN_DEG, fov, KEEP_FOV_MAX) if need > hv or (y.y - y.x) * 0.5 > hh else fov
		hv = deg_to_rad(fov * 0.5 - KEEP_IN_DEG)
		hh = atan(tan(deg_to_rad(fov * 0.5)) * aspect) - deg_to_rad(KEEP_IN_DEG)
		yaw += _shift(y, hh)
		pitch += _shift(v, hv)
	return [pos + Vector3(sin(yaw) * cos(pitch), sin(pitch), cos(yaw) * cos(pitch)) * maxf(0.5, to.length()), fov]


## Width over height of the picture the lens fills.
static func shape(cam: Camera3D) -> float:
	var s := cam.get_viewport().get_visible_rect().size
	return s.x / maxf(1.0, s.y)


## The least turn that brings lo..hi inside -half..half (their middle when they are wider than it).
static func _shift(r: Vector2, half: float) -> float:
	if r.y - r.x > 2.0 * half:
		return (r.x + r.y) * 0.5
	return r.y - half if r.y > half else (r.x + half if r.x < -half else 0.0)


func _spot(ring: Node3D, i: int, names: String) -> Vector3:
	if ring.boxers.size() <= i:
		return _place(ring, i) + Vector3.UP * (1.7 if names == HEAD else 0.9 if names == HIPS else 0.1)
	var skel: Skeleton3D = ring.boxers[i]["skel"]
	var id := FreeFeet.bone(skel, names)
	return skel.global_transform * skel.get_bone_global_pose(id).origin if id >= 0 else _place(ring, i)


## Where a man stands: boxer j, or - free play has one boxer and a bag - what he is working on.
func _place(ring: Node3D, j: int) -> Vector3:
	if ring.boxers.size() > j:
		return (ring.boxers[j]["node"] as Node3D).global_position
	if ring.get("bag") != null:
		return (ring.get("bag") as Node3D).global_position
	return ring.call("_mark_at") if ring.has_method("_mark_at") else ring.global_position


## The chest of boxer i (the fight's own chest bone), else a point at chest height off his place.
func _chest(ring: Node3D, i: int) -> Vector3:
	if ring.boxers.size() <= i:
		return _place(ring, i) + Vector3.UP * 1.35
	var bx: Dictionary = ring.boxers[i]
	var skel: Skeleton3D = bx["skel"]
	var id := FreeFeet.bone(skel, CHEST)
	var node: Node3D = bx["node"]
	if id < 0:
		return node.global_position + Vector3.UP * 1.35
	return skel.global_transform * skel.get_bone_global_pose(id).origin


## The lens stays inside the ropes and never comes nearer a man than CLEAR_M (pushed away along the line, flat).
func _clear(p: Vector3, a: Vector3, b: Vector3) -> Vector3:
	var out := Vector3(clampf(p.x, -IN_M, IN_M), p.y, clampf(p.z, -IN_M, IN_M))
	for m in [a, b]:
		var flat := Vector2(out.x - m.x, out.z - m.z)
		if flat.length() < CLEAR_M:
			var way := flat.normalized() if flat.length() > 0.01 else Vector2(0.0, -1.0)
			out.x = clampf(m.x + way.x * CLEAR_M, -IN_M, IN_M)
			out.z = clampf(m.z + way.y * CLEAR_M, -IN_M, IN_M)
	return out
