# CARDBATTLER1_JOHN - John answer (seat queue SQ370)

Brief: research/TASK_CARDBATTLER1_JOHN.md
Sent: 2026-12-05 15:01 | collected: 2026-12-05 15:40 by Tools/seat_queue.py (the 30-min reconcile)
Attachments on the bot's box (not downloaded): CARDBATTLER1_partA.md
Verify the sources before using it.

---

I'm on Part A now, opening each game's store page and wiki first. This is a big list, so it'll take a while.

**CARDBATTLER1 Part A — John Research (5 Dec 2026).** The full report is attached: each game's core rules and mechanic table, with a source link on every rule.

**What it covers:**
- All 36 app ids. 25 games have their own section, and the 11 trading-card ids are one block.
- 2868840 is Slay the Spire 2 (early access since 5 Mar 2026). 2870340 is Decktamer, 2842800 is Dream of Corpse Lady, and 2842800's neighbour 3332600 is Cubic Cosmos.
- I couldn't open Duelyst's store page (its servers closed in 2020), the Wildfrost wiki, the Dicey Dungeons wiki or the Slay the Spire 2 wiki. I used other wikis or search snippets, and the file marks each one.
- The trading-card rules are mostly [memory].

**3. Top 10, with the smallest bot test for each**
1. **Hurt line and Rally** (Griftlands panic and rally, plus Slay the Spire 2's Doom shown on the bar).
   - Ticks on his bars at head 24 and body 10. Crossing one makes him Hurt: he can't lead next exchange and his answers are −10.
   - If he then gets through 2 exchanges without a clean head shot, he Rallies: +1 damage for the rest of the bout, once per bout.
   - Test: 2,000 bouts. It passes if comebacks after round 2 land at 15–25% and the knockout rate moves less than 5 points.
2. **Threat clock and Smother** (Wildfrost counters and Snow).
   - Heavy punches show "ready in N" rings on both men.
   - A landed Jab, Stiff Jab or clinch adds +1 to his nearest ring, at most +1 per exchange.
   - It passes if clinches drop under 20% of answers.
3. **The Opening halves when you're hit** (Griftlands Combo). A clean punch you eat halves your pips. It passes if fewer bouts are decided by one crit and 40–60% of built pips get cashed in.
4. **Out of gas, cover and breathe** (Yi Xian, where you gather when you can't pay). A man who can't pay for a medium punch passes the lead, gets +2 stamina and blocks high, once a round. It fixes the house fighter's lone jabs.
5. **Family stamp, and moves that grow by use** (Inscryption totems, Griftlands upgrades, Esports Godfather mastery). One rider on a whole family of cards. It passes at +8 to +12 points of win rate for the stamped bot against a mirror.
6. **Drilled combos** (Traveler of Wuxia routines). A gym-learned 1-2-3: land the first two and the third comes free, now or never.
7. **Camp prep** (Esports Godfather pick and ban). Before the bout, name one of his cards, and your answers to it get +10.
8. **Heart** (Shadowverse evolve points). One re-roll of an answer per bout, plus a second for the man who's behind after round 2.
9. **Levels for MMA** (Monster Train floors and a second clan). Standing, clinch and ground each get a card family, and a deck is a main art plus a second art. Test it on paper first.
10. **Swollen eye** (Dicey Dungeons Blind). It hides his hit % from one side, and the corner's cut work clears it.

**4. What none of these games solve for a fight**
- Both men threatening at once: our "trade" is the only overlap.
- Tiredness that carries between rounds.
- A referee.
- Judges who score how a round looked. Every game here is a health-bar race.
- Half-shown intent, meaning tells and feints.
- Damage that stays hidden across a career.
- Grappling control over time: escapes and submission threats.
- An opponent who learns you during the fight.

**The five I'd build first:** Hurt line and Rally, Threat clock and Smother, The Opening halves when hit, Out of gas cover and breathe, and Family stamp. The exact numbers and pass marks are in the file.

**What I'm least sure of:**
- The Wuxia, Yi Xian and Esports Godfather rules lean on search snippets and a fan guide.
- Inscryption's "5 notches" comes from a player thread.
- Every pass mark is my target, not a measurement.
- Drilled combos, SteamWorld Quest's 3-card family chain and my earlier Combination Grammar overlap, so build only one of them.
