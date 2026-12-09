extends RefCounted
## FREEPLAY1 (S597, owner: "give player free control of the fighter in an empty ring to move him and do the punches"):
## the keys of FREE PLAY and the clip each one plays. The actions are added to Godot's InputMap at run time (fp_* names,
## nothing in project.godot changes): keyboard as the brief, and a pad because it costs four lines (left stick moves,
## X jab, Y cross, LB lead hook, RB rear hook, B uppercut, A body shot, RT guard, Start back).
##   ensure()               adds the actions once
##   clip(action, body)     the take a punch key plays (to the body when S is held), "" = none
##   PUNCHES / MOVES        action -> what it is

## punch action -> [head take, body take (S held)]; the takes are the Punch PRO pack's plain ones, played as bought.
## No rear body hook and no body uppercut in the pack: S + I falls back on the body cross, S + O stays the uppercut
## (docs/FREEPLAY1_RESULT.md lists the takes we still need).
const PUNCHES := {
	"fp_jab": ["pro_left_jab", "pro_body_jab"],
	"fp_cross": ["pro_right_cross", "pro_body_cross"],
	"fp_lead_hook": ["pro_left_hook", "pro_body_shot"],
	"fp_rear_hook": ["pro_right_hook", "pro_body_cross"],
	"fp_uppercut": ["pro_right_uppercut", "pro_right_uppercut"],
	"fp_body": ["pro_body_shot", "pro_body_shot"],
	"fp_overhand": ["x_overhand", "x_overhand"],   # PRACTICE1: the overhand lifted from film (OVERHAND5, wcb2), FreeTakes
}
## PRACTICE1 (S604): defence keys -> the bought take (Punch PRO pack: the slips are its dodges, the duck its weave)
const DEFENCE := {"fp_slip_l": "pro_left_dodge", "fp_slip_r": "pro_right_dodge", "fp_duck": "pro_left_weave", "fp_pull": "pro_back_dodge"}
## clip_db rows for takes that are not in it (the lifted overhand: baked contact - 0.6 s .. contact + 0.5 s, OVERHAND5)
const EXTRA_ROWS := {"x_overhand": {"family": "overhand", "start_s": 0.0, "contact_s": 0.6, "hand": "RightHand"}}
## what the counter and the sound call each punch (FightSfx.resolve_move reads "jab" and "body")
const KIND := {"fp_jab": "jab", "fp_cross": "cross", "fp_lead_hook": "lead_hook", "fp_rear_hook": "rear_hook",
	"fp_uppercut": "uppercut", "fp_body": "body", "fp_overhand": "cross"}
## step action -> [short step take, quick (SHIFT) step take]: the short steps are keyed in Cascadeur on our own body in its own
## guard (WALK2B's st_*_c, ops/Tools/cascadeur/walk2b), re-keyed by WALK4 as st_*_d (ops/Tools/cascadeur/walk4: the guard's
## knees over the toes, the weight shift played before the first foot leaves) and by WALK5 as st_*_e (ops/Tools/cascadeur/walk5:
## the shift seen from the front, the weight crossing over 8 frames instead of 3 - the pop) and by WALK6 as st_*_f
## (ops/Tools/cascadeur/walk6: 5 cm onto the foot that stays, never onto a lifted foot, smooth swings) and by WALK7 as st_*_g
## (ops/Tools/cascadeur/walk7: the hips' travel eased out to arrive with the trailing foot's plant, the absorb on the plant
## frame); the quick ones are still the captured steps refitted on the guard's
## stance (StepClips.REFIT). Their hip travel moves the body (RootPath).
const MOVES := {
	"fp_forward": ["st_in_g", "st_in_m"],
	"fp_back": ["st_out_g", "st_out_m"],
	"fp_left": ["st_l_g", "st_l_m"],
	"fp_right": ["st_r_g", "st_r_m"],
}
const GUARD_TAKES := ["pro_idle_to_block", "pro_block_loop", "pro_block_to_idle"]
const WAIT := "st_wait_f"   # the bouncing guard between moves, both feet pinned (WALK5: no dwell, gloves a beat late; WALK6: the hips sway 2.5 cm foot to foot, played on the body; falls back on pro_idle)
const STILL := "pro_idle"

