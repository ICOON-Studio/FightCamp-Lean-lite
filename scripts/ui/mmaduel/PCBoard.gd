extends RefCounted
## Puncher's Chance screen (MMAPORT3, S607): web/board.mjs + turnui.mjs cells - the classic two rows, his places on top, yours below
## (3 places since the owner's ruling), each a card face (our painting or an icon, its costs in the corner: gold points, green breath,
## purple momentum), a ? with ATTACK / NO ATTACK, CLICK: READ, the stamp that says what happened, the READ eye, the odds line.

const K := preload("res://scripts/ui/mmaduel/PCKit.gd")
const TX := preload("res://scripts/ui/mmaduel/PCText.gd")
const W := preload("res://scripts/ui/mmaduel/PCWords.gd")
const OP := preload("res://scripts/ui/mmaduel/PCOptions.gd")
const S := preload("res://scripts/rules/mmaduel/MDState.gd")
const O := preload("res://scripts/rules/mmaduel/MDOdds.gd")
const VW := preload("res://scripts/rules/mmaduel/MDView.gd")
const Pics := preload("res://scripts/ui/decks/DeckPics.gd")
const ART_DIR := "res://assets/decks/cards/"
const T4 := preload("res://scripts/ui/mmaduel/PCText4.gd")
const HOLO := preload("res://scripts/ui/mmaduel/PCHolo.gd")
const KDC := preload("res://scripts/ui/mmaduel/PCKdCost.gd")   # COMEBACK2: a place lost to the count is shown shut
const INK := {"LANDED": Color("#e0412f"), "CRIT": Color("#ffd33d"), "BLOCKED": Color("#5b93f0"), "SLIPPED": Color("#3cc4a4"), "MISSED": Color("#a9b4c6")}
static var prev: Dictionary = {}       ## MMAART2 cards in play: the last render's cells (cardfx.mjs boardFx diff)
const STAMP := {"hit": ["#e6e9ee", "#111111"], "crit": ["#ffd33d", "#111111"], "miss": ["#303a4a", "#c3ccd9"], "stop": ["#2a4f8f", "#ffffff"],
	"good": ["#1f7a45", "#ffffff"], "bad": ["#8f2f2a", "#ffffff"], "mid": ["#9a6a1c", "#ffffff"], "ctl": ["#6b3fb3", "#ffffff"],
	"sta": ["#3ecf6e", "#111111"], "set": ["#3b4a64", "#ffffff"]}
## the page's icon faces (board.mjs ICON, 64x64): polylines, closed shapes and curves
const ICON := {
	"MOVE": [[8, 32, 44, 32], [34, 20, 46, 32, 34, 44]], "DISENGAGE": [[32, 50, 32, 14], [20, 26, 32, 14, 44, 26]],
	"STANDUP": [[32, 50, 32, 14], [20, 26, 32, 14, 44, 26]], "RECOVERY": [[32, 12, 32, 52], [12, 32, 52, 32]],
	"ESCAPE": [["q", 14, 44, 24, 22, 40, 16, 50, 16], [40, 8, 50, 16, 42, 26]],
	"SETUP": [["z", 32, 8, 38, 26, 56, 26, 42, 37, 47, 55, 32, 44, 17, 55, 22, 37, 8, 26, 26, 26]],
	"MOMENTUM": [["z", 36, 6, 14, 36, 30, 36, 26, 58, 50, 26, 34, 26]],
	"FEINT": [["q", 10, 40, 18, 20, 30, 20, 36, 32], ["q", 36, 32, 42, 44, 52, 44, 58, 24]],
	"REACTION": [["z", 32, 6, 54, 14, 54, 30, 50, 44, 32, 58, 14, 44, 10, 30, 10, 14]],
	"CAGE": [[14, 10, 14, 54], [50, 10, 50, 54], [14, 22, 50, 22], [14, 42, 50, 42], [24, 32, 50, 32], [40, 24, 50, 32, 40, 40]]}


