extends RefCounted
## GRIP1 (S624, the owner on a picture of the armbar from guard: "this frame needs fixing , reds hands need to be grabbing blues right
## hand"). GrappleMap's men hold each other: in that armbar both hands are 4 to 8 cm from the other man's right forearm. Our arms are
## not as long as the recorded man's, only the direction of every limb is taken over, and so the hands closed on air beside it. Here the
## recording is fitted once more (GrappleSeat's way: the JOINTS are fitted to our bodies and handed to the pose, nothing is laid over the
## drawn man): a hand the recording has ON the other man goes to the same place on OUR other man - the same limb, as far along it, on
## the same side of it - the shoulder stays, the elbow bends as it bent. What his arm cannot reach, the limb he holds is pulled to him.
##   apply(js, at, off, fits, st, dt)    js = both men's recorded joints, at = their bones as drawn (world), off = their shifts,
##                                       fits = the joints GrappleSeat fitted (changed in place)

const DB := preload("res://scripts/grapple/GrappleMapDB.gd")
const Pose := preload("res://scripts/grapple/GrapplePose.gd")

## what a hand can hold: the joints of it, the bones of it, how far its skin is from its middle (m)
const HOLDS := [
	["LeftShoulder", "LeftElbow", "LeftUpperArm", "LeftLowerArm", 0.055], ["LeftElbow", "LeftWrist", "LeftLowerArm", "LeftHand", 0.042],
	["RightShoulder", "RightElbow", "RightUpperArm", "RightLowerArm", 0.055], ["RightElbow", "RightWrist", "RightLowerArm", "RightHand", 0.042],
	["Neck", "Head", "Neck", "Head", 0.075],
	["LeftHip", "LeftKnee", "LeftUpperLeg", "LeftLowerLeg", 0.085], ["LeftKnee", "LeftAnkle", "LeftLowerLeg", "LeftFoot", 0.06],
	["RightHip", "RightKnee", "RightUpperLeg", "RightLowerLeg", 0.085], ["RightKnee", "RightAnkle", "RightLowerLeg", "RightFoot", 0.06]]
const NEAR_M := Vector2(0.095, 0.15)   # the recorded hand this near the middle of a limb has it; past the second it has not
const STICK_M := 0.03                  # ... and it keeps the limb it has until another is this much nearer
const PALM_M := 0.085                  # wrist to the middle of the palm
const THICK_M := 0.022                 # half a hand: it lies ON the skin
const CLOSE_PER_S := 6.0               # a hand closes and lets go over a sixth of a second
const FOLLOW_S := 0.06
const PULL_MAX_M := 0.22               # the most the held arm is pulled to the hand
const PASSES := 2


static func apply(js: Array, at: Array, off: Array, fits: Array, st: Dictionary, dt: float) -> void:
	var arm: Array = []    # per man, per side: [shoulder, elbow, wrist] as drawn, moved as the grips are closed
	for m in 2:
		var o: Vector3 = off[m]
		var two: Array = []
		for s in ["Left", "Right"]:
			two.append([(at[m][s + "UpperArm"] as Transform3D).origin + o, (at[m][s + "LowerArm"] as Transform3D).origin + o, (at[m][s + "Hand"] as Transform3D).origin + o])
		arm.append(two)
	var moved := [[false, false], [false, false]]
	var grips: Array = []
	for m in 2:
		for s in 2:
			var g := _held(js, m, s, st, dt)
			if not g.is_empty():
				grips.append(g)
	for k in PASSES:
		for g in grips:
			var m: int = g.m
			var s: int = g.s
			var his: Array = _line(at[1 - m], off[1 - m], arm[1 - m], g.row)
			var to: Vector3 = (his[0] as Vector3).lerp(his[1], float(g.t)) + (g.side as Vector3) * (float(g.row[4]) + THICK_M)
			var key := "grip_at%d%d" % [m, s]
			if k == 0:
				st[key] = to if not st.has(key) or float(g.w) < 0.05 else (st[key] as Vector3).lerp(to, 1.0 - exp(-dt / FOLLOW_S))
			to = (st[key] as Vector3) if k == 0 else to
			var a: Array = arm[m][s]
			var wrist: Vector3 = (a[2] as Vector3).lerp(to - (g.palm as Vector3) * PALM_M, float(g.w))
			var left := _reach(a, wrist)
			moved[m][s] = true
			var row: Array = g.row
			if str(row[0]).contains("Shoulder") or str(row[0]).contains("Elbow"):   # an arm he holds comes to him by what he could not reach
				var q := 0 if str(row[0]).begins_with("Left") else 1
				var pull := (left * float(g.w)).limit_length(PULL_MAX_M)
				if pull.length() > 0.005:
					var b: Array = arm[1 - m][q]
					_reach(b, (b[2] as Vector3) - pull)
					moved[1 - m][q] = true
	for m in 2:
		var j: PackedVector3Array = js[m]
		var f: PackedVector3Array = fits[m]
		for s in 2:
			if not moved[m][s]:
				continue
			var n: String = ["Left", "Right"][s]
			var a: Array = arm[m][s]
			var i0 := DB.joint(n + "Shoulder")
			var i1 := DB.joint(n + "Elbow")
			var i2 := DB.joint(n + "Wrist")
			f[i1] = j[i0] + ((a[1] as Vector3) - a[0]).normalized() * j[i0].distance_to(j[i1])
			f[i2] = f[i1] + ((a[2] as Vector3) - a[1]).normalized() * j[i1].distance_to(j[i2])
			for e in ["Hand", "Fingers"]:
				f[DB.joint(n + e)] = f[i2] + (j[DB.joint(n + e)] - j[i2])
		fits[m] = f


