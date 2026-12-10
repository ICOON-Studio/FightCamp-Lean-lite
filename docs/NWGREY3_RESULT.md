# NWGREY3 - New World builds greybox, round 3: grapplers that grow, trees + signatures, the cap read against the best (S612)

**In one line:** smaller art packages make a grappler's extra points count almost as much as a striker's (it passes, just), but the first Boxing and Wrestling trees are far too strong for Boxing: a run-end boxer with a full tree wins up to 86% against the field. After two tuning rounds the trees are stopped here, and the next fix is to make a tree point cost as much as an attribute point.

Worktree E:/FightCamp/wt/nwgrey1, branch nwgrey3. Engine node only, LOOKAHEAD v LOOKAHEAD, LIVE 1.9, idle priority, at most 2 lanes.
Rows: E:/FightCamp/wt_tmp/NWGREY3 (deleted once tabled; each summary is kept in docs/nwgrey3/*.json).
Balance and depth only: nothing here is built or played, so no fun score.

## 1. Step 1: grapplers that grow (the package fix, four arms)

NWGREY2's run end (20 placed) put the grapplers at their stat cap from the start, so their last points had nowhere to go. The measure
is the **+11 swing**: per art, 16 fresh builds (9 placed) and **the same builds with 11 more points** (one at a time to a bar below its
cap), both v the run-end field with the same opponents and seeds (paired: nwgrey3/run3.mjs grow2, 8,192 bouts an arm). The bar: the
grappler that gains least is within a factor 1.5 of the striker that gains most.

| arm | what changes | Boxing start -> end (+11) | Kickboxing | Wrestling | BJJ | factor |
|---|---|---|---|---|---|---|
| ECB2 | NWGREY2's packages (the red) | 33.1 -> 56.1 (**+22.9** +-3.2) | 33.3 -> 59.2 (**+26.0** +-2.6) | 30.7 -> 50.5 (**+19.8** +-2.9) | 44.3 -> 46.7 (**+2.4** +-1.9) | 10.86 FAIL |
| T6 | ECB2 + a sixth tier: the grappler's own bar to 12, stat 6 | 38.3 -> 56.7 (**+18.5** +-3.3) | 25.5 -> 50.8 (**+25.2** +-2.2) | 30.9 -> 50.5 (**+19.6** +-3.2) | 45.5 -> 56.5 (**+11.1** +-2.2) | 2.28 FAIL |
| G | **smaller packages: today's four at the run end** (the pick) | 27.9 -> 52.5 (**+24.6** +-3.8) | 30.9 -> 55.6 (**+24.7** +-2.2) | 24.0 -> 45.1 (**+21.1** +-2.6) | 30.5 -> 47.0 (**+16.5** +-3.9) | 1.50 pass |
| GT6 | G + the sixth tier | 20.7 -> 46.2 (**+25.6** +-2.7) | 22.8 -> 51.4 (**+28.6** +-2.7) | 22.3 -> 38.9 (**+16.7** +-2.7) | 26.9 -> 46.3 (**+19.5** +-3.1) | 1.72 FAIL |

(+-: the standard error over the 16 pairs.)

RESULT: grow ECB2 -> strikers best +26.0, grapplers least +2.4, factor 10.86 (FAIL: above 1.5)
RESULT: grow T6 -> strikers best +25.2, grapplers least +11.1, factor 2.28 (FAIL: above 1.5)
RESULT: grow G -> strikers best +24.7, grapplers least +16.5, factor 1.50 (within 1.5: pass)
RESULT: grow GT6 -> strikers best +28.6, grapplers least +16.7, factor 1.72 (FAIL: above 1.5)

**The pick is G**, and it passes only just (1.50, with about 3-4 points of error on each art). What was found on the way: NWGREY2
said the grapplers saturate, but the measure shows it is **BJJ** that stalls (+2.4 on NWGREY2's packages); the Wrestler already grew
(+19.8). The sixth tier alone helps BJJ (+11.1) but not enough; together with G it overshoots Kickboxing (+28.6).

The G packages: every art's package is the one that fits today's fighter engine-equivalently **at 20 placed points** (Cardio held at
4 or less, since Cardio past 4 is live). The fit decides them: today's Boxer can only be 10 / 10 / 4 / 2 / 6 / 4 at 20 placed, and
today's Kickboxer (accuracy held at 3) has room for one package point only.

| art | NWGREY2 package (ECB2) | G package | today's fighter at 20 placed (Pow / Spd / Wrs / Gnd / IQ / Car) | a fresh fighter's art bar (9 placed) |
|---|---|---|---|---|
| Boxing | Speed +5, Power +3 | Speed +3, Power +1 | 10 / 10 / 4 / 2 / 6 / 4 | Speed 5 (stat 3) |
| Kickboxing | Power +3, Speed +1 | Power +1 | 7 / 8 / 4 / 4 / 6 / 4 | Power 3 (stat 2) |
| Wrestling | Wrestling +7, Power +4, Ground +3, Speed +1 | Wrestling +3, Power +1 | 6 / 6 / 9 / 5 / 8 / 2 | Wrestling 5 (stat 3) |
| BJJ | Ground +7, Ring IQ +4, Wrestling +3 | Ground +3, Ring IQ +1 | 6 / 6 / 5 / 9 / 8 / 2 | Ground 5 (stat 3) |

Today's four at 20 placed play **the very same bouts** as today (engine-equivalent; every stat within 1):

RESULT: ident G LIVE 1.9 -> 32/32 bout logs byte-identical; TEST 2.1 -> 32/32 (today as written v today as builds at 20 placed)

## 2. Step 2: trees + signatures (Boxing and Wrestling), two probe rounds

**The shape** (COMPARE section 5): two trees an art, 3 rows x 3 nodes + one capstone, 10 points an art a run, a row-2 node needs 2
points in its tree, a row-3 node 4, the capstone 6 (so one capstone an art). Every node is a rule on a hook the engine already has,
a family stamp, or a **signature**: a copy of one of the art's own deck cards, kept outside the deck in his kit, a cooldown in his own
turns, one a turn, 2 slots, no bell tick, public like his kit. No new card. Kickboxing and BJJ keep NWGREY2's v2 ladder in this
greybox (one striker, one grappler first).

**Arena's caps** (rules.nwCap, on everywhere in this round): one bonus of each kind a card (hit / damage / breath / control: +1 at
most from the build, the ladder included), his breath -1 at most an event, **+1 Momentum a round from all build triggers together**,
no crit. Unit-checked in check_nwgrey3 T5 (with the control arm where the same bonuses stack).

**The solo swing**: 16 Boxing (or Wrestling) builds at the run end (G, 20 placed), each with **that node alone** (a signature:
equipped alone) and with none, v the run-end field (no build rules), the same seeds: 512 bouts a node (nwgrey3/run3.mjs node).
Bar: a node 2-6 (the brief's 2-5, none above 6), a capstone 4-6.

**Round 1** (docs/nwgrey3/swing_r1.md): 12 / 40 inside, 9 above 6, 19 under. The striking signatures were the outliers (Cross at
cooldown 3 **+16.0**, Jab at cooldown 2 **+12.7**), so were once-a-round damage nodes (+9.8); every Momentum node read about 0
(Top pressure 3.7 fires a bout: -0.3), and nodes on rare events (a FULL answer: 0.45 a bout; a takedown on a worn man) did nothing.
**Round 2** changed 25 nodes (signatures cooldown 4-5 and 1 more breath; damage nodes once a round or in rounds 2-3 only; Momentum
and rare triggers replaced by breath and by triggers that happen):

| node | what it does | trigger -> feeds | swing (points) | +-SE | fires a bout | bar |
|---|---|---|---:|---:|---:|---|
| BO1 Snap jab | his FAST punches +1 hit | throws a fast punch -> hit chance | +2.9 | 1.9 | 4.00 | in |
| BO2 Light feet | movement cards cost 1 less breath | a MOVE card -> breath | +2.7 | 1.5 | 3.12 | in |
| BO3 Catch and shoot | an answer that does not FAIL: his next strike that lands +1 damage | his answer -> his next landed strike's damage | +7.2 | 1.8 | 1.54 | **above 6** |
| BO4 Double up | a punch that lands after another landed that turn +1 damage, once a round | a second landed strike -> damage | +5.9 | 2.1 | 0.98 | in |
| BO5 Signature: Cross | a Cross outside the deck, cooldown 5, 1 more breath | played -> damage | +11.7 | 2.4 | 1.28 | **above 6** |
| BO6 Slick | an answer that does not FAIL gives 1 breath back | his answer -> breath | +2.3 | 1.8 | 2.45 | in |
| BO7 Quick hands | the first FAST strike that lands in round 1 +1 damage | round 1 -> damage, once a bout | +5.0 | 1.9 | 0.95 | in |
| BO8 Range finder | his FAST strikes cost 1 less breath | a fast strike -> breath | +7.0 | 1.9 | 0.00 | **above 6** |
| BO9 Signature: Jab | a Jab outside the deck, cooldown 4, 1 more breath | played -> damage | +6.6 | 2.2 | 1.25 | **above 6** |
| BOX Stick and move (capstone) | his FAST strikes +1 hit on the feet | a fast strike -> hit chance | +3.1 | 1.9 | 5.88 | under |
| BP1 Heavy hands | the first punch that lands in round 2 and in round 3 +1 damage | a landed punch -> damage, twice a bout | +3.9 | 1.4 | 0.92 | in |
| BP2 Body snatcher | the first body strike that lands each turn takes 1 breath off him | a landed body strike -> his breath | +1.2 | 1.5 | 1.46 | under |
| BP3 Cut the ring | cage cuts and forward steps cost 1 less breath | a CAGE / closer MOVE card -> breath | +2.0 | 1.7 | 2.23 | under |
| BP4 Wobble | a landed head hit of 2+ damage also takes 1 breath off him | a head hit -> his breath | +1.6 | 1.5 | 1.55 | under |
| BP5 Signature: Hook | a Hook outside the deck, cooldown 3 | played -> damage | +5.1 | 2.6 | 1.59 | in |
| BP6 Grit | +2 breath at every bell | the bell -> breath | +2.0 | 1.4 | 1.27 | under |
| BP7 Finisher | the first strike that lands on a rattled head each round +1 damage | his head at 6 or less -> damage, once a round | +5.1 | 1.6 | 0.72 | in |
| BP8 Bully | a turn with 2+ strikes landed: +1 Momentum | two landed strikes -> Momentum (the shared +1 a round) | +2.0 | 1.1 | 0.94 | under |
| BP9 Signature: Body Jab | a Body Jab outside the deck, cooldown 4, 1 more breath | played -> body damage | +6.8 | 2.3 | 0.98 | **above 6** |
| BPX Body then head (capstone) | after a body strike lands, his first head strike that lands that turn +1 damage | a landed body strike -> head damage, once a turn | +7.4 | 1.9 | 0.65 | **above 6** |
| WC1 Chain wrestling | takedowns and clinch entries cost 1 less breath | a TAKEDOWN / CLINCH card -> breath | +2.8 | 2.1 | 3.36 | in |
| WC2 Level change | his takedowns +1 control until he lands one that round | a takedown -> control | +4.8 | 2.0 | 2.74 | in |
| WC3 Clinch control | his clinch entries and clinch breaks +1 control | a clinch card -> control | -1.2 | 0.6 | 0.00 | under |
| WC4 Shot from range | his takedowns at MID range +1 control | a takedown at range -> control | +3.0 | 1.9 | 2.72 | in |
| WC5 Signature: Double Leg | a Double Leg outside the deck, cooldown 3 | played -> a takedown | +3.8 | 2.3 | 0.79 | in |
| WC6 Drive | a turn in which he lands a takedown takes 1 breath off him | a landed takedown -> his breath | +3.1 | 2.0 | 4.22 | in |
| WC7 Top rest | ending his turn on top: 1 breath back | on top -> breath | +0.5 | 1.8 | 3.96 | under |
| WC8 Ride | his strikes from the top cost 1 less breath | a ground strike -> breath | -0.2 | 1.5 | 0.68 | under |
| WC9 Signature: Single Leg | a Single Leg outside the deck, cooldown 2 | played -> a takedown | +4.0 | 2.4 | 1.56 | in |
| WCX Relentless (capstone) | his takedowns +1 control in rounds 2 and 3 | a takedown -> control | +3.5 | 1.3 | 2.72 | under |
| WG1 Heavy top | the first strike that lands each turn from the top +1 damage | a landed ground strike -> damage | +5.8 | 1.9 | 1.95 | in |
| WG2 Posture up | his strikes from the top +1 hit | a ground strike -> hit chance | +1.1 | 1.5 | 0.61 | under |
| WG3 Scrambler | escapes and stand-ups cost 1 less breath | an ESCAPE / STANDUP card -> breath | +2.8 | 1.1 | 1.38 | in |
| WG4 Wear him down | a strike that lands from the top takes 1 breath off him | a landed ground strike -> his breath | +2.1 | 1.5 | 1.14 | in |
| WG5 Signature: Overhand | a Cross outside the deck, cooldown 4, 1 more breath | played -> damage | -8.1 | 2.7 | 1.96 | under |
| WG6 Second breath | a turn that starts on 0-2 breath gets 1 more back | his low breath -> breath | +0.4 | 1.2 | 1.49 | under |
| WG7 Heavy hips | under him, the bottom man's escapes and stand-ups cost 1 more breath | his escape cards -> his breath | +6.0 | 2.0 | 1.94 | in |
| WG8 Second lungs | +1 breath at every bell | the bell -> breath | +2.5 | 1.3 | 1.82 | in |
| WG9 Signature: Clinch Entry | a Clinch Entry outside the deck, cooldown 2 | played -> the clinch | -0.7 | 1.3 | 0.27 | under |
| WGX Smother (capstone) | ending his turn on top takes 1 breath off the bottom man, once a round | on top -> his breath | +3.3 | 2.0 | 1.69 | under |

RESULT: swing -> 19/40 nodes inside their bar (2-6, capstone 4-6), 6 above 6, 15 under

The fires column counts what the bout log shows: an effect node when it pays; a passive node (a cost or a chance) by the cards of its
kind the owner played (an upper bound); Range finder (BO8) is a cost the log does not show (0.00 is not "never").

What the two rounds show:
- **A signature copy of a good deck card is worth 6.6-11.7 points** even at cooldown 4-5 and 1 more breath: it is a free card every few
  turns. The Wrestler's Overhand signature is the opposite: the bot plays it 2 times a bout and **loses 8 points** by it.
- **Breath and Momentum nodes are almost worthless** (Momentum caps at 3 and the bots rarely bank it); damage and hit nodes are worth
  4-7. The node bar (2-5 each) is reachable for damage, not for breath.
- **The Wrestler's tree is weaker than the Boxer's**: half of it lives on top position, which a run-end Wrestler reaches about once a
  bout.

**Feedback loops** (the brief's list; every trigger and what it feeds is in the table's third column):
- Finisher (BP7): damage -> a rattled head -> more Finisher. Capped once a round, +1 a card.
- Snap jab / Stick and move (BO1, BOX: +1 hit) feed Double up and Body then head (a landed strike). Capped: one hit bonus a card, Double
  up once a round, Body then head once a turn.
- His breath (Wobble, Body snatcher, Wear him down, Drive, Smother, Heavy hips): less breath -> fewer answers -> more landed -> less
  breath. Capped -1 an event, Body snatcher once a turn, Smother once a round. **Drive (WC6) fired 4.2 and Top rest (WC7) 4.0 times per
  owner-bout: above the brief's 2-a-bout line** - each needs a once-a-round cap before it is kept.
- Heavy hips (WG7) keeps the bottom man down -> more top turns -> more Heavy top / Smother. Capped by the referee's stand-up (5 turns).
- Signatures feed damage / a takedown inside one bout only; caps: one a turn, the cooldown.
- No bout passed 24 activations at either search level (no runaway).

### The fixed-plan grid with signatures (the bar: the best fixed plan <= 60%)

Today's four at the run end as builds (the Boxer with Out-fighter 6 + capstone + Pressure 3 and **both striking signatures**, Cross and
Jab; the Wrestler likewise with Double Leg and Single Leg; docs/nwgrey3/four20.json). Every fixed plan of KD20's grid (103: v12 grid
+ v14 extras + Guard + Meter plans) v LOOKAHEAD, each fighter, seats swapped, and each plan's **fire-when-ready twin** (/SIG: a ready
signature goes into the plan first, else last, else in place of its last card). Screen 8 bouts a fighter, the top 10 refined to 48.

| plan (refined, 192 bouts) | as is | fire when ready (/SIG) | signatures a bout (both men) |
|---|---:|---:|---:|
| SUB/GUARD/rec4 | 23.4 | 27.6 | 1.76 | 192 |
| MAX/FIRST/rec4 | 19.8 | 21.4 | 1.44 | 192 |
| TD/FIRST/rec4/READ | 25.5 | 28.6 | 1.61 | 192 |
| SETUP/FIRST/rec4/READ | 31.3 | 31.3 | 1.46 | 192 |
| MAX/GUARD/rec4 | 25.5 | 26.0 | 1.49 | 192 |
| TD/GUARD/rec4 | 22.9 | 27.6 | 1.71 | 192 |
| HEAD/GUARD/rec4/READ | 33.9 | 30.7 | 1.54 | 192 |
| METER/FIRST/rec4/READ | 22.9 | 28.6 | 1.68 | 192 |
| LEGS/FIRST/rec4/READ | 20.3 | 18.8 | 1.33 | 192 |

RESULT: fixed plans with signatures -> best HEAD/GUARD/rec4/READ 33.9% (192 bouts; screen best 37.5% of 206 at 32 bouts) - pass (<= 60); fire when ready moves a plan -3.2 to +5.7
RESULT: fixed plans without signatures (trees on) -> best SETUP/FIRST/rec4/READ 34.4% (screen, 32 bouts)

So signatures do **not** become the fixed plan: the bot spends them as well as any script does. Their problem is size, not timing.

## 3-4. The search with the trees on, and the cap read against the best

The lists: per art 63 builds (bars drawn uniformly from every legal build at the level, a tree pick drawn uniformly from every legal
pick), the extremes, today's four. **Start: 9 placed + 4 tree points. Run end: 20 placed + 10 tree points** (today's four exactly).
Each build v the field of 16 (today's four + 3 drawn an art, with trees) for 32 bouts; the top 40 refined to 192. Then **the top 20
in a round robin** (4 bouts a pairing): the cap.

#### At the start (9 placed + 4 tree points)

| build | art | Power / Speed / Wrestling / Ground / Ring IQ / Cardio | top bar | pure / mixed | win % v the field | bouts |
|---|---|---|---|---|---:|---:|
| boxing_8.5.2.3.5.2~BO2BO3BO4BO5 | BOXING | 8 / 5 / 2 / 3 / 5 / 2 | Power | mixed | 74.0 | 192 |
| kickboxing_5.2.2.4.7.2 | KICKBOXING | 5 / 2 / 2 / 4 / 7 / 2 | Ring IQ | mixed | 73.4 | 192 |
| boxing_5.7.3.3.3.4~BO1BO4BO5BP2 | BOXING | 5 / 7 / 3 / 3 / 3 / 4 | Speed | pure | 72.9 | 192 |
| boxing_5.7.3.2.5.3~BO1BP1BP4BP6 **(today)** | BOXING | 5 / 7 / 3 / 2 / 5 / 3 | Speed | pure | 72.8 | 180 |
| boxing_6.6.3.2.5.3~BO3BP1BP3BP6 | BOXING | 6 / 6 / 3 / 2 / 5 / 3 | Power + Speed | pure | 70.8 | 192 |
| kickboxing_5.5.2.3.5.2 **(today)** | KICKBOXING | 5 / 5 / 2 / 3 / 5 / 2 | Power + Speed + Ring IQ | mixed | 70.0 | 180 |
| kickboxing_6.2.5.2.5.2 | KICKBOXING | 6 / 2 / 5 / 2 / 5 / 2 | Power | mixed | 69.8 | 192 |
| wrestling_3.4.5.3.8.2~WC4WC5WC6WG3 | WRESTLING | 3 / 4 / 5 / 3 / 8 / 2 | Ring IQ | mixed | 64.8 | 192 |
| wrestling_3.5.7.3.5.2~WC2WC3WG1WG2 **(today)** | WRESTLING | 3 / 5 / 7 / 3 / 5 / 2 | Wrestling | mixed | 64.2 | 180 |
| wrestling_7.2.7.2.5.2~WC2WG1WG2WG4 | WRESTLING | 7 / 2 / 7 / 2 / 5 / 2 | Power + Wrestling | pure | 64.1 | 192 |
| boxing_5.5.2.6.5.2~BO1BP1BP2BP3 | BOXING | 5 / 5 / 2 / 6 / 5 / 2 | Ground | mixed | 62.5 | 192 |
| bjj_3.5.3.7.5.2 **(today)** | BJJ | 3 / 5 / 3 / 7 / 5 / 2 | Ground | pure | 62.2 | 180 |
| boxing_6.8.4.2.2.3~BO1BO3BO4BP3 | BOXING | 6 / 8 / 4 / 2 / 2 / 3 | Speed | pure | 60.9 | 192 |
| kickboxing_5.8.2.2.2.3 | KICKBOXING | 5 / 8 / 2 / 2 / 2 / 3 | Speed | pure | 60.4 | 192 |
| kickboxing_5.3.2.4.6.2 | KICKBOXING | 5 / 3 / 2 / 4 / 6 / 2 | Ring IQ | mixed | 60.4 | 192 |
| boxing_9.6.3.3.2.2~BO1BO3BP1BP2 | BOXING | 9 / 6 / 3 / 3 / 2 / 2 | Power | pure | 59.9 | 192 |
| boxing_9.6.4.2.2.2~BO3BP1BP2BP5 | BOXING | 9 / 6 / 4 / 2 / 2 / 2 | Power | pure | 58.9 | 192 |
| kickboxing_6.6.2.2.3.3 | KICKBOXING | 6 / 6 / 2 / 2 / 3 / 3 | Power + Speed | pure | 57.8 | 192 |
| kickboxing_6.5.2.5.2.2 | KICKBOXING | 6 / 5 / 2 / 5 / 2 / 2 | Power | pure | 57.8 | 192 |
| kickboxing_7.7.2.2.2.2 | KICKBOXING | 7 / 7 / 2 / 2 / 2 / 2 | Power + Speed | pure | 57.6 | 192 |

| attribute | best build where it is the top bar | win % | bouts |
|---|---|---:|---:|
| Power | boxing_8.5.2.3.5.2~BO2BO3BO4BO5 | 74.0 | 192 |
| Speed | boxing_5.7.3.3.3.4~BO1BO4BO5BP2 | 72.9 | 192 |
| Wrestling | wrestling_3.5.7.3.5.2~WC2WC3WG1WG2 | 64.2 | 180 |
| Ground | boxing_5.5.2.6.5.2~BO1BP1BP2BP3 | 62.5 | 192 |
| Ring IQ | kickboxing_5.2.2.4.7.2 | 73.4 | 192 |
| Cardio | bjj_3.3.4.5.5.5 | 54.9 | 192 |

| art | Power / Speed / Wrestling / Ground / Ring IQ / Cardio | top bar | pure / mixed | win % v the field | bouts |
|---|---|---|---|---|---:|---:|
| boxing_8.5.2.3.5.2~BO2BO3BO4BO5 | BOXING | 8 / 5 / 2 / 3 / 5 / 2 | Power | mixed | 74.0 | 192 |
| kickboxing_5.2.2.4.7.2 | KICKBOXING | 5 / 2 / 2 / 4 / 7 / 2 | Ring IQ | mixed | 73.4 | 192 |
| boxing_5.7.3.3.3.4~BO1BO4BO5BP2 | BOXING | 5 / 7 / 3 / 3 / 3 / 4 | Speed | pure | 72.9 | 192 |
| boxing_5.7.3.2.5.3~BO1BP1BP4BP6 **(today)** | BOXING | 5 / 7 / 3 / 2 / 5 / 3 | Speed | pure | 72.8 | 180 |
| boxing_6.6.3.2.5.3~BO3BP1BP3BP6 | BOXING | 6 / 6 / 3 / 2 / 5 / 3 | Power + Speed | pure | 70.8 | 192 |
| kickboxing_5.5.2.3.5.2 **(today)** | KICKBOXING | 5 / 5 / 2 / 3 / 5 / 2 | Power + Speed + Ring IQ | mixed | 70.0 | 180 |
| kickboxing_6.2.5.2.5.2 | KICKBOXING | 6 / 2 / 5 / 2 / 5 / 2 | Power | mixed | 69.8 | 192 |
| wrestling_3.4.5.3.8.2~WC4WC5WC6WG3 | WRESTLING | 3 / 4 / 5 / 3 / 8 / 2 | Ring IQ | mixed | 64.8 | 192 |
| wrestling_3.5.7.3.5.2~WC2WC3WG1WG2 **(today)** | WRESTLING | 3 / 5 / 7 / 3 / 5 / 2 | Wrestling | mixed | 64.2 | 180 |
| wrestling_7.2.7.2.5.2~WC2WG1WG2WG4 | WRESTLING | 7 / 2 / 7 / 2 / 5 / 2 | Power + Wrestling | pure | 64.1 | 192 |
| boxing_5.5.2.6.5.2~BO1BP1BP2BP3 | BOXING | 5 / 5 / 2 / 6 / 5 / 2 | Ground | mixed | 62.5 | 192 |
| bjj_3.5.3.7.5.2 **(today)** | BJJ | 3 / 5 / 3 / 7 / 5 / 2 | Ground | pure | 62.2 | 180 |
| boxing_6.8.4.2.2.3~BO1BO3BO4BP3 | BOXING | 6 / 8 / 4 / 2 / 2 / 3 | Speed | pure | 60.9 | 192 |
| kickboxing_5.8.2.2.2.3 | KICKBOXING | 5 / 8 / 2 / 2 / 2 / 3 | Speed | pure | 60.4 | 192 |
| kickboxing_5.3.2.4.6.2 | KICKBOXING | 5 / 3 / 2 / 4 / 6 / 2 | Ring IQ | mixed | 60.4 | 192 |
| boxing_9.6.3.3.2.2~BO1BO3BP1BP2 | BOXING | 9 / 6 / 3 / 3 / 2 / 2 | Power | pure | 59.9 | 192 |
| boxing_9.6.4.2.2.2~BO3BP1BP2BP5 | BOXING | 9 / 6 / 4 / 2 / 2 / 2 | Power | pure | 58.9 | 192 |
| kickboxing_6.6.2.2.3.3 | KICKBOXING | 6 / 6 / 2 / 2 / 3 / 3 | Power + Speed | pure | 57.8 | 192 |
| kickboxing_6.5.2.5.2.2 | KICKBOXING | 6 / 5 / 2 / 5 / 2 / 2 | Power | pure | 57.8 | 192 |
| kickboxing_7.7.2.2.2.2 | KICKBOXING | 7 / 7 / 2 / 2 / 2 / 2 | Power + Speed | pure | 57.6 | 192 |

| attribute | best build where it is the top bar | win % | bouts |
|---|---|---:|---:|
| Power | boxing_8.5.2.3.5.2~BO2BO3BO4BO5 | 74.0 | 192 |
| Speed | boxing_5.7.3.3.3.4~BO1BO4BO5BP2 | 72.9 | 192 |
| Wrestling | wrestling_3.5.7.3.5.2~WC2WC3WG1WG2 | 64.2 | 180 |
| Ground | boxing_5.5.2.6.5.2~BO1BP1BP2BP3 | 62.5 | 192 |
| Ring IQ | kickboxing_5.2.2.4.7.2 | 73.4 | 192 |
| Cardio | bjj_3.3.4.5.5.5 | 54.9 | 192 |

| art | mean win % (every screened build) | best | builds | in 50-58% |
|---|---:|---:|---:|---:|
| BOXING | 45.2 | 74.0 | 63 | 16 |
| KICKBOXING | 43.3 | 73.4 | 63 | 20 |
| WRESTLING | 38.9 | 64.8 | 63 | 16 |
| BJJ | 39.3 | 62.2 | 63 | 17 |

RESULT: search 9 placed -> best 74.0% (17 above 58: FAIL); top bars in the top 20: Power, Ring IQ, Speed, Wrestling, Ground (5/6); top 10 pure 4 / mixed 6; DIVERSITY: 69 distinct builds in 50-58% of 252 screened (26 distinct shapes: art + its two leading bars), 18 of 40 refined

Round robin of the top 20:

| build | trees | win % v the other 19 | bouts |
|---|---|---:|---:|
| boxing_8.5.2.3.5.2 | BO2BO3BO4BO5 | 76.3 | 76 |
| boxing_5.7.3.2.5.3 | BO1BP1BP4BP6 | 71.1 | 76 |
| boxing_6.6.3.2.5.3 | BO3BP1BP3BP6 | 67.1 | 76 |
| kickboxing_5.5.2.3.5.2 | - | 60.5 | 76 |
| wrestling_3.5.7.3.5.2 | WC2WC3WG1WG2 | 59.2 | 76 |
| boxing_5.7.3.3.3.4 | BO1BO4BO5BP2 | 57.9 | 76 |
| boxing_5.5.2.6.5.2 | BO1BP1BP2BP3 | 57.9 | 76 |
| wrestling_3.4.5.3.8.2 | WC4WC5WC6WG3 | 55.3 | 76 |
| kickboxing_5.2.2.4.7.2 | - | 53.9 | 76 |
| wrestling_7.2.7.2.5.2 | WC2WG1WG2WG4 | 50.0 | 76 |
| boxing_9.6.3.3.2.2 | BO1BO3BP1BP2 | 50.0 | 76 |
| boxing_9.6.4.2.2.2 | BO3BP1BP2BP5 | 50.0 | 76 |
| kickboxing_6.6.2.2.3.3 | - | 48.7 | 76 |
| kickboxing_6.2.5.2.5.2 | - | 47.4 | 76 |
| kickboxing_5.3.2.4.6.2 | - | 46.1 | 76 |
| kickboxing_5.8.2.2.2.3 | - | 44.7 | 76 |
| kickboxing_7.7.2.2.2.2 | - | 42.1 | 76 |
| kickboxing_6.5.2.5.2.2 | - | 40.8 | 76 |
| boxing_6.8.4.2.2.3 | BO1BO3BO4BP3 | 36.8 | 76 |
| bjj_3.5.3.7.5.2 | - | 34.2 | 76 |

RESULT: round robin rr9_all -> best 76.3%, 5 of 20 above 58 (FAIL); by art boxing 8 builds 58.4, kickboxing 8 builds 48.0, wrestling 3 builds 54.8, bjj 1 builds 34.2

#### At the run end (20 placed + 10 tree points)

| build | art | Power / Speed / Wrestling / Ground / Ring IQ / Cardio | top bar | pure / mixed | win % v the field | bouts |
|---|---|---|---|---|---:|---:|
| boxing_9.7.2.4.9.5~BO1BO3BO5BO6BO8BP3BP4BP5BP7BP9 | BOXING | 9 / 7 / 2 / 4 / 9 / 5 | Power + Ring IQ | mixed | 85.9 | 192 |
| boxing_8.8.3.3.9.5~BO3BO4BO5BO7BO8BP2BP3BP4BP7BP9 | BOXING | 8 / 8 / 3 / 3 / 9 / 5 | Ring IQ | mixed | 82.8 | 192 |
| boxing_9.6.7.4.7.3~BO1BO2BO4BO6BO7BO9BP1BP2BP3BP6 | BOXING | 9 / 6 / 7 / 4 / 7 / 3 | Power | mixed | 80.2 | 192 |
| boxing_9.6.3.9.6.3~BO3BO4BO5BO8BO9BP3BP4BP5BP7BP9 | BOXING | 9 / 6 / 3 / 9 / 6 / 3 | Power + Ground | mixed | 78.6 | 192 |
| boxing_9.7.3.5.10.2~BO1BO3BO4BO5BO9BP3BP4BP5BP8BP9 | BOXING | 9 / 7 / 3 / 5 / 10 / 2 | Ring IQ | mixed | 78.1 | 192 |
| boxing_10.10.4.2.6.4~BO1BO2BO5BO8BO9BP1BP3BP4BP8BP9 **(today)** | BOXING | 10 / 10 / 4 / 2 / 6 / 4 | Power + Speed | pure | 77.8 | 180 |
| boxing_10.6.9.3.5.3~BO1BO2BO3BO5BO6BP1BP2BP4BP5BP7 | BOXING | 10 / 6 / 9 / 3 / 5 / 3 | Power | mixed | 77.1 | 192 |
| boxing_8.7.6.8.5.2~BO1BO3BO5BO7BO8BP1BP2BP4BP6BP9 | BOXING | 8 / 7 / 6 / 8 / 5 / 2 | Power + Ground | mixed | 77.1 | 192 |
| boxing_6.6.3.4.8.9~BO1BO3BO4BO5BO7BP3BP4BP6BP7BP8 | BOXING | 6 / 6 / 3 / 4 / 8 / 9 | Cardio | mixed | 76.6 | 192 |
| boxing_6.10.3.4.8.5~BO1BO2BO3BO5BP1BP2BP4BP6BP8BP9 | BOXING | 6 / 10 / 3 / 4 / 8 / 5 | Speed | mixed | 76.6 | 192 |
| boxing_5.8.4.7.5.7~BO1BO2BO3BO8BO9BP1BP2BP3BP6BP7 | BOXING | 5 / 8 / 4 / 7 / 5 / 7 | Speed | mixed | 76.0 | 192 |
| boxing_10.7.4.2.5.8~BO1BO3BO4BO6BO8BP3BP4BP6BP8BP9 | BOXING | 10 / 7 / 4 / 2 / 5 / 8 | Power | mixed | 75.5 | 192 |
| boxing_5.8.6.2.7.8~BO1BO3BO4BO5BO8BP1BP4BP5BP7BP9 | BOXING | 5 / 8 / 6 / 2 / 7 / 8 | Speed + Cardio | mixed | 75.0 | 192 |
| boxing_8.9.5.3.5.6~BO2BO3BO6BO7BO9BP1BP3BP6BP7BP8 | BOXING | 8 / 9 / 5 / 3 / 5 / 6 | Speed | pure | 74.5 | 192 |
| kickboxing_10.5.4.2.8.4 | KICKBOXING | 10 / 5 / 4 / 2 / 8 / 4 | Power | mixed | 73.4 | 192 |
| boxing_10.7.3.8.6.2~BO1BO2BO3BO4BO9BP4BP5BP6BP7BP8 | BOXING | 10 / 7 / 3 / 8 / 6 / 2 | Power | mixed | 73.4 | 192 |
| boxing_5.8.2.7.8.6~BO3BO4BO5BO6BO9BP1BP3BP4BP5BP8 | BOXING | 5 / 8 / 2 / 7 / 8 / 6 | Speed + Ring IQ | mixed | 73.4 | 192 |
| boxing_5.7.5.6.6.7~BO1BO3BO6BP1BP2BP4BP5BP6BP9BPX | BOXING | 5 / 7 / 5 / 6 / 6 / 7 | Speed + Cardio | mixed | 72.4 | 192 |
| boxing_6.6.3.6.7.8~BO1BO3BO4BO6BP1BP3BP4BP5BP7BP8 | BOXING | 6 / 6 / 3 / 6 / 7 / 8 | Cardio | mixed | 71.9 | 192 |
| boxing_6.10.5.5.2.8~BO1BO3BO4BO5BO6BP1BP3BP5BP6BP9 | BOXING | 6 / 10 / 5 / 5 / 2 / 8 | Speed | mixed | 70.3 | 192 |

| attribute | best build where it is the top bar | win % | bouts |
|---|---|---:|---:|
| Power | boxing_9.7.2.4.9.5~BO1BO3BO5BO6BO8BP3BP4BP5BP7BP9 | 85.9 | 192 |
| Speed | boxing_10.10.4.2.6.4~BO1BO2BO5BO8BO9BP1BP3BP4BP8BP9 | 77.8 | 180 |
| Wrestling | boxing_8.7.10.2.5.4~BO3BO5BO6BP2BP3BP4BP6BP7BP8BP9 | 65.6 | 192 |
| Ground | boxing_9.6.3.9.6.3~BO3BO4BO5BO8BO9BP3BP4BP5BP7BP9 | 78.6 | 192 |
| Ring IQ | boxing_9.7.2.4.9.5~BO1BO3BO5BO6BO8BP3BP4BP5BP7BP9 | 85.9 | 192 |
| Cardio | boxing_6.6.3.4.8.9~BO1BO3BO4BO5BO7BP3BP4BP6BP7BP8 | 76.6 | 192 |

| art | Power / Speed / Wrestling / Ground / Ring IQ / Cardio | top bar | pure / mixed | win % v the field | bouts |
|---|---|---|---|---|---:|---:|
| boxing_9.7.2.4.9.5~BO1BO3BO5BO6BO8BP3BP4BP5BP7BP9 | BOXING | 9 / 7 / 2 / 4 / 9 / 5 | Power + Ring IQ | mixed | 85.9 | 192 |
| boxing_8.8.3.3.9.5~BO3BO4BO5BO7BO8BP2BP3BP4BP7BP9 | BOXING | 8 / 8 / 3 / 3 / 9 / 5 | Ring IQ | mixed | 82.8 | 192 |
| boxing_9.6.7.4.7.3~BO1BO2BO4BO6BO7BO9BP1BP2BP3BP6 | BOXING | 9 / 6 / 7 / 4 / 7 / 3 | Power | mixed | 80.2 | 192 |
| boxing_9.6.3.9.6.3~BO3BO4BO5BO8BO9BP3BP4BP5BP7BP9 | BOXING | 9 / 6 / 3 / 9 / 6 / 3 | Power + Ground | mixed | 78.6 | 192 |
| boxing_9.7.3.5.10.2~BO1BO3BO4BO5BO9BP3BP4BP5BP8BP9 | BOXING | 9 / 7 / 3 / 5 / 10 / 2 | Ring IQ | mixed | 78.1 | 192 |
| boxing_10.10.4.2.6.4~BO1BO2BO5BO8BO9BP1BP3BP4BP8BP9 **(today)** | BOXING | 10 / 10 / 4 / 2 / 6 / 4 | Power + Speed | pure | 77.8 | 180 |
| boxing_10.6.9.3.5.3~BO1BO2BO3BO5BO6BP1BP2BP4BP5BP7 | BOXING | 10 / 6 / 9 / 3 / 5 / 3 | Power | mixed | 77.1 | 192 |
| boxing_8.7.6.8.5.2~BO1BO3BO5BO7BO8BP1BP2BP4BP6BP9 | BOXING | 8 / 7 / 6 / 8 / 5 / 2 | Power + Ground | mixed | 77.1 | 192 |
| boxing_6.6.3.4.8.9~BO1BO3BO4BO5BO7BP3BP4BP6BP7BP8 | BOXING | 6 / 6 / 3 / 4 / 8 / 9 | Cardio | mixed | 76.6 | 192 |
| boxing_6.10.3.4.8.5~BO1BO2BO3BO5BP1BP2BP4BP6BP8BP9 | BOXING | 6 / 10 / 3 / 4 / 8 / 5 | Speed | mixed | 76.6 | 192 |
| boxing_5.8.4.7.5.7~BO1BO2BO3BO8BO9BP1BP2BP3BP6BP7 | BOXING | 5 / 8 / 4 / 7 / 5 / 7 | Speed | mixed | 76.0 | 192 |
| boxing_10.7.4.2.5.8~BO1BO3BO4BO6BO8BP3BP4BP6BP8BP9 | BOXING | 10 / 7 / 4 / 2 / 5 / 8 | Power | mixed | 75.5 | 192 |
| boxing_5.8.6.2.7.8~BO1BO3BO4BO5BO8BP1BP4BP5BP7BP9 | BOXING | 5 / 8 / 6 / 2 / 7 / 8 | Speed + Cardio | mixed | 75.0 | 192 |
| boxing_8.9.5.3.5.6~BO2BO3BO6BO7BO9BP1BP3BP6BP7BP8 | BOXING | 8 / 9 / 5 / 3 / 5 / 6 | Speed | pure | 74.5 | 192 |
| kickboxing_10.5.4.2.8.4 | KICKBOXING | 10 / 5 / 4 / 2 / 8 / 4 | Power | mixed | 73.4 | 192 |
| boxing_10.7.3.8.6.2~BO1BO2BO3BO4BO9BP4BP5BP6BP7BP8 | BOXING | 10 / 7 / 3 / 8 / 6 / 2 | Power | mixed | 73.4 | 192 |
| boxing_5.8.2.7.8.6~BO3BO4BO5BO6BO9BP1BP3BP4BP5BP8 | BOXING | 5 / 8 / 2 / 7 / 8 / 6 | Speed + Ring IQ | mixed | 73.4 | 192 |
| boxing_5.7.5.6.6.7~BO1BO3BO6BP1BP2BP4BP5BP6BP9BPX | BOXING | 5 / 7 / 5 / 6 / 6 / 7 | Speed + Cardio | mixed | 72.4 | 192 |
| boxing_6.6.3.6.7.8~BO1BO3BO4BO6BP1BP3BP4BP5BP7BP8 | BOXING | 6 / 6 / 3 / 6 / 7 / 8 | Cardio | mixed | 71.9 | 192 |
| boxing_6.10.5.5.2.8~BO1BO3BO4BO5BO6BP1BP3BP5BP6BP9 | BOXING | 6 / 10 / 5 / 5 / 2 / 8 | Speed | mixed | 70.3 | 192 |

| attribute | best build where it is the top bar | win % | bouts |
|---|---|---:|---:|
| Power | boxing_9.7.2.4.9.5~BO1BO3BO5BO6BO8BP3BP4BP5BP7BP9 | 85.9 | 192 |
| Speed | boxing_10.10.4.2.6.4~BO1BO2BO5BO8BO9BP1BP3BP4BP8BP9 | 77.8 | 180 |
| Wrestling | boxing_8.7.10.2.5.4~BO3BO5BO6BP2BP3BP4BP6BP7BP8BP9 | 65.6 | 192 |
| Ground | boxing_9.6.3.9.6.3~BO3BO4BO5BO8BO9BP3BP4BP5BP7BP9 | 78.6 | 192 |
| Ring IQ | boxing_9.7.2.4.9.5~BO1BO3BO5BO6BO8BP3BP4BP5BP7BP9 | 85.9 | 192 |
| Cardio | boxing_6.6.3.4.8.9~BO1BO3BO4BO5BO7BP3BP4BP6BP7BP8 | 76.6 | 192 |

| art | mean win % (every screened build) | best | builds | in 50-58% |
|---|---:|---:|---:|---:|
| BOXING | 61.4 | 85.9 | 63 | 15 |
| KICKBOXING | 45.3 | 73.4 | 63 | 17 |
| WRESTLING | 40.5 | 65.6 | 63 | 12 |
| BJJ | 36.6 | 62.5 | 62 | 5 |

Today's four: boxing_10.10.4.2.6.4~BO1BO2BO5BO8BO9BP1BP3BP4BP8BP9 77.8% (180), kickboxing_7.8.4.4.6.4 40.0% (30), wrestling_6.6.9.5.8.2~WC2WC3WG1WG2WG3WG4WG6WG7WG9WGX 56.7% (30), bjj_6.6.5.9.8.2 56.7% (30)

RESULT: search 20 placed -> best 85.9% (37 above 58: FAIL); top bars in the top 20: Power, Ring IQ, Ground, Speed, Cardio (5/6); top 10 pure 1 / mixed 9; DIVERSITY: 49 distinct builds in 50-58% of 251 screened (29 distinct shapes: art + its two leading bars), 3 of 40 refined

Round robin of the top 20 (19 of them Boxers, so this is mostly Boxer v Boxer):

| build | trees | win % v the other 19 | bouts |
|---|---|---:|---:|
| boxing_9.7.2.4.9.5 | BO1BO3BO5BO6BO8BP3BP4BP5BP7BP9 | 65.8 | 76 |
| boxing_9.6.7.4.7.3 | BO1BO2BO4BO6BO7BO9BP1BP2BP3BP6 | 65.8 | 76 |
| boxing_9.7.3.5.10.2 | BO1BO3BO4BO5BO9BP3BP4BP5BP8BP9 | 65.8 | 76 |
| boxing_9.6.3.9.6.3 | BO3BO4BO5BO8BO9BP3BP4BP5BP7BP9 | 63.2 | 76 |
| boxing_8.8.3.3.9.5 | BO3BO4BO5BO7BO8BP2BP3BP4BP7BP9 | 61.8 | 76 |
| boxing_10.10.4.2.6.4 | BO1BO2BO5BO8BO9BP1BP3BP4BP8BP9 | 56.6 | 76 |
| boxing_6.6.3.4.8.9 | BO1BO3BO4BO5BO7BP3BP4BP6BP7BP8 | 55.3 | 76 |
| boxing_10.6.9.3.5.3 | BO1BO2BO3BO5BO6BP1BP2BP4BP5BP7 | 50.0 | 76 |
| boxing_6.10.3.4.8.5 | BO1BO2BO3BO5BP1BP2BP4BP6BP8BP9 | 50.0 | 76 |
| boxing_5.8.6.2.7.8 | BO1BO3BO4BO5BO8BP1BP4BP5BP7BP9 | 48.7 | 76 |
| kickboxing_10.5.4.2.8.4 | - | 48.7 | 76 |
| boxing_10.7.4.2.5.8 | BO1BO3BO4BO6BO8BP3BP4BP6BP8BP9 | 47.4 | 76 |
| boxing_10.7.3.8.6.2 | BO1BO2BO3BO4BO9BP4BP5BP6BP7BP8 | 47.4 | 76 |
| boxing_5.8.2.7.8.6 | BO3BO4BO5BO6BO9BP1BP3BP4BP5BP8 | 47.4 | 76 |
| boxing_5.8.4.7.5.7 | BO1BO2BO3BO8BO9BP1BP2BP3BP6BP7 | 44.7 | 76 |
| boxing_8.9.5.3.5.6 | BO2BO3BO6BO7BO9BP1BP3BP6BP7BP8 | 43.4 | 76 |
| boxing_6.6.3.6.7.8 | BO1BO3BO4BO6BP1BP3BP4BP5BP7BP8 | 36.8 | 76 |
| boxing_8.7.6.8.5.2 | BO1BO3BO5BO7BO8BP1BP2BP4BP6BP9 | 35.5 | 76 |
| boxing_5.7.5.6.6.7 | BO1BO3BO6BP1BP2BP4BP5BP6BP9BPX | 32.9 | 76 |
| boxing_6.10.5.5.2.8 | BO1BO3BO4BO5BO6BP1BP3BP5BP6BP9 | 27.6 | 76 |

RESULT: round robin rr20_all -> best 65.8%, 5 of 20 above 58 (FAIL); by art boxing 19 builds 49.8, kickboxing 1 builds 48.7

**STOP line reached:** 3 run-end builds sit above 80% v the field (85.9 / 82.8 / 80.2), the brief's "stop at a build above 80%".
They are all Boxers with a full tree and two signatures.

## 5. The bars

| bar | start (9 + 4) | run end (20 + 10) |
|---|---|---|
| step 1: a grappler's +11 within 1.5 of a striker's | **pass** 1.50 (G) | - |
| step 2: every node alone 2-6, capstone 4-6 | **FAIL** 19 / 40 inside (6 above 6, 15 under) after 2 rounds | - |
| step 2: fire-when-ready signatures, best fixed plan <= 60% | **pass** 33.9% | - |
| step 3: no build above 58% in the top-20 round robin | **FAIL** 5 of 20 (best 76.3%) | **FAIL** 5 of 20 (best 65.8%) |
| no build above 58% v the field | **FAIL** 17 above (best 74.0%) | **FAIL** 37 above (best 85.9%; 3 above 80) |
| every attribute top in some top-20 build | 5 / 6 (no Cardio) | 5 / 6 (no Wrestling) |
| a pure and a mixed build in the top 10 | pass (4 / 6) | pass (1 / 9) |
| DIVERSITY: distinct builds in 50-58% | **69** of 252 (26 shapes) | **49** of 251 (29 shapes) |
| a rule fires at most 2 times a bout | FAIL: Drive 4.2, Top rest 4.0 per owner-bout | - |

## 6. The picture

docs/nwgrey3/field.png (1920x1080, rendered with tools/render_mockup.py, opened: every dot, label and line inside the frame, no glow).
Top row: the start; bottom row: the run end; one panel an art; grey band 50-58%; today's four ringed; the top 20 outlined, red when
above 58% in the round robin. The run-end Boxing panel sits almost entirely above the cap.

## 7. Next step (the lever, not a third round of this one)

Two probe rounds did not bring the top inside the cap, so this lever stops here (CLAUDE.md "How we work" 8). What the numbers say:

1. **A tree point must cost what a bar point buys.** Step 1 measured it: +11 bar points buy +16 to +25 points, so one bar point is
   worth about 1.5-2.3. The node bar of 2-5 makes a node worth 1-3 bar points, and 10 nodes on top of 20 bar points is +10 to +30
   bar points of extra power at the run end: Boxing's run-end mean goes from 52% (G, no build rules at all, the step-1 run) to 61%, its best to 86%. **The lever: one
   budget** - a node costs one bar point (or the tree budget drops to 4-5 a run), and the solo bar becomes "worth one bar point":
   +1.5 to +2.5. Measured with this swing tool, then the same search.
2. **Signatures are a weaker copy, not a free card.** A copy of Cross, Jab or Body Jab at cooldown 4-5 is still +6.6 to +11.7. Next arm: a signature
   costs 1 more turn point (AP) as well as 1 more breath, or it is drawn from the art's set-up cards only.
3. **Every art gets a tree before art balance is read.** Kickboxing and BJJ on the old ladder fall behind (run-end means 45% and 37%),
   and the Wrestler's tree leans on a top position he rarely reaches: its nodes need triggers on his own game (the shot, the clinch).
4. Drive and Top rest get once-a-round caps (they fire 4 times a bout).

## Process notes

- The owner played games for much of the run (RAM 81-89%). Every batch waited behind nwgrey2/gate2.sh; from 19:34 a watcher also
  **paused my running node processes** (ops/Tools/proc_pause.ps1) while RAM was above 80% and resumed them under it. Before 19:34 the
  gate only checked at each batch's start, so a batch that started under 80% ran on when RAM rose (seen 18:55-19:34, the G / GT6 grow runs).
- Two lanes were stopped by the shell's 2-hour limit while paused (G / GT6 grow); their BJJ pairs were re-run with the same draws.
- Lane discipline slips, each short: two quick checks (about 15 s) ran beside the two lanes at 15:13, and a delayed follow-up started a
  third lane at 20:12 for about 30 s before I stopped my own process (PID 9484) and re-ran it later.
- I ran prior_research.py ("trees signatures build") late, at the end: it lists only the NWBUILD1 seat designs that the COMPARE
  page (read first) is built from.
- The first unpaired +11 measure (12 builds an art, not paired) read the same arm's Kickboxing at +22 and +34 across fields: too noisy
  to decide on. The paired measure replaced it (standard errors 2-4).

## Files (OWNS)

proto/mmaduel/engine/nwgrey3/ (tree3 - the trees and rules, sig3 - signatures, load3, run3 - grow / grow2 / node / field / fixed,
search3, tables3, chart3, pick3.json), check_nwgrey3.mjs, nwgrey2/build2.mjs (variants G / T6 / GT6, per-art caps), nwgrey2/fit2.mjs
(today's four at a set placed count), nwgrey1/thr.mjs (the trees and caps on the same hooks; off = NWGREY2's paths), v12/odds.mjs
(+1 guarded line: a signature's cooldown), v12/turn.mjs (+1 guarded line: cooldowns tick on his own turn), docs/nwgrey3/ (field.png /
.html, grow.json, swing.json, swing_r1.json / .md, search_9 / 20.json, rr_9 / 20.json, four20.json, sample / field lists).
No LIVE / TEST file changed. Off = byte-identical (check T1).

RESULT: check_nwgrey3 -> 46/67 FAIL: every part passes (T1 byte-identical off on LIVE 1.9 and TEST 2.1, T2 grow red on ECB2 and green on G, T3 trees, T4 signatures, T5 caps) except T6, the 21 nodes outside their solo-swing bar (the measured fail above)
RESULT: check_nwgrey2 -> 25/25 passed (ECB2)
RESULT: check_nwgrey1 -> 37/37 passed
RESULT: check_kd20 -> 19/19 passed
RESULT: check_web -> MMAWEB CHECK 15174/15174 (its MMAART1 line has no holo figure: f4_holo.js is not in this sparse worktree)
RESULT: step 1 -> G passes (1.50); ECB2 10.86, T6 2.28, GT6 1.72 fail
RESULT: step 2 -> 19/40 nodes inside after 2 rounds (FAIL, stopped); fixed plan with signatures 33.9% (pass)
RESULT: search 9 + 4 -> FAIL (best 74.0 v the field, 17 above 58; round robin 5 of 20 above 58, best 76.3); diversity 69 builds / 26 shapes
RESULT: search 20 + 10 -> FAIL (best 85.9 v the field, 37 above 58, 3 above 80; round robin 5 of 20 above 58, best 65.8); diversity 49 builds / 29 shapes

NWGREY3 DONE
