extends SceneTree
## EXCHFLOW1 (S596): print a bout's log, one line a beat (keys and the punch fields), to see what lies between two punches of one
## combination. Headless, pace 0.  Godot --headless --audio-driver Dummy --path . --script res://tools/exchflow_logdump.gd -- [seed]

const C := preload("res://scripts/rules/fight4/F4Core.gd")
const D := preload("res://scripts/rules/fight4/F4Data.gd")


func _initialize() -> void:
	var args := OS.get_cmdline_user_args()
	var seed := int(args[0]) if not args.is_empty() else 77
	root.size = Vector2i(1920, 1080)
	var scr = load("res://scenes/fight4/Fight4.tscn").instantiate()
	root.add_child(scr)
	await process_frame
	scr.beat_s = 0.0
	scr.sound.enabled = false
	scr.seed_override = seed
	scr.choose_man(0, "silk")
	scr.choose_man(1, "iron")
	scr.start_bout()
	var answers := 0
	var t0 := Time.get_ticks_msec()
	while scr.state != "end" and Time.get_ticks_msec() - t0 < 300000:
		await process_frame
		match scr.state:
			"lead":
				var h = scr.lead_ui
				h.calc()
				for id in scr.G.f[0].list:
					if h.st.combo.size() >= 2:
						break
					var c: Dictionary = D.CARDS[id]
					if C.reaches(scr.G.f[0], c, h.st.d) and h.st.cost + int(c.cost) <= scr.G.f[0].st:
						h.click_card(id)
						h.calc()
				if not h.st.legal:
					h.reset()
					scr.redraw()
				h.throw()
			"answer":
				answers += 1
				var A: Array = C.answers(scr.G)
				var pick: Dictionary = A[0]
				for a in A:
					if a.t == ["slip", "trade", "block"][answers % 3]:
						pick = a
				scr.answer_done(pick)
			"react":
				scr.react_done(scr.G.win.opts[0])
			"corner":
				scr.corner_done("legs")
			"continue":
				scr.go_on()
	var L: Array = scr.G.log
	for i in mini(L.size(), 400):
		var e: Dictionary = L[i]
		var keys: Array = []
		for k in e:
			if not (k in ["s", "v", "t"]):
				keys.append("%s=%s" % [k, str(e[k]).left(24)])
		print("LOG %03d %s | %s" % [i, " ".join(keys), str(e.get("t", "")).left(70)])
	print("LOGDUMP n=%d" % L.size())
	quit(0)
