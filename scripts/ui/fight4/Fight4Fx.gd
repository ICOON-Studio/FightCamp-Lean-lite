extends "res://scripts/ui/fight4/Fight4FxLooks.gd"
## GODOTFIGHT2 (S596): the fight's big moments SHOWN, not written - port of proto/twohands/fx.js (FX1 S593, FX2 S595: "all
## effects look similar" -> each moment its own look). Over the ring (fx_layer of Fight4Ring), never a word on the men: the
## moment's word goes on the lead tab, which moves its own way per moment. Looks:
##   crit = a comic impact star + rays + sparks, kd = the floor answers (shock ring, dust, quake), missed = wind streaks,
##   broken = a shield flying apart + cracks, hurt = the screen's EDGES beat red + a heartbeat along his own plate (HUDC4), open =
##   a sight closes on him, leadme / leadhe = a punch thrown: a hard trail in the leader's colour at shoulder height from behind
##   his back toward the other man, behind both men, then his rim while he leads (HUDC5, his mark 06, Fight4LeadRim), warn / point = the referee's card + tape, feint = nothing on the ring (HUDC4: the tile and the chip say it).
## HUDC4 (critic 3 item 2, "one headline per event, not five"): the lead ribbon says WHO LEADS and nothing else - only the lead
## moments change its word; a crit, a miss, a feint, a hurt play their look and leave the ribbon alone.
## pace 0 (tests): nothing is drawn, the moment is only counted (played). freeze(t) stops every tween at t s (stills).

const M := {
	"open": {"word": "HE IS OPEN", "c": Palette.F4_HEX_5AA0FF, "look": "lock", "vig": Palette.F4_HEX_06204ACC, "ms": 1500},
	"broken": {"word": "GUARD BROKEN", "c": Palette.F4_HEX_9FC4FF, "look": "shatter", "vig": Palette.F4_HEX_06204ACC, "shake": 1, "ms": 1500},
	"hurt": {"word": "YOU ARE HURT", "c": Palette.F4_HEX_FF5D5D, "look": "pulse", "shake": 1, "ms": 1700},
	"missed": {"word": "HE MISSED", "c": Palette.F4_HEX_FFC83A, "look": "whoosh", "vig": Palette.F4_HEX_3A2A0088, "ms": 1250},
	"crit": {"word": "CRITICAL", "c": Palette.F4_HEX_FF9A3C, "look": "star", "vig": Palette.F4_HEX_4A1800CC, "shake": 1, "ms": 1500},
	"kd": {"word": "DOWN!", "c": Palette.F4_HEX_FF5D5D, "look": "drop", "vig": Palette.F4_HEX_000000EE, "shake": 2, "ms": 1900},
	"leadme": {"word": "YOUR LEAD", "c": Palette.F4_HEX_5AA0FF, "look": "thrust", "dir": 1, "ms": 1150},
	"leadhe": {"word": "", "c": Palette.F4_HEX_FF5D5D, "look": "thrust", "dir": -1, "ms": 1150},   # HUDC5: the word is "IRON LEADS" (lead_word)
	"warn": {"word": "WARNING", "c": Palette.F4_HEX_FFC83A, "look": "card", "mark": "!", "ms": 1600},
	"point": {"word": "POINT TAKEN", "c": Palette.F4_HEX_FF5D5D, "look": "card", "mark": "", "minus": 1, "shake": 1, "ms": 1700},
	"feint": {"word": "FEINT!", "c": Palette.F4_HEX_C58CFF, "look": "ghost", "vig": Palette.F4_HEX_2A0A4AAA, "ms": 1350},
}

var layer: Control
var ring: Control
var hud
var pace := 1.0
var played := {}
var played_at := {}   # THINKLIFE4: kind -> the process frame it last played (tests/fight4_life_check.gd: no burst after a scene)
var _tab_pos = null
var beat: Control     # HUDC4: the heartbeat on the hurt man's plate (a child of the HUD, freed with the moment)
var _tab_tw: Tween
var rim: Control      # HUDC5: the leader's rim (Fight4LeadRim), under the men, kept across moments


