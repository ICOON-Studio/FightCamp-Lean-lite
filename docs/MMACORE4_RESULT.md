# MMACORE4 result: MMA Duel v1.2 + ALL3_SPEC tuned. The ? strip comes first, then draws, then matchups (S606)

Worker: MMACORE4 console worker, branch `mmacore4` (worktree E:/FightCamp/wt/mmacore1), 7 Dec 2026. Engine: the v12 modules with
flag-gated branches that are off by default, plus the new `proto/mmaduel/engine/v13/` (runner, arms, content patches, judge, tables). v12's default
behaviour and ALL3_SPEC did not move: the v12 trial log matches `docs/mmacore3/trial_v12.txt` line for line (1955 lines), my
ALL3_SPEC control reproduces MMACORE3's rows bout for bout (Read +5.8, oracle 57.1, v GREEDY 69.6, same seeds), and check_v12 33/33.

**Population.** The same four fighters, the same bots (LOOKAHEAD, LOOKAHEAD_NOREAD, the ORACLE that also spends Reads when a Read
pays, GREEDY, REACTIVE, RANDOM, the fixed-plan grid) and MMACORE3's ALL3_SPEC seeds for every arm (`--seedname ALL3_SPEC`, so each
lever is measured on the control's seeds). Each lever arm: pairs 16 x n=500 (8,000 bouts), Read / oracle / GREEDY rows 16 x n=50 a
bot pair (2,400), the 14 best MMACORE3 plans + LOOKAHEAD + GREEDY at n=200 a deck (12,800). Combinations were screened at
16 x n=150 pairs + the Read rows (`docs/mmacore4/screening.md`). The final got the full instrument: pairs n=500, seven Read / skill
rows n=50, the 85-plan grid n=100 a deck (34,000), the 14 best + the best always-Read-first plans + LOOKAHEAD + GREEDY re-run at
n=400 a deck on fresh seeds (25,600), and the four patch-9 policies 16 x n=50. About 557,000 bouts in all. Rows (one JSON line a
bout, every one reproducible from its seed) are in `E:/FightCamp/wt_tmp/MMACORE4/`.

RESULT: check_v13.mjs -> MMACORE4 CHECK: 17/17
RESULT: final release gates -> 8/10
RESULT: oracle -> 71.3, Read premium -> 11.7

## The verdict for the owner

**Yes, the ? strip matters now.** A player who could see every hidden card would beat a player who never Reads 71 times in 100
(before: 57; the bar was 65). Spending your Reads well is worth almost 12 points (before: 6). The thinking bot beats the simple
greedy one 77 to 23. No fixed plan comes near: the best one, "always Read the first attack and answer it", wins 45% at
most and stays 8 points below thinking with the same fighter. Four things together did it. None worked alone; each moved the hidden-card
value 4 points at most:
1. **The ? shows only "attack or not", never how fast.** This is your own ?-strip idea. The speed hint used to give the card away.
2. **The right answer hits back.** A specialist defence card that fits the attack and blocks it fully hits back 1, with or without a Read.
3. **Two Reads a round** instead of one (you start with 2 and can hold 3).
4. **A Read answered with the right card is a sure block that hits back 4** (was 2).

**Draws are gone** (10.5% -> 0.1%). A level round now goes to whoever did more damage, then more control. A level fight goes the same way.
**The four fighters are balanced:** Boxer 47.8, Kickboxer 53.4, Wrestler 53.4, BJJ 45.5 (bar 45-55), strikers v grapplers 51.1
(bar 47-53), no matchup above 58.1 (bar 60). This took deck changes: the BJJ gets defence cards, a guard pull from mid range and Power 3.
The Wrestler gets answers to punches and body kicks. The Boxer and Kickboxer lose their clinch-and-guard-pull answer, and the Boxer loses his Sprawl.

**Still failing, each by a hair:** fights end early 60.2% of the time (bar 60), and the fighter who acts first wins 53.5% of the
fights that have a winner (bar 53). Also, the Kickboxer beats all three others by a whisker (51.0 v the Wrestler). Each of these is within about
one standard error of its bar. Two follow-ups that I tested made things worse: alternating who goes first inside a round (A-B-B-A), and
trimming the Kickboxer's Spinning Back Kick. Both are in the screening table. Release gates: **8 of 10** (ALL3_SPEC 7, v12 2).

**Two costs to know.** Basic Cover is still 86% of all reactions. The strip pays through the Reads and the hit-back, not because
players hold more specialist cards. And the Boxer and the BJJ now hold no takedown-defence card. They rely on Basic Cover (the
content gates still pass: 11/11).

## The final ruleset (`proto/mmaduel/engine/rules_v13.json` + `content_v13.json`)

ALL3_SPEC (narrow answers, the Read payoff only for a fitting specialist card, two draws a turn, health at two thirds, SUBFIX) plus:

| key (rules_v13.json) | v12 / ALL3_SPEC | final | what it does |
|---|---|---|---|
| `tellHide` | false | true | the ? strip shows attack or not, never the timing class (the timing still counts in the contest) |
| `specCounter` | 0 | 1 | a FULL by a fitting specialist card hits back 1 to the head, Read or not (Basic Cover never) |
| `reads0` / `readsPerRound` / `readsMax` | 1 / 1 / 2 | 2 / 2 / 3 | Read tokens at the start / gained at each break / held at most |
| `readStakes` | 2 (ALL3_SPEC) | 4 | a Read + a fitting specialist answer: a sure FULL and 4 head damage back |
| `mustScore` | false | true | a level round on a judge's card goes to raw damage, then control, then momentum at the bell; 10-10 only if all are level |
| `boutTiebreak` | false | true | a level bout goes to raw damage over the bout, then control |
| every other key | unchanged | unchanged | `coverCap`, `coverPerRound`, `coverMinus`, `specBonus`, `misfitPunish`, `tellBand` are in the file at 0 / false (tested levers, not kept) |

Every key is named once and documented in the file's `keys` block (51 keys). MMAPORT1 reads the same names.
`content_v13.json` is generated: `node proto/mmaduel/engine/v13/write_rules13.mjs FINAL BJJ_GUARD+BJJ_SHOT+BOX_NOFRAME+KB_NOFRAME+WR_GUARD+BOX_NOSPRAWL+BJJ_GCOVER+BJJ_POW3+WR_KICK`
(from `content_v12.json`; every v12 card field kept; deck set `v13`). The patches:

