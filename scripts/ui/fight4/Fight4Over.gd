extends RefCounted
## GODOTFIGHT1B (S596): the two panels over the ring - before the bout (your man, his man, how far ahead he thinks) and the
## end (who won, how, the cards, damage done, knockdowns; FIGHT AGAIN and BACK).
const Palette := preload("res://scripts/ui/Palette.gd")   # NIGHTRED598: the card fight's colours live in the one palette

const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")
const D := preload("res://scripts/rules/fight4/F4Data.gd")

const STYLE_N := {"out": "Out-fighter", "press": "Pressure fighter", "counter": "Counter-puncher"}
const SIG := {"out": "His jab landing in a trade wins the lead. Long arms: his straight punches reach one tile further.",
	"press": "When he blocks a punch he ends the exchange one tile closer. His body crits take 3 stamina.",
	"counter": "His counter after a slip or roll has crit +20 (the others +15)."}

var scr


func _init(screen) -> void:
	scr = screen


func _panel(parent: Control, h: float, top: float = -1.0) -> Panel:
	var dim := ColorRect.new()
	dim.color = Color(Palette.F4_RGBA_3_4_7, 0.72 if top < 0 else 0.45)
	dim.size = Vector2(1920, 1080)
	parent.add_child(dim)
	var p := Kit.box(parent, Rect2(480, (1080 - h) / 2 if top < 0 else top, 960, h), Palette.F4_10131A, Kit.GOLD, 14, 2)
	if top >= 0:   # HUDC1 (look C): the result is a slanted slab like the plates
		p.add_theme_stylebox_override("panel", Kit.slab_style(Palette.F4_RGBA_3_4_7_96, Kit.GOLD, 3))
	p.mouse_filter = Control.MOUSE_FILTER_STOP
	return p


## THE PICK: your man and his (Silk / Iron / Ghost) and the house bot's level
func pick(parent: Control) -> void:
	var p := _panel(parent, 560)
	Kit.put(p, "NEW FIGHT", 40, Kit.GOLD, Rect2(0, 22, 960, 54), HORIZONTAL_ALIGNMENT_CENTER)
	Kit.put(p, "Three rounds of ten exchanges against the house bot.", 16, Kit.DIM, Rect2(0, 78, 960, 26), HORIZONTAL_ALIGNMENT_CENTER, "semi")
	var y := 128.0
	for side in [["YOU", 0, Kit.ME], ["HIM", 1, Kit.HIM]]:
		Kit.put(p, side[0], 20, side[2], Rect2(40, y, 120, 64))
		var x := 160.0
		for id in ["silk", "iron", "ghost"]:
			var P: Dictionary = D.POOL[id]
			var on: bool = scr.pick_ids[side[1]] == id
			var b := Kit.button("", 14, Palette.F4_3A3320 if on else Palette.F4_232B3F, Kit.TXT, scr.choose_man.bind(side[1], id), "%s - %s\n%s" % [P.n, STYLE_N[P.style], SIG[P.style]])
			b.name = "%s_%s" % ["You" if side[1] == 0 else "Him", id]
			b.position = Vector2(x, y)
			b.size = Vector2(240, 64)
			if on:
				b.add_theme_stylebox_override("normal", Kit.style(Palette.F4_3A3320, Kit.GOLD, 10, 2))
			Kit.put(b, str(P.n).to_upper(), 22, Kit.GOLD if on else Kit.TXT, Rect2(14, 2, 212, 32))
			Kit.put(b, STYLE_N[P.style], 14, Kit.DIM, Rect2(14, 32, 212, 26), HORIZONTAL_ALIGNMENT_LEFT, "semi")
			p.add_child(b)
			x += 252
		y += 84
	Kit.put(p, "HE THINKS", 20, Kit.TXT, Rect2(40, y, 120, 64))
	var x2 := 160.0
	for lv in [[1, "one step ahead", "The house bot weighs each plan one exchange ahead."], [2, "two steps ahead", "It also guesses your answer to each of its plans. Slower to choose."]]:
		var on2: bool = scr.pick_level == lv[0]
		var b2 := Kit.button("", 14, Palette.F4_3A3320 if on2 else Palette.F4_232B3F, Kit.TXT, scr.choose_level.bind(lv[0]), lv[2])
		b2.name = "Level%d" % lv[0]
		b2.position = Vector2(x2, y)
		b2.size = Vector2(370, 64)
		if on2:
			b2.add_theme_stylebox_override("normal", Kit.style(Palette.F4_3A3320, Kit.GOLD, 10, 2))
		Kit.put(b2, str(lv[1]).to_upper(), 20, Kit.GOLD if on2 else Kit.TXT, Rect2(14, 0, 340, 64))
		p.add_child(b2)
		x2 += 382
	var go := Kit.button("FIGHT", 30, Kit.GOLD, Kit.INK, scr.start_bout, "Ring the bell.")
	go.name = "Fight"
	go.position = Vector2(300, 448)
	go.size = Vector2(360, 72)
	p.add_child(go)
	var bk := Kit.button("BACK", 18, Palette.F4_232B3F, Kit.TXT, scr.back, "Back to the title.")
	bk.name = "Back"
	bk.position = Vector2(40, 460)
	bk.size = Vector2(160, 52)
	p.add_child(bk)


