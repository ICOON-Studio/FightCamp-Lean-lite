# READSTRIP1_KALLI - Kalli answer (seat queue SQ376)

Brief: research/TASK_READSTRIP1_KALLI.md
Sent: 2026-12-05 21:39 | collected: 2026-12-05 22:04 by Tools/seat_queue.py (the 30-min reconcile)
Verify the sources before using it.

---

On it. I'm writing three designs for the "? strip" with first numbers, then picking one. The whole answer will come back here in the chat.

**PART 1 of 2**

# READSTRIP1: three designs of the "? strip", with first numbers (Kalli, S601)

**My pick is Design C, OPENER KEY.** The game recognises the house fighter's pattern by his first two cards. The rest of the strip fills in, slot by slot, from what that opener led into before. His movement cards are named from his second lead on, so the player can work out the distance. A Feint is the only card that can lie on the strip. One paid LOOK per exchange uncovers a slot inside the turn. In a toy model, a good reader beats a hedger **58–60%**. That sits at the top of your 55–60% bar, so the main knob is how far the house fakes.

**How the numbers are labelled:**
- **GUESS:** my judgement.
- **DERIVED:** simple arithmetic from the fixed facts.
- **TOY:** a small simulation I ran. It isn't the game. It models only how much the defender gets right. It has no damage, no stamina and no house attack.
- **NOT COMPUTED:** not measured at all.

**How the toy works (read this before trusting any TOY number):**
- The house leads 5 sequences a round, 15 a fight.
- Each slot is one of 8 card types.
- I guessed how often a defender answers a slot right in each state:
  - **?** (unknown): 40%
  - **family known** (attack, move or guard): 55%
  - **named:** 78%
  - A fake in a named slot costs about 45 points on that slot.
- I scaled the toy to your two measurements: guessing = 50% wins, and seeing everything = 71% wins (as if the named rate were 90%). Average defence between those two points maps onto win % in a straight line. That straight line is my weakest assumption (see each "most likely wrong" item).

---

## Design A: PATTERN MEMORY (your idea, taken literally)

### 1. What the strip shows

**"The same pattern" means all 4 cards, exactly, in the same order.** The game keeps a sight count for each exact sequence.

His sequence: Jab – Step In – Body Hook – Step Back.
- **First sight:** `? – ? – ? – ?`
- **Second sight:** `ATTACK – STEP IN – ATTACK – STEP BACK`. Punches show their family and movement is named.
- **Third sight:** `JAB – STEP IN – BODY HOOK – STEP BACK`. Everything is named.

He changes to Step In – Cross – Body Hook – Guard High. That's a new exact pattern, so in strict A it would read `? – ? – ? – ?`. Your example reads `STEP IN – ? – ? – ?`, so A needs one extra rule: **once you've seen any of his sequences, his movement cards are always named.** You can see his feet. With that rule, A matches both of your examples.

### 2. Uncovering a slot inside one turn
- **A correct defence last time.** If you beat a slot you could read by name (a block or counter that worked), you get a READ TOKEN. Next time he leads, the token lifts his first `?` to its family.
- You can hold 1 token at most.
- There's no paid look in this design.

### 3. Pattern book

| Style | Sequences | How often he repeats (DERIVED from the weights) | When he drops one | How he fakes a known one |
|---|---|---|---|---|
| Pressure | 4, with his favourite used 35–40% of the time | about 10 of his 15 sequences repeat one he has already shown | after you punish it twice once it's named | 10–15% of named repeats: slot 1 is a Feint that looks like a Jab |
| Out-fighter | 5, built on Jab and Step Back | about 9 of 15 | punished twice, or when you cut him off at Close | 15–20%: a Feint in slot 3 dressed as a Cross |
| Counter-puncher | 6, flat weights | about 7 of 15 | punished twice, and he always swaps his favourite at the round break | 25–30%: the Feint sits in the slot you trust most |

