# FIGHT4MMA1 - revision 1 after critics A and B: result (S594)

2 Dec 2026 - Node greybox revision after `ops/research/MMACRIT1_A.md` and `ops/research/MMACRIT1_B.md`. Node only; no page,
picture, HTML or Godot touched; `fight4_*.mjs` untouched (`FIGHT4_CHECK ok=113 bad=0`).

- Design map & critic disposition (`Revision 1 (S594)`): `ops/research/FIGHT4MMA_MAP_S591.md` (section 10).
- Greybox: `proto/twohands/core/fight4m_rules.mjs`, `fight4m_bots.mjs`, `fight4m_sim.mjs`, `fight4m_check.mjs` ->
  `FIGHT4M_CHECK ok=121 bad=0` (up from `105`, forced-dice unit checks on every new rule and gap fix).
- Saved runs: `ops/research/s594_fight4m/` (`trial1_blade_anvil.txt`, `trial2_anvil_vine.txt`, `l1_seed41..44.txt`,
  `l2_seed41..44.txt`, `habits_lines_hn30_l1.txt`, `stepA_4seeds.txt`, `summary_4seeds.txt`).

## The answer in one paragraph

Taking both critics' mechanics behind `TUNE` switches - **Hips back** (`-30` to answer shots, miss = stuffed window),
**Shoot under first against kicks** (`-20` vs uncommitted Mid punches), **merged Check into Block low** and **cut dead
standing Catch / Tie Up**, **clinch ties (`0..2`) with Pummel** and **clinch-only Pull Guard** (puller leads once),
**control points by rung (`0 / 1 / 2`)**, **Frame** replacing bottom filler (`Punch from Below` Trade-only, `+1` clinch/ground
Trade tax), and a **3-squeeze hold race** (`+1` lock per squeeze, failed squeeze `-1` lock, **Hold and Hit**, wrestler
**Stack**) - closes every hole found in S591 and passes every bar on both bots (`level=1` and `level=2`, 4 seeds `41..44`,
`60` bouts a pairing per seed = `1,440` bouts each):
- **Styles (`42-58%`):** L1 `52.9 / 49.2 / 53.2 / 44.7%`; L2 **`49.2 / 49.7 / 53.6 / 47.5%`**.
- **Pairings (`40-60%`):** L1 `44.2-57.5%` (all 6 inside); L2 **`42.5-56.7%`** (all 6 inside).
- **Early endings (`25-40%`):** **`30.7%`** on L1 (`KO 52.0%, sub 22.4%, body 19.5%, legs 5.0%, 3kd 1.1%`) and **`30.7%`**
  on L2 (`KO 54.8%, sub 21.3%, body 20.8%, legs 2.7%, 3kd 0.5%`), up from S591's `19.0%`.
- **Every card & answer `>=3%` of offered:** **zero** leads and **zero** answers below `3%` on L1 (`min: out 3.7%, roll 4.3%`),
  L2 (`min: out 3.2%, roll 3.6%`), and Step-A-only (`min: bhook 7.1%, roll 5.4%`).
- **Habits & fixed lines (`<=60%` in every pairing):** Critic A's `shoot` wins `25.8%` v L1 (`max pair 51.7%`) and `29.1%`
  v L2 (`max pair 50.0%`), down from `80%` v Boxer; `grind` wins `43.0%` v L1 (`max pair 55.0%`) and `41.9%` v L2 (`max pair
  60.0%`); new lines `headkick` (`6.6-10.6%`, `max pair 32.5%`) and `underhook` (`7.4-10.2%`, `max pair 25.0%`) and all 5
  existing lines (`1.0-12.1%`, `max pair 45.0%`) sit well under `60%`. Level-2 beats Level-1 **`53.7%`** across all 4 seeds.

---

## 1. Main 4-seed tables (`seeds 41..44`, `n=30` = `60` bouts/pairing/seed, `1,440` bouts per bot)

Reproduced directly from committed defaults:
- `node proto/twohands/core/fight4m_sim.mjs n=30 seed=41 level=1` -> matches `ops/research/s594_fight4m/l1_seed41.txt`
- `node proto/twohands/core/fight4m_sim.mjs n=30 seed=41 level=2` -> matches `ops/research/s594_fight4m/l2_seed41.txt`

