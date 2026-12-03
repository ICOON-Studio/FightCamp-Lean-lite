extends RefCounted
## HUDC1 (S597, look C - the C mock's frame b "after the exchange"): while an exchange plays, and after it, the hand gives way
## to the exchange as a row of picture tiles, one a beat: who threw it and the beat number on a strip in his colour, the
## painting, what it was, the result big (LANDS -12 HEAD / BLOCKED / MISSES), the roll small, the other man's answer as one
## line. The beat playing now has the yellow NOW frame. Data: Fight4Beats.lanes (the same cells the old beat row drew).
## The big slanted line and the big yellow button beside it are Fight4Bottom's (state "continue").

const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")

const TILE_W := 300.0   # HUDC2 (critic 1 item 12): the row fills its band - a short exchange gets wider tiles
const GAP := 8.0
const HEAD_H := 24.0
const PIC_H := 104.0


## the tiles into parent (a full-stage layer); r = Kit.TILE_R
static func draw(parent: Control, data: Dictionary, title: String, sub: String, him: String) -> void:
	var r: Rect2 = Kit.TILE_R
	var cols: Array = data.get("cols", [])
	var head := "THE EXCHANGE" if title != "LAST EXCHANGE" or sub == "" else "LAST EXCHANGE"
	Kit.put(parent, (head + ("  -  " + sub if sub != "" else "")).to_upper(), 14, Kit.DIM, Rect2(r.position, Vector2(r.size.x, 22)), HORIZONTAL_ALIGNMENT_LEFT, "slant")
	if cols.is_empty():
		return
	var n := cols.size()
	var w := minf(TILE_W, (r.size.x - GAP * (n - 1)) / n)
	var h := r.size.y - 28.0
	for i in n:
		var c: Dictionary = cols[i]
		var main := _main(c)
		if main.is_empty():
			continue
		var other: Dictionary = _first(c["he" if main.side == "me" else "me"])
		_tile(parent, Rect2(r.position.x + i * (w + GAP), r.position.y + 28.0, w, h), i + 1, main.cell, main.side, other, him)


## the beat's main cell: the man who did something (a punch, a feint, a step), else the first cell there is
static func _main(c: Dictionary) -> Dictionary:
	for side in ["me", "he"]:
		for x in c.get(side, []):
			var cls := str(x.cls)
			if not cls.contains(" df") and not cls.contains("none"):
				return {"cell": x, "side": side}
	for side in ["me", "he"]:
		var f := _first(c.get(side, []))
		if not f.is_empty():
			return {"cell": f, "side": side}
	return {}


static func _first(list: Array) -> Dictionary:
	for x in list:
		if not str(x.cls).contains("none"):
			return x
	return {}


static func _tile(parent: Control, r: Rect2, n: int, c: Dictionary, side: String, other: Dictionary, him: String) -> void:
	var cls := str(c.cls)
	var on := cls.contains(" on")
	var crit := cls.contains(" crit")
	var col: Color = Kit.ME if side == "me" else Kit.HIM
	var t := Kit.box(parent, r, Kit.SLAB, Kit.GOLD if (on or crit) else Color(1, 1, 1, 0.10), 4, 3 if (on or crit) else 1)
	t.name = "Tile%d" % n
	t.clip_contents = true
	t.mouse_filter = Control.MOUSE_FILTER_PASS
	Kit.help(t, str(c.tip), "up")
	if cls.contains(" gh"):
		t.modulate = Color(1, 1, 1, 0.55)
	var strip := Kit.slab(t, Rect2(-8, 0, r.size.x * 0.62, HEAD_H), Kit.PUR if cls.contains(" fe") else col)
	Kit.put(strip, "%s - %d" % [preload("res://scripts/ui/fight4/Fight4Watch.gd").side_word(side, him), n], 14, Color.WHITE, Rect2(16, 0, r.size.x * 0.6 - 16, HEAD_H), HORIZONTAL_ALIGNMENT_LEFT, "slant")
	if on:
		var now := Kit.slab(t, Rect2(r.size.x - 62, 2, 56, 20), Kit.GOLD)
		Kit.put(now, "NOW", 14, Kit.INK, Rect2(0, 0, 56, 20), HORIZONTAL_ALIGNMENT_CENTER, "slant")
	var tex: Texture2D = Kit.tex(str(c.art))
	if tex:
		var pic := Kit.picture(t, Rect2(3, HEAD_H + 2, r.size.x - 6, PIC_H), tex, side == "he")
		pic.get_parent().name = "Pic"
	var y := HEAD_H + PIC_H + 4.0
	var flag := str(c.flag)
	var name := str(c.title)
	Kit.put(t, name, 24, Kit.TXT, Rect2(10, y, r.size.x - 20, 24), HORIZONTAL_ALIGNMENT_LEFT, "arcade")
	y += 24.0
	var stamp := str(c.stamp)
	if stamp == "" and flag != "" and flag != "LEADS" and flag != "THEN":
		stamp = flag
	var sc := Kit.TXT
	if cls.contains("good"):
		sc = Kit.GRN
	elif cls.contains("bad"):
		sc = Kit.RED
	elif cls.contains(" fe"):
		sc = Kit.PUR
	if crit:
		sc = Kit.GOLD
	Kit.put(t, stamp if stamp != "" else str(c.kind), 30, sc, Rect2(10, y, r.size.x - 20, 28), HORIZONTAL_ALIGNMENT_LEFT, "arcade")
	y += 28.0
	var sub := str(c.sub) if str(c.sub) != "" else str(c.kind)
	if stamp != "" and sub != "":
		Kit.put(t, sub, 14, Kit.DIM, Rect2(10, y, r.size.x - 20, 20), HORIZONTAL_ALIGNMENT_LEFT, "semi")
		y += 20.0
	if not other.is_empty():
		var oc := str(other.cls)
		var w := (str(other.title) + " " + str(other.stamp)).strip_edges()
		Kit.put(t, "> " + w, 14, Kit.GRN if oc.contains("good") else (Kit.RED if oc.contains("bad") else Kit.DIM), Rect2(10, y, r.size.x - 20, 20), HORIZONTAL_ALIGNMENT_LEFT, "slant")
