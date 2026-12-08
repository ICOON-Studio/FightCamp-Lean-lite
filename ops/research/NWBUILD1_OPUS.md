# NWBUILD1 - OPUS proposal: builds (five attributes, arts as weapons, two trees per art, signatures) + the Gauntlet map

Seat: NWBUILD1_OPUS (design, blind to the other seats). Task: ops/research/TASK_NWBUILD1_DESIGN.md. No code. Nothing here is probed.
Read for the game as built: CRITIC_PACK "Added S608" + "Added S609", docs/ARTS_SCOPE_S601.md, docs/DEADTURN2_RESULT.md, and the
engine formulas in proto/mmaduel/engine (effects.mjs strikeScore / controlScore / contest, state.mjs mod2, content_v17.json, rules_v14.json).
Scored on DEPTH only (owner S596: no fun score before it is played).

## 0. The idea in five lines
1. Five attributes (POWER, SPEED, CRAFT, ENGINE, CHIN), grades 1-10, a point a level. They replace the eight 1-5 stats the engine reads today
   by a fixed mapping, so the four LIVE fighters are just four starting builds and the duel rules do not change.
2. Each ART is a "weapon": it has a main and a second attribute; every card of the art gets one SCALE number (-2..+3) from them, added
   to the card's one LEAD number (hit, damage, control or block). One number on the card, never a formula on screen.
3. Each art has two trees of 10 nodes + 1 ultimate; mastery points come from using that art in bouts; 12 points, so you finish one tree
   and dip the other, never both.
4. SIGNATURES = the active abilities: two equipped, outside the deck, a cooldown in your own turns, seen by both men as a countdown.
5. The Gauntlet becomes a three-act map (Local, National, Overseas) with branching stops; the build is made DURING the run and
   resets after it (roguelite), only unlocks carry between runs.

## 1. What New World does (facts, own words, with sources)
| Fact | Source |
|---|---|
| Five attributes: Strength, Dexterity, Intelligence, Focus, Constitution; each starts at 5 and cannot go under 5; points come with levels | newworld.com, "Character Progression" (opened 9 Dec 2026) |
| Gains soft-capped (diminishing returns from 100, soft cap ~195); gear can push past it | same page |
| Strength powers heavy melee (war hammer, great axe scale on Strength alone); Dexterity bows, muskets, some melee; Intelligence magic; Focus mana recovery + the healing staff; Constitution the health pool | same page; Fextralife "Strength", "Intelligence" |
| Most weapons scale on a main attribute and a second one (e.g. spear mostly Dexterity, a bit of Strength; sword / hatchet / spear take Strength as the second) | newworld.fandom.com, u4gm guide (search summaries; split values differ by patch) |
| A bonus at every 50 points of an attribute (50, 100, 150, 200, 250, 300): e.g. Constitution adds less crit damage taken at 150, armour at 200, damage cut at full health at 250 | gamepur, DualShockers, WePC, Game8 (guides disagree on the exact values per patch) |
| Weapon mastery: earned by beating enemies with the weapon; one point a level, cap level 20; two trees per weapon, 19 nodes each (38), so you cannot take everything; actives, passives and bonuses in each tree; ultimates (mostly passives) at the bottom | newworld.com; Fextralife "Weapon Skills"; Icy Veins spear / war hammer pages |
| Active abilities have cooldowns in seconds (examples ~20 s) | Fextralife, Icy Veins (search summaries) |
| Three active abilities per weapon, two weapons carried | [memory, not confirmed by a page opened this session] |
| Respec: attributes free early, then a coin fee rising with level; weapon trees free until mastery 10, then a small Azoth fee | WePC, DualShockers, mein-mmo (launch-era guides; later patches cut the fees) |
| Armour weight: the total of what you wear sets light / medium / heavy load (<13, 13-23, 23+); light = more damage + a roll, medium = less of both + a short hop, heavy = most protection, only a small step | Fextralife "Weight", Gfinity, studioloot (bonus % differ by patch) |

What we take: five attributes with a floor; scaling as "main + some of a second"; threshold bonuses; mastery earned by use, two trees,
can't have it all; actives with cooldowns in limited slots; passive ultimates; cheap early respec; a load that trades offence for safety.
What we do NOT take: real-time cooldowns, gear stats, crit chance as a threshold bonus (our LOCK1A finding: stacked crit bonuses decided
bouts - every bonus below stays OFF the crit), names.

