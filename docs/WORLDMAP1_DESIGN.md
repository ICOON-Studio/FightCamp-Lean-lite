# WORLDMAP1 — Three Layers of Map: City, Country, World

Design map for **Puncher's Chance** (S613). Plain words, balance and depth only before play, no code or rules changed.
Built on `docs/CAREERMAP1_DESIGN.md`, `docs/CAREERMODES1_IDEAS.md`, `docs/RUNEVENTS1_COMPARE.md`, `docs/RUNEVENTS1_EVENTS.md`, and the painted map style of `docs/careermap2/city.html`. (`docs/ARTS_SCOPE_S601.md` is not in this workspace copy; home countries below follow the brief.)

Owner's brief (S613):
- `"lets add more layers and make it feel like open world , try to make it travel anywhere in the world , example first tier is done in a big city , then in the country and then the whole world"`
- `"i expect ,gyms,tournaments,teachers and whatever else can fit , we can do a mode for career mode and andother for roguelike run"`
- `"we need events with variety"`

---

## 1. The Three Layers

Each layer has its own job, stays readable in ten seconds, and keeps all earlier layers open behind you.

### Layer 1: The City (`docs/worldmap1/city.html` — Harbour City)
- **Why it exists:** Teaches the card duel, Wear (75% floor), deck cuts, and your first art without travel fees.
- **Places held (11 signs on 4 walled districts):** 2 starter Gyms (Boxing, BJJ), 1 local Teacher, 1 Gear Shop, 1 Doctor/Clinic, 1 Local Tournament (4-man open), 1 Back-room Smoker, 1 Belt Exam / Hard Fight fork, 2 Fight Nights, 1 Road Event (`?`), plus your Home Gym (Career) and the City Champion Arena.
- **Session work:** Fight local bouts, buy 1 piece of starter gear, drill a signature with a local teacher, pass your first Art Belt Exam, and win the City Title.
- **Travel cost:** `$0` purse, `0%` Wear, `0` extra career time (walking/bus across town).
- **Unlocks Layer 2 (The Country):** Win the **City Championship** (beat the City Champ with `>= 5` of 8 season wins, or City Rank `#1`), hold **1 Art Belt**, and pay the **`$150` National Licence**. *(Roguelike Run: beat the City Boss at Bout 3.)*
- **What stays open:** Everything. Returning from Country or World lets you rest cheaply at your Home Gym, heal at the local Clinic, buy missed starter Gear, or retake a Teacher's sparring test you skipped.

### Layer 2: The Country (`docs/worldmap1/country.html` — United States)
- **Why it exists:** Adds domestic travel choices, regional fighting styles, sponsors, named rivals on the 15-fighter National Ladder, and the National Belt.
- **Places held (8 cities + 4 highway stops):** Los Angeles (home, open), Las Vegas (Grand Prix Tournament + Sponsor House), Denver (Altitude Wrestling Gym), Dallas (Clinic + Tough Fight), Chicago (Midwest Gear + Wrestling Mat), Miami (BJJ Academy + Belt Exam), Philadelphia (Boxing Teacher + Rival Callout), New York (National Arena + Overseas Port), plus 2 highway Road Events (`?`), 1 travelling Rival, and 1 road Smoker.
- **Session work:** Pick a regional route (Northern boxing/wrestling vs Southern BJJ/kickboxing), weigh domestic travel cost against prize purse and Rule Nights, answer rival callouts, and climb into the National Top 3.
- **Travel cost:** `$25–$50` purse by highway/flight distance (`$35` neighbouring city, `$50` cross-country), `-4%` Wear on long cross-country jumps without a rest day (clamped at 75% floor), `0` extra seasons (fits inside the 6-month season).
- **Unlocks Layer 3 (The World):** Reach **National Top 3** (or win the **National Belt** / **Title Eliminator**), hold **2 Art Belts** (or 1 Main Belt + Second Art unlocked), and pay the **`$300` International Ticket & Camp Deposit**. *(Roguelike Run: beat the National Boss at Bout 6.)*
- **What stays open:** All 8 domestic cities stay open. You must still defend the National Belt every 2 seasons in Career (skipping twice strips it).

