# NWBUILD1 Design Proposal — Build Craft, Art Trees & The Gauntlet Map for *Puncher's Chance*

**Author:** Antigravity Design Seat  
**Target Phase:** Fighter Scale-Up (built after the core card duel lock — LIVE 1.6 / TEST 1.8 — is finalized)  
**Design Model:** Translating *New World*'s attribute allocation, dual-weapon scaling, milestone thresholds, two-tree weapon mastery, cooldown active abilities, equip-load tiers, and flexible respec `[memory]` into a one-on-one MMA card duel judged strictly by our 10-gate bot instrument.

---

## Core Design Pillars (Fitting *Puncher's Chance* Without Breaking It)

Before adding a single stat point, this proposal respects four hard measurements already established in our game:
1. **No crit-stacking spirals** (LOCK1A in `ARTS_SCOPE_S601.md`): no attribute threshold, skill node, or ability grants flat crit rate or stacked crit multipliers.
2. **No cheap free hand-swaps** (`DEADTURN2_RESULT.md`, Arm 2 failure): builds never bypass deck draw variance for free, because cheap cycling broke grappler identity and balance.
3. **Keep the Breath & 3-Place Strip squeeze** (`DEADTURN2_RESULT.md`): attributes scale damage, accuracy, durability, and control—never erasing Breath management or the 3-point turn budget.
4. **Fit the shared skeleton & approved scale-up order** (`ARTS_SCOPE_S601.md`): works cleanly with LIVE 1.6 / TEST 1.8 (Ranges Long/Mid/Close + off-range stretch, Guard pool, Reads 1–3, second answer after Read, Momentum 0–3, knockdown penalties, country-and-flag schools, real belts, and data-driven Rulesets).

---

## 1. Attributes & Fight Frame

*New World* uses 5 core attributes with free point allocation, diminishing returns above soft caps, fixed milestone threshold perks, and one pure survivability stat (Constitution) that does not directly scale weapon damage `[memory]`. It also pairs attributes with 3 armor-weight tiers (Light, Medium, Heavy) that trade mobility and damage bonus for damage mitigation and block stability `[memory]`.

### 1.1 The 5 Attributes (Replacing the 8 Fixed 1–5 Stats)

Our current 8 fixed fighter stats (`power, speed, accuracy, defense, cardio, wrestling, grappling, composure`) consolidate cleanly into **5 allocatable Attributes**. Every fighter starts with **5** in each attribute (25 base total), with a hard cap of **50** per attribute.

| Attribute | Replaces (Old Stats) | What It Does in the Card Duel |
|---|---|---|
| **Force** | Power, raw Wrestling drive | Scales heavy striking, slams, takedown drive, and Guard damage. |
| **Timing** | Speed, Accuracy | Scales strike accuracy, off-range stretch accuracy, counter payoffs, and tempo. |
| **Technique** | Grappling, Submission craft | Scales ground transitions, sweeps, submission progress, grips, and feints. |
| **Ring IQ** | Composure, Read/Defense acuity | Scales Read economy, Answer-card counter rewards, Guard discipline, and Momentum flow. |
| **Conditioning** | Cardio, Defense toughness | Universal survivability stat: scales Head/Body/Leg HP, Max Breath, and Guard pool. **Never scales offensive card damage** (preserving the *New World* glass-cannon vs. tank trade-off `[memory]`). |

### 1.2 Point Budget, Earning Rates & Caps

To keep numbers crisp and readable on a fighter card (5–50 instead of 5–300+), points flow at a tight, measurable cadence:

- **Starting Allocation (Debut / Gauntlet Start):** Base `5` in all 5 attributes + **10 free starter points** to allocate (total 35 points across all 5). Origin schools (country & flag) keep their separate starter card + once-a-round edge + trainable gap from `ARTS_SCOPE_S601.md` and grant **0 extra attribute points** so no school starts mathematically ahead.
- **In The Gauntlet (12-stop run):**
  - Regular Bout win: **+4 points**
  - Tough Fighter (`[ELITE]`) win: **+6 points**
  - Region Belt / Champion Bout win: **+6 points**
  - Gym / Training Camp stop (`[GYM]`, Stat focus): **+3 points**
  - Typical Gauntlet Endgame budget: **55–65 allocated points** (80–90 total including the 25 base).
- **In Scale-Up Career (Multi-Season / Belt Ladder):**
  - Fighter Level up (Levels 2–20): **+3 points per level** (+57 points)
  - Real Belt / Grade Promotion (Regional, National, Continental, World): **+5 points per belt** (+20 points)
  - **Hard Career Cap:** **85 allocated points** (110 total including base 25).
- **Why this budget works:** Reaching `50` in one attribute costs `45` allocated points. At Gauntlet Endgame (~60 allocated), a player can hit `40 / 25 / 10 / 5 / 5` or `30 / 30 / 15 / 5 / 5`—they can **never** cap two stats. Even at the 85-point Career cap, a `50 / 35 / 10 / 10 / 5` specialist still leaves three attributes thin.

### 1.3 Diminishing Returns (Soft Caps) & Conditioning HP Math

Just like *New World*'s soft-capped attribute curves `[memory]`, raw scaling per point tapers off at higher tiers so threshold perks and secondary-stat splits stay competitive:

- Let `E(A)` be the **Effective Score** of attribute `A` (where base `5` gives `E(5) = 0`):
  - `A` from `6` to `30`: **+1.00** per point (`E(30) = 25.0`)
  - `A` from `31` to `40`: **+0.60** per point (`E(40) = 31.0`)
  - `A` from `41` to `50`: **+0.35** per point (`E(50) = 34.5`)
- **Base HP, Breath & Guard from Conditioning (`CON`):**
  - Baseline fighter (`CON 5`): **Head 75**, **Body 32**, **Legs 32**, **Max Breath 10**, **Max Guard 12**.
  - Head HP bonus = `floor(0.60 * E(CON))` -> `CON 20: 84`, `CON 30: 90`, `CON 50: 95`.
  - Body & Leg HP bonus = `floor(0.30 * E(CON))` -> `CON 20: 36`, `CON 30: 39`, `CON 50: 42`.
  - That +26% durability spread from `CON 5` to `CON 50` makes tough fighters genuinely harder to finish without collapsing the 45–60% finish gate.

### 1.4 Milestone Threshold Bonuses (10 / 20 / 30 / 40 / 50)

Translating *New World*'s fixed-interval milestone perks `[memory]`, every attribute unlocks one clean, rule-visible perk at **10, 20, 30, 40, and 50**:

