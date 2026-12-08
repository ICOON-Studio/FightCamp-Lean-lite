# TASK CAGE1 - cage pressure: measure it switched off, and versions that bite from the first push (S609)

Kind: rules probe (node engine), then page + game for the arm that wins. Model: Opus 5.5, high. Discipline: card-game design,
balance measurement. Seat: console worker on the PC.

## Why (the owner, S609, word for word)
He asked "what is cage pressure, how is it measure , what it does, where it is shown ?" - answer: a 0-3 counter on the man whose back
is to the cage; Cage Cut (contest) and a clean Teep add 1; Pivot Out, stepping away, a knockdown or the ground take it off; it does
NOTHING until 3, where he cannot play step-back cards or step-out answers; shown only as the small CAGE status tag. His reply:
"it doesnt sound like a important mechanic what if you ignore it ?", then "measure it and see if you can make it more impactful".

## Read first
- The engine: `proto/mmaduel/engine/v12/state.mjs` (addCage, pressured, pinned), `odds.mjs` (retreat illegal when pinned; Cage Cut
  contest: control + Speed + Power v Speed + Defense), `resolve.mjs` (CAGE effect: MID -> CLOSE, +1; Teep cage_push when it lands
  clean; Pivot Out resets; stepping AWAY -1), `sim.mjs` (the bots' value of it), `content_v16/v17/v18`.
- The instrument: `proto/mmaduel/engine/deadturn2/` (run_d2.mjs = the arms harness, taxo_d2 = the four-way turn split,
  write_v18.mjs = how a TEST set is written from a base + named keys), `docs/DEADTURN2_RESULT.md` (the tables and gates to repeat).
- The wrong hover text: `proto/mmaduel/web/words.mjs` CAGE: "Cage Cut cards need it" - it is Pivot Out that needs it.

## Do
Base = TEST 1.8 (rules_v18 / content_v18). One-rep trial (50 bouts, Boxer v Kickboxer) per arm, then the full instrument
(4,800 bouts LOOKAHEAD v LOOKAHEAD, 16 pairings x 300, seat swaps, the 10 gates with the fixed-plan grid, the Read premium,
fighters, worst pairing, finishes with the KO / TKO / SUB / decision split, the four-way turn split, no-attack turns, range changes).
Arms (fighter stats, card damage, health and judge weights unchanged in every arm):
- OFF: rules.cage false; Cage Cut becomes a plain step-in (MID -> CLOSE on a won contest, no counter); Pivot Out leaves the basics;
  Teep's push goes. The control for "ignore it".
- BITE ON EACH POINT (try each alone, then the best pair), the counter still 0-3, still reset by Pivot Out / a knockdown / the ground:
  (a) +1 to hit on the pressured man per point (his back is to the cage, he cannot roll with the punch);
  (b) he gets 1 less breath back per point at the turn's start;
  (c) his step-back / step-out costs +1 breath per point (escaping costs; still legal until 3);
  (d) at 2+ his answer cards cost +1 breath (cornered); keep the pin at 3.
  Name your own arm if the data points somewhere better (cite which number).
- Keep the pin at 3 in every BITE arm; Pivot Out must stay a real answer (its use rate, and how often a pressured man escapes).
Pick: the arm that keeps every gate, no fighter beating all three, the Read premium >= 8, finishes 45-60, the striker mirror not
worse than TEST 1.8, AND that changes the bout (cage events a bout, share of activations under pressure, the pressured man's win
rate v the control, Kickboxer v Boxer / Wrestler). If OFF wins on simplicity with equal balance, say so - removing it is an option.
The winner goes in as TEST 1.9 (rules_v19 / content_v19, written by a script from v18) on the page pick screen and in the game
(MDContent.RULESETS, data copies + data_sync, PCText regenerated), with plain words: the card text says what a point does
("cage pressure +1: he is hit 1 easier") and the CAGE status shows its points and what they do on hover. LIVE 1.6 unchanged.
Fix the words.mjs CAGE hover text either way.

## Feedback loops
- Pressure -> easier hits / less breath -> more damage -> a knockdown -> the pressure resets: the reset caps the loop; check no bout
  is decided by a pin loop (pressured activations in a row, max per bout).
- Pressure -> he cannot escape -> more Cage Cuts -> more pressure: capped at 3, Pivot Out and the ground reset it; measure Pivot Out
  use and escape rate.
- One-rep trial (50 bouts, Boxer v Kickboxer) for each arm before the full instrument.

## VISUAL GATE
Build step only: page and game at 1920x1080, opened with the file tool (nothing on his monitors; game on the hidden desktop): a
fighter on the cage at 1 and at 3 (the status and its hover), the Cage Cut card text. HUDTOP1 is reworking the top panels in the
main checkout (hud.mjs, PCHud.gd): do not edit those two files - if the CAGE status needs a change there, wait for HUDTOP1 to land
(it commits to main; check git log) and build on its version.

## Not allowed
LIVE unchanged; rules_v14..v18 / content_v14..v18 unchanged. No stat / damage / health / judge change. No glow, no generated art,
nothing near the fighters. Do not touch the fighters' frames (MMAGEAR1C) or Fight4Life*. Never git add -A, reset --hard,
checkout ., clean or a bare stash; never git gc.

## Work
New worktree: `git worktree add E:/FightCamp/wt/cage1 -b cage1 origin/main` (fetch first with --no-write-fetch-head), seeded
(`powershell -NoProfile -ExecutionPolicy Bypass -File ops\Tools\seed_godot_cache.ps1 -Worktree E:\FightCamp\wt\cage1`) before any
Godot run. E: is low (17 GB): no big temp files. Godot headless only (--audio-driver Dummy, the plain win64 exe), the watchdog
before each Godot job, windowed only on the hidden desktop. Commit on cage1 after each step and push; do not merge to main.

## Contract
- OWNS: proto/mmaduel/engine/cage1/, proto/mmaduel/engine/check_cage1.mjs, proto/mmaduel/engine/rules_v19.json,
  proto/mmaduel/engine/content_v19.json, proto/mmaduel/engine/v12/ (only behind a new rules key, off by default),
  proto/mmaduel/web/loader.mjs, proto/mmaduel/web/words.mjs, proto/mmaduel/web/version.mjs, scripts/rules/mmaduel/ (the port of the
  same keys), scripts/ui/mmaduel/PCText.gd, assets/data/mmaduel_rules_v19.json, assets/data/mmaduel_content_v19.json,
  tests/mmaduel_data_sync_test.gd, docs/CAGE1_RESULT.md, docs/cage1/
- RED_TEST: proto/mmaduel/engine/check_cage1.mjs (the chosen arm's keys, its numbers in range; red on main: no v19)
- REGRESSION: check_web (+ WEB_RULES=v16), check_deadturn2, check_rulecheck1, check_tourney1, mmaduel_rules_match_test,
  mmaduel_bots_match_test, mmaduel_screen_test, mmaduel_data_sync_test, golden_path_test
- VISUAL: docs/cage1/*_web.png, docs/cage1/*_godot.png (opened)

Every result line `RESULT: <check> -> <exact pass line>`. A plain one-paragraph answer for the owner at the top of the result.
Last line `CAGE1 DONE`.

## Prior research
docs/DEADTURN2_RESULT.md (the harness and gates), docs/RULECHECK1_RESULT.md (G: applies_status CAGE_PRESSURE unread), MMACORE3 (patch 7
defined the cage), memory: a pass needs a grid SEARCH for the best fixed plan.

## What would a human do?
A fighting-game designer makes the cage a place you fear from the first step back: each push makes the next hit easier or the escape
dearer, and the way out (pivot) a real decision - or cuts it if it adds a word without a choice.

## Prefab check
None: our own engine and instrument.
