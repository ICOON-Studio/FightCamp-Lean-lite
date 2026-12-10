DEPTH 5.5/10, BALANCE 4.5/10

# CLINCH1, critics round 2: critic C (the design read)

What I read: ops/research/CRITIC_PACK.md (the whole of it, with the S608-S610 Puncher's Chance sections), ops/research/CRITIC_ACCESS.md,
docs/CLINCH1_MAP.md, docs/clinch1/map.png, docs/clinch1/tables_r2.md. I also looked in the engine to see which band (STRIKE / GRAPPLE)
each clinch card shows under the ?. Nothing has been played, so there is no PLAY score here.

## The verdict in one paragraph
On paper this is a position with a game in it: a grip machine with four states, a timer on each grip, two threats from every grip,
an exit with a price, a fence bonus, a cut line that is a fourth way to win, and posture on the ground. The numbers say the game
inside it has not started yet. **Knowing the grip and the cuts is worth 1.2 points** (LOOKAHEAD v LOOKAHEAD_CLBLIND 51.2%, the bar is
5). A grip is won in only 0.37 bouts a bout, the front headlock 0.02 a bout, a trap fires 0.00 a bout, nobody gives up his back. The
most played clinch cards are Smother (37% of bouts) and Push Off (27%): in practice the clinch is still mostly "tie up, push off".
And the clinch moved the fight off balance: 5 of 9 release gates against 8 of 9 without it, the Boxer beats all three, Kickboxer v
BJJ 63.2%, strikers 54.5%. Depth 5.5 for a sound frame with dead branches and a read the ? band gives away; balance 4.5 for three gates
it broke itself.

## Why the read pays nothing (the most important finding)
The map says "which strike, from which grip, is the read". But under the ? his card already shows STRIKE or GRAPPLE, and in two of
the four grips the two threats sit on different sides of that line:
- Kickboxer from HEAD: Knee to the Head = STRIKE, Plum Dump = GRAPPLE (a takedown). The band tells you which. Cross-Face Frame or Hips Back is no guess.
- Wrestler from UNDERHOOK: Body Knee = STRIKE, Trip = GRAPPLE. Same.
- BJJ from HEAD: Snap-Down and Pull Guard are both GRAPPLE: a real read, but Snap-Down is 3.2% of bouts, so it rarely comes up.
- Boxer from HEAD: Short Elbow and punches are both STRIKE: a real read, but the punches are answered by the answers a man already
  holds, so the guess is cheap.
On top of that the grip is public. So the defender always knows where he is and, half the time, what is coming. That is the 1.2.
Two more reasons it is low: grips are rare (0.37 a bout, so the information is rarely live), and the cut threatens only at grade 2-3,
which 2.4% of bouts reach.

## Part by part

### Grips (Tie Up, Smother, Plum, Collar Tie, Underhook, Pummel)
- What they change: a grip held gives +1/+2 to clinch strikes and unlocks the grip's two threats; held into your own turn it gives
  the +1 setup; it scores 1 control a round once.
- USED: Collar Tie 41.2% of bouts (the Boxer's and the BJJ man's), Smother 37.1%, Tie Up 22.5%, Pummel 15.0%, Plum 14.2%, Underhook 11.4%.
- WEAK: Underhook is the Wrestler's only grip and only 11.4%; it leads to Trip at 3.4%. The Wrestler, the man the clinch should
  suit best, gets the least out of it (47.4% overall, down from 49.3).
- MISSING: a counter-grip for the man held (a Whizzer against the underhook, a double-collar fight for inside position). Today the
  held man's only grip answer is Pummel; he can break the grip but never turn it into his own threat except the Pummel's underhook.
- MISSING: grip DEPTH. A grip is either there or not; there is no "loose head control" that becomes "deep plum" if he waits. That
  is the trade-off that makes the defender decide when to fight the grip (early and cheap, or late and costly).
- Smother at 37% is the most used clinch card and does nothing but block 1 and tie him up. It is a fine door, but the open tie it
  makes is a room with two exits and no threats, so many clinches are Smother -> Push Off.

### Knees (Body Knee, Knee to the Head, Short Knee in the clinch)
- What they change: Body Knee takes breath (2 on the fence) and is the biggest damage dealer of the new cards (710); Knee to the
  Head is the KO threat from the head grip.
- USED: Body Knee 22.3% (good: it is the clinch's honest work). Knee to the Head 6.0%, 294 damage, knockdowns 0.001 a bout:
  the KO threat almost never threatens.
- The breath loop (knee -> he cannot break -> more knees) is capped well (knee costs, grip timer, referee).
- MISSING: the kick catch -> knee (catch his kick at MID, step in, knee: the Kickboxer's real clinch entry against a kicker);
  a knee on the break (see the break).

### Elbows (Short Elbow, Elbow on the Break, Ground Elbow, Elbow from Guard)
- What they change: the cut. Short Elbow 23.4% of bouts but 183 damage: the cut chance is the whole card.
- Tight Guard, the elbow answer, is played in 7.1% of bouts against elbows thrown in 23.4%+: men eat the elbow rather than
  hold the answer, because Tight Guard does nothing else. A one-job answer card loses its hand space.
- Elbow on the Break: 13.6% of bouts, 1.33 plays a bout, traps fired 0.00. It is a USELESS card in the evidence: the trap is
  public, so the man simply leaves by Frame and Break (or does not leave), and the card buys nothing but a tax of 1 breath that the
  trap-setter also pays nothing for. A known trap is a price, not a read.
- Spinning Elbow is out; backs given 0.00. Fine for now (it was 47% of the damage), but the "give your back" risk was the most
  interesting trade-off in the deck and nothing replaces it.

### The break (Push Off, Frame and Break, the referee)
- The two-exit table is good design (MID and the trap, or CLOSE and safe for 1 more breath). Breaks 0.31 a bout, failed 0.20,
  referee 0.12. Push Off 26.8% of bouts: because the trap never bites, the cheap exit is always right, so the choice is dead.
- MISSING: a trap on BOTH exits (Knee on the Break punishes the Frame-and-Break man staying at CLOSE), hidden, so the exit is a read.

### Cuts and the doctor
- TKO - CUT 2.2% (at the floor of its 2-6 bar), bouts with a cut 11.8%, grade 3 in 2.4%. The line works and is capped (one grade a
  turn, three turns minimum). The cost of grade 1 (head answers -1) and 2 (Reads cost 2) are good interconnections with the Read economy.
- MISSING: a choice about the cut. The corner cannot close it (round 7 found closing killed TKO - CUT), so the cut man has no
  decision: he cannot change his plan around it except by avoiding head trades. A cutman job that COSTS (two of the three recover
  points, or a Read next round) would give both corners a decision without killing the finish.
- MISSING: the side of the cut (left / right eye) - a cut eye that blinds one side would make the cut steer which strikes and
  Reads matter. Optional.

### Ground elbows (Ground Elbow, Elbow from Guard)
- Ground Elbow 8.2%, 448 damage: the top man's honest trade (damage now, +2 escapes for the man under next turn) is the best single
  trade-off in the design. Elbow from Guard 8.0%, 45 damage: it is a space card, its value is the +2 sweep, which the table does not show.

### The front headlock chain (Snap-Down, Go Behind)
- Snap-Down 3.2%, Go Behind 1.4%, front headlocks 0.02 a bout: DEAD. The BJJ man's whole clinch identity runs through it, and it
  is 2 breath, control 3, from a grip he wins rarely. The front headlock has one threat (Go Behind) plus the knee; it needs its own
  second threat (the guillotine) to make him want to go there.

### The bots' clinch play
- LOOKAHEAD and the blind bot score the same (51.2%). Either the value terms (grip 1.2-2.0, cut 1.5/4/10) are too small to change a
  plan, or the bot's searches reach the payoff too rarely to matter. Until a bot that sees the grip beats one that does not, the
  design has not shown a decision exists.
- The fixed-plan grid (n=25 a deck, partial): best 48.0% (SETUP, Boxer), no clinch-abuse plan in the top 12. Good: the clinch
  cannot be farmed. Note n=25 is too few to read single cells (a 25-bout cell has about +/- 10 points of noise).

## The failing bars and what I think causes them
| bar | cl_OFF | cl_ON2 | cause I see |
|---|---|---|---|
| thinking premium >= 5 | - | 1.2 | the ? band names the threat in 2 of 4 grips; grip public; grips rare |
| no fighter beats all three | none | Boxer | Collar Tie (41%) + Smother + Short Elbow: the Boxer gets a tie, a cut and +1 punches from the head; he gave up only 2 Teeps. Boxer v Kickboxer spends 25.9% of turns in the clinch: he smothers the kicker's range. |
| no pairing > 60% | 58.2 | KB v BJJ 63.2 | BJJ gave up Parry, Reset Distance, Step In, Guard Pass for clinch cards that are dead (Snap-Down 3.2%, Go Behind 1.4%); the Kickboxer gained the plum, knees and Frame and Circle |
| strikers v grapplers 47-53 | 48.4 | 54.5 | same two causes: grappler clinch chains do not fire, striker clinch tools do |
| first activator <= 53 | 51.9 | 53.6 | small; likely the setup +1 rewarding whoever grips first |
| oracle v NOREAD >= 65 | 67.3 | 64.3 | about 1.5 standard errors at 800 pairs: possibly noise, possibly the clinch's public information diluting the Read |
| finishes 45-60 | 60.2 | 60.1 | inherited from TEST 2.1, not the clinch |

## To reach 10/10
1. **Make the threat a read.** Inside the clinch the ? shows CLINCH only (not STRIKE / GRAPPLE) for any card that needs a grip.
   Then Knee to the Head v Plum Dump and Body Knee v Trip are true guesses that only a Read settles. Bar: LOOKAHEAD v CLBLIND >= 5.
2. **Grip depth.** A grip has two levels: LOOSE when won, DEEP after it survives one of his turns. LOOSE unlocks one threat
   (Body Knee / Short Elbow), DEEP unlocks the second and the +2 (Knee to the Head, Plum Dump, Trip, Snap-Down). Pummel against a
   LOOSE grip costs 0 breath, against a DEEP one 1. The defender's decision becomes "fight the grip now, or save the card and read".
   This replaces the flat +1 setup.
3. **Two hidden traps on the exit.** Elbow on the Break (Push Off eats 3 dmg, cut 70%) and a new Knee on the Break (Frame and
   Break eats 2 body dmg and 1 breath), both played face down as a ? on his side that lasts to his next turn. The exit is then a
   read; bar: traps fired >= 0.10 a bout and Push Off between 40-60% of exits.
4. **Fix the dead BJJ chain.** Snap-Down 1 breath, control 2; add a Guillotine from the front headlock (BJJ, 2 pts, 2 breath,
   sub 1; answered by Hand Fight - a new basic answer, or Hips Back only stops Go Behind). The front headlock then has two threats
   (Go Behind = GRAPPLE, Guillotine = GRAPPLE: a real read). Give BJJ back Parry (take Elbow from Guard out of the deck and into
   his kit). Bar: Kickboxer v BJJ <= 58, Snap-Down >= 8% of BJJ bouts.
5. **Rein in the Boxer.** Collar Tie control 2 -> 1 for the Boxer (his Clinch 3 is a wrestler's grip at a striker's price);
   Short Elbow cut 60% -> 45%; his punches from HEAD +1 -> +0 (the elbow is his clinch weapon, not free punches). Bar: Boxer <= 52,
   beats at most two.
6. **Give the Wrestler a counter-grip.** Whizzer (basic for the Wrestler and the BJJ man): an answer to an UNDERHOOK and to Trip;
   FULL turns it into an OPEN TIE and -1 breath for him. And Underhook control 3 -> 2 with a free Pummel follow (an underhook won by
   Pummel goes straight DEEP). Bar: Wrestler 48-52, Underhook >= 18% of his bouts.
7. **Let the answers do two jobs.** Tight Guard also blocks punches by 1 in the clinch (so it is worth keeping); Cross-Face Frame
   also adds +1 to your next break. Bar: Tight Guard played against >= 40% of elbows thrown.
8. **Interconnect the signature meters.** A grip won fills the Wrestler's Control by 1; a front headlock fills the BJJ man's
   Submission threat by 1; a Body Knee that takes breath adds 1 to the Kickboxer's Chop; a punch at +1 from the head adds a Combo
   link for the Boxer. The clinch then feeds each man's own win plan.
9. **A cut decision in the corner.** Close a cut one grade for 2 of the 3 recover points (grade 3 cannot be closed). The cut man's
   corner chooses blood or breath; keep TKO - CUT inside 2-6.
10. **Open tie with a clock.** An OPEN TIE nobody grips by the end of the next pair of turns ends in a referee break at once; Smother
    ties up only on a FULL block. That stops Smother -> Push Off from being the clinch.
11. **Bring back the back-giving risk** through one card, not the Spinning Elbow: a missed Plum Dump or Snap-Down gives +2 on the
    other man's takedowns for one turn (the man who over-commits in the clinch pays).
12. **Bots and the grid.** Raise the LOOKAHEAD values for DEEP grips and grade-2 cuts until LOOKAHEAD v CLBLIND moves; run the
    fixed-plan grid at n >= 100 a deck before any verdict; keep the CL_ abuse plans in the printed table even when they are not top 12.

## My 10/10, drawn
docs/clinch1/critic_c_10.html -> docs/clinch1/critic_c_10.png: the clinch on the fight screen with a DEEP head grip, his ? strip
showing only CLINCH (the read), the hidden trap on the exit, the cut on his left eye at grade 2, and the hand with the two-job answers.