| Tier | Force | Timing | Technique | Ring IQ | Conditioning |
|---|---|---|---|---|---|
| **10** | **Heavy Jab:** Light strikes (1 strip pt) deal +1 extra Guard damage. | **Quick Step:** First range-step card each round costs 0 Breath. | **Clean Entry:** First Feint or Setup card each turn costs -1 Breath (min 0). | **Quick Study:** Start every bout with 2 Reads instead of 1 (cap remains 3). | **Deep Lungs:** Max Breath +1 (10 -> 11). |
| **20** | **Plant the Feet:** 2-point standing attacks deal +2 damage if you did not step earlier on that strip. | **Live Reach:** Off-range strikes (TEST 1.8) suffer -1 hit tier instead of -2 (still +1 Breath). | **Chain Transition:** After a landed Takedown or Guard Pass, your next ground card on that strip costs -1 Breath (min 1). | **Calm Under Fire:** Basic Cover soaks +2 extra damage and preserves Momentum on a clean block. | **High Shell:** Max Guard +4; recover +2 extra Guard between rounds. |
| **30** | **Cage Bully:** Pushing to the Cage or landing a Takedown deals +2 Body damage and drains 1 of his Breath. | **Sharp Counter:** Counter-attacks triggered by an Answer card gain +3 damage and +5% hit. | **Tight Lock:** Landed Submissions add +1 progress even through partial defense (still stopped by a Read-counter). | **Read the Tell:** Stopping an attack with the right Answer after a Read grants +1 Momentum (once/turn). | **Second Wind:** Recover Breath restores +1 extra Breath; Winded clears 1 turn faster. |
| **40** | **Guard Breaker:** Dropping his Guard to 0 refunds 1 Breath and grants +1 Momentum (once/round). | **Clean Chain:** Playing 3 distinct attacks on one strip discounts the 3rd attack's Breath cost by 1 (min 1). | **Slippery Hips:** Ground sweeps and escapes gain +8% hit and refund 1 Breath on success. | **Corner Adjustment:** Gain +1 automatic Read at the start of Rounds 2 and 3 (up to cap 3). | **Tough Cut:** Max Breath +1 (11 -> 12); your first Knockdown costs 1 less Breath on stand-up. |
| **50** | **Iron Base:** Your first 2-point attack each round cannot be interrupted by a counter-jab (still answerable by proper defense). | **First Step:** Once per round, your first landed light strike delays one of his active Ability cooldowns by +1 turn (max base CD + 1). | **Trap Setter:** Mixing two card types on one strip (e.g., Strike -> Grapple) gives the second card +6% hit and +1 Control. | **Chess Master:** On his turn, one hidden `?` card reveals its target zone (Head/Body/Legs/Ground) before you spend a Read. | **Five-Round Tank:** Once per bout, the first time any zone drops below 25% HP, immediately recover +3 Breath and +5 Guard. |

### 1.5 Fight Frame (Translating *New World*'s Armour Weight `[memory]`)

Rather than putting MMA fighters in medieval armor, we translate *New World*'s Light / Medium / Heavy equip-load tiers `[memory]` into **Fight Frame**, set by three Camp Prep sliders (**Footwork Prep**, **Guard Shell**, **Weight Cut**, each `1` = Light, `2` = Standard, `3` = Heavy; sum `3–9`):

- **Light Frame (Total 3–4):** **+10% Strike & Counter damage**; stepping range costs `-1 Breath` (min 0) once per turn; **Max Guard -3** and take `+1` flat damage on unblocked Body/Leg hits. *(Nimble glass cannon.)*
- **Balanced Frame (Total 5–7):** **+5% Attack damage**; standard Guard (`+0`); Answer cards played after a Read cost `0 Breath`. *(All-rounder.)*
- **Heavy Frame (Total 8–9):** **+0% damage bonus**; **Max Guard +5**; **-10% incoming damage** (min 1); **+1 Control** on clinch/takedown ties; stepping range costs `+1 Breath`. *(Planted tank & cage grinder.)*

---

## 2. "Weapons" = The Arts (Dual-Art Loadout & Scaling Formula)

*New World* lets a player equip **two weapons** at once, each scaling either purely from one attribute (100%) or from a Primary (90%) + Secondary (65%) split `[memory]`.

In *Puncher's Chance*, a fighter builds a **2-Art Loadout**: **1 Primary Art + 1 Secondary Art**.
- **Deck Composition (16–20 cards total):** `4 Universal Basics` (Basic Cover, Step, Recover Breath, Study Him) + up to `10 cards` from Primary Art + up to `6 cards` from Secondary Art.
- **Cross-Training Brake:** Cards from your Secondary Art cost **+1 Breath** until you reach **Mastery Rank 3** in that Secondary Art (matching the cross-training tax proposed in `ARTS_SCOPE_S601.md`).

### 2.1 Art Attribute Scaling Table (8 Core Arts)

| Art | Primary (Weight) | Secondary (Weight) | Core Identity / Rule Bent |
|---|---|---|---|
| **Boxing** | Timing (90%) | Force (65%) | Mid/Close head-body chains, Guard break, crisp counter windows |
| **Kickboxing / Muay Thai** | Force (90%) | Timing (65%) | Long/Mid leg chop TKO, teep distance, clinch knees & elbows |
| **Wrestling** | Force (100% pure) | — | Explosive level-change takedowns, Cage Control, top ride & breath drain |
| **BJJ** | Technique (90%) | Ring IQ (65%) | Safe bottom Guard, position ladder, 3-step Submission taps |
| **Judo** | Technique (90%) | Force (65%) | Clinch grip tug-bar -> high-amplitude throws straight to top control |
| **Sambo** | Force (90%) | Technique (65%) | Overhand-to-clinch entries, throw-to-leglock/armbar chains |
| **Karate** | Timing (100% pure) | — | Long-range blitz entries, peak accuracy, hit-and-exit footwork |
| **Sanda** | Ring IQ (90%) | Timing (65%) | Kick-catch counters into takedowns, feint traps, cage-edge dumps |

Notice the build-crafting symmetry: **Wrestling** and **Karate** reward pure 100% single-stat investment; the other six arts reward dual-stat hybrids; and **Conditioning** never scales offensive power.

### 2.2 The Exact Scaling Formula

For any card belonging to an art:
1. **Art Power Index (`API`):**
   - Pure art (100% `P`): `API = 1.00 * E(P)` *(cap `34.5` at `P = 50`)*
   - Dual art (90% `P`, 65% `S`): `API = 0.90 * E(P) + 0.65 * E(S)` *(hard cap `50.0`; e.g., `35P / 30S` gives `0.90*28 + 0.65*25 = 41.45`)*
2. **Damage (Strikes, Throws, Ground-and-Pound):**
   - `FinalDmg = round(BaseDmg * (1 + 0.01 * API) * FrameMult)`  
   - *(Where `FrameMult` = `1.10` Light, `1.05` Balanced, `1.00` Heavy.)*
