# REPLAY3D2 - replay a card fight in 3D, phase 2 (S597)

Brief: ops/research/TASK_REPLAY3D2.md. Phase 1: docs/REPLAY3D1_RESULT.md.

## Part A1 - the test on today's rules (CARDS2 genTie ON) - DONE
Sample remade from a clean worktree (wt/replay3d2 off main 9ced150ff):
`node proto/twohands/tools/fight4_dump.mjs set=boutfile a=silk b=iron seed=30` -> 58 picks, 170 lines, winner 1 by knockout
(the file changed by one line: the `made` stamp / tune; same bout).
`python ops/Tools/godot_slot.py run --who replay3d2 -- Godot --headless --audio-driver Dummy --path . --script res://tests/fight4_replay3d_test.gd` (rc 0, no SCRIPT ERROR):
```
JS lines=170 picks=58 winner=1 how=knockout beats=76 rounds=3 seconds=111.0 stand_in={"bcross":2,"bjab":9,"check":4,"over":3,"stiff":2}
BEATS js punches=54 counts=2 bells=2 rounds=3 end=end
NET made=net names=["MateoCy", "KaneCy"] why=''
BEATS net punches=60 counts=0 bells=3 rounds=4 end=end
TAMPERED seed='pick 5: the file played react while the rules wait for lead' | pick='pick 30: the file played lead while the rules wait for answer' | line='line 13: the file's dmg is 10, the rules' 9'
HOUSE picks=58 lines=170 beats=76 winner=1 why=''
SCREEN fired=76 of 76 done=true banner='IRON WINS' end_panel=true 3d=false
SCREEN stopped='Our rules and the file disagree - nothing is played. pick 5: the file played react while the rules wait for lead'
TITLE replay_item=true menu=[P: (96.0, 521.5), S: (843.0, 877.0)] worst_case_h=1029
PICK rows=1 first='A HOUSE BOUT - SILK v IRON     made now by two house bots' note='fightnet1_live.json is not a card-fight replay.'
REPLAY3D ok beats=76 diff=0
```
The NET line now RUNS (not SKIP): the watch data tests/data/fightnet1_*.json remade on today's rules (14bb58212) replays with diff 0.

## Part A2 - the three stills - waiting
Start only after SHARPMEN2 has committed and no windowed Godot runs.

## Part B - the end-panel buttons - waiting
Start only after HUDC4 and NARRATE6 have both committed.