## action -> [keys], [pad buttons], [pad axis, sign]
const MAP := {
	"fp_forward": [[KEY_W], [], [JOY_AXIS_LEFT_Y, -1.0]],
	"fp_back": [[KEY_S], [], [JOY_AXIS_LEFT_Y, 1.0]],
	"fp_left": [[KEY_A], [], [JOY_AXIS_LEFT_X, -1.0]],
	"fp_right": [[KEY_D], [], [JOY_AXIS_LEFT_X, 1.0]],
	"fp_quick": [[KEY_SHIFT], [JOY_BUTTON_LEFT_STICK], []],
	"fp_jab": [[KEY_J], [JOY_BUTTON_X], []],
	"fp_cross": [[KEY_K], [JOY_BUTTON_Y], []],
	"fp_lead_hook": [[KEY_U], [JOY_BUTTON_LEFT_SHOULDER], []],
	"fp_rear_hook": [[KEY_I], [JOY_BUTTON_RIGHT_SHOULDER], []],
	"fp_uppercut": [[KEY_O], [JOY_BUTTON_B], []],
	"fp_body": [[KEY_L], [JOY_BUTTON_A], []],
	"fp_guard": [[KEY_SPACE], [], [JOY_AXIS_TRIGGER_RIGHT, 1.0]],
	"fp_keys": [[KEY_H], [JOY_BUTTON_BACK], []],
	"fp_back_out": [[KEY_ESCAPE], [JOY_BUTTON_START], []],
	# PRACTICE1 (S604): the practice room
	"fp_overhand": [[KEY_P], [], [JOY_AXIS_TRIGGER_LEFT, 1.0]],
	"fp_slip_l": [[KEY_Q], [JOY_BUTTON_DPAD_LEFT], []],
	"fp_slip_r": [[KEY_E], [JOY_BUTTON_DPAD_RIGHT], []],
	"fp_duck": [[KEY_C], [JOY_BUTTON_DPAD_DOWN], []],
	"fp_pull": [[KEY_R], [JOY_BUTTON_DPAD_UP], []],
	"fp_lens": [[KEY_V], [JOY_BUTTON_RIGHT_STICK], []],
	"fp_takes": [[KEY_T], [JOY_BUTTON_GUIDE], []],
	"fp_dummy_jab": [[KEY_F1], [], []],
	"fp_dummy_move": [[KEY_F2], [], []],
	"fp_dummy_cover": [[KEY_F3], [], []],
}
## the practice room's card (FreeHud shows it when a dummy stands in the ring)
const CARD_PRACTICE := [["W A S D", "move: W away from the camera, S toward it, A / D left, right"], ["SHIFT", "quick step"], ["J K", "jab, cross"],
	["U I O", "lead hook, rear hook, uppercut"], ["P", "overhand"], ["L / S + punch", "to the body"], ["Q E", "slip left, right"],
	["C  R", "duck, pull back"], ["SPACE", "guard"], ["F1 F2 F3", "he jabs / moves / covers"], ["RIGHT MOUSE", "turn the camera (drag)"], ["WHEEL", "zoom"],
	["V", "ring camera"], ["T", "takes panel"], ["H", "this card"], ["ESC", "back"]]
const PRESS_KEYS := ["fp_slip_l", "fp_slip_r", "fp_duck", "fp_pull"]
## the key card, in the order it is shown: [keys, what]
const CARD := [["W A S D", "move: W away from the camera, S toward it, A / D left, right"], ["SHIFT", "quick step"], ["J", "jab"], ["K", "cross"],
	["U", "lead hook"], ["I", "rear hook"], ["O", "uppercut"], ["L", "body shot"], ["S + punch", "to the body"],
	["SPACE", "guard"], ["RIGHT MOUSE", "turn the camera (drag)"], ["WHEEL", "zoom"], ["H", "this card"], ["ESC", "back"]]