3. **Hit % (Strikes & Takedowns):**
   - `FinalHit = clamp(BaseHit + floor(API / 4) + TimingPassive - OpponentDef, 25%, 95%)`  
   - *(Where `TimingPassive = floor(E(Timing) / 10) * 2%`, max `+6%`. Never reaches 100%—defense and Reads always matter.)*
4. **Control / Takedown Tug-Bar** *(cards tagged `[Scales: Control]`)*:
   - `FinalCtrl = BaseCtrl + floor(API / 18)`  
   - *(Gives `+1 Control` at `API >= 18` and `+2 Control` at `API >= 36`.)*
5. **Breath Cost:**
   - **Never scaled linearly by attributes.** Reduced only by discrete Skill Tree upgrades (`-1 Breath`, floor `1`) or Threshold perks.

### 2.3 Three Worked Cards Across Progression Tiers

*(Assumes Balanced Frame `1.05x` and neutral opponent defense `0%`.)*

**Card 1: Overhand Right (Boxing — Timing 90% / Force 65%)**  
*Base:* Range Mid/Close, Cost `2 Strip pts / 3 Breath / 1 Momentum`, Base Damage `12 Head`, Base Hit `66%`.
- **Rookie (`Timing 10, Force 10` -> `E=5, 5` -> `API = 7.75`):**  
  Damage = `round(12 * 1.0775 * 1.05) = 14 Head` | Hit = `66 + 1 + 0 = 67%` | Breath = `3`.
- **Mid-Gauntlet (`Timing 25, Force 15` -> `E=20, 10` -> `API = 24.5`):**  
  Damage = `round(12 * 1.245 * 1.05) = 16 Head` (+2 from Force-20 if planted = `18`) | Hit = `66 + 6 + 4 = 76%` | Breath = `3`.
- **Endgame Hybrid (`Timing 35, Force 30` -> `E=28, 25` -> `API = 41.45`):**  
  Damage = `round(12 * 1.4145 * 1.05) = 18 Head` (+2 if planted = `20`) | Hit = `66 + 10 + 4 = 80%` | Breath = `3` *(or `2` if upgraded in Boxing Pressure tree)*.

**Card 2: Single Leg Takedown (Wrestling — Force 100%)**  
*Base:* Range Mid/Close, Cost `2 Strip pts / 3 Breath`, Base Damage `4 Body`, Base Hit `64%`, Base Control `1 [Scales: Control]`.
- **Rookie (`Force 12` -> `E=7` -> `API = 7.0`):**  
  Damage = `round(4 * 1.07 * 1.05) = 4 Body` | Hit = `64 + 1 = 65%` | Control = `1` | Breath = `3`.
- **Mid-Gauntlet (`Force 25` -> `E=20` -> `API = 20.0`):**  
  Damage = `round(4 * 1.20 * 1.05) = 5 Body` | Hit = `64 + 5 = 69%` | Control = `2` (`API >= 18`) | Breath = `3`.
- **Endgame Pure Wrestler (`Force 45` -> `E=32.75` -> `API = 32.75`):**  
  Damage = `round(4 * 1.3275 * 1.05) = 6 Body` (+2 Body & -1 enemy Breath from Force-30 Cage Bully) | Hit = `64 + 8 = 72%` | Control = `2` (+1 with Heavy Frame = `3`) | Breath = `3`.

**Card 3: Armbar from Guard (BJJ — Technique 90% / Ring IQ 65%)**  
*Base:* Position Bottom Guard or Top Mount, Cost `2 Strip pts / 3 Breath / 1 Momentum`, Base Sub Progress `+1`, Base Hit `62%`, Base Control `1 [Scales: Control]`.
- **Rookie (`Technique 10, Ring IQ 10` -> `E=5, 5` -> `API = 7.75`):**  
  Sub Progress = `+1` | Hit = `62 + 1 = 63%` | Control = `1` | Breath = `3`.
- **Mid-Gauntlet (`Technique 25, Ring IQ 15` -> `E=20, 10` -> `API = 24.5`):**  
  Sub Progress = `+1` | Hit = `62 + 6 = 68%` | Control = `2` | Breath = `3`.
- **Endgame Technician (`Technique 35, Ring IQ 30` -> `E=28, 25` -> `API = 41.45`):**  
  Sub Progress = `+1` *(+1 even on partial defense via Technique-30 Tight Lock; +2 total on clean land if upgraded via BJJ tree)* | Hit = `62 + 10 = 72%` | Control = `3` (`API >= 36`) | Breath = `3`.

---

## 3. Skill Trees (Art Mastery)

In *New World*, every weapon has its own Mastery track split into **two distinct skill trees**, each holding 3 active abilities, upgrade nodes, passives, and a capstone ultimate gated by deep point investment in that tree `[memory]`.

### 3.1 Structure & Rules

- **Art Mastery Level:** `1` to `15` per art, granting **14 Mastery Points** max per art.
  - In a single Gauntlet run, your Primary Art typically reaches **Mastery 10–12** (9–11 pts) and your Secondary Art reaches **Mastery 5–7** (4–6 pts).
- **Two Trees per Art:** Every tree has **5 Rows** (`11 nodes` per tree, `22 nodes` per art).
  - Row unlock thresholds: Row 1 (`0 pts`), Row 2 (`2 pts`), Row 3 (`4 pts`), Row 4 (`6 pts`), Row 5 Ultimate (`8 pts in this tree`).
  - **Mutual-Exclusion Ultimate Rule:** Because an art caps at `14 Mastery Points` and each Ultimate needs `8 pts` in its tree, **you can never take both Ultimates in the same art** (`8 + 8 = 16 > 14`).
- **What a Node Gives in a Card Game (4 Node Types):**
  - `[ACT]` **Active Ability:** Unlocks a Signature Ability card (cooldown-gated, equipped in your 3-slot Ability Tray).
  - `[UPG]` **Card / Deck Upgrade:** Adds a signature deck card OR permanently upgrades an existing card/family (e.g., `-1 Breath` or `+1 Guard dmg`, following our *Inscryption* family-stamp finding in `ARTS_SCOPE_S601.md`).
  - `[PAS]` **Passive Rule:** A persistent tactical modifier when playing cards of this art (zero flat crit bonuses).
  - `[ULT]` **Ultimate Capstone:** One defining combat engine for that tree.

### 3.2 All 8 Arts — Two Trees Each

