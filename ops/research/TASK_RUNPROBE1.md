# TASK RUNPROBE1 - the branched run measured on bots: do the forks matter, do the places and events hold their caps - then two fresh critics (S614)

Kind: probe (a greybox layer on the run engine + measurement + two critics; no page, no game screen). Model: Opus 5.5, high.
Discipline: systems design on the JS run engine, route bots, a cap search.

## Why
The owner's career asks of 10-11 Dec, in his words: on the painted map (board Q-S294-461) "painted map but i do not see any
brances for choices"; which mode first (Q-S294-462) "Roguelike run first"; "i expect ,gyms,tournaments,teachers and whatever else
can fit"; "we need events with variety , compare the run to other similar games"; "lets add more layers and make it feel like
open world ... first tier is done in a big city , then in the country and then the whole world".
Claude wrote ONE design from them: docs/CAREERMODES1_DESIGN.md (read it whole - sections 1-5 are what you greybox, section 7 its
caps, section 9 is this brief's measuring list; picture docs/careermap3/city.png). Nothing in it is measured. The order is the
project's (CLAUDE.md, S534): probe the lever on a greybox FIRST, then two fresh critics, then - only on the owner's yes - a
screen. This task is the probe and the critics. It follows RUNEVENTS1's verdict (an event works when routing into it costs a
place) and DECKPICK1's measured run economy.

## Do - in order; a one-rep trial (ONE run walked by hand, printed step by step) before every full run
1. THE GREYBOX. On proto/mmaduel/engine/run/ (run.mjs plays a run of bouts with pickers, purse, cuts - read
   docs/DECKPICK1_RESULT.md): a new layer proto/mmaduel/engine/runprobe1/ that plays the 12-step run of the design's section 1
   on TEST 2.1's bouts: three maps x four steps, 8 bouts, the fork rule of section 2 (2-3 stops a step, a stop leads to 1-2 of
   the next step's stops, a boss where roads meet, a fresh seeded draw with the guarantees of rule 7). Health carried between
   bouts with the 75% floor is NOT in run.mjs today: add it in your layer (start health scaled; never a LIVE / TEST file).
   Places as plain effects (section 3): gym, teacher (a test that can fail), shop + 4 items, doctor, rest, belt exam, the
   tournament, the hard fight. Events: exactly the twelve of docs/RUNEVENTS2_V1SET.md (Claude's pick from RUNEVENTS1's 28, each with
   a different free choice). Every number a key in one JSON file.
2. THE ROUTE BOTS: always the hard road, always the safe road, random, and a state-reader (looks at health, purse, deck size,
   the next opponent) with and without sight of where a road leads. The bout bot stays LOOKAHEAD for everyone.
3. MEASURE the design's section 9, bars as written there: (1) the road matters, (2) planning two steps ahead pays 2-6 points,
   (3) each place kind +1 to +5, none above 6, (4) each item alone 2-4, the best pair under 7, (5) the tournament is entered
   30-70% of the time by the state-reader, (6) a cash-maximising bot breaches no cap in 1,000 runs, (7) the 14-step arm
   (8 bouts + 6 places), reported only. A bar that fails gets at most TWO re-sizing rounds of the numbers (never of the bar);
   then it is reported as failed with what was tried.
4. TWO FRESH CRITICS (one reads the code), each opening ops/research/CRITIC_PACK.md + CRITIC_ACCESS.md, the design page, the
   picture and your tables; neither sees an earlier score or our view. DEPTH and BALANCE only (nothing is played: no fun /
   PLAY score, no fun words). Each says which options a fork is missing, which are useless and what each changes, ends with
   its list to 10/10 and DRAWS its 10/10 (1920x1080 HTML, `python tools/render_mockup.py`). Bar: DEPTH 7.
If bar (1) or (2) still fails after the two rounds, STOP before the critics: the forks do not carry a decision yet. Write what
was measured and the next lever (e.g. stops that differ more, fewer steps with bigger stakes) - the critics run only on a
design whose forks measure as decisions.

## Feedback loops
The design's section 7 lists nine; each has its cap as a key. The ones to watch in the probe, with a stop line:
- Wins -> purse -> cuts and gear -> wins: stop a run of the instrument if any bot's champion win rate passes 80%.
- Hard fights -> rare cards -> easier late fights, braked by carried health: check the brake bites (always-hard ends more runs
  at the floor than always-safe); if it does not, the health carry is too weak - say so, do not hide it by tuning the bots.
