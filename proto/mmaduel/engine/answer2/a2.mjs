// ANSWER2 (S607): more than one answer on the opponent's turn, a measured trial. Off unless rules.answersPerTurn > 1, so
// every default log stays byte-identical. Rule keys (absent = off):
//   answersPerTurn  N: the defender holds N answer tokens on each attacker turn (today 1: v12/turn.mjs o.token = 1)
//   answer2Cost     B: every answer after the first costs B breath (offered only while he has B)
//   answer2Basic    1: every answer after the first may only be Basic Cover (basic_cover)
//   answer2Read     1: an answer after the first is offered only once he has spent a Read on this attacker turn
// Hooks: v12/turn.mjs startActivation (turnStart), v12/resolve.mjs resolveSlot (filter, readSpent, answered),
// v12/bots.mjs (the defender prices the spare / the restricted second answer; the blind defender answers N attacks).
export const on = (st) => st.rules.answersPerTurn > 1;
export function turnStart(st, o) { o.token = st.rules.answersPerTurn; o.a2n = 0; o.a2read = false; }
// answers already given this turn
export const used = (st, d) => st.f[d].a2n || 0;
// the options for his next answer (the first answer is today's, untouched)
export function filter(st, d, opts) {
  const o = st.f[d], R = st.rules;
  if (!o.a2n) return opts;
  if (R.answer2Read && !o.a2read) return [];
  if (R.answer2Cost && o.sta < R.answer2Cost) return [];
  if (R.answer2Basic) return opts.filter((i) => st.inst[i] === 'basic_cover');
  return opts;
}
export function readSpent(st, d) { st.f[d].a2read = true; }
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
