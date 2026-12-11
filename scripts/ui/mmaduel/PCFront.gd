extends Control
## MMAPORT4 (S607): the front end of Puncher's Chance (web/menu.mjs + menu.css, the owner's "build a proper intro/landing/menu ... use
## special effects, motion, animate background, fading, blur, menu transition effect"; "the edit hud should be an option in the
## settings"). INTRO (ropes from both corners, the title punched in, the face-off background) -> MAIN MENU (FIGHT, THE GAUNTLET, HOW TO
## PLAY, SETTINGS, WHAT'S NEW; CAREER shown locked) -> SETTINGS (hints, rules, intro, EDIT LAYOUT, reset layout, motion, sound,
## volume) and WHAT'S NEW; in a fight Esc opens PAUSE over the blurred fight. Between screens the corner wipe (blue from the left, red
## from the right, meet, split). Every word is the page's (PCText4.gd, generated). Settings: the host's user://pc_settings.json.
## The game differs from the page in one place: Esc on the main menu goes back to the game's title (the page is a browser tab).

const K := preload("res://scripts/ui/mmaduel/PCKit.gd")
const TX := preload("res://scripts/ui/mmaduel/PCText.gd")
const T4 := preload("res://scripts/ui/mmaduel/PCText4.gd")
const BG := preload("res://scripts/ui/mmaduel/PCFrontBg.gd")
const BLUR := preload("res://assets/ui/mmaduel/pc_blur.gdshader")
const Pics := preload("res://scripts/ui/decks/DeckPics.gd")
const Sfx := preload("res://scripts/audio/Sfx.gd")
const GOLD := Color("#f2c14e")
const INK := Color("#e8edf5")
const MUT2 := Color("#8a97ad")
const BLUE := Color("#3d7fe0")
const RED := Color("#d9534a")

var host = null
var screen := ""
var focus := 0
var from_pause := false
var after_edit := false
var paused := false
var bg: Control
var body: Control
var wipe_l: Polygon2D
var wipe_r: Polygon2D
var flash: ColorRect
var pause_ov: Control = null
var intro_ready := false
var _items: Array = []
var _reset_armed := false


func _ready() -> void:
	name = "Front"
	size = Vector2(1920, 1080)
	mouse_filter = Control.MOUSE_FILTER_STOP
	bg = BG.new()
	add_child(bg)
	body = Control.new()
	body.size = size
	body.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(body)
	flash = ColorRect.new()
	flash.size = size
	flash.color = Color(1, 1, 1, 0)
	flash.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(flash)
	wipe_l = _wipe_half(false)
	wipe_r = _wipe_half(true)
	bg.reduced = reduced()
	bg.mode = str(host.setting("menubg", "film")) if host != null else "film"   # MENUFILM1: SETTINGS > Menu background


func reduced() -> bool:
	return str(host.setting("motion", "full")) == "reduced" if host != null else false


func _snd(id: String, p: float = 0.6) -> void:
	if host != null and not host.instant and DisplayServer.get_name() != "headless" and str(host.setting("sound", "on")) != "off":
		Sfx.play(id, {"power": p})


func _tw() -> Tween:
	var tw := create_tween()
	tw.set_parallel(true)
	return tw


# ---- the corner wipe between screens
func _wipe_half(right: bool) -> Polygon2D:
	var p := Polygon2D.new()
	var w: float = 1152.0
	var sk: float = tan(deg_to_rad(14.0)) * 1296.0
	p.polygon = PackedVector2Array([Vector2(sk / 2, -108), Vector2(w + sk / 2, -108), Vector2(w - sk / 2, 1188), Vector2(-sk / 2, 1188)])
	p.vertex_colors = PackedColorArray([Color("#4a1512") if right else Color("#12264a"), RED if right else BLUE, RED if right else BLUE, Color("#4a1512") if right else Color("#12264a")]) if not right else PackedColorArray([RED, Color("#4a1512"), Color("#4a1512"), RED])
	p.position = Vector2(_wipe_out_x(right), 0)
	p.z_index = 10
	if not right:
		var edge := Polygon2D.new()
		edge.polygon = PackedVector2Array([Vector2(w + sk / 2 - 10, -108), Vector2(w + sk / 2, -108), Vector2(w - sk / 2, 1188), Vector2(w - sk / 2 - 10, 1188)])
		edge.color = GOLD
		p.add_child(edge)
	p.visible = false
	add_child(p)
	return p


