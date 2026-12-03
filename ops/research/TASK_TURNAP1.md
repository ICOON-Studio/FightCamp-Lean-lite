# TURNAP1 - his turn idea: one card at a time, action points, bank up to 2 turns, a correct read steals the lead (S596)

Kind: probe (scratch copy only, node) + a greybox play page for the owner. Model: claude-opus-5-5. Discipline: boxing (fight4).
Read first: ops/research/WORKER_S566.md, this brief, proto/twohands/core/fight4_rules.mjs WHOLE (324 lines: phases lead ->
answer -> react; stamina = card cost, regen 2, bank 1, guardFade, slipEnd, counterLead), fight4_bots.mjs, fight4_think.mjs (the
thinking premium), fight4_habits.mjs, docs/FIGHT4BAL1_RESULT.md (the `plain` control), ops/research/fight4bal1/probe_tools.patch.

## His words (3 Dec, verbatim)
"the logic turn of event should be the player plays a card , it get resolved and then he can continue with another card on the
same turn until he has no action points or to reserve them for next turn (cannot accumulate more than 2 turns) , or if opponent
react correct he takes lead and player can counter or defend , give player options what do you think and make it faster ?"
(It follows his earlier idea, a real-time timeline with energy that refills. Claude's call: this turn form replaces it - it keeps
the thinking and is faster; say so in the result.)

## The rule to build in the scratch copy (TUNE.turnAP, OFF = today's game byte-identical)
1. A TURN: the leader gets AP each turn (a tired man fewer - stamina stays as the long-term tank and caps the AP). HOW MANY IS
   THE MAIN QUESTION - the owner on 3: "3 action points sound too little for all the actions you described , try to find the
   right turn pace". Find the pace (Do step 3b), do not assume it.
   He plays ONE card, it resolves at once (the defender answers THAT card with what he sees), then he chooses again: another card,
   or END TURN (unspent AP banked; the bank never holds more than 2 turns' AP = 6), or GUARD UP (1 AP: his block for the other
   man's turn).
2. A CORRECT READ STEALS THE LEAD: a slip / roll that works, or a block of the right zone on a power punch, ends his turn; the
   reader gets the lead and a counter window first; the old leader then picks: COUNTER (from his remaining AP + bank), DEFEND
   (block / slip, 1 AP), CLINCH (2 AP, survival) or STEP BACK (1 AP).
3. AP COSTS = the cards' current costs (jab 1, cross / hook 2, overhand / uppercut 3, feint 1, step 1). Both men's AP and bank
   show (pips) - the bank is information the other man reads, not a hidden trick.
4. Everything else stays (guardFade per card of the turn, feint any punch, outBody, slipEnd, the corner).

## Do
1. Scratch: E:\FightCamp\wt_tmp\TURNAP1\core = a copy of proto/twohands/core + probe_tools.patch. Never the repo's rule files.
2. Bots: both bots play the new turn (one card, look, next card or end; bank when the other man's bank is high; counter vs
   defend by odds). One-rep trial first.
3. Measure, OFF v ON, 4 seeds, both bots, 120+ bouts a pairing: styles 45-55; ending early 25-35; the thinking premium
   (fight4_think) not lower than OFF; ALWAYS-BANK / ALWAYS-SPEND / ALWAYS-COUNTER / ALWAYS-DEFEND habits each beside the `plain`
   control on the same dice - each under +3; lead changes a round; DECISIONS A ROUND and the SECONDS OF PLAYBACK BETWEEN TWO
   DECISIONS (his "make it faster": target under 2 s a card, under 25 s of watching a round) - count them from the log lines with
   the screen's current card timings (scripts/ui/fight4/Fight4Show.gd).
3b. THE TURN PACE (first, before the full table): ground it in real boxing - punches thrown a round (CompuBox averages, cite
   the source) and how many punches a real combination holds (2-4) - then sweep AP a turn 4 / 5 / 6 / 7 / 8 (and the costs
   x1 or rescaled, e.g. jab 1, cross 2, hook 2, power 3, feint 1, step 1, guard 1), bank cap = 2 turns each time. For each:
   cards a turn (median, spread), how often a full real combination plus one defensive or step card fits, turns and decisions a
   round, cards a round v the real punch count, seconds of playback a round, and the bars below. Pick the pace where a turn
   holds a real combination with room for one choice (guard up, a step, a feint) and the bars hold; say why in one paragraph.
4. Tune at most 3 levers (AP a turn, bank cap, steal on which reads) if a bar misses. Report each.
5. GREYBOX PAGE: proto/twohands/turnap.html - the new turn only, plain boxes and numbers (AP pips, bank pips, the card row, the
   answer row, the log), no art, using the scratch rules, playable v the bot. It is a prototype to feel the turn, not the product
   (the product is the .exe). Node-check every edit; open nothing on his monitors (no browser).
6. Your honest depth read (balance + depth only, no fun score - not played by him yet). Then two lines: what the .exe build would
   change (screen files) and how long.

## Feedback loops
Bank -> a bigger next turn -> more damage -> the other man banks to answer: cap = bank max 6, and the bank shows. A steal -> the
counter -> a counter-steal: cap = one counter window per steal, a counter cannot be stolen. Tired -> fewer AP -> fewer cards:
cap = AP floor 1. One-rep trial before the full probe.

## Not allowed
No edit to proto/twohands/core/*.mjs or scripts/; no Godot; no questions. Long runs write to files.

## Contract
- OWNS: E:\FightCamp\wt_tmp\TURNAP1\, ops/research/turnap1/, proto/twohands/turnap.html (+ a turnap*.js beside it if needed),
  docs/TURNAP1_RESULT.md
- REGRESSION: the repo's `node proto/twohands/core/fight4_check.mjs` stays bad=0 (you touch nothing there)

## End
docs/TURNAP1_RESULT.md (the rule as built, the table OFF v ON with controls, each bar's verdict, speed numbers, the greybox page's
path, the depth read, the .exe estimate, a plain paragraph for the owner). Last line `TURNAP1 DONE`. `git pull --rebase` (never
--autostash), commit your paths by pathspec, push, stop.
