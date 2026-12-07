// v1.1 legality, costs and the visible odds (spec 3.3-3.7, 3.11, 4.3). The resolver and the odds display both call these.
import { pmod, here, rattled, limping } from './state.mjs';

export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const cardOf = (st, iid) => st.C[st.inst[iid]];
const CTRL = ['TAKEDOWN', 'CLINCH', 'PULL_GUARD', 'GROUND', 'SUB', 'ESCAPE', 'STANDUP', 'FOLLOW'];
export const isControl = (c) => CTRL.includes(c.kind);

// Where a card may be played (validated at commit on the plan's projection and again when its slot resolves).
export function placeOK(st, pi, c) {
  const h = here(st), g = st.ground;
  if (c.ranges.length) {
    if (h !== 'STANDING' && h !== 'CLINCH') return false;
    if (c.no_clinch && st.clinch) return false;
    if (!c.ranges.includes(st.clinch ? 'CLOSE' : st.range)) return false;
  }
  if (c.positions.length && !c.positions.includes(h)) return false;
  switch (c.side) {
    case 'TOP': return !!g && g.top === pi;
    case 'BOTTOM': return (!!g && g.top !== pi) || (!!st.kd && st.kd.down === pi);
    case 'OVER': return !!st.kd && st.kd.down !== pi;
    case 'BY_POS': return !!g && (g.pos === 'MOUNT' ? g.top === pi : g.top !== pi);
  }
  return true;
}

export function staCost(st, pi, c) {
  const f = st.f[pi];
  let s = c.sta;
  if (st.rules.edges && f.id === 'fighter_bjj_technician' && c.id === 'technical_standup') s += 1; // BJJ gap
  if (f.arm.switchDisc && c.kind !== 'REACTION') s -= 1;
  if (st.rules.edges && f.id === 'fighter_chain_wrestler' && c.kind === 'TAKEDOWN' && f.defended && !f.used.fsEdge) s -= 1;
  return Math.max(0, s);
}

export function canPlay(st, pi, c) {
  const f = st.f[pi];
  if (c.kind === 'REACTION') return false;
  if (c.once_act && f.onceAct.includes(c.id)) return false;
  if (c.once_round && f.onceRound.includes(c.id)) return false;
  if (c.once_fight && f.onceFight.includes(c.id)) return false;
  if (!placeOK(st, pi, c)) return false;
  if (c.kind === 'MOVE' && c.dir === 'CLOSER' && st.clinch) return false;
  if (c.kind === 'MOVE' && !c.dir && st.clinch && !c.zones.includes('AWAY')) return false;
  if (c.kind === 'GROUND' && st.ground && st.ground.pos === c.to) return false;
  return f.sta >= staCost(st, pi, c);
}

// ---- strikes (3.7)
export function attackScore(st, pi, c, consume) {
  const f = st.f[pi];
  let a = c.hit_bonus + f.s.accuracy + pmod(f.s.speed) + f.focus + (f.exposed ? 1 : 0) - (rattled(f) ? 1 : 0) - f.chop;
  if (f.arm.pwReady && c.family === 'PUNCH') a += 2;
  if (f.arm.longReady && c.family === 'KICK') a += 1;
  if (st.rules.edges) {
    if (f.id === 'fighter_pressure_boxer' && c.family === 'PUNCH' && f.punches >= 1 && !f.used.boxEdge) a += 1;
    if (f.id === 'fighter_kickboxer' && (c.family === 'PUNCH' || c.family === 'KICK') && f.lastFamily
      && f.lastFamily !== c.family && ['PUNCH', 'KICK'].includes(f.lastFamily) && !f.used.dkEdge) a += 1;
  }
  if (consume) {
    f.focus = 0; f.exposed = false;
    if (f.arm.pwReady && c.family === 'PUNCH') f.arm.pwReady = false;
    if (f.arm.longReady && c.family === 'KICK') f.arm.longReady = false;
    if (st.rules.edges && f.id === 'fighter_pressure_boxer' && c.family === 'PUNCH' && f.punches >= 1) f.used.boxEdge = true;
    if (st.rules.edges && f.id === 'fighter_kickboxer' && f.lastFamily && f.lastFamily !== c.family) f.used.dkEdge = true;
  }
  return a;
}
export const defenseScore = (st, di) => st.f[di].s.defense + pmod(st.f[di].s.defense);
export const hitChance = (A, D) => clamp(68 + 7 * (A - D), 35, 90);
export function critChance(st, pi, c) {
  const f = st.f[pi];
  return clamp(5 + 2 * Math.max(0, f.s.accuracy - 2) + 2 * f.combo + c.crit_bonus, 5, 25);
}

