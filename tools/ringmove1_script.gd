extends SceneTree
## RINGMOVE1 (S601, ops/research/TASK_RINGMOVE1.md; owner 5 Dec "Yes, film first"): TWO MEN MOVING ON THE RING BETWEEN
## EXCHANGES, by standing orders - the question is only whether the walking takes we own hold up with two men. Nothing in
## scripts/ is changed or wired: each man is FREE PLAY's own mover (scripts/freeplay/FreeBoxer.gd, its keys and WALK7's st_*_g
## takes, the join smoother, RootPath) and this script only HOLDS HIS KEYS, as a player would, and tells him where to look.
## METHOD (CLAUDE.md 8): no fix layer. A turn comes from steps: the place a man faces (his "mark", FreeBoxer's bag) is moved to
## the other man only when he STARTS a step, so he never spins on the spot while both feet are down.
## Orders (A's; B answers, 0.3 s late; each man's speed is the takes' own step rate - one 0.6 s step at a time):
##   press   A walks B down (in when over 1.35 m); B keeps 1.6-2.0 m, gives ground, circles off the ropes
##   long    A keeps 1.6-1.9 m; B steps in, waits, leaves on a seeded plan
##   circle  A moves to his lead side (his left) round B at 1.6-1.9 m; B turns to face and cuts him off (steps the same way)
##   hold    both wait at 1.6-1.9 m, small adjustments only, LIVEGUARD2's hand events (the no-hold ones) while waiting
## Headless:  <godot> --headless --audio-driver Dummy --fixed-fps 30 --path . --script res://tools/ringmove1_script.gd --
##            order=press secs=10 [out=<dir>]   -> RINGMOVE1_SCRIPT lines + <out>/<order>_track.json (every drawn frame)
## The film (tools/ringmove1_film.gd) builds the same Duo and Orders and films them.

const FreeBoxer := preload("res://scripts/freeplay/FreeBoxer.gd")
const BoxerBuild := preload("res://scripts/fight3d/BoxerBuild.gd")
const FightClips := preload("res://scripts/fight3d/FightClips.gd")
const RingSet := preload("res://scripts/fight3d/RingSet.gd")
const MEN := ["res://assets/models/metahuman/mh_boxer_01.glb", "res://assets/models/metahuman/mh_boxer_03.glb"]
const ORDERS := ["press", "long", "circle", "hold"]
const SEEDS := {"press": 601, "long": 602, "circle": 603, "hold": 604}
const START_GAP_M := 1.75
const REACT_S := 0.3
const STEP_M := 0.2          # foot_db travel of every st_*_g take
const ROPE_R := 1.75         # a man whose next step would end past this from the middle has the ropes at his back
const CIRCLE_KEEP_S := 1.8
const FACE_STEP_DEG := 12.0
const BONES := {"la": "foot_l|LeftFoot", "ra": "foot_r|RightFoot", "lb": "ball_l|LeftToes", "rb": "ball_r|RightToes",
	"hips": "pelvis|Hips", "head": "head|Head", "lh": "hand_l|LeftHand", "rh": "hand_r|RightHand"}
## LIVEGUARD2's hand events that need no hold (docs/LIVEGUARD2_RESULT.md): [take, start s, length s]
const EVENTS := {"reach": ["pro_idle_fidget_v8", 0.47, 0.60], "drop": ["pro_idle_really_tired_v1", 3.20, 0.60],
	"tap": ["st_idle", 0.67, 0.70]}
const FreeKeysW := "st_wait_f"   # FreeKeys.WAIT
const EVENT_GAP_S := Vector2(1.2, 3.4)   # film: 4.4 events a 10 s a man, median gap 1.7 s
## the kind FreeBoxer plays an event as (Orders.event_kind, arg event_kind=): "guard" = the body stays where he stands (the
## default: a hold); "wait" = with the take's own hip path on the body - it carried the men 0.3 m apart and still popped
## (headless trial S601: both pop the feet 9-16 cm on the event's first frame; LIVEGUARD2 played them in its own player)


