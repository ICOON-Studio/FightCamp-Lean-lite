# TASK LOCK3B - the block saves damage, not the exchange - and it costs (S606)

Kind: rules probe (JavaScript; scratch TUNE switches, nothing ON in the game until Claude ports a passer). Model: Opus 5.5, high.
Discipline: Puncher's Chance card fight balance (proto/twohands/core, the Fight4 boxing deck). Seat: console worker (PC) - read
`ops/research/WORKER_S566.md` first. Worktree: E:/FightCamp/wt/lock3, branch `lock3` (HEAD 5ae27f72c or later). Estimate 3-5 h
(node only, 2 processes at most, `powershell -NoProfile -ExecutionPolicy Bypass -File E:\FightCamp\Lean\ops\Tools\pc_watchdog.ps1
-Once` before each queue; exit 1 = wait).

## Why
METHOD (LEVERS_SCOPE_S604, board Q-423 "Yes, fix the core first"): one fixed plan wins ~72% - lead body jab, body hook, rear
hook, step in, BLOCK every lead. S605 QFORMAT1 (docs/QFORMAT1_RESULT.md on main): the block ITSELF is the dominant answer - a
blind block of a fixed zone wins 73-77%, as much as blocking the shown zone; no block 34-43%. So reading the opponent pays
nothing. LOCK3 (docs/LOCK3_RESULT.md on this branch, read it first) found: weakening the block (blockFade) does nothing; the
lever is blockLead 2 = "a block saves the damage, it does not win the exchange" -> 61.5 (L1) / 68.3 (L2); with the bot's
zoneSwitch 50 + showNot 1 -> 58.8 / 65.4. Not passed at level 2, and no grid search was run (another plan may beat it).
Outside read (ops/research/DOLA_MMADUEL_S606.md): in a good card duel a guard is something you hold and pay for, and it never
takes the turn. Our block is free, always on offer, and takes the lead.

## Do
1. Start from the scratch core E:/FightCamp/wt_tmp/lock3/core (= main + docs/lock3/scratch.patch; if missing, copy
   proto/twohands/core there and apply the patch). Reuse proto/twohands/tools/lock3/ (probe, run, agg, grid). Base arm for
   everything below: blockLead 2 + zoneSwitch 50 + showNot 1 ("B0").
2. Add two scratch switches (default 0 = today), one-rep trial first (one bout each, the log printed and read by you):
   - BLOCKCOST N: a Block (not the leader's Guard) costs N stamina, paid when made. Pick N on the card stamina scale so that
     blocking every lead runs a man dry by round 3 but one block a round is cheap; try three values.
   - WRONGPAY P: a punch to the zone a Block did NOT cover lands with +P% damage (the open side is punished); try 20 / 40.
     Its point: a blind or wrong block must be clearly WORSE than a read one, so the read (the ? strip, THE EYE) pays.
3. Arms: B0; B0 + each BLOCKCOST value; B0 + WRONGPAY 20 / 40; the best pair. 2 seeds n=240 each, passers 4 seeds n=480, both
   bot levels (oddsBot 1 and 2).
4. THE INSTRUMENT (a bar I write by hand passed broken builds twice - S600): for every passer run the GRID SEARCH for the best
   fixed plan (lock3_grid.mjs / PROGRESS7's: lead screen -> coarse grid of leads x every answer, including "block high always",
   "block body always", "no block" -> top 5 at n=480 on fresh seeds). Also run the passer under the ? view
   (proto/twohands/tools/qformat1/qformat1_probe.mjs arms H / M / N / read 1, pointed at the scratch core).
5. Bars (all must hold, both levels): best fixed plan <= 60%; blind block (H / M) at least 8 points below the read-1 arm; bot
   styles Silk / Iron / Ghost every pairing 45-55; early endings within +-3 of main's bots row (30%); lead changes a round
   within +-1.5 of main (7.4); the hedger's line reported.
6. `docs/LOCK3B_RESULT.md`: table of arms, the grid's top 5 per passer, the ? view table, one plain verdict line for the owner,
   the exact port list (TUNE keys and values, both homes) for the passing set. Do NOT port: Claude ports by diff.
7. Commit on `lock3` by explicit paths, push, end with `LOCK3B DONE`. RESULT lines: `RESULT: <arm> -> plan <x>% L1 / <y>% L2`.

## Feedback loops
- BLOCKCOST: fewer blocks -> more damage lands -> earlier stoppages -> shorter bouts. Cap: early endings +-3 of main (bar).
- BLOCKCOST + stamina: a tired man blocks less -> takes more -> tires more (death spiral). Cap: report the round-3 stamina of
  the plan man and the bots; a stoppage share in round 3 over 50% of all stoppages = fail.
- WRONGPAY + zoneSwitch: the bot punishes the open side more -> the blocker mixes zones -> the bot reads less -> stops
  switching: self-limiting; check a 10-bout log settles (no ping-pong every exchange).
- One-rep trial before every 240-bout row.

## VISUAL GATE
None: a numbers-only rules probe; nothing is drawn, filmed or animated.

## Not allowed
No edit to scripts/, tests/ or proto/twohands/core (the live core). Nothing opens on his monitors. No Godot. Never `git add -A`.

## Contract
- OWNS: proto/twohands/tools/lock3/, docs/LOCK3B_RESULT.md, docs/lock3/
- RED_TEST: - (probe: B0 reads 58.8 L1 / 65.4 L2 - the red line)
- REGRESSION: node proto/twohands/core/fight4_check.mjs (unchanged, every switch OFF)
- VISUAL: none

## Prior research
LEVERS_SCOPE_S604, LOCK3 (this branch), QFORMAT1 (main), PROGRESS7, LOCK2, LOCK1A (budgeted clinch), GUARD2 (guardFade),
DEFENCE5/6 (hedger), DOLA_MMADUEL_S606. Run `python E:/FightCamp/Lean/ops/Tools/prior_research.py block cost stamina guard`.

## What would a human do?
A card-game designer makes the dominant defence a priced choice (it costs, and guessing wrong hurts) instead of shaving its
numbers - so the player blocks when he has read the punch, not every time.

## Prefab check
None (rules probe).
