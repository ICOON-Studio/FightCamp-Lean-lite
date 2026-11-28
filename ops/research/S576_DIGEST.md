# S576 digest (2026-11-28, Opus 5.5)

## Cup round 24 - v6.9 with the owner's Pressure rules (BALANCE only)
| bout | result | BALANCE | OUT | PRESSURE | COUNTER |
|---|---|---|---|---|---|
| John (Truck) v Kalli (Snapshot) | Kalli KO R3 | 4 / 5 | 6 / 5 | 3 / 3 | 8 / 8 |
| Claude (Metronome) v Maria (Body Shop) | Maria 29-28 | 5 / 6 | 5 / 7 | 4 / 4 | 7 / 5 |
Balance 5.0 (r22+r23: 6.25), Pressure 3.5 - the bar (5) not reached. Asks: the Check Hook v Walk Him Down lands 4 + a stagger
and stops the walk (John, Kalli: half, still step in); counters answer any attack at Mid (John, Kalli - his v2.7 card text);
Pressure never threw a body punch (Maria, Claude).
WHY Pressure never punched (found by reading Maria's hands): his hand held four Long-only cards (two jabs, Cut the Cage,
Overhand) the whole bout - Walk Him Down takes him to Mid at every round start, and the free always-there cards do not
cycle the hand. DEFECT FIXED: `discard=<id>` is ON in the v6 engine but the cup's message form and help have not said so
since v5 - no seat discarded once in r20-r24 (r2: 13 discards). Form + v6 help now say it; the v6 help's counter line now
says what the cards say (Slip and Pull Counter answer ANY attack at Mid).
Files: ops/research/octagon/cup4_s576/r24_*.

## Cup round 25 (boxing, discard shown) - PAUSED
Kalli (Iron) v Maria (Silk) and Claude (Body Shop) v John (Ghost) stalled at ~13:45: the Grok bots are out of quota (owner).
Resumable: re-run the same versus_by_message.mjs lines (driver.json keeps the state). In Claude v John: John's Check Hook met
Walk Him Down for 4 + STAGGERED, then the stagger lost the next speed race (4 more) - the stagger chain the r24 asks name.

## KICKS on v6.9 (owner S576, asked with four questions)
His answers: "Kick then punch" / "Body kick drain" / "Bad inside" / "Check the low kick".
Built (proto/octagon/kicks_v69.mjs; engine hooks behind TUNE.kicks): Low Kick (1 to the leg, LEGS +1, 3 = HOBBLED -1 speed
the rest of the round), Round Kick to the Body (3, drains 2 stamina + max -1), Push Kick (Mid -> Long; CALL), a landed kick
opens ONE punch without the Lead (from Long he steps in to Mid behind it), no kick at Close, Check the Kick always there for
a boxer v a kickboxer (the kicker's shin takes 2, legs +1). Two kickboxers, 42 points: Shin, Scythe (speed 7 + power 7
made Scythe 70-76%: speed 6, chin 6). Engine bug found + fixed on the way: an always-there card outside the hand needs its
own line in why() (the check fired 0 times in 18,000 bouts).
Bots n=200 x 3 seeds: all fighters 43-58%, kickboxers 43-51%; boxing alone unchanged.
Cup r25K bout 1, Claude (Shin, kick) v Ziva (Metronome, out): Ziva TKO R3 (the doctor, the cut). Both: BALANCE 4,
KICKBOXER 3, OUT-FIGHTER 8 - the always-there Range Jab (flat 8, ties to the faster hands) beat every kick at Long; 14 Range
Jabs, kicks landed nothing. -> kickLong ON (kicks +1 speed at Long; bots 43-58%, kickboxers 45-52%, grid1.txt); pawNoCut
(the Range Jab opens no cut) measured OFF - it takes cuts from 1.34 to 0.23 a bout. Ziva also asks: Check the Kick once a
round or 2 stamina; a cut widens only at Mid/Close.
Fight page: kickboxers in both fighter lists (v0.576.1); the body and push kicks show the low-kick picture until their own
pictures exist.
Status warnings: HOBBLED, KICK CHECKED, LEGS n / 3 rows in proto/twohands/status_fx.js (the body-kick drain uses DRAINED).

