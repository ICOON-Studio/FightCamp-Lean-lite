# SETUP1 - one mechanism for SETTING UP moves, the same in boxing, kicks, clinch and ground (S596)

Owner, 3 Dec: "maybe find a good mechanism for setting up moves , it is usefull for all disciplines".

**Verdict: THE MARK - built and measured in a scratch copy only, OFF. After one tune it holds every balance bar except one,
which sits exactly on its line: the fixed "always set up" habit won 55.0% (bar: under 55). The effect is real but small: the
payoffs are 4.8% of all damage.** Nothing in the repo's rules changed. Two critics are queued (pending).

## The study in short (ops/research/SETUP1_STUDY.md)
- **Our rules today:** every setup is either inside one exchange (the order of the punches against one answer, +10 crit
  behind a landed jab, +10 after a body punch, the feint, the counter window) or a slow bar (guard, hurt). Nothing
  remembers what the defender's hands DID once the exchange ends. The one cross-exchange read, habits, lives only in the
  bot's head, and the player never sees it.
- **Real fighting, in every discipline:** (1) draw a reaction, hit what it opens; (2) the opening is short; (3) repeat,
  then switch; (4) attacks come in pairs (each beats the defence of the other); (5) the defender escapes by RESETTING
  (step off, tie up, frame, stand up) at a cost, not by guessing.
- **Games:** a setup must leave something VISIBLE, must fade fast and be spent once, the defender needs a reset that costs
  him something, and one setup -> one payoff must not be the best line every time.

## Three designs, scored (ops/research/setup1/DESIGNS.md)
| | Depth | All disciplines | Readability | Balance risk (10 = safe) | Build cost (10 = cheap) | Sum |
|---|---|---|---|---|---|---|
| A - THE MARK (his answer leaves a visible mark; the other side pays) | 8 | 9 | 8 | 7 | 8 | **40** |
| B - CONDITIONING (a strip of what he showed; a switch after 2 the same pays) | 6 | 8 | 6 | 5 | 6 | 31 |
| C - THREAT PAIRS (a fixed pair table; one lights its partner) | 5 | 7 | 8 | 5 | 8 | 33 |

**Pick: A**, plus two grafts. From B, markStack: the same mark set twice while it is live doubles (a TUNE switch, OFF and not
yet measured). From C, the HOLE table is the pair table, but it is driven by what the defender DID, not by what the setter played.

## The rule (scratch: E:\FightCamp\wt_tmp\SETUP1\core; the diff against HEAD is in ops/research/setup1/setup1_scratch.patch)
- A LIGHT punch of the leader (jab, body jab, stiff jab) that the defender answers with his defence MARKS him, named for
  where his defence went. A Block of that zone gives HIGH or LOW, a Slip of a HEAD straight gives SLIP, a Roll of a hook
  gives ROLL. The mark is set whether or not the defence worked.
- Each mark opens a HOLE: HIGH -> body punches, LOW -> head punches, SLIP -> hooks and uppercuts, ROLL -> straights. A medium or
  heavy punch of the setter into the hole gets **+markCrit crit**. The answer that covers the hole is **markPen worse**.
- Throwing into the hole cashes the mark, whether the punch lands or not. Light punches never cash and heavier ones never set,
  so a payoff cannot set up the next payoff.
- A mark lasts markN (2) exchanges. A man carries one mark at a time. A successful Step back, a held Clinch or the bell clears it.
- TUNE: `setup 0`, `markW 1`, `markN 2`, `markCrit 15` (**10 after the tune**), `markPen 15`, `markStack 0`,
  `markSlipHead 0` (**1 after the tune**).
- Screen: a chip on the marked man's panel ("[down-arrow] LOW 2": icon, word, exchanges left), a gold edge and a "+10 he was
  set up" line on the setter's cards that cash it, and "-15" on the defender's covering answer. Hover explains it. **No click added.**
