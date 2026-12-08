# COMEBACK1 result: "the puncher's chance" as a rule, a measured trial against today's rules (S608)

Worker: COMEBACK1 console worker, branch `comeback1` (worktree E:/FightCamp/wt/answer2, cut from origin/main 25c4b0829), 8 Dec 2026.
Engine: v15 (rules_v15.json) and v14 (rules_v14.json), both with the owner's ruling slots 3 (rulings.json), READCARD1's bots and
seed keys. Every arm and the control ran with slots 3. Node only; at most two node processes at once; the watchdog before every
batch (one lane waited out a RED spell while a game was running on the PC).

RESULT: check_comeback.mjs -> COMEBACK1 CHECK: 10/10
RESULT: control (off, slots 3) -> gates 9/10 (v15), 9/10 (v14)
RESULT: CBKA v15 -> gates 9/10, arms 30.1%, fires 15.8%, turns 15.6%, robbed 0.7%, finishes 56.6%, Read premium 9.3
RESULT: CBKB v15 -> gates 9/10, arms 17.1%, fires 8.0%, turns 14.6%, robbed 0.5%, finishes 56.1%, Read premium 9.5
RESULT: CBKU v15 -> gates 9/10, arms 73.7%, fires 49.4%, turns 37.5%, robbed 1.1%, finishes 59.0%, Read premium 9.5
RESULT: CBKA v14 -> gates 9/10, arms 35.3%, fires 21.0%, turns 17.5%, robbed 1.5%, finishes 59.5%, Read premium 10.6

(arms / fires / robbed = share of bouts; turns = of the fighters who fired it, how many won. The control fails the same one gate in
every column: "first activator decisive" at 54.2 on v15 / 54.5 on v14, bar 53.)

## The verdict for the owner

**What the moment feels like.** When you fall well behind on the bars (9 health points of 36, about a quarter of your whole body),
a Puncher's Chance card lights up beside your strip. It is a big right hand to the head: it takes 2 of your 3 places and 3 breath.
If it lands and he did not answer it, he goes down - a real knockdown, whatever the damage. You get it once a bout.

**Who gets it, how often.** In about 1 bout in 3 one fighter gets it (30% on v15). The thinking bot plays it in about half of
those bouts (16% of all bouts). With the tighter threshold (11 points behind), 1 bout in 6 lights it and 1 in 12 plays it.

**Can he see it coming, can he stop it.** Yes, and he does. The light is public, so the leader keeps his answer for your last
attack. Of the chances thrown, 45% land, but only 14% land clean enough to drop him: the rest are covered, slipped, read or missed.
A Read plus a fitting answer always stops it (the check proves it: the chance is never unanswerable).

**Does it bring fighters back?** Almost never. A fighter that far behind wins 18.5% of the time today. With the chance lit he wins
17.3% (v15) and 19.8% (v14 v 20.2% today) - the same, inside the noise (about 1 point on these samples). When the knockdown does
land, the trailer wins 1 in 3 of those bouts. That is the real comeback. But it happens in fewer than 1 bout in 50. The "robbed"
rate is tiny: a leader who was clearly winning loses to the chance in **0.7% of bouts (about 1 in 140)**.

**What it costs the game: nothing measurable.** Every gate holds as today (9/10, the same one failing). Reads are worth a little
more (premium 8.6 -> 9.3 on v15, 9.9 -> 10.6 on v14), because a Read is how you shut the chance down. Finishes rise about 1-2 points
(56 -> 57 on v15, 58 -> 60 on v14, still inside 45-60). Thinking beats greedy play as before (75-77%). No plan wins by sandbagging
(staying behind on purpose to light it): the sandbag plans win 0-12% against the thinking bot.

**Arena's variant (CBKU, a costly move at half a zone) is a different thing.** Half a zone is reached in 3 bouts of 4, by the winner
as often as the loser. So it is not a comeback: the fighter who unlocks it wins 35.3%, today's same fighter 35.8%. It is an extra big
punch for everyone. It also helps the Boxer most (he now beats all three; 47.5% -> 53.0%), because it is a punch that feeds his combo.

