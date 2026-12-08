# TASK ANSWER3 - "a Read earns a second answer": the Boxer fix, then the rule goes live (S608)

Kind: probe, then build. Model: Opus 5.5, high. Discipline: game balance, deterministic simulation; the page (JS) and the Godot port.
Seat: console worker (PC), AFTER COMEBACK1 is merged (both touch proto/mmaduel/engine/v12/*.mjs).
Read first: `docs/ANSWER2_RESULT.md` whole (the A2R arm, why v15 fails: the Boxer), `docs/READCARD1_RESULT.md` (instrument, gates),
`docs/V15MIX1_RESULT.md` (v15), `docs/COMEBACK1_RESULT.md` if merged, proto/mmaduel/engine/answer2/a2.mjs, rulings.json,
`ops/research/WORKER_S566.md`.

Work in a NEW branch `answer3` from origin/main in the worktree `E:/FightCamp/wt/answer2` (E: is low on space; COMEBACK1 is
merged and pushed by then). Node only for steps 1-2; Godot (one job at a time, headless) for step 4. Rows to
`E:/FightCamp/wt_tmp/ANSWER3/`.

## Why (the owner, S608)
ANSWER2 measured two answers on his turn; the best arm was A2R (a second answer only after a Read this turn: Read premium 9.9 ->
16.8, thinking 77 -> 80), but on v15 every arm fell to 7/10 gates because a second answer blunts the Boxer's Combo chain (Boxer
47.5% -> 43%, the Wrestler beats him 61-62%). Board Q-S294-438 "Two answers on your turn, measured: keep one, or let a Read earn a
second (needs a Boxer fix)?" - his answer: **"Read earns a second"**.

## Do
1. THE BOXER FIX (probe, A2R on v15 + slots 3 every arm, the READCARD1 instrument v the control = today's v15): at least
   BX1 "the second answer cannot touch a Combo chain card" (a chained punch, 2nd or 3rd of a chain, is not answerable by the
   second answer), BX2 "the Boxer's chain gets +1 Combo when a Read is spent against him" (or another volume edge back - say why),
   BX3 the two together; a grid search for the best fixed plan (never hand bars). Pick the arm that keeps 10/10 gates on v15 with
   the Read premium still above A2R-without-fix. If none keeps 10/10, stop at step 1 and report the best with its failing gate.
2. Make it the rule: the chosen keys go into `proto/mmaduel/engine/rulings.json` (his rulings sit on top of the measured rules; the
   strip stays 3) for BOTH rule sets the page offers, unless the probe shows LIVE 1.4 breaks - then TEST 1.5 only, said plainly.
3. THE PAGE: the second answer shows on his turn: the ANSWER counter reads 1 -> 2 once a Read is spent this turn (the token
   lights with a short "READ: +1 ANSWER" tag beside the counter, no glow - his rule), the answer card row stays open after the
   first answer when a second is earned, HOW TO PLAY line "HIS TURN" and the ANSWER tooltip say it in plain words, HINT knows it.
   Version bump + changelog line (his rule). check_web.mjs on v14 and v15 stays green, plus new checks for the second answer.
4. THE GAME: the same in the Godot port (scripts/rules/mmaduel + its HUD, assets/data/mmaduel_rulings.json): the match test (JS v
   GDScript on recorded bouts) green with the new key; stills of his turn with the second answer, game beside page, OPENED.

## Feedback loops
- Read -> second answer -> fewer hits land -> fewer finishes -> longer bouts -> more turns -> more Reads earned (Study Him) ->
  more second answers: capped by readsMax 3, the answer cap 2 a turn, and the round count (3 x 4 turns, fixed); report Reads
  spent a bout and finishes % against the gate (45-60).
- Second answers blunt chains -> chain fighters lose -> the fix gives the chain back -> more chains -> more answers spent on
  them: capped by the 3-slot strip and the 2-answer cap; report the Boxer's win rate per opponent.
- A one-rep trial first: 50 bouts of each arm v the control on Boxer v Wrestler; stop if a log shows 3 answers in a turn or a
  second answer without a Read.

## Not allowed
No change to rules_v14.json / rules_v15.json / content files (the ruling goes in rulings.json). No generated art, no Ludo, no glow.
Never `git add -A`. Ask nothing: decide, write it in the result.

## Contract
- OWNS: proto/mmaduel/engine/answer3/, proto/mmaduel/engine/check_answer3.mjs, proto/mmaduel/engine/answer2/a2.mjs,
  proto/mmaduel/engine/v12/turn.mjs, proto/mmaduel/engine/v12/bots.mjs, proto/mmaduel/engine/v12/resolve.mjs,
  proto/mmaduel/engine/rulings.json, proto/mmaduel/web/ (turn UI, words, help, version), scripts/rules/mmaduel/, the mmaduel HUD
  scripts under scripts/ui/, assets/data/mmaduel_rulings.json, tests/mmaduel_*_test.gd, docs/ANSWER3_RESULT.md, docs/answer3/
- RED_TEST: proto/mmaduel/engine/check_answer3.mjs (does not exist on main)
- REGRESSION: check_v12 33/33, check_v13 17/17, check_v14 13/13, check_guard 14/14, check_signature 12/12, check_run 11/11,
  check_answer2 8/8, check_comeback (if merged), proto/mmaduel/web/check_web.mjs (v14 and v15), the mmaduel GDScript match tests
- VISUAL: docs/answer3/his_turn_second_answer_web.png, docs/answer3/his_turn_second_answer_godot.png (opened)

## VISUAL GATE
The second answer is seen on his turn, page and game, at 1920x1080: the counter 1 -> 2 after a Read, the open answer row, the
tooltip; no card cut by the screen bottom; game beside page; both stills opened by the worker; closed by the owner's eye.

## Result
`docs/ANSWER3_RESULT.md`: the fix chosen and why, the arm table v the control, the gates, the page and game changes, the stills.
RESULT lines: `RESULT: check_answer3.mjs -> <CHECK line>`, `RESULT: <arm> -> gates <n>/10, Boxer <x>%, Read premium <x>` (per
arm), `RESULT: check_web v14 / v15 -> <lines>`, `RESULT: <match test> -> <pass line>`. Commit by explicit paths on `answer3`, push,
last line `ANSWER3 DONE`.

## Prior research
ANSWER2 (the four arms, the Boxer finding), READCARD1, V15MIX1, SIGNATURE1 (the Combo chain), GUARDPOOL1, MMAPORT3 (the port and its
match test).

## What would a human do?
Fix the one fighter the new rule hurts before shipping it, measure it on the same scales, then show the player plainly when he
has earned the extra answer.

## Prefab check
None: our own engine, page and port.
