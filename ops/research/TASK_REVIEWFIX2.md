# TASK REVIEWFIX2 - the defects REVIEW609 Fable found in play, fixed in both homes (S610)

Kind: fix (page + game). Model: Opus 5.5, high. Discipline: the page (proto/mmaduel/web) and its Godot port (scripts/ui/mmaduel,
scripts/rules/mmaduel). No rule or balance change: every fix is a wrong line, a wrong click or a screen that cannot be reached.

## Why
docs/review609/fable/REVIEW609_FABLE.md section 2 ("What went wrong") and section 4 (CLARITY 3-4, 7): a judge who played nine bouts
on v0.609.10 met each of these. The owner's rules: a defect noticed is fixed now; every no-effect state says why, and says the truth.

## Do - each with a red check first (on main) and the same fix in the page AND the .exe
1. THE REACH LINE LIES: "You are at MID. Your cards reach: ... Hook, Long Jab" lists cards tagged OFF RANGE. Split it:
   "work from here: ..." / "at a price (off range): ...". (options.mjs / turnui.mjs range sentence; the game's copy.)
2. RECOVER BREATH "no effect: already fresh" at 2 breath of 10 (seven times in one bout): find whether the card did nothing (a rules
   bug - then it is NOT a rule change to make it do what its card says) or the line is wrong; fix whichever, with a seeded bout
   that reproduces it.
3. A KNOCKOUT IS LOGGED "KNOCKDOWN - he is down": a finish says KNOCKOUT (flog.mjs / the stamp / the game's log).
4. THE GROUND HEADER says "click his head, body or legs - the floor to step": on the ground there is no floor step - say what a
   click does there.
5. ADD, NOT SWAP: after "click his head -> Jab", a click on Hook replaced the Jab. A click on a hand card ADDS it to the next free
   place; swap only when a strip card is selected (the panel text changes with it).
6. CHANGING RULES ON THE PICK SCREEN reloads the page to the title (the address gains ?rules=): switch the rules in place, keep the
   pick screen and both picks.
7. SETTINGS IS CUT on a 1080 screen: DIFFICULTY and INTRO sit at y 1006-1381, the wheel does not scroll. Fit it (shorter rules text
   per set, two columns, or a working scroll) - nothing past 1080 (tools/jump_snapshot.gd BOUNDS in the game).
8. THE GAUNTLET TAKES THE LAST-TRIED RULES (its tape said TEST 2.0): a Gauntlet run plays LIVE unless the player picked otherwise
   for the run itself, and says which on its pick screen.
9. CAGE CUT'S REWARD TEXT is cut mid-sentence ("...are 7%"): fit or wrap it.
10. THE SAME BOUT No. repeats until NEW No. is pressed (bouts 2, 3, 4 all 256496): a new bout from the pick screen draws a new
    number unless the player typed one.

## Feedback loops
None: lines, clicks and layout; no rule, bot or number changes (item 2 only makes Recover Breath do what its card already says,
if the rules are wrong - then re-run tests/mmaduel_rules_match_test.gd and say so).

## VISUAL GATE
- Red first: a still of each visible defect on main (page: headless Edge 1920x1080; game: the hidden desktop), same tool and size
  as the after still: the reach line, the ground header, the knockout log line, Settings at 1080, the reward card text.
- After: the same stills fixed, opened by you with the file tool only (nothing on his monitors); nothing cut by the 1080 bottom.
- Closed by his eye: Claude puts the before / after pairs on his review board.

## Not allowed
No rule / balance / bot change (item 2 aside, as said). No new mechanic (the answers row, the hand trade and the basic action per
position are REVIEW609's design proposals: they go to the instrument first, not here). Never `git add -A`, `reset --hard`,
`checkout .`, `clean` or a bare stash. Godot through ops/Tools/godot_slot.py; windowed only on the hidden desktop; the watchdog
before each heavy job.

## Work
Your own new worktree on E: only if E: has 25 GB free; else the worktree Claude names in the launch prompt. Branch reviewfix2 from
origin/main; commit by explicit paths; push the branch; never merge.

## Contract
- OWNS: proto/mmaduel/web/ (the files each fix touches: options.mjs, turnui.mjs, flog.mjs, play.mjs, menu.mjs, screens.mjs,
  gauntlet.mjs, version.mjs and their css), scripts/ui/mmaduel/ (the matching PC*.gd), scripts/rules/mmaduel/ (item 2 only),
  docs/REVIEWFIX2_RESULT.md, docs/reviewfix2/
- RED_TEST: proto/mmaduel/web/check_reviewfix2.mjs (one check a defect, red on main) + tests/mmaduel_screen_test.gd lines for the game
- REGRESSION: proto/mmaduel/web/check_web.mjs, tests/mmaduel_screen_test.gd, tests/mmaduel_rules_match_test.gd, tests/golden_path_test.gd
- VISUAL: docs/reviewfix2/*_before.png / *_after.png (page and game), opened

## Result
docs/REVIEWFIX2_RESULT.md: one row a defect (found / cause / fix / check). RESULT lines: check_reviewfix2 (red on main, green after),
check_web, mmaduel_screen_test, rules_match, golden_path; page version + changelog line. Last line `REVIEWFIX2 DONE`.

## Prior research
REVIEWFIX1 (the ten REVIEW608 defects, S608), RULECHECK1 / RULEFIX1 (every no-effect says why), HUDTOP1/2, docs/review609/fable/.

## What would a human do?
A QA lead takes the playtester's bug list, reproduces each, fixes the cheap ones the same day in both builds, and shows before / after.

## Prefab check
None: our own page and game.
