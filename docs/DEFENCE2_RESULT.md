# DEFENCE2 - defence by body part: design + probe (S597)

The task: ops/research/TASK_DEFENCE2.md. The map and menu table: ops/research/defence2/DEFENCE2_MAP.md.
Probe only, on a scratch copy (E:\FightCamp\wt_tmp\DEFENCE2). No game file was edited. All switches are OFF by default
(TUNE guardZ / ansCover / rhythmBlock / rhythmAll = 0 is today's game).
Code: ops/research/defence2/scratch.patch, def2_probe.mjs (boxing), def2m_probe.mjs (kick deck), run_*.sh. Raw rows: probe_rows.jsonl.

## In plain words
- **COVER as an answer works.** With HIGH / LOW / COVER answers and a feint that also catches a wrong block, the three boxing
  styles sit at 48-52% and no pairing passes 57%. But COVER at today's price (block % - 10) is the best lazy habit: always-Cover
  wins 55% and almost no bout ends early (2.5%). It has to be weaker: block % - 20 looks right (one seed only, below).
- **The feint now pays without dominating.** Today a feint does not pay (the no-feint bot wins 52.5%). With off rhythm on blocks
  the no-feint bot drops to 45.9% and the always-feint bot to 41.6%. The bot's own mix is best.
- **The Guard card face (HIGH / LOW / COVER on the leader's Guard) does nothing.** Each face as a habit wins 47-51%, the same as never
  using a guard (50%), and the leader's guard stops 0-0.1 punches a bout in every run. The reason is in the rules: the leader's
  guard meets only a trade or a fire-back, never the counter. Do not build the face as it is. Either let the guard also meet the
  counter, or keep the Guard card as today's single cover.
- **On the kick deck, a separate CHECK (mergeCheck 0) balances best.** Styles are 47-53% (today: 43-55%) and pairings are at most 57.5% (today: 63.8%).
  Every habit is 12-51%, so none dominates. The bots seldom use CHECK (0.3% of answers), because it is offered only when a leg kick is shown.
- **The thinking premium did not rise.** Two-step v one-step: boxing 55% today, 50.9% with D2. Kick deck: 52.3% today, 54.6% (K1),
  46.7% (K2). At 120-240 bouts the noise is about +/-4.5, so these are equal within the noise. Cover makes reading less
  necessary, which is one more reason to make it weaker.
- **A bug in the game files (not fixed here, owned elsewhere):** with the kick deck's mergeCheck 0, the bot crashes ("illegal answer
  block legs"). Its look-ahead re-guesses the combo, and the gate (gateAns) drops the legs block in the clone. It is reproduced on
  the unmodified proto/twohands/core/fight4m_*.mjs in 4 of 6 bouts. The scratch copy offers the legs block in bot clones (G.sim).

## Boxing (house bots, n = 120 bouts a seed; base 4 seeds, the rest 2 seeds)
Configs: today = all OFF. D1 = guardZ + ansCover. D2 = D1 + rhythmBlock. D2r20 = D2 + feintPen 20 + rhythmAll. D3c20 = D2 + coverPen 20.

| Config | bouts | silk / iron / ghost | worst pairing | ending early | cover answers | feint bit a bout (on a block) |
|---|---|---|---|---|---|---|
| today | 480 | 53.0 / 46.6 / 50.5 | silk v iron 59.4 | 27.9% | - | 2.2 (0) |
| D1 | 240 | 53.8 / 43.8 / 52.5 | iron v ghost 43.8 | 14.6% | 18.7% | 1.7 (0) |
| **D2** | 480 | 48.1 / 50.0 / 51.9 | silk v ghost 43.1 | 24.8% | 21.0% | 2.7 (0.3) |
| D2r20 | 240 | 51.9 / 50.0 / 48.1 | silk v ghost 53.8 | 23.8% | 22.1% | 2.7 (0.3) |
| D3c20 (1 seed) | 120 | 51.3 / 52.5 / 46.3 | iron v ghost 55.0 | 37.5% | 10.5% | 3.1 (0.5) |

Habit edges (the habit's win % against the level-1 bot; bar 42-58):
| Habit | today | D2 |
|---|---|---|
| always HIGH block | 20.9 | 16.7 |
| always LOW block | 6.7 | 5.0 |
| always COVER | - | **55.0** (early 2.5%) |
| block the first card's zone | 44.2 | 22.5 |
| Guard face HIGH | - | 51.3 |
| Guard face LOW | - | 46.7 |
| Guard face COVER (today's guard) | 38.4 | 49.1 |
| never guard | 48.4 | 50.0 |
| always feint | 34.6 | 41.6 |
| never feint | 52.5 | 45.9 |
| **thinking: two-step v one-step** | 55.0 | 50.9 |

Round 2 (coverPen 20 and 25, with habits and thinking) was stopped after its first base run. The system ran low on memory while
the owner was playing, and the leftover probe process was stopped. Not re-run: the owner is at the PC (ArcheAge, RAM 85%).

## Kick deck (fight4m, pool hands / blade / anvil / vine, n = 120 a seed; base 4 seeds, habits and think 2 seeds)
Configs: today = mergeCheck 1 (Block low also checks legs). K1 = guard faces + COVER answer. K2 = K1 + mergeCheck 0 (CHECK is its own answer).

| Config | hands / blade / anvil / vine | worst pairing | early | cover / check answers | think (two-step) |
|---|---|---|---|---|---|
| today | 52.5 / 43.1 / 55.2 / 49.2 | anvil v vine 63.8 | 29.8% | - / (in Block low) | 52.3 |
| K1 | 46.7 / 42.1 / 60.4 / 50.8 | blade v anvil 33.8 | 29.1% | 5.0 / (in Block low) | 54.6 |
| **K2** | 51.9 / 46.9 / 53.3 / 47.9 | hands v blade 57.5 | 27.1% | 5.3 / 0.3 | 46.7 |

Kick habits (bar 42-58): today: HIGH 21.6, LOW 25.3, first zone 43.8, guard 49.1.
K1: HIGH 21.9, LOW 22.5, COVER 47.9, first zone 38.4, Guard faces head / body / legs / cover 50.0 / 49.8 / 50.4 / 51.5.
K2: HIGH 21.1, LOW 12.3, COVER 50.6, CHECK 17.5, first zone 35.6, Guard faces 47.3 / 43.5 / 47.1 / 46.0.

## Bars
| Bar | Result |
|---|---|
| No dominant guard habit | PASS: no habit beats the bot outside 42-58. Always-COVER is at the top edge in boxing (55, early 2.5%): make COVER weaker. |
| The feint pays but does not dominate | PASS with D2: never-feint 45.9, always-feint 41.6. Today it FAILS the "pays" half: never-feint 52.5. |
| Boxing styles 45-55 | PASS: D2 48-52, D2r20 48-52 |
| Kick deck the same way | PASS for K2 (47-53). FAIL for K1 (anvil 60.4) and today (pairing 63.8). |
| Thinking premium | NOT RAISED: equal within the noise (D2 50.9; K2 46.7) |
| Guard face is a real choice | FAIL: every face as a habit = never guarding; guardStop is about 0 a bout |

## Verdict (which switches would go on)
1. **ansCover ON, with coverPen 20**, after one more run (COVER habit and thinking at coverPen 20/25, 2 seeds). It was stopped tonight.
2. **rhythmBlock ON** (the feint biting a wrong block). It is what makes the feint pay. rhythmAll / feintPen 20 add nothing measurable.
3. **guardZ (the Guard card face) stays OFF.** As built, the face changes nothing. Next round: let the leader's guard face also meet
   the counter (at -guardFade a punch), then re-probe. Until then, the holo shows the answer's zone, not a guard face.
4. **Kick deck: mergeCheck 0 (CHECK as its own answer)** once the bot crash above is fixed in fight4m_rules (the legs block must
   survive the bot's look-ahead clone). Its balance is the best measured.
5. Nothing goes into the game before two critics score DEPTH and BALANCE at 7+.

## Critics
Not run. This worker could not start fresh critics: the nested `claude -p` launch was refused by the permission classifier, the
same as HUDC1. Both briefs are ready, each opening with CRITIC_PACK.md and CRITIC_ACCESS.md, DEPTH + BALANCE only, bar 7, a list to 10.
Critic B checks every claim against the code.
- ops/research/defence2/CRITIC_BRIEF_A.md
- ops/research/defence2/CRITIC_BRIEF_B.md
The main session launches them as console workers and writes their answers to ops/research/defence2/CRITIC_A.md / CRITIC_B.md.

DEFENCE2 BLOCKED: critics could not run from this worker (nested claude launch refused); probe and map done, briefs at ops/research/defence2/CRITIC_BRIEF_A.md and CRITIC_BRIEF_B.md
