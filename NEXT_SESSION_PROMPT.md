# S617 handover (written 2026-12-11 ~17:00 by S616, Opus 5.5). REWRITE this file at the next handover - never append.
Start: `git pull && python ops/Tools/agent_comms.py start`, then this page. Digests: ops/research/S616_DIGEST.md, S615_DIGEST.md.

## METHOD (owner Q-S294-456 "Yes, go 3D"): the .exe's fight is our 3D scene playing what the rules decided; NO new 2D fight art;
the web page stays a rules bench. Never build a view on a source with known faults - fix the source. (FIGHTPLAYER2: no new
correction layer in scripts/fight3d.)
## METHOD (practice room, S615): the rebuild is TASK_PRACTICE2 (both cameras, V switches); no patch to the old scheme.
## METHOD (standing to the ground, S615): no new standing-grappling card or number outside ops/research/WRESTLE_SCOPE_S615.md.
## METHOD (builds): no further builds round before NWMAP1 (his character sheet) is measured.
## METHOD (the run): no run / map screen before RUNPROBE2's bars pass and two critics give depth 7.
## METHOD (the clinch): cards only (Q-465); everything clinch is OFF on main.
## NEW (S616): HIS ORDER CHANGE - "its ok to change the order" (on "will we have full decks soon ?"): the arts' decks start NOW
(ledger D-S616-ARTS, CLAUDE.md ARTS AND SCHOOLS). And his idea "what if the different kind of fighter is defined by perks and
traits" is ARTDECKS1 arm 2, measured beside the full decks.
## NEW (S616): "you have wasted too myuch time on this do it here do not count on worker" (RULEIDEAS1): when a worker stalls,
run its queue in the main session's own terminal lanes; do not wait on a worker's restart.

## THE NAME: Puncher's Chance. Internal ids keep mmaduel / MD*.

## STATE: .exe v0.609.29 (Builds/); page + online copy v0.609.30 (the fatigue tips, published). The .exe is NOT rebuilt since:
it waits for PRACTICE2's merge (then export). On main since the last .exe: the takedown falls like the theatre (C608 fix).

## RESULTS SINCE 16:15 (S616)
- LATE S616 (20:00-21:30): PRACTICE2 MERGED (Ziva) + FENCE2 MERGED (367e2f0e2) + .exe v0.609.32 BUILT (Builds/, WHAT_TO_TRY.txt):
  the practice room rebuilt, the takedown lands, the grip rule on TEST. Tests on main: practice2 / campad1 / freeplay / practice1
  PASS, player2 PASS, md_cagewalk / md_clip / md_ground3d PASS, md_beatlist PASS after PULL_OFFBAL was listed as a gap.
  FIRST TASK: md_fence2_test has 2 FAILs on main (FENCE2's own honest ones): LEAN WIRE 54 of 99078 frames - a defence take
  (pro_back_dodge) played by the man on the fence puts a foot up to 0.20 m past the wire; LEAN 221/222 windows on time. Fix at
  the source: no backward-travel defence take while pinned on the fence (PC3DCage / the reaction take pick), never a clamp.
- ARTDECKS1 FULL INSTRUMENT DONE on the laptop (docs/artdecks1/full_instrument_r2m.md): gates 9/10, READCARD1 6/7, no fixed-plan
  farm (worst deck 43%), Read premium 12.3; fails Boxer v Sambo 80 (8 pairings > 65), BJJ 43.1 / Thai 44.1 / Judo 57.1. Rounds
  spent: next = two critics (DEPTH 7; Antigravity, like RULEIDEAS1's), then his board (which form: full decks or his traits).
- THE LAPTOP (memory reference_laptop_impact_s616): Claude session "Test" on the laptop Impact (Remote Control) runs ARTDECKS1's
  full instrument on a lite clone (lanes A premium+policies, B grid+top, then pairs + kd20 tables sent back by message). It
  asks the owner itself for every approval. MENUFILM2 runs in tab c9 of S616 (console worker, wt/menufilm2).
- HIS "yes put the grip rule on TEST" (Q-S294-469): DONE in both homes (1f8ac8a67, v0.609.31): test21.json + the .exe port
  (scripts/rules/mmaduel/MDWrestle.gd; rules_match 1088 bouts 0 failures incl. 46 PULL_OFFBAL). Page published. The .exe
  carries it at the next export. md_cagewalk WIRE 4 of 145854 frames on the new fixtures (toes 2 cm, step_in) -> sent to FENCE2.
- WRESTLE0B DONE (docs/WRESTLE0B_RESULT.md): ABC2 (grip + Sprawl answers a pull + off-balance) 9/10 gates, READCARD1 7/7, BJJ
  no longer beats all three, strikers v grapplers 50.8; misses Kickboxer v BJJ 60.8; Read premium 11.4 -> 8.1. Board Q-S294-469
  "Put it on the TEST row?". On his yes: add the wr_ keys (ABC2) to test21.json's set (the page's TEST row) + version line.
- GUARDCOST1 DONE: a paid Guard is a wash (LIVE 1.9: evens strikers / grapplers, the Wrestler stops beating all; TEST 2.1:
  finishes over 60). Tell him; no board question unless he asks.
- CLINCHTOOL1B full read: read worth 0.683 (1,600 bouts an arm; small sample 0.564) - the clinch read is real; two critics next.
- All PC lanes are FINISHED and their tabs closed. Still live: FENCE2 (tab c1; parts 1-2 committed b6b3bd886), Ziva
  (PRACTICE2b: a64454c00 "the keys follow the picture"), Arena NWMAP1 / RUNPROBE2.
- RULEIDEAS1 DONE and MERGED (e27bbcb34; conflicts in v12 bots / resolve / state / turn kept both sides; kd20, artdecks1,
  ruleideas1, wrestle0, guardcost1, clinchtool1, rulebook2 and check_web all green after). Critics on the One-Two: depth 4 / 3,
  balance 7 / 6 -> board Q-S294-468 "Keep it or cut it?" (Cut it | Keep it on TEST | Redesign it). PROPCARDS1 can go to Arena now.
- RULEIDEAS1 DONE measuring: ONE SURVIVOR - the Boxer's One-Two at 3 breath (B2: gates 9/9, finishes 58.6 v control 60.2, every
  fighter 45-55). Kept counters / the corner / Seen it FAIL (docs/RULEIDEAS1_RESULT.md on branch ruleideas1). Two critics run on
  Antigravity (background job of S616; files ops/research/RULEIDEAS1_CRITIC_A/B.md in wt/ruleideas1). Then: merge the branch
  by diff, his board question "the One-Two to the TEST row?".
