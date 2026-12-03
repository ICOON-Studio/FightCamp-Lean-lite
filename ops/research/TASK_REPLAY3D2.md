# REPLAY3D2 - replay a card fight in 3D, phase 2: the test re-run, the stills, the end-panel buttons (S597)

Kind: build (.exe + web end panels). Model: claude-opus-5-5. Discipline: boxing (fight4).
Why: his S597 ask, "also and option to replay fight in our 3d engine would be nice". REPLAY3D1 (docs/REPLAY3D1_RESULT.md) built
phase 1 (the bout file, the loader, TITLE > REPLAY A FIGHT, the 3D playback, tests/fight4_replay3d_test.gd) and fixed the black
stills (Replay3D.start waits for the tree), but its tab was closed for RAM before the test re-run and the three stills.
Read first: ops/research/WORKER_S566.md, this brief, docs/REPLAY3D1_RESULT.md (its "Phase 2 - the exact hooks" = your spec),
ops/research/TASK_REPLAY3D1.md.

## Part A (start when his game is closed and no windowed Godot runs)
1. Re-run tests/fight4_replay3d_test.gd on today's rules. CARDS2 turned genTie ON (888b81523): remake the sample first
   (`node proto/twohands/tools/fight4_dump.mjs set=boutfile a=silk b=iron seed=30`, from a clean archive). The watch data
   tests/data/fightnet1_*.json was remade on today's rules (14bb58212), so the NET line should run now, not SKIP; say which.
2. The three stills (a landed jab, a block, a knockdown) on the hidden desktop through the result's command, ONE windowed render
   at a time: start only when SHARPMEN2 has shipped (its commit, `git log -1 --grep=SHARPMEN2`) or its progress.txt says ALL DONE,
   and no other windowed Godot runs. Open each still with the file tool: not black, both men head to feet.
## Part B (start after HUDC4 AND NARRATE6 have committed: one worker per fight screen)
3. The .exe end panel: the picks recording in Fight4Screen.gd and the REPLAY IN 3D button in Fight4Over.gd, as the result's
   hooks (career bouts pass the two rules-ready fighter dicts).
4. The web end panel: record the picks, SAVE THIS BOUT (the fcbout download), and REPLAY IN 3D = the download + the one line
   "Open it in the game: TITLE > REPLAY A FIGHT > OPEN A FILE".
5. A round trip test: a web bout saved -> the .exe loads it -> the same result (diff 0).

## OWNED FILES
scripts/fight4replay/, tests/fight4_replay3d_test.gd, tests/data/silk_iron_30.fcbout.json, docs/REPLAY3D2_RESULT.md,
ops/previews/s597_replay3d2/; in Part B only: the picks lines in Fight4Screen.gd, the button in Fight4Over.gd, the picks + end-panel
buttons in proto/twohands/fight4.html (end panel only). No rules change. Godot only through
`python ops/Tools/godot_slot.py run --who replay3d2 -- <cmd>` (never with timeout); nothing opens on his monitors. Your own clean
worktree off main. Commit by pathspec (git commit -- <files>). Do not push the public site: tell the main session.

## Then
REPLAY3D ok (diff 0) on today's rules, three stills opened and good, both buttons in, fight4_screen_test green, the round trip
diff 0. Tell the main session to export and to push the site. DONE line.

## Prior research
REPLAY3D1 result; CLAUDE.md week 5 line (the 3D view never decides, it shows the settled beats); KnockdownReplay.

## What would a human do?
A sports game saves the match and offers "watch replay" on the result screen.

## Prefab check
Our own 3D ring (scripts/fight3d) and bout file.

## Feedback loops
None: the replay reads a finished bout; the rules never read it.

## Acceptance
Parts A and B done in both homes, the tests green, the stills good.
