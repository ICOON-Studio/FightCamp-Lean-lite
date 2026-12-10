# TASK NWGREY4 - New World builds greybox, round 4: ONE BUDGET - a tree point costs a bar point, signatures as weaker copies, a tree for every art (S614)

Kind: probe (engine keys + the build layer + measurement; no page or game screen). Model: Opus 5.5, high. Discipline: rules design
on the JS engine, the KD20 / NWGREY instrument, a build grid search.

## Why
The owner (S611): "with the current attributes range to 5 do the fighters look diverse ? ... how can fighter builds will look
diverse and deep ?". NWGREY3 (docs/NWGREY3_RESULT.md - read it whole; merged on main, off by default, code under
proto/mmaduel/engine/nwgrey3/) made grapplers grow (variant G: a grappler's last 11 points count, factor 1.50) and then FAILED at
the top after two rounds and was stopped: trees + signatures sat ON TOP of the attribute bars, so 10 nodes were +10 to +30 bar
points of free power (Boxing's run-end mean 52% -> 61%, its best 86% v the field; 19 of 40 nodes inside the solo bar; signatures
+6.6 to +11.7). METHOD (CLAUDE.md "How we work" 8, NEXT_SESSION_PROMPT): no third round of "trees on top". This round is the
lever NWGREY3 section 7 names: ONE BUDGET.

## Do - in order; each step on the one-rep trial first (1 minute a run), the full instrument only for a survivor
1. ONE BUDGET. Bars and tree nodes are bought from the SAME points: the run-end fighter has 20 points in all, a node costs 1 (a
   capstone 2; probe the other arm too: nodes stay separate but the tree budget is 4 a run). Start from variant G's packages.
   The node bar becomes "worth one bar point": a node alone moves its owner +1.5 to +2.5 (NWGREY3 step 1: one bar point is worth
   1.5-2.3), none above 3.5; a capstone 3-5. Re-measure every NWGREY3 node with the swing tool under the new bar; re-size the
   ones outside (smaller effect, a trigger, once a round) - a node that cannot fit is cut and listed.
2. SIGNATURES ARE WEAKER COPIES. Two arms, the swing tool on each: (a) a signature costs 1 more turn point (AP) as well as 1 more
   breath; (b) a signature is drawn from the art's SET-UP cards only (no Cross / Jab / Body Jab copy). Bar: a signature alone
   +2 to +4, none above 5; with signatures on "fire when ready" the best fixed plan stays under 60% (the grid SEARCH, run3 fixed).
3. A TREE FOR EVERY ART. Kickboxing and BJJ get their two trees (3 rows x 3 nodes + a capstone, nodes from rules the engine can
   already express - no new card); the Wrestler's nodes move onto his own game (the shot, the clinch tie, the cage), not a top
   position he rarely reaches. Drive and Top rest get once-a-round caps (they fired 4 times a bout).
4. RE-RUN THE SEARCH at the start (9 points) and the run-end (20 points, one budget) level with steps 1-3 on: NWGREY2 section 5's
   five bars + the top-20 round-robin cap (no build above 58% in the round robin; best v the field under 65% at the start, under
   70% at the run end; no art's run-end mean outside 45-55%). Picture: docs/nwgrey4/field.png.
If the top is not inside the cap after two probe rounds of THIS lever, STOP and write what was measured and the next lever
(candidates to name with numbers, not to build: flatter bars - a bar point worth less at the top; or trees INSTEAD of two of the
six bars).

## Feedback loops
- No run progression in the greybox: one fixed budget a search, so no win -> points -> win loop (cap: the budget). One budget
  REMOVES NWGREY3's loop "more nodes on top of full bars"; check the opposite failure: nodes so weak nobody buys them (the search's
  top 20 holds at least 8 builds with 3+ nodes, else the trees are dead weight - say so).
- A signature feeds Momentum / damage inside one bout only; caps: one a turn, its cooldown, NWGREY3's damage caps, at most +1
  Momentum a round from all build triggers together. List every node's trigger and what it feeds; cap each (once a round where it
  fired more than 2 times a bout).
- One-rep trial before every full run; stop at a build above 80%, a rule firing more than 2 times a bout on average, or cells
  that converge.

## VISUAL GATE
VISUAL: docs/nwgrey4/field.png (1920x1080, rendered with `python tools/render_mockup.py`, opened); numbers only otherwise.

