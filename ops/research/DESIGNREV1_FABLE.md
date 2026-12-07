# DESIGNREV1 - Fable's Puncher's Chance (S606, 7 Dec 2026)

Seat: Fable (console worker), alone, no other seat's answer seen. Read for this: docs/deckref/LESSONS.md, the five REPORT.md files
(sts2, breachway, mmc, kungfucard, mmaarena), docs/MMACORE4_RESULT.md, proto/mmaduel/engine/rules_v13.json and content_v13.json (the
69 cards and the four decks), the "fight as it plays today" page of DESIGNREV1_PACK.md, docs/ARTS_SCOPE_S601.md (his four answers),
ops/research/CRITIC_PACK.md (the card fight section). A design only: nothing here is probed, built or played. Every number is a
STARTING VALUE TO TEST, never an average of the five games. No play (fun) score anywhere: that is rated after it is played.

The design in one line: **build the opening, then cash it** - every turn you either make an Opening on him or spend one, while
you work out from what is on screen which of his four ? cards deserves your one answer.

---

## 1. My verdict on the breakdown

- What matters most for us is four lessons, not twenty-four: one short purse that forces a trade every turn (1), show the threat
  and hide one layer only (2), one extra axis per style (5), and cards that feed named payoffs (6). The growth loop (13) is the fifth.
- The breakdown calls our many resources a strength ("we have MORE resources"). I read it the other way: points, breath, fatigue,
  momentum, Reads and three health bars are six things to watch before a card is even picked. Slay the Spire 2 runs on two.
- It misses our biggest measured hole. MMACORE4 says Basic Cover is 86% of all answers. The one defensive decision a turn is
  nearly always the same button. The pooled guard (lesson 21) is filed as "medium (probe)"; for me it is the first change.
- It is a museum. 50 ideas and 24 lessons, seven of them marked "high", no order between them. Lessons 8, 21, 22 and 23 each add a
  number to the card face; taken together they undo lesson 4 (one keyword, one line).
- It was read from files, never played. It cannot say how long a turn takes, how many clicks, or when a deck "comes alive" in a
  run. Those must come from our own page, with a stopwatch.
- It under-weights that ours is a duel of two decks. Slay the Spire's shown intent works because the enemy is a script. Ours has
  a hand, so the honest version of "intent" is not a label, it is a SHORTLIST the player can work out (section 2).
- It says nothing about losing. A career game needs a loss that still moves the player forward; none of the five handles it well.
- Its best single find is from Kungfu Card: the strong cards are earned in the fight, not drawn. I build the finish on it.

---

## 2. My Puncher's Chance - the fight

### What stays (measured, and his rulings)
The classic board: his strip of 4 over your strip of 4. The ? strip that shows only ATTACK or NO ATTACK. Click his head, body or
legs to add the card that fits. Hit %, crit %, damage and breath cost on every option. One answer card per turn of his. A Read
plus the right answer is a sure stop that hits back hard. Three health zones. 3 rounds of 4 turns each for an amateur bout.

### What a turn is
1. **Your turn.** Breath comes back. You draw 2. You lay up to 4 cards on your strip, left to right. The only limit is the 4
   slots and your breath (the separate "3 points" budget is cut - one purse, see below). Cards play out left to right.
2. **His turn.** His strip shows 4 ? cards, each ATTACK or NO ATTACK. You may spend Reads to flip any of them. You may play ONE
   answer card on one ?. Everything you do not answer runs into your Guard.

### The purse: Breath, and nothing else
- Breath tank 10, start the bout at 8, **+3 at the start of each of your turns**, +2 more at the round break.
- Costs: Jab 1, straight punches and body shots 2, kicks 3, Heavy shots 4, a step 1, a feint 1, **an answer card 1**.
- So the squeeze is one sentence: breath spent hitting him is breath you do not have to stop him. No points, no fatigue bar, no
  shared momentum bar. Those three are cut (section 6).
- The body is the tank. Body at half: tank cap 8. Body at a quarter: tank cap 6. Never below 6.

### Guard: a pool, not a button
- Basic Cover is cut as a card. Instead every fighter has **Guard 2** on each turn of his opponent (Guard 3 at Defense 4 or more).
- Guard soaks the damage of unanswered hits in the order they come. Two jabs use it up; the cross behind them lands whole.
- Guard never hits back and never earns anything. It is the floor, not a choice.
- This makes two real attack shapes (many small hits to empty the Guard, or one big shot at a zone) and turns your one answer
  into what it should be: "which of his four cards must not land?"

