extends RefCounted
## NARRATE7 (S597, METHOD: "the WHY comes from the rules, not from the log"): the narrator WORDS the rules' own record - the .exe
## copy of proto/twohands/narrate7.js, line for line. The rules (F4Cause.gd = fight4_rules.mjs causeOf) write what decided each
## exchange on its lead line (cause) and what each punch's dice met (c); this turns them into the WHY (two lines at most), the
## hurt-choice line, the net headline, the third-person NEXT rule and the round story (one pattern, one turning point, one plan).
## TWO HOMES OF ONE THING: change both the same day; tests/fight4_narrate_test.gd must show 0 differences.

const W := preload("res://scripts/rules/fight4/F4NarrateWords.gd")

const DEFW := {"block_head": "blocked high", "block_body": "blocked low", "slip": "slipped", "roll": "rolled", "back": "stepped back", "in": "stepped in", "cover": "covered up"}
const DEFN := {"block_head": "high block", "block_body": "low block", "slip": "slip", "roll": "roll", "cover": "cover", "guard": "guard", "back": "step back", "in": "step in"}
const TOPW := {"counter": "a counter", "he is punching": "he was punching too", "he is hurt": "he was already hurt", "he has no stamina": "he had no stamina", "the ropes": "he was on the ropes",
	"behind the jab": "behind the jab", "after the body punch": "after the body punch", "at full reach": "at full reach", "guard broken": "his guard was broken", "the press": "the press",
	"he moved into it": "he moved into it", "fresh": "still fresh", "the lead holds": "the lead held", "body work": "body work"}
const RULE3 := {"the knockdown": "a knockdown takes the lead", "the critical hit": "a crit takes the lead", "made him miss and countered": "{W} made {o} miss and countered, so the lead is {hs}",
	"he made him miss": "{W} made {o} miss, so the lead is {hs}", "the faster man after the break": "after a tie-up the faster man leads", "he broke the guard": "{W} broke the guard, so {he} {keeps} the lead",
	"he hit air": "punches that only hit air lose the lead", "his jab won it": "a jab that lands in the trade takes the lead", "a missed heavy punch": "a missed heavy punch loses the lead",
	"more of his punches landed than were stopped": "{W} landed more than {o2} stopped, so {he} {keeps} the lead", "more were stopped than landed": "more stopped than landed: the lead goes over",
	"he landed more": "the man who lands more leads", "level: it changes hands": "level: the lead changes hands", "a clean punch landed": "{W} landed clean, so {he} {keeps} the lead",
	"he threw nothing": "throwing nothing loses the lead", "every punch was stopped": "{W} stopped every punch, so {he} {takes} the lead", "the trade landed": "{W} landed the trade punch, so {he} {takes} the lead",
	"he keeps it": "nothing decided it: the lead stays", "his heaviest punch was stopped": "his heaviest punch was stopped: the lead goes over",
	"he has led long enough": "a long run of leads ends: the lead goes over"}
const BEATS := {"slip": "hooks and uppercuts - he slips straight punches", "roll": "straight punches - he rolls under hooks", "block_head": "go to the body - his gloves stay high", "block_body": "go upstairs - his gloves stay low",
	"back": "step in before you punch - he steps back", "guard": "feint first - his guard is up", "cover": "go to the body - he covers up"}
const DEFS := ["slip", "roll", "block_head", "block_body", "back", "in", "cover"]


static func _him(N: Dictionary, k) -> String:
	return "you" if W.me(N, k) else "him"


static func _his(N: Dictionary, k) -> String:
	return "your" if W.me(N, k) else "his"


static func _are(N: Dictionary, k) -> String:
	return "are" if W.me(N, k) else "is"


static func _land(x: Dictionary) -> bool:
	return x.get("res") == "hit" or x.get("res") == "crit"


static func _pn(N: Dictionary, id) -> String:
	return str(N.CARDS[id].n) if id != null and N.CARDS.has(id) else W.js(id)


static func _ln(N: Dictionary, x: Dictionary) -> String:
	return "%s %s" % [W.whose(N, x.by), _pn(N, x.id)]


