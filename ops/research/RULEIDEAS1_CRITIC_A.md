# RULEIDEAS1 - Critic A Report

Role: Critic A (design, rulebook, and measurement tables only; no code read).
Scope: The sole surviving key (**B2: Pressure Boxer's One-Two pair-return card at 3 breath**, all other pair-return cards off), the survivors together (= B2 alone), and a brief verdict on why the failed keys (A, other three B cards, C, D) failed and which merit redesign.

---

## Scores (DEPTH and BALANCE only)

| Scope | DEPTH (1-10) | BALANCE (1-10) | Owner's DEPTH 7 bar |
|---|---:|---:|---|
| B2 — Boxer's One-Two (3 breath) | **4 / 10** | **7 / 10** | **FAIL** |
| Survivors together (B2 alone) | **4 / 10** | **7 / 10** | **FAIL** |

Bottom line: B2 is a safe, tidy single-card addition that nudges the finish rate into the passing band (60.2% -> 58.6%) and passes all 9 run release gates, but it does **not** clear DEPTH 7. A single uncommon card in 1 of 4 decks that is played in only **13.2%** of that fighter's bouts (~10% of Boxer bouts with an actual return; ~5-7% of all bouts) cannot materially deepen the game, leaves three fighters untouched, and still lacks its 10th release gate (fixed-plan grid search).

---

## 1. Surviving Key: B2 — Boxer's One-Two (Jab + Cross pair return, 3 breath)

### Options it adds to a turn that a player would weigh
When One-Two sits in the Pressure Boxer's hand, it introduces five real tactical questions:
1. **Discard-pile timing (wait vs cash in early):** Playing One-Two with only Jab or only Cross in the discard returns half value (1 card for 1 AP and 3 breath). Waiting until both have been cycled maximizes value, at the risk of holding a dead card in a 7-card hand or having the deck turn over and empty the discard pile before you cast it.
2. **Breath and Fatigue budgeting on a Cardio-3 fighter:** The Boxer has Cardio 3 (+1 breath a turn, starting at 8) and takes Fatigue whenever breath hits 0. Paying **3 breath + 1 AP** for zero immediate damage is a steep tempo outlay. The player must weigh whether spending 3 breath now creates a winning punch chain next turn or pushes him into Fatigue / Winded (-1 breath/turn at Body <= 10) where he cannot pay for the returned cards anyway.
3. **Combo chain preservation across turns:** The Boxer's signature (Combo chain: up to 3 links, +1 damage per link, carried into next turn, broken by a miss or clean stop) rewards steady, accurate punch flow. Returning Jab (LONG/MID) and Cross gives reliable bridge punches to keep a live chain going into the next turn without relying on blind top-decks.
4. **Hand-cap management:** Because you draw 2 cards at the start of each turn and drop an 8th card automatically, firing One-Two on slot 3 with 4+ cards already in hand risks burning a draw unless you spend one of the returned cards on the same turn (leaving only 2 AP after One-Two).
5. **Information telegraphing and counter-play:** Playing One-Two resolves visibly in the log, telling the opponent that Jab and Cross are back in the Boxer's hand. A thinking opponent can weigh Punch Parry, Guard, or a Read on the following turn; the Boxer can weigh whether to throw the returned pair immediately (which the bot does 73.8% of the time) or pivot to a body shot, step, or feint. In The Gauntlet, One-Two also adds a real deck-thinning uncommon to an uncommon tier that previously held only 5 of 75 cards.

### Options it makes useless (or leaves dead)
- **Dead states in hand:** One-Two is unplayable or blank in Round 1 opening turns (before Jab and Cross reach the discard), immediately after deck reshuffle, whenever breath is <= 3 (especially if Winded or Gassed), and on the ground (Boxer has Grappling 1; Jab and Cross cannot be thrown from bottom or ground control).
- **Replaces one common card in the base deck:** Because deck size stays fixed, one common card leaves the Boxer's 22-24 card deck; in exchange, the Boxer carries a situational 3-breath recursion card that is left unplayed in **86.8%** of his bouts.
- **No relief for dead turns:** `old dead turns (0-1 attacks)` barely move from **40.9%** (`ri_OFF`) to **40.5%** (`ri_B2`), showing that a 3-breath recursion spell does not solve dry strips when breath or range is tight.
- **Zero new options for the other three fighters:** Kickboxer, Wrestler, and BJJ get no card of their own; their turn trees are unchanged except on the rare turns they face a Boxer who cast One-Two.

### What it changes for each of the four fighters
- **Pressure Boxer (`ri_OFF` 51.2% -> `ri_B2` 51.9%, +0.7 points overall; +3.50 in 600-bout solo swing):** Gains a late-cycle punch-recursion option that supports Combo chain and nudges his style slightly away from pure burst KO (overall KO 44.0% -> 42.6%, decisions 39.8% -> 41.4%). At 3 breath, the card is properly throttled compared to `ri_B` (54.5%, beats all three) and `ri_B1` (53.2%, beats all three), keeping him inside balance bounds — at the cost of making the card rare in actual play (13.2% of bouts).
- **Range Kickboxer (`ri_OFF` 47.3% -> `ri_B2` 46.3%, -1.0 points):** Gets no new card and drops to **46.3%**, only 1.3 points above the 45% balance floor. Kickboxer was already the lowest-performing fighter in control, and giving only the Boxer extra Jab/Cross recursion compounds his standing-range vulnerability while giving Kickboxer nothing in return.
- **Chain Wrestler (`ri_OFF` 49.3% -> `ri_B2` 51.1%, +1.8 points):** Gets no new card, yet rises to 51.1% and becomes the strong side of the worst pairing (Wrestler v Kickboxer 57.0%). Against Boxer, a 3-breath One-Two competes directly with the breath the Boxer needs to pay Wrestler's Control signature tax (+1/+2 breath on escapes and stand-ups), and sits dead in hand once taken down.
- **BJJ Technician (`ri_OFF` 52.2% -> `ri_B2` 50.7%, -1.5 points):** Gets no new card and moves from #1 in control (52.2%) down toward an even 50.7%. More reliable Boxer punch chains at range slightly tighten standing pressure before BJJ can establish guard or Submission Threat.

### Do the measured numbers support it?
**Partially on balance; NO on depth.**

Where the numbers support B2:
- **9/9 run release gates pass**, including fixing the control's single failure: finish rate drops from **60.2% (FAIL)** to **58.6% (PASS, 45-60%)**, decisions rise from **39.8%** to **41.4%**, and Round 3 reached rises from **63.6%** to **64.0%**.
- **Healthy matchup triangle:** All four fighters stay within 45-55% (Boxer 51.9 / Kickboxer 46.3 / Wrestler 51.1 / BJJ 50.7), **nobody beats all three** (fixing both `ri_B` and `ri_B1`), and the worst pairing improves from **58.2%** (`ri_OFF`, BJJ v Wrestler) to **57.0%** (`ri_B2`, Wrestler v Kickboxer).
- **Returned cards are actually used:** When One-Two does bring cards back (61 times in 600 bouts), Jab or Cross is played again on the next turn **73.8%** of the time (well above the 40% bar).

Where the numbers undercut B2 (and cap DEPTH at 4 / BALANCE at 7):
1. **Tiny footprint in real bouts:** One-Two is played in only **13.2% of Boxer bouts** (1.01 times when played) and brings back at least one card **61 times in 600 bouts** (~10.2% of Boxer bouts, meaning ~23% of plays did not even return a card, or returns occur in only 1 of every 10 Boxer fights — roughly **5% of all bouts** across the 6 pairings).
2. **Unexplained swing-vs-play-rate anomaly:** In the 600-bout solo swing, Boxer jumps **+3.50 points** (53.3% -> 56.8%) despite playing One-Two in only 13.2% of bouts, whereas in the 4,800-bout `ri_B2` matrix Boxer moves only **+0.7 points** (51.2% -> 51.9%). For a card played in 13.2% of bouts to add +3.50 overall win rate, it would have to swing ~26.5 percentage points in every bout it is played — which is implausible for a 3-breath Jab/Cross fetch. That strongly indicates either (a) the common card One-Two replaced was actively hurting the Boxer's deck (a deck-thinning effect masquerading as One-Two's value), (b) 600-bout seed noise (~±2.0% SE), or (c) an unverified mismatch between the solo-swing deck/cost and `ri_B2`.
3. **Zero measured skill/depth lift:** `LOOKAHEAD v GREEDY` is flat (**79.2% -> 79.5%**), `Read premium` slips slightly (**10.9 -> 10.4**), `oracle v NOREAD` drops 1.9 points to **65.4%** (just 0.4 points above the 65.0% gate), and `feints baited` barely moves (**0.23 -> 0.27**).
4. **Incomplete gate coverage:** The **fixed-plan grid search was not run** on `ri_B2` (`n/a not run`; READCARD1 bar is 6/7). Shipping without the 10th gate leaves a blind spot on whether a fixed Boxer plan can farm One-Two.
5. **Missing discard-pile visibility in the UI:** Per `docs/allcards/rulebooks/ours.md` section 3, the player sees the fight log and current hand, not a dedicated discard pile. Weighing One-Two's timing currently asks the player to memorize or scroll-count whether Jab and Cross have been played since deck turnover.

