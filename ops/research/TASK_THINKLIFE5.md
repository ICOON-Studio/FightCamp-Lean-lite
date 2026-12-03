# THINKLIFE5 - the waiting fighters, round 5: feet that travel + the wait's marks and timing (S596)

Kind: animation (rig renders) + build. Model: claude-opus-5-5. Discipline: boxing (fight4 in the .exe). Read first:
ops/research/WORKER_S566.md, this brief, docs/THINKLIFE4_RESULT.md WHOLE (section 7 is this task), docs/THINKLIFE3_RESULT.md
section 6, ops/previews/s596_thinklife4/r3_*.critic.md, docs/EXCHFLOW1_RESULT.md (it changed the exchange start - build on it),
tools/pics2d_life.gd + pics2d_life_rig.gd, scripts/ui/fight4/Fight4Life.gd, tools/video_critic_frames.py.
START ONLY AFTER EXCHFLOW1 HAS LANDED (THINKLIFE4's films were spoiled by EXCHFLOW1 editing the screen in the same checkout).

## METHOD (S596, THINKLIFE4 -> this round)
The takes are now credited ("nothing floats", contact shadows, one-hand paw, knee bend); heel work is 2-4 px at the men's
~200 px screen height and cannot carry the feet. What the critic still reads is TRAVEL and SCHEDULING: feet that never leave
their marks for 8-10 s, a two-mark toggle, both men snapping home in the same 125 ms. This round may change both the takes and
the wait's plan in Fight4Life (marks and timing) - not the exchange (EXCHFLOW1's) and not the HUD.

## Do (in order, one change at a time, film after each)
1. FEET THAT TRAVEL: an in-place shuffle in the out-fighter's second take (a foot lifts <= 1 cm, moves 4-6 cm, the other
   follows, back by the seam) and a creep-and-drag forward in the pressure fighter's (lead foot slides 5-8 cm, rear drags after).
   LIFE_PIN caps stay.
2. MORE THAN TWO MARKS: the wait's position for each man drawn from 4-5 marks (a small drift around the ring centre, ring edge
   respected), never toggling A-B-A-B; a man's next mark depends on where the other is (keeps range, circles off).
3. NO SHARED SNAP HOME: the two men's returns to guard never start in the same 250 ms; each beat starts from the live pose (the
   end of the last take) where a take allows it.
4. LONE MOVES: paws and feints at least 1 in 3 of the plan's lone moves (the critic: "no lead-hand paw").
5. Re-film (tools/pics2d_life_film.gd, 20 s, men + women, critic at --fps 8), score with tools/video_critic_frames.py and the same
   brief. BAR 7/10 idle life, feet and ground 6+. Up to three rounds; check every quoted number on a frame. If 7 is not reached,
   say so with the critic's words and stop - the next step then goes to the owner (the men's screen size is his HUD look pick,
   Q-S294-373).

## Feedback loops
A man's mark depends on the other's mark -> the other answers -> ...: cap = one answer per lone move, and the marks are drawn
inside a fixed range band (no drift to the ropes). One-rep trial first.

## Not allowed
No exchange pictures or exchange playback (EXCHFLOW1's), no HUD, no cards, no rules, no new visual effects layer (HUDFX METHOD).
One render at a time via godot_slot. Nothing on his monitors; Godot only via
`python ops/Tools/godot_slot.py run --who THINKLIFE5 -- <cmd>`; never while ArcheAgeChronicles runs.

## Contract
- OWNS: tools/pics2d_life*.gd/.py, assets/fight4/men/life/, assets/fight4/women/life/, scripts/ui/fight4/Fight4LifeData.gd,
  Fight4FeetData.gd, Fight4Shadows.gd, Fight4Life.gd (the wait's marks and timing), tests/fight4_life_check.gd,
  ops/previews/s596_thinklife5/, docs/THINKLIFE5_RESULT.md
- REGRESSION: `TESTS="fight4_screen_test fight4_she_test fight4_career_test fight4_rules_match_test" JOBS=2 sh tools/run_tests.sh`

## End
docs/THINKLIFE5_RESULT.md (each round's scores and notes, what changed, pass lines, films). Last line `THINKLIFE5 DONE`.
`git pull --rebase` (never --autostash), commit your paths by pathspec, push, stop.
