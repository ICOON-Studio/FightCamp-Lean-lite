# RULEIDEAS1 - result: ONE SURVIVOR (S616, 11 Dec; the queue finished in the main session, owner: "do it here")

**For the owner: of your four rule ideas, one passes - the Boxer's One-Two that brings Jab and Cross back to hand, at 3 breath.
Kept counters, the corner at the bell and Seen it fail after their re-size rounds (what failed is below).**

| key | rounds | verdict | why (4,800 bouts a pairing set; docs/ruleideas1/tables.md) |
|---|---|---|---|
| A kept counters | A, A1, A2 | FAIL | A2: Pressure Wave fires 0.28 a bout (bar 0.3), Boxer v Kickboxer 60.8 (gate 60), BJJ beats all three |
| B pair returns | B, B1, B2 | ONE-TWO ONLY | B2 (One-Two 3 breath, the other three off): gates 9/9, finishes 58.6 (control 60.2), every fighter 45-55, nobody beats all three, swing +3.5, played again 73.8%. The Kickboxer's, Wrestler's and BJJ man's pair cards move nothing (-0.6..+0.3) at any price |
| C the corner | C, C1, C2 | FAIL | its own bars pass (taken 5 / 30 / 65%), but BJJ beats all three in every round (52.5-52.9) |
| D Seen it | D, D1 | FAIL | no thinking premium (-0.6): a landed card is repeated in the same round 1% of the time, so there is nothing to show |
Survivors together: only one survivor, so step 3 is the survivor alone. Critics: on B2 (ops/research/TASK_RULEIDEAS1_CRITICS.md).

## Critics on the survivor (Antigravity, two fresh critics; B read the code)
| critic | DEPTH | BALANCE | report |
|---|---|---|---|
| A | 4 | 7 | ops/research/RULEIDEAS1_CRITIC_A.md |
| B (code) | 3 | 6 | ops/research/RULEIDEAS1_CRITIC_B.md |
Both: balanced (9/9 gates) but no depth - One-Two is played in 13.2% of bouts and returns a card 0.10 times a bout; LOOKAHEAD v
GREEDY flat (79.2 -> 79.5), the Read premium slips (10.9 -> 10.4). Below the owner's bar (DEPTH 7): it goes to him as
"cut it or keep it" (CLAUDE.md), never removed silently. VERDICT: NOT READY - his call.

RULEIDEAS1 DONE

## Earlier notes (the worker, before S616 took over)

## BLOCKED
At 08:31 on 11 Dec the resumed worker could not restart its two node lanes and the RAM guard. Claude Code had stopped them at
about 08:00 because the PC was critically low on memory, and its rule is not to restart a background job it stopped for memory
until the user asks. The main session's message (S615: free RAM of 3 GB or more instead of RAM under 80%) does not count as
the owner's approval, so the restart was refused. Needed: the owner's OK, typed in this worker's console, to restart the lanes.

### BLOCKED again - 11 Dec, 10:35
The owner OK'd a restart at 08:37. At about 09:10 Claude Code stopped both lanes and the guard again for low memory, and its rule
needs the owner's word again for each restart. Done since 08:37: prem_ri_OFF and prem_ri_C (2,400 each), prem2_ri_C (3,200).
Cut off: pairs_ri_A0 at 4,794 of 4,800 rows and pairs_ri_D at 2,324 of 4,800. Both lines are back at the top of q1 / q2 with
--resume. Lasting fix (the owner's call): start this console with CLAUDE_CODE_DISABLE_BG_SHELL_PRESSURE_REAP=1 in its
environment; guard3.sh still pauses the runs under 3 GB of free RAM (his "keep the 3 gb rule").

### BLOCKED again - 11 Dec, 14:53
The owner OK'd a restart at 10:35. At about 14:52 Claude Code stopped both lanes and the guard again for low memory, and needs the owner
again. Done by then: every first-round arm (OFF, A0, A, B, C, D: pairs, premiums, swings; grid / policies / top for OFF, A, B, C, D) and
re-size round 1 for A (ri_A1) and C (ri_C1, pairs + premium), plus B1's four swings. Cut off: pairs_ri_B1 (about 1,000 of 4,800 bouts) and
prem2_ri_C1; both lines are back at the top of q1 / q3 with --resume. Still queued: prem_ri_B1, all of D1 (Seen it kept the whole bout).
First reads (RESULT lines in the tables): A1 passes its own bars except Rib Tax (0.23 a bout) but Boxer v Kickboxer is 62.5 (gate 60);
B1's One-Two passes (+3.5) and the other three pair cards still move nothing; C passes its own bars but the BJJ man beats all three
by a hair (52 / 52 / 55); D's first round adds no premium (-1.1) because a landed card is repeated in the same round only 1% of the time.

## Where it stands
- Complete rows (E:/FightCamp/wt_tmp/RULEIDEAS1/rows): pairs_ri_OFF (4,800 bouts, the control) and pairs_ri_C (4,800, the corner).
- Partial: prem_ri_OFF and prem_ri_C (about 500 of 2,400 each); their queue lines carry --resume, so they keep these rows.
- Queue left: q1.txt and q2.txt in E:/FightCamp/wt_tmp/RULEIDEAS1 (kept counters, pair returns, Seen it, the corner's
  always-X bots and best-pick study). Still to add to the queue: policies / grid / top for A, B, C and D. After that come the
  four keys together, the two critics and docs/ruleideas1/bars.png.
- Ready but not committed: lane.sh now waits for 3 GB of free RAM (the S615 rule); guard3.sh in wt_tmp pauses this worker's run_ri
  processes under 3 GB free or on RED, and resumes them at 4 GB free.
- Restart, from E:/FightCamp/wt/ruleideas1:
  sh proto/mmaduel/engine/ruleideas1/lane.sh E:/FightCamp/wt_tmp/RULEIDEAS1/q1.txt >> E:/FightCamp/wt_tmp/RULEIDEAS1/lane1.log 2>&1
  sh proto/mmaduel/engine/ruleideas1/lane.sh E:/FightCamp/wt_tmp/RULEIDEAS1/q2.txt >> E:/FightCamp/wt_tmp/RULEIDEAS1/lane2.log 2>&1
  sh E:/FightCamp/wt_tmp/RULEIDEAS1/guard3.sh E:/FightCamp/wt_tmp/RULEIDEAS1/guard3.stop

No measurement result yet, so there are no RESULT: lines.
