# REPLAY3D1 - replay a card fight in our 3D ring (phase 1)

Owner S597: "also and option to replay fight in our 3d engine would be nice". Scope (S597 launch note): PHASE 1 only - the
shared bout file, the loader, TITLE > REPLAY A FIGHT in the .exe, the 3D playback, the test, the stills. The two end-panel
buttons are phase 2 (the fight screens belong to CARDFACE3 -> HUDC3 (.exe) and NARRATE4 (web) now); their exact hooks are
at the bottom.

## What the player gets now (.exe)
TITLE > REPLAY A FIGHT (under WATCH A FIGHT) opens a pick screen:
- **A HOUSE BOUT - SILK v IRON**: two house bots fight a bout on the spot (the same bots and seeds as the JS dumper), so the
  item always has something to show with no file.
- every replay file kept in `user://replays` (newest first, 8 at most);
- **OPEN A FILE ...**: an in-game file dialog for a `.fcbout.json` (or an online bout log from WATCH A FIGHT's server). A file
  opened from elsewhere is copied into `user://replays` once it plays.

The replay screen: the 3D ring, the broadcast camera, both names and the judges' cards at the top left, the round banner,
one caption line per beat at the bottom ("IRON: HOOK - CRIT"), PAUSE / 2x / BACK at the top right, and at the end the
winner's banner with WATCH AGAIN and BACK. A crit gets a 1.5 s close-up; a knockdown falls and its shot replays in slow
motion (KnockdownReplay), then he gets back up - or stays down on a knockout.

## How it works (decided)
- **One file shape for both homes** (`scripts/fight4replay/F4Bout.gd`, `.fcbout.json`): `{fcbout: 1, rules: "fight4",
  made, names, fighters (POOL ids or rules-ready sheets), seed, tune (the whole TUNE), askCorner?, picks [{p, k,
  plan|ans|ch|pick}], log, result {winner, how, score, kds}}`. The picks use FIGHTNET1's pick shape, so an online bout log
  converts as it is (`from_net`), a dump bout converts (`from_dump`), the .exe's bout converts from memory (`from_game`).
- **Nothing is trusted, everything re-runs**: a file is replayed pick by pick through scripts/rules/fight4 with its own TUNE
  and seed; every log line (Fight4Watch.compare_log: text, bars, scores, round, exchange, distance) AND every punch's card,
  result and damage must match, and the result. Else the pick screen says why and nothing plays.
- **The 3D never decides**: `F4BeatList.gd` turns the settled log into the beats FightView's beat switch already plays
  (BeatFire's keys). `Replay3D.gd` builds the ring the way FightView.setup does (own SubViewport, FightStage,
  KnockdownReplay) and feeds BeatFire one beat at a time, RangeBreath every frame, FightView's between-beats circling.
  No file in scripts/fight3d was touched (METHOD: FIGHTPLAYER2 - no new correction layer there). With `-- fightplayer2`
  the v2 player takes the beats through BeatFire as it does in a career fight.
- Pace: a fight4 exchange is a few beats, so the replay runs on its own clock (0.48 s between punches, 1.3 s between
  exchanges, 8.5 s for a knockdown with its slow replay, 3 s at a bell) - the 170-line sample bout is 111 s at 1x.

### Card -> clip
| card | shown as | missing |
|---|---|---|
| Jab | jab | |
| Stiff Jab | jab | no stiff-jab take |
| Body Jab | jab (to the head) | **no body-jab take** |
| Cross | cross | |
| Body Cross | body_hook | **no body-cross take** |
| Left Hook | lead_hook | |
| Check Hook | lead_hook | no check-hook pivot |
| Left Body Hook | body_hook | |
| Right Hook | rear_hook | |
| Overhand | rear_hook | **no overhand take** |
| Uppercut | rear_uppercut | |
| hit / crit | lands (crit: big + knockback, close-up) | |
| blocked | blocked (BlockCatch) | |
| slipped | misses + slip (straights) / weave (hooks) | |
| short / miss | misses + pull | |
| step in / back | step_in / step_out | |
| clinch | clinch (2.2 s), the referee's break (step_out ref) | |
| knockdown | count (fall, KnockdownReplay, back to guard) / KO (stays down) | no referee count in the replay (KnockdownCount needs the career's crew and bell) |
| feint, Guard card, corner picks | caption only | **no feint take**, no corner minute in the replay |

In the sample bout 20 of 54 punches use a stand-in (Body Jab 9, Check Hook 4, Overhand 3, Body Cross 2, Stiff Jab 2): the
body jab is the one to make first.

## Files (all new except one line)
- `scripts/fight4replay/F4Bout.gd` - the shape, load / save / parse, from_dump / from_net / from_game, rerun, house().
- `scripts/fight4replay/F4BeatList.gd` - log -> beats (pure), stand-ins, diff.
- `scripts/fight4replay/Replay3D.gd` - the replay screen; `Replay3D.open(host, bout)`.
- `scripts/fight4replay/ReplayPick.gd` - TITLE > REPLAY A FIGHT.
- `scripts/fight4replay/ReplayShots.gd`, `ReplayStills.gd` - the acceptance stills (framed: both men head to feet).
- `scripts/ui/TitleScreen.gd` - one menu line (REPLAY A FIGHT).
- `proto/twohands/tools/fight4_dump.mjs` - `set=boutfile a= b= seed= [level=] [out=]` writes one bout as a .fcbout.json.
- `tests/data/silk_iron_30.fcbout.json` - the JS sample (Silk v Iron, seed 30: 170 lines, a knockdown, blocks, a clinch,
  Iron by knockout in round 3).
- `tests/fight4_replay3d_test.gd`.

## Test
`Godot --headless --audio-driver Dummy --path . --script res://tests/fight4_replay3d_test.gd` ->
```
JS lines=170 picks=58 winner=1 how=knockout beats=76 rounds=3 seconds=111.0 stand_in={"bcross":2,"bjab":9,"check":4,"over":3,"stiff":2}
BEATS js punches=54 counts=2 bells=2 rounds=3 end=end
NET made=net names=["SullyCy", "BrickCy"] why=''   (since CARDS2 turns genTie on: NET SKIP - the FIGHTNET1 log predates the rule, as in fight4_watch_test)
BEATS net punches=52 counts=0 bells=3 rounds=4 end=end
TAMPERED seed='pick 5: the file played react while the rules wait for lead' | pick='pick 30: ...' | line='line 13: the file's dmg is 10, the rules' 9'
HOUSE picks=58 lines=170 beats=76 winner=1 why=''
SCREEN fired=76 of 76 done=true banner='IRON WINS' end_panel=true 3d=false
SCREEN stopped='Our rules and the file disagree - nothing is played. pick 5: ...'
TITLE replay_item=true ... worst_case_h=1029
PICK rows=1 first='A HOUSE BOUT - SILK v IRON ...' note='fightnet1_live.json is not a card-fight replay.'
REPLAY3D ok beats=76 diff=0
```
(The GDScript house bout made the very same 58 picks and 170 lines as the JS dump: the bot port holds.)
Rules change -> remake the sample: `node proto/twohands/tools/fight4_dump.mjs set=boutfile a=silk b=iron seed=30`.

## Stills (acceptance 2) - NOT DONE YET
Command (hidden desktop, one windowed render at a time):
```
python ops/Tools/godot_slot.py run --who replay3d1 -- python tools/hidden_desktop.py run --timeout=900 <godot.exe> --path . --windowed \
  --resolution 1920x1080 --audio-driver Dummy --script res://scripts/fight4replay/ReplayStills.gd -- \
  res://tests/data/silk_iron_30.fcbout.json replay_shots=E:/FightCamp/Lean/ops/previews/s597_replay3d1 replay_speed=2 replay_quit=1
```
- First render (20:07): all three saved as "framed", but every picture was BLACK. Bug: ReplayStills opened the screen inside
  `_initialize`, before the node was in the tree. The stage was built outside the tree (thousands of `!is_inside_tree`
  errors), and the background rect was added last, on top of everything. The framing check read bones, not pixels, so it
  passed. Fixed: `Replay3D.start` waits for the tree, the background goes to child 0, and ReplayStills waits a frame.
  The three black files were deleted.
- That render ran beside SHARPMEN1's batch `n_lm` for about 40 s: my free-GPU check looked during its 11-second gap
  between batches. The next try must start only when SHARPMEN1's `progress.txt` ends in ALL DONE (or a `wait:` line) and
  no windowed Godot runs.
- After the fix, the test re-run was queued (the PC was AMBER/RED), then Claude Code stopped it because the PC ran low on
  memory. So the fixed tree and test are **not re-run yet**. Last green run, before these fixes: REPLAY3D ok beats=76 diff=0.

## Phase 2 - the exact hooks (for HUDC3 and NARRATE4; not built here)
### .exe - the Fight4 end panel (HUDC3 owns scripts/ui/fight4)
1. `Fight4Screen.gd` keeps the picks as it plays. Beside each rules call append one entry to a `var picks: Array` (reset
   where G is made, line ~186 `G = R.new_game(pick_ids[0], pick_ids[1], seed)`, and keep `seed` in a member):
   - line ~253 / ~258 `R.set_lead(G, plan)` -> `picks.append({"p": "lead", "k": G.lead, "plan": plan.duplicate(true)})` (before the call)
   - line ~267 `R.set_answer(G, a)` -> `{"p": "answer", "k": 1 - G.cur.k, "ans": a.duplicate(true)}`
   - line ~277 `R.react(G, ch)` -> `{"p": "react", "k": G.win.who, "ch": ch.duplicate(true)}`
   - line ~285 `R.set_corner(G, 0, pk)` -> `{"p": "corner", "k": 0, "pick": pk}` (and the same wherever the other corner is set)
   - a retirement -> `{"p": "retire", "k": <who quits>}`
2. `Fight4Over.gd` `end(parent)`: one more button **REPLAY IN 3D**:
   ```gdscript
   const Bout := preload("res://scripts/fight4replay/F4Bout.gd")
   var B := Bout.from_game(scr.G, scr.pick_ids, scr.seed, scr.picks)   # fighters: the POOL ids (or the career sheets)
   Bout.save(B)                                                        # kept in TITLE > REPLAY A FIGHT too
   load("res://scripts/fight4replay/Replay3D.gd").open(scr.get_parent(), B)
   ```
   Replay3D covers the screen and frees itself on BACK; the fight screen stays underneath.
   A career bout (Fight4CareerMode) uses sheets, not POOL ids: pass the two rules-ready fighter dicts it built.
### Web - fight4.html end panel (NARRATE4 owns fight4.html / fight4_hud.js)
1. Record the picks in the loop at fight4.html:444-447 (`setLead`, `setAnswer`, `react`, `setCorner`) the same way:
   `picks.push({ p: 'lead', k: G.lead, plan: structuredClone(plan) })` etc., reset in `start()` (line 450) beside `seed`.
2. **Save this bout** on the end panel downloads `<names>_<date>.fcbout.json`:
   ```js
   const file = { fcbout: 1, rules: 'fight4', made: 'web', names: G.f.map((f) => f.n), fighters: [$('pa').value, $('pb').value],
     seed, tune: { ...TUNE }, ...(G.askCorner ? { askCorner: [...G.askCorner] } : {}), picks, log: G.log,
     result: { winner: G.winner, how: G.how, score: G.score, kds: G.kds } };
   ```
   (`fight4_dump.mjs set=boutfile` writes exactly this shape - copy its `boutFile()`.)
3. **Replay in 3D** on the web = the same download plus one line: "Open it in the game: TITLE > REPLAY A FIGHT > OPEN A FILE".
   (A 3D replay inside the browser needs a Godot web export - a separate call, not in this task.)

## Open
- The owner's OK on a played replay (acceptance 3) - TITLE > REPLAY A FIGHT > A HOUSE BOUT in the next .exe.
- Stand-in clips above (body jab first), a feint take, the referee's count in a replay - listed, not patched (METHOD).
