# THINKLIFE3 - the waiting fighters, round 3: a working video critic again, then 7/10 (S596)

Kind: tool + animation + build. Model: claude-opus-5-5. Discipline: boxing (fight4 in the .exe). Read first:
ops/research/WORKER_S566.md, this brief, docs/THINKLIFE2_RESULT.md WHOLE ("Video critic - BLOCKED" and "Not done / next"),
docs/THINKLIFE1_RESULT.md, ops/research/TASK_THINKLIFE1.md (the owner's "make it look real" section),
ops/previews/s596_thinklife/critic_round1.md (what Gemini judged and how it was briefed).

## Why
The owner: "the fighters do need to be alive when player thinks"; "ok but make it look real , the fighters as i asked can hop
while player thinks etc". THINKLIFE2 built steps, reactions, boot shadows and tired tempo, but could not be scored: agy.exe is
gone from the PC and the Gemini API key answers 402 (no credit). Gemini scored round 1 at 4/10.

## Do
1. A VIDEO CRITIC WE OWN: tools/video_critic_frames.py - takes an .mp4 and a brief .md, extracts frames with ffmpeg (e.g. 4
   a second over the clip, plus contact sheets of 3x3 for the overview), and runs a fresh `claude -p --model claude-opus-5-5`
   (`%USERPROFILE%\.local\bin\claude.exe`, allowedTools Read Write Glob, add-dir the frames folder) that opens the frames and
   writes <film>.critic.md: score /10 per item, what it sees with timestamps, what takes it to 10/10. It never sees our own
   notes or earlier scores. Prove it on THINKLIFE1's film (round 1 was 4/10 from Gemini): the new critic must name at least
   two of Gemini's faults on its own (feet bolted, no micro-steps, no reaction, no shadows) - if it cannot see them, say so.
2. Score THINKLIFE2's films (ops/previews/s596_thinklife2/think2_men.mp4, think2_women.mp4). BAR: idle life 7/10.
3. Then fix what the critic and THINKLIFE2 list, most important first:
   a. THE STEP'S CUT: a click mid-step must not jump the men up to 0.35 m - the plan starts from where they stand, or the
      step finishes in 0.15 s before the plan's first picture.
   b. CIRCLING: the out-fighter circles - a one-man side-step layer from the clips in C:\Users\user\Downloads
      (Boxing_Side_Step_Walk / Medium_*_Side_Step; check what is there first) on our rig, both sets.
   c. THINKLIFE1 item 4: the women's pre-bout picture shows for one frame.
4. Re-film (tools/pics2d_life_film.gd, same 20 s), re-score; up to three rounds. Check every number the critic quotes on a frame.

## Not allowed
No change to the exchange itself, the HUD, the cards. WOMENART2 renders the women's exchange runs now: your renders go only to
life/ folders and new one-man step / side-step runs; one render at a time (godot_slot). Nothing on his monitors; Godot only via
`python ops/Tools/godot_slot.py run --who THINKLIFE3 -- <cmd>`; never while ArcheAgeChronicles runs. No questions.

## Contract
- OWNS: tools/video_critic_frames.py (new), scripts/ui/fight4/Fight4Ring.gd, Fight4Life.gd, Fight4LifeData.gd, Fight4Shadows.gd,
  Fight4FeetData.gd, tools/pics2d_life*.gd/.py, assets/fight4/men/life/, assets/fight4/women/life/ (+ new one-man runs),
  tests/fight4_life_check.gd, ops/previews/s596_thinklife3/, docs/THINKLIFE3_RESULT.md
- REGRESSION: `TESTS="fight4_screen_test fight4_she_test fight4_career_test fight4_rules_match_test" JOBS=2 sh tools/run_tests.sh`
  (the screen test's only known failure tonight: the women's red_clinch picture, WOMENART2's)

## End
docs/THINKLIFE3_RESULT.md (the critic tool and its proof, each round's score and notes, what changed, pass lines, films).
Last line `THINKLIFE3 DONE`. `git pull --rebase` (never --autostash), commit your paths by pathspec, push, stop.
