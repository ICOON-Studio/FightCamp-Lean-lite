extends RefCounted
## NARREXE1 part B (S597): after each exchange of tests/fight4_screen_test.gd, the narrator booth (Fight4Booth) -
##  it shows the exchange (headline + WHY), it never covers the men (REPLAY_KEEP_OUT) and ends above the tray under its side,
##  no visible word under 22 px (NARRATE6's floor), the old one-line ringside line is hidden, the replay words never sit on it.
## Counts in N; after() returns "" or why it failed.

const Booth := preload("res://scripts/ui/fight4/Fight4Booth.gd")

static var N := {"seen": 0, "why": 0, "bad": 0, "small": 0, "over_men": 0, "low": 0, "on_booth": 0, "tiers": {}}


static func after(scr) -> String:
	var b = scr.panels.booth
	if b == null or not b.visible:
		return ""
	N.seen += 1
	var why := ""
	var d: Dictionary = b.shown
	if str(d.get("why", "")) != "" or d.has("bell"):
		N.why += 1
	N.tiers[b.tier] = int(N.tiers.get(b.tier, 0)) + 1
	var r := Rect2(b.position, Vector2(Booth.WIDTH, maxf(b.need(), b.col.get_combined_minimum_size().y)))   # the estimate AND the real layout
	if r.intersects(scr.hud.REPLAY_KEEP_OUT):
		N.over_men += 1
		why = "the booth covers the men: %s" % r
	if r.end.y > Booth.LIM[b.side] + 0.5:
		N.low += 1
		why = "the booth runs into the tray: ends at %d (limit %d)" % [r.end.y, Booth.LIM[b.side]]
	for c in b.find_children("*", "Control", true, false):
		if not (c as Control).is_visible_in_tree():
			continue
		var fs := 99
		if c is RichTextLabel and (c as RichTextLabel).text != "":
			fs = (c as RichTextLabel).get_theme_font_size("normal_font_size")
		elif c is Label and (c as Label).text != "":
			fs = (c as Label).get_theme_font_size("font_size")
		if fs < 22:
			N.small += 1
			why = "a booth word under 22 px (%d): %s" % [fs, c.name]
	if scr.panels.get_node_or_null("Ringside") != null and scr.panels.get_node("Ringside").visible:
		why = "the old ringside line still shows beside the booth"
	for k in [0, 1]:
		var box: Control = scr.hud.rep.get_node_or_null("Replay%d" % k)
		if box != null and Rect2(box.get_meta("at", box.position), box.size).intersects(r):
			N.on_booth += 1
			why = "replay words on the booth"
	if why != "":
		N.bad += 1
	return why


static func line() -> String:
	return "NARREXE1 booth_seen=%d with_why=%d bad=%d over_men=%d low=%d small=%d replay_on_booth=%d tiers=%s" % [N.seen, N.why, N.bad, N.over_men, N.low, N.small, N.on_booth, str(N.tiers)]
