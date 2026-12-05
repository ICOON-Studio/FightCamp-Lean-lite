extends SceneTree
## RESOLVE1 (S597, absorbs NARRATE8 items 1-2): THE NARRATOR ADDS UP, AND NEVER REPEATS ITSELF - the .exe half
## (the web half: node proto/twohands/tools/narrate_check.mjs, the same bouts and the same three checks).
## Feeds the narrate.json bouts' seeded logs through F4Narrate.feed (the booth's routing) and at every exchange's verdict checks:
##   SUM    the beats the resolve plays (F4NarrateBeat, one per punch) add up to the headline's damage, both men
##   REPEAT no WHY sentence repeats word for word inside one round
##   CONTRA an EVEN TRADE never reads as one man's clean punch alone; a headline winner always dealt damage
## Godot --headless --audio-driver Dummy --path . --script res://tests/fight4_resolve_test.gd

const D := preload("res://scripts/rules/fight4/F4Data.gd")
const NR := preload("res://scripts/rules/fight4/F4Narrate.gd")
const W := preload("res://scripts/rules/fight4/F4NarrateWords.gd")
const Bt := preload("res://scripts/rules/fight4/F4NarrateBeat.gd")

var _files := {}
var bad := 0


func _initialize() -> void:
	var fx = D.norm(JSON.parse_string(FileAccess.get_file_as_string("res://tests/fixtures/fight4/narrate.json")))
	var bouts := 0
	var seeded := 0
	var verdicts := 0
	var sum_bad := 0
	var rep := 0
	var contra := 0
	var beats := 0
	for b in fx.bouts:
		bouts += 1
		if b.src.size() > 1:
			seeded += 1
		var log: Array = _log_of(b.src)
		var S: Dictionary = NR.session({"names": b.names, "ids": b.ids, "me": b.me, "TUNE": b.TUNE, "have": null})
		var acc: Array = []
		var whys := {}
		for e in log:
			var o: Dictionary = NR.feed(S, e)
			if o.t == "round":
				acc = []
				whys = {}
				continue
			if o.t != "line":
				continue
			acc.append(e)
			if not o.has("ex"):
				continue
			var B: Array = Bt.beats_of(S.N, acc)
			beats += B.size()
			var d: Array = Bt.dealt(B)
			var head: String = W.plain(o.ex.pbp.text)
			var h: Array = head_nums(S.N, head)
			var why: String = W.plain(o.ex.row.why)
			verdicts += 1
			acc = []
			var sum_ok: bool = (h[0] == d[0] and h[1] == d[1]) if not h.is_empty() else (d[0] == 0 and d[1] == 0)
			if not sum_ok:
				sum_bad += 1
				_say("SUM %s r%s x%s: headline \"%s\" beats %d/%d" % [b.name, W.js(e.r), W.js(e.x), head, d[0], d[1]])
			if why != "":
				if whys.has(why):
					rep += 1
					_say("REPEAT %s r%s x%s: \"%s\"" % [b.name, W.js(e.r), W.js(e.x), why])
				whys[why] = 1
			var even: bool = h.is_empty() or h[0] == h[1]
			var loser: int = -1 if even else (0 if h[0] < h[1] else 1)
			if (even and (why.ends_with(" came in clean.") or W.t("\\blanded clean\\b", why))) or (loser >= 0 and d[1 - loser] == 0):
				contra += 1
				_say("CONTRA %s r%s x%s: \"%s\" / \"%s\"" % [b.name, W.js(e.r), W.js(e.x), head, why])
	var ok: bool = sum_bad == 0 and rep == 0 and contra == 0 and seeded >= 50
	print("FIGHT4_RESOLVE %s bouts=%d seeded=%d verdicts=%d beats=%d sum_bad=%d why_repeats=%d contradictions=%d" % ["PASS" if ok else "FAIL", bouts, seeded, verdicts, beats, sum_bad, rep, contra])
	quit(0 if ok else 1)


## the headline's numbers as [dealt by 0, dealt by 1] ("IRON DID MORE DAMAGE: 16 TO YOUR 6": the winner's number first)
static func head_nums(N: Dictionary, t: String) -> Array:
	var ev := W.rx("^EVEN: (\\d+) DAMAGE EACH$").search(t)
	if ev != null:
		return [int(ev.get_string(1)), int(ev.get_string(1))]
	var m := W.rx("DID MORE DAMAGE: (\\d+) TO .+ (\\d+)$").search(t)
	if m == null:
		return []
	var a: int = int(m.get_string(1))
	var b: int = int(m.get_string(2))
	var w: int = -1
	if t.begins_with("YOU DID "):
		w = int(N.me)
	else:
		for i in 2:
			if t.begins_with(str(N.names[i]).to_upper() + " DID "):
				w = i
	return [a, b] if w == 0 else [b, a]


func _log_of(src: Array) -> Array:
	var path: String = "res://" + str(src[0])
	if not _files.has(path):
		_files[path] = D.norm(JSON.parse_string(FileAccess.get_file_as_string(path)))
	var j: Dictionary = _files[path]
	return j.bouts[src[1]].log if src.size() > 1 else j.log


func _say(msg: String) -> void:
	bad += 1
	if bad <= 12:
		print(msg)