func _init(ring_ctl: Control, hud_ctl) -> void:
	ring = ring_ctl
	layer = ring_ctl.fx_layer
	hud = hud_ctl
	rim = preload("res://scripts/ui/fight4/Fight4LeadRim.gd").new(ring_ctl)
	layer.add_child(rim)


## HUDC5 (critic 4 item 1: "one word for whose turn it is"): the ribbon word for a lead - YOUR LEAD / IRON LEADS (both names
## when a bout is watched: hud.who)
func lead_word(k: int) -> String:
	var w: Array = hud.who if hud != null and hud.get("who") != null else ["YOU", "HIM"]
	return Kit.say("YOUR LEAD" if k == 0 and str(w[0]) == "YOU" else str(w[k]) + " LEADS")


## HUDC5: who leads now (the screen's redraw: -1 in the corner and at the end) - the rim follows it
func lead_rim(k: int) -> void:
	if rim != null and is_instance_valid(rim):
		rim.lead(k)


func clear() -> void:
	tws = []
	if beat != null and is_instance_valid(beat):
		beat.queue_free()
	beat = null
	if root != null and is_instance_valid(root):
		root.queue_free()
	root = null
	ring.position = Vector2.ZERO


## play a moment over the ring; opt.word replaces the tab word; opt.keep holds it (stills)
func moment(kind: String, opt: Dictionary = {}) -> void:
	if not M.has(kind):
		return
	played[kind] = int(played.get(kind, 0)) + 1
	played_at[kind] = Engine.get_process_frames()
	if kind == "leadme" or kind == "leadhe":
		lead_rim(0 if kind == "leadme" else 1)
	if pace <= 0.0:
		return
	var m: Dictionary = M[kind]
	clear()
	root = Control.new()
	root.size = layer.size
	root.mouse_filter = Control.MOUSE_FILTER_IGNORE
	layer.add_child(root)
	var col := Color(m.c)
	if kind == "leadme" or kind == "leadhe":   # HUDC1: the leader's own corner colour ("arrow colour matches fighters ?")
		col = Kit.ME if kind == "leadme" else Kit.HIM
	if kind == "crit" and opt.has("k"):   # HUDC2: the crit in the thrower's colour (the burst's rim, the ribbon)
		col = Kit.ME if int(opt.k) == 0 else Kit.HIM
	if m.has("vig"):
		_vig(Color(m.vig), 0.38 if kind != "kd" else 0.2, 1.6)
	var mm: Dictionary = m.duplicate()
	if opt.has("k"):
		mm.k = opt.k   # HUDC2: whose punch (the crit burst sits at his glove)
	call("_look_" + str(m.look), mm, col)
	if m.has("shake"):
		_shake(int(m.shake))
	var word := str(opt.get("word", m.word))
	if (kind == "leadme" or kind == "leadhe") and not opt.has("word"):
		word = lead_word(0 if kind == "leadme" else 1)
	if kind == "crit" and opt.has("k") and not opt.has("word") and hud != null and hud.get("who") != null:
		word = hud.crit_word(int(opt.k))   # HUDC2 (critic 1 item 5): the ribbon says whose crit, not CRITICAL
	if kind == "leadme" or kind == "leadhe":   # HUDC4: the ribbon only ever says who leads
		_tab(kind, word, col, m)
	if opt.has("slab") and hud != null and hud.has_method("crit_slab"):   # HUDC1: the CRIT! slab (Fight4Hud)
		hud.crit_slab(int(opt.get("k", 0)), str(opt.slab), pace)
	if not opt.get("keep", false):
		var r := root
		var tw := r.create_tween()
		tw.tween_interval(float(m.ms) / 1000.0 * maxf(pace, 0.4))
		tw.tween_property(r, "modulate:a", 0.0, 0.35)
		tw.tween_callback(r.queue_free)
		if beat != null:
			var bt := beat
			var tb := bt.create_tween()
			tb.tween_interval(float(m.ms) / 1000.0 * maxf(pace, 0.4))
			tb.tween_property(bt, "modulate:a", 0.0, 0.35)
			tb.tween_callback(bt.queue_free)


## every running tween of the moment stopped t seconds in (the still tool)
func freeze(t: float) -> void:
	for tw in tws:
		if tw is Tween and tw.is_valid():
			tw.custom_step(t)
			tw.pause()


