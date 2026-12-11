extends RefCounted
## MMA Duel v1.2 content + rules (MMAPORT1, S606): proto/mmaduel/engine/v12/content.mjs. Loads
## assets/data/mmaduel_content_v12.json with FileAccess, rejects unknown kinds / effects / positions / families /
## statuses, a card missing a patch-2 field, and an illegal deck. The ruleset is a TUNE Dictionary over RULES_V12
## (every arm flag off); a key the TUNE leaves out takes the default, a key this file does not know is kept as given.

const MDState := preload("res://scripts/rules/mmaduel/MDState.gd")
const CG := preload("res://scripts/rules/mmaduel/MDCage.gd")   # CAGE1: the cage words follow the rule set

const CONTENT_FILE := "res://assets/data/mmaduel_content_v12.json"
const RULES_V13_FILE := "res://assets/data/mmaduel_rules_v13.json"
## MMAPORT3: the live rule sets the player may pick (loader.mjs RULESETS; v12 / v13 are retired) + the owner's rulings
const RULINGS_FILE := "res://assets/data/mmaduel_rulings.json"
## ANSWER3 (loader.mjs RULING_KEYS): measured engine keys a rules file does not carry (off when absent) may come from the rulings
const RULING_KEYS := ["answersPerTurn", "answer2Read", "answer2Chain", "answer2Feed"]
const RULESETS := {"v14": "res://assets/data/mmaduel_rules_v14.json", "v15": "res://assets/data/mmaduel_rules_v15.json", "v16": "res://assets/data/mmaduel_rules_v16.json", "v17": "res://assets/data/mmaduel_rules_v17.json", "v18": "res://assets/data/mmaduel_rules_v18.json", "v19": "res://assets/data/mmaduel_rules_v19.json",
	"v15kd": "res://assets/data/mmaduel_rules_v15.json", "v16kd": "res://assets/data/mmaduel_rules_v16.json", "v19kd": "res://assets/data/mmaduel_rules_v19.json", "v19t21": "res://assets/data/mmaduel_rules_v19.json"}   # COMEBACK2: a <set>kd = that set + the rulings + KD_TEST_FILE; FIVEFIX1: v17; KD20: v19kd = TEST 2.0
## COMEBACK2 (loader.mjs applyTestSet): the "knockdowns worth more" TEST keys (proto/mmaduel/engine/kd_test.json)
const KD_TEST_FILE := "res://assets/data/mmaduel_kd_test.json"
const KD_KEYS := ["kdBreath", "kdPlaces", "kdRattle", "kdReadLoss", "kdMomGain", "kdReadGain", "kdMomWipe", "kdTkoRound", "kdTkoBout"]
## TEST21 (loader.mjs T21_KEYS, S611 his play-through): TEST 2.1 = TEST 2.0 + proto/mmaduel/engine/test21.json
const T21_FILE := "res://assets/data/mmaduel_test21.json"
const T21_KEYS := ["standNoDmg", "recFloor", "recFloorStanding", "breathe", "tellGround", "wr_pullNeedsGrip", "wr_pullAnswered", "wr_pullPrice"]   # GROUNDLADDER1: tellGround; WRESTLE0B the grip rule (Q-S294-469)
const GUARD_IDS := ["guard", "guard_head", "guard_body", "guard_legs"]
const KINDS := ["STRIKE", "FEINT", "SETUP", "MOVE", "RECOVERY", "REACTION", "TAKEDOWN", "CLINCH", "PULL_GUARD", "GROUND", "SUB",
	"FOLLOW", "ESCAPE", "STANDUP", "SPECIAL", "CAGE", "MOMENTUM", "DISENGAGE"]
const EFFECTS := ["FOCUS", "RECYCLE", "TAPE", "SURE_CRIT", "PRESSURE_WAVE", "PERFECT_READ", "LONGLINE", "RIB_TAX", "RIDE_CLOCK",
	"CHAIN_LOCK", "CHOP_DOWN", "SWITCH_STANCE", "PRESSURE_BURST", "CHAIN_DRIVE", "PIVOT_OUT", "STUDY"]   # STUDY: v14's Read card
const FAMILIES := ["HIGH_PUNCH", "BODY_PUNCH", "HIGH_KICK", "BODY_KICK", "LOW_KICK", "TAKEDOWN", "CLINCH_ENTRY", "PUSH",
	"GROUND_STRIKE", "POSITION_ADVANCE", "ARM_SUB", "NECK_SUB", "LEG_SUB", "FEINT"]
