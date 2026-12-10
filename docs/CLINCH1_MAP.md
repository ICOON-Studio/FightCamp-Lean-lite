# CLINCH1 - the design map: grips, knees, elbows, the clinch as a door, cuts, ground elbows (S612, critics round 2)

Owner, S612: "add knees and elbows now i expect deep implentation and more features". Direction: ops/research/CLINCH_SCOPE_S612.md.
The old clinch (Fight4 MMA, S596) scored 4: a place with two buttons. This one is a POSITION WITH A GAME IN IT: a grip you fight
for, two threats from every grip so the defender has to read, an exit that is a decision, and one new way to win (the cut).
Engine: the v12 core on TEST 2.1 (rules_v19 + rulings + kd_test.json + test21.json). Everything sits behind the rule key
`clinch1` (off = every TEST 2.1 bout byte-identical, proved against origin/main by check_clinch1 K1) and the content file
`proto/mmaduel/engine/content_clinch1.json` (its `roundN` / `critics2*` lines record every design round). Picture: docs/clinch1/map.png.

**Critics round 2 (after the first two critics' reports on round 17)** changed: the specialist answers are basics for everyone (Cross-Face Frame v
knees, Tight Guard v elbows, Pummel v grips, Hips Back v clinch takedowns); Basic Cover no longer answers knees, elbows or grips;
every grip has two threats with different answers; Spinning Elbow left the deck (a later special: 47% of the new damage); Smother
costs 1 breath; grips last 3 of his turns; the doctor is live in the last round; critic B's code findings fixed (below).

Prior research followed (`python ops/Tools/prior_research.py clinch knee elbow cut`): topics/clinch.md (UFC clinch ~18% of fight
time, most on the fence; boxing ~10%, 5-6 s a clinch); G39 (MMA scores no clinch "control" by the clock - only what is done from
it; Muay Thai scores knees / elbows from it); Q65 (cut_threat on elbows); FIGHT4MMA_MAP_S591 (why the old clinch scored 4: no grip,
the referee at 3 exchanges, knees that were just more strikes). Ruling to flag: DAMAGE_VERDICT_S438 ("Stop, show damage") withdrew
the doctor from the OLD gym-sim corner minute; the doctor here is a fight rule the owner's S612 ask brought (scope part 5) - his
call stands if he wants it out.

## 1. The grip state machine (new engine concept: `st.cl.grip`)

```
            Tie Up / Clinch Entry / Plum / Collar Tie at CLOSE; Smother (an answer that ties him up)
 STANDING ------------------------------------------------------------------------> CLINCH
    ^                                                                                |
    | Push Off (to MID) / Frame and Break (safe) / the referee (3 quiet turns) /     |  OPEN TIE (nobody holds; both smothered)
    | a knockdown / a takedown                                                       |   | Plum / Collar Tie  -> HEAD CONTROL (his)
    +--------------------------------------------------------------------------------+   | Underhook          -> UNDERHOOK (his)
                                                                                         | Pummel (FULL)      -> UNDERHOOK (the answerer's)
   HEAD CONTROL --- Snap-Down ---> FRONT HEADLOCK --- Go Behind ---> BACK CONTROL (the ground)
   UNDERHOOK    --- Trip / Bodylock Throw ---> the ground (open guard / half guard, on top)
```

