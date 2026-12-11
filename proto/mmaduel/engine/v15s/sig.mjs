// SIGNATURE1 (v15s): one signature meter per style, every number a rule key (rules_v15s.json), every meter capped and logged
// (METER p kind v; METER_PAY p kind what when it changes the fight). The v12 engine calls these hooks only when
// st.rules.sigStyle is set (loadV15s / the SIGNATURE1 arms), so v12 / v13 / v14 never reach them.
//   COMBO  (Pressure Boxer)  each landed punch +1 chain (0..comboMax); a punch does +comboDmg per step; a miss or a FULL stop
//                            breaks it; it ends with his turn unless comboCarry. comboRhythm: a full chain at the end of his turn
//                            gives him +1 point and +1 slot next turn (Fable's Rhythm, the second boxer arm).
//   CHOP   (Range Kickboxer) each landed leg kick (chopFrom 1: any landed kick) +1 Chop on the opponent (0..chopMax); at chopAt his steps (MOVE cards) and
//                            slips (EVADE answers) cost +chopCost breath; chopKick: at chopAt the kickboxer's own leg kicks cost
//                            chopKick less (Arena); chopHis: his own kicks cost chopHis more; chopRec: he recovers chopRec less a turn. With LIMPING a retreat pays max(limp, chop) when chopStack is 0 (the cap).
//   CONTROL (Chain Wrestler) each of his turns ended on top or with the opponent on the cage +1 (0..ctlMax); the opponent's
//                            escapes / stand-ups (under) and his pivots / retreats off the cage cost +min(ctlCostMax,
//                            floor(level / ctlStep)) breath; ctlDrain: while under at ctlDrainAt+ he recovers 1 less a turn.
//                            A successful escape clears ctlClear; ctlBreak comes off at each round break.
//   THREAT (BJJ Technician)  each ground step (a pass, a sweep, the back take, a failed submission; thrPull 1: also a guard pull and
//                            a submission that does not finish) +1 (0..thrMax), kept across
//                            rounds; a sweep or a stand-up against him -1; at thrMax his next submission gains thrDouble x progress
//                            and (thrNoCover) Basic Cover cannot answer it; the attempt spends the threat.
import { opp, logEv, limping } from '../v12/state.mjs';

export const KINDS = ['COMBO', 'CHOP', 'CONTROL', 'THREAT'];
export const SWITCH = { COMBO: 'sigCombo', CHOP: 'sigChop', CONTROL: 'sigControl', THREAT: 'sigThreat' };
// The kind fighter p builds, or null when his meter is off (rule switch off, or his seat masked by sigMask in a mirror test).
export function kindOf(st, p) {
  const R = st.rules, k = R.sigStyle && R.sigStyle[st.f[p].id];
  if (!k || !R[SWITCH[k]]) return null;
  if (R.sigMask && !R.sigMask[p]) return null;
  return k;
}
const MAX = (R, k) => (k === 'COMBO' ? R.comboMax : k === 'CHOP' ? R.chopMax : k === 'CONTROL' ? R.ctlMax : R.thrMax);
export const meter = (st, p) => st.f[p].sigV || 0;
function setM(st, p, k, v) {
  const f = st.f[p];
  // NWMAP1 (S615): the meter sits at the tree's root — its cap is min(full, 1 + node points)
  // (rules.nwMapSigCap, written by nwmap1/load1.mjs); off, the full cap as always.
  const cap = st.rules.nwMapSig && st.rules.nwMapSigCap && st.rules.nwMapSigCap[f.id] != null
    ? Math.min(MAX(st.rules, k), st.rules.nwMapSigCap[f.id]) : MAX(st.rules, k);
  const n = Math.max(0, Math.min(cap, v));
  if (n === (f.sigV || 0)) return;
  f.sigV = n;
  logEv(st, 'METER', { p, kind: k, v: n });
}
const pay = (st, p, k, what, n) => logEv(st, 'METER_PAY', { p, kind: k, what, n });

// ---- strikes (resolve.strike): the chain bonus on a landed punch (called after the hit roll, before mitigation)
export function sigDmg(st, a, c) {
  if (kindOf(st, a) !== 'COMBO' || c.family !== 'PUNCH') return 0;
  const v = meter(st, a);
  if (!v) return 0;
  pay(st, a, 'COMBO', 'dmg', v * st.rules.comboDmg);
  return v * st.rules.comboDmg;
}
// after a strike resolves: res = the contest result (null = unanswered), dmg = damage done (0 on a miss / an evaded FULL)
export function sigStrike(st, a, c, zone, dmg, res, missed) {
  const d = opp(a);
  if (kindOf(st, a) === 'COMBO' && c.family === 'PUNCH') {
    if (missed || res === 'FULL') setM(st, a, 'COMBO', 0);
    else if (dmg > 0) setM(st, a, 'COMBO', meter(st, a) + 1);
  } else if (kindOf(st, a) === 'COMBO' && (missed || res === 'FULL')) setM(st, a, 'COMBO', 0);
  if (kindOf(st, a) === 'CHOP' && c.family === 'KICK' && (zone === 'LEGS' || st.rules.chopFrom) && dmg > 0 && res !== 'FULL') setM(st, a, 'CHOP', meter(st, a) + 1);
  void d;
}

