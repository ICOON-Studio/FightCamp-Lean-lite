# NWGREY1 - New World builds greybox, steps 1-2 (S611) - PARTIAL

**Status: stopped before the end.** Both measuring lanes were stopped by Claude Code at about 00:25 because the PC ran critically low
on memory (not a fault in the runs). I did not restart them on my own. What finished: the build layer, the 15 thresholds, the check
(RESULT: check_nwgrey1 -> 37/37 passed), the one-rep trial (5 runs, below), and the LIVE 1.9 re-fit's pairs + Read rows (9 of 10 gates). Not run: the re-fit's
fixed-plan gate, the TEST 2.1 re-fit, the build search, the threshold swing, the picture. The verdict below needs none of those:
**the re-fit FAILS, and the 22-point trial STOPS.**

## 1. The mapping table (nwgrey1/build.mjs)
Five bars 1-10, each starts at 2; the main art adds +3 primary / +1 secondary (fixed); 8 points placed = 22. Cap 10.
Art Rating = (2 x primary + secondary) / 6, rounded down, 1-5. Arts: Boxing (Speed, Power), Kickboxing (Power, Speed: kicks are
power first), Wrestling (Grappling, Power: the shot and the drive), BJJ (Grappling, Ring IQ: reading the scramble).

| engine stat | from | why |
|---|---|---|
| power | half(Power) | damage on every strike (pmod) |
| speed | half(Speed) | hit chance on every strike, evades / parries |
| accuracy | the better of the two striking Art Ratings | the striking line: replaced by the Art Rating (COMPARE F7) |
| wrestling | Wrestling Art Rating | takedowns, clinch, sprawl |
| grappling | BJJ Art Rating | ground control, submissions, escapes |
| defense | half(Ring IQ) | being hard to hit is reading him |
| composure | half(Ring IQ) | ground control and escapes under pressure |
| cardio | half(Cardio) | scales no art (the New World Constitution rule) |

half(x) = x / 2 rounded up. Today's four fit as builds only at **33 bars each** (the run-end budget in COMPARE, 32-34), every stat
within 1 (refit.mjs search over every build):
Boxer 7/9/5/6/6, Kickboxer 7/7/5/6/8 (exact), Wrestler 6/6/9/5/7, BJJ 5/5/8/8/7 (Power/Speed/Grappling/Ring IQ/Cardio).
The misses: Boxer speed +1 and grappling +1; Wrestler wrestling 5->4 and defense 4->3; BJJ grappling 5->4 and accuracy 3->2.
One Grappling bar cannot give a 5 in wrestling or in grappling below Grappling 10 + a 10 secondary.

## 2. The threshold table (nwgrey1/thr.mjs, key rules.nwThr, off by default)
Hooks: one line each in v12/odds.mjs (3), v12/resolve.mjs (3), v12/state.mjs (2), v12/turn.mjs (3), all behind `rules.nwThr`.
With the key absent every bout log is byte-identical (check N4). No rules file changed.

| bar | at 4 | at 7 | at 10 |
|---|---|---|---|
| Power | Heavy hands: the first strike that lands each turn +1 damage | Wobble: a landed head hit of 3+ takes 1 breath off him | Finisher: a strike landing on a rattled head +1 damage |
| Speed | Quick hands: his FAST strikes +1 hit | Slip and go: a FULL evade / parry / frame gives 1 breath back | Initiative: he opens rounds 2 and 3 |
| Grappling | Scrambler: escapes and stand-ups 1 breath less | Top pressure: ending his turn on top +1 Momentum, once a round | Trapper: submissions +1 control on a winded or gassed man |
| Ring IQ | Counter sense: a FULL answer +1 Momentum, once a turn | Clean hands: answer cards in hand do not count toward the hand limit (2 at most) | Cool head: being rattled takes nothing off his hits |
| Cardio | Second lungs: +1 breath at every bell | Second breath: a turn starting on 0-1 breath gets 1 more back | Second wind: once a bout, gassed clears (fatigue 1) and +2 breath |

None touches the crit or gives a Read. Fired in the trial (a bout): POW4 4.4-4.9, IQ4 2.8-3.2, CAR4 1.2, GRP7 0.6, POW7 0.5-0.6, SPD7 0.1-0.2.

## 3. Step 1, the re-fit: FAILS on LIVE 1.9
Today = KD20's published table (docs/kd20/tables.md, column k20_CTL). I checked the instrument first: my runner reproduced KD20's
LIVE 1.9 rows bout for bout (16 of 16, same winner, method, round and activations) before those rows were deleted. As builds =
the same seeds with the four fighters' stats from their 33-point builds; thresholds off. 4,800 pair bouts + 2,400 Read bouts.

| gate | today | as builds | gap (points) | within 1.5 |
|---|---:|---:|---:|---|
| Round 3 reached 60-80% | 69.1 | 64.7 | -4.4 | no |
| KO+TKO+SUB 45-60% | 52.4 | 56.9 | +4.5 | no |
| Decision 38-52% | 47.5 | 43.0 | -4.5 | no |
| Draws <= 2% | 0.0 | 0.1 | +0.1 | yes |
| First-activator decisive share <= 53% | 52.2 | 52.7 | +0.5 | yes |
| Striker-first v grappler-first 47-53% | 48.5 | **FAIL 66.5** | +18.0 | no |
| No pairing side > 60% | 58.0 | **FAIL 74.5** (Boxer v Wrestler) | +16.5 | no |
| Fixed plan <= 60% | 46.0 | not run (stopped) | - | - |
| Read premium | 64.5 (14.5) | 57.8 (7.8) | -6.7 | no |
| LOOKAHEAD v GREEDY >= 65% | 76.1 | 73.5 | -2.6 | no |
| each fighter Boxer / Kickboxer / Wrestler / BJJ | 49.4 / 49.2 / 52.5 / 49.0 | 62.3 / 54.3 / 41.8 / 41.7 | | |

