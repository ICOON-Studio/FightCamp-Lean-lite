extends RefCounted
## FIGHT2PORT3C (S621): the beats of F2Beats PLAYED by the two men of PC3D - F2Ring's hands (it decides when, this does it). A punch
## and a step by the v2 player, a kick by MDTakes, the ground by PC3DGround (GrappleMap), each up to its contact. It feeds those
## players; it bends no pose (METHOD FIGHTPLAYER2). The camera is F2Lens.
##   exchange(beats) / down(b) / hold(b) / up(b) / fallen(i) / win(b) / frame(delta)

const Beats := preload("res://scripts/fight3d/md/F2Beats.gd")
const Hit := preload("res://scripts/ui/mmaduel/PC3DHit.gd")
const HF := preload("res://scripts/ui/mmaduel/PCHitFx.gd")
const Takes := preload("res://scripts/fight3d/md/MDTakes.gd")
const IdleMatch := preload("res://scripts/fight3d/IdleMatch.gd")
const Kick := preload("res://scripts/ui/mmaduel/PC3DKick.gd")
const Lens := preload("res://scripts/ui/fight2/F2Lens.gd")
const Join := preload("res://scripts/ui/mmaduel/PC3DJoin.gd")
const DB := preload("res://scripts/grapple/GrappleMapDB.gd")
const LEAD_S := {"long": 0.40, "mid": 0.22, "close": 0.10}   # a punch starts this long after its card: the step in from that range
const PLAN_S := 4.0          # the v2 player's plan for one punch: in, the punch, back to the range
const SHOOT_M := 0.95        # a takedown starts from here: the men close in before GrappleMap has them (it starts with the hold)
const SHOOT_S := 0.40
const TAP_AT := 0.62         # how far into a hold its Lock number comes up
const FENCE_M := 0.2         # PC3DGround's own room from the wire
const LONG_S := 3.4          # a recording longer than this starts part-way in (the scissor sweep grips for 3 s first)
const BODY_LATE_S := 0.05    # a body shot's glove sinks in a picture or two after the census' contact
const THERE_M := 0.12   # a kick is on him when the foot is this near its furthest (he stands a little inside its reach)

var ring = null              # F2Ring
var pc = null                # PC3D
var hit_t := -9.0            # the last contact on the 3D's clock
var lens := Lens.new()       # the camera (F2Lens)
var _warm := false
var _seen := {}              # take + zone -> when the kick is on him (_on_him)


func until(at: float) -> void:
	while ring.plays() and pc.t < at - 0.001:
		await ring.frame


## a beat in the list of what was shown (PC3D.fired: the films, the probes); `ct` = its contact
func note(b: Dictionary, ct: float = -1.0) -> void:
	pc.fired.append(b.merged({"ct": ct if ct >= 0.0 else pc.t, "at": pc.t}))


# ---- strikes -----------------------------------------------------------------------------------------------------------
## one strike on the feet (and the fall it gives), or one on the ground: returns when it lands
func exchange(beats: Array) -> void:
	var b: Dictionary = beats[0]
	match str(b.kind):
		"count":   # a cut or a slam that ends it
			pc.fire(b)
			hit_t = pc.t
			return
		"ground":
			note(b)
			await ring.wait(ring.STRIKE_MS)
		"kick":
			await _kick(b, beats.slice(1))
		_:
			await _punch(b, beats.slice(1))
	if ring.plays() and int(b.get("dmg", 0)) > 0:
		Hit.burst(pc, 1 - int(b.k), _where(b), HF.size_of(int(b.dmg), bool(b.big)))


func _punch(b: Dictionary, falls: Array) -> void:
	var v2 = pc.stage.v2
	b.t = pc.t + float(LEAD_S[ring.s.range])
	for again in 2:
		v2.queue([b], pc.t, pc.t + PLAN_S)
		var late := 0.0   # a long take (a body shot winds up 0.8 s) planned to start before now would land after its own contact
		for e in v2.plan["tracks"][str(b.who)]:
			if str(e.get("kind", "")) == "punch":
				late = pc.t + 0.03 - float(e.t)
				break
		if late <= 0.0:
			break
		b.t += late
	hit_t = pc.fire(b)
	for c in falls:
		pc.fire(c)
	await until(hit_t + (BODY_LATE_S if str(b.move) == "body_hook" else 0.0))


## every kick's own moment of contact and its range, found before the first bout is seen: both are found by posing the man through the
## whole take, and it was done when he first threw it (EXEMOTION1: one picture of a man in the middle of a kick he had not started, his foot 50 cm off)
func warm() -> void:
	if _warm:
		return
	_warm = true
	for take in Takes.rows:
		for zone in ["HEAD", "BODY"]:
			_on_him(0, str(take), zone)
		for k in 2:
			Kick.gap(pc.stage, k, str(take))
	for k in 2:
		pc.stage.guard(k)