## THE END: who won and how
func end(parent: Control) -> void:
	var G: Dictionary = scr.G
	var p := _panel(parent, 470, 590.0)   # under the ring: the last picture (a knockout) stays in view
	var w: int = G.winner
	var head := "A DRAW" if w < 0 else preload("res://scripts/ui/fight4/Fight4Watch.gd").win_word(G, w)
	var how := str(G.how) if str(G.how) != "" else "level on the cards"
	if scr.cm != null:   # GODOTFIGHT4: his boxer by name; GODOTFIGHT5: the verdict the career books (one verdict everywhere)
		var ew: Array = scr.cm.end_words()
		w = int(ew[0])
		how = str(ew[1])
		head = "A DRAW" if w < 0 else str(G.f[w].n).to_upper() + " WINS"
	Kit.put(p, head, 72, Kit.GOLD if w == 0 else (Kit.HIM if w == 1 else Kit.TXT), Rect2(0, 24, 960, 90), HORIZONTAL_ALIGNMENT_CENTER, "slant")
	Kit.put(p, how.substr(0, 1).to_upper() + how.substr(1), 22, Kit.TXT, Rect2(40, 120, 880, 34), HORIZONTAL_ALIGNMENT_CENTER, "semi")
	var facts := [["JUDGES' CARDS", "%s - %s" % [D.num(G.score[0]), D.num(G.score[1])]], ["DAMAGE DONE", "%s v %s" % [D.num(G.f[0].dealt), D.num(G.f[1].dealt)]],
		["KNOCKDOWNS", "%s v %s" % [D.num(G.kds[0]), D.num(G.kds[1])]], ["ROUNDS", "%s of %s" % [D.num(G.round), D.num(G.T.rounds)]]]
	var x := 60.0
	for fc in facts:
		var b := Kit.box(p, Rect2(x, 178, 200, 96), Kit.PAN2, Kit.LINE, 10, 1)
		Kit.put(b, fc[0], 14, Kit.DIM, Rect2(0, 8, 200, 24), HORIZONTAL_ALIGNMENT_CENTER)
		Kit.put(b, fc[1], 30, Kit.TXT, Rect2(0, 34, 200, 50), HORIZONTAL_ALIGNMENT_CENTER)
		x += 212
	if scr.wm != null:   # FIGHTNET2: a watched bout - WATCH AGAIN and BACK
		scr.wm.end_buttons(p)
		return
	if scr.cm != null:
		Kit.put(p, scr.cm.night_words(), 16, Kit.DIM, Rect2(40, 290, 880, 28), HORIZONTAL_ALIGNMENT_CENTER, "semi")
		var go := Kit.button("CONTINUE", 30, Kit.GOLD, Kit.INK, scr.cm.finish, "The result goes on the record (Space or Enter).")
		go.name = "CareerContinue"
		go.position = Vector2(300, 360)
		go.size = Vector2(360, 72)
		p.add_child(go)
		return
	Kit.put(p, "%s (you, %s) v %s (%s) - the house bot thinks %s." % [G.f[0].n, STYLE_N[G.f[0].style].to_lower(), G.f[1].n, STYLE_N[G.f[1].style].to_lower(), "one step ahead" if scr.pick_level == 1 else "two steps ahead"], 16, Kit.DIM, Rect2(40, 290, 880, 28), HORIZONTAL_ALIGNMENT_CENTER, "semi")
	var again := Kit.button("FIGHT AGAIN", 26, Kit.GOLD, Kit.INK, scr.fight_again, "A new bout: pick the men again.")
	again.name = "FightAgain"
	again.position = Vector2(500, 360)
	again.size = Vector2(360, 72)
	p.add_child(again)
	var bk := Kit.button("BACK", 20, Palette.F4_232B3F, Kit.TXT, scr.back, "Back to the title.")
	bk.name = "Back"
	bk.position = Vector2(100, 366)
	bk.size = Vector2(220, 60)
	p.add_child(bk)
