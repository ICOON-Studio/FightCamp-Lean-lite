# S607 handover (written 2026-12-07 ~16:10 by S606, Opus 5.5). REWRITE this file at the next handover - never append.
Start: `git pull && python ops/Tools/agent_comms.py start`, then this page.

## THE NAME (his ruling, S606): "the name of the game is punchers chance not mma duel"
Everything he sees or reads says Puncher's Chance. "MMA Duel" is only the rules spec the fight came from (internal folder
proto/mmaduel, MD* modules, MMACORE/MMAPORT ids may stay). Never "Ring Switches" either.

## HIS RULINGS THIS SESSION (quote them)
- Q-432 "Yes, MMA Duel core" + "Yes, start both": the card duel is THE fight core. "who gives a shit about the gym we are doing a
  deckbuilder now" - judge designs as a deckbuilder.
- On the page: "i do not see any breath meter", "wtf is that" (a cropped painting), "how can i low kick him while being on the
  ground ?", "do we need 4 places on the strip ?", "why do not use a mechanic for the reads ... maybe it could be earned via cards",
  "i do not see any cost on the cards", "add statuses and make their thresholds known and visible", "what is that ?" (HAND),
  "i do 2 attacks i see only one reaction ... make the log stay", "where can i see power ?", "these do the same thing ? wtf is this
  balance ?" (Step In / Close Distance) - ALL FIXED on the page (v0.606.2 - v0.606.6), see below.
- "break down breachway and slay the spaire 2 and kungfu cqard ... make an excel" + "and mmc" + MMA Arena ("yes add it i
  instaaled use rea on all if need"; "run it on your virtual desktop make a new fighter ... then delete the fighter" - not needed,
  the files had everything). DONE: DECKREF1.
- "remove this shit program trio offic ... or replace them with your own": Trio Office UNINSTALLED (Store app); no Excel on this
  PC -> give him tables as our own HTML pages (docs/deckref/build_viewer.py), not .xlsx alone.
- "i want dola,ludo,ziva,arena,fable to review this document and propose their own design version" -> DESIGNREV1, all 5 in.
- "Yes, restart Dola" (Cici relaunched with --remote-debugging-port=9333 via ops/Tools/cici/cici.py launch).
- Q-433 (port the page as it is) and Q-434 (strip 3 or 4 places): "we decide after the mechanic/synergies breakdown" - the
  breakdown is DONE; ask again when the GUARDPOOL1 / SIGNATURE1 / DECKPICK1 results are on the page.
- Q-435 "Build what all five designers agree on first": "Yes, build them" -> the three runs below.

## METHOD (quote in the first message)
- The fight core is the card duel (rules v14 now). Every rules change is a flag-gated arm measured on the MMACORE4 / READCARD1
  instrument against the current rules (v14 passes 9 of 10 release gates); a change that loses gates does not merge.
