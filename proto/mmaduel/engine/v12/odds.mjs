// v1.2 legality, costs and the visible odds (MMACORE3). One pure module: the resolver, the bots and the odds display call
// the same functions (patch 5: "the resolver and UI must call the same pure probability function").
import { pmod, posOf, rattled, limping, pinned, pressured } from './state.mjs';
import { sigCost } from '../v15s/sig.mjs'; // SIGNATURE1 (off unless rules.sigStyle)
import { stretch as rcStretch, staExtra as rcSta, hitMinus as rcHit } from '../deadturn2/rc.mjs'; // DEADTURN2 arm 3 (off unless rules.rangeCost)
import * as CG from '../cage1/bite.mjs'; // CAGE1 (off unless rules.cageBite)
import * as NW from '../nwgrey1/thr.mjs'; // NWGREY1 thresholds (off unless rules.nwThr)
import { atkMod } from '../answerrow1/ar1.mjs'; // ANSWERROW1 RS / BA tie-up (off unless a key is set)
import { blocked as nwSigBlocked } from '../nwgrey3/sig3.mjs'; // NWGREY3 signatures (off unless rules.nwSig)
import * as CL from '../clinch1/cl.mjs'; // CLINCH1 (off unless rules.clinch1)
import * as WR from '../wrestle0/wr.mjs'; // WRESTLE0 (off unless a wr_ key is set)
import * as TR from '../artdecks1/traits.mjs'; // ARTDECKS1 traits (off unless rules.artTraits)

export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const cardOf = (st, iid) => st.C[st.inst[iid]];
const CTRL = ['TAKEDOWN', 'CLINCH', 'PULL_GUARD', 'GROUND', 'SUB', 'ESCAPE', 'STANDUP', 'FOLLOW', 'CAGE'];
export const isControl = (c) => CTRL.includes(c.kind);
export const isBasic = (st, pi, iid) => st.f[pi].basics.includes(iid);

// Exact legality (patch 2): the fighter-relative position must be in source_positions; ranges apply standing (the
// clinch is CLOSE); a retreat is illegal at CAGE_PRESSURE 3 (patch 7); requires_status is checked.
export function placeOK(st, pi, c, noGrip = false) { // CLINCH1 noGrip: the blind bot's belief ignores the grip a card needs
  const p = posOf(st, pi);
  if (!c.source_positions.includes(p)) return false;
  if (c.ranges.length && (p === 'STANDING' || p === 'CLINCH') && !c.ranges.includes(p === 'CLINCH' ? 'CLOSE' : st.range)
    && !(st.rules.rangeCost && rcStretch(c, p === 'CLINCH' ? 'CLOSE' : st.range))) return false; // DEADTURN2: a strike one range out, at a price
  if (c.retreat && pinned(st, pi) && !(c.clinch_break && st.clinch)) return false;
  if ((c.requires_status || []).includes('CAGE_PRESSURE') && !pressured(st, pi)) return false;
  if (st.rules.clinch1 && !noGrip && !CL.gripOK(st, pi, c)) return false; // CLINCH1: Knee to the Head needs HIS head control
  if (st.rules.wr_pullNeedsGrip && WR.gripBlocked(st, pi, c)) return false; // WRESTLE0 A: guard pull needs a grip
  return true;
}
// The destination a card would take the actor to from where he is now (string; 'no_change' if none).
export function destOf(st, pi, c) {
  const d = c.destination_position_on_success;
  return d && typeof d === 'object' ? d[posOf(st, pi)] || 'no_change' : d || 'no_change';
}

