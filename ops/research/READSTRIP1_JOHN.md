# READSTRIP1_JOHN - John answer (seat queue SQ375)

Brief: research/TASK_READSTRIP1_JOHN.md
Sent: 2026-12-05 21:39 | collected: 2026-12-05 22:10 by Tools/seat_queue.py (the 30-min reconcile)
Verify the sources before using it.

---

On it. I'm starting the research now across the intent-showing games, deduction games, pattern enemies, real boxing reads, and the known failures, and I'll paste the whole answer here when it's done.

**PART 1 of 5** (READSTRIP1, John Research)

# READSTRIP1 (S601): how games make "reading the opponent" a puzzle that stays a puzzle

John Research, 2026-12-05. Research only: no code, no repo touched.

**How to read the tags.** Every claim has a page link.
- **(excerpt)** means I only saw the search-result text of that page, not the full page.
- **[memory]** means I did not open a source for it.
- **MY VIEW** marks my opinions. Everything else is what the sources say.

**Our own numbers (from the brief):** a defender who sees everything wins 71%. One who reads past frequencies wins 50%.

**Two notes on tools.**
- The Grok CLI is not signed in on this box, so this pass used plain web search and page fetches.
- A few wikis refused fetches (Mizuumi for Yomi Hustle, the Monster Train fandom wiki, the Griftlands fandom wiki). For those I used the search excerpts and tagged them.

---

## 0. Short answer (MY VIEW, built on the sources below)

1. **Showing intent works, but nobody who ships it shows everything.**
   - Slay the Spire shows the move but hides the deck behind it.
   - Into the Breach shows everything, so it has to add buildings you must protect, or the threat becomes trivial.
   - Sekiro shows *that* a danger move is coming but not *which* one.
   - For Honor shows the direction but lets the attacker feint.
2. **What keeps a read a puzzle:**
   - the reveal is true but partial;
   - more detail costs something;
   - the enemy has a small, learnable library of moves with some variation;
   - the enemy answers once he is read.
3. **Real boxers learn the opponent's *movement tells* faster than his *punch frequencies*.** One small Swedish study found exactly that. This matches our measurement that a pure frequency reader only reaches 50%.
4. **Biggest risk in the owner's idea as written:** after the third repeat, everything is named. That pushes the defender to the 71% ceiling and leaves the house fighter no answer. Stop the free reveal at the type level ("HIGH PUNCH"), and give the fighter a reply to being read.
5. **What is new:** a per-slot strip that upgrades from "?" to type to name, driven by the opponent's repetition *inside one fight*. I found no game that does this. The nearest relatives are Sekiro (type only), Monster Hunter World research levels (across hunts, not inside one fight) and Punch-Out!! (all in the player's head, nothing on screen).

---
## 1. Games that show enemy intent

### 1a. The table

