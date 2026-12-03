extends Control
## REPLAY3D1 (S597, owner: "also and option to replay fight in our 3d engine would be nice"): a finished card fight played
## again in our 3D ring. The bout (F4Bout's shape) is re-run whole through scripts/rules/fight4 first - a file that does not
## re-run plays nothing and says why - then its settled log becomes the beat list (F4BeatList) and the fight's own beat
## switch plays it on the FightStage, as FightView does: BeatFire (punch, hit reaction, block, slip, step, clinch, the count),
## RangeBreath (the range), KnockdownReplay (each knockdown's shot again in slow motion), the broadcast camera, a close-up on
## a crit. Nothing new in scripts/fight3d (METHOD: FIGHTPLAYER2) - this screen only FEEDS the shipped player a beat list.
## The 3D never decides: rounds, punches, knockdowns and the winner are the log's.
##   Replay3D.open(host, bout)   - TITLE > REPLAY A FIGHT (ReplayPick) and, phase 2, the Fight4 end panel's "Replay in 3D".
## Headless (tests) there is no picture: the beats are still fired in order (fired[]) and the end is reached, no ring built.
## User args: replay_shots=<dir> (three framed stills: a landed jab, a block, a knockdown) replay_speed=<x> replay_quit=1.

const UI := preload("res://scripts/ui/UI.gd")
const Palette := preload("res://scripts/ui/Palette.gd")
const Stage := preload("res://scripts/fight3d/FightStage.gd")
const BeatFire := preload("res://scripts/fight3d/BeatFire.gd")
const BeatClips := preload("res://scripts/fight3d/BeatClips.gd")
const RangeBreath := preload("res://scripts/fight3d/RangeBreath.gd")
const KnockdownReplay := preload("res://scripts/fight3d/KnockdownReplay.gd")
const FightView := preload("res://scripts/fight3d/FightView.gd")
const FightSfx := preload("res://scripts/audio/FightSfx.gd")
const Bout := preload("res://scripts/fight4replay/F4Bout.gd")
const Beats := preload("res://scripts/fight4replay/F4BeatList.gd")
const Shots := preload("res://scripts/fight4replay/ReplayShots.gd")

const BODIES := ["res://assets/models/metahuman/mh_boxer_11.glb", "res://assets/models/metahuman/mh_boxer_10.glb"]
const CLOSE_UP_S := 1.5
const RISE_AFTER_S := 6.8   # a knockdown he beats: back in his guard after the fall and its replay


## the few things BeatFire reads off its view (FightView's names): the body map gets told when a punch starts
class NoBody extends RefCounted:
	func land(_b: Dictionary, _at: float) -> void:
		pass


# ---- what BeatFire / KnockdownReplay read (FightView's names) ----
var stage: Node3D = null
var _vp: SubViewport
var _amb_rng := RandomNumberGenerator.new()
var t := 0.0
var _profiles := {}
var _stop := ""
var main: Node = null
var body := NoBody.new()
var replay: Node = null
var kd: Node = null
var round_n := 1
var _banner: Label
# ---- the replay ----
var B: Dictionary = {}
var names := ["", ""]
var list: Dictionary = {}
var beats: Array = []
var next := 0
var playing := false
var done := false
var stopped := ""      # why it plays nothing (a file that does not re-run)
var fired: Array = []  # every beat handed on, in order (tests)
var speed := 1.0
var paused := false
var with_3d := false
var _quiet := 0.0
var _close_left := 0.0
var _end_t := -1.0
var _beat := BeatFire.new()
var _caption: Label
var _bug: Label
var _buttons: HBoxContainer
var _end_box: HBoxContainer
var _pause_b: Button
var _speed_b: Button
var shots: Node = null


static func open(host: Node, bout: Dictionary) -> Control:
	var v := new()
	v.name = "Replay3D"
	host.add_child(v)
	v.start(bout)
	return v


func _ready() -> void:
	set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	mouse_filter = Control.MOUSE_FILTER_STOP
	var bg := ColorRect.new()
	bg.color = Color(0.03, 0.04, 0.06)
	bg.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	bg.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(bg)
	move_child(bg, 0)   # behind the ring and the HUD whenever _ready runs