export function staCost(st, pi, c) {
  const f = st.f[pi];
  let s = c.sta;
  if (f.arm.switchDisc && c.kind !== 'REACTION') s -= 1;
  if (c.retreat && c.kind !== 'REACTION' && limping(f)) s += 1; // LIMPING (6.1): every retreat costs 1 stamina more
  if (st.rules.sigStyle) s += sigCost(st, pi, c); // SIGNATURE1: Chop / Control tax, Arena's cheap leg kicks
  if (st.rules.rangeCost) s += rcSta(st, pi, c); // DEADTURN2: the off-range breath
  if (st.rules.cageBite) s += CG.escPlus(st, pi, c); // CAGE1: stepping off the cage costs breath a point
  if (st.rules.nwThr) s -= NW.staLess(st, pi, c); // NWGREY1 GRP4
  if (st.rules.artTraits) s -= TR.staLess(st, pi, c); // ARTDECKS1: leg entangle
  return Math.max(0, s);
}

export function canPlay(st, pi, c) {
  const f = st.f[pi];
  if (c.kind === 'REACTION') return false;
  if (c.basic && f.usedBasics.includes(c.id)) return false; // a basic action once per activation (no loops, 1.1)
  if (c.once_act && f.onceAct.includes(c.id)) return false;
  if (c.once_round && f.onceRound.includes(c.id)) return false;
  if (c.once_fight && f.onceFight.includes(c.id)) return false;
  if (c.nwSig && st.rules.nwSig && nwSigBlocked(st, pi, c)) return false; // NWGREY3 signature: cooldown, one a turn
  return legalNow(st, pi, c);
}
// Legal where the fight is now (checked again when a committed slot resolves; illegal = it fizzles).
export function legalNow(st, pi, c) {
  const f = st.f[pi];
  if (!placeOK(st, pi, c)) return false;
  if (c.kind === 'MOVE' && c.dir === 'CLOSER' && (st.clinch || st.range === 'CLOSE')) return false;
  if (c.kind === 'MOVE' && c.dir === 'AWAY' && !st.clinch && st.range === 'LONG') return false;
  const dest = destOf(st, pi, c);
  if (['GROUND', 'ESCAPE'].includes(c.kind) && (dest === 'no_change' || dest === posOf(st, pi))) return false;
  if ((c.mom || 0) > f.mom) return false;
  return f.sta >= staCost(st, pi, c);
}

// ---- strikes
export function attackScore(st, pi, c, consume) {
  const f = st.f[pi];
  let a = c.hit_bonus + f.s.accuracy + pmod(f.s.speed) + f.focus + (f.exposed ? 1 : 0) - (rattled(f) ? 1 : 0) - f.chop;
  if (f.arm.pwReady && c.family === 'PUNCH') a += 2;
  if (f.arm.longReady && c.family === 'KICK') a += 1;
  if (f.arm.burst) a += f.arm.burst; // Pressure Burst (7)
  if (st.rules.rangeCost) a -= rcHit(st, pi, c); // DEADTURN2: the off-range hit penalty
  if (st.rules.cageBite) a += CG.hitPlus(st, 1 - pi) - CG.crampMinus(st, pi); // CAGE1: his back is on the cage, he is easier to hit / has no room to throw
  if (st.rules.nwThr) a += NW.hitPlus(st, pi, c); // NWGREY1 SPD4 / IQ10
  if (st.rules.rangeSweet || f.tied) a += atkMod(st, pi, c); // ANSWERROW1 RS: the best range; BA: tied up
  if (st.rules.clinch1) a += CL.hitMod(st, pi, c, consume); // CLINCH1: grip, fence, back; CLINCHTOOL1 priced-guess bonus is consumed on the next clinch strike
  if (st.rules.artTraits) a += TR.hitPlus(st, pi, c, consume); // ARTDECKS1: plum, maai
  if (consume) {
    f.focus = 0; f.exposed = false; f.arm.burst = 0;
    if (f.arm.pwReady && c.family === 'PUNCH') f.arm.pwReady = false;
    if (f.arm.longReady && c.family === 'KICK') f.arm.longReady = false;
  }
  return a;
}
export const defenseScore = (st, di) => st.f[di].s.defense + pmod(st.f[di].s.defense);
export const hitChance = (A, D) => clamp(68 + 7 * (A - D), 35, 90);
export function critChance(st, pi, c) {
  const f = st.f[pi];
  return clamp(5 + 2 * Math.max(0, f.s.accuracy - 2) + 2 * f.combo + c.crit_bonus, 5, 25);
}

