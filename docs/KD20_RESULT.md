# KD20 result (S609): TEST 2.0 = LIVE 1.9 + knockdowns worth more, measured on 1.9, on the page and in the game

Branch `kd20` (not merged), worktree E:/FightCamp/wt/kd20, cut from origin/main fe2181f31. Owner: "Yes, make TEST 2.0".
**TEST 2.0 = rules_v19.json + rulings.json + engine/kd_test.json** (COMEBACK2's B+R+M, the keys TEST 1.6kd carried; the file is unchanged).
LIVE 1.9 unchanged; rules_v14..v19 / content files unchanged; no stat, damage, health or judge change (check_kd20 K2/K3).

## The answer for the owner, in one paragraph
On the current rules (1.9, with the cage) a knockdown is rare - about one bout in five - and already strong: the man who scores the
first one wins 86%. With TEST 2.0 it is worth more: the first knockdown wins **93%**, a man behind on points who drops the other wins
**78%** (71% on 1.9; 62% v 55% when 5+ behind), and a man who is ahead and gets dropped now holds on only **21%** of the time (29%).
The downed man's get-up turn is the real cost: on 1.9 he still has an attack ready on 78% of those turns and plays 2.6 cards; on
TEST 2.0, 38% and 1.5 cards (2 less breath, the third place shut). A second knockdown in the same round doubles (6.5% -> 13.8% of
knockdowns), and nobody was down more than 3 times in 4,800 bouts. Knockdowns a bout move only 0.21 -> 0.24. **Every gate is kept: 10/10,
READCARD1 bar 7/7, Read premium 14.6, no fighter beats all three** (on 1.9's same seeds the Wrestler does, by a hair, as CAGE1 found).
So B+R+M passed on 1.9 and is TEST 2.0; the lighter B+R was not needed. Pick it on the RULES row (TEST 2.0), in Settings, or with the
board's TRY TEST 2.0 button. TEST 1.6kd (the same knockdowns on the old 1.6) left the list.

## Results
- RESULT: check_kd20 -> RESULT: check_kd20 -> 19/19 passed (red on main: "FAIL K1 RULESETS has v19kd", 0/1)
- RESULT: k20_CTL (LIVE 1.9) -> gates 10/10, bar 7/7, KD/bout 0.21, first-KD wins 86.2%, trailer-KD wins 71.1% (5+ behind 54.5%), robbed -, finishes 52.4%, premium 14.5, E+S 10.9, no attack 9.9, beats all three Wrestler (this seed set only; CAGE1: none over 9,600), most down 3
- RESULT: k20_BRM (TEST 2.0) -> gates 10/10, bar 7/7, KD/bout 0.24, first-KD wins 93.0%, trailer-KD wins 77.9% (5+ behind 62.0%), robbed -, finishes 53.3%, premium 14.6, E+S 10.8, no attack 9.7, beats all three none, most down 3
- RESULT: one-rep trial (50 bouts Boxer v Kickboxer) -> CTL 0.44 KD a bout, most down 2, most activations 24 ok; BRM 0.52, most down 3, most activations 24 ok (docs/kd20/onerep.txt)
- RESULT: check_web -> MMAWEB CHECK: 15175/15175
- RESULT: check_web (WEB_RULES=v16) -> MMAWEB CHECK: 16574/16574 (rules v16)
- RESULT: check_cage1 -> RESULT: check_cage1 -> 21/21 passed
- RESULT: check_deadturn2 -> RESULT: check_deadturn2 -> 14/14 passed
- RESULT: check_comeback2 -> COMEBACK2 CHECK: 12/12
- RESULT: tests/mmaduel_rules_match_test.gd -> MMADUEL MATCH: 960 bouts, 207358 lines, 0 failures (18678 plan lists checked, 235163 ms) - incl. the new v19kd set (64 bouts, 11 knockdowns with their cost)
- RESULT: tests/mmaduel_screen_test.gd -> MMADUEL SCREEN: 3835 checks, 0 failures (5 "Lambda capture freed" lines, the known baseline)
- RESULT: tests/mmaduel_data_sync_test.gd -> MMADUEL DATA SYNC: 76 files, 0 different (+ v19kd = v19 + the kd keys)
- RESULT: tests/golden_path_test.gd -> GOLDEN_PATH failures=0
- RESULT: board -> server.web_versions()['test'] = {'v': 'v19kd', 'label': 'TEST 2.0'}

The control is proven to be LIVE 1.9: k20_CTL's 4,800 pairs reproduce CAGE1's L1+E1 seed set 1 (fighters 49.4 / 49.2 / 52.5 / 49.0, the
same Wrestler line), and check_kd20 K2 shows the page's v19kd rules = the instrument's arm, key for key.

## The instrument (4,800 bouts LOOKAHEAD v LOOKAHEAD, 16 pairings x 300, seat swaps; premium 2,400; policies n=25; the whole fixed-plan grid n=25 a deck; the picked plans re-run on fresh seeds n=100)
| | LIVE 1.9 | TEST 2.0 |
|---|---:|---:|
| release gates (with the fixed-plan grid) | 10/10 | **10/10** |
| READCARD1 bar | 7/7 | **7/7** |
| best fixed plan, worst deck (<= 60) | 46.0 Kickboxer BODY/GUARD/rec4 | 45.5 Kickboxer BODY/GUARD/rec4 |
| fighters Boxer / Kickboxer / Wrestler / BJJ | 49.4 / 49.2 / 52.5 / 49.0 | 49.2 / 50.8 / 51.5 / 48.5 |
| no fighter beats all three | Wrestler (this seed set) | **none** |
| worst pairing | Wrestler v Kickboxer 58.0 | Kickboxer v BJJ 56.3 |
| Read premium (>= 8) | 14.5 | 14.6 |
| finishes; KO / TKO / SUB / decision | 52.4; 36.9 / 3.7 / 11.9 / 47.5 | 53.3; 38.5 / 2.9 / 11.8 / 46.6 |
| first-activator decisive (<= 53) | 52.2 | 52.0 |
| LOOKAHEAD v GREEDY | 76.1 | 77.3 |
| the four-way split: forced empty + single option / no attack | 10.9 / 9.9 | 10.8 / 9.7 |
| cage events a bout / turns on the cage / Pivot Outs | 1.77 / 9.7% / 0.20 | 1.68 / 9.3% / 0.20 |
| striker mirror no-attack | 23.3 | 23.3 |

## The knockdown (COMEBACK2's numbers + the designer's asks)
| | LIVE 1.9 | TEST 2.0 |
|---|---:|---:|
| knockdowns a bout | 0.21 | 0.24 |
| bouts with a knockdown | 18.6% | 19.7% |
| the first knockdown's scorer wins | 86.2% | **93.0%** |
| a man behind (1+) who scores one wins (n) | 71.1% (211) | **77.9%** (217) |
| ... 5+ behind (n) | 54.5% (77) | **62.0%** (79) |
| upsets when ahead: dropped while ahead (1+), still won (n) | 28.9% (211) | **21.4%** (224) |
| ... 5+ ahead, still won (n) | 45.5% (77) | 38.0% (79) |
| a man 9+ behind at some point wins (n) | 18.7% (1502) | 17.0% (1504) |
| swing bouts (the winner's knockdown from 5+ behind) | 0.9% | 1.0% |
| second knockdowns: bouts with 2+ / one man down 2+ | 2.2% / 1.6% | 3.9% / 3.6% |
| the first scorer drops him again | 8.4% | 18.0% |
| re-dropped in the same round | 6.5% | 13.8% |
| the downed man lands back before the bell | 35.1% | 22.3% |
| the downed man drops the scorer later | 3.1% | 2.4% |
| most knockdowns of one man in a bout | 3 | 3 |
| knockdowns by round 1 / 2 / 3 | 74.9 / 16.1 / 9.0 | 74.0 / 15.8 / 10.3 |

**What the downed man can still do after he rises.** His next own turn starts KNOCKED_DOWN: he plays Technical Stand-Up (or Recover
Breath) and may still throw with what is left; that turn is where "2 places" bites. The turn after, he stands at MID as normal.
| | LIVE 1.9 | TEST 2.0 |
|---|---:|---:|
| get-up turn: breath at its start | 6.7 | 4.7 |
| get-up turn: an attack is available | 77.6% | 38.0% |
| get-up turn: no attack possible / passes / forced idle | 16.1 / 4.5 / 1.5% | 39.2 / 15.9 / 6.2% |
| get-up turn: cards played | 2.59 | 1.45 |
| the turn after: breath / attacks thrown / no attack thrown | 6.0 / 0.82 / 38.7% | 4.8 / 0.75 / 45.1% |

**By matchup** (knockdowns a bout / the first knockdown's scorer wins): the strikers' pairings carry them - Boxer v Boxer 0.49 / 91% ->
0.52 / 95%, Boxer v Kickboxer 0.48 / 83% -> 0.55 / 91%, Kickboxer v Kickboxer 0.40 / 74% -> 0.46 / 88%; a striker v a grappler 0.13-0.20
-> 0.19-0.23; the grapplers' own mirrors almost never (0.00-0.03). Full table: docs/kd20/tables.md.

## Feedback loops
- Knockdown -> the downed man weaker -> another knockdown -> TKO: the same-round re-drop doubles (6.5 -> 13.8% of knockdowns) but stays
  rare (one man down 2+ in 3.6% of bouts), nobody was down more than 3 times (cap 6, COMEBACK2 K8; check_kd20 K5), and finishes move
  only 52.4 -> 53.3. KD3 (the TKO count) is not in the set and not needed.
- The scorer +2 Momentum -> power cards -> more knockdowns: capped by momMax 3; knockdowns a bout 0.21 -> 0.24; Read premium unchanged.
- One-rep trial first (50 bouts Boxer v Kickboxer), both arms ok (docs/kd20/onerep.txt).

## On screen (VISUAL; all opened, 1920x1080, nothing cut, no glow, nothing near the fighters)
- Page: docs/kd20/pick_v19kd_web.png (RULES row LIVE 1.9 / **TEST 2.0** / OLD 1.5 / OLD 1.6 / OLD 1.4, "The tuned rules (v2.0)"),
  menu_v19kd_web.png ("TEST rules 2.0" under FIGHT THIS BOUT), knockdown_banner_v19kd_web.png (THE COUNT COSTS YOU -2 BREATH · 2 PLACES ·
  HEAD +1 A HIT · -1 READ · HE +2 MOMENTUM +1 READ), knockdown_places_v19kd_web.png (2 SLOTS (DOWN), the third place KNOCKED DOWN).
  BOUNDS empty on all (docs/kd20/stills_web.json). docs/kd20/shots_web.py.
- Game: docs/kd20/pick_v19kd_godot.png (TEST 2.0 lit, the rules line now wraps inside 1920), knockdown_banner_v19kd_godot.png (banner +
  the shut third place). Report docs/kd20/stills_k20_godot.json: bad [], pick_bad []. docs/kd20/stills_k20.gd on the hidden desktop.
  As in COMEBACK2's / CAGE1's stills, the Godot stills harness does not draw the fighters.
- Two layout defects found and fixed on the way: the page's changelog line under the pick screen ran under the MENU button (mmaduel.css
  .chg left 60 -> 160), and the game's rules line ran past the right edge with five rule buttons (PCScreens.gd: wrapped, width to 1900).

## What changed
- Engine: proto/mmaduel/engine/kd20/ (arms, loader, CAGE1's runner + COMEBACK2's knockdown fields + stats_k20 for the designer's asks,
  tables, measure lane), check_kd20.mjs; dump/dump_fixtures.mjs (a v19kd set).
- Page: loader.mjs (RULESETS v19kd first TEST row with label '2.0', v16kd removed, isKdSet to v19kd, rulesTag / rulesName), the label on
  menu.mjs, screens.mjs, show.mjs, play.mjs; version.mjs 0.609.8 + one changelog line; mmaduel.css (.chg).
- Game: MDContent RULESETS v19kd; PCText regenerated (gen_pc_text.mjs); the label on PCScreens, PCFrontParts, PCShow, PCTips.
- Board: ops/Tools/opsboard/server.py web_versions "test" uses the row's label ("TEST 2.0"), else the id.
- Tests: mmaduel_data_sync_test (v19kd = v19 + the kd keys), mmaduel_screen_test (TEST 2.0 button, no 1.6kd), mmaduel_rules_match_test
  (+ v19kd, tests/fixtures/mmaduel/v19kd*.json).
- Outside OWNS, kept to one line each where the label is drawn: screens.mjs, show.mjs, play.mjs, mmaduel.css, PCScreens, PCFrontParts,
  PCShow, PCTips, dump_fixtures.mjs, mmaduel_rules_match_test.gd. Rows (not in git): E:/FightCamp/wt_tmp/KD20/rows.

## Awaiting his call
1. Play TEST 2.0 (TRY TEST 2.0 on the board). LIVE stays 1.9 until he says yes.
2. Not done: the puncher's chance itself (COMEBACK1's card) is still only measured; TEST 2.0 is only the knockdowns.

KD20 DONE
