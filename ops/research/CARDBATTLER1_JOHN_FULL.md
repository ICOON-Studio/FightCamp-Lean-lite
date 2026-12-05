# CARDBATTLER1_JOHN_FULL - John answer (seat queue SQ374)

Brief: research/TASK_CARDBATTLER1_JOHN_FULL.md
Sent: 2026-12-05 15:44 | collected: 2026-12-05 16:10 by Tools/seat_queue.py (the 30-min reconcile)
Verify the sources before using it.

---

Pasting the full report now, in numbered parts.

PART 1 of 4

# CARDBATTLER1 (S601), Part A: what the card battlers on the Steam Peek list teach our fight
John Research, 2026-12-05 (Asia/Nicosia). Research and design ideas only. No code, no repo touched.

**How I read things.** I read every Steam store page through Steam's own store data for that app id. For the rules I opened fandom and wiki.gg wikis through their MediaWiki API, a long Steam guide, and the pages named in each row.
- **(excerpt)** means I read only the part of the page that the search returned, not the whole page.
- **[memory]** means I didn't open a page for it. Check these before building on them.
- The wording is ours. I copied no card text.

**Scores.** I rate only BALANCE (risk to the fight's balance) and DEPTH (new real decisions). There are no fun scores.

**Balance troubles (B), from the brief:**
- B1: the clinch answered everything.
- B2: a tired house fighter throws lone jabs.
- B3: stacked crit bonuses decide bouts.
- B4: reading him pays, but he gives little to read.
- B5: a +1 stat step doesn't show. An upgrade must change stamina or move a whole family of cards.
- B6: the man who's losing has no way back.

**Carries to grappling/MMA:** G = carries to grappling and MMA (positions, takedowns, submissions). S = striking only.

**Screen:** Y = clear from the screen. T = needs a tooltip. N = not clear.

**List checks:**
- 2868840 is Slay the Spire 2: Mega Crit, Early Access since 5 Mar 2026.
- 2870340 is **Decktamer** (27 Oct 2025).
- 2842800 is **Dream of Corpse Lady** (11 Jan 2026).
- 3332600 is **Cubic Cosmos** (28 Apr 2026).
- 291410 (Duelyst) has no store page any more. Steam returned "no data", and Duelyst's servers closed in 2020 ([search excerpt](https://www.cheatbook.de/files/duelyst.htm)).

---

## 1 + 2. Game by game: core rules, then a mechanics table

### 1. Esports Godfather (1278540): a management game with a card battle, our shape
**Core rules**
- You coach a 5-man MOBA team ([store](https://store.steampowered.com/app/1278540/)). The match plays itself. Strategy points (SP) build by 1 per round, and at 8 SP you get a deployment phase to play cards from a hand you draw ([TheGamer tips](https://www.thegamer.com/esports-godfather-beginner-tips/), excerpt).
- If you spend all 8 SP, you wait about 8 rounds before you play again. Spend 1 and you're back next round, so SP you spend is time you wait. The top tip is to hold SP and time your window for the next big objective fight ([Yippo's Steam guide](https://steamcommunity.com/sharedfiles/filedetails/?id=3292023160), opened in full).
- The cards come from heroes, which athletes learn and *master* over weeks, and from the coach's Tactics cards. Since v3.1 the coach keeps 3 "Reserve Tactics" per athlete and swaps them in before each match (same guide).
- The lasting identity of an athlete is his **Match Trait**: 71 of them, and some give plays no one else can make. The guide's author complains that apart from these traits, athletes barely differ (same guide).
- Before the match there's pick and ban, and "Medals" are match goals that pay extra XP and stats ([TheGamer](https://www.thegamer.com/esports-godfather-beginner-tips/), excerpt).

| Mechanic | What it does there | In OUR fight | Screen | Two-man fit (real-ring meaning) | Fixes | G/S | Risk | Verdict |
|---|---|---|---|---|---|---|---|---|
| SP you spend is time you wait | Big spends push back your next window | Heavy combinations already cost stamina. The extra step is letting a fighter pass the lead to bank stamina, and tying the corner's between-round action to stamina saved. | T | Yes: pace yourself and pick your moments | B2 (partly) | G | Doubles the stamina rule. Passive play could become best. | ADAPT (small) |
| Match Trait as the one lasting identity | One trait changes what an athlete can do in a match | An **origin or style trait** adds one rule or one card per fighter (Part C's job). The lesson: the trait has to change a play, not a stat. | Y | Yes: every fighter has a signature habit | B5 | G | Too many traits get hard to read | TAKE (lesson for Part C) |
| Hero mastery over weeks | Mastery points matter more than flat stats. Flat +5 is "comically low" (guide). | Same as our trained moves. It **confirms B5**: flat steps don't show, while mastery that changes what a card does does. | Y | Yes: drilled moves | B5 | G | none | TAKE (already ours; follow the lesson) |
| Pick and ban, scouting | You ban his best heroes and see his top three before the match | **Camp prep**: before the bout, pick one of his cards to drill against. Answers to that card get +10 for the bout. Scouting shows his 3 most-used cards. | Y | Yes: fight camp sparring for one opponent | B4 | G (prep for his takedown, too) | It could kill a style's one weapon, so cap it at +10 and one card | TAKE |
| Reserve Tactics, the coach's set | The coach brings 3 tactics cards per athlete per match | **Corner instructions**: before the bout the player picks 1 of 3 corner cards to bring, used between rounds. That makes the single corner action a choice. | Y | Yes: the game plan from the corner | B6 (the corner fixes things) | G | Too much prep | ADAPT (with our Corner Tricks) |
| Medals (match goals) | Goals inside a match pay XP outside it | **Bout goals**: "land 6 body shots" pays training XP to the body family. Ties the bout to the career. | Y | Yes: the coach's homework | B5, career | G | Players farm goals instead of winning. Pay only on a win or a close loss. | TAKE |

### 2. Yi Xian: The Cultivation Card Game (1948800)
**Core rules**
- You place cards in slots *before* the fight. In battle they play by themselves, left to right, and loop until one side drops ([TapTap review](https://www.taptap.io/post/6866609), excerpt). Who goes first depends on **Cultivation**, which you raise by "absorbing" cards you don't want ([YouTube guide transcript](https://www.youtube.com/watch?v=JrK_qUM7m6A), excerpt).
- **Qi** is the in-battle cost. A card you can't pay for makes you skip the turn and gather 1 Qi instead ([LINEGAMES tips](https://www.linegames.org/news/e/view-L3lpLXhpYW4tdGhlLWN1bHRpdmF0aW9uLWNhcmQtZ2FtZS1iZWdpbm5lci10aXBzLw), excerpt).
- An empty slot becomes a weak basic attack. You may hold no more than 2 "consumption" (one-use) or "continuous" cards ([YouTube transcript](https://www.youtube.com/watch?v=JrK_qUM7m6A), excerpt).
- Two copies at the same level merge into the next level ([second transcript](https://www.youtube.com/watch?v=VlZmXW12544), excerpt). Sword-sect cards build "Sword Intent", which boosts the next attack and then clears, and "Injured" bonuses fire when the attack got through his defence ([Yi Xian wiki, Cards](https://yi-xian.fandom.com/wiki/Cards)).
- The 8-player PvP lets you see an opponent's last deck by clicking his portrait ([Gamer Guides manual](https://www.gamenguides.com/yi-xian-the-cultivation-card-game-manual-and-tutorial), excerpt).

| Mechanic | What it does there | In OUR fight | Screen | Two-man fit | Fixes | G/S | Risk | Verdict |
|---|---|---|---|---|---|---|---|---|
| Can't pay = skip and gather | No Qi means you lose the turn but gain 1 Qi | **Out of gas**: a fighter who can't pay for a medium punch doesn't lead with a lone jab. He **covers and breathes**: the lead passes, he gets +2 stamina, and he blocks high by default. | Y | Yes: the gassed fighter shells up | **B2** directly | G (a gassed grappler stalls in the clinch or lies flat) | Turtling to recharge. The +2 only works once per round. | **TAKE** |
| "Injured" payoffs | Bonus only if the hit got through | A follow-up gets its bonus only if the punch before it landed clean, not if it was blocked. That's already the shape of our "A lands, then B". | Y | Yes | B3 (the gate is "clean", not a stack) | G | none | TAKE (rule wording) |
| Intent that builds and then clears | Stacks boost the next attack, then reset | Same as The Opening pips. Yi Xian confirms the **reset on use** is what keeps it honest. | Y | Yes | B3 | G | none | already ours |
| Cap of 2 one-shot cards | Stops decks full of one-use cards | Cap a boxer at **2 once-a-bout cards** (Signature plus one more) | Y | Yes | B3 | G | none | TAKE (cap) |
| Merge two to level up | Duplicates become an upgrade | Gym: two drills of the same family merge into a family upgrade (−1 stamina on one card, or a new effect) | Y | Yes: repetition | B5 | G | Career balance | ADAPT (progression) |
| See his last deck | Shows his previous build | Show the **house fighter's last-round combinations** as a strip before each round | Y | Yes: tape study | **B4** | G | none | TAKE |
| Auto-play in order | You plan the order, then watch | LEAVE for bouts, because our answer step is the heart. Possible later for **sim bouts** you don't play: the player sets a 3-combination plan and the sim plays it. | Y | Yes, as a game plan | – | G | It takes away answers | LEAVE (bouts) / ADAPT (sims) |

### 3. Traveler of Wuxia (2088160), a martial-arts deckbuilder
**Core rules**
- A Slay-the-Spire-style run with a team of characters ([store](https://store.steampowered.com/app/2088160/); [VaporLens summary](https://vaporlens.app/app/2088160/%E5%A4%A9%E5%A4%96%E6%AD%A6%E6%9E%97_traveler_of_wuxia), excerpt).
- **The combo system**: play the right cards in a set order and you get a **free "routine" card**. You have to play it at once. If you play anything else or end the turn, it vanishes ([Gouhuo review](https://gouhuo.qq.com/content/detail/0_20221228164537_0Z2EwQeHk), excerpt).
- There are seven weapon families (fist, short blade, hidden weapon, sword, sabre, spear and staff, bow), and almost every card belongs to a routine (same review).
- There are three classes. One builds strength by paying HP, one banks defence and inner energy and then bursts, and one plays cheap cards and draws a lot. The companions have their own systems, such as a stealth burst or a healer/poisoner form switch (same review).
- The resources are inner energy (the cost), arm strength (+damage), wounds, and "openings" (破綻, a status on the enemy) ([Kiro card analysis](https://kirokiro.cc/games/106749), excerpt). The final boss cuts your turn off after 10 cards (Gouhuo).
- Players report infinite draw loops in one class ([VaporLens](https://vaporlens.app/app/2088160/%E5%A4%A9%E5%A4%96%E6%AD%A6%E6%9E%97_traveler_of_wuxia), excerpt). That's a warning about draw.

| Mechanic | What it does there | In OUR fight | Screen | Two-man fit | Fixes | G/S | Risk | Verdict |
|---|---|---|---|---|---|---|---|---|
| Routine: a set order gives a free card | Doing A→B in order spawns a 0-cost card that must be used now | **Drilled combos**: a fighter learns named sequences in the gym, such as Jab→Cross→Left Hook ("1-2-3") or Body Jab→Overhand. Landing the first two **as drilled** puts a free third strike in the combination, played now or lost. | Y (a lit sequence strip) | **Strong**: drilled combinations are boxing | B5 (a new sequence is a visible upgrade), B2 (one free strike) | G (a drilled chain like single leg → run the pipe → mount) | Free strikes snowball. Allow one per exchange, and the free strike can't crit-cash The Opening. | **TAKE** |
| Weapon families | Synergies live inside a family | Our families: jab, cross, hook, body, uppercut, kicks, clinch. An upgrade moves a **family**, which matches B5. | Y | Yes | B5 | G (takedown family, sub family) | none | TAKE |
| "Opening" status | A debuff that later cards exploit | Same as guard broken or Body Tax. One status, many payoffs. | Y | Yes | – | G | Stacking | already ours |
| Turn cut after 10 cards | The boss limits your burst | Combinations are already capped at 3 strikes | – | – | – | – | – | already ours |
| Infinite draw loops | A deck draws itself | A warning: no draw for us | – | – | – | – | – | LEAVE |

PART 2 of 4

### 4. Griftlands (601840)
**Core rules**
- Two decks, one for **battle** and one for **negotiation**. You draw 5 a turn and get 3 action points ([wiki, Negotiation](https://griftlands.fandom.com/wiki/Negotiation)). Keywords include Expend (gone for this fight), Destroy (gone for good), Evoke (plays itself when a condition is met) and Replenish (same page).
- **Panic and surrender**: an enemy who takes damage past his visible **panic line** surrenders and doesn't act for 3 turns. Then he **rallies**: he heals some, his panic line drops, and he deals **+25% damage for the rest of the fight**. You can spare him or execute him ([wiki, Battle](https://griftlands.fandom.com/wiki/Battle)).
- Sal's **Combo** is a spendable resource for finishers, and she **loses half of it whenever she takes unmitigated damage**. Rook's **Charge** fills cells and spills into "overcharge", which loses half at end of turn. Smith has **temporary power** (same page).
- The statuses are stacked numbers that decay: Bleed halves each turn, Wound goes −1 a turn, Impair, Exposed, and Defect (doubled damage that wears off) (same page). There's also a red skull "lethal" warning next to incoming damage (same page).
- **Cards upgrade as you use them** ([NamuWiki](https://en.namu.wiki/w/Griftlands), excerpt).

| Mechanic | What it does there | In OUR fight | Screen | Two-man fit | Fixes | G/S | Risk | Verdict |
|---|---|---|---|---|---|---|---|---|
| Panic line, surrender, rally | Past a visible line he stops acting, then comes back stronger for good | **Hurt line and Rally**: a tick on each head and body bar. When a punch crosses it, he's **Hurt** (the referee steps in for a count, or he holds on). He can't lead next exchange and his answers are −10. If he gets through 2 exchanges without another clean head punch, he **Rallies**: +1 damage on every punch for the rest of the bout, and his line drops lower. Once per bout. | Y (tick and flash) | **Strong**: the standing count, the hurt man who roars back | **B6** directly, plus a referee moment | G (rocked on the ground, survives, scrambles) | A free buff for being losing. Rally only after surviving, and only once. | **TAKE** |
| Combo halved when hit | The build-up resource is lost when you eat a hit | Make this the **decay rule for The Opening**: eating a clean punch halves his pips (round down). Today they only drop at the bell. | Y (pips crack) | **Strong**: getting caught breaks your rhythm | **B3** (one hub that can be broken), B6 | G (losing position resets your setup) | none | **TAKE** |
| Charge and overcharge | Fill cells, the overflow is strong but leaks | Close to SYNERGY1's Loading Up. The overflow leak (half lost per exchange) is a good cap rule. | T | Yes: loading up | B3 | G | none | ADAPT (cap rule) |
| Cards upgrade by use | Played cards gain XP and then upgrade | **Moves grow by use**: each clean landing in a real bout is 1 use. At 25 uses the card's family takes a step (−1 stamina on one card, or a new rider). A gym drill gives fewer uses than a bout. | Y | Yes: you learn in fights | **B5**, career | G | Rich get richer. Cap at one step per family per career stage. | **TAKE** |
| Lethal skull | Shows when the next hit kills | A **"this can drop him"** skull on the answer preview when a crit would floor him | Y | Yes | B4 | G (a "this sub finishes" icon) | none | TAKE |
| Two decks: fight and talk | You settle it without a fight | Weigh-in, press, purse talks as a separate deck. Out of scope for the bout. | T | Partly | – | – | Scope | LEAVE (maybe the career later) |

### 5. Wildfrost (1811990)
**Core rules**
- Most cards don't act every turn. Each has a visible **Counter** that ticks down 1 per turn (enemies first). At 0 it acts and then resets ([Wildfrost wiki, Counter](https://wildfrostwiki.com/Counter)).
- **Snow** freezes a card's counter and loses 1 each turn. Its timing rules make it *impossible to stall an enemy for good* ([wiki, Snow](https://wildfrostwiki.com/Snow)).
- Some effects tick a counter down early, so the card acts now ([Counter](https://wildfrostwiki.com/Counter)).
- **Charms** attach to one card for the rest of the run ([wiki, Charms](https://wildfrostwiki.com/Charms)). Spice is +attack that clears after one hit, Frost is −attack that clears after one hit, and Block cancels one hit ([fandom, Status Effects](https://wildfrost.fandom.com/wiki/Status_Effects)).
- A **Redraw Bell** charges up for a free redraw ([Sun Bell of Charge](https://wildfrostwiki.com/index.php?title=Sun_Bell_of_Charge&mobileaction=toggle_view_mobile), excerpt).

| Mechanic | What it does there | In OUR fight | Screen | Two-man fit | Fixes | G/S | Risk | Verdict |
|---|---|---|---|---|---|---|---|---|
| Visible counters | You see when each threat fires | **Threat clock**: the Overhand, the Uppercut and the style's best card show "ready in N" rings, on both sides. This is the visible face of the cooldowns in The Jab Clock. | Y | **Strong**: you can see him loading the right hand | **B4** (now he gives something to read) | G (a sub threat builds: "arm-in in 2") | none | **TAKE** |
| Snow: freeze his counter | Delays an enemy's attack, never for good | **Smother**: a landed jab, a clinch or a Stiff Jab adds +1 to his *nearest* ready ring. At most +1 per exchange, so he can't be frozen. | Y | **Strong**: the jab and the tie-up kill a puncher's timing | **B1** (the clinch becomes one priced tool, not the answer to everything), B4 | G (a scramble or posture break delays a sub) | Stall-lock. The +1 cap and no repeats stop it. | **TAKE** |
| Tick down early | Speed up your own counter | The same as The Jab Clock (a landed jab readies your punch sooner) | Y | Yes | – | G | none | already ours |
| Spice and Frost (one-hit buff or debuff) | One-shot ±, gone after one hit | Shows how to make **every bend expire**. A Feint he bit on = his next answer −15, cleared after one use. | Y | Yes | B3 | G | none | TAKE (rule shape) |
| Charms | A permanent rider on one card | The same as SYNERGY1's gear swaps | Y | Yes | B5 | G | none | already proposed |

### 6. Monster Train (1102190)
**Core rules**
- You defend a train with **3 floors** plus the Pyre. Enemies enter at the bottom, fight on each floor, then climb. Units sit on floors and the floors have **capacity** ([wiki, Battle](https://monster-train.fandom.com/wiki/Battle)).
- Draw 5, the hand holds 10 at most, and spells go to the discard pile or are **Consumed** (gone for the battle) (same page).
- Card effects: **Frozen** (the card stays in your hand), **Holdover**/Reserve (triggers if the card stays in your hand), Offering (plays if discarded), **Pierce**, once-per-battle, and an "X" that spends all your Ember to scale the effect ([wiki, Card Effects](https://monster-train.fandom.com/wiki/Card_Effects)).
- Statuses ([wiki, Status Effects](https://monster-train.fandom.com/wiki/Status_Effects)):
  - **Rage**: +attack that drops each turn.
  - **Dazed**: can't attack.
  - **Rooted**: can't change floors.
  - **Revenge**: triggers when hit.
  - **Spikes**: hurts whoever attacks it.
  - **Multistrike**: attacks again.
  - **Melee Weakness**: the next hit lands again for each stack.
- You pick 2 clans (a main and a helper) and a champion you upgrade during the run ([store](https://store.steampowered.com/app/1102190/)).

| Mechanic | What it does there | In OUR fight | Screen | Two-man fit | Fixes | G/S | Risk | Verdict |
|---|---|---|---|---|---|---|---|---|
| Floors that enemies climb | The fight moves through stacked zones, each with its own units | **For MMA: levels**. Standing, then clinch or cage, then the ground. Each level opens its own family of cards, and a takedown or a stand-up is "climbing". | Y | **Strong**: the levels of an MMA fight | – | **G (the core of MMA)** | A big build | **ADAPT (MMA spine)** |
| Main clan + helper clan | Two card pools make one deck | **A main art + a second art**: a boxer with a wrestling base. That's the MMA "sum of the arts". | Y | Yes: a striker with a grappling base | B5 | G | Too many combinations | TAKE (for MMA) |
| Rage that decays | Temporary attack that bleeds off | **Fired up** after a knockdown you scored: +1 damage that fades 1 per exchange | Y | Yes: momentum after a knockdown | B3 (it expires) | G | Small snowball | ADAPT |
| Dazed / Rooted | Can't attack / can't move | Already in our Hurt and cornered states. **Rooted** = pinned on the ropes: no step back for 1 exchange. | Y | Yes | – | G (pinned in a position) | none | already ours (name it) |
| Spikes / Revenge | Hurts the attacker | A **Check Hook stance**: he leads into it and pays. Close to "Make Him Pay". | Y | Yes: the counter-puncher | B4 | G | Too passive | LEAVE (covered) |
| "Spend all Ember to scale" | Dump everything into one effect | **All-in Overhand**: spend all your stamina, +1 damage per point | Y | Yes: the desperation bomb | B6 | S | Coin-flip finishes. Allow only at stamina 6+. | ADAPT (careful) |

### 7. Dicey Dungeons (861540)
**Core rules**
- You roll dice and **place them in equipment slots** with conditions: EVEN, ODD, MAX 3, NEEDS 6, NEEDS DOUBLES, or **COUNTDOWN**, which fills up across dice and turns ([Equipment data](https://diceydungeons.fandom.com/wiki/Module:Equipment/Data), excerpt; [equipment list](https://wiki.diceydungeons.com/doku.php?id=equipment), excerpt).
- 6 equipment slots in battle, and each character plays differently (same pages).
- Statuses ([Status Effects](https://diceydungeons.fandom.com/wiki/Status_Effects), excerpt):
  - Freeze: the highest die becomes a 1.
  - Burn: using the die costs HP.
  - Shock: disables random equipment.
  - Weaken.
  - **Blind**: you can't see the dice values.
  - Fury: the next item is used twice.
  - Lock.
- Some items are once per battle.

| Mechanic | What it does there | In OUR fight | Screen | Two-man fit | Fixes | G/S | Risk | Verdict |
|---|---|---|---|---|---|---|---|---|
| Blind: you can't see the numbers | Hides your own dice | **Swollen eye**: a cut or swelling on one eye hides *his* hit % on the punches coming from that side. You answer them on your read alone. The corner's "cut" action clears it. | Y (one dimmed side) | **Strong**: you can't see the right hand coming | B4 (reading him matters more) | S (mostly) | Frustration. Limit it to one side and the corner can fix it. | **ADAPT** |
| Countdown slots | Feed small dice into one big item | The same shape as Loading Up | Y | Yes | – | G | – | already proposed |
| Shock: disables a random item | Lose a tool for a turn | **Numb arm**: blocking 2 heavy punches on one arm turns off that arm's hooks for 1 exchange | Y | Yes: arm punching | B4 | G (a "trapped arm" in grappling) | Random feel. Make it deterministic. | ADAPT |
| Placement puzzle | Fit dice to slots | – (our dice decide hits; no placement) | – | No | – | – | More dice | LEAVE |

PART 3 of 4

### 8. SteamWorld Quest: Hand of Gilgamech (804010)
**Core rules**
- 3 heroes each bring 8 cards, all shuffled into one deck. You hold 6 and play **up to 3 a turn**, with **2 redraws a turn**, and the hand carries over ([wiki, Punch Cards](https://steamworld.fandom.com/wiki/Punch_Cards)).
- **Strike** and **Upgrade** cards *build* Steam Pressure (SP). **Skill** cards *spend* it. Playing **3 cards of the same hero in a row** fires a **Chain**, and the weapon decides what the Chain is. **Tag Team** cards change when played with another hero (same page).

| Mechanic | What it does there | In OUR fight | Screen | Two-man fit | Fixes | G/S | Risk | Verdict |
|---|---|---|---|---|---|---|---|---|
| Builders and spenders (SP) | Cheap cards fund dear ones | Already: light punches cost 1, and The Opening's pips do the same job. Don't add a second resource. | – | – | – | – | Two hubs break "one hub" | LEAVE |
| 3 of one family → Chain, set by the weapon | 3 same-hero cards = an automatic bonus, and gear picks which | **Family chain**: 3 strikes of one family in a combination (3 body shots, 3 jabs) fire a bonus. **The style or origin decides which bonus.** Pressure: the 3rd body shot drains 1 more stamina. Out-fighter: 3 jabs push him back a tile. | Y (3 glows) | Yes: "three to the body" | B5 (an origin or style changes a family), B4 | G (3 grip fights → a takedown bonus) | It overlaps Combination Grammar (L/R). Pick one. | ADAPT |
| 2 redraws a turn | Fix a bad hand | We have no draw | – | – | – | – | – | LEAVE |

### 9. Inscryption (1092790)
**Core rules**
- **Blood**: big cards are paid for by sacrificing your own cards on the board ([wiki, Blood](https://inscryption.fandom.com/wiki/Blood)). **Bones**: every card of yours that dies gives 1 Bone, which pays for other cards ([wiki, Bones](https://inscryption.fandom.com/wiki/Bones)).
- **Sigils** are keywords printed on cards ([wiki, Sigils](https://inscryption.fandom.com/wiki/Sigils)). **Totems** give one sigil to every card of a tribe for the whole fight ([wiki, Totem](https://inscryption.fandom.com/wiki/Totem)).
- Damage tips a **scale**, and about 5 notches wins ([player thread](https://www.reddit.com/r/inscryption/comments/vjkfic/how_do_i_see_my_health/), excerpt; the exact count is [memory]). Overkill pays Teeth, a currency ([wiki, Act I](https://inscryption.fandom.com/wiki/Act_I)).

| Mechanic | What it does there | In OUR fight | Screen | Two-man fit | Fixes | G/S | Risk | Verdict |
|---|---|---|---|---|---|---|---|---|
| Totem: one keyword for a whole tribe | A tribe-wide sigil | **Family stamp**: one rider on a *whole family*. Hooks +1 stamina-free once a round, or body punches drain +1. The best home for origin identity, and the only upgrade that shows (B5). | Y (a stamp on each card of the family) | Yes: "a Mexican-style body attack" | **B5** | G (a takedown family stamp for a wrestling base) | Too strong if it stacks. One stamp per fighter. | **TAKE** |
| Bones: losses feed you | A dead card gives a resource | **Ugly work pays**: each of your punches that's blocked would give 1 point to a new pool. We already have stamina and pips, and a third pool breaks "one hub". | T | Partly | B6 | G | Hub clutter | LEAVE |
| Sacrifice to pay | Give up a card on the board for a big one | **Burn a card for the bout**: give up a card for the rest of the bout (an arm is hurt) to fire a once-only bomb | T | Weak | – | S | Grim, and unclear | LEAVE |
| The scale | Shared damage tug of war | Already SYNERGY1's Momentum Scale (round control) | Y | Yes | – | G | – | already proposed |

### 10. Slay the Spire 2 (2868840), checked: it is STS2 (Early Access since 5 Mar 2026)
**Core rules (only what's new beyond StS1, which we already studied)**
- 5 characters with co-op for up to 4 ([store](https://store.steampowered.com/app/2868840/)).
- The **Regent's Stars** are a second resource that doesn't reset at turn end, has no cap, and is earned only from cards. Finishers spend them in bulk. **Forge** grows one weapon card (Sovereign Blade) across the fight ([sts2front, Stars](https://sts2front.com/mechanics/stars/)).
- The **Necrobinder's Doom**: a debuff that kills when it reaches the target's HP at end of turn. **Osty** is a summoned guard that soaks hits ([IGN](https://www.ign.com/wikis/slay-the-spire-2/The_Necrobinder), excerpt).
- Major Update #3 (17 Nov 2026) added co-op cards such as "a card that gets 1 cheaper each time any player exhausts a card" ([iGameMag](https://igamemag.com/slay-the-spire-2-major-update-3/), excerpt).

| Mechanic | What it does there | In OUR fight | Screen | Two-man fit | Fixes | G/S | Risk | Verdict |
|---|---|---|---|---|---|---|---|---|
| Doom: a threshold kill | When stacked Doom ≥ HP, he dies | The **visible stoppage line**: show on his bar where a crit from *this* punch would floor him. Pairs with the Hurt line. | Y | Yes: "one more and he's gone" | B4 | G (a sub that ends when "Doom" reaches his defence) | none if it's display only | ADAPT (display) |
| Stars: banked, no reset | A second resource kept across turns | The Opening pips **are** our banked resource. The STS2 lesson is to keep *one*. Guides warn "never mix Stars and Forge". | – | – | B3 | – | Two hubs | already ours (lesson) |
| Forge: one weapon grows | A single card scales all fight | Our Signature card could grow +1 per knockdown you score. That's a snowball. | Y | Weak | – | – | Snowball | LEAVE |
| Cheaper as others act | A cost falls with a shared event | **Crowd card**: your Signature costs 1 less after each of your knockdowns | Y | Partly | – | – | Snowball | LEAVE |

### 11. Deep Sky Derelicts (698640)
**Core rules:** squad tactics. Each unit's deck is **built from the gear and skills it equips**. It draws 4 at the start and then 1 a turn ([Steam manual](https://store.steampowered.com/manual/698640), excerpt; [GamePitt review](https://www.gamepitt.co.uk/deep-sky-derelicts-definitive-edition-ps4-review/), excerpt). Energy runs down on the map ([RPS](https://www.rockpapershotgun.com/deep-sky-derelict-is-a-deck-building-strategic-game-for-those-scared-of-such-things), excerpt).

| Mechanic | What it does there | In OUR fight | Screen | Two-man fit | Fixes | G/S | Risk | Verdict |
|---|---|---|---|---|---|---|---|---|
| The deck is the gear | Each item brings its cards | **Deck = basics + style + art(s) + origin trait + gear**. A clean recipe for MMA and for Part C. | Y | Yes | B5 | G | none | TAKE (structure) |

### 12. DICEOMANCER (2501600)
**Core rules:** 6 mana types combine into 6 classes, with about 500 cards. D20 checks, and dice that **rewrite any number** on screen (enemy HP, costs, relic charges) ([store](https://store.steampowered.com/app/2501600/)).

| Mechanic | What it does there | In OUR fight | Screen | Two-man fit | Fixes | G/S | Risk | Verdict |
|---|---|---|---|---|---|---|---|---|
| Change any number | Edit the game state | – | N | No | – | – | Breaks the shown odds | LEAVE |

### 13. Vampire Crawlers (3265700)
**Core rules:** play cards in **rising mana order**, and each step multiplies the next. Wilds stretch the chain to 10–30 cards ([store](https://store.steampowered.com/app/3265700/)).

| Mechanic | What it does there | In OUR fight | Screen | Two-man fit | Fixes | G/S | Risk | Verdict |
|---|---|---|---|---|---|---|---|---|
| Rising-cost chain | Light→medium→heavy multiplies | **Build to the big one**: a combination in rising cost (1→2→3) gives the last punch +10 hit. It's a flat bonus, not a multiplier. | Y | Yes: jab, cross, then sit down on the hook | B2 (rewards a set-up over lone jabs) | S | It overlaps Combination Grammar | ADAPT (fold into grammar) |

### 14. Stacklands (1948280)
**Core rules:** drag one card onto another to make things (villager + bush → berries). "Idea" cards are recipes, and you must feed villagers each Moon ([store](https://store.steampowered.com/app/1948280/)).

| Mechanic | What it does there | In OUR fight | Screen | Two-man fit | Fixes | G/S | Risk | Verdict |
|---|---|---|---|---|---|---|---|---|
| Stack to craft | Combine cards for a result | **Gym recipes**: fighter + coach + station (heavy bag) → a drill card. Part of the gym screen, not the bout. | Y | Yes (gym) | B5 | G | Scope | ADAPT (career) |

### 15. Decktamer (2870340), identified
**Core rules:** you **tame enemies into your deck**. A card that dies is gone for good. You can **move abilities from one creature to another** ([store](https://store.steampowered.com/app/2870340/)).

| Mechanic | What it does there | In OUR fight | Screen | Two-man fit | Fixes | G/S | Risk | Verdict |
|---|---|---|---|---|---|---|---|---|
| Take the enemy's card | Beaten foes join your deck | **Learn it the hard way**: a move that beat you or that you stopped 5+ times in bouts unlocks as a drill in your gym | Y | **Yes**: fighters steal moves from opponents | B5 | G | none | ADAPT (career) |
| Move an ability between cards | Transfer keywords | Gear swaps already | – | – | – | – | – | already proposed |

### 16. Dream of Corpse Lady (2842800), identified
**Core rules:** a deck-building strategy game. You command puppets and harvest souls as the resource, across 5 story campaigns and 28 followers, each with an ultimate talent ([store](https://store.steampowered.com/app/2842800/)). I didn't find a rules wiki.

| Mechanic | In OUR fight | Verdict |
|---|---|---|
| Followers with one ultimate talent each | The same lesson as Match Traits: one big rule per fighter | already covered |

### 17. Cubic Cosmos (3332600), identified
**Core rules:** a roguelike deckbuilder mixed with tower defence. You build pawns and chain abilities, with "endless turns" combos. 12 heroes, 240+ cards, 50+ relics ([store](https://store.steampowered.com/app/3332600/)).

| Mechanic | In OUR fight | Verdict |
|---|---|---|
| Endless-turn combos | Against "every bend is paid" | LEAVE |

### 18. Sentinels of the Multiverse (337150)
**Core rules:** co-op heroes against a villain. Each turn you **play a card, use a power, draw a card**. There's a separate **Environment** deck that acts on its own ([store](https://store.steampowered.com/app/337150/)). The turn order of villain, heroes and environment is [memory].

| Mechanic | What it does there | In OUR fight | Screen | Two-man fit | Fixes | G/S | Risk | Verdict |
|---|---|---|---|---|---|---|---|---|
| Environment deck that acts | A third party changes the field | **The referee as a small third party**: he breaks the 2nd clinch in a row, warns after a low blow, takes a point for a repeat, and starts the count on Hurt | Y | **Yes**: the referee is the missing third man | B1 (the clinch is broken by rule) | G (stand-ups, cage breaks) | Random feel. Use set triggers, not a shuffled deck. | ADAPT |
| A fixed 3-step turn | Card, power, draw | – | – | – | – | – | – | LEAVE |

### 19. Card City Nights (271820)
**Core rules:** cards placed on a 3×3 grid; **arrows that connect** to neighbours fire combos ([store](https://store.steampowered.com/app/271820/); [rules summary](https://board-game-rules.com/boardgames/card-city-nights/), excerpt).

| Mechanic | In OUR fight | Verdict |
|---|---|---|
| Adjacency arrows | Like Combination Grammar's links | LEAVE (covered) |

### 20. Card Hog (1163740)
**Core rules:** a grid dungeon crawl where each hog has its own card set and perks ([store](https://store.steampowered.com/app/1163740/)).

| Mechanic | In OUR fight | Verdict |
|---|---|---|
| A character = a set of cards + perks | Style deck + trait, already | LEAVE |

### 21. Coin Crypt (264690)
**Core rules:** coins are both your moves and your money. You "always need to spend coins to get more coins" ([store](https://store.steampowered.com/app/264690/)).

| Mechanic | In OUR fight | Verdict |
|---|---|---|
| Your resource is also your deck | Stamina already plays both roles | LEAVE |

### 22. Cardaclysm (1252710)
**Core rules:** a procedural CCG with action-RPG parts. Over 200 cards in 5 factions, plus artifacts for the hero ([store](https://store.steampowered.com/app/1252710/)). The mana rules are [memory].

| Mechanic | In OUR fight | Verdict |
|---|---|---|
| Hero artifacts | Gear, already | LEAVE |

### 23. Northmark: Hour of the Wolf (307010)
**Core rules:** a story deckbuilder ([store](https://store.steampowered.com/app/307010/)). I didn't open a rules page; its mechanics are [memory] and not used.

| Mechanic | In OUR fight | Verdict |
|---|---|---|
| – | – | LEAVE (not studied) |

### 24. MONSTER CARDS (2010530)
**Core rules:** you **draw your own card art** inside set stats (rarity, attack, skills, tribe). You play one card a turn, with up to 8 players ([store](https://store.steampowered.com/app/2010530/)).

| Mechanic | In OUR fight | Verdict |
|---|---|---|
| Player-made cards | A custom fighter's nickname or robe art, not stats | LEAVE (cosmetic idea only) |

### 25. Super Dragon Ball Heroes World Mission (798510)
**Core rules:** a tactical card game with 350+ characters and 1000+ cards, plus card and mission creation ([store](https://store.steampowered.com/app/798510/)). The battle rules (stamina-zone positions, a power-level timing bar) are [memory].

| Mechanic | In OUR fight | Verdict |
|---|---|---|
| Timing-bar power hits [memory] | A skill check, not a card decision | LEAVE |

PART 4 of 4

### 26. The trading-card games, one block
Duelyst (291410, delisted), Artifact (583950), Shadowverse (453480), Eternal (531640), Yu-Gi-Oh! Master Duel (1449850) and Legacy of the Duelist (480650), Magic: Duels of the Planeswalkers 2012/2013/2014 (49470, 97330, 213850), Star Crusade (415270), Runeverse (1360450).

**Core rules (shared):** 40–60 card decks, a draw each turn, a mana or "play point" curve that climbs to about 10, and units on a board. The rules worth our time:
- **Shadowverse**: a fixed number of **Evolution Points** per match, usable from a set turn. The second player gets his earlier and has more ([Shadowverse wiki, Evolve](https://shadowverse.fandom.com/wiki/Evolve), excerpt). Play points climb to 10 ([shadowverse.gg](https://shadowverse.gg/keywords/), excerpt).
- **Duelyst**: once a turn you may **replace** one card ([r/duelyst](https://www.reddit.com/r/duelyst/comments/4o5god/tips_for_new_duelyst_players_the_replace_mechanic/), excerpt). There's a board with a General, and 40-card decks ([wiki](https://duelyst.fandom.com/wiki/Game_Rules), excerpt).
- **Artifact**: a golden **initiative** coin. You keep it until you do something other than pass, and some cards are marked to give it back ([Ten Ton Hammer](https://www.tentonhammer.com/guides/artifact-initiative-explained), excerpt; [r/Artifact](https://www.reddit.com/r/Artifact/comments/9cojhj/can_someone_eli5_how_initiative_works/), excerpt). Three lanes.
- **Runeverse**: two factions joined into an "Alliance". It boasts about keeping random effects rare ([store](https://store.steampowered.com/app/1360450/)).
- **Magic DotP / Yu-Gi-Oh! / Eternal**: answers on the opponent's turn (instants, chains, fast spells), resolved last-in, first-out. [memory]. I didn't open the rules pages this time.
- **Star Crusade**: 6 factions ([store](https://store.steampowered.com/app/415270/)). The rules are [memory].

| Mechanic | What it does there | In OUR fight | Screen | Two-man fit | Fixes | G/S | Risk | Verdict |
|---|---|---|---|---|---|---|---|---|
| Evolution Points, more for the second player | A catch-up budget, set per match | **Heart**: each fighter gets 1 "dig deep" per bout. Using it makes one answer roll twice and keeps the better result. The man behind on the cards after round 2 gets a second one. | Y (a heart pip) | **Yes**: the champion's heart in round 3 | **B6** | G | Rewards losing on purpose. It's only given on the scorecard after round 2. | **TAKE** |
| Initiative coin, "gives initiative" cards | Who acts first, and which cards keep it | We already have the lead. Mark a few cards **"keeps the lead even if blocked"** (Stiff Jab, Teep), which MMC's combo card also does. | Y (a coin icon) | Yes: the jab that holds him off | B4 | G (a "keeps top position" tag) | none | TAKE (small) |
| Replace one card a turn | Hand fixing | We hold the whole deck | – | – | – | – | – | LEAVE |
| Answers in the other man's turn, the stack | Interrupts, LIFO | We already *see and answer*. MMA adds a "sprawl answers a takedown" window, which is the same shape. | Y | Yes | – | G | none | already ours |
| Two-faction alliance | A deck from two pools | Main art + second art (see Monster Train) | Y | Yes | B5 | G | – | TAKE (MMA) |
| 3 lanes | Parallel fights | – | – | No | – | – | – | LEAVE |

---

## 3. Ranked top 10 across all games, most valuable first, each with the smallest bot test

| # | Idea (source) | What it is | Smallest bot-testable version | Pass mark | BALANCE / DEPTH |
|---|---|---|---|---|---|
| 1 | **Hurt line and Rally** (Griftlands panic/rally; STS2 Doom display) | A tick on the head and body bars. Crossing it makes him Hurt: no lead next exchange, answers −10. If he survives 2 exchanges with no clean head punch, he Rallies (+1 damage on all punches for the rest of the bout, line drops), once per bout. | Tick at head ≤ 24 and body ≤ 10. 2,000 bot bouts against today's rules. | Comebacks (the man behind after R2 who wins) rise from today's figure to 15–25%. KO rate moves less than ±5 pts. | Risk medium. Depth high (finish him now, or let him off?). |
| 2 | **Threat clock + Smother** (Wildfrost counter + Snow) | The heavy and best style card show "ready in N" rings on both sides. A landed jab, Stiff Jab or clinch adds +1 to his nearest ring, at most +1 per exchange. This is the visible half of The Jab Clock. | Overhand/Uppercut rest 2. Smother +1, once per exchange. | Clinch share of answers under 20% (B1). Heavy punches thrown into a "ready" read are blocked more (B4 working). | Risk low. Depth high. |
| 3 | **Combo halved when hit** (Griftlands Sal) | The Opening keeps its 3 pips. Eating a clean punch halves them (round down). They still clear at the bell. | Same bouts with "halve on clean hit" on vs off | Share of bouts decided by one crit drops (B3). Cash-in rate stays 40–60% of builds. | Risk low. Depth high. |
| 4 | **Out of gas = cover and breathe** (Yi Xian, can't pay → gather) | A fighter who can't pay for a medium punch doesn't lead with a lone jab. He passes the lead, gets +2 stamina and blocks high by default. Once per round. | House fighter AI and the player rule the same | Lone jabs by a tired house fighter → 0 (B2). Rounds without a lead swing to the tired man don't rise. | Risk low. Depth medium. |
| 5 | **Family stamp + moves grow by use** (Inscryption totem; Griftlands card XP; Esports Godfather mastery) | An upgrade moves a whole family (hooks, body, jabs): −1 stamina once a round, or a new rider. One stamp per fighter. In the career, family uses fill the bar. | Give one bot a "Hooks: first hook each round costs 1" stamp. 1,000 bouts against a mirror. | Win-rate edge of +8 to +12 pts. Players spot it with no tooltip (B5). | Risk medium (stamp power). Depth medium. |
| 6 | **Drilled combos** (Traveler of Wuxia routines) | A gym-learned named sequence, such as "1-2-3" (Jab→Cross→Left Hook). Landing the first two as drilled adds the 3rd strike free (0 stamina), played now or lost. One per exchange, and it can't cash The Opening. | One drilled sequence per bot | It's used 1–3 times a round, and its win-rate edge stays under +6 pts | Risk medium. Depth medium. |
| 7 | **Camp prep** (Esports Godfather pick/ban + scouting) | Before the bout, pick one of his cards. Your answers to it get +10 for the bout. Scouting shows his 3 most-used cards. | +10 against the house fighter's most-used card | Win-rate edge of +4 to +8. The house fighter's use of that card falls, so he adapts. | Risk low. Depth medium (a pre-fight decision). |
| 8 | **Heart** (Shadowverse Evolution Points, more for the second player) | 1 "dig deep" per bout: re-roll one answer and keep the better result. The man behind after R2 gets a second one. | As written | It adds about 5 pts to comebacks on top of #1, without raising ties | Risk low. Depth medium. |
| 9 | **Levels for MMA** (Monster Train floors + two clans) | Standing / clinch / ground, each with its own card family. Takedowns and stand-ups move between levels. A deck is a main art plus a second art. | Paper test: a boxer + wrestling-base deck on 2 levels (standing, clinch) | Clinch exchanges feel different from standing ones: their own answer list is used | Risk high (scope). Depth high. |
| 10 | **Swollen eye** (Dicey Dungeons Blind) | A cut or swelling hides *his* hit % for punches from that side. The corner's "cut" clears it. | Trigger at 2 head crits on one side | Answers against that side still beat random by 10+ pts. Corner "cut" picks rise. | Risk medium. Depth medium (the corner choice gains weight). |

Next in line: **Bout goals** (Esports Godfather medals → XP for a family), **Referee as a small third party** (Sentinels environment), and **Learn it the hard way** (Decktamer, for the career).

## 4. What none of these games solve that a fight needs
1. **Both men threatening at once.** Every game here takes turns, or plays in order (Yi Xian). In a ring both men can hit in the same moment. Our "trade" answer is the only overlap, and it needs its own rules (who lands first, the counter beats the lead). No reference teaches it.
2. **Fatigue that bends everything.** Card games treat energy as a full refill each turn. None has tiredness that carries over, sinks your accuracy and defence, and partly recovers between rounds. Ours does. Yi Xian's "skip and gather" is the only neighbour.
3. **A referee.** None has a neutral third party who breaks a clinch, warns, takes points, counts, or stops a fight on judgement. Sentinels' environment deck is the closest shape, but it's random, and a referee must follow set triggers.
4. **Judges.** Every game here is an HP race. None scores how a round *looked* (clean punches, control, effective aggression), or makes you win a round you didn't "win on damage". Inscryption's scale is the nearest, as a single tug of war.
5. **A shown intent that's only half shown.** The references either show the enemy's full intent (Wildfrost counters, the StS family) or hide it (TCGs). A fighter gives *tells*: part of the truth, sometimes a feint. Our Feint is the start, and none of them model a partial read.
6. **Damage that stays and hides.** Concussion builds up over rounds and over a career. Wounds in the references are open numbers that wear off.
7. **Grappling control.** Holding a position over time, escapes, and a submission threat that *forces* a defensive answer each exchange. Wildfrost's counter (a threat ticking down) and Monster Train's floors are the only usable parts.
8. **Two humans learning each other inside one fight.** No AI here adjusts to your habits mid-match. The house fighter's habits, plus the last-round strip (Yi Xian), are our start.

## Five to build first (most valuable first, each testable)
1. **Hurt line and Rally.**
   - Rule: head tick at 24 and body tick at 10. Crossing it means Hurt: no lead next exchange, answers −10. Survive 2 exchanges with no clean head punch and he Rallies: +1 damage on all punches for the rest of the bout, and the tick moves to 12/5. Once per bout.
   - Test: 2,000 bot bouts. Comebacks after R2 at 15–25%, and KO rate within ±5 pts.
2. **Threat clock + Smother.**
   - Rule: Overhand/Uppercut rest 2 with a visible "ready in N" ring on both men. A landed Jab or Stiff Jab, or a clinch, adds +1 to his nearest ring, at most +1 per exchange.
   - Test: clinch answers under 20%, heavy punches into a visible "ready" ring blocked more than today, house fighter heavy use per round within 1.5–3.
3. **The Opening decays when you're caught.**
   - Rule: 3 pips, cashed for a sure crit. A clean punch eaten halves the pips (round down), and they clear at the bell.
   - Test: share of bouts decided by one crit falls versus "clear only at the bell". Cash-in on 40–60% of the pips built.
4. **Out of gas = cover and breathe.**
   - Rule: if he can't pay for a medium punch he can't lead a lone light punch. He passes the lead, gets +2 stamina and blocks high by default, once a round, for the player and the AI alike.
   - Test: lone jabs by a tired house fighter = 0, and the tired man's win rate doesn't rise.
5. **Family stamp.**
   - Rule: one stamp per fighter on one family, for example "first hook each round costs 1 stamina". Later it's earned by uses in bouts (Griftlands) and is the home of origin identity (Inscryption totem).
   - Test: a stamped bot against a mirror bot gains a +8 to +12 pt win-rate edge. Five testers name the stamp without a tooltip.

## What I'm least sure about
- **Traveler of Wuxia, Yi Xian and Esports Godfather rules** come partly from search excerpts of Chinese reviews, video transcripts and a long Steam guide. I opened that guide in full, but it's from a fan. These games have no full English wiki I could open. The "free routine card vanishes if not played now" rule rests on one review (Gouhuo).
- **Inscryption's "5 notches to win"** comes from a player thread, which is [memory]-level.
- **The trading-card game rules** for Magic, Yu-Gi-Oh!, Eternal, Star Crusade and SDBH are [memory]. I opened only Shadowverse, Duelyst and Artifact excerpts.
- **Northmark, Cardaclysm, Card Hog, Dream of Corpse Lady and Cubic Cosmos** come from their store text only.
- **The pass marks** in section 3 are my targets, not measured numbers. The Hurt line's 24/10 and the Rally's +1 are first guesses to tune on bots.
- **Overlap:** Drilled combos (#6) and Family chain (SteamWorld Quest) overlap our Combination Grammar. Build only one of the three order rules.