// ---- grappling (v11 formula, V4); new: CAGE (Speed), the knockdown count, the clinch break, Chain Drive
const wrestle = (c) => c.kind === 'TAKEDOWN' || c.kind === 'CLINCH' || c.clinch_break;
export function ctrlAtt(st, pi, c, consume = false) {
  const f = st.f[pi];
  let a = c.kind === 'CAGE' ? c.control + f.s.speed + pmod(f.s.power)
    : c.clinch_break ? c.clinch_break + f.s.wrestling + pmod(f.s.speed)
    : c.control + (wrestle(c) ? f.s.wrestling + pmod(f.s.power) : f.s.grappling + pmod(f.s.composure));
  if (f.arm.chain && ['TAKEDOWN', 'GROUND', 'FOLLOW'].includes(c.kind)) { a += f.arm.chain; if (consume) f.arm.chain = 0; }
  if (st.rules.nwThr) a += NW.ctrlPlus(st, pi, c); // NWGREY1 GRP10
  if (st.rules.clinch1) { if (CL.usesClinch(c)) a += CL.clinchStat(f) - f.s.wrestling; a += CL.ctrlMod(st, pi, c); } // CLINCH1: grips and breaks read Clinch
  if (st.rules.artTraits) a += TR.ctrlPlus(st, pi, c, consume); // ARTDECKS1: kuzushi, pin, casting entry
  return a;
}
export function ctrlDef(st, di, c) {
  const d = st.f[di];
  if (c.kind === 'STANDUP' && st.kd) return 2; // the count (DEFINED): a knockdown stand-up is contested against 2
  if (c.kind === 'CAGE') return d.s.speed + pmod(d.s.defense);
  if (st.rules.clinch1 && CL.usesClinch(c)) return CL.clinchStat(d) + pmod(d.s.defense); // CLINCH1
  return (wrestle(c) || c.kind === 'PULL_GUARD' ? d.s.wrestling : d.s.grappling) + pmod(d.s.defense);
}
export function ctrlChance(st, pi, c, att, def) {
  const ch = 50 + 6 * (att - def) - (c.kind === 'SUB' ? st.rules.subMinus : 0);
  return clamp(ch, 15, 90);
}
export function oddsFor(st, pi, c, zone) {
  const di = 1 - pi;
  if (c.kind === 'STRIKE') return { hit: hitChance(attackScore(st, pi, c, false), defenseScore(st, di)), crit: st.f[pi].sureCrit ? 100 : critChance(st, pi, c), zone };
  if (isControl(c) || c.clinch_break) return { chance: ctrlChance(st, pi, c, ctrlAtt(st, pi, c), ctrlDef(st, di, c)) };
  return null;
}

