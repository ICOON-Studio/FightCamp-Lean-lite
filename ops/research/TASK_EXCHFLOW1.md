# EXCHFLOW1 - the exchange plays as one flowing action: no statue between punches, no snap to stance, no glove through a head (S596)

Kind: build (screen pacing) + picture fixes. Model: claude-opus-5-5. Discipline: boxing (fight4 in the .exe). Read first:
ops/research/WORKER_S566.md, this brief, docs/FILMANIM1_RESULT.md (Step 2 "flow" and the Step 3 gap table), docs/THINKLIFE3_RESULT.md
section 6 item 5, docs/WOMENART2_RESULT.md, scripts/ui/fight4/Fight4Show.gd + Fight4Ring.gd + Fight4Screen.gd (~line 411: the
beat wait), tools/video_critic_frames.py (our critic; agy and the Gemini key are dead).

## Why
The owner: "keep improving animations ... make it look real". The video critics keep naming the same exchange faults: between two
punches of one combination the pictures give 1 guard frame PLUS the screen's wait (`ring._wait`, "0.4-0.9 s statue freezes"); after
the exchange the men snap back to the stance; at times a glove passes through a head; the uppercut at Close reads short.

## Do
1. FLOW: a chained punch starts at its run's frame 1 (skip the guard frame 0) and the screen does not wait between punches of one
   combination - the wait stays between exchanges and before the answer. Measure guard frames between chained punches: target 0.
2. NO SNAP TO STANCE: the exchange's last picture walks back to the stance over its own frames (or the stance picture nearest the
   end pose) - never a one-frame jump. Measure the biggest jump in pixels between two drawn frames across a bout (both sets).
3. GLOVE THROUGH A HEAD: find every run where a glove overlaps the other man's head mask on a non-contact frame (a frame check over
   assets/fight4/men + women, using the layer masks); list them; re-render the offenders with the head-clear gate, or swap the
   offending frames. Uppercut at Close: re-time so the contact frame reaches the chin.
4. FILM + CRITIC: tools/fight4_still.gd film (FILMANIM1's 18 s, seed 77, fixed camera) before and after, scored with
   tools/video_critic_frames.py (a brief on the exchange: flow, contact, reactions, return to guard). Check every claim on a frame.
   Report the score; no bar is set for this round (FILMANIM1's after was 2.5/10 from Gemini; the new critic is a different judge,
   so score BEFORE and AFTER with it).

## Not allowed
No rules, HUD, cards or the waiting loop (THINKLIFE4 owns Fight4Life* / Fight4Shadows / Fight4FeetData / life renders). No new
visual effects layer (HUDFX METHOD: the look pick Q-S294-373 is open) - hit-stop and shake wait for it. One render at a time via
godot_slot. Nothing on his monitors; Godot only via `python ops/Tools/godot_slot.py run --who EXCHFLOW1 -- <cmd>`.

## Contract
- OWNS: scripts/ui/fight4/Fight4Show.gd, Fight4Ring.gd (exchange playback only; not the waiting loop), Fight4Screen.gd (the beat
  wait only), re-rendered exchange runs in assets/fight4/men + women (+ layers, via the pics2d tools and pics2d_women_set.py,
  layerdata_roots.py --write after), tools/ ADDITIONS (the frame check), tests/fight4_flow_check.gd (new, one call line in
  tests/fight4_screen_test.gd), ops/previews/s596_exchflow1/, docs/EXCHFLOW1_RESULT.md
- REGRESSION: `TESTS="fight4_screen_test fight4_she_test fight4_career_test fight4_rules_match_test" JOBS=2 sh tools/run_tests.sh`
  (re-import before any film or test after new pictures)

## End
docs/EXCHFLOW1_RESULT.md (guard frames before / after, biggest jump before / after, the glove-head list and what was done, critic
before / after, pass lines). Last line `EXCHFLOW1 DONE`. `git pull --rebase` (never --autostash), commit by pathspec, push, stop.
