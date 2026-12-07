// READCARD1 row = the MMACORE4 row (v13/stats13.mjs) + Reads by source: earned (got) and earned at the cap (lost), the
// share of bouts where a fighter never held a Read, and the leader's / trailer's earned Reads (leader after two rounds).
import { summarize13 } from '../v13/stats13.mjs';

export function summarize14(st, meta) {
  const r = summarize13(st, meta);
  r.earn = [{}, {}]; r.earnLost = [0, 0]; r.earned = [0, 0];
  const had = [st.rules.reads0 > 0, st.rules.reads0 > 0];
  for (const e of st.log) {
    if (e.t === 'START' && e.reads) { if (e.reads[0] > 0) had[0] = true; if (e.reads[1] > 0) had[1] = true; }
    if (e.t === 'READ_EARN') {
      if (e.got) { r.earn[e.p][e.src] = (r.earn[e.p][e.src] || 0) + e.got; r.earned[e.p] += e.got; had[e.p] = true; } else r.earnLost[e.p]++;
    }
  }
  r.never = had.map((h) => !h);
  return r;
}