// ---- reactions (patch 4, 5): family x target x position; contested; misfit = FAIL
export function familyOf(c, zone) {
  const f = c.attack_family;
  if (!f) return null;
  return typeof f === 'object' ? f[zone] || null : f;
}
export function reactionLegal(st, di, rc) {
  const p = posOf(st, di);
  if (!rc.source_positions.includes(p)) return false;
  if (rc.ranges.length && (p === 'STANDING' || p === 'CLINCH') && !rc.ranges.includes(p === 'CLINCH' ? 'CLOSE' : st.range)) return false;
  if (rc.retreat && pinned(st, di)) return false;
  return true;
}
// The strength modifier rc gets against card c aimed at zone, or null when it does not answer that family (a misfit).
// NARROW arm: a specialist answers only its first family; Basic Cover stays universal.
export function reactionFits(st, rc, c, zone) {
  const fam = familyOf(c, zone);
  if (!fam || fam === 'FEINT') return null;
  const A = rc.reaction.answers;
  if (!(fam in A)) {
    if (st.rules.wr_pullAnswered && WR.sprawlFitsPull(st, rc, c)) return 0; // WRESTLE0 B: Sprawl fits a guard pull
    return null;
  }
  if (st.rules.narrow && !rc.basic && Object.keys(A)[0] !== fam) return null;
  return A[fam];
}
const RSTAT = { BLOCK: 'defense', EVADE: 'speed', PARRY: 'speed', FRAME: 'speed', SPRAWL: 'wrestling', CLINCH_DEFENSE: 'wrestling', GROUND_ESCAPE: 'grappling' };
const coverStat = (fam) => (['TAKEDOWN', 'CLINCH_ENTRY', 'PUSH'].includes(fam) ? 'wrestling' : ['POSITION_ADVANCE', 'ARM_SUB', 'NECK_SUB', 'LEG_SUB'].includes(fam) ? 'grappling' : 'defense');
export function reactionScore(st, di, rc, c, zone) {
  const d = st.f[di], R = rc.reaction, mod = reactionFits(st, rc, c, zone) ?? 0;
  const stat = R.kind === 'COVER' ? coverStat(familyOf(c, zone)) : R.stat || RSTAT[R.kind];
  let s = R.strength + mod + d.s[stat] + pmod(d.s.defense) - (d.offBal ? 1 : 0) - (R.kind === 'EVADE' && limping(d) ? 1 : 0);
  if (c.timing === 'FAST') s -= 1;
  if (c.timing === 'SLOW') s += 1;
  // MMACORE4 lever SPECX (rule specBonus, default 0): a specialist card answering its OWN (first) family is stronger.
  if (st.rules.specBonus && !rc.basic && Object.keys(R.answers)[0] === familyOf(c, zone)) s += st.rules.specBonus;
  // MMACORE4 lever COVERWEAK (rule coverMinus, default 0): Basic Cover contests weaker.
  if (st.rules.coverMinus && rc.basic) s -= st.rules.coverMinus;
  if (st.rules.clinch1) s -= CL.sightMinus(st, di, zone); // CLINCH1: a cut man answers head shots worse
  return s;
}
// MMACORE4 lever COVERCAP (rule coverCap, default false): Basic Cover is PARTIAL at best (its FULL share moves to PARTIAL).
export function rxOdds(st, rc, margin) {
  const o = contestOdds(margin);
  if (st.rules.coverCap && rc.basic) return { full: 0, partial: o.full + o.partial, fail: o.fail };
  return o;
}
// MMACORE4 lever MISFIT (rule misfitPunish, default 0): a specialist card that does not answer the attack opens a counter
// window - the attack cannot be stopped, a strike that lands does +N damage, a control attack gets +N control.
export const misfitPunished = (st, rc, c, zone) => !!st.rules.misfitPunish && !!rc && !rc.basic && c.kind !== 'FEINT' && reactionFits(st, rc, c, zone) == null;
export function attackForContest(st, pi, c) { return c.kind === 'STRIKE' ? attackScore(st, pi, c, false) : ctrlAtt(st, pi, c); }
// v12 reading of V5 (90 + 20 > 100) under patch 5 ("never an unconditional stop"): FAIL keeps at least 10, the mirror
// of the 10 floor on FULL. v11 let FAIL reach 0 at FULL 80+, so a partial block of 2 cancelled a 2-damage strike for certain.
export function contestOdds(margin) {
  const full = clamp(50 + 10 * margin, 10, 90);
  const partial = Math.min(20, 90 - full);
  return { full, partial, fail: 100 - full - partial };
}
// What a FULL / PARTIAL block takes off a strike (COVER blocks too, weakly).
export const blockFull = (st, di, rc) => rc.reaction.block + Math.max(0, Math.floor((st.f[di].s.defense - 1) / 2));
export const isBlock = (rc) => rc.reaction.kind === 'BLOCK' || rc.reaction.kind === 'COVER';
