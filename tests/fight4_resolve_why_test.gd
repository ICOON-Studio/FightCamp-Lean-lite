extends SceneTree
## RESOLVE2 (S600): THE WHY NAMES THE BEAT THAT DECIDED IT, AND THE MEETING STAYS OFF THE MEN - the .exe check of the critic's
## items 1 and 3 (docs/resolve1/critic_review.md: WHY 4 - "the one Why line explains the winner's only failure, not the win";
## NOT IN THE WAY 5 - "the meeting is drawn on the men").
## Over every seeded bout of the fight fixtures (kickboxing / default / edge, each bout's log as the rules wrote it):
##   WHY   at every exchange with a winner, the verdict's Why names the beat with the biggest damage swing toward the winner -
##         its card name, its damage and its beat number (steps count as beats: each has its meeting) - and never says "missed"
##   EVEN  an even trade's Why names the biggest beat
##   OFF   no meeting card, stamp or flying number of Fight4Resolve overlaps the men's picture box
## Red on main: the Why there is the booth's cause line (it can name the winner's own miss) and the cards meet at y 526 on the men.
## Godot --headless --audio-driver Dummy --path . --script res://tests/fight4_resolve_why_test.gd

const D := preload("res://scripts/rules/fight4/F4Data.gd")
const NR := preload("res://scripts/rules/fight4/F4Narrate.gd")
const W := preload("res://scripts/rules/fight4/F4NarrateWords.gd")
const Bt := preload("res://scripts/rules/fight4/F4NarrateBeat.gd")
const RW_PATH := "res://scripts/ui/fight4/Fight4ResolveWhy.gd"
const RS_PATH := "res://scripts/ui/fight4/Fight4Resolve.gd"
## the men's picture box on the 1920 x 1080 stage (both homes): x 680-1260 (the fx rule's "never over the men at x 680-1260"),
## from the heads (y 290) to the boots on the canvas (y 850)
const MEN := Rect2(680, 290, 580, 560)

var bad := 0


func _initialize() -> void:
	var fx = D.norm(JSON.parse_string(FileAccess.get_file_as_string("res://tests/fixtures/fight4/narrate.json")))
	var RW = load(RW_PATH) if ResourceLoader.exists(RW_PATH) else null
	var tmpl := {}
	for b in fx.bouts:
		if b.src.size() > 1 and not tmpl.has(str(b.src[0])):
			tmpl[str(b.src[0])] = b
	var twin: Array = []   # the web's words (proto/twohands/tools/resolve_why_dump.mjs), one per verdict
	if FileAccess.file_exists("res://tests/fixtures/fight4/resolve_why.json"):
		twin = JSON.parse_string(FileAccess.get_file_as_string("res://tests/fixtures/fight4/resolve_why.json")).whys
	var vi := 0
	var diff := 0
	var bouts := 0
	var ex := 0
	var why_bad := 0
	var miss_bad := 0
	var even_n := 0
	for path in tmpl:
		var j: Dictionary = D.norm(JSON.parse_string(FileAccess.get_file_as_string("res://" + str(path))))
		var t0: Dictionary = tmpl[path]
		for bi in j.bouts.size():
			bouts += 1
			var log: Array = j.bouts[bi].log
			var S: Dictionary = NR.session({"names": t0.names, "ids": t0.ids, "me": t0.me, "TUNE": t0.TUNE, "have": null})
			var acc: Array = []
			for e in log:
				var o: Dictionary = NR.feed(S, e)
				if o.t == "round":
					acc = []
					continue
				if o.t != "line":
					continue
				if e.get("lead") == null:
					acc.append(e)
					continue
				var N: Dictionary = S.N
				var why: String = W.plain(str(o.ex.row.why))
				var want := _deciding(N, acc)
				if RW != null:
					var dd: Dictionary = RW.decided(N, acc)
					why = str(dd.get("text", why))
					var web: String = str(twin[vi]) if vi < twin.size() else "<none>"
					if web != str(dd.get("text", "")):
						diff += 1
						_say("TWIN %s #%d r%s x%s: exe \"%s\" web \"%s\"" % [path.get_file(), bi, W.js(e.r), W.js(e.x), str(dd.get("text", "")), web])
				vi += 1
				acc = []
				if want.is_empty():
					continue
				ex += 1
				if want.w < 0:
					even_n += 1
				var nm: String = str(W.card(N, want.b.id).get("n", want.b.id))
				var ok: bool = why.contains(nm) and why.contains("[%d]" % want.i) and not why.contains(": ") and why.contains("%d to the" % int(want.b.dmg))
				if not ok:
					why_bad += 1
					_say("WHY %s #%d r%s x%s: wants %s (beat %d, %d) got \"%s\"" % [path.get_file(), bi, W.js(e.r), W.js(e.x), nm, want.i, int(want.b.dmg), why])
				if want.w >= 0 and why.to_lower().contains("missed"):
					miss_bad += 1
					_say("MISS %s #%d r%s x%s: \"%s\"" % [path.get_file(), bi, W.js(e.r), W.js(e.x), why])
	var off := _off_men()
	if twin.size() != vi:
		diff += 1
	var ok_all: bool = why_bad == 0 and miss_bad == 0 and off == 0 and diff == 0 and bouts >= 60 and ex > 300
	print("FIGHT4_RESOLVE_WHY %s bouts=%d exchanges=%d even=%d why_bad=%d winner_miss=%d on_men=%d web_diff=%d" % ["PASS" if ok_all else "FAIL", bouts, ex, even_n, why_bad, miss_bad, off, diff])
	quit(0 if ok_all else 1)


## the test's own reading (not the module's): beats in order (a step is a beat), the biggest damage swing toward the winner
func _deciding(N: Dictionary, L: Array) -> Dictionary:
	var B: Array = []
	var acc: Array = []
	for e in L:
		acc.append(e)
		var b = Bt.beat_of(N, e, acc)
		if b != null:
			B.append(b)
		elif W.f(e, "step") and not W.f(e, "p"):
			B.append({"kind": "step", "k": e.k, "dmg": 0})
	var t := [0, 0]
	for b in B:
		if b.kind == "punch":
			t[int(b.k)] += int(b.dmg)
	if t[0] == 0 and t[1] == 0:
		return {}
	var w: int = 0 if t[0] > t[1] else (1 if t[1] > t[0] else -1)
	var best := -1
	var bs := 0
	for i in B.size():
		if B[i].kind != "punch" or int(B[i].dmg) == 0:
			continue
		var s: int = int(B[i].dmg) if (w < 0 or int(B[i].k) == w) else -int(B[i].dmg)
		if s > bs:
			bs = s
			best = i
	return {} if best < 0 else {"i": best + 1, "b": B[best], "w": w}


## every box Fight4Resolve draws a meeting in (cards, stamp, the number's path) against the men's box
func _off_men() -> int:
	var m: Dictionary = load(RS_PATH).get_script_constant_map()
	var boxes: Array = []
	if m.has("MEET_BOXES"):
		boxes = m.MEET_BOXES
	else:   # main before RESOLVE2: the two cards at (X_L | X_R, Y), 150 x 222 at scale 1.06, the number from y - 30
		for x in [m.X_L, m.X_R]:
			boxes.append(Rect2(Vector2(x, m.Y), m.CARD * 1.06))
		boxes.append(Rect2(Vector2(930, m.Y - 115), Vector2(110, 80)))
	var n := 0
	for r in boxes:
		if (r as Rect2).intersects(MEN):
			n += 1
			_say("ON_MEN %s" % str(r))
	return n


func _say(msg: String) -> void:
	bad += 1
	if bad <= 14:
		print(msg)