## The fight's ring with two men on FREE PLAY's mover (FreeRing's stage, two boxers, no bag, no lens).
class Duo extends "res://scripts/freeplay/FreeRing.gd":
	var men: Array = []      # FreeBoxer x2
	var marks: Array = []    # where each man looks (FreeBoxer's bag)
	var orders                # Orders, ticked before the men
	var rec: Array = []
	var recording := false
	var _ids: Array = []
	var _last_pf := -1
	var _take_was: Array = [null, null]

	func setup(_spec: Dictionary = {}) -> void:
		var ring := RingSet.new()
		ring.name = "RingSet"
		add_child(ring)
		ring.build(RING_M, APRON_M)
		_ring_side = ring.ring_side
		for e in ring.find_children("*", "WorldEnvironment", true, false):
			(e as WorldEnvironment).environment.glow_enabled = false   # owner S597: no glow anywhere
		var was := FightClips.untouched
		FightClips.untouched = true
		for i in 2:
			boxers.append(BoxerBuild.build(self, {"glb": MEN[i], "corner": ["red", "blue"][i]}, i))
		FightClips.untouched = was
		for i in 2:
			_layers_off(boxers[i])
			var m := Node3D.new()
			m.name = "Mark%d" % i
			add_child(m)
			marks.append(m)
			var b := FreeBoxer.new(self, boxers[i], m)
			b.quiet = true
			men.append(b)
		boxer = men[0]
		bag = marks[0]
		place(Vector3(0.0, 0.0, -START_GAP_M * 0.5), Vector3(0.0, 0.0, START_GAP_M * 0.5))
		process_priority = 10   # WALK3: after the AnimationPlayers have advanced (FreeRing's order)
		for i in 2:
			var sk: Skeleton3D = boxers[i]["skel"]
			var ids := {}
			for k in BONES:
				for n in str(BONES[k]).split("|"):
					if sk.find_bone(n) >= 0:
						ids[k] = sk.find_bone(n)
						break
			_ids.append(ids)
		for i in 2:
			(boxers[i]["skel"] as Skeleton3D).skeleton_updated.connect(_drawn.bind(i))

	func node(i: int) -> Node3D:
		return boxers[i]["node"]

	func place(a: Vector3, b: Vector3) -> void:
		for i in 2:
			var at := a if i == 0 else b
			node(i).position = at
			men[i].home = at
			marks[i].position = b if i == 0 else a
			men[i].held = {}
			men[i].face_bag(0.0)
			men[i].wait()

	func _on_finished(_name: StringName, who: int) -> void:
		men[who].finished()

	func _process(delta: float) -> void:
		if orders != null:
			orders.tick(delta)
		for i in 2:
			men[i].tick(delta)

	## every drawn frame, once BOTH skeletons have drawn it: both men as DRAWN
	var _upd := [-1, -1]
	func _drawn(who: int) -> void:
		_upd[who] = Engine.get_process_frames()
		if not recording or _upd[0] != _upd[1] or _upd[0] == _last_pf:
			return
		_last_pf = _upd[0]
		var f := {"pf": _last_pf, "t": snappedf(float(men[0].clock), 0.0001), "men": []}
		for i in 2:
			var sk: Skeleton3D = boxers[i]["skel"]
			var x := sk.global_transform
			var m := {"root": _v(node(i).global_position), "yaw": snappedf(node(i).rotation.y, 0.0001),
				"clip": str(men[i].take.get("clip", "")), "kind": str(men[i].take.get("kind", "")),
				"start": not is_same(men[i].take, _take_was[i]), "key": orders.key[i] if orders != null else "",
				"at": snappedf((boxers[i]["ap"] as AnimationPlayer).current_animation_position, 0.0001)}
			_take_was[i] = men[i].take
			for k in _ids[i]:
				m[k] = _v(x * sk.get_bone_global_pose(_ids[i][k]).origin)
			f["men"].append(m)
		rec.append(f)

	static func _v(p: Vector3) -> Array:
		return [snappedf(p.x, 0.0001), snappedf(p.y, 0.0001), snappedf(p.z, 0.0001)]


