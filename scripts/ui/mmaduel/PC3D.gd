extends Control
## FIGHT3D1 (S611, owner Q-S294-456 "Yes, go 3D"): Puncher's Chance's fight shown by our 3D ring: a SubViewport in the stage
## band with our FightStage (the v2 player) and the two men in their MMA kit; each turn's settled log becomes beats (MDBeatList)
## played on the 3D clock (REPLAY3D1's pace, SPEED drives it), the next choices open when the beats end. The click targets are the
## 3D men's own bones projected every frame, the hover tint on them. The 3D never decides. GROUND3D1: the ground is 3D too
## (PC3DGround: GrappleMap on our men, the ladder PCGroundLadder). Headless and Fight view: PICTURES keep the 2D stage (the
## control arm). Nothing new in scripts/fight3d outside md/ (METHOD FIGHTPLAYER2): this only FEEDS the stage a beat list.

const Stage := preload("res://scripts/fight3d/FightStage.gd")
const BeatFire := preload("res://scripts/fight3d/BeatFire.gd")
const BeatClips := preload("res://scripts/fight3d/BeatClips.gd")
const KnockdownReplay := preload("res://scripts/fight3d/KnockdownReplay.gd")
const PC3DCam := preload("res://scripts/ui/mmaduel/PC3DCam.gd")
const REPLAY_IN_FIGHT := false   # S611: see _fall
const Player2 := preload("res://scripts/fight3d/v2/Player2.gd")
const CR := preload("res://scripts/fight3d/v2/ChoreoRules.gd")
const FightClips := preload("res://scripts/fight3d/FightClips.gd")
const FightSfx := preload("res://scripts/audio/FightSfx.gd")
const MDBeatList := preload("res://scripts/fight3d/md/MDBeatList.gd")
const MDChunk := preload("res://scripts/fight3d/md/MDChunk.gd")   # S617: a card that waits for the player's answer plays with its result
const MDTakes := preload("res://scripts/fight3d/md/MDTakes.gd")
const Kick := preload("res://scripts/ui/mmaduel/PC3DKick.gd")   # FIGHT3D2: each kick's own range, the turn's range
const PCStage := preload("res://scripts/ui/mmaduel/PCStage.gd")
const HF := preload("res://scripts/ui/mmaduel/PCHitFx.gd")
const Hit := preload("res://scripts/ui/mmaduel/PC3DHit.gd")
const SHOW := preload("res://scripts/ui/mmaduel/PCShow.gd")
const D := preload("res://scripts/ui/mmaduel/PCDecor.gd")
const Ground := preload("res://scripts/ui/mmaduel/PC3DGround.gd")
const Cage := preload("res://scripts/ui/mmaduel/PC3DCage.gd")   # CAGEWALK1: the pair walks where the rules put them (the fence)
const BODIES := ["res://assets/models/metahuman/mh_boxer_01.glb", "res://assets/models/metahuman/mh_boxer_02.glb"]   # you (blue), him (red): the men the 2D pictures were rendered from (tools/pics2d_render.gd)
const BAND := Vector2(1920, 640)   # the art's area: the ring painting's place (the HUD's panels sit over its top and bottom)
const CLOSE_UP_S := 1.5
const FLOOR_H := 70.0


## what BeatFire reads off its view (FightView's names): the body map is told when a punch starts
class NoBody extends RefCounted:
	func land(_b: Dictionary, _at: float) -> void:
		pass


# ---- what BeatFire / KnockdownReplay read (FightView's names)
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
var _banner := Label.new()   # KnockdownReplay writes REPLAY here while the slow replay plays
# ---- ours
var u = null
var cage := Cage.new()       # CAGEWALK1
var ground: Node = null      # GROUND3D1: GrappleMap on the men on the ground (+ the ladder strip, ground.ladder)
var on := false              # the 3D shows the fight now (standing, clinch, a man down)
var ticking := true          # the beat clock runs (held while a round card / slam plays)
var _beat := BeatFire.new()
var fired: Array = []        # every beat handed on, in order (stills, probes)
var shapes := {}             # head / body / legs on him, self on you: PCStage's shape lists, screen px
var hover := ""
var _tint: Control
var _close_left := 0.0
var _feet_y := 600.0
var _new_round := false
var _held := [-1, -1]      # S617: [the bout, the SLOT line waiting for the player's answer]
var _last_ct := [-9.0, -9.0]   # each man's last strike contact on the clock (a knockdown falls on it)