static func num_line(c: Dictionary, n, zone) -> String:
	if n == null:
		return ""
	if c.kind == "STRIKE":
		return K.bb(W.pct(n.hit), 20, K.TXT) + K.cl(" · dmg ", K.MUT) + K.bb(n.dmg, 20, K.DMG) + (K.cl(" · " + TX.ZONE[zone], K.MUT) if zone != null else "")
	if n.get("chance") != null:
		return K.bb(W.pct(n.chance), 20, K.TXT) + K.cl(" · " + ("sub" if c.kind == "SUB" else str(c.kind).to_lower().replace("_", " ")), K.MUT)
	return K.cl(W.does(c).split(" - ")[0], Color("#c3ccd9"))


## his card's numbers against you at this moment (MDOdds on the live state)
static func his_odds(st: Dictionary, a: int, c: Dictionary, zone) -> String:
	var od = O.odds_for(st, a, c, zone)
	if c.kind == "STRIKE":
		return K.bb(str(od.hit) + "%", 20, K.TXT) + " lands · " + K.bb(maxi(0, c.dmg + S.pmod(st.f[a].s.power)), 20, K.DMG) + " dmg"
	if c.kind == "FEINT":
		return "a fake - his next strike +1 to hit"
	return K.bb(str(od.chance) + "%", 20, K.TXT) + " works" if od != null and typeof(od) == TYPE_DICTIONARY and od.get("chance") != null else ""


## TOURNEY1 (TEST 1.6, web turnui.mjs bandOf): what the ? shows of his hidden card - the engine's public strip rule (MDView)
static func band_of(R: Dictionary, tell, card: Dictionary, zone) -> String:
	var tb = R.get("tellBand", false)
	if tell != "ATTACK" or tb == null or (typeof(tb) == TYPE_BOOL and not tb):
		return ""
	if typeof(tb) == TYPE_STRING and tb == "kind":
		return VW.kind_band(card, R)
	return zone if zone != null and str(zone) != "" else "GRAPPLE"


## web cells(): [his row, your row], each a list of cells covering the strip's places
static func cells(u, s: Dictionary, q) -> Array:
	var H: int = u.human
	var rows: Array = [[], []]
	var C: Dictionary = u.C.cards
	var NS: int = u.R.slots
	var P = s.plan
	if P != null:
		var own: int = 1 if P.pi == H else 0
		var rd: Array = OP.read_options(q.st, q.pi, q.k) if q != null and q.t == "read" else []
		var lst: Array = []
		for x in P.cards:
			var show: bool = P.pi == H or x.revealed
			var card: Dictionary = C[x.id]
			var span: int = mini(x.width, NS - x.start)
			var live: String = his_odds(q.st, P.pi, card, x.zone) if P.pi != H and x.revealed and not x.resolved and q != null and q.st.plan != null else ""
			var line: String
			if P.pi == H:
				line = u.decor.lines.get(x.start, "")
			elif live != "":
				line = live
			elif x.revealed and u.decor.odds.has(x.start):
				line = K.bb(str(u.decor.odds[x.start]) + "%", 20, K.TXT) + (K.cl(" · " + TX.ZONE[x.zone], K.MUT) if x.zone != null else "")
			else:
				line = K.cl(TX.ZONE[x.zone], K.MUT) if x.zone != null and x.revealed else ""
			var c: Dictionary = {"start": x.start, "span": span, "num": x.start + 1, "kind": "card" if show else "q", "card": card if show else null,
				"tell": null if show else x.tell, "band": "" if show else band_of(u.R, x.tell, card, x.zone), "line": line, "stamp": u.decor.stamps.get(x.start), "cur": u.decor.cur == x.start,
				"read": ("him" if P.pi == H else "you") if x.readBy else null}
			if not show and rd.has(x.start) and q != null and q.t == "read":
				c.act = "read:" + str(x.start)
				c.hint = "CLICK: READ"
			lst.append(c)
		rows[own] = lay(lst, NS)
		var ans: Array = []
		for k in u.decor.answers:
			var a: Dictionary = u.decor.answers[k]
			ans.append({"start": int(k), "span": a.get("span", 1), "num": int(k) + 1, "kind": "answer", "card": C[a.id], "stamp": a.get("stamp"), "line": ""})
		rows[1 - own] = lay(ans, NS)
	elif q != null and q.t == "commit":
		var x2: int = 0
		var mine: Array = []
		for i in u.draft.size():
			var d: Dictionary = u.draft[i]
			var cc: Dictionary = O.card_of(q.st, d.iid)
			var span2: int = maxi(1, cc.ap)
			var n: Dictionary = OP.card_numbers(q.st, q.pi, u.draft.slice(0, i), d.iid, d.zone)
			mine.append({"start": x2, "span": span2, "num": x2 + 1, "kind": "card", "card": cc, "line": num_line(cc, n, d.zone), "sta": n.sta,
				"act": "slot:" + str(i), "sel": u.focus == i})
			x2 += span2
		rows[1] = lay(mine, NS)
		var np: int = KDC.places_of(q.st, q.pi)
		for c2 in rows[1]:
			if c2.kind == "empty":
				c2.hint = "KNOCKED DOWN" if c2.num > np else ("CLICK HIM" if c2.num == x2 + 1 else "")
				if c2.num > np:
					c2.shut = true
		rows[0] = lay([], NS)
	else:
		rows = [lay([], NS), lay([], NS)]
	return rows


