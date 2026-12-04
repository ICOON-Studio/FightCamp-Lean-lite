# DEFENCE5 - defence by body part, probe round 5: is the read worth anything? the ceiling first, then the read panel and COVER wear (S599)

Kind: probe (JS scratch copy only; no game file edited).
Model: claude-opus-5-5.
Discipline: boxing (the card fight, Fight4 answers HIGH / LOW / COVER).
Why: DEFENCE4 (docs/DEFENCE4_RESULT.md) made candidate F2: COVER costs 2 stamina, the bots see the ring generalship (genV 1); styles
50.4 / 48.8 / 50.8, always-COVER 46.5, coverMulti 50.4. Critic A (ops/research/defence4/CRITIC_A.md, S599): DEPTH 6, BALANCE 7 -
depth under the bar of 7, so another round. His reasons: the hedge (coverMulti) wins the same as the reading defender (50.4 v 51.5)
with no thinking and is stopped in 7.8% of its losses against ~30% for the readers - win % was priced, the knockout risk was not;
and the read panel, his biggest depth item, is in its third round unbuilt.
Owner (S585): "it is too much based on luck guessing"; (S586) "i want to see critical damage ,crit chance" - numbers on every option.

## Decided by Claude (the critic's list to 10, in this order; say so in the result)
1. CEILING ROW FIRST (his DEPTH 1): an ORACLE defender (sees the hidden cards; otherwise the level-1 answer) v coverMulti and v the
   level-1 bot, 4 seeds x 480. It says whether the rules or the bot is the bottleneck. If the oracle is under 60 v coverMulti, the
   rules do not pay a right read: do item 2 before anything else. Report the oracle beside every reader row from now on.
2. A RIGHT READ OF A HIDDEN CARD PAYS (only if the ceiling is low): HIGH / LOW that blocks a hidden card's zone opens CATCH with a
   medium counter (counterMinW 2) and takes the lead; on a SHOWN card CATCH stays light. Target: oracle 70+.
3. THE READ PANEL AS THE BOT'S EYES: his feint rate by slot, his head : body after each opener, his heavy-last-card rate, this fight
   only (already in G.hab). Reader bot = the level-1 bot whose hidden-card guess is the panel's numbers. Bar: reader 58+ v coverMulti,
   outside the noise. (The panel on the screen is a later build task; here it is the data and the bot.)
4. COVER WEAR: a heavy punch (weight 3) stopped by COVER costs the coverer 1 stamina, once an exchange, never below 1. It feeds
   tiredDef 5 (ON since FIGHT4FIX1). Bar: coverMulti stopped in 15%+ of its losses; both COVER rows stay 45-52.
5. NEW BAR ON EVERY HABIT ROW: "stopped in % of losses", target 15-35.
OUT this round: COVER readable by the leader (his item 4), the always-feint arm, body v head, the kick deck. Name them as next.

## Probe
Scratch copy at main in E:/FightCamp/wt_tmp/defence5, starting from ops/research/defence4/scratch.patch (F2). def4_probe.mjs and
def4_agg.mjs copied to ops/research/defence5/ (def5_*). Population as DEFENCE4 (the pool men, three styles in both corners, never two
identical fighters; say it in the output). Output to FILES (redirect in the shell, wait on the done line); node at 2 processes at
most (the owner may be playing a game on this PC); stop on a watchdog RED and say so.
Control arm: F2 with every new switch 0 must reproduce DEFENCE4's rows (coverMulti 50.4, always-COVER 46.5, within the noise).
Bars: oracle v coverMulti 70+; reader v coverMulti 58+; styles 45-55 by range at 1,500+ bouts; both COVER rows 45-52; every habit
row stopped in 15-35% of its losses; no fixed answer habit over 52. Three tuning rounds at most.

## Feedback loops
- COVER wear -> tired -> tiredDef -5 on block / slip -> more punches land -> more tired: capped (once an exchange, heavy only, floor 1,
  tiredDef is flat). Stop if early endings rise more than 5 points over F2.
- A read that takes the lead -> the reader leads more -> the other man is the one reading: self-limiting (the lead changes hands);
  watch lead share 40-60 for every style.
- The bots given the panel read each other's habits -> habits flatten -> nothing left to read: report each style's habit spread
  (head : body, feint by slot) before and after; if every spread falls under 10 points the panel has eaten its own food - say so.
One-rep trial first: one printed bout per new switch, every COVER, wear tick and CATCH printed. Read it before the sweep.

## OWNED FILES
ops/research/defence5/ (new), docs/DEFENCE5_RESULT.md, E:/FightCamp/wt_tmp/defence5. Nothing in proto/twohands/core, scripts/ or
tests/. Commit by pathspec from the main checkout (git commit -- <files>), push. Nothing opens on the monitors.

## Test command
node ops/research/defence5/def5_probe.mjs mode=trial

## Contract
- OWNS: docs/DEFENCE5_RESULT.md
- RED_TEST: tests/fight4_rules_match_test.gd
- REGRESSION: tests/fight4_rules_match_test.gd
- VISUAL: none
(A probe round: no game file is edited, so the match test only has to stay as it is; the probe folder is ops/research/defence5/.)

## Prior research
python ops/Tools/prior_research.py defence cover shell read (run it; name what it adds). Followed: ops/research/defence4/CRITIC_A.md
(the verdict this round builds), docs/DEFENCE4_RESULT.md, ops/research/defence3/CRITIC_A.md + CRITIC_B.md, FIGHT4FIX1 (tiredDef 5),
memory: thinking not guessing (S585), reactions and odds (S586), probe populations (S533), long probes write to a file (S533).

## What would a human do?
A trainer does not ask "does covering up win rounds"; he asks "what happens to the man who covers up all night" - his arms go, then
his legs. And a good defender wins by knowing what is coming, so first check that knowing it is worth anything.

## Prefab check
DEFENCE4's probe, aggregator, runner and scratch patch; G.hab (the habit counts); the look-ahead bot; tiredDef.

## Acceptance
The ceiling row reported; the control arm reproduced; the bars or DEFENCE5 FAILED: <bar> with the table; two critic briefs
(ops/research/defence5/CRITIC_BRIEF_A.md plain, _B.md code-checked; DEPTH + BALANCE, bar 7, no fun score, the list to 10/10, drawn;
open with CRITIC_PACK.md and CRITIC_ACCESS.md; not run). `RESULT:` lines for each run. Print DEFENCE5 DONE or DEFENCE5 FAILED: <bar>.
