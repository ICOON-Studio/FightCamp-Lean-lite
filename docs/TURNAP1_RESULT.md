# TURNAP1 - one card at a time, action points, a bank of 2 turns, a correct read steals the turn (S596)

Worker: TURNAP1 (Opus console). Brief: ops/research/TASK_TURNAP1.md. Scratch: E:\FightCamp\wt_tmp\TURNAP1\core (a copy of
proto/twohands/core + probe_tools.patch). The repo's rule files are untouched: `node proto/twohands/core/fight4_check.mjs` = **FIGHT4_CHECK ok=134 bad=0**.
OFF is byte-for-byte today's game: the sim's whole output with `turnAP:0` equals the repo's on the same seed.
A first run, stopped after 6 minutes, had already built most of the switch; I kept it, fixed one crash in it, and fixed the four rule faults below.

## The owner's words, and the call
"the player plays a card , it get resolved and then he can continue with another card on the same turn until he has no action
points or to reserve them for next turn (cannot accumulate more than 2 turns) , or if opponent react correct he takes lead and
player can counter or defend , give player options what do you think and make it faster ?" and "3 action points sound too little".
**Claude's call: this turn form replaces the real-time timeline with refilling energy.** It keeps the thinking (the two-step bot beats the
one-step bot 52.8% here, 43.0% today) and the time between two decisions gets shorter (1.4 s of watching against 2.0 s today). It is not
faster per round: a round holds twice as many decisions (see Speed).

