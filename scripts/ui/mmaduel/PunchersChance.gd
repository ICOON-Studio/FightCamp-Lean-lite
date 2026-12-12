extends "res://scripts/ui/mmaduel/PCBase.gd"
const F5 := preload("res://scripts/ui/mmaduel/PCFive.gd")   # FIVEFIX1
const MDTurn := preload("res://scripts/rules/mmaduel/MDTurn.gd")
## PUNCHER'S CHANCE - the card fight, as on the web page (MMAPORT3, S607). The owner played the page (v0.607.1) and asked: "Can you
## port the html to our existing hud ?" and "make our hud editable so i can drag,move,rezise things". This screen is that page in
## the game: one bout on MDRules (rules v14 LIVE / v15 TEST + the owner's rulings), the LOOKAHEAD bot in his seat, the engine's own
## questions in the engine's order (commit -> read -> react -> discard, like web/play.mjs), each event played out with its effect.
## Parts: PCHud (panels, round box), PCStage, PCCorner (position box, turn line), PCLog, PCBoard (the strip), PCPanels (choices /
## GO), PCScreens (pick, end, HOW TO PLAY), PCFx, PCTips (every hover, through Fight4Tip), PCHudEdit + PCLayout (EDIT HUD).
## MMAPORT4 (S607): the page's later versions in the game - the front end (PCFront: intro, menus, settings, pause, the corner wipe),
## the rendered men (PCArt) and the ground from above (PCMat), the arena (PCArena), the show (PCShow, PCHitFx, the play-out PCPlay),
## the Gauntlet (PCGauntlet on MDRun). State and helpers: PCBase.gd.
const PCArt := preload("res://scripts/ui/mmaduel/PCArt.gd")
const PCMat := preload("res://scripts/ui/mmaduel/PCMat.gd")
const PCArena := preload("res://scripts/ui/mmaduel/PCArena.gd")
const PCFront := preload("res://scripts/ui/mmaduel/PCFront.gd")
const PLAY := preload("res://scripts/ui/mmaduel/PCPlay.gd")
const A3 := preload("res://scripts/ui/mmaduel/PCAnswer3.gd")   # ANSWER3: the answer shields
const RF := preload("res://scripts/ui/mmaduel/PCRuleFix.gd")   # RULEFIX1 B: an answer his hidden card forbade
const P3D := preload("res://scripts/ui/mmaduel/PC3D.gd")   # FIGHT3D1: the fight in our 3D ring (the 2D stage stays for headless / PICTURES)
var p3d = null

const PCStage := preload("res://scripts/ui/mmaduel/PCStage.gd")
const CLEAN := preload("res://scripts/ui/mmaduel/PCClean.gd")   # HUDCLEAN1: the stage cleared
const PCFx := preload("res://scripts/ui/mmaduel/PCFx.gd")
const Fight4Sound := preload("res://scripts/ui/fight4/Fight4Sound.gd")
const DELAY := {"START": 320, "SLOT": 430, "READ": 700, "REACT": 560, "CONTEST": 560, "MISS": 560, "DMG": 600, "KNOCKDOWN": 1200,
	"CONTROL_OK": 760, "FAILED": 560, "FIZZLE": 620, "BAITED": 620, "REF_STANDUP": 1200, "ROUND_END": 1600, "CLINCH_BREAK": 480,
	"PIVOT_OUT": 420, "END": 380, "LIMPING": 520, "RIDE_ADVANCE": 520, "GUARD_SET": 420, "GUARD_SOAK": 420, "METER": 260, "METER_PAY": 380}

