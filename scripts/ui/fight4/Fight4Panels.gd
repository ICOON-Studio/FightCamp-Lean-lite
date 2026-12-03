extends Control
## GODOTFIGHT3 (S596): the two panels he reads, in the ring's free corners (never over the men, never under the plates):
## RINGSIDE (top left) - the announcer's line of the exchange being played (Fight4Ringside.line), LAST on the previous one
## while the next plays, "waiting for the first exchange" before it. HIS PICKS (top right) - fight4.html picksPanel + its two
## calls: how he answered your leads (a bar a kind, %), when you lead his read of you, his guard and stamina; when he leads
## what he threw after the punch he shows (top 3), his stamina (tired = his hit % down), your own picks ("he sees them too").

const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")
const UI := preload("res://scripts/ui/UI.gd")
const D := preload("res://scripts/rules/fight4/F4Data.gd")
const Rs := preload("res://scripts/ui/fight4/Fight4Ringside.gd")
const Sim := preload("res://scripts/rules/fight4/F4BotSim.gd")

const ANS_N := {"block:head": "Block high", "block:body": "Block low", "slip": "Slip", "roll": "Roll", "back": "Step back",
	"trade": "Trade", "clinch": "Clinch", "none": "Took it"}
const HIS_READ := ["He blocks where your first punch goes", "He slips your straight punches and rolls under your hooks"]
const MY_READ := ["you block where his first punch goes", "you slip his straight punches and roll under his hooks"]
const RS_RECT := Rect2(24, 14, 600, 96)
const HB_RECT := Rect2(1290, 14, 606, 356)
const ROW_H := 24.0

var tape_line := ""   # GODOTFIGHT5: "From the tape: ..." (career mode), shown while nothing of his is seen yet

var rs_head: Label
var rs_tag: Panel
var rs_text: Label
var hb: Panel
var lines: Array = []      # the lines of the exchange being played (the page's RSL)
var st := {"pend": false}
var said := ""             # the last line said
var ringside_lines := 0    # how many lines the announcer said this bout (the test reads it)
var habits_updates := 0
var last_extra := ""


func build() -> void:
	position = Vector2.ZERO
	size = Vector2(1920, 620)
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	var p := Kit.box(self, RS_RECT, Color(0.07, 0.09, 0.14, 0.92), Kit.LINE, 10, 2)
	p.name = "Ringside"
	Kit.box(p, Rect2(0, 0, 5, RS_RECT.size.y), Kit.GOLD, Kit.CLEAR, 2)
	rs_head = Kit.put(p, "RINGSIDE", 14, Kit.GOLD, Rect2(18, 6, 160, 22))
	rs_tag = Kit.box(p, Rect2(110, 8, 52, 19), Kit.DIM, Kit.CLEAR, 3)
	Kit.put(rs_tag, "LAST", 14, Kit.INK, Rect2(0, -1, 52, 20), HORIZONTAL_ALIGNMENT_CENTER)
	rs_tag.visible = false
	rs_text = Kit.wrap_text(p, "", 20, Kit.TXT, Rect2(18, 32, RS_RECT.size.x - 34, RS_RECT.size.y - 38), "bold")
	hb = Kit.box(self, HB_RECT, Color(0.07, 0.09, 0.14, 0.92), Kit.LINE, 12, 2)
	hb.name = "Habits"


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


## every log line as it is played back: a new exchange turns the line LAST; the lead line says the new one
func line(e: Dictionary, G: Dictionary) -> void:
	if Rs.opens(e, st):
		lines = []
		if said != "":
			_say(said, true, false)
	lines.append(e)
	if e.get("lead", null) != null:
		var names: Array = G.f.map(func(f): return str(f.n))
		said = Rs.line(lines, names)
		ringside_lines += 1
		_say(said, false, false)


