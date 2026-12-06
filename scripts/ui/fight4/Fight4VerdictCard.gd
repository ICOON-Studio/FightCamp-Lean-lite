extends Control
## RESOLVE4 (S601): THE ONE VERDICT CARD of the .exe (the web's #rsv, f4_resolve.js). The RESOLVE3 critic (docs/resolve3/critic_review.md,
## list item 1): "One verdict card, one place" - the deciding event in the winner's colour (44 px), a tug bar YOU 6 ... 7 IRON (28 px
## numbers), a Why of at most 10 words (22 px), and ONE pulsing next action (item 8). Its words: Fight4Verdict.verdict_of (pure, the
## web's twin). While it shows, nothing else says it: the booth card and the bottom's big line + button step aside (their button is
## this card's button). No pop-up: it sits in the duel lane's band, under the floor (y 872), right of the strip.

const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")
const V := preload("res://scripts/ui/fight4/Fight4Verdict.gd")
const Palette := preload("res://scripts/ui/Palette.gd")   # NIGHTRED598: the card fight's colours live in the one palette

const R := Rect2(1262, 878, 640, 194)   # under GROUND1's FLOOR 872, right of the strip (the strip ends at 1250)
var key := ""                            # what is drawn (redrawn only when it changes)
var card: Control
var btn: Button
var pulse: Tween


func _ready() -> void:
	name = "Verdict"
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	size = Vector2(1920, 1080)


## every frame from Fight4Resolve._process: on = the beats are playing
func tick(s, rsv, on: bool) -> void:
	var show: bool = s != null and not on and str(s.state) == "continue" and not (rsv.verdict as Dictionary).is_empty()
	visible = show
	if rsv.booth != null:
		rsv.booth.modulate.a = 0.0 if (on or show) else 1.0   # the top-right box is gone while the beats play and at the verdict
	var big: Control = s.find_child("Big", true, false) if s != null else null
	if big != null:
		big.modulate.a = 0.0 if show else 1.0   # the old big line + button: this card says it
		big.mouse_filter = Control.MOUSE_FILTER_IGNORE if show else Control.MOUSE_FILTER_PASS
		for c in big.get_children():
			if c is Control:
				(c as Control).visible = not show
	if s != null and s.hud != null:   # the ringside call ("IRON HITS YOU WITH THE CROSS FOR 7") and the NEXT ribbon say it again: gone at the verdict
		if s.hud.rep != null:
			s.hud.rep.modulate.a = 0.0 if show else 1.0
		if s.hud.flash != null and s.hud.flash.get_parent() is Control:
			(s.hud.flash.get_parent() as Control).modulate.a = 0.0 if show else 1.0
	if not show:
		key = ""
		return
	var v: Dictionary = rsv.verdict
	var nx: Dictionary = _next(s, v)
	var k := V.line(v) + "|" + str(nx)
	if k == key:
		return
	key = k
	var N = rsv.booth.S.get("N") if rsv.booth != null else null
	_draw_card(s, v, nx, 0 if N == null or N.get("spec", false) else int(N.me))


## the one next action: the verdict's (who leads next), or the bell / the end
static func _next(s, v: Dictionary) -> Dictionary:
	var G: Dictionary = s.G
	var last: Dictionary = G.log[s.seen - 1] if s.seen and s.seen <= G.log.size() else {}
	if G.get("over", false):
		return {"k": -1, "word": V.VW.the_result, "sub": V.VW.go_sub}
	if last.get("round", 0):
		return {"k": -1, "word": V.VW.next_round, "sub": V.VW.go_sub}
	return v.next


