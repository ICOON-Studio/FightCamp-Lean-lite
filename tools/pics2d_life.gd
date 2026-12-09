extends "res://tools/pics2d_bob.gd"
## THINKLIFE1 (S596, ops/research/TASK_THINKLIFE1.md): the men are ALIVE while the player thinks. Owner, 3 Dec: "the fighters do
## need to be alive when player things maybe let exchange some punches"; "make it look real, the fighters as i asked can hop
## while player thinks". Each run here is ONE wait move done by both men at once on the guard spots at Long; layers=1 solo=1
## cuts each man into his own layer (life_<move>_blue / _red), and the ring (Fight4Life.gd) plays each man's moves on his own
## clock, by his style - never in step with the other.
## TWO KINDS OF RUN:
##   the game's own wait vocabulary (scripts/fight3d/v2/ChoreoWait.gd BEATS / FIDGETS, GuardLife.gd KINDS - tuned on the 3D
##   films S503-S531 with the critics: "a pawing lead hand (20-30 cm out and back, 6-8 frames) every 1.5-3 s, a feint every
##   2-4 s", "a pressure fighter and an out-boxer should wait differently"): the paw, four feints, three Punch Pro fidgets,
##   two weaves - each from the guard, through the player's join, and back home with JOIN_HOME (the feint run's own way).
##   a RHYTHM layer over the held guard (the Bob modifier of pics2d_bob.gd, widened here: heels, chest, head): hop (the out-
##   fighter on his toes, ~2.2 a second), stalk (the pressure fighter flat-footed, the weight rocking front foot to back,
##   the shoulders rolling), sit (the counter-puncher still and sitting, breathing). Feet pinned: the toes never move.
##   same command as pics2d_anim.gd with --script res://tools/pics2d_life.gd -- <out_dir> art=toon set=m south=blue layers=1 solo=1 [only=life_hop,...]
## Prints LIFE_GATE <run>: toes and head movement per man.