All of these are GUESSES. The "punished twice" rule and the round-break swap are in the toy.

### 4. Attributes
- **Read (ring IQ):** a chance that a first-sight `?` shows its family, up to 25% per slot at the top stat (GUESS). It never names a card on first sight.
- **Your cardio:** when you're tired (stamina 3 or less, GUESS), named slots blur back to family. They never go back to `?`.
- **His cardio:** when he's tired, his fake rate halves. A tired man doesn't feint.
- **Speed:** the gap between his speed and yours sets the width of the counter window (point 5).
- **Slow-punch read bonus:** Overhand and Body Hook are "long" cards. They show their family on first sight and are named on second sight.

### 5. Timing and the counter window
- The strip has 4 beats. Under each slot that isn't `?`, a small mark shows the punch speed: fast, normal or slow.
- A slow named slot gets a COUNTER bracket. That means your Counter or Slip card beats it if your speed is at least his minus 1 (GUESS).
- Hovering a slot lights up the answer cards in your hand that beat it. Nothing appears near the fighters.

### 6. Numbers

| | Pressure | Out-fighter | Counter-puncher |
|---|---|---|---|
| Uncover speed | 3 sights of the same exact pattern | same | same |
| Repeats per fight (GUESS) | ~10/15 | ~9/15 | ~7/15 |
| Share of slots named / at least family, round 1 (TOY) | 30% / 52% | 26% / 46% | 24% / 43% |
| Round 2 (TOY) | 61% / 82% | 55% / 80% | 43% / 70% |
| Round 3 (TOY) | 61% / 81% | 62% / 82% | 53% / 75% |
| Reader vs hedger (TOY) | 59% | 59% | 58% |

- In the toy, a full extra read step for a high Read stat adds **+3 to +5 points** (TOY). That pushes past 60, so Read has to be a part chance, not a full step.
- **Most likely wrong:** how much the strip shows in real play. Your own example has the house changing one card. Real house fighters will vary their tails, and the exact-match rule then drops the whole strip back to `?`. The toy draws whole fixed sequences, so it overstates how much A reveals.

### 7. A new player's first fight
- His first leads are all question marks, so you block and hope.
- Around his third lead, his feet start showing, and a familiar combo spells itself out.
- By round 2 you're countering the combo you've seen twice, until he changes it and everything goes dark again.

---

## Design B: TELL BOOK (learn the man, not the combo)

### 1. What the strip shows
**"The same pattern" is the same card in the same slot position, counted on its own.** It doesn't matter what else is in the sequence. Each slot learns separately:
- After you've seen that card in that slot **2 times**, the slot shows its family.
- After **4 times**, it shows the card's name.
- Movement follows the same rule. It isn't free.

His Jab – Step In – Body Hook – Step Back:
- **First sight:** `? – ? – ? – ?`
- **Second sight:** `ATTACK – MOVE – ATTACK – MOVE`, but only if he has already used those cards in those slots in other sequences. Otherwise it stays `?`.
- **Third sight:** mostly families, with 1 or 2 names if he's a creature of habit (for example, he always opens with Jab).
- **Change (Step In – Cross – Body Hook – Guard High):** slot 3 (Body Hook) keeps what you learned, and the other slots show what you know of those cards in those positions. Learning carries across his combos.

### 2. Uncovering a slot inside one turn
- **Spend stamina to look:** 1 stamina lifts one slot by one level (`?` to family, or family to name).
- Twice per exchange at most.
- Looking is all a player can do inside the turn. His own past defences don't count.

### 3. Pattern book
- Sequences aren't the unit here. Each style is a set of **slot habits**:
  - Pressure: slot 1 is Step In 60% of the time, slot 2 a hook 50%.
  - Out-fighter: slot 1 Jab 55%, slot 4 Step Back 60%.
  - Counter-puncher: slot 1 Guard or Feint 45%, the rest spread thin.
