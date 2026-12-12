# S617 digest (12 Dec 2026, Opus 5.5)

## What he said
- On v0.609.32: "my turn plays, his is skipped", no log, Pull Guard from standing, duplicate step cards: "redesign the fight ... i do not see
  synergies , i cannot adjust my own fighter". "you need to play it through yourself to find these mistakes".
- On the 61-card list: "Fine as is, build it".

## What shipped
- .exe v0.609.33: his turn plays, the log always open, men on the canvas, takedowns stay down.
- TEST 3.0, the redesigned fight, Boxer v Wrestler (proto/mmaduel/fight2; button on the board; online). All 61 cards, 14 perks, 5 numbers.

## What measuring changed (level 4 fighters, 200 bouts a row)
- A cover-up only softens a hit, an answer card stops its effect (before: covering a Jab for 1 breath killed every chain).
- The Wrestler did about 1 damage a turn and 5 of his 11 cards were dead from mount: his ground cards now hit, Pass draws a card.
- Every Third Punch was worth 35 points alone (free punch): now 1 breath off. One-Two brings back a Jab and a Cross only.
- Going first won 61 %: no breath back on the first turn of a round, now 51 %.
- End: Boxer 54 - Wrestler 46; good play wins about 90 % v careless play; 13.8 turns a bout; 6 % of turns with no card.

## What playing by hand changed (500 checks had passed)
- Two turns on his back with nothing to play: a fresh hand every turn (answers stay), getting up costs at most 4 (5 under Heavy Hips), an all-out
  defence for 3 breath.
- Slip was refused against an elbow with no reason shown; the shoulder fake did nothing on the ground; a man knocked down stood up again.
- Cheap punches from underneath were tried and dropped: the Boxer won 91 %.

## Open
- A man on 0 breath against the Wrestler can lose 16 of 36 in one turn. He was told; wait for his view.
- Kickboxer and BJJ are unbalanced and not offered on the page.
- proto/mmaduel/fight2/engine/lab.mjs is the bench (20-90 s a table); play by hand before every version he gets.
