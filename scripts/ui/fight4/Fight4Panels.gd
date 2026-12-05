extends Control
## GODOTFIGHT3 (S596): the two panels he reads, in the ring's free corners (never over the men, never under the plates):
## RINGSIDE (top left) - the announcer's line of the exchange being played (Fight4Ringside.line), LAST on the previous one
## while the next plays, "waiting for the first exchange" before it. HIS PICKS (top right) - fight4.html picksPanel + its two
## calls: how he answered your leads (a bar a kind, %), when you lead his read of you, his guard and stamina; when he leads
## what he threw after the punch he shows (top 3), his stamina (tired = his hit % down), your own picks ("he sees them too").
const Palette := preload("res://scripts/ui/Palette.gd")   # NIGHTRED598: the card fight's colours live in the one palette

const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")
const UI := preload("res://scripts/ui/UI.gd")
const D := preload("res://scripts/rules/fight4/F4Data.gd")
const Beats := preload("res://scripts/ui/fight4/Fight4Beats.gd")
const Rs := preload("res://scripts/ui/fight4/Fight4Ringside.gd")
const Sim := preload("res://scripts/rules/fight4/F4BotSim.gd")
const Booth := preload("res://scripts/ui/fight4/Fight4Booth.gd")

const ANS_N := {"block:head": "Block high", "block:body": "Block low", "slip": "Slip", "roll": "Roll", "back": "Step back",
	"trade": "Trade", "clinch": "Clinch", "none": "Took it"}
const HIS_READ := ["He blocks where your first punch goes", "He slips your straight punches and rolls under your hooks"]
const MY_READ := ["you block where his first punch goes", "you slip his straight punches and roll under his hooks"]
## HUDC1 (S597, look C): no boxes - the ringside line under his plate (a white slanted line with a play mark), his picks under
## the opponent's plate, right-aligned (one line of picks, his read and stamina small under it); both outlined over the ring
const RS_RECT := Rect2(24, 196, 700, 64)
const HB_RECT := Rect2(1236, 196, 664, 100)   # HUDC6: four rows at most - the booth's card stands under it (y 300)
const ROW_H := 24.0

var tape_line := ""   # GODOTFIGHT5: "From the tape: ..." (career mode), shown while nothing of his is seen yet

var rs_head: Label
var rs_tag: Panel
var rs_text: Label
var rs_plate: Panel   # HUDC3 item 4: a dark plate under the old / waiting line
var hb: Panel
var lines: Array = []      # the lines of the exchange being played (the page's RSL)
var st := {"pend": false}
var said := ""             # the last line said
var ringside_lines := 0    # how many lines the announcer said this bout (the test reads it)
var habits_updates := 0
var last_extra := ""
var booth   # NARREXE1: the narrator booth (Fight4Booth) - it replaces the one-line ringside line


func build() -> void:
	position = Vector2.ZERO
	size = Vector2(1920, 620)
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	var p := Kit.box(self, RS_RECT, Kit.CLEAR, Kit.CLEAR, 0)
	p.name = "Ringside"
	var play := Polygon2D.new()   # the play mark before the line
	play.polygon = PackedVector2Array([Vector2(8, 12), Vector2(20, 19), Vector2(8, 26)])
	play.color = Kit.TXT
	p.add_child(play)
	rs_head = Kit.put(p, "RINGSIDE", 14, Kit.GOLD, Rect2(28, 40, 0, 0))   # kept for callers; look C shows no title
	rs_head.visible = false
	rs_tag = Kit.slab(p, Rect2(28, 9, 52, 20), Kit.DIM)
	Kit.put(rs_tag, "LAST", 14, Kit.INK, Rect2(0, 0, 52, 20), HORIZONTAL_ALIGNMENT_CENTER, "slant")
	rs_tag.visible = false
	rs_plate = Kit.box(p, Rect2(0, 0, 10, 10), Kit.CAP_PLATE, Kit.CLEAR, 4)
	rs_plate.name = "RingsidePlate"
	rs_plate.visible = false
	p.move_child(rs_plate, 0)
	rs_text = Kit.outline(Kit.wrap_text(p, "", 20, Kit.TXT, Rect2(28, 4, RS_RECT.size.x - 34, RS_RECT.size.y - 4), "lean"))
	hb = Kit.box(self, HB_RECT, Kit.CLEAR, Kit.CLEAR, 0)
	# HUDC2 (critic 1 item 6: "no dark box over the red corner post"): the words stand on the ring with a thick outline
	hb.add_theme_stylebox_override("panel", Kit.slab_style(Kit.CLEAR))
	hb.mouse_filter = Control.MOUSE_FILTER_PASS
	hb.name = "Habits"
	p.visible = false   # NARREXE1 part B: the booth says it now (the line below is still worded for the tests)
	booth = Booth.new()
	add_child(booth)
	booth.build()


