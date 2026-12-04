# HIDDEN1 - the hidden lead test: does seeing less of his attack make the fight more about thinking? (S597)

The owner's idea (S597, "yes"): show less of the leader's attack, so the answer is a read, not a lookup.
Four versions, on a COPY of the rules and bots (proto/twohands/tools/hidden1/; the live game is untouched; show 0 = today, 0-diff
on 50 seeded bouts: `HIDDEN1_ZERODIFF bouts=50 same=50 diff=0`):
- **T - today**: he sees the first punch ("Overhand") and how many more come.
- **A - only the zone**: "a HEAD punch" / "a BODY punch".
- **B - only the line**: "a STRAIGHT punch" / "a HOOK" / "an UPPERCUT".
- **C - only "an attack"**.
Kicks keep their own rule (a kick shows KICK).

Probe: 4 seeds (30-33) x 240 bouts per version x 3 arms (reader, blind answerer, reader without habits) = 2,880 bouts a version,
look-ahead bots both sides, 95% ranges. Logs: E:/FightCamp/wt_tmp/HIDDEN1/; table: `node proto/twohands/tools/hidden1/aggregate.mjs`.

## The table

| version | thinking premium | habit read adds | guess share | the read = the full-sight pick | leader keeps the lead | ending early | bars |
|---|---|---|---|---|---|---|---|
| **T - today (the punch)** | **32.4 +-2.4** | 0.8 +-3.2 | 14.3% | 43.6% | 42.2% | 29.2% +-2.9 | leader share just under 45-60 |
| **A - only the zone** | 28.7 +-2.6 | 1.1 +-3.2 | 15.1% | 38.1% | 46.0% | 34.1% +-3.0 | all in |
| **B - only the line** | 28.6 +-2.6 | 1.0 +-3.2 | 14.5% | 39.9% | 45.9% | 32.2% +-3.0 | all in |
| **C - only "an attack"** | 26.4 +-2.7 | 0.6 +-3.2 | 16.1% | 33.4% | 51.3% | 37.6% +-3.1 | stoppages up more than 5 |

Thinking premium = how many points of win % a reader (answers from what is shown + his habits) gains over a blind answerer (a random
legal answer). Bar 8+ (S585). No answer over 40% (top: slip 28-30%), no lead card over 40% (top: Body Jab 19-23%) in every version.

## In plain words
1. **Hiding makes the fight LESS about thinking, not more.** Today's full view has the highest premium (32.4). Each step of hiding
   lowers it: the zone or the line only, about 29; "an attack" only, 26. The ranges of T and C do not overlap. The S585 finding
   holds again: showing the kind of punch helps the reader; hiding it turns some reads into guesses (guess share 14 -> 16%).
2. **A and B are the mild versions.** They cost about 4 points of premium, keep every bar, and move the leader's share into the
   45-60 band (today is just under it, 42%). A (only the zone) is the best hidden version by a hair over B, and it is the one the
   test page opens with.
3. **C goes too far**: the leader keeps the lead half the time and fights end early 8 points more often (bar: within 5).
4. **The habit read adds nothing measurable in any version** (about 1 point, +-3). Remembering what he did last time does not yet
   pay - a finding for the read panel (DEFENCE4's critics asked for the same).

## Ranked
1. T - today (the punch): the most thinking. Keep it as the game's default.
2. A - only the zone: the best hidden version; every bar in. Worth his play to judge the feel.
3. B - only the line: the same numbers as A.
4. C - only "an attack": fails the stoppage bar.

## Play it
Ops board button **HIDDEN LEAD TEST** -> proto/twohands/fight4_hidden.html (opens on A; T / A / B / C at the top). The live fight is unchanged.
Board question: "Hidden lead test: which feels better to play?" Today / A / Neither.
