# NWGREY2 - New World builds greybox, round 2: the mapping fixed, then the build search (S611)

**In one line:** the six-bar layer works, and today's four rebuild **byte-identically** on LIVE 1.9 and TEST 2.1. The build search
then **fails its top-end bars**: strikers own the top builds (best 68% at the start, 76% at the run end), and 10 of the 12 threshold
rules are too weak to matter. The owner's diversity question still has an answer: **70-81 distinct builds sit inside 50-58%**, in
20-28 different shapes. The fixes come from what was measured (section 7).

Worktree E:/FightCamp/wt/nwgrey1, branch nwgrey2. Engine node only, LOOKAHEAD v LOOKAHEAD, idle priority, at most 2 lanes.
Rows: E:/FightCamp/wt_tmp/NWGREY2 (deleted once tabled; each search summary is kept in docs/nwgrey2/search_*.json).

## 1. Step 1: six bars, and the re-fit is exact

**For the owner: a design change.** His pick had five attributes (Power, Speed, Grappling, Ring IQ, Cardio). One Grappling bar
cannot give a Wrestler his 5 in wrestling *and* a BJJ man his 5 on the ground (NWGREY1 section 3). So Grappling is split into
**Wrestling** (takedowns, clinch, top control) and **Ground** (submissions, escapes, guard). That makes six bars: **Power, Speed,
Wrestling, Ground, Ring IQ, Cardio**. This follows Fable's fallback (ops/research/NWBUILD1_FABLE.md).

