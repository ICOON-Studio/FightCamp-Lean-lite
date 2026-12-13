extends SceneTree
## PRACTICE3 (S626), owner: "he walks a small step every time, like a robot, nothing reminds of a human walking hopping".
## EIGHT WAYS OF WALKING OUT OF ONE REAL MAN'S FOOTWORK. The bought ActorCore take "Footwork Move 02" is one boxer advancing
## on the bounce: one foot lands as the other leaves, 0.35 s each, 0.48 m a cycle (tools/walk_loops.gd mode=feet). His
## TIMING, the height and roll of each lifted foot, the hips' bob and sway and the trunk's give are read from that take;
## the footholds are laid on OUR guard's stance (st_wait_f) in the direction asked for, and the legs are solved to them, so
## a foot that is down does not move at all. Each way is three takes: mv_<way>_go (out of the guard, one cycle), mv_<way>
## (four cycles, meets itself) and mv_<way>_e0 .. _e8 (the closing half step home to the guard, one for every landing). The foot on the side he goes to leads: in and left the left, out and right the right.
##   Godot --headless --audio-driver Dummy --path . --script res://tools/walk_make.gd -- [out=res://assets/anim/baked/walk/]
## Writes the takes and assets/data/walk_db.json {way: {yaw, stride, landings: [[s, "l"|"r"] ...], go_s, end_s}}.

const FreePlay := preload("res://scripts/freeplay/FreePlay.gd")
const FreeTakes := preload("res://scripts/freeplay/FreeTakes.gd")
const RootPath := preload("res://scripts/fight3d/v2/RootPath.gd")
const SRC := "E:/FightCamp/packs/actorcore/baked/animo_footworkmove02.res"
const GUARD := "st_wait_f"
const DT := 1.0 / 60.0
const WAY_YAW := 55.0                       # the way the actor goes, in his own frame
const R_LAND := [7.38, 8.12, 8.78, 9.48, 10.15]   # his rear foot lands (tools/walk_loops.gd mode=feet) ...
const L_LAND := [7.75, 8.45, 9.12, 9.85]          # ... and his lead foot between them
const OFF := 0.035                          # a foot leaves this long after the other has landed
## way: [yaw deg (0 = at him, + = his left), stride m, the foot that leads]
const WAYS := {"in": [0.0, 0.50, "l"], "inl": [45.0, 0.46, "l"], "l": [90.0, 0.42, "l"], "outl": [135.0, 0.42, "r"],
	"out": [180.0, 0.46, "r"], "outr": [-135.0, 0.46, "r"], "r": [-90.0, 0.42, "r"], "inr": [-45.0, 0.46, "l"]}
const TRUNK := ["Spine", "Chest", "UpperChest", "Neck", "Head"]
const TRUNK_AMP := 0.75
const ARM_AMP := 0.6
const HIP_AMP := 0.7

var ap: AnimationPlayer
var skel: Skeleton3D
var bones := {}
var G := {}          # the guard: {rot: {bone: local}, glob: {bone: Transform3D}}
var S: Array = []    # the source, one dict a frame from T0 - PRE
var T0 := 0.0
const PRE := 0.2


func _initialize() -> void:
	root.size = Vector2i(640, 360)
	var out := "res://assets/anim/baked/walk/"
	for a in OS.get_cmdline_user_args():
		if a.begins_with("out="):
			out = a.substr(4)
	var fp = FreePlay.open(root, {"glb": "res://assets/models/metahuman/mh_boxer_11.glb", "room": "free"})
	for i in 20:
		await process_frame
	var bx: Dictionary = fp.ring.boxers[0]
	ap = bx["ap"]
	skel = bx["skel"]
	fp.ring.set_process(false)
	for m in skel.get_children():
		if m is SkeletonModifier3D:
			m.active = false
	for i in skel.get_bone_count():
		bones[skel.get_bone_name(i)] = i
	FreeTakes.add(bx, "src", SRC)
	_read_guard()
	_read_src()
	DirAccess.make_dir_recursive_absolute(ProjectSettings.globalize_path(out))
	var db := {}
	for way in WAYS:
		db[way] = _make(str(way), out)
	var f := FileAccess.open("res://assets/data/walk_db.json", FileAccess.WRITE)
	f.store_string(JSON.stringify({"note": "tools/walk_make.gd (S626)", "ways": db}, "  "))
	f.close()
	print("WALK_MAKE DONE %d ways" % db.size())
	quit()


