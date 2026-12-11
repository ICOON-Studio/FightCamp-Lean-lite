extends RefCounted
## FREEPLAY1 (S597, owner: "give player free control of the fighter in an empty ring to move him and do the punches"):
## the keys of FREE PLAY and the clip each one plays. The actions are added to Godot's InputMap at run time (fp_* names,
## nothing in project.godot changes): keyboard as the brief, and a pad because it costs four lines (left stick moves,
## X jab, Y cross, LB lead hook, RB rear hook, B uppercut, A body shot, RT guard, Start back).
##   ensure()               adds the actions once
##   clip(action, body)     the take a punch key plays (to the body when S is held), "" = none
##   PUNCHES / MOVES        action -> what it is

## PRACTICE2 (S615): one hand + a punch type -> [head take, body take]; the takes are the Punch PRO pack's plain ones,
## played as bought. "" = a take we do NOT own (never faked by mirroring): the card names it a GAP.
## The hand each punch is thrown with is in clip_db (FreeBoxer reads it from the take's own row).
const PUNCHES := {
	"fp_jab": ["pro_left_jab", "pro_body_jab"],
	"fp_cross": ["pro_right_cross", "pro_body_cross"],
	"fp_lead_hook": ["pro_left_hook", "pro_body_shot"],
	"fp_rear_hook": ["pro_right_hook", "pro_body_cross"],   # a rear body hook: no take (this is the body cross - see GAPS)
	"fp_uppercut": ["pro_right_uppercut", ""],              # a rear body uppercut: no take
	"fp_upper_l": ["pro_left_uppercut", ""],                # the lead uppercut take is the weak one (see GAPS)
	"fp_overhand": ["x_overhand", ""],                      # PRACTICE1: lifted from film (OVERHAND5, wcb2), FreeTakes
}
## what we do not own, said on the card rather than faked (the brief: gaps are listed)
const GAPS := ["REAR HOOK TO THE BODY - no take yet (the body cross plays)",
	"UPPERCUT TO THE BODY - no take yet", "OVERHAND TO THE BODY - no take yet",
	"LEAD UPPERCUT - the take we own lifts the glove over the crown (weak)"]
## PRACTICE2: the room's own touch window and landing slack (FreeBoxer reads the glove over every frame of it; FreeReach
## measures a take's band with the same window, so what is measured is what the room does).
const TOUCH_PRE_S := 0.15
const TOUCH_POST_S := 0.08
const LAND_SLACK_M := 0.12
## The body modifier: held with any punch, it goes to the body.
const BODY_MOD := "fp_body_mod"
## Every punch row the room can throw: [action, body, what]. A row whose take is "" is a gap (not offered).
const PUNCH_ROWS := [["fp_jab", false], ["fp_jab", true], ["fp_cross", false], ["fp_cross", true],
	["fp_lead_hook", false], ["fp_lead_hook", true], ["fp_rear_hook", false], ["fp_rear_hook", true],
	["fp_uppercut", false], ["fp_uppercut", true], ["fp_upper_l", false], ["fp_upper_l", true],
	["fp_overhand", false], ["fp_overhand", true]]
const PUNCH_NAMES := {"fp_jab": "jab", "fp_cross": "cross", "fp_lead_hook": "lead hook", "fp_rear_hook": "rear hook",
	"fp_uppercut": "rear uppercut", "fp_upper_l": "lead uppercut", "fp_overhand": "overhand"}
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

