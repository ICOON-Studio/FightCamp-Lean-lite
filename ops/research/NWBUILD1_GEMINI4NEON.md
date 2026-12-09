# NWBUILD1 Design Proposal — Build-Driven MMA Scaling, Art Skill Trees, and the Circuit Gauntlet for Puncher's Chance

**Design Goal:** Bring New World's build-crafting depth (5 spendable attributes with threshold breakpoints, dual-scaling arts as "weapons," two mastery trees per art, cooldown active abilities, frame/weight classes, and respec) plus a branching location-based Gauntlet map into *Puncher's Chance* — without breaking the locked card-duel rules (3-place strip, 3 AP, Breath economy, Reads, visible odds, and the 10 bot-instrument balance gates).

**Design Principle (Where This Sits):** Built during the **fighter scale-up**, directly on top of the locked fight rules (`LIVE 1.6` / `TEST 1.8` off-range price). Every number below is deterministic, shown up front on every card and preview (no hidden dice, no re-rolls), and shaped to hold the 10 release gates (45–55% archetype parity, 45–60% finishes, fixed-plan <= 55%, Read premium >= 8 pts, no-attack turns < 10%).

> **Design Calls Made Autonomously:** Because the owner is away, every open trade-off below is settled decisively with the rationale stated inline. Nothing asks for confirmation; everything is concrete enough to prototype and test on the bot instrument.

---

## 1. Attributes & Frame Weight

### Why 5 Attributes (Replacing the 8 Fixed 1–5 Stats)
Today's 8 fixed stats (`power, speed, accuracy, defense, cardio, wrestling, grappling, composure`) are too flat to spend points on and split combat identity too narrowly. Consolidating them into **5 spendable attributes** — **4 combat attributes + 1 universal survivability attribute** — creates crisp dual-attribute synergies across every martial art and forces every build to make the classic New World trade-off: *how much damage and reach do I sacrifice so I don't get slept in Round 1?*

| Attribute | Code | Replaces | Core Role in a Card Duel | Primary Scaling Role |
|---|---|---|---|---|
| **Power** | `PWR` | Power, raw force | Heavy impact, Guard break, knockdown pressure, slam damage | Primary/secondary for heavy-hitting and slam arts (Boxing, Muay Thai, Sambo, Wrestling, Judo) |
| **Speed** | `SPD` | Speed, strike accuracy | Strike hit %, range reach, footwork tempo, counter speed | Primary/secondary for fast striking arts (Kickboxing, Boxing, Karate, Taekwondo) |
| **Technique** | `TEC` | Grappling, tactical accuracy | Submission pressure, leverage throws, feints, Reads, clean answers | Primary/secondary for precision & leverage arts (BJJ, Judo, Kickboxing, Sambo, Karate) |
| **Engine** | `ENG` | Cardio, composure | Breath pool, round-break recovery, chain pace, resisting fatigue | Primary/secondary for grind & pace arts (Wrestling, BJJ, Muay Thai, Catch) |
| **Grit** | `GRT` | Defense, durability | Head / Body / Legs HP, Guard soak pool, knockdown & sub defense | **Universal survivability — NO art scales damage from Grit** |

