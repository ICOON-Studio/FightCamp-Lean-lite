extends Control
## PUNCHER'S CHANCE, the new fight (FIGHT2PORT3B, S621): the flow of a bout on screen - proto/mmaduel/fight2/web/app.mjs in the game.
## The rules decide (scripts/rules/fight2), this plays what they decided one thing at a time and waits for the player. The parts:
## F2Show (one thing that happened), F2Ring (the men in our 3D cage), F2Hud (everything around them), F2Fx (numbers and stamps), F2Tip (the hover panel), F2Menus (the
## fighter, the rules, the end), F2RunScreens (the road, the reward). A bout on a seed is the page's bout on that seed.
## For tests and tools: instant, seed_fix, s, live, lines, chain, save_dir, start(cfg), choose(o), menu(), run_on(run).

const K := preload("res://scripts/ui/fight2/F2Kit.gd")
const Ring := preload("res://scripts/ui/fight2/F2Ring.gd")
const Hud := preload("res://scripts/ui/fight2/F2Hud.gd")
const Fx := preload("res://scripts/ui/fight2/F2Fx.gd")
const Lock := preload("res://scripts/ui/fight2/F2Lock.gd")
const Tip := preload("res://scripts/ui/fight2/F2Tip.gd")
const Menus := preload("res://scripts/ui/fight2/F2Menus.gd")
const RunScreens := preload("res://scripts/ui/fight2/F2RunScreens.gd")
const Fight := preload("res://scripts/rules/fight2/F2Fight.gd")
const Bots := preload("res://scripts/rules/fight2/F2Bots.gd")
const Builds := preload("res://scripts/rules/fight2/F2Builds.gd")
const Run := preload("res://scripts/rules/fight2/F2Run.gd")
const Show := preload("res://scripts/ui/fight2/F2Show.gd")
const MDRng := preload("res://scripts/rules/mmaduel/MDRng.gd")
const SPEEDS := [1.0, 1.5, 2.0]

var instant := false          # no waits, no 3D, no sound (tests)
var seed_fix := 0             # 0 = the clock
var save_dir := "user://"
var s = null                  # the fight (F2Fight's state); null = no bout on
var live := false             # the player may click
var lines: Array = []         # the log as shown: {t: words, c: whose}
var chain: Array = []         # this turn's tiles
var turn := "A"               # whose tiles they are
var turn_n := 0               # F2LAYOUT2: as the log has told it - the turn of the round, the round, who started it
var round_n := 1
var first := "A"
var aim := {}                 # what the thing he points at would do (F2HudSays.aim): the stripes on the bars
var open_log := false
var speed := 1.0
var run = null                # the run on (F2Run), or null
var v := {}                   # what the bars show: follows the log while it plays, then is set to the real state
var names := {"A": "You", "B": "Blake"}
var mind := "champion"
var last := {}                # what the last bout was started with
var ring: Control
var hud: Control
var fx: Control
var lock: Control
var tips: Control
var menus: Control
var runs: Control
var shows: RefCounted          # one thing that happened, on the screen (F2Show)
var _rng := {}
var _at := 0
var _gen := 0
var _leave: Control = null
var _task := -1


func _ready() -> void:
	name = "Fight2"
	position = Vector2.ZERO
	size = Vector2(1920, 1080)
	mouse_filter = Control.MOUSE_FILTER_STOP
	ring = Ring.new()
	ring.instant = instant
	add_child(ring)
	ring.build()
	hud = Hud.new()
	add_child(hud)
	hud.build(self)
	hud.visible = false
	fx = Fx.new()
	fx.quiet = instant
	add_child(fx)
	fx.build()
	lock = Lock.new()   # HITFX2: the Lock is seen
	lock.quiet = instant
	add_child(lock)
	lock.build()
	lock.frame_under(self, ring.get_index() + 1)
	lock.thud = func(i: int) -> void: ring.sound("block", 0.45 + 0.1 * i)
	lock.row = hud.mid.lock_at
	menus = Menus.new()
	add_child(menus)
	menus.build(self)
	runs = RunScreens.new()
	add_child(runs)
	runs.build(self)
	menus.move_to_front()   # How it plays opens over the run's screens too
	shows = Show.new()
	shows.scr = self
	tips = Tip.new()
	add_child(tips)
	get_viewport().size_changed.connect(func() -> void: center(get_viewport_rect().size))
	center(get_viewport_rect().size)
	var kept: Dictionary = load_json("fight2_build.json", {})
	set_speed(float(kept.get("speed", 1.0)))
	menu()


## a window wider than 16:9 (his maximised one is) shows more than 1920 across: the frame stands in its middle, dark to both sides
func center(view: Vector2) -> void:
	position.x = maxf(0.0, floorf((view.x - size.x) / 2.0))


func _draw() -> void:
	draw_rect(Rect2(-1200, 0, size.x + 2400, size.y), K.GROUND)


