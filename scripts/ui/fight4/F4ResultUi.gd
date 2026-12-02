extends RefCounted
## GODOTFIGHT5 (S596): the result page's parts for a bout fought in the card fight (m["f4"]), fed by F4Read from the card
## fight's own log - never a zero the bout did not have.
##   rounds(m)            - ROUND BY ROUND: a row a round - the card fight's score of it, a square an exchange in the colour
##                          of who won it, punches landed, crits, knockdowns, both energy bars at the bell
##   why(m)               - WHY IT WAS WON / LOST: his best card, the exchanges, the knockdowns, one thing to sharpen
##   tab(m, names, which) - THE EXCHANGES (who led, the cards, what landed), THE NUMBERS (both sides' totals and best
##                          cards), PUNCH BY PUNCH (every punch of the bout)

const Palette := preload("res://scripts/ui/Palette.gd")
const UI := preload("res://scripts/ui/TV.gd")
const Broadcast := preload("res://scripts/ui/Broadcast.gd")
const ResultCause := preload("res://scripts/ui/ResultCause.gd")
const ResultRounds := preload("res://scripts/ui/ResultRounds.gd")
const Tip := preload("res://scripts/ui/Tip.gd")
const F4Read := preload("res://scripts/ui/fight4/F4Read.gd")

const RES_WORD := {"hit": "HIT", "crit": "CRIT", "blocked": "BLOCKED", "slipped": "SLIPPED", "short": "SHORT", "miss": "MISSED"}


static func _col(side: int) -> Color:
	return Broadcast.HERS if side == 0 else (Broadcast.THEIRS if side == 1 else Palette.LINE)


static func _title(text: String) -> Label:
	var t := UI.caps(text)
	t.add_theme_color_override("font_color", UI.GOLD)
	t.add_theme_font_size_override("font_size", 18)
	return t


static func _sq(col: Color, px: int, tip: String = "") -> ColorRect:
	var c := ColorRect.new()
	c.color = col
	c.custom_minimum_size = Vector2(px, px)
	c.size_flags_vertical = Control.SIZE_SHRINK_CENTER
	c.mouse_filter = Control.MOUSE_FILTER_PASS if tip != "" else Control.MOUSE_FILTER_IGNORE
	c.tooltip_text = tip
	return c


## One exchange in words: "Lucy leads: Jab, Cross. Landed 2-0."
static func ex_words(x: Dictionary, names: Array) -> String:
	var lead := int(x.lead)
	var who := str(names[lead]) if lead >= 0 and lead < names.size() else "Nobody"
	var cards := ", ".join(PackedStringArray((x.combo as Array).map(func(id): return F4Read.card_name(str(id)))))
	var s := "%s leads%s. Landed %d-%d." % [who, ": " + cards if cards != "" else "", int(x.landed[0]), int(x.landed[1])]
	if int(x.kd[0]) + int(x.kd[1]) > 0:
		s += " KNOCKDOWN."
	return s


static func rounds(m: Dictionary) -> PanelContainer:
	var p := ResultCause.panel("")
	p.name = "RoundStrip"
	var v: VBoxContainer = p.get_child(0)
	var head := UI.hbox(10)
	head.add_child(_title("ROUND BY ROUND"))
	head.add_child(UI.spacer())
	head.add_child(UI.label("a square an exchange, in the colour of who won it", 16, UI.MUTED))
	v.add_child(head)
	var exs := F4Read.exchanges(m.get("f4_log", []))
	var names := ["Your boxer", "The opponent"]
	var rs: Array = m.get("rounds", [])
	for i in rs.size():
		if i > 0:
			var rule := ColorRect.new()
			rule.color = Color(Palette.TEXT, 0.10)
			rule.custom_minimum_size = Vector2(0, 1)
			v.add_child(rule)
		v.add_child(_round(rs[i], i, exs.filter(func(x): return int(x.r) == int((rs[i] as Dictionary).get("n", i + 1))), names))
	return p


