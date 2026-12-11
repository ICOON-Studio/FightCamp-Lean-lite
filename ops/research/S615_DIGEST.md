# S615 digest (11 Dec 2026, Fable 5.2) - stage 1: the start, his proposal workbook, the practice room, the guard pull

## His words this session
- His workbook `Punchers_Chance_Improvement_Proposal.xlsx`: "analyze this and give me your opinion The 25 cards in my proposal
  are new design concepts, not verified edits to all existing card records." -> docs/PROPOSAL1_REVIEW_S615.md (the audit is of
  the rulebook page; 17 of 26 cards exist; paid answers and its damage scale not taken). Asked whether to queue four cards and
  three answer riders: **"yes queue them after ruleideas1"** -> ops/research/TASK_PROPCARDS1.md. The rulebook half ->
  ops/research/TASK_RULEBOOK2.md (each open point answered from the LIVE code, one check a line).
- The worker RAM rule: **"keep the 3 gb rule"** (lanes run while the watchdog is GREEN / AMBER and 3 GB of RAM is free).
- RULEIDEAS1 was stopped for low memory at ~08:00; its own permission check refused a restart on Claude's message; he typed
  "restart the lanes" in its console (tab c8 of the S614 session) - running again 08:37.
- "close the two idle sessions from 10 dec" -> archived (local_e1e87d7c, local_91641320). The S614 session
  (local_4c24f370) holds the three workers' tabs: NEVER close it while they run.
- "where did the direct control mode go ?" -> the practice room sat behind GYM CAREER > FREE PLAY; PRACTICE is now a line of
  the main menu (0d04c07fe; mmaduel_screen_test PASS; no new .exe yet).
- On a screenshot (his ? strip read PULL GUARD, the men apart): "how is it possible to pull guard from standing ? you havent
  broken down the clinch,takedown,wrestling aspect ?" -> ops/research/WRESTLE_SCOPE_S615.md + METHOD line; Q-S294-466
  **"Yes, in that order"** -> ops/research/TASK_WRESTLE0.md (the guard pull alone: a grip, an answer, a price).
- "the direct mode is promising but needs work , i still cant control the fighter normally your controls are totally wrong,
  chekc how proper 3rd person action fighting games are set up with the camera and everything , let me know if you need any
  game installed to study it . also the uppercut is impossible to connect it ,it doesn't reach the opponent in the closet
  distance" -> ops/research/PRACTICE2_SCOPE_S615.md + METHOD line; docs/PRACTICE2_CONTROLS_STUDY.md (Undisputed's pad layout
  from a published list and its own names read with REA; Sifu's keyboard + mouse; Acts of Blood is no longer installed);
  the card docs/practice2/control_card.png; Q-S294-467 (camera: behind the shoulder / side-on / change the keys) - OPEN.
- `Octagon_Tactics_v2_6_Offline_Campaign.html`: "what do you think of this ... can you play it" ->
  docs/OCTAGON_TACTICS_REVIEW_S615.md (read whole, ~580,000 bouts on a re-implementation: random picks win 79-95% of fights;
  the opponent plays a random card; seven ideas worth measuring).
- Asked "Do I stop NWGREY4 now so the practice room rebuild can start in its slot?": **"No, let it finish"** -> PRACTICE2
  (ops/research/TASK_PRACTICE2.md, brief ready) takes the FIRST slot that frees by itself; no worker is stopped for it.

## Done
- Session start: nightly 11 Dec 522 pass, ONE red (player2_test ARMSTRAIGHT 88 v 90, known since FIGHT3D2) ->
  ops/research/TASK_ARMSTRAIGHT1.md + worktree E:/FightCamp/wt/armstraight1 (full, seeded, launch_armstraight1.ps1 in it).
- ops/research/TASK_FENCE2.md (the ground near the fence, a lean and a push from takes we own).
- Briefs written and on the board plan: ARMSTRAIGHT1, FENCE2, RULEBOOK2, PROPCARDS1, WRESTLE0; PRACTICE2 scope.
- Memory: project_proposal1_cards_s615, reference_s615_worker_ram_rule, feedback_practice_controls_from_real_games_s615.

## Measured / found
- Pull Guard (LIVE 1.9): MID or CLOSE, 1 point, 1 breath, no grip, and no answer card that sits in any deck fits it.
- The practice room: men never closer than 0.62 m hip to hip, a step in refused under 0.85 m, a punch takes no step and no
  turn; the uppercut take lands "only from about 0.95 m" on the bag (FREEPLAY1) - NOT yet measured in a run on the dummy.
- Undisputed's own names (REA, IL2CPP metadata v31): six action maps; camera = preset + side + distance; flat-footed v loose
  movement; a punch reach in metres with a step-in multiplier; angular and longitudinal warping of the punch.

