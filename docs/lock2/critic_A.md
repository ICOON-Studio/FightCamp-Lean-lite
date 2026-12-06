<!-- LOCK2 critic A, claude-opus-5-5, fresh, 2026-12-06T16:44:08.704Z, usage {"input_tokens":52093,"cache_creation_input_tokens":0,"cache_read_input_tokens":0,"cache_creation":{"ephemeral_5m_input_tokens":0,"ephemeral_1h_input_tokens":0},"output_tokens":15547,"output_tokens_details":{"thinking_tokens":6347},"service_tier":"standard","inference_geo":"global","speed":"standard"} -->
BALANCE 6/10  DEPTH 5/10

I could not run anything in this session: no `node fight4_check.mjs`, no render. Every number below is from `docs/LOCK2_RESULT.md`, and every code statement is from reading the two `finish()` texts I was given. GD lines past 175 (the round reset) were not given to me, so I say where that limits a finding.

---

## 1. BALANCE: 6/10

**What holds**
- **Styles.** All styles sit inside 45-55 on both bots:
  - one-step: 47.5 / 52.5 / 50.0
  - two-step: 48.6 / 50.9 / 50.5
  - Today's two-step (44.2 / 55.9) failed this bar, so LOCK2 fixed a real fail.
- **Crits decide fewer bouts.** Crit-decided bouts fell from 48.3 to 46.5. The leader's own crit used to hand him the next exchange (17.9 per 100 exchanges, the top keeper). That was a luck streak, and `critKeep 0` cuts it at the root. This is the best change in the set.
- **No dead tank.** The budgeted clinch fell from 37.9 to 29.6, and bots at 1 stamina or less are at 7.4%.
- **Judging stays tied to damage.** The man who dealt more damage wins 83.9% of decided rounds. `judge 2` was correctly kept, because the damage judges push early endings to 40-44%.

**What does not hold**
1. **Silk v Ghost is a standing lean.** The out-boxer wins 42.5 (one-step) and 41.6 (two-step). It is under the 60 bar, but it is 8 points off even on both bots, before and after LOCK2. LOCK2 did not touch it. A player who picks Silk against a counter-puncher starts at roughly a 42/58 coin.
2. **Iron v Ghost ends early in 48.1% of bouts** (was 40.0). The overall early rate held (29.6) only because other pairs fell. The doc names the feedback loop (more lead exchanges, more lead-side crits) but ships it anyway. Half of one matchup ending inside the distance is a pairing-level fail, hidden by the average.
3. **A never-thinking line still beats the house bot.** Always lead Body Jab + Left Hook wins 55.2 (was 57.5). That line passes the bar, but:
   - The search ran 2 seeds (240 bouts, sd about 3.2). 55.2 is inside one sd of 58.
   - The search is missing the lines the new rule invites. Under `leadMore 2` a single punch that lands keeps the lead (1 v 0), and a single punch that is stopped loses it. Always one Jab, always one Stiff Jab, always one Body Jab, and always Trade were not searched.
   - The doc says a 1-punch lead is "level-safe", but no row measures it.
4. **The lead bar is not met.** 7.451 against a target of 7.453 is "at the bar" by rounding. It passes on the two-step bot (7.23, +36%). Fine as a judgement call, but the doc should say "0.002 under".
5. **The thinking premium dipped.** It went from 56.0 to 54.2. The doc calls it noise, which is honest, but nothing in LOCK2 raises it.
6. **A cross-round carry may be an undocumented balance effect.** `ledRun` is not reset at the bell in JS (see the code check below). A man who led exchanges 9 and 10 starts the next round one exchange from the cap.

## 2. DEPTH: 5/10

**What got deeper**
- **The Block now contests the lead.** Under `leadMore 2`, stopping 1 of a 2-punch combination makes it level, and the lead changes hands. Before, the leader kept it if anything landed. The defender's lead-taking menu is now:

  | Answer | How it takes the lead |
  |---|---|
  | Block | Reliable (70% base); takes it when stops ≥ lands |
  | Slip / Roll | About 30%; ends the combination and always takes it |
  | Counter | Takes it |
  | Trade | A landed trade adds to the "stopped" side |

  These are real answers with different odds. The fixed rows prove reading still pays: always block where the first punch goes = 30.8, always slip/roll the first = 42.1.
- **Combination length is now a real leader decision.**
  - One punch: all or nothing.
  - Two punches: needs both, since 1 v 1 changes hands.
  - Three punches: needs 2 of 3, or 2 lights without the heavy being stopped.
