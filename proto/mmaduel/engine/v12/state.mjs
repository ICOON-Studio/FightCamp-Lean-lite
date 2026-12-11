// v1.2 match state (MMACORE3): v11 state + exact fighter-relative positions, basic actions, CAGE_PRESSURE, LIMPING,
// the scored-edge record of the current ground sequence (patch 8). Plain data, cloned by hand for the bots.
import { shuffle, randInt } from '../rng.mjs';
import * as CB from '../comeback1/cb.mjs'; // COMEBACK1 (off unless rules.comeback)
import * as KD2 from '../comeback2/kd2.mjs'; // COMEBACK2 (off unless a kd2 key is set)
import * as CG from '../cage1/bite.mjs'; // CAGE1 (off unless rules.cageBite)
import * as NW from '../nwgrey1/thr.mjs'; // NWGREY1 thresholds (off unless rules.nwThr)
import * as CL from '../clinch1/cl.mjs'; // CLINCH1 (off unless rules.clinch1)
import * as RI from '../ruleideas1/ri.mjs'; // RULEIDEAS1 (off unless a ruleideas1 key is set)

export const GROUND = ['OPEN_GUARD', 'CLOSED_GUARD', 'HALF_GUARD', 'SIDE_CONTROL', 'MOUNT', 'BACK_CONTROL'];
// Dominance of the top man's node (patch 2.1 progression; the closed guard is the worst place to be on top).
export const RANK = { CLOSED_GUARD: 0, OPEN_GUARD: 1, HALF_GUARD: 2, SIDE_CONTROL: 3, MOUNT: 4, BACK_CONTROL: 5 };
export const ZONES = ['HEAD', 'BODY', 'LEGS'];
export const zkey = (z) => (z === 'HEAD' ? 'head' : z === 'BODY' ? 'body' : 'legs');
export const opp = (i) => 1 - i;
export const pmod = (x) => Math.floor((x - 3) / 2);
export function logEv(st, t, d) { if (st.log) st.log.push({ t, r: st.round, a: st.actNo, ...d }); }

export const rattled = (f) => f.head <= 6;
export const winded = (f) => f.body <= 10;
// LIMPING (patch 6.1): leg health at or below half sets it; read from health so healing above half would clear it.
export const limping = (f) => f.legs * 2 <= f.legsMax;

// Where fighter pi stands, fighter-relative (patch 2): the names every card's source_positions use.
export function posOf(st, pi) {
  if (st.kd) return st.kd.down === pi ? 'KNOCKED_DOWN' : 'OVER_DOWNED';
  if (st.ground) return st.ground.pos + (st.ground.top === pi ? '_TOP' : '_BOTTOM');
  return st.clinch ? 'CLINCH' : 'STANDING';
}
export const here = (st) => (st.kd ? 'KNOCKDOWN' : st.ground ? st.ground.pos : st.clinch ? 'CLINCH' : 'STANDING');

export function newRoundScore() {
  const z = () => ({ dmg: { HEAD: 0, BODY: 0, LEGS: 0 }, kd: 0, td: 0, adv: 0, sub: 0 });
  return [z(), z()];
}

function newFighter(content, fid, R, idx, st) {
  const ids = content.decks[fid];
  const draw = ids.map((id) => { st.inst.push(id); return st.inst.length - 1; });
  // TOURNEY1 (S608): rules.kit = { fighter: [card ids] } adds that fighter's own basics (absent = every log byte-identical)
  const basics = R.basics ? content.basics.concat((R.kit && R.kit[fid]) || []).map((id) => { st.inst.push(id); return st.inst.length - 1; }) : [];
  return {
    idx, id: fid, s: { ...content.fighters[fid].stats }, draw, hand: [], discard: [], cooldown: [], exhaust: [], basics, usedBasics: [],
    head: R.head, body: R.body, legs: R.legs, legsMax: R.legs, sta: R.sta0, mom: 0, fat: 0, combo: 0, reads: R.reads0, token: 0,
    exposed: false, focus: 0, offBal: false, sureCrit: 0, chop: 0, ribPen: 0, bodyRound: 0, limp: false,
    onceAct: [], onceRound: [], onceFight: [], recycled: [], bonusDrawn: 0, meaningful: false, spent: false,
    landed: 0, punches: 0, legHits: 0, lastFamily: null, arm: {}, roundArm: {}, used: {}, defended: false, momSpent: 0,
  };
}

export function createMatch(content, fA, fB, seed, over = {}) {
  const R = KD2.mark({ ...content.rules, ...over }); // COMEBACK2: kd2 = 1 when a knockdown key is set
  if (R.hpScale !== 1) { R.head = Math.round(R.head * R.hpScale); R.body = Math.round(R.body * R.hpScale); R.legs = Math.round(R.legs * R.hpScale); }
  const st = {
    rules: R, C: content.cards, rng: seed >>> 0, inst: [], round: 1, act: 0, actNo: 0, active: 0, first: 0, order: null,
    range: 'MID', clinch: false, ground: null, kd: null, sub: null, stall: [0, 0], over: null, plan: null, force: null,
    cage: { on: -1, n: 0 }, gseq: [], score: null, hist: [], log: [],
  };
  st.f = [newFighter(content, fA, R, 0, st), newFighter(content, fB, R, 1, st)];
  if (R.clinch1) CL.init(st); // CLINCH1: grips, cuts
  if (R.seenIt) RI.seenInit(st); // RULEIDEAS1 D: the seen lists
  st.decks = [content.decks[fA].slice(), content.decks[fB].slice()]; // the public decklists
  st.basicIds = R.basics ? content.basics.slice() : [];
  if (R.comeback) CB.setup(st); // COMEBACK1: the chance card, one instance a fighter, outside the deck
  for (const f of st.f) { shuffle(st, f.draw); for (let i = 0; i < R.hand0; i++) f.hand.push(f.draw.pop()); }
  st.first = randInt(st, 2);
  st.order = roundOrder(st);
  st.active = st.order[0];
  st.score = [newRoundScore()];
  return st;
}

