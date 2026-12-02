# FIGHT4MMA - the open exchange with kicks, wrestling and submissions: the map (S591, rev. S594)

Owner, 2 Dec 2026: "fight is not that bad , but i want to see it with kicks and wrestle and submisions". This page says HOW,
in plain words; the greybox that proves it is `proto/twohands/core/fight4m_*.mjs`, the baseline numbers are in
`docs/FIGHT4MMA0_RESULT.md`, and the Revision 1 numbers are in `docs/FIGHT4MMA1_RESULT.md`. Nothing here is on a page yet.

**The one idea.** A coach explains a mixed fight as three places - on the feet, in the clinch, on the floor - and the doors
between them. We keep fight4's ONE way of playing in all three places (one man leads and shows his first card, how many
follow, and his Guard or Hips back; the other answers what he sees; every option shows hit %, crit % and damage) and change
only which cards the place allows. The player learns the game once. That is the pattern every card fight we read uses when
it works: the position gates the cards (CARDREF2 section 1, the tabletop MMA game, MMA Arena, Mixed Martial Cards), and the
position is ONE marker on one strip (CARDREF2 section 2).

**What stays from fight4, unchanged:** the lead / answer / reaction windows, the numbers on every card, movement as a card
(standing), the leader's Guard, a Slip that works ends the combination, the corner, judges by weight, three rounds of ten
exchanges, knockdowns. **What is new (after Revision 1, S594):** a LEGS bar, standing kicks + Takedown, **Hips back** beside
the leader's Guard, the clinch as a place with **inside ties (`0..2`)** and **Pummel**, the ground with three rungs (`0 / 1 / 2`
control points) and **Frame**, a **3-squeeze hold race** with **Hold and Hit** and **Stack**, and context-gated answers
(Block low checks kicks, Step in jams kicks, Sprawl and Shoot under it). Every rule is a `TUNE` switch (`kicks`, `grapple`
and one number per rule).

---

## 1. Kicks (step A)

