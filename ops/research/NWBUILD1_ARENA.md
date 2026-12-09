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

## 1. Attributes

**Five attributes, each from 2 (floor) to 10 (hard cap). [proposal]** We replace the eight 1–5 roster stats with five
player-allocated attributes. The eight old numbers are not kept as a second hidden sheet: the engine reads the five attributes
through one grade table plus the art-scaling formula in section 2.

| Attribute | What it is in the corner's words | What it does directly in a card fight | Old stats it replaces |
|---|---|---|---|
| **Power** | Sitting down on shots; hip and frame strength | Feeds heavy-strike damage through art SP; adds `pmod(grade)` to **takedown / clinch** control; thresholds reward cage cutting, body/leg digging and close-range heavies | `power` (and the strength half of `wrestling`) |
| **Speed** | Feet, hand speed, entries and exits | Adds `pmod(grade)` to every strike's attack score, `CAGE` attacks and clinch breaks; is the stat behind **EVADE / PARRY / FRAME** answers; thresholds improve lead steps, off-range reach and fast-strike rhythm | `speed` (and the evasion half of `defense`) |
| **Craft** | Shot placement, guard discipline, reading him, calm under fire | `grade` is strike **accuracy**; `grade + pmod(grade)` is **defence score** against strikes; `pmod(grade)` backs grapple defence, reactions and **ground / submission / escape** attacks; thresholds feed Reads and specialist counters | `accuracy`, `composure`, and the guard/reading half of `defense` |
| **Grappling** | Wrestling, grips, guard, passing, locks and escapes | `grade` is both **wrestling** and **grappling** base in control attack and defence (art SP and Power/Craft separate a wrestler from a guard player); stat behind **SPRAWL / CLINCH_DEFENSE / GROUND_ESCAPE** answers and Basic Cover vs grapples | `wrestling`, `grappling` |
| **Conditioning** | Lungs, trunk, chin, round-three pace | `grade` is **cardio** (activation breath recovery); thresholds add opening/recovery breath, health on all three zones, round-break recovery and Guard depth. **Scales no art's damage or control through SP** (our Constitution) | `cardio`, plus chin/body/leg durability |

### 1.1 One grade table (`BAND`) [proposal]

For any attribute `X` in `2..10`:
`BAND(X) = clamp(floor(X / 2), 1, 5)` and `pmod(g) = floor((g - 3) / 2)` (unchanged from `state.mjs`).

| Attribute value X | 2–3 | 4–5 | 6–7 | 8–9 | 10 |
|---|---:|---:|---:|---:|---:|
| `BAND(X)` (old 1–5 scale) | 1 | 2 | 3 | 4 | 5 |
| `pmod(BAND(X))` | -1 | -1 | 0 | 0 | +1 |
| **Threshold unlocked** | none (2 is the floor) | **4** | **6** | **8** | **10** |

Why even thresholds: every even number both raises the old-scale grade **and** lights one named threshold pip, while odd
numbers still move Art Scaling Points (section 2) toward the next Step. Nothing is a dead point, yet the player only ever
reads **four pips per bar**, not ten tiny percentage lines.

Substitutions in the existing odds functions [proposal]:
- `attackScore`: replace `s.accuracy + pmod(s.speed)` with `BAND(Craft) + pmod(BAND(Speed))`, then add the card's **build hit
  bonus** from section 2 / 3 (bucket cap +2 FAST, +1 heavy). Existing `focus`, `exposed`, `rattled`, `chop`, armed card
  effects and `rangeCost` penalty stay as written.
- `defenseScore`: `BAND(Craft) + pmod(BAND(Craft))` (range 0–2 at Craft 2–3 up to 6 at Craft 10, same span as old defence).
- `critChance`: use `min(3, BAND(Craft))` in place of `s.accuracy`:
  `clamp(5 + 2 * max(0, min(3, BAND(Craft)) - 2) + 2 * combo + c.crit_bonus, 5, 25)`.
  **Attributes never raise base crit chance past the old accuracy-3 baseline** (LOCK1A guardrail).
- `ctrlAtt`: takedown / clinch uses `c.control + BAND(Grappling) + pmod(BAND(Power))`; ground / sub / escape / standup /
  follow uses `c.control + BAND(Grappling) + pmod(BAND(Craft))`; `CAGE` uses `c.control + BAND(Speed) +
  pmod(BAND(Power))`; clinch break uses `c.clinch_break + BAND(Grappling) + pmod(BAND(Speed))` — **plus** the card's build
  control bonus (cap +2, section 2).
- `ctrlDef`: `BAND(Grappling) + pmod(BAND(Craft))` (knockdown count vs `STANDUP` stays a flat 2; `CAGE` defence uses
  `BAND(Speed) + pmod(BAND(Craft))`).
- `reactionScore`: `RSTAT` reads `defense -> Craft`, `speed -> Speed`, `wrestling -> Grappling`, `grappling -> Grappling`
  through `BAND(...)`, and `pmod(d.s.defense)` becomes `pmod(BAND(Craft))`; then add at most **+1 build reaction bonus**.
  `blockFull` uses `BAND(Craft)` in place of `s.defense`.
- `recovery(st, f)`: `min(recCap, recBase + (BAND(Conditioning) >= 4 ? recCardio5 : 0))` minus the existing fatigue / winded /
  rib penalties. So Conditioning **8–9** reaches today's Cardio-5 recovery (+1, cap 2); Conditioning **10** pays through its
  threshold, not a third recovery point.
- Basic shared/fundamental strikes that belong to no art (`basic_jab`, `long_jab_w`, `short_knee` when loaned as a basic,
  `ground_strike_basic`, `basic_upkick`) take **no SP Step**; they use only `BAND(Craft) / BAND(Speed)` above, so trained art
  cards are what attributes specialize.

### 1.2 Threshold bonuses (all twenty) [proposal]

Every threshold obeys the section 0.3 caps: same-kind replaces, Build Spark limits (+1 Momentum / round and +1 Focus /
activation from triggers across the whole build), no crit boost, no sure stop without a Read, FULL clamp 90%.

| Attr | 4 | 6 | 8 | 10 |
|---|---|---|---|---|
| **Power** | **Heavy frame:** your `CAGE` cards (`cage_cut`) and clinch breaks get **+1 control score** (within the +2 build control cap). | **Dig the trunk & legs:** your **heavy strikes** (printed `dmg >= 3`) aimed at **BODY or LEGS** deal **+1 damage** (zone-threshold bucket: HEAD gets 0 from this; BODY/LEGS build total <= +2). Aims at the under-used TKO route (3.5% today), not faster head KOs. | **Pocket presence:** **once a round**, when you land a heavy strike at **CLOSE or in CLINCH**, gain **+1 Momentum** (Build Spark cap; `momMax` 3). | **Break their wind:** **once a round**, your first heavy strike against an opponent who is **winded, limping or pinned on the cage** (`CAGE_PRESSURE 3`) costs **-1 breath** (floor 1; replaces other build discounts). **Never triggered by rattled / low head**, and adds no damage. |
| **Speed** | **Lead step:** **once a round**, a `MOVE` card placed in **slot 1** of your strip costs **0 AP** (still takes its 1 strip place and pays normal breath, LIMPING, Chop and cage legality). | **Long measure:** your TEST 1.8 off-range strike penalty is **-1 attack score (-7% hit)** instead of **-2 (-14%)**. Off-range still costs **+1 breath** and never applies to grapples or two steps out. | **Hand first:** **once per activation**, if your **first strike of the activation is FAST and lands**, gain **Focus +1** (+1 attack score on your next strike this activation; Build Spark cap; cleared at turn end as normal `focus`). | **Blitz** *(once a bout; counts toward the 2 once-a-bout cap)*: toggle before committing a strip for **+1 AP** that activation (4 AP total; strip places unchanged). Your committed strip carries a visible **BLITZ** tag before he picks his answer. |
| **Craft** | **Tape study:** playing `Study Him` (or `read_the_tape`) also pins his **most-committed attack family so far this bout** on the Read panel (display only; Reads still cap 3; no hit % bonus). | **Sharp eyes:** start each bout with **2 Reads** instead of 1 (`reads0 + 1`; `readsMax` stays **3**). | **Counterfit:** when your fitting specialist scores a FULL stop **without** a Read, its counter hit is **2 head** instead of 1 (`specCounter`). With a Read it stays **3** (`readStakes`), never 4; Basic Cover never gets either. | **Corner notebook:** at each round break gain **+1 Read** (`readsPerRound` 0 -> 1 for you, cap **3**). |
| **Grappling** | **Frames & underhooks:** your `SPRAWL`, `FRAME` and `GROUND_ESCAPE` answers (`sprawl`, `underhook_frame`, `frame_and_circle`, `hip_escape_reaction`) get **+1 reaction score** (build reaction cap +1; FULL <= 90%). | **Mat habit:** the **first** `GROUND`, `ESCAPE` or `STANDUP` card you commit each round costs **-1 breath** (floor 1; replaces other build discounts; Control / second-art taxes apply after). | **Chain instinct:** **once per activation**, when your `TAKEDOWN`, `GROUND` or `FOLLOW` card **fails its contest** (and was not FULL-stopped), set `arm.chain = max(arm.chain, 1)` (+1 control on your next grapple this activation; replaces rather than adds to `chain_drive`; cleared at turn end). | **Positional pay:** **once a round**, when you move to a strictly more dominant ground `RANK` (a pass up the ladder, back take, or completed sweep), gain **+1 Momentum** (Build Spark cap; `momMax` 3). |
| **Conditioning** | **Roadwork:** start each bout with **9 breath** instead of 8 (`sta0 + 1`, cap 10), and a played `recover_breath` card restores **+1 extra breath** beyond its printed amount (fatigue -1 unchanged). | **Good chin & trunk:** **+2 Head, +2 Body, +2 Legs** maximum and starting health (12 / 13 / 11 -> **14 / 15 / 13**). Status lines keep their **damage-taken** distances: rattled at `head <= headMax - 6`, winded at `body <= bodyMax - 3`, limping at `legs * 2 <= legsMax`. Single-hit knockdown stays **5**. | **Between-rounds tank:** round breaks restore **+4 breath** (instead of +3) and clear **2 fatigue** (instead of 1). Momentum -1 at the bell unchanged. | **Second lungs:** your `guard` answer holds **4** points instead of 3 (`guardPerHit` stays **1**, expires at turn end as today), and the **first time each bout** you would gain fatigue from ending an activation on 0 breath, that 1 fatigue is ignored. |

Deliberate omissions: **no** threshold adds strip places permanently, draw count, reaction tokens, hand cycling, crit chance,
submission progress per hit, or hurt-head damage. AP beyond 3 exists only on **Speed 10 Blitz** (once a bout, telegraphed),
**Speed 4** (only by spending slot 1 on a MOVE), or already-measured setup cards.

### 1.3 Points per win, per level and per belt; caps [proposal]

Two currencies stay strictly separate so neither inflates the other:
- **Attribute Points (AttrP)** come from **fighter levels** only (plus the starting spread). Hard cap: **20 allocatable
  points** above the five 2s (**30 total** across five bars, each **<= 10**).
- **Art Mastery Points (MP)** come from **per-art mastery ranks and real belt gates** (section 3): **19 tree points per art**.
  Belts never add AttrP beyond the 20 cap.

**Starting spread (fighter creation / walk-in):** all five at **2**, plus **6 AttrP** to place immediately (**16 total**).
Respec is free at this stage (1.4).

**Bout XP -> Levels 2..15 (+1 AttrP each level = +14; 6 + 14 = 20):**

| Result in a scored bout | Fighter XP | Notes |
|---|---:|---|
| Win by decision | **100** | + purse and normal card offer |
| Win by KO / TKO / SUB | **125** | finish bonus +25; never extra AttrP directly |
| Draw | **70** | counts as non-win for card offers, as today |
| Close loss (loses by <= 2 judge points, or stopped in round 3 after winning >= 1 round) | **60** | softens a hard-luck night without paying losing as much as winning |
| Other loss | **40** | still advances; loss offer leans to an answer (existing `lossAnswer`) |
| Sparring event on the map | **20** | **once per sparring stop** (section 6); repeatable grinding gives 0 XP |

- **XP to reach next level from level `L`:** `60 + 20 * L` (L1->2: **80**, L2->3: **100**, L3->4: **120**, ..., L14->15:
  **340**). Total L1->15 = **2,940 XP**, i.e. roughly **24 finishing wins** or **28–32 mixed bouts** (about **3 Gauntlet
  circuits**, or one career season).
- **Anti-farm rule:** a bout against an opponent whose budget band is **two or more bands below yours** pays **half XP**
  (rounded down, minimum 20). Map routes are forward-only (section 6), and Single Bout exhibitions pay **0 XP** unless booked
  as a scored match.
- **On level-up:** +1 AttrP, land on **Build** with the bar's next pip / SP change shown `was -> now` and **NEW** on any newly
  reachable threshold (S544 / S545 flow).

**Real belts / grades (ARTS_SCOPE decision "Yes, real belts"):**
- Each art has five grades on one data ladder per tradition (e.g. BJJ white / blue / purple / brown / black; Judo kyu grades
  into dan ranks; Sambo & wrestling / boxing / Thai / kickboxing mapped to novice / open / regional / national / world-class
  grades, about one grade a season, a major title skipping the minimum-time wait as IBJJF allows).
- **Main art first grade** (at mastery rank 5 + its grade bout/tournament): **+1 MP**, opens **3rd Signature slot** (with
  level 8 as the alternate early opener), and marks that art's **Ultimate eligibility** once rank & points allow.
- **Second art first grade:** **removes** that art's **+1 breath tax** and **3-card deck limit** (ARTS_SCOPE main + supporting
  clan rule) and awards **+1 MP** in it; its SP always used its own attribute pair from day one (no third hidden tax).
- Higher grades award **+1 MP** (inside the 19-point cap), open higher **coach-grade** nodes, and serve as gates on deep map
  venues. They never push total AttrP past 20.

**Point budgets by band (used by map opponents, Single Bout normalization and bot gates):**

| Band | Fighter level | Allocatable AttrP (total across bars) | Typical main-art rank | Example legal spread |
|---|---|---:|---:|---|
| **Club** | 1–4 | **6** (16) | 1–4 | Boxer starter: Power 4 / Speed 4 / Craft 4 / Grappling 2 / Conditioning 2 |
| **Regional** | 5–9 | **11** (21) | 5–9 | Power 6 / Speed 5 / Craft 5 / Grappling 2 / Conditioning 3 |
| **National** | 10–13 | **16** (26) | 10–14 | Power 8 / Speed 5 / Craft 7 / Grappling 2 / Conditioning 4 |
| **Title** | 14–15 | **20** (30) | 15–20 | Power 10 / Craft 8 / Grappling 6 / Conditioning 4 / Speed 2 |

**Four roster archetypes as calibration presets [proposal]:** each current fighter gets a Club starter (sum 16) and a Title
preset (sum 30). Before any player allocation is enabled, the Title presets are run against today's stock LIVE 1.6 / TEST 1.8
sheets on the 10-gate instrument (target: each preset **45–55%**, pairings **40–60%**, early endings within **±5** points).
Starting drafts to calibrate (not exempt from measurement):

| Fighter | Club starter (sum 16) | Title preset draft (sum 30) | What the preset keeps giving up |
|---|---|---|---|
| Pressure Boxer | Power 4 / Speed 4 / Craft 4 / Grappling 2 / Cond 2 | Power 8 / Speed 6 / Craft 8 / Grappling 2 / Cond 6 | Grappling 2 (`BAND` 1 mat defence); no Conditioning 8 bell bonus |
| Range Kickboxer | Power 3 / Speed 4 / Craft 3 / Grappling 2 / Cond 4 | Power 6 / Speed 8 / Craft 6 / Grappling 3 / Cond 7 | Craft 6 (defence grade 3), Grappling 3; relies on range & Chop |
| Chain Wrestler | Power 3 / Speed 2 / Craft 3 / Grappling 5 / Cond 3 | Power 6 / Speed 4 / Craft 5 / Grappling 10 / Cond 5 | Craft 5, Cond 5 (no +HP at 6); hands stay basic |
| BJJ Technician | Power 2 / Speed 2 / Craft 4 / Grappling 5 / Cond 3 | Power 3 / Speed 3 / Craft 8 / Grappling 10 / Cond 6 | Power 3 / Speed 3 on feet; loses stand-up-only exchanges |

### 1.4 Attribute loops and caps (summary for section 1)

- **Win -> XP -> level -> AttrP -> stronger families / thresholds -> more wins.** Caps: **15 levels / 20 AttrP / 10 per bar**,
  rising XP curve, half XP vs far-weaker bands, map opponents built at their region's budget, and equal-budget bands for
  competitive / instrument bouts. Losses still give 40–60 XP so a losing fighter is never hard-stuck, but winning pays ~2x.
- **Chase even pips -> thresholds -> rule edges.** Caps: four pips per attribute; reaching **10** costs 8 of 20 points and
  forces real gaps elsewhere (you can only ever reach **two 10s** by leaving three bars at 2 / 2 / 4 or 2 / 3 / 5); dominant
  single nodes are barred by bucket caps and tested pairwise on the instrument (no single threshold may add > +6 win points
  alone at equal total points).
- **Body/leg & ride thresholds -> opponent breath tax -> more control.** Caps: Chop / LIMPING non-stacking kept, Control cap 3
  & escape tax cap +2 kept, `ribPen` expires each turn, Power 10 never keys off head damage, Build Spark +1 Momentum/round.

---

## 2. "Weapons" = the arts: primary / secondary attributes and card scaling

In New World you feel your attribute spread **through the weapon in your hands**. Here you feel it **through the art your cards
come from**. Each art names **one primary** and **one secondary** attribute (2:1 weight). Conditioning scales **no art**, just
as Constitution scales no weapon; dumping Conditioning is always the price of maximum offence.

### 2.1 Attribute pair per art [proposal]

The four live arts come first; the rest follow ARTS_SCOPE_S601's shared skeleton and fourteen-art order after the 2-hour
build. Arts that share a pair are natural stablemates (as Sword/Hatchet or Rapier/Musket were in New World); their **trees,
one bent rule and card pools**, not arbitrary stat twists, make them fight differently.

| Art | Primary (x2) | Secondary (x1) | What the pair says in the ring | Natural stablemates (share >= 1 stat) |
|---|---|---|---|---|
| **Boxing** (live: Pressure Boxer) | **Power** | **Craft** | Heavy, well-placed hands; counters off guard discipline | Muay Thai / Sambo / Lethwei (Power); BJJ / Karate (Craft) |
| **Dutch Kickboxing** (live: Range Kickboxer) | **Speed** | **Power** | Bounce, combination pace into low kicks and the right hand | Boxing / Lethwei / Sambo (Power); TKD / Karate / Sanda (Speed) |
| **Freestyle / Folkstyle Wrestling** (live: Chain Wrestler) | **Grappling** | **Power** | Mat skill first, horsepower to finish the shot and ride | BJJ / Judo / Sanda (Grappling); Muay Thai / Sambo / Boxing (Power) |
| **BJJ** (live: BJJ Technician) | **Grappling** | **Craft** | Guard, passes and locks built on position plus calm precision | Wrestling / Judo / Sanda (Grappling); Boxing / Karate (Craft) |
| **Muay Thai** | **Power** | **Grappling** | Inside tie-up, knees, elbows and body kicks off strong posture | Boxing / Lethwei (Power); Wrestling / BJJ / Judo (Grappling) |
| **Judo** | **Grappling** | **Speed** | Grip, off-balance timing and footwork into the throw | Wrestling / BJJ / Muay Thai (Grappling); TKD / Karate (Speed) |
| **Sambo** | **Power** | **Grappling** | Explosive pickup throws straight into leg entanglements | Boxing / Lethwei (Power); Wrestling / BJJ / Judo (Grappling) |
| **Karate** | **Craft** | **Speed** | Distance judgment, clean entry, counter timing | Boxing / BJJ (Craft); TKD / Kickboxing (Speed) |
| **Taekwondo** | **Speed** | **Craft** | Chamber, long kicking lanes and counter kicks | Kickboxing / Sanda / Judo (Speed); Karate / Boxing / BJJ (Craft) |
| **Sanda** | **Speed** | **Grappling** | Fast kicks into kick-catches, throws and edge pressure | Kickboxing / TKD / Judo (Speed); Wrestling / BJJ (Grappling) |
| **Lethwei** (judged / WLC rules) | **Power** | **Speed** | Relentless close pressure, clinch head position, cuts | Boxing / Muay Thai (Power); Kickboxing / TKD (Speed) |
| **Catch Wrestling** | **Grappling** | **Power** | Shares wrestling's pair; trees bend toward pins, rides and painful top control | Wrestling / BJJ / Judo; Power stablemates |
| **Capoeira** *(cross-training add-on only, ARTS_SCOPE ruling)* | **Speed** | **Craft** | Rhythm changes, feints and unorthodox kicks; at most 3 add-on cards, never a main-art deck | TKD / Karate / Kickboxing |
| **MMA** | — | — | **No cards of its own** (ARTS_SCOPE): your main art + second art under the ABC ruleset | all trained arts |

