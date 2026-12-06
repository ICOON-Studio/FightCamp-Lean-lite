# RUN_SHARPEN_S604 - each card sharpens once, a fork of two (page 3 of 9) - round 2 (RUNDESIGN4)

Scope: RUNSCOPE row 3. Tags as page 1. Every fork below was re-checked line by line against `proto/twohands/core/fight4_rules.mjs`
on 6 Dec (the "today" column): a branch that copies today's rule or never fires was replaced.

## Round 2: what changed and why
| change | answers |
|---|---|
| 7 branches replaced (Stopping Jab, Pawing Jab, Hook into the Slip, Switch Hook, Under the Guard, Long Cross, Measuring Body Jab) and 2 reworded (Looping Overhand, Inside Uppercut) | A code check, A sharpen 1-2 |
| critic A's own fix for Stopping Jab ("a landed trade jab pushes him one tile") is ALSO today's rule: `punch` pushes on ANY landed card with push, a trade too (line 358) - replaced by a different lever | code re-check |
| "a blocked punch breaks guard" is today's rule: every block takes CHIP[weight] (1 / 2 / 4) off the guard meter (line 349) - branches that use the guard say MORE or LANDED | code re-check |
| RETRAIN removed: the fork's cost is the branch not taken | B sharpen 1, B 3 useless |
| every branch is one chip + one icon; no branch needs a sentence | B sharpen 2 |
| each half of the fork prints its own v NEXT / v BOSS | B sharpen 3 |
| the first build ships 8 forks (the cards a player throws), the other 3 + the 3 new cards wait | B sharpen 4 |
| a unit test per branch that goes red on today's TUNE | A sharpen 3, A whole-run 3 |
| the fork sits on the draft card's face (no separate screen) | A SPEED |

## What he SEES, chooses, how often, what it costs
On the DRAFT a SHARPEN card is split down the middle: the left half and the right half, each a painting of the punch thrown that
way, its new name, one BEATS chip, its v NEXT and v BOSS. He clicks a half. The card in his ring takes the new name and a fork
mark. A card sharpens once; there is no swap back. How often: about 4-6 a run (Pads' signature day deals one every Pads day; a
loss deals a 2-card sharpen offer). Cost: the day, and the half he did not take, for the rest of the run.

## The rules every branch follows
- Never cheaper or faster as the whole branch (PROGRESSION_SCOPE kept no cheaper / faster pair) [ours]; -1 stamina lives only
  in the Engine stamp (page 2).
- Never on the crit, never plain hit % (LOCK1A, PROGRESS3) [ours]. The one crit line below (Long Cross for a reach man) is a
  full-reach SWEET extension, flagged for the probe; if LOCK1A's bar says no, it becomes "+1 damage at full reach".
- Each branch WINS against one named habit or style and LOSES something (RUNDESIGN2 finding 3).
- Each branch changes what `odds` / `answers` / `finish` return in its named situation, and nothing outside it: a unit test per
  branch goes red on today's TUNE (critic A).

## The forks, first wave (8 cards)
| card | branch A: BEATS / pays | branch B: BEATS / pays | today, in the code (why it is not a copy) |
|---|---|---|---|
| Jab | **Snapping Jab** - BEATS the Shell: a LANDED one takes 1 off his guard meter / costs 2 | **Pawing Jab** - BEATS the Ghost: a slip that beats it does NOT end the combination, and his slip / roll on the next punch is at -10 / 0 damage, scores nothing | only BLOCKED punches chip the guard (line 349). slipEnd 1 ends a combination on any working slip (line 73), so round 1's Pawing Jab never reached its next punch against a slipper |
| Cross | **Long Cross** - BEATS the Long Man: a man WITHOUT reach reaches one range further; a man with reach gets +5 crit at full reach instead / at Close hit -10 more | **Cross Through** - BEATS the Shell: a head block or cover stops it 10 worse / no Close (Mid only) | `reaches` gives +1 range to every straight of a reach man (line 171): round 1's Long Cross was a blank for them. blockW is 0 (built, off) |
| Left Hook | **Hook off the Jab** - BEATS the man who backs off the jab: after a Jab in the same combination it reaches Mid / alone unchanged | **Hook on the Guard** - BEATS the Shell: a BLOCKED one takes 1 MORE off his guard (3, not 2) / -1 damage | hook reach is Close only. Round 1's "Hook into the Slip" was the fight's own "he moved into it" (+2 damage, +10 crit, lines 210-217) and, with slipEnd, a hook after a slipped straight is never thrown: REMOVED |
| Stiff Jab | **Pushing Stiff Jab** - BEATS the Long Man and the Holder: pushes two tiles, not one / 0 damage | **Stopping Jab** - BEATS the Storm and the Pinner: thrown as a TRADE and landed, he cannot Step In on his next lead / costs 2 as a trade | a landed trade already ENDS his combination (`tradePunch`, line 378) and a landed Stiff Jab already pushes, trade or lead (line 358): round 1's branch AND critic A's fix were today's rules. `stepsOf` today never takes the step in away |
| Check Hook | **Pivot Check** - BEATS the Storm: after it, a free Step Back / -1 damage | **Counter Check** - BEATS the stepper (the Pinner, the Storm): as a TRADE against a man who stepped in this exchange, +2 damage / costs 3 as a trade | no card reads a step in today (critic A: "not in code") |
| Overhand | **Over the Jab** - BEATS the jabber: as a TRADE against a Jab, +2 damage / as a lead unchanged | **Looping Overhand** - BEATS the Shell: a head block or cover stops it 10 worse / hit -8 | round 1 said "a slip makes it miss": the Overhand is a hook-line punch and a slip into a hook is the fight's WRONG answer (line 210). Reversing a core rule for one card: dropped |
| Uppercut | **Inside Uppercut** - BEATS the Ghost: a man who ROLLS it has "moved into it" (+2 damage, +10 crit, the wrong rule extended to the roll v the uppercut) / Close only, as today | **Lifting Uppercut** - BEATS the Shell: a LANDED one takes 2 off his guard / -2 damage | a roll stops hooks only and the wrong rule covers slip-v-hook and roll-v-straight (line 210). The hold side (`clinchUp` 25, line 182) is ON already and is NOT claimed by this branch |
| Left Body Hook | **Liver Hook** - BEATS the engine and the Holder: a landed one takes 1 stamina, 2 on a tired man / -1 damage | **Switch Hook** - BEATS the man who blocks where the first punch goes: blocked low, his HEAD block is 10 worse for the rest of the exchange / no drain | today only the pressure fighter's body CRIT drains (`drainOf`); a block stops only its own zone (line 219), so round 1's "the next head punch is blocked 10 worse after a low block" was a blank (a low block never blocks a head punch): now it lowers his head block itself, for the punch he will block next |

