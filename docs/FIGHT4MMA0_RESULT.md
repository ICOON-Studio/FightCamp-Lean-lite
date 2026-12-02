# FIGHT4MMA0 - the new fight with kicks, wrestling and submissions: result (S591)

2 Dec 2026 - PC console worker (Opus 5.5, main checkout) - MMA by the owner's call ("i want to see it with kicks and
wrestle and submisions"). Node only; no page, picture or Godot touched; fight4's files untouched (`fight4_check.mjs` still
`ok=105 bad=0`).

- The map (the design, one part a section, which study each choice follows): `ops/research/FIGHT4MMA_MAP_S591.md`.
- The greybox: `proto/twohands/core/fight4m_rules.mjs` (386 lines), `fight4m_bots.mjs` (121), `fight4m_sim.mjs` (50),
  `fight4m_check.mjs` (103) -> `FIGHT4M_CHECK ok=75 bad=0`.
- Runs: `ops/research/s591_fight4m/` (`run.sh <name> "<tune>"` = 4 seeds x 15 bouts an ordered pair = 30 a pairing a seed,
  120 a pairing in all, plus the fixed lines; `<name>_s<seed>.txt`; `trialA_*.txt` / `trialB_*.txt` the one-rep trials;
  `dbg2.mjs` plays one fixed line's bout with the log on).

## The answer in one paragraph

The open exchange carries the rest of a fight without a new way of playing: the same lead / answer / numbers in three
places, with the place deciding the cards. On the final rules (all switches as committed), over 4 seeds and 720 bouts (1,440 more for the fixed lines),
**every style is inside 42-58** (boxer 56.8, kicker 42.0, wrestler 57.0, submission man 44.3), **standing is 68-69% of the
exchanges, the clinch 12-13%, the ground 18-19%** (19-21% when a wrestler or submission man is in), **knockouts are 49% of
the stoppages, submissions 34%, legs 12%**, and **every fixed line is under 15%**. Two pairings sit just over the 62 bar
(boxer v kicker 62.1, boxer v submission man 62.5: inside the +-6 a pairing reads at 120 bouts). What is still weak: two
answers are dead (Check 0.8%, Catch 0.7%), two lead cards are dead (Tie Up 1.2%, Pull Guard 0.1-0.2%), the Takedown as a
lead card sits at the 2% line, only 19% of bouts end early, and the bottom man almost never gets up by himself - the
referee does it.

## 1. The tables (final rules; `finalC`, 4 seeds; each cell: mean (seed 41 42 43 44))

The committed defaults reproduce it: `node fight4m_sim.mjs n=15 seed=41 lines=0` prints the same styles, pairings and
places as `finalC_s41.txt`.

**Styles** (bar 42-58): boxer **56.8** (53 58 56 61), kicker **42.0** (44 35 47 42), wrestler **57.0** (49 66 54 59),
submission man **44.3** (53 41 44 39). Ending early 19.0% (19 22 16 19); draws 0.4%.

**Pairings** (bar 38-62):

| | kicker | wrestler | submission man |
|---|---|---|---|
| boxer | 62.1 (43 73 67 65) | 45.8 (53 37 43 50) | 62.5 (63 63 57 67) |
| kicker | - | 42.1 (43 32 53 40) | 45.8 (33 47 53 50) |
| wrestler | - | - | 58.8 (43 67 58 67) |

**How bouts end** (137 stoppages over 4 seeds; bar: no one ending over 50% of the stoppages): knockout **48.9%** (67),
submission **33.6%** (46), legs **11.7%** (16), body **3.6%** (5), three knockdowns 2.2% (3). By seed the knockout share is
48.6 / 52.5 / 46.4 / 47.1: one seed over the line.

**Places** (bar: none over 70%; the ground over 10% when a wrestler or submission man is in):

| seed | standing | clinch | ground | ground, bouts with a grappler | bouts with a grappler over 10% ground |
|---|---|---|---|---|---|
| 41 | 68.2 | 13.2 | 18.6 | 20.0 | 66% |
| 42 | 68.9 | 12.0 | 19.1 | 21.0 | 66% |
| 43 | 69.1 | 13.2 | 17.7 | 18.8 | 59% |
| 44 | 67.6 | 13.1 | 19.3 | 19.8 | 65% |

**Fixed lines** (bar: each under 15%; 60 bouts a seed, every fighter in each corner):

| line | mean | by seed | by fighter (seed 41) |
|---|---|---|---|
| random | 5.4 | 10 2 7 3 | |
| only low kicks | 12.1 | 10 13 15 10 | boxer 0, kicker 7, wrestler 20, submission man 13 |
| only takedowns (shots) | 10.4 | 7 7 18 10 | boxer 0, kicker 0, wrestler 7, submission man 20 |
| only pulls guard | 8.7 | 8 8 8 10 | boxer 7, kicker 20, wrestler 0, submission man 7 |
| stalls (jab-cross, Block high; on the ground leads nothing, answers Defend) | 2.1 | 3 2 0 3 | |
| HABIT stallG: the bot standing, stalls on the ground (bar for a habit: under 50% = stalling loses) | 40.2 | 44 37 40 40 | boxer 27-60 by seed |

Over all four seeds the "only low kicks" line wins 16.7% for the kicker himself (7 13 33 13) and the "only takedowns" line
16.7% for the submission man (20 0 27 20): under the bar for the line, over it for that one fighter. Reported, not tuned away.

**Step A alone** (kicks and legs, no grappling: `finalA`, `tune=grapple:0`): boxer 68.6, kicker 54.7, wrestler 47.5,
submission man 29.1 - the grappling styles have nothing of their own here, so this table is not judged on the style bar;
boxer v kicker 61.7 (67 50 60 70) is. Knockouts 55-72% of the stoppages, legs 21-27%, body 4-16%. Lines: random 14.2,
only low kicks 10.0, stall 0.4.

## 2. Every new card's share (final rules, the four seeds' range)

**Leads, as a share of the leads made in their own place** (a card under 2% is dead):
- Standing: Low Kick 16-17, Knee 21-23, Head Kick 9-10, Body Kick 5-6, Teep 5, **Takedown 1.9-2.4 (at the line)**,
  **Tie Up 1.2 (DEAD)**, **Pull Guard 0.1-0.2 (DEAD)**.
- Clinch: Knee 46-49, hooks 43-46, Knee to the Head 32-35, Uppercut 28-32, Elbow 11-12, Step Out 7, Trip 5-6, Body Hook
  5-7, Pull Guard 0-0.2 (dead).
- On top: Ground Punch 72-75, Pass 41-43, Elbow 29-33, Stand Up 5-7, Arm Lock 4-6.
- Underneath: Punch from Below 70-74, Get Up 29-38, Sweep 7-8, Triangle 7-10.
- In a hold: Squeeze 100 (the holder lets go 0.00-0.02 times a bout).

**Answers** (share of all answers): Block high 23, Trade 22-24, Slip 14-15, Block low 8, Step back 5, Roll 4-5, **Shoot
under it 4-5**, **Step in 4-5**, Clinch 4-5, **Defend 4**, none 2-3, **Check 0.7-0.9 (DEAD)**, **Catch 0.6-0.8 (DEAD)**,
Escape 0.2-0.3 (it can only be picked in a hold: it is tried in 57-67% of holds, 0.06-0.08 a bout).

**Windows a bout**: counter 3.3-3.5, press 1.9-2.1, hurt 2.3-2.5, knockdown follow-down 0.23-0.29, caught kick 0.05-0.07,
stuffed shot 0.01 (the guillotine and spin-behind never happened in the final tables).

## 3. The feedback loops, measured

| loop | cap | what the final tables say |
|---|---|---|
| LEG DAMAGE | steps never under 30%; a checked low kick costs the kicker 2 legs; kicks can be caught and shot under; Step in jams and counters | leg damage 17-18 a bout; legs hurt 0.13-0.21 times a bout; legs stoppages 12% of stoppages (10-14% by seed). Before the caps that mattered (low kick from Long, no jam counter) the 'only low kicks' kicker won 47-60%. |
| TOP POSITION | referee after 3 quiet exchanges; 1 stamina an exchange on top; the bell | 195-206 ground spells a 4-seed table; mean 4.1-4.4 exchanges, the longest 9; referee stand-ups 0.52-0.57 a bout; the bottom man got up himself 0.00-0.03 and swept 0.02-0.04 times a bout. The cap that works is the referee. |
| SUBMISSION HOLD | 2 stamina a squeeze; escape +10 with more stamina; an escape or a failed attempt gives up position | holds 0.09-0.14 a bout, taps 0.05-0.08 (36-67% of holds end in a tap by seed, about half), escapes 0.01-0.03 of 0.06-0.08 tries. |
| TAKEDOWN v SPRAWL | the shot hides behind strikes; a sprawl costs 2 and is the wrong read against punches; a takedown pays 2 + control | takedowns 1.0 a bout - but mostly from the takedown as an ANSWER (4-5% of answers) and trips; shots as a lead 0.13-0.26 a bout, in 58-61%, sprawled 2-8%. The 'only takedowns' line: 10.4%. A failed shot is not what makes the shot rare: the one-step bot rarely leads with it. |

## 4. How the rules got here (each round on 2 seeds unless named; logs `r<n>[ab]_s<seed>.txt`)

| round | what changed (all as switches) | styles boxer / kicker / wrestler / submission | worst pairing | KO share of stops | standing % | lines over 15% |
|---|---|---|---|---|---|---|
| R1 `stepB` (4 seeds) | the first build | 58.5 / 45.0 / 54.7 / 41.8 | wrestler v sub 67.9 | 67-78 | 73-75 | low kicks 25, pull 20, stall 50 |
| R2b | bot values legs 1.2; stalling on the ground gives a point, no breath there; Defend 30 | 57.8 / 52.8 / 51.6 / 37.8 | wrestler v sub 70 | 59-76 | 73-75 | low kicks 19, pull 21, stall 35 |
| R3a | jammed kick = counter; pull costs a point; bot sees the grappling gap (gsk 1); legs bar smaller (lp 8) | 55.0 / 48.3 / 57.2 / 39.5 | wrestler v sub 65 | 74-80 | 77-79 | low kicks 19, pull 21 |
| R4a | shoot under a strike; top man leads after a pull; gsk 0.5; head bar 100; pull point OFF | 54.5 / 40.5 / 52.3 / 52.8 | kicker v sub 33.4 | 40-46 | 71-72 | low kicks 17.5 (the kicker 53) |
| R5a | bot values legs 2; referee after 3 quiet exchanges | 47.3 / 52.2 / 61.1 / 39.5 | wrestler v sub 71.7 | 8-10 (legs 74-78) | 71-72 | none (low kicks 14) |
| R6b | low kick at Mid only; legs 1.5; Triangle 40; kicker wrestling and jiu-jitsu 4; legs bar back to 42-48 | 52.2 / 45.0 / 57.8 / 45.0 | boxer v sub 60 | 36-49 | 70-71 | none |
| `finalB` (4 seeds) | R6b as the default rules | 54.9 / 44.2 / 58.8 / 42.2 | kicker v wrestler 37.9 | 36-55 | 70-72 | none |
| **`finalC` (4 seeds)** | + the clinch holds 4 exchanges | **56.8 / 42.0 / 57.0 / 44.3** | boxer v sub 62.5 | 46-53 | **68-69** | **none** |

Found by hand in the one-rep trials (4 bouts each, read before any table): the bot threw three kicks in one exchange (a
kick now ends the combination); the free shot off a caught kick was a kick (it is a punch now). Found by watching the
'only low kicks' line play (`dbg2.mjs legs blade hands 7`): a kick jammed by Step in kept the lead for the kicker.

## 5. What is dead, what is a hole

**Dead:** Check (0.7-0.9% of answers) and Catch (0.6-0.8%) - the bot prefers Shoot under it, Step in and Trade against a
kick; Tie Up (1.2% of standing leads) - the Clinch answer already does its job; Pull Guard as a lead (0.1-0.2%) - since the
man on top leads after a pull, the submission man's bot never finds it worth it; the stuffed-shot window (0.01 a bout) -
nobody sprawls a shot he cannot see. Takedown as a lead is at the line (1.9-2.4%).

**Holes and near-holes (not tuned away):**
1. The kicker who throws only low kicks wins 16.7% (7 / 13 / 33 / 13 by seed) - over 15 for him alone. The real fix is the
   two dead answers: a Check that costs the kicker more, or a Catch that works on the low kick too.
2. The submission man who only shoots wins 16.7% (20 / 0 / 27 / 20): his ground is good enough that getting there any way at all pays.
3. A boxer who stalls on the ground does about as well as the bot (27-60% by seed): for a striker on his back, waiting for
   the referee is as good as anything the bot finds there. The habit as a whole loses (41%).
4. Only 19% of bouts end early (fight4's bar is 25-40%). The head bar went from 80 to 100 to bring knockouts under half
   of the stoppages; the cost is fewer finishes.

## 6. What I would build first on the page, and what I would cut

Build, in this order, each a version of `fight4.html` the owner can play:
1. **Kicks and the LEGS bar** (step A): Low Kick, Body Kick, Head Kick, Teep, Knee; the legs bar on the body view (the
   page already draws legs); the answers Check and Step in; "a kick ends the combination" on the hand. This is the
   smallest change that shows him kicks, and the kicker v boxer bout holds at 62 / 38 on its own.
2. **The clinch as a place**: the Clinch answer takes them there, knees / elbows / Trip / Step Out, the referee after 4.
3. **The ground ladder and the hold**: takedowns (lead and answer), Guard / Side / Mount, the hold's lock track 1-2-3,
   Escape and Defend; the referee stand-up.

Cut (or fold) before building: **Tie Up** (the Clinch answer does it), **Catch** (fold it into Check: one low-block card
that stops a low kick and can hold a body kick), **Pull Guard as a standing lead** (keep it only from the clinch, where
the submission man gets there anyway), the **stuffed-shot window** (Knee / Guillotine / Spin) until shots are sprawled
often enough to need it.

## 7. Questions that are the owner's (taste and scope), each with a recommendation

1. **The order to build**: kicks first, then the clinch, then the ground - one playable page each. *Recommendation: yes,
   kicks first.*
2. **How much of the fight on the ground**: today about a fifth of the exchanges (18-19%; a real MMA bout spends 15-25%
   of its time in ground control). *Recommendation: keep it at a fifth.*
3. **Finishes**: 19% of bouts end early; fight4 ends 25-40% early. More finishes means more knockouts (they are 49% of the
   stoppages already). *Recommendation: leave it until he has played it; the knob is the head bar.*
4. **Fold Catch into Check, cut Tie Up and the standing Pull Guard** (section 6). *Recommendation: yes - four fewer things
   to learn, and the bot never used them.*

## Decisions I made (no question asked)

- New files only, a copy of fight4's rules at today's ON switches with the OFF ones stripped: fight4 changes daily and an
  import would have moved my numbers under me.
- One grappling answer, **Defend**, named by what it meets (Sprawl / Base / Frame / Posture / Hold on): one rule, one chance
  formula, the same card in every place.
- Three rungs (Guard, Side, Mount): half guard and the back add a rung, not a decision.
- A hold is a race over exchanges (lock 1 -> 3) with Escape and Defend, never one roll.
- Four styles, not seven: fight4's three boxers stay in fight4.
- The bot's value of a place is the strikes each man can throw there plus what a grapple card changes - no number typed
  for one style. Two bot weights were measured and set (legs 1.5, grappling gap 0.5); `gsk 1` and `legW 2` were dropped.
- The one-step bot is the instrument (the brief allows it). Its weak spots are now known: it rarely leads with a shot, it
  never sprawls what it cannot see, and it under-checks.

FIGHT4MMA0 DONE
