extends RefCounted
## PRACTICE1 (S604): the practice room's DUMMY - our second man (mh_boxer_03, the second body: what slid on it in RINGMOVE1
## is what the room must hold), moved by the same FreeBoxer as the player, his mark the player. Like a fighting game's
## training dummy he does nothing until told (F1 / F2 / F3, or the switches below), and he always REACTS:
## - hit to the head / body: the bought reaction for that punch (pro_hit_by_*), its own hip travel carries him back;
## - three landed inside ROCK_S: he is rocked (the combo reaction, the longest travel);
## - covering (F3): every punch meets his guard (the block-hit take), counted BLOCKED;
## - jabbing (F1): a slow jab (his take at 0.6x: 0.83 s from his start to the touch) every JAB_EVERY_S when the player is in
##   his range, stepping in when he is not; the player's slip (Q / E / C / R) at its touch = SLIPPED;
## - moving (F2): one slow step every MOVE_EVERY_S, keeping 1.0-1.6 m.
## A sandbox: counters only, no rules, no save.

const FreeBoxer := preload("res://scripts/freeplay/FreeBoxer.gd")
const FreeTarget := preload("res://scripts/freeplay/FreeTarget.gd")

const HEAD := {"jab": "pro_hit_by_jab_v4_short", "cross": "pro_hit_by_cross_v1_short", "lead_hook": "pro_hit_by_hook_v1_short",
	"rear_hook": "pro_hit_by_hook_v3_short", "uppercut": "pro_hit_by_uppercut_v1", "overhand": "pro_hit_by_cross_v2_short"}
const BODY := "pro_hit_by_gutshot_v2_short"
const ROCK := "pro_hit_by_combo_v1_short"
const BLOCK_HIT := "pro_block_straight_hit_v1"
const ROCK_N := 3
const ROCK_S := 2.0
const JAB_EVERY_S := 2.2
const JAB_SPEED := 0.6
const JAB_FROM_M := Vector2(0.8, 1.02)   # he jabs from this far (hips to hips: the bought jab touches a head from ~0.95 m); nearer he steps out, further he steps in
const MOVE_EVERY_S := 1.6
const KEEP_M := Vector2(1.0, 1.6)

var boxer: FreeBoxer
var bx: Dictionary
var target: FreeTarget        # his body: the PLAYER's mark
var player: Node3D            # the player's body node
var player_boxer              # the player's FreeBoxer (is he slipping?)
var jabs := false
var moves := false
var covers := false
var head_hits := 0
var body_hits := 0
var rocks := 0
var blocks := 0
var his_jabs := 0
var his_landed := 0
var slips := 0
var reactions: Array = []     # [clock, clip] of every reaction played (tests)
var _recent: Array = []
var _jab_t := 1.0
var _move_t := 1.0
var _step_key := ""
var _rng := RandomNumberGenerator.new()


## `player_mark` = a FreeTarget on the player's body (the dummy faces it and measures his jab against it).
func _init(ring: Node3D, b: Dictionary, player_mark: Node3D, the_player_boxer) -> void:
	bx = b
	player_boxer = the_player_boxer
	player = player_mark.get("body")
	boxer = FreeBoxer.new(ring, b, player_mark)
	boxer.quiet = true
	boxer.snap = false
	boxer.punch_speed = JAB_SPEED
	boxer.step_speed = 0.8
	boxer.on_event = _his_punch
	target = FreeTarget.new()
	target.name = "DummyMark"
	ring.add_child(target)
	target.setup(b, react)
	_rng.seed = 604


## The player's punch met his body (FreeTarget.take_hit): what it did.
func react(zone: String, _power: float, kind: String, _from: Node3D) -> String:
	if covers or str(boxer.take.get("kind", "")) == "block":
		blocks += 1
		_show(BLOCK_HIT)
		return "blocked"
	var now: float = boxer.clock
	_recent = _recent.filter(func(t): return now - float(t) <= ROCK_S)
	_recent.append(now)
	if zone == "body" or kind == "body":
		body_hits += 1
	else:
		head_hits += 1
	if _recent.size() >= ROCK_N:
		rocks += 1
		_recent.clear()
		_show(ROCK)
	else:
		_show(BODY if zone == "body" or kind == "body" else str(HEAD.get(kind, HEAD["jab"])))
	return "landed"


func _show(clip: String) -> void:
	if not boxer.has(clip):
		return
	boxer.buffered = ""
	boxer._play(clip, "hit", "")
	reactions.append([snappedf(boxer.clock, 0.01), clip])


## His own jab's outcome at its touch.
func _his_punch(ev: Array) -> void:
	if str(ev[3]) == "landed" or str(ev[3]) == "blocked":
		his_landed += 1 if str(ev[3]) == "landed" else 0
	elif str(player_boxer.take.get("kind", "")) == "dodge":
		slips += 1
		ev[3] = "slipped"


func tick(delta: float) -> void:
	target.follow()
	var kind := str(boxer.take.get("kind", ""))
	var free := kind in ["wait", "guard", ""]
	if bool(boxer.held.get("fp_guard", false)) != covers and kind != "hit":
		boxer.hold("fp_guard", covers)
	if _step_key != "" and kind == "step":
		boxer.hold(_step_key, false)   # one step a time
		_step_key = ""
	var d := _dist()
	if jabs and free and not covers:
		_jab_t -= delta
		if _jab_t <= 0.0:
			if d > JAB_FROM_M.y:
				_one_step("fp_forward")
			elif d < JAB_FROM_M.x:
				_one_step("fp_back")
			else:
				boxer.press("fp_jab")
				his_jabs += 1
				_jab_t = JAB_EVERY_S
	elif moves and free:
		_move_t -= delta
		if _move_t <= 0.0:
			_move_t = MOVE_EVERY_S * _rng.randf_range(0.8, 1.3)
			if d > KEEP_M.y:
				_one_step("fp_forward")
			elif d < KEEP_M.x:
				_one_step("fp_back")
			else:
				_one_step(["fp_left", "fp_right", "fp_forward", "fp_back"][_rng.randi_range(0, 3)])
	boxer.tick(delta)


func _one_step(key: String) -> void:
	_step_key = key
	boxer.hold(key, true)
	_jab_t = maxf(_jab_t, 0.4)


func _dist() -> float:
	var me: Node3D = bx["node"]
	return Vector2(me.position.x - player.position.x, me.position.z - player.position.z).length()


func set_switch(what: String, on: bool) -> void:
	match what:
		"jabs":
			jabs = on
			_jab_t = 0.8
		"moves":
			moves = on
			_move_t = 0.5
		"covers":
			covers = on