static func _round(r: Dictionary, i: int, exs: Array, names: Array) -> HBoxContainer:
	var h := UI.hbox(16)
	h.name = "Round%d" % (i + 1)
	var p: Array = r.get("pts", [0, 0])
	var stopped := str(r.get("stopped", "")) != ""
	var side := 0 if int(p[0]) > int(p[1]) else (1 if int(p[0]) < int(p[1]) else -1)
	var left := UI.vbox(0)
	left.name = "Score"
	left.custom_minimum_size = Vector2(120, 0)
	left.size_flags_vertical = Control.SIZE_SHRINK_CENTER
	left.add_child(UI.label("ROUND %d" % (i + 1), 24, Palette.TEXT, "display"))
	var sc := "STOPPED" if stopped else "%d-%d" % [int(p[0]), int(p[1])]
	left.add_child(UI.display(sc, 36, _col(side).lightened(0.3) if side >= 0 else UI.FG))
	Tip.short(left, "ROUND %d" % (i + 1), "\n".join(PackedStringArray(r.get("lines", []))))
	h.add_child(left)
	var mid := UI.vbox(6)
	mid.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	mid.size_flags_vertical = Control.SIZE_SHRINK_CENTER
	var row := UI.hbox(4)
	row.name = "Exchanges"
	for x in exs:
		row.add_child(_sq(_col(int(x.won)), 16, "Exchange %d: %s" % [int(x.x), ex_words(x, names)]))
	mid.add_child(row)
	var ld: Array = r.get("landed", [0, 0])
	var cr: Array = r.get("crits", [0, 0])
	var facts := "Landed %d-%d · crits %d-%d" % [int(ld[0]), int(ld[1]), int(cr[0]), int(cr[1])]
	var ex_won: Array = r.get("ex_won", [])
	if ex_won.size() == 2:
		facts += " · exchanges %d-%d" % [int(ex_won[0]), int(ex_won[1])]
	mid.add_child(UI.label(facts, 18, UI.FG, "semi"))
	var down := str(r.get("down", ""))
	if down != "":
		var kd := UI.label("KNOCKDOWN: %s down%s" % ["your boxer" if down == "a" else "the opponent", "" if int(r.get("counts", 1)) <= 1 else " %d times" % int(r["counts"])], 18,
			UI.RED if down == "a" else UI.GREEN, "bold")
		kd.name = "Knockdown"
		mid.add_child(kd)
	h.add_child(mid)
	var en: Dictionary = r.get("energy", {})
	if not en.is_empty():
		var e := UI.vbox(6)
		e.name = "Energy"
		e.custom_minimum_size = Vector2(150, 0)
		e.size_flags_vertical = Control.SIZE_SHRINK_CENTER
		e.add_child(ResultRounds._gauge("Stamina, yours", float(en.get("a_end", 0)), Broadcast.HERS))
		e.add_child(ResultRounds._gauge("theirs", float(en.get("b_end", 0)), Broadcast.THEIRS))
		Tip.short(e, "STAMINA AT THE BELL", "What each boxer had left when the round ended, out of 100.")
		h.add_child(e)
	return h


static func why(m: Dictionary) -> PanelContainer:
	var o := str(m.get("outcome", ""))
	var p := ResultCause.panel("WHY IT WAS WON" if o == "win" else ("WHY IT WAS LOST" if o == "loss" else "WHY IT WAS A DRAW"))
	p.name = "Cause"
	var v: VBoxContainer = p.get_child(0)
	var lines := F4Read.why(m)
	for i in lines.size():
		var w: Array = lines[i]
		var kind := str(w[1])
		var l := UI.label(str(w[0]), 26 if kind == "head" else 20, UI.GOLD if kind == "sharpen" else (Palette.TEXT if kind == "head" else UI.FG),
			"bold" if kind == "head" else "body", true)
		l.name = "CauseHead" if kind == "head" else ("Sharpen" if kind == "sharpen" else "CauseLine%d" % i)
		v.add_child(l)
		if kind == "head":
			var c := UI.label(F4Read.cause(m), 18, UI.MUTED, "body", true)
			c.name = "Decided"
			v.add_child(c)
	return p


static func tab(m: Dictionary, names: Array, which: String) -> Control:
	match which:
		"exchanges":
			return _exchanges(m, names)
		"numbers":
			return _numbers(m, names)
		"punches":
			return _punches(m, names)
	var p := ResultCause.panel("THE PLAN")
	(p.get_child(0) as VBoxContainer).add_child(UI.label("A card bout fights no plan: the cards were played in the ring.", 20, UI.FG))
	return p


static func _exchanges(m: Dictionary, names: Array) -> Control:
	var p := ResultCause.panel("")
	p.name = "F4Exchanges"
	var v: VBoxContainer = p.get_child(0)
	var head := UI.hbox(14)
	head.add_child(_title("THE EXCHANGES"))
	head.add_child(UI.spacer())
	head.add_child(UI.label("who led, the cards he led with, punches landed (yours-theirs) · hover one for every punch", 16, UI.MUTED))
	v.add_child(head)
	var exs := F4Read.exchanges(m.get("f4_log", []))
	if exs.is_empty():
		v.add_child(UI.label("This bout's exchanges were not kept.", 20, UI.FG))
		return p
	var cols := UI.hbox(14)
	var rs: Array = m.get("rounds", [])
	for r in rs:
		var n := int((r as Dictionary).get("n", 1))
		var col := UI.vbox(3)
		col.size_flags_horizontal = Control.SIZE_EXPAND_FILL
		var pts: Array = (r as Dictionary).get("pts", [0, 0])
		col.add_child(UI.label("ROUND %d · %s" % [n, "%d-%d" % [int(pts[0]), int(pts[1])] if str((r as Dictionary).get("stopped", "")) == "" else "STOPPED"], 20, Palette.TEXT, "bold"))
		for x in exs.filter(func(e): return int(e.r) == n):
			col.add_child(_ex_row(x, names))
		cols.add_child(col)
	v.add_child(cols)
	return p


