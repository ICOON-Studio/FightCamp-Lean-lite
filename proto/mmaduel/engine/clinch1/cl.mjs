// CLINCH1 (S612): the clinch as a position - grips, knees, elbows, the break, cuts, ground elbows. Every hook is called behind
// rules.clinch1 (absent = every TEST 2.1 bout byte-identical). Map: docs/CLINCH1_MAP.md. Content: content_clinch1.json (load_cl.mjs).
// State st.cl: grip {who (-1 nobody), kind TIE|HEAD|UNDER|FHL, age}, idle (workless clinch turns), fails[p] (failed breaks), cut[p]
// (0-3), grew[p] (actNo of his last grade), trap[p] (Elbow on the Break armed), back[p] (he gave his back), space[p] (+control
// on his escapes / sweeps), work (this turn did clinch work), hp0 (health at the turn start), won {p+kind: 1} (grips scored).
// No import of state / odds / resolve (they import this file): the few helpers it needs are local.
import { randInt } from '../rng.mjs';

export const on = (st) => !!(st.rules && st.rules.clinch1);
const K = (st, k, d) => { const v = st.rules.clinch1 && st.rules.clinch1[k]; return v == null ? d : v; };
const log = (st, t, d) => { if (st.log) st.log.push({ t, r: st.round, a: st.actNo, ...d }); };
const roll = (st, ch) => (st.force ? st.force === 'success' : randInt(st, 100) + 1 <= ch);
const pm = (x) => Math.floor((x - 3) / 2);
const hpSum = (st) => st.f[0].head + st.f[0].body + st.f[0].legs + st.f[1].head + st.f[1].body + st.f[1].legs;
const pressured = (st, pi) => !!st.rules.cage && st.cage.on === pi && st.cage.n >= 1;

export function init(st) {
  st.cl = { grip: null, idle: 0, fails: [0, 0], cut: [0, 0], grew: [-1, -1], trap: [0, 0], back: [0, 0], space: [0, 0], setup: [0, 0], work: false, hp0: 0, won: {}, fake: [0, 0], face: [0, 0], answerCount: [0, 0], guessHit: [0, 0] };
}
export const clone = (c) => ({ ...c, grip: c.grip && { ...c.grip }, fails: c.fails.slice(), cut: c.cut.slice(), grew: c.grew.slice(),
  trap: c.trap.slice(), back: c.back.slice(), space: c.space.slice(), setup: (c.setup || [0, 0]).slice(), won: { ...c.won }, fake: (c.fake || [0, 0]).slice(), face: (c.face || [0, 0]).slice(), answerCount: (c.answerCount || [0, 0]).slice(), guessHit: (c.guessHit || [0, 0]).slice() });
export const gripOf = (st) => (st.cl && st.clinch ? st.cl.grip : null);
const setGrip = (st, who, kind, why) => { st.cl.grip = { who, kind, age: 0 }; log(st, why, { p: who, kind }); };

// goTo(...'CLINCH'): every clinch starts at OPEN TIE
export function enter(st, a) { // called by goTo only when the clinch starts
  st.cl.grip = { who: -1, kind: 'TIE', age: 0 }; st.cl.idle = 0; st.cl.fails = [0, 0];
  log(st, 'CLINCH_IN', { p: a });
}
export const canTie = (st) => !st.clinch && !st.ground && !st.kd && st.range === 'CLOSE' && !st.over; // Smother ties him up only standing at CLOSE
export const left = (st) => { if (st.cl) st.cl.grip = null; };

// legality: a card that needs a grip needs HIS grip. noGrip: the blind bot's belief ignores it.
export function gripOK(st, pi, c) {
  if (!c.requires_grip) return true;
  const g = gripOf(st);
  return !!g && g.who === pi && c.requires_grip.includes(g.kind);
}
// the Clinch stat (grips, breaks, Pummel) - Wrestling where a fighter has none
export const clinchStat = (f) => (f.s.clinch != null ? f.s.clinch : f.s.wrestling);
export const usesClinch = (c) => !!c.grip || !!c.clinch_break || !!c.clinchStat; // Tie Up reads Clinch too (round 9)