func _shake(kind: int) -> void:
	var tw := _tw(ring)
	if kind == 2:   # the quake: the floor drops, then settles
		tw.tween_interval(0.37)
		for p in [Vector2(0, 22), Vector2(0, -12), Vector2(-3, 9), Vector2(3, -6), Vector2(0, 4), Vector2.ZERO]:
			tw.tween_property(ring, "position", p, 0.06)
	else:
		for p in [Vector2(-2, 1), Vector2(5, -3), Vector2(-9, 4), Vector2(9, -4), Vector2(-9, 4), Vector2(5, -3), Vector2.ZERO]:
			tw.tween_property(ring, "position", p, 0.05)


## the lead tab says the word and moves its own way
func _tab(kind: String, word: String, col: Color, m: Dictionary) -> void:
	if hud == null or hud.flash == null:
		return
	hud.moment(word, col)
	var tab: Control = hud.flash.get_parent()
	if _tab_pos == null:
		_tab_pos = tab.position
	var base: Vector2 = _tab_pos
	if _tab_tw != null and _tab_tw.is_valid():   # the last moment's tab motion stops before this one starts
		_tab_tw.kill()
	tab.position = base
	tab.rotation = 0.0
	tab.modulate = Palette.F4_WHITE
	var tw := tab.create_tween()
	_tab_tw = tw
	match str(m.look):
		"star":
			for r in [0.16, -0.12, 0.07, 0.0]:
				tw.tween_property(tab, "rotation", r, 0.07)
		"drop":
			tab.position = base + Vector2(0, -70)
			tw.tween_property(tab, "position", base, 0.3).set_trans(Tween.TRANS_BOUNCE).set_ease(Tween.EASE_OUT)
		"whoosh":
			tab.position = base + Vector2(-320, 0)
			tw.tween_property(tab, "position", base, 0.3).set_trans(Tween.TRANS_BACK).set_ease(Tween.EASE_OUT)
		"shatter":
			for dx in [-10, 10, -7, 7, -3, 0]:
				tw.tween_property(tab, "position", base + Vector2(dx, 0), 0.04)
		"pulse":
			for a in [0.4, 1.0, 0.4, 1.0]:
				tw.tween_property(tab, "modulate", Color(Palette.F4_FULL, a, a), 0.12)
		"lock":
			for a in [0.5, 1.0, 0.5, 1.0]:
				tw.tween_property(tab, "modulate:a", a, 0.1)
		"thrust":
			tab.position = base + Vector2(-240 * int(m.dir), 0)
			tw.tween_property(tab, "position", base, 0.35).set_trans(Tween.TRANS_BACK).set_ease(Tween.EASE_OUT)
		"card":
			tab.rotation = -0.5
			tw.tween_property(tab, "rotation", 0.0, 0.35).set_trans(Tween.TRANS_BACK).set_ease(Tween.EASE_OUT)
		"ghost":
			for a in [0.0, 1.0, 0.2, 1.0, 0.4, 1.0]:
				tw.tween_property(tab, "modulate:a", a, 0.07)


## HUDC4 (critic 3 item 4: "run the heartbeat line only inside the hurt man's top panel, never across the ring"): the line runs
## along the bottom edge of his plate (the colour stripe), from the words' side to the plate's end, and is gone with the moment
func _heartbeat(k: int, col: Color) -> void:
	if hud == null or not (hud is Control):
		return
	var Hd := preload("res://scripts/ui/fight4/Fight4Hud.gd")
	beat = Control.new()
	beat.name = "Heartbeat"
	beat.mouse_filter = Control.MOUSE_FILTER_IGNORE
	beat.position = Vector2(Hd._x0(k), Kit.PLATE_L.position.y)
	beat.size = Vector2(Hd.PW, Hd.SLAB_H)
	(hud as Control).add_child(beat)
	var x0: float = Hd.TEXT_IN if k == 0 else 20.0
	var w: float = Hd.PW - Hd.TEXT_IN - 20.0
	# HUDC5 (no glow, his 4 Dec): the soft 9 px glow line under it is gone - one crisp line
	_ecg(beat, Vector2(x0, Hd.SLAB_H - 3.0), w, 0.28, col.lightened(0.2), 3.5)
