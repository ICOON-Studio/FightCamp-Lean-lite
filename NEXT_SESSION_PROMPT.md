# S613 handover (written 2026-12-10 ~17:20 by S612, Fable 5.2). REWRITE this file at the next handover - never append.
Start: `git pull && python ops/Tools/agent_comms.py start`, then this page. Digests: ops/research/S612_DIGEST.md, S611_DIGEST.md.

## METHOD (owner Q-S294-456 "Yes, go 3D", 10 Dec): the .exe's fight is shown by our 3D scene playing what the rules decided; NO new
2D fight art (renders, re-renders, 2D stage art); the web page stays a rules bench with its pictures. Never build a view on a
source with known faults - fix the source. Plan: ops/research/FIGHT3D_SCOPE_S611.md. (FIGHTPLAYER2's METHOD still holds: no new
correction layer in scripts/fight3d.)

## THE NAME: Puncher's Chance (never "MMA Duel" / "Ring Switches" to him). Internal ids keep mmaduel / MD*.

## STATE: .exe v0.609.27 (Builds/, 10 Dec ~20:15, check Builds/VERSION.txt): 3D fight in a cage incl. the ground, camera B, hands on the kicks, the open
guard and mount re-picked); online test: published v0.609.26 in S612 (check the PUBLISHED line of publish_test_page.py; 3D is .exe only).
- RULES: LIVE 1.9; TEST 2.1 on the rules row. LIVE only on his yes.
- 3D fight: FIGHT3D1/2 + camera B + CAGE3D1 (cage) + GROUND3D1 (ground on our men, ladder strip, ground camera A by default).
  Open: ARMSTRAIGHT 88% v 90% (player2_test); camera B on the ground cuts the sitting mount's head (fit the ground lens when
  Q-459 is wired); a blocked low kick's foot stops ~10 cm short of his leg; cage beats are a caption only (CAGEWALK1).

## DONE S612
- KICKARM1 (aedff440c), his markup C597 "where are his hands ?": MD kicks had no row in Player2's clip table, so GuardHold took
  the LEFT hand as the working one on every kick and pinned the kicking-side arm at the face. `MDTakes._tell_player` gives each
  kick its working side (found on the take). tests/md_kickarm_test.gd 26 pass + a control that reads the fault. Stills on
  8787/review (low kick before / after; roundhouse + head kick). His eye closes it.
- ALLCARDS1 (bb14416eb), his "make an excel with all our cards with their description and same for the other games we have
  researched": docs/allcards/ALL_CARDS.xlsx + ALL_CARDS.html (5,163 cards: ours 75 of LIVE 1.9 + StS2, Breachway, MMC, Kungfu
  Card, MMA Arena, Lonestar), rebuilt by `node docs/allcards/dump_ours.mjs > docs/allcards/ours.json && python
  docs/allcards/build_all_cards.py`. THEN "make it a google doc better ?", "xlsx doesnt open, make a software similar to excel",
  "open it in google docs": DONE - the workbook is a Google Sheet in his Drive, open in his Chrome:
  https://docs.google.com/spreadsheets/d/1rcPqoFPFzqGs-m6Z0W95-B1HSI6_hHiha5t7H8wiVRI/edit (all 9 tabs, the README counts compute).
  How (no Drive connector is connected): Claude-in-Chrome, a new tab on docs.google.com/spreadsheets/create, Ctrl+O, the Upload
  tab; the picker's file input sits in a same-origin iframe the tools cannot reach, so add a helper `<input type=file>` to the
  page, `file_upload` to it, then hand its `.files` to the iframe's input and fire `change`. An empty "Untitled spreadsheet"
  was left in his Drive by that (not deleted). The Excel-like program was NOT built (his next message asked for Google).
  To refresh the sheet after a rebuild: he has since CONNECTED the Google Drive and Google Sheets connectors - use them
  (update the existing sheet, or Drive create_file) instead of the Chrome route; a new upload makes a NEW sheet (new link).