func _ready() -> void:
	name = "PunchersChance"
	position = Vector2.ZERO
	size = Vector2(1920, 1080)
	mouse_filter = Control.MOUSE_FILTER_STOP
	_load_settings()
	snd = Fight4Sound.new()
	snd.pace = 0.0 if instant or DisplayServer.get_name() == "headless" else 1.0
	K.box(self, Rect2(0, 0, 1920, 1080), Color("#0c121d"))
	art = PCArt.new()
	add_child(art)
	art.build(0.0 if instant or DisplayServer.get_name() == "headless" else 1.0)
	arena = PCArena.new()
	art.add_child(arena)
	art.move_child(arena, 2)   # over the ring picture, under the men (the page's #arena)
	arena.build()
	apply_view()
	stage = PCStage.new()
	stage.position = Vector2(0, 150)
	stage.size = Vector2(1920, 490)
	stage.pick.connect(on_target)
	stage.art_on = true
	stage.art_node = art
	CLEAN.holder(self).add_child(stage)   # HUDCLEAN1: the zones scaled like the men
	mat = PCMat.new()
	mat.position = Vector2(0, 150)
	mat.size = Vector2(1920, 490)
	CLEAN.holder(self).add_child(mat)
	stage.mat = mat
	stage.gart = art.ground
	K.box(self, Rect2(0, 640, 1920, 440), Color("#0a0f18"), Color("#1d2a40"), [0, 2, 0, 0])
	for pc in TX.PIECES:
		var h := Control.new()
		h.name = pc[0]
		h.mouse_filter = Control.MOUSE_FILTER_IGNORE
		add_child(h)
		holders[pc[0]] = h
	CLEAN.setup(self)   # HUDCLEAN1: the log's last line + its window, the Guard meter
	fx = PCFx.new()
	fx.size = Vector2(1920, 1080)
	add_child(fx)
	fx.freeze = false
	fxl = Control.new()
	fxl.name = "FxLayer"
	fxl.size = Vector2(1920, 1080)
	fxl.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(fxl)
	# S608 owner: "why there are 2 versions ?" - in the .exe the one stamp is BuildBadge (bottom right, the same number:
	# tools/export.sh takes it from the page's version.mjs, plus the build time); this label stays for the editor and the tests.
	var ver := K.lab(self, "v" + TX.VERSION, Vector2(1820, 1056), Vector2(92, 20), "r", 14, Color("#56657d"), 2)
	ver.visible = not OS.has_feature("template")
	ver.name = "Version"
	ver.mouse_filter = Control.MOUSE_FILTER_PASS
	K.tip(ver, tip_for("res:CHANGES"))
	showl = Control.new()
	showl.name = "Show"
	showl.size = Vector2(1920, 1080)
	showl.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(showl)
	tipl = Fight4Tip.new()
	add_child(tipl)
	tipl.build()
	set_rules(start_rules if start_rules != "" else rules_key)
	pick_sel.seed = str(randi_range(100000, 999999))
	front = PCFront.new()
	front.host = self
	add_child(front)
	front.visible = false
	if not instant:
		apply_audio()
	if show_front and not instant:
		front.open("main" if intro_seen or str(setting("intro", "on")) == "off" else "intro")
		intro_seen = true
	else:
		show_pick()
		if show_help_first and not _settings().get("howto_seen", false):
			show_help(true)
	_raise()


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


func relayout() -> void:
	LY.apply(holders, layout, v15)
	if st != null:
		render(snaps[mini(shown, snaps.size()) - 1] if shown > 0 and not snaps.is_empty() else D.snap(st, human), q)


# ---- the bout
## a bout of the Gauntlet: the run deck in his seat and the ladder's boosters on him (MDRun.new_bout)
func start_gauntlet_bout(run: Dictionary, opp: Dictionary, bseed: int) -> void:
	start(run.fid, opp.fid, str(bseed), {"run": run, "opp": opp})


