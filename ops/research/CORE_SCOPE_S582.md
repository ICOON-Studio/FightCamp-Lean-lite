# CORE SCOPE (S582) - attack and defence first, then the fun of the exchange

Replaces the direction question Q-S294-357 (DEFENCE_SCOPE_S582.md keeps the measurement of today's free guard).

## The owner's direction (S582, verbatim where short)
- "defence is the most important mechanic in the game"; on the free guard: "this breaks everything so far".
- "SHOULDn't YOU sTART WITH ATTACK AND DEFENCE GUARD and then WORK YOUR WAY TO MAKE FUN THE EXCHANGE WITH Turn-based,
  deckbuilding elements, add risk-reward tension, timing, and synergy" - with five parts: (1) defence active, not passive:
  parry / counter windows, High / Low zones, block decay + guard break; (2) telegraphing and mind games: partial intent, a
  face-down card; (3) combo chains and stance synergies (his S582 "step in + jab = step-in jab"); (4) risk-reward stamina:
  overcommit -> Gassed / Fatigue cards, body and leg damage that lowers the other man's energy; (5) deckbuilding between
  rounds (corner sideboard) and fights (fight-camp drafting).
- His sample exchange: 3 stamina a turn, draw 5, BOTH QUEUE IN SECRET, then the plans resolve beat by beat by speed;
  Step In walks into a calf kick; a feint makes a Slip fire on empty air and the Cross Counter behind it fails; a hook that
  swings short costs guard. Plus "the pocket": trading at Close raises the stakes (more damage, no safe exit), a
  fast / heavy / counter triangle, a heat meter, a clash camera and a Wobbled state.

## Decisions (Claude, the developer; say if any is wrong)
1. THE EXCHANGE IS SIMULTANEOUS (his example): both plan blind, reveal, resolve in beats; inside a beat steps first, then
   strikes by speed. The alternating grid (v0.581) stays playable as the reference until the core beats it in his play.
2. ONE ENERGY: 3 stamina a turn (his example), refilled each turn, never banked. Cards cost stamina. No action points.
3. A DECK AND A HAND: each fighter's style gives a starter deck of ~12 cards; draw 5 a turn. (Today every card is always
   there - not a deckbuilder.)
4. TWO BARS: health (head, body) and a GUARD METER. Guard is never free: blocking takes a card; every hit it takes chips
   the meter; at 0 = GUARD BREAK (the next clean hit is a critical, he is wide open for that beat). The meter comes back
   slowly each turn, faster if he does not attack.
5. DEFENCE CARDS ARE READS: High Guard (head shots blocked, chips the meter), Low Guard (body shots), Slip (a straight
   misses; on a dodge -> a free counter or a draw), Roll (a hook misses; same), Step Back (out of range). A reaction fires
   on the FIRST strike that comes - so a feint can spend it.
6. THE TRIANGLE: fast (jab, one-two) interrupts heavy; heavy (overhand, uppercut) breaks a shell (big guard chip);
   counters punish fast combos. No card beats everything.
7. BOXING FIRST (scope rule): the kick cards and the takedown in his example come with the kickboxing deck after the core.

## Phases (each: greybox rules -> bots -> agents' league -> two fresh critics 8+ depth / 8+ fun -> his play)
P1 THE CORE - simultaneous exchange, strikes, the five defence cards, guard meter + break, the triangle, 3 stamina,
   draw 5, the grid for range (step in / out). Fixed starter decks per style. Page core.html (greybox).
P2 READ HIM - partial intent (the kind of his next move, not the card: S579 showed a fully shown, committed plan loses);
   one face-down card a turn (a feint or a trap).
P3 COMBOS AND THE POCKET - combo keywords (step in + jab = a Step-in Jab; jab -> cross costs 1 less), rhythm states
   (3 strikes = Aggressive: +damage, weaker guard; 2 defences = Counter stance), the pocket at Close, the heat meter.
P4 RISK - overcommit past stamina for one more shot -> Gassed cards shuffled into the deck; body / leg damage lowers his
   energy or discards his movement card; Wobbled (survival cards next turn).
P5 THE DECK BETWEEN - corner sideboard (swap 2-3 cards between rounds); fight-camp drafting toward an archetype and removing
   weak cards (joins the build-up greybox, proto/twohands/buildup/).
P6 THE FEEL - clash camera, impact, crowd, the Wobbled look (after the rules hold).

## Feedback loops
- Guard meter: blocking -> meter chips -> break -> crit -> he blocks more? Cap: the meter regenerates each turn; a break
  lasts ONE beat. Loop to watch: turtle -> break -> turtle again (bars: a turtle must lose).
- Successful slip -> free counter / draw -> more cards -> more slips? Cap: one free counter a turn, a draw at most 1 a turn.
- Heat (P3): trading -> heat -> cheaper cards -> more trading. Cap: heat resets at the turn's end; guard regen 0 at max heat
  ends it (someone gets rocked).
- Gassed cards (P4): overcommit -> dead draws -> weaker turns -> overcommit to catch up? Cap: at most 2 Gassed in the deck.
- One-rep trial before every probe: 1 bout per pairing, read 3 logs.

## P1 bars (bots: mixed + a reader; then the agents)
1. Every style 42-58% on 2 fresh seeds.
2. Fixed lines lose: all-block (turtle) < 35%, all-attack (rush) < 40%, always-the-same-defence < 40%.
3. Every defence card used; none over 45% of the defences played; a right read pays (counter / draw) in 25-50% of tries.
4. The triangle shows: fast beats heavy, heavy beats a block, a counter beats a fast combo - each >= 55% head to head.
5. Body shots >= 20% of the damage; stoppages 50-75%; no turn with nothing to do (a hand always has a playable card).
