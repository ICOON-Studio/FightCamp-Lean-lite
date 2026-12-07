// MMACORE4 judging levers on the v1.1 scorecard (v11/judges.mjs, weights untouched).
// mustScore (default off): a round is 10-10 only when truly even - a points tie on a judge's card is broken by raw damage
// (unfloored), then control (2 x takedowns + advances + 2 x submission progress), then momentum held at the round's end.
// boutTiebreak (default off): a bout whose judge total is still level goes to raw damage over the bout, then control.
import { logEv } from '../v12/state.mjs';
import { PROFILES, judgePoints } from '../v11/judges.mjs';

export const rawDmg = (s) => s.dmg.HEAD + s.dmg.BODY + s.dmg.LEGS;
export const ctlPts = (s) => 2 * s.td + s.adv + 2 * s.sub;
const KEYS = [rawDmg, ctlPts, (s) => s.mom || 0];
// The round's winner on one judge's card: 0, 1, or -1 (even). Ties are broken only under mustScore.
export function roundEdge(rules, r, w) {
  const p = [judgePoints(r[0], w), judgePoints(r[1], w)];
  if (Math.abs(p[0] - p[1]) > 1e-9) return { win: p[0] > p[1] ? 0 : 1, gap: Math.abs(p[0] - p[1]), tb: false };
  if (!rules.mustScore) return { win: -1, gap: 0, tb: false };
  for (const k of KEYS) { const a = k(r[0]), b = k(r[1]); if (a !== b) return { win: a > b ? 0 : 1, gap: 0, tb: true }; }
  return { win: -1, gap: 0, tb: false };
}
export function judgeCards13(st) {
  const out = {};
  let tbRounds = 0;
  for (const [name, w] of Object.entries(PROFILES)) {
    const tot = [0, 0];
    for (const r of st.score) {
      const e = roundEdge(st.rules, r, w);
      if (e.win < 0) { tot[0] += 10; tot[1] += 10; continue; }
      if (e.tb) tbRounds++;
      const big = r[e.win].kd >= 1 || e.gap >= st.rules.tenEightMargin;
      tot[e.win] += 10; tot[1 - e.win] += big ? 8 : 9;
    }
    out[name] = tot;
  }
  return { cards: out, tbRounds };
}
export function decideBout13(st) {
  const { cards, tbRounds } = judgeCards13(st);
  const sum = [0, 0];
  const votes = [0, 0];
  for (const t of Object.values(cards)) { sum[0] += t[0]; sum[1] += t[1]; if (t[0] !== t[1]) votes[t[0] > t[1] ? 0 : 1]++; }
  let winner = sum[0] === sum[1] ? -1 : sum[0] > sum[1] ? 0 : 1, boutTb = false;
  if (winner < 0 && st.rules.boutTiebreak) {
    const tot = (k, p) => st.score.reduce((a, r) => a + k(r[p]), 0);
    for (const k of [rawDmg, ctlPts]) { const a = tot(k, 0), b = tot(k, 1); if (a !== b) { winner = a > b ? 0 : 1; boutTb = true; break; } }
  }
  const majority = votes[0] >= 2 ? 0 : votes[1] >= 2 ? 1 : -1;
  st.over = { winner, method: winner < 0 ? 'DRAW' : 'DECISION', round: st.round, act: st.act, actNo: st.actNo, cards, sum, majority, tbRounds, boutTb };
  logEv(st, 'OVER', { winner, method: st.over.method, sum, majority, tbRounds, boutTb });
}
