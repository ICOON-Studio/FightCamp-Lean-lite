# DESIGNREV1 - Ziva's Puncher's Chance (S606)

Ziva chat (127.0.0.1:7012, editor hidden on wt/ZIVA_LEAN), 7 Dec 2026, second try (the first stopped on a Godot bridge timeout). Saved from Ziva's own chat log (uncut).

DESIGNREV1 - Ziva

# DESIGNREV1 - Ziva

**How to read this:** every number below is a starting value I would test, not a settled fact and not an average of the five games. Nothing here is built. Where I say "we have now" I mean the web prototype as the pack describes it (v0.606.5, rules v13). I read the whole pack; I did not run or change anything in the project.

---

## 1. My verdict on the breakdown

1. The gold in it is not the card lists. It is the five side-by-side tables, and the one line every single one of them lands on: **we have no growth loop and we have no readable card face.** That is the whole job.
2. It gets our resources wrong. It lists "we have MORE resources than they do" as our richness. Five wallets is not depth, it is homework. Our measured edge is our **hidden layer** (71 v 29 with the oracle, 12 points for good Reads), not our resource count. Protect the fog, cut the wallets.
3. Nobody in the pack audits card sameness. The owner himself found Step In v Close Distance. MMA Arena's "a rank grants copies, never numbers" is the real answer and it is buried in a footnote. Duplicate cards are a bigger threat to us than any missing mechanic.
4. It underrates Breachway's rest clock for us. We have 68 of 69 cards with no clock and a strip that already resolves left to right: a visible clock is *exactly* our strip's missing dimension, and it is filed as "medium".
5. It underrates Kungfu Card's stop-early lever (filed "low") and overrates relics/shops/events as the career. Our career is a **gym**, and a gym is a far better place for a deckbuilder than a map: "my gym taught him that" is a fantasy the owner already owns.
6. The priority column optimizes for one fight. Lesson 13 (the reward/remove/upgrade loop) should be #1, not the keyword list.
7. Missing entirely: a **cap policy** for loops (the owner's runaway failure is named in the brief but no lesson addresses it), and the fact that readability is a **screen** problem, not a card-text problem. A keyword line does not fix an unreadable turn.
8. What matters most for us, in order: (a) one currency instead of a points-and-slots puzzle, (b) an earned Read, (c) one signature mechanic per art, (d) the between-fights loop with a hard deck cap, (e) including the owner.

---

## 2. My Puncher's Chance - the fight

### The whole turn in one sentence
**You lay 3 cards face down with their costs showing, he lays 1 answer face down, then everything flips and runs left to right.**

That is the design. Everything below serves it. Our strip is our identity and it measures well; I keep it and make it smaller and louder.

### The exchange, step by step (what the player sees)
1. **Draw.** Both draw to 5 cards. Your hand is never empty of an answer: Basic Cover is always in your pocket (below).
2. **You lay.** You put **3 cards** - or 1, or 2 - into the three slots of your strip, in the order you want them to happen. Your cards are face up to you; to him they are three face-down blanks with **one thing visible: how much breath each card costs.**
3. **He answers.** He picks **one** card from his hand (or Basic Cover) and lays it face down across your strip. He is looking at 1 / 3 / 1 breath and guessing what the 3 is.
4. **The flip.** Both reveal. Resolve slot 1, then 2, then 3. His answer applies to every card it can reach.
5. **Pay and reset.** Breath is paid as cards are played. Regen is worked out for next exchange. Cards with a rest go on a visible clock. Anything you earned (a finisher, a Read, Momentum) enters now.
6. **Swap.** He leads next exchange; you answer. Four exchanges make a round.

**Why the order matters:** his answer is a **pool**, not a yes/no. A guard of 4 soaks your 1, your 2, and eats half your 3. So "big card first or big card last" is a real decision every single exchange, and it is the decision we already own. I would name it on the screen: *the strip and the pool.*

### The plan: three cards, and the points die
The current rule - 3 points, 4 slots, big cards cost 2 points and 2 slots - is our least readable rule and it makes every turn arithmetic. **Gone.** You have three slots. One card per slot. The only money in the game is breath. Big cards are big because they *cost more breath* and *rest longer*, not because they eat slots.

### The wallet: Breath, and the tax that replaces Fatigue
- **Breath: cap 10, +3 back every exchange, floor 1.** Cards cost 0 to 4.
- **The tax:** spend 6 or more in one exchange and you get **+2 back**, not +3. Spend 8 or more and you get **+1.**
- That single line **replaces the Fatigue bar entirely.** On screen it is one number next to your breath gauge: *"back next: +2 (heavy last exchange)".* A player sees why in four words.
- **Your answer is paid from the same breath.** This is the heart of it: hitting him hard with all three cards means you cannot defend yourself well next exchange. Aggression has a price in the same purse as survival, and that is what stops "always attack" without adding a rule.

### Defence: one answer, three ways, plus a floor
One answer card per exchange, chosen after you see his three costs.

- **GUARD (pool).** "Guard 4" soaks 4 points of damage across his whole strip, one card at a time. **Leftover guard is lost at the end of the exchange** (so guarding early is not a hoard). Basic Cover is Guard 2, costs 0 breath, fits everything, and is always available - that is the floor that makes an empty hand never lethal.
- **COUNTER (name a family).** Name punch, kick, clinch or takedown when you lay it. If a card of that family is in his strip, it is stopped dead and you hit back 3. **Spend a Read and it is certain and you hit back 4.** Wrong family: nothing happens, and you paid 2 breath for it. This is the "remove the source" answer, in two strengths (stop it, or just soften it with guard).
- **FOOTWORK (move).** Change the state between you - step out of range, dive into the clinch, come up from the ground. Any of his cards that need the position you left are **dead on arrival**. This makes position our strongest defence and it is a picture, not a rule.
- **The soft answer:** a wide guard against an unknown strip, because a wrong Counter costs you breath *and* the exchange.

### The hidden layer: keep the ? strip, replace what it says
**Keep the strip. Keep Reads. Change what a hidden card shows: its cost, not "attack or no attack".**

- Today a "?" tells you ATTACK or NO ATTACK. That is a wasted token: a 0-cost card is never a threat, and "attack" does not tell you whether to guard or move.
- **Cost is the size, and size is what a defender actually needs.** "1 / 3 / 1" says: there is one real thing in there, he can afford it, and the other two are business. It does not say whether the 3 is a head kick, a takedown, or a lie.
- This also answers our pack's lesson 2 in our own way (show the threat and its size, hide only one layer), and it is the honest version of Breachway's pips: **the number both fighters already care about is the number we show.**
- **Why cost rather than the card:** if I showed the card, defence becomes arithmetic and the 71 v 29 edge dies. If I show nothing, defence becomes a coin toss and the game feels unfair. Cost sits exactly between and it gives bluffing a home.
- **Tells, for free, to stop the fog being total:** each fighter shows **one tell icon** built from his own last two strips - *"hands low: he has gone to the body twice"*. It narrows, it never confirms. That is the "he builds the pattern, you cash it" idea, and it costs us no new rule and no new button.
- **He sees the same fog from you.** Your strip is cost-only to him, and he guesses like you do. Our real edge over scripted-enemy games is that both men can be wrong, and I would not trade it.

### Reads: earned, one size
- **Held: 2 (max 2).** A Read shows **one** of his three cards completely - name, target, damage, cost, keywords, everything.
- **Earned by:** landing a clean strike on the head (+1); a Counter that actually stops a card (+1); being fooled - answering a feint with a real answer (+1, you learned something). Nothing else. **No free handout** - the owner already flagged it.
- **The one exception I would test, then remove:** one free Read at the start of each round, for the first month of tuning, so a new player is not starved. Measured: if the earned economy gives 3+ Reads a bout, cut it. Keep the target that good Reads are worth **8 to 14 points of win rate** - enough to matter, less than today's 12-plus, because some of that value has moved into reading the costs.
- **Why I keep Reads at all:** our measured edge lives here. Which cards you can see is the game. I would rather cut two resources than this one.

### The 8 keywords (exactly 8, one line each, printed on the card face)
1. **GUARD N** - soaks N damage from his whole strip this exchange; what is left is lost.
2. **COUNTER** - name a family; stops that card and hits back 3 (4 if you spend a Read).
3. **FOOTWORK** - move; his cards that need the position you left cannot happen.
4. **CHAIN** - play this right after the named card and it costs 1 less breath. (The glue for engines, and the wrestler's and boxer's word.)
5. **HELD** - instead of playing this, park it beside your strip; it can be played next exchange, and it doubles if he steps into it.
6. **FEINT** - its cost is real, its damage is not. If he answers it with a real answer, you gain 1 Momentum and he gains 1 Read.
7. **REST N** - after use, this card is unavailable for N exchanges. Shown as a clock, both sides see it.
8. **EARNED** - not in the deck. It enters your hand the moment its condition is met (a finisher after a clean Counter or a knockdown; a submission step after control).

That is it. Eight. Everything else a card does is written in plain words on its face, and **every number printed is the number after bonuses.**

### Card kinds: five
**Strike** (damage to a zone) - **Defence** (guard, counter, footwork) - **Position** (takedown, clinch, ground, stand up) - **Control** (ground control, choke and lock steps) - **Setup** (breathe, feint, chain, recover). Five colours, five icons, and matching a card to a slot is instant. Our eighteen kinds are a filing cabinet; this is a hand.

### Position: Range / Clinch / Ground
Three states, one big marker between the two fighters: **RANGE**, **CLINCH**, **GROUND (top/bottom)**.
- Punches and kicks work at range. Knees, elbows, dirty boxing and most takedowns work in the clinch. Control, submissions and escapes work on the ground.
- **A card whose position you are not in is a dead card in your hand.** That is the risk of grappling: you commit cards to a state you may not reach.
- Being on the bottom is not a loss, it is a different purse: **your regen is 1 lower while he has control**, capped at -2 total, and "posture up" is a 0-breath answer you always have.

### Zones and thresholds: the losses are visible
**Head 10, Body 12, Legs 10.** One threshold each, and each one **takes an option away** rather than shaving a number - a player can point at what he lost:
- **Head at 3 or less = RATTLED:** you cannot play Counter cards. Your timing is gone.
- **Body at 4 or less = WINDED:** your regen is 1 lower, on top of everything else.
- **Legs at 3 or less = LIMPING:** every position and movement card costs 1 more breath.
Every short-term status we have now (focus, opening, combo, off balance, chopped, ribs hurt) is either deleted or folded into these three plus the keywords. I would allow **five short statuses at most**, each with a picture and a one-line hover.

### Momentum
Gained from a feint that was answered wrongly, a clean Counter, and a strip that landed more than it cost. **Cap 3, wiped at the end of each round, spend 2 for +2 damage on a shot or 3 for an EARNED finisher.** It banks across exchanges so a plan can span a round, and it never survives a round, so it cannot run away.

### How a round ends: the tally, and it is visible
Four exchanges, then the judges. One number per fighter, on a bar, built as it happens:
**tally = damage dealt + 3 for each clean answer** (an answer that stopped or fully soaked a card costing 2 or more). Higher tally takes the round; a tie goes to the fighter who finished in the better position. Every tick is shown as it lands, so a player can predict the score before the bell - MMA Arena's judging is invisible by comparison and that is a fault, not a feature.

### How a bout ends
Three rounds. **Knockout** (head 0), **stoppage** (body 0 or legs 0), **submission** (3 steps of a choke or a lock land on him in a row, and each step stays on him as a visible counter), or **2 of 3 rounds**. The winner of a round leads the first exchange of the next round - the lead is the reward, which costs us nothing to show. Target split over 500 bot bouts: **decision 40-50%, KO 25-30%, stoppage 15-20%, submission 5-10%**, average bout 9-12 exchanges of 12.

### How a style shows
Two things, both face up all bout, both one line: **the signature mechanic's name and its rule**, and **two style traits**. They sit under the fighter's name where his stats sit today. A player should be able to name a style after one bout: "he holds his kicks", "he's squeezing me".

### The first numbers I would test

| Thing | Starting value |
|---|---|
| Strip / hand | 3 slots, lay 1-3; hand 5, hold up to 2 (hand cap 7) |
| Breath | cap 10, +3 back, floor 1; tax: spent 6+ = +2, spent 8+ = +1 |
| Card costs | 0 (pawing jab, Basic Cover, breathe, posture up) to 4 (head kick, overhand) |
| Damage | pawing jab 1, jab 2, cross 3, hook 3, kick 2-3, head kick 4, overhand 4, knee 3, ground punch 1-2 |
| Big cards | REST 2 (head kick, overhand, big takedown), REST 1 (cross, body kick) |
| Zones | head 10 / body 12 / legs 10; thresholds 3 / 4 / 3 |
| Guard | Basic Cover 0 breath, Guard 2; Guard card 1-2 breath, Guard 4-6 |
| Counter | 2 breath; stops the named family; back 3, or 4 certain with a Read |
| Footwork | 1 breath; a position change |
| Reads | hold 2, earned (head hit, clean counter, taken feint) |
| Momentum | cap 3, +1 per trigger, wiped each round |
| Round / bout | 4 exchanges / 3 rounds; 12 exchanges, ~6-9 minutes a bout |
| Deck | start 21, cap **24, always** |

---

## 3. My fighters and styles

Four arts now, each with **one signature mechanic**, two traits, and a 12-card pack. The signature is the whole point: it is one extra axis, and the player must be able to feel it in two exchanges.

**BOXER - the chain of three.** His punches to the **same zone in the same strip** do +0, +1, +2, and the third landed punch earns him a Read. He wants volume at one target, which makes guard-pools and footwork his nightmare. Traits: *"Never heavy: his regen floor is 2"* and *"Starts scoring: his first strip each round does not pay the tax."* Signature word: **CHAIN.**

**KICKBOXER - the held shot.** He can **HELD** one kick beside his strip and play it next exchange, and it doubles if his man steps into it. He owns distance; in the clinch he owns nothing. Traits: *"Long guard: kicks cost him 1 less at range"* and *"Cuts: his elbow can open a cut (a bleed of 1 a round, capped once)"*. Signature word: **HELD.**

**WRESTLER - the chain, and your breath.** A landed takedown or clinch entry makes his **next control card cost 0 breath**, and while he holds control, **your regen is 1 lower** (capped -2). He barely damages you; he starves you and grinds the round. Traits: *"Locked on: his takedown cannot be footworked out of twice in one round"* (no - once a round, plainly) and *"Cage: with his back to the fence, you cannot move away for one exchange."* Signature: **THE CHEST.**

**BJJ - the clock, and the squeeze.** A choke or lock advances a **visible 3-step clock that stays on the man**; each step costs you 2 breath and while the clock is running **his regen is halved**. BJJ does almost no damage - he attacks your purse until you cannot pay to escape. Traits: *"Step by step: the clock never resets on its own"* and *"Relaxed: his own regen never drops below 3."* Signature: **SQUEEZE.**

**How they beat each other** (the thing I would tune first): boxer loses to the clinch and to guard-pools; kickboxer loses to pressure that never lets him set his feet; wrestler loses to a fast start and to footwork spent *before* the shot; BJJ loses to anyone who keeps it standing and to a man who saves breath for posture-up. Nobody beats everybody: target 45-55% head to head, as today.

**How more arts join later.** A martial art is not a new rulebook. It is: **1 signature (or a variant of an existing one) + 2 traits + a 12-card pack.** The 14 planned arts ship in **families of three that share one signature template with a twist** - the striking family all use HELD/REST in different shapes, the gripping family all use CHAIN, the ground family all use SQUEEZE/THE CHEST. Four templates, fourteen arts, no new rules to teach. A fighter's **primary art** gives the signature; a **secondary art** gives cards and traits only, never a second signature. That single line is what stops fourteen arts becoming ninety-one combos of rules.

---

## 4. My progression

### Inside the fight (what builds up)
Momentum (cap 3, per round) - **earned finishers** (one in your opening hand so the early exchanges are not dull; the rest arrive after a clean Counter or a knockdown) - **held cards** (the kickboxer's parked shot) - **rest clocks** (your big shots are visibly gone for 1-2 exchanges) - the **corner call** at the round break: pick one of three, always the same three, always on screen - *Breathe (+1 regen next round), Patch up (heal 3 in your worst zone), Work the corner (one Read held into the next round)*. With a coach in the career, he adds a fourth, named, each with one line.

### Between fights (the loop the pack says we lack)
After every bout, **one of these, never both**:
- **Learn:** pick 1 of 3 techniques from your art's open library band. Cards you have seen before are marked; a pity counter means four commons in a row guarantees a rare in the next offer.
- **Cut:** remove 1 card. The first removal of a career is free; after that a removal costs a week of camp (money and time in the gym layer), rising each time - the price *is* the pressure.
- **Train:** upgrade 1 card. An upgrade is **printed and visible** (+1 damage, or -1 breath), and a card can be upgraded twice. Never a hidden number.
Between cards and between fights, **the deck is 24 and cannot grow past 24.** To add, you must cut. That is the cap that makes every reward a real decision, and it is the direct answer to the owner's runaway failure.
**Copies, not power** (from MMA Arena's corrected rule): once you have carried a card for five bouts you may carry a second copy - never a bigger number. Owning a card longer gives you *more of it*, not a stronger mystery.

### The career
Our gym career stays exactly as it is - amateur week, turning pro at 7 wins and a top-3 ranking, purses, the regional ladder, members, coaches, money - and the duel plugs into it:
- **Fighter level 1-10.** Each level opens the next library band of his art (weak tools, then the real ones, then the rares) and every third level opens a **gear slot** (3 in total: *fast wraps - your first card each round costs 1 less breath*; *heavy bag habits - your body shots put a dead-arm junk card in his deck*; *a cut man - bleeds end one round sooner*).
- **Coaches add cards.** A coach has **two named cards from his specialty**; take him on and your fighter's deck gains them (and must cut two). This is the single best idea in the whole pack for our game, because it makes the two halves one game: **the gym is the deckbuilder.** A boxing coach is literally two new cards in every fighter he trains.
- **Belts.** Win a belt and choose: a second finisher, a third trait, or a new primary-art option. Five belts is a career.
- **Legacy.** Retire a champion and he becomes a coach who teaches one of his own signature cards. Your past fighters stay in the world as deck parts. That is the 20-hour hook no reference game has.

### Deck growth summary (grows and thins)
| | How |
|---|---|
| Grows | 1 of 3 after a bout; coach cards (2 each, max 3 coaches); gear (3, not cards); level bands open better offers |
| Thins | 1 removal per bout, priced after the first; junk cards (dead arm) from body shots, burned by a cardio trait |
| Upgrades | printed +1 damage or -1 breath, twice per card; never hidden growth |
| Doubles | a second copy after 5 bouts carrying it, never a bigger number |
| Cap | **24 cards, always.** Nothing enters without something leaving |

### What the player chases for 20+ hours
Belts and the ladder (the win), **fourteen arts each of which is a different game to play** (the learning), a gym full of members whose decks are all different (the collection), coaches that visibly rebuild your deck (the tinkering), card mastery - use a card ten times and its upgraded form becomes draftable (the small goal), legacy champions (the long story), and a ten-rung gauntlet and a puzzle mode for when the career is done (the endless). Twenty hours is roughly 60-80 bouts at 8 minutes; the arts and the gym carry the second half, not the ladder.

---

## 5. Everything else I would change

### The screen: one 1920x1080, nothing off it
- **Centre:** the two fighters, facing each other, reacting to every card that lands. Between them, one big marker: **RANGE / CLINCH / GROUND**. (This is where the 3D fight view plugs in later - the card screen should already be laid out around a fight, not around a spreadsheet.)
- **Bottom centre:** your strip, three **big** slots, in order, with the cost on each; and under it your hand of 5, fanned, every card showing cost, damage, target and its keywords.
- **Top centre:** his strip, three blanks with costs, and his tell icon. His **two habit numbers** in plain language: *"opens with the jab, 6 of 10"*, *"answers the head, 7 of 10"*.
- **Left:** your three zone bars, your breath gauge **with the number you will get back printed on it** and a tag saying why (*"heavy +2"*, *"winded +1"*).
- **Right:** his three zone bars, his statuses as icons.
- **Bottom left:** Reads (2 pips), Momentum (3 pips), the **tally bars** with their tick marks, and **one button: PLAY EXCHANGE.**
- Rules of the screen: max **two tooltip lines anywhere**; **any number that changes flashes**; every number shown is after bonuses; a six-card "what just happened" log sits at the bottom right so nothing has to be remembered.

### The opponent AI
- He builds his strip from **named patterns** that match his art (the boxer chains one zone, the wrestler opens with position, the kickboxer parks a kick).
- **His habits are shown as numbers on screen and they change as you exploit them.** Counter his kick twice and his "goes to the body" number moves. That is the visible pattern game, and it is what makes a rematch interesting.
- He has the **same fog** as you: costs only, his own Read budget, and a real chance of guessing wrong. When he is low on breath he takes Basic Cover like a man.
- He is never smarter, only stronger. **Difficulty is 10 rungs of plain boosters**: +10% damage, +1 breath, +1 Read, +2 zone health per rung. A player must always be able to say why he lost.

### Modes
1. **Fight Night** - any two fighters, any two arts, any rules tweak; the lab and the demo. 2. **Career** - the gym. 3. **Gauntlet** - 10 rungs of boosters. 4. **Sparring** - no stakes and **his hand face up**, a teaching mode for the fog and the cheapest tutorial we will ever build. 5. **Puzzle** (later) - *"here is his strip of 3 and your one answer; find the line"*, hand-made from real positions; nearly free content, no art, and it teaches the exact skill the game is about.

### Small decisions I would make now, not later
- **Lay 1 to 3 cards, not exactly 3.** Holding a card back is how you keep breath for the answer - it is the stop-early lever without a new rule.
- **The lead is a reward, not a coin toss:** the round winner leads the next round; the player leads the first exchange of the bout.
- **No clock pressure.** A card game about reading a man should not be won by who clicks fastest. Keep an optional 20-second hint toggle, not a timer.

---

## 6. What I would steal from each of the five, and what I would cut from ours

**Slay the Spire 2.** Steal the **intent that shows the threat and its size** - that is exactly our cost-on-a-face-down-card, and it is why our hidden layer can be deep without being unfair. Steal **Block that wipes every turn** (our guard pool must not carry over). Steal **one keyword, one line, and the number after bonuses**. Steal **1 of 3 after a fight**. Steal the **one extra axis per character**: that is why each art gets exactly one signature and no more.

**Breachway.** Steal the **rest clock on the big shots** - "is this the turn?" is a better question than "is this card good?", and our strip is built for it. Steal **answering the telegraph by removing its source**: that is our Footwork turning a card into a dead card. Steal **tiered libraries** as the level bands of an art. Steal **deck = the sum of your parts**: our coaches, translated to a gym.

**Mixed Martial Cards.** Steal the **hidden mode on a shown thing** - our face-down strip with the cost showing. Steal **follow-up cards that only exist after a feint was bitten or called**, because a bluff that has no payoff is just a button. Steal the **corner call at the break** (two or three named options). Steal **one purse for attack and defence** - aggression paying for its own defence is the cleanest loop in any of the five.

**Kungfu Card.** Steal **techniques that are earned in the fight, not drawn** - our finishers entering after a clean Counter or a knockdown. Steal **stop early with a price** - our lay-1-to-3, with the price being damage left on the table. Steal **principles face up all duel** - our two traits. Steal **the pattern your opponent builds and you cash** - our tell icon and his habit numbers. Their trick of making your card a gift to him (his straight completes with your card) is the *one* idea I would love and cannot use: our cards do not combine across the two sides, and forcing it would break the strip.

**MMA Arena.** Steal **guard as a pool that soaks several hits**, because it is the only way "three jabs" and "one overhand" are different questions. Steal **cards that move next turn's purse** - our body shots taking 1 off his regen. Steal **stun = fewer cards next turn** as a rare effect, once a round. Steal **rank = copies, never power**; it is the honest version of progression. Steal **per-target injury thresholds** - our three zone thresholds. Their judgement being invisible is the one thing I would do the opposite of.

**What I would cut from ours**
1. **The 3-point / 4-slot plan currency.** One card, one slot, one wallet. Nothing else in the rules saves as much reading.
2. **Fatigue as its own bar.** It becomes one number on the breath gauge.
3. **Free Reads.** Earned, held 2.
4. **Eighteen card kinds.** Five.
5. **Near-duplicate cards.** A hard audit before any new content: a card must own a mechanic no other card owns; if two cards differ only by a number, one becomes the upgrade of the other. Step In and Close Distance become one card and its upgraded form.
6. **Four slots and 24 play-turns a bout.** Three slots, 12 exchanges. A bout is 6-9 minutes, which is what a manager game can afford.
7. **Six-plus short statuses.** Three thresholds plus five short ones at most, each with a picture.
8. **Defence that is free.** An answer costs breath now.
9. **Nudge-style statuses** ("-1 to hit") in favour of thresholds that **take an option away**.
10. **The claim that more resources are our strength.** They are our homework.

---

## 7. The three biggest risks, and how I would test each before building

**Risk 1 - the fog is now too thin.** Showing a card's cost may hand the defender so much that the hidden layer stops being worth anything, and our measured 71 v 29 edge collapses into arithmetic.
*Test before building:* run the bot probe on the new information model only - oracle (sees every card) vs cost-only vs blind - 500 bouts a pairing, and measure the win-rate spread. **Target: the fog is worth 8-14 points, not 0 and not 21.** If cost-only lands within 3 points of the oracle, hide the *target* of the most expensive card as well, or split the cost display into one pip for big and nothing for small. Nothing else in the design is worth preserving if this collapses.

**Risk 2 - one answer against three cards is the wrong shape.** If a pool of 4 cannot hold a real strip, defence is a formality, bouts become slugfests, and the KO rate runs away.
*Test:* bot probe across guard values (3 / 4 / 5 / 6) and three answer types, 500 bouts each, measuring (a) the win rate of a defender who plays well versus one who plays Basic Cover into the wind - **the skill gap must be 12+ points**; (b) the bout-end split against the target 40-50% decision / 25-30% KO / 15-20% stoppage / 5-10% sub. If KO runs over 35%, guard goes to 5-6 or the zones go up.

**Risk 3 - earned Reads starve the player, and a passive game wins.** If Reads arrive too slowly, big cards feel unanswerable; and if guarding is cheap enough, "lay one card and defend" may beat attacking.
*Test:* (a) measure Reads earned and spent per bout across 500 bouts - **target 3-5 earned, and no more than 5% of bouts with zero Reads available when a 3-cost card was on the board**; (b) bot-vs-bot with one bot scripted to always lay 1 card and always guard well: **it must win under 50%** against the normal policy, because the tally weights damage over clean answers. If it wins more, raise the damage weight on the tally or require at least 2 cards laid. Both are one-line changes, which is why they can be probed cheaply.

*(A fourth, cheaper risk I would still spend a day on: twelve exchanges may be too few for rest clocks to matter at all. Probe rests at 1 / 2 / 3 and watch whether the clock is ever the reason a card was held. If it is not, cut the clock rather than lengthen the fight.)*

---

## 8. Every loop my design creates, and its cap

A loop without a cap is an unfinished design - that is the owner's own scar. So here is every loop I am creating, whether it feeds itself, and its cap.

| # | The loop | Feeds itself? | Its cap |
|---|---|---|---|
| 1 | Head damage -> Read -> certain Counter -> Momentum -> finisher -> more head damage | **Yes**, the core engine | Reads held 2, Momentum 3 and wiped each round, finishers EARNED (one at a time), and a Counter is only worth it on a 2+ cost card |
| 2 | Big strips -> breath spent -> regen tax -> weak defence -> damage taken | **Yes** - this is the loop that stops "always attack" | The tax counts **one exchange only** (no debt piling), regen floor 1, ceiling +3 |
| 3 | Chain wrestling -> he cannot breathe -> he cannot pay to escape -> more chain | **Yes** | Regen denial capped at -2 total, "posture up" always 0 breath, control cards that fail cost you the position |
| 4 | Feints -> bitten feint -> Momentum | **Yes, but it turns on you** | A feint always costs 1-2 real breath, gives +1 Momentum (not 2), and hands the victim +1 Read. Feint into a good reader and you go broke |
| 5 | Body damage -> WINDED -> lower regen -> fewer cards -> less pressure -> less body damage | **No - it decelerates** (a brake, not an engine) | One threshold only, -1 regen, on top of the tax but under the floor of 1 |
| 6 | Legs -> LIMPING -> movement costs more -> cannot leave the clinch -> he chains | **Yes** | One threshold, +1 breath on movement, standing up is always possible at 0 breath for one card |
| 7 | The guard pool -> three small cards -> no damage -> you wasted a turn | **No** - it makes the small-card line lose to a pool | Guard never carries over, and a lot of small cards break it: the cap is the strip itself (3 cards) |
| 8 | Corner call -> heals | **No** | Two corner calls a bout (3 rounds), 3 points of healing, one option only |
| 9 | Career: gym -> coaches -> more cards -> more wins -> more money -> more coaches | **Yes, and this is the one that ran away on us before** | **The deck cap is 24, always** - every coach card and every reward forces a cut; 3 coach slots; 3 gear slots; a fighter's level stops at 10 |
| 10 | Copies -> more of your best card -> more consistency | **Yes** | A second copy only, earned by carrying a card five bouts; **never a bigger number** - so consistency grows, power does not |
| 11 | The AI's habits -> you learn them -> you counter -> its habits change | **No - it self-corrects** | Two habit numbers, updated as you exploit them, so the exploit decays instead of compounding |
| 12 | The tally -> winning rounds -> leading the next round -> scoring more | **Yes** | The lead is only one exchange in four, tallies reset each round, and a KO ends it regardless of the score |

Twelve loops, four of them self-feeding, every one with a number attached. If a future addition cannot name its cap, it does not go in.

---

## 9. The one-page summary table

| Area | My design | What we have now | Why mine is better |
|---|---|---|---|
| The turn | Lay 3 cards (or 1-2) face down with costs showing; he lays 1 answer; flip and resolve slot 1-2-3 | 4 slots worth 3 points, 4 activations each a round | Same strip identity, half the rules to hold in your head |
| The plan | 3 slots, one card each, order matters | 4 slots, 3 points, big cards cost 2 points and 2 slots | One currency - no turn-by-turn arithmetic |
| The wallet | Breath only: cap 10, +3 back, floor 1, tax for overspending | Breath 10 (+1 a turn) *and* Fatigue 0-6 as a second bar | One dial instead of two; the tax is a number printed on the gauge |
| Defence | One answer that costs breath: Guard pool / Counter by family / Footwork / free Basic Cover | One answer a turn, free; specialist fits or Basic Cover | Defence competes with attack for the same purse, and "jabs vs one big shot" becomes a real question |
| The hidden layer | Each hidden card shows its **cost**; a Read shows one card completely | "?" shows only ATTACK / NO ATTACK | Cost is the *size* of the threat - what a defender actually needs - and it gives bluffing a home |
| Reads | Earned only (head hit, clean counter, taken feint), held 2 | 2 held, +2 free each round, max 3 | Kills the free handout the owner flagged; keeps the measured 12-point skill value |
| Keywords | 8, one line each, printed on the face | Families + tags + statuses, modifiers hidden in the maths | A hand of 5 reads in two seconds |
| Card kinds | 5 (Strike, Defence, Position, Control, Setup) | 18 kinds | Matching a card to a slot is instant |
| Position | Range / Clinch / Ground, and position is a defence | Long/mid/close, clinch, 5 ground positions | Fewer states, bigger consequences, submissions kept |
| Zones | Head 10 / Body 12 / Legs 10; each threshold **removes an option** | 12 / 13 / 11; statuses that nudge numbers by 1 | Visible losses beat invisible -1s |
| Signatures | Boxer same-zone chain; kickboxer held kick; wrestler chest + chain; BJJ squeeze clock | Four styles differ by stats and deck only | A style a player can name after one bout |
| Round end | 4 exchanges, judges' tally on screen (damage + 3 a clean answer) | 4 turns each a round, judges score rounds | A score you can predict before the bell |
| Bout end | KO, stoppage, submission, or 2 of 3 rounds; 12 exchanges | KO, stoppage, submission, 3 judges; 24 turns | Same drama, 6-9 minutes, which a manager game can afford |
| In-fight growth | Momentum (cap 3 a round), earned finishers, held cards, rest clocks, corner call | Momentum, fatigue, automatic round break | Growth the player can point at on the screen |
| Between fights | Pick 1 of 3, or cut 1, or train 1 - one only | Nothing | The missing loop, and it is where the thinking lives |
| Deck cap and growth | 24, always; to add you must cut | 22-24, fixed forever | Growth without the runaway loop that burned us before |
| Career tie-in | The gym teaches: coaches add 2 named cards each, 3 gear slots, level 1-10 opens library bands | Career exists in the gym; the duel has no layer | "My gym taught him that" makes the two halves one game |
| Legacy | A retired champion becomes a coach who teaches his own signature card | None | Your past fighters stay in the world as deck parts |
| Opponent AI | Named plan patterns; his two habits shown as numbers and they change as you exploit them; same fog as you | Bots (LOOKAHEAD, GREEDY, ORACLE), one strength | A pattern you can play against, and an opponent who can be wrong like you |
| Difficulty | 10 rungs of plain boosters (+damage, +breath, +Reads, +health); never a smarter AI | One bot strength | The player always knows why he lost |
| Screen | One 1920x1080: two fighters, the marker between them, your strip and hand below, his strip above, zones left and right, one PLAY button | Current duel screen | Nothing has to be remembered off-screen |
| Content scope | 4 arts now; then families of 3 sharing a signature template | 14 arts planned, each its own deck | 14 arts without 14 new rulebooks |
| Big shots | REST 1-2 printed on the card, both sides see the clock | 68 of 69 cards have no clock | "Is this the turn?" replaces "is this card good?" |
| Bluffing | A feint is a real card with a real cost that lies, with follow-ups after it is bitten or called | Feint gives +1 momentum or +1 to hit | A bluff with a price and a payoff |
| Junk | Body shots put a dead-arm card in his deck; a cardio trait burns it | None | Pressure without a sixth bar |
| Modes | Fight Night, Career, Gauntlet, Sparring (his hand face up), Puzzle (later) | Single bout plus the gym game | Cheap content built from the rules we already have |
| Loops | Twelve named loops, each with a printed cap | Momentum capped; the rest uncapped | The runaway failure cannot repeat |

---

DESIGNREV1 ZIVA DONE