- **Repeats:** the house never repeats a whole combo on purpose. A habit repeats at the rates above (GUESS).
- **When he leaves a habit:** if you beat a named slot twice, that habit's rate halves for the next round.
- **Fakes:** a Feint can take a slot whose habit you've named, at half the Design A rates.

### 4. Attributes
- **Read:** lowers the thresholds from 2/4 to 1/3 at the top of the stat (GUESS).
- **Cardio when tired:** looks cost 2 stamina.
- **Speed:** sets the counter window, as in A.
- **Slow-punch bonus:** slow punches count double toward their slot's threshold.

### 5. Timing and the counter window
- The same speed mark under each slot, shown from family level up, because you can read the shoulders before you know the punch.
- A counter bracket appears only on named slow slots.

### 6. Numbers

| | Pressure | Out-fighter | Counter-puncher |
|---|---|---|---|
| Uncover speed | 2 sightings to family, 4 to name, for each card in each slot | same | same |
| Whole-combo repeats | not a unit; NOT COMPUTED | | |
| Named / at least family, round 1 (TOY) | 1% / 20% | 1% / 16% | 0% / 13% |
| Round 2 (TOY) | 30% / 72% | 21% / 63% | 16% / 57% |
| Round 3 (TOY) | 63% / 89% | 50% / 83% | 43% / 79% |
| Reader vs hedger, without looks (TOY) | 57% | 55% | 55% |

- Looks aren't in the toy. They would add points at a stamina cost (NOT COMPUTED).
- **Most likely wrong:** the round 1 share. Almost nothing gets named in round 1, so the first third of every fight is the guessing game we have today. That's the same symptom we're trying to fix.

### 7. A new player's first fight
- For the whole first round the strip stays dark and you're spending stamina to peek.
- In round 2, single slots start lighting up because you're learning his habits: he always opens with a jab, he always backs out at the end.
- By round 3 you can read the man, but you couldn't say which combo is coming.

---

## Design C: OPENER KEY (my pick)

### 1. What the strip shows

**"The same pattern" means the same first two cards, exactly (the OPENER).** The game keeps a sight count for each opener. Behind each opener, it remembers what came in slots 3 and 4 each time. A slot is lifted only as far as the truth allows. The strip never shows a guess as fact.

His Jab – Step In – Body Hook – Step Back:
- **First sight:** `? – ? – ? – ?`. Nothing is shown the first time he ever leads.
- **Second sight:** `ATTACK – STEP IN – ATTACK – STEP BACK`. The opener is recognised, so its punch shows its family. Movement is named from his second lead in the fight on. The tail matches what followed this opener before, so it lifts to family.
- **Third sight:** `JAB – STEP IN – BODY HOOK – STEP BACK`. Everything is named.

He changes to Step In – Cross – Body Hook – Guard High. That's a new opener, so it reads `STEP IN – ? – ? – ?`, which is exactly your example.

Same opener, new tail: Jab – Step In – Overhand – Guard. It reads `JAB – STEP IN – ? – GUARD*`.
- The opener stays named.
- The changed slot goes back to `?`.
- *Guard and movement are named as soon as the opener is known, because defensive and foot cards are visible.
- So a changed tail costs the player only the slots that changed, not the whole strip.

### 2. Uncovering a slot inside one turn
- **LOOK:** once per exchange, pay 1 stamina to lift the left-most `?` one level.
- A high Read stat makes your first Look each round free.
- **READ TOKEN** (from A): beating a named slot with a Counter gives a token that pays for one Look. You can hold 1 at most.
- Nothing is revealed during the playout itself. Answers are locked before the 4 slots play out, as today.

### 3. Pattern book (by opener)

