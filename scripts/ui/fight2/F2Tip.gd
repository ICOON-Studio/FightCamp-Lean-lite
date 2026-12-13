extends Control
## FIGHT2PORT3B: the new fight's hover panel - our own, never Godot's default tooltip, never over the thing he points at.
## app.mjs tip / hisTip / labels: a card in hand (its names elsewhere, why it is blocked, every label printed on it, "Goes with"),
## a card of his hand, and every mark and button (the page's data-tip).
##   attach(control, words | rows | Callable -> rows, side)   side "" = above it (below when there is no room), "side" = beside it
## F2LAYOUT2: in the fight the words open on the EDGE of the side he points at, never over the men ("left" = always the left edge);
## the log steps aside for them (F2Hud.reading). On the menus and the run's screens as before: above the thing.

const K := preload("res://scripts/ui/fight2/F2Kit.gd")
const Fight := preload("res://scripts/rules/fight2/F2Fight.gd")
const Peek := preload("res://scripts/rules/fight2/F2Peek.gd")
const Why := preload("res://scripts/rules/fight2/F2Why.gd")
const Text := preload("res://scripts/rules/fight2/F2Text.gd")
const W := 330.0
const PAD := Vector2(14, 10)
const GAP := 14.0
const EDGE_W := 420.0
const LEFT := Vector2(20, 206)
const RIGHT := Vector2(1480, 250)
const FOOT := 738.0          # over the Whole log button / this turn's tiles

static var cur = null

var panel: Panel
var rich: RichTextLabel = null
var on: Control = null


static func attach(c: Control, spec: Variant, side: String = "") -> void:
	c.tooltip_text = ""
	c.set_meta("f2tip", spec)
	c.set_meta("f2tip_side", side)
	if c.mouse_filter == Control.MOUSE_FILTER_IGNORE:
		c.mouse_filter = Control.MOUSE_FILTER_PASS
	c.mouse_entered.connect(func() -> void:
		if is_instance_valid(cur):
			cur.show_for(c))
	c.mouse_exited.connect(func() -> void:
		if is_instance_valid(cur) and cur.on == c:
			cur.hide_tip())


## new words on a thing that has its tip already
static func put(c: Control, spec: Variant) -> void:
	if c.has_meta("f2tip"):
		c.set_meta("f2tip", spec)
	else:
		attach(c, spec)


func _init() -> void:
	name = "Tip"
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	size = Vector2(1920, 1080)
	panel = K.box(self, Rect2(0, 0, W, 10), K.PANEL, K.TIP_RIM, 2)
	panel.visible = false


func _enter_tree() -> void:
	cur = self


func _exit_tree() -> void:
	if cur == self:
		cur = null


func _process(_d: float) -> void:
	if panel.visible and (not is_instance_valid(on) or not on.is_visible_in_tree()):
		hide_tip()


func hide_tip() -> void:
	panel.visible = false
	on = null
	var hud := _hud()
	if hud != null:
		hud.reading(Rect2())


func _hud() -> Control:
	var h = get_parent().get("hud") if get_parent() != null else null
	return h if h is Control and (h as Control).visible else null


static func rows_of(c: Control) -> Array:
	var spec: Variant = c.get_meta("f2tip", [])
	if spec is Callable:
		spec = (spec as Callable).call()
	if spec is String:
		return [["t", spec]] if spec != "" else []
	return spec if spec is Array else []


func show_for(c: Control) -> void:
	var rows := rows_of(c)
	if rows.is_empty():
		hide_tip()
		return
	var hud := _hud()
	if hud != null and hud.is_ancestor_of(c):
		_edge(c, rows, hud)
		return
	K.clear(panel)
	rich = K.rich(panel, Rect2(PAD, Vector2(W - 2 * PAD.x, 40)), rows, 16)
	var h := float(rich.get_content_height())
	rich.size.y = h + 2.0
	panel.size = Vector2(W, h + 2 * PAD.y + 2.0)
	panel.position = place(Rect2(c.global_position - global_position, c.size * c.get_global_transform().get_scale()), panel.size, str(c.get_meta("f2tip_side", "")))
	panel.visible = true
	on = c


## in the fight: on the edge of the side he points at (his hand, when it is on show, has the right one), as small as its words need
func _edge(c: Control, rows: Array, hud: Control) -> void:
	var at := LEFT
	if str(c.get_meta("f2tip_side", "")) != "left" and c.global_position.x - global_position.x >= 960.0 and not hud.his_on():
		at = RIGHT
	var h := 0.0
	for px in [16, 15, 14, 13, 12]:
		K.clear(panel)
		rich = K.rich(panel, Rect2(PAD, Vector2(EDGE_W - 2 * PAD.x, 40)), rows, px, 28 if px > 14 else 24)
		h = float(rich.get_content_height())
		if at.y + h + 2 * PAD.y + 2.0 <= FOOT:
			break
	rich.size.y = h + 2.0
	panel.size = Vector2(EDGE_W, h + 2 * PAD.y + 2.0)
	panel.position = at
	panel.visible = true
	on = c
	hud.reading(Rect2(at, panel.size) if at == LEFT else Rect2())