- `BJJ_GUARD`: BJJ deck: Jab and Cross out, Parry and Body Shell in
- `BJJ_SHOT`: Pull Guard legal at MID as well as CLOSE
- `BOX_NOFRAME`: Boxer deck: Underhook Frame out, a second Teep in
- `KB_NOFRAME`: Kickboxer deck: Underhook Frame out, a second Check Kick in
- `WR_GUARD`: Wrestler deck: Jab out, Parry in; Chin Tuck out, Body Shell in
- `BOX_NOSPRAWL`: Boxer deck: Sprawl out, a second Shoulder Feint in
- `BJJ_GCOVER`: BJJ deck: Sprawl out, Ground Cover in
- `BJJ_POW3`: BJJ stats: Power 2 -> 3
- `WR_KICK`: Wrestler deck: Reset Distance out, Step-Out in

## The lever table (one row per lever, each = ALL3_SPEC + one rule flag; every gate)

| arm (ALL3_SPEC + ...) | oracle v NOREAD (65) | Read premium (5) | best fixed plan (60) | ? strip bar | round 3 | finishes | decisions | draws | first-act. | strikers v grapplers | max side | L v GREEDY | gates |
|---|---:|---:|---:|---|---|---|---|---|---|---|---|---|---:|
| v12 | 53.9 | 1.9 | 62.5 | FAIL | X 99.9 | X 0.5 | X 75.7 | X 23.8 | ok 50.1 | ok 47.6 | X Wrestler v Boxer 75.0 | X 59.3 | 2/10 |
| ALL3_SPEC | 57.1 | 5.8 | 44.3 | FAIL | ok 78.1 | ok 48.1 | ok 41.3 | X 10.5 | ok 51.9 | X 59.1 | X Boxer v BJJ 67.8 | ok 69.6 | 7/10 |
| COVERCAP | 58.3 | 2.1 | 51.0 | FAIL | ok 69.8 | X 60.5 | X 31.8 | X 7.6 | ok 52.4 | X 60.7 | X Kickboxer v BJJ 64.4 | ok 66.1 | 4/10 |
| COVER1 | 57.8 | 2.1 | 52.0 | FAIL | ok 67.3 | X 61.4 | X 31.0 | X 7.6 | ok 51.3 | X 65.5 | X Boxer v BJJ 72.5 | ok 66.7 | 4/10 |
| COVERWEAK | 59.8 | 2.5 | 48.0 | FAIL | ok 70.7 | ok 58.0 | X 33.9 | X 8.1 | ok 52.5 | X 63.6 | X Boxer v BJJ 71.1 | ok 66.4 | 5/10 |
| SPECX | 58.1 | 3.9 | 45.5 | FAIL | ok 79.5 | ok 47.3 | ok 42.0 | X 10.7 | ok 52.3 | X 61.7 | X Boxer v BJJ 69.3 | ok 71.8 | 6/10 |
| MISFIT | 56.6 | 4.4 | 39.3 | FAIL | ok 78.6 | ok 47.0 | ok 42.3 | X 10.7 | ok 52.9 | X 58.6 | X Boxer v BJJ 67.2 | ok 75.2 | 6/10 |
| READS2 | 61.4 | 6.8 | 56.8 | FAIL | ok 78.2 | ok 48.2 | ok 41.2 | X 10.6 | ok 51.7 | X 58.8 | X Boxer v BJJ 67.2 | ok 70.6 | 7/10 |
| TELLBAND | 52.6 | -0.4 | 41.8 | FAIL | X 83.1 | X 40.8 | ok 46.6 | X 12.6 | ok 51.8 | X 54.4 | X Boxer v BJJ 61.8 | ok 69.6 | 4/10 |
| STAKE3 | 59.6 | 7.2 | 46.3 | FAIL | ok 76.5 | ok 50.2 | ok 40.0 | X 9.8 | ok 51.9 | X 59.6 | X Boxer v BJJ 67.5 | ok 70.5 | 7/10 |
| TELLHIDE | 60.4 | 4.3 | 43.0 | FAIL | ok 73.5 | ok 53.8 | X 36.3 | X 10.0 | ok 52.7 | X 62.2 | X Boxer v BJJ 68.8 | ok 66.0 | 5/10 |
| SPECCOUNTER | 60.1 | 6.1 | 40.3 | FAIL | ok 71.4 | ok 56.0 | X 35.0 | X 9.0 | ok 51.9 | X 67.1 | X Boxer v BJJ 75.0 | ok 70.4 | 6/10 |
| MUSTSCORE | 57.8 | 6.3 | 41.8 | FAIL | ok 78.1 | ok 48.1 | ok 47.7 | X 4.1 | ok 52.2 | X 62.7 | X Boxer v BJJ 69.8 | ok 68.8 | 7/10 |
| MUSTSCORE_TB | 58.4 | 5.8 | 41.0 | FAIL | ok 78.1 | ok 48.1 | ok 51.7 | ok 0.1 | ok 52.0 | X 64.1 | X Boxer v BJJ 70.4 | ok 68.3 | 8/10 |
| STRIP | 69.5 | 17.5 | 52.0 | PASS | ok 63.7 | X 64.4 | X 28.3 | X 7.2 | ok 52.4 | X 74.2 | X Boxer v BJJ 80.0 | ok 74.6 | 5/10 |
| FINAL | 71.3 | 11.7 | 45.3 | PASS | ok 64.5 | X 60.2 | ok 39.6 | ok 0.1 | X 53.5 | ok 51.1 | ok Wrestler v Boxer 58.1 | ok 76.5 | 8/10 |

(ok = pass, X = fail. The ? strip bar = oracle >= 65 AND Read premium >= 5 AND best fixed plan <= 60, with the always-Read-first plans
in the grid. Every gate column, with the plan and pairing names, is in `docs/mmacore4/tables.md`. STRIP = TELLHIDE + SPECCOUNTER
(2) + READS2 + STAKE3; FINAL = the final ruleset above.) What each lever was:

- COVERCAP: Basic Cover PARTIAL at best. COVER1: Basic Cover once a round. COVERWEAK: Basic Cover contests at -2.
- SPECX: a specialist +2 against its own family. MISFIT: a specialist that does not fit opens a window (+2 damage / +2 control).
- READS2: Reads start 2, +2 a round, hold 3. STAKE3: the Read payoff hits back 3. TELLBAND: the tell also names the target band.
- TELLHIDE: the ? hides the timing class. SPECCOUNTER: a fitting specialist FULL hits back 2, Read or not.
- MUSTSCORE: a level round goes to damage, then control, then momentum. MUSTSCORE_TB: + a level bout goes to damage, then control.

