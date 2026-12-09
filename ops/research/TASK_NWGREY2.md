# TASK NWGREY2 - New World builds greybox, round 2: fix the mapping NWGREY1 broke on, then the build search (S611)

Kind: probe (engine keys + the build layer + measurement; no page or game screen). Model: Opus 5.5, high. Discipline: rules design
on the JS engine, the KD20 / NWGREY1 instrument, a build grid search.

## Why
The owner (S611): "with the current attributes range to 5 do the fighters look diverse ? ... how can fighter builds will look
diverse and deep ?" and "shouldnt we design those in parallel ?". NWGREY1 (docs/NWGREY1_RESULT.md - read it whole, it is merged
on main with its code under proto/mmaduel/engine/nwgrey1/) found the COMPARE mapping broken:
- re-fit on LIVE 1.9: 2 of 9 gates within 1.5 points; strikers v grapplers 66.5 (bar 47-53), Boxer v Wrestler 74.5;
- one Grappling bar cannot give a 5 in wrestling and in grappling; Power and Speed pay on every deck, Grappling on grappling cards
  only; at 22 points most engine stats sit at 1-2 (the engine is tuned on 3-5); Cardio does nothing below a bar of 9;
- the 22-point trial STOPS: the pure Kickboxer wins 84-86% (POW4 fires 4-5 times a bout and every Kickboxer owns it from the start).

## Do - NWGREY1 section 6, in order; each step on the one-rep trial first (1 minute a run), the full instrument only for a survivor
1. SIX BARS: split Grappling into WRESTLING (takedowns, clinch, top control) and GROUND (submissions, escapes, guard) - the owner's
   pick had five names; a sixth is a design change Claude allows here because the five cannot carry two grappling arts (say so in
   the result for the owner). Re-fit today's four on LIVE 1.9 and on TEST 2.1 (TEST 2.1 = rules_v19 + rulings + kd_test.json +
   test21.json, whatever test21.json holds on main when you start): all 10 gates within 1.5 points of today, by the bar.
2. MAKE THE STRIKING BARS COST WHAT THEY PAY: probe both (a) the striking Art Rating replaces power as well as accuracy (Power and
   Speed become art stats like Grappling), and (b) bars start at 4 so a fresh fighter sits in the engine's 2-5 range. Keep the one
   that passes the trial with the closest arts (by-art spread in the field-against-itself table, bar: every art 45-55%).
3. CARDIO MUST MATTER below 9: read cardio at every grade (breath back or max breath by grade) or fold it into Ring IQ - probe, pick.
   Thresholds that fire for free on every fighter of one art (POW4 for the Kickboxer) move up or change; no threshold may fire more
   than 2 times a bout on average.
4. THEN THE SEARCH (the runner, lists and tables NWGREY1 wrote): at 22 and at 33 points - no build above 58% v the field; every
   attribute is the top one in some top-20 build; a pure and a mixed build in the top 10; the DIVERSITY NUMBER (distinct builds
   inside 50-58%) - the owner's question; each threshold alone moves its owner 2-5 points, none above 6. Picture: docs/nwgrey2/field.png.

## Feedback loops
- No run progression in the greybox: one fixed budget a search, so no win -> points -> win loop (cap: the budget).
- Thresholds feed the bot's choices only within a bout; cap: at most 2 firings a bout on average (step 3).
- One-rep trial before every full run; stop at a build above 80% or activations above 24.

## VISUAL GATE
VISUAL: docs/nwgrey2/field.png (1920x1080, rendered with `python tools/render_mockup.py`, opened); numbers only otherwise.

## Not allowed
No change to LIVE / TEST files; builds stay a layer + off-by-default keys (one guarded line a hook, as NWGREY1). No page / game
screen. Never `git add -A`, `reset --hard`, `checkout .`, `clean` or a bare stash. Node at idle priority, at most 2 node lanes
and NEVER while the watchdog reads RAM above 80% (the owner plays games on this PC: NBA 2K26 took 6.8 GB on 10 Dec) - wait instead;
the watchdog before each batch: `powershell -NoProfile -ExecutionPolicy Bypass -File ops\Tools\pc_watchdog.ps1 -Once` (RED = wait 5
min). Rows under E:/FightCamp/wt_tmp/NWGREY2/rows; delete grid / top rows once tabled. Nothing opens on the owner's screens.

## Work
Worktree: the one Claude names in your launch prompt. `git fetch --no-write-fetch-head origin`, `git switch -c nwgrey2 origin/main`.
Commit by explicit paths, push the branch, never merge.

## Contract
- OWNS: proto/mmaduel/engine/nwgrey1/ (extend it), proto/mmaduel/engine/nwgrey2/, proto/mmaduel/engine/check_nwgrey1.mjs,
  proto/mmaduel/engine/check_nwgrey2.mjs, proto/mmaduel/engine/v12/odds.mjs, v12/resolve.mjs, v12/state.mjs, v12/turn.mjs
  (one guarded line a hook, `rules.nwThr` / a new nw key, off = byte-identical), docs/NWGREY2_RESULT.md, docs/nwgrey2/
- RED_TEST: proto/mmaduel/engine/check_nwgrey2.mjs (six bars: today's four rebuild every engine stat within 1 - red on the
  five-bar mapping; off = byte-identical bout logs)
- REGRESSION: `node proto/mmaduel/engine/check_nwgrey1.mjs`, `node proto/mmaduel/engine/check_kd20.mjs`,
  `node proto/mmaduel/web/check_web.mjs`
- VISUAL: docs/nwgrey2/field.png (opened)

## Result
docs/NWGREY2_RESULT.md: the six-bar mapping, the re-fit tables (LIVE 1.9, TEST 2.1), the striking-bar and cardio probes with the
pick and why, the search (top 20, diversity number, attribute tops, pure v mixed, threshold swings), the picture, and the next
step (trees + signatures, COMPARE step 4). `RESULT:` lines. Last line `NWGREY2 DONE`.

## Prior research
docs/NWGREY1_RESULT.md (whole), docs/NWBUILD1_COMPARE.md sections 2-6, ops/research/NWBUILD1_FABLE.md (the Grappling split
fallback), KD20 / docs/STANDUP_RESULT.md, memory: a pass needs a grid SEARCH (S600).

## What would a human do?
A systems designer whose stat layer failed its first fit fixes the layer (split the overloaded stat, price the universal ones,
make the dead one live), proves the old roster fits, and only then sweeps builds for diversity.