| # | Game | What is shown, and when | What stays hidden | How the player earns more | What the enemy does once read | What we can take |
|---|---|---|---|---|---|---|
| 1 | **Slay the Spire** (card roguelike) | An icon over each enemy for its next move: attack with damage number, block, buff, debuff, or "unknown" ([Ars Technica War Stories](https://www.arstechnica.com/video/watch/war-stories-slay-the-spire-war-stories), excerpt) | The move after next, and which debuff | Nothing. It is free and always shown. Players learn move patterns by experience. | Most enemies won't repeat the same move more than two or three times in a row ([NamuWiki](https://en.namu.wiki/w/Slay%20the%20Spire/%EB%AA%AC%EC%8A%A4%ED%84%B0), excerpt). They are random within rules. | Show the *kind* of move in one glyph, not a paragraph. Keep the order *between* moves only partly random. |
| 2 | **Into the Breach** (tactics) | Every enemy attack and its target, before you move. No hit chance. ([GDC postmortem slides](https://media.gdcvault.com/gdc2019/presentations/Into%20the%20Breach%20Postmortem%20Final.pdf), excerpt) | Where new enemies spawn. What each enemy picks next turn. | Nothing to earn: it is all shown | The AI "picks from a list of what does the most damage and picks randomly from the top" ([VG247](https://www.vg247.com/into-the-breach-making-of), excerpt). It does not adapt. | Full sight needs a counterweight. Their counterweight is buildings you must protect. |
| 3 | **Monster Train** (card tower defense) | Enemies arrive on floor one and attack after you end your turn. Their attack and abilities are on the unit. ([fandom wiki](https://monster-train.fandom.com/wiki/Battle), excerpt) | The next wave's exact units [memory] | Seeing them arrive one turn early | They ascend a floor after combat ([Steam guide](https://steamcommunity.com/sharedfiles/filedetails?l=tchinese&id=2132506313), excerpt). The threat moves; it does not adapt. | A visible "arrival lane" gives one turn of warning. |
| 4 | **Inscryption** (card battler) | The opponent plays cards *ahead of time* into a top row, and they move into play next turn ([owiki mirror of Wikipedia](https://owiki.org/wiki/Inscryption)) | His hand and deck | Nothing to earn: you get one turn of warning | Bosses change phase (Leshy switches masks; [fandom](https://inscryption.fandom.com/wiki/Leshy), excerpt) | A "queued slot" that commits next turn is a clean one-step telegraph. |
| 5 | **Darkest Dungeon I and II** (party RPG) | Enemy positions, health and tokens ([DD2 wiki](https://darkestdungeon.wiki.gg/wiki/Combat_Mechanics_(Darkest_Dungeon_II))) | The skill he will use. Turn order comes from a *hidden* speed roll of 0 to 6 each round (same wiki). | Experience only | DD1 AI is weighted random by situation (players reading the game files, [reddit](https://www.reddit.com/r/darkestdungeon/comments/6n4u7k/is_the_ai_attack_patter_random/), excerpt) | The counter-example. A write-up says DD1 "was known for being very punishing and somewhat unfair", with everything built on randomness ([SUPERJUMP](https://www.superjumpmagazine.com/darkest-dungeon-2-less-dungeons-more-darkness/), excerpt). |
| 6 | **Griftlands** (card RPG) | Incoming damage shown above the character ([Battle wiki](https://griftlands.fandom.com/wiki/Battle), excerpt). Icons mark debuffs ([reddit](https://www.reddit.com/r/griftlands/comments/o0sgrj/whats_the_difference_between_these_2_icons/), excerpt). | Later turns [memory] | Inspecting the enemy | Not checked | A Slay the Spire-style intent icon also works in a two-person "argument" fight. |
| 7 | **Yomi** (fighting card game) | Nothing before the reveal. Both players play a face-down card and reveal at the same time. ([Wikipedia](https://en.wikipedia.org/wiki/Yomi_(card_game))) | The opponent's card | Reading his habits, his hand size and his discards. Attack, throw, block and dodge each beat some and lose to others (same page). | He is human and conditions you; "Yomi" means reading ([Sirlin](https://web.archive.org/web/20131013103926/http:/www.sirlin.net/articles/yomi-layer-3-knowing-the-mind-of-the-opponent.html), excerpt) | A clean rock-paper-scissors core where *every* answer loses to something |
| 8 | **Your Only Move Is Hustle** (turn-based fighter) | A ghost preview of what your chosen move does, plus frame advantage numbers. You can click the opponent's moves to preview them. ([Steam guide](https://steamcommunity.com/sharedfiles/filedetails/?id=2927609986); [Mizuumi](https://mizuumi.wiki/w/YomiHustle/Basics), excerpt) | Which move he locks in | Frame advantage shows *how many frames he has*, which limits what he can do | Human | Show the *options left to him*, not his choice. That is a range, like poker. |
| 9 | **Toribash** (turn-based physics fighter) | Both bodies, frame by frame. You set joint states and the game runs a short time step. ([Wikipedia](https://en.wikipedia.org/wiki/Toribash)) | The opponent's joint settings until both commit [memory] | Watching his body | Human | Pose is the tell, so the body is the strip |
| 10 | **Frozen Synapse** (simultaneous tactics) | The full map in "light" mode. In "dark" mode, only last-seen positions. You can *simulate* the turn assuming the enemy keeps his current plan. ([Wikipedia](https://en.wikipedia.org/wiki/Frozen_Synapse)) | His orders for this turn | Planning his likely move yourself and testing your plan against it | Human, plans at the same time | A "what if he does X" preview lets the player test a read without being told the answer |

*(Table continues in the next part.)*

**PART 2 of 5** (READSTRIP1, John Research)

### 1a. The table (continued)

| # | Game | What is shown, and when | What stays hidden | How the player earns more | What the enemy does once read | What we can take |
|---|---|---|---|---|---|---|
| 11 | **Sekiro** (action) | One red kanji for any "perilous" (unblockable) attack. **The same symbol for thrust, sweep and grab.** ([Eurogamer](https://www.eurogamer.net/sekiro-combat-system-explained-posture-perilous-attacks-how-to-deflect-dodge-counter-frame-data-6009), excerpt) | Which of the three it is. You read the body: a sheathed weapon means grab, a weapon drawn back and pointed at you means thrust ([Fextralife](https://sekiroshadowsdietwice.wiki.fextralife.com/Perilous_Attacks), excerpt; [combat guide](https://docs.google.com/document/d/e/2PACX-1vRb0bbT8QUra6mfrltvQWCl88YUQ_-GLXPCUS9RtI7LsxD5GSSumlnBkg0bnOjCf6CHyL6nwr9cwQIT/pub), excerpt) | Learning each foe's wind-ups. Buying the Mikiri Counter skill, which turns a read thrust into big posture damage ([Fextralife](https://sekiroshadowsdietwice.wiki.fextralife.com/Mikiri_Counter), excerpt). | Bosses mix the three. Some lunge forward, so the timing shifts (same wiki). | **Stage-one reveal = "danger, type unknown."** That is exactly the owner's "attack / ?" step, and it is proven to work. |
| 12 | **For Honor** (melee) | The direction of each attack (left, right, top) as a red indicator. Orange means unblockable. ([glossary](https://docs.google.com/document/d/1OlZyMA3GpTEWt9N0V8oJUVqzyCkgSZ3vmbcw_asT-Js/edit), excerpt) | Whether the attacker will feint. Heavy attacks can be cancelled before they land ([wiki](https://forhonor.fandom.com/wiki/Feint), excerpt). | Reaction for slow attacks. Prediction for very fast ones, which even pros cannot react to (glossary). | He feints, or soft-feints into a guard break | Show the truth about direction and let *the fighter's own move* be the lie. Slow means readable; fast means guessing. |
| 13 | **Punch-Out!!** (NES, Wii) | Tells: in the NES game the boxer's eyes flash yellow before a punch, plus fist poses ([StrategyWiki](https://strategywiki.org/wiki/Punch-Out!!/Walkthrough)) | Nothing hidden *in principle*. Each boxer has a fixed set of patterns you memorize ([Giant Bomb](https://giantbomb.com/wiki/Games/Punch_Out), excerpt). | Memory over repeated fights | **Title Defense:** the same boxers come back faster, with new patterns, no yellow-eye tell, and they punish a lazy jab ([StrategyWiki](https://strategywiki.org/wiki/Punch-Out!!/Walkthrough); [Wikipedia](https://en.wikipedia.org/wiki/Punch-Out!!_(2009_video_game)), excerpt) | A rematch should change the patterns. A fighter you have read should *punish* your read habit. |
| 14 | **Fights in Tight Spaces** (card tactics) | Click an enemy to see the attack it makes next turn. Its range is drawn on the floor. ([GIGAZINE](https://gigazine.net/gsc_news/en/20211230-fights-in-tight-spaces/), excerpt) | Later turns | Free | Not adaptive [memory] | Range drawn on the floor shows how movement plus range turns into a solvable puzzle |
| 15 | **Tactical Breach Wizards** (tactics) | You "foresee the consequences of every action" and can rewind a move at a time to the start of the turn ([RPS review](https://www.rockpapershotgun.com/tactical-breach-wizards-review)) | Very little | Free | Enemy abilities "do most of the thinking" and priorities are "strictly ordered" ([dev talk](https://www.youtube.com/watch?v=gEFfBXQAtYE), excerpt). The game adds new enemy *kinds* that break rules, not smarter AI (RPS). | With full sight, freshness comes from new enemy kinds, not hidden data |
| 16 | **Balatro** (poker roguelike) | The Boss Blind's special rule, known ahead within each ante. A voucher lets you reroll it ([Director's Cut](https://balatrowiki.org/w/Director%27s_Cut)). | Your own draws | Paying $10 per reroll (same page) | None | A known "rule of this round" set up before play is a good *round-level* telegraph |
| 17 | **Poker** (ranges) | His actions: position, bet, check, raise | His two cards | Each action removes hand combinations from his "range". By the river it narrows to a few, but "you'll never be able to put opponents on a single combo." ([PokerStars Learn](https://www.pokerstars.com/poker/learn/strategies/how-to-think-about-hand-ranges-in-poker/)) | River bets get "polarized": very strong or a bluff (same page) | **Read a range, not a card.** Each slot narrows; it never collapses to one answer for free. |
| 18 | **En Garde** (Knizia fencing card game) | The distance on a 23-space strip, and the top discard ([rules PDF](https://edp.org/Games/EnGarde.pdf)) | His hand (cards 1 to 5, five of each) | Counting cards: an attack must be played at *exactly* the distance, and he parries with matching cards (same PDF) | Human, bluffs with distance | **Distance turns a hidden hand into a deduction.** This is the closest relative to the owner's "calculate distance" goal. |
| 19 | **Monster Hunter World** (action) | Weakness info in the field guide | Weakness until researched | Research levels rise as you track and hunt *that* monster ([Polygon](https://www.polygon.com/monster-hunter-world-guide/2018/1/25/16923314/mhw-research-points-scoutfly-level/), excerpt) | Monster AI changes with quest rank, fight phase and state such as rage or tired ([modding wiki](https://github-wiki-see.page/m/mhvuze/MonsterHunterRiseModding/wiki/Basic-Monster-AI-Editing), excerpt; this is Rise, the sister game) | Exposure-earned reveal exists, but *across* hunts. Ours would be *inside* one fight. |

**Boxing or fencing video games with a scouting or tells system.** In this pass I did **not** find a boxing video game with an on-screen scouting or tells reveal.
- A World Championship Boxing Manager 2 review describes a boxer trained "specifically for this match" who "knows" the haymaker is coming ([ClutchPoints](https://clutchpoints.com/gaming/world-championship-boxing-manager-2-review-down-for-the-10-count), excerpt). It is unclear whether this is a real system or the reviewer's colour.
- Undisputed guides cover camp and negotiation, not reveals ([In Game News](https://ingamenews.com/games/undisputed/guides/how-to-prepare-a-career-fighter-for-the-next-bout/), excerpt).
- **En Garde** is the best fencing example I found.

### 1b. What the table says (MY VIEW)

- **Three ways games keep intent from being solved:**
  - (a) Show the type but not the detail: Sekiro, Slay the Spire's unknown icon, poker ranges.
  - (b) Show everything, then add a cost you can't avoid: Into the Breach's buildings.
  - (c) Show the truth and let the enemy feint *with a real move*: For Honor.
- **Adaptation after a read is rare in single-player.** Punch-Out!! does it *between* fights (Title Defense). Monster Hunter does it with rage and tired states. Most card games don't do it at all.
- **This is where a boxing game can lead.** Real boxers adapt *inside* the fight (section 4).

---
## 2. Deduction games: what makes a partial reveal satisfying

### 2a. Facts

- **Mastermind.**
  - The secret is 4 pegs from 6 colours, which gives 1,296 codes.
  - Each guess gets pegs back: right colour in the right place, or right colour in the wrong place.
  - Knuth showed in 1977 that any code can be solved in **five guesses or fewer** ([dinogame](https://dinogame.gg/blog/mastering-mastermind/), excerpt; [IQ Metrics](https://iqmetrics.org/news/mastermind-game-strategy/), excerpt). One reproduction gives 4.476 guesses on average ([Stack Overflow](https://stackoverflow.com/questions/53826287/donald-knuth-algorithm-for-mastermind-can-we-do-better), excerpt).
- **Wordle.**
  - Five letters, six tries.
  - Each letter turns green (right place), yellow (wrong place) or gray.
  - Answers come from a curated list of about 2,300 common words ([visu.network](https://visu.network/blog/best-wordle-starting-words/), excerpt).
  - Josh Wardle built it for his partner, who loves crosswords, as a daily ritual ([Game Developer](https://www.gamedeveloper.com/marketing/josh-wardle-reflects-on-the-the-unconventional-road-to-wordle-s-success), excerpt).
- **Hanabi.**
  - You see everyone's cards but your own.
  - A clue costs one of 8 blue tokens. It must name **every** card of one colour **or** one number in a teammate's hand ([rules summary](https://vorbelutrioperbir.com/board-games/hanabi/how-to-play/), excerpt; [RulesPal](https://www.rulespal.com/hanabi/rulebook), excerpt).
- **Clue.** When you make a suggestion, the next player who can disprove it shows you **one** card in private ([official rules site](https://officialgamerules.org/game-rules/clue/), excerpt). Strong players fill a grid and learn from other people's suggestions too ([The Hidden Blade](https://thehiddenblade.com/clue-cluedo-advanced-strategy), excerpt).
- **The Search for Planet X** ([Opinionated Gamers review](https://opinionatedgamers.com/2021/05/05/dale-yu-review-of-the-search-for-planet-x/)).
  - Every action costs *time*, and **narrow questions cost more than wide ones**:
    - surveying 1–3 sectors costs 4 hours;
    - 4–6 sectors costs 3 hours;
    - 7–9 sectors costs 2 hours.
  - Researching a rule costs 1 hour, but you can't do it two turns in a row.
  - To claim Planet X you must also name its neighbours, which stops lucky guesses.
  - Wrong public theories cost a time penalty.
  - The reviewer's complaint: the better logician wins every time. The game offers a handicap (the weaker player starts with more information).
- **Return of the Obra Dinn** ([Wikipedia](https://en.wikipedia.org/wiki/Return_of_the_Obra_Dinn)).
  - The player names 60 people and their fates by narrowing possibilities.
  - "To deter guesswork", correct fates are confirmed **only in sets of three**.
  - Other detective games copied the rule to stop brute force, and by 2026 reviewers noted when a game *lacked* it.

### 2b. Pacing: clue, guess, confirm

| Game | Clue | Guess | Confirm | Steps to a solve |
|---|---|---|---|---|
| Mastermind | pegs after each guess | each row is a guess | instant, partial | ≤5 with best play (Knuth) |
| Wordle | colours after each guess | each word is a guess | instant, per letter | ≤6 by rule |
| Hanabi | one clue touches several cards | playing a card | the card works or a fuse burns | across the whole game |
| Clue | one private card per suggestion | the accusation | only at the end, and a wrong accusation knocks you out [memory] | many turns |
| Planet X | survey or target, priced in time | public theories | peer review, delayed | about an hour |
| Obra Dinn | memory scenes | any entry in the book | in batches of 3 | hours |

### 2c. What makes a partial reveal satisfying (MY VIEW, drawn from 2a)

1. **Every clue is true and cuts the options visibly.** Wordle's colours and Mastermind's pegs never lie.
2. **One clue touches several slots.** A Hanabi clue names *all* the red cards. A strip clue could name "all punches" across the four slots at once. This is the owner's step 1.
3. **Precision costs more than breadth.** This is Planet X's time table. Knowing that "slot 3 is an attack" should be cheap; knowing that "slot 3 is a Body Hook" should cost more.
4. **Confirmation is batched or delayed so guessing doesn't pay.** That is Obra Dinn's rule of three.
5. **How many steps before it feels like work:**
   - Wordle and Mastermind both settle in about 4–6 feedback steps.
   - A boxing *exchange* can't take six steps of thought.
   - *Across the fight*, 3–5 exposures to a habit is the same size as those puzzles. The owner's "third time" fits that.

**PART 3 of 5** (READSTRIP1, John Research)

## 3. Pattern enemies: length, count, repeats, phase change

### 3a. Facts

- **Fixed vs random patterns** (Josh Bycer, [Game Developer](https://www.gamedeveloper.com/design/the-evolution-of-boss-designs-in-video-games)).
  - With a fixed-pattern boss, once the player parses the pattern the fight "will serve no challenge", and replays become boring.
  - A "random pattern" boss picks from developer-made attacks in varied order, often by condition (health, distance). FromSoftware builds "multiple pools of attacks" by condition.
  - Difficulty comes from **how many attacks the player must track and how often each is used**. Cooldowns and stuns are the balance knobs.
- **Souls phase changes** (fan guide, [Soulsdle](https://soulsdle.eu/guides/fromsoftware-boss-design-patterns/)).
  - Good phase changes **escalate** the moveset you learned: Lady Maria "raises the tempo without changing the core rhythm".
  - The failure mode is a second phase that "invalidates rather than escalates", which makes phase one "a toll you pay on every attempt".
- **Punch-Out!!.**
  - Each boxer has tells and a set of tactics you memorize. Some, like King Hippo, are "a puzzle in the ring" ([Giant Bomb](https://giantbomb.com/wiki/Games/Punch_Out), excerpt).
  - In Title Defense they bring "new moves, timings, and ways to protect their weaknesses" (same page).
  - In NES Title Defense: no yellow-eye tell, and a lazy jab gets countered ([StrategyWiki](https://strategywiki.org/wiki/Punch-Out!!/Walkthrough)).
- **Monster Hunter.** What a monster does depends on quest rank, fight phase, and state such as rage, normal or tired ([modding wiki, Rise](https://github-wiki-see.page/m/mhvuze/MonsterHunterRiseModding/wiki/Basic-Monster-AI-Editing), excerpt). Same moves, different weights by state.
- **Shmups.** One shmup-dev guide says the first DoDonPachi boss uses each attack for no more than five to ten seconds before switching ([r/shmupdev](https://www.reddit.com/r/shmupdev/comments/1atis4i/giest118s_guide_to_making_good_bullet_hell_bosses/), excerpt). Players separate "pattern recall" from "rehearsed performance" ([r/shmups](https://www.reddit.com/r/shmups/comments/1pxqps/pattern_recall_vs_rehearsed_performance), excerpt).
- **Rhythm (Crypt of the NecroDancer).** Monsters move on the beat. Some move every beat, some every two beats (a white skeleton moves "cardinally, 2 beat"). Learning each monster's pattern lets you clear rooms without a scratch ([wiki](https://necrodancer.miraheze.org/wiki/Skeleton), excerpt; [guide](https://steamsolo.com/guide/manual-of-synchronized-dancing-crypt-of-the-necrodancer/), excerpt).
- **Slay the Spire.**
  - Moves are random within limits, with no long repeats ([NamuWiki](https://en.namu.wiki/w/Slay%20the%20Spire/%EB%AA%AC%EC%8A%A4%ED%84%B0), excerpt).
  - When they tried hiding the attack numbers, good players' results didn't change, because "they'd already pretty much memorised every number" ([Rock Paper Shotgun](https://www.rockpapershotgun.com/why-revealing-all-is-the-secret-of-slay-the-spires-success), excerpt).

### 3b. Too few vs too many

- **Too few means boring.**
  - Fixed patterns stop being a challenge once parsed (Bycer).
  - Destructoid on Into the Breach: "not many different enemy types", maps "blend together", runs feel "same-y" ([review](https://www.destructoid.com/reviews/review-into-the-breach/)).
- **Too many or too random means unfair.**
  - Slay the Spire's early enemies "were very random and we had no idea what they were going to do… it was all a guessing game" (Casey Yano, [RPS](https://www.rockpapershotgun.com/why-revealing-all-is-the-secret-of-slay-the-spires-success), excerpt).
  - Players said it "feels like really random" and wasted block cards (Giovannetti, [podcast transcript](https://podscripts.co/podcasts/think-like-a-game-designer/anthony-giovannetti-crafting-slay-the-spire-nurturing-team-dynamics-balancing-life-and-launches-and-embracing-the-magic-of-mods-59), excerpt).
  - A boss guide warns that without a readable tell for each attack, "the boss may feel random and unfair" ([Game Design Skills](https://gamedesignskills.com/game-design/game-boss-design/), excerpt).

**Hard numbers on pattern length or count across games: not found.** I found no source that counts "patterns per boss" across games. The figures above are the ones I could source. MY VIEW on sizes for us:
- **Library:** 3–5 named combos per house fighter, each with 1–2 variants.
- **Length:** combos of 2–4 slots.
- **Repeats:** each combo seen about 3–5 times in a fight.
- **Phase change:** one per round, and it escalates rather than replaces.

---
## 4. Real boxing: what fighters and corners actually read

### 4a. Science (strongest evidence)

- **Meta-analysis.** A review of 27 studies on anticipation in combat sports ([Frontiers in Psychology 2022](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2022.961960/full)) found:
  - experts are clearly more accurate (effect size 1.51) and faster (−0.91) than non-experts;
  - experts focus on **fewer points** of the opponent;
  - the expert edge is larger when the stimulus is closer to a real fight.
- **Swedish thesis.** A small study of 19 Swedish A-class boxers ([Halmstad University thesis 2022](https://www.diva-portal.org/smash/get/diva2:1654155/FULLTEXT02)):
  - the boxers watched video of one opponent with set punch preferences, then had to predict cut-off clips;
  - they learned the opponent's **movement (kinematic) cues**, *not* his punch preferences.
  - It is a student thesis with a small sample. Treat it as a hint, not proof.
  - It matches our measurement: reading frequencies alone gives 50%.
- **Blog summary.** A training blog describes a 2015 *Journal of Sports Sciences* study: expert boxers reacted to attack photos as counter-punchers and beginners as defenders ([Heavy Bag Pro](https://heavybag.pro/how-pros-read-their-opponents-the-tells-they-look-for/)). I did not open the paper itself.

### 4b. What a fighter reads (training sources)

From [Heavy Bag Pro](https://heavybag.pro/how-pros-read-their-opponents-the-tells-they-look-for/), a 2026 training blog, so medium weight:
- **Feet first.** The weight shifts and the lead heel gets light before a step-in jab.
- **Then shoulders.** A dip or turn loads a hook or an overhand.
- **Then the rear hand,** which many fighters drop when they jab or when they tire.
- **A tell is one frame; a habit is the same frame repeating.** For example: jab then right hand; right hand then step left; hook only after the opponent covers. Practical advice: **count what follows the jab**.
- **A feint shows the start of a movement and stops.** A real attack keeps going.
- **Use a read for a round, then check it,** because "people change when they notice you noticing".

**Corners** give "one or two specific instructions" in the one-minute rest ([Sportmentary](https://sportmentary.com/boxing/boxing-basics/communicating-boxing-match/), excerpt).

### 4c. Named fighters, as usually described

- **Floyd Mayweather.**
  - He "feels out" early rounds. Once he sees the opponent's best punches, he adjusts and defends them for the rest of the fight.
  - Against Guerrero (2013), two of three judges gave Guerrero round 1, then Mayweather controlled most of the rest ([Bleacher Report](https://bleacherreport.com/articles/1768722-floyd-mayweather-must-avoid-slow-start-against-canelo-alvarez)).
  - So the read took about **one to two rounds** in that fight.
- **Oleksandr Usyk.**
  - Before Joshua: "I've watched all of Joshua's fights… each and every single one". He even studied Joshua in the amateurs.
  - After: "The fight went exactly as I expected it to go." ([BoxingScene](https://www.boxingscene.com/articles/usyk-stamps-his-greatness-with-impressive-win-over-joshua))
  - The read was mostly done **before** the fight, in camp.
- **Vasyl Lomachenko.** Jack Slack describes him stepping to the outside angle again and again, "exhausting, not only on their body but on their wits". Opponents slow down turning to face him ([The Fight Primer](https://www.fightprimer.com/lopez-vs-loma-outside-angle-biatch)).
- **The counter-read.** Teofimo Lopez beat Lomachenko by taking away that outside angle: a body jab, a check hook, stepping straight back, a pivot uppercut. Slack credits his team's "intense study" and calls the opponent-specific preparation a huge compliment (same page).
  - **Lesson:** the read fighter can be *out-read in camp*.
- **"Downloading."** I found the word only in a video title, "How Lomachenko downloads nervous systems" ([YouTube](https://www.youtube.com/watch?v=PiAPcrH_ajk), excerpt). I found no solid source that defines it. As commonly used, it means learning a man's timing and habits in the early rounds [memory].
- **How fighters hide patterns.**
  - Broken rhythm: set a beat, let him settle into it, then change it ([Boxrope](https://boxrope.com/blogs/boxing/rhythm-in-boxing-how-to-control-the-pace-and-outsmart-your-opponent), excerpt; [H&G Boxing](https://www.honourandglory.co.uk/coaching/rhythm-broken-rhythm), excerpt).
  - Feints.
  - Using your *own* known tell as bait: "show the dip, skip the hook" (Heavy Bag Pro).
  - Pernell Whitaker is cited as the fighter who made opponents' habits unprofitable (same blog).
- **Bernard Hopkins vs De La Hoya (2004).** Hopkins watched quiet early rounds, then landed the round-9 body shot that ended the fight. The blog openly says it can't know what Hopkins saw (Heavy Bag Pro).

### 4d. What this means for the strip (MY VIEW)

1. **Real reads come from two sources:**
   - camp study before the fight (Usyk, Lopez's team);
   - tells plus habits in rounds 1–2 (Mayweather).
   - The owner's gym game already has a camp. **Scouting tape can seed the strip before round 1.**
2. **Movement shows first in real boxing (the feet).** That backs the owner's own example, where the step-in shows before the punches.
3. **A real read is "after X he usually does Y", not "the next four cards are exactly A-B-C-D".** Reveal *per slot, from habits*, not from whole-sequence matches.
4. **Readers get punished.** A fighter who is being read changes rhythm, feints, or baits. The house fighter must do this too.

**PART 4 of 5** (READSTRIP1, John Research)

## 5. Known failures

| Failure | Game | What the designer or reviewer said (paraphrased unless quoted) | Source |
|---|---|---|---|
| **Full sight makes the threat trivial** | Into the Breach | With telegraphs, the zone you are threatened in "shrinks to something incredibly small". Dodging becomes trivial, so they made the player defend buildings instead. | [GDC postmortem video](https://www.youtube.com/watch?v=s_I07Iq_2XM) (excerpt) |
| **Full sight becomes a puzzle, then samey** | Into the Breach | "Each turn is essentially a puzzle to be solved." Few enemy types, so missions "blend together" and runs feel "same-y". | [Destructoid](https://www.destructoid.com/reviews/review-into-the-breach/) |
| **Hiding is pointless once players memorize** | Slay the Spire | Hiding attack numbers didn't change good players' results, because they had memorized them. "If you get good enough then hiding that stuff doesn't matter anyway." | [RPS](https://www.rockpapershotgun.com/why-revealing-all-is-the-secret-of-slay-the-spires-success) (excerpt) |
| **Reveal behind a click gets ignored** | Slay the Spire (prototype) | First they had a "Next Turn" text bar, then a click-on-enemy detail panel. Too much text, too complex, and viewers of streams couldn't follow. Intents became icons plus numbers so players focus on "what they really need to think about". | [Nintendo interview (JP)](https://www.nintendo.com/jp/topics/article/1f6d2f1e-b7ea-11e9-b641-063b7ac45a6d) (excerpt); [GDC Q&A notes](https://podwise.ai/episodes/1459444) (excerpt) |
| **Too much on screen gets unreadable** | Into the Breach | Diamond-shaped attack ranges were dropped because, with many enemies shown at once, "you wouldn't be able to tell who's attacking what". | [RPS UI article](https://www.rockpapershotgun.com/into-the-breach-interface-design) (excerpt) |
| **No reveal means guessing** | Slay the Spire (prototype) | "The difference between playing a defensive card… versus playing an attack was all a guessing game" (Yano). | [RPS](https://www.rockpapershotgun.com/why-revealing-all-is-the-secret-of-slay-the-spires-success) (excerpt) |
| **Enemy driven by hidden randomness feels unfair** | Darkest Dungeon (1) | Known as punishing and "somewhat unfair", with everything built on randomness, including what the enemy would do | [SUPERJUMP](https://www.superjumpmagazine.com/darkest-dungeon-2-less-dungeons-more-darkness/) (excerpt) |
| **When defence can read everything, nobody attacks** | For Honor | Ubisoft said players got so good at defending and countering that "offense feels weak compared to defense". Players called it the turtle meta, and patches followed. | [Steam news](https://store.steampowered.com/news/app/304390/view/2921103526306326417) (excerpt); [PCGamesN](https://www.pcgamesn.com/for-honor/for-honor-offensive-patch) (excerpt) |
| **Fixed pattern, once parsed, means no challenge** | Many bosses | A fixed-pattern fight "will serve no challenge" once figured out, and gets boring on replays | [Bycer, Game Developer](https://www.gamedeveloper.com/design/the-evolution-of-boss-designs-in-video-games) |
| **Phase change that resets learning** | Souls bosses (fan view) | A second phase that "invalidates rather than escalates" turns phase one into a toll | [Soulsdle](https://soulsdle.eu/guides/fromsoftware-boss-design-patterns/) |
| **Brute-force guessing beats deduction** | Detective games before and after Obra Dinn | Batch confirmation became common to stop brute force, and reviewers notice when a game lacks it | [Wikipedia](https://en.wikipedia.org/wiki/Return_of_the_Obra_Dinn) |
| **The better logician always wins** | Planet X | The stronger deducer stays "one step ahead" every game. The fix is to hand the weaker player more starting information. | [Opinionated Gamers](https://opinionatedgamers.com/2021/05/05/dale-yu-review-of-the-search-for-planet-x/) |

**MY VIEW on what the failures share:**
- **Too much information:** the turn becomes sums, and the defender walls up (Into the Breach, For Honor).
- **Information that is too hard to reach:** players ignore it (Slay the Spire's click panel).
- **No repetition:** guessing (Slay the Spire's prototype, Darkest Dungeon).
- **No variation:** solved and boring (fixed bosses).
- **Our numbers sit right on this axis.** 50% is the guessing end and 71% is the solved end. The strip should land a **good reader in between**. My guess is around 60–65% for a sharp reader. That is a target to test, not a measured fact.

---
## 6. Five rules for the designer building the strip

**Rule 1. The strip never lies. The lies are the fighter's moves.**
- Whatever the strip shows must be true. A Feint is a *card the fighter plays*, with a cost and a tell. The screen itself never shows false information.
- **Source:**
  - Into the Breach built its whole design on telegraphs that are "always going to be accurate" ([GDC talk](https://www.youtube.com/watch?v=s_I07Iq_2XM), excerpt).
  - For Honor's feint is a move the attacker pays for, not a lying indicator ([glossary](https://docs.google.com/document/d/1OlZyMA3GpTEWt9N0V8oJUVqzyCkgSZ3vmbcw_asT-Js/edit), excerpt).
  - Real feints "show the start of a movement and then stop" ([Heavy Bag Pro](https://heavybag.pro/how-pros-read-their-opponents-the-tells-they-look-for/)).
- **For us:** once a slot is revealed as "attack", it stays an attack. A Feint can sit in a slot, but it shows as what it pretends to be only up to the type level, and a high-read player gets a small chance to see through it.

**Rule 2. Reveal in levels, and slow moves reveal deeper than fast ones.**
- Use three levels: **type** (move, attack, guard), then **lane** (high or low, head or body), then **name** (Jab, Cross, Overhand).
- Fast punches (Jab) top out at type or lane. Slow, long punches (Overhand, Body Hook) can reach name.
- **Source:**
  - Sekiro uses one danger symbol for three attack kinds and leaves the rest to body reading ([Eurogamer](https://www.eurogamer.net/sekiro-combat-system-explained-posture-perilous-attacks-how-to-deflect-dodge-counter-frame-data-6009), excerpt).
  - In For Honor, attacks too fast to react to force *prediction*, not reaction (glossary above).
  - This is the owner's own "read bonus against long attacks", and it is well supported.

**Rule 3. Reveal per slot from habits, not from exact whole-sequence repeats.**
- Track "after X, he does Y" and "at range R, he leads with Z".
- Each house fighter has a small library: 3–5 named combos, each with 1–2 variants, and one escalating change per round.
- **Source:**
  - Boxers learn habits by counting what follows the jab (Heavy Bag Pro).
  - Skilled boxers learned an opponent's movement cues faster than his punch preferences ([Halmstad thesis](https://www.diva-portal.org/smash/get/diva2:1654155/FULLTEXT02)).
  - Fixed patterns die once parsed, so use pools by condition ([Bycer](https://www.gamedeveloper.com/design/the-evolution-of-boss-designs-in-video-games)).
  - Phases should escalate, not reset ([Soulsdle](https://soulsdle.eu/guides/fromsoftware-boss-design-patterns/)).

**Rule 4. Detail costs; breadth is cheap. Never hide reads behind extra clicks.**
- Type-level reveals come free from tells and habits.
- Name-level reveals cost something: a "Watch" answer that gives up a counter, a little stamina, or a Ring IQ attribute.
- Whatever has been earned is always on the strip, in one glance.
- **Source:**
  - Planet X prices narrow surveys higher than wide ones ([review](https://opinionatedgamers.com/2021/05/05/dale-yu-review-of-the-search-for-planet-x/)).
  - Hanabi clues cost tokens ([rules summary](https://vorbelutrioperbir.com/board-games/hanabi/how-to-play/), excerpt).
  - Slay the Spire dropped its click-to-read panel for glanceable icons ([Nintendo interview](https://www.nintendo.com/jp/topics/article/1f6d2f1e-b7ea-11e9-b641-063b7ac45a6d), excerpt).

**Rule 5. Once he is read, he answers, so full sight is never the steady state.**
- When the player has read a combo, the house fighter does one of three things in the next round:
  - switches to its variant;
  - feints the revealed slot;
  - punishes the player's habit, the way Punch-Out!! punishes a lazy jab.
- **Source:**
  - Punch-Out!! Title Defense brings new patterns and counters the jab ([StrategyWiki](https://strategywiki.org/wiki/Punch-Out!!/Walkthrough)).
  - Real fighters change "when they notice you noticing" (Heavy Bag Pro).
  - Lopez's camp study out-read Lomachenko ([Fight Primer](https://www.fightprimer.com/lopez-vs-loma-outside-angle-biatch)).
  - Defence that reads everything kills offence ([For Honor turtle meta](https://www.pcgamesn.com/for-honor/for-honor-offensive-patch), excerpt).
- **Target (MY VIEW):** a sharp reader lands between our 50% and 71%, not at 71%.

**PART 5 of 5** (READSTRIP1, John Research)

## 7. The 3 biggest risks of the owner's idea *as written*, with one change each

**Risk 1. Exact-sequence matching rarely fires, or makes the house fighter a robot.**
- **The problem.** As written, the strip upgrades only when the *same four-card sequence* comes back (1st time "? ? ? ?", 2nd time types, 3rd time names). There are many cards, three ranges and stamina limits, so a free-choosing AI will seldom repeat a four-card sequence exactly.
  - The strip then sits on "? ? ? ?" most of the fight, and players learn to ignore it. That is Slay the Spire's lesson about reveals players don't use ([Nintendo interview](https://www.nintendo.com/jp/topics/article/1f6d2f1e-b7ea-11e9-b641-063b7ac45a6d), excerpt).
  - If the AI is scripted to repeat so the strip *can* fire, it becomes the fixed-pattern boss that "will serve no challenge" once parsed ([Bycer](https://www.gamedeveloper.com/design/the-evolution-of-boss-designs-in-video-games)).
- **Pacing.** A fight is about 30 exchanges. If the leads roughly alternate, the house fighter leads about 15 of them; the brief doesn't say, so that is my assumption. A third exact repeat may only arrive in round 3.
- **Change: count evidence per slot, not per sequence.**
  - Each slot upgrades when its *feature* has been seen enough: "after Step In he throws a body punch, seen 2 of 2", or "at Close he opens with a hook".
  - Give each fighter a 3–5 combo library (Rule 3), so true repeats happen often enough to feel learnable.

**Risk 2. "Third time, everything named" solves the exchange and gives the house fighter no answer.**
- **The problem.** Once all four slots are named, the defender plays at our 71% ceiling. The fight becomes sums, as with Into the Breach's shrunken threat ([GDC talk](https://www.youtube.com/watch?v=s_I07Iq_2XM), excerpt). A defence that sees everything also breeds the turtle problem ([For Honor](https://www.pcgamesn.com/for-honor/for-honor-offensive-patch), excerpt).
  - The brief lists no reply for the house fighter once he is read.
- **Change: cap free reveals at type and lane, and give the house fighter a reply.**
  - Exact names come only for slow, long punches (the owner's own read bonus) or by paying (Rule 4).
  - A fully read combo triggers the fighter's adaptation next round: switch to its variant, feint, or counter the reader's habit (Rule 5). This is how Punch-Out!! Title Defense and real fighters behave ([StrategyWiki](https://strategywiki.org/wiki/Punch-Out!!/Walkthrough); [Heavy Bag Pro](https://heavybag.pro/how-pros-read-their-opponents-the-tells-they-look-for/)).

**Risk 3. Showing movement first, plus range-locked cards, can leak the punches.**
- **The problem.** In the owner's example, movement slots are named before punches ("step in - ? - ? - ?"). That fits real boxing, where the feet tell first (Heavy Bag Pro).
  - But our cards "only work at some ranges". If the player knows the range after slot 1, and only one or two punches work at Close, then "?" at slot 2 is really just a choice of two.
  - That is En Garde's logic: the distance alone tells you which cards can attack ([rules](https://edp.org/Games/EnGarde.pdf)). The owner *wants* distance maths, but it may reveal more than the strip admits, and the reveal steps stop mattering.
- **Change: keep at least three real choices, covering both lanes, at every range.**
  - Check that every range (Long, Mid, Close) offers at least three playable punches that span high and low, plus a Guard and a Feint.
  - Then knowing the range narrows the guess to a *range of options*, like poker after the flop ([PokerStars Learn](https://www.pokerstars.com/poker/learn/strategies/how-to-think-about-hand-ranges-in-poker/)), but doesn't name the punch.
  - If some range can't offer that, show movement as "moves" without saying in or out until the slot plays.

**Smaller notes on the owner's other wishes (MY VIEW):**
- **Attack timing and the counter window:** fold these into the lane level. A slow punch shows its lane earlier, which opens a counter window. Sekiro's Mikiri Counter is the model: a read of the *right type* pays big ([Fextralife](https://sekiroshadowsdietwice.wiki.fextralife.com/Mikiri_Counter), excerpt).
- **Results linked to fighter attributes:** let a Ring IQ or Eye stat set how many sightings a slot needs before it upgrades (for example 3, 2 or 1). That echoes Monster Hunter's research levels ([Polygon](https://www.polygon.com/monster-hunter-world-guide/2018/1/25/16923314/mhw-research-points-scoutfly-level/), excerpt).
- **Feints:** they must cost the feinter stamina and have their own small tell (Rule 1).

---

## 8. What in his idea I have NOT seen in another game

From this pass's searches only, so "not found" is not proof that it doesn't exist.

1. **A reveal that upgrades slot by slot, driven by the opponent's own repetition *inside one fight*, shown on screen.**
   - Punch-Out!! keeps it all in the player's head.
   - Sekiro stops at type.
   - Slay the Spire shows the next move for free with no earning.
   - Monster Hunter World earns information *across* hunts, and about weaknesses, not intent.
   - **I found nothing that does the owner's version.**
2. **A multi-slot enemy sequence where reading the movement slots lets you do range maths for the punch slots.** En Garde has distance maths, but on a hidden hand, not a laid-out sequence. Fights in Tight Spaces shows range on the floor, but for one move at a time.
3. **A defender's read speed tied to a fighter attribute**, so the gym trains how fast the boxer reads. This is a natural fit for a gym-management game, and I found no fighting game that does it.
4. **A read bonus that depends on punch length in a turn-based card game.** Action games get this from animation length (For Honor, Sekiro). As a written card rule, I did not find it.

**What is NOT new (good, because it is proven):**
- showing the type before the detail (Sekiro, poker ranges);
- true-only telegraphs (Into the Breach);
- the enemy changing after being read (Punch-Out!!, Monster Hunter's states).

---
## 9. What I'm least sure about

- **Griftlands, Monster Train, Toribash's hidden-commit detail, and Balatro's exact reveal timing:** search excerpts only, or [memory] where tagged. The wikis refused fetches.
- **The "downloading" term:** no solid source defines it.
- **The Heavy Bag Pro blog (2026):** a training blog, not research. I used it for tells and habits because it matches the peer-reviewed meta-analysis in spirit.
- **The Halmstad result:** a student thesis with 19 boxers.
- **No cross-game counts** of pattern length or patterns per boss exist in what I found. My sizes in 3b are opinion.
- **The 60–65% target for a sharp reader:** my estimate between our measured 50% and 71%, to be tested in bots.
- **No boxing video game with a tells or scouting UI** turned up in this pass.

## 10. Pages fully opened in this pass (everything else is tagged excerpt)

- [Toribash, Wikipedia](https://en.wikipedia.org/wiki/Toribash)
- [Frozen Synapse, Wikipedia](https://en.wikipedia.org/wiki/Frozen_Synapse)
- [Yomi card game, Wikipedia](https://en.wikipedia.org/wiki/Yomi_(card_game))
- [Return of the Obra Dinn, Wikipedia](https://en.wikipedia.org/wiki/Return_of_the_Obra_Dinn)
- [Inscryption, owiki mirror](https://owiki.org/wiki/Inscryption)
- [Yomi Hustle Steam guide](https://steamcommunity.com/sharedfiles/filedetails/?id=2927609986)
- [Darkest Dungeon II combat wiki](https://darkestdungeon.wiki.gg/wiki/Combat_Mechanics_(Darkest_Dungeon_II))
- [Destructoid, Into the Breach review](https://www.destructoid.com/reviews/review-into-the-breach/)
- [RPS, Tactical Breach Wizards review](https://www.rockpapershotgun.com/tactical-breach-wizards-review)
- [Bycer, Game Developer](https://www.gamedeveloper.com/design/the-evolution-of-boss-designs-in-video-games)
- [Soulsdle boss patterns](https://soulsdle.eu/guides/fromsoftware-boss-design-patterns/)
- [En Garde rules](https://edp.org/Games/EnGarde.pdf)
- [PokerStars Learn on ranges](https://www.pokerstars.com/poker/learn/strategies/how-to-think-about-hand-ranges-in-poker/)
- [Opinionated Gamers, Planet X](https://opinionatedgamers.com/2021/05/05/dale-yu-review-of-the-search-for-planet-x/)
- [BoxingScene, Usyk vs Joshua](https://www.boxingscene.com/articles/usyk-stamps-his-greatness-with-impressive-win-over-joshua)
- [Bleacher Report, Mayweather](https://bleacherreport.com/articles/1768722-floyd-mayweather-must-avoid-slow-start-against-canelo-alvarez)
- [Fight Primer, Lopez vs Lomachenko](https://www.fightprimer.com/lopez-vs-loma-outside-angle-biatch)
- [Heavy Bag Pro](https://heavybag.pro/how-pros-read-their-opponents-the-tells-they-look-for/)
- [Frontiers meta-analysis](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2022.961960/full)
- [Halmstad thesis](https://www.diva-portal.org/smash/get/diva2:1654155/FULLTEXT02)

*End of READSTRIP1.*
