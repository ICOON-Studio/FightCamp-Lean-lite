# Claude plays limb.html (script your fighter, the page) - S577

Bout: me Marco "Body Shop" Duarte (Pressure) v the page's bot Sonny "Snapshot" Vale (Counter-Puncher), seed 21, played by
its buttons through proto/twohands/tools/limb_page.mjs (v0.577.4 -> .5 during the bout). Result: DRAW 28-28 after three
rounds (me 1/16 head, him 4/15 head, 2/15 body). A first bout (Metronome v Iron) was cut short by my own tool's slot bug.

## Ratings
- BALANCE 6 - a pressure fighter and a counter-puncher went the distance level; the swings were a 6-damage Pull Counter
  and two 5-damage hooks on a man faking. Free feints (Shoulder Twitch, Read Tendencies: 0 stamina) won the Lead, a push to
  the ropes and a tell in one go - the bot's best plays.
- FUN 6 - sealing two actions blind and turning them over one by one is tense, and "caught him faking" for 5 feels great.
  It loses fun when an action does nothing (out of range, rocked, staggered) and the turn feels taken from you.
- DEPTH 6 - legs + lean + card is a real space and the ropes now matter (I was pushed to 1 and had to step in). Momentum,
  HARD and COMMIT changed none of my decisions: momentum resets every bell, commit needs momentum first.
- CLARITY 5 - the log is long and the grammar slips ("You: is STAGGERED", "You: takes the Liver Hook: his maximum stamina
  -1"); the cards show base numbers, not what they do for ME now (the text tool already prints NOW speed/damage); I sealed a
  feint while ROCKED because nothing on the planning screen said I would be rocked after exchange 1.

## Bugs (each with the fix) - fixed this session unless marked
1. The card picker greyed a punch "out of reach after your step" though the rules now land it where BOTH men end up -
   FIXED: dimmed and dashed, still playable.
2. A stagger from round 2's last exchange blocked my step in round 3 - FIXED: the bell clears it.
3. Staggered: the whole action was thrown away, punch included - FIXED: only the step is cancelled.
4. "You are faster (7.5 v 7)" - the half point was the reach tie-break - FIXED: "same speed (7): you win it on reach".
5. "a fresh hand", "sees 1 of his cards", "a cut shows one card of his hand" in a mode with no hand - FIXED.
6. The old "next exchange he seals first" tell line beside the new next-roll tell; "range: close -> close" - FIXED.
7. "DRAW - DRAW" - FIXED: "DRAW 28 - 28".
8. OPEN: log grammar when the subject is You ("You: is", "his maximum stamina" about me). Fix: one words() pass per line
   type in limb.html.

## Improvements (most important first)
1. Each card on the page shows NOW: its speed and damage for you at this range (the text tool has it) - clarity and depth.
2. Feints that win take TWO of: the Lead, a push to the ropes, a tell - not all three for 0 stamina - balance.
3. A status you will carry into the next exchange (ROCKED / STAGGERED) is drawn on YOUR plan slots with the cards it
   blocks greyed - clarity, fun.
4. Momentum carries over the bell at half and COMMIT needs momentum only by exchange 2 - depth (today they never mattered).
5. A short result line per exchange in the centre ("You land 5 - he is staggered") and the full log behind a toggle - clarity.

## Ideas
1. Ghost arrows on the range bar while you plan: where you end up if he stays / steps in / steps out - the problem: the
   whole skill is reading where the two steps put you, and today it is worked out from text.
2. A corner minute between rounds: pick one of three (heal 3 head, clear the ropes to 3, +2 momentum) - the problem: rounds
   blur into each other and nothing you did is planned across the bell.
3. Matchup hint at the fighter pick (Dola's idea) - the problem: styles only show their shape after a KO.

## Build
6/10 as a game I would play again - the core works; clarity is what holds it back.

VERDICT END