## a new bout (or the pick): both panels empty
func reset(G: Dictionary) -> void:
	lines = []
	st = {"pend": false}
	said = ""
	ringside_lines = 0
	habits_updates = 0
	last_extra = ""
	_say("waiting for the first exchange", false, true)
	_picks(G, "")
	booth.reset(G, _watched())


## every log line as it is played back: a new exchange turns the line LAST; the lead line says the new one
func line(e: Dictionary, G: Dictionary) -> void:
	if Rs.opens(e, st):
		booth.begin(e)
		lines = []
		if said != "":
			_say(said, true, false)
	lines.append(e)
	# HUDC3 (critic 2 item 2): the crit is said as it lands. HUDC4 (critic 3 item 2): as the struck man's reaction only - the
	# CRIT! slab and the tile already say the punch and the number
	if Beats.has(e, "p") and str(e.get("res", "")) == "crit":
		_say("%s rocked!" % ("You are" if int(e.k) == 1 else str(G.f[1 - int(e.k)].n) + " is"), false, false)
	if e.get("lead", null) != null:
		var names: Array = G.f.map(func(f): return str(f.n))
		said = Rs.react(lines, names)
		ringside_lines += 1
		_say(said, false, false)


## NARREXE1: every line after its picture has played (Fight4Screen._play_new) - the booth's words
func after(e: Dictionary, G: Dictionary) -> void:
	booth.line(e, G, _watched())


## where the booth stands (0 left, 1 right, -1 not shown): the replay words take the other edge
func booth_side() -> int:
	return booth.side_now() if booth != null else -1


static func _watched() -> bool:
	return bool(load("res://scripts/ui/fight4/Fight4Watch.gd").on)


## HUDC4 (critic 3 item 10: "Narrator line on one line. Cap it at ... about 660 px"): never wraps; a line too long keeps its
## first sentence (the reaction), then steps down to 18 px. The rest of the left top stays free for the narrator's side booth
## (NARREXE1 part B).
const LINE_W := 660.0


func _say(t: String, old: bool, waiting: bool) -> void:
	rs_text.autowrap_mode = TextServer.AUTOWRAP_OFF
	rs_text.position.x = 88.0 if old else 28.0   # LAST sits before an old line
	rs_text.size.x = minf(RS_RECT.size.x - rs_text.position.x - 6.0, LINE_W - rs_text.position.x)
	var fs := 18 if (old or waiting) else 23
	var f: Font = Kit.font_of("semi" if (old or waiting) else "bold")
	var line := Kit.say(t)
	if f.get_string_size(line, HORIZONTAL_ALIGNMENT_LEFT, -1, fs).x > rs_text.size.x:
		var cut := line.find(". ")
		var cut2 := line.find("! ")
		if cut2 >= 0 and (cut < 0 or cut2 < cut):
			cut = cut2
		if cut > 0:
			line = line.substr(0, cut + 1)
	while fs > 18 and f.get_string_size(line, HORIZONTAL_ALIGNMENT_LEFT, -1, fs).x > rs_text.size.x:
		fs -= 1
	rs_text.text = line
	rs_text.clip_text = true
	rs_text.text_overrun_behavior = TextServer.OVERRUN_TRIM_ELLIPSIS
	rs_tag.visible = old
	rs_text.add_theme_color_override("font_color", Kit.CAP if (old or waiting) else Kit.TXT)   # HUDC3 item 4: #c8cdd8, not grey
	rs_plate.visible = old or waiting
	if rs_plate.visible:
		_plate_rs.call_deferred()
	rs_text.add_theme_font_size_override("font_size", fs)   # HUDC2 (critic 1 item 11): what just happened, louder
	rs_text.add_theme_font_override("font", f)



func _plate_rs() -> void:
	var f: Font = rs_text.get_theme_font("font")
	var fs: int = rs_text.get_theme_font_size("font_size")
	var w: float = minf(rs_text.size.x, f.get_string_size(rs_text.text, HORIZONTAL_ALIGNMENT_LEFT, -1, fs).x)
	var x0: float = (rs_tag.position.x - 6.0) if rs_tag.visible else (rs_text.position.x - 26.0)
	rs_plate.position = Vector2(x0, 4.0)
	rs_plate.size = Vector2(rs_text.position.x + w + 12.0 - x0, float(fs) + 16.0)


