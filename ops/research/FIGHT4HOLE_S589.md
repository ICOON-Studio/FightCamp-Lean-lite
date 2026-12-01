# FIGHT4HOLE + MOVEMENT (S589, 2026-12-01) - what was measured and what is ON

Tools: `ops/research/s589_fight4/` (`round2.sh` = 4 seeds on both bots, `LEVELS=2` for the two-step bot only;
`queue2.sh`; `table.py`), `proto/twohands/core/fight4_habits.mjs`. Every candidate was a `tune=` switch; rules / bots /
sim were not edited while a round ran (new OFF switches only, proved by an identical sim output before and after).

## 1. The hole: a man who blocks where the first punch goes (65-88% v the pressure fighter at the start)
Read in a logged bout: the pressure fighter leads with head punches into a 94% block, pays 4 stamina a blocked heavy
punch, is empty in two exchanges. The answer exists in the rules - show the body, hit the head (the blocker falls to
35-43% against a man who always does it) - but the house bot learned "he blocks what I show" once for EACH kind of
first punch (five kinds), which takes most of a bout.

| the bot | blocker v Iron, one-step bot (Silk / Ghost, 2 seeds) | v the two-step bot | styles, one-step | styles, two-step |
|---|---|---|---|---|
| S588 (`see 4`) | 68, 60 / 70, 81 | 68 / 70 | 49.0 / 49.0 / 52.0 | 50.8 / 51.5 / 48.0 |
| + the pattern across kinds, block AND right read (`gen 8`), two-step bot trusts habits when its model misses (`trust 2`) | 58, 48 / 55, 51 | 55, 54 / 64, 63 | 50.5 / 52.5 / 47.8 | 58.2 / 51.0 / **41.2** |
| **+ the BLOCK pattern only (`gen 8, genR 0, trust 2`) - ADOPTED** | **59, 51 / 61, 58** | **46, 61 / 58, 64** | **51.5 / 50.0 / 48.5** | **52.2 / 48.2 / 50.0** |
| same, `trust 1` | - | - | - | 53.0 / 48.2 / 49.0 |
| same, `trust 0` | - | 70, 65 / 61, 61 | - | 52.8 / 49.8 / 47.2 (ending early 41.8%) |
| `gen 12, genR 0, trust 2` | 49, 46 / 46, 53 | - | - | 53.0 / **44.5** / 52.8 |
| `gen 8, genR 4, trust 2` | - | - | - | 54.0 / 52.5 / 43.8 |

- Carrying "he makes the right read" across kinds (`genR`) is what sinks the counter-puncher on the two-step bot: his
  whole game is the right read, and a bot that expects it hits him moving. OFF.
- Fresh seeds 34, 35: adopted bot 55.0 / 50.0 / 45.0 and 54.5 / 49.0 / 47.0; the S588 bot on the same seeds 52.0 / 49.0 /
  48.5 and 59.0 / **43.0** / 48.0 - the adopted bot is the flatter of the two there.
- Every habit on the adopted bot (n=40 a pairing, 2 seeds, both bots; 40 bouts read +-15): the blocker 40-75 v Iron
  (80-bout runs: 46-64), the line reader (slip the straight, roll the hook, always counter) 50-73 v Iron (80-bout runs:
  56-66), two punches + a breath at 4 stamina 47-58% overall (Iron as the saver 50-68%), every other habit 14-54%.
- VERDICT: the hole is closed to about 60% on both bots (bar 65) with NO rule changed. The line reader v Iron sits at
  the bar (64 on six runs). Ending early moved to 39-40% on both bots (the top of the bar).
- The page says what the bot read: "He has seen it: you block where his first punch goes (3 of 3)", and the same read
  about him on the player's lead ("He blocks where your first punch goes: 5 of 6").

## 2. Movement is a card (owner: "you have restricted movmeent, i need to be able to use a movement as a card")
Before: one step, before the punches, a small switch beside the slots. From Out of reach the pressure fighter could
step once and throw nothing. Now (`moves 2, seqMax 4`, ON): a lead is up to 4 cards in the order they are clicked,
3 punches and 2 steps at most, a step before, BETWEEN or AFTER the punches, 1 stamina each; the other man sees the
feet; a step after the last punch is lost when the combination was stopped, countered or tied up.

