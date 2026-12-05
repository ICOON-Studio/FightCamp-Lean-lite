extends RefCounted
## HUDC5 (S597, critic 4's list to 10/10, docs/hudc4/exe_critic4_review.md, ops/research/TASK_HUDC5.md): read on every frame of
## tests/fight4_screen_test.gd's bout (state()) -
##  item 1: the ribbon never says HIS LEAD / ATTACKS, and while he leads the hand is the defence hand (never the attack hand);
##  item 3: the defence choice buttons never overlap, each its own 30 px row;
##  item 4: the lead is a trail at shoulder height (stage y 400-450), the rim is under the men (drawn before them);
##  item 5: while an exchange plays the strip says THE EXCHANGE (not LAST), the corner's ribbon says CORNER - ROUND N NEXT;
##  item 8: no two tiles of a row show the same frame;
##  item 9: the corner's lines are one line a man.
## Counts in N; state() returns "" or why it failed (the first failure only, then counts).

const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")
const Looks := preload("res://scripts/ui/fight4/Fight4FxLooks.gd")

static var N := {"frames": 0, "ribbon_bad": 0, "hand_bad": 0, "choice_bad": 0, "live": 0, "live_bad": 0, "corner": 0, "corner_bad": 0, "pics_dup": 0, "rows": 0, "rim_bad": 0, "rim_on": 0}


static func state(scr) -> String:
	N.frames += 1
	var why := ""
	var st := str(scr.state)
	var fl: Label = scr.hud.flash
	var word := fl.text if fl != null else ""
	if word.contains("HIS LEAD") or word.contains("ATTACKS"):
		N.ribbon_bad += 1
		why = "the ribbon says '%s'" % word
	if st in ["lead", "answer"] and fl != null and not scr.G.get("over", false):
		var his: bool = word.ends_with("LEADS") and not word.begins_with("NEXT")
		if (st == "lead" and his) or (st == "answer" and word == "YOUR LEAD"):
			N.hand_bad += 1
			why = "the ribbon '%s' over the %s hand" % [word, st]
	if st == "answer":
		var rects: Array = []
		for b in scr.hand.find_children("*", "Button", true, false):
			if (b as Control).has_meta("choice") and (b as Control).is_visible_in_tree():
				rects.append((b as Control).get_global_rect())
		for i in rects.size():
			# GROUND1 (S601): the hand is drawn 0.817 x below the boots (Fight4Shadows.ground_hud) - the 30 px row is the hand's own
			if (rects[i] as Rect2).size.y / maxf(scr.hand.scale.y, 0.01) < 28.0:
				N.choice_bad += 1
				why = "a defence choice button is %s high" % (rects[i] as Rect2).size.y
			for j in range(i + 1, rects.size()):
				if (rects[i] as Rect2).grow(-1.0).intersects((rects[j] as Rect2).grow(-1.0)):
					N.choice_bad += 1
					why = "two defence choice buttons overlap"
	if st == "busy" and scr.get("fresh") == null:
		var hd = scr.hud.beats.find_child("ExchangeHead", true, false)
		if hd != null:
			N.live += 1
			var t := ""
			for l in hd.get_children():
				if l is Label:
					t = (l as Label).text
			if t.begins_with("LAST"):
				N.live_bad += 1
				why = "while the exchange plays the strip says '%s'" % t
	if st == "corner":
		N.corner += 1
		if not word.begins_with("CORNER - ROUND"):
			N.corner_bad += 1
			why = "the corner's ribbon says '%s'" % word
		for l in scr.left.find_children("*", "Label", true, false):
			if (l as Label).text.contains("landed:") and (l as Label).get_line_count() > 1:
				N.corner_bad += 1
				why = "the corner line wraps: '%s'" % (l as Label).text
	var cols: Array = scr.hud.lane_data.get("cols", [])
	if cols.size() > 1:
		N.rows += 1
		var used := {}
		for c in cols:
			var p: Dictionary = (c as Dictionary).get("pic", {})
			if p.is_empty():
				continue
			var key := "%s#%s" % [p.run, p.k]
			if used.has(key):
				N.pics_dup += 1
				why = "two tiles show the same frame %s" % key
			used[key] = 1
	var rim = scr.show.fx.rim if scr.get("show") != null and scr.show.get("fx") != null else null
	if rim != null and rim.visible:
		N.rim_on += 1
		if rim.get_parent() != scr.ring.fx_layer or scr.ring.fx_layer.get_index() > scr.ring.men.get_index():
			N.rim_bad += 1
			why = "the lead rim is not under the men"
	return why


## the screen test's hook: every distinct failure once through t._fail
static var _said := {}


static func gate(t, scr) -> void:
	var why := state(scr)
	if why != "" and not _said.has(why):
		_said[why] = 1
		t._fail("HUDC5 " + why)


## the lead trail stays at shoulder height on the stage (y 400-450), inside the screen, for both men, all along its path
static func trail() -> String:
	var bad := 0
	for t in [0.0, 0.5, 1.0]:
		for d in [1.0, -1.0]:
			var p: Vector2 = Looks.lead_head(d, t)
			if p.y < 400.0 or p.y > 450.0 or p.x < 0.0 or p.x > 1920.0:
				bad += 1
	var a: Vector2 = Looks.lead_head(1.0, 0.0)
	var b: Vector2 = Looks.lead_head(1.0, 1.0)
	if b.x <= a.x or Looks.lead_head(-1.0, 1.0).x >= Looks.lead_head(-1.0, 0.0).x:
		bad += 1   # it must travel from the leader toward the other man
	return "" if bad == 0 else "the lead trail leaves the shoulder band or runs the wrong way (%d)" % bad


static func line() -> String:
	var s := "HUDC5"
	for k in N:
		s += " %s=%s" % [k, N[k]]
	return s