### Layer 3: The World (`docs/worldmap1/world.html` — 12 Fight Capitals)
- **Why it exists:** True **"travel anywhere"** open map. Fly or sail directly to the home country of any art for its best teachers, belt exams, grand prix tournaments, and the World Belt.
- **Places held (12 named capitals connected by air and sea routes):** 10 capitals open immediately upon unlocking Layer 3; 2 elite capitals start locked behind clear gates (**Makhachkala**: requires 1 Grappling Belt; **Tokyo Grandmaster Dojo**: requires World Top 5 or 2 Art Belts).
- **Session work:** Pick any open capital you can afford, weigh airfare + jet-lag Wear against its unique teacher/belt/tournament, and build to beat the World Champion in Bangkok.
- **Travel cost:** Distance-banded airfare from your current hub: **Near `$120`**, **Mid `$180`**, **Far `$260`**. Long-haul flights cost **`-5%` Wear** (clamped at 75% floor; waived if you spend `$60` for an arrival rest day). Career time: **max 2 international trips per 6-month season** (or 1 dedicated Camp Abroad).
- **What stays open:** Your Home City and all 8 Country cities stay one click away on the layer bar (return fare `$120` back to New York, `$30` bus home).

### Twelve Named World Capitals ("Travel Anywhere")

| # | Capital (Country) | Home Art / Role | What Sits There | Why a Player Goes There | Fare from NY |
|---|---|---|---|---|---|
| 1 | **New York / LA** (USA) | Boxing & Wrestling | Home Port, National Arena, Home Gym | Cheap rest, domestic belt defences, return hub | `$0` (home) |
| 2 | **Mexico City** (Mexico) | Pressure Boxing | Altitude Boxing Gym, Body-Punch Smoker | High-cardio drills and pressure-boxing cards | `$120` |
| 3 | **Havana** (Cuba) | Counter Boxing | Amateur Footwork Teacher, No-Wear Sparring | Signature counter move + free Read without Wear | `$120` |
| 4 | **Rio de Janeiro** (Brazil) | **BJJ** | Copacabana Academy, Guard Master, Belt Exam | Best BJJ tree rows, Grappling Belt, sub grand prix | `$180` |
| 5 | **London** (UK) | Promoters & Cutmen | Major Sponsor House, Cutman, Film Analyst | Highest purse contracts and double Champion scouting | `$180` |
| 6 | **Amsterdam** (Netherlands) | **Dutch Kickboxing** | Combo Lab Gym, Gear Workshop, Sparring | Kick-combo mastery + top-tier Shin Pads / Gloves | `$180` |
| 7 | **Lagos** (Nigeria) | Power & Athleticism | Short-Notice Main Card, Rising Rivals | Double purse + fast World rank jump on short notice | `$180` |
| 8 | **Makhachkala** (Russia) | **Sambo & Wrestling** | Mountain Camp, Sambo Belt Exam *(Locked: 1 Grp Belt)* | Elite takedown/cage-control cards and Sambo Belt | `$260` |
| 9 | **Bangkok** (Thailand) | **Muay Thai** | Thai Clinch Camp, **World Champion Bout** | Clinch/elbow mastery and the World Belt finale | `$260` |
| 10 | **Seoul** (South Korea) | Precision Kicking & Physio | Sports Recovery Clinic, Distance Teacher | Treats 1 Chronic Mark (`$300` Savings) + clean-point edge | `$260` |
| 11 | **Tokyo** (Japan) | **Judo & Karate** | Kodokan Dojo, Clean-Point Open *(Locked: Top 5 / 2 Belts)* | Counter-throw signature and high-IQ clean-strike cards | `$260` |
| 12 | **Sydney** (Australia) | Mixed-Art Open | Pacific 3-Fight Grand Prix, Outfitter | Big tournament purse + trophy gear item | `$260` |

