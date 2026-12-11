# RULEIDEAS1 - Critic B (Code + Design + Tables)

## Scores (DEPTH and BALANCE only; no PLAY score)

- **B2 (`pairReturns`: Boxer `One-Two` at 3 breath, other three pair cards off)**
  - **DEPTH: 3 / 10** (below the owner's bar of 7)
  - **BALANCE: 6 / 10**
- **Survivors together (B2 alone — only survivor)**
  - **DEPTH: 3 / 10** (below the owner's bar of 7)
  - **BALANCE: 6 / 10**

---

## 1. Code audit of B2: does what was measured match what the design says?

No. Reading `proto/mmaduel/engine/ruleideas1/ri.mjs`, `load_ri.mjs`, `content_ri.json`, `run_ri.mjs`, `stats_ri.mjs`, `tables_ri.mjs`, and the `v12` hooks (`resolve.mjs`, `turn.mjs`, `odds.mjs`, `bots.mjs`, `sim.mjs`) reveals six gaps between the design intent and what `ri_B2` actually built and measured:

1. **The bot barely plays `One-Two` because `sim.mjs` does not value what it returns (`bots.mjs:205`, `sim.mjs:101`).**
   - For Key A (`keptCounters`), the author added `simulateRI` (`sim_ri.mjs`) so `LOOKAHEAD` could price future value beyond its 1-ply turn horizon. For Key B (`pairReturns`), `bots.mjs:205` still calls plain `simulate()`.
   - In `sim.mjs:101`, `side(st, p)` prices any non-reaction card in hand at a flat `+0.3` (`0.3 * f.hand.length`) and prices breath at `-0.5` per point below 6 (`-0.15` above 6). Playing `One-Two` spends 1 card and returns up to 2 (net `+1` card = `+0.3`, or `0.0` if the 7-card `handLimit` at `turn.mjs:112` immediately discards a card), while paying **3 breath** costs `-0.45` to `-1.50` plus the lost AP of an immediate strike or recovery.
   - Result in `tables.md:94`: across 600 bouts, `One-Two` was played in only **13.2% of bouts** (~80 plays total) and returned at least one card only **61 times** (**0.10 effective returns per bout** — roughly 1 turn in 120 Boxer turns). `ri_B2` passed balance largely by pricing `One-Two` so high that `LOOKAHEAD` refused to play it 87% of the time.

2. **No legality check for the discard pile, and wrong position legality (`ri.mjs:110-118`, `load_ri.mjs:26`, `odds.mjs:59-68`).**
   - `load_ri.mjs:26` constructs `one_two` by spreading `...C.cards.read_the_tape`, inheriting all 14 `source_positions` (including `MOUNT_BOTTOM` and `BACK_CONTROL_BOTTOM`), and `legalNow` never checks whether `jab` or `cross` is in `f.discard`.
   - Result: `One-Two` is legally playable from bottom mount to fetch standing punches, and ~19 of its ~80 plays in `tables.md:94` (**~24% of all plays**) returned **zero cards** (80 plays vs. 61 returns that brought a card back), burning 1 AP and 3 breath for nothing.

3. **Returned cards cannot be played on the same turn (`ri.mjs:112`, `sim.mjs:16-50`, `turn.mjs:57-83`).**
   - `pairReturn()` returns immediately when `st.force` is set (`checkPlan` and `enumeratePlans`), and the entire 3-slot strip is locked at `commitPlan` before slot 0 resolves. The Boxer can never lay `[One-Two, Jab, Cross]` on one turn; the returned cards sit in hand until the next turn and immediately collide with `handLimit: 7` at `endActivation` (`turn.mjs:112`).

4. **The `+3.50` solo swing contradicts the 4,800-bout `pairs` delta and is confounded by deleting `focus` (`content_ri.json:84-88`, `tables.md:15, 94`).**
   - In `tables.md:94` (`swing`, 600 bouts), Boxer jumped `53.3% -> 56.8%` (`+3.50` points = ~21 net wins), even though `One-Two` only returned a card **61 times** in those 600 bouts. Turning 21 of 61 bouts (+34 percentage points per play) from a 3-breath reload is implausible.
   - On the 4,800-bout `pairs` table (`tables.md:15`), Boxer moved only **`51.2% -> 51.9%`** (**`+0.7` points** overall, ~`+0.9` non-mirror — below the `+1 to +4` bar). Two effects explain the gap: (a) 600-bout noise once `st.rng` diverges (`swing_ri_OFF_boxer` is already `53.3%` vs. `pairs` `51.2%`), and (b) `swapsB` **deleted `focus`** from the Boxer's deck (`["focus", "one_two"]`). In the 86.8% of bouts where `One-Two` is never played, `ri_B2` is actually measuring "Boxer without `focus` and with one dead card" — which also explains why KO rate dropped (`44.0% -> 42.6%`) and finish rate dipped from `60.2%` to `58.6%`.

5. **The "played again next turn >= 40%" bar (`73.8%`) is inflated by card-ID matching (`stats_ri.mjs:23-25`).**
   - `stats_ri.mjs:24` checks `pend[e.p].some((g) => ids.includes(g))` against `COMMIT` card IDs, not instance IDs. It counts a pass if **either** `jab` or `cross` appears on the next turn — even if only one card was returned, and even if the Boxer played the *second copy* of `jab` or `cross` that was already in his hand or drawn at turn start (`drawPerAct: 2`). It does not verify that the returned pair was played.

6. **Gate 10 (fixed-plan grid search) was never run for `ri_B2` (`tables.md:12, 22, 39`).**
   - `TASK_RULEIDEAS1.md:36` requires the fixed-plan grid search on every surviving arm (`memory S600`). `ri_B2` shows `n/a not run` on `Fixed plan <= 60%`, passing `9/9` gates (`6/7` on the READCARD1 bar) rather than `10/10`. While raising `One-Two` to 3 breath is unlikely to break the 60% fixed-plan ceiling (it was `40.0%` at 1 breath in `ri_B`), the survivor did not complete the full instrument.

---

## 2. Evaluation of B2: options, fighters, and measured support

### Options added to a turn that a player would weigh
- **Intended decision**: Track whether `Jab` and `Cross` are in the discard pile; decide whether to spend 1 AP and 3 breath on a slower turn to guarantee `Jab + Cross` in hand next turn, feeding the Boxer's `Combo chain` (+1 damage per landed punch) and `Cross`'s `combo_bonus: 1`.
- **Actual decision at 3 breath**: Almost never worth taking. Pressure Boxer has **Cardio 3** (+1 breath recovery per turn). Paying 3 breath for `One-Two` on turn T, then 1 + 2 = 3 breath to throw `Jab + Cross` on turn T+1, commits **6 breath across two turns** before counting steps or defensive taxes (Kickboxer's `Chop`, Wrestler's `Control`). Dropping to 0 breath adds +1 Fatigue, which permanently reduces recovery. Outside rare high-breath turns with both cards in discard and `<= 5` cards in hand, a rational player leaves `One-Two` unplayed or discards it to `handLimit`.
- **Indirect opponent information (one real micro-detail in code)**: Because `view.mjs:36` (`knownOut`) reads `f.discard`, pulling `Jab` and `Cross` out of discard publicly tells the opponent (and `LOOKAHEAD`'s `belief` function) that those two punches are back in the Boxer's hand for the next turn. That is a genuine tactical read, but at 0.10 real returns per bout it almost never occurs.

### Options B2 makes useless
- **`Focus` is gone**: Removed from the Boxer's deck to keep deck size at 23. Removing it cuts one low-impact setup choice (`+2` hit for 1 AP / 1 breath) and modestly trims KO burst.
- **`One-Two` itself is dead weight most turns**: Unplayable from value (not legality) in 86.8% of bouts, and a trap card when neither `Jab` nor `Cross` is in discard (~24% of bot plays returned zero cards).
- **Hand-limit squeeze**: Returning 2 cards at turn end when holding 6–7 cards forces `defaultDiscard` to throw away a reaction or movement card to keep hand size at 7.

### What B2 changes for each of the four fighters (and whether the numbers support it)
| Fighter | `ri_OFF` win % | `ri_B2` win % | Delta | What changed |
|---|---:|---:|---:|---|
| Pressure Boxer | 51.2 | 51.9 | +0.7 | Loses `Focus`, gains `One-Two` (3 breath); plays it in 13.2% of bouts; loses the `beats all three` problem seen at 1 breath (`ri_B` 54.5%) and 2 breath (`ri_B1` 53.2%). |
| Range Kickboxer | 47.3 | 46.3 | -1.0 | No deck change (`Chop and Push` cut). Worst pairing shifts from `BJJ v Wrestler 58.2` to `Wrestler v Kickboxer 57.0`. |
| Chain Wrestler | 49.3 | 51.1 | +1.8 | No deck change (`Shot and Pound` cut). Shift exceeds what a 0.10/bout Boxer card alone explains; reflects matchup/sample variance across 4,800 bouts. |
| BJJ Technician | 52.2 | 50.7 | -1.5 | No deck change (`Guard Trap` cut). Remains centered near 50%. |

- **Do the numbers support meaningful depth?** No. Across `ri_OFF -> ri_B2`, `LOOKAHEAD v GREEDY` is flat (`79.2 -> 79.5`), `Read premium` is slightly down (`10.9 -> 10.4`), `oracle v NOREAD` is slightly down (`67.3 -> 65.4`), and `old dead turns` is flat (`40.9 -> 40.5`). The numbers confirm that B2 is **nearly a no-op** in play, while 3 of the 4 fighters receive zero new mechanics.
- **Do the numbers support balance?** Mostly yes on the 9 measured gates (all four fighters 46.3–51.9%, nobody beats all three, worst pairing 57.0%, finishes 58.6% inside 45–60%), **but** that balance is fragile: it relies on a 3-breath price that suppresses usage to 13.2% of bouts, relies on a bot that undervalues returned cards, and lacks gate 10 (fixed-plan grid).

---

## 3. Why the failed keys failed — and whether any is worth another design

### B's three cut pair cards (`Chop and Push`, `Shot and Pound`, `Guard Trap`)
- **Why they failed**: Same `sim.mjs` blindspot (`+0.3` per card) plus broken deck/position pairings in `content_ri.json`:
  - **Wrestler (`Shot and Pound`)**: Returns `single_leg` (lands in `OPEN_GUARD_TOP`) + `ground_pound` (`source_positions` in `content_v19.json:552-556` are `HALF_GUARD_TOP`, `SIDE_CONTROL_TOP`, `MOUNT_TOP` — **illegal from `OPEN_GUARD_TOP`!**). The pair cannot even chain without a `Guard Pass` between them, and replacing `step_in` hurt entry range.
  - **Kickboxer (`Chop and Push`)**: Replaced `reset_distance` (0-breath retreat, critical to Kickboxer's spacing), and paired `low_kick` (`MID`/`CLOSE`) with `teep` (`LONG`/`MID`, pushes `AWAY`, breaking range for `low_kick`).
  - **BJJ (`Guard Trap`)**: Paired a standing entry (`pull_guard`) with a closed-guard sub (`armbar`), so half the pair is always positionally dead (either already on the ground or still standing), while deleting `step_in`.
- **Worth another design?** **Yes.** Pair recursion is viable for all four fighters if each pair actually chains in one position and replaces a redundant card rather than a core movement card.

### Key A: Kept Counters (`rules.keptCounters`)
- **Why it failed**:
  1. **Deck-swap damage (`content_ri.json:61-82`)**: `swapsA` replaced *both* of Boxer's `shoulder_feint` copies and Kickboxer's only `shoulder_feint`, driving `feints baited a bout` from `0.23` to **`0.00`** (`tables.md:64,68,70`) — silently deleting feints from the test!
  2. **Bot over-valuation (`ri.mjs:94-103`)**: `keptValue` multiplied `KV` (`chop: 1.0`, `tape: 0.6`) by `left` (`2.5` in round 1), making Kickboxer waste turns playing `Chop Down` (`0.81/bout`) and `Read the Tape` (`0.70/bout`) even though `Chop Down` only filled `0.43/bout`. Kickboxer dropped `-2.58` points (`47.4% -> 44.8%`) and lost `60.8–63.7%` to Boxer.
  3. **Duplicate trigger & dead reshuffles (`ri.mjs:49`)**: `Pressure Wave` stacks on Boxer's exact `Combo chain` trigger (landed punches), creating a snowball until nerfed below the `0.30` fire bar (`0.28` in `ri_A2`). Worse, an armed counter card goes to discard instead of exhausting; drawing it again does nothing (`r.kc[k] != null`). Only 2 of 4 fighters got counter cards.
- **Worth another design?** **Yes, with moderate rework.** Kept counters fixed the dead-card rate (0.00–0.04 -> 0.28–1.12 fires/bout). Exhausting armed cards on play, preserving `shoulder_feint`, calibrating `KV` to real fill rates, and decoupling `Pressure Wave` from raw punch count (e.g., head+body mixup) would make A testable cleanly.

### Key C: The Corner at the Bell (`rules.corner`)
- **Why it failed**:
  1. **Timing broke `WATER` (`turn.mjs:179, 191`, `ri.mjs:142`)**: `RI.bell(st)` runs *after* the automatic round break already gave `+3 breath` and `-1 fatigue`. With stamina already 7–10 and fatigue 0–1, `WATER` scored `0.00–0.30` in `cornerValues`, so the state bot picked `WATER` only **4.8%** of bells (`1.4%` Wrestler, `1.3%` BJJ).
  2. **Unrestricted `+1` tutor broke BJJ (`ri.mjs:125-137, 166-170`)**: `GAME PLAN` fetched a free card directly into hand (no discard, no hand-limit check) and was taken **65.0% overall** — **79.9% by BJJ**. Because ground positions carry over across bells (`resetStandingAtBreak: false`), tutoring the exact reaction or submission piece made BJJ beat all three in every round (`52.5–52.9%`), inflated finishes (`60.2 -> 61.7%`), and dropped `oracle v NOREAD` below 65% (`64.0%`, because `NOREAD` took `GAME PLAN` instead of `ADVICE`).
  3. **Incomplete `ri_C2` measurement (`tables.md:98-111`)**: `ri_C2` produced identical gate numbers to `ri_C`, and `tables.md` shows `0 bells` for `cornerbest` and `-%` for all four `prem2` head-to-head rows.
- **Worth another design?** **Yes — highest priority of all four ideas.** Between-round adaptation is a high-leverage decision point for all four fighters. Cutting automatic `breakSta` from 3 to 1–2 makes `WATER` real, and turning `GAME PLAN` into a net-0 hand-for-deck swap (not a free `+1` tutor) removes both finish inflation and BJJ's free card advantage.

### Key D: Seen It (`rules.seenIt`)
- **Why it failed**:
  1. **Structural rarity**: With 22–24 card decks (1–2 copies each), 4 turns per round, and `16.8` answers/bout, a card that landed *completely unanswered* is replayed in the same round only **1.0% of plays (0.47/bout)**. (Note: `stats_ri.mjs:14` still cleared `landedOn` at the bell even in `ri_D1`, which is why `tables.md:121-122` shows `0.47` repeats/bout alongside `1.55` whole-bout reveals.)
  2. **Negative thinking premium (`-0.59` in D1) caused by blocking Reads (`ri.mjs:199`, `resolve.mjs:318`, `bots.mjs:166`)**: `seenReveal()` sets `s.revealed = true` without `s.readBy = true`. In `resolve.mjs:318` (`if (j < k || P.cards[j].revealed) break;`) and `bots.mjs:166` (`if (!s || s.card || ...)`), **any card shown by `Seen it` can no longer be targeted by a Read token!** That denies the defender the sure stop, `+3` head counter, and second answer (`answer2Read`) on repeated key attacks, while giving almost zero informational upside because `tellBand: "kind"` + `tellGround: 1` already yield a **`97.0%` answer fit share** (`tables.md:72`).
- **Worth another design?** **Low priority; cut unless redesigned around a mechanical bonus.** Showing card identity alone adds almost nothing on top of a 97% answer fit share, and actively hurts if it blocks `Read`. Only worth revisiting if `s.seenShown` is kept separate from `s.revealed`/`s.readBy` (so Reads stay legal) and repeating a seen card grants a modest contest edge (e.g., `+1` reaction score) regardless of whether the prior hit was answered.

---

## THE LIST TO 10/10

1. **Fix `PAIR_RETURN` legality, position, hand-limit handling, and tempo (`odds.mjs`, `ri.mjs`, `turn.mjs`, `content_ri.json`).**
   - In `odds.mjs:legalNow`, require at least 1 card of `c.pair` in `f.discard` when `c.effect_id === 'PAIR_RETURN'` so a pair card never fires blank (fixing the ~24% empty plays).
   - Give each pair card its own `source_positions` matching its pair (e.g., `["STANDING", "CLINCH"]` for `one_two`) instead of inheriting all 14 positions from `read_the_tape`.
   - Re-price `One-Two` from the dead 3-breath cost to a real decision: **1 AP, 2 breath**, returns `Jab` and `Cross` from discard, and either **(a)** exempts returned pair cards from `endActivation`'s `handLimit: 7` discard on that turn, or **(b)** discounts the first returned card played next turn by 1 breath (net 5 breath across two turns instead of 6 for Cardio-3 Boxer). Keep `once_act: true`.

2. **Build valid, position-chained pair returns for all four fighters (`content_ri.json`).**
   - Replace the three failed pairs with pairs that actually work together in the same position and do not delete core movement cards:
     - **Pressure Boxer (`One-Two`)**: `jab` + `cross`, replaces `focus` (standing/clinch; feeds `Combo chain`).
     - **Range Kickboxer (`Low-High`)**: `low_kick` + `roundhouse`, replaces `focus` (standing `MID`; both kicks feed `Chop`, keeps `reset_distance`).
     - **Chain Wrestler (`Chain Shot`)**: `single_leg` + `guard_pass`, replaces `body_shell` (standing/top chain: takedown to `OPEN_GUARD_TOP`, then pass to `HALF_GUARD_TOP`; keeps `step_in` and fixes the illegal `OPEN_GUARD_TOP -> ground_pound` gap).
     - **BJJ Technician (`Guard Chain`)**: `close_guard` + `triangle_choke` (or `scissor_sweep` + `armbar`), replaces `body_shell` (ground chain that directly builds `Submission threat`; keeps `step_in`).

3. **Give `LOOKAHEAD` a real heuristic for `PAIR_RETURN` and fix the measurement scripts (`bots.mjs`, `sim_ri.mjs`, `stats_ri.mjs`, `run_ri.mjs`).**
   - Hook `simulateRI` in `bots.mjs:205` whenever `st.rules.pairReturns` is on, and add a `pairValue` term valuing returned pair cards by their actual positional/signature worth (not flat `+0.3` hand size) so the bot actually tests the mechanic at real play rates.
   - Update `PAIR_RETURN` and `COMMIT` logging + `stats_ri.mjs:23-25` to track returned **instance IDs** and report both "at least 1 returned instance played next turn" and "both returned instances played within 2 turns".
   - Require the **full 10-gate instrument (including the fixed-plan grid search)** on every candidate arm before declaring a survivor, and evaluate win-rate swing on 4,800-bout `pairs` (non-mirror) alongside `swing` so 600-bout variance cannot masquerade as a `+3.5` effect.

4. **Redesign and add Key C (The Corner at the Bell) to lift DEPTH past 7 (`ri.mjs`, `turn.mjs`).**
   - Reduce automatic round-break breath (`breakSta: 3 -> 1` or `2` when `rules.corner` is active) so `WATER` (+2 breath, -1 fatigue) becomes a real choice when winded or fatigued rather than a 4.8% dead pick.
   - Change `GAME PLAN` from a free `+1` card tutor to a **hand-for-deck swap**: return 1 chosen card from hand to the draw pile (shuffled) and fetch 1 chosen card from draw or discard (net 0 cards, preventing BJJ card-advantage dominance and finish-rate inflation).
   - Keep `ADVICE` (+1 Read, cap 3), run the full `cornerbest` and `prem2` benchmarks on every revision, and target 20–50% pick share and >=15% best-pick share for all three choices.

5. **Optionally re-test Key A (Kept Counters) with exhaust-on-arm and clean swaps (`ri.mjs`, `sim_ri.mjs`, `content_ri.json`).**
   - Send armed counter cards to `f.exhaust` (shown on a dedicated active-counter rail) so they never reshuffle as dead cards.
   - Keep `shoulder_feint` in the decks; calibrate `KV` in `ri.mjs:94` to observed fill rates so Kickboxer stops throwing away turns; change `Pressure Wave` to trigger on a Head + Body punch mixup rather than any 2 punches so it does not stack linearly on `Combo chain`.

6. **Leave Key D (Seen It) out unless rebuilt without blocking Reads (`ri.mjs`, `resolve.mjs`, `bots.mjs`).**
   - If ever revisited, separate `s.seenShown` from `s.revealed` in `resolve.mjs:318` and `bots.mjs:166` so the defender can still spend a Read on a seen card to claim `readStakes` and the second answer, and attach a concrete reaction modifier (`+1` reaction score against a repeated card seen earlier in the bout).

---

## 10/10 described in words

At 10/10, a bout in Puncher's Chance adds **turn-to-turn planning** on top of its hidden-strip exchange without bloating rules, breaking the 3-slot strip, or letting one fighter farm the roster.

**On your turn (Pair Returns, all four fighters):**
Each fighter holds one signature uncommon pair-return card whose two commons form a real two-step sequence in his own positions (`One-Two` for Boxer, `Low-High` for Kickboxer, `Chain Shot` for Wrestler, `Guard Chain` for BJJ). When neither target card is in the discard pile, the card rests under `NOT NOW` with the plain label `NEITHER IN DISCARD` — never a trap click. Once one or both are in discard, the card lights up with `1/2 READY` or `2/2 READY` naming the exact cards it will pull. Playing it costs 1 AP and 2 breath (once a turn), pulls the pair into hand protected from that turn's 7-card discard cap, and gives a 1-breath discount on the first returned card played next turn. On the defender's side, the reload is completely public in the log and discard pile (`RELOADED: JAB, CROSS`), turning a quiet setup turn into a live telegraphed threat: the opponent must now weigh holding a fitting specialist answer, banking a Read via `Study Him`, or changing range before the reloaded sequence fires.

**On the active rail (Kept Counters, if added in Gauntlet or base):**
Any played counter card moves off the deck cycle into a small visible pip bar beside the fighter's signature meter (`0/2`, `1/2`), never reshuffling as a dead draw. Both fighters see the pip count and play around the trigger threshold — denying a leg kick or body-head mixup before the payout fires, rather than discovering a hidden turn-only check after the fact.

**At the bell after rounds 1 and 2 (The Corner):**
Automatic round-break recovery drops to +1 breath and -1 fatigue, so the bell presents three genuine, state-dependent calls: **WATER** (+2 breath, -1 fatigue — the right call when winded, body-damaged, or under `Chop`/`Control` drain), **ADVICE** (+1 Read, cap 3 — the right call against a fighter who just reloaded or holds high burst), and **GAME PLAN** (swap 1 card in hand for 1 specific card from your deck or discard — fixes a stuck position or grabs a missing specialist answer without adding free card advantage or pushing finish rates past 60%).

**Measured target at 10/10:**
Across 4,800 `LOOKAHEAD v LOOKAHEAD` bouts and the full 10-gate instrument (including the fixed-plan grid): all four fighters sit in **47–53%**, zero fighters beat all three, worst pairing **<= 56%**, finishes **50–56%**, Read premium **12–16**, `LOOKAHEAD v GREEDY` **>= 82%**, best fixed plan **<= 38%**. Each fighter's pair-return card is played in **40–65% of bouts**, never fires empty, and at least one returned instance is played next turn **>= 60%** of the time (both within 2 turns **>= 35%**). Each corner pick is taken on **20–50%** of bells and is the rolled-out best pick at **>= 20%** of bells.

RULEIDEAS1 CRITIC B DONE
