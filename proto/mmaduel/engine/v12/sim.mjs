// v1.2 (MMACORE3): v11 bot machinery + basic actions in every plan (once each), 0-AP cards taking a slot, cage / momentum
// in the evaluation. Shared bot machinery (MMACORE2): plan enumeration on the commit projection, determinized simulation, evaluation.
import { cloneState, opp, pmod, recovery } from './state.mjs';
import { cardOf, canPlay, oddsFor, staCost } from './odds.mjs';
import { resolveSlot } from './resolve.mjs';
import { endActivation, take, width } from './turn.mjs';
import { judgePoints, PROFILES } from '../v11/judges.mjs';
import { roundEdge } from '../v13/judge13.mjs';
import { shuffle } from '../rng.mjs';
import { sigAp, sigValue } from '../v15s/sig.mjs'; // SIGNATURE1 (off unless rules.sigStyle)
import * as KD2 from '../comeback2/kd2.mjs'; // COMEBACK2 (off unless a kd2 key is set)
import { weight as cageW } from '../cage1/bite.mjs'; // CAGE1: the bots' value of a cage point
import { apMinus } from '../answerrow1/ar1.mjs'; // ANSWERROW1 TR

// Every legal plan (ordered card list with targets) up to 3 AP, built on the success projection (the commit rule).
export function enumeratePlans(st, pi, cap = 180) {
  const out = [[]];
  const mk = (force) => { const r = cloneState(st); r.force = force; r.plan = { pi, cards: [] }; return r; };
  const step = (p, c, iid, z, ap) => {
    const q = cloneState(p), f = q.f[pi];
    take(f, c, iid);
    q.plan.cards.push({ iid, zone: z, start: ap, width: width(c), tell: c.tell, timing: c.timing });
    const proj = cloneState(q);
    resolveSlot(q, null, q.plan.cards.length - 1);
    return { q, proj };
  };
  // ps = [success projection, fail projection]; a card is legal if it is legal on either (the commit rule).
  const rec = (ps, plan, ap, sl) => {
    if (out.length >= cap) return;
    const live = ps.filter((p) => !p.over);
    if (!live.length) return;
    const seen = new Set();
    for (const iid of live[0].f[pi].hand.concat(live[0].f[pi].basics)) {
      const c = cardOf(st, iid);
      if (seen.has(c.id) || c.kind === 'REACTION' || ap + c.ap > st.rules.ap + sigAp(st, pi) - apMinus(st, pi) || sl + width(c) > (st.rules.kd2 ? KD2.slotsOf(st, pi) : st.rules.slots)) continue; // COMEBACK2 KDB
      seen.add(c.id);
      const okS = !ps[0].over && canPlay(ps[0], pi, c), okF = !ps[1].over && canPlay(ps[1], pi, c);
      if (!okS && !okF) continue;
      for (const z of c.zones.length ? c.zones : [null]) {
        const s = okS ? step(ps[0], c, iid, z, ap) : null, f = okF ? step(ps[1], c, iid, z, ap) : null;
        const np = plan.concat([{ iid, zone: z, proj: (s || f).proj }]);
        out.push(np);
        if (out.length >= cap) return;
        rec([s ? s.q : ps[0], f ? f.q : ps[1]].map((p, i) => (p === ps[i] ? Object.assign(cloneState(p), { over: { stale: true } }) : p)), np, ap + c.ap, sl + width(c));
      }
    }
  };
  rec([mk('success'), mk('fail')], [], 0, 0);
  return out;
}
export const stripPlan = (plan) => plan.map((x) => ({ iid: x.iid, zone: x.zone }));

// A determinized copy for one sample: own rng, the opponent's unseen cards re-dealt, own draw order re-shuffled.
// v1.2 (patch 9, information parity): the pool is put in a canonical order (by card id) before the deal, so the sample
// is a function of public information + the bot's own seed only - never of the hidden order of the cards.
const canon = (s, list) => list.slice().sort((x, y) => (s.inst[x] < s.inst[y] ? -1 : s.inst[x] > s.inst[y] ? 1 : x - y));
export function determinize(st, me, rng) {
  const s = cloneState(st);
  s.rng = rng.u32();
  const o = s.f[opp(me)];
  const ids = canon(s, o.hand.concat(o.draw)).map((i) => s.inst[i]), slots = canon(s, o.hand.concat(o.draw)).sort((x, y) => x - y);
  s.inst = s.inst.slice(); slots.forEach((iid, j) => { s.inst[iid] = ids[j]; }); // same multiset, iids in a fixed order
  const pool = slots.slice();
  shuffle(s, pool);
  o.hand = pool.slice(0, o.hand.length); o.draw = pool.slice(o.hand.length);
  s.f[me].draw = canon(s, s.f[me].draw);
  shuffle(s, s.f[me].draw);
  return s;
}