---

## 2. Two Modes on the Same Three Layers

- **Roguelike Run (one sitting, fresh draw):** Plays all three layers as one 12-stop, **8-bout** World Tour (**City:** 2 bouts + 1 camp/place + City Boss; **Country:** 2 bouts + 1 camp/place + National Boss; **World:** 1 bout + 1 camp abroad + World Champion). Each run draws a fresh set of gyms, teachers, shops, and `?` road events from that layer's pool. Only unlocks carry over (arts, schools, teachers met, gear unlocked). Moving to the next layer is one-way inside a run.
- **Career (one fixed world that stays and ages):** One fighter from age 20 to 38 on one fixed City, fixed 8-city Country, and fixed 12-capital World. Teachers remember you and teach each signature once; rivals climb, travel, age, and call you out; tournaments run on fixed seasonal dates. Each 6-month **Season** is an 8-bout / 12-stop route across your unlocked layers (Seasons 1–2 City, Seasons 3–5 Country, Seasons 6+ World & home defences). All unlocked layers stay open to revisit.

### Place Kinds x Layer x Mode

| Place Kind | City (L1) | Country (L2) | World (L3) | Roguelike Run | Career |
|---|---|---|---|---|---|
| **Gym of an art** | 2 (Boxing, BJJ) | 3 (Boxing, Wrestling, BJJ) | 7 (all home arts) | Fresh draw; +1 Mastery / 2nd Art | Fixed; remembers drills |
| **Teacher** | 1 (local hand) | 2 (regional masters) | 4 (world masters) | Sparring test -> 1 run signature | Teaches 1 signature **once** per career |
| **Tournament** | 1 (4-man open) | 1 (Las Vegas Grand Prix) | 2 (Tokyo, Sydney) | Max 1 entered per run | Fixed seasonal dates; trophy kept |
| **Fight night / Hard fight** | 3–4 | 4–5 | 4–5 | Core 8-bout spine | Core 8-bout season + Ladder moves |
| **Belt exam** | 1 (starter belt) | 2 (regional arts) | 4 (home-art exams) | Opens next tree row in run | Permanent real Belt + 3rd sig slot |
| **Gear shop** | 1 (starter gear) | 1 (Chicago mid-tier) | 2 (Amsterdam, Sydney) | Max 2 slots; resets on run end | Max 2 slots; wears after 2 seasons |
| **Doctor / Physio** | 1 (clinic) | 1 (Dallas clinic) | 1 (Seoul clinic) | Heal `+15%` Wear (`$50`) | Also heals 1 Chronic Mark (`$300` Sav) |
| **Manager & Sponsors** | 0 | 1 (Las Vegas) | 1 (London) | 1 active deal (V2) | Season contract with win condition |
| **Short-notice offer** | 0 | 1 (random city) | 1 (Lagos / random) | Double purse, no scout, low health | Same + fast rank jump |
| **Back-room smoker** | 1 (Pier 9) | 1 (road) | 1 (Mexico City) | Unscored 1-rd cash/rare fight | Same; no ladder rank |
| **Bookmaker** | 0 | 1 (Las Vegas, V2) | 0 | 1 bet/layer, max `$80` stake (V2) | Excluded (career uses Sponsors) |
| **Camp abroad** | 0 | 0 | 10+ capitals | 1 abroad stop in World act | Max 2 trips/season; age ticks |
| **Rival on the road** | 1 | 2–3 | 2–3 | Grudge bonus fight | Persistent Rival File, ageing, callouts |
| **Home gym** | 1 (Career only) | Accessible via return | Accessible via return | Not used | Cheap rest, sparring, late seminars |
| **Road event (`?`)** | 1–2 | 2 | 1–2 | Uses `RUNEVENTS1` 28-event pool | Same pool + state/age triggers |

---

