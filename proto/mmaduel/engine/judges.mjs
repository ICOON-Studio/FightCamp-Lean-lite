// Three judges (spec 11): per-round points, 10-9 / 10-8 / 10-10, majority decision, else draw.
import { logEv } from './state.mjs';

export function roundPoints(ev, w) {
  return ev.damage * w.damage + ev.knockdown * w.knockdown + ev.takedown * w.takedown
    + ev.position_advance * w.position_advance + ev.submission_progress * w.submission_progress
    + Math.min(2, ev.dominant_control) * w.dominant_control;
}

export function judgeCards(st) {
  const J = st.rules.judges, out = {};
  for (const [name, w] of Object.entries(J.profiles)) {
    const tot = [0, 0];
    for (const r of st.score) {
      const p = [roundPoints(r[0], w), roundPoints(r[1], w)];
      if (p[0] === p[1]) { tot[0] += 10; tot[1] += 10; continue; }
      const win = p[0] > p[1] ? 0 : 1, lose = 1 - win;
      const big = Math.abs(p[0] - p[1]) >= st.rules.tenEight
        && (r[win].knockdown >= 1 || r[win].submission_progress >= 2);
      tot[win] += 10; tot[lose] += big ? 8 : 9;
    }
    out[name] = { tot, winner: tot[0] === tot[1] ? -1 : tot[0] > tot[1] ? 0 : 1 };
  }
  return out;
}

export function decideBout(st) {
  const cards = judgeCards(st);
  const votes = Object.values(cards).map((c) => c.winner);
  const a = votes.filter((v) => v === 0).length, b = votes.filter((v) => v === 1).length;
  const winner = a >= 2 ? 0 : b >= 2 ? 1 : -1;
  st.over = { winner, method: winner < 0 ? 'DRAW' : 'DECISION', round: st.round, act: st.act, actNo: st.actNo,
    split: (a && b) ? 'SPLIT' : 'CLEAR', cards };
  logEv(st, 'OVER', { ...st.over, cards: undefined });
}
