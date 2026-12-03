extends RefCounted
## REPLAY3D1 (S597): a finished card fight's log -> the beat list the 3D ring already plays (BeatFire's keys: t, who "a"|"b",
## move, result lands|blocked|misses, def, big, knockback, caption). Pure and exact: the same log always gives the same
## beats, so a JS log and the GDScript re-run of it give the same list (tests/fight4_replay3d_test.gd: diff=0). The 3D view
## never decides - every beat is a line the rules already settled.
## Cards with no clip of their own are SHOWN as the nearest clip and listed in STAND_IN (METHOD: FIGHTPLAYER2 - no new
## correction layer in scripts/fight3d; the missing takes are listed, not patched).
## Extra beat moves this list adds (Replay3D handles them, BeatFire never sees them): "bell" (a round ends), "end".

## card -> the fight3d move that shows it (BeatClips.PUNCH / FightStage.CONTACT)
const MOVE := {"jab": "jab", "stiff": "jab", "bjab": "jab", "cross": "cross", "bcross": "body_hook", "hook": "lead_hook",
	"check": "lead_hook", "bhook": "body_hook", "rhook": "rear_hook", "over": "rear_hook", "upper": "rear_uppercut"}
## cards shown by a stand-in clip (what is missing, in words) - docs/REPLAY3D1_RESULT.md lists them
const STAND_IN := {"stiff": "no stiff-jab take: a plain jab", "bjab": "no body-jab take: a jab to the head",
	"bcross": "no body-cross take: the lead body hook", "check": "no check-hook pivot: a plain lead hook",
	"over": "no overhand take: the rear hook"}
## seconds on the replay clock (a fight4 exchange is a few beats; real rounds are not replayed in real time)
const LEAD_S := 0.5        # the lead line before the first punch
const PUNCH_S := 0.48      # between punches of one exchange (BeatClips' combo rhythm: 0.35 - 0.45 s)
const BIG_S := 0.9         # after a crit (the hit reaction plays out)
const STEP_S := 0.7
const CLINCH_S := 2.6
const EX_GAP_S := 1.3      # between exchanges
const KD_S := 8.5          # a knockdown: the fall (2.3 s) + its slow replay (~4 s) + the count's rise
const BELL_S := 3.0
const END_S := 4.0