const STEP_KEYS := ["fp_forward", "fp_back", "fp_left", "fp_right"]
const CAM_SPLIT := 0.38   # a screen direction within ~67 deg of a step's own way takes that step (two keys -> a diagonal)


## CAMPAD1 (S609 owner: "in the practice room when i press w it goes left and to move forward i need to press d"):
## the move keys as the PLAYER sees them - W away from the camera, S toward it, A / D screen left / right - turned into
## the steps the boxer has, which go round the man he faces (in = toward him, left = the boxer's circle the A step takes).
## raw: the four keys held; cam: the camera's basis; to: from the boxer to the man (or the bag); left_way: the world
## direction the boxer's fp_left step moves him (the ring reads it from the step itself).
static func camera_keys(raw: Dictionary, cam: Basis, to: Vector3, left_way: Vector3) -> Dictionary:
	var out := {}
	for a in STEP_KEYS:
		out[a] = false
	var fwd := Vector3(-cam.z.x, 0.0, -cam.z.z)
	var right := Vector3(cam.x.x, 0.0, cam.x.z)
	if fwd.length() < 0.01 or right.length() < 0.01:
		return raw.duplicate()
	var f := (1.0 if bool(raw.get("fp_forward", false)) else 0.0) - (1.0 if bool(raw.get("fp_back", false)) else 0.0)
	var r := (1.0 if bool(raw.get("fp_right", false)) else 0.0) - (1.0 if bool(raw.get("fp_left", false)) else 0.0)
	var want := fwd.normalized() * f + right.normalized() * r
	if want.length() < 0.1:
		return out
	want = want.normalized()
	var t := Vector3(to.x, 0.0, to.z).normalized()
	var l := Vector3(left_way.x, 0.0, left_way.z)
	l = (l - t * l.dot(t)).normalized()
	if l.length() < 0.5:
		l = Vector3(t.z, 0.0, -t.x)
	var a_in := want.dot(t)
	var a_left := want.dot(l)
	out["fp_forward"] = a_in > CAM_SPLIT
	out["fp_back"] = a_in < -CAM_SPLIT
	out["fp_left"] = a_left > CAM_SPLIT
	out["fp_right"] = a_left < -CAM_SPLIT
	return out


static func ensure() -> void:
	for action in MAP:
		if InputMap.has_action(action):
			continue
		InputMap.add_action(action, 0.35)
		var row: Array = MAP[action]
		for k in row[0]:
			var e := InputEventKey.new()
			e.physical_keycode = k
			InputMap.action_add_event(action, e)
		for b in row[1]:
			var j := InputEventJoypadButton.new()
			j.button_index = b
			InputMap.action_add_event(action, j)
		if not (row[2] as Array).is_empty():
			var m := InputEventJoypadMotion.new()
			m.axis = row[2][0]
			m.axis_value = row[2][1]
			InputMap.action_add_event(action, m)


static func clip(action: String, body: bool) -> String:
	if not PUNCHES.has(action):
		return ""
	return str(PUNCHES[action][1 if body else 0])


## Every take the keys can ask for (the test checks each is in the library).
static func all_takes() -> Array:
	var out: Array = []
	for a in PUNCHES:
		for c in PUNCHES[a]:
			if not out.has(c) and not str(c).begins_with("x_"):   # x_: a take from outside the repo (FreeTakes), optional
				out.append(c)
	for a in MOVES:
		for c in MOVES[a]:
			if not out.has(c):
				out.append(c)
	for a in DEFENCE:
		out.append(DEFENCE[a])
	return out + GUARD_TAKES + [WAIT]
