// Shared bot machinery (MMACORE2): plan enumeration on the commit projection, determinized simulation, evaluation.
import { cloneState, opp, pmod, recovery } from './state.mjs';
import { cardOf, canPlay, oddsFor, staCost } from './odds.mjs';
import { resolveSlot } from './resolve.mjs';
import { endActivation } from './turn.mjs';
import { judgePoints, PROFILES } from './judges.mjs';
import { shuffle } from '../rng.mjs';

// Every legal plan (ordered card list with targets) up to 3 AP, built on the success projection (the commit rule).
export function enumeratePlans(st, pi, cap = 180) {
  const out = [[]];
  const mk = (force) => { const r = cloneState(st); r.force = force; r.plan = { pi, cards: [] }; return r; };
  const step = (p, c, iid, z, ap) => {
    const q = cloneState(p), f = q.f[pi];
    f.hand.splice(f.hand.indexOf(iid), 1);
    if (c.once_act) f.onceAct.push(c.id);
    if (c.once_round) f.onceRound.push(c.id);
    if (c.once_fight) f.onceFight.push(c.id);
    q.plan.cards.push({ iid, zone: z, start: ap, width: c.ap, tell: c.tell, timing: c.timing });
    const proj = cloneState(q);
    resolveSlot(q, null, q.plan.cards.length - 1);
    return { q, proj };
  };
  // ps = [success projection, fail projection]; a card is legal if it is legal on either (the commit rule).
  const rec = (ps, plan, ap) => {
    if (out.length >= cap) return;
    const live = ps.filter((p) => !p.over);
    if (!live.length) return;
    const seen = new Set();
    for (const iid of live[0].f[pi].hand) {
      const c = cardOf(st, iid);
      if (seen.has(c.id) || c.kind === 'REACTION' || ap + c.ap > st.rules.ap) continue;
      seen.add(c.id);
      const okS = !ps[0].over && canPlay(ps[0], pi, c), okF = !ps[1].over && canPlay(ps[1], pi, c);
      if (!okS && !okF) continue;
      for (const z of c.zones.length ? c.zones : [null]) {
        const s = okS ? step(ps[0], c, iid, z, ap) : null, f = okF ? step(ps[1], c, iid, z, ap) : null;
        const np = plan.concat([{ iid, zone: z, proj: (s || f).proj }]);
        out.push(np);
        if (out.length >= cap) return;
        rec([s ? s.q : ps[0], f ? f.q : ps[1]].map((p, i) => (p === ps[i] ? Object.assign(cloneState(p), { over: { stale: true } }) : p)), np, ap + c.ap);
      }
    }
  };
  rec([mk('success'), mk('fail')], [], 0);
  return out;
}
export const stripPlan = (plan) => plan.map((x) => ({ iid: x.iid, zone: x.zone }));

// A determinized copy for one sample: own rng, the opponent's unseen cards re-dealt, own draw order re-shuffled.
export function determinize(st, me, rng) {
  const s = cloneState(st);
  s.rng = rng.u32();
  const o = s.f[opp(me)];
  const pool = o.hand.concat(o.draw);
  shuffle(s, pool);
  o.hand = pool.slice(0, o.hand.length); o.draw = pool.slice(o.hand.length);
  shuffle(s, s.f[me].draw);
  return s;
}

// Commit without the projection check (the plan came from enumeratePlans on the same hand).
export function fastCommit(s, pi, plan) {
  let slot = 0;
  const f = s.f[pi];
  s.plan = { pi, cards: plan.map((x) => {
    const c = cardOf(s, x.iid);
    f.hand.splice(f.hand.indexOf(x.iid), 1);
    if (c.once_act) f.onceAct.push(c.id);
    if (c.once_round) f.onceRound.push(c.id);
    if (c.once_fight) f.onceFight.push(c.id);
    const r = { iid: x.iid, zone: x.zone, start: slot, width: c.ap, tell: c.tell, timing: c.timing, revealed: false, resolved: false };
    slot += c.ap;
    return r;
  }) };
}
export function simulate(st, me, plan, rng, defender) {
  const s = determinize(st, me, rng);
  s.log = null;
  fastCommit(s, me, plan);
  const ctl = []; ctl[opp(me)] = defender; ctl[me] = { read: () => null, react: () => null };
  for (let k = 0; k < s.plan.cards.length && !s.over; k++) resolveSlot(s, ctl, k);
  if (!s.over) endActivation(s, null);
  s.plan = null;
  return evaluate(s, me);
}

