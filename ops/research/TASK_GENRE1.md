# TASK GENRE1 - what the best duel and run games do that our fight and our game structure do not (S586)

Owner, S586: "do you need to study the tabletops and the deckbuilding,simulation,strategy,turn-based genres to invent fun
and deep mechanics and game structure for our game ?" Claude's answer: yes, as a targeted study - our files hold 25
teardowns of digital card games and management sims (CARDREF1, RULEBOOKS_S583, FIGHTBIZ1, MMAEMPIRE1, PCVIEW1) and NOT ONE
study of the tabletop duel games built on our exact problem: two hidden picks with range and speed that reward reading.
Model: whatever the seat runs. Discipline: boxing. You have no shell: this is research with sources, no code.

## The game (Puncher's Chance, a boxing card game for Steam; only the main fight exists today)
Two boxers on a line: Close, Mid or Long apart. 3 rounds. A round is played beat by beat: BOTH players build one beat in
secret, then both are shown and it plays out (the player may also plan 2 or 4 beats at a time).
A BEAT is one or two cards and their order matters: step then punch (punch from the new distance), punch then step, guard
then punch (covered, the punch is the free hand's), Slip or Roll then punch (a counter).
THE WHOLE FIGHT IS FIVE LINES, always in view above the beats:
1. A GUARD stops the punches of its side (High or Low). On a punch the guard is your free hand; the punching hand guards nothing.
2. The FASTER punch lands first: jabs fast, cross and hooks medium, overhand and uppercut slow. A faster punch that lands stops his slow one.
3. SLIP beats straights, ROLL beats hooks: he misses and your punch behind it lands harder; set for the wrong kind, his lands harder.
4. A FEINT uses up his Slip or Roll.
5. A punch at a man STEPPING IN lands harder.
MOMENTUM (earned by landing light punches and making him miss) pays for hooks (1) and the heavy punches (2). STAMINA is one
pool for the bout. Head and body bars each have a HURT mark; a counter or a heavy punch that leaves a man's head under the
mark is a KNOCKDOWN (he gets up, three end the bout). No deck and no draw: every boxer holds the same seven basics (Jab,
Cross, Left Hook, Body Jab, Guard, Slip, Step) plus the cards of his style (out-fighter, pressure fighter,
counter-puncher), all of them every exchange, each punch once an exchange.
WHAT THE PLAYER SEES OF HIS OPPONENT: every bar, the range, which cards he CAN throw this beat (reach, stamina, momentum)
and what he did last time. Not his pick.
MEASURED: the three styles win 50 / 50 / 51 against each other; a bot that thinks two steps beats one that thinks one
step 97% of the time. THE OWNER'S COMPLAINT AFTER PLAYING: "it is too much based on luck guessing ,how can we make it so
player needs to think more for the right actions". The rules reward thinking; the player does not FEEL that he is reading.
NOTHING EXISTS between fights yet: no career, no camp, no run. The design sketch says: a run of fights up a ladder with
training between them.

## Part A - the duel: how do these games turn a hidden pick into a READ?
Study each of these (rulebook or official rules page first, then what players say):
1. BattleCON (Level 99 Games) - range on a line, priority, pairs of cards, the discard cycle.
2. Exceed (Level 99 Games) - range, speed, boosts, gauge, the "wild swing".
3. Yomi and Yomi 2 (Sirlin Games) - attack / throw / block / dodge, the known deck, combos.
4. Sakura Arms (BakaFire Party) - the distance track as a shared resource, aura / life / flare.
5. Your Only Move Is HUSTLE (Steam) - a turn-based fighting game with both picks at once and all numbers shown.
6. En Garde / Flash Duel (Knizia; Sirlin) - a duel on a line with almost no rules.
7. ONE more of your choice that is the best answer to our problem, and say why.
For EACH game, answer in a table row:
(a) one turn in two sentences, in your own words;
(b) what a player KNOWS about the other's options before he picks (hand size, discards, cooldowns, resources, range);
(c) how many options each player really has on a typical turn, and how many of them are sensible - give the number;
(d) the mechanism that makes a pick a read and not a coin (name it: a known discard pile, a cooldown, a cost paid in the
    open, a commitment made one turn early, a payoff table with a safe option...);
(e) how range and speed are written on the cards;
(f) what players PRAISE and what they COMPLAIN about, each with a source (BoardGameGeek rating and comment, a Steam
    review count and share positive, a designer's article) - quote under 15 words, give the link;
(g) the one mechanic we could take, written as ONE LINE OF OUR TABLE or as text printed on ONE CARD (our rule: a new
    rule must be readable on the table or on a card, never hidden in a rulebook).
Then: rank the seven mechanics of (g) for OUR fight, best first, and for the top three say what it does to each of our
three styles and what existing choice it could make pointless.

## Part B - the structure: what do the best games put BETWEEN fights?
Study: Slay the Spire, Balatro, Monster Train (run deckbuilders); Into the Breach (a short run of small perfect-information
fights); Punch Club 2 and Title Bout Championship Boxing (boxing careers); Football Manager or Total Extreme Wrestling
(a long sim); Blood Bowl league play or Battle Brothers (a roster that gets hurt and grows).
For EACH: how long one fight takes and how long a whole run or season takes (minutes / hours, with a source); the ONE
decision between fights that players talk about most; what carries over from fight to fight (damage, cards, money,
reputation, age); what makes players start again after a loss; the complaint that comes up most. One row each.
Then answer for OUR game, with reasons from the rows above:
- a short run (an evening, like Slay the Spire) or a long career (like a manager sim), or both - and which first?
- the three decisions between fights that would matter most for a boxer (name them concretely);
- what must carry from one fight into the next so that a win or a loss changes the next fight;
- the ONE structure mistake these games' players complain about that we must not repeat.

## The answer you give back
Two tables (Part A, Part B), the two rankings, then the list "BUILD THESE FIRST" - at most five items, most important
first, each specific enough to build and each naming the game it comes from. Every number carries its source link. Mark
what you could not verify as NOT FOUND - never fill a gap with a guess.

## Prior research
`python ops/Tools/prior_research.py tabletop deckbuilding rulebook genre study mechanics` (S586) and a name search: Sakura
Arms 0 files, BattleCON / Yomi / HUSTLE mentioned in passing, never studied. What we hold already - do not redo it:
CARDREF1_REFERENCE_GAMES.md (Mixed Martial Cards, MMA Arena, Clutchtime, Kungfu Card, Ironbound, Breachway, Monster Train,
read from installed files), RULEBOOKS_S583.md (Boxing: the Game, MMA Combat Card Game), CORE_SCOPE_S584.md (our rules rated
5.5 against three rulebooks at 8 / 7.5 / 6.5), LUCK_SKILL_S585.md (the guessing complaint, measured), PCVIEW1 (camera views).

## What would a human do?
A designer stuck on "it feels like guessing" plays the five best games built on hidden simultaneous picks, writes down
for each what he knew before he picked, and steals the smallest mechanism that turns a coin into a read. For the
structure he asks what he looked forward to between fights in the games he could not stop playing.

## Prefab check
No code, text or art is taken: published rules are read and restated in our own words; quotes under 15 words with a link.

## Feedback loops
- A study feeds rule ideas, rule ideas feed new rules: the cap is our method line - no new rule enters core3 unless it is
  one line of the table or printed on a card, and each is measured as a switch on both bots with the fixed lines first.
- A structure idea feeds scope: the cap is the owner's rule - design the whole game, build and balance only the main
  fight first; anything between fights goes to him as a design before it is built.
- One-rep trial before any probe: the top mechanic as one switch, one seed of 60 bouts on the default bot, read by hand.

## Contract
OWNS: (none in the repo - the answer is the seat's reply, saved by the seat queue under ops/research)
RED_TEST: (none - research)
REGRESSION: (none - no code changes)
VISUAL: (none - no picture is made)
