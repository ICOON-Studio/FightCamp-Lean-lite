extends SceneTree
## DECKS1 (S597): the DECKS screen (TITLE > DECKS, scripts/ui/decks). Every deck has its panel with its painting loaded, a fan of
## three painted cards (karate: three backs), the status and PLAY; no panel is cut by the window (BOUNDS at 1920x1080 and his
## 1920x945); PLAY is open only on a ready deck and opens the fight; the fan opens BROWSE with every card of the deck, each card
## painted or honestly blank; the boxing deck's count matches the rules (F4Data); no built-in tooltip anywhere.
## DECKS3/4: the fan sits small (<= 24% of the width) in the corner each painting leaves empty and covers no man (DecksData
## fan_at / men); each painting has the box's own shape, so the crop shown is the one the men boxes describe.
## DECKS5: a fan card is art only with the green stamina dot (one label at most).
## Prints DECKS_SCREEN failures=N and quits 1 on a failure.
##   Godot --headless --audio-driver Dummy --path . --script res://tests/decks_screen_test.gd

const Screen := preload("res://scripts/ui/decks/DecksScreen.gd")
const Data := preload("res://scripts/ui/decks/DecksData.gd")
const D := preload("res://scripts/rules/fight4/F4Data.gd")

var failures := 0


func _fail(msg: String) -> void:
	failures += 1
	print("FAIL ", msg)


func _initialize() -> void:
	for win in [Vector2i(1920, 1080), Vector2i(1920, 945)]:
		root.size = win
		var scr := Screen.new()
		root.add_child(scr)
		await process_frame
		await process_frame
		_panels(scr, win)
		if win.y == 1080:
			await _browse(scr)
			_tooltips(scr)
			await _play(scr)
		if is_instance_valid(scr):
			scr.queue_free()
		await process_frame
	_counts()
	print("DECKS_SCREEN failures=%d" % failures)
	quit(1 if failures else 0)


func _panels(scr: Control, win: Vector2i) -> void:
	var view: Rect2 = scr.get_viewport_rect()   # the window as the game sees it (his 1920x945 stretches to ~2194x1080)
	var decks: Array = Data.DATA.decks
	if scr.panels.size() != decks.size():
		_fail("%d panels for %d decks" % [scr.panels.size(), decks.size()])
	for p in scr.panels:
		var id := str(p.get_meta("deck_id"))
		var r: Rect2 = p.get_global_rect()
		var inside := view.encloses(r.grow(-0.5))
		print("BOUNDS %dx%d (view %s) %s %s %s" % [win.x, win.y, view.size, id, r, "ok" if inside else "CUT"])
		if not inside:
			_fail("panel %s cut by the %dx%d window: %s" % [id, win.x, win.y, r])
		var pic: TextureRect = p.find_child("Painting", true, false)
		if pic == null or pic.texture == null:
			_fail("panel %s has no painting" % id)
		var fan: Control = p.find_child("Fan", true, false)
		_corner(p, pic, fan, id)
		var fc := 0
		var painted := 0
		for i in 3:
			var c: Control = fan.find_child("FanCard%d" % i, false, false) if fan else null
			if c:
				fc += 1
				if str(c.get_meta("painted", "")) != "":
					painted += 1
				var words := c.find_children("*", "Label", true, false).size()
				if words > 1:   # DECKS5 (critic DECKS4C S4): a fan card is the painting + the stamina dot, no 6 px HUD text
					_fail("panel %s fan card %d carries %d labels (art only + the stamina dot)" % [id, i, words])
		var st := str(p.get_meta("st"))
		if fc != 3:
			_fail("panel %s fan has %d cards" % [id, fc])
		if st != "soon" and painted != 3:
			_fail("panel %s fan: %d of 3 cards painted" % [id, painted])
		var play: Button = p.find_child("Play", true, false)
		if play == null:
			_fail("panel %s has no PLAY" % id)
		elif play.disabled != (st != "ready"):
			_fail("panel %s PLAY open=%s on a %s deck" % [id, not play.disabled, st])
		elif play.disabled and p.find_child("PlayWhy", true, false) == null:
			_fail("panel %s grey PLAY says no reason" % id)
		if win.y == 1080:
			print("PANEL %s st=%s cards=%d fan=%d painted=%d" % [id, st, int(p.get_meta("n_cards")), fc, painted])