## [clip, to_s (the take is pulled home from here; 0 = played whole), kind, picture times]
const TAKES := {
	"paw": ["pro_left_jab_b", 0.20, "feint", [0.0, 0.07, 0.13, 0.20, 0.27, 0.36, 0.46]],
	"jabfeint": ["pro_left_jab_b", 0.12, "feint", [0.0, 0.06, 0.12, 0.19, 0.27, 0.37]],
	"crossfeint": ["pro_right_cross", 0.15, "feint", [0.0, 0.07, 0.15, 0.22, 0.30, 0.40]],
	"bodyfeint": ["pro_body_shot", 0.24, "feint", [0.0, 0.08, 0.16, 0.24, 0.32, 0.42, 0.52]],
	# THINKLIFE4 round 3 (critic, r2: the pressure fighter "leans back with both gloves high, as if slipping a punch nobody threw
	# ... a stalker should sink and come forward"): the level change is now the rig's own - the guard held, the knees bend and
	# the chin tucks, out and home (LEVEL_RIG); the weave clip is no longer used for it
	"level": ["", 0.0, "rig", [0.0, 0.07, 0.14, 0.21, 0.28, 0.36, 0.44, 0.52]],
	"fidget2": ["pro_idle_fidget_v2", 0.0, "fidget", [0.0, 0.08, 0.16, 0.24, 0.32, 0.40, 0.48, 0.56, 0.64, 0.72, 0.84, 0.96]],
	"fidget7": ["pro_idle_fidget_v7", 0.0, "fidget", [0.0, 0.09, 0.18, 0.27, 0.36, 0.45, 0.54, 0.63, 0.72, 0.81, 0.90, 0.99, 1.08, 1.2, 1.32]],
	"fidget3": ["pro_idle_fidget_v3", 0.0, "fidget", [0.0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.92, 2.04]],
	"weave_l": ["pro_left_weave", 0.0, "defence", [0.0, 0.08, 0.16, 0.24, 0.32, 0.40, 0.48, 0.56, 0.64, 0.72, 0.80, 0.88, 1.0, 1.12]],
	"weave_r": ["pro_right_weave", 0.0, "defence", [0.0, 0.08, 0.16, 0.24, 0.32, 0.40, 0.48, 0.56, 0.64, 0.72, 0.80, 0.88, 1.0, 1.12]],
	# THINKLIFE2 (S596 critic: "no reaction when the other paws"): the start of a cover and of a pull, 3 pictures out and home
	"flinch": ["pro_idle_to_block", 0.2, "defence", [0.0, 0.06, 0.12, 0.18, 0.26, 0.36, 0.48]],
	"pull": ["pro_back_dodge", 0.18, "defence", [0.0, 0.06, 0.12, 0.18, 0.26, 0.36, 0.48]],
}
## THINKLIFE2 (S596 critic: "feet bolted, no micro-steps"): the step takes (pics2d_anim_more STEPS) done by BOTH men at once,
## each cut to his own layer - row -> [step, the range it ends on (m in from Long), ranged (pics2d_anim_more._step_run)].
## The ring chains two (in then back out, or out then back in), so a man always comes back to his range's spot.
const STEPRUNS := {
	"in3": ["step_in", 0.0, false],        # from a step outside Long onto Long
	"in2": ["step_in", RANGE_MID_M, true],   # Long -> Mid
	"in1": ["step_in", RANGE_INSIDE_M, true],   # Mid -> Close
	"out4": ["back_off", 0.0, false],      # Long -> a step outside
	"out3": ["back_off", RANGE_LONG_M, true],   # Mid -> Long
	"out2": ["back_off", RANGE_MID_M, true],    # Close -> Mid
}
## THINKLIFE3 (THINKLIFE2's "circling: the out-fighter circles"; the S596 frame critic: "nobody circles"): the v2 side-step
## takes on our rig (scripts/fight3d/v2/StepClips.gd REFIT st_l_m / st_r_m: Mixamo Medium_Left / Medium_Right_Boxing_Side_Step,
## refitted onto the guard's stance, ~0.34 m each) done by BOTH men at once and cut one man a layer, as STEPRUNS. The body is
## carried across the ring line (toward or away from the camera) by the share of the take's own hip travel; sider starts
## where sidel ended, so the pair brings him home. row -> [take, starts where this take ended (or "")]
const SIDERUNS := {"sidel": ["st_l_m", ""], "sider": ["st_r_m", "st_l_m"]}
## THINKLIFE4 (S596, the frame critic on THINKLIFE3's six rounds, feet and ground 3/10 every round: "feet planted for seconds
## with only the hips swaying", "no heel ever lifts", "the out-fighter is never on his toes", "every move returns to the same
## key pose"): each loop is now SEVERAL beats long, its waves on the whole loop's phase P (0..TAU over the loop, so it closes),
## the feet worked by tools/pics2d_life_rig.gd (heels rolled about the ball, each foot its own):
##   hop - the out-fighter ON HIS TOES the whole time: both heels up (lead 4, rear 5 cm; the body rises with them) and 2.5 cm more, ~2.2 bounces
##     a second, the knees giving on each landing, the weight drifting front to back once a loop (the light foot's heel
##     higher), each bounce its own size (the critic: "a toe bounce at 1.6-2.2 Hz, heels off the canvas most of the time").
##   stalk - the pressure fighter flat-footed, the weight ROCKING front to back 7 cm: the rear heel peels up 5 cm as the
##     weight goes forward (the toe stays), the lead heel 1.5 cm as it comes back, the knees bending more at each end; two
##     rocks a loop, the second smaller ("a front-to-back rock of 1.2-1.8 s ... the knee bend changing a few pixels").
##   sit - the counter-puncher sitting on his back foot, the lead heel light (1.5 cm), breathing; two breaths a loop.
## Each base loop has a second take (row + "2", JITTER): the guard a little higher or lower, the head turned, the hips off -
## the offset rises from nothing at the loop's first picture and goes back to nothing at its end (no pop), so no two
## cycles look the same and the plain guard shows only at the seams ("no two beats start on the same picture").
## (THINKLIFE4 round 2: see the note under LOOPS - the loops are short again.)
## keys: cycle s (the whole loop), n pictures, beats (bounces / rocks / breaths in it), up = hips rise on the toes,
## dip = knees give, heel = [lead, rear] heels up all the time, bounce = heel lift on each bounce, sway = the rock forward (+)
## or sit back (-), shift = the weight's slow drift front to back once a loop, rear_up / lead_up = a heel lifting with the rock,
## roll = shoulders turn, nod = head tips, drop = the lead hand hangs (tired), amp = each beat's own size.
const LOOPS := {
	"hop": {"cycle": 0.92, "n": 20, "beats": 2, "up": 0.026, "dip": 0.038, "heel": [0.022, 0.05], "bounce": 0.02, "sway": 0.015,
		"shift": 0.03, "roll": 4.0, "nod": 2.5, "amp": [1.0, 0.8]},
	"stalk": {"cycle": 1.0, "n": 16, "beats": 1, "dip": 0.02, "knee": 0.015, "sway": 0.07, "rear_up": 0.05, "lead_up": 0.018,
		"roll": 6.0, "nod": 3.5},
	"sit": {"cycle": 1.5, "n": 12, "beats": 1, "dip": 0.022, "sway": -0.02, "heel": [0.015, 0.0], "bounce": 0.006,
		"roll": 3.0, "nod": -3.5},
	# THINKLIFE2 (the brief: "tired men slow to ~1.2 bounces a second and drop the lead hand a little"): drop = rad the lead
	# upper arm hangs lower (~0.2 rad = the glove ~9 cm down), breathing deeper
	"hopt": {"cycle": 0.83, "n": 14, "beats": 1, "up": 0.012, "dip": 0.028, "heel": [0.015, 0.025], "bounce": 0.012,
		"sway": 0.012, "roll": 2.5, "nod": 2.0, "drop": 0.28},
	"stalkt": {"cycle": 1.4, "n": 16, "beats": 1, "dip": 0.022, "knee": 0.01, "sway": 0.035, "rear_up": 0.025, "lead_up": 0.0,
		"roll": 3.5, "nod": 2.5, "drop": 0.28},
	"sitt": {"cycle": 1.9, "n": 14, "beats": 1, "dip": 0.024, "sway": -0.015, "heel": [0.01, 0.0], "bounce": 0.004,
		"roll": 2.0, "nod": -3.0, "drop": 0.28},
}
## the loops stay about as long as THINKLIFE1-3's cycles (hop 2 bounces 0.92 s, stalk one rock 1.0 s, sit one breath 1.5 s):
## the plan (Fight4Life) changes over between two loops, so its timing (stays, follows, answers) is the one the critics
## scored. Round 1 tried 3-bounce / 2-rock loops (1.4-3 s): a man staying or following then held whole long loops and the
## lone moves fell to 3 a minute, the answers to 1 (tests/fight4_life_check.gd reacts) - so the variety comes from the
## second takes, not from long loops. The heels' standing lift eases in and out at the seam (HEEL_EASE of the loop), so the
## guard picture a move starts from meets the loop with no heel pop.
const HEEL_EASE := 0.18
## the second take of each base loop: [hips forward m, hips down m, head turn deg, lead drop rad, rear drop rad, size] at the
## top of the envelope (0.5 (1 - cos P)); the first take gets the BASE_JITTER the other way round
const JITTER := {"hop": [0.02, 0.012, 5.0, 0.10, -0.06, 0.8], "stalk": [-0.025, -0.008, -4.0, -0.08, 0.06, 0.7], "sit": [0.015, 0.015, 6.0, 0.12, -0.05, 1.2]}
const BASE_JITTER := {"hop": [-0.012, -0.006, -3.0, -0.06, 0.04, 1.0], "stalk": [0.015, 0.01, 3.0, 0.06, -0.04, 1.0], "sit": [-0.01, -0.008, -4.0, -0.07, 0.04, 1.0]}
const LAG := 0.6   # rad of a beat the shoulders and head trail the hips
const TOE_M := 0.02      # bar: a toe this near where the guard has it (the heels roll about the ball now: the toe stays)
const HEAD_M := 0.10     # bar: the head inside this of the guard's (a rhythm, not a duck)
## THINKLIFE4: the boots held on the canvas in the takes and steps (tools/pics2d_life_rig.gd pin). The critic: "lift <= 6-10 px
## for <= 0.15 s, then plant", "a boot never floats 30-50 px over its shadow". At the ring's scale (152 px a metre in the 480 px
## pictures, ~200 px a metre on the 960 px stills) 1.2 cm is 2 px, 3 cm 6 px. [cap m, plant the rear foot, rear glove at the
## chin, knees bent m]. Feints and the paw: the front foot slides, the rear one stays, one hand works ("a real paw moves only
## the lead hand while the rear glove stays at the chin"). Steps: a low glide, the knees bent ("the rear leg locked straight
## reads as a lunge").
const PIN := {"paw": [0.012, true, true, 0.012], "jabfeint": [0.012, true, true, 0.012], "level": [0.012, true, true, 0.0],
	"crossfeint": [0.015, false, false, 0.01], "bodyfeint": [0.015, true, true, 0.01], "fidget2": [0.015, false, false, 0.0],
	"fidget3": [0.015, false, false, 0.0], "fidget7": [0.015, false, false, 0.0], "weave_l": [0.015, false, false, 0.0],
	"weave_r": [0.015, false, false, 0.0], "flinch": [0.015, true, false, 0.0], "pull": [0.015, true, false, 0.0]}