## "2 of your punches" when one defence stopped several, else the punch
static func _many(N: Dictionary, x: Dictionary) -> String:
	return "%s of %s punches" % [W.js(x.n), W.whose(N, x.by)] if int(x.get("n", 0)) > 1 else _ln(N, x)


## one record -> [words, voice key]
static func word_of(N: Dictionary, x: Dictionary) -> Array:
	var c: Dictionary = W.card(N, x.get("id"))
	var a: String = str(x.get("a", ""))
	var gb: String = (", and %s guard broke" % _his(N, x.d)) if W.jt(x.get("gb")) else ""
	match str(x.k):
		"def":
			if a == "slip" or a == "roll":
				return ["%s %s %s - a %s." % [W.Who(N, x.d), "rolled under" if a == "roll" else "slipped", _many(N, x), "roll beats hooks" if a == "roll" else "slip beats straight punches"], null]
			if a == "back":
				return ["%s stepped back - %s could not reach." % [W.Who(N, x.d), _ln(N, x)], null]
			if x.get("res") == "checked":
				return ["%s checked %s with %s shin." % [W.Who(N, x.d), _ln(N, x), _his(N, x.d)], "an_guard"]
			if a == "guard":
				return ["%s guard was up - %s hit the gloves." % [W.Whose(N, x.d), _ln(N, x)], "an_guard"]
			if a == "cover":
				return ["%s covered up - %s hit the gloves%s." % [W.Who(N, x.d), _many(N, x), gb], "an_guard"]
			return ["%s %s - %s went %s, right into the gloves%s." % [W.Who(N, x.d), "blocked low" if a == "block_body" else "blocked high", _many(N, x), "to the body" if c.get("zone") == "body" else "to the head", gb], "an_guard"]
		"wrong":
			if a == "slip":
				return ["%s slipped, but %s %s - a slip only beats straight punches." % [W.Who(N, x.d), _ln(N, x), "came from below" if c.get("line") == "up" else "was a kick" if c.get("line") == "kick" else "came round the side"], "an_wrong_slip"]
			if a == "roll":
				return ["%s rolled, but %s came %s - a roll only beats hooks." % [W.Who(N, x.d), _ln(N, x), "from below" if c.get("line") == "up" else "straight"], "an_wrong_roll"]
			if a == "block_head":
				return ["%s blocked high - %s went %s, under the gloves." % [W.Who(N, x.d), _ln(N, x), "to the legs" if c.get("zone") == "legs" else "to the body"], "an_wrong_block"]
			if a == "block_body":
				return ["%s blocked low - %s went upstairs, over the gloves." % [W.Who(N, x.d), _ln(N, x)], "an_wrong_low"]
			if a == "back":
				return ["%s stepped back - %s still reached." % [W.Who(N, x.d), _ln(N, x)], null]
			if a == "in":
				return ["%s stepped in - right onto %s." % [W.Who(N, x.d), _ln(N, x)], null]
			return ["%s %s - it does not stop %s." % [W.Who(N, x.d), DEFW.get(a, a), _ln(N, x)], null]
		"open":
			if a == "caught_back" or a == "caught_in":
				return ["%s tried to step %s and %s caught - %s came in clean." % [W.Who(N, x.d), "in" if a == "caught_in" else "back", "were" if W.me(N, x.d) else "was", _ln(N, x)], null]
			if a == "caught_clinch":
				return ["%s tried to tie %s up and missed - %s came in clean." % [W.Who(N, x.d), _him(N, x.by), _ln(N, x)], null]
			if a == "clinch":
				return ["%s went for the tie-up - %s landed first." % [W.Who(N, x.d), _ln(N, x)], null]
			if a == "bit":
				return ["%s bit on the feint - %s came in clean." % [W.Who(N, x.d), _ln(N, x)], "an_feint"]
			if a == "broken":
				return ["%s guard was broken - nothing stopped %s." % [W.Whose(N, x.d), _ln(N, x)], null]
			return ["%s took it with no defence - %s came in clean." % [W.Who(N, x.d), _ln(N, x)], null]
		"counter":
			if _land(x):
				return ["%s countered with %s %s - a counter is a free punch after a miss." % [W.Who(N, x.by), _his(N, x.by), _pn(N, x.id)], "an_counter"]
			return ["%s countered with %s %s, but it %s." % [W.Who(N, x.by), _his(N, x.by), _pn(N, x.id), "was blocked" if x.get("res") == "blocked" else "was slipped" if x.get("res") == "slipped" else "missed"], "an_counter"]
		"trade":
			if W.jt(x.get("into")):
				return ["%s punched back instead of defending - %s landed into it." % [W.Who(N, x.d), _ln(N, x)], "an_trade_crit" if x.get("res") == "crit" else "an_trade"]
			return ["%s punched back with %s %s and it landed." % [W.Who(N, x.by), _his(N, x.by), _pn(N, x.id)], "an_trade"]
		"feint":
			if W.jt(x.get("bit")):
				return ["%s %s was a feint - %s %s at nothing, and the real punches came free." % [W.Whose(N, x.by), _pn(N, x.id), W.who(N, 1 - int(x.by)), "rolled" if a == "roll" else "slipped"], "an_feint"]
			return ["%s did not bite on %s feint." % [W.Who(N, 1 - int(x.by)), W.whose(N, x.by)], null]
		"range":
			if x.get("how") == "jam":
				return [W.cap("%s was jammed - too close to kick." % _ln(N, x)), null]
			if x.get("how") == "smother":
				return ["%s %s was smothered - a straight punch is weak at Close." % [W.Whose(N, x.by), _pn(N, x.id)], null]
			return ["%s %s fell short - out of its reach." % [W.Whose(N, x.by), _pn(N, x.id)], null]
		"tired":
			var s: String = "%s %s" % [W.Who(N, x.w), _are(N, x.w)]
			if W.jt(x.get("cut")):
				return ["%s out of stamina - the combination stopped there." % s, "an_tired"]
			if W.jt(x.get("def")):
				return ["%s tired (stamina %s) - %s hands dropped and the punch got in." % [s, W.js(x.st), _his(N, x.w)], "an_tired"]
			if W.jt(x.get("id")):
				return ["%s tired (stamina %s) - %s %s missed; tired punches land less." % [s, W.js(x.st), _his(N, x.w), _pn(N, x.id)], "an_tired"]
			return ["%s out of gas (stamina %s) - %s punches land less and %s hands drop%s." % [s, W.js(x.st), _his(N, x.w), _his(N, x.w), "" if W.me(N, x.w) else ": make him work"], "an_tired"]
		"hurt":
			if W.jt(x.get("kd")):
				return ["%s head was already hurt - a crit there puts a man down." % W.Whose(N, x.w), "an_kd_hurt"]
			return ["%s %s is hurt now - a crit there can drop %s." % [W.Whose(N, x.w), W.js(x.z), _him(N, x.w)], "an_hurt"]
		"tie":
			if W.jt(x.get("held")):
				return ["%s tied %s up to stop the punches." % [W.Who(N, x.w), _him(N, 1 - int(x.w))], null]
			return ["%s tried to tie %s up and missed." % [W.Who(N, x.w), _him(N, 1 - int(x.w))], null]
		"odds":
			if W.jt(x.get("p")):
				return ["%s %s stops %s%% - this time %s came through." % [W.Whose(N, x.d), DEFN.get(a, "defence"), W.js(x.p), _ln(N, x)], null]
			return [W.cap("%s missed - it lands %s%% of the time." % [_ln(N, x), W.js(x.h)]), null]
		"crit":
			var tp: String = str(x.get("top", ""))
			return ["%s %s crit - a %s%% chance%s." % [W.Whose(N, x.by), _pn(N, x.id), W.js(x.cr), (", " + TOPW[tp]) if tp != "" and TOPW.has(tp) else ""], null]
		"quiet":
			return ["No punch thrown - %s %s a breath." % [W.who(N, x.by), "take" if W.me(N, x.by) else "takes"], null]
	return ["", null]


