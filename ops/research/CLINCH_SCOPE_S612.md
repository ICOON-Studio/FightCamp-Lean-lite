# CLINCH_SCOPE_S612 - knees, elbows and a real clinch in Puncher's Chance (10 Dec 2026)

Owner, S612: "check board , when knees and elbows will be implemented?" then, on Q-S294-460: "add knees and elbows now i expect
deep implentation and more features". This pulls the Muay Thai close-range work forward of the approved order (it sat after the
2-hour .exe). Scope: Claude's design direction below; a worker measures it on the engine before anything is built
(CLAUDE.md: probe first, then two fresh critics at DEPTH 7+, then the build; no fun score before it is played).

## Today (docs/kneeelbow/KNEES_ELBOWS_S612.md)
One knee card (Short Knee, not in a LIVE deck), no elbows; the clinch is one flag: a tie-up that leads to the bodylock throw,
punches work from it. The old Fight4 MMA rules had Knee / Knee to the Head / Elbow; critics scored that clinch 4 (S596) - it was
a place with two buttons. So the bar here is a POSITION WITH A GAME IN IT, not four more strike cards.

## The design direction - six parts that feed each other
| # | part | what the player does | what it feeds |
|---|---|---|---|
| 1 | **GRIPS** - the clinch has a grip state: OPEN TIE (today's), HEAD CONTROL (the Thai plum: you hold his head), UNDERHOOK (body lock side), each won by a card and broken by an answer | fights for the grip before he strikes | gates parts 2-4; the grip is shown on both men |
| 2 | **KNEES** - Body Knee (any clinch grip: takes his BREATH more than his health), Knee to the Head (HEAD CONTROL only: the big one, a knockdown threat), Short Knee (CLOSE, no clinch: stays) | drains the man who will not break | breath war: a drained man cannot break the grip |
| 3 | **ELBOWS** - Short Elbow (CLOSE or clinch, fast, low damage, CUTS), Elbow on the Break (thrown as the clinch opens - the exit is not free), Spinning Elbow (a special: rare, big, a miss gives your back) | cuts him, punishes the exit | part 5 |
| 4 | **THE CLINCH AS A DOOR** - from UNDERHOOK the throw and the trip; from HEAD CONTROL the snap-down to a front headlock (a new ground entry); on the fence (cage pressure 1+) every clinch card is stronger and the break is harder | chooses strike or takedown from the same grip | the ground game, the cage rule |
| 5 | **CUTS** - a new damage line beside HEAD / BODY / LEGS: an elbow (and a clean head crit) can open a cut, 3 grades; a cut costs him sight (his Reads cost more / his ? stay hidden longer), grows when hit again, and at grade 3 the doctor is called at the round's end: TKO - CUT | targets the cut, or protects his own | a new way to win and to lose; the corner |
| 6 | **GROUND ELBOWS** - Ground Elbow from mount and side control (top: more damage than the ground punch, cuts, but it needs POSTURE - a man holding you down blocks it), Elbow from Guard (bottom: small, cuts, makes space for the sweep) | posture up to strike, or stay tight to control | the ground ladder, part 5 |

More features that come with it: the BREAK as a real choice (Frame and Break - safe; Push Off - makes space for a kick; the
referee breaks a clinch with 2 turns of no work, as the ground stand-up); the answers (Cross-Face Frame stops knees, Tight
Guard stops elbows where High Guard is weak, Pummel takes the grip back); the judges count clinch work as control; who carries
what (Kickboxer: head control + knees; Boxer: dirty boxing - collar tie, uppercut, short elbow; Wrestler: underhook, body knee,
ground elbow; BJJ: snap-down, elbow from guard); each bot plays its own clinch.

## Risks named now (the probe must show each is held)
- The clinch becomes the best plan (the S596 loop: clinch -> free offence). Caps: knees cost breath, a grip lasts until answered
  or 2 turns, the break gains +1 each failed try, the referee's break.
- Breath war snowball: drained -> cannot break -> more knees. Cap: the breath floor on the feet (TEST 2.1) and the referee.
- Cuts decide too many bouts. Bar: TKO - CUT in 2-6% of bouts, never from one strike.
- Card count: +12-14 cards in a 23-card deck format. Decks stay 23: each fighter swaps cards in, none grows.

## Order
1. CLINCH1 (worker, engine only): the design map, the greybox probe on TEST 2.1 with the release gates + the bars above, a
   fixed-plan grid search, two fresh critics (one code-checked) on DEPTH - round until 7+ or report "cut it or keep it".
2. Owner sees the map and the numbers (board), then CLINCH2: the page (cards, grip display, cut display), then the game:
   3D takes for knees / elbows on our men (ActorCore Knee Strike R/L, Elbow Strike R/L; Mixamo), the clinch stance for the
   pair, the hit effect, the doctor's stop; every menu it appears on wired; one golden-path test.
