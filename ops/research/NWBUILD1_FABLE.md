# NWBUILD1_FABLE - builds for Puncher's Chance: five attributes, arts as weapons, two trees an art, signature cards, a Gauntlet map (S609)

Seat: NWBUILD1_FABLE, own proposal, written blind (no other NWBUILD1_* answer was read). Task: ops/research/TASK_NWBUILD1_DESIGN.md.
Nothing here is probed or built. No fun score anywhere (S596). Read for the game as built: CRITIC_PACK "Added S608" / "Added S609",
docs/ARTS_SCOPE_S601.md, docs/DEADTURN2_RESULT.md, and the live numbers in proto/mmaduel/engine (content_v16.json, effects.mjs, state.mjs).

## Prior research this follows
- ARTS_SCOPE_S601: main art + second art (Monster Train's two clans); a step that moves a whole FAMILY of cards shows, a +1 on one card
  does not (PROGRESS4: Heavy hands 58.0 pass, one card 48.3 fail); every edge stays OFF the crit (LOCK1A); real belts as gates (Q-406).
- DEADTURN2: a free hand swap let the grapplers draw strikes and broke identity (BJJ 56-60%). So mixing two arts must be PRICED.
  What is left of the dead turns is breath plus a hand full of answer cards - two of my threshold perks aim at exactly that.
- The engine today: land score = card + accuracy + mod2(speed); damage = card + mod2(power); takedown = card control + wrestling +
  mod2(power); ground and submissions = card + grappling + mod2(composure); mod2(v) = floor((v - 3) / 2); margin 2+ = a full
  result, 0-1 = partial. My formulas plug into these lines, so the 10 gates can be re-taken without a new engine.

## 0. New World, the facts I am translating (web search 8-9 Dec 2026; my words; where guides disagree I say so)
| Fact | Source | Confidence |
|---|---|---|
| Five attributes: Strength, Dexterity, Intelligence, Focus, Constitution. Four feed weapons; Constitution feeds health only and scales no weapon. | newworld.com "Character Progression"; mein-mmo.de attributes guide; Fextralife "Core Attributes" | agreed |
| Every 50 points in an attribute unlocks a fixed bonus (up to 300 in the guides read). The bonuses are RULES as often as numbers: Strength 50 = +5% light melee damage, 300 = melee attacks cannot be staggered; Dexterity 50 = +5% crit chance, 150 = cheaper dodges, 300 = a sure crit after a dodge roll once every 10 s; Constitution 50 = stronger health consumables. | Den of Geek, Fandom, Nerd Lodge, ProGameGuides via search | the scheme is agreed; exact perks differ by patch |
| Points come from levels (guides say 190 or 220 in all, by game version); returns shrink past about 100 in one attribute, and the official page names a soft cap. Since Season 10 gear no longer adds attribute points; they were folded into the level pool. | newworld.com; Icy Veins Season 10 notes; Fandom | totals disagree, the shape is agreed |
| A weapon scales with a primary attribute and often a secondary at a lower rate (sword: Strength 1.17 damage a point, Dexterity 0.85; spear the reverse; hammer and great axe Strength only). The secondary pays roughly two thirds to three quarters of the primary. | Fextralife "Strength"; mein-mmo.de | per-weapon numbers from one wiki; no official formula found |
| Each weapon has its own mastery level, earned by using that weapon, and TWO trees. Each tree holds three active abilities plus passives and ends in an "ultimate" passive. 19 points a weapon: you cannot fill both trees ("choose wisely"). | newworld.com; PCGamesN; Fextralife "Weapon Skills"; Icy Veins tree pages | agreed (one guide reads 19 a tree; the developers' "cannot unlock everything" supports 19 in all) |
| Two weapons equipped, three active abilities each (six in all), every ability on its own cooldown; you swap weapons in the fight. | Digital Trends / ProGameGuides via search | agreed |
| Equip load is the SUM of the armour you wear: light (under 13) = the most bonus damage (guides say +15% or +20%) and a roll; medium (13-23) = +10% and a hop; heavy = no damage bonus, the best protection, a short sidestep. | Fextralife "Weight"; StudioLoot; mein-mmo.de | bands agreed, the light bonus differs |
| Respec: attributes free to level 20, then coin; a weapon's trees free to mastery 10, then a second currency (Azoth). | wepc.com, game8, gamewatcher, mein-mmo.de | agreed (20 v 21 differs) |
What I take is the SHAPE: few attributes; a build is two tall ones; thresholds that change a rule; a weapon that reads two attributes
at two rates; two trees you cannot both fill; a few always-there abilities on cooldowns; a load you pay for; cheap early respec.
No name, text or number of theirs is used below.

---

## 1. ATTRIBUTES - five, 1 to 10
| Attribute | What it is in the cage | What every point does (all arts) |
|---|---|---|
| **POWER** | how hard he hits and drives | the engine's power = half(POWER): damage on the first hit of a strike, the drive on a takedown or throw |
| **SPEED** | hands and feet | the engine's speed = half(SPEED): the speed part of every land score, slips and step-aways |
| **GRIP** | holding a man: clinch, mat, cage | feeds the grappling arts (section 2); his sprawl and escape scores use half(GRIP) |
| **RING IQ** | seeing it coming | the engine's defense = half(RING IQ): parries, covers, answer cards; the Read rules below |
| **HEART** | engine and nerve | the engine's cardio and composure = half(HEART): breath back each turn, holding on under a submission, time spent rattled |
half(x) = x / 2 rounded up, so 1-10 maps onto the engine's 1-5. Accuracy, wrestling and grappling are no longer attributes: they are
the ART RATING of the card being played (section 2). Eight stats become five the player owns plus one number per art that he can see moving.

**Points.** A new fighter: every attribute at 2, plus 10 to place (20 in all; his first art offers a starter spread, one click).
+1 point per level; a won bout on the map = one level; level cap 12 (31 points). +1 at each belt or grade of his MAIN art after the
first (three in a run) = **34 at the end of a full run**. Cap 10 an attribute, floor 2. With 34: two at 10 leaves 4-4-6 for the
rest; one at 10 and two at 7 leaves 5-5. Nobody is tall in three.

**Thresholds at 4, 7 and 10.** Each is a rule the player can see happen, never "+3% something" (PROGRESS3/4: a small number on one
card does not show; a family, a breath step or a rule does). None touches the crit (LOCK1A).
| | at 4 | at 7 | at 10 |
|---|---|---|---|
| **POWER** | Heavy family: hooks, uppercuts, roundhouses, slams +1 damage | A landed card paid with Momentum also takes 1 breath off him | Sit-down shot: once a round, a SLOW strike ignores his Guard's per-hit cap (the pool still soaks what it holds) |
| **SPEED** | The first step each turn costs no breath | The off-range price (TEST 1.8: +1 breath, -2 hit) is waived once a turn | Once a round, one FAST card costs 0 strip points (still its breath) |
| **GRIP** | His first escape or stand-up each turn costs him 1 more breath | Ending your turn on top or with him on the cage: +1 Momentum, once a round | The referee waits one turn longer to stand you up, and your first submission try each round cannot be stopped by Basic Cover |
| **RING IQ** | Start each bout with 2 Reads (not 1) | Answer cards do not count toward the hand limit of 7 (at most 2 held free) | Once a round, a second answer in his turn without spending a Read |
| **HEART** | +1 breath back at every bell | Rattled, winded and gassed each end one turn sooner on you | Once a bout: a body or legs bar that would hit 0 stops at 1 (never the head; a KO stays a KO) |
RING IQ 7 and HEART 4 are aimed at what DEADTURN2 left open (no-attack turns from breath and from a hand clogged with answers).
GRIP 10 overlaps the Wrestler's Control and the BJJ Threat meters on purpose: the meters stay each art's free passive (section 3), the
threshold lets another art borrow a slice of that at a full 10-point price.

## 2. "WEAPONS" = THE ARTS
Each art reads a PRIMARY and a SECONDARY attribute. One number per art, shown on the build screen and on every card of that art:

**Art Rating R = (2 x primary + secondary) / 6, rounded down, kept between 1 and 5.**
(10 and 10 = 5; 10 and 4 = 4; 8 and 8 = 4; 7 and 4 = 3; 5 and 2 = 2; 2 and 2 = 1.) The secondary pays half the primary's rate - harsher
than the model's two thirds, because our scale is short and a 5 must cost both attributes.

| Art | Primary | Secondary | Its free passive (today's signature meter, or its like) | Bends one rule |
|---|---|---|---|---|
| Boxing | SPEED | POWER | Combo chain | hands only; the best answers to punches |
| Kickboxing (Dutch) | POWER | SPEED | Chop | kicks from where hands cannot reach |
| Muay Thai | POWER | HEART | Wear (clinch knees and elbows cost him breath) | strikes inside the clinch |
| Wrestling | GRIP | HEART | Control | takedowns and the ride |
| BJJ | RING IQ | GRIP | Submission threat | attacks from his back |
| Judo | GRIP | SPEED | Off-balance (a stopped throw still moves him one range) | throws from the clinch, no shot needed |
| Sambo | GRIP | POWER | Leg hunt (leg locks count on the legs bar too) | throws into leg locks |
| Karate | SPEED | RING IQ | In-and-out (a landed FAST strike may step you back one range free, once a turn) | hit and leave |
The other arts of ARTS_SCOPE's fourteen take a pair from the same table when their decks are built; no two arts share both letters in the
same order, and every attribute is some art's primary. HEART is a primary for none (it is everyone's second or third pick, as
Constitution is in the model).

**How a card of art A scales** (the engine lines, with R in place of the old stat):
- A STRIKE: land score = card hit bonus + R + mod2(half(SPEED)); damage = card damage + mod2(half(POWER)) on the first hit.
- A TAKEDOWN / CLINCH entry / THROW: control = card control + R + mod2(half(POWER)).
- A GROUND move or SUBMISSION: control = card control + R + mod2(half(HEART)).
- BREATH: a card played at R 1 costs +1 breath ("not his art"); at R 5 the first card of that art each turn costs 1 less (never under 1).
- An ANSWER card of art A: its stop strength + mod2(R) on top of the defence it uses today.
- The hit % the player sees is the same odds read-out as today, made from these scores.

**Three worked cards** (card numbers from content_v16.json).
1. *Cross* (Boxing; hit bonus 1, damage 3, 2 breath).
   - Fighter A: SPEED 10, POWER 8 -> Boxing R 4. Land = 1 + 4 + mod2(5) = **6**; damage = 3 + mod2(4) = **3**; 2 breath. (Today's Pressure Boxer: 1 + 4 + 0 = 5, damage 3.)
   - Fighter B, a wrestler who took Boxing second: SPEED 3, POWER 8 -> R (6 + 8) / 6 = 2. Land = 1 + 2 + mod2(2) = **2**; damage **3**; 2 breath. Same card, four points of land score apart: his cross is a heavy one that often misses.
2. *Double Leg* (Wrestling; control 3, 4 breath, 2 points).
   - GRIP 10, HEART 9, POWER 8 -> R (20 + 9) / 6 = 4. Control = 3 + 4 + mod2(4) = **7**. (Today's Chain Wrestler: 3 + 5 + 0 = 8 - a 5 now needs GRIP 10 and HEART 10.)
   - The boxer above with GRIP 4, HEART 6 -> R (8 + 6) / 6 = 2: control = 3 + 2 + 0 = **5**, and against a sprawl (strength 2 + half(GRIP)) from a real wrestler it is a coin he should not flip.
3. *Armbar* (BJJ; control 2, progress 1, 3 breath).
   - RING IQ 10, GRIP 8, HEART 6 -> R (20 + 8) / 6 = 4. Control = 2 + 4 + mod2(3) = **6**.
   - A wrestler with RING IQ 4, GRIP 10 who took BJJ second -> R (8 + 10) / 6 = 3: control = 2 + 3 + mod2(5) = **6** with HEART 9. He can hold a submission as a threat - at the price of the points he did not put in POWER.
The first instrument job is a RE-FIT: write today's four fighters as 34-point builds (Boxer about POWER 8 / SPEED 9 / GRIP 3 / IQ 6 /
HEART 6 ...), run the 10 gates, and move the budget (32-36) until all four sit within 1.5 points of today's win rates. The budget
number comes from that fit, not from me.

## 3. SKILL TREES - two an art, 9 nodes each, 10 points an art at most
- MASTERY is per art. 1 mastery point: for each won bout, to the art whose cards he played most in it; +1 at a Gym stop (his pick);
  +1 for beating a Tough fighter. A full run gives about 13: e.g. 10 in the main art and 3 in the second.
- A tree = 3 rows x 3 nodes: in each row one **signature card** (section 4) and two **passives**, then a **capstone** under the tree.
  18 nodes and 2 capstones an art, 10 points: nobody owns both trees. A capstone needs 6 nodes in ITS tree and the art's top
  grade, so there is only ever one capstone an art.
- Row 1 is open at the first grade (white belt / novice), row 2 at the second, row 3 at the third, the capstone at the fourth. The
  grades are each art's real ladder (BJJ white-blue-purple-brown; judo and karate kyu to dan; boxing and wrestling have no belts, so
  novice - open class - national - master of sport style licences). A grade is won at a GRADING stop on the map (section 6).
- A SECOND art stops at row 2 and at 4 points. That and the split attributes are its price (DEADTURN2: unpriced mixing broke identity).
- What a node can be: **a new card** for the deck, **an upgrade to a whole family** of his cards, **a passive rule**, or **a signature card**.

**BOXING, drawn in full** (S = signature card, P = passive; cd = cooldown in his own turns)
```
                 WALK HIM DOWN (pressure)                       MAKE HIM MISS (counter-punching)
 Row 1   S  Double Jab - 1 pt, 1 breath, cd 2: two            S  Pull Counter - an ANSWER, cd 3: stops a head
 (novice)   light head hits; the 2nd lands = he cannot           punch; a full stop hits back for 3 (his cross)
            step back next turn                               P  Shoulder Roll: Basic Cover's Guard +1 point
         P  Cut the Ring: your Step In also moves him            against punches
            one step toward the cage                          P  Eyes Open: a full stop with a boxing answer
         P  Bodywork: body punches +1 damage (family)            earns a Read (once a round)
 Row 2   S  Liver Shot - 1 pt, 2 breath, cd 4: body hook;     S  Check Hook - 1 pt, 2 breath, cd 3: a hook that
 (open      lands = winded, and he gets 1 less breath            also steps you out one range; +2 land if he
  class)    back next turn                                       stepped in on his last turn
         P  Heavy Chain: Combo chain holds 4 links, the       P  Make Him Pay: after a full stop your first
            4th pays +1 breath damage, not head damage           punch next turn costs 0 breath
         P  Smother: at CLOSE his kicks cost him 1 more       P  Feint Master: an unbitten feint also takes
            breath                                               1 point off his Guard next turn
 Row 3   S  Rally - 2 pt, 4 breath, 2 Momentum, cd 5:         S  Counter Cross - an ANSWER after a Read, cd 5:
 (national) three hooks head-body-head at CLOSE; each             sure stop of any strike and a cross back
            needs the one before to land                         with +2 land score on your next turn too
         P  Second Wind: once a bout, at 0 breath on          P  Slick: the first punch thrown at you each
            your own turn, gain 3                                 round has -1 land score
         P  Inside Man: your jab and cross reach CLOSE        P  Long Night: at each bell +1 Read if he
            with no off-range price                               missed you more times than he hit you
 Capstone   FINISHER - once a bout, 3 Momentum, 3 pt:            MATADOR - once a bout: for one whole turn of
 (master)   against a rattled man or one on the cage,            his, every strike he throws is answered as if
            Cross + Hook + Uppercut as ONE card; his             Read; each one stopped hits back for 2
            one answer stops only the first of them
```
Counts: 6 signature cards (3 a tree), 12 passives, 2 capstones; 10 points; one capstone. A pressure boxer who goes 7 deep (two rows,
6 nodes + the capstone) has 3 left for Make Him Miss row 1 - the model's "main tree and a dip".

**The other arts' two trees (named; same 9 + 1 shape):** Kickboxing: *Chop Him Down* (legs, range) / *Head Hunter* (high kicks,
set-ups). Muay Thai: *The Plum* (clinch knees and elbows) / *The Wall* (checks, teeps, long guard). Wrestling: *Chain Shots*
(takedown after takedown) / *The Ride* (top pressure, ground strikes, cage). BJJ: *The Trap* (guard, sweeps, submissions from the
back) / *The Pass* (top game, pass to mount, chokes). Judo: *Big Throws* / *Grip Fight*. Sambo: *Leg Hunter* / *Casting Throws*.
Karate: *Blitz* / *Ghost*.

## 4. ABILITIES - signature cards
A **signature card** is the active ability: it is NOT in the deck. It sits in a slot beside the hand, always there, so the fighter
always has his own move. Playing it costs strip points and breath like any card, then it turns face down for its **cooldown,
counted in his own turns** (2 to 5). The bell takes 1 off every cooldown.
- **Three slots**: two for the main art, one free (second art or main). Picked on the build screen from the signatures his trees
  hold; changed only between bouts.
- **Both men's slots are in view.** His signatures show face up with "ready in N". That is a read the player gets for free: "his
  Liver Shot is back next turn - keep the body answer". (ARTS_SCOPE's Threat rings, built into the ability itself.)
- A signature is still hidden on his strip as a ? like any card; the slot only says it CAN come.
- At most one signature a turn (two would be a fixed plan); a signature answer uses the turn's one answer.
- The **capstone** is the ultimate: once a bout, costs 3 Momentum, takes no slot.
- Cooldown ranges: light signature (row 1) cd 2-3, row 2 cd 3-4, row 3 cd 5. A round has few enough turns that a row-3 card is
  about once a round.
Examples beyond boxing: *Blast Double* (Wrestling, 2 pt, 4 breath, cd 4: a double leg with +2 control if he threw a kick last
turn); *Low-Low-High* (Kickboxing, 2 pt, 4 breath, cd 4: two low kicks then a head kick that gets +1 land for each low kick that
landed); *Snap Triangle* (BJJ, 1 pt, 3 breath, cd 4: from his back, after HE strikes into the guard: a triangle try at +2);
*Foot Sweep* (Judo, 1 pt, 1 breath, cd 2: in the clinch, he lands in half guard under you; fails = nothing lost).

## 5. BUILDS
**The load (the model's armour weight).** The load is the size of the deck he carries, the sum of what he equipped:
LEAN up to 15 cards: nothing added (his cards come round fastest - that is its pay). FULL 16-19: hand limit 8. HEAVY 20-22: +2
on each health bar, steps cost +1 breath. One line on the build screen. It gives a reason not to strip the deck to nothing (the THIN
picker of DECKPICK1) and is the first thing I would cut if its probe is flat.

| | **1. The Stay-Up Slugger** | **2. The Hammer** | **3. The Quiet Trap** |
|---|---|---|---|
| Arts | Boxing (Walk Him Down, capstone Finisher) + Wrestling second (The Ride row 1 only for the sprawl upgrade) | Wrestling (The Ride, capstone) + Muay Thai second (The Plum rows 1-2) | BJJ (The Trap, capstone) + Karate second (Ghost rows 1-2) |
| Attributes (34) | SPEED 10, POWER 9, HEART 6, RING IQ 5, GRIP 4 | GRIP 10, HEART 9, POWER 8, RING IQ 4, SPEED 3 | RING IQ 10, GRIP 8, SPEED 7, HEART 6, POWER 3 |
| Ratings | Boxing 4, Wrestling 2 | Wrestling 4, Muay Thai 4 | BJJ 4, Karate 4 |
| Thresholds | SPEED 4-7-10, POWER 4-7, HEART 4, GRIP 4, RING IQ 4 | GRIP 4-7-10, HEART 4-7, POWER 4-7, RING IQ 4 | RING IQ 4-7-10, GRIP 4-7, SPEED 4-7, HEART 4 |
| Signatures | Double Jab, Liver Shot, Rally | Blast Double, a ground-and-pound signature, a clinch knee | Snap Triangle, a sweep, a Karate step-out counter |
| Deck (load) | 17 FULL: jabs, crosses, hooks, body jabs, step in, feints, 2 sprawls, parry, slip | 20 HEAVY: single and double legs, cage cut, passes, ground strikes, clinch entry, knees, body shell | 15 LEAN: pull guard, armbar, triangle, sweeps, hip escapes, 2 fast straight punches, slip, parry |
| The plan | cut the cage, body first, the Rally when he is winded | clinch on the cage, take him down, ride and hit, bank Control and rounds | make him miss, pull him in, three Reads a bout turned into stops and a tap |
| The weakness it keeps | on his back he has Wrestling 2 and no escape cards: one clean takedown can cost the round; no check for low kicks | SPEED 3: at LONG he reaches nothing, his strikes land score is the worst in the field, one Read a bout; a kicker who keeps range chops him | POWER 3: he cannot knock anyone out; if nobody comes into his guard he loses rounds on the cards; a patient wrestler in The Ride who never throws into the guard starves Snap Triangle |

**How one build is stopped from beating all (the balance plan).**
1. The budget: 34 points cannot make three tall attributes, and an art's 5 needs both of its attributes at 10.
2. Every perk is a once-a-turn / once-a-round / once-a-bout rule or a +1 on a family; nothing multiplies and nothing touches the crit.
3. Second art capped (row 2, 4 points, one slot) and paid in attributes.
4. Opponents on the map are builds made by the same rules at the same budget for their depth (section 6) - the house never fights with numbers the player cannot have.
5. **A build search on the instrument, as a new gate (S600: a bar must search).** Enumerate attribute spreads in steps of 2 (2-4-6-8-10, sum 34: about 200), x art pair x main tree = a grid of a few thousand; screen each with 40 bouts against a FIELD of 12 reference builds (the four re-fitted fighters, the three above, five house builds), then the top 30 at 400 bouts. Gates: no build above 58% against the field; the top build has at least two reference builds it loses to (under 45%); each attribute is the highest one in at least 3 of the top 30 (no dump attribute, no must-have); a two-art build and a one-art build both sit in the top 10; plus the 10 release gates on the re-fitted four.
6. The best FIXED plan per reference build still at or under 60% (signature cards are the new risk here: always in hand).

**Respec.** Free and unlimited until level 4 (the Local stops): the player is meant to try things. After that only at a Coach stop:
attributes all back for cash (the price doubles each time in a run: $200, $400, $800 of run cash); one art's trees back for 1 mastery
point lost. Never inside a tournament bracket. Signature slots and the deck's load can be changed free before any bout.

## 6. THE GAUNTLET MAP
A route left to right, four LOCATIONS, three or four stops each, two or three lanes to choose from at every step; the next two
columns are always in view, with each bout stop showing the man's flag, art and one line of his build. About 14 stops a run, 10-11
bouts. The rules twist is DATA on the ruleset (ARTS_SCOPE: "the ruleset is data, not code").
| Location | Twist | Who is there |
|---|---|---|
| 1 LOCAL HALL | a small ring: the cage rules start one step sooner; 2 rounds | one-art novices, 20-23 points, LEARNER bot on the first |
| 2 REGIONAL SHOW (pick one of two nights) | STRIKERS' NIGHT: stand-ups after one idle turn on the ground - or - GRAPPLERS' NIGHT: no stand-ups at all | 24-27 points, row-1 trees, one signature |
| 3 NATIONAL TOURNAMENT | a bracket: quarter, semi and final on one night; half of the damage taken and all the breath come back between bouts; no stops in between | 28-31 points, two arts appear, two signatures |
| 4 OVERSEAS CARD (pick one of three) | JAPAN: a ring with ropes, soccer kicks legal on the ground - THAILAND: clinch strikes score double with the judges, 5 rounds - BRAZIL: the ground is never stood up and a submission try scores a point | 32-34 points, row 3, the CHAMPION has his capstone and 36 points |

Stops and what each gives:
| Stop | What happens | Gain |
|---|---|---|
| BOUT | a normal bout | 1 level (+1 attribute point), 1 mastery point (the art played most), cash, pick 1 of 3 cards |
| TOUGH FIGHTER (optional lane) | a man at +3 points with a signature a row above the location's | the same + 1 extra mastery point + a rare card or a signature of his art for the free slot |
| GYM | one drill, his pick: +1 mastery in an art, OR upgrade one card family, OR learn the first card of a NEW art (this is where the second art starts) | as picked |
| COACH / SHOP | remove a card (cash), buy one of 3 cards, respec | - |
| SPARRING | a no-stakes bout against a named art; damage does not carry | win or lose: one card from HIS deck offered, and his art's answer card; a win also +1 Read at the start of the next bout |
| GRADING | a test bout under the ART'S OWN rules (a boxing bout, a grappling match) against an examiner | the next belt or grade: +1 attribute point, opens the next tree row |
| REST | the corner | heals carried tournament damage, re-slot signatures, one free deck change |
| CHAMPION | the last stop | the run; his capstone is shown from the first stop so the build can be made to answer it |
```
 LOCAL HALL              REGIONAL SHOW                NATIONAL TOURNAMENT        OVERSEAS CARD
                    .-- Gym ---- Bout (Strikers') --.                         .-- Japan: Bout -- Rest --.
 Bout -- Bout --+--|                                 +-- Grading -- QF-SF-F --+-- Thailand: Tough -- Gym -+-- CHAMPION
   \            |   '-- Spar --- Bout (Grapplers') -'        |                '-- Brazil: Bout -- Coach -'
    '- Tough ---'        \-- Coach -- Tough -------/         '-- Rest (only if you skipped the Tough lane)
```
The route is a build choice: The Hammer takes Grapplers' Night and Brazil; the Slugger takes Strikers' Night and must decide whether
Thailand's five rounds suit HEART 6. Opponent points by depth: stop n has about 19 + n (Tough +3), so the player, who is at 20 + wins
+ belts, is level with ordinary men and behind Tough ones unless he took the gym and grading stops.

## 7. WHAT THE PLAYER SEES
- **BUILD screen (the fighter's page).** His painted fighter in the middle. Left: five attribute bars 1-10 with ticks at 4 / 7 / 10;
  a lit tick shows its rule in four words, the next unlit tick shows what it would give; + and - on unspent points and CONFIRM.
  Right: his two arts as two cards, each with its Art Rating 1-5 as pips and "SPEED + POWER" under it; raising an attribute moves
  the pips live. Bottom: the three signature slots and the deck's load (LEAN / FULL / HEAVY). Hover shows the numbers; no sentence
  on the page explains a formula. After a point is spent the page itself shows was -> now with NEW on what changed (S545).
- **TREE screen (one art).** Two columns of three rows under two paintings (the two ways to fight the art); nodes are small cards -
  a signature card looks like a card, a passive is a round stamp; locked rows show the belt that opens them; the capstone sits under
  each column. Points left on top. One click takes a node; UNDO until he leaves the page.
- **MAP.** A painted route across the four locations, his fighter's token on it, the next two columns readable; each bout stop is a
  flag + art icon + one line ("Dutch kickboxer, chops legs"); each location's twist is one line on its banner. Clicking a stop is the
  only action. Rewards are a scene with cards (S544), never a table.
- **In the bout:** the three signature slots beside the hand for both men with "ready in N"; nothing else new on the HUD.

## 8. RISKS, and what I would cut first
1. **Numbers bury the player.** Five bars, two ratings, 18 nodes, three slots, a load. Guard: he never sees a formula, only pips
   and was -> now; the first run opens with a starter spread and one tree row; one new thing per location (Local = attributes,
   Regional = tree and signatures, National = second art, Overseas = capstone).
2. **Signature cards make a fixed plan** (always in hand = the same turn every turn). Guard: cooldowns, one a turn, the fixed-plan
   gate; if it fails, signatures go INTO the deck as cards that return to the hand after their cooldown.
3. **A dump attribute or a must-have** (HEART is the candidate for must-have, RING IQ 7 for too good). Guard: build-search gate 5.
4. **Mixing arts repeats DEADTURN2's identity break.** Guard: the second-art caps; gate "a pure build in the top 10".
5. **Snowball**: win -> points -> win. Guard: opponents scale with the stop; a level only per map bout; cap 12.
6. **The re-fit fails**: eight stats into five may not reproduce today's balanced four. Then keep GRIP split in two (six attributes)
   before touching the gates.
7. **Build size for the bots**: the LOOKAHEAD bot must price signatures and thresholds or the instrument reads nothing.
Cut order if it must shrink: the load -> location twists down to one per location -> the second art's tree (keep its cards) ->
thresholds at 10 -> capstones. NOT cut: five attributes, art ratings, two trees, signature slots, the map with choices.

## Feedback loops (required)
| Loop | Feeds back? | Cap |
|---|---|---|
| win -> level -> attribute point -> stronger -> more wins | yes | opponents are 19 + stop number; one level per map bout; level cap 12; 34 points in all; 10 an attribute |
| play an art -> mastery -> better cards of that art -> play it more | yes | 10 points an art, 4 in a second art; one mastery point a bout however many cards were played; rows gated by belts, belts by Grading stops on the map |
| attribute -> Art Rating -> lands more -> Momentum -> power cards -> lands more | yes, inside a bout | Momentum cap 3 (unchanged); rating capped at 5 and rounded down; GRIP 7's Momentum once a round |
| RING IQ -> Reads -> sure stops -> (Eyes Open, Long Night) more Reads | yes | Reads held at most 3 (unchanged); each earner once a round |
| signature always in hand -> same opening every turn -> wins -> nothing grows | no growth, but a fixed-plan risk | cooldowns 2-5, one a turn, the fixed-plan gate at 60% |
| HEART / Second Wind -> more breath -> more cards a turn -> more damage | one-way | strip stays 3 places and 3 points; +1 at the bell only; Second Wind once a bout |
| thin deck -> signatures and best cards every turn -> wins -> cash -> more removals | yes | the load pays the bigger deck; removal price rises as today |
| Tough lane -> extra mastery -> stronger -> Tough lane is easier | yes | Tough = +3 points over the stop; at most one Tough stop a location; damage carries inside the tournament |
| cash -> respec -> the best build for the next twist -> wins -> cash | yes | price doubles each respec; none inside a bracket; none after the Overseas pick |
One-rep trial before any full probe: one run by the GREEDY picker with a build that puts every point in its art's primary, reading
each loop's counter (points, mastery, Momentum a bout, Reads a bout, signature plays a bout, removals); a full probe only if no
counter runs past its cap.

## 9. My own score, DEPTH only
**7.5 / 10.** It gives three layers of choice that pull against each other (two tall attributes v thresholds elsewhere; one tree
deep v a dip; a second art v a pure 5), a route that is itself a build choice, and abilities that add to what the opponent can read.
It is unmeasured, and two parts are guesses: the eight-to-five re-fit and whether always-in-hand signatures survive the fixed-plan gate.
What would take it to 10, most important first:
1. Run the re-fit and the build search (section 5, gate 5) and publish the top-30 table: depth is proven only when at least 8
   different attribute spreads and both pure and mixed builds sit in it.
2. Draw all sixteen trees (eight arts x two) at the boxing tree's detail and check every signature against a named answer card -
   each ability must have one clean answer and one wrong answer that looks right.
3. Give each art PAIR one shared node (Boxing + Wrestling: "a stopped takedown gives a free punch"; BJJ + Karate: "a missed strike
   on you may be answered by a guard pull") so a pair is more than two halves - 28 pairs, built only for the pairs the search shows are played.
4. Make the champion a real build puzzle: three champions drawn per run seed, each beaten by a different build, shown from stop 1.
5. Tie thresholds to the existing statuses with a visible counter-play each (POWER 10 v a zone Guard; SPEED 10 v a Read), and
   prove on the instrument that each threshold moves its owner's win rate 2-5 points - no more, none less.
6. A second-run layer: what carries over (a belt kept, one signature kept), so run 2 starts with a different question.
7. Location twists measured one by one against each reference build (no twist may move any build more than 8 points).
