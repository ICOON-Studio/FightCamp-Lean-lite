# DEFENCE4 - defence by body part, probe round 4: the shell break + the bots see the price (S597)

Kind: probe on a scratch copy of the rules (no rule change in the live game). Model: claude-opus-5-5. Discipline: boxing (kick deck second).
Why: round 3 (DEFENCE3, 237bec111) scored DEPTH 6 / BALANCE 7 (critic A, bb58775f5) and DEPTH 6 / BALANCE 6 (critic B, code-checked,
1cb827eaa) - under the bar of 7 (owner S596: "maket it 7 then and we revise"). Both critics name the same fault: a hedge that does not
read still wins. Critic B's coverMulti (COVER any combination, block the shown zone on a single punch) wins 56.7 (52.3-61.1) against the
reading bot on SETc15 and is stopped in 12 of 480 bouts. The generalship price never reaches the bots (gen and D2 have identical bouts).
A lower score = another round, never the board (CLAUDE.md, EVERY NEW MECHANIC).

## Read first
ops/research/defence3/DEFENCE3_MAP.md, docs/DEFENCE3_RESULT.md, ops/research/defence3/CRITIC_A.md and CRITIC_B.md (their 10/10 lists),
ops/research/defence3/scratch.patch + def3_probe.mjs + def3_agg.mjs + runner.sh (the harness to reuse), ops/research/WORKER_S566.md.

## Do (most important first, from both critics' lists)
1. Fresh scratch copy of proto/twohands/core from TODAY's main (FIGHT4FIX1 tiredDef 5 is ON now - round 3's numbers predate it); re-apply
   scratch.patch (SETc15) on it.
2. THE SHELL BREAK: the third COVER in a round breaks the guard - that exchange's last punch meets no defence and crits at +10. Show the
   count on the COVER button ("2 of 3"). Try 3 and 2 a round.
3. THE BOTS SEE THE PRICE: value() in the look-ahead bot counts the leader's generalship gain and the shell count when it covers, so the
   AI the player meets covers less when it is costly.
4. Fix the slot count after a feint (critic B #6): the leak counts THROWN punches, so COVER v a fake + 2 punches is 67 / 57.
5. CATCH badge says the full reward ("counter, ends his combination").
6. Rows, every one on the candidate set itself (no row borrowed from another set), 4 seeds, 480 bouts a habit row, 1,500+ a base row,
   every bar with its 95% range and the stopped-him / was-stopped split: styles, worst pairing, always-HIGH, always-LOW, always-COVER,
   coverMulti, block-the-shown-zone, guess (over the WHOLE answer menu), feint / never-feint, and critic A/B's isolating row (a level-2
   DEFENDER with a level-1 LEADER v the reverse).
7. Bars: always-COVER and coverMulti 45-52 (whole range inside); styles 45-55; worst pairing under 58; block-the-shown-zone 35-45; the
   reading defender 55+ and above coverMulti; thinking premium measured against the BEST no-read habit, not a random guesser.
8. Kick deck second, only if boxing passes: kick off rhythm never bites COVER (match boxing) or cut it; CHECK used 10%+ by the bots or not offered.
9. Write docs/DEFENCE4_RESULT.md (plain words, the table, what passed and what failed) and update DEFENCE3_MAP.md -> defence4/DEFENCE4_MAP.md
   with the menu table. Then write two fresh critic briefs (ops/research/defence4/CRITIC_BRIEF_A.md, _B.md, B code-checked), copying the
   shape of the round-3 briefs. Do not run the critics yourself: print their launch lines.

## Feedback loops
The shell break feeds the bot's value(): a costlier COVER -> fewer covers -> more zone blocks -> more feints bite -> the feinter's
generalship rises -> the bot values COVER again. Cap: the shell count resets each round; generalship is capped as today (genClose 1).
One-rep trial: 1 seed x 20 bouts of the base row first, check COVER share and blocks per bout move the way the change says, then the full probe.

## OWNED FILES
ops/research/defence4/, docs/DEFENCE4_RESULT.md. Scratch copies ONLY outside the repo (E:/FightCamp/wt_tmp/DEFENCE4). No live rule file
is edited. Own worktree E:/FightCamp/wt/defence4 off main. Commit by pathspec (git commit -- <files>).

## Test command
node <scratch>/def4_probe.mjs ... (long probes write to a file and are waited on by their done line; split sweeps with only=).
Before heavy runs: powershell -NoProfile -ExecutionPolicy Bypass -File ops\Tools\pc_watchdog.ps1 -Once (RED = wait 5 min). At most 4
node probes at once.

## Prior research
DEFENCE1-3 (ops/research/defence*/), FIGHT_SCOPE_S586 (reactions and odds), the thinking premium tool (core3_skill.mjs, S585),
DEPTH_SCOPE_S534 (probe first, then two critics).

## What would a human do?
A designer whose hedge still wins makes the hedge cost something the hedger feels at once (a broken guard, a shot through), then checks
that the AI opponent respects that cost too.

## Prefab check
The round-3 harness (def3_probe.mjs, def3_agg.mjs, runner.sh) - reuse it, do not rewrite it.

## Acceptance
docs/DEFENCE4_RESULT.md with every bar from item 7 and its 95% range; two critic briefs ready; pushed; print DEFENCE4 DONE.
