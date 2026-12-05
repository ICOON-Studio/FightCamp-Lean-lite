extends Control
## FIGHTNET2 (S597): TITLE > WATCH A FIGHT. Paste a watch link (".../watch4.html?bout=b7") or a bout id, or pick a bout the
## server lists (/api/f4/live: on now + the last finished), and the fight screen opens in watch mode (Fight4Watch). The public
## test site asks once for the tester's email and code (the cookie is kept, the code is not) and once for the test notice.
## User args for the hidden-desktop check: watch=<link> opens that bout at once (shots=<dir> takes three stills and quits).
const Palette := preload("res://scripts/ui/Palette.gd")   # NIGHTRED598: the card fight's colours live in the one palette

const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")
const Net := preload("res://scripts/ui/fight4/Fight4WatchNet.gd")
const Watch := preload("res://scripts/ui/fight4/Fight4Watch.gd")
const SCENE := "res://scenes/fight4/Fight4.tscn"
const W := 1100.0

var net
var col: Control
var link_e: LineEdit
var host_e: LineEdit
var mail_e: LineEdit
var code_e: LineEdit
var list_box: Control
var sign_box: Control
var agree_box: Control
var notice_l: Label
var notice_hash := ""
var msg: Label
var busy := false


## watch=<link> on the command line: straight into the watch screen (true when it opened)
static func from_args(parent: Node) -> bool:
	for a in OS.get_cmdline_user_args():
		if a.begins_with("watch="):
			var p: Dictionary = Net.parse_link(a.substr(6))
			var n := Net.new()
			if str(p.host) != "":
				n.host = str(p.host)
			open_watch(parent, n, str(p.id))
			return true
	return false


static func open_watch(parent: Node, n: Node, id: String) -> Control:
	var scr: Control = load(SCENE).instantiate()
	scr.name = "Fight4Watch"
	scr.add_child(n)
	scr.wm = Watch.new(scr, n, id)
	parent.add_child(scr)
	return scr


func _ready() -> void:
	name = "WatchPick"
	set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	mouse_filter = Control.MOUSE_FILTER_STOP
	var bg := ColorRect.new()
	bg.color = Kit.BG
	bg.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	add_child(bg)
	net = Net.new()
	add_child(net)
	col = Control.new()
	col.size = Vector2(W, 930)
	add_child(col)
	get_viewport().size_changed.connect(_center)
	_center()
	Kit.put(col, "WATCH A FIGHT", 64, Kit.GOLD, Rect2(0, 10, W, 84), HORIZONTAL_ALIGNMENT_LEFT, "slant")
	Kit.put(col, "A bout fought online on the card-fight server, shown here in the fight screen. Nothing you click changes it.", 18, Kit.DIM, Rect2(0, 96, W, 28), HORIZONTAL_ALIGNMENT_LEFT, "semi")
	Kit.put(col, "THE BOUT", 16, Kit.DIM, Rect2(0, 146, 200, 24))
	link_e = _edit(Rect2(0, 172, 840, 52), "paste the watch link, or a bout id like b7")
	link_e.name = "Link"
	link_e.text_submitted.connect(func(_t): open_link())
	_button("WATCH", Rect2(860, 172, 240, 52), open_link, "Open this bout in the fight screen.", Kit.GOLD, Kit.INK).name = "Watch"
	Kit.put(col, "THE SERVER", 16, Kit.DIM, Rect2(0, 240, 200, 24))
	host_e = _edit(Rect2(0, 266, 840, 44), "https://...")
	host_e.name = "Host"
	host_e.text = net.host
	host_e.text_submitted.connect(func(_t): refresh())
	_button("REFRESH", Rect2(860, 266, 240, 44), refresh, "Ask the server for its bouts again.").name = "Refresh"
	list_box = Control.new()
	list_box.name = "Bouts"
	list_box.position = Vector2(0, 334)
	list_box.size = Vector2(W, 420)
	col.add_child(list_box)
	sign_box = _sign_box()
	agree_box = _agree_box()
	msg = Kit.put(col, "", 18, Kit.TXT, Rect2(0, 780, W, 56), HORIZONTAL_ALIGNMENT_LEFT, "semi")
	msg.name = "Message"
	msg.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	_button("BACK", Rect2(0, 852, 220, 60), queue_free, "Back to the title.").name = "Back"
	var t := Timer.new()
	t.wait_time = 5.0
	t.autostart = true
	t.timeout.connect(refresh)
	add_child(t)
	refresh()


