# KICKBAL1 - kickboxing balance from the owner's review: the Teep, the leg bar, the corner, the press, the Head Kick (S600)

Task: ops/research/TASK_KICKBAL1.md. Branch `kickbal1` off origin/main e85a6575d (LOCK1AP merged: TUNE.clinchUp 25 present).
Worktree E:/FightCamp/wt/kickfight2. NOT merged, nothing ON: no file under proto/twohands/core, scripts/ or tests/ changed.
Prior research followed: LOCK1A's method (a scratch copy of core, switches at 0 = main, bars on both bot levels, a one-rep trial
first), KICKFIGHT3's premium instrument (the reader v every fixed answer), memory feedback_bars_must_search_s600 (search for the
best FIXED plan before any bar counts).

**Verdict: the best set (F) clears every balance bar but one. The read premium is +2.5 on F, and +5.9 on F + KICKFIGHT3's
round-3 rules, against a bar of +6. The two critics were not run (no seat without his API credit). Hence KICKBAL1 FAILED below.
The set is ready to port. The port list is at the bottom.**

## How it was measured
- Probe: `proto/twohands/tools/kickbal1/kickbal1_probe.mjs` on a scratch core (main + `docs/kickbal1/scratch.patch`, made by
  `kickbal1_setup.sh`). Population: Silk (out), Iron (press), Ghost (counter) in all six ordered pairings, the two men's kicking
  4 / 6 / 8 in turn (never identical), corners alternating. A row = 120 bouts (lv2: 60) unless marked. 95% noise at n=120 is
  about +/-9 points on a win share, so a single row near a bar is read with its second seed.
- A FIXED PLAN = one side keeps one habit (Teep whenever legal and Teep as the trade; Body / Low / Head Kick whenever legal; a low
  kick until his legs are hurt, then the head kick; press every time the window opens; bank every time), the rest of its play is
  the house bot. The other side is the house bot. "P win" = the habit side's share.
- Identity: the scratch core with every switch at 0 gives main's bouts to the hash (one-rep trial, 20 bouts, `bcbc155f` on
  both, re-checked after every switch was added: `chk_base`, `chk2_base`). Control arm: the boxing deck with the best set on =
  the boxing deck on main, hash `d93d812d` both (`c0_box`, `c1_box_S1`, `c2_box_F`).
- Everything: `docs/kickbal1/all_runs.md` (one row per run), `runs/*.jsonl` (with every counter), `runner.log`.

## 1. Baseline (main, lv1) - his findings in numbers (RED)
| row | P win | notes |
|---|---|---|
| house v house | - | styles 52.5 / 45.0 / 52.5, early 42.5, Teep opens 11.1% of Mid+Long exchanges, Jab in 35.7 / 31.0% of Mid / Long leads |
| **Teep whenever legal** | **65.0** | 78 of 120 end by BODY SHOT; the house bot answers a lone Teep with a trade (1,608 trades, 1,038 of them a Teep) |
| **Body Kick whenever legal** | **68.3** | 82 of 120 by body shot |
| Low Kick whenever legal | 59.2 | ended by legs 56.7% |
| Head Kick whenever legal | 55.4 | 69 KOs; not a trap against the house bot |
| low kick then head | 46.7 | |
| press always / bank always | 50.8 / 51.7 | the press is no edge for the house bot (his 23-0 is a man pressing a bot that will not cover) |
- Legs: hurt in 36.7% of bouts (bar 15-35), ended by legs **0%** (bar 4-12). The legCount cliff makes "hurt" come early, but
  the bar never ends a bout.
- Head Kick: 16% of a kicker's leads, damage a stamina 2.85, the lowest of the five kicks (Teep 4.55, Low 3.86). It is still
  worth throwing (spam 55%).
- Corner (the house corner): legs 0.98 / body 1.43 / head 1.43 picks a bout. Rub the ribs is not dominant for the bot.
- lv2 (60 bouts): Teep spam **70.0**, Body Kick spam **66.7**. The faults hold on the two-step bot too.
- Read premium on main (reader: LOW Step in, HIGH Block high): reader 47.5, best fixed (always Trade) 52.5, **premium -5.0**.

