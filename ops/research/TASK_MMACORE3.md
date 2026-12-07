# TASK MMACORE3 - the MMA Duel v1.2 content repair: its machine gates, then the same 176k-bout test (S606)

Kind: rules probe (JavaScript engine + content validator + bots + measurement; nothing in the game changes). Model: Opus 5.5, high.
Discipline: card-battler rules engine, content graph validation, balance. Seat: console worker (PC) - read
`ops/research/WORKER_S566.md` first; work in the WORKTREE E:/FightCamp/wt/mmacore1 on a NEW branch `mmacore3` cut from
origin/main AFTER MMACORE2 is merged (its v11 ruleset is your base). Node only, at most 2 node processes, the watchdog before EVERY
batch (`powershell -NoProfile -ExecutionPolicy Bypass -File E:\FightCamp\Lean\ops\Tools\pc_watchdog.ps1 -Once`; RED = wait 5 min).

## Why
The designer answered MMACORE1 with a content repair patch: proto/mmaduel/kit_v1_1/MMA_Duel_Content_Repair_Patch_v1.2_PRELIMINARY.md
(read it WHOLE). It freezes the six global numbers, withdraws his own reference sim, and asks for: always-available basic actions
(Step In, Close Distance, Technical Stand-Up, Hip Escape, Basic Ground Strike, Basic Cover), exact paired ground positions
(OPEN_GUARD_TOP / _BOTTOM ... BACK_CONTROL_TOP / _BOTTOM) with named contested edges, a reaction coverage matrix by attack family,
contested blocks, finish routes per starter, momentum spenders (Pressure Burst, Chain Drive), CAGE_PRESSURE 0-3, LIMPING at <= 50%
legs, the anti-stall / anti-farm rule, bot information parity, and 11 machine-checkable gates BEFORE any number changes. Section 12
asks for a table reconciling MMACORE1's 18 holes (docs/MMACORE1_RESULT.md, "Spec holes").

## Do
1. Ruleset `v12` = MMACORE2's `v11` + every rule in the patch (sections 1-9). Content: author the patch's required cards and
   fields in proto/mmaduel/engine/content_v12.json (exact source / destination positions, control_side, attack_family,
   response_tags, the reaction stamina cost resolved to ONE value - the v1.1 prose says 0; say what you chose). List each card you
   defined under "Content I defined".
2. `proto/mmaduel/engine/validate_v12.mjs`: the 11 gates of section 10, each printed PASS / FAIL with the failing cases
   (state graph search over reachable (range, position, status) for soft-locks; unanswered_attack_cases by fighter / family /
   target / range / position; inert systems; position and finish reachability per starter). It must be able to read worse:
   run it on v10 and v11 too (they should fail gates) - that is the control.
3. The section 12 table: each of MMACORE1's H1-H18 -> chosen interpretation, code / data location, failing example, corrected
   rule, regression test id (add the tests to check_v12.mjs; print `MMACORE3 CHECK: <x>/<y>`).
4. Re-run MMACORE1/2's measurement on v12 with the same seeds and policies (16 pairings n >= 200 x 2 seed sets; the 52-plan
   fixed grid + Read / feint plans; the patch's four policies with ACTION QUALITY: legal-card availability, reaction opportunity,
   position progress, finish attempts, wasted AP, resource state; forced_idle / voluntary_pass / no_attack activations reported
   apart). Gates: section 10 + v1.1 release gates (round 3 reached 60-80%, finishes 45-60%, decision 38-52%, draws <= 2%,
   first-activator decisive <= 53%, striker v grappler 47-53%, no side > 60%, fixed plan <= 60%, Read premium >= 5 points,
   LOOKAHEAD v GREEDY >= 65%). Columns v10 / v11 / v12 side by side. NO global number changes (patch section 0).


## MMACORE2's findings to carry (docs/MMACORE2_RESULT.md - read it whole)
v1.1 passed 1 of 10 gates. The Read pays 0 points and even an ORACLE bot (sees every hidden card) wins only 50%: the defence is
broad (Slip any punch, High Guard any head shot, Sprawl any takedown) and worth only 5-8 points of a bout. 51% idle turns, finishes
1%, 0 submissions in 246,000 bouts (the referee stand-up wipes submission progress: 69-88% of lost progress). After v12 as written
(step 4), run these as SEPARATE arms on v12, one at a time then the best pair (patch section 0 allows numbers only after the
content gates; say whether they passed first):
- NARROW: each defence answers one attack family on one target, and a read answer pays (MMACORE2's doubled-stakes arm gave the
  Read +2.4); report the Read premium AND the oracle ceiling - the bar is the oracle >= 65% and the Read >= 5 points.
- DRAW2 + HP67: two draws a turn and health at two thirds (MMACORE2: finishes 59%, round 3 68%, decisions 33%, draws 8%, but
  strikers 81%).
- SUBFIX: no referee stand-up while the bottom man makes progress; submissions finish at 3 (MMACORE2: subs 5.7%, BJJ 22 -> 32%).
Report every arm in the same v10 / v11 / v12 / arm table.

## Feedback loops
- CAGE_PRESSURE: push -> pressure -> fewer retreats -> more pushes land: cap 3, escape response for each fighter; report the
  share of activations at pressure 3.
- Momentum spenders: hit -> momentum -> Pressure Burst -> more hits -> momentum: cap 3, once per activation, -1 a round; report
  momentum spent per bout and the hit-rate lift.
- Basic actions: always legal -> could a fighter loop Step In / Reset forever for nothing? Report voluntary-pass and
  movement-only activations; stall rule covers the ground.
- One-rep trial first: one bout per ruleset with the full event log read by you before any n=200 row.

## VISUAL GATE
None: a headless rules engine; nothing is drawn, filmed or animated.

## Result
`docs/MMACORE3_RESULT.md`: the 11 gates (v10 / v11 / v12), the H1-H18 table, the release gates side by side, the four policies'
action quality, "Content I defined", "Patch holes" (anything in v1.2 that contradicts v1.1 or itself), and ONE plain verdict for the
owner: does v1.2 hold up, and if not, the three changes that matter most. RESULT lines: `RESULT: validate_v12.mjs -> <gates
passed>/11`, `RESULT: check_v12.mjs -> MMACORE3 CHECK: <x>/<y>`, `RESULT: v12 release gates -> <passed>/<total>`. Commit by
explicit paths on `mmacore3`, push, last line `MMACORE3 DONE`.

## Not allowed
No edit to proto/mmaduel/kit/, proto/mmaduel/kit_v1_1/, scripts/, tests/, proto/twohands/. No Godot, no browser. Raw rows in
E:/FightCamp/wt_tmp/MMACORE3/. Never `git add -A`. No questions in the tab.

## Contract
- OWNS: proto/mmaduel/engine/, docs/MMACORE3_RESULT.md, docs/mmacore3/
- RED_TEST: proto/mmaduel/engine/validate_v12.mjs (does not exist on main; fails on v10 / v11)
- REGRESSION: node proto/mmaduel/engine/check.mjs and check_v11.mjs unchanged
- VISUAL: none

## Prior research
MMACORE1_RESULT, MMACORE2_RESULT, DOLA_MMADUEL_S606 (+ _ASKS, _FINDINGS), the v1.2 patch, LEVERS_SCOPE_S604 (effects too small).

## What would a human do?
Fix the content graph so no state is a dead end, prove it with a validator that fails the old content, then re-run the same
bouts on the same seeds before touching any number.

## Prefab check
None: our engine and validator.