### Styles & early endings (bars: styles `42-58%`, early endings `25-40%`)

| bot (`1,440` bouts) | Boxer (`hands`) | Kicker (`blade`) | Wrestler (`anvil`) | Sub man (`vine`) | ending early | draws |
|---|---|---|---|---|---|---|
| **Level 1** (`l1_seed41..44`) | **52.9%** (60.3/55.6/45.0/50.8) | **49.2%** (47.8/42.2/54.4/52.2) | **53.2%** (50.8/54.4/53.3/54.4) | **44.7%** (41.1/47.8/47.2/42.5) | **30.7%** (32.8/30.8/28.9/30.3) | 0.22% |
| **Level 2** (`l2_seed41..44`) | **49.2%** (47.2/47.5/50.6/51.4) | **49.7%** (50.0/53.1/48.9/46.7) | **53.6%** (58.1/52.5/51.7/52.2) | **47.5%** (44.7/46.9/48.9/49.7) | **30.7%** (34.4/28.1/29.2/31.1) | 0.58% |

**Level-2 vs Level-1 (`THINK`, `180` bouts/seed = `720` bouts):** Level-2 wins **`53.7%`** (`53.9% / 53.1% / 54.4% / 53.3%` —
ahead on all 4 seeds). Notably, Level-2 uses **Hips back** `1.37` times a bout vs Level-1's `0.92`, anticipating answer shots
on its multi-step look-ahead.

### Pairings (`240` bouts per pairing per bot; bar: `40-60%`)

| pairing (row win %) | Level 1 (4-seed mean & seeds 41/42/43/44) | Level 2 (4-seed mean & seeds 41/42/43/44) |
|---|---|---|
| `hands v blade` | **54.2%** (58.3 / 66.7 / 36.7 / 55.0) | **56.7%** (58.3 / 51.7 / 61.7 / 55.0) |
| `hands v anvil` | **51.7%** (60.0 / 56.7 / 50.0 / 40.0) | **42.5%** (34.2 / 43.3 / 46.7 / 45.8) |
| `hands v vine` | **52.9%** (62.5 / 43.3 / 48.3 / 57.5) | **48.3%** (49.2 / 47.5 / 43.3 / 53.3) |
| `blade v anvil` | **44.2%** (41.7 / 40.0 / 41.7 / 53.3) | **51.0%** (51.7 / 55.8 / 51.7 / 45.0) |
| `blade v vine` | **57.5%** (60.0 / 53.3 / 58.3 / 58.3) | **54.6%** (56.7 / 55.0 / 56.7 / 50.0) |
| `anvil v vine` | **55.7%** (54.2 / 60.0 / 51.7 / 56.7) | **54.4%** (60.0 / 56.7 / 53.3 / 47.5) |

### Stoppages & places

| bot | stoppages | knockout | submission | body shot | legs | 3 knockdowns | stand % | clinch % | ground % (w/ grappler) |
|---|---|---|---|---|---|---|---|---|---|
| **Level 1** | 442 (`30.7%`) | **52.0%** (230) | **22.4%** (99) | **19.5%** (86) | **5.0%** (22) | **1.1%** (5) | 61.6% | 15.7% | **22.8%** (**24.5%**, `77.7%` >10% ground) |
| **Level 2** | 442 (`30.7%`) | **54.8%** (242) | **21.3%** (94) | **20.8%** (92) | **2.7%** (12) | **0.5%** (2) | 61.0% | 17.3% | **21.8%** (**23.3%**, `74.8%` >10% ground) |

### Step A alone (`tune=grapple:0`, 4 seeds `41..44`, `n=15` = `720` bouts, `stepA_4seeds.txt`)
- Pure striking check (grappling off): `hands 62.0%, blade 58.9%, anvil 39.0%, vine 40.1%`; **`hands v blade 61.7%`**;
  early endings `38.6%` (`KO 81.7%, legs 10.8%, body 7.2%`); **zero** leads (`min: bhook 7.1%`) or answers (`min: roll 5.4%`)
  under `3%`. Turning `grapple:1` back on lifts Wrestler (`+14.2%`) and Submission man (`+4.6%` L1 / `+7.4%` L2) into parity.