func _draw_card(s, v: Dictionary, nx: Dictionary, me: int) -> void:
	if is_instance_valid(card):
		card.queue_free()
	if pulse != null:
		pulse.kill()
	var side: int = int(v.side)
	var col: Color = Kit.GOLD if side < 0 else (Kit.ME if side == me else Kit.HIM)
	card = Kit.box(self, R, Palette.F4_RGBA_4_5_8_94, col, 6, 3)
	card.name = "VerdictCard"
	card.mouse_filter = Control.MOUSE_FILTER_IGNORE
	# 1: the deciding event, 44 px, in the winner's colour (a long card name steps the size down, never cut)
	var head := str(v.head)
	var fs := 44
	while fs > 26 and Kit.font_of("arcade").get_string_size(head, HORIZONTAL_ALIGNMENT_LEFT, -1, fs).x > R.size.x - 32:
		fs -= 2
	var h := Kit.outline(Kit.put(card, head, fs, col, Rect2(16, 4, R.size.x - 32, 54), HORIZONTAL_ALIGNMENT_LEFT, "arcade"))
	h.name = "Head"
	# 2: the tug bar - YOU 6 ... 7 IRON, numbers 28 px, the bar split by the damage each man did
	var d0: int = int(v.dmg[0])
	var d1: int = int(v.dmg[1])
	var y := 62.0
	var lw := Kit.font_of("arcade").get_string_size("%s %d" % [v.names[0], d0], HORIZONTAL_ALIGNMENT_LEFT, -1, 28).x + 8
	var rw := Kit.font_of("arcade").get_string_size("%d %s" % [d1, v.names[1]], HORIZONTAL_ALIGNMENT_LEFT, -1, 28).x + 8
	var t0 := Kit.put(card, "%s %d" % [v.names[0], d0], 28, Kit.ME, Rect2(16, y, lw, 36), HORIZONTAL_ALIGNMENT_LEFT, "arcade")
	t0.name = "TugMe"
	var t1 := Kit.put(card, "%d %s" % [d1, v.names[1]], 28, Kit.HIM, Rect2(R.size.x - 16 - rw, y, rw, 36), HORIZONTAL_ALIGNMENT_RIGHT, "arcade")
	t1.name = "TugHim"
	var bx := 16.0 + lw + 10.0
	var bw: float = R.size.x - 32.0 - lw - rw - 20.0
	var tot: int = d0 + d1
	var f: float = 0.5 if tot == 0 else float(d0) / float(tot)
	var bar := Kit.box(card, Rect2(bx, y + 12, bw, 12), Palette.F4_RGBA_100_100_100_10, Kit.CLEAR, 2)
	bar.name = "Tug"
	if tot > 0:
		Kit.box(bar, Rect2(0, 0, bw * f, 12), Kit.ME, Kit.CLEAR, 2)
		Kit.box(bar, Rect2(bw * f, 0, bw * (1.0 - f), 12), Kit.HIM, Kit.CLEAR, 2)
	# 3: the Why, at most 10 words, 22 px
	var w := Kit.put(card, str(v.why), 22, Kit.TXT, Rect2(16, y + 38, R.size.x - 32, 30), HORIZONTAL_ALIGNMENT_LEFT, "bold")
	w.name = "Why"
	# 8: ONE pulsing next action (the bottom's button steps aside; this is the one that continues)
	btn = Kit.big_button(str(nx.word), str(nx.sub), s.go_on, "# Continue\nKEYS|Space or Enter")
	btn.name = "Next"
	btn.position = Vector2(16, R.size.y - 62)
	btn.size = Vector2(R.size.x - 32, 52)
	btn.pivot_offset = btn.size / 2.0
	card.add_child(btn)
	pulse = create_tween().set_loops()
	pulse.tween_property(btn, "scale", Vector2(1.03, 1.03), 0.5).set_trans(Tween.TRANS_SINE)
	pulse.tween_property(btn, "scale", Vector2.ONE, 0.5).set_trans(Tween.TRANS_SINE)


## RESOLVE4 (critic item 14): DOWN inside the fallen man's head ring - the ring itself turns red (no mark on the figure)
static func down(rsv: Control, top: Control, k: int) -> void:
	var s = rsv._scr()
	var at: Vector2 = rsv._part_at(k, "head")
	var ring: Control = null
	if s != null and s.hud != null and s.hud.holos[k] != null:
		ring = s.hud.holos[k].find_child("Head", true, false)
	if ring != null:
		ring.modulate = Palette.F4_RGBA_100_35_35
		var r: Rect2 = ring.get_global_rect()
		at = top.get_global_transform().affine_inverse() * r.get_center()
	var l := Kit.outline(Kit.put(top, "DOWN", 26, Palette.F4_FF4D5A, Rect2(at - Vector2(50, 16), Vector2(100, 32)), HORIZONTAL_ALIGNMENT_CENTER, "arcade"))
	l.name = "DownMark"