| Style | Openers | Tails per opener | How often he repeats | When he drops one | How he fakes |
|---|---|---|---|---|---|
| Pressure | 4 openers (mostly Step In + punch), favourite ~35% | 1–2 | ~10/15 leads reuse an opener (GUESS) | a named opener punished twice is retired; a fresh one comes in from his style pool | 15% of named repeats: slot 1 Feint dressed as Jab, then a real hook |
| Out-fighter | 5 openers (Jab first, Step Back late), favourite ~28% | 2 | ~9/15 | punished twice, or when you trap him at Close two exchanges in a row | 20%: the Feint sits in slot 3, in the tail you trust |
| Counter-puncher | 6 flat openers, often Guard or Feint first | 2–3 | ~7/15 | punished twice, and his top opener changes at every round break | 30%: he "baits" with the same opener and a new tail on purpose |

- **Fake rule:** a Feint is the only card that can show a false name, and only in a named slot, at most once per sequence.
- After it plays out, that slot shows a crack mark for the rest of the round, so the player learns he can be lied to there.
- A tired house fighter fakes at half the rate.
- What makes each style feel different to read:
  - **Pressure:** you learn him fast, and the danger is the occasional fake jab.
  - **Out-fighter:** his opener is easy, but his tail moves.
  - **Counter-puncher:** you never quite own the strip, and his baits are the puzzle.

### 4. Attributes (no new attribute)
- **Read (ring IQ):**
  - Each first-sight `?` has up to a 25% chance (top stat) to show its family (GUESS). It never names a card on first sight.
  - The top Read stat also makes the first Look each round free.
  - In the toy, a full step of read power adds 4 to 5 points (TOY) and breaks the 60% cap. That's why it's a part chance.
- **Your cardio:** at stamina 3 or less (GUESS), named slots blur to family (never to `?`) and Looks cost 2.
- **His cardio:** when tired, he fakes at half rate and repeats his favourite opener more. You can read a tired man.
- **Speed:** the counter window opens against a slow slot when your speed is at least his minus 1, or against a normal slot when it's at least his plus 1 (GUESS). Fast slots, like the Jab, can never be countered.
- **Slow-punch bonus (Overhand, Body Hook, and any later 3-cost punch):** it shows its family on first sight, gets named one sight early, and always has its speed mark showing. Slow punches are the reader's reward and the brawler's risk.