## {"beats": [...], "rounds": [[round, first beat, last beat]], "seconds": total, "stand_in": {card: n}}
static func build(L: Array, names: Array = ["", ""]) -> Dictionary:
	var beats: Array = []
	var t := 1.0
	var stand: Dictionary = {}
	var rounds: Array = []
	var rd := 1
	var first := 0
	for i in L.size():
		var e: Dictionary = L[i]
		var r := int(e.get("r", rd))
		if e.has("combo"):
			t += LEAD_S
		elif int(e.get("p", 0)) == 1:
			var id := str(e.get("id", ""))
			if STAND_IN.has(id):
				stand[id] = int(stand.get(id, 0)) + 1
			var res := str(e.get("res", ""))
			var b := _beat(t, int(e.get("k", 0)), str(MOVE.get(id, "jab")), i, r)
			b["card"] = id
			b["res"] = res
			match res:
				"hit", "crit":
					b["result"] = "lands"
					b["big"] = res == "crit"
					b["knockback"] = res == "crit"
				"blocked":
					b["result"] = "blocked"
					b["def"] = "block"
				"slipped":
					b["def"] = "slip" if str(MOVE.get(id, "jab")) in ["jab", "cross"] else "weave"
				"short":
					b["def"] = "pull"   # it falls short: he is out of reach
				_:
					b["def"] = "pull"   # a plain miss (the rules' roll): she leans off it
			b["caption"] = "%s: %s - %s" % [_n(names, b.k), str(e.get("id", "")).to_upper(), res.to_upper()]
			b["dmg"] = int(e.get("dmg", 0))
			beats.append(b)
			t += BIG_S if res == "crit" else PUNCH_S
			if _ko_next(L, i):   # the last punch of a knockout: he goes down and stays there
				var c := _beat(t - (BIG_S if res == "crit" else PUNCH_S), 1 - b.k, "count", i, r)
				c["stop"] = "KO"
				beats.append(c)
				t += KD_S * 0.5
		elif int(e.get("kd", 0)) == 1:
			# the knockdown line follows its crit: the count rides the shot's own time (BeatFire reads the shot's contact)
			var at := float(beats[beats.size() - 1].t) if beats.size() else t
			var c := _beat(at, 1 - int(e.get("k", 0)), "count", i, r)
			c["stop"] = "KO" if _ends_here(L, i) else ""
			c["caption"] = "KNOCKDOWN - %s IS DOWN" % _n(names, 1 - int(e.get("k", 0))).to_upper()
			beats.append(c)
			t = at + KD_S
		elif e.has("step"):
			var s := str(e.step)
			if s == "in" or s == "back":
				beats.append(_beat(t, int(e.get("k", 0)), "step_in" if s == "in" else "step_out", i, r))
				t += STEP_S
		elif int(e.get("clinch", 0)) == 1:
			var c := _beat(t, int(e.get("k", 0)), "clinch", i, r)
			c["dur"] = CLINCH_S - 0.4
			c["caption"] = "%s TIES HIM UP" % _n(names, c.k).to_upper()
			beats.append(c)
			t += CLINCH_S
			var br := _beat(t - 0.3, int(e.get("k", 0)), "step_out", i, r)
			br["ref"] = 1   # the referee breaks them: both push off to range (BeatFire)
			beats.append(br)
		elif e.get("lead", null) != null:
			t += EX_GAP_S
		elif int(e.get("round", 0)) == 1:
			var bl := _beat(t, 0, "bell", i, r)
			bl["caption"] = str(e.get("t", "")).get_slice(" - cards", 0)
			bl["score"] = (e.get("v", {}) as Dictionary).get("score", [0, 0])
			beats.append(bl)
			rounds.append([rd, first, beats.size() - 1])
			first = beats.size()
			rd += 1
			t += BELL_S
		elif int(e.get("end", 0)) == 1:
			var en := _beat(t, 0, "end", i, r)
			en["caption"] = str(e.get("t", ""))
			en["score"] = (e.get("v", {}) as Dictionary).get("score", [0, 0])
			beats.append(en)
			t += END_S
	if first < beats.size():
		rounds.append([rd, first, beats.size() - 1])
	return {"beats": beats, "rounds": rounds, "seconds": t, "stand_in": stand}


static func _beat(t: float, k: int, move: String, line: int, r: int) -> Dictionary:
	return {"t": snappedf(t, 0.001), "k": k, "who": "a" if k == 0 else "b", "move": move, "result": "misses", "def": "",
		"big": false, "knockback": false, "caption": "", "line": line, "r": r}


static func _n(names: Array, k: int) -> String:
	return str(names[k]) if k < names.size() and str(names[k]) != "" else ("Red" if k == 0 else "Blue")


## the line after a landed punch says the bout ended there (a knockout or a body-shot stoppage, no knockdown line)
static func _ko_next(L: Array, i: int) -> bool:
	var e: Dictionary = L[i]
	if not (str(e.get("res", "")) in ["hit", "crit"]) or i + 1 >= L.size():
		return false
	var n: Dictionary = L[i + 1]
	return int(n.get("end", 0)) == 1 and (str(n.get("t", "")).contains("knockout") or str(n.get("t", "")).contains("body shot"))


## a knockdown that ends the bout (the knockdown count reached: the end line comes next)
static func _ends_here(L: Array, i: int) -> bool:
	return i + 1 < L.size() and int((L[i + 1] as Dictionary).get("end", 0)) == 1


## the beats that differ between two lists (0 = the same replay); the first difference in words
static func diff(a: Array, b: Array) -> Dictionary:
	var n := 0
	var first := ""
	for i in maxi(a.size(), b.size()):
		var x: Dictionary = a[i] if i < a.size() else {}
		var y: Dictionary = b[i] if i < b.size() else {}
		if JSON.stringify(x, "", true) != JSON.stringify(y, "", true):
			n += 1
			if first == "":
				first = "beat %d: %s | %s" % [i, JSON.stringify(x), JSON.stringify(y)]
	return {"n": n, "first": first}