## 3. The Numbers That Keep It Small

- **Places shown at once:** Never dump a cluttered world. **City:** 10–11 signs across 4 districts. **Country:** 8 cities + 3–4 highway stops. **World:** 12 capitals with at most 4–6 active routes/offers lit at one time.
- **Layer length in fights:**
  - *Roguelike Run (8 bouts total):* City = **3 bouts** (incl. City Boss), Country = **3 bouts** (incl. National Boss), World = **2 bouts** (incl. World Champ).
  - *Career (8 bouts/season):* City = **1–2 seasons** (8–16 bouts), Country = **2–3 seasons** (16–24 bouts), World = **3–6 seasons** (24–48 bouts) until retirement (age 28–38).
- **Left out of Version 1:** Real-time day calendar on the map; 17 weight classes or multiple world sanctioning bodies; Bookmaker; Sponsors; Home Gym upkeep; gear crafting/durability; custom flight mini-games; 12 unique city backdrops (reuse 4 painted venue scenes + canvas maps).
- **Smallest First Version (V1) that still feels like a world:**
  - Build **Roguelike Run first** (one sitting, 8 bouts / 12 stops across all 3 layers; every place works in Career later).
  - **City:** 4 districts, 6 place signs (2 Gyms, 1 Teacher, 1 Gear Shop, 1 Event, City Boss).
  - **Country:** 6 cities (LA, Vegas, Dallas, Chicago, Philly, NY), 1 Tournament, 1 Belt Exam, 1 Doctor, 2 Road Events, National Boss.
  - **World:** 6 capitals (USA, Thailand, Brazil, Japan, Russia, Netherlands) — travel to **any** open capital for 1 Camp Abroad + World Champion bout.
  - **7 place kinds only in V1:** Fight/Hard Fight, Gym, Teacher, Belt Exam, Doctor/Rest, Gear Shop (2 slots), Road Event (`?`).

---

## 4. Feedback Loops and Hard Caps

| Loop Opened by the Layers | Runaway Risk Without a Cap | Hard Cap / Brake |
|---|---|---|
| **1. Travel -> Better Teacher -> Wins -> Travel** | Farming world teachers every stop to max signatures and steamroll the belt. | Distance airfare (`$120/$180/$260`); **max 2 international trips/season** (1 in Run); each Teacher teaches **1 move/perk ONCE per career**; `-5%` jet-lag Wear (floor 75%). |
| **2. Early Layer Skip** | Jumping past City to grab World payouts early. | Layer unlock gates (City Belt + 1 Art Belt + `$150`; Top 3/National Belt + 2 Belts + `$300`); skipping optional City stops **never** pays skipped purses or rare pity, leaving jumpers under-belted against cap-budget foes. |
| **3. Backtracking Rookie Farm** | Flying home to beat City rookies for easy cash and rank. | Lower-layer fights pay **capped `$60` local purse** and **`0` National/World rank** once you outrank that tier; ducking National/World Mandatory twice strips your belt. |
| **4. Tournament + Sponsor + Smoker Cash** | Stacking 3 purses + sponsor bonus + smoker to trim deck to 15 early. | **Max 1 Tournament/run**; **max 1 Sponsor** at a time (broken deal loses sponsor + `-1` Rank); **all non-bout net purse capped at `+$200`/run** (`RUNEVENTS1`). |
| **5. Gear Stacking** | Buying relics in every city until stats break. | **Hard cap 2 equipped Gear slots** (3rd replaces 1); max 1 shop buy per layer; Career gear wears out after 2 seasons unless repaired. |
| **6. Clinic Replacing Rest** | Paying `$50` at doctors to skip every Rest stop on greedy routes. | Clinic heal capped at **`+15%`/visit** and **`+20%` total non-Rest heal/run** (`RUNEVENTS1`); healing 1 Chronic Mark costs `$300` Savings + 1 bout slot (max 1/career). |
| **7. Event / Gamble / Cut Loops** | Exceeding `RUNEVENTS1` economy or Wear floor. | Every `RUNEVENTS1` cap enforced verbatim: `<= 3` `?` stops, `<= +$200` net event purse, `<= +2` event Mastery, `<= +1` event Rank, `<= 1` Event Cut (`$50+$25` ladder, `deckMin 15`), `<= 1` Gamble, `<= +$100` direct Savings, **75% Wear floor**. |