func _has_point(_p: Vector2) -> bool:
	return true   # nothing under this screen answers a click beside it


func _exit_tree() -> void:
	_gen += 1
	if _task >= 0:
		WorkerThreadPool.wait_for_task_completion(_task)
		_task = -1


# ---- what the page keeps in localStorage -------------------------------------------------------------------------------
func load_json(file: String, default: Variant) -> Variant:
	if not FileAccess.file_exists(save_dir + file):
		return default
	var got = JSON.parse_string(FileAccess.get_file_as_string(save_dir + file))
	return Fight._int_tree(got) if typeof(got) == TYPE_DICTIONARY else default


func save_json(file: String, d: Variant) -> void:
	if d == null:
		if FileAccess.file_exists(save_dir + file):
			DirAccess.remove_absolute(save_dir + file)
		return
	var f := FileAccess.open(save_dir + file, FileAccess.WRITE)
	if f != null:
		f.store_string(JSON.stringify(d))


func set_speed(x: float) -> void:
	speed = x if SPEEDS.has(x) else 1.0
	ring.speed = speed


func next_speed() -> void:
	set_speed(SPEEDS[(SPEEDS.find(speed) + 1) % SPEEDS.size()])
	menus.keep()
	hud._system()


# ---- start, leave, the end of a bout -----------------------------------------------------------------------------------
func new_seed() -> int:
	return seed_fix if seed_fix != 0 else int(Time.get_unix_time_from_system() * 1000.0) % 1000000000


func start(cfg: Dictionary) -> void:
	if cfg.has("run_new"):
		run_on(Run.new_run(cfg.run_new, new_seed()))
		return
	if cfg.has("run_on"):
		run_on(cfg.run_on)
		return
	last = cfg
	_gen += 1
	var sd := new_seed()
	var r = cfg.get("run")
	var x: Dictionary = Run.foe(r) if r != null else {}
	run = r
	names.B = str(x.name) if r != null else "Blake"
	mind = str(x.mind) if r != null else str(cfg.get("mind", "champion"))   # how well he plays: a run's man, or the level picked
	var me: Dictionary = Run.man(r) if r != null else Builds.fighter(cfg.me, cfg.get("build", {}), "You")
	var him: Dictionary = Builds.fighter(x.art, x.build, x.name) if r != null else Builds.fighter(cfg.him, {}, names.B)
	s = Fight.new_fight(me, him, sd)
	_rng = MDRng.make_rng(sd ^ 0x55aa)
	_at = 0
	lines = []
	chain = []
	turn = "A"
	turn_n = 0
	round_n = 1
	first = str(s.first)
	aim = {}
	open_log = false
	v = {"A": snap_man(s.f.A), "B": snap_man(s.f.B)}
	menus.clear()
	runs.clear()
	close_leave()
	hud.fresh()
	hud.visible = true
	ring.open()
	ring.bed(true)
	ring.fence = null
	ring.sync({"range": "mid", "ground": null, "clinch": null})
	pump()


func _clear() -> void:
	_gen += 1
	live = false
	s = null
	hud.visible = false
	tips.hide_tip()
	menus.clear()
	runs.clear()
	close_leave()
	ring.bed(false)


func menu() -> void:
	_clear()
	run = null
	menus.open_build(load_json("fight2_run.json", null))


func open_rules() -> void:
	menus.open_rules()


## back to the title: the screen that opened this one is under it
func leave_game() -> void:
	_clear()
	queue_free()


## the bout is over: one bout offers it again; in a run a win pays out and a loss is fought again
func finish() -> void:
	var r = last.get("run")
	if r == null:
		menus.open_end(s, [["Fight again", func() -> void: start(last), true], ["Change my fighter", menu, false]])
		return
	var won: bool = s.over.w == "A"
	r.fresh = null
	Run.result(r, won)
	save_json("fight2_run.json", r)
	if won:
		menus.open_end(s, [["The run is won" if r.done else "Your reward", func() -> void: run_on(r), true]])
	else:
		menus.open_end(s, [["Fight him again", func() -> void: start({"run": r}), true], ["Give up the run", give_up, false]])


func give_up(again: String = "") -> void:
	save_json("fight2_run.json", null)
	if again != "":
		run_on(Run.new_run(again, new_seed()))
	else:
		menu()


func run_on(r: Dictionary) -> void:
	_clear()
	run = r
	save_json("fight2_run.json", r)
	if r.owe != null:
		runs.reward(r)
	else:
		runs.road(r)


# ---- the flow ----------------------------------------------------------------------------------------------------------
static func snap_man(f: Dictionary) -> Dictionary:
	return {"hp": f.hp, "breath": f.breath, "dead": f.dead, "wind": f.wind, "lock": f.lock, "rhythm": f.rhythm, "cut": f.cut, "hand": f.hand.size(),
		"dmg": f.dmg, "ctrl": f.ctrl, "downs": f.downs, "head": 0}


