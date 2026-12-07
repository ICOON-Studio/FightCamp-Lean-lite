# MMA Duel — Single-Player Steam Design Specification

**Revision:** 1.1.0  
**Status:** Proposed build specification; baseline simulation attached; balance changes below are not yet re-simulated.  
**Product:** Offline-first, single-player MMA deckbuilder for Steam.  
**Design target:** 55–70 minute run; 6 fights; 12 meaningful draft decisions; 4 learnable bosses across the boss pool.

---

## 0. What is measured, what is proposed, and what is not proven

This document deliberately separates three evidence levels.

1. **Measured baseline:** Results from `sim/reference_sim.py`, seed 427. It uses four starter stat profiles, four 20-card loadouts authored for this reference test, three rounds, four activations per fighter per round, 3 AP, four timing slots, visible hit/critical odds, one reaction token per opposing activation, and the existing 18/20/16 health pools. It is not your production engine.
2. **Proposed v1.1 rules:** New hidden-read layer, card archetypes, run structure, bosses, economy, martial-arts kits, anti-stall and balancing changes. These are implementable design decisions, but their effects are **not yet measured** by the baseline simulation.
3. **Acceptance targets:** Numeric gates that the production engine must pass before balance is called complete.

The previous coding starter ZIP did not contain the executable engine or the referenced machine-readable deck/schema files. Therefore the report must not be described as a simulation of production code. The source and raw JSON results are included so the test can be reproduced and replaced by the production engine later.

## 1. Product scope and non-goals

### 1.1 In scope for v1

- Single-player offline Steam game.
- Turn-based 1v1 MMA combat with a deterministic rules resolver and seeded visible probability rolls.
- Career runs, branching rewards, card drafts, upgrades, card removal, shops, injuries, coaches, camps, bosses and run modifiers.
- Four playable starter fighters; 14 martial-arts disciplines; additional opponents and bosses built from the same data model.
- Fighter mastery, account progression, achievements, cosmetics, training lab, challenge modes and Steam achievements.
- Local save/load, replay seed, combat log, accessibility settings, gamepad/keyboard support and optional Steam Cloud save sync.
- Human-readable player rulebook and machine-readable rules/data definitions.

### 1.2 Explicitly out of scope for v1

- Online multiplayer, PvP networking, ranked ladder, seasons, season pass, battle pass, social feed, guilds, chat, user trading, live service events and real-money card monetisation.
- Any permanent account upgrade that adds raw combat stats in a way that makes later runs automatically stronger. Progression expands choices, unlocks styles and cosmetics; combat balance is determined by the run build.

## 2. Core product loop

```text
Steam launch
  -> Main menu
     -> Career run (choose fighter + two disciplines + difficulty)
        -> Fight 1 -> two draft choices -> route/recovery/shop
        -> Fight 2 -> two draft choices -> route/recovery/shop
        -> Fight 3: mid-boss -> boss reward -> two draft choices
        -> Fight 4 -> two draft choices -> route/recovery/shop
        -> Fight 5 -> two draft choices -> route/recovery/shop
        -> Fight 6: final boss -> run result
        -> Gym Credits + XP + fighter mastery + unlocks
        -> Fight Camp hub: buy facility levels / hire coach for next run
        -> Start another run with a different seed and reward path
     -> Training Lab / Boss Rematches / Challenges / Collection / Settings
```

### 2.1 Target session length

| Segment | Target |
|---|---:|
| Six fights | 6–8 min each = 36–48 min |
| Five between-fight route/recovery/shop visits | 1.5–2.5 min each = 7.5–12.5 min |
| Twelve card/reward choices | 30–45 sec each = 6–9 min |
| Fighter selection, boss intros, results | 3–5 min |
| **Total** | **53–74 min; target median 60–64 min** |

A run is considered too long if the median exceeds 75 minutes or too short if the median is under 45 minutes once players know the rules. These are telemetry targets, not claims about the current prototype.

### 2.2 Fight schedule

- Six fights per normal Career run.
- Fight 1: standard opponent, rating 1.
- Fight 2: elite opponent, rating 2.
- Fight 3: one of the three mid-bosses, rating 3.
- Fight 4: standard opponent, rating 4.
- Fight 5: elite opponent, rating 5.
- Fight 6: final boss selected from the remaining boss pool, rating 6.
- Each run uses two different bosses from the four-boss pool. The run seed selects the mid-boss and a different final boss. No boss repeats in one run.
- Bosses use learnable scripts and deck identities, not arbitrary health multipliers.

### 2.3 Twelve meaningful draft decisions

After each fight, the player receives two card-build decisions, each presenting three options. Choose one option each time:

1. Add a card, if deck size is below 24.
2. Replace one card with the offered card.
3. Upgrade an eligible card.
4. Remove one card, if the offer is a removal/training option.

Starting deck is 20. Run deck size is capped at 24 and floored at 16. The first four adds can increase the deck to 24; later picks must replace, upgrade or remove. This gives twelve build decisions without creating a 32-card dilution problem.

## 3. Fight rules

### 3.1 Match format

- One fighter versus one fighter.
- Three rounds.
- Four activations per fighter per round (eight activations per round total).
- Each activation has 3 AP.
- Each activation has a four-slot timing strip.
- Opening initiative is seeded. The fighter acting first in round 1 alternates in rounds 2 and 3.
- At the start of each fighter activation: tick that fighter's cooldowns, recover stamina, draw one card, refresh that fighter's activation-only combo flags, then commit the four-slot plan.
- At each round break: both fighters recover 3 stamina up to cap, lose one fatigue (minimum 0), lose one momentum (minimum 0), and refresh one Read token up to a maximum of 2.

### 3.2 Fighter resources

| Resource | Start | Cap | Rule |
|---|---:|---:|---|
| Head health | 18 | 18 | At 0, KO |
| Body health | 20 | 20 | At 0, TKO |
| Leg health | 16 | 16 | At 0, TKO |
| Stamina | 8 | 10 | Spent on cards; regenerated on own activation and round break |
| AP | 3 per activation | 3 | Card-play budget; unused AP expires |
| Reaction token | 1 when opponent activates | 1 | At most one reaction per opposing activation |
| Read tokens | 1 at fight start | 2 | Spend to reveal the exact committed card and target in one slot |
| Momentum | 0 | 3 | Temporary combat resource generated by defined effects |
| Combo | 0 | 3 | Activation-only sequence counter; resets at start of own activation |
| Fatigue | 0 | 6 | Increases when an activation ends at 0 stamina; reduces recovery |
| Submission progress | 0 | 3 in baseline; **4 proposed** | At proposed threshold 4, attacker wins by submission |

**Recovery formula currently in the measured baseline:** `1 + floor((Cardio - 1) / 2)`, minimum 0. This returns 2 for all four starter profiles and contributes to the low observed GASSED rate.  
**Proposed v1.1 stamina tuning:** base recovery 1; add +1 at Cardio 5; cap 2 per own activation. Round break remains +3. This proposed change is not included in the measured report. Re-run all tests after implementation.

Fatigue reduces recovery by 1 at Fatigue 3 and again at Fatigue 5. At Fatigue 3, the fighter gains the `GASSED` label. `GASSED` is a stamina/fatigue state, not an empty-deck state.

### 3.3 AP and four-slot strip

**AP is not the number of slots.** They are separate constraints.

