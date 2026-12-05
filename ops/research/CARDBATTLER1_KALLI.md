# CARDBATTLER1_KALLI - Kalli answer (seat queue SQ371)

Brief: research/TASK_CARDBATTLER1_KALLI.md
Sent: 2026-12-05 15:01 | collected: 2026-12-05 15:40 by Tools/seat_queue.py (the 30-min reconcile)
Verify the sources before using it.

---

On it. I'm starting part B now: every art as a deck, the shared states they all need, and the career path. I'll open the real rulebooks for each art and the card battlers' own pages, then paste the full answer here in parts.

**PART 1 of 4. CARDBATTLER1, Part B: every art as a deck, and the progression (S601)**

**Sources and labels.** DOCUMENTED means I opened the page this session. [snippet] means I only saw a search excerpt. [memory] means I didn't open anything. INFERENCE means it's my own design reasoning. Every new number is untested. NOT COMPUTED means nothing has been measured or simulated. The card names are ours; I copied no card text.

**Card-battler pages opened (Steam store pages, 5 Dec 2026).** I took these lessons from each, and didn't redo the seven games we'd already studied:
- **Yi Xian.** Each character picks a "sub-profession" with its own set of cards, and each breakthrough offers a choice of gifts. For us: a main art plus a supporting art. ([store](https://store.steampowered.com/app/1948800/))
- **Traveler of Wuxia.** Players find hidden combos between cards, learn moves from teammates, and keep something after death. For us: cross-art signature combos you discover, and learning from sparring partners. ([store](https://store.steampowered.com/app/2088160/))
- **Esports Godfather.** The coach trains players, builds their tactic decks, and works around "version" changes that swap equipment and pace. For us: the ruleset card, and a coach-gated deck. ([store](https://store.steampowered.com/app/1278540/))
- **Griftlands.** You build "two decks simultaneously, balancing the tradeoffs." For us: striking and grappling as two families that compete for one hand. ([store](https://store.steampowered.com/app/601840/))
- **Wildfrost.** A visible countdown shows when each card will act. For us: grappling holds and pin clocks the opponent can read. ([store](https://store.steampowered.com/app/1811990/))
- **Monster Train.** Three stacked battlegrounds, a primary plus a supporting clan, and clan levels that unlock cards. For us: positions as zones, and two arts per fighter. ([store](https://store.steampowered.com/app/1102190/))
- **Dicey Dungeons.** Each class bends one core rule; the Inventor, for example, destroys his gear after each fight. For us: each art bends exactly one rule. ([store](https://store.steampowered.com/app/861540/))

**The big idea (INFERENCE).** An art is a deck. A sport is a RULESET card: what's legal, how the judges count, and what ends the bout. The same boxer and the same wrestler give a different bout under boxing, kickboxing or MMA rules. That's how all the arts meet later in MMA without a separate game for each one.

**Two shared "crit hubs".** These come from our earlier lesson: one resource you build and then cash in.
- **OPENINGS** (striking): set-ups placed on him, up to 3, cashed for a sure crit. This is the already-proposed "The Opening".
- **CONTROL** (grappling): a single tug-of-war bar shared between the two fighters, running from 3 on his side to 3 on yours.

Each art adds one twist on top. A same-kind effect always replaces the old one and never stacks.

### 1. Every art as a deck

#### 1.1 Boxing

**Rules (DOCUMENTED):**
- Amateur: five judges score each round 10-point must. The criteria are ranked: clean scoring blows first, then technical and tactical superiority, then competitiveness. The minimum losing score is 7. ([World Boxing rules Nov 2024](https://worldboxing.org/wp-content/uploads/2026/08/World-Boxing-Competition-Rules-Nov-2024-Approved-4.pdf), seen through the [French copy](https://boxingcanada.org/wp-content/uploads/2025/04/World-Boxing-Competition-Rules-Nov-2024-Approved-fr.pdf) and the [JudgeMate guide](https://www.judgemate.com/en/guides/how-boxing-is-scored))
- Pro: a knockdown round is 10-8, and two knockdowns make 10-7. Decisions are unanimous, split or majority. ([WBO rule summary](https://opensourcesports.io/rules/boxing-wbo/scoring-10-point-must-system))
- A bout is won by KO, stoppage or the cards.

| Card | Stamina | What it does (untested) | Range |
|---|---|---|---|
| Jab | 1 | Landed = +1 Opening | Long/Mid |
| Stiff Jab | 1 | Pushes him back 1 tile | Long |
| Body Jab | 1 | Body damage; his guard −1 | Mid |
| Cross | 2 | Main scorer | Mid |
| Lead Hook | 2 | High crit when he slips outside | Close |
| Check Hook | 2 | Counter as he steps in; you pivot 1 tile | Close |
| Uppercut | 2 | Beats a man who rolls or ducks | Close |
| Overhand | 3 | Heavy; a miss hands over the lead | Mid |
| Feint | 1 | Shows a fake tell; a wrong answer from him = +1 Opening | Any |

- **Only boxing has (INFERENCE): THE COUNTER WINDOW.** Boxing is the only art whose defence is mainly head movement. A slip or roll that makes him miss opens a free counter. This is the already-proposed "Make Him Pay".
- **Build and cash:** OPENINGS, at most 3, cashed for a sure crit.
- **Beats:** point karate and taekwondo at Mid and Close, because they have no head movement.
- **Beaten by:** kickers at Long (leg damage) and wrestlers (he has no Sprawl until he cross-trains).

#### 1.2 Kickboxing (WAKO)

**Rules (DOCUMENTED):** in full contact, each fighter "is obliged to deliver a minimum of 6 kicks per round", 18 per fight, and a kick counter reports after every round. ([WAKO Full Contact rules, Art. 6](https://wakousa.org/wp-content/uploads/2025/05/Full-Contact-Rules.pdf)) Other points [memory]: 10-point must, and K-1 rules allow one knee from a short hold.

| Card | Stamina | What it does | Range |
|---|---|---|---|
| Low Kick | 2 | +1 LEG mark on his lead leg | Mid |
| Body Kick | 2 | Body damage | Mid/Long |
| Head Kick | 3 | Big crit; a miss = you're off-balance for 1 exchange | Long |
| Teep | 1 | Pushes him 2 tiles | Long |
| Switch Kick | 2 | Shows only as "a step" before it lands | Mid |
| Hands-to-Legs | 1 | The next kick in this combination costs 1 less | Mid |
| Knee | 2 | K-1 rules only, from a 1-exchange hold | Close |

- **Only kickboxing has: THE KICK QUOTA.** Under the kickboxing ruleset, a fighter who throws fewer than 2 kicks in a round loses a point. This is untested; the real figure is 6 per round, scaled down to our 10 exchanges. It goes straight at our "tired house fighter throws lone jabs" problem.
- **Build and cash:** LEG, 0 to 3 marks, replacing and never stacking. At 2, his Step Back costs +1. Cashed at 3 as "Dead Leg": he can't step forward next exchange. The marks fade by 1 every round.
- **Beats:** the pure boxer at Long.
- **Beaten by:** the Muay Thai clinch, and kick-catchers (sanda, wrestlers).

#### 1.3 Muay Thai (IFMA)

**Rules (DOCUMENTED):**
- One score for each punch, kick, knee or elbow that lands with force and isn't blocked.
- A margin of 7 or fewer is 10-9, 8 to 14 is 10-8, and 15 to 21 is 10-7. On equal counts, the more forceful fighter wins the round.
- Throws without strikes don't score. The clinch is legal until the referee breaks it.

([IFMA rules v3.057, Rule 29](https://muaythai.sport/wp-content/uploads/2026/05/IFMA-Rules-and-Regulations-v3.057_110526.pdf), [IFMA coach's guide](https://muaythai.sport/about-muaythai/muaythai-rules/a-coach-and-managers-guide/))

| Card | Stamina | What it does | Range |
|---|---|---|---|
| Teep | 1 | Pushes him 2 tiles; stops a rush | Long |
| Round Kick | 2 | Scores even into his arms if heavy (IFMA: force that moves the target counts) | Mid |
| Elbow | 2 | Cut chance; short | Close |
| Plum Grab | 2 | Enters TIE-UP with inside position | Close |
| Clinch Knee | 2 | Full damage only with inside position | Tie-up |
| Off-Balance Dump | 2 | He falls; his guard goes to 0; no score under IFMA | Tie-up |
| Check (answer) | 1 | Blocks a low kick with no LEG mark | Mid |
| Kick Catch (answer) | 1 | Catches a body kick; you may sweep | Mid |

- **Only Muay Thai has: INSIDE POSITION.** In the tie-up, the man with inside position lands knees at full damage and the other only at half. A "swim" card (cost 1) swaps it.
- **Build and cash:** CONTROL, which in this deck only moves inside the tie-up. Knees cash it.
- **Beats:** kickboxers and boxers at Close.
- **Beaten by:** wrestlers in MMA (the clinch becomes a takedown), and the sanda thrower.

#### 1.4 Karate: point (WKF) and full contact (Kyokushin)

**Point rules (DOCUMENTED):**
- Yuko (1) for a punch or strike, waza-ari (2) for a kick to the body, ippon (3) for a head kick or any score on a fallen opponent.
- A clear lead of 8 points ends the bout. On equal scores, SENSHU (the first unopposed point) wins.
- The referee restarts after every score.

([WKF 2026 Kumite rules](https://www.wkf.net/files/pdf/documents/WKF%202026%20Kumite%20Competition%20Rules%20MASTER%20COPY_V11.pdf))

**Full-contact rules (DOCUMENTED):**
- Hand or elbow attacks to the face or neck are fouls, though fakes to the face are allowed.
- A strike that downs him for under 3 seconds is waza-ari, and two waza-ari make ippon.
- Ippon itself is the longer knockdown [memory].

([Kyokushin All-Japan rules 2014](https://kyokushinkarate.news/en/kyokushin-rules/competition-rules-all-japan-fullcontact-karate-championship))

| Card | Stamina | What it does | Range |
|---|---|---|---|
| Reverse Punch | 1 | 1 point (point rules); body only (full contact) | Mid |
| Blitz Entry | 1 | Long to Close in one move, then one strike | Long |
| Body Kick | 2 | 2 points / body damage | Mid |
| Head Kick | 3 | 3 points / big crit | Long |
| Sweep-and-Punch | 2 | Sweep, then a punch on the fallen man = 3 points | Close |
| Counter Punch (answer) | 1 | Scores first if his attack is read | Mid |
| Low Kick (Kyokushin) | 2 | +1 LEG | Mid |
| Body Hammer (Kyokushin) | 2 | Two straight punches to the body | Close |

- **Only point karate has: CLEAN POINT, THEN RESET.** Under the point ruleset, any clean score stops the exchange, sends both men back to Long, and hands the lead to the man who was scored on. SENSHU decides ties.
- **Only Kyokushin has: NO HANDS TO THE HEAD.** Its hand cards only target the body. Its price is "Low Hands": Block High costs +1 for a Kyokushin fighter until he cross-trains boxing (INFERENCE).
- **Build and cash:**
  - Point karate builds ZANSHIN (0 to 2) by evading without being scored on. Cashed: his trade answer can't cancel your score.
  - Kyokushin uses body damage, which we already have.
- **Beats:** point karate beats slow hitters under point rules. Kyokushin beats point fighters by walking through them.
- **Beaten by:** point karate loses to anything full contact. Kyokushin loses to boxers once heads can be punched.

#### 1.5 Taekwondo (World Taekwondo)

**Rules (DOCUMENTED):**
- 1 point for a punch to the trunk, 2 for a trunk kick, 3 for a head kick. A turning kick is doubled: 4 to the body, 6 to the head.
- Every penalty (gam-jeom) gives the opponent 1 point.
- The match is best of three rounds. Five gam-jeom in a round loses that round, and so does a 12-point gap.

([WT rules in force 1 Nov 2026, Art. 12](https://www.taekwondobond.nl/wp-content/uploads/WT-Competition-Rules-and-Interpretation-November-1-2026.pdf), [WT 2026 update](https://assets.contentstack.io/v3/assets/blteb7d012fc7ebef7f/bltaab7d17182797b93/6998d47e63bcae0008910785/2026.01.30_WT_Kyorugi_Updates.pdf), [Arena Metrics summary](https://arenametrics.alskyline.com/rules/taekwondo))

| Card | Stamina | What it does | Range |
|---|---|---|---|
| Cut Kick | 1 | Front-leg check that stops his advance; +1 Chamber | Long |
| Round Kick | 2 | 2 points / body | Mid/Long |
| Head Kick | 3 | 3 points | Long |
| Spinning Back Kick | 3 | Points doubled; a miss = off-balance | Long |
| Axe Kick | 3 | Drops onto a head that leans forward | Mid |
| Trunk Punch | 1 | 1 point | Close |
| Fade (answer) | 1 | Step back 2 tiles; a counter-kick costs 1 less | Long |

- **Only taekwondo has: SPIN DOUBLES, and each round resets.** Turning kicks count double. Every round starts at 0–0, and you must win two rounds.
- **Build and cash:** CHAMBER (0 to 2). Cashed: your next kick shows him only "kick, height unknown". That gives the reader real information to work with.
- **Beats:** boxers and point karate at Long.
- **Beaten by:** low kicks to the standing leg, and clinch arts.

#### 1.6 Judo (IJF)

**Rules (DOCUMENTED):**
- Ippon ends the bout: a clean throw on the back, a 20-second hold-down, or a tap. A 10 to 19 second hold is waza-ari, and two waza-ari make ippon. The 2025 rules bring back yuko for a 5 to 9 second hold.
- Two shido are allowed; the third is hansoku-make, a loss.
- A tie goes to golden score, which only a technical score or hansoku-make can win.

([IJF Sport & Organisation Rules 2025](https://78884ca60822a34fb0e6-082b8fd5551e97bc65e327988b444396.ssl.cf3.rackcdn.com/up/2025/01/IJF_Sport_and_Organisation_Rul-1736180392.pdf), [IJF rule changes from 2022](https://78884ca60822a34fb0e6-082b8fd5551e97bc65e327988b444396.ssl.cf3.rackcdn.com/up/2023/02/IJF_SOR_ALL_changes_from_2022_-1675337168.pdf))

| Card | Stamina | What it does | Position |
|---|---|---|---|
| Sleeve Grip | 1 | +1 Grip | Tie-up |
| Lapel Grip | 1 | +1 Grip | Tie-up |
| Break Grip (answer) | 1 | Removes one of his Grips | Tie-up |
| Foot Sweep | 1 | Needs 1 Grip; scores if he steps | Tie-up |
| Hip Throw | 3 | Needs 2 Grips; ippon chance | Tie-up |
| Shoulder Throw | 3 | Needs 2 Grips; beats a man pushing forward | Tie-up |
| Hold-Down | 2 | Pin clock: 1/2/3 exchanges = yuko/waza-ari/ippon (scaled, untested) | Top |
| Strangle | 2 | Tap chance; from top or back | Top |
| Armlock | 2 | Tap chance | Top/Bottom |

- **Only judo has: THE GRIP FIGHT, AND IPPON ENDS IT AT ONCE.** No throw is allowed below 2 Grips. A fighter with no attack for 2 exchanges takes a shido.
- **Build and cash:** GRIPS, which is CONTROL renamed under a jacket ruleset.
- **Beats:** wrestlers under jacket rules.
- **Beaten by:** no-gi rules (grips are worth half), and strikers in MMA.

#### 1.7 Wrestling: freestyle, Greco-Roman (UWW) and folkstyle (NCAA)

**Rules (DOCUMENTED):**
- UWW: a fall wins. Technical superiority is 10 points in freestyle and 8 in Greco. Holds score 1, 2, 4 or 5, and holds that put the back toward the mat ("danger position") score most.
- Greco: grasping below the belt and using the legs are "strictly forbidden".
- Freestyle passivity: a passive wrestler who doesn't score in a 30-second activity period gives up 1 point.

([UWW rules as published by the Croatian federation, 2026](https://www.hhs.hr/wp-content/uploads/2026/01/International-Wrestling-Rules-With-modifications.pdf))

- NCAA: an escape is 1, and riding time is worth 1 point for one minute or more of net control time. A fall ends the match whatever the score. ([NCAA.com](https://www.ncaa.com/news/wrestling-men/article/2020-09-16/how-college-wrestling-match-scored))
  - [snippet] The NCAA takedown is worth 3. ([GoalUniform comparison](https://www.goaluniform.com/folkstyle-vs-freestyle-wrestling/))
  - [memory] Tech fall at a 15-point lead.

| Card | Stamina | What it does | Position |
|---|---|---|---|
| Level Change | 1 | Fake shot; if he blocks high, +1 Control | Mid |
| Underhook | 1 | Enters TIE-UP; +1 Control | Close |
| Single Leg | 2 | Takedown; you finish on Top (not Greco) | Mid/Close |
| Double Leg | 3 | Big takedown from Mid; a miss = he gets the lead and Top | Mid |
| Body Lock Throw | 3 | Greco core; 4–5 points; lands you on Top | Tie-up |
| Gut Wrench | 2 | Turns him: 2 points, repeatable (freestyle) | Top |
| Tilt | 2 | Near fall (folkstyle) | Top |
| Ride | 1 | Ride clock ticks; he loses 1 stamina | Top |
| Sprawl (answer) | 1 | Stops a leg attack | Mid/Close |
| Stand-Up (answer) | 1 | Escape from Bottom | Bottom |

- **Only wrestling has one deck with three rule twists, set by the ruleset card:**
  - Freestyle: EXPOSURE, where turning his back scores again and again.
  - Folkstyle: the RIDE CLOCK, where 3 net exchanges on top = 1 point (scaled, untested).
  - Greco: NO LEGS, so leg cards are illegal and throws pay double.
- **Build and cash:** CONTROL.
- **Beats:** boxers and kickers once he's at Close.
- **Beaten by:** BJJ off the back (submission), judo under jacket rules, and Muay Thai under Thai rules (no takedowns allowed).

**PART 2 of 4**

#### 1.8 Sambo: sport and combat (FIAS)

**Rules:**
- Both forms share the same throws and a 4-2-1 point scale. A throw is worth more if the thrower stays standing. (DOCUMENTED from GrapplerHQ's summary of the two FIAS rule books, [here](https://www.grapplerhq.com/grappling/combat-sambo/). I didn't open the [FIAS rule book](https://sambo.sport/upload/old_file/documents/FIAS/FIAS_Sambo_Rules_2015_EN.pdf) itself.)
- Total victory comes from a perfect throw (you stay up, he lands on his back), a tap, or an 8-point lead. A 20-second hold-down scores 4.
- Sport sambo: no chokes and no strikes, but leg locks are legal. Heel hooks are banned in both forms.
- Combat sambo adds strikes and chokes, with one minute allowed to finish a choke.
  - Women's combat bouts allow no head strikes at all (DOCUMENTED, same page).
  - [snippet, SportsMaze headline] Knockdowns score 4, and two end the bout.

| Card | Stamina | What it does | Position |
|---|---|---|---|
| Jacket Grip | 1 | +1 Grip | Tie-up |
| Leg Grab | 2 | Legal here (judo bans it [memory]) | Tie-up |
| Standing Throw | 3 | You stay up and he lands on his back = total victory (sambo ruleset) | Tie-up |
| Falling Throw | 2 | Fewer points; you land on Top together | Tie-up |
| Ankle Lock | 2 | Tap chance from any position, even straight off a throw | Any ground |
| Knee Bar | 3 | Tap chance; in the natural plane only | Ground |
| Hold-Down | 2 | Pin clock: 2 exchanges = 4 points (untested) | Top |
| Punch-into-Grip (combat) | 1 | Strike, then take a Grip free | Close |
| Choke (combat) | 2 | Gets a 3-exchange window to finish | Top/Back |

- **Only sambo has: THROW-TO-LOCK.** In the same exchange as any throw, a lock card costs 1 less and his Scramble answer isn't allowed. The throw and the finish are one motion.
- **Build and cash:** GRIPS, shared with judo (see the collision in section 2).
- **Beats:** judo (leg attacks), and wrestlers in a jacket.
- **Beaten by:** BJJ's bottom game, and strikers who keep Long.

#### 1.9 BJJ: gi and no-gi (IBJJF; ADCC as an option)

**Rules:**
- (DOCUMENTED, summary of the IBJJF Rules Book v6.1) Takedown, sweep and knee on belly score 2, a guard pass 3, mount and back control 4. Each must be held for 3 seconds.
- A tie on points goes to advantages (near misses), then to fewer penalties, then to the referee.
- A submission ends it at any moment. No-gi forbids grabbing clothing.

([Marcus Soares summary of IBJJF v6.1](https://marcussoares.com/blog/how-is-bjj-scored), [IBJJF 2024 rules PDF](https://cdn.shopify.com/s/files/1/0727/9715/9746/files/2024JUN_IBJJF_Rules_EN.pdf))

- ADCC [snippet]: no points in the first half, and pulling guard costs a point. ([GrapplerHQ ADCC page](https://www.grapplerhq.com/grappling/adcc-rules/))

| Card | Stamina | What it does | Position |
|---|---|---|---|
| Pull Guard | 1 | You go to Bottom with GUARD on purpose (−1 point under ADCC; risky in MMA) | Close |
| Closed Guard (answer) | 1 | On Bottom: stops a Pass for 1 exchange | Bottom |
| Sweep | 2 | Bottom becomes Top; 2 points | Bottom |
| Pass | 2 | Get past his legs; 3 points | Top |
| Knee on Belly | 1 | 2 points; he loses 1 stamina | Top |
| Mount | 2 | 4 points | Top |
| Take the Back | 2 | 4 points | Top/Tie-up |
| Armbar | 2 | Tap chance | Bottom/Mount |
| Triangle | 3 | Tap chance from guard | Bottom |
| Rear Choke | 3 | Big tap chance; needs back control | Back |

- **Only BJJ has: THE POSITION LADDER, plus BOTTOM IS NOT LOSING.** A position scores only if it survives his next answer; that's our version of the 3-second hold. Near misses become ADVANTAGES, used as a tiebreak.
- **Gi and no-gi differ:**
  - Gi: collar grips, so Control builds +1 faster.
  - No-gi: no clothing grips, scrambles are faster (Scramble costs 1 less), and leg locks open up.
- **Build and cash:** CONTROL, read here as rungs on the ladder.
- **Beats:** wrestlers and judoka on the ground.
- **Beaten by:** strikers who refuse to go down, and in MMA, top men who stand up out of guard.

#### 1.10 Catch wrestling

**Rules (DOCUMENTED):**
- Best two of three rounds; a round is won only by a submission or a three-count pin.
- A 5-point "negative" system (thrown feet over head, passivity, pulling guard) is used only for draws.
- No strikes and no small-joint locks. You can't be pinned while attacking a submission from your back.

([Snake Pit USA / ICWF ruleset](https://snakepitusa.com/wp-content/uploads/2020/09/THE-SNAKE-PIT-USA-AND-ICWF-CATCH-WRESTLING-RULESET-AND-WEIGHT-CLASSES.pdf). This is one association's rules; there's no single world body [memory].)

| Card | Stamina | What it does | Position |
|---|---|---|---|
| Front Headlock | 2 | Enters TIE-UP with Control +1 | Close |
| Crossface | 1 | Pain; he loses 1 stamina; +1 Control | Top |
| Hammerlock | 2 | Tap chance, or turns him for a pin | Top |
| Neck Crank | 3 | Tap chance; costs Control 2 | Top/Back |
| Pin | 3 | Both shoulders down = round won | Top |
| Wrist Lock | 2 | Tap chance from anywhere he posts a hand | Any ground |
| Toe Hold | 2 | Tap chance | Ground |

- **Only catch has: FALLS.** Rounds are won only by pin or submission, best of three. Pulling guard costs a point.
- **Build and cash:** PRESSURE. This is CONTROL, but each point drains his stamina, and it cashes into the Crank or the Pin.
- **Beats:** BJJ bottom players (it punishes the bottom), and wrestlers (it adds submissions).
- **Beaten by:** strikers.

#### 1.11 Sanda (IWUF)

**Rules (DOCUMENTED, Impaku's summary of IWUF 2024; I didn't open the [IWUF PDF](https://www.iwuf.org/xhimg/soft/240912/WUSHU-SANDA-COMPETITION-RULES-JUDGING-METHODS-2024.pdf)):**
- 2 points for a kick to head or trunk, a takedown where you stay standing, or him falling off the platform. 1 point for a punch or a thigh kick.
- The clinch is broken after 2 seconds, and elbows, knees and headbutts are banned.
- Two rounds won wins the bout. A 12-point gap or falling off twice loses the round.

([Impaku sanda page](https://impaku.com/en/sport-sanda))

| Card | Stamina | What it does | Range |
|---|---|---|---|
| Lead Straight | 1 | 1 point | Mid |
| Side Kick | 2 | 2 points; pushes him 2 tiles | Long |
| Round Kick | 2 | 2 points | Mid |
| Thigh Kick | 1 | 1 point; +1 LEG | Mid |
| Catch-and-Dump (answer) | 2 | Catches a kick; he falls and you stay up = 2 points | Mid |
| Body Lock Toss | 2 | 1-exchange tie-up only; he falls = 2 points | Close |
| Push-Off | 2 | At an edge tile, he falls off: 2 points | Close |

- **Only sanda has: THE EDGE.** Under this ruleset the 9-tile line is a raised platform. Passing tile 1 or 9 means he falls off, for 2 points; falling off twice loses the round. Tie-ups last 1 exchange only.
- **Build and cash:** position near the edge, using the existing tile line.
- **Beats:** kickers (it catches kicks), and boxers (the side kick keeps them out).
- **Beaten by:** Muay Thai in a long clinch, and wrestlers on the ground (sanda has no ground cards).

#### 1.12 Lethwei

**Rules (DOCUMENTED):**
- Bare knuckle (tape and gauze only), and headbutts are legal, in seven kinds.
- Traditional rules recognise only the knockout; otherwise the bout is a draw. Tradition also allows a two-minute injury time-out, which the WLC (World Lethwei Championship) removed.
- The WLC added judges, using a 1996 tournament ruleset.

([Lethwei Bible FAQ](https://lethweibible.com/en/faq))

| Card | Stamina | What it does | Range |
|---|---|---|---|
| Bare Fist | 1 | +1 CUT on a head hit | Mid |
| Headbutt | 2 | Heavy head damage; you also lose 1 guard | Close |
| Clinch Headbutt | 3 | From the tie-up; big crit | Tie-up |
| Elbow | 2 | +1 CUT | Close |
| Knee | 2 | Body damage | Tie-up |
| Round Kick | 2 | Body or leg | Mid |
| Time-Out (corner) | — | Once per bout: restore head damage (untested amount) | Between exchanges |

- **Only lethwei has: KNOCKOUT OR NOTHING, plus one injury time-out.** Under the traditional ruleset no judges sit; if both men are standing at the end, it's a draw.
- **Build and cash:** CUTS (0 to 3). Cashed at 3: a doctor check, which risks a stoppage.
- **Beats:** Muay Thai in the clinch (headbutts).
- **Beaten by:** anyone under points rules. In MMA its headbutt cards are illegal and dead.

#### 1.13 Capoeira

**Honest note (DOCUMENTED):** capoeira competition is mainly judged on the "game", not damage.
- Judges 1 and 2 give up to 3 points each for game and rhythm, technique, physique and ethics.
- Line kicks score 1 only within 30 cm, acrobatic floreios score 1, and completed takedowns (rasteira and similar) score 3.
- The bateria (the music) sets the pace.

([World Capoeira Federation 2024 competition rules](https://www.capoeira.ws/uploads/files/competition-rules-202428.pdf))

| Card | Stamina | What it does | Range |
|---|---|---|---|
| Ginga (stance) | 0 | Free shift of ±1 tile every exchange; +1 Momentum | Any |
| Meia Lua | 2 | Spinning crescent kick | Long |
| Armada | 3 | Big spinning kick; a miss = off-balance | Long |
| Martelo | 2 | Round kick | Mid |
| Rasteira | 2 | Sweep; he falls (3 points under the capoeira ruleset) | Close |
| Esquiva (answer) | 1 | Low dodge; your counter-sweep costs 1 less | Mid |
| Au | 1 | Cartwheel out of Close back to Long | Close |

- **Only capoeira has: THE GINGA.** The fighter is always moving, and the rhythm sets how long a combination may be.
- **Build and cash:** MOMENTUM (0 to 2) from moving. It cashes into a spinning kick or a Rasteira that shows him no tell.
- **Beats:** point fighters at Long.
- **Beaten by:** clinch fighters, wrestlers and boxers.
- **Ruling (INFERENCE):** capoeira works as a cross-training add-on (movement plus kicks), not as a full career art.

#### 1.14 MMA (ABC Unified Rules) as the sum

**Rules (DOCUMENTED from WCO's summary of the ABC rules; I didn't open the [ABC PDF](https://www.abcboxing.com/wp-content/uploads/2026/08/Unified-Rules-of-MMA-8.2026.pdf)):**
- 10-point must. The criteria in order: effective striking and grappling, then effective aggression, then control of the fighting area.
- A takedown counts only if an attack follows it. A 10-8 round needs impact, dominance and duration.
- Bouts end by KO, TKO, submission or decision.

([WCO page](https://wco.ru/en/combat-sports/how-mma-is-judged-ufc-rules-10-point-system/))

- **Deck:** MMA has no cards of its own. The deck is up to 11 cards taken from the arts he has trained.
- **Only MMA has: THE CAGE WALL.** Tiles 1 and 9 are a fence. He can't be pushed off, but against the wall his Step Back answer is gone, and wrestling there gets Control +1. Ground-and-pound means strike cards can be played from Top.
- **Build and cash:** his main art's resource, plus CONTROL. At most two meters are ever on screen.

### 2. The shared skeleton: the fewest states where all of them meet

Five states, plus what we already have (head, body, stamina, guard, knockdowns).

| State | What it is | Needed by |
|---|---|---|
| RANGE line (have) | 9 tiles: Long / Mid / Close | All |
| EDGE (have the tiles) | Tiles 1 and 9; the ruleset says what they mean: ropes, platform drop, out-of-bounds, cage wall | Sanda (drop), wrestling (out of bounds), TKD (penalty), MMA (wall) |
| TIE-UP | One flag at Close | Muay Thai, lethwei, K-1 kickboxing, judo, sambo, wrestling, catch, sanda (1 exchange), MMA |
| POSITION | Standing / Top / Bottom, and Bottom can have GUARD | Judo, sambo, wrestling, BJJ, catch, MMA. No pure striking art needs it |
| CONTROL bar | One tug-of-war bar for the pair, 3 on each side; called GRIPS under jacket rulesets | Every grappling art, plus the Muay Thai tie-up |
| RULESET card | Legal cards, how judges count, what ends it, tie-up length | All |

**Where two arts collide, and the fix (INFERENCE):**
1. **Is bottom good or bad?** Bottom is good in BJJ but means a pin or a ride in wrestling and catch. Fix: Bottom with GUARD is a sub-state. The ruleset decides whether a back on the mat is a pin (wrestling, catch, judo) or just a position (BJJ, MMA).
2. **Instant ends versus MMA.** Ippon, the perfect throw, the pin and the fall all end bouts at once, but in MMA a throw doesn't end the fight. Fix: the ruleset card carries an "ENDS THE BOUT" list. In MMA, a throw = Top position + body damage.
3. **Karate's reset versus pressure and clinch arts.** The reset wipes out pressure. Fix: the reset exists only under the point-karate ruleset.
4. **Judo grips, sambo grips and no-gi.** They're the same CONTROL bar. Jacket rulesets need 2 Grips to throw; no-gi rulesets halve grip gain and speed up Scramble.
5. **Three clinches.** Muay Thai strikes in the tie-up, wrestling takes him down from it, and sanda breaks it after 2 seconds. Fix: one TIE-UP flag, and the ruleset sets which card families work there and how long it lasts.
6. **Legality.** Headbutts, elbows, knees on a grounded man, leg grabs (judo) and leg attacks (Greco) differ by sport. Fix: each card has a legality tag, and an illegal card is greyed out in that ruleset.
7. **How judges count.** WKF and TKD count touch points, IFMA counts clean forceful strikes, World Boxing counts clean blows first, and the ABC values damage first. Fix: the ruleset picks one of four modes: POINTS, COUNT, WEIGHT (ours today) or DAMAGE.
8. **Too many meters in MMA.** Openings, Control and the art resource would all want screen space. Fix: two meters at most. The third art's resource is switched off in MMA.

**PART 3 of 4**

### 3. Card-battler mechanics by art (one table)

Our hand has no draw pile, so "draw/discard as set-ups" here means: a card that lands puts a SET-UP on him, which a later card spends. "Exhaust" means once per round or bout; "retain" means a card stays loaded across exchanges.

| Art | Best-fit mechanic | One-line reason |
|---|---|---|
| Boxing | Marks (set-ups) | Jabs and feints really do "set up" the right hand; Openings is a mark track |
| Kickboxing | Marks on a body part (LEG) | Low kicks build damage you can see; replacing, never stacking, is the cap |
| Muay Thai | Positions as zones (inside/outside in the tie-up) | Like Monster Train's floors: the same card is worth more on a better spot |
| Karate (point) | Reset plus first-strike token | SENSHU is a real "first one counts" token; the reset is the board wipe |
| Karate (Kyokushin) | A forbidden family | Its identity is a missing target (no hands to the face), a one-rule bend like Dicey Dungeons' classes |
| Taekwondo | Charges (Chamber, retained) | A lifted knee is a loaded threat; the retained charge hides the kick's height |
| Judo | Requirement gates (needs 2 Grips) | Throws can't be played until the grip fight is won, which teaches the art itself |
| Wrestling | Countdown clocks (ride clock, activity period) | Visible timers like Wildfrost's: both men can read when the point or the passivity call lands |
| Sambo | Chained card (throw then lock, discounted) | The art is the transition; a combo discount shows it on the card |
| BJJ | Positions as zones (the ladder) plus advantages as near-miss tokens | Each rung opens new cards; near misses still count for something |
| Catch | Drain (pressure costs his stamina) | Punishing rides are its identity, and stamina is already our main currency |
| Sanda | Zones with a drop (the edge) | The platform edge is a board-position mechanic no other art has |
| Lethwei | Exhaust (one time-out per bout) plus a CUT mark | Its real rule is a one-use rescue; cuts are a mark that ends bouts |
| Capoeira | Stance as form (Ginga, always on) | A permanent free movement stance; Momentum is retained |
| MMA | Primary plus supporting deck (Monster Train clans, Yi Xian sub-professions), with the ruleset as the "version" (Esports Godfather) | The sum of the arts needs a deck cap and a rule layer, not new cards |

**Whether a first-time player can read it from the screen alone (INFERENCE, not tested):**
- Readable: Openings, LEG, Chamber, the edge and the ride clock, because each is a number on a person or a tile.
- Needs a one-line explainer: the CONTROL tug bar, and Grips needing 2.
- Hardest: the BJJ ladder and the "must survive his next answer" rule. This needs a ladder graphic.
- Kit gap: no screen piece exists for any of these yet.

### 4. Progression

#### 4.1 Belts and grades as real unlock gates

| Art | Real gate | In our game (untested) |
|---|---|---|
| Boxing | World Boxing ages U17 (15–16), U19 (17–18), Elite (19–40) [snippet, [HSK Box Cup](https://hskboxcup.dk/en/age_weight/); [RFEBoxeo circular](https://feboxeo.es/wp-content/uploads/wpfd/preview_files/Circular-24-2025-Clasificacion-en-categorias-y-pesos-ano-2026-RFEBoxeo-v2(0e16366727185813f59d4a9467878901).pdf)]; novice and open classes [memory] | Novice: basics. Open class after N amateur wins: the Check Hook and Uppercut families. Pro licence: signature slot |
| Judo | BJA: six coloured kyu belts by technical knowledge, no contest needed. 1st dan: age 15, 6 months at 1st kyu, 100 competition points [snippet, [BJA Kyu syllabus](https://www.britishjudo.org.uk/wp-content/uploads/2025/02/Kyu-Syllabus-January-2025.pdf), [BJA dan requirements](https://www.britishjudo.org.uk/wp-content/uploads/2024/10/Dan-Grading-Requirements-01.2019.pdf)] | Each kyu = 1 card from training alone. The dan needs bout points, so judo bouts matter. Dan = signature throw |
| BJJ | IBJJF minimum time: blue 2 years, purple 1.5, brown 1; the professor decides; adult world champions skip the minimum (DOCUMENTED, [Marcus Soares](https://marcussoares.com/blog/how-is-bjj-scored); [snippet, Grappleflows](https://grappleflows.com/bjj-belt-requirements)) | White: Closed Guard, Sweep. Blue: Pass, Armbar. Purple: Back, Triangle, Rear Choke. Brown: leg locks (no-gi). Black: signature. Time-gated, with a "big tournament win skips the wait" shortcut |
| Karate / TKD | Kyu/dan and gup/dan [memory] | Same shape as judo, without the bout-point rule |
| Wrestling | School and college seasons [memory] | One card family per season; a season-end tournament unlocks the ride or exposure twist |
| Muay Thai, kickboxing, sanda, lethwei | No belts; in sanda the "path is shown by results" (DOCUMENTED, Impaku) | Fight count and wins gate the cards |

**Time scale: NOT COMPUTED.** I don't know how many in-game weeks a year has. My proposal is roughly one belt or grade per in-game season (untested).

#### 4.2 Cross-training (a boxer learns wrestling)

**The order cards arrive (INFERENCE: coaches teach defence first):**
1. Sprawl (answer)
2. Underhook
3. Stand-Up (answer)
4. Single Leg
5. Double Leg
6. Ride and Gut Wrench

**What it costs him, with each bend paid for:**
1. **Deck cap of 11.** Every new card pushes a boxing card out, and the player chooses which.
2. **Learning tax.** A new art's cards cost +1 stamina until his first grade in that art, shown as a strip on the card. The tax expires; nothing is permanent.
3. **Training time.** A week spent on wrestling doesn't advance a boxing family upgrade.
4. **A second meter.** Taking up wrestling also means learning to read CONTROL.

#### 4.3 How a deck grows without a +1 nobody notices

- **New cards**, from training and grades.
- **Family upgrades.** One upgrade changes a whole family. Examples: every jab adds an Opening even when blocked; LEG marks last a whole round; all throw cards need 1 Grip less under no-gi.
- **Stamina steps.** A card's cost drops from 3 to 2, which is visible.
- **A second resource.** CONTROL arrives with the first grappling grade; a pure boxer never has it.
- **Stances.** Southpaw switch, Thai stance, wrestling stance, each changing what his answers cost.
- **Signature move.** One per fighter, earned at a gate (dan, black belt, pro title). It's built from a trained card, used once per round, and has a visible wind-up the opponent can learn to read. That helps our "he gives little to read" problem.
- **Discovered cross-art combos.** As in Traveler of Wuxia, a hidden link between two arts' cards appears after he lands both in one bout. Example: Sprawl, then Check Hook.
- **Primary plus supporting art.** As in Monster Train and Yi Xian, the main art fills the deck, and a second art is capped at 3 cards until its first grade.

#### 4.4 How the gym's coaches gate it

- A coach has one art and one grade. He can teach cards only up to his own grade, and can grade a fighter only to one step below himself. Real professors promote their students this way (IBJJF: the professor decides).
- A coach costs a gym slot and wages; the amounts are NOT COMPUTED.
- Two arts in one training week add fatigue (untested).
- The corner action between rounds comes from the corner coach's art. A wrestling coach's call is "Shoot on the bell"; a boxing coach's is "Double the jab".
- Moving from amateur boxing to pro boxing to an MMA league swaps the ruleset, like an Esports Godfather "version" change, so the coach has to re-plan the deck.

#### 4.5 Sample 3-year path: a boxer becomes an MMA fighter (untested)

- **Year 1: amateur boxing.**
  - Starts with 9 cards (basics plus out-fighter cards) and the Openings meter.
  - After N amateur wins he reaches the Open class and gets the Check Hook family upgrade.
  - Late in the year, a kickboxing coach teaches only Check (answer), so leg kicks stop hurting him. Cost: Body Jab leaves the deck.
- **Year 2: first pro boxing fight, then wrestling.**
  - Wrestling cards arrive in order: Sprawl, Underhook, Stand-Up, all under the +1 learning tax. A BJJ coach adds the white-belt Closed Guard.
  - Cost: Overhand leaves the deck, and his second boxing upgrade slips a season.
  - At year end, his amateur MMA debut: 6 boxing cards, 3 wrestling, 1 BJJ (10 of 11), with Openings plus CONTROL.
- **Year 3: grades.**
  - First wrestling grade: the tax ends, and Single Leg and Double Leg arrive.
  - A BJJ blue belt isn't reachable on the real minimum of 2 years. If the gym's time scale allows it, Pass arrives. NOT COMPUTED.
  - Signature: Sprawl-to-Check-Hook, discovered in a bout.
  - Pro MMA debut.
  - **What it cost him:** two boxing cards, one delayed boxing family upgrade, and a paused pro boxing record.

#### 4.6 Origin: training background, not blood

**Ruling (INFERENCE):**
- What makes a fighter different is the training culture he came up in: the sports school, the college season, the academy, the camp. It's never his birth or his ethnicity.
- A fighter of any background can have any tradition. One country holds many traditions; Brazil has BJJ, Muay Thai and capoeira gyms [memory].
- Exactly one perk and one price each. A long camp in another tradition swaps it (replace, never stack).
- The flavour text names the system, never a body or a temperament.
- Asia isn't one block: Japan, Korea, Thailand, Myanmar and China each get their own tradition.

| Training background | Perk (small, untested) | Price |
|---|---|---|
| Dagestan / North Caucasus wrestling sports school [memory] | First tie-up of the bout: CONTROL +1 | His first kick card costs +1 |
| Brazilian BJJ academy | Bottom with GUARD costs no stamina | His Sprawl costs +1 |
| Thai fight camp (many bouts young) [memory] | Tired at stamina 2, not 3 | Higher career wear; the amount is NOT COMPUTED |
| US school and college wrestling season | The ride clock's first point comes 1 exchange sooner | No boxing family upgrade at start |
| Cuban / Eastern European amateur boxing program [memory] | Once per round, Step Back is free | Pressure-style cards cost +1 |
| Japanese judo dojo | His first Grip each tie-up counts double | No leg-grab cards at start |
| Korean taekwondo program | Once per round, Cut Kick is free | Check (answer) costs +1 |
| Dutch kickboxing gym [memory] | Hands-to-Legs discount on every combination | His tie-up defence costs +1 |
| Chinese sanda sports school | Ignores the first Push-Off each round | No ground cards at start |
| Russian / ex-USSR sambo club | Throw-to-Lock also works in no-gi | His jacketless grips build slower |
| Myanmar lethwei camp | CUTS build +1 on the first head hit each round | His guard meter starts 1 lower |

Women never fight men. Every ruleset has women's divisions, and the progression is identical. Rulesets can carry real women's rule differences, such as no head strikes in women's combat sambo (DOCUMENTED, GrapplerHQ).

**PART 4 of 4**

### 5. Balance traps and the cap for each

| Trap | Why it will happen | Cap (untested) |
|---|---|---|
| Instant finishes end bouts too fast (ippon, perfect throw, pin, fall, tap) | One throw is worth a whole bout | A finish needs CONTROL 3 cashed and must survive his next answer (our 3-second hold). One finish attempt per exchange. In MMA, throws never end the bout. Target: under 15% of bouts end before round 2 |
| Grappler auto-wins against a pure boxer | The boxer has no answers to leg attacks | Sprawl joins the basic answers every deck owns, like block. Double Leg costs 3, and a miss hands him the lead and Top. Target: sim win rate 40–60% both ways |
| Lying on top and stalling | The ride clock and Control reward holding | Passivity: 2 exchanges on Top without a scoring card = the referee stands them up (from the UWW activity period and the ABC rule that a takedown counts only if an attack follows) |
| Kicks at Long freeze out the boxer | Boxers have no range | A missed or caught kick hands over the lead. Kick Catch sits inside Block Low for every deck. Head kicks cost 3 and aren't allowed in a combination |
| The clinch answers everything again | TIE-UP is now shared by many decks | Entering costs 2 and can't be used to answer a single 1-cost strike. In striking rulesets the tie-up breaks after 2 exchanges (1 in sanda). Target: tie-up under 35% of exchanges |
| Spinning kicks double the score | TKD and capoeira spins pay twice | Spins can't sit in a combination. A miss = off-balance for 1 exchange (all answers cost +1) |
| Resource stacking in MMA | Three arts mean three meters | Two meters at most. Same-kind effects replace. The third art's resource is off |
| LEG and CUTS snowball | Marks only ever grow | Capped at 3, replaced not stacked, fading by 1 every round |
| Submissions from the bottom feel like a lottery | Dice decide a whole bout | Needs a built position. Hit % is shown. One attempt per round from the bottom. That gives the man who's losing a capped way back |
| Origin perk on top of the main art | The Dagestan perk plus a wrestling deck | Perks fire once per round at most. A perk that matches the main art keeps its price |
| The "everything man" | Cross-training without limits | The 11-card cap, the learning tax and coach grades |
| Point decks are dead in MMA | Karate and TKD lose their reset and points | Accepted: they bring distance cards (Blitz Entry, Cut Kick, Fade) that still beat boxers at Long |
| Lethwei draws frustrate players | Knockout or nothing | The traditional ruleset is used only for one-off festival events. The WLC-style ruleset with judges is the default |

### Scores for the whole proposal (untested, NOT COMPUTED by simulation)
- **BALANCE: 5/10.** The caps are named, but nothing has been simulated. Instant finishes and grappler versus boxer are the two places it could break.
- **DEPTH: 7/10.** One skeleton, 14 decks, the ruleset layer and real gates give many real choices. What holds it back is that ground play may turn into "who has more Control".

**What kind of moments it creates (INFERENCE, no fun score):**
- The boxer sprawling on a shot and landing the hook.
- The kicker's LEG mark reaching 3 in round 3.
- The judoka finally getting his second Grip.
- The man on his back hunting an armbar while losing on points.

### The five things I'd build first (most valuable first; each testable)

1. **The RULESET card** (Boxing / Kickboxing / MMA-lite) with legality tags and the four judge modes.
   - Test: the same two decks over 200 simulated bouts under each ruleset. The kickboxing deck should beat the boxing deck 40–60% of the time under kickboxing rules.
   - Test: 4 of 5 players can say what wins the bout after one bout.
2. **TIE-UP plus the CONTROL bar, with the wrestling starter** (Sprawl, Underhook, Stand-Up, Single Leg, Double Leg) against the boxing deck.
   - Sim targets: the wrestler wins 40–60%; tie-ups are under 35% of exchanges; fewer than 15% of bouts end before round 2.
3. **The kick family plus the LEG mark, Check and Kick Catch, and the kick quota.**
   - Target: kicks are 25–45% of a kicker's strikes.
   - Target: the tired house fighter throws fewer lone jabs than in today's build.
4. **POSITION (Standing / Top / Bottom with Guard) and the single finish rule ("must survive his next answer")**, with the BJJ starter (Closed Guard, Sweep, Pass, Armbar, Rear Choke).
   - Targets: submissions end 25% or fewer of MMA-lite bouts; the man behind after round 2 comes back to win 10–20% of the time.
5. **The cross-training gate.** The boxer learns three wrestling cards under the 11-card cap and the +1 learning tax.
   - Targets: his win rate against boxers drops by 5 points or less; against wrestlers it rises by 15 points or more.
   - Target: 4 of 5 players notice the tax on the card without being told.

### What I'm least sure about
- Whether ground grappling, which is a continuous scramble, survives our "one leads, the other answers" exchange at all.
- The belt time scale against in-game weeks (NOT COMPUTED).
- Whether players will see the shared CONTROL bar as one tug of war or as two meters.
- Whether instant-end rulesets (judo, sambo, catch) feel exciting or unfair in a dice game.
- Whether capoeira belongs as more than a cross-training add-on.
- How the origin perks land with players from those places. They need your review, and ideally a reader from each culture.

**WHAT IS STILL WRONG:** No simulation has been run, so every number above is untested and both scores are judgement only. The grappling answers (Sprawl, Frame, Scramble, Stand-Up) and the screen pieces (the tie-up flag, the Top/Bottom marker, the CONTROL bar, the ruleset badge, the LEG and CUT marks, the belt component) are kit gaps with no design yet. Several rules come from summaries or snippets: sambo, combat sambo knockdowns, the NCAA takedown value, ADCC and the boxing age classes. I haven't re-checked those against the rulebooks themselves. The belt time scale and coach costs are NOT COMPUTED.