What the single levers showed: no one lever moved the hidden-card value more than 4 points (best: TELLHIDE 60.4, READS2 61.4,
SPECCOUNTER 60.1). Weakening Basic Cover in any form cut the Read premium to about 2. That happens because a weak cover just lets more damage through
whatever you know. Showing more on the strip (TELLBAND) made the hidden card worth less (oracle 52.6, Read premium -0.4). Hiding
more (TELLHIDE) made it worth more. The four that build the final stack super-additively: TELLHIDE + SPECCOUNTER 64.3, + READS2
65.7, + the Read payoff 3 69.5. The must-score judge alone takes draws to 4.1%, and with the bout tiebreak to 0.1%. On ALL3_SPEC that
already passes 8 of 10 gates (it fails only the two matchup gates).

## How the final was reached (screening, n=150 pairs, Read rows n=50)

| combination | oracle v NOREAD | Read premium | L v GREEDY | Boxer / Kickboxer / Wrestler / BJJ | strikers v grapplers | max side | beats all three | finish | round 3 | decision | draws |
|---|---:|---:|---:|---|---:|---|---|---:|---:|---:|---:|
| TELLHIDE+SPECCOUNTER | 64.3 | 9.4 | 68.9 | - | - | - | - | - | - | - | - |
| TELLHIDE+SPECCOUNTER+READS2 | 65.7 | 12.7 | 71.8 | - | - | - | - | - | - | - | - |
| TELLHIDE+SPECCOUNTER+READS2+COVERWEAK | 65.6 | 10.1 | 68.6 | - | - | - | - | - | - | - | - |
| TELLHIDE+READS2 | 61.8 | 6.1 | 66.9 | - | - | - | - | - | - | - | - |
| TELLHIDE+SPECCOUNTER+READS2+SPECX | 65.8 | 12.6 | 71.4 | - | - | - | - | - | - | - | - |
| TELLHIDE+SPECCOUNTER+READS2+MISFIT | 65.4 | 11.6 | 76.3 | - | - | - | - | - | - | - | - |
| STRIP = TELLHIDE+SPECCOUNTER+READS2+STAKE3 | 69.5 | 17.5 | 74.6 | 63.7 / 60.5 / 43.7 / 32.1 | 74.2 | Boxer v BJJ 80.0 | Boxer | 64.4 | 63.7 | 28.3 | 7.2 |
| TELLHIDE+SPECCOUNTER+SPECX | 64.4 | 8.1 | 68.3 | - | - | - | - | - | - | - | - |
| TELLHIDE+SPECCOUNTER3+READS2 | 64.3 | 13.6 | 70.8 | - | - | - | - | - | - | - | - |
| TELLHIDE+SPECCOUNTER+READS2+SPECX+MISFIT | 64.1 | 11.7 | 77.4 | - | - | - | - | - | - | - | - |
| STRIP1 (counter 1) | - | - | - | 60.4 / 59.3 / 45.4 / 34.8 | 69.8 | Boxer v BJJ 76.8 | Kickboxer | 62.0 | 65.6 | 31.5 | 6.5 |
| STRIP + decks NOFRAME | - | - | - | 62.1 / 59.6 / 42.5 / 35.8 | 71.8 | Boxer v Wrestler 75.5 | Kickboxer | 61.6 | 65.5 | 30.5 | 7.9 |
| STRIP + decks BJJGUARD | - | - | - | 60.4 / 56.3 / 44.0 / 39.3 | 66.7 | Boxer v Wrestler 71.5 | Boxer | 61.6 | 66.8 | 30.0 | 8.3 |
| STRIP + decks MIX1 | - | - | - | 59.7 / 55.8 / 41.9 / 42.6 | 65.5 | Boxer v Wrestler 75.5 | Kickboxer | 59.6 | 66.9 | 32.8 | 7.6 |
| STRIP + decks MIX2 | - | - | - | 56.1 / 51.9 / 47.0 / 45.0 | 58.0 | Boxer v BJJ 64.3 | Kickboxer | 57.3 | 69.0 | 34.5 | 8.1 |
| ALL3_SPEC + decks MIX2 | - | - | - | 56.3 / 45.0 / 49.3 / 49.4 | 51.2 | Boxer v Kickboxer 62.7 | Boxer | 48.7 | 76.9 | 40.6 | 10.7 |
| TELLHIDE+READS2+STAKE3 (no counter) | 65.8 | 6.8 | 68.1 | 58.3 / 54.8 / 47.7 / 39.2 | 63.1 | Boxer v BJJ 70.8 | Kickboxer | 56.9 | 71.1 | 34.6 | 8.5 |
| TELLHIDE+READS2+STAKE3+MISFIT | 60.9 | 5.3 | 73.6 | 59.5 / 54.4 / 48.3 / 37.8 | 64.0 | Boxer v BJJ 71.2 | Boxer | 54.1 | 74.1 | 36.4 | 9.5 |
| TELLHIDE+READS2+STAKE4 (no counter) | 66.8 | 7.4 | 68.8 | 58.5 / 55.5 / 47.0 / 39.0 | 64.0 | Boxer v BJJ 71.0 | Kickboxer | 58.6 | 68.5 | 32.9 | 8.5 |
| FA2 = STRIP+MUSTSCORE_TB, decks MIX2 | 67.6 | 10.3 | 74.5 | 57.5 / 53.1 / 47.0 / 42.4 | 60.6 | Boxer v BJJ 66.0 | Boxer | 52.9 | 72.5 | 46.8 | 0.3 |
| FA3 = same, decks MIX3 | 67.7 | 9.5 | 75.0 | 57.5 / 53.6 / 46.3 / 42.6 | 61.1 | Boxer v BJJ 66.0 | Boxer | 52.5 | 72.5 | 47.1 | 0.4 |
| FB2 = TELLHIDE+READS2+STAKE4+MUSTSCORE_TB, MIX2 | 63.4 | 4.5 | 69.8 | 60.3 / 51.5 / 47.6 / 40.5 | 61.8 | Boxer v BJJ 68.7 | Boxer | 52.3 | 73.4 | 47.3 | 0.3 |
| FB3 = same, MIX3 | 63.6 | 3.3 | 71.1 | 61.1 / 51.5 / 47.4 / 40.0 | 62.6 | Boxer v BJJ 68.7 | Boxer | 52.0 | 73.5 | 47.6 | 0.4 |
| FA4 = FA, decks MIX4 | 65.4 | 9.2 | 75.6 | 57.5 / 51.5 / 49.3 / 41.8 | 59.0 | Boxer v BJJ 66.7 | Boxer | 53.6 | 71.6 | 46.2 | 0.2 |
| FA5 = FA, decks MIX5 | 67.1 | 9.3 | 73.6 | 57.3 / 50.7 / 49.5 / 42.5 | 58.0 | Boxer v BJJ 65.7 | Boxer | 53.4 | 71.8 | 46.3 | 0.3 |
| FA6 = FA, decks MIX6 | 63.4 | 10.4 | 75.0 | 56.8 / 51.4 / 50.0 / 41.8 | 58.3 | Boxer v BJJ 64.0 | Boxer | 52.8 | 72.2 | 47.1 | 0.1 |
| FA7 = FA, decks MIX7 | 64.5 | 10.8 | 74.8 | 57.2 / 51.0 / 49.2 / 42.7 | 58.2 | Boxer v BJJ 65.3 | Boxer | 52.0 | 73.3 | 47.8 | 0.2 |
| FA8 = FA, MIX6 + BJJ Power 3 + Boxer Accuracy 3 | 63.6 | 10.3 | 78.0 | 45.0 / 55.0 / 52.8 / 47.3 | 49.9 | Wrestler v BJJ 59.7 | Kickboxer | 47.1 | 76.4 | 52.8 | 0.1 |
| FA9 = FA, MIX6 + BJJ Power 3 | 64.5 | 10.6 | 76.9 | 55.8 / 50.3 / 49.8 / 44.2 | 56.1 | Boxer v Kickboxer 60.3 | Boxer | 52.9 | 72.2 | 47.0 | 0.1 |
| FA8W = FA8 + COVERWEAK | 65.9 | 6.8 | 72.9 | 47.3 / 55.4 / 52.0 / 45.3 | 52.8 | Kickboxer v Wrestler 60.7 | Kickboxer | 56.5 | 70.2 | 43.4 | 0.2 |
| FA8S = FA8 + STAKE4 | 69.5 | 14.3 | 79.0 | 40.2 / 56.2 / 52.9 / 50.7 | 46.3 | Wrestler v Boxer 65.3 | Kickboxer | 56.6 | 67.7 | 43.3 | 0.0 |
| FA9S = FA9 + STAKE4 | 69.6 | 13.6 | 79.4 | 49.4 / 53.4 / 50.1 / 47.1 | 52.8 | Kickboxer v Wrestler 58.0 | Kickboxer | 60.4 | 63.6 | 39.6 | 0.0 |
| FA9S1 = FA9S with counter 1 | 69.6 | 11.0 | 77.0 | 48.8 / 54.3 / 50.1 / 46.8 | 53.2 | Kickboxer v Wrestler 57.7 | Kickboxer | 58.7 | 65.3 | 41.3 | 0.1 |
| FA10S = FA9S + Wrestler Step-Out | 72.7 | 13.6 | 78.3 | 48.3 / 51.6 / 51.9 / 48.2 | 49.9 | Wrestler v Boxer 58.3 | Kickboxer | 62.2 | 63.4 | 37.7 | 0.1 |
| FINAL = FA10S with counter 1 (n=500 pairs) | 71.3 | 11.7 | 76.5 | 47.8 / 53.4 / 53.4 / 45.5 | 51.1 | Wrestler v Boxer 58.1 | Kickboxer | 60.2 | 64.5 | 39.6 | 0.1 |
| FINAL2 = FINAL + Kickboxer SBK out (n=500) | 72.5 | 12.9 | 76.8 | 48.6 / 52.3 / 52.6 / 46.5 | 50.9 | Wrestler v Boxer 58.1 | Kickboxer | 61.1 | 63.4 | 38.8 | 0.1 |
| FINAL3 = FINAL + A-B-B-A order (n=500) | 69.3 | 12.1 | 77.6 | 48.4 / 55.5 / 51.8 / 44.4 | 53.8 | Kickboxer v BJJ 61.3 | Kickboxer | 61.3 | 64.3 | 38.7 | 0.1 |