func _kick(b: Dictionary, falls: Array) -> void:
	var row: Dictionary = Takes.rows.get(str(b.move), {})
	if row.is_empty():
		note(b)
		await ring.wait(ring.STRIKE_MS)
		return
	var read: float = float(row.contact_s)
	var on: float = _on_him(int(b.k), str(b.move), str(b.zone))
	row.contact_s = on   # this kick's hit, its sound and the other man's answer come when the foot is on him
	pc.stage.v2.queue([], pc.t, pc.t + PLAN_S)
	hit_t = pc.fire(b)
	for c in falls:
		pc.fire(c)
	await until(hit_t)
	row.contact_s = read


## when a kick is ON him: the striking part furthest forward while it is at the height of what it hits. MDTakes' own contact is the
## furthest forward at any height: a teep's foot goes on travelling on its way down, 3 pictures after it was on his belly.
func _on_him(k: int, take: String, zone: String) -> float:
	var row: Dictionary = Takes.rows[take]
	var key := take + zone
	if _seen.has(key):
		return float(_seen[key])
	var bx: Dictionary = pc.stage.boxers[k]
	var at: float = float(row.contact_s)
	if zone != "LEGS" and (bx["ap"] as AnimationPlayer).has_animation(take):
		# S625, filmed: he is hit when the foot GETS there, not when it has slid its furthest (it stays on him 3 to 5 pictures, creeping
		# forward: the number came that much late). A kick to the head counts from the neck up; a take that never gets there from the hips.
		var lows: Array = [IdleMatch.pose_point(bx, take, float(row.start_s), "Hips").y * 0.95]
		if zone == "HEAD":
			lows.push_front(IdleMatch.pose_point(bx, take, float(row.start_s), "Head").y * 0.92)
		for low in lows:
			var path: Array = []   # [t, how far forward] while it is high enough
			var t := float(row.start_s)
			while t <= float(row.contact_s) + 0.001:
				for bone in Takes.PART[str(Takes.TAKES[take][1])]:
					var p: Vector3 = IdleMatch.pose_point(bx, take, t, bone)
					if p.y >= low:
						path.append([t, p.z])
				t += 1.0 / 60.0
			if path.is_empty():
				continue
			var best: float = path.map(func(x): return x[1]).max()
			at = float(path.filter(func(x): return x[1] >= best - THERE_M)[0][0])
			break
	_seen[key] = at
	return at


## the burst is where the foot / knee really is: the place on him nearest to it (the roundhouse take lands at his guard, not his ribs)
func _where(b: Dictionary) -> String:
	if str(b.kind) != "kick":
		return str(b.zone)
	var best := str(b.zone)
	var near := INF
	for z in ["HEAD", "BODY", "LEGS"]:
		var at: Vector3 = Hit.point(pc, 1 - int(b.k), z)
		for bone in ["LeftToes", "RightToes", "LeftLowerLeg", "RightLowerLeg"]:
			var d: float = (pc._bone(int(b.k), bone) as Vector3).distance_to(at)
			if d < near:
				near = d
				best = z
	return best


## the man knocked down has come to rest on the canvas (head low and still), or 3.5 s
func fallen(i: int) -> void:
	var low := 0.0
	var till: float = pc.t + 3.5
	var last: float = pc.t
	while ring.plays() and low < 0.45 and pc.t < till:
		await ring.frame
		low = low + (pc.t - last) if (pc._bone(i, "Head") as Vector3).y < 0.35 else 0.0
		last = pc.t


## the winner's take; no plan is left to take it from him
func win(b: Dictionary) -> void:
	pc.stage.v2.plan = {"tracks": {"a": [], "b": []}, "gap": [[pc.t, pc.stage.v2.pair.gap(), ""]], "counts": {}, "log": []}
	pc.fire(b)
	await ring.wait(2000.0)


## a knocked-out man stays down: his take holds its last picture (the player would stand him up when it ends)
func _lie() -> void:
	for i in 2:
		var ap: AnimationPlayer = pc.stage.boxers[i]["ap"]
		if pc._down(i) and ap.current_animation_position >= ap.current_animation_length - 0.3:   # before its last picture at any speed
			ap.speed_scale = 0.0


# ---- the ground --------------------------------------------------------------------------------------------------------
## a takedown, a pass, a sweep: GrappleMap from where they are to where the rules put them. Returns when they are there.
func down(b: Dictionary, snap: Dictionary, landed: Callable) -> void:
	var g = pc.ground
	var feet: bool = not g.active
	if feet and str(b.from) == "STANDING":
		(pc.stage.v2.pair as RefCounted).call("hold", SHOOT_M, float(pc.stage.v2.t) + SHOOT_S + 0.2)
		await until(pc.t + SHOOT_S)
		if not ring.plays():
			return
	var n0: Vector3 = (pc.stage.boxers[0]["node"] as Node3D).global_position
	var n1: Vector3 = (pc.stage.boxers[1]["node"] as Node3D).global_position
	g.fire(b, snap)
	if feet:
		_turn(g, n1 - n0)
		for i in 2:   # what they stood in is over: nothing of it comes back when they get up (the joiner is GrappleMap's now)
			pc.stage.guard(i)
		lens.ground()
	_shorten(g.player)
	var there: float = pc.t + _landing()
	note(b, there)
	await until(there)
	landed.call()
	var till: float = pc.t + 4.0
	while ring.plays() and g.active and not g.player.done() and pc.t < till:
		await ring.frame


