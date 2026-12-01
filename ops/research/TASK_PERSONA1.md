# TASK PERSONA1 - three boxers who fight like three different men (S589 design research)

Kind: design research. Model: whatever the seat runs. Discipline: boxing. You have no shell and cannot see the game:
everything you need is on this page. Answer in plain words, at most 1,200 words, tables welcome.

Owner, S589, to you directly: "giving fighters distinct personalities - how would you design that for my game?" Your
answer then was a general fighting-game framework because you could not see the game. Here is the game. Answer for IT.

## The game (Puncher's Chance - a boxing duel played in exchanges; only the main fight exists)
Two boxers on a line of 9 tiles: 1 tile apart is Close, 2 Mid, 3 Long. 3 rounds of 10 exchanges.
AN EXCHANGE is open, not hidden:
1. One man has THE LEAD. He may play a movement card (Step in, Step back, Circle out off the ropes) and up to 3
   different punches in an order he chooses. Each card costs stamina.
2. The other man SEES the first punch and how many follow (not which). He ANSWERS with one card: Block high, Block
   low (stops every punch to that place at about 90%, wears his guard bar), Slip (straight punches) or Roll (hooks) at
   about 55% each and a miss he caused opens a COUNTER, Step back (they may fall short), Trade (his own punch at the
   same time), Clinch (ends it, both get stamina back), or take it.
3. The punches play one by one, dice in view, every card shows hit %, damage, crit % and crit damage. One REACTION
   window may open: he missed - counter?; you are hurt - cover up, clinch or fire back?; his guard broke - press?
4. The lead goes to the man who landed clean, countered, or stopped everything; a missed heavy punch hands it over.
Judges score a clean punch by its weight (jab 1, cross / hook 2, overhand / uppercut 3, a crit one more). A crit on a
hurt head can be a knockdown; three end the bout. Stamina comes back 1 an exchange and more between rounds; a breath
(no punches) gives 4 and hands over the lead.
ATTRIBUTES (1-10): Power, Speed, Timing, Defence, Chin, Body, Cardio.
THE THREE BOXERS TODAY - they differ by numbers and by two or three own punches, nothing else:
- Silk, out-fighter: Speed 8, Timing 7, Cardio 7, Power 5, long reach; Stiff Jab (pushes him back), Check Hook.
- Iron, pressure fighter: Power 8, Chin 7, Body 7, Speed 5, Cardio 4; Overhand, Uppercut, Body Hook; walks forward
  through blocked punches.
- Ghost, counter-puncher: Defence 8, Speed 7, Timing 7; Right Hook, Body Hook; his counters crit more.
THE OPPONENT IS A BOT that weighs the shown odds, and it now READS HABITS: a man who always blocks where the first
punch goes gets shown the body and hit to the head; the page tells the player "He has seen it".
Balance today (bots, every pairing): each style wins 48-53%.

## What we want from you
A PERSONALITY for each of the three - something a player FEELS within one round and can READ and USE, not a
backstory. For each boxer:
(a) his temperament in one line, and the real boxer type it models;
(b) HOW HE LEADS differently (which openings he prefers, when he goes heavy, when he walks away);
(c) HOW HE ANSWERS differently (does he hate being hit and trade back? shell up when hurt? clinch when tired?);
(d) HOW HE CHANGES during a bout - one trigger and what it does (hurt, behind on the cards, tired, after landing a
    crit, after being countered twice), with a number;
(e) ONE TELL the player can see on the screen and exploit, and ONE way the boxer punishes a player who reads him
    lazily;
(f) what the player who PLAYS that boxer gets from it: one small rule of his own (a number, readable on a card or a
    bar), so the personality is also in the player's hand, not only in the bot.
Then:
1. A table: the three side by side, one row per point above.
2. Which style each personality makes stronger or weaker, and the cap that stops it running away (today 48-53% each).
3. Two more personalities for later boxers (a fourth and a fifth man) that the same rules could carry.
4. What you would NOT do (costumes, catchphrases and lore are out of scope: the fight only).
5. Score your own design for DEPTH and for FUN, 1-10, and end with the concrete list of changes that would take it
   to 10/10, most important first, specific enough to build.

## Prior research
ops/research/PERSONALITY_RESEARCH.md and TASK_C230 (the old project's notes on personality and rivalry in the fight),
ops/research/COREIDEAS1_DOLA.md and COREIDEAS1_DOLA_2.md (your own judgement of eight rule ideas for the older fight),
ops/research/FIGHT4BAL_S588.md (what moved balance: only what a stamina point buys).

## What would a human do?
A trainer describes a boxer by what he does under pressure: "he drops his right hand after the jab", "he gets wild
when he is hit clean", "he coasts when he is ahead". The personality is the pattern, and the pattern is the opening.

## Prefab check
No code or asset is taken: design ideas only.

## Feedback loops
A boxer who gets stronger when hurt feeds the comeback, which feeds more damage taken: cap = one trigger a round,
a fixed bonus. A boxer who coasts when ahead feeds the other man's catch-up: cap = the judges' round, not the bout.
Say the cap for every trigger you propose. Nothing is built from this page before a one-rep trial on the bots.

## Contract
- OWNS: (none in the repo - the answer is the seat's reply, saved by the seat queue under ops/research)
- RED_TEST: (none - a design judgement)
- REGRESSION: (none - no code changes)
- VISUAL: no