func _read_guard() -> void:
	ap.play(GUARD)
	ap.seek(0.0, true)
	G = {"rot": {}, "glob": {}, "hip": skel.get_bone_pose_position(bones["Hips"])}
	for b in bones:
		G["rot"][b] = skel.get_bone_pose_rotation(bones[b])
		G["glob"][b] = skel.get_bone_global_pose(bones[b])


func _read_src() -> void:
	T0 = R_LAND[0]
	var path := RootPath.of(ap.get_animation("src"))
	ap.play("src")
	var t := T0 - PRE
	var v := _src_v()
	while t <= float(R_LAND[-1]) + 0.05:
		ap.seek(t, true)
		var o := RootPath.at(path, t)
		var m := v * (t - T0)
		var fr := {"t": t - T0, "glob": {}, "rot": {}}
		for b in bones:
			fr["rot"][b] = skel.get_bone_pose_rotation(bones[b])
			if b in ["Hips", "UpperChest", "Head", "LeftFoot", "RightFoot", "LeftToes", "RightToes"]:
				fr["glob"][b] = skel.get_bone_global_pose(bones[b])
		var h: Vector3 = fr["glob"]["Hips"].origin
		fr["hip"] = _along(Vector2(h.x + o.x - m.x, h.z + o.y - m.y), WAY_YAW)   # off the steady way: (along, across)
		fr["y"] = h.y
		S.append(fr)
		t += DT
	var n := 0
	var mean := {"hip": Vector2.ZERO, "y": 0.0}
	for fr in S:
		if fr["t"] >= 0.0 and fr["t"] < _len():
			mean["hip"] += fr["hip"]
			mean["y"] += fr["y"]
			n += 1
	mean["hip"] /= n
	mean["y"] /= n
	var q := {}
	for b in bones:
		q[b] = _mean_q(S.map(func(x): return x["rot"][b]))
	var gq := {}
	for b in ["Hips", "UpperChest", "Head", "LeftFoot", "RightFoot"]:
		gq[b] = _mean_q(S.map(func(x): return (x["glob"][b] as Transform3D).basis.get_rotation_quaternion()))
	var low := {"LeftToes": INF, "RightToes": INF}
	for fr in S:
		for b in low:
			low[b] = minf(low[b], fr["glob"][b].origin.y)
	for fr in S:
		fr["hip"] -= mean["hip"]
		fr["y"] -= mean["y"]
		fr["d"] = {}
		for b in gq:
			fr["d"][b] = ((fr["glob"][b] as Transform3D).basis.get_rotation_quaternion() * (gq[b] as Quaternion).inverse()).normalized()
		fr["arm"] = {}
		for b in bones:
			fr["arm"][b] = ((q[b] as Quaternion).inverse() * (fr["rot"][b] as Quaternion)).normalized()
		fr["up"] = {"l": fr["glob"]["LeftToes"].origin.y - low["LeftToes"], "r": fr["glob"]["RightToes"].origin.y - low["RightToes"]}


func _len() -> float:
	return float(R_LAND[-1]) - T0


## His steady speed over the four cycles (m/s, in his own frame).
func _src_v() -> Vector2:
	var path := RootPath.of(ap.get_animation("src"))
	return (RootPath.at(path, R_LAND[-1]) - RootPath.at(path, R_LAND[0])) / _len()


static func _along(v: Vector2, yaw: float) -> Vector2:   # (along the way, to its left)
	var a := deg_to_rad(yaw)
	var u := Vector2(sin(a), cos(a))
	return Vector2(v.dot(u), v.dot(Vector2(u.y, -u.x)))