// ---- grappling (3.11; the formula is DEFINED here, the spec gives none: Spec hole V4)
const wrestle = (c) => c.kind === 'TAKEDOWN' || c.kind === 'CLINCH';
export function ctrlAtt(st, pi, c) {
  const f = st.f[pi];
  let a = c.control + (wrestle(c) ? f.s.wrestling + pmod(f.s.power) : f.s.grappling + pmod(f.s.composure));
  if (st.rules.edges && f.id === 'fighter_bjj_technician' && c.kind === 'SUB' && st.ground && st.ground.top !== pi
    && f.used.bjjRound !== st.round) a += 1;
  return a;
}
export function ctrlDef(st, di, c) {
  const d = st.f[di];
  return (wrestle(c) || c.kind === 'PULL_GUARD' ? d.s.wrestling : d.s.grappling) + pmod(d.s.defense);
}
export function ctrlChance(st, pi, c, att, def) {
  const f = st.f[pi];
  let ch = 50 + 6 * (att - def) - (c.kind === 'SUB' ? st.rules.subMinus : 0);
  if (st.rules.coach && f.id === 'fighter_chain_wrestler' && c.kind === 'TAKEDOWN' && !f.used.coach) ch += 10;
  if (st.rules.coach && f.id === 'fighter_bjj_technician' && c.kind === 'SUB' && !f.used.coach) ch += 10;
  return clamp(ch, 15, 90);
}
// The odds snapshot shown before commit (test 50): exact numbers for a card / target from the current state.
export function oddsFor(st, pi, c, zone) {
  const di = 1 - pi;
  if (c.kind === 'STRIKE') return { hit: hitChance(attackScore(st, pi, c, false), defenseScore(st, di)), crit: st.f[pi].sureCrit ? 100 : critChance(st, pi, c), zone };
  if (c.kind === 'STANDUP' && st.kd) return { chance: 100 };
  if (isControl(c)) return { chance: ctrlChance(st, pi, c, ctrlAtt(st, pi, c), ctrlDef(st, di, c)) };
  return null;
}

// ---- reactions (4.3)
export function reactionLegal(st, di, rc) {
  const k = rc.reaction.kind, standingish = !st.ground && !st.kd;
  if (k === 'GROUND_ESCAPE') return !!st.ground || !!st.kd;
  if (rc.ranges.length) return standingish && rc.ranges.includes(st.clinch ? 'CLOSE' : st.range);
  if (k === 'BLOCK') return !(rc.reaction.zones || []).includes('LEGS') || standingish;
  return standingish;
}
export function reactionFits(rc, c, zone) {
  const R = rc.reaction;
  if (c.kind === 'STRIKE') {
    const ok = R.vs.includes('STRIKE') || R.vs.includes(c.family);
    return ok && (!R.zones || R.zones.includes(zone));
  }
  return R.vs.includes(c.kind);
}
const RSTAT = { BLOCK: 'defense', EVADE: 'speed', PARRY: 'speed', FRAME: 'speed', SPRAWL: 'wrestling', CLINCH_DEFENSE: 'wrestling', GROUND_ESCAPE: 'grappling' };
export function reactionScore(st, di, rc, c) {
  const d = st.f[di], R = rc.reaction;
  let s = R.strength + d.s[R.stat || RSTAT[R.kind]] + pmod(d.s.defense) - (d.offBal ? 1 : 0) - (R.kind === 'EVADE' && limping(d) ? 1 : 0);
  if (c.timing === 'FAST') s -= 1;
  if (c.timing === 'SLOW') s += 1;
  if (st.rules.edges) {
    if (d.id === 'fighter_pressure_boxer' && c.kind === 'TAKEDOWN') s -= 1; // Boxing gap
    if (d.id === 'fighter_kickboxer' && R.kind === 'SPRAWL') s -= 1;        // Dutch gap
    if (d.id === 'fighter_chain_wrestler' && c.family === 'KICK' && (R.zones || []).includes('LEGS')) s -= 1; // Freestyle gap
  }
  return s;
}
export function attackForContest(st, pi, c) { return c.kind === 'STRIKE' ? attackScore(st, pi, c, false) : ctrlAtt(st, pi, c); }
export function contestOdds(margin) {
  const full = clamp(50 + 10 * margin, 10, 90);
  const partial = Math.min(20, 100 - full); // Spec hole V5: 90 + 20 > 100
  return { full, partial, fail: 100 - full - partial };
}