## Seats (owner S576)
"grok bots are out of quota, you have ludo,ziva , arena"; "do not use arena for cup"; "use dola if you need to".
Ziva plays as a worker seat from its own chat (TASK_CUPZIVA576.md / B); Dola by cici.py (via=dola); Ludo has no shell: it
reads finished bouts for a balance score.

## The strip (owner: "what do we need the strip for if we follow the other rules now ?")
Answered: we don't - it is the old three-moment rules' page (order.html); the v6.9 card rules play one card an exchange on
fight.html. The test link's gate still lands on order.html; "Play online" and the public Render site also run the old
rules. Asked him: make the card fight the only page and retire the old strip page and its online play?

## Later in S576
- Cup r25K bout 2: Dola (Scythe, kick) v Ziva (Iron, Pressure) - Ziva 29-26; r26K: Ziva (Scythe, kick) v Dola (Ghost, counter) -
  Dola 29-27. Kickboxer 4 / 3 / 3 / 6, Counter-Puncher 8-9; every seat: Check the Kick too strong (free, always there). Done:
  a missed check costs 2 (bots unchanged); checkLow ("the low kick only", his words) put kickboxers at 80-85%: OFF. Next:
  once a round or a fixed cost of 2 (s576/grid2.txt).
- STRIP TEST (owner: "what if ... 5 or 7 slots", "Yes, test mode", "every action goes to the strip to cover a beat"):
  strip_mode.mjs + strip_sim.mjs + versus_oct strip=1. Bots 33-62%, range Long 30 / Mid 41 / Close 28% (one card 55/42/3);
  without the one change after a reveal 29-68%. His markers idea (attack-only / counter-only slots) answered: windows not bans.
- HIS CORE IDEA (memory project_s576_limb_script_idea): pick a body part -> its cards -> the strip; 2 actions a roll.
  Settled with him: legs + one hand = one action; momentum builds to 3; preset feet only; speed settles a clash (no freeze);
  COMMIT starts a combo; HARD = +1 damage, costs 1 more stamina, -1 speed. limb_mode.mjs composes each action into one v6.9
  card. Probe (s576/limb1.txt, limb2.txt): a step back AFTER the punches let Pressure pick every range (Truck 72%) -> steps
  resolve together; then his "remove what breaks it": the v6.9 Pressure crutches OFF in this mode, the counter-puncher's
  counter +3 on a man coming in and working at Close, Truck 8/5 in this mode -> every fighter 40-56% on 3 seeds.
  limb.html (v0.576.2): the clickable test page, ops board button "Script your fighter (test)".

## End of S576 (owner's notes on limb.html, each built and pushed)
- "worn down ... cant be worn down with the second punch": one body shot = MAX STAMINA -1; WORN DOWN = max stamina down a
  quarter (status_fx state row), v0.576.3.
- "i cant see his left hook what it does", "why i do not have that punch ?", "why i have 4 defence cards that do the
  samething", "what is 1 chip ?": stats on every card; the whole move list in the hands (no draw); defence = Guard + Breathe;
  plain words for a blocked heavy punch (cards_v6 too). Bots 44-55%, finishes ~49% (s576/limb3.txt). v0.576.4.
- "i want to see what he plays and how each thing is resolved ... then play the next exchange": the roll plays one exchange
  at a time with a result box and NEXT EXCHANGE. v0.576.5.
- "have ziva and dola play a bout on it": versus_oct limb=1 + driver; bout r27L Dola (Silk) v Ziva (Body Shop) started
  17:09, runs on its own - S577 collects it.