---

## 2. Why the Failed Keys Failed — and Whether Any Is Worth Another Design

### A. Kept Counters (`ri_A`, `ri_A1`, `ri_A2`) — FAILED
- **Why it failed:**
  - In `ri_A2`, **Pressure Wave** still missed its floor (**0.28** fires/bout vs 0.30 bar), while **6 of 9 gates passed**: **Kickboxer fell below 45% in all three rounds** (44.2% -> 44.4% -> **44.8%**), **Boxer v Kickboxer broke 60% in all three rounds** (63.7% -> 62.5% -> **60.8%**), **first-activator share broke 53%** (**53.3%**), **finishes stayed above 60%** (**60.4%**), and **BJJ beat all three** (52.8%).
  - Crucially, **Kickboxer LOST -2.58 points** vs `ri_A0` (47.4% -> 44.8%) even though Kickboxer owned two of the four kept counters (`Chop Down` fired 0.43/bout, `Read the Tape` fired 1.12/bout)! Spending AP/breath on slow setup cards taxed Kickboxer's tempo while Boxer's kept counters compounded his dominant matchup against Kickboxer.
  - Even more telling in `tables.md`: across all three A rounds (`ri_A`, `ri_A1`, `ri_A2`), **feints baited dropped to literally 0.00** (from 0.23 in control), answer fit share jumped to **98.9%**, and Read premium dropped (10.9 -> 8.5 / 9.9). Slotting the counter cards displaced feint play and compressed information depth.
