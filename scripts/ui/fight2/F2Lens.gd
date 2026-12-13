extends RefCounted
## F2LAYOUT2 (S622): THE CAMERA of the new fight. The cage is the whole screen and every panel stands on an edge, so the lens has one job:
## both men WHOLE and as large as fits in the clear part of the picture (web/scene.mjs CLEAR), in every place, all the way down to the
## mat and up again. It stands where his camera pick stands (side-on, low: PC3DCam on the feet, PC3DGround's "B" on the mat).
## EXEMOTION1 (S624, the owner on the .exe: "the camera shakes sometimes and it looks terrible"; measured on film: the picture turned back
## on itself 121 times a minute and moved up to 140 px in one picture). It fitted both men's BONES every frame, so every long arm pushed
## the picture and it came back. Now it follows where the men ARE (the middle between them, let run a little before the lens goes after
## it), on the feet at ONE size, and everything it does is eased at both ends (a damped spring: it cannot jump and cannot swing back).
## No nudge on a hit. It bends no pose (METHOD FIGHTPLAYER2).
##   frame(delta) after PC3D has placed its own lens / ground() a takedown starts / rise(line) / risen()

const RopeFade := preload("res://scripts/fight3d/RopeFade.gd")
const DB := preload("res://scripts/grapple/GrappleMapDB.gd")
const MID := Vector2(960, 540)
const CLEAR := Rect2(470, 108, 980, 684)   # the page's, 10 to 15 px in from its edge; its top goes down with the panels over it (roof)
const ROOF_GAP := 14.0
const MOST := {"feet": 345.0, "mat": 560.0}   # px a metre at most: the men stand about 620 tall; nearer on the mat
const STAND := {"back": 5.07, "up": 0.95, "yaw": 12.0}   # PC3DCam's place (his pick, Q-458)
const SIDE_ON_DEG := Vector2(8.0, 42.0)   # the ground lens starts to turn this far off side-on, and stops this near it
const TURN_DPS := 50.0
const EYE_S := 0.45          # seconds to get there: where it stands, what it looks at, how near
const AIM_S := 0.40
const ZOOM_S := 0.55
const LATE := 0.45           # ... that much of it when a man would leave the clear part by LATE_PX
const LATE_PX := Vector2(30.0, 200.0)
const LEASH_M := 0.12        # the men sway and step this far before the lens goes after them
const LEASH_DEG := 7.0       # ... and turn this far
const NEED_S := 1.1          # the room they needed at most in the last second is the room they get (an arm out and back moves nothing)
const FEET_SPARE := 0.86     # on the feet a long arm or a high kick may leave the clear part by this much: the size stays
const LOOK_FEET := 0.98      # on the feet it looks at their belts, always
const ZOOM_LEASH := 0.04
const JUMP_M := 2.5          # the lens cuts rather than flies this far (a new round, the other side of the men)
## the flesh round a bone (m): his box on the screen goes round the man, not round his skeleton
const FLESH := {"Head": 0.11, "Chest": 0.16, "Hips": 0.16, "LeftHand": 0.12, "RightHand": 0.12, "LeftLowerArm": 0.08, "RightLowerArm": 0.08, "LeftUpperArm": 0.1,
	"RightUpperArm": 0.1, "LeftLowerLeg": 0.08, "RightLowerLeg": 0.08, "LeftFoot": 0.09, "RightFoot": 0.09, "LeftToes": 0.1, "RightToes": 0.1}
const ENDS := ["Head", "LeftHand", "RightHand", "LeftFoot", "RightFoot"]   # what of a man the fence must not stand before
const NEAR_M := 1.2          # the cage this much nearer the lens than the men is out of the picture
const WIRE_M := 0.6
const CROWN := [0.15, 0.1]   # the head's bone is at the base of the skull: the crown is this far on from the neck

static var HEAD: int = DB.joint("Head")

var pc = null               # PC3D
var roof := 94.0            # where the panels over the men end (F2Ring.roof): lower while the Lock has its row
var _drawn := [{}, {}]      # each man's bones as last drawn
var _listens := false
var _at: Variant = null     # the lens: where it stands, what it looks at, how near (px a metre, one metre off), where the panels end
var _look := Vector3.ZERO
var _f := 0.0
var _top := 0.0
var _v := {"at": Vector3.ZERO, "look": Vector3.ZERO, "f": 0.0, "top": 0.0}   # ... and how fast each goes
var _fwd := Vector3.FORWARD
var _anchor := Vector3.ZERO  # the middle it follows, on its leash
var _ax := Vector3.ZERO      # the men's line on the feet, on its leash
var _need: Array = []        # [seconds ago, px a metre that shows both men whole]
var _side := Vector3.ZERO    # on the ground: which way it stands from the men (flat); zero = not placed yet
var _turning := false
var _rise: Variant = null    # a stand-up on: the side it is seen from


