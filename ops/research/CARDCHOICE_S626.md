# Is every card a choice? (S626, after the owner's link, 14 Dec)
Source: "How to Design a Card Game", Duck Sauce Games, https://www.ducksauce.games/blog/how-to-design-a-card-game - a beginner's primer for paper card battlers. Read whole.
Its tests, in our words, and where we stand on the two-hands base (TWOHANDS_LAPTOP_S626.md):

| Its test | Us | Result |
|---|---|---|
| Which card is best must change with the situation | measured, tools/fight2/picks.mjs (test38): 64 cards of Boxer and Kickboxer, 450 bouts each, a deep thinker | OK: 1 card plays itself (Switch Stance 86 %, it is free), none is never taken. Best card depends on the foe for Corkscrew Uppercut (31-82 %), Thai Clinch, Oblique Kick, Double Kick, Philly Shell |
| Thinking must pay | same decks, foe unchanged, he thinks 100 deep instead of 14 | OK: Boxer 53 -> 63, Kickboxer 38 -> 50, Wrestler 52 -> 65 % |
| Do not balance on the number 1 | counted | WEAK: 14 of 32 Boxer and 15 of 32 Kickboxer cards cost 1 breath, small hits do 1: one step is double or nothing. Trim a card by its side effect, its place or its condition; price and damage last |
| Be strict with the resource or with cards drawn | counted | WATCH: 15 cards of 98 cost 0-1 and draw; `reshuffle 2` caps the loop. No new card that costs 0 and draws |
| A card belongs in some decks, never in all | box_cards_worth_s626.txt | TO DO: Liver Shot, Counter Right, Philly Shell, Pull Counter, Body Investment lift every deck by 12 or more |
| The man who is hit gets something back | not in the fight | IDEA, unmeasured: a hit of 4+ on you deals you one extra defence card. prior_research on the comeback rule first |
| Both players decide on every turn | two hands does it | OK |

## METHOD FINDING: the player of every bench thinks too little
`think` plays 14 fights out in his head per card. Asked the same question again he makes the same move about half the time (48-54 %, blind picks 24 %); at 100 it is 64-71 %.
So win tables hold, but PER-CARD worths are blurred: a strong card is half played by chance. Deep v shallow changed Philly Shell 60 -> 36 % taken, Overhand 53 -> 68 %.
Decision: card worths and the last table before a build reaches the owner are taken at 100 deep for both men (about 7 times the time); screens stay at 14.
In the deep runs only the measured man thinks deeper. Not measured: both men deep, people.