func _center() -> void:
	if is_instance_valid(col):
		var vs := get_viewport_rect().size
		col.position = Vector2(maxf(24.0, floorf((vs.x - W) / 2.0)), maxf(8.0, floorf((vs.y - col.size.y) / 2.0)))


func _edit(r: Rect2, hint: String, parent: Control = null) -> LineEdit:
	var e := LineEdit.new()
	e.position = r.position
	e.size = r.size
	e.placeholder_text = hint
	e.add_theme_font_size_override("font_size", 20)
	var sb := StyleBoxFlat.new()
	sb.bg_color = Palette.F4_151A26
	sb.border_color = Kit.LINE
	sb.set_border_width_all(2)
	sb.set_corner_radius_all(6)
	sb.content_margin_left = 14
	e.add_theme_stylebox_override("normal", sb)
	var fo := sb.duplicate()
	fo.border_color = Kit.GOLD
	e.add_theme_stylebox_override("focus", fo)
	(parent if parent != null else col).add_child(e)
	return e


func _button(t: String, r: Rect2, cb: Callable, tip: String, bg: Color = Palette.F4_232B3F, ink: Color = Kit.TXT, parent: Control = null) -> Button:
	var b := Kit.button(t, 20, bg, ink, cb, tip)
	b.position = r.position
	b.size = r.size
	(parent if parent != null else col).add_child(b)
	return b


func _sign_box() -> Control:
	var p := Kit.box(col, Rect2(0, 334, W, 180), Palette.F4_10131A, Kit.GOLD, 12, 2)
	p.name = "SignIn"
	p.visible = false
	Kit.put(p, "SIGN IN TO THE TEST SITE - ONCE", 28, Kit.GOLD, Rect2(24, 18, W - 48, 40), HORIZONTAL_ALIGNMENT_LEFT, "slant")
	Kit.put(p, "Your email and the tester code you were given. The game keeps the site's pass for 30 days, never the code.", 16, Kit.DIM, Rect2(24, 62, W - 48, 26), HORIZONTAL_ALIGNMENT_LEFT, "semi")
	mail_e = _edit(Rect2(24, 104, 520, 50), "your email", p)
	mail_e.name = "Email"
	mail_e.text = net.email
	code_e = _edit(Rect2(560, 104, 300, 50), "tester code", p)
	code_e.name = "Code"
	code_e.secret = true
	code_e.text_submitted.connect(func(_t): sign_in())
	_button("SIGN IN", Rect2(876, 104, 200, 50), sign_in, "Sign in to the test site.", Kit.GOLD, Kit.INK, p).name = "SignInGo"
	return p


func _agree_box() -> Control:
	var p := Kit.box(col, Rect2(0, 334, W, 430), Palette.F4_10131A, Kit.GOLD, 12, 2)
	p.name = "Agree"
	p.visible = false
	Kit.put(p, "THE TEST NOTICE", 28, Kit.GOLD, Rect2(24, 18, W - 48, 40), HORIZONTAL_ALIGNMENT_LEFT, "slant")
	var sc := ScrollContainer.new()
	sc.position = Vector2(24, 64)
	sc.size = Vector2(W - 48, 280)
	p.add_child(sc)
	notice_l = Label.new()
	notice_l.custom_minimum_size = Vector2(W - 70, 0)
	notice_l.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	notice_l.add_theme_font_size_override("font_size", 16)
	sc.add_child(notice_l)
	_button("I AGREE", Rect2(24, 358, 240, 56), agree, "Agree to the notice (the site asks once).", Kit.GOLD, Kit.INK, p).name = "AgreeGo"
	return p