- GROUNDPICK1 (8232f2625): open guard held on GrappleMap 591 (top man kneeling; 188 was tagged top_airborne), mount on 352
  (sitting up; 150 lay flat). md_clip_test ground 0 frames on 49 beats, md_ground3d_test 0 failures. docs/groundpick/.
- HITFX3D1 (bde6a9b67), his marks C600 "that looks silly" / C601 "improve the hit effect": the 2D star over the 3D men is
  replaced by an impact in the scene (scripts/ui/mmaduel/PC3DHit.gd: streaks thrown back off the man from the glove / foot, a
  ring on a power hit, yellow on a crit, sweat off a head shot; SOLID meshes - an alpha mesh is blurred to a blob by the
  lens' depth of field). tests/md_hitfx_test.gd 32 pass. tools/hitfx_stills.gd shoots every size in 40 s. .exe v0.609.25.
  His eye on docs/hitfx3d1/hit_effect_before_after.jpg (8787/review) closes it.
- His board comments 10 Dec evening: "Looks fine" on the low kick before / after (KICKARM1 closed), on the ground poses
  (GROUNDPICK1 closed) and on the first 3D film. C602 on the career map picture: "what do you think of it , can you improve it
  more ?" - NOT done yet: redraw it (CAREERMAP2: a road through four venues as a scene, the next choice as two big cards, the
  rest as small stops with hover text, the ladder in its own window; the current picture is 36 boxes of small text).
- His question "when knees and elbows will be implemented?": answered + board Q-S294-460 (clinch pack now / after the fight
  lock / with the Muay Thai deck); facts docs/kneeelbow/KNEES_ELBOWS_S612.md. Act on his answer.
