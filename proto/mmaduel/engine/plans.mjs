// Fixed plans: simple policies that ignore the opponent (its health, hand, habits). They see only their own hand,
// their own resources and the shared position (legality needs it). The grid = offence x reaction rule x recover rule.
import { legalPlays, cardOf } from './rules.mjs';

const dmg = (c) => c.effects.reduce((n, e) => n + (e.type === 'DEAL_DAMAGE' ? e.amount : e.type === 'DEAL_DAMAGE_SEQUENCE' ? e.hits.reduce((a, b) => a + b, 0) : 0), 0);
const has = (c, t) => c.effects.some((e) => e.type === t);
const isStrike = (c) => dmg(c) > 0;
const isTD = (c) => has(c, 'START_TAKEDOWN');
const isSub = (c) => has(c, 'CREATE_SUBMISSION');
const isAdv = (c) => has(c, 'CHANGE_GROUND_POSITION') || has(c, 'SWAP_TOP_CONTROL');
const isEscape = (c) => has(c, 'STAND_UP') || has(c, 'GROUND_ESCAPE') || has(c, 'SWAP_TOP_CONTROL');
const isIn = (c, p) => (p && p.zone === 'CLOSER') || c.effects.some((e) => e.type === 'CHANGE_RANGE' && e.direction === 'CLOSER');
const isSetup = (c) => c.type === 'SETUP' && !has(c, 'BAIT_REACTION_WINDOW');

function pickBest(st, plays, filter, score) {
  let best = null, bv = -Infinity;
  for (const p of plays) { const c = cardOf(st, p.iid); if (!filter(c, p)) continue; const v = score(c, p); if (v > bv) { bv = v; best = p; } }
  return best;
}
const byDmg = (zonePref) => (c, p) => dmg(c) * 10 + (p.zone === zonePref ? 5 : 0) - c.stamina_cost;

// Shared fallback chain once the plan's own choice is not legal.
function fallback(st, pi, plays) {
  const g = st.ground;
  if (g) {
    if (g.top === pi) return pickBest(st, plays, isStrike, byDmg('HEAD')) || pickBest(st, plays, isAdv, () => 0) || pickBest(st, plays, isSub, () => 0);
    return pickBest(st, plays, isEscape, (c) => -c.stamina_cost) || pickBest(st, plays, isSub, () => 0)
      || pickBest(st, plays, (c) => c.id === 'reset_distance', () => 0);
  }
  return pickBest(st, plays, isStrike, byDmg('HEAD')) || (st.range === 'LONG' ? pickBest(st, plays, isIn, () => 0) : null);
}

const OFFENCE = {
  HEAD: (st, pi, P) => pickBest(st, P, (c, p) => isStrike(c) && p.zone === 'HEAD', byDmg('HEAD')),
  BODY: (st, pi, P) => pickBest(st, P, (c, p) => isStrike(c) && p.zone === 'BODY', byDmg('BODY')),
  LEGS: (st, pi, P) => pickBest(st, P, (c, p) => isStrike(c) && p.zone === 'LEGS', byDmg('LEGS')) || pickBest(st, P, isStrike, byDmg('LEGS')),
  MAX: (st, pi, P) => pickBest(st, P, isStrike, byDmg('HEAD')),
  TD: (st, pi, P) => (st.ground ? null : pickBest(st, P, isTD, (c) => c.effects[0].control || 0)) || (st.ground && st.ground.top === pi ? pickBest(st, P, isAdv, () => 0) : null),
  SUB: (st, pi, P) => pickBest(st, P, isSub, () => 0) || (st.ground ? pickBest(st, P, isAdv, () => 0) : pickBest(st, P, isTD, () => 0) || pickBest(st, P, (c) => has(c, 'ENTER_CLINCH'), () => 0)),
  COMBO: (st, pi, P) => (st.f[pi].combo >= 1 && pickBest(st, P, (c) => isStrike(c) && c.tags.includes('FINISHER'), byDmg('HEAD')))
    || pickBest(st, P, isStrike, (c) => -c.stamina_cost * 10 + dmg(c)),
  CLINCH: (st, pi, P) => {
    if (st.clinch) return (!(st.clinch.ctrl === pi && st.clinch.adv >= 2) && pickBest(st, P, (c) => has(c, 'CHANGE_CLINCH_CONTROL'), () => 0))
      || pickBest(st, P, (c) => isStrike(c) && (c.valid_positions || []).includes('CLINCH'), byDmg('HEAD')) || pickBest(st, P, isTD, () => 0);
    return pickBest(st, P, (c) => has(c, 'ENTER_CLINCH'), () => 0) || (st.range !== 'CLOSE' && !st.ground ? pickBest(st, P, isIn, () => 0) : null);
  },
  FEINT: (st, pi, P) => pickBest(st, P, (c) => has(c, 'BAIT_REACTION_WINDOW'), () => 0) || pickBest(st, P, isStrike, byDmg('HEAD')),
  SETUP: (st, pi, P) => pickBest(st, P, isSetup, () => 0) || pickBest(st, P, isStrike, byDmg('HEAD')),
  PASSIVE: () => null,
};

const REACT = {
  NEVER: () => null,
  FIRST: (st, pi, q, opts) => opts[0],
  BIG: (st, pi, q, opts) => {
    if (q.kind === 'FEINT') return null;
    if (q.kind === 'STRIKE') return dmg(q.c) >= 4 ? opts[0] : null;
    return q.kind === 'CLINCH' ? null : opts[0];
  },
  BLOCK: (st, pi, q, opts) => (q.kind === 'FEINT' ? null : opts.find((i) => cardOf(st, i).reaction?.kind === 'BLOCK') ?? null),
};

export function makePlan(off, rx, rec = 4) {
  return {
    name: off + '/' + rx + '/rec' + rec,
    act(st, pi) {
      const P = legalPlays(st, pi);
      if (!P.length) return null;
      const f = st.f[pi];
      if (rec && f.sta < rec) { const r = pickBest(st, P, (c) => c.type === 'RECOVERY', () => 0); if (r) return r; }
      if (off === 'PASSIVE') return null;
      return OFFENCE[off](st, pi, P) || fallback(st, pi, P);
    },
    react: (st, pi, q, opts) => REACT[rx](st, pi, q, opts),
  };
}
export const OFFENCES = Object.keys(OFFENCE);
export const REACTIONS = Object.keys(REACT);
export function allPlans() {
  const out = [];
  for (const o of OFFENCES) for (const r of REACTIONS) out.push([o, r, 4]);
  for (const o of ['MAX', 'TD', 'HEAD', 'BODY']) for (const rec of [0, 6]) out.push([o, 'BLOCK', rec]);
  return out;
}