// to-hit for fighter pi's strike c
export function hitMod(st, pi, c, consume = false) {
  let m = 0;
  const g = gripOf(st);
  if (g && g.who >= 0) {
    if (g.who === pi) { if (g.kind === 'HEAD' || g.kind === 'FHL') m += c.family === 'PUNCH' ? K(st, 'holdPunch', K(st, 'holdHit', 2)) : K(st, 'holdHit', 2); } // critics round 2: punches +1, knees and elbows +2
    else if (g.kind === 'HEAD') m -= K(st, 'heldHit', 1);
    else if (g.kind === 'FHL') m -= K(st, 'fhlHit', 2);
  }
  else if (g && g.kind === 'TIE' && c.family === 'PUNCH') m -= K(st, 'smother', 1); // OPEN TIE: both smothered - punches suffer, knees and elbows do not
  if (st.clinch && c.cl && pressured(st, 1 - pi)) m += K(st, 'fence', 1);
  if (st.cl.back[1 - pi]) m += K(st, 'backHit', 1);
  if (st.cl.setup[pi] && st.clinch && (c.cl || c.family === 'KNEE' || c.family === 'ELBOW')) m += K(st, 'setup', 1); // he kept the grip through the other man's turn
  if (priceOn(st) && c.kind === 'STRIKE' && st.cl.guessHit[pi]) { m += 1; if (consume) st.cl.guessHit[pi] = 0; }
  return m;
}
// control score for fighter pi's card c (grips, throws, breaks, escapes)
export function ctrlMod(st, pi, c) {
  let m = 0;
  const g = gripOf(st);
  if (c.clinch_break && st.clinch) {
    m += st.cl.fails[pi];
    if (pressured(st, pi)) m -= K(st, 'fenceBreak', 2);
    if (g && g.who === 1 - pi) m -= K(st, 'gripBreak', 1); // any grip he holds makes the break harder
    return m;
  }
  if (g && g.kind === 'UNDER' && g.who === pi && c.kind === 'TAKEDOWN' && st.clinch) m += K(st, 'underCtl', 1);
  if (st.clinch && c.cl && pressured(st, 1 - pi)) m += K(st, 'fence', 1);
  if (st.cl.back[1 - pi] && ['TAKEDOWN', 'GROUND', 'FOLLOW'].includes(c.kind)) m += K(st, 'backCtl', 2); // his back: takedowns only (critic B: it also helped grips)
  if (st.cl.space[pi] && ['ESCAPE', 'STANDUP', 'GROUND'].includes(c.kind)) m += st.cl.space[pi];
  if (st.cl.setup[pi] && st.clinch && (c.kind === 'TAKEDOWN' || (c.cl && c.kind === 'CLINCH'))) m += K(st, 'setup', 1); // the setup also helps grips and the Snap-Down (critic B)
  return m;
}