- **Boxing:** *Pressure* (walk him down, shatter Guard, body-head chains) & *Counter-Puncher* (Reads, slips, Jab Clock, punish whiffs).
- **Kickboxing / Muay Thai:** *Long Chop* (distance control, leg TKO, off-range reach) & *Thai Clinch* (collar-tie elbows, knees, inside control).
- **Wrestling:** *Chain Shot* (relentless entries, level changes, cage dumps) & *Mat Ride* (top control, breath drain, ground-and-pound).
- **BJJ:** *Bottom Guard* (safe guard play, sweeps, trap submissions) & *Pass & Strangle* (guard passes, mount/back climb, chokes).
- **Judo:** *Grip Engine* (tug-bar dominance, off-balancing) & *High Throw* (explosive throws straight to top + Guard break).
- **Sambo:** *Combat Hybrid* (strike-to-clinch chains, mixed threat) & *Leg-Lock Hunter* (throw-to-submission speed).
- **Karate:** *Point Blitz* (Long-to-Mid bursts, free exit) & *Intercept* (interrupting entries, Timing counters).
- **Sanda:** *Kick-Catch* (turn enemy kicks into instant takedowns) & *Ring-Craft* (feints, edge pushes, Momentum theft).

### 3.3 Full Art Trees Drawn — BOXING

```text
================================================================================
                        BOXING MASTERY (MAX 14 POINTS)
================================================================================

  TREE A: PRESSURE (Walk Down & Break)        TREE B: COUNTER-PUNCHER (Read & Trap)
--------------------------------------------------------------------------------

ROW 1 (0 pts in tree)                         ROW 1 (0 pts in tree)
  [ACT] A1: Body-Head Flurry (CD 3)             [ACT] B1: Check Counter (CD 3)
        Mid/Close, 2 pts, 2 Breath.                   Mid/Close, 1 pt, 1 Breath.
        Hit Body (5), then Head (6).                  Armed counter: if his next
                                                      strike misses or is answered,
  [PAS] A2: Heavy Leather                             hit Head (7) + 1 Momentum.
        All Boxing Hooks deal +2
        extra Guard damage.                     [PAS] B2: Loose Footwork
                                                      Your Step Back cards cost -1
                                                      Breath (min 0) when at Close.

ROW 2 (2 pts in tree)                         ROW 2 (2 pts in tree)
  [UPG] A3: Dig the Ribs (needs A1)             [UPG] B3: Sharp Trigger (needs B1)
        Body-Head Flurry applies Winded               Check Counter gains +10% hit
        for 1 turn if both hits land.                 and costs 0 Breath if you
                                                      spent a Read this turn.
  [UPG] A4: Deck Card — Shovel Hook
        Adds "Shovel Hook" (Close, 1 pt,        [UPG] B4: Deck Card — Pull Cross
        2 Breath, 8 Body, breaks Guard)               Adds "Pull Cross" (Answer:
        to your Boxing deck.                          Mid Head strike -> stop +
                                                      hit Head 9).
  [PAS] A5: Cut Off the Ring
        When he steps back from Close,          [PAS] B5: Jab Clock
        your next Step In costs 0 Breath.             Your landed Jabs add +1 turn
                                                      to his nearest ready/cooling
                                                      Ability (once/turn, cap CD+1).

ROW 3 (4 pts in tree)                         ROW 3 (4 pts in tree)
  [ACT] A6: Corner Trap (CD 4)                  [ACT] B6: Shoulder Roll (CD 3)
        Close, 1 pt, 2 Breath.                        Standing, 1 pt, 1 Breath.
        Pushes opponent to the Cage;                  Next incoming Head or Body
        next Boxing attack on this strip              strike deals 50% less damage
        gains +10% hit.                               and refunds +2 Breath.

  [UPG] A7: Compact Hooks                       [UPG] B7: Crisp Jabs
        Family upgrade: all your Boxing               Family upgrade: your Stiff Jab
        Hook cards cost -1 Breath (min 1).            and Long Jab gain +6% hit and
                                                      1 less off-range hit penalty.
  [PAS] A8: Relentless Pace
        Playing 2+ Boxing attacks on            [PAS] B8: Calm Eyes
        one strip grants +1 Guard.                    Once per round, spending a
                                                      Read restores +1 Breath.

ROW 4 (6 pts in tree)                         ROW 4 (6 pts in tree)
  [ACT] A9: Dempsey Surge (CD 5)                [ACT] B9: Bait & Snipe (CD 4)
        Close, 2 pts, 3 Breath, 1 Mom.                Long/Mid, 1 pt, 1 Breath.
        3 rapid hooks (5/5/6 dmg); each               Feint: looks like an ATTACK ?
        hit drains 2 Guard.                           to him; if he plays an Answer
                                                      into it, draw 1 card + gain
  [UPG] A10: Pin to the Fence (needs A6)              +1 Read + 1 Momentum.
        Corner Trap also drains 2 of
        his Guard and 1 Breath.                 [UPG] B10: Roll & Rip (needs B6)
                                                      Shoulder Roll immediately
                                                      fires a free 5-dmg Body Hook
                                                      if it reduced a Head strike.

ROW 5 — ULTIMATE (8 pts in tree)              ROW 5 — ULTIMATE (8 pts in tree)
  [ULT] A11: SUFFOCATING VOLUME                 [ULT] B11: SWEET SCIENCE
        Every 3rd landed Boxing strike                Whenever you stop his attack
        in a round refunds 2 Breath                   with a Read-confirmed Answer,
        and adds +1 to your Boxing                    your next Boxing attack on
        Combo meter (max once/round).                 your turn costs 0 Strip Points
                                                      (still pays Breath; max once/rd).
================================================================================
```

---

## 4. Active Abilities (Cooldown Signature Cards)

In *New World*, players can only slot **3 active abilities** on a weapon at once, each governed by a cooldown, forcing them to pick between the 6 abilities spread across both trees `[memory]`.

### 4.1 How Active Abilities Work in Our Turn-Based Card Duel

- **The 3-Slot Ability Tray:** Before every bout, you equip up to **3 Active Abilities** unlocked from your two arts (at most **2 from Primary Art** and **1 from Secondary Art**; once Secondary Art reaches Mastery 5, any split up to 3 total is legal).
- **Always Available, Never Shuffled:** Equipped Abilities sit in 3 dedicated slots beside your 3-place strip. They do **not** enter your draw pile and do **not** consume your 7-card hand limit.
- **Playing & Cooldowns:** Clicking an Ability places it onto the 3-place strip just like a hand card, paying its Strip Points, Breath, and Momentum. Once resolved (hit, miss, or answered), it flips onto **Cooldown (`CD: N turns`)**. Cooldowns tick down by **1** at the start of each of your turns and tick **1 extra** at each round break.
- **Open Information (Read Fuel):** Both fighters see each other's 3 equipped Abilities and live Cooldown rings at all times. An Ability coming off cooldown creates a clean, readable threat—fixing dead-turn frustration (`DEADTURN2_RESULT.md`) while giving the defender something concrete to spend a Read on!

