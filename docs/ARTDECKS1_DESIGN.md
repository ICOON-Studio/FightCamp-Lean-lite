# ARTDECKS1 (Part A) - Four New Fighters and Full Decks: Muay Thai, Judo, Karate, Sambo

Design for four new fighters on the Puncher's Chance engine (`proto/mmaduel/engine`, LIVE 1.9 / TEST 2.1 rules + the cards-only clinch set from `clinch1/content_cardsonly.json`), gated behind `rules.artDecks` (off by default). Data file: `proto/mmaduel/engine/artdecks1/content_arts.json`.

No new card `kind` and no new core combat rule are introduced. Every new card uses the full 28-field `content_v19.json` card schema (plus existing kind-specific fields `control`, `progress`, `sub`, `push`, `cage_push`, `cl`).

---

## 1. Stat Budget Comparison (All Eight Fighters)

The four existing fighters in `proto/mmaduel/engine/content_v19.json` have stat sums of 24 (Boxer), 25 (Kickboxer), 28 (Wrestler), and 29 (BJJ) — mean **26.5**. All four new fighters keep every stat in `1..5` and land at **26** (strikers, +1 above Kickboxer and -0.5 from the field mean) or **27** (grapplers, -1 below Wrestler and +0.5 from the field mean).

| Fighter | Art | Country (Flag) | Pow | Spd | Acc | Wre | Grp | Def | Car | Comp | Sum | Deck |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Pressure Boxer *(existing)* | `BOXING` | — | 4 | 4 | 4 | 2 | 1 | 3 | 3 | 3 | 24 | 23 |
| Range Kickboxer *(existing)* | `DUTCH_KICKBOXING` | — | 4 | 4 | 3 | 2 | 2 | 3 | 4 | 3 | 25 | 22 |
| Chain Wrestler *(existing)* | `FREESTYLE` | — | 3 | 3 | 3 | 5 | 3 | 4 | 4 | 3 | 28 | 24 |
| BJJ Technician *(existing)* | `BJJ` | — | 3 | 3 | 3 | 3 | 5 | 4 | 4 | 4 | 29 | 23 |
| **Muay Thai Clincher** *(new)* | `MUAY_THAI` | Thailand (`TH`) | 4 | 3 | 3 | 4 | 2 | 4 | 3 | 3 | **26** | 23 |
| **Judo Thrower** *(new)* | `JUDO` | Japan (`JP`) | 4 | 3 | 2 | 5 | 4 | 3 | 3 | 3 | **27** | 23 |
| **Karate Point Striker** *(new)* | `KARATE` | Okinawa, Japan (`JP`) | 3 | 5 | 3 | 2 | 2 | 4 | 3 | 4 | **26** | 22 |
| **Combat Sambo Fighter** *(new)* | `SAMBO` | Russia (`RU`) | 4 | 3 | 3 | 4 | 4 | 3 | 3 | 3 | **27** | 24 |

*Part B note on `clinch` stat:* `clinch1/content_cardsonly.json` carries a separate `clinch` stat (Boxer 3, Kickboxer 5, Wrestler 5, BJJ 3). In `content_arts.json` the matching values are: Muay Thai `5`, Judo `5`, Karate `3`, Sambo `4`.

---

## 2. The Four New Fighters, Signatures, and Full Decks

### 2.1 Muay Thai — **Muay Thai Clincher** (`fighter_muay_thai`)

- **Art ID:** `MUAY_THAI`
- **Country & Flag:** Thailand (`TH`)
- **Training tradition (kit words):** Thai stadium gym lineage: upright guard, heavy shin kicks and teeps to walk opponents onto the cage, and relentless knees and cutting elbows inside the clinch; less mat time drilled off his back.
- **Stats (sum 26):** `power 4, speed 3, accuracy 3, wrestling 4, grappling 2, defense 4, cardio 3, composure 3` (`clinch: 5` when clinch1 stat active).
- **Edge:** Punishes inside the tie-up with knees and cutting elbows while standing tall against takedowns.
- **Gap:** Slow footwork at range and weak off his back once put on the mat.
- **Signature — `PLUM` ("Plum wear", NEW meter, cap 3):**
  - *Rule:* Every knee (`family === 'KNEE'`) that lands in the clinch adds 1 Plum (up to 3). Each point gives his clinch knees `+1` to hit (`plumHit: 1`, max +3). Leaving the clinch takes 1 off (`plumExit: 1`); 1 comes off at each bell (`plumBreak: 1`).
  - *Why new (and why to-hit instead of damage or cuts):* None of the four existing meters lives in the clinch (`COMBO` is punches, `CHOP` is kicks, `CONTROL` is top ground/cage, `THREAT` is ground/subs). Tying Plum to clinch knees gives Muay Thai its exact real-sport identity. Paying `+1 to hit` on knees (rather than raw damage or elbow bonuses) avoids inflating the 60.2% TEST 2.1 finish rate past 62% and avoids pushing elbow `TKO - CUT` toward the 8% stop line, while giving `Knee to the Head` an earned clinch setup (addressing `CLINCH1B_RESULT.md` critic point 9).
- **Full Deck (23 cards):**
  - *Existing `content_v19.json` (14 cards):* `teep` x2, `low_kick` x1, `roundhouse` x1, `clinch_entry` x2, `cage_cut` x1, `step_in` x1, `recover_breath` x1, `high_guard` x1, `body_shell` x1, `check_kick` x1, `underhook_frame` x1, `ground_cover` x1.
  - *Existing `clinch1/content_cardsonly.json` (5 cards):* `body_knee` x2, `knee_head` x1, `short_elbow` x2. *(Cards-only clinch basics — `tie_up`, `smother`, `cross_face_frame`, `tight_guard`, `hips_back`, `frame_and_break`, `push_off` — load for all fighters with the cards-only clinch set.)*
  - *New `content_arts.json` (3 unique, 4 copies):* `thai_body_kick` x2, `clinch_knee_drive` x1, `clinch_dump` x1.
  - *Deliberate defensive gap:* No `slip` and no `sprawl` (upright Thai blocking stance, matching `ARTS_SCOPE_S601.md` section 5). Relies on `underhook_frame`, `hips_back`, and `wrestling 4` on the feet, and is exposed to open-space double legs and guard submissions once grounded.