- **The heavy is now a lead gamble.** `heavyMiss` and `heavyStop` together mean a heavy that fails in any way passes the lead.

**What is still shallow**
1. **`leadCap` is a timer, not a decision.** On the leader's 3rd exchange in a row the lead passes unless he scores a knockdown. The defender's answer then cannot change who leads, only the damage. That is a filter on one exchange in every three of a run. The leader's only real counter-move is "swing for the knockdown", and the UI shows no run counter to plan around.
2. **`heavyStop` is nearly redundant under `leadMore 2`.** It only changes an outcome when 2 or more lighter punches landed and the heaviest was stopped (for example jab-jab-cross, jab-bodyjab-hook). Measured: C2 to C3 is lead changes 7.36 to 7.39. It adds a sentence of rules for 0.03 lead changes a round.
3. **The odds of who leads next are not on any card.** Every answer shows hit %, crit % and damage, but not "takes the lead x%". The lead is now the main thing the answer decides, and the player must compute it in his head from three rules.
4. **The measured premium (54.2) is bot against bot.** No number shows a reading player beating the best habit in the card fight under LOCK2.
5. **The clinch never takes the lead** (by ruling) and is 2.3% of answers. As a lead tool it is a non-option, only a survival option, which is fine. It should say so on the card.

---

## 3. CODE CHECK: `finish()` in JS and in `F4Finish.gd`

**Rule order: identical in both homes.**

kd → crit (`critKeep`) → countered → slipEnded → clinch → tradeLead → breakLead → shortLead → jabLead → heavyMiss → **heavyStop** → **leadMore** → landed → teep → nothing thrown → blockKeep → stopped/trade → **leadCap** override.

| Rule | JS | GD | Matches doc? |
|---|---|---|---|
| critKeep 0 | `!TUNE.critKeep && lastCrit===k` falls through | `not T.get("critKeep", 1) and ...` | Logic same. **Default differs:** a missing key reads 0 (new rule) in JS and 1 (old rule) in GD. Harmless while F4Data carries the key; a hazard for any tune dictionary or fixture without it. Make the GD default 0, or JS `?? 1`. |
| heavyStop | `th.length<2` → no; mixed weights only; counters excluded; STOPPED = blocked/slipped/checked/jammed/short; needs `landed[k]>0` | Same, line for line | Yes. Rolls count, because `res` stays 'slipped'. In practice a working slip/roll is caught earlier by `slipEnded`, so heavyStop fires on blocks, checks, jams and shorts. |
| leadMore 2 | `a = landed[k]`, `b = stopped + landed[o]`; ties → `o` | Same (GD ternary precedence is correct) | **The doc is incomplete:** the defender's landed trade punches also count against the leader, not only "were stopped". |
| leadCap 3, K 1 | `nl===k && ledRun+1 >= cap && kd!==k && (K \|\| lastCrit!==k)`; `ledRun` updated after genTie | Same | Yes, within a round. |

**Cases where the doc is wrong or silent, or the homes may differ**
1. **The level wording misleads.** A combination that only falls short (`short` is not in `cur.stopped`) goes 0 v 0 and changes hands. The log reads "level: it changes hands" when the player saw "he hit air". The doc admits it is "level"; the log text should say "it fell short".
2. **Teep rule (kickboxing): possible dead branch.** With `leadMore 2` on, every exchange with a non-empty combination is decided in the `leadMore` branch. The later `teepLanded` → "a teep does not keep the lead" branch looks unreachable when a Teep lands (1 v 0 = he keeps it). That would contradict KICKFIGHT2's `teepLead 1`. Same in both homes. Verify with a forced-dice kick check; KICK_CHECK 55/55 does not appear to cover it. The `landed[k]>0`, `blockKeep` and "every punch was stopped" branches are also dead under `leadMore` (harmless, but dead code).
3. **"The other man's crit still takes it" is true only if his crit is the exchange's last.** `lastCrit` is overwritten. A defender who crits on a trade, followed by a leader's crit later in the same exchange, falls through to `leadMore`. Both homes behave the same; the doc is wrong in the edge.
4. **The `ledRun` cross-bell carry is undocumented.** The JS round reset clears feintR, ctrR, breathR, cd, slipRun, genR, aggR and clR, but not `ledRun`. "Nobody leads more than 3 in a row" therefore spans rounds. I could not see the GD round reset (past line 175), so the match is unconfirmed. The match test passing over 83 bouts suggests the homes agree, but the doc should state it either way.
5. **Two run counters.** `leadStreak` (for `leadCrit`) and `ledRun` (for the cap) track nearly the same thing. They differ only in that `ledRun` counts exchanges *led* while `leadStreak` counts lead *held after*. This is a future drift risk.
6. **Pre-existing, not LOCK2:**
   - GD does not call `syFinish`.
   - GD uses `T.cd` where JS uses `cdOn()`, which includes `syClock`.
   - Both are identical while SYNERGY1B is all off, but the day it is switched on the homes split.

