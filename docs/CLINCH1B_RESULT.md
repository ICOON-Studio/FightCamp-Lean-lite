# CLINCH1B - a read inside the clinch: the result (S614, 11 Dec 2026)

**For the owner, in one line: hiding STRIKE / GRAPPLE inside the clinch did not make the grips worth reading (the premium stayed at 0-1 of the 5 needed, three ways tried), so my advice is to cut the grips and keep the clinch as cards only - knees, elbows and cuts, which balances better (7 of 9 gates against 6 of 10).**

## Verdict: CUT THE GRIPS
The brief's rule: if the thinking premium is still under 5 after steps 1-2, stop - the grip layer does not carry a read - and measure the
clinch of cards only, so the "keep knees, elbows, cuts" answer has numbers. That is where this landed:
- step 1, the ? says ATTACK only inside the clinch: premium **1.0** (the same 800 seeds with the band shown: 1.3);
- step 2a, + two threats from every grip in the same band with different answers: **0.1**;
- step 2b, + the Elbow on the Break face down with a Frame Fake twin: **0.1**.
All three sit inside the noise of zero (one 800-bout arm reads +-3.5). Steps 3-4 (balance rounds, the full grid on a survivor) were not
run: there is no survivor. No third design round of the grip layer (the brief forbids it).

Why the read does not appear: the blind bot's belief keeps every grip threat whether or not the grip is held (bots.mjs belief, placeOK
noGrip), and Body Knee and Knee to the Head share one answer, so its answer is nearly the one the seeing bot picks (code; critic B
point 3); grips are won 0.31-0.38 times a bout, so even a perfect read has little to work on (measured); and the band itself was
worth 2.8 points to see (measured, 1b below), so hiding it had little to give the reader.
Hiding the band did not turn the answers into guesses either: grips broken by an answer stayed at 0.11-0.14 a bout (bar: not under 0.065).

The two critics agree that neither variant reaches the depth bar (DEPTH: GRIPS 4.5 and 4.5, CARDS ONLY 5.5 and 4). Both say the instrument cannot
show a read premium on 12% of turns. The two runs they asked for back the STOP: the Read premium does not rise with the band hidden
(10.6-10.8 against 12.3 with it shown), and a bot that still sees the band beats one that does not by only 2.8 (noise ±3.5). So
"keep knees, elbows, cuts" (cards only) is the option with the better numbers, 7 of 9 release gates, but it is not a 7 on depth either.
Before any further round it needs the critics' first three points: an instrument that measures reads on clinch turns, a price on a
wrong answer, and split answers.

## Step 1 - the change (behind `rules.clinchBand`, off by default)
- proto/mmaduel/engine/v12/view.mjs (one guarded place in publicStrip): while the pair is in the clinch, or the turn began there, a
  covered ATTACK slot shows no band - the ? says ATTACK and nothing else. A slot that was Read still shows its card.
- proto/mmaduel/engine/clinch1/cl.mjs turnStart: records whether the turn began in the clinch (`st.cl.bandHide`), so a break in the
  middle of a turn does not bring the band back for the rest of it.
- The bots read the strip only through publicStrip, so they see exactly what the view shows; check_clinch1b B3 proves it (in the
  clinch the belief holds STRIKE and GRAPPLE candidates; the same slots with the band shown hold one band only).

