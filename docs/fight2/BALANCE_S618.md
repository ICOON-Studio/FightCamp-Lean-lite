# The four fighters in the new fight: the table and what changed (S618, 12 Dec 2026)

> LATER THE SAME DAY the cards you can win were reworked and two level 4 test fighters re-picked: the current table is in
> docs/fight2/CARDS_S618.md (level 4: 49-52 in four pairings, BJJ v Wrestler 64, Kickboxer v BJJ 65). The rules below still hold.

TEST 3.1 = proto/mmaduel/fight2 with the Kickboxer and the BJJ fighter open on the fighter screen.
Instrument: `node proto/mmaduel/fight2/engine/matrix.mjs 150 '{}' all both` (both men think, sides swap, the same seeds in every row; noise about +-5).

## The table (how often the first-named man wins; a draw counts half)
| Pairing | Before, level 4 | Now, level 4 | Now, plain decks |
|---|---|---|---|
| Boxer v Wrestler | 57 | 50 | 41 |
| Kickboxer v Boxer | 67 (plain 98) | 50 | 60 |
| Kickboxer v Wrestler | 5 | 47 | 27 |
| BJJ v Boxer | 2 | 51 | 56 |
| BJJ v Wrestler | 12 | 57 | 46 |
| Kickboxer v BJJ | 98 | 71 | 55 |

Thinking against careless play (level 4, 100 bouts): the thinking man wins 80-100 % in every pairing, both ways round.
Population: the four test fighters of builds.mjs (starting deck + three won cards, 6 points, one perk) and the plain starting decks.

## What was wrong
- The BJJ fighter deals no damage, and nothing he did counted: a hold scored nothing with the judges, pulling free always cost 2,
  the man on top stood up out of a guard for free, the Trip was his only road to the ground and landed him where his Triangle does not work.
- The Kickboxer had no card that works from his back, so every takedown was two or three free ground punches.
- Against a Boxer the Kickboxer was far too strong: a 1-breath low kick did 2 and each Dead Leg made every step dearer (a boxer with
  three Dead Legs paid 4 breath a step and never got close); the Teep taxed every attack of the next turn, not "his next attack".

## The rules now (every number in `R` of fight.mjs; each can be switched off in the bench to measure what it is worth)
| Rule | Number |
|---|---|
| Dead Leg: steps cost what they did; a takedown costs 1 more for each, up to 2; he is 10 % easier to resist; getting up +1 each as before | deadStep 0, deadShot 2, deadStuff 10 |
| Low Kick does 1 (the mark is the point) | lowKick 1 |
| Teep: only his NEXT attack costs 1 more (the card's words) | dearOnce |
| Underneath, Check is a Knee Shield (stops a pass or a body shot), Lean Back rolls with a punch or elbow to the head | kickUnder |
| Hip Escape catches a low or body kick; clean: he goes down, you on top in his guard | catch |
| A stopped Trip with Pull Guard in hand: he pulls guard (Lock 2, draw 2), the card is used up | tripPull |
| Trip lands in side control (its words said half guard); the Triangle works on top from side control (Arm Triangle) | tripSide, topTri |
| The judges score a hold: each Lock point counts like a point of control | lockScore 1 |
| Pulling free costs 1 more for every 2 Lock on him; so do getting up and standing up out of his guard | freeUp 1, lockUp 1 |
| Squeeze works from close range and ties him up; the guillotine grip works from the clinch | cards.mjs |
| Resisting a takedown: 40 % (was 35), 70 % resisting hard | fightShot 40 |

Test fighters changed: Kickboxer = Kick Off the Jab, Superman Punch, Second Wind; Power +3, Conditioning +3; Chopping Wood.
BJJ = Switch the Attack, Old Trick, Rubber Guard; Speed +2, Technique +2, Conditioning +2; Spider.
Wrestler = Mat Return, Heavy Hips, Second Wind (was Body Lock, worth -4): with Body Lock he won only 35-40 % against each of the others. (The first picks added nothing:
what one card, point or perk is worth is `node lab.mjs add kick wres 80`.)

## Played by hand before he gets it
- Kickboxer v Wrestler, a whole bout: lost 28-29 on points, 30 damage each. A free Head Kick off Switch Stance knocked him down; three
  Dead Legs made his shots cost 5; Roll with It was used from my back (it came too late once).
- BJJ v Boxer, a round and a half: Trip, Arm Triangle and Squeeze took the Lock to 4 and won round 1 10-9 on holds; he bucked out when I had no breath left.
- Faults found and fixed: "He reaches to TIE YOU UP" when he already holds you (now "He LOCKS HIS HANDS round you"); a covered low kick
  "lands on the guard" (now "is taken on the shin"); grappling cards kept their ground names on the feet (Ground and Pound is Body Blows,
  Pass is Snap Down, Armbar is Arm Drag, ...); a BJJ turn on the feet with nothing to play (Squeeze and the guillotine now work there).

## Left open (after his play)
1. Level 4 Kickboxer v BJJ 71 and plain Kickboxer v Wrestler 27 are outside 35-65.
2. (Done) The level 4 Wrestler preset was the weakest (35-40 % against each); Second Wind for Body Lock brought Boxer v Wrestler to 50 and Kickboxer v Wrestler to 47.
3. A man on his back still hits as hard as on his feet with body punches (a Liver Shot from underneath did 5). Softening it by 1 is
   honest but drops Boxer v Wrestler to 34 (measured, `underHit 1`); it needs the Boxer to get something back standing.
4. Perks are uneven: Chopping Wood and Body Snatcher are worth far more than Sniper (lab add).
