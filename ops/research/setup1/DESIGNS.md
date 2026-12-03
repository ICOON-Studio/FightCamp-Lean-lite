# SETUP1 - three designs for setting up moves, scored, and the pick (S596)

Read with ops/research/SETUP1_STUDY.md. Owner rules kept by all three: thinking not guessing, something visible to react
to, numbers on every option, icons + numbers (no sentences on the fighters), no hidden simultaneous picks, at most one
added click, details on hover. Balance and depth only (nothing here is played yet - no fun score).

## Design A - THE MARK (a visible mark a setup leaves on the opponent; a later move cashes it)

Rule.
- A LIGHT attack of the leader (weight 1: Jab, Body Jab, Stiff Jab; in MMA Teep, Low Kick feint-weight, Tie, Pummel; on the
  ground a light ground punch or a Pass attempt) that the defender ANSWERS WITH HIS DEFENCE - a Block of that zone, a Slip
  of a straight, a Roll of a hook (MMA: a Check of a low kick, a Sprawl, a Frame) - leaves a MARK on him, named by where his
  defence went: HIGH, LOW, SLIP (head moved outside), ROLL (head ducked). It is set whether the defence worked or not: he
  reacted.
- The mark opens its HOLE on the other side: HIGH -> body punches; LOW -> head punches; SLIP -> hooks and uppercuts;
  ROLL -> straights. A medium or heavy attack of the SETTER into the hole gets **+markCrit (15) crit**, and the answer that
  covers the hole is **markPen (15) worse** (his hands were elsewhere).
- Throwing into the hole CASHES the mark: it is gone, landed or not. Light attacks never cash and heavy ones never set,
  so a payoff cannot set up the next payoff (no self-feeding loop).
- It lasts markN (2) exchanges after the one that set it; one mark on a man at a time (a new one replaces it).
- The defender's clears: a successful Step back, a held Clinch (both cost stamina), the round bell.
- markStack (OFF in the first probe): the same mark set again while it is live goes to x2 (+30 / -30), never more.
TUNE keys: setup 0/1, markW 1, markN 2, markCrit 15, markPen 15, markStack 0.
Screen: on the marked man's panel (never on the fighter), one chip: an arrow icon + the word + the exchanges left, e.g.
"[down-arrow] LOW 2". On the setter's cards that cash it, a gold edge and "+15 crit" as its own line in the crit breakdown
("he was set up"); on the defender's answer buttons the covering answer shows "-15". Hover: "He blocked your body jab:
his hands went low. Head punches +15 crit for 2 exchanges; his Block high -15."
The defender's answers: (1) cover the hole anyway at -15; (2) answer another way (the hole only bites the cover); (3)
reset - Step back / Clinch, paying their stamina; (4) take the lead himself and keep the setter answering until it wanes.
Clicks added: none (it rides on the punches and answers already picked).
Feedback loops: setup -> mark -> payoff. Caps: a mark lasts 2 exchanges, one at a time, cashed once, set only by light
attacks and cashed only by medium/heavy ones, cleared by a reset. A payoff that lands keeps the lead (an existing rule),
which lets him set again - capped by the 2-exchange life and the light-then-heavy price (stamina).
Boxing: Jab, he Blocks high -> HIGH 2 -> next exchange his Left Body Hook +15 crit, Block low -15.
Kicks: Low Kick, he checks -> LOW 2 -> the Head Kick +15 crit, Block high -15 (the classic).
Clinch: Pummel, he pummels back (frames) -> FRAMED 2 -> the Knee to the body / the Trip +15.
Ground: a light ground punch he blocks high -> HIGH 2 -> the Pass (or the Arm Lock) +15 to land.

## Design B - CONDITIONING (what he has shown, and how the other answered, is tracked and shown; the switch pays)

Rule.
- Each man has a SHOWN strip: the last 3 first-punch KINDS he led with (head straight, head hook, body). For each kind the
  defender's answer to it is recorded on screen ("you Blocked high 2 of 2").
- When a man leads with the SAME first kind as his last 2 leads, the defender's matching answer is "grooved": +conditionGroove
  (10) to stop it. When he then SWITCHES (a first punch of another kind after 2 the same), that exchange's punches get
  +switchCrit (15) crit, and the grooved answer -switchPen (15).
TUNE: condition 0/1, groove 10, switchCrit 15, switchPen 15, memory 3.
Screen: a 3-slot strip on each panel with kind icons; a "GROOVED x2" badge on the defender; a "SWITCH +15" chip on cards.
Defender's answers: answer the switch (it is shown when it comes - the first punch is visible), stop answering on autopilot.
Clicks: none. Loops: repeat feeds groove, switch spends it; memory 3 caps it.
Kicks / clinch / ground: low-low-HIGH kick; tie-tie-TRIP; pass-pass-SUBMISSION.
Weak spots: the switch is visible on the first punch, so the defender simply changes his answer - the switch bonus pays
only against a lazy defender (the bot reads it, a human reads it) unless the bonus sits on the 2nd/3rd punch, which is hidden
(guessing). And "repeat twice" is a rhythm the bot finds at once: risk of one dominant line (jab-jab-SWITCH every time).

## Design C - THREAT PAIRS (every move has a partner that attacks the opposite answer; playing one raises its partner)

Rule.
- A fixed table of pairs: Jab <-> Body Jab, Cross <-> Body Cross / Left Body Hook, Hook <-> Uppercut, Low Kick <-> Head Kick,
  Shot <-> Knee / Overhand, Armbar <-> Triangle. Playing one (landed or answered) makes its partner LIVE: the partner costs
  1 less stamina and gets +pairCrit (10) next exchange. The defender sees the live partner as a lit card in the setter's row.
TUNE: pairs 0/1, pairCost 1, pairCrit 10, pairN 1.
Screen: the partner card lit in the setter's visible kit, "-1 cost +10 crit".
Defender's answers: he knows exactly which card is live, covers it, and the setter's best play is then the ORIGINAL again.
Clicks: none. Loops: pair A lights B, B lights A - a ping-pong loop; cap: pairN 1 and the cost of each.
Weak spots: it is a fixed combo table (owner S584: "cards combine" - he dislikes canned combos), it ignores what the
defender actually did (a pair lights even when he did not react), and the ping-pong is one dominant loop.

## Scores (Claude, 1-10; balance risk: 10 = safest)

| | Depth | All disciplines | Readability | Balance risk | Build cost (10 = cheapest) | Sum |
|---|---|---|---|---|---|---|
| A - the mark | 8 (the defender's own answer creates the opening; he chooses to cover, dodge another way or reset) | 9 (block/check/sprawl/frame are all "a defence that went somewhere") | 8 (one chip, one card line) | 7 (one bonus, short life, cashed once) | 8 (about 15 lines of rules + one bot term) | **40** |
| B - conditioning | 6 (a visible switch is easy to answer; real bite only on hidden cards = guessing) | 8 | 6 (a strip + badges + counts) | 5 (repeat-repeat-switch rhythm) | 6 | 31 |
| C - threat pairs | 5 (a canned table; ignores the defender) | 7 | 8 | 5 (ping-pong loop) | 8 | 33 |

**Pick: A, THE MARK**, with two grafts:
- From B (conditioning): markStack - the same mark set twice while live goes to x2. Built as a TUNE switch, OFF in the
  first probe, measured second (it is the "repeat, then switch" pattern of real fighting).
- From C (threat pairs): the HOLE table IS the pair table, but driven by what the defender DID, not by what the setter played
  - each mark has exactly one partner side, shown on the cards that cash it.
Not taken: B's 3-slot strip (bookkeeping), C's cost discount (it pays even when he did not react).