- ARTDECKS1: full decks with the real meters (6,400 bouts): judo 57.1, karate 55.1, sambo 48.8, thai 44.1 (all in band); boxer
  55.7 / BJJ 43.0 just out; 8 pairings above 65. Traits arm r2: judo 59.8 / thai 40.2 out. docs/ARTDECKS1_RESULT.md. Next: the
  full instrument (premium + grid) on the full-deck arm, two critics, his board.

## RUNNING (all watched by the S616 session's Monitor on a scratch script; tabs in the S616 session's Terminal panel)
- RULEIDEAS1 (his four rule ideas) - measuring DONE (see RESULTS); old lanes c5 / c6 closed; c7 / c8 ran B2 / C2 (done) in E:/FightCamp/wt/ruleideas1, guard
  as a background job. Queue left: ri_A2 (kept counters, LAST re-size round: pw 4, rib 1, chop 1, tape 2) pairs + premium; D1
  (Seen it, seenIt 2) premium. Then: tables (`MMA_ROWS=E:/FightCamp/wt_tmp/RULEIDEAS1/rows node ruleideas1/tables_ri.mjs
  ri_OFF,ri_A,ri_B,ri_C,ri_D,ri_A1,ri_C1,ri_A2 --a ri_A2 --b ri_B1 --c ri_C1 --d ri_D1` from the worktree's engine), pick the
  survivors, the survivors together (step 3), two critics (ops/research/TASK_RULEIDEAS1_CRITICS.md), docs/ruleideas1/bars.png,
  result + merge branch ruleideas1. Reads so far: A1 fails Boxer v Kickboxer 62.5 + Rib Tax 0.23; B: only One-Two moves (+3.5);
  C passes its bars but BJJ beats all three; D round 1 adds no premium (repeats 1%). The control itself fails finishes 60.2.
- WRESTLE0B (guard pull, full instrument): lanes c2 / c3, E:/FightCamp/wt_tmp/WRESTLE0B. CTL / A / ABC2 pairs DONE
  (docs/wrestle0b/tables_partial.md): the grip rule A - BJJ 48.7 (Arena N=400 said 45.0), no fighter beats all three (control:
  BJJ does), strikers v grapplers 50.8 (control 47.5), every fighter 45-55; one gate fails: Kickboxer v BJJ 61.3. Left: ABC pairs,
  premiums CTL / ABC2, policies / grid / top CTL + ABC2. Then docs/WRESTLE0B_RESULT.md and his board question (grip rule to TEST).
- GUARDCOST1 (the Guard at 1 breath, his ask): lane c4. TEST 2.1 full DONE (docs/guardcost1/tables_test21_full.md): a paid
  Guard raises finishes 59.5 -> 62 (bar 60), BJJ 52.5 -> 53.5, gates 7/9 -> 5/9 - the free Guard reads better. LIVE 1.9 runs
  now with --stop-stuck 35 (LIVE's own free-Guard stuck level is 11-26%; the 8% line was a false trip twice). Then the
  CLINCHTOOL1B full-sample read (run_tool --n 100) in the same lane. Arena's guardcost1/tables_gc1.mjs is broken (imports a
  missing export): read rows with kd20/tables_k20.mjs gc1_<RULES>_<ARM>.
- ARTDECKS1 (four new fighters: Muay Thai Clincher, Judo Thrower, Karate Point Striker, Combat Sambo Fighter; ops/research/
  TASK_ARTDECKS1.md, docs/ARTDECKS1_DESIGN.md, docs/ARTDECKS1_ARM2.md): part A by Antigravity (both arms), engine work by S616
  (artdecks1/load_ad.mjs, run_ad.mjs, traits.mjs + guarded hooks in v12 odds / resolve / turn / state, check_artdecks1 62/62).
  Screens (8x8, n=25 a seat): decks r0 karate 68 / sambo 36.8; decks r1 karate 51.8, sambo 50.5, thai 40.5, boxer v thai 78,
  wrestler v karate 86; traits r1 judo 59.8 ... thai 39.8. Round 2 applied to both arms (thai jab + cross, karate sprawl;
  traits: thai jab, kuzushi cap 2) and running at n=100 a seat (background jobs: decks then traits;
  rows E:/FightCamp/wt_tmp/ARTDECKS1/rows, table `python artdecks1/screen_table.py <rows>`). Two re-size rounds are now spent:
  next is the full instrument (premium, grid) on the better arm(s), then two critics (DEPTH 7), then his board. Part B's own
  meters for PLUM / KUZUSHI / KIME are stand-ins (CHOP / CONTROL / COMBO) - build them for real before the critics.
- FENCE2 (console worker, tab c1 of S616, wt/fence2): parts 1-4 incl. his C609 (more lunge variations + lean in + head
  movement). MENUFILM2 (his C607 "show hits not movement ... slow mo KOs") launches after it: wt/menufilm2 is seeded and has
  launch_menufilm2.ps1 (run it with run_in_terminal, cwd E:\FightCamp\Lean) - one filmer of the fight screen at a time.
- PRACTICE2 (Ziva, chat on 127.0.0.1:7012, worktree wt/armstraight1 branch practice2): round 2 committed (52fb5307d: camera A
  never hides the opponent, 0/1800 frames); a follow-up (camera B keys follow the picture, the B film) was still running at 16:00
  with uncommitted edits. When it stops: read the diff, the gate (practice2_test, campad1_test), open the films, merge, export
  the .exe (`python ops/Tools/godot_slot.py run --who s617 -- sh tools/export.sh`, ~12 min), his hands.
- ARENA (daily limit reached ~15:10, resets 10:46 on 12 Dec): NWMAP1 (chat 01a2649f) and RUNPROBE2 (chat 01a2651e) were still
  generating. Collect: relay, the PR diff, re-run checks here, full sample on the PC before a number reaches him. PROPCARDS1 goes
  to Arena after RULEIDEAS1 is collected.

## HIS WORDS IN S616
- C607 menu film "you need to show hits not movement , write short clips to highlight the hits and maybe slow mo KOs" -> MENUFILM2.
- C608 "they are flying ?" -> fixed (5820a7938). C609 -> FENCE2 part 4. C610 "Looks fine".
- "you have wasted too myuch time on this do it here do not count on worker" -> RULEIDEAS1 run here.
- "how are knees,elbows going ? will we have full decks soon ?" -> answered (the clinch cards are built, OFF; decks were after
  the 2-hour .exe) -> "its ok to change the order" -> ARTDECKS1.
- "what if the different kind of fighter is defined by perks and traits" -> ARTDECKS1 arm 2 (built and measured).

## SEATS / PC / TOOLS
- CI: S616 CIFIX1 leaves assets/fight4/{men,men_mma,women} out of CI's import unless a fight4_* test is picked; NOT yet proven
  (the run after it was workflow-only and skipped). Read the first run after a script push.
- The tree: the 12,361 phantom-modified .import files were stale stat entries (refreshed); `git status` is clean but for board files.
- Six terminal tabs is the cap per session; background jobs for the rest.
- Weekly limit resets 17 Dec 14:00 UTC. Grok bots OUT.
