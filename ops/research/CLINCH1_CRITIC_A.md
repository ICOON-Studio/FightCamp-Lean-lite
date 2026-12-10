DEPTH 5/10, BALANCE 4/10

# CLINCH1 - critic A (the design read)

Read: ops/research/CRITIC_PACK.md, ops/research/CRITIC_ACCESS.md, docs/CLINCH1_MAP.md, docs/clinch1/map.png,
docs/clinch1/tables_r1.md (TEST 2.1 cl_OFF v cl_ON, 4,800 LOOKAHEAD v LOOKAHEAD bouts, grid n=25 a deck), plus the bars in
ops/research/TASK_CLINCH1.md and CLINCH_SCOPE_S612.md. Nothing was run. No PLAY score: nobody has played it.

## The verdict in three lines
- ON PAPER it is a position with a game in it: a grip ladder, a setup that rewards keeping a grip through his turn, answers that
  only the right specialist card meets, an exit with a price, a trap, a cut line with a doctor, a posture trade on the ground.
  That is a big step from the old "place with two buttons".
- IN THE NUMBERS the decisions are not there yet. The bot that cannot SEE the grip or the cut wins 49.7% against the bot that
  can (premium 0.3, bar 5). The three answer cards that are meant to make the read are played in 1.8-2.7% of bouts. The trap
  was set 0.22 times a bout and fired 0.00 times. The ladder past step one (front headlock 0.02 a bout, Go Behind in 0.8% of
  bouts) is nearly never walked. So the clinch adds cards that get played, but not choices that change who wins.
- The biggest new card is not a clinch card: Spinning Elbow (a standing CLOSE special) does 2,532 of the ~5,350 damage all
  twenty new cards do - 47%. The balance fails (Kickboxer v BJJ 63.7, strikers first 53.4, the Boxer beats all three) line up
  with it and with Smother.

## Why DEPTH is 5
What is real: the setup bonus (keep the grip through his turn, cash it in yours), the fence modifiers, the posture cost on
Ground Elbow (+2 to his escapes - a true "hit him or hold him" trade), the two exits (cheap to MID v safe to CLOSE), and the cut
feeding into Reads and answers (it touches the core of the fight, not a side meter).

What kills the read:
1. **A grip has ONE threat per fighter, not two.** The map says "two threats from every grip", but the threats are split across
   fighters: from HEAD CONTROL the Knee to the Head is the Kickboxer's and the Snap-Down is the BJJ man's. A Kickboxer at the
   head has one grip threat; a BJJ man has one. The defender never has to choose between two answers - he only has to own the one.
2. **The defender usually does not own the answer.** Cross-Face Frame and Tight Guard are Boxer-only, Pummel Wrestler-only, Sprawl
   the grappler's. A BJJ man held in the plum has no card that stops the knee (Basic Cover and the Guard are barred). No card =
   no decision. That is why the answer cards sit at 1.8 / 2.7 / 2.4% use.
3. **The ? band gives it away.** In the clinch the ? already says STRIKE or GRAPPLE, the grip is public, and each grip has one
   threat per fighter - the band plus the grip names the card. Reading pays nothing; the blind bot loses nothing (50.3%).
4. **The trap is public.** Elbow on the Break "TRAP SET" is seen, so the held man always leaves by Frame and Break. 0.22 set,
   0.00 fired: it is a 1-breath tax, not a read.
5. **Grips are too short to climb.** A grip slips after his 2nd turn and is won 0.45 times a bout; the ladder needs two more
   wins in a row inside that window. Front headlock 0.02 a bout, Go Behind 0.8% of bouts, Snap-Down 4%, Trip 4%.
6. **The cut has no owner's choice.** The cut man cannot protect it (no card, no corner action - the corner closing a grade was
   removed in round 7). The cutter's plan "elbow the cut" is the same plan with or without the cut showing - the blind bot
   proves it.

