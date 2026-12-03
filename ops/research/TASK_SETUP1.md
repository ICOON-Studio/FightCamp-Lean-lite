# SETUP1 - one mechanism for SETTING UP moves, the same in boxing, kicks, clinch and ground: study, design, probe, critics (S596)

Kind: design + probe (node rules in a SCRATCH COPY, bots, numbers; no page, no Godot). Model: claude-opus-5-5.
Discipline: boxing first (fight4), the same rule written for MMA (fight4m) on paper. Read first: ops/research/WORKER_S566.md,
this brief, ops/research/SETUP1_BRIEF.md (the question as sent to the chat seats - their answers land as
ops/research/SETUP1_BRIEF_KALLI.md / _JOHN.md / _DOLA.md; read any that exist, do not wait for them), ops/research/CRITIC_PACK.md,
proto/twohands/core/fight4_rules.mjs + fight4_bots.mjs + fight4_think.mjs + fight4_deep.mjs + fight4_habits.mjs + fight4_check.mjs,
fight4m_rules.mjs + fight4m_data.mjs (READ ONLY: FIGHT4MMA4 edits them now), docs/FEINTANY1_RESULT.md (how a rule is probed:
styles on 4+ seeds, both bots, fixed lines, habits), ops/research/MECHMINE1_CLAUDE.md, ops/research/TASK_GRAPPLEMAP2.md.

## Why (the owner, 3 Dec)
"maybe find a good mechanism for setting up moves , it is usefull for all disciplines".

## Do
1. STUDY (ops/research/SETUP1_STUDY.md, our own words): (a) what in our rules already sets up a move (combo order, THEN
   lines, feint, counter window, hurt, habits, steps, clinch, takedown threat) with numbers and whether the player SEES it;
   (b) real fighting - how boxers, kickboxers, wrestlers, BJJ players set moves up (web search, coaching sources): draw a
   reaction, condition then switch, body to head, low kick to high kick, strike to takedown and back, off-balance in the
   clinch, attack pairs; the 4-6 patterns common to all; (c) games - fighting-game conditioning and mix-ups, card fighting
   games, deckbuilder statuses, shown intents, Gloomhaven-style elements made by one card and spent by another, combo
   counters; what goes wrong in each.
2. THREE DESIGNS, each complete (rules, TUNE keys with numbers, what the screen shows as icon + number, the defender's
   answers, clicks added - at most one, feedback loops with caps, boxing AND kick / clinch / ground examples): (A) a visible
   MARK a setup leaves on the opponent that a later move cashes; (B) CONDITIONING - what a man has shown and how the other
   answered is tracked and shown, the switch pays; (C) THREAT PAIRS - every move has a partner that attacks the opposite
   answer; playing one raises its partner while the threat is live. Score each yourself on depth, all-disciplines,
   readability, balance risk, build cost; pick one, graft the best of the others.
3. PROBE the pick on boxing in a SCRATCH COPY: copy proto/twohands/core/ to E:\FightCamp\wt_tmp\SETUP1\core\ and build it there
   behind a TUNE switch OFF by default (never edit the repo's own rule files: GUARD2 / FIGHT4MMA4 own them). Teach both bots
   to use AND defend it. One-rep trial first. Then OFF v ON on 4+ seeds, both bots: every style 45-55; setups placed and
   cashed per bout; the payoff's share of damage; no single setup->payoff line over 35% of setups; a fixed "always set up"
   line under 55% against the bot; exchanges per bout (no stall); the thinking premium (fight4_deep / fight4_think) not lower
   than OFF. A failed bar: tune once (say what and why), re-measure.
4. TWO FRESH CRITICS (CRITIC_PACK first; BALANCE and DEPTH only, no fun score - unbuilt; bar 7): run them as subagents if
   your session has the Agent tool, else `python ops/Tools/seat_queue.py add --seat dola --brief <ABSOLUTE path of a short
   critic brief>` and record that they are pending. Each ends with what takes it to 10/10.
5. The MMA version on paper (no code): the same rule for kicks, the clinch and the ground (one table: setup move, mark /
   threat, payoff, the defender's clear), and how it fits GRAPPLEMAP2's position map.

## Feedback loops
A setup feeds a payoff; a payoff that also sets up feeds itself - cap: a mark / threat lasts at most N exchanges, one live
at a time per man, cashing it clears it, the defender can clear it at a stamina cost. One-rep trial before the sweep.

## Not allowed
No edit to proto/twohands/core/*.mjs or scripts/rules (scratch copy only), no page, no Godot, no questions. Long runs write to
files (redirect, wait on the done line). Nothing on his monitors.

## Contract
- OWNS: ops/research/SETUP1_STUDY.md, ops/research/setup1/ (designs, critic briefs), E:\FightCamp\wt_tmp\SETUP1\,
  docs/SETUP1_RESULT.md
- REGRESSION: none (scratch copy); the repo's `node proto/twohands/core/fight4_check.mjs` must still say bad=0 (you touched nothing)

## Prior research
FEINTANY1, PLANWATCH3, KICKSPEC1_S595.md ("a special move is worth what the answers to it are"), MECHMINE1_CLAUDE.md,
memory: thinking not guessing (S585), reactions and odds (S586), cards combine (S584).

## What would a human do?
A coach teaches setups as "show him this, he does that, then hit what opens"; a designer makes that visible and costly to
ignore, and checks no one setup wins every time.

## Prefab check
None (a rule).

## End
docs/SETUP1_RESULT.md (the study in short, the three designs scored, the pick, the probe table, critic scores or pending, the
MMA table). Last line `SETUP1 DONE`. Commit by pathspec, push, stop.
