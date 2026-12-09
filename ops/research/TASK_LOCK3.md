# TASK LOCK3 - the zone answer: why "block where his first punch goes" wins, then three fixes (S604)

Status: DONE (S606, collected; S610 marked it so the visual-gate check stops listing a finished brief)

Kind: rules probe (JavaScript; scratch TUNE switches, nothing ON in the game until Claude ports a passer). Model: Opus 5.5, high.
Discipline: Puncher's Chance card fight balance (proto/twohands/core, the Fight4 boxing deck). Seat: console worker (PC) - read
`ops/research/WORKER_S566.md` first. Estimate: 3-5 hours (node only, 2 processes at most, the watchdog before each start).

## Why
The scope: `ops/research/LEVERS_SCOPE_S604.md` (read it whole) - phase 1. PROGRESS7 found, and LOCK2 confirmed with its lead
switches on: ONE fixed plan wins 72.2% (lv1) / 76.5% (lv2) against the odds bot - lead body jab, body hook, rear hook, step in;
answer EVERY lead with a Block of the zone of his first punch (the first punch is always shown). Same lead with no answer: 14.6%.
Bar: the best fixed plan <= 60% at both levels. This is a METHOD finding: no new patch round elsewhere until it is fixed.

## Do
1. Read: LEVERS_SCOPE_S604.md, docs/PROGRESS7_RESULT.md + docs/progress7/agg.txt, docs/LOCK2_RESULT.md (branch lock2:
   `git show origin/lock2:docs/LOCK2_RESULT.md`), the runner proto/twohands/tools/progress7/ (probe, run, agg - reuse them; LOCK2's
   copy is proto/twohands/tools/progress7_lock2 on branch lock2), core/fight4_rules.mjs (answers, the block at line ~213, blockP,
   guardFade for the lead Guard), core/fight4_bots.mjs (habitAnswer, guessCombo, chooseLead: what the bot knows of HIS habits).
2. MEASURE first, on main (and on main + LOCK2's switch set from branch lock2, as a second arm): per lead of the house bot, how
   often punches 2-4 go to the OTHER zone after the shown first punch; the block's stop by punch position; how the bot's leads
   change (or not) against a man who blocks the shown zone every time (hab.ans / hab.see). Write the table first.
3. PROBE three fixes, each a scratch TUNE switch (default OFF), alone then paired, 2 seeds each at n=240, the passers at 4 seeds
   n=480, both bot levels:
   - BLOCKFADE N: a Block's stop falls N per punch after the first (as guardFade does for the lead Guard); try N = 8, 12, 16.
   - ZONESWITCH: the leading bot reads a habitual shown-zone blocker (its own G.hab of the other man) and opens in the zone it
     expects him NOT to block, or follows a shown body punch with head punches; the trigger is the habit share (try 0.5 / 0.7).
   - SHOWNOT: against a habitual shown-zone blocker the bot feints the shown punch (the feint exists; FEINTANY on) more often.
   The instrument: PROGRESS7's fixed-plan grid search (lead screen -> s1b -> coarse grid of leads x 10 answers -> top 5 at n=480 on
   fresh seeds). Also report the bots' style rows (Silk / Iron / Ghost, every pairing 45-55), early endings (+-3 of main), the
   lead-change rate (LOCK2's band) and the hedger's own line.
4. One-rep trial first: one bout per switch with the log printed and read by you before any 240-bout row.
5. `docs/LOCK3_RESULT.md`: the measure table, each switch's row, the verdict in one line for the owner (plain words), and the
   exact port list for the passing set (which TUNE keys, values, both homes). Do NOT port: Claude ports by diff.
6. Commit on branch `lock3`, push, end with `LOCK3 DONE`.

## Feedback loops
- A weaker block -> more damage lands -> earlier stoppages -> shorter bouts: cap = early endings within +-3 of main (bar).
- ZONESWITCH: the bot reads a blocker -> the blocker mixes -> the read weakens -> the bot stops switching: self-limiting; the
  one-rep trial and a 10-bout log check it settles (no ping-pong every exchange).
- BLOCKFADE + LOCK2's lead switches: the lead changes more AND blocks weaken -> a runaway leader? cap = LOCK2's lead-change band.

## Not allowed
No edit to the game's files (scripts/, tests/) and no switch ON in proto/twohands/core on main. Nothing opens on his monitors.
Never two Godot jobs (none needed: node only).

## Contract
- OWNS: proto/twohands/tools/lock3/, docs/LOCK3_RESULT.md, docs/lock3/
- RED_TEST: - (probe: PROGRESS7's fixed plan reads 72.2 / 76.5 on main - the red line)
- REGRESSION: node proto/twohands/core/fight4_check.mjs (must pass unchanged with every switch OFF)
- VISUAL: none

## Prior research
LEVERS_SCOPE_S604, PROGRESS7, LOCK2, LOCK1A (budgeted clinch, crit cap), GUARD2 (guardFade on the lead Guard), DEFENCE5/6
(the hedger, the ceiling), FEINTANY2, SYNERGY2B (the instrument: 25 head = +17.7 points). `python ops/Tools/prior_research.py block
zone fade habit` before step 3.

## What would a human do?
A card-game designer facing one dominant defence weakens it where it is strongest (later punches) and lets the opponent punish
the habit - the two cheapest, most readable changes - before adding anything new.

## Prefab check
None (rules probe).