The STRIP stack made the hidden card pay but threw balance (strikers 74 v grapplers). The hit-back and the Read payoff only fire for a
fitting specialist card, and the striker decks held 7 specialist answers to the BJJ's 4. Deck content fixed most of it (MIX2:
strikers 74 -> 58). One cause, read from the bout rows (cards played a bout): when the BJJ pulled guard, the Boxer sat on top and landed 2.85 ground strikes
a bout. The BJJ deck had no answer to them, so Ground Cover went in. The last gap needed numbers: the BJJ's Power 2 -> 3. The no-counter
versions (FB rows) fail the oracle (63.4). The counter is needed.

## Release gates side by side: v12 / ALL3_SPEC / FINAL (the brief's balance bars below the ten)

| gate | v12 | ALL3_SPEC | FINAL |
|---|---|---|---|
| Round 3 reached 60-80% | FAIL 99.9 | PASS 78.1 | PASS 64.5 |
| KO+TKO+SUB 45-60% | FAIL 0.5 | PASS 48.1 | FAIL 60.2 |
| Decision 38-52% | FAIL 75.7 | PASS 41.3 | PASS 39.6 |
| Draws <= 2% | FAIL 23.8 | FAIL 10.5 | PASS 0.1 |
| First-activator decisive share <= 53% | PASS 50.1 | PASS 51.9 | FAIL 53.5 |
| Striker-first v grappler-first 47-53% | PASS strikers 47.6 | FAIL strikers 59.1 | PASS strikers 51.1 |
| No pairing side > 60% | FAIL Wrestler v Boxer 75.0 | FAIL Boxer v BJJ 67.8 | PASS Wrestler v Boxer 58.1 |
| Fixed plan <= 60% (best plan, worst deck) | FAIL Boxer LEGS/FIRST/rec4/READ 40.6; Kickboxer MAX/FIRST/rec4/READ 46.8; Wrestler TD/FIRST/rec4/READ 62.5; BJJ TD/FIRST/rec4/READ 32.1 | PASS Boxer HEAD/FIRST/rec4/READ 39.5; Kickboxer HEAD/FIRST/rec4/READ 37.3; Wrestler TD/FIRST/rec4/READ 44.3; BJJ TD/FIRST/rec4 23.0 | PASS Boxer BODY/FIRST/rec4/READ 43.0; Kickboxer FEINT/FIRST/rec4/READ 40.8; Wrestler TD/FIRST/rec4/READ 45.3; BJJ SUB/FIRST/rec4/READ 29.4 |
| Read premium >= 5 points (LOOKAHEAD v the same bot never Reading) | FAIL 51.9 (premium 1.9) | PASS 55.8 (premium 5.8) | PASS 61.7 (premium 11.7) |
| LOOKAHEAD v GREEDY >= 65% | FAIL 59.3 | PASS 69.6 | PASS 76.5 |
| Each fighter 45-55% | FAIL Boxer 43.9, Kickboxer 53.6, Wrestler 64.9, BJJ 37.6 | FAIL Boxer 57.8, Kickboxer 51.3, Wrestler 51.7, BJJ 39.3 | PASS Boxer 47.8, Kickboxer 53.4, Wrestler 53.4, BJJ 45.5 |
| No fighter beats all three | FAIL Wrestler | FAIL Boxer | FAIL Kickboxer |
| Finish rate 25-60% | FAIL 0.5 | PASS 48.1 | FAIL 60.2 |
| Most finishes in rounds 2-3 | PASS 99.4% of finishes | PASS 90.2% of finishes | PASS 84.4% of finishes |
| First activator 47-53% (score) | PASS 50.1 | PASS 51.7 | FAIL 53.5 |
| oracle v NOREAD >= 65 | FAIL 53.9 | FAIL 57.1 | PASS 71.3 |

