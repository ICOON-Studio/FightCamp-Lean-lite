# TOURNEY1 - a small tournament on the fixed build, then the decks and the fight improved (S608, 8 Dec 2026)

Seats: CLAUDE (Part A player + the measuring seat for Part B). Arena did not play (its mirror copy is out of date); Ziva may add its
Part A later in `docs/tourney1/ziva/`. Page played: main, **v0.608.1** (v0.607.6 + GROUNDART1's ground art, merged during play; no
rule changed). Part B on branch `tourney1` (worktree `E:/FightCamp/wt/combo1`). Picture: `docs/tourney1/before_after.png`.

## In one paragraph
A fixed plan played the page's own clicks for 16 bouts (8 bracket bouts + a whole gauntlet run, HINT off). **81% of my turns were
DEAD (0 or 1 attacks I could play) and 36% had no attack at all**; the engine agrees (73.4% / 36.1% over 4,800 computer bouts).
Fourteen proposals were measured as flag-gated arms on the READCARD1 instrument v the control. Three passed and form **TEST 1.6**:
a **Strike From Guard** for everyone (a strike from the bottom of a guard), a **Basic Jab** that only the Wrestler and the BJJ man
always hold, and **each ? says STRIKE or GRAPPLE**. With them, turns with no attack fall from 36% to 14%, the grapplers' dead turns
from 73-79% to ~50%, all 10 release gates pass on the full instrument (the control 9/10) and the READCARD1 bar 7/7, every fighter stays 47-53%, the Read
premium stays over 8. In a second short tournament on the page (4 bouts) my dead turns fell 79% -> 66%, turns with no attack
32% -> 22%. The strikers' dead turns standing (a hand with one strike for the range, ~70%) are NOT fixed - the next deck round.
TEST 1.6 is a choice on the pick screen; LIVE is unchanged (his yes needed).

## Part A - the tournament (seat CLAUDE; full sheet `docs/tourney1/PART_A_CLAUDE.md`, rows `docs/tourney1/claude/bouts.jsonl`)

| # | fighters | rules | seed | result | damage you - him | Reads | answers | DEAD TURNS (none) | clicks a turn |
|---|---|---|---|---|---|---:|---:|---|---:|
| 1 | Boxer v Wrestler | LIVE 1.4 | TOURNEY1_CLAUDE_1 | WON TKO body r3 | 25 - 11 | 5 | 5 | 7/11 (5) | 7.1 |
| 2 | Kickboxer v BJJ | LIVE 1.4 | TOURNEY1_CLAUDE_2 | LOST decision | 8 - 3 | 8 | 8 | 10/12 (3) | 6.8 |
| 3 | Wrestler v Kickboxer | LIVE 1.4 | TOURNEY1_CLAUDE_3 | WON decision | 7 - 11 | 6 | 5 | 9/12 (1) | 6.5 |
| 4 | BJJ v Boxer | LIVE 1.4 | TOURNEY1_CLAUDE_4 | LOST TKO body r3 | 8 - 16 | 7 | 6 | 8/8 (4) | 7.1 |
| 5 | Boxer v Wrestler | TEST 1.5 | TOURNEY1_CLAUDE_5 | WON KO r3 | 17 - 6 | 6 | 6 | 6/10 (5) | 6.9 |
| 6 | Kickboxer v BJJ | TEST 1.5 | TOURNEY1_CLAUDE_6 | WON decision | 15 - 2 | 3 | 3 | 10/12 (4) | 7.0 |
| 7 | Wrestler v Kickboxer | TEST 1.5 | TOURNEY1_CLAUDE_7 | WON KO r3 | 13 - 5 | 5 | 6 | 7/10 (2) | 6.2 |
| 8 | BJJ v Boxer | TEST 1.5 | TOURNEY1_CLAUDE_8 | LOST KO r3 | 5 - 15 | 6 | 7 | 9/9 (3) | 6.6 |
| G | Kickboxer, the gauntlet | gauntlet | TOURNEY1_CLAUDE_G | 6 won, 2 lost, reached bout 8 | 121 - 73 | 49 | 49 | 61/72 (29) | 6.9 |

## Scores before / after (the REVIEW608 sheet)

