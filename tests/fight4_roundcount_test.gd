extends SceneTree
## RESOLVE4B (S601, docs/resolve3/critic_review.md item 2 - "the live round count in the score boxes"): the two boxes beside R1
## show the judge's OWN count for the round (e.g. 5 : 7), tweening as the punches land, and become the judges' card (10-9) at the
## bell; the caption under the hex says which number you are reading (VW.round_so_far / VW.the_card - the one words table).
##   READOUT  the log line the screen reads carries the judges' own count in v.rd: it only ever grows inside a round, resets at
##            the bell, and it moves by the punch's WEIGHT (the rules' own judge 2 score keeping) - never by the damage and never
##            by a second formula of the screen's own
##   BOX      the .exe HUD's boxes read that field: V.rd while the round is fought, V.score at the bell, the caption from VW
##   TWEEN    a number that changes is tweened (the number pops and a "+n" rises) - never a silent jump
##   BOTH     the page's own code reads the same field (the twin, read as text: fight4_hud.js judgeBoxes, called by fight4.html)
## Red on main: the boxes show the judges' CARD only (0 : 0 all round, the count is invisible until the bell) and nothing on
## screen says which number it is.
## Godot --headless --audio-driver Dummy --path . --script res://tests/fight4_roundcount_test.gd

const R := preload("res://scripts/rules/fight4/F4Rules.gd")
const D := preload("res://scripts/rules/fight4/F4Data.gd")
const HUD_PATH := "res://scripts/ui/fight4/Fight4Hud.gd"
const VERDICT := preload("res://scripts/ui/fight4/Fight4Verdict.gd")

var bad := 0


## the screen the HUD reads (its own G, V, S, HS - nothing else of Fight4Screen)
class Stub:
	var G: Dictionary = {}
	var V: Dictionary = {}
	var S: Array = []
	var HS: Dictionary = {"feint": {}, "hold": {}}


func _initialize() -> void:
	var ro: Dictionary = _readout()   # the judges' own count on the log line
	var box: Dictionary = _boxes()    # what the HUD shows
	var both: bool = _both()
	var ok: bool = int(ro.bad) == 0 and int(ro.checked) > 200 and int(box.bad) == 0 and both
	print("FIGHT4_ROUNDCOUNT %s lines=%d readout_bad=%d box_bad=%d both=%s" % ["PASS" if ok else "FAIL", int(ro.checked), int(ro.bad), int(box.bad), both])
	for line in box.lines:
		print("FIGHT4_ROUNDCOUNT BOX ", line)
	quit(0 if ok else 1)


## ---- READOUT: the judges' own count, on the log line the screen reads ----
func _readout() -> Dictionary:
	var fx: Dictionary = D.norm(JSON.parse_string(FileAccess.get_file_as_string("res://tests/fixtures/fight4/default.json")))
	if fx.is_empty() or not fx.TUNE.get("judge", 0) > 1:
		_say("READOUT: no fixture, or its TUNE does not count points (judge 2)")
		return {"bad": 1, "checked": 0}
	var n := 0
	var wrong := 0
	var bells := 0
	var moves := 0
	var under := 0
	for bi in 2:
		var b: Dictionary = fx.bouts[bi]
		var G: Dictionary = R.new_game(b.a, b.b, b.seed, fx.TUNE, b.get("deck", null))
		var rd := [0, 0]
		var dmg := [0, 0]
		var r_last := 0
		var last := 0
		for d in b.decisions:
			match str(d.phase):
				"lead": R.set_lead(G, d.plan)
				"answer": R.set_answer(G, d.ans)
				"react": R.react(G, d.ch)
				"corner": R.set_corner(G, int(d.k), d.pick)
			var L: Array = G.log
			for i in range(last, L.size()):
				var e: Dictionary = L[i]
				var got: Array = e.v.rd.duplicate()
				n += 1
				var new_round: bool = int(e.r) != r_last   # a new round opens on 0 : 0 (the bell reset the count)
				if not new_round and (int(got[0]) < int(rd[0]) or int(got[1]) < int(rd[1])):
					wrong += 1
					if wrong <= 14:
						_say("READOUT r%s x%s: the count fell %s -> %s ('%s')" % [str(e.r), str(e.x), str(rd), str(got), str(e.t).left(46)])
				if _punch(e) and got != rd:
					# the judge's count moved: by the punch's own weight (+1 for a crit), never by its damage
					var id: String = str(e.id)
					var want: int = int(D.CARDS[id].w) + (1 if str(e.res) == "crit" else 0)
					var step: int = int(got[int(e.k)]) - int(rd[int(e.k)])
					if step == want:
						moves += 1
					else:
						wrong += 1
						if wrong <= 14:
							_say("READOUT %s %s moved the judge's count by %d, its weight scores %d" % [id, str(e.res), step, want])
					dmg[int(e.k)] += int(e.dmg)
				if str(e.t).begins_with("END OF ROUND"):
					bells += 1
					if int(dmg[0]) + int(dmg[1]) > int(got[0]) + int(got[1]):   # a light punch scores 1, its damage is 3: not the damage
						under += 1
					dmg = [0, 0]
				rd = got
				r_last = int(e.r)
			last = L.size()
	if bells < 2 or moves < 10 or under < 1:
		wrong += 1
		_say("READOUT: only %d bells, %d weight moves, %d rounds where the count is under the damage" % [bells, moves, under])
	return {"bad": wrong, "checked": n}