- Teacher / gym / camp abroad -> art points -> wins: capped by one teacher a map, one camp abroad a run; count art points a
  run, stop above +6 from places.
- Events: RUNEVENTS1's caps verbatim (3 a run, +$200 net, +2 art points, +1 rank, one cut, one gamble, +20% heal, the floor).
- The tournament's purse inside the +$350 cap on cash outside the 8 bouts.
- A NEW loop your layer opens: carried health -> a loss -> lower health -> more losses. Cap: the 75% floor and a rest offered
  on every map; measure how often a run falls to the floor by step 6 (report it; above 40% is a spiral).

## VISUAL GATE
VISUAL: docs/runprobe1/routes.png - one picture of the bars (who picked which road how often, the place and item swings), 1920x1080,
`python tools/render_mockup.py`, opened. The critics' two 10/10 drawings, opened.

## Not allowed
No change to LIVE / TEST files or to run.mjs's behaviour (your layer imports it; a check proves a plain 8-bout run is
byte-identical with the layer off). No page, no game screen, no art. No fun words. Never `git add -A`, `reset --hard`,
`checkout .`, `clean`, a bare stash. Node at idle priority, at most 2 node lanes and NONE while the watchdog reads RAM above 80%
(the owner plays games on this PC; pause your own node processes above 80% with ops/Tools/proc_pause.ps1); the watchdog before
each batch: `powershell -NoProfile -ExecutionPolicy Bypass -File ops\Tools\pc_watchdog.ps1 -Once` (RED = wait 5 min). Rows under
E:/FightCamp/wt_tmp/RUNPROBE1; delete them once tabled. Nothing opens on the owner's screens (images with the file tool only).
Run `python ops/Tools/prior_research.py run events gauntlet route` before the first probe.

## Work
The worktree and branch Claude names in your launch prompt (sparse, node only). Commit by explicit paths (`git add --sparse` if
git refuses a path), push the branch, never merge.

## Contract
- OWNS: proto/mmaduel/engine/runprobe1/, proto/mmaduel/engine/check_runprobe1.mjs, docs/RUNPROBE1_RESULT.md, docs/runprobe1/,
  ops/research/RUNPROBE1_CRITIC_A.md, ops/research/RUNPROBE1_CRITIC_B.md
- RED_TEST: proto/mmaduel/engine/check_runprobe1.mjs (layer off = a plain run's logs byte-identical; every drawn map obeys the
  fork rule and its guarantees on 1,000 seeds; every route has exactly 8 bouts, 9 with the tournament; no cap breached by the
  cash-maximising bot - red before the layer exists)
- REGRESSION: `node proto/mmaduel/engine/check_run.mjs`, `node proto/mmaduel/engine/check_kd20.mjs`,
  `node proto/mmaduel/web/check_web.mjs`
- VISUAL: docs/runprobe1/routes.png (opened)

## Result
docs/RUNPROBE1_RESULT.md, opening with ONE line for the owner in plain words (do the roads matter, yes or no, and by how much).
Then: the greybox in a table (steps, stops, every number), the seven bars with PASS / FAIL and the rounds tried, the caps
table, the loops' stop lines, the critics' table (DEPTH / BALANCE, report, drawing) and their merged to-10 list, and the verdict:
READY FOR HIS BOARD (depth 7+, the changed numbers listed for the design page) or NOT YET (what fails and the next lever).
`RESULT:` lines for each check and each bar. Last line `RUNPROBE1 DONE`.

## Prior research
docs/CAREERMODES1_DESIGN.md (whole), docs/CAREERMAP1_DESIGN.md (section 6: its own measure-first list), docs/RUNEVENTS1_COMPARE.md
(the 8 findings), docs/RUNEVENTS1_EVENTS.md (the events, section 3 caps, section 4 targets), docs/WORLDMAP1_DESIGN.md (sections
4-6), docs/DECKPICK1_RESULT.md (the measured run), docs/deckref/LESSONS.md, memory S600: a balance pass needs a SEARCH for the
best fixed plan (here: the best fixed route), memory S585: reward thinking, not guessing (here: sight of the road must pay).

## What would a human do?
A designer with a branching map on paper does not paint it first: he plays it with four simple route players, checks that the
careful one beats the careless one by a small clear margin and that no stop is always or never taken, and only then draws it.

## Prefab check
None to take: the run engine, its pickers and the bout engine are ours (proto/mmaduel/engine/run/). The map shape is the
owner's reference and the 13-game comparison.