### 2.2 The scaling formula [proposal]

For a card belonging to an art with primary attribute `P` and secondary `S` (each `2..10`):

```
SP   = 2 * (P - 2) + (S - 2)                  // integer, 0 .. 24
Step = clamp(floor(SP / 6) - 1, -1, +3)       // whole art step: -1, 0, +1, +2, +3
```

| SP | 0–5 | 6–11 | 12–17 | 18–23 | 24 |
|---|---:|---:|---:|---:|---:|
| **Step** | **-1** (neglected) | **0** (starter) | **+1** (trained) | **+2** (specialist) | **+3** (capstone) |

Worked spread lookup (primary first):

| P / S | SP | Step | | P / S | SP | Step |
|---|---:|---:|---|---|---:|---:|
| 2 / 2 | 0 | -1 | | 7 / 6 | 14 | +1 |
| 4 / 2 | 4 | -1 | | 8 / 6 | 16 | +1 |
| 4 / 4 | 6 | 0 | | 8 / 8 | 18 | +2 |
| 5 / 5 | 9 | 0 | | 9 / 7 | 19 | +2 |
| 6 / 4 | 10 | 0 | | 10 / 8 | 22 | +2 |
| 6 / 6 | 12 | +1 | | 10 / 9 | 23 | +2 |
| — | — | — | | **10 / 10** | **24** | **+3** |

- **Why 2:1 and non-negative SP:** +1 primary = +2 SP, +1 secondary = +1 SP, **6 SP = one Step**. There is no negative-floor
  rounding trap, and only **10 / 10** (or a temporary ruleset effect if one ever existed - none in this proposal) reaches
  **Step +3**.
- **Primary order matters:** at **Power 9 / Grappling 6**, **Sambo** (Power/Grappling) has `SP = 14 + 4 = 18` -> **Step +2**,
  while **Wrestling** (Grappling/Power) has `SP = 8 + 7 = 15` -> **Step 0**.
- **Build screen readout:** each art chip shows e.g. `BOXING · SP 17 · STEP +1 · next step at 18 (+1 Power or +2 Craft)`. The
  card face shows only the **resulting numbers**; the tooltip shows `base + art step + threshold = final`.

### 2.3 Which dial a Step turns (by card class) [proposal]

SP never raises every number on a card at once. Each class has **one main dial** and one late-step economy effect, all inside
the section 0.3 buckets:

| Card class (read from card data) | Step -1 | Step 0 | Step +1 | Step +2 | Step +3 (10/10 capstone) |
|---|---|---|---|---|---|
| **Light / FAST strike** (`timing FAST`, or printed `sta <= 1` and `dmg <= 2`: `jab`, `body_jab`, `teep`, `short_knee`, art light kicks) | **-1 attack score** (-7% hit) | printed card | **+1 attack score** (+7% hit) | **+2 attack score** (+14% hit, build cap) | +2 attack score (capped) **and +1 damage** (HEAD build cap +1) |
| **Heavy strike** (printed `dmg >= 3`: `cross`, `hook`, `low_kick`, `roundhouse`, `spinning_back_kick`, `ground_pound`, art power shots) | **-1 damage** (min 1) **and -1 attack score** | printed card | **+1 damage** (heavy build cap; never on crit) | +1 damage (capped) **and -1 breath** (floor 1) | +1 damage, -1 breath, **and +1 attack score** (heavy build hit cap) |
| **Takedown / Throw / Clinch / Guard pull** (`TAKEDOWN`, `CLINCH`, `PULL_GUARD`, art throws) | **-1 control score** (-6%) | printed card | **+1 control score** (+6%) | **+2 control score** (+12%, build cap) | +2 control (capped) **and -1 breath** (floor 1) |
| **Ground advance / Sweep / Escape / Stand-up / Follow** (`GROUND`, `ESCAPE`, `STANDUP`, `FOLLOW`) | **-1 control score** | printed card | **+1 control score** | **+2 control score** (cap) | +2 control (capped) **and -1 breath** (floor 1; replaces Grappling 6 discount) |
| **Submission** (`SUB`) | **-1 control score** | printed card | **+1 control score** | **+2 control score** (cap; `-8` subMinus and 15–90% clamp kept) | +2 control (capped) **and -1 breath** (floor 1); progress per hit unchanged |
| **REACTION / MOVE / SETUP / RECOVERY / FEINT / MOMENTUM / SPECIAL** | no SP | no SP | no SP | no SP | no SP (answers take at most +1 from named reaction nodes, never from SP) |

**Order of operations on every card** (matches `staCost` / `attackScore` / `oddsFor`):
1. Start from printed `ap`, `sta`, `dmg`, `hit_bonus`, `control`, `crit_bonus`.
2. Apply **one** build package per bucket: art Step, tree upgrade/stamp, attribute threshold - **same-kind replaces** within
   each bucket (damage: card/family bucket <= +1 any zone, plus zone bucket <= +1 BODY/LEGS only; breath: best single discount
   -1, floor 1; hit: <= +2 FAST / +1 heavy; control: <= +2; reaction: <= +1).
3. Apply **mode & fight taxes/discounts**: second-art **+1 breath** until first grade; TEST 1.8 **off-range +1 breath** and
   **-2 attack score** (**-1** with Speed 6); `switch_stance` discount, LIMPING retreat +1, Chop step/slip & regen tax,
   Control escape tax (existing `sigCost`).
4. Resolve against the opponent using the **unchanged** `hitChance`, `ctrlChance`, `contestOdds`, Guard (`guardPerHit` 1) and
   knockdown (`kdDamage` 5) functions; add in-fight Combo links / crit +2 only on resolution exactly as today.

**Second art (main + supporting clan, ARTS_SCOPE):**
- Its cards always scale from **that art's own** `P / S` pair.
- Until its **first real grade**: at most **3** of its cards in your bout deck (11 dealt in scale-up; Gauntlet run deck) and
  each costs **+1 breath** after any discount; offered/taught **defence first** (`sprawl`, `underhook_frame`, `check_kick`,
  `frame_and_circle`, `hip_escape_reaction` before its attacks).
- First grade removes both taxes; deck cap and `copiesMax` still apply.
- Basics (`basic_jab`, `basic_upkick`, `ground_strike_basic`, kit fallback `long_jab_w` / `short_knee` when not from your art)
  take **no Step**.

### 2.4 Three worked cards (full arithmetic) [proposal]

All three use the live `content_v18.json` base rows and `odds.mjs` formulas. Strike defender below has **Craft 6** unless
noted: `BAND(6) = 3`, so **`D = 3 + pmod(3) = 3`**.

**Worked card 1 - `cross` (Boxing heavy straight; printed: 1 AP, 2 breath, MID/CLOSE, HEAD/BODY, dmg 3, `hit_bonus +1`, `crit_bonus +1`).**
Boxing scales **Power primary / Craft secondary**.

| Attacker spread (Boxing-relevant bars) | SP -> Step | Attack score `A` vs `D = 3` | Hit % | Damage (HEAD / BODY) | Breath (in band / off-range LONG) |
|---|---|---|---|---|---|
| **Club:** Power 4 / Craft 4 / Speed 4 | `2*2 + 2 = 6` -> **0** | `1 + BAND(4)=2 + pmod(2)=-1 + 0 = 2` | `68 + 7*(2-3) =` **61%** | **3 / 3** (no Power 6 yet) | **2** / off-range LONG->MID (one step): **3** breath, `A = 2-2 = 0` -> **47%** |
| **National:** Power 8 / Craft 7 / Speed 5 | `2*6 + 5 = 17` -> **+1** | `1 + BAND(7)=3 + pmod(2)=-1 + 0 = 3` | `68 + 7*(3-3) =` **68%** | HEAD `3+1 =` **4**; BODY `3+1 + 1(Power 6) =` **5** | **2** / off-range **3** breath, `A = 3-2 = 1` -> **54%** |
| **Title:** Power 10 / Craft 8 / Speed 6 | `2*8 + 6 = 22` -> **+2** | `1 + BAND(8)=4 + pmod(3)=0 + 0 = 4` | `68 + 7*(4-3) =` **75%** | HEAD **4**; BODY **5** (crit adds +2 -> 6 / 7; base crit **8%** before Combo links) | `2-1 =` **1** / off-range `1+1 =` **2** breath; Speed 6 cuts penalty to -1: `A = 3` -> **68%** |

Against a Craft-8 defender (`D = 4 + 0 = 4`), those three hit chances are **54% / 61% / 68%** before off-range. `AP` stays
**1**; `kdDamage` stays **5**, so a Title cross to the head (4) still needs Combo links or a crit to knock down from one hit -
the exact pressure point the early-endings gate watches.

**Worked card 2 - `jab` (Boxing FAST strike; printed: 1 AP, 1 breath, MID/CLOSE, HEAD, dmg 2, `hit_bonus +1`, `crit_bonus 0`).**

| Attacker spread | SP -> Step | Attack score `A` vs `D = 3` | Hit % (vs `D = 3` / vs `D = 4`) | Damage | Breath (in band / off-range LONG) |
|---|---|---|---|---|---|
| **Club:** Power 4 / Craft 4 / Speed 4 | `6` -> **0** | `1 + 2 - 1 + 0 = 2` | **61%** / **54%** | **2** | **1** / off-range **2** breath, `A = 2-2 = 0` -> **47%** / **40%** |
| **National:** Power 8 / Craft 7 / Speed 5 | `17` -> **+1** | `1 + 3 - 1 + 1 = 4` | **75%** / **68%** | **2** | **1** / off-range **2** breath, `A = 2` -> **61%** / **54%** |
| **Title:** Power 10 / Craft 8 / Speed 6 | `22` -> **+2** | `1 + 4 + 0 + 2 = 7` | `96 ->` **90%** / **89%** | **2** | **1** / off-range **2** breath, `A = 7-1 = 6` -> **89%** / **82%** |
| **Dual-max:** Power 10 / Craft 10 / Speed 6 | `2*8 + 8 = 24` -> **+3** | `1 + 5 + 0 + 2(cap) = 8` | **90%** / **90%** | `2+1 =` **3** | **1** / off-range **2** breath |

Note honestly what the table shows: against weak defence (`D = 3`), Title Jab already sits at the **90% ceiling**, so Step +2
mostly buys **insurance** against rattled / Chop / Craft-8 opponents and off-range pokes, while damage stays **2** until
10/10. That keeps Jab from becoming a damage printer (Heavy-hands early-ending lesson) and leaves "always Jab first" to be
checked in the fixed-plan grid.

**Worked card 3 - `single_leg` (Wrestling takedown; printed: 2 AP, 3 breath, MID/CLOSE, `control 2`, never off-range stretched).**
Wrestling scales **Grappling primary / Power secondary**.

| Attacker spread | SP -> Step | `ctrlAtt` | vs Boxer (`Grap 2 / Craft 7` -> def `1 + 0 = 1`) | vs Kickboxer (`Grap 4 / Craft 6` -> def `2 + 0 = 2`) | vs Wrestler mirror (`Grap 8 / Craft 6` -> def `4 + 0 = 4`) | Breath |
|---|---|---|---|---|---|---|
| **National:** Grap 8 / Power 7 / Cond 5 / Craft 4 / Speed 2 (sum 26) | `2*6 + 5 = 17` -> **+1** | `2 + BAND(8)=4 + pmod(3)=0 + 1 =` **7** | `50 + 6*6 =` **86%** | `50 + 6*5 =` **80%** | `50 + 6*3 =` **68%** | **3** |
| **Title:** Grap 10 / Power 8 / Craft 5 / Cond 5 / Speed 2 (sum 30) | `2*8 + 6 = 22` -> **+2** | `2 + BAND(10)=5 + pmod(4)=0 + 2 =` **9** | `50 + 6*8 ->` **90%** cap | `50 + 6*7 ->` **90%** cap | vs mirror `def 5-1 = 4`: `50 + 6*5 =` **80%** | **3** |
| **Dual-max:** Grap 10 / Power 10 | `2*8 + 8 = 24` -> **+3** | `2 + 5 + pmod(5)=1 + 2(cap) =` **10** | **90%** cap | **90%** cap | vs `def 5-1 = 4`: `50 + 6*6 =` **86%** | `3-1 =` **2** |

If the defender answers with `sprawl`, the contest uses `margin = reactionScore(defender, sprawl) - attackForContest`
(where `attackForContest = ctrlAtt`, e.g. **7** at National) and `FULL = clamp(50 + 10 * margin, 10, 90)`; Grappling 4 adds at
most +1 to that `reactionScore`. After a **Read**, a fitting Sprawl remains a sure stop. SP makes the shot more likely to
succeed **unanswered or partially answered**; it never switches defence off.

**Submission check (same formula, fourth card for completeness):** `armbar` (BJJ: Grappling primary / Craft secondary;
printed 2 AP, 3 breath, `control 2`, CLOSED_GUARD_BOTTOM or MOUNT_TOP). At **Grap 9 / Craft 8** (`SP = 14 + 6 = 20` -> Step
+2): `ctrlAtt = 2 + BAND(9)=4 + pmod(BAND(8)=4)=0 + 2 = 8`. Against Boxer (`Grap 2 / Craft 8`: def `1 + 0 = 1`):
`50 + 6*(8-1) - 8 = 84%`. Against a BJJ mirror (`Grap 9 / Craft 8`: def `4 + 0 = 4`): `50 + 6*(8-4) - 8 = 66%`. On success it
adds **1** submission progress (**2** only if Submission threat is at 3 under existing BJJ meter rules), still needing **3**.

### 2.5 Smallest bot probe for attributes + SP alone (before any tree) [proposal]

Run one-rep trials first, then 4 seeds x 120 bouts on the four archetypes with seat swaps, then the full instrument on the
winner (16 pairings x 300; policies and whole fixed-plan grid n=25/deck, fresh seeds n=100; Read premium n=50):
- **Arm S0:** five attributes + thresholds, `Step` forced 0 everywhere (isolates thresholds & grade mapping).
- **Arm S1:** SP live, capped **-1..+1** (no heavy breath discount, no FAST +2).
- **Arm S2:** full SP **-1..+3** as tabled.
- **Bars:** all 10 release gates + DEADTURN2 taxonomy kept (each archetype 45–55%, pairings 40–60%, none beats all three;
  finishes **45–60%** and early endings **<= +5** over TEST 1.8; TKO share moving from 3.5% toward **6–12%** is welcome if KO
  share rises **<= +3**; Read premium **>= +8** with control ~13.2; no-attack **<= 10%**; range changes **>= 8.5**/bout;
  best fixed plan **<= 55%** target, hard fail **> 60%** - explicitly including `3x Cross`, `Jab-first`, `BODY/Cover/rec`
  and `shot-chain` scripts; LOOKAHEAD vs GREEDY **>= 72%**; same-budget built vs unbuilt archetype **+8 to +12** points).

---

## 3. Skill trees: two per art

### 3.1 Shape, points and belt gates (every art uses this one template) [proposal]

- **Two trees per art**, **19 nodes per tree (38 per art)**: **3 `[ACTIVE]`** nodes (square frame) and **16 other nodes**
  (round frame: general passives, card/family nodes, two `[A-UP]` upgrades hanging under each active, and the tree's
  **`[ULTIMATE]`** at the bottom).
- **20 mastery ranks -> exactly 19 Mastery Points (MP) per art.** Rank 1 is where you start; each rank-up `2..20` awards
  **1 MP**. **Ranks 5, 10, 15 and 20 are Grade Ranks**: their XP bar can fill early, but that rank's **1 MP** is paid only
  when you pass the **real belt / grade gate** (and a coach of sufficient grade for taught nodes, ARTS_SCOPE). This keeps
  New World's 19-point scarcity while making "Yes, real belts" bite inside the tree itself.
- **Row gating:** Row `k` needs **at least one node taken in Row `k-1` of the same tree**; an `[A-UP]` node also needs its
  parent `[ACTIVE]`. **`[ULTIMATE]` needs a Row-6 node, 10 points spent in that tree, and Grade 2 (rank-10 gate) in that
  art.** Since `10 + 10 = 20 > 19`, **one art can never field both ultimates**.
- **Earning Art XP:**
  - **Main art:** **+10 Art XP** per scored bout in which you committed **>= 3 cards of that art** (**+4** more on a finish or
    grade/title bout); **+6** if you committed fewer (you still learn from being in the bout).
  - **Second art:** **half rate** (**+5 / +3**, finish bonus +2) and only if you committed **>= 2 of its cards** in the bout -
    our version of New World's sheathed off-hand earning less, with no free ride for carrying dead weight.
  - **Sparring stop:** **+6 Art XP** to one chosen art, once per stop.
  - **XP for rank `r -> r+1`:** `8 + 3 * (r - 1)` (r1->2: 8, r2->3: 11, ..., r19->20: 62). Cumulative: **rank 5 = 50 XP**
    (~5 bouts + grade), **rank 10 = 180 XP** (~16–18 bouts + grade), **rank 15 = 385 XP** (~33–38 bouts + grade),
    **rank 20 = 665 XP** (~55–65 bouts + grade). `Learn it the hard way` (ARTS_SCOPE / Decktamer) can open a **drill** when a
    move beats you or you stop it 5+ times; drills pay Art XP or open a `[CARD]` for drilling, never free raw MP.
- **Respec:** per-art MP refund, free through **rank 10**; from rank 11 costs purse cash (`$15 x art rank`, cap `$300`) at a
  Gym / Coach stop or between circuits. Rank, XP and earned grades are **kept** (New World rule).

### 3.2 What a node gives in a card game [proposal]

| Node tag | What buying it does | Hard rule |
|---|---|---|
| `[CARD]` | Teaches one specific move: enters **Known moves** in scale-up (Versus cuts to **11 dealt**); in a Gauntlet run it enters your core/run deck by **replacing one starter filler copy 1-for-1** if the deck is at cap or before bout 1, landing on Deck with **NEW** and `was -> now` | Never exceeds `copiesMax 2`, `deckMin 15` / `deckMax 26` in a run, or second-art **3-card** limit pre-grade; unplayable-position offers stay blocked by `reach(...)` |
| `[UPGRADE]` | Improves **one card id you own** in breath economy or a once-a-round rule (all owned copies of that id carry the stamp) | Single-card nodes give **breath (-1, floor 1)** or setup economy, never +damage or +crit (PROGRESS3/4) |
| `[FAMILY]` | Stamps a **named family** (every Hook, every Straight, every Low Kick, every Pass): +1 damage on the family **or** family economy, shown as one stamp icon on each card | Same-kind **replaces** SP / school / threshold bonuses within the bucket (HEAD build +1 max; BODY/LEGS +2 max; one family damage stamp per family) |
| `[PASSIVE]` | A narrow always-on rule tied to a real ring habit (feints, cage cutting, slipping, passing) | Must state its own `once / turn` or `once / round`; obeys Build Spark (+1 Momentum/round, +1 bonus breath/round, +1 Focus/activation) and reaction +1 / FULL <= 90% caps |
| `[ACTIVE]` | Unlocks a **Signature ability** for your **3 shared slots** (section 4); sits beside basics when slotted, pays AP / place / breath, ticks a fixed cooldown in your activations, shows a ready / wind-up chip | At most **3 slotted across both arts** (2 before level 8 or first grade); at most **1 reaction-type**; once-a-bout actives count toward the **2 once-a-bout** cap |
| `[A-UP]` | Upgrades its parent active **only while that active is slotted** (why ability upgrades stay worth a point, as in New World) | Cannot remove a cooldown below **CD 1**, cannot grant unconditional stops, extra reaction tokens or hurt-head / crit damage |
| `[ULTIMATE]` | One signature rule that defines the tree's endgame | One per art (10-in-tree out of 19); passive or once-a-round, never a once-a-turn damage multiplier |

### 3.3 New Boxing cards referenced by the trees (within ARTS_SCOPE's <= 16 art cards) [proposal]

Existing Boxing pool used: `jab`, `body_jab`, `cross`, `hook`, `pressure_wave`, `rib_tax`, `pressure_burst`, `switch_stance`
(8). Six additions bring Boxing to **14 art cards**:

