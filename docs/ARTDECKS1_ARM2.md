# ARTDECKS1 (Arm 2) - Shared Pool, Small Art Sets, and Art Traits

Design for **Arm 2** of `ARTDECKS1` (the owner's S616 question: *"what if the different kind of fighter is defined by perks and traits"*), built for side-by-side measurement against Arm 1 (`docs/ARTDECKS1_DESIGN.md` and `proto/mmaduel/engine/artdecks1/content_arts.json`) on the same four fighters, same IDs, same stats, same 18 new cards, same TEST 2.1 rules, and same seeds.

Data file: `proto/mmaduel/engine/artdecks1/content_arts_arm2.json`. Neither `docs/ARTDECKS1_DESIGN.md` nor `proto/mmaduel/engine/artdecks1/content_arts.json` is edited. Character-sheet perks (`docs/NWMAP1_OWNER_MAPPING.md`, measured in `NWMAP1`) stay out of Arm 2; Arm 2 tests **art identity** only (perks come with levels).

---

## 0. Arm 1 vs. Arm 2 at a Glance

All four fighters keep the exact IDs, names, countries/flags, and 8-stat lines defined in `content_arts.json`:
- `fighter_muay_thai` — **Muay Thai Clincher** (`MUAY_THAI`, Thailand `TH`, stats `4/3/3/4/2/4/3/3`, sum 26)
- `fighter_judo` — **Judo Thrower** (`JUDO`, Japan `JP`, stats `4/3/2/5/4/3/3/3`, sum 27)
- `fighter_karate` — **Karate Point Striker** (`KARATE`, Okinawa, Japan `JP`, stats `3/5/3/2/2/4/3/4`, sum 26)
- `fighter_sambo` — **Combat Sambo Fighter** (`SAMBO`, Russia `RU`, stats `4/3/3/4/4/3/3/3`, sum 27)

| Measure | Arm 1 (Full Decks + Signature) | Arm 2 (Shared Pool + Small Own Set + Traits) |
|---|---|---|
| Identity mechanism | Bespoke 22–24 card deck + 1 signature meter (`PLUM`, `KUZUSHI`, `KIME`, `THREAT`) | 1 shared pool (20 drawable commons + 12 always-on basics) + 7–8 exclusive cards/art + 3 passive art traits/art (replacing the Arm 1 meter) |
| New cards to balance | 18 (`content_arts.json`: 6 MT, 4 Judo, 4 Karate, 4 Sambo) | Same 18 (zero extra cards introduced) |
| Unique card IDs across the 4 decks | 51 unique IDs (18 new + 33 existing drawn across the 75-card catalog) | 50 unique IDs in decks (19 picked from the 20-card `shared_pool` + all 31 disjoint `own_sets` IDs: 18 new + 13 existing) |
| Art rules to balance | 4 signature meters | 12 passive traits (3/art; 1 core stacking cap-3 rule + 2 small once-per-turn or cap-3 identity rules) |
| Ruleset / base layer | TEST 2.1 alone (Claude S616 rebuild; no OFF `clinch1` layer needed) | TEST 2.1 alone (every trait hooks base TEST 2.1 states only) |

---

## 1. The Shared Pool (from `content_v19.json`)

Every fighter shares two layers from `proto/mmaduel/engine/content_v19.json`: the always-available engine basics (never drawn into a deck) and the 20 drawable cards shared by two or more of the four existing decks.

### 1A. Always-Available Basics (`basic: true` in `content_v19.json` — never drawn)

These 12 universal basics sit on the action bar for every fighter in both Arm 1 and Arm 2 and are never placed inside `decks.v15`:
- **Movement (4):** `step_in_basic`, `close_distance`, `step_back`, `pivot_out`
- **Ground transitions (3):** `technical_standup_basic`, `hip_escape_basic`, `follow_down_basic`
- **Ground strikes (2):** `ground_strike_basic`, `basic_upkick`
- **Universal reactions (2):** `basic_cover`, `guard`
- **Read setup (1):** `study_him`

*(The three `"basic": true, "kit": true` cards in `content_v19.json` — `basic_jab`, `long_jab_w`, `short_knee` — remain fighter kit basics outside `decks.v15`, with `basic_jab` as the default standing fallback.)*

### 1B. Drawable Shared Pool (`shared_pool` in `content_arts_arm2.json`, 20 cards)

Every card in `content_v19.json` shared by at least two of the four existing fighters (`fighter_pressure_boxer`, `fighter_kickboxer`, `fighter_chain_wrestler`, `fighter_bjj_technician`):

| Card ID | Name | Kind | Rarity | Existing Decks Sharing It (`content_v19.json`) |
|---|---|---|---|---|
| `step_in` | Step In | `MOVE` | `COMMON` | 4/4 (Boxer, Kickboxer, Wrestler, BJJ) |
| `recover_breath` | Recover Breath | `RECOVERY` | `COMMON` | 4/4 (Boxer, Kickboxer, Wrestler, BJJ) |
| `high_guard` | High Guard | `REACTION` | `COMMON` | 4/4 (Boxer, Kickboxer, Wrestler, BJJ) |
| `slip` | Slip | `REACTION` | `COMMON` | 4/4 (Boxer, Kickboxer, Wrestler, BJJ) |
| `cross` | Cross | `STRIKE` | `COMMON` | 3/4 (Boxer, Kickboxer, Wrestler) |
| `reset_distance` | Reset Distance | `MOVE` | `COMMON` | 3/4 (Boxer, Kickboxer, BJJ) |
| `parry` | Parry | `REACTION` | `COMMON` | 3/4 (Boxer, Wrestler, BJJ) |
| `body_shell` | Body Shell | `REACTION` | `COMMON` | 3/4 (Boxer, Wrestler, BJJ) |
| `ground_cover` | Ground Cover | `REACTION` | `COMMON` | 3/4 (Boxer, Kickboxer, BJJ) |
| `jab` | Jab | `STRIKE` | `COMMON` | 2/4 (Boxer, Kickboxer) |
| `teep` | Teep | `STRIKE` | `COMMON` | 2/4 (Boxer, Kickboxer) |
| `shoulder_feint` | Shoulder Feint | `FEINT` | `COMMON` | 2/4 (Boxer, Kickboxer) |
| `focus` | Focus | `SETUP` | `COMMON` | 2/4 (Boxer, Kickboxer) |
| `cage_cut` | Cage Cut | `CAGE` | `COMMON` | 2/4 (Boxer, Wrestler) |
| `sprawl` | Sprawl | `REACTION` | `COMMON` | 2/4 (Kickboxer, Wrestler) |
| `step_out` | Step-Out | `REACTION` | `COMMON` | 2/4 (Kickboxer, Wrestler) |
| `clinch_entry` | Clinch Entry | `CLINCH` | `COMMON` | 2/4 (Wrestler, BJJ) |
| `single_leg` | Single Leg | `TAKEDOWN` | `COMMON` | 2/4 (Wrestler, BJJ) |
| `guard_pass` | Guard Pass | `GROUND` | `COMMON` | 2/4 (Wrestler, BJJ) |
| `pressure_burst` | Pressure Burst | `MOMENTUM` | `UNCOMMON` | 2/4 (Boxer, Kickboxer) |

---

## 2. Each Art's Own Set (6–8 Exclusive Card IDs)

Every art gets **7 or 8 unique card IDs** that appear in **no** other art's own set and **not** in `shared_pool`: all of its new cards from `content_arts.json` (Claude's S616 set) plus its most characteristic existing cards from `content_v19.json`.