## Not allowed
No change to LIVE / TEST files; builds stay a layer + off-by-default keys (one guarded line a hook, as NWGREY1-3; off =
byte-identical bout logs). No page / game screen. No fun / PLAY score or fun words (CLAUDE.md: balance and depth only before it is
played). Never `git add -A`, `reset --hard`, `checkout .`, `clean` or a bare stash. Node at idle priority, at most 2 node lanes and
NEVER while the watchdog reads RAM above 80% (the owner plays games on this PC) - wait behind nwgrey2/gate2.sh AND keep NWGREY3's
watcher that pauses your own running node processes above 80% (ops/Tools/proc_pause.ps1) from the first batch; the watchdog before
each batch: `powershell -NoProfile -ExecutionPolicy Bypass -File ops\Tools\pc_watchdog.ps1 -Once` (RED = wait 5 min). No quick
check beside two running lanes. Rows under E:/FightCamp/wt_tmp/NWGREY4/rows; delete grid / top rows once tabled. Nothing opens on
the owner's screens (images with the file tool only). Run `python ops/Tools/prior_research.py trees signatures build budget`
BEFORE the first probe and say in the result which study's verdict the work follows.

## Work
Worktree: E:/FightCamp/wt/nwgrey1 (sparse, node). `git fetch --no-write-fetch-head origin`, `git switch -c nwgrey4 origin/main`
(add proto/mmaduel/engine/nwgrey3/ and nwgrey4/, check_nwgrey3.mjs, check_nwgrey4.mjs, docs/nwgrey4/, docs/NWGREY3_RESULT.md and
this brief to the sparse set if they are missing: `MSYS_NO_PATHCONV=1 git sparse-checkout add <paths>`).
Commit by explicit paths, push the branch, never merge.

## Contract
- OWNS: proto/mmaduel/engine/nwgrey4/, proto/mmaduel/engine/nwgrey3/ (extend it), proto/mmaduel/engine/nwgrey2/build2.mjs,
  proto/mmaduel/engine/nwgrey1/thr.mjs, proto/mmaduel/engine/check_nwgrey4.mjs, proto/mmaduel/engine/v12/odds.mjs,
  v12/resolve.mjs, v12/state.mjs, v12/turn.mjs (one guarded line a hook behind a new nw key, off = byte-identical),
  docs/NWGREY4_RESULT.md, docs/nwgrey4/
- RED_TEST: proto/mmaduel/engine/check_nwgrey4.mjs (one budget off = byte-identical bout logs; a run-end build never holds more
  than 20 points across bars + nodes - red on NWGREY3's builds; every node's solo swing inside 1.5-3.5; a signature alone under 5)
- REGRESSION: `node proto/mmaduel/engine/check_nwgrey3.mjs` (its T1-T5 parts; T6 is NWGREY3's measured fail),
  `node proto/mmaduel/engine/check_nwgrey2.mjs`, `node proto/mmaduel/engine/check_nwgrey1.mjs`,
  `node proto/mmaduel/engine/check_kd20.mjs`, `node proto/mmaduel/web/check_web.mjs`
- VISUAL: docs/nwgrey4/field.png (opened)

## Result
docs/NWGREY4_RESULT.md, opening with ONE line for the owner in plain words. Then: the one-budget arms and their numbers, every
art's trees as tables (node, what it does, its cost, its solo swing), the signature arms, the caps, the fixed-plan grid with
signatures, the search (top 20 by the round robin, diversity number, how many nodes the top builds buy, attribute tops, each
art's mean, pure v mixed), the picture, and the next step. `RESULT:` lines for each check and each search. Last line `NWGREY4 DONE`.

## Prior research
docs/NWGREY3_RESULT.md (whole; section 7 is this brief), docs/NWGREY2_RESULT.md, docs/NWGREY1_RESULT.md, docs/NWBUILD1_COMPARE.md
sections 2-6 (trees, signatures, Arena's caps, the measuring order; the owner's picks: career carry-over, no weigh-in, Power /
Speed / Grappling / Ring IQ / Cardio), docs/deckref/LESSONS.md (one signature axis per style), memory S600: a balance pass needs
a grid SEARCH for the best fixed plan.

## What would a human do?
A systems designer whose talent trees broke the top end when stacked on full stat bars does not shave each node again: he makes
the player PAY for a node with the same currency as a stat point, so a tree is a choice of shape and not extra power, sizes a
node to what one point buys, and re-reads the cap against the best builds.

## Prefab check
None to take: the search runner, the fit tool, the swing tool, the trees and the round robin are NWGREY2 / NWGREY3's own.
