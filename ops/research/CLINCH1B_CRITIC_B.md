GRIPS: DEPTH 4.5/10, BALANCE 4/10 | CARDS ONLY: DEPTH 4/10, BALANCE 6/10

# CLINCH1B - critic B (code-checked), 11 Dec 2026

## What I read
- Commit: `0d4df836e` (branch clinch1b, "CLINCH1B WIP: rules.clinchBand ..."); docs/clinch1b/tables.md is untracked in the worktree (read as it stands).
- ops/research/CRITIC_PACK.md (sections 1-4 and the S608-S610 Puncher's Chance sections), ops/research/CRITIC_ACCESS.md,
  docs/CLINCH1_MAP.md, docs/clinch1/map.png, docs/clinch1/tables_r2.md, docs/clinch1b/tables.md.
- Code: proto/mmaduel/engine/clinch1/cl.mjs, sim_cl.mjs, load_cl.mjs, stats_cl.mjs; v12/view.mjs; v12/bots.mjs (belief,
  makeDefender, makeLookahead, tellDefender); v12/resolve.mjs (CL. lines); v12/odds.mjs (placeOK, reactionFits); v12/turn.mjs
  (CL. hooks); content_clinch1.json, clinch1/content_r2a.json, content_r2b.json, content_cardsonly.json; check_clinch1b.mjs.
- One read-only node peek at the loaded TEST 2.1 + clinch1 rules (no bouts): tellBand 'kind', tellHide true, answersPerTurn 2,
  answer2Read 1, readStakes 3, narrow true; Basic Cover answers TAKEDOWN / NECK_SUB / CLINCH_ENTRY among others.
- Not opened: any earlier result, critic report or critic drawing.

## Code findings (where the map / tables and the code differ, or the code changes what the numbers mean)
1. **The attacker never models the band, so hiding it cannot change his play.** LOOKAHEAD's commit scores every plan in
   simulations whose defender is `tellDefender()` (bots.mjs:202, used at :211 and :218). That defender (bots.mjs:229-243)
   answers by timing class only; with TEST 2.1's tellHide the timing is null, so it always takes the first BLOCK / EVADE /
   PARRY in its options (:239) - in the clinch that is Cross-Face Frame or Tight Guard, never Pummel or Hips Back. So in his
   own planning a grip or a clinch takedown is never answered, and he puts no value on keeping you guessing. "Two threats from
   every grip" (steps 2a and 2b) is a mixing design, and the bot that has to mix cannot see what mixing is worth.
2. **LOOKAHEAD v LOOKAHEAD_CLBLIND does not measure the band.** The band is in the public view (view.mjs:20-22), and both
   arms read the same view. CLBLIND differs only in (a) simulations with no grip and no cut (sim_cl.mjs:13, value dropped at
   :22), (b) a belief that ignores requires_grip (bots.mjs:95 via odds.mjs:20/27), (c) no cut harm (bots.mjs:30). Hiding the
   band takes the same information away from both sides, so this premium can only price "seeing the public grip and cut", not
   reading a hidden card. A 0-1 point result on all three steps was close to guaranteed whatever the content.
3. **The blind arm's mistakes are mostly free.** Body Knee and Knee to the Head share one answer (both attack_family
   CLINCH_KNEE, answered by Cross-Face Frame, content_clinch1.json). A bot that ignores the grip and fears a Knee to the Head
   it cannot get still picks the frame that stops the Body Knee it does get. The aware arm gains little from seeing the grip.
4. **Every clinch answer is a free basic, and TEST 2.1 gives two answers a turn.** Cross-Face Frame, Tight Guard, Pummel and
   Hips Back are basics for everyone (content_clinch1.json `basics`); answersPerTurn 2 and answer2Read 1 (loaded rules). With
   the band hidden the defender covers the two likeliest families at no card cost, so a wrong guess is cheap and so is a right
   one. There is no price on guessing, so a read cannot be worth much.