const STEP_PIN := [0.03, false, false, 0.018]
## the rig's level change: at the bottom (t = half of 0.52 s) hips down m, chin tucked deg, shoulders turned deg
const LEVEL_RIG := [0.07, 9.0, 5.0]
const LIFT_BAR := 0.005   # m over the cap the gate allows (the solve's own slack)


const LifeRig := preload("res://tools/pics2d_life_rig.gd")
const Travel := preload("res://tools/pics2d_life_travel.gd")   # THINKLIFE5: feet that travel (hop2 shuffle, stalk2 creep, marks)

var lifes: Array = []

## FEETFIX1 (S610): every take re-keyed first - toes no lower than level (tools/feetfix1_rekey.gd) - so the re-keys and records after
func _setup() -> bool:
	if not await super._setup():
		return false
	for i in 2:
		print("FEETFIX1_TOES %s %s" % [["red", "blue"][i], preload("res://tools/feetfix1_rekey.gd").every_clip(stage.boxers[i]["ap"], stage.boxers[i]["skel"])])
	return true


func _run() -> void:
	if _arg("layers", "0") == "1":   # pics2d_anim._run's own set-up (this _run replaces it): the part mask and the solo views
		layer_mask = LMask.new(root, stage, cam, sv)
		if _arg("solo", "0") == "1":
			for i in 2:
				var v := SubViewport.new()
				v.size = sv.size
				v.transparent_bg = true
				v.msaa_3d = sv.msaa_3d
				v.render_target_update_mode = SubViewport.UPDATE_ALWAYS
				v.world_3d = cam.get_world_3d()
				root.add_child(v)
				var c := Camera3D.new()
				c.environment = cam.environment
				c.attributes = cam.attributes
				v.add_child(c)
				solo_sv.append([v, c])
	for i in 2:
		var skel: Skeleton3D = stage.boxers[i]["skel"]
		var b = LifeRig.new()
		b.name = "ThinkLife"
		b.hips = skel.find_bone("Hips")
		b.head = skel.find_bone("Head")
		b.chest = skel.find_bone("Chest")
		b.neck = skel.find_bone("Neck")
		b.toes = [skel.find_bone("LeftToes"), skel.find_bone("RightToes")]
		b.arms = [[skel.find_bone("LeftUpperArm"), skel.find_bone("LeftLowerArm")], [skel.find_bone("RightUpperArm"), skel.find_bone("RightLowerArm")]]
		b.rear_arm = ["RightShoulder", "RightUpperArm", "RightLowerArm", "RightHand"].map(func(n): return skel.find_bone(n))
		for leg in [["LeftUpperLeg", "LeftLowerLeg", "LeftFoot"], ["RightUpperLeg", "RightLowerLeg", "RightFoot"]]:
			b.legs.append((leg as Array).map(func(n): return skel.find_bone(str(n))))
		skel.add_child(b)
		lifes.append(b)
	for key in LOOPS:
		if _want("life_" + str(key)):
			await _loop_run(str(key), "life_" + str(key), BASE_JITTER.get(key, []))
		if JITTER.has(key) and _want("life_" + str(key) + "2") and not Travel.TRAVEL.has(str(key) + "2"):
			await _loop_run(str(key), "life_" + str(key) + "2", JITTER[key])
	for key in Travel.TRAVEL:
		if _want("life_" + str(key)):
			var tv: Array = Travel.TRAVEL[key]
			var jk := str(tv[1])
			await _loop_run(str(tv[0]), "life_" + str(key), JITTER.get(tv[0], []) if jk == "2" else BASE_JITTER.get(tv[0], []) if jk == "1" else [], tv[2])
	for key in TAKES:
		if _want("life_" + str(key)):
			await _take_run(str(key), "life_" + str(key))
	for key in STEPRUNS:
		if _want("life_" + str(key)):
			await _step_both(str(key), "life_" + str(key))
	for key in SIDERUNS:
		if _want("life_" + str(key)):
			await _side_both(str(key), "life_" + str(key))
	_finish()


