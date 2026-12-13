extends Control
## F2LAYOUT2 (hud.mjs where, lockRow): top centre, two lines - the round, your turns left and the place the men are in;
## damage, time on top and who leads - and under them the Lock, one row, only when it can matter. The strip of six turns and the bell's
## sentence are gone (S625, "is this necessary to have ?"; on the page since S623): what the bell brings stands on End turn (F2HudSays).

const K := preload("res://scripts/ui/fight2/F2Kit.gd")
const Bar := preload("res://scripts/ui/fight2/F2Bar.gd")
const Tip := preload("res://scripts/ui/fight2/F2Tip.gd")
const Says := preload("res://scripts/ui/fight2/F2HudSays.gd")
const Fight := preload("res://scripts/rules/fight2/F2Fight.gd")
const AT := Rect2(520, 4, 880, 62)
const LOCK_Y := 72.0
const LOCK_H := 36.0

var now := false           # no tweens (tests, a new bout)
var _sig := ["", "", "", ""]
var _box: Control
var _parts := {}           # "Round" / "Stand" -> its layer
var _locks: Control
var _was := {}             # "B" (your Lock on him) / "A" (his on you) -> the number last shown


func build() -> void:
	name = "Middle"
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	size = Vector2(1920, 1080)
	_box = K.layer(self, "Mid")
	_box.position = AT.position
	_box.size = AT.size
	for d in [["Round", 0.0, 36.0], ["Stand", 37.0, 24.0]]:
		var l := K.layer(_box, d[0])
		l.position.y = d[1]
		l.size = Vector2(AT.size.x, d[2])
		l.set_meta("piece", true)
		_parts[d[0]] = l
	_locks = K.layer(self, "Locks")


func fresh() -> void:
	_sig = ["", "", "", ""]
	_was = {}


func render(s: Dictionary, v: Dictionary, sc: Dictionary, scr) -> void:
	_round(s, sc, scr)
	_stand(s, v, scr)
	_lock_rows(s, v, sc, scr)


## where the panels over the men end (px): the lens keeps their heads under it
func foot() -> float:
	return LOCK_Y + LOCK_H if _locks.get_child_count() > 0 else 94.0   # the framing the lens was set for, kept when the strip of turns went (S625)


func _same(i: int, what: Array) -> bool:
	var t := str(what)
	if _sig[i] == t:
		return true
	_sig[i] = t
	return false


# ---- the round, the place ----------------------------------------------------------------------------------------------
func _round(s: Dictionary, sc: Dictionary, scr) -> void:
	var g = sc.ground
	var list: Array = ["guard", "side", "mount", "back"] if g != null else ["long", "mid", "close"]
	var at: String = str(g.place) if g != null else str(sc.range)
	var who := "on the feet"
	if g != null:
		who = "you are on top" if g.top == "A" else "you are underneath"
	elif sc.clinch != null:
		who = "you hold the clinch" if sc.clinch == "A" else "he holds you in the clinch"
	elif s.fence != null:
		who = "your back is on the fence" if s.fence.by == "B" else "he is on the fence"
	var turn := Says.clock(int(s.R.turns), scr.turn_n, scr.first)
	var hot: bool = turn.contains("LAST")
	if _same(0, [scr.round_n, turn, list, at, who, g]):
		return
	var box: Control = _parts.Round
	K.clear(box)
	var big := "ROUND %d " % int(scr.round_n)
	var of := "of %d" % int(s.R.rounds)
	var words: Array = list.map(func(x): return str(K.data().PLACE[x]))
	var w0 := K.width(big, 34, K.BIG) + K.width(of, 20, K.BIG) + 2.0
	var w1 := K.width(turn, 26, K.BIG) + 2.0
	var w2 := -3.0
	for t in words:
		w2 += K.width(t, 21, K.BIG) + 25.0
	var w3 := K.width(who, 17) + 2.0
	var x := (AT.size.x - w0 - w1 - w2 - w3 - 36.0) / 2.0
	K.inline(box, [[big, K.GOLD], [of, K.MUT, 20]], 34, Rect2(x, 0, w0, 36))
	x += w0 + 12.0
	var clock := K.word(box, turn, 26, K.WARN if hot else K.TXT, Rect2(x, 2, w1, 36), K.BIG)
	clock.name = "Clock"
	Tip.put(box, "Your turns before the bell, this one included. " + ("After this round the judges decide." if scr.round_n >= int(s.R.rounds)
		else "The bell stands you both up, clears every hold and gives breath back up to %d." % int(s.R.start)))
	x += w1 + 12.0
	var lit := K.GOLD if g == null else (K.YOU if g.top == "A" else K.HIM)
	for i in list.size():
		var wd := K.width(words[i], 21, K.BIG) + 22.0
		var on: bool = list[i] == at
		var p := K.box(box, Rect2(x, 5, wd, 27), lit if on else Color(K.PANEL, 0.7))
		p.name = "Place_" + str(list[i])
		K.word(p, words[i], 21, (K.INK if g == null else K.WHITE) if on else K.MUT, Rect2(0, 0, wd, 27), K.BIG, HORIZONTAL_ALIGNMENT_CENTER)
		x += wd + 3.0
	K.word(box, who, 17, K.TXT, Rect2(x + 9.0, 2, w3, 36))