export function roundOrder(st) {
  const a0 = (st.first + st.round - 1) % 2, a = st.rules.nwThr ? NW.opener(st, a0) : a0, b = 1 - a, n = st.rules.acts; // NWGREY1 SPD10
  const out = [];
  for (let i = 0; i < n; i++) {
    if (st.rules.initiative === 'pair' && i % 2 === 1) out.push(b, a); else out.push(a, b);
  }
  return out;
}

const cloneF = (f) => ({
  ...f, draw: f.draw.slice(), hand: f.hand.slice(), discard: f.discard.slice(), cooldown: f.cooldown.map((c) => ({ ...c })),
  exhaust: f.exhaust.slice(), onceAct: f.onceAct.slice(), onceRound: f.onceRound.slice(), onceFight: f.onceFight.slice(),
  recycled: f.recycled.slice(), arm: { ...f.arm }, roundArm: { ...f.roundArm }, used: { ...f.used }, usedBasics: f.usedBasics.slice(),
  ...(f.cb ? { cb: { ...f.cb } } : {}), // COMEBACK1
  ...(f.kd2 ? { kd2: { ...f.kd2 } } : {}), // COMEBACK2
  ...(f.tr ? { tr: { ...f.tr } } : {}), // ARTDECKS1 traits
  ...(f.ri ? { ri: RI.cloneRi(f.ri) } : {}), // RULEIDEAS1 A
});
export function cloneState(st) {
  return {
    ...st, f: [cloneF(st.f[0]), cloneF(st.f[1])], ground: st.ground && { ...st.ground }, kd: st.kd && { ...st.kd },
    sub: st.sub && { ...st.sub }, over: st.over && { ...st.over }, stall: st.stall.slice(), cage: { ...st.cage }, gseq: st.gseq.slice(),
    score: st.score.map((r) => r.map((s) => ({ ...s, dmg: { ...s.dmg } }))),
    plan: st.plan && { ...st.plan, cards: st.plan.cards.map((c) => ({ ...c })) }, hist: st.hist.slice(), log: null,
    ...(st.cl ? { cl: CL.clone(st.cl) } : {}), // CLINCH1
    ...(st.ri ? { ri: RI.cloneSt(st.ri) } : {}), // RULEIDEAS1 D
    ...(st.riT ? { riT: null } : {}), // RULEIDEAS1: the tallies stay with the real bout
  };
}

export function recovery(st, f) {
  const R = st.rules;
  let r = Math.min(R.recCap, R.recBase + (f.s.cardio >= 5 ? R.recCardio5 : 0));
  r -= (f.fat >= 3 ? 1 : 0) + (f.fat >= 5 ? 1 : 0) + (winded(f) ? 1 : 0) + f.ribPen;
  if (R.cageBite) r -= CG.recMinus(st, f.idx); // CAGE1: less breath back on the cage
  if (R.nwThr) r += NW.recPlus(st, f); // NWGREY1 CAR7
  if (R.nwCar) r += NW.carPlus(st, f); // NWGREY2 live Cardio
  return Math.max(R.recFloor && !(R.recFloorStanding && st.ground) ? R.recFloor : 0, r); // recFloorStanding: the floor only on the feet // S610 RECFLOOR (owner: "second turn in a row without breath, this not balanced"): penalties slow, never freeze
}
export const gassed = (f) => f.fat >= 3;

export function drawOne(st, f) {
  if (!f.draw.length) {
    if (!f.discard.length) { logEv(st, 'EMPTY_DRAW', { p: f.idx }); return false; }
    f.draw = shuffle(st, f.discard); f.discard = [];
    logEv(st, 'RESHUFFLE', { p: f.idx });
  }
  f.hand.push(f.draw.pop());
  return true;
}

// Move the fight to a fighter-relative destination (patch 2: exact destination_position_on_success).
export function goTo(st, a, dest, range = 'CLOSE') {
  if (!dest || dest === 'no_change') return;
  st.kd = null;
  if (dest === 'STANDING') { st.ground = null; st.clinch = false; st.sub = null; st.range = range; st.gseq = []; return; }
  if (dest === 'CLINCH') { const was = st.clinch; st.ground = null; st.clinch = true; st.range = 'CLOSE'; if (st.rules.clinch1 && !was) CL.enter(st, a); return; } // CLINCH1: every clinch starts at OPEN TIE
  const top = dest.endsWith('_TOP');
  st.clinch = false;
  st.ground = { pos: dest.slice(0, dest.lastIndexOf('_')), top: top ? a : 1 - a };
  st.cage = { on: -1, n: 0 };
}
// CAGE_PRESSURE (patch 7): one 0-3 track on the fighter whose back is to the cage.
export function addCage(st, on, n = 1) {
  if (!st.rules.cage) return;
  if (st.cage.on !== on) st.cage = { on, n: 0 };
  st.cage.n = Math.min(3, st.cage.n + n);
  logEv(st, 'CAGE', { on, n: st.cage.n });
}
export const pressured = (st, pi) => st.rules.cage && st.cage.on === pi && st.cage.n >= 1;
export const pinned = (st, pi) => st.rules.cage && st.cage.on === pi && st.cage.n >= 3;
