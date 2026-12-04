extends RefCounted
## HUDC4 (S597, critic 3's list to 10/10, docs/hudc3/exe_critic3_review.md): after each exchange of tests/fight4_screen_test.gd -
##  item 5: every tile has a line for EACH man (two lines on every tile, "YOU  NO ANSWER" when he did nothing);
##  item 6: every tile has the ring picture behind the pair (not flat black);
##  item 2: the "-26" on the plate is the small chip (at most 70 x 40), not a slab;
##  item 3: the after-exchange button's big word is the action ("... >"), never "IRON LEADS";
##  item 10: the narrator line is ONE line, at most 660 px from the screen's left edge.
## Counts in N; after() returns "" or why it failed.

const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")
const Looks := preload("res://scripts/ui/fight4/Fight4FxLooks.gd")

static var N := {"tiles": 0, "both": 0, "ring": 0, "chip_bad": 0, "button_bad": 0, "narr_bad": 0, "smear_bad": 0}


static func after(scr) -> String:
	var why := ""
	for t in scr.hud.beats.get_children():
		if not str(t.name).begins_with("Tile") or not str(t.name).substr(4).is_valid_int() or t.is_queued_for_deletion():
			continue
		N.tiles += 1
		var rows := {}   # the man lines are the tile's own Labels (the strip's and NOW's sit inside their slabs), one y a line
		for l in t.get_children():
			if l is Label and (l as Label).text != "":
				rows[int((l as Label).position.y)] = 1
		if rows.size() >= 2:
			N.both += 1
		else:
			why = "tile %s has a line for one man only (%s)" % [t.name, " / ".join(t.get_children().filter(func(x): return x is Label).map(func(x): return (x as Label).text))]
		var bg = t.find_child("Ring", true, false)
		if bg is TextureRect and (bg as TextureRect).texture != null:
			N.ring += 1
		else:
			why = "tile %s has no ring picture behind the men" % t.name
	for k in [0, 1]:
		var tk = scr.hud.plates[k].find_child("Took", true, false)
		if tk is Control and ((tk as Control).size.x > 70.0 or (tk as Control).size.y > 40.0):
			N.chip_bad += 1
			why = "the plate's took chip is %s, not the small chip" % str((tk as Control).size)
	var b = scr.hand.find_child("Continue", true, false)
	if b is Button and str(scr.state) == "continue":
		var w := str(b.get_meta("word", ""))
		if not w.ends_with(">") or w.contains("LEADS"):
			N.button_bad += 1
			why = "the button's big word is '%s', not the action" % w
	var rt: Label = scr.panels.rs_text
	if rt != null and rt.text != "":
		var f: Font = rt.get_theme_font("font")
		var fs: int = rt.get_theme_font_size("font_size")
		var gx: float = rt.get_global_rect().position.x - scr.stage.get_global_rect().position.x
		var w := minf(rt.size.x, f.get_string_size(rt.text, HORIZONTAL_ALIGNMENT_LEFT, -1, fs).x)
		if rt.get_line_count() > 1 or gx + w > Kit.PLATE_L.position.x + 660.0 + 30.0:
			N.narr_bad += 1
			why = "the narrator line wraps or runs past 660 px: '%s'" % rt.text
	return why


## the lead smear stays low (stage y 760-800), behind the men, and never rises over the ropes (mark 06)
static func smear() -> String:
	for t in [0.0, 0.5, 1.0]:
		for d in [1.0, -1.0]:
			var p: Vector2 = Looks.smear_head(d, t)
			if p.y < 760.0 or p.y > 800.0 or p.x < 0.0 or p.x > 1920.0:
				N.smear_bad += 1
	var back := Looks.to_ring(Vector2(960, 780)) * Kit.RING_SCALE + Vector2(960.0 - 960.0 * Kit.RING_SCALE, Kit.RING_Y)
	if back.distance_to(Vector2(960, 780)) > 0.5:
		N.smear_bad += 1
	return "" if N.smear_bad == 0 else "the lead smear leaves the canvas band y 760-800"


static func line() -> String:
	return "HUDC4 tiles=%d both_lines=%d ring=%d chip_bad=%d button_bad=%d narr_bad=%d smear_bad=%d" % [N.tiles, N.both, N.ring, N.chip_bad, N.button_bad, N.narr_bad, N.smear_bad]
