DEPTH 5/10, BALANCE 5/10

# CLINCH1 - Critic B (the code-checked read)

Read: ops/research/CRITIC_PACK.md, ops/research/CRITIC_ACCESS.md, docs/CLINCH1_MAP.md, docs/clinch1/map.png,
docs/clinch1/tables_r1.md; code: proto/mmaduel/engine/clinch1/cl.mjs, load_cl.mjs, sim_cl.mjs, plans_cl.mjs,
content_clinch1.json (rounds 2-17), the CLINCH1 hooks in v12/odds, resolve, state, turn, bots, check_clinch1.mjs, and the
TEST 2.1 decks in content_v19.json (decks.v15) to see which answers each fighter really holds. No node, Godot or tests run.
No play score: nobody has played it.

## Verdict in short
The skeleton is right: a grip you win, a setup if you keep it, a break that costs something, a cut that reaches into the Read
economy (Reads cost 2, head answers -1), a Spinning Elbow that gives the back to the takedown game. That is more than the old
"place with two buttons". But the code does not yet give the defender a read. Each fighter has at most ONE threat per grip;
three of the four new specialist answers belong to one fighter (the Boxer); Basic Cover was taught to answer knees, elbows and
grips, which kills the specialist answers (1.8-2.7% of bouts); the trap is public. The instrument agrees: the bot that sees
the grip and the cuts beats the bot that does not by 0.3 points (bar 5). DEPTH 5. On balance three new gates fail (Kickboxer v
BJJ 63.7, Boxer beats all three, strikers 53.4), TKO - CUT is under its own bar (1.3 v 2-6), five of the 20 cards sit under 5%
of bouts, and the fixed-plan grid is too small (25 bouts a cell) to clear anything. BALANCE 5.

