extends RefCounted
## FIVEFIX1 (S608, owner Q-S294-439 "Yes, build all five"): the page's web/fivefix.mjs in the game - the range sentence, the
## why-you-lost line, each judge's rounds and the damage by round, the first bout (the one-step bot + the 3-step coach), DIFFICULTY.
## Every number is read from the engine's own state and log (START carries breath, CONTROL_OK / DMG the cards, round_edge the rounds).

const O := preload("res://scripts/rules/mmaduel/MDOdds.gd")
const J := preload("res://scripts/rules/mmaduel/MDJudges.gd")
const OP := preload("res://scripts/ui/mmaduel/PCOptions.gd")
const TX := preload("res://scripts/ui/mmaduel/PCText.gd")

const DIFF := {"learner": {"name": "LEARNER", "bot": "GREEDY", "line": "plays its best-looking strip for this turn; never Reads, answers by the ? alone"},
	"fighter": {"name": "FIGHTER", "bot": "LOOKAHEAD", "line": "reads its hand two turns ahead, Reads your cards and answers them"}}
const COACH := [["1", "Click his head, body or legs - or a card in YOUR HAND (left)"], ["2", "The card goes on your strip: its % is how often it lands"],
	["3", "Click GO: your cards play out, he answers one"]]


static func _atk(c: Dictionary) -> bool:
	return c.tell == "ATTACK" and c.kind != "FEINT" and c.kind != "REACTION"


static func _join(a: Array) -> String:
	if a.size() <= 1:
		return "".join(a)
	return ", ".join(a.slice(0, a.size() - 1)) + " and " + str(a[a.size() - 1])


## 5. where you are, which of your cards reach him now, the ranges none of your attacks reaches
## REVIEWFIX2 1 (REVIEW609: "Your cards reach: ... Hook, Long Jab" while both were tagged OFF RANGE): reach = the attacks that work
## from here, price = the ones legal only one range out (OFF RANGE: more breath, less to hit; MDOdds.stretched)
static func range_facts(st: Dictionary, pi: int) -> Dictionary:
	var reach: Array = []
	var price: Array = []
	var atk: Array = OP.plan_options(st, pi, []).filter(func(o): return _atk(o.card))
	for o in atk:
		if not O.stretched(st, pi, o.card) and not reach.has(o.card.name):
			reach.append(o.card.name)
	for o in atk:
		if O.stretched(st, pi, o.card) and not reach.has(o.card.name) and not price.has(o.card.name):
			price.append(o.card.name)
	var where: String
	if st.kd != null:
		where = "You are DOWN" if st.kd.down == pi else "He is DOWN"
	elif st.ground != null:
		where = "You are " + ("on top" if st.ground.top == pi else "underneath") + " in " + str(TX.POS.get(st.ground.pos, st.ground.pos)).to_upper()
	elif st.clinch:
		where = "You are in the CLINCH"
	else:
		where = "You are at " + str(st.range)
	var none: Array = []
	if st.ground == null and st.kd == null:
		var own: Array = []
		for iid in st.f[pi].hand + st.f[pi].basics:
			var c: Dictionary = O.card_of(st, iid)
			if _atk(c) and c.source_positions.has("STANDING") and not own.has(c):
				own.append(c)
		for r in ["LONG", "MID", "CLOSE"]:
			if r != st.range or st.clinch:
				if not own.any(func(c): return c.get("legal_ranges", []).has(r)):
					none.append(r)
	return {"where": where, "reach": reach, "price": price, "none": none}


static func range_sentence(st: Dictionary, pi: int) -> String:
	var F: Dictionary = range_facts(st, pi)
	var first: String = ("Work from here: " + ", ".join(F.reach.slice(0, 5)) + ".") if not F.reach.is_empty() else ("Nothing of yours reaches him from here." if F.price.is_empty() else "Nothing works clean from here.")
	return F.where + ". " + first + ((" At a price (off range): " + ", ".join(F.price.slice(0, 4)) + ".") if not F.price.is_empty() else "") \
		+ ((" Nothing of yours reaches " + _join(F.none) + ".") if not F.none.is_empty() else "")


# ---- 2. why you lost
static func _answers_in(st: Dictionary, me: int, fam: String) -> Dictionary:
	var f: Dictionary = st.f[me]
	var all: Array = f.hand + f.draw + f.discard + f.exhaust
	for cd in f.cooldown:
		all.append(cd.iid)
	var n: Dictionary = {}
	for iid in all:
		var c: Dictionary = O.card_of(st, iid)
		if c.kind == "REACTION" and not c.get("basic", false) and c.get("response_tags", []).has(fam):
			n[c.name] = n.get(c.name, 0) + 1
	return n