func start(bout: Dictionary) -> void:
	if not is_inside_tree():   # the stage needs the tree (opened from a SceneTree's _initialize, it enters a frame later)
		await tree_entered
	B = bout
	var rr: Dictionary = Bout.rerun(bout)
	names = (bout.get("names", ["", ""]) as Array).duplicate()
	with_3d = FightView.enabled()
	if with_3d and stage == null:
		_build_ring()
	if _bug == null:
		_build_hud()
	fired = []
	done = false
	_end_t = -1.0
	_stop = ""
	_end_box.visible = false
	if str(rr.why) != "":
		_halt("THIS BOUT DOES NOT RE-RUN", "Our rules and the file disagree - nothing is played. " + str(rr.why))
		return
	list = Beats.build(rr.G.log, names)
	beats = list.beats
	_amb_rng.seed = int(bout.get("seed", 1)) * 131 + 7
	for a in OS.get_cmdline_user_args():
		if str(a).begins_with("replay_speed="):
			speed = maxf(0.25, float(str(a).get_slice("=", 1)))
		elif str(a).begins_with("replay_shots=") and with_3d and shots == null:
			shots = Shots.new(self, str(a).get_slice("=", 1), OS.get_cmdline_user_args().has("replay_quit=1"))
			add_child(shots)
	_beat.reset()
	t = 0.0
	next = 0
	round_n = 1
	_banner.text = "REPLAY - ROUND 1"
	_hud_score([0, 0])
	if with_3d:
		stage.boxers[0]["pos"] = Vector3(0, 0, -stage.gap_m * 0.5)   # WATCH AGAIN: back to the middle (FightStage.setup's places)
		stage.boxers[1]["pos"] = Vector3(0, 0, stage.gap_m * 0.5)
		stage.broadcast(true)
		for i in 2:
			stage.guard(i)
		FightSfx.bell(true)
	Engine.time_scale = speed
	playing = true


## the ring, as FightView.setup builds it: our own viewport, the stage, the knockdown replay
func _build_ring() -> void:
	var holder := SubViewportContainer.new()
	holder.stretch = true
	holder.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	holder.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(holder)
	_vp = SubViewport.new()
	_vp.own_world_3d = true
	_vp.msaa_3d = Viewport.MSAA_4X
	holder.add_child(_vp)
	stage = Stage.new()
	_vp.add_child(stage)
	stage.setup({"glb": BODIES[0], "corner": "red"}, {"glb": BODIES[1], "corner": "blue"})
	replay = KnockdownReplay.new()
	replay.name = "KnockdownReplay"
	add_child(replay)
	replay.setup(self)


func _build_hud() -> void:
	var top := PanelContainer.new()
	top.position = Vector2(40, 28)
	top.add_theme_stylebox_override("panel", _box(Color(0.05, 0.06, 0.09, 0.82)))
	add_child(top)
	_bug = UI.label("", 30, Palette.TEXT, "bold")
	top.add_child(_bug)
	_banner = UI.label("", 44, UI.GOLD, "bold")
	_banner.name = "Banner"
	_banner.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_banner.position = Vector2(0, 120)
	_banner.size = Vector2(1920, 60)
	_banner.add_theme_color_override("font_outline_color", Color.BLACK)
	_banner.add_theme_constant_override("outline_size", 10)
	add_child(_banner)
	_caption = UI.label("", 28, Palette.TEXT, "bold")
	_caption.name = "Caption"
	_caption.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_caption.position = Vector2(0, 948)
	_caption.size = Vector2(1920, 44)
	_caption.add_theme_color_override("font_outline_color", Color.BLACK)
	_caption.add_theme_constant_override("outline_size", 8)
	add_child(_caption)
	_buttons = UI.hbox(14)
	_buttons.name = "ReplayButtons"
	_buttons.position = Vector2(1480, 30)
	add_child(_buttons)
	_pause_b = _btn("PAUSE", toggle_pause)
	_speed_b = _btn("2x", toggle_speed)
	_btn("BACK", close)
	_end_box = UI.hbox(18)
	_end_box.name = "ReplayEnd"
	_end_box.position = Vector2(760, 820)
	_end_box.visible = false
	add_child(_end_box)
	var again := UI.button("WATCH AGAIN", "BtnSolid", func(): start(B))
	again.name = "WatchAgain"
	again.custom_minimum_size = Vector2(220, 56)
	_end_box.add_child(again)
	var back := UI.button("BACK", "", close)
	back.custom_minimum_size = Vector2(160, 56)
	_end_box.add_child(back)


func _btn(text: String, cb: Callable) -> Button:
	var b := UI.button(text, "", cb)
	b.custom_minimum_size = Vector2(120, 48)
	_buttons.add_child(b)
	return b


static func _box(c: Color) -> StyleBoxFlat:
	var s := StyleBoxFlat.new()
	s.bg_color = c
	s.set_corner_radius_all(6)
	s.content_margin_left = 18
	s.content_margin_right = 18
	s.content_margin_top = 8
	s.content_margin_bottom = 8
	return s


