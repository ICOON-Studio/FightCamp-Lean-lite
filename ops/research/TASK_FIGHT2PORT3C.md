# TASK FIGHT2PORT3C - the men PLAY the new fight in our 3D cage (S621, DRAFT until FIGHT2PORT3B lands)

Kind: 3D view on settled rules (a pure beat list + the ring adapter + films). Starts only after FIGHT2PORT3B is merged:
update "The map" below from docs/FIGHT2PORT3B_RESULT.md ("what is NOT built") before launching.
Model: Opus 5.5 (console worker on the PC). Discipline: Godot 4.7.2, the fight3d v2 player, GrappleMap on our men.
Seat: one console worker, worktree on E:\FightCamp\wt (seeded), branch `fight2port3c`. The ONLY worker filming the fight screen.

## Why
After FIGHT2PORT3B the .exe plays the new fight with the two men standing in the cage: a hit is a number, a bar and a sound.
GO 3D (owner Q-S294-456 "Yes, go 3D"): the fight is SHOWN by our 3D scene playing the exchanges the rules decided. The old
Puncher's Chance does this (scripts/fight3d/md/MDBeatList.gd turns its log into beats, scripts/ui/mmaduel/PC3D.gd plays them).
This task does the same for the new fight's log. The 3D never decides anything.

## METHOD (quote in your first line)
FIGHTPLAYER2: no new correction layer in scripts/fight3d. A card with no take of its own is SHOWN by the nearest take or by
its caption only, and every such card is LISTED (the stand-in and gap columns) - never faked, never a code-bent pose, never a
new keyed take. Real film is the ruler; a man on the ground has his shadow touching his body.

## Read first
- scripts/fight3d/md/MDBeatList.gd (the beat keys: t, k, who, move, result lands|blocked|misses, def, big, kind, card, zone,
  line, from / to for the ground; `build`, `_slot`, `_ground`, `_outcome`), MDChunk.gd, MDTakes.gd (the kick takes), MDGround.gd
  (POS, MOVES, GAPS, STAND_IN), scripts/ui/mmaduel/PC3D.gd (`run`, `_show`, `fire`, `_fire`, `_fall`), PC3DGround.gd (`fire`,
  `sync`), PC3DCage.gd (`see`, `set_on`, `kick_wait`), PC3DKick.gd, PC3DHit.gd.
- scripts/ui/fight2/F2Screen.gd (`show(e, L, i)`: one log event at a time, as the page's app.mjs) and F2Ring.gd (the six calls;
  `strike` and `move` are waits today), proto/mmaduel/fight2/web/app.mjs `show` and scene.mjs `strike` (which outcome the page
  plays for which event: landed / blocked / slipped / rolled / ko).
- ops/research/FIGHT3D_SCOPE_S611.md, docs/FIGHT3D1_RESULT.md (the old fight's gap list), GDSCRIPT_TRAPS.md.

## Build
1. `scripts/fight3d/md/F2Beats.gd` (pure, static, under 499 lines): `beat(e: Dictionary, near: Array, st: Dictionary) -> Array`
   - one fight2 log event (with the events that follow it in the same card, as `show` gets them) -> the beats the ring plays,
   in MDBeatList's keys; `CARDS` = the map below as a table `{id: {kind, move, gap}}`; `gaps() -> Dictionary` (every card and
   event shown by a stand-in or a caption, with the words). Test `tests/fight2_beats_test.gd`: every card of
   assets/data/fight2_cards.json has a row; every event type F2Words knows is either in EVENTS or listed quiet; a jab that
   lands, one that is covered, one that is slipped, a low kick, a takedown that lands and one that is stopped, a pass, an
   armbar, a get-up and a knockdown each give the expected beat (kind, move, result, def, from / to).
