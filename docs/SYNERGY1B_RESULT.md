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

## The table (probe still running - this page is updated when it ends)

| arm | out / press / counter % | early % (move) | rounds | marks earned / spent | sure crits | decided by sure % | cuts | best fixed plan | verdict |
|---|---|---|---|---|---|---|---|---|---|
| off (n=420) | 49.3 / 54.3 / 46.4 | 36.4 (0) | 2.91 | 0 / 0 | 0 | 0 | 0 | jab,hook / block high 22.9% (n=48) | PASS |
| A (n=420) | 46.8 / 45.7 / 57.5 | 24 (-12.4) | 2.93 | 21.295 / 4.676 | 0.298 | 1.9 | 0 | jab,STYLE / slip 25% (n=48) | FAIL: style counter 57.5; early -12.4 |
| A@mkCap=2 (n=420) | 44.3 / 50 / 55.7 | 24 (-12.4) | 2.94 | 19.752 / 4.49 | 1.012 | 1.9 | 0 | - | FAIL: style out 44.3, counter 55.7; early -12.4; no grid yet |
| B (n=420) | 50.4 / 50.4 / 49.3 | 30 (-6.4) | 2.93 | 8.231 / 1.764 | 0 | 0 | 0 | jab,hook / trade jab 18.8% (n=48) | FAIL: early -6.4 |
| B@mkCap=2 (n=420) | 50 / 50.4 / 49.6 | 30 (-6.4) | 2.93 | 8.219 / 1.764 | 0.01 | 0 | 0 | - | FAIL: early -6.4; no grid yet |
| C (n=420) | 38.2 / 54.6 / 57.1 | 16.9 (-19.5) | 2.97 | 0 / 0 | 0 | 0 | 6.133 | jab,STYLE / slip 22.9% (n=48) | FAIL: style out 38.2, counter 57.1; early -19.5 |
| C@cdH=1 (n=420) | 42.1 / 55.7 / 52.1 | 18.6 (-17.8) | 2.97 | 0 / 0 | 0 | 0 | 5.807 | - | FAIL: style out 42.1, press 55.7; early -17.8; no grid yet |
| C@cdM=0,cdH=1 (n=420) | 51.1 / 50.4 / 48.6 | 30.7 (-5.7) | 2.93 | 0 / 0 | 0 | 0 | 0.376 | - | FAIL: early -5.7; no grid yet |
| AB (n=420) | 52.9 / 49.6 / 47.5 | 24.5 (-11.9) | 2.94 | 28.6 / 6.262 | 0.481 | 1.4 | 0 | - | FAIL: early -11.9; no grid yet |
| AC (n=420) | 41.1 / 49.6 / 59.3 | 14.5 (-21.9) | 2.96 | 24.405 / 4.676 | 0.355 | 1.2 | 5.983 | - | FAIL: style out 41.1, counter 59.3; early -21.9; no grid yet |
