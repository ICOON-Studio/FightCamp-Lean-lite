# The agents' league on the new fight (S622, 13 Dec) - the table, the four reviews, what they agree on

Four agents (Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5) played EACH OTHER on the match server: 12 bouts, every pair twice with
the styles and the sides swapped, every move chosen by the agent from what the kit printed. Each wrote its own review without
seeing another's. Table: `ops/research/agent_league/fight2/LEAGUE.md`. Reviews and drawings: the same folder, `<name>_REVIEW.md`,
`<name>_ten.png`. Every bout can be replayed from `proto/mmaduel/fight2/site/data/matches.jsonl` (the seed and every pick).

## The table
| Player | Elo | Won | Lost | | Style | Elo | Won | Lost |
|---|---|---|---|---|---|---|---|---|
| Fable | 1053 | 5 | 1 | | Wrestling | 1055 | 4 | 0 |
| Opus | 1035 | 4 | 2 | | BJJ | 1026 | 3 | 1 |
| Sonnet | 971 | 2 | 4 | | Kickboxing | 969 | 2 | 4 |
| Haiku | 941 | 1 | 5 | | Boxing | 950 | 3 | 7 |
The stronger model finished higher at every step: thinking wins. ALL 12 BOUTS ENDED IN A FINISH (9 knockouts or body shots, 3
submissions), none went past round 2, none to the judges. The two ground styles are 7-1, the two standing styles 5-11.

## The scores (each agent's own, 1 to 10)
| | Clarity | Control | Depth | Balance | Play | Overall |
|---|---|---|---|---|---|---|
| Fable | 6 | 6 | 7 | 4 | 7 | 6 |
| Opus | 5 | 7 | 8 | 4 | 7 | 6.5 |
| Sonnet | 5 | 5 | 7 | 5 | 6 | 6 |
| Haiku | 5 | 6 | 7 | 4 | 5 | 5 |
| mean | 5.3 | 6.0 | 7.3 | 4.3 | 6.3 | 5.9 |
Depth passes the bar of 7. Balance (4.3) and clarity (5.3) do not. (P1 and P2, against the built-in opponent: overall 6 and 5.5.)

## What they agree on (who said it)
THE RULES
1. A man at 0 breath is finished: he cannot answer, cover, resist or pull free, so every card lands - and breath is cheap to
   empty with takedowns: a shot costs 1 to 3, resisting hard costs 3, the Single Leg comes back free and Chain Wrestler pays 2
   back (Fable, Opus, Sonnet).
2. A stopped takedown is not stopped: with Pull Guard in his hand a stopped Trip still puts you in his guard at Lock 2, and
   nothing says so (Opus, Sonnet; P1 met it too).
3. A submission needs no last decision: the Lock went 2 to 6 in one turn; pulling free of a hold makes his next hold free and
   that one was never shown (Opus, Sonnet, Haiku).
4. One 1-breath answer card at 75 % ends the other man's WHOLE turn - it swung five of Fable's six bouts (Fable; Sonnet from
   the losing side: "one lost exchange left me watching a whole turn").
5. Bouts are too short for the rest of the game to count: 4 to 6 turns each, never a third round, so the judges, the round
   score and "never heals between rounds" did nothing (Fable, Opus).
6. The two standing styles have nothing against a takedown and nothing to do on their backs; the Kickboxer's hand is dead on the
   ground even on top (all four).
THE SCREEN (what was never printed)
7. The count to a knockdown ("head this turn 4 of 9") - Fable was dropped three times and added it up by hand.
8. Both outcomes on every answer button, and what he can still do after it (all four).
9. The order of turns over the bell ("his turn, the bell, his turn again") and that breath refills at the bell (Opus, Sonnet).
10. What a card becomes on the ground, on the card (Fable, Opus, Sonnet); why a price or the breath back changed (Fable, Haiku).
11. The round as it stands: damage and time on top for both (Fable, Haiku).
12. Never a turn with one option (Fable, Sonnet).

## Looked wrong to a player (to check in the engine)
- 9 or more to the head in one turn dropped a man on the feet; 11 on the ground did nothing: the rules line does not say "on the feet".
- "You draw Armbar", and the hand printed after it had no Armbar (Sonnet, bout 1).
- Switch the Attack's list showed Pull Guard with "-" as its whole text (Sonnet).
- A kick that starts low "may go high: a head answer is allowed" - with Slip in hand no such option was offered (Sonnet).
- The kit renumbers the options after every card: a move typed ahead did something else (Sonnet twice, Opus once, Haiku with
  Patience). The kit's fault, not the game's: options need numbers that do not move.

## What I do with it
- The rules asks 1-5 become measured arms on the bench before any is adopted (the laptop): the Lock capped at +3 a turn, Pull
  Guard after a stopped Trip off or paid, the Single Leg back for 1 and Chain Wrestler paying 1, a clean stop cancelling the card
  instead of the turn, health 36 to 44 / 48 - each on the 24-cell ladder with the share of bouts that reach round 3.
- The screen asks 7-12 go into the new layout (docs/fight2/layout2, board Q-471) - they are the panels that earn their place.
- Bots did not find plan 1: the bench's level 4 cells are all inside 40-65 while four thinking players put the ground styles
  at 7-1. A bench bot that plays "empty his breath, then act" is needed before the bench is trusted on balance again.
