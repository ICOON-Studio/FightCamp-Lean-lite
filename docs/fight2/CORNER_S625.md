# The corner between rounds: one of three (CORNERPICK, S625) - design and probe, nothing on the page yet

## Prior research
- ops/research/J55 (real corners): the minute has three jobs that share the clock - RECOVER (water, breathing), TREAT (cut, swelling), TELL (one
  instruction). One instruction is the working number. The body recovers only 13 to 19 % in the minute.
- docs/deckref/LESSONS.md lesson 12: the rest between rounds is a decision (pick 1 of 2 or 3). Four of our five designers asked for it too.
- League and laptop: the man who loses round 1 wins only 27 to 30 % of bouts. A corner that helps both men the same does not change that.

## The rule
After rounds 1 and 2 your corner offers three things, one of each job; you take ONE. He takes one too, and you are told which.
- RECOVER - Long breaths: start the round with more breath.
- TREAT - Ice: some health back. With a cut on you it closes the cut instead.
- TELL - one instruction, the one that fits him: "Watch his hands" (you see his cards all round), or "Go and get him" (your first attack hits harder).
The choice is worth making only if the three are worth about the same in wins on average and NOT the same in each situation: behind or ahead,
hurt or out of breath, a man with many answers or with none. That is what the probe reads.

## Feedback loops
- Health back -> longer bouts -> more rounds -> more corner choices. Cap: two corners a bout, health never over 36.
- More breath -> more cards in the first turn -> more damage -> round won. Cap: the first turn only, what is not spent is cut to 10 at the next breath.
- Seeing his hand -> better answers -> his breath wasted. Cap: that round only.
- Nothing here reads the score, so it cannot snowball by itself. The probe prints the win rate of the man who lost round 1 and of the man who won it.

## The probe (engine/cornerlab.mjs; switch `corner`, off by default; off plays bout for bout as before: check_flow 1200 bouts, the same log)
One man's corner works, the other's does nothing, every style in turn against the three others, the same seeds. Level 4, think v think.

RESULTS (S625, 13 Dec; level 4 men, think v think, 120 bouts a pairing, 1440 an arm, +-2.6 on "all"; win % of the man whose corner works):

arm               box   kick   wres    bjj    all   gain | lost round 1: win %, won it: win %
nothing          59.0   56.5   38.5   46.0   50.0    0.0 |    26.7   73.3
ice 4            66.5   66.1   45.8   50.0   57.1    7.1 |    39.0   77.4
ice 7            71.5   69.9   47.9   53.8   60.8   10.8 |    46.0   78.6
breath 3         62.8   64.4   42.5   52.8   55.6    5.6 |    34.7   78.3
film             58.6   56.7   35.6   47.5   49.6   -0.4 |    26.8   71.9
cards 2          62.1   62.5   41.0   56.5   55.5    5.5 |    37.6   75.2
push 2           66.1   64.3   43.5   46.0   55.0    5.0 |    32.8   78.5
push 3           66.4   64.9   45.1   46.0   55.6    5.6 |    33.6   79.4

READ
- Breath 3, two more cards and a harder first attack are worth the same (5 to 5.6): a real choice. Ice at 4 is a little dear: 3 is the size to try.
- They differ by man: a harder first attack gives BJJ nothing (he has no hit to make harder), two more cards give him +10.5, the Wrestler +2.5.
- They differ by situation: ice and two cards help the man who is behind most (27 -> 39 and 38), breath and the push the man who is ahead.
- Seeing his hand is worth nothing to a bot that already guesses well; only a man could say. Left out of the first version.
THE SET TO BUILD: Long breaths (+3 breath), Ice (+3 health; closes a cut), and one instruction: "Go and get him" (first attack +2) for a man who strikes,
"Change it up" (2 more cards) for BJJ and the Wrestler.
STILL TO MEASURE before the page: both corners working; a man who picks for the situation against one who always takes the same (the choice must be
worth at least 3 in 100, else it is decoration); then two fresh critics on depth.

SECOND PROBE, the same evening (same men and seeds): ice 3 +5.1, breath 3 +5.6, push 2 +5.0, cards 2 +5.5, and SMART (ice when 4 or more health behind, else
the one that fits the man) +5.3. NOT PASSED: choosing for the situation is worth nothing over always taking the same one. As written the corner is
decoration: equal prizes are not a decision. Not to be built on the page. Next idea to probe: make the three worth MORE in their own situation and less outside
it (ice gives back part of what the last round cost; breath only to the man who ended it empty; the instruction names one thing he did last round).

## Not in it
No timing, no minigame, no talk. The old game's 45-second pit stop (S97) stays where it is.