static func lay(lst: Array, NS: int) -> Array:
	var out: Array = []
	var x: int = 0
	lst.sort_custom(func(a, b): return a.start < b.start)
	for c in lst:
		while x < c.start:
			x += 1
			out.append({"kind": "empty", "num": x, "span": 1, "hint": ""})
		out.append(c)
		x += c.span
	while x < NS:
		x += 1
		out.append({"kind": "empty", "num": x, "span": 1, "hint": ""})
	return out


## the art of a card (cover-cropped like the page's background-size: cover, centre y%) or its icon; gems in the corner
static func art(parent: Control, card: Dictionary, rect: Rect2, sta = null, small: bool = false, cy: float = 0.3) -> Control:
	var host := Control.new()
	host.position = rect.position
	host.size = rect.size
	host.clip_contents = true
	host.mouse_filter = Control.MOUSE_FILTER_IGNORE
	parent.add_child(host)
	var t: Texture2D = painting(str(card.id))
	if t != null:
		var ts: Vector2 = t.get_size()
		var k: float = maxf(rect.size.x / ts.x, rect.size.y / ts.y)
		var reg := rect.size / k
		var at := AtlasTexture.new()
		at.atlas = t
		at.region = Rect2(Vector2((ts.x - reg.x) * 0.5, (ts.y - reg.y) * cy), reg)
		var tr := TextureRect.new()
		tr.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
		tr.stretch_mode = TextureRect.STRETCH_SCALE
		tr.texture = at
		tr.size = rect.size
		tr.mouse_filter = Control.MOUSE_FILTER_IGNORE
		host.add_child(tr)
	else:
		K.box(host, Rect2(Vector2.ZERO, rect.size), Color("#1d2840"))
		var kind: String = card.kind if ICON.has(card.kind) else "SETUP"
		if card.kind == "SPECIAL":
			kind = "SETUP"
		var stroke: Color = K.STA if card.kind == "RECOVERY" else (K.PUR if card.kind == "MOMENTUM" else (K.GUARD if card.kind == "REACTION" else Color("#c9d4e6")))
		var isz: float = 34.0 if small else 54.0
		K.drawn(host, Rect2((rect.size - Vector2(isz, isz)) / 2.0, Vector2(isz, isz)), func(c: Control):
			_icon(c, ICON[kind], isz / 64.0, stroke, card.kind == "REACTION"))
	_gems(host, card, sta, small)
	if not small and rect.size.y >= 90.0:
		holo_badge(host, card, rect.size)
	return host


## MMAART1: the card's painting from our cards_b set (clips.mjs CARD_ART), else the page's light copy (assets/decks/cards), else null
static func painting(id: String) -> Texture2D:
	var b = T4.CARD_ART.get(id)
	if b != null:
		for d in ["res://assets/fight4/cards_b/", "res://assets/ui/mmaduel/cards/"]:
			if ResourceLoader.exists(d + str(b) + ".webp"):
				return load(d + str(b) + ".webp")
	var a = TX.ART.get(id)
	return Pics.tex(ART_DIR + str(a) + ".webp") if a != null else null


