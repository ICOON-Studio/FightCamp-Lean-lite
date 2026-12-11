# RULEBOOK2 (S615): what LIVE 1.9 really does, a to m, each proved by a scripted check

Brief: `ops/research/TASK_RULEBOOK2.md`. Branch `arena/b3ef6551-fightcamp-lean-lite`, branched from `4ef9e989`. Node only; no
Godot file and no `.gd` touched; no rule, number or card changed.

**The owner's line:** the rulebook tab for Puncher's Chance now says what the game actually does on all thirteen lettered points
(a the turn, b breath at 0, c fizzle, d answers, e Read, f thresholds, g range, h the ground, i submission, j knockdown, k
momentum and cage pressure, l the bell, m the judges), every number in it is read out of the rules files or the engine source
rather than typed, and each line is held down by a scripted check that goes red if the game stops doing it.

## What the game does, point by point

Every line below is a check in `proto/mmaduel/engine/check_rulebook2.mjs`; the check runs on the rules a new fight plays (the
page's own loader: `rules_v19.json` + the content file it names + `rulings.json`, with the Guard pool, the four style meters, the
off-range price, the cage and ANSWER2/ANSWER3 all on). "Read from" is where the number or the rule lives.

| point | what the game does (LIVE 1.9) | check | read from |
|---|---|---|---|
| a the turn | breath back, then 2 cards, then the strip; the points go as the cards are laid down, the breath at each card's own play; the strip plays left to right; the hand drops to 7 at the end and fatigue is charged once | RB-a1, RB-a2, RB-a4, RB-a5 | `v12/turn.mjs:23` startActivation (recovery `:29`, draw `:36`), `:83` commitPlan, `:103` endActivation (`:108` the hand, `:113` fatigue), `v12/state.mjs:98` recovery, `:109` drawOne |
| a places | 3 points on 3 places; a 2-point card (Armbar, Take the Back) fills 2 places; a 4th one-point card is refused | RB-a3 | `v12/turn.mjs:21` width, `:55-67` checkPlan (`:66` the point cap, `:67` the places); `rulings.json` rules.slots 3 |
| a carry-over | focus, an opening, the chop tax, off balance and the Guard pool go at the end of the turn; the combo chain carries | RB-a6 | `v12/turn.mjs:103-116` endActivation, `v15g/guard.mjs:83-87` turnStart, `v15s/sig.mjs:142-152` sigStart, `rules_v19.json` comboCarry 1 |
| a his turn | his turn hands the defender the answers and the answer count / this turn's Read reset; both tokens drop at the end | RB-a7 | `v12/turn.mjs:40` (`o.token = 1`), `answer2/a2.mjs:28` turnStart (2 tokens, the reset), `:65-69` answered |
| b breath at 0 | a card that cannot be paid cannot go on the strip at all (`legalNow` asks for the breath); at 0 breath the strip is refused, never overdrawn | RB-b1 | `v12/odds.mjs:56-68` legalNow (its last line asks for the breath), `:36-45` staCost |
| b fatigue | +1 at the end of a turn only when breath ended at 0 **and** breath was spent that turn; once a turn, not once a card; capped at 6 | RB-b2 | `v12/turn.mjs:113`, `v12/state.mjs:44` fatMax |
| b what it costs | fatigue takes breath back, never adds to a card: −1 at fatigue 3, another −1 at 5, −1 winded, floor 0, cap recCap 2 | RB-b3 | `v12/state.mjs:98-106` recovery (`:107` gassed) |
| c fizzle | a card fizzles when the fight moved out of its reach or the breath ran out behind it; the point stays spent, the breath is never taken, the card is checked again at its own slot | RB-c1 | `v12/resolve.mjs:292-297` (the re-check of legality at the slot) |
| d answers | 2 tokens a turn; the second window opens only after a Read is spent on that same turn; never a third | RB-d1 | `answer2/a2.mjs:24-33` filter (`:31` the Read gate), `rulings.json` answersPerTurn 2 / answer2Read 1 |
| d TAKE IT | passing an attack keeps the token for a later attack of the same turn | RB-d2 | `v12/resolve.mjs:305-330` (the window and the pick) |
| d no attack | a NO ATTACK slot opens no window (window only when `s.tell === 'ATTACK'`) | RB-d3 | `v12/resolve.mjs:311` (`if (s.tell === 'ATTACK')`) |
| d feint | answered: BAITED, +1 Momentum (cap 3); unanswered: the feinter's target is opened (+1 to hit) | RB-d4 | `v12/resolve.mjs:338-343` (the FEINT case), `v12/odds.mjs:71-73` attackScore |
| d order | attack → answer (FAIL / PARTIAL / FULL) → Guard soak → damage → knockdown | RB-d5 | `v12/resolve.mjs:84-160` strike, `:34-48` applyDamage |
| d cost | an answer costs no points and no breath, and is offered at 0 breath | RB-d6 | `rules_v19.json` rxBreathSpec / rxBreathGuard / rxBreathCover 0, `v12/resolve.mjs:359-365` reactOptions |
| e Read | one Read uncovers one chosen card of his strip and costs one Read; 1 held, 3 at most | RB-e1 | `v12/resolve.mjs:305-311`, `rules_v19.json` reads0 1 / readsMax 3 |
| e sure stop | Read + a fitting answer card: FULL, no damage, and `readStakes` 3 back to his head; Basic Cover (stakesSpecOnly) never gets it | RB-e2 | `v12/resolve.mjs:85` staked, `:94`; `rules_v19.json` readStakes 3, stakesSpecOnly |
| e misfit | an answer card that does not fit the family fails outright; Basic Cover contests everything | RB-e3 | `v12/odds.mjs:141-148` reactionFits, `v12/resolve.mjs:69-71` contestRx |
| e at the bell | unspent Reads carry over the bell; none are handed out (readsPerRound 0) | RB-e4 | `v12/turn.mjs:180-184`, `rules_v19.json` readsPerRound 0 |
| f thresholds | Rattled at head ≤ 6 (−1 to hit), Winded at body ≤ 10 (−1 breath back), Limping at legs × 2 ≤ legsMax (+1 breath per step back); each bites at once, none stacks | RB-f1, RB-f2, RB-f3 | `v12/state.mjs:19-22`, `v12/odds.mjs:40,73`, `v12/state.mjs:98-106` |
| f one number | the page engine and the GDScript port read the same three marks (and the build stops if they part) | RB-f4 | `v12/state.mjs:19-22`; `scripts/rules/mmaduel/MDState.gd` rattled/winded/limping |
| g range | a strike may be thrown one range out at +1 breath and −2 to hit (≈14%); a grapple never stretches; two ranges out is out; the clinch is CLOSE | RB-g1, RB-g2 | `deadturn2/rc.mjs:5-15`, `v12/odds.mjs:23-24,36-45,77`; `rules_v19.json` rangeCost { sta 1, hit 2 } |
| h the ladder | Closed/Open guard, Half guard, Side control, Mount, Back; each card names the places it may be played from, and only the man entitled to the place may use it (a mount escape from the mount, never from side control) | RB-h1 | `v12/state.mjs:12` RANK, `:25-30` posOf/here, `v12/odds.mjs:20-29` placeOK; `content_v19.json` source_positions |
| h progress | a landed ground strike, a pass or a submission step is progress; a failed try is not and counts as a quiet turn | RB-h2 | `v12/resolve.mjs:127,194,205` meaningful, `v12/turn.mjs:117-136` the stall count and the stand-up |
| h stand-up | after 2 quiet turns on top the referee stands them up: feet, CLOSE, +1 Momentum to the man underneath | RB-h3 | `v12/turn.mjs:120-136`, `rules_v19.json` standAfter 2 / stallBoth |
| i submission | a track 0 → 3, one step a success (`progress`), the tap at 3 | RB-i1 | `v12/resolve.mjs:203-206`, `rules_v19.json` subMax 3 (the track is `st.sub.progress`) |
| i what clears it | any change of position (pass, sweep, stand-up) clears it; a full escape takes a step off | RB-i2 | `v12/resolve.mjs:166,183,191`, `v12/state.mjs:120-129` goTo (`:123` clears it) |
| i at the bell | the track survives the bell and the position; a stand-up clears it | RB-i3 | `v12/turn.mjs:162-192` advance |
| j LIVE | one head hit of 5+ while standing puts a man down; both men down (KNOCKED_DOWN / OVER_DOWNED); his own turn end brings them back at MID | RB-j1 | `v12/resolve.mjs:34-44` applyDamage (`:39` the knockdown), `v12/turn.mjs:115` the retreat, `rules_v19.json` kdDamage 5 |
| j TEST only | TEST 2.0 on top of it: 2 less breath, 2 places instead of 3, +1 on every head hit until the bell, a Read lost; the scorer gains 2 Momentum and a Read. **Nothing of it is on LIVE** | RB-j2 | `kd_test.json` kdBreath/kdPlaces/kdRattle/kdMomGain; `web/loader.mjs:29` KD_KEYS |
| k Momentum | +1 for a feint he answered; the bell takes 1; 3 at most; the power cards (Pressure Burst, Chain Drive) spend 1 | RB-k1 | `v12/resolve.mjs:340`, `v12/turn.mjs:125` (the bell), `:128,137` (the referee's stand-up), `rules_v19.json` momMax 3 / breakMom 1, `content_v19.json` pressure_burst mom 1 |
| k cage | a 0-3 track on the man whose back is on the cage; a clean landed shot at CLOSE adds 1; each point takes 7% off his own strikes; at 3 no step back; Pivot Out, a knockdown, the ground and the bell clear it | RB-k2 | `cage1/bite.mjs:16-24,35-36`, `v12/state.mjs:131-138` addCage/pressured/pinned, `v12/odds.mjs:78` |
| l the bell | +3 breath, −1 fatigue, −1 Momentum, once-round resets, the cage cleared, a man who was down back at MID, the style meters broken, a new man starts the round | RB-l1 | `v12/turn.mjs:162-192` advance |
| l what it leaves | the ground position, the hand, the Reads held and the health of both men carry over | RB-l2 | `v12/turn.mjs:170-191` |
| m points | floor(damage / 3) a zone, 3 a knockdown, 2 a takedown, 1 a pass, 2 a submission step, times the judge's weights | RB-m1 | `v11/judges.mjs:4-7` PROFILES / roundBase / judgePoints, `:18` the 10-8 call |
| m the judges | striker {damage 1.25, knockdown 1.25, control 0.75}, grappler {0.85, 1, 1.25}, balanced {1, 1, 1} | RB-m2 | `v11/judges.mjs:4` PROFILES |
| m 10-9 / 10-8 | 10-8 when the winner had a knockdown or won by 6 points or more, else 10-9; a dead-level round is 10-10 | RB-m3 | `v13/judge13.mjs:19-31` judgeCards13, `rules_v19.json` tenEightMargin 6 |
| m a level round | broken (mustScore) by raw damage, then control, then Momentum held at the bell | RB-m4 | `v13/judge13.mjs:14-19` roundEdge |
| m the bout | the three cards are summed and the sum decides; a bout level on the cards goes to raw damage, then control; level on all of it is a draw | RB-m5 | `v13/judge13.mjs:32-45` decideBout13, `rules_v19.json` boutTiebreak true |

## The check

`proto/mmaduel/engine/check_rulebook2.mjs` (new, this task). It follows the `check_*.mjs` pattern (`bare()`, `give()`/`giveBasic()`,
`play()`), loads LIVE 1.9 exactly as the page does (`web/loader.mjs`: `buildContent` + `applyRulings`), and prints
one line a rulebook line: `RB-a1` … `RB-m5`. A check that needs the dice to go a certain way runs the same play again with another
seed and fails loudly if 300 tries never give it (a Guard taking a hit, a takedown answered by a misfit). The last four lines are
**mutants**: the rules are copied in memory, one rule is changed, and the matching check must go red -
`answersPerTurn 1`, `readStakes 0`, `cageBite.land 0`, `rangeCost` zeroed. Nothing is written to disk; the rules files are never
touched.

## OPEN POINTS (where the code and the old plain words disagreed - recorded, not fixed)

1. **"1 answer a turn" (ours.md sections 1 and 2, and `PCText.gd` RES.ANSWER / RES.READ).** LIVE has `rulings.json`
   `answersPerTurn 2` + `answer2Read 1`: the defender holds 2 tokens and the second is offered only after a Read on that same
   turn. The rulebook tab now says that; the in-game words still say one. Not fixed here (a rule/text change is the owner's call).
2. **"A Read also earns a second answer".** It does not "earn" one: the second token is there from the start of his turn and is
   *gated* on a Read (`answer2/a2.mjs:31`). The rulebook says "the second is only offered once you spend a Read".
3. **Momentum is paid in one place the words do not name.** `turn.mjs:128,137` pays +1 to the man who was underneath when the
   *referee* stands them up (RB-h3, RB-k1); the words in `PCText.gd` RES.MOMENTUM say it, so they agree. Recorded because an
   earlier read of this repo (my own session note) had it as "no referee-standup gain" - that note was wrong.
4. **`PCText.gd` RES.STA: "Spend down to 0 and you gain 1 fatigue".** The engine charges the fatigue at the **end of the turn**, and
   only when breath was actually spent (`turn.mjs:113`). A man who starts a turn at 0 breath and plays nothing gains none. The
   rulebook says it the engine's way.
5. **`PCText.gd` RES.CAGE: "It does nothing until 3".** Under LIVE `cageBite { land: 1, cramp: 1 }` every point bites at once
   (`cage1/bite.mjs`): the pressured man is −1 to hit a point and recovers 1 less breath a point. The old words are TEST 1.8.
6. **`rules_v19.json` itself carries `slots: 4`; the live value is 3** and comes from `rulings.json` (`slots: 3`, the owner's S607
   call). Anything that reads `rules_v19.json` alone is wrong about the strip; `rulebook_ours.py` applies the rulings on top and
   now says 3.
7. **`rules_v19.json` carries `readsMax: 3`** while `RES.READ` says "3 at most" - they agree; recorded because an older note said 2.
8. **Limping can never come on for a fresh fighter**: legs `16 × 0.6667 = 11`, the mark is "half or less" = 5 (a
   `floor(11/2)` reading). The `PCText` words "at LEGS half or less" are right; nothing marks it as "half of the starting legs"
   rather than "half of a full 16". No disagreement, recorded for the reader.

## RESULT lines

```
node proto/mmaduel/engine/check_rulebook2.mjs        -> RULEBOOK2 checks=48 fails=0
node proto/mmaduel/engine/check_rulecheck1.mjs       -> RULECHECK1: 23/25
node proto/mmaduel/engine/check_kd20.mjs             -> RESULT: check_kd20 -> 19/19 passed
node proto/mmaduel/web/check_web.mjs                 -> ENVIRONMENT LIMIT, not a regression (below)
python docs/allcards/build_rulebooks.py              -> Puncher's Chance 157 rules in 12 sections ... wrote RULEBOOKS.xlsx
```

- `check_rulecheck1.mjs` shows **23/25 at baseline too** (measured on the untouched tree before this task): the two red rows are
  `rules.exactPositions` declared but never read, and `arm.tieUp` / `defended` / `momSpent` never read. Same two rows before and
  after; nothing here touched them.
- `check_web.mjs` **cannot run in this lite mirror**: it stops at `proto/twohands/img/cards_b/mma_jab.webp` (ENOENT). The lite
  checkout has no `proto/twohands/img` card art at all (`anim/`, `corner/`, `layers/` only). This is a missing-asset limit of the
  checkout, not a regression from this task; the check and the assets were left alone.

## Skipped, and why

- The brief's PC-only lines: a fresh worktree, the watchdog, RAM lanes, the Google Sheet upload, and the `.xlsx` rebuild "if the
  python packages are missing". `openpyxl` was present (`pip install --break-system-packages openpyxl` → 3.1.5), so
  `RULEBOOKS.xlsx` **was** rebuilt; nothing was uploaded and nothing was opened on the owner's screens.

## Files

| file | what |
|---|---|
| `proto/mmaduel/engine/check_rulebook2.mjs` (new) | the 44 checks a-m + 4 mutant checks; RED_TEST |
| `docs/allcards/rulebook_ours.py` | a new tab "11. The rulebook checked against the game (a to m)"; the two wrong "1 answer" lines in sections 1-2 corrected; `_marks()` reads the three status marks from the engine and the port and stops the build if they part |
| `docs/allcards/rulebooks/ours.md`, `docs/allcards/RULEBOOKS.xlsx` | regenerated |
| `docs/RULEBOOK2_RESULT.md` | this page |

RULEBOOK2 DONE