## 2. Each lever alone (lv1, 120 bouts, the rows it is meant to move)
| lever (switch) | base row | the fixed plan it targets | kept? |
|---|---|---|---|
| Teep hit 86 -> 78 | Teep opens 9.8 | Teep spam 62.5 | no |
| **Teep hit 86 -> 72** | Teep opens 9.2, styles 46 / 58 / 46 | **Teep spam 54.2** | **yes** |
| a missed Teep loses the lead (teepMissLead) | - | Teep spam 66.7 (a blocked one already loses it) | no |
| Teep at Mid only pushes (teepMid) | Teep opens 5.5 | Teep spam 10.0 (kills the card at Mid) | no - too strong, set S2 below |
| Teep cost 2 | Teep opens 5.6, press 37.5 | Teep spam 63.3 | no |
| leg slide 75/50/25 (legSlide, steps 5 / 3 / 3) | hurt 13.3, by legs 0.8 | low-then-head 43.3, low spam 58.3 | yes (with the bot below) |
| slide + bar 30 (lp 0) / 26 (lp -4) | hurt 16.7 / 25.0, by legs 4.2 / 9.2 | low spam 65.0 (lp 0) | no - a smaller bar makes low spam a fault |
| house bot prices legs (BOT.legs 0.5 -> 1, legHurt 4 -> 6) | hurt 62.5, by legs 6.7 | low spam 50.8 | yes (with the slide) |
| shin corner card 8 (cornerShin) | shin 0.14 a bout | - | yes (it is picked once legs are hurt: 1.5-1.8 a bout in the leg-kick rows) |
| Rub the ribs +3 in kickboxing (rubKb) | no move | - | yes (his ask; changes nothing measurable) |
| ribs breath 4 exchanges (kbBreathX) | no move | - | no (rubKb is enough) |
| the press costs 2 more (kbPressCost) | pressed 1.32 a bout | press spam 49.2 | **yes** |
| the press meets his cover, a stopped press hands the lead (pressCover) | pressed 0.44 a bout | press spam 45.8 | no - the bot stops pressing |
| Head Kick +15 after his Body Kick landed (headSet) | no move | low-then-head 45.0 | no - the set-up never comes up |
| Head Kick hit 56 -> 62 | Head Kick leads 18.4 | **Head Kick spam 65.8** | no - makes a fault |
| Body Kick dmg 7 -> 6 | - | Body Kick spam 60.8 | yes, with hit 70 |
| house bot prices body (BOT.bodyKb 1.2 / 1.6) | early 55.8 / 81.7 | Body Kick spam 78.3 / 77.5 | no - worse |
| **a repeated kick is read (kickRep 15)** | in the set below | Body Kick spam 61 -> **50** | **yes** - see 3 |

## 3. The sets
S1 = Teep hit 72 + Body Kick 6 / 70 + leg slide + bot legs + press +2 + shin 8 + ribs 3. It passed everything on lv1 except
Body Kick spam: 60.4 / 61.7 (seeds 1 / 2). With Body Kick hit 66 it was 64.6, and keeping Rub the ribs at 5 gave 61.7. The card's
numbers were not the cause. The spammer keeps the lead every time his kick lands, and at Long the house bot's only answers are a
Head Kick trade or a block. So one rule went in against any spammed kick, and it is a read: **kickRep 15** - the defender's block,
check, slip / roll and Step in are 15 better against the same kick the man threw on his last lead ("his rhythm is predictable").
It rewards mixing the kicks and punishes every one-kick habit at once.
S2 = S1 with the Teep at Mid only pushing in place of hit 72. Teep spam 11.7, the Teep is no longer a tool at Mid (dmg a stamina
1.88), press spam 61.7 in its row. Not chosen.

### The best set F = S1 + kickRep 15
`card.teep.hit:72, card.bodyk.dmg:6, card.bodyk.hit:70, legSlide:1, legStepS:5, legPunchS:3, legHitS:3, bot.legs:1,
bot.legHurt:6, kbPressCost:2, cornerShin:8, rubKb:3, kickRep:15`