func start(you: String, him: String, seed_s: String, g: Dictionary = {}) -> void:
	seed = seed_s
	last_fought = seed_s   # REVIEWFIX2 10
	pick_sel.typed = false
	ids = [you, him]
	names = [C.fighters[you].name, g.opp.name if g.has("opp") else C.fighters[him].name]
	bio = g.opp if g.has("opp") and str(g.opp.get("nickname", "")) != "" else {}
	var n: int = int(seed_s) if seed_s.is_valid_int() else MDRng.hash_seed([seed_s])
	snaps = []
	var hook := func(s: Dictionary): snaps.append(D.snap(s, human))   # RULEFIX1 A: his unshown card's breath stays hidden
	if g.is_empty():
		gaunt = null if gaunt != null and gaunt.scene != "bout" else gaunt
	st = preload("res://scripts/rules/mmaduel/MDRun.gd").new_bout(tune, g.run, g.opp, n, hook) if g.has("run") else MDRules.new_bout(tune, you, him, n, hook)
	# FIVEFIX1 item 3: the very first bout (and DIFFICULTY Learner) is against the one-step bot (GREEDY); Fighter = LOOKAHEAD
	diff = diff_override if diff_override != "" else ("fighter" if instant or g.has("run") else F5.difficulty(self))
	bot = MDBot.new(F5.DIFF[diff].bot, MDRng.hash_seed([n, "b"]), {})
	coach = 0 if not g.has("run") and not auto and (coach_force or (not instant and F5.coach_on(self))) else -1
	drops = []
	last_t = ""
	counted = false
	ghost = MDBot.new("LOOKAHEAD", MDRng.hash_seed([n, "a"]), {})
	human_answers = []
	shown = 0
	decor = D.fresh()
	draft = []
	focus = -1
	pending = null
	ref_ans = null
	notes = []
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
	bell = true
	opening = true
	play_gen += 1
	paused = false
	for c in showl.get_children():
		c.queue_free()
	if not instant:
		snd.start()
	if p3d != null:
		p3d.build(self)   # FIGHT3D1: the ring is built once, when the first bout starts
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
	if q.t == "react" and v != null and not q.opts.has(int(v)):   # RULEFIX1 B: the engine will not take it - say why once his card is shown
		ref_ans = {"act": st.actNo, "k": q.k, "id": st.inst[int(v)], "why": RF.refused_why(st, q.pi, q.k, int(v))}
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
	if p3d != null and p3d.ready3d():
		p3d.run()   # FIGHT3D1: the turn's beats on the 3D clock
		return
	PLAY.run(self)


func _done_playing() -> void:
	busy = false
	on_question(q)


func on_question(qq) -> void:
	q = qq
	if q == null:
		render(D.snap(st, human), null)
		if st.over != null:
			show_end()
		return
	if auto:
		render(D.snap(st, human), q)
		answer(ghost.answer(st, MDRules.pending(st)))
		return
	var mine: bool = pending != null and pending.act == st.actNo and pending.k == q.k
	if q.t == "read":
		var s: Dictionary = st.plan.cards[q.k]
		if mine or st.f[q.pi].token <= 0 or (s.tell != "ATTACK" and (q.k > 0 or int(st.f[q.pi].reads) <= 0)):   # S617: no stop on a card with nothing to answer and no Read to spend
			answer(null)
			return
	if q.t == "react" and mine:
		var v = pending.iid
		pending = null
		answer(v)
		return
	# FIVEFIX1 item 1: no "drop one" stop (the engine's own pick drops one, said on screen and in the log); his turn with no
	# attack left on his strip plays itself
	if q.t == "discard":
		var dv: int = MDTurn.default_discard(st, q.pi)
		drops.append({"at": st.log.size(), "name": str(st.C[st.inst[dv]].name)})
		if not instant:
			fx_ribbon("DROPPED " + str(st.C[st.inst[dv]].name).to_upper(), "flat", 0, "your hand holds " + str(st.rules.handLimit), 900)
		answer(dv)
		return
	if q.t == "read":
		var left_atk := false
		for j in range(q.k, st.plan.cards.size()):
			if st.plan.cards[j].tell == "ATTACK":
				left_atk = true
		if not left_atk:
			answer(null)
			return
	pending = null
	if q.t == "commit":
		draft = []
		focus = -1
		pick_t = ""
		msg = null
		hand_open = false
	render(D.snap(st, human), q)


