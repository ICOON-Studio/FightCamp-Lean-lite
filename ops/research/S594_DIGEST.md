# S594 digest (2 Dec 2026, Opus 5.5)

## His words
- Q-S294-365 (mock-up v3: the announcer, the beat-by-beat box for both men, the cooldown pile): "Yes, build it" ->
  CARDHUD1 (brief `TASK_CARDHUD1.md`, Opus console worker, tab "CARDHUD1 worker"; owns fight4.html + version.js).

## Collected
- ANSWERPICS1 (committed by the worker at 08:09, 84545e2b5; `docs/ANSWERPICS1_RESULT.md` read whole): v0.592.1, the
  bought pack's slip / high block / low block at Long and Mid; hooks, Close and the roll still today's runs.
- MMACRIT1-B (`ops/research/MMACRIT1_B.md`): balance risk 6, the whole 7 / 6, clinch 5 / 5, ground 6 / 6. With A
  (4; 6 / 5) the map is under 8 -> FIGHT4MMA1 briefed (`TASK_FIGHT4MMA1.md`), launched when a slot frees.

## Built (commit 3477a6bc2, fight4.html v0.594.1)
- Feint (feint 1, feintOpen 2, feintCap 1) and CLINCH2 (clinchLead 0, clinchNoBack 2, clinchBack 3, clinchHead 4,
  holdWarn 3) are rule DEFAULTS now. The page: a Feint card when you lead (purple, -15%, once a round), clinch cards say
  "you get 3 stamina and 4 head", "he keeps the lead", the hold count / warning / point.
- FIGHT4CLEAR1 (`FIGHT4CLEAR1_S593.md`, his four marks): speed dots on every punch (light 3, medium 2, heavy 1); the
  Trade shares ONE beat with the punch it raced (TRADE 1ST / 2ND); punches not thrown greyed, STOPPED / NOT THROWN with
  why; the press window named by its real cause; no word "answer" (YOUR MOVE, ONE pick, What he did so far).
- FX1 wired (`fx.js` + 5 new moments): lead change with its cause icon, CRITICAL / GUARD BROKEN / HE IS HURT, HE MISSED,
  YOU ARE HURT, DOWN!, FEINT! (HE BIT / HE DID NOT BITE), WARNING / POINT TAKEN. fx.js shakes with `translate` (the stage
  scales with `transform`).
- Rule log data only: the lead line carries `left` (punches not thrown), `ended`, `was`, `lk`; the leads line `combo`,
  `feint`. The page reads them; finish() nulls G.cur before the page plays the lines.
- Tests: fight4_check 105; page play 1920x945 (9 bouts) and 1360x633 (6), guard, moves, step, read, corner: 0 errors.
  Real-speed look script (scratch) saw every new piece; shots `ops/previews/s594_clear1/look2/`.

## Found
- THE LOOK-AHEAD LEAK: `cloneG` shares `G.hab`, so with feints ON every simulated plan counted into the real feint habit
  (fight4_check "a look-ahead leaves the bout as it was (leader)" went red). Fixed: a sim copy counts nothing. The FEINT1
  and CLINCH2 tables (S593) were measured on the leaky bot.
- After the fix (4 seeds x 360 bouts, `ops/research/s594_on/`): Silk 53-59, Iron 39-51, Ghost 46-53; Silk v Iron 68 on
  s30; readLine habit 40 (bar 45, good); FEINTER habit 53 overall but Silk 65 (v Iron 68).
- Probes: feint OFF still Silk v Iron 63-68 -> the clinch change, not the feint, made Iron weak (he lived on the refill).
  feintPen 10: no help. iron.cardio 5: s30 47 / 56 / 47.

