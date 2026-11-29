# BUILDUP1 - the fighter and deck build-up, greybox (seat BUILDER, S581)

Read first: the map frame `pcplan` ("Puncher's Chance: THE PLAN NOW"), TASK_BUILDUP1.md, design doc 6.1-6.4 + Feedback loops.
Discipline: boxing. Nothing outside `proto/twohands/buildup/` was edited; nothing committed.

## What was built (pure JS, no page)
| File | Lines | What |
|---|---|---|
| `buildup/career.mjs` | ~110 | The fighter record (attributes, 12 move slots, chosen ten, upgrades, injury cards, cuts, rank, tier, money, coach, record) and the loop: `offer()` (tune-up / even / step-up, or a title fight / defence), `camp(picks)` (2 of Sharpen / Scout / Heal), `weighIn()` (heavy 1 in 5: cut card +1 power -2 stamina, or miss weight -1 speed), `after(result)` (purse, rank earned, injury cards, growth, ONE reward on a win: an upgrade or a new card), `between()` (physio / rest / hire a better coach). |
| `buildup/upgrades.mjs` | ~65 | 12 card upgrades (below), max 2 per card, never +damage; 5 injury cards; `tableFor()` builds the fighter's own card table. |
| `buildup/corner.mjs` | ~40 | The corner between rounds: Drill / Cut Habit / Recover; coach level 1 offers 2 of the 3, level 2+ all three, level 3 a stronger Recover. |
| `buildup/bout.mjs` | ~60 | One grid bout between two builds on grid_bots `fairAction` (both men free, info 'none', as grid_sweep). |
| `buildup/tools/buildup_test.mjs` | ~35 | Unit test: no upgrade touches damage, max 2 a card, tables are copies, CARDS restored after a bout, one fight through the whole loop. `RESULT: node proto/twohands/buildup/tools/buildup_test.mjs -> BUILDUP_TEST PASS 52` |
| `buildup/tools/career_sim.mjs` | ~80 | Careers of 15 fights, seeded, BUILD arm v a BARE control arm on the same seeds; `one=1` prints one career fight by fight. |

