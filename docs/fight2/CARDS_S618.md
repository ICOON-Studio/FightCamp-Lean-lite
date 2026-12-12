# The cards you can win, reworked (S618, 12 Dec 2026)

Owner: "make the cards you can win worth taking". Before: three won cards were the worst reward for every style, the Kickboxer's own
won cards all measured below zero, and most cards made a fighter of another style worse (docs/fight2/RUN_S618.md).

## The ruler
`node runlab.mjs won <art> 50` / `far <art> 40`: one card added to a plain starting deck, the man against the three other plain
styles, both men thinking, sides swapped, shared seeds; 120-150 bouts a card, noise about 4 points. The number is how many points
of win rate the card adds. A set of three: `runlab.mjs mix`.

## Result
| reward | Boxer before | Boxer now | Kickboxer before | Kickboxer now |
|---|---|---|---|---|
| three won cards | 52 % | 59 % | 51 % | 70 % |
| three cards made stronger | 67 % | 62 % | 72 % | 72 % |

Every card you can win now measures as a gain of 3 points or more for at least one style; the run offers a fighter only those
(engine/run.mjs GOOD). Own-style cards, points added (before -> now):

- **Boxer**: Uppercut +4 -> +19, Liver Shot +18, Overhand +13, Counter Right -15 -> +10, One-Two +8, Pour It On +7.
- **Kickboxer**: Kick Off the Jab -15 -> +15, Question Mark Kick -9 -> +7, Thai Clinch -5 -> +7, Conditioned Shins -4 -> +6,
  Elbow -4 -> 0 alone (+15 for a Boxer; with Thai Clinch in the deck the pair is +9).
- **Wrestler**: Cage Pressure -4 -> +10, Heavy Hips +2 -> +8, Body Lock -5 -> +5, Mat Return +4, Cradle -9 -> +3.
- **BJJ**: Switch the Attack +8, Back Take -9 -> +7, Choke +3 -> +7, Rubber Guard +3.
- **Any style**: Corner Advice (Boxer +11, BJJ +6, Kickboxer +5), Second Wind (+3 to +10), Flying Knee (Boxer +8), Superman Punch
  (Boxer +9), Dirty Boxing (Boxer -1 -> +8), Old Trick (Wrestler +7, BJJ +5).

## What changed, card by card
- **Uppercut** 5 to the head (6 stronger), was 4.
- **Counter Right** no longer needs Rhythm and no longer only meets punches: any attack on the feet (strike, shot, grab) costs him 3;
  a strike to the head is stopped as well, anything else still comes. It was a dead card against grapplers.
- **Kick Off the Jab** was a 1-damage punch that a Boxer slipped 4 times in 10, and a clean stop ended the Kickboxer's turn. Now a free
  Boost: take any kick from the draw or discard pile, 1 cheaper this turn.
- **Question Mark Kick** 5 (6), was 4.
- **Thai Clinch** from mid or close range: ties him up, he loses 1 breath, a Short Knee comes from your piles free this turn, knees
  and elbows 1 cheaper while you hold him (it used to last one turn only, against its own words).
- **Elbow** 1 breath, 3 to the head, pushes him off to mid range; the cut now bleeds for the rest of the fight, not the round.
- **Conditioned Shins** 1 breath; every Low Kick that lands pays 1 breath back, also when his leg is already dead three times.
- **Body Lock** 1 breath; the clinch cannot be stopped; the next takedown cannot be stopped and is 1 cheaper this turn.
- **Cage Pressure** free and draws a card.
- **Heavy Hips** 1 breath; also 1 more breath each turn you start on top.
- **Cradle** 2 breath; the knee pick lands in side control; from guard it is a pass that draws a card (it was unplayable there).
- **Back Take** from anywhere on top, or as a sweep from underneath: his back and Lock +2; on the feet the next takedown is sure.
- **Choke** 2 breath; Lock +2 anywhere (+1 more on a Lock of 3 or higher), +4 from the back.
- **Rubber Guard** 1 breath. **Switch the Attack** the card it brings back is 1 cheaper.
- **Corner Advice** free, draw 2 (3), no price (it used to empty your breath). **Old Trick** 1 breath, a stopped card also gives 1
  breath back. **Superman Punch** from long or mid range, lands you at mid, not close. **Dirty Boxing** 1 breath from close range
  (it needed the clinch): 2 to the head, 3 in the clinch, draws a card.
- Engine: an answer card may hit back and let the attack through (Counter Right); a picked card can come from either pile.

## The six pairings after the rework (150 bouts a cell; level 4 / plain decks)
The level 4 test fighters hold won cards, so two were re-picked: the Boxer now Uppercut, Liver Shot, Overhand with Technique 6 and
Conditioning 8; the Kickboxer Question Mark Kick, Superman Punch, Second Wind with Power 7, Speed 5, Technique 6, Chopping Wood.

| pairing | level 4 | plain |
|---|---|---|
| Boxer v Wrestler | 50 | 41 |
| Kickboxer v Boxer | 50 | 60 |
| Kickboxer v Wrestler | 52 | 27 |
| BJJ v Boxer | 49 | 56 |
| BJJ v Wrestler | 64 | 46 |
| Kickboxer v BJJ | 65 | 55 |

The run ladder with the new cards (24 bouts a cell and a style, a player who thinks): bout 1 80-92 %, bout 2 66-85 %, bout 3 42-78 %,
bout 4 37-58 %; a half-careful one 56-85 % down to 23-42 %; a careless one 16-65 % down to 8-26 %.

## Played by hand (the page, a Kickboxer holding the new cards against the Novice BJJ)
Kick Off the Jab opens "Take any kick" with both piles; Thai Clinch from mid range brought the Short Knee free; knee 4 + Elbow 3 + the
cut for 1 breath in all; Counter Right met a grab ("The counter lands: 3 to the head"). Found and fixed: Thai Clinch's words did not
fit the card; a card taken from the draw pile was logged as "goes back to your hand".

## Open
1. Level 4: BJJ v Wrestler 64 and Kickboxer v BJJ 65 (the other four pairings are 49-52). Plain: Kickboxer v Wrestler 27.
2. The Elbow is worth nothing to the Kickboxer on its own (he fights at mid range); it pays with Thai Clinch.
3. Still true from RUN_S618.md: Read Him is a dud in three starting decks; a thin deck is far too strong (one thrown out a run).
4. The numbers are the thinking bot's. A card a person plays better than the bot (Counter Right held for the right moment) will be
   worth more in his hands than here; a card the bot plays well by brute force may be worth less.