## read when the skeleton is done with the frame: every layer that bends it has run
func _listen() -> void:
	_listens = true
	for i in 2:
		var sk: Skeleton3D = pc.stage.boxers[i]["skel"]
		var ids := {}
		for b in FLESH.keys() + ["Neck"]:
			if sk.find_bone(b) >= 0:
				ids[b] = sk.find_bone(b)
		sk.skeleton_updated.connect(func() -> void:
			for b in ids:
				_drawn[i][b] = sk.global_transform * sk.get_bone_global_pose(ids[b]).origin)


## both men: [place, flesh], ...
func points() -> Array:
	var out: Array = []
	for d in _drawn:
		for b in d:
			if FLESH.has(b):
				out.append([d[b], FLESH[b]])
		if d.has("Head") and d.has("Neck"):
			out.append([d.Head + (d.Head - d.Neck).normalized() * float(CROWN[0]), CROWN[1]])
	return out


func frame(delta: float) -> void:
	var cam: Camera3D = pc.stage.camera
	if cam == null:
		return
	if not _listens:
		_listen()
	var pts := points()
	if pts.is_empty():
		return
	var down: bool = pc.ground.active
	if down and (pc.ground._pair() as Dictionary).is_empty():
		return
	cam.h_offset = 0.0   # the boxing lens' nudge on a power shot (RingCamera.nudge): not here
	cam.v_offset = 0.0
	var up := smoothstep(0.85, 1.45, _tall()) if down else 1.0   # how far they are from lying to standing
	var mid := _middle(down)
	_anchor = mid if _at == null or _flat(_anchor).distance_to(_flat(mid)) > JUMP_M else _leash(_anchor, mid, LEASH_M)
	var want := _ground_eye(delta, cam, up) if down else _feet_eye(cam)
	var cut: bool = _at == null or (_at as Vector3).distance_to(want) > JUMP_M
	var clear := Rect2(CLEAR.position.x, roof + ROOF_GAP, CLEAR.size.x, CLEAR.end.y - roof - ROOF_GAP)
	var look := Vector3(_anchor.x, lerpf(_belt(pts), LOOK_FEET, up), _anchor.z)
	var f := _near(pts, want, look, clear, up, delta, cut)
	if cut:
		_at = want
		_look = look
		_f = f
		_top = clear.position.y
		for k in _v:
			_v[k] = Vector3.ZERO if k in ["at", "look"] else 0.0
	elif delta > 0.0:
		var box := _px(seen(pts, _at, _fwd), _f)
		var out := maxf(maxf(clear.position.x - box.position.x, box.end.x - clear.end.x), maxf(clear.position.y - box.position.y, box.end.y - clear.end.y))
		var k := lerpf(1.0, LATE, smoothstep(LATE_PX.x, LATE_PX.y, out))
		_go("_at", "at", want, EYE_S * k, delta)
		_go("_look", "look", look, AIM_S * k, delta)
		_go("_f", "f", f, ZOOM_S * k, delta)
		_go("_top", "top", clear.position.y, EYE_S, delta)
	var eye: Vector3 = _at
	_fwd = _toward(eye, _look, Vector2(clear.get_center().x, (_top + clear.end.y) * 0.5), _f)
	cam.call("_place_lens", eye, eye + _fwd * eye.distance_to(_look))
	cam.fov = rad_to_deg(atan(MID.y / _f)) * 2.0
	_fence(eye, _look, 0.0 if cut else delta * 8.0)


## one step of a critically damped spring (it arrives without passing)
func _go(what: String, k: String, to: Variant, s: float, dt: float) -> void:
	var w := 2.0 / maxf(s, 0.01)
	var x := w * dt
	var e := 1.0 / (1.0 + x + 0.48 * x * x + 0.235 * x * x * x)
	var off: Variant = get(what) - to
	var h: Variant = (_v[k] + off * w) * dt
	_v[k] = (_v[k] - h * w) * e
	set(what, to + (off + h) * e)


static func _flat(v: Vector3) -> Vector3:
	return Vector3(v.x, 0.0, v.z)


static func _leash(at: Vector3, to: Vector3, m: float) -> Vector3:
	var d := _flat(to - at)
	return _flat(at) + d.normalized() * maxf(0.0, d.length() - m)


## the middle between the men: where they stand on the feet (not their reach), where their hips are on the mat
func _middle(down: bool) -> Vector3:
	if down:
		return _flat((pc.ground._pair() as Dictionary).mid)
	var m := Vector3.ZERO
	for i in 2:
		m += _flat(_drawn[i].Hips) if pc._down(i) and (_drawn[i] as Dictionary).has("Hips") else _flat((pc.stage.boxers[i]["node"] as Node3D).global_position)
	return m * 0.5


