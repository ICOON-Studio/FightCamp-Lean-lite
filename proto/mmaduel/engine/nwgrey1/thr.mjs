// NWGREY1 (S611) the threshold rules: one rule per bar at 4 / 7 / 10, each one you can see happen, never the crit, never a free Read.
// Off unless rules.nwThr = { fighterId: { POW4: 1, ... } } (written by load_nw.mjs from the build's bars and the arm's enabled list);
// absent = every log byte-identical (check_nwgrey1 N4). The engine calls these from one-line hooks (v12 odds / resolve / state / turn).
// No import from the engine (the hooks sit in modules this one would import): rattled / winded / gassed are read inline.
export const RULES = {
  POW4: 'Heavy hands: the first strike that lands each turn +1 damage',
  POW7: 'Wobble: a landed head hit of 3+ damage also takes 1 breath off him',
  POW10: 'Finisher: a strike that lands on a rattled head +1 damage',
  SPD4: 'Quick hands: his FAST strikes (jabs, body jab, teep, fast ground strikes) +1 hit',
  SPD7: 'Slip and go: a FULL evade, parry or frame gives him 1 breath back',
  SPD10: 'Initiative: he opens rounds 2 and 3 (if both have it, the coin stands)',
  GRP4: 'Scrambler: escapes and stand-ups cost him 1 less breath',
  GRP7: 'Top pressure: ending his turn on top +1 Momentum, once a round',
  GRP10: 'Trapper: his submissions +1 control on a winded or gassed man',
  IQ4: 'Counter sense: a FULL answer +1 Momentum, once a turn',
  IQ7: 'Clean hands: answer cards in hand do not count toward the hand limit (2 at most)',
  IQ10: 'Cool head: rattled takes nothing off his hits',
  CAR4: 'Second lungs: +1 breath at every bell',
  CAR7: 'Second breath: a turn that starts on 0-1 breath gets 1 more back',
  CAR10: 'Second wind: once a bout, the first time he is gassed it clears (fatigue to 1) and he gets 2 breath',
};
const has = (st, pi, k) => { const t = st.rules.nwThr[st.f[pi].id]; return !!(t && t[k]); };
const mark = (st, p, k) => { if (st.log) st.log.push({ t: 'NW', r: st.round, a: st.actNo, p, k }); };
// odds.attackScore
export function hitPlus(st, pi, c) {
  const f = st.f[pi]; let n = 0;
  if (has(st, pi, 'SPD4') && c.timing === 'FAST') n++;
  if (has(st, pi, 'IQ10') && f.head <= 6) n++;
  return n;
}
// odds.staCost
export function staLess(st, pi, c) { return has(st, pi, 'GRP4') && (c.kind === 'ESCAPE' || c.kind === 'STANDUP') ? 1 : 0; }
// odds.ctrlAtt
export function ctrlPlus(st, pi, c) { const o = st.f[1 - pi]; return c.kind === 'SUB' && has(st, pi, 'GRP10') && (o.body <= 10 || o.fat >= 3) ? 1 : 0; }
// resolve.strike, before mitigation
export function dmgPlus(st, a, c, zone) {
  const f = st.f[a], o = st.f[1 - a]; let n = 0;
  if (has(st, a, 'POW4') && f.landed === 0) { n++; mark(st, a, 'POW4'); }
  if (has(st, a, 'POW10') && zone === 'HEAD' && o.head <= 6) { n++; mark(st, a, 'POW10'); }
  return n;
}
// resolve.strike, after the damage landed
export function landed(st, a, zone, dmg) {
  if (zone === 'HEAD' && dmg >= 3 && has(st, a, 'POW7')) { const o = st.f[1 - a]; if (o.sta > 0) { o.sta--; mark(st, a, 'POW7'); } }
}
// resolve.contestRx: d answered with rc, res
export function answered(st, d, rc, res) {
  if (res !== 'FULL') return;
  const f = st.f[d], k = rc.reaction && rc.reaction.kind;
  if (has(st, d, 'SPD7') && (k === 'EVADE' || k === 'PARRY' || k === 'FRAME')) { f.sta = Math.min(st.rules.maxSta, f.sta + 1); mark(st, d, 'SPD7'); }
  if (has(st, d, 'IQ4') && f.nwIq4 !== st.actNo) { f.nwIq4 = st.actNo; f.mom = Math.min(st.rules.momMax, f.mom + 1); mark(st, d, 'IQ4'); }
}
// state.roundOrder: who opens the round
export function opener(st, a) {
  if (st.round < 2 || !st.f) return a;
  const s0 = has(st, 0, 'SPD10'), s1 = has(st, 1, 'SPD10');
  return s0 && !s1 ? 0 : s1 && !s0 ? 1 : a;
}
// state.recovery
export function recPlus(st, f) { return has(st, f.idx, 'CAR7') && f.sta <= 1 ? 1 : 0; }
// turn.endActivation: the hand limit
export function freeHand(st, a) {
  if (!has(st, a, 'IQ7')) return 0;
  const f = st.f[a]; let n = 0;
  for (const iid of f.hand) if (st.C[st.inst[iid]].kind === 'REACTION') n++;
  return Math.min(2, n);
}
// turn.endActivation, before END
export function endTurn(st, a) {
  const f = st.f[a], R = st.rules;
  if (has(st, a, 'GRP7') && st.ground && st.ground.top === a && !f.roundArm.nwTop) { f.roundArm.nwTop = true; f.mom = Math.min(R.momMax, f.mom + 1); mark(st, a, 'GRP7'); }
  if (has(st, a, 'CAR10') && f.fat >= 3 && !f.nwWind) { f.nwWind = true; f.fat = 1; f.sta = Math.min(R.maxSta, f.sta + 2); mark(st, a, 'CAR10'); }
}
// turn.advance, at the bell
export function bell(st) {
  for (const f of st.f) if (has(st, f.idx, 'CAR4')) { f.sta = Math.min(st.rules.maxSta, f.sta + 1); mark(st, f.idx, 'CAR4'); }
}
