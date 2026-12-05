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
}
## what the counter and the sound call each punch (FightSfx.resolve_move reads "jab" and "body")
const KIND := {"fp_jab": "jab", "fp_cross": "cross", "fp_lead_hook": "lead_hook", "fp_rear_hook": "rear_hook",
	"fp_uppercut": "uppercut", "fp_body": "body"}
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
}
## the key card, in the order it is shown: [keys, what]
const CARD := [["W A S D", "move  (A / D circle the bag)"], ["SHIFT", "quick step"], ["J", "jab"], ["K", "cross"],
	["U", "lead hook"], ["I", "rear hook"], ["O", "uppercut"], ["L", "body shot"], ["S + punch", "to the body"],
	["SPACE", "guard"], ["H", "this card"], ["ESC", "back"]]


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
			if not out.has(c):
				out.append(c)
	for a in MOVES:
		for c in MOVES[a]:
			if not out.has(c):
				out.append(c)
	return out + GUARD_TAKES + [WAIT]
