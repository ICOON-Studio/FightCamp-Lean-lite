extends Control
## PUNCHER'S CHANCE - the card fight, as on the web page (MMAPORT3, S607). The owner played the page (v0.607.1) and asked: "Can you
## port the html to our existing hud ?" and "make our hud editable so i can drag,move,rezise things". This screen is that page in
## the game: one bout on MDRules (rules v14 LIVE / v15 TEST + the owner's rulings), the LOOKAHEAD bot in his seat, the engine's own
## questions in the engine's order (commit -> read -> react -> discard, like web/play.mjs), each event played out with its effect.
## Parts: PCHud (panels, round box), PCStage, PCCorner (position box, turn line), PCLog, PCBoard (the strip), PCPanels (choices /
## GO), PCScreens (pick, end, HOW TO PLAY), PCFx, PCTips (every hover, through Fight4Tip), PCHudEdit + PCLayout (EDIT HUD).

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
const PCStage := preload("res://scripts/ui/mmaduel/PCStage.gd")
const PCFx := preload("res://scripts/ui/mmaduel/PCFx.gd")
const PCHudEdit := preload("res://scripts/ui/mmaduel/PCHudEdit.gd")
const Fight4Tip := preload("res://scripts/ui/fight4/Fight4Tip.gd")
const Fight4Sound := preload("res://scripts/ui/fight4/Fight4Sound.gd")
const FIGHTERS := ["fighter_pressure_boxer", "fighter_kickboxer", "fighter_chain_wrestler", "fighter_bjj_technician"]
const DELAY := {"START": 320, "SLOT": 430, "READ": 700, "REACT": 560, "CONTEST": 560, "MISS": 560, "DMG": 600, "KNOCKDOWN": 1200,
	"CONTROL_OK": 760, "FAILED": 560, "FIZZLE": 620, "BAITED": 620, "REF_STANDUP": 1200, "ROUND_END": 1600, "CLINCH_BREAK": 480,
	"PIVOT_OUT": 420, "END": 380, "LIMPING": 520, "RIDE_ADVANCE": 520, "GUARD_SET": 420, "GUARD_SOAK": 420, "METER": 260, "METER_PAY": 380}

# ---- set before add_child (tests, stills)
var instant := false                  ## play every event at once (tests): no waits, no sound
var settings_path := "user://pc_settings.json"
var layout_path := LY.USER
var start_rules := ""                 ## "" = the saved pick, else v14 / v15
var show_help_first := true

# ---- the bout (web U)
var rules_key := "v14"
var rules_version := ""
var tune: Dictionary = {}
var C: Dictionary = {}
var R: Dictionary = {}
var v15 := false
var st = null
var human := 0
var ids: Array = []
var names: Array = []
var seed := ""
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
var busy := false
var q = null
var go_lines: Dictionary = {}
var speed := 1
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


func _ready() -> void:
	name = "PunchersChance"
	position = Vector2.ZERO
	size = Vector2(1920, 1080)
	mouse_filter = Control.MOUSE_FILTER_STOP
	_load_settings()
	snd = Fight4Sound.new()
	snd.pace = 0.0 if instant or DisplayServer.get_name() == "headless" else 1.0
	K.box(self, Rect2(0, 0, 1920, 1080), Color("#0c121d"))
	stage = PCStage.new()
	stage.position = Vector2(0, 150)
	stage.size = Vector2(1920, 490)
	stage.pick.connect(on_target)
	add_child(stage)
	K.box(self, Rect2(0, 640, 1920, 440), Color("#0a0f18"), Color("#1d2a40"), [0, 2, 0, 0])
	for pc in TX.PIECES:
		var h := Control.new()
		h.name = pc[0]
		h.mouse_filter = Control.MOUSE_FILTER_IGNORE
		add_child(h)
		holders[pc[0]] = h
	fx = PCFx.new()
	fx.size = Vector2(1920, 1080)
	add_child(fx)
	fx.freeze = false
	var ver := K.lab(self, "v" + TX.VERSION, Vector2(1820, 1056), Vector2(92, 20), "r", 14, Color("#56657d"), 2)
	ver.mouse_filter = Control.MOUSE_FILTER_PASS
	K.tip(ver, tip_for("res:CHANGES"))
	K.btn(self, "EDIT HUD", Rect2(1700, 1054, 100, 24), "ghost small", func(): edit_hud(edit == null), 15).name = "EditHud"
	K.btn(self, "HOW TO PLAY", Rect2(1576, 1054, 116, 24), "go", func(): show_help(true), 15).name = "HowToPlay"
	tipl = Fight4Tip.new()
	add_child(tipl)
	tipl.build()
	set_rules(start_rules if start_rules != "" else rules_key)
	pick_sel.seed = str(randi_range(100000, 999999))
	show_pick()
	if show_help_first and not _settings().get("howto_seen", false):
		show_help(true)