func _life_off() -> void:
	for b in lifes:
		b.off()


## one rhythm picture at time t: each man the same wave (each is cut into his own layer; the ring sets the phases).
## jit: [hips forward, hips down, head turn deg, lead drop, rear drop] at the top of the loop's envelope.
func _life_at(L: Dictionary, t: float, jit: Array = [], spec: Array = []) -> void:
	var P := TAU * t / float(L.cycle)
	var nb := int(L.get("beats", 1))
	var amps: Array = L.get("amp", [1.0])
	var k := clampi(int(floor(t / float(L.cycle) * nb)), 0, nb - 1)
	var p := P * nb                      # the beat's own phase
	var sz: float = float(jit[5]) if jit.size() >= 6 else 1.0
	var A: float = float(amps[k % amps.size()]) * sz
	var A2: float = float(amps[(k + 1) % amps.size()]) * sz
	var bt := fposmod(p, TAU) / TAU      # how far into this beat: its size eases to the next beat's
	A = lerpf(A, A2, smoothstep(0.7, 1.0, bt))
	var s := sin(p)
	var c := 0.5 * (1.0 - cos(p))
	var env := 0.5 * (1.0 - cos(P))      # 0 at the loop's seam, 1 half way: the jitter
	var u := t / float(L.cycle)
	var ease := smoothstep(0.0, HEEL_EASE, u) * smoothstep(1.0, 1.0 - HEEL_EASE, u)   # the standing heel lift, 0 at the seam
	var hp: Array = L.get("heel", [0.0, 0.0])
	var tf: Array = Travel.feet(spec, u)   # THINKLIFE5: [lead, rear along, lead, rear lift]; the hips over the stance centre
	for i in 2:
		var b = lifes[i]
		b.fwd = (_node(i).global_transform.basis.z * Vector3(1, 0, 1)).normalized()
		var hips_dn := 0.0
		var fw := 0.0
		var heels := [0.0, 0.0]
		if float(L.get("up", 0.0)) > 0.0:   # on the toes: up while the heels lift, the knees give on the way down
			hips_dn = (-float(L.up) * maxf(0.0, s) + float(L.dip) * maxf(0.0, -s)) * A
			var shift := float(L.get("shift", 0.0)) * sin(P)          # + = the weight forward: the rear heel goes higher
			fw = float(L.sway) * s * A + shift
			var bo := float(L.get("bounce", 0.0)) * maxf(0.0, s) * A
			heels = [(float(hp[0]) + maxf(0.0, -sin(P)) * 0.012) * ease + bo, (float(hp[1]) + maxf(0.0, sin(P)) * 0.012) * ease + bo]
			hips_dn -= 0.3 * 0.5 * (float(heels[0]) + float(heels[1]))   # up on his toes: the body rises a little with the heels (more straightens the legs past their reach: the toes left the canvas, 3.9 cm)
		elif float(L.sway) > 0.0:           # the rock: forward, back; the knees bend more at either end; a heel peels up
			# round 2 (critic, r1: "his alternate pose leans back ... a pressure fighter should stalk low and forward"): the rock
			# goes well forward and only a little back
			fw = float(L.sway) * (0.65 * s + 0.45 * c) * A
			hips_dn = float(L.dip) * c * 0.5 + float(L.get("knee", 0.0)) * absf(s) * A
			heels = [float(L.get("lead_up", 0.0)) * maxf(0.0, -s) * A, float(L.get("rear_up", 0.0)) * maxf(0.0, s) * A]
		else:                               # sitting back and breathing
			fw = float(L.sway) * c * A
			hips_dn = float(L.dip) * c * A
			var bo := float(L.get("bounce", 0.0)) * c * A
			heels = [float(hp[0]) * ease + bo, float(hp[1]) * ease]
		if jit.size() >= 5:
			fw += float(jit[0]) * env
			hips_dn += float(jit[1]) * env
		b.dip = hips_dn
		b.sway = b.fwd * (fw + 0.5 * (float(tf[0]) + float(tf[1])))
		b.feet = [b.fwd * float(tf[0]) + Vector3.UP * float(tf[2]), b.fwd * float(tf[1]) + Vector3.UP * float(tf[3])]
		b.heels = heels
		b.roll = deg_to_rad(float(L.roll)) * sin(p - LAG) * A
		b.nod = deg_to_rad(float(L.nod)) * (sin(p - LAG) if float(L.nod) > 0.0 else 0.5 * (1.0 - cos(p - LAG))) * A
		b.turn = deg_to_rad(float(jit[2])) * env if jit.size() >= 5 else 0.0
		var dr := float(L.get("drop", 0.0)) * (0.85 + 0.15 * c)   # the hand sags a little more as he breathes in
		b.drop = [dr + (float(jit[3]) * env if jit.size() >= 5 else 0.0), float(jit[4]) * env if jit.size() >= 5 else 0.0]


