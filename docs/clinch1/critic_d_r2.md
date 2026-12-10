DEPTH 5/10, BALANCE 4/10

# CLINCH1 critics round 2 - critic D (the code-checked read)

What I judged: docs/CLINCH1_MAP.md, docs/clinch1/map.png, docs/clinch1/tables_r2.md (cl_OFF v cl_ON2), and the code: clinch1/cl.mjs,
load_cl.mjs, content_r4.json, sim_cl.mjs, plans_cl.mjs, check_clinch1.mjs and the CLINCH1 hooks in v12/{odds,resolve,state,turn,bots}.mjs
(plus v12/sim.mjs enumeratePlans, v12/view.mjs publicStrip, content_v19.json and rules_v19.json for what TEST 2.1 already does).
Nothing was run. Nobody has played it, so there is no PLAY score. The earlier round's critic files and tables_r1 were not opened.

## Verdict in short
The skeleton is right: a grip you win, a grip that runs out, a setup bonus for keeping it, a costed choice of exit, a cut that can
stop the bout, ground elbows that give the bottom man space. That is more than "a place with two buttons". But in play most of it
does not happen or is not a read:
- It is mostly a single event. 0.86 clinches and 0.37 grips won a bout. The second step of every tree is close to unused:
  Snap-Down 3.2% of bouts, Trip 3.4%, Go Behind 1.4%, front headlock 0.02 a bout, Knee to the Head knockdowns 0.001 a bout.
  What fills the clinch is Body Knee (710 damage, more than all the other new strikes together apart from Ground Elbow), Smother
  and Push Off - none of which needs a grip.
- Reading it pays nothing. The thinking premium (LOOKAHEAD v LOOKAHEAD_CLBLIND) is 1.2 (bar 5). Oracle v NOREAD fell from
  67.3 to 64.3: with the clinch in, perfect knowledge of his cards is worth LESS than before. The layer takes reading out of the
  fight. The cause is in the code (next section), not in the numbers.
- Balance is worse than the game without it: 5 of 9 release gates against 8 of 9. Four new fails, all pointing the same way
  (strikers gain from the clinch), and the fixed-plan grid that has to prove no plan farms it is not done.

## Why reading pays nothing (code)
1. The tell names the threat. TEST 2.1 has tellBand 'kind' (rules_v19.json): each ? says STRIKE or GRAPPLE (view.mjs kindBand). The
   "two threats from every grip" are, for two of the four men, one STRIKE and one GRAPPLE, so the band reads it for you:
   Kickboxer from the head: Knee to the Head = STRIKE (Cross-Face Frame), Plum Dump = GRAPPLE (Hips Back). Wrestler from the
   underhook: Body Knee = STRIKE (Cross-Face Frame), Trip = GRAPPLE (Hips Back). No read needed: the band plus the public grip gives
   the one right answer. Only the Boxer (Short Elbow v punches, both STRIKE) and the BJJ man (Snap-Down v Pull Guard v a re-grip,
   all GRAPPLE) leave a real guess - and the Boxer is the man who now beats all three.
