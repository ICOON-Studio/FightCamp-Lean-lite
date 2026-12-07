// v1.1 scorecard (3.13): base points per round, three judge profiles, 10-9 / 10-8 / 10-10, the SUM of the judges decides.
import { logEv } from './state.mjs';

export const PROFILES = { STRIKER: { d: 1.25, k: 1.25, g: 0.75 }, GRAPPLER: { d: 0.85, k: 1, g: 1.25 }, BALANCED: { d: 1, k: 1, g: 1 } };
export function roundBase(s) {
  return { d: Math.floor(s.dmg.HEAD / 3) + Math.floor(s.dmg.BODY / 3) + Math.floor(s.dmg.LEGS / 3), k: 3 * s.kd, g: 2 * s.td + s.adv + 2 * s.sub };
}
export const judgePoints = (s, w) => { const b = roundBase(s); return b.d * w.d + b.k * w.k + b.g * w.g; };

export function judgeCards(st) {
  const out = {};
  for (const [name, w] of Object.entries(PROFILES)) {
    const tot = [0, 0];
    for (const r of st.score) {
      const p = [judgePoints(r[0], w), judgePoints(r[1], w)];
      if (Math.abs(p[0] - p[1]) < 1e-9) { tot[0] += 10; tot[1] += 10; continue; }
      const win = p[0] > p[1] ? 0 : 1;
      const big = r[win].kd >= 1 || Math.abs(p[0] - p[1]) >= st.rules.tenEightMargin; // Spec hole V9: read as "either is enough"
      tot[win] += 10; tot[1 - win] += big ? 8 : 9;
    }
    out[name] = tot;
  }
  return out;
}

export function decideBout(st) {
  const cards = judgeCards(st);
  const sum = [0, 0];
  let votes = [0, 0];
  for (const t of Object.values(cards)) { sum[0] += t[0]; sum[1] += t[1]; if (t[0] !== t[1]) votes[t[0] > t[1] ? 0 : 1]++; }
  const winner = sum[0] === sum[1] ? -1 : sum[0] > sum[1] ? 0 : 1;
  const majority = votes[0] >= 2 ? 0 : votes[1] >= 2 ? 1 : -1;
  st.over = { winner, method: winner < 0 ? 'DRAW' : 'DECISION', round: st.round, act: st.act, actNo: st.actNo, cards, sum, majority };
  logEv(st, 'OVER', { winner, method: st.over.method, sum, majority });
}
