# MATCH31 - two card-game rules on the fight: AGONIA's match-the-last-card and 31's bust (probe on a rules copy, then he plays the best) (owner S597)

Kind: mechanic design + greybox probe (rules copy) + critics + a test page; the build waits for his board answer.
Model: claude-opus-5-5. Discipline: boxing (fight4) first; the kickboxing deck inherits it if the probe holds there.
Why: owner S597 "what if we make the cards work something like a poker hand using some of his opponent cards to combo , same for his
opponent or somehthing like the other fun card like Αγωνια or 31". Told the three readings (poker = shared openings, Agonia = match
the last card, 31 = push your luck) and the pick (Agonia's matching as the core, 31's bust as the combo limit, poker last), he
said "Yes, test both".
Read first: ops/research/WORKER_S566.md, this brief, proto/twohands/core/fight4_rules.mjs (the lead, the answers, the combination
limit comboMax / seqMax, stamina), fight4_bots.mjs + fight4_think.mjs (the look-ahead bot), fight4_habits.mjs,
ops/research/TASK_HIDDEN1.md (same probe shape, the thinking premium), the S596 turn idea (memory project_s596_turn_idea: one card
at a time, 5 AP) and the METHOD lines in NEXT_SESSION_PROMPT.md. Run `python ops/Tools/prior_research.py agonia crazy eights push
your luck bust combo chain` and say which verdict you follow.

## The two rules (Claude, designer - the probe may change the numbers, not the shape without saying why)
A. AGONIA - MATCH THE LAST CARD (switch TUNE.match):
   - Every punch you throw must match the LAST punch thrown in the exchange (his or yours) by ZONE (head / body / legs) OR by
     TYPE (straight / hook / uppercut / kick). The first punch of a combination matches his last punch of the previous exchange;
     the very first punch of a bout is free.
   - A card that matches by BOTH (body hook after his body hook) is a CLEAN COUNTER: +X hit (probe 8-15).
   - SPECIALS (the Agonia cards, mapped to boxing):
     * the FEINT is the 8: it matches anything and names the next zone (his answer must cover that zone, or he is open);
     * a combination that lands 2+ in a row on the ropes is the 7: his next exchange starts with -2 stamina ("draw two");
     * a slip or roll that makes him miss is the 9 (skip): you throw a free counter that need not match.
   - Nothing that matches in your hand = you must step, breathe or answer only ("you pass") - the deck pressure.
   - The card face shows a small MATCH mark (zone / type) when a card can be played; the rest grey with the red reason
     ("must match BODY or HOOK").
B. 31 - THE BUST (switch TUNE.bust):
   - Each punch has a LOAD (jab 4, cross 7, hook 8, uppercut 8, body shots +1, kicks 9-11: tune). The combination's load is the sum.
   - Up to the line (probe 25-31): damage +L% for the load you carry (probe L: a full 31 gives +15-25%).
   - Over the line = BUST: the combination stops at the punch that crossed it, you lose Y stamina (probe 2-4) and he gets a free
     counter (crit +15). The throw strip shows the running load "22 / 31" in the slot line (no glow, owner S597).
   - It replaces comboMax for that variant (seqMax still caps clicks).
C. BOTH TOGETHER (match + bust).

## Do
1. A COPY of the rules + bots in proto/twohands/tools/match31/ (never edit the live files; other workers are on them). match 0 /
   bust 0 = today, 0-diff on 50 seeded bouts. The look-ahead bot must PLAY by the new rules (matching, load), not ignore them.
2. One-rep trial: one printed bout per variant (A, B, C): every chain, every bust, every special.
3. Probe, 4 seeds x 240 bouts per variant v today, look-ahead bots, intervals. Report per variant:
   - THINKING PREMIUM (reader v blind, as HIDDEN1): +8 points or more, and higher than today's.
   - DEPTH: how many real choices a turn (cards legal and not dominated); today v variant. Target: more than 2 real choices in 70%+
     of turns; "you pass" (nothing legal) in under 15% of turns.
   - BALANCE: no card over 40% of leads, leader's win share 45-60%, stoppage rate within +-5 of today; under B: busts in 5-20% of
     combinations (a bust that never happens is no lever; always = a trap).
   - COUNTER RATE (A): clean counters per bout; the 7 / 8 / 9 specials each used 3%+.
   - A degenerate check: a bot that always plays the longest legal chain / always stops at the line - must not win 60%+.
   Tune inside two rounds; report what failed.
4. Two fresh critics (one checks the code of the copy): DEPTH and BALANCE only (no fun score: not built and played, owner S596),
   bar 7, each with THE LIST TO 10/10 and its 10/10 drawn (tools/render_mockup.py).
5. The best variant (and today beside it) on a TEST PAGE he can play: proto/twohands/fight4_match.html?v=A|B|C (own file, loads the
   copy, version line on screen, the hand in the zone columns of f4_hand.js, the red reason on a card that cannot be played). One
   ops-board button "CARD GAME TEST (Agonia / 31)" in ops/Tools/opsboard/roadmap.html PAGES. A map ops/research/MATCH31_MAP_S597.md
   (rules, numbers, probe table, the menu table: hand, card face mark, throw strip load, narrator cause line). Post
   `python ops/Tools/agent_comms.py ask "Card game rules test (match the last card / bust at 31): which do you want?" --options
   "Agonia match|31 bust|Both|Neither" --attach ops/research/MATCH31_MAP_S597.md`. STOP there.

## OWNED FILES
proto/twohands/tools/match31/ (new), proto/twohands/fight4_match.html (new), ops/research/MATCH31_MAP_S597.md, docs/MATCH31_RESULT.md,
docs/match31/, ops/previews/s597_match31/, ops/Tools/opsboard/roadmap.html (the one PAGES line). Node + the browser only. Own clean
worktree off main. Commit by pathspec. Long probes write to a file. No glow (owner S597). If ArcheAge runs and RAM passes 85%, say
so to the main session (it pauses only on his word).

## Prior research
S585 (thinking not guessing), S586 (something visible to react to, odds on every option), KICKSPEC1 (a special is worth its
answers), CORNER3 (bonus size before choice), TURNAP3 (his one-card turn), HIDDEN1 (same premium measure).

## What would a human do?
A card-game designer: Crazy Eights / Agonia works because the last card both limits and offers - your move is shaped by his. Boxing
already works that way (a counter answers what he threw). 31 / blackjack works because stopping is a decision. Make both true in
numbers and check a bot cannot farm the matching or sit just under the line.

## Prefab check
Our rules engine and bots; the classic rules of Agonia (Crazy Eights family) and 31, read for structure in our own words.

## Feedback loops
1. Matching -> clean counters -> he leads less -> fewer cards to match -> fewer counters: a balancing loop; COUNTER RATE watches it.
2. Load bonus -> longer combinations -> more busts -> free counters -> shorter combinations: balancing; the bust band watches it.
3. "You pass" -> he leads more -> more cards to match next turn: capped by the step / breathe options; the pass rate bar.
Trial: print the chain and the load line in the one-rep bout before the full probe.

## Acceptance
Three variants measured with intervals, two critics 7+ on DEPTH and BALANCE (or the failures named), the test page on the board,
his question posted.