// ---- breath (odds.staCost): + for the victim's steps / escapes, - for the kickboxer's own leg kicks (Arena arm)
export function sigCost(st, pi, c) {
  const R = st.rules, o = opp(pi);
  let x = 0;
  if (c.kind === 'REACTION') return 0;
  const ko = kindOf(st, o);
  if (ko === 'CHOP' && R.chopHis && c.family === 'KICK' && meter(st, o) >= R.chopAt) x += R.chopHis; // his own kicks on a chopped leg
  if (ko === 'CHOP' && c.kind === 'MOVE' && meter(st, o) >= R.chopAt) {
    x += R.chopCost;
    if (!R.chopStack && c.retreat && limping(st.f[pi])) x = Math.max(0, x - 1); // the cap: a retreat pays max(limp, chop)
  }
  if (ko === 'CONTROL' && under(st, pi) && escapeCard(st, pi, c)) x += ctlCost(st, o);
  if (R.chopKick && kindOf(st, pi) === 'CHOP' && meter(st, pi) >= R.chopAt && c.family === 'KICK' && c.zones.includes('LEGS')) x -= R.chopKick;
  return x;
}
const ctlCost = (st, w) => Math.min(st.rules.ctlCostMax, Math.floor(meter(st, w) / st.rules.ctlStep));
// under = on his back under the wrestler, or his back on the cage. ctlGuard N (0 off): inside his own open / closed guard (the
// bottom man's attacking place) he counts as under only from Control N.
export const under = (st, pi) => (st.ground && st.ground.top !== pi && !(st.rules.ctlGuard && inGuard(st) && meter(st, 1 - pi) < st.rules.ctlGuard))
  || (!st.ground && st.cage.on === pi && st.cage.n > 0);
const inGuard = (st) => st.ground.pos === 'OPEN_GUARD' || st.ground.pos === 'CLOSED_GUARD';
function escapeCard(st, pi, c) {
  if (st.ground) return c.kind === 'ESCAPE' || c.kind === 'STANDUP';
  return (c.kind === 'MOVE' && (c.retreat || c.effect_id === 'PIVOT_OUT')) || !!c.clinch_break;
}
// the breath a paid answer costs the defender (CHOP: slips and other EVADE answers)
export function sigRxCost(st, d, rc) {
  const o = opp(d);
  if (rc.reaction.kind === 'EVADE' && kindOf(st, o) === 'CHOP' && meter(st, o) >= st.rules.chopAt) return st.rules.chopCost;
  return 0;
}
// the answers the defender may give to card c: the ones he can pay for; no Basic Cover against a THREAT payoff submission
export function sigOpts(st, d, c, opts) {
  if (!st.rules.sigStyle) return opts;
  const a = opp(d), f = st.f[d];
  return opts.filter((i) => {
    const rc = st.C[st.inst[i]];
    if (sigRxCost(st, d, rc) > f.sta) return false;
    if (rc.basic && c.kind === 'SUB' && kindOf(st, a) === 'THREAT' && st.rules.thrNoCover && meter(st, a) >= st.rules.thrMax) return false;
    return true;
  });
}
export function sigReacted(st, d, rc) {
  const x = sigRxCost(st, d, rc);
  if (!x) return;
  st.f[d].sta -= x;
  pay(st, opp(d), 'CHOP', 'slip', x);
}
// a step / escape paid with the meter's tax (resolve.resolveSlot, after the cost is taken)
export function sigPaid(st, a, c) {
  const o = opp(a), R = st.rules;
  if (c.kind === 'REACTION') return;
  const ko = kindOf(st, o);
  if (ko === 'CHOP' && R.chopHis && c.family === 'KICK' && meter(st, o) >= R.chopAt) pay(st, o, 'CHOP', 'kick', R.chopHis);
  if (ko === 'CHOP' && c.kind === 'MOVE' && meter(st, o) >= R.chopAt) logEv(st, 'METER_PAY', { p: o, kind: 'CHOP', what: 'step', n: R.chopCost, limp: limping(st.f[a]) && !!c.retreat });
  if (ko === 'CONTROL' && under(st, a) && escapeCard(st, a, c) && ctlCost(st, o) > 0) pay(st, o, 'CONTROL', 'escape', ctlCost(st, o));
}

