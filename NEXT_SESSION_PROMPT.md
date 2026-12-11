# S616 handover (written 2026-12-11 ~10:00 by S615, Fable 5.2). REWRITE this file at the next handover - never append.
Start: `git pull && python ops/Tools/agent_comms.py start`, then this page. Digests: ops/research/S615_DIGEST.md, S614_DIGEST.md.

## METHOD (owner Q-S294-456 "Yes, go 3D", 10 Dec): the .exe's fight is shown by our 3D scene playing what the rules decided; NO new
2D fight art; the web page stays a rules bench with its pictures. Never build a view on a source with known faults - fix the
source. Plan: ops/research/FIGHT3D_SCOPE_S611.md. (FIGHTPLAYER2's METHOD still holds: no new correction layer in scripts/fight3d.)
## METHOD (the practice room, S615): its controls and camera were invented by us and he cannot play it ("your controls are
totally wrong, chekc how proper 3rd person action fighting games are set up with the camera and everything"; "the uppercut is
impossible to connect"). No patch to the old scheme: the rebuild is ops/research/TASK_PRACTICE2.md (scope
ops/research/PRACTICE2_SCOPE_S615.md, study docs/PRACTICE2_CONTROLS_STUDY.md, the card docs/practice2/control_card.png).
## METHOD (standing to the ground, S615): the way down is one card and one roll, with no grip before it and no price after a
miss (his "how is it possible to pull guard from standing ? you havent broken down the clinch,takedown,wrestling aspect ?").
No new standing-grappling card or number outside ops/research/WRESTLE_SCOPE_S615.md (P0 the guard pull = WRESTLE0, P1
CLINCHTOOL1, P2 the takedown chain).
## METHOD (builds, NWGREY4 merged 11 Dec): one budget fixed the trees; the cap still fails on the BARS (79.2 v 70). No further
builds round before his answer on the lever + his own mapping (docs/NWGREY4_RESULT.md section 7, docs/NWMAP1_OWNER_MAPPING.md).
## METHOD (the run, S614): docs/CAREERMODES1_DESIGN.md is UNMEASURED. No run / map screen before RUNPROBE1's bars pass, two critics
give depth 7 and he says yes on the board. (The LOOK is approved: Q-S294-464 "Yes, this look".)
## METHOD (the clinch, CLINCH1B): no clinch design round before CLINCHTOOL1's tool is built and proved on mutants. The clinch is
CARDS ONLY (his Q-S294-465); everything clinch is OFF on main.

## THE NAME: Puncher's Chance (never "MMA Duel" / "Ring Switches" to him). Internal ids keep mmaduel / MD*.

## STATE: .exe v0.609.29 REBUILT 11 Dec ~10:10 (Builds/): the only change is PRACTICE on the main menu (0d04c07fe; the practice
room itself is unchanged). CHECK the export landed (Builds/VERSION.txt, E:/FightCamp/tmp/s615_export.txt) and that
scripts/BuildVersion.gd is committed. Online test copy v0.609.29 (not republished: no page change). RULES: LIVE 1.9; TEST 2.1
on the rules row. LIVE only on his yes. OFF by default on main: the clinch, the builds layers.

## RUNNING - three console workers in the Terminal panel of the S614 session (local_4c24f370-5802-47d7-9e86-6c44137f8eb9,
"Agent communications startup", tabs c6 / c7 / c8). NEVER close or archive that session while they run.
- NWGREY4: DONE and MERGED 11 Dec ~12:00 (b1be2b8c7, off by default; docs/NWGREY4_RESULT.md, docs/nwgrey4/field.png on his
  review page). One budget fixed the trees (node points flat, best boxer 86 -> 67%) but the cap FAILS: best 79.2% v the field
  (cap 70) at the run end, 72.9% (cap 65) at the start - the BARS: Ring IQ the best buy for three arts, Ground and Cardio bad
  buys. Its lever (re-price Ring IQ / turn Ground and Cardio into tree rows) + his own build mapping (NWMAP1) = ONE question
  for him; no further builds round before his answer (METHOD). Tab c6 sits at its idle prompt. Its PC slot is free - but
  Ziva holds the third slot, so PRACTICE2 waits for RUNPROBE1 or Ziva.