- The strip has four timing windows: Slot 1, Slot 2, Slot 3, Slot 4.
- A 1-AP card occupies one slot; a 2-AP card occupies two adjacent slots; a 3-AP card occupies three adjacent slots.
- Total AP spent in the activation cannot exceed 3.
- A player may leave a slot empty, use a 0-AP tell/hold, or use an eligible 0-AP setup/reaction marker where permitted.
- No more than one card can begin in a slot. Two-AP cards reserve two adjacent slots and cannot be interrupted between those slots unless their definition explicitly allows it.
- All cards pay both AP and stamina costs, unless the card is a reaction or explicitly free.

The four slots create timing and bluff space; the 3 AP cap controls action economy.

### 3.4 Positions and ranges

Ranges:

- `LONG`
- `MID`
- `CLOSE`

Positions:

- `STANDING`
- `CLINCH`
- `KNOCKDOWN`
- `OPEN_GUARD`
- `CLOSED_GUARD`
- `HALF_GUARD`
- `SIDE_CONTROL`
- `MOUNT`
- `BACK_CONTROL`

Every card definition states legal positions, legal range, AP cost, stamina cost, target zone, timing and effect. Illegal cards are disabled in the hand UI and rejected by the rules resolver.

### 3.5 Targets

Strikes target one of:

- Head
- Body
- Legs

The attacker chooses target before confirming the card. The UI displays the hit and critical chance for that target. The defender does not see the target until the card resolves or a Read token reveals it.

### 3.6 Strike resolution

1. Validate card, range, position, AP, stamina and target.
2. Spend costs.
3. Reveal the slot's public tell (`ATTACK` or `NO ATTACK`).
4. Give defender the reaction/read window.
5. Resolve any reaction contest.
6. Roll hit using the displayed hit probability.
7. On hit, roll critical using the displayed critical probability.
8. Calculate raw damage and mitigation.
9. Apply zone health loss.
10. Apply knockdown/TKO/KO state checks.
11. Resolve triggered effects in the global timing order.
12. Move the card to discard, cooldown or exhaust zone.

### 3.7 Visible probability model

This is the recommended v1.1 chance model. It is seeded, reproducible and has no hidden accuracy modifiers.

Let:

- `AttackScore = CardAccuracy + FighterAccuracy + floor((Speed - 3) / 2) + situational modifiers`
- `DefenseScore = FighterDefense + floor((Defense - 3) / 2) + guard/position modifiers`
- `HitChance = clamp(68 + 7 * (AttackScore - DefenseScore), 35, 90)`
- `CritChance = clamp(5 + 2 * max(0, Accuracy - 2) + 2 * Combo + CardCritBonus, 5, 25)`

Numbers are percentages. The player sees exact hit% and crit% after choosing card and target and before committing. The seeded roll is `1..100`; roll <= displayed chance succeeds. Replays use the same match seed and action log.

Critical hit adds +2 damage in the baseline. A `Guaranteed Critical` status means the next strike **that lands** is critical; it does not raise hit chance. The token is consumed on the next landed strike and expires at the end of the next activation if unused.

### 3.8 Worked expected-damage example

Pressure Boxer (Accuracy 4, Speed 4, Power 4) attacks a neutral Defense 3 target. `pmod(4)=0`, `pmod(3)=0`.

| Card | Hit | Crit | Base damage | Expected damage per attempt |
|---|---:|---:|---:|---:|
| Jab | 82% | 9% | 2 | 1.80 |
| Cross | 82% | 10% | 3 | 2.13 |
| Hook | 75% | 11% | 3 | 2.42 |
| **Three-card mean** | — | — | — | **2.12** |

Formula: `ExpectedDamage = HitChance * (BaseDamage + 2 * CritChance)` using probabilities as decimals.

- Three 1-AP attack opportunities: `3 * 2.12 = 6.35` expected head damage before defence.
- A correct High Guard with 4 mitigation prevents approximately 2.06 expected damage from one card in this example (crit spill-through is included).
- If the defender selects the right reaction 60% of the time, expected prevention is `2.06 * 0.60 = 1.24`.
- Three-attack activation after that reaction assumption: `6.35 - 1.24 = 5.11` expected damage.
- With a fully informed correct reaction: `6.35 - 2.06 = 4.29` expected damage.

These are worked examples for the stated stats and cards, not a population-wide average. Range, guard, reaction type, card costs and target zone change the result.

### 3.9 Why Head = 18

The three-card mean above is 2.12 expected damage per attempt.

- 18 head health / 2.12 = **8.5 clean expected-damage attempts**.
- At 80% effective hit probability, this is about **10.6 attempts** without defence.
- With a one-reaction-per-activation defender who correctly responds about 60% of the time, the worked model estimates about **1.58 net head damage per sustainable activation** (1.33 attacks/activation × 2.12 expected damage, less 1.24 expected defensive prevention). `18 / 1.58 = 11.4 activations`.
- A fighter receives 4 activations per round. That puts a competent head-pressure route near the end of round 3, while a weak read, critical sequence or knockdown can finish earlier.

Head 18 is therefore a pacing target, not a sacred value. It must be retested after the proposed stamina and read changes.

### 3.10 Knockdown is not a takedown

A head strike that deals at least 5 damage in one hit may cause `KNOCKDOWN` if the target is standing. It does **not** automatically move both fighters into `OPEN_GUARD`.

- `KNOCKDOWN` is a separate state.
- On the downed fighter's next activation, choose `Technical Stand-Up` (1 AP, 1 stamina) or a legal scramble/guard action.
- The attacker may spend AP on a `Follow Down` card to enter top position; otherwise the fighter can retreat to standing range.
- Ground strikes are illegal until a valid ground position exists.
- A striker-v-striker fight therefore does not become an accidental grappling fight every time a knockdown occurs.
- A follow-down must be explicit, contested and visible; no automatic OPEN_GUARD transition.

### 3.11 Grappling, submissions and escapes

- Takedown cards use a visible success chance based on card control, wrestling, power modifier, opponent wrestling and defense.
- Successful takedown establishes top/bottom position and awards no passive control points.
- Passing, advancing, damaging, or building submission progress are separate actions.
- Submission progress is a 0–4 track in proposed v1.1. The submitter must successfully resolve progress actions until 4. A successful escape reaction removes 1 progress; a full positional escape clears all progress and resets the position.
- Submissions display exact success chance before confirmation.
- Submission defence can be used once per opposing activation, like any other reaction. A Read reveals whether the hidden threat is an arm/neck/leg submission.

### 3.12 Referee stand-up / anti-stall

There are no passive points for simply holding top position.

A top fighter must make meaningful progress. `MeaningfulGroundAction` is one of:

- landed ground strike causing damage;
- successful positional advance;
- successful submission progress;
- successful back-control transition.

If the top fighter completes **two consecutive own activations** without a meaningful ground action, the referee stands both fighters up at CLOSE range, clears submission progress and gives the former bottom fighter 1 momentum. The top fighter gets no passive control score during those stalled activations.

Takedown, positional advance and submission progress score only when they actually resolve. This prevents a wrestling player from farming judge points through inactive top control.

### 3.13 Round scoring and decision

Three judges use profiles that weight effective damage, positional progress and submission threat differently. The base scorecard per round:

