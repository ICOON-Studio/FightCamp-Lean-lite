# KICKFIGHT3 - the kickboxing fight, round 3: the read must pay (Step in by height) (S599)

Kind: probe first (JS scratch copy), then rules in both homes only if the bars pass.
Model: claude-opus-5-5.
Discipline: kickboxing (the kick deck of the card fight, Fight4).
Why: KICKFIGHT2 (on main, docs/KICKFIGHT2_RESULT.md, v0.597.36) built the height read, the LEGS meter and the knee in both homes with
green tests, and FAILED its probe after the two tuning rounds it was allowed:
- THINKING PREMIUM -2.0 (bar +6): reading his kicks 48.0 v always Step in 50.0 (n=240 each). Step in does not care about the
  height, so the read only chooses between blocks and a man who never reads loses nothing.
- no card over 35% of plays: Cross 37.6, Jab 35.8 (the shared boxing punches).
- hurt legs in kicker v kicker bouts 36.3% at the level-1 bot (bar 25-35; 29.4 at the two-step bot).
Owner (S585): "it is too much based on luck guessing"; (S586) "the issue is there nothing to react to other step back".

## Decided by Claude (say so in the result)
1. STEP IN READS THE HEIGHT (the worker's own diagnosis, taken): Step in is no longer the answer to every kick.
   - against a LOW kick: the step jams it as today (the right answer with the check).
   - against a HIGH kick: jammed only when the step ends inside the kick's range (Close after the step); from Mid to Mid-short it
     walks into the shin: the wrong-answer damage, as a failed Step in today (inPrice).
   - against the TEEP: the Teep pushes a man stepping in back to where he started and keeps the kicker's lead (teepLead exists).
   So: LOW -> Step in or check; HIGH -> Block high / Roll (head) / Step back; the Teep punishes the habit of stepping in.
   One switch (TUNE.inHeight, 0 = today), so the control arm is main.
2. THE CROSS BAR IS MEASURED AGAINST BOXING FIRST: run the same count on boxer v boxer with today's main. If the Cross is over 35%
   there too, it is not a kick fault: report the number, leave the punches alone (not owned), and the bar for this task becomes "the
   kick deck does not raise the Cross share over the boxing baseline". If boxing is under 35, find which kick rule feeds the Cross.
3. HURT LEGS: legCount +1 OR checkD one notch (try each alone, keep the one that leaves "ended by legs" inside 2-5%).
4. No new card, no new meter, no screen work until the probe passes. Then: port to scripts/rules/fight4 with the 0-diff match test,
   re-dump the fixtures, and one effect line on the Step in card in both homes ("STEP IN: jams a LOW kick; a HIGH kick only from Close").

## Probe
Scratch copy of proto/twohands/core at main in E:/FightCamp/wt_tmp/kickfight3 (never the live files until the bars pass).
KICKFIGHT2's probe as it is (proto/twohands/tools/kickfight2/kb_probe.mjs -> copy to tools/kickfight3/): kicking 4 / 6 / 8 on the
pool men, out / press / counter styles in both corners, never two identical fighters, level-1 bot n=960 a matchup AND the two-step
bot n=160, 4 seeds. Output to a FILE (redirect in the shell, wait on the done line); split the sweep with only= if a run passes 20 min.
Bars (all of KICKFIGHT2's, unchanged unless item 2 moves the Cross bar):
- THINKING PREMIUM +6 or more: the reader v the BEST fixed answer policy (print every fixed policy: always Step in, Block low,
  Block high, Roll, Step back, Trade), n=480 each, with the +/- of each number.
- no fixed answer policy over 50.0; always Step in under 47.
- boxer v kicker 35-45; red / blue 45-55; every kick 6%+; four true kicks 35%+; Knee 8-18; Teep 8+; hurt legs 25-35 on BOTH bots;
  ended by legs 2-5.
- CONTROL ARM: inHeight 0 must reproduce KICKFIGHT2's round-2 row (read 48.0, Step in 50.0, within the noise) - if it does not, the
  instrument is wrong: stop and say so.
Three tuning rounds at most. A bar that still misses = KICKFIGHT3 FAILED: <bar>, with the table.

## Feedback loops
- Step in punished on HIGH -> the bots kick HIGH more -> Block high / Roll pay more -> the kicker returns to LOW: a rock-paper loop,
  which is the aim; its cap is the read itself (habits shown on the answer panel). Watch one share: if HIGH kicks pass 75% of a
  kicker's kicks, the loop has run away - stop and report.
- More LOW kicks landing (Step in used less against HIGH leaves the legs open) -> hurt legs -> weaker punches -> more low kicks:
  KICKFIX4's limp cap and the flat power cost stay; stop if hurt legs pass 40% of kicker v kicker bouts.
- The Teep keeping the lead against a step -> Teep spam: cap = the Teep's share under 20% of a kicker's plays.
One-rep trial first: `node proto/twohands/tools/kickfight3/kb_probe.mjs mode=trial` - one printed bout, every Step in against a
kick printed with the height and the outcome. Read it before the full probe.

## OWNED FILES
proto/twohands/tools/kickfight3/ (new), docs/kickfight3/, docs/KICKFIGHT3_RESULT.md. Only after the bars pass: the kick parts of
proto/twohands/core/fight4_rules.mjs + fight4_bots.mjs, scripts/rules/fight4/F4Kick.gd and the kick parts of the rules files, the Step in
card's effect line (cardface.js, Fight4CardFace.gd, Fight4AnswerKick.gd), their tests and fixtures, version.js (one line, no
apostrophes, node --check). NOT the boxing punches, NOT scripts/ui/fight4 beyond that one line (NIGHTRED598 works there),
NOT scripts/fight3d. Own worktree E:/FightCamp/wt/kickfight3 off main, seeded. Commit by pathspec. Godot only through
python ops/Tools/godot_slot.py; nothing opens on the monitors (images with the file tool only). The owner may be playing a game on
this PC: node probes at 2 processes at most, and stop on a watchdog RED.

## Test command
node proto/twohands/tools/kickfight3/kb_probe.mjs mode=trial
(after a port: python ops/Tools/godot_slot.py run --who KICKFIGHT3 -- <godot> --headless --audio-driver Dummy --path . --script
res://tests/fight4_rules_match_test.gd)

## Contract
OWNS: docs/kickfight3/, docs/KICKFIGHT3_RESULT.md, tests/fight4_kick_stepin_test.gd, scripts/rules/fight4/F4Kick.gd
(and the probe folder proto/twohands/tools/kickfight3/ plus, after a pass, the kick rule files named under OWNED FILES.)
RED_TEST: tests/fight4_kick_stepin_test.gd
(new, written with the port: a Step in against a HIGH kick from Mid takes the kick, against a LOW kick jams it; red on main. Before the
port the red instrument is the probe: mode=premium on main prints the reader BELOW always Step in, 48.0 v 50.0.)
REGRESSION: tests/fight4_rules_match_test.gd, tests/fight4_rules_edge_test.gd, tests/fight4_bot_match_test.gd,
tests/fight4_kick_answer_test.gd
(and the JS checks of the kick and fight rules, as KICKFIGHT2 ran them.)
VISUAL: none before the pass; after it one still of the Step in card in each home (web 1920x1080, .exe on the hidden desktop), opened.

## Prior research
python ops/Tools/prior_research.py kick thinking premium read height (S599): no study of Step in by height. Followed:
docs/KICKFIGHT2_RESULT.md "Why it fails" (the verdict this round builds), docs/kickfight1/critic_a_review.md + critic_b_review.md
(READS 4: nothing to read), KICKFIX4 (limp cap; a checked low kick costs the kicker), ops/research/topics/kicks_legs.md,
memory: thinking not guessing (S585, the premium is measured by core3_skill-style fixed policies), reactions and odds (S586),
KICKSPEC1 METHOD line (a move is worth what the answers to it are).

## What would a human do?
A kickboxing coach: you step inside a low kick or check it; you do not walk into a body or head kick at its range - you block,
lean off it or get out; and a fighter who always rushes in gets the teep in his stomach. The answer depends on what you saw.

## Prefab check
KICKFIGHT2's probe, summariser and fixed-policy rows; TUNE.inPrice, kickIn, teepLead, jamCounterW already in the rules; the answer
panel's height habits line; docs/kickfight2/critic_brief.md (copy it to docs/kickfight3/critic_brief.md at the end: DEPTH, BALANCE,
READS, bar 7, no fun score, the list to 10/10, drawn; do not run it).

## The exact functions the game runs
JS: fight4_rules.mjs resolve path of a kick answer (search `inPrice`, `kickIn`, `kickHeight`), fight4_bots.mjs value() for the Step in
answer. Godot: scripts/rules/fight4/F4Kick.gd (same names). The .exe screen: scripts/ui/fight4/Fight4AnswerKick.gd.

## Acceptance
The control arm reproduces round 2; the bars; then 0-diff between the homes and the tests above green; the critic brief ready; pushed.
RESULT lines: `RESULT: <test or probe> -> <exact pass line>`. Print KICKFIGHT3 DONE or KICKFIGHT3 FAILED: <bar>.
