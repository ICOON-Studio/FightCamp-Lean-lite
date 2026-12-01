# FIGHT4 in S590 (2026-12-01) - what was measured, what is ON, what waits

Tools: `ops/research/s590_fight4/` (`pair.sh` = one pairing, 4 seeds, 60 bouts a seed, a quick screen that reads
about +-6; `think4x.sh` = Arena's deep bot at 4x samples, 4 seeds; `hab.sh` = habits on 2 seeds), the full round is
still `ops/research/s589_fight4/round2.sh` (4 seeds, BOTH bots). Every candidate is a `tune=` switch; a new OFF switch
went into the rules only with the no-tune sim output identical before and after.

## 1. Arena FIGHT4THINK2 collected (PR 478) and read again on today's rules
Its page: `docs/FIGHT4THINK2_RESULT.md`. It measured on main ba463fdf, before movement cards, the range rule, the
bot's habit reading and the leader's Guard. Its three switches (`stCap`, `fresh`, `leadCrit`) are in `TUNE`, OFF.
Re-measured here with its 4x deep bot (`deepN=96 deepK=24`), seeds 30-33, 60 bouts a match-up a seed:

| tune | deep v one-step | deep v two-step | two-step v one-step |
|---|---|---|---|
| today's rules | 50.5 (52 42 55 53) | 46.5 | 52.5 |
| `stBack:0` | 62.5 (67 68 57 58) | 60.0 | 49.0 |
| `stBack:0,fresh:10,breathe:6,iron.cardio:5` (Arena's target row) | **66.5** (67 72 62 65) | 54.0 | 55.5 |
| `fresh:10,breathe:6` | 50.5 (48 48 53 53) | 46.8 | 54.0 |

Reading: Arena's finding HOLDS on today's rules. The lever is `stBack:0` (no stamina back between exchanges): only
then does a saved stamina point reach the next exchange, and the bot that plans one exchange further wins two bouts
in three. The bar (70-85) is still just out. `fresh` and a bigger breath do nothing without it.

## 2. The leader's Guard (FIGHT4GUARD) - CLOSED with `guardP 2`
The S589 round left Silk v Iron at 62.5% on the one-step bot (bar 60). What the card does, from that round's own
output: played 2.8 times a bout, it STOPPED 0.0-0.1 trades a bout. It works by deterrence: the answering man does
not trade into a guard, and the Trade is the pressure fighter's answer to the out-fighter's lead.

Screen, Silk v Iron only, the one-step bot, 4 seeds x 60 bouts (reads about +-6):

| tune | Silk v Iron | Guard played a bout |
|---|---|---|
| Guard as in S589 | 61.2 (53 65 67 60) | 2.1 |
| `leadGuard:0` (no Guard) | 55.8 (45 58 63 57) | - |
| `guardCost:2` | 57.8 (58 57 63 53) | 1.3 |
| `guardHit:10` (guard up: his own punches hit 10 worse) | 57.2 (55 57 65 52) | 1.2 |
| `guardP:2` (the Guard goes with 2 punches at most) | 55.8 (53 58 57 55) | 1.3 |
| `guardP:1` | 59.8 (48 64 67 60) | 0.3 |

Full round, `guardP:2`, 4 seeds on both bots (`round_gp2.log`):
- one-step bot: styles 53.2 / 49.2 / 48.0, pairings Silk v Iron **55.0**, Silk v Ghost 51.2, Iron v Ghost 53.0,
  ending early 29.5%, one roll moves the win chance 18.2 points, two-step beats one-step 53.2%.
- two-step bot: styles 54.5 / 47.2 / 48.2, pairings Silk v Iron **55.5**, Silk v Ghost 53.2, Iron v Ghost 50.5,
  ending early 31.0%.
Full round, `guardCost:2` (`round_gcost2.log`): one-step bot styles 50.8 / 48.5 / 50.8, Silk v Iron 56.0; two-step
bot styles 56.5 / 46.0 / 47.5, Silk v Iron **61.2** - OUT on the stronger bot. Dropped.
The rule in a boxer's words: with his guard up one hand stays home, so he throws two punches, not three.
The page: a third punch takes the Guard out; the grey Guard card says "with 2 punches at most".

## 3. The corner (FIGHT4CORNER) - built as a switch, on the page, NOT ON
`corner 1`: between rounds each man's corner does ONE thing on top of the rest: LEGS (`cornerSt` 4 more stamina),
GUARD (`cornerGm` 3 more guard for the coming round) or HEAD (`cornerHead` back). `cornerAuto` = the rule of thumb
the house bot uses (hurt head -> head; stamina at 60% or less -> legs; head down by the pick's size -> head; else
guard). The page (`fight4.html?tune=corner:1`): YOUR CORNER screen with a painting of the corner (Ludo), three cards
with what each gives, the ROUND CARD (what each man landed last round, crits marked) and what his corner did.
`fight4_page_corner.py` plays it with real clicks at 1920x945 and 1360x633.

Feedback loop, seen in the one-rep trial: head back -> fewer stoppages. `cornerHead 10`: bouts ending early 15% on
one seed (bar 25-40). So the head pick is 5 or less.

Each pick taken EVERY break against the rule-of-thumb corner (habits, n=80, seeds 30 and 31, 480 bouts each):

| always | head pick 5 | head pick 10 |
|---|---|---|
| legs | 51 / 51 | 49 / 50 |
| guard | 43 / 43 | 38 / 42 |
| head | 46 / 44 | 46 / 46 (ending early 14-16%) |

With the guard pick doubled (`cornerGm:6`, head 5): legs 50 / 51, guard 43 / 44, head 46 / 44 - the size of the guard
pick changes nothing. The guard bar is not what a man runs out of (the S587 finding "the guard bar never matters").

Reading: the choice matters a little (the rule of thumb beats always-head and always-guard by 4-7 points) and LEGS is
the safe pick. GUARD is the dead card at any size: the third pick must be something a man runs short of (the body, or the
first exchange's lead). Before it goes ON: a third pick that is a real choice, the bot choosing by value, and a full round. It is also the plan-ahead choice Dola's two
answers ranked first - read it together with section 1.

## 4. Step back as an answer (FIGHT4ANS2) - `backCounter 1`
A punch that falls short after his Step back opens the same counter window as after a slip, with the punches that
reach from where he now stands. `backCounter N` = the counter punch is of weight N at most (1 a light punch, 2 up to
a cross or hook); `backCrit 0` = that counter gets no counter crit.

Full round with a cross or hook allowed and the counter crit (today `backCounter:2`; file `round_back1.log`,
measured WITHOUT `guardP`): Step back **13.0%** of answers on both bots (bar 8; it was 3), Roll 15 -> 10-12,
Clinch 5-6 -> 2-3. But the styles BREAK:
- one-step bot: styles 60.2 / 37.0 / 53.0, Silk v Iron 66.8, Iron v Ghost 41.0, ending early 26.0%.
- two-step bot: styles 60.5 / 43.5 / 46.0, Silk v Iron 59.0, Silk v Ghost 62.2, Iron v Ghost 45.8.
It is the out-fighter's weapon against the man who chases him (and the pressure fighter is the one who chases).
Alone it is OUT. Smaller sizes are screened in section 6.

## 5. Personalities (PERSONA1, Dola) - one trigger as a switch
`ops/research/PERSONA1_DOLA.md` (checked note on top). Taken first: Iron SEES RED - a pressure fighter whose head is
hurt does `redDmg` 15% more damage and hits `redHit` 10 points less often, for as long as he is hurt. Screen on top of
`guardP:2`, 4 seeds x 60: Silk v Iron 56.5 (55.8 without), Ghost v Iron 48.2 (47.0 without). Balance-neutral: it
changes how he fights when hurt, not who wins. The page shows a SEEING RED tag under his bars when the switch is on.

## 6. Step back counter, smaller sizes (screen on top of `guardP:2`, the one-step bot, 4 seeds x 180 bouts)

| tune | Step back % of answers | styles Silk / Iron / Ghost | Silk v Iron | Iron v Ghost |
|---|---|---|---|---|
| `backCounter:1` (a light punch, with the counter crit) | 10 | 54.0 / 44.5 / 52.0 | 58.5 | 47.0 |
| `backCounter:1,backCrit:0` (a light punch, no counter crit) | 8.5 | 53.2 / 44.8 / 52.0 | 59.5 | 49.2 |
| `backCounter:2,backCrit:0` (up to a cross or hook, no crit) | 11.5 | 54.0 / 45.8 / 50.8 | 59.0 | 50.0 |

Reading: every size keeps Step back at the bar (8) and every size costs the pressure fighter about 4 points (Iron
44.5-45.8, Silk v Iron at the edge of the bar). It is NOT ON. The pressure fighter is the man who chases, and the
house bot does not value where he stands (FIGHT4POS1, at Arena): measure this again on the bot that does, before any
rule for the chaser - the S589 method line.

## 7. The corner with a BODY pick (the guard pick replaced)
`corner 1` now: LEGS (+4 stamina), BODY (+5 body), HEAD (+5 head). Numbers below this line were measured after the
change.
Each pick taken every break against the rule-of-thumb corner (habits, n=80, seeds 30 and 31, with `guardP:2`):
always-legs 48 / 52, always-body 45 / 41, always-head 48 / 46. The style table with the corner on (screen, one-step
bot, 4 seeds x 180): styles 53.0 / 49.2 / 47.8, pairings 54 / 52 / 53, ending early 29%. The rule-of-thumb corner
picks head 2.5 times a bout, legs 1.2, body 0.1.
Reading: balance holds with the corner on; the choice is real but small (a wrong habit costs 2-9 points) and it is
mostly LEGS or HEAD - the body pick is right about once in ten bouts. Honest depth: a light decision, about what a
30-second break should be. Its full round with everything else is section 9.

## 8. Arena's planning set as a full round on today's rules (`round_plan1.log`) - NOT ON
`stBack:0,fresh:10,breathe:6,iron.cardio:5`, 4 seeds, both bots (measured without `guardP`):
- one-step bot: styles 48.5 / 50.8 / 51.0, pairings 47-51, ending early 30.8%, two-step beats one-step 50.0%.
- two-step bot: styles 49.5 / 43.2 / 57.2, Silk v Ghost 43.2, Iron v Ghost 42.5, ending early 30.5%.
- THE FIXED LINES BREAK (bar: under 10% each): always block **42.2%**, always step back **41.2%**, the same
  combination **38.5%**, always clinch **35.2%**, random 11.5%. And 11% of answers are "none": a man with no stamina
  left cannot answer at all.
Reading: with no stamina coming back, a man who never thinks but spends little beats the house bot four times in
ten - the bot punches itself empty (Arena said it: `value()` prices a stamina point at 0.5 against 1 for a point of
damage). The deep bot wins 66.5% under this set (section 1) because it is the only one that keeps something in the
tank. So the RULE is probably right and the INSTRUMENT is not ready for it: the house bot must value stamina by what
it buys next exchange before `stBack:0` can be judged on a style table - and the player would meet an opponent who
gasses himself by round 2. Next: FIGHT4ST1 (the bot's stamina value, a `BOT` switch, read under `stBack:0` with the
fixed lines and the deep bot) - after FIGHT4POS1, same seat.

## 9. What is ON at the end of S590 (v0.590.3) and the full rounds behind it
ON: `guardP 2`, `redDmg 15, redHit 10`, `corner 1` (`cornerSt 4, cornerBody 5, cornerHead 5`). Everything else of
this session is OFF: `backCounter`, `stCap`, `fresh`, `leadCrit`, `guardCost` (1), `guardHit`, and the planning set.

| round (4 seeds, both bots) | one-step bot: styles; pairings; early | two-step bot: styles; pairings; early |
|---|---|---|
| S589 end (Guard, no limit) | 55.5 / 46.0 / 49.2; Silk v Iron **62.5**; 32.5% | 52.8 / 48.0 / 49.5; 55.2 / 50.2 / 51.0; 32.5% |
| `guardP:2` | 53.2 / 49.2 / 48.0; 55.0 / 51.2 / 53.0; 29.5% | 54.5 / 47.2 / 48.2; 55.5 / 53.2 / 50.5; 31.0% |
| + seeing red (`round_gp2red.log`) | 52.0 / 48.0 / 50.2; 53.0 / 51.2 / 48.8; 32.2% | 54.2 / 45.8 / 50.2; 54.8 / 53.2 / 46.0; 30.5% |
| + the corner (`round_allon.log`) = TODAY | 54.8 / 47.2 / 48.0; 57.8 / 51.8 / 52.2; 27.8% | 50.5 / 47.2 / 52.2; 51.5 / 49.0 / 46.5; 30.5% |

Today's fixed lines (one-step bot): random 4.0, block 0.5, slip 3.5, back 0.5, trade 0.8, clinch 0.8, the same
combination 4.5, body 1.5 - all under 10. Knockdowns 0.7 a bout, crits 5.2-5.4 a man.
STILL OUT: two-step beats one-step 55.2% (bar 70-85), one roll moves the win chance 17.8 points (bar 15), Step back
3-4% of answers (bar 8), Clinch 5-6%. Silk v Iron on the one-step bot is 57.8 (bar 60): the pairing to watch.

## 10. Pictures (FIGHT4PIC4, console worker, 37 minutes)
`docs/FIGHT4PIC4_RESULT.md`: 220 one-man layer pictures re-cut from solo renders; no arm ends at the wrist any more in
the 13 pairs (sheets `ops/previews/s590_fight4pic4/before` and `after`, opened by Claude too). LEFT: in a trade the
page draws the man who landed in front, so a whole glove can now sit over the other man's face where the take had it
just behind his head - a draw-order rule in `fight4.html`; runs outside the 13 pairs were not re-rendered.