## Card art
- Uppercut: two one-change Ludo edits on rawg/upper2-v1 (lean FORWARD; then red's guard open, glove under the chin) ->
  `ops/previews/s591_cardart/picks2/upper_s594.png`, on the review board beside the old pick. 4 credits.
- Lead hook: the same one-change edit to bend the arm changed nothing in 4 takes (2 credits) - an animation pose fix.
- Overhand: no take of ours exists (pics2d_anim_more borrows the rear hook).

## Traps
- A background `( ... ) &` inside a run_in_background Bash call dies at once: run the loop plainly in the background call.
- version.js: an apostrophe inside a single-quoted string breaks the file (again) - `node --check` every edit.
- The safety check refused stopping finished workers by PID (4 old Claude workers, ~0.5 GB each, still alive).

## Later in S594
- IRONFIX1: Silk speed 8 -> 7 (commit with the habits fix). 4 seeds x 360 (`ops/research/s594_silk7/`): s30 52/47/51
  (pairs 53/51/47), s31 52/46/52 (60/43/53), s32 52/43/55; feinter habit Silk 65 -> 54, readLine 42. iron.cardio 5 put
  Ghost at 43 (rejected); feintPen 10 did nothing.
- FEINTCRIT1-A (`FEINTCRIT1_A.md`): feint D6 / P7, clinch 5 / 5, the fight 6.5 / 6.5; the bite is mostly the old
  wrong-line rule; a feint is a free bonus against a block; the habit tool dropped feints (fixed); no feint check existed
  (7 added, check 113). FEINT2 switches built OFF (`FEINT2_S594.md`). All on: styles 52/44/55, 51/46/53, but the feinter
  habit gives Ghost 60 (v Silk 66) - the cheap feints (half price, feint-then-same-punch) suspected; subset measured.
- PERSONA2 (BOT.coast 3, BOT.shell 2; OFF): 57/48/45, 55/43/51, early 21-24% (under the 25 bar). Coasting HELPS Silk
  because the house bot does not punish the tell: a tell is worth something only to a reader who can see it - stays OFF
  until the page shows it.
- CARDHUD1 landed (0531870b6, v0.594.2): the mock-up v3 screen; 11 page tests green; its stills opened (lead, answer,
  trade beat, press window): whole, readable, nothing on the fighters. FX slam moved onto the ring (v0.594.3).
- RUNDESIGN2 landed (ae455d2a7): thinking +13.7 over random, an even player 35-38% belts; a good habit gets 92% of best
  play because the fight's levers are small; Iron has no lever; the DANGEROUS man is dead for the best player. Its two
  critics HELD until PLANWATCH1 (the plan fit may be the bigger lever the road needs).
- The roll (Bend_At_Waist at half size) shipped for Long and Mid (anim_web + layers_cut, 4 runs; Close skipped: it
  overlaps); the page plays it as an answer scene when a hook is rolled.
- His idea (Q-S294-366 "Probe it first"): PLANWATCH1 (Opus worker) - and his Mad Games Tycoon note (a hidden best plan
  per matchup that training moves) added to the brief for the map's next round. The November PlanLines / PlanRead are
  the base (plan worth 16 points, target 30).
- Arena: FIGHT4MMA1 (chat 01a235f9, branch arena/1710e1b5-fightcamp-lean-lite on FightCamp-Lean-lite).
- lite mirror for Lean: `python ops/Tools/lite_mirror.py --lean push` (without --lean it tries the old repo's master).
- Silk 7 table, seed 33 (before FEINT2): 52/42/56, pairs Silk v Iron 65, Silk v Ghost 39 - outside 40-60 on one seed
  (+-9 at 120 bouts). Habits (all, seed 30): clinchClose 37, clinchAny 26, readLine 46, feinter 50, blockFirst 19, saver 51.
  Silk v Iron is not settled: the next balance pass runs FEINT2-on on 4 seeds before any new rule.
- FEINTCRIT1-B (`FEINTCRIT1_B.md`, on v0.594.4): feint 6 / 5, clinch 4 / 4, the fight 6.5 / 6; the bots feint 0.1 a bout,
  the hold is a free button (0 points in 120 bouts). Page defects fixed in v0.594.5 + FEINT READY / SPENT and HOLDS
  tags (from the PLAYED lines - the live rules run ahead). Round 3 (FEINT3) waits for PLANWATCH1.
- CORNER2: `cornerBreath` (OFF) - the body pick also gives stamina every exchange of the next round; measured with the
  fixed corner habits at 0 / 1 / 2 (`ops/research/s594_corner2/`).
- Q-S294-367 on the board: his play of v0.594.5.
- CORNER2 ON (cornerBreath 1): fixed corner habits n=80 s30 - breath 0: legs 53 / body 42 / head 47; breath 1: 52 / 50 / 47;
  breath 2: 52 / 59 / 46 (body becomes the answer). Iron with the body pick 34 -> 58 at breath 1. Styles s30 52/45/53.
- ANIMOCLOSE1 landed (41edba725): `animo_bake.gd upright=0.02` takes the Philly lean out (tilt -22.4 deg, head 0.168 ->
  0.020 m ahead); 8 Close runs; STOP rows d = 1 wired in v0.594.6 (cf960b7b4). Close shots opened: right.
- PLANWATCH1 landed (d5f3fef51): plan premium 29.7 (target 30), follower skill 0.5 -> 1.0 = 50 -> 80%; SOLVED plans with a fixed
  defence per range (Silk / Ghost 74-75%; the fighter's own answers: 56-59%); calls -3, reads 0, moments +2.5 (+5.4 with
  round-long cards) - DEAD as built; scouting 6-8 (bar 10); a plan follower loses 80%+ to the house bot (PvE = plan followers).
  METHOD line written (roadmap now; TASK_PLANWATCH2). PLANWATCH2 launched (Opus console worker).
- FIGHT4PIC5 launched (census + solo re-cut of the layers outside the 13 pairs).
