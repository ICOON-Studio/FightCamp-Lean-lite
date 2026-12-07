# SIGNATURE1 result: one signature meter per style, shown on screen (Puncher's Chance fight, v14 -> v15s candidate) (S606)

Worker: SIGNATURE1 console worker, branch `signature1` (worktree E:/FightCamp/wt/signature1), 7 Dec 2026. Engine: v14 (rules_v14.json + content_v14.json,
the four fighters, MMACORE4 / READCARD1's bots, seeds ALL3_SPEC and instrument) + flag-gated hooks in proto/mmaduel/engine/v12/ that are off unless
the rules carry sigStyle + the new proto/mmaduel/engine/v15s/. **v14 did not move by one log line**: run14 trial --final (four pairs, 842 lines)
matches the log cut on clean main before any edit (docs/signature1/v14_golden_trial.txt), 12 whole bouts with the meter code loaded and every
switch off log exactly what loadV14 logs, and the V14 arm re-measured here gives READCARD1's numbers on the same seeds (50.7 / 50.6 / 52.5 / 46.2).

RESULT: check_signature.mjs -> SIGNATURE1 CHECK: 12/12
RESULT: all four on -> gates 8/10, fighters 47.0-53.9, meter value 3.7-10.6 points (each style v himself with it off, raw; 5.3-8.9 paired against the meters-off control on the same seeds)

## The verdict for the owner

**Yes, three of the four styles now feel different, and the fourth only half does.** With all four meters on, the four fighters stay level
(47 to 54 out of 100) and strikers v grapplers is 49 to 51. The price: bouts end early a little more often (60.1 in 100, the limit is 60; v14: 57).
Seeing his whole hand is also worth a little less (63 to 37, the bar is 65; v14: 69), because the meters now decide part of the fight.

- **Pressure Boxer - Combo chain: yes.** Every punch that lands adds a link, and each link makes his next punch hit 1 harder. You break the chain
  by making him miss or by stopping a punch clean. With it on he beats himself without it 58 to 42. It pays in 72 of 100 of his bouts.
- **Range Kickboxer - Chop: yes.** Every kick that lands chops you. From 2 Chop, every step and every slip costs you 1 more breath, and you get
  1 breath less back each turn. You have to choose between closing in and keeping your breath. With it on he beats himself 61 to 39. It pays in 42 of 100 bouts.
- **Chain Wrestler - Control: only half.** Each turn he ends on top, or with you on the cage, adds 1 Control. Your escapes cost more. From 2
  Control you lose breath under him, and the referee waits one turn longer before he stands you up. It pays in 91 of 100 of his bouts, but it is
  worth the least: 54 to 46 against himself without it (5.3 points on the same seeds; the bar asks 55). It also makes him the strongest of the four:
  he beats all three, by 54 to 56. A Ride strong enough to clear the bar (draining you inside your own guard too) made him beat the BJJ fighter 67 to 33.
  I tried seven shapes and none got both. My call: keep it and give it one more pass after the deck-building work.
- **BJJ Technician - Submission threat: yes.** Every pass, sweep, back take, guard pull or submission try adds 1 threat. The threat stays
  between rounds. At 3, his next submission counts double, and Basic Cover cannot stop it. A sweep or a stand-up against him takes 1 off. With it on
  he beats himself 57 to 43. It pays in 46 of 100 bouts.

"Max the meter, ignore the rest" never works: the best such plan wins 32 of 100 against the thinking player (Wrestler; Boxer 23, BJJ 26, Kickboxer 1).

## The final ruleset (rules_v15s.json + content_v15s.json, loadV15s)

`rules_v15s.json` = rules_v14.json + the SIGNATURE1 keys, arm ALL4+T+CHOPK+S1 (87 keys; every key described once in its keys block;
v15s/write_rules15.mjs writes it). `content_v15s.json` = content_v14.json, every card and deck unchanged (deck set "v15s" = v14), plus for each
fighter `signature` (kind, name, the meter text for the page) and `traits` (an edge and a gap). `loadV15s()` (v15s/content15.mjs) works the way
loadV14 does and sets rules.sigStyle (fighter -> meter) from the content, so the switch keys alone turn meters on and off. MMAPORT and the page read
these names. Every meter change is logged `METER {p, kind, v}` and every effect it has `METER_PAY {p, kind, what, n}`, so the page can draw the meter.

| key | v14 | final | what it does |
|---|---|---|---|
| sigCombo / sigChop / sigControl / sigThreat | (absent = off) | 1 / 1 / 1 / 1 | each meter on |
| comboMax / comboDmg / comboCarry | - | 3 / 1 / 1 | the chain holds 3; +1 damage a link on a landed punch; it carries into his next turn (a miss, a FULL stop or the bell breaks it) |
| comboRhythm | - | 0 | a full chain = +1 point next turn (Fable's Rhythm, tested as the second boxer arm, not kept) |
| chopMax / chopAt / chopFrom | - | 3 / 2 / 1 | Chop holds 3; the tax starts at 2; any landed kick builds it (0 = leg kicks only) |
| chopCost / chopRec / chopHis / chopKick | - | 1 / 1 / 0 / 0 | from 2: his steps and slips +1 breath, he recovers 1 less a turn; his own kicks +0; your leg kicks -0 (Arena's, tested, not kept) |
| chopStack / chopBreak | - | 0 / 0 | with LIMPING a retreat pays max(limp, Chop), never both; Chop stays through the bell |
| ctlMax / ctlStep / ctlCostMax / ctlClear / ctlBreak | - | 3 / 1 / 2 / 2 / 1 | Control holds 3; +1 breath a level on his escapes / stand-ups (pivots, retreats off the cage), 2 at most; an escape takes 2 off; the bell takes 1 |
| ctlDrain / ctlDrainAt | - | 1 / 2 | from Control 2 he loses 1 breath at the start of his turn while under (Fable's Ride) |
| ctlStall / ctlStallAt | - | 1 / 2 | from Control 2 the referee waits one more stalled turn before the stand-up |
| ctlGuard | - | 0 | N: inside his own guard he counts as under only from Control N (tested, not kept) |
| thrMax / thrDouble / thrNoCover / thrPull | - | 3 / 2 / 1 / 1 | at 3 his next submission gains double progress and Basic Cover cannot answer it; a guard pull and a submission try also build it |
| sigW | - | 1 | the bots' value of a held meter (their evaluation; 0 = they ignore it) |
| sigMask | - | (test only) | the mirror test: one seat's meter off |

The traits (content_v15s.json, fighters[id].traits) and the meter text (fighters[id].signature.text), for the page:

| fighter | meter | edge | gap |
|---|---|---|---|
| Pressure Boxer | Combo chain | Fast, accurate hands: his punches land more often. | Lost on the ground: the worst grappler of the four. |
| Range Kickboxer | Chop | Long range: kicks you from where your hands cannot reach. | Easy to take down: weak wrestling. |
| Chain Wrestler | Control | Takes you down and keeps you there. | Plain hands: slow and not very accurate. |
| BJJ Technician | Submission threat | Dangerous from his back: sweeps and submissions from the guard. | Plain striking: little power in his hands. |

## Numbers the designers froze that I changed

1. **The chain carries into his next turn** (the designers: "in a turn"). With 3 points a turn, he lands 3 punches at most, so a turn-only chain
   pays its first link and rarely the second: it was worth 4.8 points (mirror n=200). Carried, it is worth 8 to 11. Fable's Rhythm (a full chain = an extra point next turn) was worth 5.6 and was not kept.
   The extra point is a point, not a 5th place on the strip: the strip has 4 places, and a 5th would have no ? on the board.
2. **Any landed kick builds Chop** (the designers: leg kicks). Each deck has only 2 low kicks. Built from leg kicks alone, Chop reached its line in 2 to 36 bouts in 100.
   The step tax alone (Dola, Fable) was worth -3 to +4 points. So I added "he gets 1 breath less back each turn" (heavy legs), and the line is 2, not 3.
   Arena's cheaper leg kicks and taxing his own kicks were both tested (arms J, I, L) and not kept: they added little and made the text longer.
3. **Control: the Ride drain starts at 2, and a new rule: from 2 the referee waits one turn longer.** The escape tax alone was worth 0 to 2 points.
   A drain from Control 1 (Fable's Ride) cleared the bar (55-58) but made the Wrestler beat the BJJ fighter 67 to 71.
4. **Threat: a guard pull and a submission try also build it; the cap is 3.** With only a pass, a sweep, the back take or a failed submission, it paid in 6 bouts in 100.
   Cap 2 was worth more (57) but pushed early finishes to 62-65.

## Each meter alone (the other three off) v v14 - screening size, same seeds (docs/signature1/alone.md)

| arm | Read premium >= 8 | oracle >= 65 | fixed plan <= 60 | each fighter 45-55 | strikers v grapplers | finishes 45-60 | release gates | his meter on v off (mirror n=400) | pays in his bouts |
|---|---|---|---|---|---|---|---:|---:|---:|
| V14 | ok 10.1 | ok 68.9 | ok 40.0 | ok 50.7 / 50.6 / 52.5 / 46.2 | ok 51.3 | ok 56.3 | 9/10 | (all off) | - |
| Combo alone | ok 10.4 | ok 67.1 | ok 46.7 | X 59.3 / 47.7 / 48.9 / 44.1 | X 57.0 | ok 58.2 | 7/10 | ok 60.8 | 76.0 |
| Chop alone | ok 8.8 | ok 67.4 | ok 41.7 | X 48.3 / 56.3 / 50.7 / 44.7 | X 54.6 | ok 55.3 | 8/10 | ok 59.9 | 46.9 |
| Control alone | ok 10.0 | ok 66.6 | ok 40.0 | X 48.3 / 47.7 / 59.5 / 44.5 | X 46.0 | ok 55.7 | 7/10 | X 53.8 | 93.3 |
| Threat alone | ok 11.7 | ok 67.2 | ok 38.3 | ok 49.3 / 48.4 / 49.7 / 52.7 | ok 47.7 | X 61.8 | 8/10 | X 54.9 | 54.1 |

Each meter alone lifts its own fighter by 6 to 9 points, as it should. Only the four together are level. The mirror numbers here are n=400 (about 2.5 points of noise);
at n=1000 on the final, Threat reads 57.0 and Control 53.7.

## All four on (FINAL15) v v14 - the full instrument

Final: pairs 16 x n=500 (8,000), seven Read / skill rows 16 x n=50, the policies (7) 16 x n=50, the mirror 4 x n=1000 + the meters-off mirror on the
same seeds 4 x n=1000, the whole fixed grid (92 plans: v12's 87 + the two farm plans + three "max the meter" plans) n=50 a deck, the 21 picked plans
re-run on fresh seeds n=300 a deck. v14 column = READCARD1's published final (docs/readcard1/tables.md, same seeds and bots, n as theirs).
Rows: E:/FightCamp/wt_tmp/SIGNATURE1 (outside the repo). Full tables: docs/signature1/tables.md.

| gate | v14 (FINAL14) | FINAL15 |
|---|---|---|
| Round 3 reached 60-80% | PASS 67.4 | PASS 62.4 |
| KO+TKO+SUB 45-60% | PASS 57.2 | FAIL 60.1 |
| Decision 38-52% | PASS 42.6 | PASS 39.8 |
| Draws <= 2% | PASS 0.2 | PASS 0.1 |
| First-activator decisive share <= 53% | FAIL 53.8 | FAIL 53.8 |
| Striker-first v grappler-first 47-53% | PASS 52.0 | PASS 49.1 |
| No pairing side > 60% | PASS Wrestler v BJJ 56.1 | PASS Wrestler v Boxer 56.2 |
| Fixed plan <= 60% (best plan, worst deck) | PASS 39.1 | PASS 39.5 (Boxer BODY/FIRST/rec4/READ) |
| Read premium >= 5 | PASS 10.1 | PASS 8.7 |
| LOOKAHEAD v GREEDY >= 65% | PASS 76.6 | PASS 71.9 |
| Each fighter 45-55% | PASS 50.1 / 51.8 / 52.0 / 46.0 | PASS 50.5 / 48.6 / 53.9 / 47.0 |
| No fighter beats all three | FAIL Kickboxer | FAIL Wrestler (54.4 / 54.9 / 56.2) |
| oracle v NOREAD >= 65 | PASS 68.9 | FAIL 63.1 |
| Read premium >= 8 | PASS 10.1 | PASS 8.7 |
| release gates passed | 9/10 | 8/10 |
| READCARD1 bar passed | 7/7 | 5/7 |

Fighters (row v column): Boxer [v Kickboxer 55.8, v Wrestler 43.8, v BJJ 52.5]; Kickboxer [v Boxer 44.2, v Wrestler 45.6, v BJJ 54.7];
Wrestler [v Boxer 56.2, v Kickboxer 54.4, v BJJ 54.9]; BJJ [v Boxer 47.5, v Kickboxer 45.3, v Wrestler 45.1].

**The SIGNATURE1 bar (each meter matters):**

| fighter | meter | his meter on v himself off (n=1000) | same seeds, meters off | value paired | value raw (on - 50) | bar 55 | pays in his bouts (pairs) | reaches the cap |
|---|---|---:|---:|---:|---:|---|---:|---:|
| Boxer | Combo chain | 58.3 | 49.4 | 8.9 | 8.3 | ok | 71.6 | 17.4 |
| Kickboxer | Chop | 60.6 | 52.7 | 7.9 | 10.6 | ok | 42.4 | 19.6 |
| Wrestler | Control | 53.7 | 48.4 | 5.3 | 3.7 | X | 91.4 | 54.3 |
| BJJ | Submission threat | 57.0 | 49.8 | 7.2 | 7.0 | ok | 45.9 | 67.4 |

Pays a bout (the thinking bot, four-fighter pairs): Combo added damage 1.25 times; Chop 2.0 breath taken at his turn start, 0.4 steps and 0.04 slips taxed;
Control 2.9 escapes taxed, 2.7 drains, 0.56 stand-ups the referee held back; Threat 0.35 doubled submissions, 0.14 tries at full threat that failed.
**Chop + LIMPING both on one retreat:** 0.1 times in 100 bouts. They are capped (the retreat pays 1, not 2; check S6).

## The policies (each v the thinking bot, seats swapped)

| policy | score | his meter paid in |
|---|---:|---:|
| LOOKAHEAD (thinking) | 48.6 | 61.6 |
| METER/FIRST/rec4/READ ("max the meter, ignore the rest") | 21.9 | 46.3 |
| REACTIVE | 26.7 | 46.6 |
| GREEDY | 23.5 | 47.4 |
| HEAD/NEVER/rec4 | 11.4 | 34.0 |
| FARM/FIRST/READ (Study Him, never attack) | 3.5 | 2.1 |
| PASSIVE/FIRST/rec4/READ (answer only) | 1.1 | 2.0 |

Fixed plans re-run on fresh seeds (n=300 a deck): the best is BODY/FIRST/rec4/READ Boxer 39.5; the best meter plan METER/FIRST/rec4/READ
Wrestler 31.7 (Boxer 22.7, BJJ 25.5, Kickboxer 1.0). The meter plans sit below the thinking bot on every deck.

## How the final was reached (docs/signature1/screening.md has every arm)

1. Calibration with the designers' numbers (chain in a turn; Chop from leg kicks at 2; Control +1 breath a level on escapes; threat cap 3 from a pass,
   a sweep, the back take or a failed submission): Combo was worth 4.8 points in the mirror, Chop -1, Control -0.5, Threat -3.7. Chop reached its line in
   2.2 bouts in 100, and Threat paid in 5.9. Only Combo did anything.
2. Mirror screening of variants (mA-mL, n=300-400; one config tests all four at once, because each style's mirror depends only on its own keys).
   The chain must carry (worth 13); Control needs the Ride drain (worth 7); Threat needs more builders and cap 2 (worth 7-15); Chop needs a second tax.
   Taxing his steps alone, even at 2 breath, was worth -2 to +3; adding "he gets 1 breath less back" made it worth 9-11 (taxing his own kicks instead: 7).
3. Each meter alone at the tuned numbers (COMBO+T ... THREAT+T, full screening): each lifts its fighter 7-10 points; the four together (ALL4+T)
   are level (47-54), but early finishes 62.1 and Chop pays in only 36.5 of 100.
4. Seven rounds on ALL4 (A1-G2, 4 arms each): Chop built by any kick at line 2 (CHOPK) fixes Chop (pays 42). Threat cap 3 brings finishes to 59.5-60.5,
   with Threat worth about 5-7. The Control drain from 1 crushes the BJJ fighter (Wrestler v BJJ 67-71). From 2, or not inside his guard (ctlGuard),
   it is fair but worth only 0-2. The referee waiting one turn longer (ctlStall, new) brings Control back to 3.7-5.3 without hurting the BJJ fighter.
   Chain cap 2 changed nothing. F4 = the final.

## Feedback loops (the brief's caps, as measured)

- Combo chain: landed punches -> more damage -> more punches land. Cap 3, broken by a miss, a FULL stop or the bell. It reaches the cap in 17 of 100 Boxer bouts.
- Chop: kicks -> his steps and breath cost more -> he stays in kick range. Cap 3; Chop + LIMPING capped at +1 a retreat (they met 0.1 times in 100 bouts).
- Control: on top -> Control -> escapes cost more, the ride drains -> he stays under. Cap 3, an escape clears 2, the bell 1. The referee still stands
  them up one turn later. Control reaches 3 in 54 of 100 Wrestler bouts, and the Wrestler is the strongest fighter (53.9): the loop is the one to watch.
- Threat: ground steps -> threat -> a doubled submission. Cap 3, spent by the attempt, a sweep / stand-up -1. It reaches 3 in 67 of 100 BJJ bouts and
  pays a doubled submission 0.35 times a bout.
- One-rep trials read in full before any counted row: docs/signature1/trial_ALL4_first.txt (the designers' first numbers: Combo broke on a slip as written, Control paid on a stand-up
  and cleared 2, Chop and Threat built) and docs/signature1/trial_FINAL15.txt (one bout per style on the final: a 3-link chain paying 1+2 damage, a
  doubled triangle finishing a fight, Control's drain and escape tax, Chop on the Kickboxer).

## Checks

- `node proto/mmaduel/engine/check_signature.mjs` -> SIGNATURE1 CHECK: 12/12 (docs/signature1/check_signature.txt). S0 the switches are off by default.
  S1 v14 is unchanged by one log line (842 lines, cut on clean main). S2 12 bouts with the meter code loaded and every switch off are identical to v14.
  S3-S8 test each meter's rule on hand-built states: the build, the payoff, the breaks, the caps, Chop + LIMPING, the referee and the guard rule.
  S9 checks 24 whole bouts: every value stays in its cap and every change is logged. S10: a meter is worth something to the bot only when it is on.
  S11: rules_v15s.json and content_v15s.json load, every key is described, and the content equals its build.
- Unchanged: check_v12 33/33, check_web 4357/4357 (also 4357 on the untouched HEAD files). check_v13 16/17 and check_v14 12/13: L12 and K9 read the row files of the
  MMACORE4 / READCARD1 final runs, and someone deleted those folders from E:/FightCamp/wt_tmp during this session. The untouched HEAD v12 files give the same
  16/17 and 12/13 today (docs/signature1/regress_check.txt). L13 passes once trial_v12_now.txt is regenerated, as its message says. Both were 17/17 and 13/13
  earlier in the session with the hooks in.

## Files

- `proto/mmaduel/engine/v12/` (hooks, each one line or a call; nothing runs unless rules.sigStyle): resolve.mjs (sigPaid, sigOpts, sigReacted, sigDmg,
  sigStrike, sigControl, sigSubGain, sigSubSpent), odds.mjs (sigCost in staCost), turn.mjs (sigStart, sigEnd, sigBreak, sigAp in checkPlan,
  sigStall in the referee stand-up), sim.mjs (sigAp in enumeratePlans, sigValue in the bots' evaluation). GUARDPOOL1 edits the same files. Every hook is
  marked SIGNATURE1 and calls into v15s/sig.mjs, so a merge only has to keep these lines.
- `proto/mmaduel/engine/v15s/`: sig.mjs (the four meters), arms15.mjs (the keys + arms; A+B merges left to right), content15.mjs (loadV15s, armContent),
  make_content15.mjs (the signatures and traits), write_rules15.mjs (rules_v15s.json, every key described), run15.mjs (runner + the mirror mode),
  plans15.mjs (the METER plans), stats15.mjs, tables15.mjs, screen15.sh, final15.sh.
- `proto/mmaduel/engine/rules_v15s.json`, `content_v15s.json`, `check_signature.mjs`.
- `docs/signature1/`: tables.md (the final), alone.md, screening.md, trial_FINAL15.txt, v14_golden_trial.txt, check_signature.txt, regress_check.txt.
- Run: `node v15s/run15.mjs pairs|premium|top|grid|policies|mirror|trial --arm A+B | --final`, then `node v15s/tables15.mjs --final FINAL15 V14M`.

## Notes from the run

- Decided without asking. The bar's "beats the same style with it off by 5+ points" is read as his meter-on seat scoring 55+ against himself with it off
  (seats alternated). I also give the paired value against a meters-off mirror on the same seeds, which removes the seed noise. On that reading Control passes (5.3).
- The bots value a held meter (sigW 1: 0.6 a Combo link when it carries, 0.5 a Chop + 1 at the line, 0.6 a Control, 0.8 a threat). Otherwise the
  thinking bot never builds toward a payoff that comes in a later turn.
- **A mistake I caught:** arms merge left to right, so my first Control-alone and Threat-alone rows ran with the old numbers. I re-ran both with the right
  order (final15.sh fixed). The final itself was always ALL4+T+CHOPK+S1 (rules_v15s.json read back: threat cap 3, drain from 2, Chop line 2 from any kick).
- **The full-instrument run was killed once:** both lanes stopped at the same moment after 18 minutes (exit 255, nothing in the logs; other workers were
  running too). Pairs, Read rows and the grid were done. I re-ran the policies and the fixed-plan re-run from the start, and ran the mirror and the alone rows after that.
- PC: the watchdog ran before every batch: GREEN every time but one AMBER (CPU 66%), never RED, 44-52 C. Two lanes of node at a time. **Several times a
  third node process ran for a few seconds:** check_signature (and the run14 trial it spawns) or a table print, run while two lanes were going (13:53-13:55
  and 15:24 UTC). After that I ran checks and tables only between batches.
- Rows: E:/FightCamp/wt_tmp/SIGNATURE1, outside the repo. They can be deleted once read.

SIGNATURE1 DONE