- **Worth another design? YES.** The measurement exposed a real defect in the live game: today (`ri_A0`), those four cards are effectively dead (`Pressure Wave` 0.02, `Rib Tax` 0.04, `Chop Down` 0.00, `Read the Tape` 0.01 fires/bout). Kept counters are worth redesigning **only if**: (1) all four fighters get one (including Wrestler and BJJ), (2) counters never displace Feint, and (3) Kickboxer's counters ride on active tempo/range cards rather than dead setup slots so Kickboxer gains rather than loses -2.58 points.

### B (Other Three Fighters' Pair Returns: Kickboxer, Wrestler, BJJ) — FAILED
- **Why they failed:** Moved win rates by **-0.6 to +0.3 points** at any breath cost. Unlike Boxer's Jab + Cross (cheap, broadly playable standing strikes that directly feed Combo chain), Kickboxer's kicks are range- and breath-constrained (so paying 1 AP + breath to fetch two kicks loses tempo), and Wrestler/BJJ cards are **position-locked** across Standing, Clinch, Guard, Side Control, Mount, and Back. Fetching two fixed common cards from discard is routinely dead (`NOT NOW`) the moment the fight changes position.
- **Worth another design? YES, as asymmetric engine returns rather than rigid named pairs.** Instead of naming two fixed commons, let each non-Boxer return card match its style's structure: e.g., Kickboxer returns 1 Kick + 1 Step/Range card (or includes a step), Wrestler returns 1 Takedown or Control card valid for the current position, and BJJ returns 1 Sweep/Pass + 1 Submission (or any 2 cards playable in the current ground position).