func _loop_run(key: String, name: String, jit: Array = [], spec: Array = []) -> void:
	var L: Dictionary = LOOPS[key]
	var times: Array = []
	for k in int(L.n):
		times.append(snappedf(float(L.cycle) * k / float(L.n), 0.001))
	var build := func() -> Array:
		_life_off()
		await _home_guard()
		return []
	await _solo_at(build, Callable(), 0.0)
	await process_frame
	_aim([0, 1])
	await process_frame
	var ref := _bob_read_life()
	var worst := [[0.0, 0.0], [0.0, 0.0]]
	var files: Array = []
	for t in times:
		_life_at(L, float(t), jit, spec)
		for _k in 2:
			await process_frame
		var now := _bob_read_life()
		for i in 2:   # THINKLIFE5: a travelling foot is held to where the spec puts it (the toe off by the foot's own carry)
			var sc: float = _node(i).scale.x
			var fl: Array = lifes[i].feet
			worst[i][0] = maxf(worst[i][0], (now[i][0] as Vector3).distance_to((ref[i][0] as Vector3) + 0.5 * ((fl[0] as Vector3) + (fl[1] as Vector3)) / sc))
			worst[i][1] = maxf(worst[i][1], maxf((now[i][1] as Vector3).distance_to((ref[i][1] as Vector3) + (fl[0] as Vector3) / sc), (now[i][2] as Vector3).distance_to((ref[i][2] as Vector3) + (fl[1] as Vector3) / sc)))
		var f := "%s_%d" % [name, files.size()]
		if not await _frame(f):
			refused += 1
			_life_off()
			return
		files.append(f + ".png")
	_life_off()
	var fails: Array = []
	for i in 2:
		if worst[i][0] > HEAD_M:
			fails.append("%s head %.3f m from the guard's (bar %.2f)" % [["red", "blue"][i], worst[i][0], HEAD_M])
		if worst[i][1] > TOE_M:
			fails.append("%s toe %.3f m off the guard's (bar %.3f)" % [["red", "blue"][i], worst[i][1], TOE_M])
	print("LIFE_GATE %s: red head %.3f toe %.4f, blue head %.3f toe %.4f m %s" % [name, worst[0][0], worst[0][1], worst[1][0], worst[1][1], "PASS" if fails.is_empty() else "FAIL " + "; ".join(PackedStringArray(fails))])
	if not fails.is_empty():
		failed.append(name)
	runs[name] = {"files": files, "offs": times, "contact": -1, "clip": "guard+" + key, "loop": L.cycle, "gate_fails": fails}
	print("PICS2D_ANIM %s = guard + %s, %d frames" % [name, key, files.size()])
	_save()