static func wanted(host) -> bool:
	return DisplayServer.get_name() != "headless" and not host.instant and str(host.setting("view3d", "3d")) == "3d"


func _init() -> void:
	name = "Stage3D"
	position = Vector2.ZERO
	size = BAND
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	visible = false
	_amb_rng.seed = 7


## the ring, as Replay3D builds it: our own viewport, the stage (the v2 player on), the MD takes, the knockdown replay
func build(host) -> void:
	if host != null and host.has_method("setting"):
		Ground.cam_mode = str(host.setting("groundcam", "B"))   # S612: his ground camera (SETTINGS > Ground camera)
	u = host
	if stage != null:
		return
	if not is_inside_tree():
		await tree_entered
	var holder := SubViewportContainer.new()
	holder.name = "View"
	holder.stretch = true
	holder.size = BAND
	holder.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(holder)
	_vp = SubViewport.new()
	_vp.own_world_3d = true
	_vp.msaa_3d = Viewport.MSAA_4X
	holder.add_child(_vp)
	var was: Array = [Player2.force, FightClips.untouched]
	Player2.force = true          # FIGHTPLAYER2: the v2 player is this view's default (`-- fightplayer2` path)
	FightClips.untouched = true   # ... with the takes as the census measured them
	stage = Stage.new()
	stage.arena = "cage"   # CAGE3D1: the MMA fight stands in the cage
	_vp.add_child(stage)
	process_priority = 10   # S611: after the stage's own camera each frame, so his camera (PC3DCam) is the one shown
	stage.setup({"glb": BODIES[0], "corner": "blue", "game": "punchers_chance"}, {"glb": BODIES[1], "corner": "red", "game": "punchers_chance"})
	Player2.force = was[0]
	FightClips.untouched = was[1]
	MDTakes.load_into(stage)
	_banner.name = "Replay"
	_banner.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_banner.position = Vector2(0, 250)
	_banner.size = Vector2(BAND.x, 60)
	_banner.add_theme_font_size_override("font_size", 44)
	_banner.add_theme_color_override("font_outline_color", Color.BLACK)
	_banner.add_theme_constant_override("outline_size", 10)
	_banner.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(_banner)
	replay = KnockdownReplay.new()
	replay.name = "KnockdownReplay"
	add_child(replay)
	replay.setup(self)
	_tint = Control.new()
	_tint.name = "Tint"
	_tint.size = BAND
	_tint.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_tint.draw.connect(_draw_tint)
	add_child(_tint)
	stage.broadcast(true)
	ground = Ground.make(self, host)
	cage.setup(self)


func ready3d() -> bool:
	return stage != null and u != null


func _exit_tree() -> void:
	Engine.time_scale = 1.0
	CR.rest_m = CR.REST_M   # the boxing replay and the tests rest at the plain distance


## u.render's last step: 3D while they stand (or one is down), the 2D ground pictures / mat on the ground
func sync(s: Dictionary) -> void:
	if u == null:
		return
	on = stage != null   # GROUND3D1: the ground is 3D too
	visible = on
	ground.sync(s, not u.busy or _new_round)
	cage.see(s)
	u.stage.visible = not on
	for n in ["RingBg", "Shade", "Cam"]:
		var c: Control = u.art.get_node_or_null(n)
		if c != null:
			c.visible = not on
	if on and u.arena != null:
		u.arena.visible = false
	mouse_filter = Control.MOUSE_FILTER_STOP if on and u.stage.armed else Control.MOUSE_FILTER_IGNORE
	if not u.stage.armed:
		hover = ""


