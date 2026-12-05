# DEFENCE6 - the house fighters get habits a person can learn: a read needs something to read (S601)

Kind: probe (JS scratch copy only; no game file edited).
Model: claude-opus-5-5.
Discipline: boxing (the card fight, Fight4: the house leader's choice and the defender's HIGH / LOW / COVER answers).
Why (METHOD, ops/research/DEFENCE_SCOPE_S600.md - quote it in the result): THE RULES PAY A READ; THE OPPONENT GIVES NOTHING TO READ.
DEFENCE5 (docs/DEFENCE5_RESULT.md): a defender who SEES the hidden cards beats the hedge 71.0 (hidRead 2); a defender who reads the
panel's counts beats it 50.2 - the same as not reading, because the house leader picks by look-ahead and his past cards say almost
nothing about his next. No more panel rounds, no more COVER prices. This round changes WHO IS READ.
Owner (S585): "it is too much based on luck guessing"; (S586) "the issue is there nothing to react to other step back".
Rules base: main AFTER LOCK1AP (824b45bd5: clinch2 60, clinchUp 25, BOT.reserve 6 are ON - docs/LOCK1AP_RESULT.md). Cooldowns are OFF.

## Decided by Claude (say so in the result)
1. HABITS. Each house style (iron, silk, ghost - the pool men) gets TWO OR THREE tells, each tied to a state the player can SEE on
   the screen (his stamina band, the last exchange's result, what he just threw, the range, who was hurt). A habit is a WEIGHT on the
   look-ahead's pick (a multiplier on the plans that fit it), never a replacement: he still refuses a plan that is clearly bad.
   Starting shapes to size by probe (not rules yet): iron ends the combination on the Overhand when his stamina is high; silk goes to
   the body after two head jabs; ghost feints slot 1 when he was just blocked. One switch per habit (hab_<style>_<n>) and one
   strength knob (habW) so "how often he follows it" can be set to 60 / 70 / 75%. Print the measured follow rate of every habit.
2. THE READER. A defender bot that knows the tells: in the tell's state it answers the told zone / card, otherwise it is the
   level-1 answer. A second reader that LEARNS them inside the fight (counts "in this state he did X, n of m", starts at the hedge,
   trusts a tell after 3 sightings): this is the person at the screen, and it is the bar that matters.
3. THE PANEL LINE AS DATA (the screen is a later build task): for every tell print the line the panel would show in this state, this
   fight - "after two head jabs: body 3 of 4" - never a career frequency. One sample bout's lines in the result.
4. WITH IT, one row each (from round 5): coverGen 0 with hidRead 2 (COVER was priced twice); COVER readable by the leader (above a
   cover share his heavy last card crits through COVER), target: the hedge stopped in 15-35% of its losses.
OUT this round: the panel on the screen, kick decks, the mix, any new COVER cost.

## Probe
Scratch copy at main in E:/FightCamp/wt_tmp/defence6. Start from ops/research/defence5/ (def5_probe.mjs, def5_agg.mjs, its runner and
scratch.patch re-based on today's main; hidRead 2 ON as the named candidate in every arm, and one row with it OFF). New files
ops/research/defence6/def6_*.mjs. Population as DEFENCE5: the pool men, three styles in both corners, never two identical fighters,
named in the output. Both bot levels. Output to FILES (redirect in the shell, wait on the done line); node at 2 processes at most
(the owner may be playing on this PC); stop on a watchdog RED and say so. Three tuning rounds at most.
Control arm: every habit switch 0 must reproduce DEFENCE5's hidRead-2 rows on today's main within the noise (say what LOCK1AP moved).
A FIXED-PLAN SEARCH comes before any "pass" (memory S600: hand-written bars passed a broken build twice): against each leader WITH
habits, grid-search the best fixed answer plan and the best fixed lead plan; report its win %.

## Bars
- oracle v hedge (coverMulti): 68+ still.
- the reader who knows the tells v the hedge: 58+; the reader who LEARNS them in the fight v the hedge: 55+.
- the same readers v a leader with NO habits: 48-54 (the control: the gain must come from the habits).
- a leader with habits v the same man without, both v the level-1 bot: no worse than 46 (a tell must not make him a loser).
- the best fixed plan found by the search v each habit leader: 56 at most (a tell is not a hole a fixed plan farms).
- the card fight's own bars: styles 45-55 by range at 1,500+ bouts, early endings not up 5+ on the control, lead share 40-60,
  exchanges a round within 10% of the control.
- every habit's measured follow rate 60-75%.

## Feedback loops
- A stronger tell -> the reader wins more -> the leader's win % falls -> the cup's players farm him. Cap: the 46 bar, the fixed-plan
  56 bar, habW held to a 60-75% follow rate.
- The reader blocks more -> more hidden-read catches (hidRead 2) -> more lead changes -> longer exchanges. Print lead share and
  exchanges a round on every row; stop a sweep whose exchanges a round rise 10%+.
- Two habit leaders reading each other (house v house) -> each avoids his own tell -> the habits flatten. Report each habit's follow
  rate v the level-1 bot and v a reader; if it falls under 50% against a reader the habit is not a habit - say so.
- A habit tied to stamina -> the reader tires him on purpose -> the habit never shows: print how often each tell's state occurs
  a bout (bar: every tell's state at least 2 times a bout on average, or the tell is useless to a person).
One-rep trial first: one printed bout per habit switch, every tell state, the leader's pick with and without the weight, and the
panel line printed. Read it before any sweep; if the cells of the first sweep converge (every row within 2 points), stop and say so.

## OWNED FILES
ops/research/defence6/ (new), docs/DEFENCE6_RESULT.md, E:/FightCamp/wt_tmp/defence6. Nothing in proto/twohands/core, scripts/ or
tests/. Commit by pathspec from the main checkout (git commit -- <files>), push. Nothing opens on the monitors.

## Test command
node ops/research/defence6/def6_probe.mjs mode=trial

## Contract
- OWNS: docs/DEFENCE6_RESULT.md
- RED_TEST: tests/fight4_rules_match_test.gd
- REGRESSION: tests/fight4_rules_match_test.gd
- VISUAL: none
(A probe round: no game file is edited, so the match test only has to stay as it is; the probe folder is ops/research/defence6/.)

## Prior research
python ops/Tools/prior_research.py defence habits read house bot (run it; name what it adds). Followed: ops/research/DEFENCE_SCOPE_S600.md
(the verdict this round builds), docs/DEFENCE5_RESULT.md, ops/research/topics/defence.md, docs/LOCK1A_RESULT.md + LOCK1AP_RESULT.md
(the rules it runs on), ops/research/IRONREAD1_IRONBOUND_SYNERGIES.md (their bot has our blind spot), memory: thinking not guessing
(S585), reactions and odds (S586), bars must search (S600), probe populations (S533), long probes write to a file (S533).

## What would a human do?
A cornerman watches the other man for two rounds and says "every time you jab twice he drops his right hand and goes to your body".
A boxer is read by what he does WHEN - after he is hit, when he is fresh, when he is tired - not by how often he throws each punch
over a career. And a real fighter's habit costs him only against a man who has seen it.

## Prefab check
DEFENCE5's probe, aggregator, runner, oracle and hedge bots; G.hab (the in-fight counts); the look-ahead bot's plan sample
(lock_plans / the plan list is where a weight goes); the level-2 thinker (54.0, models the leader's choice) as a comparison row.

## Acceptance
The control arm reproduced; every bar or DEFENCE6 FAILED: <bar> with the table; the fixed-plan search rows; one sample bout's panel
lines; the habit table (state, tell, follow rate, how often the state occurs) in plain words a player could be told. Two critic
briefs (ops/research/defence6/CRITIC_BRIEF_A.md plain, _B.md code-checked; DEPTH + BALANCE only, bar 7, no fun score, the list to
10/10, drawn; open with CRITIC_PACK.md and CRITIC_ACCESS.md; not run). `RESULT:` lines for each run. Print DEFENCE6 DONE or
DEFENCE6 FAILED: <bar>.