static func _mean_q(qs: Array) -> Quaternion:
	var m := Vector4.ZERO
	var r: Quaternion = qs[0]
	for q in qs:
		var s := 1.0 if r.dot(q) >= 0.0 else -1.0
		m += Vector4(q.x, q.y, q.z, q.w) * s
	m = m.normalized()
	return Quaternion(m.x, m.y, m.z, m.w)


func _frame(t: float) -> Dictionary:
	var x := clampf((t + PRE) / DT, 0.0, S.size() - 1.001)
	var i := int(x)
	var w := x - i
	return _mix(S[i], S[i + 1], w)


static func _mix(a: Dictionary, b: Dictionary, w: float) -> Dictionary:
	var o := {"hip": (a["hip"] as Vector2).lerp(b["hip"], w), "y": lerpf(a["y"], b["y"], w), "d": {}, "arm": {}, "up": {}}
	for k in a["d"]:
		o["d"][k] = (a["d"][k] as Quaternion).slerp(b["d"][k], w)
	for k in a["arm"]:
		o["arm"][k] = (a["arm"][k] as Quaternion).slerp(b["arm"][k], w)
	for k in a["up"]:
		o["up"][k] = lerpf(a["up"][k], b["up"][k], w)
	return o


## The source at loop time t, its last 0.2 s eased into the 0.2 s before its first frame, so the loop meets itself.
func _loop_frame(t: float) -> Dictionary:
	var n := _len()
	var f := _frame(t)
	if t > n - PRE:
		f = _mix(f, _frame(t - n), smoothstep(n - PRE, n, t))
	return f


## A turn read in his frame, put in ours: swung by `dy` about the vertical, and reflected across the way when the other
## foot leads (the sway goes to the other side).
static func _turn(q: Quaternion, dy: float, way: float, mirror: bool, amp: float) -> Quaternion:
	if q.w < 0.0:
		q = -q
	var ang := q.get_angle()
	if ang < 0.0001:
		return Quaternion.IDENTITY
	var ax := Basis(Vector3.UP, deg_to_rad(dy)) * q.get_axis()
	if mirror:
		var a := deg_to_rad(way)
		var n := Vector3(cos(a), 0.0, -sin(a))
		ax = -(ax - n * 2.0 * ax.dot(n))
	return Quaternion(ax.normalized(), ang * amp)


func _foot(side: String) -> Vector3:
	return (G["glob"]["LeftToes" if side == "l" else "RightToes"] as Transform3D).origin


## One pose: hips at `hip` (skeleton space, the take's own floor), the balls at `ball` {l, r}, the source's frame `f`.
func _pose(hip: Vector3, ball: Dictionary, f: Dictionary, way: float, lead: String, env: float) -> void:
	var mirror := lead == "r"
	var dy := way - WAY_YAW
	for b in bones:
		skel.set_bone_pose_rotation(bones[b], G["rot"][b])
	var hq := _turn(f["d"]["Hips"], dy, way, mirror, HIP_AMP * env)
	skel.set_bone_pose_position(bones["Hips"], hip)
	skel.set_bone_pose_rotation(bones["Hips"], _local("Hips", hq * (G["glob"]["Hips"] as Transform3D).basis.get_rotation_quaternion()))
	# the trunk: the chest's and the head's own give, shared up the spine
	var cq := _turn(f["d"]["UpperChest"], dy, way, mirror, TRUNK_AMP * env)
	var dq := _turn(f["d"]["Head"], dy, way, mirror, 0.5 * env)
	for e in [["Spine", hq.slerp(cq, 0.33)], ["Chest", hq.slerp(cq, 0.66)], ["UpperChest", cq], ["Neck", cq.slerp(dq, 0.5)], ["Head", dq]]:
		if bones.has(e[0]):
			skel.set_bone_pose_rotation(bones[e[0]], _local(str(e[0]), (e[1] as Quaternion) * (G["glob"][e[0]] as Transform3D).basis.get_rotation_quaternion()))
	for b in bones:
		var arm: bool = str(b).contains("Arm") or str(b).contains("Shoulder") or str(b) in ["LeftHand", "RightHand"]
		if arm:
			skel.set_bone_pose_rotation(bones[b], ((G["rot"][b] as Quaternion) * Quaternion.IDENTITY.slerp(f["arm"][b], ARM_AMP * env)).normalized())
	for side in ["l", "r"]:
		var from: String = ("r" if side == "l" else "l") if mirror else side
		_leg(side, ball[side], _turn(f["d"]["LeftFoot" if from == "l" else "RightFoot"], dy, way, mirror, env * _pitch(f["up"][from])))