func _process(delta: float) -> void:
	if stage == null:
		return
	if ticking:
		t += delta
	if stage.v2 != null:
		stage.v2.clock(t, ticking and not ground.active)   # FENCE2: the standing plan waits while GrappleMap has the men (it slid the lying men's nodes)
		cage.tick(delta)
	if _close_left > 0.0:
		_close_left -= delta
		if _close_left <= 0.0:
			stage.broadcast(true)
	if on:
		if not ground.place_cam(delta, int(u.human)):   # GROUND3D1: the ground lens (his pick on the board, A until then)
			PC3DCam.place(stage, int(u.human), delta)   # S611 his camera pick (Q-458 "B low side-on, close")
		_project()
		_tint.queue_redraw()


# ---- the click targets, from the 3D men
func _bone(i: int, bone: String) -> Vector3:
	return ground.bone(i, bone)   # GROUND3D1: as drawn (on the ground GrapplePose moves them after the animation)


func _px(w: Vector3) -> Vector2:
	return stage.camera.unproject_position(w)


## a man on the screen: his face, chest, hips, knees, feet (px) and how big he is drawn (px a metre)
func man(i: int) -> Dictionary:
	var head := _bone(i, "Head")
	var neck := _bone(i, "Neck")
	var face := head + (head - neck) * 0.7
	var m := {"head": _px(face), "neck": _px(neck), "chest": _px(_bone(i, "Chest")), "hips": _px(_bone(i, "Hips")),
		"kl": _px(_bone(i, "LeftLowerLeg")), "kr": _px(_bone(i, "RightLowerLeg")), "fl": _px(_bone(i, "LeftFoot")), "fr": _px(_bone(i, "RightFoot"))}
	var ppm: float = (m.hips as Vector2).distance_to(m.neck) / 0.62
	m["ppm"] = ppm
	return m


func _project() -> void:
	var me: int = u.human
	var H := man(1 - me)
	var Y := man(me)
	var hp: float = H.ppm
	var yp: float = Y.ppm
	shapes = {"head": [["c", H.head, maxf(16.0, 0.15 * hp)]], "body": [["l", H.neck.lerp(H.hips, 0.15), H.hips, maxf(30.0, 0.36 * hp)]],
		"legs": [["l", H.hips, H.kl, maxf(18.0, 0.2 * hp)], ["l", H.kl, H.fl, maxf(14.0, 0.16 * hp)], ["l", H.hips, H.kr, maxf(18.0, 0.2 * hp)], ["l", H.kr, H.fr, maxf(14.0, 0.16 * hp)]],
		"self": [["c", Y.head, maxf(16.0, 0.15 * yp)], ["l", Y.neck, Y.hips, maxf(30.0, 0.36 * yp)], ["l", Y.hips, Y.kl, maxf(18.0, 0.2 * yp)], ["l", Y.kl, Y.fl, maxf(14.0, 0.16 * yp)],
			["l", Y.hips, Y.kr, maxf(18.0, 0.2 * yp)], ["l", Y.kr, Y.fr, maxf(14.0, 0.16 * yp)]]}
	_feet_y = maxf(maxf(H.fl.y, H.fr.y), maxf(Y.fl.y, Y.fr.y))


## the target under the mouse, in the page's layering: his head, body, legs, then you, then the floor
func target_at(m: Vector2) -> String:
	if shapes.is_empty():
		return ""
	for k in ["head", "body", "legs"]:
		for sh in shapes[k]:
			if PCStage._in(sh, m):
				return k
	for sh in shapes.self:
		if PCStage._in(sh, m):
			return "self"
	if m.y > _feet_y - FLOOR_H and m.y < _feet_y + FLOOR_H:
		return "floor"
	return ""


