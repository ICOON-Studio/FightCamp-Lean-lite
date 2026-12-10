# CAREERMAP1 — The Career Mode and the Paths to the Fights

Design map for Puncher's Chance (S611). Plain words, no code, no fun score before play (owner S596).
Built on the agreed S609 backbone (`docs/NWBUILD1_COMPARE.md`), `docs/ARTS_SCOPE_S601.md`, today's 8-bout Gauntlet (`proto/mmaduel/engine/run/run_rules.json`), and the small living world rule (`CLAUDE.md` S425 / S428).
Picture: [docs/careermap1/map.html](careermap1/map.html) (renders to `docs/careermap1/map.png`).
Redrawn in S613 as a road (owner C602 "can you improve it more ?"; same design and numbers, only the picture): [docs/careermap2/map.html](careermap2/map.html) -> `docs/careermap2/map.png`.

---

## 1. The career in one page

**What one run is.** A career is a chain of **Season Runs**. Each run is a 12-stop, **8-bout** road across 4 venues (Local Hall -> Regional Show -> National Tournament -> Overseas Card) ending at a venue **Champion** bout. One run equals 6 months of career time. Losses inside a run do not end the run early (just like today's Gauntlet), so every run plays all 8 bouts and finishes with a clear record, purse, and ladder move.

**What carries across runs — and what resets (owner S609: carry-over career, no weigh-in):**

| Layer | Carries run to run? | What is in it |
|---|---|---|
| **The fighter** | **Yes** | Five attributes (**Power, Speed, Grappling, Ring IQ, Cardio**, 1-10, career cap **34 pts**); main art fixed +3/+1 (never respecs); mastery trees (cap **10 pts** main, **4 pts** second); real belts won at Grading stops; known moves unlocked by tree nodes; school by country and flag (edge + trainable gap); **Savings** (50% of leftover run purse banks at run end). |
| **The career** | **Yes** | Lifetime W-L-D and finishes; **National Ladder** rank; named rival files (records, habits found, grudges); **age** (starts at 20, +6 months per run); **chronic injury marks** (max 3). |
| **The run** | **No (resets)** | **Run deck** resets to your 16-card starter shaped by your equipped arts and known moves (run card picks stay run-only so decks never bloat); **Run Purse** starts at $0; short-term bout **Wear** clears; cut price resets to $50; rare pity resets (every 3rd bout); single-run drills and Corner Cards clear. |

**Fair budget in a carry-over career.** A brand-new fighter starts at **22 attribute points** (all five bars at 2, fixed +3/+1 from main art, 8 free points) and reaches the **34-point career cap** across runs 1-3 (+1 per won milestone and belt). Opponents on every stop are legal builds at the **same budget for that stop and ladder tier**, never hidden multipliers. Runs 1-3 are your rise; runs 4+ are prime title runs fought at equal cap where route, deck cuts, tree picks, and Reads decide bouts.

**The National Ladder (one small living world, S425).** One 15-fighter National Ladder plus 1 **National Champion** (no four world bodies, no 17 weight classes). Every bout shows the rank earned or lost (S428):
- **Entering the ladder:** Clearing a run with 4+ wins places an unranked fighter at #15-#13.
- **Climbing:** Beating a ranked fighter on a Tough or Co-Main stop takes their spot (or moves you +2 places); beating lower-ranked fighters earns purse and mastery, not a jump.
- **Title Eliminator:** Ranks **#2 and #3** are matched in the Eliminator (held as the National Tournament's Tough stop or Overseas Co-Main). The winner becomes the **#1 Mandatory Challenger**.
- **Mandatory Challenger:** As #1 Mandatory, your next run's Stop 12 Champion bout is for the **National Belt** (won if you beat the Champion AND finish the run with 5+ of 8 wins; beating him with <=4 wins pays the purse and grants a direct rematch next run).
- **Defending the belt:** Once Champion, the ladder names a new **#1 Mandatory** every 2 runs. Skipping your defence for a softer regional run earns a **Warning**; skipping twice **strips the belt**.
- **Judges with taste (S425):** Three fictional judges sit at every bout, each showing one leaning up front — **Damage**, **Clean Strikes**, or **Control & Mat**. Close 3-round decisions swing on who sits ringside, making route and night choices matter.

**Age, wear, and how a career ends.**
- **20-24 (Rising):** Attributes grow to the 34-pt cap; full recovery between runs.
- **25-30 (Prime):** Full cap, peak title window.
- **31-34 (Veteran):** At age 32 and 34, pick one body stat (**Power, Speed, or Cardio**) to drop by 1 (floor 4). **Ring IQ and Grappling never drop with age** — veterans get sharper as they slow. Spending Savings on a **Recovery Camp** between runs delays one drop by 1 year (usable twice).
- **Chronic marks:** Suffering a KO/TKO loss while entering a bout hurt (under 80% wear) adds 1 **Chronic Mark** (closing eye, bad knee, cracked chin). Each mark lowers that zone's starting health by 1 for the rest of the career.
- **Three endings:** (1) **Retire on your own terms** — open after any run from age 28+ or once you win the belt, locking your Career Ledger; (2) **Doctor's stop** — reaching **3 Chronic Marks** forces medical retirement; (3) **Aged out / cut** — turning 38, or posting three straight losing runs (<=2 wins of 8) after age 32.

---

## 2. The paths to a fight

A run is a left-to-right branching map of **4 venues x 3 columns = 12 stops**, holding **exactly 8 scored bouts** and **4 camp stops**. Keeping 8 bouts preserves today's measured Gauntlet numbers (`run_rules.json`: $100 win / $40 loss / $35 skip, a rare card every 3rd bout, an answer card after a loss, deck 15-26, max 2 copies, cut price $50 + $25 per prior cut).

**Column rhythm inside every venue:**
- **Column A (Bout):** Pick between 2 Bout lanes (different opposing art, school, or judge panel).
- **Column B (Camp):** Pick 1 of 2-3 non-bout stops (Gym, Coach, Sparring, Rest).
- **Column C (Step-Up / Finale):** In Venues 1-3, pick between a safe **Bout** or **Grading** lane and a risky **Tough** lane. In Venue 4, Column C is the **Champion** (visible from Stop 1 so you build to beat them all run).

**Four venues and their two Rule Nights (data on the ruleset card, picked at venue entry):**

| Venue (Stops) | Night A | Night B | Opponent budget |
|---|---|---|---|
| **1. Local Hall** (1-3) | **Tight Ring:** cage edge starts 1 step sooner (teaches pocket defence) | **Open Mat:** standard unified rules, no twist | Starter band (matches your early pts; Learner opponent on career bout 1) |
| **2. Regional Show** (4-6) | **Strikers' Night:** kick quota (<2 kicks/rd = -1 judge pt); clinch breaks in 1 turn | **Grapplers' Night:** referee waits 3 idle ground turns before stand-up; Control judge weight | Regional band (1-2 signatures, Row 1 trees, +1 health on Tough) |
| **3. National Tournament** (7-9) | **Knockdown Night:** full knockdown costs + extra judge pt for a drop; Damage judge weight | **Clean-Point Bracket:** open scoring after each round; Clean Strikes weight; strict 2-clinch break | National band (2-3 signatures, Row 2 trees, dual-art regulars) |
| **4. Overseas Card** (10-12) | **Bangkok / Tokyo Card:** held Thai clinch & knees OR clean-point karate scoring | **Rio / Caucasus Card:** long ground clock + cage-wall control bonus | Title band (full 34-pt cap, 3 signatures, Champion capstone +1 Read) |

**Wear with a 75% floor.** Taking heavy damage or a knockdown in a bout leaves **Wear** that lowers your starting health on the next stop — capped at a **75% floor** (you never enter a bout below 75% max health on any zone). Wear makes Rest a real choice without creating hopeless death spirals.

**How the player SEES the choice before picking.** The next **2 columns** are always open and readable, and the **Champion** at Stop 12 is pinned from Stop 1. Clicking or hovering any stop shows a plain card before you commit:
- *Bout / Tough / Grading:* opponent's **country flag & school**, **main + second art**, **point budget**, **equipped signatures**, **any scouted habit**, **Rule Night & 3 Judges' tastes**, **Wear risk** (Low / Med / High), and **exact reward** (purse, rarity, rank or belt).
- *Camp stops:* exact services, exact prices, and your live Wear bar (`88%`, with the `75% floor` marked).

**Why two routes play differently.**
- *The Belt & Health Route* (Open Mat -> Gym -> Bout -> Grapplers' Night -> Coach -> **Grading** -> Clean-Point -> **Rest** -> **Grading** -> Rio Card -> Rest -> Champion): arrives at Stop 12 at 100% health with a real belt (Row 2-3 tree and 3rd signature slot unlocked) and a trimmed 16-card deck, but fewer rare cards and smaller ladder jumps.
- *The Greedy Rival Route* (Tight Ring -> Sparring -> **Tough** -> Strikers' Night -> Gym -> **Tough** -> Knockdown Night -> Coach -> **Tough** -> Bangkok Card -> Gym -> Champion): stacks extra purse ($150/Tough), rare cards, family stamps, and fast +3 ladder jumps — but arrives near the 75% wear floor with no Rest, gambling on ending fights early before accumulated wear costs a KO or a Chronic Mark.

**Every stop kind on the map:**

| Stop kind | What happens | What it costs | What it gives | How often per run |
|---|---|---|---|---|
| **Bout** | Standard 3-round fight under the venue's Rule Night. | Time + bout Wear risk (floor 75%). | **$100 W / $40 L**, pick 1 of 3 cards (or skip +$35; loss = 1 of 2 with an answer card), +1 Mastery to art played most, ladder points. | 4-6 times (Cols A & safe C) |
| **Tough** | Ranked rival (+3 pts / 1 row ahead; build shown up front). | High Wear risk; harder fight. | **$150 W / $50 L**, rare-leaning card pick, **+1 extra Mastery**, direct ladder rank jump (or Eliminator win). | 0-3 times (optional Col C lane in Venues 1-3) |
| **Gym** | No fight; pick 1 of 3 drills (Mastery, Family Stamp, or Second Art). | Uses this venue's camp stop (skips Rest/Coach). | **+1 Mastery**, OR **1 Family Stamp** (same-kind replaces), OR unlock **Second Art** (3 defence-first cards, +1 breath until belt) / train half a school gap. | 2-3 offered (pick 0-3) |
| **Coach** | Spend Run Purse at the corner table (no fight). | Run Purse: Cut **$50** (+$25 each), Corner Card **$40**, Scout **$30**, Respec **$200 / $400 / $800** (free in Local Hall). | Tighter deck (`deckMin 15`), once-a-bout Corner Card, 1 scouted habit for next opponent (kept in rival file), or full attribute/tree respec (never on Versus). | 2-3 offered (pick 0-3) |
| **Sparring** | Safe 1-round practice vs a named art with 1 clear goal; **no Wear carries**. | Uses camp stop; no purse. | Offer of **1 card from that art's deck** + **+1 Read** at the start of your next bout (if goal met). | 1-2 offered (pick 0-2) |
| **Rest** | Corner recovery between bouts (no fight). | Uses camp stop (no cards, no mastery). | **Clear all Wear to 100%** (+1 Turn-1 breath next bout) OR **Film Study** (clear half Wear + reveal 1 habit of the Champion). | 3-4 offered (1 in every venue) |
| **Grading** | Real belt exam bout under **that art's own ruleset** (boxing match, no-gi mat, etc.). | Uses a Col C bout slot (skips Tough purse & rank jump); Wear applies. | **Real Belt / Grade** (+1 Attribute pt if under 34 cap, opens **next tree row**, unlocks **3rd signature slot** at 1st belt, lifts 2nd art +1 breath tax). | 2 offered (Venues 2 & 3 Col C) |
| **Champion** | Run finale (Bout 8) vs the venue/national title holder (shown from Stop 1). | Hardest bout; full Wear & Chronic Mark stakes. | **$250 W / $60 L**, **Belt / Mandatory win** (with 5+ of 8 wins), 50% of leftover Run Purse banked to **Savings**. | Always 1 (Stop 12) |

---

## 3. Rivals and the world moving

Six named fictional rivals anchor the 15-fighter National Ladder (joined by the 8 existing `run_rules.json` regulars — Danny Roe, Marco Vidal, Tomas Kerr, Ivo Brandt, Sami Okoro, Lev Marsh, Rui Castell, Owen Hale — plus fresh rookies as veterans retire):

| Rival (Start) | School (Country & Flag) | Build & Style | Career Arc & How They Cross Your Path |
|---|---|---|---|
| **Callum Briggs** (#11, Age 22) | Philadelphia boxing gym (USA) | Pressure Boxer (`PWR / SPD`) | Climbs alongside you; calls you out on Regional Tough stops whenever you pass him. |
| **Nadia Costa** (#7, Age 24) | Rio BJJ academy (Brazil) | Guard Hunter (`IQ / GRP`) | Thrives on Grapplers' Night; climbs to #1 Mandatory if you avoid grappling venues; remembers ducked callouts. |
| **Tarek Mansour** (#3, Age 26) | Caucasus wrestling school (Russia) | Chain Wrestler + Boxing (`GRP / PWR`) | Gatekeeper of the National Eliminator; switches to heavy cage pressure in his late 20s; fades after 32. |
| **Koji Sato** (#5, Age 25) | Tokyo dojo (Japan) | Karate + Kickboxing (`SPD / IQ`) | Hunts Clean-Point nights and Strikes judges; swaps 1 counter-card into his deck each time you rematch him. |
| **Somchai Rattana** (Champ, Age 29) | Bangkok fight camp (Thailand) | Muay Thai + Wrestling (`PWR / CRD`) | Starting National Champion; dominant 29-32, then carries wear and either drops the belt or retires around 34-35. |
| **Mateo Delgado** (Unranked, Age 19) | Havana amateur school (Cuba) | Counter Boxer (`SPD / IQ`) | Enters the ladder in Year 2; becomes the fast young #1 Mandatory hunting your belt once you hit 30+. |

**What the player SEES change between runs.** Between every run, the other 14 ladder fighters resolve 1-2 bouts using their actual builds and venue rulesets (no pure coin flips). When you return to the Career Hub, a clean **Since Last Run** card ("was -> now", S545, never a pop-up) shows at most 5 real updates:
1. **Ladder moves:** who climbed, who dropped, and who broke into the Top 5 (with up/down arrows).
2. **Belt & Mandatory news:** who won the Eliminator, who holds the #1 Mandatory tag, or if a Champion vacated/retired.
3. **Age & injuries:** e.g., "Somchai (33) out 1 run with a torn knee" or "Mateo (21) entered #12 after 4 straight KOs."
4. **Rival callout:** one rival within 3 ranks challenges you for your next run's Tough or Eliminator slot (accepting pays +$100 bonus and +2 rank jump; declining twice lets them leapfrog you to Mandatory).
5. **Judges' rotation:** the 3 judges assigned to next season's National and Overseas cards, so you see their tastes before picking a run.

---

## 4. Every menu it needs

Every new mechanic is wired to an existing or clean new screen (owner S425), shown as a decision scene with cards (S544), never a pop-up for "what changed" (S545), with names in headers only (S448):

| Screen | What it shows | Which choice it holds | What that choice changes |
|---|---|---|---|
| **Career Hub** *(between runs)* | Fighter header (name, age, record, rank, belts, Chronic Marks, Savings), Since Last Run card ("was -> now"), Rival Callout card, next season's Judges. | **Start Run** (standard or accept Callout), **Recovery Camp** (spend Savings), **Respec** (from Savings), **Retire** (28+ or Champion). | Launches the 12-stop map with locked ladder stakes; delays an age stat drop; re-allocates build; or closes career into Ledger. |
| **National Ladder** *(World tab)* | 15 ranked fighters + Champion, movement arrows, age, school flag, Mandatory & Eliminator badges, clickable Rival Files (habits found, head-to-head). | Open Rival File; **Accept / Decline** open Callout. | Pins that rival onto your next run's Tough / Eliminator stop; moves Mandatory priority if declined twice. |
| **Run Map** *(during a run)* | 4 venues left-to-right, 12 stops with simple shape icons, current token, next 2 columns readable, Rule Night banners, Champion pinned at Stop 12, Wear bar (75% floor), Run Purse, Deck count. | Pick **Venue Rule Night** (at venue entry); click next connected **Stop**. | Sets the venue's ruleset card for its bouts; travels to a Bout, Grading, Tough, or Camp stop (commits route trade-off). |
| **Build & Trees** | 5 attribute bars (1-10, ticks 4/7/10), Main + Second Art cards with Art Rating pips (1-5), two 3x3 + capstone trees with belt-locked rows, 2-3 Signature slots. | Spend Attribute / Mastery points; unlock tree nodes; **Re-slot Signatures** (free before any bout). | Updates card numbers live ("was -> now" + NEW); adds unlocked cards/stamps/signatures to your fighter's legal pool. |
| **Camp Stop Scene** *(Gym / Coach / Sparring / Rest)* | Painted scene with 2-4 choice cards showing exact cost and exact gain (no hidden rolls); Wear bar and Purse visible. | Pick 1 service: Drill / Stamp / 2nd Art (Gym); Cut / Corner / Scout / Respec (Coach); Spar goal (Sparring); Full Heal / Film (Rest). | Modifies run deck, Run Purse, Wear bar, scouted rival file, or Art Mastery; returns to Run Map. |
| **Versus & Post-Bout** *(Bout / Tough / Grading / Champ)* | Pre-bout: tale of tape, school flag, Rule Night (or Grading art rules), 3 Judges' tastes, Wear %, Rank or Belt at stake, both men's Signature slots. Post-bout: Why line, Rank or Belt earned ("was -> now"), Wear taken, 1-of-3 card reward + paid Cut. | Pre-bout: free Signature re-slot & deck cut (no attribute respec), **FIGHT**. Post-bout: pick card, **Skip +$35**, or **Cut ($50+)**. | Runs the card duel; updates run deck, purse, wear, belt/tree rows, ladder rank, mastery, and rival file. |
| **Career Ledger** *(end screen)* | Final record, belts won & defences, rivals beaten, peak build, reason career ended. | **New Fighter** (keeps unlocked arts & schools). | Saves career to Gym Records; opens fresh fighter creation. |

---

## 5. Feedback loops (with a cap on every loop)

| Loop | What feeds what | Cap / brake |
|---|---|---|
| **1. Stat snowball** | Wins -> Attribute & Mastery pts -> stronger cards -> more wins | Hard career cap **34 Attr pts** (10/bar), **10 Main / 4 Second Mastery pts**; opponents match stop & ladder budget; level-gap gate (+3 levels 60-70%, +6 <=80%). |
| **2. Greedy Tough farming** | Tough stops -> extra purse ($150) & rare cards -> easier late stops | **Wear** carries across bouts (75% floor), forcing Rest stops that give up Gym/Coach upgrades; max 1 Tough stop per venue. |
| **3. Purse -> Deck trim / Respec** | Wins -> Purse -> Cuts & Respec -> tighter counter deck -> more wins | `deckMin 15`; cut price rises **$50 -> $75 -> $100**; respec doubles (**$200 / $400 / $800**) and is barred on Versus; only 50% of leftover purse banks to Savings. |
| **4. Ladder pressure** | Wins -> higher rank -> tougher Mandatory & Overseas cards | **Self-correcting loop:** climbing brings 34-pt title opponents and Mandatory defences; ducking twice strips the belt. |
| **5. Wear death spiral** | Rough loss -> high Wear -> more losses -> Chronic Marks | **75% health floor** inside every run; 1 Rest stop guaranteed in every venue; short-term wear clears between runs; loss-answer card + $40 loss purse cushions bad streaks. |
| **6. Veteran decline** | Age 31+ -> stat drops -> harder fights -> retirement | **Ring IQ & Grappling never drop**; physical floor 4; Recovery Camp buys time; player can retire on top any run after 28 or winning the belt. |
| **7. Two-art mix** | Second art -> covers every weakness -> beats all styles | `ARTS_SCOPE` tax: **max 3 cards, +1 breath** until its first Grading belt, defence cards first, rows 1-2 / 4 pts max; deck cap + 2-3 Signature slots. |

---

## 6. What to measure first on our bot instrument (before anything is built)

1. **Map route check (200 seeded maps x 3 route styles: Safe, Greedy, Belt-First).**
   *Target:* Route choice moves Champion-clear rate by **3 to 8 percentage points**; no single stop kind is taken **> 70%** when offered; Greedy beats Safe by **<= 6 points** and takes Rest on **>= 40%** of runs because of Wear.
2. **Wear floor impact check (400 equal-budget bouts: 100% fresh vs 75% wear floor).**
   *Target:* Entering at the 75% floor costs **8 to 14 percentage points** (hurts enough to make Rest a real choice, yet the hurt fighter still wins **35-45%** so no bout is hopeless).
3. **Career budget & level-gap check (24 pts vs 30 pts vs 34 pts across all 4 venues).**
   *Target:* Equal-budget bouts hold **45-55%** across fighter styles; **+3 levels = 60-70%**, **+6 levels <= 80%**; Read premium stays **>= +8 points** at every career budget.
4. **Rule Nights & Judge Taste swing (200 bouts/cell across 4 core builds x 8 Nights x 3 Judge tastes).**
   *Target:* A favoured Rule Night shifts a build by **+4 to +8 points** (never > 10, no auto-losses); Judge Taste flips **15-25%** of close 3-round decisions (never > 35%).
5. **10-run living ladder sim (100 simulated 10-run careers of the 15-fighter ladder, no UI).**
   *Target:* The National Belt changes hands **2 to 4 times** per 10 runs; an average fighter reaches a Mandatory shot in **3 to 5 runs** and finishes a natural career in **8 to 14 runs** (ages 28-34); **< 5%** of careers stall unranked.

---

## Depth score: 8 / 10

*(DEPTH only — no fun score before play, owner S596.)*

**Why 8:** The carry-over career, 12-stop / 8-bout branching map, 75% wear floor, Grading belt gates, two Rule Nights per venue, judges with taste, and 15-fighter living ladder lock together into one tight loop without bloating scope. Every stop gives a distinct resource (health, deck control, mastery, belt rows, ladder rank, or scouting) and every feedback loop has an explicit brake.

**To reach 10/10 (most important first):**
1. **Run the 5 bot-instrument checks above** and lock the exact wear-per-knockdown formula, purse-to-savings ratio, and Rule Night swing numbers from real probe logs instead of first estimates.
2. **Write the exact ruleset data tables for all 8 Rule Nights** (legal tags, tie-up length, edge meaning, referee triggers, judge weights) and prove none pushes no-attack turns above `DEADTURN2`'s 10% cap.
3. **Design the 6 pilot Grading Exam rulesets and examiners** (Boxing, Kickboxing, Muay Thai, Wrestling, BJJ, Judo) so every Grading stop plays like a genuine belt test under that art's own rules.
4. **Specify the Rival Rematch rule** — exactly how a rival adjusts after fighting you once (capped at 1 counter-card or 1 signature swap, shown in their file) so a Run 4 rematch plays visibly differently from Run 1 without breaking readability.
5. **Balance the late-career Savings sink** (exact Recovery Camp and between-run Respec prices across 10+ runs) so Savings stays a meaningful decision in prime and veteran years instead of piling up unused.
6. **Click-test the Run Map and Between-Run World Card** with fresh players to verify that a new player reads the next 2 columns, Wear floor, and Rule Night choice in under 30 seconds without help.
