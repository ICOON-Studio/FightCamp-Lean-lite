# PROGRESS2 critic B (round 1, fresh eyes, code-checked; DEPTH + BALANCE only, no fun score)

Read first, in this order: ops/research/CRITIC_PACK.md, ops/research/CRITIC_ACCESS.md (the whole game, its screens).
Then: ops/research/PROGRESSION_SCOPE_S597.md (the plan: the career walk's breaks, the three tracks, the menu tables, the
feedback loops) and docs/PROGRESS2_RESULT.md (the probe numbers, each with its 95% range; raw rows docs/progress2/probe.jsonl).
Background the plan builds on (read, do not re-score): ops/research/DESIGN_PROGRESSION1.md (S559), docs/PROGP2_RESULT.md and
docs/PROGP4_RESULT.md (the Sharp pairs measured on the older switch game).

The plan is not built or played: score DEPTH (0-10) and BALANCE (0-10) only. No fun / play score, no fun words (owner S596).
Bar: 7 on each to stay (owner S596). For each score, end with the list of concrete changes that would take it to 10/10, most
important first, specific enough to build, and draw your 10/10 as a 1920x1080 HTML page rendered with tools/render_mockup.py.
Also say, for each menu in the plan's menu tables, which options it is missing, which are useless and what each one changes.
Nothing opens on the owner's monitors (file tools only). The game is called Puncher's chance.
Critic B CHECKS THE CLAIMS AGAINST THE CODE: open proto/twohands/tools/progress2_probe.mjs (the probe; no rule file was
edited - each man's dealt list is set after newGame) against proto/twohands/core/fight4_rules.mjs and fight4_bots.mjs, and the
career facts the plan quotes against scripts/rules/fight4/F4Career.gd, scripts/ui/fight4/Fight4CareerMode.gd,
scripts/rules/MoveTree.gd, MoveMastery.gd, PunchStart.gd, scripts/state/Data.gd (fighter_state), scripts/state/Region.gd
(update_rank), assets/data/world_news.json, scripts/ui/decks/DecksData.gd, tools/career_harness.gd and the walk log
docs/progress2/walk_harness.txt. Add up the raw rows in docs/progress2/probe.jsonl yourself. For every number and rule
claimed in the plan and the result say TRUE / FALSE / UNCLEAR with the line. Flag any probe habit that does not do what its
name says (population, corners, bot level, bot N=20 instead of the house 60, sample sizes).
If you run anything, run it on a scratch copy outside the repo (the scratchpad), never on the repo files.
Write your answer to docs/progress2/CRITIC_B.md and your picture to docs/progress2/critic_b_10.html / .png.