| Event | Base points |
|---|---:|
| Every 3 effective damage (rounded down by zone for each round) | 1 |
| Knockdown | 3 |
| Successful takedown with control established | 2 |
| Successful positional advance | 1 |
| Submission progress | 2 |
| Passive top control | 0 |
| Failed takedown / blocked attack | 0 |

Judge profiles:

- **Striker judge:** effective damage x1.25, knockdown x1.25, positional/submission points x0.75.
- **Grappler judge:** effective damage x0.85, positional/submission points x1.25, knockdown x1.0.
- **Balanced judge:** all base weights x1.0.

Each judge awards 10-9 by round: higher score receives 10, lower receives 9; tied round is 10-10. A 10-8 round requires a knockdown or a score margin of at least 6. Fight decision is the sum of all three judges after 3 rounds. This scoring proposal requires a replayable scorecard and playtest audit.

## 4. Hidden information: make Reads matter

### 4.1 Commitment model

The attacker commits a four-slot activation plan face-down. The plan is immutable after reveal except where a named card permits cancellation.

The defender sees only:

- which slots contain a committed action;
- whether the slot publicly signals `ATTACK` or `NO ATTACK`;
- timing class: `FAST`, `STANDARD` or `SLOW`;
- the fighter's public stance/range and previously revealed patterns.

The defender does not initially see exact card ID, card family, target zone or exact chance.

### 4.2 Read token

- Start fight with 1 Read.
- At each round break, gain 1 Read up to 2.
- Spend 1 Read to reveal one slot's exact card, family, target zone and current hit/crit odds before committing a reaction.
- Read does not itself block or reduce an attack.
- A player may hold a Read instead of reacting; this is a real choice.
- Boss pattern observation may grant a one-time extra Read as a reward, but no boss provides unlimited free reveals.

### 4.3 Reactions

- Defender receives one Reaction token for each opposing activation.
- Defender may commit one reaction card against one slot.
- Reaction cards use 0 AP and consume the Reaction token; their printed stamina cost is 0 for v1.1 so defensive card access/hand management, not stamina double-taxing, controls use.
- If defender has no legal reaction in hand, token expires unused.
- A blind reaction displays an estimated chance band; after a Read, it displays exact contest odds.
- Reaction resolution: `FULL`, `PARTIAL` or `FAIL`.
- `FULL` fully stops the relevant effect where the reaction definition allows it.
- `PARTIAL` reduces damage/control or submission progress by the printed amount.
- `FAIL` consumes the reaction card and token but does not stop the action.

Contest odds: `FullChance = clamp(50 + 10 * ReactionMargin, 10, 90)`; `PartialChance = 20%`; `FailChance = 100 - FullChance - PartialChance`. Reaction margin is reaction score minus attack score, with FAST attacks reducing defence score by 1 and SLOW attacks increasing it by 1. The displayed probabilities must sum to 100.

### 4.4 Feints

A Feint is an `ATTACK` tell with no damage. It has a real cost (1 AP and 1 stamina) and is resolved as a slot.

- If the defender reacts to a feint, the reaction is consumed and the attacker gains 1 Momentum.
- If the defender Reads the slot, the revealed card is `FEINT`; the defender may decline to react.
- If the defender ignores the feint, the feinter gains `EXPOSED` on the next real strike: +1 hit score, once, then consumed.
- Feint effect expires at the end of the current activation if unused.
- A feint cannot directly generate a critical hit or submission progress.

### 4.5 What a strong player predicts

A strong player learns slot-specific patterns and context, not a universal counter table. Example:

- The opponent uses slot 1 movement/feint in 4 of the last 5 activations.
- When the opponent is at CLOSE range, slot 2 is a Hook 3 of 4 times; at MID range, slot 2 is a body jab 3 of 4 times.
- After a failed takedown, the Chain Wrestler's next action is another shot in 3 of 4 observed sequences.
- Boss Mara's submission threat appears after she wins a guard-pull contest, not before.

Good player: uses Read on the one slot where the decision changes, then holds a reaction for the likely follow-up or baits a known sequence.  
Weak player: spends the one reaction token on the first `ATTACK` marker every time, or always guards the head, or reacts to every feint tell.  
The AI and combat log must expose enough past revealed data for pattern learning without exposing the current hidden slot.

## 5. Deck construction and card rules

### 5.1 Card object fields

Every card is data-driven and must include:

`id, name, rarity, type, family, tags, ap_cost, stamina_cost, cooldown, legal_ranges, legal_positions, target_zones, hit_bonus, crit_bonus, base_damage, effect_id, trigger, duration, exhaust, once_per_activation, upgrade_path, text, ai_value_tags`.

- IDs are stable and never reused.
- `effect_id` references an allow-listed effect handler; arbitrary script execution is forbidden.
- Effects are idempotent where possible and execute only at a named timing window.
- A card may have no effect handler if it is a basic attack with direct numeric fields.

### 5.2 Card zones

- Draw pile
- Hand
- Discard pile
- Cooldown queue
- Exhaust pile
- In-play/committed slots

A card returns to discard after resolution unless its cooldown is positive or it exhausts. Cooldown ticks at the start of its owner's activation. Exhaust cards cannot be recycled during the current fight unless a specific named effect says otherwise.

### 5.3 Copy and deck limits

- Run deck starts at 20.
- Minimum 16; maximum 24.
- Maximum 2 copies per non-basic card unless the card explicitly has `COPY_LIMIT:3`.
- Starter basics are defined in the starter deck data and may be removed only at a named removal node.
- No infinite loop: a card returned from discard to hand cannot be replayed in the same activation; a returned card has `RECYCLED_THIS_FIGHT` until the next round and a once-per-card-instance trigger ID.
- Upgrades per card: maximum 2 per run.

### 5.4 Rarity and draft rates

Standard three-card draft pool:

- Common 70% of offers
- Uncommon 25%
- Rare 5%

At each boss reward, at least one of the three offers is Rare or a boss-specific relic. Duplicate rare build-around offers are suppressed while the same build-around is already in the run deck. These are initial tuning values.

## 6. Eight deck archetypes and build-around rares

Every archetype must include an engine card, an execution line and at least two viable counters. Rare effects use timing/once-per-activation limits to prevent infinite combos.

| Archetype | Build-around rare | Example combo line | Counter |
|---|---|---|---|
| Pressure Boxing | **Pressure Wave** — after two landed punches in one activation, next punch gets +2 hit score and +1 damage; once/activation | Shoulder Feint → Jab → Cross → Hook; convert pressure into a head/body finish | Slip/Parry, leg kicks, range reset, takedown entries |
| Counter Striker | **Perfect Read** — after a successful Read + reaction, return one reaction from discard to hand; once/round | Read slot → Slip/Parry → Counter Cross → draw 1 | Feints, slow multi-zone attacks, non-attack setups |
| Range Kickboxing | **Longline Trap** — a landed Teep makes the next kick +1 range and +1 hit score | Teep → reset distance → Low Kick → Roundhouse | Cage cut, clinch entry, takedown chain, check kick |
| Body Attrition | **Rib Tax** — after 3 body damage in a round, opponent's next stamina recovery -1 | Body Jab → Body Cross → Clinch Knee → exploit reduced recovery | High Guard/body frame, movement, early head pressure |
| Chain Wrestling | **Ride Clock** — successful takedown grants one free positional advance attempt; only once/fight | Step In → Double Leg → Guard Pass → Ground Pound | Sprawl, underhook frame, technical stand-up, anti-stall referee |
| Guard Submission | **Chain Lock** — first successful submission progress each round adds +1 extra progress, once/round | Pull Guard / Takedown → Armbar → Triangle → finish at 4 | Posture/stand-up, submission Read, progress-reducing escape |
| Leg Kick Disruptor | **Chop Down** — two landed leg attacks reduce opponent's next movement card by 1 AP? No: reduce its hit score by 2 for one activation | Low Kick → Teep → Low Kick → body/head switch | Check Kick, takedown, range pressure |
| MMA Switch-Hitter | **Switch Stance** — alternating strike and grappling family within one activation grants next card -1 stamina, once/activation | Jab → Level Change → Single Leg → Ground Strike | Specialist counters, forced range change, resource denial |

