# S580 digest (2026-11-28, Opus 5.5)

## Owner words this session
- Q-355 board comment: "how about his feints and attacks show up as attacks and opponent has to guess to judge and react
  on that ? what do you think , how is balanced affected"
- "free up memory then continue"; "archeage is tuck , close it"; "close the old workers"
- "maybe add attributes (different setups for each fighter) to see if they can counter-act balance issues"
- "can you free-up space on c"

## Done
- PC: ArcheAge (stuck) closed at his ask; the four 27 Nov console workers (S566 worker, RULES569, TYPES1, LAYERS1)
  closed at his ask: RAM 98% -> 53%. C: 12.3 -> 38.7 GB free: 26.4 GB of headless Edge profiles in Temp
  (scoped_dir*, handtest-, clocktest-, jumprec-, beatshot-); clock_test / hand_test / online_clock_test now delete
  their profile on exit (beat_shot, jump_rec, mask_shots already tried; scoped_dir* are Edge's own).
- PLANT1 (v0.580.1, TUNE.lockPunch ON): the planting point buys PUNCHES only, as his rule says; unspent it is lost.
  Before, it became +1 guard every turn, so whoever waited planted blocked more, and the pressure man (who must step
  in every turn and so never plants) sank. Rules (why / act / endTurn), the bot model (grid_bots score) and page text.
  fair v fair n=10: seed 7 Truck 37, Ghost 43, Snapshot 43, Iron 57, out 60; seed 8 Truck 36, Ghost 46,
  Snapshot 43, Iron 56 (lockPunch 0 seed 8: Truck 30, counters 49-50, Iron 51). Truck still OUT.
- Q-355 his idea (TUNE.feintShow, OFF): a shown "attacks" may be only a Feint; "sits back" holds none; the thinking
  opponent may show a Feint as an attack. smart opp, info=kind, cards=fair, n=4: the reading player 97 -> 94 (s7),
  95 -> 92 (s8). Small: the committed STEP is the leak (where he stands = which punches reach). Q-S294-356 on the
  board: show the step direction only / he may change his step / both plan at once.
- grid_fair pool=<id>.<attr>:<v> - his attribute idea as a tool switch (thresholds that matter: power 8+, speed gap
  2+, cardio 7+ regen 2, reach < 8 jab -1 at Long, chin / body pools, cardio stamina pool).

## Running / next
- Truck setups, fair v fair n=10 seeds 7 + 8: cardio 7, speed 6, reach 8 (results/attr580_*).
- TRUCK SETUPS (fair v fair n=10, seeds 7 / 8): cardio 7 - Truck 55/51 but Snapshot 39 / Ghost 39 OUT; reach 8 - Truck 50
  but both counters 35-38 OUT; SPEED 6 - all six in 43-60 on both seeds (Truck 44/46, Ghost 48/44, Snapshot 45/43,
  Iron 55/58, Metronome 50/50, Silk 60/60). Taken: v0.580.2 Truck speed 4 -> 6 (speed gap to Metronome 3 -> 1: no
  more step-in jab from him). Silk reads exactly 60 in every run so far - look at his per-pair line next.
- Page server 8797 was down (found when checking the page): restarted in terminal tab c1; grid.html v0.580.2 loads, no errors.
- INSTRUMENT DEFECT: fair v fair was deterministic (fair bot had no chance): n=10 = one bout per pairing and side, ten
  times. Silk blue won 8/8 v everyone, red 0/8. Fixed BOTCFG.noise 0.4 (top-level pick); grid_fair prints blue's win %.
  Every S579 fair-v-fair number and the first Truck runs above came from the old bot.
- Re-measured on the noisy bot (n=10): Truck speed 4 - Truck 50/50, Iron 60/63 OUT; speed 6 - Truck 51/52, Iron 60/60,
  all six 45-60. Speed 6 kept (changelog reason corrected). REAL ISSUE: blue (moves first in rounds 1 and 3) wins 63-66%.
  Lever TUNE.firstLess (the round's first mover opens with 1 action point less) measuring on seeds 7, 8, 9.
- First-mover levers: firstLess (opener -1 action point) blue 56-58 but Iron 68-73, counters 31-38 - rejected (OFF).
  loserFirst (coin for round 1, the round's loser opens the next): blue 54-55, round-1 opener still 61-64 (luck, shared by
  the coin), styles 42-54 but Iron 61-63 (as before) - ON, v0.580.3; the page lets him open a bout and logs the coin.
- Iron (61-63 on every noisy run): chin 7 -> 59-63 (no); CARDIO 5 -> every fighter 41-56 on s7 + s8 (Iron 48-49,
  Ghost 41-42) - taken, v0.580.4. Confirming on seeds 9 + 10; the thinking opponent re-measured with the noisy bot.
- Confirmed seeds 9 + 10 (v0.580.4): every fighter 42-59 (Truck 59, Ghost 42-47). GRIDBAL1 done on the noisy bot.
- Thinking opponent on the noisy bot (smart, info=kind, n=4 s7): the reading player 97% (feintShow 0) / 95% (1). Still the
  committed step. Measuring Q-356 option "he picks his step on his own turn" (TUNE.freeStep OFF, reader info=act).
- freeStep (he picks his step on his turn) measured 98-99% for the reader - impossible for a free man, which found the BUG:
  botAction set intentDone on his first HOOK.freeTurn card, so the next call ended his turn - since v0.579.11 the thinking
  opponent (page AND sims) played ONE card a turn. Fixed v0.580.5 (f.freeMark: the rest of the turn goes to freeTurn).
  Every S579 v0.579.11 "reader 90%" and today's feint / freeStep / smart580 numbers came from the one-card opponent.
  Re-measuring (results/fix580_*).
- After the one-card fix (n=4): reader v the page's opponent (info=kind) 84 / 86% (was 95-97); freeStep 76% (s7).
  guardZone fair v fair: Iron 74, Truck 70, Silk 29, KO 75% - REJECTED as is (stays OFF).
- Second bot defect: the committed opponent's look-ahead (fairPlan playOut, reply=bot) pictured the FREE player as the
  plain bot. Now a fighter marked isFree (grid_fair pk; the page's f[0]) is pictured with fairAction. Re-measuring
  (results/free580_*).
- On the corrected look-ahead (n=4): page rules (step + attacks/sits shown) reader 84 / 79%, styles 41-56. freeStep
  (only attacks / sits shown) reader 61 / 64% = IN THE 55-65 BAR, but out-fighters 22-36 and Iron 64-73: an "attacks"
  promise holds the out-fighter in punching range. Measuring freeStep + feintShow (a Feint reaches 1-3 and keeps the promise).
- freeStep + feintShow (s7-9): reader 67-69, out-fighters 28-40 - the feint does not free them (freeStep alone s9: reader 64,
  Silk 21). The committed out-fighter is the hole (as the opponent ~10-20%). Lever TUNE.outJabSit (OFF): an out-fighter
  who shows "sits back" may still jab - measuring (results/ojs580_*).
- Owner: "have you break down the issue in comparison to how it is handled in real fights ?" - not before; done in chat:
  (1) real fighters cannot see the plan (a jab lands about as fast as a man reacts) -> hide his feet = freeStep; (2) the
  real out-fighter jabs and is gone in one moment, the grid split it -> JAB & MOVE card (TUNE.jabMove OFF; candidates
  after it: Pivot, Stiff Jab); (3) counters are beaten by feints in real fights -> his feintShow stays in the box.
- Jab & Move, fair v fair s7: Silk 64 OUT, Metronome 56, Iron 37 OUT - strong where the out-fighter was already fine;
  the real test is the hidden-step opponent (next).
- outJabSit + freeStep (s7-9): reader 55-58 (IN THE BAR), but Silk 33-37, Metronome 31-52, Iron 63-67. Next: + Jab & Move.
- Jab & Move + freeStep (s7, s8): reader 58-61, but Silk 32-33, Metronome 24-25, counters 63-70 - no fix; + outJabSit s8:
  Silk 19 - no. Out-fighters under the hidden step stay the open balance item (as the PLAYER too: 34-43).
- Q-356 DECIDED (owner: "if you think we should hide it do it"): TUNE.freeStep ON, v0.580.6 - his panel says only "attacks /
  sits back - where he steps you will see on his turn"; no ringed tile; he plans his own steps (fairCards). Checked in the pane.
- AGENTS (owner relaying Fable): grid_agent.mjs + grid_league.mjs + grid_memory.mjs (memory between bouts + what decided it).
  Showcase league (4 bouts a pairing): fair 1100 (11-0-1, 10 KOs), greedy 1011, random 949, gemma4:12b 940 (3-0-9, 1.3
  refused a bout; lost 3 of 4 to random). The owner's 7 points for a 10/10 agent game -> a league scorecard (building).
- CONDITION (owner: build 1-3 + icons): built (v0.580.8 pending), TUNE.condition. Measures (fair v fair n=10): Rocked=no
  counters - Truck 61-63, counters 34-42; Rocked=dazed (-1 action point) - s7 41-57 ok, s8 Truck 63 / Snapshot 39; NO
  Rocked - s7 44-52, s8 Truck 63. Truck is the one lever left (body 8 = body work slows him least): testing speed 5 / body 7.
  Options stay 85% with or without Condition (scorecard).
- MEMORY LEAGUE (greedy, gemma4:12b, gemma4:12b#nomem, 6 a pairing): memory 4-2 v greedy, no-memory 5-1; Gemma v Gemma 1-2
  after 3 - memory does not help a 12B model yet (its notes read well, its moves do not follow them).
- OWNER: "i want a league with fable,opus,ziva,ludo,gemma but when we finish as much of the balancing as possible in the next
  hours". Seats: Gemma (ollama, ready); Opus + Fable through the Console API credit (key outside the repo, a cmd: seat, cost
  estimate first); Ziva and Ludo are chat seats with daily limits - 40 turns a bout does not fit: they need a per-round
  plan mode (a written strategy the house bot plays, like his script-your-fighter idea).
- LATE S580: decks as data by discipline (owner's deck idea); flexibility / base / boxing skill ON; Condition ON (body work,
  tired; Rocked off); Push + Spin out ON; Hand & foot speed; board button = the grid; grid_sweep (3 auto sweeps, ~45,000
  bouts) -> Ghost cardio 7, Iron 4, Truck 4: every fighter 44-54 on fresh seeds (v0.580.13). Final scorecard 5/7 (fails:
  skill ladder 58 v 60; Gemma refusals). Match server + grid_play + LEAGUE_GRID_BRIEF; LEAGUE 1: Fable 1033, Opus 1032,
  Ziva 1000, house 1000, Gemma 936 - their asks built (plan check, skipped-turn bug, cooldowns, reach per step tile).