## Where the code does not do what the map says
1. "Every grip gives two threats, so the defender has to read" (map title, section 1). In the decks a grip opens at most one
   threat for its holder: HEAD for the Kickboxer = Knee to the Head only; HEAD for the BJJ = Snap-Down only; HEAD for the
   Boxer = NO grip threat at all (only +2 to hit on his Short Elbow); UNDER = Trip only (Wrestler); FRONT HEADLOCK = Go Behind
   only (the Kickboxer's Knee to the Head is legal from it, but only the BJJ can snap down, so it never comes up). With the
   ? strip showing STRIKE or GRAPPLE, the band alone names the card. Nothing is left to read.
2. "Only the right specialist answers a grip's own threat" (gripNoCover). True in code (cl.mjs gripOpts drops every basic
   option), but the specialists are spread so that most pairings have NO answer at all:
   - Knee to the Head: only Cross-Face Frame answers it, and only the Boxer has it. A Kickboxer, Wrestler or BJJ under the
     plum has no answer; his only play is to break before it.
   - Trip, Snap-Down, Go Behind: only Sprawl, carried by the Kickboxer and the Wrestler. The Boxer and the BJJ have none.
   So "the read" becomes "break now or eat it" in 9 of the 12 cross pairings.
3. Basic Cover answers CLINCH_KNEE, ELBOW and GRIP (content_clinch1.json coverAdds). A free basic answer (bot cost 0.2 v 0.7
   for a card) covering the same families as Cross-Face Frame, Tight Guard and Pummel makes those three cards near-dead
   (1.8 / 2.7 / 2.4% of bouts, table). The map lists Basic Cover as an answer, so this is by design, but it is the main cause
   of the dead answers.
4. His back (Spinning Elbow missed / stopped): map "+2 takedowns". Code ctrlMod gives backCtl to kinds TAKEDOWN, GROUND,
   FOLLOW and CLINCH, so Tie Up, Plum, Collar Tie, Underhook and Snap-Down get +2 as well. The 'why' line still says +3.
5. The setup (+1 if the grip is kept): map "clinch strikes and clinch takedowns". ctrlMod applies it to kind TAKEDOWN only, so
   Snap-Down (kind CLINCH) never gets it - the BJJ's only head-control threat is the one that misses the bonus.
6. A FULL stop of a Spinning Elbow by a BLOCK answer (Tight Guard, Basic Cover, Smother) calls CL.missed (resolve.mjs 92),
   then the strike still rolls to hit and can deal (dmg - block) damage (resolve 101-115); if that roll misses, CL.missed runs
   again (line 103) and BACK_GIVEN is logged twice. So "backs given 0.36 a bout" is inflated (Spinning Elbow is played about
   0.33 times a bout), and a "full stop" can still hurt him.
7. Pummel FULL takes the underhook (GRIP_TAKEN) but never calls ctlOK, so the judges do not count it, while every other grip
   won scores 1 control. The map says "a grip WON counts 1 control".
8. The doctor with both men at grade 3: cl.mjs bell() stops the man with the lower head, and on a tie fighter 0 loses
   (st.f[0].head <= st.f[1].head). A seat bias; make the tie go to the judges.
9. Code defaults differ from the file: cl.mjs K() falls back to smother 0, setup 0, gripNoCover 0, cutSight 0, cornerClose 1,
   refBreak 2, holdHit 1, underCtl 2, backCtl 3, critCut 20, growElbow 50, growHit 20. Any loader that sets rules.clinch1
   without the full content block runs an older design silently. The 'why' strings for holdHit (+1), underCtl (+2) and backCtl
   (+3) are stale against the values (2, 1, 2).
10. "One grade a turn" uses st.actNo, which counts turns, so it holds; but the trap shot lands in the BREAKER's turn, so a cut
   can grow in his turn and again in the cutter's next one - "3 of the cutter's turns at least" is really 2 + a trap.
11. Plum and Collar Tie from STANDING enter the clinch AND set head control in one card (goTo -> enter -> ctlOK), skipping
   OPEN TIE. Fine as a rule, but then Tie Up (control 1, no grip) is strictly worse for any fighter holding a grip card, and
   OPEN TIE only exists after Smother / Tie Up / a slip.
12. check_clinch1 does not test gripNoCover, the setup, the cut's sight, the Read cost, Smother's tie-up, the back, or the
   double BACK_GIVEN. 29/29 green says nothing about rounds 15-17.

## Exploits and loops the code allows
- Smother is a free basic answer at CLOSE that ties him up on PARTIAL as well as FULL, then the rest of the punch still rolls
  at -1 (smothered). Any of his later standing cards (kicks, Step Out, a Teep) now FIZZLE (legalNow at CLINCH). A cheap strip
  wrecker, played 1.42 times a bout where played. Fizzles from it are not counted anywhere; count them.
- Control farming: cl.won resets on every new clinch, so Collar Tie (score +1) -> Push Off -> Collar Tie (+1) scores again for
  1 point and 1 breath each. The bots do not farm it (1.06 a bout), but a player can; cap it per round, not per clinch.
- Elbow on the Break: 0 breath, basic, never leaves the hand, and a NO_ATTACK tell that is public once played. The aware
  defender always leaves by Frame and Break; the trap did 51 damage in 4,800 bouts (fires about once in 300). It is a free
  1-breath tax on the exit, not a read.
- The referee: an armed trap or a failed break is "no work", so a man who only arms traps lets the referee save his opponent.

## Are the bots a fair measure?
- LOOKAHEAD searches one turn (simulateCL runs this activation and endActivation). The grip's worth is the NEXT turn (setup,
  ageing, the slip) and the cut's worth is rounds away; both are carried only by hand weights (grip 1.5 / 1.2 / 2.0, cut 1.5 /
  4 / 10). A 0.3 premium can mean the layer has nothing to read OR that the weights are wrong; this instrument cannot tell
  them apart. Run a 2-turn search (or k2 16) as the strong arm before judging.
- The blind arm is not blind where it matters most: its own commit still uses the real legality, so it knows which of its
  grip cards are legal (it sees its own grip). Its simulation then resets the grip to OPEN TIE, so its own Knee to the Head /
  Snap-Down fizzle in the sim and it under-plays them - a handicap the other way. The two errors partly cancel; neither is a
  clean "does not know the clinch" player. Use the core3_skill pattern fully: blind in commit, in belief and in the sim.