func _bob_read_life() -> Array:
	var out: Array = []
	for i in 2:
		var sc: float = _node(i).scale.x
		var s: Array = lifes[i].seen
		out.append([(s[0] as Vector3) / sc, (s[1] as Vector3) / sc, (s[2] as Vector3) / sc])
	return out


## a wait take by both men from their guard: through the player's join, pulled home at to_s (0 = whole), as the feint run
func _take_run(key: String, name: String) -> void:
	var T: Array = TAKES[key]
	var clip := str(T[0])
	if str(T[2]) == "rig":
		await _rig_take(key, name)
		return
	if not _has(0, clip) or not _has(1, clip):
		return
	var ap: AnimationPlayer = stage.boxers[0]["ap"]
	var to_s: float = float(T[1]) if float(T[1]) > 0.0 else ap.get_animation(clip).length - 0.02
	var build := func() -> Array:
		_life_off()
		await _home_guard()
		await _pin_on(PIN.get(key, [0.015, false, false, 0.0]))
		var ev: Array = []
		for i in 2:
			var who: int = i
			ev.append([0.0, func() -> void: stage.v2._play(who, clip, 0.0, str(T[2]), false)])
			ev.append([to_s, func() -> void:
				stage.v2._join_next = Player2.JOIN_HOME
				stage.v2.guard(who)])
		return ev
	var times: Array = T[3]
	if _arg("times_" + key, "") != "":   # MMAGEAR1D: other picture times for one take (bodyfeint: the lead foot home by its last picture)
		times = Array(_arg("times_" + key, "").split(",")).map(func(x): return float(x))
	await _solo(name, clip, times, build)
	_pin_gate(name, float(PIN.get(key, [0.015])[0]))


