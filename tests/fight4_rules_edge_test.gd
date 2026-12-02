extends SceneTree
## GODOTFIGHT1A (S596): the branches the house-bot fixtures never reach, matched to the JS line for line.
## tests/fixtures/fight4/edge.json (proto/twohands/tools/fight4_dump.mjs set=edge):
##  - bouts: the random bot (any legal option) under switch combos (clinchLead, leadMore 2, judge 0 / 1, tie 2,
##    kdWin 1-2, feintOpen 1, moves 0, cornerSmart 0, stCap with fractional stamina, cooldowns, backCounter ...)
##    and forced rolls (G.flipAt / flipTo / flipSeed, with and without fresh dice); each bout carries its tune_over;
##  - hands: hand-made states (fight4_dump.mjs applySetup) - the referee's point for holding, a forced crit
##    that opens the hurt window. The JS truth is the dumper's own run, never reasoning.
## The branch table (covered / added / uncovered) is in docs/GODOTFIGHT1A_RESULT.md.

const Match := preload("res://tests/fight4_rules_match_test.gd")
const R := preload("res://scripts/rules/fight4/F4Rules.gd")

var failures := 0


func _initialize() -> void:
	var fx: Dictionary = Match.load_set("edge")
	var lines: int = 0
	if fx.is_empty():
		failures += 1
		print("FAIL fixture edge missing")
	else:
		for b in fx.bouts:
			var G: Dictionary = Match.replay(fx.TUNE, b)
			lines += b.log.size()
			var tag: String = "edge %s v %s seed %d %s" % [b.a, b.b, b.seed, JSON.stringify(b.tune_over)]
			var err: String = G.get("replay_error", "")
			if not err:
				err = Match.compare(G, b, tag)
			if err:
				failures += 1
				print("FAIL ", err)
		for h in fx.hands:
			var G: Dictionary = Match.replay(fx.TUNE, h)
			lines += h.log.size()
			var err: String = Match.compare(G, h, "hand '%s'" % h.hand)
			if err:
				failures += 1
				print("FAIL ", err)
	print("FIGHT4_RULES_EDGE failures=%d bouts=%d hands=%d lines=%d" % [failures, fx.get("bouts", []).size(), fx.get("hands", []).size(), lines])
	quit(1 if failures > 0 else 0)
