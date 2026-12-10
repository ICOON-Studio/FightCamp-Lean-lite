extends Control
## MMAPORT4 (S607): the Puncher's Chance screen's state and its helpers (split from PunchersChance.gd at the 500-line rule): the
## settings file (user://pc_settings.json: hints, rules, intro, motion, sound, volume, howto_seen), the overlays (pick, end, HOW TO
## PLAY, EDIT HUD, the Gauntlet), the hooks the parts call (tips, acts, ribbons, hits, sounds) and the front end's calls (to the menu,
## end a bout, reset the layout, the sound switch). PunchersChance.gd extends this.

const MDRules := preload("res://scripts/rules/mmaduel/MDRules.gd")
const MDContent := preload("res://scripts/rules/mmaduel/MDContent.gd")
const MDBot := preload("res://scripts/rules/mmaduel/MDBot.gd")
const MDRng := preload("res://scripts/rules/mmaduel/MDRng.gd")
const K := preload("res://scripts/ui/mmaduel/PCKit.gd")
const TX := preload("res://scripts/ui/mmaduel/PCText.gd")
const D := preload("res://scripts/ui/mmaduel/PCDecor.gd")
const HUD := preload("res://scripts/ui/mmaduel/PCHud.gd")
const CORNER := preload("res://scripts/ui/mmaduel/PCCorner.gd")
const LOG := preload("res://scripts/ui/mmaduel/PCLog.gd")
const BOARD := preload("res://scripts/ui/mmaduel/PCBoard.gd")
const PANELS := preload("res://scripts/ui/mmaduel/PCPanels.gd")
const SCREENS := preload("res://scripts/ui/mmaduel/PCScreens.gd")
const TIPS := preload("res://scripts/ui/mmaduel/PCTips.gd")
const LY := preload("res://scripts/ui/mmaduel/PCLayout.gd")
const ACTS := preload("res://scripts/ui/mmaduel/PCActs.gd")
const OP := preload("res://scripts/ui/mmaduel/PCOptions.gd")
const PCHudEdit := preload("res://scripts/ui/mmaduel/PCHudEdit.gd")
const HF := preload("res://scripts/ui/mmaduel/PCHitFx.gd")
const Fight4Tip := preload("res://scripts/ui/fight4/Fight4Tip.gd")
const FIGHTERS := ["fighter_pressure_boxer", "fighter_kickboxer", "fighter_chain_wrestler", "fighter_bjj_technician"]

# ---- set before add_child (tests, stills)
var instant := false                  ## play every event at once (tests): no waits, no sound
var settings_path := "user://pc_settings.json"
var layout_path := LY.USER
var start_rules := ""                 ## "" = the saved pick, else v14 / v15
var show_help_first := true

# ---- the bout (web U)
var rules_key := "v19"   # S609 Q-447: 1.9 is the default (TX.RULES_DEFAULT)
var rules_version := ""
var tune: Dictionary = {}
var C: Dictionary = {}
var R: Dictionary = {}
var v15 := false
var st = null
var human := 0
var ids: Array = []
var names: Array = []
var bio: Dictionary = {}   # S610: a Gauntlet opponent's nickname / country / ring intro (the tale of the tape)
var seed := ""
var last_fought := ""   ## REVIEWFIX2 10: the No. of the bout just fought - the pick screen never offers it again by itself
var bot = null
var ghost = null
var auto := false
var snaps: Array = []
var shown := 0
var decor: Dictionary = D.fresh()
var draft: Array = []
var focus := -1
var pick_t := ""
var hints := false
var hand_open := false
var msg = null
var pending = null
var ref_ans = null   # RULEFIX1 B: an answer the engine did not take (his hidden card forbade it), said once his card is shown
var notes: Array = []   # RULEFIX1 B: the log lines it leaves ({at, text})
var busy := false
var q = null
var go_lines: Dictionary = {}
var speed := 1
# FIVEFIX1: the target last clicked on the stage, the coach step (-1 off), the computer's level, the drops, the bout counted
var last_t := ""
var coach := -1
var diff := "fighter"
var diff_override := ""             ## tests / stills: "learner" or "fighter" (instant runs default to fighter, the control arm)
var coach_force := false
var drops: Array = []
var counted := false
var end_log := false
var skip := false
var human_answers: Array = []         ## [t, v] in the order given (the screen test replays them)
var pick_sel := {"you": FIGHTERS[0], "him": FIGHTERS[3], "seed": ""}

