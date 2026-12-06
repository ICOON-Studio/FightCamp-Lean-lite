# READSTRIP2 - the "?" strip's balance probe (S603, run on the PC)

Task: ops/research/TASK_READSTRIP2.md. Branch `readstrip2` off main 207c92d5a, worktree E:/FightCamp/wt/readstrip2. Not merged.
Probe only: nothing under proto/twohands/core, scripts/ or tests/ changed. Scratch core = main + two null hooks
(`readstrip2_setup.mjs`, diff in docs/readstrip2/scratch.patch) in E:/FightCamp/wt_tmp/readstrip2/core. The strip itself is main's
proto/twohands/core/fight4_readstrip.mjs, unchanged. Node only, 2 processes at most, the watchdog before every start (the runner
waited out the REDs in runnerB.log). Raw rows: docs/readstrip2/probe.jsonl (144 jobs). Pooled tables: aggA.md, aggB.md.
Studies followed (prior_research read strip reveal pattern defence): READSTRIP_SCOPE_S601 (three keys, three depths, house answer,
paid look), DEFENCE5 / DEFENCE6 results (the ceiling, the hedger), LOCK1A / KICKBAL1 (the probe and runner pattern).

**Verdict in one line for the owner: the ?-?-?-? strip does NOT pass balance yet. On today's fight, even seeing his whole turn wins
only about 5 more bouts in 100, so the strip has almost nothing to give. The fight has to pay a correct read first (the DEFENCE7
work), then the strip goes back on the probe.**

## How the strip was modelled (Claude's decisions)
- His TURN = what he does in order: steps and punches (`mvOf` + combo), the first 4 items = the strip. What the game shows today
  (the step before his first punch, the first punch, how many punches follow) stays shown. The strip uncovers the rest.
- The house man's turns go into a BOOK as he leads (`observe`, keyed by the range he led from); `reveal` gives each slot its level;
  the FREE depth stops at kind / lane / name (`maxFree`). Cap: 2 hidden slots uncovered a turn by play; a paid look adds 1.
- THE READER = the game's own odds bot, whose guesses of the hidden punches must FIT what the strip shows (a named slot is that card,
  a lane slot is a punch to that lane). So "a named punch -> its best answer, a lane -> that lane's answer" is the bot's own
  look-ahead, not a hand-written table. With nothing uncovered it IS the hedger (the same bot guessing): hash-identical (identity).
- THE HOUSE ANSWER (on / off): when his best plan would show 1+ hidden punch at lane or name, he takes his best plan that shows
  less. At most once a round (it fired 0.9 a bout). Queue A tried a 2-slot trigger: it fired 0.1 a bout and changed nothing.
- PAID LOOK: "st" = 1 stamina names one hidden slot; "watch" = a Watch answer names one slot, but no Trade and no counter.
- Population: Silk (out-boxer), Iron (pressure), Ghost (counter), all six ordered pairings, corners alternate, never two identical
  men; 480 bouts a row (seeds 1-4, +/-4.5 at 95%) unless marked 240 (seeds 1-2, a screen, +/-6.3).
- The hedger's own line on these seeds: level-1 bot v itself **52.5** (seed noise; true 50), level-2 v itself **50.8**.

## Step 0 - John's risk 3 (docs/readstrip2/risk3.txt)
| Man | Close | Mid | Long |
|---|---|---|---|
| Silk (out) | 7 (HIGH 5, LOW 2) | 6 (HIGH 4, LOW 2) | 5 (HIGH 3, LOW 2) - his reach |
| Iron (press) | 7 (HIGH 5, LOW 2) | 4 (HIGH 3, **LOW 1: Body Jab**) | **0** |
| Ghost (counter) | 6 (HIGH 4, LOW 2) | **3** (HIGH 2, **LOW 1: Body Jab**) | **0** |
No range has 1-2 punches, so the movement never names the punch (from Long, Iron and Ghost must Step In first; 3-4 punches then).
The leak is the LANE at Mid: for Iron and Ghost a LOW slot can only be the Body Jab, so depth "lane" names it there. Mid is where
every round starts. Port note: the strip's card list lacks Stiff Jab, Check Hook and Body Cross (the probe shows them as Jab / Left
Hook / Body Cross: same kind, lane, speed).

