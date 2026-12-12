# S618 handover (written 2026-12-12 by S617, Opus 5.5). REWRITE this file at the next handover - never append.
Start: `git pull && python ops/Tools/agent_comms.py start`, then this page.

## METHOD lines (quote them in the first message)
- THE FIGHT IS REDESIGNED AND PLAYABLE (TEST 3.0, proto/mmaduel/fight2): ops/research/FIGHT_REDESIGN_SCOPE_S617.md. No new card, number, synergy,
  perk or art in the OLD fight (proto/mmaduel/engine, scripts/rules/mmaduel); only a fault he meets while playing it.
- PLAY IT YOURSELF FIRST (his "you need to play it through yourself to find these mistakes"): whole bouts by hand on the page before he gets a version.
  Playing found what 500 checks did not: two turns on your back with nothing to play, a knocked-down man standing up again.
- "grill me when you are unsure": AskUserQuestion, plain words, 2-4 options, the pick first.
- ONE AREA: "The card fight". Practice, the run map, the arts, the menu film, the clinch wait for his word.
- GO 3D (Q-456); no correction layer in scripts/fight3d. THE NAME: Puncher's Chance.

## WHERE IT STANDS
- TEST 3.0: http://127.0.0.1:8797/mmaduel/fight2/web/index.html (green button on the board), online under /mmaduel/fight2/web/index.html on the test site.
  Boxer v Wrestler, both ways round; a fighter you make (3 won cards from any style, 6 points, 1 perk).
- He approved the 61 cards ("Fine as is, build it"). Ten were changed after measuring and playing: Slip, One-Two, Overhand, Double Leg, Single Leg, Ground and Pound,
  Grind, Pass, Mat Return, Heavy Hips; the perk Every Third Punch (1 breath off); Power +1 every 3 points, Fight IQ +1 card every 4.
- Rules added while playing it by hand: a fresh hand every turn (unused answers stay), resisting hard for 3 breath,
  no breath back on the first turn of a round. A man on 0 breath against a grappler can lose 16 in one turn: watch what he says about that.
- EVERY CARD IS HONEST WHERE THE MAN IS (his "first time i see someone considering a fient while lying on his back"): three versions - on the feet, on top,
  underneath - each with its own name, words and picture (cards.json 10th field; words.mjs N(id, at); scene.mjs TOPART / LOWART). Underneath, the big punches are
  Elbow from Below (1 breath, makes Get Up 1 cheaper), the feint is Buck (he pays or cannot stop the get-up), shots become coming up on a leg.
  Getting up 4 (5 from worse), Liver Shot takes 1 breath, Double Leg 3 damage. Level 4 Boxer v Wrestler 59-41: tune after he has played.
- A button or label says what the man DOES (his "wtf is everything ?" on a button called Everything).
- .exe v0.609.33 still plays the OLD fight.

## HOW IT IS BUILT (all in proto/mmaduel/fight2)
- docs/fight2/cards.json = the words; `python docs/fight2/make.py` writes the list page AND engine/cards_text.mjs. engine/cards.mjs = what each card does.
- engine/fight.mjs = the flow: `options(s)`, `act(s, o)`; plain JSON state with its own RNG; every number in `R`. engine/peek.mjs = what a card would do
  now and what it does for the others (by playing it on a copy). engine/bots.mjs = quick / think (never looks at hidden cards).
- Checks: node check_cards.mjs, check_build.mjs, check_flow.mjs. Read a bout: node show.mjs box wres 3.
- Bench, 5 cores, 20-90 s: node lab.mjs vs|add|out box wres 100 '{"rule":value}' . `add` = what one card / perk / number is worth.
- Page: ?go=1&me=box|wres&seed=N&auto=1&fast=1.

## DO FIRST
1. His play of TEST 3.0: every fault he names, fixed the same hour, then played again.
2. Kickboxer and BJJ: the cards work, the balance does not (before tuning: Kickboxer beat the others 75-90 %, BJJ won 0-7 %). Tune with lab.mjs, play by hand,
   then open them on the fighter screen (web/screens.mjs WHO, builds.mjs). The Kickboxer has no kick pictures but low kick and teep.
3. A short run: 4 bouts, after each win 1 of 3 cards / one made stronger (the upgrades work: up) / one thrown out, points, a perk every third level.
4. The .exe: port fight.mjs + cards.mjs to GDScript with golden traces; MDBeatList / MDChunk already take one card at a time.

## PARKED (not lost)
- PRACTICE3 (branch practice3, pushed): walking speed, punches on the click, the dummy at full speed; the standing foot still slides. The takes panel (T)
  shows every old motion file: list only the moves the game plays, in plain names.
- MENUFILM2 (branch menufilm2), FENCEFIX1 (foot through the wire), CIFIX1 (CI import times out). Arena NWMAP1 / RUNPROBE2 measure the old fight: ideas only.

## TRAPS
- A Bash call over ~25 KB is refused on Windows: write files with the Write tool. A call sent beside one a hook rewrites (ls, cat) is refused: send it alone.
- The browser pane: navigate and the first script in separate calls; a script there has 30 s.
- Online publish: 8 s of reading now (one git call), the push is the slow part.
- The nightly run of 12 Dec was cut by a Windows restart; read ops/AgentComms/nightly/latest.txt for 13 Dec.