---

## 2. Every card & answer picked as `% of offered` (bar: `>= 3.0%` of offered)

Every legal card in `f.list` (standing with affordable step reach, clinch, top, bottom, hold) and every offered answer in
`answers(G)` is counted on each real beat. **No card or answer falls below `3.0%` on either bot.**

### Leads (`29` active lead cards; `tie` & `bpunch` gated off as leads by `tieLead: 0, bpunchAnsOnly: 1`)

| card | L1 picked / offered | L2 picked / offered | card | L1 picked / offered | L2 picked / offered |
|---|---|---|---|---|---|
| `out` (Step Out) | **3.7%** (227/6198) | **3.2%** (216/6756) | `cross` | **30.1%** (7046/23432) | **30.9%** (7103/22994) |
| `pummel` | **3.9%** (241/6174) | **3.9%** (261/6735) | `gsub` (Triangle) | **36.9%** (735/1992) | **35.0%** (651/1858) |
| `teep` | **4.1%** (985/24016) | **5.0%** (1184/23576) | `headk` | **40.4%** (2429/6009) | **34.7%** (2005/5784) |
| `bhook` | **5.5%** (325/5904) | **4.3%** (253/5828) | `over` | **44.7%** (2695/6031) | **41.4%** (2467/5952) |
| `trip` | **6.2%** (382/6135) | **6.3%** (423/6663) | `squeeze` | **45.8%** (396/865) | **46.3%** (382/825) |
| `bodyk` | **8.2%** (1931/23463) | **7.6%** (1747/23029) | `jab` | **50.5%** (12141/24046) | **55.0%** (12975/23609) |
| `rise` (Stand Up) | **10.5%** (482/4599) | **12.7%** (554/4362) | `elbow` | **51.5%** (2494/4841) | **49.9%** (2549/5112) |
| `tsub` (Arm Lock) | **11.9%** (321/2693) | **12.5%** (309/2476) | `hhit` (Hold & Hit) | **53.3%** (468/878) | **52.1%** (441/846) |
| `sweep` | **12.4%** (248/1992) | **12.6%** (235/1858) | `hknee` | **53.6%** (1687/3147) | **52.5%** (1878/3575) |
| `shot` (Takedown) | **12.6%** (2928/23204) | **13.5%** (3079/22748) | `gpunch` | **56.2%** (2503/4457) | **57.4%** (2419/4214) |
| `upper` | **16.3%** (1758/10810) | **13.5%** (1453/10799) | `frame` | **61.3%** (1715/2799) | **63.4%** (1651/2604) |
| `knee` | **16.9%** (4838/28547) | **18.0%** (5139/28629) | `pass` | **66.8%** (2498/3740) | **68.6%** (2425/3534) |
| `lowk` | **17.3%** (4046/23374) | **16.4%** (3768/22949) | `hook` | **18.1%** (5164/28547) | **18.6%** (5316/28629) |
| `pull` (Pull Guard) | **18.2%** (1129/6197) | **17.0%** (1147/6755) | `bjab` | **22.0%** (5293/24046) | **20.9%** (4924/23609) |
| `esc` (Get Up) | **22.6%** (773/3418) | **22.6%** (726/3206) | — | *under 3%:* **NONE** | *under 3%:* **NONE** |

*(Compare S591: `pull` was `0.1-0.2%`, `shot` was `1.9-2.4%`, `tie` was `1.2%`.)*

### Answers (`13` active answer types; `Check` merged into `block:body`, `Catch` gated off)

