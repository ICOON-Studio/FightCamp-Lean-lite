// GUARDPOOL1 (rules v15g candidate): Guard as a pool that soaks several hits. Every rule here is a rule key that is off
// (undefined / 0) in v12, v13 and v14, so their logs do not move. The v12 engine calls these through small flag-gated hooks:
//   resolve.mjs  resolveSlot -> afterReact (breath, GUARD_SET), reactOptions -> filterOpts, strike -> soak (GUARD_SOAK)
//   turn.mjs     startActivation -> turnStart (the pool is lost at turn end; the passive pool is set)
//   bots.mjs     cost -> botCost, prevented -> isGuard (a Guard is valued only here), react -> pickGuard, tellDefender -> blindGuard
// Keys (named once, in rules_v15g.json):
//   guardPool      N: a GUARD answer (card 'guard'): N points on the whole body; each point stops one point of damage, hit by hit,
//                  through the attacker's whole turn; what is left is lost at turn end. 0 = off (no Guard card offered).
//   guardZonePool  N: the zone Guard answers (guard_head / guard_body / guard_legs): N points on one zone only. 0 = off.
//   coverGuard     N: Basic Cover stops being a contested block and becomes a Guard of N on the whole body. 0 = off.
//   guardPassive   N: a passive Guard of N every enemy turn that soaks only the hits you did NOT answer. 0 = off.
//   rxBreathSpec / rxBreathGuard / rxBreathCover: breath an answer costs (a specialist card / a Guard / Basic Cover). 0 = off.
//   guardPerHit    N: the Guard soaks at most N points of any one hit (many small hits drain it, one big shot only dents it). 0 = no cap.
//   guardCtrl      N: a control attack (takedown, clinch entry, ground advance, submission) into a whole-body Guard with points left
//                  loses N control and uses one point. 0 = off (the Guard stops damage only).
import { logEv, opp, pmod } from '../v12/state.mjs';
import { cardOf, hitChance, attackScore, defenseScore, critChance, ctrlAtt, ctrlDef, ctrlChance } from '../v12/odds.mjs';
import { harm } from '../v12/bots.mjs';
import { publicStrip } from '../v12/view.mjs';

export const KEYS15 = ['guardPool', 'guardZonePool', 'coverGuard', 'guardPassive', 'rxBreathSpec', 'rxBreathGuard', 'rxBreathCover', 'guardPerHit', 'guardCtrl'];
export const on = (st) => { const R = st.rules; return !!(R.guardPool || R.guardZonePool || R.coverGuard || R.guardPassive || R.rxBreathSpec || R.rxBreathGuard || R.rxBreathCover); };

// The pool an answer card sets: { n, zone } (zone 'ALL' = the whole body), or null when it is not a Guard under these rules.
export function guardOf(st, rc) {
  if (!rc || !rc.reaction) return null;
  const R = st.rules, k = rc.reaction.kind;
  if (k === 'GUARD') {
    const z = rc.reaction.guardZone || 'ALL', n = z === 'ALL' ? R.guardPool : R.guardZonePool;
    return n > 0 ? { n, zone: z } : null;
  }
  if (k === 'COVER' && rc.basic && R.coverGuard > 0) return { n: R.coverGuard, zone: 'ALL' };
  return null;
}
export const isGuard = (st, rc) => guardOf(st, rc) != null;
export function breathOf(st, rc) {
  const R = st.rules;
  if (isGuard(st, rc)) return R.rxBreathGuard || 0;
  return rc.basic ? R.rxBreathCover || 0 : R.rxBreathSpec || 0;
}
// A Guard card that its own size key leaves off is never offered; an answer he cannot pay the breath for is not offered.
export function filterOpts(st, d, opts) {
  const o = st.f[d];
  return opts.filter((i) => { const rc = cardOf(st, i); return (rc.reaction.kind !== 'GUARD' || isGuard(st, rc)) && o.sta >= breathOf(st, rc); });
}
// Called once a slot's reaction window closed (rc = the answer or null). Charges the breath, sets the pool, remembers whether this
// slot was answered (the passive pool soaks only unanswered hits). Returns the card the contest sees: null for a Guard (no contest).
export function afterReact(st, d, rc) {
  st.g15ans = !!rc;
  if (!rc) return rc;
  const b = breathOf(st, rc), o = st.f[d];
  if (b) { o.sta = Math.max(0, o.sta - b); logEv(st, 'RX_BREATH', { p: d, card: rc.id, sta: b }); }
  const g = guardOf(st, rc);
  if (!g) return rc;
  o.gN = g.n; o.gZ = g.zone;
  logEv(st, 'GUARD_SET', { p: d, n: g.n, zone: g.zone, by: rc.id });
  return null;
}
// Damage d of a landed strike on fighter p's zone: the Guard pool soaks first, then the passive pool (only if this slot was not
// answered). Each soaked point is logged with what is left, so the page can draw the pool draining.
export function soak(st, p, zone, dmg) {
  const f = st.f[p];
  let left = dmg;
  if (left > 0 && f.gN > 0 && (f.gZ === 'ALL' || f.gZ === zone)) {
    const s = Math.min(f.gN, left, st.rules.guardPerHit || Infinity); f.gN -= s; left -= s;
    logEv(st, 'GUARD_SOAK', { p, d: s, left: f.gN, zone, pool: 'guard' });
  }
  if (left > 0 && f.pN > 0 && !st.g15ans) {
    const s = Math.min(f.pN, left); f.pN -= s; left -= s;
    logEv(st, 'GUARD_SOAK', { p, d: s, left: f.pN, zone, pool: 'passive' });
  }
  return left;
}
// A control attack's score against a whole-body Guard with points left (guardCtrl): N less, one point used. Called by control().
export function ctrlSoak(st, p, c, att) {
  const f = st.f[p], N = st.rules.guardCtrl;
  if (!N || !(f.gN > 0) || f.gZ !== 'ALL' || c.tell !== 'ATTACK') return att;
  f.gN -= 1;
  logEv(st, 'GUARD_SOAK', { p, d: 1, left: f.gN, zone: 'CONTROL', pool: 'guard', ctrl: N });
  return att - N;
}
// A new activation: every pool left from the last turn is lost; the defender gets his passive pool.
export function turnStart(st) {
  for (const f of st.f) { f.gN = 0; f.gZ = null; f.pN = 0; }
  const n = st.rules.guardPassive || 0, d = opp(st.active);
  if (n > 0) { st.f[d].pN = n; logEv(st, 'GUARD_SET', { p: d, n, zone: 'ALL', by: 'passive' }); }
}

