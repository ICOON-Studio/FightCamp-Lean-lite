# S616 digest (11 Dec 2026, Opus 5.5)

## His words acted on (8787/review comments)
- C608 on takedown_fence.png: "they are flying ?" -> FIXED (5820a7938). The fight screen played a takedown from the feet at
  the data's even key spacing stretched to the beat's 3 s: the thrown man hung ~1.5 s and glided the last 0.17 m. PC3DGround.fire
  now uses the Grappling theatre's fall timing (GrappleTiming.key_times_shape, GrappleBrowser.LANDS_S 1.9 s, accelerating, at
  real speed; the hold waits). Probe tools/s616_float_probe.gd: bottom man on the mat at 2.0 s (was 3.6 s). Stills
  docs/s616_fall/ (on his review page). md_ground3d 0 failures; md_cagewalk, md_clip, grapple_timing/pose/contact, theatre,
  file_limits PASS.
- C609 on the walk film: "the forward and backward lunges look good, need more variations of that and add leaning in and head
  movement simultaneously too" -> FENCE2 part 4 (owned takes that move feet, trunk and head together; no layer).
- C607 on the menu film: "you need to show hits not movement, write short clips to highlight the hits and maybe slow mo KOs"
  -> ops/research/TASK_MENUFILM2.md (after FENCE2: one filmer of the fight screen at a time).
- C610 ladder words: "Looks fine".

## Done
- TEXTFIX1 (9102c8730): the breath / fatigue / gassed tips say when fatigue is charged (end of a turn finished at 0 after
  spending - turn.mjs:113). The ANSWER and CAGE tips were already computed from the rules played (answerTip / cageTip).
  v0.609.30 line. check_web 15174/15174. Online copy published.
- RULEBOOK3 (f1d08e60a): the "Puncher's Chance rules" tab of his ALL_CARDS Google Sheet replaced (170 rows) through the Sheets
  connector; two "hold 2 answer" lines fixed in rulebook_ours.py. check_rulebook2 48/0.
- GUARDCOST1 merged (5149df603, Arena PR 493 closed): Arena stopped on the brief's 8% stuck line; the control on the same
  screen shows the Boxer's 12.6% is LIVE 1.9's free-Guard baseline (G1 12.5%, G2 11.9%; TEST 2.1 0%). Screen (50 bouts BOX v
  KICK): a 1-breath Guard is set 313 -> 115 times and soaks 5.88 -> 3.26 a bout. Full pairs n=300 x G0/G1/G2 x LIVE19/TEST21
  running (lane, tab c4).
- CIFIX1 (43000f218): 22,682 of the 26,402 imported files are the 2D card-fight pictures (assets/fight4/men, men_mma, women);
  every CI run since 9 Dec re-imported them and died (run 48786039397 at 2% in assets/fight4/women/layers). CI now writes a
  .gdignore over those three unless a picked test draws them (fight4_ground / overhand_runs / screen); import limit 14 min.
  Verifying on run 48788888372. Root cause of the RE-import itself (why the restored cache is not trusted) still unknown.
- The dirty tree: 12,361 `.import` files listed as modified were byte-identical to the index (git hash-object == index blob):
  stale stat entries, refreshed with `git add --pathspec-from-file` (nothing staged). Three orphan tests/*.uid removed.

## Launched
- RUNPROBE2 (Arena, chat 01a2651e): brief ops/research/TASK_RUNPROBE2.md (RUNPROBE1 section 6's four levers).
- FENCE2 (Opus console worker, tab c1, wt/fence2): parts 1-4 incl. his C609.
- WRESTLE0B (two node lanes, tabs c2 / c3): the guard pull on KD20's full instrument (proto/mmaduel/engine/wrestle0b/run_w0b.mjs
  = run_k20 with the WRESTLE0 loader): pairs n=300 CTL / A / ABC2 / ABC + premium; policies / grid / top on CTL and ABC2.
- GUARDCOST1 full (lane, tab c4), then CLINCHTOOL1B's full-sample read (run_tool --n 100, 1,600 bouts an arm).

## Seats
- Arena: daily limit reached ~15:10 (resets 10:46 on 12 Dec). NWMAP1 and RUNPROBE2 still generating; no new Arena task until
  then (PROPCARDS1 waits for it and for RULEIDEAS1).
- Ziva: PRACTICE2 round 2 committed (52fb5307d: camera A no longer hides the opponent, 0/1800 frames occluded); a follow-up is
  still running (camera B keys follow the picture, the film). Collect when it stops, then merge, export, his hands.

## Traps
- `git fetch origin <branch>` with --no-write-fetch-head does not set FETCH_HEAD: fetch into refs/remotes/origin/<branch>.
- A headless run gets no 3D view on the fight screen (PC3D needs a picture): probes go windowed on the hidden desktop.
- `git diff --name-only` shows nothing for the phantom-modified .import files; `git status --porcelain` lists them.
