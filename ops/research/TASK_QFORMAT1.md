# TASK QFORMAT1 - the fight's balance under the ? view, at four fighter tiers: a measurement (S605)

Status: DONE (S605, collected; S610 marked it so the visual-gate check stops listing a finished brief)

Kind: rules probe (JavaScript; a measurement - no rule changes, nothing ported). Model: Opus 5.5, high.
Discipline: Puncher's Chance card fight balance. Seat: console worker (PC) - read `ops/research/WORKER_S566.md` first.
Scope: `ops/research/FORMAT_SCOPE_S605.md` section 2 (read it whole) and `ops/research/LEVERS_SCOPE_S604.md` (the METHOD).

## Why
The owner (S605): "you need to fix the balance on the fight scoping it with the progression of the fighter"; the ? strip is "most
likely the final format". Every balance number we have (the 72% fixed plan: body jab, body hook, rear hook, step in + block the
zone of his SHOWN first punch; READSTRIP2's +5) was measured with the first punch shown. In the ? format (fight4_q.html,
tools/qstrip/make_q.py, core/fight4_readstrip.mjs key 'exact') it is hidden until read. Nobody has measured the fixed plan, the
grid search or the tiers under the real ? view.

## Read first (reuse, do not rewrite)
docs/PROGRESS7_RESULT.md + proto/twohands/tools/progress7/ (the grid search, the plan encoding `bjab.bhook.rhook_in_zone_f`, the
upgrade rows); the LOCK3 tools (branch lock3 / wt/lock3, READ ONLY: lock3_probe / run / agg - the newest runner pattern, it waits
out a RED watchdog); docs/READSTRIP2_RESULT.md (how a reader's guesses fit the strip); proto/twohands/tools/cup598/cup.mjs `V.qs`
block (the masked view: the first punch's level, odds averaged over the cards that fit).

## Measure (population: Silk / Iron / Ghost, all ordered pairings, corners alternate, never two identical men; n in every table)
A. THE FIXED PLAN UNDER THE ? VIEW. Its zone answer may use only what the strip shows: area known (level 2+) -> block it; unknown
   -> a fallback, three arms: always block high / block the area he has led with most this bout / the house bot's own answer.
   Both levels. Control arm on the same seeds: the shown-first-punch view (must reproduce ~72 / ~76).
B. THE GRID SEARCH UNDER THE ? VIEW: PROGRESS7's search for the best fixed plan (screen at 2 seeds, top 3 at 4). Bar <= 60.
C. HOW FAST THE STRIP OPENS: by exchange 1..30, the share of his first-punch slots at level 0 / 1 / 2 / 3, per house man.
D. THE TIERS (FORMAT_SCOPE 2c; use PROGRESS7's cards / stats / upgrades and say exactly which): T0, T1, T2, T3, both men the
   same tier, then one tier apart. Report: style pairs (bar 45-55), early endings per tier, the best fixed plan per tier (<= 60),
   one tier's worth in win points (target 58-66), and THE EYE's worth: reveal with read 0 / 1 / 2 (bar: +5 at 2 v 0).
E. One line each: which of A-D pass, which fail, the biggest lever seen (win points).

## OWNED FILES
proto/twohands/tools/qformat1/, docs/QFORMAT1_RESULT.md, docs/qformat1/. Not yours: core/*, any page, scripts/, tests/.

## Test command
`node proto/twohands/tools/qformat1/qformat1_probe.mjs only=identity` - with the ? view OFF the probe's bot v bot row is hash-identical
to main's (the control arm cannot share a masking bug).
RESULT: qformat1 identity -> <hash line, PASS>

## Contract
- OWNS: proto/twohands/tools/qformat1/, docs/QFORMAT1_RESULT.md, docs/qformat1/
- RED_TEST: - (probe; the red line is the shown-view control at ~72 / ~76)
- REGRESSION: node proto/twohands/core/fight4_check.mjs
- VISUAL: none

## Prior research
LEVERS_SCOPE_S604, PROGRESS7, LOCK2, READSTRIP2, DEFENCE5 / 6, FORMAT_SCOPE_S605. `python ops/Tools/prior_research.py strip
fixed plan tiers` before starting; name the studies followed in the result.

## What would a human do?
Lock the information rule first, then re-take every baseline on it before tuning anything: a number measured on the old view is
not evidence about the new one.

## Prefab check
None: PROGRESS7's and LOCK3's runners are the prefab.

## Feedback loops
- The first punch hidden -> more punches land -> earlier endings -> fewer exchanges -> the book fills less -> the strip opens
  less: report early endings per arm (bar: within +-3 of the shown-view control); cap = report only, this task changes no rule.
- A higher EYE opens slots -> the zone answer returns: the fixed plan is re-run at read 2 (bar <= 60 there too).
- A plan that repeats one lead is named by the reader, but the house bot may not exploit a named lead: say whether it does.
One-rep trial first: one bout under the ? view with the move-by-move log, read before any row.

## PC rules
One node process at a time, below-normal priority, the watchdog before every start (the runner waits while RED and resumes; rows
to docs/qformat1/probe.jsonl; long output to files). No Godot. Nothing opens on his screens.

## Acceptance
docs/QFORMAT1_RESULT.md with tables A-E, each naming its population and n; the identity RESULT line; a verdict line per bar of
FORMAT_SCOPE 2d that this task can read (1, 2, 3, 4, 5); no rule changed.