### How the engine plays the upgrades (my call, as the brief asked)
grid_rules.mjs reads the module-level `CARDS[id]` everywhere (act, why, the bots' look-ahead), and card IDS are hard-wired in
the engine and bots (Jab -> Cross chain, `checkh` on a step, the bots' counter picks). So an upgraded card KEEPS ITS ID and
name; each fighter gets his own TABLE (copies of the card objects with his upgrades and injuries applied), and bout.mjs
swaps that table into CARDS only while that man plans and acts: his punches from his table, the counter waiting for him from
the other man's table, originals restored after every action. His chosen ten become his own `DISCIPLINES` entry and he a
`POOL` entry, so `deck(f)` is his ten (+ Guard, always there). No grid_*.mjs edit.
Known limit: inside one man's look-ahead the other's replies use the planner's table (he does not know your upgrades).

### The 12 upgrades (what the card DOES changes; no dmg number touched)
| Card | Upgrade | Change | Played by |
|---|---|---|---|
| Jab | Short Jab | also lands at Close | engine (reach) |
| Jab | Jab and Go | free step away after it | engine (`move`) |
| Body Jab | Stop Jab | kills his momentum | engine (`stop`) |
| Cross | Long Cross | also lands at Long | engine (reach) |
| Lead Hook | Hook and Turn | landed at Close: your next punch this turn goes past his guard | bout.mjs post |
| Liver Hook | Dig | his first step next turn costs 1 more | engine (`heavy`) |
| Uppercut | Splitting Upper | 1 of his guard does not stop it | engine (`round`) |
| Slip & Cross | Slip in the Pocket | works at Close too | engine (reach) |
| Pull Counter | Roll Under | when it lands he loses 1 action point | bout.mjs post |
| Check Hook | Pivot Hook | when it meets him, his other steps this turn cost 2 | bout.mjs post |
| Feint | Feint and Slide | free step away after it | engine (`move`) |
| Breathe | Breathe on the Move | your free step comes back | bout.mjs post |

Injury cards (each takes a move slot and is always brought, so a hurt man brings fewer real cards): Cut Eye (guard blocks 1
less), Scarred Brow (3 cuts on one open cut; the same, never heals), Hurt Hand (Cross / Lead Hook / Uppercut +1 action
point), Sore Ribs (stamina max -3), Bad Leg (a step away +1 action point).

## Feedback loops (named, capped, one-rep trial first)
| Loop | Feeds | Feeds back? | Cap in this build |
|---|---|---|---|
| CAREER: wins -> upgrades / new cards / purses -> better deck -> wins | cards, money | yes | each card 2 upgrades, no +damage; opponents rise with the tier (attributes archetype -2 / -1 / 0 / +1 at Regional / National / Contender / Title, and 0 / 2 / 4 / 6 upgrades + a better corner); growth capped at archetype +1; a step-up pays more and risks less rank |
| INJURY: a loss -> injury card -> fewer real cards -> losses | your ten | yes | at most 3 injury cards (a 4th = forced rest); Heal in camp, physio $400, rest a week; scar only from 3 cuts on one OPEN cut; a hurt or losing man is offered a tune-up |
| MONEY -> COACH -> CORNER -> wins -> money | corner options | yes | coach level 3 is the top; camp cost rises with the tier |
| RANK: wins -> higher tier -> harder men -> losses -> lower tier | the ladder | yes, negative (self-correcting) | a loss drops rank; a lost belt drops you under the title line |
| CORNER READ: Cut Habit -> his read on your counters reset | his counter guess | no (once a break) | one corner pick per break |

One-rep trial (before the full sim): `node proto/twohands/buildup/tools/career_sim.mjs one=1 seed=1 style=out` and
`... style=press i=1`. The first trial showed three faults, fixed before the full run: cuts too often (6 in 15 fights, a scar
by fight 8), a permanent scar made the player take tune-ups for ever (stuck at Regional 15 fights), growth (+2 a win) ran ahead
of the ladder. Fixed: cuts only from a KO loss or head under 25% (half the time), the scar needs 3 cuts stacked on an open cut,
the scar no longer counts as "hurt" for the offer pick, growth +1 a fight (+1 more for beating a step-up).

## Sim numbers
### Run 1 - seed 1, 18 careers per arm (6 per style), ladder National 9 / Contender 20 / Title 30 rank
```
=== ARM BUILD (the whole build-up) - 18 careers x 15 fights, seed 1, 520 s
fight #         1    2    3    4    5    6    7    8    9   10   11   12   13   14   15
win %          53   44   86   67   53   64   61   50   61   83   72   56   69   64   61
money $k      0.7  0.8  0.9  1.1  1.5  1.8  2.1  2.2  2.2  2.5  2.9  3.3  3.9  4.2  4.8
injuries      0.8  0.4  0.4  0.2  0.5  0.3  0.2  0.4  0.6  0.3  0.2  0.5  0.4  0.4  0.4
cards owned   8.7  8.8  9.1  9.3  9.4  9.6  9.7  9.8  9.8  9.9  9.9  9.9  9.9  9.9  9.9
upgrades      0.2  0.4  0.9  1.4  1.7  2.1  2.6  2.8  3.3  4.1  4.7  5.3  5.9  6.5  7.1
tier (0-3)    0.0  0.0  0.0  0.1  0.2  0.3  0.5  0.5  0.5  0.7  0.8  0.9  1.1  1.2  1.3
opp ups       0.0  0.0  0.0  0.3  0.8  0.9  1.3  1.1  1.0  1.4  1.7  1.9  2.1  2.3  2.6
win % by tier: Regional 69 (n 140), National 55 (n 114), Contender 66 (n 16), Title - (n 0)
win % by offer: tuneup 75 (n 67), even 66 (n 160), stepup 35 (n 43), title - (n 0), defence - (n 0)
win % by style: out 59, press 69, counter 61
fights 1-5 61 / 6-10 64 / 11-15 64
ends: record 8.7-4.8, champions 0% (ever won a title 0%), tier reached 1.2, money $4831, coach 2.2, weeks 15.1
INJURY LOOP: win % entering hurt 68 (n 90) v healthy 60; P(new injury | loss) 78% v | win 17%; longest losing run mean 1.9, max 5, careers with a 4+ losing run 11%; rests 0.1 a career; scars 0%
CAREER LOOP: upgrades at fight 15 7.1, cards 9.9; win % after 3+ upgrades 66 (n 157) v under 3 58; win streak of 5+ 11% of careers
CORNER: picks recover 344 (bouts with it won 69%), drill 114 (bouts with it won 53%); scout saves a bout 0.1, upgrade post-effects a bout 0.0
upgrades taken: jab_short 17, cross_long 16, jab_go 15, slip_close 14, checkh_pivot 13, feint_slide 10, lhook_turn 10, liver_dig 10, pullc_roll 10, upper_split 6, bjab_stop 4, breathe_move 3

=== ARM BARE (control: no camp picks, corner, upgrades, new cards) - 18 careers x 15 fights, seed 1, 522 s
fight #         1    2    3    4    5    6    7    8    9   10   11   12   13   14   15
win %          53   44   39   58   33   50   44   56   44   33   47   36   53   56   58
money $k      0.7  0.7  0.8  0.9  0.9  0.9  1.0  1.1  1.2  1.4  1.5  1.5  1.6  1.8  2.0
injuries      0.8  0.7  1.1  1.1  1.1  1.0  1.0  0.9  1.1  1.2  1.2  1.2  1.3  1.4  1.4
cards owned   8.3  8.3  8.3  8.3  8.3  8.3  8.3  8.3  8.3  8.3  8.3  8.3  8.3  8.3  8.3
upgrades      0.0  0.0  0.0  0.0  0.0  0.0  0.0  0.0  0.0  0.0  0.0  0.0  0.0  0.0  0.0
tier (0-3)    0.0  0.0  0.0  0.0  0.1  0.1  0.1  0.0  0.1  0.2  0.1  0.1  0.1  0.2  0.2
opp ups       0.0  0.0  0.1  0.0  0.1  0.1  0.1  0.1  0.1  0.3  0.1  0.1  0.1  0.3  0.3
win % by tier: Regional 48 (n 253), National 26 (n 17), Contender - (n 0), Title - (n 0)
win % by offer: tuneup 57 (n 136), even 38 (n 128), stepup 17 (n 6), title - (n 0), defence - (n 0)
win % by style: out 43, press 52, counter 47
fights 1-5 46 / 6-10 46 / 11-15 50
ends: record 6.6-7.5, champions 0% (ever won a title 0%), tier reached 0.2, money $1996, coach 1.0, weeks 15.6
INJURY LOOP: win % entering hurt 47 (n 204) v healthy 48; P(new injury | loss) 31% v | win 15%; longest losing run mean 3.0, max 7, careers with a 4+ losing run 22%; rests 0.6 a career; scars 72%
CAREER LOOP: upgrades at fight 15 0.0, cards 8.3; win % after 3+ upgrades - (n 0) v under 3 47; win streak of 5+ 0% of careers
```
Read: the build-up is worth about +15 points of win rate over the control on the same dice (61-64% v 46-50%). NO RUNAWAY: the build arm's win rate is flat by career stage (61 / 64 / 64) while upgrades go 0 -> 7. NO DEATH SPIRAL: 4+ losing runs in 11% of careers (control 22%), max 5. But the ladder was too slow: tier 1.3 at fight 15, nobody reached a title, so the opponents never rose enough to pull the win rate back to ~55.

### Run 2 - seed 2 (fresh), the ladder now in the code: National 6 / Contender 14 / Title 22 rank
```
=== ARM BUILD (the whole build-up) - 18 careers x 15 fights, seed 2, 601 s
fight #         1    2    3    4    5    6    7    8    9   10   11   12   13   14   15
win %          67   67   44   75   72   61   75   83   50   58   67   72   75   67   50
money $k      0.7  0.8  1.1  1.3  1.7  2.0  2.3  2.9  3.2  3.8  4.6  4.9  6.9  9.0 10.4
injuries      0.4  0.3  0.4  0.4  0.3  0.3  0.3  0.4  0.5  0.3  0.4  0.3  0.3  0.4  0.6
cards owned   8.8  9.3  9.5  9.6  9.7  9.8  9.8  9.9  9.9  9.9  9.9  9.9 10.0 10.0 10.0
upgrades      0.1  0.3  0.4  1.1  1.6  2.1  2.7  3.4  3.9  4.5  5.1  5.8  6.5  7.2  7.7
tier (0-3)    0.0  0.0  0.3  0.1  0.4  0.6  0.7  0.9  1.3  1.2  1.4  1.5  1.6  1.8  1.9
opp ups       0.0  0.0  0.7  0.2  0.9  1.4  1.4  1.8  2.6  2.1  2.7  2.7  3.2  3.7  3.8
win % by tier: Regional 69 (n 108), National 63 (n 88), Contender 65 (n 63), Title 55 (n 11)
win % by offer: tuneup 77 (n 67), even 65 (n 162), stepup 45 (n 30), title 67 (n 6), defence 40 (n 5)
win % by style: out 63, press 72, counter 61
fights 1-5 65 / 6-10 66 / 11-15 66
ends: record 9.3-4.7, champions 6% (ever won a title 22%), tier reached 1.8, money $10390, coach 2.6, weeks 15.0
INJURY LOOP: win % entering hurt 76 (n 82) v healthy 61; P(new injury | loss) 73% v | win 17%; longest losing run mean 1.7, max 3, careers with a 4+ losing run 0%; rests 0.0 a career; scars 0%
CAREER LOOP: upgrades at fight 15 7.7, cards 10.0; win % after 3+ upgrades 71 (n 150) v under 3 59; win streak of 5+ 56% of careers
CORNER: picks recover 385 (bouts with it won 67%), drill 74 (bouts with it won 59%); scout saves a bout 0.1, upgrade post-effects a bout 0.1
upgrades taken: cross_long 17, jab_short 16, jab_go 16, pullc_roll 13, slip_close 13, checkh_pivot 13, lhook_turn 13, feint_slide 12, liver_dig 9, upper_split 7, breathe_move 6, bjab_stop 3

=== ARM BARE (control: no camp picks, corner, upgrades, new cards) - 18 careers x 15 fights, seed 2, 554 s
fight #         1    2    3    4    5    6    7    8    9   10   11   12   13   14   15
win %          39   42   33   69   33   42   42   64   50   31   39   53   50   39   50
money $k      0.6  0.7  0.9  0.9  1.0  1.2  1.3  1.5  1.7  1.9  2.1  2.4  2.5  2.7  2.9
injuries      0.6  0.8  1.0  0.8  0.8  0.9  1.1  1.2  1.2  1.3  1.4  1.4  1.5  1.5  1.7
cards owned   8.3  8.3  8.3  8.3  8.3  8.3  8.3  8.3  8.3  8.3  8.3  8.3  8.3  8.3  8.3
upgrades      0.0  0.0  0.0  0.0  0.0  0.0  0.0  0.0  0.0  0.0  0.0  0.0  0.0  0.0  0.0
tier (0-3)    0.0  0.0  0.2  0.0  0.1  0.2  0.2  0.2  0.2  0.3  0.2  0.3  0.3  0.3  0.3
opp ups       0.0  0.0  0.4  0.0  0.3  0.3  0.4  0.4  0.4  0.6  0.4  0.6  0.4  0.7  0.5
win % by tier: Regional 50 (n 222), National 23 (n 45), Contender 0 (n 3), Title - (n 0)
win % by offer: tuneup 50 (n 131), even 40 (n 128), stepup 36 (n 11), title - (n 0), defence - (n 0)
win % by style: out 46, press 49, counter 41
fights 1-5 43 / 6-10 46 / 11-15 46
ends: record 6.1-7.6, champions 0% (ever won a title 0%), tier reached 0.4, money $2886, coach 1.0, weeks 15.2
INJURY LOOP: win % entering hurt 44 (n 217) v healthy 50; P(new injury | loss) 33% v | win 11%; longest losing run mean 3.3, max 6, careers with a 4+ losing run 33%; rests 0.2 a career; scars 94%
CAREER LOOP: upgrades at fight 15 0.0, cards 8.3; win % after 3+ upgrades - (n 0) v under 3 45; win streak of 5+ 0% of careers
```
Read (the numbers this build stands on):
- CAREER LOOP, NO RUNAWAY: win rate by stage 65 / 66 / 66 while upgrades go 0 -> 7.7 and opponents' upgrades 0 -> 3.8: the cap
  (opponents rise with the tier) holds the curve flat. A title is reachable: 22% of careers won one in 15 fights, 6% still hold
  it (defences 40%). BUT it is flat at the wrong height - 65%, and 56% of careers have a 5-win streak: the player out-grows the
  ladder. Next lever (not run): opponents' delta +1 a tier more (Regional -1 ... Title +2) or growth only on a win; target 55%.
- INJURY LOOP, NO DEATH SPIRAL in the build arm: longest losing run mean 1.7, max 3, 0% of careers with 4+ losses in a row;
  a hurt man still wins 76% (he is offered and takes the tune-up - the cap works, maybe too kindly). The CONTROL shows the
  spiral the caps prevent: no Heal pick there, so 94% end with a scar, 33% of careers have a 4+ losing run, and a hurt man
  wins 44% v 50% healthy.
- MONEY LOOP: $10.4k at fight 15, coach 2.6 average; purse jumps at Contender / Title (the curve bends up from fight 12).
- WHAT THE BUILD-UP IS WORTH: +20 points over the control on the same dice (66% v 45%), most of it from the reach upgrades and
  the Recover corner (see the 3 changes). Upgrades are spread over all 12 (Cross Long 17 ... Stop Jab 3).
- Limits of these numbers: 18 careers per arm (6 per style) - +-11 points on one fight-number column; the policy is a bot; both
  bouts are fair v fair (info none), not the committed reader opponent.

### Run 3 - seed 3, build arm only: growth only on a win (`GROW.loss = 0`, now the code's default; `loss: 1` = run 2)
```
=== ARM BUILD (the whole build-up) - 18 careers x 15 fights, seed 3, 528 s
fight #         1    2    3    4    5    6    7    8    9   10   11   12   13   14   15
win %          50   69   64   61   75   58   78   53   64   61   67   61   42   67   64
money $k      0.7  0.8  1.1  1.5  1.8  2.0  2.5  3.0  3.7  3.7  4.1  5.3  6.4  7.5  9.2
injuries      0.3  0.2  0.3  0.4  0.3  0.5  0.3  0.5  0.2  0.4  0.4  0.6  0.6  0.6  0.3
cards owned   8.6  8.8  9.1  9.3  9.4  9.5  9.7  9.9  9.9  9.9 10.0 10.0 10.0 10.0 10.0
upgrades      0.2  0.6  0.8  1.1  1.7  2.2  2.7  3.0  3.5  4.1  4.7  5.3  5.7  6.3  6.9
tier (0-3)    0.0  0.0  0.3  0.3  0.4  0.7  0.7  1.0  1.2  1.1  1.4  1.4  1.7  1.4  1.7
opp ups       0.0  0.0  0.5  0.9  0.9  1.5  1.2  2.1  2.2  2.2  2.6  2.8  3.3  2.7  3.2
win % by tier: Regional 70 (n 105), National 57 (n 100), Contender 62 (n 55), Title 30 (n 10)
win % by offer: tuneup 86 (n 67), even 58 (n 163), stepup 42 (n 30), title 22 (n 9), defence 100 (n 1)
win % by style: out 59, press 70, counter 58
fights 1-5 64 / 6-10 63 / 11-15 60
ends: record 8.6-4.9, champions 11% (ever won a title 11%), tier reached 1.7, money $9176, coach 2.5, weeks 15.1
INJURY LOOP: win % entering hurt 66 (n 85) v healthy 60; P(new injury | loss) 77% v | win 14%; longest losing run mean 1.8, max 3, careers with a 4+ losing run 0%; rests 0.1 a career; scars 0%
CAREER LOOP: upgrades at fight 15 6.9, cards 10.0; win % after 3+ upgrades 63 (n 153) v under 3 61; win streak of 5+ 28% of careers
CORNER: picks recover 370 (bouts with it won 64%), drill 87 (bouts with it won 61%), cut 1 (bouts with it won 100%); scout saves a bout 0.1, upgrade post-effects a bout 0.1
upgrades taken: cross_long 17, jab_short 16, jab_go 15, checkh_pivot 12, slip_close 11, pullc_roll 11, lhook_turn 10, upper_split 8, feint_slide 7, liver_dig 7, bjab_stop 5, breathe_move 5
```
Read: the lever moves the right way but not far enough - 64 / 63 / 60 by stage (run 2: 65 / 66 / 66), 5-win streaks 28% of careers
(was 56%), the title is now a real wall (title fights won 22%, 11% of careers champions). Still too easy where the policy picks:
tune-ups 86%, Regional 70%. Next, not run: the tune-up pays less rank (+1) and the Regional delta -2 -> -1 for even and
step-up men only, aiming at Regional ~58% and the whole career ~55%.

### Run 4 - seed 4, build arm: run 3 + Regional even / step-up men 1 stronger + a tune-up win +1 rank (REVERTED)
```
=== ARM BUILD (the whole build-up) - 18 careers x 15 fights, seed 4, 567 s
fight #         1    2    3    4    5    6    7    8    9   10   11   12   13   14   15
win %          25   33   75   56   67   56   78   53   69   44   67   78   69   61   50
money $k      0.6  0.7  0.8  1.0  1.2  1.4  1.9  2.1  2.2  2.7  3.2  3.9  4.9  6.2  7.2
injuries      0.9  0.8  0.5  0.4  0.4  0.4  0.4  0.6  0.2  0.5  0.5  0.3  0.4  0.5  0.7
cards owned   8.4  8.6  8.9  9.0  9.2  9.4  9.5  9.6  9.6  9.6  9.8  9.8  9.8  9.9  9.9
upgrades      0.1  0.2  0.6  1.0  1.5  1.8  2.4  2.8  3.4  3.8  4.3  5.0  5.6  6.1  6.6
tier (0-3)    0.0  0.0  0.1  0.1  0.1  0.3  0.4  0.6  0.6  0.8  0.9  0.9  1.2  1.2  1.4
opp ups       0.0  0.0  0.2  0.3  0.3  0.5  1.0  1.0  1.2  1.8  1.7  1.8  2.4  2.7  2.7
win % by tier: Regional 56 (n 158), National 59 (n 75), Contender 73 (n 30), Title 57 (n 7)
win % by offer: tuneup 74 (n 78), even 53 (n 157), stepup 46 (n 28), title 25 (n 4), defence 100 (n 3)
win % by style: out 50, press 72, counter 54
fights 1-5 51 / 6-10 60 / 11-15 65
ends: record 8.1-5.5, champions 6% (ever won a title 6%), tier reached 1.3, money $7170, coach 2.1, weeks 15.4
INJURY LOOP: win % entering hurt 68 (n 101) v healthy 53; P(new injury | loss) 88% v | win 21%; longest losing run mean 2.0, max 4, careers with a 4+ losing run 6%; rests 0.4 a career; scars 0%
CAREER LOOP: upgrades at fight 15 6.6, cards 9.9; win % after 3+ upgrades 70 (n 128) v under 3 49; win streak of 5+ 28% of careers
CORNER: picks recover 358 (bouts with it won 65%), drill 104 (bouts with it won 45%); scout saves a bout 0.1, upgrade post-effects a bout 0.0
upgrades taken: jab_short 17, cross_long 15, jab_go 14, slip_close 13, checkh_pivot 13, pullc_roll 10, lhook_turn 8, liver_dig 8, feint_slide 7, upper_split 6, breathe_move 5, bjab_stop 2
```
Read: the RUNAWAY appears - win rate climbs 51 / 60 / 65 by stage, 70% after 3+ upgrades v 49% before. The harder start slows
promotion (tier 1.4 at fight 15), so the deck outgrows the tier it is stuck in. Lesson: the career loop's cap is the LADDER'S
PACE, not the opening difficulty; a harder start with the same ladder breaks it. Reverted to run 3 (the code's default; the
rule stays as TIERS[0].hard). Next lever to try instead: tie promotion to upgrades too (a fighter with 4+ upgrades gets offered
the next tier's men), or opponents' upgrades follow the player's count, not only his tier.

### Run 5 - seed 5, build arm: run 3 + opponents' upgrades follow yours (`MATCH.ups = 2`: his = max(tier's, yours - 2) +- the offer) - THE CODE'S DEFAULT NOW
```
=== ARM BUILD (the whole build-up) - 18 careers x 15 fights, seed 5, 481 s
fight #         1    2    3    4    5    6    7    8    9   10   11   12   13   14   15
win %          53   81   67   69   61   50   56   58   47   44   61   64   47   72   69
money $k      0.7  0.8  1.1  1.5  1.9  2.1  2.3  2.8  3.4  3.6  3.5  4.6  5.7  5.6  7.6
injuries      0.4  0.3  0.4  0.3  0.3  0.3  0.4  0.6  0.7  0.8  0.5  0.4  0.5  0.3  0.3
cards owned   8.3  8.7  9.1  9.2  9.3  9.4  9.5  9.6  9.7  9.8  9.8  9.9  9.9  9.9  9.9
upgrades      0.4  0.9  1.1  1.6  2.1  2.5  2.9  3.3  3.7  4.1  4.6  5.2  5.6  6.2  6.9
tier (0-3)    0.0  0.0  0.3  0.4  0.6  0.7  0.8  0.8  1.0  1.1  1.0  1.2  1.2  1.2  1.6
opp ups       0.0  0.0  0.6  0.9  1.3  1.4  1.8  1.5  2.0  2.3  2.0  2.7  3.2  3.4  4.1
win % by tier: Regional 65 (n 113), National 56 (n 108), Contender 58 (n 42), Title 43 (n 7)
win % by offer: tuneup 68 (n 80), even 61 (n 154), stepup 36 (n 29), title 43 (n 7), defence - (n 0)
win % by style: out 58, press 68, counter 54
fights 1-5 66 / 6-10 51 / 11-15 63
ends: record 8.5-5.5, champions 17% (ever won a title 17%), tier reached 1.6, money $7622, coach 2.4, weeks 15.0
INJURY LOOP: win % entering hurt 66 (n 100) v healthy 56; P(new injury | loss) 75% v | win 19%; longest losing run mean 2.1, max 4, careers with a 4+ losing run 6%; rests 0.0 a career; scars 0%
CAREER LOOP: upgrades at fight 15 6.9, cards 9.9; win % after 3+ upgrades 61 (n 164) v under 3 59; win streak of 5+ 22% of careers
CORNER: picks drill 112 (bouts with it won 56%), recover 357 (bouts with it won 63%), cut 2 (bouts with it won 100%); scout saves a bout 0.0, upgrade post-effects a bout 0.0
upgrades taken: jab_go 16, cross_long 16, jab_short 15, slip_close 15, checkh_pivot 11, feint_slide 10, liver_dig 10, lhook_turn 8, pullc_roll 8, breathe_move 6, upper_split 5, bjab_stop 4
```
Read: the career loop's cap now holds on two legs (the tier AND your own deck): win % after 3+ upgrades 61 v 59 under 3 (run 4:
70 v 49; run 3: 63 v 61), 5-win streaks 22% of careers (run 2: 56%), 17% of careers win a title, by stage 66 / 51 / 63 (no climb;
the dip at 6-10 is National's arrival, n = 18 a column). Whole career ~60%: still 5 points above the 55% target, now from the
policy (tune-ups won 68%) rather than the deck. No death spiral: max losing run 4, 6% of careers. The price: an upgrade no
longer wins you fights on its own - it changes HOW you win (which is the rule's point: what a card does, not +power), so its
value has to show in style and choices (change 2 below), not in the win rate.

### Defaults in the code after the 5 runs
Ladder National 6 / Contender 14 / Title 22 rank; growth only on a win (+1 more for a step-up); opponents' upgrades follow yours
(MATCH.ups 2); Regional `hard` 0 (run 4's rule off); tune-up +2 / -3 rank.

## What is left
- A page (career screen + the corner pick in grid.html) - nothing here has a picture yet.
- The player decides; the sim's policy (pick the offer, camp, reward, corner) is a bot. Habits/Scout need the reader opponent.
- Fatigue junk cards and the drawn hand (BEING TRIED on the map) - Cut Habit only means something once there is a hand.
- Rivals with a revenge card, the mandatory challenger, a rule per tier (6.3), weight classes.
- Kickboxing decks (the upgrades are boxing only).
- The look-ahead does not picture the other man's upgrades or the post effects.

## The 3 changes that would take the build-up to 8/10 depth and 8/10 fun
Honest score of this greybox now: depth 6/10, fun 5/10 (my read, not a critic's). It works and it is capped, but three things
are thin: (a) RECOVER is picked in 3 of 4 corner breaks and is a heal - the design doc (Ziva) wanted the corner to be "a
choice between rounds, not a heal"; Cut Habit was NEVER picked (in a fight with no drawn hand, cutting a card only removes
options); (b) the upgrade side effects the engine cannot see (Hook and Turn, Roll Under, Pivot Hook, Breathe on the Move)
fired 0.0 times a bout and Scout saved 0.1 counters a bout - most of the gain comes from reach changes (Short Jab, Long
Cross, Slip in the Pocket: the three most taken); (c) the career choices are mostly obvious (Sharpen + Scout every camp
when healthy; the tune-up when hurt).

1. THE DRAWN HAND + FATIGUE JUNK FIRST, THEN THE CORNER ON IT. Deal 5 of the ten each turn (the map's BEING TRIED item). Then
   Cut Habit (thin the deck: your best cards come more often), Drill (a new card into the draw) and Fatigue junk from heavy
   punches (Recover = shuffle the junk out, not +health) are three real deck choices, and the 12-slots / 10-brought / injury
   card rule starts to bite (a hurt hand is a dead card in your hand). Without a hand, the corner and the deck size do almost
   nothing; with it, they are the deckbuilder. Probe it on this sim first: Cut Habit pick rate over 20%, Recover under 40%.
2. UPGRADES THE LOOK-AHEAD CAN SEE, AND A FORK ON EVERY CARD. Move the four post effects into card fields the bots score
   (grid_bots score() reads reach / move / stop / heavy / round only), so the planner plays toward them, and give every card
   TWO paths that exclude each other (Jab: Short Jab = in-fighter OR Jab and Go = out-fighter), so each upgrade turns the
   fighter into a style, not just a better one. The bar: no upgrade taken in more than 25% of careers that take any (today
   Short Jab 17 of 18).
3. OFFERS WITH A STORY: THE RIVAL, THE MANDATORY AND A RULE PER TIER (6.3). Today a fight is a strength choice. Add: the man who
   beat you comes back with one revenge card only for you; after 3 wins a mandatory challenger you cannot duck; each tier adds
   one ring rule (a referee who breaks clinches fast, a small ring, four rounds) that changes which ten you bring. Scout then
   shows HIS habits (what the reader bot plays), not a free dodge, so the camp is a real read. That makes the career the
   content (risk 3 in the doc) and every offer a decision with a reason.
