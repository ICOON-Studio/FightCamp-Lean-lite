// COMEBACK2 (S608, owner Q-S294-440 "Knockdowns worth more"): what a knockdown costs, as flag-gated rule keys. Every key is off
// (absent / 0) by default, so every default log stays byte-identical (check_comeback2.mjs K1). Keys:
//   kdBreath   N  (KDB "the count costs")   the downed man gets up with N less breath (never below 0)
//   kdPlaces   N  (KDB)                     his next strip has N places, not rules.slots (his next own turn; then back)
//   kdRattle   N  (KDR "rattled for real")  every hit that lands on his head does +N damage until the round ends
//   kdReadLoss N  (KDR)                     he loses N Reads (never below 0)
//   kdMomGain  N  (KDM "momentum swings")   the man who scored it gains N Momentum (cap momMax)
//   kdReadGain N  (KDM)                     ... and N Reads (cap readsMax)
//   kdMomWipe  1  (KDM)                     the downed man loses all his Momentum
//   kdTkoRound N  (KD3 "three knockdowns")  N knockdowns of the same man in one round = a TKO (method TKO_KD)
//   kdTkoBout  N  (KD3)                     N knockdowns of the same man in the bout = a TKO
// State: f.kd2 = { cap, capAct, rattle } on the downed man (created at his first knockdown). Log: KD_COST { p: downed, by, ... }.
// Hooks: v12/resolve.mjs applyDamage + strike (the knockdown, the rattled head), v12/turn.mjs checkPlan / endActivation / advance
// (the places, the round's end), v12/sim.mjs (the bots' strip enumeration + value), v12/state.mjs cloneF, v12/bots.mjs (kd weight).
import { logEv } from '../v12/state.mjs';

export const KEYS = ['kdBreath', 'kdPlaces', 'kdRattle', 'kdReadLoss', 'kdMomGain', 'kdReadGain', 'kdMomWipe', 'kdTkoRound', 'kdTkoBout'];
export const on = (st) => !!st.rules.kd2;
// loaders call this once on the merged rules: kd2 = any key set (so a hot path reads one flag)
export function mark(R) { if (KEYS.some((k) => R[k])) R.kd2 = 1; return R; }

// A knockdown was just scored by src on dst (after the KNOCKDOWN line). Returns 'TKO' when the standing count rule stops it.
export function knockdown(st, src, dst) {
  const R = st.rules, o = st.f[dst], f = st.f[src];
  const k = o.kd2 || (o.kd2 = { cap: 0, capAct: -1, rattle: 0 });
  const out = { p: dst, by: src };
  if (R.kdBreath) { const s0 = o.sta; o.sta = Math.max(0, o.sta - R.kdBreath); out.sta = o.sta - s0; }
  if (R.kdPlaces) { k.cap = R.kdPlaces; k.capAct = st.actNo; out.places = R.kdPlaces; }
  if (R.kdRattle) { k.rattle = R.kdRattle; out.rattle = R.kdRattle; }
  if (R.kdReadLoss) { const r0 = o.reads; o.reads = Math.max(0, o.reads - R.kdReadLoss); out.reads = o.reads - r0; }
  if (R.kdMomWipe) { out.momWipe = -o.mom; o.mom = 0; }
  if (R.kdMomGain) { const m0 = f.mom; f.mom = Math.min(R.momMax, f.mom + R.kdMomGain); out.mom = f.mom - m0; }
  if (R.kdReadGain) { const r0 = f.reads; f.reads = Math.min(R.readsMax, f.reads + R.kdReadGain); out.readGain = f.reads - r0; }
  let tko = null;
  if (R.kdTkoRound || R.kdTkoBout) {
    const inRound = st.score[st.round - 1][src].kd, inBout = st.score.reduce((n, r) => n + r[src].kd, 0);
    out.count = [inRound, inBout];
    if ((R.kdTkoRound && inRound >= R.kdTkoRound) || (R.kdTkoBout && inBout >= R.kdTkoBout)) tko = 'TKO';
  }
  logEv(st, 'KD_COST', out);
  return tko;
}
// the places fighter pi may fill this turn
export function slotsOf(st, pi) {
  const k = st.f[pi].kd2;
  return k && k.cap ? Math.min(st.rules.slots, k.cap) : st.rules.slots;
}
// the extra head damage on dst for a landed hit (dmg > 0 only: a hit the guard stopped whole does not count)
export function headDmg(st, dst, zone, dmg) {
  const k = st.f[dst].kd2;
  return zone === 'HEAD' && dmg > 0 && k && k.rattle ? dmg + k.rattle : dmg;
}
// end of fighter a's activation: his places come back once the turn after the knockdown has been played
export function endTurn(st, a) {
  const k = st.f[a].kd2;
  if (k && k.cap && k.capAct < st.actNo) { k.cap = 0; k.capAct = -1; }
}
// the round's end: the rattle wears off
export function roundEnd(st) { for (const f of st.f) if (f.kd2) f.kd2.rattle = 0; }
// ---- the bots
// the harm weight of a knockdown (today 4): + what it costs now, priced with the bots' own value weights (sim.mjs side())
export function kdW(st) {
  const R = st.rules;
  return 4 + 0.5 * (R.kdBreath || 0) + (R.kdPlaces ? 1.5 * (R.slots - R.kdPlaces) : 0) + (R.kdRattle ? 1.5 * R.kdRattle : 0) + 0.9 * (R.kdReadLoss || 0)
    + 0.9 * (R.kdReadGain || 0) + 0.15 * (R.kdMomGain || 0) + (R.kdMomWipe ? 0.3 : 0) + (R.kdTkoRound || R.kdTkoBout ? 2 : 0);
}
// the value side() gives a fighter still carrying a knockdown's cost (fewer places on his next turn, a rattled head)
export function sideCost(st, p) {
  const k = st.f[p].kd2;
  if (!k) return 0;
  return (k.cap ? 1.5 * (st.rules.slots - k.cap) : 0) + (k.rattle ? 1.5 * k.rattle : 0);
}