### 4.2 Four Worked Active Ability Examples

1. **Dempsey Surge** *(Boxing — Pressure Row 4)*
   - **Cost:** `2 Strip pts`, `3 Breath`, `1 Momentum` | **Range:** Close | **Cooldown:** `5 turns`
   - **Effect:** Three rapid hooks (`5 / 5 / 6` base damage, scaled by Boxing `API`), each draining `2 Guard`.
   - **Counter-Play:** Huge Guard shredder, but locked to Close range and telegraphed when `READY`—a defender who spends a Read and plays *Clinch* or *Slip* shuts down all three hits and steals momentum.
2. **Blast Double** *(Wrestling — Chain Shot Row 3)*
   - **Cost:** `2 Strip pts`, `3 Breath` | **Range:** Mid or Close | **Cooldown:** `4 turns`
   - **Effect:** Explosive takedown (`Base Hit 70%`, `Base Control 2 [Scales: Control]`, `6 Body dmg`). If it lands at the Cage, go straight to Half Guard instead of Full Guard.
   - **Upgrades:** *Chain Drive* (if Sprawled, refund `1 Breath` instead of losing momentum); *Mat Slam* (`+3 Body dmg`).
   - **Counter-Play:** *Sprawl* on a Read stops the takedown cold and puts the wrestler at a `-2 Breath` deficit.
3. **Thai Collar Knee** *(Kickboxing / Muay Thai — Thai Clinch Row 2)*
   - **Cost:** `1 Strip pt`, `2 Breath` | **Range:** Close / Clinch | **Cooldown:** `3 turns`
   - **Effect:** Deals `9 Body dmg` (scaled by KB/MT `API`), ignores `50%` of Guard, and inflicts `Winded` if his Body is below 50%.
   - **Upgrades:** *Plum Control* (`+1 Control` in clinch); *Switch Knee* (also usable at Mid range for `+1 Breath`).
   - **Counter-Play:** Keeping Long range or answering with a Read *Underhook Break* / *Frame* neutralizes it cleanly.
4. **Snap Kimura Trap** *(BJJ — Bottom Guard Row 3)*
   - **Cost:** `1 Strip pt`, `2 Breath`, `1 Momentum` | **Range:** Bottom Guard or Half Guard | **Cooldown:** `4 turns`
   - **Effect:** Adds `+1 Submission Progress` AND reverses position to Top Side Control if he does not answer it.
   - **Upgrades:** *Grip Break* (costs `0 Momentum` if he just failed a Guard Pass); *Arm Hunt* (if answered, still drains `2 Breath` from him).
   - **Counter-Play:** Teaches top-position fighters not to blindly spam ground-and-pound when the BJJ player's `CD` hits `0`—spend a Read and hold *Posture Up*.

---

## 5. Example Builds, Balance Plan & Respec

### 5.1 Three Concrete Mixed-Art Builds *(Gauntlet Endgame: 60 Allocated + 25 Base = 85 Total)*

#### Build 1: "The Cage Grinder" *(Wrestling Primary + Boxing Secondary)*
- **Attributes:** `Force 35` | `Timing 20` | `Technique 10` | `Ring IQ 5` | `Conditioning 15`
- **Thresholds Active:** Force 10/20/30 (*Heavy Jab, Plant the Feet, Cage Bully*), Timing 10/20 (*Quick Step, Live Reach*), Technique 10 (*Clean Entry*), Conditioning 10 (*Deep Lungs*).
- **Fight Frame:** **Heavy Frame** (`+5 Guard`, `-10% dmg taken`, `+1 Control`, `+1 Breath` on steps).
- **Mastery Split:** Wrestling 12 (`11 pts`: *Chain Shot* 8 + *Mat Ride* 3, Ult: *Chain Relentless*) / Boxing 7 (`6 pts`: *Pressure* 6).
- **3 Active Abilities:** *Blast Double* (Wres), *Cage Drag* (Wres), *Corner Trap* (Box).
- **Key Deck Picks:** Single Leg, Double Leg, Mat Return, Ground & Pound, Uppercut, Shovel Hook, Body Cross.
- **Game Plan:** Walk forward behind Heavy Guard, pin opponent to the Cage, trigger Force-30 Breath drain, cycle takedowns and dirty-boxing uppercuts.
- **Exploitable Weakness:** `Ring IQ 5` (starts with only `1 Read`, weak counter-defense) + Heavy Frame step tax. A nimble high-Timing striker who keeps Long range or a high-Technique BJJ Bottom-Guard player who welcomes takedowns into *Snap Kimura Trap* punishes his linear entries.

#### Build 2: "The Dutch Glass Cannon" *(Kickboxing Primary + Boxing Secondary)*
- **Attributes:** `Force 25` | `Timing 35` | `Technique 5` | `Ring IQ 10` | `Conditioning 10`
- **Thresholds Active:** Force 10/20 (*Heavy Jab, Plant the Feet*), Timing 10/20/30 (*Quick Step, Live Reach, Sharp Counter*), Ring IQ 10 (*Quick Study*), Conditioning 10 (*Deep Lungs*).
- **Fight Frame:** **Light Frame** (`+10% strike/counter dmg`, cheap step, `-3 Guard`, `+1` unblocked Body/Leg damage taken).
- **Mastery Split:** Kickboxing 12 (`11 pts`: *Long Chop* 9 + *Thai Clinch* 2) / Boxing 7 (`6 pts`: *Counter-Puncher* 6).
- **3 Active Abilities:** *Calf Chop* (KB), *Switch High Kick* (KB), *Check Counter* (Box).
- **Key Deck Picks:** Low Kick, Teep, Roundhouse, Stiff Jab, Pull Cross, Check Kick, Sprawl.
- **Game Plan:** Control Long/Mid with Timing-20 off-range reach, shred legs toward TKO, and bait approaches into lethal Light-Frame Timing-30 counter punches.
- **Exploitable Weakness:** Fragile (`Conditioning 10` + Light Frame `-3 Guard`) and `Technique 5` (terrible ground escapes). If one takedown or Sambo throw lands past his Sprawl, his low Guard and weak ground game crumble fast.

