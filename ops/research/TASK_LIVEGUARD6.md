# LIVEGUARD6 - the waiting men, round 4: hop, step sideways, feint in and out - then PUT THEM IN THE GAME (S603)

Kind: animation round + install (takes re-keyed / re-cut, rendered, filmed, then installed in both homes).
Model: claude-opus-5-5. Discipline: boxing animation, the 2D picture pipeline from our 3D rig.
Worktree: E:/FightCamp/wt/walk2b, a NEW branch `liveguard6` off origin/main (LIVEGUARD5 is merged: 7191c289a).

## Why (his words, verbatim)
Q-S294-418 on round 3 (LIVEGUARD5's film, they step now): **"Yes, put it in"**; his review comment on the same film: "Looks fine".
His comment on the waiting men (6 Dec, 13:49): **"more hopping and a bit more lateral movement with hoping and feint ins and feint outs"**.
Earlier, round 1: "hoping while moving, hands slighting droping during fake and slips".

## Part 1 - round 4 (on film first, his eye before the install of round 4's extras)
1. HOP: a light bounce on the balls of the feet in the wait (both heels up, a small airborne beat now and then), not only knee bob.
   Real numbers first: read the hop rate and height on the real fight film with LIVEGUARD3's reader (tools/liveguard3_*.py).
2. LATERAL: side steps left and right (a step and a drag, both boots lifting in turn, NEVER a root slide - RINGMOVE1's trap), and a
   circling step. Sources we own: ActorCore (docs/ACTORCORE1_RESULT.md - E:/FightCamp/packs/actorcore, baked with
   tools/actorcore_bake.gd): Footwork Move 02 (steps 4 of 6 measures in the real range), Large Step Left / Right Dodge (lateral),
   Head Sway Left / Right; LIVEGUARD5's own step events; the Animo pack.
3. FEINT IN / FEINT OUT: a half step in with a shoulder / hand twitch, then back out (a feint with the feet), as events the chain
   plays like the step events; the hands dip a little on the feint (his round-1 note).
4. Keep round 3's gains (steps 8 a 10 s, head travel, stance, breath) - the same reader, before / after / real film, one tool,
   one camera (memory feedback_blind_same_tool_films_s600). Film to him (review_add + a board question) and STOP for his eye.

## Part 2 - INSTALL (his "Yes, put it in" covers round 3 now; round 4's extras after his eye on Part 1)
Find how the game plays the waiting men today in BOTH homes (the web fight page proto/twohands: the waiting loops / chain and its
picture tables; the .exe: scripts/ui/fight4 picture tables, Fight4Pics*.gd / Fight4LayerData*.gd, or the 3D fight's clips - read
the code, say which) and install round 3's takes there: render the runs, tables updated (only the waiting rows; every other row
byte for byte), the .exe and the page show the new waiting men. Pattern: ops/Tools/cascadeur/overhand1/install.py (how the
overhand runs went into both homes). Open the contact sheets before installing (memory feedback_open_contact_sheets_before_merge_s600).

## Contract
- OWNS: ops/Tools/cascadeur/liveguard6/**, tools/liveguard6_*.gd, tools/liveguard6_*.py, docs/LIVEGUARD6_RESULT.md, docs/liveguard6/**, and for Part 2 the waiting rows of the picture tables + their picture files (name each in the result)
- RED_TEST: tools/liveguard6_wait.gd reads hops and side steps a 10 s on today's take below the real film's band
- REGRESSION: `TESTS="fight4_flow_check fight4_replay3d_test palette_guard_test" JOBS=2 sh tools/run_tests.sh`
- VISUAL: the before | after | real film opened by you; contact sheets of the installed runs opened by you; one still of the .exe fight with the new waiting men

## Feedback loops
None in the rules (animation only). The chain picks events by its own clock: cap the events to the real film's rates (steps,
hops, feints a 10 s) so the men are not busier than real boxers.

## Prior research
docs/LIVEGUARD3/4/5_RESULT.md, docs/ACTORCORE1_RESULT.md, docs/RINGMOVE1_RESULT.md (no root slides), docs/REFHIT1_RESULT.md.
## What would a human do?
Watch the real men between exchanges, count hops, side steps and feints, then add each to the take at those rates.
## Prefab check
ActorCore footwork and dodges (bought, on disk); our step takes; the Animo pack.

## Rules
Windowed Godot only on the hidden desktop through ops/Tools/godot_slot.py; one windowed render at a time; the watchdog before each
render (RED = wait); nothing opens on the monitors; files you watch with the file tool. Commit by pathspec after each step, push
the branch; never merge. End with docs/LIVEGUARD6_RESULT.md and LIVEGUARD6 DONE or LIVEGUARD6 FAILED: reason.