## DECKS4 (critic DECKS3C: "the fan covers part of a fighter on 6 of 7 tiles, on every screen"): the fan - its box and every
## card in it, as drawn - is at most 24% of the painting's width, inside the painting, in the deck's own corner (fan_at), and
## touches none of the deck's men boxes (DecksData men, parts of the painting box); the painting keeps the box's shape (within 4%).
func _corner(p: Control, pic: TextureRect, fan: Control, id: String) -> void:
	if pic == null or fan == null or pic.texture == null:
		return
	var box: Rect2 = pic.get_parent().get_global_rect()
	var f: Rect2 = fan.get_global_rect()
	for c in fan.get_children():
		if c is Control and str(c.name).begins_with("FanCard"):
			f = f.merge(_drawn(c))
	var d: Dictionary = {}
	for x in Data.DATA.decks:
		if str(x.id) == id:
			d = x
	var at := str(d.get("fan_at", ""))
	var ok := f.size.x <= box.size.x * 0.24 and box.encloses(f.grow(-0.5))
	var cx := f.get_center().x > box.get_center().x
	var cy := f.get_center().y > box.get_center().y
	if at != ("b" if cy else "t") + ("r" if cx else "l"):
		ok = false
	var hit := ""
	for m in d.get("men", []):
		var mr := Rect2(box.position + Vector2(m[0], m[1]) * box.size, Vector2(m[2] - m[0], m[3] - m[1]) * box.size)
		if mr.intersects(f):
			hit += " man %s" % [m]
	var ta := float(pic.texture.get_width()) / float(pic.texture.get_height())
	var ba := box.size.x / box.size.y
	print("FAN %s at=%s fan=%s pic=%s width=%.0f%% aspect tex=%.3f box=%.3f %s%s" % [id, at, f, box, 100.0 * f.size.x / box.size.x, ta, ba, "ok" if ok and hit == "" else "OVER", hit])
	if not ok:
		_fail("panel %s fan %s is not small in its %s corner of %s" % [id, f, at, box])
	if hit != "":
		_fail("panel %s fan %s covers%s" % [id, f, hit])
	if absf(ta / ba - 1.0) > 0.04:
		_fail("panel %s painting aspect %.3f vs its box %.3f: the move's crop is lost" % [id, ta, ba])


## a fan card's rect as drawn (scale and rotation about its pivot)
func _drawn(c: Control) -> Rect2:
	var t: Transform2D = c.get_global_transform()
	var r := Rect2(t * Vector2.ZERO, Vector2.ZERO)
	for v in [Vector2(c.size.x, 0), c.size, Vector2(0, c.size.y)]:
		r = r.expand(t * v)
	return r


func _browse(scr: Control) -> void:
	for p in scr.panels:
		var id := str(p.get_meta("deck_id"))
		var n := int(p.get_meta("n_cards"))
		if n == 0:
			continue
		var fan: Button = p.find_child("Fan", true, false)
		fan.emit_signal("pressed")
		await process_frame
		await process_frame
		var flow: Control = scr.browse_layer.find_child("Cards", true, false)
		var shown := 0
		var painted := 0
		for ch in flow.get_children():
			if ch is Button:
				shown += 1
				if str(ch.get_meta("painted", "")) != "":
					painted += 1
		print("BROWSE %s cards=%d shown=%d painted=%d" % [id, n, shown, painted])
		if not scr.browse_layer.visible or shown != n:
			_fail("browse %s shows %d of %d cards" % [id, shown, n])
		scr.close_browse()


func _tooltips(scr: Control) -> void:
	var builtin := 0
	for c in scr.find_children("*", "Control", true, false):
		if (c as Control).tooltip_text != "":
			builtin += 1
	print("TIPS builtin=%d" % builtin)
	if builtin:
		_fail("%d built-in tooltips" % builtin)


func _play(scr: Control) -> void:
	var box: Control = scr.panels[0]
	if str(box.get_meta("st")) != "ready":
		_fail("the first deck is not ready")
		return
	(box.find_child("Play", true, false) as Button).emit_signal("pressed")
	await process_frame
	var f := root.find_child("Fight4", true, false)
	print("PLAY boxing -> %s" % ("Fight4" if f else "nothing"))
	if f == null:
		_fail("PLAY on boxing did not open the fight")
	else:
		f.queue_free()


## the boxing deck = the fight's punches (the Body Cross with outBody) + its 11 defences and moves (the Feint with feint)
func _counts() -> void:
	var box: Dictionary = Data.DATA.decks[0]
	var want := 0
	for id in D.CARDS:
		if D.CARDS[id].get("kb", 0):
			continue   # KICKFIGHT1: the kick cards are only in a kickboxing deck
		if id != "bcross" or int(D.TUNE.outBody):
			want += 1
	want += 10 + (1 if int(D.TUNE.feint) else 0)
	print("COUNT boxing data=%d rules=%d" % [box.cards.size(), want])
	if box.cards.size() != want:
		_fail("the boxing deck has %d cards, the rules %d (re-run node proto/twohands/decks_data.mjs)" % [box.cards.size(), want])
