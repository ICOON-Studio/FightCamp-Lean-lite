extends RefCounted
## MMA Duel v1.2 rules, the entry the GAME calls (MMAPORT1, S606). A bout is one Dictionary (the JS match state +
## "m", where the bout waits). The JS engine asks its controllers inside playActivation; here the bout STOPS at each
## question and the caller answers it, in the same order the JS asks:
##   commit (the active fighter's plan)  ->  per slot: read (the defender, up to 2 while he has Reads)
##   -> react (an ATTACK tell, the defender holds the token and a legal option)  ->  discard (over the hand limit).
## pending(st) says which. Every answer runs the bout on to the next question (step). Pure rules: no bots, no nodes.
##   var st = MDRules.new_bout(MDContent.TUNE_ALL3_SPEC, "fighter_pressure_boxer", "fighter_bjj_technician", 7)
##   while not MDRules.pending(st).what == "over": ... MDRules.commit(st, who, plan) / read / react / discard
## Fixture parity with the JS: tests/mmaduel_rules_match_test.gd.

const MDContent := preload("res://scripts/rules/mmaduel/MDContent.gd")
const S := preload("res://scripts/rules/mmaduel/MDState.gd")
const O := preload("res://scripts/rules/mmaduel/MDOdds.gd")
const SL := preload("res://scripts/rules/mmaduel/MDSlot.gd")
const T := preload("res://scripts/rules/mmaduel/MDTurn.gd")
const WAITS := ["commit", "read", "react", "discard", "over"]


## tune: the ruleset over RULES_V12 ({} = v1.2 as written; MDContent.TUNE_ALL3_SPEC = the best arm;
## MDContent.load_tune() = MMACORE4's final v1.3 ruleset with its own content and decks - the game's fight).
## deck_a / deck_b: a fighter id (its content deck + stats) or {"fighter": id, "cards": [ids], "stats": {...}}.
## Returns the bout, waiting for the first commit ({"error": ...} if the content does not load).
static func new_bout(tune: Dictionary, deck_a, deck_b, seed: int, on_log = null) -> Dictionary:
	var content: Dictionary = MDContent.load_content(tune, str(tune.get("_content", MDContent.CONTENT_FILE)), str(tune.get("_decks", "v12")))
	if content.has("error"):
		return content
	var st: Dictionary = S.create_match(content, deck_a, deck_b, seed)
	if on_log != null:   # MMAPORT3: the screen's per-event snapshot hook (MDState.log_ev), set before the first event
		st.on_log = on_log
	st.m = {"stage": "start", "who": -1, "k": 0, "opts": []}
	step(st)
	return st


## What the bout waits for: {what: commit|read|react|discard|over, who, k (the slot index resolving), opts (react)}
static func pending(st: Dictionary) -> Dictionary:
	var m: Dictionary = st.m
	var what: String = m.stage if WAITS.has(m.stage) else "busy"
	return {"what": what, "who": m.who, "k": m.k, "slot": st.plan.cards[m.k].start if st.plan != null and m.k < st.plan.cards.size() else -1,
		"opts": m.opts.duplicate() if what == "react" else []}


## Every legal plan of who now ([{iid, zone}] lists, the pass [] first), in the JS enumeratePlans order.
static func legal_plans(st: Dictionary, who: int, cap: int = 180) -> Array:
	return T.enumerate_plans(st, who, cap)


static func _norm_plan(plan: Array) -> Array:
	var out: Array = []
	for x in plan:
		out.append({"iid": int(x.iid), "zone": x.get("zone")})
	return out


## The active fighter's plan. '' = accepted (the bout runs on), else why it was refused (nothing changed).
static func commit(st: Dictionary, who: int, plan: Array) -> String:
	if st.m.stage != "commit" or who != st.m.who:
		return "not %d's commit (waiting for %s)" % [who, st.m.stage]
	var p: Array = _norm_plan(plan)
	var err: String = T.check_plan(st, who, p)
	if err != "":
		return err
	if st.log != null:
		S.log_ev(st, "AVAIL", T.avail_class(st, who, T.availability(st, who), p))
	T.apply_plan(st, who, p)
	st.m.k = 0
	st.m.stage = "slots"
	step(st)
	return ""


