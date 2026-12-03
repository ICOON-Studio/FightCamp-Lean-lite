# EXCHFLOW2 - the exchange flows, round 2: chained punches as one scene, Close pictures, no freeze around the exchange (S596)

Kind: screen + pictures (Godot, scripts/ui/fight4 + the fight4 picture sets). Model: claude-opus-5-5. Discipline: boxing (fight4).
START AFTER THINKLIFE5 HAS COMMITTED (it owned the screen; one worker films / edits the fight screen at a time - S596 memory).
Read first: ops/research/WORKER_S566.md, this brief, docs/EXCHFLOW1_RESULT.md WHOLE (sections 2-4: what remains), docs/THINKLIFE5_RESULT.md
section 5 (the loop through the commit), ops/previews/s596_exchflow1/films/after.critic.md, ops/research/GDSCRIPT_TRAPS.md.

## Prior research
- EXCHFLOW1 (S596): flow 2 -> 3, overall 2 -> 3/10 (fresh Opus frame critic). Biggest jump 126 -> 77 px; the 77 px left is the cut
  between two chained LANDED punches (the man hit is mid-reaction at the cut, in guard on the next run's frame 1).
- THINKLIFE5 (S596): idle 5 / feet 5. The critic, every round: "both men freeze before the exchange ... during IRON IS CHOOSING";
  "Keep the idle running until the first punch frame"; "Run the idle from the first frame after an exchange ends. No hold."; a man hit
  hard should wait hurt.
- `python ops/Tools/prior_research.py exchange combo scene layers` before you start; say which study each step follows.

## What would a human do?
An animator cuts a combination on the impact, not after the retraction, and carries the hit man's reaction into the next punch: the second
punch meets a man still recoiling. Fight games blend the idle straight into the wind-up (no hold) and play a hurt idle after a big shot.

## Prefab check
No new asset packs: the pictures are our own renders (tools/pics2d_*, the layer sets). The missing Close pictures are rendered from our rig
the same way the other ranges were (the EXCHFLOW1 tools name the scripts).

## Do
1. CHAINED LANDED PUNCHES AS ONE SCENE: build the second landed punch of a chain from the layers with the hit man's reaction carried on (the
   way trades are drawn), or cut at 50-60% retraction. Bar: the biggest jump between two drawn pictures under 50 px for both sets
   (tools/exchflow_trace.py + exchflow_jumps.py, same seed as EXCHFLOW1).
2. CLOSE PICTURES for the missed jab and the missed body jab (both colours, men and women) so a Close miss no longer borrows the Mid picture.
3. GLOVE CHECK ON TRADES: extend tools/exchflow_frames.py heads to the composed trade steps; HEADS offenders=0 across pair runs AND trades.
4. NO FREEZE AROUND THE EXCHANGE: the wait loop runs until the first punch frame and restarts on the first frame after the exchange ends;
   a man who took a big shot waits hurt (the loop's state read from G at its start, not only at the wait's start).
5. Film + critic exactly as EXCHFLOW1 (tools/fight4_still.gd film, 18 s, seed 77, fixed camera, hidden desktop; tools/video_critic_frames.py,
   a FRESH Opus critic, the same brief). Bar: flow 5, overall 5 (from 3). Up to 3 rounds; check every critic claim on the frames.
NOT here: the men's size and spacing on screen (THINKLIFE5 step 1) - that is the owner's HUD look pick (board Q-S294-373). Do not change
Lay.spots / the men's scale.

## Feedback loops
A shorter cut -> the next run starts on a mid-reaction frame -> a bigger jump at the run's start: cap = the jump bar (under 50 px) measured
on every cut. A running wait loop into the punch -> the punch's frame 1 must accept any loop pose: cap = the walk-in blend EXCHFLOW1 built,
checked by FLOW guard_frames=0. One-rep trial first: one chained landed combo, traced, before the full set.

## Not allowed
No rules files (IRON1 / CARDS2), no turnap files, no proto/ pages. Godot only via `python ops/Tools/godot_slot.py run --who EXCHFLOW2 -- <cmd>`,
renders on the hidden desktop, nothing on his monitors. No renders while ArcheAgeChronicles runs. No questions.

## Contract
- OWNS: scripts/ui/fight4/Fight4Ring*.gd, Fight4Show.gd, Fight4Screen.gd, Fight4Life*.gd (the wait-loop hooks only), the fight4 picture
  folders for the new Close renders, tools/exchflow_*, tests/fight4_flow_check.gd, ops/previews/s596_exchflow2/, docs/EXCHFLOW2_RESULT.md.
  Every script under 500 lines.
- REGRESSION: `TESTS="fight4_screen_test fight4_she_test fight4_career_test fight4_rules_match_test" JOBS=2 sh tools/run_tests.sh` all PASS
  (after a re-import); `tools/exchflow_frames.py heads` offenders=0.

## End
docs/EXCHFLOW2_RESULT.md (jumps before / after, heads, the film table, the critic's claims checked, a plain paragraph for the owner).
Last line `EXCHFLOW2 DONE`. `git pull --rebase` (never --autostash), commit by pathspec, push, stop.