| | styles one-step | pairings | ending early | styles two-step | pairings | ending early |
|---|---|---|---|---|---|---|
| before (`moves 0`, adopted bot) | 51.5 / 50.0 / 48.5 | 53.0 / 50.2 / 52.2 | 39.8% | 52.2 / 48.2 / 50.0 | 50.2 / 53.8 / 46.8 | 39.2% |
| **`moves 2` - ADOPTED** | **50.5 / 46.8 / 53.2** | **56.0 / 44.2 / 49.5** | **36.2%** | **49.0 / 48.0 / 53.2** | **51.2 / 46.0 / 47.0** | **39.2%** |

- A bout holds 9.9 steps before the punches, 1.9 between two punches, 1.0 after the last (two-step bot: 9.1 / 2.6 / 1.5).
- A bot that never uses the new steps wins 46% and 56% (two seeds): among bots the steps are freedom, not yet an edge
  (a one-exchange bot does not value where he stands afterwards - the same blindness as the thinking bar).
- OUT under it: the random line 11.0% (bar 10; it was 7.8), one roll moves the win chance 20 points (bar 15), Step back
  as an ANSWER fell to 2.2-2.8% (the leader can chase with a step in), two-step v one-step 54.8% (bar 70-85).
- Under `moves 2` the blocker v Iron reads 56, 60 / 55, 44; the line reader 70, 65 / 56, 62.

## 3. Step back as an answer (FIGHT4ANS)
`shortLead 1` (a combination that only hit air hands the lead over), on the adopted bot BEFORE movement: styles
50.8 / 49.2 / 50.0 and 52.5 / 47.0 / 50.8, Step back 7.8% and 8.0% of answers (it was 3-4%), ending early 38.8% and
41.8% (over the bar on the stronger bot by 1.8). Not adopted then.
ON THE MOVEMENT BASE (`a_short3`, 4 seeds, both bots): styles 52.0 / 47.0 / 51.2 and 51.5 / 48.2 / 50.5, pairings
47.5-56.2 and 49.5-53.0, ending early 37.2% and 39.5% - but Step back only 4.8% and 5.0% of answers (from 2.2-2.8%; bar 8)
and the random line 12.2% (bar 10). LEFT OFF: it no longer reaches the bar, because the leader can now chase a man who
steps back with a step in. Step back needs its own payoff against the chase (next: FIGHT4ANS2).

## 4. Feedback loops looked at
- The bot reads a habit -> the habit stops paying -> the man changes -> the count dilutes: self-limiting; the count
  is over the bout and the page shows it to the player, so a player can feed it a false habit and switch (a feint over
  several exchanges - wanted).
- Two-step bot: model misses -> trusts habits more -> plays like the one-step bot against odd men. Cap: `trust 2`
  never takes the model's share under a fifth after ten misses in a row.
- Movement: more steps -> more stamina spent -> fewer punches; capped by 1 stamina a step, 2 steps and 4 cards a lead.

## 5. The range changes the numbers (owner, after the handover: "why the % donot change dependingon theposition")
He was right: nothing in the rule looked at the range - the ropes were the only place that changed a number, and
that is also why the new steps gave a bot no edge. Other games' crit systems, by pattern: built from weapon + stats
(we have it), POSITION (flank, behind, a sweet-spot range - we had only the ropes), the target's state (have),
timing / counter-hit (have), earned in sequence (have), crit damage by weapon class (have).
RULE, ON: `sweet 10` - a straight punch thrown at FULL REACH (the farthest range it reaches for him: Long for the
long-armed out-fighter, Mid for the others) has crit +10; `smother 10` - a straight punch at Close has hit -10. Hooks
and uppercuts are the Close punches and keep their numbers. `odds()` takes `ctx.d`, so a card in the hand is read from
the range it will be thrown from (after the steps placed before it).