## Identity (the one-rep trial) and the red test
`node readstrip2_probe.mjs n=20 seed=1 only=identity runs=rd1@h1` (identity.log): the reader on the house bot with the strip at 0,
on the scratch core, = main's own level-1 bot v level-1 bot, hash e33ea26c41b637f7 both: **PASS**. Same row = the RED_TEST: strip
off, the reader reads at the hedger's share (exactly). The 4-seed control also reproduces LOCK1AP: two-step v one-step **56.0**.

## The ceiling on today's main (every hidden slot named)
| row | win % | vs the hedger on the same seeds |
|---|---|---|
| see-all reader v house, level 1 | **57.7** +/-4.4 | +5.2 |
| see-all reader v house, level 2 | **54.5** +/-4.5 | +3.7 |
DEFENCE5's "71" was its own scratch rules (the hidden-read catch hidRead and the cover answer), never main. On main the whole hidden
turn is worth about 4-5 points: one answer covers the whole combination and is chosen before the hidden cards come, the first punch
and the count are already shown, and the answer's value is mostly the first punch's.

## Every arm (reader v house; win % of the reader)
| key | free depth | house answers | look | level 1 | level 2 |
|---|---|---|---|---|---|
| (strip off) | - | - | - | 52.5 (= hedger) | 50.8 (= hedger) |
| opener | kind / lane / name | off / on | off | 52.5 / 52.9 / 52.9 (240; on = off) | - |
| exact | kind / lane / name | off / on | off | 52.5 / 53.4 / 53.3 (240; on = off) | - |
| habit | kind | off / on | off | 52.5 (240; = hedger) | - |
| habit | lane | off | off | 52.8 | 51.5 |
| habit | lane | on | off | **54.3** | **52.2** |
| habit | name | off | off | 53.4 | 52.0 |
| habit | name | on | off | **54.5** | **52.2** |
| habit | lane / name | on | 1 stamina | 44.8 / 44.2 | - |
| habit | lane / name | on | Watch | 39.1 / 39.4 | - |
- Opener and exact keys uncover 9 of 47 hidden slots a bout, nearly all of them steps shown as "a move" (kind): the same opener
  or the same 4-card turn rarely comes back inside 3 rounds (John's risk 1, measured). Only the habit key reads (17 of 47).
- Depth "kind" gives nothing (the count of punches is already on screen). "Name" adds nothing over "lane": names come 0.3-0.5 a
  bout (3 sightings of the same pair under the cap of 2).
- The house answer adds +1 to +1.5 to the READER (not less): dodging the read pushes him off his best plan. It never hurts him much
  either way. On level 2 it is +0.7.
- Both paid looks lose 9-15 points: 10 looks a bout cost 10 stamina (st) or the counters (Watch); the read they buy is worth under
  5 points in total. Early endings fall to 19 (from 29).

## Fixed-plan search (level 1, v the house, 240 bouts a plan; ten fixed answers, three of them strip arithmetic)
| plan | strip off | habit name + answers |
|---|---|---|
| slip a straight / roll a hook (read the first punch's line) | **41.7** | 39.4 |
| budgeted clinch (LOCK1A's clSmart) | 37.9 | 30.4 |
| strip arithmetic: block the lane most visible punches go / the last one shown / back from a named heavy | - | 31.5 / 31.5 / 31.5 |
| block where the first punch goes | 28.9 | 30.2 |
| block high / back / block low / take it | 22.5 / 13.4 / 3.8 / 1.7 | 20.4 / 11.3 / 4.2 / 1.3 |
No fixed plan comes near 60, with or without the strip; the strip's arithmetic plans gain nothing over "block the first punch's
lane". Not run on level 2 (the level-2 house man is stronger; every fixed plan is already 18+ under the hedger on level 1).

## Bars (best set: habit key, free depth lane, house answers ON, no paid look)
| bar | target | level 1 | level 2 | verdict |
|---|---|---|---|---|
| reader v hedger | 55-60 (62 at most) | **54.3** (hedger 52.5: +1.8) | **52.2** (hedger 50.8: +1.4) | **FAIL** - the see-all ceiling itself is 57.7 / 54.5 |
| no fixed plan over 60 | <= 60 | 41.7 best | not run | PASS |
| thinking premium (two-step v one-step) does not fall | >= 56.0 | strip on both sides (habit name + answers): **53.2** +/-4.5 | - | inside the noise, but lower: not shown to hold |
| clinch share of answers inside LOCK1AP (3.2) | ~3.2 | 3.19 | 3.40 | PASS |
| early endings +/- 5 of main | 29.2 / 35.8 | 30.2 | 34.0 | PASS |
| reader's own landed share (cap 3) | read it | 49.5 (hedger 49.1) | 50.6 (50.2) | the strip does not cost him punches; the looks do |

## The best set, if it ever goes in
Key **habit** (what he throws after what, by range), free depth **lane** (HIGH / LOW / a move; never the name for free), the house
man **answers once read** (once a round, at 1 read slot), **no paid look**. Cap 2 uncovered slots a turn.

## Port list (both homes, web first) - NOT to do until a strip probe passes
1. fight4_readstrip.mjs CARD_DATA (and the GDScript twin): Stiff Jab, Check Hook, Body Cross.
2. The turn -> strip mapping: steps + punches in order, first 4 items; today's shown items (pre-step, first punch, count) stay shown.
3. A book per side, `observe` at every lead with the range he led from; `reveal(key 'habit', maxFree 2)`, cap 2 uncovered.
4. The house answer: the bot's plan sample filtered to plans showing fewer read slots, once a round (the RS.leadFilter hook here).
5. The screen: 4 slots under his lead card (? / move / HIGH / LOW), web page then Godot fight4 screen.

## What has to change first (Claude's decision)
The strip is not the bottleneck: the fight pays a perfect read only ~5 points. DEFENCE_SCOPE_S600's METHOD holds: "THE RULES PAY A
READ". The next step is DEFENCE7 (a read that pays on main: DEFENCE5's hidden-read catch or the readable cover, sized), then READSTRIP3
re-runs this same probe on it (`readstrip2_run.mjs` with a new queue: the see-all ceiling must reach 65+ before the arms count).
No critic was sent: critics score a set that passes its bars; the brief for them is ready (docs/readstrip2/critic_brief.md).

## How to re-run
`node proto/twohands/tools/readstrip2/readstrip2_setup.mjs` (the scratch core), then
`node proto/twohands/tools/readstrip2/readstrip2_run.mjs docs/readstrip2/queueB.txt jobs=2` and
`node proto/twohands/tools/readstrip2/readstrip2_agg.mjs docs/readstrip2/probe.jsonl`.

RESULT: node readstrip2_probe.mjs n=20 seed=1 only=identity runs=rd1@h1 -> IDENTITY PASS (hash e33ea26c41b637f7)
RESULT: node readstrip2_agg.mjs docs/readstrip2/probe.jsonl -> SEE rd1@h1 57.7, SEE rd2@h2 54.5; H2N1 rd1@h1 54.3, rd2@h2 52.2; best fixed fx:read 41.7; two@one 56.0, rd2@rd1 53.2
REGRESSION: node proto/twohands/core/fight4_readstrip_check.mjs -> ok the strip never lies over 500 seeded sequences | F4_STRIP_TEST PASS n=45 (exit 0); git status -s proto/twohands/core: empty (no change)

READSTRIP2 FAILED: on today's main the whole hidden turn is worth only +5 (level 1) / +4 (level 2), so no strip arm reaches the 55-60 reader bar (best 54.3 / 52.2); the fight must pay a read first (DEFENCE7).