# ---- drawing one moment
func render(s: Dictionary, qq) -> void:
	R = st.rules if st != null else R
	HUD.panel(holders.pYou, s, human, self)
	HUD.panel(holders.pHim, s, 1 - human, self)
	HUD.mid(holders.mid, s, self)
	stage.draw_state(s, human)
	art.set_state(s, human)
	var gart: bool = art.ground != null and art.ground.ok   # GROUNDART1B: our men on the ground (PCGround owns the side camera then)
	arena.visible = s.ground == null or gart
	if not gart:
		art.cam().modulate.a = 0.0 if s.ground != null else 1.0
	var armed: bool = qq != null and qq.t == "commit" and not auto
	stage.arm(armed)
	if armed:
		var en: Dictionary = {"head": true, "body": true, "legs": true, "self": true}
		for o in OP.plan_options(qq.st, qq.pi, draft):
			en[o.target] = true
		stage.enable(en)
	CORNER.badge(holders.badge, s, qq, self)
	var f: Array = s.f
	var tok := func(p: int):   # ANSWER3: one shield an answer this turn, lit while left ([max, left])
		if s.plan == null or s.plan.pi == p:
			return null
		var a3: Dictionary = A3.ans_state(C.rules, f[p])
		return [a3.max, a3.left]
	BOARD.render(holders.rows, BOARD.cells(self, s, qq), [{"who": "HIM", "token": tok.call(1 - human), "reads": f[1 - human].reads},
		{"who": "YOU", "token": tok.call(human), "reads": f[human].reads}], self)
	CORNER.header(holders.hdr, s, qq, self)
	if qq != null and qq.t == "commit" and coach >= 0:   # FIVEFIX1 item 3: the 3-step coach on turn 1 of the first bout
		_coach_bar()
	PANELS.left(holders.left, self, s, qq)
	PANELS.right(holders.right, self, s, qq)
	var upto: int = mini(shown + 1, st.log.size()) if st != null else 0
	if upto != _log_upto:
		_log_upto = upto
		LOG.render(holders.flog, st.log, upto, self)
	CLEAN.render(self, s, upto)
	if p3d != null:
		p3d.sync(s)


## FIGHT3D1: SETTINGS > Fight view - 3D (default; the game needs a picture) or PICTURES (the 2D stage)
func apply_view() -> void:
	var want: bool = P3D.wanted(self)
	if want and p3d == null:
		p3d = P3D.new()
		add_child(p3d)
		move_child(p3d, art.get_index() + 1)   # over the ring painting, under every HUD part
		if st != null:
			p3d.build(self)
	elif not want and p3d != null:
		p3d.queue_free()
		p3d = null
		stage.visible = true
		for n in ["RingBg", "Shade", "Cam"]:
			if art.get_node_or_null(n) != null:
				art.get_node(n).visible = true


func rerender() -> void:
	if q != null:
		render(D.snap(st, human), q)


# ---- the parts call these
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
	render(D.snap(st, human), q)
	if q == null and st.over != null:
		show_end()
	return q.t if q != null else "over"


## a click by name, as the page's data-act (the screen test uses it)
# ---- overlays
## the tip layer and the bottom buttons stay on top of every overlay


## FIVEFIX1: the coach bar over the header's right part (click his head / a card / GO); HIDE ends it
func _coach_bar() -> void:
	var h: Control = holders.hdr
	var x0: float = 636.0
	var w: float = h.size.x - x0
	var bar := Control.new()
	bar.name = "Coach"
	bar.position = Vector2(x0, -8)
	bar.size = Vector2(w, 42)
	h.add_child(bar)
	K.box(bar, Rect2(Vector2.ZERO, bar.size), Color(0.03, 0.05, 0.09, 0.98), Color("#34486a"), [1, 1, 1, 1])
	var sw: float = (w - 90.0) / 3.0
	for i in 3:
		var on: bool = i == coach
		if on:
			K.box(bar, Rect2(6 + i * sw, 4, sw - 6, 34), Color(0, 0, 0, 0), K.GOLD, [1, 1, 1, 1])
		K.rt(bar, K.bb(F5.COACH[i][0], 22, K.GOLD if on else Color("#6f7f99")) + "  " + F5.COACH[i][1], Rect2(12 + i * sw, 6, sw - 16, 32), 14, K.TXT if on else Color("#6f7f99"), 0, false)
	K.btn(bar, "HIDE", Rect2(w - 80, 4, 74, 34), "ghost small", act_cb("coachoff"), 18)
