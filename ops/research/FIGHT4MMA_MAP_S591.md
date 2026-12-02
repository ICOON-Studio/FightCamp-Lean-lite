# FIGHT4MMA - the open exchange with kicks, wrestling and submissions: the map (S591)

Owner, 2 Dec 2026: "fight is not that bad , but i want to see it with kicks and wrestle and submisions". This page says HOW,
in plain words; the greybox that proves it is `proto/twohands/core/fight4m_*.mjs`, the numbers are in
`docs/FIGHT4MMA0_RESULT.md`. Nothing here is on a page yet.

**The one idea.** A coach explains a mixed fight as three places - on the feet, in the clinch, on the floor - and the doors
between them. We keep fight4's ONE way of playing in all three places (one man leads and shows his first card and how many
follow; the other answers what he sees; every option shows hit %, crit % and damage) and change only which cards the place
allows. The player learns the game once. That is the pattern every card fight we read uses when it works: the position
gates the cards (CARDREF2 section 1, the tabletop MMA game, MMA Arena, Mixed Martial Cards), and the position is ONE marker
on one strip (CARDREF2 section 2).

**What stays from fight4, unchanged:** the lead / answer / reaction windows, the numbers on every card, movement as a card
(standing), the leader's Guard, a Slip that works ends the combination, the corner, judges by weight, three rounds of ten
exchanges, knockdowns. **What is new:** a LEGS bar, eight cards standing (four kicks, a knee, Takedown, Tie Up, Pull Guard),
the clinch as a place with its own cards, the ground with three rungs, a hold that tightens over exchanges, four new answers
(Check, Catch, Step in, Defend). Every new rule is a `TUNE` switch (`kicks`, `grapple` and one number per rule).

---

## 1. Kicks (step A)