## the bars set to the real state; head = what his head took this turn (9 in one turn drops a man). The last punch of a bout is not in
## the rules' count: what was shown stays.
func snap() -> void:
	var o := "B" if s.turn == "A" else "A"
	var was: int = int(v[o].head)
	for w in ["A", "B"]:
		v[w] = snap_man(s.f[w])
	v[o].head = was if s.over != null else Fight.num(s.f[s.turn].t, "head")


func draw_hud() -> void:
	if s != null:
		hud.render(s, v)


func say(t: String, c: String = "") -> void:
	lines.append({"t": t, "c": c})


func pump() -> void:
	var g := _gen
	live = false
	while true:
		var log: Array = s.log.slice(_at)
		_at = s.log.size()
		for i in log.size():
			await shows.event(log[i], log, i)
			if g != _gen:
				return
		snap()
		if s.over != null:
			draw_hud()
			finish()
			return
		ring.settle(s.fence)
		if Fight.actor(s) == "B":
			await ring.wait(260 if s.phase == "main" else 60)
			if g != _gen:
				return
			var o: Dictionary = await _his_move()
			if g != _gen:
				return
			Fight.act(s, o)
			continue
		if s.phase == "answer" and Fight.options(s).size() == 1:
			say(_no_answer(), "you")
			draw_hud()
			await ring.wait(700)
			if g != _gen:
				return
			Fight.act(s, {"k": "take"})
			continue
		break
	live = true
	fx.unstamp()
	draw_hud()


## he cannot answer this one: why (app.mjs pump)
func _no_answer() -> String:
	var b := int(s.f.A.breath)
	if str(s.pend.kind) == "feint":
		return "Reacting needs %d breath, you have %d." % [int(s.pend.pay), b]
	if str(s.pend.kind) == "hold":
		return "Pulling free needs %d breath, you have %d." % [Fight.cover_cost(s), b]
	return "No answer card for it, and %s to cover up with." % ("only %d breath" % b if b else "no breath")


## his choice, worked out beside the picture (a Champion plays 14 futures through: too long for one frame). The same generator, the
## same choice as the page's.
func _his_move() -> Dictionary:
	if instant or mind == "novice":
		return Bots.mind(mind, s, _rng)
	var copy: Dictionary = s.duplicate(true)
	var r: Dictionary = _rng.duplicate()
	var got := {}
	var who := mind
	var id := WorkerThreadPool.add_task(func() -> void: got.o = Bots.mind(who, copy, r))
	_task = id
	while not WorkerThreadPool.is_task_completed(id):
		await ring.frame
	if _task == id:
		WorkerThreadPool.wait_for_task_completion(id)
		_task = -1
	_rng = r
	return got.o


func choose(o: Dictionary) -> void:
	if not live or s == null:
		return
	live = false
	aim = {}
	tips.hide_tip()
	Fight.act(s, o)
	pump()


# ---- keys: 1-9 play a card, Space ends the turn, Esc asks -------------------------------------------------------------
func _unhandled_key_input(e: InputEvent) -> void:
	if not (e is InputEventKey) or not e.pressed or e.echo:
		return
	var k: int = e.keycode
	if k == KEY_ESCAPE:
		_escape()
	elif not live or s == null or _leave != null or menus.rules_open():
		return
	elif k >= KEY_1 and k <= KEY_9:
		var i := k - KEY_1
		if i < s.f.A.hand.size():
			for o in Fight.options(s):
				if str(o.k) in ["card", "answer"] and int(o.u) == int(s.f.A.hand[i].u):
					choose(o)
					break
	elif k == KEY_SPACE and s.phase == "main":
		choose({"k": "end"})
	else:
		return
	if is_inside_tree():
		get_viewport().set_input_as_handled()


func _escape() -> void:
	if menus.rules_open():
		menus.close_rules()
	elif _leave != null:
		close_leave()
	elif s != null and s.over == null:
		ask_leave()
	elif s != null or runs.is_open():
		menu()
	else:
		leave_game()


func ask_leave() -> void:
	tips.hide_tip()
	_leave = K.layer(self, "LeaveBox")
	_leave.mouse_filter = Control.MOUSE_FILTER_STOP
	var b := K.box(_leave, Rect2(710, 380, 500, 190), K.ASK, K.GOLD, 3)
	K.word(b, "Leave the fight?", 40, K.TXT, Rect2(0, 22, 500, 44), K.BIG, HORIZONTAL_ALIGNMENT_CENTER)
	K.says(b, "LeaveNo", Rect2(30, 94, 210, 66), "Stay", "", 28, close_leave, {"bg": K.GO, "rim": K.GO_RIM})
	K.says(b, "LeaveYes", Rect2(260, 94, 210, 66), "Leave", "", 28, menu)


func close_leave() -> void:
	if _leave != null:
		remove_child(_leave)
		_leave.queue_free()
		_leave = null
