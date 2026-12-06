# GROUNDFIX2 - ONE HARD ground move + its start position authored clean, on the same clock (S602; a measurement, nothing enters the game)

Kind: animation authoring trial + measurement (no rule changes, nothing installed in the fight).
Model: claude-opus-5-5.
Discipline: BJJ animation (two bodies in contact) and tooling.
Worktree: E:/FightCamp/wt/kickfight3 (seed it: `ops\Tools\seed_godot_cache.ps1 -Worktree E:/FightCamp/wt/kickfight3`), a NEW branch
`groundfix2` off origin/main (`git fetch --no-write-fetch-head origin main`; `git switch -c groundfix2 origin/main`).

## Why
His ground asks (5 Dec): a top-down camera on the mat ("yes it looks fine"), escapes as right / wrong step sequences. GROUNDFIX1
(docs/GROUNDFIX1_RESULT.md - read it whole) cleaned the EASY shrimp escape 989 in 7 minutes (8.3 -> 1.3 cm) and projected 6 h for the
first 15 moves and 70 h for all 182. Its own warning: "the hard ones may not meet the bars in 5 passes (deep torso in torso needs the
whole man moved, which moves his grips) ... The next honest step is one HARD move (a sweep, 15+ cm) on the same clock." It also found
that POSITIONS must be authored first: side control (position 99) has a forearm 5.3 cm inside. This round tests both, so the 70 h
estimate is either confirmed or replaced before anyone plans the ground.

## Decided by Claude (say so in the result)
1. POSITION FIRST: author position 99 (side control) clean (limb <= 2 cm, torso <= 3 cm), saved as
   assets/grapplemap/authored/pos_99.json. Every move into / out of 99 will start / end on it; re-check 989's joins against it.
2. THE HARD MOVE: the worst SWEEP in GROUNDVIEW1's count (docs/GROUNDVIEW1_RESULT.md, item 5) with 15+ cm inside AND torso in torso
   if one exists; name its id, its depth before, and why it was picked. If its start / end position is over the bar, author that
   position first too (one more file, timed apart).
3. Same tool and bars as GROUNDFIX1 (tools/groundfix1_author.py, groundfix1_check.gd, groundfix1_film.gd - extend, do not fork):
   torso inside torso <= 3 cm, a limb parked inside <= 2 cm, pop <= 3 cm, joins <= 1 cm, and the move still READS as that sweep (the
   top man goes over, the grips that make the sweep stay). A fix that pulls the men apart so nothing touches is a FAIL.
4. Move GROUNDFIX1's session-only key suggester into groundfix1_author.py as `--suggest <trace>` (its result named this) and use it.
5. THE CLOCK: wall-clock minutes per part (suggester port one-off, position 99, the other position if any, the sweep: find / key /
   re-render / check), keying passes counted. Five passes at most a piece; if the bars are not met, STOP and report what blocks.
6. THE FILM: before / after, the GROUNDVIEW1 top-down camera and a fixed side camera, one tool. Contact sheets gone through at full
   size by you. Send nothing to him.
7. RE-PROJECT: the 15-move and 182-move hours from both clocks (easy 989, hard sweep), by GROUNDVIEW1's depth bands.

## Contract
- OWNS: docs/GROUNDFIX2_RESULT.md, docs/groundfix2/**, assets/grapplemap/authored/pos_99.json, assets/grapplemap/authored/pos_376.json, assets/grapplemap/authored/1359.json, tools/groundfix1_author.py, tools/groundfix1_check.gd, tools/groundfix1_film.gd, ops/previews/s602_groundfix2/** (films, not in git). (S602: names filled in after the run - the sweep picked was 1359, its start position 376.)
- RED_TEST: tools/groundfix1_check.gd id=<sweep> on main (no authored file) reads over the bars - print the line.
- REGRESSION: `TESTS="bjj_match_test bjj_mat_test file_limits_test" JOBS=2 sh tools/run_tests.sh`; 989 authored still passes.
- VISUAL: before / after contact sheets top and side, opened by you: both men whole in frame, contact kept, the sweep reads,
  nobody inside the other over the bars, no bent-backwards joint or stretched limb.
NOT yours: scripts/grapple (read only), assets/grapplemap/graph.json (never edited), scripts/ui/fight4, proto/twohands.

## Feedback loops
None in the game: nothing is wired. In the tool: moving one joint out can push another in; moving a position moves every move's
join - re-measure 989's joins after pos_99. One-rep trial first: position 99's worst frame keyed, rendered and opened.

## Prior research
python ops/Tools/prior_research.py grapplemap sweep authored position (run it). docs/GROUNDFIX1_RESULT.md, docs/GROUNDVIEW1_RESULT.md,
ops/research/GRAPPLEFIX1_TABLE.md, ops/research/topics/ground.md, memory: open contact sheets before a merge (S600); before / after
films from one fixed camera, one tool.
## What would a human do?
A cleanup animator does the hardest shot first to quote the job honestly, and fixes the shared start pose once before the shots
that use it.
## Prefab check
GROUNDFIX1's tools (above), tools/grapple_orbit.gd, tools/groundview1_film.gd, GrapplePlayer, tools/hidden_desktop.py.

## Rules
One Godot job at a time through ops/Tools/godot_slot.py, windowed only on the hidden desktop, watchdog before each heavy job (RED =
stop and wait). Nothing opens on his monitors: pictures with the file tool only. No script over 500 lines. Commit by pathspec on
groundfix2, push it, never merge to main. Parse check before any Godot test.

## End
RESULT lines (`RESULT: <command> -> <exact line>`), the clock table, the re-projection, and `GROUNDFIX2 DONE` or `GROUNDFIX2 FAILED: <reason>`.
