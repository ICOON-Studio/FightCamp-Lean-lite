# RUN_SHARPEN_S604 - each card sharpens once, a fork of two (page 3 of 9)

Scope: RUNSCOPE row 3. Tags as page 1.

## What he SEES, chooses, how often, what it costs
After he takes a SHARPEN offer (page 1), the card stands in the middle of the screen and splits in two: the left branch and
the right branch, each a painting of the same punch thrown differently, its new name, two facts ("BEATS: a slip" / "LOSES:
damage"). One click picks; the card in his hand takes the new name and a small fork mark. Once a card is sharpened it is not
offered again. RETRAIN (page 1) swaps to the other branch for a rising price.
How often: about 4-6 a run (a design guess: one draft in three is a sharpen). Cost: the day, and the branch he did not take.

## The rules every branch follows
- Never cheaper or faster as the whole branch. PROGRESSION_SCOPE kept no cheaper / faster PAIR (PROGP2 / PROGP4) [ours]. The
  one plain step that showed alone was -1 stamina (PROGRESS3 / 4: 57.0 / 54.8 / 52.7) [ours] - a fork where one side is that
  step is a fork with a right answer, so -1 stamina lives only in the Engine family stamp (page 2), never in a fork.
- Never on the crit (LOCK1A) [ours]. Never plain hit % (PROGRESS3: +10 hit read 51.5, under the bar) [ours].
- Each branch WINS one answer or style and LOSES another: the lever RUNDESIGN2 finding 3 asked for (+10 v one style, -5 v
  another) [ours].
- The levers are ones the fight already has: push (Stiff Jab), reach, the guard meter (`gm`), body drain, a counter window,
  who keeps the lead, the judges' weight. Each line below names it.

## The forks (the 11 boxing cards + 3 new)
| card | branch A (beats / pays) | branch B (beats / pays) |
|---|---|---|
| Jab | **Snapping Jab**: +1 damage, a landed one takes 1 off his guard meter / beats the blocker; costs 2 not 1 | **Pawing Jab**: 0 damage; the next punch of the combination is slipped or rolled at -10 / beats the slipper; scores nothing |
| Body Jab | **Digging Body Jab**: a landed one drains 1 stamina / beats a low-cardio man; no reach at Long | **Measuring Body Jab**: after it lands, the next straight reaches one range further / beats the man who steps back; 0 drain |
| Cross | **Long Cross**: reaches Long / beats step back; at Close hit -10 more | **Cross Through**: a head block stops it 10 worse (the heavy drive-through, `blockW` shape) / beats the high guard; Mid only |
| Left Hook | **Hook off the Jab**: after a Jab in the same combination it reaches Mid / beats the man who backs off the jab; alone it is unchanged | **Hook into the Slip**: +2 damage on a man who slips (the fight's "he moved into it") / beats the slipper; -2 damage on a man who blocks |
| Stiff Jab | **Pushing Stiff Jab**: pushes two tiles, not one / sends him to the ropes; 0 damage | **Stopping Jab**: thrown as a TRADE answer, a landed one ends his combination / beats the pressure man; costs 2 as a trade |
| Check Hook | **Pivot Check**: after it, a free step back / beats the man who follows him in; -1 damage | **Counter Check**: as a TRADE against a man stepping in, +2 damage / beats the stepper; costs 3 as a trade |
| Overhand | **Over the Jab**: as a TRADE against a Jab, +2 damage / beats the jabber; as a lead it is unchanged | **Looping Overhand**: a head block stops it 10 worse / beats the high guard; a slip makes it miss outright |
| Uppercut | **Inside Uppercut**: on a man who clinches or rolls, +2 damage (`clinchUp` shape) / beats the holder; Close only, as today | **Lifting Uppercut**: a landed one takes 2 off his guard meter / beats the blocker; -2 damage |
| Left Body Hook | **Liver Hook**: a landed one drains 1 more stamina, 2 on a tired man / beats the engine; -1 damage | **Switch Hook**: if he blocked it low, the next head punch of the combination is blocked 10 worse / beats the man who blocks where the first punch goes (S588's always-block habit); no drain |
| Right Hook | **Counter Right**: as a TRADE after his Jab, +2 damage / beats the jabber | **Short Right**: lands and keeps him the lead even when a punch of his was stopped earlier / beats the counter man; -1 damage |
| Body Cross | **Under the Guard**: a head block does not stop it at all (it goes under) / beats the high guard; -1 damage | **Stepping Body Cross**: a free step back after it / beats the pressure man; no drain |
| Double Jab (new) | **Blinding Double**: the second jab's slip / roll -10 | **Scoring Double**: the second jab scores one weight more |
| Lead Uppercut (new) | **Through the Middle**: beats a high block (10 worse) | **Off the Roll**: free after his own Roll this exchange |
| Shovel Hook (new) | **To the Body**: drains 1 | **To the Chin**: hits the head, beats a low block |
All the +2 / 10 / 1 sizes are [design]: the probe sizes them so each branch lands in +3 to +10 v its man.

## What it changes IN THE BOUT, and how he can tell
The card he throws has a new name and one new chip ("BEATS SLIP"). When the branch fires, the fight's cause line names it
("Hook into the Slip: he moved into it, +2"), so the after-bout page can print "your Switch Hook beat his low block 4 times".
The fork is chosen against a man: the boss card (page 6) shows his habit, so the branch is a read, not a guess.

## Menus
| menu | shows | wired to |
|---|---|---|
| DRAFT -> SHARPEN fork | the card splitting in two, BEATS / LOSES | run state sharpenings; the sharpen table |
| THE FIGHT | the branch name, the chip, the cause line when it fires | fight4 per-fighter card copies (RUNDESIGN2 s7: needed, not built) |
| AFTER THE BOUT | "fired N times, +D" per branch | the fight log's cause per punch |
| PROFILE | sharpened cards with the fork mark | run state |
| VERSUS | his habit beside your branch chips | boss / ghost habit list |

## Feedback loops
1. Sharpen -> use the card more -> nothing more grows (a card sharpens once). Cap: once a card.
2. A branch that beats the boss -> belt -> better pool (page 6). Cap: the next boss has a different habit; a branch good v
   one style loses v another by its own price.
3. RETRAIN -> always the right branch for each man. Cap: $300 +$100 each, paid from wins.

## The probe (after LOCK2)
RUNSCOPE's bar: each branch wins its own matchup and loses another. Arms: the card unsharpened / branch A / branch B, in a
fighter of each style, v the three styles and v the bot with the habit the branch names. Population: 3 styles x 3 opponents
x 4 seeds x 240 bouts a cell. Bars: each branch +3 to +10 v its named habit or style, and at most -5 v another; neither
branch is better than the other against all three styles (then the fork has a right answer); the best fixed plan with the
branch gains less than the branch's own edge (PROGRESS7 method). One-rep trial: the overview's two sharpen picks by hand.

## What a human would do
StS upgrades a card at a rest site with one fixed result; Monster Train's champions take one of 3 paths [John, unchecked].
Our fork gives the upgrade a choice against a man the player can see, which StS's single upgrade does not.

## Risks and avoid
- 28 branches is many new rules; the first build ships the 11 boxing cards, the 3 new cards wait for engine work.
- A branch must read in one chip; any branch that needs a sentence goes.
- Avoid: cheaper / faster, crit, plain hit %; branches that change stamina for everyone (the fight's balance is LOCK2's).