- **Real-sport source:** IFMA (International Federation of Muaythai Associations) Official Rules & Regulations — eight-limb scoring targets (fists, elbows, knees, shins/feet), active clinch knee/off-balancing work (legal Thai dumps without hip-blocking), and elbow scoring/cut criteria *(federation rulebook verified via search summary; PDF not opened directly)*.

---

### 2.2 Judo — **Judo Thrower** (`fighter_judo`)

- **Art ID:** `JUDO`
- **Country & Flag:** Japan (`JP`)
- **Training tradition (kit words):** Japanese university dojo lineage: tight clinch gripping, foot sweeps to break balance, high-amplitude hip and shoulder throws straight past the guard, and immediate side-control pins into armbars; less ring time drilled on boxing combinations.
- **Stats (sum 27):** `power 4, speed 3, accuracy 2, wrestling 5, grappling 4, defense 3, cardio 3, composure 3` (`clinch: 5`).
- **Edge:** Breaks balance in the clinch and throws opponents straight into side control for pins and armbars.
- **Gap:** Plain, inaccurate hands at range until he closes into the tie-up.
- **Signature — `KUZUSHI` ("Off-Balance", NEW meter, cap 3):**
  - *Rule:* Every successful `CLINCH` entry or stuffed `TAKEDOWN` adds 1 Off-Balance (up to 3). Each point adds `+1` control to his next throw (`kuzCtl: 1`, max +3); a landed throw spends it. Stepping out to `MID` or `LONG` takes 1 off (`kuzResetRange: 1`); the bell clears it (`kuzBreak: 3`).
  - *Why new:* Reusing Chain Wrestler's `CONTROL` would make Judo play as a second top-ride grinder. Judo's core loop is *kuzushi* (posture-breaking on the feet to unlock one decisive throw past the guard). Mirroring BJJ's build-and-spend `THREAT` shape — but on the feet in the tie-up — gives Judo a distinct grappling engine, while letting ranged opponents bleed the meter by creating distance.
- **Full Deck (23 cards):**
  - *Existing `content_v19.json` (17 cards):* `clinch_entry` x2, `cage_cut` x1, `shoulder_feint` x1, `guard_pass` x1, `half_guard_pass` x1, `side_control_advance` x1, `armbar` x1, `ground_pound` x1, `step_in` x1, `chain_drive` x1, `recover_breath` x1, `high_guard` x1, `parry` x1, `sprawl` x1, `underhook_frame` x1, `arm_defence` x1.
  - *New `content_arts.json` (4 unique, 6 copies):* `foot_sweep` x2, `hip_throw` x2, `shoulder_throw` x1, `scarf_hold_armbar` x1.
  - *Deliberate defensive gap:* No `check_kick`, no `step_out`, no `body_shell`, and no `chin_tuck` — vulnerable to range kickers chopping his legs before he closes and to BJJ chokes if dragged into closed guard or back control.
- **Real-sport source:** IJF (International Judo Federation) Sport and Organization Rules (SOR) & Refereeing Rules (`ijf.org`) — Kodokan *Nage-waza* (*Koshi-waza* hip throws, *Ashi-waza* foot sweeps, *Seoi-nage* shoulder throws), *Osaekomi-waza* (top hold-down pins), and *Kansetsu-waza* (ground elbow joint locks) *(verified via search summary; PDF >10 MB not opened directly, consistent with `ARTS_SCOPE_S601.md`)*.

---

### 2.3 Karate — **Karate Point Striker** (`fighter_karate`)

- **Art ID:** `KARATE`
- **Country & Flag:** Okinawa, Japan (`JP`)
- **Training tradition (kit words):** Okinawan and Japanese dojo lineage: bladed stance, sudden linear entries from long range, crisp reverse punches and snapping kicks, and immediate distance resets; less mat time spent in the clinch or wrestling scramble.
- **Stats (sum 26):** `power 3, speed 5, accuracy 3, wrestling 2, grappling 2, defense 4, cardio 3, composure 4` (`clinch: 3`).
- **Edge:** Fastest linear entry and exit at long and mid range, intercepting rushes before opponents set their feet.
- **Gap:** Light in close quarters and easy to ground once his distance is broken.
- **Signature — `KIME` ("Clean Point", NEW meter, cap 3):**
  - *Rule:* Every standing strike (punch or kick) that lands cleanly at `LONG` or `MID` range adds 1 Clean Point (up to 3). At 3, his next landed strike at `LONG` or `MID` deals `+2` damage (`kimeDmg: 2`) and spends all 3 points. Entering `CLOSE`, `CLINCH`, or the `GROUND` — or the bell — clears it (`kimeBreak: 3`); a clean FULL stop takes 1 off (`kimeStopDrop: 1`).
  - *Why new (and why spend-on-3, no crit):* Boxer's `COMBO` rewards pocket punch chains and Kickboxer's `CHOP` is a slow leg-attrition tax. Karate uses both punches and kicks at `LONG`/`MID` and lives on hit-and-reset range discipline. Spending the meter at 3 for a single `+2` damage burst (never a flat crit bonus, respecting `ARTS_SCOPE_S601.md` / `LOCK1A`) prevents runaway KO spikes while turning range control into a live tug-of-war: any opponent who forces `CLOSE`, `CLINCH`, or a takedown immediately wipes the meter.
- **Full Deck (22 cards):**
  - *Existing `content_v19.json` (15 cards):* `jab` x1, `roundhouse` x1, `teep` x1, `reset_distance` x2, `shoulder_feint` x1, `focus` x1, `pressure_burst` x1, `recover_breath` x1, `high_guard` x1, `parry` x1, `step_out` x1, `frame_and_circle` x1, `intercept_teep` x1, `ground_cover` x1. *(Karate is the first fighter to feature `frame_and_circle` and `intercept_teep` from `content_v19.json`, both scaling off his `speed 5`.)*
  - *New `content_arts.json` (4 unique, 7 copies):* `reverse_punch` x2, `side_kick` x2, `front_snap_kick` x2, `spinning_heel_kick` x1.
  - *Deliberate defensive gap:* No `check_kick`, no `sprawl`, no `body_shell`, and no ground submission defense — low kicks and `CHOP` tax his resets, and once a boxer or grappler gets past `intercept_teep` into `CLOSE`, his signature breaks and his ranged kit goes out of band.
