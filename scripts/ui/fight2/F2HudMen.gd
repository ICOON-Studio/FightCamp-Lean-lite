extends Control
## FIGHT2PORT3B: the top of the new fight's screen (hud.mjs man, where, lockRow): both men - name, style, health, BREATH, the marks -
## and the middle - the round, the turn, the place strip, who is where, the Lock rows. The bars follow `v` (what the log has told so
## far) and tween to each new value; nothing here decides anything.

const K := preload("res://scripts/ui/fight2/F2Kit.gd")
const Bar := preload("res://scripts/ui/fight2/F2Bar.gd")
const Tip := preload("res://scripts/ui/fight2/F2Tip.gd")
const Fight := preload("res://scripts/rules/fight2/F2Fight.gd")
const MEN := {"A": Rect2(20, 14, 560, 140), "B": Rect2(1340, 14, 560, 140)}
const MID := Rect2(690, 14, 540, 136)
const LOCK_H := 60.0   # the page's row is 86: here its small line stands beside the title, so two rows leave the men on the ground their heads
const PIP := Vector2(27, 15)

var men := {}          # "A" / "B" -> {box, name, hp, hp_n, br, br_n, marks, sig}
var mid: Panel
var _mid_sig := ""
var _mid_body: Control
var locks := {}        # "B" (your Lock on him) / "A" (his on you) -> {row, bar, n, says, at}
var now := false       # no tweens (tests, a new bout)


func build() -> void:
	name = "Men"
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	size = Vector2(1920, 1080)
	for w in ["A", "B"]:
		var r: Rect2 = MEN[w]
		var p := K.box(self, r, Color(K.PANEL, 0.94))
		p.name = "ManYou" if w == "A" else "ManHim"
		K.edge(p, SIDE_BOTTOM, 4, K.YOU if w == "A" else K.HIM)
		var m := {"box": p, "sig": "", "who": ""}
		m.title = K.layer(p, "Title")
		m.hp = Bar.make(p, Rect2(14, 46, 532, 26), 1, K.DMG, K.TRACK)
		m.hp_n = K.word(p, "", 24, K.TXT, Rect2(24, 46, 80, 26), K.BIG)
		K.word(p, "BREATH", 14, K.MUT, Rect2(14, 76, 56, 27))
		m.br = Bar.make(p, Rect2(72, 82, 403, 15), 10, K.BREATH, K.TRACK, PIP)
		m.br_n = K.word(p, "", 28, K.BREATH, Rect2(0, 76, 44, 27), K.BIG)
		m.marks = K.layer(p, "Marks")
		men[w] = m
	mid = K.box(self, MID, Color(K.PANEL, 0.94))
	mid.name = "Mid"
	_mid_body = K.layer(mid, "Body")
	for w in ["B", "A"]:
		locks[w] = _lock_row(w)


func render(s: Dictionary, v: Dictionary, sc: Dictionary) -> void:
	for w in ["A", "B"]:
		_man(s, v[w], w)
	_middle(s, v, sc)


## where the middle's panel ends: the men on the ground lie under it
func foot() -> float:
	return mid.position.y + mid.size.y


## a new bout: the bars start full, not sweeping from the last bout's
func fresh() -> void:
	for w in men:
		men[w].sig = ""
		men[w].who = ""
		men[w].hp.goal = -1.0
		men[w].br.goal = -1.0
	for w in locks:
		locks[w].at = -1
	_mid_sig = ""


func _man(s: Dictionary, x: Dictionary, w: String) -> void:
	var f: Dictionary = s.f[w]
	var m: Dictionary = men[w]
	var id := str(f.name) + str(f.art)
	var first: bool = m.who != id
	if first:
		m.who = id
		K.clear(m.title)
		K.inline(m.title, [[str(f.name), K.TXT], ["  " + K.artn(f.art), K.MUT, 16, K.SEMI]], 34, Rect2(14, 8, 532, 34))
	m.hp.most = float(s.R.health)
	m.hp.to(float(x.hp), now or first)
	m.hp_n.text = str(int(x.hp))
	m.br.most = float(f.max)
	m.br.to(float(x.breath), now or first)
	m.br_n.text = str(int(x.breath))
	m.br_n.position.x = 72.0 + float(f.max) * (PIP.x + 4.0) + 5.0
	var marks := marks_of(s, x, w)
	var sig := str(marks)
	if sig == m.sig:
		return
	m.sig = sig
	K.clear(m.marks)
	var at := Vector2(14, 107)
	for k in marks:
		var n := "" if str(k[1]) == "" else " " + str(k[1])
		var wd := K.width(str(k[0]) + n, 15) + 18.0
		if at.x + wd > 546.0:
			at = Vector2(14, at.y + 29)
		var plain: bool = k.size() > 3
		var chip := K.box(m.marks, Rect2(at, Vector2(wd, 24)), K.CLEAR if plain else K.PICKED, K.CLEAR, 0, 3)
		chip.name = "Mark_" + str(k[0]).replace(" ", "")
		K.inline(chip, [[str(k[0]), K.MUT if plain else K.TXT], [n, K.GOLD]], 15, Rect2(8, 0, wd, 24), K.SEMI)
		Tip.attach(chip, str(k[2]))
		at.x += wd + 5.0
	(m.box as Panel).size.y = at.y + 33.0


