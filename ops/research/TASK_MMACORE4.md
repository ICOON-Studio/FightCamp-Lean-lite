# TASK MMACORE4 - tune MMA Duel v1.2 + ALL3_SPEC to pass its release gates; the ? strip first (S606)

Kind: rules probe (JavaScript engine + bots + measurement; nothing in the game changes). Model: Opus 5.5, high.
Discipline: card-battler balance, information design (hidden cards and reads). Seat: console worker (PC). Read
`ops/research/WORKER_S566.md` first. Work in the WORKTREE E:/FightCamp/wt/mmacore1 on a NEW branch `mmacore4` cut from origin/main
(MMACORE3 is merged there). Node only, at most 2 node processes. Run the watchdog before EVERY batch
(`powershell -NoProfile -ExecutionPolicy Bypass -File E:\FightCamp\Lean\ops\Tools\pc_watchdog.ps1 -Once`; RED = wait 5 min). A
second worker (MMAPORT1) is moving v12 into GDScript at the same time. Check your process count, not the tab count.

## Why
The owner chose MMA Duel as the game's fight core (Q-S294-432, "Yes, MMA Duel core", then "Yes, start both"). MMACORE3
(docs/MMACORE3_RESULT.md - read it whole) found that v12 + ALL3_SPEC passes 7 of 10 release gates. That arm is: NARROW answers; a
Read pays only when answered by a fitting specialist card, never Basic Cover; two draws a turn; health at two thirds; and SUBFIX.
These still fail:
- the ORACLE CEILING: a bot that sees every hidden card wins only 57.1 (bar 65). The Read is worth +5.8 (bar 5, barely). This is
  the owner's own idea, the ? strip (memory: his ?-?-?-? strip). It must matter, so it goes FIRST.
- draws 10.5% (bar <= 2): judges score most rounds level.
- strikers v grapplers 59.1 (bar 47-53); Boxer v BJJ 67.8 (no side > 60); BJJ overall 39.3 (each fighter 45-55).

## Do
Base = v12 + ALL3_SPEC (`--arm` with stakesSpecOnly), the same four fighters, decks, seeds and bots as MMACORE3. Each lever is a
NEW rule flag, default off. Run each lever as a separate arm, one at a time (16 pairings n >= 500, Read / oracle rows n >= 50 x 16).
Then run the best combination. The lever families are below; you choose the exact values.
1. The ? strip (FIRST). Make the right answer depend on the hidden card. Candidate levers:
   - Basic Cover weaker, or limited: once a round, or a stamina cost, or PARTIAL at best.
   - Specialist answers stronger against their own family and worse against others.
   - A wrong guess punished: a specialist card that does not fit gives a free counter window.
   - Reads cheaper or more plentiful.
   - The tell carries a little more, e.g. the timing class also names the target band.
   Bar: oracle v NOREAD >= 65 AND Read premium >= 5 AND fixed plan <= 60, with the "always Read the first attack" plan in the grid.
   MMACORE3's ALL3 shows that exploit returns the moment a broad answer is paid.
2. Draws. Candidate levers: a must-score rule (no 10-10 round unless truly even, broken by damage, then control, then momentum),
   or a sudden-tiebreak judge. The judge weights are frozen by the designer: say which you changed and why. Bar <= 2%.
3. Matchups. Candidate levers: deck content first (the BJJ deck's entries, the Boxer's anti-grappling), numbers last. Bars:
   strikers 47-53, no side > 60, each fighter 45-55, no fighter beats all three.
4. The final candidate gets the FULL instrument:
   - the 85-plan fixed grid + the 14 best at n=400 on fresh seeds, with the always-Read-first plans;
   - the four patch-9 policies;
   - the release gates table, v12 / ALL3_SPEC / each lever / final, side by side.
5. Write the final ruleset as DATA the game can load:
   - `proto/mmaduel/engine/rules_v13.json`: every flag and number of the final arm, names stable;
   - `content_v13.json` if card numbers or decks changed (generated, like content_v12).
   MMAPORT1's GDScript port reads the same keys, so name each key once and keep it.

## Feedback loops
- Read payoff -> sure block + hit back -> momentum -> Pressure Burst -> more hits. Cap: momentum 3, -1 a round, once an activation.
  Report momentum spent a bout per arm.
- A weaker Basic Cover -> more damage lands -> more finishes -> shorter bouts -> fewer Reads gained (+1 a round). Report Reads spent
  and round 3 reached per arm. Stop if finishes leave 45-60.
- Must-score judging -> more decisive rounds -> a leader can stall to the bell. Report voluntary passes in round 3 by the leader.
- One-rep trial first: one bout per lever, with the full event log read by you before any counted row.

## Not allowed
- No edit to proto/mmaduel/kit/, proto/mmaduel/kit_v1_1/, scripts/, tests/, assets/, proto/twohands/, proto/mmaduel/engine/dump/
  (MMAPORT1 owns it).
- You may edit proto/mmaduel/engine/v12/*.mjs ONLY to add flag-gated branches that default off. v12's default behaviour and
  ALL3_SPEC must not change by one log line: MMAPORT1's fixtures are recorded from them.
- No Godot, no browser. Raw rows go in E:/FightCamp/wt_tmp/MMACORE4/. Never `git add -A`. No questions in the tab.

## Contract
- OWNS: proto/mmaduel/engine/ (except dump/), docs/MMACORE4_RESULT.md, docs/mmacore4/
- RED_TEST: proto/mmaduel/engine/check_v13.mjs (new: each lever's rule, the final ruleset loads from rules_v13.json, the
  always-Read-first exploit stays below thinking). It prints `MMACORE4 CHECK: <x>/<y>`.
- REGRESSION, all unchanged:
  - node proto/mmaduel/engine/check.mjs (33/34), check_v11.mjs (35/35), check_v12.mjs (33/33);
  - validate_v12.mjs (11/11 on v12, and on the final ruleset);
  - `node proto/mmaduel/engine/v12/run.mjs trial --rules v12` matches docs/mmacore3/trial_v12.txt line for line.
- VISUAL: none

## Result
`docs/MMACORE4_RESULT.md`:
- the lever table (one row per lever, every gate);
- the final ruleset's gates side by side with v12 and ALL3_SPEC;
- the fixed-plan grid on the final;
- the four policies;
- "Numbers the designer froze that I changed" (each with why);
- ONE plain verdict for the owner (no jargon): does the ? strip matter now, and what still fails.
RESULT lines:
- `RESULT: check_v13.mjs -> MMACORE4 CHECK: <x>/<y>`
- `RESULT: final release gates -> <passed>/<total>`
- `RESULT: oracle -> <n>, Read premium -> <n>`
Commit by explicit paths on `mmacore4`, push, last line `MMACORE4 DONE`.

## Prior research
MMACORE1_RESULT, MMACORE2_RESULT, MMACORE3_RESULT (read whole). LEVERS_SCOPE_S604: small effects move nothing, and one answer
dominates. QFORMAT1_RESULT: blocking a fixed zone blind wins, the exploit the Read payoff can bring back. DEFENCE5: the rules
pay a read, but the opponent gives nothing to read; the tell must carry information.

## What would a human do?
Make the hidden card matter first, because it is the game's signature. Change one thing at a time against the same seeds, keep
the old arm as the control, and look for the dumb plan that beats the new rule before calling it fixed.

## Prefab check
None: our engine.