- Every row is LOOKAHEAD v LOOKAHEAD with full sight of the public state. Nothing tests a hidden trap or a mix-up, because the
  design has none.
- The fixed-plan grid: 25 bouts a cell (+-10 points). "Best plan 52%" clears nothing. CL_ELBOW and CL_BREAK are not in the
  table at all. The gate row still reads "not run".

## Each part
### Grips
- Changes in a fight: +2 to hit for the holder (HEAD / FHL), -1 / -2 for the held man, -1 on his break, a setup +1 next turn,
  1 judges' control. Underhook gives +1 control on takedowns only.
- Missing: a second threat per grip for every fighter; a grip fight with steps (pummel back and forth) instead of one roll;
  the guillotine from the front headlock (map section 8); an underhook strike (the dirty-boxing uppercut / body knee bonus).
- Useless: Plum (13.6%) next to Collar Tie (49.3%): Plum is control 3 but only the Kickboxer has it and he prefers range.
  Snap-Down 4.0%, Go Behind 0.8%: the FRONT HEADLOCK branch is dead (0.02 a bout).
### Knees
- Body Knee works (674 damage, breath tax 0.09 a bout). Knee to the Head is unanswerable for 3 of 4 fighters and still rare
  (6.1% of bouts, knockdowns 0.005 a bout) because it needs the plum the Kickboxer rarely takes. Missing: a knee from the
  underhook / double collar for the others; a "catch the knee" answer (a trip off a caught knee) for the grapplers.
### Elbows
- Spinning Elbow does 2,532 of the layer's damage - it is a standing power shot replacing the Kickboxer's Low Kick, not a
  clinch card, and the likely cause of Kickboxer v BJJ 63.7 (the BJJ has only Basic Cover and Smother against elbows).
- Short Elbow is 1 damage; one point of block makes it 0 and a 0-damage hit cannot cut (landed() needs dmg > 0), so its cut
  mostly never rolls behind a cover. Useful only as a Boxer's +2 strike under his collar tie.
- Elbow on the Break: see the exploits. Ground Elbow (8.8%) and Elbow from Guard (10.1%) do their job (posture / space is a
  real trade).
### The break
- Push Off (MID) v Frame and Break (CLOSE, safe) is a real choice only while the trap is hidden; today it is public, so it is a
  price list. The failed-break +1 and the fence -2 are good. Missing: a break that hits (a hard push into a strike / a frame
  into a knee) so leaving can also attack.
### Cuts and the doctor
- The link to the Read economy is the best idea here (Reads cost 2, head answers -1). But 16.4% of bouts open a cut and only
  1.3% end by it (bar 2-6): elbows that rarely do damage through a block, one grade a turn, and no doctor at the last bell
  (2.9% reach grade 3, half too late). The corner has no say: the map drops the cutman choice to section 8; it is the missing
  decision of the whole cut line.
### Ground elbows
- Fine as a trade (damage now v his escape next turn), small (467 + 31 damage). Missing: the Wrestler has no Ground Cover
  himself (he gave nothing for it), so elbows from the bottom hit him freely - check that pairing.
### The bots' clinch play
- They clinch 13.4% of turns (bar 10-25), but BJJ v Wrestler 4.4% and BJJ v BJJ 8.0%: the grapplers skip the clinch for direct
  takedowns, so the Wrestler's own clinch cards show in only 44% of his bouts.

## Failing bars and what I think causes them
- Thinking premium 0.3 (>= 5): one threat per grip, public grip, public trap, Basic Cover answering the clinch families; plus a
  one-turn bot.
- Kickboxer v BJJ 63.7 (<= 60): Spinning Elbow (4 dmg, +3 crit, 70% cut) against a deck with no elbow answer, and Knee to the
  Head the BJJ cannot answer.
- Boxer beats all three: he got two of the four specialist answers plus Smother-friendly elbows while giving Teeps, a Feint and
  Focus.
- Strikers 53.4 (47-53): same causes; the grapplers' clinch tools (Snap-Down / Go Behind / Trip) are rare and their chain dies
  at the front headlock.
