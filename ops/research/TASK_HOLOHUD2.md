# HOLOHUD2 - the holo fighter, round 2: the hurt part must SHOW, the lines must hit the part (S596)

Kind: build fix (Godot fight screen HUD). Model: claude-opus-5-5. Discipline: boxing (fight4 in the .exe). Read first:
ops/research/WORKER_S566.md, this brief, docs/HOLOHUD1_RESULT.md WHOLE, ops/research/TASK_HOLOHUD1.md (the owner's ask,
Q-S294-367: "remove the bars and put the holo gfighter and link the numbers to head and body"), scripts/ui/fight4/Fight4Hud.gd
+ Fight4Holo.gd (if HOLOHUD1 made it), scripts/ui/BodyHolo.gd.

## Why (main session read HOLOHUD1's still ops/previews/s596_holohud/holohud_b_head_shot.png, zoomed)
1. HEAD HURT at 71 / 122 and the holo's head is still blue - only a speck of red on the face. The part that is hurt must be
   seen across the room: the whole head (skull, face, neck) clearly red / amber by its band, the body (ribs, belly) the same.
2. The HEAD leader line ends on the upper chest / shoulder, not the head; the BODY line ends near the hip, not the ribs.
   Each line must end ON its part (head centre; ribs / liver), at every holo size and for holo_f as well as holo_m.
3. The chip row overflows: "DOWN 1 of 3" runs past the plate's right edge (x 519-605, plate ends ~578 at 1920 wide). Chips
   wrap to a second row or shrink - nothing crosses the plate edge, on either side, with the busiest set (HEAD HURT, BODY
   HURT, FEINT READY, DOWN n of 3, TIRED).
4. The figure is small (head to mid-thigh, ~120 px tall). Make it as big as the plate allows without covering the name or
   the numbers - the numbers sit beside the part they describe.

## Do
Fix 1-4; add checks to tests/fight4_holo_check.gd (or wherever HOLOHUD1 put its HOLO line): `HOLO hurt_lit=1` (the hurt
part's mean colour differs from the calm part's by a clear margin, sampled from the drawn figure or the part's modulate),
`lines_on_part=2` (each line end inside its part's mask box), `chips_inside=1` (every chip rect inside its plate, busiest
set, at 1920x1080 and his 1920x945). Stills via tools/holohud_still.gd: calm, head hurt, body hurt, busiest chips, women;
OPEN each, zoom the plate, copy to ops/previews/s596_holohud2/.

## Feedback loops
None (a readout). Same seed, same log before and after.

## Not allowed
No rules edit, no ring / life / pictures code (Fight4Ring.gd, Fight4Life*.gd: THINKLIFE2's; assets/fight4/women: WOMENART2 is
rendering now). No new styling layer (HUDFX METHOD: the look pick Q-S294-373 is open) - Kit tokens only. Godot only via
`python ops/Tools/godot_slot.py run --who HOLOHUD2 -- <cmd>`. No export, no questions.

## Contract
- OWNS: scripts/ui/fight4/Fight4Hud.gd, Fight4Holo.gd, scripts/ui/BodyHolo.gd (tint / anchors only), tests/fight4_holo_check.gd,
  tools/holohud_still.gd, ops/previews/s596_holohud2/, docs/HOLOHUD2_RESULT.md
- REGRESSION: `TESTS="fight4_screen_test fight4_she_test fight4_career_test fight4_rules_match_test result_tabs_test" JOBS=2 sh
  tools/run_tests.sh` failures=0 (the screen test's think fix landed in 4761239e6)

## End
docs/HOLOHUD2_RESULT.md (before / after zooms, pass lines). Last line `HOLOHUD2 DONE`. `git pull --rebase`, commit your paths
by pathspec, push, stop.
