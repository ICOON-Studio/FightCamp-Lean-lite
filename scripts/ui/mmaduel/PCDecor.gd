extends RefCounted
## Puncher's Chance screen (MMAPORT3, S607): what each engine event does to the board (web/play.mjs apply / finishSlot / fresh and
## web/duel.mjs snap). snap(st) is the light copy of a moment the screen draws; MDState.log_ev calls the screen's hook after every
## event, so each log line has its own snapshot (the page's Duel pairs them the same way).

const S := preload("res://scripts/rules/mmaduel/MDState.gd")
const SIG := preload("res://scripts/rules/mmaduel/MDSig.gd")
const W := preload("res://scripts/ui/mmaduel/PCWords.gd")
const TX := preload("res://scripts/ui/mmaduel/PCText.gd")
const KDC := preload("res://scripts/ui/mmaduel/PCKdCost.gd")   # COMEBACK2: knockdowns worth more
const RF := preload("res://scripts/ui/mmaduel/PCRuleFix.gd")   # RULEFIX1: shown breath, taxed fizzles, empty cards, refused answers


## viewer = the player's seat (-1: hide every unshown card's cost - RULEFIX1 A); id / sw feed PCRuleFix.cost_shown
static func snap(st: Dictionary, viewer: int = -1) -> Dictionary:
	var fs: Array = []
	for f in st.f:
		fs.append({"id": f.id, "sw": bool(f.arm.get("switchDisc", false)), "head": f.head, "body": f.body, "legs": f.legs, "sta": RF.shown_sta(st, f.idx, viewer), "fat": f.fat, "mom": f.mom, "reads": f.reads, "token": f.token, "a2n": int(f.get("a2n", 0)), "a2read": bool(f.get("a2read", false)),
			"hand": f.hand.size(), "draw": f.draw.size(), "limp": S.limping(f), "at": S.pos_of(st, f.idx), "focus": f.focus, "sureCrit": f.sureCrit,
			"legsMax": f.legsMax, "exposed": bool(f.exposed), "offBal": bool(f.offBal), "chop": f.get("chop", 0), "ribPen": f.get("ribPen", 0),
			"combo": f.get("combo", 0), "gN": int(f.get("gN", 0)), "gZ": f.get("gZ"),
			"sig": SIG.kind_of(st, f.idx) if st.rules.get("sigStyle") else null, "sigV": int(f.get("sigV", 0))})
	var P = st.plan
	var plan = null
	if P != null:
		var cards: Array = []
		for s in P.cards:
			cards.append({"start": s.start, "width": s.width, "tell": s.tell, "revealed": bool(s.get("revealed", false)),
				"resolved": bool(s.get("resolved", false)), "fizzled": bool(s.get("fizzled", false)), "readBy": bool(s.get("readBy", false)),
				"id": st.inst[s.iid], "zone": s.zone})
		plan = {"pi": P.pi, "cards": cards}
	return {"round": st.round, "act": st.act, "actNo": st.actNo, "active": st.active, "first": st.first, "range": st.range,
		"clinch": st.clinch, "ground": st.ground.duplicate() if st.ground != null else null, "kd": st.kd.duplicate() if st.kd != null else null,
		"sub": st.sub.duplicate() if st.sub != null else null, "cage": st.cage.duplicate(), "over": st.over.duplicate() if st.over != null else null,
		"f": fs, "plan": plan, "score": st.score.duplicate(true)}


static func fresh() -> Dictionary:
	return {"pi": -1, "cur": -1, "curK": -1, "stamps": {}, "answers": {}, "odds": {}, "lines": {}, "crit": false, "gs": null, "fx_done": {}, "kdFx": false}


static func _at(P, k: int) -> int:
	return P.cards[k].start if P != null and k >= 0 and k < P.cards.size() else -1


