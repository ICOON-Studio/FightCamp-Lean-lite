# S607 handover (written 2026-12-07 ~21:00 by S606, Opus 5.5). REWRITE this file at the next handover - never append.
Start: `git pull && python ops/Tools/agent_comms.py start`, then this page.

## THE NAME (his ruling, S606): "the name of the game is punchers chance not mma duel"
Everything he sees or reads says Puncher's Chance. "MMA Duel" is only the rules spec the fight came from (internal: proto/mmaduel,
MD* modules, MMACORE / MMAPORT ids). Never "Ring Switches" either.

## FIRST: COLLECT V15MIX1 (PC tab c20 of S606, wt/v15mix1, branch v15mix1)
Guard pool (GUARD3) + the four style meters together as rules v15, measured on the full instrument; if it passes, the fight page
switches to v15 (the Guard as a 4th answer with 3 pips draining, each fighter's meter + 2 traits in his panel, meter payoffs in
the log; the gauntlet on v15). Result: wt/v15mix1/docs/V15MIX1_RESULT.md + stills docs/v15mix1/. Collect: read the result + the
stills (OPEN them), `python ops/Tools/check_workflow.py branch v15mix1 V15MIX1` (it flags flag-gated v12 hooks as "outside OWNS" -
read the diff: allowed if flag-gated), run on main after the merge: check_v12 33/33, check_v13 17/17, check_v14 13/13, check_guard
14/14, check_signature 12/12, check_run 11/11, check_v15, check_web, and `for f in proto/mmaduel/web/*.mjs; do node --check $f; done`.
Then SendUserFile the stills, tell him to reload the page, and ask Q-433 / Q-434 again (below).
If the tab is gone: the branch is pushed by the worker at its end; if not pushed, read the tab / the worktree.

## HIS RULINGS THIS SESSION (quote them)
- Q-432 "Yes, MMA Duel core" + "Yes, start both": the card duel is THE fight core. "who gives a shit about the gym we are doing a
  deckbuilder now" - judge designs as a deckbuilder.
- On the page (all FIXED, v0.606.2 - v0.606.7): no breath meter; a cropped painting ("wtf is that"); a low kick offered from the
  ground; costs not on cards; "add statuses and make their thresholds known and visible"; HAND unclear; "make the log stay";
  "where can i see power ?"; Step In v Close Distance "wtf is this balance ?".
- "why do not use a mechanic for the reads ... maybe it could be earned via cards" -> READCARD1 (Study Him card), merged, page on v14.
- "break down breachway and slay the spaire 2 and kungfu cqard ... make an excel" + "and mmc" + MMA Arena + "do same analysis on
  lonestar installed on e to learn deaper combos and synergies" -> DECKREF1, six games done.
- "remove this shit program trio offic ... or replace them with your own": Trio Office UNINSTALLED; no Excel on this PC -> give him
  tables as our own HTML pages (docs/deckref/build_viewer.py), opened in Chrome (`chrome.exe --new-window <file>`), not .xlsx alone.
- "i want dola,ludo,ziva,arena,fable to review this document and propose their own design version" -> DESIGNREV1, all five in.
- "Yes, restart Dola" (Cici relaunched with port 9333). Q-435 "Build what all five designers agree on first": "Yes, build them".
- "Yes, delete it" (the old MMACORE4 / READCARD1 raw rows, 1.7 GB) - done; their checks now fall back to the recorded PASS.
- Q-433 (port the page to Godot as it is) and Q-434 (strip 3 or 4 places): "we decide after the mechanic/synergies breakdown".

## METHOD (quote in the first message)
- The fight core is the card duel (rules v14 live; v15 candidate in V15MIX1). Every rules change is a flag-gated arm measured on the
  MMACORE4 / READCARD1 instrument against the live rules; a change that loses release gates does not go live.
