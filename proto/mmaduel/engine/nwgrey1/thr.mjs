// NWGREY1 (S611) the threshold rules: one rule per bar at 4 / 7 / 10, each one you can see happen, never the crit, never a free Read.
// Off unless rules.nwThr = { fighterId: { POW4: 1, ... } } (written by load_nw.mjs from the build's bars and the arm's enabled list);
// absent = every log byte-identical (check_nwgrey1 N4). The engine calls these from one-line hooks (v12 odds / resolve / state / turn).
// No import from the engine (the hooks sit in modules this one would import): rattled / winded / gassed are read inline.
// NWGREY3: the trees (rules.nwTree, nwgrey3/tree3.mjs) ride the same hooks; rules.nwCap = Arena's caps (one bonus of each kind a card:
// hit / damage / breath / control at most +1 from the build; his breath -1 at most an event; +1 Momentum a round from all build
// triggers together). Both off = every path below is NWGREY1/2's, byte for byte.
import * as T3 from '../nwgrey3/tree3.mjs';
import * as T4 from '../nwgrey4/tree4.mjs'; // NWGREY4: every art's trees on one budget (rules.nwTree === 4)
const TT = (st) => (st.rules.nwTree === 4 ? T4 : T3);
export const RULES = {
  POW4: 'Heavy hands: the first strike that lands each turn +1 damage (NWGREY2 v2: the first strike that lands in round 2 and in round 3 +1 damage)',
  POW7: 'Wobble: a landed head hit of 3+ damage also takes 1 breath off him',
  POW10: 'Finisher: a strike that lands on a rattled head +1 damage',
  SPD4: 'Quick hands: his FAST strikes (jabs, body jab, teep, fast ground strikes) +1 hit (NWGREY2 v2: the first FAST strike that lands in round 1 +1 damage)',
  SPD7: 'Slip and go: a FULL evade, parry or frame gives him 1 breath back',
  SPD10: 'Initiative: he opens rounds 2 and 3 (if both have it, the coin stands)',
  GRP4: 'Scrambler: escapes and stand-ups cost him 1 less breath',
  GRP7: 'Top pressure: ending his turn on top +1 Momentum, once a round',
  GRP10: 'Trapper: his submissions +1 control on a winded or gassed man',
  IQ4: 'Counter sense: a FULL answer +1 Momentum, once a turn (NWGREY2 v2: once a round)',
  IQ7: 'Clean hands: answer cards in hand do not count toward the hand limit (2 at most)',
  IQ10: 'Cool head: rattled takes nothing off his hits',
  CAR4: 'Second lungs: +1 breath at every bell',
  CAR7: 'Second breath: a turn that starts on 0-1 breath gets 1 more back',
  CAR10: 'Second wind: once a bout, the first time he is gassed it clears (fatigue to 1) and he gets 2 breath',
};
// NWGREY2 (six bars): Grappling split into Wrestling and Ground; these fill the empty steps, on the hooks above (no new engine line)
export const RULES2 = {
  W4: 'Chain wrestling: his takedowns and clinch entries cost 1 less breath',
  W10: 'Mat return: his takedowns +1 control on a winded or gassed man',
  G7: 'Guard game: his ground moves +1 control while he is on the bottom',
};
// NWGREY2 v2: CAR7 logged when it pays (recovery runs once a turn on the real state); the other passive rules are counted from the
// bout log by the runner (nwgrey2/run2.mjs: the owner's played cards), since the bots price their options through the same odds
const markP = (st, p, k) => { if (st.rules.nwThrV >= 2) mark(st, p, k); };
const has = (st, pi, k) => { const t = st.rules.nwThr[st.f[pi].id]; return !!(t && t[k]); };
const mark = (st, p, k) => { if (st.log) st.log.push({ t: 'NW', r: st.round, a: st.actNo, p, k }); };
const capd = (st, n) => (st.rules.nwCap ? Math.max(-1, Math.min(1, n)) : n);
// NWGREY3 the shared Momentum cap: with nwCap, at most +1 a round from every build trigger together
function momUp(st, f) {
  if (st.rules.nwCap) { if (f.nwMomR === st.round) return false; f.nwMomR = st.round; }
  f.mom = Math.min(st.rules.momMax, f.mom + 1); return true;
}
// odds.attackScore
export function hitPlus(st, pi, c) {
  const f = st.f[pi]; let n = 0;
  if (has(st, pi, 'SPD4') && c.timing === 'FAST' && !(st.rules.nwThrV >= 2)) n++; // v2: moved to dmgPlus (+1 hit on every fast strike fired 4.6 a bout)
  if (has(st, pi, 'IQ10') && f.head <= 6) n++;
  if (st.rules.nwTree) n += TT(st).hitPlus(st, pi, c, has); // NWGREY3 trees
  return capd(st, n);
}
// odds.staCost
export function staLess(st, pi, c) {
  let n = 0;
  if (has(st, pi, 'GRP4') && (c.kind === 'ESCAPE' || c.kind === 'STANDUP')) n = 1;
  else if (has(st, pi, 'W4') && (c.kind === 'TAKEDOWN' || c.kind === 'CLINCH')) n = 1;
  if (st.rules.nwTree) n += TT(st).staLess(st, pi, c, has); // NWGREY3 trees (Heavy hips makes it negative: his escapes cost more)
  return capd(st, n);
}
// odds.ctrlAtt
export function ctrlPlus(st, pi, c) {
  const o = st.f[1 - pi], worn = o.body <= 10 || o.fat >= 3;
  let n = 0;
  if (c.kind === 'SUB' && has(st, pi, 'GRP10') && worn) n++;
  if (c.kind === 'TAKEDOWN' && has(st, pi, 'W10') && worn) n++;
  if (c.kind === 'GROUND' && has(st, pi, 'G7') && st.ground && st.ground.top !== pi) n++;
  if (st.rules.nwTree) n += TT(st).ctrlPlus(st, pi, c, has); // NWGREY3 trees
  return capd(st, n);
}
// resolve.strike, before mitigation
export function dmgPlus(st, a, c, zone) {
  const f = st.f[a], o = st.f[1 - a]; let n = 0;
  if (has(st, a, 'POW4') && (st.rules.nwThrV >= 2 ? st.round >= 2 && f.nwPow4R !== st.round : f.landed === 0)) { n++; f.nwPow4R = st.round; mark(st, a, 'POW4'); } // NWGREY2 v2: rounds 2 and 3, once each (v1 fired 4-5 a bout; once a round: 2.8, +6.0)
  if (has(st, a, 'POW10') && zone === 'HEAD' && o.head <= 6) { n++; mark(st, a, 'POW10'); }
  if (st.rules.nwThrV >= 2 && has(st, a, 'SPD4') && c.timing === 'FAST' && st.round === 1 && !f.nwSpd4R) { n++; f.nwSpd4R = 1; mark(st, a, 'SPD4'); } // NWGREY2 v2 Quick hands: round 1, once (once a round: 2.6 fires, +9.0)
  if (st.rules.nwTree) n += TT(st).dmgPlus(st, a, c, zone, has, mark); // NWGREY3 trees
  return capd(st, n);
}
// resolve.strike, after the damage landed
export function landed(st, a, zone, dmg) {
  if (!st.rules.nwTree && !st.rules.nwCap) { if (zone === 'HEAD' && dmg >= 3 && has(st, a, 'POW7')) { const o = st.f[1 - a]; if (o.sta > 0) { o.sta--; mark(st, a, 'POW7'); } } return; }
  const o = st.f[1 - a]; let n = 0; // NWGREY3: the ladder's Wobble + the trees, his breath -1 at most (nwCap)
  if (zone === 'HEAD' && dmg >= 3 && has(st, a, 'POW7')) { n++; mark(st, a, 'POW7'); }
  if (st.rules.nwTree) n += TT(st).landed(st, a, zone, dmg, has, mark);
  o.sta = Math.max(0, o.sta - capd(st, n));
}
// resolve.contestRx: d answered with rc, res
export function answered(st, d, rc, res) {
  if (st.rules.nwTree) { const g = TT(st).answered(st, d, rc, res, has, mark), f = st.f[d]; if (g.sta) f.sta = Math.min(st.rules.maxSta, f.sta + g.sta); if (g.mom) momUp(st, f); } // NWGREY3 trees (round 2: any answer that does not FAIL)
  if (res !== 'FULL') return;
  const f = st.f[d], k = rc.reaction && rc.reaction.kind;
  if (has(st, d, 'SPD7') && (k === 'EVADE' || k === 'PARRY' || k === 'FRAME')) { f.sta = Math.min(st.rules.maxSta, f.sta + 1); mark(st, d, 'SPD7'); }
  if (has(st, d, 'IQ4') && (st.rules.nwThrV >= 2 ? f.nwIq4R !== st.round : f.nwIq4 !== st.actNo)) { f.nwIq4 = st.actNo; f.nwIq4R = st.round; if (st.rules.nwCap) momUp(st, f); else f.mom = Math.min(st.rules.momMax, f.mom + 1); mark(st, d, 'IQ4'); } // NWGREY2 v2: once a round
}
// state.roundOrder: who opens the round
export function opener(st, a) {
  if (st.round < 2 || !st.f) return a;
  const s0 = has(st, 0, 'SPD10') || (!!st.rules.nwTree && TT(st).opens(st, 0, has)), s1 = has(st, 1, 'SPD10') || (!!st.rules.nwTree && TT(st).opens(st, 1, has)); // NWGREY3 Ring general
  return s0 && !s1 ? 0 : s1 && !s0 ? 1 : a;
}
// NWGREY2 live Cardio (rules.nwCar = { fighterId: rate }): breath back +rate a turn, paid in whole points (rate 0.5 = +1 every other
// turn of his). f.nwCarN counts his turns (turn.startActivation); read here without changing it, so a look-ahead clone agrees.
export function carPlus(st, f) {
  const rate = st.rules.nwCar[f.id] || 0, n = f.nwCarN || 0, x = Math.floor((n + 1) * rate + 1e-9) - Math.floor(n * rate + 1e-9);
  if (x > 0) mark(st, f.idx, 'CARL');
  return x;
}
// state.recovery
export function recPlus(st, f) { if (has(st, f.idx, 'CAR7') && f.sta <= 1) { markP(st, f.idx, 'CAR7'); return 1; } if (st.rules.nwTree && TT(st).recLow(st, f, has)) { mark(st, f.idx, 'WG6'); return 1; } return 0; } // NWGREY3 Second breath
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
  if (has(st, a, 'GRP7') && st.ground && st.ground.top === a && !f.roundArm.nwTop) { f.roundArm.nwTop = true; if (R.nwCap) momUp(st, f); else f.mom = Math.min(R.momMax, f.mom + 1); mark(st, a, 'GRP7'); }
  if (R.nwTree) { const g = TT(st).endTurn(st, a, has, mark), o = st.f[1 - a]; if (g.mom) momUp(st, f); if (g.his) o.sta = Math.max(0, o.sta - capd(st, g.his)); if (g.own) f.sta = Math.min(R.maxSta, f.sta + g.own); } // NWGREY3 trees
  if (has(st, a, 'CAR10') && f.fat >= 3 && !f.nwWind) { f.nwWind = true; f.fat = 1; f.sta = Math.min(R.maxSta, f.sta + 2); mark(st, a, 'CAR10'); }
}
// turn.advance, at the bell
export function bell(st) {
  for (const f of st.f) if (has(st, f.idx, 'CAR4')) { f.sta = Math.min(st.rules.maxSta, f.sta + 1); mark(st, f.idx, 'CAR4'); }
  else if (st.rules.nwTree && TT(st).bellSta(st, f.idx, has)) { f.sta = Math.min(st.rules.maxSta, f.sta + TT(st).bellSta(st, f.idx, has)); mark(st, f.idx, st.rules.nwTree === 4 ? T4.bellCode(st, f.idx, has) : has(st, f.idx, 'BP6') ? 'BP6' : 'WG8'); } // NWGREY3 Grit / Second lungs
}