## menu.css #mwipe: each half 60% wide, 4% past its edge when in, 112% of its width out
static func _wipe_out_x(right: bool) -> float:
	return 845.0 + 1290.0 if right else -77.0 - 1290.0


static func _wipe_in_x(right: bool) -> float:
	return 845.0 if right else -77.0


## the screen changes behind the closed wipe: mid() runs when the two corners meet
func wipe(mid: Callable) -> void:
	visible = true
	if reduced() or host.instant:
		mid.call()
		return
	_snd("punch_miss", 0.35)
	for p in [wipe_l, wipe_r]:
		p.visible = true
		p.position.x = _wipe_out_x(p == wipe_r)
		move_child(p, -1)
	var tw := _tw()
	tw.tween_property(wipe_l, "position:x", _wipe_in_x(false), 0.33).set_trans(Tween.TRANS_CUBIC).set_ease(Tween.EASE_IN_OUT)
	tw.tween_property(wipe_r, "position:x", _wipe_in_x(true), 0.33).set_trans(Tween.TRANS_CUBIC).set_ease(Tween.EASE_IN_OUT)
	await tw.finished
	mid.call()
	var t2 := _tw()
	t2.tween_property(wipe_l, "position:x", _wipe_out_x(false), 0.38).set_trans(Tween.TRANS_CUBIC).set_ease(Tween.EASE_IN_OUT)
	t2.tween_property(wipe_r, "position:x", _wipe_out_x(true), 0.38).set_trans(Tween.TRANS_CUBIC).set_ease(Tween.EASE_IN_OUT)
	await t2.finished
	wipe_l.visible = false
	wipe_r.visible = false
	if screen == "":
		visible = false


# ---- screens
func open(nm: String) -> void:
	screen = nm
	visible = true
	mouse_filter = Control.MOUSE_FILTER_STOP
	bg.visible = true
	bg.reduced = reduced()
	bg.set_running(true)
	_faceoff()
	K.clear(body)
	_items = []
	_reset_armed = false
	match nm:
		"intro":
			bg.set_blur(1.0, 1.0)
			_intro()
		"main":
			bg.set_blur(0.12, 600.0)
			_main()
		"settings":
			bg.set_blur(1.0, 600.0)
			_settings()
		"news":
			bg.set_blur(1.0, 600.0)
			_news()
	if host.has_method("_raise"):
		host._raise()


func close() -> void:
	screen = ""
	bg.set_running(false)
	K.clear(body)
	if not wipe_l.visible:
		visible = false


func _faceoff() -> void:
	var ids: Array = [host.pick_sel.you, host.pick_sel.him]
	var tex: Array = []
	for fid in ids:
		var stl: Dictionary = TX.STYLE.get(fid, {})
		tex.append(Pics.tex("res://assets/decks/" + str(stl.get("paint", "boxing")) + ".webp"))
	bg.set_fighters(tex[0], tex[1])


