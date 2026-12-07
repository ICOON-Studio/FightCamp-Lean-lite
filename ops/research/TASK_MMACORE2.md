# TASK MMACORE2 - the MMA Duel v1.1 rules on our engine, measured against its own release gates (S606)

Kind: rules probe (JavaScript engine + bots + measurement; nothing in the game changes). Model: Opus 5.5, high.
Discipline: card-battler rules engine and balance. Seat: console worker (PC) - read `ops/research/WORKER_S566.md` first, but work
in the WORKTREE E:/FightCamp/wt/mmacore1 on a NEW branch `mmacore2` cut from origin/main (MMACORE1 is merged there). Node only,
at most 2 node processes; `powershell -NoProfile -ExecutionPolicy Bypass -File E:\FightCamp\Lean\ops\Tools\pc_watchdog.ps1 -Once`
before EVERY batch, RED = wait 5 min (MMACORE1 started two batches on RED - not again: the owner plays games on this PC).

## Why
The owner's test of the MMA Duel design (Q-431 "Yes, test it first"). MMACORE1 (docs/MMACORE1_RESULT.md - read it whole) built
v1.0 as written: fails 7-8 of 9 bars - decks stuck at long range or on the mat, 0-2% finishes, 6-8 turns in 10 with no playable
card, the defender has no answer for half the attacks, thinking pays 1-3 points; but no dumb plan beats thinking (the S604 flaw is
absent). The designer then answered our 12 asks with v1.1: proto/mmaduel/kit_v1_1/REVISION_1_1_DESIGN_SPEC.md (read sections
2-11, 12.6, 13-15, 18-20 whole), his own reference sim (SIMULATION_REPORT.md: v1.0 baseline also fails - BJJ 66-70% there, while
MMACORE1 found BJJ the WORST at 31%; the numbers are fragile) and IMPLEMENTATION_BACKLOG.md. v1.1's rules are NOT measured by
anyone. This task measures them.

## Build (extend proto/mmaduel/engine/, keep MMACORE1's literal v1.0 ruleset runnable as `v10`; new ruleset `v11`)
1. v1.1 fight rules (spec section 3-4): four-slot strip with 1/2/3-AP cards over adjacent slots, AP 3 cap; hidden commitment with
   public ATTACK / NO ATTACK tell + timing class; Read tokens (1 at start, +1 a round, cap 2) revealing one slot; one reaction per
   opposing activation, reaction stamina 0, FULL / PARTIAL / FAIL with the 3.7 / 4.3 odds formulas and a seeded 1..100 roll;
   hit% and crit% rolls (3.7), crit +2; feint rules 4.4; KNOCKDOWN as its own state + Follow Down / Technical Stand-Up (3.10);
   submission 0-4, full escape clears (3.11); referee stand-up after 2 stalled top activations (3.12); the 3.13 scorecard and judge
   profiles, 10-8 rule; stamina recovery v1.1 (base 1, +1 at Cardio 5, cap 2); initiative as written, and as an arm, alternating
   within exchange pairs (12.6 item 6).
2. Content: the four Appendix A decks. Cards the kit lacks (e.g. Pull Guard, Triangle Choke, Bodylock Throw, Hip Escape Reaction,
   Second Wind, Read the Tape, Perfect Window, the 8 archetype rares in section 6): define them in
   proto/mmaduel/engine/content_v11.json from the spec text, the closest kit card's numbers, and v1.0 attack_accuracy -> hit_bonus.
   List every card you had to define or guess under "Content I defined".
3. Content fixes MMACORE1 proved necessary, as a separate arm `v11x`: every deck has a way back in from LONG and up off the mat
   (MMACORE1's exits+ repairs), ground cards form a path to a finish. Report v11 (as written) and v11x side by side.
4. Bots: reuse LOOKAHEAD / GREEDY / RANDOM; LOOKAHEAD must now use Reads (spend on the slot where the answer changes) and infer
   from revealed history; it never sees unrevealed slots or the hand. Add the designer's extra baselines: always attack target-
   aware no defence; always defend; random legal.
5. Measure as MMACORE1 did (16 pairings, n >= 200 x 2 seed sets; the 52-plan fixed grid + plans that use / ignore Reads and feints;
   skill rows) PLUS the spec's own release gates (section 20): round 3 reached 60-80%; KO+TKO+SUB 45-60%; decision 38-52%; draws
   <= 2%; first-activator decisive share <= 53%; striker-first v grappler-first 47-53%; no pairing side > 60%; fixed plan <= 60%.
   And THE READ PREMIUM: LOOKAHEAD with Reads v the same bot that never Reads (bar: the Read must pay >= 5 points), and
   LOOKAHEAD v GREEDY (bar >= 65%).
6. Turn the section 18 tests 1-31 and 46-50 that the engine covers into check_v11.mjs (prints `MMACORE2 CHECK: <x>/<y>`).

## Feedback loops
- Momentum from reacting to feints -> more feints -> more momentum: cap 3, -1 a round; report feint share of slots.
- Knockdown -> follow-down -> ground strikes -> more knockdowns? Ground strikes cannot knock down (state is not standing); report.
- Referee stand-up resets position -> takedown again -> stall again: report stand-ups a bout (a loop with no cap would show here).
- Bots learn nothing across bouts; within a bout the history inference is capped by what was revealed. One-rep trial first: one
  bout per ruleset with the full event log printed and read by you before any n=200 row.

## VISUAL GATE
None: a headless rules engine; nothing is drawn, filmed or animated.

## Result
`docs/MMACORE2_RESULT.md`: population line; v10 / v11 / v11x side by side for every bar and gate (PASS / FAIL with the number);
fighters table; finishes and rounds; Read premium; reactions; best fixed plans; "Spec holes v1.1"; "Content I defined"; and ONE
plain verdict for the owner (no jargon): does v1.1 hold up, and the three changes that matter most if not. RESULT lines:
`RESULT: proto/mmaduel/engine/check_v11.mjs -> MMACORE2 CHECK: <x>/<y>`, `RESULT: v11 gates -> <passed>/<total>`.
Commit by explicit paths on `mmacore2`, push, last line `MMACORE2 DONE`.

## Not allowed
No edit to proto/mmaduel/kit/, proto/mmaduel/kit_v1_1/, scripts/, tests/, proto/twohands/. No Godot, no browser. Raw rows
outside the repo (E:/FightCamp/wt_tmp/MMACORE2/). Never `git add -A`. No questions in the tab.

## Contract
- OWNS: proto/mmaduel/engine/, docs/MMACORE2_RESULT.md, docs/mmacore2/
- RED_TEST: proto/mmaduel/engine/check_v11.mjs (does not exist on main)
- REGRESSION: node proto/mmaduel/engine/check.mjs (MMACORE1's 33/34 unchanged)
- VISUAL: none

## Prior research
MMACORE1_RESULT (the engine, the holes, the exits arms), DOLA_MMADUEL_S606 + _ASKS_S606, the designer's SIMULATION_REPORT,
LEVERS_SCOPE_S604 (effects too small: SYNERGY2B - check whether v1.1's +1 edges / coach perks move any number at all).

## What would a human do?
Re-run the same instrument on the new rules before believing the redesign; change one thing at a time and keep the old ruleset
as the control arm.

## Prefab check
None: MMACORE1's engine is ours and fits.