## the habits panel for the screen's state: your lead (his read, guard, stamina), his lead (after his punch, tired, your picks)
func habits(scr) -> void:
	var G: Dictionary = scr.G
	if G.is_empty() or not G.has("hab"):
		return
	if scr.state == "lead":
		var o: Dictionary = G.f[1]
		var rd := _read_line(G.hab[1].see, HIS_READ, -1, {})
		_picks(G, (rd + "\n" if rd != "" else "") + "His guard [b]%s of %s[/b], stamina [b]%s[/b]." % [D.num(o.gm), D.num(G.T.gmax), D.num(o.st)])
	elif scr.state == "answer" and G.cur is Dictionary and int(G.cur.k) == 1:
		var cur: Dictionary = G.cur
		var shown: int = maxi(1, int(cur.i))
		var pid: String = str(cur.combo[mini(shown, cur.combo.size()) - 1])
		var h: Dictionary = G.hab[1].follow.get(pid, {})
		var o: Dictionary = G.f[1]
		var tired: bool = float(o.st) <= float(G.T.tired)
		var t := "After his %s he threw: %s" % [D.CARDS[pid].n, _top(h, 3, func(id): return str(D.CARDS[id].n))]
		t += "\nHe has [b]%s[/b] stamina%s." % [D.num(o.st), (" - [b]tired: his hit %% is down %s[/b]" % D.num(G.T.get("tiredHit", 15))) if tired else ""]
		t += "\nYour picks so far (he sees them too): " + _top(G.hab[0].ans, 8, func(k): return str(ANS_N.get(k, k)))
		var B: Dictionary = scr.bot.B if scr.bot != null else D.BOT
		var mr := _read_line(G.hab[0].see, MY_READ, 1, B)
		if mr != "":
			t += "\n" + mr
		_picks(G, t)


## "Cross 50% - Hook 25%" (highest first), "nothing seen yet" when empty
static func _top(h: Dictionary, n: int, name_of: Callable) -> String:
	var tot := 0
	for k in h:
		tot += int(h[k])
	if tot == 0:
		return "nothing seen yet"
	var keys: Array = h.keys().filter(func(k): return int(h[k]) > 0)
	keys.sort_custom(func(a, b): return int(h[a]) > int(h[b]))
	var out: Array = []
	for k in keys.slice(0, n):
		out.append("[b]%s %d%%[/b]" % [name_of.call(k), roundi(100.0 * int(h[k]) / maxf(1.0, tot))])
	return " - ".join(out)


## a habit that shows across every kind of first punch (fight4.html readOf / hisRead / myRead): 3 answers seen at least, 60%
## the same read. mine = 1: only when the house bot reads it (BOT.gen / genR)
static func _read_line(see: Dictionary, words: Array, mine: int, B: Dictionary) -> String:
	var n := 0
	for sk in see:
		for a in see[sk]:
			n += int(see[sk][a])
	if n < 3:
		return ""
	var pr: Array = Sim.pattern(see, "")
	var r := -1
	var c := 0
	if float(pr[0]) / n >= 0.6:
		r = 0
		c = int(pr[0])
	elif float(pr[1]) / n >= 0.6:
		r = 1
		c = int(pr[1])
	if r < 0:
		return ""
	if mine > 0:
		var g = (B.gen if B.genR < 0 else B.genR) if r == 1 else B.gen
		if float(g) <= 0.0:
			return ""
		return "[g]He has seen it: %s (%d of %d).[/g]" % [words[r], c, n]
	return "[g]%s: %d of %d.[/g]" % [words[r], c, n]


