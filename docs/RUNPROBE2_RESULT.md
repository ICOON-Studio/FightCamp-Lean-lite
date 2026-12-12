# RUNPROBE2 - the run, round 2

**For the owner, in one line:** the roads carry a choice now - a player who reads his state beats a random picker by 7.0
points and one who cannot see where the roads lead by 4.0 - and the tournament stopped being an automatic click (entered in
56% of runs, was 100%); but four of the seven bars still fail, and the fix that did most of that work was not a change to the
map: it was the state-reader's own overpriced tournament night, which round 1 named and left alone.

`NOT YET` for the critics: bars 1 (a road above 70%), 3 (places worth +1..+5), 4 (an item alone +2..+4, the best pair under
+7) and 5 (the tournament right 30-70% of the time) fail. Bars 2, 6 pass and 7 is reported.

## 1. The keys kept

`proto/mmaduel/engine/runprobe2/rp2_rules.json`, every lever off = RUNPROBE1's runs byte for byte (check Q1) - the layer adds
one loop (`play2.mjs`) which hands the run back to runprobe1's `play.mjs` whenever no lever is on, and a map repair pass
(`map2.mjs`) which moves roads and kinds only when a lever asks.

| key | kept | what it does | where |
|---|---|---|---|
| `hardSkipsHeal` | **true** | no stop a hard fight's road reaches is a rest or a doctor: the step's kinds swap, or a kind the map has not used takes the heal's place (the map keeps its heal elsewhere) | map2.mjs `hardRoads` |
| `tourneyRoadBare` | false | the tournament's road runs past the place step to the country boss (a `skipPlace` flag on the stop, `play2` jumps the step). In the 12-step run the tournament stop is already the step before the boss, so the key changes no map there (check Q2: 1,000/1,000 maps unchanged) and it measured 0.0 - not kept | map2.mjs `bareTourney`, play2.mjs |
| `tourneyEntry` | **0.75** | the entry costs 75% of the purse, so a won night pays $300 - $225 - $50 = a smaller trophy than round 1's +$200 | play2.mjs |
| `restHeal` | **0.9** (round 1: 1.0) | a rest heals to floor + 0.9 x the band to full (0.75 -> 0.97) | play2.mjs `restHeal` |
| `restOnePerMap` | false | one rest and one doctor a map at most. Measured **identical to not having it** (+0.0 +-0.0, 200 runs): the promise that a heal is offered on every map means the country and world maps of a 12-step run hold one place step each, so a second rest never appears. Not kept (a key that does nothing) | map2.mjs `oneRestPerMap` |
| `placeCarry` | 0 | the STATE-READER's belief about a lasting edge, x3 when on. Check Q5 answers item 3: **the engine already carries it** - an art point and a teacher's perk are in `modsOf` of every later bout and of the champion bout (art 3/3, perk 1/1), and the same bout seed with and without the art gives a different log. What needed fixing was the reader's price for it: at x3 (200 paired runs) the champion 60.5 v 58.8 kept (-1.8 +-3.9), the hard road 77.4% v 78.2%, the tournament entered 77% v 75% - no change, so the key was left at 0 | bots2.mjs, world.mjs (read only) |
| `mouthguardHead` | **1** (round 1: 2) | the guard's zones on his head at the bell | play2.mjs `mods2` |
| `reader.r1SemiLook` | **1** (0 = round 1) | the reader's own tournament estimate: a night's win is read as a win PLUS what the health it leaves does to the bout that follows (the night gives back less health than it takes, so that look is negative) instead of round 1's flat `m.win`; on the reader's plan it takes the tournament from 7.0 points to 5.6 | bots2.mjs `predict2` |

Round 1's other numbers stay: place stops a step 2, carried wear 0.25, the floor 0.75, finals 4.

## 2. The seven bars, round 2 beside round 1

Bars as written in `docs/CAREERMODES1_DESIGN.md` section 9. Bots: the same six, the same seeds (run k plays fighter k % 4
with seed `hashSeed('rp1', k)`), so every arm is paired run for run. Sample: **300 runs a bot** with the kept keys, **300**
with every lever off (the round-1 arm), **200** per place/item arm, **80-400** in the sizing rounds. +- is a 95% band.