## the marks a man carries: [word, number, what it does, plain?]
static func marks_of(s: Dictionary, x: Dictionary, w: String) -> Array:
	var f: Dictionary = s.f[w]
	var me := w == "A"
	var out: Array = []
	var dead := int(x.dead)
	if dead:
		out.append(["Dead Leg", dead, "Getting up costs %s %d more, a takedown %d more, and it is easier to resist." % ["you" if me else "him", dead, mini(2, dead)]])
	if int(x.wind):
		out.append(["Winded", int(x.wind), "%s %d less breath back each turn." % ["You get" if me else "He gets", int(x.wind)]])
	if int(x.cut):
		out.append(["Cut", int(x.cut), "Bleeds %d at the start of each of %s turns, for the rest of the fight." % [int(x.cut), "your" if me else "his"]])
	if int(x.rhythm) and str(f.art) == "box":
		out.append(["Rhythm", int(x.rhythm), "Punches landed in a row. Lead Hook hits 1 harder for each."])
	for p in K.data().get("POWERS", []):
		if Fight.num(f.powers, str(p[0])) != 0:
			out.append([str(p[1]), "", str(p[2])])
	for p in f.perks:
		out.append([str(p), "", perk_says(str(p))])
	if not me:
		out.append(["%d cards in hand" % int(x.hand), "", "Some of them are answers.", true])
	return out


static func perk_says(p: String) -> String:
	for row in K.Text.perks():
		if str(row[0]) == p:
			return "Perk. " + str(row[2])
	return "Perk"


func _middle(s: Dictionary, v: Dictionary, sc: Dictionary) -> void:
	var g = sc.ground
	var list: Array = ["guard", "side", "mount", "back"] if g != null else ["long", "mid", "close"]
	var at: String = str(g.place) if g != null else str(sc.range)
	var who := "On the feet"
	if g != null:
		who = "You are on top" if g.top == "A" else "You are underneath"
	elif sc.clinch != null:
		who = "You hold the clinch" if sc.clinch == "A" else "He holds you in the clinch"
	elif s.fence != null:
		who = "Your back is on the fence" if s.fence.by == "B" else "He is on the fence"
	var turn: int = mini(int(s.R.turns), ceili(float(s.n) / 2.0))
	var sig := str([s.round, turn, list, at, who])
	if sig != _mid_sig:
		_mid_sig = sig
		K.clear(_mid_body)
		K.inline(_mid_body, [["ROUND %d " % int(s.round), K.GOLD], ["of %d" % int(s.R.rounds), K.MUT, 22]], 42, Rect2(0, 4, MID.size.x, 40), K.BIG, HORIZONTAL_ALIGNMENT_CENTER)
		K.word(_mid_body, "turn %d of %d" % [turn, int(s.R.turns)], 16, K.TXT, Rect2(0, 44, MID.size.x, 21), K.SEMI, HORIZONTAL_ALIGNMENT_CENTER)
		var lit := K.GOLD if g == null else (K.YOU if g.top == "A" else K.HIM)
		var words: Array = list.map(func(x): return str(K.data().PLACE[x]))
		var total := -4.0
		for t in words:
			total += K.width(t, 22, K.BIG) + 34.0
		var x0 := (MID.size.x - total) / 2.0
		for i in list.size():
			var wd := K.width(words[i], 22, K.BIG) + 30.0
			var on: bool = list[i] == at
			var p := K.box(_mid_body, Rect2(x0, 69, wd, 33), lit if on else K.PANEL)
			p.name = "Place_" + str(list[i])
			K.word(p, words[i], 22, (K.INK if g == null else K.WHITE) if on else K.MUT, Rect2(0, 0, wd, 33), K.BIG, HORIZONTAL_ALIGNMENT_CENTER)
			x0 += wd + 4.0
		K.word(_mid_body, who, 17, K.TXT, Rect2(0, 105, MID.size.x, 23), K.SEMI, HORIZONTAL_ALIGNMENT_CENTER)
	var y := MID.size.y
	for w in ["B", "A"]:
		var show: bool = int(v[w].lock) > 0 or (w == "B" and g != null)
		(locks[w].row as Panel).visible = show
		if show:
			_lock(s, int(v[w].lock), w)
			(locks[w].row as Panel).position.y = y
			y += LOCK_H + 6.0
	mid.size.y = y