| Fighter | Own Set Size | New Cards (`content_arts.json`) | Exclusive Existing Cards (`content_v19.json`) | Why Nobody Else Gets Them |
|---|---|---|---|---|
| **Muay Thai Clincher** (`fighter_muay_thai`) | **8** | `thai_body_kick`, `thai_body_knee`, `clinch_knee_drive`, `thai_knee_head`, `thai_short_elbow`, `clinch_dump` (6) | `check_kick`, `low_kick` (2) | Eight-limbs clinch knees, short elbows, Thai dump, heavy shin kicks, and upright shin check (`check_kick` is deliberately absent on Judo, Karate, Sambo). |
| **Judo Thrower** (`fighter_judo`) | **8** | `foot_sweep`, `hip_throw`, `shoulder_throw`, `scarf_hold_armbar` (4) | `half_guard_pass`, `side_control_advance`, `armbar`, `underhook_frame` (4) | Kodokan grip frame, foot sweep and hip/shoulder throws straight to side control, top pin ladder (`half_guard_pass` -> `side_control_advance`), and armbar finishes. |
| **Karate Point Striker** (`fighter_karate`) | **7** | `reverse_punch`, `side_kick`, `front_snap_kick`, `spinning_heel_kick` (4) | `frame_and_circle`, `intercept_teep`, `roundhouse` (3) | Long/mid bladed-stance linear strikes, *mawashi-geri* (`roundhouse`), and both Speed-scaling intercept/evade reactions (`frame_and_circle`, `intercept_teep`). |
| **Combat Sambo Fighter** (`fighter_sambo`) | **8** | `casting_punch`, `inside_trip`, `knee_bar`, `ankle_lock` (4) | `bodylock_throw`, `hook`, `ground_pound`, `chain_drive` (4) | Combat Sambo's clubbing close hands (`casting_punch`, `hook`), bodylock/inside trips into half guard, ground-and-pound, momentum chain-wrestling (`chain_drive`), and straight leg locks. |

