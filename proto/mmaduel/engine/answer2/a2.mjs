// ANSWER2 (S607): more than one answer on the opponent's turn, a measured trial. Off unless rules.answersPerTurn > 1, so
// every default log stays byte-identical. Rule keys (absent = off):
//   answersPerTurn  N: the defender holds N answer tokens on each attacker turn (today 1: v12/turn.mjs o.token = 1)
//   answer2Cost     B: every answer after the first costs B breath (offered only while he has B)
//   answer2Basic    1: every answer after the first may only be Basic Cover (basic_cover)
//   answer2Read     1: an answer after the first is offered only once he has spent a Read on this attacker turn
// ANSWER3 (S608), the Boxer fix for the second answer (v15's COMBO meter; no effect where no fighter builds a Combo chain):
//   answer2Chain    1: (BX1) / 2: (BX4) any attack, not only a punch, while his chain holds a link
//                   1: (BX1) an answer after the first cannot touch a chained punch - a PUNCH thrown by a Combo-chain fighter
//                      while his chain holds a link (meter >= 1, the 2nd / 3rd of a chain)
//   answer2Keep     1: (BX5) a punch of a Combo-chain fighter stopped (FULL) by a second answer does not break his chain
//                      (the second answer still stops the punch; v12/resolve.mjs strike asks keeps())
//   answer2Feed     1: (BX2) a Read spent against a Combo-chain fighter adds +1 link to his chain (up to comboMax)
// Hooks: v12/turn.mjs startActivation (turnStart), v12/resolve.mjs resolveSlot (filter, readSpent, answered),
// v12/bots.mjs (the defender prices the spare / the restricted second answer; the blind defender answers N attacks).
import { kindOf, meter } from '../v15s/sig.mjs';
import { opp, logEv } from '../v12/state.mjs';

export const on = (st) => st.rules.answersPerTurn > 1;
// ANSWER3 BX1: c is a chained punch of attacker a (his Combo chain holds a link)
// (answer2Chain 2, BX4: any attack of his while the chain holds a link - nothing hidden is given away, the meter is public)
export const chained = (st, a, c) => !!c && (st.rules.answer2Chain === 2 || c.family === 'PUNCH') && kindOf(st, a) === 'COMBO' && meter(st, a) >= 1;
export function turnStart(st, o) { o.token = st.rules.answersPerTurn; o.a2n = 0; o.a2read = false; }
// answers already given this turn
export const used = (st, d) => st.f[d].a2n || 0;
// the options for his next answer (the first answer is today's, untouched)
export function filter(st, d, opts, c) {
  const o = st.f[d], R = st.rules;
  if (!o.a2n) return opts;
  if (R.answer2Read && !o.a2read) return [];
  if (R.answer2Chain && chained(st, opp(d), c)) return []; // ANSWER3 BX1
  if (R.answer2Cost && o.sta < R.answer2Cost) return [];
  if (R.answer2Basic) return opts.filter((i) => st.inst[i] === 'basic_cover');
  return opts;
}
export function readSpent(st, d) {
  st.f[d].a2read = true;
  const a = opp(d), R = st.rules;
  if (R.answer2Feed && kindOf(st, a) === 'COMBO' && meter(st, a) < R.comboMax) { // ANSWER3 BX2: his chain +1 link
    st.f[a].sigV = meter(st, a) + 1;
    logEv(st, 'METER', { p: a, kind: 'COMBO', v: st.f[a].sigV, why: 'read' });
  }
}
// ANSWER3 BX5: this strike's answer rc was his second this turn and it may not break the attacker's chain
export const keeps = (st, d, rc) => !!(rc && st.rules.answer2Keep && on(st) && used(st, d) >= 2 && kindOf(st, opp(d)) === 'COMBO');
// ANSWER3: the bot's weight on a later attack slot s for a (restricted) second answer: 0 for a known chained-punch card of a
// Combo-chain attacker under BX1 (his chain will likely hold a link by then), 0.5 for an unknown card of his, else 1
export function laterW(st, d, s) {
  if (!st.rules.answer2Chain) return 1;
  const a = opp(d);
  if (kindOf(st, a) !== 'COMBO') return 1;
  if (st.rules.answer2Chain === 2) return meter(st, a) >= 1 ? 0 : 0.5;
  if (!s.card) return 0.5;
  return st.C[s.card].family === 'PUNCH' ? 0 : 1;
}
export function answered(st, d) {
  const o = st.f[d], R = st.rules;
  if (o.a2n >= 1 && R.answer2Cost) o.sta = Math.max(0, o.sta - R.answer2Cost);
  o.a2n++;
}
// the bot's breath price of the answer he would give now (GUARDPOOL1's convention: 0.5 a point)
export const price = (st, d) => (used(st, d) >= 1 && st.rules.answer2Cost ? 0.5 * st.rules.answer2Cost : 0);
// the options a later (restricted) answer could still use, if he answers now with a spare token
export function laterOpts(st, d, opts) {
  const R = st.rules, o = st.f[d];
  if (R.answer2Read && !o.a2read && o.reads <= 0) return [];
  if (R.answer2Cost && o.sta < R.answer2Cost + 1) return [];
  if (R.answer2Basic) return opts.filter((i) => st.inst[i] === 'basic_cover');
  return opts;
}
