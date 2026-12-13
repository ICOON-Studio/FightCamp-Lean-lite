extends RefCounted
## F2LAYOUT2 (S622): THE CAMERA of the new fight. The cage is the whole screen and every panel stands on an edge, so the lens has one job:
## both men WHOLE and as large as fits in the clear part of the picture (web/scene.mjs CLEAR), in every place, all the way down to the
## mat and up again. It reads both men's bones as they are drawn, stands where his camera pick stands (side-on, low: PC3DCam on the
## feet, PC3DGround's "B" on the mat), and turns and zooms until the two of them fill the clear part. Quick when a man would leave it,
## slow when there is room to come nearer, still while they only sway. It bends no pose (METHOD FIGHTPLAYER2).
##   frame(delta) after PC3D has placed its own lens / ground() a takedown starts / rise(line) / risen()

const RopeFade := preload("res://scripts/fight3d/RopeFade.gd")
const DB := preload("res://scripts/grapple/GrappleMapDB.gd")
const MID := Vector2(960, 540)
const CLEAR := Rect2(470, 108, 980, 684)   # the page's, 10 to 15 px in from its edge; its top goes down with the panels over it (roof)
const ROOF_GAP := 14.0
const MOST := {"feet": 345.0, "mat": 560.0}   # px a metre at most: the men stand about 620 tall; nearer on the mat
const STAND := {"back": 5.07, "up": 0.95, "yaw": 12.0}   # PC3DCam's place (his pick, Q-458)
const SIDE_ON_DEG := Vector2(8.0, 42.0)   # the ground lens starts to turn this far off side-on, and stops this near it
const TURN_DPS := 75.0
const EYE_S := 0.3
const AIM_S := 0.4
const FAST_S := 0.07       # a man would leave the clear part
const HOLD_PX := 14.0      # they sway: the picture holds still inside this
const HOLD_ZOOM := 0.04
const HARD_PX := 4.0       # a man is never let further out of the clear part than this
const JUMP_M := 2.5        # the lens cuts rather than flies this far (a new round, the other side of the men)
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
var _top := 0.0             # ... eased
var _drawn := [{}, {}]      # each man's bones as last drawn
var _listens := false
var _at: Variant = null     # the lens: where, which way, how near (px a metre, one metre off)
var _fwd := Vector3.FORWARD
var _f := 0.0
var _side := Vector3.ZERO   # on the ground: which way it stands from the men (flat); zero = not placed yet
var _turning := false
var _stand: Array = []      # ... its middle, distance, height, eased
var _rise: Variant = null   # a stand-up on: the side it is seen from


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
	var up := smoothstep(0.85, 1.45, _tall()) if down else 1.0   # how far they are from lying to standing
	var want := _ground_eye(delta, cam, up) if down else _feet_eye(cam)
	var cut: bool = _at == null or (_at as Vector3).distance_to(want) > JUMP_M
	_at = want if cut else (_at as Vector3).lerp(want, 1.0 - exp(-delta / EYE_S))
	var eye: Vector3 = _at
	_top = roof + ROOF_GAP if cut else lerpf(_top, roof + ROOF_GAP, 1.0 - exp(-delta / FAST_S))
	var clear := Rect2(CLEAR.position.x, _top, CLEAR.size.x, CLEAR.end.y - _top)
	var mid := Vector3.ZERO
	for p in pts:
		mid += p[0]
	mid /= pts.size()
	if cut:
		_fwd = (mid - eye).normalized()
	var shot := aim(pts, eye, _fwd, clear, lerpf(MOST.mat, MOST.feet, up) * eye.distance_to(mid))
	if cut:
		_fwd = shot.fwd
		_f = shot.f
	else:
		var out := not clear.grow(8.0).encloses(_px(seen(pts, eye, _fwd), _f))
		if out or _fwd.angle_to(shot.fwd) * _f > HOLD_PX or absf(float(shot.f) / _f - 1.0) > HOLD_ZOOM:
			var k := 1.0 - exp(-delta / (FAST_S if out else AIM_S))
			_f = lerpf(_f, shot.f, k)
			_fwd = _fwd.lerp(shot.fwd, k).normalized()
		var hard := clear.grow(HARD_PX)
		if not hard.grow(1.0).encloses(_px(seen(pts, eye, _fwd), _f)):   # faster than the lens: a fall, two arms thrown up. It goes with them
			var held := aim(pts, eye, _fwd, hard, _f)
			_f = held.f
			_fwd = held.fwd
	cam.call("_place_lens", eye, eye + _fwd * eye.distance_to(mid))
	cam.fov = rad_to_deg(atan(MID.y / _f)) * 2.0
	_fence(eye, mid, 0.0 if cut else delta * 8.0)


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