*Disjointness check:* `shared_pool` (20) + Muay Thai (8) + Judo (8) + Karate (7) + Sambo (8) = **51 distinct card IDs**, zero overlaps.

---

## 3. Art Traits (3 Passive Rules Per Art)

In Arm 2, each fighter's **3 passive traits** replace Arm 1's single signature meter. To keep the new four inside the 42–58% pilot band against the existing four (each of whom has 1 signature meter) and keep finishes inside 45–62%:
- Each art has **one core stacking trait (cap 3)** plus **two narrow once-per-turn or cap-3 identity traits**.
- Every trait has a **visible trigger**, **one plain effect**, and **zero flat crit bonuses** (respecting `LOCK1A` and `ARTS_SCOPE_S601.md`).
- Every trait runs on **TEST 2.1 base mechanics alone** (no OFF `clinch1` layer needed) and emits its own log token (`TRAIT` / `TRAIT_PAY`) so a blind reader of 20 logs can identify each art at 80%+.

### 3.1 Muay Thai Clincher (`fighter_muay_thai`)

| Key | Name | Visible Trigger | One Plain Effect | Cap | Numbers | One-Line Reason |
|---|---|---|---|---:|---|---|
| `mt_plum_collar` | **Plum Collar** | Land a non-FULL strike (`dmg > 0`) while in `CLINCH` (+1 stack; leaving `CLINCH` -1; bell -1). | Each stack grants `+1` to hit on your strikes in `CLINCH`. | 3 | `maxStacks: 3, clinchHitPerStack: 1, exitDecay: 1, bellDecay: 1` | Replicates Thai neck-tie control inside the clinch without inflating raw damage or KO rate; denied by fighting at range or on the mat. |
| `mt_iron_shins` | **Iron Shins** | Score a `FULL` stop on an opponent's `KICK` with a `BLOCK` reaction (`check_kick`, `body_shell`, or `high_guard`), once per opponent turn. | Deal `1` damage to the opponent's `LEGS`. | 1 | `maxPerTurn: 1, legCounterDmg: 1` | Rewards Muay Thai's upright shin-blocking stance (`defense 4`, no `slip`/`sprawl`) with a visible log signature against kickers. |
| `mt_rib_wear` | **Rib Wear** | Land a non-FULL `BODY` kick or knee (`teep`, `thai_body_kick`, `thai_body_knee`, `clinch_knee_drive`) to add 1 stack (cleared at the bell). | At 3 stacks, the opponent immediately loses `1` breath (floor 0) and stacks reset to `0`. | 3 | `maxStacks: 3, breathDrain: 1, bellReset: 1` | Captures Thai shin-to-ribs and clinch-knee body attrition on TEST 2.1 while spending at 3 so it never snowballs into permanent gas-lock. |

