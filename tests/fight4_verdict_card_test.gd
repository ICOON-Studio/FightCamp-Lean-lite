extends SceneTree
## RESOLVE4 (S601): ONE VERDICT CARD, THE SAME IN BOTH HOMES - the critic's list item 1 (docs/resolve3/critic_review.md: "One verdict
## card, one place"; "nothing else repeats the headline or the numbers") and the task's "the homes' words identical, a test proving it".
##   TWIN   over every exchange of every seeded fixture bout, the .exe's verdict (Fight4Verdict.verdict_of: headline, whose colour,
##          both damages, the Why, the next action, the deciding beat) equals the web's (f4_verdict.js, dumped by
##          proto/twohands/tools/resolve_why_dump.mjs into tests/fixtures/fight4/resolve_why.json), line for line
##   WORDS  the .exe's words table VW is the page's VW, key for key (one table, two homes)
##   SHORT  every Why is at most 10 words, no "%", no beat tag "[3]"
##   ONCE   the card drawn (Fight4VerdictCard) says the headline once, each damage number once, one button; it sits under the
##          floor (y 872) and inside the 1080 stage
## Red on main: there is no Fight4Verdict (the headline is said by the booth card AND the bottom's big line; the homes' words differ).
## Godot --headless --audio-driver Dummy --path . --script res://tests/fight4_verdict_card_test.gd

const D := preload("res://scripts/rules/fight4/F4Data.gd")
const NR := preload("res://scripts/rules/fight4/F4Narrate.gd")
const W := preload("res://scripts/rules/fight4/F4NarrateWords.gd")
const V_PATH := "res://scripts/ui/fight4/Fight4Verdict.gd"
const VC_PATH := "res://scripts/ui/fight4/Fight4VerdictCard.gd"

var G := {"log": [], "over": false}   # the card's screen stand-in (Fight4VerdictCard._next reads G, seen; its button calls go_on)
var seen := 0
var bad := 0


func go_on() -> void:
	pass


func _initialize() -> void:
	var V = load(V_PATH) if ResourceLoader.exists(V_PATH) else null
	if V == null:
		print("FIGHT4_VERDICT_CARD FAIL no Fight4Verdict.gd (the verdict is said in two places; the homes' words differ)")
		quit(1)
		return
	var fx = D.norm(JSON.parse_string(FileAccess.get_file_as_string("res://tests/fixtures/fight4/narrate.json")))
	var twin: Array = JSON.parse_string(FileAccess.get_file_as_string("res://tests/fixtures/fight4/resolve_why.json")).get("verdicts", [])
	var tmpl := {}
	for b in fx.bouts:
		if b.src.size() > 1 and not tmpl.has(str(b.src[0])):
			tmpl[str(b.src[0])] = b
	var vi := 0
	var diff := 0
	var long := 0
	var heads := {}
	var sample := {}
	for path in tmpl:
		var j: Dictionary = D.norm(JSON.parse_string(FileAccess.get_file_as_string("res://" + str(path))))
		var t0: Dictionary = tmpl[path]
		for bi in j.bouts.size():
			var S: Dictionary = NR.session({"names": t0.names, "ids": t0.ids, "me": t0.me, "TUNE": t0.TUNE, "have": null})
			var acc: Array = []
			for e in j.bouts[bi].log:
				var o: Dictionary = NR.feed(S, e)
				if o.t == "round":
					acc = []
					continue
				if o.t != "line":
					continue
				if e.get("lead") == null:
					acc.append(e)
					continue
				var v: Dictionary = V.verdict_of(S.N, acc, int(e.lead))
				acc = []
				var l: String = V.line(v)
				var web: String = str(twin[vi]) if vi < twin.size() else "<none>"
				if l != web:
					diff += 1
					_say("TWIN %s #%d r%s x%s: exe \"%s\" web \"%s\"" % [path.get_file(), bi, W.js(e.r), W.js(e.x), l, web])
				vi += 1
				var why: String = str(v.why)
				if why.split(" ").size() > 10 or why.contains("%") or RegEx.create_from_string("\\[\\d+\\]").search(why) != null:
					long += 1
					_say("SHORT %s: \"%s\"" % [path.get_file(), why])
				var hk: String = "through" if str(v.head).ends_with("GOT THROUGH") else str(v.head)
				heads[hk] = int(heads.get(hk, 0)) + 1
				if hk == "through" and sample.is_empty() and int(v.dmg[0]) != int(v.dmg[1]) and int(v.dmg[0]) > 0 and int(v.dmg[1]) > 0:
					sample = v
	if twin.size() != vi:
		diff += 1
		_say("TWIN count: exe %d web %d" % [vi, twin.size()])
	var words_same := _words_same(V)
	var once := _once(sample)
	var ok: bool = diff == 0 and long == 0 and words_same and once and vi > 1000 and heads.size() >= 3
	print("FIGHT4_VERDICT_CARD %s verdicts=%d twin_diff=%d why_long=%d words_same=%s once=%s heads=%s" % ["PASS" if ok else "FAIL", vi, diff, long, words_same, once, JSON.stringify(heads)])
	quit(0 if ok else 1)


## the page's table, read from f4_verdict.js (proto/ is not imported by Godot: read as text)
func _words_same(V) -> bool:
	var js := FileAccess.get_file_as_string("res://proto/twohands/f4_verdict.js")
	var m := RegEx.create_from_string("(?m)^export const VW = (\\{.*\\});\\r?$").search(js)   # \r?: a Windows checkout has CRLF files
	if m == null:
		_say("WORDS: no VW in f4_verdict.js")
		return false
	var web = JSON.parse_string(m.get_string(1))
	var same: bool = JSON.stringify(web, "", true) == JSON.stringify(V.VW, "", true)
	if not same:
		_say("WORDS DRIFT: exe %s web %s" % [JSON.stringify(V.VW), JSON.stringify(web)])
	return same


## the card drawn: the headline once, each damage number once, one button, under the floor and inside the stage
func _once(v: Dictionary) -> bool:
	if v.is_empty():
		_say("ONCE: no sample verdict")
		return false
	var root := Control.new()
	root.size = Vector2(1920, 1080)
	get_root().add_child(root)
	var c = load(VC_PATH).new()
	root.add_child(c)
	c._draw_card(self, v, v.next, 0)
	var texts: Array = []
	var btns := 0
	for n in c.find_children("*", "", true, false):
		if n is Label:
			texts.append(str(n.text))
		if n is Button:
			btns += 1
	var all := " || ".join(texts)
	var ok := true
	if all.count(str(v.head)) != 1:
		ok = false
		_say("ONCE headline x%d: %s" % [all.count(str(v.head)), all])
	for side in 2:
		var num := RegEx.create_from_string("(^|\\D)%d(\\D|$)" % int(v.dmg[side]))
		if num.search_all(" ".join(texts.filter(func(t): return t.contains(str(v.names[side]))))).size() != 1:
			ok = false
			_say("ONCE damage %d of %s: %s" % [int(v.dmg[side]), v.names[side], all])
	if btns != 1:
		ok = false
		_say("ONCE buttons %d" % btns)
	var r: Rect2 = c.card.get_global_rect()
	if r.position.y < 872.0 or r.end.y > 1080.0 or r.end.x > 1920.0:
		ok = false
		_say("ONCE card at %s (floor 872, stage 1920 x 1080)" % r)
	root.queue_free()
	return ok


func _say(s: String) -> void:
	bad += 1
	if bad <= 12:
		print(s)