| card | where | reach | cost | weight | hit | crit | damage | goes to | why it is in |
|---|---|---|---|---|---|---|---|---|---|
| Low Kick | standing | Mid only (`lowMid`) | 2 | medium | 78 | 10 | 5 | LEGS | the kick a real fight throws most to the legs (kicks_legs.md: low kick about a quarter of all kicks; 14-18% of landed MMA strikes go to the legs) |
| Body Kick | standing | Mid, Long | 2 | medium | 70 | 12 | 6 | body | long body attrition that outreaches punches and invites Step in or Shoot under it |
| Head Kick | standing (the kicker's) | Mid, Long | 3 | heavy | 56 | 22 | 10 | head | the big finisher; high line so Roll ducks under it and Shoot under goes first |
| Teep | standing | Mid, Long | 1 | light | 86 | 14 | 4 | body | the kicker's jab: cheap, pushes him back one range |
| Knee | standing at Close, clinch | Close | 2 | medium | 74 | 12 | 6 | body | the clinch weapon; at Close a kick does not fit, a knee does |
| Knee to the Head | clinch (kicker, submission man) | - | 3 | heavy | 58 | 20 | 9 | head | the clinch finisher, sharpened by inside ties |
| Elbow | clinch; top man from Side or Mount | - | 2 | medium | 72 | 20 | 6 | head | elbows earn a place only where a punch has no room (clinch, past the guard on top); cut standing at Close |

- **A kick outreaches a punch.** Body kick, head kick and teep reach Mid and Long; the LOW kick reaches Mid only (`lowMid: 1`:
  from Long no punch could answer it; real kickboxing throws it at the end of the punches, from punching range). At Close a
  kick is jammed (he stepped in): **0 damage** (`jamDmg: 0`), no crit, no point, and it counts as stopped.
- **A kick ends the combination, and no second kick follows in a press** (`kickLast: 1`, `noKickAfterKick: 1`). Punches may
  come before a kick, nothing after it, and a Head Kick crit cannot chain into a second kick in the press window: the kicking
  leg must come down first. Slipping a punch also counters with hands, not kicks (`noKickSlipCounter: 1`).
- **Kick skill** is a fighter number (1-9): every kick gets `+4` hit (`kickSk: 4`) for each point over 5, `-4` under, plus
  `3 x` the speed gap (`spdHit: 3`). At equal speed, a boxer (`kick 2`) throws a Low Kick at `66%` (`78 - 12`) against a
  kicker (`kick 8`) at `90%` (`78 + 12`).
- **The LEGS bar** = `20 + 2 x legs + 6` (`lp: 6`, `34` for the boxer, `40` for the kicker). When it is HALF gone his legs
  are hurt: his own kicks hit `10` worse (`legHit`), his answering steps (Step back, Step in) are `15` worse (`legStep`) -
  never under `30%` (`stepFloor`) - **the leader is capped to at most 1 movement card per exchange** (`legSlowLead: 1`),
  opponent leg crits get `+10`, and **Takedown gets `+10`** against hurt legs. At `0` he cannot stand: the bout is stopped
  (`legs`).
- **How kicks are answered:**
  - **Block low checks low kicks** (`mergeCheck: 1`, 1 stamina): one low-block button blocks body shots (`blockP`) AND
    checks low kicks at `48 + 5 x kick` (`check0: 48, checkD: 5`); a checked low kick costs the KICKER `3` of his own legs
    (`checkBack: 3`, shin on shin). Separate standing `Check` and `Catch` buttons are off by default (`mergeCheck: 1`,
    `catchAns: 0`; when `catchAns: 1` is toggled on for experiments, `Push` shoves the kicker to Long, drains `1` stamina
    and takes the lead).
  - **Step in** (1 stamina, gated by `gateAns: 1` to shown kicks, Long range, or hidden follow-ups): moves one range closer;
    kicks then thrown at Close are jammed (`0` damage) and open the defender's counter window (`jamCounter: 1`).
  - **Step back** (1 stamina): moves one range further; stepping back from Mid to Long makes a Mid-only Low Kick fall short,
    and stepping back from Long to Out of reach makes Mid/Long kicks fall short.
  - **Roll** (1 stamina): ducks hooks AND high `Head Kick` at `slipP + 10` (`rollBonus: 10`), opening a hand counter;
    rolling into a straight punch is the wrong read.
- Studies followed: `topics/kicks_legs.md`, `G134_KICKBOXING_LEG_KICK_SHARE.md`, `KICKFIX5_RESULT.md`.

## 2. Wrestling & Clinch Ties (step B)

- **Takedown** (a lead card, 3 stamina, Close or Mid): `50 + 5 x` the wrestling gap (`+10` vs hurt legs, `+10` vs Block high).
  A crit lands PAST the guard (`Side`). It ends the combination so it can hide behind strikes.
- **Hips back** (`hipsBack: 1`, 1 stamina, standing leader option beside Guard, shown to the answering man): the leader
  keeps his hips light behind a 1- or 2-strike lead (`guardP: 2`). **Shoot under it gets `-30` (`hipsPen: 30`)**, and if the
  shot misses under Hips back, it triggers the **stuffed-shot window** just like a sprawl.
- **Defend** - the one grappling answer (Sprawl standing, Hold on / Underhook in the clinch, Base / Posture on the ground,
  Fight the hands in a hold). Standing it costs `2` (`sprawlCost`, gated by `gateAns: 1` to shown grapple or hidden cards);
  elsewhere `1`. It stops grapple cards at `30 + 5 x his skill - 3 x (attacker's skill over 5)` (`grd0: 30`, `holdGrd0: 28`
  against Squeeze). Sprawling into a punch is the wrong read (`+10` crit, `+2` damage).
- **Shoot under it** (`shootAns: 1`, 3 stamina, standing at Close or Mid against a shown strike): base `45 + 5 x` the
  wrestling gap (`shootAnsBase: 45`), **`+15` under a kick (`shootKick`), `+5` under a heavy punch (`shootHeavy`), `-20`
  against an uncommitted light/medium punch at Mid (`shootUncommit: 20`), `-30` against Hips back (`hipsPen: 30`)**.
  - **Under a kick (`shootKickFirst: 1`), the shot resolves FIRST:** if it lands, the kick never comes out (`2` pts, top in
    Guard or Side on crit); if it misses, he eats the kick on the way in with the wrong-read crit and damage (and if the
    leader had Hips back, the stuffed-shot window opens).
  - **Under a punch**, the first punch resolves first, then the shot goes underneath any follow-ups.
- **A stuffed shot** (by Sprawl or by missing into Hips back) costs the shooter `2` extra stamina (`stuffCost`) and opens the
  sprawler's window (`G141`): **KNEE** (a **free** knee at `0` stamina, `freeStuffKnee: 1`, `+15` counter crit), **GUILLOTINE**
  (`2` stamina, a hold from underneath at `42 + 6 x` the jiu-jitsu gap, `guilt: 42`; lose it and the shooter lands on top),
  **SPIN BEHIND** (`2` stamina, takedown to Side at `35 + 5 x` the wrestling gap) or **LET HIM UP**.
- **The clinch and inside ties (`clinchTies: 1`):** entered via the standing **Clinch** answer (`2` stamina, `80%`; standing
  `Tie Up` lead is off by default, `tieLead: 0`). **The man who ties him up leads first** (`clinchWinnerLeads: 1`) and starts
  with `+1` tie.
  - **Ties meter (`-2..+2`, `0..2` per fighter):** **Pummel** (`1` stamina) is both a clinch lead (`70 + 5 x` wrestling gap)
    and a clinch answer (`pummelAns: 1`, `45 + 5 x` wrestling gap before the leader's clinch card; wins `+1` tie and shifts
    the clinch). Holding ties costs `1` stamina per clinch exchange (`tieHoldCost: 1`; gassing at `0` drops `1` tie).
  - Each tie gives **`+10` hit to clinch knees** (`tieKnee: 10`) and **`+14` to Trip** (`tieTrip: 14`, base `55`).
  - **Step Out** (`out`, base `85`): with inside ties (`tiesFor > 0`) it costs **`0` stamina**, gets **`+15`**, and **cannot
    be stopped by Defend**; at neutral ties, Defend against Step Out is `-25` weaker (`outGrdPen: 25`).
  - Clinch strikes are clean (`clinchClean: 1`): **Knee**, **Knee to the Head**, **Elbow**, and **Left Hook** (`-8` dirty
    boxing hit, `dirty: 8`); Body Hook and Uppercut are cut in the clinch. **Trade in the clinch costs `+1` stamina**
    (`tradeTax: 1`). The referee breaks the clinch after `4` exchanges (`clinchMax: 4`).
- **Pull Guard (`pullClinch: 1`, `pullLead: 0`):** clinch-only (`1` stamina, base `88 + 5 x` jiu-jitsu gap), and **the puller
  leads once in Guard** so he gets one immediate look at Triangle, Sweep or Frame before top control takes over.

## 3. The ground (step B)

Three rungs, seen from the top man, with **control points by rung (`ctrlByRung: 1`)** so passing Guard is required to score
control on the judges' cards:

| rung | control pts / exch | top man's cards | bottom man's cards |
|---|---|---|---|
| **Guard** (`0`) | **0 pts** | Ground Punch (`dmg 4`, `-8` hit, `70%` dmg), Pass (`48`), Stand Up (`95`) | **Frame** (`72`), **Sweep** (`44`), **Triangle** (`46`), Get Up (`45 + 8`, stands up); *Punch from Below as Trade answer only* |
| **Side** (`1`) | **1 pt** | Ground Punch, **Elbow** (`dmg 6, crit 20`), Pass (to Mount), **Arm Lock** (`48`), Stand Up | **Frame**, Get Up (`45 - 12`, recovers Guard, `max(wrestle, bjj)`); *Punch from Below as Trade answer* |
| **Mount** (`2`) | **2 pts** (never quiet) | Ground Punch (`+8` hit, `130%` dmg), **Elbow**, **Arm Lock**, Stand Up | **Frame**, Get Up (`45 - 20`, recovers Guard, `max(wrestle, bjj)`); *Punch from Below as Trade answer* |

- **Frame (`botFrame: 1`, `bpunchAnsOnly: 1`):** `1` stamina, base `72 + 5 x` wrestling gap (Defend against Frame gets `-25`,
  `frameGrdPen: 25`), usable once when unframed. While framed (`1` full turn of both men): bottom's next **Get Up gets
  `+25`** (`frameEsc: 25`), **Sweep and Triangle get `+19`**, top's **Defend against bottom escapes/sweeps/subs gets `-25`**
  (`frameStop: 25`), top's **Pass gets `-15`** (`framePass: 15`), and top's **strikes get `-15` hit** (`frameHit: 15`).
  *Punch from Below* is answer-only (`Trade`, paying `+1` `tradeTax`).
- **Pass** (`2` stamina): `48 + 5 x` jiu-jitsu gap, one rung (crit: two). `1` point (`passPt`).
- **Sweep** (Guard only, `2` stamina): `44 + 5 x` jiu-jitsu gap; reversals put him on top in Guard and score `2` points.
- **Get Up** (`2` stamina): from Guard `45 + 8 + 5 x` wrestling gap -> stands up at Mid (`gotUp`); from Side (`-12`) or
  Mount (`-20`) uses the better of wrestling or jiu-jitsu (shrimping) -> recovers Guard (`reguard`).
- **Stand Up** (top man, `1` stamina, `95%`): stands up to Mid and writes `topStood`.
- **Referee stand-up (`standQ: 3`, `guardQuiet: 1`):** after `3` quiet ground exchanges in a row, the referee stands them up.
  **Pitter-patter Ground Punches in Guard do NOT reset the quiet count** (`guardQuiet: 1`), and **Mount is never quiet**;
  passing, landing medium/heavy from Side/Mount, framing into an escape, or putting on a hold keeps the fight on the mat.
  Holding top costs `1` stamina per exchange (`topCost: 1`), and leading nothing on the ground gives `0` breath (`gBreath: 0`)
  and `1` stall point (`stallPt: 1`) to the other man.

## 4. Submissions (step B) - a 3-squeeze hold race

- **Arm Lock** (top, Side or Mount, base `48`) and **Triangle** (bottom, Guard, base `46`), `2` stamina each, `+5 x` jiu-jitsu
  gap (novices under `bjj 5` take `6 x (bjj - 5)`). When it lands, the hold starts at **lock `1` of `3`** (`lock0: 1`, `1` pt).
- **Three squeezes to tap (`squeezeOne: 1`):** while the hold is on, the holder leads with either:
  - **Squeeze** (`2` stamina, base `75 + 5 x` jiu-jitsu gap): **always adds `+1` lock** (lock `1 -> 2 -> 3 = tap`) and drains
    `1` stamina (`squeezeDrain: 1`); **a CRIT Squeeze drains `+2` extra stamina (`squeezeCritDrain: 2`) instead of skipping a
    lock**, so every tap is a visible race.
  - **Hold and Hit** (`hhit`, `holdHit: 1`, `1` stamina, `hit 68, dmg 3`): strikes the caught man while keeping the lock and
    the lead (punishes a failed Stack with wrong-read crit and damage).
  - Or leads nothing to let the hold go (`holdLet`).
- **Three caught-man answers (plus nothing):**
  - **Defend** (fight the hands, `1` stamina): stops Squeeze at `28 + 5 x his jiu-jitsu - 3 x (holder's over 5)` (`holdGrd0: 28`).
    **Any stopped or missed Squeeze loosens `1` lock (`failLoosen: 1`)**; loosening lock `1` frees the hold and drops rung.
  - **Escape** (`2` stamina, jiu-jitsu): resolves before the holder's card at `35 + 5 x jiu-jitsu gap - 5 x lock` (`escHold0: 35,
    escHoldL: 5`), `+10` with more stamina, `-15` when tired. Frees the hold and reverses/drops position (top holder drops to
    Guard; bottom holder gets passed to Side).
  - **Stack** (`stackAns: 1`, `2` stamina, **wrestling v jiu-jitsu**): resolves before the holder's card at
    `38 + 5 x (his wrestling - holder's jiu-jitsu) - 5 x lock` (`stack0: 38`), `+10` with more stamina, `-15` when tired.
    Against a bottom hold, stacking smashes (`3` head dmg), clears the hold, and lands on top in **Side** with the lead;
    against a top hold, rolling clears the hold to Guard. **A failed Stack leaves him stacked in:** Squeeze gets `+10`
    (`stackFailPen: 10`) and Hold and Hit gets wrong-read crit and damage.

## 5. The exchange in each place - what the answering man SEES (`gateAns: 1`)

| place | the leader shows | the answering man sees | his live answers (`5-9` buttons) |
|---|---|---|---|
| Standing | his steps, the FIRST card, how many follow, **Guard** OR **Hips back** | target (head / body / legs), line (straight, hook, up, kick, knee) or GRAPPLE, range | none, Block high, **Block low (also Checks)**, Slip, Roll (also ducks Head Kick), Step back, **Step in** *(kick / Long / hidden)*, **Sprawl** *(grapple / hidden)*, Trade, Clinch, **Shoot under it** *(Close/Mid vs strike)* |
| Clinch | the first card, how many follow; current **ties (`0..2`)** | target & line or GRAPPLE (Pummel / Trip / Step Out / Pull Guard) | none, Block high / low, **Pummel** *(below 2 ties)*, Defend (Hold on), Trade (`+1` st) |
| Ground | the first card, how many follow (2 at most); **Frame** tag & **rung (`0/1/2`)** | target & line or GRAPPLE (Pass / Sweep / Frame / Arm Lock / Triangle / Get Up / Stand Up) | none, Block high / low, Defend, Trade (`+1` st; bottom uses Punch from Below) |
| Hold | Squeeze or Hold and Hit | **lock (`1` or `2` of `3`)**, squeeze %, escape %, stack %, both staminas | none, Defend (`-1` lock if stopped), **Escape** (jiu-jitsu), **Stack** (wrestling) |

## 6. Styles - what each is good at, and what it costs

| style (greybox name) | good at | style cards | the cost | can do badly but still do |
|---|---|---|---|---|
| **Boxer** (`Hands`) | punching: power 7, timing 7, defence 7, speed 6, Overhand / Uppercut / Body Hook | `over`, `upper`, `bhook` | kick 2, wrestling 4, jiu-jitsu 3, legs 4 (`34` legs bar) | kick (low kick `66%`), sprawl, frame + get up |
| **Kicker** (`Blade`) | kicks 8 (`+12` hit on kicks), legs 7 (`40` legs bar), Head Kick, Knee to the Head, Elbow | `headk`, `hknee`, `elbow` | wrestling 4 (kicks can be shot under before impact), jiu-jitsu 4 | punch (6s), sprawl, pummel out |
| **Wrestler** (`Anvil`) | wrestling 8 (shots, sprawls, clinch ties, Stack), chin 7, body 7, cardio 7, jiu-jitsu 5 | `elbow`, `upper` | speed 5, timing 5, defence 5, kick 3 | kick, punch, pass to Side/Mount |
| **Submission man** (`Vine`) | jiu-jitsu 8 (locks, sweeps, escapes, guillotine), chin 7, cardio 7, defence 6, wrestling 5 | `hknee` | power 4 (light hands), kick 3 | clinch pummel -> Pull Guard -> Triangle / Sweep |

## 7. Feedback loops and their caps (S594)

| loop | what feeds what | the cap (each a `TUNE` switch) | measured in S594 (4 seeds, L1 / L2) |
|---|---|---|---|
| **CLINCH TIES** | winning Pummel -> `+10` knee & `+14` trip per tie -> wins exchange & keeps lead | `1` stamina/exch tie-hold tax (`tieHoldCost`); gassing drops a tie; referee break at `4` exch (`clinchMax`); `Step Out` costs `0` and ignores Defend when holding ties | mean run `3.14 / 3.21` exch, **longest `4`**; clinches `1.60 / 1.71`, pummels won `0.15 / 0.20`, pulls `0.46 / 0.45`, ref breaks `0.56 / 0.64` |
| **HOLD RACE** | tightening hold -> drains stamina -> harder Escape/Stack -> tap | **3 squeezes to tap** (`squeezeOne`, crit drains `+2` st); holder pays `2` st/squeeze; **stopped/missed squeeze loosens `1` lock** (`failLoosen`); `Escape` (`35 - 5L`) & wrestler `Stack` (`38 - 5L`) | holds `0.35 / 0.32` a bout, taps `0.07 / 0.07`, escapes `0.16/0.30` & `0.14/0.28` (`stacks 0.07/0.19` & `0.06/0.17`), loosened `0.09 / 0.08` |
| **SHOT FIRST UNDER A KICK** | kick outreach -> wrestler shoots under before impact -> top control | leader **Hips back** (`-30` shot, miss = stuffed window); uncommitted Mid punch `-20` (`shootUncommit`); missed shot under kick eats wrong-read crit | all shots `1.78 / 1.70` a bout (lead `0.86 / 0.92`, answer `0.92 / 0.78`), stuffed `5.8% / 5.9%`, Hips back `0.92 / 1.37`; `shoot` habit `25.8% / 29.1%` (max pair `51.7% / 50.0%`) |
| **CONTROL BY RUNG** | takedown -> top strikes + control pts -> decision snowball | **Guard scores `0` pts** (`ctrlRung [0,1,2]`), Guard punches don't reset `standQ: 3` (`guardQuiet`), top pays `1` st/exch (`topCost`), bottom **Frame** (`+25` Get Up, `-25` top Defend) | Guard `1.92 / 1.81` exch (`0` pts), Side `2.24 / 2.09` (`2.24 / 2.09` pts), Mount `0.99 / 0.92` (`1.98 / 1.83` pts); frames `0.58 / 0.57`, regd `0.13 / 0.11`, rev `0.13 / 0.14`, got up `0.02 / 0.03`; `grind` habit `43.0% / 41.9%` (max pair `55.0% / 60.0%`) |

## 8. Every screen it appears on, and what each is wired to

| screen | what it shows | wired to (greybox) |
|---|---|---|
| The fight (fight4.html, one page) | the PLACE strip (Standing - Clinch + Ties `0..2` - Ground) with the ground ladder (Guard `0` / Side `+1` / Mount `+2`), Frame badge, and who is on top | `G.pos`, `G.ties`, `G.top`, `G.rung`, `G.framed` |
| The fight: bars | head, body, LEGS, stamina, guard; legs drawn on the body view | `f.legs`, `f.legsMax`, `hurtLegs` |
| The fight: hand | the cards the place allows + **Guard / Hips back** toggles standing; grey with reason when gated | `canPlay`, `odds`, `godds`, `planLegal` |
| The fight: answer row | the `5-9` context-gated answers that can matter against the shown card | `answers`, `odds(...).stop`, `godds(...).stop` |
| The fight: windows | Stuffed shot (Free Knee / Guillotine / Spin / Let up), Knockdown (Follow / Let up) *(plus Caught kick when `catchAns: 1`)* | `G.win.kind` `'stuffed'` / `'follow'` / `'caught'` |
| The fight: the hold | lock track `1 - 2 - TAP`, Squeeze / Hold and Hit, and Defend / Escape / Stack chances | `G.hold`, `escP`, `stackP`, `godds(squeeze)`, `odds(hhit)` |
| Round card & Result | landed strikes, takedowns, passes, holds, rung control points; ending: KO, body, LEGS, SUBMISSION, 3KD, judges | `G.roundDealt`, `G.stats`, `G.how` |

## 9. Cut on purpose

- Half guard, back control, the turtle, leg locks, spinning kicks, standing elbows, cage / rope wrestling: each a rung or
  a card with no decision the kept ones do not already give.
- Separate standing **Catch** (`catchAns: 0`), separate **Check** (`mergeCheck: 1` folds it into Block low), standing
  **Tie Up** (`tieLead: 0`), standing **Pull Guard** (`pullClinch: 1`), and clinch **Body Hook / Uppercut** (`clinchClean: 1`):
  cut in S594 after both critics showed they were either dominated or cluttered the first five minutes.
- Head and body bars calibrated to `hp: 70, bp: 18, lp: 6` (S594 R9) so early endings sit inside `25-40%` (`30.7%` in both
  L1 and L2) while knockouts stay near half of stoppages (`52-55%`) beside submissions (`21-22%`), body (`20-21%`), and legs (`3-5%`).

## Prior research named in the brief, and what each gave

`topics/kicks_legs.md`, `G134`, `J57` - leg bar size and low-kick check backlash. `topics/takedowns_throws.md` (`J20 / J33 / G139`) -
shot, sprawl and Hips back numbers. `topics/ground.md` (`G138 / Q75 / G141 / G143`) - ground share (`22-23%`), stuffed-shot
front headlock window, and three rungs. `CARDREF2_MARTIAL_ARTS.md` - position gates cards, one marker on one strip, hold as
a visible race. `DESIGN_CARDGAME_SCOPE.md`, `Q58_THE_GRAPPLE_BEAT.md`, `GRAPPLEFLOWS_MOVES_S379.md`, `KICKFIX5_RESULT.md`,
and `clips_sources.md` (`Q157_DIGEST.md`, `ANIMO_PACK_S570.md` - single-actor poses per rung and hold).

---

## 10. Revision 1 (S594) - Critic A (`MMACRIT1_A`) and Critic B (`MMACRIT1_B`), item by item

### Critic A §3 - Map v code gaps (all 11 fixed and unit-tested)
1. **A3.1 (`Defend` vs `Squeeze` 30 vs 40):** **Taken (calibrated)** - split `TUNE.holdGrd0` (`28`) from `TUNE.grd0` (`30`) so Squeeze defence has its own switch and matches this map.
2. **A3.2 (Caught-kick `PUSH` did nothing):** **Taken** - `Push` shoves the kicker to Long (`3`), drains `1` stamina, and gives the catcher the lead (`caughtPush`).
3. **A3.3 (Hurt legs did not slow leader's steps):** **Taken** - `legSlowLead: 1` caps a leader with hurt legs to at most `1` movement card per exchange.
4. **A3.4 (Stand-up `3` vs `2`, and Guard punch resetting quiet):** **Taken** - unified map on `standQ: 3`, and `guardQuiet: 1` stops Guard punches from resetting the quiet count (Mount never counts quiet).
5. **A3.5 (Stuffed-shot "free knee" cost `2` stamina):** **Taken** - `freeStuffKnee: 1` makes the sprawler's knee off a stuffed shot cost `0` stamina.
6. **A3.6 (Jammed kick `0` vs `1` damage):** **Taken** - `jamDmg: 0` aligned in map, `odds()`, and strike resolution (`0` damage + counter window).
7. **A3.7 (Who leads after tying up):** **Taken** - `clinchWinnerLeads: 1` gives the lead to the fighter who initiates the clinch, matching code and map.
8. **A3.8 (Undocumented `+10` shot into hurt legs & `Step back` from Mid vs low kick):** **Taken** - both rules documented in Sections 1 and 2 above.
9. **A3.9 (Low-kick `69 / 87` example omitted speed):** **Taken** - Section 1 now states `kickSk: 4` (`66%` vs `90%` at equal speed) plus `3 x` speed gap.
10. **A3.10 (Refusing `Pull Guard` rolled twice):** **Taken** - standing `Step back` refuses in a single roll when `pullClinch: 0`; with `pullClinch: 1`, `Pull Guard` is clinch-only.
11. **A3.11 (`topStood` stat always `0`):** **Taken** - `Stand Up` (`rise`) increments `G.stats.topStood` (`0.29-0.32` per bout).

### Critic A §5 - Ten changes
1. **A5.1 (Leader's `Hips back` beside `Guard`):** **Taken** - `hipsBack: 1` (`1` st, `-30` `hipsPen` to `Shoot under it`, missed shot triggers `stuffed` window); cut `shoot` habit from `80%` v Hands down to `39-42%`.
2. **A5.2 (`Shoot under` only committed strikes; `-20` at Mid vs jab/cross):** **Taken** - `shootUncommit: 20` penalizes shooting under light/medium punches at Mid while keeping `+15` vs kicks and `+5` vs heavy punches.
3. **A5.3 (Cut `Catch`; merge `Check` into `Block low`):** **Taken** - `catchAns: 0` (and `tieLead: 0`) cuts dead buttons; `mergeCheck: 1` folds `Check` into `Block low` (`6.8-7.2%` of offered, `0` dead options).
4. **A5.4 (Control points by rung `0 / 1 / 2`, no quiet in Mount):** **Taken** - `ctrlByRung: 1` (`[0, 1, 2]`) and `guardQuiet: 1` force top fighters to pass Guard (`pass` picked `66.8-68.6%` of offered) instead of stalling in Guard.
5. **A5.5 (`Frame` replaces `Punch from Below` as bottom lead):** **Taken** - `botFrame: 1, bpunchAnsOnly: 1` makes `Punch from Below` Trade-only and adds `Frame` (`+25` Get Up, `-25` top Defend, `-15` Pass & hit).
6. **A5.6 (Hold as a three-way read: `Stack`, `Escape 35 - 5L`, `Hold and Hit`):** **Taken** - added `hhit`, `escHold0: 35 / escHoldL: 5`, and wrestler `stackAns: 1` (`32%` of hold answers).
7. **A5.7 (Underhook / ties in clinch; cut `Body Hook` there):** **Taken** - `clinchTies: 1` (`Pummel` lead & answer, `+10` knee / `+14` trip per tie) and `clinchClean: 1` cuts clinch Body Hook and Uppercut.
8. **A5.8 (`Pull Guard` in clinch only; puller leads once):** **Taken** - `pullClinch: 1, pullLead: 0` lifts `Pull Guard` from `0.1%` (dead) to `17.0-18.2%` of clinch offers while keeping `LINE pull` at `1.5%`.
9. **A5.9 (Fix all 11 gaps in §3):** **Taken** - all 11 fixed and covered by forced-dice checks in `fight4m_check.mjs`.
10. **A5.10 (Measure both bots + both habits by pairing, none `>60%`):** **Taken** - measured on 4 seeds (`41..44`, `60` bouts/pairing) for L1 & L2; every habit and fixed line sits `<=60%` in every pairing.

### Critic B §4 - Eight changes
1. **B4.1 (`Shoot under` goes FIRST under a kick; miss eats wrong-read crit):** **Taken** - `shootKickFirst: 1` resolves the shot before a kick (stopping Head Kick spam cold; `LINE headkick` wins `6.6-10.6%`), while punches keep after-first-strike order; `Roll` also ducks `Head Kick` (`rollBonus: 10`).
2. **B4.2 (`Squeeze` adds `+1` lock always; `CRIT` drains `+2` stamina):** **Taken** - `squeezeOne: 1, squeezeCritDrain: 2` guarantees a 3-squeeze race, paired with `failLoosen: 1` (`-1` lock when a squeeze fails/is defended).
3. **B4.3 (Show answers only where they can matter):** **Taken** - `gateAns: 1` hides standing `Sprawl` unless grapple/hidden, `Step in` unless kick/Long/hidden, and `Pummel` outside clinch or at max ties (`5-9` answers a beat).
4. **B4.4 (Clinch ties `0..2`, `Pummel` lead & answer, free `Step Out` with ties):** **Taken** - `clinchTies: 1, pummelAns: 1` implements the `0..2` ties race and makes `Step Out` free (`0` st, `+15`, unstoppable by Defend) when holding ties.
5. **B4.5 (`Punch from Below` answer-only + bottom "Close the guard"):** **Simpler version** - combined with Critic A's `Frame` (`botFrame: 1, bpunchAnsOnly: 1`) so one `1`-stamina bottom card both blunts top offence (`-15` hit/pass) and sets up escapes/sweeps (`+25` / `+19`) without adding a stalling card.
6. **B4.6 (Wrestler's hold answer `Stack`, `2` st, `wrestling v jiu-jitsu`):** **Taken** - `stackAns: 1, stackCost: 2, stack0: 38` reverses bottom holds to Side on top (`+3` smash dmg) and clears top holds to Guard, risking `stackFailPen: 10` on failure.
7. **B4.7 (`Trade` costs `+1` st in clinch & ground; merge `Elbow` and `Ground Punch` on ground):** **Taken (`tradeTax: 1`) / Left (`Elbow` merge)** - took `+1` stamina `tradeTax` in clinch & ground (cutting blind Trades and lifting Pummel/Defend above `3%`); kept `Elbow` separate from `Ground Punch` because `Ground Punch` works in all 3 rungs (`dmg 4`) while `Elbow` is the reward for passing Guard (`Side/Mount`, `dmg 6, crit 20`, style card for Kicker & Wrestler, picked `50-52%` of offered).
8. **B4.8 (Trace why a 3-card combination threw two `Head Kicks`):** **Taken (traced & fixed)** - in `Blade v Anvil` seed `41` R1.3, `Blade` led legal 3-card combo `['bjab', 'cross', 'headk']` (`kickLast: 1` held on the lead), `Head Kick` rolled `CRIT`, and `openPress()` offered every affordable strike in range including a second `headk` as the press follow-up; fixed by `noKickAfterKick: 1` (blocking any kick in `openPress`/counters once a kick was thrown in the exchange).
