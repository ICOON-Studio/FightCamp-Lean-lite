# READSTRIP2 - the "?" strip's balance probe: how much uncovering keeps reading a puzzle (S603; Arena)

Kind: a probe (numbers only, nothing ON). Model: Arena agent (node). Discipline: card-fight balance.
Branch `readstrip2` off main. Asked again by the owner on 6 Dec: "did the ?-?-?-? format passed balance ?" - not yet; this is it.

## The owner's idea (memory project_question_strip_idea_s601)
His opponent's turn starts as ? - ? - ? - ?; it is uncovered in two steps (attack or not, then which attack), earned by defending
it right; by the pattern seen (1st ?-?-?-?, 2nd attack-stepin-attack-stepback, 3rd all; a changed pattern reads stepin-?-?-?).
"i give you ideas you may change according to your best judgement".

## What exists (read each before you measure)
- `proto/twohands/core/fight4_readstrip.mjs` + `fight4_readstrip_check.mjs` (45 checks PASS): reveal(book, sequence, range,
  options) -> 4 slots {level 0..3: ?, kind, lane, name}. Spec ops/research/TASK_READSTRIP1D.md. NOT wired into the fight yet.
- ops/research/READSTRIP_SCOPE_S601.md (read it whole): the decisions - three KEYS (Kalli's opener, John's habit, the owner's exact
  sequence), three DEPTHS (kind -> lane -> name), the house fighter ANSWERS once read, a PAID LOOK (two forms), the feint the only lie.
- DEFENCE5: the all-seeing defender won 71% - the ceiling to stay well under. DEFENCE6 (merged): the house habits per state -
  the thing an uncovered slot shows.

## The work
0. JOHN'S RISK 3 FIRST: per range (Long, Mid, Close) on today's boxing cards, how many playable punches over both lanes. A range
   with fewer than three means naming the movement names the punch - report it before any sweep.
1. A scratch copy of core (as LOCK1A / KICKBAL1 did), the strip as a SWITCH (0 = main, identical bouts to the hash - a one-rep
   identity trial), the reader as a bot rule: it answers what the revealed slots show (a named punch -> its best answer; a lane
   -> that lane's guard; a kind -> step back or cover; ? -> the house answer).
2. ARMS: key (opener / habit / exact) x free depth (stops at kind / lane / name) x house answers once read (on / off) x paid look
   (off / 1 stamina a slot / a Watch answer). Population: Silk, Iron, Ghost in all six ordered pairings, both bot levels.
3. A GRID SEARCH for the best FIXED plan in each arm (memory feedback_bars_must_search_s600) before any bar counts.
4. BARS (both bot levels): the reader beats a hedger by 55-60 (not more than 62: the 71 ceiling must stay far); no fixed plan
   over 60; the thinking premium (core3_skill) does not fall; the clinch share inside LOCK1AP's bar; early endings +/- 5 of main.
5. `docs/READSTRIP2_RESULT.md`: the table per arm, the best set (key, depth, answer, look), the port list for both homes, and a
   one-line plain verdict for the owner. Two fresh critics on BALANCE and DEPTH only (no fun score: nothing is played), bar 7.

## OWNED FILES
proto/twohands/tools/readstrip2/, docs/READSTRIP2_RESULT.md, docs/readstrip2/. NOT: proto/twohands/core/*, scripts/, tests/, pages.

## Test command
`node proto/twohands/tools/readstrip2/readstrip2_probe.mjs n=20 seed=1 only=identity` (the one-rep trial), then the full runs
with output redirected to files (2 node processes at most).

## Contract
- OWNS: proto/twohands/tools/readstrip2/**, docs/READSTRIP2_RESULT.md, docs/readstrip2/**
- RED_TEST: the arm "strip off, reader on" reads the reader at the hedger's share (nothing to read = no premium)
- REGRESSION: `node proto/twohands/core/fight4_readstrip_check.mjs` stays 45 PASS; `git status` shows no change under proto/twohands/core
- VISUAL: none

## Prior research
`python ops/Tools/prior_research.py read strip reveal pattern defence`: READSTRIP1_JOHN.md, READSTRIP1_KALLI.md, the scope page,
DEFENCE5 / DEFENCE6 results, KICKBAL1 (the probe pattern). Say which you follow.

## What would a human do?
Play ten bouts where you see his whole turn and ten where you see nothing, then find the amount of seeing where you win by
thinking and not by arithmetic.

## Prefab check
The probe pattern exists: proto/twohands/tools/kickbal1/, proto/twohands/tools/lock1a/. The strip module exists. Nothing to fetch.

## Feedback loops
- Uncovered slots -> the reader defends better -> he lands less -> he changes pattern (house answers) -> slots go back to ? ->
  the reader defends worse. Cap: the answer fires at most once per round; measure with it on and off.
- Uncovering is earned by defending right -> a good defender sees more -> defends better still (a rich-get-richer loop). Cap: at
  most 2 slots uncovered a turn by play; a paid look adds at most 1.
- Paid look costs stamina -> less punching -> fewer points. Cap: read the reader's own landed share in every row.
One-rep trial: identity (switch 0 = main's hash) on ONE pairing at n=20 before any sweep.

## PC rules / cloud
Cloud (Arena): node only. Push the branch; do not merge; never delete or skip a test to go green.

## Acceptance
Risk 3 count, identity, every arm with its fixed-plan search, the best set against the bars on both bot levels, the port list,
two critics; committed and pushed on branch readstrip2, NOT merged. End with READSTRIP2 DONE or READSTRIP2 FAILED: <reason>.
