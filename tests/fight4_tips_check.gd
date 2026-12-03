extends RefCounted
## TIPS1 (S596), split out of tests/fight4_screen_test.gd for the 500-line rule: the hover panel checks. One instance per bout;
## run(test, screen, tag) at each state; the counters are read by the screen test (TIPS builtin=... line).

const Tip := preload("res://scripts/ui/fight4/Fight4Tip.gd")
var builtin := 0
var overlap := 0
var outside := 0
var hovers := 0
var ring := 0


## every visible control: no built-in tooltip; every control with help opens Fight4Tip inside the window (1080 and his 945),
## and a card's panel covers no other card
func run(t, scr, tag: String) -> void:
	for size in [Vector2i(1920, 1080), Vector2i(1920, 945)]:
		t.root.size = size
		await t.process_frame
		var frame := Rect2(Vector2.ZERO, t.root.get_visible_rect().size)
		var cards: Array = []
		for n in scr.hand.get_children():
			if n is Control and str(n.name).begins_with("Card"):
				cards.append(n)
		for n in scr.find_children("*", "Control", true, false):
			var c: Control = n
			if not c.is_visible_in_tree():
				continue
			if c.tooltip_text != "":
				builtin += 1
				if builtin <= 5:
					print("TIPS builtin %s %s: %s" % [tag, c.get_path(), c.tooltip_text.left(60)])
			if Tip.text_of(c) == "" or c.size == Vector2.ZERO:
				continue
			scr.tip.show_for(c)
			hovers += 1
			var pr: Rect2 = scr.tip.panel.get_global_rect()
			if pr.intersects(scr.tip.keep_out()):
				ring += 1
				if ring <= 5:
					print("TIPS ring %s %s %s" % [tag, c.get_path(), pr])
			if not frame.grow(0.5).encloses(pr):
				outside += 1
				if outside <= 5:
					print("TIPS outside %s %s %s in %s" % [tag, c.get_path(), pr, frame])
			var own: Control = null
			for cd in cards:
				if cd == c or (cd as Control).is_ancestor_of(c):
					own = cd
			if own != null:
				for cd in cards:
					if cd != own and pr.intersects((cd as Control).get_global_rect()):
						overlap += 1
						if overlap <= 5:
							print("TIPS overlap %s %s over %s" % [tag, c.get_path(), cd.name])
			scr.tip.hide_tip()
	t.root.size = Vector2i(1920, 1080)
	await t.process_frame
	if tag == "lead":   # the delay: nothing before 0.3 s, the panel after, gone at once on exit
		var c0: Control = null
		for n in scr.hand.get_children():
			if Tip.text_of(n) != "":
				c0 = n
				break
		if c0 != null:
			scr.tip.enter(c0)
			var early: bool = scr.tip.panel.visible
			await t.create_timer(0.45).timeout
			var shown: bool = scr.tip.panel.visible
			scr.tip.leave(c0)
			print("TIPDELAY early=%d shown=%d hidden=%d" % [int(early), int(shown), int(not scr.tip.panel.visible)])
			if early or not shown or scr.tip.panel.visible:
				t._fail("the hover panel does not wait 0.3 s, open, then close on exit")
