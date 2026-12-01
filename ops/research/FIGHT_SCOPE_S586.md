# FIGHT_SCOPE_S586 - the fight redesigned: an OPEN exchange with odds (hit chance, crit chance, crit damage)

Owner, S586, after playing core3 live against Dola: "it still feels like a guess , i want you to properly design the
rules and the fight , check your researches , design it as a proper game ,with depth and ease of access , i want to see
critical damage ,crit chance, etc". This page is the scoped plan (CLAUDE.md rule 8): the verdict of our own research, the
direction, a first rules draft, the bars, the phases. Numbers marked EST are estimates until the greybox measures them.
HE SAID YES (S586, Q-S294-362): "yes build". Build order = the phases at the bottom; his play of P3 is the gate.

HE THEN NAMED IT EXACTLY (same session): "the issue is not its a guess the issue is there nothing to react to other step
back to save helath or stamina". So the measure of this design is REACTIONS: at every moment something visible is coming
at you or opening up, and you have several real answers to it - not one escape. The direction below was already "one man
leads, the other answers what he SEES"; his words make the answers the centre of it.

## Reactions (the centre, his words)
- YOU ALWAYS REACT TO SOMETHING SHOWN: the punch that is coming (its picture, its hit %, its damage, its crit %), how
  many follow, the state he is in (hurt, tired, guard low, on the ropes), who has the lead.
- FIVE ANSWERS, EACH WITH ITS OWN PAYOFF (never only "lose less"): BLOCK keeps you safe and wears his stamina; SLIP / ROLL
  can take the lead and a crit bonus; STEP BACK resets the range you want; TRADE bets your chin for his; CLINCH buys rest.
- A REACTION INSIDE THE EXCHANGE, when something happens: he MISSED -> counter now (the combination ends, you lead) or stay
  covered; you are HURT -> cover up, clinch or fire back; his GUARD BROKE or he is HURT -> press (one more punch at a crit
  bonus) or bank it. One click each, numbers shown; never more than one such window a combination.
- The LEADER reacts too: he sees what your last answers were (the row of your habits, as percentages) and builds the
  combination that beats your favourite answer - a body punch under the slip, a second jab against the step back.

## What our own research says (read again, S586)
1. THE HIDDEN PICK IS THE GUESS, in every form we built. CARDREF1 (S537), on the reference games he likes: "the two
   games nearest to ours in feel (Kungfu Card, Mixed Martial Cards) both make the defender answer A CARD HE CAN SEE and
   both hang the bout on who holds the lead"; and its warning on our own probes: "the blind forms measured as a guess or
   a lookup". core2 and core3 (S582-S585) are blind forms again: both pick in secret, at the same time.
2. LUCK_SKILL_S585: in core3 the bot that SEES his pick wins 100%. So the whole fight is the one thing the player cannot
   know. Showing more (his options, his last beat) did not change what he felt.
3. S586 trial: at 1 beat the fight collapses to slip or cross (49% of punches slipped, the pressure fighter's own cards
   0-1 a bout). Two sensible options a beat, hidden = a coin.
4. S579 (the grid): showing his whole committed turn with NOTHING uncertain is solved the other way (a reader wins
   100%). So "show everything" needs something else to carry the tension.
5. GENRE1 first pass: the duel games that work give the player FACTS to reason from (what is used up, what it costs, who
   has the edge) and UNEQUAL risks (a safe option that pays little, a risky one that pays much).
CONCLUSION: stop hiding the pick; put the uncertainty where a player can SEE it and WORK on it - in odds. That is what
"crit chance, crit damage" asks for: numbers on the table, chances he builds up, a dice roll he chose to take.

## The direction: the open exchange
ONE MAN LEADS, THE OTHER ANSWERS, AND EVERY OPTION SHOWS ITS NUMBERS BEFORE YOU PICK.
- THE LEAD (who attacks) is a thing you win and lose in the open: you take it by making him miss, by a critical hit, by
  out-jabbing him; you lose it by missing a big punch or being hurt. Round 1: the faster boxer leads. (Kungfu Card and
  Mixed Martial Cards both turn on the lead; real boxing calls it controlling the pace.)
- THE LEADER builds a COMBINATION: up to 3 punches, paid in stamina. Each punch card shows, against THIS man as he
  stands now: HIT %, DAMAGE, CRIT %, CRIT DAMAGE. Hover = where each number comes from.
- THE DEFENDER SEES the first punch and how many follow (not which), and picks ONE answer. Each answer shows its numbers
  too: BLOCK (safe: stops most, costs guard, you keep nothing) - SLIP / ROLL (risky: each punch of that kind misses at
  X%; make him miss and YOU lead with a crit bonus) - STEP BACK (out of reach at X%, gives ground) - TRADE (your punch
  goes at your hit %, his have a crit bonus) - CLINCH (ends the combination, costs stamina, the referee breaks).