| | REVIEW608 Fable / Ziva / Arena | Part A CLAUDE (v0.608.1) | TEST 1.6 CLAUDE (4 bouts + the instrument) |
|---|---|---|---|
| LOOK | 6 / 6 / 7 | 6 | 6 (unchanged; the ground still hides the HUD, bug 1) |
| CLARITY + FIRST FIVE MINUTES | 5 / 8 / 6 | 6 | 7 (the ? says STRIKE / GRAPPLE; "YOU REACH: Basic Jab" where it said "NO ATTACK REACHES") |
| DEPTH | 6 / 7 / 7 | 5 | 6 (no-attack turns 32% -> 22% on the page; strikers' one-card turns remain) |
| BALANCE | 5 / 5 / 5 | 5 | 6 (every measured gate kept, 9/9 screen gates) |
| SPEED | 6 / 6 / 6 | 6 | 6 (6.8 -> 6.6 clicks a turn: the dead turns were short ones) |
| PLAY (a fixed plan, not a person) | 5 / 6 / 6 | 5 | 6 |
| OVERALL | 5 / 6 / 6.5 | 5.5 | 6 |

To reach 10 (most important first): (1) the strikers' standing dead turns - a hand that holds one strike for the range (the
Kickboxer at CLOSE 79% dead) needs a deck answer, not a free basic (a basic Jab for all made the strikers 62%); (2) the ground HUD
(bug 1); (3) "why you lost" on the end card; (4) a visible hand, click a card once (7 -> 4 clicks); (5) the ground in the cage.

## Bugs (Part A; seed, turn, still)

| # | severity | what | seed / turn | still | status |
|---|---|---|---|---|---|
| 1 | wrong on screen (high) | on the ground the floor layer `#gwrap` (in `#ring`, 7805 x 6244 px from -3365,-378) paints over the whole top HUD - names, health, breath, round, Reads are invisible on the ground | TOURNEY1_CLAUDE_3, activation 8, 1x speed | `tourney1/claude/bug_ground_hud_hidden.jpg` | OPEN - GROUNDART1's files (stage_mat.mjs / mmaduel.css), not this task's to touch |
| 2 | wrong on screen | a takedown / pass answered by Basic Cover still shows two results: "stopped" and "his Basic Cover: took some off" | TOURNEY1_CLAUDE_3 r1, TOURNEY1_CLAUDE_2 r1 | `tourney1/claude/bout3_wrestler_v_kickboxer_v14.jpg` | OPEN (REVIEWFIX1 D2/D3 fixed strikes only) |
| 3 | cosmetic | gauntlet reward card: "6 dmg · body · +-1 hit" | TOURNEY1_CLAUDE_G after bout 2 | `tourney1/claude/gauntlet2_after.jpg` | FIXED (gauntlet.mjs, branch tourney1) |
| 4 | cosmetic, ?fast=1 only | at 40x the stage stays standing while the box says OPEN GUARD (the camera move is skipped) | TOURNEY1_CLAUDE_3 r2 | `tourney1/claude/bout3_wrestler_v_kickboxer_v14.jpg` | open, testers only |
| 5 | cosmetic, ?fast=1 only | "END OF ROUND 1" left faint in the top box at a round start | every bout at 40x | `tourney1/claude/bout4_bjj_v_boxer_v14.jpg` | open, testers only |
| 6 | wrong on screen (TEST 1.6 work) | the first STRIKE / GRAPPLE line under a ? was cut by the CLICK: READ bar | TOURNEY1_STILL | - | FIXED before shipping (one line: ATTACK · GRAPPLE) |

No game page error (only my local test server running out of sockets, twice), no "undefined" / NaN, no cut row and no bout that did not end in 20 bouts (the page text was scanned at every question).

## Part B - the proposals, measured (rows `docs/tourney1/tables_screen.md`, the full runs below)

Instrument: READCARD1's (the same seeds, LOOKAHEAD v LOOKAHEAD pairs n=300 a pairing = 4,800 bouts, the three Read / skill rows
n=50), base TEST 1.5 (rules_v15.json) + the owner's ruling slots 3; the control = that, unchanged. New measure, DEAD TURNS
(`engine/tourney1/dead_t1.mjs`): at the start of each turn, the distinct legal attacks from hand + basics on an empty strip (the
page's own legality - `check_tourney1` proves it equals the page's offer at every turn); 0-1 = dead. One-rep trials first (50
bouts, Boxer v Wrestler and Kickboxer v BJJ): every arm ended every bout within 24 activations, no fighter ever had 0 legal cards.