| id / name | AP | Breath | Range / position | Zone | Base dmg / hit / crit | Timing & class | Printed rule |
|---|---:|---:|---|---|---|---|---|
| `left_body_hook` **Left Body Hook** | 1 | 2 | CLOSE / STANDING, CLINCH | BODY | 3 / +0 / +1 | NORMAL · Heavy strike · **Hook family** (`BODY_PUNCH`) | Plain inside body hook; takes Hook-family stamps |
| `stiff_jab` **Stiff Jab** | 1 | 1 | MID / STANDING | HEAD | 2 / +0 / +0 | FAST · Light strike · **Straight family** (`HIGH_PUNCH`) | On land: sets opponent **`offBal`** (-1 on his reaction score against your later cards this turn, existing `o.offBal`) |
| `check_hook` **Check Hook** *(also Philly school starter)* | 1 | 2 | CLOSE / STANDING | HEAD | 3 / +0 / +1 | NORMAL · Heavy strike · **Hook family** (`HIGH_PUNCH`) | If opponent ended his last activation at **CLOSE or CLINCH**, on land step out to **MID** |
| `body_cross` **Body Cross** *(also Tokyo dojo starter)* | 1 | 2 | MID, CLOSE / STANDING | BODY | 3 / +1 / +0 | NORMAL · Heavy strike · **Straight family** (`BODY_PUNCH`) | Straight to the body; takes Straight-family stamps |
| `uppercut` **Uppercut** *(also Caucasus school starter)* | 1 | 2 | CLOSE / STANDING, CLINCH | HEAD | 3 / +0 / +1 | NORMAL · Heavy strike · **Uppercut family** (`HIGH_PUNCH`) | **+1 attack score** if placed immediately after a BODY punch on this strip (printed combo condition, inside heavy build/card hit caps vs build sources) |
| `overhand` **Overhand** | 2 | 3 | MID, CLOSE / STANDING | HEAD | 4 / -1 / +1 | SLOW · Heavy strike · **Hook/Overhand family** (`HIGH_PUNCH`) | SLOW already gives his answers +1 against it; on a **miss** (not stopped), you pay **+1 extra breath** |

### 3.4 Boxing, drawn in full: Tree A - **Pressure**, Tree B - **Counter-puncher** [proposal]

Legend: `[ ]` = active (square), `( )` = passive / card / family / upgrade (round), `< >` = ultimate. `A1a/A1b` hang under
`A1`, etc. Each row needs a pick in the row above in that tree; `< >` needs **10 points in that tree + Grade 2**.

```
BOXING (38 nodes, 19 MP)                       BOXING (38 nodes, 19 MP)
TREE A: PRESSURE                               TREE B: COUNTER-PUNCHER

R1  (P1 Body-jab drill)   [A1 Dig & Rise]      R1  (Q1 Feint footwork)  [B1 Pull Counter]
    (P2 Inside shoulders)                          (Q2 Straight measure)

R2  (A1a Low first)       (C1 Left Body Hook)  R2  (B1a Pull step)      (D1 Stiff Jab)
    (P3 Ring cutter)                               (Q3 Slip & angle)

R3  [A2 Swarm Wave]       (A1b Rib opener)     R3  [B2 Shell Turn]      (B1b Counter jab)
    (F1 Hook stamp)                                (Q4 Composed bell)

R4  (A2a Second wind-up)  (P4 Rib Tax drill)   R4  (B2a Roll under)     (F2 Straight economy)
    (C2 Overhand)                                  (D2 Check Hook)

R5  [A3 Corner Avalanche] (A2b Crowd the exit) R5  [B3 Tape Call]       (B2b Shoulder shield)
    (P5 Body work pays)                            (D3 Body Cross)

R6  (A3a Paid in advance) (P6 Burst drill)     R6  (B3a Named habit)    (Q5 Make him miss)
    (A3b Last bell)                                (B3b Free answer drill)

R7  <U-P MACHINE IN THE POCKET>  (10 in A)     R7  <U-C MATADOR'S ANSWER>  (10 in B)
```

**Tree A - Pressure (19 nodes): walk him down, tax the trunk, keep the chain alive**

| # | Node | Type & exact effect | Cap / interaction |
|---|---|---|---|
| P1 | **Body-jab drill** | `[UPGRADE]` Your `body_jab` cards gain: first `body_jab` landed each round counts **+1 body damage toward `rib_tax`'s 3-damage trigger** (not actual damage) | Setup synergy only; no damage change |
| A1 | **Dig & Rise** (`BOX-P1`) | `[ACTIVE]` **1 AP, 2 breath, CD 2**, CLOSE / STANDING, CLINCH -> BODY then HEAD hook-uppercut strike: **dmg 3, hit +0, crit +1**, heavy strike; if preceded on this strip by a card that hit **BODY**, target HEAD with **+1 attack score** (else BODY). Full turn clock in 4.3 | Ready chip **DIG & RISE** visible; never free AP |
| P2 | **Inside shoulders** | `[PASSIVE]` Your `body_shell` gets **+1 reaction score** vs `BODY_PUNCH` | Build reaction cap +1; FULL <= 90% |
| A1a | **Low first** | `[A-UP: A1]` While Dig & Rise is slotted: using it on BODY costs **-1 breath** (2 -> 1) | Breath bucket -1 max, floor 1; replaces SP discount |
| C1 | **Left Body Hook** | `[CARD]` Teaches `left_body_hook` (table 3.3) | Deck / copy caps |
| P3 | **Ring cutter** | `[PASSIVE]` `cage_cut` gets **+1 control score** when opponent is at **MID** | Replaces Power 4's +1 if both owned (same-kind) |
| A2 | **Swarm Wave** (`BOX-P2`) | `[ACTIVE]` **0 AP, takes 1 strip place, 1 breath, CD 3**, SETUP (standing / clinch): arms `pw` (the `pressure_wave` rule: after your **2nd punch committed this turn**, next punch this turn gets **+2 attack score**) | Uses existing `arm.pw / pwReady`; `f.arm` clears at your next turn start, so it sits before the boosted punch; no damage add-on (`pwDmg` omitted) |
| A1b | **Rib opener** | `[A-UP: A1]` If Dig & Rise lands on **BODY**, opponent's next `slip` / `step_out` before your next activation costs **+1 breath** | One status at a time; replaces itself, never stacks with Chop tax above existing `chopStack` rule |
| F1 | **Hook stamp** | `[FAMILY]` Every Hook-family card (`hook`, `left_body_hook`, `check_hook`, `overhand`) gets **+1 damage** | Replaces SP heavy +1 in the card bucket (HEAD <= +1; BODY/LEGS <= +2 with Power 6) |
| A2a | **Two-punch tell** | `[A-UP: A2]` Swarm Wave arms its +2 attack-score punch after **1 earlier punch on this strip** instead of 2 | Turn-local only; still needs an earlier punch, so it never boosts slot 1 |
| P4 | **Rib Tax drill** | `[CARD]` Teaches `rib_tax` (existing RARE: once a round, >= 3 body damage sets `ribPen = 1`, -1 opponent recovery next turn) | `ribPen` clears at his next activation start as today |
| C2 | **Overhand** | `[CARD]` Teaches `overhand` (table 3.3) | SLOW + whiff breath cost stay |
| A2b | **Crowd the exit** | `[A-UP: A2]` After Swarm Wave's boosted punch lands, add **+1 CAGE_PRESSURE** if his back is already to the cage | `addCage` cap 3; only when `cage.on == opp` |
| A3 | **Corner Avalanche** (`BOX-P3`) | `[ACTIVE]` **1 AP, 0 breath + 1 Momentum, CD 3**, SETUP: your next two punches this turn each get **+1 attack score**; if both are stopped FULL, gain nothing and CD becomes **CD 4** | Spends Momentum like `pressure_burst`; telegraphed |
| P5 | **Body work pays** | `[PASSIVE]` **Once a round**, after you land **>= 4 body damage in one activation**, recover **+1 breath** (cap 10) | Build Spark +1 bonus breath / round across whole build |
| A3a | **Paid in advance** | `[A-UP: A3]` Corner Avalanche costs **0 AP** (still takes 1 strip place, width 1, and 1 Momentum) | Matches `pressure_burst`'s 0-AP / 1-place shape |
| P6 | **Burst drill** | `[CARD]` Teaches `pressure_burst` (existing UNCOMMON: **0 AP**, takes **1 strip place**, **1 Momentum**, `once_act`: **+2 attack score** to your attacks this turn); if already known, adds a second copy where `copiesMax` allows | Deck / copy caps; Momentum cap 3 and bell -1 unchanged |
| A3b | **Last bell** | `[A-UP: A3]` In **round 3 only**, if Corner Avalanche's second boosted punch lands, gain **+1 Momentum** | Build Spark +1 Momentum / round; `momMax` 3 |
| U-P | **Machine in the Pocket** | `[ULTIMATE]` Your **Combo chain** (cap 3, +1 dmg/link) survives **your first missed punch each round** without breaking. A **FULL stop**, a second miss, or the **bell** still breaks it | Needs **10 in Pressure + Grade 2**; gives the defender a clear answer: stop him cleanly or make him whiff twice; non-Boxer school fighters without Combo chain instead keep **1 `pwReady`** through their first miss each round |

**Tree B - Counter-puncher (19 nodes): distance, feints, reads and the shot off his miss**

| # | Node | Type & exact effect | Cap / interaction |
|---|---|---|---|
| Q1 | **Feint footwork** | `[PASSIVE]` First `shoulder_feint` committed each round costs **0 breath** (1 -> 0) | No breath generated; feint Momentum on `BAITED` unchanged |
| B1 | **Pull Counter** (`BOX-C1`) | `[ACTIVE]` **1 AP, 2 breath, CD 3**, MID / STANDING -> HEAD straight counter: **dmg 3, hit +1, crit +0**, heavy strike; if opponent **missed or was stopped on a SLOW / heavy attack** on his last activation, **+1 damage** (printed condition) and step to **LONG** on land; otherwise step to **LONG** only if you did not attack HEAD yet this turn | Conditional +1 lives in the card bucket (HEAD build+condition <= +1 over base); ready chip names **PULL COUNTER** |
| Q2 | **Straight measure** | `[FAMILY]` `jab`, `stiff_jab`, `cross`, `body_cross` get **+1 attack score** when thrown at **MID** on a strip with **no forward MOVE** before them | Inside FAST +2 / heavy +1 build hit caps (replaces SP hit point where capped) |
| B1a | **Pull step** | `[A-UP: B1]` Pull Counter may also be played from **CLOSE**: from CLOSE it deals base 3 with no condition bonus and steps **CLOSE -> MID** on land; from MID it steps **MID -> LONG** | Range legality normal; pinned at `CAGE_PRESSURE 3` cannot retreat |
| D1 | **Stiff Jab** | `[CARD]` Teaches `stiff_jab` (table 3.3) | `offBal` cleared at defender turn end as today |
| Q3 | **Slip & angle** | `[PASSIVE]` **Once a round**, after your `slip` scores FULL (no Read required), your first `MOVE` next activation placed in slot 1 costs **0 AP** | Replaces Speed 4 Lead step when both apply (never two free lead moves in a round) |
| B2 | **Shell Turn** (`BOX-C2`) | `[ACTIVE]` **1 AP, 1 breath, CD 3**, SETUP: arms **`switch_stance`** for this turn (alternating strike <-> non-strike/grapple families grants **-1 breath** on the next card, once) **and** sets `roundArm.shell = 1`: your first `high_guard` / `parry` before your next activation gets **+1 reaction score** | Build reaction +1 cap; discount uses existing `switchDisc` once-per-turn |
| B1b | **Counter jab** | `[A-UP: B1]` When Pull Counter's counter condition is met, it costs **-1 breath** (2 -> 1) | Single -1 breath bucket, floor 1; replaces SP / F2 discounts |
| Q4 | **Composed bell** | `[PASSIVE]` At the start of rounds **2 and 3**, if you ended the last round with **>= 4 breath** and are **not rattled**, start your first activation with **Focus +1** | Build Spark +1 Focus / activation; cleared at activation end as normal |
| B2a | **Roll under** | `[A-UP: B2]` While Shell Turn is armed, your next `uppercut` or `hook` this turn costs **-1 breath** | Shares the single -1 breath / card bucket with `switchDisc` (best one applies, never -2) |
| F2 | **Straight economy** | `[FAMILY]` First **Straight-family** heavy card (`cross`, `body_cross`) committed each round costs **-1 breath** (floor 1) | Replaces SP Step +2 breath discount (never -2) |
| D2 | **Check Hook** | `[CARD]` Teaches `check_hook` (table 3.3) | Deck / copy caps |
| B3 | **Tape Call** (`BOX-C3`) | `[ACTIVE]` **1 AP, 0 breath, CD 3**, SETUP: gain **+1 Read** (cap 3, as `study_him`) and pin his **most expensive attack committed last activation** on the Read panel | Read cap 3; no peek at his unspent `?` cards beyond normal Reads |
| P5B / D3 | **Body Cross** | `[CARD]` Teaches `body_cross` (table 3.3) | Deck / copy caps |
| B2b | **Shoulder shield** | `[A-UP: B2]` While `roundArm.shell` is armed, if you answer with Basic Cover instead, Cover gets the **+1 reaction score** instead (consuming `shell`) | Still never gets `readStakes`; FULL <= 90% |
| B3a | **Named habit** | `[A-UP: B3]` Tape Call also names his **most-used answer card so far this bout** (e.g. `sprawl`, `high_guard`) on your corner strip | Display / planning info, mirrors camp scouting; no stat bonus |
| Q5 | **Make him miss** | `[PASSIVE]` **Once a round**, when your `slip` or `parry` scores FULL against a **SLOW or >= 3-breath** strike without a Read, gain **+1 Momentum** | Build Spark +1 Momentum / round; `momMax` 3 |
| B3b | **Second answer drill** | `[A-UP: B3]` Once a round, on an enemy turn where you spend a Read and unlock LIVE 1.6's **second answer**, that second answer card gets **+1 reaction score** when contested (a sure stop from a Read does not use it) | Respects `answer2Feed = 0` vs Boxer until Boxer fix; build reaction cap +1; FULL <= 90% |
| U-C | **Matador's Answer** | `[ULTIMATE]` **Once a round**, when your fitting specialist scores FULL **without a Read** against a **SLOW or >= 3-breath** attack, arm **Counter window**: your first Straight-family punch before the end of your next activation gets **+1 attack score and +1 damage** (expires then; consumed on commit) | Needs **10 in Counter-puncher + Grade 2**; inside HEAD +1 / BODY-LEGS +2 card bucket (replaces F1/SP damage where capped); Read stops keep `readStakes 3` and do not arm it; **never a sure crit** |

**Three legal 19-point Boxing spends and what each gives up:**
- **Pressure ultimate (11 A / 8 B):** down A takes P1(1), A1(2), A1a(3), C1(4), A2(5), F1(6), C2(7), A3(8), A3a(9),
  P5(10), then U-P(11) - **10 prerequisite points in A + U-P**, leaving **8 points in B** (early counters, Stiff Jab, Check
  Hook). Gives up B's ultimate, B3 Tape Call and deep Straight economy F2.
- **Counter ultimate (11 B / 8 A):** mirror shape down B to U-C (11 points), plus 8 early Pressure nodes (A1 + upgrades +
  body work). Gives up U-P and A3.
- **Two-weapon hybrid, no ultimate (9 A / 10 B or 10 A / 9 B without U):** takes **four actives' unlocks** (e.g. A1, A2, B1,
  B2) plus key upgrades and both `[FAMILY]` economy stamps; still slots **only 3**, and owns **no ultimate** - the trade New
  World's 10-point gate is built to create. (Spending 10 in a tree without meeting its R6 / Grade-2 chain cannot take U.)

### 3.5 The other arts on the same template (two trees, six actives, two ultimates each) [proposal]

Every row below is **19 nodes / tree, 19 MP / art**, six actives per art competing with Boxing's if cross-trained, one
ultimate max per art. Each art bends **one rule** under its RULESET card (ARTS_SCOPE), never two meters on screen at once.

| Art | Tree 1 (19 nodes) | Its 3 actives (CD) | Tree 1 ultimate (10 in tree) | Tree 2 (19 nodes) | Its 3 actives (CD) | Tree 2 ultimate (10 in tree) |
|---|---|---|---|---|---|---|
| **Dutch Kickboxing** (Speed/Power; bent rule: **LEG / Chop** pressure) | **Low- Kick Factory** - low kicks, body kicks, punch-to-kick endings | **Chop Down** (CD 2: low kick, +1 Chop check within cap 3); **Dutch Three** (CD 3: after 2 punches, low kick -1 breath); **Shin Check & Return** (CD 3 reaction: `check_kick` +1 score, FULL arms +1 hit on your next low kick) | **Saw the Post:** first low kick each round vs an already **limping** man gets +1 hit score (no extra dmg beyond caps; LIMPING tax never stacks with Chop) | **Long Guard & Combinations** - teep, roundhouse, switching stance | **Intercept Teep** (CD 2: LONG/MID teep, on land pushes closer entry back / `offBal`); **Switch Roundhouse** (CD 3: 2 AP, 3 breath, MID head/body kick, alternates from `switch_stance` for -1 breath); **Longline Trap** (CD 3 setup: next kick +1 hit after a landed jab) | **End on the Kick:** once a round, ending your strip on a landed kick after >= 2 punches refunds **1 breath** (Build Spark) and keeps **+1 judge weight** on that sequence (scoring only) |
| **Muay Thai** (Power/Grappling; bent rule: **held TIE-UP & inside position**) | **Clinch & Knees** - plum / inside tie-up, knees, elbows under Thai rules | **Collar Knee** (CD 2: 1 AP, 2 breath, CLINCH body, dmg 3); **Elbow Over the Top** (CD 3: CLOSE/CLINCH head, dmg 3, SLOW, cut track under ruleset); **Long Guard Frame** (CD 3 reaction: FRAME +1 vs clinch/punch) | **Inside Every Time:** once a round, entering or keeping TIE-UP from CLOSE sets inside position without contest if you landed a body strike last turn (still answerable on entry) | **Round-Kick Ringcraft** - body/head round kicks, teep, balance | **Body Kick Catch-bait** (CD 3 feint/setup); **Left Body Roundhouse** (CD 2: 2 AP, 3 breath, dmg 5 body); **Sweep the Post** (CD 3: CLINCH throw `control 2`, legal under Thai / MMA) | **Walk Him Down:** once a round, when he retreats from your kick, gain inside position / +1 CAGE_PRESSURE (cap 3) |
| **Wrestling** (Grappling/Power; bent rule: **CONTROL ride & chain shots**) | **Shot Chain** - level changes, single/double, cage finishes | **Level Change** (CD 2 setup: next takedown +1 control); **Blast Double** (CD 3: 2 AP, 4 breath, MID, `control 3`, +1 if after a punch); **Mat Return** (CD 3: vs STANDUP contest +2 control once) | **Second Effort:** once a round, a failed takedown that was **not FULL-stopped** leaves `arm.chain = 1` **and** costs 1 less breath (replaces Grappling 8 / discounts) | **Ride & Return** - top control, cage pinning, ground-and-pound, stand-up denials | **Cage Clamp** (CD 2: CAGE `control 2`, +1 CAGE_PRESSURE on win); **Ride Clock** (CD 3 setup: next top turn without score keeps 1 stall credit, inside `ctlStall` cap); **Heavy Hip** (CD 3 reaction: SPRAWL +1, FULL adds +1 Control within cap 3) | **Heavy Hips:** once a round, when you win an opponent's **escape / stand-up contest** from top, your stall count resets **and** the sequence scores **+1 judge control weight** (no damage bonus; `standAfter` + `ctlStall` caps unchanged) |
| **BJJ** (Grappling/Craft; bent rule: **GUARD is not losing; SUBMISSION THREAT**) | **Guard & Submissions** - closed/rubber guard, triangles, armbars, back takes | **Collar Clamp** (CD 2: CLOSED_GUARD_BOTTOM `control 2`, closes guard / +1 Threat within cap); **Triangle Trap** (CD 3: 2 AP, 3 breath, `control 3` sub, +1 control after a failed arm sub this bout); **Arm-drag** (CD 3: from guard/clinch `control 2` to back-side advance) | **One Grip Away:** once a round, a submission that lands but does not finish keeps **+1 Threat** (cap 3) **and** next pass/sub this turn gets +1 control (never raises `subMax 3`) | **Sweep & Pass** - scissor/hip sweeps, pressure passing, standing up smart | **Hip-bump Sweep** (CD 2: CLOSED_GUARD_BOTTOM `control 2` sweep); **Knee-slice** (CD 3: OPEN/CLOSED_GUARD_TOP pass `control 2`, -1 breath if after opponent whiffed escape); **Technical Get-up** (CD 3: STANDUP `control 2`, on success step MID) | **Half a Rung Ahead:** once a round, when your pass or sweep succeeds, opponent's first escape before your next turn gets **-1 reaction/escape score** (min clamp; sweep/stand-up still strips 1 Threat) |
| **Judo** (Grappling/Speed; bent rule: **2 GRIPS to throw** under jacket rules; throw -> top in MMA) | **Grip & Kuzushi** - grip fighting, off-balance, foot sweeps | **Collar-Sleeve Snap** (CD 2: +1 Grip / `offBal`); **Deashi Foot Sweep** (CD 2: CLOSE `control 2`, +1 vs mover); **Grip Strip** (CD 3 reaction: CLINCH_DEFENSE +1, removes 1 Grip) | **Kuzushi First:** once a round, if you played a MOVE or feint before a throw, that throw needs **1 fewer Grip** (min 1; never free) | **Big Throws & Hold-downs** - hip/shoulder throws into osaekomi / top | **Uchi-mata Entry** (CD 3: CLINCH throw `control 3`, SLOW); **Drop Seoi** (CD 3: CLOSE `control 3`, on fail leaves you bottom open guard); **Scarf Hold** (CD 3: SIDE_CONTROL top `control 2` ride) | **Ippon Habit:** once a bout *(counts in 2-cap)*, a throw from 2 Grips that lands clean starts you at **HALF_GUARD_TOP** instead of OPEN_GUARD_TOP (never an instant MMA win) |
| **Sambo** (Power/Grappling; bent rule: **throw-to-lock** chain) | **Throw-to-Lock** - pickups directly into knee/ankle entanglements | **Pickup to Heel** (CD 3: CLINCH throw `control 2`, on success arms +1 control on first leg sub); **Ankle Pick** (CD 2: MID `control 2`); **Heel Slip Defence** (CD 3 reaction: GROUND_ESCAPE +1 vs LEG_SUB) | **Tangle:** once a round, first leg submission after your own takedown this round gets **+1 control** (replaces within +2 cap); `subMax 3` unchanged | **Combat Top** - throws, strikes to open passes, ride | **Throw & Strike** (CD 3: after takedown, next `ground_pound` -1 breath); **Knee-on-Belly** (CD 2: SIDE_CONTROL advance `control 2`); **Standing Switch** (CD 3: clinch/cage `control 2` to back) | **Keep the Chain:** once a round, your first takedown -> pass / pass -> sub transition in one activation refunds **1 breath** (Build Spark) |
| **Karate** (Craft/Speed; bent rule: **clean point & reset** under point rules; in-and-out in MMA) | **Blitz Line** | **Reverse Blitz** (CD 3), **Uraken Snap** (CD 2), **Sweep after Point** (CD 3) | **One Clean Touch:** first clean FAST strike each round scores +1 judge weight (never damage) | **Counter Distance** | **Gyaku Counter** (CD 3), **Mae Geri Stop** (CD 2), **Angle Reset** (CD 3) | **Out Before Two:** once a round, after a counter FULL, first retreat ignores +1 breath tax |
| **Taekwondo** (Speed/Craft; bent rule: **CHAMBER track**, cap 3) | **Chamber & Spin** | **Back-kick Chamber** (CD 3), **Spinning Hook Kick** (CD 3), **Double Chamber Feint** (CD 2) | **Same Chamber:** spending 2 Chamber gives next kick +1 hit (not crit), once a round | **Cut Kick & Footwork** | **Cut Kick** (CD 2), **Slide-out Counter** (CD 3), **Question-mark Kick** (CD 3) | **Two Levels:** once a round, feint low -> high kick gets +1 hit within cap |
| **Sanda** (Speed/Grappling; bent rule: **EDGE / platform & kick-catch**) | **Catch & Toss** | **Catch Low Kick** (CD 3 reaction), **Catch Body Kick** (CD 3 reaction), **Quick Toss** (CD 2) | **Two-second Tie-up:** once a round, after a catch, throw gets +1 control within cap | **Side-kick Edge** | **Side-kick Push** (CD 2), **Edge Herd** (CD 2), **Punch-Kick Rush** (CD 3) | **Ring General:** once a round, pushing him to EDGE adds +1 judge weight & +1 CAGE_PRESSURE (cap 3) |
| **Lethwei** (Power/Speed; bent rule: **CUTS track** & clinch head position, WLC judged default) | **Clinch & Head Position** | **Collar Headbutt Feint** (CD 2, ruleset-tagged), **Short Elbow** (CD 2), **Turn & Dump** (CD 3) | **Hard Forehead:** once a round, winning inside clinch clears 1 `exposed` / `offBal` on you | **Walk-forward Cuts** | **Cutting Elbow** (CD 3), **Body-knee March** (CD 2), **No-step Hook** (CD 2) | **Still Coming:** once a bout *(2-cap)*, if you start round 3 **winded**, that bell restores **+2 extra breath** (stamina only, never damage; probe alongside Rally) |
| **Catch Wrestling** (Grappling/Power; bent rule: **top ride drains breath**, inside Control caps) | **Pin & Ride** | **Cradle Clamp** (CD 3), **Crossface Pass** (CD 2), **Whizzer Kick** (CD 3 reaction) | **Heavy Crossface:** once a round, holding SIDE_CONTROL/MOUNT applies `ribPen 1` next turn (once, replaces itself) | **Catch-as-Catch-Can** | **Front-headlock Snap** (CD 2), **Neck-crank Threat** (CD 3 sub), **Double-wrist Sweep** (CD 3) | **Top or Nothing:** once a round, after opponent fails a sub against you, your next pass/escape gets +1 control within cap |
| **Capoeira** *(add-on only, max 3 cards)* | **Ginga & Feints** *(rank cap 5, no ultimate)* | **Ginga Switch** (CD 3) | none | **Unorthodox Kicks** *(rank cap 5)* | **Meia-lua Feint** (CD 3), **Cartwheel Kick** (CD 4, once/bout) | none |