5. **The band appears and then disappears mid-turn.** view.mjs:20 hides on `st.clinch || st.cl.bandHide`; bandHide is set
   only at the turn start (cl.mjs:151). A turn that starts standing shows STRIKE / GRAPPLE on all its slots. Then a Tie Up in
   slot 1 enters the clinch, and slots 2-3 lose their band. A person has already seen it. The bots recompute from the live view,
   so they forget it and a human does not. The rule should be fixed at the turn start, both ways.
6. **The trap is still dead.** Traps fired 0.000 a bout on the control and step 1, 0.003-0.004 on steps 2a and 2b. Frame Fakes
   paid 0.007. In 2b the hidden setup is dealt 50/50 in the samples (sim_cl.mjs:15), but break_elbow is a kit card and
   frame_fake is a basic (content_r2b.json), so the real mix is not 50/50 and the bots avoid Push Off either way. Elbow on the
   Break is played in 13.6% of bouts and does 33 damage in total (tables_r2).
7. content_r2a.json `step2a` says Plum Elbow is answered by "Tight Guard / Smother". Smother is STANDING only
   (content_clinch1.json smother source_positions ["STANDING"]), so in the clinch only Tight Guard answers it.
8. In 2a, the BJJ man's two head threats, Snap-Down (kind CLINCH) and the Standing Guillotine (kind PULL_GUARD), would get
   DIFFERENT band words under GROUNDLADDER's tellGround (view.mjs:12-13 groundWord: GRAPPLE v TAKEDOWN). The "same band" claim
   holds only while tellGround is off.
9. Stale comment: cl.mjs:109 says a grip is counted "once per kind per man per clinch"; scoreGrip (cl.mjs:119) counts it per ROUND, as the map says.
10. cl.mjs:194 still discounts a grade-3 cut by 0.4 in the last round, although doctorLive stops the bout at once there (cl.mjs:92-96).
    Map 7c records this, and it is still true on this commit.
11. check_clinch1b B3 (check_clinch1b.mjs:81) passes on `bothKinds > 0`: one mixed belief in hundreds of slots is enough.
    It shows the view and the belief agree, not that the belief is broad.
12. These map claims match the code: the grip machine, the setup (cl.mjs:152), hit and control modifiers, the cut ladder (one
    grade an activation, cl.mjs:85-97), the referee (cl.mjs:165-168), the doctor and the both-at-3 rule (cl.mjs:171-185), and
    gripOpts barring Cover and the Guard against grip threats (cl.mjs:139-143, resolve.mjs:317).

## Is the instrument fair?
No. As built, LOOKAHEAD v LOOKAHEAD_CLBLIND cannot show a read premium for the band:
- both arms get the same band information (finding 2);
- the attacker's planner cannot see disguise (finding 1);
- the clinch is about 12% of turns, and grips are won about 0.31 times a bout. Even a large clinch-only edge is spread across a
  whole bout's win rate, and one 800-bout arm reads about +-3.5 points. The 5-point bar was effectively out of reach.
What would show it:
1. **Band-sighted v band-blind** (an asymmetric arm): the same LOOKAHEAD, one side sees STRIKE / GRAPPLE in the clinch and the
   other does not. This prices the band directly; if it reads ~0, the band was never information worth hiding.
2. **Clinch-seeded mini-bouts**: start the state in the clinch (OPEN TIE, or HEAD / UNDER held by either man), play a 3-turn
   window, and score net damage + control + cut grade + breath. Compare defenders: belief (LOOKAHEAD), the best FIXED answer
   (searched per matchup), and the ORACLE. Read premium = belief - fixed; ceiling = oracle - fixed; the share between them is
   the thinking. Thousands of windows cost less than a full bout and are not diluted.