### 5. Timing and the counter window
- **Speed mark:** each slot that isn't `?` shows how fast it lands, as one of 3 marks: fast, normal, slow.
- **Counter window:** when you can counter a slot (it's named, and your speed qualifies), a bracket sits under it. **This bracket is the frame's one gold item.** If two slots qualify, only the first is gold, and the other shows in grey outline.
- **Hover a slot** to see its card name, hit %, the range it needs, and which of your answer cards beat it (those cards light up in your hand).
- **Range readout:** because movement is named, a small number at the strip's end shows the range after each slot (L/M/C). That's your "calculate distance" wish.

### 6. Numbers

| | Pressure | Out-fighter | Counter-puncher |
|---|---|---|---|
| Uncover speed | opener: named on 3rd sight; tail slot: named on 3rd matching sight; slow punch: one sight sooner | same | same |
| Repeats per fight (GUESS) | ~10/15 | ~9/15 | ~7/15 |
| Named / at least family, round 1 (TOY) | 36% / 58% | 32% / 53% | 30% / 49% |
| Round 2 (TOY) | 61% / 82% | 57% / 81% | 46% / 72% |
| Round 3 (TOY) | 63% / 82% | 64% / 83% | 55% / 77% |
| Reader vs hedger, without Looks or tokens (TOY) | 59.6% | 59.2% | 58.1% |

- **Toy limit:** the toy draws whole random sequences, so different openers almost never share cards. That makes A and C come out nearly the same. C's real advantage, keeping the opener when the tail changes, isn't in the toy (NOT COMPUTED).
- **Looks and tokens would add points.** There's no slack under 60, so Looks must cost real stamina. If the probe shows readers over 60%, the first knob is the fake rate and the second is the Look cost.
- **Styles against each other (45–55%):** reading doesn't decide this alone. The counter-puncher is the hardest to read, so his punches must hit less hard to stay level. NOT COMPUTED.
- **Most likely wrong:** the 78% "named slot answered right" rate, and the straight line from defence to win %. If knowing a card doesn't turn into a right answer that often, because of range, stamina or the card in hand, every reader number here drops toward 53–55%.

### 7. A new player's first fight
- His first combo is four question marks, but from his second lead you can see his feet, and the range number tells you where he'll end up.
- When he repeats an opening, the strip spells the combo out, and a gold bracket marks the punch you can counter.
- Then one time the "jab" is a feint and that slot cracks. You learn he can lie, but only there, and only sometimes.

**PART 2 of 2**

## The pick: Design C, OPENER KEY

**Why C:**
1. **It matches both of your examples.** Your second-sight strip and your "step in – ? – ? – ?" example both come out of one rule set without special cases.
2. **A changed tail costs only the slots that changed.** In A, he changes one card and the whole strip goes dark, which punishes the player for the house doing the realistic thing. In B, round 1 stays dark for nearly the whole round (1% named, TOY), which is today's guessing game.
3. **The three styles get three different puzzles from one rule:**
   - **Pressure:** learn fast, watch for the fake jab.
   - **Out-fighter:** the opener is easy, the tail moves.
   - **Counter-puncher:** baits with a known opener.
4. **It hits the bar in the toy:** 58–60% reader against hedger, against your bar of 55–60 and today's 71/50.
5. **Fakes have one honest place.** Only a Feint lies, only in a named slot, at most once per sequence, and it leaves a crack mark. The player can learn the lie, so it isn't noise.

**Arguing against it (my strongest ruling is "the key is the first two cards"):**
- A two-card key gives the counter-puncher a cheap trick. He repeats the opener and swaps the tail, and the player feels the strip "lied". That's the opposite of the trust a reading game needs.
- A per-slot learner (B) can't be baited that way.
- **Why I still keep it:**
  - Tail slots that changed show `?`, never a false name. Only Feints lie, and only at capped rates.
  - Baiting is the counter-puncher's identity, the same thing that makes him annoying in real boxing.
- **What would change my mind:** if the probe shows players stop trusting named slots (they hedge on named slots anyway), I'd switch the key to B's per-slot learning and keep everything else from C.

**What C keeps from B:**
- Movement is visible early.
- The speed mark shows from family level up.

**What C keeps from A:**
- The read token.
- The "punished twice, he drops it" rule.

---

## What I changed from your idea, and why

1. **The pattern key is the first two cards, not all four.** Your own changed-pattern example only works if part of the strip survives a change. Keying on all four makes any one-card change reset everything.
2. **Movement is named from his second lead on.** You asked that the player can "calculate distance". Feet are visible in real boxing, and a range number at the strip's end does the counting for him.
3. **Only Feints can lie.** You wanted feints. If any card could be fake, the strip would be worthless. With one lying card, a cap and a crack mark, it becomes a second puzzle.
4. **The LOOK (pay 1 stamina) and the read token, for uncovering inside one turn.** Your version only uncovered across turns. A small paid look gives the player something to decide every exchange, and the token rewards a good counter. Both are capped (below).
5. **The Read stat is a part chance (up to 25% per slot), not a full step.** In the toy, a full step adds 4 to 5 points and breaks the 60% cap. It never names a card on first sight.
6. **The slow-punch bonus is one sight sooner, plus the speed mark always shown, plus the counter window.** That's your "read bonus against long attacks" turned into three things the player can see.
7. **The counter window is the frame's one gold item.** The kit allows gold on one thing per frame, and the counter is the most important thing to notice.

---

## Feedback loops, with the cap on each

| Loop | What feeds what | Kind | Cap |
|---|---|---|---|
| 1. Read → punish → he drops it | Named and punished twice: he retires that opener | Brake on the reader | Fires after 2 punishes; he draws a fresh one from his style pool (4/5/6 openers) |
| 2. Read → right defence → stamina saved → more Looks | Good reads pay for more reading | Snowball | 1 Look per exchange; costs 1 stamina (2 when tired) |
| 3. Counter → read token → free Look | A beaten slot buys one reveal | Snowball | Hold 1 token at most |
| 4. Being hit → tired → named slots blur | The losing man reads worse | Snowball against the loser | Blurs only to family, never to `?`; only at stamina 3 or less |
| 5. Read stat → faster reveal | A better fighter reads sooner | Stat edge | Never names on first sight; at most 25% per slot |
| 6. House fakes → player distrusts → hedges | The lie tax | Brake on the reader | At most once per sequence; style rate 15/20/30%; halves when he's tired |
| 7. His tiredness → fewer fakes, more favourite opener | A tired house fighter becomes readable | Comeback for the player | Only below his tired line; it doesn't stack with token or Look |

Loops 2 and 4 together are the danger: the man ahead reads better and the man behind reads worse. That's why the blur stops at family and Looks are capped at one per exchange.

---

## What the probe must measure first (to prove or kill C)

1. **Turning a name into a right answer.** Of slots the player saw named, how often was his answer the right one? The toy assumed 78%. **Kill:** below 65% means the strip doesn't change outcomes and we should stop. **Re-tune:** above 88% means readers will blow past 60%.
2. **Reader against hedger, 200 simulated fights per house style, with the strip on.** Bar: 55–60%. Above 62%: raise the fake rate first, then the Look cost. Below 53%: lower the thresholds so slots are named on 2nd sight.
3. **Share of slots named by the end of round 1.** Target 30–40% (TOY says 30–36). Under 20% repeats today's problem.
4. **The three styles against each other with the strip on.** Bar: 45–55%. NOT COMPUTED today.
5. **People: 5 players, first fight, no text help.** Can 4 of 5 say what `?`, a family slot, a named slot, the crack and the gold bracket mean? If not, it's a symbol problem to fix before balance.

---

## Kit notes (screen)
- The strip sits at the top centre under the score bar, away from both fighters.
- 4 slots plus a range number at the end.
- Slot names in Bebas Neue; numbers (hit %, range, stamina cost) in IBM Plex Mono, 12 at the smallest.
- Gold goes only on the one counter bracket. Green stays reserved for Continue.
- Hover gives the detail card.

**Kit gaps** (no design exists for these yet):
- the strip slot in its 3 states (`?` / family / named)
- the family icons (attack / move / guard)
- the speed mark
- the counter bracket
- the crack mark
- the LOOK button, with its stamina cost
- the read token pip
- the range readout at the strip's end
- the slot hover card

## Outside references (all [memory], none opened this session)
- **Slay the Spire's intent icons:** the enemy shows its next move as an icon and a number. That's the model for "family shows first, the number on hover".
- **Into the Breach:** shows every enemy attack in full. It's the full-information extreme, matching our 71% case, and it's why we don't show everything.
- **Punch-Out!!:** each opponent has learnable tells and changes them in later bouts. That's the pattern-book idea.
- **Mastermind:** deduction from feedback, slot by slot. That's the idea behind B.
- **Fighting-game reads:** players condition each other, and the opponent adapts after being punished. That's where the "punished twice, he drops it" rule comes from.

**WHAT IS STILL WRONG:** Every win % here comes from a toy that models only whether the defender answers right. It has no damage, stamina, range or house attack, and it uses guessed answer rates (40/55/78%) and a straight-line scale between 50% and 71%. The toy can't tell A from C because it never changes just the tail of a sequence, so C's main advantage is reasoned, not measured. Looks and read tokens aren't in the toy, and they could push readers past 60%. Style against style (45–55%), the speed thresholds, the stamina-3 tired line, the 25% Read chance and every pattern-book number are guesses or NOT COMPUTED. None of the strip pieces exist in the kit yet.
