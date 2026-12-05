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

## Stage 6 - GROUND1 collected and merged (f12d544d2)
Root cause: the .exe drew its shadows from a stale feet table (pictures re-rendered at 1024 px, rows from the 480 px renders):
up to 105 px from the sole, 5,000+ boots with no shadow; the web drew none; the hand covered the boots. After: gap 0 px in both
homes, the hand moved below the boots (drawn at 0.817 size in the .exe - HIS EYE on that), page v0.601.1. Tests on main: PASS
fight4_ground_test, fight4_screen_test, fight4_resolve_fit_test, file_limits_test; GROUND1_CHECK ok=15. check_workflow flagged
files outside the list (the regenerated feet tables, Fight4Screen 1 line, Fight4LookC, fight4_hudc5_check): read and accepted.
Open: a lifted boot keeps a smaller shadow where it stood - if he still reads "float", that is the next thing to look at.
The same worker (tab c6) is now on RESOLVE4 (branch resolve4).

## Stage 7 - RESOLVE4 collected and merged, PARTIAL (b2d28793b)
Built: one verdict card (f4_verdict.js / Fight4Verdict.gd, one words table VW, drift test), stamps one word per outcome, the
pulsing next action, DECIDED IT ribbon, "?" back, no ring shake, the duel lane BELOW the floor (his mark asked for ABOVE the
heads: told him, his call). v0.601.2. NOT built: item 2 (live round count), 5 (damage chips in the .exe), 7 (his answers as
counts), the History's repeated line - they need Fight4Hud.gd / fight4_hud.js -> RESOLVE4B (brief to write; it owns the HUD).
Seen on the stills, for RESOLVE4B: the flying "-3" crosses "THE EXCHANGE PLAYS" text; tiles still say LANDED in green.
Tests on main: fight4_verdict_card_test failed with words_same=false - the main checkout has CRLF files and the test's regex
ended on `;$`; fixed with `\r?` (TRAP: a test that reads a text file by regex must allow \r). Then PASS; the other six PASS.
The critic (docs/resolve4/critic_brief.md) runs after RESOLVE4B, not on a partial.

## Stage 8 - his "?-?-?-?" strip idea (5 Dec, night); LIVEGUARD2 launched (tab c7, wt/walk2b)
His words in memory project_question_strip_idea_s601.md. Claude's answer: a good idea, it is the missing "something to read";
three conditions (feint reads as Attack at step one; uncovering earned per move and capped a turn - the all-seeing defender won
71% in DEFENCE5; slow moves uncover easier, his "read bonus to long attacks"). Next: READSTRIP1 = a probe (how many uncovered
slots keep the bars) + a mock-up of the strip, after DEFENCE6 lands (its habits are what an uncovered slot would show). Not briefed yet.
- Refined by him: uncovering by PATTERN seen (1st ?-?-?-?, 2nd attack-stepin-attack-stepback, 3rd all; a changed pattern reads
  stepin-?-?-?). Claude's reading: movement known per move once seen, punches / guards per pattern. READSTRIP1 must give each
  house style a book of 3-4 favourite sequences and a rule for when he leaves one (after it was punished).

## Stage 9 - LIVEGUARD2 collected (merged as proof b43f019b1), GROUNDVIEW1 launched (tab c8), research widened
- LIVEGUARD2: ROOT CAUSE of "robots" = scripts/fight3d/v2/GuardHold.gd holds BOTH wrists at the face on every "fidget" take.
  Real film (72 s coded by eye): a glove off the guard 42% of the time, an event every 2.3 s, kinds paw 44 / drop 16 / balance 3.
  Our mix: 16 events, a start every 2.0 s, glove off 23-24% (old loops 0%). To reach 42%: a held lead-low loop (2-3 s).
  Film sent + Q-S294-407 ("Yes, re-render|Hands lower, longer|Still robots"). RERENDER1 waits on his answer. GuardHold itself is
  unchanged in the game: a later task.
