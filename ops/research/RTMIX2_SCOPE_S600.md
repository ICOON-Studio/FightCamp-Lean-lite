# RTMIX2 - the mix, fix round after the first critic (S600, 5 Dec 2026)

Kind: probe-first rules round, JS only (proto/twohands/rt/, tools/rt/). Model: claude-opus-5-5. Discipline: boxing, real-time mix.
Verdict this work follows: Kalli's critic of RTMIX1 (ops/research/RTMIX1_CRITIC_BRIEF_B_KALLI.md): **BALANCE 4, DEPTH 4** (bar 7;
no fun score - not played). Her first line is about OUR INSTRUMENT: "The bars are too loose ... most of the others let a failed plan
pass." Checked in the code: `evade only (bar < 55)`, `stance only (bar < 40)`, `hands off (bar 10-30)`. RTMIX1 "passed every bar at
round 15" because the bars could not read red.

## METHOD (S600, the mix)
THE MIX IS MEASURED AGAINST BARS A FAILED PLAN CANNOT PASS. `node proto/twohands/tools/rt/rt_probe.mjs probe=bars bars=2 n=360`
prints BAR2 PASS / FAIL lines; today 12 FAIL. No new rule, button or page layer goes into the mix until that list is worked
down by NUMBERS in rt_data.mjs (one lever at a time, the control row printed first), and no critic round is run on a build that
still fails bars=2. The owner's play notes always come first and are never overruled by a critic's number.

## Today's red list (bars=2, n=360, v0.599.5)
| bar | today | bar | what it means |
|---|---|---|---|
| bouts ending early, reader v reader | 40.8% | under 25 | power ends fights instead of winning rounds (Iron 58%, Ghost 49%) |
| hands off (press nothing) | 16.7% | under 10 | the left-alone favourite punch carries a man who does nothing |
| evade only | 34.4% | under 15 | one defence button wins a fight in three |
| evade only v a feinting man | 74.4% | under 40 | the feint does not punish the evade it is there to punish |
| stance only | 29.2% | under 15 | standing in Box and never punching wins too often |
| reaction 0.35 s v 0.60 s (fast man's share) | 36.7% | 45-55 | the slow man loses: hand speed decides, against his rule |
| Iron v Ghost | 74 | pair 38-62 | a broken pair inside a healthy-looking overall (55 / 44 / 44) |
| Silk v Ghost | 32.5 | pair 38-62 | borderline, re-read after the Iron fix |
Passing: reader v reader 48.3, turtle 0.6, spam 1.1, combos 57.5, each fighter overall 42-58.

## Her claims, checked against rt_data.mjs (S600)
- Refill makes Box solved: CONFIRMED in kind. Code: refillLong 8, refillIn 5, stance refill -1 / 0 / +1 -> Box at long 9 a second
  against a jab bill of 1.1 a second; a Cross (10) is paid back in 1.1 s. (She used 8 / 5; the conclusion holds.)
- Evade cost 10, cooldown 6: CONFIRMED. Hurt at 26 head damage in 3 s: CONFIRMED. Iron power 1.12: CONFIRMED; overhand 19 x 1.12 x
  1.30 (three openings at 0.10) = 27.7 > 26: ONE PUNCH HURTS - confirmed by arithmetic on the code's numbers.
- Late block 40% off, early 75% off: CONFIRMED. Jabs score 0 with the judges: CONFIRMED (tally.jab 0).
- Chained punch at 60% wind-up, reveal at 25%: CONFIRMED -> about half a second to block a chained Cross late.
- NOT CHECKED (her inferences): a wrong-height early block's damage; who wins the range when stances disagree.

## Levers, in this order (one at a time; each row = control + the change; 4 seeds x 360)
1. EARLY ENDINGS + Iron: hurt.dmg 26 -> 30 / 32; Iron power 1.12 -> 1.08 / 1.05. Bars: early endings under 25, Iron v Ghost 38-62,
   every fighter 42-58.
2. THE STAMINA ECONOMY: refillLong 8 -> 5 / 4 / 3, refillIn 5 -> 3.5 / 3 / 2.5 (keep the stance +1 / 0 / -1). Bars: stance only under
   15; reading bots' time in Box under 50% (today 65%); a man under tiredAt in 10-25% of the seconds (print today's first).
3. EVADE: cost 10 -> 14 / 18, cd 6 -> 8 / 10; then feint: a drawn evade gives the feinter a punish window (rules + bot), only if the
   numbers alone leave "evade only v feinter" over 40.
4. LEFT ALONE: auto.every 4 -> 6 / 8, or the favourite thrown only when he is hit clean. Bar: hands off under 10 - but a player who
   stops pressing for 5 s must not be helpless (print his damage taken a round, before and after).
