# GENRE1 - Claude's first pass (S586), while John and Dola do the sourced study

Owner, S586: "do you need to study the tabletops and the deckbuilding,simulation,strategy,turn-based genres to invent fun
and deep mechanics and game structure for our game ?" - Yes, targeted. Brief: `TASK_GENRE1.md` (SQ354 John, SQ355 Dola).
This page is a first pass: four web searches on 2026-11-30 plus what I know of these games. CHECKED = read on a source
today; MEMORY = my own knowledge, not checked today - the seats' answers replace those lines.

## What we already hold (do not redo)
Digital card games read from installed files (CARDREF1: Mixed Martial Cards, MMA Arena, Clutchtime, Kungfu Card, Ironbound,
Breachway, Monster Train), three tabletop rulebooks (RULEBOOKS_S583, CORE_SCOPE_S584), management sims (FIGHTBIZ1,
MMAEMPIRE1 and the old project's studies), camera views (PCVIEW1).
THE GAP: the tabletop DUEL family built on our exact problem - two hidden picks, range and speed - had no study at all
(Sakura Arms: 0 files; BattleCON, Yomi, HUSTLE: named in passing only). And nothing on what a run of fights needs between
them, for Puncher's Chance as its own game.

## Why our 1-beat fight can feel like a coin (found while reading BattleCON)
With 1 beat at a time an exchange IS one beat (`BEATS[1]`: slots 1, exch 24) and every card is back in the hand after
every exchange. So "each punch once an exchange" no longer limits anything: on every beat the man has his whole list, cut
only by stamina, momentum and reach. Nothing he DID last beat narrows what he can do now. The rules reward thinking (a
two-step thinker beats a one-step one 97%), but the player has no visible fact to read from except three bars.

## What the duel games do about it
| game | the mechanism that turns a pick into a read | status |
|---|---|---|
| BattleCON | An attack is a PAIR of cards (a style + a base: power, priority and range are summed). After the beat the pair goes to a discard pile and comes back two beats later - face up, so each man SEES which of the other's options are out. Faster priority strikes first; a hit can stun the slower attack. | CHECKED (web rulebook v4, RulesPal summary) |
| Exceed | A landed attack card becomes GAUGE, spent on the big attacks and on the character's stronger mode. A man with no answer in hand may "wild swing" the top card of his deck. | CHECKED (RulesPal rulebook) |
| Sakura Arms | The DISTANCE between the two is a pile of tokens both players move; every attack card names the distances it works at. The man hit chooses where the damage goes (his shield or his life). | range on cards CHECKED; the token track and the choice MEMORY |
| Yomi | Attack / throw / block / dodge with UNEQUAL payoffs and a deck both players know: the safe option pays little, the risky one much, so you can reason about what he WANTS, and count what he has used. | MEMORY |
| Your Only Move Is HUSTLE | Both pick at once with every number shown and a preview of what your move will do; after each exchange one man has the advantage and the other fewer options. Steam: 96% positive of 21,622 reviews in the store snapshot (other pages show 30,000+). | review share CHECKED (Steam, GamesRadar); the rest MEMORY |

## The four ideas for OUR fight, each as a line of the table or card text (our method rule)
1. THE CARD YOU JUST PLAYED RESTS ONE BEAT, FACE UP (BattleCON). His options visibly shrink by what he just did: a man
   who threw the cross cannot throw it now; a man who slipped cannot slip now. It is the smallest change, it shows in the
   row "HE CAN THROW" the page already has, and it attacks the open bar of ONEBEAT1 (the slip-and-counter line wins
   14-19%: it slips every beat). MEASURING NOW: `TUNE.rest` (OFF), bits 1 medium and heavy punches, 2 jabs, 4 Slip and
   Roll, 8 Feint. Note: S584 CUT "the resting pile for heavy punches" - that one was hidden bookkeeping for two cards;
   this one is one rule for every card and it lies on the table.
2. THE MAN HIT CHOOSES WHERE IT GOES (Sakura Arms): after the reveal, a punch that lands may be taken on the guard bar
   or on the head bar. A decision AFTER the bad read: less "I guessed wrong, nothing to do".
3. A BLOCK THAT PAYS (Yomi's safe option): a clean block gives the blocker something small and visible (already idea 3
   of COREIDEAS1, with Kalli and Dola).
4. THE EDGE AFTER THE EXCHANGE (HUSTLE, BattleCON's stun): the man who landed is "on top" for the next beat - shown, with
   one stated effect. We have momentum as a purse; none of it says who is on top NOW.

## The resting card - one-rep trial (S586, seed 410, default bot, 1 beat at a time, 180 bouts a run; one seed reads +-11)
`ops/research/s586_rest/trial_d_s410_rest_<bits>.txt`. Base on this seed: Silk 55 / Iron 43 / Ghost 53.
| what rests one beat | Silk / Iron / Ghost | punches slipped | blocked | ending early | draws | empty beats | counters-only line |
|---|---|---|---|---|---|---|---|
| nothing (today) | 55 / 43 / 53 | 49% | 17% | 36% | 12% | 7% | 19% |
| cross, hooks, heavy punches (1) | 55 / 25 / 70 | 51% | 17% | 16% | 11% | 3% | 21% |
| every punch (3) | 54 / 24 / 72 | 51% | 17% | 11% | 9% | 3% | 25% |
| Slip and Roll (4) | 73 / 30 / 48 | 28% | 32% | 57% | 7% | 4% | 13% |
| jabs + Slip and Roll (6) | 70 / 27 / 53 | 28% | 32% | 55% | 6% | 4% | 14% |
| cross, hooks, heavy + Slip and Roll (5) | 63 / 29 / 58 | 31% | 28% | 28% | 4% | 2% | 24% |
| everything (7) | 58 / 33 / 59 | 31% | 29% | 19% | 5% | 2% | 13% |
READING. (1) What the trial shows about TODAY: at 1 beat the fight is slip then cross - half of all punches thrown are
slipped, Slip is played 34 times a bout and the Cross 31, the pressure fighter's own cards almost never (Overhand 1.1,
Uppercut 0.0, Left Body Hook 1.2). That is the guess the owner feels: straight punch or slip, every beat. (2) Resting
Slip and Roll does what the idea promises - slipped punches 49% -> 28%, the guard is used (blocked 17% -> 32%), draws
and empty beats halve - but (3) EVERY variant sinks the pressure fighter (24-33%): rest his punches and he has nothing
to throw; rest the slips and the long-armed cross rules (Silk 73%). VERDICT: not as a bare switch, and no 4-seed round
spent on it - six variants agree. It goes back in the probe TOGETHER with the pressure fighter's fix (IRONFIN1), as the
cut list had to be measured with what replaced it. `TUNE.rest` stays in the rules, OFF.

## Structure (Part B) - nothing read yet
Left to the seats: run length, the decision between fights, what carries over. My only claim today: this is the bigger
hole - the fight has had 30 sessions, the game around it has a sketch.

## Feedback loops of the resting card (before the probe)
- Fewer options for him -> my read lands more -> he is hurt -> knockdown: capped by the knockdown rule (a hurt man only,
  three to win) and by the rest lasting ONE beat.
- A man with everything resting has nothing to throw -> empty beats rise (bar: under 10%): watched in the table.
- Rest feeds alternation (punch, cover, punch): could flatten the styles to one rhythm - read the pairings, not the mean.
- One-rep trial first: seed 410, default bot, 30 bouts a pairing, fixed lines on; then 4 seeds on both bots.

Sources: [BattleCON web rulebook v4](https://cdn.shopify.com/s/files/1/0277/6724/2855/files/BattleCON-Web-Rulebook-v4.pdf),
[BattleCON rules summary](https://rulespal.com/battlecon-fighting-system/rulebook),
[Exceed rulebook](https://rulespal.com/exceed-fighting-system/rulebook),
[Sakura Arms rulebook](https://rulespal.com/sakura-arms/rulebook),
[HUSTLE on Steam](https://store.steampowered.com/app/2212330/Your_Only_Move_Is_HUSTLE),
[GamesRadar on HUSTLE](https://gamesradar.com/this-dollar5-turn-based-fighting-game-is-already-one-of-the-biggest-steam-hits-of-the-year).