# ---- the round as it stands ---------------------------------------------------------------------------------------------
func _stand(s: Dictionary, v: Dictionary, scr) -> void:
	var A: Dictionary = v.A
	var B: Dictionary = v.B
	var a: int = int(A.dmg) + int(A.ctrl) + 6 * int(A.downs)
	var b: int = int(B.dmg) + int(B.ctrl) + 6 * int(B.downs)
	var won: Array = s.score.slice(0, scr.round_n - 1)
	if _same(2, [won, A.dmg, B.dmg, A.ctrl, B.ctrl, A.downs, B.downs, s.over != null]):
		return
	var box: Control = _parts.Stand
	K.clear(box)
	var parts: Array = []
	for i in won.size():
		parts.append_array([["round %d: " % (i + 1), K.MUT], ["%d-%d" % [int(won[i][0]), int(won[i][1])], K.TXT], [" · ", K.MUT]])
	parts.append_array([["this round: damage ", K.MUT], ["%d-%d" % [int(A.dmg), int(B.dmg)], K.TXT], [" · on top ", K.MUT], ["%d-%d" % [int(A.ctrl), int(B.ctrl)], K.TXT]])
	if int(A.downs) + int(B.downs):
		parts.append_array([[" · knockdowns ", K.MUT], ["%d-%d" % [int(A.downs), int(B.downs)], K.TXT]])
	var lead := ["even so far", K.MUT]
	if a != b:
		lead = ["%s it 10-%d" % ["you lead" if a > b else "he leads", 8 if absi(a - b) >= 16 else 9], K.LEAD if a > b else K.WARN]
	parts.append_array([[" · ", K.MUT], lead])
	K.inline(box, parts, 15, Rect2(0, 0, AT.size.x, 24), K.SEMI, HORIZONTAL_ALIGNMENT_CENTER)
	Tip.put(box, "On top: 1 for each turn a man ends on top or holding the clinch, and 1 for each step of Lock he puts on. A knockdown counts 6. Damage and time on top added up decide the round.")


# ---- the hold: six steps to a tap (owner S619: "make clear indication for lock-in in the hud") --------------------------
func _lock_rows(s: Dictionary, v: Dictionary, sc: Dictionary, scr) -> void:
	var down: bool = sc.ground != null
	var rows: Array = []
	if int(v.B.lock) or (down and Says.holds(s.f.A)):
		rows.append("B")
	if int(v.A.lock) or (down and Says.holds(s.f.B) and not Says.holds(s.f.A)):
		rows.append("A")
	var more := int(scr.aim.get("lock", 0))
	if _same(3, [rows, v.A.lock, v.B.lock, more]):
		return
	K.clear(_locks)
	var wide: float = (AT.size.x - 10.0 * (rows.size() - 1)) / maxi(1, rows.size())
	for i in rows.size():
		_lock(s, rows[i], int(v[rows[i]].lock), more if rows[i] == "B" else 0, Rect2(AT.position.x + i * (wide + 10.0), LOCK_Y, wide, LOCK_H), rows.size() > 1)
	for w in ["A", "B"]:
		if rows.has(w):
			_was[w] = int(v[w].lock)
		else:
			_was.erase(w)


