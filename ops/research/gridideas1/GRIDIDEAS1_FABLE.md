# GRIDIDEAS1 - seat FABLE (S581)

Read first: map frame `pcplan`, then the brief. Work done only in `E:/FightCamp/tmp/gridideas1/FABLE` (nothing in
`proto/twohands` touched, no commit). Rules as v0.581.4. Every number below is the fair look-ahead bot v itself,
every pairing both corners, paired dice. Raw files: `ops/research/gridideas1/fable_results/`. Diff of every switch:
`ops/research/gridideas1/GRIDIDEAS1_FABLE.diff` (short version at the bottom).

**Not finished:** two background jobs were stopped by the PC's low-memory guard and I did not restart them. Missing
because of that: the turtle against the judges' eye, the stats for "no Plant", and the second seed for the counter
switches and for the combined "honest bot" run. Each gap is marked where it matters.

## 1. The headline: the balance is resting on two things the bot cannot do

| What the bot was allowed | seed 31 (300 bouts) | seed 32 (300 bouts) |
|---|---|---|
| base (v0.581.4) | Metronome 60, Silk 55, Iron 54, Snapshot 47, Truck 43, Ghost 42 | Metronome 59, Snapshot 55, Iron 53, Truck 51, Silk 42, Ghost 42 |
| + it may use **Breathe** (`botBreathe`) | **Iron 83, Truck 63**, Snapshot 45, Metronome 43, Silk 39, Ghost 29 | **Iron 85, Truck 64**, Snapshot 47, Metronome 41, Silk 32, Ghost 32 |
| + it values a **set counter** (`botCtr:3`) | **Ghost 65, Snapshot 59**, Truck 55, Iron 47, Metronome 40, Silk 35 | stopped (90-bout stats run: Truck 60, Snapshot 60, Ghost 57, Metronome 45, Iron 42, Silk 37) |

- **The fair bot never uses Breathe.** Its plan list holds punches, feints and counters only (`grid_bots.mjs`
  `cardLists`). Iron and Truck (cardio 4) therefore spend 15% of their turns with 2 stamina or less and 5 to 7 action
  points they cannot use. Let the bot breathe (2.7 times a bout) and Iron wins 83-85% on both seeds. A human or an AI
  agent playing Iron will press that button. **The 44-57% balance of v0.581.4 does not hold for a player who breathes.**
- **The fair bot almost never sets a counter** (1.7 a bout): with nothing shown, a set counter is worth nothing in its
  first-pass score, so counter plans rarely reach the look-ahead. Give it a small value and it sets 4.9 a bout and both
  counter-punchers go to 57-65%, the out-fighters to 35-45%. One full seed only.
- Both together were in the stopped job: not measured.

Two smaller things found on the way:
- **A real rules bug.** "Too quick: his Slip & Cross is too late" prints its line and then the counter lands anyway
  (`grid_rules.mjs`, the attack code: `o.stance` is cleared but the local `st` still fires the next line). Test
  `tools/late_test.mjs`: without the fix Silk's jab takes 4; with it the jab lands 2. It never showed in the sweeps
  because no pairing has the 2-point speed gap against a man holding Slip & Cross until legs are worn down. Fix = switch `fixLate`.
- A turn can have **7 action points**, not 5: the Lead from a Feint (+1) and Plant your feet (+1) stack on the ramp.

## 2. What is shallow, unfair or dull (base, 210 bouts over two seeds)

| | seed 31 | seed 32 |
|---|---|---|
| turns with no punch thrown | 55% | 56% |
| why (seed 32): in reach and chose not to / out of reach all turn / no stamina / stepped out | | 54 / 30 / 10 / 6 % |
| turn ends out of reach (4+ tiles) | 25% | 22% |
| turn ends at Mid | 9% | 9% |
| turn ends at Close | 40% | 43% |
| referee "Box!" a bout | 3.9 | 4.1 |
| counters set a bout / share that land | 1.7 / 13% | 1.7 / 14% |
| feints a bout / share that only pull a guard down | 5.8 / 91% | 6.6 / 88% |
| Plant your feet a bout | 5.7 | 6.0 |
| damage to the body | 14% | 14% |
| rounds level on damage / bouts drawn | 22% / 16% | 19% / 13% |
| stoppages (mostly round 3) | 48% | 40% |