| proposal (problem it answers) | arm | dead turns | no attack | gates | fighters (Bo/Ki/Wr/BJJ) | Read premium | verdict |
|---|---|---:|---:|---:|---|---:|---|
| control (today) | CTL | 73.4 | 36.1 | 8/9 | 47.5/49.7/53.1/49.6 | 8.6 | - |
| D1 a basic Jab for everyone (standing dead turns, 68%) | JAB | 49.4 | 20.9 | 4/9 | 59.0/52.8/46.5/41.6 | 11.0 | DROPPED: strikers 62%, finishes 65% |
| D1b the grapplers' jab alone (critics: "a jab for a grappler on his feet") | KITJ | 59.6 | 26.2 | 5/9 | 52.5/56.4/47.8/43.4 | 12.6 | alone no (strikers 59%); KEPT in TEST 1.6 |
| D1c the grapplers' jab + a basic shot | KITG | 56.6 | 29.1 | 8/9 | 47.3/52.3/52.3/48.2 | 11.9 | passes alone; with the ? hint the Wrestler 57% |
| D2 a shot for a grappler (alone) | SHOT | 63.0 | 31.8 | 6/9 | 45.2/46.1/57.6/51.1 | 9.1 | DROPPED: Wrestler 58% |
| D3 a basic pass + a strike from the bottom (in a guard only the Basic Ground Strike) | GROUND | 60.8 | 22.9 | 7/9 | 46.2/50.5/58.9/44.3 | 9.8 | DROPPED: the pass made the Wrestler 59% |
| D3b the Strike From Guard alone | UPKICK | 70.0 | 22.1 | 8/9 | 46.5/50.0/53.8/49.7 | 9.1 | KEPT |
| D4 a stand-up from on top for the strikers (critics: "nothing to do in his guard") | STAND | 74.6 | 38.8 | 6/9 | 55.6/58.7/53.1/32.6 | 9.8 | DROPPED: BJJ 33% (Boxer v BJJ 81%) |
| F1 a hint on each ?: the target (head / body / legs / grapple) | BAND | 73.8 | 37.0 | 8/9 | 53.0/47.0/53.1/46.9 | 5.4 | DROPPED: halves what a Read buys |
| F1b a hint on each ?: STRIKE or GRAPPLE only | BANDK | 73.5 | 36.3 | 7/9 | 46.2/48.8/53.6/51.4 | 9.8 | KEPT (strikers 45.0 alone; 50.0 in TEST 1.6) |
| F2 a free Read a round | FREEREAD | 73.5 | 36.1 | 7/9 | 46.6/50.0/53.2/50.2 | 8.6 | DROPPED: no measurable effect (Reads are earned and capped at 3) |
| F3 every round starts on the feet | RESET | 73.2 | 36.9 | 6/9 | 51.8/56.1/52.6/39.5 | 9.8 | DROPPED: BJJ 40% |
| combined: D3b + F1b | UPKICK+BANDK | 69.8 | 22.2 | 7/9 | see tables | 10.3 | - |
| combined: D3b + D1c (no hint) | UPKICK+KITG | 54.9 | 13.0 | 9/9 | see tables | 12.2 | the alternative without the hint |
| combined: D3b + F1b + D1c | UPKICK+BANDK+KITG | 55.0 | 13.1 | 6/9 | 46.1/48.5/56.9/48.5 | 7.8 | DROPPED: Wrestler 57%, premium under 8 |
| **TEST 1.6 = D3b + F1b + D1b** | **UPKICK+BANDK+KITJ** | **57.5** | **14.1** | **9/9** | **48.9/51.1/52.9/47.1** | **8.7** | **KEPT** |

(gates = the release gates the screen measures; "fixed plan" needs the grid - see the full runs. Both the control and TEST 1.6 fail
"no fighter beats all three" (the Wrestler) as today.)

### The full instrument (control and TEST 1.6: + policies n=25, the whole fixed-plan grid n=25 a deck, the picked plans re-run on
fresh seeds n=100 a deck; `docs/tourney1/tables_full.md`)

| | control (TEST 1.5 + slots 3) | TEST 1.6 |
|---|---|---|
| release gates | 9/10 (first activator 54.2 FAIL) | **10/10** (first activator 52.8) |
| READCARD1 bar | 7/7 | 7/7 |
| best fixed plan, worst deck (<= 60) | 38.5 (Wrestler TD/COVER) | 43.0 (Kickboxer SETUP/FIRST/READ) |
| farm plan / answer-only plan | 8.5 / 4.5 | 10.0 / 2.0 |
| LOOKAHEAD v GREEDY (thinking pays) | 74.9 | 74.6 |
| oracle v NOREAD | 65.6 | 65.8 |
| finishes / decisions / round 3 reached | 55.8 / 44.2 / 67.4 | 56.4 / 43.5 / 66.8 |
| no fighter beats all three | FAIL Wrestler | FAIL Wrestler (as today) |


