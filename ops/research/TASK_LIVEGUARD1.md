# LIVEGUARD1 - fighters that never stand still: guard loops, phase A = the loops and their proof, nothing installed (S600)

Kind: animation takes + renders (PC, GPU). Model: claude-opus-5-5. Discipline: fight animator who renders 2D pictures from a 3D rig.
Read first, whole: `docs/REFVIDEO1_RESULT.md` (the study of the owner's reference video: gap 1 and proposal 1 are this task),
`docs/GROUNDLOCK1_RESULT.md` (its critic: "the shared, static guard pose for the upper body" is the most robotic thing),
`docs/CASCREFINE1_RESULT.md`, `ops/research/topics/hit_reactions.md`, `ops/research/topics/footwork.md`, and the METHOD lines in
NEXT_SESSION_PROMPT.md (NATURAL, THINKLIFE3: the waiting fighters are fixed in the TAKES; no new beat / timer / offset layer in
Fight4Life / Fight4Ring).

## The owner's words (5 Dec 2026)
"we need this quality , the fight and movement and camera is spotless" (https://www.youtube.com/watch?v=dolDGF70kAk). The same day,
on the last batch of re-rendered hit pictures: "on this sequence the red fighter has broken animations", "wtf are this twisting !!!"
(that batch was rolled back, HITBACK1). So: his eye sees every pose. Nothing of this task is installed before he has seen it.

## Phase A (this task): the loops, proven on film, NOT installed
1. Pick or author 4 guard loops per man from what is on disk (the Animo idles, Mixamo Bouncing_Boxing_Idle and the other boxing
   idles in his Downloads, our Cascadeur): BOUNCE (fresh), SWAY (head off the line), SHELL (after being hit, hands tight), TIRED.
   Each 0.8-1.4 s, loops with no pop, feet planted or stepping in place (no skate), the gloves and shoulders never still, the man
   FACING his opponent the whole loop (no turned back, no crossed legs, no kneel). Both colours, mirrored correctly.
2. Render each loop with the game's ring camera at 1024 px at Long, Mid and Close, into its OWN out dir (the renderer wipes its out
   dir: one dir a range). Feet through `tools/ground_lock.py` as GROUNDLOCK1 did.
3. PROOF, all opened by you: (a) a contact sheet per loop, every frame, both men, flipped as the page shows them; (b) a 12 s film
   from the fixed side camera of both men waiting in the ring on two DIFFERENT loops out of phase, beside the same 12 s of today's
   guard bob (before / after, the same tool, the same camera); (c) one join test: today's `blue_jab_landed_r2` run played from a
   loop frame and back into a loop frame - where does it snap, by how many px (print the numbers).
4. Write `docs/LIVEGUARD1_RESULT.md`: the takes chosen and why (name the clip and its licence), the loop lengths, drift px, the
   snap numbers, the frames list, and PHASE B's plan (every run re-rendered to start and end on a loop frame; reactions that end
   inside a loop; what the screen then needs - a loop picker in ONE place, no timers) with its size in runs and hours.

## NOT in phase A
No file under proto/twohands/img, assets/fight4, scripts/ or tests/ changes. No table is edited. Nothing is shipped to the page or
the .exe. The proof goes to the owner first; phase B is a new task after his word.

## OWNED FILES
docs/LIVEGUARD1_RESULT.md, docs/liveguard1/ (contact sheets as jpg, under 300 KB each), ops/previews/s600_liveguard1/ (films and
renders, not in git), new take files under the folder CASCREFINE1 used for its takes (say which), tools/liveguard_*.py|gd if a
helper is needed. Worktree: an existing seeded one that is free (ask `git worktree list`; do not create a new one - E: is near its
20 GB floor), branch `liveguard1` off origin/main.

## Test command
None changes game code. Parse-check any new tool (`--check-only` through godot_slot). The proof is the sheets and the film.

## Contract
- OWNS: the files above
- RED_TEST: none (no game code); the before film shows today's held guard
- REGRESSION: `git status` shows no change under proto/twohands/img, assets/fight4, scripts/, tests/
- VISUAL: the contact sheets and the before / after film, opened by you; a man who shows his back, crosses his legs or kneels in
  any frame = that loop is rejected

## Prior research
`python ops/Tools/prior_research.py guard idle loop stance`: R121_UNDISPUTED_ANIMATION.md (stance and idle are the biggest clip
family), THINKLIFE1-4 results (why schedule layers failed), GROUNDLOCK1 and CASCREFINE1 (the tools and their traps). Say which
verdict each choice follows.

## What would a human do?
An animator picks the idle that already looks like a boxer waiting, trims it to a clean loop, checks the feet and the facing on
every frame, and shows the director two men breathing in the ring before touching a single punch.

## Prefab check
On disk first: the bought Animo pack (watch the take's preview before choosing it), 487 Mixamo clips in his Downloads (263 boxing).
No purchase. Name each clip's licence in the result.

## Feedback loops
None in the rules. In the pipeline: a loop that drifts feeds the join snap (the run starts further from the loop frame) - cap:
drift under 3 px at 480 units over the loop, measured. One-rep trial: ONE loop, one colour, one range, sheet opened, before the rest.

## PC rules
Godot only through `python ops/Tools/godot_slot.py run --who LIVEGUARD1 -- ...`; windowed renders only on the hidden desktop
(`python tools/hidden_desktop.py run ...`), never two at once; the watchdog before each heavy job (RED = wait); CPU under 84 C.
Nothing opens on the monitors: pictures and films are opened with the file tool (films as frames). Cascadeur and Blender headless
or hidden only. No .exe export.

## Acceptance
Four loops a man rendered at three ranges, the sheets, the before / after film, the join numbers and the phase B plan, committed
by pathspec and pushed on branch liveguard1 (docs + tools only), NOT merged. End with LIVEGUARD1 DONE or LIVEGUARD1 FAILED: <reason>.