### 3.2 Judo Thrower (`fighter_judo`)

| Key | Name | Visible Trigger | One Plain Effect | Cap | Numbers | One-Line Reason |
|---|---|---|---|---:|---|---|
| `judo_kuzushi` | **Kuzushi** | Land a `CLINCH` entry or have a `TAKEDOWN` stuffed (by either side) to add 1 stack (stepping out to `MID`/`LONG` -1; bell clears all). | Each stack adds `+1` control to your next `TAKEDOWN`; a landed `TAKEDOWN` spends all stacks. | 3 | `maxStacks: 3, takedownControlPerStack: 1, rangeExitDecay: 1, bellReset: 1` | Models Kodokan balance-breaking on the feet while spending on the throw so Judo does not play like a second Chain Wrestler. |
| `judo_ippon_landing` | **Heavy Throw Landing** | Land a `TAKEDOWN` whose destination is `SIDE_CONTROL_TOP` (`hip_throw` or `shoulder_throw`), once per turn. | The thrown opponent loses `1` breath (floor 0). | 1 | `maxPerTurn: 1, breathLoss: 1` | Gives high-amplitude Judo throws immediate mat-impact weight without adding head/body KO spikes. |
| `judo_osaekomi_pin` | **Osaekomi Pin** | End your turn in `SIDE_CONTROL_TOP` or `MOUNT_TOP` to add 1 stack (leaving `SIDE_CONTROL`/`MOUNT` or the bell clears all). | Each stack adds `+1` control to your next `ARM_SUB` from `SIDE_CONTROL_TOP` or `MOUNT_TOP`; the attempt spends all stacks. | 3 | `maxStacks: 3, armSubControlPerStack: 1, positionLeaveReset: 1, bellReset: 1` | Turns top pins into a visible armbar threat (`scarf_hold_armbar`, `armbar`) while giving the bottom man a clean reset by escaping to half guard. |

### 3.3 Karate Point Striker (`fighter_karate`)

| Key | Name | Visible Trigger | One Plain Effect | Cap | Numbers | One-Line Reason |
|---|---|---|---|---:|---|---|
| `karate_kime` | **Kime (Clean Point)** | Land a non-FULL standing strike at `LONG` or `MID` range (+1 stack; `FULL` stop -1; entering `CLOSE`, `CLINCH`, `GROUND`, or bell clears all). | At 3 stacks, your next landed strike at `LONG` or `MID` deals `+2` damage and spends all stacks. | 3 | `maxStacks: 3, payoffDmg: 2, fullStopDecay: 1, closeOrGroundReset: 1, bellReset: 1` | Rewards clean long/mid range discipline with a capped burst that any opponent can wipe by closing distance or clinching. |
| `karate_maai_step` | **Maai Angle** | Play `reset_distance` or land a push kick (`side_kick` or `teep`) while standing, once per turn. | Your next standing strike at `LONG` or `MID` this turn gains `+1` to hit. | 1 | `maxPerTurn: 1, nextStrikeHitBonus: 1` | Rewards Karate's blitz-and-angle rhythm (`reset_distance` -> `reverse_punch`, `side_kick` -> `front_snap_kick`) without raising base accuracy in close quarters. |
| `karate_zanshin_evade` | **Zanshin Reset** | Score a `FULL` stop with a Speed reaction (`step_out`, `frame_and_circle`, or `intercept_teep`), once per opponent turn. | Recover `1` breath (up to cap 10). | 1 | `maxPerTurn: 1, breathGain: 1` | Rewards clean evasive reads on Karate's `cardio 3` tank while staying shut off against leg-kick `CHOP` pressure and ground control. |