| | styles one-step | pairings | ending early | styles two-step | pairings | ending early |
|---|---|---|---|---|---|---|
| before (movement on) | 50.5 / 46.8 / 53.2 | 56.0 / 44.2 / 49.5 | 36.2% | 49.0 / 48.0 / 53.2 | 51.2 / 46.0 / 47.0 | 39.2% |
| **`sweet 10, smother 10` - ADOPTED** | **52.2 / 51.0 / 47.2** | **53.8 / 50.8 / 55.2** | **33.0%** | **51.8 / 47.0 / 51.5** | **55.2 / 48.0 / 49.0** | **34.8%** |

Crits 5.2 a man (bar 3-6), knockdowns 0.7, the random line 11.0%, one roll 20.5 points, two-step v one-step 55.5%.
The round `rngS10` (sweet alone) was running when the defaults changed: its later seeds are VOID, do not read it.
Feedback loop: range bonus -> more crits at range -> more lead kept by the long-armed man; capped at +10 crit on
straight punches only, and the other man's answer (a step in) puts those same punches at -10 hit.

HABITS UNDER THE RANGE RULE (80 bouts a pairing, seeds 30 / 31, one-step bot): a man who never uses the new steps
wins 52% and 51% - THE BOT STILL GAINS NOTHING FROM MOVEMENT, even now that the range changes the numbers. The edge
is there for a player (the cards show it) and the bot does not take it: it weighs one exchange, samples only 30 of
the plans with a step inside or after, and values where he stands at 0.3 a point (`BOT.pos`). That is instrument
work (FIGHT4READ), not a rule. The blocker v the pressure fighter 50, 52 / 63, 48; the line reader 63, 59 / 63, 71.

## 6. Combos in view, and a defence card for the leader (owner, after the range rule)
"these kind of combos need to be clear for the player i had no idea that body punch and can crit" -> v0.589.7, page
only: in the row a chained punch has a gold top, the word COMBO and its crit with the combo (the plain number struck
through); in the hand every card that would chain with what is placed shows COMBO +10 / +20 and from which punch.
"why i do not have any defense cards ?" / "so we do not have counter attack mechanism yet ?" -> the defence cards and
the counter exist on the ANSWER screen only; the leader had nothing against a Trade. RULE `leadGuard 1` (ON, v0.589.8):
GUARD is one of the leader's 4 cards, 1 stamina; the other man's Trade / fire-back punch has to get through his guard
(block % - 10, head or body, wears the guard); it does not stop the counter after a slipped punch; both men see it.

| | styles one-step | pairings (S v I / S v G / I v G) | early | styles two-step | pairings | early |
|---|---|---|---|---|---|---|
| before (range rule on) | 52.2 / 51.0 / 47.2 | 53.8 / 50.8 / 55.2 | 33.0% | 51.8 / 47.0 / 51.5 | 55.2 / 48.0 / 49.0 | 34.8% |
| **`leadGuard 1` - ON on the owner's word** | 55.5 / 46.0 / 49.2 | **62.5** / 48.2 / 53.8 | 32.5% | 52.8 / 48.0 / 49.5 | 55.2 / 50.2 / 51.0 | 32.5% |
| `leadGuard 1, guardW 10` (a heavy trade crashes through more) | 55.0 / 46.2 / 49.5 | **61.2** / 48.5 / 53.0 | 32.8% | 52.0 / 45.2 / 53.0 | 55.0 / 49.2 / 45.2 | 32.0% |

OUT: Silk v Iron 62.5% on the one-step bot (bar 60) - the guard takes the pressure fighter's best answer (the heavy
trade) away from him; `guardW` did not give it back. The bot plays the Guard 2.5 times a bout and the other bot then
does not trade into it (0.0 stopped trades a bout): it works as a deterrent. Trade answers 18 -> 16%. The random line
5.8% (inside the bar for the first time since movement). FIRST IN S590: tune it (cost 2; the guard only against the
FIRST trade; or something for the pressure fighter against a guarded leader) with round2.sh, then the habits.