static func _ex_row(x: Dictionary, names: Array) -> HBoxContainer:
	var h := UI.hbox(8)
	h.name = "Ex%d_%d" % [int(x.r), int(x.x)]
	h.mouse_filter = Control.MOUSE_FILTER_PASS
	h.tooltip_text = "\n".join(PackedStringArray(x.lines))
	h.add_child(_sq(_col(int(x.won)), 14))
	var lead := int(x.lead)
	var who := str(names[lead]) if lead >= 0 and lead < names.size() else ""
	var cards := ", ".join(PackedStringArray((x.combo as Array).map(func(id): return F4Read.card_name(str(id)))))
	var t := UI.label("%s: %s" % [who, cards] if cards != "" and who != "" else "no lead: tied up or moving", 16, UI.FG if who != "" else UI.MUTED)
	t.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	t.clip_text = true
	t.custom_minimum_size = Vector2(120, 0)
	t.mouse_filter = Control.MOUSE_FILTER_PASS
	h.add_child(t)
	var down := int(x.kd[0]) + int(x.kd[1]) > 0
	h.add_child(UI.label(("DOWN  " if down else "") + "%d-%d" % [int(x.landed[0]), int(x.landed[1])], 16, UI.RED if down else Palette.TEXT, "bold"))
	return h


static func _numbers(m: Dictionary, names: Array) -> Control:
	var s := F4Read.stats(m)
	var row := UI.hbox(14)
	row.name = "F4Numbers"
	var p := ResultCause.panel("")
	p.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	var v: VBoxContainer = p.get_child(0)
	v.add_child(_title("THE NUMBERS"))
	var g := GridContainer.new()
	g.name = "Totals"
	g.columns = 3
	g.add_theme_constant_override("h_separation", 40)
	g.add_theme_constant_override("v_separation", 6)
	for hd in ["", str(names[0]).to_upper(), str(names[1]).to_upper()]:
		g.add_child(UI.label(hd, 18, UI.MUTED, "bold"))
	for rw in [["Punches thrown", "thrown"], ["Punches landed", "landed"], ["To the head", "head"], ["To the body", "body"], ["Critical hits", "crits"],
			["Damage done", "dmg"], ["Exchanges won", "won"], ["Exchanges led", "led"], ["Times hurt", "hurt"], ["Knockdowns taken", "down"]]:
		g.add_child(UI.label(str(rw[0]), 20, UI.FG))
		for i in [0, 1]:
			g.add_child(UI.label("%d" % int(s[rw[1]][i]), 22, _col(i).lightened(0.3), "bold"))
	v.add_child(g)
	row.add_child(p)
	for i in [0, 1]:
		var q := ResultCause.panel("")
		q.size_flags_horizontal = Control.SIZE_EXPAND_FILL
		var qv: VBoxContainer = q.get_child(0)
		qv.add_child(_title("%s'S CARDS" % str(names[i]).to_upper()))
		var cards: Array = (s.by_card[i] as Dictionary).values()
		cards.sort_custom(func(a, b): return int(a.dmg) > int(b.dmg) or (int(a.dmg) == int(b.dmg) and int(a.landed) > int(b.landed)))
		for c in cards.slice(0, 8):
			qv.add_child(UI.label("%s: %d of %d landed, %d damage%s" % [F4Read.card_name(str(c.id)), int(c.landed), int(c.thrown), int(c.dmg),
				"" if int(c.crits) == 0 else ", %d crit%s" % [int(c.crits), "" if int(c.crits) == 1 else "s"]], 19, UI.FG))
		if cards.is_empty():
			qv.add_child(UI.label("No punch thrown.", 19, UI.MUTED))
		row.add_child(q)
	return row


static func _punches(m: Dictionary, names: Array) -> Control:
	var p := ResultCause.panel("")
	p.name = "F4Punches"
	var v: VBoxContainer = p.get_child(0)
	v.add_child(_title("PUNCH BY PUNCH"))
	var sc := ScrollContainer.new()
	sc.custom_minimum_size = Vector2(0, 520)
	sc.horizontal_scroll_mode = ScrollContainer.SCROLL_MODE_DISABLED
	var list := UI.vbox(2)
	list.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	sc.add_child(list)
	var shown := 0
	for x in F4Read.exchanges(m.get("f4_log", [])):
		for pc in x.punches:
			var k := int(pc.k)
			var res := str(pc.res)
			var landed := res == "hit" or res == "crit"
			var t := "Round %d, exchange %d   %s   %s   %s%s" % [int(x.r), int(x.x), str(names[k]), F4Read.card_name(str(pc.id)), str(RES_WORD.get(res, res.to_upper())),
				"   %d to the %s" % [int(pc.dmg), F4Read.zone_of(str(pc.id))] if landed else ""]
			if bool(pc.hurt):
				t += "   HURT"
			list.add_child(UI.label(t, 18, _col(k).lightened(0.35) if landed else UI.MUTED, "semi" if landed else "body"))
			shown += 1
	if shown == 0:
		list.add_child(UI.label("This bout's punches were not kept.", 20, UI.FG))
	v.add_child(sc)
	return p