static func finish_slot(u, s: Dictionary) -> void:
	var D: Dictionary = u.decor
	var P = s.plan
	if P == null or D.curK < 0 or D.curK >= P.cards.size():
		return
	var x: Dictionary = P.cards[D.curK]
	if D.stamps.has(x.start):
		return
	var c: Dictionary = u.C.cards[x.id]
	var none: String = RF.empty_why(c, D.before.f[P.pi] if D.get("before") != null else null, s.f[P.pi], u.R)   # RULEFIX1 F
	if none != "":
		D.stamps[x.start] = {"txt": none.to_upper(), "cls": "miss"}
		return
	var t: String
	match c.kind:
		"MOVE":
			t = "OFF THE CAGE" if c.get("effect_id") != null else ("CLINCH" if s.clinch else "RANGE " + s.range)
		"RECOVERY":
			t = "+" + str(c.get("amount", 0) if c.get("amount") else 0) + " BREATH"
		"FEINT":
			t = "NOT BITTEN · NEXT +1"
		"DISENGAGE":
			t = "STOOD UP"
		"MOMENTUM":
			t = "POWERED UP"
		"SETUP", "SPECIAL":
			t = "SET"
		_:
			t = "DONE"
	D.stamps[x.start] = {"txt": t, "cls": "sta" if c.kind == "RECOVERY" else "set"}


static func _who_name(u, a) -> String:
	if a == null:
		return ""
	return ("YOUR " if a.by == u.human else "HIS ") + str(u.C.cards[a.id].name).to_upper()


