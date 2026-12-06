# LOCK2 - lock the boxing fight, round 2: what the cup's round 2 named (S603)

**LOCK2 FAILED: the fixed-plan bar.** PROGRESS7's plan (body jab, body hook, rear hook, step in + block the zone of his first
punch) still wins 71.7% (level 1) / 73.5% (level 2) on the LOCK2 rules (bar 60), and two fresh critics scored BALANCE 6 / DEPTH 5
(bar 7). What DID pass its own bars is ported to both homes and green (below); the next fix is the zone answer.

## Summary for the merge
- PASSED and PORTED (both homes, tests green): the lead set E2 = leadMore 2 + heavyStop 1 + critKeep 0 + leadCap 3 (leadCapK 1),
  with the run of leads reset at the bell (critic A's code check); item E (ROLLED in the log); the tired penalty and the new lead
  rule said on the Block / Slip / Step back cards (web + .exe); v0.603.3.
- MEASURED, NOT TURNED ON: tiredDef 10 / 15, pBodyCrit 20 / 15, critCap 20 (+ body work), judge 0 / judge 3, clinchLead 1, the
  weighted tally (leadMore 3) - each fails a style or early bar (tables below).
- FAILED: the fixed-plan bar on PROGRESS7's population (the p7 table) and the critics' bar 7.

The task: ops/research/TASK_LOCK2.md. Branch `lock2` (worktree E:/FightCamp/wt/lock2), off main 61b62c15a. **Not merged.**
Method (followed, as LOCK1A / LOCK1AP): a scratch copy of proto/twohands/core (git archive of 61b62c15a, E:/FightCamp/wt_tmp/lock2;
the switches: docs/lock2/scratch.patch), every new switch 0 = today; each switch alone, then combinations, both bot levels, the
fixed-plan search; then the port of what passed to both homes and the same row re-run on the ported JS.
Prior research followed: LOCK1A (the method, the budgeted clinch habit, "thinking premium = the two-step bot v the one-step bot"),
LOCK1AP (the port and the bars it set), FIGHT4FIX1 (tiredDef), IRON1 (body work), memory feedback_bars_must_search_s600 (the
fixed-plan grid before any bar counts).
Code: proto/twohands/tools/lock2/ - lock2_probe.mjs (rows, habits, the identity trial), lock2_run.mjs (one node process per row and
seed, 2 at most, the watchdog before each start), lock2_agg.mjs. Queues docs/lock2/queueA-G.txt, raw rows docs/lock2/probe.jsonl,
tables docs/lock2/agg_final.txt (+ agg_why.txt: why the lead was kept / passed), runner logs runnerA-G.log.
Population (every row): Silk (out-boxer), Iron (pressure), Ghost (counter) - different numbers, cards and plans - in all six
ordered pairings, corners alternating, never two identical fighters; 120 bouts a seed, 4 seeds = 480 a row unless marked (2 = 240).

## One-rep trial
`node proto/twohands/tools/lock2/lock2_probe.mjs n=20 seed=1 only=identity` -> `LOCK2 IDENTITY silk v iron, n=20, seed=1, 3703 log
lines: scratch f736cf8a62e9ff42 live f736cf8a62e9ff42 -> SAME` (docs/lock2/trial.log). The control row then reproduced LOCK1AP's
ported numbers exactly: styles 46.3 / 51.3 / 52.5, early 29.2, premium 56.0.

## What keeps the lead today (the human's way: count why he kept it)
Per 100 exchanges (control, one-step bot): **kept by his own crit 17.9**, kept because a clean punch landed 15.0, kept after a
clinch / nothing decided 5.9, kept by a knockdown 1.6. A crit is rolled in about one exchange in three, so "the crit keeps the lead"
is the biggest single cause of a sticky lead - and of the "streak of crits" the cup named. That is why leadCap as written in the
brief (crits exempt) barely moved anything, and why the switch that passed is **critKeep 0**.

## Decided by Claude
- NEW switch **critKeep** (not in the brief's list): a crit of the LEADER no longer keeps the lead by itself (his knockdown still
  does; the other man's crit still takes it) - the other lead rules decide. Added after round A showed the crit as the top keeper.
- NEW **leadCapK 1**: the 3-in-a-row cap counts crits too (only a knockdown is exempt) - the brief's exempt-crit cap moved 0.2.
- clinchLead 1 (the faster man after a clinch) is NOT used: the owner ruled in S593 "the guy who clinch should not have the lead",
  and it doubled the bots' clinching (3.5 -> 7.6%).
- The thinking premium is the two-step bot v the one-step bot (LOCK1A's measure), not core3_skill.mjs (the core3 game's).
- Judges (arm D): judge 2 stays. The man who dealt more damage already wins 83.1% of decided rounds today (bar 70%). Damage
  judging (judge 0: 94.4%) and a damage + head-crit arm (judge 3: 93.0%) both push early endings to 40-44% (bots that read the card
  punch more - the feedback loop the brief named). The live running count of the round (v0.602.2) already shows what each point is for.
- tiredDef stays 5: 10 and 15 alone change nothing measurable; 15 on top of the lead set puts Silk at 42.8 and early endings at 33.1.
  The penalty is now SAID on the Block and Slip cards (web + .exe) - the brief's "say so on the card".
- pBodyCrit stays 30: 20 / 15 trim crit-decided bouts but under the lead set put Iron at 43.8-44.6.
- critCap 20 (with / without body work): Iron 43.1 / no gain - as LOCK1A found.

## Each switch alone (one-step bot; control 4 seeds, the rest 2 seeds = 240)
| Row | Silk / Iron / Ghost | early | lead changes a round | longest lead run a round | crit-decided | damage man wins the round |
|---|---|---|---|---|---|---|
| control (4 seeds) | 46.3 / 51.3 / 52.5 | 29.2 | **5.59** | 3.12 | 48.3 | 83.1 |
| leadMore 2 | 43.8 / 49.4 / 56.9 | 29.6 | 6.62 | 2.62 | 57.1 | 82.0 |
| clinchLead 1 | 45.0 / 54.4 / 50.6 | 29.6 | 5.83 | 3.03 | 50.8 | 81.1 |
| leadCap 3 / 4 / 5 (crits exempt) | 44.7 / 56.3 / 49.1 ; 45.3 / 53.1 / 51.6 ; 44.4 / 56.9 / 48.8 | 30.8 / 28.3 / 29.6 | 5.84 / 5.81 / 5.73 | 2.82 / 2.94 / 3.04 | 53.3 / 49.2 / 50.8 | 85.3 / 84.7 / 84.3 |
| heavyStop 1 | 46.3 / 51.9 / 51.9 | 27.1 | 5.76 | 3.13 | 50.8 | 85.0 |
| critKeep 0 (4 seeds) | 42.5 / 55.3 / 52.2 | 30.8 | 5.71 | 3.07 | 51.9 | 84.2 |
| pBodyCrit 20 / 15 | 49.4 / 44.4 / 56.3 ; 46.9 / 46.9 / 56.3 | 23.3 / 29.2 | 5.75 / 5.73 | 3.15 / 3.11 | 49.2 / 45.8 | 81.1 / 81.6 |
| critCap 20 ; + body work outside | 50.0 / 43.1 / 56.9 ; 43.8 / 54.4 / 51.9 | 31.7 / 30.8 | 5.63 / 5.57 | - | 49.6 / 52.1 | - |
| tiredDef 10 / 15 | 48.8 / 53.8 / 47.5 ; 50.0 / 53.1 / 46.9 | 31.3 / 31.3 | 5.63 / 5.60 | - | 52.5 / 52.5 | - |
| judge 0 / judge 3 | 51.3 / 56.3 / 42.5 ; 39.4 / 58.1 / 52.5 | **44.2 / 40.0** | 5.29 / 5.37 | - | 55.8 / 55.8 | **94.4 / 93.0** |
No switch alone reaches the lead bar (+1/3 = 7.45).

## Combinations (one-step, 4 seeds = 480)
| Row | switches | Silk / Iron / Ghost | early | lead changes | crit-decided |
|---|---|---|---|---|---|
| B1 | leadMore 2 + heavyStop | 41.6 / 52.2 / 56.3 | 27.7 | 6.65 | 49.8 |
| B3 | B1 + leadCap 3 | 40.3 / 56.3 / 53.4 | 30.0 | 6.62 | 51.3 |
| B4 | B3 + clinchLead 1 | 39.7 / 58.1 / 52.2 | 24.6 | 6.85 | 49.8 |
| B6 | B1 + leadCap 2 | 46.9 / 58.8 / 44.4 | 31.5 | 6.87 | 50.0 |
| C2 | leadMore 2 + critKeep 0 | 47.5 / 50.3 / 52.2 | 29.6 | 7.36 | 46.3 |
| C3 | C2 + heavyStop | 44.1 / 52.2 / 53.8 | 28.5 | 7.39 | 46.7 |
| D1 | C3 + pBodyCrit 15 (3 seeds) | 45.4 / 43.8 / 60.8 | 25.0 | 7.41 | 47.8 |
| E1 | C2 + leadCap 3 counting crits | 48.4 / 51.3 / 50.3 | 30.0 | 7.44 | 47.9 |
| **E2** | **C3 + leadCap 3 counting crits** | **47.5 / 52.5 / 50.0** | **29.6** | **7.45** | **46.5** |
| E2 + tiredDef 15 | | 42.8 / 52.5 / 54.7 | 33.1 | 7.31 | 54.0 |

## THE SET: E2 = leadMore 2 + heavyStop 1 + critKeep 0 + leadCap 3 (leadCapK 1) - every bar, both bots
| Bar | Today | E2 one-step | E2 two-step | |
|---|---|---|---|---|
| lead changes a round up by a third (5.59 -> 7.45) | 5.59 ; 5.30 | **7.45** (7.451 v 7.453: +33.3%) | **7.23** (+36%) | AT THE BAR (one-step: 0.03% under the exact third) / PASS |
| longest run one man leads, a round | 3.12 ; 3.31 | 2.19 | 2.24 | down |
| every style 45-55 | 46.3 / 51.3 / 52.5 ; 44.2 / 55.9 / 49.8 | **47.5 / 52.5 / 50.0** | **48.6 / 50.9 / 50.5** | PASS (today's two-step fails: 44.2 / 55.9) |
| pairings S-I / S-G / I-G | 50.0 / 42.5 / 52.5 ; 46.3 / 42.2 / 58.1 | 52.5 / 42.5 / 57.5 | 55.6 / 41.6 / 57.5 | none over 60 |
| early endings within 5 of today | 29.2 ; 35.8 | 29.6 | 32.5 | PASS (by pair I-G 40.0 -> 48.1: the feedback loop the brief named, more crits for both men) |
| no fixed plan over 60 (search below) | best 57.5 (Body Jab + hook) | **best 55.2** (the same loop) | | PASS |
| thinking premium (two-step v one-step) does not fall | 56.0 (4 seeds) | **54.2** (4 seeds) | | -1.8, inside one sd (2.3 for 480 bouts) - not a clear fall, not a rise |
| clinch share of the bots' answers (LOCK1AP 3.2) | 3.2 ; 3.4 | 2.3 | 2.2 | not above today |
| budgeted clinch v the house bot (LOCK1AP <= 45) | 37.9 (2 seeds) | **29.6** | | PASS |
| bot at <= 1 stamina (LOCK1AP < 20%) | 8.6 ; 8.1 | 7.4 | 7.1 | PASS |
| the damage man wins the round 70%+ | 83.1 ; 83.4 | **83.9** | 78.2 | PASS |
| crit-decided bouts | 48.3 ; 55.2 | 46.5 | 50.0 | down |

## The fixed-plan search (E2, 2 seeds = 240 each; "habit win" = the never-thinking line v the one-step bot)
| Fixed line | E2 | today |
|---|---|---|
| always lead Body Jab + Left Hook (the cup's loop) | **55.2** | 57.5 |
| always Jab + Left Hook | 47.9 | - |
| always Cross + Left Hook | 43.3 | - |
| always Jab + Cross + Left Hook | 37.9 | - |
| always Body Jab + Cross | 29.2 | - |
| always Jab + Cross | 27.1 | - |
| always read the first punch (slip / roll) | 42.1 | 41.7 |
| always block where the first punch goes | 30.8 | 29.0 |
| always block high / low | 35.0 / 8.3 | - |
| always step back / take it | 7.9 / 6.3 | - |
| budgeted clinch / always clinch | 29.6 / 3.3 | 37.9 / - |
Best fixed line 55.2 - under 60. The cup's Body Jab + hook loop still beats the house bot more often than not (55 in 100); it
lost 2.3 and its lead now passes when the hook is stopped (heavyStop) or after 3 in a row (leadCap). The ? strip (READSTRIP2) is
the brief's tool for the repeated opener; it is not this task.

## Feedback loops (read)
- The lead passes more -> more exchanges led by each man -> more lead-side crits for both: crit-decided bouts FELL (48.3 -> 46.5)
  because his own crit no longer hands him the next exchange; early endings 29.2 -> 29.6 overall (stop rule +5: not hit). The one
  pair it shows in is Iron v Ghost (40.0 -> 48.1).
- Tired defence worse -> more damage on the tired man: not turned on (no gain alone, Silk 42.8 on top).
- Judges weighting damage -> bots punch more -> early 40-44: the arm fails the early bar; not turned on.

## Round 2 after the critics (queue H, one-step, 4 seeds) and the defects critic A found in the code
| Row | Silk / Iron / Ghost | early | lead changes | crit-decided |
|---|---|---|---|---|
| E2 | 47.5 / 52.5 / 50.0 | 29.6 | 7.45 | 46.5 |
| **E2R = E2 + the run of leads reset at the bell (LIVE)** | **46.3 / 53.8 / 50.0** | 30.0 | 7.44 | 46.7 |
| W1 = weighted tally (leadMore 3) + critKeep 0 + cap 3 | 41.7 / 52.8 / 55.5 | 27.7 | 7.37 | 48.5 |
| W2 = W1 + heavyStop | 47.5 / 50.9 / 51.6 | 29.6 | 7.35 | 46.5 |
The weighted tally (critic A's DEPTH item 3) adds nothing to lead changes and W1 drops Silk to 41.7: not taken.
Fixed in both homes (critic A): ledRun now resets at the bell (it carried over, undocumented); a TUNE without critKeep (an old saved
bout) reads the OLD rule in both homes (JS read it as the new one); a combination that only fell short now reads "he hit air", not
"level". Three new check lines. Doc corrections: under leadMore 2 the other man's landed trade punches count against the leader too;
"the other man's crit takes the lead" holds when his crit is the exchange's last (lastCrit is the last crit rolled).
Known, not changed: under leadMore 2 the later "a teep does not keep the lead" branch is reached only as "level" (same outcome, a lone
teep still passes the lead; kickboxing wording only).

## PROGRESS7's plan on the LOCK2 rules (S604 finding; its probe copied to proto/twohands/tools/progress7_lock2 with a LOCK2_TUNE override)
Plan bjab.bhook.rhook_in_zone_f (lead body jab, body hook, rear hook, stepping in; answer EVERY lead by blocking the zone of his
first punch; take the counter / press), x = Usable (no upgrade) v the house odds bot, reserve 6, seeds 11-14. Raw: docs/lock2/p7.jsonl.
| Rules | level 1 | level 2 |
|---|---|---|
| today (scratch, every switch 0) | 74.6% (n=240; PROGRESS7 had 72.2 +/- 4.0) | (PROGRESS7: 76.5) |
| **LOCK2 live (E2R)** | **71.7%** (n=480) | **73.5%** (n=480) |
| W1 (weighted tally) | 73.0% (n=480) | - |
**The lead rules do not touch it: over 60 at both levels. FAILED.** My pool grid (Silk / Iron / Ghost) could not hold this plan:
no pool man has Body Jab, Left Body Hook and Right Hook together - the grid needs PROGRESS7's population too.

## The zone answer - my best guess at the fix (for the next task)
- What it covers today: a Block stops EVERY punch to the zone of his first punch at block0 70 + 3 a defence point (76-85% for
  defence 2-5), minus 10 when tired; one card, 1 stamina, no read of the hidden punches needed. Against the house bot the same lead
  with no answer wins 14.6%, a head block 52%, the zone block 60-67% (PROGRESS7) - the zone block is the lever, not the lead.
- Why a fixed body-first lead + zone wins: the house bot opens most leads with the punch that tells its zone, the zone block stops the
  rest of a same-zone combination for free, every stopped punch costs the bot 1 more stamina (blockTax) and, under leadMore 2, hands
  the lead over; the body-first three-punch lead then lands under a high guard the bot raised for the head.
- Probe 1 (rule): blockFade N - an answer Block is N points worse for each punch after the first it meets (as guardFade does for
  the leader's guard; N = 10 / 15), so one card no longer covers a whole combination.
- Probe 2 (rule): the block covers the zone of the FIRST punch only for punches of that zone that come in a row; a zone change in
  the combination breaks it (the "switch levels" counter boxers use). Probe 3 (bot): the house bot's lead sampler reads the zone
  habit (BOT.see / gen) and opens to the other zone when he has blocked the first zone 3 of the last 4.

## Item E - the roll log (both homes, no balance change)
A rolled punch now reads `Iron's Left Hook: ROLLED (his roll 62%: rolled 53)` (was `SLIPPED`). JS fight4_rules.mjs + GD F4Rules.gd
(the result word only; `res` stays 'slipped', so every reader of the result is unchanged); fixtures re-dumped with their own tools.
RED on main: fight4_check "a rolled hook reads ROLLED" (`FAIL ... Silk's Left Hook: SLIPPED (his roll 62%: rolled 1)`) and
tests/fight4_replay3d_test.gd's new check (6 GD lines `SLIPPED (his roll ...)`, docs/lock2/replay3d_red.log). F4Data.gd now lists the
19 JS-only SYNERGY1B keys (all OFF) - the re-dumped fixtures carry them and the rules match test checks the TUNE key for key.

## The port (both homes)
- JS proto/twohands/core/fight4_rules.mjs (489 lines): TUNE leadMore 2, critKeep 0, heavyStop 1, leadCap 3, leadCapK 1; finish():
  the crit rule, heavyStopped(), the cap and ledRun (kept only while leadCap is on). GD scripts/rules/fight4/F4Finish.gd (300) +
  F4Data.gd: the same. Narrators (narrate4.js, narrate7.js, F4Narrate.gd, F4NarrateCause.gd) word the two new reasons ("his heaviest
  punch was stopped", "he has led long enough").
- The ported JS re-run (LOCK2_CORE = the worktree core, no tune, seeds 1-4): **PORT row = E2 row to the decimal** (47.5 / 52.5 /
  50.0, early 29.6, lead changes 7.45, crit-decided 46.5).
- Pages: fight4.html Block tip "Stop more of them than land and you lead", Step back tip follows the rule, Block and Slip tips show
  "Tired -5: at 3 stamina or less your hands drop (N% fresh)"; .exe Fight4Answer.gd the same rows (a file outside the brief's
  owned list - the brief's item C asks for it on the card). proto/twohands/version.js 0.603.3. fight4_q.html (made from fight4.html
  by tools/qstrip/make_q.py) was not regenerated: its rules are the same core, only the two tip words differ.
- Fixed checks: five older fight4_check lines were written on leadMore 0 / crits keep the lead - they now pin that base (as LOCK1AP
  pinned clinch2); the step-back line now checks the new behaviour (a combination that only falls short is level: the lead changes).
- 9 new check lines for critKeep / heavyStop / leadCap (forced dice).

## Tests
(Final run, after the round-2 fixes and a fresh re-dump of every fixture:)
RESULT: node proto/twohands/core/fight4_check.mjs -> FIGHT4_CHECK ok=171 bad=0
RESULT: tests/fight4_rules_match_test.gd -> FIGHT4_RULES_MATCH failures=0 bouts=83 lines=15135
RESULT: tests/fight4_rules_edge_test.gd -> FIGHT4_RULES_EDGE failures=0 bouts=58 hands=2 lines=6525
RESULT: tests/fight4_bot_match_test.gd -> FIGHT4_BOT_MATCH failures=0 bouts=37 decisions=2440 (768 s)
RESULT: tests/fight4_replay3d_test.gd -> REPLAY3D ok beats=85 diff=0 (ROLLED lines found and all read ROLLED)
RESULT: tests/fight4_narrate_test.gd -> FIGHT4_NARRATE failures=0 bouts=60 outputs=8958
RESULT: tests/fight4_watch_test.gd -> FIGHT4_WATCH ok beats=124 same_result=true (its STOP line is the test's own tampered bout)
RESULT: tests/palette_guard_test.gd -> PALETTE_GUARD files=442 exempt=35 raw=29 over=0 new=0 shrunk=0
RESULT: node proto/twohands/core/fight4_kick_check.mjs -> KICK_CHECK ok=55 bad=0
RESULT: node proto/twohands/core/fight4_readstrip_check.mjs -> F4_STRIP_TEST PASS n=45
RESULT: Godot --check-only scripts/ui/fight4/Fight4Answer.gd -> rc=0
All Godot runs through ops/Tools/godot_slot.py, headless, --audio-driver Dummy; logs in docs/lock2/*.log.
Not run: fight4_screen_test (LOCK1AP: this worktree lacks the fonts / frame pictures it loads - it needs the main checkout).

## Critics (BALANCE and DEPTH only, bar 7)
Two fresh critics, one Messages API call each (the cup598 pattern, key outside the repo; the pack, TUNE, finish() and this page
in the prompt; no earlier score): proto/twohands/tools/lock2/lock2_critic.mjs.
| Critic | BALANCE | DEPTH | report | 10/10 picture |
|---|---|---|---|---|
| A - claude-opus-5-5, code-checked (both homes' finish()) | 6 | 5 | docs/lock2/critic_A.md | docs/lock2/critic_A_10.png |
| B - claude-opus-5-5, hand trace (a Fable run ran out of tokens, its retry timed out) | 6 | 5 | docs/lock2/critic_B.md | docs/lock2/critic_B_10.png |
**Under the bar 7 on both axes.** What both name: the Body Jab + hook loop still wins 55 (and PROGRESS7's plan 72); Silk v Ghost
42/58 on both bots; Iron v Ghost ends early 48% (the average hides it); the premium dipped; heavyStop is near redundant under
leadMore 2; the lead odds are on no card ("takes the lead x%"), no run counter is shown (LEAD 2/3). Their top 10/10 items:
show the lead odds on every answer and the leader's plan; a LEAD pip strip; a repeated-opener / zone fix; per-pairing bars at n 960.
The critics were run on E2 before the bell reset (E2R differs inside the noise).

## For the owner
The fight's lead no longer sticks to one man: it changes hands a third more often, his own lucky crit no longer buys him the next
exchange, and nobody leads more than three in a row without a knockdown - all three fighter types stay even. A rolled punch now
says ROLLED, and the Block and Slip cards say when tiredness lowers them. But it is not locked: one never-thinking plan - lead body
punches and always block where his first punch goes - still beats the house fighter about 72 times in 100, and two fresh critics
gave 6 for balance and 5 for depth. The next fix is that block (one card covers a whole combination today).

LOCK2 FAILED: the fixed-plan bar (PROGRESS7's plan 71.7 / 73.5% on the LOCK2 rules, bar 60) and the critics (6 / 5, bar 7); the
lead set that passed its own bars is ported to both homes and green.
