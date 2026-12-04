extends RefCounted
## GODOTFIGHT1B (S596): THE EXCHANGE, BEAT BY BEAT as data - fight4.html exTiles() and fight4_hud.js lanesHTML() in GDScript.
## The log lines of one exchange become columns (a beat each) with one cell for you and one for him (a cell list each: a
## trade can share a beat), then the AFTER lines (who leads next and why, a knockdown, the round) and NOW (hurt / tired).
## A cell: {cls, flag, title, kind, stamp, sub, tip, art}. cls holds "me"/"he" and good / bad / crit / on / gh / fe / df / mv / none.
## Pure: no nodes; the screen draws what this returns.

const D := preload("res://scripts/rules/fight4/F4Data.gd")
const Runs := preload("res://scripts/ui/fight4/Fight4RingRuns.gd")   # HUDC3: the pair picture of a beat (the ring's own runs)
const Set := preload("res://scripts/ui/fight4/Fight4Set.gd")

const RES_N := {"hit": "LANDS", "crit": "CRIT", "blocked": "BLOCKED", "slipped": "SLIPPED", "miss": "MISSES", "short": "FALLS SHORT"}
const ANS_ART := {"Block high": "blockhigh", "Block low": "blocklow", "Slip": "slip", "Roll": "roll", "Clinch": "clinch", "Trade": "cross"}
static var _rx := {}


static func rx(p: String) -> RegEx:
	if not _rx.has(p):
		var r := RegEx.new()
		r.compile(p)
		_rx[p] = r
	return _rx[p]


static func has(e: Dictionary, key: String) -> bool:
	return e.has(key) and e[key] != null and not (typeof(e[key]) == TYPE_INT and e[key] == 0)


static func is_flag(t: String) -> bool:
	return rx(" (counters|fires back|presses)$").search(t) != null


## "Silk's Jab" -> "Your Jab", "Silk steps in" -> "You step in"; the answers lose "answers:" (owner S593)
static func you_say(t: String, me: String) -> String:
	var s := t
	if s.begins_with(me + "'s "):
		s = "Your " + s.substr(me.length() + 3)
	elif s.begins_with(me + " "):
		var r := s.substr(me.length() + 1)
		r = rx("^is ").sub(r, "are ")
		r = rx("^(press|pass)es\\b").sub(r, "$1")
		r = rx("^(answer|counter|cover|fire|step|take|circle|tie|walk)s\\b").sub(r, "$1")
		s = "You " + r
	s = rx("^(You|\\S+) answers?: ").sub(s, "")
	s = rx("^Trade, ").sub(s, "Trade: ")
	return s


## "x (rolled 12 under 46%) - Mid" -> ["x - Mid", "rolled 12 under 46%"]
static func split_roll(t: String) -> Array:
	var m := rx("^(.*?) \\((rolled[^)]*)\\)(.*)$").search(t)
	return [m.get_string(1) + m.get_string(3), m.get_string(2)] if m else [t, ""]


static func _flush(T: Array, pre: Array) -> void:
	for x in pre:
		if not is_flag(str(x.t)):
			T.append({"nt": x})


## exTiles: EX = [{e, tr}] (tr: the second punch of a trade) -> tiles {p, n, tr, pre, post} | {mv} | {fe} | {ld} | {nt}
static func tiles(EX: Array) -> Array:
	var T: Array = []
	var pre: Array = []
	var n := 0
	for x in EX:
		var e: Dictionary = x.e
		if has(e, "p"):
			var later: Array = []
			var keep: Array = []
			for y in pre:
				if is_flag(str(y.t)) and y.has("k") and y.k != e.k:
					later.append(y)
				else:
					keep.append(y)
			if not x.get("tr", false):
				n += 1
			T.append({"p": e, "n": n, "tr": x.get("tr", false), "pre": keep, "post": []})
			pre = later
		elif e.has("step") or has(e, "clinch"):
			_flush(T, pre)
			pre = []
			n += 1
			T.append({"mv": e, "n": n, "post": []})
		elif has(e, "feint"):
			_flush(T, pre)
			pre = []
			n += 1
			T.append({"fe": e, "n": n, "post": []})
		elif e.has("lead") or has(e, "round") or has(e, "kd"):
			_flush(T, pre)
			pre = []
			T.append({"ld": e})
		elif e.has("k") and rx("(?i) answers: (Clinch|Step back)").search(str(e.t)) == null:
			pre.append(e)
		elif T.size() and not T[-1].has("ld") and pre.is_empty():
			T[-1].post.append(e)
		else:
			pre.append(e)
	_flush(T, pre)
	return T