| grip | won by | the holder | the man held | how it ends |
|---|---|---|---|---|
| OPEN TIE | any clinch start | punches -1 to hit (smothered); knees and elbows are not | the same | a grip is won; the clinch ends |
| HEAD CONTROL | Plum (Kickboxer), Collar Tie (Boxer, BJJ) | knees / elbows +2, punches +1; Knee to the Head, Plum Dump, Snap-Down legal | -1 to hit, -1 on his break | answered (a specialist FULL on the holder's attack), his 3rd turn under it, a new grip, the clinch ends |
| UNDERHOOK | Underhook (Wrestler); a FULL Pummel takes it | +1 control on Trip / Bodylock; Trip legal | -1 on his break | as above |
| FRONT HEADLOCK | Snap-Down from HEAD (BJJ) | +2 to hit; Go Behind, Knee to the Head, Plum Dump legal | -2 to hit, -1 on his break | after 2 of his turns, answered, the clinch ends |
- **The setup**: a grip still held when the holder's turn starts gives +1 on his clinch strikes, grips, the Snap-Down and clinch
  takedowns that turn (the grip's future: you keep it through his turn to cash it in yours).
- **Two threats from every grip, each with its own answer** (critics round 2): Kickboxer from HEAD: Knee to the Head (Cross-Face
  Frame) or Plum Dump (Hips Back); Wrestler from UNDERHOOK: Trip (Hips Back) or Body Knee (Cross-Face Frame); BJJ from HEAD:
  Snap-Down (Hips Back) or Pull Guard (Basic Cover / Frame and Circle); Boxer from HEAD: Short Elbow (Tight Guard) or punches
  at +1 (High Guard / Parry / Slip).
- **The read**: a grip's own threat (Knee to the Head, Plum Dump, Trip, Snap-Down, Go Behind) cannot be met by Basic Cover or the
  Guard - only by the right specialist, and every man now carries them as basics in the clinch (Cross-Face Frame, Tight Guard,
  Pummel, Hips Back). Basic Cover no longer answers knees, elbows or grips at all. The ? strip says
  STRIKE or GRAPPLE (TEST 2.1's band); which strike, from which grip, is the read. A right specialist FULL breaks the grip.
- A grip is a contest (the published control odds): card control + **Clinch** + power mod v Clinch + defence mod. Clinch is a new
  fighter stat read by grips, Tie Up, breaks and Pummel: Boxer 3, Kickboxer 5 (the Thai clinch), Wrestler 5, BJJ 3. Takedowns,
  the Clinch Entry and the old answers keep reading Wrestling.
- **The fence**: the held man on cage pressure 1+: +1 on every clinch card of the presser, -2 on his break. The cage's pin at 3
  and its resets unchanged.
- **The judges**: a grip WON (or taken by Pummel) counts 1 control for the round, once per grip kind per man per ROUND (critic B: per
  clinch let a man farm it by re-clinching) - holding scores nothing, the ABC rule. Knees and elbows score as damage; a Trip / throw / Go Behind as a takedown.

## 2. Every new card and who carries it (critics round 2: changes marked R2)

Decks keep their size (Boxer 23, Kickboxer 22, Wrestler 24, BJJ 23); nobody gives up a punch answer (Slip / High Guard / Parry
stay - round 10: taking them handed the Boxer 62%).

| card | carried by | cost | legal from | what it does | answered by |
|---|---|---|---|---|---|
| Tie Up | basic, everyone | 1 pt, 1 breath, control 1 (Clinch) | CLOSE standing | into the clinch at OPEN TIE | Frame and Circle, Underhook Frame, Basic Cover |
| Smother | basic answer, everyone | 0; 1 breath when it ties him up (R2) | CLOSE standing | blocks a punch or elbow by 1 and, unless it FAILS, ties him up (OPEN TIE) - how most real clinches start | - |
| Plum | Kickboxer | 1 pt, 1 breath, control 3 | CLOSE standing (starts the clinch) or the clinch | HEAD CONTROL | Pummel |
| Collar Tie | Boxer, BJJ | 1 pt, 1 breath, control 2 | as Plum | HEAD CONTROL | Pummel |
| Plum Dump (R2) | Kickboxer | 1 pt, 1 breath, control 2 | the clinch, HIS head / front headlock | he hits the floor: a scored takedown, -2 breath for him, both stand at CLOSE | Hips Back (not Cover) |
| Underhook | Wrestler | 1 pt, 1 breath, control 3 | the clinch | UNDERHOOK | Pummel (Basic Cover no more, R2) |
| Snap-Down | BJJ | 1 pt, 2 breath, control 3 (R2) | the clinch, HIS head control | FRONT HEADLOCK | Hips Back, Sprawl (not Cover) |
| Go Behind | BJJ | 2 pts, 2 breath, control 3 (R2) | the clinch, HIS front headlock | BACK CONTROL on top | Hips Back, Sprawl (not Cover) |
| Trip | Wrestler | 1 pt, 2 breath, control 1 | the clinch, HIS underhook | OPEN GUARD on top | Hips Back, Sprawl (not Cover) |
| Body Knee | Kickboxer, Wrestler (R2) | 1 pt, 1 breath, 2 dmg body | the clinch | also takes 1 breath (2 on the fence) | Cross-Face Frame, Guard |
| Knee to the Head | Kickboxer | 2 pts, 2 breath, 4 dmg head, +3 crit | the clinch, HIS head / front headlock | a crit is a knockdown | Cross-Face Frame only |
| (Short Knee, his kit) | Kickboxer | as today | CLOSE standing AND the clinch (round 6) | | as today |
| Short Elbow | Boxer | 1 pt, 1 breath, 1 dmg head | CLOSE standing or the clinch | cuts 60% on a clean hit (round 11: at 2 dmg / fast it was a jab worth +9 v the Wrestler) | Tight Guard, Smother, Guard |
| Spinning Elbow | nobody in R2 (a later special) | 2 pts, 3 breath, 4 dmg head, +3 crit, once a round | CLOSE standing | cuts 70%; a miss / full stop GIVES HIS BACK: +1 to hit, +2 takedowns for the other man's next turn | Tight Guard, Guard |
| Elbow on the Break | kit: Boxer, Kickboxer | 1 pt, 0 breath | the clinch | a trap to his next turn: leaving by Push Off eats an elbow (3 dmg, cuts 70%) | leave by Frame and Break |
| Ground Elbow | Wrestler | 1 pt, 2 breath, 3 dmg head | half guard, side, mount (top) | cuts 60%; POSTURE: the man under gets +2 on escapes / stand-ups / sweeps next turn | Ground Cover, Basic Cover, Guard |
| Elbow from Guard | BJJ | 1 pt, 1 breath, 1 dmg head | closed / half guard (bottom) | cuts 50%; space: +2 on his sweeps / escapes this turn | as above |
| Cross-Face Frame | basic, everyone (R2) | answer | the clinch | blocks a KNEE (3); FULL breaks the kneer's grip | |
| Tight Guard | basic, everyone (R2) | answer | CLOSE standing / the clinch | blocks an ELBOW (3); FULL breaks the elbower's grip | |
| Pummel | basic, everyone (R2) | answer (Clinch) | CLOSE standing / the clinch | stops a GRIP; FULL takes the underhook (and scores it) | |
| Hips Back (R2) | basic, everyone | answer (Clinch) | the clinch | stops a clinch TAKEDOWN (Trip, Plum Dump, Snap-Down, Go Behind, the throw) | |
| Frame and Break | basic, everyone | 1 pt, 2 breath, break 2 | the clinch | the SAFE exit (the trap does not fire), ends at CLOSE | |
| Push Off | basic, everyone | 1 pt, 1 breath, break 1 | the clinch | ends at MID (kick range); the trap fires | |
| (Frame and Circle, existing) | + Kickboxer (round 8) | answer | | stops a clinch entry - his way to keep his range (solo swing +12: he had none) | |
Step Back (free) stays a standing step: it no longer leaves the clinch (round 3) - the way out costs breath.

| fighter | gives up | takes | his clinch game |
|---|---|---|---|
| Boxer (2) | Teep x2 | Collar Tie, Short Elbow (+ kit Elbow on the Break) | ties up, smothers, elbows; punches at +1 from the head |
| Kickboxer (5) | Shoulder Feint, Focus, Step In, Check Kick, Low Kick | Plum, Knee to the Head, Body Knee, Frame and Circle, Plum Dump (+ kit Elbow on the Break; Short Knee in the clinch) | keeps range (Frame and Circle) or wins the plum: knee or dump |
| Wrestler (4) | Slip, Step Out, Step In, Body Shell | Underhook, Trip, Ground Elbow, Body Knee | wins the underhook: trip or knee; elbows on top |
| BJJ (4) | Reset Distance, Step In, Parry, Guard Pass | Collar Tie, Snap-Down, Go Behind, Elbow from Guard | head: snap-down or pull guard; go behind; elbows from his guard (keeps both Triangles, Hip Escape) |

## 3. The break (the exit is a decision)
| way out | price | odds | after |
|---|---|---|---|
| Push Off (basic) | 1 breath | break 1 + Clinch + speed mod v his Clinch + defence mod | MID (kick range); the Elbow on the Break fires |
| Frame and Break (basic) | 2 breath | break 2 | CLOSE; the trap does NOT fire |
| a takedown / Go Behind | his card | the takedown odds | the ground |
| the referee | - | 3 turns in a row (either man's) in the clinch with no work (no damage, no grip won) | CLOSE |
Each failed break +1 on his next; a grip held on him -1; on the fence -2.

## 4. The cut line (new engine concept: `st.cl.cut`, 0-3 a man)
| grade | how it comes | what it costs him |
|---|---|---|
| 1 OPEN | a clean elbow to the head (50-70%), or a clean head crit by anything (30%) | a target: his answers to head shots -1 (blood in the eye) |
| 2 BLEEDING | any clean head hit on an open cut (an elbow always, any other 100% - round 8) | + every Read costs 2 |
| 3 THE DOCTOR | as above from 2 | the doctor at the end of round 1 or 2: **TKO - CUT** (never more damage); in the last round the referee calls him at once (R2) |
- Both at grade 3 at a bell: the worse head is stopped (then the fresher cut) - critic B.
- One grade a turn at most (opening counts): no single strike stops a bout - 3 of the cutter's turns at least.
- Clean = it did damage and was not stopped FULL. The corner does not close a grade (round 7: closing 2 -> 1 kept TKO - CUT at 0.2%).

## 5. What each bot does in the clinch
- LOOKAHEAD values: a grip held (head 1.5, underhook 1.2, front headlock 2.0; the reverse when held), the cut by grade
  (1.5 / 4 / 10 for the other man's, minus his own), the armed trap 0.4; in defence the cut-growth risk of a head strike.
- LOOKAHEAD_CLBLIND (the thinking-premium control, core3_skill-style information arm): it does not SEE the grip or the cuts - its
  simulations run with nobody holding a grip and nobody cut, it values neither, and its belief ignores which grip a card needs.
- GREEDY / the fixed plans as today (a grip is a control attack) + the abusers for the grid SEARCH: CL_CLINCH (clinch every turn),
  CL_KNEE (grip the head, knee until he breaks), CL_ELBOW (elbow the head for the cut), CL_BREAK (break at once), each with every
  reaction rule (NEVER / FIRST / BIG / BLOCK, Read or not).

## 6. Feedback loops and their caps
| loop | cap |
|---|---|
| grip -> knees -> his breath down -> he cannot break -> more knees | knees cost the kneer 1-2 breath; a grip lasts until answered or his 2nd turn; +1 a failed break; the referee at 3 quiet turns; TEST 2.1's breath floor on the feet; Frame and Break always 2 breath |
| elbow -> cut -> his answers / Reads worse -> more elbows land | one grade a turn; grade 3 = the doctor, never more damage; the doctor only at the end of rounds 1-2 |
| fence -> stronger clinch -> more cage -> stays on the fence | the cage pin at 3 and its resets |
| Smother -> clinch -> smothered punches -> more Smother | Smother only standing at CLOSE; it blocks 1; the referee; Push Off to MID |

## 7. Every menu it appears on, and what each is wired to (CLINCH2 builds them - this task builds no screen)
| menu / screen | what it shows | wired to |
|---|---|---|
| Fight screen - the strip and the hand | the new cards, legal / grey with the reason ("needs your head control") | `placeOK` / `legalNow` (requires_grip) |
| Fight screen - the two men (3D) | the grip on both men (tie / plum / underhook / front headlock), knee and elbow takes, blood on a cut | `st.cl.grip`, `st.cl.cut`, SLOT / DMG / CUT events |
| Fight screen - health panel | a cut badge (1 / 2 / 3) on the head bar; "answers -1", "Reads cost 2" | `st.cl.cut`, `readCost`, `sightMinus` |
| Fight screen - answer picker | Basic Cover / Guard greyed against a grip's own threat, with the reason | `CL.gripOpts` |
| Fight screen - odds hover | hit / control with the grip, setup, fence, failed-break modifiers named | `oddsFor` -> `attackScore` / `ctrlAtt` (CL.hitMod / ctrlMod) |
| Fight screen - callouts | GRIP WON / GRIP BROKEN / GRIP SLIPS / SET UP / REFEREE BREAK / TRAP SET / ELBOW ON THE BREAK / HIS BACK IS OPEN / CUT | GRIP, GRIP_LOST, GRIP_TAKEN, GRIP_SLIP, SETUP, REF_BREAK, TRAP, TRAP_HIT, BACK_GIVEN, CUT events |
| Corner minute (between rounds) | the doctor's look at a grade-3 cut | DOCTOR event, `st.cl.cut` |
| Result screen | TKO - CUT, the round | `st.over.method` |
| Deck / fighter profile | the swaps, the kit cards, the Clinch stat bar | content_clinch1.json swaps / kit / fighters |
| Card hover (tooltip) | cost, where legal, what answers it, the cut chance | the card fields |
| Rules page / ? glossary | the grip machine, the break table, the cut line | this map |
| Web rules bench (TEST picker) | TEST 2.1 + clinch | loader (clinch1 key + content) |
One golden-path test (CLINCH2): a bout where a grip is won, a knee lands, a cut opens and grows, the doctor stops it.

## 7b. Critic B's code findings, fixed in round 2
His back helped grips too (now takedowns only); the setup skipped the Snap-Down (now included); a Pummel take scored nothing (now
scores); grip control could be farmed by re-clinching (now once a round); both at grade 3 went against corner 0 (now the worse head);
a blocked Spinning Elbow logged its back twice (now once); the check did not test rounds 15-17 (it does now).

## 7c. Where the round-2 code still differs from this map (critic D, recorded, not changed: the design rounds stopped at two)
- Short Knee in the clinch is still a BODY_KICK: Cross-Face Frame does not answer it; Basic Cover and Body Shell do.
- The Bodylock Throw (a base card, CLINCH_ENTRY family) is still met by Basic Cover.
- Any specialist FULL breaks a grip - Slip, Parry, Sprawl and Smother too, not only the clinch answers.
- Under a grip the OPEN TIE punch penalty is off for both men (the grip's own modifiers replace it).
- The setup (+1) earned at the turn start stays for that turn even if the grip breaks mid-turn.
- Spinning Elbow and the "his back" rule are dead in round 2 (the card is in no deck).
- The LOOKAHEAD bot still discounts a grade-3 cut in the last round although the doctor is live there now.

## 8. NOT in this round (named so critics can weigh it)
The guillotine from the front headlock; knee-on-belly; the flying knee (SPECIALS1); a cutman / Vaseline choice in the corner;
Muay Thai scoring (knees as skill points); a hidden grip (the grip is public to both, which is why reading it pays little - see the
thinking premium in docs/CLINCH1_RESULT.md).
