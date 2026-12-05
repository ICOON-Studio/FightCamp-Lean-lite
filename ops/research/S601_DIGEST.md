# S601 digest (2026-12-05, Fable 5.2)

## Stage 1 - session start and his ask about the context window
- His ask: "context limit used to be 1 mil what happenned ? fix those". The window is 400k on Fable 5.2 (1M was Opus with the 1M
  option; ~/.claude/settings.json still says opus[1m]; a session cannot switch its own model - his pick in the model menu).
  Switched OFF for his account: connectors Higgsfield, Figma, Miro, Whimsical (158 tools). Memory index cut 22 KB -> 15 KB (the full
  old index is in MEMORY_ARCHIVE.md). Higgsfield is turned on per task with set_session_connector_enabled. Left on: rea (229 names).
- Nightly 12-05 @118b97712: 10 red files = the ten NIGHTRED598 fixed after the run. Nothing new (roadmap NIGHTLY1).
- SQ367 / SQ368 (Kalli, John synergy answers): already committed (545ff636e) and folded into docs/SYNERGY1_SHORTLIST.md.
- ops/research/TASK_DEFENCE6.md written (habits a person can learn; a learning reader 55+, a fixed-plan search before any pass;
  contract OK). Not launched: three PC seats full.
- ops/Tools/lite_mirror.py: the Lean setup is the default (without --lean it fetched the old repo's master). Status reads
  LITE head 57665381 source 23df1f5b.
- Running, not landed at 14:50: MOVEPUNCH1 (wt/walk2b), KICKBAL1 (wt/kickfight2), KICKUI1 (wt/kickfight3). CUP598's tab is idle
  (paused since 4 Dec). Old finished worker tabs still hold ~10 GB of RAM (RAM 84%).
- Launch order as seats free: RESOLVE3C, PROGRESS5, DEFENCE6.

## Stage 2 - his research ask, three landings
- HIS ASK (5 Dec): research the Steam Peek "Card Battler" list (rules / synergies / what we take, understood?, fits?, balance?,
  blends with MMA?), all arts (sambo, karate, judo, wrestling, bjj ...), the progression, fighter uniqueness by origin.
  -> ops/research/TASK_CARDBATTLER1.md in three parts: A games (John), B arts + progression (Kalli), C origins (Maria; Dola queued,
  app closed). ANSWERED 15:40: CARDBATTLER1_JOHN.md is a SUMMARY (his full file stays on his box: asked to paste it, SQ374 ->
  CARDBATTLER1_JOHN_FULL.md), _KALLI.md 47 KB, _MARIA.md 21 KB. Sources NOT verified. John's top 5: Hurt line and Rally (a way
  back), Threat clock and Smother, The Opening halves when hit, Out of gas cover and breathe, Family stamp.
  ARTSSCOPE1 (tab c2, main checkout) merges them into docs/ARTS_SCOPE_S601.md + docs/artsscope1/shortlist.png for his pick.
- KICKUI1 MERGED (65a3b6082): his nine kickboxing screen bugs, both homes, v0.600.12. One legality planWhy / plan_why at the click
  and at THROW. RULE SWITCH with it: TUNE.kickOpen 6 -> 0 (Low Kick / Teep cannot open a combination). Six fight tests PASS on
  main. Left: a fanned greyed card's red reason is covered by the next card. The public site was not pushed.
- MOVEPUNCH1 phase A MERGED as proof (07c2f0354; tools + sheets, nothing installed): head travel jab 0.40-0.65, cross 0.54-0.82
  head widths (film 0.3-1.0; today 1.29 / 2.05), trunk turn <= 13.5 deg, boots planted, lead-in before contact. Sheets opened by
  S601 (cross, hook): upright, head snaps, no fold. Film + sheets to him, Q-S294-401. Phase B = ONE re-render with LIVEGUARD1
  phase B (about 270 runs, 6-7 hours) on his word (Q-400 + Q-401).
- RESOLVE3C MERGED (ab833df2c): clarity 5, depth 5 (bar 7) - the third beat-screen round scored under the second. The critic's
  finding is the METHOD: the verdict is said in several places and the two homes disagree; ONE verdict card. His drawn 10/10
  (docs/resolve3/critic_10.png) went to him: Q-S294-402. No RESOLVE4 patch round before his answer.
- PROGRESS5 launched (tab c3). DEFENCE6 waits for a seat.

## Stage 3 - the research page, his answers
- ARTSSCOPE1 + 1B landed: docs/ARTS_SCOPE_S601.md + docs/artsscope1/shortlist.png (sent). HIS ANSWERS (board): Q-403 "At the
  fighter scale-up", Q-404 "Country and flag", Q-405 "All fourteen arts", Q-406 "Yes, real belts" -> written at the top of the scope
  page and in CLAUDE.md "How we work" 4 (ARTS AND SCHOOLS). Board: SCALEUP1 carries the six schools + belts; ARTS14 after the strangers.