// ---- control cards (resolve.control): from = the actor's position before, ok = it worked
export function sigControl(st, a, c, from, ok) {
  const d = opp(a), R = st.rules;
  if (kindOf(st, a) === 'THREAT') {
    if (ok && (c.kind === 'GROUND' || c.kind === 'FOLLOW' || (R.thrPull && (c.kind === 'PULL_GUARD' || (c.kind === 'SUB' && !st.over))))) setM(st, a, 'THREAT', meter(st, a) + 1);
    if (!ok && c.kind === 'SUB') setM(st, a, 'THREAT', meter(st, a) + 1);
  }
  if (kindOf(st, d) === 'THREAT' && ok) {
    const swept = c.kind === 'GROUND' && from.endsWith('_BOTTOM') && st.ground && st.ground.top === a;
    if (swept || c.kind === 'STANDUP' || c.kind === 'ESCAPE' && !st.ground) setM(st, d, 'THREAT', meter(st, d) - 1);
  }
  if (kindOf(st, d) === 'CONTROL' && ok && (c.kind === 'ESCAPE' || c.kind === 'STANDUP')) setM(st, d, 'CONTROL', meter(st, d) - R.ctlClear);
}
// the submission gain with the THREAT payoff (the attempt spends the threat, success or not)
export function sigSubGain(st, a, gain) {
  if (kindOf(st, a) !== 'THREAT' || meter(st, a) < st.rules.thrMax) return gain;
  setM(st, a, 'THREAT', 0);
  pay(st, a, 'THREAT', 'sub', gain * (st.rules.thrDouble - 1));
  return gain * st.rules.thrDouble;
}
// a submission attempt at full threat that was stopped or failed still spends it (called before sigControl's +1)
export function sigSubSpent(st, a, c) {
  if (c.kind === 'SUB' && kindOf(st, a) === 'THREAT' && meter(st, a) >= st.rules.thrMax) { setM(st, a, 'THREAT', 0); pay(st, a, 'THREAT', 'tried', 0); }
}

// ---- the turn (turn.mjs)
export function sigStart(st, a) {
  const f = st.f[a], o = opp(a), R = st.rules;
  if (kindOf(st, a) === 'COMBO' && !R.comboCarry) setM(st, a, 'COMBO', 0);
  f.sigRhythm = 0;
  if (kindOf(st, a) === 'COMBO' && R.comboRhythm && f.sigFull) { f.sigRhythm = 1; pay(st, a, 'COMBO', 'rhythm', 1); }
  f.sigFull = 0;
  if (kindOf(st, o) === 'CHOP' && R.chopRec && meter(st, o) >= R.chopAt && f.sta > 0) { f.sta = Math.max(0, f.sta - R.chopRec); pay(st, o, 'CHOP', 'legs', R.chopRec); }
  if (kindOf(st, o) === 'CONTROL' && R.ctlDrain && under(st, a) && meter(st, o) >= R.ctlDrainAt && f.sta > 0) {
    f.sta -= R.ctlDrain; pay(st, o, 'CONTROL', 'drain', R.ctlDrain);
  }
}
// CONTROL ctlStall: from ctlStallAt the referee waits ctlStall more stalled turns before he stands them up
export function sigStall(st, a) {
  const R = st.rules;
  if (!R.ctlStall || kindOf(st, a) !== 'CONTROL' || meter(st, a) < R.ctlStallAt) return 0;
  if (st.stall[a] >= R.standAfter) logEv(st, 'METER_PAY', { p: a, kind: 'CONTROL', what: 'ride', n: 1 });
  return R.ctlStall;
}
// the extra points / slots this turn (Rhythm)
export const sigAp = (st, pi) => (st.rules.sigStyle ? st.f[pi].sigRhythm || 0 : 0);
export function sigEnd(st, a) {
  const f = st.f[a], o = opp(a);
  if (kindOf(st, a) === 'COMBO') f.sigFull = meter(st, a) >= st.rules.comboMax ? 1 : 0;
  if (kindOf(st, a) === 'CONTROL' && ((st.ground && st.ground.top === a) || (!st.ground && st.cage.on === o && st.cage.n > 0))) setM(st, a, 'CONTROL', meter(st, a) + 1);
}
export function sigBreak(st) {
  const R = st.rules;
  for (const p of [0, 1]) {
    const k = kindOf(st, p);
    if (k === 'CONTROL' && R.ctlBreak) setM(st, p, k, meter(st, p) - R.ctlBreak);
    if (k === 'CHOP' && R.chopBreak) setM(st, p, k, meter(st, p) - R.chopBreak);
    if (k === 'COMBO') setM(st, p, k, 0);
  }
}
// ---- the bots' value of a held meter (sim.side), weight sigW: the meter is worth what it will buy
export function sigValue(st, p) {
  const k = kindOf(st, p), R = st.rules;
  if (!k) return 0;
  const v = meter(st, p), w = R.sigW;
  if (k === 'COMBO') return R.comboCarry ? w * 0.6 * v : 0;
  if (k === 'CHOP') return w * (0.5 * v + (v >= R.chopAt ? 1 : 0));
  if (k === 'CONTROL') return w * 0.6 * v;
  return w * 0.8 * v;
}