## half way up the two of them as they lie
static func _belt(pts: Array) -> float:
	var hi := 0.0
	for p in pts:
		hi = maxf(hi, (p[0] as Vector3).y + float(p[1]))
	return clampf(hi * 0.5, 0.3, LOOK_FEET)


## how near: the nearest that shows them whole about `look`, by what they needed most in the last second
func _near(pts: Array, eye: Vector3, look: Vector3, clear: Rect2, up: float, delta: float, cut: bool) -> float:
	var far := eye.distance_to(look)
	var most := lerpf(MOST.mat, MOST.feet, up) * far
	var r := seen(pts, eye, (look - eye).normalized())
	var half := Vector2(maxf(-r.position.x, r.end.x), maxf(-r.position.y, r.end.y))
	var fits := minf(clear.size.x * 0.5 / half.x, clear.size.y * 0.5 / half.y) / lerpf(1.0, FEET_SPARE, up)
	if cut:
		_need = []
	for n in _need:
		n[0] += delta
	_need = _need.filter(func(n): return n[0] < NEED_S)
	_need.append([0.0, fits])
	for n in _need:
		fits = minf(fits, n[1])
	var f := minf(most, fits)
	return f if cut or absf(f / _f - 1.0) > ZOOM_LEASH or is_equal_approx(f, most) else _f


## which way to look so that `look` stands at `at` (px) on the screen
static func _toward(eye: Vector3, look: Vector3, at: Vector2, f: float) -> Vector3:
	var fwd := (look - eye).normalized()
	var off := (at - MID) / f
	for i in 3:
		var v: Vector3 = (look - eye) * Basis.looking_at(fwd, Vector3.UP)
		var c := Vector2(v.x, -v.y) / maxf(0.3, -v.z) - off
		fwd = (Basis.looking_at(fwd, Vector3.UP) * Vector3(c.x, -c.y, -1.0)).normalized()
	return fwd


## the near fence goes as far as the picture is wide (its edge stood across the mat beside the men: the cage is the whole screen now), and
## wherever it stands before a head, a hand or a foot (a man knocked down by the wire had its pad across his face). RopeFade's own rules
## and alphas; the stage and PC3D fade it for the two men's places only, before this, and pull each side back: this one steps faster
func _fence(eye: Vector3, mid: Vector3, step: float) -> void:
	var half := maxf(MID.x / _f * eye.distance_to(mid) - RopeFade.CAGE_HALF_M, 0.5)
	var ax := _fwd.cross(Vector3.UP).normalized()
	var pairs: Array = [[mid - ax * half, mid + ax * half]]
	for d in _drawn:
		for b in ENDS:
			if d.has(b):
				pairs.append([d[b], d[b]])
	var cam := Vector2(eye.x, eye.z)
	var to := Vector2(eye.x - mid.x, eye.z - mid.z).normalized()
	var sides := {}
	for n in pc.stage._ring_side:
		var node := n as MeshInstance3D
		var at := Vector2(node.global_position.x, node.global_position.z)
		var hide: bool = (at - Vector2(mid.x, mid.z)).dot(to) > NEAR_M   # a post or a side on the lens's side of the men
		if hide:
			pass
		elif node.has_meta("cage"):
			var id: Variant = node.get_meta("cage")
			if not sides.has(id):
				sides[id] = pairs.any(func(p): return RopeFade._cage_between(cam, node, p[0], p[1]))
			hide = sides[id]
		elif node.has_meta("cage_post"):
			hide = pairs.any(func(p): return RopeFade._cage_post_between(cam, at, p[0], p[1]))
		if not (node.has_meta("cage") or node.has_meta("cage_post")):
			continue
		hide = hide or _at_the_wire(cam, node, at)
		RopeFade._fade(node, RopeFade.CAGE_SEE_ALPHA if hide else 1.0, step)


## a man fallen against the wire (his head may lie past it): a near side or post right by him stands before him
func _at_the_wire(cam: Vector2, node: Node3D, at: Vector2) -> bool:
	var a := at
	var b := at
	if node.has_meta("cage"):
		var host := node.get_parent() as Node3D
		var p0: Vector3 = host.global_transform * (node.get_meta("cage_a") as Vector3)
		var p1: Vector3 = host.global_transform * (node.get_meta("cage_b") as Vector3)
		a = Vector2(p0.x, p0.z)
		b = Vector2(p1.x, p1.z)
		var out := (a + b) * 0.5 - Vector2(host.global_position.x, host.global_position.z)
		if (cam - (a + b) * 0.5).dot(out) <= 0.0:
			return false   # the lens stands inside this side: it is behind them
	for d in _drawn:
		for k in ENDS:
			if d.has(k):
				var p := Vector2(d[k].x, d[k].z)
				var c := Geometry2D.get_closest_point_to_segment(p, a, b)
				if c.distance_to(p) < WIRE_M and (node.has_meta("cage") or (cam - p).dot(c - p) > 0.0):
					return true
	return false


