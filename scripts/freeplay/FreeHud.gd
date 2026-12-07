extends Control
## FREEPLAY1: the two small corner panels of FREE PLAY - the counter (top left: punches, landed, a minute) and the key card
## (bottom left: hides after CARD_S, H brings it back). Nothing on or near the boxer (S562). Our styled panels (UI.box).

const UI := preload("res://scripts/ui/UI.gd")
const Palette := preload("res://scripts/ui/Palette.gd")
const K := preload("res://scripts/freeplay/FreeKeys.gd")

const CARD_S := 10.0
const PANEL := Color(0.05, 0.06, 0.09, 0.82)

var play: Control
var counter: Label
var card: PanelContainer
var _card_left := CARD_S
var dummy_line: Label
var note: Label
var _note_left := 0.0


## A short line under the counter for 2 s (the camera's name when V changes it).
func flash(t: String) -> void:
	note.text = t
	_note_left = 2.0


func setup(p: Control) -> void:
	play = p
	set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	var top := PanelContainer.new()
	top.name = "Counter"
	top.position = Vector2(36, 28)
	top.mouse_filter = Control.MOUSE_FILTER_IGNORE
	top.add_theme_stylebox_override("panel", _box())
	add_child(top)
	var col := UI.vbox(2)
	top.add_child(col)
	var practice: bool = p.ring.get("dummy") != null
	var title := UI.label("PRACTICE ROOM" if practice else "FREE PLAY  -  THE BAG", 18, UI.GOLD, "bold")
	col.add_child(title)
	counter = UI.label("", 26, Palette.TEXT, "bold")
	counter.name = "CounterText"
	col.add_child(counter)
	if practice:   # PRACTICE1: the dummy's switches and what he took / gave
		dummy_line = UI.label("", 18, Palette.TEXT)
		dummy_line.name = "DummyText"
		col.add_child(dummy_line)
	note = UI.label("", 18, UI.GOLD)
	col.add_child(note)
	card = PanelContainer.new()
	card.name = "KeyCard"
	card.mouse_filter = Control.MOUSE_FILTER_IGNORE
	card.add_theme_stylebox_override("panel", _box())
	add_child(card)
	var grid := GridContainer.new()
	grid.columns = 2
	grid.add_theme_constant_override("h_separation", 18)
	grid.add_theme_constant_override("v_separation", 2)
	card.add_child(grid)
	for row in (K.CARD_PRACTICE if practice else K.CARD):
		grid.add_child(UI.label(str(row[0]), 18, UI.GOLD, "bold"))
		grid.add_child(UI.label(str(row[1]), 18, Palette.TEXT))
	card.reset_size()
	card.position = Vector2(36, 1080 - 36 - card.get_combined_minimum_size().y)
	_text()


func _box() -> StyleBox:
	var b := UI.box(PANEL, Color(UI.GOLD, 0.55), 8, 1)
	b.content_margin_left = 16
	b.content_margin_right = 16
	b.content_margin_top = 10
	b.content_margin_bottom = 10
	return b


func toggle_card() -> void:
	card.visible = not card.visible
	card.modulate.a = 1.0
	_card_left = CARD_S if card.visible else 0.0


func _process(delta: float) -> void:
	_text()
	_note_left -= delta
	if note != null and _note_left <= 0.0:
		note.text = ""
	if card.visible and _card_left > 0.0:
		_card_left -= delta
		if _card_left <= 0.6:
			card.modulate.a = maxf(0.0, _card_left / 0.6)
		if _card_left <= 0.0:
			card.visible = false
			card.modulate.a = 1.0
	var h := get_viewport_rect().size.y if get_viewport() != null else 1080.0
	card.position.y = h - 36 - card.size.y


func _text() -> void:
	if play == null or play.get("ring") == null or play.ring.get("boxer") == null:
		return
	var b = play.ring.boxer
	counter.text = "PUNCHES %d    LANDED %d    %d A MINUTE" % [b.thrown, b.landed, roundi(b.per_minute())]
	var d = play.ring.get("dummy")
	if d != null and dummy_line != null:
		counter.text = "PUNCHES %d    LANDED %d    BLOCKED %d    ROCKED HIM %d" % [b.thrown, b.landed, b.blocked, d.rocks]
		dummy_line.text = "HE JABS %s (F1)   MOVES %s (F2)   COVERS %s (F3)\nHIS JABS %d    SLIPPED %d    TAKEN %d" % [
			"ON" if d.jabs else "OFF", "ON" if d.moves else "OFF", "ON" if d.covers else "OFF", d.his_jabs, d.slips, play.ring.hits_taken]