- A look is tried on the WEB page first (proto/mmaduel/web, served :8797/mmaduel/web/mmaduel.html, board button "PUNCHER'S CHANCE -
  PLAY THE FIGHT"), then the Godot screen copies it (MMAPORT3, waits on Q-433).
- After any scripted edit of page JS: `for f in proto/mmaduel/web/*.mjs; do node --check $f; done` - an apostrophe in a quoted
  string broke the page twice in S606 (check_web does not load every module). Write "Puncher's" as &#39; or a typographic quote.

## RUNS IN FLIGHT (collect: read the result + diff, run the regressions yourself, `check_workflow.py branch <b> <ID>`, merge)
| Run | Where | What | Result file |
|---|---|---|---|
| GUARDPOOL1 | PC tab c15, wt/guardpool1 | Guard as a pool: variants A-D (pool answer, passive guard 2, answers cost breath, Basic Cover = guard 2) | docs/GUARDPOOL1_RESULT.md; rules_v15g.json |
| SIGNATURE1 | PC tab c16, wt/signature1 | one meter per style: combo chain / chop / control / sub threat + 2 face-up traits | docs/SIGNATURE1_RESULT.md; rules_v15s.json |
| DECKPICK1 | PC tab c17, wt/deckpick1 | pick 1 of 3 after a bout, paid removal, a GAUNTLET mode on the page (8 bouts, boosted ladder) | docs/DECKPICK1_RESULT.md + stills docs/deckpick1 |
GUARDPOOL1 and SIGNATURE1 both add flag-gated hooks in proto/mmaduel/engine/v12/*.mjs: merge one, then the other (resolve the
hooks by hand if needed), then run check_v12 33/33, check_v13 17/17, check_v14 13/13, check_web on main. Then: a combined arm
(v15 = guard + meters) measured once more, and the page switched to it (loader -> rules_v15, the guard pool drawn draining, the
meters drawn in the panels, version + changelog line).
Regressions on main now: check_v12 33/33, check_v13 17/17, check_v14 13/13, MMAWEB CHECK 4357/4357 (page on v14).

## DONE AND MERGED THIS SESSION
- MMACORE4 (tuning, v13: gates 8/10, oracle 71, Read +11.7), MMAPORT1/2 (rules + bots in GDScript, 0 differences), MMAWEB1
  (the playable page).
- The page v0.606.2-6: BREATH bar; costs on cards (gold points / green breath / purple momentum); statuses always shown with
  threshold marks on the bars; fighter stats + real damage (card + power bonus); fight log that stays (each card, his answer or
  why none); "ONLY IF <card> WORKS" labels; step cards name their ranges; YOUR CARDS button; the name Puncher's Chance; rules v14.
- READCARD1 (merged 97687ccc7): the Study Him basic card (1 point, no breath, +1 Read) replaces the free Read grant; start 1,
  none at the break, hit back 3; gates 9/10, Read premium 10.1, oracle 68.9, fighters 46-52. Close Distance kept (played 1.2 a
  fight). Slots 3 v 4: the same game (with 3 no fighter beats all three).
- DECKREF1: five games broken down from the installed files (StS2 596 cards, Breachway 1,713, MMC 187, Kungfu Card 1,366, MMA
  Arena 754 with values): docs/deckref/<slug>/*.csv + REPORT.md, 24 lessons docs/deckref/LESSONS.md, the page
  docs/deckref/DECKREF1_breakdown.html (board button "5 CARD GAMES BROKEN DOWN", :8797/deckref/...), the .xlsx beside it.
- DESIGNREV1: Fable, Arena, Ziva, Ludo, Dola each proposed their own Puncher's Chance (ops/research/DESIGNREV1_<SEAT>.md); side
  by side in ops/research/DESIGNREV1_COMPARE.md and the breakdown page's "Designers" group. ALL FIVE: Guard pool, a signature per
  style, earned Reads (done), pick 1 of 3 + paid removal, visible habits, few printed keywords. SPLITS (his taste, later): the
  turn (4 slots + 3 points: Ludo, Dola / breath only: Fable, Arena / 3 slots: Ziva); the free hint on each ? (zone / cost / short
  list / danger band / type); positions (keep: Ludo, Dola); difficulty (boosters: 4 / smarter habits: Dola); bout length (Ziva
  halves it); a 2nd Read showing the feint (Dola). One-offs: "the puncher's chance" comeback rule (Fable, Ludo), retired champions
  become coaches (Ziva), a loss offers a card that answers what beat you (Fable).
- Heat governor fix (35be9d2a7): it read "red under 10 GB" in an AMBER reason as RED.

## SEATS (how each was reached this session)
- Ziva: start its editor hidden (`ops\Tools\godot_hidden.ps1 -e --path E:/FightCamp/wt/ZIVA_LEAN --log-file E:/FightCamp/tmp/ziva_editor.log`),
  chat at 127.0.0.1:7012 in the built-in pane; put input files in its project folder; the first try can fail "Godot bridge timed
  out c2g_prepareCheckpoint" - Retry works; read the answer uncut with ops/Tools/ziva_chat_export.py. Stop the editor by PID after.
- Arena / Ludo: his Chrome (Claude in Chrome). Arena: attach via the file input; Ludo (Ask Ludo) has no upload - paste via
  Set-Clipboard + ctrl+v. Save answers: click the answer, ctrl+a ctrl+c, Get-Clipboard, cut between the START/DONE markers.
- Dola: `python ops/Tools/cici/cici.py open --new`, `attach --path`, `send --message ... --wait 1500 --out <file>`.
- Weekly Claude limit: 75% used at 15:35 on 7 Dec, resets 10 Dec 16:00.

## OPEN ON THE BOARD
Q-S294-433 (port the page to Godot as it is), Q-S294-434 (strip 3 or 4 places) - he decides after the breakdown: ask again with
the v15 page in front of him.

## NEXT (in order)
1. Collect GUARDPOOL1, SIGNATURE1, DECKPICK1 as they land; merge what passes; combined v15 arm; the page on v15 + the gauntlet.
2. Then ask Q-433 / Q-434 again with the new page; on "port it", brief MMAPORT3 (the Godot fight screen copying the page 1:1 on
   MDRules + MDBot, BoutFinish unchanged).
3. The designers' split questions, one at a time on the board (the turn budget first).
4. Housekeeping he must OK: E:/FightCamp/wt_tmp/MMACORE4 (~1 GB) and READCARD1 (727 MB) raw rows can be deleted once read.
