# SYNERGY1B - the first synergy set as switches (S601, Arena, JavaScript only)

Task: ops/research/TASK_SYNERGY1B.md. Spec: docs/SYNERGY1_SHORTLIST.md "FIRST - one set, one resource (marks)".
Code: proto/twohands/core/fight4_synergy.mjs (called from fight4_rules.mjs; the house bot's price is in fight4_bots.mjs value()).
Test: proto/twohands/tools/synergy1b_test.mjs. Probe: proto/twohands/tools/synergy1b_probe.mjs (+ synergy1b_run.sh), output
docs/synergy1b/probe.json, docs/synergy1b/table.md and one file for each run (arm_*.json, grid_*.json). No .gd file touched; Godot not run.

## What each switch does (all three default 0 = today's rules, byte for byte)

- **syMarks - A THE OPENING.** A punch of his that LANDS puts marks on the other man: a Jab / Stiff Jab, a body punch, and one for
  each of these when it lands: he is hurt where it lands, he has no stamina, he is on the ropes, his guard is broken (`mk` 1 each,
  `mkCap` 3 at most). The marks are cashed in by a medium or heavy punch of the man's own combination: +`mkCash` 15 crit a mark, and
  with `mkCap` marks a SURE crit (crit = hit, over the 60 cap; one a round, `mkSure`). A plan may name its cash-in card
  (`plan.cash` = its index, -1 = keep the marks this lead); without that the first medium / heavy thrown with `mkAuto` 1+ marks
  cashes in (the house bots use that). A cash-in that is stopped (blocked, slipped, missed, short) loses every mark; an exchange in
  which he lands nothing and earns no mark takes `mkDecay` 1 off; each clean punch of the other man takes `mkClean` 1 off; the bell
  clears them. A sure crit is not a sure hit, and on a hurt head the chin still rolls (kdChin). While it is on, the six flat links
  cJab, cBody, cHurt, cGassed, cRopes, cBroken pay 0 - they are the mark sources now (no double pay).
- **syPay - B MAKE HIM PAY.** A slip or roll that makes the leader's punch miss, or a step back that makes a Close punch fall short,
  gives the DEFENDER `mkDef` 1 mark (`mkDefCap` 1 an exchange). A block earns nothing; a miss on the dice is not a clean defence.
  With cooldowns on, the matching card comes off rest at once (slip a straight: his cooling Cross / Body Cross; roll a hook: his
  hooks / uppercut), `defBack` 1 card an exchange, never two exchanges running. The flat counter crit cCounter pays 0 (the mark is
  its pay); the counter still punches and still takes the lead. B uses the same marks, cash-in and losses as A (B alone = only
  defence earns marks).
- **syClock - C THE JAB CLOCK.** Cooldowns ON as `cd` 1 with the measured row (light 0, medium 1, heavy 2 exchanges). A light punch
  that LANDS takes `jabClock` 1 off ONE of his resting cards (the one with the most rest left), once an exchange, never below 0.
  `force` 1: a resting card may be led anyway for `forceCost` 1 stamina and -`forceHit` 10 hit for each exchange it still had to
  rest (the house bots see those plans too and sometimes take them).
- **The house bot's price** (fight4_bots.mjs value(), only with a switch on): a mark is worth `syMkVal` 2; a card that will sit
  out costs `syCdVal` 0.5 x its expected damage for each exchange of rest. The test proves it is read (a dear price cuts the bot's
  medium / heavy punches far down). Every new number is a TUNE field with its comment (fight4_rules.mjs, SYNERGY1B block).

## What the screen must show (events only - every one is its own bout-log line, meta `sy`)

| event | meta | screen |
|---|---|---|
| mark gained | `sy: 'gain'`, k, n, mk (his total), why (the sources, or `defence`) | n red pips onto HIS body figure (from the glove for `defence`) |
| mark spent | `sy: 'spend'`, k, n, mk 0, id, sure, res | the pips fly into the card; a crosshair burst when `sure` |
| mark lost | `sy: 'lose'`, k, n, mk, why (stopped cash-in / landed nothing / his clean punch / the bell) | n pips fade |
| card back | `sy: 'back'`, k, ids | a rewind arrow on the card, it leaves the cooling pile |
| cooldown cut | `sy: 'cut'`, k, id, left | the resting card's number ticks down with an arrow |
| forced card | `sy: 'force'`, k, id, n | the card's cracked edge |
| (always) | the cash-in's crit part `the opening (n marks)` / `the opening: sure crit`, a forced card's hit part `forced off rest` | in the card's crit / hit breakdown |

## How it was measured

- **Population** (printed in every file): the three house men, Silk (out-fighter), Iron (pressure) and Ghost (counter-puncher), in
  the 6 ordered pairs of DIFFERENT men (each style both ways, both corners; the two men are never identical). Half the bouts are the
  house odds bot level 1 v level 1, half level 2 v level 2. 420 seeded bouts an arm (seed 1). Bot breadth N=20 as in PROGRESS5 (the
  bot's default N=60 is about 3x slower; 2 cores here).
- **Grid search for the best FIXED plan** against the house bot, for every arm: 6 lead combinations (Jab-Cross, Jab-Cross-Hook, Body
  Jab-Cross-Jab, Jab-Body Jab-Cross, Jab-Hook, Jab + the man's style punch) x 7 answers (Block high, Block low, Slip, Roll, Step back,
  Clinch, Trade a Jab), held all bout. The lead falls back to a shorter prefix or a step in when it is illegal. Each plan gets 12
  bouts (each style v the other two, both corners, both bot levels), then the top 3 get 36 more (48).
- **Bars**: an arm FAILS if a fixed plan wins over 60%, if early endings move more than 5 points from the off arm, or if a style
  leaves 45-55. A failing single arm got at most three smaller sizes of its own numbers, and nothing else was tuned. A resized arm
  that already fails a population bar did not get a grid (it cannot pass). A size that passes was checked again on a second seed
  (seed 2, a fresh off arm beside it).
- One-rep trial first (`probe=trial`: 20 bouts of the all-on arm, one bout log read by eye). It found two wording issues, fixed
  before the runs: the cash-in loss now says "missed", and the bell's mark loss is written before round 2 starts. The per-run files
  are in docs/synergy1b/: arm_*.json, grid_*.json, probe.json (everything), table.md and runner.log.

## The table (seed 1, n=420 an arm; 48 bouts for the best fixed plan)

| arm | out / press / counter % | early % (move) | rounds | marks earned / spent | sure crits | decided by sure % | cuts | best fixed plan | verdict |
|---|---|---|---|---|---|---|---|---|---|
| off (n=420) | 49.3 / 54.3 / 46.4 | 36.4 (0) | 2.91 | 0 / 0 | 0 | 0 | 0 | jab,hook / block high 22.9% (n=48) | PASS |
| A (n=420) | 46.8 / 45.7 / 57.5 | 24 (-12.4) | 2.93 | 21.295 / 4.676 | 0.298 | 1.9 | 0 | jab,STYLE / slip 25% (n=48) | FAIL: style counter 57.5; early -12.4 |
| A@mkCap=2 (n=420) | 44.3 / 50 / 55.7 | 24 (-12.4) | 2.94 | 19.752 / 4.49 | 1.012 | 1.9 | 0 | - | FAIL: style out 44.3, counter 55.7; early -12.4; grid not run (a population bar already fails) |
| A@mkCap=2,mkDecay=0 (n=420) | 44.3 / 51.1 / 54.6 | 26.9 (-9.5) | 2.93 | 19.176 / 4.645 | 1.033 | 1.4 | 0 | - | FAIL: style out 44.3; early -9.5; grid not run (a population bar already fails) |
| A@mkCap=2,mkDecay=0,mkClean=0 (n=420) | 44.5 / 50.5 / 55 | 28.3 (-8.1) | 2.9 | 17.712 / 5.324 | 1.345 | 3.6 | 0 | - | FAIL: style out 44.5; early -8.1; grid not run (a population bar already fails) |
| B (n=420) | 50.4 / 50.4 / 49.3 | 30 (-6.4) | 2.93 | 8.231 / 1.764 | 0 | 0 | 0 | jab,hook / trade jab 18.8% (n=48) | FAIL: early -6.4 |
| B@mkCap=2 (n=420) | 50 / 50.4 / 49.6 | 30 (-6.4) | 2.93 | 8.219 / 1.764 | 0.01 | 0 | 0 | - | FAIL: early -6.4; grid not run (a population bar already fails) |
| B@mkCap=2,mkDecay=0 (n=420) | 53.8 / 45.4 / 50.9 | 32.1 (-4.3) | 2.93 | 8.217 / 1.902 | 0.06 | 0 | 0 | jab,hook / trade jab 22.9% (n=48) | PASS |
| B@mkCap=2,mkDecay=0,mkClean=0 (n=420) | 51.8 / 45.7 / 52.5 | 34.5 (-1.9) | 2.93 | 8.012 / 2.205 | 0.24 | 0.5 | 0 | jab,STYLE / block high 22.9% (n=48) | PASS |
| C (n=420) | 38.2 / 54.6 / 57.1 | 16.9 (-19.5) | 2.97 | 0 / 0 | 0 | 0 | 6.133 | jab,STYLE / slip 22.9% (n=48) | FAIL: style out 38.2, counter 57.1; early -19.5 |
| C@cdH=1 (n=420) | 42.1 / 55.7 / 52.1 | 18.6 (-17.8) | 2.97 | 0 / 0 | 0 | 0 | 5.807 | - | FAIL: style out 42.1, press 55.7; early -17.8; grid not run (a population bar already fails) |
| C@cdM=0,cdH=1 (n=420) | 51.1 / 50.4 / 48.6 | 30.7 (-5.7) | 2.93 | 0 / 0 | 0 | 0 | 0.376 | - | FAIL: early -5.7; grid not run (a population bar already fails) |
| C@cdM=0,cdH=1,forceHit=5 (n=420) | 51.4 / 50 / 48.6 | 30.7 (-5.7) | 2.93 | 0 / 0 | 0 | 0 | 0.379 | - | FAIL: early -5.7; grid not run (a population bar already fails) |
| AB (n=420) | 52.9 / 49.6 / 47.5 | 24.5 (-11.9) | 2.94 | 28.6 / 6.262 | 0.481 | 1.4 | 0 | jab,hook / block high 27.1% (n=48) | FAIL: early -11.9 |
| AC (n=420) | 41.1 / 49.6 / 59.3 | 14.5 (-21.9) | 2.96 | 24.405 / 4.676 | 0.355 | 1.2 | 5.983 | jab,STYLE / slip 37.5% (n=48) | FAIL: style out 41.1, counter 59.3; early -21.9 |
| BC (n=420) | 43.6 / 55.4 / 51.1 | 22.4 (-14) | 2.94 | 8.19 / 1.636 | 0 | 0 | 5.919 | jab,cross,hook / slip 14.6% (n=48) | FAIL: style out 43.6, press 55.4; early -14 |
| ABC (n=420) | 45.7 / 54.6 / 49.6 | 16.9 (-19.5) | 2.97 | 32.464 / 6.371 | 0.629 | 1 | 5.724 | jab,hook / trade jab 16.7% (n=48) | FAIL: early -19.5 |
| confirm: B@mkCap=2,mkDecay=0,mkClean=0 seed 2 (n=420) | 51.1 / 51.1 / 47.9 | 31.9 (-3.8 v off of the same seed) | | | | | | | PASS (population bars) |
| confirm: B@mkCap=2,mkDecay=0 seed 2 (n=420) | 47 / 47.7 / 55.4 | 31.7 (-4 v off of the same seed) | | | | | | | FAIL |
| confirm: off seed 2 (n=420) | 41.1 / 61.4 / 47.5 | 35.7 (0 v off of the same seed) | | | | | | | baseline |
| pooled seeds 1+2: B@mkCap=2,mkDecay=0,mkClean=0 (n=840) | 51.5 / 48.4 / 50.2 | 33.2 (-2.8 v pooled off) | | | | | | | PASS (population bars) |
| pooled seeds 1+2: B@mkCap=2,mkDecay=0 (n=840) | 50.4 / 46.5 / 53.1 | 31.9 (-4.1 v pooled off) | | | | | | | PASS (population bars) |
| pooled seeds 1+2: off (n=840) | 45.2 / 57.9 / 47 | 36 (0 v pooled off) | | | | | | | baseline |

### Per bout, what each switch does in play

| arm | marks from attack / defence | cash-ins (stopped) | marks lost | sure crits that knock down | knockdowns | cards back | forced cards | early L1 / L2 % |
|---|---|---|---|---|---|---|---|---|
| off | 0 / 0 | 0 (0) | 0 | 0 | 0.638 | 0 | 0 | 36.7 / 36.2 |
| A | 21.295 / 0 | 3.298 (4.707) | 15.438 | 0.04 | 0.524 | 0 | 0 | 24.3 / 23.8 |
| A@mkCap=2 | 19.752 / 0 | 3.376 (4.795) | 14.424 | 0.095 | 0.557 | 0 | 0 | 27.6 / 20.5 |
| A@mkCap=2,mkDecay=0 | 19.176 / 0 | 3.476 (5.124) | 13.276 | 0.095 | 0.581 | 0 | 0 | 28.1 / 25.7 |
| A@mkCap=2,mkDecay=0,mkClean=0 | 17.712 / 0 | 3.814 (5.793) | 10.552 | 0.1 | 0.55 | 0 | 0 | 31.4 / 25.2 |
| B | 0 / 8.231 | 1.757 (3.069) | 6.369 | 0 | 0.717 | 0 | 0 | 28.1 / 31.9 |
| B@mkCap=2 | 0 / 8.219 | 1.755 (3.071) | 6.352 | 0 | 0.724 | 0 | 0 | 28.1 / 31.9 |
| B@mkCap=2,mkDecay=0 | 0 / 8.217 | 1.843 (3.248) | 6.067 | 0.005 | 0.698 | 0 | 0 | 30.5 / 33.8 |
| B@mkCap=2,mkDecay=0,mkClean=0 | 0 / 8.012 | 1.964 (3.65) | 5.293 | 0.017 | 0.683 | 0 | 0 | 35.7 / 33.3 |
| C | 0 / 0 | 0 (0) | 0 | 0 | 0.329 | 0 | 2.462 | 15.2 / 18.6 |
| C@cdH=1 | 0 / 0 | 0 (0) | 0 | 0 | 0.355 | 0 | 2.4 | 15.7 / 21.4 |
| C@cdM=0,cdH=1 | 0 / 0 | 0 (0) | 0 | 0 | 0.583 | 0 | 0.083 | 28.1 / 33.3 |
| C@cdM=0,cdH=1,forceHit=5 | 0 / 0 | 0 (0) | 0 | 0 | 0.583 | 0 | 0.09 | 28.1 / 33.3 |
| AB | 20.412 / 8.188 | 4.202 (6.588) | 21.002 | 0.052 | 0.46 | 0 | 0 | 22.9 / 26.2 |
| AC | 24.405 / 0 | 3.183 (5.405) | 18.748 | 0.029 | 0.221 | 0 | 2.129 | 15.2 / 13.8 |
| BC | 0 / 8.19 | 1.626 (2.857) | 6.41 | 0 | 0.331 | 1.105 | 2.448 | 22.9 / 21.9 |
| ABC | 24.095 / 8.369 | 3.867 (6.645) | 24.855 | 0.031 | 0.245 | 1.019 | 1.969 | 18.1 / 15.7 |

## Which arms pass

- **Off passes on seed 1, but today's rules are not inside the style band either.** On seed 2 the off arm has Iron at 61.4, and
  pooled over n=840 it is 45.2 / 57.9 / 47.0. One seed of 420 bouts moves a style share by about +-3 points (95%: +-6), so the 45-55
  bar is about as wide as the noise. That is why every pass below was checked on a second seed.
- **No fixed plan comes near 60% in any arm.** The best is 37.5% (AC: Jab + style punch / Slip), and every other arm's best is 14.6-27.1%.
  The grid bar never decides a verdict here: the population bars do.
- **Every switch makes early endings RARER, not more common.** PROGRESS5 warned that an edge ends fights 10-16 points more often.
  These switches remove flat crit (A: six +10 links; B: the +15 counter crit), and C rests the heavy punches, so knockdowns fall
  (0.64 a bout off; 0.52 A, 0.33 C, 0.25 ABC). A's marks are mostly LOST before they are spent (21 earned, 4.7 spent, 15.4 lost a
  bout), so the marks pay back far less crit than the flat links did.
- **A (syMarks) fails at all four sizes.** Early stays 8-12 points under off, and the out-fighter falls to 44-47 (not traced
  bout by bout; a likely cause is that his flat +10s at full reach and behind the jab were his edge, and a mark only pays at a cash-in). Sizes tried: as specced (counter 57.5;
  early -12.4), mkCap 2 (out 44.3; -12.4), mkCap 2 + mkDecay 0 (out 44.3; -9.5), mkCap 2 + mkDecay 0 + mkClean 0 (out 44.5; -8.1).
- **B (syPay) fails as specced only on early (-6.4), and passes at its third size.** Sizes tried: mkCap 2 (-6.4); mkCap 2 + mkDecay 0
  (passes seed 1, misses on seed 2 with counter 55.4, passes pooled: 50.4 / 46.5 / 53.1, early -4.1); **mkCap 2 + mkDecay 0 + mkClean 0
  passes every bar on both seeds**: seed 1 51.8 / 45.7 / 52.5, early -1.9, best fixed plan 22.9%; seed 2 51.1 / 51.1 / 47.9, early
  -3.8; pooled n=840 51.5 / 48.4 / 50.2, early -2.8. Slips stay a fair answer: no fixed "always slip" plan does better than 25%.
- **C (syClock) fails at all four sizes.** As specced (light 0 / medium 1 / heavy 2) the out-fighter falls to 38.2 and early drops
  19.5 points. His Check Hook and Body Cross rest (6 cuts a bout do not make up for it). The out-fighter COOLDOWN1 measured
  had cdStyle on; here it is off. cdH 1: out 42.1, early -17.8. cdM 0 + cdH 1: 51.1 / 50.4 / 48.6 but early -5.7, with only 0.4 cuts
  a bout (the clock has almost nothing to cut). Adding forceHit 5: no change (-5.7).
- **Every pair and all three fail** at their first sizes (AB early -11.9; AC out 41.1, counter 59.3, early -21.9; BC out 43.6, press
  55.4, early -14.0; ABC early -19.5). They were not resized: each holds A or C, and neither passes at any size alone.

## What I would switch on

**syPay at mkCap 2, mkDecay 0, mkClean 0** (with syMarks and syClock left at 0). In that mode the defender's clean slip, roll or step
back earns a mark that keeps until he cashes it, it is stopped, or the bell goes, and the counter loses its flat +15. It passed every
bar on two seeds. Its numbers stay sizes of B's own fields: mkDef 1, mkDefCap 1, mkCash 15 a mark, at most 2 marks, so one sure crit
needs two clean defences. It is the man without the lead's way back, as the shortlist asked.

To switch it on, set `syPay: 1, mkCap: 2, mkDecay: 0, mkClean: 0` in TUNE (the defaults stay 0 in this PR, as the task asks). Note
that mkCap / mkDecay / mkClean are shared with syMarks, so A must be re-measured at these sizes if it is ever tried again.

I would not switch on syMarks or syClock as built. Both cut early endings far below today. A next try would need a rule change,
not a size, for example: A's marks not decaying while he holds the lead, and C with cdStyle on. Each would be a new task.

## Test and existing tests

- `node proto/twohands/tools/synergy1b_test.mjs`: **SYNERGY1B_TEST PASS n=329**. It covers:
  - zero-diff with all switches 0: 228 seeded bouts (216 random-bot over all 9 ordered pairs of the three styles + 12 house odds-bot
    bouts, both levels) byte-identical to fingerprints of the whole log, the result and the stats, taken on main 8c34d32d before
    any synergy code (`synergy1b_zero.json`, written by `synergy1b_zero.mjs write=1`);
  - marks never above the cap;
  - a sure crit spends the marks, one a round, it is not a sure hit, and the chin still rolls;
  - each of the six mark sources pays no +10 with A on and still pays with it off;
  - B pays only the defender, only on a clean miss, never on a block, a failed slip or a dice miss, at most one an exchange;
  - C cuts once an exchange, only on a landed light punch, and never below 0; force is priced in hit and stamina;
  - the bot's price is read (value() moves by exactly the price, and a dear price cuts its medium / heavy punches);
  - same seed = same bout for every arm (random bots and house bots);
  - every mark, cut and card back is its own log line and matches the stats.
- Existing node checks after the change: fight4_check ok=157 bad=0, fight4_kick_check ok=55 bad=0, kick2_check ok=39 bad=0,
  fight4_kickui_check ok=12 bad=0, f4_server_test ok (20 bouts, 20 replays).
- Three existing checks fail, **identically on main 8c34d32d** (checked on a clean `git archive` of main), so this PR does not cause
  them. None was changed:
  - plan4_check `bad=2` ("r2 card: it runs on into the next round", "stuck in phase over");
  - holo_check `failures=80` (img/holo/*.webp are not in the lite mirror);
  - narrate_check crashes on the missing tests/fixtures/fight4/narrate.json.

RESULT: SYNERGY1B_TEST PASS n=329 (zero-diff 228 of 228 seeded bouts byte-identical with the switches off; all switches default 0)
RESULT: probe 8 arms x 420 bouts + 9 smaller sizes (+3 seed-2 checks); off PASS; A, B, C, AB, AC, BC, ABC FAIL at their first sizes (every switch cuts early endings 6-22 points; no fixed plan over 37.5%)
RESULT: passing size: syPay with mkCap 2, mkDecay 0, mkClean 0 (seed 1: 51.8/45.7/52.5, early -1.9, best fixed plan 22.9%; seed 2: 51.1/51.1/47.9, early -3.8); A and C fail at all three smaller sizes
RESULT: switch on syPay at that size; leave syMarks and syClock off