In plain words:
1. **DULL: more than half of all turns nobody punches**, and in over half of those the man was in reach and chose his
   guard. A held-back point blocks 1 for free; a punch buys about 2 damage a point, costs stamina and leaves you open
   on his turn. Sitting behind the guard is simply the best move most turns.
2. **SHALLOW: the range game is two places, Close or away.** Mid, where the Cross, the Body Jab and two of the three
   counters live, is 9% of turn ends. Out-fighters stand at Close throwing Lead Hooks (Lead Hook 6 a bout, Cross 2,
   Body Jab 0.4).
3. **SHALLOW: the Feint is a point pump, not a read.** Nine in ten feints just take 1 off a guard and bank +1 action
   point; "feint, end turn" is a common whole turn.
4. **SHALLOW: Plant your feet is a free tick** added to the end of a turn six times a bout.
5. **UNFAIR: level rounds and draws.** One round in five is level on damage and about one bout in seven is a draw.
6. **The stall test.** A TURTLE (one punch a turn at most, never a step closer) still wins 46% as an out-fighter and 41%
   as a counter-puncher against the full fair bot (18% as pressure): giving up every combination and every step
   forward costs those two styles almost nothing. A RUNNER (once ahead in the round: no punch, as far away as he can)
   wins 6%: running is already dead, shelling is not. (120 bouts each, seed 31.)

## 3. The five ideas, measured

### Idea 1 - The judges' eye (`judgeBusy`) - KEEP
- **Real boxing:** a close round goes to the busier, cleaner man; fighters "steal" a close round with a late flurry.
- **Rule:** a round level on damage (`judgeBusy:1`) or within 1 (`judgeBusy:2`) goes to the man who threw more punches
  (blocked ones count, feints do not), then to the man who stepped forward more.
- **Decision it adds:** in a close round the last turns matter: throw into his guard to take the round, or keep your guard.
- **Feedback loop + cap:** none across rounds (the count resets each round); it can only decide a round that damage left within 1.

| turn mode | seed 31 | seed 32 |
|---|---|---|
| base | worst 10: Metronome 60 ... Ghost 42 | worst 9: Metronome 59 ... Ghost 42, Silk 42 |
| `judgeBusy:1` | worst **5**: Iron 55, Metronome 54, Ghost 54, Snapshot 48, Truck 46, Silk 45 | not run |
| `judgeBusy:2` | worst **6**: Ghost 56, Iron 55, Metronome 51, Silk 47, Truck 47, Snapshot 46 | worst **6**: Metronome 56, Iron 55, Ghost 54, Truck 48, Silk 44, Snapshot 44 |

Behaviour (`judgeBusy:2`, seed 32, 90 bouts v base): draws 13% -> **1%**, level rounds 19% -> **3%**, punchless turns
56% -> 51%, "Box!" 4.1 -> 3.4 a bout, the man 2-0 down still wins 7% -> 21%. Both-plan mode (seed 31, 120 bouts):
no cure there (Truck 65, Iron 63, Ghost 60, Metronome 55, Silk 33, Snapshot 25; base Iron 70, Truck 70 ... Snapshot 30).
Not measured: the turtle against it (stopped job).

### Idea 2 - The Feint is a read, not a pump (`feintRead`) - REJECT as it stands
- **Real boxing:** a feint pays when he bites - when it draws the counter he was holding.
- **Rule:** a Feint at a guard still takes 1 off it, but only breaking a counter gives the +1 action point.
- **Result:** feints 6.6 -> 2.9 a bout as intended, but the fight got duller: punchless turns 56% -> **63%**, turn ends
  out of reach 22% -> 36%, damage landed down 23%, level rounds 19% -> 27%. Balance: seed 31 worst 9, seed 32 worst 12
  (Iron 62).
- **Verdict:** the pump was hiding problem 1 - without it there is nothing worth doing against a raised guard. Do not
  remove it before the guard itself is fixed.

### Idea 3 - Level change (`levels`) - TOO WEAK, drop
- **Real boxing:** go downstairs to bring his hands down, then upstairs.
- **Rule:** a punch to the other level than your last punch this turn goes past 1 of his guard.
- **Decision:** the order of your punches; a reason for the body shots.
- **Loop + cap:** inside one turn only; 1 guard a punch.
- **Result:** body share 14% -> 17%, punchless turns unchanged (56%), balance unchanged within noise (seed 31 worst 13,
  seed 32 worst 10; base 10 / 9). It works as written and changes nothing that matters.