#### Build 3: "The Ghost Trap" *(BJJ Primary + Sanda Secondary)*
- **Attributes:** `Force 5` | `Timing 15` | `Technique 30` | `Ring IQ 25` | `Conditioning 10`
- **Thresholds Active:** Timing 10 (*Quick Step*), Technique 10/20/30 (*Clean Entry, Chain Transition, Tight Lock*), Ring IQ 10/20 (*Quick Study, Calm Under Fire*), Conditioning 10 (*Deep Lungs*).
- **Fight Frame:** **Balanced Frame** (`+5% dmg`, `0 Breath` on Read-confirmed Answers).
- **Mastery Split:** BJJ 12 (`11 pts`: *Bottom Guard* 8 + *Pass & Strangle* 3) / Sanda 7 (`6 pts`: *Kick-Catch* 6).
- **3 Active Abilities:** *Snap Kimura Trap* (BJJ), *Guard Pull Sweep* (BJJ), *Catch & Dump* (Sanda).
- **Key Deck Picks:** Closed Guard, Triangle, Armbar, Sweep, Side Kick, Feint, Kick Catch, Basic Cover.
- **Game Plan:** Play patient defense with 2 starting Reads and free Balanced-Frame Read Answers; catch incoming kicks with Sanda into instant mat entries, then climb the submission track with Technique-30 *Tight Lock*.
- **Exploitable Weakness:** `Force 5` means negligible raw striking and Guard damage. Against a disciplined Heavy-Frame Boxer or Mat-Ride Wrestler who refuses to throw catchable kicks, protects Posture on the ground, and wins clean damage rounds on the scorecards, *The Ghost Trap* struggles to score enough points to win a decision.

### 5.2 Balance Plan — Stopping One Build From Beating All

1. **Structural Counter-Triangle:** High Force breaks Guard -> High Timing/Ring IQ reads & punishes telegraphed Force -> High Technique bypasses standing reads via sweeps/subs -> High Force + Conditioning resists low-damage Technique traps and wins judge rounds.
2. **Hard Mathematical Brakes:** Conditioning never scales attack damage; dual-art soup is capped by the 2-art limit, 16–20 deck size, Mastery-3 Secondary Breath tax, and 3-Ability slot cap; zero crit-stacking; zero free hand-swapping.
3. **10-Gate Bot-Instrument Measurement Protocol:**
   - **Benchmark Pool:** Construct **8 fixed Build Archetypes** (4 Pure single-art builds + 4 Mixed-art hybrids including the 3 above) at three checkpoints: **Debut (10 pts)**, **Mid-Gauntlet (35 pts)**, and **Endgame (60 pts)**.
   - **Round-Robin Gate Run:** LOOKAHEAD vs. LOOKAHEAD across all 28 pairings x 300 bouts at each tier. Must pass all 10 release gates: every build archetype **45–55%** overall, worst pairing **<= 60%**, finishes **45–60%**, Read premium **>= 8 pts**, best fixed plan **<= 60%**, no-attack turns **< 10%**.
   - **Build-Optimizer Stress Test:** Run an automated search over attribute allocations + Frame + 3 Abilities against the 8-build benchmark pool. If any single generated build exceeds **58% overall** or beats all 4 pure archetypes simultaneously, the offending threshold or ability cooldown is nerfed before lock.

### 5.3 Respec Rules (Translating *New World*'s Flexible Respec `[memory]`)

*New World* allows free respec at low levels/mastery and a modest gold cost afterward so players can experiment without ruining a character `[memory]`.
- **Attributes:** Free unlimited respec up to **Bout 3 (Gauntlet)** or **Fighter Level 5 (Career)**. After that, respec at any `[GYM]` stop (or between Career bouts) for **25% of one bout's Purse** (limit: 1 attribute respec per Gauntlet Region, preventing zero-cost hard-counter rebuilding before every single fight).
- **Art Mastery Trees:** Free respec up to **Mastery Rank 5**; after Rank 5, costs **$40 Purse** at any `[GYM]` or `[COACH]` stop.
- **Equipped Active Abilities & Deck Trim:** **Always free** to swap from your unlocked pool on the pre-bout Fight Prep screen, so Camp Scouting pays off immediately.
- **Fight Frame:** Free to change at any `[REST]` or `[GYM]` stop (representing camp weight-cut and stance prep); locked once a bout begins.

---

## 6. The Gauntlet Map

Today's Gauntlet is a flat 8-bout ladder. We replace it with a **4-Region Branching Gauntlet Map (12 stops total)** where each Region has its own country-and-flag fighter schools (`ARTS_SCOPE_S601.md`) and **one data-driven Rules Twist** inside the Ruleset object.

### 6.1 The 4 Regions & Their Rules Twists

1. **Act 1 — Local Fight Club (Stops 1–3)**
   - *Fighters:* Regional rookies & single-art club specialists (Philadelphia Boxing, local wrestling rooms).
   - *Rules Twist ("Tight Ring"):* Bouts start at **Mid** range; stepping out to Long costs `+1 Breath`. Teaches range control and Guard management immediately.
2. **Act 2 — Regional Show (Stops 4–6) — Player Picks 1 of 2 Circuits!**
   - **Circuit 2A — Bangkok / Dutch Kickboxing Card**
     - *Fighters:* Thai fight camps, Japanese dojos, Kickboxers & Karate blitzers.
     - *Rules Twist ("Kick Quota", from WAKO rules in `ARTS_SCOPE_S601.md`):* Landing 2+ kicks in a round grants `+1` Judge Weight; Clinch breaks automatically after 1 exchange.
   - **Circuit 2B — Caucasus / Rio Grappling Invitational**
     - *Fighters:* Caucasus wrestling schools, Brazilian BJJ academies, Judo & Sambo specialists.
     - *Rules Twist ("Cage Pressure"):* Cage Control bonus grants `+1` extra Control; referee waits 3 idle ground exchanges before standing fighters up.
3. **Act 3 — National Tournament (Stops 7–9)**
   - *Fighters:* Cross-trained 2-art national contenders with 2 equipped Active Abilities.
   - *Rules Twist ("TV Spotlight"):* Full TEST 1.6kd knockdown penalties apply AND knockdowns score `+1` extra Judge Point; both fighters gain `+1 Read` at the start of Round 3.
4. **Act 4 — Overseas World Main Event (Stops 10–12)**
   - *Fighters:* Complete 2-art world contenders and the **World Champion** (3 equipped Active Abilities + Ultimate + 1 Scoutable Habit).
   - *Rules Twist ("Championship Rounds"):* Full Unified MMA rules (all arts legal); Guard recovers `-1` less between rounds, testing Conditioning, Breath economy, and Read discipline.

### 6.2 Map Stop Types & Economy

Between fights, the Gauntlet tracks **Camp Wear** (if you drop below 40% HP or suffer a knockdown, you carry minor wear into the next bout—capped so you **never** start below `75%` max HP, preventing hopeless death spirals).

