GRIPS: DEPTH 4.5/10, BALANCE 4.5/10 | CARDS ONLY: DEPTH 5.5/10, BALANCE 6.5/10

# CLINCH1B - critic A (the design read), 11 Dec 2026

## What I read
ops/research/CRITIC_PACK.md (head + the S608-S610 Puncher's Chance sections), ops/research/CRITIC_ACCESS.md, docs/CLINCH1_MAP.md,
docs/clinch1/map.png, docs/clinch1/tables_r2.md, docs/clinch1b/tables.md. Engine checks only: v12/view.mjs (the clinchBand
line), clinch1/cl.mjs (bandHide), clinch1/sim_cl.mjs (what LOOKAHEAD_CLBLIND is blind to), content_r2a / r2b headers.
I did not open any earlier result, brief or critic file. No fun score: nothing here has been played by a person.

## Verdict
Neither variant reaches DEPTH 7. Hiding the band changed nothing measurable (premium 1.3 -> 1.0 -> 0.1 -> 0.1, all inside
+-3.5 of zero). The grip machine is a good-looking diagram over a thin decision: the grip is public, its own threats are
rarely played, the trap never fires, and the one number that should move (the read inside the clinch) is not the number the
instrument takes. The cards-only clinch is plainer but is the better game on today's evidence: 7/9 gates, all four fighters
47.7-52.0, no fighter beats all three, and the highest whole-game Read premium of any arm (16.9) - it fails on clinch share
(9.6%) and has dead cards.

## Reasons, with the numbers

### GRIPS - DEPTH 4.5
- The thinking premium never leaves noise: cl_ON 0.3, cl_ON2 1.2 (51.2%), step 1 1.0, 2a 0.1, 2b 0.1. Bar 5.
- The instrument measures the wrong thing for this change. LOOKAHEAD_CLBLIND (sim_cl.mjs) is blind to the GRIP and the CUT; it
  is NOT blind to the band. Both bots face the same hidden band, so the arm tests "is seeing the grip worth anything", not "did
  hiding the band make the Read worth more". The number the change targets - LOOKAHEAD v LOOKAHEAD_NOREAD on clinch turns, or
  the right-answer rate in the clinch with and without a Read - is not in tables.md for steps 1 / 2a / 2b. So step 1 is not
  proven useless; it is unmeasured. That said, the watch numbers do not hint at a hidden effect either: grips broken by an
  answer 0.115 -> 0.111 a bout.
- Seeing the grip is worth ~0 because the grip does little: grip cards did 0 damage in cl_ON2 (Plum, Collar Tie, Underhook,
  Snap-Down, Go Behind, Trip all 0); a grip's own deep threats are rare (Snap-Down 3.2% of bouts, Go Behind 1.4%, Trip 3.4%);
  grips won 0.31-0.38 a bout, i.e. most bouts never see one.
- The trap is dead in every arm: traps set 0.10 / fired 0.000 (control, step 1), 0.003-0.004 in 2a / 2b. The Frame Fake twin
  was played 0.028 a bout and paid 0.007. A decision nobody ever loses is not a decision.
- Two threats from the same grip with two answers (2a) is a coin flip unless something tilts it; nothing in the design tilts it
  (no tell, no breath / position pressure that favours one), so a Read is the only tool and the band hide does not change the
  Read's value when the bot already guesses 50/50. 2a raised volume (clinch share 14.1%, grips broken 0.141) not depth.
- Distinct fighters: yes, this part works - own clinch cards played 41-63% per fighter, and each grip has a style (plum knee,
  underhook trip, snap / go behind, collar tie elbow). This is what keeps the score off 3.
- Useless options: Spinning Elbow (in no deck), Go Behind (1.4%), Elbow on the Break / Frame Fake (never fires), Tight Guard
  (7.1%, no damage prevented that shows), Basic Cover now greyed against all clinch threats (correct, but it is a dead button).
- Missing options: a way to EARN information in the clinch (a tell from the grip fight); a cost for answering wrong beyond the
  hit itself; a clinch counter that scores (the only scoring from a grip is once a round).

### GRIPS - BALANCE 4.5
cl_ON2 passes 6/10 release gates and 4/7 READCARD1: Boxer beats all three (FAIL), Kickboxer v BJJ 63.2 (FAIL > 60), strikers
54.5 (FAIL 47-53), finishes 60.1 (FAIL), first activator 53.6 (FAIL), oracle v NOREAD 64.3 (FAIL). Passes: fixed plans
<= 38, Read premium 12.3, L v GREEDY 81.6, fighters 47.4-53.8, TKO-CUT 2.2 in band. Swings: 2 of 15 cards move their owner
2-5 points solo, Collar Tie for the Boxer -9.2, Frame and Circle +7.5; leave-one-out 1/15 in band, 3 above 6. Steps 1 / 2a /
2b were never put through the full gate instrument, so their balance is cl_ON2's until shown otherwise.

### CARDS ONLY - DEPTH 5.5
- Whole-game Read premium 16.9 (LOOKAHEAD v NOREAD), against 12.3 on cl_ON2 and 10.9 on cl_OFF. Answer-specific clinch strikes
  (knees only by Cross-Face Frame, elbows only by Tight Guard, Basic Cover useless) make the ATTACK read pay. This is the real
  depth gain of the whole clinch work - and it came from the answers, not the grips. Caveat: 800 pairs read +-3.5, so 16.9 v
  12.3 is suggestive, 16.9 v 10.9 is likely real.
- The clinch is too small a place: 9.6% of turns (bar 10-25 FAIL), 0.68 clinches a bout, BJJ pairings 2.4-7.1%.
- Cut awareness worth nothing (CLBLIND -0.3): the cut line is real (TKO-CUT 2.4%, 12.2% of bouts cut) but does not change a plan.
- Dead or near-dead: Spinning Elbow 0%, Elbow on the Break traps fired 0.00, Hips Back 9.2% played with few clinch takedowns
  left to stop, Knee to the Head knockdowns 0.001 a bout.
- Fighter identity is thinner than with grips but present (own clinch cards 19.6-45.5%).

### CARDS ONLY - BALANCE 6.5
7/9 release gates, 5/7 READCARD1: fighters 51.9 / 48.5 / 47.7 / 52.0, nobody beats all three, strikers v grapplers 50.4, first
activator 52.9, oracle 66.1, L v GREEDY 83.0, draws 0. Fails: finishes 61.3 (one point over), BJJ v Wrestler 63.3 (already 58.2
on cl_OFF - the clinch makes an old gap worse). Fixed plans best 40.0 - but only the CLINCH1 picks were re-run, not a grid
search, so it is an upper reading of known plans, not a proof. Abusers fail well (clinch every turn 8%, break at once 0%).

## To reach 10/10 - GRIPS (most important first)
1. Measure the change it was made for: LOOKAHEAD v LOOKAHEAD_NOREAD on clinch turns only, plus the clinch right-answer rate with
   and without a Read, for control / step 1 / 2a / 2b. Keep CLBLIND as a second instrument for grip sight.
2. Give every grip THREE live threats with three different answers (a knee/strike, a takedown, a re-grip that advances the
   grip ladder), and make a wrong answer cost twice: the hit lands AND his next clinch card gets +1. A three-way read with a
   carried cost is a decision; a two-way read without a tell is a coin.
3. Add an earned tell: a half-stop (a Pummel or Frame that is not FULL) or a grip held into your own turn reveals ONE of his
   three threats as "not this turn" (FEEL). Clinch 5 fighters feel one more. This makes the Clinch stat information, the
   fighters distinct, and the grip worth seeing (the CLBLIND premium should then move).
4. Make the grip score while held: one control point a turn the held man fails to answer, capped at 2 a round (judges and a
   signature meter tick), so a grip is worth taking even when no deep threat follows.
5. Cut or rebuild the trap: Elbow on the Break fired 0.000 in every arm. Either drop it, or make it a face-down commit that
   costs the holder a strip place, so both exits carry a real risk (2b's twin was played 0.028 a bout - too rare to keep).
6. Cut Go Behind and Snap-Down as separate cards (1-3% of bouts) into one "front headlock" line that is a grip's third threat.
7. Fix the balance fails: the Boxer's Collar Tie (solo swing -9.2) and Short Elbow; Kickboxer v BJJ 63.2 (give BJJ a pull-guard
   answer from HEAD that is its own read); strikers 54.5 -> trim Body Knee (710 damage, the most of any new card); finishes
   60.1 -> 55-58.
8. Close the critic-D code gaps (any specialist FULL breaks a grip; Short Knee is a BODY_KICK; Bodylock met by Basic Cover;
   the bot discounting a last-round grade-3 cut).
9. Then run the full instrument on the result (gates, grid search, swings) - steps 2a / 2b never had it.

## To reach 10/10 - CARDS ONLY (most important first)
1. Raise the clinch share from 9.6% to 15-20%: a cheaper Tie Up (0 breath at CLOSE when he whiffed), the referee at 4 quiet turns,
   and one clinch reason for BJJ (a collar-tie-free pull guard from the tie), whose pairings sit at 2-7%.
2. Prove the 16.9 Read premium is the clinch's: report the premium on clinch turns v standing turns, 2,400 pairs, same seeds.
3. Remove dead cards: Spinning Elbow (0%), Elbow on the Break (0 fired), Hips Back unless a clinch takedown is left for it;
   refill the slots with one clinch card per fighter that has its OWN answer, so the read stays four-way.
4. Give the cut a decision: a cut of 2+ offers the cut man a corner choice (Vaseline: close one grade, lose a Read next round),
   so the CLBLIND premium reads above 0.
5. Make Knee to the Head conditional (fence, or he is out of breath) so it is a setup with a tell, not a random big card.
6. Fix the two balance fails: finishes 61.3 -> <= 58 (Ground Elbow did 503, trim it); BJJ v Wrestler 63.3 -> <= 58.
7. Run the full fixed-plan grid search and the solo / leave-one-out swings on cards-only before any verdict to the owner.
8. Show it on the strip: in the clinch the ? says ATTACK; the answer picker names which answer stops which family (knee / elbow /
   push), with the odds, and greys Basic Cover with the reason.

## The drawing
docs/clinch1b/critic_a_10.html -> docs/clinch1b/critic_a_10.png (1920x1080, rendered with tools/render_mockup.py and checked):
the ? strip saying ATTACK only, the grip public on the stage, the three live threats of HIS HEAD CONTROL with their answers and
odds, the cost of a wrong answer, the earned FEEL line, and the answer hand (Cross-Face Frame, Hips Back, Pummel, the two exits,
Basic Cover greyed with its reason, TAKE IT).