## picksPanel(name, hab.ans, ANS_N, extra): his answers to your leads, a bar each, then the extra lines
func _picks(G: Dictionary, extra: String) -> void:
	habits_updates += 1
	last_extra = extra
	for ch in hb.get_children():
		hb.remove_child(ch)
		ch.queue_free()
	var nm: String = str(G.f[1].n).to_upper() if G.has("f") else "HIS"
	var h: Dictionary = G.hab[1].ans if G.has("hab") else {}
	var tot := 0
	for k in h:
		tot += int(h[k])
	var keys: Array = ANS_N.keys().filter(func(k): return int(h.get(k, 0)) > 0)
	keys.sort_custom(func(a, b): return int(h[a]) > int(h[b]))
	# HUDC1 (look C): one line - HIS PICKS, how many seen, the kinds with their share (gold), right-aligned over the ring
	var bits: Array = []
	for k in keys.slice(0, 3):
		bits.append("[color=#ffc83a]%s %d%%[/color]" % [str(ANS_N[k]).to_upper(), roundi(100.0 * int(h[k]) / maxf(1.0, tot))])
	var head := "[color=#ff5d5d]%s'S PICKS[/color]  " % nm
	head += ("%d seen  %s" % [tot, "  ".join(bits)]) if tot else "nothing seen yet"
	var y := 0.0
	# HUDC3 (critic 2 item 3: "red text on the red corner pad"): the one line stands on its own dark plate (black 72%), sized to
	# the words, right-aligned under his bar; what he knows beyond it is on the hover ("more on hover")
	var plate := Kit.box(hb, Rect2(0, 0, 10, 30), Kit.CAP_PLATE, Kit.CLEAR, 4)
	plate.name = "PicksPlate"
	if extra != "":
		head += "  [color=#c8cdd8]- more on hover[/color]"
	var hl := _rich(head, 22, Vector2(0, y))   # HUDC5 (critic 4 item 6): his read in the plates' bold italic, 22 px, % in yellow
	hl.name = "Picks"
	_plate.call_deferred(hl, plate)
	y += 32.0
	if keys.is_empty() and tape_line != "":   # GODOTFIGHT5: the versus page's tape, until his picks show
		var tl := Kit.outline(Kit.put(hb, tape_line, 16, Kit.TXT, Rect2(0, y, HB_RECT.size.x, ROW_H), HORIZONTAL_ALIGNMENT_RIGHT, "slant"))
		tl.name = "FromTheTape"
		y += ROW_H
	if extra == "":
		hb.size.y = y + 10.0
		return
	# HUDC2 (critic 1 item 6: "slim the opponent's read to C's one line ... the extra lines go to a hover panel"): the first
	# line under HIS PICKS, all of it on hover (at 945 the three-line box was unreadable small text)
	var all_lines := Kit.say(extra).split("\n")
	var plain := RegEx.create_from_string("\\[/?[a-z]+[^\\]]*\\]")
	var tip := "# What you know about %s" % Kit.say("him")
	for l in all_lines:
		tip += "\n" + plain.sub(str(l), "", true)
	Kit.help(hb, tip, "down")
	hb.size.y = y + 6.0


## a right-aligned outlined line of rich text in the picks block (look C: words straight on the ring, no panel)
func _rich(t: String, sz: int, at: Vector2) -> RichTextLabel:
	var rt := RichTextLabel.new()
	rt.bbcode_enabled = true
	rt.scroll_active = false
	rt.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	rt.clip_contents = true
	rt.mouse_filter = Control.MOUSE_FILTER_IGNORE
	rt.add_theme_font_override("normal_font", Kit.font_of("arcade") if sz >= 20 else UI.font("semi"))
	rt.add_theme_font_override("bold_font", Kit.font_of("arcade") if sz >= 20 else UI.font("bold"))
	rt.add_theme_font_size_override("normal_font_size", sz)
	rt.add_theme_font_size_override("bold_font_size", sz)
	rt.add_theme_color_override("default_color", Kit.TXT)
	rt.add_theme_color_override("font_outline_color", Palette.F4_RGBA_0_0_0_85)
	rt.add_theme_constant_override("outline_size", 6)
	rt.text = "[right]" + t + "[/right]"
	rt.fit_content = true
	rt.position = at + Vector2(0, 4)
	rt.size = Vector2(HB_RECT.size.x - 24, 20)
	hb.add_child(rt)
	return rt


## HUDC3: the picks plate hugs its line (right-aligned words: the plate grows leftward from the right edge)
func _plate(o: Variant, plate: Variant) -> void:
	if not is_instance_valid(o) or not is_instance_valid(plate):
		return
	var rt := o as RichTextLabel
	var cw: float = 0.0
	for i in rt.get_line_count():
		cw = maxf(cw, rt.get_line_width(i))
	if cw <= 0.0:
		cw = rt.get_content_width()
	var right: float = rt.position.x + rt.size.x
	(plate as Control).position = Vector2(right - cw - 14.0, rt.position.y - 4.0)
	(plate as Control).size = Vector2(cw + 22.0, rt.get_content_height() + 8.0)


## the panel ends under its last line (never past HB_RECT, so never over the plates)
func _fit(o: Variant) -> void:   # TIPS1: untyped - a label freed by a second redraw the same frame reached here as a dead Object
	if is_instance_valid(o) and (o as RichTextLabel).get_parent() == hb:
		var rt := o as RichTextLabel
		var h: float = rt.position.y + rt.get_content_height() + 12.0
		hb.size.y = clampf(h, 30.0, HB_RECT.size.y)