### Idea 4 - The counter stays cocked (`ctrHold`, with `botCtr:3`) - NO EFFECT, drop
- **Real boxing:** a counter-puncher waiting for the cross does not lose his counter because a hook came first.
- **Rule:** the wrong punch no longer spends a set counter; only its own punch or a feint does.
- **Result** against the same counter-setting bot without it: Ghost 65 -> 67, Snapshot 59 -> 62 (seed 31); counters
  landed 71 -> 65 of 442 set (seed 32, 90 bouts). Wasted counters were never the problem: only 2-3% were ever wasted
  on the wrong punch. A counter lands 15% of the time because the other man is usually not punching at all.

### Idea 5 - Remove Plant your feet (`lock:0`, the existing switch) - KEEP PLANT for now
- Turn mode seed 31: worst 9 (base 10) but blue 58% and Iron 59. Both-plan mode: stoppages 53% -> **85%**, Iron 83.
- One seed, no stats run (stopped job). It is a free tick with no decision, but removing it shifts power to pressure.
  Better to give it a price than to cut it. With `feintRead` as well: worst 15 (Iron 65).

## 4. The 3 changes that would take this fight to 8/10 depth and 8/10 fun

1. **Fix the measuring bot, then re-balance.** Let it Breathe, let it value a set counter, fix the "too late" bug.
   Until then every balance number flatters the rules: Iron is an 83% fighter and the counter-punchers are 60%
   fighters in the hands of anyone who uses the whole deck. Expect to pay for it with Iron's Breathe (a longer rest,
   or no Breathe while he is in your reach) and a dearer counter. Measured: the problem. Not measured: the cure.
2. **Make punching a raised guard worth more than raising your own.** Half the turns are guard-and-wait. The judges'
   eye (idea 1) is the measured first step and can go in now: it removes draws and level rounds and gives the round to
   the man who works. The second step is the guard itself - a held-back point should not be a free, full block all the
   way up to 5-7 points (the existing `guardCap` / `guardPer` levers are the place to start; I did not measure them).
   Only after that take the +1 point off the guard-feint.
3. **Give Mid a reason to exist, and with it the counters.** Mid is 9% of the fight and counters land 15% of the time.
   The fight needs a state where a man must throw from Mid: for example the referee's "Box!" forcing a punch rather
   than only banning the step back, or the out-fighter's free step being a step that keeps Mid/Long rather than a
   circle at Close. Not measured: these are proposals. Both-plan mode does not fix this by itself: on seed 31 it sits
   at Iron 70, Truck 70, Snapshot 30 and none of my switches moved it into 40-60.

## 5. The switches (all OFF by default; full diff in `GRIDIDEAS1_FABLE.diff`)

| switch | file | what it changes |
|---|---|---|
| `judgeBusy:N` | grid_rules (round end) + `G.roundThrown` counted on every punch thrown | a round within N-1 on damage goes to more punches thrown, then more forward steps |
| `feintRead` | grid_rules (Feint) + bot score | a Feint at a guard gives no Lead |
| `levels` | grid_rules (guard) + `f.lastZone` + bot score | other level than the last punch this turn: past 1 guard |
| `ctrHold` | grid_rules (attack) + bot score | the wrong punch does not spend a counter |
| `fixLate` | grid_rules (attack) | the "too late" counter really is too late |
| `botBreathe` | grid_bots `cardLists` + score | the bot may open a turn with Breathe at half stamina or less |
| `botCtr:N` | grid_bots score (nothing shown) | a set counter is worth N x 0.1 x its damage (0.3 of that off its range) |
| `f.strat` turtle / runner | grid_bots `fairPlan` | the two stall models for `tools/grid_stats.mjs strat=` |

New tools in the copy: `tools/grid_stats.mjs` (what happens in the bouts), `tools/grid_log.mjs` (one bout turn by
turn), `tools/late_test.mjs`, `tools/apply_ideas.mjs` (applies every switch to a fresh copy; each edit must match once).
Check done: with every switch off the copy plays the same bouts as before the patch (same stats on the trial run).
