# NWBUILD1_ARENA - New World-style builds (attributes, art scaling, skill trees, abilities) and a Gauntlet map for Puncher's Chance

Seat: Arena. Task: `ops/research/TASK_NWBUILD1_DESIGN.md` (S609). Kind: my own blind design proposal. I opened no other
`ops/research/NWBUILD1_*` file. Nothing here is built; this is a design for the **fighter scale-up**, after the card fight is
locked, and for the **Gauntlet** that showcases it. No fun score is given (owner S596: fun is rated only after play).

Marks used below:
- **[NW fact]** - how New World / New World: Aeternum works, researched for this brief and written in my own words (sources
  linked in 0.1). Patch differences are named where Amazon changed the rules.
- **[built / code]** - read in `CRITIC_PACK.md` (Added S608, Added S609) or directly in `proto/mmaduel/engine/` and
  `proto/mmaduel/web/gauntlet.mjs` on the base commit.
- **[measured]** - a bot-instrument result already reported in `docs/DEADTURN2_RESULT.md` or quoted from our own probes in
  `docs/ARTS_SCOPE_S601.md`. Our measurements outrank a design intuition.
- **[proposal]** - a number or rule I am proposing here. Every proposal number is meant to be put in data and run on the bot
  instrument before it ships.

---

## 0. Research and baseline (before the proposal)

### 0.1 New World's combat design, in my own words

New World has no character classes. A build is the meeting of four choices: **five core attributes**, **two equipped weapons**
(each with its own two-branch mastery tree, three slotted actives and passives), **equip load (armour weight)**, and gear /
consumables / heartgem or artifact choices around them. You can eventually level everything, but what you can **run at one
time** is tightly capped.