# ---- rules and settings
func set_rules(key: String) -> void:
	rules_key = key if TX.RULESETS.any(func(r): return r.v == key) else TX.RULES_DEFAULT
	tune = MDContent.load_ruleset(rules_key)
	C = MDContent.load_content(tune, str(tune._content), str(tune._decks))
	R = C.rules
	rules_version = str(MDContent._raw(MDContent.RULESETS[rules_key]).get("rules_version", ""))
	v15 = true if (R.get("sigStyle") or R.get("guardPool", 0)) else false
	layout = LY.load_layout(layout_path)
	relayout()


func _settings() -> Dictionary:
	var v = JSON.parse_string(FileAccess.get_file_as_string(settings_path)) if FileAccess.file_exists(settings_path) else null
	return v if typeof(v) == TYPE_DICTIONARY else {}


func _load_settings() -> void:
	var s: Dictionary = _settings()
	hints = bool(s.get("hints", false))
	if start_rules == "":
		rules_key = str(s.get("rules", TX.RULES_DEFAULT))


func save_settings(extra: Dictionary = {}) -> void:
	var s: Dictionary = _settings()
	s.hints = hints
	s.rules = rules_key
	s.merge(extra, true)
	var f := FileAccess.open(settings_path, FileAccess.WRITE)
	if f != null:
		f.store_string(JSON.stringify(s))


func relayout() -> void:
	LY.apply(holders, layout, v15)
	if st != null:
		render(snaps[mini(shown, snaps.size()) - 1] if shown > 0 and not snaps.is_empty() else D.snap(st), q)


# ---- the bout
func start(you: String, him: String, seed_s: String) -> void:
	seed = seed_s
	ids = [you, him]
	names = [C.fighters[you].name, C.fighters[him].name]
	var n: int = int(seed_s) if seed_s.is_valid_int() else MDRng.hash_seed([seed_s])
	snaps = []
	var hook := func(s: Dictionary): snaps.append(D.snap(s))
	st = MDRules.new_bout(tune, you, him, n, hook)
	bot = MDBot.new("LOOKAHEAD", MDRng.hash_seed([n, "b"]), {})
	ghost = MDBot.new("LOOKAHEAD", MDRng.hash_seed([n, "a"]), {})
	human_answers = []
	shown = 0
	decor = D.fresh()
	draft = []
	focus = -1
	pending = null
	msg = null
	hand_open = false
	pick_t = ""
	_log_upto = -1
	for o in [pick_ov, end_ov]:
		if o != null:
			o.queue_free()
	pick_ov = null
	end_ov = null
	fx.clear_ribbons()
	fx.speed = speed
	snd.start()
	_bots_until_human()
	_play()


func _submit(what: String, who: int, v) -> String:
	match what:
		"commit":
			return MDRules.commit(st, who, v if v != null else [])
		"read":
			return MDRules.read(st, who, v)
		"react":
			return MDRules.react(st, who, v)
		"discard":
			return MDRules.discard(st, who, v)
	return "no question"


## the bot answers every question of its seat (the page's Duel: the bot is asked once, in the engine's order)
func _bots_until_human() -> void:
	q = null
	while true:
		var p: Dictionary = MDRules.pending(st)
		if p.what == "over":
			return
		if p.who == human:
			q = {"t": p.what, "st": st, "pi": p.who, "k": p.k, "opts": p.opts}
			return
		var err: String = _submit(p.what, p.who, bot.answer(st, p))
		if err != "":
			push_error("Puncher's Chance: the bot's answer was refused: " + err)
			return


func answer(v) -> void:
	if busy or q == null:
		return
	human_answers.append([q.t, v])
	var err: String = _submit(q.t, human, v)
	if err != "":
		push_error("Puncher's Chance: answer refused: " + err)
		return
	_bots_until_human()
	_play()


func _play() -> void:
	busy = true
	if is_instance_valid(Fight4Tip.cur):
		Fight4Tip.cur.hide_tip()
	R = st.rules
	if instant:
		while shown < st.log.size():
			D.apply(self, st.log[shown], snaps[shown], true)
			shown += 1
		_done_playing()
		return
	_next_at = 0.0


func _process(_d: float) -> void:
	if not busy or instant or st == null:
		return
	var t: float = Time.get_ticks_msec()
	if t < _next_at and not skip:
		return
	if shown >= st.log.size():
		skip = false
		_done_playing()
		return
	var ev: Dictionary = st.log[shown]
	var s: Dictionary = snaps[shown]
	D.apply(self, ev, s, false)
	render(s, null)
	shown += 1
	_next_at = t + float(DELAY.get(ev.t, 0)) / speed


func _done_playing() -> void:
	busy = false
	on_question(q)