func _say(t: String, old: bool, waiting: bool) -> void:
	rs_text.text = Kit.say(t)
	rs_tag.visible = old
	rs_text.add_theme_color_override("font_color", Kit.DIM if (old or waiting) else Kit.TXT)
	rs_text.add_theme_font_size_override("font_size", 18 if (old or waiting) else 20)
	rs_text.add_theme_font_override("font", UI.font("semi" if (old or waiting) else "bold"))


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
	Kit.put(hb, "%s'S PICKS SO FAR" % nm, 16, Kit.HIM, Rect2(18, 8, 380, 24))
	if tot:
		Kit.put(hb, "%d seen" % tot, 14, Kit.DIM, Rect2(400, 8, 186, 24), HORIZONTAL_ALIGNMENT_RIGHT, "semi")
	var keys: Array = ANS_N.keys().filter(func(k): return int(h.get(k, 0)) > 0)
	keys.sort_custom(func(a, b): return int(h[a]) > int(h[b]))
	var y := 38.0
	hb.size.y = HB_RECT.size.y if extra != "" else 0.0
	if keys.is_empty():
		Kit.put(hb, "nothing seen yet", 15, Kit.DIM, Rect2(18, y, 400, ROW_H), HORIZONTAL_ALIGNMENT_LEFT, "semi")
		y += ROW_H
		if tape_line != "":   # GODOTFIGHT5: the versus page's tape, until his picks show
			var tl := Kit.put(hb, tape_line, 15, Kit.TXT, Rect2(18, y, 570, ROW_H), HORIZONTAL_ALIGNMENT_LEFT, "semi")
			tl.name = "FromTheTape"
			y += ROW_H
	for k in keys:
		var p := roundi(100.0 * int(h[k]) / maxf(1.0, tot))
		Kit.put(hb, str(ANS_N[k]), 15, Kit.TXT, Rect2(18, y, 130, ROW_H - 2), HORIZONTAL_ALIGNMENT_LEFT, "semi")
		var tr := Kit.box(hb, Rect2(152, y + 5, 360, ROW_H - 10), Color("#0b0f18"), Color("#273250"), 4, 1)
		Kit.box(tr, Rect2(1, 1, maxf(0.0, 358.0 * p / 100.0), ROW_H - 12), Kit.HIM, Kit.CLEAR, 3)
		Kit.put(hb, "%d%%" % p, 15, Kit.TXT, Rect2(520, y, 66, ROW_H - 2), HORIZONTAL_ALIGNMENT_RIGHT)
		y += ROW_H
	if extra == "":
		hb.size.y = y + 10.0
		return
	var rt := RichTextLabel.new()
	rt.bbcode_enabled = true
	rt.scroll_active = false
	rt.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	rt.clip_contents = true
	rt.mouse_filter = Control.MOUSE_FILTER_IGNORE
	rt.add_theme_font_override("normal_font", UI.font("semi"))
	rt.add_theme_font_override("bold_font", UI.font("bold"))
	rt.add_theme_font_size_override("normal_font_size", 15)
	rt.add_theme_font_size_override("bold_font_size", 15)
	rt.add_theme_color_override("default_color", Kit.DIM)
	rt.text = Kit.say(extra).replace("[b]", "[b][color=#e9edf5]").replace("[/b]", "[/color][/b]").replace("[g]", "[b][color=#ffc83a]").replace("[/g]", "[/color][/b]")
	rt.fit_content = true
	rt.position = Vector2(18, y + 6)
	rt.size = Vector2(HB_RECT.size.x - 36, 20)
	hb.add_child(rt)
	_fit.call_deferred(rt)


## the panel ends under its last line (never past HB_RECT, so never over the plates)
func _fit(o: Variant) -> void:   # TIPS1: untyped - a label freed by a second redraw the same frame reached here as a dead Object
	if is_instance_valid(o) and (o as RichTextLabel).get_parent() == hb:
		var rt := o as RichTextLabel
		var h: float = rt.position.y + rt.get_content_height() + 12.0
		hb.size.y = clampf(h, 90.0, HB_RECT.size.y)
