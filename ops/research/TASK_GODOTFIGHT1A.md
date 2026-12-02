# GODOTFIGHT1A - the fight rules and the house bot in GDScript, matched bout for bout to the test page (S596)

Kind: build (pure rule modules + tests). Model: claude-opus-5-5.
Discipline: boxing (Puncher's Chance, the fight4 rules).
Read first: ops/research/WORKER_S566.md (commit / push / watchdog rules), then this brief, then ops/research/GDSCRIPT_TRAPS.md.

## Why (the owner, S595)
"i am aconfused , when are we going to actually build the game ? , we arte not releasing and html game right ?" The browser page
is the test bench; the game is the Godot .exe. S596 starts the Godot build of the fight. This brief is step 1: the rules and the
bot as pure GDScript modules that play EXACTLY the bouts the JS plays (same seed -> same log, line for line). Step 2 (the fight
screen, GODOTFIGHT1B) builds on your API, so keep the JS names.

## Prior research
None on porting (prior_research.py "godot port fight4 rules"). The rules: proto/twohands/core/fight4_rules.mjs (313 dense lines,
~50 KB - read ALL of it in windows), the bot: core/fight4_bots.mjs (225 lines), the driver: core/fight4_sim.mjs bout(), the
self-check: core/fight4_check.mjs. Design spec: docs/superpowers/specs/2026-12-01-fight4-open-exchange-design.md.

## What would a human do?
Port line by line, keep the names, and prove it with golden fixtures dumped from the original (the usual way a rules engine is
moved between languages): record seeded bouts in JS, replay them in GDScript, diff every line.

## Prefab check
Nothing to reuse: no GDScript port exists; the old game's BoutRules.gd / Exchanges.gd are a different fight (do not use them).

## Do, in order
1. FIXTURES - proto/twohands/tools/fight4_dump.mjs (node ESM, under 200 lines, usage line on top). It drives a bout EXACTLY like
   fight4_sim.mjs bout() (same newGame, same bot rngs rngOf(s*7+3) / rngOf(s*11+5), same call order) and records per bout:
   `{tune_over, TUNE (full, after overrides), BOT (full), a, b, seed, level:[l0,l1], decisions:[{phase:'lead',k,plan} |
   {phase:'answer',k,ans} | {phase:'react',k,ch} | {phase:'corner',k,pick}], log:[every log entry with ALL its fields: t, s, v,
   d, r, x, start, and the meta], end:{winner, how, score, kds, pts, dealt, rolls, head, body, st}}`.
   Sets in tests/fixtures/fight4/ (one JSON per set, each under 1.5 MB - fewer bouts rather than fewer fields):
   - default.json: the 6 ordered pairs of silk / iron / ghost, seeds 30 and 31, level 1 v 1; + the 6 pairs at seed 32, level 2 v 1.
   - startmid.json: tune startD:2, the 6 pairs, seed 33, level 1 v 1.
   - switches.json: the 6 pairs, seed 34, level 1 v 1, with the OFF switches on so their paths run: cd:1,cdStyle:1,cdAns:1,
     slipTire:1,backCounter:1,stCap:1,fresh:5,leadCrit:5,leadMore:1,blockPay:1,landBack:1,breakLead:1,breakStay:1,blockW:3,
     shortLead:1,hurtWin:1,wide:6,tie:2,outBody:1,feintHalf:1,feintAgain:1,slipDull:2,clinch2:60,guardHit:5,guardW:5,kdLight:1
     (a switch that makes a bout throw: drop it and say so).
   - corner.json: 3 pairs, seed 35, G.askCorner = [1,1], each corner picked by cornerAuto and recorded as a decision.
   + tests/fixtures/fight4/README.md (what each file is, the command that rebuilds it).
2. THE RULES - scripts/rules/fight4/ (F4Data.gd: RING, RANGE_N, CRIT_MUL, CHIP, CARDS, BASICS, STYLES, TUNE defaults, POOL, the
   rng; F4Odds.gd; F4Rules.gd ...; split so NO file is over 500 lines). Port EVERY TUNE switch, on and off - the page and the game
   stay one rulebook. G is a Dictionary with the JS fields (or a RefCounted - your call, say why); TUNE is a per-game Dictionary a
   caller can override. Static funcs, no autoloads. Keep the JS names (snake_case fine) so a reader can go line by line.
   EXACTNESS (the traps):
   - rngOf: Math.imul and `>>>= 0` are uint32; `s >> 17` converts to SIGNED int32 first; `<<` wraps at 32 bits. GDScript ints
     are 64-bit: mask each op, convert to int32 explicitly; imul = the low 32 bits of the product (split into 16-bit halves so
     the 64-bit product cannot overflow). r() = s / 4294967296.0.
   - Math.round(x) = floor(x + 0.5); clamp as max(lo, min(hi, v)).
   - JS numbers are doubles (stCap can make stamina fractional): print numbers in log text exactly as JS String(n) does (5, not
     5.0; 2.5 as 2.5) through one helper.
   - JS Array.sort is STABLE (payable() sorts): write a stable sort; GDScript sort_custom is not.
   - JS object key order: integer-like keys first ascending, then string keys in insertion order - mirror it where the code
     iterates an object (cd, cdA, hab.count, hab.follow ...).
   - Keep G.sim (a look-ahead copy skips say() and stats) and the one-roll test fields (flipAt / flipTo / flipSeed).
3. tests/fight4_rules_match_test.gd (extends SceneTree): for every bout in every fixture, build G with the fixture's TUNE (and
   askCorner when corners are recorded), replay the decisions in order, compare every log line's text, its s and v, then the end
   block. On a mismatch print bout, line index, both texts, and stop that bout. Also TUNE parity: every key of default.json's TUNE
   equals the GDScript default TUNE (this catches a JS default moving later - the main session may flip startD to 2 while you
   work: then re-dump and fix the one default). Print `FIGHT4_RULES_MATCH failures=N bouts=M lines=L`, quit 1 on any failure.
