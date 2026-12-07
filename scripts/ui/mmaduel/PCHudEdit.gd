extends Control
## Puncher's Chance screen (MMAPORT3, S607): web/hudedit.mjs in the game - EDIT HUD (the button bottom right, or E) puts a box on each
## of the nine pieces: drag to move, the 8 handles resize, the wheel or + / - scales its contents, H hides / shows, arrows nudge
## (Shift 10), snap to 4 px (Alt = free), RESET THIS / RESET ALL, COPY (the JSON on the clipboard), DONE. Every change is saved at
## once to user://hud_layout.json (PCLayout). The owner's ask (S607): "make our hud editable so i can drag,move,rezise things".

const K := preload("res://scripts/ui/mmaduel/PCKit.gd")
const TX := preload("res://scripts/ui/mmaduel/PCText.gd")
const LY := preload("res://scripts/ui/mmaduel/PCLayout.gd")
const HANDLES := ["n", "s", "e", "w", "ne", "nw", "se", "sw"]

var host                    # the screen (PunchersChance.gd): host.layout, host.v15, host.relayout()
var sel := ""
var snap_on := true
var note := ""
var drag = null             # {id, h, start (mouse), o (piece copy)}
var confirm_all := false
var save_path := LY.USER
var bar: Control


func open(h) -> void:
	host = h
	position = Vector2.ZERO
	size = Vector2(1920, 1080)
	mouse_filter = Control.MOUSE_FILTER_STOP
	focus_mode = Control.FOCUS_ALL
	redraw()


func _piece(id: String) -> Dictionary:
	if not host.layout.pieces.has(id):
		var r: Rect2 = LY.rect_of(host.layout, id, host.v15)
		host.layout.pieces[id] = {"x": r.position.x, "y": r.position.y, "w": r.size.x, "h": r.size.y, "s": 1.0, "hidden": false}
	return host.layout.pieces[id]


func _box(id: String) -> Rect2:
	var p = host.layout.pieces.get(id)
	var r: Rect2 = LY.rect_of(host.layout, id, host.v15)
	var s: float = float(p.s) if p != null else 1.0
	return Rect2(r.position, r.size * s)


func redraw() -> void:
	K.clear(self)
	K.box(self, Rect2(0, 0, 1920, 1080), Color(0.02, 0.03, 0.05, 0.25))
	for pc in TX.PIECES:
		var id: String = pc[0]
		var r: Rect2 = _box(id)
		var p = host.layout.pieces.get(id)
		var hid: bool = p != null and p.hidden
		var is_sel: bool = id == sel
		var col: Color = K.GOLD if is_sel else (K.PUR if p != null else Color("#6f86ad"))
		var bx: Control = K.drawn(self, r, func(c: Control):
			c.draw_rect(Rect2(Vector2.ZERO, c.size), Color(1, 0.78, 0.24, 0.08) if is_sel else Color(0.24, 0.39, 0.67, 0.08))
			var e: Array = [[Vector2(0, 1), Vector2(c.size.x, 1)], [Vector2(0, c.size.y - 1), Vector2(c.size.x, c.size.y - 1)],
				[Vector2(1, 0), Vector2(1, c.size.y)], [Vector2(c.size.x - 1, 0), Vector2(c.size.x - 1, c.size.y)]]
			for seg in e:
				if is_sel:
					c.draw_line(seg[0], seg[1], col, 2.0)
				else:
					c.draw_dashed_line(seg[0], seg[1], col, 2.0, 3.0 if hid else 8.0)
			for hd in HANDLES:
				var hp: Vector2 = _handle_pos(hd, c.size)
				c.draw_rect(Rect2(hp - Vector2(7, 7), Vector2(14, 14)), Color("#0a0f18"))
				c.draw_rect(Rect2(hp - Vector2(7, 7), Vector2(14, 14)), col, false, 2.0))
		bx.name = "box_" + id
		if hid:
			bx.modulate.a = 0.55
		var tag: String = str(pc[1]) + (" (HIDDEN)" if hid else "")
		K.box(self, Rect2(r.position, Vector2(tag.length() * 9 + 16, 22)), col)
		K.lab(self, tag, r.position, Vector2(tag.length() * 9 + 16, 22), "b", 16, Color("#0a0f18"), 1)
		if is_sel:
			var lr: Rect2 = LY.rect_of(host.layout, id, host.v15)
			var info: String = "%d, %d · %d x %d" % [lr.position.x, lr.position.y, lr.size.x, lr.size.y] + (" · %d%%" % roundi(float(p.s) * 100) if p != null and float(p.s) != 1.0 else "")
			K.box(self, Rect2(r.end - Vector2(info.length() * 7 + 12, 20), Vector2(info.length() * 7 + 12, 20)), Color("#0a0f18"))
			K.lab(self, info, r.end - Vector2(info.length() * 7 + 12, 20), Vector2(info.length() * 7 + 12, 20), "r", 13, K.GOLD, 1)
	_bar()