func _lock(s: Dictionary, on: String, n: int, more: int, r: Rect2, two: bool) -> void:
	var mine := on == "B"
	var most := int(s.R.lock)
	var hot := n >= most - 2
	var col: Color = K.style_col("bjj") if mine else K.DMG
	var spider: bool = Fight.has(s.f["B" if on == "A" else "A"], "Spider")
	var free := 2 + floori(n / 2.0)
	var row := K.box(_locks, r, K.HOT if hot else K.CARD)
	row.name = "LockMe" if mine else "LockHim"
	K.edge(row, SIDE_LEFT, 6, col)
	Tip.attach(row, lock_says(most, mine, spider, free))
	var title := "YOUR LOCK ON HIM" if mine else "HIS LOCK ON YOU"
	var says := ("he taps" if mine else "you tap") + " at %d" % most
	if n >= most:
		says = "HE TAPS" if mine else "YOU TAP"
	elif hot:
		says = ("%d more and he taps" if mine else "%d more and you tap") % (most - n)
	if n > 0 and n < most:
		says += " · %s free of a hold for %d breath" % ["he pulls" if mine else "you pull", free]
	var pw := 22.0 if two else 40.0
	var tw := K.width(title, 21, K.BIG) + 4.0
	var bw: float = Bar.wide(most, pw, 4.0)
	var nw := K.width(str(n), 29, K.BIG) + K.width(" of %d" % most, 18, K.BIG) + 4.0
	var uw := 0.0 if two else K.width(says, 15) + 14.0
	var x := 6.0 + (r.size.x - 6.0 - tw - bw - nw - uw - 20.0) / 2.0
	K.word(row, title, 21, K.TXT, Rect2(x, 0, tw, LOCK_H), K.BIG)
	x += tw + 10.0
	var bar := Bar.make(row, Rect2(x, 11, bw, 15), most, col, K.TRACK, Vector2(pw, 15), 4.0)
	bar.add = [K.LOCK_LIGHT, K.LOCK_BOX]
	var was: int = _was.get(on, n)
	bar.to(float(was), true)
	bar.to(float(n), now)
	bar.aim = float(mini(most, n + more)) if more > 0 else -1.0
	x += bw + 10.0
	K.inline(row, [[str(n), col if n > 0 else K.MUT], [" of %d" % most, K.MUT, 18]], 29, Rect2(x, 0, nw, LOCK_H))
	if not two:
		K.word(row, says, 15, K.WHY if hot else K.MUT, Rect2(x + nw + 10.0, 1, uw, LOCK_H))
	if now or n == was:
		return
	var tween := row.create_tween()   # it lights when it tightens, fades a moment when it slips
	tween.tween_property(row, "modulate", K.LOCK_LIGHT if n > was else Color(K.WHITE, 0.5), 0.14)
	tween.tween_property(row, "modulate", K.WHITE, 0.3)


## where step i of a Lock stands on the screen (the link that closes flies there)
func lock_at(on: String, i: int) -> Vector2:
	var r := _locks.get_node_or_null("LockMe" if on == "B" else "LockHim") as Control
	if r == null:
		return Vector2(960, LOCK_Y + LOCK_H / 2.0)
	for c in r.get_children():
		if c is Bar:
			return r.position + c.position + Vector2((i + 0.5) * c.size.x / 6.0, c.size.y / 2.0)
	return r.position + r.size / 2.0


static func lock_says(most: int, mine: bool, spider: bool, free: int) -> String:
	if mine:
		return "Your hold on him. Every hold card that lands tightens it; at %d he taps out. He can pull free of a hold card for %d breath: then it does not go up. %s If the men stand up, or the bell rings, it is gone." % [most, free, "Spider: it never slips." if spider else "It slips 1 at the start of each of your turns."]
	return "His hold on you. Every hold card he lands tightens it; at %d you tap out. Pull free for %d breath when he goes for one: then it does not go up. %s Standing up clears it, and costs 1 more for every 2 Lock; the bell clears it too." % [most, free, "Spider: it never slips." if spider else "It slips 1 at the start of each of his turns."]