## The forks, second wave (after the first wave is measured)
| card | branch A | branch B | today |
|---|---|---|---|
| Body Jab | **Digging Body Jab** - BEATS the engine: a landed one takes 1 stamina / no full-reach crit | **Measuring Body Jab** - BEATS the Long Man: after it lands, the next straight of the combination reaches one range further (a reach man: +5 crit at full reach instead) | round 1's version was a blank for reach men (line 171) |
| Right Hook | **Counter Right** - BEATS the jabber: as a TRADE after his Jab, +2 damage | **Short Right** - BEATS the counter man: landed, it keeps him the lead even when a punch of his was stopped earlier / -1 damage | leadMore 2 counts his stopped punches against him (line 433) |
| Body Cross | **Under the Guard** - BEATS the high guard: landed while he blocks high, it takes 1 off his guard / -1 damage | **Stepping Body Cross** - BEATS the pressure man: a free Step Back after it / no drain | a head block never stops a body punch (line 219): round 1's "it goes under" was a pure -1 damage: now it pays in guard |
| Double Jab, Lead Uppercut, Shovel Hook (new cards) | as round 1 | as round 1 | need engine cards first |
All sizes (+2, 10, 1) are [design]; the probe sizes them so each branch lands +3 to +10 against its named man.

## What it changes IN THE BOUT, and how he can tell
The card he throws has its new name and one chip. When the branch fires, the fight's cause line names it ("Switch Hook: his head
block is down 10"), and THE AFTER-BOUT REPORT counts it ("Switch Hook fired 4 times: +9 damage"). The fork is chosen against two
men he can see (v NEXT, v BOSS), so the half is a read, not a guess.

## Menus
| menu | shows | wired to |
|---|---|---|
| DRAFT | the card split in two, a chip and v NEXT / v BOSS on each half | run state sharpenings; the sharpen table; the draft sim |
| THE FIGHT | the branch name, the chip, the cause line when it fires | fight4 per-fighter card copies (RUNDESIGN2 s7: needed, not built) |
| AFTER THE BOUT | fired N times, +D, per branch | the fight log's cause per punch |
| PROFILE | sharpened cards with the fork mark | run state |

## Feedback loops
1. Sharpen -> the card is used more -> nothing more grows (once a card). Cap: once.
2. A branch that beats this boss -> belt -> the next boss has a different habit family (page 6, never the same family twice in a
   run), so a branch that beat one rarely beats the next.
3. (Round 1's RETRAIN loop is gone with RETRAIN.)

## The probe (after LEVERS1)
Arms: the card unsharpened / A / B, in a fighter of each style, v the three styles and v the boss habit the branch names.
Population: 3 styles x 3 opponents x 4 seeds x 240 bouts a cell. Bars: each branch +3 to +10 v its named habit, at most -5 v
another; neither branch better than the other against all three styles; the best fixed plan with the branch gains less than the
branch's own edge (PROGRESS7 method). Unit test per branch: red on today's TUNE, green with the branch, unchanged outside it.

## What a human would do
StS upgrades a card with one fixed result; Monster Train's champions take one of 3 paths [John, unchecked]. Ours splits the card
against a man the player can see, and checks each half against the rules it claims to change.

## Risks and avoid
- 22 branches in all are many rules; the first build ships 16 (8 cards).
- A branch must read in one chip; any branch that needs a sentence goes.
- Avoid: cheaper / faster, plain hit %, branches that change stamina for everyone.
