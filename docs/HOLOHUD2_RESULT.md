# HOLOHUD2 - the holo fighter, round 2: the hurt part shows, the lines end on the part, the chips stay in the plate (S596)

Brief: ops/research/TASK_HOLOHUD2.md (the main session on HOLOHUD1's still holohud_b_head_shot.png). Worked in the main
checkout. No rules file, no ring / life / pictures code, no women's assets touched; Kit colours only.

## What was wrong, what changed
1. **The hurt part did not show** (HEAD 71 / 122 hurt, the head still blue but for a speck). The side holo's figure is now
   `Fight4Holo.HoloFig` (BodyFigure with its own spot colour): a part under the rules' hurt line is lit WHOLE in its band's
   colour - amber (Kit.ORG) in the hurt band, red (Kit.RED) under it - at 0.92, not 0.45. The lit boxes (`Fight4Holo.LIT`)
   cover the whole head (skull, face, neck) and the whole torso (each rib side half of it, ribs to belly), handed to the
   shader as the figure's spots; the baked anchors are kept for the part boxes. A calm part stays the holo's own blue; a hit
   still flashes. Both holo_m and holo_f.
2. **The lines ended on the shoulder / hip.** They did end on the parts - but were drawn UNDER the figure (Fight4Holo's own
   _draw, the figure is its child), so the last part of each line vanished in the body. The lines are now a child drawn OVER
   the figure, with a dark edge, and end on a dot: HEAD at the head box's centre, BODY at the torso box's centre (ribs /
   liver). `line_of(part)` gives the line, the test reads it.
3. **Chips ran past the plate** ("DOWN 1 of 3" at x 519-605). Fight4Hud lays the chips itself now (`flow_chips`): rows of
   the text side's width (374 px), bottom row ending at y 180 of the plate, STAMINA nearest the outer edge on both sides.
   The brief's busiest set (STAMINA, GUARD, HEAD HURT, BODY HURT, TIRED, FEINT READY, DOWN) fits in two rows; a set that
   would need a third row (the same + HOLDS) takes the plate's full width and the figure's column stops above it, so no chip
   ever crosses the plate edge or covers the figure.
4. **The figure was small** (~120 px). The column runs the plate's whole height on its ring side: 150 x 176 px, the figure
   262 px tall shown head to mid-thigh (~1.4x). The name, the HEAD / BODY rows (y 52 and 78, beside the part) and the chips
   keep to the text side (Fight4Hud.TEXT_W 374).

## Files (lines)
- 428 scripts/ui/fight4/Fight4Hud.gd
- 257 scripts/ui/fight4/Fight4Holo.gd
- 281 tests/fight4_holo_check.gd
- 221 tools/holohud_still.gd
- Σ 1187
- scripts/ui/BodyHolo.gd - not changed (the lit boxes live in Fight4Holo, so no other body view changes)

## Pass lines
- tests/fight4_screen_test.gd (through tests/fight4_holo_check.gd) ->
  - `HOLO hurt_lit=1 lines_on_part=2 chips_inside=1 (head calm 5daad6 hurt b68093 d=0.47, body calm 2975a8 hurt 9f687f d=0.49; lines checked 52, 0 off; chips checked 93, 0 out; busiest at { 1080: 0, 945: 0 })`
    - hurt_lit: the part's mean colour as drawn (the holo's own pixels in the part's box, the spot colour mixed at the
      shader's mean weight) hurt v calm, both must be > 0.3 apart.
    - lines_on_part: each line's end inside its part's box, both sides, at every lead (52 checks).
    - chips_inside: every live chip inside its plate and off the figure at every lead; the busiest set (7 chips) and the
      busiest + HOLDS (8) on both plates of a throwaway HUD, at 1920x1080 and at his 1920x945.
  - `HOLO sides=2 bars=0 checks=13 bad=0 pulses=31 figure=holo_m,holo_m`, `HOLO women figure=holo_f,holo_f checks=3 bad=0`
  - `FIGHT4_SCREEN failures=1`: the one failure is `women's bout: runs with frames not found: red_clinch` - the women's
    clinch frames are not on disk yet (assets/fight4/women: WOMENART2 is rendering them now, Fight4Pics.gd asks for them).
    Not this task's files. (A first run on a RED PC, CPU 100%, also failed THINKLIFE's `think loop (men)` timing check; it
    passed on every later run.)
- `TESTS="fight4_screen_test fight4_she_test fight4_career_test fight4_rules_match_test result_tabs_test" JOBS=2 sh tools/run_tests.sh`
  -> PASS fight4_she_test, fight4_career_test, fight4_rules_match_test, result_tabs_test; fight4_screen_test only the
  red_clinch line above.
- Feedback loop: none (a readout); the screen test's same-seed control arm (SOUND_OFF / women's bout) plays the same log.

## Stills (hidden desktop, tools/holohud_still.gd; each opened and the plates zoomed)
ops/previews/s596_holohud2/
- holohud_a_lead.png - calm: both holo_m blue, lines on head and torso dots; zoom_after_calm_right.png
- holohud_b_head_shot.png - Silk's head 53 / 122 under the hurt line: the whole head and neck lit red, HEAD red, line on the
  head. Before / after: zoom_before_head_shot.png (HOLOHUD1: blue head, a speck) / zoom_after_head_shot.png
- holohud_c_body_hurt.png - Silk's body 33 / 65 (head fine): the whole torso amber, BODY red, the line on the ribs;
  zoom_after_body_hurt.png
- holohud_d_busiest.png - the busiest set on both plates, two rows each inside the plate (zoomL / zoomR)
- holohud_d2_busiest_holds.png - + HOLDS: the plate's full width, the figure stops above the chips (zoomL / zoomR)
- holohud_e_women_career.png - Lucy v Maria: both holo_f, lines on head and torso; zoom_after_women_left.png
- holohud_f_result_cost.png - the result page's WHAT IT COST still draws holo_f for Lucy

## Notes
- No export (the main session exports). The green core glow on a worked but not hurt torso (the right holo in c) is
  HOLOHUD1's BodyTrack core colour, kept: it warms before the hurt line, the lit amber / red starts at it.

HOLOHUD2 DONE