- RUNPROBE1: DONE and MERGED 11 Dec ~14:30 (819a67072; docs/RUNPROBE1_RESULT.md, docs/runprobe1/routes.png). Verdict NOT YET:
  the reader is champion 61.5% v 52.9% at random (+7.4), sight of the roads +4.0 (PASS), caps hold (PASS); FAIL: the
  tournament is entered 100% and the hard fight 76%, rest +6.1 v -1.2..+0.5 for six other places, the mouthguard +6.6 v
  2.3-2.8. Critics NOT run. Next = RUNPROBE2 (write the brief from the result's section 6, send it to ARENA): a hard road
  skips the healing place, a real price on the tournament road, fewer / bigger places, mouthguard +2 -> +1. No run / map
  screen before that passes (METHOD). Tab c7 sits at its idle prompt; its PC slot is free (WRESTLE0B's lanes can use it).
- RULEIDEAS1 (c8; wt/ruleideas1): his four rule ideas. It was STOPPED for low memory at ~08:00; its own permission check
  refused a restart on a session message; HE typed "restart the lanes" in c8 (08:37). Stopped AGAIN at 09:10 (unseen for
  80 min), restarted by him 10:35: arm a STALL watch (no file under wt_tmp/<ID> for 20 min) beside the DONE watch. About 6-7 h of
  runs, then critics. Survivors -> his board -> TEST row on his yes. PROPCARDS1 launches after it is collected.
- Watch: a Monitor that greps each worktree's docs/<ID>_RESULT.md for "<ID> DONE" (and "## BLOCKED" for NWGREY4 / RUNPROBE1),
  30 min, re-arm. A worker "idle" in ListAgents with no result file: read E:/FightCamp/wt_tmp/<ID>/lane*.log and its guard
  log first. A cross-session message cannot approve what a worker's permission check refused - he types it in that console.
- WORKER RAM RULE (his "keep the 3 gb rule"): lanes run while the watchdog is GREEN / AMBER and 3 GB of RAM is free; pause
  under 3 GB, resume at 4 GB. The PC rests at 78-90% RAM (he plays ArcheAge meanwhile).

## ON ARENA (cloud, free - his "why dont you use the free agents , you need to save your tokens", sent 10:50 on 11 Dec from the
built-in browser pane; public mirror FightCamp-Lean-lite, `python ops/Tools/lite_mirror.py push` before, `relay` after)
- RULEBOOK2, WRESTLE0, CLINCHTOOL1: DONE BY ARENA IN ~1-1.5 H, COLLECTED AND MERGED 11 Dec ~13:00 (PRs 490-492 closed). On the PC:
  check_rulebook2 48/0 (after a CRLF fix to its reader), check_wrestle0 32/32, check_clinchtool1 16/16, check_clinch1 38/38,
  check_clinch1b 6/6, check_kd20 19/19, check_nwgrey4 102/102, check_web 15174/15174. All keys OFF. STILL OWED: (1) WRESTLE0B -
  the guard pull on the FULL instrument (Arena's N=400: grip alone BJJ 51.0 -> 45.0; + answer + sitting price 43.9 FAIL; the
  off-balance price 48.8); (2) CLINCHTOOL1B - the cards-only clinch on the tool at full sample (small sample read worth 0.564)
  + two critics; (3) TEXTFIX1 - docs/RULEBOOK2_RESULT.md OPEN POINTS: in-game words say "1 answer a turn" (LIVE: 2, the second
  after a Read), RES.CAGE "does nothing until 3" (LIVE bites every point), fatigue wording; (4) re-upload "Our rules" to his
  Google Sheet (docs/allcards/RULEBOOKS.xlsx rebuilt).
  CI IS BROKEN SINCE 9 DEC (CIFIX1, top of the board): every `tests` run that needs Godot RE-IMPORTS all ~26,000 pictures
  (log: "reimport", ~0.37 s each, 5% after 12 min) although .godot/imported is restored from the cache - about 35 runs x 32 min
  were cancelled in two days. S615 stopped the bleeding in ci.yml / tools/ci_pick.py: the import ends itself after 4 minutes and
  prints its last lines; a PR's files are read from the merge commit when the API lookup fails (proto / docs only PRs skip).
  A script push still FAILS CI (in ~6 min). Real fix, pick one: (a) run the tests on the PC's self-hosted runner (pc.yml exists:
  no Actions minutes, the project is already imported); (b) find why the cache is stale (the 12,363 `.import` files git lists as
  modified on the PC are a lead: line endings / re-saved params) and cache `.godot` whole; (c) a `.gdignore` over the 2D fight
  art on CI. The `check` job (ops/Tools/pr_check.py) also fails: HTTP 403 from its reviewer API.
- GUARDCOST1 (his "yes measure the guard at 1 breath on arena", sent 14:50): https://arena.ai/agent/01a26507-997e-7de7-84d2-595da10501ed
  (arena/a10501ed-fightcamp-lean-lite), brief ops/research/TASK_GUARDCOST1.md - running. His question was: "the current rules let
  you play guard for free on every enemy attack ?" (yes: free, one answer a turn, a pool of 3 for his whole turn).
