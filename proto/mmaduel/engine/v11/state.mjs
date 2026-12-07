// v1.1 match state (MMACORE2): plain data, cloned by hand for the bots' simulations.
import { shuffle, randInt } from '../rng.mjs';

export const GROUND = ['OPEN_GUARD', 'CLOSED_GUARD', 'HALF_GUARD', 'SIDE_CONTROL', 'MOUNT', 'BACK_CONTROL'];
export const ZONES = ['HEAD', 'BODY', 'LEGS'];
export const zkey = (z) => (z === 'HEAD' ? 'head' : z === 'BODY' ? 'body' : 'legs');
export const opp = (i) => 1 - i;
export const pmod = (x) => Math.floor((x - 3) / 2);
export function logEv(st, t, d) { if (st.log) st.log.push({ t, r: st.round, a: st.actNo, ...d }); }

// Threshold statuses carried from v1.0 (10.2): v1.1 keeps the health pools and is silent on them (Spec hole V1).
export const rattled = (f) => f.head <= 6;
export const winded = (f) => f.body <= 10;
export const limping = (f) => f.legs <= 8;

export function newRoundScore() {
  const z = () => ({ dmg: { HEAD: 0, BODY: 0, LEGS: 0 }, kd: 0, td: 0, adv: 0, sub: 0 });
  return [z(), z()];
}

function newFighter(content, fid, R, idx, st) {
  const ids = content.decks[fid];
  const draw = ids.map((id) => { st.inst.push(id); return st.inst.length - 1; });
  return {
    idx, id: fid, s: { ...content.fighters[fid].stats }, draw, hand: [], discard: [], cooldown: [], exhaust: [],
    head: R.head, body: R.body, legs: R.legs, sta: R.sta0, mom: 0, fat: 0, combo: 0, reads: R.reads0, token: 0,
    exposed: false, focus: 0, offBal: false, sureCrit: 0, chop: 0, ribPen: 0, bodyRound: 0,
    onceAct: [], onceRound: [], onceFight: [], recycled: [], bonusDrawn: 0, meaningful: false, spent: false,
    landed: 0, punches: 0, legHits: 0, lastFamily: null, arm: {}, roundArm: {}, used: {}, defended: false,
  };
}

export function createMatch(content, fA, fB, seed, over = {}) {
  const R = { ...content.rules, ...over };
  if (R.hpScale !== 1) { R.head = Math.round(R.head * R.hpScale); R.body = Math.round(R.body * R.hpScale); R.legs = Math.round(R.legs * R.hpScale); }
  const st = {
    rules: R, C: content.cards, rng: seed >>> 0, inst: [], round: 1, act: 0, actNo: 0, active: 0, first: 0, order: null,
    range: 'MID', clinch: false, ground: null, kd: null, sub: null, stall: [0, 0], over: null, plan: null, force: null,
    score: null, hist: [], log: [],
  };
  st.f = [newFighter(content, fA, R, 0, st), newFighter(content, fB, R, 1, st)];
  st.decks = [content.decks[fA].slice(), content.decks[fB].slice()]; // the public decklists
  for (const f of st.f) { shuffle(st, f.draw); for (let i = 0; i < R.hand0; i++) f.hand.push(f.draw.pop()); }
  st.first = randInt(st, 2);
  st.order = roundOrder(st);
  st.active = st.order[0];
  st.score = [newRoundScore()];
  return st;
}

// Initiative (3.1): the first actor of round 1 is seeded and alternates by round. Arm 'pair' (12.6 item 6): order inside
// a round alternates by exchange pair (A B, B A, A B, B A).
export function roundOrder(st) {
  const a = (st.first + st.round - 1) % 2, b = 1 - a, n = st.rules.acts;
  const out = [];
  for (let i = 0; i < n; i++) {
    if (st.rules.initiative === 'pair' && i % 2 === 1) out.push(b, a); else out.push(a, b);
  }
  return out;
}

const cloneF = (f) => ({
  ...f, draw: f.draw.slice(), hand: f.hand.slice(), discard: f.discard.slice(), cooldown: f.cooldown.map((c) => ({ ...c })),
  exhaust: f.exhaust.slice(), onceAct: f.onceAct.slice(), onceRound: f.onceRound.slice(), onceFight: f.onceFight.slice(),
  recycled: f.recycled.slice(), arm: { ...f.arm }, roundArm: { ...f.roundArm }, used: { ...f.used },
});
export function cloneState(st) {
  return {
    ...st, f: [cloneF(st.f[0]), cloneF(st.f[1])], ground: st.ground && { ...st.ground }, kd: st.kd && { ...st.kd },
    sub: st.sub && { ...st.sub }, over: st.over && { ...st.over }, stall: st.stall.slice(),
    score: st.score.map((r) => r.map((s) => ({ ...s, dmg: { ...s.dmg } }))),
    plan: st.plan && { ...st.plan, cards: st.plan.cards.map((c) => ({ ...c })) }, hist: st.hist.slice(), log: null,
  };
}

// Recovery v1.1 (3.2): base 1, +1 at Cardio 5, cap 2; -1 at Fatigue 3 and again at 5; WINDED -1 (v1.0 carry).
export function recovery(st, f) {
  const R = st.rules;
  let r = Math.min(R.recCap, R.recBase + (f.s.cardio >= 5 ? R.recCardio5 : 0));
  r -= (f.fat >= 3 ? 1 : 0) + (f.fat >= 5 ? 1 : 0) + (winded(f) ? 1 : 0) + f.ribPen;
  return Math.max(0, r);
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
// Where the fight is, for a card's legal positions.
export const here = (st) => (st.kd ? 'KNOCKDOWN' : st.ground ? st.ground.pos : st.clinch ? 'CLINCH' : 'STANDING');