- **Real-sport source:** WKF (World Karate Federation) Kumite Competition Rules, Article 6 — scoring criteria (*kime*, *zanshin*, timing, distance) for *gyaku-zuki* (reverse punch, *Yuko*), *chudan* kicks (*Waza-ari*), and *jodan mawashi-geri* / *ushiro-mawashi-geri* (spinning heel/hook kick, *Ippon*) *(verified via search summary; WKF PDF not opened directly, consistent with `ARTS_SCOPE_S601.md`)*.

---

### 2.4 Sambo — **Combat Sambo Fighter** (`fighter_sambo`)

- **Art ID:** `SAMBO`
- **Country & Flag:** Russia (`RU`)
- **Training tradition (kit words):** Russian combat sambo club lineage: heavy overhand entries into bodylock and trip throws, transitioning directly into straight leg locks and armbars; less time spent fighting off his back or trading at kicking range.
- **Stats (sum 27):** `power 4, speed 3, accuracy 3, wrestling 4, grappling 4, defense 3, cardio 3, composure 3` (`clinch: 4`).
- **Edge:** Pairs heavy standing punches with trips straight into half guard and immediate leg locks.
- **Gap:** No elite defensive axis: out-kicked at long range and out-grappled by pure specialists.
- **Signature — `THREAT` ("Lock Threat", REUSED meter with Sambo's numbers, cap 3):**
  - *Rule:* Reuses `sig.mjs`'s `THREAT` meter (`thrMax: 3`) with Sambo's parameters: `thrTakedown: 1` (fills on landed `TAKEDOWN`, `GROUND` pass, or `SUB` try), `thrPull: 0` (does not fill on guard pull), `thrDouble: 2` (at 3, next submission counts double and spends it), `thrNoCover: 0` (Basic Cover STILL answers Sambo's payoff submission), `thrBreak: 1` (1 comes off at the bell; sweep/stand-up against him still takes 1 off).
  - *Why reused:* Sambo's signature identity in `ARTS_SCOPE_S601.md` is throw-to-lock. Feeding the existing `THREAT` meter off takedowns instead of guard pulls captures that exact chain with minimal engine code, while keeping `Basic Cover` legal and decaying 1 at the bell prevents Sambo from encroaching on BJJ's pure-submission throne (and compensates for Sambo having `power 4` punches and `wrestling 4`).
- **Full Deck (24 cards):**
  - *Existing `content_v19.json` (17 cards):* `jab` x1, `cross` x1, `hook` x1, `ground_pound` x1, `single_leg` x1, `clinch_entry` x1, `bodylock_throw` x1, `guard_pass` x1, `step_in` x1, `shoulder_feint` x1, `chain_drive` x1, `recover_breath` x1, `high_guard` x1, `parry` x1, `sprawl` x1, `arm_defence` x1, `ground_cover` x1.
  - *New `content_arts.json` (4 unique, 7 copies):* `casting_punch` x1, `inside_trip` x2, `knee_bar` x2, `ankle_lock` x2.
  - *Deliberate defensive gap:* No `check_kick`, no `step_out`, no `slip`, no `chin_tuck`, and no `hip_escape_reaction` — vulnerable to range kickers (`Kickboxer`, `Karate`), pocket combo boxing (`Boxer`), and BJJ guard chokes (`triangle_choke`, `rear_naked_choke`).
- **Real-sport source:** FIAS (International SAMBO Federation) International Sambo Rules — Sport & Combat Sambo (`sambo.sport`) — standing throws (*broski*), Combat Sambo striking-to-throw integration, and legal in-plane *bolevye priemy* (painful holds: straight knee bar and straight ankle lock; twisting heel hooks prohibited) *(verified via search summary; PDF not opened directly)*.

---

## 3. New Cards Specification (15 Cards Total; <= 6 Per Art)

Every new card carries all 28 base fields of `content_v19.json` (`id`, `name`, `type`, `kind`, `family`, `rarity`, `cd`, `zones`, `hit_bonus`, `crit_bonus`, `dmg`, `tags`, `tell`, `timing`, `src`, `source_positions`, `legal_ranges`, `control_side`, `destination_position_on_success`, `destination_position_on_failure`, `attack_family`, `response_tags`, `requires_status`, `applies_status`, `effect_id`, `cost_ap`, `cost_stamina`, `cost_momentum`) plus native kind fields (`control`, `progress`, `sub`, `push`, `cage_push`, `cl`).

### 3.1 Muay Thai New Cards (3 cards)

#### 1. `thai_body_kick` — Thai Body Kick
*Nearest existing card:* `low_kick` (1 AP, 2 sta, 3 dmg, LEGS) and `roundhouse` (2 AP, 3 sta, 5 dmg, HEAD/BODY).
- `cost_ap: 1` — everyday Thai middle kick that pairs with a `Teep` or `Step In` on a 3-AP strip.
- `cost_stamina: 2` — matches `low_kick` and `teep` breath cost for a full shin kick.
- `dmg: 3` — matches `low_kick`; 2 less than 2-AP `roundhouse` so it pressures body recovery (Winded at 10) without inflating early KO rate.
- `hit_bonus: 0`, `crit_bonus: 1` — matches `low_kick` baseline accuracy and modest crit.
- `legal_ranges: ["MID"]`, `source_positions: ["STANDING"]` — matches `roundhouse` kicking distance; cannot be thrown inside the pocket/clinch without stretch.
- `destination_position_on_success: "no_change"`, `destination_position_on_failure: "no_change"` — standard standing strike.
- `attack_family: {"BODY": "BODY_KICK"}` — cleanly answered by `Body Shell`, `Step-Out`, `High Guard` (-2), `Check Kick` (-2), and `Basic Cover`.
- `timing: "STANDARD"`, `rarity: "COMMON"` — bread-and-butter art staple matching `low_kick`.

#### 2. `clinch_knee_drive` — Clinch Knee Drive
*Nearest existing card:* `body_knee` (1 AP, 1 sta, 2 dmg, +1 hit, CLINCH) + `teep` (`cage_push: 1`).
- `cost_ap: 1` — lets Muay Thai chain two knees or a knee + elbow inside a single clinch turn.
- `cost_stamina: 2` — 1 breath dearer than `body_knee` (1 sta) to pay for +1 damage and cage push.
- `dmg: 3` — steps up cleanly between `body_knee` (2 dmg) and `knee_head` (4 dmg HEAD).
- `hit_bonus: 0`, `crit_bonus: 1` — 1 less to hit than `body_knee` (+1) so `PLUM` wear makes it reliably land; +1 crit rewards heavy body impact.
- `legal_ranges: []`, `source_positions: ["CLINCH"]` — clinch-only, matching `body_knee` and `knee_head`, so `Cross-Face Frame` always exists as its specialist answer.
- `destination_position_on_success: "no_change"`, `destination_position_on_failure: "no_change"` — stays tied up; applies `cage_push: 1` and `applies_status: ["CAGE_PRESSURE"]` (same mechanic as `teep`).
- `attack_family: {"BODY": "CLINCH_KNEE"}`, `family: "KNEE"`, `cl: 1` — triggers `PLUM` and is answered by the basic `Cross-Face Frame` (and `Basic Cover` when `coverAdds` allows).
- `timing: "STANDARD"`, `rarity: "UNCOMMON"` — 1-of clinch power option, matching `body_knee` speed.

#### 3. `clinch_dump` — Clinch Dump
*Nearest existing card:* `bodylock_throw` (2 AP, 3 sta, control 3, SLOW, CLINCH -> `HALF_GUARD_TOP`).
- `cost_ap: 2` — standard takedown turn commitment, matching `single_leg` / `bodylock_throw`.
- `cost_stamina: 2` — 1 breath cheaper than `bodylock_throw` (3 sta) because it uses leverage/off-balancing and lands in a weaker ground position.
- `dmg: 0`, `hit_bonus: 0`, `control: 2` — 1 less control than `bodylock_throw` (3), keeping Wrestler and Judo superior in pure clinch takedown force.
- `legal_ranges: []`, `source_positions: ["CLINCH"]` — clinch-only dump, matching `bodylock_throw`.
- `destination_position_on_success: "OPEN_GUARD_TOP"`, `destination_position_on_failure: "no_change"` — weaker landing than `bodylock_throw` (`HALF_GUARD_TOP`), so Muay Thai uses it to score control points and force a `Hips Back` / `Sprawl` read inside the clinch rather than becoming a ground-and-pound specialist.
- `attack_family: "TAKEDOWN"` — answered by `Hips Back` (basic in clinch), `Sprawl`, `Frame & Circle`, `Underhook Frame`, and `Basic Cover`.
- `timing: "STANDARD"`, `rarity: "UNCOMMON"` — faster than `bodylock_throw` (`SLOW`) to differentiate a quick Thai sweep-dump from a heavy wrestling lift.

---

### 3.2 Judo New Cards (4 cards)

#### 4. `foot_sweep` — Foot Sweep
*Nearest existing card:* `single_leg` (2 AP, 3 sta, control 2, SLOW, MID/CLOSE -> `OPEN_GUARD_TOP`).
- `cost_ap: 1` — the engine's first 1-AP takedown, allowing `Clinch Entry` + `Foot Sweep` or `Foot Sweep` + `Ground Strike` in one turn.
- `cost_stamina: 2` — priced at 2 breath (same as `clinch_entry`) so a 1-AP takedown still taxes stamina.
- `dmg: 0`, `hit_bonus: 0`, `control: 1` — low base control (1 vs 2 on `single_leg`) so it is fair on its own and doubles as a low-risk `KUZUSHI` builder when stuffed.
- `legal_ranges: ["CLOSE"]`, `source_positions: ["STANDING", "CLINCH"]` — pocket/clinch range only (cannot shoot from `MID` like `single_leg`).
- `destination_position_on_success: "OPEN_GUARD_TOP"`, `destination_position_on_failure: "no_change"` — clean mat trip into open guard, matching `single_leg`.
- `attack_family: "TAKEDOWN"` — answered by `Sprawl`, `Hips Back`, `Frame & Circle`, `Underhook Frame`, and `Basic Cover`.
- `timing: "FAST"`, `rarity: "COMMON"` — quick *De-ashi-barai* timing; core 2-of Judo staple.

#### 5. `hip_throw` — Hip Throw
*Nearest existing card:* `bodylock_throw` (2 AP, 3 sta, control 3, SLOW, CLINCH -> `HALF_GUARD_TOP`).
- `cost_ap: 2` — standard major throw cost, matching `bodylock_throw`.
- `cost_stamina: 3` — matches `bodylock_throw` and `single_leg`.
- `dmg: 0`, `hit_bonus: 0`, `control: 2` — 1 lower base control than `bodylock_throw` (3) so Judo is rewarded for building `KUZUSHI` first.
- `legal_ranges: []`, `source_positions: ["CLINCH"]` — requires the tie-up, matching `bodylock_throw`.
- `destination_position_on_success: "SIDE_CONTROL_TOP"`, `destination_position_on_failure: "no_change"` — high-amplitude Judo throw lands past the guard directly into `SIDE_CONTROL_TOP` (enabling `Scarf Hold Armbar` and `Mount Advance`).
- `attack_family: "TAKEDOWN"` — answered by `Hips Back`, `Sprawl`, `Frame & Circle`, `Underhook Frame`, and `Basic Cover`.
- `timing: "STANDARD"`, `rarity: "COMMON"` — 1 speed step quicker than `SLOW` `bodylock_throw`; core 2-of Judo throw.

#### 6. `shoulder_throw` — Shoulder Throw
*Nearest existing card:* `double_leg` (2 AP, 4 sta, control 3, SLOW, STANDING MID) and `bodylock_throw` (CLINCH).
- `cost_ap: 2` — major throw turn commitment.
- `cost_stamina: 4` — matches `double_leg`'s heavy 4-breath tax for an explosive *Seoi-nage*.
- `cd: 1` — 1-turn cooldown (matching `spinning_back_kick`) so Judo cannot chain `control 3` -> `SIDE_CONTROL_TOP` throws back-to-back.
- `dmg: 0`, `hit_bonus: 0`, `control: 3` — matches `double_leg` / `bodylock_throw` top control tier.
- `legal_ranges: ["CLOSE"]`, `source_positions: ["STANDING", "CLINCH"]` — explosive close-range turn-in from either standing pocket or clinch.
- `destination_position_on_success: "SIDE_CONTROL_TOP"`, `destination_position_on_failure: "no_change"` — high-amplitude landing past the guard into side control.
- `attack_family: "TAKEDOWN"` — answered by `Sprawl`, `Hips Back`, `Frame & Circle`, `Underhook Frame`, and `Basic Cover`.
- `timing: "STANDARD"`, `rarity: "UNCOMMON"` — 1-of power throw.

#### 7. `scarf_hold_armbar` — Scarf Hold Armbar
*Nearest existing card:* `armbar` (2 AP, 3 sta, control 2, progress 1, `sub: "ARM"`, `CLOSED_GUARD_BOTTOM` / `MOUNT_TOP`).
- `cost_ap: 2`, `cost_stamina: 3` — exact match to `armbar`.
- `dmg: 0`, `hit_bonus: 0`, `control: 2`, `progress: 1`, `sub: "ARM"` — exact match to `armbar` so Judo's submission math stays within BJJ's established curve.
- `legal_ranges: []`, `source_positions: ["SIDE_CONTROL_TOP"]`, `control_side: "TOP"` — gives Judo an immediate submission threat from `SIDE_CONTROL_TOP` (where `Hip Throw` and `Shoulder Throw` land), without duplicating `armbar`'s `CLOSED_GUARD_BOTTOM` / `MOUNT_TOP` slots.
- `destination_position_on_success: "no_change"`, `destination_position_on_failure: "no_change"` — matches `armbar`.
- `attack_family: "ARM_SUB"` — answered by `Hide the Arm` (`arm_defence`), `Hip Escape Reaction`, `Chin Tuck` (-2), and `Basic Cover`.
- `timing: "STANDARD"`, `rarity: "UNCOMMON"` — matches `armbar` timing; 1-of specialist side-control finisher.

---

### 3.3 Karate New Cards (4 cards)

#### 8. `reverse_punch` — Reverse Punch
*Nearest existing card:* `cross` (1 AP, 2 sta, 3 dmg, +1 hit, +1 crit, STANDARD, MID/CLOSE, `combo_bonus: 1`).
- `cost_ap: 1`, `cost_stamina: 2` — exact match to `cross`.
- `dmg: 3`, `hit_bonus: 1`, `crit_bonus: 1` — exact match to `cross` (drops `combo_bonus: 1`, which belongs to boxing chains).
- `legal_ranges: ["LONG", "MID"]`, `source_positions: ["STANDING"]` — lunging bladed-stance *Gyaku-zuki* reaches `LONG` and `MID`, but cannot be used in `CLOSE` or `CLINCH` (giving pocket boxers and clinch fighters a clear way to shut it off).
- `destination_position_on_success: "no_change"`, `destination_position_on_failure: "no_change"` — standard strike.
- `attack_family: {"HEAD": "HIGH_PUNCH", "BODY": "BODY_PUNCH"}` — matches `cross`; answered by `High Guard`, `Slip`, `Parry`, `Body Shell`, and `Basic Cover`.
- `timing: "FAST"`, `rarity: "COMMON"` — faster snap than `cross` (`STANDARD`), compensated by losing `CLOSE`/`CLINCH` legality and `combo_bonus`; core 2-of Karate strike.

#### 9. `side_kick` — Side Kick
*Nearest existing card:* `teep` (1 AP, 2 sta, 2 dmg, +1 hit, 0 crit, FAST, LONG/MID, `push: "AWAY"`, `cage_push: 1`).
- `cost_ap: 1`, `cost_stamina: 2` — matches `teep`.
- `dmg: 3`, `hit_bonus: 0`, `crit_bonus: 1` — trades `teep`'s `+1 hit` and `FAST` speed for `+1 dmg` and `+1 crit` (heavier thrusting *Yoko-geri*).
- `legal_ranges: ["LONG", "MID"]`, `source_positions: ["STANDING"]` — matches `teep` long-range enforcement.
- `destination_position_on_success: "no_change"`, `destination_position_on_failure: "no_change"` — includes `push: "AWAY"`, `cage_push: 1`, and `applies_status: ["CAGE_PRESSURE"]` (same push mechanic as `teep`).
- `attack_family: {"BODY": "BODY_KICK"}` — matches `teep`; answered by `Body Shell`, `Step-Out`, `High Guard` (-2), `Check Kick` (-2), and `Basic Cover`.
- `timing: "STANDARD"`, `rarity: "COMMON"` — 1 step slower than `teep` (`FAST`) to balance 3 damage + push; core 2-of Karate range keeper.

#### 10. `front_snap_kick` — Front Snap Kick
*Nearest existing card:* `jab` (1 AP, 1 sta, 2 dmg, +1 hit, FAST) and `teep` (LONG/MID KICK).
- `cost_ap: 1`, `cost_stamina: 1` — matches `jab` / `body_jab` low breath cost so Karate (Cardio 3) can safely build `KIME` at range without gassing out.
- `dmg: 2`, `hit_bonus: 1`, `crit_bonus: 0` — exact match to `jab` / `teep` light poke curve.
- `legal_ranges: ["LONG", "MID"]`, `source_positions: ["STANDING"]` — bladed-stance ranged poke, shut down at `CLOSE`/`CLINCH`.
- `destination_position_on_success: "no_change"`, `destination_position_on_failure: "no_change"` — no push (unlike `teep`/`side_kick`), keeping it strictly a crisp 1-breath scoring/meter-building kick.
- `attack_family: {"BODY": "BODY_KICK", "HEAD": "HIGH_KICK"}` — dual-zone *Mae-geri* forces opponents to pick between `High Guard` and `Body Shell` (or spend `Step-Out`).
- `timing: "FAST"`, `rarity: "COMMON"` — matches `jab` / `teep`; core 2-of Karate setup kick.

#### 11. `spinning_heel_kick` — Spinning Heel Kick
*Nearest existing card:* `spinning_back_kick` (2 AP, 4 sta, 6 dmg BODY, -1 hit, +3 crit, cd 1, SLOW, MID).
- `cost_ap: 2`, `cost_stamina: 4`, `cd: 1` — exact match to `spinning_back_kick` high-risk heavy kick budget.
- `dmg: 5` — 1 lower than `spinning_back_kick` (6 BODY) because it targets `HEAD`, hitting the 5+ knockdown line cleanly without turning a `KIME` (+2) cash-in into an unrecoverable 1-shot KO.
- `hit_bonus: -1`, `crit_bonus: 3` — exact match to `spinning_back_kick`; begs for `Focus` or `Shoulder Feint` setup.
- `legal_ranges: ["LONG", "MID"]`, `source_positions: ["STANDING"]` — adds `LONG` reach over `spinning_back_kick` (`MID`) to fit Karate's bladed distance game.
- `destination_position_on_success: "no_change"`, `destination_position_on_failure: "no_change"` — standard strike.
- `attack_family: {"HEAD": "HIGH_KICK"}` — answered by `High Guard`, `Step-Out`, and `Basic Cover`.
- `timing: "SLOW"`, `rarity: "UNCOMMON"` — matches `spinning_back_kick` telegraph; 1-of Karate head-kick finisher.

---

### 3.4 Sambo New Cards (4 cards)

#### 12. `casting_punch` — Casting Punch
*Nearest existing card:* `hook` (1 AP, 2 sta, 3 dmg, +2 crit) and `roundhouse` (2 AP, 3 sta, 5 dmg, +2 crit, SLOW).
- `cost_ap: 2`, `cost_stamina: 3` — matches `roundhouse` heavy 2-AP strike cost; the first 2-AP power punch in the game.
- `dmg: 5` — matches `roundhouse`; reaches the 5+ head knockdown threshold on a clean hit.
- `hit_bonus: -1`, `crit_bonus: 2` — 1 less accurate than `roundhouse` (0) because a looping Sambo overhand is wider and more telegraphed, rewarding `Shoulder Feint` setup; matches `hook`/`roundhouse` crit.
- `legal_ranges: ["MID", "CLOSE"]`, `source_positions: ["STANDING"]` — bridges mid-to-close entries into Sambo's grappling range, unlike `hook` (`CLOSE` only).
- `destination_position_on_success: "no_change"`, `destination_position_on_failure: "no_change"` — standard strike.
- `attack_family: {"HEAD": "HIGH_PUNCH"}` — answered by `High Guard`, `Slip`, `Parry`, and `Basic Cover`.
- `timing: "SLOW"`, `rarity: "UNCOMMON"` — matches `roundhouse` telegraph; 1-of Combat Sambo power entry.

#### 13. `inside_trip` — Inside Trip
*Nearest existing card:* `single_leg` (2 AP, 3 sta, control 2, SLOW, MID/CLOSE -> `OPEN_GUARD_TOP`) and `bodylock_throw` (CLINCH -> `HALF_GUARD_TOP`).
- `cost_ap: 2` — standard takedown turn commitment.
- `cost_stamina: 2` — 1 breath cheaper than `single_leg` / `bodylock_throw` (3 sta) so Sambo (Cardio 3) can chain a 1-AP `Straight Ankle Lock` on the same 3-AP strip without immediately hitting 0 breath.
- `dmg: 0`, `hit_bonus: 0`, `control: 2` — matches `single_leg` (1 below `bodylock_throw` / `double_leg`), keeping pure Wrestler/Judo stronger on raw takedown force.
- `legal_ranges: ["CLOSE"]`, `source_positions: ["STANDING", "CLINCH"]` — close/clinch range only (cannot shoot from `MID` like `single_leg`).
- `destination_position_on_success: "HALF_GUARD_TOP"`, `destination_position_on_failure: "no_change"` — lands directly in `HALF_GUARD_TOP`, making `Knee Bar`, `Straight Ankle Lock`, and `Ground Pound` live immediately.
- `attack_family: "TAKEDOWN"` — answered by `Sprawl`, `Hips Back`, `Frame & Circle`, `Underhook Frame`, and `Basic Cover`.
- `timing: "STANDARD"`, `rarity: "COMMON"` — 1 step quicker than `SLOW` `single_leg`; core 2-of Sambo takedown.

#### 14. `knee_bar` — Knee Bar
*Nearest existing card:* `armbar` (2 AP, 3 sta, control 2, progress 1, `sub: "ARM"`, `CLOSED_GUARD_BOTTOM` / `MOUNT_TOP`).
- `cost_ap: 2`, `cost_stamina: 3` — exact match to `armbar`.
- `dmg: 0`, `hit_bonus: 0`, `control: 2`, `progress: 1`, `sub: "LEG"` — exact match to `armbar` numbers, keeping submission pressure fair (`control: 2`, not 3, because few non-basic reactions cover `LEG_SUB` yet).
- `legal_ranges: []`, `source_positions: ["OPEN_GUARD_TOP", "HALF_GUARD_TOP", "OPEN_GUARD_BOTTOM"]`, `control_side: "EITHER"` — immediately legal right after `single_leg`, `inside_trip`, or `bodylock_throw` (or from open guard bottom if taken down), enabling Sambo's throw-to-lock identity without climbing to Mount or Back.
- `destination_position_on_success: "no_change"`, `destination_position_on_failure: "no_change"` — matches `armbar`.
- `attack_family: "LEG_SUB"` — uses the existing native `LEG_SUB` family already supported by `basic_cover` (`content_v19.json` lines 2470, 2520) and `Guard` pool (`-2` to subs). Because Sambo's `THREAT` has `thrNoCover: 0`, `Basic Cover` always remains a legal answer.
- `timing: "STANDARD"`, `rarity: "UNCOMMON"` — matches `armbar`; 2-of Sambo primary finisher.

#### 15. `ankle_lock` — Straight Ankle Lock
*Nearest existing card:* `armbar` (2 AP, 3 sta, control 2, progress 1) and `close_guard` (1 AP, 1 sta).
- `cost_ap: 1` — enables a genuine same-turn throw-to-lock strip (`Inside Trip` 2 AP + `Straight Ankle Lock` 1 AP).
- `cost_stamina: 2` — 1 breath cheaper than 2-AP `knee_bar` (3 sta), still costly enough to punish reckless spam.
- `dmg: 0`, `hit_bonus: 0`, `control: 1`, `progress: 1`, `sub: "LEG"` — low `control: 1` (1 below `armbar`/`knee_bar`) so opponents reliably contest it with `Basic Cover` or `Guard`; it serves as a fast threat-builder and finish-closer on an already-started sub track rather than a solo finisher.
- `legal_ranges: []`, `source_positions: ["OPEN_GUARD_TOP", "HALF_GUARD_TOP"]`, `control_side: "TOP"` — top-only follow-up directly off a Sambo takedown.
- `destination_position_on_success: "no_change"`, `destination_position_on_failure: "no_change"` — matches `armbar`.
- `attack_family: "LEG_SUB"` — native `LEG_SUB` family; always answerable by `Basic Cover` and `Guard`.
- `timing: "FAST"`, `rarity: "COMMON"` — quick snap onto the ankle off the landing; 2-of Sambo throw-to-lock glue.

---

## 4. Expected Matchups: New Decks vs. the Existing Four

Target bands for Part B: each new fighter 42–58% vs. the field, no pairing above 65%, no fighter beating all seven.

| New Deck | vs. Pressure Boxer | vs. Range Kickboxer | vs. Chain Wrestler | vs. BJJ Technician |
|---|---|---|---|---|
| **Muay Thai Clincher** (`PLUM`) | **Should win (55–62%):** `Teep` and `Thai Body Kick` interrupt Boxer's entry; `Clinch Entry` + `Smother` kill Boxer's `COMBO` in the tie-up, where `Wrestling 4` and `PLUM` knees punish Boxer's `Wrestling 2`. *Risk:* Boxer's `Acc 4` + `Hook` before the tie-up. | **Even / slight edge (48–55%):** Trades kicks at `MID` (`Check Kick`, `Body Shell`) and wants to close into `CLINCH` where `PLUM` beats Kickboxer's `CHOP` (no `Step`/`Slip` tax in clinch). *Risk:* Kickboxer's `Cardio 4` + `Low Kick` `CHOP` slows Muay Thai's `Step In`. | **Should lose (38–46%):** Wrestler's `Wrestling 5` + open-space `Double Leg` bypasses Muay Thai's lack of `Sprawl` and exploits `Grappling 2` on the mat under `CONTROL`. *Path to win:* `Teep` / `Clinch Knee` body damage and cuts on the feet. | **Should lose (40–48%):** Pulling guard from the clinch drags Muay Thai (`Grappling 2`) straight into BJJ's `CLOSED_GUARD_BOTTOM` where Muay Thai has zero submission defense (`arm_defence`/`chin_tuck`). *Path to win:* punishing standing/clinch shots and `Ground Cover` + stand-ups. |
| **Judo Thrower** (`KUZUSHI`) | **Should win (54–62%):** `High Guard` + `Parry` weather the first exchange, then `Clinch Entry` + `KUZUSHI` + `Hip Throw` drop Boxer (`Wrestling 2`, `Grappling 1`) straight into `SIDE_CONTROL_TOP` -> `Scarf Hold Armbar` / `Mount`. *Risk:* Boxer's `Acc 4` knockdowns before Judo closes. | **Should lose (38–46%):** `Accuracy 2`, `Speed 3`, and zero kick defense (`Check Kick` / `Step-Out`) mean Kickboxer chops Judo's legs at `MID` and `Reset Distance` bleeds `KUZUSHI`. *Path to win:* `Cage Cut` into `Shoulder Throw` -> `Scarf Hold Armbar`. | **Even / slight edge (48–55%):** Both have `Wrestling 5`; Judo's `KUZUSHI` + `Hip Throw` skip `OPEN_GUARD_TOP` straight to `SIDE_CONTROL_TOP` with `Grappling 4` vs Wrestler's `3`. *Risk:* Wrestler's `Double Leg` at `MID`, `Defense 4`, and `Cardio 4` top ride. | **Should lose (40–48%):** BJJ welcomes the mat (`Grappling 5` vs `4`) and Judo lacks `Chin Tuck` against `Triangle Choke` / `Rear Naked Choke`. *Path to win:* throwing straight past guard into `SIDE_CONTROL_TOP` (`Hip Throw` / `Shoulder Throw`) and avoiding closed guard. |
| **Karate Point Striker** (`KIME`) | **Should lose / tight (42–50%):** Once Boxer's `Cage Cut` + `Step In` reach `CLOSE`, Karate's `KIME` resets to 0 and `Reverse Punch` / `Side Kick` / `Spinning Heel Kick` lose their natural band. *Path to win:* `Reset Distance` + `Side Kick` + `Speed 5` `KIME` bursts at `LONG`/`MID`. | **Should lose (38–46%):** Karate has no `Check Kick`; Kickboxer's `Low Kick` + `CHOP` tax Karate's `Reset Distance` and `Step-Out`, starving Karate's `Cardio 3` gas tank. *Path to win:* out-racing at `LONG` with `Front Snap Kick` + `Reverse Punch` + `Spinning Heel Kick`. | **Should win / slight edge (50–58%):** `Speed 5` `Intercept Teep` and `Frame & Circle` punish Wrestler's `MID` `Double Leg` / `Single Leg` entries and reset range while `KIME` scores at `LONG`/`MID`. *Risk:* if one takedown lands, Karate (`Grappling 2`) melts under `CONTROL`. | **Should win (54–62%):** BJJ's `Wrestling 3` and `Speed 3` struggle to cross `LONG`/`MID` against `Side Kick`, `Teep`, `Intercept Teep`, and `Frame & Circle`; `KIME` builds freely at range. *Risk:* one `Pull Guard` that sticks turns lethal against Karate's `Grappling 2`. |
| **Combat Sambo Fighter** (`THREAT`) | **Should win (52–60%):** `Power 4` punches hold up at `MID`/`CLOSE`, and `Inside Trip` / `Single Leg` drop Boxer (`Wrestling 2`, `Grappling 1`) straight into `Knee Bar` / `Straight Ankle Lock` with `Lock Threat`. *Risk:* Boxer's `Acc 4` + `Slip` punishing slow `Casting Punch` / `COMBO` bursts. | **Should lose (40–48%):** No `Check Kick` or `Step-Out`; Kickboxer keeps `MID` with `Teep` / `Low Kick` and `CHOP` taxes Sambo's `Step In`. *Path to win:* landing `Single Leg` or `Casting Punch` into `Inside Trip` -> `Knee Bar`. | **Should lose / tight (42–50%):** Wrestler's `Wrestling 5`, `Defense 4`, and `Cardio 4` beat Sambo's `Wrestling 4` / `Defense 3` in pure takedown contests and top rides. *Path to win:* `Knee Bar` from `OPEN_GUARD_BOTTOM` if taken down, or `Casting Punch` damage on the feet. | **Even / slight loss (44–52%):** Sambo out-strikes BJJ standing (`Power 4`, `Casting Punch`, `Hook`) and threatens immediate `LEG_SUB` from `OPEN_GUARD_TOP` / `HALF_GUARD_TOP`, but loses deep guard exchanges (`Grappling 4` vs `5`, no `Chin Tuck`, `thrNoCover: 0`). |

*Expected triangle among the new four:* **Karate** pressures **Muay Thai** and **Judo** at `LONG`/`MID` (before they tie up), **Muay Thai** and **Sambo** punish **Karate** once distance closes (and **Muay Thai** beats **Sambo** in the clinch while **Sambo** threatens `Knee Bar` if it hits the mat), and **Judo** tests **Muay Thai**'s `Grappling 2` via `Hip Throw` while **Muay Thai**'s `Plum` knees punish Judo in the tie-up before the throw lands. No fighter sweeps all seven.

---

## 5. Part B Wiring Notes and Feedback-Loop Guardrails

1. **Loader (`proto/mmaduel/engine/artdecks1/load_ad.mjs`):** When `rules.artDecks` is ON, layer on top of TEST 2.1: (a) the cards-only clinch set (`clinch1/content_cardsonly.json` cards + basics `tie_up`, `smother`, `cross_face_frame`, `tight_guard`, `hips_back`, `frame_and_break`, `push_off`, without grips), and (b) `artdecks1/content_arts.json` (`fighters`, `decks.v15`, `cards`). When `rules.artDecks` is OFF, touch nothing (byte-identical logs on LIVE 1.9 and TEST 2.1).
2. **Signature hooks (`sig.mjs` / `artdecks1`):**
   - `PLUM`: on `sigStrike` when `st.pos === 'CLINCH'` and `c.family === 'KNEE'` and `dmg > 0` and `res !== 'FULL'`, `+1` (cap 3); on clinch exit `-1`; on `sigBreak` `-1`; in hit calculation (`odds`), `+plumHit * meter` on clinch `KNEE` strikes.
   - `KUZUSHI`: on `sigControl` when `(ok && c.kind === 'CLINCH') || (!ok && c.kind === 'TAKEDOWN')`, `+1` (cap 3); on `ok && c.kind === 'TAKEDOWN'`, spend to `0`; on moving out to `MID`/`LONG`, `-1`; on `sigBreak`, reset to `0`; in takedown control calculation, `+kuzCtl * meter`.
   - `KIME`: on `sigStrike` when `st.pos === 'STANDING'` and `(st.range === 'LONG' || st.range === 'MID')` and `dmg > 0` and `res !== 'FULL'`, if `meter >= kimeMax` add `+kimeDmg` and spend to `0`, else `+1`; on `res === 'FULL'`, `-1`; on entering `CLOSE`, `CLINCH`, or `GROUND`, or `sigBreak`, reset to `0`.
   - `THREAT` (Sambo): read per-fighter `signature.params` (`thrTakedown`, `thrPull`, `thrDouble`, `thrNoCover`, `thrBreak`) so BJJ keeps its existing numbers unchanged while Sambo runs takedown-fed, Basic-Cover-answerable, bell-decaying Lock Threat.
3. **Stop lines to watch in the one-rep trial and full 64-pairing run:**
   - **TKO - CUT <= 8%** (Muay Thai carries 2x `short_elbow`, no `ground_elbow` / `spinning_elbow`; `PLUM` boosts knees only, never elbows).
   - **Clinch turn share <= 30%** (`PLUM` does not block escapes; `KUZUSHI` spends out of the clinch onto the mat).
   - **Finishes 45–62%** (none of the four signatures adds crit chance or uncapped flat damage; `KIME` spends at 3 for +2 once; `Spinning Heel Kick` and `Casting Punch` are capped at 5 dmg, `SLOW`, `-1 hit`).
   - **Best fixed plan <= 60%** (every new fighter has deliberate range/position gaps that break single-plan loops).

ARTDECKS1A DONE

## S616 - Claude's changes before part B (the design above is Antigravity's, part A)
- The Muay Thai deck named the cards-only clinch set (body_knee, knee_head, short_elbow). That set lives behind the OFF clinch
  layer (clinch1/load_cl.mjs: its own families like CLINCH_KNEE and rules), so the Thai knees and elbow are rebuilt on the
  engine's base kinds, as the Kickboxer's Short Knee is: thai_body_knee and thai_knee_head (KICK, BODY_KICK / HIGH_KICK, from the
  clinch or standing at CLOSE), thai_short_elbow (a FAST punch, HIGH_PUNCH, crit +2). clinch_knee_drive the same. Muay Thai now
  has 6 new cards (the cap). All four arts run on TEST 2.1 alone.
- The three new meter kinds (PLUM, KUZUSHI, KIME) stand in on the nearest existing meter at that meter's global numbers for the
  first read (artdecks1/load_ad.mjs SIG_STANDIN: PLUM -> CHOP, KUZUSHI -> CONTROL, KIME -> COMBO); the per-fighter `params`
  are not read yet. Building them as their own meters is part B (each its own key, as v15s/sig.mjs's four).
- Arm 2 (the owner's "what if the different kind of fighter is defined by perks and traits") was added to the brief after this
  design started: a second pass writes it.
- check_artdecks1.mjs: 53/53 (off-parity 16/16, four fighters, decks 22-24 with every id known, every new card with every field,
  a bout each v the old four).