- His asks tonight: effects on the opponent ("disable 2 attacks for the next turn or lower guard for 1 round") -> SYNERGY1 second
  set; the BoardGameGeek mechanics list -> BGGMECH1 (John, the fight) and, after "expand the research also for th ewhole scope of
  the game like training and player progression", BGGMECH2 (Kalli, SQ378: the send failed once, the queue retries).
- READSTRIP1: Kalli answered (pick: OPENER KEY - the first two cards are the pattern's key; only a Feint lies; one paid look;
  toy 58-60%). John still writing (47 KB so far).

## Stage 10 - GROUNDVIEW1 collected and merged (d6a635abc; tools + docs only), READSTRIP scope written
- Films (ops/previews/s601_groundview1): double, single, stuffed shot with the camera rising side -> top-down in 1 s; the escape
  path (shrimp 989, guard 990, hip bump 695 + sweep 736) from above. Page docs/groundview1/tree.html (+ tree.png): his card with
  a 3-beat timing strip and the counter window, three escape cards with odds for a strong / flexible / tired man. Joins 0.0-0.1 cm.
- THE COUNT: 13 of 195 takedown / escape / sweep recordings pass the bars pure on our men; a limb sits 5-17 cm inside the other
  body in 182 (forearms in 84). From ABOVE that shows - I had told him a top view would hide much of it: CORRECTED to him.
- Hours per move NOT measured (no fix was allowed this round): GROUNDFIX1 = author ONE move (989) and time it.
- READSTRIP_SCOPE_S601.md: John + Kalli combined; three pattern keys to probe after DEFENCE6.
- BGGMECH2 (Kalli, 40 KB, ops/research/BGGMECH2_KALLI.md; all numbers GUESS, nothing simulated): all 200 mechanics ruled for the
  gym; her five first: COACH SLOTS (coaches have 3 session slots a week; uncoached = half gain), LEARN OR MASTER under an 11-card
  deck cap, SCOUTING REPORT (a coach slot uncovers one of his openers before the bell), HARD SPARRING (wear pips, injury % on the
  button), TRAITS FROM FIGHTS (max 3 earned, each fires once a round or a fight). Also: drill board, camp plan (build / sharpen /
  taper), coach signature traits, injury scars with a choice, rivals. To do when BGGMECH1 (John) lands: ONE scope page sorting
  both into the approved plan steps (scale-up / 2-hour .exe / after), then his scope questions on the board.

## Stage 11 (5 Dec night) - outside seats, the ground fix, his click-the-ring direction
- "assign big tasks to arena,dola for code to save your tokens", "ziva too": SYNERGY1B and RING2D1 on Arena (JS, the mirror),
  READSTRIP1D to Dola (SQ379; her app restarted with its port, four stale rows cancelled), RESOLVE4B on Ziva (wt/ZIVA_LEAN
  moved from S501 to main: 122 generated .uid files removed by name, 14 re-saved imports restored by path).
- GROUNDFIX1 merged (7f8d84cde): 989 from 8.3 to 1.3 cm in 7 minutes; positions first; 6 h / 70 h projections; the change is
  small to the eye (said so to him). The worker's whole run took 12 minutes.
- BGGMECH1 (John) in: eight effects, each one exchange, earned on a meter both see; "lower guard for 1 round" advised against
  as written -> Heavy Arms. EFFECTS_SCOPE_S601.md; Q-S294-408. Stances: "Yes, add stances" (a match-up rule, John's numbers).
- HIS IDEA, interviewed (three rounds of questions): RINGCLICK_SCOPE_S601.md. Then real time with pause: "Yes, film first" ->
  RINGMOVE1 (tab c10). The standing-order card is his ("press forwrd").
- DEFENCE6 was found stopped since 17:57 (memory); its tab was closed to give RINGMOVE1 the seat. Not finished.
- Board: remove / restore on jump buttons; a film attached to a question plays (attach_view.py served no video before).
- A fresh .exe export was started 23:40 for TITLE > FREE PLAY (his "can i see that now on the exe ?").
