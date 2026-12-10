# TASK NWGREY3 - New World builds greybox, round 3: grapplers that grow, trees + signatures in place of the flat ladder, the cap read against the best (S612)

Kind: probe (engine keys + the build layer + measurement; no page or game screen). Model: Opus 5.5, high. Discipline: rules design
on the JS engine, the KD20 / NWGREY instrument, a build grid search.

## Why
The owner (S611): "with the current attributes range to 5 do the fighters look diverse ? ... how can fighter builds will look
diverse and deep ?". NWGREY2 (docs/NWGREY2_RESULT.md - read it whole; merged on main, code under proto/mmaduel/engine/nwgrey2/)
made the six-bar layer exact (today's four rebuild byte-identically on LIVE 1.9 and TEST 2.1) and then FAILED its top-end bars:
- best build 68.2% at the start (9 placed points), 75.5% at the run end (20): strikers stack Speed / Power and the two damage rules;
- grapplers SATURATE at the run end: their packages put Wrestling / Ground at 9 (stat 5 = the cap), so +11 points only buy them
  capped striking stats;
- the flat 4 / 7 / 10 ladder is too weak: 11 of 12 rules move their owner under 2 points; Cardio and Ground never lead a top-20 build;
- "58% v the field" reads against 12 random fighters that today's tuned four already beat.
The middle is fine (70-81 fair builds in 20-28 shapes). This round fixes the top, in NWGREY2 section 7's order.

## Do - in order; each step on the one-rep trial first (1 minute a run), the full instrument only for a survivor
1. GRAPPLERS GROW INTO THEIR ART. Smaller packages so today's four sit at the RUN-END level (33 total, as docs/NWBUILD1_COMPARE.md
   had them) and a fresh grappler starts below his cap; fit2.mjs does the fit in one run. Probe the alternative too (a sixth tier
   through WRS10 / GND10) and keep the one where a grappler's last 11 points buy at least as much as a striker's (the swing of
   +11 points on each art, bar: within a factor 1.5). Today's four must still rebuild every engine stat within 1.
2. TREES + SIGNATURES replace the flat ladder (COMPARE section 5 and its step 4): two trees an art, 3 rows x 3 nodes + one
   capstone, 10 points an art a run, capstone needs 6 in its tree (so one capstone an art); signatures outside the deck, 2 slots,
   one a turn, cooldown 2-5 of your own turns. Greybox the SMALLEST honest version: BOXING and WRESTLING first (one striker, one
   grappler), each tree's nodes drawn from rules the engine can already express (a family stamp, a rule, a signature) - no new card.
   CAP THE DAMAGE RULES FIRST (COMPARE's Arena caps: one bonus of each kind a card, head damage +1 max, -1 breath max, no crit,
   +1 Momentum a round from all build triggers together). Each node measured with NWGREY2's swing tool: a node alone moves its owner
   2-5 points, none above 6; a capstone 4-6. A signature on "fire when ready" must not lift the best fixed plan above 60%
   (the fixed-plan grid: `core3_skill.mjs` style search, memory S600: a pass needs a grid SEARCH for the best fixed plan).
3. THE CAP READ AGAINST THE BEST. Keep the 12-fighter field for the diversity number; add the TOP-20 ROUND ROBIN as the cap
   (rr2.mjs has it): no build above 58% in the top-20 round robin (NWGREY2: 4 of 15 and 7 of 20 above).
4. RE-RUN THE SEARCH at the start and the run-end level with steps 1-3 on (the lists, runner, tables and chart are in nwgrey2/;
   about 45 minutes a level on two lanes): the five bars of NWGREY2 section 5 + the top-20 cap. Picture: docs/nwgrey3/field.png.
If step 2 cannot bring the top inside the cap after two probe rounds, STOP and write what was measured and the next lever -
no third round of the same lever (CLAUDE.md "How we work" 8).

## Feedback loops
- No run progression in the greybox: one fixed budget a search, so no win -> points -> win loop (cap: the budget).
- A signature feeds Momentum / damage inside one bout only; caps: one a turn, its cooldown, Arena's caps (step 2), at most +1
  Momentum a round from all build triggers together. A tree node that makes its own trigger more likely (e.g. a hit rule that
  raises hit chance) is the loop to look for: list every node's trigger and what it feeds in the result, cap each.
