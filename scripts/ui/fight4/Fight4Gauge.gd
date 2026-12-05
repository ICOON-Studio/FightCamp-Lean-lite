extends Control
## HUDC1 (S597, his mark ops/Feedback/2026-12-03-03 on "STAMINA 30 of 31 / GUARD 6 of 6": "some better gauges here maybe
## instead of text"): a gauge of look C - the word small, the number big and slanted with "/ max" small beside it, and a row
## of slanted pips under it that fill and drain (the S-rule animated meters: every change tweens, a change of band pulses).
## Persistent across Fight4Hud's refreshes (it rebuilds its plates every line), so a drop runs down instead of jumping.
##   setup(word, colour, low_colour)   show_value(v, max, low_at, tip)
const Palette := preload("res://scripts/ui/Palette.gd")   # NIGHTRED598: the card fight's colours live in the one palette

const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")
const D := preload("res://scripts/rules/fight4/F4Data.gd")

const W := 164.0
const H := 72.0
const PIPS_MAX := 12
const PIP_H := 14.0                # HUDC2 (critic 1 item 10): thicker pips, the lost ones shown dark - the drop reads from across the room
const PIP_GAP := 3.0
const LOST := Palette.F4_GAUGE_LOST
const LOST_RIM := Palette.F4_GAUGE_LOST_RIM
const TWEEN_S := 0.35

var word := ""
var col := Kit.GOLD
var low_col := Kit.RED
var v := -1.0              # the value as drawn (tweens)
var target := 0.0
var top := 1.0
var low_at := -1.0
var lbl_word: Label
var lbl_num: Label
var lbl_of: Label
var updates := 0           # tests
var pulses := 0            # tests: a change of band pulsed
var _tw: Tween


func setup(w: String, c: Color, lc: Color = Kit.RED) -> void:
	word = w
	col = c
	low_col = lc
	name = w.capitalize()
	size = Vector2(W, H)
	mouse_filter = Control.MOUSE_FILTER_STOP
	set_meta("chip", w)
	lbl_word = Kit.outline(Kit.put(self, w, 16, Kit.CAP, Rect2(0, -2, W, 20)))   # HUDC3 item 4: 16 px, #c8cdd8; item 5: pips 14 px
	lbl_num = Kit.put(self, "", 34, col, Rect2(0, 14, 80, 40), HORIZONTAL_ALIGNMENT_LEFT, "slant")
	lbl_num.clip_text = false
	lbl_num.text_overrun_behavior = TextServer.OVERRUN_NO_TRIMMING
	lbl_of = Kit.outline(Kit.put(self, "", 16, Kit.CAP, Rect2(0, 29, 70, 22), HORIZONTAL_ALIGNMENT_LEFT, "slant"))


## the value as the screen shows it; a drop tweens the number and the pips, crossing into the low band pulses the gauge
func show_value(nv: float, mx: float, low: float, tip: String) -> void:
	updates += 1
	var was_low := v >= 0.0 and v <= low_at
	target = nv
	top = maxf(1.0, mx)
	low_at = low
	if get_meta("f4tip", "") != tip:
		Kit.help(self, tip, "down")
	lbl_of.text = "/ " + D.num(mx)
	var now_low := nv <= low
	lbl_num.add_theme_color_override("font_color", low_col if now_low else col)
	if _tw != null and _tw.is_valid():
		_tw.kill()
	if v < 0.0 or not is_inside_tree():
		_show_v(nv)
	else:
		_tw = create_tween()
		_tw.tween_method(_show_v, v, nv, TWEEN_S)
	if now_low != was_low and v >= 0.0 and is_inside_tree():
		pulses += 1
		pivot_offset = Vector2(40, H * 0.5)
		var p := create_tween()
		p.tween_property(self, "scale", Vector2(1.18, 1.18), 0.1)
		p.tween_property(self, "scale", Vector2.ONE, 0.25)


func _show_v(x: float) -> void:
	v = x
	lbl_num.text = D.num(int(round(maxf(0.0, x))))
	var nw: float = lbl_num.get_theme_font("font").get_string_size(lbl_num.text, HORIZONTAL_ALIGNMENT_LEFT, -1, 34).x
	lbl_of.position.x = nw + 6.0
	queue_redraw()


func _draw() -> void:
	var n := mini(PIPS_MAX, int(top))
	var per := top / n
	var pw := (W - 8.0 - PIP_GAP * (n - 1)) / n
	var y := H - PIP_H - 1.0
	var lean := PIP_H * Kit.SKEW
	var c: Color = low_col if target <= low_at else col
	for i in n:
		var x := 4.0 + i * (pw + PIP_GAP)
		var fill := clampf((maxf(0.0, v) - i * per) / per, 0.0, 1.0)
		var back := PackedVector2Array([Vector2(x + lean, y), Vector2(x + pw + lean, y), Vector2(x + pw, y + PIP_H), Vector2(x, y + PIP_H)])
		draw_colored_polygon(back, LOST)
		draw_polyline(back + PackedVector2Array([back[0]]), LOST_RIM, 1.0)
		if fill > 0.0:
			var fw := pw * fill
			draw_colored_polygon(PackedVector2Array([Vector2(x + lean, y), Vector2(x + fw + lean, y), Vector2(x + fw, y + PIP_H), Vector2(x, y + PIP_H)]), c)