static func _pair(x: Dictionary, y) -> bool:
	if y == null or y.k != "counter":
		return false
	return (x.k == "def" and y.by == x.get("d")) or (x.k == "feint" and not W.jt(x.get("bit")) and y.by == 1 - int(x.by))


## THE WHY: line 1 = the top cause (a defence, or a feint he did not bite on, and the counter it opened read as one), line 2 = the next
static func cause_why(N: Dictionary, cz: Array) -> Dictionary:
	if cz.is_empty():
		return {"text": "", "key": null, "tip": "", "sub": ""}
	var a: Dictionary = cz[0]
	var b = cz[1] if cz.size() > 1 else null
	var wa: Array = word_of(N, a)
	var t: String = wa[0]
	var key = wa[1]
	var rest: Array = cz.slice(1)
	var f = a if _pair(a, b) else (b if b != null and _pair(b, a) else null)
	if f != null:
		var g: Dictionary = b if is_same(f, a) else a
		var ft: String = word_of(N, f)[0]
		if ft.ends_with("."):
			ft = ft.substr(0, ft.length() - 1)
		t = ft + " - and %s %s was a free counter%s." % [_his(N, g.by), _pn(N, g.id), "" if _land(g) else ", but it missed"]
		key = "an_counter"
		rest = cz.slice(2)
	return {"text": t, "key": key, "tip": "", "sub": word_of(N, rest[0])[0] if not rest.is_empty() else ""}


