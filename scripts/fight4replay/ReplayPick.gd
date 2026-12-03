extends Control
## REPLAY3D1: TITLE > REPLAY A FIGHT. Picks the bout to play again in the 3D ring (Replay3D): a house bout made on the
## spot (two house bots, so the item always has something to show), every replay file in user://replays (newest first),
## or OPEN A FILE (a .fcbout.json the web page saved, phase 2, or an online bout log). A file that is not a card-fight
## bout, or does not re-run through our rules, says so here and plays nothing.

const UI := preload("res://scripts/ui/UI.gd")
const Palette := preload("res://scripts/ui/Palette.gd")
const Bout := preload("res://scripts/fight4replay/F4Bout.gd")
const Replay3D := preload("res://scripts/fight4replay/Replay3D.gd")

var list: VBoxContainer
var note: Label
var dialog: FileDialog


func _ready() -> void:
	name = "ReplayPick"
	set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	mouse_filter = Control.MOUSE_FILTER_STOP
	var bg := ColorRect.new()
	bg.color = Color(Palette.CARD, 0.96)
	bg.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	add_child(bg)
	var col := UI.vbox(14)
	col.position = Vector2(120, 110)
	col.custom_minimum_size = Vector2(900, 0)
	add_child(col)
	col.add_child(UI.display("REPLAY A FIGHT", 72, UI.GOLD))
	col.add_child(UI.label("A finished card fight, played again in the 3D ring.", 24, Palette.TEXT, "bold"))
	note = UI.label("", 22, UI.GOLD, "bold", true)
	note.name = "PickNote"
	note.custom_minimum_size = Vector2(900, 0)
	col.add_child(note)
	list = UI.vbox(10)
	list.name = "ReplayList"
	col.add_child(list)
	var row := UI.hbox(14)
	col.add_child(row)
	var open := UI.button("OPEN A FILE ...", "BtnSolid", _open_dialog)
	open.name = "OpenFile"
	open.custom_minimum_size = Vector2(260, 56)
	row.add_child(open)
	var back := UI.button("BACK", "", queue_free)
	back.name = "Back"
	back.custom_minimum_size = Vector2(160, 56)
	row.add_child(back)
	_fill()


func _fill() -> void:
	for c in list.get_children():
		c.queue_free()
	_row("A HOUSE BOUT - SILK v IRON", "made now by two house bots", func(): play(Bout.house("silk", "iron", 30)))
	for p in files():
		var B: Dictionary = Bout.load_file(p)
		var n: Array = B.get("names", ["?", "?"])
		_row("%s v %s" % [str(n[0]).to_upper(), str(n[1]).to_upper()], p.get_file(), play_file.bind(p))


func _row(big: String, small: String, cb: Callable) -> void:
	var b := UI.button("%s     %s" % [big, small], "", cb)
	b.alignment = HORIZONTAL_ALIGNMENT_LEFT
	b.custom_minimum_size = Vector2(900, 54)
	list.add_child(b)


## the replay files kept by the game, newest first
static func files() -> Array:
	var out: Array = []
	var d := DirAccess.open(Bout.DIR)
	if d == null:
		return out
	for f in d.get_files():
		if f.ends_with(Bout.EXT):
			out.append(Bout.DIR.path_join(f))
	out.sort_custom(func(a, b): return FileAccess.get_modified_time(a) > FileAccess.get_modified_time(b))
	return out.slice(0, 8)


func _open_dialog() -> void:
	if dialog == null:
		dialog = FileDialog.new()
		dialog.file_mode = FileDialog.FILE_MODE_OPEN_FILE
		dialog.access = FileDialog.ACCESS_FILESYSTEM
		dialog.use_native_dialog = false
		dialog.filters = PackedStringArray(["*.fcbout.json ; Card-fight replays", "*.json ; Bout logs"])
		dialog.title = "Open a card-fight replay"
		dialog.file_selected.connect(play_file)
		add_child(dialog)
	dialog.popup_centered(Vector2i(1200, 760))


func play_file(path: String) -> void:
	var B: Dictionary = Bout.load_file(path)
	if B.is_empty():
		note.text = "%s is not a card-fight replay." % path.get_file()
		return
	if play(B) and not path.begins_with(Bout.DIR):
		Bout.save(B)   # kept in the list for next time


## re-run first: a bout that does not re-run stays here with the reason
func play(B: Dictionary) -> bool:
	var why := str(Bout.rerun(B).why)
	if why != "":
		note.text = "This bout does not re-run through our rules - nothing to play. " + why
		return false
	Replay3D.open(get_parent(), B)
	queue_free()
	return true
