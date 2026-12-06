extends RefCounted
## RESOLVE4B (S601): the two read-outs the RESOLVE3 critic's list left unbuilt (docs/resolve3/critic_review.md, items 2 and 7),
## split out of Fight4Hud (the 500-line rule). The page's twins: judgeBoxes / picksPanel in proto/twohands/fight4_hud.js.
##  - THE LIVE ROUND COUNT (item 2): the judge keeps his own count of the round (the rules' roundDealt, F4Core.say puts it on
##    every log line as v.rd) - light 1, medium 2, heavy 3, a crit one more. The boxes beside R1 show THAT count while the round
##    is fought and the judges' CARD (v.score) at the bell; the caption under the hex says which one you are reading, from the one
##    words table (Fight4Verdict.VW). A number that moves pops and a "+n" rises - never a silent jump.
##  - HIS ANSWERS AS COUNTS (item 7): one small painting a kind and how often he picked it, the one he uses most ringed in gold;
##    the % and the rest of the read live in our own hover panel (Fight4Panels._picks), never on the row.
const Palette := preload("res://scripts/ui/Palette.gd")   # NIGHTRED598: the card fight's colours live in the one palette

const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")
const D := preload("res://scripts/rules/fight4/F4Data.gd")
const V := preload("res://scripts/ui/fight4/Fight4Verdict.gd")

const BOX := Vector2(60, 60)       # a score box (HUDC1's: x 772 / 1088, y 42)
const BOX_Y := 42.0
const BOX_X := [772.0, 1088.0]
const ICON := Vector2(34, 46)      # an answer's painting in the row (the history's small cards are 44 x 60)
const ANS_ART := {"block:head": "blockhigh", "block:body": "blocklow", "slip": "slip", "roll": "roll", "back": "back",
	"clinch": "clinch", "none": "takeit"}   # "Trade" has no card of its own: its count stands on its own


## which number the boxes are: the round's count, or the judges' card at the bell (the one words table)
static func cap_word(bell: bool) -> String:
	return str(V.VW.the_card if bell else V.VW.round_so_far)


## the two boxes beside R1 (hud holds round_num / round_state / _box_shown / count_flash / box_tw / round_cap)
static func boxes(hud, layer: Control, G: Dictionary, v: Dictionary) -> void:
	var bell: bool = int(v.get("bell", 0)) == 1
	var rd: Array = v.get("rd", [0, 0])
	var sc: Array = v.get("score", [0, 0])
	for k in [0, 1]:
		var bx := Kit.box(layer, Rect2(BOX_X[k], BOX_Y, BOX.x, BOX.y), Palette.F4_RGBA_2_3_5_94, Kit.CLEAR, 2)
		bx.name = "RoundBox%d" % k
		bx.mouse_filter = Control.MOUSE_FILTER_PASS
		var now: int = int(sc[k]) if bell else int(rd[k])
		hud.round_num[k] = Kit.put(bx, D.num(now), 40, Kit.TXT, Rect2(0, 0, BOX.x, BOX.y), HORIZONTAL_ALIGNMENT_CENTER, "slant")
		hud.round_num[k].name = "RoundNum%d" % k
		hud.round_state[k] = "score" if bell else "rd"
		var step: int = now - int(hud._box_shown[k])
		if int(hud._box_shown[k]) >= 0 and step != 0:
			pop(hud, k, step, bx)
		hud._box_shown[k] = now
		var word: String = "the judges' card" if bell else "the judge's count of this round"
		Kit.help(bx, "# The judges - %s\nA ROUND|10 to its winner\nTHE BOX SHOWS|%s|gold\nCOUNTED|a clean punch by its weight: light 1, medium 2, heavy 3, a crit one more\nTHIS ROUND SO FAR|\n  you|%s\n  %s|%s" % ["you" if k == 0 else str(G.f[1].n), word, D.num(rd[0]), G.f[1].n, D.num(rd[1])], "down")