- One-rep trial before every full run; stop at a build above 80%, a rule firing more than 2 times a bout on average, or cells
  that converge.

## VISUAL GATE
VISUAL: docs/nwgrey3/field.png (1920x1080, rendered with `python tools/render_mockup.py`, opened); numbers only otherwise.

## Not allowed
No change to LIVE / TEST files; builds stay a layer + off-by-default keys (one guarded line a hook, as NWGREY1 / 2; off =
byte-identical bout logs). No page / game screen. No fun / PLAY score or fun words (CLAUDE.md: balance and depth only before it is
played). Never `git add -A`, `reset --hard`, `checkout .`, `clean` or a bare stash. Node at idle priority, at most 2 node lanes and
NEVER while the watchdog reads RAM above 80% (the owner plays games on this PC) - wait behind nwgrey2/gate2.sh; the watchdog before
each batch: `powershell -NoProfile -ExecutionPolicy Bypass -File ops\Tools\pc_watchdog.ps1 -Once` (RED = wait 5 min). Rows under
E:/FightCamp/wt_tmp/NWGREY3/rows; delete grid / top rows once tabled. Nothing opens on the owner's screens (images with the file
tool only).

## Work
Worktree: E:/FightCamp/wt/nwgrey1 (sparse, node). `git fetch --no-write-fetch-head origin`, `git switch -c nwgrey3 origin/main`.
Commit by explicit paths, push the branch, never merge.

## Contract
- OWNS: proto/mmaduel/engine/nwgrey3/, proto/mmaduel/engine/nwgrey2/ (extend it), proto/mmaduel/engine/nwgrey1/thr.mjs,
  proto/mmaduel/engine/check_nwgrey3.mjs, proto/mmaduel/engine/v12/odds.mjs, v12/resolve.mjs, v12/state.mjs, v12/turn.mjs
  (one guarded line a hook behind a new nw key, off = byte-identical), docs/NWGREY3_RESULT.md, docs/nwgrey3/
- RED_TEST: proto/mmaduel/engine/check_nwgrey3.mjs (trees + signatures off = byte-identical bout logs; a grappler's +11 points
  buy within a factor 1.5 of a striker's - red on NWGREY2's packages; every node's solo swing inside 2-6)
- REGRESSION: `node proto/mmaduel/engine/check_nwgrey2.mjs`, `node proto/mmaduel/engine/check_nwgrey1.mjs`,
  `node proto/mmaduel/engine/check_kd20.mjs`, `node proto/mmaduel/web/check_web.mjs`
- VISUAL: docs/nwgrey3/field.png (opened)

## Result
docs/NWGREY3_RESULT.md, opening with ONE line for the owner in plain words. Then: the package fix and the two arms' numbers, the
trees and signatures as tables (node, what it does, its solo swing), the caps, the fixed-plan grid with signatures, the search
(top 20 by the round robin, diversity number, attribute tops, pure v mixed), the picture, and the next step. `RESULT:` lines for
each check and each search. Last line `NWGREY3 DONE`.

## Prior research
docs/NWGREY2_RESULT.md (whole; section 7 is this brief), docs/NWGREY1_RESULT.md, docs/NWBUILD1_COMPARE.md sections 2-6 (trees,
signatures, Arena's caps, the measuring order), ops/research/NWBUILD1_FABLE.md, ops/research/NWBUILD1_ARENA.md (A0 / A2 arms),
docs/deckref/LESSONS.md (one signature axis per style, engines of 3+ cards), memory S600: a balance pass needs a grid SEARCH for
the best fixed plan. `python ops/Tools/prior_research.py trees signatures build` before you start.

## What would a human do?
A systems designer whose stat layer is exact but whose top end is one-sided does not add more flat bonuses: he lets the capped
classes grow, replaces a weak ladder with a few choices that each visibly matter, caps the stacking that made the outlier, and
measures the cap against the best builds rather than against random ones.

## Prefab check
None to take: the search runner, the fit tool, the swing tool and the round robin are NWGREY2's own (nwgrey2/); the tree shape is
the owner-approved COMPARE design.