- A look is tried on the WEB page first (proto/mmaduel/web, :8797/mmaduel/web/mmaduel.html, board button "PUNCHER'S CHANCE - PLAY THE
  FIGHT"), then the Godot screen copies it (MMAPORT3, waits on Q-433).
- After any scripted edit of JS: `node --check` every file. Bash heredocs here collapse `\\` and break quotes: edit regex / quote-
  bearing code with the Edit tool. Write "Puncher's" in JS / Python single-quoted strings as &#39; or a typographic quote.
- Before deleting any wt_tmp/<RUN> rows, grep that run's check_*.mjs for wt_tmp (S606: three checks read deleted rows).

## WHAT IS LIVE / MERGED (S606)
- Page v0.606.7 on rules v14: BREATH bar, card costs (gold points / green breath / purple momentum), statuses with threshold marks,
  stats + real damage, a fight log that stays, "ONLY IF <card> WORKS", step ranges, YOUR CARDS, Study Him (Reads earned), the
  GAUNTLET mode (8 bouts, pick 1 of 3 after a bout, after a loss 1 of 2 with one that answers what beat you, paid cut).
- Engine merged, flags off: GUARDPOOL1 (GUARD3 alone: gates 9/10, answers Guard 47 / Basic Cover 40 / specialist 13, Boxer Accuracy
  5), SIGNATURE1 (Combo chain 58-42, Chop 61-39, Sub threat 57-43, Control only half 54-46; alone gates 8/10).
- COMBO1: none kept (pairs in hand only 14-26% of turns; plans change 3%): docs merged, the code on branch combo1 (flags off). Next
  combo round, if any: a card that fetches its follow-up + payoffs bigger than +1, not only for strikers.
- DECKREF1: six games (StS2, Breachway, MMC, Kungfu Card, MMA Arena with values, Lonestar with 23 combo chains + a 1,147-link synergy
  graph); 29 lessons docs/deckref/LESSONS.md; page docs/deckref/DECKREF1_breakdown.html (board "6 CARD GAMES BROKEN DOWN", the
  "Designers" group = DESIGNREV1 side by side); workbook .xlsx beside it.
- DESIGNREV1 splits still his taste (ask one at a time, after v15): the turn budget (4 slots + 3 points: Ludo, Dola / breath only:
  Fable, Arena / 3 slots: Ziva); the free hint on each ?; positions; difficulty (boosters v smarter habits); bout length; a 2nd
  Read showing the feint (Dola); "the puncher's chance" comeback rule (Fable, Ludo).

## SEATS (how each was reached)
- Ziva: start its editor hidden (`ops\Tools\godot_hidden.ps1 -e --path E:/FightCamp/wt/ZIVA_LEAN --log-file E:/FightCamp/tmp/ziva_editor.log`),
  chat at 127.0.0.1:7012 in the built-in pane; inputs into its project folder; "Godot bridge timed out c2g_prepareCheckpoint" ->
  Retry; read answers uncut with ops/Tools/ziva_chat_export.py; stop the editor by PID after.
- Arena / Ludo in his Chrome: Arena attach by its file input; Ask Ludo has no upload - Set-Clipboard + ctrl+v. Save answers: click
  the answer, ctrl+a ctrl+c, Get-Clipboard, cut between START / DONE markers (the first START match is the prompt).
- Dola: `ops/Tools/cici/cici.py open --new`, `attach --path`, `send --message ... --wait 1500 --out <file>` (port 9333 is up now).
- Weekly Claude limit: 75% used at 15:35 on 7 Dec, resets 10 Dec 16:00 - keep parallel workers few until then.

## OPEN ON THE BOARD
Q-S294-433 (port the page to Godot as it is), Q-S294-434 (strip 3 or 4 places; READCARD1 measured: the same game, with 3 no
fighter beats all three) - ask again with the v15 page in front of him.

## NEXT (in order)
1. Collect V15MIX1 (above); the page on v15 if it passes; his play is the gate.
2. Q-433 / Q-434 again; on "port it", brief MMAPORT3 (the Godot fight screen copying the page 1:1 on MDRules + MDBot, BoutFinish
   unchanged; MDRules needs v14 / v15 ported first - MMAPORT1/2 covered v12/v13).
3. The designers' split questions, one at a time on the board (the turn budget first).
4. Housekeeping: wt_tmp/GUARDPOOL1 (1.4 GB) rows - grep check_guard.mjs for wt_tmp first; ask him before deleting.
