# TASK GRIDIDEAS1 - ideas for the grid fight: design and balance (S581)

## READ THE MAP FIRST (owner S581: "tell agents to read from it so they have 100% understanding of current plan")
The plan as it stands is the frame "Puncher's Chance: THE PLAN NOW" on our map page: `curl -s http://127.0.0.1:8787/api/map` (JSON; frame id `pcplan`, row "Puncher's Chance"; the page itself: http://127.0.0.1:8787/map). Read it before anything else; where this brief and the map disagree, the map wins.

Owner, S581: "why dont you give the current setup to agents and tell them to work on the design and balance of the fight
to get more ideas". Model: whatever the seat runs. Discipline: boxing (demo).

## The game (Puncher's Chance, its own Steam game; the main fight first)
A 7x7 ring grid, turn-based, two boxers. Range by tiles: 1 Close, 2 Mid, 3 Long. Each round has 6 turns each, 3 rounds,
judges by damage landed. Action points a turn ramp 2, 3, 4, 5 within each round (owner's idea). A step costs 1 (each
style has one free step a turn); cards cost points + stamina and have cooldowns; points you do not use become guard
(1 block each). Hidden counters (Slip & Cross, Pull Counter, Check Hook), Feint, Clinch (anyone at Close: referee breaks to
Mid), Take the angle, Walk him back, Spin out, Plant your feet, Rocked (chin decides), body work takes the legs, the
referee calls Box! after 3 punchless turns. Six middleweights: two out-fighters (Silk, Metronome), two pressure (Iron,
Truck), two counter-punchers (Ghost, Snapshot), each with attributes (power, speed, reach, chin, body, cardio, flex, base).
Read: `proto/twohands/grid_rules.mjs` (rules, TUNE switches, cards, POOL), `grid_bots.mjs` (the fair look-ahead bot),
`grid_simul.mjs` (NEW: both plan at once), `grid_preview.mjs`. Play it: http://127.0.0.1:8797/grid.html (?sim=1 soon).

## Where balance stands (bots, every pairing both corners, paired dice)
- Turn mode v0.581.4 (5 points + ramp): every fighter 44-57% on two fresh seeds (`ops/research/s558_balance/results/ap5_final2_s16.txt`, `_s17`).
- Known weak spots: the opponent who commits his next turn first loses to a reader (S579: 88-100%); bots never stall the
  way agents do; the out-fighters and counter-punchers win by NOT fighting whenever the guard is strong.
- Both-plan-at-once mode (SIMGRID1, `ops/research/DESIGN_SIMGRID1.md`): first numbers in `ops/research/s558_balance/results/simgrid1_s21_22.txt`.

## Your task
1. Read the files above, play a few bouts in your head or with the tools, and find what is SHALLOW, UNFAIR or DULL.
2. Propose 3-5 ideas: rules, cards, a new mechanic, a removal. Each says what a real boxer does that it models, what
   decision it adds for the player, and its feedback loop + cap.
3. MEASURE each idea (seats with a shell): work ONLY in your own copy - `cp -r proto/twohands/grid_*.mjs proto/twohands/tools
   E:/FightCamp/tmp/gridideas1/<seat>/` (keep the folder layout: grid_*.mjs at the top, tools/ under it) - add your idea
   behind a `TUNE.<name>` switch there, then `node tools/grid_sweep.mjs n=10 seed=31 jobs=4 cand="tune:<name>:1"` (turn mode)
   or `node tools/grid_simul_sweep.mjs n=4 seed=31 tune=<name>:1` (both-plan mode). jobs=4 at most (the PC is shared).
   NEVER edit the files in proto/twohands itself; never git commit.
4. Write `ops/research/gridideas1/GRIDIDEAS1_<SEAT>.md`: each idea, the numbers (every fighter's %, base v idea),
   your verdict, and the diff of your switch. Then: the 3 changes that would take this fight to 8/10 depth and 8/10 fun,
   most important first.
