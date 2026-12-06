# LOCK2 critic A - score the card fight's new LEAD rules on BALANCE and DEPTH (S603). You are a FRESH critic.

Work ONLY in E:/FightCamp/wt/lock2 (branch lock2). Read-only except your own two output files below. Nothing opens on the monitors:
open pictures with the file tool only. No Godot. Node runs at most ONE process at a time and only small (n=5 or less): another
probe shares this PC.

## Read first (the whole game, facts only)
1. ops/research/CRITIC_PACK.md (the game) and ops/research/CRITIC_ACCESS.md.
2. The card fight's rules: proto/twohands/core/fight4_rules.mjs (finish() decides who leads next; TUNE at the top).
3. docs/LOCK2_RESULT.md: what changed in the lead rules and every measurement (bots, both levels, the fixed-plan search).

## What changed (in short)
Who leads the next exchange: the leader now keeps the lead only when more of his punches landed than were stopped (leadMore 2);
he loses it when the heaviest punch of his combination was stopped even if a light one landed (heavyStop); his own crit no longer
keeps it by itself - a knockdown still does (critKeep 0); nobody leads more than 3 exchanges in a row without a knockdown (leadCap 3,
leadCapK 1). A rolled punch reads ROLLED in the log. The Block / Slip cards say when you are tired.

## Your job
Score the card fight AS IT NOW IS, on two axes only - NO fun / play score (owner S596: fun is rated only after it is played):
- BALANCE x/10: is any style, fixed plan or loop dominant; are the numbers fair across Silk / Iron / Ghost; do the bars hold.
- DEPTH x/10: does the answerer now have real choices that change who leads; does reading the leader pay; are there decisions
  with several real answers, each with its odds.
- CODE CHECK (you are the code-checked critic): read finish() in proto/twohands/core/fight4_rules.mjs and scripts/rules/fight4/F4Finish.gd
  and say whether each rule does what LOCK2_RESULT.md says, in both homes (same order of the rules, same edge cases). Name any case
  where the two differ or the doc is wrong. You may run `node proto/twohands/core/fight4_check.mjs` once.
Then say which options the fight is still missing, which are useless, and what each changes.

## The 10/10 list (owner S405 - required)
End with the concrete list of changes that would take EACH axis to 10/10: most important first, specific enough to build (a rule,
a number, a card), not adjectives.

## Draw your 10/10 (owner S411 - required)
Write ONE 1920x1080 HTML page (inline CSS, no external files) showing the answer card / lead moment as it would look at 10/10, at
docs/lock2/critic_A_10.html, and render it: `python tools/render_mockup.py docs/lock2/critic_A_10.html` (writes the .png beside it).

## Output
Write docs/lock2/critic_A.md: first line `BALANCE <n>/10  DEPTH <n>/10`, then your reasons (with the numbers from the result doc
or the code you read), the missing / useless options, the 10/10 lists, and the picture's path. Do not commit, do not edit any other file.
