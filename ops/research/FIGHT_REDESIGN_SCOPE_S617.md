# FIGHT REDESIGN (S617, 12 Dec 2026) - the owner asked for it

His words: "redesign the fight if you have i am not satisfied with the current mechanisms.i do not see synergies , i cannot adjust my own
fighter, i have asked so many things and nothing has been done." and "Your cards do not seem to be well-thought and have any real impact".
His example of a synergy: "there are cards to renew your stamina and keep playing more cards on the same turn" (Clutchtime, his deck).

## His answers (12 Dec, asked in the session)
| Question | Answer |
|---|---|
| The turn | Yes, one at a time: breath is the only limit, each result seen before the next card |
| Defence | Answer card by card (a hint, an answer card + breath, a clean answer ends the turn) |
| His own fighter | all four: build the deck, attribute points, perks, mix two arts |
| How he gets it | "Show me the full card list first" - THEN the playable test page, then the .exe |
| Fight log | Log always open (shipped v0.609.33) |
| Pull Guard | "thats only when transisitoning to the ground" |
| Focus | The card fight; everything else stopped. "grill me when you are unsure" |

## Why the old fight cannot be patched (measured / read today)
- A turn is 3 points and 3 places chosen blind: no card can pay for another. His Clutchtime deck (Athens, finals on Coach) is an engine:
  free cards that draw and give stamina back, cards that make others free, a held card that gets cheaper, then the payoff shots.
- cardaudit1 (one card of one fighter turned into a blank, 450 bouts a cell, noise about +-4 points): two or three cards decide each
  fighter (BJJ Pull Guard 30, Boxer Cross 22 + Jab 16, Kickboxer Roundhouse 17, Wrestler the two shots 11-12); the rest are worth ~0,
  and the Kickboxer plays slightly better without his Jab or Low Kick.
- Three cards only step closer. A boxer on the ground holds four dead cards.
- GRIP2 (4,800 bouts an arm): Pull Guard only from the clinch, nothing else changed: BJJ 47.5 -> 20 % (with a second clinch card or a
  cheaper entry 21-22, worst pairing 90). The rule is right, the fighter has no other road to the ground: it goes into the redesign.

## What he asked for before, and its state
Synergies (S600: card back, draw, sure crit) - measured, never in the game. Character sheet / builds (S609, S614) - probe at Arena, nothing to
play. Arts as decks (S601, S616) - four fighters measured, not in the game. Reactions with odds (S586) - partly. Run map (S613) - look approved, not built.
All of them live in the one new fight from here; no separate probe of any of them.

## The design: docs/fight2/ (cards.json is the one source; make.py -> index.html)
Page for his corrections (private): https://claude.ai/artifact/1fvoqQV2NGHLPpB5r8nKK4 - 61 cards (Boxing 14, Kickboxing 13, Wrestling 13,
BJJ 13, any 8), 14 perks, 5 attributes; each card keep / change / out + a note, COPY at the bottom. First-draft numbers, unmeasured.

## Feedback loops (caps to test in the first probe)
- Breath back -> more cards -> more breath back: each refund card once a turn (it is in the discard), hand 6, One-Two / Switch the Attack return
  cards (cap: a turn over 12 cards never ends it - the probe counts cards a turn).
- Draw -> finds the refund: deck 12-13, the pile is reshuffled only between turns.
- Damage -> marks -> cheaper damage: marks cap 3, healed at the bell (a perk keeps Dead Leg).
- Winning -> stronger deck -> winning: opponents' decks grow with the run.
- All-in turn -> no breath to defend: the brake on every loop; the probe must show an all-in turn is punished.

## Order
1. His corrections to the card list (waiting).
2. A one-rep trial, then the engine (proto/mmaduel2/, node, small) + a plain test page: two fighters first (Boxer v Wrestler), then four.
3. He plays. Claude plays it first, whole bouts.
4. The sheet, perks, rewards after a win (a short run of 4 bouts).
5. Into the .exe on today's 3D (MDBeatList / MDChunk take one card at a time already).
No critics' score before he has played it (S596: fun is rated after it is played); balance is measured on the side, never shown to him as the result.