The mapping (nwgrey2/build2.mjs, variant ECB2, the pick). Every bar runs 1-10 and starts at 2. The main art adds a **package**
(the art's own points), and the player places the rest. half(x) = x / 2 rounded up.

| engine stat | from | cap |
|---|---|---|
| power | half(Power) | 4 |
| speed | half(Speed) | 4 |
| accuracy | the better striking Art Rating, (2 x primary + secondary) / 6 rounded down (Boxing: Speed + Power; Kickboxing: Power + Speed) | 4 |
| wrestling | half(Wrestling) | 5 |
| grappling | half(Ground) | 5 |
| defense / composure | half(Ring IQ) | 4 |
| cardio | at least 3, half(Cardio) (the engine reads cardio only at 5; with live Cardio, section 3, it is held at 4) | - |

| art | package (points the art adds) |
|---|---|
| Boxing | Speed +5, Power +3 |
| Kickboxing | Power +3, Speed +1 |
| Wrestling | Wrestling +7, Power +4, Ground +3, Speed +1 |
| BJJ | Ground +7, Ring IQ +4, Wrestling +3 |

**Engine-equivalent fit.** The v12 engine reads power and composure only through pmod (bands 1-2 / 3-4 / 5) and cardio only at 5.
It reads every other stat raw (odds / resolve / sim / bots / turn: grep in this branch). So I fitted today's four on what the engine
reads, not on rough distance:

| fighter | bars (Pow / Spd / Wrs / Gnd / IQ / Car) | stats as built | today |
|---|---|---|---|
| Boxer | 7 / 9 / 3 / 2 / 6 / 2 | pow 4 spd 4 acc 4 wr 2 gr 1 def 3 comp 3 car 3 | 4 4 4 2 1 3 3 3 |
| Kickboxer | 5 / 7 / 3 / 3 / 5 / 2 | 3 4 3 2 2 3 3 3 | 4 4 3 2 2 3 3 4 |
| Wrestler | 6 / 6 / 9 / 5 / 8 / 2 | 3 3 3 5 3 4 4 3 | 3 3 3 5 3 4 3 4 |
| BJJ | 6 / 6 / 5 / 9 / 7 / 2 | 3 3 3 3 5 4 4 3 | 3 3 3 3 5 4 4 4 |

Every stat is within 1 and engine-equivalent, all four at **9 placed points**. (The search ran with one Ring IQ / Cardio point placed
differently on the Boxer and the Wrestler, an equally good fit. Their owned rules and their bouts are the same.)

**The re-fit:** today's four as builds play **the very same bouts**. Same seeds, LOOKAHEAD v LOOKAHEAD, all 16 pairings:

RESULT: ident ECB2 LIVE 1.9 -> 64/64 bout logs byte-identical; TEST 2.1 (BRM+SND+FLS+BRE, test21.json on main: breathe 2) -> 64/64

So all 10 gates sit **0.0 points** from today on both rule sets, by construction. I did not re-run KD20's 50-minute instrument to
show equal numbers twice. Today's columns, which the builds reproduce exactly:

| gate | LIVE 1.9 (docs/kd20/tables.md, k20_CTL) | TEST 2.1 (tables_s611_test21c.md, k20_BRM-SND-FLS-BRE) | as builds |
|---|---:|---:|---|
| Round 3 reached 60-80% | 69.1 | 63.6 | same (gap 0.0) |
| KO+TKO+SUB 45-60% | 52.4 | FAIL 60.2 (as published) | same |
| Decision 38-52% | 47.5 | 39.8 | same |
| Draws <= 2% | 0.0 | 0.0 | same |
| First-activator decisive share <= 53% | 52.2 | 51.9 | same |
| Striker-first v grappler-first 47-53% | 48.5 | 48.4 | same |
| No pairing side > 60% | 58.0 | 58.2 | same |
| Fixed plan <= 60% | 46.0 | 41.0 | same |
| Read premium >= 5 | 64.5 (14.5) | 60.9 (10.9) | same |
| LOOKAHEAD v GREEDY >= 65% | 76.1 | 79.2 | same |

RESULT: refit LIVE 1.9 -> 10/10 gates within 1.5 points (0.0: byte-identical bouts); refit TEST 2.1 -> 10/10 within 1.5 (0.0)

The price problem this exposed: under one price list, today's grapplers cost **8-10 more bar points** than the strikers for the
same engine stats. They carry about 4 more stat points, which their decks balance. No mapping family closes that gap
(nwgrey2/family2.mjs: 64 exact families, best spread 8). Hence the per-art **package**: each art's package is sized so that all
four cost the same placed points.

## 2. Step 2: make the striking bars cost what they pay

Trial = per art the pure build and the tank (8) v a field, then the field against itself, by art (bar: every art 45-55%, nothing
above 80%). Thresholds are off. I widened the field from 3 to 8-12 drawn builds an art: at 3 an art, two arms with nearly the
same fighters read 6 v 20 points of spread.

| arm | what | placed | by art Box / Kick / Wrs / BJJ | spread | worst extreme |
|---|---|---:|---|---:|---|
| M6 | NWGREY1's table on six bars | 8 | 35.4 / 67.5 / 48.8 / 48.3 | 32.1 | Kick pure 74% |
| **(a) A** | the striking Art Rating is power as well as accuracy | 8 | 39.6 / 60.0 / 45.4 / 55.0 | 20.4 | Kick pure 68% |
| **(b) B** | bars start at 4 (no exact fit: the Boxer's grappling 1 is out of reach) | 8 | 56.3 / 68.3 / 36.5 / 39.0 | 31.9 | **STOP** Boxer pure 84% |
| P | grappling arts bring +6 / +2 | 8 | 39.2 / 51.7 / 51.3 / 57.9 | 18.8 | **STOP** BJJ pure 82% |
| E | packages sized so today's four cost the same | 9 | 50.2 / 50.0 / 46.0 / 53.9 | 7.9 | **STOP** Boxer 10/10 83% |
| EC | E + each stat capped at the highest of today's four | 9 | 41.9 / 53.7 / 45.9 / 58.5 | 16.6 | 67% |
| **ECB** | EC, Boxing +1 Power, Kickboxing without +1 Speed | 10 | **51.1 / 47.7 / 47.7 / 53.5** | **5.9** | 73% |

RESULT: step 2 -> (a) 20.4 and (b) 31.9 + a STOP both fail. The pick is ECB (Claude's arm): every art 45-55%, nothing above 80%.

Why neither (a) nor (b): today's balance rests on stat gaps that differ by deck (the Boxer's +1 accuracy pays for a weaker deck).
One shared price list erases those gaps. (b) also hands everyone more striking. What works is to **price the art, not the
point**: each art brings the stats its style needs, and a stat cap stops the 5/5/5 striker the tuned roster never had. ECB2 (the
final layer) is ECB plus one more package round after the search (section 4).

## 3. Step 3: Cardio below 9, and the threshold rules

**Cardio, pick: live (arm CL).** Every Cardio point past 4 is 1/6 of a breath back a turn, paid in whole breaths: Cardio 7 is +1
every other turn, Cardio 10 is +1 a turn (today's cardio-5 effect). The engine's cardio stat is held at 4. One guarded line in
v12/state.mjs (`rules.nwCar`) and one in v12/turn.mjs (his turn count). Today's four sit at Cardio 2, so they are untouched (the
re-fit holds). The other arm, folding Cardio into Ring IQ (ECBF: five bars to buy, cardio = half(Ring IQ)), read close: 11.5 v
13.0 points of art spread, inside the noise. I kept live because it keeps the owner's named attribute and makes every grade from 5
count.

**Thresholds.** These changes are needed to meet "no rule fires more than 2 times a bout", and v2 = `rules.nwThrV: 2`
(nwgrey1/thr.mjs; v1 unchanged, check_nwgrey1 37/37):
- **A threshold reads the trained part of a bar (the bar less its art package).** With the full bar, Boxing started on Speed 7 and
  owned SPD4 and SPD7 for free, and three arts started on Power 5+ and owned POW4 for free.
- POW4 Heavy hands: first strike landed in round 2 and in round 3 +1 damage. v1 fired 4-5 a bout; once a round still fired 2.8
  and swung +6.0.
- SPD4 Quick hands: the first FAST strike that lands in round 1 +1 damage. v1's +1 hit on every fast strike fired 4.6 per
  owner-bout; once a round swung +9.0.
- IQ4 Counter sense: once a round (fired 2.8-3.2 a bout).
- New rules for the bars the split left empty, on the existing hooks (no new engine line): **WRS4** Chain wrestling (takedowns and
  clinch entries 1 breath less), **WRS10** Mat return (takedowns +1 control on a worn man), **GND7** Guard game (ground moves +1
  control from the bottom). GND4 = Scrambler, WRS7 = Top pressure, GND10 = Trapper (NWGREY1's three Grappling rules, split by what
  they read).
- The passive rules are now counted from the bout log (the owner's played or landed cards). At the odds level the bots price their
  options through the same code, so a naive mark read SPD4 at 241 a bout.

Fires per owner-bout (trial, ECB at 10 and 21 placed, every rule on): POW4 1.83 / 1.99, SPD4 1.80 / 1.81, IQ4 1.39 / 1.38,
CAR4 1.41 / 1.32, GND4 1.29 / 1.13, W4 0.66 / 0.43, the rest under 1.2. Most activations 24 in every run (no loop).

RESULT: step 3 -> live Cardio picked; every rule <= 2 fires per owner-bout (worst POW4 1.99); no bout past 24 activations

## 4. Step 4: the search (ECB2, all rules v2 + live Cardio, LIVE 1.9)

Two levels. The **start** is 9 placed points: today's four exactly, a fresh fighter. The **run end** is 20 placed (+11, the
22 -> 33 gap of the five-bar design). The sample is 63 builds an art drawn uniformly from every legal build, plus the extremes and
today's four. Each build meets the field of 16 (today's four + 3 drawn an art) for 32 bouts; the top 40 are refined to 192 bouts.

#### At the start (9 placed)

| build | art | Power / Speed / Wrestling / Ground / Ring IQ / Cardio | top bar | pure / mixed | win % v the field | bouts |
| boxing_8.8.3.2.6.2 | BOXING | 8 / 8 / 3 / 2 / 6 / 2 | Power + Speed | pure | 68.2 | 192 |
| boxing_7.9.3.2.5.3 **(today)** | BOXING | 7 / 9 / 3 / 2 / 5 / 3 | Speed | pure | 67.7 | 192 |
| kickboxing_5.5.2.4.7.2 | KICKBOXING | 5 / 5 / 2 / 4 / 7 / 2 | Ring IQ | mixed | 67.2 | 192 |
| boxing_9.7.3.3.5.2 | BOXING | 9 / 7 / 3 / 3 / 5 / 2 | Power | pure | 65.6 | 192 |
| boxing_6.9.2.2.8.2 | BOXING | 6 / 9 / 2 / 2 / 8 / 2 | Speed | mixed | 65.1 | 192 |
| boxing_9.7.4.2.5.2 | BOXING | 9 / 7 / 4 / 2 / 5 / 2 | Power | pure | 64.1 | 192 |
| kickboxing_5.7.3.3.5.2 **(today)** | KICKBOXING | 5 / 7 / 3 / 3 / 5 / 2 | Speed | mixed | 63.3 | 192 |
| boxing_6.8.5.2.5.3 | BOXING | 6 / 8 / 5 / 2 / 5 / 3 | Speed | pure | 62.0 | 192 |
| boxing_6.9.2.2.5.5 | BOXING | 6 / 9 / 2 / 2 / 5 / 5 | Speed | pure | 62.0 | 192 |
| boxing_5.10.3.4.2.5 | BOXING | 5 / 10 / 3 / 4 / 2 / 5 | Speed | pure | 61.5 | 192 |
| wrestling_8.5.9.5.7.2 | WRESTLING | 8 / 5 / 9 / 5 / 7 / 2 | Wrestling | pure | 61.5 | 192 |
| wrestling_6.6.9.5.7.3 **(today)** | WRESTLING | 6 / 6 / 9 / 5 / 7 / 3 | Wrestling | mixed | 60.4 | 192 |
| boxing_7.7.3.3.6.3 | BOXING | 7 / 7 / 3 / 3 / 6 / 3 | Power + Speed | pure | 60.4 | 192 |
| boxing_7.9.2.5.2.4 | BOXING | 7 / 9 / 2 / 5 / 2 / 4 | Speed | pure | 60.4 | 192 |
| wrestling_6.3.10.6.7.4 | WRESTLING | 6 / 3 / 10 / 6 / 7 / 4 | Wrestling | mixed | 60.4 | 192 |
| kickboxing_8.8.2.2.3.2 | KICKBOXING | 8 / 8 / 2 / 2 / 3 / 2 | Power + Speed | pure | 58.9 | 192 |
| kickboxing_7.4.2.2.6.4 | KICKBOXING | 7 / 4 / 2 / 2 / 6 / 4 | Power | mixed | 58.3 | 192 |
| wrestling_7.4.9.6.7.3 | WRESTLING | 7 / 4 / 9 / 6 / 7 / 3 | Wrestling | pure | 58.3 | 192 |
| boxing_5.7.3.3.9.2 | BOXING | 5 / 7 / 3 / 3 / 9 / 2 | Ring IQ | mixed | 58.3 | 192 |
| kickboxing_5.6.3.2.7.2 | KICKBOXING | 5 / 6 / 3 / 2 / 7 / 2 | Ring IQ | mixed | 58.1 | 192 |

| attribute | best build where it is the top bar | win % | bouts |
| Power | boxing_8.8.3.2.6.2 | 68.2 | 192 |
| Speed | boxing_8.8.3.2.6.2 | 68.2 | 192 |
| Wrestling | wrestling_8.5.9.5.7.2 | 61.5 | 192 |
| Ground | bjj_4.2.8.10.9.2 | 56.8 | 192 |
| Ring IQ | kickboxing_5.5.2.4.7.2 | 67.2 | 192 |
| Cardio | boxing_5.7.2.2.5.8 | 56.8 | 192 |

| art | mean win % | best | in 50-58% |
|---|---:|---:|---:|
| Boxing | 48.2 | 68.2 | 16 of 63 |
| Kickboxing | 43.4 | 67.2 | 14 |
| Wrestling | 41.6 | 61.5 | 12 |
| BJJ | 48.8 | 59.4 | 39 |

RESULT: search 9 placed -> best 68.2% (20 above 58: FAIL); top bars in the top 20: Power, Speed, Ring IQ, Wrestling (4/6); top 10 pure 7 / mixed 3; DIVERSITY: 81 distinct builds in 50-58% of 252 screened (20 distinct shapes: art + its two leading bars), 17 of 40 refined

#### At the run end (20 placed)

| build | art | Power / Speed / Wrestling / Ground / Ring IQ / Cardio | top bar | pure / mixed | win % v the field | bouts |
| boxing_7.10.3.6.8.6 | BOXING | 7 / 10 / 3 / 6 / 8 / 6 | Speed | mixed | 75.5 | 192 |
| kickboxing_6.9.5.3.8.5 | KICKBOXING | 6 / 9 / 5 / 3 / 8 / 5 | Speed | mixed | 75.0 | 192 |
| kickboxing_10.6.7.2.7.4 | KICKBOXING | 10 / 6 / 7 / 2 / 7 / 4 | Power | mixed | 74.5 | 192 |
| kickboxing_7.6.7.5.8.3 | KICKBOXING | 7 / 6 / 7 / 5 / 8 / 3 | Ring IQ | mixed | 73.4 | 192 |
| kickboxing_8.8.2.3.10.5 | KICKBOXING | 8 / 8 / 2 / 3 / 10 / 5 | Ring IQ | mixed | 72.9 | 192 |
| kickboxing_9.8.3.2.7.7 | KICKBOXING | 9 / 8 / 3 / 2 / 7 / 7 | Power | pure | 72.9 | 192 |
| boxing_7.9.3.10.7.4 | BOXING | 7 / 9 / 3 / 10 / 7 / 4 | Ground | mixed | 72.4 | 192 |
| kickboxing_5.8.3.4.9.7 | KICKBOXING | 5 / 8 / 3 / 4 / 9 / 7 | Ring IQ | mixed | 71.9 | 192 |
| boxing_5.10.7.3.10.5 | BOXING | 5 / 10 / 7 / 3 / 10 / 5 | Speed + Ring IQ | mixed | 71.4 | 192 |
| kickboxing_9.7.2.7.9.2 | KICKBOXING | 9 / 7 / 2 / 7 / 9 / 2 | Power + Ring IQ | mixed | 70.8 | 192 |
| boxing_10.7.10.4.5.4 | BOXING | 10 / 7 / 10 / 4 / 5 / 4 | Power + Wrestling | mixed | 70.3 | 192 |
| kickboxing_7.9.9.2.6.3 | KICKBOXING | 7 / 9 / 9 / 2 / 6 / 3 | Speed + Wrestling | mixed | 69.5 | 192 |
| boxing_6.9.7.5.8.5 | BOXING | 6 / 9 / 7 / 5 / 8 / 5 | Speed | mixed | 69.3 | 192 |
| kickboxing_9.9.7.2.7.2 | KICKBOXING | 9 / 9 / 7 / 2 / 7 / 2 | Power + Speed | pure | 69.3 | 192 |
| kickboxing_7.5.4.7.8.5 | KICKBOXING | 7 / 5 / 4 / 7 / 8 / 5 | Ring IQ | mixed | 69.3 | 192 |
| kickboxing_10.9.2.3.9.3 | KICKBOXING | 10 / 9 / 2 / 3 / 9 / 3 | Power | pure | 69.3 | 192 |
| boxing_6.10.9.3.9.3 | BOXING | 6 / 10 / 9 / 3 / 9 / 3 | Speed | mixed | 68.8 | 192 |
| boxing_8.9.8.5.5.5 | BOXING | 8 / 9 / 8 / 5 / 5 / 5 | Speed | pure | 68.2 | 192 |
| boxing_10.8.2.8.9.3 | BOXING | 10 / 8 / 2 / 8 / 9 / 3 | Power | mixed | 68.2 | 192 |
| boxing_9.10.8.4.7.2 | BOXING | 9 / 10 / 8 / 4 / 7 / 2 | Speed | pure | 67.2 | 192 |

| attribute | best build where it is the top bar | win % | bouts |
| Power | kickboxing_10.6.7.2.7.4 | 74.5 | 192 |
| Speed | boxing_7.10.3.6.8.6 | 75.5 | 192 |
| Wrestling | boxing_10.7.10.4.5.4 | 70.3 | 192 |
| Ground | boxing_7.9.3.10.7.4 | 72.4 | 192 |
| Ring IQ | kickboxing_7.6.7.5.8.3 | 73.4 | 192 |
| Cardio | boxing_5.7.2.6.10.10 | 63.0 | 192 |

| art | mean win % | best | in 50-58% |
|---|---:|---:|---:|
| Boxing | 55.4 | 75.5 | 19 of 63 |
| Kickboxing | 54.6 | 75.0 | 15 |
| Wrestling | 44.4 | 62.5 | 20 |
| BJJ | 43.6 | 59.4 | 16 of 62 |

RESULT: search 20 placed -> best 75.5% (34 above 58: FAIL); top bars in the top 20: Speed, Power, Ring IQ, Ground, Wrestling (5/6); top 10 pure 1 / mixed 9; DIVERSITY: 70 distinct builds in 50-58% of 251 screened (28 distinct shapes: art + its two leading bars), 6 of 40 refined

**The best against the best** (a round robin of the top 20 at each level, 4 bouts a pairing). This is a check I added: 12 of the
16 field fighters are random draws, and today's tuned four already beat that field at 53-68%.

RESULT: round robin 9 placed -> best 63.4%, 4 of 15 above 58 (Boxing 10 builds mean 52.1, Kickboxing 2 52.7, Wrestling 3 45.2)
RESULT: round robin 20 placed -> best 72.4% (Kickboxing 9/8/3/2/7/7), 7 of 20 above 58 (Kickboxing 11 builds mean 58.6, Boxing 9 41.7)

**The threshold swing** (each rule alone v none, the same seeds, up to 24 owners x 32 bouts; ECB at 10 placed - the rules and the
trained-bar ownership are those of ECB2, the packages one point apart):

| threshold | the rule | owners (bouts) | owners win % none -> alone | swing (points) | 2-5? | fires a bout |
|---|---|---:|---|---:|---|---:|
| POW4 | Heavy hands: the first strike that lands each turn +1 damage | 24 (768) | 50.0 -> 56.0 | +6.0 | no | 2.83 |
| POW7 | Wobble: a landed head hit of 3+ damage also takes 1 breath off him | 10 (320) | 47.5 -> 46.9 | -0.6 | no | 0.31 |
| POW10 | Finisher: a strike that lands on a rattled head +1 damage | 0 | - | - | - | - |
| SPD4 | Quick hands: his FAST strikes (jabs, body jab, teep, fast ground strikes) +1 hit (NWGREY2 v2: the first FAST strike that lands each round +1 damage) | 24 (768) | 49.9 -> 59.0 | +9.0 | **above 6** | 2.62 |
| SPD7 | Slip and go: a FULL evade, parry or frame gives him 1 breath back | 23 (736) | 48.6 -> 48.8 | +0.1 | no | 0.46 |
| SPD10 | Initiative: he opens rounds 2 and 3 (if both have it, the coin stands) | 0 | - | - | - | - |
| GND4 | Scrambler: escapes and stand-ups cost him 1 less breath | 24 (768) | 45.8 -> 47.7 | +1.8 | no | 0.00 |
| WRS7 | Top pressure: ending his turn on top +1 Momentum, once a round | 21 (672) | 44.9 -> 46.1 | +1.2 | no | 0.51 |
| GND10 | Trapper: his submissions +1 control on a winded or gassed man | 0 | - | - | - | - |
| WRS4 | Chain wrestling: his takedowns and clinch entries cost 1 less breath | 24 (768) | 43.8 -> 43.0 | -0.8 | no | 0.00 |
| WRS10 | Mat return: his takedowns +1 control on a winded or gassed man | 0 | - | - | - | - |
| GND7 | Guard game: his ground moves +1 control while he is on the bottom | 14 (448) | 34.2 -> 34.2 | +0.0 | no | 0.00 |
| IQ4 | Counter sense: a FULL answer +1 Momentum, once a turn | 24 (768) | 53.5 -> 53.9 | +0.5 | no | 1.88 |
| IQ7 | Clean hands: answer cards in hand do not count toward the hand limit (2 at most) | 17 (544) | 57.5 -> 55.7 | -1.8 | no | 0.00 |
| IQ10 | Cool head: rattled takes nothing off his hits | 0 | - | - | - | - |
| CAR4 | Second lungs: +1 breath at every bell | 24 (768) | 47.9 -> 49.6 | +1.7 | no | 1.54 |
| CAR7 | Second breath: a turn that starts on 0-1 breath gets 1 more back | 24 (768) | 42.2 -> 43.0 | +0.8 | no | 0.82 |
| CAR10 | Second wind: once a bout, the first time he is gassed it clears (fatigue to 1) and he gets 2 breath | 0 | - | - | - | - |

After the POW4 / SPD4 change: **POW4 +0.9** (1.38 fires), **SPD4 +4.0** (1.41 fires).

RESULT: swing 10 placed -> 1/12 rules move their owners 2-5 points (SPD4 +4.0), 0 above 6, 11 under 2

Layer alone (every rule off, ECB at 10, 32 bouts a build): by art Boxing 47.4, Kickboxing 40.3, Wrestling 42.0, BJJ 51.9. With the
rules on, Boxing rises (+4) and the grapplers fall (5-6): the rules that pay are the striking damage rules.

## 5. The bars

| bar | start (9) | run end (20) |
|---|---|---|
| no build above 58% v the field | **FAIL** 20 above (best 68.2) | **FAIL** 34 above (best 75.5) |
| every attribute top in some top-20 build | **FAIL** 4/6 (no Ground, no Cardio) | **FAIL** 5/6 (no Cardio) |
| a pure and a mixed build in the top 10 | pass (7 pure / 3 mixed) | pass (1 / 9) |
| DIVERSITY: distinct builds in 50-58% | **81** of 252 (20 shapes) | **70** of 251 (28 shapes) |
| each rule alone moves its owner 2-5, none above 6 | **FAIL** 1/12 in 2-5, none above 6 | not run (time) |

**For the owner's question** ("with the attributes range to 5 do the fighters look diverse?"): at the middle, yes. 70-81 different
builds are fair (50-58% v the field), and they come in 20-28 different shapes (art + its two leading bars), pure and mixed. At the
top, no: the best builds are strikers that stack Speed / Power and the two damage rules, and at the run end the grapplers have
nowhere to put their points.

## 6. The picture

docs/nwgrey2/field.png (1920x1080, rendered with tools/render_mockup.py, opened: every dot and label inside the frame, no glow).
Top row: the start; bottom row: the run end; one panel an art; grey band 50-58%; today's four ringed.

## 7. Next step (in order)

1. **Grapplers saturate at the run end.** Their packages put Wrestling / Ground at 9 (stat 5 = the cap), so +11 points buy them
   only the capped striking stats. Fix: today's four at the run-end level (as COMPARE had them, 33): smaller packages, so the
   grapplers grow into their art. The fit tool does it in one run (fit2.mjs). Or give grapplers a sixth tier through WRS10 / GND10.
2. **The flat 4/7/10 ladder is too weak.** 11 of 12 rules move their owners under 2 points, and Cardio / Ground never lead a top-20
   build at the start. That is COMPARE step 4's job (**trees + signatures**): a few rules with real choice, each measured 2-5 with
   this swing tool, the damage rules capped first.
3. **Measure the cap against the best, not against random builds.** "58% v the field" reads against 12 random fighters that
   today's tuned four already beat. Keep the field for diversity, and add the top-20 round robin as the cap (today: 4/15 and 7/20
   above 58).
