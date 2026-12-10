extends RefCounted
## CAGEWALK1 (S612; owner Q-S294-456 "Yes, go 3D": the 3D scene plays what the rules decided). Cage pressure is a place: while
## the rules have a man on the fence (st.cage.on, 1+ points: a Cage Cut, a clean Teep, a clean shot up close) the pair walks
## there - his back to the fence behind him ALONG THE PAIR'S OWN LINE (no turn of the pair), on an octagon side's flat, never
## into a post - and the other man stays in front of him at the rules' range. At 0 (Pivot Out, a knockdown, the ground, the
## bell, a step away to 0) the pair walks back to the middle. This decides WHERE; the v2 player's pair walks them there
## (PairPlace.walk_to / drift: both bodies, walking pace, the leg layer's steps). The 3D decides nothing.
##   PC3D: see(snapshot) on every render, tick(delta) every frame after the player's tick.
##   Static, for the test and the stills: fence_room(v) / spot(on, other) / on_of(snapshot)

const PairPlace := preload("res://scripts/fight3d/v2/PairPlace.gd")
const RootPath := preload("res://scripts/fight3d/v2/RootPath.gd")

const HALF_M := 2.75       # the cage's flats from the middle (CageSet: RING_M / 2)
const INSET_M := 0.55      # his place (the node, under his hips) this far in from the fence: his back ~0.4 m off the wire, a step's toes clear of it
const POST_M := 0.55       # along the side, his place stays this far from a post (the octagon's side, not a post)
const MID_M := 0.45        # back in the middle: the pair's middle within this of the canvas's

var pc = null              # PC3D
var on := -1               # the man on the fence (stage index = the duel's), -1 none
var back := false          # the pressure cleared: walking back to the middle
var walks := 0             # walks to the fence started (stills, probes)
static var off := false    # the control arm (tests/md_cagewalk_test.gd): no walk, the pair where main plays it


func setup(pc3d) -> void:
	pc = pc3d


## The man the rules have on the fence in a snapshot, or -1 (standing only: the ground and a knockdown clear it).
static func on_of(s: Dictionary) -> int:
	var c = s.get("cage")
	if c == null or int(c.get("n", 0)) <= 0 or int(c.get("on", -1)) < 0:
		return -1
	if s.get("ground") != null or s.get("kd") != null or s.get("over") != null:
		return -1
	return int(c.on)


## The screen rendered a line's state.
func see(s: Dictionary) -> void:
	set_on(on_of(s))


func set_on(i: int) -> void:
	if i == on:
		return
	if on >= 0 and i < 0:
		back = true
	if i >= 0 and on < 0:
		walks += 1
		back = false
	on = i


## How far in from the fence a flat point stands (m; < 0 = past it).
static func fence_room(v: Vector3) -> float:
	return PairPlace.room(v, HALF_M, true)


## Where the man on the fence stands: from his place, straight back along the line from the other man to him until his place
## is INSET_M in from the fence, then along that side to keep POST_M from its posts.
static func spot(me: Vector3, him: Vector3, inset: float = INSET_M) -> Vector3:
	var p := Vector3(me.x, 0.0, me.z)
	var d := Vector3(me.x - him.x, 0.0, me.z - him.z)
	if d.length() < 0.05:
		d = p if p.length() > 0.05 else Vector3.RIGHT
	d = d.normalized()
	var want := HALF_M - inset
	# the line p + s*d: its room is concave in s; walk out from its widest point to where the room is INSET_M
	var lo := -8.0
	var hi := 8.0
	for k in 40:   # the widest point (golden-section-like ternary search)
		var m1 := lo + (hi - lo) / 3.0
		var m2 := hi - (hi - lo) / 3.0
		if fence_room(p + d * m1) < fence_room(p + d * m2):
			lo = m1
		else:
			hi = m2
	var s0 := (lo + hi) * 0.5
	if fence_room(p + d * s0) < inset:
		return p.normalized() * want if p.length() > 0.05 else d * want   # the line never comes that far in: straight out from the middle
	var a := s0
	var b := s0 + 8.0
	for k in 40:
		var m := (a + b) * 0.5
		if fence_room(p + d * m) > inset:
			a = m
		else:
			b = m
	var q := p + d * a
	# the side it reached: the flat whose normal points most along q (normals at 0, 45, 90 ... degrees)
	var k8 := int(round(atan2(q.z, q.x) / (PI / 4.0)))
	var ang := k8 * PI / 4.0
	var n := Vector3(cos(ang), 0.0, sin(ang))
	var tg := Vector3(-sin(ang), 0.0, cos(ang))
	var half := want * tan(PI / 8.0) - POST_M
	var s := clampf(q.dot(tg), -maxf(half, 0.0), maxf(half, 0.0))
	return n * want + tg * s


