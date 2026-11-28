# PCCRIT1 - critic B (Fable, design and play) on the Puncher's Chance Steam design

Read: the design, fight.html, limb.html, the four ring mockups. No bots run, no bout played (critic A has the code):
every score judges the design on paper.

## 1. BALANCE RISK: 4/10 (a solved line is visible on paper)

The line I would try first, THE YO-YO: action 1 = Step Out + Lean Back + Guard; action 2 = Step In + Lean Forward + the
fastest straight punch.
- Action 1 is out of his reach or blocked, and pays stamina.
- F1 makes it better: Step Out and Guard both reset the pressing count, so the yo-yo never pays the rising price that the
  man who stands and fights pays.
- Its only cost is room to the ropes, and the step in wins that back in the same roll.
Second line: Lean Forward on every attacking action. It is free, so it is never a choice.
The best-line bot of section 7 must play both, not only Guard + Guard.

## 2. Scores

| | DEPTH | FUN |
|---|---|---|
| The fight alone | 6 | 7 |
| The whole game | 5 | 6 |

Fight depth 6: the roll is a good bet on WHERE (range after both step) and WHAT (attack, counter, feint, guard).
Three things are thin. (a) The lean follows from the card (forward
to punch, back to guard): a click, not a decision. (b) Action 2 is planned blind to what action 1 did: a guess on a guess.
(c) Section 4 gives nothing to read him BY. The design says the depth is "the read (tells, habits)", but the fight it
builds has neither. A blind pick with nothing to read is a coin.

Fight fun 7: watching two scripts collide, with the rule said in plain words, is a strong moment; nine rolls is the
right length.

Whole game 5 and 6: the career is familiar parts with small numbers. Camp ("+1, 70%") has no trade-off.
Injuries as cards is the best idea in the document. The biggest risk is not in section 7: most Steam bouts
are against a bot, and a bot in a blind-pick game is either random (the dice game the design refuses) or patterned
(solved in an evening).

## 3. The fight screen: options

MISSING
- His cards, those he cannot pay for struck out. Changes: the read becomes a count.
- The bout so far, one tile per roll with both men's card colours. Changes: habits show inside nine rolls.
- A Long / Mid / Close track under each slot: your spot if he stays, a dashed spot if he steps. Changes: F5's colours
  become a picture of the bet.
- Pressing count (F1) and Off rhythm (F2) in the panels; without them two new rules are invisible.
- The roll's cost against your stamina, beside ROLL.
- Repeat last plan, and keys. Changes: a ten-second roll when nothing changed.

USELESS
- HARD as a roll-wide switch: one trade for two different punches. Per card (click it twice) or cut.
- COMMIT as a checkbox: it is the link between the two slots; draw it there.
- "No hand": Guard is always there and better.
- Lean "None" while the lean defends nothing.
- The fighter pickers in the top bar (Exhibition's job); drag to swap slots (build last).

## 4. THE CHANGES THAT TAKE IT TO 10/10 (most important first)

1. OPPONENTS WITH HABITS. Each has two or three written habits ("steps in when tired", "body hook after a jab") his bot
   follows at a stated rate; he swaps one at each bell. Solves: the bot is dice or solved.
2. THE LEAD SHOWS HIS FIRST CARD'S KIND (the built limbTell, earned by holding the Lead). Solves: nothing to read; the
   Lead becomes what both men fight for.
3. CLOSE THE YO-YO. A Step Out resets the pressing count only if he attacked you that exchange; a Guard out of his reach
   pays no stamina; room to the ropes returns only when your punch lands. Solves: section 1.
4. THE LINK BETWEEN THE TWO ACTIONS IS A THREE-WAY CHOICE: Follow up (today's Commit) / Cover (if action 1 was hit,
   action 2 becomes a block-2 Guard, 1 stamina) / As written. Solves: the guess on a guess; the dead Commit switch.
5. THE LEAN DEFENDS. Back: straight head punches at their longest range fall short. Forward: head hooks pass over,
   uppercuts and body punches do +1. Solves: the free click. If the bots fail 42-58% with it, fold the lean into the
   cards.
6. THE SCREEN OF SECTION 3, drawn below. Solves: risk 2, the refund window.
7. CAMP IS TWO PICKS OF THREE: Sharpen (one attribute, certain, this fight) / Scout (shows his habits) / Heal (clears an
   injury card). Solves: camp without a trade-off; ties the career to the read.
8. UPGRADES CHANGE WHAT A CARD DOES, NOT ITS NUMBERS (one more range, "takes the Lead when blocked"). Solves: +1 damage
   on every card breaks the level-0 balance the plan rests on.
9. EACH LADDER TIER ADDS ONE RING RULE (a smaller ring with 2 room, 4 rounds, a strict referee). Solves: thin content
   with eight fighters.
10. THE GRID RING WAITS FOR 1-5. Sideways steps make the feet five moves; the mockups put arrows and lit tiles under the men,
    against "nothing near the fighters". Solves: scope before balance.

## 5. My 10/10, drawn

ops/research/pccrit1/B_10.png (source B_10.html): planning action 2 in round 2. Nothing is on or beside the men.

PCCRIT1-B DONE