## our holo, small in the card's corner: the zone a strike hits lit red, the zone an answer covers lit blue
static func holo_badge(host: Control, card: Dictionary, sz: Vector2) -> void:
	var lit: Dictionary = {}
	if card.kind == "STRIKE":
		for z in card.get("zones", []):
			lit[str(z).to_lower()] = "red"
	elif card.kind == "REACTION":
		var tags: Array = card.get("response_tags", [])
		if str(card.id) in ["basic_cover", "guard"]:
			lit = {"head": "blue", "body": "blue", "legs": "blue"}
		for tg in tags:
			var s: String = str(tg)
			if s.begins_with("HIGH"):
				lit.head = "blue"
			elif s.begins_with("BODY"):
				lit.body = "blue"
			elif s == "LOW_KICK" or s == "TAKEDOWN":
				lit.legs = "blue"
	if lit.is_empty():
		return
	var h := HOLO.new()
	h.position = Vector2(sz.x - 33, sz.y - 62)
	h.size = Vector2(30, 60)
	host.add_child(h)
	h.set_lit(lit)


static func _icon(c: Control, shapes: Array, k: float, col: Color, fill: bool) -> void:
	for sh in shapes:
		var pts := PackedVector2Array()
		var closed: bool = false
		if sh[0] is String and sh[0] == "q":
			var p0 := Vector2(sh[1], sh[2])
			var c1 := Vector2(sh[3], sh[4])
			var c2 := Vector2(sh[5], sh[6])
			var p1 := Vector2(sh[7], sh[8])
			for i in 17:
				var t: float = i / 16.0
				pts.append(((1 - t) * (1 - t) * (1 - t) * p0 + 3 * (1 - t) * (1 - t) * t * c1 + 3 * (1 - t) * t * t * c2 + t * t * t * p1) * k)
		else:
			var start: int = 0
			if sh[0] is String:
				closed = true
				start = 1
			var i2: int = start
			while i2 + 1 < sh.size():
				pts.append(Vector2(sh[i2], sh[i2 + 1]) * k)
				i2 += 2
		if closed:
			if fill:
				c.draw_colored_polygon(pts, Color("#2f3f5e"))
			pts.append(pts[0])
		c.draw_polyline(pts, col, 4.0 * k, true)


static func _gems(host: Control, card: Dictionary, sta, small: bool) -> void:
	var g: Array = []
	if card.kind != "REACTION":
		g.append(["ap", str(card.ap)])
	g.append(["sta", str(sta if sta != null else card.get("sta", 0))])
	if card.get("mom", 0):
		g.append(["mom", str(card.mom)])
	var sz: float = 16.0 if small else 24.0
	var x: float = host.size.x - (2.0 if small else 4.0)
	for i in range(g.size() - 1, -1, -1):
		x -= sz
		var kind: String = g[i][0]
		var txt: String = g[i][1]
		var gr := Rect2(x, 2.0 if small else 4.0, sz, sz)
		K.drawn(host, gr, func(c: Control):
			var r := Rect2(Vector2.ZERO, c.size)
			var ink := Color("#0b1018")
			if kind == "ap":
				c.draw_circle(r.get_center(), sz / 2.0, K.GOLD)
				c.draw_arc(r.get_center(), sz / 2.0 - 1, 0, TAU, 20, ink, 1.5 if small else 2.0)
			elif kind == "sta":
				c.draw_rect(r, K.STA)
				c.draw_rect(r, ink, false, 1.5 if small else 2.0)
			else:
				var m: Vector2 = r.get_center()
				var h: float = sz * 0.6
				var pts := PackedVector2Array([m + Vector2(0, -h), m + Vector2(h, 0), m + Vector2(0, h), m + Vector2(-h, 0)])
				c.draw_colored_polygon(pts, K.PUR))
		K.lab(host, txt, gr.position + Vector2(0, 1), gr.size, "b", 13 if small else 18, Color("#0b1018"), 1)
		x -= 3.0 if small else 3.0