| answer | L1 picked / offered | L2 picked / offered | answer | L1 picked / offered | L2 picked / offered |
|---|---|---|---|---|---|
| `roll` | **4.3%** (1029/23717) | **3.6%** (827/23157) | `grd` (Sprawl/Defend) | **16.6%** (4789/28771) | **14.9%** (4415/29599) |
| `pummel` | **4.3%** (268/6177) | **5.6%** (377/6722) | `block:head` | **16.7%** (6342/37863) | **16.8%** (6299/37426) |
| `back` (Step back) | **6.4%** (1499/23405) | **6.7%** (1533/22909) | `esc` (Hold Escape) | **18.0%** (152/846) | **18.3%** (144/789) |
| `shoot` (Shoot under) | **6.7%** (1377/20673) | **5.7%** (1163/20420) | `trade` | **20.1%** (7522/37365) | **21.1%** (7786/36892) |
| `block:body` (+Check) | **7.2%** (2715/37863) | **6.8%** (2539/37426) | `slip` | **30.3%** (7183/23717) | **30.8%** (7129/23157) |
| `in` (Step in) | **9.1%** (1353/14801) | **9.9%** (1456/14771) | `stack` (Hold Stack) | **32.7%** (277/846) | **32.1%** (253/789) |
| `clinch` | **13.1%** (2801/21345) | **13.9%** (2927/21067) | *under 3%:* | **NONE** | **NONE** |

---

## 3. Critic A's habits & fixed lines by pairing (bar: no habit or line `> 60%` in any pairing)

Each ordered pairing `a>b` tests fighter `a` running the habit/line against fighter `b` running the house bot (`L1` at
`hn=30, ln=30` = `120` bouts per ordered pair across 4 seeds in `habits_lines_hn30_l1.txt`; `L2` at `hn=15, ln=10` in
`l2_seed41..44.txt`).

| habit / fixed line | overall v L1 | max ordered pair v L1 | top pairings v L1 (4-seed mean) | overall v L2 | max ordered pair v L2 |
|---|---|---|---|---|---|
| **HABIT `shoot`** *(answers Shoot under whenever legal)* | **25.8%** | **51.7%** (`anvil>blade`) | `anvil>blade 51.7%`, `anvil>hands 41.6%`, `vine>hands 39.2%`, `vine>blade 38.3%`, `anvil>vine 33.3%` | **29.1%** | **50.0%** (`anvil>blade`) |
| **HABIT `grind`** *(top: Ground Punch only; bot: Get Up/Frame)* | **43.0%** | **55.0%** (`anvil>vine`) | `anvil>vine 55.0%`, `hands>blade 52.5%`, `hands>anvil 47.5%`, `hands>vine 46.7%`, `anvil>hands 45.8%` | **41.9%** | **60.0%** (`hands>blade`) |
| **LINE `headkick`** *(Mid/Long Head Kick + Trade every answer)* | **6.6%** | **13.3%** (`hands>blade`) | `hands>blade 13.3%`, `blade>vine 11.6%`, `blade>anvil 10.0%` *(at `ln=10`: `8.3%`, max `22.5%`)* | **10.6%** | **32.5%** (`blade>hands`) |
| **LINE `underhook`** *(Clinch -> Pummel -> Knees / Trip)* | **7.4%** | **17.5%** (`blade>anvil`) | `blade>anvil 17.5%`, `blade>hands 11.7%`, `vine>hands 9.2%` *(at `ln=10`: `5.0%`, max `15.0%`)* | **10.2%** | **25.0%** (`blade>anvil`) |
| **LINE `legs`** *(only Low Kicks)* | **12.1%** | **45.0%** (`blade>hands`) | `blade>hands 45.0%`, `anvil>hands 27.5%`, `anvil>vine 22.5%` | — | — |
| **LINE `shots`** *(only Takedowns)* | **5.0%** | **25.0%** (`vine>hands`) | `vine>hands 25.0%`, `anvil>hands 7.5%`, `vine>blade 5.0%` | — | — |
| **LINE `pull`** *(Clinch -> Pull Guard)* | **1.5%** | **10.0%** (`blade>anvil`) | `blade>anvil 10.0%`, `vine>hands 5.0%`, `blade>hands 2.5%` | — | — |
| **LINE `stall`** *(Jab-Cross, stalls on ground)* | **1.0%** | **7.5%** (`hands>anvil`) | `hands>anvil 7.5%`, `blade>anvil 2.5%`, `blade>vine 2.5%` | — | — |
| **LINE `random`** *(uniform legal choices)* | **8.6%** | **20.0%** (`anvil>vine`) | `anvil>vine 20.0%`, `hands>anvil 12.5%`, `blade>anvil 12.5%` | — | — |

*(Compare Critic A's S591 break: `HABIT shoot` won `80.0%` for `anvil>hands` and `72.5%` for `vine>hands` — now `41.6%` and
`39.2%` v L1, `43.4%` and `46.7%` v L2.)*

