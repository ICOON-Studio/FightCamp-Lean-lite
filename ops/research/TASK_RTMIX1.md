# RTMIX1 - the mix: a rough playable real-time fight where the fighter boxes alone and the player casts (S599)

Kind: greybox page + pure rules + bot probe (a prototype beside the card fight; no card-fight file, no Godot file is touched).
Model: claude-opus-5-5.
Discipline: boxing only.
Owner S599: "i am thinking of using in real time with stamina and cooldownsd and the actions for the player to manage during the
fight ... like project azoth does the skills or war craft"; 5 Dec: "should we mix autobatller with mmo cast/controls ? or should
player control fully the player . my ideas are not rules to be clear"; asked whether to build both modes: "Only the mix".
THE SPEC IS ops/research/REALTIME_FIGHT_RULES_S599.md SECTION 8 (read 7 for why each rule is there). Screen:
docs/mockups/s599/realtime_fight.html (the skill bar and its drawn symbol icons are the look; W A S D pad replaced by three
stance buttons). The five reviews: ops/research/RTFIGHT1_CRITIC_BRIEF_{JOHN,DOLA,ZIVA,ARENA}.md.

## Build
1. proto/twohands/rt/rt_rules.mjs - pure, seeded, fixed 50 ms tick, no DOM: state, step(state, inputs), the auto layer, casts,
   wind-ups, defence, openings, hurt / knockdown, stamina, the tally. rt_data.mjs - every number in one table (the tuning home).
2. proto/twohands/rt/rt_bots.mjs - the reading bot (reaction time a parameter; reads the bar after the 40% tick; uses feint,
   stance, openings) and the five bar bots of section 8; three opponents with two habits each (a boxer, a slugger, a counter man:
   never two identical fighters - different numbers, stance and habits).
3. proto/twohands/tools/rt/rt_probe.mjs - probe=trial prints one bout as a readable log; probe=bars runs section 8's table
   (300 bouts a row over the three opponents, seeds printed, each row appended to docs/rtmix1/probe.jsonl as it lands, long runs
   to a file). Up to three tuning rounds of rt_data.mjs to reach the bars; say what moved.
4. proto/twohands/rt.html + rt/rt_ui.js (+ css): 1920x1080, fits one screen. Greybox figures only (two plain drawn figures or
   blocks that step, jab, wind up, block, fall) - NO new art, no Ludo, no pictures of ours stretched. Rules of the house:
   nothing drawn on or near the fighters (readouts in the corners and panels); no glow; no default browser tooltips (our own
   hover panel, numbers first, off what he is choosing); effects and icons, not sentences; damage red, stamina green; a grey
   button says why on hover; a bar says what it does. Keys on every button. A pick of opponent, a pause key, a restart.
   A version number + one changelog line on the page (proto/twohands/version.js pattern; node --check after every edit).
5. One still of the page mid-fight at 1920x1080 (the way tools/fight4_page_hud.py drives the fight4 page) saved to
   docs/rtmix1/ and OPENED by you with the file tool: nothing cut off, nothing over the fighters.
6. docs/RTMIX1_RESULT.md: the bars table, casts a second, what you tuned, what feels thin, how to open the page. Two critic
   briefs (docs/rtmix1/CRITIC_BRIEF_A.md / _B.md: open with CRITIC_PACK.md and CRITIC_ACCESS.md, DEPTH + BALANCE only, bar 7,
   no fun score, list to 10/10, drawn; B checks the numbers by running the probe). Do not run them.

## Feedback loops
- Own jabs -> openings -> bigger power punch -> hurt -> no basic guard -> more jabs land: capped by openings max 3, hurt 3 s,
  and the knockdown resetting both men to Mid. Print the share of bouts ended by a third knockdown; stop and report over 35%.
- Tired -> slower wind-ups -> hit more -> more tired: capped by the top never under 70 and the break; print win % of the man
  under 25 stamina at the start of round 2 (bar 30-45%).
- PRESS -> more jabs -> more openings -> tally lead -> the other man must press too: capped by PRESS's refill cost; print
  stance time shares for the reading bot (no stance over 60%).
One-rep trial first (probe=trial, one printed bout of each bot kind) before any 300-bout row.

## OWNED FILES
proto/twohands/rt.html, proto/twohands/rt/ (new), proto/twohands/tools/rt/ (new), docs/rtmix1/, docs/RTMIX1_RESULT.md, one
added line in proto/twohands/version.js. No file over 500 lines. Nothing else: not fight4*, not scripts/, not the rules file.
Work in E:/FightCamp/Lean, node only (no Godot); commit by pathspec (git commit -- <files>), push; other workers are alive.
Nothing opens on his screens: images with the file tool only; the page is driven headless.
PC: `powershell -NoProfile -ExecutionPolicy Bypass -File ops\Tools\pc_watchdog.ps1 -Once` before each long probe; RED = wait.
Memory is tight (his game is open): probes one process at a time.

## Test command
node proto/twohands/tools/rt/rt_probe.mjs probe=trial

## Contract
- OWNS: docs/RTMIX1_RESULT.md
- RED_TEST: tests/fight4_rules_match_test.gd
- REGRESSION: tests/fight4_rules_match_test.gd
- VISUAL: docs/rtmix1/ (one page still, opened)
(A prototype beside the game: no game file is edited, so the match test only has to stay as it is. The red-first check is
`node proto/twohands/tools/rt/rt_probe.mjs probe=trial`, which does not exist on main.)

## Prior research
Followed: REALTIME_FIGHT_RULES_S599.md sections 7-8 (five reviews, mean balance 5.0 / depth 5.6: the wind-up bar gave the answer
away, reflex pace, the shell, the free step out, the spiral); G44_WHAT_A_MANAGER_DOES_MID_FIGHT.md (shipped boxing managers give
the hands almost nothing mid-round - the mix must not become that: the hands-off bar); feedback S586 (something visible to react
to, several real answers), S585 (thinking, not guessing). Run python ops/Tools/prior_research.py wind-up cast stance and name
what it adds.

## What would a human do?
A cornerman cannot throw the jab for his boxer, but the boxer's big decisions - when to commit the right hand, when to cover,
when to walk him down - are the ones a fan shouts at the screen. Those are the buttons.

## Prefab check
docs/mockups/s599/realtime_fight.html (skill bar, SVG icons), proto/twohands/fx.js (effects), the fight4 page's hover panel and
version pattern, the card fight's damage / stamina numbers in proto/twohands/core (read, do not import game state).

## Acceptance
probe=trial runs; the bars table (each bar met, or RTMIX1 FAILED: <bar> with the table after three tuning rounds - the page is
still delivered); the page plays a whole bout by keys and mouse; the still opened; result page and the two briefs; pushed.
`RESULT:` lines. Print RTMIX1 DONE or RTMIX1 FAILED: <bar>. Do not merge anything, do not export, do not touch the public site.