## the lens turned and zoomed so that box fills `clear` (px), no nearer than `most`
static func aim(pts: Array, eye: Vector3, fwd: Vector3, clear: Rect2, most: float) -> Dictionary:
	var f := most
	for i in 4:
		var r := seen(pts, eye, fwd)
		f = minf(most, minf(clear.size.x / r.size.x, clear.size.y / r.size.y))
		var off := r.get_center() - (clear.get_center() - MID) / f
		fwd = (Basis.looking_at(fwd, Vector3.UP) * Vector3(off.x, -off.y, -1.0)).normalized()
	return {"fwd": fwd, "f": f}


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
	var mid := (a + b) * 0.5
	var ax := Vector3(b.x - a.x, 0.0, b.z - a.z)
	ax = ax.normalized() if ax.length() > 0.05 else Vector3.RIGHT
	var side := Vector3.UP.cross(ax)
	var was: Vector3 = _at if _at != null else cam.global_position
	if side.dot(Vector3(was.x - mid.x, 0.0, was.z - mid.z)) < 0.0:
		side = -side
	var yaw := deg_to_rad(STAND.yaw)
	return Vector3(mid.x, STAND.up, mid.z) + (side * cos(yaw) - ax * sin(yaw)) * float(STAND.back)


## a takedown starts: the lens goes down with them from the side it is on
func ground() -> void:
	_side = Vector3.ZERO


## his ground camera (PC3DGround's "B low side-on"), walked ROUND the men: it stays while they are near enough side-on and turns at
## TURN_DPS (PC3DGround's own goes straight to its next place: it flew through them on a pass and on a sweep). FIGHT2PORT3C
func _ground_eye(delta: float, cam: Camera3D, up: float) -> Vector3:
	var p: Dictionary = pc.ground._pair()
	var mid: Vector3 = p.mid
	if _rise != null:
		return Vector3(mid.x, STAND.up, mid.z) + (_rise as Vector3) * float(STAND.back)
	var side: Vector3 = Vector3.UP.cross(p.ax).normalized()
	var fresh := _side == Vector3.ZERO
	if fresh:
		var off: Vector3 = (_at if _at != null else cam.global_position) - mid
		_side = Vector3(off.x, 0.0, off.z).normalized()
	if side.dot(_side) < 0.0:
		side = -side
	var turn := _side.signed_angle_to(side, Vector3.UP)
	_turning = absf(turn) > deg_to_rad(SIDE_ON_DEG.y if not _turning else SIDE_ON_DEG.x)
	if _turning:
		_side = _side.rotated(Vector3.UP, clampf(turn, -deg_to_rad(TURN_DPS) * delta, deg_to_rad(TURN_DPS) * delta)).normalized()
	var spec: Dictionary = pc.ground.CAMS[pc.ground.cam_mode]
	var want := [mid, lerpf(float(spec.back), 4.3, up), lerpf(float(spec.up), 1.3, up)]   # the taller they stand the further back
	var k := 1.0 - exp(-delta / 0.25)
	_stand = want if fresh or _stand.is_empty() else [(_stand[0] as Vector3).lerp(mid, k), lerpf(_stand[1], want[1], k), lerpf(_stand[2], want[2], k)]
	return Vector3(_stand[0].x, 0.0, _stand[0].z) + _side * float(_stand[1]) + Vector3.UP * float(_stand[2])


## back to the feet, seen from the side on which your man will stand on the left, as he does on the feet: the same side = the lens draws
## back with them, the other = a cut. `line` = from him to the other man when they stand
func rise(line: Vector3) -> void:
	line.y = 0.0
	if line.length() >= 0.05:
		_rise = line.normalized().cross(Vector3.UP)


func risen() -> void:
	_rise = null