## the hold: six steps to a tap (owner S619: "make clear indication for lock-in in the hud")
func _lock_row(on: String) -> Dictionary:
	var mine := on == "B"
	var col: Color = K.style_col("bjj") if mine else K.DMG
	var row := K.box(mid, Rect2(10, MID.size.y, MID.size.x - 20, LOCK_H), K.CARD)
	row.name = "LockMe" if mine else "LockHim"
	row.pivot_offset = row.size / 2.0
	row.visible = false
	var d := {"row": row, "at": -1, "col": col, "hot": false, "tw": null}
	K.word(row, "YOUR LOCK ON HIM" if mine else "HIS LOCK ON YOU", 24, K.TXT, Rect2(18, 5, 300, 28), K.BIG)
	d.n = K.word(row, "", 38, col, Rect2(410, 3, 62, 30), K.BIG, HORIZONTAL_ALIGNMENT_RIGHT)
	d.of = K.word(row, "", 20, K.MUT, Rect2(476, 10, 40, 24), K.BIG)
	d.bar = Bar.make(row, Rect2(18, 36, 490, 18), 6, col, K.TRACK, Vector2(77, 18), 5.0)
	d.says = K.word(row, "", 15, K.MUT, Rect2(30 + K.width("YOUR LOCK ON HIM" if mine else "HIS LOCK ON YOU", 24, K.BIG), 8, 230, 24))
	return d


func _lock(s: Dictionary, n: int, on: String) -> void:
	var d: Dictionary = locks[on]
	var mine := on == "B"
	var most := int(s.R.lock)
	var hot := n >= most - 2
	d.bar.most = float(most)
	d.bar.pip.x = (490.0 - 5.0 * (most - 1)) / most
	var was: int = d.at
	d.bar.to(float(n), now or was < 0)
	if n == was and hot == d.hot:
		return
	d.at = n
	d.n.text = str(n)
	d.n.add_theme_color_override("font_color", d.col if n > 0 else K.MUT)
	d.of.text = "of %d" % most
	d.says.text = ("%d more and he taps" if mine else "%d more and you tap") % (most - n) if hot else ("he taps at %d" if mine else "you tap at %d") % most
	d.says.add_theme_color_override("font_color", K.WHY if hot else K.MUT)
	d.says.add_theme_font_size_override("font_size", 17 if hot else 15)
	d.hot = hot
	K.edge(d.row, SIDE_LEFT, 6, d.col)
	var st: StyleBoxFlat = (d.row as Panel).get_theme_stylebox("panel").duplicate()
	st.bg_color = K.HOT if hot else K.CARD
	(d.row as Panel).add_theme_stylebox_override("panel", st)
	var spider: bool = Fight.has(s.f["B" if on == "A" else "A"], "Spider")
	Tip_set(d.row, lock_says(n, most, mine, spider))
	if now or was < 0 or n == was:
		return
	var tw := (d.row as Panel).create_tween()   # it jumps when it tightens, fades a moment when it slips
	if n > was:
		tw.tween_property(d.row, "scale", Vector2(1.06, 1.06), 0.14)
		tw.tween_property(d.row, "scale", Vector2.ONE, 0.3)
	else:
		tw.tween_property(d.row, "modulate:a", 0.5, 0.15)
		tw.tween_property(d.row, "modulate:a", 1.0, 0.15)


func Tip_set(c: Control, words: String) -> void:
	if c.has_meta("f2tip"):
		c.set_meta("f2tip", words)
	else:
		Tip.attach(c, words)


static func lock_says(n: int, most: int, mine: bool, spider: bool) -> String:
	var free := 2 + floori(n / 2.0)
	if mine:
		return "Your hold on him. Every hold card that lands tightens it; at %d he taps out. He can pull free of a hold card for %d breath: then it does not go up. %s If the men stand up it is gone." % [most, free, "Spider: it never slips." if spider else "It slips 1 at the start of each of your turns."]
	return "His hold on you. Every hold card he lands tightens it; at %d you tap out. Pull free for %d breath when he goes for one: then it does not go up. %s Standing up clears it, and costs 1 more for every 2 Lock." % [most, free, "Spider: it never slips." if spider else "It slips 1 at the start of each of his turns."]
