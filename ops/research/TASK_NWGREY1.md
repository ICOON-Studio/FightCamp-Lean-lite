# TASK NWGREY1 - the New World builds greybox, steps 1-2: today's fighters as builds, then a search over every build (S611)

Kind: probe (engine keys + a build layer + measurement; no page or game screen). Model: Opus 5.5, high. Discipline: rules design on
the JS engine (proto/mmaduel/engine), the KD20 instrument (kd20/measure_k20.sh + tables_k20.mjs), a build grid search.

## Why (the owner, S611, word for word)
"with the current attributes range to 5 do the fighters look diverse ? what happened with the new world-like attributes ? how can
fighter builds will look diverse and deep ?" - then, told the builds wait for the fight lock: "shouldnt we design those in parallel ?"
Today's four fighters are near copies in numbers (1-5, eight stats: Boxer v Kickboxer differ by one point in three stats; Wrestler
and BJJ mirror wrestling / grappling). The design is DONE and compared: docs/NWBUILD1_COMPARE.md (read sections 2, 3, 5, 6 whole);
his picks: build carries over (career), no weigh-in, attributes POWER / SPEED / GRAPPLING / RING IQ / CARDIO (Q-444/445/446).
Claude's decided forks (COMPARE section 3): bars 1-10, thresholds 4 / 7 / 10, no Reads bought with points, Art Rating pips.

## Do - steps 1 and 2 of COMPARE section 6 only (no trees, no signatures, no map yet)
1. THE BUILD LAYER (a pure module, `proto/mmaduel/engine/nwgrey1/build.mjs`): a build = the five bars (1-10, all start at 2, the
   main art adds a fixed +3 primary / +1 secondary, then the placed points) -> the engine's eight 1-5 stats the rules read today,
   by COMPARE section 5: engine stat = half the bar rounded up; the Art Rating 1-5 = (2 x primary + secondary) / 6 rounded down
   replaces accuracy / wrestling / grappling in the engine lines (write the exact mapping table in the result, one line per engine
   stat, with the reason). Cardio scales no art. Map our arts: boxing (Speed primary, Power secondary), kickboxing (Power, Speed),
   wrestling (Grappling, Power), BJJ (Grappling, Ring IQ) - a different split is allowed if you cite why.
   Thresholds at 4 / 7 / 10: ONE rule per bar per threshold as an engine key (off by default): a rule you can see happen, never the
   crit, never a free Read (COMPARE section 5, Fable's table is the draft). Write them as a table; keep each small.
2. STEP 1, THE RE-FIT: write today's four fighters as builds (same total budget each) and run the KD20 instrument on them against
   LIVE 1.9 (and TEST 2.1 = rules_v19 + rulings + kd_test.json + test21.json, if test21.json is on main when you start): all 10
   release gates within 1.5 points of the same fighters with their stats as written today. If it fails, split Grappling in two
   (Fable) before touching any gate.
3. STEP 2, THE BUILD SEARCH: a fixed budget (22 points in all at the start, COMPARE section 5); enumerate the builds on a grid
   (whole points, cap 10, every art) or a sampled grid if the full one is too big (say how many and how chosen); each build plays
   the field (today's four as builds + a spread of the grid) with LOOKAHEAD, the same seeds. Report: no build above 58% v the field;
   every attribute is the top one in some build of the top 20; a pure and a mixed build both in the top 10; each threshold alone
   moves its owner 2-5 points, none above 6; how many DISTINCT builds sit inside 50-58% (the diversity number - the owner's question).
4. The one-rep trial first (50 bouts per build, 8 builds): stop if anything loops (activations > 24) or a build wins > 80%.

## Feedback loops
- Points feed wins -> wins feed points (+1 a bout won in the design): NOT in this greybox (one fixed budget, no run progression);
  measured in a later step with the map. Cap here: the budget is fixed.
- Thresholds feed stats -> stats feed the bot's choices -> no loop back into the bars within a bout. Cap: one rule per threshold.
- Art Rating reads two bars; no bar reads the rating back. No loop.
- One-rep trial (step 4) before the full instrument.

## VISUAL GATE
VISUAL: none (numbers only). The result's picture for the owner: one chart, 1920x1080 PNG, of the build field (win % v the field,
coloured by main art, the four of today marked), rendered with `python tools/render_mockup.py` from an HTML file you write - no glow.

## Not allowed
No change to LIVE 1.9, TEST 2.0 or TEST 2.1 files; builds are a layer on top that writes the eight stats + keys. No page / game
screen. Never `git add -A`, `reset --hard`, `checkout .`, `clean` or a bare stash. Node at idle priority, at most 2 node lanes
(another session measures beside you: never more than 2 of yours). The watchdog before each batch:
`powershell -NoProfile -ExecutionPolicy Bypass -File ops\Tools\pc_watchdog.ps1 -Once` (RED = wait 5 min). E: is short of space
(~12 GB): keep rows under E:/FightCamp/wt_tmp/NWGREY1/rows, delete grid / top rows once their tables are written (as ANSWERROW1's
measure script does). Nothing opens on the owner's screens: images with the file tool only.

## Work
Worktree: the one Claude names in your launch prompt. `git fetch --no-write-fetch-head origin`, `git switch -c nwgrey1 origin/main`.
Commit by explicit paths, push the branch, never merge.

## Contract
- OWNS: proto/mmaduel/engine/nwgrey1/, proto/mmaduel/engine/check_nwgrey1.mjs, docs/NWGREY1_RESULT.md, docs/nwgrey1/
- RED_TEST: proto/mmaduel/engine/check_nwgrey1.mjs (the build layer: a build maps to the eight stats by the table; today's four
  as builds give their stats back within 1; budget and caps enforced; thresholds off = byte-identical bout logs)
- REGRESSION: `node proto/mmaduel/engine/check_kd20.mjs`, `node proto/mmaduel/web/check_web.mjs` (must stay green: you add only)
- VISUAL: docs/nwgrey1/field.png (opened)

## Result
`docs/NWGREY1_RESULT.md`: the mapping table, the threshold table, the re-fit table (10 gates, today v as builds), the build search
(top 20, the diversity number, each attribute's best build, pure v mixed, each threshold's swing), the picture, and the next step
(trees + signatures, COMPARE step 4) with what these numbers say about it. Lines `RESULT: check_nwgrey1 -> <exact pass line>`.
Last line `NWGREY1 DONE`.

## Prior research
docs/NWBUILD1_COMPARE.md (and the five designs it compares, ops/research/NWBUILD1_*.md - read the Fable and Opus ones for the
threshold drafts), docs/ARTS_SCOPE_S601.md (arts as decks, second art), KD20 / BANDFIX / docs/STANDUP_RESULT.md (the instrument and
its gates), memory: bars I write by hand passed a broken build twice - a pass needs a grid SEARCH (S600).

## What would a human do?
A systems designer greyboxes the stat layer in a spreadsheet-like sim before any skill tree: proves the old fighters still fit,
then sweeps the build space to see whether several different builds can win - the depth question - before spending art on it.

## Prefab check
None: our own engine; New World facts only as the shape (COMPARE section 1).