## the title: two lines, the apostrophe in gold, the corners split behind it (blue left, red right), a hard shadow under
func _title(parent: Control, pos: Vector2, w: float, px1: int, px2: int, align: int) -> Array:
	var out: Array = []
	var y: float = pos.y
	for ln in [["PUNCHER", "'", "S", px1], ["CHANCE", "", "", px2]]:
		var c := Control.new()
		c.position = Vector2(pos.x, y)
		c.size = Vector2(w, ln[3] * 0.86)
		c.pivot_offset = c.size / 2
		c.mouse_filter = Control.MOUSE_FILTER_IGNORE
		parent.add_child(c)
		var txt: String = "[center]" if align == 1 else ""
		var bbw: String = ln[0] + ("[color=#f2c14e]" + ln[1] + "[/color]" if ln[1] != "" else "") + ln[2]
		for lay in [[Vector2(0, 8), Color(0, 0, 0, 0.55)], [Vector2(-3, 0), BLUE], [Vector2(3, 0), RED], [Vector2.ZERO, Color("#f3f5f8")]]:
			var plain: String = ln[0] + ln[1] + ln[2]
			var l := K.lab(c, plain if lay[1] != Color("#f3f5f8") else "", lay[0] + Vector2(0, -ln[3] * 0.1), Vector2(w, ln[3]), "b", ln[3], lay[1], align)
			if lay[1] == Color("#f3f5f8"):
				l.queue_free()
				var r := K.rt(c, txt + bbw, Rect2(lay[0] + Vector2(0, -ln[3] * 0.1), Vector2(w, ln[3] * 1.1)), ln[3], Color("#f3f5f8"), align, true)   # fit_content: an unfitted big line is clipped away (only the red layer showed)
				r.add_theme_font_override("normal_font", K.font("b"))
		out.append(c)
		y += ln[3] * 0.82
	return out


func _intro() -> void:
	preload("res://scripts/ui/mmaduel/PCFrontParts.gd").intro(self, body)


func _enter_main() -> void:
	_snd("punch_power_head", 0.8)
	_snd("bell_round_start", 0.55)
	if reduced() or host.instant:
		open("main")
		return
	var tw := _tw()
	tw.tween_property(body, "modulate:a", 0.0, 0.42)
	tw.tween_property(body, "scale", Vector2(1.08, 1.08), 0.42)
	body.pivot_offset = Vector2(960, 540)
	await tw.finished
	body.modulate.a = 1.0
	body.scale = Vector2.ONE
	open("main")


func _main() -> void:
	var g := Gradient.new()
	g.offsets = PackedFloat32Array([0.0, 0.26, 0.4])
	g.colors = PackedColorArray([Color(0.02, 0.03, 0.06, 0.9), Color(0.02, 0.03, 0.06, 0.55), Color(0.02, 0.03, 0.06, 0.0)])
	var gt := GradientTexture2D.new()
	gt.gradient = g
	gt.width = 256
	gt.height = 4
	var sh := TextureRect.new()
	sh.texture = gt
	sh.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	sh.stretch_mode = TextureRect.STRETCH_SCALE
	sh.size = Vector2(1920, 1080)
	sh.mouse_filter = Control.MOUSE_FILTER_IGNORE
	body.add_child(sh)
	var tl: Array = _title(body, Vector2(110, 84), 900, 92, 122, 0)
	for i in MENU.size():
		var m: Dictionary = MENU[i]
		var it := preload("res://scripts/ui/mmaduel/PCMenuItem.gd").new()
		it.setup(self, i, m)
		body.add_child(it)
		_items.append(it)
	focus = 0
	for i in MENU.size():
		if MENU[i].id == "fight":
			focus = i
	_layout_items(false)
	preload("res://scripts/ui/mmaduel/PCFrontParts.gd").face(self, body)
	var foot := K.lab(body, "v" + TX.VERSION, Vector2(110, 1010), Vector2(140, 24), "r", 17, MUT2, 0)
	foot.visible = not OS.has_feature("template")   # S608 "again 2 different versions": the .exe shows one stamp, BuildBadge
	K.tip(foot, host.tip_for("res:CHANGES"))
	K.lab(body, T4.MAINFOOT, Vector2(250, 1010), Vector2(900, 24), "r", 17, Color("#6d7a90"), 0)
	if not (reduced() or host.instant):
		for c in tl:
			c.modulate.a = 0.0
			c.position.x -= 70
			var tw := create_tween()
			tw.tween_property(c, "position:x", c.position.x + 70, 0.6).set_trans(Tween.TRANS_CUBIC).set_ease(Tween.EASE_OUT)
			tw.parallel().tween_property(c, "modulate:a", 1.0, 0.4)
		for i in _items.size():
			_items[i].enter(0.12 + i * 0.055)


