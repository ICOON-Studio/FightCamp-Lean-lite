# PROGRESS6 - why every upgrade now ends fights early: the bot's stamina reserve, the early-ending bar, Engine re-sized (S602; node only)

Kind: rules probe (JavaScript, no rule file edited, nothing ON).
Model: any strong coding agent (Arena). Discipline: card-fight progression balance (proto/twohands, the Fight4 boxing deck).

## Why
The fighter scale-up (step 2 of his approved plan: "go with your plan") waits for upgrades that pass two critics at 7. PROGRESS5
(docs/PROGRESS5_RESULT.md - read it whole) found that on today's rules EVERY upgrade adds 10-16 points of early endings (the bar is
+5), even Engine +2, which gives only stamina. Before LOCK1AP the same Engine read -0.9. PROGRESS5's untested reading: LOCK1AP's
house bot keeps a stamina reserve (BOT.reserve 6), so any edge becomes finishing power. This round tests that and re-sets the bar.

## Prior research
docs/PROGRESS5_RESULT.md, docs/PROGRESS4_RESULT.md, docs/LOCK1AP_RESULT.md (what BOT.reserve does), ops/research/PROGRESSION_SCOPE_S597.md.
Method to copy: PROGRESS5's probe proto/twohands/tools/progress5/ (progress5_probe.mjs, progress5_agg.mjs, progress5_run.sh) - same
population (Usable v Usable, different men, silk / iron / ghost), same share counting (a draw counts half), n=480 a row, n=960 on any
row within 2 points of a bar. Never two identical fighters. Output to files.

## What would a human do?
Hold everything still and switch the one suspect on and off: reserve 0 v 6 with NO upgrade. If the control's early endings move with
the reserve, the reserve is the cause and the bar must be set on today's rules; if not, look elsewhere (KICKUI1's kickOpen 0, clinch2).

## Prefab check
None: our own engine.

## The task (copy progress5 into proto/twohands/tools/progress6/)
1. CONTROL ONLY, no upgrade: BOT.reserve 0 v 6 (and 3), both corners Usable. Print early endings, rounds a bout, stamina left at the end
   of each round for the bot. Two seeds each.
2. If the reserve explains the jump: run the -1 stamina step (PROGRESS4's passing lever, 57.0) on today's rules and set the new
   early-ending bar as "no more than that lever adds + 2". Write the bar and why.
3. Re-run on today's rules with the new bar: Engine +2 and +3, Sharp hands (the jab pays for itself once a round - keep it), Heavy hands
   2-stamina hooks +1. One row each, n=480 (960 near a bar).
4. FIXED-PLAN SEARCH for the best upgrade row (memory: hand-written bars passed a broken build twice): with that upgrade, grid-search
   the best fixed plan for the upgraded side; report its share. A fixed plan over 60% fails the row.

## Feedback loops
- Reserve -> the bot keeps stamina -> it finishes when ahead -> more early endings. Cap: none to add (we measure it).
- An upgrade -> more stamina / damage -> more early endings -> shorter bouts -> fewer rounds for the upgrade to work. Print rounds a bout.
- One-rep trial (20 bouts, control, reserve 6) first: it must reproduce PROGRESS5's baseline within the noise.

## Contract
OWNS: proto/twohands/tools/progress6/**, docs/PROGRESS6_RESULT.md, docs/progress6/**
RED_TEST: none (a probe); the trial must reproduce PROGRESS5's control 50.8 +/- 4.5 and early 45.8.
REGRESSION: `node proto/twohands/core/fight4_check.mjs` passes unchanged; `git diff --stat origin/main -- proto/twohands/core` is empty.
VISUAL: none.

## Rules
Node only, never Godot, no .gd file, no file under proto/twohands/core changed. Never delete, skip or loosen a test. Your own arena/
branch, a pull request, never merge. Everything on the mirror is public.

## End
docs/PROGRESS6_RESULT.md: the control table (reserve 0 / 3 / 6), the bar decided, every row with its verdict, the fixed-plan search,
what the scale-up should use. RESULT lines `RESULT: <command> -> <exact line>`; last line `PROGRESS6 DONE` or `PROGRESS6 FAILED: <reason>`.