### C. The Corner at the Bell (`ri_C`, `ri_C1`, `ri_C2`) — FAILED
- **Why it failed:** **BJJ beat all three fighters in every round** (`ri_C` 52.9%, `ri_C1` 52.5%, `ri_C2` 52.9%), **finishes rose to 61.4-61.7%** (SUB up to 13.5%, Round 3 reached down to 61.2%), and **oracle v NOREAD failed in all three rounds** (64.0% / 64.9% / 64.0% vs >= 65%).
  - The fighter pick breakdown in `tables.md` pinpoints the exact cause: **GAME PLAN** (tutoring any single card from the deck to hand) was chosen **79.9%** of the time by BJJ and **73.3%** by Wrestler, versus 52.5% by Boxer and 45.9% by Kickboxer. Because BJJ's Submission Threat carries across rounds, an unconditional deck tutor at every bell lets BJJ fetch his winning submission or setup on demand.
  - Meanwhile, **WATER was nearly dead (4.8% overall; 1.3-1.4% for grapplers)** because the round break already grants `+3 breath, -1 fatigue` for free, making +2 more breath redundant for Cardio-4 grapplers. (Also note: `ri_C2`'s played-out best-pick and always-X head-to-head rows were unpopulated in `tables.md`.)
- **Worth another design? YES — highest depth potential of all four ideas.** Between-round corner calls fit the 3-round fight natively, but unconditional full-deck tutoring breaks grappler consistency and raises finishes. Redesign by: (1) replacing full-deck `GAME PLAN` with **Draft 1 of 3 top-deck cards** or a **tactical reset** (e.g., clear 1 stack of the opponent's signature meter / choose starting range), (2) giving `WATER` a non-redundant role (reduce free bell breath from +3 to +2, or let WATER restore 2 Body/Legs to curb the 61.7% finish rate), and (3) making `ADVICE` a catch-up or defensive-efficiency pick rather than raw Read inflation (which pushed Reads to 4.40/bout and broke `oracle v NOREAD`).

### D. Seen It (`ri_D`, `ri_D1`) — FAILED
- **Why it failed:** Thinking premium was **-0.59** (`ri_D1`; -1.1 in `ri_D`) against a +2.0 bar. Two structural numbers explain why:
  1. **Rare trigger:** A card that landed unanswered is repeated in the same round only **1.0%** of plays (0.48 -> 0.47 times a bout); even when kept for the whole bout (`ri_D1`), only **1.55 cards a bout** are shown face up.
  2. **Redundant information:** In control (`ri_OFF`), `?` already displays `ATTACK` / `NO ATTACK` and `STRIKE` / `GRAPPLE` / `PUSH`, so **answer fit share is already 97.1%**. Revealing the exact card name **without** a Read bonus (sure stop, +3 counter, second answer) gives the defender almost no new actionable edge beyond what `?` + range + position already reveal.
- **Worth another design? NO as passive face-up visibility; YES only if rebuilt as an active Adaptation mechanic.** Passive reveals cannot beat a 97.1% baseline fit share unless `?` becomes more hidden first. To make "Seen it" create real decisions, convert it into an **outcome modifier** ("Downloaded"): repeating an attack that already landed unanswered this round (or repeating the same zone+type twice in a round) gives the defender **+2 to stop** (or **-1 breath** on a fitting answer). That directly pressures the attacker to mix targets, vary strips, and actually use Feints (currently baited only 0.23/bout).

---

## THE LIST TO 10/10

Ordered most important first; each item is concrete enough to build and measure.

1. **Give all four fighters an engine-matched uncommon return card (not Boxer alone).**
   - Keep Boxer's `One-Two` (Jab + Cross), and rebuild the other three fighters' return cards around their real bottlenecks so every fighter gains a live turn decision and Gauntlet build axis:
     - **Range Kickboxer (`Reset & Chop`):** 1 AP, 2 breath, once/turn — return 1 Kick and 1 Step card from discard (or Step Back 1 range + return 1 Kick from discard), feeding Chop while solving his range/takedown pressure and lifting him off the 46.3% floor.
     - **Chain Wrestler (`Chain Re-Entry`):** 1 AP, 2 breath, once/turn — return up to 2 grappling/control cards from discard that are **playable in the current position**, feeding Control without turning into a `NOT NOW` brick on the ground.
     - **BJJ Technician (`Flow Sequence`):** 1 AP, 2 breath, once/turn — return 1 Guard/Sweep/Pass card and 1 Submission card from discard (or 2 cards playable in the current ground position), keeping his deck live from both bottom and top.
   - Bar: each of the four cards is played in **25-45%** of its owner's bouts (up from 13.2%), moves its owner +1 to +3 points, keeps all four fighters within **47-53%**, and keeps "no fighter beats all three" and finishes <= 60%.

2. **Fix One-Two's 13.2% play-rate cliff without re-breaking Boxer balance.**
   - At 3 breath with zero immediate stage effect, One-Two is ignored in 86.8% of Boxer bouts. Re-price it to **2 breath** with a clear guardrail — either **"Once per round"** or **"Returns Jab and Cross; both cost +0 breath, and this card cannot be played on a turn where you already have 2+ Combo chain"** (or keep 3 breath and add **+1 Focus on your next punch** so spending 3 breath is an active setup play rather than a dead tempo sink). Re-measure Boxer v Kickboxer (<= 58%) and "no fighter beats all three".

3. **Add live discard-pile / return-readiness UI (the game cannot do this yet).**
   - Currently `ours.md` exposes only the fight log, forcing memory-counting to play discard-return cards well.
   - Build two small HUD elements: (a) on any return card in hand, two live target chips (`JAB ✓` / `CROSS ✓`, green when in discard, dim when still in deck/hand), and (b) a compact clickable **Discard (N)** pill beside the deck/hand so players can inspect cycled cards in one click with zero clutter.

4. **Close the B2 measurement gaps before promoting to TEST.**
   - Run the missing **fixed-plan grid search** on `ri_B2` (and on any redesigned B3) so all 10/10 release gates and 7/7 READCARD1 bars are verified.
   - Audit the **+3.50 solo swing vs +0.7 overall shift** discrepancy: log which exact common card One-Two replaced, run a control check where that common is replaced by an average Boxer common, and confirm the win-rate gain comes from playing One-Two rather than removing a weak card.
   - Guard the `oracle v NOREAD` floor (currently 65.4% vs 65.0% gate; target >= 67%).

5. **Redesign and add The Corner at the Bell with bounded, anti-snowball choices.**
   - Between rounds 1-2 and 2-3, offer three choices tuned so each is taken 20-45% across all four fighters and finishes stay <= 60%:
     - **WATER:** Reduce passive bell breath from +3 to +2, and make WATER grant **+3 breath, -1 extra fatigue, and +2 Body or Legs** (never Head) — giving a genuine attrition/survival lever that pulls finishes down rather than up.
     - **CORNER READ (replaces raw ADVICE):** Either +1 Read if at 0-1 Reads, OR **"First answer next round gains +2 stop and costs -1 breath"** (defensive edge without inflating raw Reads past the `oracle v NOREAD` gate).
     - **ADJUST PLAN (replaces full-deck GAME PLAN):** Choose ONE: **Draft 1 of the top 3 cards of your deck** to hand (capped variance — no deterministic BJJ submission tutor!), OR **Shave 1 stack off the opponent's signature meter** (directly countering BJJ's persistent Submission Threat, Wrestler's Control, and Kickboxer's Chop).

6. **Rescue the four dead counter cards (`Pressure Wave`, `Rib Tax`, `Chop Down`, `Read the Tape`) cleanly across all four styles.**
   - Convert their 0.00-0.04/bout single-turn triggers into kept counters that **carry across turns** AND give Wrestler and BJJ one kept-counter card each (`Grind Down`, `Trap Setup`), ensuring none of them replaces `Feint` (keep feints baited >= 0.25/bout).
   - Attach Kickboxer's counter progression to cards that still do immediate range/tempo work so Kickboxer gains win rate instead of losing -2.58 points, and cap Boxer's `Pressure Wave` payout so Boxer v Kickboxer stays <= 58%.

7. **Replace passive `Seen it` with an active `Downloaded` adaptation rule that makes Feints matter.**
   - Whenever the same card (or same attack zone + kind) lands on you unanswered in a round, mark it **Downloaded** for the rest of that round: if the opponent plays that same card again this round, your fitting answer gets **+2 to stop and -1 breath** (still no Read sure-stop or second answer).
   - Effect: forces attackers to mix strips, rewards `Feint` (pushing feints baited up from 0.23/bout), and raises `LOOKAHEAD v GREEDY` and thinking premium without making `?` reveals redundant.

---

## MY 10/10 IN WORDS (1920x1080 Screen Description)

Because Critic A cannot render HTML to PNG, here is the exact 1920x1080 layout for the 10/10 build — keeping Puncher's Chance's dark-and-tight cage stage, top fighter headers, 3-slot strip, hand/NOT NOW tray, and zero-flavour numeric clarity:

### Canvas & Palette (1920x1080)
- **Visual tone:** Dark slate arena backdrop (`#12151C`), crisp warm-ivory numbers (`#F4EFE6`), red corner accent (`#D94B43`), blue corner accent (`#3B82C4`), gold AP pips (`#E6B84C`), emerald breath (`#3BB273`), amber warning/adaptation highlights (`#E89B3C`). No black plates behind top-bar numbers; every interactive badge carries an exact numeric hover tooltip.

### Top Bar (Y: 0-140) — Both Fighters + Counters + Discard
- **Left (You, X: 24-760) and Right (Opponent, X: 1160-1896):** Fighter portrait/name (clickable for attribute profile), Head / Body / Legs bars with threshold ticks (Rattled 6, Winded 10, Limping 5), Breath (`6/10`) + Fatigue pips, Momentum (`0-3`), Reads (`1/3`).
- **Directly under the Signature Meter bar (e.g., `COMBO CHAIN ●●○`):** One compact row of **Kept Counter pips** (only shown when a counter card has been played, e.g. `PRESSURE WAVE 2/3 ●●○` or `CHOP DOWN 1/2 ●○`), updating live across turns so no player tracks hidden counts in their head.
- **Center Top (X: 780-1140):** Round (`R2 • TURN 3/4`), Position & Range pill (`STANDING • MID` + Cage pips `0/3`), and a compact **`DISCARD: 9`** pill on your side that opens a lightweight inline card fan on click.

### Center Stage (Y: 140-620) — Fighters, Opponent `?` Strip, and Adaptation Tell
- **Center arena (X: 360-1560):** Rendered MMA fighters in open-finger gloves at Mid range (clickable head/body/legs targets, clickable floor steps, clickable self for Recover/Study).
- **Opponent's `?` Strip (floating top-center of stage during his turn, 3 cards wide):** Each card shows `ATTACK • STRIKE` / `GRAPPLE` / `PUSH` or `NO ATTACK`, plus a crisp amber **`DOWNLOADED (+2 STOP, -1 BREATH)`** ribbon ONLY if that exact attack already landed unanswered earlier this round — giving the defender an immediate, actionable mathematical signal rather than redundant card text.

### Your Turn Strip & Hand (Y: 620-1080) — Return-Ready Cards Clearly Readable
- **Left Control Strip (X: 24-420):** The **3-slot Turn Strip** (Slot 1: `JAB` 1 AP / 1 Br -> Slot 2: `ONE-TWO` 1 AP / 2 Br -> Slot 3: open), total AP (`2/3`), projected Breath (`6 -> 3`, green — turns amber with `FATIGUE RISK` only if projected breath hits 0), and the `GO` / `PASS` buttons.
- **Main Hand Tray (X: 440-1560):** Playable cards fanned cleanly. The featured **`ONE-TWO` (Uncommon • 1 AP • 2 Br • 1/round)** card shows two live target status chips right at the bottom edge of the card art:
  - **`JAB ✓ IN DISCARD`** (bright emerald chip)
  - **`CROSS ✓ IN DISCARD`** (bright emerald chip; dims to slate `IN DECK` when not yet cycled)
  - When hovered, the card preview shows `+2 CARDS TO HAND (6/7 HAND CAP OK)` so the player sees hand-size overflow and target availability in half a second without opening the log.
- **Right Tray (`NOT NOW`, X: 1580-1896):** Compact muted list of unplayable cards with one-line reasons (`OUT OF RANGE`, `NO TARGETS IN DISCARD`, `TOO TIRED`).

### Inset Overlay (Shown at the Bell between R1-R2 and R2-R3, Centered X: 360-1560, Y: 200-880) — The Redesigned Corner Board
- Clean dark-ring corner card titled **`ROUND 1 OVER — CORNER CALL (PICK ONE)`**, showing both fighters' current Body/Legs/Breath/Fatigue and active Signature meters at the top, and **three equal-weight action cards side by side**:
  1. **`WATER`** — `+3 Breath, -1 Fatigue, +2 Body (or Legs)` — live preview: `Breath 4 -> 7 • Body 9 -> 11 (Clears Winded!)`.
  2. **`CORNER READ`** — `+1 Read (if <= 1) OR First Answer next round +2 Stop, -1 Breath` — live preview: `Reads 1 -> 2`.
  3. **`ADJUST PLAN`** — Two clean sub-buttons: **`TOP 3 DRAFT`** (pick 1 of 3 shown top-deck cards — no full-deck tutor) OR **`BREAK RHYTHM`** (`Opponent Sub Threat 2 -> 1`, stripping 1 stack of their signature).
- Every option displays its exact state delta before you click, every fighter has live reasons to pick each of the three depending on how the round actually went, and no single option can be clicked 80% of the time.

RULEIDEAS1 CRITIC A DONE