## A Read by the defender: slot = the strip slot 0-3 to uncover, or null to stop reading this slot.
static func read(st: Dictionary, who: int, slot) -> String:
	if st.m.stage != "read" or who != st.m.who:
		return "not %d's read" % who
	var sl = int(slot) if slot != null else null
	if SL.apply_read(st, st.m.k, sl):
		st.m.n += 1
		st.m.stage = "read_check"
	else:
		st.m.stage = "react_check"
	step(st)
	return ""


## The defender's reaction: one iid of pending(st).opts, or null for none.
static func react(st: Dictionary, who: int, card_or_null) -> String:
	if st.m.stage != "react" or who != st.m.who:
		return "not %d's reaction" % who
	SL.apply_react(st, st.m.k, int(card_or_null) if card_or_null != null else null, st.m.opts)
	st.m.opts = []
	st.m.stage = "finish"
	step(st)
	return ""


## Over the hand limit at the end of the activation: the iid to throw away.
static func discard(st: Dictionary, who: int, iid) -> String:
	if st.m.stage != "discard" or who != st.m.who:
		return "not %d's discard" % who
	T.apply_discard(st, int(iid) if iid != null else null)
	st.m.stage = "discard_check"
	step(st)
	return ""


## Runs the bout until it waits for an answer or is over (playActivation + advance of the JS, cut at the questions).
static func step(st: Dictionary) -> void:
	var m: Dictionary = st.m
	var guard: int = 0
	while guard < 100000:
		guard += 1
		match m.stage:
			"start":
				T.start_activation(st)
				m.who = st.active
				m.stage = "commit"
				return
			"slots":
				if st.over != null or m.k >= st.plan.cards.size():
					m.stage = "end"
				elif SL.slot_begin(st, m.k):
					m.n = 0
					m.stage = "read_check"
				else:
					m.k += 1
			"read_check":
				var d: int = 1 - st.plan.pi
				if m.n < 2 and st.f[d].reads > 0:
					m.who = d
					m.stage = "read"
					return
				m.stage = "react_check"
			"react_check":
				var opts: Array = SL.react_window(st, m.k)
				if not opts.is_empty():
					m.opts = opts
					m.who = 1 - st.plan.pi
					m.stage = "react"
					return
				m.stage = "finish"
			"finish":
				SL.slot_finish(st, m.k)
				m.k += 1
				m.stage = "slots"
			"end":
				if st.over != null:
					st.plan = null
					m.stage = "over"
					m.who = -1
					return
				T.end_pre(st)
				m.stage = "discard_check"
			"discard_check":
				if T.needs_discard(st):
					m.who = st.active
					m.stage = "discard"
					return
				T.end_post(st)
				st.plan = null
				if st.over == null:
					T.advance(st)
				if st.over != null:
					m.stage = "over"
					m.who = -1
					return
				m.stage = "start"
			_:
				return


## The event log (one Dictionary a line, the JS logEv fields).
static func log(st: Dictionary) -> Array:
	return st.log if st.log != null else []


## The end block: st.over (winner / method / round / act / actNo; a decision adds cards / sum / majority) and the
## fighters as they finished. Same fields as the fixtures' end block.
static func result(st: Dictionary) -> Dictionary:
	var out: Dictionary = {"over": st.over, "rng": st.rng, "actNo": st.actNo, "round": st.round, "score": st.score}
	for key in ["sta", "fat", "mom", "reads"]:
		out[key] = [st.f[0][key], st.f[1][key]]
	out.hp = [[st.f[0].head, st.f[0].body, st.f[0].legs], [st.f[1].head, st.f[1].body, st.f[1].legs]]
	out.hand = [st.f[0].hand.duplicate(), st.f[1].hand.duplicate()]
	out.discard = [st.f[0].discard.duplicate(), st.f[1].discard.duplicate()]
	return out


## The visible odds of a card for the HUD (hit / crit or chance), the same numbers the resolver rolls.
static func odds(st: Dictionary, who: int, iid: int, zone):
	return O.odds_for(st, who, O.card_of(st, iid), zone)