const STATUSES := ["RATTLED", "WINDED", "LIMPING", "EXPOSED", "OFF_BALANCE", "GASSED", "CAGE_PRESSURE", "KNOCKED_DOWN"]
const FIELDS := ["source_positions", "legal_ranges", "control_side", "destination_position_on_success", "destination_position_on_failure",
	"attack_family", "response_tags", "requires_status", "applies_status", "effect_id", "cost_ap", "cost_stamina", "cost_momentum"]

## The v1.1 numbers (v11/content.mjs RULES_V11), frozen in v1.2, + the v1.2 switches (v12/content.mjs RULES_V12).
const RULES_V12 := {
	"rounds": 3, "acts": 4, "ap": 3, "slots": 4, "hand0": 5, "handLimit": 7, "head": 18, "body": 20, "legs": 16, "maxSta": 10, "sta0": 8,
	"momMax": 3, "fatMax": 6, "breakSta": 3, "breakFat": 1, "breakMom": 1, "reads0": 1, "readsMax": 2, "readsPerRound": 1,
	"recBase": 1, "recCardio5": 1, "recCap": 2, "subMax": 4, "subMinus": 8, "standAfter": 2, "tenEightMargin": 6, "kdDamage": 5,
	"initiative": "round", "resetStandingAtBreak": false, "edges": false, "coach": false,
	"drawPerAct": 1, "hpScale": 1, "readStakes": 0, "stallBoth": false,
	"basics": true, "cage": true, "edgeFarm": true, "exactPositions": true, "narrow": false, "stakesSpecOnly": false,
}
## MMACORE3's best arm (narrow answers + the Read payoff on specialist cards only + 2 draws + health x 2/3 + SUBFIX)
const TUNE_ALL3_SPEC := {"narrow": true, "readStakes": 2, "stakesSpecOnly": true, "drawPerAct": 2, "hpScale": 0.6667,
	"stallBoth": true, "subMax": 3}

static var _raw_cache: Dictionary = {}


## JSON numbers come in as floats: an integral float becomes an int (the JS engine's numbers are all integers
## except hpScale and the judge weights), recursively.
static func norm(v):
	match typeof(v):
		TYPE_FLOAT:
			return int(v) if v == floor(v) and absf(v) < 9.0e15 else v
		TYPE_ARRAY:
			var a: Array = []
			for x in v:
				a.append(norm(x))
			return a
		TYPE_DICTIONARY:
			var d: Dictionary = {}
			for k in v:
				d[k] = norm(v[k])
			return d
	return v


## RULES_V12 with the TUNE on top (unknown keys kept, missing keys defaulted).
static func rules(tune: Dictionary = {}) -> Dictionary:
	var R: Dictionary = RULES_V12.duplicate(true)
	for k in tune:
		if not str(k).begins_with("_"):   # _content / _decks name the content file, not a rule
			R[k] = norm(tune[k])
	return R


## A ruleset file as game data (MMAPORT2): proto/mmaduel/engine/rules_v13.json copied to assets/data. Returns its "rules"
## as a TUNE (every RULES_V12 key must be there, as loadRulesV13 checks) + "_content" (the content file in assets/data)
## and "_decks" (the deck set), which new_bout reads. {"error": ...} if it does not load.
static func load_tune(path: String = RULES_V13_FILE) -> Dictionary:
	var j: Dictionary = _raw(path)
	if j.is_empty() or typeof(j.get("rules")) != TYPE_DICTIONARY:
		return {"error": "cannot read " + path}
	for k in RULES_V12:
		if not j.rules.has(k):
			return {"error": "%s misses %s" % [path, k]}
	var tune: Dictionary = j.rules.duplicate(true)
	var cf: String = str(j.get("content", {}).get("file", ""))
	tune["_content"] = path.get_base_dir().path_join("mmaduel_" + cf) if cf != "" else CONTENT_FILE
	tune["_decks"] = str(j.get("content", {}).get("decks", "v12"))
	# V15MIX1 (contentV15From): rules.sigStyle (fighter id -> meter kind) comes from the content's signatures
	var raw: Dictionary = _raw(tune._content)
	var sig: Dictionary = {}
	for id in raw.get("fighters", {}):
		var s = raw.fighters[id].get("signature")
		if s != null:
			sig[id] = s.kind
	if not sig.is_empty():
		tune["sigStyle"] = sig
	return tune


