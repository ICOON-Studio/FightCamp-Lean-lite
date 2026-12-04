extends SceneTree
## KICKFIGHT2 (S597, critic A item 1-2 of KICKFIGHT1): the .exe answer screen never tells WHICH kick he hides. Plays the house
## kickboxing bout headless; at every answer to a hidden kick it reads every visible text on the screen, swaps the hidden kick for
## each other kick of the SAME height he could throw, redraws, and the screen must read the same (the height is all it may show).
## Also: the Step in card is there when the rules offer it, and the face-down card says KICK - LOW / HIGH.
## Prints FIGHT4_KICK_ANSWER failures=N checks=C swaps=S stepin=I; quits 1 on a failure.
##   Godot --headless --audio-driver Dummy --path . --script res://tests/fight4_kick_answer_test.gd

const C := preload("res://scripts/rules/fight4/F4Core.gd")
const D := preload("res://scripts/rules/fight4/F4Data.gd")
const KB := preload("res://scripts/rules/fight4/F4Kick.gd")
const AK := preload("res://scripts/ui/fight4/Fight4AnswerKick.gd")

var failures := 0


func _fail(msg: String) -> void:
	failures += 1
	print("FAIL ", msg)


func _texts(n: Node, out: Array) -> void:
	if n is CanvasItem and not (n as CanvasItem).is_visible_in_tree():
		return
	if n is Label or n is Button:
		var t: String = n.text
		if t != "":
			out.append(t)
	elif n is RichTextLabel:
		out.append((n as RichTextLabel).get_parsed_text())
	for ch in n.get_children():
		_texts(ch, out)


func _initialize() -> void:
	root.size = Vector2i(1920, 1080)
	var decks: Node = load("res://scripts/ui/decks/DecksScreen.gd").new()
	root.add_child(decks)
	await process_frame
	decks.play_deck("kickboxing")
	await process_frame
	var scr: Node = null
	for ch in root.get_children():
		if ch.get("lead_ui") != null:
			scr = ch
	if scr == null:
		_fail("no fight screen")
		return _done(0, 0, 0)
	scr.beat_s = 0.0
	scr.sound.enabled = false
	scr.seed_override = 5151
	scr.choose_level(1)
	scr.start_bout()
	var checks := 0
	var swaps := 0
	var stepin := 0
	var steps := 0
	var t0 := Time.get_ticks_msec()
	while scr.state != "end" and checks < 8 and steps < 4000 and Time.get_ticks_msec() - t0 < 600000:
		if scr.state != "think":
			steps += 1
		await process_frame
		match scr.state:
			"lead":
				var h = scr.lead_ui
				h.calc()
				for id in ["jab", "teep", "lowk"]:
					if C.reaches(scr.G.f[0], D.CARDS[id], h.st.d) and int(D.CARDS[id].cost) <= scr.G.f[0].st:
						h.click_card(id)
						h.calc()
						break
				if not h.st.legal:
					h.reset()
					scr.redraw()
				h.throw()
			"answer":
				var G: Dictionary = scr.G
				if AK.hidden(G):
					checks += 1
					scr.redraw()
					await process_frame
					var base: Array = []
					_texts(scr, base)
					var real: String = G.cur.combo[0]
					var joined: String = "\n".join(base)
					if not joined.contains("KICK - " + AK.mask(G).word):
						_fail("the face-down card does not say KICK - %s" % AK.mask(G).word)
					if C.answers(G).any(func(a): return a.t == "in") and not joined.contains("Step in"):
						_fail("the rules offer Step in, the screen has no Step in card")
					elif joined.contains("Step in"):
						stepin += 1
					for id in AK.pool(G, C.dist_at(G, 0)):
						if id == real:
							continue
						G.cur.combo[0] = id
						scr.redraw()
						await process_frame
						var other: Array = []
						_texts(scr, other)
						swaps += 1
						if other != base:
							for i in mini(base.size(), other.size()):
								if base[i] != other[i]:
									_fail("hidden %s v %s: the screen reads differently: '%s' v '%s'" % [real, id, base[i], other[i]])
									break
							if base.size() != other.size():
								_fail("hidden %s v %s: %d texts v %d" % [real, id, base.size(), other.size()])
					G.cur.combo[0] = real
					scr.redraw()
					await process_frame
				var A: Array = C.answers(scr.G)
				scr.answer_done(A[mini(1, A.size() - 1)])
			"react":
				scr.react_done(scr.G.win.opts[0])
			"corner":
				scr.corner_done("legs")
			"continue":
				scr.go_on()
	if checks == 0:
		_fail("no hidden kick was answered")
	scr.queue_free()
	await process_frame
	_done(checks, swaps, stepin)


func _done(checks: int, swaps: int, stepin: int) -> void:
	print("FIGHT4_KICK_ANSWER failures=%d checks=%d swaps=%d stepin=%d" % [failures, checks, swaps, stepin])
	quit(1 if failures > 0 else 0)