// Commit without the projection check (the plan came from enumeratePlans on the same hand).
export function fastCommit(s, pi, plan) {
  let slot = 0;
  const f = s.f[pi];
  s.plan = { pi, cards: plan.map((x) => {
    const c = cardOf(s, x.iid);
    take(f, c, x.iid);
    const r = { iid: x.iid, zone: x.zone, start: slot, width: width(c), tell: c.tell, timing: c.timing, revealed: false, resolved: false };
    slot += width(c);
    return r;
  }) };
}
export function simulate(st, me, plan, rng, defender, readW) {
  const s = determinize(st, me, rng);
  s.log = null;
  if (readW != null) s.readW = readW; // READCARD1: a bot's own value of a held Read (default 0.9; the never-Read bot: 0)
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
  v += 0.5 * Math.min(f.sta, 6) + 0.15 * Math.max(0, f.sta - 6) - 1.2 * f.fat + 0.3 * f.hand.length + (st.readW ?? 0.9) * f.reads + 0.15 * f.mom + 0.3 * recovery(st, f);
  let rx = 0; for (const iid of f.hand) if (cardOf(st, iid).kind === 'REACTION') rx++;
  v += 0.5 * Math.min(rx, 3);
  if (st.ground) v += (st.ground.top === p ? 1 : -1) * POS[st.ground.pos] * (st.ground.top === p ? groundSkill(f) : 1);
  if (st.kd && st.kd.down === p) v -= 3;
  if (st.sub && st.sub.att === p) v += SUBV[Math.min(4, st.sub.progress)];
  if (st.ground && st.ground.top === p && (st.rules.standNoDmg ? (st.noDmg || 0) >= st.rules.standNoDmg - 1 : st.stall[p] >= 1)) v -= 1.5; // S610 STANDNODMG: the stand-up is near
  if (!st.ground && !st.kd) v += 2 * rangeFit(st, p);
  if (st.clinch) v += 0.5 * (f.s.wrestling - 3);
  if (st.cage.on === p) v -= cageW(st) * st.cage.n;
  v += 0.4 * judgePoints(st.score[st.round - 1][p], PROFILES.BALANCED);
  if (st.rules.sigStyle) v += sigValue(st, p); // SIGNATURE1: a held meter is worth what it buys
  if (st.rules.kd2) v -= KD2.sideCost(st, p); // COMEBACK2: a knockdown's cost still to pay (places, a rattled head)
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
      if (c.tell !== 'ATTACK' || c.kind === 'FEINT' || !(c.source_positions.includes('STANDING') || c.source_positions.includes('CLINCH'))) continue;
      n++;
      if (r === 'CLINCH' ? c.source_positions.includes('CLINCH') && (!c.ranges.length || c.ranges.includes('CLOSE')) : c.source_positions.includes('STANDING') && c.ranges.includes(r)) ok++;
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
    if (st.rules.mustScore) { const e = roundEdge(st.rules, st.score[r], PROFILES.BALANCED); v += e.win < 0 ? 0 : e.win === me ? 3 : -3; continue; }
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
    case 'CAGE': return (od.chance / 100) * 1;
    case 'MOMENTUM': return 0.9;
    case 'DISENGAGE': return f.s.grappling + f.s.wrestling >= 7 ? -1 : 1.5;
    case 'RECOVERY': return f.sta <= 4 ? 3 : 0.3;
    case 'SETUP': case 'SPECIAL': return c.effect_id === 'STUDY' ? 0 : 0.8; // READCARD1: GREEDY never Reads, so a Read card is worth 0 to it
    case 'FEINT': return 0.6;
    case 'MOVE': return c.effect_id === 'PIVOT_OUT' ? 0.8 * p.cage.n : 0.05;
  }
  return 0;
}
export function planEV(st, pi, plan) {
  let v = 0;
  for (const x of plan) { const c = cardOf(st, x.iid); v += quickEV(x.proj, pi, c, x.zone) - 0.25 * staCost(x.proj, pi, c); }
  return v;
}