## ===================== THE ONE TABLE (PRACTICE2, S615) =====================
## The brief: "THE KEYS ... from one table that also draws the on-screen card". Every row here does BOTH jobs: ensure()
## turns the row's bindings into Godot's InputMap and FreeHud prints the row's three text columns. The card cannot drift
## from the keys because there is only one place either of them is written.
##   [keyboard,                what it does,                                        the pad's own,       bindings]
## One hand + one type per row, the board's own shape (docs/PRACTICE2_CONTROLS_STUDY.md): a mouse button is a HAND, E and Q
## change what that hand throws, CTRL sends any of it to the body, SHIFT with a direction walks quickly (held) or defends
## (tapped). No letter key throws a punch any more (the old J K U I O L P are gone from the room).
## bindings: action -> {key, mouse, joy: [buttons], axis: [axis, sign]}. A row with no bindings is read by code: the pad's
## face buttons are a CHORD (A + X is the lead uppercut), so the pad is resolved in pad_punch().
const TABLE := [
	["W  /  S", "toward him / away from him (hold: he keeps walking)", "left stick up / down",
		{"fp_forward": {"key": KEY_W, "axis": [JOY_AXIS_LEFT_Y, -1.0]}, "fp_back": {"key": KEY_S, "axis": [JOY_AXIS_LEFT_Y, 1.0]}}],
	["A  /  D", "circle him - to your left / to your right (hold)", "left stick left / right",
		{"fp_left": {"key": KEY_A, "axis": [JOY_AXIS_LEFT_X, -1.0]}, "fp_right": {"key": KEY_D, "axis": [JOY_AXIS_LEFT_X, 1.0]}}],
	["SHIFT + a direction", "hold: quick steps. TAP: the defence row below", "LT + stick",
		{"fp_quick": {"key": KEY_SHIFT, "axis": [JOY_AXIS_TRIGGER_LEFT, 1.0]}}],
	["LEFT MOUSE / RIGHT MOUSE", "the left hand / the right hand: jab / cross", "X / Y", {}],
	["E + a mouse button", "that hand throws a hook", "A / B", {"fp_hook_mod": {"key": KEY_E}}],
	["Q + a mouse button", "that hand throws an uppercut", "A + X / B + Y", {"fp_upper_mod": {"key": KEY_Q}}],
	["CTRL (or LB) + any punch", "to the body", "LB + a punch", {"fp_body_mod": {"key": KEY_CTRL, "joy": [JOY_BUTTON_LEFT_SHOULDER]}}],
	["F", "the overhand", "RB + Y", {"fp_overhand": {"key": KEY_F}}],
	["SPACE (hold)", "guard", "RT (hold)", {"fp_guard": {"key": KEY_SPACE, "axis": [JOY_AXIS_TRIGGER_RIGHT, 1.0]}}],
	["SHIFT + A / D  (tap)", "slip left / slip right", "LT + stick left / right", {}],
	["SHIFT + S  (tap)", "pull the head back", "LT + stick down", {}],
	["SHIFT + W  (tap)", "duck in", "LT + stick up", {}],
	["V", "camera A (behind the shoulder) / B (side-on)", "right stick click",
		{"fp_lens": {"key": KEY_V, "joy": [JOY_BUTTON_RIGHT_STICK]}}],
	["T", "the takes panel", "Guide", {"fp_takes": {"key": KEY_T, "joy": [JOY_BUTTON_GUIDE]}}],
	["H", "this card", "Back", {"fp_keys": {"key": KEY_H, "joy": [JOY_BUTTON_BACK]}}],
	["F1  F2  F3", "the dummy jabs / moves / covers", "d-pad up / left / right",
		{"fp_dummy_jab": {"key": KEY_F1, "joy": [JOY_BUTTON_DPAD_UP]}, "fp_dummy_move": {"key": KEY_F2, "joy": [JOY_BUTTON_DPAD_LEFT]},
		"fp_dummy_cover": {"key": KEY_F3, "joy": [JOY_BUTTON_DPAD_RIGHT]}}],
	["ESC", "back", "START", {"fp_back_out": {"key": KEY_ESCAPE, "joy": [JOY_BUTTON_START]}}],
]
## the hand a mouse button throws with: the left button the lead hand, the right the rear
const MOUSE_HAND := {MOUSE_BUTTON_LEFT: "l", MOUSE_BUTTON_RIGHT: "r"}
## a chord may still be coming: a pad face button on its own waits this many frames before it throws
const CHORD_FRAMES := 3
## SHIFT + a direction: held no longer than this it is a TAP and the defence move plays, held longer it is the quick walk
const TAP_S := 0.18
## defence (SHIFT + a direction, tapped): the direction that asks for it, and the take it plays
const DEFENCE_DIR := {"fp_forward": "fp_duck", "fp_back": "fp_pull", "fp_left": "fp_slip_l", "fp_right": "fp_slip_r"}
const PRESS_KEYS := ["fp_slip_l", "fp_slip_r", "fp_duck", "fp_pull"]