## MMAPORT3: a live rule set (v14 / v15) as the game plays it: its rules file with the owner's rulings on top
## (loader.mjs applyRulings: a rulings key must be a key of the rules). {"error": ...} if it does not load.
static func load_ruleset(which: String) -> Dictionary:
	var tune: Dictionary = load_tune(RULESETS.get(which, RULESETS.v14))
	if tune.has("error"):
		return tune
	tune = apply_rulings(tune, RULINGS_FILE)
	if (which.ends_with("kd") or which == "v19t21") and not tune.has("error"):
		tune = apply_test_set(tune, KD_TEST_FILE)
	if which == "v19t21" and not tune.has("error"):
		tune = apply_test_set(tune, T21_FILE)
	return tune


## COMEBACK2: a TEST set's extra keys on top (loader.mjs applyTestSet: only the knockdown keys)
static func apply_test_set(tune: Dictionary, path: String = KD_TEST_FILE) -> Dictionary:
	var j: Dictionary = _raw(path)
	if j.is_empty() or typeof(j.get("rules")) != TYPE_DICTIONARY:
		return {"error": "cannot read " + path}
	var out: Dictionary = tune.duplicate(true)
	for k in j.rules:
		if not KD_KEYS.has(k) and not T21_KEYS.has(k):
			return {"error": "test set: unknown rule key " + str(k)}
		out[k] = j.rules[k]
	return out


static func apply_rulings(tune: Dictionary, path: String = RULINGS_FILE) -> Dictionary:
	var j: Dictionary = _raw(path)
	if j.is_empty() or typeof(j.get("rules")) != TYPE_DICTIONARY:
		return tune
	var R: Dictionary = rules(tune)
	var out: Dictionary = tune.duplicate(true)
	var keep: Array = tune.get("rulingsSkip", [])   # TOURNEY1B (loader.mjs applyRulings): a rules file may keep a ruling key for itself
	for k in j.rules:
		if not R.has(k) and not RULING_KEYS.has(k):
			return {"error": "rulings: unknown rule key " + str(k)}
		if keep.has(k):
			continue
		out[k] = j.rules[k]
	return out


static func positions() -> Array:
	var out: Array = ["STANDING", "CLINCH", "KNOCKED_DOWN", "OVER_DOWNED"]
	for g in MDState.GROUND:
		out.append(g + "_TOP")
		out.append(g + "_BOTTOM")
	return out


## The errors of one card ([] = it meets the patch-2 contract).
static func check_card(c: Dictionary) -> Array:
	var e: Array = []
	var pos: Array = positions()
	if not KINDS.has(c.get("kind")):
		e.append("unknown kind %s" % str(c.get("kind")))
	if c.get("effect_id") != null and not EFFECTS.has(c.effect_id):
		e.append("unknown effect %s" % str(c.effect_id))
	for f in FIELDS:
		if not c.has(f):
			e.append("missing " + f)
	var src: Array = c.get("source_positions", []) if c.get("source_positions") != null else []
	for p in src:
		if not pos.has(p):
			e.append("unknown position %s" % str(p))
	if src.is_empty():
		e.append("no source position")
	for d in [c.get("destination_position_on_success"), c.get("destination_position_on_failure")]:
		var lst: Array = []
		if typeof(d) == TYPE_DICTIONARY:
			for k in d:
				lst.append(k)
				lst.append(d[k])
		else:
			lst.append(d)
		for p in lst:
			if p != "no_change" and not pos.has(p):
				e.append("unknown destination %s" % str(p))
	var af = c.get("attack_family")
	var fams: Array = af.values() if typeof(af) == TYPE_DICTIONARY else ([af] if af != null and af != "" else [])
	for f in fams + (c.get("response_tags", []) if c.get("response_tags") != null else []):
		if not FAMILIES.has(f):
			e.append("unknown family %s" % str(f))
	if c.get("tell") == "ATTACK" and fams.is_empty():
		e.append("attack without a family")
	if c.get("kind") == "REACTION" and (c.get("response_tags") == null or c.response_tags.is_empty()):
		e.append("reaction answers nothing")
	for s in (c.get("requires_status", []) if c.get("requires_status") != null else []) + (c.get("applies_status", []) if c.get("applies_status") != null else []):
		if not STATUSES.has(s):
			e.append("unknown status %s" % str(s))
	return e


