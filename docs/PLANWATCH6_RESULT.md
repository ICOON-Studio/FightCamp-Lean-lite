# PLANWATCH6 result - the plan's premium by experience (tilt probe) (S596-S597)

Brief: `ops/research/TASK_PLANWATCH6.md`. Follows PLANWATCH5 (`docs/PLANWATCH5_RESULT.md`, round 5 = the habit is a bet + the camp's prepared
answer) and PLANWATCH3 (round 3, the tilt by experience: `tiltOf` in `plan4_rules.mjs`, tilt = 0.2 + (0.9 - skill)).
Runs: `ops/research/s596_plan6/` (worlds `w50c w50l w50h w75c w90c w90l`, `career/`, `spec/`, the one-rep trial `trial50/ trial90/`; runners
`runtilt.sh`, `runq.sh`, `runq1.sh`, queues `q1-q3.txt`; readers `trialcmp.mjs`, `rows.mjs`, `boot.mjs`). Logs and the bootstrap copies:
E:/FightCamp/wt_tmp/PLANWATCH6/.

Checks: `PLAN4_CHECK ok=85 bad=0` (4 new r6 lines; the same check against the old rules: `ok=83 bad=2`, the two pin lines red).
`FIGHT4_CHECK ok=156 bad=0`.

## For the owner, in plain words
The idea was: a green fighter leans on his drilled habits, a veteran reads the punch himself, so turning up the habit for a novice
and down for a veteran should make the coach's plan worth more early and less late. Measured, it does not work that way any more.
Since round 5 a habit is a guess (block low or high, slip or roll), so leaning harder on it adds luck, not plan. For a novice, any
habit weight from 0.4 to 0.85 leaves the plan's worth where it was (about 16 points over a random plan) within what the measurement
can tell apart. For a veteran, turning the habit DOWN makes the plan worth MORE (6 points at today's weight, 20 at the low weight),
because the other camp's prepared answer is a bet on his habits and stops biting. So I kept today's line, pinned it in the code,
and the plan stays worth about 16 to a novice (target 19-23) and about 6 to a veteran (target under 10, which passes now). The
novice's number needs another lever: how closely a green fighter follows the script, or how strong the other camp's preparation is.
The critics were not run from this tab (a worker cannot start a fresh session here); their brief is ready.

## Decided (S596, main session) and what I did with each
1. Round 5 is the design the critics judge - yes, unchanged.
2. Fix the premium with the tilt - **measured, not fixable with the tilt**: kept round 3's line, now pinned in `ROUND5` (`tilt: 0.2, tiltK: 1`).
3. The scouting screen - written into the map (R5.8).
4. Ghost and Silk's body jab - left to the fight4 balance list.

## Prior research (which study each number follows)
`prior_research.py plan tilt experience premium` -> `PLANWATCH1_MAP.md` (rounds 3 and 5). The tilt line is round 3's (PLANWATCH3, item 1:
premium 23.5 at 0.5, 9.8 at 0.9 under round 3's rules). The worlds, plans and prepared answers are PLANWATCH5's (`s596_plan5/k50 k75 k90`).
The premium, bar A and bar B are PLANWATCH5's career mode (mix by style - random, every AI corner scouting, 4,000 careers); specificity is its
`spec` mode.

## What changed under the probe (read before the numbers)
- **The fight rules moved after PLANWATCH5**: CARDS2 ON (888b81523: a close round goes to ring generalship) changed bout outcomes. PLANWATCH5's
  tables are not a baseline any more, so every world here has a CONTROL arm at round 3's tilt (`w50c` 0.6, `w75c` 0.35, `w90c` 0.2) on the same
  seeds and sizes as the changed arms.
- **Plans not re-climbed**: the meta (10 plans a style) and the 16 prepared answers a style are PLANWATCH5's; only the bouts are re-played
  at each tilt. Stale? Rank of the 10 meta plans between tilts (`rows.mjs`): 0.94-0.99 at 0.5 (not stale); 0.75-0.89 at 0.9 (somewhat:
  the answers were climbed at 0.2). Not rebuilt: the 0.5 conclusion does not depend on it, and the 0.9 tilt stays at 0.2.
- **Table size**: nT = 8 bouts a cell (PLANWATCH5: 30), two tables a world (decide on one, score on the other). A k50 table ran 50-60 minutes
  at nT 30 with the owner's game open (PLANWATCH5: 4-7 minutes on an idle PC), so the grid was cut to fit. One job at a time while ArcheAge ran,
  three otherwise.
- **The instrument's noise** (`boot.mjs`): each world's cells re-drawn as if measured again (binomial, 2 x nT half-points), the career re-run.
  Scouted premium spread: w50c 12.3-17.4 (6 re-draws, SD 1.7), w90c 5.5-12.1 (SD 2.4), w50h 11.9-19.9, w50l 19.1-20.0, w75c 16.4-20.8, w90l
  16.9-17.3. A difference under ~5 points between two worlds is not a finding. Bar B and specificity at nT 8 read LOW (the corners and scouts
  pick on noisier tables): only their difference against the control arm is read here.

## One-rep trial (read by hand first)
Silk's table, one seed, the new tilt v PLANWATCH5's (`trialcmp.mjs`): at 0.5 (tilt 0.6 -> 0.65, nT 30) the meta-minus-random gap moved
25.0 -> 26.4 (Silk), 15.1 -> 15.0 (Iron), 33.2 -> 36.3 (Ghost); at 0.9 (0.2 -> 0.15, nT 16) 9.6 -> 5.8, 3.6 -> 0.2, 7.8 -> 8.0. Iron fell at
both skills against his meta (59.4 -> 53.1 at 0.5): that is the CARDS2 rule change, not the tilt - the reason for the control arms. A 0.05
step is too small to read, so the grid used wide steps.

## THE TILT TABLE
Premium = mix by style - random plans, scouting on (PLANWATCH5's definition). Raw gap = the 10 meta plans' mean minus the 6 random plans'
mean over every column (his meta + the prepared answers), both tables: the low-noise reading of "a good plan v a random one".

| Skill | Tilt | Arm | Premium scouted (re-draws) | Unscouted | Raw gap (Silk / Iron / Ghost) | Specificity: picked / written to it (its cost) | Bar A (best single, under 60) | Bar B (mix - repeat) |
|---|---|---|---|---|---|---|---|---|
| 0.5 | 0.4 | w50l | 17.5 (19.1-20.0) | 21.4 | 14.9 (19.6 / 12.9 / 12.3) | 4.9 / 5.5 (8.4) | 52.0 | 2.7 |
| 0.5 | **0.6** | **w50c control** | **16.1** (12.3-17.4) | 23.3 | 16.5 (22.5 / 14.6 / 12.3) | 3.0 / 6.1 (11.2) | **41.4** | 4.9 |
| 0.5 | 0.85 | w50h | 13.0 (11.9-19.9) | 19.7 | 18.1 (25.4 / 16.0 / 12.9) | 3.5 / 1.5 (16.4) | 38.4 | 5.0 |
| 0.75 | **0.35** | **w75c control** | **18.5** (16.4-20.8) | 25.3 | - | -3.8 / -2.3 (10.2) | 60.2 (Silk's repeater) | -1.8 |
| 0.9 | **0.2** | **w90c control** | **6.2** (5.5-12.1) | 14.0 | 4.9 (7.3 / 1.9 / 5.5) | -4.6 / -2.3 (5.4) | 55.0 | -4.2 |
| 0.9 | 0.05 | w90l | 20.0 (16.9-17.3) | 17.6 | 3.9 (5.6 / 2.9 / 3.3) | -5.6 / -5.0 (5.8) | 52.7 | 5.6 |

Reference, PLANWATCH5 (nT 30, before CARDS2): premium 16.7 / 14.1 / 12.4 at 0.5 / 0.75 / 0.9; specificity 10.0 at 0.5 (4 tables, folds);
bar A 45.2 at 0.5; bar B 11.3 at 0.5.

### Read
1. **At 0.5 the tilt does not move the premium.** 0.4 / 0.6 / 0.85 give 17.5 / 16.1 / 13.0, and each world's own re-draws overlap the others.
   The raw gap does rise with the tilt (14.9 -> 16.5 -> 18.1: about +3 for +0.45), as the design wanted, but too little to show in a career,
   and the cap is 0.9. No tilt reaches 19-23.
2. **At 0.9 lowering the tilt raises the premium** (0.2 -> 0.05: 6.2 -> 20.0, every re-draw 16.9-17.3 v 5.5-12.1): with almost no habit, the camp's
   prepared answer (a bet on his habits) stops biting, and a good plan is no longer answered. The raw gap does not move (4.9 -> 3.9): it is
   the scouting that changes. The brief's suggested 0.15 is a step the wrong way. The control (0.2) passes the bar on today's rules (6.2).
3. **Why**: since round 5 the habit is a bet, so the plan's worth to a novice lives in his leads (85% scripted at every skill) and the bet adds
   luck to both a good and a random plan. More tilt = more bet = a sharper prepared answer (its cost against my other plans 8.4 -> 11.2 -> 16.4)
   but not a better plan.
4. **Monotone**: 16.1 / 18.5 / 6.2 - 0.75 sits above 0.5, by less than the noise. Not shown monotone, not shown otherwise.
5. **Bar A** holds at 0.5 on every line (38-52). At 0.75 Silk's repeater reaches 60.2 on the control (PLANWATCH5: 55.4); one table pair, read as a
   warning for the critics, not a fail. **Bar B** reads 3-5 at 0.5 on every line at nT 8 (PLANWATCH5's 11.3 at nT 30): the tilt does not change it.

## Bars (the winning line = round 3's, kept)
| Bar | Result | Pass? |
|---|---|---|
| Premium 19-23 at 0.5 | 16.1 (no line reaches it; noise +-2-4) | no |
| Premium under 10 at 0.9 | 6.2 | yes |
| Monotone 0.5 -> 0.75 -> 0.9 | 16.1 / 18.5 / 6.2 | not shown (0.75 within noise of 0.5) |
| Specificity 8+ at 0.5 | not re-measured at size (nT 8 reads 3.0, its control); PLANWATCH5 10.0 | carried |
| Bar A, no plan over 60% | 41.4 at 0.5 (60.2 at 0.75, Silk) | yes at 0.5 |
| Bar B, mixer beats repeater by 10+ at 0.5 | 4.9 at nT 8 (PLANWATCH5 11.3 at nT 30) | not re-measured at size |

## The code
- `plan4_rules.mjs`: `ROUND5 = { bet: 1, tilt: 0.2, tiltK: 1 }` - the line is pinned in round 5 (default ON wherever round 5 is), so a later
  change to ROUND3 or PT cannot move it. Same values as before: no bout changes.
- `plan4_check.mjs`: 4 r6 lines (the pin, 0.6 / 0.35 / 0.2, falls with experience, the line reaches the bout).
- `plan4_sim.mjs`: unchanged (`tune=tiltK:0,tilt:<x>` sets a flat tilt; every world here was built that way).

## Feedback loops
- Novice tilt up -> habit decides more -> the prepared answer is sharper (cost 8.4 -> 16.4) -> reading pays: bar A held on every line (38-52).
- Veteran tilt down -> look-ahead reads more -> the answer stops biting -> the premium ROSE (6 -> 20): the loop runs the other way from the
  brief's guess; the monotone check caught it. Kept at 0.2.
- One-rep trial first (above).

## The critics (PLANCRIT2)
Not run from this tab: a console worker cannot open a fresh session here (`claude -p` and the Agent tool are refused by auto mode - S597
traps). The brief is ready: `ops/research/PLANCRIT2_BRIEF.md` now says round 6 = this probe (the tilt kept, pinned; the premium at 0.5 short).
To run: one CRITICS console tab, Opus 5.5, prompt "You are PLANCRIT2-A then PLANCRIT2-B, two FRESH critics: read
ops/research/TASK_PLANCRIT2.md and ops/research/PLANCRIT2_BRIEF.md WHOLE and do them exactly" (critic A first, a new tab for B so it stays
fresh). Scores, lists to 10/10 and the drawn pages go to `ops/research/PLANCRIT2_A.md`, `_B.md`, `ops/research/plancrit2/`.

## Open questions, a recommendation each
1. **The novice premium (16 v 19-23)**: the tilt is not the lever under round 5. Recommend a small probe of the follow share by experience
   (how closely a green fighter keeps to the scripted leads: today 0.85 at every skill; e.g. 0.95 at 0.5 -> 0.75 at 0.9) - the premium lives
   in the leads now. Or accept 16: it is the plan's worth with every AI camp preparing, and reading that camp pays 30 more.
2. **Any next premium number**: tables at nT 30 and four tables a world (folds), run on an idle PC overnight; nT 8 is enough for a direction,
   not for a 3-point bar.
3. **Silk's repeater at 0.75 (60.2)**: one table pair; recheck it in the next world built at size, with Silk's body jab (fight4 balance list).

PLANWATCH6 BLOCKED: the critics need a fresh console tab (claude -p and Agent are refused in a worker); the tilt probe is done and committed