## How much of the source foot's own roll is played: none while it is down (a planted foot lies as the guard's does).
static func _pitch(up: float) -> float:
	return smoothstep(0.012, 0.045, up) * 0.6


func _local(b: String, g: Quaternion) -> Quaternion:
	var p := skel.get_bone_parent(bones[b])
	if p < 0:
		return g
	return (skel.get_bone_global_pose(p).basis.get_rotation_quaternion().inverse() * g).normalized()


## Two-bone leg: the ball of the foot at `ball`, the foot turned by `dq` from the guard's, the knee on the guard's side.
func _leg(side: String, ball: Vector3, dq: Quaternion) -> void:
	var P := "Left" if side == "l" else "Right"
	var gf: Transform3D = G["glob"][P + "Foot"]
	var gt: Transform3D = G["glob"][P + "Toes"]
	var fq := (dq * gf.basis.get_rotation_quaternion()).normalized()
	var ankle := ball + dq * (gf.origin - gt.origin)
	var hipj := skel.get_bone_global_pose(bones[P + "UpperLeg"]).origin
	var kn := skel.get_bone_global_pose(bones[P + "LowerLeg"]).origin
	var an := skel.get_bone_global_pose(bones[P + "Foot"]).origin
	var a := hipj.distance_to(kn)
	var b := kn.distance_to(an)
	var d := ankle - hipj
	var L := minf(d.length(), (a + b) * 0.995)
	d = d.normalized()
	var gk: Vector3 = (G["glob"][P + "LowerLeg"] as Transform3D).origin - (G["glob"][P + "UpperLeg"] as Transform3D).origin
	var ga: Vector3 = gf.origin - (G["glob"][P + "UpperLeg"] as Transform3D).origin
	var pole := gk - ga.normalized() * gk.dot(ga.normalized())   # the way the guard's knee points
	pole = (pole - d * pole.dot(d)).normalized()
	var x := (a * a - b * b + L * L) / (2.0 * L)
	var knee := hipj + d * x + pole * sqrt(maxf(0.0, a * a - x * x))
	_aim(P + "UpperLeg", kn - hipj, knee - hipj)
	kn = skel.get_bone_global_pose(bones[P + "LowerLeg"]).origin
	an = skel.get_bone_global_pose(bones[P + "Foot"]).origin
	_aim(P + "LowerLeg", an - kn, hipj + d * L - kn)
	skel.set_bone_pose_rotation(bones[P + "Foot"], _local(P + "Foot", fq))


func _aim(b: String, from: Vector3, to: Vector3) -> void:
	var q := Quaternion(from.normalized(), to.normalized())
	skel.set_bone_pose_rotation(bones[b], _local(b, q * skel.get_bone_global_pose(bones[b]).basis.get_rotation_quaternion()))


## Minimum jerk 0..1: how a swung foot crosses the floor.
static func _jerk(x: float) -> float:
	x = clampf(x, 0.0, 1.0)
	return x * x * x * (10.0 - 15.0 * x + 6.0 * x * x)


static func _hermite(p0: float, v0: float, p1: float, v1: float, T: float, t: float) -> float:
	var s := clampf(t / T, 0.0, 1.0)
	return (2 * s ** 3 - 3 * s ** 2 + 1) * p0 + (s ** 3 - 2 * s ** 2 + s) * T * v0 + (-2 * s ** 3 + 3 * s ** 2) * p1 + (s ** 3 - s ** 2) * T * v1