| Stop | Symbol | What Happens | What the Player Gains |
|---|---|---|---|
| **Regular Bout** | `[BOUT]` | Standard Region opponent (country flag + Primary Art visible on map). | `+4 Attr pts`, `+2 Mastery pts`, pick `1 of 3` cards, `+$100` Purse. |
| **Tough Fighter** | `[ELITE]` | Higher-stat 2-art contender (both Arts visible on map). Riskier Camp Wear. | `+6 Attr pts`, `+3 Mastery pts`, `1 Family Stamp` or upgraded card, `+$180` Purse. |
| **Gym / Camp** | `[GYM]` | Non-fight prep stop. Pick 1 of 3 services. | `+3 Attr pts` **OR** `+2 Mastery pts` **OR** free Card Removal + free Respec/Frame change. |
| **Coach / Shop** | `[COACH]` | Spend Fight Purse (`$`). | Buy specific Art cards (`$60–$90`), Remove a card (`$75`, rises `+$50` each time), hire a **Corner Card** (`$60`), buy **Boss Tape Scouting** (`$50`, reveals Boss habit + 3 Abilities), or unlock Secondary Art. |
| **Sparring Event** | `[SPAR]` | 2-option tactical risk-reward camp moment (2 lines of text max). | E.g., hard spar for `+2` specific Attr & `+1 Mastery` at cost of `10%` Camp Wear, OR light drill for `+1 Read` next bout. |
| **Rest / Recovery** | `[REST]` | Recovery camp stop. Pick 1 of 2. | Clear all Camp Wear (100% HP) + `+1 Turn-1 Breath` next bout **OR** clear half Wear + `+1 Mastery pt` + free Frame swap. |
| **Region Belt / Champ** | `[BELT]` / `[CHAMP]` | Act finale against the Region Belt Holder or World Champion. | Real **Belt badge**, `+6 Attr pts`, `+3 Mastery pts`, full Recovery, unlocks next Act. |

*(Mastery XP split rule: Winning a bout always awards fixed Mastery points—`+2` normal / `+3` Elite or Belt—assigned to your Primary Art, or split `1/1` [`2/1`] if you played at least 3 Secondary Art cards during the bout. Never per-card played, so stalling cannot farm Mastery.)*

### 6.3 Sketch of One Branching Gauntlet Map

```text
ACT 1: LOCAL FIGHT CLUB (Twist: Tight Ring — start Mid, Long step +1 Breath)
                         [START: Pick Primary Art + 10 Attr Pts]
                                     |
                                 1 [BOUT] (Local Brawler)
                                  /    \
                      2a [GYM]            2b [ELITE] (Philly Boxer)
                          \                /
                             3 [BELT: CLUB TITLE]
                                  /    \
         +-----------------------+      +-----------------------+
         |                                                      |
ACT 2A: BANGKOK/DUTCH CARD                     ACT 2B: CAUCASUS/RIO CIRCUIT
(Twist: Kick Quota, 1-turn Clinch)             (Twist: Cage Pressure, long Ground)
         |                                                      |
    4a [BOUT] (Thai Camp)                                  4b [BOUT] (Rio BJJ)
      /      \                                               /      \
  5a [COACH]  5b [SPAR]                                  5c [ELITE]  5d [REST]
      \      /                                               \      /
   6a [BELT: REGIONAL STRIKING]                       6b [BELT: REGIONAL GRAPPLING]
         |                                                      |
         +-----------------------+      +-----------------------+
                                  \    /
ACT 3: NATIONAL TOURNAMENT (Twist: TV Spotlight — full KD cost, +1 Rd3 Read)
                             7 [BOUT] (Hybrid Contender)
                                /        |        \
                         8a [REST]   8b [COACH]   8c [ELITE]
                                \        |        /
                             9 [BELT: NATIONAL TITLE]
                                         |
ACT 4: OVERSEAS WORLD CARD (Twist: Championship Rounds — Guard rec -1/round)
                              10 [GYM / COACH HUB]
                                         |
                            11 [ELITE: #1 CONTENDER]
                                         |
                           12 [CHAMP: WORLD CHAMPION]
```

---

## 7. What the Player Sees (3 New Screens)

1. **The Build Screen:** Left column shows the 5 Attribute bars (`5–50`) with `+ / -` buttons and five lit milestone pips (`10 / 20 / 30 / 40 / 50`) that expand a one-line tooltip on hover. Center shows the fighter's live derived strip: **Head / Body / Legs HP**, **Max Breath**, **Guard**, **Primary & Secondary `API`**, and the 3-tier **Fight Frame** selector. Right column displays the **2 Equipped Arts**, the **3 Active Ability Slots** (click any slot to swap unlocked abilities), and the **Respec** button with its Purse cost.
2. **The Art Skill Tree Screen:** Top tabs toggle between your Primary Art and Secondary Art, showing **Mastery Rank (1–15)** and unspent Mastery Points. The main canvas displays **Tree A** and **Tree B** side by side across 5 clean rows, with color-coded icons (`Gold = Active Ability`, `Blue = Deck Card / Family Upgrade`, `Slate = Passive`, `Crown = Ultimate`) and a vertical row-gate line (`2 / 4 / 6 / 8 pts`). Hovering any node shows exact card stats and scaled numbers—never vague prose.
3. **The Gauntlet Map Screen:** Top banner displays the current **Region Name**, its **Rules Twist badge** (one icon + one line), and your **Fighter Status bar** (HP/Camp Wear, Purse `$`, Belts won, Unspent Points badge). The center shows the branching node graph with connected paths, clear icons (`[BOUT]`, `[ELITE]`, `[GYM]`, `[COACH]`, `[SPAR]`, `[REST]`, `[BELT]`), and opponent **Country Flag + Art tags** on hover so route selection is an informed tactical choice before clicking travel.

---

## 8. Feedback Loops & Caps (Required)