2. The grip is public, its age is public, and the next turn's legal threats follow from it. Nothing about the grip is hidden.
3. The Elbow on the Break is public too. st.cl.trap is plain state (TRAP is logged; every bot's simulation sees it), and it lasts
   one of his turns. So nobody leaves by Push Off into it: traps set 0.18 a bout, fired 0.00 (33 damage in 4,800 bouts). It is a
   tax, not a bluff. Worse, the LOOKAHEAD bot is PAID to play it: cl.mjs value() gives w.trap 0.4 for an armed trap whatever happens,
   which is why it shows up in 13.6% of bouts at 1.33 plays - the card-use table counts the bot's hand-set taste, not the card's worth.
4. A grip and its payoff can sit in the same strip (enumeratePlans builds on the success projection, where ctlOK sets the grip), so
   Plum + Knee to the Head is one turn. One answer a turn then kills both: Pummel the GRAPPLE slot and the knee fizzles. The rule
   "answer the first GRAPPLE in the clinch with Pummel" covers most of it.

## Is the blind arm a fair measure? Not as built - and it errs both ways
- Blind to its own offence: sim_cl.mjs blanks the grip (OPEN TIE) for the whole simulation, so a card that needs the grip the bot
  REALLY holds (Knee to the Head, Plum Dump, Trip, Snap-Down, Go Behind) fizzles inside its own lookahead. The blind arm never cashes
  a held grip. That should make the premium BIG - and it is still 1.2. So the grip follow-ups are worth very little in this build.
- Half-sighted on defence: its defender still sees the real grip in every hit chance (harm() -> hitChance -> CL.hitMod), and the
  real resolve filters its answers by the real grip (gripOpts). Only the cut harm and the belief are blinded - and the belief is
  wrong the other way (placeOK noGrip: it fears grip cards he cannot play).
- So 1.2 mixes a too-weak defensive blind with a too-strong offensive one. Split it: CLBLIND_DEF (plays its own grips normally,
  blind to the value and legality of HIS grip and to cuts) and CLBLIND_OFF, and report both.
- LOOKAHEAD itself: hand-set values (grips 1.5 / 1.2 / 2.0, cuts 1.5 / 4 / 10, trap 0.4) drive what it plays. A card used because
  value() likes it is not proof the card is useful. And value() still discounts cuts to 0.4 in the last round ("no doctor's stop")
  while doctorLive = 1 now stops a grade-3 cut at once there: stale, it undervalues the cut exactly where it ends fights.
- GREEDY is far below (81.6%), so the LOOKAHEAD v LOOKAHEAD balance rows are a fair mirror; the thinking premium row is not.

## Where the code does not do what the map says
1. Short Knee in the clinch (cardPatch makes it legal there) keeps attack family BODY_KICK: Cross-Face Frame does NOT answer it,
   Basic Cover and the kick answers do. The map says Cross-Face Frame answers knees and Basic Cover answers no knees.
2. Only cards with requires_grip are protected from Basic Cover (gripOpts). Bodylock Throw (and any leg takedown legal in the
   clinch) is still answered by Basic Cover (family TAKEDOWN); the map lists "the throw" under Hips Back as if Cover cannot.
3. Any FULL answer that is not Basic Cover or the Guard breaks the holder's grip (cl.mjs answered()): a Slip, Parry or High Guard
   on a punch from head control, a Sprawl, a Smother. The map says a right SPECIALIST answer to the grip's attack breaks it.
4. Underhook removes the OPEN TIE punch penalty for both men (hitMod: once g.who >= 0, the TIE branch is skipped and UNDER adds
   nothing), so the man held by an underhook punches better than he did at open tie.
5. The setup bonus (+1) stays for the rest of the turn after the grip is broken by an answer mid-strip (setup is set at turnStart
   and never cleared).
6. Map 6, loop table: "a grip lasts until answered or his 2nd turn" - content has gripAge 3 (the map's own section 1 says 3rd).
7. content_r4 'why' texts are stale: underCtl "+2" (value 1), fhlAge "after his 1st" (2), backCtl "+3" (2).
8. cl.mjs defaults are an older round (gripAge 2, refBreak 2, cornerClose 1, setup 0, smother 0, cutSight 0, doctorLive 0,
   growElbow 50, growHit 20). Any loader that drops a key silently plays old rules. The check header (K3) also still describes the
   corner closing 2 -> 1 and the referee at 2 (the test does read the file's keys, so it passes - but the text misleads).
9. tables_r2.md says "the 12 best + the best CL_ plan of each kind" but prints no CL_ row; the fixed-plan gate is "n/a not run";
   n = 25 a deck is about plus or minus 20 points.
10. The trap shot's defence uses defense + pm(defense) (defence counted twice), unlike every other strike.
11. Dead code shipped in the round: Spinning Elbow (0.0%), his back (backHit / backCtl / BACK_GIVEN: 0.00 a bout).

## Loops and exploits the code allows
- The do-nothing exit: the referee separates after 3 quiet turns (either man's). The held man who does not attack and is not hit
  helps that clock; with the trap public, waiting out the trap then the referee is a free exit. Not broken today because the holder
  usually works, but nothing punishes stalling under a grip (no score for the holder, no breath cost to the held man).
- Smother is the strongest new basic: everyone, free answer token, blocks punches and elbows, and on any result but FAIL ties him
  up - his remaining punches then land at -1 or fizzle. 37.1% of bouts, 1.34 plays. It is the likely driver of Boxer v Kickboxer
  spending 25.9% of turns in the clinch and of the striker swing.
- Grip scoring is capped (once a kind, a man, a round): fine, max 3 a round.
- Cut: growHit = growElbow = 100, so after the cut opens ANY clean head hit grows it; the elbow only matters for opening. No answer
  protects a cut (no cutman, no cover the eye). It is a clock, not a duel.

## Part by part
| part | what it changes in a fight | missing | useless / weak (card-use table) |
|---|---|---|---|
| grips | +2 / -1 hit, setup +1, legal threats, 1 score a round | a counter-grip that answers AND threatens (whizzer / overhook v underhook, posture up v plum); a hidden or contested grip | Snap-Down 3.2%, Underhook 11.4%; front headlock 0.02 a bout |
| knees | Body Knee drains breath; Knee to the Head is the payoff | a knee that rewards the setup (crit on a held head); Short Knee family fixed | Knee to the Head 6%, 0.001 knockdowns a bout |
| elbows | open cuts; Ground Elbow trades damage for the bottom man's space (a real trade) | elbow from the plum (a second STRIKE threat with another answer) | Short Elbow 1 dmg is fine; Spinning Elbow 0%; Elbow from Guard 45 damage total |
| the break | Push Off to MID (kick range) v Frame and Break (2 breath, safe) - a real price choice | a hidden trap, so the choice is a read | Elbow on the Break: fires 0.00 a bout |
| cuts / doctor | answers -1, Reads cost 2, TKO at the bell or live in round 3 | a cutman choice at the bell; elbows growing cuts faster than punches | TKO - CUT 2.2% is in band |
| ground elbows | Ground Elbow 448 damage, posture gives escapes +2 | - | Elbow from Guard weak (8% bouts, 45 damage) |
| bots | LOOKAHEAD plays it by hand-set values | a blind arm split by side; values earned, not set | w.trap 0.4 makes a dead card look used |

## The failing bars and what I think causes them
- Striker-first v grappler-first 54.5 (bar 47-53) and No fighter beats all three (Boxer): the clinch is a striker's place here.
  Grapplers paid real answers for it (Wrestler: Slip, Step Out, Step In, Body Shell; BJJ: Parry, Reset Distance, Guard Pass), and
  their clinch payoffs are two-step (grip, then a takedown) behind one universal basic answer (Hips Back). Their own clinch share is
  the lowest (Wrestler 41.4%), BJJ v Wrestler 4.4% of turns in the clinch. Smother gives the Boxer a free way in.
- Kickboxer v BJJ 63.2 (bar 60): the BJJ man lost Parry and Reset Distance against the man with the most strikes; his clinch is
  Clinch 3 against the Kickboxer's 5 and needs Collar Tie -> Snap-Down -> Go Behind, three answerable steps.
- First activator 53.6 (bar 53): plausibly the setup - the first man to win a grip banks +1 on his next turn. A guess: measure it
  with setup 0.
- Oracle v NOREAD 64.3 (bar 65) and the 1.2 premium: the band and the public grip and trap (above).
- Finishes 60.1: TEST 2.1's own fail, not this round's (60.2 off).
- Passing: fighters 47.4-53.8, clinch share 12.4%, every fighter's own clinch cards used, TKO - CUT 2.2%, L v GREEDY 81.6.

## To reach 10/10
1. Take the band away in the clinch: while st.clinch, the ? shows ATTACK only (no STRIKE / GRAPPLE). Re-measure the premium; this
   alone turns "grip + band = the answer" into a read for all four men.
2. Make the Elbow on the Break hidden: st.cl.trap off the public view, determinized in the bots' samples like a hidden card;
   drop w.trap from value(). Then Push Off v Frame and Break is a read (target: traps fire in 30-50% of the bouts they are set).
3. Give every grip a second threat in the SAME band with a different answer: Kickboxer "Elbow from the Plum" (STRIKE, 1 dmg, cut
   60, Tight Guard) beside Knee to the Head (Cross-Face Frame); Wrestler "Lift" (GRAPPLE, Hips Back) beside a "Whizzer-proof"
   Trip that is answered by Pummel; keep the Boxer and BJJ pairs.
4. Add counter-grips that answer AND threaten (basics in the clinch): Whizzer (v Underhook; FULL = your overhook, +1 on a new Hip
   Toss, control 2) and Posture Up (v Plum / Collar Tie; FULL = grip gone and +1 on your next knee). Answering should start your
   turn's game, not only end his.
5. Rebuild the control arm: CLBLIND_DEF and CLBLIND_OFF (above), blind harm() through the same blanked state, no noGrip over-fear.
   Gate the premium at 5 on CLBLIND_DEF. Fix value()'s stale 0.4 last-round cut discount.
6. Grapplers: Clinch BJJ 3 -> 4; Snap-Down legal from OPEN TIE at control 1 (from head control it keeps 3 + setup); Go Behind 1 AP;
   Trip control 1 -> 2. Targets: strikers v grapplers 47-53, Kickboxer v BJJ <= 60, Wrestler's and BJJ's clinch cards each >= 8%
   of their bouts.
7. Smother ties up only on FULL (PARTIAL blocks 1 and stays standing). Target: Smother <= 25% of bouts, Boxer v Kickboxer clinch
   share <= 20%, no fighter beats all three.
8. The knee payoff: Knee to the Head at +2 crit when the setup is on (a kept head grip). Target: 0.02-0.05 knee knockdowns a bout.
9. The cut duel: punches grow an open cut 50%, elbows 100% (growHit 50); a CUTMAN corner choice at the bell (grade 2 -> 1, once a
   bout, instead of buying breath back). TKO - CUT stays 2-6%.
10. Stalling has a price: a man held under a grip at the end of his turn with no attack and no break loses 1 breath (the holder's
    weight), and a turn with no attack by the held man does not count for the referee.
11. Fix the code-map gaps: Short Knee in the clinch = family CLINCH_KNEE; gripOpts on every clinch takedown (Bodylock Throw);
    only the fitting specialist (Cross-Face Frame / Tight Guard / Pummel / Hips Back) breaks a grip; underhook keeps the -1 punch
    penalty for the man held; setup cleared when the grip is lost; trap defence uses the normal defence score; cl.mjs defaults =
    the file's values; remove Spinning Elbow / back code from the round.
12. Finish the fixed-plan grid at n >= 100 a deck with the CL_ rows printed (CL_CLINCH / KNEE / ELBOW / BREAK x every reaction
    rule); the round passes only with the best plan <= 60 on the worst deck.

## My 10/10, drawn
docs/clinch1/critic_d_10.png (source docs/clinch1/critic_d_10.html): the clinch with YOUR head control held 1 of 3 and the setup on,
his underhook branch with the Whizzer answer, the front headlock and the ground beyond, his cut at grade 2 with the cutman, his
next turn showing ATTACK only and the trap hidden, a knee strip with its odds, and a hand of grip threats and counter-grips.