## a slot's card face: art 104 high, the name, the numbers line
static func face(parent: Control, card: Dictionary, w: float, line: String = "", sta = null) -> void:
	art(parent, card, Rect2(0, 0, w, 104), sta, false, 0.3 if w < 300 else 0.35)
	var nm: String = W.nm(card).to_upper()
	K.lab(parent, nm, Vector2(8, 106), Vector2(w - 16, 26), "b", 18 if nm.length() > 13 else 23, K.TXT)
	if line != "":
		K.rt(parent, line, Rect2(8, 132, w - 16, 24), 14, K.MUT, 0, false)


static func _cell(parent: Control, c: Dictionary, x: float, y: float, row: String, u) -> void:
	var w: float = 169.0 if c.span == 1 else 346.0
	var host := Control.new()
	host.position = Vector2(x, y)
	host.size = Vector2(w, 184)
	host.clip_contents = true
	host.mouse_filter = Control.MOUSE_FILTER_PASS
	parent.add_child(host)
	var bg := Color("#101828")
	var edge := Color("#2a3a55")
	var bw: int = 2
	match c.kind:
		"card":
			bg = Color("#172033")
			edge = Color("#3a4a66")
		"answer":
			bg = Color("#172033")
			edge = Color("#5b6f94")
		"q":
			edge = Color("#8f3a35") if c.tell == "ATTACK" else Color("#3a4a66")
	if c.get("cur", false):
		edge = K.GOLD
		bw = 3
	if c.get("sel", false):
		edge = Color.WHITE
		bw = 3
	K.box(host, Rect2(Vector2.ZERO, host.size), bg)
	if c.kind == "q":
		K.drawn(host, Rect2(Vector2.ZERO, host.size), func(d: Control):
			var i: float = -184.0
			while i < 400:
				d.draw_line(Vector2(i, 184), Vector2(i + 184, 0), Color("#172235"), 10.0)
				i += 28.0)
		K.lab(host, "?", Vector2(0, 4), Vector2(w, 104), "b", 96, Color("#c7d2e4"), 1)
		K.lab(host, ("ATTACK" + ((" · " + c.band) if c.get("band", "") != "" else "")) if c.tell == "ATTACK" else "NO ATTACK", Vector2(0, 104), Vector2(w, 30), "b", 24, K.HIM_T if c.tell == "ATTACK" else K.MUT, 1)
		if c.get("hint", "") != "":
			K.box(host, Rect2(0, 160, w, 24), K.GOLD)
			K.lab(host, c.hint, Vector2(0, 160), Vector2(w, 24), "b", 18, Color("#111111"), 1)
	elif c.kind == "card" or c.kind == "answer":
		face(host, c.card, w, c.get("line", ""), c.get("sta"))
	elif c.get("hint", "") != "":
		if c.get("shut", false):   # COMEBACK2: knocked down, this place is shut (red stripes, as the page)
			K.drawn(host, Rect2(Vector2.ZERO, host.size), func(d: Control):
				var j: float = -d.size.y
				while j < d.size.x:
					d.draw_line(Vector2(j, d.size.y), Vector2(j + d.size.y, 0), Color(0.59, 0.12, 0.12, 0.22), 7.0)
					j += 20.0)
		K.lab(host, c.hint, Vector2(0, 76), Vector2(w, 30), "b", 24, Color("#e05a4a") if c.get("shut", false) else Color("#3d5072"), 1)
	if c.kind == "empty":
		K.drawn(host, Rect2(Vector2.ZERO, host.size), func(d: Control):
			var col := Color("#2a3a55")
			for e in [[Vector2(0, 1), Vector2(w, 1)], [Vector2(0, 183), Vector2(w, 183)], [Vector2(1, 0), Vector2(1, 184)], [Vector2(w - 1, 0), Vector2(w - 1, 184)]]:
				d.draw_dashed_line(e[0], e[1], col, 2.0, 6.0))
	else:
		K.box(host, Rect2(Vector2.ZERO, host.size), Color(0, 0, 0, 0), edge, [bw, bw, bw, bw])
	K.box(host, Rect2(0, 0, 22 if c.num < 10 else 30, 24), Color("#0a0f18"))
	K.lab(host, str(c.num), Vector2(0, 0), Vector2(22, 24), "b", 20, K.GOLD, 1)
	if c.get("read") != null:
		K.box(host, Rect2(w - 104, 4, 100, 20), K.GOLD)
		K.lab(host, "HE READ IT" if c.read == "him" else "READ", Vector2(w - 104, 4), Vector2(100, 20), "b", 14, Color("#111111"), 1)
	var stp = c.get("stamp")
	var key: String = row + ":" + str(c.get("start", c.num - 1))
	var was: Dictionary = prev.get(key, {})
	if stp != null and stp.has("w") and (c.kind == "card" or c.kind == "answer"):
		ink(host, str(stp.w), w, c.span == 1, was.get("w", "") != str(stp.w))
	_fx(host, c, was, row, u)
	prev[key] = {"kind": c.kind, "card": str(c.card.id) if c.get("card") != null else "", "cur": c.get("cur", false), "w": str(stp.get("w", "")) if stp != null else ""}
	if stp != null:
		var sc: Array = STAMP.get(stp.get("cls", ""), ["#3b4a64", "#ffffff"])
		var lines: int = maxi(1, ceili(str(stp.txt).length() * 9.5 / (w - 8.0)))
		var hh: float = 5.0 + 21.0 * lines
		K.box(host, Rect2(0, 184 - hh, w, hh), Color(sc[0]))
		K.rt(host, K.bb(stp.txt, 16, Color(sc[1])), Rect2(4, 184 - hh + 2, w - 8, hh), 14, Color(sc[1]), 1, true)
	var tipk: String = ""
	if c.get("card") != null and c.kind != "q":
		tipk = "card:" + str(c.card.id) + ":" + row + ":" + str(c.num - 1)
	elif c.kind == "q":
		tipk = "q:" + str(c.get("tell", ""))
	if c.get("act") != null:
		var b: Control = K.hit(host, Rect2(Vector2.ZERO, host.size), u.act_cb(c.act))
		if tipk != "":
			K.tip(b, u.tip_for(tipk))
	elif tipk != "":
		K.tip(host, u.tip_for(tipk))


