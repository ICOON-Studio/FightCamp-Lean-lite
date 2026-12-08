// TOURNEY1 DEAD TURNS (new measure): at the start of each activation, before the plan, count the fighter's legal ATTACKS on an
// empty strip - distinct card ids from hand + basics whose one-card plan is legal (checkPlan, the page's own legality), tell
// ATTACK and not a feint. A DEAD TURN has 0 or 1. Also CHOICES: distinct legal cards other than Study Him (a turn with <= 1 is
// "no choice"). Rows carry dt = { turns, dead, zero, nochoice, where: { "<fighter>|<place>": [turns, dead] } }.
import { checkPlan } from '../v12/turn.mjs';
import { cardOf } from '../v12/odds.mjs';

export function place(st, pi) {
  if (st.kd) return 'KNOCKDOWN';
  if (st.ground) return st.ground.pos + (st.ground.top === pi ? '_TOP' : '_BOTTOM');
  if (st.clinch) return 'CLINCH';
  return 'STANDING_' + st.range;
}
export function legalNow(st, pi) {
  const f = st.f[pi], atk = new Set(), all = new Set();
  for (const iid of f.hand.concat(f.basics)) {
    const c = cardOf(st, iid);
    if (c.kind === 'REACTION' || all.has(c.id)) continue;
    for (const zone of c.zones.length ? c.zones : [null]) {
      if (checkPlan(st, pi, [{ iid, zone }]) !== null) continue;
      if (c.effect_id !== 'STUDY') all.add(c.id);
      if (c.tell === 'ATTACK' && c.kind !== 'FEINT') atk.add(c.id);
      break;
    }
  }
  return { atk: atk.size, all: all.size };
}
export function newDt() { return { turns: [0, 0], dead: [0, 0], zero: [0, 0], nochoice: [0, 0], where: {} }; }
// wrap a bot so its commit question is counted first
export function counted(bot, dt) {
  return new Proxy(bot, { get(t, k) {
    if (k !== 'commit') return typeof t[k] === 'function' ? t[k].bind(t) : t[k];
    return (st, pi) => {
      const L = legalNow(st, pi), key = st.f[pi].id.replace('fighter_', '') + '|' + place(st, pi);
      dt.turns[pi]++; if (L.atk <= 1) dt.dead[pi]++; if (L.atk === 0) dt.zero[pi]++; if (L.all <= 1) dt.nochoice[pi]++;
      const w = dt.where[key] || (dt.where[key] = [0, 0]); w[0]++; if (L.atk <= 1) w[1]++;
      return t.commit(st, pi);
    };
  } });
}