**Required owner-requested mechanics:**

- **Card back to hand:** `Second Wind` (Rare, 1 AP, 1 stamina): choose one non-exhaust card in discard and return it to hand. It cannot be played again in this activation; it is marked `RECYCLED_THIS_FIGHT` until the next round. No cooldown is reset by this effect unless a card says so.
- **Extra draw:** `Read the Tape` (Uncommon, 1 AP, 1 stamina): after the second landed attack in an activation, draw 2 cards. Once per activation. Bonus draw cap is 2 per activation, including all effects.
- **Sure crit:** `Perfect Window` (Rare, 1 AP, 1 stamina): next strike that lands in the next two slots is a critical hit. It does not increase hit%. One token only; expires after the next activation.

## 7. Run reward systems

### 7.1 Between-fight route node

After each fight, the player sees two route choices from:

- Recovery bench
- Card shop
- Coach scouting
- Training dummy (upgrade/remove/transform)
- Purse bonus
- Injury treatment

The node set is seeded with the run. The same seed gives the same route/reward sequence for replay/testing.

### 7.2 Injury system

- Injury triggers only on specified boss events, knockdowns or a loss; it is not a random permanent stat penalty.
- Minor injury: one named restriction for the next fight (e.g. first kick costs +1 stamina) and is removable at Recovery Bench.
- Maximum 2 active injuries.
- No injury persists outside a run.
- Recovery nodes can remove one injury or restore 4 zone health; no full heal by default.

### 7.3 Run relics / boons

- Maximum 3 active relics per run.
- Relics change tactical rules (e.g. first Feint each fight costs 0 stamina; once per fight draw an extra card after takedown defence), never give permanent raw stat bonuses between runs.
- A relic cannot trigger more than once per activation unless explicitly stated.
- Relics are lost when the run ends.

## 8. Four named fixed bosses (Q-427)

Bosses are fixed identities with learnable sequences. Two different bosses appear per run: one at Fight 3 and one at Fight 6.

### 8.1 Mara “The Locksmith” Vale — BJJ / Guard Hunter

- **Pattern:** slot 1 clinch-entry tell; slot 2 guard pull or takedown; when bottom guard is established, she prefers Armbar on the next attack slot, then Triangle if Armbar progress is defended.
- **Twist:** her first submission progress each fight is not removed by a `PARTIAL` reaction; only a `FULL` escape removes it. Full escape/stand-up still resets the position.
- **Telegraphs:** `CLINCH`, `GUARD`, `SUBMISSION`; exact card/target still hidden until Read.
- **Lesson from losing:** defend the guard entry instead of saving every reaction for the final choke; spend Read when she transitions from position to submission.
- **Counters:** long-range damage, deny clinch, stand up immediately, hold Read for her first submission attempt.

### 8.2 Dario “The Wall” Kovač — Freestyle Wrestling

- **Pattern:** closes range, shows level-change tell, chains Single Leg → Double Leg after a defended first shot; on top he advances before ground striking.
- **Twist:** once per round, a defended takedown does not end his chain; his next takedown costs -1 stamina but still pays AP and can be reacted to. This is shown as a `CHAIN` marker.
- **Telegraphs:** `LEVEL CHANGE`, `CHAIN`, `TOP ADVANCE`.
- **Lesson from losing:** do not spend the only reaction on the first shot automatically; use Read to identify whether the next slot is the chain attempt or a reset.
- **Counters:** underhook frame, sprawl, range management, deny second shot, quick technical stand-up.

### 8.3 Ivo “The Metronome” Petrić — Counter Boxing

- **Pattern:** repeats slot 1 feint / slot 2 jab-cross; changes target zone after the player repeats the same guard twice.
- **Twist:** first feint in each activation is a perfect `ATTACK` tell and grants him +1 Exposed if the defender reacts; Reading reveals FEINT and prevents the bait bonus.
- **Telegraphs:** `FAST HANDS`, `FEINT`, `CROSS`.
- **Lesson from losing:** do not react to every attack marker; read slot timing and break the repeated guard pattern.
- **Counters:** feint-aware Read, body/leg variation, slow kick attacks, attack after his reaction token is consumed.

### 8.4 Amara “The Storm” Okoye — Muay Thai / Switch Kicker (final boss)

- **Pattern:** Low Kick → Teep/Clinch Knee → high kick or elbow depending on range; target changes after each successful defence.
- **Twist:** once per round, she adapts target zone to the player's previous successful guard (head guard → body/legs next; leg check → head/body next). This adaptation is deterministic and visible in the history log.
- **Telegraphs:** `LOW LINE`, `CLINCH`, `SWITCH HIGH`.
- **Lesson from losing:** stop repeating one defensive choice; vary reaction families and use Read after the target-adaptation trigger.
- **Counters:** maintain range, check leg attacks, avoid repetitive guard, punish slow high kick with movement/counter.

Boss difficulty must come from pattern logic and one twist, not from unexplained +50% health. Boss actions are scripted with explicit legal cards and may be replayed with the same seed.

## 9. Persistent progression and Fight Camp economy (Q-428)

### 9.1 Two currencies

1. **Gym Credits:** persistent between runs; used for facilities and coach contracts.
2. **Corner Cash:** temporary within a run; used for run shops and recovery. No direct purchases with real money.

### 9.2 Fight purse / Gym Credit rewards

| Fight type | Win | Loss/participation | Finish bonus |
|---|---:|---:|---:|
| Standard | 70 | 40 | +10 for KO/TKO/submission |
| Elite | 100 | 55 | +10 |
| Mid-boss | 180 | 90 | +15 |
| Final boss | 220 | 110 | +20 |
| Full run clear | +200 | — | one-time clear bonus |

A representative full-clear run with 2 standard, 2 elite and 2 bosses pays approximately 940–1,020 Gym Credits depending on finishes. Losing early still pays participation rewards. No repeatable fight can be farmed without consuming a run; boss rematch training rewards XP only, not Gym Credits.

### 9.3 Corner Cash rewards and cap

| Fight | Cash earned |
|---|---:|
| Standard win/loss | 12 / 8 |
| Elite win/loss | 18 / 12 |
| Boss win/loss | 25 / 15 |
| Final boss win/loss | 35 / 20 |
| Finish bonus | +3 |

- Wallet cap: **120 Corner Cash**.
- Corner Cash does not carry into the next run.
- At run end, leftover cash converts at 10:1 to Gym Credits, capped at 10 bonus credits.
- Shop: Common card 12; Uncommon 18; Rare 24; Upgrade 20; Remove 35; Heal 4 zone health 15 (maximum 2 purchases/run); Reroll 8 (maximum 2/run).