## MMAART2 the ink stamp: LANDED / CRIT / BLOCKED / SLIPPED / MISSED pressed on the painting, rotated -9 degrees (stamp_frame.svg)
static func ink(host: Control, word: String, w: float, narrow: bool, fresh: bool) -> void:
	var sz := Vector2(132, 56) if narrow else Vector2(156, 64)
	var c := Control.new()
	c.size = sz
	c.position = Vector2(w / 2.0 - sz.x / 2.0, 104.0 * 0.3)
	c.pivot_offset = sz / 2.0
	c.rotation = deg_to_rad(-9)
	c.mouse_filter = Control.MOUSE_FILTER_IGNORE
	c.modulate.a = 0.93
	host.add_child(c)
	var col: Color = INK.get(word, Color.WHITE)
	var fr := TextureRect.new()
	fr.texture = load("res://assets/ui/mmaduel/fx/stamp_frame.svg")
	fr.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	fr.stretch_mode = TextureRect.STRETCH_SCALE
	fr.size = sz
	fr.modulate = col
	fr.mouse_filter = Control.MOUSE_FILTER_IGNORE
	c.add_child(fr)
	K.lab(c, word, Vector2(0, 3), sz, "b", 33 if narrow else 40, col, 1)
	if fresh:
		c.scale = Vector2(2.3, 2.3)
		c.rotation = deg_to_rad(-16)
		c.modulate.a = 0.0
		var tw: Tween = c.create_tween().set_parallel(true)
		tw.tween_property(c, "scale", Vector2.ONE, 0.32).set_trans(Tween.TRANS_BACK).set_ease(Tween.EASE_OUT)
		tw.tween_property(c, "rotation", deg_to_rad(-9), 0.32)
		tw.tween_property(c, "modulate:a", 0.93, 0.19)