### What is hidden and how it is uncovered - keep the ? strip, add the shortlist, earn the Reads
- **Keep the ? strip and Reads.** They are the one thing we do better than all five games, and the measurement backs it
  (71 v 29 for a player who sees everything).
- **Add the shortlist.** Point at a ? and our own hover panel lists what it CAN be, worked out from things already on screen:
  the range you are at, his breath, his Heavy shots that are still resting, and whether it says ATTACK. Early in a round the
  list is long. When he is low on breath at long range with his big kick resting, it is two cards. This is the thinking: the
  player narrows, he does not guess. It costs nothing because it tells him nothing a careful player could not count himself.
- **A Read flips one ? and shows the card with its numbers** (damage after bonuses, zone). One size of Read only.
- **Reads are earned, not handed out.** Start each round with 1. Earn 1 when: your Jab lands unanswered (first time each turn),
  your answer card fits his attack, or he answers your feint. At most 2 earned a round, 3 held.
- **A feint shows as ATTACK.** If he spends his answer on it, the answer is wasted, the screen says why ("a feint - nothing to
  stop"), and you get an Opening. That is the second hidden layer, and it needs no new rule.

### Openings - the engine every style shares
- An Opening is a mark on one of his zones (head, body or legs), shown in his panel and by colouring that limb on his body
  (plain colour, no glow, no text on the fighter).
- **Made by:** a feint he answers, a Setup card that lands, the first Jab of a turn that lands unanswered.
- **Spent by:** a Cash card aimed at that zone. Cashing gives the bonus printed on the card (cannot miss, or +2 damage, or a knockdown).
- At most 2 Openings on a man. An Opening lasts until the end of your NEXT turn. If he lands an unanswered Heavy shot on you,
  you lose one.
- This is the real sport in card form: the jab and the feint make the hole, the cross and the hook go through it.

### The cards
Kinds (5): **Strike, Setup** (feints, steps, level changes), **Answer** (slip, parry, check, sprawl, frame...), **Grapple**
(takedowns, passes, holds, submissions), **Corner** (rare, once a bout).

Keywords (8, one line each on the card face; the hover panel explains):

| Keyword | What it says on the card |
|---|---|
| Combo N | +N damage if the card before it on your strip landed |
| Setup | No damage. Makes an Opening on the zone shown |
| Cash | Spends an Opening on its zone for the bonus printed |
| Heavy | Takes 2 slots. After use it rests 2 of your turns, face up where both men see it, then returns to your hand |
| Counter N | (Answer cards) hits back N when it fits. After a Read: sure stop, hits back N + 3 |
| Drain | He gets 1 less breath at his next turn (his refill never falls below 2) |
| Hold | (Grapple) while it stands, the first slot of his strip can only be an escape |
| Once | Leaves your deck for the rest of the bout when played |

Starting numbers: Jab 2 damage, Cross 3 (Combo 1, Cash: cannot miss), Hook 3 (Cash: +2), Body Jab 2 (Setup: body), Low Kick 3,
Roundhouse 5, Spinning Back Kick 6 (Heavy), Slip / Parry / Check / Sprawl Counter 1. Head 12, body 13, legs 11 (today's values).
Hand 5, draw 2 a turn, hand limit 7 (today's values). Starting deck 16 cards (today 22-24): smaller so that every added card shows.

Always available, not cards (so no hand is ever dead): Step in / Step back (1 breath), Stand up, Basic ground strike 2.

### Positions - fewer
Standing at long, mid or close. The clinch. The ground in three states instead of five: **Guard, Pinned, Back**. Fewer states
means fewer cards that sit dead in the hand, and the ground still has a ladder: Guard -> Pinned -> Back -> the choke.

### How a round and a bout end
- **Knockout:** head 0. **Stoppage:** body or legs 0. **Submission:** 3 steps of a lock (BJJ below).
- **Knockdown:** 5 or more head damage from one card. He loses the first slot of his next strip, then gets Guard +2 on your next
  turn (the standing count). Three knockdowns in a bout stop it.
- **Earned finishers (from Kungfu Card).** The first time one of his zones falls below half, YOUR style's Finisher for that zone
  comes into your hand, marked Once. One per zone per bout. The big shot is never a lucky draw; you earn it by the work before it.
- **The puncher's chance (the name of the game).** Once a bout, when you are two rounds down or one of your zones is below a
  quarter, one card enters your hand: a Heavy that, landed on an Opening, is a knockdown whatever the damage. You still have to
  make the Opening. Once only.
- **The scorecard is on screen all round**: a single round meter (damage done, then control). No hidden judges; today's
  must-score and tiebreak rules stay. The player always knows who is ahead and by how much before the bell.
- Target to hold in tests: 45-60% of bouts end early (today's band).

### How a style shows
Two face-up traits beside each fighter all bout (one edge, one gap - the same shape as the approved school kits), one style
meter with its own colour in his panel, and his Heavy shots resting in plain view with their clocks.

---

## 3. My fighters and styles

Every style gets ONE meter, 0 to 3, that only it has. It rises by doing the style's own thing, falls by 1 at each round break,
and is spent or cashed in one way.

| Style | Meter | Rises when | Pays | Edge (face up) | Gap (face up) |
|---|---|---|---|---|---|
| Boxer | **Rhythm** | a punch lands (at most +2 a turn); -1 when a Heavy lands on him | spend 3: a fifth slot this turn, punches only | Combo carries over: the last punch of one turn counts for the first of the next | no answer to a takedown: Guard only |
| Kickboxer | **Chop** (sits on HIS legs) | a low kick lands | each Chop: his steps cost +1 breath. At 3 he cannot step in for one turn, then it drops to 2 | at long range his kicks can only be stopped by a Check or a step | Heavy kicks rest 3 turns, not 2 |
| Wrestler | **Ride** | he ends his turn on top (Pinned or Back) | each Ride: Drain 1, and the round's control is his. The referee stands them up after 2 turns with no damage and no advance (today's rule) | takedowns Cash an Opening on the legs: cannot be stopped by Guard | at long range only a Jab and steps |
| BJJ | **Lock** (the submission steps) | a submission card lands a step | 3 = the tap. A stopped submission keeps 1 step if he follows with a different submission (armbar into triangle) | may pull guard from mid range; on his back his Guard is 3 | standing damage: no Combo cards |

Why these four: each changes a different part of the same turn. The boxer bends the strip (a fifth slot). The kickboxer bends
movement. The wrestler bends the purse. The BJJ fighter bends how a bout ends. Nobody needs a second rulebook.

**How more arts join** (his answers: schools at the scale-up, by country and flag, all fourteen arts, real belts):
- An art = 12 cards in three bands (opened by its belts), one meter, one edge, one gap, and its pick of the shared basics.
- A new art is accepted only if its meter bends a part of the turn no art already owns, or is a clear cousin with a twist
  (Muay Thai: a Hold that works standing, in the clinch; Judo: throws that Cash an Opening HE made by stepping in; Karate: the
  first Strike of a round from long range cannot be answered; Sambo: Lock on the legs, which also adds Chop).
- A school (country) = one starting card, one edge, one gap on top of the art. It never adds a meter.
- **MMA = a main art and a second art.** The main art gives the meter and its full library. The second art gives 6 cards and
  no meter. One meter per fighter, always.

---

## 4. My progression

### Inside a fight - what builds up
Openings (turn to turn), the style meter (across a round), Reads earned (across a round), Heavy shots resting and returning
(a clock both men watch), the tank shrinking with body damage (across the bout), earned Finishers (once per zone), the corner pick.

**The corner pick** at each break: 1 of 3, shown as three cards - Breathe (+2 breath on top), Eyes (+1 Read), Steady (a
knocked-down or hurt zone gets Guard +1 next round). Coaches later change which three are offered.

### Between fights - how the deck grows and thins
- **Start: 16 cards.** 10 shared basics and 6 from the art.
- **After a win: pick 1 of 3** cards from the art's open bands, or skip. **After a loss: pick 1 of 2**, and one of the two is
  always an answer to the card that hurt you most. Losing still moves the deck, and teaches.
- **Thinning: drill it out.** Between bouts the fighter may drop one card from the deck. Free the first time, then it costs a
  training week each time (time is the price, not coins). Deck never below 16, never above 24.
- **Upgrading: one better form per card**, earned on the pads: land the card 8 times in bouts and it can be drilled into its
  marked form. The form changes a keyword, not a hidden number (a Cross gains "Counter 1 when played after a slip"; a Jab's
  Setup works on body as well as head).
- **Copies, not bigger numbers** (from MMA Arena): at most 2 copies of a common card, 1 of a Heavy, 1 of each Finisher.
- **Corner kit: 3 slots** (cutman, coach's call, gear). Rule-benders won at milestones, e.g. "the first knockdown you take each
  bout costs no slot". Three slots, never more.

### The career
- **Amateur:** a ladder of bouts where the player picks 1 of up to 3 offered opponents. Each offer shows the man's two face-up
  traits, his art, and the reward band. Riskier man, better cards. This is the map of a roguelike, wearing a fight card.
- **Tournament night** (amateur nationals, club shows): three bouts in one evening. Half of the damage carries over, one card
  pick between bouts. A 30 to 40 minute run with a start and an end.
- **Turning pro** (the gate that exists: 7 wins and a top-3 ranking, or 9 wins): bouts go to 4 rounds, then longer. Longer
  bouts make the tank and the resting Heavy shots matter more, so the same deck plays differently.
- **Belts** are real gates twice over: an art's belt opens its next band of cards; a title belt opens a corner kit item.
- **The gym:** up to four fighters, each with his own deck. A card one fighter has drilled to its marked form can be taught to
  a stablemate as a second-art card (at most 6 such cards a fighter). The gym is why a second and third fighter are not a restart.

### What the player chases for 20+ hours
1. A deck that plays his way for each of four fighters in four arts - four different turns, not four skins.
2. The second-art build: which 6 cards from a stablemate fix this fighter's gap.
3. Rivals: opponents who keep their deck and habits between bouts, and add a card after each meeting.
4. Belts and bands: the third band of each art holds its strangest cards.
5. The gauntlet (section 5) for players who want the hardest version of the fight itself.

---

## 5. Everything else I would change

### The screen (one 1920x1080 screen)
- **Top centre:** round, turn pips (4 a man), the round meter.
- **Upper middle:** his strip of 4. **Lower middle:** your strip of 4. The fighters stand between them; nothing is drawn on or
  near them except a coloured limb for an Opening or a target.
- **Left panel (you) and right panel (him), mirrored:** head / body / legs bars with the half and quarter lines marked, the
  breath tank (its cap visibly shorter when the body is hurt), Reads as tokens, the style meter, the two traits, and the rest row
  (Heavy shots with their clocks).
- **Bottom:** your hand (up to 7), the always-available buttons, End turn. A grey card says why it is grey.
- **One line under the strips** for every no-effect moment, in icons first: "feint - nothing to stop", "Guard soaked 2", "wrong
  answer: that was a kick".
- **The hover panel** is our own, sits away from what is being chosen, numbers first; on a ? it is the shortlist.
- A turn's result plays as effects and icons on the strip slots, left to right, never as sentences.

### The opponent
- Every opponent is a deck, two face-up traits and **one hidden habit** ("opens round 2 with a body shot", "never feints when
  hurt"). The habit shows in his file after you have seen it twice. Scouting before a bout can show it early.
- The thinking is today's look-ahead bot at three depths. It never sees your hand and never gets information you do not.

### Difficulty
- By the opponent's deck quality and how readable his habit is, then by simple boosters (+2 health on a zone, +1 Guard,
  +1 breath a turn). Never by cheating on information. Boosters are shown as traits, so the player sees why this man is harder.

### Modes
Career. Tournament night. **Practice** (an empty ring: pick any four cards for the dummy's strip and try your answers - the
practice space he asked for). **Gauntlet** (a ladder of boosted men, one deck, no healing between). A shareable link for a second
player's test, as today.

---

## 6. What I would steal, and what I would cut

| Game | What I take |
|---|---|
| Slay the Spire 2 | One short purse and a perishable defence (Guard resets every turn). 1 of 3 after a fight, and removal with a rising price. One extra axis per character |
| Breachway | The visible rest clock, on Heavy cards only - it feeds the shortlist. Not its three wallets, not heat |
| Mixed Martial Cards | The feint as a real play that punishes the wrong answer, and the rest between rounds as a pick of 3 |
| Kungfu Card | The strongest cards are earned in the fight (Finishers, the puncher's chance). Two face-up traits per fighter |
| MMA Arena | Guard as a pool that many small hits empty. Purse attacks (Drain). Copies instead of bigger numbers |

**Cut from ours:**
- The 3-point budget on top of breath (two budgets for one turn).
- Fatigue as its own bar (the body-hurt tank does its job where the player already looks).
- Momentum as a shared bar, with Pressure Burst and Chain Drive (spent 0.12 times a bout in MMACORE4: nearly inert). Each style's meter replaces it.
- Basic Cover as a card (Guard replaces it).
- Five ground positions down to three.
- Near-copies: Step In, Step In (basic), Close Distance become one Step; the two Technical Stand-Ups one; the two Hip Escapes one.
- The 11 "special" cards with hidden modifiers (Perfect Window, Rib Tax, Longline Trap...): each either becomes a card with one
  of the 8 keywords or goes. Focus goes (Openings do its job in plain sight).
- The short statuses with no visible source (focus, opening, combo, off balance, chopped, ribs hurt): Openings, Combo N and Chop cover them.
- Free Reads at the break (1 stays as the floor; the rest are earned).

---

## 7. The three biggest risks, and the test for each

**Risk 1 - cutting points, fatigue, momentum and Basic Cover throws away a balance that passes 8 of 10 gates.** It is a new
economy, not a tune. *Test before building:* the MMACORE4 instrument unchanged (same bots, same seeds, same ten gates), with the
new purse and Guard as flags that default off. It passes only with a grid SEARCH for the best fixed plan (bar: under 60%), the
oracle at 65 or more, the Read premium at 5 or more, finishes 45-60%, sides 45-55. If it cannot reach the gates in one round of
tuning, keep the 3-point budget and bring in Guard alone - that part answers the 86% on its own.

**Risk 2 - the shortlist either gives the hidden card away or changes nothing.** If the list is usually one card, Reads are
worthless; if it is usually eight, it is noise. *Test:* add a bot that answers from the shortlist alone (no Reads). Measure the
length of the list per ? over 8,000 bouts (wanted: 2 to 4 cards on most turns after turn 1), that bot against the no-thinking
bot (wanted: clearly above 50), and the oracle against it (wanted: still 60 or more, so a Read still buys something). Then a
paper version on the web page for him: the same bout with and without the hover list.

**Risk 3 - Openings and style meters snowball: the man who lands first keeps landing.** *Test:* a one-rep trial read line by
line first, then the loop counts per bout (Openings made, cashed, lost; meter spent). Wanted: the fighter who makes the first
Opening wins under 58%; the first-to-act share stays under 53%; a bout decided by round 1 in under a third of cases. The caps
below are the levers if it fails (2 Openings -> 1; meter falls by 2 at the break).

A fourth, smaller: a 16-card deck cycles nearly twice in a bout, so a thin deck sees its best cards every other turn. The
Heavy rest, Once, and the 16 floor are the caps; the fixed-plan search in Risk 1 would show it.

---

## Feedback loops (every loop the design makes, with its cap)

| Loop | Feeds itself? | Cap |
|---|---|---|
| Land a set-up -> Opening -> the next shot lands better -> more Openings | yes | 2 Openings on a man; each lasts to the end of your next turn; one is lost when a Heavy lands on you; a Cash spends it |
| Right answer -> a Read -> a better answer -> another Read | yes | 2 earned a round, 3 held, each Read is spent |
| Body damage -> smaller tank -> fewer answers -> more body damage | yes | tank never under 6; breath back never under 2 a turn; Guard is free and does not use breath |
| Drain (body shots, Hold, Ride) -> less breath for him -> he escapes less -> more Drain | yes | his refill never under 2; the referee's stand-up after 2 turns with no damage or advance |
| Style meter -> a stronger turn -> more meter | yes | 0 to 3; spent to use (Rhythm) or drops after it pays (Chop 3 -> 2); -1 at every break; Rhythm -1 when a Heavy lands on him |
| Chop -> he cannot step in -> he cannot reach -> more kicks | yes | cap 3; rooted for one turn only, then Chop is 2; -1 at the break |
| Knockdown -> he loses a slot -> he takes more -> another knockdown | yes | one slot only; Guard +2 on the next turn against him; the third knockdown ends the bout |
| A zone under half -> your Finisher arrives -> the finish | no (it ends the bout or is gone) | one per zone per bout; the card is Once |
| Behind -> the puncher's chance card -> back in the bout | no | once a bout; needs an Opening to do its work |
| Thin deck -> best cards every turn -> wins -> more thinning | yes | deck floor 16; Heavy rests 2 turns; Finishers are earned, not drawn; a removal costs a training week |
| Wins -> better cards -> more wins (career) | yes | 1 pick a bout; deck cap 24; copy caps (2 / 1 / 1); the offered opponents rise with the rung; a loss still gives 1 of 2 |
| One fighter's drilled card -> taught to stablemates -> every fighter stronger | yes | 6 second-art cards a fighter; second-art cards never bring the meter |
| Corner kit items -> easier bouts -> more milestones -> more items | yes | 3 slots |
| Boosters on opponents -> harder bouts -> fewer picks -> weaker deck -> harder bouts | yes | a loss still gives a pick; boosters only in the gauntlet and above a rung the player chose to enter |

One-rep trial before any counted run: one bout per style pair with the full log, read line by line, as MMACORE4 did.

---

## 8. Summary table (stands alone)

| Area | My design | What we have now | Why mine is better |
|---|---|---|---|
| The turn | Up to 4 cards on the strip, limited by slots and breath only | 4 slots, 3 points AND breath | One budget to count, same squeeze |
| Purse | Breath: tank 10, +3 a turn, answers cost 1; body damage shortens the tank (floor 6) | Breath +1 a turn, plus points, fatigue, momentum | Attack and defence are paid from the same pocket, and the player watches one bar |
| Defence | Guard 2 soaks unanswered hits in order; one answer card for the hit that matters | One answer; Basic Cover is 86% of them | The answer becomes a real choice; small hits and big hits become two different plans |
| Hidden cards | The ? strip kept; a hover shortlist of what each ? can be; Reads flip one card with its numbers | ? strip; Reads | Thinking from what is on screen, not guessing; a Read still buys certainty |
| Reads | 1 a round free, up to 2 more earned (jab lands, right answer, feint answered), hold 3 | 2 free a round, hold 3 | Information is won by playing well |
| Engine | Openings: set-ups make a mark on a zone, Cash cards spend it (2 at most, short-lived) | A few bonuses that are hard to see (combo, focus, opening) | One visible engine every style shares; cards that feed named payoffs |
| Keywords | 8, one line each: Combo, Setup, Cash, Heavy, Counter, Drain, Hold, Once | Tags, families, timing classes, 11 special cards | A card can be read on its face |
| Big shots | Heavy: 2 slots, then rests 2 turns in plain view; Finishers are earned when a zone falls under half | In the deck like any card; 1 card with a cooldown | "Is this the turn?" becomes a question both men can see |
| Comeback | The puncher's chance: once a bout when well behind, a Heavy that knocks down on an Opening | None | The game's name is a rule, capped at once |
| Round and bout end | KO, stoppage, tap, 3 knockdowns, or the round meter shown live | Same ends; judges not shown live | The player always knows the score |
| Styles | One meter each: Rhythm (fifth slot), Chop (his steps), Ride (his breath), Lock (the tap) + an edge and a gap face up | Stats and decks differ | Four different turns, each explained by one bar |
| More arts | 12 cards in 3 belt bands + one meter + edge + gap; MMA = main art + 6 cards of a second | Planned, not shaped | A fixed recipe per art; never two meters on one fighter |
| Ground | Guard, Pinned, Back | Five positions | Fewer dead cards, same ladder |
| In-fight growth | Openings, meter, earned Reads, rest clocks, tank, Finishers, a corner pick of 3 at the break | Momentum, fatigue | Something visibly builds every turn |
| Deck growth | Start 16; win = 1 of 3, loss = 1 of 2 (one answers what beat you); drop a card for a training week; one drilled form per card; copies capped | Fixed decks of 22-24 | The deck is the player's own, and a loss still moves it |
| Career | Pick 1 of 3 opponents (traits and reward shown); tournament nights; pro = longer bouts; belts open bands; stablemates teach cards | Ladder and gym around a fixed fight | The fight changes as the career does |
| Opponents | Deck + two shown traits + one hidden habit learned over meetings; shown boosters for difficulty | Bots of one strength | Men to learn, not a dial |
| Screen | His 4 over your 4, mirrored panels, rest rows, one "why" line, shortlist hover | Same board; more bars | Fewer bars, every rule has a place on screen |
| Modes | Career, tournament night, practice ring, gauntlet | The bout | A short run, a place to learn, a hard mode |

DESIGNREV1 FABLE DONE
