extends RefCounted
## MMA Duel v1.2 legality, costs and the visible odds (MMAPORT1, S606): proto/mmaduel/engine/v12/odds.mjs. The
## resolver, the bots and the odds display call these same functions (patch 5).

const S := preload("res://scripts/rules/mmaduel/MDState.gd")
const SIG := preload("res://scripts/rules/mmaduel/MDSig.gd")
const CG := preload("res://scripts/rules/mmaduel/MDCage.gd")   # CAGE1 (off unless rules.cageBite)
const WR := preload("res://scripts/rules/mmaduel/MDWrestle.gd")   # WRESTLE0B grip rule (off unless a wr_ key is set)

const CTRL := ["TAKEDOWN", "CLINCH", "PULL_GUARD", "GROUND", "SUB", "ESCAPE", "STANDUP", "FOLLOW", "CAGE"]
const RSTAT := {"BLOCK": "defense", "EVADE": "speed", "PARRY": "speed", "FRAME": "speed", "SPRAWL": "wrestling",
	"CLINCH_DEFENSE": "wrestling", "GROUND_ESCAPE": "grappling"}


static func clampv(v, a, b):
	return maxi(a, mini(b, v))


static func card_of(st: Dictionary, iid: int) -> Dictionary:
	return st.C[st.inst[iid]]


static func is_control(c: Dictionary) -> bool:
	return CTRL.has(c.kind)


static func is_basic(st: Dictionary, pi: int, iid: int) -> bool:
	return st.f[pi].basics.has(iid)


## where the fight is (patch 2): source_positions, ranges standing (the clinch is CLOSE), no retreat at CAGE 3 (7)
static func place_ok(st: Dictionary, pi: int, c: Dictionary) -> bool:
	var p: String = S.pos_of(st, pi)
	if not c.source_positions.has(p):
		return false
	if not c.ranges.is_empty() and (p == "STANDING" or p == "CLINCH") and not c.ranges.has("CLOSE" if p == "CLINCH" else st.range) \
			and not (st.rules.get("rangeCost") and stretch(c, "CLOSE" if p == "CLINCH" else st.range)):
		return false   # DEADTURN2 (TEST 1.8): a strike one range out of its band is legal, at a price
	if c.get("retreat", false) and S.pinned(st, pi) and not (c.get("clinch_break", 0) and st.clinch):
		return false
	if c.get("requires_status", []).has("CAGE_PRESSURE") and not S.pressured(st, pi):
		return false
	if st.rules.get("wr_pullNeedsGrip", 0) and WR.grip_blocked(st, pi, c):
		return false   # WRESTLE0 A: the guard pull needs a grip
	return true


## the destination the card takes the actor to from where he is ('no_change' if none)
static func dest_of(st: Dictionary, pi: int, c: Dictionary) -> String:
	var d = c.destination_position_on_success
	if typeof(d) == TYPE_DICTIONARY:
		var v = d.get(S.pos_of(st, pi))
		return v if v != null and v != "" else "no_change"
	return d if d != null and d != "" else "no_change"


static func sta_cost(st: Dictionary, pi: int, c: Dictionary) -> int:
	var f: Dictionary = st.f[pi]
	var s: int = c.sta
	if f.arm.get("switchDisc", false) and c.kind != "REACTION":
		s -= 1
	if c.get("retreat", false) and c.kind != "REACTION" and S.limping(f):
		s += 1
	if st.rules.get("sigStyle"):
		s += SIG.sig_cost(st, pi, c)   # SIGNATURE1: Chop / Control tax
	if stretched(st, pi, c):
		s += int(st.rules.rangeCost.sta)   # DEADTURN2: the off-range breath
	if st.rules.get("cageBite") != null:
		s += CG.esc_plus(st, pi, c)   # CAGE1: stepping off the cage costs breath a point
	return maxi(0, s)