- Bots: `BOT.mark 2`, so a live mark is worth 2 points a level in value(). The bot sets marks, cashes them, and avoids or
  clears its own. The deep bot sees the payoff in its second exchange.
- One-rep trial first (6 bouts, every counter moved; with the switch OFF, scratch and repo sim output were identical).
  Scratch `fight4_check` ok=128 bad=0.

## The probe (4 seeds 30-33, 30 bouts a pairing a seed = 180 bouts a seed, both bots; logs E:\FightCamp\wt_tmp\SETUP1\r1_*, r2_*)
Round 1 (markCrit 15; slipping ANY straight marked) failed. On the one-step bot the styles came out 50.3 / **44.5** /
**55.5**. 69% of all marks were SLIP and 89% of payoffs were hooks after a slip, which gave the out-fighter's check hook and
the counter-puncher's hooks a free bonus. **The one tune:** markSlipHead 1, because a body jab is blocked low, not slipped,
in a real fight (that one source made 40% of all marks). Also markCrit 15 -> 10, to cut the dice swing (ending early had
gone 33.8% -> 39.5%).

| | OFF, one-step bot | ON (tuned), one-step bot | OFF, two-step bot | ON (tuned), two-step bot |
|---|---|---|---|---|
| styles out / pressure / counter (bar 45-55) | 49.3 / 46.5 / 54.5 | 47.8 / 50.3 / 51.8 | 45.8 / 50.8 / 53.8 | 51.0 / 50.8 / 48.3 |
| pairings out v pressure / out v counter / pressure v counter | 53.0 / 45.3 / 45.5 | 47.0 / 49.0 / 47.3 | 47.8 / 43.3 / 49.0 | 53.8 / 48.5 / 54.8 |
| worst fixed line (bar under 10) | random 8.0 | random 9.0 | - | - |
| marks a bout: set / cashed / cashed and landed | - | 5.7 / 1.6 / 1.0 | - | 5.5 / 1.6 / 1.0 |
| marks cleared by a reset / expired, a bout | - | 0.1 / 1.9 | - | 0.2 / 1.8 |
| payoff's share of all damage | - | 4.8% | - | 4.8% |
| ending early | 33.8% | 36.8% | 36.8% | 41.0% |
| exchanges a bout (no stall) | 27.2 | 27.0 | 27.2 | 26.7 |

| Bar | Result |
|---|---|
| every style 45-55, both bots | PASS (47.8-51.8 and 48.3-51.0) |
| setups placed and cashed a bout | 5.7 set, 1.6 cashed (28%), 1.0 landed |
| the payoff's share of damage | 4.8% (small) |
| no single setup->payoff line over 35% of setups | PASS: SLIP -> left hook is 35.5% of CASHES but 10% of setups. Next is SLIP -> check hook, 26% of cashes. |
| a fixed "always set up" line under 55% v the bot | **AT THE LINE: 56% and 54% on seeds 30 / 31 = 55.0%** (round 1: 55 / 53 = 54.0). Per fighter it reaches 65% (out-fighter, seed 30) and 63% (counter-puncher, seed 31). |
| exchanges a bout (no stall) | PASS (27.0 v 27.2) |
| the thinking premium not lower than OFF | PASS. Two-step v one-step: 56.0% ON, 56.3% OFF. Deep bot v one-step: 44.5% ON, 37.0% OFF. Deep bot v two-step: 38.5% ON, 35.3% OFF. (4 seeds, 60 bouts each.) |

The defender's side: a habit that NEVER lets itself be marked (it steps back or answers another way against light punches)
won only 33% / 39%. So ducking the mark at any price is a trap, and answering the jab normally stays right. The habits
already in the table held: feinter 53-54%, body first 55 / 43%, block where the first punch goes 33% (all rounds).

**Weak spots, plainly:**
1. **The reset is nearly dead.** Only 0.1-0.2 marks a bout are cleared by a Step back or Clinch; most simply expire (1.9).
   The defender's "pay to clear" answer exists on paper but the bot almost never thinks it worth it.