## The standing orders: which key each man holds, frame by frame, and where he looks.
class Orders extends RefCounted:
	var duo
	var order := "press"
	var rng := RandomNumberGenerator.new()
	var key: Array = ["", ""]
	var clock := 0.0
	var hist: Array = []          # [clock, A's root] - B sees A REACT_S late
	var b_plan := ""              # long: B's current intent (in / wait / out)
	var b_plan_until := 0.0
	var ev_next: Array = [0.0, 0.0]
	var ev_until: Array = [-1.0, -1.0]
	var events: Array = []        # [clock, man, kind]
	var event_kind := "guard"
	var control_man := 0          # control: which man walks (arg control_man=1 = B, mh_boxer_03)
	var circ_dir: Array = ["", ""]
	var circ_until: Array = [-1.0, -1.0]
	var _was: Array = [null, null]

	func _init(the_duo, the_order: String) -> void:
		duo = the_duo
		order = the_order
		rng.seed = int(SEEDS.get(order, 600))
		for i in 2:
			ev_next[i] = rng.randf_range(EVENT_GAP_S.x, EVENT_GAP_S.y)
		if order == "control":   # the mover looks at a point 60 m ahead (walk_ruler's FAR): straight lines, no turn
			var o := 1 - control_man
			duo.marks[control_man].position = pos(control_man) + (pos(control_man) - pos(o)).normalized() * -60.0

	func pos(i: int) -> Vector3:
		var p: Vector3 = duo.node(i).position
		return Vector3(p.x, 0.0, p.z)

	## what man i sees of the other: B sees A as A stood REACT_S ago
	func seen(i: int) -> Vector3:
		if i == 0:
			return pos(1)
		var want := clock - REACT_S
		var best: Vector3 = hist[0][1] if not hist.is_empty() else pos(0)
		for h in hist:
			if float(h[0]) <= want:
				best = h[1]
		return best

	func tick(delta: float) -> void:
		clock += delta
		hist.append([clock, pos(0)])
		while hist.size() > 2 and float(hist[1][0]) < clock - REACT_S - 0.1:
			hist.pop_front()
		for i in 2:
			var m = duo.men[i]
			# he turns only with a step: his mark moves to the other man when one of his steps starts
			if not is_same(m.take, _was[i]):
				_was[i] = m.take
				if str(m.take.get("kind", "")) == "step" and order != "control":
					duo.marks[i].position = seen(i)
			var k := _decide(i)
			key[i] = k
			var held := {}
			for a in ["fp_forward", "fp_back", "fp_left", "fp_right"]:
				held[a] = a == k
			m.held = held
			_hand_event(i)

	## the step man i would take with key k: where he ends
	func after(i: int, k: String) -> Vector3:
		var p := pos(i)
		var yaw: float = duo.node(i).rotation.y
		var fwd := Vector3(sin(yaw), 0.0, cos(yaw))
		var lft := Vector3(cos(yaw), 0.0, -sin(yaw))
		match k:
			"fp_forward": return p + fwd * STEP_M
			"fp_back": return p - fwd * STEP_M
			"fp_left": return p + lft * STEP_M
			"fp_right": return p - lft * STEP_M
		return p

	func gap(i: int) -> float:
		return pos(i).distance_to(seen(i))

	func facing_off(i: int) -> float:
		var to := seen(i) - pos(i)
		var yaw: float = duo.node(i).rotation.y
		return rad_to_deg(absf(angle_difference(yaw, atan2(to.x, to.z))))

	## keep a band: in when too far, out when too near; when out would reach the ropes, circle to the side nearer the middle
	func band(i: int, lo: float, hi: float) -> String:
		var d := gap(i)
		if d > hi:
			return "fp_forward"
		if d < lo:
			if after(i, "fp_back").length() < ROPE_R:
				return "fp_back"
			return off_ropes(i)
		return ""

	## off the ropes: the side nearer the middle, kept for CIRCLE_KEEP_S once chosen (no left-right dither)
	func off_ropes(i: int) -> String:
		if clock < float(circ_until[i]):
			return str(circ_dir[i])
		circ_dir[i] = "fp_left" if after(i, "fp_left").length() < after(i, "fp_right").length() else "fp_right"
		circ_until[i] = clock + CIRCLE_KEEP_S
		return str(circ_dir[i])

	## his order's key; when it is "stand" but the other man has gone more than FACE_STEP_DEG off his line, a side step toward
	## him (he turns only with steps)
	func _decide(i: int) -> String:
		var k := _order_key(i)
		if k == "" and order != "control" and facing_off(i) > FACE_STEP_DEG:
			var to := seen(i) - pos(i)
			var yaw: float = duo.node(i).rotation.y
			return "fp_left" if to.dot(Vector3(cos(yaw), 0.0, -sin(yaw))) > 0.0 else "fp_right"
		return k

	func _order_key(i: int) -> String:
		var d := gap(i)
		match order:
			"press":
				if i == 0:
					return "fp_forward" if d > 1.35 and after(0, "fp_forward").length() < ROPE_R + 0.3 else ""
				if pos(1).length() > ROPE_R - 0.1 and d < 2.0:
					return off_ropes(1)
				return band(1, 1.6, 2.0)
			"long":
				if i == 0:
					return band(0, 1.6, 1.9)
				if clock >= b_plan_until:
					var roll := rng.randf()
					b_plan = "in" if roll < 0.4 else ("out" if roll < 0.7 else "wait")
					b_plan_until = clock + rng.randf_range(1.4, 2.8)
				match b_plan:
					"in": return band(1, 1.1, 1.3)
					"out": return band(1, 2.0, 2.3)
				return band(1, 1.3, 2.3)
			"circle":
				if i == 0:
					var k := band(0, 1.6, 1.9)
					if k != "":
						return k
					return "fp_left" if after(0, "fp_left").length() < ROPE_R else band(0, 1.6, 1.7)
				var kb := band(1, 1.4, 1.75)
				if kb != "":
					return kb
				# A has gone round to B's right (he moved to his own left): B cuts him off, a step to B's right
				return "fp_right" if facing_off(1) > 6.0 else ""
			"control":
				# the control arm: A alone on fixed takes, his mark never moves (no turn), B stands; nothing of the orders
				if i != control_man:
					return ""
				for row in [[4.0, "fp_right"], [8.0, "fp_left"], [11.0, "fp_forward"], [14.0, "fp_back"]]:
					if clock < float(row[0]):
						return str(row[1])
				return ""
			"hold":
				var lo := 1.5
				var hi := 2.0
				if d > hi or d < lo:
					return band(i, 1.6, 1.9)
				return ""
		return ""

	## hold: LIVEGUARD2's no-hold hand events while he waits (played as FreeBoxer's "guard" kind, back to the wait at its end)
	func _hand_event(i: int) -> void:
		if order != "hold":
			return
		var m = duo.men[i]
		var kind := str(m.take.get("kind", ""))
		if ev_until[i] > 0.0 and clock >= ev_until[i]:
			ev_until[i] = -1.0
			if kind != "step" and str(m.take.get("clip", "")) != FreeKeysW:
				m.wait()
			return
		if kind != "wait" or str(m.take.get("clip", "")) != FreeKeysW or key[i] != "" or clock < ev_next[i]:
			return
		var names := EVENTS.keys()
		var pick: String = names[rng.randi_range(0, names.size() - 1)]
		var e: Array = EVENTS[pick]
		ev_next[i] = clock + rng.randf_range(EVENT_GAP_S.x, EVENT_GAP_S.y) + float(e[2])
		if not m.has(str(e[0])):
			events.append([snappedf(clock, 0.01), i, pick + " (missing)"])
			return
		m._play(str(e[0]), event_kind, "", Vector2.ZERO, 1.0, float(e[1]))
		ev_until[i] = clock + float(e[2])
		events.append([snappedf(clock, 0.01), i, pick])