func _hud_score(score: Array) -> void:
	_bug.text = "%s  %d - %d  %s     ROUND %d" % [str(names[0]).to_upper(), int(score[0]), int(score[1]), str(names[1]).to_upper(), round_n]


func _halt(head: String, why: String) -> void:
	stopped = why
	playing = false
	_banner.text = head
	_caption.text = why
	_caption.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	_end_box.visible = true
	(_end_box.get_child(0) as Control).visible = false


func toggle_pause() -> void:
	paused = not paused
	Engine.time_scale = 0.0 if paused else speed
	_pause_b.text = "PLAY" if paused else "PAUSE"


func toggle_speed() -> void:
	speed = 1.0 if speed > 1.0 else 2.0
	_speed_b.text = "1x" if speed > 1.0 else "2x"
	if not paused:
		Engine.time_scale = speed


func close() -> void:
	Engine.time_scale = 1.0
	FightSfx.crowd_off()
	queue_free()


func _exit_tree() -> void:
	Engine.time_scale = 1.0


func _process(delta: float) -> void:
	if not playing:
		return
	t += delta
	while next < beats.size() and float(beats[next].t) <= t:
		_fire(beats[next])
		next += 1
	if _end_t >= 0.0 and t >= _end_t:
		playing = false
		done = true
		_end_box.visible = true
		Engine.time_scale = 1.0
	if not with_3d:
		return
	if _close_left > 0.0:
		_close_left -= delta
		if _close_left <= 0.0:
			stage.broadcast(true)
	stage.aim(RangeBreath.phase(beats, next, t))
	_ambient(delta)


func _fire(b: Dictionary) -> void:
	fired.append(b)
	if str(b.caption) != "":
		_caption.text = str(b.caption)
	match str(b.move):
		"bell":
			_banner.text = str(b.caption).to_upper()
			_hud_score(b.get("score", [0, 0]))
			round_n += 1
			if with_3d:
				FightSfx.bell(false)
				get_tree().create_timer(Beats.BELL_S - 0.4, false).timeout.connect(func():
					if is_instance_valid(stage):
						_banner.text = "ROUND %d" % round_n
						_hud_score(b.get("score", [0, 0]))
						for i in 2:
							stage.guard(i))
		"end":
			var w := int(B.get("result", {}).get("winner", -1))
			_banner.text = (str(names[w]).to_upper() + " WINS") if w >= 0 else "A DRAW"
			_hud_score(b.get("score", [0, 0]))
			_end_t = float(b.t) + Beats.END_S * 0.6
			if with_3d and w >= 0:
				stage.play(w, BeatClips.pick(BeatClips.WIN, stage.has_move, _amb_rng.randf()))
				FightSfx.bell(false)
		_:
			if not with_3d:
				return
			_quiet = 0.0
			if str(b.move) == "count":
				_stop = str(b.get("stop", ""))
				if _stop == "":
					var down := int(b.k)
					get_tree().create_timer(RISE_AFTER_S, false).timeout.connect(func():
						if is_instance_valid(stage):
							stage.guard(down))
			var bf: Dictionary = b.duplicate()   # BeatFire writes contact_t / clip on it: the list stays the log's
			_beat.fire(self, bf)
			if bool(b.big) and str(b.result) == "lands" and not _kd_next(next):
				_close(int(1 - int(b.k)), bf)
			if shots != null:
				shots.beat(bf)


## a crit's close-up: the side lens on the hit man's head from its contact, CLOSE_UP_S long
func _close(hit: int, bf: Dictionary) -> void:
	var wait := maxf(0.0, float(bf.get("contact_t", t)) - t - 0.15)
	get_tree().create_timer(wait, false).timeout.connect(func():
		if is_instance_valid(stage) and (replay == null or not replay.active()):
			stage.close_up(hit)
			_close_left = CLOSE_UP_S)


func _kd_next(i: int) -> bool:
	return i < beats.size() and str(beats[i].move) == "count"


## between beats the two keep working, as FightView._ambient: a short circle when the next beat is more than a second away
func _ambient(dt: float) -> void:
	if stage.v2 != null:
		return
	_quiet += dt
	var gap := float(beats[next].t) - t if next < beats.size() else 99.0
	if _quiet > 1.1 and gap > 1.2 and not stage.feet.phase() in ["clinch", "inside", "pivot"] and not _floored():
		_quiet = 0.0
		if _amb_rng.randf() < 0.65:
			stage.circle(-1 if _amb_rng.randf() < 0.5 else 1, _amb_rng.randf_range(0.3, 0.55))


func _floored() -> bool:
	for bx in stage.boxers:
		var clip := str((bx["ap"] as AnimationPlayer).current_animation)
		if clip.contains("knockout") or clip.contains("countdown"):
			return true
	return false
