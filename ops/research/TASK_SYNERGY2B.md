# SYNERGY2B - give Picked Apart, Dead Arm and Cut Off the Ring a REAL ANSWER, then prove answering pays (S603; node only)

Kind: rules probe (JavaScript switches + node tests + a probe; nothing ON, no .gd file, no page).
Model: claude-opus-5-5. Discipline: card-fight rules balance (proto/twohands/core).
Worktree: E:/FightCamp/wt/synergy2b, branch `synergy2b` off `origin/synergy2a` (the effects, their switches, the probe and the
runner are there: proto/twohands/tools/synergy2a/, docs/synergy2a/, docs/SYNERGY2A_RESULT.md - read the verdict at its top).

## Why
The owner asked for these three effects ("disable 2 attacks for the next turn or lower guard for 1 round"; Q-408 "Yes, those four")
and said "start synergy2b now dont wait". SYNERGY2A sized them (each fires 17-22% of rounds, early endings within 3, no fixed plan
over 38%) but FAILED one bar: the victim who answers does no better than one who ignores them (Picked Apart 48.8 v 49.2, Cut Off
51.3 v 51.3, Dead Arm 26.7 v 30.4 - worse). His rule (memory feedback_reactions_and_odds_s586): something visible to react to,
with several real answers, RPG numbers on every option.

## The answers to design (Claude's first proposal - change them if the probe says so, and say why)
- CUT OFF THE RING (no Step Back next exchange): the victim may SIDE STEP (a new answer card, 1 stamina, only while cut off): his
  lead's first punch is at -hit (size), the ring track resets, and if that punch misses the victim takes the lead.
- DEAD ARM (his 2 rear-hand punches unplayable next exchange): the victim's LEAD-hand punches get +hit / +crit (size) for that
  exchange (he fights one-handed and sharp), and a CLINCH answer at +chance (size) - tie up the man who hurt the arm.
- PICKED APART (his blocks off on beats 2-3 of the next lead): COVER UP blanks the next mark (the out-boxer must earn it again),
  and a STEP IN at Mid jams the jab (the jab falls short at -hit, size) - walk through the out-boxer's range.
Each answer is a switch (0 = main), shown with its numbers on the card (the page port is a later task).

## The probe (SYNERGY2A's tools, extended)
1. Identity: every new switch 0 = synergy2a's hashes (one-rep trial, 20 bouts).
2. Per effect, three answer sizes. The ANSWER PREMIUM: the victim's bot answering when the effect is on v ignoring it - BAR: answering
   beats ignoring by 5 points or more, on both bot levels, seed 2 within noise.
3. Every SYNERGY2A bar again with the answer on: fires 10-40%, early endings within 5 of off, no fixed plan over 60% (the grid
   search for the earner AND for the victim's farming plan), styles 45-55.
4. The best size per effect, then all three together with the passing stances (O, L, S) - no compound fault.

## Contract
- OWNS: proto/twohands/core/fight4_synergy.mjs, proto/twohands/core/fight4_rules.mjs (switches only, default 0), proto/twohands/tools/synergy2b/**, docs/SYNERGY2B_RESULT.md, docs/synergy2b/**
- RED_TEST: the answer arm reads answering = ignoring (premium under 5) on synergy2a for all three effects
- REGRESSION: `node proto/twohands/core/fight4_check.mjs` and `node proto/twohands/tools/synergy1b_test.mjs` unchanged with every switch 0
- VISUAL: none

## Feedback loops
- An answer that takes the lead -> the victim leads -> he earns his own effects -> more effects. Cap: one effect active a man,
  once a round per man (synergy2a's caps kept); read effects per bout in every row.
- Dead Arm's lead-hand bonus -> the victim lands more -> the earner is hurt -> fewer body punches -> Dead Arm rarer. Cap: the bonus
  only for the exchange the arm is dead; read Dead Arm's firing rate with the answer on.
One-rep trial: identity on ONE pairing at n=20 before any sweep.

## Prior research
docs/SYNERGY2A_RESULT.md + docs/synergy2a/table.md, docs/SYNERGY1B result (the marks module), ops/research/EFFECTS_SCOPE_S601.md,
memory feedback_reactions_and_odds_s586, feedback_bars_must_search_s600. Say which you follow.
## What would a human do?
Play the victim's side of each effect ten times, find what a real boxer would do (side step, fight one-handed, walk through the
jab), make that a card with a number, then measure whether it pays.
## Prefab check
SYNERGY2A's probe, runner and aggregator are the tools; nothing to fetch.

## Rules
Node only, at most 2 node processes (other probes run on this PC); the watchdog before each pair
(powershell -NoProfile -ExecutionPolicy Bypass -File E:/FightCamp/Lean/ops/Tools/pc_watchdog.ps1 -Once, RED = wait); nothing opens
on the monitors; long runs write to files. Commit by pathspec after each step and push the branch; never merge.
End with docs/SYNERGY2B_RESULT.md and SYNERGY2B DONE or SYNERGY2B FAILED: reason.
