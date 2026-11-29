# GRIDIDEAS1 - seat OPUS (S581)

I read the map frame `pcplan` first, then `grid_rules.mjs`, `grid_bots.mjs`, `grid_simul.mjs` and the sweep tools. All work was in
`E:/FightCamp/tmp/gridideas1/OPUS` (copies). Nothing in `proto/twohands` was edited and nothing was committed.
Every switch is OFF by default in the copy. Measured in turn mode (v0.581.4 base) with `grid_sweep.mjs n=10 jobs=4`,
seeds 31 and 32 (300 bouts a candidate, the same dice for each). I also wrote `tools/opus_stats.mjs`: what the bots actually
do each turn (punchless turns, points left over as guard, range, cards used, stoppages, referee calls).

## What the base fight does (opus_stats n=2 seed=31, 60 bouts)
| | out-fighters | pressure | counter-punchers |
|---|---|---|---|
| turns with no punch | 57% | 59% | 50% |
| points left as guard a turn | 2.4 | 2.2 | 2.3 |
| turns that START out of reach (4+ tiles) | 29% | 27% | 16% |
| hidden counters set a turn (all three) | 0.11 | 0.01 | 0.06 |
| Feint a turn | 0.18 | 0.16 (their #1 card) | 0.19 |

Stoppages 42%, 52 damage a bout, the referee calls "Box!" 4.2 times a bout.

**SHALLOW / UNFAIR / DULL - what I found**
1. **The Feint is a free point, not a read.** In use, the opponent nearly always ends his turn with a guard (2.3 points left on
   average), so a Feint almost always "lands": it takes 1 off his guard AND gives +1 point next turn. It is the pressure
   fighter's most-used card. The card that should be about reading his counter is mostly a 1-stamina trade for guard.
2. **The hidden counters barely appear.** Slip & Cross, Pull Counter and Check Hook come to 0.01-0.11 a turn. The
   counter-punchers win on Jab + hooks like everyone else, so the style that names the game's core read hardly plays it.
3. **Half the turns throw nothing.** Unused points become guard 1 for 1, so holding back is a safe default. Over a quarter of the
   turns start out of reach (the out-fighter and the man chasing him spend a turn just getting back into range).
4. **The balance is a knife edge on guard.** The old levers (guardCap, guardPer) sent Silk to 86-89%. Anything that weakens
   holding back moves the jab-and-range fighters several points.

## The ideas and the numbers

Win % per fighter. "worst" = the fighter furthest from 50.

| candidate | seed | worst | metronome | silk | iron | truck | ghost | snapshot | blue corner |
|---|---|---|---|---|---|---|---|---|---|
| base | 31 | 10 | 60 | 55 | 54 | 43 | 42 | 47 | 48 |
| base | 32 | 9 | 59 | 42 | 53 | 51 | 42 | 55 | 47 |
| 1 feintRead | 31 | 9 | 46 | 53 | 53 | 41 | 55 | 53 | 54 |
| 1 feintRead | 32 | 12 | 43 | 46 | 62 | 50 | 49 | 52 | 55 |
| 2a workRate (every blocked punch) | 31 | 14 | 64 | 57 | 37 | 41 | 59 | 43 | 50 |
| 2b workRate:2 (power shots only) | 31 | 11 | 56 | 39 | 49 | 52 | 55 | 51 | 50 |
| 2b workRate:2 | 32 | 16 | 53 | 40 | 66 | 53 | 44 | 45 | 52 |
| 3 blockReturn | 31 | 11 | 61 | 54 | 53 | 44 | 48 | 43 | 50 |
| 4 cutRing | 31 | 11 | 61 | 52 | 57 | 43 | 42 | 47 | 47 |
| 4 + 2a | 31 | 17 | 67 | 53 | 40 | 40 | 59 | 43 | 49 |
| referee at 2 turns (ref:2, an existing lever) | 31 | 10 | 57 | 49 | 60 | 45 | 42 | 49 | 46 |
| **1 + 2b** | 31 | **9** | 56 | 51 | 54 | 41 | 46 | 54 | 51 |
| **1 + 2b** | 32 | **6** | 55 | 44 | 54 | 49 | 49 | 51 | 57 |

What the fight looks like (opus_stats seed=31 n=2):

| candidate | no-punch turns out/press/counter | out of reach out/press/counter | stoppages | damage a bout | referee a bout |
|---|---|---|---|---|---|
| base | 57/59/50 | 29/27/16 | 42% | 51.7 | 4.2 |
| 1 feintRead | 62/62/56 | 37/32/25 | 33% | 44.6 | 4.9 |
| 2a workRate | 47/48/36 | 20/15/9 | 53% | 54.8 | 2.3 |
| 2b workRate:2 | 55/58/49 | 29/26/19 | 45% | 52.2 | 3.8 |
| 3 blockReturn | 58/61/57 | 30/28/17 | 42% | 52.1 | 4.7 |
| 4 cutRing | 58/60/50 | 30/29/16 | 38% | 50.8 | 4.3 |
| 1 + 2b | 61/59/58 | 40/33/30 | 28% | 41.6 | 4.7 |

### Idea 1 - feintRead: a Feint pays only when it draws a counter
- **Real boxing:** a feint exists to draw the counter. A man shelled up behind his gloves flinches; he does not hand you a free beat.
- **Rule:** against a set counter, as now: it breaks the counter and gives +1 point next turn. Against a guard: his guard drops by 1,
  with no extra point.
- **New decision:** "is he sitting on a counter?" becomes a real guess, worth 1 point either way.
- **Feedback loop + cap:** none new. It removes a loop (feint -> +1 point -> more punches/feints), capped before by the Feint's
  cooldown of 1.
- **Numbers:** Feints halve (0.18 -> 0.08). Balance on seed 31: worst 9 (base 10); on seed 32: worst 12 (Iron 62). Damage -14%,
  stoppages 42 -> 33%, more no-punch and out-of-reach turns.
- **Verdict:** correct as a rule, wrong on its own. The free point was feeding the offence; taking it away makes the fight waitier.
  Keep it only alongside something that pays for working (idea 2b). See change 1 below.

### Idea 2 - workRate: the judges see the man making the fight
- **Real boxing:** 10-point-must judges score effective aggression, so a man who backs his opponent behind his gloves wins close rounds.
- **Rule:** the round goes to the higher landed + half of what his guard stopped. 2a counts every punch; 2b (workRate:2) counts only
  power shots (2+ points: Cross, hooks, Uppercut). The bot's look-ahead values it too (0.25 a blocked point in the plan score, 0.5
  in the bout worth).