func on_question(qq) -> void:
	q = qq
	if q == null:
		render(D.snap(st), null)
		if st.over != null:
			show_end()
		return
	if auto:
		render(D.snap(st), q)
		answer(ghost.answer(st, MDRules.pending(st)))
		return
	var mine: bool = pending != null and pending.act == st.actNo and pending.k == q.k
	if q.t == "read":
		var s: Dictionary = st.plan.cards[q.k]
		if mine or st.f[q.pi].token <= 0 or (s.tell != "ATTACK" and q.k > 0):
			answer(null)
			return
	if q.t == "react" and mine:
		var v = pending.iid
		pending = null
		answer(v)
		return
	pending = null
	if q.t == "commit":
		draft = []
		focus = -1
		pick_t = ""
		msg = null
		hand_open = false
	render(D.snap(st), q)


# ---- drawing one moment
func render(s: Dictionary, qq) -> void:
	R = st.rules if st != null else R
	HUD.panel(holders.pYou, s, human, self)
	HUD.panel(holders.pHim, s, 1 - human, self)
	HUD.mid(holders.mid, s, self)
	stage.draw_state(s, human)
	var armed: bool = qq != null and qq.t == "commit" and not auto
	stage.arm(armed)
	if armed:
		var en: Dictionary = {"head": true, "body": true, "legs": true, "self": true}
		for o in OP.plan_options(qq.st, qq.pi, draft):
			en[o.target] = true
		stage.enable(en)
	CORNER.badge(holders.badge, s, qq, self)
	var f: Array = s.f
	var tok := func(p: int):
		return (f[p].token > 0) if s.plan != null and s.plan.pi != p else null
	BOARD.render(holders.rows, BOARD.cells(self, s, qq), [{"who": "HIM", "token": tok.call(1 - human), "reads": f[1 - human].reads},
		{"who": "YOU", "token": tok.call(human), "reads": f[human].reads}], self)
	CORNER.header(holders.hdr, s, qq, self)
	PANELS.left(holders.left, self, s, qq)
	PANELS.right(holders.right, self, s, qq)
	var upto: int = mini(shown + 1, st.log.size()) if st != null else 0
	if upto != _log_upto:
		_log_upto = upto
		LOG.render(holders.flog, st.log, upto, self)


func rerender() -> void:
	if q != null:
		render(D.snap(st), q)


# ---- the parts call these
func tip_for(key: String):
	return TIPS.tip_for(self, key)


## the page's MMA.stepUntil: the human seat's own LOOKAHEAD answers until pred(q) holds, then the screen shows that question as
## it would (every event applied quietly). Used by the stills, so the game and the page show the same moment of the same bout.
func step_until(pred: Callable, mx: int = 3000) -> String:
	var n: int = 0
	while q != null and not pred.call(q) and n < mx:
		n += 1
		var v = ghost.answer(st, MDRules.pending(st))
		human_answers.append([q.t, v])
		_submit(q.t, human, v)
		_bots_until_human()
	decor = D.fresh()
	R = st.rules
	for i in st.log.size():
		D.apply(self, st.log[i], snaps[i], true)
	shown = st.log.size()
	pending = null
	busy = false
	if q != null and q.t == "commit":
		draft = []
		focus = -1
		pick_t = ""
		msg = null
		hand_open = false
	_log_upto = -1
	render(D.snap(st), q)
	if q == null and st.over != null:
		show_end()
	return q.t if q != null else "over"


## a click by name, as the page's data-act (the screen test uses it)
func on_act_test(a: String) -> void:
	ACTS.on_act(self, a)


func act_cb(a: String) -> Callable:
	return ACTS.on_act.bind(self, a)


func on_target(t: String) -> void:
	ACTS.on_target(self, t)


func fx_ribbon(text: String, kind: String = "flat", side: int = -1, sub: String = "", ms: int = 1400) -> void:
	fx.ribbon(text, kind, side, sub, ms, 196.0 if v15 else 160.0)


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


# ---- overlays
func show_pick() -> void:
	if end_ov != null:
		end_ov.queue_free()
		end_ov = null
	if pick_ov != null:
		pick_ov.queue_free()
	pick_ov = SCREENS.pick(self, self)
	_raise()


func show_end() -> void:
	if end_ov != null:
		end_ov.queue_free()
	end_ov = SCREENS.end(self, self)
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
	_raise()


## the tip layer and the bottom buttons stay on top of every overlay
func _raise() -> void:
	for n in ["EditHud", "HowToPlay"]:
		var c: Node = get_node_or_null(n)
		if c != null and edit == null:
			move_child(c, -1)
	if edit != null:
		move_child(edit, -1)
	move_child(tipl, -1)


func _unhandled_key_input(e: InputEvent) -> void:
	if e is InputEventKey and e.pressed and not e.echo:
		if ACTS.on_key(self, e):
			get_viewport().set_input_as_handled()
