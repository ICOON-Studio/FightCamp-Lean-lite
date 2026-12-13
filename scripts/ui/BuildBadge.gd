extends CanvasLayer
## S603 owner: "make everywhere (exe,html) to show what version is". The exported game shows its version and build time
## small in the bottom-right corner of every screen (the web pages show the same number from proto/twohands/version.js).
## Only in an exported build (OS feature "template"): editor runs, tests and stills stay as they were.
## The numbers come from scripts/BuildVersion.gd, which tools/export.sh writes at each export (S608: the version is Puncher's Chance's, proto/mmaduel/web/version.mjs).

const BV := preload("res://scripts/BuildVersion.gd")
const Palette := preload("res://scripts/ui/Palette.gd")


func _ready() -> void:
	if not OS.has_feature("template"):
		queue_free()
		return
	layer = 120
	var l := Label.new()
	l.text = "v%s  ·  built %s" % [BV.VERSION, BV.BUILT]
	l.add_theme_font_size_override("font_size", 14)
	l.add_theme_color_override("font_color", Color(Palette.TEXT, 0.55))
	l.add_theme_color_override("font_outline_color", Color(Palette.PAGE, 0.7))
	l.add_theme_constant_override("outline_size", 3)
	l.mouse_filter = Control.MOUSE_FILTER_IGNORE
	l.set_anchors_and_offsets_preset(Control.PRESET_BOTTOM_RIGHT)
	l.grow_horizontal = Control.GROW_DIRECTION_BEGIN
	l.grow_vertical = Control.GROW_DIRECTION_BEGIN
	l.position -= Vector2(10, 6)
	add_child(l)
	_label = l
	var tick := Timer.new()
	tick.wait_time = 0.3
	tick.timeout.connect(_place)
	add_child(tick)
	tick.start()


var _label: Label
var _y := INF   # where the line sits once it is laid out (read at the first tick, never in _ready)


## S622 (owner: nothing overlaps): in a bout of the new fight the corner holds END TURN, so the line stands just above the buttons.
func _place() -> void:
	if _y == INF:
		_y = _label.position.y
	var stop: Control = get_tree().root.find_child("Act_end", true, false) as Control
	var up := 172.0 if stop != null and stop.is_visible_in_tree() else 0.0
	var build: Control = get_tree().root.find_child("Build", true, false) as Control   # the fighter screen: its bottom row of buttons (S625)
	if up == 0.0 and build != null and build.is_visible_in_tree():
		up = 74.0
	_label.position.y = _y - up
