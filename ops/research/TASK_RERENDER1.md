# RERENDER1 - ONE re-render of every landed punch: the man hit at real-film size, every run starting and ending on a live guard loop (S601; launch ONLY on the owner's word on Q-S294-400 AND Q-S294-401)

Kind: animation render + install (the card fight's pictures, both homes). No rule changes.
Model: claude-opus-5-5.
Discipline: boxing animation - a 2D picture pipeline rendered from our 3D rig.
Why (METHOD, quote it in the result): EVERY ANIMATION TASK IS MEASURED AGAINST REAL FILM (docs/REFHIT1_RESULT.md, tools/refhit_*.py).
Owner (5 Dec): "fix all those to match their level you have footage to compare and reference now"; on the rolled-back batch: "fix
the right hands wtf are this twisting !!!"; "compare your animations with the videos".
This is phase B of TWO finished proofs, done as ONE pass so no run is rendered twice:
- LIVEGUARD1 phase A (docs/LIVEGUARD1_RESULT.md): four guard loops (bounce, sway, shell, tired); today's runs would snap 9-26 px out
  of a loop, so every run must start and end on a loop frame.
- MOVEPUNCH1 phase A (docs/MOVEPUNCH1_RESULT.md, tools/movepunch_react.gd): the hit man by HitBlend + noturn + lead-in + PlantKeep;
  head travel jab 0.40-0.65, cross 0.54-0.82 head widths (film 0.3-1.0; today 1.29 / 2.05), trunk turn <= 13.5 deg.
If the owner answered "Bigger reactions first" or "More movement first", his words and the new presets are written here by Claude
before the launch: ________.

## Decided by Claude (say so in the result)
1. RENDERER: add `blend=` / `lead=` (HitBlend, noturn, PlantKeep, the lead-in) and the loop entry / exit (LoopBlend) to
   tools/pics2d_anim_react.gd. With the options absent NOTHING changes: prove it again (0 px over 30 pictures against the installed
   runs) before any new run.
2. LOOPS AND RUNS ON THE SAME SPOT per man and range (LIVEGUARD1's finding: the page's POS table and the loop renders disagreed).
3. TIERS: light, heavy, crit (crit = about 1.2x heavy, head travel at the film's top: jab 0.8, cross / uppercut / hook 1.0 head
   widths). Families: every landed reaction the game ships today, 2 sides x 3 ranges; plus the 24 loop runs. About 270 + 24 runs.
4. KNOWN DEFECTS TO FIX IN THIS PASS, not after: the Close loops' lead boots touch or overlap (LIVEGUARD1 "Known defects"); the
   Mid rear-uppercut puncher's boots overlap from -80 to 0 ms (MOVEPUNCH1 notes); the heavy cross peaks at +200 ms (film
   100-170): bring it inside or say why not. The straights' 13-35 deg FACE turn stays (the face, not the trunk) unless a sheet
   shows it reads as turning away.
5. GATES PER RUN, a failed run is re-rendered, NEVER installed: trunk turn < 15 deg, boots held from the first picture (slide
   <= 12 mm, 0-2 px), no crossed legs, nobody kneels (knee >= 0.30 m over the boot), nobody shows his back, the glove ON the head
   or body at the contact picture (gap <= 2 px), tools/movepunch_measure.py inside the film ranges, ground_lock dry, the liveguard
   join <= 15 px at the best frame.