## one event: the stamps, answers and odds on the board, the ribbons and hits (quiet: no effects - a still or a jump)
static func apply(u, ev: Dictionary, s: Dictionary, quiet: bool) -> void:
	var D: Dictionary = u.decor
	var H: int = u.human
	var P = s.plan
	var R: Dictionary = u.R
	var ra = u.get("ref_ans")   # RULEFIX1 B: his card is shown now - your answer did nothing (the stamp); at the slot's end a ribbon + a log line say why
	if ra != null and P != null and int(s.actNo) == int(ra.act) and ra.k < P.cards.size() and P.cards[ra.k].revealed and not ra.get("stamped", false):
		ra.stamped = true
		D.answers[_at(P, ra.k)] = {"id": ra.id, "by": H, "span": P.cards[ra.k].width, "read": false, "stamp": {"txt": "NO EFFECT", "cls": "bad"}}
	if ra != null and ra.get("stamped", false) and ["SLOT", "END", "FIZZLE", "ROUND_END", "OVER"].has(ev.t):
		u.ref_ans = null
		if u.get("notes") != null:
			u.notes.append({"at": int(u.shown), "text": "your " + str(u.C.cards[ra.id].name).trim_suffix(" (basic)") + " did nothing: " + str(ra.why)})
		if not quiet:
			u.fx_ribbon("YOUR ANSWER DID NOTHING", "flat", 1, ra.why, 2600)
	match ev.t:
		"START":
			u.decor = fresh()
			u.decor.pi = ev.p
		"COMMIT":
			D.pi = ev.p
			if ev.p == H:
				D.lines = u.go_lines.duplicate()
		"SLOT":
			finish_slot(u, s)
			D.cur = _at(P, ev.k)
			D.curK = ev.k
			D.before = s
		"READ":
			if not quiet and ev.p != H:
				u.fx_ribbon("HE READ YOUR " + str(u.C.cards[ev.card].name).to_upper(), "flat", 1, "a sure stop if his answer fits", 1300)
		"REACT":
			D.answers[_at(P, ev.k)] = {"id": ev.card, "by": ev.p, "span": P.cards[ev.k].width, "read": ev.read, "stamp": null}
		"CONTEST":
			var a = D.answers.get(D.cur)
			if a != null:
				a.res = ev.res
				var who: String = "YOU " if a.by == H else "HE "
				if ev.res == "FULL":
					a.stamp = {"txt": who + "STOPPED IT", "cls": "good"}
					D.stamps[D.cur] = {"txt": "STOPPED · " + _who_name(u, a), "cls": "stop", "w": "SLIPPED" if RegEx.create_from_string("slip|step_out|frame").search(str(ev.card)) != null else "BLOCKED"}
				elif ev.res == "PARTIAL":
					a.stamp = {"txt": who + "TOOK SOME OFF", "cls": "mid"}
				else:
					a.stamp = {"txt": who + ("WAS BEATEN" if ev.fit else "GUESSED WRONG"), "cls": "bad"}
		"ODDS":
			D.odds[D.cur] = ev.hit if ev.has("hit") else ev.chance
		"CRIT":
			D.crit = true
		"DMG":
			if P != null and ev.p == P.pi:
				var a2 = D.answers.get(D.cur)
				var cut: bool = a2 != null and (a2.get("res") == "FULL" or a2.get("res") == "PARTIAL")
				var gs: String = " · GUARD -" + str(D.gs.d) if D.gs != null and D.gs.zone != "CONTROL" else ""
				D.gs = null
				if ev.d > 0:
					D.stamps[D.cur] = {"txt": ("CRIT " if D.crit else "HIT ") + str(ev.d) + (" · " + _who_name(u, a2) + " TOOK SOME" if cut else "") + gs, "cls": "crit" if D.crit else "hit", "w": "CRIT" if D.crit else "LANDED"}
					if not quiet:
						u.stage_hit(1 - ev.p, ev.z, D.crit)
						if not D.fx_done.has(u.shown) and u.has_method("reduced_motion"):   # MMAART2: no clip carried this hit (the mat, a held card)
							preload("res://scripts/ui/mmaduel/PCHitFx.gd").impact(u, s, 1 - int(ev.p), str(ev.z), int(ev.d), D.crit)
						u.float_num(1 - ev.p, ev.z, "-" + str(ev.d))
				else:
					D.stamps[D.cur] = {"txt": "GUARD TOOK IT" if gs != "" else "BLOCKED · " + _who_name(u, a2), "cls": "stop", "w": "BLOCKED"}
				D.crit = false
			elif P != null:
				var a3 = D.answers.get(D.cur)
				if a3 != null:
					a3.stamp = {"txt": ("YOU HIT BACK " if ev.p == H else "HE HIT BACK ") + str(ev.d), "cls": "good"}
				if not quiet:
					u.stage_hit(1 - ev.p, ev.z, false)
					u.float_num(1 - ev.p, ev.z, "-" + str(ev.d))
		"MISS":
			D.stamps[D.cur] = {"txt": ("YOU MISSED" if ev.p == H else "HE MISSED") + " · HAD " + str(ev.hit) + "% TO HIT", "cls": "miss", "w": "MISSED"}
		"FAILED":
			D.stamps[D.cur] = {"txt": ("YOURS FAILED" if ev.p == H else "HIS FAILED") + " · HAD " + str(ev.ch) + "% TO WORK", "cls": "miss"}
		"FIZZLE":
			finish_slot(u, s)
			var k: int = -1
			if P != null:
				for i in P.cards.size():
					if P.cards[i].fizzled and not D.stamps.has(P.cards[i].start):
						k = i
						break
			if k >= 0:
				D.cur = _at(P, k)
				D.curK = k
				D.stamps[D.cur] = {"txt": "FIZZLED · " + W.fizzle_why(u.C.cards[ev.card], ev.at, s.range, s.f[ev.p].sta, s.f[ev.p].mom, RF.fizzle_extra(R, s, int(ev.p), u.C.cards[ev.card], H)).to_upper(), "cls": "miss"}
		"CONTROL_OK":
			_control_ok(u, ev, quiet)
		"BAITED":
			D.stamps[D.cur] = {"txt": "HE BIT · +1 MOMENTUM" if ev.p == H else "YOU BIT · +1 HIS MOMENTUM", "cls": "good" if ev.p == H else "bad"}
			var a4 = D.answers.get(D.cur)
			if a4 != null:
				a4.stamp = {"txt": "YOU WERE FOOLED" if a4.by == H else "HE WAS FOOLED", "cls": "bad"}
		"GUARD_SET":
			var a5 = D.answers.get(D.cur)
			if a5 != null:
				a5.stamp = {"txt": ("YOUR" if a5.by == H else "HIS") + " GUARD UP · " + str(ev.n), "cls": "stop"}
		"GUARD_SOAK":
			D.gs = ev
			D.stamps[D.cur] = {"txt": ("GUARD: " + str(ev.get("ctrl")) + " HARDER · " + str(ev.left) + " LEFT") if ev.zone == "CONTROL" else ("GUARD TOOK " + str(ev.d) + " · " + str(ev.left) + " LEFT"), "cls": "stop"}
		"CLINCH_BREAK":
			D.stamps[D.cur] = {"txt": "BROKE FREE", "cls": "ctl"}
		"PIVOT_OUT":
			D.stamps[D.cur] = {"txt": "OFF THE CAGE", "cls": "ctl"}
		"RIDE_ADVANCE":
			if not quiet:
				u.fx_ribbon("RODE TO " + W.pos_name(ev.pos).to_upper(), "slam", 0 if ev.p == H else 1)
		"KNOCKDOWN":
			if not quiet and not D.kdFx and u.has_method("reduced_motion") and u.get("p3d") == null:   # S611: not over the 3D view (his "WTF IS THIS": the 2D push-in zoomed the whole 3D screen); MMAART2: the slow motion + push-in (once: the hit may have set it)
				preload("res://scripts/ui/mmaduel/PCHitFx.gd").knockdown_moment(u, Vector2(960, 400))
				u.arena.flash_crowd(10, 0.9)
			D.kdFx = false
			if not quiet:
				var kw: Dictionary = preload("res://scripts/ui/mmaduel/PCFix2.gd").kd_words(u.st.log, u.st.log.find(ev), H) if u.get("st") != null else {"title": "KNOCKDOWN", "sub": "he is down" if ev.p == H else "you are down"}   # REVIEWFIX2 3
				u.fx_ribbon(kw.title, "drop", 0 if ev.p == H else 1, kw.sub, 1800)
		"KD_COST":   # COMEBACK2: what the knockdown cost (TEST 1.5kd)
			if not quiet:
				var kc: Dictionary = KDC.cost_line(ev, H)
				u.fx_ribbon(kc.title, "drop", 1 if ev.p == H else 0, kc.line, 2600)
		"REF_STANDUP":
			if not quiet:
				u.fx_ribbon("STAND THEM UP", "bell", -1, "the referee: no progress on top", 1500)
		"LIMPING":
			if not quiet:
				u.fx_ribbon("YOU ARE LIMPING" if ev.p == H else "HE IS LIMPING", "flat", 1 if ev.p == H else 0, "steps back cost more", 1200)
		"ROUND_END":
			if not quiet and u.skip:   # MMAART2: else the round card says it
				u.fx_ribbon("END OF ROUND " + str(ev.r), "bell", -1, "", 1800)
		"END":
			finish_slot(u, s)
			D.cur = -1
	if not quiet:
		u.sound_for(ev)