4. Then re-run this search (lists, runner, tables, chart are all in nwgrey2/). About 45 minutes a level on two lanes.

## Process notes

- The owner played games during the run (RAM 81-89%). From the step-2 widening on, every batch waited behind
  nwgrey2/gate2.sh (watchdog not RED, RAM <= 80%). **Two runs started before that gate:** the 4-trial widening set at RAM 81%, and a
  12-second check_nwgrey1 at 87%.
- My first swing run had a bug: its owner filter read the full bar, not the trained one, so every swing read about 0. I found it
  with a direct probe (POW4 alone moved today's Boxer +12.5) and re-ran the swing.

## Files (OWNS)

proto/mmaduel/engine/nwgrey2/ (build2, fit2, family2, load2, grid2, run2, search2, tables2, chart2, rr2, cmp2, probe2, owners2,
gate2.sh), check_nwgrey2.mjs, nwgrey1/thr.mjs (v2 rules behind rules.nwThrV, RULES2), v12/state.mjs (+1 guarded line nwCar),
v12/turn.mjs (+1 guarded line nwCar), docs/nwgrey2/ (field.png / .html, search_9 / 20 / ecb_10 .json). No LIVE / TEST file
changed. Off = byte-identical (check S2).

RESULT: check_nwgrey2 -> 25/25 passed (ECB2)
RESULT: check_nwgrey1 -> 37/37 passed
RESULT: check_kd20 -> 19/19 passed
RESULT: check_web -> MMAWEB CHECK 15174/15174 (its MMAART1 line has no holo figure: f4_holo.js is not in this sparse worktree)
RESULT: refit -> byte-identical on LIVE 1.9 and TEST 2.1 (64/64 each); 10/10 gates at 0.0
RESULT: step 2 -> ECB: arts 51.1 / 47.7 / 47.7 / 53.5, nothing above 80%
RESULT: step 3 -> live Cardio; every rule <= 2 fires per owner-bout
RESULT: search 9 -> FAIL (best 68.2, 20 above 58); diversity 81 builds / 20 shapes
RESULT: search 20 -> FAIL (best 75.5, 34 above 58); diversity 70 builds / 28 shapes
RESULT: swing 10 -> 1/12 in 2-5, none above 6

NWGREY2 DONE
