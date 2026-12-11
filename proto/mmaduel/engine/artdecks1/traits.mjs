// ARTDECKS1 arm 2 (S616, the owner's "what if the different kind of fighter is defined by perks and traits"): the twelve traits of
// docs/ARTDECKS1_ARM2.md as engine hooks. Off unless rules.artTraits = { fighterId: [traitKey, ...] }; every hook returns 0 /
// does nothing for a fighter without the trait, so a bout with no traits is byte-identical (check_artdecks1.mjs). Stacks live
// on st.f[p].tr (made on first use), cap 3, and the bell clears them (traitBreak).
// Hook sites: odds.attackScore (hitPlus), odds.ctrlAtt (ctrlPlus), odds.staCost (staLess), resolve.strike (stopped, dmgPlus,
// landed), resolve.control (ctlStopped, ctlOK, subGain), turn.startActivation (traitStart), turn.endActivation (traitEnd),
// turn's round break (traitBreak). Effects that hurt or heal are returned to the caller (resolve owns applyDamage).
import { posOf, logEv } from '../v12/state.mjs';

const CAP = 3;
const has = (st, p, k) => { const t = st.rules.artTraits && st.rules.artTraits[st.f[p].id]; return !!t && t.includes(k); };
const T = (st, p) => (st.f[p].tr || (st.f[p].tr = { plum: 0, rib: 0, kuz: 0, pin: 0, kime: 0, lock: 0, maai: 0, cast: 0, td: 0 }));
const fams = (c) => { const af = c.attack_family; return !af ? [] : typeof af === 'string' ? [af] : Object.values(af); };
const standing = (st) => !st.ground && !st.kd;
const atRange = (st) => standing(st) && (st.range === 'LONG' || st.range === 'MID') && posOf(st, 0) !== 'CLINCH';
const inClinch = (st, p) => posOf(st, p) === 'CLINCH';
const isStrike = (c) => c.kind === 'STRIKE';
const CAPS = { kuz: 2 }; // S616 round 2: judo's off-balance stacks to 2 (judo 59.8 on the traits screen)
const bump = (st, p, k, why) => { const t = T(st, p); t[k] = Math.min(CAPS[k] || CAP, t[k] + 1); logEv(st, 'TRAIT', { p, k, v: t[k], why }); };