---

## 4. Feedback loops, their caps, and measured numbers (`1,440` bouts each, 4 seeds)

| feedback loop | `TUNE` caps that bound it | measured on Level 1 (`41..44`) | measured on Level 2 (`41..44`) |
|---|---|---|---|
| **1. Clinch ties** | `clinchMax: 4` referee break; `tieHoldCost: 1` st/exch to hold ties (gassing at `0` drops `1` tie); `out` with ties costs `0` st, `+15`, ignores Defend; `tradeTax: 1` | `2,688` runs, **mean `3.14` exch, longest `4`**; a bout: clinches `1.60`, pummels won `0.15`, pulls `0.46`, ref breaks `0.56` | `2,954` runs, **mean `3.21` exch, longest `4`**; a bout: clinches `1.71`, pummels won `0.20`, pulls `0.45`, ref breaks `0.64` |
| **2. Hold race** | `squeezeOne: 1` (3 squeezes to tap; crit drains `+2` st); `failLoosen: 1` (stopped/missed squeeze `-1` lock); `escHold0: 35, escHoldL: 5`; `stackAns: 1` (`stack0: 38`); `2` st/squeeze | **holds started `0.35`/bout, taps `0.07`** (`20%` of holds), **escapes `0.16` of `0.30` tries** (`stacks 0.07/0.19`), **loosened out `0.09`**, let go `0.01` | **holds started `0.32`/bout, taps `0.07`** (`22%` of holds), **escapes `0.14` of `0.28` tries** (`stacks 0.06/0.17`), **loosened out `0.08`**, let go `0.02` |
| **3. Shot first under a kick** | `shootKickFirst: 1` (miss eats kick with `+10` wrong-read crit & `+2` dmg); `hipsBack: 1, hipsPen: 30` (miss = `stuffed` window + `freeStuffKnee`); `shootUncommit: 20` | **all shots `1.78`/bout, stuffed `5.8%`** (lead shots `0.86` [in `47.2%`, sprawled `10.9%`], answer shots `0.92` [in `56.1%`, stuffed `1.1%`]), Hips back `0.92`, stuffed knees `0.09` | **all shots `1.70`/bout, stuffed `5.9%`** (lead shots `0.92` [in `48.4%`, sprawled `9.2%`], answer shots `0.78` [in `53.8%`, stuffed `2.0%`]), Hips back `1.37`, stuffed knees `0.10` |
| **4. Control points by rung** | `ctrlByRung: 1` (`Guard 0, Side 1, Mount 2`); `guardQuiet: 1` (Guard punches don't reset `standQ: 3`); `topCost: 1` st/exch; `botFrame: 1` (`+25` Get Up, `-25` top Defend) | **Guard `1.92` exch (`0.00` pts), Side `2.24` (`2.24` pts), Mount `0.99` (`1.98` pts)**; frames `0.58`, ref stand-ups `0.65`, **bottom got up `0.02`, recovered guard `0.13`, reversals (sweep+stack) `0.13`** | **Guard `1.81` exch (`0.00` pts), Side `2.09` (`2.09` pts), Mount `0.92` (`1.83` pts)**; frames `0.57`, ref stand-ups `0.59`, **bottom got up `0.03`, recovered guard `0.11`, reversals (sweep+stack) `0.14`** |

---

## 5. Hand-read trials, B8 trace, and round-by-round calibration

### B8 trace (why S591 threw two Head Kicks in one combination)
Reproduced on S591 `Blade v Anvil` seed `41`, R1 exchange 3: `Blade` led a legal 3-card plan `['bjab', 'cross', 'headk']`
(`kickLast: 1` checked only `plan.combo`). `Head Kick` landed a **CRIT**, calling `openPress()`, which built press options from
`payable()` - offering a **second `headk`** in the same exchange. Fixed via `TUNE.noKickAfterKick: 1` (and `noKickSlipCounter: 1`
so slipping a punch counters with hands, not a Head Kick), locked down by forced-dice checks in `fight4m_check.mjs`.

### What the 4-bout logged one-rep trials caught (`trial1_blade_anvil.txt`, `trial2_anvil_vine.txt`)
1. **Clinch deadlock via `Defend`:** in R1 trials, `Defend` stopped `Step Out` at `73%` and `Frame` at `65%`, trapping fighters
   until the referee intervened. Fixed by making `Step Out` unstoppable (and `0` st) when holding ties, adding `outGrdPen: 25` at
   neutral ties, and adding `frameGrdPen: 25` + `frameStop: 25` so framing opens real escapes and guard recoveries.
2. **Submission novices hunting Triangle/Arm Lock:** `Hands` (`bjj 3`) and `Blade` (`bjj 4`) attempted low-odds holds that
   gave up position; fixed via novice sub penalty (`6 x (bjj - 5)` below `5`) and `bjj`-scaled hold valuation in `lockFor()`.
3. **Hold races verified exchange-by-exchange:** in `trial2_anvil_vine.txt`, `Vine` pummelled in the clinch, pulled guard,
   framed, hit Triangle to lock `1`, traded `Hold and Hit` vs `Defend` (loosening or tightening 1 step at a time), while `Anvil`
   answered bottom holds with `Stack` (`wrestling 8 v bjj 8`) to smash to `Side` on top.

### Calibration rounds (each measured with `fight4m_sim.mjs` before locking R9 defaults)

| round | what changed | L1 styles `hands / blade / anvil / vine` | worst pair | early % | KO share | cards `<3%` |
|---|---|---|---|---|---|---|
| S591 `finalC` | baseline before critics | 56.8 / 42.0 / 57.0 / 44.3 | 62.5% | 19.0% | 48.9% | **4 dead** (+`shoot` habit 80%) |
| R2-R5 | all Revision 1 rules ON, `edgeCache`, context-gated answers, novice sub guard, `outGrdPen`/`frameStop` | 53.9 / 50.6 / 52.8 / 42.8 | 58.3% | 23.9% | 49.0% | `out 2.1%`, `roll 2.4%` |
| R6 | `roll` ducks `headk` (`rollBonus: 10`), `BOT.tieW` + `out` valuation, `hp: 76` | 51.9 / 49.4 / 53.9 / 44.7 | 57.5% | 21.7% | 46.8% | **NONE** (early `<25%`) |
| R7 | `hp: 64, bp: 14, lp: 4` to raise finishes | 54.4 / 51.9 / 53.3 / **40.3** | 60.8% | 36.1% | **59.7%** | **NONE** (KOs starved Vine) |
| R8 | `hp: 70, bp: 18, lp: 6, guilt: 42, vine.chin: 7`, `pull 88, tsub 48, sweep 44, gsub 46` | 53.6 / 49.0 / 54.2 / 43.2 | 60.2% | 31.3% | 51.8% | **NONE** (`blade v vine 60.2%`) |
| **R9 (final)** | **`gpunch.dmg: 4, holdGrd0: 28`** (committed defaults) | **52.9 / 49.2 / 53.2 / 44.7** *(L2: **49.2 / 49.7 / 53.6 / 47.5**)* | **57.5%** *(L2: **56.7%**)* | **30.7%** *(L2: **30.7%**)* | **52.0%** *(L2: **54.8%**)* | **NONE** (L1, L2 & Step A) |

---

## 6. Checks & owned files

- `node proto/twohands/core/fight4_check.mjs` -> `FIGHT4_CHECK ok=113 bad=0` (untouched).
- `node proto/twohands/core/fight4m_check.mjs` -> `FIGHT4M_CHECK ok=121 bad=0`.
- Owned paths modified/added:
  - `proto/twohands/core/fight4m_rules.mjs`
  - `proto/twohands/core/fight4m_bots.mjs`
  - `proto/twohands/core/fight4m_sim.mjs`
  - `proto/twohands/core/fight4m_check.mjs`
  - `ops/research/FIGHT4MMA_MAP_S591.md`
  - `docs/FIGHT4MMA1_RESULT.md`
  - `ops/research/s594_fight4m/` (`trial1_blade_anvil.txt`, `trial2_anvil_vine.txt`, `l1_seed41..44.txt`, `l2_seed41..44.txt`,
    `habits_lines_hn30_l1.txt`, `stepA_4seeds.txt`, `summary_4seeds.txt`)

FIGHT4MMA1 DONE
