# S618 digest (12 Dec 2026, Fable 5.2)

## What now works
- TEST 3.1: the Kickboxer and the BJJ fighter are playable in the new fight, against any of the other three (board button, online copy).
- Every pairing measured: docs/fight2/BALANCE_S618.md. Level 4: 50-71; plain decks: 27-60; ten of twelve cells inside 35-65.
- 524 card checks + 43 build checks + 1,200 random bouts pass. New bench: proto/mmaduel/fight2/engine/matrix.mjs (all six pairings in one table,
  `BUILD='{"kick":{...}}'` tries another test fighter, `SHORT=1` one line).

## Decisions (Claude's, reported)
- A Dead Leg no longer taxes steps (it locked a boxer out); it taxes takedowns (up to 2) and getting up. Low Kick 1.
- The BJJ fighter's holds count: judges score the Lock, the Lock makes pulling free / getting up / standing out of the guard dearer.
- New roads to the ground for BJJ: a caught kick (Hip Escape), a stopped Trip into Pull Guard (his rule: Pull Guard only going to the ground).
- Kickboxer answers work from his back (Knee Shield, Roll with It). Grappling cards have their own names on the feet.
- Boxer v Wrestler was left as it plays (hits from underneath not softened) because he is testing that pair; resist went 35 -> 40.
- Arena: RUNPROBE2 told to finish its result page (was stopped at its tool limit); NWMAP1 parked (old fight, one step of six done).

## Evidence
- matrix 150 bouts a cell (the table in BALANCE_S618.md); skill rows 100 bouts: thinking wins 80-100 %.
- By hand on the page: Kickboxer v Wrestler whole bout (lost 28-29), BJJ v Boxer a round and a half; four faults found and fixed.

## Next
His play of TEST 3.1 -> his faults one at a time -> the two edges and the Wrestler preset -> a 4-bout run -> the .exe.

## Later the same day: his play, TEST 3.2 (the run)
- He played TEST 3.1: "i played it it feels good , however i got wrecked by the wrestler. what should we do next ?" Before that: "3.1 doesn't open
  on my phone" (fixed: the page measured a phone's screen wrongly) and "when you put a label in the card like boost you need to explain what it
  does in the tooltip" (done: LABEL / RANGE in engine/words.mjs, read off the card by web/app.mjs labels()).
- Why he was wrecked: the page's opponent always thought every move through; a careless player wins 0-32 % against it.
- Built: four opponent levels (bots.mjs novice / amateur / contender / champion) and a run of four bouts (engine/run.mjs, web/run.mjs):
  starting deck, after each win one move on the deck + 2 points + a perk at level 3, a lost bout fought again.
- Measured (engine/runlab.mjs; the table and the open list: docs/fight2/RUN_S618.md): thinking player 80-92 % -> 42-59 % over the four bouts.
  Three cards thrown out: a plain Boxer 39 % -> 95 %; three won cards 52 %; so ONE thrown out a run and only measured-gain cards offered.
  The Kickboxer's own won cards all measure below zero; Read Him is a dud in three starting decks.
- Verdict for the next work: the cards you can win are the weakest reward for every style - rework them with `runlab.mjs won` as the ruler.

## Then: "make the cards you can win worth taking"
- Ruler: runlab.mjs won / far (one card added to a plain deck, 120-150 bouts, noise about 4 points), mix for sets of three.
- Why cards were weak, found by watching the bot: Kick Off the Jab was a head punch a Boxer slipped 4 in 10 (a clean stop ends the
  turn); Counter Right, Dirty Boxing, Cradle, Back Take were dead in most positions; several cost more than a starting card that did more.
- 19 cards changed (docs/fight2/CARDS_S618.md). Three won cards: Boxer 52 -> 59 %, Kickboxer 51 -> 70 % (three stronger: 62 / 72).
- Level 4 test fighters re-picked (Boxer, Kickboxer): 49-52 in four pairings; BJJ v Wrestler 64, Kickboxer v BJJ 65 left open.
- Verdict for later work: a card is judged with the ruler BEFORE it is written into the list; a situational card is a dead card
  under the fresh-hand rule; power beats speed / technique as a place for points (a Boxer with Power 7 beat the Wrestler 80 %).