| bar | round 1 | round 2 | verdict |
|---|---|---|---|
| 1a the reader beats random by 4-10 | +7.4 +-4.0 | **+7.0 +-3.9** (300 v 300, paired) | PASS |
| 1b no road card picked above 70% by the reader | hard 76% | **hard 84.3%**, tournament 56.0%, rest 38.8%, gym 99.1%, camp 100% | **FAIL** |
| 1c every place kind is the reader's pick 15%+ of its offers | all above 21% | belt 70.8, camp 100, doctor 19.3, event 63.9, fight 30.0, gym 99.1, hard 84.3, rest 38.8, shop 68.3, teacher 73.4 | PASS |
| 1d always-hard over always-safe by 6 at most, and more floor time | +4.6 +-4.4, floor 73.3 v 64.7 | **+3.0 +-3.8** (300 v 300); at the floor at any step 83.7% v 64.0% | PASS |
| 2 sight is worth 2-6 | +4.0 +-2.3 | **+4.0 +-3.3** (300 v 300) | PASS |
| 3 each place kind +1..+5, none above 6 | rest +6.1, five others inside +-1.2 | rest **-4.9 +-3.7**, shop **-3.8 +-3.5**, gym -2.0 +-3.3, tournament -1.8 +-3.4, hard -0.5 +-4.8, belt -0.2 +-3.3, event -0.1 +-4.3, teacher +1.1 +-2.6, doctor +1.4 +-2.8 (200 each) | **FAIL** |
| 3' the same kinds, an always-taker | - | gym **-4.1 +-3.4**, rest **-4.0 +-3.3** (HARD/SAFE without the kind, 200 each), doctor -0.8 +-1.3, shop +3.0 +-2.9 | FAIL |
| 4 each item alone +2..+4, the best pair under +7 | gloves +2.3, shins +2.8, cutman +2.8, guard +6.6; best pair +6.6 | guard **+1.1 +-4.1** (200), then **+2.6 +-3.1** on 400; gloves **+0.0 +-4.4** (200), then **+1.4 +-3.2** on 400; shins +3.2 +-3.8; cutman +2.5 +-4.0; pairs **cutman+guard +7.4 +-4.2**, guard+shins +7.1 +-4.4 (200), **cutman+guard +6.9 +-3.1 on 400** | **FAIL** |
| 5 the reader enters the tournament 30-70% of the time | 100% | **56.0%** of 300 runs; at the forks it is offered, 84.0% (156 forks). **The label fails**: forcing it to avoid the tournament where it can scores **+1.0 +-3.8 better** than forcing it to take it (59.7 v 58.7 champion, 150 runs each) - the same seed always answers, so 56% is a seed mix, not a judgement | **FAIL** |
| 6 caps: no breach, cuts rise 0.5 at most | 0 breaches, cuts +0.17 | 300 cash-maximum runs: 0 breaches (events 3, gambles 1, event cash $200, event art 1, free cuts 1, healing outside rest 0.2, cash outside the fights $200); cuts **5.04** a run v **4.80** for the plain run engine (+0.24) | PASS |
| 7 the 14-step arm (8 fights, 6 places), reported | +3.5 +-4.2 | **+0.4 +-4.2** with the kept keys, **+3.5 +-4.2** with every lever off (300 each) | reported |

Round-2 bot table (champion wins a run, 300 runs a bot):

| bot | round 1 | round 2 kept | lever-off arm this round |
|---|---|---|---|
| READER | 61.5 | **59.6 +-3.1** | 60.3 +-3.2 |
| BLIND | 57.4 | 55.6 +-3.2 | 57.7 +-3.1 |
| HARD | 55.6 | 53.8 +-2.9 | 55.6 +-3.2 |
| CASHMAX | 53.7 | 55.0 +-3.2 | - |
| RANDOM | 52.9 | 52.6 +-3.1 | 52.9 +-3.2 |
| SAFE | 51.0 | 50.8 +-3.1 | 51.0 +-3.2 |

The kept keys cost the reader -0.8 +-3.3 against its own round-1 self (300 paired): the levers bought the tournament's price
and the brake, not champion wins.