3. **Right-answer rate per clinch ATTACK slot** (a fitting FULL / PARTIAL answer) for the same three defenders.
4. **The attacker's simulated defender = makeDefender({reads:false})** (the belief defender) instead of tellDefender, or at
   least a band-aware one, so the planner can value two threats from one grip. Then measure his mix (entropy of the threat he
   picks from each grip) against a planner that always takes the best-EV threat.

## Verdict
**GRIPS - DEPTH 4.5, BALANCE 4.** On paper this is the richest clinch the game has had: a grip state you fight for, the
setup for keeping a grip through his turn, the fence, a priced exit, and the cut as a third way to win. In play most of it
does not happen:
- Front headlock 0.02 a bout; Go Behind in 1.4% of bouts, Snap-Down 3.2%, Trip 3.4%.
- The trap never fires.
- Grip cards do no damage, so the clinch's results come from Body Knee, Ground Elbow and Short Elbow.
- Hiding the band, adding same-band twins and hiding the trap (steps 1 / 2a / 2b) changed nothing measurable. This is partly
  the instrument's fault (above), but also the content's: free basic answers, two a turn, and shared answers mean a guess costs
  nothing.
- Fighters are distinct in WHERE they clinch (4.4% to 25.9% of turns by pairing), not in HOW. Several cards hurt their owner:
  Collar Tie -9.2 solo for the Boxer; Trip and Underhook -6.7 inside the set for the Wrestler.

Balance on cl_ON2: 6/10 release gates; the Boxer beats all three; Kickboxer v BJJ 63.2; strikers 54.5; finishes 60.1;
oracle v NOREAD 64.3. The best fixed plan, 38, is the one clean pass.

**CARDS ONLY - DEPTH 4, BALANCE 6.** Taking the grips out cost almost no measured play and gave the best numbers of any clinch arm:
- release gates 7/9, each fighter 47.7-52.0, nobody beats all three, strikers 50.4;
- the overall Read premium is 16.9, the best of all arms, which suggests the grips were diluting Reads elsewhere.
But as a mechanic it is a thin place: three or four strike cards and one break choice. Knee to the Head and Body Knee share one
answer, so the clinch's only real read is knee v elbow. It fails three bars: clinch share 9.6% (bar 10-25); BJJ v Wrestler
63.3; finishes 61.3. The BJJ man barely uses it (19.6% of his bouts, 2.4-4.2% of turns). The fixed-plan check re-ran 12 known
plans, not a new search. The cut and the doctor are the one part that clearly adds something: TKO - CUT 2.4%, inside its bar.

Missing options: a way for the held man to fight back with a grip of his own (both men hand-fighting); a hidden posture so
the attacker has something to read too; the guillotine from the front headlock; a clinch answer with a price.
Useless today: Elbow on the Break (fires ~0), Go Behind (1.4%), Snap-Down (3.2%), Spinning Elbow (in no deck), Frame Fake
(0.007 pays a bout).

## To reach 10/10 - GRIPS (most important first)
1. Fix the instrument before any content round: add the four measurements above (band-sighted v blind, clinch-seeded windows
   with fixed / belief / oracle defenders, the right-answer rate, the belief defender inside the attacker's simulations).
   Gate on "belief - fixed >= 30% of oracle - fixed" in the clinch windows, not on whole-bout win %.
2. Put a price on guessing: in the clinch, one answer a turn (answersPerTurn 1 while in the clinch), and each specialist
   answer costs 1 breath. A wrong guess then costs the breath and the hit; a Read is the way to avoid it.
3. Give every grip two threats with DIFFERENT answers AND different sizes: one big (Knee to the Head 4 dmg + crit, Standing
   Guillotine, Trip to the back) and one safe (Plum Dump -2 breath, Body Lock Lift, Snap-Down). The defender must then choose
   which one to risk, and a planner using the belief defender has to mix.
4. Two-sided hand-fighting: each man can hold a grip at once (HIS head control, YOUR underhook), and your grip's threats
   compete with his. Today only one man holds a grip and the other can only answer, which turns the clinch into one-way defence.
5. A hidden posture: at the end of each turn in the clinch the held man sets one posture face down (Hips Back / Frame / Head
   Inside / Pummel). It stops one family on his next turn for free, and a Read reveals it. The attacker now reads too.
6. Make the deep branches reachable: Snap-Down for the Wrestler as well; the front headlock lasts 3 turns, not 2; add the
   guillotine from the front headlock (map 8). Bar: front headlock >= 0.1 a bout, Go Behind >= 5% of bouts.
7. Rework the trap or cut it: the Elbow on the Break hides among the setter's ordinary NO_ATTACK setups (no separate face
   card dealt 50/50). A held man loses 1 breath a turn under a grip, so leaving is needed and the exit choice has a price.
   Bar: the trap fires in >= 3% of bouts.
