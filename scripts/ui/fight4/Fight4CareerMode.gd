extends RefCounted
## GODOTFIGHT4 (S596, owner Q-S294-370 "Yes, I play them"): the fight screen in CAREER mode. Fight night of a booked bout
## (BoutActs "fightnight") opens the screen with his boxer (fighter 0, blue) v the booked opponent (fighter 1, red): names,
## numbers (F4Career.fighter_of: career stats -> Fight4 attributes), the bout's rounds, the Tank off his stamina, the house
## bot one step ahead (amateur) or two (pro). No pick, no BACK, no FIGHT AGAIN: the end panel's CONTINUE books the result
## through the same finish every bout uses (BoutNight.f4_finish -> BoutFinish) and opens the result page (the fight modal
## at its "result" step: the headline card, then was -> now). Nothing is booked before CONTINUE, so a game closed mid-bout
## replays the same night (the same seed) on load.

const F4Career := preload("res://scripts/rules/fight4/F4Career.gd")
const Bot := preload("res://scripts/rules/fight4/F4Bot.gd")
const D := preload("res://scripts/rules/fight4/F4Data.gd")
const BoutNight := preload("res://scripts/state/BoutNight.gd")
const RoundStyle := preload("res://scripts/rules/RoundStyle.gd")

var scr
var main: Node
var fid := ""
var m: Dictionary = {}
var seed := 1
var level := 1
var pro := false
var done := false
var mine: Dictionary = {}
var his: Dictionary = {}
var seed_test := 0   # GODOTFIGHT5 stills only: another night's dice (tools/fight4_career_still.gd looks for a knockdown)


func _init(screen, main_node: Node, f: Dictionary) -> void:
	scr = screen
	main = main_node
	fid = str(f["id"])


func fighter() -> Dictionary:
	return main.career.fighter_by_id(fid)


## a women's bout (women only box women): the screen says she / her (Kit.say)
func women() -> bool:
	return str(fighter().get("sex", "m")) == "f"


static func names_of(f: Dictionary, opp: Dictionary) -> Array:
	var a := str(f.get("first", f.get("name", "You")))
	var b := str(opp.get("first", opp.get("name", "Him")))
	if a == b:   # two boxers with one first name: the full names
		return [str(f.get("name", a)), str(opp.get("name", b))]
	return [a, b]


## the first bell: the career's bookkeeping, then the two boxers on the cards (sets scr.G and scr.pick_level)
func begin() -> void:
	var c = main.career
	var f := fighter()
	m = BoutNight.f4_open(c, f)
	var b: Dictionary = f["bout"]
	var opp: Dictionary = b["opp"]
	var nm := names_of(f, opp)
	mine = F4Career.fighter_of(f["stats"], nm[0], 0, str(f.get("style", "")))
	his = F4Career.fighter_of(RoundStyle.from_opponent(opp)["stats"], nm[1], 1, str(opp.get("style", "")))
	seed = seed_test if seed_test > 0 else F4Career.seed_of(int(b.get("day", c.day)), fid, str(opp.get("name", "")))
	pro = bool(b.get("pro", false))
	level = F4Career.bot_level(pro)
	var off := F4Career.tank_off(float(b.get("stale", 0.0)) + float(b.get("hurt", 0.0)))
	scr.G = F4Career.new_bout(mine, his, BoutNight.rounds_of(f), seed, off)
	scr.pick_level = level


## GODOTFIGHT5: the versus page's tape as one line on his picks panel ("From the tape: pressure fighter, southpaw.")
func tape_line() -> String:
	var opp: Dictionary = (fighter().get("bout", {}) as Dictionary).get("opp", {})
	var parts := PackedStringArray()
	for k in ["style", "stance"]:
		if str(opp.get(k, "")) != "":
			parts.append(str(opp[k]).to_lower())
	if (opp.get("file_found", []) as Array).has("weapon") and str(opp.get("threat", "")) != "":
		parts.append("his weapon the " + str(opp["threat"]).to_lower())
	return "" if parts.is_empty() else "From the tape: %s." % ", ".join(parts)


## the end panel's line under the facts
func night_words() -> String:
	var f := fighter()
	var b: Dictionary = f.get("bout", {})
	var kind := "Pro bout" if pro else ("Championship bout" if b.has("champ") else "Amateur bout")
	return "%s, %d rounds v %s - CONTINUE puts it on the record." % [kind, int(scr.G.T.rounds), str((b.get("opp", {}) as Dictionary).get("name", "him"))]


## GODOTFIGHT5 ONE VERDICT: the bout as the career books it (F4Career.rounds_of) - the end panel says the same winner and
## card the headline and the result page will.
func verdict() -> Dictionary:
	var G: Dictionary = scr.G
	return F4Career.rounds_of(G.log, int(G.T.rounds), int(G.winner), str(G.how), [int(G.f[0].stMax), int(G.f[1].stMax)])


## The end panel's head and how-line: [winner side (-1 a draw), "how" words].
func end_words() -> Array:
	return end_words_of(verdict(), str(scr.G.how))


static func end_words_of(res: Dictionary, g_how: String) -> Array:
	var o := str(res.get("outcome", ""))
	var side := 0 if o == "win" else (1 if o == "loss" else -1)
	var how := g_how
	if str(res.get("tiebreak", "")) != "":
		how = "the judges (level on the cards: %s)" % str(res.tiebreak)
	return [side, how if how != "" else "level on the cards"]


## No player (old callers' "sim" / "rest" / "end", TestJump): the house bot plays both corners from here to the end.
func auto_now() -> void:
	if done:
		return
	scr.run_id += 1
	var rnd = D.rng_of(seed * 7 + 3)
	F4Career.auto_bout(scr.G, [Bot.new(level), Bot.new(level)], rnd)
	finish()


## CONTINUE: the Fight4 log -> the rounds -> BoutFinish; the screen closes onto the result page
func finish() -> void:
	if done or not bool(scr.G.get("over", false)):
		return
	done = true
	var G: Dictionary = scr.G
	var res := verdict()
	var f := fighter()
	BoutNight.f4_finish(main.career, f, m, res, G.log)
	scr.leave()
	main.open_modal(m)
	main.render()