static func _handle_pos(h: String, sz: Vector2) -> Vector2:
	var x: float = sz.x / 2.0
	var y: float = sz.y / 2.0
	if h.contains("w"):
		x = 0.0
	if h.contains("e"):
		x = sz.x
	if h.contains("n"):
		y = 0.0
	if h.contains("s"):
		y = sz.y
	return Vector2(x, y)


func _bar() -> void:
	var pname: String = ""
	for pc in TX.PIECES:
		if pc[0] == sel:
			pname = pc[1]
	var items: Array = []
	if sel != "":
		var hidden: bool = host.layout.pieces.has(sel) and host.layout.pieces[sel].hidden
		items.append(["SHOW" if hidden else "HIDE", "hide"])
		items.append(["RESET THIS", "one"])
	items.append(["SNAP " + ("ON" if snap_on else "OFF"), "snap"])
	items.append(["SURE? RESET ALL" if confirm_all else "RESET ALL", "all"])
	items.append(["COPY", "copy"])
	items.append(["DONE", "done"])
	var info: String = ("[b]" + pname + "[/b] · drag to move · edges to resize · wheel to scale · arrows nudge") if sel != "" else "click a box to pick it · drag to move · edges and corners resize"
	var w: float = 130.0 + info.length() * 6.8 + 0.0
	for it in items:
		w += it[0].length() * 9 + 28
	w += 80
	var low: bool = sel != "" and _box(sel).position.y < 200
	bar = Control.new()
	bar.position = Vector2((1920 - w) / 2.0, 1080 - 30 - 44 if low else 4)
	bar.size = Vector2(w, 44)
	add_child(bar)
	K.box(bar, Rect2(Vector2.ZERO, bar.size), Color("#0a0f18"), K.GOLD, [2, 2, 2, 2])
	K.lab(bar, "EDIT HUD", Vector2(10, 0), Vector2(110, 44), "b", 22, K.GOLD)
	var r := K.rt(bar, info.replace("[b]", "[color=#ffffff]").replace("[/b]", "[/color]"), Rect2(118, 12, info.length() * 6.8, 24), 15, K.MUT, 0, false)
	r.name = "info"
	var x: float = 124.0 + info.length() * 6.8
	for it in items:
		var bw: float = it[0].length() * 9 + 20
		var kind: String = "go" if it[1] == "done" else ("ghost on" if it[1] == "snap" and snap_on else "ghost")
		var b: Button = K.btn(bar, it[0], Rect2(x, 8, bw, 28), kind, _act.bind(it[1]), 16)
		b.name = "b_" + it[1]
		x += bw + 8
	K.lab(bar, note, Vector2(x, 0), Vector2(80, 44), "r", 14, Color("#7fd18b"))


func _act(a: String) -> void:
	if a != "all":
		confirm_all = false
	match a:
		"done":
			host.edit_hud(false)
			return
		"snap":
			snap_on = not snap_on
		"all":
			if confirm_all:
				reset_all()
				confirm_all = false
			else:
				confirm_all = true
		"one":
			reset_one(sel)
		"hide":
			if sel != "":
				var p: Dictionary = _piece(sel)
				p.hidden = not p.hidden
				_changed()
		"copy":
			DisplayServer.clipboard_set(JSON.stringify(host.layout, " "))
			note = "COPIED"
	redraw()


func reset_one(id: String) -> void:
	if id != "":
		host.layout.pieces.erase(id)
		_changed()


func reset_all() -> void:
	host.layout.pieces = {}
	_changed()


func _changed() -> void:
	note = "SAVED" if LY.save(host.layout, save_path) else "NOT SAVED"
	host.relayout()


func scale_by(id: String, f: float) -> void:
	var p: Dictionary = _piece(id)
	p.s = clampf(round(float(p.s) * f * 100.0) / 100.0, 0.4, 2.5)
	_changed()
	redraw()