### 3.4 Combat Sambo Fighter (`fighter_sambo`)

| Key | Name | Visible Trigger | One Plain Effect | Cap | Numbers | One-Line Reason |
|---|---|---|---|---:|---|---|
| `sambo_throw_to_lock` | **Throw-to-Lock** | Land a `TAKEDOWN`, a `GROUND` pass, or attempt a `LEG_SUB` (+1 stack; sweep or stand-up against you -1; bell -1). | At 3 stacks, your next landed `SUB` gains `+1` extra progress (`Basic Cover` still answers it) and the attempt spends all stacks. | 3 | `maxStacks: 3, bonusSubProgress: 1, basicCoverLegal: 1, escapeDecay: 1, bellDecay: 1` | Drives Sambo's throw-to-leg-lock chain while keeping BJJ ahead on pure guard submissions (BJJ keeps `thrNoCover` and no bell decay). |
| `sambo_casting_entry` | **Punch-to-Trip** | Land a non-FULL `PUNCH` earlier on the same turn strip before playing a `TAKEDOWN`, once per turn. | That `TAKEDOWN` gains `+1` control. | 1 | `maxPerTurn: 1, takedownControlBonus: 1` | Rewards authentic Combat Sambo level-changing (1-AP punch into 2-AP `inside_trip` or `single_leg`) instead of pure shot spam. |
| `sambo_leg_entangle` | **Leg Entanglement** | Play a `LEG_SUB` on the same turn you landed a `TAKEDOWN`, or from `OPEN_GUARD_BOTTOM`, once per turn. | That `LEG_SUB` costs `1` less breath (minimum 1). | 1 | `maxPerTurn: 1, staminaDiscount: 1, minStamina: 1` | Enables Sambo's iconic 3-AP throw-to-lock chain (`inside_trip` + `ankle_lock`) and open-guard counter-kneebar on a `cardio 3` tank without boosting lock control. |

---

## 4. Resulting Arm 2 Decks (22–24 Cards Per Art)

Every deck is built strictly from `own_sets[id]` + `shared_pool` (max 2 copies of any card, zero `basic: true` cards, same deck lengths as Arm 1).

### 4.1 `fighter_muay_thai` — 23 cards (11 own-set + 12 shared-pool)
- **Own set (8 IDs, 11 cards):** `thai_body_kick` x2, `thai_body_knee` x2, `clinch_knee_drive` x1, `thai_knee_head` x1, `thai_short_elbow` x2, `clinch_dump` x1, `check_kick` x1, `low_kick` x1.
- **Shared pool (10 IDs, 12 cards):** `teep` x2, `clinch_entry` x2, `cage_cut` x1, `step_in` x1, `cross` x1, `shoulder_feint` x1, `recover_breath` x1, `high_guard` x1, `body_shell` x1, `ground_cover` x1.
- **Diff vs. Arm 1:** Drops `roundhouse` (moved to Karate's own set) and `underhook_frame` (moved to Judo's own set); adds `cross` and `shoulder_feint` from `shared_pool`. Keeps exact upright defensive gaps (no `slip`, no `sprawl`, no ground sub defense).