- **New decision:** guard still saves your head but no longer wins rounds for you. The attacker can throw into the gloves on purpose.
- **Feedback loop + cap:** more throwing -> more stamina spent -> Tired (power -1, speed -1). Capped by stamina and the ramp (2-5
  points). It does not snowball, because it only decides rounds and never adds damage.
- **Numbers:** 2a is the liveliest fight measured: no-punch turns 57 -> 47%, out of reach 29 -> 20%, referee calls 4.2 -> 2.3,
  stoppages 53%. But blocked jabs pay the jab fighters: Metronome 64, Ghost 59, Iron 37. 2b fixes that direction on seed 31
  (mean 4.3, the best mean) but swings on seed 32 (Iron 66, Silk 40). The bot only half-uses it, so 2b barely changes how the
  fight looks.
- **Verdict:** the right lever for "the guard wins by not fighting", but not stable alone. 2b is the version to carry forward.

### Idea 3 - blockReturn: the counter-puncher catches and fires back
- **Real boxing:** a shoulder roll or a catch-and-return. A man who fully blocks a punch answers it.
- **Rule:** a counter-puncher whose guard stops a whole punch lands 1 to the head back, once per opponent turn.
- **New decision:** for the attacker, punching into Ghost's gloves costs something, so feint or go to the body first.
- **Feedback loop + cap:** more guard -> more returns. Capped at 1 a turn and 1 damage.
- **Numbers:** worst 11. Ghost 42 -> 48 but Snapshot 47 -> 43, and the fight is unchanged (no-punch turns even up 50 -> 57% for counters).
- **Verdict:** drop it. It rewards waiting, which is the problem.

### Idea 4 - cutRing: a pressure man on top of you takes your free step
- **Real boxing:** cutting off the ring. Pinned on the ropes, escaping costs real legs.
- **Rule:** you start your turn on the ropes with a pressure man at Mid or Close: no free step this turn.
- **Feedback loop + cap:** ropes -> harder escape -> more time on the ropes (+1 damage). Capped: it costs 1 point at most, and Spin
  out and Clinch still get you out.
- **Numbers:** worst 11. No change to range or no-punch turns, because the bots are rarely on the ropes at that moment.
- **Verdict:** drop it as built: too weak to matter. Ring-cutting needs a bigger lever (change 3 below).