// --- to hit: Muay Thai plum (+1 a stack on clinch strikes), Karate maai (+1 on the next standing strike at range this turn)
export function hitPlus(st, p, c, consume) {
  if (!st.rules.artTraits || !isStrike(c)) return 0;
  let a = 0;
  if (has(st, p, 'mt_plum_collar') && inClinch(st, p)) a += T(st, p).plum;
  if (has(st, p, 'karate_maai_step') && T(st, p).maai && atRange(st)) { a += 1; if (consume) T(st, p).maai = 0; }
  return a;
}
// --- control: Judo kuzushi (+1 a stack on the next takedown), Judo pin (+1 a stack on an arm lock from side control / mount),
// Sambo casting entry (+1 on a takedown after a landed punch this turn)
export function ctrlPlus(st, p, c, consume) {
  if (!st.rules.artTraits) return 0;
  let a = 0;
  if (c.kind === 'TAKEDOWN') {
    if (has(st, p, 'judo_kuzushi')) a += T(st, p).kuz;
    if (has(st, p, 'sambo_casting_entry') && T(st, p).cast) { a += 1; if (consume) T(st, p).cast = 0; }
  }
  if (c.kind === 'SUB' && fams(c).includes('ARM_SUB') && has(st, p, 'judo_osaekomi_pin') && ['SIDE_CONTROL', 'MOUNT'].some((x) => String(posOf(st, p)).startsWith(x))) {
    a += T(st, p).pin; if (consume) T(st, p).pin = 0;
  }
  return a;
}
// --- breath: Sambo leg entangle (a leg lock costs 1 less after a landed takedown this turn or from the bottom of open guard)
export function staLess(st, p, c) {
  if (!st.rules.artTraits || !has(st, p, 'sambo_leg_entangle') || c.kind !== 'SUB' || !fams(c).includes('LEG_SUB')) return 0;
  const ok = T(st, p).td || posOf(st, p) === 'OPEN_GUARD_BOTTOM';
  return ok && (c.sta || 0) > 1 ? 1 : 0;
}
// --- his strike fully stopped by me (d): Muay Thai iron shins (a blocked kick: 1 to his legs), Karate zanshin (an evasion: +1
// breath); Karate kime loses a stack when MY strike is fully stopped (handled in stoppedMine). Returns { legs, sta } for d.
export function stopped(st, a, d, rc, c) {
  const out = { legs: 0, sta: 0 };
  if (!st.rules.artTraits || !rc) return out;
  const block = rc.reaction.kind === 'BLOCK' || rc.reaction.kind === 'COVER';
  if (has(st, d, 'mt_iron_shins') && block && c.family === 'KICK') { out.legs = 1; logEv(st, 'TRAIT', { p: d, k: 'iron_shins' }); }
  if (has(st, d, 'karate_zanshin_evade') && (rc.reaction.kind === 'EVADE' || rc.reaction.stat === 'speed')) { out.sta = 1; logEv(st, 'TRAIT', { p: d, k: 'zanshin' }); }
  if (has(st, a, 'karate_kime') && T(st, a).kime > 0) T(st, a).kime -= 1;
  return out;
}
// --- damage: Karate kime at 3 (+2 on the next landed strike at range, spent)
export function dmgPlus(st, p, c) {
  if (!st.rules.artTraits || !has(st, p, 'karate_kime') || !isStrike(c) || !atRange(st) || T(st, p).kime < CAP) return 0;
  T(st, p).kime = 0; logEv(st, 'TRAIT', { p, k: 'kime_paid' });
  return 2;
}
// --- a strike of mine landed (dmg > 0, not fully stopped). Returns { sta } taken from him (rib wear at 3).
export function landed(st, p, c, zone, dmg, res) {
  const out = { sta: 0 };
  if (!st.rules.artTraits || dmg <= 0 || res === 'FULL') return out;
  if (has(st, p, 'mt_plum_collar') && inClinch(st, p)) bump(st, p, 'plum', 'clinch strike');
  if (has(st, p, 'mt_rib_wear') && zone === 'BODY' && c.family === 'KICK') {
    bump(st, p, 'rib', 'body kick / knee');
    if (T(st, p).rib >= CAP) { T(st, p).rib = 0; out.sta = 1; logEv(st, 'TRAIT', { p, k: 'rib_paid' }); }
  }
  if (has(st, p, 'karate_kime') && atRange(st)) bump(st, p, 'kime', 'clean point');
  if (has(st, p, 'karate_maai_step') && atRange(st) && ['side_kick', 'teep'].includes(c.id)) T(st, p).maai = 1;
  if (has(st, p, 'sambo_casting_entry') && c.family === 'PUNCH') T(st, p).cast = 1;
  return out;
}
// --- a grapple of his (a) fully stopped or failed: Judo kuzushi stacks for a judoka on EITHER side of a stuffed takedown
export function ctlStopped(st, a, d, c) {
  if (!st.rules.artTraits || c.kind !== 'TAKEDOWN') return;
  for (const p of [a, d]) if (has(st, p, 'judo_kuzushi')) bump(st, p, 'kuz', 'stuffed takedown');
}
// --- a grapple of mine worked. Returns { sta } taken from him (ippon landing).
export function ctlOK(st, p, c, from, dest) {
  const out = { sta: 0 };
  if (!st.rules.artTraits) return out;
  if (c.kind === 'CLINCH' && has(st, p, 'judo_kuzushi')) bump(st, p, 'kuz', 'clinch entry');
  if (c.kind === 'TAKEDOWN') {
    if (has(st, p, 'judo_kuzushi')) T(st, p).kuz = 0;
    if (has(st, p, 'judo_ippon_landing') && String(dest).startsWith('SIDE_CONTROL')) { out.sta = 1; logEv(st, 'TRAIT', { p, k: 'ippon' }); }
    if (has(st, p, 'sambo_leg_entangle')) T(st, p).td = 1;
    if (has(st, p, 'sambo_throw_to_lock')) bump(st, p, 'lock', 'takedown');
  }
  if (c.kind === 'GROUND' && has(st, p, 'sambo_throw_to_lock') && st.ground && st.ground.top === p) bump(st, p, 'lock', 'pass');
  if (c.kind === 'SUB' && fams(c).includes('LEG_SUB') && has(st, p, 'sambo_throw_to_lock')) bump(st, p, 'lock', 'leg lock try');
  return out;
}
// --- submission progress: Sambo throw-to-lock at 3 (+1, spent)
export function subGain(st, p, c, gain) {
  if (!st.rules.artTraits || !has(st, p, 'sambo_throw_to_lock') || T(st, p).lock < CAP) return gain;
  T(st, p).lock = 0; logEv(st, 'TRAIT', { p, k: 'lock_paid' });
  return gain + 1;
}
// --- turn start: per-turn flags off; plum decays out of the clinch; kime clears at CLOSE / in the clinch / on the ground
export function traitStart(st, p) {
  if (!st.rules.artTraits || !st.f[p].tr) return;
  const t = T(st, p);
  t.maai = 0; t.cast = 0; t.td = 0;
  if (!inClinch(st, p) && t.plum) t.plum -= 1;
  if (has(st, p, 'karate_kime') && !atRange(st)) t.kime = 0;
}
// --- turn end: Judo osaekomi (ending a turn on top in side control or mount adds a stack; anywhere else clears it)
export function traitEnd(st, p) {
  if (!st.rules.artTraits || !has(st, p, 'judo_osaekomi_pin')) return;
  const pos = String(posOf(st, p));
  if (pos === 'SIDE_CONTROL_TOP' || pos === 'MOUNT_TOP') bump(st, p, 'pin', 'pin held'); else T(st, p).pin = 0;
}
// --- the bell clears every stack
export function traitBreak(st) {
  if (!st.rules.artTraits) return;
  for (const f of st.f) if (f.tr) for (const k of Object.keys(f.tr)) f.tr[k] = 0;
}