## REVIEWFIX1 D9 (Ziva, REVIEW608: the .exe opened on the shelved old title): the .exe opens on this menu; its last line, CAREER
## (the page's says SOON), leads to the game's title - the gym career and the older prototypes, shelved.
var MENU: Array = menu_items()


static func menu_items() -> Array:   # the page's lines + PRACTICE (S615) and GYM CAREER (D9): PCFrontParts
	return preload("res://scripts/ui/mmaduel/PCFrontParts.gd").menu_items()


func _layout_items(anim: bool) -> void:
	var tight: bool = _items.size() > 6   # S615: seven lines (PRACTICE) still end above the foot line
	var y: float = 352.0 if tight else 372.0
	for i in _items.size():
		_items[i].set_focus(i == focus, anim and not reduced())
		_items[i].position = Vector2(110, y)
		y += (80.0 if tight else 86.0) + (54.0 if i == focus else 0.0)


func hover_item(i: int) -> void:
	if i != focus and not MENU[i].get("locked", false):
		focus = i
		_layout_items(true)
		_snd("ui_click", 0.25)


func _settings() -> void:
	preload("res://scripts/ui/mmaduel/PCFrontParts.gd").settings(self, body)


func _news() -> void:
	preload("res://scripts/ui/mmaduel/PCFrontParts.gd").news(self, body)


func go(id: String) -> void:
	match id:
		"fight":
			_snd("ui_click", 0.8)
			wipe(func(): close(); host.show_pick())
		"quick":
			_snd("ui_click", 0.8)
			wipe(func(): close(); host.start(host.pick_sel.you, host.pick_sel.him, str(randi_range(100000, 999999))))
		"gauntlet":
			_snd("ui_click", 0.8)
			wipe(func(): close(); host.gauntlet_open(host.pick_sel.you))
		"help":
			_snd("ui_click", 0.7)
			host.show_help(true)
		"practice":   # S615: the practice room (direct control), one click from the menu
			_snd("ui_click", 0.8)
			preload("res://scripts/ui/mmaduel/PCFrontParts.gd").practice(self)
		"career":   # D9: back to the game's title (the gym career)
			_snd("ui_click", 0.7)
			host.queue_free()
		"settings", "news":
			_snd("ui_click", 0.7)
			wipe(func(): open(id))
		"back":
			_snd("ui_click", 0.7)
			if from_pause:
				from_pause = false
				close()
				open_pause()
				return
			wipe(func(): open("main"))
		"edithud":
			_snd("ui_click", 0.8)
			after_edit = true
			wipe(func():
				close()
				if host.st == null or host.pick_ov != null or host.end_ov != null:
					host.start(host.pick_sel.you, host.pick_sel.him, "478084")
				host.edit_hud(true))
		"resethud":
			if not _reset_armed:
				_reset_armed = true
				_settings_redraw()
				return
			host.reset_layout()
			_reset_armed = false
			_snd("ui_click", 0.7)
			_settings_redraw()


## the settings rows' switches (the page's set())
func set_opt(key: String, v: String) -> void:
	_snd("ui_click", 0.5)
	match key:
		"hints":
			host.hints = v == "1"
			host.save_settings()
			host.rerender()
		"rules":
			if v != host.rules_key:
				host.set_rules(v)
				host.save_settings()
		"menubg":   # MENUFILM1: FILM / PAINTED, or STILL = reduced motion (the row took the Motion row's place)
			host.save_settings({"motion": "reduced"} if v == "still" else {"menubg": v, "motion": "full"})
			bg.pick(v, reduced(), screen != "")
		"intro", "motion", "sound", "diff", "view3d", "groundcam":
			host.save_settings({key: v})
			if key == "view3d":
				host.apply_view()   # FIGHT3D1
			if key == "groundcam":
				preload("res://scripts/ui/mmaduel/PC3DGround.gd").cam_mode = v   # S612: the ground lens, read every frame
			if key == "motion":
				bg.reduced = reduced()
				bg.set_running(screen != "")
			if key == "sound":
				host.apply_audio()
	_settings_redraw()