# ---- the screen
var layout: Dictionary = {}
var holders: Dictionary = {}
var stage: Control
var fx: Control
var tipl: Control
var edit: Control = null
var pick_ov: Control = null
var end_ov: Control = null
var help_ov: Control = null
var snd = null
var _next_at := 0.0
var _log_upto := -1

# ---- MMAPORT4: the front end, the art, the show, the Gauntlet
var front = null                      ## PCFront: intro, menus, settings, pause, the corner wipe
var art = null                        ## PCArt: the rendered men
var mat = null                        ## PCMat: the ground from above
var arena = null                      ## PCArena
var fxl: Control                      ## the layer over the stage (impacts, the slam, the crit number)
var showl: Control                    ## the show's sheets (tape, round card, finish)
var gaunt = null                      ## the Gauntlet run in play (PCGauntlet) or null
var gaunt_ov: Control = null
var paused := false
var bell := true
var opening := true
var show_cut := false
var show_now := ""
var show_log: Array = []              ## the sheets the show opened (tests)
var play_gen := 0
var show_front := true                ## tests set false: the screen opens on the pick screen as before
static var intro_seen := false        ## the intro plays once a game session (the page's sessionStorage)
var _audio0: Array = []


func _settings() -> Dictionary:
	var v = JSON.parse_string(FileAccess.get_file_as_string(settings_path)) if FileAccess.file_exists(settings_path) else null
	return v if typeof(v) == TYPE_DICTIONARY else {}


func _load_settings() -> void:
	var s: Dictionary = _settings()
	hints = bool(s.get("hints", false))
	speed = int(s.get("speed", 1)) if int(s.get("speed", 1)) in [1, 2, 4] else 1   # FIVEFIX1: SPEED remembered
	if start_rules == "":
		rules_key = str(s.get("rules", TX.RULES_DEFAULT))


func save_settings(extra: Dictionary = {}) -> void:
	var s: Dictionary = _settings()
	s.hints = hints
	s.speed = speed
	s.rules = rules_key
	s.merge(extra, true)
	var f := FileAccess.open(settings_path, FileAccess.WRITE)
	if f != null:
		f.store_string(JSON.stringify(s))


func tip_for(key: String):
	return TIPS.tip_for(self, key)


func on_act_test(a: String) -> void:
	ACTS.on_act(self, a)


func act_cb(a: String) -> Callable:
	return ACTS.on_act.bind(self, a)


func on_target(t: String) -> void:
	ACTS.on_target(self, t)


func fx_ribbon(text: String, kind: String = "flat", side: int = -1, sub: String = "", ms: int = 1400) -> void:
	fx.ribbon(text, kind, side, sub, ms, 540.0 if get("p3d") != null else (196.0 if v15 else 160.0))   # S611: under the 3D men's feet, not over their heads (FIGHT3D2 / CAGE3D1 stills)


func stage_hit(victim: int, zone: String, big: bool) -> void:
	stage.hit(victim, zone, big)


func float_num(p: int, zone: String, text: String) -> void:
	var h: Control = holders.pYou if p == human else holders.pHim
	var l: Node = h.find_child("hp_" + zone, true, false)
	if l is Control:
		fx.float_num(l.get_global_rect().end - fx.global_position + Vector2(6, -30), text, K.DMG)


func sound_for(ev: Dictionary) -> void:
	match ev.t:
		"DMG":
			if st.plan != null and ev.p == st.plan.pi:
				snd.play("punch_blocked" if ev.d <= 0 else ("punch_body" if ev.z == "BODY" else ("punch_power_head" if ev.d >= 3 else "punch_jab_head")))
		"MISS":
			snd.play("punch_miss")
		"KNOCKDOWN":
			snd.knockdown(false)
		"ROUND_END":
			snd.play("bell_round_end")
		"CONTROL_OK":
			if C.cards[ev.card].kind == "TAKEDOWN":
				snd.play("knockdown_fall")


func show_pick() -> void:
	if end_ov != null:
		end_ov.queue_free()
		end_ov = null
	if pick_ov != null:
		pick_ov.queue_free()
	if not pick_sel.get("typed", false):   # REVIEWFIX2 10
		pick_sel.seed = preload("res://scripts/ui/mmaduel/PCFix2.gd").pick_number(str(pick_sel.seed), last_fought)
	pick_sel.shown = str(pick_sel.seed)
	pick_ov = SCREENS.pick(self, self)
	_raise()


