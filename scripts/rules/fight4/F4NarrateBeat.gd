extends RefCounted
## RESOLVE1 (S597): ONE BEAT, ONE LINE - the .exe twin of proto/twohands/narrate_beat.js, word for word (tests/fight4_narrate_test.gd
## compares every beat against narrate.json). The owner (4 Dec): "i want the text/narration to appear as it happens , how about you
## you play each beat and each to card are resolved like hearthstone does with animating the cards".
## A beat is one punch line of the rules' log (plus a feint and a knockdown): who threw which card, what the other man answered (the
## rules' own record e.c.a, else his "answers:" line), the stamp, the damage number and the ringside call for THIS beat
## ("IRON HITS YOU WITH THE JAB FOR 5"). Pure words: Fight4Resolve.gd draws it.

const W := preload("res://scripts/rules/fight4/F4NarrateWords.gd")

const ANS_A := {"slip": ["Slip", "slip"], "roll": ["Roll", "roll"], "block_head": ["Block high", "blockhigh"], "block_body": ["Block low", "blocklow"],
	"back": ["Step back", "back"], "in": ["Step in", "stepin"], "cover": ["Cover up", "guard"], "guard": ["Guard", "guard"], "trade": ["Trade", "cross"],
	"clinch": ["Clinch", "clinch"], "none": ["No defence", "takeit"], "counter": ["Open", "takeit"], "bit": ["Bit the feint", "feint"],
	"caught_clinch": ["Clinch", "clinch"], "caught_back": ["Step back", "back"], "caught_in": ["Step in", "stepin"], "broken": ["Guard broken", "takeit"]}
const ANS_T := {"Slip": "slip", "Roll": "roll", "Block high": "block_head", "Block low": "block_body", "Trade": "trade", "Clinch": "clinch",
	"takes it": "none", "Step back": "back", "Step in": "in", "Cover up": "cover"}
const TONE := {"LANDED": "land", "CRIT": "crit", "TRADE": "trade", "BLOCKED": "stop", "CHECKED": "stop", "JAMMED": "stop", "SLIPPED": "dodge",
	"ROLLED": "dodge", "MISSED": "miss", "SHORT": "miss", "FEINT": "feint", "DOWN": "kd"}


static func _subj(N: Dictionary, k: int) -> String:
	return "YOU" if W.me(N, k) else str(N.names[k]).to_upper()


static func _obj(N: Dictionary, k: int) -> String:
	return "YOU" if W.me(N, k) else ("HIM" if W.me(N, 1 - k) else str(N.names[k]).to_upper())


static func _poss(N: Dictionary, k: int) -> String:
	return "YOUR" if W.me(N, k) else ("HIS" if W.me(N, 1 - k) else str(N.names[k]).to_upper() + "'S")


static func _poss0(N: Dictionary, k: int) -> String:
	return "YOUR" if W.me(N, k) else str(N.names[k]).to_upper() + "'S"


static func _v(N: Dictionary, k: int, you: String, he: String) -> String:
	return you if W.me(N, k) else he


static func _cn(N: Dictionary, id) -> String:
	var c: Dictionary = W.card(N, id)
	return str(c.get("n", id if W.jt(id) else "punch")).to_upper()


## his answer this exchange, from the lines so far ("Iron answers: Trade, Check Hook" -> trade)
static func answer_of(N: Dictionary, L: Array, k: int) -> String:
	for l in L:
		var m := W.rx("^(.+?) answers: ([^,(]+)").search(W.tx(l))
		if m != null and N.names.find(m.get_string(1)) == k:
			return ANS_T.get(m.get_string(2).strip_edges(), "none")
	return ""