## TEST 1.6 (what changed, where)
- Rules: `proto/mmaduel/engine/rules_v16.json` = rules_v15.json + `tellBand: "kind"` + `kit` (Wrestler, BJJ: basic_jab);
  content `content_v16.json` = content_v15.json + Basic Jab (1 dmg, the Jab's answers) + Strike From Guard (1 dmg, from the bottom
  of open / closed / half guard, a basic for everyone). Written by `engine/tourney1/write_v16.mjs UPKICK+BANDK+KITJ`.
- Engine (flag-gated, off = byte-identical, proven by check_tourney1 (b) and check_v13 L13 / check_v14 K12): `v12/state.mjs`
  (rules.kit adds a fighter's own basics), `v12/bots.mjs` (his kit is public; the STRIKE / GRAPPLE belief), `v12/view.mjs`
  (kindBand), the content builders skip a card marked `kit`.
- Page: TEST 1.6 on the pick screen and in Settings (loader.mjs RULESETS), the ? shows ATTACK · STRIKE / GRAPPLE (turnui.mjs,
  board.mjs), the new cards' clips and paintings (clips.mjs, words.mjs), HOW TO PLAY line, v0.608.2 in the changelog; the
  gauntlet's "+-1 hit" fixed.
- Game (.exe port): the same kit and hint in MDState / MDBotDef / MDView / MDContent, the ? and the answer panel (PCBoard,
  PCPanels), PCText regenerated, the data copies `assets/data/mmaduel_rules_v16.json` + `mmaduel_content_v16.json` (data_sync).
- Not in LIVE: LIVE 1.4 is unchanged; TEST 1.5 is unchanged.

## Checks
- `node proto/mmaduel/engine/check_tourney1.mjs` -> TOURNEY1 CHECK: 31/31 (red on main: no rules_v16.json; the v15 control fails
  the bar). Bar: no fighter over 78% dead or 30% with no attack (control: up to 82% / 43%; TEST 1.6: 44-75% / 6-26%).
- check_web: v14 12342/12342, v15 11870/11870, v16 12393/12393. check_v12 33/33, check_v13 17/17, check_v14 13/13, check_answer2
  8/8, check_comeback 10/10, check_guard 14/14, check_signature 12/12; check_v15 7/8 - its V0 (engine files byte-identical to the
  old branch base) fails on main too since COMEBACK1's hooks; behaviour off is proven by L13 / K12 / check_tourney1 (b).
- Godot (headless, the worktree): mmaduel_rules_match_test 640 bouts 0 failures, mmaduel_rules_test 29/0, mmaduel_screen_test 1308
  checks 0 failures, mmaduel_data_sync_test 60 files 0 different.

## The second tournament (TEST 1.6, 4 bouts, page through its clicks; `docs/tourney1/claude16/`)

| # | fighters | seed | result | damage | Reads | answers | DEAD TURNS (none) | clicks a turn |
|---|---|---|---|---|---:|---:|---|---:|
| 1 | Boxer v Wrestler | TOURNEY1_CLAUDE16_1 | WON KO r3 | 16 - 3 | 6 | 8 | 6/9 (2) | 7.0 |
| 2 | Kickboxer v BJJ | TOURNEY1_CLAUDE16_2 | WON KO r2 | 25 - 0 | 5 | 5 | 7/8 (0) | 6.2 |
| 3 | Wrestler v Kickboxer | TOURNEY1_CLAUDE16_3 | WON decision | 7 - 9 | 8 | 10 | 5/12 (4) | 6.1 |
| 4 | BJJ v Boxer | TOURNEY1_CLAUDE16_4 | LOST TKO body r3 | 4 - 18 | 10 | 11 | 9/12 (3) | 7.1 |

Before / after on the page (the same four pairings): dead turns 79% (bracket) -> 66%, no attack 32% -> 22%, answers used 46 in 8
bouts -> 34 in 4 (the ? hint makes a blind answer a judgement), clicks 6.8 -> 6.6 a turn. The Wrestler's dead turns now are
mostly at 0 breath; BJJ at mid range has the jab where it had nothing ("YOU REACH: Basic Jab", picture).

## For the owner
- TEST 1.6 can be tried now on the page (pick screen: RULES - TEST 1.6). Going LIVE needs his yes.
- The alternative without the hint (UPKICK+KITG: the jab and a shot for the grapplers, no ? hint) also passes 9/9 with a little
  fewer dead turns (54.9%) and a higher Read premium (12.2); the hint was the one thing all three critics and five designers asked for.
- Open: the strikers' standing dead turns; bug 1 (the ground HUD) for GROUNDART1; bug 2.

TOURNEY1 DONE