| # | Feedback Loop | What Breaks If Uncapped | Hard Cap in This Design |
|---|---|---|---|
| **1** | **Win -> Attribute Points -> Stronger Fighter -> More Wins** | Player out-scales the Gauntlet by Act 2 and stomps every fight. | Opponents scale strictly by Map Depth (matching expected point budget `±2`); hard stat cap `50`; career cap `85` allocated; diminishing returns above `30` (`0.6x`) and `40` (`0.35x`); 1 attribute respec per Region. |
| **2** | **Play Art -> Art Mastery -> Stronger Nodes/Abilities -> Faster Mastery** | Players stall winning bouts to farm infinite XP, or unlock both Ultimates and break the art. | Fixed Mastery points per bout win (`+2` normal / `+3` Elite or Belt, never per card played); max `14` points per art; `8`-point Ultimate gate makes taking both Ultimates impossible (`8+8 > 14`); `3`-Ability slot cap. |
| **3** | **Win -> Fight Purse (`$`) -> Coach Shop (Card Removal + Scouting) -> Tighter Deck -> More Wins** | Player trims deck to 5–6 cards and loops one unstoppable combo every turn. | Hard **16-card minimum deck floor**; escalating removal price (`$75 -> $125 -> $175`); taking `[COACH]` skips `[GYM]` or `[REST]` on the map. |
| **4** | **Hunt `[ELITE]` -> Extra Points & Family Stamp -> Snowball Later Acts** | Always clicking `[ELITE]` becomes the lone optimal route. | **Camp Wear** carryover (up to `-25%` starting HP after rough bouts) forces Elite-hunters to spend a stop at `[REST]`, surrendering a `[GYM]` or `[COACH]` node; max `1` Family Stamp per fighter per gate (same-kind replaces). |
| **5** | **Timing / Jab Clock (`B5` / `Timing-50`) -> Delay Enemy Abilities -> Fewer Threats -> Safer Jabbing** | Jab-spam permanently locks the opponent out of all 3 Active Abilities. | Cooldown delay triggers **max once per round/turn**, requires a **landed** light strike, and can **never** push any Ability above `base CD + 1` (matching `ARTS_SCOPE_S601.md`'s Smother cap). |
| **6** | **Conditioning + Heavy Frame -> High HP & Guard -> Outlast Strikers -> Free Decisions** | Unkillable tank blocks forever and farms decision wins. | `Conditioning` gives `0%` offensive scaling; Heavy Frame gives `0%` damage bonus and `+1 Breath` step cost; judges score clean damage and strikes landed over passive Guard soaking (ABC rules). |
| **7** | **Dual-Art Mixing -> Answer Every Threat -> "Goodstuff Soup" Build** | One hybrid deck steals the best answers and finishers from every art. | Strict **2-Art limit**; `16–20` deck cap (max `6` Secondary Art cards); `+1 Breath` Secondary tax until Mastery Rank 3; `3`-Ability cap across both arts. |

---

## 9. Risks & What to Cut First

### Top Risks
1. **Cognitive Overload ("Spreadsheet Fighter"):** Five attributes x 5 thresholds + Fight Frame + two 11-node trees + 3 Active Abilities + deckbuilding + Map Twists is a steep jump from today's pick-1-of-3 Gauntlet. *Mitigation:* Ship 1-click starter templates ("Classic Pressure Boxer" etc.) on Debut and unlock Secondary Art only at Act 2.
2. **Finish-Rate Drift (45–60% Gate):** Even a small mismatch between `API` damage scaling (`+1%/API`) and opponent `Conditioning` HP curves across Acts 1–4 could push finishes above 60% (rocket-tag) or below 45% (slog decisions). *Mitigation:* Lock opponent attribute budgets to map depth and run the 10-gate bot instrument at Debut, Mid, and Endgame tiers.
3. **Active Abilities Overshadowing the Draw Deck:** If the 3 always-visible Abilities are too cheap or recycle every 2 turns, the 7-card hand becomes filler. *Mitigation:* Keep cooldowns at `3–5 turns`, enforce real Breath/Strip/Momentum costs, and display live cooldown rings so opponents Read-counter them cleanly.
4. **LOOKAHEAD Bot Branching Cost:** Three extra always-available Abilities add legal strip permutations. *Mitigation:* Abilities pass through the exact same `checkPlan` legality rules and spend `3–5` turns on cooldown, adding at most `0–2` live options on a typical turn.

### What I Would Cut First (In Order, If Scope or Complexity Must Shrink)
1. **Cut #1 — The 3-Slider Fight Frame Math:** Replace the 3 Camp Prep sliders with a single 3-button **Stance Weight** toggle (`Light / Balanced / Heavy`)—or cut Fight Frame entirely if `Conditioning` vs. `Force/Timing` already produces clear tank-vs-agile builds on the bot instrument.
2. **Cut #2 — Threshold Tiers 40 & 50 Inside the Gauntlet:** Cap Gauntlet attributes at `35` with only **3 thresholds per attribute (`10 / 20 / 30`)**, reserving tiers `40` and `50` exclusively for the longer Career mode. Removes 10 rules from a new player's screen immediately.
3. **Cut #3 — Full Secondary Art Skill Tree in v1:** Keep the Secondary Art as a 3-to-6 card splash + 1 unlocked Active Ability (matching `ARTS_SCOPE_S601.md`'s 3-card secondary cap) while keeping the full 22-node dual tree strictly on your Primary Art until all 8 arts are built.
4. **Cut #4 — `[SPAR]` Events & Camp Wear:** Strip the Gauntlet Map down to 5 pure stops (`[BOUT]`, `[ELITE]`, `[GYM]`, `[COACH]`, `[BELT]`) so every map click is a direct build or fight decision with zero HP-carryover frustration.

---

## 10. Depth Self-Score

**DEPTH Score: 8.0 / 10**  
*(Fun is intentionally not scored; fun is rated only after play.)*

**Why 8.0:** The design creates genuine, intersecting build decisions across five layers—Attribute thresholds (with a real tank-vs-damage trade-off), Dual-Art scaling (pure 100% vs. 90%/65% hybrid math), mutually exclusive Art Ultimates, 3-slot telegraphed Cooldown Abilities that feed directly into the game's Read/Answer core, and a branching Gauntlet Map where Region Rules Twists reward route planning and Camp Scouting. Every mechanic is bounded by concrete caps and testable on the existing 10-gate bot instrument.

**What Would Take It to 10 / 10:**
1. **Bot-Instrument Proof Across All 8 Archetypes + Optimizer Stress Test:** Empirical 10-gate runs at Debut, Mid, and Endgame proving no single threshold combo or ability triad breaks the 45–55% build band or the 45–60% finish band.
2. **Cross-Art "Bridge" Synergies:** Adding one unlockable pair-specific Bridge Passive for major art combinations (e.g., *Wrestling + Boxing: Dirty Collar Uppercut*; *BJJ + Muay Thai: Clinch-Pull to Guard*) so mixing two arts creates emergent combo lines, not just shared attribute math.
3. **Adaptive Boss AI Tied to Open Cooldowns:** Upgrading Act 3–4 Boss bots to actively track the player's `READY` Abilities and shift their Read priority and range plan between rounds—turning the Ability Tray into a two-way mind game.
4. **Full Career & Belt-Ladder Wiring:** Connecting these exact Art Mastery ranks and Attribute caps to Coach Grades, Country-and-Flag Origin Schools, and Real Belt gates (`ARTS_SCOPE_S601.md`) so the Gauntlet serves as the fast arcade testbed for the full 2-hour career.

NWBUILD1 ANTIGRAVITY DONE