// a clean strike landed (dmg > 0, not stopped FULL): breath, cuts, posture, space, clinch work
export function landed(st, a, c, zone, dmg, crit) {
  const d = 1 - a, cl = st.cl;
  if (st.clinch) cl.work = true;
  if (c.kneeSta) { const n = c.kneeSta + (pressured(st, d) ? K(st, 'kneeFence', 1) : 0), o = st.f[d]; o.sta = Math.max(0, o.sta - n); log(st, 'KNEE_BREATH', { p: d, sta: n }); }
  if (c.posture) { cl.space[d] = c.posture; log(st, 'POSTURE', { p: a }); }
  if (c.space) cl.space[a] = c.space;
  if (zone === 'HEAD') cutRoll(st, a, c, crit);
}
function cutRoll(st, a, c, crit) {
  const d = 1 - a, cl = st.cl, g = cl.cut[d];
  if (g >= 3 || cl.grew[d] === st.actNo) return;
  const ch = g === 0 ? (c.cut || (crit ? K(st, 'critCut', 30) : 0)) : c.cut ? K(st, 'growElbow', 100) : K(st, 'growHit', 100);
  if (!ch || !roll(st, ch)) return;
  cl.cut[d] = g + 1; cl.grew[d] = st.actNo;
  log(st, 'CUT', { p: d, g: g + 1, by: c.id });
  if (g + 1 >= 3 && st.round >= st.rules.rounds && K(st, 'doctorLive', 1) && !st.over) { // round 2: in the last round the referee calls the doctor at once
    log(st, 'DOCTOR', { p: d, g: 3, live: 1 });
    st.over = { winner: a, method: 'TKO_CUT', round: st.round, act: st.act, actNo: st.actNo };
    log(st, 'OVER', st.over);
  }
}
// a strike missed or was stopped FULL
export function missed(st, a, c) {
  if (c.backOnMiss && !st.cl.back[a]) { st.cl.back[a] = 1; log(st, 'BACK_GIVEN', { p: a }); } // once (critic B: a blocked miss logged it twice)
}
// a FULL answer by a specialist card: the attacker's grip breaks; Pummel takes the underhook
export function answered(st, a, rc, c) {
  if (rc.basic && ['COVER', 'GUARD'].includes(rc.reaction.kind)) return; // Basic Cover / the Guard never break a grip (the round-2 specialist basics do)
  const g = gripOf(st), d = 1 - a;
  if (rc.takeGrip && c.grip && st.clinch) { setGrip(st, d, rc.takeGrip, 'GRIP_TAKEN'); st.cl.work = true; scoreGrip(st, d, rc.takeGrip); return; } // a Pummel that takes the grip scores it (critic B)
  if (g && g.who === a) { g.who = -1; g.kind = 'TIE'; g.age = 0; log(st, 'GRIP_LOST', { p: a, by: rc.id }); }
}
// a control card succeeded (after goTo): a grip card sets its grip; the judges count a grip won once per kind per man per round
export function ctlOK(st, a, c) {
  if (c.subStart && st.ground) { st.sub = { att: a, progress: c.subStart, type: c.sub || 'NECK' }; log(st, 'GUILLOTINE', { p: a }); } // CLINCH1B 2a: the standing guillotine pulls guard with the choke on
  if (c.dumpSta) { const o = st.f[1 - a]; o.sta = Math.max(0, o.sta - c.dumpSta); log(st, 'DUMP', { p: a }); } // Plum Dump: he hits the floor and gets up winded
  if (!c.grip || !st.clinch) return;
  setGrip(st, a, c.grip, 'GRIP');
  st.cl.work = true;
  scoreGrip(st, a, c.grip);
}
// the judges count a grip won once per kind per man per ROUND (critic B: per clinch let a man farm it by re-clinching)
function scoreGrip(st, a, kind) { const key = st.round + ':' + a + kind; if (!st.cl.won[key]) { st.cl.won[key] = 1; st.score[st.round - 1][a].adv++; } }
// the break: ok = it worked. Returns the trap shot {hit, dmg, cut} to resolve (resolve.mjs applies it) or null.
export function broke(st, a, c, ok) {
  const cl = st.cl, d = 1 - a;
  if (!ok) { cl.fails[a]++; log(st, 'BREAK_FAIL', { p: a, fails: cl.fails[a] }); return null; }
  cl.fails = [0, 0]; cl.grip = null;
  if (c.breakTo) st.range = c.breakTo;
  if (!cl.trap[d] || c.safeBreak) return null;
  cl.trap[d] = 0;
  const o = st.f[d], f = st.f[a], tc = st.C.break_elbow || {};
  const A = K(st, 'trapHit', 1) + o.s.accuracy + pm(o.s.speed), D = f.s.defense + pm(f.s.defense);
  return { hit: Math.max(35, Math.min(90, 68 + 7 * (A - D))), dmg: Math.max(0, (tc.trapDmg || 3) + pm(o.s.power)), card: { id: 'break_elbow', cut: tc.cut || 50 } };
}
export function armTrap(st, a, c) {
  if (!st.clinch) return;
  if (c && c.fake) { st.cl.fake[a] = 1; log(st, 'FAKE', { p: a }); } else { st.cl.trap[a] = 1; log(st, 'TRAP', { p: a }); }
  if (K(st, 'trapHidden', 0)) st.cl.face[a] = 1; // CLINCH1B 2b: a face-down setup - he sees a card, never which one (sim_cl.mjs deals it)
}
// gripNoCover: an attack that needs a grip (Knee to the Head, Trip, Snap-Down, Go Behind) cannot be met by Basic Cover or the Guard
// (1: no basic answer at all; 2: only Basic Cover and the Guard are barred - the specialist basics of round 2 stay)
export function gripOpts(st, d, opts, c) {
  const m = c.requires_grip ? K(st, 'gripNoCover', 2) : 0;
  if (!m) return opts;
  return opts.filter((i) => { const rc = st.C[st.inst[i]]; return m === 1 ? !rc.basic : !['COVER', 'GUARD'].includes(rc.reaction.kind); });
}
// Smother that tied him up costs the smotherer this much breath (round 2)
export function tiedCost(st, d) { const n = K(st, 'smotherSta', 1); if (n) st.f[d].sta = Math.max(0, st.f[d].sta - n); }
export const readCost = (st, d) => (st.cl.cut[d] >= 2 ? 2 : 1);
// CLINCHTOOL1 step 2 (`rules.clinchPrice`, absent/0 by default): one answer in a clinch
// turn costs one breath; a misfit costs two and rewards the attacker on his next clinch strike.
export const priceOn = (st) => !!(st.rules.clinchPrice && st.rules.clinch1 && st.clinch);
export const answerAllowed = (st, d) => !priceOn(st) || (st.cl.answerCount || [0, 0])[d] < 1;
function family(c, zone) { return !c?.attack_family ? null : (typeof c.attack_family === 'object' ? c.attack_family[zone] : c.attack_family); }
export function answerFits(st, rc, c, zone) {
  const fam = family(c, zone), answers = rc?.reaction?.answers;
  if (!fam || !answers || !Object.hasOwn(answers, fam)) return false;
  if (st.rules.narrow && !rc.basic && Object.keys(answers)[0] !== fam) return false;
  return true;
}
export function chargeAnswer(st, d, rc, c, zone) {
  if (!priceOn(st)) return { charged: 0, correct: null };
  const correct = answerFits(st, rc, c, zone);
  const charged = correct ? 1 : 2, before = st.f[d].sta;
  st.f[d].sta = Math.max(1, before - charged);
  st.cl.answerCount[d] = (st.cl.answerCount[d] || 0) + 1;
  if (!correct) st.cl.guessHit[1 - d] = 1;
  log(st, 'CLINCH_ANSWER', { p: d, by: 1 - d, correct, charged, paid: before - st.f[d].sta, sta: st.f[d].sta });
  return { charged, correct };
}