Release gates passed: v12 2/10, ALL3_SPEC 7/10, FINAL 8/10
RESULT_RELEASE 8/10

Fighters on FINAL (row v column): Boxer [v Kickboxer 44.0, v Wrestler 41.9, v BJJ 55.1]; Kickboxer [v Boxer 56.0, v Wrestler 51.0, v BJJ 56.6]; Wrestler [v Boxer 58.1, v Kickboxer 49.0, v BJJ 56.5]; BJJ [v Boxer 44.9, v Kickboxer 43.4, v Wrestler 43.5].
On ALL3_SPEC: Boxer [v Kickboxer 56.0, v Wrestler 57.3, v BJJ 67.8]; Kickboxer [v Boxer 44.0, v Wrestler 46.8, v BJJ 64.5]; Wrestler [v Boxer 42.7, v Kickboxer 53.3, v BJJ 60.8]; BJJ [v Boxer 32.3, v Kickboxer 35.5, v Wrestler 39.3].

### The 85-plan fixed grid on FINAL (n=100 a deck v LOOKAHEAD; the 20 best by their best deck)

```
SUB/FIRST/rec4/READ     Boxer 20.0  Kickboxer 24.0  Wrestler 46.0  BJJ 29.0  max 46.0
FEINT/FIRST/rec4/READ   Boxer 30.0  Kickboxer 46.0  Wrestler 29.0  BJJ 14.0  max 46.0
BODY/FIRST/rec4/READ    Boxer 43.0  Kickboxer 42.0  Wrestler 18.0  BJJ 8.0  max 43.0
MAX/FIRST/rec4/READ     Boxer 32.0  Kickboxer 42.0  Wrestler 38.0  BJJ 9.5  max 42.0
HEAD/FIRST/rec4/READ    Boxer 29.0  Kickboxer 41.5  Wrestler 38.0  BJJ 12.0  max 41.5
TD/FIRST/rec4/READ      Boxer 15.0  Kickboxer 31.0  Wrestler 41.0  BJJ 24.0  max 41.0
SETUP/FIRST/rec4/READ   Boxer 25.0  Kickboxer 38.0  Wrestler 38.0  BJJ 9.0  max 38.0
BODY/FIRST/rec4         Boxer 36.0  Kickboxer 26.0  Wrestler 10.5  BJJ 4.0  max 36.0
COMBO/FIRST/rec4/READ   Boxer 23.0  Kickboxer 13.0  Wrestler 35.0  BJJ 11.5  max 35.0
SUB/BIG/rec4/READ       Boxer 11.0  Kickboxer 11.0  Wrestler 34.0  BJJ 13.0  max 34.0
HEAD/BIG/rec4/READ      Boxer 13.0  Kickboxer 32.0  Wrestler 21.5  BJJ 6.5  max 32.0
FEINT/BIG/rec4/READ     Boxer 17.0  Kickboxer 32.0  Wrestler 29.0  BJJ 9.5  max 32.0
MAX/BIG/rec4/READ       Boxer 17.0  Kickboxer 31.0  Wrestler 23.0  BJJ 4.0  max 31.0
CLINCH/FIRST/rec4/READ  Boxer 28.0  Kickboxer 8.0  Wrestler 31.0  BJJ 7.0  max 31.0
BODY/BLOCK/rec6         Boxer 31.0  Kickboxer 17.0  Wrestler 3.0  BJJ 2.0  max 31.0
BODY/BIG/rec4/READ      Boxer 30.0  Kickboxer 30.0  Wrestler 10.5  BJJ 2.5  max 30.0
LEGS/FIRST/rec4/READ    Boxer 30.0  Kickboxer 25.5  Wrestler 12.0  BJJ 7.0  max 30.0
SETUP/BIG/rec4/READ     Boxer 16.0  Kickboxer 23.0  Wrestler 29.0  BJJ 4.0  max 29.0
BODY/BLOCK/rec0         Boxer 29.0  Kickboxer 21.0  Wrestler 8.0  BJJ 3.0  max 29.0
BODY/BIG/rec4           Boxer 27.0  Kickboxer 19.0  Wrestler 7.5  BJJ 2.0  max 27.0
```

Grid averages (85 plans): Read-using 16.9 v Read-ignoring 10.6; reaction rules FIRST 18.7, BIG 12.7, BLOCK 10.8, NEVER 8.7

### The best plans re-run on fresh seeds on FINAL (n=400 a deck v LOOKAHEAD; 14 best of the grid + the best always-Read-first plans + LOOKAHEAD + GREEDY)