| bar | target | lv1 (seed 1 / seed 2) | lv2 (60 bouts) | |
|---|---|---|---|---|
| no fixed plan over 60% | <= 60 | Teep 52.5 / 41.7, Body 50.0 / 44.2, Low 35.0, Head 34.2, low-then-head 29.2, press 50.0 | Teep 51.7, Body 38.3, Low 33.3, press 61.7 / 40.0 (pooled 50.8), bank 45.8 | **PASS** |
| the Teep opens Mid / Long exchanges | < 35 | 8.4 / 8.2 | 9.0 | PASS |
| the Jab keeps a share at Mid / Long | real share (main 35.7 / 31.0) | 39.4 / 31.9 and 39.4 / 34.4 | 32.1 / 27.1 | PASS |
| legs hurt | 15-35 | 30.8 / 27.5 | 26.7 | PASS |
| ended by legs | 4-12 | 8.3 / 5.0 | **0 of 60** | lv1 PASS, lv2 miss (small sample) |
| styles out / press / counter | (45-55) | 48.8 / 46.3 / 55.0 and 51.3 / 48.8 / 50.0 | 42.5 / 47.5 / 60.0 | lv2 counter high, inside the +/-12 noise |
| reading his kicks pays | +6 | **+2.5** (reader 55.4, best fixed Step in 52.9; trade 40.0, body 45.0, back 39.2, head 38.3, roll 33.8) | - | **MISS** |
| boxing deck unchanged | identical | hash d93d812d = main | - | PASS |
| loops: clinch share of answers / ending early | clinch inside LOCK1AP's bar; early not +5 | 2.5 / 38.3 and 45.0 (main 42.5) | 2.6 / 38.3 | PASS |