## 2. ATTRIBUTES
### 2.1 The five
| Attribute | NW cousin | What it does in the duel | Engine stats it replaces |
|---|---|---|---|
| **POWER** | Strength | strike damage; takedown and clinch force | power; half of wrestling |
| **SPEED** | Dexterity | strike hit score; evade / parry answers | speed, accuracy |
| **CRAFT** | Intelligence (the "technique" weapons) | ground control, sweeps, submissions, escapes, chain wrestling | grappling; half of wrestling |
| **ENGINE** | Focus (resource recovery) | breath: max, recovery, gassed line | cardio |
| **CHIN** | Constitution | head / body / leg health; resisting rattled; submission defence; block answers | defense (blocks), composure |

**No attribute buys Reads.** Reading is the thinking lever (the Read premium gate >= 8). If points could buy Reads, the build would
replace the player's head. Reads stay earned in the fight (Study Him, landing, stops) exactly as today.

### 2.2 Grades, points, caps
- Grade 1-10 on each. Every fighter starts at **3** in each (floor, cannot go below - NW's floor of 5).
- His ART adds a fixed **+4 main / +2 second** (the identity, cannot be moved). The player places **6** more at creation. Start total = 15 + 6 + 6 = **27**.
- **+1 point a level.** Levels: +1 a bout won, +1 for a stoppage win (KO / TKO / SUB) once per act, +2 for an act champion. A full
  Gauntlet run gives about 10-12 levels. **Level cap 15** (14 points) -> top total 41.
- **Cap 10** per attribute. **Soft cap**: a point above 8 costs 2 (NW's diminishing returns). So 10 in one attribute costs 2+2+2+2... a
  maxed specialist pays for it in the other four.
- Mapping to today's engine stats (so nothing in the rules moves): engine stat = round(grade / 2), min 1. The four LIVE fighters are
  re-expressed as level-1 builds: e.g. Pressure Boxer = POWER 8, SPEED 8, CRAFT 3, ENGINE 6, CHIN 6. **Regression gate R0:** the four
  re-expressed builds give the LIVE instrument results within +-1.5 points on every gate.

### 2.3 Threshold bonuses (at 5, 8, 10; all rules, never crit)
Three steps each (NW's bonus every 50 points, three not six). Each is one visible rule with an icon on the fighter sheet.
| | 5 | 8 | 10 |
|---|---|---|---|
| POWER | **Heavy hands**: the first strike that lands each turn +1 damage | **Wobble**: a head hit of 4+ rattles him | **Finisher**: power cards cost 1 less Momentum (min 1) |
| SPEED | **Quick start**: the first card on your strip +1 hit | **Slip and go**: after a FULL evade you may step one range free | **Initiative**: you open rounds 2 and 3 |
| CRAFT | **Scrambler**: escapes and stand-ups cost 1 less breath | **Chain**: after a failed takedown, your next grapple this turn +1 control | **Trapper**: your submissions add +1 progress when he is gassed |
| ENGINE | **Deep lungs**: +1 max breath | **Second breath**: +1 breath back on any turn you took no clean hit | **Second wind**: once a bout, at gassed, get 4 breath back (no card) |
| CHIN | **Iron head**: +1 head health | **Shake it off**: rattled lasts one turn less | **Granite**: +1 head, +1 body, +1 legs, and the first knockdown of a bout leaves you with 1 more breath |

Scaling between thresholds (smooth, small): CHIN +1 head health per 2 grades above 5 (on top of thresholds); ENGINE +1 recovery per
2 grades above 6 (capped by the existing recCap). These are the only "per point" numbers outside card scaling.

Why ENGINE matters here: DEADTURN2 says the no-attack turns left on TEST 1.8 are mostly BREATH (tired at MID with a hand of answers).
ENGINE is a build answer to that problem - and its risk (section 8): it can become the must-have attribute. The gate in section 5.3 checks it.

## 3. ARTS AS WEAPONS (main / second attribute, card scaling)
### 3.1 Pairs (main first)
| Art | Main | Second | Lead number of most of its cards |
|---|---|---|---|
| Boxing | SPEED | POWER | punches: hit (jab, straights) or damage (hooks, uppercuts) |
| Dutch kickboxing | POWER | ENGINE | kicks: damage |
| Muay thai | POWER | CHIN | knees / elbows / clinch: damage; clinch: control |
| Karate | SPEED | ENGINE | blitz strikes: hit |
| Taekwondo | SPEED | POWER | kicks: hit |
| Freestyle / folkstyle wrestling | CRAFT | POWER | takedowns, rides: control |
| Greco-roman | POWER | CRAFT | clinch throws: control |
| Judo | CRAFT | POWER | trips / throws: control |
| Sambo | POWER | CRAFT | throws + leg locks: control |
| BJJ | CRAFT | CHIN | sweeps, passes, submissions: control |
| Boxing-style answers (parry, slip) | SPEED | CHIN | answer strength |
| Block answers (check kick, high guard, cover) | CHIN | POWER | block |
| Sprawl, whizzer | CRAFT | POWER | answer strength |
(The other arts of ARTS_SCOPE's fourteen take a pair from this table's logic when they get decks; the order is not decided here.)

### 3.2 The formula
- **S = main grade + second grade / 2** (1.5 .. 15).
- **SCALE = -2 if S < 3; -1 if 3-5.5; 0 if 6-8.5; +1 if 9-11.5; +2 if 12-14.5; +3 at 15.**
- SCALE is added to the card's ONE lead number. Damage scaling is capped at +2 (a 10/10 can't push a cross to 6).
- Breath cost does not scale with grades (only ENGINE thresholds touch breath), so the card's price stays readable.
- The card face shows the final number and a small chip "+1 SPEED/POWER" on hover (our own tooltip, numbers first, S596).
- An art's card used by a fighter of another art still scales on ITS art's pair - so a boxer with a takedown pays for low CRAFT.

### 3.3 Three worked cards (numbers from content_v17.json)
| Card (today) | Build | S | SCALE | Result |
|---|---|---|---|---|
| **Jab** (Boxing, lead = hit): 1 point, 1 breath, 2 dmg, hit +1 | SPEED 9, POWER 6 | 9 + 3 = 12 | +2 | hit +3, 2 dmg |
| same Jab | a grappler: SPEED 4, POWER 5 | 4 + 2.5 = 6.5 | 0 | hit +1, 2 dmg (the card is plain, not useless) |
| **Low Kick** (Kickboxing, lead = damage): 1 point, 2 breath, 3 dmg, legs | POWER 8, ENGINE 7 | 8 + 3.5 = 11.5 | +1 | 4 dmg to the legs |
| **Single Leg** (Wrestling, lead = control): 2 points, 3 breath, control 2 v Sprawl | CRAFT 10, POWER 6 | 10 + 3 = 13 | +2 | control 4: a Sprawl at strength 2 needs its own +2 to stop it fully (contest: margin >= 2 full) |
| **Parry** answer (lead = strength 2) | SPEED 7, CHIN 4 | 7 + 2 = 9 | +1 | strength 3 |
Where today a hit score is accuracy + mod2(speed), the new hit score is 4 + SCALE + card hit bonus (4 = today's accurate boxer at SCALE 0;
R0 tunes this one constant).

## 4. SKILL TREES (two per art)
### 4.1 Shape
- Mastery per art, levels 0-12; **one point a level**. Mastery XP: +1 a bout in which you played 4+ of the art's cards, +1 more if one of
  them ended the bout; max 2 a bout (cap of the loop). A run gives a main art ~10-12, a second art ~4-6.
- Each tree: **10 nodes + 1 ultimate** in 5 rows of 2. Row n opens at 2(n-1) points spent IN THAT TREE (0/2/4/6/8); the ultimate needs
  8 in the tree. 12 points = one full tree + 1-2 in the other, or two half trees (no ultimate). NW's "can't take it all", made small.
- Node kinds: **CARD** (a new card goes into the run's card pool and the deck, deck cap 20); **STAMP** (a family upgrade: every hook +1,
  the Inscryption finding we measured: Heavy hands +1 on six cards passed where one card failed); **RULE** (a passive); **SIGNATURE**
  (unlocks an ability for the slots, section 5). Every node text is one line.
- Two arts carried (NW's two weapons): a MAIN art (up to 12 of its cards in the deck) and a SECOND art (up to 6). The deck is still
  15-20: basics + main + second.

### 4.2 Boxing drawn fully
\`\`\`
BOXING
 PRESSURE (walk him down, close range)            COUNTER (make him miss, make him pay)
 row 1 (0 pts)                                    row 1 (0 pts)
  [CARD] Step-In Jab: step to the next range        [CARD] Pull Counter: answer v straight punches; FULL =
         and jab in one card, 1 pt, 2 breath               3 dmg back to the head
  [RULE] Walk Him Down: your first forward step     [STAMP] Parry family: parries answer BODY punches at
         each turn costs 1 less breath                      full strength (today -1)
 row 2 (2 pts)                                    row 2 (2 pts)
  [STAMP] Hooks: every hook +1 dmg if a punch       [RULE] Shoulder Roll: Basic Cover v punches soaks 1 more
          already landed this turn
  [SIGNATURE] BODY SIEGE (see 5)                    [SIGNATURE] CHECK HOOK (see 5)
 row 3 (4 pts)                                    row 3 (4 pts)
  [RULE] Cage Cutter: at the cage, your hooks can   [STAMP] Slips: a FULL slip makes his next card -1 hit
         only be parried or blocked, not evaded      [CARD] Pivot Out: step from CLOSE to MID, 0 pts, 1 breath,
  [CARD] Shovel Hook: CLOSE, body, 2 dmg; a 2nd             only after a FULL answer this turn
         body hit this turn makes him winded
 row 4 (6 pts)                                    row 4 (6 pts)
  [RULE] Long Chain: Combo chain max 4 (was 3)      [RULE] Make Him Miss: every FULL stop this round, +1
  [STAMP] Straights: jab and cross +1 hit after             breath back at the end of your next turn (max 2)
          you stepped in this turn                  [STAMP] Counters: every counter that lands +1 dmg
 row 5 (8 pts)                                    row 5 (8 pts)
  [SIGNATURE] FLURRY (see 5)                        [SIGNATURE] RING GENERAL (see 5)
  [RULE] Body Work: each body hit that lands         [RULE] Eyes Up: after a Read, your answer card is +1
         costs him 1 breath next turn (max 2/turn)          strength (the sure stop is unchanged)
 ULTIMATE (8 in tree): RELENTLESS - every turn      ULTIMATE (8 in tree): PUNISHER - after a FULL answer, the
  you end at CLOSE having landed, he gets 1 breath   first punch of your next turn costs 0 points (not 0
  less back next turn (does not stack)               breath); once per turn
\`\`\`
Other arts, tree names only (filled when the art gets its deck): Kickboxing **Chopper** / **Rangefinder**; Muay thai **Clinch Lord** /
**Teep Wall**; Wrestling **Shooter** / **Rider**; BJJ **Guard Player** / **Top Pressure**; Judo **Trips** / **Grips**; Sambo **Throws** /
**Leglocks**; Karate **Blitz** / **Distance**.

## 5. SIGNATURES (the active abilities)
- What it is in a turn-based card duel: a card that is **never in the deck**; it sits in a **signature bar** beside the hand, always
  available when its **cooldown** is 0. Playing it costs strip points and breath like a card and takes a strip place. Cooldown counts
  YOUR turns. **Two slots** (one per carried art at most); NW's three-per-weapon is too many for a 3-place strip. **One signature a turn.**
- On his side it shows as a ? like any card (ATTACK / STRIKE / GRAPPLE tells unchanged) - but both men see the other's signature bar and
  its countdown ring (the Wildfrost countdown from ARTS_SCOPE): "his Body Siege is ready" is information to Read on. This feeds the
  thinking lever instead of replacing it.
- Never draws, discards or swaps cards: DEADTURN2 arm 2 showed a hand swap broke the fighters' identity (BJJ 56-61%).
- Worked examples:
| Signature | Tree | Cost | Cooldown | Effect |
|---|---|---|---|---|
| **BODY SIEGE** | Boxing Pressure | 2 pts, 3 breath | 3 turns | MID or CLOSE: three body punches of 2 dmg; one answer stops only the first one |
| **FLURRY** | Boxing Pressure | 3 pts, 4 breath | 4 turns | CLOSE: four head punches of 1 dmg (+POWER threshold applies to the first); each landed adds a combo link |
| **CHECK HOOK** | Boxing Counter | 0 pts (it is an answer) | 3 turns | played as your one answer on his turn v a punch or a forward step at CLOSE: on FULL, 3 dmg head + you go to MID |
| **RING GENERAL** | Boxing Counter | 1 pt, 1 breath | 4 turns | this turn and his next, his steps cost +1 breath and he cannot reach CLOSE except by a takedown |
| **SPLIT SHIN** (Kickboxing Chopper) | | 1 pt, 2 breath | 3 turns | low kick that cannot be checked by a basic block; +1 Chop if it lands |
| **BLAST DOUBLE** (Wrestling Shooter) | | 2 pts, 4 breath | 4 turns | double leg from LONG (one range further than the card) |
| **HIP BUMP SWEEP** (BJJ Guard Player) | | 1 pt, 2 breath | 3 turns | from closed guard bottom: sweep, control 3; on success +1 submission threat |
- Ultimates are passives (as in NW), never a third signature.

## 6. WEIGHT LOAD (NW's armour weight, ours = the weigh-in)
At every bout stop the player picks how he made weight - a real MMA choice, the same trade as light / medium / heavy load:
| Load | Gives | Costs |
|---|---|---|
| **Hard cut** (light) | steps cost 1 less breath; the first card each turn +1 hit | -2 body health; start the bout with 1 less breath |
| **Natural** (medium) | nothing | nothing |
| **Rehydrated big** (heavy) | +1 damage on the first strike each turn; +1 control on takedowns; +2 body health | steps cost 1 more breath; evades -1 strength |
Shown on the tale of the tape. Cut first if it buries the player (section 8).

## 7. BUILDS (three examples) + balance + respec
| Build | Arts | Level-12 spread (P/S/Cr/E/Ch) | Trees | Signatures | Cards it picks | Weakness it keeps |
|---|---|---|---|---|---|---|
| **Sprawl and Brawl** | Boxing main, Wrestling second | 7 / 9 / 6 / 7 / 5 (soft cap paid on SPEED 9) | Boxing Counter full + Pressure row 1-2; Wrestling Rider 4 | Check Hook, Body Siege | jabs, crosses, pull counter, sprawls x3, whizzer | off his back he has nothing (CRAFT 6, no BJJ card); CHIN 5 = a hook puncher can stop him |
| **Leg-kick Grinder** | Kickboxing main, Judo second | 9 / 4 / 6 / 8 / 5 | Chopper full + ultimate; Judo Trips 4 | Split Shin, (Judo) Ouchi trip | low kicks x3, teeps, check kick, two trips | SPEED 4: a boxer's straights beat his kicks at MID; ENGINE 8 still dies v a wrestler who chains |
| **Guard Hunter** | BJJ main, Boxing second | 3 / 5 / 10 / 6 / 8 (soft cap paid on CRAFT) | Guard Player full + ultimate; Boxing Pressure 2 | Hip Bump Sweep, Body Siege (no: one per art - so Step-In Jab card instead) | pull guard, sweeps, armbar, triangle, step-in jab | POWER 3: cannot finish standing; a sprawl-and-strike build keeps him up and wins the judges |

How one build cannot beat all:
1. **Rock-paper-scissors by attribute**: SPEED beats POWER-strikers at MID (hit before damage), POWER beats CRAFT standing (takedown
   control v sprawl), CRAFT beats SPEED on the ground, ENGINE beats everyone late, CHIN beats POWER. Each threshold row is checked
   against this cycle.
2. **Budget**: 41 points max, cap 10, soft cap from 8: at best two attributes at 9-10 and three at 5-7; there is always a 4-5 somewhere.
3. **Opponents have the same budget** at the same map depth (built by archetype from the same tables), so the edge is allocation and play.
4. **The fighter's gap stays** (ARTS_SCOPE: a gap is stamina or a missing card, never a few % of hit): the main art's +4/+2 cannot be
   respecced; a BJJ fighter's boxing cards are capped at 6 in the deck.
5. **Instrument gates (new, on top of the 10 release gates)**:
   - B1: the four starting builds + 12 archetype builds at level 1, 6 and 12: each 45-55% v the field.
   - B2: **grid SEARCH over spreads** (our rule S600: bars must search): every spread in steps of 1 at level 12, best spread v the
     field <= 58%. Same search for signature pairs.
   - B3: **level gap**: +3 levels gives 60-70% (it must matter), +6 gives <= 80% (it must not decide).
   - B4: **every attribute earns**: the marginal win % of +1 grade in each attribute within a factor 2 of the others (catches ENGINE).
   - B5: **thinking premium** (LOOKAHEAD v GREEDY with Reads) stays >= 8 at equal levels and >= 5 at a 3-level gap.
   - B6: best fixed plan including "fire the signature when ready" <= 60% every deck.
   - B7: dead turns: no-attack turns not above TEST 1.8's 9.4% (+1).

Respec: attributes free during Act 1 and at any Coach stop for 100 purse after; mastery points free at any Gym stop; the art's
+4/+2 and the level never respec. Loadout (signatures, weigh-in) free before every bout.

## 8. THE GAUNTLET MAP
### 8.1 Shape
Three acts, each a map of 5-6 rows of stops with branches (two or three paths, crossing), ending in a champion. About 12-14 stops a
run, 8-10 of them bouts (today's 8 bouts stay the spine). Carried damage: a bout leaves **WEAR** (-1 on the zone you lost most, until a
Rest stop) - this is what makes Rest a real stop.

### 8.2 The acts (each with its own fighters and one rules twist)
| Act | Place | Fighters | Rules twist |
|---|---|---|---|
| 1 LOCAL | club smoker, regional amateur show | amateurs, one art each, level 1-5 | amateur rules: 3 x 3-min shown as 3 rounds, no elbows, a standing count after a knockdown |
| 2 NATIONAL | national tournament (two bouts back to back with no Rest between), a pro debut card | two-art fighters, level 5-10 | tournament: WEAR is doubled across the pair; one judge scores grappling higher |
| 3 OVERSEAS | a stadium card abroad (muay thai rules night), a grappling-heavy card (sambo night), a big promotion's prelim | specialists of the local art, level 9-14 | each card its ruleset: muay thai night = clinch knees score double, no takedowns; sambo night = leg locks legal from the first round, throws score; the prelim = full MMA |
(Organisations and tournaments real, fighters fictional - product rule.)

### 8.3 Kinds of stops and what they give
| Stop | Icon | What happens | Gains |
|---|---|---|---|
| **Bout** | gloves | an ordinary opponent of the act | 1 level; card pick 1 of 3; mastery XP (section 4.1) |
| **Tough fighter** | red gloves | +2 levels above the act, shows his build before you choose the path | 1 level + 1 extra attribute point; a RARE card pick; +1 mastery |
| **Gym** | dumbbell | train | choose: +1 mastery point in an art, or respec mastery free, or STAMP one card family for this run |
| **Coach / shop** | towel | spend purse | buy a card, remove a card, respec attributes (100), buy a signature unlock you already have the node for at half its row cost |
| **Sparring** | headgear | a no-stakes bout v a named style | mastery XP x2 for the art you use; no level; 1-in-3 chance of 1 WEAR |
| **Rest** | bed | | removes all WEAR; or +1 max breath for the next bout |
| **Scout** | notebook | | see the next champion's signatures and his top 3 cards (a Read for the whole act) |
| **Champion** | belt | the act boss, a fixed level | 2 levels; a belt (unlocks the next act's rules); an ULTIMATE requirement waived to 6 points for one tree |

### 8.4 One map sketch (Act 2, National)
\`\`\`
        [CHAMPION: national final - BJJ + Muay thai, level 10]
              /                    \
        [Rest]                  [Scout]
          |    \              /     |
      [Bout]   [Tough: sambo]    [Coach]
          \       /     \          /
          [Gym]          [Bout x2 tournament pair]
            |    \        /     |
        [Bout]   [Sparring]   [Bout]
              \      |       /
              [ start: from the Act 1 belt ]
\`\`\`
A short safe path (Bout, Gym, Bout, Rest, Champion) and a greedy path (Tough, tournament pair, Coach, Champion) - the greedy one gives
~3 more points and a rare card but arrives with WEAR and no Rest.

## 9. WHAT THE PLAYER SEES
- **Build screen** (between stops, a decision scene - S544): the fighter painting in the middle, five bars around him with the
  threshold marks at 5 / 8 / 10, the unspent points pulsing; pressing + on a bar shows three of his own cards change live ("Jab hit +2 ->
  +3", NEW on a threshold reached). Little text; numbers first; our own tooltips.
- **Tree screen**: two painted columns per art side by side, nodes as small cards (painting + one line), locked rows dim, the ultimate at
  the bottom; a mastery bar on top per art. Tab between the main and second art.
- **Loadout strip** before a bout: two signature slots, the weigh-in choice (three cards), the deck count.
- **Map**: the act as a painted route, the icons above, the path you took drawn; hover a Tough fighter shows his build; WEAR shown on
  your portrait in the corner.
- **In the bout**: the signature bar under each fighter's panel with the countdown ring; threshold icons on the fighter panel (hover
  = the rule).
- No pop-up for "what changed": after a level, the build screen IS the page you land on (S545).

## 10. Feedback loops (and their caps)
| Loop | Feeds back? | Cap | One-rep trial before the probe |
|---|---|---|---|
| win -> level -> point -> stronger -> more wins | yes | opponents at the same depth share the budget; level cap 15; grade cap 10; soft cap from 8; B3 (gap +3 <= 70%) | 50 bouts at level gaps 0/3/6 |
| art cards used -> mastery -> better art cards -> art used more | yes | mastery cap 12; max 2 XP a bout; second art max 6 cards | one run of 10 bouts, count mastery per art |
| signature -> damage -> Momentum -> power cards -> more damage | yes | cooldown 3-4 turns; one a turn; Momentum max 3; Finisher threshold min 1 | 50 bouts, signatures fired per bout (target 2-4) |
| ENGINE -> breath -> more attacks -> more wins -> more ENGINE | yes | soft cap; B4 factor-2 gate | marginal +1 grade per attribute, 400 bouts |
| greedy path -> more points -> harder stops cleared -> more points | yes | WEAR, no Rest on the greedy path, champion at a fixed level | 20 simulated runs, safe v greedy path win rate of the act |
| bout lost -> run over | no (ends) | - | - |
| WEAR -> lose more -> more WEAR | yes (bad spiral) | WEAR max 1 per zone; Rest clears all; at least one Rest per act on every path | 20 runs, how many die with 3 WEAR |

## 11. RISKS and what I cut first
1. **Points swamp the Read.** If SCALE +3 on a hit beats what a Read gives, the build replaces thinking. Guard: B5; SCALE max +3, damage max +2.
2. **ENGINE is the must-have** (breath is today's bottleneck). Guard: B4; if it fails, ENGINE thresholds lose the 8 step.
3. **Mirror builds**: everyone at SPEED/POWER 9. Guard: B2 grid search; the RPS cycle; per-art identity +4/+2.
4. **Numbers bury him**: five bars, three thresholds each, 20 nodes per art, two signatures, a weigh-in. The card shows final numbers only;
   the build screen shows his cards changing, not formulas.
5. **Balance target moves**: every build combo makes the 10 gates a family of gates. Hence the build RESETS per run (only unlocks carry),
   and the opponents are generated from the same tables.
6. **Engine work**: the scale-up port must route every stat read through one function (attribute -> engine stat / SCALE); otherwise
   changes spread through effects.mjs.
**Cut order** if it is too much: (1) the weigh-in load, (2) per-card pairs (one pair per art only), (3) the second signature slot,
(4) the 10 threshold - keep 5 and 8, (5) the second carried art in Act 1.

## 12. DEPTH score (own): 7 / 10
Why 7: the attributes connect to real levers the instrument already measures (hit, damage, control, breath, health), the trees are
mostly family stamps and cards (the kinds that passed our probes), signatures add a visible countdown that feeds the Read, and the map
makes route choice a trade (points v WEAR). Why not higher: none of it is probed; the RPS cycle is asserted, not measured; threshold
values are first guesses; the map has no economy numbers for purse.
To reach 10:
1. Probe R0 + B1-B7 on the instrument with the four fighters as builds; publish the grid-search best spread.
2. Measure the RPS cycle: each attribute's win % v each other attribute-heavy build; adjust the thresholds until the cycle holds both ways.
3. Give every node a measured value (win % of taking it v the next node in its row) so no row has a dead node (rows within 3 points).
4. Purse numbers for the Coach (income per stop, prices) from a 20-run simulation, aiming at 2-3 meaningful buys an act.
5. Two fresh critics, one code-checked, on depth (the S534 order: greybox probe first).
6. A signature design pass per art so each art has one signature that answers its own gap (BJJ: a stand-up threat; Boxer: an anti-takedown pivot).

NWBUILD1 OPUS DONE
