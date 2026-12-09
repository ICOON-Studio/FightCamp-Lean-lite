// CAGE1 cage counters for one bout: sampled at every activation start (the bot's commit) + the log between samples.
//   acts, pres[p] (his own activations starting at pressure 1+), pin[p] (at 3), runMax (most of one man's own activations in a row
//   under pressure), ev (CAGE events), piv (Pivot Outs), bite (breath the cage took), eps (pressure episodes), end {pivot, step, kd,
//   ground, bell, flip, end}, reach3 (episodes that reached the pin)
export function newCg() { return { acts: 0, pres: [0, 0], pin: [0, 0], run: [0, 0], runMax: 0, ev: 0, piv: [0, 0], bite: 0, eps: 0, reach3: 0, end: {}, S: [] }; }
export function wrapCg(bot, cg) {
  return new Proxy(bot, { get(t, k) {
    if (k !== 'commit') return typeof t[k] === 'function' ? t[k].bind(t) : t[k];
    return (st, pi) => { sample(st, pi, cg); return t.commit(st, pi); };
  } });
}
function sample(st, pi, cg) {
  cg.acts++;
  const n = st.cage.on === pi ? st.cage.n : 0;
  if (n >= 1) { cg.pres[pi]++; cg.run[pi]++; cg.runMax = Math.max(cg.runMax, cg.run[pi]); } else cg.run[pi] = 0;
  if (n >= 3) cg.pin[pi]++;
  cg.S.push({ pi, on: st.cage.on, n: st.cage.n, r: st.round, g: !!st.ground, L: st.log ? st.log.length : 0 });
}
// after runMatch: episodes and how each one ended
export function finishCg(st, cg) {
  const log = st.log || [];
  for (const e of log) { if (e.t === 'CAGE') cg.ev++; if (e.t === 'PIVOT_OUT') cg.piv[e.p]++; if (e.t === 'CAGE_BITE') cg.bite += e.sta; }
  // walk the CAGE events and every reset between them
  let cur = null, max = 0, n = 0;
  const close = (why) => { if (cur === null) return; cg.eps++; if (max >= 3) cg.reach3++; cg.end[why] = (cg.end[why] || 0) + 1; cur = null; max = 0; n = 0; };
  for (const e of log) {
    if (e.t === 'CAGE') { if (cur !== null && cur !== e.on) close('flip'); cur = e.on; n = e.n; max = Math.max(max, e.n); continue; }
    if (cur === null) continue;
    if (e.t === 'PIVOT_OUT') close('pivot');
    else if (e.t === 'KNOCKDOWN') close('kd');
    else if (e.t === 'ROUND_END') close('bell');
    else if (e.t === 'CONTROL_OK' && e.pos && !['STANDING', 'CLINCH'].includes(e.pos)) close('ground');
    else if (e.t === 'SLOT' && e.p === cur && e.at !== 'CLINCH' && st.C[e.card] && st.C[e.card].dir === 'AWAY' && --n <= 0) close('step');
  }
  if (cur !== null) close('end');
  delete cg.S;
  return cg;
}