static func validate_deck(content: Dictionary, ids: Array) -> Array:
	var errs: Array = []
	var n: Dictionary = {}
	if ids.size() < 16 or ids.size() > 24:
		errs.append("DECK_SIZE %d" % ids.size())
	for id in ids:
		var c = content.cards.get(id)
		if c == null:
			errs.append("UNKNOWN %s" % str(id))
			continue
		if c.get("basic", false):
			errs.append("BASIC_IN_DECK " + str(id))
		n[id] = int(n.get(id, 0)) + 1
		if n[id] > 2:
			errs.append("COPIES %s x%d" % [id, n[id]])
	return errs


static func _raw(path: String) -> Dictionary:
	if _raw_cache.has(path):
		return _raw_cache[path]
	var txt: String = FileAccess.get_file_as_string(path)
	var v = JSON.parse_string(txt) if not txt.is_empty() else null
	if typeof(v) != TYPE_DICTIONARY:
		return {}
	var raw: Dictionary = norm(v)
	_raw_cache[path] = raw
	return raw


## loadV12: {name, cards (id -> card + the engine's short names ap / sta / mom / ranges / zones), basics, fighters,
## decks, rules} or {"error": "..."}. The cards Dictionary is shared between bouts: the rules never write to it.
static func load_content(tune: Dictionary = {}, path: String = CONTENT_FILE, deck_key: String = "v12") -> Dictionary:
	var raw: Dictionary = _raw(path)
	if raw.is_empty():
		return {"error": "cannot read " + path}
	if not raw.has("_cards"):
		var cards: Dictionary = {}
		var basics: Array = []
		for c0 in raw.cards:
			var is_guard: bool = c0.get("kind") == "REACTION" and typeof(c0.get("reaction")) == TYPE_DICTIONARY and c0.reaction.get("kind") == "GUARD"
			var err: Array = [] if is_guard else check_card(c0)   # v15g check15: a Guard card skips the patch-2 check
			if not err.is_empty():
				return {"error": "%s: %s" % [c0.get("id"), ", ".join(err)]}
			if cards.has(c0.id):
				return {"error": "duplicate id " + str(c0.id)}
			var c: Dictionary = c0.duplicate(true)
			c.ap = c0.cost_ap
			c.sta = c0.cost_stamina
			c.mom = c0.cost_momentum
			c.ranges = c0.legal_ranges
			c.zones = c0.get("zones", []) if c0.get("zones") != null else []
			cards[c.id] = c
			if c.get("basic", false) and not c.get("kit", false) and c.kind != "REACTION":  # TOURNEY1: a kit card is one fighter's (rules.kit)
				basics.append(c.id)
		if cards.has("basic_cover"):
			basics.append("basic_cover")
		for gid in GUARD_IDS:   # v15: the Guard answer(s) after Basic Cover
			if cards.has(gid):
				basics.append(gid)
		raw["_cards"] = cards
		raw["_basics"] = basics
	if not raw.decks.has(deck_key):
		return {"error": "no deck set %s in %s" % [deck_key, path]}
	var content: Dictionary = {"name": deck_key, "cards": raw._cards, "basics": raw._basics, "fighters": raw.fighters,
		"decks": raw.decks[deck_key].duplicate(true), "rules": rules(tune)}
	var nb: int = int(content.rules.get("breathe", 0))
	if nb > 0 and content.cards.has("recover_breath"):   # TEST21 (loader.mjs applyTestSet): BREATHE, a basic for everyone - Recover Breath's card, +n breath
		var bc: Dictionary = content.cards.recover_breath.duplicate(true)
		bc.id = "breathe_basic"
		bc.name = "Breathe"
		bc.basic = true
		bc.amount = nb
		content.cards = content.cards.duplicate()
		content.cards["breathe_basic"] = bc
		content.basics = content.basics.duplicate()
		content.basics.append("breathe_basic")
	for f in content.decks:
		var e: Array = validate_deck(content, content.decks[f])
		if not e.is_empty():
			return {"error": "deck %s: %s" % [f, ", ".join(e)]}
	CG.words_r = content.rules   # CAGE1 (loader.mjs setCageRules)
	return content
