# GRAPPLEMAP4 - the map of positions, round 4 (S596): the last bars, then fresh critics

Brief: `ops/research/TASK_GRAPPLEMAP4.md`. Everything new is behind `MAP_TUNE` / `MAP_BOT` keys in
`proto/twohands/core/fight4m_map.mjs`; `TUNE.map` stays 0 by default (revision 4 is the control arm). Runs:
`ops/research/s596_grapplemap/r4/` - `final_*` (the final map, n=30, 4 seeds 41-44, both bot levels, habits and lines on),
`a1` / `a2` / `a3` / `b3` (the steps, level 1), `kobrev_*` (the Reverse under Knee on Belly, dropped), `ss0` / `ss1` (the bot
fix, off / on), `avfinal` / `avnodrag` (the Arm Drag on / off, Anvil v Vine, 6 seeds), `p0` / `hv0` (the first probes),
`trial_log1.txt` (the one-rep trial). Revision 4 (map off) is unchanged code: its numbers are round 3's `r3/rev4_*`.

## 1. Each change and its effect
1. **The Turtle cut** (decided 1). `mapNoTurtle`: no way leads into the Turtle (Turtle Up gone from Side and Knee on Belly, the
   sprawler's Go Behind lands in Side, an escaped Rear Choke turns in to Guard with the escaper on top, a Frame crit under the Back
   lands in Half). **Get Up from Side and from Knee on Belly is a two-step stand-up for every man** (it was wrestling 6+): the
   card is step one; step two rolls 60 + 5 x (his wrestling - the top man's); a miss gives his back (the top man on the Back, 2
   points). **The Back: 1.1% -> 4.6% of ground exchanges at level 1, 5.6% at level 2** (+1.1 / 1.4 in a hold from the Back).
   What moved it most was not the cut alone (1.9% after it, run a1) but **no points for Mount from the Back or the Back from Mount**
   (`mapDomPts0`, run a2: 3.8%): before it the top man left the Back for Mount 80% of his tries, to farm 2 points each way.
2. **A third way where one climbs** (decided 2): Arm Lock from Half (top, -6) and Take the Back from Knee on Belly (top, -4), each
   one row in `WAYS` and one in `CW` (Hide the Arm holds; Face Him -> Half). Half top Pass 77% -> 58% of tries; Knee on Belly top
   Mount 73% -> 31% (Take the Back 44, Arm Lock 25). Two cells went over 70% on the way and got a third way too: the Back top
   (Rear Choke 81% once Mount stopped scoring) -> the **Arm Lock from the Back** (-4); Mount top (Take the Back 78-80%) -> the
   **Arm Triangle from Mount** (a new hold card, base 46; Hand Fight). Now Back top Mount 54 / Arm Lock 24 / Rear Choke 22; Mount
   top Take the Back 69 / Arm Lock 25 / Arm Triangle 6.