- Q-402 (beat-screen drawing) got a COMMENT, no pick: "i see fighters shadow form their feet they are still look like they float".
  Seen on the stills: the WEB page draws no boot shadows at all and the hand's header lies over a boot; the .exe has them
  (Fight4Shadows). -> ops/research/TASK_GROUND1.md (first free seat). RESOLVE4 (briefed) still needs his yes or no.
- Briefed for his word: TASK_RESOLVE4.md (Q-402), TASK_RERENDER1.md (Q-400 + Q-401). DEFENCE6 launched 16:45.

## Stage 4 - his ground ask (5 Dec, evening)
His words: "i want to see how you will use grapplemap for the bjj and grappling moves , also the view when the game goes to
the ground i think should go to top down with nice camera transition , my recommendation is to break down the escapes and moves
and make it so there is some sequence of right moves to revers or escape and others with worst results".
- Read: assets/grapplemap/graph.json (public domain, 601 positions, 1,485 moves, both bodies; single leg 21, double leg 20,
  sprawl 4, throw 15, stand-up 26, escapes 56, sweeps 64), scripts/grapple (25 files, TheatreDirector has an overhead shot),
  GRAPPLEFIX1_TABLE (9 of 47 played moves pass the bars), topics/ground, takedowns_throws, paired_holds.
- Rendered today, no fixes: ops/previews/s601_takedown/sheet.jpg (double leg 1745-1748-1742-1741, single 1579, sprawl); sent to
  him and on /review. "head outside" and "drive and dump" did not render by title; the first double-leg picture was empty.
- Decision: a LOOK PROOF only, GROUNDVIEW1 (ops/research/TASK_GROUNDVIEW1.md): three films with the side -> top-down camera
  move, one escape tree (right / half / wrong steps, every edge a recording), a pass count that sizes the real job, hours per
  move measured. Nothing enters the game; the approved order is unchanged. On the board's next list; NOT launched (4 workers
  ran against the cap of 3) - launch it on the first free seat.
- Told him: hours per move are a guess until the proof measures them; "a skill" = a written procedure + tools, after one chain works.
- Context: he asked "context already full preapare handoff ? or you compress the context ? i miss the old 1m context" - it
  compressed itself; 1M is Opus 1M only (his pick in the model picker).

## Stage 5 - his board answers and marks of 5 Dec 16:42-16:55 (read at "check board")
- Q-393 overhand poses: "Still wrong" (no mark) -> OVERHAND4: each pose beside the real film frame.
- Q-394 marks (ops/Feedback/2026-12-05-02..04): "their feet still not on the ground i see shadow under the foot that is supposed
  to be on the ground" (.exe frame) -> written into TASK_GROUND1; "it blocks the fighter move it above their heads" (the duel
  cards over the men) -> written into TASK_RESOLVE4: cards and the verdict card ABOVE the heads, never over a fighter. The
  running worker (tab c6) started before these: check both at collection, fix before the merge.
- Q-399 synergies: "Yes, build the first set" -> SYNERGY1 (probe, then both homes).
- Q-400 guard loops: "More movement first"; on the film "try to make the them do more random things with their hands instead of
  having them on the guard all the time this make them look like robots , they need move of the hands sto balnce themself etc"
  -> TASK_LIVEGUARD2.md (hand events from real takes, film numbers first). RERENDER1 now waits on LIVEGUARD2.
- Q-401 "check marked area" (ops/Feedback/2026-12-05-01, "this looks wrong"): the box is on row 3 of 8 of the today-then-new
  sheet = TODAY's reaction (the man bent far back), the one the new reactions replace. Told him; confirm at RERENDER1's sheets.
- critic's drawing: "Looks fine". Kickboxing page: "way to many cards need to use toggle-button-like filters for the cards like
  head,body,kick or something like that" -> KICKFILTER1.
- Board next list: LIVEGUARD2, SYNERGY1, OVERHAND4, KICKFILTER1 added (briefs for the last three still to write).

## Stage 5b - PROGRESS5 collected (docs/PROGRESS5_RESULT.md, on main 6d3ea05d1): FAILED, honestly
- Sharp hands PASSES as "a clean straight gives 1 stamina back, once a round" (54.6, n=960). Keep it.
- Heavy hands fails at the smallest size: +1 on hooks = early endings +13.3 (bar +5). Not a matter of which cards.
- Engine +2 no longer passes on today's rules (51.4; was 56.5 before LOCK1AP / KICKUI1). EVERY edge now adds 10-16 points of
  early endings; the worker's untested reading: BOT.reserve 6 turns any edge into finishing power.
- Decision (Claude): PROGRESS6 = control-only BOT.reserve 0 v 6 on early endings, re-set the early-ending bar against the -1
  stamina step, re-size Engine (+3). No scope page change until then. On the board's next list; brief to write at launch.