## A foot between footholds. steps = [[leaves, lands, from (along), to (along)] ...], lift = its height at mid swing.
static func _swing(steps: Array, t: float, lift: float) -> Vector2:   # (along, up)
	var at: float = steps[0][2]
	for s in steps:
		if t <= s[0]:
			return Vector2(at, 0.0)
		if t < s[1]:
			var x: float = (t - s[0]) / (s[1] - s[0])
			return Vector2(lerpf(s[2], s[3], _jerk(x)), lift * pow(sin(PI * pow(x, 0.85)), 1.2))
		at = s[3]
	return Vector2(at, 0.0)


func _make(way: String, out: String) -> Dictionary:
	var row: Array = WAYS[way]
	var yaw: float = row[0]
	var d: float = row[1]
	var lead: String = row[2]
	var trail := "r" if lead == "l" else "l"
	var n := _len()
	var v := d * 4.0 / n
	var lift := {lead: 0.055, trail: 0.045}
	var lt: Array = L_LAND.map(func(x): return x - T0)      # the leading foot lands
	var rt: Array = R_LAND.map(func(x): return x - T0)      # the trailing foot lands (0 and n)
	# --- the loop: at 0 the trailing foot lands on its stance, the leading foot is half a stride behind its own
	var ls: Array = []
	var ts: Array = []
	for c in 4:
		ls.append([rt[c] + OFF, lt[c], d * (c - 0.5), d * (c + 0.5)])
		ts.append([lt[c] + OFF, rt[c + 1], d * c, d * (c + 1)])
	var hips := func(t: float, f: Dictionary) -> Vector3: return Vector3(v * t + f["hip"].x * d / 0.48, f["hip"].y, f["y"])
	_bake(out + "mv_" + way + ".res", n, yaw, lead, func(t): return _loop_frame(t), func(_t): return 1.0, hips,
		{lead: ls, trail: ts}, lift)
	# --- out of the guard: one cycle to the loop's first frame (the body ends a stride on)
	var go: float = (lt[0] + (rt[1] - rt[0])) * 0.5 + 0.34
	var f0 := _loop_frame(0.0)
	var f1 := _loop_frame(DT)
	var h0: Vector3 = hips.call(0.0, f0)
	var v0 := (hips.call(DT, f1) - h0) / DT as Vector3
	var mid: float = go - (rt[1] - lt[0])
	var gof := func(t: float) -> Dictionary: return _loop_frame(fposmod(t - go + n, n))
	_bake(out + "mv_" + way + "_go.res", go, yaw, lead, gof, func(t): return smoothstep(0.0, go, t),
		func(t: float, f: Dictionary) -> Vector3:
			var e := smoothstep(0.0, go, t)
			return Vector3(_hermite(0.0, 0.0, d + h0.x, v0.x, go, t), f["hip"].y * e, f["y"] * e),
		{lead: [[0.05, mid, 0.0, d * 0.5]], trail: [[mid + OFF, go, 0.0, d]]}, lift)
	# --- home: the closing half step, one for every landing (his four cycles are not alike: one shared by all of them
	# jumped 48 mm at the join, S626). e0 = after the first foot out of the guard, e1 .. e8 = the loop's landings in order
	var end := 0.46
	var goh := func(t: float, f: Dictionary) -> Vector3:
		var e := smoothstep(0.0, go, t)
		return Vector3(_hermite(0.0, 0.0, d + h0.x, v0.x, go, t), f["hip"].y * e, f["y"] * e)
	for k in 9:
		var leadside: bool = k % 2 == 1 or k == 0
		var side := lead if leadside else trail
		var c := (k - 1) / 2
		var at0: float = mid if k == 0 else (lt[c] if leadside else rt[c + 1])
		var base: float = d * 0.5 if k == 0 else (d * (c + 0.5) if leadside else d * (c + 1))
		var from: Callable = gof if k == 0 else func(t: float) -> Dictionary: return _loop_frame(fposmod(t, n)) if t > n else _loop_frame(t)
		var hp: Callable = goh if k == 0 else hips
		var ha: Vector3 = hp.call(at0, from.call(at0))
		var va := (ha - (hp.call(at0 - DT, from.call(at0 - DT)) as Vector3)) / DT
		var en0: float = smoothstep(0.0, go, mid) if k == 0 else 1.0
		var steps := {side: [[99.0, 99.5, 0.0, 0.0]], ("l" if side == "r" else "r"): [[OFF, 0.30, -d * 0.5, 0.0]]}
		_bake(out + "mv_%s_e%d.res" % [way, k], end, yaw, lead, func(t): return from.call(at0 + t), func(t): return en0 * (1.0 - smoothstep(0.0, end, t)),
			func(t: float, _f: Dictionary) -> Vector3:
				return Vector3(_hermite(ha.x - base, va.x, 0.0, 0.0, end, t), _hermite(ha.y, va.y, 0.0, 0.0, end, t), _hermite(ha.z, va.z, 0.0, 0.0, end, t)),
			steps, lift)
	var land: Array = []
	for c in 4:
		land.append([snappedf(lt[c], 0.001), lead])
		land.append([snappedf(rt[c + 1], 0.001), trail])
	print("WALK_MAKE %-6s %.2f s a loop, %.2f m/s as he moved, go %.2f s" % [way, n, v, go])
	return {"yaw": yaw, "stride": d, "lead": lead, "speed": snappedf(v, 0.001), "loop_s": snappedf(n, 0.001), "go_s": snappedf(go, 0.001), "go_lead_s": snappedf(mid, 0.001), "end_s": end, "landings": land}