5. REACTION: combo.wind 0.6 -> 0.7 / 0.8 and a floor of 0.85 s between a chained punch's reveal and its landing. Bar: fast v slow 45-55.
6. ONLY THEN the judges (1 point per 3 clean jabs) and the late block (40 -> 30 / 25): both change what a round is worth - last.
NOT in this round (her "missing" list; each is a new mechanic and needs its own greybox probe + his word): the COUNTER window, two
evades, the habit strip, paid Step-in / Step-off, a rebuilt clinch, Spend for openings.

## First rows, run by S600 (n=360 a row, `tune=` override, one summary line a row) - READ BEFORE THE LEVERS ABOVE
`tune=<path>:<value>,...` in rt_probe.mjs overrides a number for one run (F.<fighter>.<key> for a fighter). Rows:
| row | fails | early | hands off | evade only | stance only | fast v slow | combos | S-I / S-G / I-G | overall S / I / G |
|---|---|---|---|---|---|---|---|---|---|
| control (v0.599.5) | 12 | 40.8 | 16.7 | 34.4 | 29.2 | 36.7 | 57.5 | 56 / 32 / 74 | 44 / 55 / 44 |
| hurt.dmg 30 | 13 | 41.7 | 16.7 | 37.2 | 29.7 | 35.8 | - | - / 34 / 78 | 47 / 55 / 43 |
| hurt.dmg 32 | 14 | 41.1 | 16.7 | 38.3 | 30.3 | 35.3 | - | - / 36 / 78 | 47 / 56 / 42 |
| hurt 32 + Iron power 1.08 | 13 | 32.8 | 16.9 | 38.9 | 33.1 | 35.6 | - | 71 / 36 / 66 | 53 / 44 / 52 |
| hurt 32 + Iron power 1.05 | 13 | 28.9 | 17.5 | 39.2 | 33.3 | 36.4 | - | 75 / 36 / - | 55 / 32 / 56 |
| hp.head 295 | 12 | 21.9 | 16.9 | 30.3 | 16.7 | 32.8 | 56.4 | 62 / 26 / 66 | 44 / 48 / 49 |
| hp.head 305 | 11 | 15.8 | 17.8 | 29.2 | 11.4 | 31.1 | 52.8 | 55 / 26 / 56 | 40 / 46 / 59 |
| hp.head 315 | 8 | 8.9 | 17.5 | 28.6 | 9.2 | 30.8 | 50.3 | 53 / 32 / 46 | 42 / 46 / 58 |
| hp.head 330 | 9 | 3.6 | 16.7 | 27.2 | 9.2 | 31.9 | 46.1 | 46 / 34 / 49 | 40 / 50 / 62 |
| hp.head 380 | 9 | 0 | 20.3 | 25.3 | 9.2 | 30.3 | 53.3 | 52 / 31 / 44 | 41 / 45 / 58 |
| kd.max 4 | 7 | 1.4 | 16.7 | 34.4 | 29.2 | 38.1 | 57.2 | 56 / 34 / 56 | 45 / 46 / 53 |
| head 305 + evade 16 / cd 9 | 9 | 20.8 | 18.1 | 44.4 | 15.6 | 29.7 | 52.5 | 48 / 52 / 58 | 50 / 54 / 44 |
| head 305 + evade 18 / cd 10 + combo.wind 0.8 | 13 | 23.6 | 23.6 | 32.2 | 19.4 | 29.2 | 45.8 | 46 / 62 / 78 | 54 / 66 / 34 |