```
LOOKAHEAD               Boxer 51.7  Kickboxer 50.5  Wrestler 52.9  BJJ 48.5  max 52.9
TD/FIRST/rec4/READ      Boxer 24.8  Kickboxer 24.5  Wrestler 45.3  BJJ 26.4  max 45.3
BODY/FIRST/rec4/READ    Boxer 43.0  Kickboxer 38.8  Wrestler 16.3  BJJ 7.2  max 43.0
SUB/FIRST/rec4/READ     Boxer 24.3  Kickboxer 22.5  Wrestler 42.5  BJJ 29.4  max 42.5
FEINT/FIRST/rec4/READ   Boxer 31.3  Kickboxer 40.8  Wrestler 35.3  BJJ 11.0  max 40.8
SETUP/FIRST/rec4/READ   Boxer 30.5  Kickboxer 40.8  Wrestler 34.4  BJJ 9.6  max 40.8
MAX/FIRST/rec4/READ     Boxer 27.5  Kickboxer 38.5  Wrestler 38.0  BJJ 13.3  max 38.5
HEAD/FIRST/rec4/READ    Boxer 30.3  Kickboxer 37.3  Wrestler 35.6  BJJ 12.9  max 37.3
CLINCH/FIRST/rec4/READ  Boxer 25.5  Kickboxer 8.8  Wrestler 36.9  BJJ 6.8  max 36.9
COMBO/FIRST/rec4/READ   Boxer 25.9  Kickboxer 13.8  Wrestler 33.5  BJJ 9.9  max 33.5
BODY/FIRST/rec4         Boxer 32.0  Kickboxer 22.0  Wrestler 8.9  BJJ 5.5  max 32.0
SUB/BIG/rec4/READ       Boxer 12.0  Kickboxer 11.9  Wrestler 27.8  BJJ 15.5  max 27.8
MAX/BIG/rec4/READ       Boxer 15.8  Kickboxer 27.0  Wrestler 22.9  BJJ 6.5  max 27.0
FEINT/BIG/rec4/READ     Boxer 21.3  Kickboxer 26.5  Wrestler 24.8  BJJ 7.4  max 26.5
HEAD/BIG/rec4/READ      Boxer 13.8  Kickboxer 25.5  Wrestler 21.5  BJJ 5.9  max 25.5
GREEDY                  Boxer 23.5  Kickboxer 24.5  Wrestler 21.6  BJJ 11.4  max 24.5
```

Best plan minus LOOKAHEAD with the same deck: Boxer BODY/FIRST/rec4/READ -8.7; Kickboxer FEINT/FIRST/rec4/READ -9.8; Wrestler TD/FIRST/rec4/READ -7.6; BJJ SUB/FIRST/rec4/READ -19.1

The always-Read-first plans are now the strongest fixed plans (a Read pays), but the best one is 7.6 to 19.1 points below the
thinking bot with the same fighter. Over the whole grid, plans that Read average 16.9 against 10.6 for plans that never Read.

## The four policies (patch 9)

### The four policies of patch 9 on ALL3_SPEC (each v LOOKAHEAD, seats swapped, 16 pairings x n=50; numbers for the policy's seat)

| policy | score v LOOKAHEAD | reactions a bout (Basic Cover) | specialist answers a bout | Reads a bout | Read-answered a bout | ground progress a bout | sub attempts a bout | momentum spent a bout |
|---|---:|---|---:|---:|---:|---:|---:|---:|
| HEAD/NEVER/rec4 | 15.1 | 0.00 (0.00) | 0.00 | 0.00 | 0.00 | 0.65 | 0.00 | 0.01 |
| GREEDY | 29.4 | 6.96 (4.14) | 2.83 | 0.00 | 0.00 | 0.77 | 0.00 | 0.06 |
| REACTIVE | 33.3 | 6.14 (5.50) | 0.65 | 0.00 | 0.00 | 0.74 | 0.00 | 0.07 |
| LOOKAHEAD | 45.4 | 6.16 (5.45) | 0.71 | 0.67 | 0.44 | 0.89 | 0.41 | 0.06 |

### The four policies of patch 9 on FINAL (each v LOOKAHEAD, seats swapped, 16 pairings x n=50; numbers for the policy's seat)

| policy | score v LOOKAHEAD | reactions a bout (Basic Cover) | specialist answers a bout | Reads a bout | Read-answered a bout | ground progress a bout | sub attempts a bout | momentum spent a bout |
|---|---:|---|---:|---:|---:|---:|---:|---:|
| HEAD/NEVER/rec4 | 9.8 | 0.00 (0.00) | 0.00 | 0.00 | 0.00 | 0.57 | 0.00 | 0.01 |
| GREEDY | 19.4 | 6.32 (3.33) | 2.99 | 0.00 | 0.00 | 0.77 | 0.00 | 0.08 |
| REACTIVE | 26.8 | 5.06 (4.61) | 0.45 | 0.00 | 0.00 | 0.80 | 0.00 | 0.10 |
| LOOKAHEAD | 49.7 | 5.41 (4.63) | 0.78 | 1.48 | 1.01 | 0.98 | 0.50 | 0.06 |

On FINAL the gaps between the policies widen: a head-hunting plan that never defends wins 9.8% (was 15.1), GREEDY 19.4 (29.4),
REACTIVE 26.8 (33.3), and LOOKAHEAD holds even against itself (49.7). The thinking bot spends 1.48 Reads a bout and answers 1.01 attacks
a bout after a Read (on ALL3_SPEC: 0.67 / 0.44).

### Skill rows on FINAL (seats swapped, 16 pairings x n=50)