### 9.4 Coach contracts

One active coach per run by default; Coaches' Office level 3 unlocks two slots. Same coach cannot be hired twice in one run.

| Coach | Contract cost | Benefit per run | Limit |
|---|---:|---|---|
| Striking coach | 170 | First landed strike each fight gets +1 damage | 1 trigger/fight |
| Wrestling coach | 170 | First takedown attempt each fight gets +10 percentage points | 1 trigger/fight |
| BJJ coach | 170 | First submission attempt each fight gets +10 percentage points | 1 trigger/fight |
| Conditioning coach | 150 | Start each fight with +2 stamina (still capped at 10) | 1 trigger/fight |
| Film analyst | 150 | Reveals the boss's first telegraphed slot before the fight | Boss fights only |
| Cutman | 130 | Restores 4 health to one chosen zone between fights | 2 uses/run |

Coach bonuses reset between fights and expire when the run ends. They are run preparation choices, not permanent stat upgrades.

### 9.5 Fight Camp hub facilities

Five facilities; each has three levels. Cumulative maximum cost is 8,000 Gym Credits.

| Facility | L1 | L2 | L3 | Benefit |
|---|---:|---:|---:|---|
| Training Hall | 250 | 500 | 900 | L1: one card-draft reroll/run; L2: one free upgrade choice/run; L3: rare draft presents 4 choices instead of 3 once/run |
| Recovery Room | 250 | 500 | 900 | L1: heal 3 zone HP between fights; L2: heal 5; L3: heal 7 or remove one injury once/run |
| Film Room | 200 | 450 | 800 | L1: preview boss style; L2: reveal first attack family; L3: reveal two slot tendencies before boss fight |
| Coaches' Office | 300 | 550 | 950 | L1: unlock coach contracts; L2: coach fee -10%; L3: hire 2 different coaches/run |
| Sparring Gym | 200 | 450 | 800 | L1: unlock technique challenges; L2: one mastery training reroll/run; L3: one extra card upgrade choice/run |

Facility upgrades do not increase fighter Power, Accuracy, Health or other raw combat stats. They increase options and preparation. Maximum facility level is 3; no further sink exists in v1.1 until later content updates.

### 9.6 Permanent account and fighter progression

- Account Level: 1–50. XP for completed fights, bosses, achievements and first-time challenges. Levels unlock cosmetics, profile badges, challenge modifiers and deck slots, not base combat stats.
- Fighter Mastery: 1–10 per fighter. XP: standard fight completed +40; win +30; elite +20 bonus; boss defeated +50; full run clear +100. Unlocks alternate signature cards for the starting deck, art, victory animations and fighter lore. Alternate signatures are sidegrades, not strictly stronger versions.
- Card Mastery: tracked per card; unlocks frames, foil/visual treatments and card lore. No damage bonus from mastery.
- Steam achievements: career milestones, boss no-hit, all-discipline mastery, no-reaction win, submission defence, 3-zone strategy and full collection. Achievements do not grant combat stats.

### 9.7 Explicit progression caps

| Loop | Cap |
|---|---:|
| Career fights/run | 6 |
| Card draft decisions/run | 12 |
| Active cards in run deck | 24 max / 16 min |
| Card copies | 2 default |
| Upgrades/card/run | 2 |
| Relics/run | 3 |
| Coaches/run | 1 default; 2 at Coaches' Office L3; no duplicates |
| Corner Cash | 120 |
| Shop heal purchases | 2/run |
| Shop rerolls | 2/run |
| Active injuries | 2 |
| Facility levels | 3 each |
| Facility types | 5 |
| Fighter mastery | 10 each |
| Account level | 50 |

### 9.8 Economy loop

```text
Fight rewards -> Gym Credits + Corner Cash + XP
Corner Cash -> run shop (cards / upgrades / remove / heal / reroll) -> reset at run end
Gym Credits -> facility upgrades / one-run coach contracts -> more run choices, not raw stats
XP -> account level / fighter mastery / card mastery -> cosmetics, sidegrades, challenges
Run clear -> +200 Gym Credits -> new seed / new route / new boss pair
```

A player who wins a full run earns roughly 940–1,020 Gym Credits. Full camp completion costs 8,000; target full facility completion is roughly 8–10 successful full clears, with losses still contributing. This gives long-term purpose without requiring a season pass or online economy.

## 10. Fourteen martial arts and the MMA combination system (S601)

A career fighter chooses **two disciplines** at creation: one primary and one secondary. Both signature cards enter the starting build; both edges and gaps apply. No player receives all 14 edges at once.

| Discipline | Starter card | Edge | Gap |
|---|---|---|---|
| Boxing | Jab | Second punch in a same-activation punch chain gets +1 hit score | Takedown defence reactions -1 contest score |
| Muay Thai | Clinch Knee | Knee/elbow cards at CLOSE or CLINCH gain +1 damage | Clinch escape cards cost +1 stamina |
| Dutch Kickboxing | Low Kick | Alternating hand/kick families gains +1 hit score on the second family | Sprawl contest -1 |
| Karate | Blitz Cross | First strike after a movement card gets +1 hit score | Clinch entry contest -1 |
| Taekwondo | Side Kick | Kicks at LONG gain +1 damage | CLOSE kicks suffer -1 hit score |
| Sanda | Catch-and-Sweep | A successful kick check grants +1 control to next throw | Bottom-position escape contest -1 |
| Freestyle Wrestling | Double Leg | First follow-up takedown after a defended shot costs -1 stamina | Leg-kick defence -1 |
| Greco-Roman Wrestling | Bodylock Throw | Clinch throws gain +1 control | Leg-kick defence -1 |
| Judo | Foot Sweep | Successful clinch trip grants +1 positional advance score | LONG-range takedown entries -1 contest |
| Sambo | Leg-Lock Entry | First successful leg-lock progress each fight gains +1 progress | Strike reactions -1 contest |
| Brazilian Jiu-Jitsu | Armbar | First bottom-position submission attempt each round gains +1 control | Technical Stand-Up costs +1 stamina |
| Catch Wrestling | Cradle Pin | Successful top pin transition grants +1 positional score | Bottom guard submission control -1 |
| Luta Livre | Heel Hook | Successful leg-lock progress has +1 submission control | Clinch defence -1 contest |
| Shoot Wrestling | Catch-to-Shot | Alternating strike then takedown family reduces next takedown stamina cost by 1 | LONG-range strikes cost +1 stamina |

### MMA = the sum of two chosen arts

- Choose two arts, one primary and one secondary.
- Add both signature cards to the starter pool.
- Apply both edges and both gaps, with each edge limited to one trigger per activation/fight as its table states.
- Shared MMA fundamentals (Jab, Cross, High Guard, Slip, Sprawl, Step In, Reset Distance, Recover Breath) remain available to all fighters.
- Career drafts may add cards from either chosen art and the neutral MMA pool.
- This makes MMA hybridisation a controlled two-style sum, not a stack of all 14 bonuses.

## 11. Four starter fighters: baseline profiles

