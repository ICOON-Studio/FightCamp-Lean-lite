// MMACORE4 row = the v12 row (v12/stats.mjs) + the feedback-loop counts the brief asks for: voluntary passes in round 3
// by the fighter ahead after two rounds, tie-broken rounds, misfit windows, reaction kinds by fit.
import { summarize } from '../v12/stats.mjs';
import { judgePoints, PROFILES } from '../v11/judges.mjs';

export function summarize13(st, meta) {
  const r = summarize(st, meta);
  let lead = -1;
  if (st.score.length >= 2) {
    let a = 0, b = 0;
    for (const k of [0, 1]) { const x = judgePoints(st.score[k][0], PROFILES.BALANCED), y = judgePoints(st.score[k][1], PROFILES.BALANCED); a += x; b += y; }
    lead = a > b ? 0 : b > a ? 1 : -1;
  }
  r.lead2 = lead; r.leaderPassR3 = 0; r.trailerPassR3 = 0; r.passR3 = 0; r.misfitWin = [0, 0]; r.specReacts = [0, 0];
  for (const e of st.log) {
    if (e.t === 'AVAIL' && e.r === 3 && e.cls === 'voluntary_pass') { r.passR3++; if (e.p === lead) r.leaderPassR3++; else if (lead >= 0) r.trailerPassR3++; }
    if (e.t === 'MISFIT_PUNISH') r.misfitWin[e.p]++;
    if (e.t === 'REACT' && e.card !== 'basic_cover') r.specReacts[e.p]++;
  }
  r.tbRounds = st.over.tbRounds || 0; r.boutTb = !!st.over.boutTb;
  return r;
}