**Which arm keeps every gate:** all three keep today's 9/10 and the READCARD1 bar 7/7. CBKA (well behind, 9 points) is the best one:
it lights often enough to be seen, rarely decides a bout, and adds a reason to Read.

**My recommendation.** If you want the game's name on screen, CBKA is safe to build: it costs nothing and does no harm. But be
clear about what you get: a rare, visible threat, not a comeback engine. The trailer wins no more often than today; a landed
knockdown turns about 1 bout in 50. If you want the chance to change bouts more, the next probe is to make the knockdown worth more
(today a knockdown is a judges' point and a lost turn) - not to make the chance easier to land, which would make it feel cheap.
No page, rules file or Godot code has changed. The page, rules file and the port are a separate step, after your yes.

## The rule keys (flag-gated, all off by default)

| key | arms | what it does |
|---|---|---|
| `comeback` | CBKA, CBKB = `"kd"`; CBKU = `"unlock"` | `kd`: while he is behind, the Puncher's Chance joins his basic actions; landed on an opening it is a knockdown. `unlock`: while one of his zones is at half or less, Last Stand joins them (no knockdown rule). Absent = off. |
| `comebackBehind` | CBKA 9, CBKB 11, CBKU 0.5 | kd: health points behind, (his head + body + legs) - (yours), checked at the start of your turn. unlock: the share of a zone. |
| `comebackUses` | 1 | how many times a bout (the check also runs 2: never above the cap) |

**Why "behind" is the bars.** Both fighters' three bars are on screen all bout, so the player sees the chance coming for himself and
for the other man, and so does the bot. The judges' score only exists between rounds and is not shown mid-round, so it would arm
late and out of sight; it would also arm a fighter who leads on damage but lost a round on control. The bars are what the player
reads as "I am losing".

**The cards** (built in code from the Cross, never from a content file): Puncher's Chance - head only, 2 AP, 2 slots, 3 breath,
damage 4, the Cross's answers fit it (high guard, slip, parry, Basic Cover, the Guard). Last Stand (CBKU) - head or body, 2 AP,
2 slots, 3 breath, damage 4, no knockdown rule of its own (a big hit can still knock down by damage, as today).

**An opening** in this engine = the strike LANDS (the hit roll) and the defender gave it no answer, or his answer FAILED its contest.
Any answer that does not FAIL (a FULL or PARTIAL block / slip / parry, Basic Cover's block, the Guard) stops the knockdown whole.
So "making the opening" means drawing his one answer first: a jab, a feint or a takedown look in the place before it.

**State.** `f.cb = { iid, armed, used }`; `armed` is the one flag a page could light. Logs: `CB_ARM {p, gap, hp}`,
`CB_DISARM`, `CB_FIRE {p, card, used, gap}`, `CB_KD {p}` (after the normal `KNOCKDOWN` line).

**Hooks** (each behind `rules.comeback`): v12/state.mjs createMatch (the card instance a fighter) and cloneF (the `cb` record);
v12/turn.mjs startActivation (arm / disarm); v12/resolve.mjs resolveSlot (a use spent; was it answered) and strike (the knockdown);
v12/bots.mjs belief / harm / prevented / tellDefender. The rule itself: `proto/mmaduel/engine/comeback1/cb.mjs`.

**How the bots know it** (the same lookahead, no new bot):
- The trailing LOOKAHEAD sees the chance as one more basic action in every plan it enumerates; its simulation runs the knockdown and
  its evaluation already scores a knockdown (the downed man -3, the judges' point). So it throws the chance when a simulated plan
  with it beats one without - mostly behind a first attack that draws the answer.
- The leading defender (LOOKAHEAD / REACTIVE): a lit chance is public, so it is in his belief over every hidden attack (one copy);
  its harm carries the knockdown (hit chance x 4, the bots' existing knockdown weight); any answer that does not FAIL is priced as
  stopping all of it. So he keeps his answer for it and spends Reads on it when the value of knowing is high.
- The blind defender (inside simulations and GREEDY): while the other man's chance is lit, it keeps its one answer for his LAST
  attack card instead of the first.

## Picking the thresholds (the control's own logs, v15 + slots 3, LOOKAHEAD v LOOKAHEAD pairs, 4,800 bouts)

| points behind at a turn start | 7 | 8 | **9** | 10 | **11** | 12 | 13 |
|---|---:|---:|---:|---:|---:|---:|---:|
| bouts where one fighter gets there (v15) | 48.9 | 39.2 | **30.1** | 23.4 | **17.1** | 12.6 | 9.0 |
| bouts (v14) | 54.9 | 44.6 | **35.3** | 27.4 | **20.9** | 14.9 | 11.1 |
| that fighter wins anyway today (v15) | 23.8 | 21.1 | **18.5** | 16.6 | **14.4** | 13.0 | 10.6 |

A = 9 (1 bout in 3.3), B = 11 (1 in 5.8). A zone at half (Arena's unlock): 73.7% of bouts on v15, 81.6% on v14.

## The arms v the control

Instrument per arm (READCARD1's modes and seed keys at ANSWER2's n): pairs 16 x 300 (LOOKAHEAD v LOOKAHEAD), the three Read / skill
rows 16 x 50, the six policies 16 x 25, the whole fixed grid n=25 a deck (103 plans on v15, 87 on v14, + 2 sandbag plans), the picked
plans re-run on fresh seeds n=100 a deck. The control's pairs were re-run here for the comeback fields (row for row equal to ANSWER2's
CTL); its premium, policies, grid and top rows are ANSWER2's (same engine, same seeds). Full tables: `docs/comeback1/tables_v15.md`,
`docs/comeback1/tables_v14.md`.

### v15 + slots 3

| arm | gates | Read premium | oracle v NOREAD | thinking (L v GREEDY) | best fixed plan | finishes | round 3 | decisions | knockdowns a bout | arms | fires | fired / armed | lands / knockdowns of fired | armed wins (control: same depth) | fired: firer wins | lit, never fired: wins | robbed |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|---:|---:|
| CTL | 9/10 | 8.6 | 65.6 | 74.9 | 38.5 | 55.8 | 67.4 | 44.2 | 0.26 | (30.1 / 17.1 / 73.7) | - | - | - | (18.5 / 14.4 / 35.8) | - | - | - |
| CBKA (9 behind) | 9/10 | 9.3 | 67.2 | 76.1 | 37.5 | 56.6 | 66.6 | 43.4 | 0.28 | 30.1 | 15.8 | 52.3 | 44.8 / 13.7 | 17.3 (18.5) | 15.6 | 19.1 | 0.7 |
| CBKB (11 behind) | 9/10 | 9.5 | 67.1 | 75.3 | 36.5 | 56.1 | 67.1 | 43.8 | 0.27 | 17.1 | 8.0 | 46.7 | 43.6 / 15.1 | 15.3 (14.4) | 14.6 | 16.0 | 0.5 |
| CBKU (zone at half) | 9/10 | 9.5 | 66.7 | 74.9 | 42.0 | 59.0 | 63.9 | 40.8 | 0.28 | 73.7 | 49.4 | 62.5 | 49.7 / 0 | 35.3 (35.8) | 37.5 | 31.5 | 1.1 |

### v14 + slots 3 (the best arm, CBKA)

| arm | gates | Read premium | oracle v NOREAD | thinking | best fixed plan | finishes | round 3 | decisions | knockdowns a bout | arms | fires | fired / armed | lands / knockdowns of fired | armed wins (control) | fired: firer wins | lit, never fired | robbed |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|---:|---:|
| CTL | 9/10 | 9.9 | 68.6 | 76.8 | 40.0 | 57.6 | 67.6 | 42.2 | 0.25 | (35.3) | - | - | - | (20.2) | - | - | - |
| CBKA | 9/10 | 10.6 | 68.8 | 76.8 | 41.0 | 59.5 | 65.1 | 40.3 | 0.29 | 35.3 | 21.0 | 59.5 | 44.3 / 21.2 | 19.8 (20.2) | 17.5 | 23.2 | 1.5 |

Samples (armed fighters / fired): v15 CBKA 1,447 / 757, CBKB 821 / 383, CBKU 4,776 / 2,984; v14 CBKA 1,693 / 1,008. One standard
error on "armed wins" is about 1.0-1.4 points.

### The gates (every release gate; only one moves its verdict nowhere)

| gate | v15 CTL | CBKA | CBKB | CBKU | v14 CTL | v14 CBKA |
|---|---|---|---|---|---|---|
| Round 3 reached 60-80% | 67.4 | 66.6 | 67.1 | 63.9 | 67.6 | 65.1 |
| KO+TKO+SUB 45-60% | 55.8 | 56.6 | 56.1 | 59.0 | 57.6 | 59.5 |
| Decision 38-52% | 44.2 | 43.4 | 43.8 | 40.8 | 42.2 | 40.3 |
| Draws <= 2% | 0.1 | 0.1 | 0.1 | 0.1 | 0.2 | 0.2 |
| First-activator decisive <= 53% | FAIL 54.2 | FAIL 53.7 | FAIL 54.0 | FAIL 54.2 | FAIL 54.5 | FAIL 54.3 |
| Strikers v grapplers 47-53% | 47.3 | 48.2 | 47.3 | 52.2 | 51.4 | 52.5 |
| No pairing side > 60% | 56.0 | 54.7 | 55.5 | 56.3 | 54.9 | 54.9 |
| Fixed plan <= 60% (grid search, worst deck) | 38.5 | 37.5 | 36.5 | 42.0 | 40.0 | 41.0 |
| Read premium >= 5 (and the bar's >= 8) | 8.6 | 9.3 | 9.5 | 9.5 | 9.9 | 10.6 |
| LOOKAHEAD v GREEDY >= 65% | 74.9 | 76.1 | 75.3 | 74.9 | 76.8 | 76.8 |
| Each fighter 45-55% | 47.5-53.1 | 48.1-52.2 | 47.8-52.9 | 47.4-53.0 | 46.7-51.9 | 46.9-51.6 |
| oracle v NOREAD >= 65 | 65.6 | 67.2 | 67.1 | 66.7 | 68.6 | 68.8 |
| release gates | 9/10 | 9/10 | 9/10 | 9/10 | 9/10 | 9/10 |
| READCARD1 bar | 7/7 | 7/7 | 7/7 | 7/7 | 7/7 | 7/7 |

"No fighter beats all three" (a sub-line of the fighters gate): the Wrestler on v15 CTL / CBKA / CBKB, the Boxer on CBKU, none on v14.

### Fighters (win rate)

| | Boxer | Kickboxer | Wrestler | BJJ |
|---|---:|---:|---:|---:|
| v15 CTL | 47.5 | 49.7 | 53.1 | 49.6 |
| v15 CBKA | 48.1 | 50.1 | 52.2 | 49.6 |
| v15 CBKB | 47.8 | 49.5 | 52.9 | 49.9 |
| v15 CBKU | **53.0** | 49.3 | 50.4 | 47.4 |
| v14 CTL | 50.3 | 51.1 | 51.9 | 46.7 |
| v14 CBKA | 51.0 | 51.6 | 50.6 | 46.9 |

## The comeback's own numbers, in words

- **Arms:** CBKA 30% of bouts (v15) / 35% (v14); CBKB 17% / -; CBKU 74%. Arming comes early: 39% of armed fighters in round 1,
  38% in round 2, 23% in round 3 (CBKA v15).
- **Fires:** the thinking bot throws it in 52% of the bouts where it is lit (CBKA v15; 60% on v14), 47% for CBKB.
- **Lands:** 45% of thrown chances hit; 14% (v15) / 21% (v14) drop him. The rest were answered without a FAIL (a block, a slip, a
  Guard, a Read + a fitting answer) or missed.
- **Turns the bout:** the firer wins 15.6% (v15 CBKA) - lower than a lit chance never thrown (19.1%), because the trailer who throws
  it is usually the one with nothing else left. When the knockdown lands, the firer wins 33.7%; when it does not, 12.7%.
- **Robbed:** the leader, clearly winning (the other man had been 9+ behind), loses after the chance did its work: 0.7% of bouts on
  v15 CBKA, 0.5% CBKB, 1.5% v14 CBKA.

## The loops

- **Behind -> chance -> knockdown -> not behind -> disarms:** capped by `comebackUses`. No chance fired twice in any bout of any arm
  (check C4, 48 eager bouts each base, and the one-rep trials). With uses 2 the cap holds at 2.
- **The threat effect (the leader defends -> fewer attacks -> the gap closes without a shot):** small. A lit chance that is never
  thrown: its fighter wins 19.1% v 18.5% for the same depth today (v15), 23.2% v 20.2% (v14). Thrown or not, the armed fighter's
  total is the same as today. Of the change there is, the threat (+0.6 / +3.0) is about as large as the shots themselves (landed
  knockdowns, 2% of bouts); neither moves a gate.
- **Sandbagging (stay behind on purpose to light it):** no. SANDBAG/FIRST (an empty strip until the chance is lit, then the head
  hunter) wins 0-8% v LOOKAHEAD on every deck; SANDBAG/LOOK (an empty strip until lit, then the thinking bot) 0-12%. The plain head
  hunter it becomes wins 8-24%. Being behind loses on the cards long before the chance pays.
- **One-rep trial** (v15, Boxer v Wrestler, 50 bouts an arm): no chance above the cap, none armed while not behind, every bout ended
  inside its 24 activations (`docs/comeback1/regress_check.txt`).

## Checks

`node proto/mmaduel/engine/check_comeback.mjs` -> COMEBACK1 CHECK: 10/10
- C1 default logs unchanged: 12 bouts each of v14 and v15 with slots 3 hash to `docs/comeback1/golden_logs.json` (cut by
  `comeback1/golden_cb.mjs` on the untouched base before any edit); `comebackBehind` / `comebackUses` set without `comeback` give the
  same 24 logs.
- C2 no rules / rulings file carries a key; CTL = `{slots: 3}`.
- C3 (v14, v15) at every commit of 72 bouts, the flag = (not used up and behind by the rule), the card is offered only while lit;
  every `CB_ARM` was behind.
- C4 (v14, v15) an eager attacker never fires above the cap (1; 2 with uses 2).
- C5 (v14, v15) never unanswerable: every chance answered without a FAIL made no knockdown, every open one that hit made one,
  Read + a fitting specialist was a sure stop every time.
- C6 the bots: the lit chance is in the defender's belief, its knockdown priced and prevented by Basic Cover, the blind defender
  keeps its answer for the last attack, the trailing LOOKAHEAD throws it.
- C7 CBKU lights Last Stand and never makes a knockdown of its own.

Regression (`docs/comeback1/regress_check.txt`): check_v12 33/33, check_v13 17/17, check_v14 13/13, check_guard 14/14,
check_signature 12/12, check_run 11/11, check_answer2 8/8, check_web v14 4738/4738, check_web v15 5141/5141 (rules v15).
check_v15 7/8: V0 (the engine files are byte-identical to V15MIX1's branch base) fails on v12/bots, resolve, state, turn - the same
four files ANSWER2's hooks already changed, so main reads 7/8 too; V1 (the golden v15 logs) passes, and C1 here proves the default
logs did not move. V0's base needs moving on main (check_v15.mjs is not in my OWNS).

## Files

- `proto/mmaduel/engine/comeback1/cb.mjs` - the rule (keys, cards, arming, the knockdown, the bots' helpers)
- `proto/mmaduel/engine/comeback1/arms_cb.mjs` - the arms; `run_cb.mjs` - the runner (ANSWER2's, with the comeback fields and
  sandbag plans); `sandbag.mjs`; `stats_cb.mjs` - row fields; `tables_cb.mjs` - the tables; `measure_cb.sh` - one arm's
  instrument; `golden_cb.mjs` - the golden cut
- `proto/mmaduel/engine/check_comeback.mjs`
- hooks in `proto/mmaduel/engine/v12/state.mjs`, `turn.mjs`, `resolve.mjs`, `bots.mjs` (each behind `rules.comeback`)
- `docs/COMEBACK1_RESULT.md`, `docs/comeback1/` (golden_logs.json, tables_v15.md, tables_v14.md, regress_check.txt)
- rows (not in the repo): `E:/FightCamp/wt_tmp/COMEBACK1/`