## The rule as built (TUNE.turnAP 1; everything else stays: guardFade by the card of the turn, feints, outBody, slipEnd, the corner)
- **A turn.** The leader gets **5 AP** (a tired man fewer: his stamina caps it, never under 1) plus his bank. He plays ONE card: a punch, a
  fake of any punch (1 AP), a step (1 AP; 2 steps a turn at most, never in-then-back: today's step rules, per turn). It resolves at once:
  the other man sees THAT card and answers it. Then the leader plays another card, or **END TURN** (AP left goes to his bank: at most 2
  turns' worth = 10; ending with no card played also gives today's breath), or **GUARD UP** (1 AP, ends the turn: a "take it" in the other
  man's turn meets his guard). AP costs = the cards' costs: jab 1, cross / hooks 2, overhand / uppercut 3, fake 1, step 1, guard 1.
  Both men's AP and bank are on show.
- **A correct read steals the turn.** A slip or roll that works against a medium or heavy punch, a block of the right zone against a heavy
  punch, a block of a fake. His turn ends; the reader's turn starts with a COUNTER (his first card +15 crit), and the old leader answers
  that one card from the AP he had left (what he does not spend goes to his bank). A counter cannot be stolen. A knockdown or a critical
  hit by the defender also ends the turn (as today).
- **The defence is paid once a turn** (`ansOnce`): a block, slip, roll or step back costs 1 stamina the first time in a turn, then nothing
  for the rest of that turn. Today one answer covers a whole combination; paying per card starved the low-cardio man (Iron "took" five
  punches in a row with no stamina left).
- **A held clinch survives the card, it does not take the turn** (`clinchEnds` 0): the owner, S593: "the guy who clinch should not have
  the lead". The referee breaks them at Mid and the leader's turn goes on.
- **Combinations still pay:** the "behind the jab" and "after the body punch" crit bonuses carry from card to card of one turn (the first build
  lost them: each card was a new exchange).
- A round is 10 turns (TUNE.exch), 3 rounds.

## 3b - the turn pace
**Real boxing.** CompuBox class averages, punches THROWN a round by one man: junior middleweight 56, featherweight 59, junior welterweight 59
(CompuBox notes quoted on BoxingScene / BoxRec); welterweight LANDED average 17 a round. A real combination is 2-4 punches. So a real round is
~57 punches in ~15-20 bursts. In the game one card stands for a burst's key punch: ~11 punches a man a round (today 10.2), so one game
punch ~ 5 real ones, and a turn should hold one real combination (2-3 punches, cost 3-5) plus one choice (guard, step, fake: +1).
That needs **4 AP** for jab-cross + a choice and **6** for jab-cross-hook + a choice; 3 AP fits only jab-cross with nothing else (the owner
was right: too little).

**The sweep** (final steal rules; 4 seeds x 60 bouts, both house bots; bank = 2 turns each time; costs x1 - the costs are already the
1/2/3 scale the brief names, a x2 rescale with doubled AP is the same game):

| AP a turn | cards a turn median / mean (p10-p90) | punches a turn | turns with 2+ punches | AP fits 2-punch+1 / 3-punch+1 | turns a round | decisions a round a man | punches a round a man | seconds a round (cards chained) | styles silk / iron / ghost | pairings | ending early |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 4 | 2.5 / 2.46 (1-4) | 1.63 | 50.75% | 87.57% / 11.88% | 9.3 | 20.72 | 10.28 | 30.1 (24.92) | 53.13 / 62.5 / 34.38 | 36.25-70 | 38.35% |
| 5 | 2 / 2.57 (1-5) | 1.78 | 49.8% | 80.53% / 27.25% | 9.3 | 21.9 | 10.98 | 31.47 (25.9) | 52.5 / 45.63 / 51.88 | 47.5-56.25 | 34.6% |
| 6 | 2 / 2.68 (1-5) | 1.85 | 47.75% | 79.35% / 70.08% | 9.1 | 22.3 | 11.03 | 31.8 (25.95) | 43.75 / 56.25 / 50 | 32.5-55 | 40.85% |
| 7 | 2 / 2.69 (1-5.25) | 1.86 | 44.72% | 79.83% / 70.45% | 9.15 | 22.65 | 11.03 | 31.85 (25.95) | 46.88 / 47.5 / 55.63 | 36.25-52.5 | 36.65% |
| 8 | 2 / 2.7 (1-6) | 1.87 | 42.17% | 80.45% / 70.17% | 9.2 | 22.73 | 11.18 | 32 (26.07) | 50.63 / 40 / 59.38 | 35-55 | 36.25% |
| today | 3 / 3.17 (1-5) a lead | 2.40 | 81.7% | - | 9.4 exchanges | 11.5 | 10.2 | 22.6 | 58.95 / 42.73 / 48.33 | 51.25-66.65 | 30.28% |

**Pick: 5 AP a turn, bank 10.** The AP is NOT what ends a turn: from 5 to 8 AP the cards a turn barely move (2.57 -> 2.70), because turns
end on a read, a knockdown or a crit, or when the man ends it himself. What the AP changes is who wins: at 4 the counter-puncher drops to 34%;
at 6 and 8 the pressure fighter swings 56% -> 40% and the pairings leave 40-60. 5 is the only pace where all three styles sit at 45-55 and every
pairing at 47-56. At 5 a turn can always pay a real 2-punch combination plus one choice (81% of turns start with 4+ AP), and a full jab-cross-
hook (5) when he spends it all or brings bank (28% of turns can add a choice too). A man who wants the big 3-punch turn with a guard has to
bank first - and the other man sees that bank coming.

## The table, OFF v ON (4 seeds, 120 bouts a pairing, 360 a config, both house bots; same dice)
| | today (OFF) | the turn (ON, final) | bar | verdict |
|---|---|---|---|---|
| styles silk / iron / ghost | 58.95 / 42.73 / 48.33 | **54.8 / 48.75 / 46.45** | 45-55 | PASS (today misses it) |
| pairings | silk v iron 66.65, silk v ghost 51.25, iron v ghost 52.1 | 52.5, 57.08, 50 | 40-60 | PASS |
| ending early | 30.28% | **34.45%** | 25-35 | PASS |
| thinking premium (two-step v one-step bot, 72 bouts) | 43.0% (seeds 44 / 33 / 33 / 61) | **52.8%** (39 / 50 / 50 / 72) | not lower than OFF | PASS (noisy: 72 bouts) |
| ALWAYS-BANK (one card, then END TURN) v plain on the same dice | - | 53.6 v 52.6 = **+1.0** | under +3 | PASS |
| ALWAYS-SPEND (never ends while a card is legal) | - | 44.7 = **-7.9** | under +3 | PASS |
| ALWAYS-COUNTER (fires back at every counter card) | - | 42.8 = **-9.8** | under +3 | PASS |
| ALWAYS-DEFEND (blocks / slips the counter card the right way) | - | 57.1 = **+4.5** | under +3 | **MISS** |
| turns (exchanges) a round | 9.4 | 9.3 | - | |
| turn changes a round | 5.5 lead changes | 9.3 (every turn passes) of which **1.7 steals** | - | |
| cards a turn | 3.2 a lead | median 2.75, mean 2.62, p10-p90 1-5 | - | |
| punches a turn, turns with 2+ punches | 2.40, 82% | 1.79, 50% | - | shorter than a real combination (below) |
| punches a round a man | 10.2 | 11.0 | - | |
| clinches a round | 0.51 | 0.84 | - | |
| **decisions a round a man** | 11.5 | **22.1** | - | twice as many |
| **seconds of watching between two of his decisions** | 1.96 | **1.44** | under 2 s | PASS |
| **seconds a card** | 0.75 (inside a combination) | **1.29** | under 2 s | PASS |
| **seconds of watching a round** | 22.6 | **31.8** (26.1 with the cards of a turn chained) | under 25 s | **MISS** |
(+ a knockdown count: ~2.2 s a round on average in both.)

Seconds are counted from the log lines with the screen's own pace (scripts/ui/fight4: 75 ms a frame, a punch run ~10 frames = 0.75 s,
the walk home after a scene ~0.38 s, a step 0.5 s, a fake 0.6 s, a clinch 1.2 s, guard up 0.4 s, a knockdown count 9 s kept apart).
"As today's screen" plays every card as its own scene with the walk home; "chained" keeps the men in their guard between the cards of
one turn (the think loop already does that) and walks home once a turn.

## The levers (3 at most) and the fixes
Fixes first - the rule as written did not work, these are not tuning: per-card defence pay (`ansOnce`), the clinch not taking the turn,
the combination bonuses across a turn, the step limits per turn, and a crash in the first run's code (`setLeadTurn` read `G.f[o].n` with
`o` a fighter).
1. **AP a turn = 5** (sweep above).
2. **Bank cap: tried 1 turn (5) instead of 2 (10). Kept at 2.** It did not help: ALWAYS-BANK went +6.7 -> +7.4 and ALWAYS-DEFEND
   +7.1 -> +7.9 (plain 48.2 on those dice). The bank was not the hole.