static func _cell(cls: String, flag: String, title: String, kind: String, stamp: String, sub: String, tip: String, art: String) -> Dictionary:
	return {"cls": cls, "flag": flag, "title": title, "kind": kind, "stamp": stamp, "sub": sub, "tip": tip, "art": art}


static func _ans_art(a: String) -> String:
	for k in ANS_ART:
		if a.begins_with(k):
			return ANS_ART[k]
	return "takeit"


## HUDC3 (owner 3 Dec on the tiles: "need to show action reaction from both fighters"): a beat's picture is BOTH men at its
## moment, one frame of the pair run the ring plays for it: {run, k} (Fight4Tiles crops and draws it) or {}.
## A punch: its run for the colour / family / outcome / range at its contact frame; a step or a clinch: the last frame.
const REACT_AFTER := 2


static func pic_punch(e: Dictionary) -> Dictionary:
	var fam := str(Runs.FAM.get(str(e.id), ""))
	if fam == "":
		return {}
	var out := "landed"
	match str(e.res):
		"slipped":
			out = "rolled" if str(D.CARDS[e.id].line) == "hook" else "slipped"
		"miss":
			out = "missed"
		"blocked", "short":
			out = str(e.res)
	var r := Runs.run_for("blue" if int(e.k) == 0 else "red", fam, out, mini(3, int(e.get("d", 3))))
	if r == "":
		return {}
	var k := int(Set.runs()[r][1])
	var n := (Set.runs()[r][2] as Array).size()
	# HUDC5 (critic 4 item 8: "one picture per tile outcome - falls short shows the gap, no defence shows the punch landing"):
	# a punch that lands or falls short shows its CONTACT frame (the glove on him / the glove stopping short of him)
	if k >= 0 and out in ["landed", "short"]:
		return {"run": r, "k": mini(k, n - 1)}
	# HUDC4 (critic 3 item 6: "Silk stands in the same guard pose in all five tiles, whether he blocked, slipped or held"): the
	# frame REACT_AFTER past the contact, where the other man's answer shows - the head snapped back, the lean of the slip,
	# the gloves taking it (tools contact sheets of red_rear_hook_landed / _blocked, red_jab_missed: frame 8 of 11, contact 6)
	return {"run": r, "k": mini(k + REACT_AFTER, n - 1) if k >= 0 else n - 1}


static func pic_move(e: Dictionary) -> Dictionary:
	var c := "blue" if int(e.k) == 0 else "red"
	var r := (c + "_clinch") if has(e, "clinch") else Runs.step_run(c, str(e.get("step", "back")), int(e.get("d", 3)))
	if r == "" or not Set.runs().has(r):
		return pic_guard(int(e.get("d", 3)))
	return {"run": r, "k": (Set.runs()[r][2] as Array).size() - 1}


## a feint / a punch not thrown: the two men in their guard at that range
static func pic_guard(d: int) -> Dictionary:
	for r in ["blue_guard_bob_r%d" % d if d <= 2 else "blue_guard_bob", "blue_guard_bob", "blue_guard"]:
		if Set.runs().has(r):
			return {"run": r, "k": 0}
	return {}