## above the thing; below it when there is no room above; beside it when it fits neither way (or when asked)
static func place(r: Rect2, sz: Vector2, side: String) -> Vector2:
	var x := clampf(r.position.x + minf(0.0, (r.size.x - sz.x) / 2.0), 10.0, 1910.0 - sz.x)
	if side == "" and r.position.y - GAP - sz.y >= 10.0:
		return Vector2(x, r.position.y - GAP - sz.y)
	if side == "" and r.end.y + GAP + sz.y <= 1070.0:
		return Vector2(x, r.end.y + GAP)
	var bx := r.end.x + GAP if r.end.x + GAP + sz.x <= 1910.0 else r.position.x - GAP - sz.x
	return Vector2(bx, clampf(r.position.y - 8.0, 10.0, 1070.0 - sz.y))


# ---- the words ---------------------------------------------------------------------------------------------------------
const PLACES := [["feet", "On the feet"], ["top", "On top"], ["under", "Underneath"]]


static func _cap(t: String) -> String:
	return t.left(1).to_upper() + t.substr(1)


## one of YOUR cards (app.mjs, the hover on #hand .card): `does` = what it would do now, `note` = why not, or what it does against this
static func card_rows(s: Dictionary, card: Dictionary, does: String = "", note: Variant = null) -> Array:
	var t: Dictionary = Text.card(card.id)
	var at: String = Fight.where(s, "A")
	var nm := str(Text.name(card.id, at))
	var rows: Array = [["h", nm + ("+" if card.up else ""), str(t.name) if nm != str(t.name) else ""]]
	if does != "":
		rows.append(["do", does])
	if note != null:
		rows.append(["why", str(note)])
	if Text.says(t, at) != "-":
		rows.append(["p", "Here", Text.says(t, at)])
	for p in PLACES:
		var w := Text.says(t, p[0])
		if p[0] == at or w == "-" or w == Text.says(t, at):
			continue
		var other := str(Text.name(card.id, p[0]))
		rows.append(["p", str(p[1]) + (": " + other if other != nm else ""), w])
	rows.append_array(labels(s, card, t))
	rows.append(["p", "Goes with", str(t.goes)])
	return rows


## every label printed on the card he points at, with what it means (app.mjs labels): the numbers are the ones on the card
static func labels(s: Dictionary, card: Dictionary, t: Dictionary) -> Array:
	var out: Array = []
	if card.up:
		out.append(["lab", "+ stronger", str(t.up)])
	out.append(["lab", str(t.type), str(Text.label(t.type))])
	if s.ground == null and str(t.type) != "Answer" and not str(t.where) in ["-", "any"]:
		out.append(["lab", _cap(str(t.where)), Text.range_says(str(t.where))])
	var p: Dictionary = Peek.peek(s, "A", card) if s.phase == "main" and s.turn == "A" else {}
	var lock := int(p.get("lock", 0))
	var dmg := int(p.get("dmg", 0)) if lock == 0 else 0
	if dmg > 0:
		var small := "sure crit" if p.crit else ("no answer" if p.sure else "")
		if small != "":
			out.append(["lab", _cap(small), str(Text.label(small))])
	var cw: Dictionary = Why.cost_why(s, "A", card)
	if not cw.why.is_empty():
		var bits: PackedStringArray = []
		for k in cw.why:
			bits.append("%s: %d %s" % [_cap(str(k[1])), absi(int(k[0])), "less" if int(k[0]) < 0 else "more"])
		out.append(["lab", "%d breath" % Fight.cost(s, "A", card), "Normally %d. " % int(cw.base) + ". ".join(bits) + "."])
	if lock > 0:
		var mx := int(s.R.lock)
		out.append(["lab", "Lock +%d" % lock, "A hold. If it lands his Lock goes to %d of %d; at %d he taps out. He can pull free for breath: then it does not go up." % [int(p.lockAt), mx, mx]])
	if dmg > 0:
		var dw: Array = Why.dmg_why(s, "A", card)
		if not dw.is_empty():
			var bits: PackedStringArray = []
			for k in dw:
				bits.append("%s%d from %s" % ["+" if int(k[0]) > 0 else "", int(k[0]), str(k[1])])
			out.append(["lab", "%d damage" % dmg, ", ".join(bits) + "."])
	return out


## one of HIS cards (his hand is on show after Read Him): what it does where he is now, then elsewhere
static func his_rows(s: Dictionary, card: Dictionary) -> Array:
	var t: Dictionary = Text.card(card.id)
	var at: String = Fight.where(s, "B")
	var nm := str(Text.name(card.id, at))
	var out: Array = [["h", nm + ("+" if card.up else ""), "%d breath for him now" % Fight.cost(s, "B", card)], ["why", "His card: in its words \"you\" is %s." % str(s.f.B.name)]]
	var order: Array = PLACES.filter(func(p): return p[0] == at) + PLACES.filter(func(p): return p[0] != at)
	var said := {}
	for p in order:
		var w := Text.says(t, p[0])
		if w == "-" or said.has(w):
			continue
		said[w] = true
		var other := str(Text.name(card.id, p[0]))
		out.append(["p", str(p[1]) + (", where he is now" if p[0] == at else "") + (": " + other if other != nm else ""), w])
	if said.is_empty():
		out.append(["t", "Nothing where he is now."])
	if card.up:
		out.append(["lab", "+ stronger", str(t.up)])
	out.append(["lab", str(t.type), str(Text.label_his(t.type))])
	if not str(t.where) in ["-", "any"] and str(t.type) != "Answer":
		out.append(["lab", _cap(str(t.where)), Text.range_says(str(t.where)).replace("Step in or back to change it.", "").strip_edges()])
	return out
