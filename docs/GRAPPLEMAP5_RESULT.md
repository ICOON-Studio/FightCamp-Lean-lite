# GRAPPLEMAP5 - round 5 of the map of positions (S596)

Brief: ops/research/TASK_GRAPPLEMAP5.md. Rules: proto/twohands/core/fight4m_{data,map,rules,bots,sim,mapcheck}.mjs. Every change is a
switch in `MAP_R5` (fight4m_map.mjs), put on by the sim's `map=1` over round 4's `MAP_TUNE`; `map=1 r4=1` runs round 4 exactly (checked:
same output byte for byte at n=2, and with every round-5 key at 0). `TUNE.map` stays 0 by default. No boxing rule touched, no page, no Godot.
Runs: ops/research/s596_grapplemap/r5/ (final_l1/_l2 = n 30, seeds 41-44, habits and lines on; p1-p8 tuning rounds; g1-g6 = round 4 + one
group; aggregator agg5.mjs). Round 4 control: ops/research/s596_grapplemap/r4/final_*.

## 1. Each change and its effect
Attribution: round 4 plus ONE group of round 5, level 1, 4 seeds (g1-g6), against round 4 itself (Hands 47.6, Blade 45.2, Anvil 53.3,
Vine 54.0; Hands v Vine 35.8, Blade v Vine 46.1; Guard + hold 44.7).

