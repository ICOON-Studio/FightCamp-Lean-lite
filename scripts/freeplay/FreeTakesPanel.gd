extends PanelContainer
## PRACTICE1 (S604, his first ask: "would it be easy to make a platform where i can move the player and test the
## animations"): the TAKES panel of the practice room (T). Pick ANY take - the game's clips on the boxer, and the takes we own
## outside the repo (FreeTakes: ActorCore, the Cartwheel lifts, the picture runs' Animo answers) - and play it on the boxer,
## the dummy or both: play / pause, loop, speed 0.1x-1x, a frame back / on (1/30 s), the take's name and frame shown.
## The take plays in place (no hip travel) while the panel holds the men; T again gives them back to the keys.
## Keys while open: ENTER play / pause, , and . a frame back / on, [ and ] slower / faster, T close.
##   setup(play) toggle() pick(name) set_on(who) set_speed(x) play_pause() step(n) info() -> String

const UI := preload("res://scripts/ui/UI.gd")
const Palette := preload("res://scripts/ui/Palette.gd")
const FreeTakes := preload("res://scripts/freeplay/FreeTakes.gd")

const FPS := 30.0
const W := 560.0
const SPEEDS := Vector2(0.1, 1.0)

var play: Control
var list: ItemList
var filter: LineEdit
var speed_slider: HSlider
var label: Label
var on := "boxer"             # boxer / dummy / both
var clip := ""
var speed := 1.0
var paused := false
var loop := true
var _names: Array = []        # [name, source]
var _on_buttons := {}
var _loop_button: Button
var _play_button: Button


func setup(p: Control) -> void:
	play = p
	name = "TakesPanel"
	visible = false
	mouse_filter = Control.MOUSE_FILTER_STOP
	var b := UI.box(Color(0.05, 0.06, 0.09, 0.92), Color(UI.GOLD, 0.55), 8, 1)
	b.content_margin_left = 14
	b.content_margin_right = 14
	b.content_margin_top = 10
	b.content_margin_bottom = 10
	add_theme_stylebox_override("panel", b)
	custom_minimum_size = Vector2(W, 0)
	var col := UI.vbox(6)
	add_child(col)
	col.add_child(UI.label("TAKES", 20, UI.GOLD, "bold"))
	filter = LineEdit.new()
	filter.placeholder_text = "find a take"
	filter.text_changed.connect(func(_t): _fill())
	col.add_child(filter)
	list = ItemList.new()
	list.custom_minimum_size = Vector2(W - 28, 430)
	list.item_selected.connect(func(i): pick(str(list.get_item_metadata(i))))
	col.add_child(list)
	var row := HBoxContainer.new()
	col.add_child(row)
	for who in ["boxer", "dummy", "both"]:
		var bt := _button("ON " + who.to_upper(), func(): set_on(who))
		bt.toggle_mode = true
		_on_buttons[who] = bt
		row.add_child(bt)
	var row2 := HBoxContainer.new()
	col.add_child(row2)
	row2.add_child(_button("< FRAME", func(): step(-1)))
	_play_button = _button("PAUSE", play_pause)
	row2.add_child(_play_button)
	row2.add_child(_button("FRAME >", func(): step(1)))
	_loop_button = _button("LOOP", func(): loop = _loop_button.button_pressed)
	_loop_button.toggle_mode = true
	_loop_button.button_pressed = true
	row2.add_child(_loop_button)
	speed_slider = HSlider.new()
	speed_slider.min_value = SPEEDS.x
	speed_slider.max_value = SPEEDS.y
	speed_slider.step = 0.05
	speed_slider.value = 1.0
	speed_slider.custom_minimum_size = Vector2(W - 28, 24)
	speed_slider.value_changed.connect(func(v): set_speed(v))
	col.add_child(speed_slider)
	label = UI.label("", 18, Palette.TEXT)
	label.custom_minimum_size = Vector2(W - 28, 0)
	label.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	col.add_child(label)
	set_on("boxer")


func _button(t: String, cb: Callable) -> Button:
	var bt := Button.new()
	bt.text = t
	bt.focus_mode = Control.FOCUS_NONE
	bt.pressed.connect(cb)
	return bt


func _fill() -> void:
	if list == null:
		return
	list.clear()
	var f := filter.text.strip_edges().to_lower()
	for n in _names:
		if f == "" or str(n[0]).to_lower().contains(f) or str(n[1]).to_lower().contains(f):
			var i := list.add_item("%s   (%s)" % [n[0], n[1]])
			list.set_item_metadata(i, str(n[0]))


