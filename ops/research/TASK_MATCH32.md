# MATCH32 - bust at the line, round 2: decided punch by punch (GO ON / STAND) (S597)

Kind: probe on a rules copy (the live game untouched) + the test page. Model: claude-opus-5-5. Discipline: boxing.
Why: MATCH31 (06530ae7a, ad2988fe3; docs/MATCH31_RESULT.md) tested the owner's card-game idea ("something like the other fun card like
Agonia or 31"; "Yes, test both"). Two fresh critics: none stays (bar 7, depth / balance) - match 4/7 and 4/6, bust 6/7 and 5/6, both
6/5 and 5/4 (docs/match31/critic_a_review.md, critic_b_review.md). BOTH name the same fix: B is one blind bet today, not 31 - the
leader must decide after EACH punch. Agonia match (A) is dropped from this round (both critics: it rarely binds, a filter not a decision).
The owner's board question Q-S294-385 stays open; this round gives him a version that can pass.

## Read first
ops/research/MATCH31_MAP_S597.md, docs/MATCH31_RESULT.md, both critic reviews (their 10/10 lists ARE the spec, most important first),
proto/twohands/tools/match31/ (the rules copy and bots - reuse, do not rewrite), ops/research/CRITIC_PACK.md (card fight section),
ops/research/WORKER_S566.md.

## Do
1. GO ON / STAND: after each punch resolves the leader sees landed / stopped and the new load, then GO ON (the next planned card, or swap
   it for another legal card) or STAND (end the combination: keep the lead if one landed, cash the load). Remove the "plan over the line
   is illegal" check; a bust comes from a choice.
2. Standing near the line pays (the "31"): a band two under the line or closer - stand there = keep the lead + a carry onto the next
   opener (try +12% damage, or +1 stamina per 5 load). Below the band, no carry.
3. The bonus comes from the PLANNED load, never the strain (critic B #3: a miss must never raise the next punch's damage).
4. One price for a bust (critic A #4): the lead + a counter window to him, OR the free counter without the lead - pick by the probe.
5. Bust odds on every go-on card, the same number the bot uses ("Blocked: 27 = BUST - 42%").
6. Fix the instruments first (critic B #4, #5): the depth meter keys a choice by opener + length + stop points, value standard error under
   0.5 printed beside "real choices"; a CONTROL ARM = today + a flat +15% leader damage (and today + A's trade filter), and the premium
   is reported as the gain over that control. The bots guess the fake's named zone and do not count the fake's load.
7. Rows (4 seeds, 480 bouts a habit row, 95% ranges): styles (every pairing 44-56), worst pairing, early endings, knockdowns within 10%
   of today, busts 8-15%, the longest-chain bot 35-45%, "always stop at N" bots for every N (none over 50%), always-GO-ON, stands at
   slot 1 / 2 / 3 each 15%+, value gap GO ON v STAND under 2 points in 40%+ of windows, thinking premium over the control +8.
8. Test page: proto/twohands/fight4_match.html?v=B2 with the GO ON / STAND cards (numbers first, no glow, nothing near the fighters),
   stills at 1080. Version line + changelog in version.js (no apostrophes; node --check).
9. docs/MATCH32_RESULT.md (plain words, the table, what passed / failed), the map updated (ops/research/MATCH32_MAP_S597.md with the menu
   table), two fresh critic briefs (docs/match32/critic_a_brief.md, critic_b_brief.md, B code-checked) copying MATCH31's. Do not run them.

## Feedback loops
GO ON raises the load -> a bigger carry onto the next opener -> the next lead starts stronger -> more leads kept -> more combinations to
push. Cap: the carry applies to ONE opener and only from the band; the load resets each combination; a bust hands the lead over.
One-rep trial: 1 seed x 20 bouts, check stands and busts move as the change says, then the full probe.

## OWNED FILES
proto/twohands/tools/match31/ (rules copy + bots), proto/twohands/tools/match32/ (new), proto/twohands/fight4_match.html,
proto/twohands/version.js (one line), docs/match32/, docs/MATCH32_RESULT.md, ops/research/MATCH32_MAP_S597.md. No live rule file.
Own worktree E:/FightCamp/wt/match32 off main. Commit by pathspec (git commit -- <files>).

## Test command
The match31 probe harness (node), long probes to a file, waited on by their done line; at most 4 node probes at once; the watchdog
(ops\Tools\pc_watchdog.ps1 -Once) before each batch, RED = wait 5 min.

## Prior research
MATCH31 (both critics), the thinking premium (core3_skill.mjs, S585), FIGHT_SCOPE_S586 (reactions and odds on every option),
DEPTH_SCOPE_S534 (probe first, two critics).

## What would a human do?
A designer copying blackjack / 31 lets the player stop after every card with the odds in front of him, and pays the brave stop near the line.

## Prefab check
MATCH31's rules copy, bots, probe and page - extend them.

## Acceptance
docs/MATCH32_RESULT.md with every bar of item 7 and its range; the page at ?v=B2; two critic briefs; pushed; print MATCH32 DONE.