## DEADTURN2 (deadturn2/rc.mjs): a STRIKE thrown one range outside its band (LONG-MID-CLOSE, one step) pays
## rules.rangeCost {sta, hit}; grappling never stretches; off (no key) = as before
const RC_ORDER := ["LONG", "MID", "CLOSE"]


static func stretch(c: Dictionary, r: String) -> bool:
	if c.kind != "STRIKE" or c.ranges.is_empty() or c.ranges.has(r) or c.get("no_stretch", false):
		return false
	var i: int = RC_ORDER.find(r)
	if i < 0:
		return false
	for x in c.ranges:
		if absi(RC_ORDER.find(x) - i) == 1:
			return true
	return false


static func stretched(st: Dictionary, pi: int, c: Dictionary) -> bool:
	if not st.rules.get("rangeCost"):
		return false
	var p: String = S.pos_of(st, pi)
	if p != "STANDING" and p != "CLINCH":
		return false
	return stretch(c, "CLOSE" if p == "CLINCH" else st.range)


static func can_play(st: Dictionary, pi: int, c: Dictionary) -> bool:
	var f: Dictionary = st.f[pi]
	if c.kind == "REACTION":
		return false
	if c.get("basic", false) and f.usedBasics.has(c.id):
		return false
	if c.get("once_act", false) and f.onceAct.has(c.id):
		return false
	if c.get("once_round", false) and f.onceRound.has(c.id):
		return false
	if c.get("once_fight", false) and f.onceFight.has(c.id):
		return false
	return legal_now(st, pi, c)


## legal where the fight is now (checked again when a committed slot resolves; illegal = it fizzles)
static func legal_now(st: Dictionary, pi: int, c: Dictionary) -> bool:
	var f: Dictionary = st.f[pi]
	if not place_ok(st, pi, c):
		return false
	var dir = c.get("dir")
	if c.kind == "MOVE" and dir == "CLOSER" and (st.clinch or st.range == "CLOSE"):
		return false
	if c.kind == "MOVE" and dir == "AWAY" and not st.clinch and st.range == "LONG":
		return false
	var dest: String = dest_of(st, pi, c)
	if (c.kind == "GROUND" or c.kind == "ESCAPE") and (dest == "no_change" or dest == S.pos_of(st, pi)):
		return false
	if int(c.get("mom", 0) if c.get("mom") != null else 0) > f.mom:
		return false
	return f.sta >= sta_cost(st, pi, c)


# ---- strikes
static func attack_score(st: Dictionary, pi: int, c: Dictionary, consume: bool) -> int:
	var f: Dictionary = st.f[pi]
	var a: int = c.hit_bonus + f.s.accuracy + S.pmod(f.s.speed) + f.focus + (1 if f.exposed else 0) - (1 if S.rattled(f) else 0) - f.chop
	if f.arm.get("pwReady", false) and c.get("family") == "PUNCH":
		a += 2
	if f.arm.get("longReady", false) and c.get("family") == "KICK":
		a += 1
	if f.arm.get("burst", 0):
		a += f.arm.burst
	if stretched(st, pi, c):
		a -= int(st.rules.rangeCost.hit)   # DEADTURN2: the off-range hit penalty
	if st.rules.get("cageBite") != null:
		a += CG.hit_plus(st, 1 - pi) - CG.cramp_minus(st, pi)   # CAGE1: his back is on the cage, he is easier to hit / has no room to throw
	if consume:
		f.focus = 0
		f.exposed = false
		f.arm.burst = 0
		if f.arm.get("pwReady", false) and c.get("family") == "PUNCH":
			f.arm.pwReady = false
		if f.arm.get("longReady", false) and c.get("family") == "KICK":
			f.arm.longReady = false
	return a


static func defense_score(st: Dictionary, di: int) -> int:
	return st.f[di].s.defense + S.pmod(st.f[di].s.defense)


static func hit_chance(A: int, D: int) -> int:
	return clampv(68 + 7 * (A - D), 35, 90)