8. Balance: remove the Boxer's beats-all-three (Collar Tie -9.2 solo: the Boxer's clinch should be dirty boxing - an inside
   uppercut answered by Tight Guard v a frame-and-hook answered by High Guard); Kickboxer v BJJ under 60; strikers 47-53;
   finishes back under 60, e.g. growHit 100 -> 60 so a cut needs two clean head hits to reach 3. Then run the full grid search.
9. Show the grip's threat pair on the ? strip ("from his plum: KNEE or DUMP"), with his history from that grip. The read
   should be a visible 50/50 a person can reason about, not a guess among every clinch card.
10. The band rule is fixed at the turn start in both directions (finding 5), and check B3 asserts a broad belief in most
    clinch slots, not one.

## To reach 10/10 - CARDS ONLY (most important first)
1. The same instrument fix (clinch-seeded windows, fixed / belief / oracle, band-sighted v blind); without it no score above 5 can be shown.
2. Split the shared answer: Knee to the Head -> Cross-Face Frame, Body Knee -> Body Shell / Elbow Down. Every fighter then
   carries two clinch strikes with two different answers (Boxer: Short Elbow v inside uppercut; Kickboxer: head knee v body
   knee; Wrestler: body knee v shoulder strike; BJJ: Short Elbow v a pull-guard threat).
3. One light state instead of grips: INSIDE POSITION, a single token won by a FULL Smother / Tie Up / clinch answer. The holder
   picks which of his two threats gets +1, and it is public. It is cheap to build and gives the clinch a "who is winning" line.
4. Lift the clinch share into 12-18%: the referee at 4 quiet turns instead of 3, Tie Up 0 breath, a Short Knee that counts
   as clinch work. Bar 10-25 (now 9.6). Give the BJJ man a reason to clinch (a standing guillotine or a pull-guard threat).
5. Balance: BJJ v Wrestler under 60 (63.3); finishes under 60 (61.3), e.g. growHit 100 -> 60, or the doctor only at the bell of
   round 2; run the full 131-plan grid search, not the 12 known plans.
6. The exit as a real choice: Push Off to MID must pay the Kickboxer (+1 on his next kick) and cost the Boxer. Then Push Off v
   Frame and Break differs by fighter, not just by 1 breath.
7. Cut the Elbow on the Break, or hide it among the ordinary setups (as Grips 7); today it is dead.
8. Price the answers (Grips 2): one clinch answer a turn, 1 breath each.

## The drawing
docs/clinch1b/critic_b_10.html -> docs/clinch1b/critic_b_10.png (1920x1080, rendered with tools/render_mockup.py, checked:
nothing cut). It shows:
- each man's grip (his head control with a turn count, your underhook);
- the ? strip saying only ATTACK in the clinch, with one slot read;
- the public threat pair of his grip ("Knee to the Head - big" v "Plum Dump - safe") with his history from that grip;
- your hidden posture;
- one priced answer a turn (Cross-Face Frame marked as fitting the read slot, Basic Cover grey with its reason);
- the exit cards with odds, and his face-down setup that a Read can show.