func _gui_input(e: InputEvent) -> void:
	if e is InputEventMouseButton:
		if e.button_index == MOUSE_BUTTON_WHEEL_UP or e.button_index == MOUSE_BUTTON_WHEEL_DOWN:
			if e.pressed:
				var id0: String = _hit(e.position)[0]
				if id0 != "":
					sel = id0
					scale_by(id0, 1.05 if e.button_index == MOUSE_BUTTON_WHEEL_UP else 1.0 / 1.05)
			accept_event()
			return
		if e.button_index != MOUSE_BUTTON_LEFT:
			return
		if e.pressed:
			grab_focus()
			var hit: Array = _hit(e.position)
			sel = hit[0]
			if sel != "":
				drag = {"id": sel, "h": hit[1], "start": e.position, "o": _piece(sel).duplicate()}
			redraw()
		elif drag != null:
			drag = null
			_changed()
			redraw()
		accept_event()
	elif e is InputEventMouseMotion and drag != null:
		_move(e.position, e.alt_pressed)
		accept_event()


## [piece id, handle] under the mouse (the selected piece first, then the top-most)
func _hit(m: Vector2) -> Array:
	var ids: Array = []
	if sel != "":
		ids.append(sel)
	for i in range(TX.PIECES.size() - 1, -1, -1):
		if not ids.has(TX.PIECES[i][0]):
			ids.append(TX.PIECES[i][0])
	for id in ids:
		var r: Rect2 = _box(id)
		for hd in HANDLES:
			if Rect2(r.position + _handle_pos(hd, r.size) - Vector2(9, 9), Vector2(18, 18)).has_point(m):
				return [id, hd]
		if r.has_point(m):
			return [id, ""]
	return ["", ""]


func _move(m: Vector2, free: bool) -> void:
	var p: Dictionary = host.layout.pieces[drag.id]
	var o: Dictionary = drag.o
	var d: Vector2 = m - drag.start
	var s: float = float(o.s)
	var h: String = drag.h
	if h == "":
		p.x = LY.snap(o.x + d.x, free, snap_on)
		p.y = LY.snap(o.y + d.y, free, snap_on)
	else:
		if h.contains("e"):
			p.w = maxf(LY.MIN, LY.snap(o.w + d.x / s, free, snap_on))
		if h.contains("s"):
			p.h = maxf(LY.MIN, LY.snap(o.h + d.y / s, free, snap_on))
		if h.contains("w"):
			var w: float = maxf(LY.MIN, LY.snap(o.w - d.x / s, free, snap_on))
			p.x = o.x + (o.w - w) * s
			p.w = w
		if h.contains("n"):
			var hh: float = maxf(LY.MIN, LY.snap(o.h - d.y / s, free, snap_on))
			p.y = o.y + (o.h - hh) * s
			p.h = hh
	p.x = clampf(p.x, -p.w * s + LY.MIN, 1920 - LY.MIN)
	p.y = clampf(p.y, -p.h * s + LY.MIN, 1080 - LY.MIN)
	host.relayout()
	redraw()


## keys (the screen sends them while the editor is open): Esc, arrows, + / -, H, Delete
func key(e: InputEventKey) -> bool:
	if e.keycode == KEY_ESCAPE:
		if sel != "":
			sel = ""
			redraw()
		else:
			host.edit_hud(false)
		return true
	if sel == "":
		return false
	var p: Dictionary = _piece(sel)
	var n: float = 10.0 if e.shift_pressed else 1.0
	var mv: Dictionary = {KEY_LEFT: Vector2(-n, 0), KEY_RIGHT: Vector2(n, 0), KEY_UP: Vector2(0, -n), KEY_DOWN: Vector2(0, n)}
	if mv.has(e.keycode):
		p.x += mv[e.keycode].x
		p.y += mv[e.keycode].y
		_changed()
		redraw()
		return true
	if e.keycode == KEY_PLUS or e.keycode == KEY_EQUAL or e.keycode == KEY_KP_ADD:
		scale_by(sel, 1.05)
		return true
	if e.keycode == KEY_MINUS or e.keycode == KEY_KP_SUBTRACT:
		scale_by(sel, 1.0 / 1.05)
		return true
	if e.keycode == KEY_H:
		p.hidden = not p.hidden
		_changed()
		redraw()
		return true
	if e.keycode == KEY_DELETE or e.keycode == KEY_BACKSPACE:
		reset_one(sel)
		redraw()
		return true
	return false