## Every frame: the pair's walk toward where the rules have them.
func tick(delta: float) -> void:
	if pc == null or pc.stage == null or pc.stage.v2 == null:
		return
	var v2 = pc.stage.v2
	var pair = v2.pair
	if off:
		pair.pin = false
		pair.walk_to(Vector3.ZERO)
		return
	if (pc.ground != null and pc.ground.active) or v2._down(0) or v2._down(1):
		pair.pin = false
		pair.walk_to(Vector3.ZERO)
		return
	var h0: Vector3 = v2._home[0]
	var h1: Vector3 = v2._home[1]
	if on >= 0:
		var me: Vector3 = v2._home[on]
		var to := spot(me, v2._home[1 - on])
		var out_d: Vector3 = (to - me).normalized() if (to - me).length() > 0.05 else (me - (v2._home[1 - on] as Vector3)).normalized()
		var bt := maxf(_back_travel(v2, on, out_d), _coming_travel(v2, on, out_d)) + _kick_room(on)
		if bt > 0.0:   # the take he plays carries him back: his place stands that much further in, so the wire stops nothing
			to = spot(me, v2._home[1 - on], INSET_M + bt)
		pair.walk_to(to - me)
		pair.walk_lead = 1 - on   # the pusher steps him back
		pair.pin = true
		pair.pin_in = INSET_M + bt
	elif back:
		pair.pin = false
		var mid := (h0 + h1) * 0.5
		mid.y = 0.0
		if mid.length() <= MID_M:
			back = false
			pair.walk_to(Vector3.ZERO)
		else:
			pair.walk_to(-mid.normalized() * (mid.length() - MID_M * 0.5))
			pair.walk_lead = -1
	else:
		pair.pin = false
		pair.walk_to(Vector3.ZERO)
	pair.drift(delta)


## How far the take man i plays will still carry his body toward the fence (out along `out`), past where it has him now (m).
static func _back_travel(v2, i: int, out: Vector3) -> float:
	var tk: Dictionary = v2._take[i]
	var path: PackedVector3Array = tk.get("path", PackedVector3Array())
	if path.is_empty() or out.length() < 0.01 or str(tk.get("kind", "")) == "step":
		return 0.0   # a step take is the walk's own (its travel is the pair's walk, not a push into the wire)
	var bx: Dictionary = v2.st.boxers[i]
	var ap: AnimationPlayer = bx["ap"]
	if str(ap.current_animation) != str(tk.get("clip", "")):
		return 0.0
	var basis: Basis = (bx["skel"] as Skeleton3D).global_transform.basis
	var a0 := RootPath.at(path, float(tk.get("from_s", 0.0)))
	var now: float = RootPath.world(basis, RootPath.at(path, ap.current_animation_position) - a0).dot(out)
	var most := now
	var pos := ap.current_animation_position
	var end := ap.current_animation_length
	for k in 9:
		var s := lerpf(pos, end, k / 8.0)
		most = maxf(most, RootPath.world(basis, RootPath.at(path, s) - a0).dot(out))
	return maxf(most - maxf(now, 0.0), 0.0) + maxf(now, 0.0)


const LOOK_S := 0.5   # the plan's takes of his this far ahead are read for the ground they will carry him back
const KICK_ROOM_M := 0.2   # a spinning kick of his (PC3D fires kicks itself, outside the plan) swings limbs back: this much more room
const KICK_S := 1.6        # ... from its beat for this long (the step to its range, the take)
const MOVING := ["reaction", "defence", "block"]


## How far toward the fence (out along `out`) the takes the plan has him start in the next LOOK_S will carry his body (m).
static func _coming_travel(v2, i: int, out: Vector3) -> float:
	if v2.plan.is_empty() or out.length() < 0.01:
		return 0.0
	var track: Array = v2.plan["tracks"]["a" if i == 0 else "b"]
	var bx: Dictionary = v2.st.boxers[i]
	var ap: AnimationPlayer = bx["ap"]
	var basis: Basis = (bx["skel"] as Skeleton3D).global_transform.basis
	var most := 0.0
	for k in range(int(v2._next[i]), track.size()):
		var e: Dictionary = track[k]
		if float(e["t"]) > float(v2.t) + LOOK_S:
			break
		if not (str(e.get("kind", "")) in MOVING) or not ap.has_animation(str(e.get("clip", ""))):
			continue
		var path := RootPath.of(ap.get_animation(str(e.clip)))
		if path.is_empty():
			continue
		var from_s := float(e.get("from_s", 0.0))
		var a0 := RootPath.at(path, from_s)
		var end := float(e.get("until_s", ap.get_animation(str(e.clip)).length)) + 0.3
		for s in 9:
			most = maxf(most, RootPath.world(basis, RootPath.at(path, lerpf(from_s, end, s / 8.0)) - a0).dot(out))
	return most


## A kick of man i fired by PC3D in the last KICK_S (PC3D.fired): his spin or chamber swings a limb back toward the fence.
func _kick_room(i: int) -> float:
	var f: Array = pc.fired
	for k in range(f.size() - 1, maxi(f.size() - 8, -1), -1):
		var b: Dictionary = f[k]
		if float(pc.t) - float(b.get("at", -99.0)) > KICK_S:
			break
		if str(b.get("kind", "")) == "kick" and int(b.get("k", -1)) == i and str(b.get("move", "")).contains("spin"):
			return KICK_ROOM_M   # a spinning kick swings an arm and the kicking leg round behind him
	return 0.0
