# TASK READCARD1 - MMA Duel: Reads EARNED by play (cards), not handed out; the dominated-card audit (S606)

Kind: rules probe (JavaScript engine + bots + measurement; nothing in the game changes). Model: Opus 5.5, high.
Discipline: card-battler design and balance (deckbuilder resources, information design). Seat: console worker (PC). Read
`ops/research/WORKER_S566.md` first. Work in the NEW worktree `E:/FightCamp/wt/readcard1` on branch `readcard1` (cut from
origin/main). Node only, at most 2 node processes. The watchdog before EVERY batch
(`powershell -NoProfile -ExecutionPolicy Bypass -File E:\FightCamp\Lean\ops\Tools\pc_watchdog.ps1 -Once`; RED = wait 5 min).

## Why
The owner played the MMA Duel page (v0.606.x, proto/mmaduel/web) and said, word for word:
- "why do not use a mechanic for the reads and you just give it like that with no meaning , maybe it could be earned via cards"
- on Step In (basic) next to Close Distance (both "one step closer", one free, one 1 breath): "these do the same thing ? wtf is
  this balance ?"
Today a Read is a free token: 2 at the start, +2 each round break, 3 at most (rules_v13: reads0 / readsPerRound / readsMax). It
uncovers one ? of his turn; a fitting specialist answer after a Read is a sure stop + 4 back (readStakes). MMACORE4 made the Read
worth +11.7 (premium) and the oracle 71.3 - the ? strip matters. The ask: keep that, but the Reads must COME FROM PLAY.
(The step cards are not the same - Step In (basic) is long->mid, Close Distance mid->close - the page text was wrong and is fixed.
But the deck card Step In does both, for free: check whether Close Distance is ever worth holding. That is the audit below.)

## Do
Base = v13 (`proto/mmaduel/engine/rules_v13.json` + `content_v13.json`, loadV13), the four fighters, seeds and bots of MMACORE4.
Every lever is a NEW rule flag or a content patch, default off; one arm per lever, then the best combination.
1. Reads from play (FIRST). Candidate levers - you choose the values, add others if the study says so:
   - A Read card in every deck: e.g. "Study Him" (set-up, 1 point, NO ATTACK, +1 Read) - is it worth a turn point?
   - Existing actions that earn a Read: a landed jab ("finding the range"), an unanswered feint, a FULL stop of his attack (you
     read him once - earn the next one), a round won on the cards.
   - The free grant cut: reads0 0-1, readsPerRound 0-1 (with the earn levers on, never alone).
   - A fighter edge: one style earns Reads easier (the Counter-puncher idea), if the four decks need a difference.
   Bar (all must hold): Read premium >= 8, oracle v NOREAD >= 65, fixed plan <= 60 (with the always-Read-first plans and a "farm
   Reads, never attack" plan in the grid), each fighter 45-55, strikers v grapplers 47-53, draws <= 2%, finishes 45-60.
   Report per arm: Reads earned / spent a bout, by source, and the share of bouts where a fighter never had a Read.
2. The dominated-card audit. For every pair of cards one fighter can hold (deck + basics), list each card that is never better
   than another (same or wider ranges / positions, same effect, cost not lower). Fix each in content (cost, range or effect) or say
   why it is kept. Close Distance v Step In first.
3. The strip size (DATA ONLY, the owner decides on board Q-S294-434): run the final arm with `slots: 3` beside `slots: 4` and
   report the gates for both. Do not make 3 the default.
4. Write the result as DATA: `rules_v14.json` + `content_v14.json` (+ loadV14 the way loadV13 works), every new key named once.
   MMAPORT (GDScript) and the web page read the same keys next.

## Feedback loops
- Read earned by a landed strike -> sure stop + 4 back on his turn -> his damage drops -> you lead -> more landed strikes -> more
  Reads. Cap: readsMax 3 (keep it), at most one earned Read per source per turn. Report the leader's Reads v the trailer's.
- Read earned by a FULL stop -> next Read -> next sure stop: a defensive loop. Cap: the stop earns at most 1 a turn; report the
  "answer only" policy's win rate.
- A Read card costs a turn point -> fewer attacks -> fewer finishes -> more rounds -> more Reads. Report finishes and round 3 reach.
- One-rep trial first: one bout per lever with the full event log, read by you, before any counted row.

## Not allowed
- v13 must not change by one log line: the GDScript port's fixtures (MMAPORT1/2) and the page's check (proto/mmaduel/web/
  check_web.mjs, MMAWEB CHECK 3773/3773) are recorded from it. Edit proto/mmaduel/engine/v12/*.mjs ONLY with flag-gated branches
  that default off.
- No edit to proto/mmaduel/web/, scripts/, tests/, assets/, proto/twohands/, proto/mmaduel/engine/dump/. No Godot, no browser.
- Raw rows in E:/FightCamp/wt_tmp/READCARD1/. Never `git add -A`. No questions in the tab.

## Contract
- OWNS: proto/mmaduel/engine/ (except dump/ and the v13 files' contents), docs/READCARD1_RESULT.md, docs/readcard1/
- RED_TEST: proto/mmaduel/engine/check_v14.mjs (new): each lever's rule, v14 loads from its JSON, Reads come only from the earn
  sources when the free grant is off, the farm plan stays below thinking. Prints `READCARD1 CHECK: <x>/<y>`.
- REGRESSION, unchanged: check_v12.mjs 33/33, check_v13.mjs 17/17, `node proto/mmaduel/web/check_web.mjs` 3773/3773.
- VISUAL: none

## Result
`docs/READCARD1_RESULT.md`: the lever table (one row per lever, every gate); the final arm v v13 side by side; Reads by source;
the audit table (pair, why one is dominated, the fix); slots 3 v 4; "numbers the designer froze that I changed"; ONE plain verdict
for the owner (no jargon): where Reads come from now, and is it better than the free grant. RESULT lines:
- `RESULT: check_v14.mjs -> READCARD1 CHECK: <x>/<y>`
- `RESULT: final release gates -> <passed>/<total>`
- `RESULT: Read premium -> <n>, oracle -> <n>, Reads earned a bout -> <n>`
Commit by explicit paths on `readcard1`, push, last line `READCARD1 DONE`.

## Prior research
docs/MMACORE4_RESULT.md (read whole: what each lever did, why Read stakes made the ? strip matter). READSTRIP1_JOHN.md (games
that show intent: "read a range, not a card"; each slot narrows, never free). LEVERS_SCOPE_S604 (small effects move nothing).
Memory: his ?-?-?-? strip idea - the opponent's turn uncovered "earned by defending it right".

## What would a human do?
Look at how card battlers make information a resource you spend a turn on (scouting, scry, peek cards), give each deck one honest
way to earn it, then check the dumb plan (farm Reads, never fight) cannot win.

## Prefab check
None: our engine.
