# FORMAT_SCOPE_S605 - the final fight format: click the body, two strips, balance tied to the fighter's progression (6 Dec 2026)

Owner, S605: "you need to fix the balance on the fight scoping it with the progression of the fighter and adjust the hud
accordingly (we will use the clickacble body parts to gain some room for the strips for each player) start the trournament with
the ???? rules . This is most likely the final format we will use so make also scoping it with the progression consider designing
the menus screens we will need at lease at a basic level".

Follows (prior research read): LEVERS_SCOPE_S604 (the METHOD: one answer dominates, every choice too small), PROGRESS7 (upgrades
open no exploit; the base fight does), READSTRIP2 (the strip pays ~5 with the first punch still SHOWN), RINGCLICK1 (click page, on
the ring2d rules), QBOARD1 (his 4 over your 4), RUN_OVERVIEW_S604 + RUNDESIGN4 (the road between bouts), his answers Q-423..426.
This page does not replace LEVERS_SCOPE: phase 1 (LOCK3) and phase 2 (LEVERS1) stay the fix route. It says what they are measured
ON from now (the ? format) and across WHAT (the fighter's tiers), and adds the HUD and the menus.

## 1. The format (what "final" means here)
- Rules: the Fight4 card fight (proto/twohands/core/fight4_rules.mjs; scripts/rules/fight4 in the .exe). One man leads up to 4
  things (punches, steps, a guard), the other answers.
- THE ? STRIP: the answering man does NOT see the first punch. He sees his opponent's turn as 4 slots, each opened only as far as
  he has seen that man do the same thing from that range: ? -> kind -> kind + area -> named (core/fight4_readstrip.mjs, key exact).
- THE BOARD: two strips, his 4 and your 4, always on screen. THE HAND IS GONE from the default view: you build your turn by
  clicking HIS head / body (punch), the floor (step), yourself (guard); you answer by clicking YOUR head / body (block), the floor
  behind you (step back), him (trade). The full hand opens from one icon.
- Every bout the owner books is played in this format (S596 "Yes, I play them").

## 2. Balance, tied to progression
### 2a. What is measured first (task QFORMAT1 - a measurement, allowed by the METHOD)
Every balance number we have was taken with the first punch SHOWN. The 72% plan is "block the zone of his shown first punch": in
the ? format that information is hidden until read. So before any new fix: the fixed plan, the grid search for the best fixed
plan, how fast slots open, and the bots' own lines, all under the ? view, at four fighter tiers.

### 2b. What a fighter's progression feeds into the fight (the whole list - nothing else may change a bout)
| Progression item | Where he gets it | What it changes in the ring | Bar (a lever must be worth this or it is cut) |
|---|---|---|---|
| CARDS known (5 at the debut, up to 11) | a trained move becomes a card (SCALEUP1; the draft in a run) | more answers and leads; "Every card he knows" goes in (Q-424) | a new card +3..+6 win points v the man it answers, <= +2 v the field |
| STATS (8 on the sheet; +1 a step, potential-capped) | training weeks | hit, crit, damage, stamina, who leads at the bell | +1 stat = +2..+4 points |
| SHARPEN (one fork a card: A or B) | pads days | one card's effect; the other half is gone | the right half v its man +5; the wrong half 0..+2 |
| TRAITS (up to 4, Q-426) | belts and schools | a rule of his own (e.g. body punches tax stamina) | +5..+8 v the right style, never over +3 v the field |
| THE EYE (new, the strip's lever) | TAPE days, bouts fought, a coach | how his strip opens: TAPE pre-fills the book on the next man (his two most common leads start at "kind + area"); EYE 1/2/3 = slots open one sighting sooner / slow punches show their kind at once / one paid look a round | +5 a bout at EYE 2 v EYE 0 (LEVERS bar "a correct read +5") |
| THE MASK (the other side of the eye) | experience | how many DIFFERENT leads he owns from a range: a man with 2 leads is read by round 2, a man with 6 is not | a boss's mask is his difficulty, shown on the map |
THE EYE and THE MASK are what tie the ? strip to the career: a debutant reads nobody and is read by everybody; a champion is hard
to read. Both use switches the module already has (reveal's `read`, `slowBonus`, `paidLook`, a pre-seeded `book`).

### 2c. The tiers (the populations every balance row is run on)
| Tier | Who | Cards | Stat points over the base | Sharpen | Traits | Eye |
|---|---|---|---|---|---|---|
| T0 | debut, club novice | 5 basics | 0 | 0 | 0 | 0 |
| T1 | club belt level | 6-7 | +1 | 1 | 1 | 1 |
| T2 | regional | 8 | +2 | 2 | 2 | 1 |
| T3 | national | 9-10 | +3 | 3 | 3 | 2 |
| T4 | title | 11 | +3 (potential) | 4 | 4 | 3 |
### 2d. The bars (all under the ? view, both bot levels, Silk / Iron / Ghost in every pairing, n named in each table)
1. Same tier, house v house: every style pair 45-55, at EVERY tier (not only T0 as today).
2. The best fixed plan (PROGRESS7's grid search): <= 60 at every tier.
3. One tier up: 58-66. Two tiers: 72-82 (a boss two tiers up can be beaten, rarely; never a wall, never a coin flip).
4. Early endings within +-3 of today at T0; may rise at most +6 by T4 (bigger men hit harder - stated, not drifted into).
5. A correct read pays: the see-all reader v the hedger +10 or more (today +5.2 / +3.7 with the first punch shown).
6. No single progression item outside its own row's bar in 2b.

### 2f. Original mechanics and synergies (his S605 question on the BoardGameGeek list: "can have original mechanics and synergies with depth and fun ?")
What happened to the list: John read all 200 for the fight (BGGMECH1_JOHN.md: eight effects on the opponent), Kalli for the gym
(BGGMECH2_KALLI.md); both were sorted in EFFECTS_SCOPE_S601.md. The first three effects (Picked Apart, Dead Arm, Cut Off the Ring)
were built and probed (SYNERGY2A / 2B): they fire, but cancelling one moved a bout by 4 points at most - the fight underneath pays
every choice too little. That is why they are parked behind LEVERS, not dropped. In the ? format three of the list's ideas stop
being add-ons and become the core, and they are ours (no card battler hides a boxer's combination behind what you have SEEN him do):
| Mechanic (the list's name) | Ours, in the ? format | Synergy with |
|---|---|---|
| Deduction / Memory | the strip itself: a slot opens by what you saw him do from that range | THE EYE (progression), TAPE days |
| Telegraphed (John's effect 7) | a slot read to its NAME and answered right: that card of his rests one exchange | counter cards; the out-fighter school |
| Gun-Shy (effect 5) / Betting and Bluffing | a FEINT shows in his strip as a real punch of that area: bite twice and your counter is off next exchange | THE MASK; the counter-puncher |
| Scouting report (Kalli's five) | TAPE: his two usual leads start half open | the coach's tier; boss weeks |
| Hidden information as a resource | THE MASK: a lead you have never thrown is unreadable - a new card is strongest the first time it is thrown | every new card and sharpen fork (a reason to learn, beyond its numbers) |
The last row is the progression synergy the format gives for free: learning a card is worth its numbers PLUS one unread lead.
These enter LEVERS1's candidate list ("a read that pays a beat"); DEPTH and BALANCE are scored by critics after the probe, fun only
once a build is played (S596).

### 2e. The fix route (order)
1. QFORMAT1 measures 2a + 2c on today's rules (probe written this session; it runs when the PC's memory is free).
2. LOCK3 (running) lands; its passing switch is re-measured under the ? view before the port. If the ? view alone already takes
   the fixed plan under 60, LOCK3's switch is kept only if bars 1 and 4 still hold with it.
3. LEVERS1 (bigger exchanges / effects that bite / a read that pays a beat) is briefed ON the ? format with THE EYE as the
   "read" lever, and must clear bar 5.
4. The progression rows (bar 6) run last, item by item, on the fight that passed 1-3. Then two fresh critics (DEPTH and BALANCE
   only - nothing is rated for fun before it is played).

## 3. The HUD (task HUDQ1; mock-ups docs/format605/)
| Zone | Today (fight4_q.html) | Final format |
|---|---|---|
| Bottom 190 px | the hand: 9 cards | THE BOARD: his 4 slots and your 4 slots, the GO button, the range chips |
| Left of the ring | both strips stacked, small | free: the ring picture is wider and the men bigger |
| The men | a picture | clickable: head, body (his = punch, yours = block), the floor (steps), you (guard). Nothing is drawn on them: the pointer changes, the limb lights on the blue figure in the top bar, the numbers show in the hover panel beside the board |
| The hand | always on | one HAND icon; opens over the board |
| Every grey thing | - | says why (his rule) |
Layout: his pick Q-430 "A: side by side" - your strip bottom left under you, his bottom right under him, GO between.

## 4. The menus (basic level; mock-ups docs/format605/, one 1920x1080 page each)
Each is a scene with cards, at most four plain facts a card, its own button (S544 / S545 rules). Wired to:
| Screen | What the player does there | Reads / writes |
|---|---|---|
| NEW FIGHTER | picks who he takes to the title: a school (country and flag), its starting card, one edge, one gap | the fighter sheet (tier T0) |
| THE ROAD | sees the belts to the title, the man in front of each, his record and rank, "10 wins" after the title (Q-425) | the ladder; each man's MASK and what you have read of him |
| FIGHT WEEK | spends the days before the bout: a coach day (a card), TAPE (the eye on the next man), REST | cards, stats, the book on the next man |
| THE PICK | takes 1 of 3: a new card, a stat step, a sharpen fork - each with its number v the next man and v the belt holder | cards / stats / sharpen |
| THE FIGHTER | his sheet: cards, stats, the 4 trait slots, the eye, record, rank | read only + sharpen choice |
| THE NEXT FIGHT | picks the bout: safe / even / dangerous, each with the rank it earns | the booked bout |
| THE FIGHT | the HUD above | the bout result |
| AFTER THE BOUT | the result, THE RANK EARNED (S428), what landed, what he read of the man, the one next action | record, rank, head/body carried over |
| BELT NIGHT | a won belt: one trait card of three | traits |
| THE GYM | between fighters: what the last fighter left (a legacy card, coach tiers) | the gym |
These are the run's screens (RUN_OVERVIEW_S604) and the career's at once: in the gym game the same FIGHT WEEK / NEXT FIGHT / AFTER
THE BOUT screens are the office computer's Fights window. His answers (S605): Q-427 "4 fixed, learned" - THE ROAD shows four fixed bosses, what you have read of each carries over to your
next fighter. Q-428 "make a proper progression and compensation for player system , of the are will money involved to pay training
camps coachs etc , the game needs to match games on steam that you would rate at least 8/10 for depth and fun" - money is IN: task
RUNECON1 (Kalli: the money loop and numbers; Dola: what the best-rated Steam games do; John after the cup: real purses, coach and
camp costs) -> ops/research/ECON_SCOPE (next), then FIGHT WEEK / THE NEXT FIGHT / AFTER THE BOUT get prices and pay. Q-429 "you
figure it out ask other agents too" - the double day's price is question 3 / 4 of the same briefs; Claude picks from their options.

## Feedback loops
- The first punch hidden -> more punches land -> earlier endings -> fewer exchanges -> the book fills less -> the strip opens
  less. Cap: bar 4; QFORMAT1 reports early endings per arm.
- THE EYE opens slots -> blocks land -> the 72% zone answer comes back for a high-eye fighter. Cap: bar 2 at EVERY tier, T4 too.
- THE MASK: a man who varies his leads is unread -> but varied leads are weaker leads (his best combination is thrown less).
  Self-limiting; QFORMAT1 table C shows whether today's house men vary at all.
- Progression stacks (cards + stats + sharpen + traits + eye) -> a T4 v T4 bout may be a different game from T0 v T0. Cap: bar 1
  at every tier, and the fixed-plan search at T4.
One-rep trial: one bout by hand log under the ? view (in QFORMAT1) before any row.

## What would a human do?
A deckbuilder designer locks the board and the information rule first, then balances the starter deck, then each tier of rewards
against it - never the rewards on a board that is about to change. That is the order above.

## Prefab check
Nothing bought or downloaded: the strip module, the click interactions (RINGCLICK1), the grid search (PROGRESS7) and the cup
runner all exist in the repo.
