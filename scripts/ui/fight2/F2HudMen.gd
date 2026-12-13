extends Control
## F2LAYOUT2 (hud.mjs man, figure): each man's corner - OUR HOLO at the edge (the bought muscle figure, PCHolo; owner S622 "Yes, bring
## it back"), his plate beside it: name, health, breath, and the three lines that say in words what the holo lights - the head (this
## turn's damage toward the knockdown, nine blocks, amber, red at 7), the body (Winded), the legs (Dead Leg) - then his marks.
## The bars follow `v` (what the log has told so far) and move to each new value; nothing here decides anything.

const K := preload("res://scripts/ui/fight2/F2Kit.gd")
const Bar := preload("res://scripts/ui/fight2/F2Bar.gd")
const Tip := preload("res://scripts/ui/fight2/F2Tip.gd")
const Holo := preload("res://scripts/ui/mmaduel/PCHolo.gd")
const Fight := preload("res://scripts/rules/fight2/F2Fight.gd")
const W := 336.0
const PLATE_X := {"A": 116.0, "B": 1468.0}
const HOLO_X := {"A": 18.0, "B": 1816.0}
const PIP := Vector2(14, 14)
const BLOCK := Vector2(12, 12)
const RED_AT := 7        # this much head damage in a turn: the next hit may put him down
const LINES := {"head": 80.0, "body": 98.0, "legs": 116.0}
const MARKS_Y := 139.0

var men := {}          # "A" / "B" -> {box, holo, title, hp, br, br_w, kd, head, body, legs, marks, sig, who}
var now := false       # no tweens (tests, a new bout)


func build() -> void:
	name = "Men"
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	size = Vector2(1920, 1080)
	for w in ["A", "B"]:
		var who := "You" if w == "A" else "Him"
		var right: bool = w == "B"
		var h: TextureRect = Holo.new()
		h.name = "Holo" + who
		h.position = Vector2(HOLO_X[w], 12)
		h.size = Vector2(86, 150)
		add_child(h)
		var p := K.layer(self, "Man" + who)
		p.position = Vector2(PLATE_X[w], 8)
		p.size = Vector2(W, 162)
		p.set_meta("piece", true)
		var m := {"box": p, "holo": h, "sig": "", "who": "", "words": ""}
		m.title = K.layer(p, "Title")
		m.hp = Bar.make(p, Rect2(0, 34, W, 13), 1, K.DMG, K.TRACK)
		m.hp.use = [K.WHITE, K.DMG_BOX.darkened(0.45)]
		m.br = Bar.make(p, Rect2(0, 57, 167, PIP.y), 10, K.BREATH, K.TRACK, PIP, 3.0)
		m.br.use = [K.BREATH, K.BREATH_DARK]
		m.br.add = [K.BREATH, K.BREATH]
		m.br.add_rim = true
		m.br_w = K.layer(p, "Breath")
		m.kd = Bar.make(p, Rect2(0, LINES.head + 3, Bar.wide(9, BLOCK.x, 2.0), BLOCK.y), 9, K.AMBER, K.TRACK, BLOCK, 2.0)
		m.kd.name = "Kd" + who
		m.kd.add = [K.AMBER_LIGHT, K.AMBER_DARK]
		for k in LINES:
			m[k] = K.word(p, "", 15, K.MUT, Rect2(0, LINES[k], W, 18), K.SEMI, HORIZONTAL_ALIGNMENT_RIGHT if right else HORIZONTAL_ALIGNMENT_LEFT)
			m[k].name = str(k).capitalize() + who
			Tip.attach(m[k], "")
		for b in [m.hp, m.br, m.kd]:
			b.right = right
		m.marks = K.layer(p, "Marks")
		men[w] = m


func render(s: Dictionary, v: Dictionary, sc: Dictionary, aim: Dictionary) -> void:
	_man(s, v.A, "A", aim.get("me", {}), sc.ground != null)
	_man(s, v.B, "B", aim.get("him", {}), sc.ground != null)


## a new bout: the bars start full, not sweeping from the last bout's
func fresh() -> void:
	for w in men:
		var m: Dictionary = men[w]
		m.sig = ""
		m.who = ""
		m.words = ""
		for b in [m.hp, m.br, m.kd]:
			b.goal = -1.0