## MMAART2 cards in play (cardfx.mjs): your new card flies in from your panel, his are dealt from his side, a ? that becomes a card
## turns over, the card that resolves lunges forward and its painting grows for a beat. Against the last render; nothing replays.
static func _fx(host: Control, c: Dictionary, was: Dictionary, row: String, u) -> void:
	if u.instant or u.reduced_motion():
		return
	var kind: String = c.kind
	var mine: bool = row == "you"
	var cid: String = str(c.card.id) if c.get("card") != null else ""
	var p0: Vector2 = host.position
	if kind == "card" or kind == "answer":
		if was.get("kind", "") == "q" and was.get("card", "") == "":
			host.pivot_offset = host.size / 2.0
			host.scale.x = 0.0
			host.create_tween().tween_property(host, "scale:x", 1.0, 0.46).set_trans(Tween.TRANS_SINE).set_ease(Tween.EASE_OUT)
		elif was.is_empty() or was.get("kind", "") == "empty" or was.get("card", "") != cid:
			host.position = p0 + (Vector2(-420, 60) if mine else Vector2(560, -60))
			host.scale = Vector2(0.55, 0.55)
			host.modulate.a = 0.3
			var tw: Tween = host.create_tween().set_parallel(true)
			tw.tween_property(host, "position", p0, 0.38).set_trans(Tween.TRANS_CUBIC).set_ease(Tween.EASE_OUT)
			tw.tween_property(host, "scale", Vector2.ONE, 0.38).set_trans(Tween.TRANS_CUBIC).set_ease(Tween.EASE_OUT)
			tw.tween_property(host, "modulate:a", 1.0, 0.25)
	elif kind == "q" and was.get("kind", "") != "q":
		host.position = p0 + Vector2(560, -60)
		host.modulate.a = 0.0
		var t2: Tween = host.create_tween().set_parallel(true)
		t2.tween_property(host, "position", p0, 0.34).set_trans(Tween.TRANS_CUBIC).set_ease(Tween.EASE_OUT)
		t2.tween_property(host, "modulate:a", 1.0, 0.2)
	if c.get("cur", false) and not was.get("cur", false):
		host.pivot_offset = host.size / 2.0
		var t3: Tween = host.create_tween()
		t3.tween_property(host, "position:y", p0.y - 16, 0.17).set_trans(Tween.TRANS_SINE).set_ease(Tween.EASE_OUT)
		t3.parallel().tween_property(host, "scale", Vector2(1.07, 1.07), 0.17)
		t3.tween_property(host, "position:y", p0.y, 0.53).set_trans(Tween.TRANS_SINE).set_ease(Tween.EASE_IN_OUT)
		t3.parallel().tween_property(host, "scale", Vector2.ONE, 0.53)


## the strip piece: two rows (his on top, yours below) with their labels
static func render(holder: Control, rows: Array, labels: Array, u) -> void:
	K.clear(holder)
	for r in 2:
		var y: float = r * 194.0
		var lb := K.box(holder, Rect2(0, y, 64, 184), K.PAN, K.LINE, [1, 1, 1, 1])
		lb.mouse_filter = Control.MOUSE_FILTER_PASS
		var L: Dictionary = labels[r]
		K.lab(holder, L.who, Vector2(0, y + 40), Vector2(64, 30), "b", 26, K.HIM_T if r == 0 else K.YOU_T, 1)
		if L.token != null:   # ANSWER3: [max, left] - one shield an answer this turn, lit while left
			var n: int = int(L.token[0])
			for si in n:
				var on: bool = si < int(L.token[1])
				var sx: float = 21.0 if n == 1 else 6.0 + si * 30.0
				var sh: Control = K.drawn(holder, Rect2(sx, y + 78, 22, 26), func(d: Control):
					d.draw_colored_polygon(PackedVector2Array([Vector2(11, 0), Vector2(22, 5), Vector2(22, 14), Vector2(11, 26), Vector2(0, 14), Vector2(0, 5)]), K.GOLD if on else Color("#4a5870")))
				sh.mouse_filter = Control.MOUSE_FILTER_PASS
				K.tip(sh, u.tip_for("res:ANSWER"))
		var rl := K.lab(holder, str(L.reads) + " READ", Vector2(0, y + 112), Vector2(64, 20), "r", 12, K.MUT, 1)
		rl.mouse_filter = Control.MOUSE_FILTER_PASS
		K.tip(rl, u.tip_for("res:READ"))
		var x: float = 72.0
		for c in rows[r]:
			_cell(holder, c, x, y, "him" if r == 0 else "you", u)
			x += (169.0 if c.span == 1 else 346.0) + 8.0