static func _count_line(n: Dictionary) -> String:
	if n.is_empty():
		return "no card"
	var parts: Array = []
	for k in n:
		parts.append(str(n[k]) + " " + str(k))
	return ", ".join(parts)


static func _that(n: Dictionary) -> String:
	var t: int = 0
	for k in n:
		t += n[k]
	return " that stop " if t > 1 else " that stops "


static func _fam_of(c: Dictionary, z) -> String:
	var af = c.get("attack_family")
	if typeof(af) == TYPE_DICTIONARY:
		return str(af.get(z, "")) if z != null else ""
	return str(af) if af != null else ""


static func _plural(w: String) -> String:
	return w + "es" if w.ends_with("ch") or w.ends_with("sh") or w.ends_with("s") else w + "s"


static func loss_line(st: Dictionary, me: int) -> Dictionary:
	var o: Dictionary = st.over
	var him: int = 1 - me
	var cur = null
	var td := 0
	var td_try := 0
	var turns := 0
	var low := 0
	var last_by := ""
	var last_fam := ""
	var fam: Dictionary = {}
	var fam_n: Dictionary = {}
	var kd_by: Dictionary = {}
	for e in st.log:
		if e.t == "START" and e.p == me:
			turns += 1
			if e.sta <= 2:
				low += 1
		if e.t == "SLOT":
			cur = e.card if e.p == him else null
		if cur == null:
			continue
		var c: Dictionary = st.C.get(cur, {})
		if e.t == "SLOT" and c.get("kind") == "TAKEDOWN":
			td_try += 1
		if e.t == "CONTROL_OK" and e.p == him and c.get("kind") == "TAKEDOWN":
			td += 1
		if e.t == "DMG" and e.p == him and e.d > 0:
			last_by = str(c.get("name", cur))
			last_fam = _fam_of(c, e.get("z"))
			if last_fam != "":
				fam[last_fam] = fam.get(last_fam, 0) + e.d
				fam_n[last_fam] = fam_n.get(last_fam, 0) + 1
		if e.t == "KNOCKDOWN" and e.p == him:
			var nm: String = str(c.get("name", cur))
			kd_by[nm] = kd_by.get(nm, 0) + 1
	var top = null
	for k in fam:
		if top == null or fam[k] > fam[top]:
			top = k
	var meth: String = str(o.method)
	var cand: Array = []
	if meth.contains("SUB"):
		var sa: Dictionary = _answers_in(st, me, "NECK_SUB")
		sa.merge(_answers_in(st, me, "ARM_SUB"), true)
		cand.append({"w": 99.0, "fam": "NECK_SUB", "text": "He made you tap in round " + str(o.round) + ": your deck has " + _count_line(sa) + " against a submission."})
	if td >= 2:
		cand.append({"w": td * 4.0, "fam": "TAKEDOWN", "text": "He beat you with takedowns: " + str(td) + " landed of " + str(td_try) + ", your deck has " + _count_line(_answers_in(st, me, "TAKEDOWN")) + " against a takedown."})
	var kd = null
	for k in kd_by:
		if kd == null or kd_by[k] > kd_by[kd]:
			kd = k
	if kd != null:
		cand.append({"w": 30.0 + kd_by[kd], "fam": top, "text": "His " + str(kd) + " put you down " + ("once" if kd_by[kd] == 1 else str(kd_by[kd]) + " times") + "."})
	if (meth.begins_with("KO") or meth.begins_with("TKO")) and last_by != "":
		var la: Dictionary = _answers_in(st, me, last_fam) if last_fam != "" else {}
		cand.append({"w": 60.0, "fam": last_fam if last_fam != "" else null, "text": "His " + last_by + " finished it in round " + str(o.round)
			+ ((", your deck has " + _count_line(la) + _that(la) + "a " + str(TX.FAM.get(last_fam, last_fam)).to_lower()) if last_fam != "" else "") + "."})
	if meth == "DECISION" or meth == "DRAW":
		var dd := [0, 0]
		var cc := [0, 0]
		var tdn := [0, 0]
		var adv := [0, 0]
		for r in st.score:
			for i in 2:
				var p: int = him if i == 0 else me
				dd[i] += r[p].dmg.HEAD + r[p].dmg.BODY + r[p].dmg.LEGS
				cc[i] += 2 * r[p].td + r[p].adv + 2 * r[p].sub
				tdn[i] += r[p].td
				adv[i] += r[p].adv
		if dd[0] > dd[1]:
			cand.append({"w": (dd[0] - dd[1]) / 2.0 + 5.0, "fam": top, "text": "He outlanded you: " + str(dd[0]) + " damage to " + str(dd[1]) + "."})
		if cc[0] > cc[1]:
			cand.append({"w": (cc[0] - cc[1]) * 1.5 + 5.0, "fam": "TAKEDOWN" if td > 0 else null, "text": "He won the rounds on control: takedowns " + str(tdn[0]) + " to " + str(tdn[1]) + ", positions won " + str(adv[0]) + " to " + str(adv[1]) + "."})
	if top != null:
		var ta: Dictionary = _answers_in(st, me, top)
		cand.append({"w": fam[top] / 2.0, "fam": top, "text": "His " + _plural(str(TX.FAM.get(top, top)).to_lower()) + " hurt you most: " + str(fam_n[top]) + " landed for " + str(fam[top]) + " damage, your deck has " + _count_line(ta) + _that(ta) + "one."})
	if turns > 0 and float(low) / turns >= 0.3:
		cand.append({"w": 8.0 + 20.0 * low / turns, "fam": null, "text": "You were out of breath in " + str(low) + " of " + str(turns) + " turns (2 breath or less): a Breathe or a lighter strip."})
	if cand.is_empty():
		return {"won": false, "fam": null, "text": "He won more rounds on the cards."}
	var best: Dictionary = cand[0]
	for x in cand:
		if x.w > best.w:
			best = x
	return {"won": false, "fam": best.fam, "text": best.text}


