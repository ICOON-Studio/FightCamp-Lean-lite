# TASK DESIGNREV1 - five designers review the five-game breakdown and each propose THEIR OWN Puncher's Chance (S606)

Kind: design (a proposal document; no code). Seats: Fable (console worker), Dola, Ludo, Ziva, Arena - each one alone, never
seeing the others' answers. Answer file: `ops/research/DESIGNREV1_<SEAT>.md` (Fable writes it; the chat seats' answers are
saved there by Claude).

## The ask (the owner, S606, word for word)
"i want dola,ludo,ziva,arena,fable to review this document and propose their own design version of the fight/progression/and
everything else"

"This document" = the breakdown of five card fighting games / deckbuilders the owner owns (Slay the Spire 2, Breachway, Mixed
Martial Cards, Kungfu Card, MMA Arena): every card, mechanic, synergy, progression layer and enemy, the 10 ideas each game offers
us, and 24 lessons on how to make a card deckbuilder. It is attached (DESIGNREV1_PACK.md) with a page on our game as it plays now.

## Who you are
A lead game designer of card battlers / roguelike deckbuilders with shipped titles. The owner is a 40-year player, not a
developer: plain words, no jargon, and every rule you propose must be something a player can see and understand on screen.

## What to write (one document, in this order)
1. **Your verdict on the breakdown** (5-10 lines): what in it matters most for us, what it gets wrong or misses.
2. **Your Puncher's Chance - the fight.** The whole turn as you would make it: what the player sees, decides and risks each turn;
   the cards (kinds, costs, keywords - at most 8 keywords); resources; what is hidden and how it is uncovered (keep or replace our
   ? strip and Reads, and say why); how a round and a bout end; how a fighter's style shows. Give the numbers you would start with.
3. **Your fighters and styles.** How a boxer, kickboxer, wrestler and BJJ fighter differ (one signature mechanic each?), and how
   more arts would join later.
4. **Your progression** - inside a fight (what builds up), between fights (rewards, removing, upgrading cards), and the career
   (amateur to pro, belts, a gym). How the deck grows and thins. What the player chases for 20+ hours.
5. **Everything else you would change** - the screen (one 1920x1080 screen; what is on it), the opponent AI, difficulty, modes.
6. **What you would steal from each of the five games** (a line or two each) and **what you would cut from ours**.
7. **The three biggest risks** of your design and how you would test each before building it.
8. **A one-page summary table**: area | your design | what we have now | why yours is better.

## Rules
- Your own design: not a list of the breakdown's ideas pasted together. Choose, cut, and connect.
- Every number is a starting value to test, say so; never an average of the five games.
- Plain words. No code. Length: as long as it needs, but the summary table must stand alone.
- Do not copy any game's card text, art or names into our design: ideas, not their content.

## Feedback loops
For each loop your design creates (e.g. winning -> more cards -> more winning; damage -> fatigue -> more damage taken), name it,
say whether it feeds back into itself, and give its cap. Our past failure: a loop with no cap (members followed classes that
followed members) ran away in every test. A loop without a cap makes the design unfinished.

## For Fable only (console worker, PC)
Read the real files: docs/deckref/LESSONS.md, docs/deckref/<slug>/REPORT.md for sts2, breachway, mmc, kungfucard, mmaarena, and
the CSVs where you need detail (docs/deckref/<slug>/cards.csv, mechanics.csv, synergies.csv, progression.csv); our game:
docs/MMACORE4_RESULT.md, proto/mmaduel/engine/rules_v13.json + content_v13.json, the page proto/mmaduel/web/ (play it headless
if you like: `?you=boxer&him=bjj&seed=1&go=1&auto=1`), ops/research/CRITIC_PACK.md (the whole game the fight sits in),
docs/ARTS_SCOPE_S601.md. Write `ops/research/DESIGNREV1_FABLE.md`, commit it by its path on main, push. No code changes.
Last line `DESIGNREV1 FABLE DONE`. No questions in the tab.

## Prior research
docs/deckref/ (the breakdown), docs/MMACORE4_RESULT.md, ops/research/CARDREF1_REFERENCE_GAMES.md, SYNERGY1_*.md.

## What would a human do?
Read the five games' best ideas, then design one coherent game around the fight the owner already chose - not a museum of parts.

## Prefab check
None: a design document.