## Every take: the game's (the boxer's library) and the ones on this PC (FreeTakes.external).
func names() -> Array:
	var out: Array = []
	var ap: AnimationPlayer = play.ring.boxers[0]["ap"]
	var game: Array = Array(ap.get_animation_list())
	game.sort()
	for n in game:
		if str(n) != "RESET":
			out.append([str(n), "game"])
	for e in FreeTakes.external():
		if not game.has(str(e["name"])):
			out.append([str(e["name"]), str(e["source"])])
	return out


func toggle() -> void:
	visible = not visible
	if visible:
		_names = names()
		_fill()
		position = Vector2(get_viewport_rect().size.x - W - 36, 28)
	else:
		_let_go()


func _men() -> Array:
	var out: Array = []
	if on in ["boxer", "both"]:
		out.append(play.ring.boxer)
	if on in ["dummy", "both"] and play.ring.dummy != null:
		out.append(play.ring.dummy.boxer)
	return out


func set_on(who: String) -> void:
	if who == "dummy" and play.ring.dummy == null:
		who = "boxer"
	_let_go()
	on = who
	for k in _on_buttons:
		(_on_buttons[k] as Button).set_pressed_no_signal(k == who)
	if clip != "":
		pick(clip)


## Plays `name` on the chosen men from its first frame (adding it to them first when it is a take from this PC).
func pick(take_name: String) -> bool:
	var ok := false
	for b in _men():
		var bx: Dictionary = b.bx
		if not (bx["ap"] as AnimationPlayer).has_animation(take_name):
			FreeTakes.add(bx, take_name, FreeTakes.path_of(take_name))
		if not b.has(take_name):
			continue
		b.held = {}
		b.buffered = ""
		b._play(take_name, "tool", "")
		(bx["ap"] as AnimationPlayer).speed_scale = 0.0 if paused else speed
		ok = true
	clip = take_name if ok else clip
	_text()
	return ok


func set_speed(x: float) -> void:
	speed = clampf(snappedf(x, 0.05), SPEEDS.x, SPEEDS.y)
	if speed_slider != null and absf(speed_slider.value - speed) > 0.001:
		speed_slider.set_value_no_signal(speed)
	for b in _men():
		if str(b.take.get("kind", "")) == "tool" and not paused:
			(b.bx["ap"] as AnimationPlayer).speed_scale = speed


func play_pause() -> void:
	paused = not paused
	if _play_button != null:
		_play_button.text = "PLAY" if paused else "PAUSE"
	for b in _men():
		(b.bx["ap"] as AnimationPlayer).speed_scale = 0.0 if paused else speed


## n frames back (-) or on (+), paused.
func step(n: int) -> void:
	if not paused:
		play_pause()
	for b in _men():
		var ap: AnimationPlayer = b.bx["ap"]
		if str(ap.current_animation) == "":
			continue
		var t := clampf(ap.current_animation_position + float(n) / FPS, 0.0, ap.get_animation(ap.current_animation).length)
		ap.seek(t, true)
	_text()


func _let_go() -> void:
	for b in [play.ring.boxer, play.ring.dummy.boxer if play.ring.dummy != null else null]:
		if b != null and str(b.take.get("kind", "")) == "tool":
			(b.bx["ap"] as AnimationPlayer).speed_scale = 1.0
			b._settle()
			b.wait()


func info() -> String:
	var men := _men()
	if clip == "" or men.is_empty():
		return "pick a take"
	var ap: AnimationPlayer = men[0].bx["ap"]
	var len_s := ap.get_animation(clip).length if ap.has_animation(clip) else 0.0
	var t := ap.current_animation_position if str(ap.current_animation) == clip else 0.0
	return "%s   on %s\nframe %d / %d   %.2f / %.2f s   %.2fx%s%s" % [clip, on, int(round(t * FPS)), int(round(len_s * FPS)), t, len_s, speed,
		"   paused" if paused else "", "   loop" if loop else ""]


func _text() -> void:
	if label != null:
		label.text = info()


func _process(_delta: float) -> void:
	if not visible or clip == "":
		return
	for b in _men():
		var ap: AnimationPlayer = b.bx["ap"]
		if str(b.take.get("kind", "")) != "tool":
			continue
		if (str(ap.current_animation) == "" or ap.current_animation_position >= ap.get_animation(clip).length - 0.001) and loop and not paused:
			ap.play(clip)
			ap.seek(0.0, true)
			ap.speed_scale = speed
	_text()


func key(e: InputEventKey) -> bool:
	match e.physical_keycode:
		KEY_ENTER, KEY_KP_ENTER:
			play_pause()
		KEY_COMMA:
			step(-1)
		KEY_PERIOD:
			step(1)
		KEY_BRACKETLEFT:
			set_speed(speed - 0.1)
		KEY_BRACKETRIGHT:
			set_speed(speed + 0.1)
		_:
			return false
	return true
