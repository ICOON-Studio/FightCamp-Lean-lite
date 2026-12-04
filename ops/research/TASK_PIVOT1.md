# PIVOT1 - "Pivot / Angle off": a footwork answer that takes the angle (design + probe + critics, then his OK) (owner S597)

Kind: mechanic design + greybox probe (rules copy) + critics; the build waits for his board answer. Model: claude-opus-5-5.
Discipline: boxing (fight4); the kickboxing deck inherits it if the probe holds there too.
Why: owner S597 asked "do we have move for pivoting and angling off ?". Today: the card fight has only "circle out" (a step
allowed ON THE ROPES: he gets the ropes behind him, fight4_rules.mjs:187, G.turned counts it); no answer takes an angle in open
ring; the ring is a line of ranges, so angles do not exist. The gym's MoveTree has `pivot_out` (footwork row 2, needs step_back
30) that never reaches the fight. Told a design (play it after his punch misses or at Close; he must turn to find you, his next
punch slower / weaker, yours better), he said "Yes, design it".
Read first: ops/research/WORKER_S566.md, this brief, proto/twohands/core/fight4_rules.mjs (answers ~l.200-230: block / slip /
roll / step back / trade / clinch; steps ~l.169-193; the habit read), fight4_bots.mjs + fight4_think.mjs (the look-ahead bot),
fight4_habits.mjs, ops/research/DEPTH_SCOPE_S534.md, the CRITIC_PACK. Run `python ops/Tools/prior_research.py pivot angle
footwork circle` and say which study's verdict you follow (FEINT, CORNER3, PLANWATCH METHOD lines in NEXT_SESSION_PROMPT.md:
"a special move is worth what the answers to it are"; "the size of a bonus is a lever before the choice of it").

## The design (Claude, designer - the probe may change the numbers, not the shape without saying why)
PIVOT - an ANSWER card (the defence hand), 1 stamina; also a lead-side step after your own combination at Close.
1. Against his lead: you turn off the line on your lead foot. His punches that travel STRAIGHT (jab, cross, straight body
   shots) after the first go where you were: each later straight in that combination -X hit (probe X 20-40). His FIRST punch
   resolves as normal against no defence (the pivot is a step, not a guard: it costs you the first punch's cover).
2. HOOKS FOLLOW YOU (the real answer to a pivot, and the reason it is a read, not a free pick): a hook (lead / rear / body hook,
   the check hook) thrown into a pivot gets +Y hit and +Z crit (probe Y 10-20, Z 5-10) - "he turned into it".
3. THE ANGLE: if no hook landed on you in that exchange, you TAKE THE ANGLE: G.angle = you. While you hold it: the lead is
   yours next exchange, your first punch +A hit (probe A 10-20), and he cannot step in that exchange (he must turn first; a
   step back or circle is still his). The angle ends after your next exchange or when he pivots back.
4. Off the ropes: a pivot on the ropes also takes him there (as circle out does today) - one card for both; circle out stays
   as the lead-side step.
5. Limits: a second pivot in a row costs 2 stamina; the bot's habit read sees a repeat pivoter (his hooks wait for it).
6. What the player sees (the S586 rule: RPG numbers on every option): the pivot card shows "his straights -30% / his hooks +15%"
   and the angle's reward; the holo shows the angle as his figure turned, never text near the men (S562).
7. Unlock (PROGRESS2 links): a boxer has the Pivot card once MoveTree pivot_out is Usable (30); the test club has it. For the
   probe: everyone has it.

## Do
1. A COPY of the rules (proto/twohands/tools/pivot1/fight4_rules_pivot.mjs + bots) with a switch TUNE.pivot (0 = today, 0-diff
   proven on 50 seeded bouts). Never edit the live rules file in this task (KICKFIGHT1 / NARRATE7 work on it).
2. One-rep trial: one printed bout, every pivot and its outcome, before the full probe.
3. Probe, 4 seeds x 240 bouts, look-ahead bots, with intervals (bars):
   P1 the pivot is used in 8-25% of answers; no answer over 40%.
   P2 a pivot-heavy bot (pivots whenever legal) v the field wins 40-55% (a solved pick fails it); the look-ahead bot's win v the
      field with the pivot on stays within +-4 of without (it adds choice, not power).
   P3 hooks rise against a pivoter (hook share +5 points or more v that man): the read is real.
   P4 the angle changes the next exchange: after a taken angle the angle man lands his first punch +8 points or more vs his
      average; the angle is taken in 30-70% of pivots.
   P5 the thinking premium (core3_skill-style: a player who pivots on straights and not on hooks v one who pivots blind): +6
      points or more - the card rewards reading, not guessing (S585).
   Tune X / Y / Z / A inside the ranges (two rounds at most); report what failed.
4. Two fresh critics (one checks the code of the copy): DEPTH and BALANCE only (no fun score: not built, owner S596), bar 7,
   each with THE LIST TO 10/10 and its 10/10 drawn (tools/render_mockup.py). Below 7 = one more round, then the numbers to the
   main session.
5. At 7+: a one-page design map ops/research/PIVOT_MAP_S597.md (the rule, the numbers, the probe table, the menu table: the hand,
   the holo angle, the gym's move tree, the narrator's cause record line) and post
   `python ops/Tools/agent_comms.py ask "Pivot / Angle off: build it?" --options "Build it|Needs changes" --attach ops/research/PIVOT_MAP_S597.md`.
   STOP there; the build (both homes, the card art from our rig's pivot pose, the clip later in Cascadeur) is its own brief.

## OWNED FILES
proto/twohands/tools/pivot1/ (new), ops/research/PIVOT_MAP_S597.md, docs/PIVOT1_RESULT.md, docs/pivot1/, ops/previews/s597_pivot1/.
No live game file. Node only (no Godot). Own clean worktree off main. Commit by pathspec. Long probes write to a file (memory
feedback_long_probe_output_to_file_s533). If ArcheAge runs and RAM passes 85%, pause.

## Prior research
FEINT1-2 (a read that opens a punch), CORNER3 (bonus size before choice), KICKSPEC1 (worth = its answers), the S559 boxer
footwork, MOVETREE1 (pivot_out), circle out (fight4_rules.mjs:187).

## What would a human do?
A boxing coach: "turn him - pivot off his jab and he has to find you; but if he throws the hook, you turned into it." The
designer makes both halves of that true in numbers and checks the bots cannot farm either.

## Prefab check
Our rules engine and bots.

## Feedback loops
1. Pivot -> angle -> the lead -> his straights blunted -> more pivots: capped by hooks following (P3), the second pivot costing
   2, and the angle lasting one exchange. Trial: print the angle chain in the one-rep bout.
2. Pivot habit -> the bot reads it -> hooks -> fewer pivots: a balancing loop; P1/P3 watch it.
3. The angle bonus -> first punch lands -> damage -> earlier stoppages: watch stoppage rate (within +-3 points of today).

## Acceptance
P1-P5 met (or the failures named), two critics 7+ on DEPTH and BALANCE, the map on his board.