## Why BALANCE is 4
Failing bars (cl_ON):
| bar | number | what I think causes it |
|---|---|---|
| thinking premium (v CLBLIND) >= 5 | 0.3 | points 1-4 above: one threat per grip per fighter, answers not owned, band + public grip, public trap |
| TKO - CUT 2-6% | 1.3% (61 bouts) | grade 3 is reached in 2.9% of bouts but the doctor only looks at the end of rounds 1-2; a grade-3 cut in round 3 goes to the judges, and many grade-3 bouts end by KO first |
| no pairing side > 60% | Kickboxer v BJJ 63.7 | Kickboxer gained Frame and Circle (stops the BJJ man's clinch entry) and Spinning Elbow (4 dmg, +3 crit, 47% of all new damage); BJJ gave up Triangle Choke and Hip Escape and got a ladder (Snap-Down -> Go Behind) that almost never completes. BJJ fell from 52.2 to 46.4 |
| striker v grappler 47-53 | 53.4 | the same two cards plus Smother: a free answer that blocks a punch AND ties him up, played in 41.7% of bouts, 1.42 times when played |
| no fighter beats all three | Boxer | Smother + Collar Tie + Short Elbow + both elbow/knee answers, for Teep x2 / Shoulder Feint / Focus he hardly needed. Boxer v Kickboxer spends 27% of turns in the clinch - the Boxer drags the kicker in and the kicker's own clinch is weaker than the Boxer's defence of it |
| release gates | 7/9 (off: 8/9) | the clinch traded the finish-rate fail for two new fails |

What passes and is worth keeping: each fighter 46.4-52.9; finishes 57.2 (now inside 45-60, off was 60.2); clinch share 13.4%
(bar 10-25, and close to the real ~10% boxing / ~18% MMA numbers); every fighter plays his own clinch cards (44-78%); the clinch
abuser plans do not farm (CL_CLINCH 24, CL_KNEE 16 at best); Read premium up from 10.9 to 15.3; LOOKAHEAD v GREEDY 77.9.
Weak evidence: the grid is n=25 a deck (one bout = 4 points; a 52% row is 13 of 25), the picked plans were not re-run on fresh
seeds, and the fixed-plan gate shows "not run". The grid cannot yet pass the "fixed plan <= 60" bar either way.

## Each part: missing, useless, what it changes

**Grips (Tie Up, Smother, Plum, Collar Tie, Underhook, Pummel)**
- Changes: who has +2 to hit / +1 control, who can throw the grip's own threat, how hard the break is.
- Useless now: Pummel (2.4%, taken a grip 0.01 a bout). Plum 13.6% v Collar Tie 49.3%: the Kickboxer's signature grip is
  less used than the Boxer's.
- Missing: a basic counter-grip for everyone (a Whizzer v the underhook, a "Hand Fight" v the head) - today the held man without
  Pummel can only leave. A second threat for each fighter from his own grip (see To reach 10, item 1). Bodylock Throw: the map
  picture and the grip table name it ("Trip / Bodylock") but it is not in the card list.
- Smother is too strong as a free basic: a block AND a position change for 0 points.

**Knees (Body Knee, Knee to the Head, Short Knee)**
- Changes: Body Knee drains breath (the loop to "he cannot break"), Knee to the Head is the KO threat from the plum.
- Numbers: Body Knee 16.2% / 674 dmg - it works. Knee to the Head 6.1%, knockdowns 0.005 a bout - the payoff of winning the head
  almost never comes. Knee breath taken 0.09 a bout - the breath loop barely runs.
- Missing: a knee answer for the three non-Boxers (only Cross-Face Frame stops a head knee).

**Elbows (Short, Spinning, on the Break, Ground, from Guard)**
- Spinning Elbow: dominant (47% of new damage, backs given 0.36 a bout mostly from its misses). It is a standing special, not a
  clinch tool - it changes the CLOSE range game more than the clinch does.
- Short Elbow: 25.6%, 352 dmg - fine, the cut opener.
- Elbow on the Break: useless as built (fired 0.00).
- Ground Elbow: 8.8%, 467 dmg - fine, and the posture trade is a real decision.
- Elbow from Guard: 10.1% but 31 dmg in all 4,800 bouts - it is a sweep helper, which is fine, but nothing shows the sweep it
  bought paid off; no number for "sweeps after Elbow from Guard".

**The break (Push Off, Frame and Break, referee)**
- Changes: range after the clinch (MID kick range v CLOSE) and breath.
- Numbers: 0.37 breaks a bout, 0.26 failed (70% fail), referee 0.13. With the trap public, Push Off v Frame and Break is not a read.
- Missing: a hidden trap; a third exit that is a counter (a "Turn him" spin to the fence - reverse who is pinned).

**Cuts and the doctor**
- Changes: the cut man's Reads cost 2 and his head answers -1 - a good link into the core.
- Numbers: cuts in 16.4% of bouts, grade 3 in 2.9%, TKO - CUT 1.3% (fail), doctor 0.013 a bout.
- Missing: any choice for the cut man (protect it: Tight Guard for all at a cost; the corner's cutman: close a grade OR buy back
  breath, not both), and a doctor look in round 3 (the doctor can stop a bout in the last round in real MMA).

**Ground elbows** - the best part of the design (posture up to hit / stay tight to hold). Missing: the bottom man's answer to
posture ("Break His Posture": pull him down, cancels his next Ground Elbow and costs him 1 control).

**The bots' clinch play** - LOOKAHEAD values grips and cuts, but CLBLIND plays as well. Either the values are too small to change
a pick (a grip worth 1.5 v a Read worth more), or the pick is forced anyway (one threat per grip). Missing: the abuser plans with
the answer rules re-run at n >= 200 on fresh seeds, and a "BJJ ladder" abuser (Collar Tie -> Snap-Down -> Go Behind every time)
to see whether the ladder is dead or just under-valued.

## To reach 10/10
1. **Two threats from every grip, for the holder himself, each with a different answer.** Kickboxer plum: Knee to the Head
   (Cross-Face Frame) OR a new **Plum Dump** (1 pt, 2 breath, control 2: to the ground on top, answered by Hips Back). Boxer
   collar tie: Short Elbow (Tight Guard) OR **Uppercut Inside** (2 dmg head, answered by Cross-Face Frame). Wrestler underhook:
   Trip (Sprawl / Hips Back) OR **Bodylock Throw** (2 pts, side control, answered by a Whizzer) OR Body Knee. BJJ head: Snap-Down
   OR a **Guillotine** (sub threat +1, answered by Hips Back / posture). Bar: in every grip the holder's two threats split 35-65.
2. **Give every fighter the answers as basics.** Cross-Face Frame (v knees), Tight Guard (v elbows), Hips Back (v trips, dumps,
   throws, snap-downs) in every deck at block 2; the specialist's own copy blocks 3 and FULL breaks the grip. Basic Cover stays
   barred. Bar: each answer played in >= 10% of bouts.
3. **No STRIKE / GRAPPLE band in the clinch.** In the clinch his ? say only ATTACK / NO ATTACK; a Read shows the card. With 1 and
   2 this makes the grip a real guess. Bar: premium v CLBLIND >= 5 (today 0.3).
4. **Elbow on the Break goes face down** - no TRAP SET callout to the victim; it shows as a ? on his strip like any card. Bar:
   fired on 30-50% of the times it is set; Push Off and Frame and Break each 35-65% of exits.
5. **Cut Spinning Elbow down to a special**: 3 pts, 3 dmg, +2 crit, once a BOUT, legal only on the break (the turn after a clinch
   ends) or with him on the cage. Bar: <= 15% of new-card damage; Kickboxer v BJJ <= 60.
6. **Smother costs 1 point and ties up only on a hook / uppercut / elbow at CLOSE** (not on a straight punch); it is no longer a
   free answer. Bar: no fighter beats all three; strikers first 47-53.
7. **Grips last until answered or his 3rd turn; the setup is +1 a held turn, up to +2.** Gives the ladder room. Bar: front
   headlock >= 0.10 a bout, Go Behind in >= 4% of bouts, grips won >= 0.8 a bout.
8. **Give BJJ his clinch door back**: Pull Guard (0 pts, from any grip he is in or holds: to closed guard bottom, +1 on his
   next sub / sweep) and Hip Escape back in the deck in place of Collar Tie's duplicate role. Bar: BJJ 48-52.
9. **The cut man gets two choices**: (a) Tight Guard for everyone (item 2) also blocks a cut growing; (b) the corner minute:
   close one grade OR buy back the breath, not both. And the doctor looks after round 3's first clean head hit on a grade 3
   (stops at once). Bar: TKO - CUT 2-6%, never from one strike, and premium v a "cut-blind" bot >= 3 on its own.
10. **Counter-grips for the held man**: Whizzer (v underhook) and Hand Fight (v head), both basic, 1 pt: a FULL turns the grip
    over (he now holds you). A clinch where the held man can fight back is a position, not a cage for the loser.
11. **A third exit: Turn Him** (1 pt, Clinch v Clinch, only when you are on the fence): you swap places - he is now pinned.
12. **The bottom man's posture answer on the ground**: Break His Posture (answer, cancels a Ground Elbow, FULL takes 1 control).
13. **Measurement**: the grid at n >= 100 a deck with the picked plans re-run at n >= 300 on fresh seeds; a BJJ-ladder abuser and
    a "Smother every turn" abuser; card use split by who is the holder and who is held; "sweeps after Elbow from Guard".

## My 10/10 drawing
docs/clinch1/critic_a_10.png (from docs/clinch1/critic_a_10.html): his plum held on you at the cage (held 2 of 3, setup shown),
his strip as plain ? with one face-down card (the hidden trap), the three threats he has from that grip (KNEE / DUMP / ELBOW)
and your three answers, each with its odds, Basic Cover barred; the two exits with their price and odds; both men's cut tracks
(his at 2: his Reads cost 2), and his corner's close-or-breath choice. The grip ladder sits beside the stage.

![critic A 10/10](../../docs/clinch1/critic_a_10.png)


---
## Round 2 (the same task, fresh critics on the round-2 design)
Round 2 was judged by two NEW critics (fresh, not shown this report): critic C (design read) DEPTH 5.5 / BALANCE 4.5 -
docs/clinch1/critic_c_r2.md, drawing docs/clinch1/critic_c_10.png; critic D (code-checked) DEPTH 5 / BALANCE 4 -
docs/clinch1/critic_d_r2.md, drawing docs/clinch1/critic_d_10.png. Two rounds under 7: "cut it or keep it" (docs/CLINCH1_RESULT.md).