| row (first bot's score) | FINAL |
|---|---:|
| LOOKAHEAD v LOOKAHEAD_NOREAD | 61.7 |
| LOOKAHEAD_ORACLE v LOOKAHEAD_NOREAD | 71.3 |
| LOOKAHEAD v GREEDY | 76.5 |
| LOOKAHEAD_ORACLE v LOOKAHEAD | 62.3 |
| LOOKAHEAD v LOOKAHEAD_NOREACT | 79.9 |
| GREEDY v RANDOM | 69.1 |
| LOOKAHEAD v RANDOM | 89.9 |

## Feedback loops (LOOKAHEAD v LOOKAHEAD pairs, per bout = both fighters)

| arm | Boxer / Kickboxer / Wrestler / BJJ | strikers v grapplers | max side | beats all three | finish (KO / TKO / SUB) | round 3 | decision | draws | momentum spent | Reads spent | reactions (Basic Cover share) | specialist fits / enemy attack | Read-answered | tie-broken rounds | misfit windows | round-3 passes by the leader / trailer |
|---|---|---:|---|---|---|---:|---:|---:|---:|---:|---|---:|---:|---:|---:|---|
| v12 | 43.9 / 53.6 / 64.9 / 37.6 | 47.6 | Wrestler v Boxer 75.0 | Wrestler | 0.5 (0.5 / 0.0 / 0.0) | 99.9 | 75.7 | 23.8 | 0.06 | 1.31 | 10.7 (82.0) | 31.9 | 0.78 | 0.0 | 0.00 | 0.00 / 0.00 |
| ALL3_SPEC | 57.8 / 51.3 / 51.7 / 39.3 | 59.1 | Boxer v BJJ 67.8 | Boxer | 48.1 (31.4 / 11.6 / 5.1) | 78.1 | 41.3 | 10.5 | 0.10 | 1.39 | 12.3 (88.2) | 20.2 | 0.89 | 0.0 | 0.00 | 0.24 / 0.23 |
| COVERCAP | 57.5 / 53.3 / 48.3 / 41.0 | 60.7 | Kickboxer v BJJ 64.4 | Boxer | 60.5 (36.7 / 16.1 / 7.6) | 69.8 | 31.8 | 7.6 | 0.04 | 1.43 | 7.6 (76.8) | 19.3 | 0.72 | 0.0 | 0.00 | 0.19 / 0.17 |
| COVER1 | 58.6 / 56.9 / 48.6 / 35.9 | 65.5 | Boxer v BJJ 72.5 | Boxer | 61.4 (40.0 / 15.4 / 6.0) | 67.3 | 31.0 | 7.6 | 0.06 | 1.25 | 6.3 (74.3) | 19.7 | 0.69 | 0.0 | 0.00 | 0.17 / 0.17 |
| COVERWEAK | 59.5 / 54.1 / 48.1 / 38.3 | 63.6 | Boxer v BJJ 71.1 | Boxer | 58.0 (37.2 / 14.9 / 5.9) | 70.7 | 33.9 | 8.1 | 0.04 | 1.42 | 7.5 (77.4) | 19.9 | 0.86 | 0.0 | 0.00 | 0.19 / 0.18 |
| SPECX | 58.4 / 53.4 / 51.0 / 37.3 | 61.7 | Boxer v BJJ 69.3 | Boxer | 47.3 (30.3 / 12.6 / 4.4) | 79.5 | 42.0 | 10.7 | 0.09 | 1.70 | 12.4 (84.3) | 19.0 | 1.07 | 0.0 | 0.00 | 0.23 / 0.25 |
| MISFIT | 57.4 / 51.2 / 52.0 / 39.4 | 58.6 | Boxer v BJJ 67.2 | Boxer | 47.0 (25.1 / 17.1 / 4.9) | 78.6 | 42.3 | 10.7 | 0.10 | 1.41 | 12.2 (89.3) | 19.6 | 0.97 | 0.0 | 0.00 | 0.24 / 0.23 |
| READS2 | 56.5 / 52.3 / 51.9 / 39.4 | 58.8 | Boxer v BJJ 67.2 | Boxer | 48.2 (31.6 / 11.4 / 5.2) | 78.2 | 41.2 | 10.6 | 0.09 | 1.63 | 12.3 (87.9) | 20.2 | 1.06 | 0.0 | 0.00 | 0.24 / 0.23 |
| TELLBAND | 54.9 / 49.5 / 52.5 / 43.0 | 54.4 | Boxer v BJJ 61.8 | Boxer | 40.8 (20.8 / 14.3 / 5.7) | 83.1 | 46.6 | 12.6 | 0.05 | 0.05 | 12.8 (83.1) | 20.0 | 0.04 | 0.0 | 0.00 | 0.27 / 0.25 |
| STAKE3 | 57.6 / 51.9 / 51.1 / 39.3 | 59.6 | Boxer v BJJ 67.5 | Boxer | 50.2 (34.2 / 11.0 / 5.1) | 76.5 | 40.0 | 9.8 | 0.09 | 1.36 | 12.2 (88.3) | 20.1 | 0.87 | 0.0 | 0.00 | 0.23 / 0.22 |
| TELLHIDE | 58.0 / 54.2 / 48.1 / 39.7 | 62.2 | Boxer v BJJ 68.8 | Boxer | 53.8 (37.0 / 11.4 / 5.4) | 73.5 | 36.3 | 10.0 | 0.18 | 1.39 | 12.1 (93.5) | 21.0 | 1.03 | 0.0 | 0.00 | 0.21 / 0.22 |
| SPECCOUNTER | 62.5 / 54.5 / 47.7 / 35.3 | 67.1 | Boxer v BJJ 75.0 | Boxer | 56.0 (40.3 / 10.7 / 5.0) | 71.4 | 35.0 | 9.0 | 0.10 | 2.24 | 11.3 (78.6) | 16.6 | 1.33 | 0.0 | 0.00 | 0.22 / 0.23 |
| MUSTSCORE | 59.3 / 53.5 / 50.0 / 37.2 | 62.7 | Boxer v BJJ 69.8 | Boxer | 48.1 (31.4 / 11.6 / 5.1) | 78.1 | 47.7 | 4.1 | 0.10 | 1.39 | 12.3 (88.2) | 20.2 | 0.89 | 21.8 | 0.00 | 0.24 / 0.23 |
| MUSTSCORE_TB | 59.5 / 54.6 / 49.8 / 36.1 | 64.1 | Boxer v BJJ 70.4 | Boxer | 48.1 (31.4 / 11.6 / 5.1) | 78.1 | 51.7 | 0.1 | 0.10 | 1.39 | 12.3 (88.2) | 20.2 | 0.89 | 21.8 | 0.00 | 0.24 / 0.23 |
| STRIP | 63.7 / 60.5 / 43.7 / 32.1 | 74.2 | Boxer v BJJ 80.0 | Boxer | 64.4 (51.6 / 8.8 / 4.0) | 63.7 | 28.3 | 7.2 | 0.15 | 4.37 | 11.0 (81.2) | 16.9 | 2.88 | 0.0 | 0.00 | 0.19 / 0.20 |
| FINAL | 47.8 / 53.4 / 53.4 / 45.5 | 51.1 | Wrestler v Boxer 58.1 | Kickboxer | 60.2 (44.3 / 8.9 / 7.0) | 64.5 | 39.6 | 0.1 | 0.12 | 2.96 | 10.5 (85.8) | 15.1 | 2.01 | 12.3 | 0.00 | 0.22 / 0.19 |

- **Read payoff -> sure block + hit back -> momentum -> Pressure Burst (cap 3, -1 a round, once an activation).** Momentum spent
  0.12 a bout on FINAL (ALL3_SPEC 0.10). The loop is bounded and almost inert: the hit-back is damage, not momentum.
- **More damage lands -> more finishes -> shorter bouts -> fewer Reads gained.** Reads spent 2.96 a bout on FINAL (1.39); round 3 is
  reached in 64.5% (78.1). Finishes went 48.1 -> 60.2, at the edge of the 45-60 band. The brief's stop line ("stop if finishes leave
  45-60") is crossed by 0.2. I stopped tuning there rather than add another number.
- **Must-score judging -> more decisive rounds -> a leader stalls to the bell?** Not seen. Voluntary passes in round 3 by the fighter
  ahead after two rounds: 0.22 a bout on FINAL, 0.24 on MUSTSCORE_TB, 0.24 on ALL3_SPEC (the trailer: 0.19 / 0.23 / 0.23). 12% of judge
  rounds on FINAL are decided by the tiebreak (22% on MUSTSCORE).
- One-rep trials first: one bout per lever (LOOKAHEAD v LOOKAHEAD, ORACLE v NOREAD) with the full event log, read before any counted
  row. They are in `E:/FightCamp/wt_tmp/MMACORE4/trials/`. The final's is in `docs/mmacore4/trial_FINAL.txt` (a Read Cross answered by Parry =
  a sure FULL + 4; a Sprawl FULL v a Single Leg hits back 1; the strip's tells carry no timing).

## Numbers the designer froze that I changed (patch section 0)

- **Read token counts** (frozen: "Read / reaction token counts"): Reads at the start 1 -> 2, gained a round 1 -> 2, held 2 -> 3. Why:
  the hidden card can only matter as often as a player can pay to look. Alone +4 on the oracle and +1 on the Read premium. In the stack it is
  the difference between oracle 64.3 and 65.7, and it is needed for the Read payoff to show up often enough. The reaction token (one a
  turn) is unchanged.
- **The judge's 10-10 rule** (frozen: "Judge weights"). The weights are unchanged (striker / grappler / balanced cards as v1.1). What
  changed is when a round is level: never on points alone. Damage breaks it first, then control, then momentum. A level bout goes to damage. Why:
  draws were 10.5% because the judges floor damage in thirds, so most rounds scored level. Bar 2%; now 0.1%.
- **Head health** stays at two thirds (ALL3_SPEC's D2HP, MMACORE3). It is still your call, not changed further.
- Not frozen, but the designer's numbers: the Read payoff 2 -> 4 (an MMACORE3 arm number), the new hit-back 1, the BJJ's Power 2 -> 3
  (section 11 stats), Pull Guard legal at MID (card data), and 9 card swaps across the four decks (listed above).
- Unchanged: AP and activations per round, the order of activations, stamina recovery, the momentum cap and generation, the judge weights.

## Check and regression

- `node proto/mmaduel/engine/check_v13.mjs` -> MMACORE4 CHECK: 17/17 (`docs/mmacore4/check_v13.txt`). There is one test for each lever's rule
  (flag on v off, the bots price it), the final ruleset loads from rules_v13.json and its decks validate, the eleven machine gates pass on it, the
  always-Read-first plans stay below thinking on the final rows (best 45.3, 7.6 below LOOKAHEAD), every flag defaults off, and the v12 trial is unchanged.
- `node proto/mmaduel/engine/validate_v13.mjs` -> 11/11 on the final ruleset (`docs/mmacore4/validate_v13.txt`). It notes that the Boxer
  and the BJJ hold no anti-entry card (informational; the gate passes).
- Unchanged: check.mjs 33/34 (T020, the kit-data contradiction, as before), check_v11.mjs 35/35, check_v12.mjs 33/33,
  validate_v12.mjs v12 11/11, `v12/run.mjs trial --rules v12` identical to `docs/mmacore3/trial_v12.txt`.

## Files

- `proto/mmaduel/engine/v12/`: flag-gated branches only (odds: SPECX, COVERWEAK, COVERCAP, MISFIT; resolve: the same + COVER1,
  SPECCOUNTER; bots: the bots price each lever, TELLBAND / TELLHIDE beliefs; view: TELLBAND / TELLHIDE; turn / sim: must-score;
  vmodel: an optional content object). Default off, default log unchanged.
- `proto/mmaduel/engine/v13/`: `run13.mjs` (runner), `arms.mjs` (every arm), `content13.mjs` (loader for any content file and rules_v13.json),
  `make_content13.mjs` (deck / card / stat patches), `judge13.mjs` (must-score + tiebreak), `stats13.mjs` (loop counts),
  `tables13.mjs`, `screen13.mjs`, `pick_top.mjs`, `write_rules13.mjs`, `final.mjs`.
- `proto/mmaduel/engine/rules_v13.json`, `content_v13.json`, `check_v13.mjs`, `validate_v13.mjs`.
- `docs/mmacore4/`: `tables.md` (every table, every gate column), `screening.md`, `check_v13.txt`, `validate_v13.txt`,
  `trial_FINAL.txt`, `regress_check.txt`.
- Run: `node proto/mmaduel/engine/v13/run13.mjs pairs|premium|top|grid|policies|trial --arm NAME | --final [--content f --decks v13]`.
  Then: `node proto/mmaduel/engine/v13/tables13.mjs`.

## Notes from the run

- Decided without asking: every lever is a new rule flag that defaults off, measured on ALL3_SPEC's seeds; the values were chosen by me
  (cover -2, specialist +2, misfit +2, Reads 2/2/3, counter 1-3, payoff 3-4). Once the eight levers of the brief failed alone, I
  added TELLHIDE (the owner's own ?-strip design hides the timing; the brief's TELLBAND does the opposite and measured worse) and SPECCOUNTER.
- The must-score tiebreak order is the brief's (damage, then control, then momentum). It favours strikers by about 3 points (strikers v
  grapplers 59.1 -> 62.7 on MUSTSCORE). The deck changes carry that.
- PC: the watchdog was run before every job (108 readings: GREEN at first, then AMBER on 89 for E: free space at 19.7-19.8 GB, under the 20 GB line; never RED; CPU 41-54 C, 41-44 C on 101 of 108). The row files take 1002M on E: (E:/FightCamp/wt_tmp/MMACORE4, outside the repo; safe to delete once read). At most two of my node processes
  ran at a time. A duplicate Read-row job (identical to a screened file, same seeds) was stopped to keep it at two. Lane A's first
  fixed-plan job was stopped and replaced by MMACORE3's identical file (same seeds and rules). FINAL2 / FINAL3 were run to n=500 and rejected.

MMACORE4 DONE