3. **Which reads steal** - the lever that mattered. First build (block of a medium+ punch, any slip / roll, a trade that lands all steal):
   silk 72 / iron 41 / ghost 38, 4.6 steals a round of 9.6 turns - every other turn was stolen, mostly by slipping the jab. Then:
   a slip / roll steals only a medium or heavy punch (`stealSlipW` 2): 53 / 49 / 48; a block steals only a heavy punch (`stealPow` 3):
   54 / 46 / 49, but ALWAYS-BANK +6.7 (short turns dodge the counter); a trade never steals (`stealTrade` 0): the final row, ALWAYS-BANK +1.0.

Not adopted (measured): 8 turns a round (the seconds lever) gives 27.7 s (22.7 chained) but silk 61 / iron 46 / ghost 43 - the
out-fighter likes a shorter round.

## Misses, plainly
- **ALWAYS-DEFEND +4.5.** Answering the counter card with the right block or slip, every time, beats the plain bot. The counter card is
  shown like any other card, so the right defence is easy to see, and a counter cannot be stolen, so defending it costs nothing in
  tempo. The bot sometimes trades instead. A human will learn to always defend, and then the counter is worth little. Next step (not one
  of the 3 levers): the counter meets the defence at -15 (he is still turning from his own punch), then re-probe.
- **31.8 s a round (26.1 chained), against 22.6 today.** A round has twice the decisions, and each card ends in its own scene. Chaining the
  cards of a turn on screen brings it to 26, still over 25. Cutting turns breaks the styles. The real speed win is per decision (1.4 s).
- **A turn holds fewer punches than a real combination** (1.8 a turn; 50% of turns have 2+ punches, against 82% today). The AP allows
  more. Turns end because the bots end them, or a read steals them. A player who wants combinations can throw them, and the pace leaves
  room for that.