### Combined - feintRead + workRate:2
Best balance measured on both seeds: worst 9 / 6, mean 4.7 / 3.0 (base 10 / 9, 6.2 / 5.7). But it buys that balance by making the
fight quieter: stoppages 28%, damage 42, the out-of-reach turns go up to 30-40%, and the blue corner is 57% on seed 32.
**I do not recommend it for the page as it is.** It shows the Feint's free point was hiding the real problem: nothing pulls the
men into range.

## The 3 changes that would take this fight to 8/10 depth and 8/10 fun (most important first)
1. **Make the counter the read, and price the Feint against it.** The game is named after the hidden counter, and the bots set one
   0.01-0.11 times a turn. Have the counters cost 1 point for everyone (not 2). Then the Feint gets its point back only when it
   breaks a counter (idea 1), so Feint against counter is a real rock-paper-scissors every turn: punch / feint / sit on a counter.
   Measure with the hidden-counter count (target 0.3+ a turn) next to the win %.
2. **Pay for the fight, not for the guard.** Keep 2b (power shots on the gloves score for the judges). Also, points left over become
   guard only up to the most his punches could land on you next turn (the bots' `threat()` already computes that). Guard you could
   not need is lost. Target: no-punch turns from ~57% to ~40%, stoppages ~45%, every fighter 44-56 on two seeds.
3. **Shrink the dead space: a 6x6 ring, or Long stretches to 4 for the out-fighter's jab only.** A quarter or more of all turns start
   out of reach: one man walks, the other waits. Measure the "out of reach at turn start" column (target under 10%). Cutting the
   ring (idea 4) only matters once range is scarce. Then retry it as "on the ropes or in a corner: every step along the ropes costs 1".

## Files
- My copy with all switches (OFF): `E:/FightCamp/tmp/gridideas1/OPUS/grid_rules.mjs`, `grid_bots.mjs`; stats tool
  `tools/opus_stats.mjs`; raw outputs in `E:/FightCamp/tmp/gridideas1/OPUS/out/` (`sweep_s31.txt`, `sweep2_s31.txt`,
  `sweep2_s32.txt`, `stats_s31.txt`, `stats2_s31.txt`; full diffs `rules.diff`, `bots.diff`).
- I did not run the both-plan-at-once mode (SIMGRID1). Its first numbers are 33-69 with 54% stoppages and the sweep takes ~2 min
  for n=4; my ideas are rules shared by both modes, so the turn-mode sweep tests them first.

## The diff of my switches (the changed parts only)
grid_rules.mjs
```js
// after TUNE.body = 1;
TUNE.feintRead = 0; TUNE.workRate = 0; TUNE.blockReturn = 0; TUNE.cutRing = 0;
// startTurn, at the end:
{ const o = G.f[1 - G.turn]; if (TUNE.cutRing && onRopes(f) && o.style === 'press' && dist(f, o) <= 2) f.free = 0; }
// act, Feint against a guard:
...${TUNE.feintRead ? '' : '; +1 action point next turn'}`); f.lead = TUNE.feintRead ? 0 : 1; }
// act, after the guard takes b off a punch:
if (TUNE.workRate && (TUNE.workRate !== 2 || c.ap >= 2)) { G.roundBlocked ||= [0, 0]; G.roundBlocked[k] += b; }
if (!dmg) { if (TUNE.blockReturn && o.style === 'counter' && o.retMark !== `${G.round}.${G.half}`) { o.retMark = `${G.round}.${G.half}`;
  say(G, 1 - k, 'catches it and fires back'); hurt(G, k, 'head', 1, 'The return shot'); } return G.log.slice(n0); }
// endTurn, the round score:
const rb = G.roundBlocked || [0, 0], r = TUNE.workRate ? [G.roundDealt[0] + rb[0] / 2, G.roundDealt[1] + rb[1] / 2] : G.roundDealt;
G.roundBlocked = [0, 0]; const rd = G.roundDealt, ...   // the log line shows rd (landed) and rb (on the gloves)
```
grid_bots.mjs (so the look-ahead knows the rules)
```js
// score(), Feint:      lead = Math.max(lead, TUNE.feintRead ? p : hit);
// score(), a punch:    dealt += ... + (TUNE.workRate && (TUNE.workRate !== 2 || C.ap >= 2) ? (1 - q) * b * 0.25 : 0)
//                                   - (TUNE.blockReturn && o.style === 'counter' && b >= dmg && dmg > 0 ? (1 - q) * 1.1 : 0);
// worth():             + (TUNE.workRate && G.roundBlocked ? 0.5 * (G.roundBlocked[k] - G.roundBlocked[1 - k]) : 0)
```