export function turnStart(st, a) {
  const g = gripOf(st);
  st.cl.answerCount[1 - a] = 0;
  st.cl.hp0 = hpSum(st); st.cl.trap[a] = 0; st.cl.work = false;
  if (st.rules.clinchBand) st.cl.bandHide = !!st.clinch; // CLINCH1B: a turn begun in the clinch keeps its ? to ATTACK only (view.mjs)
  st.cl.setup = [0, 0]; if (g && g.who === a && K(st, 'setup', 1)) { st.cl.setup[a] = 1; log(st, 'SETUP', { p: a, kind: g.kind }); } // the grip kept through his turn sets up this one
  if (st.cl.fake && st.cl.fake[a]) { if (st.clinch) { st.cl.setup[a] = 1; log(st, 'FAKE_PAYS', { p: a }); } st.cl.fake[a] = 0; } // CLINCH1B 2b: he stayed for the Frame Fake - the faker's next clinch work is set up
  if (st.cl.face) st.cl.face[a] = 0;
}
// blood in the eye: a cut man answers head shots worse
export const sightMinus = (st, di, zone) => (zone === 'HEAD' && st.cl.cut[di] >= 1 ? K(st, 'cutSight', 1) : 0);
export function endTurn(st, a) {
  const cl = st.cl, g = gripOf(st);
  cl.space[a] = 0; cl.back[1 - a] = 0;
  if (!st.clinch) { cl.idle = 0; return; }
  if (g && g.who === 1 - a) {
    g.age++;
    if (g.age >= (g.kind === 'FHL' ? K(st, 'fhlAge', 2) : K(st, 'gripAge', 3))) { log(st, 'GRIP_SLIP', { p: g.who, kind: g.kind }); g.who = -1; g.kind = 'TIE'; g.age = 0; }
  }
  const work = cl.work || hpSum(st) < cl.hp0;
  cl.idle = work ? 0 : cl.idle + 1;
  if (cl.idle >= K(st, 'refBreak', 3)) { st.clinch = false; st.range = 'CLOSE'; cl.idle = 0; cl.grip = null; cl.fails = [0, 0]; log(st, 'REF_BREAK', {}); }
}
// at the bell of rounds 1..R-1: the doctor (grade 3 = TKO - CUT), then the corner closes 2 -> 1. Returns true when it stopped.
export function bell(st) {
  const cl = st.cl;
  if (st.round < st.rules.rounds) {
    const bad = [0, 1].filter((p) => cl.cut[p] >= 3);
    if (bad.length) {
      const p = bad.length === 2 ? (st.f[0].head !== st.f[1].head ? (st.f[0].head < st.f[1].head ? 0 : 1) : (cl.grew[0] >= cl.grew[1] ? 0 : 1)) : bad[0]; // both at 3: the worse head, then the fresher cut (critic B)
      log(st, 'DOCTOR', { p, g: 3 });
      st.over = { winner: 1 - p, method: 'TKO_CUT', round: st.round, act: st.act, actNo: st.actNo };
      log(st, 'OVER', st.over);
      return true;
    }
  }
  if (K(st, 'cornerClose', 0)) for (const p of [0, 1]) if (cl.cut[p] === 2) { cl.cut[p] = 1; log(st, 'CORNER', { p, g: 1 }); }
  cl.trap = [0, 0]; cl.back = [0, 0]; cl.space = [0, 0]; if (cl.fake) { cl.fake = [0, 0]; cl.face = [0, 0]; }
  return false;
}