- GROUNDLADDER1 MERGED (d23992f07, v0.609.26): the ladder on the page and restyled in the game (the bottom man's ways out),
  his ? on the ground says STRIKE / PASS / SUBMIT / TAKEDOWN (rule key tellGround, in TEST 2.1 only: gates 9/10 -> 10/10,
  READCARD 7/7, Read premium 10.9 -> 11.4; BJJ now edges all three on this seed set - watch it). docs/GROUNDLADDER1_RESULT.md.
  Left: no still of the word on the real 3D fight screen (the worker's windowed run crashed at start); the game ladder's small
  outlined words under the boxes are hard to read (real_ground_godot.png) - a look pass. mmaduel_rules_match_test was run by the
  worker (1088 bouts), not re-run after the merge.
- GROUND CAMERA (92b2e2833, v0.609.27): his Q-S294-459 "B low side-on" + C598 "add option to select camera make A default"
  (C598 came first; his later board answer picked B, so B is the default): SETTINGS > Ground camera ABOVE / LOW SIDE / 3/4
  (setting key groundcam, PC3DGround.cam_mode). Lens B stands back (the sitting mount keeps its head). OPEN: from B the lens
  looks THROUGH the near fence on side control / back - the chain-link crosses the men (docs/groundpick/camera_b.jpg); the
  fence fade (RopeFade.clear in PC3DGround.place_cam) must clear every side between the lens and the pair.
- The ops board's PLAY bar is ONE row (his "noneed to have these 2 times on the board"): the TRY TEST buttons are removed
  (ops/Tools/opsboard/roadmap.html). Do not add them back.
- ActorCore "Lowcut R" is a low PUNCH, not a kick (foot rises 9 cm) - ops/research/ACTORCORE_S602.md corrected. There is no
  bought low kick; the Mixamo take stays (its own arm swing is fine once the hold is off it).
- Tools: tools/kick_sheet.gd (a baked .res take, from= / to= window, flip=1 back view), tools/fight3d1_stills.gd move=<take>
  (YOUR man's first kick of that take), tools/ground3d1_stills.gd only=<moments>.

## RUNNING (terminal tabs of S612; weekly quota, no API credit) - COLLECT WHEN THEY LAND
The three workers live in the Terminal panel of the S612 session: they keep running only while that session stays open
(he was told not to close or archive it). S613 cannot read those tabs: read each worktree's result file, branch and diff;
if a worktree has no new file for an hour and no DONE line, the tab died - relaunch from its launch_<id>.ps1.
- NWGREY3 (ops/research/TASK_NWGREY3.md): wt/nwgrey1, branch nwgrey3, tab "NWGREY3". Result docs/NWGREY3_RESULT.md, last line
  NWGREY3 DONE. Checks: check_nwgrey3 / 2 / 1, check_kd20, check_web; picture docs/nwgrey3/field.png.
- CLINCH1 (ops/research/TASK_CLINCH1.md + CLINCH_SCOPE_S612.md), his Q-S294-460 "add knees and elbows now i expect deep
  implentation and more features": wt/clinch1 (sparse cone: proto ops docs tools tests scripts), branch clinch1, tab "CLINCH1".
  A design map + greybox probe + fixed-plan grid + two critics (depth 7). Result docs/CLINCH1_RESULT.md, map docs/CLINCH1_MAP.md.
  When it passes: show him the map and numbers on the board, then brief CLINCH2 (page + 3D game: takes, clinch stance, cuts).
- CAGEWALK1 (ops/research/TASK_CAGEWALK1.md): wt/cage3d1 (full), branch cagewalk1, tab "CAGEWALK1", launched 20:03. Also owns
  the near-fence fade for ground cameras B / C (PC3DGround.place_cam). Result docs/CAGEWALK1_RESULT.md.
A tab is closed only at its idle prompt (the DONE line comes before its commit).

## NEXT (in order)
1. The fence in front of ground camera B (see DONE: GROUND CAMERA) and the ladder's small words: a look pass.
2. (CAGEWALK1 is running - see RUNNING.)
3. MENUFILM1 (ops/research/TASK_MENUFILM1.md): our 3D men behind the menus.
4. Queue rows as on the board (TEST21, REVIEW609 Ziva, NWBUILD1 ...).

## OPEN ON THE BOARD: nothing unanswered (Q-459 B, Q-460 knees and elbows NOW, deep). Waiting on him too: his eye on the kick and ground stills (8787/review);
the cards sheet is done.

## SEATS / PC
- S612 ran on Fable 5.2 with a 1M window and handed over at 77% (765k). Weekly limit 6% used (resets 17 Dec 14:00 UTC).
- Watch for workers: a Monitor that greps each worktree's docs/<ID>_RESULT.md for its DONE line (agent_events.py did not
  report a console worker landing); re-arm every 30 min.
- Launch a console worker: write `launch_<id>.ps1` in its worktree (Set-Location, the prompt, `& ...\claude_cm.ps1 --model
  claude-opus-5-5 $p`), then `run_in_terminal` with cwd E:\FightCamp\Lean and the command
  `powershell -NoProfile -ExecutionPolicy Bypass -File <that file>` (a bare `& file.ps1` is refused by the execution policy; a
  cwd under E:\FightCamp\wt is refused by the tool). Record worktree + branch in live_runs.json (the 30-min retire job).
- API credit workers only on his yes per run (S611 spent $15.71 on two yeses). Grok bots OUT. Antigravity: `agy -p "..." --mode
  auto --sandbox` in a docs-only sparse worktree. Dola: `cici.py read --visible-only`.
- Two sessions shared this checkout for 40 minutes (S611 finishing, S612 starting): `ListAgents` + `SendMessage` settled who
  owned what. Check `git log` and ListAgents before assuming the tree is yours; commit by pathspec.
- Blender (5.2 is installed): never `read_factory_settings` in a background script - it switches his extensions off and Blender
  deletes their installed packages (they came back on the next normal start). Add `--offline-mode`.
- The hidden-desktop runner prints nothing of Godot's output unless `--log=<file>`; a headless run of a stills tool hangs on
  its picture wait. `godot_slot.py run` of a hidden-desktop job can end "Segmentation fault" after the still is saved (rc
  noise: check the file).
- E: 124 GB free. Worktrees: wt/nwgrey1 (NWGREY3, busy), wt/cage3d1 (CAGEWALK1, busy, full), wt/clinch1 (CLINCH1, busy, sparse),
  wt/ZIVA_LEAN (Ziva's, protected). The stage of S612 was shipped (`agent_comms.py ship`, 68f6c8a5ae09).