func _man(s: Dictionary, x: Dictionary, w: String, a: Dictionary, down: bool) -> void:
	var f: Dictionary = s.f[w]
	var m: Dictionary = men[w]
	var me := w == "A"
	var id := str(f.name) + str(f.art)
	var first: bool = m.who != id or now
	m.who = id
	var dmg: int = mini(int(x.hp), int(a.get("dmg", 0)))
	var to: int = int(a.get("breath", x.breath))
	m.hp.most = float(s.R.health)
	m.hp.to(float(x.hp), first)
	m.hp.aim = float(int(x.hp) - dmg) if dmg > 0 else -1.0
	var wide: float = Bar.wide(int(f.max), PIP.x, 3.0)
	m.br.most = float(f.max)
	m.br.size.x = wide
	m.br.position.x = 0.0 if me else W - wide
	m.br.to(float(x.breath), first)
	m.br.aim = float(to) if to != int(x.breath) else -1.0
	var words := str([id, x.hp, dmg, x.breath, to])
	if words != m.words:
		m.words = words
		_title(m, f, me, int(x.hp), dmg)
		K.clear(m.br_w)
		var n := [str(int(x.breath)), K.BREATH, 27, K.BIG]
		var after := "then %d" % to if to != int(x.breath) else "breath"
		if me:
			K.inline(m.br_w, [n, ["  " + after, K.MUT]], 15, Rect2(wide + 8, 53, W - wide - 8, 22), K.SEMI)
		else:
			K.inline(m.br_w, [[after + "  ", K.MUT], n], 15, Rect2(0, 53, W - wide - 8, 22), K.SEMI, HORIZONTAL_ALIGNMENT_RIGHT)
	_lines(s, x, m, me, a, down, first)
	_marks(s, x, w, m, me)


func _title(m: Dictionary, f: Dictionary, me: bool, hp: int, dmg: int) -> void:
	K.clear(m.title)
	var who := [str(f.name), K.TXT]
	var art := [K.artn(f.art), K.MUT, 16, K.SEMI]
	var n: Array = [[str(hp), K.TXT, 36]]
	if dmg > 0:
		n.append([" to %d" % (hp - dmg), K.TXT, 18, K.SEMI])
	if me:
		art[0] = "  " + str(art[0])
		K.inline(m.title, [who, art], 33, Rect2(0, 0, W - 108, 32))
		K.inline(m.title, n, 33, Rect2(W - 104, 0, 104, 32), K.BIG, HORIZONTAL_ALIGNMENT_RIGHT)
	else:
		art[0] = str(art[0]) + "  "
		K.inline(m.title, [art, who], 33, Rect2(108, 0, W - 108, 32), K.BIG, HORIZONTAL_ALIGNMENT_RIGHT)
		K.inline(m.title, n, 33, Rect2(0, 0, 104, 32))


## what the holo lights, in words (hud.mjs: "head 5 of 9 this turn", "body: Winded 1, 1 less breath a turn", "legs: Dead Leg 2")
func _lines(s: Dictionary, x: Dictionary, m: Dictionary, me: bool, a: Dictionary, down: bool, first: bool) -> void:
	var most := int(s.R.kd)
	var head: int = mini(most, int(x.head))
	var more: int = mini(most, head + int(a.get("head", 0)))
	var hot := head >= RED_AT
	var his := "your" if me else "his"
	var wind := int(x.wind)
	var dead := int(x.dead)
	m.kd.visible = not down
	m.kd.most = float(most)
	m.kd.position.x = 0.0 if me else W - m.kd.size.x
	m.kd.on_col = K.DMG if hot else K.AMBER
	m.kd.to(float(head), first)
	m.kd.aim = float(more) if more > head else -1.0
	var room: float = 0.0 if down else m.kd.size.x + 7.0
	m.head.position.x = room if me else 0.0
	m.head.size.x = W - room
	var on := "head%s: no knockdown on the ground" % (" %d this turn" % int(x.head) if int(x.head) else "")
	_line(m.head, on if down else "head %d of %d this turn" % [int(x.head), most], K.DMG if hot else (K.AMBER if head else K.MUT),
		"What %s head took this turn. %d in one turn knocks a man down, but only on the feet." % [his, most] if down
		else "What %s head took this turn. %d in one turn knocks %s down. It starts again at 0 every turn." % [his, most, "you" if me else "him"])
	_line(m.body, "body: Winded %d, %d less breath a turn" % [wind, wind] if wind else "body", K.AMBER if wind else K.MUT,
		"%s %d less breath back each turn." % ["You get" if me else "He gets", wind] if wind else "")
	_line(m.legs, "legs: Dead Leg %d" % dead if dead else "legs", K.DMG if dead else K.MUT,
		"Getting up costs %s %d more, a takedown %d more, and it is easier to resist." % ["you" if me else "him", dead, mini(2, dead)] if dead else "")
	var lit := {"head": "red" if hot else ("amber" if head else ""), "body": "amber" if wind else "", "legs": "red" if dead else ""}
	if m.holo.get_meta("lit", {}) != lit:
		m.holo.set_meta("lit", lit)
		m.holo.set_lit(lit)