# ---- what a lens sees --------------------------------------------------------------------------------------------------
## the box round both men as a lens at `eye` looking along `fwd` sees it, one metre off (x right, y down)
static func seen(pts: Array, eye: Vector3, fwd: Vector3) -> Rect2:
	var b := Basis.looking_at(fwd, Vector3.UP)
	var lo := Vector2(INF, INF)
	var hi := -lo
	for p in pts:
		var v: Vector3 = ((p[0] as Vector3) - eye) * b
		var z := maxf(0.3, -v.z)
		var c := Vector2(v.x, -v.y) / z
		var r := Vector2.ONE * float(p[1]) / z
		lo = lo.min(c - r)
		hi = hi.max(c + r)
	return Rect2(lo, hi - lo)


static func _px(r: Rect2, f: float) -> Rect2:
	return Rect2(MID + r.position * f, r.size * f)


# ---- where it stands ---------------------------------------------------------------------------------------------------
func _tall() -> float:
	var y := 0.0
	for gp in pc.ground.poses:
		y = maxf(y, (gp.joints as PackedVector3Array)[HEAD].y)
	return y


## on the feet: side-on, a little toward your man's back, on the side it is on already (you left, him right)
func _feet_eye(cam: Camera3D) -> Vector3:
	_side = Vector3.ZERO
	var a: Vector3 = (pc.stage.boxers[0]["node"] as Node3D).global_position
	var b: Vector3 = (pc.stage.boxers[1]["node"] as Node3D).global_position
	var now := _flat(b - a)
	now = now.normalized() if now.length() > 0.05 else Vector3.RIGHT
	var off := _ax.signed_angle_to(now, Vector3.UP) if _ax != Vector3.ZERO else INF
	if _at == null or absf(off) > PI * 0.5:
		_ax = now
	elif absf(off) > deg_to_rad(LEASH_DEG):
		_ax = _ax.rotated(Vector3.UP, off - signf(off) * deg_to_rad(LEASH_DEG))
	var side := Vector3.UP.cross(_ax)
	var was: Vector3 = _at if _at != null else cam.global_position
	if side.dot(_flat(was - _anchor)) < 0.0:
		side = -side
	var yaw := deg_to_rad(STAND.yaw)
	return Vector3(_anchor.x, STAND.up, _anchor.z) + (side * cos(yaw) - _ax * sin(yaw)) * float(STAND.back)


## a takedown starts: the lens goes down with them from the side it is on
func ground() -> void:
	_side = Vector3.ZERO


## his ground camera (PC3DGround's "B low side-on"), walked ROUND the men: it stays while they are near enough side-on and turns at
## TURN_DPS (PC3DGround's own goes straight to its next place: it flew through them on a pass and on a sweep). FIGHT2PORT3C
func _ground_eye(delta: float, cam: Camera3D, up: float) -> Vector3:
	var p: Dictionary = pc.ground._pair()
	_ax = Vector3.ZERO
	if _rise != null:
		return Vector3(_anchor.x, STAND.up, _anchor.z) + (_rise as Vector3) * float(STAND.back)
	var side: Vector3 = Vector3.UP.cross(p.ax).normalized()
	if _side == Vector3.ZERO:
		_side = _flat((_at if _at != null else cam.global_position) - _anchor).normalized()
	if side.dot(_side) < 0.0:
		side = -side
	var turn := _side.signed_angle_to(side, Vector3.UP)
	_turning = absf(turn) > deg_to_rad(SIDE_ON_DEG.y if not _turning else SIDE_ON_DEG.x)
	if _turning:
		_side = _side.rotated(Vector3.UP, clampf(turn, -deg_to_rad(TURN_DPS) * delta, deg_to_rad(TURN_DPS) * delta)).normalized()
	var spec: Dictionary = pc.ground.CAMS[pc.ground.cam_mode]   # the taller they stand the further back
	return _flat(_anchor) + _side * lerpf(float(spec.back), 4.3, up) + Vector3.UP * lerpf(float(spec.up), 1.3, up)


## back to the feet, seen from the side on which your man will stand on the left, as he does on the feet: the same side = the lens draws
## back with them, the other = a cut. `line` = from him to the other man when they stand
func rise(line: Vector3) -> void:
	line.y = 0.0
	if line.length() >= 0.05:
		_rise = line.normalized().cross(Vector3.UP)


func risen() -> void:
	_rise = null