## THINKLIFE2: a step take by both men at once (pics2d_anim_more._step_run's carry, for each man): the take played on the
## spot, each body carried along the line by the share of its hip travel made so far; each man cut to his own layer.
func _step_both(key: String, name: String) -> void:
	var S: Array = STEPRUNS[key]
	var skey := str(S[0])
	var clip: String = STEPS[skey][0]
	if not _has(0, clip) or not _has(1, clip):
		return
	var ap: AnimationPlayer = stage.boxers[0]["ap"]
	var way := float(STEPS[skey][1])
	var dist := float(STEPS[skey][2])
	var end_in := float(S[1])
	var froms: Array = []
	var toward: Array = []
	for who in 2:
		toward.append(axis * (1.0 if who == 0 else -1.0))
		var from: Vector3 = home_t[who].origin - ((toward[who] as Vector3) * dist if way > 0.0 else Vector3.ZERO)
		if bool(S[2]):
			var ins := [RANGE_LONG_M, RANGE_MID_M, RANGE_INSIDE_M]
			var at := ins.find(end_in)
			var start_in: float = end_in - way * dist
			if at >= 0:
				start_in = float(ins[at - 1]) if way > 0.0 and at > 0 else (float(ins[at + 1]) if way < 0.0 and at < 2 else start_in)
			from = home_t[who].origin + (toward[who] as Vector3) * start_in
		froms.append(from)
	var start_in0: float = (froms[0] as Vector3 - home_t[0].origin).dot(toward[0])
	var travel: float = absf(end_in - start_in0) if bool(S[2]) else float(STEPS[skey][2])
	var path := RootPath.of(ap.get_animation(clip))
	var len := ap.get_animation(clip).length
	var times := STEP_T.filter(func(t) -> bool: return float(t) <= len)
	var span := [1.0]
	if skey == "back_off" and not path.is_empty() and not times.is_empty():
		var whole0 := RootPath.at(path, 99.0) - RootPath.at(path, 0.0)
		if whole0.length() > 0.01:
			span[0] = clampf((RootPath.at(path, float(times.back())) - RootPath.at(path, 0.0)).dot(whole0) / whole0.length_squared(), 0.5, 1.0)
	var build := func() -> Array:
		_life_off()
		await _home_guard()
		for who in 2:
			_node(who).global_position = froms[who]
		for f in 20:
			await process_frame
		await _pin_on(STEP_PIN)
		return [[0.0, func() -> void:
			for who in 2:
				stage.v2._play(who, clip, 0.0, "step", false)]]
	var each := func(_t: float) -> void:
		var pos := ap.current_animation_position if str(ap.current_animation) == clip else len
		var frac := smoothstep(0.17 * len, 0.82 * len, pos)
		if not path.is_empty():
			var whole := RootPath.at(path, 99.0) - RootPath.at(path, 0.0)
			if whole.length() > 0.01:
				frac = clampf((RootPath.at(path, pos) - RootPath.at(path, 0.0)).dot(whole) / whole.length_squared(), 0.0, 1.0)
		frac = minf(frac / span[0], 1.0)
		for who in 2:
			_node(who).global_position = (froms[who] as Vector3) + (toward[who] as Vector3) * way * travel * frac
	await _solo(name, clip, times, build, each)
	_pin_gate(name, float(STEP_PIN[0]))
	print("LIFE_STEP %s: %s carried %.3f m each" % [name, clip, travel])


## THINKLIFE3: where man who's body goes over the whole of a side-step take (world, on the canvas): the take's hip travel
## (RootPath, the skeleton's space) turned into the world by the skeleton's transform
func _side_way(who: int, clip: String) -> Vector3:
	var ap: AnimationPlayer = stage.boxers[0]["ap"]   # the take's path is kept on one man's copy only (the other read 0): his body's own way
	var path := RootPath.of(ap.get_animation(clip))
	if path.is_empty():
		return Vector3.ZERO
	var skel: Skeleton3D = stage.boxers[who]["skel"]
	return RootPath.world(skel.global_transform.basis, RootPath.at(path, 99.0) - RootPath.at(path, 0.0))


