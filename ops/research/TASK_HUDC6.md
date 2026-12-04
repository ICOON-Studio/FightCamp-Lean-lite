# HUDC6 - the fight screen round 6: one home for the booth, one place for what happened (S597)

Kind: UI, the .exe fight screen first, then the web page to match. Model: claude-opus-5-5.
START ONLY AFTER NARRATE7 HAS LANDED ON MAIN (it owns the booth's words; items 1-3 move the booth). Rebase onto it first.
Why: HUDC5 (b959847ef) landed; its fresh critic 5 (docs/hudc5/exe_critic5_review.md, 2f1f42c39): MATCH 7 / READ 6 - READ under the bar
of 7. The 12-point list to 10/10 there is the spec, with the changes below. His marks 01/02/03 answered; 06 and no-glow PARTLY.

## Decided by Claude (overrides the critic where they disagree)
- THE RINGSIDE CALL STAYS (owner S597, on the old "YOU LAND / 1 HIT / -12 HEAD": "make it like a speaker would say it 'hits him with the
  jab for ##'"). Critic item / fault 5 asks for the number first - keep his words, make the NUMBER the biggest thing in the call
  ("IRON HITS YOU WITH THE CROSS / FOR **7** TO THE HEAD": the 7 at the size of the old "-19"). Fight4Call.gd + fight4.html comboHit.
- THE NARRATOR SAYS LEADS: "Iron attacks" / "Next: Iron attacks" -> "Iron leads" / "Next: Iron leads" in F4Narrate.gd (:178, :228,
  :352 at 603d36331 - re-find after NARRATE7) and the narrate4.js twins, to match HUDC5's YOUR LEAD / IRON LEADS.
- THE BOOTH'S HOME, BOTH HOMES (NARRATE7 112122705 fixed the web booth on the LEFT with up to 5 lines at 40/28/22; critic 5 asks for
  top right, two lines): ONE home in both homes = TOP RIGHT under IRON'S PICKS, two lines always shown (the result headline with the
  big punch, then "Why:"); NARRATE7's other lines (NEXT: <WHO> - rule, the hurt-choice WHY, up to 5 lines) open on hover, and
  HISTORY on the H key - in the .exe too. That is NARRATE7's item 3 for the .exe (docs/NARRATE7_RESULT.md lists it): the words
  underneath already match; build its features into the .exe booth here.
- NO GLOW (owner S597): the hard red frame line instead of the haze is in. CORRECTED S597: the flat two-zone body is OUT - it replaced his
  muscle holo (his ruling since S353); HOLOFIX1 removes the FlatBody this run added and puts our holo everywhere.

## Do
1. Critic items 1-3: the booth's one fixed home top right (two lines, the full play-by-play on hover / H), one place for "what just
   happened" per moment, the CRIT slab its own fixed spot (the booth hides for its 0.7 s). Never two slabs on one side.
2. Item 4: the lead effect is a flat punch shape BEHIND the men in the leader's colour (his mark 06: "like a punch thrown to the
   direction"), hard edges, no glow.
3. Items 6-12: one-row hand (same height; narrower cards past 8), tile result words big, the defence strip names ONLY what the rules
   show (his first punch; the rest "?" tiles - today it leaks all three: a rules defect on screen, fix it first), verdict line names
   the man ("IRON MADE YOU MISS"), top bars in their own columns, the warning band off the ring, crit ticks behind the men or gone.
4. Fix fault 7 (booth and tiles disagree on the same beat): both read the same record.
5. The web page to match (fight4.html, the same items) - he tests the web page first (feedback: web page lags the .exe).
6. Stills at 1080 and 945, web and .exe, on the hidden desktop; BOUNDS 0 outside; fight4_screen_test + fight4_call_test green
   through godot_slot.py; the web checks (fight4_check, the page ring test). Version line + changelog (no apostrophes, node --check).
7. docs/hudc6/: before / after sheets beside the C mocks and critic 5's 10/10 drawing; docs/HUDC6_RESULT.md; a fresh critic brief
   (docs/hudc6/critic6_brief.md, writes docs/hudc6/critic6_review.md; MATCH + READ, his marks, the list to 10/10, drawn). Do not run it.

## OWNED FILES
scripts/ui/fight4/ (Fight4Hud*.gd, Fight4Booth.gd, Fight4Call.gd, Fight4CardArt.gd hand block), scripts/rules/fight4/F4Narrate.gd
(the attack -> lead words only), proto/twohands/fight4.html, proto/twohands/narrate4.js (the same words only), proto/twohands/f4_hand.js,
proto/twohands/version.js (one line), tests/fight4_screen_test.gd, tests/fight4_call_test.gd, docs/hudc6/, docs/HUDC6_RESULT.md.
NOT assets/fight4/men, Fight4Show.gd, Fight4RingRuns.gd, Fight4Pics.gd (the S596 session's GROUNDLOCK1 and KICKFIGHT1b work there).
Own worktree E:/FightCamp/wt/hudc6 off main. Commit by pathspec. Godot only through godot_slot.py; nothing opens on the monitors.

## Test command
python ops/Tools/godot_slot.py run --who HUDC6 -- <godot> --headless --audio-driver Dummy --path . --script res://tests/fight4_screen_test.gd

## Prior research
HUDC1-5 results and critics, look C mocks (docs/hudc*/), feedback_no_glow_s597, feedback_nothing_near_fighters_s562,
feedback_effects_not_text_s593, feedback_web_page_lags_exe_s597.

## What would a human do?
A UI lead gives every message one home and one size, and deletes the duplicates before adding anything.

## Prefab check
HUDC5's layout code and stills tools (tools/fight4_still.gd, hudc1_play.py).

## Feedback loops
None (layout).

## Acceptance
Items 1-7 in both homes, tests green, BOUNDS 0, sheets, the critic brief ready, pushed; print HUDC6 DONE.