- THE DICE are rolled punch by punch, in view: MISS / BLOCKED / HIT / CRIT, with the roll shown beside the chance.
- CRIT CHANCE IS BUILT, NOT GIVEN (the depth). EST: base by punch (jab 5%, cross 10%, hooks 15%, overhand / uppercut
  20%) + the boxer's Timing; +10 behind a landed jab in the same combination (the one-two); +10 to the head after a
  landed body punch; +15 on the counter after a slip or roll; +10 on a HURT man; +10 on a man with no stamina; +10 on
  the ropes. CRIT DAMAGE x1.5 light, x1.75 medium, x2 heavy (+ the boxer's Power), and a crit does something beside
  damage: it takes the lead; on a hurt head it is the KNOCKDOWN (replaces today's knockdown rule).
- ATTRIBUTES finally read as numbers on cards (RPG sense): Power -> damage and crit damage; Speed -> hit % and who
  leads; Timing -> crit %; Defence -> block / slip %; Chin -> resists crits and knockdowns; Cardio -> stamina.
- STYLES by numbers and one signature each: out-fighter (hit % at Long, wins the lead by jabs), pressure fighter (block
  % walking in, crit damage, body crits drain stamina), counter-puncher (slip %, the biggest counter crit bonus).

## What stays from core3, what goes
STAYS: the three ranges and the steps, the punch list and its pictures (landed / blocked / slipped / knockdown / get-up
runs all exist), stamina, the guard bar, the two HURT marks, three knockdowns end it, the three styles, the match server
and the seat tools, one screen with no scrolling.
GOES: both men picking in secret at the same time; the five-line table (the numbers on each card replace it); momentum
as a purse (the LEAD replaces it); Feint as a card (a feint becomes a cheap first punch that changes his answer's odds).

## Feedback loops (before any probe)
- Lead -> you attack -> you land -> you keep the lead (snowball). Caps: every combination costs stamina and a tired man's
  hit % falls; a missed heavy punch hands the lead over; the defender's risky answers TAKE the lead when they work.
- Crit -> hurt -> +crit on a hurt man -> knockdown. Caps: a knockdown resets the +hurt bonus for that round's rest of
  the exchange (he is up and covered), three knockdowns end it, Chin lowers both.
- Block is safe -> everybody blocks -> nothing happens (the turtle). Caps: blocking costs guard, a broken guard is a
  crit bonus; the judges score the leader's clean punches.
- Dice share: the better plan must usually win. Bars below; one-rep trial (60 bouts, one seed) before any full round.

## Bars (the greybox must reach them before a page is built)
- Styles 42-58% and pairings 40-60% on two bots, 4+ seeds each; fixed never-thinking lines under 10%.
- THE THINKING PREMIUM: a bot that weighs the shown odds beats one that picks at random among legal options 90%+, and a
  two-step thinker beats a one-step one 70-85% (not 97%: some dice must show, but the better plan wins).
- DICE: the better-EV choice wins the single exchange 60-70% of the time; a bout is decided by play, not one roll: no
  single roll changes the winner in more than 15% of bouts (measured by re-rolling it).
- Crits 3-6 a bout a man; knockdowns 0.3-0.8 a bout; 25-40% of bouts end early; a round is 8-10 exchanges, a bout 8-12
  minutes at his pace; a decision when you lead (the combination), a decision when you answer, and at most one reaction window inside the exchange.
- CLARITY: every number on a card has a hover that lists its parts; a new player can say why he lost an exchange from
  the result strip alone (two critics check this).

## Phases
- P0 (now): his yes on the direction - board question with the mock screen `docs/mockups/s586/fight4_mock.png`.
  ANSWERED S586 (Q-S294-362): "yes build but first prepare handoff to continue on the new session". P1 starts in S587.
- P1: the full design `docs/superpowers/specs/2026-12-01-fight4-open-exchange-design.md` (rules, every number with its
  source, the three styles, the screen), with the GENRE1 answers (John, Dola) folded in; builder check.
- P2: greybox `proto/twohands/core/fight4_rules.mjs` + bots + sim; the bars above; then the numbers table.
- P3: a clickable page against the house bot (`fight4.html`) with today's pictures - his play is the gate.
- P4: two fresh critics at 8 on depth and 8 on play (one code-checked), each drawing their 10/10.
- P5: only then the run between fights (GENRE1 part B) on top of a fight he likes.
Until P0 is answered: no new rule or fix layer in core3 or core2 (they stay playable as they are).