---

## 5. One-Rep Trials (Walked by Hand Against `RUNEVENTS1` Caps)

### Trial A: One Roguelike World Tour Run (8 Bouts / 12 Stops Across All 3 Layers)
*Start:* Fresh Boxer, Deck 16, Purse `$0`, Wear `100%`, Gear `0/2`, Belts `0`.

| Stop | Layer & Place | Decision & Travel Cost | Purse | Deck | Wear | Caps Running Total |
|---|---|---|---|---|---|---|
| 1 | **L1 City** — Local Hall Bout | Win vs Danny Roe (`$0` travel); take `body_hook` | `$100` | 17 | 94% | Events `0/3` |
| 2 | **L1 City** — Harbour Gear Shop | Buy *Horsehair Gloves* (`-$90`) | `$10` | 17 | 94% | Gear `1/2` |
| 3 | **L1 City** — Local Bout + Teacher | Win (`+$100`, skip `+$35`); pass Alvarez test (`Liver Hook`) | `$145` | 17 | 86% | Teacher `1/1` local |
| 4 | **L1 City** — **City Boss** (Kerr) | Win (`+$150`, rare card) -> **Layer 2 Open!** | `$295` | 18 | 78% | Boss 1/3 |
| 5 | **L2 Country** — Dallas Clinic & Bout | Bus (`-$35`), Clinic heal (`-$50`, `+15%`), Win (`+$100`, cut `-$50`) | `$260` | 17 | 88% | NonRestHeal `+15%/20%` |
| 6 | **L2 Country** — Highway `?` (`#14 1A`) | Front `$60` to broke promoter (arms Chain 1B) | `$200` | 17 | 88% | **Events `1/3`**, EvPurse `-$60` |
| 7 | **L2 Country** — Philly Belt Exam | Bus (`-$35`), Pass Boxing Exam (Belt #1, Row 2 open) | `$165` | 18 | 80% | Belts `1` |
| 8 | **L2 Country** — **National Boss** (NY) | Bus (`-$25`), Win (`+$150`, rare) -> **Layer 3 Open!** | `$290` | 19 | 75% | Boss 2/3 (Wear floor `75%`) |
| 9 | **L3 World** — Fly to **Rio** (Camp) | Flight (`-$180`, `-5%` clamped at `75%`), BJJ Gym (`+1` Mastery) | `$110` | 19 | 75% | Camp Abroad `1/1`, Wear `75%` |
| 10 | **L3 World** — Rio Bout + `?!` (`#15 1B`) | Win (`+$100`, skip `+$35`); Grateful Promoter: `+$130` + 1 Cut | `$375` | 18 | 75% | **Events `2/3`**, EvPurse `+$70`, EvCut `1/1` |
| 11 | **L3 World** — Fly to **Bangkok** (Rest) | Finale flight (`-$260`), Rest stop -> `100%` Wear + `+1` Breath | `$115` | 18 | **100%** | Rest vital before Boss |
| 12 | **L3 World** — **World Champ** (Somchai) | Win (8-0 tour; `+$250`) -> **World Belt Won** | `$365` | 18 | 84% | **ALL CAPS PASS** |

### Trial B: One Career Season (Season 5, Age 24, National #4 -> Unlocking World)
*Start:* Boxer+Wrestling, 32/34 Attr, Deck 16, Run Purse `$0`, Savings `$420`, Wear `100%`, 1 Belt. *(8 bouts + 4 camp/event stops = 12 stops.)*

| Stop | Layer & Place | Decision & Travel Cost | Purse | Deck | Wear | Rank / Caps |
|---|---|---|---|---|---|---|
| 1 | **L1 City** (Return) — Home Bout | `$0` travel; Win (`+$60` local cap, skip `+$35`) | `$95` | 16 | 95% | `#4` (`0` rank from L1) |
| 2 | **L1 City** — Home Gym | Free rest/drill: `+1` Boxing Mastery | `$95` | 16 | 95% | Home perk used |
| 3 | **L2 Country** — Chicago Bout | Bus (`-$40`); Win (`+$100`, take `sprawl`) | `$155` | 17 | 89% | `#4` |
| 4 | **L2 Country** — Philly Tough (Briggs) | Bus (`-$35`); Win (`+$150`, rare card) | `$270` | 18 | 81% | **`#2`** |
| 5 | **L2 Country** — Highway `?` (`#21`) | Judges' Dinner: pay `$40` for `+1` decision tiebreak | `$230` | 18 | 81% | **Events `1/3`**, EvPurse `-$40` |
| 6 | **L2 Country** — Miami Belt Exam | Flight (`-$45`, `-4%` Wear); Pass Wrestling Belt #2 | `$185` | 19 | 77% | Belts `2` (L3 gate met) |
| 7 | **L2 Country** — NY Eliminator | Flight (`-$35`); Win (`+$150`) -> `#1`; `$300` Sav L3 Ticket | `$300` | 19 | 75% | **Layer 3 Open!** Sav `$120` |
| 8 | **L3 World** — Fly **Havana** (Camp) | Flight (`-$120`, `0%` short haul); Footwork Teacher (`+1` sig) | `$180` | 19 | 75% | Abroad `1/2`, Teacher `1/1` |
| 9 | **L3 World** — Havana Bout | Win (`+$100`, skip `+$35`) | `$315` | 19 | 75% | Wear floor `75%` |
| 10 | **L3 World** — Bangkok Undercard | Flight (`-$260`, `-5%` clamped `75%`); Win (`+$100`, skip `+$35`) | `$190` | 19 | 75% | Abroad `2/2` |
| 11 | **L3 World** — Bangkok `?` (`#28B`) | Paid spar (`-$90`) scouts Champ; `0` Wear risk | `$100` | 19 | 75% | **Events `2/3`**, EvPurse `-$130` |
| 12 | **L3 World** — **Bangkok Card** | Win (8-0; `+$250` -> 50% banks `+$175` Sav); Age `24.5` | `$350` | 19 | 75% | Sav `$295` · **ALL CAPS PASS** |

*Cap verification (both trials):* Events `2/3 <= 3` | Net Event Purse `+$70` / `-$130 <= +$200` | Non-Rest Heal `+15%` / `0% <= +20%` | Event Cut `1/1` / `0/1 <= 1` | Abroad Trips `1/1` / `2/2` | Min Wear `75% >= 75%` floor | Gear `1/2 <= 2`.

---

## 6. Balance & Depth Check (Before Play)

- **Balance & Depth (8 / 10 — no fun score before play):** Three layers give clear spatial progression without adding new combat rules or breaking the 8-bout / 12-stop economy. Every travel choice trades real purse and Wear for art-specific teachers, belt exams, or rank; backtracking stays useful for cheap Home Gym rest without allowing rank farming.
- **To reach 10/10 (measure on bot instrument first):**
  1. Run 300 seeded World Tour runs comparing Stay-Home vs 1-Abroad vs 2-Abroad routes: verify airfare keeps abroad win-rate edge within `+2` to `+6` points (never mandatory, never a trap).
  2. Probe Gear (2 slots) across 400 bouts: confirm no single gear item shifts win rate by more than `+4` points.
  3. Run a 10-season Career sim verifying that Layer 1 -> Layer 2 unlocks in Seasons 1–2, Layer 2 -> Layer 3 unlocks in Seasons 3–5, and backtracking stays under 25% of late-career bouts.
