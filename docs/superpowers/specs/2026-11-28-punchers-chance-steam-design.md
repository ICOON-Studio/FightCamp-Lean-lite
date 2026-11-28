# Puncher's Chance - the Steam game: design (S578, 2026-11-28)

Status: DRAFT v2 (a first critic round's changes folded in; ops/research/PCCRIT1_A.md, PCCRIT1_B.md). Not yet shown to
the owner.
Inputs: ops/research/PCSTEAM1_DOLA.md, ops/research/PCSTEAM1_ZIVA.md, docs/MMCPLAY1_RESULT.md,
ops/research/PCVIEW1_CLAUDE.md, the owner's S576 idea (memory project_s576_limb_script_idea), S577 seat bouts r27L-r31L,
the rules engine proto/octagon/engine.mjs + limb_mode.mjs (v0.577.8), the pages proto/twohands/fight.html and limb.html.
The owner said "Just write it" (S578) instead of answering design questions: every call not quoted from him below is marked
CLAUDE'S CALL.

## 1. Intent

The owner (S577): Puncher's Chance becomes its OWN game for Steam - "make it a real game for steam" - and "i only want to
focus on the main fight first". His core idea (S576): "fight starts player selects the part of the body he wants to use,
then options (cards) of what is available to do with that limb ... plan goes to the strip then it resolves as a card
battle", "Any time you have 2 actions you can roll the play and opponent will also plays his 2 actions", aiming at "quick
deeper and i think more fun". He allowed the whole scope on paper ("its ok for now to have the full scope") so the fight's
balance knows what the game around it will add, but only the fight is built and balanced now.

What makes it special: a boxing fight you SCRIPT two moments at a time - where your feet go, which way your body leans,
what one hand does - against a man scripting his at the same time, then watch both scripts collide in the ring. Every
exchange says in plain words which rule decided it. It is a mind game about distance and timing, not a dice game and not a
deck you shuffle.

## 2. Goals, non-goals, anti-goals

GOALS (in order)
1. The fight alone is worth playing: seats rate BALANCE 7+ for every style first (owner S574: "rate the balance and stop
   judging the fun"), then DEPTH 8+ and FUN 8+ from two fresh critics (CLAUDE.md "mechanics need 8 to stay").
2. A bout takes 5-8 minutes; a roll (plan + watch) under 40 seconds.
3. A new player understands why he lost an exchange from the screen alone (clarity 7+ from seats).
4. The whole game around the fight is designed (section 6) so nothing built now has to be torn up later.

NON-GOALS NOW: the career, camp, ladder, coach, injuries between fights, upgrades, kickboxing as a discipline, online
ranked, the grid ring (it is a measured option, section 5). Art beyond today's rendered fighters.

ANTI-GOALS (a failure even if it works)
- A solved fight: one safe line (Guard + Guard, the counter every roll, the feint loop) that wins without reading him.
- A spreadsheet: rows of numbers as the main content, text on or near the fighters (owner S562: "do not put text or
  anything near the fighters"), words where an arrow would do (owner S575).
- An action that does nothing without the screen saying why (S577: 8% of actions fizzled silently before limbBoth).
- Many clicks that are not decisions (MMC: 3-5 clicks a turn, 2-4 of them empty).
- Content on the fight before the fight is balanced (Dola: "nothing new enters the fight loop until we hit 8/10").

## 3. Constraints

- ONE rules engine: proto/octagon/engine.mjs + limb_mode.mjs (pure, no DOM). The page and the bots call it; no copy rules.
- Every rule change is a TUNE switch: OFF -> bots (proto/octagon/limb_sim.mjs, every fighter 42-58%, n=200 x 3 seeds)
  -> ON between seat bouts, never during one (a seat bout reads the live files).
- Seats this month: Dola, Ziva (paid until 2026-12-19, then its free model), Claude console workers, Ludo (assets, paid
  to ~2026-12-11), Arena only for code/measures (daily limit; never for search). Grok bots out of quota.
- Every playtest verdict: balance, fun, depth, clarity + bugs each with a fix, build 1-10, up to three ideas (S577).
- Page rules: version + changelog line for every visible change (proto/twohands/version.js); fits a 1920x1080 screen;
  one fixed camera, blue always south; nothing near the fighters; plain words; arrows for steps.
- Windows PC, Steam later: the page is the prototype; the Steam build's engine (web wrapper or Godot) is decided after the
  fight passes (section 8, CLAUDE'S CALL).

## 4. THE FIGHT (build this)

### 4.1 Bout shape (as today)
Three rounds of six exchanges. A ROLL = two exchanges: both men plan two ACTIONS blind, press ROLL, both actions play one
after the other. So three rolls a round, nine a bout. Ends by KO (head health 0), TKO (the engine's stoppage rules) or the
judges (rounds scored, as engine.mjs does). The bell between rounds: momentum resets, a stagger clears, the corner screen.

### 4.2 One action = feet + lean + one hand (owner S576, built) - as the code does it today
- FEET: Stay, Step In, Step Out (preset spots only - owner S576 "no drag"). Both men's steps happen first, together; in
  and out cancel. A step out costs one room to the ropes (0-3) unless he also steps back, and 1 momentum; at 0 room you
  cannot step out.
- LEAN: Forward (+1 momentum, on any card), None, Back (-1 momentum; a feint is +1 faster, a Guard/Breathe +1 stamina).
- HAND: one card from the fighter's WHOLE move list (his style's punches, counters and feints) or Guard (block 3) or
  Breathe (+3 stamina if not hit). Guard and Breathe cost 1 at Long. Stamina is the only limit.
- The hand lands only where it reaches after BOTH men's steps; else "out of range" is said in the exchange line.
- Per roll: POWER (hard: +1 damage, +1 stamina, -1 speed; attacks only) and COMMIT (needs momentum 1+; the second punch
  +1 speed +1 damage; if the first does not land, the second does not happen; no Guard in a committed roll).
- The clash: the faster card lands first. Speed = card speed + the ONE highest bonus (capOne: the Lead, IQ, the style's
  bonus); on equal speed the faster hands win (PROFILES.reach = hand speed x 10 + reach), then reach.
- Counters get today: +2 on a man stepping in or leaning forward (counter style, limbCtrIn), +1 if his momentum is 2+,
  +1 at IQ 7+, half the power bonus. A 9-damage counter has been seen (PCCRIT1 critic A).

### 4.3 THE READ: the opponent you can read (new - both critics' first change)
The fight is two blind picks; without something to read him by, it is "a coin with good art" (critic B). Three sources:
- HIS HABITS: every opponent has two or three written habits ("steps in when he is tired", "body hook after a jab",
  "guards after he is hit") that his bot really follows at a stated rate (start: 60%). At each bell he may drop one and
  take another (one in three). In the career, a habit is shown once you have scouted him (camp, 6.3) or after it has shown
  twice in the bout. This IS the single-player opponent: not dice, not a fixed pattern - a man with habits that you learn.
- THE LEAD SHOWS HIS FIRST COLOUR: the man who holds the Lead at the start of a roll sees the colour of the other's first
  action (red = attack or feint, blue = counter or guard/breathe) after the other has sealed. Built as limbTell for won
  tells; here the Lead earns it every roll. The Lead becomes the thing both men fight for.
- THE BOUT SO FAR: one tile per roll at the top of the screen with both men's card colours.
The bots get a READER (a bot that reads the Lead colour and habits) so the bars below can price it.

### 4.4 The fight changes to measure (v2, after PCCRIT1)
Each is a switch, OFF -> bots -> ON between seat bouts; kept only if the bars of 4.7 hold and the seats say it helped.
Order = expected value (CLAUDE'S CALL). v1's F1 (pressing tax), F2 (Off rhythm) and F3's repeat rule are DROPPED: critic A
showed F2 fed the feint loop it named, F1 taxed the whole Pressure style and rewarded losing the Lead, and "not the same
counter twice" does nothing to a man holding three counters.

F1. THE FEINT COSTS AND CAN BE WASTED. Every feint costs at least 1 stamina (Twitch and Read cost 0 today). A feint that
    meets Breathe or a man with no hand is wasted: -1 stamina more, no Lead, no tell. Problem: the 0-stamina feint that
    beats Guard, Breathe and Counter and carries a tell (every top seat since S567).
F2. THE COUNTER IS CAPPED. A counter's damage with every bonus it gets (4.2) is at most 6; the step-in bonus drops from +2
    to +1. Problem: the 9-damage counter; counter-only with no reading wins 39% (45-50% for out-fighters) on the bots.
F3. THE SAME CARD AGAIN COSTS MORE (limbRepeat, built, OFF, widened to every attack card): throwing the card you threw in
    your last action costs +1 stamina. Problem: spam of the best cheap card, without taxing a pressure fighter who mixes.
F4. MOMENTUM IS REACHABLE AND WORTH SOMETHING. Momentum 2+: +1 damage (today); momentum 3: +1 speed; a clean head hit
    taken at 2+ drops yours to 0 (clean = lands with no Guard on it). Momentum stays through a Step Out that did not happen
    (bug fix, 4.8). Target on the bots: average momentum 1.2+ (today 0.53) and 2+ commits a bout (today 0.5).
F5. THE LEAN DEFENDS (critic B; probe first). Lean Back: a straight head punch thrown at its longest range falls short.
    Lean Forward: a head hook passes over, but uppercuts and body punches do +1 to you. If the bots cannot hold the bars
    with it, the lean row goes and the card carries the lean.
F6. THE LINK BETWEEN THE TWO ACTIONS is a three-way choice drawn between the slots (replaces the COMMIT checkbox):
    FOLLOW UP (today's commit), COVER (if action 1 was hit, action 2 becomes a block-2 Guard and costs 1 stamina), AS
    WRITTEN. Problem: action 2 is a guess on a guess; the dead COMMIT switch.
F7. HARD IS PER CARD: click a card twice to throw it hard; it shows on the reveal as a loading pose (a body tell, never
    words near the men). Problem: one roll-wide switch for two different punches, ignored by testers.
F8. THE YO-YO IS CLOSED (critic B's solved line: Step Out + Guard, then Step In + fast straight, repeat). A Guard that
    blocks nothing gives no stamina back; the yo-yo is one of the fixed-line bots that must stay under 40% (4.7).
LATER, NOT IN PHASE 1: plan blind when you were caught (MMC lesson 3); body zones (BUILD1) - their slot is the injury
system (6.4).

### 4.5 The fight screen (fight.html's look + limb.html's planning) - one 1920x1080 screen
Critic B drew it: ops/research/pccrit1/B_10.png is the target picture (and A_10.png beside it).
- TOP BAR: round, one tile per roll so far (both men's colours), the judges' score, the clock (online only), version.
- LEFT PANEL (you) / RIGHT PANEL (him): head, body, stamina as round gauges; momentum pips with what they give now
  ("+1 damage"); room to the ropes; the Lead; statuses. His panel adds: the cards he can afford now (the rest struck
  out) and HIS HABITS once known.
- CENTRE: the ring, big, one fixed camera, the two men at their range. Nothing on or beside them. The ring corner badge
  holds the range and the room to the ropes.
- PLAN BAR: YOUR 2 ACTIONS | the link (F6) between them | the last exchange's rule line | HIS 2 ACTIONS face down (the
  Lead colour on his first when you hold it). Each of your slots: one feet arrow (owner S575), the lean icon, the card,
  and THREE REACH DOTS - where it lands if he stays / steps in / steps out (critic A; v1's one colour could not hold it).
- MOVE LIST: feet and lean rows, then the cards (name, damage, speed as NOW speed on every card, stamina, range L M C);
  a card he cannot afford or reach greyed with the reason on hover. Lean defaults to None (no click needed). No "no
  hand" card: Guard is always there. Beside ROLL: what the roll costs out of your stamina. Keys for everything; R
  repeats your last plan.
- ROLL: exchange 1 turns over, the men play it, the rule line ("faster hands win the tie"), then exchange 2. A landed big
  shot (4+, a knockdown) gets a 1.5 s push-in and a short hit-stop.
- THE BELL: the round card (score, the three exchanges that decided it, his habit change if seen). Replay round.
- First bout ever: a guided first roll, then it lets go. The fighter pickers live in the Exhibition menu, not the fight.

### 4.6 Fighters in the fight (as today)
The middleweight pool (fighters_v4.mjs: Silk, Metronome, Long Night = out-fighters; Iron, Truck, Body Shop = pressure;
Ghost, Snapshot = counter-punchers) with attributes power, speed, reach, chin, body, cardio, IQ (42 points). Weight classes
exist in the data and wait for the career.

### 4.7 Balance bars (the fight passes when)
- THE INSTRUMENT FIRST (critic A): limb_sim prints a matchup table; FIXED-LINE BOTS - counter-only, feint-only, Twitch
  feint then Pull Counter, the yo-yo, always-lean-forward, jab spam - each must win under 40% against the mixed bots; a
  READER bot (Lead colour + habits) must beat the mixed bot by 5+ points (reading pays) but not 15+ (reading is not all).
- Bots: every fighter 42-58% over all opponents, n=200 x 3 seeds; no matchup above 62% (today Snapshot v Long Night 63%);
  fizzles under 3%; average momentum 1.2+; KO/TKO share watched, not gated (agents finish far more than bots - S571).
- Seats: two bouts per style pair (non-mirror) across Dola, Ziva and a Claude worker; every style balance 7+ from every
  seat; no seat names one card or plan as always right.
- Then two fresh critics (one reads the code): DEPTH 8+ and FUN 8+, each with its 10/10 list and drawing.

### 4.8 Defects found by critic A (FIXED in v0.578.1; bots 45-54% on 3 seeds after)
- A step out that does not happen (fizzled at Long, or with Guard / no hand) still costs ring room and momentum: roll()
  reads the plan, not what happened.
- Three style bonuses test `F.prof === 'out'/'press'`, but a pool fighter's prof is his id ('silk'): the out-fighter's
  +1 at Long, the Pressure hook bonus and the step-out discount never fire.
- The tie line says "wins it on reach" where hand speed decided (NOT yet fixed: a page word change, phase 2).

## 5. The ring view (the owner's idea, a measured option)
Owner S577: "what if we make it look like traditional isometric turn based with graded floor ?" then "yes sideways too,
like real ring movement, also we will try a zoomed-in top down view but need research". PCVIEW1_CLAUDE.md: Into the Breach
(93% of 12,771) reads best on a small fixed isometric board; impact comes from close-ups. Ludo mockups: ops/previews/s578_view
(board question Q-S294-353: isometric, top-down or both in the greybox).

What it would change in the rules (CLAUDE'S CALL, to measure): a 7x7 tile ring; range = tile distance (1 = Close, 2 =
Mid, 3+ = Long); the ropes are the edge (room to the ropes = tiles to the edge); FEET gains Step Left / Step Right
(circling: keeps the distance, wins a tile of room from the ropes; cutting off: the presser steps to the side the other
man circles to, and the circle fails). It is built only as a greybox inside the engine (a GRID switch), bots v today's
track; it reaches the page only if the bars of 4.7 hold AND the owner picks it. Cost: the fight pictures re-rendered for
each facing on the grid (a render job, the 3D models and clips stay).

## 6. THE WHOLE GAME (designed now, built after the fight passes)

### 6.1 Shape: a career, not a run (CLAUDE'S CALL)
One fighter's career from the amateurs to a title. A loss is a setback, never a restart: you drop rank, carry an injury
card, take a smaller purse. Why a career: the owner's FightCamp roots (ladder, ranking, camps), both seats proposed a
ladder, and a fighter you keep is the reason to come back next week. Replay comes from new fighters (other styles, weight
classes) and the daily bout (6.6).

### 6.2 The loop (Ziva and Dola agree)
OFFER (two or three opponents shown with style, record, purse, rank effect) -> CAMP (one focus card) -> WEIGH-IN (make
weight or play a cut card) -> THE FIGHT -> AFTER (purse, rank earned shown on every fight - owner S428, injuries, one
upgrade) -> next OFFER. An evening = 3-4 fights (Dola) and about 30-40 minutes.

### 6.3 Between fights, as cards (taken from FightCamp, cut to choices)
- CAMP: two picks of three (critic B; v1's "+1 for three fights, 70%" had no trade-off): SHARPEN (+1 to one attribute,
  certain, this fight only), SCOUT (shows his habits before the bout - ties the career to the read, 4.3), HEAL (clears one
  injury card).
- CORNER (Ziva's version, CLAUDE'S CALL over Dola's passive card): the coach brings three plan cards ("work the body",
  "counter-punch", "jab and move"); one face up each round gives a small rule bonus while you follow it. A choice between
  rounds, not a heal.
- LADDER: regional -> national -> title; every tier adds one rule to the ring (critic B: a referee who breaks clinches
  fast, a small ring with 2 room, four rounds); rank earned on every fight; a mandatory challenger after 3-4 wins (Dola);
  RIVALS: a man who beat you, or whom you beat twice, comes back with one revenge card only for you (Dola).
- WEIGHT: one class per career; the cut is a card at the weigh-in (+1 power, -2 stamina; Ziva); missing weight = -1 speed
  for that fight (Dola).

### 6.4 Injuries and upgrades (carried in your move list, not as bars)
- INJURIES ARE CARDS on your board (Ziva): a cut = "Guard blocks 2 less", a hurt hand = "Lead Hook costs 1 more", a hurt
  leg = "no Step Out at the ropes". Cleared by rest (skip a fight) or physio money. Three cuts in one place = a lasting
  "scarred brow" (Dola). Body parts (BUILD1, the owner's Breachway idea) hold these cards: the slot for F7.
- UPGRADES CHANGE WHAT A CARD DOES, NOT ITS NUMBERS (critic B: +1 damage twice on every card breaks the level-0 balance):
  e.g. a wider range, "takes the Lead when blocked", "costs 1 less after a landed jab". Each card upgrades at most twice.
  Twelve move slots, ten brought to a fight.

### 6.5 Styles and disciplines
Three boxing styles at launch (out-fighter, pressure, counter-puncher). Kickboxing is a later unlock (kick cards, Check the
Kick - built and measured on v6.9). Women fight women; booking matches weight (project rules).

### 6.6 Modes
CAREER (the game), EXHIBITION (any two pool fighters, the balance test bench), DAILY BOUT (one seeded bout, leaderboard -
Ziva), ONLINE versus (the match server built in S567; ranked later).

### 6.7 Steam shape (CLAUDE'S CALL)
Early Access when the fight passes 4.7 and the career's first tier (regional ladder, camp, corner, injuries) plays;
1.0 adds the national tier, the title, kickboxing and the daily bout. Price and dates are the owner's.

## Feedback loops (owner S541 rule: every design names its loops, the cap on each, a one-rep trial)
| Loop | Feeds | Feeds back? | Cap | One-rep trial |
|---|---|---|---|---|
| Momentum: lean forward -> momentum -> +1 damage, the Lead at 3 -> you win exchanges -> lean forward again | damage, the Lead | yes | max 3; a clean hit taken at 2+ drops it to 0; counters on a man at 2+ hurt more | one bout on limb_sim with F4 on, print momentum per roll |
| The Lead: hold the Lead -> see his first colour -> win the exchange -> keep the Lead | information, the Lead | yes | the Lead shows a colour, not the card; a feint or a counter still takes the Lead from you; the reader bot must not win by 15+ | one bout reader v mixed, print who holds the Lead per roll |
| Counter: a counter wins -> the Lead + momentum -> he must come in -> more counters | damage, momentum | yes | F2: 6 damage max, step-in bonus +1; F1 feint beats it; counter-only bot under 40% | one bout Ghost v Iron, print counters thrown per roll |
| Habits: he shows a habit -> you read it -> you beat it -> he swaps a habit at the bell | the read | yes | one swap in three at a bell, 60% follow rate | one bout, print habit hits per round |
| Career: wins -> purses + upgrades -> better cards -> more wins | money, cards | yes | each card upgrades twice, upgrades change what a card does (no +damage); opponents rise with the tier | (phase 4) |
| Injury: a loss -> injury card -> weaker fighter -> more losses | your cards | yes | rest (skip a fight) or physio clears it; three cuts at most make a scar | (phase 4) |

## 7. Risks (Dola + Ziva) and what prevents each
1. THE FIGHT IS SOLVED and the career cannot hide it -> F1-F3 and F8, the fixed-line bots of 4.7 (each under 40%), seats
   asked "is there a play that is always right?".
1b. A SINGLE-PLAYER GAME AGAINST A BOT THAT IS DICE OR SOLVED (critic B: not in v1's list) -> the opponent is a man with
   habits (4.3) that he follows at a stated rate and changes at the bell; difficulty = how many habits and how often he
   reads you.
2. ILLEGIBLE IN THE REFUND WINDOW (two hours) -> the three reach dots (4.5), the rule line every exchange, the round card's three decisive
   exchanges, the guided first roll; clarity 7+ from seats before Early Access.
3. THIN CONTENT -> the career is the content (ladder, rivals, injuries, upgrades, camps), the bout stays short, the depth
   is the read (tells, habits); kickboxing and weight classes later.

## 8. Left to the builder
- Exact numbers of F1-F4 (start values above; the bots and seats move them).
- How the three reach dots (4.5) is computed for counters (which meet a man stepping in) - follow limb_mode compose().
- Animation timing of an exchange within the 40 s roll budget.
- The Steam build engine: wrap the web page (Electron/Tauri) or port to Godot - CLAUDE'S CALL to settle after phase 2 by
  measuring the page on a low-end PC; nothing in phases 1-2 depends on it.

## 9. Phases (only 1-2 now)
1. FIGHT RULES: the defects of 4.8 fixed; the instrument of 4.7 (matchup table, fixed-line bots, reader bot); then
   4.3 (habits, the Lead colour) and F1-F8 one at a time on limb_sim; then seat bouts (bars 4.7). Owner plays between.
2. FIGHT SCREEN: fight.html's HUD + limb.html's planner as one page (4.5, critic B's B_10.png as the target), page_play_test + beat_shot stills, his play.
3. Ring view greybox (5) - only after his pick on Q-S294-353.
4. Career tier 1 (6.2-6.4) - only after he approves phase 1-2 in play.

## 10. Calls Claude made (for the owner to check)
A career not a run; the corner as three plan cards (Ziva) over a passive coach (Dola); the read (habits at 60%, the
Lead shows a colour); F1-F8 and their order; camp as two picks of three; upgrades that change what a card does; the 7x7 grid
mapping; Early Access split; the engine decision after phase 2; balance before fun as the order of verdicts.