*(Tree rows for Lethwei / Sanda / TKD / Karate / Catch are sketched at the same specificity bar and go through the same
one-art probe before their 38 nodes are written in full; ARTS_SCOPE's ruling puts all fourteen after the 2-hour build.)*

### 3.6 Tree loops, caps and smallest probe [proposal]

- **Play art -> Art XP -> MP -> more / cheaper cards & actives -> play art more.** Caps: **19 MP per art**, rising rank XP,
  four Grade Ranks gated by real belts/coach grade, second art at half XP & +1 breath / 3-card limit pre-grade, deck cap
  (11 scale-up / 15–26 run, 2 copies), 3 shared active slots, one ultimate per art.
- **Stamps & once-a-round passives -> reliable sequences -> bots/scripts lean on them.** Caps: same-kind replaces SP, Build
  Spark +1 breath / +1 Momentum per round, no single-card +damage upgrades, no sure-crit nodes (`perfect_window` is never
  amplified by a tree), U-P still breaks on FULL stop / second miss / bell, U-C expires after one punch and never stacks
  with Read stakes.
- **Smallest probe:** Boxing only first, on top of the winning SP arm: **Pressure pack (11 A / 8 B)** vs **Counter pack
  (11 B / 8 A)** vs **No-ult hybrid (9 A / 10 B)** vs **unskilled equal-attr Boxer**, mirrored seats vs all four archetypes.
  Bars: each Boxing pack **45–55%** vs the field and **40–60%** head-to-head; each pack vs unskilled same-attr Boxer
  **52–58%** (ARTS_SCOPE signature bar; > 60% = over-tuned, < 51% = dead nodes); early endings **<= +5** over TEST 1.8;
  best fixed plan **<= 55%** target / **<= 60%** hard cap (including `Swarm Wave -> 2 punches` and `feint -> straight`
  scripts); Read premium **>= +8**; every node clicked in >= 5% of its tree's bouts or flagged for redesign.

---

## 4. Abilities: what an "active with a cooldown" is in a turn-based card duel

### 4.1 The rule in plain words [proposal]

An **active ability** is a **Signature move or corner call you always carry**, learned from an `[ACTIVE]` node and **equipped
in one of your 3 Signature slots**:
- **Slots:** **2 slots** from fighter creation; **slot 3** opens at **Level 8 or your first real grade**, whichever comes
  first. Both arts share the same 3 slots (never 3 per art - in an MMA duel your corner cannot call six specials at once).
- **Always beside your basics, never in the draw pile:** slotted abilities sit in a dock of 3 card faces next to Step / Cover
  / Study (the same presentation pattern as `rules.kit`). They **do not** take one of your 7 hand places, are never drawn and
  never discarded under hand limit, and are not in `draw` / `discard`.
- **Paid like a real card:** playing one uses its **AP**, takes **strip width `max(1, ap)`**, pays **breath** (including
  off-range if it is a strike stretched one step, second-art **+1 breath** if from an ungraded second art, Chop / LIMPING
  taxes) and any **Momentum** cost. Each slot can be used **at most once per activation**. It goes through the exact same
  `checkPlan` both-outcomes legality check (`success` / `fail` copies) and can fizzle mid-strip for a named reason just like a
  hand card.
- **At most 1 reaction-type ability** may be slotted. Using it spends your **ordinary reaction token** (or LIVE 1.6's second
  answer after a Read) and obeys `narrow`, `contestOdds` (FULL 10–90%), `specCounter` and `readStakes` / `stakesSpecOnly`
  exactly like a fitting specialist card in hand. It never grants an extra answer by itself.
- **Once-a-bout actives** carry `once_fight` and count toward the global **at most 2 once-a-bout effects** across deck,
  thresholds and slots. **Speed 10 Blitz** counts as one such effect.

### 4.2 Cooldown clock - exact tick, display and off-by-one definition [proposal]

`CD N` means **"unavailable for your next N own activations"**:
- When you **commit** the ability on your activation `t`, set `clock = N + 1` (your activation `t` has already had its start
  tick). While used / cooling, the card face and his public plate show **`IN k`**.
- At **`startActivation` of each of your later activations**, `clock -= 1`. If `clock <= 0`, it flips to **`READY`** and is
  legal that turn.
- **No reset or bonus tick at the bell:** round 2 turn 1 is simply your 5th activation. **No jab, hit, block or knockdown
  pushes or pulls an ability clock** (COOLDOWN1 / C-arm measured the jab-push loop at 55.8–59.8% for the out-fighter).
  `[A-UP]` nodes never reduce `CD` below **CD 1** (none of Boxing's A-UPs reduce CD).
- If a committed ability **fizzles** because an earlier slot changed range/position on both-outcome-legal plans, AP/breath
  are spent as committed and the clock still starts (same honesty rule as fizzled hand cards; refusal reasons are logged).

| Your activations after playing on **R1 T1** | R1 T2 | R1 T3 | R1 T4 | R2 T1 | R2 T2 | Most uses if opened R1 T1 |
|---|---|---|---|---|---|---|
| **CD 1** | `IN 1` (out) | **READY** | `IN 1` if replayed T3 | **READY** | out | **2 per round** (T1, T3) |
| **CD 2** | `IN 2` (out) | `IN 1` (out) | **READY** | out if replayed T4 | out | **1–2 per round** (T1 -> T4 -> R2 T3) |
| **CD 3** | `IN 3` (out) | `IN 2` (out) | `IN 1` (out) | **READY** | out if replayed R2 T1 | **1 per round** (T1 -> R2 T1 -> R3 T1) |

Played late instead (e.g. **CD 2 on R1 T4**): R2 T1 `IN 2`, R2 T2 `IN 1`, R2 T3 `READY`.

### 4.3 Telegraph / wind-up, and why deck copies still matter [proposal]

- **Public readiness:** any slotted **offensive** ability shows a plain named chip under your plate: **`DIG & RISE · READY`**
  or **`DIG & RISE · IN 2`**, no glow. Setup actives show **`CORNER · 2/3 READY`** with names on hover; reaction actives show
  their family badge (`CHECK`, `SPRAWL`) and clock. `bots.mjs` public-knowledge counts include slotted abilities and clocks,
  just as `rules.kit` is public today.
- **The `SIG` notch (wind-up):** when an **offensive** ability is on your committed strip, its `?` back carries a small
  **`SIG`** corner notch alongside the usual `ATTACK` / `STRIKE` or `GRAPPLE` (and never shows target or exact name without a
  Read or scout). The defender learns "when Dig & Rise is READY and he closes to CLOSE, that `SIG` punch is live", can spend
  a **Read** on it, hold a fitting answer, or manage range. This is ARTS_SCOPE's *Signature with a wind-up* and C-arm's
  *threat ring* applied to our own actives.
- **Deck card vs slotted ability:** a deck attack can exist in **2 copies**, has **no cooldown once in hand**, adds Load 0,
  and carries **no `SIG` notch**, but you must draw it. An ability is **guaranteed access** on a known clock, at the price of
  **1 of 3 slots**, **Fight Load** (5.2), a fixed rest between uses and a visible tell. Neither strictly replaces the other.

### 4.4 Worked abilities [proposal]

**1. `BOX-P1` Dig & Rise - Boxing Pressure strike (1 AP, 2 breath, CD 2; CLOSE / STANDING, CLINCH; BODY or HEAD; base dmg 3, `hit +0`, `crit +1`, heavy strike).**
- **Rule:** targets **BODY** normally; if an earlier slot on this strip **landed BODY damage**, it may target **HEAD** with
  **+1 attack score** (printed on the ability; A1b adds its breath tax when used on BODY; A1a makes BODY use cost 1 breath).
- **Numbers (National Pressure Boxer: Power 8 / Craft 7 / Speed 5; Boxing SP = `2*6 + 5 = 17` -> Step +1) vs `D = 3`:**
  - Step +1 heavy gives **+1 damage** -> base becomes **4**; Power 6 zone threshold adds **+1 on BODY** -> **5 BODY / 4 HEAD**
    (F1 Hook stamp would **replace**, not add to, the Step +1 damage).
  - Attack score to BODY: `0 + BAND(7)=3 + pmod(BAND(5)=2)=-1 = 2` -> `68 + 7*(2-3) =` **61%**, **5 BODY**, **2 breath**
    (**1** with A1a).
  - Attack score to HEAD after `body_jab` landed: `1(condition) + 3 - 1 = 3` -> **68%**, **4 HEAD**, **2 breath**.
- **Worked strip at CLOSE:** `body_jab` (slot 1: 1 AP, 1 breath, 2 BODY) -> `Dig & Rise` HEAD (slot 2: 1 AP, 2 breath, 4 HEAD,
  builds Combo links as punches land) -> `hook` BODY (slot 3: 1 AP, 2 breath, `3+1+1 = 5 BODY`). Total **3 AP, 5 breath**,
  before any Combo-link damage. **His answers:** `body_shell` (+1 if P2) threatens slot 1; stepping out / clinch break denies
  CLOSE; a Read on the `SIG` back with `high_guard` / `slip` stops Dig & Rise and takes `readStakes 3`. Clock: used R1 T1 ->
  out R1 T2–T3 -> **READY R1 T4**.

**2. `BOX-C1` Pull Counter - Boxing Counter strike (1 AP, 2 breath, CD 3; MID / STANDING; HEAD; base dmg 3, `hit +1`, `crit +0`, heavy strike).**
- **Condition:** met if on his last activation he **missed or was PARTIAL/FULL-stopped on a SLOW or >= 3-breath attack**.
  When met: **+1 damage** (condition and SP heavy +1 share the card bucket: `3 + max(1, 1) =` **4 HEAD**, never 5 from those
  two) and on land step **MID -> LONG** (illegal to retreat if you are pinned at `CAGE_PRESSURE 3`, which `checkPlan` flags);
  **B1b** makes the conditioned play cost **1 breath**. **B1a** lets it be played from **CLOSE** for base damage, stepping
  CLOSE -> MID.
- **Numbers (National Counter Boxer: Power 6 / Craft 8 / Speed 7; SP = `2*4 + 6 = 14` -> Step +1) vs `D = 3`:**
  `A = 1 + BAND(8)=4 + pmod(BAND(7)=3)=0 = 5` -> `68 + 7*(5-3) =` **82%** hit, **4 HEAD**, **1 breath** with B1b (2 without),
  then **LONG** on land. Used R1 T1 -> `IN 3 / 2 / 1` on R1 T2–T4 -> **READY R2 T1**.
- **His counterplay:** do not feed the condition with naked SLOW heavies; pin him at `CAGE_PRESSURE 3` so the exit is
  barred; throw FAST body punches / kicks or feints; takedown against his Grappling-2 base if he neglected mat defence.

**3. `BOX-P2` Swarm Wave - Boxing Pressure setup (0 AP, takes 1 strip place, 1 breath, CD 3; STANDING / CLINCH).**
- Arms `arm.pw`: after your **2nd punch this activation** (**1st** with A2a), your **next punch this activation** gets
  **+2 attack score** (existing `pwReady`; unlike the rare `pressure_wave` card, **no `pwDmg` damage add-on**). A2b adds
  **+1 CAGE_PRESSURE** if that boosted punch lands while his back is already to the cage.
- **Worked strip:** `f.arm` clears at your next `startActivation`, so Swarm Wave must sit **before** the punch it boosts.
  At **0 AP / width 1 / 1 breath**: `jab` (slot 1: 1 AP, 1 breath) -> `cross` (slot 2: 1 AP, 2 breath) -> `Swarm Wave`
  (slot 3: 0 AP, width 1, 1 breath; sees `f.punches == 2` and arms `pwReady`) -> `hook` (slot 4: 1 AP, 2 breath, **+2 A**).
  Total **3 AP, 4 places, 6 breath** (`slots = 4` in v18; under a 3-place strip rule, A2a enables the 3-card version
  `jab -> Swarm Wave -> hook` at 3 places, 4 breath). No damage is added beyond normal Hook / Combo rules.

**4. `KB-L3` Shin Check & Return - Dutch Kickboxing reaction ability (REACTION, `check_kick` profile, CD 3; uses your normal reaction token).**
- Answers `LOW_KICK` (first family under `narrow`); gets **+1 reaction score** over your printed `check_kick` (inside the +1
  build reaction cap; FULL clamp 90%). On a **FULL without a Read**, arms **Return**: your first `low_kick` before the end of
  your next activation gets **+1 attack score** (replaces other build hit points where capped). With a **Read**, it is a sure
  stop + `readStakes 3` exactly like a fitting specialist in hand, and arms **no** extra Return.
- **Why it does not break defence:** holding it costs one of your 3 slots and your **1 reaction-ability** allowance, and its
  clock uses the **same `clock = CD + 1` on use, `-1` at each of your `startActivation`s** rule as turn abilities. Since you
  defend after your own activation, using it against his **R1 T1** attack sets `clock = 4`; your R1 T2 start ticks it to
  **`IN 3`** (out vs his R1 T2), R1 T3 start to **`IN 2`** (out vs his R1 T3), R1 T4 start to **`IN 1`** (out vs his R1 T4),
  and R2 T1 start to **`READY`** (available vs his R2 T1): **CD enemy turns missed**. While it rests you rely on hand answers
  or Basic Cover.

**5. `BJJ-G2` Triangle Trap - BJJ Guard & Submissions active (2 AP, 3 breath, CD 3; CLOSED_GUARD_BOTTOM; `control 3` SUB).**
- **Rule:** normal submission (`subMax 3`, `subMinus 8`); if you already attempted an `ARM_SUB` or `NECK_SUB` earlier **this
  bout** that did not finish, **+1 control score** (inside the +2 build control cap, replacing one SP point where capped).
  Builds BJJ Submission threat under existing `thrPull` rules whether it finishes or not; at Threat 3 it doubles progress and
  ignores Basic Cover **only because of the existing BJJ meter**, never because it is an ability.
- **Numbers (Title BJJ: Grap 10 / Craft 8 / Power 3; SP = `2*8 + 6 = 22` -> Step +2):** `ctrlAtt = 3 + BAND(10)=5 +
  pmod(BAND(8)=4)=0 + 2(cap) = 10`. Vs Boxer (`Grap 2 / Craft 8`: def `1 + 0 = 1`): `50 + 6*9 - 8 ->` **90%** clamp; vs BJJ
  mirror (`def 4 + 0 = 4`): `50 + 6*6 - 8 =` **78%**. Costs **2 AP + 3 breath**, so from closed guard it leaves **1 AP** for
  `close_guard`, `focus` or `recover_breath`; `hip_escape_reaction` / `arm_defence` / sweep / stand-up remain live answers,
  and a failed try still advances referee / Threat bookkeeping as printed.

### 4.5 Bot handling, search cost and ability probe [proposal]

- **One state, both bots:** `abi = [{ id, clock, usedAct }]` lives on `f`, is cloned in `cloneState` / `cloneF`, ticks in
  `startActivation`, and is checked by the same `canPlay` / `legalNow` / `staCost` / `oddsFor` / `attackForContest` functions.
  LOOKAHEAD therefore prices cooldown loss automatically over its search horizon instead of needing a special case.
- **GREEDY anti-dump:** GREEDY is myopic, so its one-turn valuation subtracts **`0.35 x CD`** value points when committing a
  non-finishing setup/burst ability (otherwise GREEDY fires all three on turn 1 and skews LOOKAHEAD-vs-GREEDY).
- **Branching-factor brake:** up to 3 extra always-available cards multiply strip permutations. Before exact lookahead, rank
  candidate abilities with `sim.mjs`'s single-card EV and keep at most **2 setup/burst abilities per candidate plan** plus all
  legal strikes/grapples; cache plans by `(range, pos, bucket(sta), apLeft, abiReadyMask)`. Target: median LOOKAHEAD planning
  time **<= 1.5x** TEST 1.8 per 1,000 bouts on the harness; if exceeded, prune duplicate setup orderings (commuting setups
  resolve in canonical order in bot search only - player order is untouched).
- **Probe arms:** **A0** (SP + trees, 0 actives slotted), **A2** (2 slots), **A3** (3 slots), each on Boxing first then one
  active family per other art. **Bars:** A3 vs A0 at equal AttrP & MP **+3 to +6** points (**52–58%** mirror ceiling per
  ARTS_SCOPE); no single active alone **> +4** points at equal budget; no active slotted in **> 65%** of all winning cross-art
  builds (mandatory-slot check); fixed rotation scripts (`fire every READY active ASAP`, `Dig & Rise whenever CLOSE`, `hold
  Tape Call for round 3`) **<= 55%** target / **<= 60%** hard fail; Read premium **>= +8** (a `SIG` notch should make Reads
  sharper, not autopilot); DEADTURN2 no-attack **<= 10%** (setup actives count as useful non-attacks only when their armed
  effect changes a copy state, per D2); early endings **<= +5** over TEST 1.8.

### 4.6 Ability loops and caps (summary for section 4)

- **Guaranteed READY active -> skip waiting on draw -> reliable opener -> want more actives.** Caps: **3 shared slots** (2
  early), AP + strip place + breath + Momentum paid, fixed own-turn clock (**CD 2** skips two own activations and is READY on the next one: R1 T1 -> R1 T4), no bell reset, no jab
  clock-push, `SIG` telegraph, Fight Load cost, deck copies hold 2x without clocks.
- **Reaction active -> safer defence -> hold token for it -> fewer answers while it rests.** Caps: 1 reaction slot, normal
  reaction token (or post-Read second), `CD 3` = misses 3 enemy turns after use, FULL <= 90%, no extra Read payoff beyond
  standard fitting-specialist rules.

---

## 5. Builds, armour-weight translation, balance plan and respec

All three example builds below sit at the **Title budget: 20 allocatable AttrP (30 total across five bars, min 2, max 10)** so
they can be typed straight into the bot harness. At lower bands the same player is simply earlier on the same road; sections
5.3–5.4 explain how Single Bout and the map keep unequal careers from deciding bouts before the first card.

### 5.1 Three example builds (two arts each) and the weakness each keeps [proposal]

*ID note for the harness:* snake_case IDs already in `content_v18.json` run as-is; Boxing additions are defined in 3.3;
Karate / Muay Thai `[CARD]` IDs are tree-unlocked moves (kept distinct from `[ACTIVE]` names in 3.5) and carry a **v18
harness stub** in brackets so all three builds can be typed today before those arts' pools ship. School starters and gaps
follow ARTS_SCOPE's table.

**Build 1 - "Fence & Collar": Pressure Boxing (main) + Wrestling (second)**
*Idea: cut the cage, work the trunk, force the clinch/shot when he shells up, keep Combo chain alive.*
- **Attributes (30):** **Power 10 / Grappling 7 / Craft 6 / Conditioning 5 / Speed 2** (`8 + 5 + 4 + 3 + 0 = 20` AttrP).
  - Thresholds live: Power **4 / 6 / 8 / 10**, Grappling **4 / 6**, Craft **6** (2 opening Reads), Conditioning **4** (9
    opening breath, `recover_breath` +1 -> 4). Speed has **none**.
  - Art Steps: **Boxing** `SP = 2*8 + 4 = 20` -> **Step +2** (heavy +1 dmg & -1 breath; FAST +2 A). **Wrestling**
    `SP = 2*5 + 8 = 18` -> **Step +2** (+2 control; pre-grade still pays **+1 breath** and holds **<= 3** Wrestling cards).
- **Trees:** Boxing **11 Pressure** (`U-P Machine in the Pocket`, `Dig & Rise` + A1a, `Swarm Wave` + A2a, `Left Body Hook`,
  `Hook stamp`, `Overhand`, `Body work pays`) **/ 8 Counter** (`Feint footwork`, `Stiff Jab`, `Straight measure`, `Check Hook`).
  Wrestling **rank 6 (5 MP)** down **Shot Chain**: `[ACTIVE] Level Change`, shot drill, defence-first `sprawl` /
  `underhook_frame` picks.
- **11 dealt (scale-up Versus cut):** `jab`, `body_jab`, `cross`, `hook`, `left_body_hook`, `rib_tax`, `high_guard`,
  `body_shell`, `cage_cut`, **`sprawl` (WR)**, **`single_leg` (WR)** (2 of max 3 pre-grade Wrestling cards; basics supply
  `step_in`, `step_back`, `recover_breath`, `study_him`, `basic_cover`, `long_jab_w`).
  - *Gauntlet route picks:* second `hook` / `body_jab`, `pressure_burst` (P6), `overhand`; first cuts: `reset_distance`,
    second `high_guard`, `shoulder_feint` (aim ~17–18 cards).
- **3 slotted abilities:** **`Dig & Rise`** (Load 2), **`Swarm Wave`** (Load 1), **`Level Change`** (WR, Load 1).
- **School (country & flag = training tradition):** **Caucasus wrestling school (Russia)** - starter `uppercut`, +1 breath at
  each round break, gap: `stiff_jab` absent from starting moves (trainable away in 4 / 8 pad weeks); under wrestling rules its
  art card `underhook_frame` replaces the boxing starter per ARTS_SCOPE.
- **Corner & Fight Load:** Corner **Body work** (Load 2) + abilities **4** + Hook stamp **1** = **Load 7 -> Balanced**.
- **What it beats:** shell-and-cover strikers who let him close; one-dimensional kickers once `sprawl` / cage pressure
  removes their kick lanes; tired round-3 opponents (Power 10 discount vs winded / limping / pinned).
- **Weakness it keeps:** **Speed 2** (`BAND` 1, `pmod -1` on every strike, weak `slip`/`parry` contests, no Lead step and full
  **-14% / +1 breath** off-range price). A mover who chops his lead leg taxes every retreat while he cannot reliably slip on
  the way in. **Conditioning 5** misses the +2/+2/+2 health at 6 and +4/-2 bell at 8. Against a **Grappling-10 guard player**,
  his Craft-6 / Grappling-7 bottom game can still get swept and submitted if he over-commits `single_leg`. Clean FULL stops
  still break `U-P` immediately.

**Build 2 - "Long Blade": Dutch Kickboxing (main) + Karate (second)**
*Idea: own LONG and MID, chop the lead leg, poke off-range at Speed-6 prices, counter with Craft and vanish off the centre line.*
- **Attributes (30):** **Speed 10 / Craft 8 / Conditioning 5 / Power 5 / Grappling 2** (`8 + 6 + 3 + 3 + 0 = 20` AttrP).
  - Thresholds live: Speed **4 / 6 / 8 / 10** (`Blitz` uses **1 of 2** once-a-bout slots), Craft **4 / 6 / 8** (`Tape study`,
    2 opening Reads, unread specialist counter **2**), Power **4**, Conditioning **4**. Grappling **none**.
  - Art Steps: **Dutch Kickboxing** `SP = 2*8 + 3 = 19` -> **Step +2**. **Karate** (Craft primary / Speed secondary)
    `SP = 2*6 + 8 = 20` -> **Step +2** (pre-grade: max 3 Karate cards, +1 breath each).
- **Trees:** Kickboxing **11 Long Guard & Combinations** (`U: End on the Kick`, `Intercept Teep`, `Switch Roundhouse`,
  `Longline Trap`) **/ 8 Low-Kick Factory** (`Chop Down`, `Dutch Three`, low-kick drills). Karate **rank 5 (4 MP)** down
  **Counter Distance**: `[ACTIVE] Angle Reset`, distance drill, `[CARD]` front-kick / reverse-punch picks.
- **11 dealt:** `jab`, `teep`, `low_kick`, `low_kick`, `roundhouse`, `check_kick`, `step_out`, `spinning_back_kick`,
  **`mae_geri` (KAR `[CARD]`, stub `teep`)**, **`gyaku_zuki` (KAR `[CARD]`, stub `cross`)**, **`ashi_barai` (KAR `[CARD]`,
  stub `step_out`)** - 3 Karate cards at the pre-grade cap; basics cover `step_in`, `step_back`, `recover_breath`,
  `study_him`, `basic_cover`, `short_knee`.
  - *Gauntlet route picks:* second `teep` / `roundhouse`, `switch_stance`, one `sprawl` from shared pool; first cuts:
    `cross`, `shoulder_feint`, `high_guard` duplicate (aim ~16–18 cards).
- **3 slotted abilities:** **`Intercept Teep`** (KB, Load 1), **`Chop Down`** (KB, Load 1), **`Angle Reset`** (KAR, Load 1).
- **School:** **Japanese dojo (Japan)** - starter `body_cross` (replaced by `body_kick` under kick/karate ruleset), once-a-round
  first clean light punch +1 judge weight (scoring only), gap: `left_hook` absent (irrelevant to this build, so the kit costs
  a low-value slot rather than hit %).
- **Corner & Fight Load:** Corner **Legs** (Load 1) + abilities **3** + no damage stamp (**0**) = **Load 4 -> Mobile**:
  first retreat/pivot each round ignores +1 LIMPING/Chop breath tax; **`guard` pool is 2** instead of 3 (soak cap 1).
- **What it beats:** slow Pressure / Planted entries (Build 1 if it keeps LONG–MID), head-hunters who swing SLOW into Craft-8
  counters, judges' fights under kick / point-friendly rules.
- **Weakness it keeps:** **Grappling 2**: `ctrlDef` vs takedowns is `BAND(Grappling 2) = 1` plus `pmod(BAND(Craft 8) = 4) = 0`
  -> **1**, `sprawl` uses `BAND(Grappling) = 1` with no Grappling-4 +1, and there is **no hand swap** if `step_out` / `sprawl`
  stay in the draw pile - a chain wrestler who walks through one teep gets **80–90%** unanswered shots. **Power 5** misses
  Power 6 body/leg +1 and close-range Momentum; trapped on the cage by Build 1 it trades down. **Conditioning 5** keeps
  12 / 13 / 11 health and Mobile cuts `guard` to 2, so one Combo-heavy cage rush can end it early.

**Build 3 - "Cold Strangler": BJJ (main) + Muay Thai (second)**
*Idea: take the tie-up on his terms or yours, pull or trip to guard, climb one rung at a time until Threat makes the lock bite.*
- **Attributes (30):** **Grappling 10 / Craft 8 / Power 6 / Conditioning 4 / Speed 2** (`8 + 6 + 4 + 2 + 0 = 20` AttrP).
  - Thresholds live: Grappling **4 / 6 / 8 / 10**, Craft **4 / 6 / 8**, Power **4 / 6**, Conditioning **4**. Speed **none**.
  - Art Steps: **BJJ** `SP = 2*8 + 6 = 22` -> **Step +2** (+2 control on passes, sweeps, escapes, subs). **Muay Thai**
    (Power primary / Grappling secondary) `SP = 2*4 + 8 = 16` -> **Step +1** (pre-grade max 3 MT cards, +1 breath each).
- **Trees:** BJJ **11 Guard & Submissions** (`U: One Grip Away`, `[ACTIVE]`s `Collar Clamp`, `Triangle Trap`, `Arm-drag`,
  guard drills) **/ 8 Sweep & Pass** (`[ACTIVE]`s `Hip-bump Sweep`, `Knee-slice`, `Technical Get-up`, pass drills). Muay Thai
  **rank 5 (4 MP)** down **Clinch & Knees**: `[ACTIVE] Collar Knee`, inside-frame drill, `[CARD]` round-kick / elbow picks.
- **11 dealt:** `pull_guard`, `close_guard`, `scissor_sweep`, `guard_pass`, `armbar`, `triangle_choke`,
  `hip_escape_reaction`, `arm_defence`, **`clinch_entry` (MT pool)**, **`body_round_kick` (MT `[CARD]`, stub `roundhouse`)**,
  **`inside_elbow` (MT `[CARD]`, stub `short_knee`)** - 3 Muay Thai cards at the pre-grade cap; basics:
  `technical_standup_basic`, `hip_escape_basic`, `basic_upkick`, `basic_jab`, `step_in`, `recover_breath`, `study_him`,
  `basic_cover`.
  - *Gauntlet route picks:* `rear_naked_choke`, `take_the_back`, `chain_lock`, `half_guard_pass`; first cuts: `parry`,
    spare `high_guard`, `slip` (aim ~16–18 cards).
- **3 slotted abilities:** **`Collar Clamp`** (BJJ, Load 1), **`Triangle Trap`** (BJJ, Load 2), **`Collar Knee`** (MT, Load 2).
- **School:** **Brazilian jiu-jitsu academy (Brazil)** - starter `shoulder_feint` (replaced by `close_guard` under BJJ rules),
  while tired (<= 3 breath) first clinch of the round costs 0 (watched against LOCK1A's budgeted-clinch bar <= 45), gap:
  `overhand` absent (accepts having no big right hand).
- **Corner & Fight Load:** Corner **Mat ride** (Load 3) + abilities **5** + two BJJ family stamps (**2**) = **Load 10 ->
  Planted**: `guard` pool **4** (global cap 4, soak still 1/hit), `CLINCH_DEFENSE` & `CAGE` defence **+1** (replaces same-kind
  build +1 where capped); **first MOVE each round costs +1 breath**.
- **What it beats:** Power-heavy brawlers with Grappling 2–4 who clinch willingly or shoot sloppily; single-plan strikers once
  Threat reaches 3; Planted clinch/cage mirrors.
- **Weakness it keeps:** **Speed 2 + Planted** leaves it slow in open space: disciplined `stand_away` / `technical_standup` /
  `step_out` / LONG teep-and-jab opponents make every approach cost breath, and striking-first judge profiles punish guard
  pulls when no finish follows. **Conditioning 4** has no +2/+2/+2 health and no +4 bell: body kicks and knees on entry wind
  him after **3 body damage**. Referee `standAfter 2` (+ `stallBoth`), escapes clearing Control and sweeps/stand-ups stripping
  1 Threat all still run at full strength; `subMax` stays 3.

### 5.2 Armour weight -> **Fight Load** (Mobile / Balanced / Planted) [proposal]

Our fighters wear trunks and 4 oz gloves, so literal armour weight would be theatre. What New World's equip load *actually
does* is force a visible **mobility vs mitigation / commitment** triangle with breakpoints players tune just under. In our
duel that commitment is **how much corner plan and special kit you carry into the cage**:

```
Load = sum(slotted ability Load: 1 tool/counter/setup, 2 finisher / ride / once-a-bout)
     + corner card Load (Legs / Cut / Footwork = 1; Body / Stand-up = 2; Mat ride / Inside clinch = 3)
     + number of [FAMILY] stamps equipped (1 each, max 2 counted)
     + max(0, bout deck size - 16)          // Gauntlet bulk; an 11-card scale-up cut adds 0
```

| Band | Load | What you gain | What you give up | Shown to opponent |
|---|---:|---|---|---|
| **Mobile** | **0–5** | **Once a round**, your first retreat / pivot (`step_back`, `reset_distance`, `step_out`, `pivot_out`) ignores **+1 breath** from LIMPING or Chop (base cost and cage-pin legality unchanged) | Your `guard` pool is **-1** (`3 -> 2`; Conditioning 10 gives **3** instead of 4; per-hit soak still 1) | `MOBILE` badge |
| **Balanced** | **6–9** | Nothing extra - all printed pools and costs (the instrument baseline) | No relief and no penalty | `BALANCED` badge (or no badge) |
| **Planted** | **10+** | `guard` pool **+1** (**global cap 4**: replaces Conditioning 10's +1 rather than stacking to 5; per-hit soak stays **1**), and `CLINCH_DEFENSE` / `CAGE` defence get **+1 score** (replaces same-kind build +1 where capped) | Your **first `MOVE` card each round costs +1 breath** | `PLANTED` badge |

Deliberately **no ±15–20% damage modifier** by weight band: New World's light-load damage bonus pushed damage players toward
one dodge tier; here Mobile buys *escape economy*, Planted buys *Guard & tie-up soak*, and neither prints damage. Fight Load
is probed as its own ON/OFF arm after SP + trees + actives, and is **first on the cut list** (8.2) if any band exceeds **60%**
usage at equal budget or if players cannot predict their band without counting by hand (the Versus bar always shows
`Load 8 / 9 - +1 Load makes you PLANTED`).

### 5.3 How the game stops one build from beating all (balance plan) [proposal]

1. **Zero-sum attributes, capped multipliers.** Twenty points cannot buy Power 10, Grappling 10, Craft 10 and Conditioning
   8+: every hybrid picks its hole (Build 1 Speed 2 / Cond 5; Build 2 Grappling 2 / Power 5; Build 3 Speed 2 / Cond 4).
   Section 0.3 caps stop multiplicative stacking (same-kind replaces; HEAD +1 / BODY-LEGS +2; -1 breath floor 1; no build
   crit; reaction +1 & FULL <= 90%; Build Spark +1 Momentum / +1 breath per round; 2 once-a-bout; no hand swap).
2. **Cross-training pays for coverage, never free superiority.** Until the second art's first grade: **3-card cap**, **+1
   breath**, half Art XP. The measured bar from ARTS_SCOPE is kept verbatim: a cross-trained boxer should land **within -5**
   points of his pure-boxing self against boxers while gaining **+15 or more** against the style the second art answers
   (e.g. Boxer + Wrestling defence vs Wrestlers). Power-bridged pairs (Boxing/Wrestling, Boxing/Sambo, Muay Thai/BJJ) get
   their own pairing cells in the harness so shared-stat hybrids cannot quietly become strictly-better pures.
3. **Visible opponent builds + pre-bout adaptation + ruleset variety.** Opponent attribute bars, arts, ultimate, slotted
   actives & clocks, school edge/gap, scouted habit, Fight Load and the node's **RULESET** are all public on Versus. You may
   re-cut your **11**, swap **corner card** and **slotted actives** freely before FIGHT; map regions rotate rulesets (ABC MMA,
   small-cage MMA, kick rules with quota, Thai tie-up, grappling mat, point/amateur) so no single deck is legal-and-optimal
   everywhere.
4. **Equal-budget competition, depth-scaled PvE.** Single Bout offers **Normalized bands** (Club 6 / Regional 11 / National 16
   / Title 20 AttrP, mirrored art-rank cap, boosters 0 - our version of New World's PvP gear-score bracket) alongside Custom.
   Gauntlet opponents are generated from **real legal builds** at their region's budget with any extra boosters shown as chips
   (0 to +2 health / +1 breath / +1 Read as today), never hidden stat multipliers.
5. **Instrument matrix & gates (must all pass before release):**
   - **Win-rate matrix:** >= **6 build families** x each other (pure Pressure Boxer, pure Counter Boxer, Long Blade KB/KAR,
     Fence & Collar BOX/WR, Chain Wrestler / Wrestler+Boxer, Cold Strangler BJJ/MT, plus pure BJJ & pure Kickboxer controls),
     16+ pairings x 300 bouts with seat swaps, LOOKAHEAD v LOOKAHEAD, at National **and** Title budgets: each family
     **45–55%** overall, every cell **40–60%**, mirrors **47.5–52.5%**, **no family beats all others**, every family has
     **>= 2 cells <= 45%** (real counters) and **>= 2 cells >= 55%** within the 60% ceiling (real prey).
   - **Finish & pace gates:** finishes **45–60%**; early endings within **+5** of TEST 1.8; KO / TKO / SUB / decision all
     reported (TKO 6–12% target vs 3.5% today without KO > ~42%; SUB <= 25% of MMA endings; decisions <= ~50%); man behind
     after round 2 wins **10–25%** (snowball watch); range changes **>= 8.5**/bout; budgeted clinch **<= 45** vs level-1 bot;
     tie-ups **< 35%** of exchanges; DEADTURN2 E+S **< 30%** all / **< 40%** each; no-attack **<= 10%**.
   - **Thinking gates:** Read premium **+8 to +18** (control ~13.2; > +18–20 like HXF2's 21.1 means unread play is dead);
     LOOKAHEAD vs GREEDY **>= 72%** (control ~77%); full fixed-plan grid per build (n=25/deck) + fresh-seed re-run (n=100):
     **<= 55%** target, **> 60%** automatic fail, plus plan-diversity check (top single script share and strip-entropy reported
     so `3x discounted heavy` cannot pass quietly).
   - **Marginal-value audit:** each threshold alone at equal total points **<= +6** win points; each ultimate vs the same
     19-point spend without it **+3 to +7** (< +3 trap, > +7 mandatory); each active alone **<= +4**, 3 slots vs 0 **+3 to
     +6**; each Fight Load band **40–60%** pairwise and **25–60%** adoption across the field.
   - **Process:** one-rep loop trial -> 4 seeds x 120 screen -> full instrument on finalists -> **two fresh critics** (one
     code-checked) score **DEPTH >= 7** and **BALANCE >= 7** before build (S534 / S596; PLAY only after the owner plays).

### 5.4 Respec rules and saved loadouts [proposal]

- **When:** out of combat only - on Build / Arts between bouts, at a **Gym / Coach** map stop, or between circuits; never
  mid-activation, mid-answer, or after pressing **FIGHT** on Versus.
- **Always free:** re-cutting which Known cards make your **11 dealt**, choosing your **corner card**, and **re-slotting
  unlocked actives** into the 3 slots before a bout (all ability clocks start `READY` at bout 1 anyway). Gauntlet run-deck
  additions/cuts stay governed by run stops.
- **Attribute refund:** **free through Level 5**. From Level 6: **`$40 x fighter level`** (L6 **$240**, L10 **$400**,
  L15 **$600**) at a Gym / Coach stop or between circuits. Each **new belt / grade promotion** grants **1 Attribute Token**
  (held cap **1**) that pays one attribute refund in full.
- **Art tree refund (per art):** **free through rank 10**. From rank 11: **`$15 x art rank`** (rank 11 **$165**, rank 15
  **$225**, rank 20 **$300**), same places. **Rank, Art XP and real grades are never lost.** If refunding a `[CARD]` /
  `[ACTIVE]` invalidates your current cut or slots, you land on Versus / Arts with **NEW / REPLACE** marked and cannot press
  FIGHT until legal (second-art pre-grade 3-card cap included).
- **Two named Loadouts** unlock at your first grade (like Nighthaven's gear-set storage): each saves attributes, both tree
  spends, the 11-cut, 3 slots, corner card and Fight Load. Loading a different allocation still pays the normal fee / token
  unless it is already your active allocation - **loadouts save forty clicks, never waive respec costs**.
- **School / origin** is biography, not a respec: its gap is trained away in **4 / 8 pad weeks** (ARTS_SCOPE); camp abroad can
  teach a card or clear half a gap, never grant a second school edge.

### 5.5 Build / economy loops and caps (summary for section 5)

- **Purses & skips -> cuts / corner / respecs -> better matchup -> more wins & purses.** Caps: one cut per stop at
  **$50 + $25/step**, skip **$35** forgone, deckMin 15 / deckMax 26 / copiesMax 2, respec fees scaling with level/rank, at
  most 1 stored Attribute Token, loadouts never waive fees, loss purse $40 + answer-leaning offer brakes losing streaks.
- **Second art covers a counter -> fewer bad matchups -> pour points into both.** Caps: zero-sum 20 AttrP, pre-grade +1
  breath & 3-card limit, half Art XP, 3 shared active slots, ARTS_SCOPE `-5 vs pure main art` ceiling on hybrid dominance.
- **Planted -> bigger Guard & clinch defence -> survive -> win long.** Caps: Guard pool **4 max**, **1 soaked per hit**,
  expires at attacker's turn end, first MOVE each round +1 breath and public `PLANTED` badge invite kicking & disengagement;
  decision share <= 50% gate.

---

## 6. The Gauntlet map: a branching fight circuit

Today's Gauntlet is one straight line of 8 bouts (`run_rules.json`). The owner's ask - *"make map with different locations
for the player to select and go to make the gauntlet more interesting"* - should add **route judgment** without turning the
duel into a travel sim or breaking the measured 8-bout economy.

### 6.1 Shape: four venues, three columns each, eight bouts and four camp stops [proposal]

- A run is a **forward-only circuit of 12 stops across 4 venues (Acts)**. Each venue has **3 columns**:
  - **Column A - Undercard / League bout:** **2 Bout nodes** to pick between (different opposing art, school or rules chip).
  - **Column B - Around the venue:** **2–3 non-bout stops** drawn from **Gym / Training**, **Coach / Shop**, **Sparring
    event**, **Rest / Physio** (always at least two distinct kinds; Act IV Column B always includes Rest or Coach).
  - **Column C - Main card:** **1 standard Bout + 1 Tough Fighter (Rival)** to choose between in Acts I–III; in Act IV,
    Column C is the **Champion**.
  - Choosing one node in a column opens the linked nodes (usually both, sometimes a cross-link) in the **next** column. No
    backtracking, no repeating a cleared node.
- **Every run therefore has exactly 8 scored bouts** (4x A + 3x C + Champion) and **4 camp stops** - today's W/L-out-of-8
  tally, purses, pity timer (`pityEvery 3` counts scored-bout offers) and loss-answer rule keep their shape.
- **Losses do not end the run early** (as built today). At the end:
  - **Circuit clear:** all 8 bouts fought; end screen shows `YOU WON X OF 8`, deck `start -> end`, cuts, cash banked and why
    the key bouts turned.
  - **Belt won:** **beat the Champion AND finish with >= 5 wins of 8**. Pays the title bonus and credits the **real grade /
    belt gate** (ARTS_SCOPE: a major tournament/title can skip minimum belt time when eligible).
  - **Contender clear:** beat the Champion with **<= 4 total wins** - full final purse and Art XP, **no belt skip**, next
    circuit opens a direct title eliminator.

### 6.2 Locations, their fighters and their rules twists [proposal]

Every twist is **data on the venue / node's RULESET card + shown boosters**, never a bespoke code branch (ARTS_SCOPE 3:
legal lines, judge mode, tie-up length, edge meaning, referee SET triggers, `sta0` / `fat` start, boosters). Both men see the
badge before the route is chosen; symmetric twists hit **both** fighters.

| Venue (Act) | Look & place | Opponent builds | Rules twist on its nodes (picked per node, shown on chip) |
|---|---|---|---|
| **I. Local Club - Interclub Hall** | folding chairs, club crest, coach at ropes; your home gym hosts | **Club band:** **6–9 AttrP**, art ranks **1–5**, no ultimate, **<= 2 actives**, school starter or plain novice; boosters **0** (C Rival may show +1 health) | **Club smoker:** both men start with **+1 breath** (`sta0 + 1`, cap 10) and `once_fight` cards are greyed under novice interclub rules. A brand-new fighter's first-ever bout uses **LEARNER** + 3-step coach (S609); later bouts use FIGHTER bot. Alt lane: **Open mat interclub** (standard LIVE 1.6 / locked TEST rules, no twist) |
| **II. Regional Show - Small Hall or Sports Cage** | lights, walkout banner, regional belt on a table; neighbouring cities | **Regional band:** **10–13 AttrP**, ranks **5–10** (Grade 1), up to **3 actives**, no ultimate; boosters **0 to +1 health / +1 breath** | **Small-cage night:** cage edge; first successful `cage_cut` each round adds **+1 extra CAGE_PRESSURE** (still cap 3). Alt: **Kick commission night:** ring edge + kick rules with **kick quota** (< 2 kicks in a round = -1 judge point, scaled from WAKO Art. 6 per ARTS_SCOPE); grapplers warned before choosing |
| **III. National Tournament - Eliminator Bracket** | bracket board, two mats / one spotlight cage, press row | **National band:** **14–17 AttrP**, ranks **10–15** (Grade 2), **one ultimate allowed**, 3 actives; boosters **+1 health / +1 breath** (Rival: +2 health or +1 Read, shown) | **Same-night bracket:** both men start at **fatigue 1** (symmetric two-bouts-in-one-night rule; Rest's Ice & flush clears your starting 1); purse **+$25**. Alt: **Open scoring & strict breaks:** each judge's round card is shown at the bell; referee SET trigger breaks a **2nd consecutive clinch** immediately under striking rulesets, `standAfter = 2` strictly. Grappling lane: **Submission qualifier:** `standAfter = 3` replaces base 2 (Control's +1 still caps at 4), judge WEIGHT mode scores advances & sub attempts higher |
| **IV. Overseas Card - Title Night** | host arena, flags of the **schools represented**, main-event poster | **Title band:** **18–20 AttrP**, ranks **15–20** (Grades 3–4), **one ultimate + 3 actives**, one of ARTS_SCOPE's six pilot school kits; boosters **+2 health / +1 breath** (Champion: +2 health / +1 breath / **+1 Read**, as today's bout 8) | **Host tradition card:** venue ruleset follows the host school - e.g. **Bangkok stadium** (Thai held tie-up, inside position & knees legal), **Rio no-gi pavilion** (`standAfter 3`, submission judge weight), **Tokyo hall** (2-Grip jacket rules or clean-point amateur invitational), **Caucasus cage card** (cage wall + ABC aggression/cage order), **Philadelphia arena** (boxing-ring ropes + counter window emphasis), **Havana invitational** (amateur points judge mode, open scoring). **Championship corner** at title bout: round-3 break gives both corners **+1 extra breath** (`breakSta +1` on the last bell only) |

**Fighters on the map:** all opponents are **fictional generated characters** with a name, art(s), attribute spread, tree
picks, 3 actives, Fight Load and a **school shown by country and flag** (training tradition, never a people's nature -
ARTS_SCOPE 5). The eight stock names in `run_rules.json` (Danny Roe, Marco Vidal, Tomas Kerr, Ivo Brandt, Sami Okoro, Lev
Marsh, Rui Castell, Owen Hale) seed Acts I–II; overseas fictional regulars carry the six pilot schools in Acts III–IV.

**Fair opponent generation (seeded):** `makeRng(hashSeed(run.seed, 'map'))` lays out venues, stop kinds, opponent builds and
offers reproducibly. Rules: each act offers **>= 2 different opposing arts**; never **3 bouts in a row** against the same
art; at most **2 opponents per run** drawn from your build's weakest matrix cell unless you voluntarily pick a Rival node
whose art & school are shown up front; every generated build passes `reach(...)` playability (no dead ground cards without an
entry) and its band's AttrP / rank / slot caps.

### 6.3 The seven stop kinds and exactly what each gives [proposal]

| Stop kind | Scene & choice | Run-local gain | Persistent gain | Cost / cap |
|---|---|---|---|---|
| **1. Bout** | Versus -> full 3-round duel -> existing reward scene: **pick 1 of 3** real card faces or **SKIP +$35**; after a loss/draw **1 of 2** with **ANSWERS HIS `<family>`** when available; every 3rd bout offer shows a rare if pool has one | Purse **$100 W / $40 L or D**; card add or +$35; optional **1 cut** at **$50 + $25 x prior cuts** (`deckMin 15`, `deckMax 26`, `copiesMax 2`) | Fighter XP **100 W / 125 finish / 70 draw / 60 close loss / 40 loss**; Art XP **+10 main** (+4 finish/title) or +6 if <3 main-art plays; second art **half** (+5 / +3) if >=2 plays; levels -> **AttrP**, ranks -> **MP** | Half Fighter XP if opponent is >= 2 bands below you (min 20); `second_wind` stays out of offers until its v14 planner bug is fixed |
| **2. Tough fighter (Rival / Elite)** | Named rival poster: full build, ultimate or rare active, one habit teased; win or lose -> rare-leaning 1-of-3 (win) or 1-of-2 answer (loss) | Purse **$150 W / $50 L**; on a **win**, also pick **(a) Drill one card -1 breath (floor 1)** for this run **or (b) +$40 sponsor bonus**; normal cut allowed | Fighter XP **x1.25** (**125 W / 156 finish / 88 draw / 75 close loss / 50 loss**); Art XP **+4 over a normal Bout**; opens **Learn it the hard way** drill if he beats you; rival added to your file | Counts as that column's scored bout; drill shares the -1 breath bucket (replaces SP/tree discount); bonus upgrade only on a win |
| **3. Gym / Training** | Three pad-session cards: **Drill a move**, **Work with the art coach**, **Rebuild camp** | **Drill:** one run card gets **-1 breath** (floor 1; max 1 drill per card id, replaces other build discounts). **Rebuild:** pay normal attribute / tree respec fee or Attribute Token here | **Art coach:** **+6 Art XP** to one art and **half a school gap** (4 pad weeks' credit; all after 8) or opens one unlocked drill; **Rebuild:** re-spend refunded AttrP / MP | No purse, no Fighter XP; takes this venue's single camp stop |
| **4. Coach / Shop** | Corner table with 4 plain actions: **Cut**, **Corner plan**, **Scout tape**, **Camp services** | **Cut:** up to **2 cuts** here at rising `$50 + $25/step` price. **Corner plan** (**$40**): buy/swap Corner card (Legs / Cut / Footwork Load 1; Body / Stand-up Load 2; Mat ride / Inside clinch Load 3). **Scout** (**$30**): pins 1 habit + 3 most-used cards of **both** next-column fighters | **Camp services:** **Attribute Token $250** (once per run, held cap 1) or paid tree/attribute respec; scouted habits stay in that rival's persistent file | Cash only; `deckMin 15`; re-slotting actives & Versus 11-cut stay free everywhere |
| **5. Sparring event** | Pick 1 of 3 pad/spar goals matched to your deck (e.g. *land 2 kicks*, *stop a shot after a Read*, *get up from bottom once*, *win a round spending <= 2 breath on turn plans*); **one 4-activation round** vs a sparring bot (GREEDY / LEARNER), fresh bars, no damage carried out | Goal met: **+$25 gym stipend** or **+1 run drill reroll** (swap one run drill to another legal card). Missed: no cash | Goal met: **20 Fighter XP + 6 Art XP** (chosen art). Missed: **10 Fighter XP + 3 Art XP** | Paid **once per stop**; goals offered only where reachable by your deck (`reach`); no infinite farming |
| **6. Rest / Physio** | Three quiet recovery cards: **Ice & flush**, **Corner reset**, **Video & breathing** | **Ice & flush:** clears Same-night bracket starting fatigue for your next bout and pads your **lowest-health-ratio zone +2** for that bout only. **Corner reset:** free active re-slot **plus swap 1 run-deck card** for 1 legal pool/Known card (respecting `copiesMax` & pre-grade second-art cap) | **Video & breathing:** **+4 Art XP** and reveals **1 habit** of your next opponent (kept in his file) | No Fighter XP; +2 zone pad is once for the very next bout (never stacks with itself) |
| **7. Champion** | Title walkout vs the venue champion (public Title-20 build, one ultimate, 3 actives, school kit, shown boosters); standard post-bout scene, then run end | Purse **$250 W / $60 L**; end-of-run banking: **50% of unspent Run Cash** (rounded down) moves to **Fighter Savings** | Fighter XP **100 W / 125 finish / 60 close loss / 40 loss** (+**50 title bonus** on beating him); Art XP **+12 on belt win / +8 on contender win / +6 on loss**; **Belt won** (Champion W + >= 5 of 8) credits real grade/title-skip gate & opens next circuit tier + host venue pool | One per run, bout 8; belt never awarded below 5 wins |

### 6.4 Run-local vs persistent (no hidden carry-over) [proposal]

| Layer | Resets when you start a new Gauntlet? | Contents |
|---|---|---|
| **Run state** | **Yes** (fresh 16-card starter shaped by your equipped build) | Run deck adds & cuts, run-only `-1 breath` drills, temporary next-bout pads, Run Cash (starts **$0**), W/L record, `offers` / pity counter, scouted chips for this bracket |
| **Fighter build (persistent)** | **No** | Fighter XP & level (**<= 20 AttrP**), five attributes, main + second art, Art XP & ranks (**<= 19 MP/art**), tree spends, Known moves unlocked by **`[CARD]` tree nodes & drills** (Gauntlet reward picks feed the **run deck**, not permanent Known moves, so careers never bloat), earned belts/grades, school & gap progress, 2 saved loadouts, **Fighter Savings** (pays between-run respecs / camps), rival files & unlocked circuits |

Entering a run:
- **Campaign Gauntlet:** bring your fighter's real level/belts; venue bands above your level are genuinely hard (XP anti-farm
  only punishes farming far *below* you, never punching up), and cleared circuits unlock higher-tier circuits whose Club column
  starts one band higher.
- **Circuit (normalized) Gauntlet:** one toggle on the start card picks **Club / Regional / National / Title** normalization
  for you and the whole map (like New World's PvP bracket) for a fair leaderboard / bot-instrument run; pays **half Fighter
  XP**, full Art XP, no belt skip.

### 6.5 One map, sketched (seed `PC-6103`, playing Build 1 "Fence & Collar") [proposal]

Codes: `B` Bout, `R` Rival (tough), `G` Gym, `S` Coach/Shop, `P` Sparring, `T` Rest, `C` Champion. Boosters are
`(HP+/breath+/Read+)`. School flags name training traditions; every named fighter is fictional.

```
ACT I: LOCAL CLUB            ACT II: REGIONAL SHOW          ACT III: NATIONAL ELIMINATOR         ACT IV: OVERSEAS TITLE NIGHT
(Club 6-9 pts)               (Regional 10-13 pts)           (National 14-17 pts)                 (Title 18-20 pts)

[1A B] Danny Roe        ┌──>[4A B] Ivo Brandt          ┌──>[7A B] Tomas Kerr             ┌──>[10A B] Caio Nunes
 Boxer · smoker +1 br   │    KB · SMALL CAGE (0/0/0)   │    Wrestler · OPEN SCORING (1/1/0)  BJJ · Rio academy BR (2/1/0)
 (0/0/0)             *==*    [4B B] Sami Okoro         │    [7B B] Lev Marsh                 [10B B] Kiet Srisai
[1B B] Marco Vidal     *    Wrestler · KICK QUOTA      │    Boxer · SAME-NIGHT fat1 (1/1/0)   MT · Bangkok camp TH (2/1/0)
 KB · open mat (0/0/0)  │    (0/0/0)                   │                                     Thai tie-up rules
                        │                             │
[2A G] Home pads        │  [5A S] Cutman & promoter    │  [8A P] Wrestler spar:              [11A T] Ice & flush /
 drill / +6 AXP / respec*=   2 cuts · corner · scout*==*   Read+Sprawl goal (+20 FXP)      *==   corner reset / video
[2B P] Novice spar      │  [5B G] Regional dojo pads   │  [8B T] Tournament physio           [11B S] Intl corner table
 (+20 FXP / +6 AXP)     │    drill / gap work          │    clear bracket fat1               cuts · token $250 · respec
                        │                             │                                  *
[3A B] Niko Ferro    *==*  [6A B] Owen Hale          *==*  [9A B] Rui Castell                 [12 C] CHAMPION: Artyom Valev
 BJJ · smoker (0/0/0)   │    Boxer · SMALL CAGE (1/0/0)│    KB · OPEN SCORING (1/1/0)     *==   Wrestler+Boxer · Caucasus RU
[3B R] RIVAL: Kian Ward*   [6B R] RIVAL: Petr Sorin    │    [9B R] RIVAL: Ren Takahashi        U: Heavy Hips · 3 actives
 Boxer+WR · +1 HP (1/0/0)    KB · KICK QUOTA (1/1/0)   │    KAR+KB · Tokyo dojo JP             · ABC cage · R3 bell +1 br
                                                         · SAME-NIGHT fat1 (2/1/0)             · boosters (2/1/1) · purse $250

* == worked ledger path: 1A -> 2A -> 3B -> 4A -> 5A -> 6A -> 7A -> 8A -> 9B -> 10A -> 11A -> 12C.
    Edges join each column to same-row & adjacent-row next-column nodes with one cross-link per act; the full link list
    lives in map data behind a reachability test: every node can reach 12C, and 12C is reachable from 1A / 1B.)
```

**Worked route ledger (entering at Level 6, Run Cash $0, starter 16 cards, Build 1 base Load 7):**

| Stop | Result / choice | Run Cash | Deck (Load bulk) | Fighter XP | Art XP (Box / WR) | What changed on screen |
|---|---|---|---:|---:|---:|---|
| **1A Bout** Danny Roe (smoker) | **W decision**; take `left_body_hook` | $0 + $100 = **$100** | 16 -> **17** (+1) | +100 | +10 / +5 | `NEW Left Body Hook`; `+100 / 180 XP` toward L7 |
| **2A Gym** Home pads | Drill `hook` **-1 breath** (run) | **$100** | 17 (+1) | 0 | +0 | `hook 2 -> 1 br` (replaces SP Step +2 discount, never -2) |
| **3B Rival** Kian Ward | **W**; take `pressure_burst` (18 cards); Rival bonus: take **+$40 sponsor** | $100 + $150 + $40 = **$290** | 17 -> **18** (+2) | +125 | +14 / +5 | `NEW Pressure Burst`; rival file updated |
| **4A Bout** Ivo Brandt (small cage) | **Close L**; take `sprawl` (answers his kick/shot family as tagged) | $290 + $40 = **$330** | 18 -> **19** (+3 -> **Load 10 PLANTED**) | +60 | +6 / +3 | Versus warns `PLANTED: first MOVE +1 br`; why line names cage loss |
| **5A Coach** Cutman & promoter | **Cut `reset_distance`** ($50, next cut $75); **Scout** both col-6 fighters ($30) | $330 - $80 = **$250** | 19 -> **18** (+2 -> **Load 9 BALANCED**) | 0 | 0 | `CUT Reset Distance 19 -> 18`; habits pinned on 6A / 6B |
| **6A Bout** Owen Hale (small cage) | **W TKO (body/legs)**; **SKIP +$35** | $250 + $100 + $35 = **$385** | 18 (+2) | +125 | +14 / +5 | Purse & TKO tag; Load stays Balanced |
| **7A Bout** Tomas Kerr (open scoring) | **W decision**; take 2nd `body_jab` | $385 + $100 = **$485** | 18 -> **19** (+3 -> **PLANTED**) | +100 | +10 / +5 | Round cards shown at bell; `NEW Body Jab (2)` |
| **8A Sparring** Read + Sprawl goal | Goal met in 1-round spar; take **+$25** | $485 + $25 = **$510** | 19 (+3) | +20 | +6 / 0 | Goal tick; +20 FXP |
| **9B Rival** Ren Takahashi (same-night) | **L**; **SKIP +$35** (already holds `sprawl` / `step_out`) | $510 + $50 + $35 = **$595** | 19 (+3) | +50 | +6 / 0 | Opens `Learn it the hard way: step_out counter-distance` drill; running tally after 9B: **4 wins (1A, 3B, 6A, 7A), 2 losses (4A, 9B)** |
| **10A Bout** Caio Nunes (Rio mat) | **W decision**; **SKIP +$35** and **cut `shoulder_feint`** ($75) to drop back to 18 cards | $595 + $100 + $35 - $75 = **$655** | 19 -> **18** (+2 -> **BALANCED**) | +100 | +10 / +5 | `CUT Shoulder Feint`; Guard back to 3, MOVE untaxed |
| **11A Rest** Corner reset | Re-slot `Level Change` -> `Corner Avalanche` for the champion's shot-heavy file | **$655** | 18 (+2) | 0 | 0 | `SLOT 3: Level Change -> Corner Avalanche (NEW)` |
| **12C Champion** Artyom Valev | **W decision** -> **6 wins of 8 -> BELT WON** | $655 + $250 = **$905** -> banks `floor(905/2) =` **$452** to Savings | 18 final | +100 + 50 title | +12 / +5 (half if >=2 WR plays) | Belt card, grade-skip credit if eligible, `16 -> 18` deck summary |

Totals on that path: **6–2**, **830 Fighter XP**, **88–92 Boxing / 33 Wrestling Art XP** (before grade gates; 92 Boxing if 9B logged >= 3 Boxing plays), **$452**
banked toward a paid respec or camp. Notice the decision the map created twice: taking cards pushed **deck bulk** over the
Balanced/Planted line (Load 9 -> 10), so skipping/cutting at 5A and 10A was a real build choice, not busywork.

### 6.6 Map loops, caps and probe [proposal]

- **Deeper venue -> tougher budgeted builds -> bigger XP / rivals / belts -> stronger fighter -> higher circuit.** Caps:
  forward-only 12 stops, 8 bouts, region AttrP / rank / ultimate caps, half XP vs far-weaker bands, 20-AttrP & 19-MP ceilings,
  belt needs Champion W + >= 5 wins, normalized circuits pay half Fighter XP and no belt skip.
- **Take more cards -> bigger deck -> more options but +Fight Load bulk & more dead draws.** Caps: `deckMax 26`,
  `copiesMax 2`, `max(0, deck - 16)` Load, `deckMin 15` on cuts, rising cut cost, skip +$35 alternative; no free redraw.
- **Rival greed -> faster Art XP / cash / drills -> harder fight & bracket fatigue risk.** Caps: Rival upgrade only on a win,
  bracket `fat 1` is symmetric & clearable only by spending a Rest stop, at most one Rival per act column C.
- **Smallest map probe:** harness plays seeded maps with three route policies (**greedy-Rival**, **balanced Gym/Coach**,
  **survival Rest**) x the 6 build families x 200 seeds each at National normalization: target clear (**>= 5 wins**) in
  **35–55%** of runs and belts in **15–35%**; best vs naive route policy gap **+3 to +8** win points (map matters, duel still
  decides); no camp-stop kind chosen **> 70%** in its column across matchups (Rest **15–45%** when fatigued / PLANTED);
  cuts **1–3**/run, wallet never < $0, no offer without a playable pick; all 12 nodes reachable to Champion in 100% of seeds
  (graph check), average camp-stop decision <= 3 clicks with zero pop-up stacks.

---

## 7. What the player sees

House rules kept throughout (S544, S545, S546, S586, S597, ARTS_SCOPE): a decision is a **scene with real card faces**, not a
spreadsheet or an icon-tile pop-up; after a click you **land where the change lives** with plain `was -> now` words, **NEW** on
what changed and **one** pulsing next action; little text on the face, the breakdown in our hover panel; **no glow**, no card
cut by the bottom of 1920x1080 (BOUNDS check); odds on every option from the same pure module; at most **two meters** in the
ring; plain menu words (`Build`, `Arts`, `Deck`, `Map`, `Coach`).

### 7.1 The screens, in a few lines each [proposal]

1. **Main menu / Single Bout setup.**
   `SINGLE BOUT`, `THE GAUNTLET`, `YOUR FIGHTER` (opens Build), `HOW TO PLAY`, `SETTINGS`. A plain corner tag says
   `2 POINTS TO SPEND` when AttrP or MP waits. Single Bout adds one `RULES & BUDGET` strip: **Normalized** (`Club 6 /
   Regional 11 / National 16 / Title 20`) or **Custom** (your real build vs his real build), plus ruleset and difficulty
   (`LEARNER / FIGHTER`). New players still get the LEARNER first bout and 3-step turn-1 coach.

2. **Build screen (`Your Fighter > Build`).**
   Left: your man in MMA kit, school **country & flag** badge (with his edge and cracked-gap weeks on hover), real belt/grade,
   level and XP bar. Centre: **five bars (2–10)** - Power, Speed, Craft, Grappling, Conditioning - each with **four pips**
   (4 / 6 / 8 / 10) and `+ / -` while points are unspent. Right: **three live card previews** (a heavy, a FAST strike, a
   grapple or answer) whose breath / damage / hit % / control % update `was -> now` as you hover `+`, before you confirm.
   Bottom: Main & Second art chips (`BOXING · SP 17 · STEP +1 · +1 Power = STEP +2`), the **Fight Load** bar
   (`Mobile 0–5 | Balanced 6–9 | Planted 10+`, with a `you` marker), two saved **Loadouts**, and **Respec** (`FREE` or
   `$320`, or `1 TOKEN`). Level-up lands here: top line `LEVEL 7 -> 8 · +1 POINT`, `NEW` on any newly lit pip, one pulsing
   `PLACE POINT` -> `BACK TO MAP`.

3. **Arts / Tree screen (`Your Fighter > Arts`).**
   Top strip: Main art, Second art, then the other arts with rank (`RANK 11`), XP bar and `GRADE GATE` lock where rank 5 / 10 /
   15 / 20 waits on a real belt or coach grade. Two columns show that art's **two trees** in seven rows: **square** actives,
   **round** cards / stamps / passives, two upgrade circles hanging under each active, and the **ultimate** at the bottom
   (`10 IN THIS TREE + GRADE 2`). Hovering a node shows the exact card face(s) or `was -> now` rule it touches. Buying a
   `[CARD]` lands on **Deck** with `NEW` on the added / swapped card; buying an `[ACTIVE]` lights the **3-slot tray** at the
   bottom to choose `SLOT 1 / 2 / 3` inline. `RESPEC BOXING` sits beside `MP LEFT` with its plain price (`FREE` to rank 10,
   then `$15 x rank`).

4. **Deck & Versus screen (before FIGHT).**
   His side: portrait, public five-bar spread, arts, ultimate (if any), **three slotted abilities with their CDs**, school
   edge & gap, scouted habit, `MOBILE / PLANTED` badge, shown boosters, and the **RULESET & venue twist** in one line
   (`SMALL CAGE: first cage cut each round adds +1 pressure`). Your side: run-deck grid (or **`DEALT 11 OF 13 KNOWN`** cut row
   in scale-up), the **3 Signature slots**, **Corner card** choices, and the **Fight Load** bar (`LOAD 9 · +1 LOAD = PLANTED`).
   Clicking a card / slot / corner updates numbers and Load immediately with `NEW`; illegal cuts or fourth pre-grade
   second-art cards say why inline (`SECOND ART: 3 OF 3 UNTIL FIRST GRADE`). `FIGHT` locks the build for that bout.

5. **Gauntlet Map screen (`The Gauntlet`).**
   One wide circuit board across the four venue banners - **Local Club -> Regional Show -> National Eliminator -> Overseas
   Title Night** - three columns per venue. Each node is a card: opponent portrait or stop painting, name, art & school flag,
   stop kind, rules-twist chip, boosters (`+1 HP`), reward line, its own button. Top strip: `3 W - 1 L (BOUT 5 OF 8)`, Run
   Cash, Fighter Savings, level / unspent AttrP, art ranks / unspent MP, belt requirement (`BEAT CHAMPION + 5 WINS`). Your
   taken route is stamped `W` / `L`; reachable next nodes are framed plainly (no glow); visited branches stay visible.
   Gym / Coach / Sparring / Rest open as small scenes of 2–4 choice cards, then land on **Deck**, **Build** or **Versus**
   with `was -> now` and `NEW`.

6. **In the ring (card panel, fighter plates, `?` strip).**
   - **Ability dock:** three faces beside your basics with AP, green breath number, Momentum pip and **`READY` / `IN 2`**;
     cooling or unmet ones sit under **NOT NOW** with the reason (`COOLING: IN 2`, `NEEDS BODY HIT ON THIS STRIP`,
     `OFF RANGE: +1 BREATH`, `BLITZ ALREADY USED`). **Speed 10 Blitz** is a small toggle by `GO` (`BLITZ +1 AP · ONCE A BOUT`).
   - **Fighter plates:** only decision-relevant chips - school edge icon, `MOBILE` / `PLANTED`, each **ready offensive
     ability** (`DIG & RISE · READY` / `IN 2`), hurt-line ticks on head/body, and **at most two meters** (main-art meter +
     Control / position). Attribute totals stay on hover / Versus, not five extra bars in the ring.
   - **Cards & `?` strip:** hand cards show final numbers plus a small stamp dot when a family/threshold moved them; hover
     breaks down `base -> build (best source) -> taxes = final`. Off-range keeps TEST 1.8's `OFF RANGE` tag. His committed
     offensive ability shows a **`SIG` notch** on its `?` back beside `STRIKE` / `GRAPPLE`; Read, second answer after Read,
     sure-stop preview and lethal mark all read the same pure odds.

7. **After the bout, level/rank-up and run end.**
   The current reward scene stays: result, `WHY` line, purse, W/L tally, **pick 1 of 3** real faces (or 1 of 2 with
   `ANSWERS HIS ...` after a loss), `SKIP +$35`, `CUT $50+`, `YOUR DECK`. One slim strip above the picks animates **purse ->
   Fighter XP bar -> Art XP bar** before you choose, so progress is visible moving into the decision. If a level or Grade
   Rank lands, `SPEND 1 POINT` leads to Build / Arts (`NEW` marked) and straight back. Run end keeps `YOU WON X OF 8` and
   deck `start -> end`, adds the **12-stop route ribbon**, **BELT WON / CONTENDER**, `RUN CASH $905 -> BANKED $452 SAVINGS`,
   drills opened (`Learn it the hard way`), and `SAVE AS LOADOUT 2` / `NEW CIRCUIT`.

### 7.2 Menu wiring table (every place each mechanic appears) [proposal]

| Mechanic | Menus where it is seen / clicked | Wired to (pure data / rule hook, web + Godot port) | `Was -> now` / NEW feedback |
|---|---|---|---|
| Five attributes & `BAND` | Main menu badge; Build; Versus (his bars); in-ring hover | Fighter profile resource / run state -> `BAND` + shared `odds` / `recovery` / `reactionScore` (`MDOdds.gd` port) | Card previews on hover `+`; level-up lands on Build with `NEW` pip |
| Attribute thresholds (4/6/8/10) | Build pips; Versus; in-ring triggered chips; NOT NOW (`Blitz`) | Data table `thresholds` keyed by attr & value -> cost/odds/turn-start & Build Spark counters | Pip lights `NEW`; first trigger logged & shown as plain chip |
| Art pairs & SP Step | Build art chips; Arts header; Deck & card hover; in-ring cards | Art data `{primary, secondary}` -> `SP` / `Step` inside shared cost/damage/control functions | `SP 17 -> 18 · STEP +1 -> +2`; stamped card faces |
| Second-art tax & grade lift | Build second-art chip; Arts; Versus cut; Deck; NOT NOW | Art grade field -> `+1 breath` after discounts & `<= 3` second-art cards pre-grade | `+1 BREATH UNTIL FIRST GRADE`; promotion removes tax with `NEW` |
| Two trees, `[CARD]` / `[FAMILY]` / `[PASSIVE]` / `[ULTIMATE]` | Arts; Deck; Versus; in-ring stamps & chips | Per-art rank/XP/MP + node table; `[CARD]` -> Known / run swap; stamps -> family bucket | Node buy lands on Deck / Build; `10/10 IN TREE + GRADE 2` state |
| Slotted actives & cooldowns | Arts slot tray; Versus; in-ring dock & plates; `?` `SIG` notch; Rest re-slot | `f.abi[] {id, clock, usedAct}` in match state, ticked at `startActivation`, public in bot view | `SLOT 3: old -> NEW`; `READY -> IN 3 -> ... -> READY` |
| Fight Load (Mobile/Balanced/Planted) | Build bar; Versus bar; Map deck warning; in-ring badge | Load sum from slots + corner + stamps + deck bulk -> Guard pool / first-retreat / first-MOVE hooks | `LOAD 9 -> 10 · BALANCED -> PLANTED` before confirm |
| Corner card & scouting | Coach/Shop; Rest; Versus; between rounds; Read panel | `FIGHT4CORNER`-style corner hook + scouted habit / last-round strip | Corner pick `NEW`; habit pinned on Read panel |
| Gauntlet map & stop rewards | Main menu -> Map; camp scenes; reward scene; run end | Seeded map graph + stop table -> `run.mjs`-style pure reducer + RULESET preset + boosters | Node stamp `W/L`; camp choice lands on Deck/Build/Versus |
| Respec, tokens, loadouts, savings | Build; Arts; Gym/Coach; Champion banking | Wallet (`runCash`, `savings`, `attrToken <= 1`), level/rank fee functions, 2 loadout slots | `$320 -> $0 · 20 POINTS REFUNDED`; `BANKED $452` |

---

## 8. Risks: what could break the duel or bury the player, and what to cut first

### 8.1 Risk register (balance, number load, bots and content) [proposal]

| # | Risk | How it breaks the duel or buries the player | Earliest warning signal | Brake already in this design | Fallback / cut |
|---|---|---|---|---|---|
| R1 | **Discounted heavy-strip burst** | Heavy Step +2 (-1 breath) + A1a / F2 + Power 6 body/legs +1 lets 3 heavies land cheaply; `3x Cross` or `body_jab -> Dig & Rise -> hook` becomes the fixed best plan and pushes early KOs/TKOs (Heavy hands already moved early endings +7.9 in PROGRESS4) | Early endings **> +5** over TEST 1.8; finishes > 60%; any heavy-rotation script **> 55%** target / **> 60%** fail | Heavy damage capped +1 card bucket (+1 more BODY/LEGS only); -1 breath max floor 1; same-kind replaces; `kdDamage` & crit +2 untouched | Drop heavy Step +2 breath discount (make Step +2 give +1 A only, or cap SP at Step +1 = arm S1) before touching base cards |
| R2 | **Craft becomes the everything stat** | Craft feeds strike accuracy, strike defence, reaction `pmod`, grapple defence, ground/sub `pmod`, Reads and counter damage; everyone goes Craft 8–10, bouts stall to judges, unread play dies | Craft highest marginal value (**> +6** per threshold) or present at 8+ in **> 65%** of top builds; decisions **> 50%**; Read premium **> +18** | Crit term frozen at `min(3, BAND(Craft))`; Read cap 3; `readStakes` stays 3; reaction +1 cap | Cap Craft's `pmod` contribution inside `defenseScore` at `BAND(Craft) <= 3` unless Craft is primary or secondary of your main art, or move Craft 6 / 10 Read pips to corner-only |
| R3 | **Conditioning is mandatory or always dumped** | Like New World's CON tension: +HP + recovery + bell + Guard either makes finishes < 45%, or every damage build dumps it to 2–5 | Conditioning >= 6 in **> 70%** or **< 25%** of Title builds; finishes **< 45%** when Cond 6 + Planted stack | Scales no art SP; recovery cap stays 2 (Cond 8, not 10); Guard global cap 4 & per-hit 1; status lines keep damage-taken distances | Reduce Cond 6 to `+1/+2/+1` or move +HP to Cond 8 and give Cond 6 a once-a-round winded-recovery floor of **1** (never 0 lock) |
| R4 | **Shared-stat hybrids beat pure arts** | Power bridges (Box+WR, Box+Sambo, MT+BJJ) or Speed/Craft (KB+Karate) get Step +2 in **both** arts while pures get one | Cross-trained man **> -5** vs pure main-art mirror *and* > 55% vs field; pure pick share collapses | Zero-sum 20 AttrP (Speed / Cond / third stat starved); pre-grade 3-card cap & +1 breath; half Art XP; 3 shared active slots | Restrict second art to **defence + entries** until Grade 2 (strict ARTS_SCOPE defence-first), and bar second-art ultimates to main art only |
| R5 | **Always-ready actives flatten deckbuilding or Reads** | Guaranteed openers beat draw variance; bots spam `READY` rotation; `SIG` notch either makes defence automatic or leaks too much; reaction active crowds hand answers | A3 vs A0 **> +6**; one active slotted in **> 65%** of winning builds; `fire-when-READY` script **> 55%**; Read premium **> +18** or **< +8** | 3 shared slots (1 reaction max, normal token); AP/place/breath paid; CD in own turns, no jab push; `SIG` notch reveals only "an ability", not which | Cut `[A-UP]` sub-nodes first; raise offending active `CD +1` or make its ready chip generic `SIGNATURE READY` (name on scout/Read only) |
| R6 | **Clock off-by-one & LOOKAHEAD blow-up** | Turn vs reaction clocks disagree across bells; 3 extra always-available cards multiply 4-place permutations, slowing bot gates and .exe turns | Unit/golden tests on T1/T4/bell/reaction ticks; LOOKAHEAD median **> 1.5x** TEST 1.8 ms/bout | Single `clock = CD + 1` on use, `-1` at own `startActivation`, no bell tick; canonical setup ordering & plan cache in bot search | Cap bot candidate setups to top-1 active setup + hand setup; port identical golden clock fixtures to `MDOdds.gd` before UI |
| R7 | **Fight Load breakpoint camping & anti-draft incentive** | Players game `Load 5` / `Load 9` like NW's 12.7 medium-chest trick; `max(0, deck - 16)` punishes taking Gauntlet cards (perverse SKIP spam); Planted + school clinch breaks clinch bar | One band **> 60%** adoption or **> 60%** pairwise; SKIP taken **> 45%** while deck < 20; budgeted clinch **> 45** | No ±damage by band; Load preview before confirm; Guard cap 4 / per-hit 1; public badge | **Cut 1:** remove deck-bulk term first; if still camped or confusing, cut Fight Load entirely and keep the Corner card alone |
| R8 | **Numbers & dual-sheet overload** | Old 8 stats + new 5 + `BAND` + `pmod` + `SP` + `Step` + buckets + Load + 3 currencies reads like a tax form; violates S544/S545 | Playtester cannot say why Cross changed in <= 10 s; choice cards > 4 facts; BOUNDS / tooltip walls | Old 8 stats **deleted**, replaced by `BAND`; non-negative `SP = 2(P-2)+(S-2)`; final numbers on faces, one best source per bucket; details on hover | Cut thresholds to **two per attribute (4 & 8 or 6 & 10)** and drop Build Spark micro-triggers before adding any tutorial wall |
| R9 | **Persistent stats beat cards (or grind walls)** | Veteran facerolls Club nodes; newcomer gets stat-checked at Overseas Title; opponent seed stacks hard counters | Built-vs-unbuilt **> +12** at equal skill; campaign clear rate swings wildly by entry level; > 2 worst-cell opponents in a run | Region budgets & circuit tiers; normalized circuit toggle; half XP only downward; public builds & free Versus re-cuts; anti-counter-streak generator | Normalize each venue's bout to `min(your band, venue cap + 1)` in campaign early acts, or gate campaign entry band per circuit |
| R10 | **Fourteen-art content explosion** | 14 arts x 38 nodes = **532 nodes**, ~84 actives, new cards x schools x rulesets cannot be balanced before the 2-hour build | Any new art outside 40–60 under its ruleset; dead nodes < 5% use; critic DEPTH < 7 | Approved order keeps all 14 **after** the 2-hour build; one skeleton & RULESET data; <= 16 cards/art; Capoeira add-on only | Ship scale-up probe with **Boxing + one counter-art**, then 4 live arts + Muay Thai / Judo; hold the rest until each passes |
| R11 | **Economy & farming exploits** | Spar XP loops, Rival loss farming, loadouts bypassing respec fees, banking inflation making fees meaningless (or starvation) | Wallet growth / run out of line; respec every stop; spar share > 15% of lifetime FXP; cuts < 1 or > 4/run | Forward-only DAG; spar paid once/stop (20 FXP); Rival upgrade on win only; loadouts never waive fees; token cap 1; 50% bank | Cut token shop at Coach (`$250`) first; move in-run respecs to Gym only; set bank rate by harness wallet curve (25–50%) |
| R12 | **Attrition / control snowball & zero-breath lock** | Chop + LIMPING + winded + `ribPen` + fatigue can hold recovery at 0; Combo U-P + Momentum + KD rewards make round-3 comebacks dead | Opponent recovery == 0 on **> 8%** of activations; man behind after R2 wins **< 10%** (or **> 25%**); leader Momentum saturation | `chopStack 0` kept; `ribPen` 1 turn; Control cap 3 / escape tax +2 / escape -2 / bell -1; ref stand-up gives bottom +1 Momentum; U-P breaks on FULL; no hurt-head nodes | Give winded a **minimum activation recovery of 1** unless `fat >= 5` (probe arm), and enforce shared Build Spark +1 Momentum/round strictly |

### 8.2 What I would cut first (in order, with the trigger) [proposal]

1. **Cut 1a: the deck-bulk term in Fight Load** (`max(0, deck - 16)`). *Trigger:* non-full-deck SKIP rate > 45% or players
   feel punished for taking cards. *Cut 1b: all of Fight Load* if one band > 60% adoption / win share or the bar needs counting
   by hand. **What remains:** attributes, SP, trees, actives, map, and ARTS_SCOPE's single pre-bout **Corner card**.
2. **Cut 2: Heavy Step +2 breath discount, then Step +3** (fall back to arm **S1**, Steps -1..+1). *Trigger:* early endings
   > +5 over TEST 1.8, finishes > 60%, or `3x heavy` script > 55% target / 60% hard cap. **What remains:** +1 heavy family
   damage, FAST hit steps, grapple control steps - the PROGRESS4 levers that showed without doubling turn burst.
3. **Cut 3: half the attribute thresholds and the small Momentum/breath triggers** (keep **two pips per attribute**, e.g.
   **4 & 8**; drop Power 8, Speed 8, Grappling 10 first). *Trigger:* any threshold > +6 alone, Craft/Cond mandatory, or
   players cannot track why a resource ticked. **What remains:** clean even-grade breakpoints and tree/map decisions.
4. **Cut 4: `[A-UP]` active-upgrade sub-nodes** (six per art become folded into the base active; trees shrink or fill with
   `[CARD]` / `[FAMILY]`). *Trigger:* LOOKAHEAD > 1.5x, only fully-upgraded actives ever slotted, or tree UI too dense.
   **What remains:** two trees, 19 MP, 3 actives per tree, 3 shared slots, 10-point exclusive ultimates.
5. **Cut 5: second-art offence before Grade 2 and second-art ultimates.** *Trigger:* Power- or Speed-bridged hybrids beat
   pure main arts by more than ARTS_SCOPE's -5 mirror bar while also winning > +15 vs their target. **What remains:**
   defence-first cross-training (Sprawl, Underhook, Check, Frame, entries) and real first-grade progression.
6. **Cut 6: bespoke map twists and playable 1-round Sparring.** *Trigger:* schedule / bug risk before the 2-hour build.
   Keep **four RULESET presets** (Club smoker, Small cage, Open scoring / strict break, Host ABC) and make Sparring a
   three-card pad-goal scene paying the same capped XP. **What remains:** four venues, 12 stops, 8 bouts, branching route.
7. **Cut 7: every art past the pilot set until proven.** Ship Boxing (full trees) against the existing Kickboxing /
   Wrestling / BJJ pools, then add arts one at a time behind the 10-gate + 7+ DEPTH bar; fourteen arts stays the
   post-2-hour commitment, not a day-one balancing debt.
8. **Never cut:** one pure odds/cost source for UI + resolver + bots, shown odds on every option, Read & answer integrity,
   the no-hand-swap rule, and the 10-gate instrument with the fresh-seed fixed-plan grid.

---

## 9. DEPTH self-score and what would take it to 10

**Self-score for DEPTH: 7.5 / 10.** (Above the current **7** keep-bar of S596; not yet an 8+ proven mechanic under S534 because
none of the new numbers has run on our bot instrument. **No fun / PLAY score**: rated only after the owner plays it.)

**Why it earns more than a flat stat-stick (the depth that is really here):**
- **Three scarcities that argue with each other:** **20 AttrP** across five bars and even pips, **19 MP** against 38 nodes
  with a 10-point exclusive ultimate, and **3 shared active slots** plus an **11-card cut / capped run deck**. A point spent
  making Boxing heavier is also a point not making Wrestling safer or lungs deeper.
- **Scaling lands where our own measurements say a player and a bot can feel it:** whole **Steps** on **families**, heavy
  damage capped at +1, body/leg TKO support, breath and control dials, and discrete rule thresholds - not +5% on one card
  (PROGRESS3) and never more crit or hurt-head damage (LOCK1A).
- **In-fight counterplay survives the RPG layer:** reactions take no SP, FULL stays <= 90%, Reads stay capped at 3, offensive
  actives carry public readiness and a `SIG` wind-up for Reads, U-P still dies to a clean stop, U-C expires after one straight,
  and referee / escape / sweep rules still cut Control and Threat.
- **Deckbuilding extends between bouts instead of only "pick 1 of 3":** public opponent builds + venue RULESET twists make
  the Versus cut, corner card, active slots, cuts vs skips, Gym drills, scouting and Rival-vs-Rest routing all pull on the
  same limited purse and deck - and ARTS_SCOPE's real belts, coach grades, six schools and defence-first second art plug in
  as gates rather than a parallel game.

**Why it is 7.5 and not 10 yet:**
1. **Unmeasured interactions:** Craft touches five formulas; Power-bridged pairs can reach Step +2 in two arts at once;
   heavy Step +2's breath discount beside Power 6 body/legs could create one dominant burst/TKO script.
2. **Fight Load's deck-bulk term fights deckbuilder joy:** needing to cut back to 18 to stay Balanced (worked in 6.5) may be
   interesting discipline or may just teach players to press SKIP. That is a genuine open design risk, not a settled virtue.
3. **Only Boxing's 38 nodes are fully specified:** the other arts have complete two-tree structures, actives and ultimates,
   but not 19-node row-by-row tables yet; cross-art node power cannot be scored at 9–10 on sketches.
4. **Persistent build vs run fairness is designed but unfelt:** two wallets (Run Cash / Savings), campaign vs normalized
   circuits and belt gates need harness economy runs and a real greybox playthrough before claiming they never wall a player.
5. **Cognitive budget is close to full:** five bars x four pips + SP + Load + CDs + venue chips only stays readable if the
   final-number card face and hover breakdown carry the weight; one more subsystem would tip it into spreadsheet territory.

**What would take it to 10 (most important first, concrete enough to build and measure):**
1. **Pass calibration + SP-only gates with real diversity, not one solved spread.** Reproduce / re-baseline TEST 1.8 with the
   four Title presets, then run S0 / S1 / S2 at National and Title: 10/10 gates, families 45–55%, pairings 40–60%, finishes
   45–60% & early endings <= +5, Read premium +8 to +18, fixed plans <= 55% target (60% fail). Add a **breakpoint diversity
   audit**: at least **3 distinct spreads per art** (e.g. heavy Power-led, balanced primary/Craft, threshold-skewed) within
   **3 win points** of that art's best spread; if one spread wins by > 3, flatten the outlier pip before building trees.
2. **Prove Craft and Conditioning are choices, not taxes.** Marginal audit keeps every threshold <= +6; Craft 8+ sits in
   **30–65%** of top builds (else split strike defence toward Speed or cap Craft's defensive `pmod` off-Craft arts);
   Conditioning 6+ sits in **30–60%** while finishes stay 45–60% and zero-recovery activations stay <= 8%. Cross-trained
   hybrids pass ARTS_SCOPE's **within -5 vs pure main art / +15 vs target** simultaneously.
3. **Greybox Boxing's full trees + 3 slots, then write three more arts to the same 19-node bar.** Pressure U-P, Counter U-C
   and no-ult hybrid each land 45–55% vs the field and 52–58% vs unskilled equal-attribute Boxer; each ultimate is **+3 to
   +7** over an equal-point non-ult spend; 3 actives are **+3 to +6** over 0, no active > +4 alone or > 65% slot share;
   `READY`-spam scripts <= 55%; LOOKAHEAD <= 1.5x runtime with golden clock parity in JS and Godot. Then draw **Kickboxing,
   Wrestling and BJJ** node-for-node (38 each) and repeat pairwise so depth lives across arts, not only inside Boxing.
4. **Settle Fight Load with an A/B probe and keep only what earns its bar.** Compare **Load without deck bulk** vs **with
   deck bulk** vs **Corner-only**: require all three bands 40–60% pairwise and 25–60% adoption, budgeted clinch <= 45, and
   non-full SKIP <= 45%. If with-bulk fails and without-bulk passes, drop bulk; if both fail, ship Corner-only and spend the
   saved complexity on richer tree counter-nodes.
5. **Make route choice measurably matter without rigging matchups.** Seeded opponent-build generator + 200-map runs x 6–8
   build families x 3 route policies: clear (>= 5/8) **35–55%**, belt **15–35%**, best-vs-naive route **+3 to +8** points,
   no camp stop > 70% column share, Rest 15–45% when fatigued, 1–3 cuts/run, no unplayable offers, 100% Champion
   reachability, and end-card `WHY` separating *build mismatch* from *turn decision* so losses teach rather than mystify.
6. **Prove the 3-run economy and respec loop.** Across simulated win/loss streaks, a losing run still yields ~0.5–1 level of
   progress without trivializing the next circuit tier; one good run banks roughly one mid-level respec (worked: **$452**),
   loadouts cannot dodge fees, and a fighter walled by a counter can pivot build inside **one** Gym stop + one run's purse.
7. **Pass the screen comprehension gate and two fresh critics.** At 1920x1080 with BOUNDS clean and zero pop-up stacks, a new
   player places 6 points, slots one active and states why Cross changed in **<= 3 minutes** with <= 4 facts per choice card;
   two fresh critics (one code-checked) score **DEPTH >= 8** (target **9+** once steps 1–6 hold) and **BALANCE >= 7** before
   full build, and only then scale to six schools and the fourteen arts.

**The 10/10 decision moment, drawn in words (stays inside this file; no extra mockup file per task rules):**

```
MAP (Act II col C)             VERSUS (one click, no pop-up)                 BUILD / DECK (what changed)
+-------------------+          +----------------------------------------+    +-------------------------------+
| BOUT: Small cage  |   GO     | HIM: Boxer+WR · Power 10 Grap 7 Spd 2   | -> | CUT Reset Distance  19 -> 18  |
| +1 HP · KB        | -------> | DIG & RISE READY · LEVEL CHANGE READY   |    | LOAD 10 PLANTED -> 9 BALANCED |
| RIVAL: Kick quota |          | YOU: LOAD 9 (+1 = PLANTED) · 18 cards   |    | NEW: Sprawl in for Step Out   |
+-------------------+          | [11-cut] [3 slots] [Corner: Legs] FIGHT |    | Cross: 3 -> 4 dmg, 2 -> 1 br  |
                               +----------------------------------------+    +-------------------------------+
Then in the ring: his DIG & RISE chip reads READY; a SIG back appears at CLOSE; your Read -> fitting High Guard preview
reads SURE STOP + 3; after the bell the end card says WHY ("stopped Dig & Rise twice; body hooks winded him in round 3"),
XP bars move into the reward pick, and the map opens the next fork. Every number on screen came from one pure function.
```

---

## Feedback loops (every loop this design creates or feeds, and its cap)

House requirement (S541): every loop is named with its cap **before** any probe. **One-rep trial method:** before the full
instrument, run **40 bouts per arm** (mirrored seats, National and Title) logging each loop's firings, resources granted per
round, clamp hits (`90%` hit/control/FULL), recovery-0 turns, early endings and fixed-script share. Because *already winning*
causes many triggers, measure a trigger's causal lift on a **cloned state at trigger time with that single trigger disabled**
(the DEADTURN2 D2 copy-state method), not raw "won when triggered" correlation.

| # | Loop | Direction / danger | Hard cap(s) | One-rep & full-instrument check |
|---|---|---|---|---|
| L1 | **Win -> Fighter XP -> level -> +1 AttrP -> stronger families / pips -> more wins** | Positive across bouts; veteran faceroll or grind wall | **20 AttrP** total (**30** across bars), **10/bar**, L1–15 rising XP (`60+20L`), half XP vs >= 2 lower bands (min 20), region-budgeted PvE, normalized Single Bout / Circuit bands, respec fee `$40 x level` past L5 | FXP/run ~500–850; built vs unbuilt equal-skill **+8..+12**; campaign clear by entry band within target; no early-act faceroll > 65% |
| L2 | **Commit art cards -> Art XP -> rank / Grade-Rank MP -> `[CARD]`, stamps, actives -> commit art more** | Positive per art; main-art lock-in or sheathed second-art grind | **19 MP/art**, rank cost `8+3(r-1)` (665 total), ranks 5/10/15/20 gated by **real belts/coach grade**, second art **half XP** & requires >= 2 plays, spar +6 once/stop | Ranks reached by bout count (~5 / 17 / 35 / 60); second-art XP <= ~55% of main; every bought node used >= 5% or flagged |
| L3 | **Cross-train to cover a counter -> fewer bad matchups -> invest in both arts -> wider coverage** | Positive toward the "everything man" | Zero-sum 20 AttrP; pre-grade **<= 3 second-art cards** & **+1 breath** after discounts; half Art XP; 11 dealt / `copiesMax 2`; 3 shared active slots; one ultimate per art | Hybrid within **-5 vs pure main art** and **+15 vs target**; hybrid vs field **45–55%** |
| L4 | **Guaranteed READY active -> skip draw variance -> reliable opener -> slot more actives** | Positive in-bout; flattens deck identity / CD rotation bot | **3 shared slots** (2 early), AP + width + breath + Momentum paid, once/act/slot, `CD N` skips N own turns, no bell reset, **no jab clock-push**, `SIG` wind-up & public clock, Load cost; deck copies allow 2x with no CD | A3 vs A0 **+3..+6**; single active <= +4 & <= 65% slot share; `fire-when-READY` script <= 55% target / 60% fail |
| L5 | **Heavy damage & -1 breath -> bigger 3-card strips -> winded / hurt -> Power 10 discount -> finish sooner** | Positive snowball; early-ending & fixed-plan spike (Heavy hands +7.9 lesson) | Heavy build dmg **+1** card bucket (+1 more BODY/LEGS only from Power 6), **-1 breath max floor 1**, same-kind replaces, **no crit or hurt-head bonus**, `kdDamage 5` & crit +2 unchanged, fatigue at 0 breath | Early endings **<= +5** vs TEST 1.8; finishes **45–60%**; `3x heavy` / `body -> Dig & Rise` scripts <= 55/60; causal copy-state lift per discount <= +4 |
| L6 | **Craft / scouting / Study / Tape Call -> Reads -> sure stop + 3 & second answer -> take less damage -> hold more Reads** | Positive defence loop; turtle or Read autopilot | `readsMax 3`, `reads0` <= 2 (Craft 6), `readsPerRound` <= 1 (Craft 10), `readStakes` stays **3** (Craft 8 only lifts unread `specCounter` 1->2), `stakesSpecOnly`, `narrow`, `answer2Feed = 0` until Boxer fix, reaction +1 & FULL <= 90% | Read premium **+8..+18**; decisions **<= 50%**; `SIG` notch adds +3..+6 to skilled Read counterplay without exceeding +18 |
| L7 | **Body/leg hits (Power 6, Chop, `rib_tax`, Low-Kick tree) -> winded / limping / breath tax -> easier further body/leg control** | Positive attrition lock; opponent stuck at 0 recovery | Chop cap 3 & `chopStack 0` (never doubles LIMPING retreat tax), `ribPen` lasts 1 enemy turn & `rib_tax` once/round, recovery penalties bounded by existing formula (floor 0; R3/R12 probe floor-1 arm if locked), Build Spark +1 bonus breath/round | Recovery-0 enemy activations **<= 8%**; TKO share **6–12%** target without KO > ~42%; man behind after R2 wins **10–25%** |
| L8 | **Takedown / clinch / pass -> Control & Submission Threat -> dearer escapes / double sub -> harder to leave -> more top time** | Positive grappler snowball | Control cap **3**, escape tax max **+2**, drain 1 at 3, escape removes **2** & bell **1**; `standAfter 2` (+1 max from Control 2; mat preset replaces base at 3, max 4) & `stallBoth`; ref stand-up grants bottom **+1 Momentum**; Threat cap **3**, sweep/stand-up removes **1**, `subMax 3` & `subMinus 8` unchanged | Tie-ups **< 35%** exchanges; budgeted clinch **<= 45** vs level-1; SUB endings **<= 25%** of MMA bouts; stalled rides stood up on schedule |
| L9 | **Landed punches / positional pay / pocket presence -> Combo links & Momentum -> power setups & knockdown rewards -> lead grows** | Positive leader snowball | Combo cap **3** (+1/link), broken by miss (first miss/round spared only by U-P), **FULL stop** or bell; Momentum cap **3**, bell **-1**; **Build Spark +1 Momentum/round across all build triggers**; TEST 1.6kd costs stay ruleset-gated | Leader Momentum saturation & leader-after-R2 win share **75–90%** bout win (i.e. trailing wins **10–25%**); causal Momentum-trigger lift <= +3 |
| L10 | **Planted / Conditioning / Guard & blocks -> soak small hits -> survive to judges -> win long** | Negative-vs-burst / stall loop if overtuned | Guard pool **4 global max** (Planted & Cond 10 replace), soaks **1/hit**, expires at attacker's turn end; Mobile Guard -1; Planted first MOVE +1 breath & public badge; Cond HP keeps damage-taken status lines | Finishes **>= 45%**, decisions **<= 50%**; Planted vs Mobile **40–60%**; multi-punch strikers drain Guard as designed |
| L11 | **Win purse / SKIP +$35 -> cuts, corner, scout, respec, banked Savings -> leaner deck & better matchup -> more wins** | Positive run economy; rich-get-richer or fee irrelevance | Run Cash starts **$0**; purse $100/$40 (Rival $150/$50, Champion $250/$60); **1 cut/bout stop** (2 at Coach) at **$50 + $25/step**; `deckMin 15` / `deckMax 26`; respec scales with level/rank; **loadouts never waive fees**; token cap 1; **50% bank** at end | Cuts **1–3**/run; wallet >= $0 always; bank/run ~$150–$450 (mid-level respec ~= 1–2 runs); no per-stop respec spam |
| L12 | **Take reward cards -> more options & copies -> deck grows past 16 -> +Fight Load bulk & more draws between answers** | Self-limiting positive draft loop (or perverse SKIP loop if bulk mispriced) | `copiesMax 2`, `deckMax 26`, `deckMin 15`, `max(0, deck - 16)` Load (**Cut 1a** if perverse), draw 2 / keep 7 unchanged, **no hand swap** | Non-full SKIP **<= 45%**; deck 16–20 most common; dead-hand / no-attack **<= 10%**; E+S < 30% / < 40% |
| L13 | **Pick Rival / bracket lane -> higher XP, cash, drills -> faster build -> take harder lanes** vs **pick Gym / Rest -> steadier deck & clear fatigue but fewer elite spoils** | Risk-vs-stabilize route loop | Forward-only 12 stops (8 bouts + 4 camp stops), <= 1 Rival per act col C, Rival drill only on **win**, bracket `fat 1` symmetric & cleared by spending Rest, belt needs Champion W + **>= 5/8** | Clear **35–55%**, belt **15–35%** at National normalization; best-vs-naive route **+3..+8**; no camp kind > 70% column share |
| L14 | **Stabilizers kept & extended (negative loops): loss -> $40 + answer-tagged 1-of-2 + Learn-it-the-hard-way drill; FULL stop / misses -> break Combo; escape / sweep / stand-up -> cut Control & Threat; ref stand-up -> +1 Momentum to bottom; 0 breath -> fatigue -> Recover Breath / Rest** | Negative feedback against both losing spirals and winner snowballs | Loss XP 40–60 < win 100–125; drill opens a **pad drill**, not free MP/cards; Recover Breath once/act (`once_act`) & Build Spark caps; Rest pad +2 one zone for one bout only | Losing-streak next-bout win rate recovers without loss-farming (> win payout never); comeback band **10–25%**; no repeatable farm node |

NWBUILD1 ARENA DONE