const POS = { OPEN_GUARD: 1.5, CLOSED_GUARD: -0.5, HALF_GUARD: 2.5, SIDE_CONTROL: 4, MOUNT: 6, BACK_CONTROL: 7 };
const SUBV = [0, 3, 7, 14, 30];
const hurt = (h, max) => (max - h) + 20 * Math.pow(1 - h / max, 3);
function side(st, p) {
  const f = st.f[p], R = st.rules;
  let v = -(hurt(f.head, R.head) * 1.3 + hurt(f.body, R.body) * 1.0 + hurt(f.legs, R.legs) * 0.9);
  v += 0.5 * Math.min(f.sta, 6) + 0.15 * Math.max(0, f.sta - 6) - 1.2 * f.fat + 0.3 * f.hand.length + 0.9 * f.reads + 0.15 * f.mom + 0.3 * recovery(st, f);
  let rx = 0; for (const iid of f.hand) if (cardOf(st, iid).kind === 'REACTION') rx++;
  v += 0.5 * Math.min(rx, 3);
  if (st.ground) v += (st.ground.top === p ? 1 : -1) * POS[st.ground.pos] * (st.ground.top === p ? groundSkill(f) : 1);
  if (st.kd && st.kd.down === p) v -= 3;
  if (st.sub && st.sub.att === p) v += SUBV[Math.min(4, st.sub.progress)];
  if (st.ground && st.ground.top === p && st.stall[p] >= 1) v -= 1.5;
  if (!st.ground && !st.kd) v += 2 * rangeFit(st, p);
  if (st.clinch) v += 0.5 * (f.s.wrestling - 3);
  v += 0.4 * judgePoints(st.score[st.round - 1][p], PROFILES.BALANCED);
  return v;
}
const groundSkill = (f) => 0.6 + 0.15 * f.s.grappling;
// Share of a fighter's attack cards (public decklist) that are legal at the current standing range: where he wants to be.
const fitCache = new Map();
function rangeFit(st, p) {
  const r = st.clinch ? 'CLINCH' : st.range, key = st.decks[p].join() + r;
  let v = fitCache.get(key);
  if (v === undefined) {
    let n = 0, ok = 0;
    for (const id of st.decks[p]) {
      const c = st.C[id];
      if (c.tell !== 'ATTACK' || c.kind === 'FEINT' || !c.ranges.length) continue;
      n++;
      if (r === 'CLINCH' ? c.ranges.includes('CLOSE') && !c.no_clinch : c.ranges.includes(r)) ok++;
      else if (r === 'CLINCH' && c.positions.includes('CLINCH')) ok++;
    }
    v = n ? ok / n : 0;
    fitCache.set(key, v);
  }
  return v;
}
export function evaluate(st, me) {
  if (st.over) return st.over.winner === me ? 1e4 : st.over.winner < 0 ? 0 : -1e4;
  let v = side(st, me) - side(st, opp(me));
  // completed rounds on the balanced card
  for (let r = 0; r < st.round - 1; r++) {
    const a = judgePoints(st.score[r][me], PROFILES.BALANCED), b = judgePoints(st.score[r][opp(me)], PROFILES.BALANCED);
    v += a > b ? 3 : a < b ? -3 : 0;
  }
  return v;
}

// Immediate expected value of one card on a projection state (GREEDY and the fixed plans): no opponent model.
export const ZW = { HEAD: 1.3, BODY: 1.0, LEGS: 0.9 };
export function quickEV(p, pi, c, zone) {
  const f = p.f[pi];
  const od = oddsFor(p, pi, c, zone);
  switch (c.kind) {
    case 'STRIKE': return (od.hit / 100) * (Math.max(0, c.dmg + pmod(f.s.power)) + 2 * od.crit / 100) * ZW[zone] + (zone === 'HEAD' && c.dmg + pmod(f.s.power) >= 5 ? 1.5 : 0);
    case 'TAKEDOWN': return (od.chance / 100) * 5;
    case 'CLINCH': return (od.chance / 100) * 1.2;
    case 'PULL_GUARD': return (od.chance / 100) * (f.s.grappling >= 4 ? 4 : 0);
    case 'GROUND': return (od.chance / 100) * 2.5;
    case 'SUB': return (od.chance / 100) * (4 + 3 * (p.sub && p.sub.att === pi ? p.sub.progress : 0));
    case 'FOLLOW': return f.s.grappling >= 3 ? (od.chance / 100) * 3 : -1;
    case 'ESCAPE': case 'STANDUP': return (od.chance / 100) * 4;
    case 'RECOVERY': return f.sta <= 4 ? 3 : 0.3;
    case 'SETUP': case 'SPECIAL': return 0.8;
    case 'FEINT': return 0.6;
    case 'MOVE': return 0.05;
  }
  return 0;
}
export function planEV(st, pi, plan) {
  let v = 0;
  for (const x of plan) { const c = cardOf(st, x.iid); v += quickEV(x.proj, pi, c, x.zone) - 0.25 * staCost(x.proj, pi, c); }
  return v;
}