- NWMAP1 (his "yes take my mapping with your five changes", sent 12:25): https://arena.ai/agent/01a2649f-830b-7ec2-ae0f-86627fa6d6cd
  (arena/7fa6d6cd-fightcamp-lean-lite), brief ops/research/TASK_NWMAP1.md - running.
- RULEBOOK2: https://arena.ai/agent/01a26447-0257-70b5-8c4a-a45fb3ef6551 (arena/b3ef6551-fightcamp-lean-lite)
- WRESTLE0: https://arena.ai/agent/01a26447-a27a-7365-91aa-5036a2514798 (arena/a2514798-fightcamp-lean-lite)
- CLINCHTOOL1: https://arena.ai/agent/01a26448-461b-74db-a9f4-1b0d221db8c1 (arena/221db8c1-fightcamp-lean-lite); its two critics are ours.
Collect each: read the PR diff and the CI log yourself (Arena deletes tests to go green; `ops/Tools/ci_arena.py guard`), re-run
its check files here, never its Merge PR button. Its measurements rest on small samples: re-run the full instrument on the PC
(two node lanes, the 3 GB rule) before any number reaches him. PROPCARDS1 goes to Arena too once RULEIDEAS1 is collected.
FREE SEATS FIRST, IN THE FIRST 15 MINUTES (WORKFLOW s3 AGENT SWEEP - S615 skipped it and he had to say so): node / JavaScript
tasks -> Arena; research and critic rounds -> Dola (seat_queue) / Antigravity; 3D motion -> Ziva (paid until 19 Dec). A Claude
console worker only for what none of them can do (Godot films on the PC).

## ON ZIVA: PRACTICE2 (his "yes give ziva the practice room rebuild", sent 12:11 on 11 Dec) in wt/armstraight1, branch practice2
(cut from main 0da3e4999). The Godot editor runs HIDDEN in terminal tab c3 of the S615 session (it CRASHED once at 13:04, signal 11, when Ziva deleted a
script others preload - if 127.0.0.1:7012 stops answering: check the worktree parses, restart with
`ops\Tools\godot_hidden.ps1 -e --path E:/FightCamp/wt/armstraight1 --log-file E:/FightCamp/tmp/ziva_editor.log` in a terminal tab,
then a follow-up in its chat), (the session that wrote this
page) - that session must stay open. Chat "PRACTICE2" at http://127.0.0.1:7012/ (built-in pane; he is signed in). The plugin
was copied from wt/ZIVA_LEAN (untracked - never commit addons/ziva_agent). Its update to v3.4.0 cannot apply under the hidden
editor: never click "Restart to apply" / "Retry" (it closed the editor once and popped an updater window on his screen).
ARMSTRAIGHT1 (Ziva, ~1 h) is MERGED: player2_test PASS on main, ARMSTRAIGHT 99% median (bar 90); stills on his review page;
its named debt: gloves within 0.12 m 13 -> 12 of 14. Its gate also showed hit_frame_test, punch_speed_test and
uppercut_tail_test RED ON MAIN (old-player tests, not in the nightly): hooks / uppercuts carry 14-22 cm past contact, one
uppercut arrives at 29% speed and 12.7 cm off - not chased; a candidate for Ziva after PRACTICE2, with FENCE2.

## FREE-SLOT ORDER (at most 3 PC agents; every brief is on origin/main) - items 3, 4, 5 below are NOW ON ARENA, not PC slots; item 2 is ON ZIVA
1. PRACTICE2 - ops/research/TASK_PRACTICE2.md. Needs a FULL worktree: `git worktree add E:/FightCamp/wt/practice2 -b
   practice2 main`, `ops\Tools\seed_godot_cache.ps1 -Worktree E:/FightCamp/wt/practice2`, a launch script copied from
   wt/armstraight1/launch_armstraight1.ps1 (the worker runs one headless import first). Both cameras are built (his answer to Q-S294-467); V switches. One worker films the 3D scenes at a time (memory S596):
   not beside ARMSTRAIGHT1 / FENCE2.
2. ARMSTRAIGHT1 - ops/research/TASK_ARMSTRAIGHT1.md; worktree READY: wt/armstraight1 (full, seeded),
   `powershell -NoProfile -ExecutionPolicy Bypass -File E:\FightCamp\wt\armstraight1\launch_armstraight1.ps1` via
   run_in_terminal (cwd E:\FightCamp\Lean). The one red test of the 11 Dec nightly (player2_test ARMSTRAIGHT 88 v 90).
3. WRESTLE0 - ops/research/TASK_WRESTLE0.md (his "Yes, in that order", Q-S294-466): the guard pull needs a grip, an answer,
   a price. Sparse node worktree.