---

## 4. Options: missing, useless, and what each changes

**Missing**
- **"Takes the lead x%" on every answer and "keeps the lead x%" on the leader's plan.** This turns the three rules into a visible choice.
- **A run counter (LEAD 2/3).** The leader plans the cap exchange (a knockdown swing, or bank stamina). The defender knows when the lead is coming free and can spend that exchange on damage, not on the lead.
- **Searched single-punch and Trade habit rows.** Without them the "no fixed plan over 60" bar is unproven under the new rule.
- **A lead-specific defence, such as a Parry.** It lets a lighter defence win the lead cheaply against jabs, giving the out-fighter's opponents a non-slip answer.

**Useless or near-useless**
- **`heavyStop`:** +0.03 lead changes for a rules sentence. Fold it into the stopped tally (see the Depth list).
- **The Clinch as a lead option:** it never takes the lead. Label it "keeps you up, never takes the lead".
- **Always step back / take it / block low (7.9 / 6.3 / 8.3):** correctly bad habits, not options to cut.

---

## 5. To reach 10/10

### BALANCE to 10
1. **Fix Silk v Ghost to 46-54 on both bots.**
   - Try: the counter crit bonus `cCounterTrait` 5 → 2 when the countered punch is a light straight.
   - Or try: Silk's Guard fades 5 a punch instead of 10 (`guardFade` per style).
   - Measure each alone, 4 seeds.
2. **Bring Iron v Ghost early endings from 48.1 to 38 or under.** Try `redDmg` 15 → 10 under the E2 set, and `kdChin` 12 → 14. Make early endings a per-pairing bar (each pairing within +8 of its own control), not only the average.
3. **Kill the Body Jab + Left Hook loop to 50 or under.** Rule: a lead whose first card is the same as his previous lead's first card gives the defender +10 on Block or Slip against that card (the READSTRIP2 effect as a rule, both homes).
4. **Run the fixed-plan search on 4 seeds (480) and add these rows:** always one Jab, one Stiff Jab, one Body Jab, always Trade, and Jab + Body Jab + Hook. Every row must stay at 52 or under.
5. **Decide `ledRun` at the bell.** Recommend a reset to 0 each round. Write it in both homes and in the doc, with a check line.
6. **Lift every bar from per-style to per-pairing,** 45-55, at n ≥ 960.

### DEPTH to 10
1. **Show the lead odds on every option.**
   - Each answer card gets a row "LEAD → you x%", computed by running `finish()` over that answer's dice (sim copy, already used by the look-ahead).
   - The leader's plan builder shows "keeps the lead y%".
2. **Show a LEAD pip strip (●●○ 2/3) on the leader.**
   - On the 3rd exchange: "LAST LEAD: only a knockdown keeps it".
   - On that exchange the leader gets one choice: **Bank** (throw one light punch, +2 stamina) or **Swing**.
3. **Replace `heavyStop` with a weighted tally.** Each stopped punch counts its weight (light 1, medium 2, heavy 3) against the leader's landed weight in `leadMore`. One rule, readable as "stop more weight than lands and you lead", and heavies become a real lead risk at every combination length.
4. **Make a level count go to the heavier landed punch, not always the defender.** Under the current level rule a trade has no reward, so the weighted-tally tie should go to the man whose landed punches weighed more. This makes Trade a real lead answer with its own odds.
5. **Add a Parry answer card** (1 stamina).
   - Works only against light or medium straights, at block % −15.
   - A parried punch is stopped and the lead goes to the parrier even if the rest land.
   - Weak against hooks.
6. **Label the Clinch "survival - never takes the lead"** and show "resets their run to 0" if the run is made clinch-resettable. Try that as a switch: it is a reason to clinch on exchange 2 of 3.
7. **Measure the premium as a reading player against the best habit** (core3_skill-style, ported to fight4), target ≥ 62. Keep the two-step v one-step premium at ≥ 58.
8. **Fix the log words.** A combination that only fell short reads "it fell short: lead changes", not "level".

---

(the 10/10 page: docs/lock2/critic_A_10.html, picture critic_A_10.png)