var duo
var orders


func _initialize() -> void:
	var order := "press"
	var secs := 10.0
	var out := "user://ringmove1"
	for a in OS.get_cmdline_user_args():
		var s := str(a)
		if s.begins_with("order="): order = s.substr(6)
		elif s.begins_with("secs="): secs = float(s.substr(5))
		elif s.begins_with("out="): out = s.substr(4)
	DirAccess.make_dir_recursive_absolute(out)
	duo = Duo.new()
	duo.with_picture = false
	root.add_child(duo)
	await process_frame   # in the tree before BoxerBuild reads global transforms
	duo.setup()
	for i in 15:
		await process_frame
	orders = Orders.new(duo, order)
	for a in OS.get_cmdline_user_args():
		if str(a).begins_with("event_kind="):
			orders.event_kind = str(a).substr(11)
		if str(a).begins_with("control_man="):
			orders.control_man = int(str(a).substr(12))
			orders._init(duo, order)
	duo.orders = orders
	duo.recording = true
	var frames := int(round(secs * 30.0))
	for i in frames:
		await process_frame
	duo.recording = false
	save_track(duo, orders, out.path_join("%s_track.json" % order))
	quit(0)


static func save_track(the_duo, the_orders, path: String) -> void:
	var steps := [0, 0]
	for f in the_duo.rec:
		for i in 2:
			if f["men"][i]["start"] and f["men"][i]["kind"] == "step":
				steps[i] += 1
	var fa := FileAccess.open(path, FileAccess.WRITE)
	fa.store_string(JSON.stringify({"order": the_orders.order, "fps": 30, "frames": the_duo.rec, "events": the_orders.events}))
	fa.close()
	print("RINGMOVE1_SCRIPT order=%s frames=%d steps A=%d B=%d events=%d track=%s" % [the_orders.order, the_duo.rec.size(),
		steps[0], steps[1], the_orders.events.size(), path])