## One take written: `src` the source frame at t, `env` how much of it, `hips` (along, across, up) off the guard's,
## `steps` each foot's footholds along the way. Hips as the travel from the body's rest, rotations as local poses.
func _bake(file: String, length: float, yaw: float, lead: String, src: Callable, env: Callable, hips: Callable, steps: Dictionary, lift: Dictionary) -> void:
	var an := Animation.new()
	an.length = length
	an.step = 1.0 / 30.0
	var a := deg_to_rad(yaw)
	var u := Vector3(sin(a), 0.0, cos(a))
	var w := Vector3(u.z, 0.0, -u.x) * (-1.0 if lead == "r" else 1.0)
	var pos := an.add_track(Animation.TYPE_POSITION_3D)
	an.track_set_path(pos, NodePath("Hips"))
	var rot := {}
	for b in bones:
		if G["rot"].has(b):
			rot[b] = an.add_track(Animation.TYPE_ROTATION_3D)
			an.track_set_path(rot[b], NodePath(str(b)))
	var rest := skel.get_bone_rest(bones["Hips"]).origin
	var step := DT if length > 0.6 else DT * 2.0   # the closing parts at 30 keys a second (72 of them)
	var k := int(ceil(length / step))
	# every part starts with the hips over the guard's own place: the mover pins a take on its first key (FightClips
	# .hold_root_xz), so parts that began elsewhere jumped by the difference at the join (40 mm, S626)
	var h00: Vector3 = hips.call(0.0, src.call(0.0))
	var off0 := u * h00.x + w * h00.y
	for i in k + 1:
		var t := minf(i * step, length)
		var f: Dictionary = src.call(t)
		var h: Vector3 = hips.call(t, f)
		var hip: Vector3 = G["hip"] + u * h.x + w * h.y + Vector3.UP * (h.z - 0.032 * float(env.call(t)))
		var ball := {}
		for s in ["l", "r"]:
			var p := _swing(steps[s], t, lift[s])
			ball[s] = _foot(s) + u * p.x + Vector3.UP * p.y
		_pose(hip, ball, f, yaw, lead, float(env.call(t)))
		an.position_track_insert_key(pos, t, hip - rest - off0)
		for b in rot:
			if i > 0 and not _moves(str(b)):
				continue
			an.rotation_track_insert_key(rot[b], t, skel.get_bone_pose_rotation(bones[b]))
	var err := ResourceSaver.save(an, file)
	if err != OK:
		push_error("WALK_MAKE could not save " + file)


## The bones the walk moves (the others, the fingers in their fist, hold the guard's: one key).
static func _moves(b: String) -> bool:
	return b == "Hips" or b in TRUNK or b.contains("Arm") or b.contains("Shoulder") or b.contains("Leg") or b in ["LeftHand", "RightHand", "LeftFoot", "RightFoot"]