// ---- the LOOKAHEAD bot's values (never the blind control arm)
const W = (st) => K(st, 'w', { HEAD: 1.5, UNDER: 1.2, FHL: 2.0, TIE: 0, trap: 0.4, cut: [0, 1.5, 4, 10] }); // the file's values (critic D: the fallbacks were an older round's)
export function value(st, me) {
  const w = W(st), cl = st.cl, g = gripOf(st), o = 1 - me;
  let v = 0;
  if (g && g.who >= 0) v += (g.who === me ? 1 : -1) * (w[g.kind] || 0);
  const late = st.round >= st.rules.rounds ? 0.4 : 1; // a grade-3 cut in the last round is no doctor's stop
  v += late * (w.cut[cl.cut[o]] - w.cut[cl.cut[me]]);
  v += w.trap * (cl.trap[me] - cl.trap[o]);
  if (cl.fake) v += (w.fake != null ? w.fake : w.trap) * (cl.fake[me] - cl.fake[o]); // CLINCH1B 2b: a Frame Fake set is worth its setup
  return v;
}
// the extra harm of a head strike c by a on a cut man (or a cut it may open), for the aware defender
export function cutHarm(st, a, c, zone, hit) {
  if (zone !== 'HEAD') return 0;
  const d = 1 - a, g = st.cl.cut[d], w = W(st).cut;
  if (g >= 3) return 0;
  const ch = g === 0 ? (c.cut || 0) / 100 : (c.cut ? K(st, 'growElbow', 100) : K(st, 'growHit', 100)) / 100;
  return hit * ch * (w[g + 1] - w[g]);
}