### 4.2 `fighter_judo` — 23 cards (10 own-set + 13 shared-pool)
- **Own set (8 IDs, 10 cards):** `foot_sweep` x2, `hip_throw` x2, `shoulder_throw` x1, `scarf_hold_armbar` x1, `half_guard_pass` x1, `side_control_advance` x1, `armbar` x1, `underhook_frame` x1.
- **Shared pool (10 IDs, 13 cards):** `clinch_entry` x2, `cage_cut` x1, `shoulder_feint` x1, `guard_pass` x2, `step_in` x2, `recover_breath` x1, `high_guard` x1, `parry` x1, `sprawl` x1, `ground_cover` x1.
- **Diff vs. Arm 1:** Drops `ground_pound` and `chain_drive` (moved to Sambo's own set) and `arm_defence`; adds a second `guard_pass`, a second `step_in`, and `ground_cover` from `shared_pool` (`ground_strike_basic` remains available from top positions). Keeps exact gaps (no `check_kick`, no `step_out`, no `body_shell`, no `chin_tuck`, plain standing hands).

### 4.3 `fighter_karate` — 22 cards (10 own-set + 12 shared-pool)
- **Own set (7 IDs, 10 cards):** `reverse_punch` x2, `side_kick` x2, `front_snap_kick` x2, `spinning_heel_kick` x1, `frame_and_circle` x1, `intercept_teep` x1, `roundhouse` x1.
- **Shared pool (11 IDs, 12 cards):** `jab` x1, `teep` x1, `reset_distance` x2, `shoulder_feint` x1, `focus` x1, `pressure_burst` x1, `recover_breath` x1, `high_guard` x1, `parry` x1, `step_out` x1, `ground_cover` x1.
- **Diff vs. Arm 1:** **0 card changes** (card-for-card identical to Arm 1 Karate, giving Part B a pure A/B readout of 1 signature meter vs. 3 art traits).

### 4.4 `fighter_sambo` — 24 cards (11 own-set + 13 shared-pool)
- **Own set (8 IDs, 11 cards):** `casting_punch` x1, `inside_trip` x2, `knee_bar` x2, `ankle_lock` x2, `bodylock_throw` x1, `hook` x1, `ground_pound` x1, `chain_drive` x1.
- **Shared pool (12 IDs, 13 cards):** `jab` x1, `cross` x1, `single_leg` x2, `clinch_entry` x1, `guard_pass` x1, `step_in` x1, `shoulder_feint` x1, `recover_breath` x1, `high_guard` x1, `parry` x1, `sprawl` x1, `ground_cover` x1.
- **Diff vs. Arm 1:** Drops `arm_defence` (not in `shared_pool`); adds a second `single_leg` from `shared_pool` to feed `sambo_casting_entry` and `sambo_throw_to_lock`. Keeps exact gaps (no `check_kick`, no `step_out`, no `slip`, no `body_shell`, no `chin_tuck`, no `hip_escape_reaction`).

---

## 5. Part B Wiring and Measurement Guardrails

1. **Loader:** When `rules.artDecksArm2` (or `rules.artDecks === 'arm2'`) is active on top of TEST 2.1 + `content_arts.json` (`fighters`, `cards`), swap `decks.v15` for `content_arts_arm2.json`'s `decks.v15`, disable the Arm 1 signature meters for the four new fighters, and enable `fighters_traits[id]`. When off, logs remain byte-identical on LIVE 1.9 and TEST 2.1.
2. **Logging for the blind-reader bar (80%+ on 20 logs):** Log every stack change as `TRAIT { p, key, v }` and every payoff as `TRAIT_PAY { p, key, what, n }`, matching `sig.mjs`'s `METER` / `METER_PAY` format.
3. **Bars (same as Arm 1 plus Arm 2 specifics):**
   - New four 42–58% vs. field; old four 45–55%; no fighter beats all seven; no pairing above 65%.
   - Finishes 45–62%; Read premium >= 8; best fixed plan <= 60%; every new card played in 5%+ of legal turns; clinch share <= 30%.
   - Blind reader tells each art apart at 80%+ across 20 logs.
   - First table of `docs/ARTDECKS1_RESULT.md` reports card count to balance side by side (Arm 1 vs. Arm 2).

ARTDECKS1 ARM2 DONE