| group (brief step) | what it is | Hands / Blade / Anvil / Vine | Hands v Vine / Blade v Vine | Guard + hold |
|---|---|---|---|---|
| 1 The Guard is a fight | free Ground Punch after a won Pass out of Guard; 2 quiet Guard exchanges = 1 point to the top man; Break Grips (top: his Triangle / Kimura -20, Pass +10 next exchange) | 47.6 / 44.6 / 54.2 / 53.6 | 37.1 / 46.5 | 44.7 |
| 2 Counters cost what they stop | 1 + stop/30 stamina; a failed counter gives the way +15 and a crit | 48.3 / 42.4 / 51.9 / 57.4 | 37.1 / **39.0** | 45.1 |
| 2 The hold | Defend names arm or neck (wrong one stops nothing); Switch (Triangle / Rear Choke -> Arm Lock, Kimura -> Triangle in Guard), lock kept | 50.3 / 45.2 / 49.7 / 54.9 | 36.1 / 45.4 | 45.6 |
| 3 The door | Pull Guard at Close / Mid v Sprawl or Knee: stopped 50%, he lands under Side; Triangle 51 -> 46; won Stack -> Side + free Ground Punch | 48.7 / 45.2 / 51.5 / 54.7 | 35.0 / 45.6 | **40.3** |
| 3 Style bottoms | kicker's Up Kick (Guard bottom lead, landed: his Get Up +20); boxer's Punch from Below as a lead (landed: top man's Pass -15) | 48.8 / 45.2 / 52.2 / 53.8 | **38.5** / 43.7 | 44.4 |
| 5 Dead ways cut | Get Up from Back / Knee on Belly / Half, Take the Back from Side, Arm Triangle gone; Push the Knee added (Knee on Belly bottom -> Side, 75) | 47.0 / 44.3 / 53.0 / 55.6 | 36.7 / 43.5 | 44.9 |

Each group alone is mild; together they tilt toward Vine (the counter price alone costs Blade v Vine 7 points). Tuning rounds p1-p8
(all four seeds each) then changed, in order of what they bought:
- **Counter price rounded DOWN** (a 50% counter costs 2, not 3) and **a failed counter crits only a way that moves, never a hold**
  (p4): Vine's holds stopped being free crits; Blade v Vine 39 -> 40.
- **A plain Defend beside every named counter** (1 stamina, 15 weaker v a shown way that moves, nothing extra on a miss; p5-p6): the
  counter is now a choice, not the only click - at level 2 Crossface 81 -> 38%, Hide the Arm 59 -> 10%, Knee Shield 69 -> 27% of offers.
- **Fewer holds from Guard**: Triangle -9 and Kimura from Guard -12 in all (Kimura -4 / -8 tried), the Escape unchanged (60 tried
  and dropped: it made the holds finish more but cost Hands); a Triangle / Kimura from Guard that fails on its own dice opens the guard (top man in Half).
- **Take the Back from Mount -6, Knee on Belly from Side -4** - each went over 70% of its place once its neighbour was cut.
- **The Guard fight only against a guard player** (p8): Break Grips is in the hand only over jiu-jitsu 6+, the free Ground Punch after
  a Pass only out of a jiu-jitsu 5+ man's Guard. Against the boxer's or kicker's Guard both made Anvil a stronger passer than it was
  meant to be: Blade v Anvil had fallen 51 -> 38 (one-off probes, n 60 x 4 seeds: the cuts and the pass hit each worth 3-7 points). p8: 43.6.
- **Quiet-guard point**: the man underneath must lead NOTHING (a strike from underneath counts as work) - otherwise a boxer underneath
  gave points away while punching.
- Probed and NOT kept: the wrong-limb Defend at half strength instead of zero (`mapZoneHalf`, off): Hands v Vine 36.6 -> 39.5 at
  level 1 but 45.3 -> 45.6 at level 2 (noise); the switch stays in the code, off.
- Step 4, one source: CUT_GRAPH.md section 4 is now generated from `WAYS` by `node ops/research/s596_grapplemap/gen_table.mjs --write`
  (39 ways, cut and switched-off ways listed); the page-v-code gaps MMACRIT5 A named are fixed in the words (a strike after a way must be
  legal where you START; only a way that moves keeps the lead when it fails on its own dice; Stand Up from Guard -15 and 2 stamina;
  the Arm Drag's +10 is for grapple cards only; the counter price written out). Section 9 of CUT_GRAPH lists round 5.
- Step 6, the clinch map: NOT done - steps 1-5 do not hold their bars (below). It is the next step after the striker-v-Vine balance.

## 2. The bars (n 30 a pairing a seed, seeds 41-44, habits and lines on, map on; round 4 = `map=1 r4=1`; round 5 = r5/final2_*, after the two fixes in section 3)
| share | round 4, L1 | round 5, L1 | round 4, L2 | round 5, L2 |
|---|---|---|---|---|
| style hands | 47.6 | 45.4 | 51.4 | 46.2 |
| style blade | 45.2 | 41.6 | 44.7 | 45.5 |
| style anvil | 53.3 | 54.4 | 51.0 | 49.2 |
| style vine | 54.0 | 58.6 | 52.9 | 59.1 |
| pair hands v blade | 61.7 | 57.7 | 62.9 | 55.2 |
| pair hands v anvil | 45.2 | 44.0 | 49.0 | 52.7 |
| pair hands v vine | 35.8 | 34.6 | 42.3 | 30.6 |
| pair blade v anvil | 51.3 | 41.9 | 53.6 | 50.7 |
| pair blade v vine | 46.1 | 40.6 | 43.3 | 41.0 |
| pair anvil v vine | 56.3 | 49.0 | 55.6 | 51.0 |
| guard+hold | 44.7 | 39.3 | 46.6 | 40.7 |
| runs no way % | 35.2 | 36.2 | 35.6 | 36.8 |

| bar | round 4, level 1 | round 5, level 1 | round 4, level 2 | round 5, level 2 |
|---|---|---|---|---|
| Early endings 25-40% | pass: 26.9 | pass: 27.2 | pass: 27.1 | pass: 29.3 |
| Styles 45-55 | pass: hands 47.6, blade 45.2, anvil 53.3, vine 54.0 | MISS: hands 45.4, blade 41.6, anvil 54.4, vine 58.6 | MISS: hands 51.4, blade 44.7, anvil 51.0, vine 52.9 | MISS: hands 46.2, blade 45.5, anvil 49.2, vine 59.1 |
| Hands v Vine / Blade v Vine 40-60 | MISS: 35.8 / 46.1 | MISS: 34.6 / 40.6 | pass: 42.3 / 43.3 | MISS: 30.6 / 41.0 |
| No way over 70% of tries in its place | MISS: kob B rguard 81.1% (33.8 tries a seed) | MISS: guard T pass 77.0% (445.0 tries a seed) | MISS: kob B rguard 75.6% (38.0 tries a seed) | MISS: guard T pass 74.2% (432.8 tries a seed) |
| Guard + Guard-in-a-hold under 35% | MISS: 44.7 (guard 31.3 + hold 13.4) | MISS: 39.3 (guard 29.3 + hold 10.1) | MISS: 46.6 (guard 33.1 + hold 13.5) | MISS: 40.7 (guard 30.1 + hold 10.6) |
| Runs that win no way under 20% | MISS: 35.2 (3+ ways 9.1%) | MISS: 36.2 (3+ ways 8.5%) | MISS: 35.6 (3+ ways 8.9%) | MISS: 36.8 (3+ ways 8.4%) |
| No counter over 75% of offers | MISS: facehim 95.9 (74), turnin 91.5 (141), shrimp 90.7 (461), elbowesc 89.0 (228), kneein 84.2 (665), stack 83.7 (1214), post 83.3 (156), hooks 82.1 (106), underhook 81.9 (288), crossface 81.8 (1150), upkick 81.3 (407), kshield 66.8 (763), whizzer 61.9 (265), hidearm 59.2 (1399), drag 48.3 (466), flat 47.0 (1514), base 43.5 (168) | MISS: facehim 94.3 (106), turnin 87.1 (70), shrimp 77.3 (622), kneein 74.9 (442), elbowesc 70.8 (137), underhook 65.9 (270), stack 63.9 (1038), hooks 45.4 (194), upkick 44.0 (291), crossface 36.0 (713), post 34.0 (53), handfight 31.2 (109), whizzer 31.0 (174), drag 25.2 (151), kshield 22.5 (910), flat 20.4 (997), hidearm 10.9 (1117), base 9.0 (167) | MISS: shrimp 87.0 (316), turnin 85.7 (119), hooks 82.0 (122), crossface 81.2 (1049), post 81.2 (154), underhook 80.9 (225), elbowesc 79.4 (218), kneein 78.9 (525), upkick 77.3 (387), stack 74.7 (937), kshield 68.7 (748), handfight 59.0 (83), whizzer 58.8 (148), hidearm 58.7 (1447), drag 53.8 (465), base 48.6 (185), flat 45.9 (1761) | MISS: turnin 81.4 (70), shrimp 73.1 (513), elbowesc 67.9 (140), kneein 66.6 (329), underhook 62.6 (238), stack 60.7 (894), upkick 41.6 (245), hooks 40.5 (131), crossface 37.5 (680), post 35.4 (48), whizzer 29.5 (122), handfight 28.9 (128), drag 26.9 (175), kshield 26.5 (873), flat 20.8 (1014), hidearm 10.1 (1100), base 7.9 (152) |
| Each hold finishes 15-45% | MISS: atri 0.0% of 14, gsub 10.4% of 680, kim 10.2% of 596, rnc 7.1% of 56, tsub 3.6% of 166 | MISS: gsub 13.1% of 604, kim 9.3% of 461, rnc 9.8% of 112, tsub 6.4% of 202 | MISS: atri 0.0% of 13, gsub 9.1% of 570, kim 10.9% of 589, rnc 3.5% of 85, tsub 4.3% of 208 | MISS: gsub 17.1% of 527, kim 10.0% of 421, rnc 8.6% of 140, tsub 7.5% of 213 |
| Back 3%+ | pass: 5.7 | pass: 7.4 | pass: 7.0 | pass: 8.4 |
| Holds 1.0+ a bout | pass: 1.3 | pass: 1.2 | pass: 1.3 | pass: 1.2 |
| Chain 2-5 | pass: 2.4 | pass: 2.4 | pass: 2.4 | pass: 2.4 |
| Own-place cells under 35%: fewer than 4 | pass: fewer than 4: hands>anvil 34.9, hands>vine 28.4, blade>vine 28.0 | MISS: fewer than 4: hands>anvil 34.7, hands>vine 28.2, blade>anvil 31.2, blade>vine 28.3 | pass: fewer than 4: hands>anvil 34.7, hands>vine 30.7, blade>vine 27.0 | pass: fewer than 4: hands>vine 30.2, blade>anvil 35.0, blade>vine 27.4 |
| Standing habits under 60 | pass: teep 50.0, grind 42.9 | pass: teep 47.8, grind 40.4 | pass: teep 47.1, grind 43.5 | pass: teep 47.5, grind 38.3 |
| Taps share (report) | pass: 38.2 | pass: 39.9 | pass: 34.6 | pass: 42.2 |

What round 5 bought: Guard + Guard-in-a-hold 44.7 -> 39.3 (L1) and 46.6 -> 40.7 (L2); no counter over 75% at level 2 except Turn In (9 counters
over 75% in round 4 at L2 -> 1); the counter is a choice (Defend beside it); the hold is a guess (arm or neck) and a switch; the holds finish
more often at level 2 (Triangle 9 -> 17%); no dead way left in the map table; the Arm Triangle and Take the Back from Side gone; Back time
kept (7.4 / 8.3%).
What it did NOT reach, said plainly: **Hands v Vine 34.6 / 30.6 and Blade v Vine 40.6 / 41.0 - the brief's 40-60 bar misses for Hands at
both levels** (round 4 was 35.8 / 42.3: level 2 got worse); Vine is the best style at 58.6 / 59.1. Guard + hold is 39-41, not under 35. Runs
that win no way stay 36% (not under 20). Holds finish 6-17%, under 15 for the Kimura, Rear Choke and Arm Lock. Pass from Guard is 77 / 74% of
the Guard top man's tries (round 4's Guard top had the same one-card shape; Break Grips is only 5% there). Turn In (under the Back) is still picked 81-87% when offered, Face Him 94% at level 1.
Why, as far as the runs show: Vine's edge is not one rule. It wins on decisions and taps from the Guard; every rule that makes the Guard
a fight also gives the submission man more Guard exchanges to work in. The two levers that move Hands v Vine most are making the boxer's
Punch from Below a real way out (g5: +2.7) and making Defend in a hold less of a pure guess (probe: +3 at L1 only). The next round should
change the striker's GET UP from Guard (his one real way home), not the Guard fight again.

## 3. Fixed after the critics read it (MMACRIT6 A, section 3)
The critics read the build before these two fixes; the bars above are after them (r5/final2_*; r5/final_* is the build they read):
- **Break Grips' "his Triangle / Kimura -20" never fired**: the effect ran out before the guard player's next lead (200 of 200 won grips,
  A's probe). It now lasts two exchanges (`mapGripsLast: 2`), so it covers his next lead; mapcheck tests both ends.
- **A failed counter let Frame land as a crit** (a whole place moved: Mount -> Half). Now only a way that moves crits - not Frame,
  Break Grips or a hold.
Effect on the bars: within noise (L1 Hands v Vine 34.6 -> 34.6, Blade v Vine 41.5 -> 40.6; L2 31.5 -> 30.6, 40.2 -> 41.0).
Not changed (named by A, for the next round, because each changes the bout beyond this brief): the scramble after a failed Pass (the man
underneath takes a hold +30, Vine v Hands 95%), the try point for a failed hold underneath (`botTry`), Escape not reading arm / neck.
Section 14.2 of the map page writes them down so the page matches the code.

## 4. The critics (MMACRIT6, fresh, Opus; balance and depth only, no fun score; bar 7)
Brief: ops/research/MMACRIT6_BRIEF.md; pages: ops/research/MMACRIT6_A.md, MMACRIT6_B.md; their 10/10 pictures:
ops/research/mmacrit6/A_10.png, B_10.png.

| | A (code-checked) | B (as a player) |
|---|---|---|
| Balance risk (10 = no solved line) | 5 | 5 |
| Depth, clinch (round 5 / their round-4 view) | 6 / 6 | 7 / 7 |
| Depth, ground as a map | 6 / 5.5 | 6.5 / 6 |
| Depth, submissions | 6 / 5 | 6 / 5 |
| Depth, the whole fight | 6 / 5.5 | 6.5 / 6 |

Both say round 5 is better than round 4 (+0.5 to +1 on every ground line) and neither reaches 7 on the ground. Both find no single solved
line; both name Vine's edge over the strikers as the balance risk (A: Hands v Vine 23-27% on seed 41; his fixed lines, "always climb and
strike" and "pull guard and Triangle every lead", win 42% and 41%).

**A's 10/10 list** (most important first):
1. Cap the scramble after a failed Pass (base + 5 x skill gap, at most 60, no +30) and drop the try point for a failed hold that did not
   move him - the striker-v-Vine fix.
2. Round-5 effects last until the other man's next lead, shown as a chip (done for Break Grips in section 3).
3. Only a way that moves crits after a failed counter (done, section 3).
4. Escape reads the hold: Escape arm / Escape neck, the wrong one -15; the right Defend takes one lock off.
5. A grips race inside the Guard (0-3, shown): his Frame and hold tries add grips (+5 to his holds each); Break Grips and a new Posture Up
   (72, his holds -15) take them off - a decision every Guard exchange and a striker's way to stay on top without passing.
6. Pay for chains: a second way won in one ground run +10 to the next (target 1.5 ways a run, under 25% of runs winning none).
7. Dead ways: Knee on Belly's Arm Lock (works 0%), Take the Back 65-72% there and 71% from Mount (bring back a neck hold on top), Side's
   Arm Lock only after a landed strike, cut Recover Guard from under Mount (works 0%), Post / Base Out / Drive the Knee on their own skill.
8. Section 14 to match the code (done: 14.2).

**B's 10/10 list** (most important first):
1. The hold is a read, not a guess: the caught man sees the hold's name and the holder's lead (Squeeze / Switch / Hold and Hit) and
   answers Escape to a named place, Defend arm / neck, or Stack; three exchanges at most.
2. The top man keeps the lead when his ground strike is blocked; the man underneath wins it only with a way or a counter that works
   (13 lead changes in 30 exchanges read as a coin).
3. The kicker and the boxer get their own road up: Up Kick / Punch from Below -> Frame -> Get Up, each step raising the next, lit on the
   map (today both play the ground the same: get up; Up Kick never showed in B's bouts).
4. A caught kick gives the catcher the Guard but not the lead (the kicker's weapon feeds Vine: 42 v 58).
5. Add the Omoplata (Kimura -> Omoplata -> sweep) and the Body Triangle on the Back (Turn In -20).
6. Every card names its pay-off and where it goes (Frame: "next way +12").
7. No Pull Guard in a wrestler's hand (a trap card).
The screen (B): the range strip becomes the map under the ring - your place lit, your ways as blue arrows with odds, his as red dashed
arrows, a hold as 1-2-3-TAP; GrappleMap's stick figures on hover and in the ring scene, not as card art.

## 5. For the owner
Round 5 made the ground more of a fight: the Guard now has a price for both men, a counter costs stamina in proportion to what it
stops and sits beside a plain Defend, and a caught man has to guess arm or neck while the holder can switch. The dead ways are gone and
the ways table is printed straight from the code. Both fresh critics scored it higher than round 4 (ground 6 and 6.5, was 5.5 and 6),
but still under your 7. And the balance did not come right: the submission man now wins about 58-59% and beats the boxer about 2 bouts
in 3. Both critics point at the same cause - a striker on top of a jiu-jitsu man keeps losing the lead and walking into holds - and both
give the same first fix: make the scramble after a failed pass smaller, make the hold a read instead of a coin, and let the top man keep
the lead when a strike is blocked. That is the next round (GRAPPLEMAP6), before the clinch map. Nothing here is in the game yet: the map
is switched off by default and the HTML fight and the .exe are untouched.

GRAPPLEMAP5 DONE
