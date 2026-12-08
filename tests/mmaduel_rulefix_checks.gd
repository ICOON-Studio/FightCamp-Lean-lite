extends RefCounted
## Part of tests/mmaduel_screen_test.gd (kept apart for the 500-line rule): it runs these with its own ok() and _open().
## RULEFIX1 (S609, docs/RULECHECK1_RESULT.md; the page's own check is proto/mmaduel/engine/check_rulecheck1.mjs): bouts played through
## the screen (the player's seat by its LOOKAHEAD), every question checked -
##  A his breath in the screen's snapshot at a hidden card = the engine's + what that card cost (his own view: the engine's);
##  B the offer at a hidden card is built from public information (the engine's offer plus, at most, Basic Cover / Guard against a
##    submission) and says no "NO BASIC COVER" before his card is shown;
##  C every answer card held and not offered has a reason, never "not now";
##  D every fizzle says its cause ("knocked down", the taxed cost), and the screen's cost = the engine's;
##  E a card refused after the strip says why, never "not now";
##  F a card that came up and did nothing (Study Him at full Reads, Recover Breath when fresh) says "no effect" in the log.
## Godot --headless --audio-driver Dummy --path . --quit-after 3000 --script res://tests/mmaduel_screen_test.gd

const MDRules := preload("res://scripts/rules/mmaduel/MDRules.gd")
const OP := preload("res://scripts/ui/mmaduel/PCOptions.gd")
const RF := preload("res://scripts/ui/mmaduel/PCRuleFix.gd")
const D := preload("res://scripts/ui/mmaduel/PCDecor.gd")
const W := preload("res://scripts/ui/mmaduel/PCWords.gd")
const VAGUE := ["", "not now", "the fight moved", "too tired or not possible from there"]


func run(t) -> void:
	var LG = load("res://scripts/ui/mmaduel/PCLog.gd")
	var tag := RegEx.create_from_string("\\[[^\\]]*\\]")
	var n := {"a": 0, "b": 0, "c": 0, "d": 0, "dk": 0, "e": 0, "f": 0}
	var F: Array = ["fighter_chain_wrestler", "fighter_bjj_technician", "fighter_kickboxer", "fighter_pressure_boxer"]
	for b in 6:
		var u = t._open("v16")
		await t.process_frame
		u.start(F[b % 4], F[(b + 1 + (b >> 2)) % 4], str(6090 + b))
		var H: int = u.human
		for i in 1200:
			var q = u.q
			if q == null:
				break
			var st: Dictionary = u.st
			if q.t == "read" or q.t == "react":
				var s: Dictionary = st.plan.cards[q.k]
				var p: int = st.plan.pi
				if s.resolved and not s.get("revealed", false) and not s.get("fizzled", false):
					n.a += 1
					t.ok(int(D.snap(st, H).f[p].sta) == int(st.f[p].sta) + int(s.get("paid", -99)), "A his breath at a hidden card = engine + paid (" + str(D.snap(st, H).f[p].sta) + " v " + str(st.f[p].sta) + " + " + str(s.get("paid")) + ")")
					t.ok(int(D.snap(st, p).f[p].sta) == int(st.f[p].sta), "A his own view shows the engine's breath")
					t.ok(OP.cover_gone(st, q.pi, q.k) == "", "B no NO BASIC COVER line before his card is shown")
					var eng: Array = OP.answer_options(st, q.pi, q.k).map(func(x): return st.inst[x])
					var off: Array = OP.offer_options(st, q.pi, q.k).map(func(x): return st.inst[x])
					var extra: Array = off.filter(func(x): return not eng.has(x))
					n.b += 1
					t.ok(eng.all(func(x): return off.has(x)), "B the offer holds every answer the engine takes")
					t.ok(extra.is_empty() or (OP.O.card_of(st, s.iid).kind == "SUB" and extra.all(func(x): return st.C[x].get("basic", false))), "B the offer adds only a basic answer against a submission: " + str(extra))
				if s.tell == "ATTACK" and st.f[q.pi].token > 0:
					for x in RF.held_off(st, q.pi, q.k, OP.offer_options(st, q.pi, q.k)):
						n.c += 1
						t.ok(not VAGUE.has(x.why), "C " + str(x.id) + " not offered, reason '" + str(x.why) + "'")
			elif q.t == "commit":
				var plan = u.ghost.answer(st, MDRules.pending(st))
				var plan_a: Array = plan if plan != null else []
				for len_i in range(1, plan_a.size() + 1):
					var draft: Array = plan_a.slice(0, len_i)
					var ok_ids: Dictionary = {}
					for o in OP.plan_options(st, q.pi, draft):
						ok_ids[o.id] = true
					for iid in st.f[q.pi].hand + st.f[q.pi].basics:
						var c: Dictionary = OP.O.card_of(st, iid)
						if c.kind == "REACTION" or ok_ids.has(c.id) or draft.any(func(x): return x.iid == iid):
							continue
						n.e += 1
						var w: String = OP.why_not(st, q.pi, draft, iid)
						t.ok(not VAGUE.has(w), "E " + c.id + " refused after the strip with '" + w + "'")
				u.answer(plan)
				continue
			u.answer(u.ghost.answer(st, MDRules.pending(st)))
		# D and F on the whole log with the screen's snapshots
		var L: Array = u.st.log
		var S: Array = u.snaps
		var R: Dictionary = u.st.rules
		for j in L.size():
			var e: Dictionary = L[j]
			if e.t == "FIZZLE" and j < S.size():
				var c2: Dictionary = u.C.cards[e.card]
				var w2: String = W.fizzle_why(c2, str(e.at), S[j].range, int(S[j].f[e.p].sta), int(S[j].f[e.p].mom), RF.fizzle_extra(R, S[j], int(e.p), c2, H))
				n.d += 1
				t.ok(not VAGUE.has(w2), "D fizzle of " + str(e.card) + " at " + str(e.at) + ": '" + w2 + "'")
				if str(e.at).ends_with("DOWN") or str(e.at).ends_with("DOWNED"):
					n.dk += 1
					t.ok(w2.contains("knocked down"), "D a knockdown fizzle names it: '" + w2 + "'")
			if e.t == "SLOT" and j < S.size():
				var k2: int = j + 1
				while k2 < L.size() and not ["SLOT", "END", "FIZZLE"].has(L[k2].t):
					k2 += 1
				if k2 < L.size():
					var ew: String = RF.empty_why(u.C.cards[e.card], S[j].f[e.p], S[k2 - 1].f[e.p])
					if ew != "":
						n.f += 1
						var lines: Array = LG.lines(L, k2 + 1, u, S)
						var nm: String = W.nm(u.C.cards[e.card])
						var mine: String = ""
						for l in lines:
							var tx: String = tag.sub(str(l.bb) + " " + str(l.get("right", "")) + " " + " ".join(l.get("subs", [])), "", true)
							if tx.contains(nm):
								mine = tx
						t.ok(mine.contains("no effect"), "F " + str(e.card) + " did nothing and its line says: '" + mine + "'")
		u.queue_free()
	t.ok(n.a > 20 and n.c > 20 and n.d > 0 and n.e > 20, "RULEFIX1 the cases happened " + str(n))
	print("RULEFIX1 SCREEN ", n)