## The premium, before and after (LOOKAHEAD v LOOKAHEAD_CLBLIND, 800 bouts, the same seeds every arm, bar >= 5)
| arm | premium |
|---|---:|
| CLINCH1 final as merged (band shown) | 1.3 (CLINCH1's own run: 1.2) |
| step 1: band hidden | **1.0** (first rule and final rule alike) |
| step 2a: + two same-band threats a grip (Plum Elbow, Body Lock Lift + Whizzer, Standing Guillotine + Posture Up) | **0.1** |
| step 2b: + the Elbow on the Break face down, Frame Fake twin | **0.1** |
| cards only (no grips; the blind bot is blind to the cut only) | -0.3 |

### 1b. The two runs the critics asked for (800 bouts, same seeds)
| pair | premium |
|---|---:|
| the Read premium (LOOKAHEAD v NOREAD), band shown | 12.3 |
| the Read premium, band hidden (first / final rule) | 10.8 / 10.6 |
| a bot that still sees the band in the clinch v the same bot that does not | 2.8 |

## The release gates side by side
cl_OFF = TEST 2.1 without the clinch; cl_ON2 = CLINCH1's final grip design (docs/clinch1/tables_r2.md); cl_CO = the clinch of cards only, band hidden (this task).

| gate | cl_OFF | cl_ON2 (grips) | cl_CO (cards only) |
|---|---|---|---|
| Round 3 reached 60-80% | PASS 63.6 | PASS 64.6 | PASS 63.4 |
| KO+TKO+SUB 45-60% | FAIL 60.2 | FAIL 60.1 | FAIL 61.3 |
| Decision 38-52% | PASS 39.8 | PASS 39.8 | PASS 38.7 |
| Draws <= 2% | PASS 0.0 | PASS 0.1 | PASS 0.0 |
| First-activator decisive share <= 53% | PASS 51.9 | FAIL 53.6 | PASS 52.9 |
| Striker-first v grappler-first 47-53% | PASS 48.4 | FAIL 54.5 | PASS 50.4 |
| No pairing side > 60% | PASS BJJ v Wrestler 58.2 | FAIL Kickboxer v BJJ 63.2 | FAIL BJJ v Wrestler 63.3 |
| Fixed plan <= 60% | n/a | PASS 38 (search) | PASS 40 (CLINCH1's picked plans + abusers, 50 a deck) |
| Read premium >= 5 | PASS 10.9 | PASS 12.3 | PASS 16.9 |
| LOOKAHEAD v GREEDY >= 65% | PASS 79.2 | PASS 81.6 | PASS 83.0 |
| Each fighter 45-55% | PASS | PASS (Boxer 53.8) | PASS 51.9 / 48.5 / 47.7 / 52.0 |
| No fighter beats all three | PASS | FAIL Boxer | PASS none |
| oracle v NOREAD >= 65 | PASS 67.3 | FAIL 64.3 | PASS 66.1 |
| release gates passed | 8/9 | 6/10 | 7/9 (+ the plan gate) |

Read: cards only fixes the three fails the grips brought (strikers 54.5 -> 50.4, the Boxer beating all three, the first activator)
and keeps the Read premium (16.9, under the 20 cap). It keeps TEST 2.1's own finish miss (61.3; TEST 2.1 60.2) and has one pairing
over 60: BJJ v Wrestler 63.3 (TEST 2.1 58.2, so the cards tip that pairing 5 points; the Wrestler's Body Knee / Ground Elbow
against BJJ's Elbow from Guard is the place to look).

## The clinch's own bars (cards only, 4,800 bouts; grips for comparison)
| bar | grips (cl_ON2) | cards only (cl_CO) |
|---|---:|---:|
| turns in the clinch (10-25) | 12.4 PASS | 9.6 FAIL (just under) |
| own clinch cards played (>= 15 each) | 41-63 PASS | Boxer 45.5, Kickboxer 36.4, Wrestler 30.6, BJJ 19.6 PASS |
| TKO - CUT (2-6) | 2.2 PASS | 2.4 PASS |
| bouts with a cut / grade 3 | 11.8 / 2.4 | 12.2 / 2.8 |
| Knee to the Head played | 6.0% of bouts | 15.4% of bouts (no grip needed) |
| traps set / fired a bout | 0.18 / 0.00 | 0.11 / 0.00 |
Full tables: docs/clinch1b/tables.md.

## The grid search
Not run on a survivor (none). On cards only, the plans that topped CLINCH1's 131-plan search plus the four clinch abusers, re-run 50 a
deck: best 40.0% (HEAD/GUARD/rec4/READ, Boxer); clinch every turn 8%, knee 10%, elbow for the cut 34%, break at once 0%.

## The critics (each opened CRITIC_PACK + CRITIC_ACCESS, the map, the numbers; B read the code; neither saw an earlier score or our proposal)
| critic | GRIPS (band hidden) DEPTH / BALANCE | CARDS ONLY DEPTH / BALANCE | report | 10/10 drawing |
|---|---:|---:|---|---|
| A (design read) | 4.5 / 4.5 | 5.5 / 6.5 | ops/research/CLINCH1B_CRITIC_A.md | docs/clinch1b/critic_a_10.png |
| B (code-checked, commit 0d4df836e) | 4.5 / 4 | 4 / 6 | ops/research/CLINCH1B_CRITIC_B.md | docs/clinch1b/critic_b_10.png |

Both variants are under the DEPTH bar of 7 for both critics. Cards only is the better-balanced (6.5 / 6 against 4.5 / 4).

Critic B's code findings and what was done:
- The band could show at a turn's start and vanish after a mid-turn Tie Up: FIXED - the rule is now fixed at the turn start
  (view.mjs reads only st.cl.bandHide); step 1 re-run on it: premium 1.0, the same.
- Check B3 passed on a single mixed belief: FIXED - now at least half of the clinch beliefs (117 of 140).
- The premium instrument cannot see the band (both bots lose it): MEASURED - a bot that still sees the band v one that does not:
  +2.8 (noise +-3.5); the Read premium with the band hidden 10.6-10.8 v 12.3 shown. The band was worth little to hide.
- Stale comment (cl.mjs, "per clinch"): fixed. The step-2a note "Smother answers the Plum Elbow": wrong (Smother only works standing):
  fixed in content_r2a.json.
- NOT changed (recorded for whoever builds on it; each would move every table): the bots plan their attacks against a simple
  defender (tellDefender) that never weighs disguise; the bot values discount a grade-3 cut in the last round though the doctor is live
  there (cl.mjs value, late 0.4); step 2b deals the face-down card at even odds, not at the real mix; all clinch answers are free
  basics and TEST 2.1 allows two answers a turn, so a wrong guess costs little.

Their to-10 lists, merged, most important first:
1. Fix the instrument before any further round: right-answer rate on clinch slots, the Read premium on clinch turns only, a
   seeing-v-blind band arm, and the reading defender inside the attacker's own planning (A, B - first on both lists, both variants).
2. Price the guess: one clinch answer a turn, costing breath; a wrong answer costs twice (the hit lands and his next clinch card +1) - A, B.
3. Split the shared answers: every clinch threat pair with different answers and different sizes (one big, one safe); today Body Knee
   and Knee to the Head share Cross-Face Frame - A, B (both variants).
4. Cut the Elbow on the Break, or rebuild it as a face-down commit that costs a strip place - A, B (both variants).
5. Clinch share up to 12-20% with a clinch reason for BJJ (cheaper Tie Up, the referee at 4 quiet turns) - A, B (cards only).
6. Balance: BJJ v Wrestler and finishes under 58-60 (trim Ground Elbow 503 / Body Knee 710 damage); for grips the Boxer, Kickboxer v
   BJJ and strikers 47-53 - A, B.
7. A decision on the cut: a corner choice at grade 2+ (close one grade, lose a Read next round) - A.
8. Grips only: an earned tell ("FEEL"), a grip that scores while held, both men gripping at once, a hidden posture card - A, B.
9. Knee to the Head needs a setup (the fence or his breath) - A (cards only).
10. The full grid search and the card swings before any verdict - A, B.
11. On screen: the answer picker names what stops knees, elbows and pushes, with the odds; the grip's threats shown on the strip - A, B.

## Checks
RESULT: check_clinch1b -> 6/6 passed (B1 key off: 16/16 TEST 2.1 and 16/16 clinch bout logs + every public strip byte-identical to
the merge base; B2 0 of 140 covered slots in a turn begun in the clinch show a band, 709/709 outside still do; B3 the bots' belief follows the view, 117/140 mixed). Red on
origin/main: 4/6 (B2 171/171 slots showed a band, B3 0 mixed beliefs).
RESULT: check_clinch1 -> 38/38 passed
RESULT: check_kd20 -> 19/19 passed
RESULT: check_web -> MMAWEB CHECK 15174/15174
RESULT: premium step 1 -> 1.0 FAIL (bar 5); control 1.3; final rule 1.0
RESULT: Read premium -> band hidden 10.6 (control 12.3); band sight in the clinch worth 2.8
RESULT: premium step 2a -> 0.1 FAIL
RESULT: premium step 2b -> 0.1 FAIL
RESULT: cards only -> release gates 7/9, clinch share 9.6, TKO - CUT 2.4, premium v blind -0.3, Read premium 16.9, best fixed plan 40.0

## What was built (all off by default; key off = byte-identical)
- `rules.clinchBand` (view.mjs, cl.mjs turnStart) - step 1; fixed at the turn start after critic B.
- run_cl.mjs bot LOOKAHEAD_BANDSEE (the control arm that still sees the band; clinchBand off for that bot only).
- clinch1/content_r2a.json: Plum Elbow (Kickboxer, from the plum, answered by Tight Guard, not Cross-Face Frame), Body Lock
  Lift (Wrestler, from the underhook, answered only by the new basic Whizzer, not Hips Back), Standing Guillotine (BJJ, from the head:
  pulls guard with the choke on, answered by the new basic Posture Up), cl.mjs ctlOK starts the choke. A trial swap of a BJJ Pull Guard
  hit the stop line (Boxer v BJJ 74%); the Guillotine took an Armbar slot instead (68% at n=50, inside the noise).
- clinch1/content_r2b.json + key `trapHidden`: Frame Fake (the Elbow's twin; if he stays, the faker's next clinch work is set up),
  the face-down setup dealt at even odds inside the bots' samples (sim_cl.mjs), its value in CL.value; resolve.mjs passes the card to
  armTrap (one guarded line).
- clinch1/content_cardsonly.json: the STOP arm.
- run_cl.mjs `--rules` (rule keys over the arm), stats_cl events FAKE / FAKE_PAYS / GUILLOTINE, lane scripts lane_b0/b1/b2a/b2b/bco/bcoa/bcob/br0/br1/bf/bsee.

## Not done / limits
- Steps 3-4 (rein in the Boxer, revive the grapplers' chain, the full grid) - not reached: the brief stops at the premium.
- The cards-only run is one run (pairs + premiums + the picked plans); its fixed-plan number is the known best plans, not a new search.
- No page, game screen or 3D. The map did not change, so no new map picture.
- PC: every batch waited for the watchdog and RAM under 80% (RAM sat at 80-95% for about 70 minutes while a game ran; the lanes
  waited); at most two node lanes. Rows (E:/FightCamp/wt_tmp/CLINCH1B) deleted once tabled.

CLINCH1B DONE