| Fighter | Power | Speed | Accuracy | Wrestling | Grappling | Defence | Cardio | Composure | Identity |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| Pressure Boxer | 4 | 4 | 4 | 2 | 1 | 3 | 3 | 3 | Close-range punch chains |
| Range Kickboxer | 4 | 4 | 3 | 2 | 2 | 3 | 4 | 3 | Long-range kicks and distance control |
| Chain Wrestler | 3 | 3 | 3 | 5 | 3 | 4 | 4 | 3 | Repeat takedowns and top progression |
| BJJ Technician | 2 | 3 | 3 | 3 | 5 | 4 | 4 | 4 | Guard entries and submissions |

Attribute range is 1–5. `pmod(x) = floor((x-3)/2)`. Attribute values are not multiplied directly into damage unless the named formula says so.

## 12. Simulation results: measured baseline

### 12.1 Reproduction

```bash
python sim/reference_sim.py --n 2000 --fixed-n 500 --seed 427
```

- 2,000 simulated fights per ordered starter matchup (12 ordered matchups; 24,000 total).
- Fixed-plan test: 500 fights per fixed-vs-smart ordered pairing (12 matchups; 6,000 total).
- First-activator audit: 1,000 paired matches per selected matchup (4,000 total).
- Activity/stamina audit: 1,000 fighter-match observations.
- Results are in `sim/simulation_report.json` and CSV summaries in `qa/`.

### 12.2 Unordered matchup win rates

Reverse-order samples are pooled. Percentages are fighter win rates out of all 4,000 games, so each row includes draws.

| Pairing | First-listed fighter wins | Second-listed fighter wins | Draw |
|---|---:|---:|---:|
| Pressure Boxer vs Range Kickboxer | 43.70% | 52.43% | 3.88% |
| Pressure Boxer vs Chain Wrestler | 70.40% | 24.10% | 5.50% |
| Pressure Boxer vs BJJ Technician | 53.78% | 43.15% | 3.08% |
| Range Kickboxer vs Chain Wrestler | 35.85% | 58.68% | 5.48% |
| Range Kickboxer vs BJJ Technician | 27.13% | 65.95% | 6.93% |
| Chain Wrestler vs BJJ Technician | 24.18% | 69.63% | 6.20% |

### 12.3 Round of finish and finish type by matchup

| Pairing | Round 1 | Round 2 | Round 3 | KO | TKO | Sub | Decision | Draw |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Pressure / Range | 0.10% | 0.88% | 99.03% | 4.62% | 0.05% | 0.00% | 91.45% | 3.88% |
| Pressure / Wrestler | 0.05% | 0.85% | 99.10% | 3.42% | 0.03% | 0.00% | 91.05% | 5.50% |
| Pressure / BJJ | 30.82% | 3.73% | 65.45% | 1.55% | 0.00% | 35.48% | 59.90% | 3.08% |
| Range / Wrestler | 0.00% | 0.03% | 99.97% | 0.10% | 0.00% | 0.00% | 94.42% | 5.48% |
| Range / BJJ | 29.05% | 2.90% | 68.05% | 0.00% | 0.00% | 33.58% | 59.50% | 6.93% |
| Wrestler / BJJ | 27.27% | 6.08% | 66.65% | 0.00% | 0.00% | 35.45% | 58.35% | 6.20% |

Across all 24,000 ordered-matchup fights:

- Round 1 finish: 14.55%
- Round 2 finish: 2.41%
- Round 3 finish/decision/draw: 83.04%
- KO: 1.62%
- TKO: 0.013% (3 / 24,000)
- Submission: 17.42%
- Decision: 75.78%
- Draw: 5.18%

### 12.4 Dumbest fixed-plan test

Fixed plan for every starter: use Jab then Cross in the first available slots, always target Head, do not react, do not Read, do not adapt. Smart bot uses the heuristic policy and available reactions.

| Fixed-plan fighter | Smart opponent | Fixed-plan wins | Smart wins | Draws |
|---|---|---:|---:|---:|
| Pressure Boxer | Range Kickboxer | 11.4% | 86.4% | 2.2% |
| Pressure Boxer | Chain Wrestler | 23.8% | 68.4% | 7.8% |
| Pressure Boxer | BJJ Technician | 35.6% | 58.2% | 6.2% |
| Range Kickboxer | Pressure Boxer | 1.2% | 98.0% | 0.8% |
| Range Kickboxer | Chain Wrestler | 4.2% | 93.6% | 2.2% |
| Range Kickboxer | BJJ Technician | 13.6% | 77.0% | 9.4% |
| Chain Wrestler | Pressure Boxer | 2.0% | 95.8% | 2.2% |
| Chain Wrestler | Range Kickboxer | 2.0% | 96.4% | 1.6% |
| Chain Wrestler | BJJ Technician | 16.2% | 76.2% | 7.6% |
| BJJ Technician | Pressure Boxer | 0.4% | 98.8% | 0.8% |
| BJJ Technician | Range Kickboxer | 0.2% | 99.0% | 0.8% |
| BJJ Technician | Chain Wrestler | 1.8% | 94.4% | 3.8% |

Fixed-plan mean: **9.37%**. Worst matchup: **35.6%**. No matchup exceeds 60%. This passes the requested ceiling. The low mean also indicates the smart bot may be too punishing or the fixed baseline too weak; test additional baseline policies (always attack, target-aware but no defence; always defend; random legal actions) before tuning difficulty.

### 12.5 First-activator and activity checks

Per-round initiative swaps; first fighter is balanced across paired samples.

| Pairing | First activator wins | Second activator wins | Draws |
|---|---:|---:|---:|
| Pressure / Range | 53.1% | 43.2% | 3.7% |
| Pressure / Wrestler | 48.1% | 45.2% | 6.7% |
| Range / BJJ | 56.1% | 37.2% | 6.7% |
| Wrestler / BJJ | 51.2% | 42.5% | 6.3% |

Pooled: first activator wins 52.1%, second activator 42.0%, draws 5.9%. Of decisive fights, first activator wins 55.4%. This is a warning, not an acceptable final result. Test an alternating initiative marker at every exchange pair or a seeded alternating round start and target <=53% of decisive outcomes for the first activator.

Activity test (1,000 fighter-match observations):

| Metric | Mean per fighter per fight |
|---|---:|
| Attack cards played | 4.42 |
| Landed attacks | 2.81 |
| Damage | 8.48 |
| Reaction cards spent | 1.99 |
| Successful reactions | 0.65 |
| Empty-draw events | 0.000 |
| End-of-activation zero-stamina events | 0.005 |

The baseline AI uses too few attack cards; the stamina system is not yet a brake. These measurements must not be hidden by quoting the healthier worked-damage example above.

### 12.6 Baseline diagnosis and required corrections

The reference baseline fails the parity and finish-rate gates:

- Four of six unordered matchups are outside a 45–55% win range; three exceed a 60% dominant-side win share.
- BJJ has a 65.95% win rate against Range and 69.63% against Chain Wrestler.
- Pressure Boxer has a 70.40% win rate against Chain Wrestler.
- Decision is 75.78%; TKO is essentially absent.
- The policy bot averages 4.42 attack cards per fighter per fight and almost never reaches zero stamina.

Candidate changes to simulate next (do not hand-tune without rerunning):

