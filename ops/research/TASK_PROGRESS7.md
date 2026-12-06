# PROGRESS7 - the two passing upgrades under a REAL fixed-plan search, before the scale-up builds them (S602; node only)

Kind: rules probe (JavaScript, no rule file edited, nothing ON). Model: any strong coding agent (Arena).
Discipline: card-fight progression balance (proto/twohands, the Fight4 boxing deck).

## Why
docs/PROGRESS6_RESULT.md (read it whole): on today's rules Engine +3 passes (56.1%, early +12.1 against the new +14.9 bar) and
Sharp hands - the jab pays for itself once a round - passes cleanest (54.6%, +6.1). But its fixed-plan check only ran the house's
never-thinking LINES (block / slip / back / trade / clinch / combo / body), which lose to any thinking bot. Memory rule (S600): a bar
written by hand passed a broken build twice; a pass needs a GRID SEARCH for the best fixed plan. The fighter scale-up (step 2 of
his approved plan) builds on these two upgrades, so they must survive a real search first.

## The task (copy proto/twohands/tools/progress6/ into progress7/)
1. A GRID of fixed plans for the upgraded side: one lead combination (every legal 1-3 card combination of the boxing deck at each
   range, a step or none) x one answer rule (each answer the deck allows, plus "match the zone" and "slip straights / roll hooks"),
   held all bout, against the house odds bot (level 1 and level 2). Coarse first (48 bouts a plan), then the top 10 at 480.
2. Run it for Engine +3 and for Sharp hands, and for no upgrade (the control: the best fixed plan WITHOUT an upgrade).
3. A row FAILS if its best fixed plan wins over 60%, or beats the control's best fixed plan by more than the upgrade's own edge
   (the upgrade must not turn a habit into a farm).
4. Report the top 5 fixed plans per row, their shares at n=480 with 95% ranges, early endings, rounds a bout.

## Feedback loops
The grid is a search, not a loop. Cap: 48 bouts a plan in the coarse pass; the full pass only on the top 10. One-rep trial (20 bouts,
the control) must reproduce PROGRESS6's control 50.8 +/- 4.5.

## Contract
OWNS: proto/twohands/tools/progress7/**, docs/PROGRESS7_RESULT.md, docs/progress7/**
RED_TEST: none (a probe); the trial reproduces PROGRESS6's control.
REGRESSION: `node proto/twohands/core/fight4_check.mjs` unchanged; `git diff --stat origin/main -- proto/twohands/core` empty.
VISUAL: none.

## Rules
Node only, never Godot, no .gd file, nothing under proto/twohands/core changed. Commit and push after each step. Never delete, skip
or loosen a test. Your own arena/ branch, a pull request, never merge. Everything on the mirror is public.

## End
docs/PROGRESS7_RESULT.md, RESULT lines, last line `PROGRESS7 DONE` or `PROGRESS7 FAILED: <reason>`.