RESULT: refit LIVE 1.9 -> 2/9 measured gates within 1.5 points; 7/9 pass (strikers v grapplers and the worst pairing fail); Boxer beats all three.
TEST 2.1 re-fit: not run (stopped). Its "today" column is ready: docs/kd20/tables_s611_test21.md, k20_BRM-SND-FLS-BRE1.

Why: one stat point is worth a lot in this engine. The grapplers each lose 1 in their own art stat (Wrestler wrestling 5->4 and
defense 4->3; BJJ grappling 5->4) and the Boxer gains 1 speed; that alone moves striker v grappler 18 points. **The brief's rule
applies: split Grappling in two (Fable) before touching any gate** - a Wrestling bar and a Ground bar, so the Wrestler's 5 and the
BJJ man's 5 can each be bought. That is the next run (refit.mjs with six bars; all of section 1 is a table, a one-file change).

## 4. Step 2 trial: STOPS at 22 points (a build above 80%)
One-rep trial, 8 extreme builds (per art: the pure one, all points in its two bars; the tank, Cardio + Ring IQ) x 50 bouts against
a field of 16 (today's four at 22 = the nearest 22-point build to their stats + 3 builds an art drawn uniformly from the grid).
No bout looped (most activations 24). The pure Kickboxer (Power 9 / Speed 7) won above 80% every time:

| run | what changed | pure Kickboxer | others |
|---|---|---:|---|
| 1 | first field (dumps) + all thresholds | 84% | Kickboxer tank 78%, Wrestlers 14-28% |
| 2 | field drawn uniformly + all thresholds | 86% | Kickboxer tank 76%, Wrestlers 26-30% |
| 3 | thresholds off | 84% | Wrestlers 38-48%, BJJ 56-64% |
| 4 | half rounded down (a 5 needs a bar of 10) | 84% | Kickboxer tank 56% |
| 5 | budget 33 (today's level), thresholds off | 80% (not above: passes the stop rule) | Kickboxer tank 73%, the rest 37-70% |

Field against itself at 22 (16 x 16 x 4 bouts, thresholds off), by art: Kickboxing 65%, Boxing 56%, BJJ 44%, Wrestling 41%.
With the Art Rating rounded up instead: Kickboxing 67, Boxing 60, Wrestling 37, BJJ 30 - not the cause.

What the trial says about the design:
- **Power and Speed pay on every deck; Grappling pays only on grappling cards.** Every deck strikes, so the two striking bars are
  the must-haves (COMPARE section 6's "one must-have attribute" risk, here two). Kickboxing gets both from its art (+3 Power).
- **At 22 points most engine stats sit at 1-2, below the range the engine was tuned on (3-5)**: pmod is -1 at 1-2, defense
  1 + pmod -1 = 0. Low defense on both sides turns bouts into a damage race, and the Kickboxer has the biggest damage cards.
- **Cardio is dead below a bar of 9**: the v12 engine reads cardio only at 5 (recCardio5). Cardio buys nothing but its thresholds.
- Thresholds tip to the strikers: POW4 fires 4-5 times a bout and every Kickboxer owns it from the start (Power 5).

## 5. Not run (stopped by memory)
The build search (sampled: 412 builds at 33 = 100 an art drawn uniformly + 8 extremes + today's four, each v the field of 16, 64
bouts, then the top 40 to 384), the threshold swing (each alone v none, paired seeds), the picture docs/nwgrey1/field.png.
The lists, the runner (nwgrey1/run_nw.mjs field), the tables (nwgrey1/tables_nw.mjs search / swing) and the chart
(nwgrey1/chart_nw.mjs) are written and committed; the search lists are rebuilt by `node nwgrey1/search.mjs <dir> 33 100`.

## 6. Next step
Searching builds on this mapping would measure a broken layer, so I would not run it as is (and trees + signatures, COMPARE step 4,
wait until a search passes). In order:
1. **Six bars: split Grappling into Wrestling and Ground** (Fable's fallback), re-fit today's four on LIVE 1.9 and TEST 2.1 (two
   lanes, about 50 minutes on a free PC).
2. **Make the striking bars cost what they pay**: either the striking Art Rating replaces power as well as accuracy (Power and Speed
   become art stats like Grappling), or the bars start at 4 so a fresh fighter sits in the engine's 2-5 range. Probe both on the
   one-rep trial (1 minute a run) before any search.
3. Cardio must matter before it is a bar: read cardio below 5 (breath back or max breath by grade), or fold it into Ring IQ.
4. Then the search at 22 and 33 with the swing audit.

RESULT: check_nwgrey1 -> 37/37 passed
RESULT: refit LIVE 1.9 -> 2/9 gates within 1.5 points (FAIL: strikers v grapplers 66.5, Boxer v Wrestler 74.5)
RESULT: trial 22 -> STOP (pure Kickboxer 84-86%)
Rows kept: E:/FightCamp/wt_tmp/NWGREY1/rows (pairs + prem of nw_CTL_builds, 16 MB); partial grid rows deleted.

NWGREY1 DONE (partial: stopped by low memory; re-fit fails, split Grappling next)
