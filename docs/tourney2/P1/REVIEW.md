# TOURNEY2B, player P1: two runs of TEST 3.4 by hand

Every decision was made from a still; the reasons are in `why.txt` (it names some stills that were deleted to stay under 60). Stills: `stills/`.
My driver was restarted three times; each time the same clicks on the same seed brought back the same fight. Bout 3's third try repeated the second try's clicks up to round 3, then I chose anew.

## 1. The two runs

**Run 1, BJJ, seed 2001: won, no bout lost**

| Bout | Against | Result | My health |
|---|---|---|---|
| 1 | Blake, Novice Kickboxer | submission, round 2 | 28 |
| 2 | Ilves, Amateur Wrestler | submission, round 2 | 25 |
| 3 | Okoro, Contender Boxer | submission, round 1 | 36 |
| 4 | Tanaka, Champion Kickboxer | submission, round 1 | 36 |

**Run 2, Boxer, seed 2011: stopped in bout 3 after three losses in a row**

| Bout | Against | Result | My health |
|---|---|---|---|
| 1 | Blake, Novice Wrestler | won on points 29-28 | 18 |
| 2 | Dario, Amateur Kickboxer | won, knockout, round 3 | 18 |
| 3 | Ilves, Contender BJJ | lost, submission, round 1 | 36 |
| 3 again | Ilves | lost, submission, round 3 | 36 |
| 3 again | Ilves | lost on points 28-29, damage 23 to 0 | 36 |

Did a later opponent punish a repeated plan? As BJJ, no: Trip, empty his breath, hold; it worked four times, and the last two men never hit me. As Boxer, yes: the BJJ man beat me three times.

## 2. The moments (101 UNCLEAR lines)

| Kind | Count |
|---|---|
| What a number means or where it comes from | 35 |
| What just happened | 21 |
| Words: two names, or one word for two things | 12 |
| What I can do, or why something is grey | 11 |
| What a card or button will do | 9 |
| The chance of my own move | 5 |
| Where to look | 4 |
| What the other man did | 2 |
| Cut text | 2 |

The worst first:

1. **My moves show no chance.** Get up shows a price only. I spent my last 4 breath, he held me for 1, I lost the bout (s211, s212). When HE gets up, the panel prints 50 % and 80 %. Needed: the chance on the Get up button and on attacks he can stop. One stopped punch also ends my turn, unannounced (s039, s096, s136).
2. **I won the roll and lost the fight.** I stopped his Trip at 70 %; that pulled me into his guard, Lock 2, and I tapped in the same turn at full health (s174). Needed on the panel: "if you stop it he may pull guard".
3. **The round score is invisible.** One log line, "The round: 9-10": no reason, no running score (s026, s102). I lost 28-29 after out-hitting him 23 to 0 (s224). Needed top centre: damage and turns on top, both men.
4. **The price of pulling free is a riddle.** I saw 2, 3 and 4 (s073, s205, s208). The whole ground game turns on it. Needed on the Lock bar.
5. **"Lands on the guard" means two things.** After a cover-up my punch still works (card, Rhythm); after Post and Frame it does not (s087, s168).
6. **The fighter's perk is a blank.** Its tip says only "Perk" (perk_hover). The reward page has the sentence (s166).
7. **Ground names hide my deck.** Four different cards, rewards included, became four Elbows from Below (s206).
8. **He does nothing and nobody says why.** The Champion lay under me with 10 breath and passed (s082).

## 3. Defects

| Severity | What | Still | Where |
|---|---|---|---|
| Wrong on screen | Men drawn standing, or missing, while the fight is on the ground. Came and went: run 2 and the phone bout drew it right | def_empty_ring, s030, s041, s051, s065 | 2001, B1 R1 T3 and R2 T1, B2 R1-R2, B3 R1 |
| Wrong on screen | Cards that draw give nothing when the pile is empty, unsaid; Patience ate my whole hand | s024, s159 | 2001 B1 R1 T3; 2011 B2 R2 T2 |
| Wrong on screen | The hint says "End your turn" while Get up is lit and affordable | s180 | 2011 B3 R1 T2 |
| Wrong on screen | His head-kick feint is called LEGS, but High Guard (head only) lights up and gives it away | s148 | 2011 B2 R1 T3 |
| Wrong on screen | Overhand at close range: "Too far away: step in first"; I must step out | s153 | 2011 B2 R2 T1 |
| Wrong on screen | "An answer card stops it 75 % and ends his turn", lit card: "his turn goes on" | s028, s097 | both seeds |
| Wrong on screen | "You have no breath" with 1 breath on the bar | s174, s209 | 2011 B3 |
| Wrong on screen | The stronger Angle still reads "Lock +1" (badge +2) | s080 | 2001 B4 R1 T1 |
| Rules | Same opening hand in bouts 3 and 4, and in every rematch; the same clicks repeat the bout | s061, s077, s167, s175 | both |
| Rules | Angle+ and Switch the Attack: Lock 3 to 6 for 1 breath, and no answer exists | s085 | 2001 B4 R1 T2 |
| Cosmetic | Result buttons hang out of their box | s133, s224 | 2011 |
| Cosmetic | A bout opens for seconds with no HUD, on a takedown nobody played | s135 | 2011 B2 |

Nothing blocked play.

**Phone.** Upright: "Turn your phone sideways to play" (ph_map_p). Sideways a whole bout plays and nothing more is cut than on the desktop, but it is the desktop page at about a third of its size: card text is about 6 pixels high, the + and - buttons about 16 by 13 (ph_start_l, ph_answer_l, ph_reward_l). Too small to read or press.

## 4. Scores

- CLARITY 5: the log is honest, but the reasons, chances and round score are missing.
- CONTROL 5: his turn is excellent (price, chance, three buttons); mine hides its risks.
- LOOK 5: good cards and type; the stage barely shows what happens, and sometimes shows the wrong thing.
- DEPTH 7: breath, range, reading his hand and chains gave real choices; two cards break it.
- PLAY 7: the knockdown I built from a reward card (s154) and the 29-28 win were gripping; the first loss felt unfair.
- OVERALL 6.
- FIRST FIVE MINUTES 5: the help never mentions the Lock or a submission (s003). SPEED: not scored, my waits were the driver's.

## 5. To reach 10/10

1. On Get up and on every attack he can stop: the chance, and "stopped: your turn ends".
2. Top centre: damage, turns on top, rounds, for both men, and "last turn before the bell".
3. Lock bar: only the Lock that matters, beside the picture, with "Pull free: 4 breath" and what the next hold makes it.
4. Fix the ground picture: never an empty or standing ring on the ground.
5. Under the hand: "0 to draw: cards that draw give nothing"; warn on the card too.
6. Takedown panel: what happens if I stop it, not only if I fail.
7. Perk tips: the reward page's sentence. Ground cards: "your Uppercut" under the name.
8. Two wordings for the guard: "covered, still counts" and "blocked, no effect".
9. Keep cards I have seen in his hand on show until he plays them (s163).
10. A new shuffle for every bout and rematch; let an answer exist against Angle+.
11. Light an answer card only by what he shows, so the feint can fool me.
12. A phone layout: fewer panels, card text of at least 12 pixels, buttons of at least 44.

Keep: TAP, "6 no answer" and "sure crit" on the cards, the reasons on grey cards, the odds in his turn.

## 6. My 10/10, drawn

![ten](ten.png) The turn that cost me the run: `ten.html`, `ten.png`.

TOURNEY2B P1 DONE
