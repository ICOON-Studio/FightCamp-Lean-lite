extends RefCounted
## HUDC3 (S597, the owner on THE EXCHANGE tiles: "this is not clean at all need to show action reaction from both fighters"):
## after an exchange every tile has its pair picture (both men, Fight4Tiles "Pair"), a line for the man who acted and, when the
## other man answered, his line; no arrow glyph (the old "> " drew as a broken "I,"); the big line sits 40 px after the last
## tile (critic 2 item 10). Called by tests/fight4_screen_test.gd after each exchange; counts in N, "" or why it failed.

const Tiles := preload("res://scripts/ui/fight4/Fight4Tiles.gd")
const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")

static var N := {"tiles": 0, "pics": 0, "two_lines": 0, "glyph_bad": 0, "big_bad": 0}


static func after(scr) -> String:
	var why := ""
	var n := 0
	for t in scr.hud.beats.get_children():
		if not str(t.name).begins_with("Tile") or not str(t.name).substr(4).is_valid_int() or t.is_queued_for_deletion():
			continue
		n += 1
		N.tiles += 1
		var pair = t.find_child("Pair", true, false)
		if pair is TextureRect and (pair as TextureRect).texture != null:
			N.pics += 1
		else:
			why = "tile %s has no pair picture" % t.name
		var labels := 0
		for l in t.find_children("*", "Label", true, false):
			var s := str((l as Label).text)
			if s.begins_with(">") or s.contains("> "):
				N.glyph_bad += 1
				why = "tile %s still draws the arrow glyph: '%s'" % [t.name, s]
			labels += 1
		if labels >= 6:   # strip word + who/what/result on each of two lines
			N.two_lines += 1
	var big = scr.hand.get_node_or_null("Big")
	if big != null and n > 0 and str(scr.state) == "continue":
		var x: float = (big as Control).position.x + Kit.HAND_R.position.x
		var want := minf(Kit.BIG_R.position.x, Tiles.row_end(n) + 40.0)
		if absf(x - want) > 1.0:
			N.big_bad += 1
			why = "the big line at x %d, want %d (40 px after %d tiles)" % [x, want, n]
	return why


static func line() -> String:
	return "HUDC3 tiles=%d pics=%d two_lines=%d glyph_bad=%d big_bad=%d" % [N.tiles, N.pics, N.two_lines, N.glyph_bad, N.big_bad]
