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
