# WOMENART2 - the women's set gets the hit reactions and its missing moves (S596)

Kind: render + data (Godot pictures on the hidden desktop). Model: claude-opus-5-5. Discipline: boxing (fight4 in the .exe).
Read first: ops/research/WORKER_S566.md, this brief, docs/WOMENART1_RESULT.md WHOLE (how the women's set is made: set=w,
kit=swap, tools/pics2d_women_set.py, what was left out and why), docs/FILMANIM1_RESULT.md WHOLE (how the men's landed runs got
real hit reactions: tools/pics2d_anim_react.gd at speed 2.0, the re-import trap, tools/layerdata_roots.py).

## Why
The owner: "keep improving animations ... make it look real". FILMANIM1 gave the MEN's 46 landed runs real hit reactions (the
head snaps, hooks turn the head, body shots fold). A women's bout (his boxer can be a woman) still shows the old stiff hits,
and three pieces never rendered for her set at all.

## Do
1. HIT REACTIONS, women: the same landed runs FILMANIM1 re-rendered for men, with `set=w kit=swap` (and layers=1 solo=1 for the
   layer rows), same names / counts / times. Then `python tools/pics2d_women_set.py <dir>` as WOMENART1 did.
2. THE MISSING THREE (WOMENART1 "Not in the set"): the clinch (a wider gap for the smaller women so the picture check passes;
   never loosen the check), blue's slipped cross (3 ranges), the 4 Close answers (slip, roll, block high, block low at Close).
3. `python tools/layerdata_roots.py` (dry run) then `--write` for the rows your pictures changed; re-import
   (`--headless --import` via godot_slot) BEFORE any film or test - FILMANIM1's first after-film was identical without it.
4. Check by eye: a 4-picture before / after strip of a landed head punch and a body shot (women), plus one still each of the
   clinch, slipped cross and a Close answer. Open each; copy to ops/previews/s596_womenart2/.

## Feedback loops
None (pictures of exchanges the rules already decide). Check: the same seed plays the same log before and after.

## Not allowed
No rules edit, no HUD / card / ring code (HOLOHUD1 owns Fight4Hud.gd now). Fight4Ring.gd / Fight4Life*.gd: THINKLIFE2 has
landed; do not edit them. Godot only via `python ops/Tools/godot_slot.py run --who WOMENART2 -- <cmd>`, renders only on the hidden
desktop, never while ArcheAgeChronicles runs; one render at a time; stop if RAM is under 3 GB free (WOMENART1's runner was
killed for low memory). No questions.

## Contract
- OWNS: assets/fight4/women/** (+ women/layers/), scripts/ui/fight4/Fight4PicsW.gd (generated), the women's rows of
  scripts/ui/fight4/Fight4LayerData.gd (via layerdata_roots.py only), tools/pics2d_* ADDITIONS only, ops/previews/s596_womenart2/,
  docs/WOMENART2_RESULT.md
- REGRESSION: `TESTS="fight4_she_test fight4_career_test fight4_rules_match_test" JOBS=2 sh tools/run_tests.sh` failures=0, and
  fight4_screen_test's `SET women frames_from_men=0`. NOTE: fight4_screen_test is red on main tonight (bot stalls in think, not
  pictures - the main session is on it); report its lines, do not fix the bot.

## Prior research
WOMENART1, FILMANIM1, THINKLIFE1/2 results; memory: card art from our poses (S591), a punch that lands must be SEEN landing.

## What would a human do?
Re-run the same proven render recipe on the second cast, and finish the pieces the first pass left out.

## Prefab check
The Animo Get_Hit takes FILMANIM1 baked onto our rig (on disk, bought). Nothing new to buy.

## End
docs/WOMENART2_RESULT.md (runs rendered, pass lines, the strips' paths, what you fixed after looking). Last line
`WOMENART2 DONE`. `git pull --rebase`, commit your paths by pathspec, push, stop.