static func why_of(st: Dictionary, me: int):
	if st.over == null:
		return null
	if st.over.winner != me:
		return loss_line(st, me)
	var t: String = loss_line(st, 1 - me).text
	var re := RegEx.new()
	re.compile(",? ?:? ?your deck has[^.]*")
	t = re.sub(t, "")
	for pr in [["He beat you with", "You beat him with"], ["His ", "Your "], ["hurt you most", "hurt him most"], ["put you down", "put him down"],
			["He made you tap", "You made him tap"], ["You were out of breath", "He was out of breath"], [": a Breathe or a lighter strip", ""],
			["He won more rounds on the cards", "You won more rounds on the cards"], ["He outlanded you: ", "You outlanded him: "], ["He won the rounds on control", "You won the rounds on control"]]:
		if pr[0] == "His ":
			if t.begins_with("His "):
				t = "Your " + t.substr(4)
		else:
			t = t.replace(pr[0], pr[1])
	return {"won": true, "fam": null, "text": t}


## each judge's rounds (10-9, 10-8 on a knockdown or a wide round) and the damage by round
static func judge_rounds(st: Dictionary) -> Dictionary:
	var out: Dictionary = {}
	for name in J.PROFILES:
		var rs: Array = []
		for r in st.score:
			var e: Dictionary = J.round_edge(st.rules, r, J.PROFILES[name])
			if e.win < 0:
				rs.append([10, 10])
				continue
			var big: bool = r[e.win].kd >= 1 or e.gap >= st.rules.tenEightMargin
			var s := [0, 0]
			s[e.win] = 10
			s[1 - e.win] = 8 if big else 9
			rs.append(s)
		out[name] = rs
	return out


static func dmg_by_round(st: Dictionary) -> Array:
	var out: Array = []
	for r in st.score:
		out.append([r[0].dmg.HEAD + r[0].dmg.BODY + r[0].dmg.LEGS, r[1].dmg.HEAD + r[1].dmg.BODY + r[1].dmg.LEGS])
	return out


# ---- 3. the first bout and DIFFICULTY (the game's settings file: bouts, diff, coach)
static func bouts_played(u) -> int:
	return int(u.setting("bouts", 0))


static func difficulty(u) -> String:
	var d: String = str(u.setting("diff", ""))
	if d == "learner" or d == "fighter":
		return d
	return "learner" if bouts_played(u) == 0 else "fighter"


static func coach_on(u) -> bool:
	return str(u.setting("coach", "")) == "again" or bouts_played(u) == 0


static func note_bout(u) -> void:
	u.save_settings({"bouts": bouts_played(u) + 1, "coach": "done"})