The read premium with KICKFIGHT3's round-3 rules on top (`inHeight:1, wrongHeight:1, kickBackNoCtr:1, checkD:6`, F+r3):
reader **54.2**, always Step in 48.3, trade 43.8, head 42.1, back 36.7 -> **+5.9** (KICKFIGHT3 measured +5.4 on main). Body and
roll were not re-run under F+r3 (under F alone they were 45.0 / 33.8, and wrongHeight only lowers a wrong-height block). F+r3
base row: styles 43.8 / 53.8 / 52.5, legs hurt 30.0, by legs 6.7, early 41.7: the r3 rules keep F's bars. Its fixed kick plans were
not re-run. To pass +6 the next round needs n=480 a policy on F+r3 (KICKFIGHT3's note: +/-6 at n=480), or Step in's price
against a HIGH kick from Mid (KICKFIGHT3's next lever).

## 4. The three kickboxing house fighters (PROBE fixtures, not shipped)
`kickbal1_probe.mjs fix=1`: each against Silk, Iron and Ghost (kicking 6), both corners, 10 bouts a pairing and corner (30 a fighter).
Habit = 60% of his leads drawn only from his signature plans (the bot still weighs them), the rest the house bot.
| fighter | attributes | habit | main | F |
|---|---|---|---|---|
| Chopper, low-kick specialist | press; power 7, speed 5, timing 6, defence 6, chin 7, body 6, cardio 6, kick 8, legs 7 | leads that hold a Low Kick | **73.3** | 63.3 |
| Pointer, teep-and-points man | out; power 4, speed 7, timing 7, defence 7, chin 5, body 5, cardio 7, reach, kick 7, legs 5 | opens with Teep / Jab / Stiff Jab at Mid-Long | 43.3 | 46.7 |
| Plum, clinch-and-knees man | press; power 6, speed 5, timing 5, defence 6, chin 7, body 8, cardio 7, kick 5, legs 6 | steps in, Knee at Close; clinches half the leads he can | 53.3 | 40.0 |
Against them on F: Teep opens 14.2% of Mid+Long exchanges (Pointer's habit; under 35), legs hurt 27.8, ended by legs 7.8,
clinch 11.7% of answers (budgeted clinch <= 45). Chopper is still the strongest at 63.3 (+/-17 at n=30). With kick 8 he should be:
he is the house's hard opponent, and kickRep makes his one-kick habit readable. The pool men score 56.7 / 43.3 / 50.0 against them.

## 5. Findings for the screen (not my files: KICKUI1's list)
- The corner card he saw labelled LEGS is the STAMINA pick (`CORNER.legs`). In the code it also gives 5 legs back
  (`cornerLegs 5`), but the card only says stamina. With F the stamina pick gives no legs and a separate 'shin' card does: the page
  needs a fourth corner card in kickboxing, "Shins: +8 legs".
- "1 MORE LOW KICK = HURT" comes from `legCount 2` (two low kicks, checked ones count too: `checkCounts 1`). Under legSlide
  hurt = half the bar and `legCount` is not read. The page must read `hurtLegs` / `legStep` and show the four steps, never the
  count.
- The Teep "95%" he saw = 86 base + 4 kicking (6) + speed. With hit 72 the same man shows about 80.

## 6. Port list (the next task: both homes, then the fixtures)
JS (proto/twohands/core) - apply `docs/kickbal1/scratch.patch` (it is made on LF copies: `kickbal1_setup.sh` shows how), then set
the values ON and drop what is not kept:
1. fight4_rules.mjs CARDS: teep.hit 86 -> 72; bodyk.dmg 7 -> 6, bodyk.hit 74 -> 70.
2. TUNE new, ON: legSlide 1, legStepS 5, legPunchS 3, legHitS 3 (`legStep(f)`, `hurtLegs` under the slide, `backP`, `odds` kick hit and
   heavy-punch hit); kbPressCost 2 (`pressCostOf(G)` in `punch` and `advance`); cornerShin 8 (pick 'shin' in `cornerGives`,
   `cornerAuto`, `doCorner`; the stamina pick stops giving legs); rubKb 3 (`cornerGives` body in a kickboxing bout); kickRep 15
   (`odds` stop, `inP`, `finish` sets `repKick` for the leader).
3. fight4_bots.mjs: BOT.legs 0.5 -> 1, BOT.legHurt 4 -> 6; `quick` and `chooseReact` use `pressCostOf`.
4. Leave OUT of the port (probe only): teepMissLead, teepMid, kbBreathX, pressCover, headSet, BOT.bodyKb, BOT/HOOK.leadFilter.
   KICKFIGHT3's r3 switches (inHeight, wrongHeight, kickBackNoCtr, checkD 6) go in only if the next round confirms +6.
5. fight4_check.mjs: one check per new switch (0 = today, N = the effect), like LOCK1AP's clinchUp check.
GDScript (scripts/rules/fight4): F4Data.gd (CARDS, TUNE keys, BOT), F4Core.gd (odds: kick hit, heavy punch, the kickRep stop;
backP, inP, hurtLegs, legStep), F4Kick.gd (leg helpers), F4Rules.gd (punch press cost, advance, the press window), F4Finish.gd
(repKick), F4Corner.gd (shin, rubKb, the stamina pick without legs), F4Bot.gd / F4BotSim.gd (worth legs, quick, reserve press).
Then `node proto/twohands/tools/fight4_dump.mjs` (every set), re-make tests/data, the match tests, version.js.
Page (fight4.html and the .exe screen): the shin corner card, the legs meter in four steps, no count warning. That is KICKUI1's
screen work and goes after the rules.

## Critics (not run)
Two fresh critics (BALANCE and DEPTH only, bar 7, list to 10, drawn 10/10) - brief ready: `docs/kickbal1/critic_brief.md`. Not run:
this worker has no critic seat except the owner's API credit (sdk_run.py), and spending it is his call. Run them on this branch
before the port is merged.

## What failed / what I would do next
- The read premium: +2.5 on F, +5.9 on F+r3 (bar +6). Next: F+r3 at n=480 a policy, and Step back's price against a HIGH kick
  from Mid (KICKFIGHT3).
- lv2 ended by legs 0 of 60: re-run at 120 bouts with the port.
- The Head Kick "trap" is a screen problem, not a number: spam 55% on main, and +6 hit makes it a fault. He feels it because it
  must go last and is the card most often cancelled. Show the chance it gets thrown (the cards before it must land or be
  blocked, not slipped or traded into).

## Files
proto/twohands/tools/kickbal1/kickbal1_probe.mjs (the probe), kickbal1_agg.mjs (the table), kickbal1_setup.sh (the scratch core);
docs/kickbal1/scratch.patch, run.sh + q*.txt (every queued job), runs/ (every row: .jsonl + .log), runner.log, all_runs.md,
trial.log / trial_main.log (the one-rep trial on both cores), critic_brief.md.

## RESULT lines
- RESULT: node proto/twohands/tools/kickbal1/kickbal1_probe.mjs n=20 seed=1 only=baseline pairs=1 -> KICKBAL1 DONE (124 s), hash bcbc155f = main's core
- RESULT: fixed-plan search on main lv1 -> Teep spam 65.0, Body Kick spam 68.3 (faults, RED); lv2 70.0 / 66.7
- RESULT: best set F lv1 -> every fixed plan <= 52.5; lv2 <= 51.7 (press pooled 50.8); legs hurt 27.5-30.8, ended by legs 5.0-8.3
- RESULT: boxing control arm with F -> hash d93d812d = main (identical)
- RESULT: read premium F -> +2.5; F + KICKFIGHT3 r3 -> +5.9 (bar +6): miss
- RESULT: git status -> no change under proto/twohands/core, scripts/, tests/

KICKBAL1 FAILED: the read premium reaches +5.9, not +6 (F + KICKFIGHT3's round 3; +2.5 on F alone), and the two critics were not
run. Every other bar passes on the best set F, and the port list is ready (section 6).