1. BJJ: change submission finish threshold from 3 to 4; reduce unopposed progress chance by 8 percentage points; make a successful full escape remove all progress; do not guarantee Pull Guard and Armbar in the same opening hand.
2. Chain Wrestler: increase value of advancing/ground strike after a takedown; ensure a takedown gives one clear top follow-up window; maintain reaction counterplay.
3. Pressure Boxer vs wrestler: pressure AI currently overvalues head/body strikes and undervalues defending the chain. Add the Wrestler's second-shot chain as a visible, strong action and run a no-omniscience bot.
4. Range Kickboxer: add two anti-entry options to starter/deck pool (`Frame & Circle`, `Intercept Teep`) and make their target/zone matchups explicit.
5. TKO: create an explicit body/leg exhaustion track and add meaningful target-specific attacks; current model almost never reaches 0 body/legs.
6. Initiative: make first action order alternate within round exchange pairs or test another initiative compensation system.
7. Stamina: implement proposed lower recovery; increase attack/defence trade-offs; test aggressive and defensive policies, not just the current heuristic.

**No balance correction is considered accepted until the revised simulator is re-run at 2,000+ samples per ordered matchup and every parity target passes.**

## 13. Striking vs grappling parity acceptance targets

The design target is not identical playstyle, but comparable expected match win rate with counterplay in both directions.

- Every starter pair: 45–55% win share for each fighter, draws reported separately.
- No fighter >60% against any starter after at least 2,000 samples per ordered pairing.
- Striker-first vs grappler-first aggregate: 47–53% win share across a balanced matchup matrix.
- Grappling actions score only on completed progress; passive control scores 0.
- Ref stand-up triggers after two consecutive top activations without progress.
- No submission loop can prevent a legal escape forever.
- A ground position must be escapable with at least one legal, visible response unless a specific temporary lockout is explicitly in effect.

Current measured baseline does **not** pass these targets.

## 14. Interface contract: fit two four-slot strips and target clicks

### 14.1 Screen layout

- Top strip: opponent's four slots; unrevealed committed slots appear as `?` with `ATTACK`/`NO ATTACK` tell and timing class only.
- Bottom strip: player's four slots; own card identity/target/odds visible before commit.
- Centre: opponent fighter silhouette/zone hitboxes; clicking Head, Body or Legs chooses the strike target.
- Left panel: player health by zone, stamina, fatigue/GASSED, momentum, combo, submission progress, AP remaining, Read tokens, Reaction token.
- Right panel: opponent public health by zone, stance/range/position, revealed history, visible statuses and known boss tell patterns.
- Bottom hand: five-card hand with card art/name; AP cost, stamina cost, cooldown, legality, target zones, hit%, crit%, and effect summary.
- A dedicated reaction drawer opens during the defender window; legal reactions show exact odds after Read, estimated bands before Read.

### 14.2 What each element shows at each moment

| Moment | Player strip | Opponent strip | Hand / reaction | Odds |
|---|---|---|---|---|
| Plan selection | Empty 4 slots; player drags/cards into slots | Prior revealed history only | Player hand with card costs and target picker | Exact own hit/crit for selected target |
| Commit | Own slots show exact cards and targets | All committed slots become `?`; attack/no-attack + timing visible | Hand disabled for committed cards | Defender sees chance bands from public information |
| Read window | Own plan locked | One selected opponent slot reveals exact card/family/target | Reaction options selectable; one token | Exact full/partial/fail response probabilities after Read |
| Resolution | Resolved slots show spent card/marker | Current slot reveals exact action on resolution | Reaction consumed or retained; card zones update | Actual roll shown alongside displayed odds |
| Activation end | Strip clears after log entry | Revealed slot history retained in combat log | Draw 1; reset AP next own activation | Odds record retained for replay |

### 14.3 UI rules

- No hover-only critical information; controller users need a focus panel.
- Colour is never the only indicator for zone or probability.
- Odds must show as `Hit 82% / Crit 9%`, not a colour-only gauge.
- Invalid card reason is explicit (`Out of range`, `Need TOP`, `Not enough stamina`, `AP cap`).
- All slot reveal and reaction windows are pausable in single-player.

## 15. AI specification

### 15.1 Difficulty layers

- **Rookie:** legal actions; attacks highest visible expected value; uses obvious defence; does not infer deep slot history.
- **Contender:** estimates target/family from revealed history; spends Reads on high-impact slots; manages stamina and cooldowns.
- **Veteran:** models player tendencies by slot/range/previous defence; uses feints; builds two-action plans; adapts target zones.
- **Boss:** deterministic script with one stated twist, not perfect hidden knowledge. Boss scripts can be learnt and countered.

### 15.2 AI fairness

- AI may read only public information plus its own hand and legal hidden variables allowed by its difficulty.
- No AI can inspect player hand or unrevealed player slot content.
- All decisions log `candidate actions`, score terms, and chosen action in debug builds.
- Fixed-plan benchmark must remain <=60% win rate against a smart bot for all four starter fighters.
- Smart bot must not be unbeatable: random-legal and suboptimal-but-reasonable player policies must have measurable win opportunities.

## 16. Single-player modes and long-term content

- Career: standard six-fight runs with seeded route/boss selection.
- Training Lab: no rewards; choose both fighters, decks, seed, health, stamina and position to test interactions.
- Boss Rematches: replay any unlocked boss with selectable difficulty modifiers; XP only, no Gym Credit farming.
- Challenge Contracts: offline curated conditions (e.g. no reactions, leg-only damage, no card upgrades, low-stamina start); one-time completion reward and score.
- Endless Gauntlet: post-clear optional mode; every three fights add a modifier, run ends on loss; rewards cosmetic/XP only and is not required for camp completion.
- Collection: cards, card mastery cosmetics, fighter biographies, art unlocks and combat records.
- Steam achievements: local progression milestones; achievements do not grant combat power.

## 17. Save, replay, telemetry and implementation architecture

### 17.1 Deterministic core

The combat engine must be headless and independent from rendering.

Core input: `MatchState + PlayerCommand + RNGSeed`.  
Core output: `NewMatchState + EventList + OddsSnapshot + ValidationErrors`.

Same state, command and seed must produce byte-equivalent event sequences. The renderer never mutates fight state directly.

### 17.2 Modules

1. `CombatState`: fighter state, card zones, position, range, rounds, initiative, RNG state.
2. `RulesValidator`: legality, resource limits, card requirements.
3. `CommitmentResolver`: hidden slots and reveal data.
4. `ProbabilityService`: hit/crit/contest calculations and UI odds snapshots.
5. `EffectResolver`: allow-listed card effects and timing windows.
6. `DamageResolver`: damage zones, knockdown, KO/TKO.
7. `GrappleResolver`: clinch, takedown, positions, escapes and submissions.
8. `JudgingResolver`: three judges and round totals.
9. `DeckResolver`: draw/discard/cooldown/exhaust/upgrade/recycle.
10. `RunDirector`: map, fights, rewards, boss selection, run seed.
11. `ProgressionService`: Gym Credits, XP, mastery, hub facility costs and unlocks.
12. `AIPlanner`: difficulty-specific action planning.
13. `ReplayService`: command/event log, seed and playback.
14. `SaveService`: versioned save schema and migrations.

### 17.3 Event ordering

Global order for simultaneous triggers:

1. Mandatory state checks (KO/TKO/Submission success).
2. Card-local `ON_RESOLVE` effects.
3. `ON_HIT` / `ON_MISS` effects.
4. Defender reaction effects.
5. Attacker combo/momentum triggers.
6. Status duration decrement.
7. Card zone movement/cooldown/exhaust.
8. Activation cleanup.