## a punch line's own record as a cause (what its dice met) - the hurt choice's line, before he clicks
static func fact_cause(e: Dictionary) -> Dictionary:
	var c: Dictionary = e.get("c", {})
	var A: int = int(e.k)
	var b: Dictionary = {"by": A, "id": e.get("id"), "res": e.get("res"), "dmg": e.get("dmg"), "d": 1 - A}
	var ca: String = str(c.get("a", ""))
	if ca == "counter":
		b.k = "counter"
	elif W.jt(c.get("p")):
		b.k = "odds"
		b.a = ca
		b.p = c.p
	elif ca == "trade":
		b.k = "trade"
		b.into = 1
	elif DEFS.has(ca) and not W.jt(c.get("bk")):
		b.k = "wrong"
		b.a = ca
	else:
		b.k = "open"
		b.a = "broken" if W.jt(c.get("bk")) else (ca if ca != "" else "none")
	return b


static func hurt_why(N: Dictionary, e) -> String:
	if e == null or not W.f(e, "p") or not (e.get("c") is Dictionary) or not (e.get("res") == "crit" or W.jt(e.c.get("hu"))):
		return ""
	return word_of(N, fact_cause(e))[0]


## the net headline: who did more damage, both numbers named (RESOLVE3, owner on "IRON WINS IT - 5 TO 3 DAMAGE": "what does that mean")
static func net_head(N: Dictionary, took: Array) -> String:
	if took[0] == 0 and took[1] == 0:
		return ""
	if took[0] == took[1]:
		return "EVEN: %d DAMAGE EACH" % took[0]
	var w: int = 0 if took[0] < took[1] else 1
	var l: int = 1 - w
	return "[[%d|%s DID MORE DAMAGE]]: %d TO %s %d" % [w, "YOU" if W.me(N, w) else str(N.names[w]).to_upper(), took[l], "YOUR" if W.me(N, l) else str(N.names[l]).to_upper() + "'S", took[w]]


## NEXT: the lead rule the rules applied, in the third person with the winner's name
static func rule3(N: Dictionary, ld: Dictionary) -> String:
	var r: String = str(RULE3.get(str(ld.get("why", "")), ""))
	if r == "":
		return ""
	var L: int = int(ld.lead)
	var y: bool = W.me(N, L)
	return r.replace("{W}", W.who(N, L)).replace("{o2}", W.who(N, 1 - L)).replace("{o}", _him(N, 1 - L)).replace("{hs}", "yours" if y else "his").replace("{he}", "you" if y else "he").replace("{keeps}", "keep" if y else "keeps").replace("{takes}", "take" if y else "takes")