static func _line(l: Label, t: String, col: Color, tip: String) -> void:
	l.text = t
	l.add_theme_color_override("font_color", col)
	l.set_meta("f2tip", tip)


func _marks(s: Dictionary, x: Dictionary, w: String, m: Dictionary, me: bool) -> void:
	var marks := marks_of(s, x, w)
	var sig := str(marks)
	if sig == m.sig:
		return
	m.sig = sig
	K.clear(m.marks)
	var px := 14
	while px > 10 and _rows(marks, px) > 2:   # a run's man with many perks: smaller, never a third row
		px -= 1
	var at := Vector2(0, MARKS_Y)
	for k in marks:
		var n := "" if str(k[1]) == "" else " " + str(k[1])
		var wd := _chip_w(k, px)
		if at.x > 0.0 and at.x + wd > W:
			at = Vector2(0, at.y + 25)
		var plain: bool = k.size() > 3
		var chip := K.box(m.marks, Rect2(at.x if me else W - at.x - wd, at.y, wd, 22), K.CLEAR if plain else K.PICKED, K.CLEAR, 0, 3)
		chip.name = "Mark_" + str(k[0]).replace(" ", "")
		K.inline(chip, [[str(k[0]), K.TXT], [n, K.GOLD]], px, Rect2(2 if plain else 7, 0, wd, 22), K.SEMI)
		Tip.attach(chip, str(k[2]))
		at.x += wd + 5.0
	(m.box as Control).size.y = at.y + 22.0


static func _chip_w(k: Array, px: int) -> float:
	return K.width(str(k[0]) + ("" if str(k[1]) == "" else " " + str(k[1])), px) + (6.0 if k.size() > 3 else 15.0)


static func _rows(marks: Array, px: int) -> int:
	var x := 0.0
	var n := 1
	for k in marks:
		var wd := _chip_w(k, px)
		if x > 0.0 and x + wd > W:
			x = 0.0
			n += 1
		x += wd + 5.0
	return n


## the marks a man carries: [word, number, what it does, plain?]. Winded and Dead Leg are the holo's own lines
static func marks_of(s: Dictionary, x: Dictionary, w: String) -> Array:
	var f: Dictionary = s.f[w]
	var me := w == "A"
	var out: Array = []
	if int(x.cut):
		out.append(["Cut", int(x.cut), "Bleeds %d at the start of each of %s turns, for the rest of the fight." % [int(x.cut), "your" if me else "his"]])
	if int(x.rhythm) and str(f.art) == "box":
		out.append(["Rhythm", int(x.rhythm), "Punches landed in a row. Lead Hook hits 1 harder for each."])
	for p in K.data().get("POWERS", []):
		if Fight.num(f.powers, str(p[0])) != 0:
			out.append([str(p[1]), "", str(p[2])])
	for p in f.perks:
		var t := perk_says(str(p))
		out.append([str(p), "", "Perk" if t == "" else (t if me else "His perk. In its words \"you\" is %s: %s" % [str(f.name), t])])
	if not me:
		out.append(["%d card%s in hand" % [int(x.hand), "" if int(x.hand) == 1 else "s"], "", "Some of them are answers.", true])
	return out


static func perk_says(p: String) -> String:
	for row in K.Text.perks():
		if str(row[0]) == p:
			return str(row[2])
	return ""