Effects are queued; event resolution is FIFO by `trigger_priority`, then active fighter, then card ID lexicographically as deterministic tie-break. An effect cannot recursively enqueue itself without a declared recursion limit; max 8 nested effect events per card resolution.

### 17.4 Data ownership

- Card/fighter/boss/economy/martial-art data is JSON or engine-native resource data.
- Rules formulas live in tested code, not copied into individual cards.
- Card effect text is generated from structured fields wherever possible.
- Each data object has `schema_version` and stable `id`.

### 17.5 Save schema

Persist:

- account XP/level;
- Gym Credits;
- facility levels;
- fighter mastery and unlocks;
- card mastery and cosmetics;
- achievement flags;
- settings;
- current run state, seed and command log if save-mid-run is enabled.

Run state save must be atomic. Keep one rolling backup and validate before load. Save migrations are versioned and tested with old fixture files.

## 18. Acceptance-test suite

The machine-readable version is `qa/acceptance_tests.json`. Minimum tests:

1. 3 AP cannot be exceeded.
2. A 2-AP card occupies two adjacent slots.
3. Four slots exist even when one is blank.
4. Illegal range card is rejected.
5. Illegal position card is rejected.
6. Stamina below cost rejects card.
7. Hit chance clamps to 35–90.
8. Crit chance clamps to 5–25.
9. Displayed odds equal resolver probabilities.
10. Same seed/state/command produces same event log.
11. Read reveals one slot only.
12. Read does not consume Reaction token.
13. Reaction token limits to one response per opponent activation.
14. Feint advertises ATTACK and has no direct damage.
15. Reacting to Feint consumes reaction and grants Momentum.
16. Reading Feint reveals it before response.
17. Guaranteed Crit does not guarantee Hit.
18. Second Wind cannot recycle and replay a card in the same activation.
19. Bonus draw cap is 2 per activation.
20. Deck is capped at 24 and floored at 16.
21. Copy limit defaults to 2.
22. Knockdown enters KNOCKDOWN, not OPEN_GUARD.
23. Technical Stand-Up can return to STANDING.
24. Ground strikes require a ground position.
25. Submission reaches threshold 4 in proposed rules.
26. Full escape clears submission progress.
27. Two stalled top activations trigger referee stand-up.
28. Passive top control adds 0 points.
29. KO at head 0.
30. TKO at body or legs 0.
31. Judge totals are reproducible and ties are handled.
32. Two different bosses appear per run; no duplicate boss.
33. Twelve draft choices are offered per run.
34. Run deck size never exceeds 24.
35. Corner Cash never exceeds 120.
36. Coach slot cap respects facility level.
37. Facility cannot exceed level 3.
38. Fighter mastery cannot exceed level 10.
39. Account level cannot exceed 50.
40. Career clear pays one clear bonus only.
41. Boss rematches do not award Gym Credits.
42. Fixed-plan win rate <=60% versus each smart archetype.
43. Starter pair win rates remain in 45–55% target band after 2,000 samples.
44. First-activator decisive win share <=53% target.
45. Striker-first and grappling-first aggregate win shares remain 47–53%.
46. No zero-damage / no-progress top-control loop can persist indefinitely.
47. Save-load round trip preserves state and RNG.
48. Save migration can load last release fixture.
49. AI cannot inspect unrevealed player card identity or target.
50. Odds snapshot is present for every selectable offensive option.

## 19. Build order

### Milestone A — Headless combat (first)

- State model, AP, stamina, cards, four slots, range/position, visible hit/crit odds, reaction/read, damage, KO/TKO, knockdown, grappling, submission, judging, RNG/replay.
- Pass tests 1–31 and 46–50.

### Milestone B — Baseline balance lab

- Four starter fighters/decks; smart bot; fixed-plan bot; batch simulation CLI; report CSV/JSON; 2,000+ samples per ordered pairing.
- Pass matchup, fixed-plan and initiative target gates before campaign content is balanced.

### Milestone C — Career run

- Run director, six-fight structure, route/rewards, two drafts per fight, shops, injuries, relics, four bosses.

### Milestone D — Persistent progression

- Gym Credits, purse, coaches, camp facilities, account/fighter/card mastery, achievements, unlocks and save migrations.

### Milestone E — UI and Steam integration

- Two strips, target click zones, odds, reaction/read UI, combat log, controller support, Steam achievements/Cloud, settings and accessibility.

### Milestone F — Content and polish

- 14 disciplines, eight archetypes, card pool to 100+, boss rematches, challenge contracts, Endless Gauntlet, tutorial, localisation, sound, VFX and Steam release QA.

## 20. Release gates

A release candidate is blocked unless:

- No known rule contradictions between code, card text and odds display.
- Fixed-plan test <=60% for every archetype pairing.
- No starter matchup has a side over 60% after 2,000+ balanced samples.
- Striking-first vs grappling-first aggregate is 47–53%.
- First-activator decisive share is <=53% or there is a tested, intentional asymmetry offset.
- Round 3 is reached in 60–80% of fights; KO/TKO/SUB total is 45–60%; decision is 38–52%; draws <=2% in normal AI matches. These are target bands to be calibrated by playtests.
- Median Career run is 55–70 minutes after players know the game.
- Players make 12 draft choices per run, with at least 4 materially different viable deck archetypes in telemetry.
- No exploit permits infinite draw, card return, guaranteed critical, submission progress or stamina recovery.
- All 50 acceptance tests pass.

---

## Appendix A — Four starter deck loadouts used by the reference simulator

These are 20-card loadouts authored for the reference test. They are not represented as the user's pre-existing decks. The exact IDs and definitions are in `data/starter_decks.json` and `data/cards.json`.

- Shared core: Jab, Cross, High Guard, Slip, Reset Distance, Step In, Sprawl, Recover Breath.
- Pressure Boxer: Hook, Body Jab, Shoulder Feint, Focus, Parry, Hook, Body Jab, Jab, Cross, Teep, Sprawl, Underhook Frame.
- Range Kickboxer: Low Kick, Roundhouse, Teep, Spinning Back Kick, Check Kick, Teep, Low Kick, Roundhouse, Focus, Shoulder Feint, Sprawl, Underhook Frame.
- Chain Wrestler: Single Leg, Double Leg, Clinch Entry, Guard Pass, Ground Pound, Hip Escape, Technical Stand-Up, Single Leg, Double Leg, Bodylock Throw, Step In, Hip Escape Reaction.
- BJJ Technician: Clinch Entry, Single Leg, Pull Guard, Armbar, Hip Escape, Technical Stand-Up, Bridge Escape, Triangle Choke, Armbar, Guard Pass, Triangle Choke, Hip Escape Reaction.

## Appendix B — Important correction versus the previous draft

- v1 is single-player Steam only. All online/ranked/season/social requirements are removed.
- Run size is reduced from eight fights to six.
- Two card-build decisions after every fight give 12 decisions per run.
- Knockdown is separate from OPEN_GUARD.
- Passive top control awards no score and two no-progress top activations trigger a referee stand-up.
- `GASSED` means stamina/fatigue depletion; empty draw pile is a different event.
- The current measured baseline fails matchup parity, initiative and fight-finish targets. Do not code its current balance as final.
