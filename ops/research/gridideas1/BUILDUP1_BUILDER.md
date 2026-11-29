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

RUN2_PLACEHOLDER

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