func _gui_input(e: InputEvent) -> void:
	if u == null or not on:
		return
	var armed: bool = u.stage.armed
	if e is InputEventMouseMotion:
		var h: String = target_at(e.position) if armed else ""
		if h != hover:
			hover = h
			mouse_default_cursor_shape = Control.CURSOR_POINTING_HAND if h != "" and (h == "self" or u.stage.enabled.has(h)) else Control.CURSOR_ARROW
	elif e is InputEventMouseButton and e.pressed and e.button_index == MOUSE_BUTTON_LEFT and armed:
		var tg: String = target_at(e.position)
		if tg != "":
			accept_event()
			u.on_target(tg)


## HUDCLEAN1's soft tint ON the man under the mouse (gold on him, blue on you)
func _draw_tint() -> void:
	if not on or hover == "" or hover == "floor" or u == null or not u.stage.armed:
		return
	if hover == "self":
		for sh in shapes.get("self", []):
			_shape(sh, Color(0.24, 0.5, 0.88, 0.14), Color(0.55, 0.72, 1.0, 0.5))
		return
	if not u.stage.enabled.has(hover):
		return
	for sh in shapes.get(hover, []):
		_shape(sh, Color(1.0, 0.82, 0.0, 0.16), Color(1.0, 0.82, 0.0, 0.6))


func _shape(sh: Array, col: Color, edge: Color) -> void:
	if sh[0] == "c":
		_tint.draw_circle(sh[1], sh[2], col)
		_tint.draw_arc(sh[1], sh[2], 0, TAU, 40, edge, 2.0, true)
	else:
		_tint.draw_line(sh[1], sh[2], col, sh[3], true)


## where a hit lands on the man (px): his face, his ribs, his lead thigh
func contact_pt(victim: int, zone: String) -> Vector2:
	var m := man(victim)
	if zone == "BODY":
		return (m.chest as Vector2).lerp(m.hips, 0.45)
	if zone == "LEGS":
		return (m.hips as Vector2).lerp(m.kl, 0.6)
	return m.head


# ---- one turn: the settled lines played on the 3D clock (PCPlay.run's steps, the clip queue replaced by the beats)
func run(_host = null) -> void:
	var gen: int = u.play_gen
	var log: Array = u.st.log
	var cut: Dictionary = MDChunk.cut(log, u.shown, int(_held[1]) if int(_held[0]) == gen else -1, u.q)
	_held = [gen, cut.held]
	var from: int = cut.from
	var s0: Dictionary = u.snaps[from] if from < u.snaps.size() else {}
	var pos0: String = "STANDING" if s0.is_empty() or (s0.ground == null and s0.kd == null) else (str(s0.ground.pos) if s0.ground != null else "KNOCKDOWN")
	ticking = true
	Engine.time_scale = float(u.speed)
	var B: Dictionary = MDBeatList.build(log, from, int(cut.to), u.names, t + 0.15, pos0)
	var by: Dictionary = {}
	for b in B.beats:
		if not by.has(int(b.line)):
			by[int(b.line)] = []
		by[int(b.line)].append(b)
	if stage.v2 != null:
		var rg: String = Kick.turn_range(u.snaps, from, log.size())   # FIGHT3D2: the pair rests at the rules' range
		CR.rest_m = CR.rest_for(rg) if rg != "" else CR.rest_m
		stage.v2.queue(B.beats.filter(func(b): return str(b.kind) in ["punch", "step"]), t, float(B.seconds))
	var wait_b: Array = []   # S617: a card's beats, held until its answer is on the screen (MDChunk.PRE), then played, then its result
	if from < u.shown:       # ... the card the player has just answered: turned over, then played with what came of it
		wait_b = by.get(from, [])
		MDChunk.reveal(log, u.snaps, from)
		u.render(u.snaps[from], null)
	while u.shown < log.size():
		await _hold()
		if not is_instance_valid(u) or gen != u.play_gen or not is_inside_tree():
			return
		var i: int = u.shown
		var ev: Dictionary = log[i]
		var s: Dictionary = u.snaps[i]
		var live: bool = not u.skip
		if not wait_b.is_empty() and not MDChunk.PRE.has(str(ev.t)):
			for b in wait_b:
				await _show(b, log)
			wait_b = []
			if not is_instance_valid(u) or gen != u.play_gen:
				return
		if ev.t == "START" and u.bell and live:
			u.render(s, null)
			ticking = false
			if u.opening:
				await SHOW.opening(u)
			await SHOW.round_slam(u, int(s.round))
			ticking = true
			u.bell = false
		if ev.t == "START":
			u.opening = false
		_new_round = ev.t in ["START", "ROUND_END", "OVER"]
		if live and wait_b.is_empty():
			await _until(float(B.at.get(i, t)))
		if ev.t == "SLOT" and int(_held[1]) != i:
			MDChunk.reveal(log, u.snaps, i)
		D.apply(u, ev, s, false)
		u.render(s, null)
		if ev.t == "SLOT":
			wait_b = by.get(i, [])
		else:
			for b in by.get(i, []):
				await _show(b, log)
		if ev.t == "ROUND_END" and live:
			ticking = false
			await SHOW.round_card(u, s, int(ev.r))
			ticking = true
		if ev.t == "OVER" and live:
			await _until(t + 1.2)
			ticking = false
			await SHOW.finish(u, u.st)
			ticking = true
		if gen != u.play_gen:
			return
		u.shown += 1
	for b in wait_b:
		await _show(b, log)
	if not u.skip:
		await _until(float(B.seconds))   # the next turn's choices open when the beats end
		await _art_quiet(3000)
	Engine.time_scale = 1.0
	u.skip = false
	if gen == u.play_gen:
		u._done_playing()