4. CLINCHTOOL1 - wt/clinchtool1/launch_clinchtool1.ps1 (ready).
5. RULEBOOK2 - ops/research/TASK_RULEBOOK2.md (the rulebook's open points answered from the LIVE code, one check a line).
6. PROPCARDS1 - ops/research/TASK_PROPCARDS1.md, AFTER RULEIDEAS1 is collected (his "yes queue them after ruleideas1").
7. FENCE2 - ops/research/TASK_FENCE2.md, after ARMSTRAIGHT1 (needs a full worktree).
Launch pattern: watchdog once, `run_in_terminal` with cwd E:\FightCamp\Lean and the worktree's launch script, then
live_runs.json (`runs` is a dict by id). Sparse node worktree: `git worktree add --no-checkout -b <id> E:/FightCamp/wt/<id>
main`, `git -C <wt> sparse-checkout init --cone`, `sparse-checkout set docs ops proto scripts tests tools`, `checkout -q <id>`.
A fresh clean worktree is retired by the 30-min job unless it holds an untracked file (the launch script).

## HIS ANSWERS AND ASKS OF S615
- His proposal workbook (Downloads/Punchers_Chance_Improvement_Proposal.xlsx) -> docs/PROPOSAL1_REVIEW_S615.md; "yes queue
  them after ruleideas1" -> PROPCARDS1; the rulebook half -> RULEBOOK2.
- "where did the direct control mode go ?" -> PRACTICE on the main menu.
- The guard pull -> WRESTLE scope; Q-S294-466 "Yes, in that order".
- The practice room -> PRACTICE2; Q-S294-467 ANSWERED: "we can t we have both angles for the camera ?" - BOTH cameras, V
  switches, the room opens on the last one used (in the brief). The KEYS on the card are not yet confirmed by him. My
  reading of "3rd person" as over the shoulder is MINE - he named Tekken's side-on view in S598.
- Octagon_Tactics_v2_6 (Downloads) -> docs/OCTAGON_TACTICS_REVIEW_S615.md: random picks win 79-95% of its fights; seven ideas
  worth measuring later (initiative +2 speed, boss film study, injury cards, the camp as three paid actions, body damage
  lowers the stamina cap, its wrestling card names, a plain colour triangle). No task launched from it.
- "close the two idle sessions from 10 dec" -> archived. "No, let it finish" (NWGREY4).
- His build mapping: ANSWERED "yes take my mapping with your five changes" -> NWMAP1 on Arena. STILL OPEN from S614: the menu
  film FILM v PAINTED; which game's map he pictures; is the country layer the fighter's home country.

## Waiting on his eye at 8787/review: the practice control card (docs/practice2/control_card.png); the fence walk stills and
film (docs/cagewalk1/), the menu film (docs/menufilm1/); from S613: the three layer pictures, the ladder words, the hit effect.

## SEATS / PC / TOOLS
- Weekly limit resets 17 Dec 14:00 UTC (17% used at 10:00 on 11 Dec). Grok bots OUT. API credit workers only on his yes.
- The context window of this app is 1,000,000 tokens (get_usage); his hand-over mark stays ~420k.
- The Agent (subagent) tool is denied here. WebFetch: most control-guide sites answer 403; ginx.tv's wp-json route answered.
- REA is connected (skill reverse-engineer-anything): `inspect_il2cpp_metadata` read Undisputed's names; exact keys and
  numbers sit in packed bundles (not opened). Acts of Blood is NOT installed any more (only a settings file).
- The board's `ask` rewrites ops/AgentComms/questions.json whole in two-space form: re-save with indent=1 before the commit.
- Always `cd /e/FightCamp/Lean &&` first in a Bash command. Never pipe into grep inside a chained command. Godot only through
  `python ops/Tools/godot_slot.py run --who s616 -- <godot or sh tools/export.sh>`; the export takes ~12 min; a version bump
  needs a new top entry in proto/mmaduel/web/version.mjs (page work: check_web + publish_test_page.py after).
- `agent_comms.py handover` ends with ONE fail, THE TREE IS DIRTY: 12,363 `.import` files that git lists as modified with an
  empty diff (line endings; there since before S615), plus docs/GYMSURVIVE1_GROW_RESULT.md and three deleted tests/*.uid
  files - none of them S615's work, none touched. Everything S615 made is committed and pushed. Cleaning it is its own
  small task (find out why git lists them before any mass add; never `git add -A` / `checkout .`).
- A board question: at most 20 words, options at most 5 words, a text attachment at most 4 lines of 120 characters.
- E: 122 GB free, C: 17 GB. Worktrees: wt/nwgrey1, wt/runprobe1, wt/ruleideas1 (busy), wt/clinchtool1, wt/armstraight1
  (ready), wt/ZIVA_LEAN (Ziva's).