What the rows say (Claude):
1. THE HURT THRESHOLD IS NOT THE LEVER (Kalli's lever 3 is wrong): 26 -> 32 leaves early endings at 41%. Bouts end early by
   ATTRITION to three knockdowns - head health is a cliff: 280 = 41%, 295 = 22%, 305 = 16%, 315 = 9%, 330 = 4%. Lever 1 is hp.head
   (about 300-310) and the bar now has a floor (8-25: a fight nobody can stop is not Puncher's Chance).
2. Iron's wins ARE his stoppages: cut his power and he falls to 32-44 overall. He needs a way to win rounds (lever 6, the judges)
   before his power comes down.
3. More head health also fixes "stance only" (29 -> 9-11) for free; it makes Ghost the strongest (58-62) and weakens combos (50-53).
4. A DEARER EVADE MAKES "EVADE ONLY" STRONGER (34 -> 44): that plan does not live off the evade, it lives off the LEFT-ALONE fight
   (hands off = 17%) while the dearer evade hurts the reading bot more. Lever 4 (auto) comes BEFORE lever 3 (evade).
5. THE REACTION ROW IS NOT WHAT KALLI READ: the row is the FAST man's share - the 0.35 s reader wins 31-37% against the 0.60 s one.
   Slow hands win. In rt_bots.mjs a faster reader "sees" sooner and so EVADES more (line 45: any seen punch when stamina is over 55).
   So either evading as the reader does it costs more than it saves, or the row measures a bot quirk. Before it is a bar: a control
   arm (the same two speeds with the reader's evade off) and a count of evades / stamina spent a round for both.
6. THE REACTION ROW, CONTROLLED (`probe=react`, n=360; rt_bots.mjs reader got `noEvade` / `evHeavy` options for it):
   | evade habit | fast 0.35 wins | fast: takes clean / his punches blocked | slow: takes clean / his punches blocked | cards fast v slow |
   |---|---|---|---|---|
   | as shipped | 36.7% | 1.5 / 40.4 | 2.1 / 43.0 | 23.1 v 23.6 |
   | heavy punches only | 37.2% | 1.5 / 40.9 | 2.2 / 43.5 | 23.5 v 24.0 |
   | never | 37.8% | 2.1 / 39.9 | 3.2 / 43.1 | 21.1 v 21.5 |
   NOT the evade (same loss with evades off), not volume (both throw the same), not the Box block drain (boxBlockDrain 0: 38.1%).
   The fast man takes FEWER clean punches and blocks MORE and still loses 62%. What the table does show: about 40 of every 42 power
   punches are BLOCKED, and all of them late (the height shows at 25% of the wind-up, before either bot can have a block up), so
   every punch scores 1 and passes 60%: between two reading men defence is automatic and the bout is a coin flip on attrition
   (cards 23.1 v 23.6). That is Kalli's "late block: one answer, depth 3" in numbers, and it is the first thing to fix in DEPTH:
   an early block must be reachable by a READ (a habit strip, or the height shown later for some punches), else there is no read.
   Still open: why the coin leans to the slow man (suspect: refill is halved while a block is held - rt_rules.mjs line 138 - and
   the fast man holds it 0.25 s longer on each of ~45 punches). One row with that 0.5 made a number settles it.
ORDER NOW: (a) understand the reaction row, (b) hp.head, (c) the left-alone fight, (d) refill, (e) evade + feint, (f) judges, Iron.

## Feedback loops
- Less refill -> more tired men -> slower wind-ups (tiredSlow 1.15) -> more punches land on them -> more Hurt -> MORE early endings:
  do lever 1 first and re-read early endings after lever 2; stop if they rise 5 points.
- Dearer evade -> more punches land -> more Hurt -> early endings again; and evade-shy bots block more -> more late blocks -> the
  judges' late-block point matters more: print the share of answers (early / late / evade / none) on every row.
- Higher Hurt bar -> fewer knockdowns -> longer bouts -> more decisions -> jabs at 0 points starve the boxer: watch Silk's overall.
- Weaker left-alone -> a real player who pauses loses faster -> he presses in panic: a page concern, measured as damage a round.
One-rep trial first: `probe=trial` with the change, one printed bout, read before any sweep.

## Owned files
proto/twohands/rt/rt_data.mjs (numbers), rt_bots.mjs only if a bot must use a changed rule, tools/rt/rt_probe.mjs (rows, a `tune=`
override so rows run without editing the data file), docs/rtmix2/, docs/RTMIX2_RESULT.md; version.js + changelog line when a
number goes live. Nothing in rt_ui.js / rt.html (no page layer). Main checkout, commit by pathspec.

## Test command
node proto/twohands/tools/rt/rt_probe.mjs probe=bars bars=2 n=360   (ends "RTMIX2 BARS fails=<n>" then "RTMIX1 BARS DONE")

## Contract
- OWNS: proto/twohands/rt/rt_data.mjs, proto/twohands/tools/rt/rt_probe.mjs, docs/rtmix2/, docs/RTMIX2_RESULT.md
- RED_TEST: node proto/twohands/tools/rt/rt_probe.mjs probe=bars bars=2 (12 FAIL on main today)
- REGRESSION: the same command; node --check on every file touched
- VISUAL: none (numbers only; the page is his to play)

## Prior research
`python ops/Tools/prior_research.py real time mix cast skills cooldown`: docs/RTMIX1_RESULT.md (15 probe rounds, his first play),
project_realtime_skillbar_idea_s599 ("Only the mix"; "my ideas are not rules"), ops/research/RTFIGHT1_CRITIC_BRIEF_JOHN.md /
_DOLA (draft 1 failed 5.0 / 5.6), METHOD S595 CORNER3 ("the size of a bonus is a lever before the choice of it"),
feedback_thinking_not_guessing_s585, feedback_fun_rated_after_play_s596 (no fun score).

## What would a human do?
A designer whose test suite passed everything and whose first outside critic scored 4 fixes the suite first, then moves the
numbers the suite now flags, and only then asks for new buttons.

## Prefab check
The probe, the bot kinds (reader, handsoff, turtle, evade, spam, stance, feinter) and every lever above already exist as data.

## Acceptance
docs/RTMIX2_RESULT.md: the control row, each lever's rows, the final bars=2 list (target fails=0; say plainly which bar could not
be reached by numbers and why), the feedback-loop reads, the numbers turned live with the version line, a short "For the owner"
paragraph. Then the two critics again (Kalli's brief + docs/rtmix1/CRITIC_BRIEF_A.md, both updated with the new numbers), bar 7.
Print RTMIX2 DONE.