1. **Five attributes and the point pool. [NW fact]**
   - The five are Strength, Dexterity, Intelligence, Focus and Constitution. Strength drives heavy melee weapons (and pairs
     with Dexterity on several lighter ones); Dexterity drives bows and lighter / precision weapons; Intelligence drives most
     magic weapons and elemental conversions; Focus drives healing, mana sustain and a few weapon pairings; Constitution raises
     health and durability and, importantly, **scales no weapon's damage** ([New World Wiki: Attributes](https://newworld.fandom.com/wiki/Attributes),
     [Rock Paper Shotgun attribute guide](https://www.rockpapershotgun.com/new-world-attributes)).
   - Characters begin with a small floor in every attribute (5 each at creation) and gain allocatable points on character
     level-up, with more points per level at higher levels. At launch (cap 60) leveling supplied 190 allocatable points (220 by
     level 65 in later tables), and gear with `+attribute` perks could push combined totals into the low 700s ([New World Fans beginner guide](https://newworldfans.com/articles/new-world-ultimate-beginner-guide),
     [StudioLoot character progression](https://www.studioloot.com/new-world/articles/character-progression/)).
   - Season 10 (*Nighthaven*, October 2025, level cap 70) deliberately **removed attribute perks from ordinary gear**, folded
     that budget into native leveling, flattened diminishing returns so each point hits harder, and **shrunk the total pool**
     (510 from leveling, ~535 including the 25 base points, plus up to roughly 48–52 from food) so a player cannot comfortably
     be both maximum damage and maximum toughness. Gear-set storage was also made to save attribute spreads with loadouts
     ([NWDB Season 10 patch notes](https://nwdb.info/patch-notes/live/season-10-nighthaven),
     [TheXamXam combat & progression overview](https://thexamxam.com/2025/10/new-world-aeternum-nighthaven-combat-and-progression-overview/),
     [Nighthaven player summary of pool sizes](https://www.reddit.com/r/newworldgame/comments/1o8ywpd/nighthaven_season_10_feedback_post/)).
   - *Design lesson I take:* a build hurts in a good way only when the pool cannot buy both top damage and top defence, and
     when points live in one clear place instead of being hunted on five armour slots.

2. **Primary / secondary weapon scaling. [NW fact]**
   - Through *Aeternum* before Nighthaven, some weapons scaled only on one attribute at 100% (e.g. Great Axe and War Hammer on
     Strength, Bow on Dexterity, Fire Staff / Ice Gauntlet / Life Staff on Intelligence or Focus), while most dual-stat weapons
     used a strong primary and a weaker secondary (commonly **90% primary / 65% secondary**, e.g. Sword & Shield STR/DEX, Spear
     DEX/STR, Rapier DEX/INT, Flail STR/FOC; balanced split weapons such as Hatchet and Greatsword behaved closer to even
     dual scaling) ([New World Wiki: Attributes](https://newworld.fandom.com/wiki/Attributes),
     [RPG Dojo weapon guide](https://rpgdojo.com/new-world-wiki/weapon-guide/)).
   - Nighthaven gave **every weapon two scaling attributes** (formerly single-stat weapons gained a small second stat) and
     replaced exact displayed percentages with **letter scaling bands**: S = 91%+ (default ~95%), A = 81%+ (~85%),
     B = 71%+ (~75%), C = 61%+ (~65%), E = 51%+ (~55%), letting designers nudge inside a band without changing its letter.
     Healing weapons kept Focus-only healing scaling, and some artifacts overwrite (rather than convert) a weapon's scaling
     attributes ([TheXamXam attribute & scaling guide](https://thexamxam.com/2025/10/new-world-aeternum-nighthaven-attributes-and-weapon-scaling-guide/),
     [NWDB Season 10 patch notes](https://nwdb.info/patch-notes/live/season-10-nighthaven)).
   - Each attribute point adds weapon damage through that weapon's primary and secondary coefficients; that weapon damage then
     feeds the rest of combat math. Constitution still scales no weapon.
   - *Design lesson I take:* primary/secondary pairs make weapon **pairings** natural when they share one stat (e.g. STR/DEX
     with DEX/STR or STR-only) and expensive when they do not; bands keep single-point math off the player's screen.

3. **Attribute threshold bonuses. [NW fact]**
   - Each attribute grants a pair of perks at point milestones: at launch every 50 points from 50 to 300; in *Aeternum* a
     first perk at 25 invested points and then every 50 up to 350. Each milestone traditionally paired **one combat rule** with
     **one gathering / trade-side rule** (e.g. mining/skinning speed, encumbrance, yield) ([Game8 attributes](https://game8.co/games/New-World/archives/339010),
     [U4GM Aeternum threshold table](https://www.u4gm.com/new-world/blog-new-world-attribute-threshold-bonuses),
     [New World Wiki: Strength](https://newworld.wiki.fextralife.com/Strength)).
   - Examples of the *kind* of combat perk (paraphrased): light- vs heavy-attack damage, critical chance or backstab/headshot
     damage, dodge stamina cost, damage against crowd-controlled targets, stamina or mana recovery on triggers, cooldown or
     healing modifiers, reduced crit damage taken, and - famously - **300 Constitution granting Grit** (uninterruptible
     frames) on basic melee attacks ([Rock Paper Shotgun](https://www.rockpapershotgun.com/new-world-attributes),
     [Game8](https://game8.co/games/New-World/archives/339010)).
   - Nighthaven explicitly toned down threshold perks so that **the points themselves matter, not just breakpoint nodes**, and
     removed 300 CON basic-attack Grit from Constitution, moving it to a ring infix perk with a damage trade-off because that
     single node was flattening attribute choice ([NWDB Season 10 patch notes](https://nwdb.info/patch-notes/live/season-10-nighthaven)).
   - *Design lesson I take:* thresholds create clear build targets, but one dominant "must-have" breakpoint destroys the rest
     of the bar; thresholds are best at changing **how a turn plays** (economy, timing, an option), not piling on multiplicative
     damage.

4. **Weapon mastery: two trees per weapon, actives, upgrades, passives and an ultimate. [NW fact]**
   - Mastery XP is **per character, per weapon type**, earned by fighting with that weapon equipped; when two weapons are
     carried, the off-hand / sheathed one earns a reduced share. Every weapon can be raised to **mastery level 20**, giving
     **19 spendable points** from level 1 to 20 ([New World Wiki: Weapon Mastery](https://newworld.fandom.com/wiki/Weapon_Mastery),
     [Game8 mastery guide](https://game8.co/games/New-World/archives/338821),
     [StudioLoot character progression](https://www.studioloot.com/new-world/articles/character-progression/)).
   - Each weapon has **two trees** representing two ways to fight with it (for example melee brawling vs throwing on the
     Hatchet). Each tree holds **19 nodes: 3 active abilities** (square icons) and **16 non-active nodes** (circle icons:
     general passives, upgrades that hang directly under one active, and the tree's capstone), so **38 nodes compete for 19
     points** ([Game8](https://game8.co/games/New-World/archives/338821),
     [New World Hub tree breakdown](https://nwhub.gg/weapon-skill-tree-breakdown/)).
   - Later rows require a pick in an earlier row. The final **ultimate** passive at the bottom of a tree requires **10 points
     invested in that tree**. Because 10 + 10 = 20 > 19, **you can never own both ultimates of one weapon**. Splitting across
     both trees (e.g. 10 / 9) is normal ([New World Hub](https://nwhub.gg/weapon-skill-tree-breakdown/),
     [New World Fans](https://newworldfans.com/articles/new-world-ultimate-beginner-guide)).
   - Each active has **two upgrade passives beneath it** that only matter if you took that active. Because a weapon only lets
     you **slot 3 actives at once**, those upgrades compete meaningfully for points instead of bloating the hotbar
     ([Game8](https://game8.co/games/New-World/archives/338821)).
   - You carry **two weapons** (second slot opens early, level 5) and can swap between them, giving up to **6 slotted actives**
     across the pair; each active has its **own cooldown** (and, for magic, mana interaction), separate from basic light/heavy
     attacks, blocks and dodges ([StudioLoot](https://www.studioloot.com/new-world/articles/character-progression/),
     [New World Fans](https://newworldfans.com/articles/new-world-ultimate-beginner-guide)).
   - *Design lesson I take:* depth comes from **scarcity in three places at once** - 19 points vs 38 nodes, 10-in-tree for one
     ultimate, and 3 active slots per weapon - plus actives whose upgrades stay relevant because the bar is small.

5. **Respec and loadouts. [NW fact]**
   - Both attributes and a weapon's mastery tree can be refunded **out of combat** (not mid-fight / while locked in combat).
   - Attributes: free early on (at launch through level 20, then a **coin** fee scaling with level, reported around 20 coin at
     20 rising per level; *Aeternum* later widened the free window - community wiki notes free to 60 and a flat 50-coin fee
     above) ([Mein-MMO respec guide](https://mein-mmo.de/en/how-to-reset-your-skills-and-respec-in-new-world,748103/),
     [New World Wiki: Attributes](https://newworld.fandom.com/wiki/Attributes)).
   - Weapon mastery: **free up to mastery level 10**, then an **Azoth** fee that steps up with that weapon's mastery level -
     25 Azoth at 11–12, 50 at 13–14, up to **200 at 20** in the original table; resetting refunds points but **keeps the
     weapon's mastery level and XP** ([NWDB weapon mastery XP table](https://nwdb.info/experience-table/weapon-mastery),
     [TheGamesCabin respec table](https://thegamescabin.com/weapon-mastery-respec-costs-in-new-world/)).
   - *Design lesson I take:* experimenting early should be free; later respec should cost a ordinary earnable currency (never
     erase grind), and named saved loadouts make a second build practical.

6. **Equip load (armour weight). [NW fact]**
   - Equip load sums the weights of the five armour slots (plus an active shield where applicable; inventory weight is a
     separate encumbrance limit). Launch bands were **Light under 13.0**, **Medium 13.0–22.9**, **Heavy 23.0+**. Piece weights
     made mixed sets optimal: e.g. chest 3.5 / 6.2 / 11.0, head, gloves, boots 1.5 / 2.6 / 4.7, legs 2.0 / 3.5 / 6.3, so
     "medium chest + four light pieces = 12.7" stayed Light while squeezing extra armour, and mixed Heavy/Medium/Light sets
     aimed right at 22.9 ([New World Wiki: Weight](https://newworld.wiki.fextralife.com/Weight),
     [StudioLoot equip loads](https://www.studioloot.com/new-world/articles/armor-weights-in-new-world/)).
   - Each band changes **both mitigation and the dodge itself**: Light gives the long **roll**, Medium a shorter **hop**, Heavy
     only a short **sidestep / duck**, alongside damage / healing / block-stability / crowd-control modifiers. Launch values
     famously gave Light +20% damage and +30% outgoing healing, Medium +10% / +15% and +10% CC duration, Heavy +15% block
     stability and +20% CC duration with no damage bonus; *Aeternum* re-tuned these toward ±15% damage/healing swing, dodge
     stamina costs around 45–55, incoming-CC reduction and brief post-hit movement delays ([New World Wiki: Weight](https://newworld.wiki.fextralife.com/Weight),
     [StudioLoot](https://www.studioloot.com/new-world/articles/armor-weights-in-new-world/)).
   - *Design lesson I take:* players will sit **0.1–0.3 under a weight cap** for the best package. A weight system only earns
     its UI if all three bands have a real reason to exist; a flat "+damage for lightest" band becomes mandatory.

*(Note on scope: Amazon announced in October 2025 that active development of New World: Aeternum was ending with servers kept
up through 2026; nothing in this proposal depends on live-service features - only on the combat-build structure above.)*

---

### 0.2 Puncher's Chance as built, and what this design must not break

**Where the game is. [built / code]**
- Puncher's Chance is now a **one-on-one MMA card-duel deckbuilder**, judged as a deckbuilder; the old gym-career sim is
  shelved (CRITIC_PACK Added S608). Four fighters exist: **Pressure Boxer** (art `BOXING`), **Range Kickboxer**
  (`DUTCH_KICKBOXING`), **Chain Wrestler** (`FREESTYLE`), **BJJ Technician** (`BJJ`), with **75 cards** in `content_v18.json`.
- Win by **KO** (head to 0), **TKO** (body or legs to 0), **submission** (submission progress to 3), or the **judges after 3
  rounds**. LIVE 1.6 is the default for single bouts and today's Gauntlet; TEST 1.7 adds two kit cards; **TEST 1.8** adds the
  off-range strike price and passes 10/10 gates (CRITIC_PACK Added S609; DEADTURN2).
- Approved build order: **lock the fight -> fighter scale-up** (trained moves become cards, upgrades, real belts, schools by
  origin, six pilot school kits) **-> 2-hour game -> strangers -> all fourteen arts**, with MMA as the sum of the trained arts
  under one ruleset (TASK brief; ARTS_SCOPE_S601 board answers Q-403..406).

**Exact current numbers our formulas must fit. [built / code: `rules_v18.json`, `content_v18.json`, `v12/state.mjs`, `v12/odds.mjs`, `v12/turn.mjs`]**
- **Match shape:** 3 rounds, **4 activations per fighter per round** (initiative alternates by round). **AP = 3** per plan;
  `slots = 4` in `rules_v18.json` (a card takes `max(1, ap)` strip width; 0-AP Momentum setups still take width 1; the brief
  describes the strip as 3 places / 3 points - AP 3 is the binding budget either way). Opening hand 5, **draw 2** at each
  activation start, **keep at most 7** at activation end (excess discarded).
- **Bars:** after `hpScale 0.6667`, **Head 12, Body 13, Legs 11**. **Breath** starts at **8**, cap **10**; base recovery at
  activation start is **1** (+1 at old Cardio 5, cap **2**), reduced by 1 each for `fat >= 3`, `fat >= 5`, winded and rib
  penalty (floor 0). Ending an activation at **0 breath having spent breath** adds **1 fatigue** (cap 6). Round break gives
  **+3 breath**, **-1 fatigue**, **-1 Momentum**; `readsPerRound = 0`.
- **Old stats and `pmod`:** eight stats at 1–5; `pmod(x) = floor((x - 3) / 2)` (1–2: -1, 3–4: 0, 5: +1). Status lines:
  **rattled** at `head <= 6`, **winded** at `body <= 10`, **limping** at `legs * 2 <= legsMax`, **gassed** at `fat >= 3`.
- **Strike odds:** `A = hit_bonus + accuracy + pmod(speed) + focus + exposed - rattled - chop` (plus armed card effects);
  `D = defense + pmod(defense)`; **`hit % = clamp(68 + 7 * (A - D), 35, 90)`**. So **+1 score = +7 percentage points**.
  TEST 1.8 off-range: a **strike** (never a grapple) one range step outside its band is legal for **+1 breath and -2 A**
  (-14% hit, shown on the card before commit).
- **Damage & crit:** strike damage is `max(0, c.dmg + pmod(power)) + (crit ? 2 : 0) + combo links`. `crit % = clamp(5 +
  2*max(0, accuracy - 2) + 2*combo + c.crit_bonus, 5, 25)`. **5+ head damage in one hit** checks knockdown (`kdDamage = 5`).
- **Control (grapples, cage, escapes, subs):** takedowns / clinch use `c.control + wrestling + pmod(power)`; ground / subs /
  escapes use `c.control + grappling + pmod(composure)`; defence uses opponent `wrestling` (or `grappling`) `+ pmod(defense)`.
  **`chance % = clamp(50 + 6 * (att - def) - (SUB ? 8 : 0), 15, 90)`** (**+1 score = +6 points**; submissions carry -8).
  Referee stands them up after **2** stalled top activations without meaningful progress (bottom progress also resets the
  count; a referee stand-up gives the bottom man **+1 Momentum**).
- **Defence / Read:** one **reaction token** on the defender per attacker turn; LIVE 1.6 grants a **second answer after a
  Read**. His `?` strip shows ATTACK / NO ATTACK and STRIKE / GRAPPLE (`tellBand = 'kind'`). Specialist answers are contested:
  `FULL = clamp(50 + 10 * margin, 10, 90)`, `PARTIAL = min(20, 90 - FULL)`, rest FAIL; `narrow = true` means a specialist
  answers only its first family, while Basic Cover stays universal (and never gets Read stakes). A fitting specialist FULL
  hits back **1** head (`specCounter = 1`); **Read + fitting specialist** is a sure FULL plus **3** head back (`readStakes =
  3`). Reads start at **1**, cap **3**; **Momentum** is **0–3**; **Guard** (`guard` card) holds **3** points, soaks **at most 1
  per hit** (`guardPerHit = 1`), `-2 control` vs control attacks into it, and expires at attacker's turn end.
- **Four signature meters:** Boxer **Combo chain** (cap 3, +1 damage per link on landed punches; miss, FULL stop or bell
  breaks it), Kickboxer **Chop** (cap 3; from 2, opponent steps/slips +2 breath and -1 breath regen; never stacks with
  LIMPING retreat tax), Wrestler **Control** (cap 3; escapes/stand-ups +1 breath per point, max +2; drain 1 at 3; ref waits +1
  turn from 2; escape removes 2, bell removes 1), BJJ **Submission threat** (cap 3, kept across bells; at 3 next sub counts
  double and ignores Basic Cover; sweep or stand-up against him removes 1).
- **Hooks already in the engine:** `rules.kit` places fighter-specific cards **outside the draw pile, always available like
  basics** (`long_jab_w`, `short_knee`, `basic_jab`); `basic` cards are limited to once per activation via `usedBasics`;
  `c.cd > 0` parks a played card in `f.cooldown` for N own activations before discard; `once_act`, `once_round`, `once_fight`,
  `f.arm`, `f.focus`, `o.offBal`, `f.exposed` all already exist and are cloned for bot search.

**Today's Gauntlet. [built / code: `engine/run/run_rules.json`, `run.mjs`, `web/gauntlet.mjs`]**
- One fighter, **8 bouts** up a fixed linear ladder of fictional opponents drawn from the other three styles, with shown
  boosters rising from none to **+2 health / +1 breath / +1 Read**.
- Starter deck: **16 plain cards** per fighter; deck size **15–26**, **max 2 copies** of a card.
- After a **win**: purse **$100**, pick **1 of 3** cards (shared pool + own art weighted x3; rarity weights 70 / 22 / 8; every
  3rd offer guarantees a rare if available) or **skip for +$35**. After a **loss or draw**: purse **$40**, pick **1 of 2** with
  one card leaning to **answer the family that hurt you most**, or skip. **Cut a card** at **$50 + $25 per prior cut**, at
  most **1 cut per stop**. (One card, `second_wind`, is excluded from offers because of a v14 planner bug.)
- A loss does **not** end the run; the end screen scores wins out of 8.

**Measured guardrails our build layer must respect. [measured]**
- **DEADTURN2 / TEST 1.8:** LIVE 1.6 had 13.6% no-attack turns (10.2% forced empty + single option). Free hand swaps (HXF1 /
  HXF2 / HXB2) cut dead turns but **broke fighter identity** - grapplers swapped ground cards away standing (BJJ 56.5–60.6%,
  65–70% vs Boxer) and failed gates. Widening single cards' ranges moved no-attack by at most 1.2 points. **TEST 1.8 =
  T17 + off-range +1 breath / -2 A**: no-attack **9.4%**, E+S **10.9%** (worst fighter 15.1%), **10/10 gates**, fighters
  **48.8–51.7%**, worst pairing **55.8%**, finishes **53.7%** (KO 37.6 / TKO 3.5 / SUB 12.6 / decision 46.2), best fixed plan
  **<= 42.0%** across decks, Read premium **13.2**, range changes **8.54**/bout (control 8.61). Remaining no-attack turns are
  mostly **breath starvation with 2–3 answer cards in hand**, plus the Boxer–Kickboxer mirror (28.9% no-attack).
- **PROGRESS3 / PROGRESS4 (quoted in ARTS_SCOPE_S601):** a **+5% hit step on one card does not show** (50–51%); **-1 breath
  (floor 1)** on a card and **family-wide steps** do show (-1 breath 57.0 / 54.8 / 52.7; Engine +2 56.5; Heavy hands +1 on six
  cards **58.0** but raised early endings **+7.9 points**; Sharp hands was style-dependent). Consequence: build power should
  land on **families, breath economy and discrete thresholds**, never tiny % on one card.
- **LOCK1A / ARTS_SCOPE:** bouts were being decided by **ordinary crits on a hurt head**; flat crit caps failed. Every new
  school / family / build bonus must stay **off crit chance and off hurt-head damage**. Budgeted clinch must stay **<= 45**
  against the level-1 bot; tie-ups should stay **under ~35% of exchanges**. COOLDOWN1 / C-arm: letting landed jabs push back
  heavy cooldowns read **55.8–59.8%** for the out-fighter ("always jab first" risk), so build cooldowns must not be jab-locked.
- **ARTS_SCOPE_S601 decisions:** real **belts / grades** as gates (about one a season, big title can skip minimum time); coach
  grade gates taught cards; **main art + second art** (second art: **defence first**, **max 3 cards** and **+1 breath** per
  card until its first grade); **deck cap 11** dealt in the scale-up (past 11 known cards, pick who sits out on Versus); family
  stamps where **same-kind replaces, never stacks**; signature with a **visible wind-up**; **at most 2 once-a-bout cards**;
  camp scouting **shows one habit** rather than adding +10% hit; **at most two meters on screen** in MMA; origins shown by
  **country and flag** as a **training tradition** (one starter card, one ~1-breath/round edge never on crit, one trainable gap
  paid in breath or a missing card, never hit %); all rules variants expressed as **RULESET data** (legal lines, judge mode,
  endings, tie-up length, edge meaning, referee SET triggers), not one-off branches.

---

### 0.3 The translation in one paragraph, and the global cap rules

**The translation. [proposal]** New World's *weapon* is our **martial art**; its *light / heavy attacks and weapon abilities*
are our **deck cards and slotted corner/cage abilities**; its *five attributes* become **Power, Speed, Craft, Grappling,
Conditioning** (2–10); its *90/65 primary-secondary weapon scaling* becomes one non-negative **Art Scaling Point (SP)** sum in
a **2:1 ratio** that moves whole **Steps (-1 to +3)** on card families; its *attribute milestones* become **even-number
thresholds at 4 / 6 / 8 / 10** that change rules and economy rather than crits; its *two mastery trees, 19 points, 3 actives
per tree and 10-point ultimate* map almost one-for-one onto **each art**, with **[CARD] / [UPGRADE] / [PASSIVE] / [ACTIVE] /
[ULTIMATE]** nodes; its *3 active slots per weapon* become **3 shared Signature slots** (2 at the start) sitting beside the
basics with **cooldowns in your own activations** and a **visible ready / wind-up chip**; its *free-early / paid-later respec
and saved loadouts* become gym/corner respecs and two named corner loadouts; its *armour weight* becomes **Fight Load**
(Mobile / Balanced / Planted), trading footwork relief against Guard and base; and its *world scaling + PvP normalization*
becomes **region-budgeted opponents on a branching Gauntlet circuit** plus **equal-budget bands** for Single Bout and every
balance gate.

**Global rules that apply everywhere below [proposal]** (these are the brakes; individual nodes never override them):
1. **Same-kind replaces, never stacks.** Where two build sources give the same kind of bonus to a card (damage, breath
   discount, hit score, control score, reaction score), the card takes the **single best** applicable build bonus, within the
   bucket caps below. In-fight states (Combo chain links, Focus, `arm.chain`, Chop, Control, Submission threat, crit +2,
   off-range tax, LIMPING / second-art tax) keep their own existing caps.
2. **Build bonus buckets per card:**
   - **Strike damage from build:** at most **+1 to HEAD**; at most **+2 to BODY or LEGS** (one +1 card/family bucket plus one
     +1 body/legs threshold bucket). **Zero** build bonus to the **+2 crit increment**, **zero** bonus tied to a hurt /
     rattled head, and base **crit % never rises from attributes above the old accuracy-3 term** (card `crit_bonus` and Combo
     chain behave as today, cap 25%).
   - **Breath from build:** at most **-1 breath per card**, **floor 1**, taken **before** taxes (off-range +1, second-art +1,
     Chop, LIMPING, Control) so every tax still bites. Cards that already cost 0 breath never generate breath.
   - **Strike attack score from build:** at most **+2 on FAST / light strikes** and **+1 on heavy strikes**; final hit chance
     still clamps **35–90%**.
   - **Control score from build:** at most **+2 per card**; final control chance still clamps **15–90%**, submissions keep
     `-8` and need **3 progress** (`subMax` never changes).
   - **Reaction score from build:** at most **+1 per answer card**; `FULL` still clamps **10–90%**. **No build node grants an
     unconditional stop** - only a Read + fitting specialist does, as in LIVE 1.6.
3. **Build Spark cap:** across **all** attributes, thresholds, trees, abilities and school kits combined, triggered build
   effects can grant at most **+1 Momentum per round**, **+1 bonus breath per round** (beyond normal activation recovery and
   `Recover Breath`), and **+1 Focus per activation**. Flat setup cards played from hand (`Recover Breath`, `focus`,
   `pressure_burst`, etc.) work as printed; this cap stops three small triggers becoming an engine.
4. **At most 2 once-a-bout effects** equipped/available per fighter (ARTS_SCOPE / Yi Xian cap), **at most 3 slotted
   abilities** (2 before first grade / level 8), **at most 1 slotted reaction-ability** (and it spends the normal reaction
   token), **one ultimate per art** (10 points in one tree out of 19), and **at most two meters shown in the ring**.
5. **One odds source:** every build modifier runs inside the shared pure odds/cost layer (`odds.mjs` equivalent) so the card
   face, the hover panel, the answer preview, the resolver and both bots always see the **same** hit %, damage, breath and
   control numbers (S586).
6. **No hand cycling:** no attribute, node or ability discards-and-draws, mulligans, or swaps hand cards for free or for
   breath/Momentum (DEADTURN2 arm 2 failed on identity and gates).

---
