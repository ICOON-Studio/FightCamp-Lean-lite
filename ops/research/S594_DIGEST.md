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
