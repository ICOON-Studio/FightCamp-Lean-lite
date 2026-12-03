# FIGHT4MMA - the open exchange with kicks, wrestling and submissions: the map (S591; revisions S594, S596 x3; rewritten S596 rev. 4)

Owner, 2 Dec 2026: "fight is not that bad , but i want to see it with kicks and wrestle and submisions". This page says what
the code does NOW (`proto/twohands/core/fight4m_*.mjs`, revision 4, every rule a `TUNE` switch, defaults = this page).
Sections 1-9 are the current rules; section 10 is each critic item of the third round (MMACRIT3 A + B) and what was done;
sections 11-12 are the numbers; the history of revisions 1-3 is the appendix. Nothing here is on a page yet; the boxing fight
(fight4) is untouched.

**The one idea.** Three places - standing, the clinch, the ground (with a fourth state inside it: a hold) - and the doors
between them. ONE way of playing everywhere: one man leads and shows his first card, how many follow, and his Guard / Hips
back / a Fake Shot; the other answers what he sees; every option carries hit %, crit % and damage. The place decides which
cards exist.

**Fighters.** Head bar `30 + 2 x chin + 62`, body `20 + 2 x body + 18`, legs `20 + 2 x legs + 6`, stamina
`10 + 3 x cardio` (+1 back each exchange, -1 with a hurt body; `2 x cardio` back between rounds). Three rounds of ten
exchanges; judges score landed strikes by weight (+1 a crit), takedowns 2, passes 1, holds 1, control 1. Three knockdowns end it.

---

## 1. Standing - cards

| card | who | reach | cost | hit | crit | dmg | notes |
|---|---|---|---|---|---|---|---|
| Jab / Body Jab | all | Close, Mid | 1 | 84 | 5 | 3 / 2 | the Jab sets +10 crit on the next punch |
| Cross | all | Close, Mid | 2 | 74 | 10 | 5 | straights are -10 smothered at Close, +10 crit at full reach |
| Left Hook | all | Close | 2 | 70 | 15 | 7 | also in the clinch (-8) |
| Overhand / Uppercut / Left Body Hook | Boxer (Uppercut also Wrestler) | Mid / Close / Close | 3 / 3 / 2 | 62 / 66 / 76 | 20 / 20 / 16 | 9 / 9 / 6 | |
| Low Kick | all | Mid only | 1 | 78 | 10 | 5 legs | two landed (or one landed + one checked) = hurt legs |
| Body Kick | all | Mid, Long | 2 | 70 | 12 | 6 | **+10 to hit against Block high** (`bodyKickHigh`) |
| Head Kick / Teep | Kicker | Mid, Long | 3 / 1 | 56 / 86 | 22 / 14 | 10 / 4 | a landed Teep pushes him back from Mid, drains nothing, keeps no lead |
| Knee | all | Close (and clinch) | 2 | 74 | 12 | 6 | |
| Takedown | **wrestling 6+ as a lead** (`wrestGate`) | Close, Mid | 3 | 50 + 5 x wrestling gap | | | ends the combination; a crit lands in Side |
| Pull Guard | **jiu-jitsu 5+** (`skillGate`) | Close, Mid | 1 | sure for a guard player (jiu-jitsu over wrestling) | | | only a step back out of reach stops it - at Close too (`pullBackAny`) |

- **Kicks:** +4 to hit for each point of kicking over 5. A kick at Close is jammed (0 damage, opens the counter). A shown kick
  says only KICK (`kickHide`). **A kick ends the combination, except that a man with kicking 6+ may OPEN with Low Kick or Teep
  and punch after it** (`kickOpen: 6`); one kick a combination.
- **Leader's options beside the cards (1 stamina each, one of them):** Guard (a 1-2 card lead with his guard up),
  Hips back (Shoot under it -30, a miss is stuffed), **Fake Shot** (`fakeShot`, wrestling 6+: a one-card punch shown as
  GRAPPLE - a Sprawl or Knee the Shot against it is the wrong read, +10 crit and +2 damage on the punch).
- **Movement is a card** (Step in / Step back / Circle, 1 stamina, at most 2 a lead, 1 with hurt legs).

## 2. Standing - the answers

| answer | cost | when it is offered | what it does |
|---|---|---|---|
| Block high / Block low | 1 | always | block `70 + 3 x defence`; Block low also checks low kicks at `48 + 5 x kicking` (a checked kick costs the kicker 3 legs) |
| Slip | 1 | always | slips straights at `26 + 4 x defence`, opens the counter, ends the combination |
| Step back / Step in | 1 | back: off the ropes; in: shown kick, Long or hidden cards | `46 + 3 x speed` (-15 hurt legs, never under 30); in jams kicks |
| Sprawl (Defend) | 2 | shown GRAPPLE or hidden cards | stops a grapple at `30 + 5 x his skill - 3 x (attacker's skill - 5)`; into a punch it is the wrong read |
| Trade | its cost | always | **ONE button** (`oneTrade`): the rules pick his best strike for it (expected damage at this range); the others on hover |
| Clinch | 2 | Close, Mid | 80%: the clinch, he leads first |
| Shoot under it | 3 | Close / Mid against a shown strike (anyone with the Takedown card) | `40 + 5 x wrestling gap`, +15 under a kick (resolves before it), +5 under a heavy punch, -20 under a light/medium punch at Mid, -30 against Hips back |
| Knee the Shot | 2 | the Kicker, Close / Mid, against a shown Takedown or Fake Shot (both show GRAPPLE) **or hidden cards** (`kneeHidden`) | `50 + 5 x (kicking - wrestling)`: 8 to the head, 3 for the judges, the lead; a miss = +15 to the shot; against punches the wrong read |
| Leg catch | 1 | a guard player against a shown KICK at Mid / Long | `60 + 5 x (jiu-jitsu - kicking)`: he sits to his back with the leg; a miss eats the kick |