## The greybox page
**proto/twohands/turnap.html** (+ turnap_page.mjs = the driver, turnap_rules.mjs / turnap_bots.mjs = copies of the scratch rules and bots,
used by nothing else). Plain boxes and numbers: both men's head / body / stamina / guard, AP pips, bank pips, "kept for his counter" pips,
GUARD UP; the card row (each punch with hit %, crit %, damage, AP cost; fakes; steps; GUARD UP; END TURN with what goes to the bank); when
he leads, the card he shows and your answer row (each with its stop % or hit %, stamina cost); the log. You v the house bot (one-step),
pick both fighters. node --check on every module and on the page's inline script; `ops/research/turnap1/page_smoke.mjs` plays 9 bouts through
the page's own driver with a random player: `TURNAP_PAGE_SMOKE ok bouts=9`. Nothing was opened in a browser. The page shows
"v0.596.turnap1"; version.js is not in my owned files, so the changelog line is left for the main session.
It is a prototype to feel the turn - the product is the .exe.

## Depth read (balance + depth only; nobody has played it yet)
What it adds: a real choice after every card (go on, bank, guard up) made with the result of the last card in view; a visible tempo resource
(the bank: "he is saving for a big turn"); a risk ladder on every punch (a heavy punch into a block, a medium one into a slip, loses the
turn AND eats a +15 counter); fakes matter more (a fake that draws a block steals for the defender, one that draws a slip makes the next
card worse to slip). What it loses: the defender's guess. Today he sees one punch and has to guess the rest; here every card is shown before
he answers, so his read is mostly arithmetic on the shown odds. The only hidden thing left is the fake. The thinking premium held
(52.8% v 43%) and no spend / bank / counter habit wins. But ALWAYS-DEFEND does, and that says the counter step is solved. **My read:
balance 7, depth 6 as built.** It reaches 7 on depth if the counter can't be read for free (the -15 above) and one more thing is hidden
(for example a face-down card at +1 AP that is revealed only when it lands), each probed the same way.

## The .exe build
Files: scripts/rules/fight4/F4Core.gd (+ a turn module, ~150 lines: startTurn, the one-card setLead, turnNext, the steal reads, ansOnce;
the JS -> GDScript match test re-dumped), scripts/ui/fight4/Fight4Show.gd + Fight4Beats.gd (one card a scene, the cards of a turn chained,
the counter cue), Fight4RingPlay.gd (no walk home inside a turn), the HUD/plates (AP + bank pips, END TURN / GUARD UP, an answer row on
every card). About **2-3 sessions**: one for the rules port + match tests, one or two for the screen and its flow test.

## For the owner, in plain words
You play one card, see what happens, then play another or stop. 3 points a turn was too few, as you said: a real 1-2 and one more move
(a step, a guard, a fake) needs 4, a 1-2-hook needs 5. We tried 4 to 8. Every pace from 5 up gives the same game, because a turn rarely ends
on points: it ends when he reads you or when you stop. But 5 is the only pace where all three fighter types stay fair. So: **5 points a turn,
and you can save up to 10.** If he blocks your big punch, or slips your cross or hook, your turn is over and he hits back first. A slipped jab
doesn't count. Each decision comes quicker (about 1.5 s of watching between your choices, against 2 s now). But you make twice as many
choices, so a round takes longer to watch (about 26-32 s, against 23 s now). One weakness to fix next: when he hits back first, blocking it
is always right, so the hit-back means little. A plain test page is at proto/twohands/turnap.html, so you can feel the turn before we build it.

## Files
- ops/research/turnap1/turnap1_scratch.patch - every scratch change against HEAD's rules / bots / deep / habits / sim (the BODYDRAIN1 edit
  another worker has in the repo working tree is not in it).
- ops/research/turnap1/turnap_probe.mjs - the probe (styles, pairings, early, steals, cards a turn, AP fit, decisions, seconds, habits,
  think); page_smoke.mjs; *.jsonl - every run behind the numbers above (sweep*.jsonl, main.jsonl, habits*.jsonl, think*.jsonl, exch8.jsonl).
- proto/twohands/turnap.html, turnap_page.mjs, turnap_rules.mjs, turnap_bots.mjs.

TURNAP1 DONE
