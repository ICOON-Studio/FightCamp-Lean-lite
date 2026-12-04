extends SceneTree
## NARREXE1 (S597): the .exe's narrator (scripts/rules/fight4/F4Narrate*.gd) says EXACTLY what the web page's narrate4.js says.
## tests/fixtures/fight4/narrate.json (made by node proto/twohands/tools/narrate4_dump.mjs) holds narrate4.js's every output for
## 79 recorded bouts (the fightnet1 bout both sides, the silk_iron_30 replay, the default + edge fixture bouts); this feeds the same
## log lines to F4Narrate.feed and compares every output (headline, chain, WHY, NEXT, tag, row, round story, fight story, voice keys).
## Also the BANK and the CAST, key for key. Two homes of one thing: a word changed in one must change in the other.
## Godot --headless --audio-driver Dummy --path . --script res://tests/fight4_narrate_test.gd

const D := preload("res://scripts/rules/fight4/F4Data.gd")
const NR := preload("res://scripts/rules/fight4/F4Narrate.gd")
const W := preload("res://scripts/rules/fight4/F4NarrateWords.gd")

var failures := 0
var outputs := 0
var shown := 0
var _files := {}


func _initialize() -> void:
	var t0: int = Time.get_ticks_msec()
	var fx = D.norm(JSON.parse_string(FileAccess.get_file_as_string("res://tests/fixtures/fight4/narrate.json")))
	if typeof(fx) != TYPE_DICTIONARY:
		_fail("narrate.json missing - run node proto/twohands/tools/narrate4_dump.mjs")
		quit(1)
		return
	if not same(fx.BANK, W.BANK):
		_fail("BANK differs from narrate4.js BANK")
	if not same(fx.CAST, W.CAST):
		_fail("CAST differs from narrate4.js CAST")
	for b in fx.bouts:
		_bout(b)
	print("FIGHT4_NARRATE failures=%d bouts=%d outputs=%d (%d ms)" % [failures, fx.bouts.size(), outputs, Time.get_ticks_msec() - t0])
	quit(1 if failures > 0 else 0)


func _fail(msg: String) -> void:
	failures += 1
	if shown < 25:
		shown += 1
		print("FAIL ", msg)


func _log_of(src: Array) -> Array:
	var path: String = "res://" + str(src[0])
	if not _files.has(path):
		_files[path] = D.norm(JSON.parse_string(FileAccess.get_file_as_string(path)))
	var j: Dictionary = _files[path]
	return j.bouts[src[1]].log if src.size() > 1 else j.log


static func pv(v):
	return {"key": v.key, "i": v.i, "file": v.file, "text": v.text} if v != null else null


static func project(o: Dictionary) -> Dictionary:
	match o.t:
		"round":
			return {"t": "round", "pbp": {"k": o.pbp.k, "text": o.pbp.text, "voice": pv(o.pbp.voice), "voice2": pv(o.pbp.voice2)},
				"an": {"key": o.an.key, "text": o.an.text, "voice": pv(o.an.voice)}, "story": o.story, "adv": o.adv}
		"end":
			return {"t": "end", "lines": o.lines, "voice": o.voice.map(func(v): return pv(v))}
		"corner":
			return {"t": "corner"}
	var b = o.b
	var r: Dictionary = {"t": "line", "beat": o.get("beat"), "b": {"k": b.k, "text": b.text, "key": b.key, "icon": b.icon, "big": 1 if W.jt(b.big) else 0, "voice": pv(b.voice)} if b != null else null}
	if o.has("part"):
		var x: Dictionary = o.part
		r.part = {"k": x.k, "last": x.last, "why": x.why, "text": x.text, "chain": x.chain, "icon": x.icon}   # NARRATE7: the hurt-choice WHY
	if o.has("ex"):
		var x: Dictionary = o.ex
		r.ex = {"pbp": {"k": x.pbp.k, "text": x.pbp.text, "hero": x.pbp.hero, "key": x.pbp.key, "icon": x.pbp.icon, "chain": x.pbp.chain, "side": x.pbp.side, "total": x.pbp.total, "voice": pv(x.pbp.voice)},
			"an": {"text": x.an.text, "key": x.an.key, "tip": x.an.tip if W.jt(x.an.tip) else "", "sub": x.an.get("sub", ""), "voice": pv(x.an.voice)}, "next": x.next, "rule": x.rule, "tag": x.tag, "row": x.row, "last": x.last}
	return r


func _bout(b: Dictionary) -> void:
	var log: Array = _log_of(b.src)
	var S: Dictionary = NR.session({"names": b.names, "ids": b.ids, "me": b.me, "TUNE": b.TUNE, "have": null})
	if log.size() != b.out.size():
		_fail("%s: %d log lines, %d JS outputs" % [b.name, log.size(), b.out.size()])
		return
	for i in log.size():
		outputs += 1
		var got: Dictionary = project(NR.feed(S, log[i]))
		if not same(got, b.out[i]):
			_fail("%s line %d (%s)\n   JS: %s\n   GD: %s" % [b.name, i, W.tx(log[i]), JSON.stringify(b.out[i], "", true), JSON.stringify(got, "", true)])
			return
	if not same(S.N.spoke, b.spoke):
		_fail("%s: the voice record differs" % b.name)


## numbers as numbers (int 3 == float 3.0), everything else exact
static func same(a, b) -> bool:
	if typeof(a) == TYPE_ARRAY or typeof(b) == TYPE_ARRAY:
		if typeof(a) != TYPE_ARRAY or typeof(b) != TYPE_ARRAY or a.size() != b.size():
			return false
		for i in a.size():
			if not same(a[i], b[i]):
				return false
		return true
	if typeof(a) == TYPE_DICTIONARY or typeof(b) == TYPE_DICTIONARY:
		if typeof(a) != TYPE_DICTIONARY or typeof(b) != TYPE_DICTIONARY or a.size() != b.size():
			return false
		for k in a:
			if not b.has(k) or not same(a[k], b[k]):
				return false
		return true
	if (typeof(a) == TYPE_INT or typeof(a) == TYPE_FLOAT) and (typeof(b) == TYPE_INT or typeof(b) == TYPE_FLOAT):
		return float(a) == float(b)
	return a == b
