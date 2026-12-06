# S603 digest (6 Dec 2026, Opus 5.5)

## Stage 1 - the overhand lifted from real film (his "Yes, Cartwheel trial", Q-414)
- Cartwheel trial (his account, his Chrome): three side-view overhands from the coach film (81 / 272 / 305 s) lifted to FBX on
  Meta's MHR rig. Trial = ONE clip a batch; a 2 s clip ~3 credits (111.7 left). Download via the batch page's signed S3 link.
- tools/cartwheel_bake.gd (MHR table on the Animo bake; animo_bake.gd got an overridable bone map, t0/t1, a _post hook),
  tools/cartwheel_read.gd (a baked take read on our body). The retarget KEEPS the arc (glove 0.13 m over the head, elbow over
  the shoulder, 0.2 s before contact); the fight's PunchAim flattens it on a landed run.
- His "i think you need to bend the body a bit": lean=<deg> (per-frame hips axis; the first try used the rest axis and bent
  him backward). 22 deg raw reads closest to the film; 22 landed fails the picture gate (heads 0.45 m); 12 lands.
- docs/OVERHAND5_RESULT.md, sheets docs/overhand5_sheet*.jpg / overhand5_bend.jpg. Q-415 on his eye. Nothing installed.

## Stage 2 - versions everywhere, the board's builds, the title (his asks)
- "make it clear on the board for me which is the last exe i can run and remove old and surpassed versions": the Play box names
  the .exe with version + build time, the fight page on this PC and the online copy (v0.600.7, flagged behind); old builds
  deleted (Release 7 Nov, S429, S430: ~1.5 GB); 7 old try-out jumps hidden (reversible); the top nav goes to fight4.
- "make everywhere (exe,html) to show what version is": version.js puts a tag on every page; BuildBadge (autoload, exported
  builds only) shows v + build time bottom right; tools/export.sh writes scripts/BuildVersion.gd and Builds/VERSION.txt.
  make_site.py writes ops/AgentComms/public_site.json. v0.603.1.
- His FIGHTCAMP title screenshot: the title is PUNCHER'S CHANCE, the card fight leads, the old gym career shelved below, dimmed.
- His idea: redesign around the deckbuilder + roguelike. Claude's view given (career = a run, a map of stops, training grows
  the deck, the gym carries over); Q-416 (draw the step-2 menus) and Q-417 (start the roguelike design) on the board.

## Stage 3 - collect and relaunch
- GROUNDFIX6 (Ziva) merged 6e943f161: the suggester separates the pair; 21 -> 109 of 203 positions clean (1.4 h machine);
  18 of 195 moves on positions alone. Contact sheets opened: clean. GROUNDFIX7 to Ziva (head/face lever, the last 94
  positions, the moves' own keys).
- READSTRIP2 brief (the ? strip's balance probe - his "did the ?-?-?-? format passed balance": not yet). Arena at its daily
  limit (resets 00:17); PC seats full.
- ACTORCORE1: all 17 motions downloaded (packs/actorcore, outside git), CC rig bake (tools/actorcore_bake.gd), first measure v
  LIVEGUARD3's real ranges (tools/actorcore_measure.py): Footwork Move 02 4 of 6 in range (the waiting base); Boxing Idle feet
  dead (0.3 cm stance change); dodges / duck are events. docs/ACTORCORE1_RESULT.md.
- His "continue the tournament ... where can i watch fights as they happen": CUP598 round 2 on CUR (opus, fable, john);
  cup.mjs serve=8799 + serve.mjs: http://127.0.0.1:8799/ lists live bouts -> watch4.html live; board top bar "Cup LIVE".
- PROGRESS7's runner had died (low memory, 11:01): resumed stage=auto. SYNERGY2A phase 1 landed (table.md): Cut Off fires
  3-4% (gap 1-2: 12-17%), Dead Arm 48% (fxDaN 4: 22%, early flat), outside foot early -7; the missing grids run now.
- Tests: fight4_replay3d red was stale data (bout of 4 Dec, before LOCK1AP's clinchUp) - remade, PASS; palette_guard red on my
  two files - Palette colours, PASS; credits / freeplay / golden path PASS.

## Stage 4 - his asks after noon: workers on his word, the HD overhand in the game
- "cant wait assign to someone else or you do it": READSTRIP2 on a PC worker (c2). "i want to play the ?-?-? version":
  fight4_q.html (QSTRIP1, v0.603.2). LOCK2 briefed from cup round 2 (c3). RING2D2 merged by diff. "start the click page now":
  RINGCLICK1 (c4). "start synergy2b now": SYNERGY2B (c5) - SYNERGY2A's verdict: effects sized, no paying answer; stances pass.
  LIVEGUARD5 merged; his "more hopping ... lateral ... feint ins and feint outs" + "Yes, put it in" -> LIVEGUARD6 (c6, 6th agent
  on his "Yes, start it").
- Overhand: his marks on Q-415 (point 1 the coach's hand higher, point 2 one-glove cover); the bake keeps the arc (fit flags change
  nothing) -> the source was the limit. John's HD clips (SQ381); Delp demo + WCB lifted (bake speed=); his pick WCB2 (Q-419);
  film; "Ok put it" (Q-420): 20 runs rendered, locked, installed both homes (d072877e1), runs test PASS; the old overhand_read FAIL.
- Versions: v0.603.1 / .2. He asked: an animation test platform (next), and the Free & Local video's repos (next).