func _say(t: String) -> void:
	if is_instance_valid(msg):
		msg.text = t


func open_link() -> void:
	var p: Dictionary = Net.parse_link(link_e.text)
	if str(p.host) != "":
		host_e.text = str(p.host)
	if str(p.id) == "":
		_say("Paste the watch link (it ends in ?bout=b7) or type the bout id.")
		return
	open_bout(str(p.id))


func open_bout(id: String) -> void:
	net.host = host_e.text.strip_edges().trim_suffix("/")
	net.save()
	var n := Net.new()
	n.host = net.host
	n.cookie = net.cookie
	open_watch(get_parent(), n, id)
	queue_free()


func refresh() -> void:
	if busy or sign_box.visible and code_e.has_focus():
		return
	busy = true
	var asked := host_e.text.strip_edges().trim_suffix("/")
	net.host = asked
	var r: Dictionary = await net.get_json("/api/f4/live")
	busy = false
	if not is_inside_tree():
		return
	if host_e.text.strip_edges().trim_suffix("/") != asked:   # the server field changed while it asked: ask the new one
		refresh()
		return
	var code := int(r.get("code", 0))
	sign_box.visible = code == 401
	agree_box.visible = false
	list_box.visible = code == 200
	if code == 403:
		var n: Dictionary = await net.notice()
		if n.is_empty():
			_say(net.last_error)
			return
		notice_hash = str(n.hash)
		notice_l.text = str(n.text)
		agree_box.visible = true
		list_box.visible = false
		_say("The site asks you to agree to its test notice once.")
		return
	if code == 401:
		_say("This server lets in signed-in testers only: sign in once above.")
		return
	if code != 200:
		_say(net.last_error)
		return
	_say("")
	_fill(r.get("json", {}))


func _fill(j: Dictionary) -> void:
	for c in list_box.get_children():
		c.queue_free()
	var y := 0.0
	for part in [["ON NOW", j.get("running", []), true], ["FINISHED - WATCH AS A REPLAY", j.get("finished", []), false]]:
		Kit.put(list_box, part[0], 16, Kit.DIM, Rect2(0, y, W, 24))
		y += 28
		var rows: Array = part[1]
		if rows.is_empty():
			Kit.put(list_box, "none" if not part[2] else "no bout running - your agent starts one on agent4.html", 16, Kit.TXT, Rect2(0, y, W, 24), HORIZONTAL_ALIGNMENT_LEFT, "semi")
			y += 34
		for b in rows.slice(0, 6 if part[2] else 8):
			if y > 380:
				break
			var nm: Array = b.get("names", ["?", "?"])
			var t := "%s   %s v %s" % [str(b.id), str(nm[0]).to_upper(), str(nm[1]).to_upper()]
			if part[2]:
				t += "   -   round %d, exchange %d" % [int(b.get("round", 1)), int(b.get("exchange", 1))]
			elif typeof(b.get("result")) == TYPE_DICTIONARY:
				t += "   -   %s, %s" % [str(b.result.get("name", "")), str(b.result.get("how", ""))]
			var btn := _button(t, Rect2(0, y, W, 40), open_bout.bind(str(b.id)), "Watch this bout.", Palette.F4_1A2030, Kit.TXT, list_box)
			btn.name = "Bout_" + str(b.id)
			btn.alignment = HORIZONTAL_ALIGNMENT_LEFT
			y += 46


func sign_in() -> void:
	_say("Signing in ...")
	net.host = host_e.text.strip_edges().trim_suffix("/")
	var why: String = await net.sign_in(mail_e.text, code_e.text)
	code_e.text = ""
	_say(why if why != "" else "Signed in.")
	if why == "":
		refresh()


func agree() -> void:
	var why: String = await net.agree(notice_hash)
	_say(why if why != "" else "Thank you - the bouts:")
	if why == "":
		refresh()