## Traps
- The board's `ask` rewrites ops/AgentComms/questions.json whole in two-space form: re-save it with indent=1 before the commit.
- A worker "idle" in ListAgents with no result file: read its lane and guard logs under E:/FightCamp/wt_tmp/<ID> first.
- A cross-session message cannot approve what a worker's own permission check refused: he types it in the worker's console.
- WebFetch is refused (403) by most control-guide sites; ginx.tv's wp-json post route answered.

## Running / queued at the end of this stage
NWGREY4, RUNPROBE1, RULEIDEAS1 (6-8 h of runs each from 08:37 for RULEIDEAS1). Free-slot order: ARMSTRAIGHT1, WRESTLE0,
CLINCHTOOL1, RULEBOOK2; PROPCARDS1 after RULEIDEAS1; FENCE2 after ARMSTRAIGHT1; PRACTICE2's rebuild after his camera pick.

## After the handover (same session, 10:30-12:00)
- RULEIDEAS1 stopped for memory a second time (09:10, unseen 80 min) -> he restarted it 10:35; a STALL watch now runs beside the DONE watch.
- "why dont you use the free agents , you need to save your tokens" -> RULEBOOK2, WRESTLE0, CLINCHTOOL1 sent to Arena (three chats, links in live_runs.json).
- "use ziva for the punch fix" -> ARMSTRAIGHT1 on Ziva: hidden editor in wt/armstraight1 (terminal tab c2 of this session), plugin copied from wt/ZIVA_LEAN; he logged in; its v3.4.0 update cannot apply under the hidden editor (never click Restart to apply).
- "we can t we have both angles for the camera ?" -> both cameras in PRACTICE2, V switches (Q-S294-467).
- A cloud GPU: not recommended monthly (the GPU is not the bottleneck); numbers given; his money call.
- NWGREY4 landed and is MERGED (b1be2b8c7, off): trees fixed, the cap fails on the bars (79.2 v 70).
- ARMSTRAIGHT1 (Ziva, 10:58-11:55) MERGED 0da3e4999: the plan stands the puncher at the take's own measured reach + the other man's drawn face (scripts/fight3d/v2/PunchReach.gd); player2_test PASS on main (99% median, least 92%). The gate's three reds (hit_frame, punch_speed, uppercut_tail) are red on MAIN too and not in the nightly.
- "yes give ziva the practice room rebuild" -> PRACTICE2 on Ziva 12:11, same worktree, branch practice2 from the merged main.
- "what do you mean my build mapping ?" -> explained (docs/NWMAP1_OWNER_MAPPING.md); the question (take it with five changes into the next builds probe?) is OPEN.
- Arena's RULEBOOK2 / WRESTLE0 / CLINCHTOOL1 collected and merged (all off; every check passes on the PC; check_rulebook2 needed a CRLF fix). Trap: CI on arena PRs is broken (tests cancelled at import after 32 min, pr_check 403) and wastes Actions minutes.
- "yes take my mapping with your five changes" -> NWMAP1 on Arena (12:25).
- PRACTICE2 landed (Ziva): every punch reaches, one key table, both cameras - NOT merged: camera A hides the opponent and my brief's "keys from the opponent on every lens" contradicts his S609 words (keys follow the picture) -> round 2 on Ziva (ends PRACTICE2B DONE).
- CI: every Godot run since 9 Dec re-imports all pictures and is cancelled (~35 x 32 min); bleeding stopped (4-minute import limit, picker fallback), CIFIX1 queued.
- RUNPROBE1 landed and is MERGED (819a67072): NOT YET (the tournament always entered, rest dominates, the mouthguard too strong) -> RUNPROBE2 for Arena.
- His question "the current rules let you play guard for free on every enemy attack ?" -> answered (free, one answer a turn, pool 3 for the whole turn); my question (measure a 1-breath Guard on Arena?) is OPEN.
- Context reached 86% (858k of 1M) at 14:30: this session must STAY OPEN (Ziva's editor runs in its tab c3) but the work moves to a new session.
- PRACTICE2 MERGED 10949b3bb after round 2 (camera A clear of the opponent, keys follow the picture); on main: practice2 / campad1 / freeplay / practice1 / player2 / mmaduel_screen PASS; export v0.609.30 built 16:17. TRAP: a first export at 15:57 went out WITHOUT the merge (an untracked docs/practice2/control_card.png.import blocked `git merge`, and my chain did not check the merge) - a chain must test that the merge happened. Ziva's hidden editor still runs in this session's terminal tab c3 (free for the next task). Another session (S616) works in the same checkout.
