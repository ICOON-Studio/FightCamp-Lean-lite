# RUNDESIGN1_JOHN_JOHN - John answer (seat queue SQ382)

Brief: research/TASK_RUNDESIGN1_JOHN.md
Sent: 2026-12-06 16:10 | collected: 2026-12-06 16:40 by Tools/seat_queue.py (the 30-min reconcile)
Verify the sources before using it.

---

On it. I'm starting the RUNDESIGN1 research across New Star, the roguelike deckbuilders, async build PvP and the fight management games, with sources for each.

RUNDESIGN1 is done. My top pick is to make training a card draft. After each bout or camp stop you take 1 of 3 cards or skip, and which coach you visit decides which 3 you see. All the numbers below come from pages I opened on 6 Dec 2026. The full note with every link is in `/workspace/research/RUNDESIGN1.md`.

**1. New Star Manager and New Star Soccer**
- **How it works:** in New Star Manager, players only improve when you play a Skill card on them; matches don't raise stats. The developer chose this so you wouldn't [always stick to the same squad](https://steamcommunity.com/app/883130/discussions/0/1742227898974938965).
  - Each player has 5 skills on a 1–20 scale, each with its own ceiling.
  - Buildings and coaches produce the cards on a cooldown, in Bronze, Silver, Gold and Black.
  - Players report that a card one tier above the player gives +2 and can push past the ceiling. That's from players, not the developer.
- **What people say:** Steam is 87% positive. The complaints are ["cards system very constricting"](https://steamcommunity.com/app/883130/negativereviews?browsefilter=toprated&l=english&p=1) and "no training options, you just have to be lucky". On mobile, [Eurogamer](https://www.eurogamer.net/new-star-manager-review-switch-reinvigorates-the-original-at-a-price) felt pushed toward the paid card store.
- **New Star Soccer:** each skill is trained with its own [mini-game scored 1–3 stars](https://new-star-soccer.fandom.com/wiki/Skills), and it costs energy. Skills stall around halfway because the mini-games get too hard.
- **Boxing version:** gym coaches (Pads, Strength, Defence, Sparring) deal training cards on a cooldown. Each stat has a visible ceiling, and coach tiers carry over between runs.
- **Risk:** a random-only card supply plus a shop reads as luck and pay-to-win.

**2. Roguelike deckbuilders**
- **Slay the Spire** (97% positive of 77.7k reviews):
  - **Map:** each act has 17 floors, with fixed chest, rest and boss floors. Other rooms are normal fights 53%, elites 8%, rest 12%, shops 5% and unknown 22% ([map rules](https://slaythespire.wiki.gg/wiki/Map_Generation)).
  - **Card picks:** after every fight you take 1 of 3 cards or skip. Rare-card odds are 3%, 10% or 100% (normal, elite, boss), with a pity counter ([card rewards](https://slay-the-spire.fandom.com/wiki/Card_Rewards)).
  - **Removal:** 75 gold, then 25 more each time ([merchant](https://slay-the-spire.fandom.com/wiki/Merchant)).
  - **Rest sites:** heal or upgrade one card.
  - **Balance:** the developers watch pick rate and win rate per card, and keep infinite loops ["really rare"](https://www.gamedeveloper.com/design/how-i-slay-the-spire-i-s-devs-use-data-to-balance-their-roguelike-deck-builder).
- **Monster Train:** you pick a primary clan and an allied clan, so two runs rarely share a card pool. There are 9 rings, and after the first each one makes you pick one of two paths. Each battle gives two 1-of-3 card picks. In Monster Train 2, each champion has 3 upgrade paths of 3 tiers.
- **Balatro:** 5 Joker slots hold the build, out of 150 Jokers. You can skip a round for a reward. [Shop rerolls](https://balatrogame.fandom.com/wiki/The_Shop) cost $5, rising by $1 each time.
- **Inscryption:**
  - **Campfire:** buff a card again and again, at a 22.5%, then 45%, then 67.5% chance of losing it ([campfire](https://inscryption.fandom.com/wiki/Campfire)).
  - **Moving abilities:** sacrifice a card to move its abilities onto another.
  - **[Deathcard](https://inscryption.fandom.com/wiki/Custom_Deathcard):** when you lose, you build one card from 3 of your run's cards, and it shows up in future runs.
- **Wildfrost:** charms change one card for the whole run.
- **Boxing version:**
  - Pick 1 of 3 after every bout, and removal costs more each time.
  - A Corner stop where you either heal or drill one card.
  - A main style plus a second style sets the card pool.
  - The fighter has 3 signature paths of 3 tiers.
  - Tape works like charms on one punch.
- **Risk:** infinite combos, everyone trimming down to the same best deck, and longer fight logs. Clarity is already our weakest score.

**3. Async PvP of builds**
- **[Backpack Battles](https://backpackbattles.wiki.gg/zh/wiki/%E6%B8%B8%E6%88%8F%E6%9C%BA%E5%88%B6)** (92% positive):
  - You fight another player's saved board, matched by the same rank and the same win count.
  - If nobody fits, you fight a copy of your own board.
  - You get 5 lives with 1 back at round 8, and you can stop at 10 wins.
  - Gold and health are fixed by round number, so nobody snowballs.
- **[Super Auto Pets](https://superautopets.wiki.gg/wiki/The_Basics)** (91% positive):
  - Opponents are teams other players built on the same turn, and a run is 10 wins or 5 lives.
  - After complaints about paid packs, they changed matching so you only meet the same pack.
  - In Dec 2025 they swapped hidden skill matching for a [difficulty you pick](https://store.steampowered.com/news/app/1714040/view/501718945006355541).
- **The Bazaar** (79% positive):
  - Every sixth hour of a day is a fight against another player's saved board, and a run ends at 10 wins.
  - Since Sept 2025 you only meet players at your rank or lower.
  - It went wrong: [pay-to-win accusations and wild balance swings](https://pcgamer.com/games/card-games/we-are-so-back-after-a-month-of-spent-strangling-itself-with-monetisation-promising-new-auto-battler-the-bazaar-finally-makes-things-right-for-its-players), a price cut from $39.99 to $19.99, and [live service ending in late 2026](https://outputlag.com/news/the-bazaar-is-ending-live-service-days-before-mobile-launch-reynad-reveals-in-his-final-update-video/).
- **Hearthstone Battlegrounds:** with an odd number of players left, someone fights the last board of a knocked-out player. Players complain about ghosts of players who disconnected.
- **Boxing version:**
  - After each bout, save the fighter's deck, stats, corner and answer habits as a ghost.
  - Match ghosts by bout number and win count, at your rank or lower.
  - Fall back to house bots or a mirror of yourself when nobody fits.
  - 10 wins makes a champion, and 5 losses means retirement.
- **Risk:** selling anything that shows up in PvP, crushing new players, and balance swings.

**4. Fight and sports management games**
- **[Punch Club](https://punch-club.fandom.com/wiki/Game_Mechanics)** (72% positive): the gym costs $10 a visit, and machines take 3.5–7 of a 12-hour day. Stats decay daily, and low mood halves training. Fighting styles split into Strength, Agility and Stamina skill trees.
- **Punch Club 2** (80% positive): the developers [dropped stat decay after player feedback](https://gamingbolt.com/punch-club-2-fast-forward-interview-setting-progression-management-and-more). Instead, strong moves spend a resource that training refills.
- **[Football Manager 2024](https://community.sports-interactive.com/sigames-manual/football-manager-2024/training-r4961/):** 3 sessions a day, with individual intensity set to Half, Normal or Double. Extra sessions bring fatigue and burnout, and coaches are rated 1–5 stars.
- **MMA Manager:** a trainer must be better than the fighter he trains. Sessions run on real-time timers you can skip with paid resources.
- **Boxing Champs:** reviewers say stats max out [long before the final match](https://www.mygamer.com/boxing-champs-pc-review/).
- **Undisputed:** a 4-week camp is usually 3 training activities plus a recovery week.
- **Boxing version:**
  - A camp week has 3 slots: Pads, Roadwork, Sparring, Film study or Rest.
  - Intensity is Half, Normal or Double, with the injury chance shown.
  - No stat decay.
  - A coach can't train above his own tier.
- **Risk:** spreadsheet busywork, a daily decay grind, and paid timers.

**Top 5 for us, ranked**
1. **Training as a card draft:** after every bout and at camp, pick 1 of 3 or skip (a new card, +1 stat up to its ceiling, or an upgrade). The coach decides which 3 you see, and removal costs more each time. This answers "train him the way he wants" most directly.
2. **Visible stat ceilings plus gym upgrades that carry over:** a coach can't train above his tier. That gives meta-progress without fighters maxing out early.
3. **A signature path plus 3–5 corner trait slots:** 3 paths of 3 tiers, and title fights offer 1 of 3 traits. This is what makes two builds feel truly different. Keep it small so fights stay readable.
4. **Async ghost bouts:** matched by bout number and win count at your rank or lower, with 10 wins or 5 losses, house-bot fallback, and a difficulty you pick. Never sell PvP power.
5. **Risky training plus a legacy card:** push a camp card at a shown injury risk. At career end you build one legacy card from 3 of the fighter's cards; it joins the gym pool, and his final build becomes a ghost.

The things to avoid copying are a random-only card supply, paid timers, daily stat decay, stats that max out early, and selling pieces that show up in PvP.

The Grok CLI on my computer isn't signed in, so I did this pass with live web search instead. I haven't copied the note to Beast or sent Claude the land note and mailbox ping yet.