- TKO - CUT 1.3 (2-6): see cuts.

## To reach 10/10
1. Two threats from every grip, for every fighter who can win it (one STRIKE, one GRAPPLE, so the ? band does not name the card):
   Boxer collar tie = Short Elbow + "Turn Him" (spin him onto the ropes: cage +1); Kickboxer plum = Knee to the Head + "Plum
   Dump" (a sweep to the ground, he lands on top for 1 turn, control 2); Wrestler underhook = Trip + "Dirty Knee" (Body Knee
   +1 dmg from the underhook); BJJ head = Snap-Down + "Guillotine" (a SUB from the clinch, progress 1, legal from HEAD or FHL).
2. Take CLINCH_KNEE, ELBOW and GRIP out of Basic Cover's answers (coverAdds empty); instead every deck gets ONE clinch answer by
   swap: Kickboxer and BJJ get Cross-Face Frame, Wrestler and BJJ get Tight Guard's twin "Elbow Shield", Boxer gets "Whizzer"
   (answers TAKEDOWN from the clinch only). No pairing may have zero answers to a grip threat; check it in check_clinch1.
3. Hide the trap: Elbow on the Break goes face-down like any card and add a twin basic "Frame Fake" (NO_ATTACK, does nothing)
   so a NO_ATTACK slot in the clinch is a real 50/50 read; the trap does 3 dmg and grows a cut 100%.
4. Spinning Elbow: 3 dmg (was 4), crit +2 (was +3), and a stopped or missed one gives the back with +2 to TAKEDOWN kinds only
   (fix backCtl). Give the BJJ "Duck Under" (answers ELBOW standing; FULL = he is behind you: Go Behind legal next turn).
5. Cuts: the cut roll fires on any elbow that is not stopped FULL, damage or not; the doctor also looks at the final bell (grade
   3 = TKO - CUT before the cards); add the corner's cutman card (between rounds: close one grade OR take +1 breath, not both).
   Target TKO - CUT 3%.
6. The grip as steps: a grip has 2 pips; the holder spends a pip per threat, Pummel / Frame takes a pip, 0 pips = OPEN TIE.
   Then holding is a resource you choose to spend now or keep for the setup.
7. Fix the code faults: the setup also for Snap-Down; one BACK_GIVEN per strike and no damage after a FULL block; Pummel's
   grip scores 1 control; the doctor's head tie goes to the judges; control scored once per grip kind per ROUND; K() defaults
   equal the file's values (or throw when a key is missing); the 'why' lines match the numbers.
8. Measure fairly: the strong arm searches 2 turns (or k2 16); the blind arm is blind in commit, belief and sim; report the
   premium on 2,000 bouts; the fixed-plan grid at 200 bouts a cell for the 12 best plans plus every CL_ plan (CL_ELBOW and
   CL_BREAK shown); count Smother fizzles and control farmed per round.
9. Revive the front headlock: FHL lasts through his next turn (fhlAge 2) and holds both Go Behind and the Guillotine; give the
   Wrestler Snap-Down too (from his underhook -> head), so the grapplers have a clinch chain worth entering (target BJJ v
   Wrestler clinch share 10%+).
10. Re-balance the Boxer after 1-2: he keeps Tight Guard and Collar Tie, loses Cross-Face Frame to the swap pool; target each
   fighter 47-53 and no fighter over 55 against any other.

My 10/10 drawing: docs/clinch1/critic_b_10.html, rendered docs/clinch1/critic_b_10.png
(E:/FightCamp/wt/clinch1/docs/clinch1/critic_b_10.png).


---
## Round 2 (the same task, fresh critics on the round-2 design)
Round 2 was judged by two NEW critics (fresh, not shown this report): critic C (design read) DEPTH 5.5 / BALANCE 4.5 -
docs/clinch1/critic_c_r2.md, drawing docs/clinch1/critic_c_10.png; critic D (code-checked) DEPTH 5 / BALANCE 4 -
docs/clinch1/critic_d_r2.md, drawing docs/clinch1/critic_d_10.png. Two rounds under 7: "cut it or keep it" (docs/CLINCH1_RESULT.md).
