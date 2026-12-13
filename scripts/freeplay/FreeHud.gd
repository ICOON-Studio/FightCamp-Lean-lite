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
var _by_itself := true       # the card came up with the room (not on H): it leaves at his first move (S626: it stood over the legs he was walking)
var dummy_line: Label
var note: Label
var _note_left := 0.0
var _lens_tags: Dictionary = {}   # lens mode -> [its card tag, its card line]: the lens he is on is marked (S615b)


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
	grid.name = "CardGrid"
	grid.columns = 3                       # PRACTICE2 (Part 4): the keys, what they do, the pad's own key - one table (FreeKeys.TABLE)
	grid.add_theme_constant_override("h_separation", 16)
	grid.add_theme_constant_override("v_separation", 2)
	card.add_child(grid)
	var rows: Array = K.card_rows()
	for i in rows.size():
		var row: Array = rows[i]
		grid.add_child(UI.label(str(row[0]), 17, UI.GOLD, "bold"))
		grid.add_child(UI.label(str(row[1]), 17, Palette.TEXT))
		grid.add_child(UI.label(str(row[2]), 17, UI.MUTED))
		if i == 2:
			# straight after the movement rows: WHAT THE MOVE KEYS MEAN ON EACH LENS (S615b, "the keys follow the picture")
			# - both lines are on the card and the lens he is on is marked (FreeHud._text updates the mark when V switches)
			for m in K.LENS_KEYS:
				var tag := UI.label("", 16, UI.MUTED, "bold")
				tag.name = "LensTag" + str(m)
				var line := UI.label(str(K.LENS_KEYS[m]), 16, Palette.TEXT)
				line.name = "LensLine" + str(m)
				_lens_tags[str(m)] = [tag, line]
				grid.add_child(tag)
				grid.add_child(line)
				grid.add_child(UI.label("V", 16, UI.MUTED))
	if practice and not K.GAPS.is_empty():
		# what the room cannot do yet, named on the card rather than faked (the brief: gaps are listed)
		var gaps := UI.label("NO TAKE YET (not offered):  " + "   |   ".join(K.GAPS), 15, UI.AMBER)
		gaps.name = "GapsText"
		gaps.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
		gaps.custom_minimum_size.x = 760
		grid.add_child(gaps)
		grid.add_child(UI.label("", 15, Palette.TEXT))
		grid.add_child(UI.label("", 15, Palette.TEXT))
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
	_by_itself = false
	card.modulate.a = 1.0
	_card_left = CARD_S if card.visible else 0.0


## What the card is actually showing (the test reads the shown labels, so the card cannot drift from the keys).
func card_text() -> String:
	var out: Array = []
	for t in _labels(card):
		out.append(t.text)
	return "\n".join(out)


func _labels(n: Node) -> Array:
	var out: Array = []
	for c in n.get_children():
		if c is Label:
			out.append(c)
		else:
			out.append_array(_labels(c))
	return out


func _process(delta: float) -> void:
	_text()
	_note_left -= delta
	if note != null and _note_left <= 0.0:
		note.text = ""
	if _by_itself and card.visible and play != null and play.get("ring") != null and play.ring.get("boxer") != null \
			and str(play.ring.boxer.take.get("kind", "")) in ["step", "punch", "dodge", "block"]:
		_by_itself = false
		_card_left = minf(_card_left, 0.6)
		flash("H  Controls")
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
	if not _lens_tags.is_empty():
		# which lens the room is on: its line on the card is marked, the other is quieted (V switches it live)
		var now := str(play.ring.get("lens").mode) if play.ring.get("lens") != null else "A"
		for m in _lens_tags:
			var tag: Label = (_lens_tags[m] as Array)[0]
			var line: Label = (_lens_tags[m] as Array)[1]
			var on := str(m) == now
			tag.text = ("->  CAMERA " if on else "      CAMERA ") + str(m)
			tag.add_theme_color_override("font_color", UI.GOLD if on else UI.MUTED)
			line.add_theme_color_override("font_color", Palette.TEXT if on else UI.MUTED)
	var b = play.ring.boxer
	counter.text = "PUNCHES %d    LANDED %d    %d A MINUTE" % [b.thrown, b.landed, roundi(b.per_minute())]
	var d = play.ring.get("dummy")
	if d != null and dummy_line != null:
		counter.text = "PUNCHES %d    LANDED %d    BLOCKED %d    ROCKED HIM %d" % [b.thrown, b.landed, b.blocked, d.rocks]
		dummy_line.text = "HE JABS %s (F1)   MOVES %s (F2)   COVERS %s (F3)\nHIS JABS %d    SLIPPED %d    TAKEN %d" % [
			"ON" if d.jabs else "OFF", "ON" if d.moves else "OFF", "ON" if d.covers else "OFF", d.his_jabs, d.slips, play.ring.hits_taken]