## what the recording has in this hand now: {m, s, row, t along it, side of it, palm, w how closed}; {} = nothing
static func _held(js: Array, m: int, s: int, st: Dictionary, dt: float) -> Dictionary:
	var n: String = ["Left", "Right"][s]
	var mine: PackedVector3Array = js[m]
	var his: PackedVector3Array = js[1 - m]
	var hand := mine[DB.joint(n + "Hand")]
	var key := "grip%d%d" % [m, s]
	var was: Dictionary = st.get(key, {"row": -1, "w": 0.0})
	var best := -1
	var near := INF
	for k in HOLDS.size():
		var a := his[DB.joint(HOLDS[k][0])]
		var b := his[DB.joint(HOLDS[k][1])]
		var d := Geometry3D.get_closest_point_to_segment(hand, a, b).distance_to(hand) - (STICK_M if k == int(was.row) else 0.0)
		if d < near:
			near = d
			best = k
	if best == int(was.row):
		near += STICK_M
	var on := 1.0 - smoothstep(NEAR_M.x, NEAR_M.y, near)
	var w := move_toward(float(was.w), on, CLOSE_PER_S * dt) if dt > 0.0 else on
	if best != int(was.row) and float(was.w) > 0.05:   # it lets go of the one before it takes the other
		w = move_toward(float(was.w), 0.0, CLOSE_PER_S * 2.0 * dt)
		best = int(was.row)
	st[key] = {"row": best if w > 0.0 else -1, "w": w}
	if w <= 0.01 or best < 0:
		return {}
	var a := his[DB.joint(HOLDS[best][0])]
	var b := his[DB.joint(HOLDS[best][1])]
	var p := Geometry3D.get_closest_point_to_segment(hand, a, b)
	var side := hand - p
	var axis := (b - a).normalized()
	side -= axis * axis.dot(side)
	if side.length() < 0.01:
		side = axis.cross(Vector3.UP)
	return {"m": m, "s": s, "row": HOLDS[best], "t": clampf((p - a).length() / maxf(a.distance_to(b), 0.01), 0.0, 1.0), "side": side.normalized(),
		"palm": (hand - mine[DB.joint(n + "Wrist")]).normalized(), "w": smoothstep(0.0, 1.0, w)}


## the two ends of what is held, as drawn (an arm: where the grips have brought it)
static func _line(at: Dictionary, o: Vector3, arms: Array, row: Array) -> Array:
	var s := 0 if str(row[0]).begins_with("Left") else 1
	if str(row[0]).contains("Shoulder"):
		return [arms[s][0], arms[s][1]]
	if str(row[0]).contains("Elbow"):
		return [arms[s][1], arms[s][2]]
	return [(at[row[2]] as Transform3D).origin + o, (at[row[3]] as Transform3D).origin + o]


## the arm `a` [shoulder, elbow, wrist] put with its wrist at `to`, the elbow on the side it is bent to; what it falls short by
static func _reach(a: Array, to: Vector3) -> Vector3:
	var h: Vector3 = a[0]
	var la := h.distance_to(a[1])
	var lb := (a[1] as Vector3).distance_to(a[2])
	var bend := ((a[1] as Vector3) - h).cross((a[2] as Vector3) - (a[1] as Vector3))
	if bend.length() < 1e-4:
		bend = ((a[1] as Vector3) - h).cross(Vector3.UP)
	var two := Pose._reach(h, to, la, lb, bend)
	if two.is_empty():
		return Vector3.ZERO
	a[1] = h + (two[0] as Vector3)
	a[2] = (a[1] as Vector3) + (two[1] as Vector3)
	return (a[2] as Vector3) - to