Roll is cut (`rollAns: 0`). Windows after the answer: counter (after a slip or a jam), hurt (cover, clinch, fire back),
press (the leader adds a punch or banks a breath), stuffed shot (free knee, guillotine, spin behind, let up), knockdown
(follow him down or let up), Knee the Shot (when he Shoots under the kicker's kick).

## 3. The clinch

- In by the Clinch answer (80%, 2 stamina) or the hurt window. **The referee breaks it after 3 exchanges** (`clinchMax: 3`).
  Both start at 0 ties (`tieStart: 0`; see section 10, A4).
- **Ties** `-2..+2`: Pummel (lead `70 + 5 x wrestling gap`, or answer `45 + 5 x gap` before his card, 1 stamina) wins a tie.
  Each tie: +10 to knees, +14 to Trip, +10 to Body Lock. Holding ties costs 1 stamina an exchange (at 0 he loses a tie).
- Cards: Knee, Knee to the Head (Kicker, Sub man), Elbow (Kicker, Wrestler), Left Hook (-8), Trip (55, to Guard),
  **Body Lock** (Wrestler, 35 + 10 a tie, **needs 2 ties**, `lockNeed: 2`; to Side), Pull Guard (jiu-jitsu 5+),
  **Frame Off** (`out`, the exit, 1 stamina, 85; free and undefendable with ties; **-15 for each tie against him**,
  `outAgainst`). Trade costs +1 here.

## 4. The ground

| rung | control point an exchange | top man | bottom man |
|---|---|---|---|
| Guard (0) | 0 | Ground Punch (72, 4 x 0.7, 1 point), **Body Shot** (60, 3 to the body), Pass (48), **Stand Up** (95, gives the lead away) | Frame (72), Triangle (51, jiu-jitsu 5+), Reverse (44, after a won Frame, jiu-jitsu 5+), Get Up (55 + 8: stands) |
| Side (1) | 1 **for work only** | Ground Punch, Body Shot, Elbow (Kicker, Wrestler), Pass, Arm Lock (48) | Frame, Get Up (55 - 12: recovers Guard; framed: stands) |
| Mount (2) | 1 for work only; never quiet | Ground Punch (+8, x1.3), Body Shot, Elbow, Arm Lock | Frame, Get Up (55 - 20) |

- **Control points only for work** (`ctrlWork`): Side / Mount score the point in an exchange only if the top man landed or
  won a grapple, or the bottom man's move failed. A fully blocked exchange scores 0.
- **Two lines on top** (`gBody`): Block high no longer covers every top strike; the Body Shot goes to the body.
- **Stand Up** (`riseCard`, `riseGuard`, `riseLead`): the top man stands up from GUARD only, and the man underneath leads.
- Holding top costs 2 stamina an exchange; 5 quiet exchanges = the referee stands them up; a Triangle / Reverse try from the
  bottom is not quiet and scores 1 even when it fails; a missed Triangle keeps his Guard.
- Frame (once, 1 stamina, 72): for one turn Get Up +35, Triangle / Reverse +26, the top man's Defend -35 against them,
  Pass -15, top strikes -15.
- **Scramble**: a failed Pass / unframed Get Up opens ONE hold try for the other man if he has jiu-jitsu 5+ (`scrLet: 0`:
  no "Let it go"; Arm Lock / Triangle base + 30, starts at lock 0).

## 5. The hold - a race to lock 4

- Arm Lock (top) or Triangle (bottom), or the scramble / guillotine: the hold starts at lock 1 (scramble: 0). **Tap at lock 4**
  (`tapAt: 4`): three won Squeezes.
- The holder leads, one card: **Squeeze** (2 stamina, `60 + 5 x jiu-jitsu gap`, +1 lock, drains 1 stamina; a crit drains 2
  more), **Hold and Hit** (1 stamina, 3 damage), or nothing (lets go). **The hold slips one lock every exchange he does not
  Squeeze** (`holdSlip`); at 0 the caught man is free and leads. Hold and Hit cashes the lock in for damage.
- **The caught man sees only HOLD** (`holdHide`) and answers: **Defend** (1 stamina: stops the Squeeze at
  `50 + 5 x his jiu-jitsu - 3 x (holder's - 5)`; **never frees**, `defNoFree`), **Escape** (2 stamina, before the holder's
  card: `60 + 3 x jiu-jitsu gap - 5 x lock`, +10 with more stamina, -15 tired), **Stack** (2 stamina, wrestling v jiu-jitsu,
  `30 + 5 x gap - 5 x lock`; out of a bottom hold he lands on top in Side), or nothing. A failed Squeeze never takes the hold
  under lock 1.

## 6. What the answering man sees, and the answer row

| place | he sees | answers (the list the bot and the page use: `answers()`) | buttons a beat (mean / max, section 11) |
|---|---|---|---|
| Standing | steps, the first card (KICK / GRAPPLE / target + line), how many follow, Guard / Hips back | none, Block high, Block low, Slip, Step back, Step in, Sprawl, Trade (one), Clinch, Shoot under, Knee the Shot, Leg catch | see 11 |
| Clinch | first card, how many, ties | none, Block high, Block low, Pummel, Defend, Trade | |
| Ground (top / bottom) | first card, how many (2 at most), rung, Frame | none, Block high, Block low, Defend, Trade | |
| Hold | **HOLD** | none, Defend, Escape, Stack | |

## 7. Styles

| style | numbers | own cards | gated in | gated out |
|---|---|---|---|---|
| Boxer (Hands) | power 7, timing 7, defence 7, speed 6; kick 2, wrestling 4, jiu-jitsu 3 | Overhand, Uppercut, Body Hook | - | Takedown lead, Pull Guard, Triangle, Reverse, scramble hold, kick openers |
| Kicker (Blade) | kick 8, legs 7; wrestling 4, jiu-jitsu 4 | Head Kick, Teep, Knee to the Head, Elbow, Knee the Shot | Low Kick / Teep openers | Takedown lead, Pull Guard, Triangle, Reverse, scramble hold |
| Wrestler (Anvil) | wrestling 8, chin 7, body 7, cardio 7, jiu-jitsu 5 | Elbow, Uppercut, Body Lock | Takedown lead, Fake Shot, Body Lock, Triangle / Pull / Reverse (jiu-jitsu 5) | - |
| Sub man (Vine) | jiu-jitsu 8, chin 7, cardio 7, wrestling 5, power 4 | Knee to the Head | Pull Guard (sure), Triangle, Reverse, scramble hold, leg catch | Takedown lead (Shoot under stays) |

Own place (the bar: 40%+ of his exchanges against each other style): Boxer standing; Kicker standing at Mid / Long; Wrestler
in the clinch or on top; Sub man on the ground.

## 8. Every screen it appears on, and what each is wired to

| screen | what it shows | wired to |
|---|---|---|
| The fight: place strip | STANDING > CLINCH (ties as pips) > GUARD / SIDE / MOUNT ladder lit in the top man's colour; HE HOLDS | `G.pos`, `G.ties`, `G.top`, `G.rung`, `G.framed`, `G.hold` |
| The fight: bars | head, body, LEGS, stamina, guard | `f.head/body/legs/st/gm`, `hurtLegs` |
| The fight: hand | the cards the place and his skills allow; Guard / Hips back / Fake Shot toggles; a grey card says why | `canPlay`, `gated`, `planLegal`, `odds`, `godds` |
| The fight: answer row | **five buttons + "more"**: none and the four answers with the best odds shown first; ONE Trade button (the rules' pick, the others on hover) | `answers()` (the same list the bot uses) |
| The fight: the hold panel | the race: lock blocks 1-2-3-TAP, the next one pulsing, "slips if he does not squeeze"; both staminas with this answer's cost striped; HOLD as the only thing shown | `G.hold`, `escP`, `stackP`, `godds(squeeze)` |
| Windows | counter, hurt, press, stuffed shot, knockdown, Knee the Shot, scramble (one button: the hold try) | `G.win.kind` |
| Round card / result | strikes, takedowns, passes, holds, control points (work only); KO, body, legs, submission, 3 KD, judges | `G.roundDealt`, `G.stats`, `G.how` |

**Page requirements (not built here):** answer row five + more (A1, B10); a hold shows only HOLD (B1); first five minutes:
the first career bout standing only, the clinch from bout 2, the ground from bout 3, at most four answers + none on the
ground (B10); speed: the answer defaults to the last one used in that place (one click), target 6-8 s a beat. Nothing on or
beside the fighters.

## 9. Cut on purpose

Roll (rev. 4), the scramble's Let it go (rev. 4), Teep for non-kickers (rev. 2), standing Tie Up, separate Check and Catch,
Step Out as a free exit (now Frame Off with a price), clinch Body Hook / Uppercut, half guard, back control, the turtle, leg
locks, spinning kicks, cage wrestling. The holder's chain (B7 of round 2): not built.

## 10. Revision 4 (S596) - MMACRIT3 A and B, item by item

Where A and B agree (the hold a race, the clinch lasts, fewer answer buttons, the top / guard game moves) it is taken. Every
change is a `TUNE` switch; `fight4m_check.mjs` has a forced-dice line for each (190+ lines).

### Critic A section 5
1. **One Trade button + "five + more" - TAKEN.** `oneTrade`: `answers()` has one Trade, his best strike by expected damage;
   the page row is five + more (section 8). Standing buttons a beat 14.1 -> see section 11.
2. **The hold slips a lock each exchange it is not squeezed - TAKEN** (`holdSlip`). Hold and Hit now spends the lock.
3. **plan:0 as the control arm - TAKEN.** Every table runs plan on and off (section 11). The two levers named: a failed Pass
   ALREADY gives the man underneath the lead (`finish`: the grapple failed -> the other man), so it is not a new rule;
   Triangle +5 (46 -> 51) TAKEN; +10 (56) and a Triangle try worth 2 were probed and did not move his place (seed 41, plan
   off: v Wrestler 31.7 -> 33.8 / 31.5) - his place is decided by getting the fight down, not by what he does there.
4. **Clinch 3 exchanges, the entry's winner +1 tie, Body Lock needs 2 - TAKEN except the +1 tie.** `clinchMax: 3`,
   `lockNeed: 2`. The +1 tie (`tieStart: 1`) was probed again: Wrestler v Sub man 63-67% and the Boxer's place v the
   Wrestler 36%; at 0 (revision 3) the pairings sit 45-57 (`p_r4a` v `p_r4c`). Left at 0: the tie is earned by Pummel.
5. **Stand Up from Guard only, giving up the lead - TAKEN** (`riseCard`, `riseGuard`, `riseLead`).
6. **Body Kick +10 against Block high - TAKEN** (`bodyKickHigh: 10`).
7. **Knee the Shot also against hidden cards at Close / Mid - TAKEN** (`kneeHidden`); kept rather than cut.
8. **Sections 1-7 as one current page - DONE** (sections 1-9 above; history in the appendix).
9. **Re-measure 4 seeds, both bots, A's two lines, Boxer v Kicker per seed - DONE** (section 11).

### Critic B section 4
1. **The hold a race: Defend stops but never frees; only Escape / Stack free; the holder's card shows only HOLD - TAKEN**
   (`defNoFree`, `holdHide`). With Defend no longer freeing, the first build tapped in 51% of stoppages (the skill gap
   decided it: Squeeze 95% for the Sub man v the Boxer, Escape 20%). The race was rebuilt: tap at lock 4 (three won
   Squeezes), Squeeze 75 -> 60, Escape `60 + 3 x gap` (was `50 + 5 x gap`).
2. **Control points only for work - TAKEN** (`ctrlWork`).
3. **Two lines on the ground - SIMPLER:** one new top card, Body Shot (`gBody`, hit 60, damage 3); Elbow stays a head shot.
   First built at hit 72 / damage 4 it carried the Wrestler on top: Wrestler v Sub man 65.7 (55.8 without it; 59.1 at 60 / 3).
4. **Style cards by skill - SIMPLER:** Pull Guard / Triangle / Reverse / the scramble hold need jiu-jitsu **5+** (B said 6:
   at 6 the Wrestler, jiu-jitsu 5, lost his Triangle and holds fell to 0.54 a bout; at 5 the strikers still lose them);
   Takedown as a LEAD, Body Lock and the Fake Shot need wrestling 6+. Shoot under stays an answer for everyone.
5. **The Kicker's own plan: Low Kick / Teep may open a combination - TAKEN** for kicking 6+ (`kickOpen: 6`).
6. **A clinch that lasts, Frame Off (1 stamina) as the exit, the referee at 4 - TAKEN at 3** (A's number): Frame Off is the
   old Step Out card back as a lead, 1 stamina, -15 for each tie against him.
7. **Step back v a shown Pull Guard - TAKEN as the existing Step back** (`46 + 3 x speed`, 61-64%), now also at Close
   (`pullBackAny`). B asked 50; the one Step back number is kept so the answer reads the same everywhere.
8. **Fake shot - SIMPLER:** not a card but a leader's option like Hips back (wrestling 6+, 1 stamina, a one-card punch shown
   as GRAPPLE). A card would leak (a GRAPPLE with cards after it can only be a fake, since a grapple ends a combination).
9. **Cut the dead - TAKEN:** Roll standing (`rollAns: 0`), the scramble's Let it go (`scrLet: 0`); Teep was already the
   Kicker's only.
10. **First five minutes, at most four answers on the ground, speed - PAGE WORK**, written into section 8.

### Also from A section 3
Reverse never opens a scramble (framed failures open none) - now written in section 4. The hold no longer freezes the ground
in effect: it slips. Down is no longer "down": Stand Up from Guard.

## 11. Revision 4 numbers (4 seeds 41-44, n = 60 a pairing a seed; full tables in `docs/FIGHT4MMA4_RESULT.md`)

| table | Boxer | Kicker | Wrestler | Sub man | early | worst pairing | holds / taps % of stoppages | own-place cells under 40 |
|---|---|---|---|---|---|---|---|---|
| L1 | 47.8 | 46.3 | 57.1 | 48.8 | 31.0 | W v S 59.8 | 0.8 / 27.2 | 6 |
| L1 plan off | 52.1 | 43.7 | 58.9 | 45.3 | 34.0 | W v S 61.7 | 0.7 / 21.1 | 5 |
| L2 | 51.6 | 45.6 | 54.4 | 48.4 | 31.9 | W v S 61.7 | 0.8 / 27.5 | 7 |
| L2 plan off (first run, Body Shot 72/4) | 54.1 | 47.7 | 52.4 | 45.8 | 35.2 | W v S 64.6 | 0.7 / 18.9 | - |

Answer buttons a beat, standing: mean 9.2, max 11 (revision 3: 14.1, max 17); all places 6.9-7.0. Critic A's lines: pullsub
40.2 / 44.8 (plan off) / 45.6 (L2); holdhit 45.4 / 48.8 / 46.8. Critic B's toprider line 29.9%.
**Versus revision 3**: the rules the critics asked for are in, but the balance regressed. Wrestler v Sub man 52 -> 60-62,
own-place cells under 40: 1 -> 5-7, holds 1.3 -> 0.7-0.8 a bout, taps 23 -> 27% (plan on). Causes and next levers:
the result page, "What is still not right".

## 12. Feedback loops and their caps (revision 4)

| loop | what feeds what | the cap | measured (L1) |
|---|---|---|---|
| THE SLIPPING HOLD | an unsqueezed hold loosens -> the holder must Squeeze (2 stamina) -> a tired holder loses the race | slip 1 lock a beat; tap at 4; Escape `60 + 3 x gap - 5 x lock` | taps 27.2% of stoppages (plan off 21.1), longest hold 6, slips 0.06 a bout |
| NO PLAN BONUS | the bot plays the odds -> the Sub man shoots less -> his place falls | no lever that makes the ground a trap | longest ground stint 9; Get Ups 0.27 v referee 0.06; his place v W 25.5 |
| STAND UP FROM GUARD | a striker on top stands -> the guard player pulls again | Stand Up gives up the lead | 0.39 a bout |
| THE CLINCH AT 3 | more clinch exchanges -> more Pummels / Body Locks | the referee at 3; Body Lock needs 2 ties | Body Locks 0.05 a bout, longest clinch 3, Wrestler 57.1% |


## 13. Map of positions (S596, GRAPPLEMAP2 - switch `TUNE.map`, preset `MAP_TUNE` in `proto/twohands/core/fight4m_map.mjs`)
(Round 4 is section 13.2: where it and the text below disagree - the Turtle, Get Up, the third ways - 13.2 wins.)
The owner, 3 Dec: "maybe this can help for structuring card moves https://eel.is/GrappleMap/index.html", "maybe if they are
interact". The ground is no longer three rungs: it is six places, each with a top man and a bottom man, and the cards in your
hand are the ways out of the place you are in. The full cut, the 35 ways with their odds and skill gates, and what GrappleMap
gave: `ops/research/s596_grapplemap/CUT_GRAPH.md`. Measured: `docs/GRAPPLEMAP2_RESULT.md`.
- Places: Guard, Half Guard, Side Control, Mount, Back, Turtle (old rungs: Guard 0, Side 1, Mount 2; Half sits at 0, Turtle
  at 1, Back at 2 for the rules that still read a rung). Each place sets the ground strike numbers (Guard -8 to hit, x0.7
  damage ... Mount +10, x1.35) and how many strikes a combination (1 in Guard / Half / Side, 2 in Mount / Back / Turtle).
- The hand: the ways of your place and role, dealt by skill (jiu-jitsu 6+: Take the Back from Side, Mount from Half;
  wrestling 5+: Turtle Up; wrestling 6+: Get Up from under Side / Half / the Back). Every man has 2+ ways everywhere.
- New cards (map only): Mount, Take the Back, Recover Guard, Bridge, Turtle Up, Turn In, Sit to Guard, Rear Choke, Front Choke.
  Get Up now only stands up (back to Guard is Recover Guard).
- A way that works moves you and may be followed by one strike from the new place; it scores for the judges (pass 1, Mount /
  Back / reversal 2, Turn In 1). A way that fails on its own dice keeps the lead; one stopped by his Defend gives him the lead.
- Stand Up from Guard: 25 harder, his Defend can stop it, a failed one opens his scramble.
- Caps: stamina on every way, the referee's stand-up, the bell, +1 cost to go back to a place already visited this time down.
- Standing, the clinch and the hold race: unchanged from revision 4.


### 13.1 Round 3 (S596, GRAPPLEMAP3, after MMACRIT4 A + B): counter-ways, the measured map, the ground screen
Measured on the final `MAP_TUNE` (n=30 a pairing a seed, 4 seeds, both bot levels; `ops/research/s596_grapplemap/r3/final2_*`).
What changed: every way has one named **counter-way** for the other man (his Defend with a name and a place); a stopped way
moves the man who countered when he is underneath (the top man's counter holds him where he is, except Stack, which passes to
Side). Defend stays only against a way he cannot see (a strike shown first, a card hidden). Every hold ending, failed hold and
Frame crit lands on a named place through `enter()`. New: Knee on Belly (from Side), the Kimura (second hold from Guard, Half,
Side, jiu-jitsu 6+ / 7+ from Side), a second strike from the same place -10 to hit (not from Mount or Knee on Belly), Stand Up
costs 2, Turtle Up for everyone, a failed Get Up leaves you turtled, Get Up from the Turtle +12, Escape base 64.

| place (role) | ways: share of tries, works % | its counter-ways (the other man), where a counter lands |
|---|---|---|
| Guard (bottom) | Triangle 32 / 58, Frame 28 / 63, Kimura 24 / 49, Get Up 11 / 70, Reverse 5 / 58 | Stack -> Side, Flatten, Hide the Arm, Drag Down, Base Out (top: stays) |
| Guard (top) | Pass 64 / 43, Stand Up 36 / 59 | Knee Shield, Up Kick (stays Guard) |
| Half (bottom) | Recover Guard 44 / 33, Kimura 26 / 53, Frame 19 / 64, Reverse 11 / 50 | Crossface, Hide the Arm, Flatten, Whizzer (top: stays) |
| Half (top) | Pass 77 / 39, Stand Up 12 / 55, Mount 10 / 60 | Underhook -> Guard, Up Kick, Knee In -> Guard |
| Side (bottom) | Recover Guard 35 / 42, Kimura 32 / 50, Turtle Up 24 / 35, Frame 8 / 77 | Crossface, Hide the Arm, Flatten, Flatten (top: stays) |
| Side (top) | Knee on Belly 70 / 37, Mount 27 / 39, Arm Lock 2 / 41, Take the Back 1 / 45 | Shrimp Out -> Half, Knee In -> Half, Hide the Arm -> Half, Face Him -> Guard |
| Knee on Belly (bottom) | Recover Guard 60 / 46, Turtle Up 27 / 29, Frame 13 / 74 | Crossface, Flatten (top: stays) |
| Knee on Belly (top) | Mount 73 / 31, Arm Lock 27 / 33 | Knee In -> Half, Hide the Arm -> Side |
| Mount (bottom) | Frame 43 / 43, Bridge 40 / 28, Recover Guard 17 / 30 | Flatten, Post, Crossface (top: stays) |
| Mount (top) | Take the Back 66 / 43, Arm Lock 34 / 51 | Elbow Escape -> Half, Hide the Arm |
| Back (bottom) | Turn In 68 / 17, Frame 32 / 71 | Hooks In, Flatten (top: stays) |
| Back (top) | Mount 65 / 52, Rear Choke 35 / 51 | Turn In -> Guard, Hand Fight |
| Turtle (bottom) | Sit to Guard 71 / 32, Get Up 29 / 59 | Spin Behind -> Back, Flatten -> Side (top: stays) |
| Turtle (top) | Take the Back 77 / 60, Front Choke 23 / 50 (26 tries in 2,880 bouts) | Roll Through -> Guard, Hand Fight |

Places (share of ground exchanges, L1 / L2): Guard 33 / 36, Side 21 / 21, Half 14 / 12, Knee on Belly 6 / 6, Mount 4.5 / 4.1,
Turtle 1.2 / 1.1, Back 1.1 / 1.0, in a hold ~17. Counters are picked 45-95% of the times they are offered and stop the way
26-75% of the times picked: a choice, not a reflex. Holds 1.2-1.3 a bout (Kimura 176, Triangle 169 of 371 in one seed), taps
0.09-0.13 a bout.

**The ground screen (for the later page; both critics drew it, `ops/research/mmacrit4/A_10.png`, `B_10.png`).** On the ground
the range strip becomes the map: the six places plus Knee on Belly as nodes, the place they are in lit, the places visited this
time down marked +1. My ways from here are blue arrows to where each leads, with the odds on the arrow and the points it scores;
his ways from his role are red dashed arrows, each carrying the name of MY counter-way and where it would put me ("Knee In ->
Half Guard"). When he leads, the answer row is the named counter of the way he shows (with its stop odds and its landing place),
Block high, Block low, Trade, or nothing; Defend appears only when his first card is a strike with a card hidden behind it. A hold
sits on its node as 1-2-3-TAP. No rung numbers anywhere; the chain of this ground run reads left to right as pills under the map.

### 13.2 Round 4 (S596, GRAPPLEMAP4): the Turtle cut, a third way where one climbs, the Arm Drag
Measured on the final `MAP_TUNE` (n=30 a pairing a seed, 4 seeds 41-44, both bot levels; `ops/research/s596_grapplemap/r4/final_*`).
What changed (details and the GrappleMap source of each: `ops/research/s596_grapplemap/CUT_GRAPH.md` section 8):
- **The Turtle is cut.** Get Up from Side and from Knee on Belly is now a two-step stand-up for every man (no wrestling gate):
  the card puts him on his knees; the second step rolls 60 + 5 x (his wrestling - the top man's); a miss gives his back - the
  top man is on the Back and scores 2. Go Behind off a stuffed shot lands in Side; an escaped Rear Choke turns in to Guard.
- **A third way where one climbs**: Arm Lock from Half (top), Take the Back from Knee on Belly; also Arm Lock from the Back and the
  Arm Triangle from Mount (a new hold card). Each has its counter (Hide the Arm, Face Him -> Half, Hide the Arm, Hand Fight).
- **Mount from the Back / the Back from Mount score nothing** (a change between two dominant places is not a place won).
- **The Arm Drag** (clinch, jiu-jitsu 6+): the answer when the leader reaches for the ties (Pummel, Trip, Body Lock) or holds
  them: 45 + 5 x (his jiu-jitsu - the leader's wrestling); it works -> the Back, he is on top, 2 points; a miss -> the card +10.
  Wrestler v Submission man with it 53.1%, without it 67.6% (6 seeds, 360 bouts each); offered 2.3 times a bout, picked 72-82%.

| place (role) | ways: share of tries / works % (level-2 share) | tries (4 seeds, L1) |
|---|---|---|
| Guard (bottom) | Triangle 36 / 56 (L2 28), Frame 29 / 64 (L2 31), Kimura 19 / 51 (L2 24), Get Up 12 / 72 (L2 11), Reverse 5 / 57 (L2 6) | 853 |
| Guard (top) | Pass 64 / 45 (L2 62), Stand Up 36 / 61 (L2 38) | 448 |
| Half (bottom) | Recover Guard 42 / 27 (L2 46), Kimura 21 / 44 (L2 16), Reverse 21 / 48 (L2 13), Frame 16 / 71 (L2 24), Get Up 1 / 58 (L2 1) | 330 |
| Half (top) | Pass 58 / 41 (L2 61), Mount 20 / 57 (L2 21), Stand Up 14 / 51 (L2 8), Arm Lock 8 / 36 (L2 10) | 188 |
| Side (bottom) | Recover Guard 48 / 38 (L2 44), Kimura 35 / 46 (L2 34), Frame 12 / 62 (L2 16), Get Up 5 / 35 (L2 6) | 228 |
| Side (top) | Knee on Belly 48 / 35 (L2 47), Mount 47 / 39 (L2 47), Arm Lock 4 / 41 (L2 5), Take the Back 1 / 41 (L2 1) | 473 |
| Knee on Belly (bottom) | Recover Guard 81 / 49 (L2 76), Frame 19 / 75 (L2 24) | 34 |
| Knee on Belly (top) | Take the Back 44 / 19 (L2 41), Mount 31 / 31 (L2 24), Arm Lock 25 / 29 (L2 35) | 59 |
| Mount (bottom) | Bridge 46 / 33 (L2 41), Frame 36 / 54 (L2 47), Recover Guard 19 / 26 (L2 13) | 86 |
| Mount (top) | Take the Back 69 / 42 (L2 69), Arm Lock 25 / 42 (L2 24), Arm Triangle 6 / 54 (L2 6) | 119 |
| Back (bottom) | Turn In 47 / 27 (L2 44), Frame 39 / 71 (L2 46), Get Up 14 / 61 (L2 10) | 58 |
| Back (top) | Mount 54 / 54 (L2 52), Arm Lock 24 / 46 (L2 20), Rear Choke 22 / 56 (L2 28) | 112 |

Places (share of ground exchanges, L1 / L2): Guard 31 / 33, Side 20 / 19, Half 15 / 14, Mount 6.7 / 7.1, Back 4.6 / 5.6
(+ 1.1 / 1.4 in a Rear Choke or Back Arm Lock), Knee on Belly 3.1 / 2.9, Turtle 0 (cut), in a hold ~19. The one way over 70%
of its place's tries is Recover Guard under Knee on Belly (81 / 76): the man there is mostly the submission man and it is his
road home; a Reverse from there (tried, `mapKobRev`) made the top man stop using Knee on Belly (3.1% -> 0.6%). Holds 1.3 a bout.

## 14. Round 5 (S596, GRAPPLEMAP5 - the switches `MAP_R5` in `proto/twohands/core/fight4m_map.mjs`, on with `map=1`; `map=1 r4=1` = round 4)
MMACRIT5's two critics (depth 6 / 6.5, bar 7) agreed on one core: the Guard is a place you sit in and race a hold, counters and holds
are one-click reflexes, the guard player's Pull Guard is a free door, dead ways sit on the map. Round 5, rule by rule (the full way
table, generated from the code, is ops/research/s596_grapplemap/CUT_GRAPH.md section 4; the changes, section 9):
1. **The Guard is a fight.** A won Pass out of a guard player's Guard (jiu-jitsu 5+ underneath) throws a free Ground Punch. Two quiet
   exchanges in Guard - the top man works, the man underneath leads nothing - score the top man 1. **Break Grips** (Guard top, only
   over a jiu-jitsu 6+ man; 1 stamina, 70 base, skill against skill): his Triangle / Kimura -20 and your Pass +10 for two exchanges; his answer Hand Fight.
2. **Counters cost what they stop**: 1 + stop / 30 stamina (rounded down; a 50% counter costs 2, a 70% one 3). A counter that fails gives
   the way +15, and a way that moves lands as a crit (Pass -> Side, Reverse -> Mount; never Frame or a hold). Beside every named counter the man may **Defend**:
   1 stamina, 15 weaker against a shown way that moves (not against a hold), no move, nothing extra when it fails.
3. **The hold**: the caught man's Defend names the **arm** (Kimura, Arm Lock) or the **neck** (Triangle, Rear Choke, chokes); the wrong one
   stops nothing. The holder may **Switch** once a hold - Triangle / Rear Choke -> Arm Lock, the Kimura -> Triangle in Guard - the lock
   kept and +1 if it works. The caught man still sees only HOLD.
4. **The guard player's door has a price**: Pull Guard at Close or Mid against a Sprawl or Knee the Shot is stopped half the time (he
   lands under Side Control); the Triangle is 9 harder and the Kimura from Guard 12 harder (fewer holds; Escape unchanged); a Triangle or
   Kimura from Guard that fails on its own dice opens the guard (the top man is in Half); a won Stack lands in Side with a free Ground Punch.
5. **Style bottoms**: the kicker's **Up Kick** (Guard bottom, a lead; landed: his Get Up +20 the next exchange); the boxer's **Punch from
   Below** as a lead (landed: the top man's Pass -15 the next exchange).
6. **Dead ways cut**: Get Up from the Back, Knee on Belly and Half; Take the Back from Side; the Arm Triangle. **Push the Knee** under Knee
   on Belly (-> Side, 75, 1 stamina; his answer Drive the Knee). Take the Back from Mount -6 more, Knee on Belly from Side -4 more.

### 14.1 The measured map, round 5 (level 1, 4 seeds 41-44, n = 30, `ops/research/s596_grapplemap/r5/final2_*`)
| place | man | ways tried a seed | each way: share of tries / works |
|---|---|---|---|
| Back | bottom | 102 | Turn In 60 / 36, Frame 40 / 77 |
| Back | top | 93 | Rear Choke 45 / 66, Mount 28 / 38, Arm Lock 27 / 50 |
| Guard | bottom | 679 | Triangle 39 / 57, Frame 28 / 66, Kimura 18 / 38, Get Up 9 / 66, Reverse 7 / 58 |
| Guard | top | 445 | Pass 77 / 43, Stand Up 18 / 59, Break Grips 5 / 38 |
| Half Guard | bottom | 318 | Recover Guard 44 / 31, Kimura 24 / 52, Reverse 19 / 54, Frame 13 / 70 |
| Half Guard | top | 282 | Pass 38 / 41, Stand Up 35 / 68, Arm Lock 14 / 37, Mount 13 / 59 |
| Knee on Belly | bottom | 87 | Recover Guard 60 / 40, Push the Knee 27 / 52, Frame 13 / 72 |
| Knee on Belly | top | 85 | Take the Back 65 / 20, Mount 27 / 27, Arm Lock 8 / 20 |
| Mount | bottom | 78 | Bridge 50 / 36, Frame 43 / 65, Recover Guard 7 / 26 |
| Mount | top | 74 | Take the Back 69 / 34, Arm Lock 31 / 55 |
| Side Control | bottom | 232 | Recover Guard 45 / 39, Kimura 33 / 42, Frame 15 / 73, Get Up 7 / 42 |
| Side Control | top | 455 | Knee on Belly 69 / 39, Mount 27 / 38, Arm Lock 4 / 48 |

Places (share of ground exchanges, level 1 / level 2): Guard 29.3 / 30.1, in a hold there 10.1 / 10.6, Half 16.9 / 16.0,
Side 19.5 / 18.6, Knee on Belly 5.6 / 5.8, Mount 5.3 / 4.9, Back 5.8 / 6.3 (+ 1.6 / 2.1 in its holds).
Win shares (level 1 / level 2): Hands 45.4 / 46.2, Blade 41.6 / 45.5, Anvil 54.4 / 49.2, Vine 58.6 / 59.1.

### 14.2 What the code does that the words above leave out (MMACRIT6 A)
- Break Grips is 70 at its base, but it is skill against skill (the top man's best skill v the guard player's): over a jiu-jitsu 8 man it
  works about half the time. Its effect lasts two exchanges, so it covers the guard player's next lead.
- Defend's -15 hits every shown way that is not a hold; a failed counter crits a way that moves (not Frame, not Break Grips, not a hold).
- Kept from earlier rounds: a hold or Reverse tried from underneath that fails still scores the man underneath 1 (the bout's
  "try" point), and a Pass that fails opens a scramble where the man underneath grabs a hold +30. MMACRIT6 A names both as the
  main reason the submission man wins; they are the next round's first item.

## Prior research named in the brief, and what each gave

S587 (a lever moves a style only when it changes what a stamina point buys): the Escape / Squeeze numbers and the Body Shot
were the levers that moved; Triangle base and a scoring Triangle try did not. S589 (before a rule, ask whether the bot already
does it): "a failed Pass gives him the lead" was already the code. S590 (fixed lines beside every round): kicklow, locker,
toprider, pullsub, holdhit. S596 (15-bout cells lie; plan:0 is the control arm): hn=30 and both plan arms on every table.
Earlier studies (kicks_legs, takedowns_throws, ground, CARDREF2) are listed in the appendix.

---

## Appendix - revisions 1-3 (history; sections 1-9 above replace their "current" text)

### A1. Revision 1 (S594) - Critic A (`MMACRIT1_A`) and Critic B (`MMACRIT1_B`), item by item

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

---

### A2. Revision 2 (S596) - Critic A (`MMACRIT2_A`) and Critic B (`MMACRIT2_B`), item by item

Both critics scored revision 1 at 5 on balance risk and 6 / 6-6.5 on the whole, and said the same thing in two ways: the
bout is boxing with a few kicks, the hold race is met once every two or three fights, the man underneath has no way out but
the referee, and the wrestler and the submission man box instead of playing their plan. Critic A also found that the bot
only ever tried the first plans it built (the sampler's swap did nothing); that was fixed by the main session before this
revision (commit `2dc55cd11`) and every number below is from the fixed bot. Every change is a `TUNE` switch (`0` = revision 1);
`fight4m_check.mjs` tests revision 1 with them off and revision 2 with them on.

### Critic A section 5 - to 10/10
1. **A1 (fix the sampler, re-run everything):** **Done before this revision** (main session, `2dc55cd11`). Checked again here: in one
   decision the bot weighs only distinct plans, more than `N` of them (new check line; `BOT.trace` prints them).
2. **A2 (break the teep wall):** **Taken** - `teepPushMid: 1` (Teep pushes him back only from Mid to Long, never from Long to
   Out of reach), `teepDrain: 0` (no stamina drain), `teepNoLead: 1` (a landed Teep does not keep the lead - only a landed
   punch, knee or kick does). The teep line is now a habit in the sim (`teep`).
3. **A3 (the bottom man's way out) + B1 (the hold window):** **Taken as ONE rule, "the scramble"** - the same moment seen from
   both men. When a Pass, a Get Up or a Reverse fails, the OTHER man gets a window: **Hold** (Arm Lock if he is on top,
   Triangle if underneath, at the normal hold odds with no Defend, `2` stamina) or **Let it go**. One window a failed move
   (`scramble: 1`). With it: a won Frame is no longer "quiet" for the referee (`frameBusy: 1`), so Frame -> Get Up is a real
   route out instead of a stall that waits for the referee. A's "Get Up from Guard while framed about 45%" was already the
   number (`45 + 8 + 25` before his Defend); what was missing was time to use it.
4. **A4 (legs matter or the bar goes):** **Taken (the counter)** - `legCount: 3`: three landed low kicks hurt his legs, whatever
   the bar says (the bar still ends the bout at `0`); a checked low kick counts against the KICKER (`checkCounts: 1`); the
   corner takes one count back when it treats the legs.
5. **A5 (clinch starts at +1 tie; Pummel answer 45 before his card):** **Taken** - `tieStart: 1`, `pummelAns0: 45`,
   `pummelFirst: 1` (a won Pummel answer stops his card).
6. **A6 (Mount never quiet; claims 4-8 into the map):** **Taken** - `mountBusy: 1`; claims written below (section 11, "map v code").
7. **A7 (show the hold as a race):** **Page work** - written into section 8 as a requirement.
8. **A8 (fresh critic habits, none over 60%):** **For the next critics** - this revision adds A's teep line as a habit and two
   fixed lines of my own (`kicklow`, `locker`); the fresh habits are theirs to write.

### Critic B section 4 - to 10/10
1. **B1 (hold window):** **Taken** - see A3 above (one rule).
2. **B2 (each style's bot plays its plan, measured):** **Taken** - `BOT.plan: 1`: while the quota is unmet, a plan card is worth
   `planW 5` more to the bot - the wrestler a takedown try a round (lead Takedown / Trip / Body Lock or a Shoot under answer),
   the submission man a hold a bout (Arm Lock / Triangle / Pull Guard, the guillotine and the scramble hold), the kicker a kick
   in `35%` of his standing leads. The cap from the brief: the bonus is added only to a card whose odds are `30%+`
   (`planFloor`), so a hopeless plan card is still dropped. "Time in his own place" is measured by pairing (boxer: standing;
   kicker: standing at Mid or Long; wrestler: the clinch or on top; submission man: the ground).
3. **B3 (Knee the Shot):** **Taken** - the kicker's answer, `2` stamina, offered against a shown Takedown or hidden cards
   (the shot may hide behind a jab). It goes when the shot comes: `50 + 5 x (his kick - the shooter's wrestling)`; lands = `8`
   to the head, the shot is stopped, the kicker leads; misses = he is on one leg, the shot gets `+15`. If no shot comes, the
   knee was the wrong read (a punch into it crits as "he moved into it").
4. **B4 (a shown kick says only "high or low?"):** **Taken, simpler** - a shown kick says only **KICK** (`kickHide: 1`). The
   defender's read is then Block low (covers the low kick, the body kick and the teep), Block high / Roll (the head kick),
   Step in or Shoot under (any kick). The bots guess which kick from what he has thrown first before.
5. **B5 (Body Lock; Step Out cut as a lead):** **Taken** - Body Lock is the wrestler's clinch card: needs `1` tie, `3` stamina,
   `50 + 5 x wrestling gap + 10 a tie`, lands him on top in Side; failing it loses a tie. Step Out is no longer a lead
   (`outLead: 0`): leaving happens at the referee's break.
6. **B6 (cut Sweep and Stand Up):** **Taken** - Stand Up is cut (`riseCard: 0`). Sweep is renamed **Reverse** and is only
   offered on the lead after a won Frame, from any rung (`sweepFramed: 1`): Frame -> Get Up or Reverse, as B drew it.
7. **B7 (the holder's chain):** **Left** - the brief's condition: only if holds rise enough that it is met. Decided on the
   numbers in "what changed" below.
8. **B8 (first five minutes, never more than five answer buttons):** **Page work** - section 8 requirement.
9. **B9 (speed, 6 seconds a beat):** **Page work** - section 8 requirement.

### Map v code (A section 3, claims 4-8 written in; claims 1-3 were code changes)
- A3.1 "the man who ties him up starts with +1 tie" - now true (`tieStart: 1`).
- A3.2 Pummel answer - now `45 + 5 x wrestling gap` (`pummelAns0`) and it resolves BEFORE his first card (`pummelFirst`).
- A3.3 "Mount is never quiet" - now true (`mountBusy: 1`); the referee's count is 4 quiet exchanges (`standQ: 4`).
- A3.4 Teep drain - revision 1 drained 1 stamina; revision 2 drains nothing (`teepDrain: 0`).
- A3.5 A critical Frame takes back one rung from Side or Mount (code since S594; now written here).
- A3.6 Defend v Step Out was -25 whoever held the ties - moot: Step Out is no longer a lead.
- A3.7 A won Pummel lead from no ties scores 1 judge point; a missed Triangle without a Frame drops him to Side (both code
  since S594; now written here).

### What the measuring changed (S596 tuning rounds; every number a `TUNE` / `BOT` value, tables in `ops/research/s596_fight4m2/`)
Round 1 with the critics' numbers as written (`r1_l1/l2_seed41.txt`): Wrestler **65.6% / 67.2%**, legs hurt in 1% of the
kicker's bouts, Get Ups 0.01 a bout v 0.48 referee stand-ups, holds 0.72, taps 30% of stoppages. The trial bouts showed why:
the wrestler tied up (+1 tie), Body Locked at 80%, passed to Mount and sat there for whole rounds (Mount never quiet, 2 points
an exchange). Changes, each measured on two seeds before it stayed (`q_*.txt`, `abl_*.txt`):
1. **Body Lock base 35**, not B's 50 (at 50 plus the tie start the Wrestler beat the Boxer 95-5 in the ablation).
2. **The top man pays 2 stamina a ground exchange** (`topCost` 1 -> 2) and **Mount scores 1, not 2** (`ctrlRung [0, 1, 1]`):
   Mount never quiet made 2 points an exchange a snowball; Mount still hits harder (`rungHit +8`, `rungDmg 1.3`).
3. **The way out works only if the bot can reach it**: a diagnostic of the bottom man's leads (`trace`) showed he met a framed
   lead 0.6 times a bout because the top man's Defend stopped half the Frames. So: Defend v Frame -40 (`frameGrdPen` 25 -> 40),
   framed bonuses 35 (`frameEsc`, `frameStop` 25 -> 35), Defend v Get Up -15 (`escGrdPen`), a framed Get Up stands him up
   **from any rung** (`frameUp`), and a failed framed Get Up opens no scramble (`scrFramed: 0`). The referee waits **5** quiet
   exchanges (`standQ` 3 -> 5). Result: Get Ups 0.09 v referee stand-ups 0.08 (L1), 0.10 v 0.07 (L2).
4. **The hold race met more and tapping less**: scramble holds start at lock 0 (`scrLock0`), +30 to catch one (`scrBonus`);
   Escape 45 (from 35), Defend v Squeeze 35 (from 28), Stack 30 (from 38).
5. **Legs**: at 3 kicks and a 2-stamina low kick, legs were hurt in 1-5% of the kicker's bouts. Now **2 landed low kicks**
   (`legCount: 2`), the low kick costs **1** (a cheap leg kick, as in kickboxing), and the bot values each count (`BOT.lowW 8`).
6. **Teep is the kicker's card** (out of the basics: once it lost the push from Long and the drain, nobody else picked it, 2.8%),
   and a landed Teep keeps the lead **only when it pushed him back** (from Mid; `teepNoLead: 1`, `2` = never).
7. **Knee the Shot** is an answer only to a SHOWN Takedown (against hidden cards it was picked 0.8% of the times offered) and,
   as B wrote, also the kicker's reply when the other man **Shoots under his kick** (a window: Knee / no); `kneeShot0` 60.
8. **The submission man's plan** also asks for one try a round to take it down (Pull Guard, Takedown, Trip, Shoot under).
9. **Kicker defence 7** (from 6): he was 43.7% / 44.4% on the fixed bot before any revision-2 rule.
10. **Head bar `hp` 62** (from 70) and the clinch break at **3** (from 4): with fewer taps, early endings fell to 21%.

### Revision 2 numbers (4 seeds 41-44, n = 60 a pairing a seed, both bots; full tables in `docs/FIGHT4MMA2_RESULT.md`)
| bar | L1 | L2 |
|---|---|---|
| styles 42-58 | 49.8 / 47.4 / 56.8 / 46 | 47 / 48.4 / **58.1** / 46.5 |
| pairings 40-60 | 44.6-**60.4** (anvil v vine) | **39.6** (hands v anvil)-59.3 |
| early endings 25-40 | 32.8% | 29.5% |
| every card / answer 3%+ of offered | none under | none under |
| holds 1.0+ a bout, taps 15-25% of stoppages | **0.87**, 22% | **0.80**, 20.4% |
| Get Ups >= referee stand-ups | 0.09 v 0.08 | 0.10 v 0.07 |
| legs hurt in 30%+ of the kicker's bouts | 34.3% | 31.7% |
| places stand / clinch / ground | 42.9 / 27.1 / 29.9 | 44 / 27 / 29 |

B7 (the holder's chain) stays **left**: holds are 0.87 / 0.80 a bout, short of the 1.0 the brief set as its
condition, and taps are already inside their bar - a chain would add taps, not meetings.

### A3. Revision 3 (S596) - FIGHT4MMA3: the four bars revision 2 missed, lever by lever

Brief: `ops/research/TASK_FIGHT4MMA3.md`. Result and full tables: `docs/FIGHT4MMA3_RESULT.md`. Probe tables (one seed, L1,
n=30 unless named): `ops/research/s596_fight4m3/p_*.txt`. Every lever is a `TUNE` switch (revision-2 value in brackets);
`fight4m_check.mjs` has a forced-dice line for each (17 new, ok=162). The cards, kits, TUNE and fighters moved to
`fight4m_data.mjs` (rules was at 499 lines); `fight4m_rules.mjs` re-exports them.

### What the holes were
- **Teep (71.7%)**: not a teep. Teep is the Kicker's card only, so the "teep" habit is the plain bot for the other three; the
  cell was Boxer v Kicker bot-v-bot on 15-bout cells. The habits now run at 30 bouts a cell a seed (`hn=30`).
- **Grind (65.0%)**: the Kicker v Sub man bouts barely reached the ground (trial: 3 of 4 only late in round 3). Same lever as
  the Sub man's place.

### Each lever, kept or dropped, and the number that decided it
| lever (switch) | probe | number | verdict |
|---|---|---|---|
| teep read (`BOT.teepRead` 0) | L2, teep habit, hn=30, seed 41 | the Kicker's teep line 35.0% -> **50.6%** with the read | **dropped** (the bot answered the read worse than its own guess) |
| `lockTie` 10 -> 5 | p_locktie5 | Boxer / Kicker v Wrestler place 32.4 / 33.2 -> 30.7 / 33.7 | **dropped** |
| `tieStart` 1 -> 0 | p_tiestart0 | 35.1 / 38.0, Wrestler 48.6, Body Locks 0.59 -> 0.18 | **kept** |
| `clinchMax` 3 -> 2 | p_tieD; p_D2 (back to 3) | 37.9 / 42.3; with 3 again the Boxer v Wrestler fell to 36.7 / 37.4 | **kept** |
| Pull Guard always lands (`pullSure` 0 -> 1) | p_pullsure (clinch only) | Sub man place 38.6 / 27.7 / 33.8 | kept, with the next two |
| Pull Guard standing at Close / Mid (`pullClinch` 1 -> 0) | p_pullstand | 40.2 / 28.6 / 40.9, taps 37% | **kept** |
| only a guard player pulls for sure (`pullWho` 0 -> 1) | diag_hands_anvil | the Wrestler was using the sure pull (0.32 a bout) v the Boxer | **kept** |
| the top man leads after a pull (`pullTop`) | p_pullA | Sub man place 26.5 / 18.0 / 28.0 (the bot stopped pulling) | **dropped** |
| one free Ground Punch as the pull lands (`pullPunch`) | p_pullF / p_pullG | 32.0 / 27.8 / 34.1 | **dropped** |
| a pull stepping back cannot dodge (`pullSure: 2`) | p_D1 v p_E1 | Boxer v Sub man place 37.7 -> 39.5-42.2 with `pullSure: 1` | **not taken** (1 kept) |
| a missed Triangle keeps his Guard (`triMiss` 1 -> 0) | p_X | Sub man 52.8 (from 42.2), Kicker v Sub man pairing 63.3 -> 46.7 | **kept** |
| his bottom tries score (`botTry` 0 -> 1) | p_bottry, p_Y | no place change alone; part of the set that put the styles 46-55 | **kept** |
| a working guard is not quiet (`botBusy` 0 -> 1) | C1 v D1 | Get Ups v referee stand-ups 0.07 v 0.12 -> 0.07 v 0.06 | **kept** |
| leg catch, the guard player's answer to a shown kick (`legCatch` 0 -> 2, base `legCatch0` 60) | C2 (Mid only), D1, E1 / E2 | Mid only: 0.04 catches a bout; Mid + Long: Sub man v Kicker 34-36 -> 39.5-41.3 | **kept** (a rule, after the bot-first pull failed v the Kicker) |
| shoot-under base (`shootAnsBase` 45 -> 40) | diag_hands_anvil, p_W | the Wrestler's main road down v the Boxer (0.87 a bout); Boxer v Wrestler 38.4 -> 39.6 | **kept** |
| Takedown base 50 -> 45 | p_U | Boxer v Wrestler 35.4 (worse) | **dropped** |
| Get Up 45 -> 55 (`CARDS.esc.base`) | p_R | Boxer v Wrestler 37.6, the bottom man has a way out | **kept** |
| top man pays 3 a ground exchange (`topCost` 2 -> 3) | p_S | 38.8, Sub man 45.8 | **dropped** |
| Escape 45 -> 50 (`escHold0`) | p_I v p_pullE | taps 38.2 -> 36.6 | kept (small) |
| Defend v Squeeze 35 -> 50 (`holdGrd0`) | p_O (45), D1 (50) | taps 36.6% -> 23.1% -> 19.8-25.2% of stoppages, holds stay 1.1-1.4 | **kept** |
| Knee the Shot 60 -> 50 (`kneeShot0`) | p_F1 | Wrestler v Kicker place 39.4 / 39.6 -> 40.5 / 41.8 | **kept** |
| the holder's chain (B7) | - | holds 1.31-1.32 a bout without it | **not built** |

### Revision 3 numbers (4 seeds, n=60 a pairing a seed, both bots)
| bar | L1 | L2 |
|---|---|---|
| styles 42-58 | 49.5 / 49.3 / 51.6 / 49.6 | 51.4 / 46.8 / 52.8 / 48.9 |
| pairings 40-60 | 46-53.3 | 46.9-57.1 |
| habits / lines over 60 | none (worst 53.3) | one cell, vine>hands 60.9 under "teep" (= the plain bot) |
| early endings 25-40 | 29.9% | 29.2% |
| cards 3%+ of offered | Teep lead 2.9% on one seed | none under |
| holds, taps | 1.32, 23.2% | 1.31, 21.3% |
| Get Ups v referee stand-ups | 0.06 v 0.05 | 0.07 v 0.07 |
| own place 40+ | all but Kicker v Sub man **37.6** | all but Kicker v Sub man **36.2** |
| Sub man's place v Boxer / Kicker / Wrestler | 47.5 / 41.9 / 43.6 | 43.5 / 40.9 / 43.4 |
| places stand / clinch / ground | 48.9 / 14 / 37.1 | 49.7 / 14.3 / 36 |

Kicker v Sub man is a trade: their two places add up to ~78-80 (the rest is the clinch and Close), and every lever that gave
one man 2 points took about 2 from the other. Revision 3 keeps the Sub man's 40+ (this brief's bar 2). Next lever to probe
there: less clinch / Close between them. The next step is two FRESH critics (MMACRIT3).