## the number moved: it pops, and how much it moved rises on the box in the man's colour (the tween the test reads)
static func pop(hud, k: int, step: int, bx: Control) -> void:
	var l: Label = hud.round_num[k]
	l.pivot_offset = l.size / 2.0
	l.scale = Vector2(1.45, 1.45)
	var tw: Tween = l.create_tween()
	tw.tween_property(l, "scale", Vector2.ONE, 0.24).set_trans(Tween.TRANS_BACK).set_ease(Tween.EASE_OUT)
	hud.box_tw[k] = tw
	if step <= 0:
		return
	for old in hud.count_flash.get_children():   # one "+n" a side at a time: the last one is gone before the new one lands
		if str(old.name) == "Delta%d" % k:
			old.queue_free()
			hud.count_flash.remove_child(old)
	var d := Kit.label("+%d" % step, 24, Kit.ME if k == 0 else Kit.HIM, "arcade")
	d.name = "Delta%d" % k
	d.position = Vector2(bx.position.x + 2.0, bx.position.y + BOX.y + 2.0)
	hud.count_flash.add_child(d)
	var t2 := d.create_tween()
	t2.tween_property(d, "position:y", d.position.y - 24.0, 0.7).set_trans(Tween.TRANS_CUBIC).set_ease(Tween.EASE_OUT)
	t2.parallel().tween_property(d, "modulate:a", 0.0, 0.7)
	t2.tween_callback(d.queue_free)


## HIS ANSWERS AS COUNTS (item 7): one painting a kind, how often he picked it beside it, the one he uses most ringed in gold; the
## row is laid from the panel's right end leftwards. Returns its height (0 when he has answered nothing yet).
static func answers(parent: Control, h: Dictionary, y: float) -> float:
	var keys: Array = h.keys().filter(func(k): return int(h[k]) > 0)
	if keys.is_empty():
		return 0.0
	keys.sort_custom(func(a, b): return int(h[a]) > int(h[b]))
	var items: Array = []
	var w := 0.0
	for key in keys:
		var k := str(key)
		var art: String = str(ANS_ART.get(k, ""))
		var t: Texture2D = preload("res://scripts/ui/fight4/Fight4ResolveKit.gd").tex(art) if art != "" else null
		var word: String = k.split(":")[0].to_upper()   # a kind with no card of its own (Trade) stands on its own word
		var iw: float = ICON.x if t != null else maxf(24.0, Kit.font_of("bold").get_string_size(word, HORIZONTAL_ALIGNMENT_LEFT, -1, 14).x + 8.0)
		var cw: float = maxf(20.0, Kit.font_of("arcade").get_string_size("%d" % int(h[k]), HORIZONTAL_ALIGNMENT_LEFT, -1, 26).x + 8.0)
		items.append({"t": t, "w": iw, "word": word, "n": int(h[k]), "art": iw if t != null else iw + 4.0, "room": iw + cw + 12.0})
		w += iw + cw + 12.0
	var x: float = parent.size.x - w
	for i in items.size():
		var it: Dictionary = items[i]
		var row := Control.new()
		row.name = "Ans"
		row.size = Vector2(float(it.room) - 12.0, ICON.y)
		row.position = Vector2(x, y)
		row.mouse_filter = Control.MOUSE_FILTER_IGNORE   # the panel's own hover says the % (never a built-in tooltip)
		parent.add_child(row)
		var iw: float = float(it.art)
		if it.t != null:
			var tr := TextureRect.new()
			tr.name = "Art"
			tr.texture = it.t
			tr.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
			tr.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_COVERED
			tr.position = Vector2.ZERO
			tr.size = ICON
			tr.mouse_filter = Control.MOUSE_FILTER_IGNORE
			row.add_child(tr)
		var pad: float = 3.0 if i == 0 else 2.0
		var rim := Kit.box(row, Rect2(-pad, -pad, float(it.w) + 2.0 * pad, ICON.y + 2.0 * pad),
			Color(0, 0, 0, 0), Kit.GOLD if i == 0 else Palette.F4_HOLO_BADGE, 3 if i == 0 else 2)
		rim.name = "Most" if i == 0 else "Rim"
		if it.t == null:
			Kit.put(row, str(it.word), 14, Palette.F4_WHITE, Rect2(0, 14.0, float(it.w), 18.0), HORIZONTAL_ALIGNMENT_CENTER)
		Kit.put(row, "%d" % int(it.n), 26, Kit.TXT, Rect2(iw, 8.0, 40.0, 30.0), HORIZONTAL_ALIGNMENT_LEFT, "arcade")
		x += float(it.room)
	return ICON.y + 6.0