3. **Wrestler v Sub man** (decided 3): **the Arm Drag** (`mapDrag`), one rule the sport has - the submission man's (jiu-jitsu 6+)
   clinch answer when the leader reaches for the ties (Pummel, Trip, Body Lock) or holds them: 45 + 5 x (his jiu-jitsu - the
   leader's wrestling); it works -> they are on the ground, he is on the Back, 2 points and the lead; it misses -> the card +10.
   Measured alone (Anvil v Vine, level 1, 6 seeds, 360 bouts each): **67.6% without it, 53.1% with it**. Offered 2.3 times a
   bout, picked 72-82% of those. The wrestler's clinch points fell 9.2 -> 7.8 a bout. First build answered only a shown Pummel /
   Trip / Body Lock: offered 7 times in 360 bouts (the wrestler gets his ties from the Pummel ANSWER and then knees) - so it was
   widened to "or he holds a tie". Full runs: **70.4 / 67.9 -> 56.3 / 55.6**.
4. **Hands v Vine at level 1** (decided 4): the round-3 reading ("the striker on his back keeps Recover Guard into the Kimura")
   is not what the bouts show. A scratch count of who plays what (`E:/FightCamp/wt_tmp/GRAPPLEMAP4/who_ways.mjs`, 120 bouts):
   Hands is underneath in 1 of 8 of his ground leads; he is on top - he stands up out of Vine's guard (rise 70+ times) or, from
   Side, strikes and goes to Knee on Belly - while Vine plays Triangle (166) and Kimura (116) from his guard and Kimura from
   under Side / Half. The bot fix built for it (`BOT.strikerSafe`, level 1: a striker 3+ jiu-jitsu points worse never climbs on
   top and never recovers guard underneath) measured **no effect**: Hands v Vine 41.0 -> 39.6, Blade v Vine 42.3 -> 41.5 (4
   seeds, 240 bouts a pairing; noise +-3). Left OFF. Final: 35.8 at level 1, 42.3 at level 2 (round 3: 36.7 / 47.1). It is the
   guard player's guard, not a bot habit: a rule question (for example Stand Up from Side for the top man), outside this brief.
5. **Boxer v Kicker** (decided 5, report only): 61.7 / 62.9 (round 3: 60.8 / 59.6; revision 4: 59.0 / 58.5). Standing; no
   ground change touches it.
6. **Tried and dropped**: a Reverse from under Knee on Belly (`mapKobRev`, for a 6+ grappler) to break Recover Guard's 84% there -
   the top man stopped using Knee on Belly (3.1% -> 0.6% of ground), Side top went Mount 77%, Vine rose to 59.5 at level 1, Hands
   v Vine fell to 30.4 (`r4/kobrev_*`). OFF. A harder Recover Guard there (-4 -> -10, run b3) changed nothing (84.2 v 84.1).

## 2. The bars - round 4 v round 3 v revision 4 (n=30, 4 seeds; level 1 / level 2)
| bar | round 4 (L1 / L2) | round 3 map | revision 4 | pass? |
|---|---|---|---|---|
| early endings 25-40% | 26.9 / 27.1 | 27.4 / 27.7 | 31.0 / 31.9 | yes |
| style 45-55: Hands | 47.6 / 51.4 | 47.3 / 49.2 | 47.8 / 51.6 | yes |
| Blade | 45.2 / **44.7** | 47.7 / 48.0 | 46.3 / 45.6 | L2 0.3 under |
| Anvil (wrestler) | 53.3 / 51.0 | 58.5 / 59.4 | 57.1 / 54.4 | yes (was no) |
| Vine (sub man) | 54.0 / 52.9 | 46.5 / 43.4 | 48.8 / 48.4 | yes (was L2 no) |
| pair 40-60: Hands v Blade | **61.7 / 62.9** | 60.8 / 59.6 | 59.0 / 58.5 | no (standing, A7) |
| Hands v Anvil | 45.2 / 49.0 | 44.4 / 40.8 | 41.7 / 52.1 | yes |
| Hands v Vine | **35.8** / 42.3 | 36.7 / 47.1 | 42.7 / 44.2 | L1 no |
| Blade v Anvil | 51.3 / 53.6 | 50.6 / 49.0 | 46.8 / 46.5 | yes |
| Blade v Vine | 46.1 / 43.3 | 53.4 / 54.6 | 51.1 / 49.0 | yes |
| Anvil v Vine | 56.3 / 55.6 | **70.4 / 67.9** | 59.8 / 61.7 | yes (was no) |
| no way over 70% of tries in its place | 1 cell: under Knee on Belly, Recover Guard 81 / 76 (34 tries a seed) | 5 cells | - | 1 cell |
| Turtle 3%+ | cut (0) | 1.2 / 1.1 | - | cut |
| Back 3%+ of ground time | 4.6 / 5.6 (+1.1 / 1.4 in its holds) | 1.1 / 1.0 | - | yes (was no) |
| holds 1.0+ a bout | 1.3 / 1.3 | 1.3 / 1.2 | 0.8 / 0.7 | yes |
| chain 2-5 | 2.4 / 2.4 | 2.4 / 2.4 | - | yes |
| own-place cells under 35%: fewer than 4 | 3 (Hands>Anvil 34.9, Hands>Vine 28.4, Blade>Vine 28.0) / 3 | 3 / 2 | - | yes |
| standing habits under 60 | teep 50.0, grind 42.9 / teep 47.1, grind 43.5 | teep 43-51, grind 35-49 | - | yes |
| (not a round-3 bar) taps, share of stoppages | 38.2 / 34.6 | 41.8 | - | - |

The measured map (every place, every way, share of tries / works %) is `ops/research/FIGHT4MMA_MAP_S591.md` section 13.2.
Under Knee on Belly the man is mostly the submission man and Recover Guard is his road back to his guard (Get Up, open to him,
is never picked there); the one dead-ish cell left, 34 tries a seed.

## 3. Regression
`node proto/twohands/core/fight4m_check.mjs` ok=192 bad=0; `fight4m_mapcheck.mjs` ok=105 bad=0 (14 new: Get Up from Side for a
striker, the two-step miss -> Back, both steps -> on the feet, no way into the Turtle, the third ways and their counters, the Arm
Drag offered / taking the Back / not for Hands / not against a Knee with even ties / with held ties / off with the map, no points
Back -> Mount, the Reverse under Knee on Belly OFF); `fight4_check.mjs` ok=134 bad=0. Line counts: fight4m_rules.mjs 438,
fight4m_map.mjs 126, fight4m_bots.mjs 322, fight4m_data.mjs 161 (limit 500).

## 4. MMACRIT5 - two fresh critics (balance + depth only, no fun score; bar 7)
Brief `ops/research/MMACRIT5_BRIEF.md` (MMACRIT4's, round-4 map, its do-not-open list plus MMACRIT4_A/_B, `ops/research/mmacrit4/`
and the GRAPPLEMAP3/4 results); run by `ops/research/mmacrit5/run_critics.ps1` (two `claude -p` jobs). Pages
`ops/research/MMACRIT5_A.md` / `_B.md`, pictures `ops/research/mmacrit5/A_10.png` / `B_10.png`.

| | Critic A (code-checked) | Critic B (as a player) |
|---|---|---|
| BALANCE RISK (10 = no solved line) | **7** - his two lines lose (Climb and pound 47.5%, Shell and reflex 45.4%); Vine a little ahead | **6** - a human Sub man: Pull Guard at Close, a hold on the first ground turn, Squeeze every turn |
| DEPTH: clinch | 5 (rev 4: 5) | 6 (rev 4: 5) - "the Arm Drag is a real read" |
| DEPTH: ground as a map | 6.5 (rev 4: 5) | 6 (rev 4: 4) |
| DEPTH: submissions | 6 (rev 4: 5) | 5 (rev 4: 4.5) |
| DEPTH: whole MMA fight | 6.5 (rev 4: 6) | 6 (rev 4: 5) |

**Both under 7: the map is a real gain on revision 4 (+1 to +2 on the ground in both) but does not stay by the bar yet.**

Critic A's 10/10 list (most important first):
1. Break the Guard sink: a won Pass also gives a free strike; 2 quiet exchanges in Guard with no way tried underneath give the top
   man a control point (Guard + Guard-in-a-hold is 47-49% of ground time; a third of ground runs win no way).
2. Counters cost what they stop (1 + stop chance / 30); a failed counter gives the way +15 and a crit - no counter over 75% picked
   (Crossface 84-87%, Shrimp Out 90-92%, Knee In 82-87%, Post 82-96% are reflexes).
3. Vine back to 50%: Triangle 51 -> 46; a won Stack lands in Side with a free Ground Punch (Hands v Vine 40-60).
4. One source for the numbers: generate CUT_GRAPH's table from `WAYS`; fix the page-v-code gaps (a strike after a way must be
   legal in the OLD place too; "a failed way keeps the lead" is only for ways that move; the Arm Drag's +10 helps grapple cards only).
5. Cut the dead ways (Get Up from the Back / Knee on Belly / Half, Take the Back from Side, the Arm Triangle: 1 hold in 360 bouts)
   and the Turtle code.
6. A map for the clinch: Even / Underhook / Double unders, three named ways and counters each (Pummel is a 2% card).
7. Three outcomes on every way card (works / his named counter and where it lands / misses, with who leads).

Critic B's 10/10 list (most important first):
1. On the ground a led way is always shown; only a strike may hide (now the top man leads a strike with the way hidden behind it,
   and the counter-ways come up about twice a bout).
2. Switch in a hold (Kimura / Triangle / Rear Choke -> Arm Lock, lock kept); the caught man's Defend names arm or neck.
3. Pull Guard at Close meets a read: Sprawl or Knee stops it at 50%, a stopped pull lands him under Side.
4. Break Grips for the Guard top man (1 stamina, ~70: his Triangle / Kimura -20 next turn, Pass +10).
5. Style bottoms (the kicker's Up Kick lead, the boxer's Punch from Below lead) and Hand Fight for a jiu-jitsu 3-4 man in a hold.
6. Push the Knee under Knee on Belly (-> Side, ~75) - the one way at 81%.
7. The map replaces the range strip on the ground (nodes, lit place, +1 visited, blue / red arrows, the "He threatens" panel).
8. GrappleMap's stick figures stay off the card face (pose source for our card art, a looping figure on hover).
9. First five minutes: the first ground bout stays on Guard / Half / Side; one click repeats the last way used in a place.
10. Logs and results name the place ("Side Control", not "r1").

Where they agree (the next round's core): the Guard is a place you sit in and race a hold (A1, B1-B4); counters and holds are
one-click (A2, B2); Hands / Blade v Vine is the guard player's free door - his Pull Guard and his first-turn hold (A3, B3, B5;
this matches section 1 item 4); the dead ways go (A5, B6).

## 5. For the owner
The fourth round fixed what it was asked to fix. The wrestler no longer beats the submission man 70% of the time - 56% now -
because the submission man got the one clinch move his sport gives him: when the wrestler reaches for the arms, he drags one
and takes the back. The Turtle, a place nobody stayed in, is gone: getting up from under Side is now two steps, and a slow
second step gives your back away. The back went from 1% of the ground to about 5%. Every place where one man climbs now has
three ways, not two. Two numbers still miss: the boxer still loses to the submission man 36% at the easy bot level (42% at the
harder one), and the boxer beats the kicker 62% standing. Two fresh critics scored the depth 6 to 6.5 - better than the fight
without the map (4 to 6), but under your bar of 7. Both say the same next step: the guard is still a place you sit in and race a
hold, and counters and squeezes are one-click choices. Their two lists say what to build to reach 10.

GRAPPLEMAP4 DONE