*Decision & Why:* Keeping **Grit** strictly non-offensive (mirroring New World's Constitution) guarantees that damage attributes never double-dip into tankiness. A player can always choose to be a glass cannon (`GRT 5–10`) or an iron-chinned grinder (`GRT 25–35`).

### Scale, Points Earned, and Caps
* **Attribute Range:** Base **5** in every attribute at Fighter Level 1 (`25` base points total). **Hard cap: 60** per attribute.
* **Starting Free Points:** **+10 points** at Gauntlet/Fighter creation (lets a player immediately hit their first `10` threshold in two stats or push `15` in one from Bout 1).
* **Points Earned:**
  * **Normal Bout win:** `+3` attribute points (Level +1).
  * **Tough Fighter (Elite) win:** `+4` attribute points.
  * **Gym / Training Camp stop (Stat Drill option):** `+3` attribute points.
  * **Region Champion / Belt win:** `+5` attribute points.
* **Totals & Level Caps:**
  * **Full 4-Region Gauntlet Run (~12 stops, Level 15–17):** ~**60 spendable points** (`85` total with base 25). Typical endgame Gauntlet build: `35 / 20 / 20 / 5 / 5` or `30 / 25 / 20 / 5 / 5`.
  * **Full Career / World Belt Cap (Level 25):** **85 spendable points** (`110` total). Lets a career veteran hit one `50` capstone (`50 / 25 / 25 / 5 / 5`), never two `50`s.

### Diminishing Returns Curve (Why Finishes Stay 45–60%)
Raw stats never scale linearly forever — linear damage scaling would push KO rates past the 60% gate by Region 3. Every attribute's points **above base 5** convert into an **Effective Value `Eff(A)`** using four clean brackets:

| Attribute Bracket | Points in Bracket | Effective Value per Point | Cumulative `Eff(A)` at Top of Bracket |
|---|---:|---:|---:|
| `5` (base) | 0 | — | `0.00` |
| `6 – 20` | 15 | `1.00` | `15.00` |
| `21 – 35` | 15 | `0.75` | `26.25` |
| `36 – 50` | 15 | `0.50` | `33.75` |
| `51 – 60` (cap) | 10 | `0.25` | `36.25` |

*Decision & Why:* Measuring `Eff(A)` above base `5` guarantees a starter (`5/5`) reproduces today's locked `LIVE 1.6` / `TEST 1.8` card numbers with zero balance drift, while diminishing returns keep high-level builds within a controlled `+35%` to `+45%` envelope matched by Grit HP growth.

### Attribute Threshold Bonuses (`10 / 20 / 30 / 40 / 50`)
Every `10` points unlocks a concrete, visible combat rule — **never hidden crit stacking** (honoring `LOCK1A`) and **never un-capped free draws** (honoring `DEADTURN2`).

| Value | **Power (`PWR`)** | **Speed (`SPD`)** | **Technique (`TEC`)** | **Engine (`ENG`)** | **Grit (`GRT`)** |
|---:|---|---|---|---|---|
| **10** | **Heavy Guard:** Strikes deal `+1` extra damage to opponent's Guard pool. | **Quick Step:** Your first `Step` each round costs `-1` Breath (min `0`). | **Sharp Eye:** Start each bout with `+1` Read (still capped at max 3). | **Deep Lungs:** `+1` Breath recovered at each round break. | **Tight Shell:** `+2` starting Guard pool each round. |
| **20** | **Clubbing Hands:** Cards costing `2+ AP` deal `+1` flat damage on a clean hit. | **Long Reach:** Off-range strike penalty (`TEST 1.8`) cut from `-14%` to `-7%` hit. | **Clean Counter:** After a Read, your counter-answer deals `+2` bonus damage (or `+1` Control). | **Second Gear:** `+1` Max Breath pool (also +1 Max Breath at `ENG 15, 25, 35, 45` baseline -> `ENG 20` adds: `Recover Breath` restores `+1` extra Breath). | **Thick Chin:** Reduce bonus head damage taken while `Rattled` or after a knockdown by `1` (min `0`). |
| **30** | **Walk-Down:** When you push the opponent to the `CAGE`, gain `+1` Momentum (once/round). | **Double-Tap:** Your 2nd Strike in the same strip gains `+7%` hit (`+1` hit step). | **Bait Master:** Playing a `Feint` refunds `1` Breath and grants `+1` Read if the opponent answers it. | **Relentless Pace:** Playing 3 cards on one strip refunds `1` Breath at turn end (once/round). | **Iron Core:** `Basic Cover` soaks `+2` extra damage; immune to losing a Read on knockdown. |
| **40** | **Crushing Weight:** Knockdowns and Throws deal `+2` extra Head/Body damage and drain `1` opponent Breath. | **Phantom Tempo:** Once per round, a `1 AP` Strike you play cannot be stopped by `Basic Cover` (still stopped by a specific Answer card). | **Trap Specialist:** Submission attempts need `1` less opponent fatigue/setup (or deal `+2` Breath drain if escaped). | **Championship Tank:** You count as `Gassed` / `Winded` at `1` lower Breath threshold; `Study Him` costs `0` Breath. | **Weather the Storm:** Once per bout, if a hit would drop Head/Body/Legs to `0` from `4+` HP, survive at `1` HP and gain `+2` Guard (**hard cap: 1/bout**). |
| **50** *(Career Capstone)* | **One-Shot Threat:** Your first `Momentum`-spending card each round ignores `2` Guard soak. | **Unreadable Rhythm:** Once per round, one `?` card on your strip hides its `STRIKE / GRAPPLE` tag until the opponent spends a Read. | **Master Tactician:** Max Reads raised from `3` to `4`; reading an opponent's card lowers its hit % by `-7%` even if you take it. | **Perpetual Engine:** Every 3rd turn of the bout, gain `+1` bonus AP (`4 AP` on the 3-place strip — still max 3 cards, lets you combine heavier cards!). | **Unbreakable:** Once per round, halve the Momentum your opponent gains from landing clean on you (rounded down). |

### Baseline Grit HP Scaling
Every point of `GRT` above `5` grants **`+1.5%` Max Head, Body, and Legs HP** using `Eff(GRT)` (rounded to nearest integer).
* `GRT 5` -> `1.00x` HP (baseline).
* `GRT 20` (`Eff 15.0`) -> `+22.5%` HP + Tight Shell (`+2` Guard) + Thick Chin.
* `GRT 35` (`Eff 26.25`) -> `+39%` HP + Iron Core.
* `GRT 50` (`Eff 33.75`) -> `+51%` HP + Weather the Storm + Unbreakable.

### Frame Weight (Translating New World's Light / Medium / Heavy Armor)
On the Build Screen, every fighter chooses a **Fight Frame** (representing weight cut and stance posture). It can be changed freely at any **Rest** or **Gym** stop, never mid-bout.

| Frame Weight | Damage & Reach | Durability & Cage | Movement & Economy | Best For |
|---|---|---|---|---|
| **Light** *(Cut / Nimble)* | `+10%` Strike & Submission damage (rounded) | `-12%` Max Head/Body/Legs HP, `-1` starting Guard | First `Step` each turn costs `0` Breath; cannot stack with `SPD 10` (instead `SPD 10` adds `+7%` hit on next strike after a Step) | Range Kickboxers, Counter-Boxers, Hit-and-Run BJJ |
| **Medium** *(Balanced / Natural)* | `0%` modifier | `0%` HP modifier; `+1` Guard recovered each round break | Standard `Step` cost; `+1` extra Momentum on a successful Read-counter (once/round) | Dual-art hybrids, Chain Wrestlers, All-rounders |
| **Heavy** *(Planted / Tank)* | `-10%` Strike damage (Slams/Takedowns unaffected) | `+12%` Max Head/Body/Legs HP, `+2` starting Guard; cannot be pushed back to `CAGE` by blocked strikes | `Step` costs `+1` extra Breath; `-7%` hit on off-range strikes | Muay Thai Clinch Bullies, Heavy-Top Wrestlers, Iron Pocket Boxers |

*Decision & Why:* Keeping Light/Heavy modifiers to `±10%` damage and `±12%` HP makes Frame Weight feel instantly distinct on the strip without pushing Light builds into one-shot KOs or Heavy builds into 100% decision stalls.

---

## 2. "Weapons" = The Martial Arts & Scaling Formula

### Dual-Art Loadout Rule ("Two Equipped Weapons")
A fighter equips **1 Primary Art** and **1 Secondary Art** (or runs a **Pure Art**, investing into both trees of a single art).
* **Active Deck Size:** **16 to 20 cards** (matching current `mmaduel` decks of 15–20 cards), made of:
  * **Primary Art cards:** minimum `6` cards.
  * **Secondary Art cards:** `0` to `8` cards (must unlock/draft at least `3` to equip a Secondary Art).
  * **Shared MMA Basics** (always available off-deck or fixed baseline, as in `LIVE 1.6`): `Basic Cover`, `Step`, `Recover Breath`, `Study Him`, `Strike From Guard`.
* **Art-Scoped Passives:** A Skill Tree passive for Boxing **only** fires on Boxing-tagged cards (or while resolving a Boxing follow-up). You cannot park 19 points in Wrestling for passive stats without actually putting Wrestling cards in your deck.
* **No Conversion Gems:** We deliberately omit stat-conversion gems. If you pair two arts with no shared attribute (e.g., Boxing + BJJ), you genuinely split your points to earn dual thresholds and cover huge tactical blind spots — preserving real build identity.

### Art Attribute Scaling Table (Launch 4 + Expansion Arts)
Just like New World, dual-attribute arts use **0.90 Primary / 0.65 Secondary** scaling, while pure specialist arts use **1.00 Primary / 0.00 Secondary**.

Notice the **exact cyclic symmetry** across our 4 launch arts: every offensive attribute is the Primary of exactly one launch art and the Secondary of one neighbor.

| Art | Roster Phase | Primary (`w1`) | Secondary (`w2`) | Signature Ring Mechanic |
|---|---|---|---|---|
| **Boxing** | Launch | `PWR` (`0.90`) | `SPD` (`0.65`) | Combo Chain & Counter Window |
| **Kickboxing** | Launch | `SPD` (`0.90`) | `TEC` (`0.65`) | Leg Chop Marks & Long-Range Distance |
| **BJJ** | Launch | `TEC` (`0.90`) | `ENG` (`0.65`) | Guard Ladder & Submission Threat (0–3) |
| **Wrestling** | Launch | `ENG` (`0.90`) | `PWR` (`0.65`) | Chain Takedowns, Top Ride & Control Bar |
| **Muay Thai** | Expansion | `PWR` (`0.90`) | `ENG` (`0.65`) | Held Clinch, Knees/Elbows & Inside Control |
| **Judo** | Expansion | `TEC` (`0.90`) | `PWR` (`0.65`) | Grips (2 to Throw) & High-Impact Top Entry |
| **Sambo** | Expansion | `PWR` (`0.90`) | `TEC` (`0.65`) | Throw-to-Lock Transitions (Strike -> Slam -> Sub) |
| **Karate** | Expansion | `SPD` (`0.90`) | `TEC` (`0.65`) | Blitz Entry, Feint Reads & Clean-Hit Scoring |
| **Catch Wrestling** | Expansion | `ENG` (`0.90`) | `TEC` (`0.65`) | Pin Pressure & Breath-Draining Pain Locks |
| **Taekwondo** | Expansion | `SPD` (`1.00`) | — (`0.00`) | Chambered Kicks & Pure Speed Scaling |
| **Lethwei** | Expansion | `PWR` (`1.00`) | — (`0.00`) | Headbutts, Cuts & Pure Power Scaling |

*Why `0.90 / 0.65` vs `1.00` is mathematically fair:* Spending `45` points on a dual-stat art (`35 Primary / 20 Secondary`) yields `API = 0.90(26.25) + 0.65(15.00) = 33.38`. Spending the exact same `45` points on a pure-stat art (`50 Primary`) yields `API = 1.00(33.75) = 33.75`. Neither formula exploits the other!

### Exact Scaling Formulas (Ready for `odds.mjs` & `MDOdds.gd`)

1. **Art Power Index (`API_X`):**
   $$\text{API}_X = w_1 \cdot \text{Eff}(A_1) + w_2 \cdot \text{Eff}(A_2)$$

2. **Final Damage (Head / Body / Legs):**
   $$\text{FinalDmg} = \text{round}\!\left(\text{BaseDmg} \times \left(1 + \frac{\text{API}_X}{100}\right) \times \text{FrameMod}\right) + \text{FlatBonuses}$$
   *(Where `FrameMod` = `1.10` Light, `1.00` Medium, `0.90` Heavy on Strikes; `1.00` for Heavy on Slams/Takedowns.)*

3. **Hit % / Grapple Entry % (clamped `15% – 95%`, overridden to `100%` by a Read counter):**
   * **Strikes:**
     $$\text{FinalHit\%} = \text{BaseHit\%} + \text{round}(0.40 \times \text{Eff}(\text{SPD}_{\text{atk}})) - \text{round}(0.25 \times \text{Eff}(\text{SPD}_{\text{def}})) + \text{Modifiers}$$
   * **Grapples / Takedowns / Throws:**
     $$\text{FinalEntry\%} = \text{BaseEntry\%} + \text{round}(0.40 \times \text{Eff}(A_{1,\text{atk}})) - \text{round}(0.25 \times \text{Eff}(\max(\text{ENG}_{\text{def}}, \text{TEC}_{\text{def}}))) + \text{Modifiers}$$

4. **Breath Cost:**
   * **Never** fractional per stat point. Base integer breath (`1–4`) is reduced only by **scoped Skill Tree nodes / Family Stamps** (minimum `1` unless a rule explicitly states `0` once/round). Instead, `ENG` expands your **Max Breath Pool** (`+1` at `ENG 15, 25, 35, 45`) and round-break recovery.

5. **Control & Submission Checks:**
   * Integer Control pips (`+1` / `+2`) and Submission progress (`+1` / `+2` toward `3`) come from cards and tree upgrades.
   * `API_X` scales **Contested Control / Escape Resistance %** by:
     $$\text{ControlCheckBonus\%} = \min\!\left(20\%,\; \text{round}(0.50 \times \text{API}_X)\right)$$

### Three Worked Cards Across Progression Tiers

#### Card 1: **Overhand Right** *(Boxing — `PWR 0.90 / SPD 0.65`)*
* **Base:** `2 AP` | `3 Breath` | `1 Momentum` | `Mid` range | `10 Head Dmg` | `62% Hit`.
* **Starter (`PWR 5 / SPD 5`, Medium, vs `SPD 5` opp):**
  * `API = 0.00` -> **10 Head Dmg**, **62% Hit**, **3 Breath**.
* **Mid-Gauntlet (`PWR 25 / SPD 15`, Medium, vs `SPD 15` opp):**
  * `Eff(25) = 18.75`, `Eff(15) = 10.00` -> `API = 0.90(18.75) + 0.65(10.00) = 23.38`.
  * Damage: `round(10 × 1.2338) + 1` (`PWR 20` 2+ AP bonus) = **`13 Head Dmg`** (`+1` Guard dmg from `PWR 10`).
  * Hit %: `62% + round(4.0) - round(2.5) = 62% + 4% - 3%` = **`63% Hit`** (`66%` vs a `SPD 5` opp).
  * Breath: **`3`** (`2` if Boxing *Heavy Hands* node is active once/round).
* **Late Specialist (`PWR 40 / SPD 25`, Light Frame `+10%`, vs `SPD 15` opp):**
  * `Eff(40) = 28.75`, `Eff(25) = 18.75` -> `API = 0.90(28.75) + 0.65(18.75) = 38.06`.
  * Damage: `round(10 × 1.3806 × 1.10) + 1` (`PWR 20`) = **`16 Head Dmg`** (`15` on Medium Frame).
  * Hit %: `62% + round(7.5) - round(2.5) = 62% + 8% - 3%` = **`67% Hit`** (and `SPD 20` halves off-range penalty from `-14%` to `-7%`).

#### Card 2: **Inside Low Kick** *(Kickboxing — `SPD 0.90 / TEC 0.65`)*
* **Base:** `1 AP` | `2 Breath` | `0 Momentum` | `Long / Mid` range | `6 Leg Dmg` + `1 Chop mark` | `74% Hit`.
* **Starter (`SPD 5 / TEC 5`, Medium, vs `SPD 5` opp):**
  * `API = 0.00` -> **6 Leg Dmg**, **74% Hit**, **2 Breath**, `1 Chop`.
* **Mid-Gauntlet (`SPD 25 / TEC 15`, Medium, vs `SPD 15` opp):**
  * `API = 23.38`.
  * Damage: `round(6 × 1.2338)` = **`7 Leg Dmg`** + `1 Chop`.
  * Hit %: `74% + round(7.5) - round(2.5) = 74% + 8% - 3%` = **`79% Hit`**.
  * Breath: **`2`** (`1` if Kickboxing tree's *Rhythm Chop* applies to first kick of turn).
* **Late Specialist (`SPD 40 / TEC 25`, Light Frame `+10%`, vs `SPD 25` opp):**
  * `API = 38.06`.
  * Damage: `round(6 × 1.3806 × 1.10)` = **`9 Leg Dmg`** (`8` on Medium) + `1 Chop`.
  * Hit %: `74% + round(11.5) - round(4.69) = 74% + 12% - 5%` = **`81% Hit`**.

#### Card 3: **Chain Double Leg** *(Wrestling — `ENG 0.90 / PWR 0.65`)*
* **Base:** `2 AP` | `3 Breath` | `0 Momentum` | `Mid / Close` range | `4 Body Dmg` + `Takedown -> Top Half-Guard` + `+1 Control` | `64% Entry`.
* **Starter (`ENG 5 / PWR 5`, Medium, vs `ENG/TEC 5` opp):**
  * `API = 0.00` -> **4 Body Dmg**, **64% Entry**, **3 Breath**, `+1 Control`, `+0%` hold check.
* **Mid-Gauntlet (`ENG 25 / PWR 15`, Medium, vs `max(ENG,TEC) 15` opp):**
  * `API = 23.38`.
  * Damage: `round(4 × 1.2338)` = **`5 Body Dmg`**.
  * Entry %: `64% + round(7.5) - round(2.5)` = **`69% Entry`**.
  * Control Hold Bonus: `+round(0.5 × 23.38)` = **`+12%`** on opponent's escape/re-shot check.
  * Breath: **`3`** (out of an expanded `+2` Max Breath pool from `ENG 25`).
* **Late Specialist (`ENG 35 / PWR 25`, Heavy Frame, vs `max(ENG,TEC) 20` opp):**
  * `Eff(35) = 26.25`, `Eff(25) = 18.75` -> `API = 0.90(26.25) + 0.65(18.75) = 35.81`.
  * Damage: `round(4 × 1.3581) + 1` (`PWR 20` 2+ AP bonus) = **`6 Body Dmg`** (Heavy Frame `-10%` does not penalize slams).
  * Entry %: `64% + round(10.5) - round(3.75) = 64% + 11% - 4%` = **`71% Entry`**.
  * Control Hold Bonus: **`+18%`** (near the `+20%` cap) + `ENG 30` refunds `1 Breath` on a 3-card strip.

---

## 3. Skill Trees (Two Trees per Art)

### Structure, Points, and Node Types
* **Art Mastery Level:** `1` to `20` per art. Every level earned grants **1 Mastery Point** (**max 19 points** per art).
* **Two Trees per Art:** Each tree has **5 Rows** and **11 Nodes** (`22` nodes total across the art).
  * **Row 1** (`0 pts` in tree): `2` nodes (1 Active Ability + 1 Passive/Card).
  * **Row 2** (`2 pts` in tree): `3` nodes (1 Ability Upgrade + 1 Deck Card Unlock + 1 Passive).
  * **Row 3** (`4 pts` in tree): `3` nodes (1 Active Ability + 1 Family Upgrade Stamp + 1 Passive).
  * **Row 4** (`7 pts` in tree): `2` nodes (1 Ability Upgrade + 1 High-Tier Deck Card / Upgrade).
  * **Row 5 — ULTIMATE** (`10 pts` in tree, 11th point buys Ultimate): `1` Capstone node.
* **The 19-Point Lock (Why Builds Stay Sharp):** Reaching a Row 5 Ultimate costs **11 points** (`10` prerequisite + `1` Ultimate). With **19 Mastery Points max**, you can **never** buy both Ultimates (`11 + 11 = 22 > 19`). You either go `11 / 8` (1 Ultimate + strong utility dip) or `10 / 9` (dual-tree specialist with all 4 abilities and no Ultimate).
* **What Each Node Type Gives in a Card Game:**
  1. `[ABILITY]` — Unlocks a cooldown **Signature Ability** you can equip on your 3-slot Signature Bar.
  2. `[AB-UP]` — Upgrades a specific Signature Ability (shorter cooldown, added status, extra range).
  3. `[CARD]` — Adds a specialized card to your art's deck pool (immediately draftable/slottable).
  4. `[FAMILY]` — Stamps an entire card family of that art (e.g., all Boxing Hooks or all Kickboxing Kicks) — directly following `ARTS_SCOPE`'s measured Inscryption-style family step.
  5. `[PASSIVE]` — A conditional rule that triggers only on cards tagged with this Art.
  6. `[ULTIMATE]` — One build-defining engine for that tree.

### Named Trees for Every Art

| Art | Tree 1 (Proactive / Aggressive) | Tree 2 (Tactical / Reactive) |
|---|---|---|
| **Boxing** | **Pressure** *(Infighter, body work, guard shred, combo chains)* | **Counter-Puncher** *(Slick shell, slips, Read payoffs, sniper counters)* |
| **Kickboxing** | **Leg Chopper** *(Low kicks, Chop stacks, limping TKO, volume)* | **Range Architect** *(Teeps, distance locks, spinning threats, zone control)* |
| **Wrestling** | **Chain Driver** *(Relentless entries, Breath pressure, cage takedowns)* | **Mat General** *(Heavy top ride, Control bar dominance, ground-and-pound)* |
| **BJJ** | **Guard Hunter** *(Bottom traps, sweeps, triangle/armbar off the back)* | **Back Taker** *(Guard passing, positional ladder, rear-naked chokes)* |
| **Muay Thai** | **Plum Clincher** *(Held clinch knees, off-balancing, collar-tie grind)* | **Eight Limbs** *(Sharp elbows, teep stops, heavy body kicks)* |
| **Judo** | **Ippon Thrower** *(Fast 2-grip slams straight into side/mount)* | **Kuzushi Control** *(Foot sweeps, grip denial, anti-takedown balance)* |
| **Sambo** | **Combat Blitz** *(Overhands chained directly into throws)* | **Leg-Lock Hunter** *(Instant throw-to-submission finishes)* |
| **Karate** | **Point Blitz** *(Long-to-close burst entries and rapid exits)* | **Shotokan Counter** *(Feint traps, high-scoring clean single strikes)* |

### Full Worked Example: **BOXING** (Both Trees — 22 Nodes, 19 Points Max)

```text
                     ==========================================
                           BOXING MASTERY (MAX 19 POINTS)
                     ==========================================

    TREE A: PRESSURE (Infighter)                 TREE B: COUNTER-PUNCHER (Slick)
    ----------------------------                 -------------------------------
Row 1 (0 pts):
  [A1: ABILITY] DEMPSEY BURST                    [B1: ABILITY] PHILLY COUNTER
        |                                              |
  [A2: PASSIVE] Forward Gears                    [B2: PASSIVE] Loose Shoulders

Row 2 (2 pts):
  [A3: AB-UP]   Burst: Body Follow (req A1)      [B3: AB-UP]   Philly: Sharp Slip (req B1)
  [A4: CARD]    Unlock: Liver Hook               [B4: CARD]    Unlock: Check Hook
  [A5: PASSIVE] Ring Cutter                      [B5: PASSIVE] Pocket Vision

Row 3 (4 pts):
  [A6: ABILITY] CAGE PIN FLURRY                  [B6: ABILITY] CHECK-AND-PIVOT
        |                                              |
  [A7: FAMILY]  Heavy Hooks                      [B7: FAMILY]  Crisp Straights
  [A8: PASSIVE] Dig to the Body                  [B8: PASSIVE] Clean Slip Payoff

Row 4 (7 pts):
  [A9: AB-UP]   Flurry: Guard Crusher (req A6)   [B9: AB-UP]   Pivot: Read Refund (req B6)
  [A10: CARD]   Unlock: Gazelle Uppercut         [A10: CARD]   Unlock: Pull-Counter Cross

Row 5 — ULTIMATE (10 pts in tree):
  [A11: ULTIMATE] RELENTLESS SWARM               [B11: ULTIMATE] SWEET SCIENCE
```

#### Boxing Tree A — **Pressure** (Node Details)
* **A1 `[ABILITY]` Dempsey Burst** *(1 AP, 2 Breath, 1 Momentum, Close, CD 4 turns):* Two fast hooks (Head + Body, `5 + 5` base dmg); builds `2` Combo Chain pips immediately.
* **A2 `[PASSIVE]` Forward Gears:** Stepping forward into `CLOSE` range makes your next Boxing card this turn `+7%` hit.
* **A3 `[AB-UP]` Burst: Body Follow** *(req A1):* If both hits of *Dempsey Burst* land, apply `Winded` (`-1` opponent Breath next turn) and reduce cooldown to `3` turns.
* **A4 `[CARD]` Liver Hook:** Adds *Liver Hook* (`1 AP, 2 Breath, Close, 7 Body Dmg, +1 Guard dmg, 72% Hit`) to your Boxing deck.
* **A5 `[PASSIVE]` Ring Cutter:** When the opponent is on the `CAGE`, your Boxing cards deal `+1` Guard damage.
* **A6 `[ABILITY]` Cage Pin Flurry** *(2 AP, 3 Breath, 1 Momentum, Close, CD 4 turns):* Push opponent toward `CAGE` (if already on `CAGE`, deal `+3` dmg) and land a `9` base Head/Body split strike.
* **A7 `[FAMILY]` Heavy Hooks:** All Boxing **Hook** cards deal `+1` flat damage (hooks only — honoring `ARTS_SCOPE`'s cap against uppercut KO inflation!).
* **A8 `[PASSIVE]` Dig to the Body:** Your first landed Boxing **Body** strike each turn refunds `1` Breath.
* **A9 `[AB-UP]` Flurry: Guard Crusher** *(req A6):* *Cage Pin Flurry* ignores `2` Guard soak and strips `1` opponent Momentum on clean hit.
* **A10 `[CARD]` Gazelle Uppercut:** Adds *Gazelle Uppercut* (`2 AP, 3 Breath, 1 Momentum, Mid/Close, 11 Head Dmg, steps into Close on play, 66% Hit`).
* **A11 `[ULTIMATE]` Relentless Swarm:** Whenever you play **3 Boxing cards** on one strip and at least 2 land, your opponent's Guard pool cannot regenerate at the start of their next turn, and your next round's first Boxing card costs `-1` Breath (min `1`).

#### Boxing Tree B — **Counter-Puncher** (Node Details)
* **B1 `[ABILITY]` Philly Counter** *(1 AP, 1 Breath, 0 Momentum, Any Standing, CD 3 turns — Defensive/Counter Ability):* Armed until your next turn: upgrades your next `Slip`, `Parry`, or `Basic Cover` against a `STRIKE` to negate `100%` of damage (non-Read hits still soaked cleanly) and fire back a `6` base dmg counter-straight.
* **B2 `[PASSIVE]` Loose Shoulders:** Your first Boxing `Answer` card (`Parry` or `Slip`) each round costs `0` Breath.
* **B3 `[AB-UP]` Philly: Sharp Slip** *(req B1):* If *Philly Counter* fires after a **Read**, the counter deals `+3` bonus Head damage and grants `+1` Momentum.
* **B4 `[CARD]` Check Hook:** Adds *Check Hook* (`1 AP, 2 Breath, Mid/Close, 6 Head Dmg, steps back 1 range on hit, 75% Hit`).
* **B5 `[PASSIVE]` Pocket Vision:** Studying the opponent (`Study Him`) while standing at `MID` range also restores `+1` Breath.
* **B6 `[ABILITY]` Check-and-Pivot** *(1 AP, 2 Breath, 0 Momentum, Close/Mid, CD 3 turns):* Deal `5` base Head damage, immediately escape the `CAGE` (moves 1 step to center/Mid), and gain `+1` Read if the opponent threw a strike last turn.
* **B7 `[FAMILY]` Crisp Straights:** All Boxing **Jab** and **Cross** cards gain `+7%` hit (`+1` hit step) when played as the 1st card of your strip.
* **B8 `[PASSIVE]` Clean Slip Payoff:** Whenever you stop an opponent's strike with a Boxing Answer card, your next turn's first Boxing strike costs `-1` Breath (min `1`).
* **B9 `[AB-UP]` Pivot: Read Refund** *(req B6):* *Check-and-Pivot* cooldown drops to `2` turns if you have `2+` Reads stored when you play it.
* **B10 `[CARD]` Pull-Counter Cross:** Adds *Pull-Counter Cross* (`1 AP, 2 Breath, 1 Momentum, Mid, 9 Head Dmg, +14% hit if opponent missed or was answered last turn`).
* **B11 `[ULTIMATE]` Sweet Science:** Once per turn, after you land a counter from a **Read**, your next Boxing card on your own turn is **Unanswerable by Basic Cover** and refunds `1` AP (`+1` extra card room on your strip, still capped at 3 places).

---

## 4. Active Abilities (Cooldowns in a Turn-Based Card Duel)

### How Active Abilities Work on the Strip
In New World, your 3 active weapon abilities sit off-GCD on fixed slots with visible cooldowns. Translating that directly to *Puncher's Chance*:

* **The 3-Slot Signature Bar:** Every fighter equips up to **3 Active Abilities** total across their equipped arts (`2` slots unlocked at Level 1; `3rd` slot unlocked after Region 1 Champion / Level 5). If running 2 arts, you may split `2 Primary + 1 Secondary` or `1 Primary + 2 Secondary`; a Pure 1-Art build can equip up to `3` from its own two trees.
* **Always Ready, Never Shuffled:** Signature Abilities sit on the Signature Bar beside your 7-card hand. They **never dilute your deck** and **never get stuck at the bottom of the draw pile** — giving players a reliable tactical lever on turns where hand draw runs awkward (helping `DEADTURN2`'s remaining no-attack turns without breaking deck identity!).
* **Same Strip Economy:** Playing an Active Ability places it onto one of your **3 strip places**. It pays its listed **AP (1–2)**, **Breath**, and optional **Momentum**, and obeys **Range & Position** rules (off-range price does NOT apply to Active Abilities — you must earn the right position!).
* **Turn-Based Cooldown & Open Threat Rings:** After resolving (hit, miss, or answered), the ability goes on **Cooldown (`2–5` turns)**, ticking down by `1` at the start of each of your turns. **Both players see each other's 3 Signature Abilities and live cooldown numbers** (applying `ARTS_SCOPE`'s Wildfrost Threat Ring rule!).
* **Fair for the Read Game (Gold-Rim Telegraph):** When placed on your opponent's hidden strip, an Active Ability still hides its exact name behind `? STRIKE` or `? GRAPPLE`, **but carries a gold border** so the defender knows a Signature is coming and can spend a **Read** to snipe and punish it!
* **Hard Floor:** No passive or upgrade can ever lower an Active Ability's cooldown below **`2` turns**.

### Four Worked Active Ability Examples

1. **Dempsey Burst** *(Boxing — Pressure)*
   * **Cost & Range:** `1 AP` | `2 Breath` | `1 Momentum` | `Close` | **CD: 4 turns** (`3` with A3).
   * **Effect:** Two rapid hooks (`5 Head + 5 Body` base, scaling with Boxing `API`); grants `2` Combo Chain pips.
   * **Counterplay:** Gold `? STRIKE` at `Close` screams burst; a Read + `Parry` or `Slip` stops both hits and punishes cleanly.

2. **Philly Counter** *(Boxing — Counter-Puncher)*
   * **Cost & Range:** `1 AP` | `1 Breath` | `0 Momentum` | `Any Standing` | **CD: 3 turns**.
   * **Effect:** Arms a 1-turn defensive stance. Your next Answer card against a `STRIKE` negates `100%` of damage and fires a `6` base counter-straight (`+3` dmg & `+1` Momentum after a Read with B3).
   * **Counterplay:** The opponent sees *Philly Counter* armed on your status strip — so a smart Wrestler shoots a `GRAPPLE` instead (bypassing the strike counter completely!) or throws a `Feint` to burn the stance.

3. **Mat Return** *(Wrestling — Chain Driver)*
   * **Cost & Range:** `2 AP` | `3 Breath` | `0 Momentum` | `Close / Clinch / Cage` | **CD: 4 turns**.
   * **Effect:** `68%` base entry (scales with Wrestling `ENG/PWR`). Deals `5` base Body slam damage, resets a standing/cage opponent directly to `Bottom Half-Guard`, and grants `+1 Control`. *(Tree upgrade: if opponent stood up last turn, `+14%` entry and `-1` opponent Breath.)*
   * **Counterplay:** Gold `? GRAPPLE` at `Close`/`Cage` -> Read + `Sprawl` or `Underhook` reverses Control and costs the Wrestler `3` Breath for nothing.

4. **Snap Kimura Trap** *(BJJ — Guard Hunter)*
   * **Cost & Range:** `1 AP` | `2 Breath` | `1 Momentum` | `Bottom Guard` or `Top Side/Half` | **CD: 5 turns**.
   * **Effect:** Immediately adds `+1 Submission Threat` (scales check % with BJJ `TEC/ENG`) AND forces a sweep/position flip to `Top Half-Guard` if played from Bottom Guard. *(Tree upgrade: if opponent is `Winded` or `Gassed`, adds `+2` Submission Threat instead of `+1`.)*
   * **Counterplay:** High `5`-turn cooldown and requires `1 Momentum` — opponent can starve Momentum, stand up before the trap comes off cooldown, or hold a `Frame / Escape` Answer for the gold `? GRAPPLE`.

---

## 5. Three Example Builds, Balance Plan & Respec Rules

All three builds below are shown at **Level 15** (end of Region 3 / entering World Card): **`25` base + `60` spent = `85` total attribute points**, `3` Signature slots, `18`-card deck.

### Build 1: "The Chain-Smother" *(Wrestling Primary + Boxing Secondary)*
* **Role:** High-pace cage grinder who mixes heavy boxing pressure into relentless takedowns.
* **Attribute Spread:** `ENG 30` (+25) | `PWR 25` (+20) | `GRT 20` (+15) | `SPD 5` (+0) | `TEC 5` (+0). *(Spent: `60`.)*
* **Key Thresholds Active:** `ENG 10/20/30` (Deep Lungs, Second Gear, Relentless Pace), `PWR 10/20` (Heavy Guard, Clubbing Hands), `GRT 10/20` (Tight Shell, Thick Chin).
* **Frame Weight:** **Medium** (steady Guard recovery + Momentum off Read-counters without crippling step cost).
* **Art Trees:** Wrestling **Chain Driver** (`14` pts, Ultimate) + Boxing **Pressure** (`10` pts, no Ultimate).
* **Signature Bar (3 Slots):** *Mat Return* (Wrestling), *Cage Pin Flurry* (Boxing), *Heavy Ride* (Wrestling).
* **Core Deck Picks (18 cards):** Chain Double Leg x2, Single Leg x2, Cage Grind x2, Ground-and-Pound x2, Sprawl x2, Overhand Right x2, Liver Hook x2, Body Jab x2, Short Uppercut x2.
* **How It Wins:** Uses huge Breath pool (`+2` Max Breath, `ENG 30` 3-card refund) and `PWR 20` heavy hits to crack Guard, push to the `CAGE`, and cycle *Mat Return* into dominant rounds or late-round Ground TKO.
* **Structural Weakness Kept:** **`SPD 5` and `TEC 5`**. Has the lowest strike accuracy (`+0%` bonus) and takes full `-14%` off-range hit penalties at `LONG` range, making it vulnerable to nimble Light-Frame Kickboxers who chop the legs from outside. Worse, its low `TEC` leaves weak submission defense and fewer Reads — diving lazily into a `TEC 25+` BJJ fighter's guard risks getting swept and tapped fast.

### Build 2: "The Sniper-Trap" *(Kickboxing Primary + BJJ Secondary)*
* **Role:** Elusive long-range leg-chopper with a lethal bottom-guard trap if rushed.
* **Attribute Spread:** `SPD 30` (+25) | `TEC 25` (+20) | `GRT 15` (+10) | `ENG 10` (+5) | `PWR 5` (+0). *(Spent: `60`.)*
* **Key Thresholds Active:** `SPD 10/20/30` (Quick Step, Long Reach, Double-Tap), `TEC 10/20` (Sharp Eye `+1` start Read, Clean Counter), `GRT 10` (Tight Shell), `ENG 10` (Deep Lungs).
* **Frame Weight:** **Light** (`+10%` Strike/Sub damage, free first `Step` each turn, `-12%` HP & `-1` Guard).
* **Art Trees:** Kickboxing **Leg Chopper** (`13` pts, Ultimate) + BJJ **Guard Hunter** (`11` pts, Ultimate).
* **Signature Bar (3 Slots):** *Calf-Destroyer Combo* (Kickboxing), *Switch Teep* (Kickboxing), *Snap Kimura Trap* (BJJ).
* **Core Deck Picks (18 cards):** Inside Low Kick x3, Teep x2, High Roundhouse x2, Check Kick x2, Feint x2, Pull Guard x1, Triangle Setup x2, Armbar Finish x1, Sweep Frame x2, Short Knee x1.
* **How It Wins:** Stays at `LONG` with free Light Steps and `SPD 20/30` hit bonuses, stacking `Chop` marks toward a leg TKO. If a grappler finally closes and takes it down, it welcomes `Bottom Guard` and flips the fight with `TEC 25` *Snap Kimura Trap* or Triangle.
* **Structural Weakness Kept:** **`PWR 5` + Light Frame (`-12%` HP, `-1` Guard)**. Low single-hit KO threat and a glass jaw/shell. If pinned on the `CAGE` by a Heavy Muay Thai or Pressure Boxer who walks through one kick and keeps the fight standing in the pocket (refusing to take it to the mat!), two clean heavy power shots can drop it before Chops add up.

### Build 3: "The Clinch-Anvil" *(Muay Thai Primary + Judo Secondary — Expansion Art Showcase)*
* **Role:** Immovable pocket tank that bullies the clinch, dumps opponents with Judo throws, and breaks bodies.
* **Attribute Spread:** `PWR 30` (+25) | `TEC 20` (+15) | `GRT 20` (+15) | `ENG 10` (+5) | `SPD 5` (+0). *(Spent: `60`.)*
* **Key Thresholds Active:** `PWR 10/20/30` (Heavy Guard, Clubbing Hands, Walk-Down), `TEC 10/20` (Sharp Eye, Clean Counter), `GRT 10/20` (Tight Shell, Thick Chin), `ENG 10` (Deep Lungs).
* **Frame Weight:** **Heavy** (`+12%` HP, `+2` Guard, immune to blocked pushback; `-10%` strike dmg, `Step` costs `+1` Breath).
* **Art Trees:** Muay Thai **Plum Clincher** (`14` pts, Ultimate) + Judo **Ippon Thrower** (`10` pts).
* **Signature Bar (3 Slots):** *Plum Knee Storm* (Muay Thai), *Harai Goshi Throw* (Judo), *Spinning Elbow* (Muay Thai).
* **Core Deck Picks (18 cards):** Collar Tie x2, Clinch Knee x3, Body Kick x2, Teep x2, Step-In Elbow x2, Grip Break x2, Foot Sweep x2, Hip Throw x2, High Cover x1.
* **How It Wins:** Completely ignores blocked pushback on Heavy Frame, absorbs light strikes on its massive Guard pool, grabs the Plum Clinch at `CLOSE`, and alternates knees with `TEC 20` Judo throws (which skip Heavy's `-10%` strike penalty!) straight into Top Side Control.
* **Structural Weakness Kept:** **`SPD 5` + Heavy Frame (`Step +1 Breath`) + `ENG 10`**. Painfully slow to close distance against mobile out-fighters and burns Breath fast if forced to chase across `LONG` and `MID`. A Counter-Puncher with *Check-and-Pivot* or a Kickboxer who denies the clinch can bleed its Breath dry and win comfortably on points.

### Balance Plan: Stopping One Build From Beating All
1. **Three Crossing Axes of Counterplay:** Every build must pick where it is strong and leave a gap on at least one axis:
   * **Range Axis:** `LONG` (Kickboxing/Karate) vs `MID/CLOSE` (Boxing/Muay Thai) vs `GROUND` (Wrestling/BJJ).
   * **Economy Axis:** Burst (`PWR` / Momentum) vs Pace (`ENG` / Breath) vs Read-Punish (`TEC` / Counters).
   * **Body Axis:** Mobility (`Light`) vs Versatility (`Medium`) vs Durability (`Heavy`).
2. **Hard Structural Guardrails (From `LOCK1A` & `DEADTURN2`):**
   * **Zero crit-stacking** on any attribute threshold, tree node, or ability.
   * **Zero cheap hand-cycling** (never let grapplers dump ground cards for free on the feet).
   * **Passivity Stand-Up** stays locked (2 turns of top control without a scoring attack = referee stand-up).
   * **Gold-Rim Telegraph** on every Active Ability keeps Reads (`>= +8` pt premium) as the universal equalizer against burst builds.
3. **Bot-Instrument Gate Expansion (Automated Verification):**
   * Run a **12-Build Canonical Matrix** (4 pure launch builds + 6 dual-art hybrids + 2 Frame variants) through the existing Lookahead vs Lookahead & Lookahead vs Greedy harness:
     * Every canonical build overall win rate: **45–55%**.
     * Worst single build-vs-build matchup: **<= 60%** (no auto-losses).
     * Finishes across all tiers (Act 1, Act 2, Act 3, World Card): **45–60%**.
     * Best fixed plan against any build: **<= 55%**.
   * **Extreme Stat-Dump Audit:** Pit `Full Glass Cannon (50/20/5)`, `Full Tank (5/5/50)`, and `Zero-Grit Split (35/35/5)` against the 12 canonical builds; if any extreme dump exceeds **55%**, tighten the offending threshold or diminishing bracket before shipping.

### Respec Rules (New World Model)
* **Early Learning Grace (Levels 1–5 / Region 1):** **Free** full Attribute and Skill Tree respec at any **Gym** or **Coach** stop so new players can experiment without fear.
* **Mid/Late Run (Level 6+):** Available only at **Gym / Training Camp** and **Coach** stops (never on the versus screen right before a bout — stops players from hard-countering every opponent for free!).
  * **Attribute Respec Cost:** `50` Purse (Region 2), `100` Purse (Region 3), `150` Purse (Region 4).
  * **Single-Art Tree Respec Cost:** `40` Purse (free up to Mastery Level 5).
* **Frame Weight Switch:** **Free** at any **Rest** or **Gym** stop (represents camp weight-cut tuning for the next opponent).

---

## 6. The Gauntlet Map (Branching Circuit of Locations)

Instead of today's flat 8-bout ladder, the Gauntlet becomes a **4-Region Branching Fight Circuit** (`12–13` stops total, ~45–60 minutes for a full run). At the start of each Region, the player sees the full branching map for that Region — including every node type, the **Region Rules Twist**, and the **Region Champion's** style & school flag — and plots their own route.

### The 4 Circuit Regions (Fighters & Rules Twists)
Each Region runs its twist cleanly through the `RULESET` data object (from `ARTS_SCOPE` section 3), never bespoke hardcoded exceptions:

| Region | Setting & Flavor | Opponent Pool | Rules Twist (Data-Driven `RULESET`) |
|---|---|---|---|
| **Region 1: Local Club** | *Underground Smoker* (3 stops + Champ) | Single-art brawlers & club grinders (`Lv 1–4`, 0–1 Ability) | **Tight Ring:** Stepping back to `LONG` costs `+1` extra Breath (teaches pocket defense, answers, and clinch escapes early). |
| **Region 2: Regional Show** | *Civic Center Cage* (3 stops + Champ) | Focused specialists & early dual-art fighters (`Lv 5–9`, 1–2 Abilities) | **Wire Cage:** Pinning an opponent on the `CAGE` edge gives `+1` Control on grapples and `+1` Guard dmg on strikes. |
| **Region 3: Overseas Circuit** *(Player picks 1 of 3 destinations!)* | **Bangkok** *(Stadium)* **OR Rio** *(Open Mat)* **OR Las Vegas** *(Apex)* (3 stops + Champ) | School-origin hybrids with 20+ Thresholds & 2–3 Abilities (`Lv 10–13`) | **Bangkok:** Clinch holds +1 turn, Knees/Elbows `-1` Breath (min 1). **Rio:** Submissions require 1 less setup on `Winded/Gassed` foes; judges weight Control higher. **Las Vegas:** Both fighters start with `+1` Read (pro scouting) and knockdowns award `+1` extra Momentum. |
| **Region 4: World Card** | *Championship Arena* (2 stops + Undisputed Champ) | Top Contender (`Lv 14`) + **Undisputed Champion** (`Lv 16`, dual-art Ultimate + 3 Abilities) | **Championship Rounds:** From Round 3 onward, round-break Breath recovery drops by `1` for both fighters (ultimate test of `ENG` & `GRT` conditioning). |

*Decision & Why:* Letting the player **pick their Region 3 Overseas Destination** (`Bangkok`, `Rio`, or `Las Vegas`) connects the Gauntlet directly to the owner's **Schools by Country & Flag** vision (`ARTS_SCOPE`) and turns build choice into route choice — a Kickboxer might chase *Bangkok* for Muay Thai cards, or deliberately avoid *Rio* if their `TEC` is weak!

### The 7 Stop Types & Rewards

| Icon | Stop Type | What Happens | What the Player Gains |
|---|---|---|---|
| `[B]` | **Bout** | Standard 3-round card duel against a Region opponent. | `+3` Attribute Pts, `+2` Mastery Pts (split to arts played), `60–100` Purse, pick **1 of 3 cards**. |
| `[T]` | **Tough Fighter** *(Elite)* | Ranked rival with a School Edge & full Signature Bar. | `+4` Attribute Pts, `+3` Mastery Pts, `120–160` Purse, **upgraded card OR Family Stamp**. |
| `[G]` | **Gym / Training** | Pick **1 of 3 drills** (no fight): *Attribute Camp*, *Mastery Spar*, or *Deck Tune*. Respec & Frame switch available here. | `+3` Attribute Pts **OR** `+3` Mastery Pts **OR** remove 1 card + upgrade 1 card. |
| `[C]` | **Coach / Shop** | Visiting art coaches & camp services (spend Purse). | Buy **Secondary Art cards** (to build a dual-art deck), remove a card (`50 -> 100 -> 150`), buy a **Corner Card** (once-a-bout between-round perk), buy **Boss Tape** (`+1` Read & reveals 1 Champion habit), or Respec. |
| `[S]` | **Sparring Event** | Short 2–3 choice MMA vignette (risk/reward). | E.g., *Hard Spar with Visiting Vet* (take `10%` carry-over bruise for `+2` Mastery Pts + rare card), *Learn It the Hard Way* (unlock a move that beat you earlier), or *Sponsor Bonus* (`+120` Purse). |
| `[R]` | **Rest / Recovery** | Recovery between bouts (bouts auto-heal to `80%` HP; lingering wear carries lightly so Tough paths have tension). | Full `100%` heal + clear bruises **OR** *Study Film* (`+1` starting Read next bout) + **free Frame Weight switch**. |
| `[★]` | **Region Champion** | Title fight guarding the Region Belt. | **Belt Rank-Up**, `+5` Attribute Pts, `+3` Mastery Pts, full heal, `+200` Purse, **+1 Signature Slot** (after Region 1). |

### Map Sketch: Region 2 — **Regional Show ("Civic Center Cage")**
*Twist: Wire Cage (`+1` Control & `+1` Guard dmg on `CAGE` edge). Boss: "Iron" Viktor Volkov (Wrestling/Boxing, `ENG 20 / PWR 15`, Flag: Dagestan/Caucasus School).*

```text
                    START OF REGION 2 (Enter from Local Club Belt)
                                         |
                      +------------------+------------------+
                      |                                     |
                   [B] Bout                              [B] Bout
              (Range Kickboxer)                      (Chain Wrestler)
                 /         \                            /         \
                /           \                          /           \
       [T] Tough Fighter   [S] Sparring Event     [G] Gym       [C] Coach/Shop
       (Thai Clincher)     (Hard Spar / Vet)   (Drill/Respec)  (BJJ/Box Cards)
              |                /       \            /               |
              |               /         \          /                |
          [R] Rest       [B] Bout     [T] Tough Fighter         [B] Bout
       (Heal / Film)   (BJJ Guard)    (Counter-Boxer)       (Muay Thai Striker)
              \              |               |                     /
               \             |               |                    /
                +-------> [C] Coach/Shop <---+----> [R] Rest <---+
                          (Boss Tape / Trim)        (Full Heal / Frame)
                                 \                     /
                                  \                   /
                                [★] REGION CHAMPION: VOLKOV
                             (Reward: Regional Belt, +5 Attr, +3 Mastery)
                                           |
                    >>> CHOOSE REGION 3: [BANGKOK] | [RIO] | [LAS VEGAS] <<<
```

*Why this map works:* Every fork presents a genuine strategic read. A bruised Light-Frame fighter can route `Bout -> Gym -> Bout -> Rest` to stabilize and buy Boss Tape; a confident heavy build can take the risky double-Tough lane (`Bout -> Tough -> Tough -> Rest`) to farm extra Attribute points and a Family Stamp before facing Volkov.

---

## 7. What the Player Sees (Screens & UI)

Keeping every screen crisp and scannable (zero spreadsheet bloat; exact pre-calculated numbers everywhere):

1. **Fighter Build Screen:**
   * **Left Column:** Fighter portrait, School **Country & Flag** badge + School Edge pill, **Frame Weight** 3-way toggle (`Light / Medium / Heavy` with 1-line summary), and `Purse` + `Respec` button.
   * **Center Column:** The **5 Attribute Bars** (`PWR, SPD, TEC, ENG, GRT`) with `+` buttons, clear tick marks at **`10 / 20 / 30 / 40 / 50`** (lit icons for unlocked thresholds, hover tooltip for next unlock), and live derived stats (`Head/Body/Legs HP`, `Max Breath`, `Guard`, `Reads`).
   * **Right Column:** Equipped **Primary Art** & **Secondary Art** slots, **3-Slot Signature Bar** (drag/click to swap equipped abilities), and a compact live preview of your **Active Deck (16–20 cards)** showing the *actual scaled* Damage & Hit % updating in real time as you click `+`.

2. **Art Mastery & Skill Tree Screen:**
   * **Top Bar:** Tabs for each unlocked Art (with Mastery Level `Lv X/20` and unspent Mastery Points badge) + `Reset Tree` button (active at Gym/Coach stops).
   * **Main Canvas:** **Two side-by-side 5-row vertical trees** (e.g., *Pressure* left, *Counter-Puncher* right), connected by clean lines. Distinct node silhouettes make the tree readable at a glance: **Diamond** = Active Ability, **Square** = Deck Card, **Hex** = Family Stamp, **Circle** = Passive, **Crown** = Ultimate.
   * **Side Inspector:** Clicking any node shows the exact card or rule preview, requirement (`Needs 4 pts in tree`), and a single `UNLOCK` button.

3. **Gauntlet Map Screen:**
   * **Top Banner:** Current Region name, **Rules Twist badge** (1 concise line), and Region Champion portrait with style & flag.
   * **Center Canvas:** Scrollable branching node graph with crisp icons (`[B] [T] [G] [C] [S] [R] [★]`), glowing reachable paths, and hover cards previewing opponent art/level or stop choices.
   * **Bottom Strip:** Current HP/Wear bar, Purse (`$`), Deck size (`18/20`), and flashing notification pips if you have unspent Attribute or Mastery points (one click jumps straight to Build or Tree screen).

4. **In-Bout HUD Addition (Keeping the Ring Clean):**
   * Tuck the **3-Slot Signature Bar** cleanly beside the 7-card hand (clickable like cards, with a bold cooldown number overlay when resting). Place a tiny read-only 3-icon strip of the **opponent's Signature Abilities + cooldown rings** under his fighter header so players can read and bait cooldowns without cluttering the stage.

---

## 8. Feedback Loops & Hard Caps

| Feedback Loop | Mechanism | Hard Cap / Brake |
|---|---|---|
| **1. Attribute Power Loop** | Win bouts -> earn Attribute pts -> higher `API` & thresholds -> win faster | Diminishing returns (`1.0 / 0.75 / 0.5 / 0.25`), hard stat cap `60`, Gauntlet/Career level cap (`17 / 25`), and Region opponents scaling their own Attributes & Grit HP in lockstep. |
| **2. Mastery Snowball Loop** | Play an art -> earn Mastery pts -> unlock stronger cards/abilities -> dominate with that art | Fixed Mastery pts per stop (fast KOs give **no** extra XP), Mastery cap `20` (`19` pts max), `11+11 > 19` locks out dual Ultimates, and max `3` equipped Signature slots. |
| **3. Purse & Deck-Thinning Loop** | Win bouts -> earn Purse -> remove weak cards at Coach -> draw only best cards -> win more | Minimum active deck floor (`16` cards), escalating removal fee (`50 -> 100 -> 150`), and limited Coach stops per Region. |
| **4. Elite Farming Loop** | Take Tough Fighter nodes -> gain extra Attr/Mastery & Family Stamps -> outscale Region | Carry-over bruising (`80%` auto-heal) forces Rest stops if you chain too many Tough fights recklessly; Region Champions are tuned assuming `1–2` Tough stops. |
| **5. Counter-Respec Loop** | Scout next opponent -> respec stats/trees to hard-counter them -> guaranteed win | Respec locked strictly to **Gym / Coach** stops (never pre-bout) with escalating Purse cost after Level 5 (`50 / 100 / 150`). |
| **6. Signature Cooldown Spam Loop** | Stack Momentum/upgrades -> fire Signature Abilities every turn -> bypass deck RNG | Hard cooldown floor (`2` turns), AP + Breath + Momentum costs on the 3-place strip, and **gold-rim telegraph** on `?` icons inviting guaranteed Read counters. |

---

## 9. Risks & What to Cut First

### Top 5 Risks
1. **Damage Inflation Breaking the 45–60% Finish Gate:** Stacked `API` + Light Frame + `PWR 20` + Family Stamp could turn Round 1 into two-shot KOs.
   * *Mitigation:* Diminishing returns, matching `GRT` HP scaling on opponents, zero crit multipliers, and gating every threshold through the bot instrument before merge.
2. **Cognitive Overload ("Spreadsheet Fighter"):** Showing formulas, 5 attributes, 25 thresholds, 22 tree nodes, and Frame math during a fight would bury players.
   * *Mitigation:* **Never** show formulas in the ring. `odds.mjs` pre-bakes every card's final Damage, Hit %, and Breath directly onto the card face. Thresholds only appear as short unlocked badges.
3. **Signature Bar Overshadowing the Deck:** If 3 always-ready abilities do 70% of your work, drawing 2 cards a turn stops feeling like a deckbuilder.
   * *Mitigation:* Cooldowns of `3–5` turns, real Breath/Momentum costs, and gold-rim telegraphs mean Signature Abilities are pivotal *set-pieces* (~20–25% of played cards), never replacements for your deck.
4. **Dual-Art "Do-Everything" Homogenization:** Players splashing 2 Sprawl cards + 1 BJJ Trap onto every Striker could erase fighter identity.
   * *Mitigation:* Minimum `3` cards to equip a Secondary Art, art-scoped passives, split-attribute scaling tax, and the `3`-slot total Signature Bar cap.
5. **Bot-Instrument Combinatorial Complexity:** Testing thousands of arbitrary player trees is impossible.
   * *Mitigation:* Lock balance validation around a fixed **12-Build Canonical Matrix** plus **3 Extreme Stat-Dump Stress Tests**, ensuring the whole test suite runs fast inside our existing Lookahead/Greedy harness.

### What to Cut First (Clean MVP Trim Order)
If schedule or balance tuning gets tight during the scale-up, cut strictly in this order:
1. **Cut 1st — Frame Weight (`Light / Medium / Heavy`):** Great third build axis, but 5 Attributes + Dual Arts + Skill Trees already deliver massive build variety. Completely modular — can be added in a later update with zero rework.
2. **Cut 2nd — Carry-Over Bruising (`80%` Auto-Heal):** If players dislike starting bouts below `100%` HP, auto-heal to `100%` after every bout and repurpose `[R] Rest` stops into **Film & Prep** (`+1` starting Read next bout, card upgrade, or free Respec).
3. **Cut 3rd — Trim Trees From 11 Nodes to 7 Nodes for Launch:** Ship each launch art's two trees at **7 nodes each (`10` Mastery Points max, Ultimate at `6` pts)** — 1 Active Ability + 1 Upgrade + 2 Deck Cards + 2 Passives + 1 Ultimate — then expand to 11 nodes once all 10 bot gates pass green.
4. **Never Cut:** The 5 Attributes + Thresholds, Dual-Art Scaling Formula, 3-Slot Signature Bar with Cooldowns, and the 4-Region Branching Gauntlet Map. Those four pillars *are* the New World + Gauntlet vision.

---

## 10. Depth Self-Score (Out of 10)

**DEPTH Score: `8.5 / 10`** *(No fun score — fun is rated only after play.)*

**Why `8.5 / 10`:**
* **Multi-axis buildcraft that actually changes how you play the strip:** Attributes (`PWR/SPD/TEC/ENG/GRT`), Threshold breakpoints (`10–50`), Frame Weight, Dual-Art pairings, 19-point split Mastery Trees, and a 3-slot Signature Bar create hundreds of meaningfully different decks where your stats change *tactical rules* (off-range reach, Read economy, Guard break, 3-card Breath refunds), not just bigger numbers.
* **Open-information mind games stay intact:** Cooldown Threat Rings and Gold-Rim Telegraphs feed directly into *Puncher's Chance*'s best mechanic — the Read/Answer duel — instead of bypassing it.
* **Macro-to-micro connection:** The Branching Gauntlet Map and Region Rules Twists make route selection and Overseas Destination choice (`Bangkok` vs `Rio` vs `Las Vegas`) depend directly on your build's strengths and weaknesses.

**What Would Take It From `8.5` to `10 / 10`:**
1. **Live Bot-Instrument Calibration of Every Threshold & Ultimate:** Right now the numbers are analytically balanced, not yet proven across 10,000 Lookahead vs Lookahead bouts on the 12-Build Matrix. Running the actual instrument will expose subtle synergies (like `ENG 30` + Boxing Pressure) and let us tune every threshold to razor-thin `48–52%` parity.
2. **Corner Gear / Fight-Kit Perks (New World's Gear Perks Layer):** Adding 2–3 lightweight equippable camp items (e.g., *Hand Wraps*, *Mouthguard*, *Tape*, *Corner Stool*) won from Tough Fighters and Champions with small targeted perks would complete the loot/build loop on the Gauntlet map without bloating stats.
3. **Full 14-Art Roster & School-Origin Integration:** Having all 14 arts live (Muay Thai, Judo, Sambo, Karate, Catch, Taekwondo, Lethwei, Sanda...) turns the cyclic 4-art matrix into a rich web of niche hybrid builds and regional meta-games.
4. **Opponent Build Adaptation & Draft Scouting:** Letting Region 3–4 AI opponents dynamically carry visible Attribute builds, School Flags, and Signature Bars — and letting players inspect an opponent's **Last-Bout Strip + Build Card** before picking their Corner Card and Frame — would elevate pre-fight preparation to true championship-card depth.

NWBUILD1 GEMINI4NEON DONE