## the mat turned so the men start on the line they stood on (GrappleMap lays every move the way it was recorded: they jumped round)
func _turn(g, line: Vector3) -> void:
	var c := CORE
	var j0: PackedVector3Array = g.poses[0].joints
	var j1: PackedVector3Array = g.poses[1].joints
	if j0.size() <= c or j1.size() <= c:
		return
	var now := j1[c] - j0[c]
	if str(g.played[-1].from) != "STANDING":   # a man already down: his head lies away from the other
		now = (g._pair().ax as Vector3) * (1.0 if int(g.top) == 0 else -1.0)
	now.y = 0.0
	line.y = 0.0
	if now.length() < 0.05 or line.length() < 0.05:
		return
	var mid := (j0[c] + j1[c]) * 0.5
	mid.y = 0.0
	var yaw := now.signed_angle_to(line, Vector3.UP)
	var at: Transform3D = Transform3D(Basis.IDENTITY, mid) * Transform3D(Basis(Vector3.UP, yaw), Vector3.ZERO) * Transform3D(Basis.IDENTITY, -mid) * (g.player.at as Transform3D)
	if float(g._worst(g.player.seq["frames"], at, g.player.get("_centre"))[0]) >= FENCE_M:
		g.player.at = at
		g.player.seek(0.0)
		Join.take(pc.stage, g.poses)


## a long recording goes from the pose on screen straight to the part that moves them: its first keys (the grips) are left out
func _shorten(p) -> void:
	var over: float = (_landing() - LONG_S) * float(p.speed)
	if over <= 0.0:
		return
	var keys: PackedFloat32Array = p.key_times()
	var frames: Array = p.seq["frames"]
	var k := 1
	while k < keys.size() - 2 and float(keys[k]) < over:
		k += 1
	p.play_frames([frames[0]] + frames.slice(k))


## how long until the move on the ground has brought them to the place (its last key is the place held)
func _landing() -> float:
	var p = pc.ground.player
	var k: PackedFloat32Array = p.key_times()
	return float(k[maxi(k.size() - 2, 0)]) / maxf(float(p.speed), 0.1)


## a hold tried: its sequence, the Lock's number while it is on; a hold he taps to stays on
func hold(b: Dictionary, snap: Dictionary) -> void:
	if (b.get("ids", []) as Array).is_empty():
		if bool(b.get("settle", false)) and pc.ground.active:
			pc.ground.fire(b, snap)   # HOLDS1: the Lock is off: back to the place they were in
		note(b)
		return
	pc.ground.fire(b, snap)
	var l: float = _landing() * (1.0 if bool(b.fin) else TAP_AT)
	note(b, pc.t + l)
	await until(pc.t + l)


## back to the feet: the stand-up plays, then the standing player has them where it left them
func up(b: Dictionary, snap: Dictionary) -> void:
	var g = pc.ground
	if not g.active:
		return
	g.fire(b, snap)
	note(b, pc.t + _landing())
	var last: Array = (g.player.seq["frames"] as Array).back()
	lens.rise((g.player.at as Transform3D).basis * ((last[1] as PackedVector3Array)[CORE] - (last[0] as PackedVector3Array)[CORE]))
	var till: float = pc.t + 4.0
	while ring.plays() and g.active and pc.t < till:
		if float(g.player.t()) >= float(g.player.length_s()) - 0.1:
			_stand_here(g)
		await ring.frame
	lens.risen()


func _stand_here(g) -> void:
	var a: Vector3 = _core(g, 0)
	var b: Vector3 = _core(g, 1)
	var line := Vector3(b.x - a.x, 0.0, b.z - a.z)
	if line.length() < 0.05:
		return
	var mid := Vector3(a.x + b.x, 0.0, a.z + b.z) * 0.5
	var half := line.normalized() * clampf(line.length(), 1.0, 1.4) * 0.5
	for i in 2:
		var at := mid + half * (-1.0 if i == 0 else 1.0)
		var n: Node3D = pc.stage.boxers[i]["node"]
		pc.stage.v2._home[i] = at
		n.position = Vector3(at.x, n.position.y, at.z)
	pc.stage.v2.pair.face(0.0)


static func _core(g, i: int) -> Vector3:
	return (g.poses[i].joints as PackedVector3Array)[CORE]


static var CORE: int = DB.joint("Core")


# ---- every frame, after PC3D has placed its lens ----------------------------------------------------------
func frame(delta: float) -> void:
	warm()
	_lie()
	lens.pc = pc
	lens.roof = ring.roof
	lens.frame(delta)
