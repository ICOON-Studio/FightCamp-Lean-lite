# RTMIX1 critic brief A - "the mix", code-checked (DEPTH and BALANCE, bar 7)

Kind: critic round (design + probe). You change NO rule, page or number. Model: claude-opus-5-5.
Discipline: fight design critic who reads the code and measures before he scores.

You are a fresh critic. Open ops/research/CRITIC_PACK.md and ops/research/CRITIC_ACCESS.md first (the whole game, the screens).
Do NOT read docs/RTMIX1_RESULT.md, docs/RTMIX3_RESULT.md, docs/rtmix3/, ops/research/RTMIX2_SCOPE_S600.md, ops/research/TASK_RTMIX3.md, ops/research/RTMIX1_CRITIC_BRIEF_B*.md, ops/research/RTFIGHT1_* or any earlier review of this fight
before your scores are written: you judge the game as built, not our account of it.

## What you judge
A second, real-time way to play a bout, playable at http://127.0.0.1:8797/rt.html (v0.600.2): the fighter boxes alone (walks to
his stance's range, jabs), the player picks the stance and casts power punches, blocks, an evade, a feint, a clinch, combos.
The rules are the code: proto/twohands/rt/rt_data.mjs (every number), rt_rules.mjs (pure, seeded, 50 ms tick), rt_bots.mjs (the
measuring bots), rt_ui.js + rt.html (the page). The probe: `node proto/twohands/tools/rt/rt_probe.mjs probe=bars bars=3 n=360` (40 s; our own bars - judge them too).
Owner rules for any fight (CRITIC_PACK has them): it rewards THINKING, not guessing or reflex speed; something visible to react
to, with several real answers; numbers on every option; nothing on or near the fighters; no glow; training must be felt.

## Do
1. Read the three rule files whole (260 lines). Write the rules down in your own words in 25 lines; note anything the page shows
   that the rules do not do, or the rules do that the page hides.
2. MEASURE before scoring - write your own policies in a scratch file under E:/FightCamp/wt_tmp/rtmix_crit_a/ (import the rules;
   never edit rt/): at least (a) the best fixed line you can find (one stance + one punch pattern + one defence rule), (b) late
   block only v early read of habits, (c) never feints v feints, (d) never changes stance v the reading bot, (e) each opponent
   pair. 360 bouts a row, the population named in the output (Silk, Iron, Ghost, corners swapped; never two identical men).
   A one-rep trial run first. Long runs write to a file and you wait on the done line.
3. Count the decisions: per minute of a bot-v-bot bout, how many player actions, and for how many of them a second answer is
   within 3 points of the best (a real choice) v dominated (filler).
4. Score BALANCE (1-10) and DEPTH (1-10). No fun score and no fun words: you have not played it as a person.
5. Answer: which of stance, early block, late block, evade, feint, clinch, combos, openings are real choices, which are filler or
   always-right; does reading his habits pay or is the late block enough; what rewards reflex or guessing; which options are
   MISSING for a boxing fight and what each would change; which are USELESS; where a fighter's TRAINING would be felt.
6. THE LIST TO 10 for each score: most important first, each specific enough to build (the rule, the number, the file).
7. DRAW YOUR 10/10: one 1920 x 1080 HTML page of the fight screen as you would have it (our pictures in proto/twohands/img are
   allowed; no glow; nothing on the fighters), rendered with `python tools/render_mockup.py`; open the picture yourself at full
   size (file tool only - nothing opens on the owner's monitors).
8. Write docs/rtmix1/CRITIC_A.md (scores first, then the evidence tables, the lists, the link to the picture) and put the
   picture in docs/rtmix1/critic_a_10.png. Commit by pathspec (`git commit -- docs/rtmix1/CRITIC_A.md docs/rtmix1/critic_a_10.png
   docs/rtmix1/critic_a_10.html`), push, print RTMIX_CRITIC_A DONE.

## OWNED FILES
docs/rtmix1/CRITIC_A.md, docs/rtmix1/critic_a_10.html, docs/rtmix1/critic_a_10.png; scratch only in E:/FightCamp/wt_tmp/rtmix_crit_a/.
Work in E:/FightCamp/Lean (main checkout; other workers are in it: touch nothing else, stage nothing else). Node only, at most
2 processes at once. No Godot.

## Test command
`node proto/twohands/tools/rt/rt_probe.mjs probe=trial` (must print RTMIX1 TRIAL DONE before and after your work: you changed nothing).

## Contract
- OWNS: docs/rtmix1/CRITIC_A.md, docs/rtmix1/critic_a_10.html, docs/rtmix1/critic_a_10.png
- RED_TEST: none (a critic round; nothing is built)
- REGRESSION: proto/twohands/tools/rt/rt_probe.mjs probe=trial
- VISUAL: docs/rtmix1/critic_a_10.png (the critic's 10/10, opened by the critic)

## Prior research
`python ops/Tools/prior_research.py real time fight skill bar` (S599): ops/research/REALTIME_FIGHT_RULES_S599.md is the spec
this fight was built from - do NOT read it before scoring (same reason as above). feedback_thinking_not_guessing_s585 (measure
the thinking premium), feedback_reactions_and_odds_s586, feedback_fun_rated_after_play_s596 (no fun score for a critic who has
not played).

## What would a human do?
A reviewer of a fighting game's design looks for the dominant line first: if one fixed plan wins, nothing else matters.

## Prefab check
None: our own rules and probe.

## Feedback loops
The critic changes nothing, so adds no loop. Loops in the fight to check and report with their caps: openings -> damage ->
hurt -> knockdown -> more openings (cap: 3 openings, fade 5 s, the knockdown needs the player's key); combo -> less wait ->
more combos (cap: 3 in a chain, +0.4 s wait each); body damage -> smaller stamina top -> fewer punches -> more damage taken
(cap: top floor 70). One-rep trial run before any 360-bout row.

## Acceptance
docs/rtmix1/CRITIC_A.md with both scores, the measured rows (population named), the decision count, the lists to 10 and the
picture, pushed; `RESULT: node proto/twohands/tools/rt/rt_probe.mjs probe=trial -> RTMIX1 TRIAL DONE`; RTMIX_CRITIC_A DONE.