static func _ben(x: Dictionary) -> int:
	match str(x.k):
		"def":
			return int(x.d)
		"wrong", "open", "counter", "trade", "crit":
			return int(x.by)
		"feint":
			return int(x.by) if W.jt(x.get("bit")) else 1 - int(x.by)
		"range":
			return 1 - int(x.by)
		"tired", "hurt":
			return 1 - int(x.w)
		"tie":
			return int(x.w)
		"odds":
			return int(x.by) if _land(x) else (int(x.d) if x.get("d") != null else 1 - int(x.by))
	return -1


static func book_cause(N: Dictionary, cz) -> void:
	if not (cz is Array) or cz.is_empty():
		return
	var x: Dictionary = cz[0]
	var b: int = _ben(x)
	if b < 0:
		return
	if not N.rs.has("cz"):
		N.rs.cz = []
	N.rs.cz.append("%s|%d|%s" % [x.k, b, str(x.get("a", "")) if x.k == "def" or x.k == "wrong" else ""])


static func _pat(N: Dictionary, kind: String, b: int, a: String) -> String:
	match kind:
		"def":
			return "%s stopped {n} attacks with %s %s." % [W.Who(N, b), _his(N, b), DEFN.get(a, "defence")]
		"wrong":
			return "{n} times %s picked the wrong defence (%s) and %s found the gap." % [W.who(N, 1 - b), DEFN.get(a, a), W.who(N, b)]
		"open":
			return "%s took {n} with no defence." % W.Who(N, 1 - b)
		"counter":
			return "%s countered {n} times off misses." % W.Who(N, b)
		"trade":
			return "%s won {n} trades." % W.Who(N, b)
		"feint":
			return "%s won {n} exchanges with the feint." % W.Who(N, b)
		"range":
			return "{n} of %s attacks fell short." % W.whose(N, 1 - b)
		"tired":
			return "%s ran out of gas {n} times." % W.Who(N, 1 - b)
		"hurt":
			return "%s %s hurt {n} times." % [W.Who(N, 1 - b), "were" if W.me(N, 1 - b) else "was"]
		"tie":
			return "%s held {n} times to stop the punches." % W.Who(N, b)
		"odds":
			return "The dice went %s way {n} times." % W.whose(N, b)
		"crit":
			return "%s landed {n} crits." % W.Who(N, b)
	return ""


## the round's pattern: the most common deciding cause (2 or more), the round's winner first among equals; null when none
static func pattern(N: Dictionary, w: int):
	var n: Dictionary = {}
	for k in N.rs.get("cz", []):
		n[k] = int(n.get(k, 0)) + 1
	var best = null
	for k in n:
		var b: int = int(str(k).split("|")[1])
		var s: int = n[k] * 10 + (1 if b == w else 0)
		if n[k] >= 2 and (best == null or s > best[1]):
			best = [k, s, n[k]]
	if best == null:
		return null
	var parts: PackedStringArray = str(best[0]).split("|")
	return {"kind": parts[0], "b": int(parts[1]), "a": parts[2], "n": best[2], "text": W.cap(_pat(N, parts[0], int(parts[1]), parts[2]).replace("{n}", str(best[2])))}


## the round's plan: what to do next round
static func plan(N: Dictionary, e: Dictionary, pat, adv: String, w: int) -> String:
	if N.get("spec", false):
		return ""
	var o: int = 1 - int(N.me)
	var S: Array = e.get("s", []) if e.get("s") is Array else []
	var tr = N.TUNE.get("tired")
	if S.size() > o and tr != null and S[o][2] <= tr:
		return "Next round: %s is at stamina %s - make him work: step back and counter." % [N.names[o], W.js(S[o][2])]
	if pat != null and pat.b == o and pat.kind == "def" and BEATS.has(pat.a):
		return "Next round: %s." % BEATS[pat.a]
	if pat != null and pat.b == o and (pat.kind == "wrong" or pat.kind == "open"):
		return "Next round: change your defence - he keeps finding the gap."
	if pat != null and pat.b == o and pat.kind == "counter":
		return "Next round: shorter combinations - he counters your misses."
	if adv != "" and not (w == o and adv.begins_with("Keep going")):
		return adv
	if S.size() > int(N.me) and tr != null and S[N.me][2] <= tr:
		return "Next round: you are at stamina %s - take a breath when you lead." % W.js(S[N.me][2])
	return ""