4. THE BOT - port oddsBot(level 1 and 2), cloneG, BOT, pattern and every helper they use (not LINES / random unless oddsBot
   needs them) to scripts/rules/fight4/F4Bot*.gd (under 500 lines each). Same rng order as the JS; a clone gets rngOf(seed) as
   cloneG does. A Math.random anywhere in the JS path: report it.
5. tests/fight4_bot_match_test.gd: drive every fixture bout like the dumper does with the GDScript bots choosing; each decision
   must equal the recorded one and the end block must match. Print `FIGHT4_BOT_MATCH failures=N bouts=M decisions=D
   ms_per_decision=X`. Over ~4 minutes for all bouts? Keep default.json + switches.json whole and a subset of the rest, and say so
   in the test header. Report ms per decision at level 1 and at level 2 (the game calls it live; over ~400 ms at level 2: say
   where the time goes).
6. Your own adversarial pass before you finish: list every JS branch (each TUNE switch, each answer and react kind, ropes /
   circle, knockdown and chin hold, KO by body, draw and tie-breaks, hold warnings and points, feint paths, corner picks,
   cooldowns), grep the fixtures for the text each prints, and for each branch no fixture reaches add a case to
   tests/fight4_rules_edge_test.gd built from a hand-made state (or a forced roll) with the JS truth taken from a small node
   script you run (scratch: E:\FightCamp\wt_tmp\GODOTFIGHT1A\), never from reasoning alone.

## Running Godot (nothing may open on his monitors)
`"$LOCALAPPDATA/Programs/Godot/Godot_v4.7.2-stable_win64.exe" --headless --audio-driver Dummy --path E:/FightCamp/Lean --script
res://tests/<name>.gd` - never the `_console.exe`. One test at a time; the watchdog before a long run (WORKER_S566.md).

## Not allowed
- No edit to any proto/twohands file except the new tools/fight4_dump.mjs. No Godot scene, no UI, no title screen (that is B).
- Do not ask questions: decide, write why in the result page, carry on.

## Contract
- OWNS: proto/twohands/tools/fight4_dump.mjs, tests/fixtures/fight4/ (the JSON sets + README.md), scripts/rules/fight4/ (new
  F4*.gd files), tests/fight4_rules_match_test.gd, tests/fight4_bot_match_test.gd, tests/fight4_rules_edge_test.gd,
  docs/GODOTFIGHT1A_RESULT.md
- RED_TEST: tests/fight4_rules_match_test.gd (red until the port exists)
- REGRESSION: `node proto/twohands/core/fight4_check.mjs` -> unchanged count, bad=0
- VISUAL: none

## End
docs/GODOTFIGHT1A_RESULT.md: the API (one line a function), files with line counts, the three pass lines, the branch table
(covered / added / uncovered), ms per decision, anything that does not match and why. Last line `GODOTFIGHT1A DONE` (or
`GODOTFIGHT1A BLOCKED: <why>`). Commit your paths by pathspec, push, stop.
