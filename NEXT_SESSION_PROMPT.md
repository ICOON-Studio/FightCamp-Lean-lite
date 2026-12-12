# S619 handover (written 2026-12-12 by S618, Fable 5.2). REWRITE this file at the next handover - never append.
Start: `git pull && python ops/Tools/agent_comms.py start`, then this page.

## METHOD lines (quote them in the first message)
- THE FIGHT IS REDESIGNED AND PLAYABLE (TEST 3.2, proto/mmaduel/fight2, all four fighters, a run of four bouts): ops/research/FIGHT_REDESIGN_SCOPE_S617.md. No new card,
  number, synergy, perk or art in the OLD fight (proto/mmaduel/engine, scripts/rules/mmaduel); only a fault he meets while playing it.
- PLAY IT YOURSELF FIRST (his "you need to play it through yourself to find these mistakes"): whole bouts by hand on the page before he gets a version.
  S618: one bout as the Kickboxer and half a bout as BJJ found four faults 567 checks had not.
- "grill me when you are unsure": AskUserQuestion, plain words, 2-4 options, the pick first.
- ONE AREA: "The card fight". Practice, the run map, the arts, the menu film, the clinch wait for his word.
- GO 3D (Q-456); no correction layer in scripts/fight3d. THE NAME: Puncher's Chance.

## WHERE IT STANDS
- HE PLAYED TEST 3.1 (12 Dec): "i played it it feels good , however i got wrecked by the wrestler. what should we do next ?"
- TEST 3.2 (same day): http://127.0.0.1:8797/mmaduel/fight2/web/index.html (green button on the board), online under /mmaduel/fight2/web/index.html.
  NEW: a RUN of four bouts (Novice, Amateur, Contender, Champion; start with the starting deck; after each win one move on the deck,
  2 points, a perk at level 3; a lost bout is fought again) and an opponent level for single bouts. Everything measured and the open
  list: docs/fight2/RUN_S618.md. The older table: docs/fight2/BALANCE_S618.md.
- Every label on a card is explained in its tooltip (his rule, 12 Dec); the page opens on a phone (sideways); check both before a publish.
- He has not played TEST 3.2 yet. .exe v0.609.33 still plays the OLD fight.

## HOW IT IS BUILT (all in proto/mmaduel/fight2)
- docs/fight2/cards.json = the words (one card a line; field 10 = names on top / underneath / on the feet: top, un, ft, and `under` text);
  `python docs/fight2/make.py` writes the list page AND engine/cards_text.mjs. engine/cards.mjs = what each card does.
- engine/fight.mjs = the flow: `options(s)`, `act(s, o)`; plain JSON state with its own RNG; every number in `R` (the S618 rules are the second block).
- Checks: node check_cards.mjs (524), check_build.mjs (43), check_flow.mjs (1,200 bouts), runlab.mjs check (672). Read a bout: node show.mjs kick wres 3.
- The run: engine/run.mjs (rules), web/run.mjs (two screens), engine/runlab.mjs (check | ladder | worth | won | far | mix). Opponent levels: bots.mjs novice / amateur / contender / champion.
- Bench: node matrix.mjs 150 '{"rule":value}' all both  (SHORT=1 for one line; BUILD='{"wres":{"extra":[..],"attrs":{..},"perk":".."}}' tries a test fighter;
  the last argument l4 | plain | both | skill). node lab.mjs add kick wres 80 = what one card / point / perk is worth. 5 cores, 20-160 s.
- Page: ?run=box|kick|wres|bjj starts a run; ?go=1&me=box|kick|wres|bjj&him=...&mind=novice|amateur|contender|champion&seed=N&auto=1&fast=1. By hand in the browser pane: click `[data-u="<n>"]` cards and `button[data-o]` buttons from a script.

## DO FIRST
1. His play of TEST 3.2 (the run): every fault he names, fixed the same hour, then played again by hand.
2. The cards you can win are weak (RUN_S618.md open 1-4): three won cards are the worst reward for every style, the Kickboxer's own
   won cards all measure below zero, Read Him is a dud, a thin deck is far too strong (three cards out: 39 % -> 95 %). Rework the
   cards with `node runlab.mjs won <art> 30` as the ruler; then lift the one-thrown-out cap only with a counterweight.
3. The table edges in BALANCE_S618.md (level 4 Kickboxer v BJJ 71, plain Kickboxer v Wrestler 27, hits from underneath, perks).
4. The .exe: port fight.mjs + cards.mjs + run.mjs to GDScript with golden traces; MDBeatList / MDChunk already take one card at a time.
5. Arena RUNPROBE2 (chat 01a2651e-..., restarted 12 Dec 16:45 to write its result and open one PR): collect when the PR is up - ideas for the run only.

## PARKED (not lost)
- PRACTICE3 (branch practice3), MENUFILM2 (branch menufilm2), FENCEFIX1, CIFIX1. Arena NWMAP1: parked (old fight, one step of six, mirror branch kept).
- The Kickboxer has no kick pictures but low kick and teep; the BJJ / Kickboxer cards reuse old pictures.

## TRAPS
- A Bash call over ~25 KB is refused on Windows: write files with the Write tool. A call sent beside one a hook rewrites (ls, cat) is refused: send it alone.
- The browser pane: after a navigate the page's helper functions are gone - define them again. A click helper must wait for a button to be enabled.
- json.dump with indent on docs/fight2/cards.json destroys its one-card-a-line layout: edit lines, or re-dump in the same layout.
- Arena: a "Was this task successful?" panel covers the message box - click Keep working first; type, then click Send message.
- The nightly of 12 Dec was cut by a Windows restart; read ops/AgentComms/nightly/latest.txt for 13 Dec.