static func _control_ok(u, ev: Dictionary, quiet: bool) -> void:
	var D: Dictionary = u.decor
	var c: Dictionary = u.C.cards[ev.card]
	var mine: bool = ev.p == u.human
	var side: int = 0 if mine else 1
	var sm: int = u.R.subMax
	var nm: String = {"TAKEDOWN": "TAKEDOWN", "CLINCH": "CLINCH", "PULL_GUARD": "GUARD PULLED", "SUB": "SUB " + str(ev.sub) + "/" + str(sm),
		"ESCAPE": "ESCAPED", "STANDUP": "BACK UP", "CAGE": "ON THE CAGE", "FOLLOW": "FOLLOWED DOWN",
		"GROUND": W.pos_name(ev.pos).to_upper()}.get(c.kind, "DONE")
	D.stamps[D.cur] = {"txt": nm, "cls": "ctl"}
	if quiet:
		return
	match c.kind:
		"TAKEDOWN":
			if u.get("arena") != null:
				u.arena.flash_crowd(5, 0.6)
			u.fx_ribbon("YOUR TAKEDOWN" if mine else "HIS TAKEDOWN", "slam", side, W.pos_name(ev.pos).to_lower() if TX.POS.has(str(ev.pos)) else "")
		"SUB":
			u.fx_ribbon(str(c.name).to_upper() + " " + str(ev.sub) + "/" + str(sm), "lock", side, "" if ev.sub >= sm else "at " + str(sm) + " he taps")
		"GROUND", "PULL_GUARD":
			u.fx_ribbon(W.pos_name(ev.pos).to_upper(), "slam", side, "you" if mine else "him")
		"STANDUP", "ESCAPE":
			u.fx_ribbon(nm, "flat", side)
