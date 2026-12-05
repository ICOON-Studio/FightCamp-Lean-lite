# KICKBAL1 critic brief - Puncher's chance, the kickboxing deck's balance set (S600)

Two FRESH critics, fresh chats, one CODE-CHECKED (it reads the rules and may run the probe). NOT RUN by the KICKBAL1 worker:
no critic seat was open to it without spending the owner's API credit (ops/Tools/sdk_run.py), and money is his call. The
next session launches them (Opus console workers, `ops\Tools\claude_cm.ps1`) once the set is ported, or on this branch as is.

Open first: ops/research/CRITIC_PACK.md and ops/research/CRITIC_ACCESS.md (the whole game). Then ops/research/KICKREVIEW_S600.md
(the owner's review of the deck: what he found playing it) and the rules: proto/twohands/core/fight4_rules.mjs (deck 'kickboxing',
the TUNE kick keys, the kick cards in CARDS). The set under review is docs/kickbal1/scratch.patch on top of those rules (make it
with `sh proto/twohands/tools/kickbal1/kickbal1_setup.sh`); its switches are named in docs/KICKBAL1_RESULT.md "The best set".
Do NOT read the result page's tables before you have scored from the rules and your own run - read them after, to check.

The code-checked critic may run `KICKBAL1_CORE=E:/FightCamp/wt_tmp/kickbal1/core node proto/twohands/tools/kickbal1/kickbal1_probe.mjs
n=10 seed=7 rows=<row> tune=<the set>` (rows: base, teepAll, bodykAll, lowkAll, headkAll, lowHead, pressAll, ans_read ...;
2 node processes at most, the PC watchdog first; ~7 s a bout) and should try to FIND a fixed plan that wins over 60%.

## Score (bar 7; BALANCE and DEPTH only - NO fun score: nothing here has been played)
1. BALANCE - with the set: does any one habit (a kick spammed, the press always, one answer always) beat the house bot? Do the
   three styles stay level? Does the leg bar end bouts sometimes (not never, not often)? 0-10.
2. DEPTH - are there real choices between the five kicks and the punches at Mid and Long; is the Teep still a tool with a job
   (the push, the points at Long) and not a default; does the Jab have a reason outside Close; does the corner's shin card compete
   with Rub the ribs; does the press now cost something; is the Head Kick worth its 3 stamina; does the repeated-kick read
   ("the same kick as his last lead is read +15") give the defender something to read? 0-10.
For each: what is missing, what is useless, what each changes for the player.
End with THE LIST TO 10/10 (most important first, buildable) and draw your 10/10 as a 1920x1080 HTML page rendered with
tools/render_mockup.py. Write your review to docs/kickbal1/critic_a_review.md (first critic) or critic_b_review.md (second).