## THINKLIFE3: a side-step take by both men at once, each carried across the ring line by the share of its hip travel
func _side_both(key: String, name: String) -> void:
	var S: Array = SIDERUNS[key]
	var clip := str(S[0])
	if not _has(0, clip) or not _has(1, clip):
		print("LIFE_SIDE %s: no take %s" % [name, clip])
		return
	var ap: AnimationPlayer = stage.boxers[0]["ap"]
	var len := ap.get_animation(clip).length
	var times: Array = []
	for k in 9:
		times.append(snappedf(len * k / 8.0, 0.001))
	var path := RootPath.of(ap.get_animation(clip))
	var froms: Array = []
	var ways: Array = []
	for who in 2:
		froms.append(home_t[who].origin + (_side_way(who, str(S[1])) if str(S[1]) != "" else Vector3.ZERO))
		ways.append(_side_way(who, clip))
	var build := func() -> Array:
		_life_off()
		await _home_guard()
		for who in 2:
			_node(who).global_position = froms[who]
		for f in 20:
			await process_frame
		await _pin_on(STEP_PIN)
		return [[0.0, func() -> void:
			for who in 2:
				stage.v2._play(who, clip, 0.0, "step", false)]]
	var each := func(_t: float) -> void:
		var pos := ap.current_animation_position if str(ap.current_animation) == clip else len
		var frac := smoothstep(0.1 * len, 0.9 * len, pos)
		if not path.is_empty():
			var whole := RootPath.at(path, 99.0) - RootPath.at(path, 0.0)
			if whole.length() > 0.01:
				frac = clampf((RootPath.at(path, pos) - RootPath.at(path, 0.0)).dot(whole) / whole.length_squared(), 0.0, 1.0)
		for who in 2:
			_node(who).global_position = (froms[who] as Vector3) + (ways[who] as Vector3) * frac
	await _solo(name, clip, times, build, each)
	_pin_gate(name, float(STEP_PIN[0]))
	print("LIFE_SIDE %s: %s carried blue %.3f red %.3f m, along the ring line %.3f / %.3f" % [name, clip, (ways[1] as Vector3).length(),
		(ways[0] as Vector3).length(), absf((ways[1] as Vector3).dot(axis)), absf((ways[0] as Vector3).dot(axis))])


## THINKLIFE4: the guard stored (ankles, soles, the rear arm) and the boots held on the canvas for the take that follows.
## cfg = [cap m, plant the rear foot, the rear glove at the chin, knees bent m]
func _pin_on(cfg: Array) -> void:
	for b in lifes:
		b.capture = true
	await process_frame
	await process_frame
	for b in lifes:
		b.pin = true
		b.cap = float(cfg[0])
		b.plant_rear = bool(cfg[1])
		b.arm_lock = bool(cfg[2])
		b.dip = float(cfg[3])


## LIFE_PIN <run>: the highest each boot stood over its guard height in the take (bar: the cap + LIFT_BAR)
func _pin_gate(name: String, cap_m: float) -> void:
	var worst := 0.0
	var each: Array = []
	for b in lifes:
		each.append("%.3f/%.3f" % [float(b.lift_seen[0]), float(b.lift_seen[1])])
		worst = maxf(worst, maxf(float(b.lift_seen[0]), float(b.lift_seen[1])))
	var ok := worst <= cap_m + LIFT_BAR
	print("LIFE_PIN %s: lift red %s blue %s m (lead/rear), bar %.3f %s" % [name, each[0], each[1], cap_m + LIFT_BAR, "PASS" if ok else "FAIL"])
	if not ok:
		failed.append(name)
	_life_off()


## THINKLIFE4 round 3: a take made by the rig alone on the held guard (the level change: knees bend, chin tucks, out and home)
func _rig_take(key: String, name: String) -> void:
	var T: Array = TAKES[key]
	var times: Array = T[3]
	var span: float = float(times[-1])
	var build := func() -> Array:
		_life_off()
		await _home_guard()
		await _pin_on(PIN.get(key, [0.012, true, true, 0.0]))
		return []
	var each := func(t: float) -> void:
		var w := sin(PI * clampf(t / span, 0.0, 1.0))
		for i in 2:
			var b = lifes[i]
			b.fwd = (_node(i).global_transform.basis.z * Vector3(1, 0, 1)).normalized()
			b.dip = float(LEVEL_RIG[0]) * w
			b.nod = deg_to_rad(float(LEVEL_RIG[1])) * w
			b.roll = deg_to_rad(float(LEVEL_RIG[2])) * w
	await _solo(name, "guard+level", times, build, each)
	_pin_gate(name, float(PIN.get(key, [0.012])[0]))