## 3. The rounds tried on each failing bar (two at most, of the keys, never of the bar)

**Bar 1b, a road above 70% (the hard fight).** Round 1: 76%. Round 1 of sizing (the kept keys, 300 runs): **84.3%** - it
went UP. With the tournament's price no longer a sure thing the reader's plan leans harder on the hard fight (the gym behind
it pays for the risk). Round 2 of sizing: `placeCarry` 3 (the reader told an art point is worth three times the one-bout card,
200 paired runs): hard fight **77.4%** v **78.2%** for the kept keys on the same 200 seeds, champion 60.5 v 58.8 (-1.8 +-3.9,
i.e. no change), the tournament entered 77% v 75%: the key neither moves the hard road nor helps. (The hard fight's share
rests on which seeds: 78.2% on seeds 0-199 of this 200, **84.3% on the 300 runs** - the counted figure, and the one bar 1b is
read on.) Reported failed, two rounds spent. The next lever the numbers point at: the reader's plan pays the
hard fight for a card it reads wrong - the hard fight's boosters are hidden until the bout (fact `form`), so its win chance is
guessed, and the rare card behind it is priced at `reader.rare`; giving the second step's look the hard fight's exact form, or
making the hard road cost a place the way the tournament does, is the change to try next - not a smaller bonus.