6. CONTACT SHEETS PER FAMILY, opened by you at full size BEFORE anything is installed (memory S600: a re-render is merged only
   after its sheets are opened; GROUNDLOCK1's men turned their backs and it was merged unseen). Then a film on the FIXED SIDE
   CAMERA from ONE tool: today's exchanges, then the new ones, the same exchanges.
7. STOP POINT: after the sheets and the film, STOP. Print RERENDER1 SHEETS READY and wait: Claude opens every sheet, sends the
   film to the owner, and only then says "install". Install = both homes (web first, then the .exe), the tables and POS data
   through tools/layerdata_io.py (never edit one half of a Fight4LayerData / Fight4FeetData pair by hand), a headless import, tests.
8. ONE FILMER: you are the only worker who renders or films the fight screen. One Godot job at a time through
   ops/Tools/godot_slot.py, windowed only on the hidden desktop, the watchdog GREEN before each run; on RED stop and say so.
   About 75 s a run: 6-7 hours. The owner may be playing: if he says the PC lags, pause.

## OWNED FILES
tools/pics2d_anim_react.gd (the new options only), tools/movepunch_*.py|gd, tools/liveguard_*.gd|py, tools/rerender1_*.py|gd (new),
docs/RERENDER1_RESULT.md, docs/rerender1/ (OUR frames only, each jpg under 300 KB), ops/previews/s601_rerender1/ (renders, films,
sheets with film rows; NOT in git); ON INSTALL ONLY: proto/twohands/img (the fight pictures), assets/fight4 (the same in the
.exe), scripts/ui/fight4/Fight4LayerData*.gd + Fight4FeetData*.gd and the page's layer / POS tables, tests/fight4_screen_test.gd
fixtures if frame counts move. Worktree: E:/FightCamp/wt/walk2b (seeded, imported), branch `rerender1` off origin/main; squash
before the merge if the branch history holds frame pictures.
NOT yours: the rules, the cards, the HUD, the overhand runs (they wait on Q-S294-393), the walk takes.

## Test command
TESTS="fight4_screen_test fight4_she_test fight4_overhand_runs_test fight4_rules_match_test file_limits_test" JOBS=2 sh tools/run_tests.sh

## Contract
- OWNS: docs/RERENDER1_RESULT.md, tools/pics2d_anim_react.gd, tools/rerender1_gate.gd
- RED_TEST: tools/rerender1_gate.gd (red on today's installed runs: head travel 1.29 / 2.05 head widths, trunk turn 32-66 deg)
- REGRESSION: tests/fight4_screen_test.gd, tests/fight4_she_test.gd, tests/fight4_overhand_runs_test.gd, tests/file_limits_test.gd
- VISUAL: every family's contact sheet and the film's frames opened by you, then by Claude, then the owner's eye; a man who shows
  his back, crosses his legs, kneels or turns over 15 deg = that run is rejected
(The other owned files are listed under OWNED FILES.)

## Feedback loops
None: pictures. They read the game's results and change no rule or number.

## Prior research
python ops/Tools/prior_research.py hit reaction guard loop re-render (run it). Followed: docs/REFHIT1_RESULT.md (the film numbers),
docs/MOVEPUNCH1_RESULT.md + docs/LIVEGUARD1_RESULT.md (the two proofs and their phase B plans), HITBACK1 / GROUNDLOCK1 (why the
last batch was rolled back), K51 (head first), memory: real film is the ruler (S600), open contact sheets before merge (S600),
motion not from stills (S600), blind same-tool films (S600), one filmer per screen (S596), before / after films on a fixed side
camera (S537).
## What would a human do?
An animator re-shoots the whole set in one session on one stage with one camera, checks every take on a contact sheet against
the reference before it goes to the editor, and never hands over a take he has not looked at.
## Prefab check
tools/movepunch_react.gd (HitBlend, noturn, PlantKeep, lead-in), tools/liveguard_loops.gd (LoopBlend, PlantBoth),
tools/liveguard_join.py, tools/movepunch_measure.py / _sheet.py / _film.py / _diff.py, tools/layerdata_io.py, ground_lock.

## Acceptance
The 0 px regression proof; every run through the gates (a table: run, each gate, pass); sheets per family and the film; STOP at
RERENDER1 SHEETS READY. After Claude's "install": both homes, the tests' own pass lines as `RESULT:` lines, the page version bumped
with a changelog line. Print RERENDER1 DONE or RERENDER1 FAILED: <gate>.