| card | where | reach | cost | weight | hit | crit | damage | goes to | why it is in |
|---|---|---|---|---|---|---|---|---|---|
| Low Kick | standing | Mid only (R6) | 2 | medium | 78 | 10 | 5 | LEGS | the kick a real fight throws most to the legs (kicks_legs.md: low kick about a quarter of all kicks; 14-18% of landed MMA strikes go to the legs) |
| Body Kick | standing | Mid, Long | 2 | medium | 70 | 12 | 6 | body | the kick that can be CAUGHT - the door to wrestling |
| Head Kick | standing (the kicker's) | Mid, Long | 3 | heavy | 56 | 22 | 10 | head | the big finisher; slow, so it misses a lot |
| Teep | standing | Mid, Long | 1 | light | 82 | 4 | 2 | body | the kicker's jab: cheap, pushes him back one range |
| Knee | standing at Close, clinch | Close | 2 | medium | 74 | 12 | 6 | body | the clinch weapon; at Close a kick does not fit, a knee does |
| Knee to the Head | clinch (kicker, submission man) | - | 3 | heavy | 58 | 20 | 9 | head | the clinch finisher |
| Elbow | clinch; top man from Side or Mount | - | 2 | medium | 70 | 18 | 5 | head | elbows earn a place only where a punch has no room (clinch, top); standing at Close they would be a second hook - cut there |

- **A kick outreaches a punch.** Body kick, head kick and teep reach Mid and Long; the LOW kick reaches Mid only (R6: from Long
  no punch could answer it and a kicker who threw nothing else beat the house bot half the time; real kickboxing throws
  it at the end of the punches, from punching range); only the long-armed jab reaches Long among punches. At Close a
  kick is jammed (he stepped in): 1 damage, no crit, no point. So the range is a real decision with kicks in: a kicker
  wants Long, a boxer wants Close, Mid is the fight between them.
- **A kick ends the combination** (switch `kickLast`, ON). Punches may come before it (the jab, cross, low kick that
  every kickboxing coach teaches), nothing after it: the kicking leg must come down first. Found by hand in the one-rep
  trial: without it the bot threw three kicks in one exchange, which no one does.
- **Kick skill** is a fighter number (1-9): every kick +3 hit for each point over 5, -3 under. A boxer CAN kick - badly
  (kick 2: a low kick at 69% instead of 87% for the kicker).
- **The LEGS bar** = 20 + 2 x legs + 14 (about 42 for a boxer, 48 for the kicker). When it is HALF gone his legs are hurt:
  his own kicks hit 10 worse, his steps (Step back, Step in) are 15 worse - never under 30% - and his opponent's crits on
  the legs get +10. At 0 he cannot stand: the bout is stopped (ending "legs"). It comes back a little at the corner.
- **The answers a kick adds:**
  - **Check** (block low, 1 stamina): stops a low kick at 40 + 5 x kick skill; a checked low kick costs the KICKER 2 of
    his own legs (shin on shin).
  - **Catch** (1 stamina): stops a body kick or a teep at 14 + 5 x wrestling; a caught kick opens a window for the
    catcher: DUMP (a takedown, 50 + 5 x the wrestling gap), HIT (a free punch with +15 crit) or PUSH him away. Reaching
    for a HEAD kick is the wrong read: it lands with the "he moved into it" crit and damage.
  - **Step in** (1 stamina, the same chance as Step back): he moves one range closer; kicks then thrown at Close are
    jammed - and a jammed kick is a STOPPED kick: his counter window opens and the lead goes to him (R3, switch
    `jamCounter`: step in on the kick and cross). Step back still works against kicks only from Long (to Out of reach).
- Studies followed: `topics/kicks_legs.md` (leg share, the limp after 8-12 thigh kicks - our legs bar empties after about 8
  clean low kicks), `G134_KICKBOXING_LEG_KICK_SHARE.md`, `KICKFIX5_RESULT.md` (a low kick the kicker throws only when it
  is nearly sure to land made it land 77-87%: here the check costs the kicker, and Step in jams it).

## 2. Wrestling (step B)

- **Takedown** (a lead card, 3 stamina, Close or Mid): 50 + 5 x the wrestling gap. A crit lands PAST the guard (Side).
  It is the LAST card of a combination, so it can hide behind strikes: the answering man sees "Jab and 1 more" and has to
  decide whether to block the jab or sprawl the shot he cannot see. A man blocking high gives a shot +10 (his hands are up).
- **Defend** - the one grappling answer (named on the page by what it meets: Sprawl standing, Base / Frame / Posture on the
  ground, Hold on in the clinch). Standing it costs 2 (a sprawl is a big move), elsewhere 1. It stops a grapple card at
  30 + 5 x his skill - 3 x (the attacker's skill over 5) (R4: 40 stopped nearly every shown grapple card). Sprawling into a PUNCH is the wrong read (+crit, +damage).
- **The takedown as an ANSWER** (R4, switch `shootAns`, as the brief asks): seeing a strike at Close or Mid, he can shoot
  under it (3 stamina): 50 + 5 x the wrestling gap, +15 under a KICK (he is on one leg), +5 under a heavy punch. It goes
  after the first strike (that one lands or not as it would); a miss leaves him bent over - the rest of the combination
  meets him with the wrong-read crit. This is how the wrestler beats a kicker, and the one answer that made the
  'only low kicks' line lose to a wrestler.
- **A stuffed shot** opens a window for the sprawler (G141: stuffed shots go to the front headlock or the turtle): KNEE
  (a free knee), GUILLOTINE (a hold from underneath at 30 + 6 x the jiu-jitsu gap; lose it and the shooter is on top),
  SPIN BEHIND (a takedown to Side at 35 + 5 x the wrestling gap) or LET HIM UP. The shooter also pays 2 more stamina.
- **Why a failed shot does not make the takedown never worth it:** (1) it hides behind strikes - the answering man sees
  only the first card; (2) a sprawl costs 2 and does nothing against punches (it is the wrong read against them), so a
  man who sprawls every time eats every combination; (3) a takedown pays twice - 2 points now, and every exchange on top
  is a point and the top man's punches (the judges reward control, CARDREF2: Unified Rules "effective grappling").
- **Tie Up** (a lead card, 1 stamina, Close) and the old **Clinch** answer both put the bout IN THE CLINCH - a place now,
  not a tie-up the referee breaks at once (Q58 and G39: the clinch is a seat with its own scoring). The faster man leads
  out of the tie-up. In the clinch: knees, elbows, short hooks and uppercuts (5 worse), **Trip** (55 + 5 x the wrestling
  gap, a takedown), **Step Out** (back to Mid) and **Pull Guard**. Answers there: Block high / low, Defend, Trade, nothing.
  The referee breaks a clinch after 4 exchanges in it (R6: with 3 the bout stood 70-72% of the time).
- **Pull Guard** (the submission man's door, 1 stamina, Close / Mid / clinch): he sits down into his guard - he is
  UNDERNEATH by choice. The other man can refuse by stepping off (Step back at its chance), and after a pull the man on
  TOP has the lead (R4, switch `pullLead`: he chooses first - engage or Stand Up; without it the 'only pulls guard' line
  won 17-25%).
- **Who lands on top:** the man whose takedown, trip, spin or caught-kick dump worked; the man who did NOT pull guard; the
  man who scored a knockdown and chose to follow him down (to Side).
- Studies followed: `topics/takedowns_throws.md` (takedown success 35-40% in the sport, defence 60-70%: our wrestler v a
  boxer: 70% against no sprawl, 70 x (1 - 41%) = about 41% into a sprawl), `G141` (stuffed shots), `Q58` (the grapple
  event and who is on top: one field, `top`), `CARDREF2` (Yomi's triangle: the grappler's throw beats the striker's
  guard, not the striker).

## 3. The ground (step B)

Three rungs, seen from the top man. Fewer would lose the one decision the ground is about (improve the position or cash
it); more would add a rung without a new decision.

| rung | why it is in | top man's cards | bottom man's cards |
|---|---|---|---|
| **Guard** (his legs are between) | where takedowns land; the bottom man is dangerous here and only here | Ground Punch (weaker: -8 hit, 70% damage), Pass, Stand Up | Punch from Below, **Sweep**, **Triangle** (base 40), Get Up (stand up) |
| **Side** (past the legs) | the top man's position to work from | Ground Punch, Elbow, Pass (to Mount), **Arm Lock**, Stand Up | Punch from Below, Get Up (back to Guard, -12) |
| **Mount** | the worst place to be: the finish comes from here | Ground Punch (+8 hit, 130% damage), Elbow, Arm Lock, Stand Up | Punch from Below, Get Up (back to Guard, -20) |

Half guard and back control are cut: half guard is a step between Guard and Side with no new card; the back is Mount with
a choke, and Mount already carries the choke (the Arm Lock card stands for "the finish from the top").

- **Pass** (2 stamina): 45 + 5 x the jiu-jitsu gap, one rung (a crit: two). A point.
- **Sweep** (Guard only, 2): 35 + 5 x the jiu-jitsu gap; he is on top. Two points.
- **Get Up** (2): from Guard 42 + 5 x the wrestling gap - he is on his feet at Mid; from Side or Mount it only gets him
  back to Guard (and it is harder).
- **Stand Up** (the top man, 1): he gets up and lets him up - a striker on top who would rather stand.
- Answers on the ground: Block high / low (cover up), Defend, Trade (a punch back), nothing. No slip, no step.
- **The referee stands them up** after 3 QUIET ground exchanges in a row (R5; 2 made stalling underneath the best plan) (no medium or heavy strike landed and no grapple
  card worked). **Holding the top costs 1 stamina an exchange**, and every exchange on top is a point for the judges.
- **No resting on the ground** (R2, switches `gBreath 0`, `stallPt 1`): a man who leads nothing there gets no breath and
  hands the judges a point to the other man (the referee warns the man who stalls). Without it a man who only stalled on
  the ground did as well as the bot (50%).

## 4. Submissions (step B) - a hold that tightens, not a roll

- **Arm Lock** (top, from Side or Mount) and **Triangle** (bottom, from Guard), 2 stamina each, at 40 / 40 + 5 x the
  jiu-jitsu gap, against his Defend. When it works it is a HOLD at lock 1 of 3 (a crit: lock 2). A point.
- While the hold is on, the man who has it LEADS every exchange with **Squeeze** (2 stamina) - or lets it go. The man
  caught answers:
  - **Defend** (fight the hands, 1 stamina): the squeeze is stopped at 40 + 5 x his jiu-jitsu - 3 x the holder's over 5.
  - **Escape** (2 stamina): before the squeeze, at 28 + 5 x the jiu-jitsu gap - 9 x the lock, +10 if he has more stamina
    than the holder, -15 if he is tired. An escape takes the hold off AND the holder gives up his position: from the top he
    drops back to Guard; from underneath the man on top passes to Side.
  - nothing: the squeeze works at 55 + 5 x the gap.
- A squeeze that works adds a lock (a crit: two) and costs the caught man 1 stamina. At lock 3 he taps.
- What ends it: the tap, an escape, the holder letting go or running out of stamina for the squeeze, the bell.
- A failed attempt gives up position (from the top: one rung back; a missed triangle: the top man is passed to Side).
- Studies followed: `CARDREF2` section 2 (Mixed Martial Cards: "a submission is a status, not a roll"; the victim's
  "make room" then "escape"; a climbing price for the holder; "a short race the victim can see"), `topics/ground.md`
  (submission attempts 0.5-1.0 a fighter a fight, ground control 15-25% of fight time).

## 5. The exchange in each place - what the answering man SEES

| place | the leader shows | the answering man sees | his answers |
|---|---|---|---|
| Standing | his steps, the FIRST card, how many follow, his Guard | where it goes (head / body / LEGS), its line (straight, hook, up, KICK, knee) or GRAPPLE, the range it is thrown from | none, Block high / low, Check, Slip, Roll, Step back, Step in, Catch, Sprawl, Trade, Clinch, Shoot under it |
| Clinch | the first card, how many follow | the same; a Trip or Step Out shows as GRAPPLE | none, Block high / low, Defend (Hold on), Trade |
| Ground | the first card, how many follow (two at most) | the same; a Pass, Sweep, lock or Get Up shows as GRAPPLE and by name | none, Block high / low (cover), Defend (Frame / Base / Posture), Trade |
| Hold | Squeeze (always the card) | the lock (1 or 2 of 3), the squeeze chance, his escape chance | none, Defend (fight the hands), Escape |

The hidden cards after the first are hidden in every place, as today. Every option shows its numbers: a grapple card shows
its chance to work and its chance to work BETTER (the takedown past the guard, the hold one tighter), and his Defend's
chance to stop it.

## 6. Styles - what each is good at, and what it costs

All four have every basic card (a boxer can shoot, a wrestler can kick); the numbers make them good or bad at it.

| style (greybox name) | good at | style cards | the cost | can do badly but still do |
|---|---|---|---|---|
| **Boxer** (Hands) | punching: speed, timing, defence 7, power 7, Overhand / Uppercut / Body Hook | over, upper, bhook | kick 2, wrestling 4, jiu-jitsu 2, legs 4 (a small legs bar, a bad check) | kick (low kick 69%), sprawl (a 4), get up |
| **Kicker** (Blade) | kicks 8 (every kick +9), legs 7, Head Kick, Knee to the Head, Elbow | headk, hknee, elbow | wrestling 4 (his kicks are shot under and caught), jiu-jitsu 4 (R6: at 3 / 3 the submission man beat him 63-70%) | punch (6s), sprawl |
| **Wrestler** (Anvil) | wrestling 8, chin and body 7, cardio 7 (he can pay for shots and the top) | elbow, upper | speed and timing 5, defence 5 (he gets hit standing), kick 3 | kick, punch |
| **Submission man** (Vine) | jiu-jitsu 8 (locks, sweeps, escapes, the guillotine), Knee to the Head in the clinch | hknee | power 4 (his punches do little), wrestling 5, defence 5 | everything standing, at a cost |

Who should beat whom (CARDREF2's intended edges, every one inside 40-60): the kicker out-ranges the boxer; the wrestler
takes the boxer and the kicker down; the submission man is dangerous to the wrestler from underneath; the boxer beats the
submission man standing if he keeps it there. The measured table is in the result page.

## 7. Feedback loops and their caps

| loop | what feeds what | the cap (a switch each) | reported |
|---|---|---|---|
| LEG DAMAGE | hurt legs -> worse steps -> he cannot leave kick range -> more leg kicks | steps never under 30% (`stepFloor`); a checked low kick costs the kicker 2 legs (`checkBack`); a body kick can be caught and dumped; Step in jams kicks | legs stoppages, legs hurt a bout |
| TOP POSITION | top lands strikes -> bottom drained -> cannot sweep or stand -> stays down | the referee stands them up after 2 quiet exchanges (`standQ`); holding the top costs 1 stamina an exchange (`topCost`); the bell | longest ground run, mean run, got up / swept / stood up a bout |
| SUBMISSION HOLD | a tightening hold drains him -> a drained man escapes worse | the holder pays 2 stamina a squeeze; the escape gets +10 when he has more stamina; a failed attempt and an escape both give up position; 3 locks at most | holds put on, escapes of tries, taps |
| TAKEDOWN v SPRAWL | a failed shot hands the lead and position over -> a tired wrestler gets hit | the shot hides behind strikes; a sprawl costs 2 and is the wrong read against punches; a takedown pays 2 points + control | shots, success %, sprawled %, the "only shoots" line |

## 8. Every screen it appears on, and what each is wired to

| screen | what it shows | wired to (greybox) |
|---|---|---|
| The fight (fight4.html, one page) | the PLACE strip (Standing - Clinch - Ground) with the ground ladder (Guard / Side / Mount) and who is on top | `G.pos`, `G.top`, `G.rung` |
| The fight: bars | head, body, LEGS (new), stamina, guard; legs drawn on the body view (the page already draws legs) | `f.legs`, `f.legsMax`, `hurtLegs` |
| The fight: hand | the cards the place allows, each with the body part it targets (head / body / legs) or GRAPPLE, hit / crit / damage or "works / works better"; grey with the reason when not legal here | `canPlay`, `odds`, `godds`, `planLegal` |
| The fight: answer row | the answers this place allows, each with its chance against the shown card | `answers`, `odds(...).stop`, `godds(...).stop` |
| The fight: windows | Caught kick (Dump / Hit / Push), Stuffed shot (Knee / Guillotine / Spin / Let up), Knockdown (Follow / Let up) | `G.win.kind` 'caught' / 'stuffed' / 'follow' |
| The fight: the hold | a lock track 1-2-3, the squeeze chance, his escape chance | `G.hold`, `escP`, `godds(squeeze)` |
| Round card | landed strikes, takedowns, passes, holds, exchanges on top | `G.roundDealt`, stats `td`, `gw_pass`, `holdOn`, `px_ground` |
| Corner | the legs as a pick (ice the legs) beside head / body / stamina | `doCorner` 'leg' |
| Fighter card (gym game, later) | kick, wrestling, jiu-jitsu, legs beside the boxing numbers | `POOL[*].a` |
| Result | how it ended: knockout, body, LEGS, SUBMISSION, three knockdowns, the judges | `G.how` |

## 9. Cut on purpose

- Half guard, back control, the turtle, leg locks, spinning kicks, standing elbows, cage / rope wrestling: each a rung or
  a card with no decision the kept ones do not already give (sections 1 and 3).
- Judo-style scoring, points-only wins: this is one MMA-like ruleset; single-sport nights wait (CARDREF2 section 6).
- Knockdowns still count 3 = a stop; in MMA a knockdown is a door to the ground (Follow), not a count.
- Elbows standing, the Overhand for everyone, the fight4 counter-puncher and out-fighter cards: four styles here, not
  seven; fight4's three boxers stay in fight4.
- Seeing red (fight4's pressure fighter), the leader's guard on the ground: no second rule per style until the base holds.
- Head damage: the head bar is 20 points bigger than fight4's (`hp` 100, R4): with fight4's 80, knockouts were 66-80% of the
  stoppages; the legs, the body and the holds need room to finish fights too.
- Measured and NOT used: `pullPt` (a point to the other man for pulling guard - the bot's submission man stopped pulling
  at all), the bot's `gsk` 1 (it kept every man off the ground), `legW` 2 (legs became 75% of the stoppages).

## Prior research named in the brief, and what each gave

`topics/kicks_legs.md`, `G134`, `J57` (leg share, limp) - the legs bar size and the low-kick numbers. `topics/takedowns_throws.md`
(J20 / J33 / G139: success 35-40%, defence 60-70%, ~2.5-3 attempts in 15 min) - the takedown and sprawl numbers, the bar for
shots a bout. `topics/ground.md` (G138 / Q75: ground control 15-25% of fight time; submission attempts 0.5-1 a fighter;
G141 stuffed shots; G143 rungs) - the ground's share bar and the three rungs. `CARDREF2_MARTIAL_ARTS.md` - the position
gates the cards, one marker on one strip, the hold as a status, the style edges. `DESIGN_CARDGAME_SCOPE.md` - Yomi's
triangle and the rally; we keep fight4's open exchange instead (the owner rejected hidden picks, S586). `Q58_THE_GRAPPLE_BEAT.md`
- who is on top is one field. `GRAPPLEFLOWS_MOVES_S379.md` - the chains (a stuffed shot to the front headlock, the guard
pull, sweep, pass, the arm lock from Side) are our cards' doors. `KICKFIX5_RESULT.md` - a kick that lands too often when
it is only thrown when safe. Clips we own (`clips_sources.md`, `Q157_DIGEST.md`, `ANIMO_PACK_S570.md`): the Animo pack
has no kicks or grappling (boxing only); RamsterZ has 21 paired holds and a takedown, grappling is covered by FAMILY only
(29.6% of techniques own a clip) and two-body ground animation cannot be generated - so the page shows the ground as a
picture per rung and per hold (one body each, as the owner ruled in S2xx: "a single actor per technique"), never a film.