2. **The effect is small.** The payoff is 4.8% of all damage and 1.6 marks are cashed a bout.
3. **Always setting up is right on the line,** and it climbs to 63-65% for the two fighters whose hooks cash the SLIP mark.
4. **SLIP still carries the mechanism** (about half of all marks). The cure the numbers point to is giving the defender a reason to reset.

**Recommendation:** keep it OFF. Before any build, run one more round: markPen 15 -> 10 and a cheap explicit reset ("Reset",
1 stamina, as an answer option: the one click the brief allows). Measure the always-set-up habit on 4 seeds and per
fighter. The mark is worth more in a bout the player plays himself: it puts the bot's habit reading on the screen, which is
the setups a player can SEE. This needs his play, not more bots.

## Critics (ops/research/setup1/CRITIC_A.md designer, CRITIC_B.md code-checked; balance + depth only)
**PENDING.** No Agent tool in this session, so both were queued through seat_queue: SQ362 to Dola, answer due at
ops/research/SETUP1_CRITIC_A_DOLA.md, and SQ363 to John, answer due at ops/research/SETUP1_CRITIC_B_JOHN.md. Both briefs ask
for BALANCE and DEPTH out of 10, missing and useless options, the dominant line, and "To reach 10/10". The three chat-seat
answers to SETUP1_BRIEF (Kalli / John / Dola) had not landed when this was written.
My own score, for the record and not a critic's: balance 7, depth 6.5. It adds one real carried decision for both men. It
does not yet reach 7 on depth, because the defender's reset is unused.

## The MMA version on paper (ops/research/setup1/MMA_TABLE.md)
| Phase | Setup (light) | Answer that marks | Mark | Payoff (cashes) | Covering answer at -15 | Defender's clear |
|---|---|---|---|---|---|---|
| Kicks | Low Kick | Block low / check | LOW | Head Kick, Overhand, Cross (+crit) | Block high | Step back, Clinch |
| Kicks | Teep | Block low / catch | LOW | Low Kick | Block low | Step back |
| Punches -> shot | Jab | Block high | HIGH | Takedown (+15 success), Body Kick, Body Hook | Sprawl / Block low | Step back, Clinch |
| Shot threat | Shot feint / stuffed shot | Sprawl | LOW | Head Kick, Overhand, Knee to the head | Block high | Step back |
| Clinch | Pummel | Pummel back / Frame | FRAMED | Knee, Trip (+15) | Frame Off / Pummel | Break |
| Clinch | Tie Up | Posture / Frame | POSTURE | Trip, Body Lock | Frame Off | Break |
| Ground top | light Ground Punch | Block high | HIGH | Pass, Arm Lock (+15) | Frame | Get Up / Reverse |
| Ground top | Pass (stuffed) | Frame | FRAMED | Ground Punch, Arm Lock | Block high | Get Up |
| Ground bottom | Triangle attempt | Posture up | POSTURE | Reverse, Arm Lock from guard | Posture | Pass |
A position change (takedown, sweep, pass, stand-up) also clears the mark.
**Fit with GRAPPLEMAP2:** the mark links two edges OUT OF THE SAME NODE. Tag each answering edge with the side it commits
(high / low / inside / posture) and each attacking edge with the side it attacks. A light edge that is answered marks the
committed side, and for 2 exchanges the node's edges into the OTHER side get +15. That is a BJJ attack pair, read straight
off the map. A node whose attacking edges all beat the same answer has no pair: that is the dead node GRAPPLEMAP2's bar
already forbids. The ask for GRAPPLEMAP2: add the two tags to its cut graph and count, for each man, the nodes with edges
on two sides.

## Regression
The repo's `node proto/twohands/core/fight4_check.mjs`: FIGHT4_CHECK ok=128 bad=0. No file in proto/ or scripts/rules was
edited by this task.

SETUP1 DONE