## one line of the log -> its beat, or null (a step, an answer, a note). L: this exchange's lines so far (e included)
static func beat_of(N: Dictionary, e: Dictionary, L: Array):
	if W.f(e, "kd"):
		var d: int = 1 - int(e.k)
		return _mk({"kind": "kd", "k": int(e.k), "d": d, "id": "", "ans": "", "ansArt": "", "stamp": "DOWN", "dmg": 0, "zone": "",
			"words": "%s %s DOWN!" % [_subj(N, d), _v(N, d, "ARE", "IS")]})
	if W.f(e, "feint") and W.f(e, "note") and W.f(e, "id"):
		var k0: int = int(e.k)
		var d0: int = 1 - k0
		var bit: bool = W.f(e, "bit") or W.t("empty air", W.tx(e))
		return _mk({"kind": "feint", "k": k0, "d": d0, "id": e.id, "ans": "Bit the feint" if bit else "Did not bite", "ansArt": "feint" if bit else "guard",
			"stamp": "FEINT", "dmg": 0, "zone": "", "words": "%s %s THE %s - %s %s" % [_subj(N, k0), _v(N, k0, "FEINT", "FEINTS"), _cn(N, e.id), _subj(N, d0),
			_v(N, d0, "BITE", "BITES") if bit else _v(N, d0, "DO NOT BITE", "DOES NOT BITE")]})
	if not W.f(e, "p"):
		return null
	var k: int = int(e.k)
	var dd: int = 1 - k
	var c: Dictionary = W.card(N, e.get("id"))
	var cr: Dictionary = e.c if e.get("c") is Dictionary else {}
	var a: String = "broken" if W.f(cr, "bk") else (str(cr.a) if W.f(cr, "a") else "")
	var A: int = k
	for l in L:
		if l.get("lk") != null:
			A = int(l.lk)
			break
	if a == "":
		if k == A:
			a = answer_of(N, L, dd)
		if a == "":
			a = "none"
	var aa: Array = ANS_A.get(a, ["No defence", "takeit"])
	var res: String = str(e.get("res", ""))
	var land: bool = res == "hit" or res == "crit"
	var S := _subj(N, k)
	var O := _obj(N, dd)
	var Dn := _subj(N, dd)
	var P := _poss(N, k)
	var CC := _cn(N, e.get("id"))
	var stamp := ""
	var words := ""
	if res == "crit":
		stamp = "CRIT"
		words = "%s %s %s WITH THE %s" % [S, _v(N, k, "ROCK", "ROCKS"), O, CC]
	elif res == "hit":
		stamp = "TRADE" if a == "trade" else "LANDED"
		words = "%s %s %s WITH THE %s" % [S, _v(N, k, "HIT", "HITS"), O, CC]
	elif res == "blocked":
		stamp = "BLOCKED"
		words = "%s %s %s %s%s" % [Dn, _v(N, dd, "BLOCK", "BLOCKS"), P, CC, " - THE GUARD BREAKS" if W.t("HIS GUARD BREAKS", W.tx(e)) else ""]
	elif res == "slipped" and str(c.get("line", "")) == "hook":
		stamp = "ROLLED"
		words = "%s %s UNDER %s %s" % [Dn, _v(N, dd, "ROLL", "ROLLS"), P, CC]
	elif res == "slipped":
		stamp = "SLIPPED"
		words = "%s %s %s %s" % [Dn, _v(N, dd, "SLIP", "SLIPS"), P, CC]
	elif res == "short":
		stamp = "SHORT"
		words = "%s %s FALLS SHORT" % [_poss0(N, k), CC]
	elif res == "jammed":
		stamp = "JAMMED"
		words = "%s %s %s %s" % [Dn, _v(N, dd, "JAM", "JAMS"), P, CC]
	elif res == "checked":
		stamp = "CHECKED"
		words = "%s %s %s %s" % [Dn, _v(N, dd, "CHECK", "CHECKS"), P, CC]
	else:
		stamp = "MISSED"
		words = "%s %s WITH THE %s" % [S, _v(N, k, "MISS", "MISSES"), CC]
	return _mk({"kind": "punch", "k": k, "d": dd, "id": e.id, "ans": aa[0], "ansArt": aa[1], "stamp": stamp,
		"dmg": int(e.get("dmg", 0)) if land and e.get("dmg") != null else 0, "zone": str(c.get("zone", "head")) if land else "", "words": words})


static func _mk(b: Dictionary) -> Dictionary:
	b.tone = TONE.get(b.stamp, "miss")
	b.num = str(b.dmg) if int(b.dmg) != 0 else ""
	b.rest = "TO THE " + str(b.zone).to_upper() if int(b.dmg) != 0 else ""
	b.text = "%s FOR %s %s" % [b.words, b.num, b.rest] if b.num != "" else b.words
	return b


## every beat of one exchange's lines, in order (the tests add them up against the headline)
static func beats_of(N: Dictionary, L: Array) -> Array:
	var out: Array = []
	var acc: Array = []
	for e in L:
		acc.append(e)
		var b = beat_of(N, e, acc)
		if b != null:
			out.append(b)
	return out


## the damage each man DEALT in these beats: [by 0, by 1]
static func dealt(B: Array) -> Array:
	var t := [0, 0]
	for b in B:
		if b.kind == "punch":
			t[int(b.k)] += int(b.dmg)
	return t