**Bar 3, places worth +1..+5.** Round 1's measurement was rest +6.1; this round's kept keys make rest the *cheapest* place
(-4.9 +-3.7 removed from the reader's run) and the other places sit at -3.8..+1.4. Two rounds tried: (1) `restHeal` 0.9 with
`hardSkipsHeal` (the kept arm, 200); (2) `restHeal` 0.8 and 0.85, and `restOnePerMap` (200 each):
rest 100% 59.9 +-3.8 / 90% 59.6 +-3.1 / 85% 59.4 +-3.7 / 80% 57.5 +-4.0 (200 a column), and runs at the floor at some
point 82.3% / 82.3% / 85.0% / 88.0%
So a harder rest costs about a point of champion and buys floor time - it does not make the gym, the teacher, the shop or the
doctor pay. Reported failed. The next lever: the gym's art point and the teacher's perk are the only lasting goods, and the
reader prices a stat point at 5, a lasting edge at 10% a fight left (the `placeCarry` 3 re-sizing above neither moved the
champions nor the roads). The place effects have to be bigger in the bout (art +2 a point, or the teacher's perk worth more
than 2.5) before any route can feel them.

**Bar 4, gear.** Round 1's guard +6.6 halved to head +1 gives **+1.1 +-4.1** (200) and **+2.6 +-3.1** (400): the right
direction, not enough, and the band is wide because the guard is bought on few runs. Gloves stay at 0.0 / +1.4: their
threshold (`POW4`) fires rarely. The best pair: cutman+guard **+7.4 +-4.2** (200) / **+6.9 +-3.1** (400) - under 7 on 400
runs, over it on 200. Reported failed. The next lever: the mouthguard at head +1 is the only item whose fix landed; gloves
and the cutman's kit need their own keys (a threshold that fires, or cuts the cutman actually saves), which is a task of its
own.

**Bar 5, the tournament right 30-70% of the time.** Round 1: 100%. Two rounds of the keys: (1) `tourneyEntry` 0.5 and 0.75
alone: the reader still entered 100% and its own plan scored the tournament at 7.0 points against 4.6 for the best other road
(a 2.4 point edge). The measured worth of the tournament, forced: avoiding it where it can scores +1.0 +-3.8 BETTER than
taking it (59.7 v 58.7, 150 runs each). (2) The reader's estimate fixed (`r1SemiLook`): the plan now prices the tournament at 5.6 against 4.6, a 1.0 edge,
and the reader enters 84% of its forks / 56% of runs. Still not the "right" answer: the reader's price is still above the
measured worth by about a point, and the same seed gives the same answer every time, so the 56% is a histogram of 300 seeds,
not a decision that moves. Reported failed, with the fix named: the tournament's plan price must come down by about a point
more (its two wins against one champion bout: the reader pays the night's two wins at face value where the measured worth says
they are worth less than one fight's edge), or the entry must cost health as well as money.

## 4. The tournament's price, read against the reader's own worth (task item 2)

`node proto/mmaduel/engine/runprobe2/worth2.mjs` walks each of 300 seeds on the reader's plan with no bouts played and reads
the model's points at the fork where the tournament is open:

| arm | tournament | best other road | edge | would enter |
|---|---|---|---|---|
| every lever off (round 1's reader) | 7.0 | 4.6 | +2.4 | 300/300 forks |
| kept (entry 75%, `r1SemiLook` 1) | 5.6 | 4.6 | +1.0 | 300/300 forks |

RUNPROBE1 said its reader overrates the two non-final wins. Measured, it does: the tournament's two wins are paid as two
fights' worth while only the last one's edge reaches the champion bout (the semi's health is what the final finds). The
`semiLook` term is that correction, and it is what moved the reader's entry from 100% to 84% of its forks. It did not close
the gap, and the sign of the leftover matters: the reader's plan still puts the tournament **+1.0 above** the best other road,
while the forced runs put it **1.0 below** it (avoid 59.7 v take 58.7, 150 runs each). So the reader overprices the night by about two points,
not one - the remaining error is in how the night's cash and its card are priced, not in the wins alone.

## 5. The loops and their stop lines

| loop | stop line | measured |
|---|---|---|
| wins -> purse -> cuts -> wins | a bot above 80% champion wins stops the instrument | highest bot 59.6 (READER, 300); the forced-entering reader 63.1 (80) |
| hard road -> rare cards -> easier fights, braked | always-hard must end more runs at the floor than always-safe | HARD at the floor at any step **83.7%**, SAFE **64.0%** (300 each); at the floor by step 6, 34.3% v 26.0% - the brake bites |
| less healing -> carried health down -> more losses | at the floor by step 6 above 40% is a spiral, then the rest key goes back a notch | rest 100% **37.5%**, 90% (kept) **35.0%**, 80% **39.0%** (200 a column) - not crossed; nothing went back |
| art points from places -> wins | stop above +6 from places | **0-3** art points from places a run (mean 1.1, max 3, and the same 3 in the caps table, 300 reader runs); the teacher tried on 19% of runs, passed 13% (a mean a run) |
| caps | 0 breaches on 300 READER and 300 CASHMAX runs | 0 and 0 (the table below) |

### The caps, and the highest any run reached (kept keys, 300 runs a bot)

| cap (section 5 and 7 of the design) | limit | READER max | CASHMAX max |
|---|---|---|---|
| events a run | 3 | 3 | 3 |
| gambles a run | 1 | 1 | 1 |
| cash from events a run | $200 | $175 | $200 |
| art from events a run | 2 | 2 | 1 |
| free cuts from places | 1 | 0 | 1 |
| healing outside a rest | +0.20 | 0.20 | 0.20 |
| cash outside the 8 (9) bouts | $350 | $175 | $200 |
| art from places | - | 3 | 3 |
| cuts a run (mean) | - | 4.19 (6 in one run) | 5.04 (7 in one run) |
| breaches recorded by the run | 0 | **0** | **0** |

The lever-off arm reaches $350 outside (`rows_B_READER`), exactly the cap, because its tournament purse is not net of an
entry; the kept arm's fee is taken out of the purse, so it stops at $175.

## 6. Checks and regressions

- `RUNPROBE2 CHECK: 8/8` - Q1 every lever off = RUNPROBE1's run log and row byte for byte, 50/50 seeds; Q2 every lever off =
  RUNPROBE1's map byte for byte on 2,000 maps, and each lever keeps the fork rule and its own guarantee; Q3 no rest or doctor
  on any stop a hard fight's road reaches, 6,000 roads on 1,000 maps; Q4 every key described; Q5 the engine carries art and
  perks into every later bout, champion included; Q6 the guard at head +1 and +2; Q7 a run is reproducible and the entry fee is
  the key's share; Q8 every lever on at once: no cap breached, no health under the floor, 8 bouts (9 with the tournament).
- The three suites this layer must not move, re-run after the last change (all green, untouched):
  `node proto/mmaduel/engine/check_runprobe1.mjs` 7/7, `check_run.mjs` (DECKPICK1) 11/11, `check_kd20.mjs` 19/19.
- One-rep trials: one run walked by hand before each full run (seed 7, READER), printed step by step; the trial with every
  lever off is byte-identical to RUNPROBE1's own trial on the same seed, and the kept trial is in section 7 below. (The CLI
  trial prints the row's own wording in two places, the tournament's line and the row's `tEntry` field; the run logs compared
  by Q1 and by the 30-seed walk above are equal on all 30 seeds, 25 of them with a tournament.)

## 7. The kept run, walked by hand (seed 7, READER, every kept key on)

```
LOST hard 1.00->0.96   LOST fight 0.96->0.87   LOST boss 0.87->0.79   LOST hard 0.79->0.75
WON fight 0.75->0.75   LOST boss 0.75->0.75   WON fight 0.75->0.75   rest +0.22 (0.75->0.97)   WON boss 0.97->0.91
```
Steps: hard, event, fight, boss, **hard** (the country hard fight, the brake's step now leads to the gym, not the rest),
gym, fight, boss, camp (Rio, home, no fare), fight, rest, boss. Champion chance 0.75, champion win. Path health:
1.00, 0.96, 0.87, 0.79, 0.75, 0.75, 0.75, 0.75, 0.97. The 90% rest gives 0.22 where round 1 gave 0.25.

## 8. The picture, and what is owed

- **`docs/runprobe2/routes.png`** (1920x1080) is made: the bots, the seven bars with their verdicts, the place and gear
  swings, and the re-sizing lines, all from `tables.json`. It is drawn by `docs/runprobe2/render_routes_png.py` (Pillow) -
  this box has no headless browser and `tools/render_mockup.py` drives Edge on the PC, so the page
  `docs/runprobe2/routes.html` (styled 1920x1080, round 2 beside round 1) is kept as its HTML twin; either can be used.
- The raw row files (about 13,000 runs) stayed out of Git by the task's rule; `docs/runprobe2/tables.json` holds every number
  above with its run count, and `proto/mmaduel/engine/runprobe2/` holds the tools that make them (`measure2.mjs`,
  `table2.mjs`, `jobs.mjs`, `worth2.mjs`).

## 9. Verdict

**NOT YET.** Bars 2 and 6 pass; bar 1 passes its three parts and fails "no road above 70%"; bars 3, 4 and 5 fail after two
rounds of the keys each, with the next lever named for each: the hard fight's hidden form for bar 1b, bigger place effects
for bar 3, gloves' and the cutman's own keys for bar 4, and the tournament's remaining ~2 points of plan price (or an entry
paid in health) for bar 5. No critics until bars 1-5 pass.

RESULT: RUNPROBE2 CHECK 8/8
RESULT: bar 1 FAIL (1a +7.0 +-3.9 PASS, 1b hard 84.3% FAIL, 1c all places 19.3%+ PASS, 1d +3.0 +-3.8 PASS)
RESULT: bar 2 PASS (+4.0 +-3.3)
RESULT: bar 3 FAIL (rest -4.9 +-3.7, doctor +1.4 +-2.8, teacher +1.1 +-2.6, gym -2.0 +-3.3, shop -3.8 +-3.5, event -0.1 +-4.3, belt -0.2 +-3.3, hard -0.5 +-4.8, tournament -1.8 +-3.4; 200 each)
RESULT: bar 4 FAIL (guard +2.6 +-3.1 on 400, gloves +1.4 +-3.2 on 400, shins +3.2 +-3.8, cutman +2.5 +-4.0; best pair cutman+guard +6.9 +-3.1 on 400, +7.4 +-4.2 on 200)
RESULT: bar 5 FAIL (entered 56.0% of 300 runs, 84.0% of its forks; forced avoid 59.7 v forced take 58.7: +1.0 +-3.8, 150 each)
RESULT: bar 6 PASS
RESULT: bar 7 REPORTED (+0.4 +-4.2 kept, +3.5 +-4.2 lever-off, 300 each)
RESULT: check_runprobe1 7/7
RESULT: check_run 11/11
RESULT: check_kd20 19/19
RUNPROBE2 DONE
