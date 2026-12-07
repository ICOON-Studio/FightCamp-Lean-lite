extends RefCounted
## PRACTICE1 (S604): the practice room's lenses. "follow" = FREE PLAY's lens (square to the line between the two, easing
## after them), turned round the pair by the mouse (right button held) or the right stick, and lifted / lowered; the
## turn and lift stay where he leaves them, as an action game's camera does. "ring" = the game's own broadcast lens (RingCamera.broadcast: the fight's shots and cuts) on the two
## men. "side" = a FIXED lens square to the pair (the films: nothing moves but the men), placed again only when side_cut()
## is called (a cut between the film's parts), so the men never hide each other for long.
##   drive(ring, delta) -> true when this lens placed the camera (FreeRing's follow lens does the rest)

const MODES := ["follow", "ring"]
const TURN_PER_PX := 0.006
const LIFT_PER_PX := 0.004
const STICK_RPS := 2.2
const LIFT_MAX := Vector2(-0.6, 1.6)
const SIDE_DIST := 2.6
const SIDE_UP := 1.2
const SIDE_LOOK_Y := 0.92
const SIDE_FOV := 50.0
const IN_M := 2.55            # the lens stays inside the ropes (2.75)
const NEAR_CUT_M := 1.7       # a man this near the fixed side lens: it cuts to a new place

var mode := "follow"
var turn := 0.0      # rad round the pair, + = counter-clockwise seen from above
var lift := 0.0      # m up (+) or down (-) from the follow lens's height
var _side_pos := Vector3.INF
var _side_look := Vector3.ZERO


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


func orbit(dx: float, dy: float) -> void:
	turn = wrapf(turn - dx * TURN_PER_PX, -PI, PI)
	lift = clampf(lift + dy * LIFT_PER_PX, LIFT_MAX.x, LIFT_MAX.y)


func stick(x: float, y: float, delta: float) -> void:
	if absf(x) > 0.2 or absf(y) > 0.2:
		orbit(x * STICK_RPS * delta / TURN_PER_PX, y * STICK_RPS * 0.5 * delta / LIFT_PER_PX)


## follow <-> ring (V); the film asks for "side" by name.
func toggle() -> String:
	mode = MODES[(MODES.find(mode) + 1) % MODES.size()]
	return mode


func drive(ring: Node3D, delta: float) -> bool:
	var cam: Camera3D = ring.get("camera")
	if cam == null:
		return false
	if mode == "side":
		var near: Vector3 = (ring.boxers[0]["node"] as Node3D).global_position
		var far: Vector3 = (ring.boxers[1]["node"] as Node3D).global_position if ring.boxers.size() > 1 else ring.call("_mark_at")
		# held still until a man walks within NEAR_CUT_M of it: then one cut to a new fixed place
		if _side_pos != Vector3.INF and minf(Vector2(_side_pos.x - near.x, _side_pos.z - near.z).length(), Vector2(_side_pos.x - far.x, _side_pos.z - far.z).length()) < NEAR_CUT_M:
			_side_pos = Vector3.INF
		if _side_pos == Vector3.INF:
			_place_side(near, far)
		cam.call("film", _side_pos, _side_look, SIDE_FOV, 0.0)
		return true
	if mode == "ring" and ring.get("dummy") != null:
		var a: Vector3 = (ring.boxers[0]["node"] as Node3D).global_position
		var b: Vector3 = (ring.boxers[1]["node"] as Node3D).global_position
		cam.call("broadcast", a, b, false, delta)
		if bool(ring.get("with_picture")):
			cam.call("clear_view", ring.get("_ring_side"), a, b, delta)
		return true
	return false