2. `scripts/ui/fight2/F2Ring.gd`: `strike(w, id, out, how)` and `move(w, kind)` fire the beat through `PC3D.fire` (punches and
   steps by the v2 player, kicks by MDTakes at the kick's own range, the ground by PC3DGround), wait to the contact and
   return, so the number, the bar and the sound land with the glove as on the page; `place` walks the pair (range, the clinch,
   the fence through PC3DCage); a knockdown falls on the shot's own contact (`_fall`), then the men are on the ground in
   guard as the rules say.
3. Headless and `instant` stay as they are (no 3D): tests/fight2_screen_test.gd must still pass unchanged.

## The map (a first pass from the tables on main; check every row against the code, correct it, keep the gap column honest)
- Punches (v2 player): jab -> jab; cross -> cross; lead-hook -> lead_hook; body-hook, liver-shot -> body_hook; uppercut ->
  rear_uppercut; overhand -> the lifted overhand take if the v2 player holds it, else rear_hook (gap); superman-punch -> the
  overhand's take (gap: no leap); dirty-boxing -> lead_hook (gap: no clinch punch); counter-right's counter -> cross.
- Kicks / knees (MDTakes): low-kick -> md_low_kick; teep -> md_teep; roundhouse -> md_roundhouse; head-kick -> md_head_kick;
  question-mark-kick -> md_head_kick (gap); short-knee -> md_knee_short; flying-knee -> md_knee_short (gap; a
  flying_knee_punch file sits untracked in assets/anim/kicks - not this task); elbow -> rear_hook (gap; elbow files untracked).
- Takedowns (GrappleMap): double-leg, single-leg, mat-return -> MDGround double_leg; trip, body-lock's throw -> bodylock_throw;
  pull-guard -> pull_guard. A stopped shot: they stay standing (GAPS stopped_shot).
- On the ground: the places guard / side / mount / back -> OPEN_GUARD / SIDE_CONTROL / MOUNT / BACK_CONTROL; pass -> guard_pass /
  side_control_advance by from -> to; back-take -> take_the_back; a roll (`ground` why sweep) -> scissor_sweep; hip-escape ->
  hip_escape; armbar -> armbar; triangle -> triangle_choke; choke -> rear_naked_choke; squeeze, cradle, grind, ground-and-pound
  and every punch thrown on the ground -> the position held, the hit on the man (GAPS); Get up -> technical_standup; Let him
  up / Tear free -> stand_away.
- Answers: slip -> slip; high-guard, check, post-and-frame -> block (check: gap); lean-back -> pull; sprawl, underhook ->
  caption only (gap).
- Boosts, Powers and the feint: caption only (the tile and the log say it). Step in / out -> step_in / step_out; the clinch ->
  clinch; Break free -> step_out; the fence -> PC3DCage; the bell -> bell; the end -> the winner's take.

## VISUAL GATE
Red first: a film of a whole bout on FIGHT2PORT3B's build shows two men who never move (the "before").
After, on the hidden desktop, from the game's own camera, both men head to feet: one film of a whole bout (me kick, him wres,
seed 21) and one of a ground bout (me bjj, him wres), contact sheets of every strike's contact frame (a punch that lands is
SEEN landing; a stopped one is seen missing or on the guard), every takedown and every position change (no float: the
shadow touches the body), the knockdown. Open every sheet with the file tool. One windowed Godot at a time. The owner closes
it by watching the .exe.

## Not allowed
No change to scripts/rules. No new take, key edit or code-bent pose; no correction layer in scripts/fight3d (F2Beats.gd is a
pure list beside MDBeatList, nothing else there). No 2D fight art. No glow. Never `git add -A`, `reset --hard`, `checkout .`,
`clean`, a bare stash. Godot through `python ops/Tools/godot_slot.py run --who fight2port3c -- ...`; windowed ONLY through
`python tools/hidden_desktop.py run ...`; never `_console.exe`; `ops\Tools\pc_watchdog.ps1 -Once` before each heavy job.

## Contract
- OWNS: scripts/fight3d/md/F2Beats.gd, scripts/ui/fight2/F2Ring.gd, tests/fight2_beats_test.gd, tools/fight2_film.gd,
  docs/FIGHT2PORT3C_RESULT.md
- RED_TEST: tests/fight2_beats_test.gd (does not exist on main)
- REGRESSION: tests/mmaduel_screen_test.gd, tests/fight2_rules_test.gd, tests/file_limits_test.gd
- VISUAL: docs/fight2port3c/*.jpg (contact sheets) and two films, from the game's camera, opened and checked

## Result
`docs/FIGHT2PORT3C_RESULT.md`: the map as built (card, kind, take, gap), the list of gaps in the owner's words (what he will
see instead), the films and sheets with what was checked on each, RESULT lines. Last line `FIGHT2PORT3C DONE`.

## Prior research
FIGHT3D_SCOPE_S611 and docs/FIGHT3D1_RESULT.md (the same job on the old fight, its gap list), GROUND3D1 / GROUNDFIX2-7 (the
ground on our men; "only 9 of 195 clean" before the tool fix), REFHIT1 (film numbers for a hit), S616 float fix (the shadow
check), feedback S591 (a punch that lands must be SEEN landing), S600 (films from ONE tool, opened before a merge).

## What would a human do?
Reuse the player that already shows a settled fight, feed it the new fight's log through one honest table, and say plainly
which moves have no take yet - before asking anyone to judge the motion.

## Prefab check
None new: the v2 player, MDTakes (Mixamo kicks, credited), GrappleMap sequences and the cage are in the repo.