static func crit_chance(st: Dictionary, pi: int, c: Dictionary) -> int:
	var f: Dictionary = st.f[pi]
	return clampv(5 + 2 * maxi(0, f.s.accuracy - 2) + 2 * f.combo + c.crit_bonus, 5, 25)


# ---- grappling (v11 formula); CAGE (Speed), the knockdown count, the clinch break, Chain Drive
static func _wrestle(c: Dictionary) -> bool:
	return c.kind == "TAKEDOWN" or c.kind == "CLINCH" or bool(c.get("clinch_break", 0))


static func ctrl_att(st: Dictionary, pi: int, c: Dictionary, consume: bool = false) -> int:
	var f: Dictionary = st.f[pi]
	var a: int
	if c.kind == "CAGE":
		a = c.control + f.s.speed + S.pmod(f.s.power)
	elif c.get("clinch_break", 0):
		a = c.clinch_break + f.s.wrestling + S.pmod(f.s.speed)
	else:
		a = c.control + (f.s.wrestling + S.pmod(f.s.power) if _wrestle(c) else f.s.grappling + S.pmod(f.s.composure))
	if f.arm.get("chain", 0) and (c.kind == "TAKEDOWN" or c.kind == "GROUND" or c.kind == "FOLLOW"):
		a += f.arm.chain
		if consume:
			f.arm.chain = 0
	return a


static func ctrl_def(st: Dictionary, di: int, c: Dictionary) -> int:
	var d: Dictionary = st.f[di]
	if c.kind == "STANDUP" and st.kd != null:
		return 2
	if c.kind == "CAGE":
		return d.s.speed + S.pmod(d.s.defense)
	return (d.s.wrestling if _wrestle(c) or c.kind == "PULL_GUARD" else d.s.grappling) + S.pmod(d.s.defense)


static func ctrl_chance(st: Dictionary, _pi: int, c: Dictionary, att: int, def: int) -> int:
	var ch: int = 50 + 6 * (att - def) - (st.rules.subMinus if c.kind == "SUB" else 0)
	return clampv(ch, 15, 90)


static func odds_for(st: Dictionary, pi: int, c: Dictionary, zone):
	var di: int = 1 - pi
	if c.kind == "STRIKE":
		return {"hit": hit_chance(attack_score(st, pi, c, false), defense_score(st, di)),
			"crit": 100 if st.f[pi].sureCrit else crit_chance(st, pi, c), "zone": zone}
	if is_control(c) or c.get("clinch_break", 0):
		return {"chance": ctrl_chance(st, pi, c, ctrl_att(st, pi, c), ctrl_def(st, di, c))}
	return null


# ---- reactions (patch 4, 5): family x target x position; contested; misfit = FAIL
static func family_of(c: Dictionary, zone):
	var f = c.get("attack_family")
	if f == null or (typeof(f) == TYPE_STRING and f == ""):
		return null
	if typeof(f) == TYPE_DICTIONARY:
		var v = f.get(zone) if zone != null else null
		return v if v != null and v != "" else null
	return f


static func reaction_legal(st: Dictionary, di: int, rc: Dictionary) -> bool:
	var p: String = S.pos_of(st, di)
	if not rc.source_positions.has(p):
		return false
	if not rc.ranges.is_empty() and (p == "STANDING" or p == "CLINCH") and not rc.ranges.has("CLOSE" if p == "CLINCH" else st.range):
		return false
	if rc.get("retreat", false) and S.pinned(st, di):
		return false
	return true