## The punch a mouse button throws with the modifiers held: E and Q change the type, CTRL sends it to the body.
static func mouse_punch(hand: String, hook: bool, upper: bool, _body: bool) -> String:
	if upper:
		return "fp_upper_l" if hand == "l" else "fp_uppercut"
	if hook:
		return "fp_lead_hook" if hand == "l" else "fp_rear_hook"
	return "fp_jab" if hand == "l" else "fp_cross"


## The punch the pad's face buttons ask for (the reference game's own chord layout): X jab, Y cross, A lead hook, B rear
## hook, A + X lead uppercut, B + Y rear uppercut, RB + Y the overhand. "" = nothing held. Read by code, not the map,
## because a chord cannot be an InputMap event.
static func pad_punch(a: bool, x: bool, b: bool, y: bool, rb: bool) -> String:
	if rb and y:
		return "fp_overhand"
	if a and x:
		return "fp_upper_l"
	if b and y:
		return "fp_uppercut"
	if x:
		return "fp_jab"
	if y:
		return "fp_cross"
	if a:
		return "fp_lead_hook"
	if b:
		return "fp_rear_hook"
	return ""


## The defence a held direction asks for (SHIFT + that direction, tapped). "" = no direction held.
static func defence_of(forward: bool, back: bool, left: bool, right: bool) -> String:
	var dir: Array = []
	if forward:
		dir.append("fp_forward")
	if back:
		dir.append("fp_back")
	if left:
		dir.append("fp_left")
	if right:
		dir.append("fp_right")
	return str(DEFENCE_DIR[dir[0]]) if dir.size() == 1 else ""


## The card, drawn from the table above: [keyboard, what, the pad's own].
static func card_rows() -> Array:
	var out: Array = []
	for r in TABLE:
		out.append([r[0], r[1], r[2]])
	return out


## THE KEYS FOLLOW THE PICTURE (S615b): what the four move keys mean on EACH lens, one line a lens - the card prints both
## and marks the one he is on. On A the lens is locked on the opponent along the pair's own line, so the keys are read from
## HIM; on B (side-on) the picture is what he steers by, as CAMPAD1 had it.
const LENS_KEYS := {
	"A": "locked on him: W / S = toward him / away, A / D = circle him (the camera cannot change it)",
	"B": "the keys follow the picture: W = away from the camera, S = toward it, A / D = across it (his side closes)",
}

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
	for row in TABLE:
		var binds: Dictionary = row[3]
		for action in binds:
			if InputMap.has_action(action):
				continue
			InputMap.add_action(action, 0.35)
			var b: Dictionary = binds[action]
			if b.has("key"):
				var e := InputEventKey.new()
				e.physical_keycode = b["key"]
				InputMap.action_add_event(action, e)
			if b.has("mouse"):
				var mb := InputEventMouseButton.new()
				mb.button_index = b["mouse"]
				InputMap.action_add_event(action, mb)
			for jb in b.get("joy", []):
				var j := InputEventJoypadButton.new()
				j.button_index = jb
				InputMap.action_add_event(action, j)
			if b.has("axis"):
				var m := InputEventJoypadMotion.new()
				m.axis = b["axis"][0]
				m.axis_value = b["axis"][1]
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
			if str(c) != "" and not out.has(c) and not str(c).begins_with("x_"):   # x_: a take from outside the repo (FreeTakes), optional
				out.append(c)
	for a in MOVES:
		for c in MOVES[a]:
			if not out.has(c):
				out.append(c)
	for a in DEFENCE:
		out.append(DEFENCE[a])
	return out + GUARD_TAKES + [WAIT]