## lanesHTML as data. X: {G, ME, HE, EXI, exOn, S}. Returns {cols: [{me: [cell], he: [cell]}], end: [{side, title, sub, tip}]}
static func lanes(T: Array, X: Dictionary) -> Dictionary:
	var G: Dictionary = X.G
	var TU: Dictionary = G.T
	var ME: int = X.ME
	var me_n: String = G.f[ME].n
	var cols: Array = []
	var by_n := {}
	var ans: Array = ["", ""]
	var end: Array = []
	var again: Array = [0, 0]
	var EXI = X.get("EXI", null)
	var lk: int = EXI.k if EXI else -1
	var fo: int = 1 if EXI and EXI.feint else 0
	var lp := 0
	var race_col = null
	var trade_col = null
	var trade_id := ""
	var bite := -1
	var raced := ""
	var mv_col = null
	if EXI and EXI.combo.size() > fo + 1:
		raced = EXI.combo[fo + 1]
	for t in T:
		if t.has("fe"):
			var e: Dictionary = t.fe
			var Lr := "me" if e.k == ME else "he"
			var Or := "he" if e.k == ME else "me"
			var c: Dictionary = D.CARDS[e.id]
			var mine: bool = e.k == ME
			var bit := has(e, "bit")
			if bit:
				bite = 1 - e.k
			var c0 := {"me": [], "he": [], "pic": pic_guard(mini(3, int(e.get("d", 3))))}
			cols.append(c0)
			c0[Lr].append(_cell(Lr + " fe", "FEINT", c.n, "shown, not thrown", "FEINT", "costs %d stamina" % TU.feintCost, "A feint: the %s was shown and not thrown." % c.n, e.id))
			var good := (not mine) if bit else mine
			c0[Or].append(_cell(Or + " df " + ("bad" if good else "good"), "", "Bit" if bit else "Held", "slip / roll on empty air" if bit else "did not bite",
				"BIT" if bit else "NO BITE", ("slip -%d%% on the rest" % TU.feintPen) if bit else "", "", "slip" if bit else "blockhigh"))
			continue
		if t.has("nt") or t.has("p"):
			for x in (t.pre if t.has("p") else [t.nt]):
				var m := rx(" answers: (.*)$").search(str(x.t))
				if m and x.has("k"):
					ans[x.k] = "Trade" if m.get_string(1).begins_with("Trade, ") else m.get_string(1)
				elif x.has("k") and str(x.t).ends_with(" covers up"):
					ans[x.k] = "Cover up"   # HUDC6 (critic 5 fault 7): the react card replaces his first pick - the tile says what the booth says
		if t.has("p"):
			var e: Dictionary = t.p
			var mine: bool = e.k == ME
			var on: bool = is_same(X.get("exOn", null), e)
			var land: bool = e.res == "hit" or e.res == "crit"
			var c: Dictionary = D.CARDS[e.id]
			var Lr := "me" if mine else "he"
			var Or := "he" if mine else "me"
			var pre_tr := false
			for x in t.pre:
				if str(x.t).contains(" answers: Trade"):
					pre_tr = true
			var is_tr: bool = (t.tr or pre_tr) and e.k != lk
			var c0
			if is_tr:
				if race_col != null and race_col[Lr].is_empty():
					c0 = race_col
				else:
					trade_col = {"me": [], "he": []}
					cols.append(trade_col)
					c0 = trade_col
				trade_id = e.id
			else:
				var second := false
				if e.k == lk:
					lp += 1
					second = lp == 2 and trade_col != null and trade_col[Lr].is_empty()
				if second:
					c0 = trade_col
				elif by_n.has(t.n) and by_n[t.n][Lr].is_empty():
					c0 = by_n[t.n]
				else:
					c0 = {"me": [], "he": []}
					cols.append(c0)
					by_n[t.n] = c0
			if e.k == lk and lp == 2 and not is_tr:
				race_col = c0
			if not c0.has("pic") or (c0.pic as Dictionary).is_empty():
				c0["pic"] = pic_punch(e)
			var rc = D.CARDS[raced] if is_tr and raced != "" else null
			var first := ""
			if rc:
				first = "1ST" if c.w <= rc.w else "2ND"
			var flag := ""
			var pre_txt := ""
			for x in t.pre:
				pre_txt += str(x.t) + "\n"
			if is_tr:
				flag = "TRADE" + ((" " + first) if first != "" else "")
			elif rx(" counters\\n").search(pre_txt):
				flag = "COUNTER"
			elif rx(" fires back\\n").search(pre_txt):
				flag = "FIRES BACK"
			elif rx(" presses\\n").search(pre_txt):
				flag = "PRESSES ON"
			elif e.k == lk:
				flag = "LEADS" if lp == 1 else "THEN"
			var word: String = "ROLLED UNDER" if e.res == "slipped" and c.line == "hook" else str(RES_N.get(e.res, str(e.res).to_upper()))
			var txt := str(e.t)
			var hit := rx("rolled (\\d+) (under|over) (\\d+)%").search(rx("(his|your) (block|slip|roll) \\d+%: rolled \\d+").sub(txt, "", true))
			var cr := rx("rolled (\\d+) under crit (\\d+)%").search(txt)
			var stamp := ". . ." if on else word
			if not on and int(e.get("dmg", 0)):
				stamp += "  -%d %s" % [int(e.dmg), str(c.zone).to_upper()]
			if not on and txt.contains("moved into it"):
				stamp += "  INTO IT"
			var sub := ""
			var roll := ""   # TIPS1 (video critic: roll math read as debug text): the row says the chance, the hover the roll
			if on:
				sub = ("speed %d v his %s %d" % [4 - c.w, rc.n, 4 - rc.w]) if rc else ""
			elif cr:
				sub = "crit %s%%" % cr.get_string(2)
				roll = "\nCRIT CHANCE|%s%%|gold\nROLLED|%s, needed under %s" % [cr.get_string(2), cr.get_string(1), cr.get_string(2)]
			elif hit:
				sub = "hit %s%%" % hit.get_string(3)
				roll = "\nHIT CHANCE|%s%%\nROLLED|%s, needed under %s" % [hit.get_string(3), hit.get_string(1), hit.get_string(3)]
			var tone := ""
			if not on:
				tone = ("good" if mine else "bad") if land else ("" if mine else "good")
			var cls := Lr + (" on" if on else ((" crit" if e.res == "crit" else "") + " " + tone))
			c0[Lr].append(_cell(cls, flag, c.n, "SPEED %d - %s" % [4 - c.w, str(c.zone).to_upper()], stamp, sub, "# %s%s\n- %s" % [c.n, roll, you_say(txt, me_n)], e.id))
			var df := rx("(?:his|your) (block|slip|roll) (\\d+)%: rolled (\\d+)(, it comes through)?").search(txt)
			var a: String = ans[1 - e.k]
			var nm := ""
			if df:
				var w := df.get_string(1)
				nm = a if a.to_lower().begins_with(w) else w.substr(0, 1).to_upper() + w.substr(1)
			var ag: int = again[1 - e.k]
			var big_flag := rx("TRADE|COUNTER|FIRES|PRESSES").search(flag) != null
			if (df or (a != "" and not t.tr and not big_flag)) and c0[Or].is_empty():
				again[1 - e.k] = 1
			if df and c0[Or].is_empty():
				var through := df.get_string(4) != ""
				var dtone := ""
				if not on:
					dtone = (("" if not land else ("good" if mine else "bad")) if through else ("" if mine else "good"))
				var w2 := df.get_string(1)
				var st2 := df.get_string(2) + "%" if on else ("FAILED" if through else ("STOPS IT" if w2 == "block" else ("WORKS" if w2 == "slip" else "ROLLED UNDER")))
				var sub2 := "" if on else "%s%% a punch" % df.get_string(2)
				if not on and bite == 1 - e.k and w2 != "block":
					sub2 += " (feint -%d)" % TU.feintPen
				c0[Or].append(_cell(Or + " df " + dtone, "", ("the same " + nm) if ag else nm, "rolled again" if ag else "ONE pick - %s%% a punch" % df.get_string(2),
					st2, sub2, "# %s\nCHANCE|%s%% a punch\nROLLED|%s, needed under %s\n- Every punch is rolled on its own." % [nm, df.get_string(2), df.get_string(3), df.get_string(2)], _ans_art(nm)))
			elif not df and c0[Or].is_empty() and not t.tr and not big_flag:
				if a != "" and rx("(?i)^(takes it|Trade|Clinch|Step back)").search(a) == null:
					var why := "does not cover this punch"
					if a.begins_with("Block"):
						why = "covers the %s, not the %s" % ["body" if a.contains("low") else "head", c.zone]
					elif a.begins_with("Slip"):
						why = "a slip beats straight punches only"
					elif a.begins_with("Roll"):
						why = "a roll beats hooks only"
					c0[Or].append(_cell(Or + " df", "", ("the same " + a) if ag else a, "the same pick" if ag else "ONE pick", "" if on else "NO COVER", "" if on else why, "", _ans_art(a)))
				elif not on and land:
					c0[Or].append(_cell(Or + " none", "", "no defence", "", "", "", "Nothing covered this punch.", ""))
		elif t.has("mv"):
			var e: Dictionary = t.mv
			var mine: bool = e.k == ME
			var Lr := "me" if mine else "he"
			var sr := split_roll(you_say(str(e.t), me_n))
			var a: String = sr[0]
			var j := a.rfind(" - ")
			var body := rx("^(You|\\S+) ").sub(a.substr(0, j) if j > 0 else a, "")
			var art := "clinch" if has(e, "clinch") else ("in" if str(e.get("step", "")) == "in" else ("circle" if str(e.get("step", "")) == "circle" else "back"))
			var c0: Dictionary
			if mv_col != null and is_same(cols[-1], mv_col) and (mv_col[Lr] as Array).is_empty():
				c0 = mv_col   # HUDC3 (c): a move and the other man's answer share a beat (you step back -> he walks through)
			else:
				c0 = {"me": [], "he": []}
				cols.append(c0)
			mv_col = c0
			c0["pic"] = pic_move(e)   # the pair after the last move
			c0[Lr].append(_cell(Lr + " mv", "", body.substr(0, 1).to_upper() + body.substr(1), "move", a.substr(j + 3) if j > 0 else "", sr[1], you_say(str(e.t), me_n), art))
		elif t.has("ld"):
			var e: Dictionary = t.ld
			if e.has("lead") and e.get("left", []).size():
				var left: Array = e.left
				for i in left.size():
					var c: Dictionary = D.CARDS[left[i]]
					var Lr := "me" if e.lk == ME else "he"
					var why := "too tired"
					match str(e.get("ended", "")):
						"stopped":
							why = "the combination was stopped" if i else (("%s %s went first" % ["his" if e.lk == ME else "your", D.CARDS[trade_id].n]) if trade_id != "" else "the Trade landed first")
						"clinch":
							why = "tied up"
						"slip":
							why = "the slip ended it"
						"counter":
							why = "countered"
					var c0
					if i == 0 and str(e.get("ended", "")) == "stopped" and trade_col != null and trade_col[Lr].is_empty():
						c0 = trade_col
					else:
						c0 = {"me": [], "he": [], "pic": pic_guard(mini(3, int(e.get("d", 3))))}
						cols.append(c0)
					c0[Lr].append(_cell(Lr + " gh", "", c.n, "%s - %s" % [["", "light", "medium", "heavy"][c.w], c.zone], "STOPPED" if str(e.get("ended", "")) == "stopped" else "NOT THROWN", why, "Not thrown: %s." % why, left[i]))
			if e.has("lead"):
				end.append({"side": "me" if e.lead == ME else "he", "title": "YOU LEAD NEXT" if e.lead == ME else str(G.f[e.lead].n).to_upper() + " LEADS NEXT", "sub": str(e.why), "tip": str(e.why)})
			elif has(e, "kd"):
				var parts := str(e.t).split(" - ")
				end.append({"side": "kd", "title": "KNOCKDOWN", "sub": " - ".join(parts.slice(1)), "tip": str(e.t)})
			else:
				var p2 := str(e.t).split(": ")
				end.append({"side": "", "title": p2[0], "sub": ": ".join(p2.slice(1)), "tip": str(e.t)})
	var S = X.get("S", null)
	if end.size() and S != null:
		var now: Array = []
		for k in [0, 1]:
			var f: Dictionary = G.f[k]
			var s: Array = S[k]
			var w: Array = []
			if s[0] <= f.headMax * TU.hurt:
				w.append("HEAD HURT")
			if s[1] <= f.bodyMax * TU.hurt:
				w.append("BODY HURT")
			if s[2] <= TU.tired:
				w.append("TIRED - STAMINA %s of %s" % [D.num(s[2]), D.num(f.stMax)])
			if w.size():
				now.append(("YOU " if k == ME else str(f.n).to_upper() + " ") + ", ".join(w))
		end.append({"side": "now", "title": "NOW", "sub": "   ".join(now) if now.size() else "both above the hurt line, neither tired", "tip": ""})
	unique_pics(cols)
	return {"cols": cols, "end": end}


## HUDC5 (critic 4 item 8: "never the same frame on two tiles"): a picture already on an earlier tile of the row steps to an
## earlier frame of its run (a guard bob, a step's end, the same punch twice) until it is a frame no other tile shows
static func unique_pics(cols: Array) -> void:
	var used := {}
	for c in cols:
		var p: Dictionary = c.get("pic", {})
		if p.is_empty() or not Set.runs().has(str(p.run)):
			continue
		var n := maxi(1, (Set.runs()[str(p.run)][2] as Array).size())
		var k := int(p.k)
		for i in n:
			if not used.has("%s#%d" % [p.run, k]):
				break
			k = (k - 1 + n) % n
		used["%s#%d" % [p.run, k]] = 1
		c["pic"] = {"run": p.run, "k": k}