static func _punch(e: Dictionary) -> bool:
	return e.get("p") is int and e.get("dmg") != null


## ---- BOX: what the two boxes show, on the real HUD ----


func _boxes() -> Dictionary:
	if not ResourceLoader.exists(HUD_PATH):
		_say("BOX: no Fight4Hud.gd")
		return {"bad": 1, "lines": []}
	var fx: Dictionary = D.norm(JSON.parse_string(FileAccess.get_file_as_string("res://tests/fixtures/fight4/default.json")))
	var G: Dictionary = R.new_game(fx.bouts[0].a, fx.bouts[0].b, fx.bouts[0].seed, fx.TUNE, null)
	var hud = load(HUD_PATH).new()
	root.add_child(hud)
	hud.build()
	if hud.get("round_num") == null:   # red on main: the HUD shows the judges' card all round and names nothing
		_say("BOX: the HUD has no round-count boxes (Fight4Hud.round_num): the boxes show the judges' card all round")
		hud.queue_free()
		return {"bad": 1, "lines": []}
	var scr = Stub.new()
	scr.G = G
	scr.HS = {"feint": {}, "hold": {}}
	scr.S = []
	for f in G.f:
		scr.S.append([f.head, f.body, f.st, f.gm])
	var badn := 0
	var lines: Array = []
	badn += _box(hud, scr, lines, 5, 7, 0, 0, 0, "ROUND SO FAR")    # the round is being fought: the judge's count
	badn += _box(hud, scr, lines, 6, 7, 0, 0, 0, "ROUND SO FAR")    # a punch landed: the number moves and it is tweened
	badn += _box(hud, scr, lines, 6, 7, 10, 9, 1, "THE CARD")       # the bell: the judges' card
	badn += _box(hud, scr, lines, 0, 0, 10, 9, 0, "ROUND SO FAR")   # round two opens on 0 : 0
	badn += _box(hud, scr, lines, 1, 0, 10, 9, 0, "ROUND SO FAR")   # one punch of the new round
	hud.queue_free()
	return {"bad": badn, "lines": lines}


## one refresh of the HUD with the numbers a state shows; returns the failures it found
func _box(hud, scr, lines: Array, you: int, him: int, syou: int, shim: int, bell: int, cap: String) -> int:
	scr.V = {"d": 2, "lead": 0, "r": 1, "x": 3, "score": [syou, shim], "rd": [you, him], "kds": [0, 0], "bell": bell}
	hud.refresh(scr)
	var out := 0
	for k in 2:
		var now: int = (syou if k == 0 else shim) if bell else (you if k == 0 else him)
		var l: Label = hud.round_num[k]
		if l == null or int(l.text) != now:
			out += 1
			_say("BOX side %d: shows '%s', the judge's own number is %d" % [k, str(l.text) if l != null else "<none>", now])
		var st: String = "score" if bell else "rd"
		if str(hud.round_state[k]) != st:
			out += 1
			_say("BOX side %d: reads the %s, should read the %s" % [k, str(hud.round_state[k]), st])
		var step: int = now - int(_shown[k])
		if int(_shown[k]) < 0:   # the first draw of a side is not a move
			_shown[k] = now
			continue
		_shown[k] = now
		if step <= 0:
			continue
		var tw: Tween = hud.box_tw[k]
		if tw == null or not tw.is_valid() or not tw.is_running():
			out += 1
			_say("TWEEN side %d: +%d appeared with no tween running" % [k, step])
		var dl: Label = _delta(hud, k)
		if dl == null or str(dl.text) != "+%d" % step:
			out += 1
			_say("TWEEN side %d: no '+%d' beside the box ('%s')" % [k, step, str(dl.text) if dl != null else "<none>"])
	var word: String = str(VERDICT.VW["the_card" if bell else "round_so_far"])
	if hud.round_cap == null or str(hud.round_cap.text) != word:
		out += 1
		_say("BOX: the caption says '%s', the words table says '%s' ('%s')" % [str(hud.round_cap.text) if hud.round_cap != null else "<none>", word, cap])
	lines.append("%d : %d  %s  %s" % [you, him, ("THE CARD %d-%d" % [syou, shim]) if bell else "count", word])
	return out


var _shown := [-1, -1]


func _delta(hud, k: int) -> Label:
	for n in hud.count_flash.get_children():
		if str(n.name) == "Delta%d" % k and n is Label:
			return n
	return null


## ---- BOTH: the page's own code reads the same field ----
func _both() -> bool:
	var js := FileAccess.get_file_as_string("res://proto/twohands/fight4_hud.js")
	var html := FileAccess.get_file_as_string("res://proto/twohands/fight4.html")
	var ok := true
	if not js.contains("export function judgeBoxes("):
		ok = false
		_say("BOTH: fight4_hud.js has no judgeBoxes (the page's own score boxes)")
	if not js.contains("VW.round_so_far") or not js.contains("VW.the_card"):
		ok = false
		_say("BOTH: the page's boxes do not take their words from the verdict's words table")
	if not html.contains("judgeBoxes("):
		ok = false
		_say("BOTH: fight4.html does not call judgeBoxes")
	if not (js.contains("V.rd") and js.contains("V.score")):
		ok = false
		_say("BOTH: the page's boxes read neither the count nor the card")
	return ok


func _say(s: String) -> void:
	bad += 1
	if bad <= 14:
		print(s)
