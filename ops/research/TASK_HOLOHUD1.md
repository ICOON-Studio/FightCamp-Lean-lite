# HOLOHUD1 - the fight screen's HEAD / BODY bars become the holo fighter, the numbers on his head and body (S596)

Kind: build (Godot fight screen HUD). Model: claude-opus-5-5. Discipline: boxing (Puncher's Chance, fight4 in the .exe).
START ONLY AFTER WOMENART1 IS COLLECTED (both edit scripts/ui/fight4/). Read first: ops/research/WORKER_S566.md, this
brief, ops/research/GDSCRIPT_TRAPS.md, scripts/ui/BodyHolo.gd (the holo figures: holo_f for women, holo_m for men, their
masks and json), scripts/ui/BodyFigure.gd (how a part is lit on the muscles - read in windows, 499 lines),
scripts/ui/fight4/Fight4Hud.gd (today's bars).

## Why (the owner, board Q-S294-367, "Needs changes")
"remove the bars and put the holo gfighter and link the numbers to head and body". Today each side panel (his left, hers
right, y 440-620) shows a HEAD bar and a BODY bar ("HEAD 71 / 122", "BODY 65 / 67"). He wants the holo fighter there
instead - the same muscle holo the result page's WHAT IT COST uses - with the head number at the head and the body number
at the body.

## Do
1. In each side panel replace the two bars with the boxer's holo (BodyHolo: women holo_f, men holo_m - by the bout's sex;
   a women's bout never shows the male figure), facing the ring, as tall as the panel allows with the chips row kept.
2. The numbers are LINKED to the parts: "HEAD 71 / 122" beside the head with a thin line to it, "BODY 65 / 67" beside the
   torso with a line to it - in the panel, never on or near the fighters in the ring. The head and the torso glow by how
   much is left (the BodyFigure way: full = calm, low = red); the number tweens and the part pulses when it takes damage
   (owner rule: every meter tweens + a pulse on a band change). Hover a part: the tooltip the bar had.
3. Everything the bars fed still works: HEAD HURT / TIRED chips, the knockdown, the end panel, career mode and TITLE > NEW
   FIGHT. Nothing cut at 1080 or his 1920x945 window.
4. Small, same area: the result page's WHAT IT COST showed the MALE holo for Lucy (seen S596) - pick the figure by the
   boxer's sex there too.
5. Tests: tests/fight4_screen_test.gd checks the holo is drawn for both sides (no HEAD / BODY bar nodes left), the numbers
   match G.f[k].head / body after every exchange, and a women's bout uses holo_f. fight4_career_test, fight4_she_test,
   fight4_rules_match_test stay at 0.
6. Stills on the hidden desktop (godot_slot + tools/hidden_desktop.py; never while ArcheAgeChronicles runs): the panels at
   the lead, after a big head shot (head red, number down), a women's career bout. OPEN each; copy to
   ops/previews/s596_holohud/.

## Feedback loops
None (a readout of numbers the rules already keep). Check: the same seed plays the same log before and after.

## Not allowed
No rules edit (scripts/rules/fight4/F4Core / F4Rules / F4Bot* / F4Data, proto/twohands/*). No text or marks on or beside the
fighters in the ring. No export (the main session exports). No questions.

## Contract
- OWNS: scripts/ui/fight4/Fight4Hud.gd (+ a new Fight4Holo.gd if needed, under 500 lines), scripts/ui/BodyHolo.gd (sex pick
  only), the result page's WHAT IT COST figure pick, tests/fight4_screen_test.gd, ops/previews/s596_holohud/,
  docs/HOLOHUD1_RESULT.md
- RED_TEST: fight4_screen_test -> `HOLO sides=2 bars=0` (red today: bars, no holo)
- REGRESSION: fight4_screen_test failures=0 RUNS missing=0; fight4_career_test, fight4_she_test, fight4_rules_match_test 0

## Prior research
BodyHolo.gd header (S353 "use a real muscular holo", "holo looks fine"; S372 the male one); the result page's WHAT IT COST.

## What would a human do?
Put the fighter's own body where the bars were and hang the two numbers on the parts they describe, like a sports game's
damage doll.

## Prefab check
Our own holo figures (bought pack, already baked). Nothing new to buy.

## End
docs/HOLOHUD1_RESULT.md (files + line counts, pass lines, stills' paths, what you fixed after looking). Last line
`HOLOHUD1 DONE`. Commit your paths by pathspec, push, stop.

## Start now (main session, S596 04:50)
- WOMENART1, TIPS1, CARDFRAME1 and FILMANIM1 have landed. THINKLIFE2 is RUNNING beside you: it owns Fight4Ring.gd,
  Fight4Life*.gd, Fight4Shadows.gd, Fight4FeetData.gd and is moving checks out of tests/fight4_screen_test.gd (534 lines).
- So: put your HOLO checks in a NEW tests/fight4_holo_check.gd, called from the screen test with ONE added line; never
  rewrite or reorder the screen test. `git pull --rebase` before you commit; commit only your paths.
- The screen test in the main checkout may be red from THINKLIFE2's uncommitted work (state think, exit 139). If so, run your
  regression in your own clean worktree (git worktree add E:\FightCamp\wt\holohud1 HEAD, then
  `powershell -File ops\Tools\seed_godot_cache.ps1 -Worktree <wt>`, copy your files in) and say which you used.
- HUDFX METHOD: the look pick (Q-S294-373) is still open. Build the holo from Kit tokens and the existing BodyHolo art; no new
  styling layer.
