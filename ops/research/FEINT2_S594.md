# FEINT2 / CLINCH3 (S594) - the feint and the survival clinch, revised from FEINTCRIT1-A

Critic A (code-checked, `ops/research/FEINTCRIT1_A.md`): feint DEPTH 6 / PLAY 7, clinch 5 / 5, the fight with both
6.5 / 6.5; balance risk feint 8, clinch 7. Under the owner's 8 / 8 bar -> another round (S534: Claude may remove, add or
interconnect). Critic B was not launched yet (slot cap); this round takes A's list, B judges the result fresh.

## Taken (rules, behind TUNE switches, measured before ON)
1. AN UNBITTEN FEINT COSTS THE LEADER (A1). A feint met by a Block or a Step back opens the defender's counter window
   with light punches only (`feintPunish 1`). The feint becomes a gamble, not a free once-a-round bonus.
2. THE FEINT'S PRICE IS THE SHOWN PUNCH'S (A2). Cost = half the shown card's cost, rounded up (`feintHalf 1`): a feinted
   Overhand costs 2, a feinted Body Jab 1. The shown card may be thrown later in the same combination ("feint jab, jab",
   `feintAgain 1`) - boxing's real feint.
3. HONEST READS (A4). A bitten answer is filed under "feint", not under the feinted card (`G.hab[k].see`), so the bot and
   the page read real habits.
4. REFUND (A7). A hold at Close that swallows the feint gives back its stamina and the once-a-round.
5. HOLDING HAS A PRICE BEFORE THE POINT (A5). After a warning his next hold holds at 60% (`clinch2 60`, the S5xx switch),
   and a failed hold counts toward the warning.

## Not taken now
- A6 (a clinch for each style: Iron leans, Silk turns him to Long, Ghost hurt + held takes the lead). Right direction,
  bigger change: after the owner's answer on PLANWATCH1 (his plan-the-fight idea changes who decides a hold).
- A3 (show the real bite on the cards and the strip: "Slip set -> hook +10 crit +2", "-15% v straights"): a page change;
  fight4.html is CARDHUD1's until it lands - goes in right after.

## Feedback loops
- Punished feint: a blocked feint gives a counter, a counter takes the lead, the leader feints again to win it back.
  Cap: once a round. Report feints a bout and the counter rate after a held feint.
- Holding: warning -> weaker hold -> he is hit more when hurt -> he holds more. Cap: holdWarn 3 (the point).

## Measure (bars)
Styles 42-58, pairings 40-60 on 4 seeds; habits feinter, readLine, holdTwice, holdHurt under 58; feints still used
(1.5+ a bout) and biting 35-60%.