## the strength modifier rc gets against c aimed at zone, or null (a misfit). NARROW: a specialist answers only its
## first family (the JSON order of reaction.answers); Basic Cover stays universal.
static func reaction_fits(st: Dictionary, rc: Dictionary, c: Dictionary, zone):
	var fam = family_of(c, zone)
	if fam == null or fam == "FEINT":
		return null
	var A: Dictionary = rc.reaction.answers
	if not A.has(fam):
		if st.rules.get("wr_pullAnswered", 0) and WR.sprawl_fits_pull(st, rc, c):
			return 0   # WRESTLE0 B: a Sprawl answers a guard pull
		return null
	if st.rules.get("narrow", false) and not rc.get("basic", false) and A.keys()[0] != fam:
		return null
	return A[fam]


static func _cover_stat(fam) -> String:
	if fam in ["TAKEDOWN", "CLINCH_ENTRY", "PUSH"]:
		return "wrestling"
	if fam in ["POSITION_ADVANCE", "ARM_SUB", "NECK_SUB", "LEG_SUB"]:
		return "grappling"
	return "defense"


static func reaction_score(st: Dictionary, di: int, rc: Dictionary, c: Dictionary, zone) -> int:
	var d: Dictionary = st.f[di]
	var R: Dictionary = rc.reaction
	var fit = reaction_fits(st, rc, c, zone)
	var mod: int = fit if fit != null else 0
	var stat: String
	if R.kind == "COVER":
		stat = _cover_stat(family_of(c, zone))
	elif R.get("stat") != null and R.get("stat") != "":
		stat = R.stat
	else:
		stat = RSTAT[R.kind]
	var s: int = R.strength + mod + d.s[stat] + S.pmod(d.s.defense) - (1 if d.offBal else 0) - (1 if R.kind == "EVADE" and S.limping(d) else 0)
	if c.timing == "FAST":
		s -= 1
	if c.timing == "SLOW":
		s += 1
	# MMACORE4 SPECX (specBonus, default 0): a specialist answering its OWN (first) family is stronger
	var sb: int = st.rules.get("specBonus", 0)
	if sb and not rc.get("basic", false) and R.answers.keys()[0] == family_of(c, zone):
		s += sb
	# MMACORE4 COVERWEAK (coverMinus, default 0): Basic Cover contests weaker
	var cm: int = st.rules.get("coverMinus", 0)
	if cm and rc.get("basic", false):
		s -= cm
	return s


## MMACORE4 COVERCAP (coverCap, default false): Basic Cover is PARTIAL at best (its FULL share moves to PARTIAL)
static func rx_odds(st: Dictionary, rc: Dictionary, margin: int) -> Dictionary:
	var o: Dictionary = contest_odds(margin)
	if st.rules.get("coverCap", false) and rc.get("basic", false):
		return {"full": 0, "partial": o.full + o.partial, "fail": o.fail}
	return o


## MMACORE4 MISFIT (misfitPunish, default 0): a specialist that does not answer the attack opens a counter window
static func misfit_punished(st: Dictionary, rc, c: Dictionary, zone) -> bool:
	return bool(st.rules.get("misfitPunish", 0)) and rc != null and not rc.get("basic", false) and c.kind != "FEINT" \
		and reaction_fits(st, rc, c, zone) == null


static func attack_for_contest(st: Dictionary, pi: int, c: Dictionary) -> int:
	return attack_score(st, pi, c, false) if c.kind == "STRIKE" else ctrl_att(st, pi, c)


## FULL / PARTIAL / FAIL odds of a reaction contest (FAIL keeps at least 10, the mirror of the 10 floor on FULL)
static func contest_odds(margin: int) -> Dictionary:
	var full: int = clampv(50 + 10 * margin, 10, 90)
	var partial: int = mini(20, 90 - full)
	return {"full": full, "partial": partial, "fail": 100 - full - partial}


## what a FULL block takes off a strike (COVER blocks too, weakly)
static func block_full(st: Dictionary, di: int, rc: Dictionary) -> int:
	return rc.reaction.block + maxi(0, floori((float(st.f[di].s.defense) - 1.0) / 2.0))


static func is_block(rc: Dictionary) -> bool:
	return rc.reaction.kind == "BLOCK" or rc.reaction.kind == "COVER"
