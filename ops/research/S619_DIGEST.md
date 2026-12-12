# S619 digest (12 Dec 2026, Fable 5.2)

## His words
- Playing TEST 3.2 as BJJ, on top in side control, 2 breath, three answer cards and an Armbar in hand:
  "make clear indication for lock-in in the hud . i can't play anything here , is it possible before the fight to remove /add cards from other arts ?"

## Shipped (TEST 3.3, proto/mmaduel/fight2, online + board button)
- The Lock: a six-step bar under the ground position; hold cards show "+2, Lock 2 to 4" / TAP; the log says what moved a Lock.
- A turn with no card to play says why (line + each greyed card + End turn pulses).
- Fighter screen, one bout: the whole deck is editable (12 to 18 cards, two of a card, any style).
- Rules: kept answers set aside down to 4 new cards (`minNew 4`); Read Him = 1 breath, his hand, draw 2; Level Change draws a
  card; a dead leg resists takedowns at +25 (was +10). All measured: docs/fight2/TEST33_S619.md.
- Played by hand before he got it: BJJ v the Amateur Kickboxer, a tap in round 2; four faults found and fixed.

## Measured and dropped
- Read Him free, or 1 breath + his answers dearer: still a dud. minNew 5 / 6: BJJ v Wrestler 87 / 96.
- Wrestler levers: get up 5, top time scored double, takedowns resisted 32 %, 3 less breath underneath (BJJ v Boxer 69 / 80),
  Level Change draw + harder ground punches together (Boxer v Wrestler 37).
- My own bug: the first minNew dealt 4 more cards to the man who moves second in a round; a bench of four configs was thrown away.

## Agents
- Arena RUNPROBE2: collected (a1b4208eb, PR 494 closed). NOT YET: bars 1b, 3, 4, 5 fail. Old fight: ideas for the run only.
- Arena FIGHT2PORT1 (brief ops/research/TASK_FIGHT2PORT1.md): PR 495 in 35 min, cannot run Godot. PC: compiles after three fixes
  (branch fight2port1 ed1d648fc), tests red on per-turn fields read before they exist. Not merged.

## Open
- Q-S294-470 (deck changes inside a run). Level 4 BJJ v Wrestler. The Kickboxer's 1-breath get-up. A counterweight for thin decks.