## one beat on its time, its hit shown where and when it lands
func _show(b: Dictionary, log: Array) -> void:
	if not u.skip:
		await _until(float(b.t))
	var ct := fire(b)
	if str(log[int(b.line)].t) == "SLOT" and str(b.kind) in ["punch", "kick", "ground"] and str(b.get("card", "")) != "counter":
		var hj: Dictionary = HF.slot_hit(log, int(b.line))
		if not hj.is_empty() and not u.skip:
			await _until(ct)
			u.decor.fx_done[hj.j] = true
			fx(hj)


func _hold() -> void:
	if not is_instance_valid(u):
		return
	while is_instance_valid(u) and u.paused and is_inside_tree():
		Engine.time_scale = 0.0
		await get_tree().process_frame
	if is_instance_valid(u):
		Engine.time_scale = float(u.speed)


func _until(at: float) -> void:
	while is_instance_valid(u) and t < at - 0.001 and not u.skip and is_inside_tree():
		await get_tree().process_frame
		await _hold()


func _art_quiet(ms: int) -> void:
	var t0: int = Time.get_ticks_msec()
	while not u.art.quiet() and Time.get_ticks_msec() - t0 < ms and is_inside_tree() and not u.skip:
		await get_tree().process_frame


## one beat on the ring; the clock time of its contact (strikes, a fall) or now
func fire(b: Dictionary) -> float:
	var ct := _fire(b)
	fired.append(b.merged({"ct": ct, "at": t}))
	return ct