func set_volume(v: float) -> void:
	host.save_settings({"volume": int(v)})
	host.apply_audio()


func _settings_redraw() -> void:
	if screen == "settings":
		K.clear(body)
		_settings()


## the hud editor closed: back to the settings it was opened from (or the pause)
func edit_done() -> void:
	if not after_edit:
		return
	after_edit = false
	if from_pause:
		open_pause()
	else:
		wipe(func(): open("settings"))


# ---- pause, in a fight
func in_fight() -> bool:
	return screen == "" and host.st != null and host.pick_ov == null and host.end_ov == null and host.gaunt_ov == null and host.edit == null


func open_pause() -> void:
	paused = true
	host.paused = true
	pause_ov = preload("res://scripts/ui/mmaduel/PCPause.gd").new()
	pause_ov.build(self, host)
	host._raise()
	_snd("ui_click", 0.6)


func close_pause() -> void:
	paused = false
	host.paused = false
	if pause_ov != null:
		pause_ov.queue_free()
		pause_ov = null


func pause_act(a: String) -> void:
	match a:
		"resume":
			close_pause()
		"help":
			host.show_help(true)
		"settings":
			close_pause()
			from_pause = true
			wipe(func(): open("settings"); from_pause = true)
		"quit":
			close_pause()
			host.paused = false
			wipe(func():
				host.end_bout()
				open("main"))


# ---- keys: arrows / Enter in the menus, Esc for back and pause (before the fight screen's own keys)
func _input(e: InputEvent) -> void:
	if not (e is InputEventKey) or not e.pressed or e.echo or host == null:
		return
	if host.edit != null or host.help_ov != null:
		return
	var k: int = e.keycode
	var used := true
	if paused and pause_ov != null:
		used = pause_ov.key(k)
	elif screen == "intro":
		if k in [KEY_ENTER, KEY_SPACE, KEY_ESCAPE, KEY_KP_ENTER]:
			click_intro()
	elif screen == "main":
		if k == KEY_DOWN or k == KEY_UP:
			var n: int = MENU.size()
			focus = (focus + (1 if k == KEY_DOWN else n - 1)) % n
			while MENU[focus].get("locked", false):
				focus = (focus + (1 if k == KEY_DOWN else n - 1)) % n
			_layout_items(true)
			_snd("ui_click", 0.25)
		elif k in [KEY_ENTER, KEY_SPACE, KEY_KP_ENTER]:
			go(MENU[focus].id)
		elif k == KEY_ESCAPE:
			host.queue_free()   # the game's title (the page is a tab)
		else:
			used = false
	elif screen != "":
		used = k == KEY_ESCAPE
		if used:
			go("back")
	elif k == KEY_ESCAPE and bool(host.get_meta("log_open", false)):   # HUDCLEAN1: Esc shuts the log window first
		preload("res://scripts/ui/mmaduel/PCClean.gd").set_log(host, false)
	elif host.pick_ov != null and k == KEY_ESCAPE:
		host.pick_ov.queue_free()
		host.pick_ov = null
		wipe(func(): open("main"))
	elif k == KEY_ESCAPE and in_fight() and not (host.focus >= 0 or host.hand_open or host.pick_t != "" or host.msg != null):
		open_pause()
	else:
		used = false
	if used:
		get_viewport().set_input_as_handled()


func click_intro() -> void:
	if not intro_ready and not reduced():
		intro_ready = true
		for tw in get_tree().get_processed_tweens():
			tw.custom_step(10.0)
		return
	_enter_main()


func _gui_input(e: InputEvent) -> void:
	if e is InputEventMouseButton and e.pressed and e.button_index == MOUSE_BUTTON_LEFT and screen == "intro":
		click_intro()
		accept_event()