// ---------- the bots ----------
// The bot's price of an answer: its breath (0.5 a point), on top of the card / token price bots.mjs charges.
export const botCost = (st, rc) => (on(st) ? 0.5 * breathOf(st, rc) : 0);
const ZW = { HEAD: 1.3, BODY: 1.0, LEGS: 0.9 };
// Expected damage-in-harm-units the Guard g soaks over the attack cards still to come this turn (k = the card resolving now),
// each card's belief from the defender's own model (beliefAt(slot)). The pool drains in order by the expected soak.
export function guardValue(st, a, g, k, beliefAt) {
  const d = opp(a), D = defenseScore(st, d);
  let pool = g.n, v = 0;
  const cap = st.rules.guardPerHit || Infinity;
  for (let j = k; j < st.plan.cards.length && pool > 0; j++) {
    const s = st.plan.cards[j];
    if (s.tell !== 'ATTACK' || s.resolved && j !== k) continue;
    let exp = 0, ev = 0;
    for (const b of beliefAt(s.start)) {
      if (b.c.kind !== 'STRIKE' && st.rules.guardCtrl && g.zone === 'ALL' && b.c.tell === 'ATTACK' && b.c.kind !== 'FEINT' && pool >= 1) {
        const h = harm(st, a, b.c, b.z), after = ctrlChance(st, a, b.c, ctrlAtt(st, a, b.c) - st.rules.guardCtrl, ctrlDef(st, d, b.c)) / 100;
        exp += b.w; ev += b.w * Math.max(0, h.ch - after) * h.w; continue;
      }
      if (b.c.kind !== 'STRIKE' || (g.zone !== 'ALL' && b.z !== g.zone)) continue;
      const hit = hitChance(attackScore(st, a, b.c, false), D) / 100, cr = critChance(st, a, b.c) / 100;
      const eff = Math.max(0, b.c.dmg + pmod(st.f[a].s.power)) + 2 * cr, sk = Math.min(pool, eff, cap);
      exp += b.w * hit * sk; ev += b.w * hit * sk * (ZW[b.z] || 1);
    }
    v += ev; pool -= exp;
  }
  return v;
}
// LOOKAHEAD's Guard choice: the best Guard among the options, taken when it beats both the best answer now and the best later.
export function pickGuard(st, a, k, opts, beliefAt, nowV, laterV, cost) {
  let best = null, bv = -Infinity;
  for (const iid of opts) {
    const g = guardOf(st, cardOf(st, iid));
    if (!g) continue;
    const v = guardValue(st, a, g, k, beliefAt) - cost(st, iid);
    if (v > bv) { bv = v; best = iid; }
  }
  return best != null && bv > Math.max(0.25, nowV, laterV) ? best : null;
}
// The blind defender (inside simulations, GREEDY, the tell-only plans): a Guard when two or more attacks are still to come.
export function blindGuard(st, k, opts) {
  const gs = opts.filter((i) => isGuard(st, cardOf(st, i)));
  if (!gs.length) return null;
  let n = 0;
  for (let j = k; j < st.plan.cards.length; j++) if (st.plan.cards[j].tell === 'ATTACK') n++;
  if (n < 2) return null;
  const pick = (z) => gs.find((i) => guardOf(st, cardOf(st, i)).zone === z);
  return pick('ALL') ?? pick('HEAD') ?? gs[0];
}
export { publicStrip };