func _fire(b: Dictionary) -> float:
	var k := int(b.k)
	match str(b.kind):
		"punch", "step", "clinch", "breath":
			var bf: Dictionary = b.duplicate()   # BeatFire writes contact_t / clip on it: the list stays the log's
			_beat.fire(self, bf)
			if str(b.kind) != "punch":
				return t
			var ct: float = float(bf.get("contact_t", MDChunk.v2_contact(stage, b)))
			_last_ct[k] = ct
			if bool(b.big) and str(b.result) == "lands":
				_close(1 - k, ct)
			return ct
		"kick":
			var wait := 0.0
			if stage.v2 != null and Kick.hold:   # S611 (owner: "you stand the fighters way too close", "fix the fckin clipping"): the kick's own range first
				var kg: float = Kick.range_for(stage, k, b)
				wait = clampf(absf(float(stage.v2.pair.gap()) - kg) / 2.0 * 1.3, 0.0, 0.6)   # FIGHT3D2: x1.3 - the pair's 2 m/s close is eased (a low kick from CLOSE started 5 cm short of its room)
				(stage.v2.pair as RefCounted).call("hold", kg, float(stage.v2.t) + wait + 1.8)
			wait = maxf(wait, cage.kick_wait(k))   # FENCE2: from the lean's place he is walked back to CAGEWALK1's room first
			if wait <= 0.0:
				var dt0: float = _kick_go(b.duplicate(), k)
				_last_ct[k] = t + (dt0 if dt0 >= 0.0 else 0.3)
			else:   # a method, not a lambda: the timer is dropped with this view (a freed screen never fires it)
				get_tree().create_timer(wait, false).timeout.connect(_kick_go.bind(b.duplicate(), k))
				var row: Dictionary = MDTakes.rows.get(str(b.move), {})   # the kick's contact after the step in: the take's own
				_last_ct[k] = t + wait + (float(row.contact_s) - float(row.start_s) if not row.is_empty() else 0.45)
			return float(_last_ct[k])
		"takedown", "ground", "standup":
			return ground.fire(b)
		"count":
			return _fall(k, str(b.get("stop", "")))
		"rise":
			stage.guard(k)
		"bell":
			for i in 2:
				stage.guard(i)
			stage.broadcast(true)
			FightSfx.bell(false)
		"end":
			var win := BeatClips.pick(BeatClips.WIN, stage.has_move, _amb_rng.randf())
			get_tree().create_timer(0.8, false).timeout.connect(func():
				if is_instance_valid(stage) and not _down(k):
					stage.play(k, win))
	return t


## S611: one kick take, once the pair stands at the kick's range
func _kick_go(kb: Dictionary, k: int) -> float:
	if not is_instance_valid(stage):
		return -1.0
	return MDTakes.play(stage, get_tree(), k, str(kb.move), str(kb.result), str(kb.def), bool(kb.big), _amb_rng.randf())


## the man down falls on the shot's own contact (BeatFire's count timed off its own punches; a kick and the v2 player's
## punches are not its own, so the fall is timed here - after the hit reaction starts, never before it)
func _fall(down: int, stop: String) -> float:
	_stop = stop
	var shot: float = float(_last_ct[1 - down])
	var at: float = maxf(t, shot) + BeatFire.FALL_AFTER_S
	var fall := BeatClips.pick(BeatClips.OUT if stop == "KO" else BeatClips.DOWN, stage.has_move, _amb_rng.randf())
	get_tree().create_timer(at - t, false).timeout.connect(func():
		if is_instance_valid(stage):
			stage.play(down, fall, 1.0, BeatFire.FALL_FROM_S)
			FightSfx.knockdown(BeatFire.FALL_ON_CANVAS_S))
	# S611 (his "WTF IS THIS" on the knockdown in the fight): no slow replay inside the fight screen - its lenses are framed for the
	# full-screen REPLAY A FIGHT view, not this band; the fall plays live. The replay stays on TITLE > REPLAY A FIGHT.
	if REPLAY_IN_FIGHT and replay != null and shot > 0.0:
		replay.knockdown(down, shot)
	return at


func _down(i: int) -> bool:
	var clip := str((stage.boxers[i]["ap"] as AnimationPlayer).current_animation)
	return clip.contains("knockout") or clip.contains("countdown")


## a crit's close-up: the side lens on the hit man's head from its contact, CLOSE_UP_S long
func _close(hit: int, ct: float) -> void:
	get_tree().create_timer(maxf(0.0, ct - t - 0.15), false).timeout.connect(func():
		if is_instance_valid(stage) and (replay == null or not replay.active()):
			stage.close_up(hit)
			_close_left = CLOSE_UP_S)


## the hit's show: in the 3D scene, at the place it lands (PC3DHit, S612 - the pictures' 2D spark looked silly on the 3D men)
func fx(hj: Dictionary) -> void:
	Hit.fire(self, hj)