func show_end() -> void:
	if not counted and not auto:   # FIVEFIX1: the bout counts (the first bout's Learner and coach end with it)
		counted = true
		preload("res://scripts/ui/mmaduel/PCFive.gd").note_bout(self)
	if end_ov != null:
		end_ov.queue_free()
	if gaunt != null and gaunt.scene == "bout":   # the Gauntlet's purse and reward scene stand in for the end screen
		end_ov = null
		gaunt.bout_over(st)
		return
	end_ov = SCREENS.end(self, self)
	K.btn(end_ov, "MENU", Rect2(22, 1022, 120, 44), "ghost", to_menu, 26).name = "ToMenu"
	_raise()


func show_help(on: bool) -> void:
	if help_ov != null:
		help_ov.queue_free()
		help_ov = null
	if on:
		help_ov = SCREENS.help(self, self)
	else:
		save_settings({"howto_seen": true})
	_raise()


func edit_hud(on: bool) -> void:
	if edit != null:
		edit.queue_free()
		edit = null
	if on:
		edit = PCHudEdit.new()
		edit.save_path = layout_path
		add_child(edit)
		edit.open(self)
	elif front != null:
		front.edit_done()
	_raise()


func _raise() -> void:
	for n in [showl, gaunt_ov, help_ov]:
		if n != null and is_instance_valid(n):
			move_child(n, -1)
	if edit != null:
		move_child(edit, -1)
	if front != null:
		move_child(front, -1)
		if front.pause_ov != null and is_instance_valid(front.pause_ov):
			move_child(front.pause_ov, -1)
	if help_ov != null:
		move_child(help_ov, -1)
	move_child(tipl, -1)


func _unhandled_key_input(e: InputEvent) -> void:
	if e is InputEventKey and e.pressed and not e.echo:
		if ACTS.on_key(self, e):
			get_viewport().set_input_as_handled()


## one saved setting
func setting(k: String, d):
	return _settings().get(k, d)


func reduced_motion() -> bool:
	return str(setting("motion", "full")) == "reduced"


## the sound switch and volume (Settings): the master bus while this screen is open; put back as it was when it closes
func apply_audio() -> void:
	if _audio0.is_empty():
		_audio0 = [AudioServer.is_bus_mute(0), AudioServer.get_bus_volume_db(0)]
	AudioServer.set_bus_mute(0, str(setting("sound", "on")) == "off")
	AudioServer.set_bus_volume_db(0, linear_to_db(maxf(0.001, float(setting("volume", 80)) / 100.0)))


func _exit_tree() -> void:
	if not _audio0.is_empty():
		AudioServer.set_bus_mute(0, _audio0[0])
		AudioServer.set_bus_volume_db(0, _audio0[1])


func reset_layout() -> void:
	if FileAccess.file_exists(layout_path):
		DirAccess.remove_absolute(ProjectSettings.globalize_path(layout_path) if layout_path.begins_with("user://") else layout_path)
	layout = LY.load_layout(layout_path)
	relayout()


## back to the main menu (the pick screen's BACK, the end screen's MENU, QUIT TO MENU)
func to_menu() -> void:
	if front == null:
		queue_free()
		return
	front.wipe(func():
		end_bout()
		front.open("main"))


## the bout is left: nothing plays on, the overlays go
func end_bout() -> void:
	play_gen += 1
	busy = false
	paused = false
	for o in [pick_ov, end_ov, gaunt_ov]:
		if o != null and is_instance_valid(o):
			o.queue_free()
	pick_ov = null
	end_ov = null
	gaunt_ov = null
	for c in showl.get_children():
		c.queue_free()
	if snd != null:
		snd.stop()


func gauntlet_open(fid: String) -> void:
	end_bout()
	gaunt = preload("res://scripts/ui/mmaduel/PCGauntlet.gd").new()
	gaunt.open(self, fid)


func rerender() -> void:
	if q != null:
		render(D.snap(st, human), q)


## the screen's own (PunchersChance overrides both)
func relayout() -> void:
	pass


func render(_s: Dictionary, _qq) -> void:
	pass
